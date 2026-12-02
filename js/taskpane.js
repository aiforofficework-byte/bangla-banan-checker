/*!
 * বাংলা বানান পরীক্ষক — Word টাস্কপেন
 * ES5-এ লেখা, যাতে Word 2013/2016/2019 (IE11), Microsoft 365, Mac ও Word Online — সবখানে চলে।
 */
(function () {
  "use strict";

  var VERSION = "1.1.0";
  // office.js লোড না হলে (যেমন অফলাইনে সাধারণ ব্রাউজারে) ওয়েব মোডে চলবে
  if (typeof window.Office === "undefined") {
    window.Office = { onReady: function (cb) { setTimeout(function () { cb({ host: null }); }, 0); } };
  }
  var LARGE_DOC = 1500;          // এর বেশি অনুচ্ছেদ হলে অটো চেক শুধু কার্সরের অনুচ্ছেদে
  var MAX_CARDS = 300;
  var HL_COLOR = "#FF00FF";      // পুরনো Word-এ হাইলাইটের রং (Pink)

  var CAT = {
    spelling: { label: "বানান ভুল", color: "Red" },
    standard: { label: "প্রমিত বানান", color: "Berry" },
    style: { label: "সাধু-চলিত মিশ্রণ", color: "Blue" },
    punct: { label: "যতিচিহ্ন ও ফাঁকা", color: "Green" },
    repeat: { label: "পুনরাবৃত্তি", color: "Lavender" },
    hint: { label: "পরামর্শ", color: "Lavender" },
    encoding: { label: "এনকোডিং", color: "Lavender" }
  };
  var CAT_ORDER = ["spelling", "standard", "style", "punct", "repeat", "hint", "encoding"];
  var CAT_SETTING_LABEL = {
    spelling: "বানান ভুল (অভিধানে নেই এমন শব্দ)",
    standard: "বাংলা একাডেমির প্রমিত বানান (ঈ/ই, ণ/ন, ষ/স, রেফে দ্বিত্ব, বিসর্গ ইত্যাদি)",
    style: "সাধু ও চলিত রীতির মিশ্রণ (গুরুচণ্ডালী)",
    punct: "যতিচিহ্ন ও ফাঁকা জায়গা (দাঁড়ি, কমা, দুটি স্পেস)",
    repeat: "একই শব্দ পরপর দুবার",
    hint: "কি/কী ব্যবহারের পরামর্শ",
    encoding: "ইউনিকোড এনকোডিং ত্রুটি (উন্নত ব্যবহারকারীদের জন্য)"
  };

  // ---------------- সংরক্ষণ (localStorage, না থাকলে মেমরি) ----------------
  var mem = {};
  var store = {
    get: function (k, def) {
      try { var v = window.localStorage.getItem("bnspell." + k); if (v !== null) return JSON.parse(v); } catch (e) { if (mem[k] !== undefined) return mem[k]; }
      return mem[k] !== undefined ? mem[k] : def;
    },
    set: function (k, v) {
      mem[k] = v;
      try { window.localStorage.setItem("bnspell." + k, JSON.stringify(v)); } catch (e) { /* স্টোরেজ বন্ধ থাকলে মেমরিতে থাকবে */ }
    }
  };

  var DEFAULT_SETTINGS = { auto: true, annot: true, highlight: false, interval: 2500, categories: null };
  var settings = mergeSettings(store.get("settings", {}));
  var userWords = store.get("userWords", []);
  var ignoredWords = store.get("ignoredWords", []);

  function mergeSettings(s) {
    var o = {}, k;
    for (k in DEFAULT_SETTINGS) o[k] = DEFAULT_SETTINGS[k];
    for (k in s) if (s.hasOwnProperty(k)) o[k] = s[k];
    if (!o.categories) {
      o.categories = {};
      for (var i = 0; i < CAT_ORDER.length; i++) o.categories[CAT_ORDER[i]] = CAT_ORDER[i] !== "encoding";
    }
    return o;
  }
  function saveSettings() { store.set("settings", settings); }

  // ---------------- অবস্থা ----------------
  var state = {
    ready: false,
    mode: "panel",      // full = Word API + দাগ, panel = Word API (শুধু তালিকা), legacy = Word 2013
    hasApi: false, hasApi13: false, annotSupported: false, popupSupported: false,
    paras: [],          // {text, res, issues, partial}
    scope: "doc",
    filter: null,
    busy: false, tickBusy: false,
    annMap: {},         // annotationId -> issue
    ignoredOcc: {},     // এই সেশনে উপেক্ষা করা নির্দিষ্ট ভুল
    highlighted: [],    // পুরনো Word হাইলাইট রেকর্ড
    legacy: null,       // {text, issues}
    lastTickMs: 0,
    focusKey: null,
    showAll: false,
    bulkChoice: {},     // গ্রুপ কী -> বেছে নেওয়া সাজেশনের সূচক
    bulkCustom: {}      // গ্রুপ কী -> নিজে লেখা বানান
  };

  // ---------------- ছোট সহায়ক ----------------
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  var BN_DIGITS = "০১২৩৪৫৬৭৮৯";
  function bn(n) { return String(n).replace(/[0-9]/g, function (d) { return BN_DIGITS.charAt(+d); }); }
  function setStatus(msg, cls) {
    var ids = ["status", "bulkStatus"];
    for (var i = 0; i < ids.length; i++) { var el = $(ids[i]); if (!el) continue; el.textContent = msg || ""; el.className = "status" + (cls ? " " + cls : ""); }
  }
  // Office-এ confirm() কাজ করে না, তাই দুবার চাপ দিয়ে নিশ্চিত করা
  function confirmClick(btn, fn) {
    if (btn.getAttribute("data-armed") === "1") { btn.removeAttribute("data-armed"); btn.textContent = btn.getAttribute("data-label"); fn(); return; }
    btn.setAttribute("data-label", btn.textContent); btn.setAttribute("data-armed", "1");
    btn.textContent = "নিশ্চিত? আবার চাপুন";
    setTimeout(function () { if (btn.getAttribute("data-armed") === "1") { btn.removeAttribute("data-armed"); btn.textContent = btn.getAttribute("data-label"); } }, 4000);
  }
  function setConvStatus(msg, cls) { var el = $("convStatus"); el.textContent = msg || ""; el.className = "status" + (cls ? " " + cls : ""); }
  function errText(e) {
    if (!e) return "অজানা ত্রুটি";
    var m = e.message || String(e);
    if (e.debugInfo && e.debugInfo.message) m += " (" + e.debugInfo.message + ")";
    return m;
  }
  function onClick(id, fn) { var el = $(id); if (el) el.addEventListener("click", function (ev) { ev.preventDefault(); fn(ev); }); }
  function issueKey(pi, is) { return pi + ":" + is.start + ":" + is.category + ":" + is.word; }
  function occKey(text, is) { return text + "\u0001" + is.start + "\u0001" + is.category; }

  function setBusy(b, msg) {
    state.busy = b;
    var ids = ["btnCheckAll", "btnCheckSel", "btnFixAll", "btnClear", "btnConvSel", "btnConvDoc", "btnBulkAll"];
    for (var i = 0; i < ids.length; i++) if ($(ids[i])) $(ids[i]).disabled = b;
    if (msg !== undefined) setStatus(msg);
  }

  // ---------------- শুরু ----------------
  Office.onReady(function (info) {
    state.web = !info || !info.host;
    detectCapabilities();
    bindUi();
    updateNetBadge();
    registerServiceWorker();
    loadData(function () {
      BNSpell.setUserWords(userWords);
      BNSpell.setIgnored(ignoredWords);
      state.ready = true;
      $("loading").style.display = "none";
      renderSettings();
      render();
      if (state.mode !== "legacy") {
        registerWordEvents();
        startAuto();
        setStatus("প্রস্তুত। 'পুরো ডকুমেন্ট চেক' চাপুন অথবা লিখতে শুরু করুন।");
        if (settings.auto) setTimeout(function () { checkDocument("doc", true); }, 400);
      } else if (state.web) {
        setStatus("লেখা পেস্ট করে 'লেখা চেক করুন' চাপুন।");
      } else {
        setStatus("সীমিত মোড: লেখা সিলেক্ট করে 'নির্বাচিত অংশ চেক' চাপুন।");
      }
    });
  });

  function detectCapabilities() {
    var req = Office.context && Office.context.requirements;
    function sup(set, v) { try { return !!(req && req.isSetSupported(set, v)); } catch (e) { return false; } }
    state.hasApi = sup("WordApi", "1.1") && typeof Word !== "undefined";
    state.hasApi13 = sup("WordApi", "1.3");
    state.annotSupported = sup("WordApi", "1.7");
    state.popupSupported = sup("WordApi", "1.8");
    if (state.web) {
      state.mode = "legacy";
      $("webBox").style.display = "";
      $("btnCheckAll").textContent = "লেখা চেক করুন";
      $("btnCheckSel").style.display = "none";
      $("btnClear").textContent = "তালিকা মুছুন";
      var b0 = $("modeBadge"); b0.textContent = "ওয়েব মোড (Word ছাড়া)"; b0.className = "badge warn";
      return;
    }
    if (!state.hasApi) state.mode = "legacy";
    else state.mode = (state.annotSupported && settings.annot) ? "full" : "panel";
    updateModeBadge();
  }
  function updateModeBadge() {
    var b = $("modeBadge");
    if (state.mode === "full") { b.textContent = "পূর্ণ মোড: ডকুমেন্টে দাগ"; b.className = "badge ok"; }
    else if (state.mode === "panel") { b.textContent = "প্যানেল মোড"; b.className = "badge warn"; }
    else { b.textContent = "সীমিত মোড (পুরনো Word)"; b.className = "badge warn"; }
    var auto = $("autoWrap");
    if (auto) auto.style.display = state.mode === "legacy" ? "none" : "";
  }
  function updateNetBadge() {
    var b = $("netBadge");
    var on = navigator.onLine !== false;
    b.textContent = on ? "অনলাইন" : "অফলাইন — তবু কাজ চলবে";
    b.className = "badge " + (on ? "ok" : "warn");
  }
  window.addEventListener("online", updateNetBadge);
  window.addEventListener("offline", updateNetBadge);

  function registerServiceWorker() {
    try {
      if ("serviceWorker" in navigator && location.protocol === "https:") {
        navigator.serviceWorker.register("sw.js").then(function () {}, function () {});
      }
    } catch (e) { /* পুরনো ব্রাউজারে service worker নেই */ }
  }

  function loadScript(src, cb, fail) {
    var s = document.createElement("script");
    s.src = src;
    s.onload = function () { cb(); };
    s.onerror = function () { if (fail) fail(); };
    document.body.appendChild(s);
  }
  function loadData(cb) {
    loadScript("data/bn-data.js", function () {
      try {
        BNSpell.init(window.BN_DATA);
        window.BN_DATA = null;
        cb();
      } catch (e) { $("loadingText").textContent = "শব্দভান্ডার চালু করা যায়নি: " + errText(e); }
    }, function () {
      $("loadingText").textContent = "শব্দভান্ডার লোড করা যায়নি। প্রথমবার ইন্টারনেট সংযোগ লাগবে; সংযোগ দিয়ে প্যানেলটি আবার খুলুন।";
    });
  }
  var bijoyLoading = false;
  function withBijoy(cb) {
    if (window.BijoyConverter) return cb();
    if (bijoyLoading) return setTimeout(function () { withBijoy(cb); }, 200);
    bijoyLoading = true;
    loadScript("lib/bijoy-converter.js", function () { bijoyLoading = false; cb(); },
      function () { bijoyLoading = false; setConvStatus("কনভার্টার লোড করা যায়নি।", "err"); });
  }

  // ---------------- UI বাঁধাই ----------------
  function bindUi() {
    var tabs = $("tabs").getElementsByTagName("a");
    for (var i = 0; i < tabs.length; i++) {
      tabs[i].addEventListener("click", function (ev) { ev.preventDefault(); showTab(this.getAttribute("data-tab")); });
    }
    onClick("btnCheckAll", function () { checkDocument("doc"); });
    onClick("btnCheckSel", function () { checkDocument("selection"); });
    onClick("btnFixAll", fixAllSure);
    onClick("btnClear", clearAll);
    onClick("btnApplyLegacy", applyLegacy);
    $("chkAuto").checked = !!settings.auto;
    $("chkAuto").addEventListener("change", function () {
      settings.auto = this.checked; saveSettings(); startAuto();
      if (settings.auto) checkDocument("doc", true);
    });
    onClick("btnAddWord", function () {
      var w = $("userWordInput").value.replace(/^\s+|\s+$/g, "");
      if (!w) return;
      addUserWord(w); $("userWordInput").value = "";
    });
    $("optAnnot").addEventListener("change", function () {
      settings.annot = this.checked; saveSettings();
      if (!settings.annot && state.mode === "full") { clearAnnotations(function () {}); }
      detectCapabilities();
      if (settings.annot && state.mode === "full") reannotateAll();
    });
    $("optHighlight").addEventListener("change", function () { settings.highlight = this.checked; saveSettings(); });
    $("optInterval").addEventListener("change", function () { settings.interval = parseInt(this.value, 10) || 2500; saveSettings(); startAuto(); });
    onClick("btnExport", function () {
      $("backupText").value = JSON.stringify({ app: "bnspell", v: 1, userWords: userWords, ignoredWords: ignoredWords, settings: settings });
      try { $("backupText").select(); } catch (e) {}
    });
    onClick("btnImport", function () {
      try {
        var o = JSON.parse($("backupText").value);
        if (o.userWords) for (var i = 0; i < o.userWords.length; i++) if (indexOf(userWords, o.userWords[i]) < 0) userWords.push(o.userWords[i]);
        if (o.ignoredWords) for (i = 0; i < o.ignoredWords.length; i++) if (indexOf(ignoredWords, o.ignoredWords[i]) < 0) ignoredWords.push(o.ignoredWords[i]);
        if (o.settings) { settings = mergeSettings(o.settings); saveSettings(); }
        persistWords(); renderSettings(); recheckLocal();
        alertStatus("ইমপোর্ট সম্পন্ন।");
      } catch (e) { alertStatus("ইমপোর্ট করা যায়নি — লেখাটি ঠিকভাবে পেস্ট হয়েছে কি না দেখুন।", true); }
    });
    onClick("btnReset", function () {
      confirmClick($("btnReset"), function () {
        settings = mergeSettings({}); userWords = []; ignoredWords = [];
        saveSettings(); persistWords(); renderSettings(); recheckLocal();
      });
    });
    onClick("btnBulkAll", function () { confirmClick($("btnBulkAll"), fixAllGroups); });
    onClick("btnConvSel", function () { withBijoy(convertSelection); });
    onClick("btnConvDoc", function () { withBijoy(convertDocument); });
    onClick("btnConvText", function () {
      withBijoy(function () {
        var t = $("convIn").value;
        $("convOut").value = convDir() === "b2u" ? BijoyConverter.bijoyToUnicode(t, { keepEnglish: true }) : BijoyConverter.unicodeToBijoy(t);
      });
    });
    onClick("btnConvSwap", function () {
      setConvDir(convDir() === "b2u" ? "u2b" : "b2u");
      var o = $("convOut").value; if (o) { $("convIn").value = o; $("convOut").value = ""; }
    });
    onClick("btnConvCopy", function () {
      var t = $("convOut"); try { t.select(); document.execCommand("copy"); setConvStatus("কপি হয়েছে।", "okc"); } catch (e) {}
    });
    var radios = document.getElementsByName("convDir");
    for (var r = 0; r < radios.length; r++) radios[r].addEventListener("change", function () { setConvDir(this.value); });
    $("convFont").addEventListener("change", function () { store.set(convDir() === "b2u" ? "convFontU" : "convFontB", this.value); });
    setConvDir(store.get("convDir", "b2u"));
    $("aboutInfo").innerHTML = "সংস্করণ " + esc(VERSION) + " · শব্দভান্ডার: LibreOffice bn_BD (GPL-2.0) + প্রমিত বানান তালিকা · কনভার্টার: @kovapdf/bijoy-unicode (MIT)";
  }
  function indexOf(arr, v) { for (var i = 0; i < arr.length; i++) if (arr[i] === v) return i; return -1; }
  function alertStatus(msg, err) { setStatus(msg, err ? "err" : "okc"); }

  function showTab(name) {
    var tabs = $("tabs").getElementsByTagName("a");
    for (var i = 0; i < tabs.length; i++) tabs[i].className = tabs[i].getAttribute("data-tab") === name ? "active" : "";
    var secs = ["issues", "bulk", "settings", "convert", "help"];
    for (i = 0; i < secs.length; i++) $("tab-" + secs[i]).className = "tab" + (secs[i] === name ? " active" : "");
    if (name === "settings") renderSettings();
  }

  // ---------------- ইঞ্জিন ব্যবহার ----------------
  function engineOpts(skipTrailing) { return { categories: settings.categories, skipTrailing: !!skipTrailing }; }

  function analyze(text, partial) {
    return { text: text, res: BNSpell.checkParagraph(text, engineOpts(partial)), issues: [], partial: !!partial };
  }
  function recomputeIssues() {
    var res = [], i;
    for (i = 0; i < state.paras.length; i++) res.push(state.paras[i].res);
    var st = settings.categories.style ? BNSpell.resolveStyle(res).issues : null;
    for (i = 0; i < state.paras.length; i++) {
      var p = state.paras[i];
      var list = p.res.issues.concat(st ? st[i] : []), out = [];
      for (var j = 0; j < list.length; j++) {
        if (state.ignoredOcc[occKey(p.text, list[j])]) continue;
        if (!settings.categories[list[j].category]) continue;
        out.push(list[j]);
      }
      out.sort(function (a, b) { return a.start - b.start; });
      p.issues = out;
    }
  }
  function recheckLocal() {
    if (state.mode === "legacy") { if (state.legacy) legacyAnalyze(state.legacy.text, state.legacy.isDoc); return; }
    for (var i = 0; i < state.paras.length; i++) state.paras[i] = analyze(state.paras[i].text, false);
    recomputeIssues();
    render();
    if (state.mode === "full") reannotateAll();
  }

  // ---------------- পুরো ডকুমেন্ট / নির্বাচিত অংশ চেক ----------------
  function checkDocument(scope, quiet) {
    if (!state.ready) return;
    if (state.mode === "legacy") return legacyCheck(scope);
    if (state.busy) return;
    setBusy(true, quiet ? undefined : "পরীক্ষা চলছে…");
    var t0 = new Date().getTime();
    Word.run(function (ctx) {
      var paras = scope === "selection" ? ctx.document.getSelection().paragraphs : ctx.document.body.paragraphs;
      paras.load("text");
      return ctx.sync().then(function () {
        var texts = [];
        for (var i = 0; i < paras.items.length; i++) texts.push(paras.items[i].text);
        if (scope === "selection" && texts.length === 0) throw new Error("কিছু সিলেক্ট করা নেই");
        state.scope = scope;
        state.paras = [];
        for (i = 0; i < texts.length; i++) state.paras.push(analyze(texts[i], false));
        recomputeIssues();
        state.annMap = {};
        if (state.mode === "full") return annotate(ctx, paras, null);
        if (settings.highlight) return clearHighlights(ctx).then(function () { return highlightIssues(ctx, paras); });
      });
    }).then(function () {
      var n = countIssues();
      setBusy(false, quiet ? undefined : (n ? bn(n) + "টি সম্ভাব্য ভুল পাওয়া গেছে (" + bn(new Date().getTime() - t0) + " মি.সে.)" : "কোনো ভুল পাওয়া যায়নি। 👍"));
      render();
    }, function (e) {
      setBusy(false); setStatus("পরীক্ষা করা যায়নি: " + errText(e), "err");
    });
  }
  function countIssues() { var n = 0; for (var i = 0; i < state.paras.length; i++) n += state.paras[i].issues.length; return n; }

  // ---------------- দাগ (annotations) ----------------
  function critiqueFor(is) {
    var c = { colorScheme: CAT[is.category] ? CAT[is.category].color : "Red", start: is.start, length: Math.max(1, is.length) };
    if (state.popupSupported) {
      var sugs = [];
      for (var i = 0; i < is.suggestions.length && sugs.length < 5; i++) if (is.suggestions[i]) sugs.push(is.suggestions[i]);
      if (sugs.length) c.popupOptions = { brandingTextResourceId: "BN.Popup.Brand", titleResourceId: "BN.Popup.Title", subtitleResourceId: "BN.Popup.Subtitle", suggestions: sugs };
    }
    return c;
  }
  // indices = null হলে সব অনুচ্ছেদ। paraMap: state index -> Word paragraph index (ডিফল্ট একই)
  function annotate(ctx, paras, indices, paraMap) {
    // দাগ দেওয়া ব্যর্থ হলে (যেমন সাবস্ক্রিপশন নেই) প্যানেল মোডে চলে যাওয়া
    return runAnnotate(ctx, paras, indices, paraMap).then(null, function (e) {
      state.mode = "panel"; updateModeBadge();
      setStatus("এই Word-এ ডকুমেন্টে দাগ দেওয়া যাচ্ছে না, তাই শুধু তালিকা দেখানো হবে। (" + errText(e) + ")", "err");
    });
  }
  function runAnnotate(ctx, paras, indices, paraMap) {
    var list = [], i;
    if (indices) list = indices.slice(); else for (i = 0; i < state.paras.length; i++) list.push(i);
    var CHUNK = 150;
    function wordPara(si) { var wi = paraMap ? paraMap[si] : si; return (wi === undefined || wi < 0) ? null : paras.items[wi]; }
    function step(pos) {
      if (pos >= list.length) return OfficeExtension.Promise.resolve();
      var part = list.slice(pos, pos + CHUNK), colls = [], k;
      for (k = 0; k < part.length; k++) {
        var wp = wordPara(part[k]); if (!wp) { colls.push(null); continue; }
        var a = wp.getAnnotations(); a.load("id"); colls.push(a);
      }
      return ctx.sync().then(function () {
        for (var k = 0; k < colls.length; k++) {
          if (!colls[k]) continue;
          for (var j = 0; j < colls[k].items.length; j++) { delete state.annMap[colls[k].items[j].id]; colls[k].items[j].delete(); }
        }
        var results = [];
        for (k = 0; k < part.length; k++) {
          var p = state.paras[part[k]], wp = wordPara(part[k]);
          if (!wp || !p || !p.issues.length) continue;
          var crit = [];
          for (var j = 0; j < p.issues.length; j++) crit.push(critiqueFor(p.issues[j]));
          results.push({ p: p, r: wp.insertAnnotations({ critiques: crit }) });
        }
        return ctx.sync().then(function () {
          for (var k = 0; k < results.length; k++) {
            var ids = results[k].r.value || [];
            for (var j = 0; j < ids.length; j++) if (results[k].p.issues[j]) state.annMap[ids[j]] = results[k].p.issues[j];
          }
          return step(pos + CHUNK);
        });
      });
    }
    return step(0);
  }

  function reannotateAll() {
    if (state.mode !== "full" || state.busy || !state.paras.length) return;
    Word.run(function (ctx) {
      var paras = ctx.document.body.paragraphs; paras.load("text");
      return ctx.sync().then(function () {
        var map = mapStateToWord(paras);
        return annotate(ctx, paras, null, map);
      });
    }).then(null, function (e) { setStatus("দাগ হালনাগাদ করা যায়নি: " + errText(e), "err"); });
  }
  function clearAnnotations(cb) {
    Word.run(function (ctx) {
      var paras = ctx.document.body.paragraphs; paras.load("text");
      return ctx.sync().then(function () {
        var colls = [];
        for (var i = 0; i < paras.items.length; i++) { var a = paras.items[i].getAnnotations(); a.load("id"); colls.push(a); }
        return ctx.sync().then(function () {
          for (var i = 0; i < colls.length; i++) for (var j = 0; j < colls[i].items.length; j++) colls[i].items[j].delete();
          return ctx.sync();
        });
      });
    }).then(function () { state.annMap = {}; cb(); }, function () { cb(); });
  }

  // state.paras -> Word অনুচ্ছেদের সূচক (লেখা মিলিয়ে)
  function mapStateToWord(paras) {
    var map = [], used = {}, i, j;
    var n = paras.items.length;
    for (i = 0; i < state.paras.length; i++) {
      var t = state.paras[i].text, found = -1;
      if (state.scope === "doc" && i < n && paras.items[i].text === t && !used[i]) found = i;
      else for (j = 0; j < n; j++) if (!used[j] && paras.items[j].text === t) { found = j; break; }
      if (found >= 0) used[found] = 1;
      map.push(found);
    }
    return map;
  }

  function registerWordEvents() {
    try {
      Office.context.document.addHandlerAsync(Office.EventType.DocumentSelectionChanged, function () {
        if (!settings.auto) return;
        clearTimeout(selTimer); selTimer = setTimeout(autoTick, 700);
      });
    } catch (e) { /* কিছু Word-এ ইভেন্ট নেই */ }
    if (!state.annotSupported) return;
    Word.run(function (ctx) {
      ctx.document.onAnnotationClicked.add(onAnnotationClicked);
      if (state.popupSupported) ctx.document.onAnnotationPopupAction.add(onAnnotationPopup);
      return ctx.sync();
    }).then(null, function () { /* ইভেন্ট না থাকলে শুধু তালিকা থেকে কাজ চলবে */ });
  }
  var selTimer = null;

  function onAnnotationClicked(args) {
    var is = state.annMap[args.id];
    if (!is) return;
    showTab("issues");
    focusIssue(is);
  }
  function onAnnotationPopup(args) {
    var is = state.annMap[args.id];
    if (args.action === "Accept" && args.critiqueSuggestion !== undefined && args.critiqueSuggestion !== null) {
      var sug = args.critiqueSuggestion;
      Word.run(function (ctx) {
        var ann = ctx.document.getAnnotationById(args.id);
        ann.load("critiqueAnnotation/range/text");
        return ctx.sync().then(function () {
          var r = ann.critiqueAnnotation.range;
          if (is && r.text === is.word && sug !== is.word) r.insertText(sug, "Replace");
          return ctx.sync();
        });
      }).then(function () { setTimeout(autoTick, 150); }, function () { setTimeout(autoTick, 150); });
    } else if (is) {
      ignoreOccurrence(is);
    }
  }

  // ---------------- অটো চেক ----------------
  var autoTimer = null;
  function startAuto() {
    if (autoTimer) { clearInterval(autoTimer); autoTimer = null; }
    if (settings.auto && state.mode !== "legacy") {
      var iv = Math.max(settings.interval || 2500, state.lastTickMs * 4);
      autoTimer = setInterval(autoTick, iv);
    }
  }
  function autoTick() {
    if (!state.ready || !settings.auto || state.busy || state.tickBusy || state.mode === "legacy") return;
    state.tickBusy = true;
    var t0 = new Date().getTime();
    Word.run(function (ctx) {
      var paras = ctx.document.body.paragraphs;
      paras.load("text");
      return ctx.sync().then(function () {
        var n = paras.items.length;
        if (n > LARGE_DOC) return tickSelectionOnly(ctx);
        var texts = [], i;
        for (i = 0; i < n; i++) texts.push(paras.items[i].text);
        var old = state.scope === "doc" ? state.paras : [];
        // পুরনো অনুচ্ছেদ লেখা অনুযায়ী খুঁজে রাখা (অনুচ্ছেদ সরে গেলেও আবার চেক না করতে)
        var pool = {};
        for (i = 0; i < old.length; i++) { (pool[old[i].text] = pool[old[i].text] || []).push(i); }
        var usedOld = {}, next = [], changed = [];
        for (i = 0; i < n; i++) {
          var t = texts[i], o = null;
          if (i < old.length && old[i].text === t && !usedOld[i]) { o = old[i]; usedOld[i] = 1; }
          else if (pool[t]) {
            while (pool[t].length) { var k = pool[t].shift(); if (!usedOld[k]) { o = old[k]; usedOld[k] = 1; break; } }
          }
          if (o && !o.partial) { next.push(o); continue; }
          if (o && o.partial) { next.push(analyze(t, false)); changed.push(i); continue; }
          // নতুন বা বদলানো অনুচ্ছেদ: টাইপ চলছে ধরে নিয়ে শেষ শব্দ বাদ
          var typing = t.length > 0 && !/[\s।,;:!?\)"'”’]$/.test(t);
          next.push(analyze(t, typing)); changed.push(i);
        }
        state.scope = "doc";
        state.paras = next;
        recomputeIssues();
        if (!changed.length) return;
        if (state.mode === "full") return annotate(ctx, paras, changed);
      });
    }).then(function () {
      state.tickBusy = false;
      var dt = new Date().getTime() - t0;
      if (Math.abs(dt - state.lastTickMs) > 400) { state.lastTickMs = dt; startAuto(); }
      renderThrottled();
    }, function () { state.tickBusy = false; });
  }
  function tickSelectionOnly(ctx) {
    // বড় ডকুমেন্ট: শুধু কার্সরের অনুচ্ছেদ চেক করে দাগ দেওয়া
    var sp = ctx.document.getSelection().paragraphs; sp.load("text");
    return ctx.sync().then(function () {
      if (state.mode !== "full") return;
      var saved = state.paras, savedScope = state.scope;
      state.paras = []; state.scope = "selection";
      for (var i = 0; i < sp.items.length; i++) state.paras.push(analyze(sp.items[i].text, false));
      recomputeIssues();
      var idx = []; for (i = 0; i < state.paras.length; i++) idx.push(i);
      var cur = state.paras;
      return annotate(ctx, sp, idx).then(function () {
        // মূল তালিকা অপরিবর্তিত রাখা, তবে বর্তমান অনুচ্ছেদের ফল হালনাগাদ
        state.paras = saved.length ? saved : cur; state.scope = saved.length ? savedScope : "selection";
      });
    });
  }
  var renderTimer = null;
  function renderThrottled() { if (renderTimer) return; renderTimer = setTimeout(function () { renderTimer = null; render(); }, 300); }

  // ---------------- সংশোধন ----------------
  // ভুলের চারপাশের "জানালা" — Word-এ খোঁজার জন্য
  function buildWindow(text, is, sug) {
    var a = is.start, b = is.start + is.length;
    var wordLike = /^[ঀ-৿‌‍]+$/.test(is.word);
    if (!wordLike) {
      // ফাঁকা/যতিচিহ্ন: আগের শব্দ ও পরের একটি অক্ষরসহ খুঁজি, যাতে ঠিক জায়গা পাওয়া যায়
      var x = a;
      while (x > 0 && /\s/.test(text.charAt(x - 1))) x--;
      while (x > 0 && !/\s/.test(text.charAt(x - 1)) && a - x < 40) x--;
      a = x;
      // আগে কোনো শব্দ না থাকলে পরের একটি অক্ষর নিয়ে খোঁজা
      if (a === is.start && b < text.length) b++;
    }
    var find = text.substring(a, b);
    var replace = text.substring(a, is.start) + sug + text.substring(is.start + is.length, b);
    var occ = 0, pos = 0, f;
    while ((f = text.indexOf(find, pos)) >= 0 && f < a) { occ++; pos = f + find.length; }
    return { find: find, replace: replace, occ: occ, a: a, b: b };
  }
  function searchText(s) { return s.replace(/\^/g, "^^"); }

  function findParaIndex(paras, is) {
    var p = paraOf(is);
    if (!p) return -1;
    var si = indexOf(state.paras, p);
    var n = paras.items.length;
    if (state.scope === "doc" && si >= 0 && si < n && paras.items[si].text === p.text) return si;
    for (var j = 0; j < n; j++) if (paras.items[j].text === p.text) return j;
    return -1;
  }
  function paraOf(is) {
    for (var i = 0; i < state.paras.length; i++) if (indexOf(state.paras[i].issues, is) >= 0) return state.paras[i];
    return null;
  }

  function applyFix(is, sug) {
    if (state.mode === "legacy") return legacyChoose(is, sug);
    if (state.busy) return;
    var p = paraOf(is);
    if (!p) return;
    setBusy(true, "সংশোধন হচ্ছে…");
    var newText = null, wIdx = -1;
    Word.run(function (ctx) {
      var paras = ctx.document.body.paragraphs; paras.load("text");
      return ctx.sync().then(function () {
        wIdx = findParaIndex(paras, is);
        if (wIdx < 0) throw new Error("অনুচ্ছেদটি বদলে গেছে — আবার চেক করুন");
        var w = buildWindow(p.text, is, sug);
        var found = paras.items[wIdx].search(searchText(w.find), { matchCase: true });
        found.load("text");
        return ctx.sync().then(function () {
          if (found.items.length <= w.occ) throw new Error("লেখাটি খুঁজে পাওয়া যায়নি — আবার চেক করুন");
          found.items[w.occ].insertText(w.replace, "Replace");
          newText = p.text.substr(0, w.a) + w.replace + p.text.substr(w.b);
          return ctx.sync();
        }).then(function () {
          var si = indexOf(state.paras, p);
          state.paras[si] = analyze(newText, false);
          recomputeIssues();
          if (state.mode === "full") {
            var map = {}; map[si] = wIdx;
            return annotate(ctx, paras, [si], map);
          }
        });
      });
    }).then(function () {
      setBusy(false, "ঠিক করা হয়েছে: " + is.word + " → " + (sug || "(মুছে ফেলা)"));
      render();
    }, function (e) { setBusy(false); setStatus(errText(e), "err"); });
  }

  function fixAllSure() {
    var pairs = [];
    for (var i = 0; i < state.paras.length; i++) {
      var p = state.paras[i];
      for (var j = 0; j < p.issues.length; j++) {
        var is = p.issues[j];
        if (is.autoFix && is.suggestions.length && (!state.filter || state.filter === is.category)) pairs.push({ is: is, sug: is.suggestions[0] });
      }
    }
    if (!pairs.length) { setStatus("একসাথে ঠিক করার মতো নিশ্চিত ভুল নেই। বাকিগুলো তালিকা থেকে দেখে ঠিক করুন।"); return; }
    applyMany(pairs, "নিশ্চিত ভুলগুলো ঠিক করা হচ্ছে…");
  }

  // অনেকগুলো সংশোধন একসাথে: pairs = [{is, sug}]
  function applyMany(pairs, busyMsg, done) {
    if (!pairs.length) return;
    if (state.mode === "legacy") {
      if (!state.legacy || state.legacy.isDoc) { setStatus("আগে লেখা সিলেক্ট করে 'নির্বাচিত অংশ চেক' দিন।", "err"); return; }
      for (var q = 0; q < pairs.length; q++) pairs[q].is.chosen = pairs[q].sug;
      applyLegacy();
      if (done) done();
      return;
    }
    if (state.busy) return;
    // অনুচ্ছেদ অনুযায়ী ভাগ
    var jobs = [], byPara = {};
    for (var i = 0; i < pairs.length; i++) {
      var p = paraOf(pairs[i].is); if (!p) continue;
      var si = indexOf(state.paras, p);
      if (!byPara[si]) { byPara[si] = { si: si, p: p, list: [] }; jobs.push(byPara[si]); }
      byPara[si].list.push(pairs[i]);
    }
    setBusy(true, busyMsg || "ঠিক করা হচ্ছে…");
    var fixed = 0;
    Word.run(function (ctx) {
      var paras = ctx.document.body.paragraphs; paras.load("text");
      return ctx.sync().then(function () {
        var map = mapStateToWord(paras), ops = [];
        for (var k = 0; k < jobs.length; k++) {
          var job = jobs[k], wIdx = map[job.si];
          if (wIdx === undefined || wIdx < 0) continue;
          // ডান থেকে বামে, একে অপরের ওপর না পড়ে এমনভাবে
          var wins = [];
          for (var j = 0; j < job.list.length; j++) wins.push({ is: job.list[j].is, w: buildWindow(job.p.text, job.list[j].is, job.list[j].sug) });
          wins.sort(function (x, y) { return y.w.a - x.w.a; });
          var lastA = Infinity, chosen = [];
          for (j = 0; j < wins.length; j++) if (wins[j].w.b <= lastA) { chosen.push(wins[j]); lastA = wins[j].w.a; }
          for (j = 0; j < chosen.length; j++) {
            var f = paras.items[wIdx].search(searchText(chosen[j].w.find), { matchCase: true });
            f.load("text");
            chosen[j].found = f;
          }
          ops.push({ job: job, wIdx: wIdx, chosen: chosen });
        }
        return ctx.sync().then(function () {
          for (var k = 0; k < ops.length; k++) {
            var text = ops[k].job.p.text;
            for (var j = 0; j < ops[k].chosen.length; j++) {
              var c = ops[k].chosen[j];
              if (c.found.items.length > c.w.occ) {
                c.found.items[c.w.occ].insertText(c.w.replace, "Replace");
                text = text.substr(0, c.w.a) + c.w.replace + text.substr(c.w.b);
                fixed++;
              }
            }
            ops[k].newText = text;
          }
          return ctx.sync();
        }).then(function () {
          var idx = [], map2 = {};
          for (var k = 0; k < ops.length; k++) {
            var si = ops[k].job.si;
            state.paras[si] = analyze(ops[k].newText, false);
            idx.push(si); map2[si] = ops[k].wIdx;
          }
          recomputeIssues();
          if (state.mode === "full" && idx.length) return annotate(ctx, paras, idx, map2);
        });
      });
    }).then(function () {
      var skipped = pairs.length - fixed;
      setBusy(false, bn(fixed) + "টি ভুল ঠিক করা হয়েছে।" + (skipped > 0 ? " (" + bn(skipped) + "টি পাশাপাশি থাকায় বাকি রইল — আবার চাপুন)" : ""));
      render();
      if (done) done();
    }, function (e) { setBusy(false); setStatus("সব ঠিক করা যায়নি: " + errText(e), "err"); });
  }

  function selectIssue(is) {
    if (state.mode === "legacy") return;
    var p = paraOf(is); if (!p) return;
    Word.run(function (ctx) {
      var paras = ctx.document.body.paragraphs; paras.load("text");
      return ctx.sync().then(function () {
        var wIdx = findParaIndex(paras, is);
        if (wIdx < 0) throw new Error("অনুচ্ছেদটি বদলে গেছে — আবার চেক করুন");
        var wordLike = /^[ঀ-৿‌‍]+$/.test(is.word);
        var w = wordLike ? { find: is.word, occ: countBefore(p.text, is.word, is.start) } : buildWindow(p.text, is, is.word);
        var f = paras.items[wIdx].search(searchText(w.find), { matchCase: true }); f.load("text");
        return ctx.sync().then(function () {
          if (f.items.length > w.occ) f.items[w.occ].select(); else paras.items[wIdx].select();
          return ctx.sync();
        });
      });
    }).then(null, function (e) { setStatus(errText(e), "err"); });
  }
  function countBefore(text, find, a) { var occ = 0, pos = 0, f; while ((f = text.indexOf(find, pos)) >= 0 && f < a) { occ++; pos = f + find.length; } return occ; }

  function ignoreOccurrence(is) {
    var p = paraOf(is); if (!p) return;
    state.ignoredOcc[occKey(p.text, is)] = 1;
    refreshAfterLocalChange([indexOf(state.paras, p)]);
  }
  function ignoreEverywhere(is) {
    var w = BNSpell.normalize(is.word);
    if (indexOf(ignoredWords, w) < 0) ignoredWords.push(w);
    persistWords(); BNSpell.setIgnored(ignoredWords);
    recheckLocal();
  }
  function addUserWord(w) {
    w = BNSpell.normalize(w);
    if (indexOf(userWords, w) < 0) userWords.push(w);
    persistWords(); BNSpell.setUserWords(userWords);
    renderSettings(); recheckLocal();
  }
  function persistWords() { store.set("userWords", userWords); store.set("ignoredWords", ignoredWords); }

  function refreshAfterLocalChange(indices) {
    recomputeIssues();
    render();
    if (state.mode === "full" && !state.busy) {
      Word.run(function (ctx) {
        var paras = ctx.document.body.paragraphs; paras.load("text");
        return ctx.sync().then(function () { return annotate(ctx, paras, indices, mapStateToWord(paras)); });
      }).then(null, function () {});
    }
  }

  function clearAll() {
    if (state.mode === "legacy") { state.legacy = null; render(); return; }
    setBusy(true, "দাগ মুছে ফেলা হচ্ছে…");
    var done = function () { state.paras = []; state.annMap = {}; setBusy(false, "দাগ ও তালিকা মুছে ফেলা হয়েছে।"); render(); };
    Word.run(function (ctx) { return clearHighlights(ctx); }).then(function () {
      if (state.annotSupported) clearAnnotations(done); else done();
    }, function () { if (state.annotSupported) clearAnnotations(done); else done(); });
  }

  // ---------------- পুরনো Word-এ হাইলাইট ----------------
  function highlightIssues(ctx, paras) {
    var recs = [], i, j;
    for (i = 0; i < state.paras.length && i < paras.items.length; i++) {
      var p = state.paras[i];
      for (j = 0; j < p.issues.length; j++) {
        var is = p.issues[j];
        if (!/^[ঀ-৿‌‍]+$/.test(is.word)) continue;
        var f = paras.items[i].search(searchText(is.word), { matchCase: true });
        f.load("font/highlightColor");
        recs.push({ f: f, occ: countBefore(p.text, is.word, is.start), word: is.word });
      }
    }
    return ctx.sync().then(function () {
      for (var k = 0; k < recs.length; k++) {
        var r = recs[k];
        if (r.f.items.length > r.occ) {
          var hc = r.f.items[r.occ].font.highlightColor;
          if (!hc) { r.f.items[r.occ].font.highlightColor = HL_COLOR; state.highlighted.push(r.word); }
        }
      }
      return ctx.sync();
    });
  }
  function clearHighlights(ctx) {
    if (!state.highlighted.length) return OfficeExtension.Promise.resolve();
    var words = {}, list = [], i;
    for (i = 0; i < state.highlighted.length; i++) if (!words[state.highlighted[i]]) { words[state.highlighted[i]] = 1; list.push(state.highlighted[i]); }
    var colls = [];
    for (i = 0; i < list.length; i++) { var f = ctx.document.body.search(searchText(list[i]), { matchCase: true }); f.load("font/highlightColor"); colls.push(f); }
    return ctx.sync().then(function () {
      for (var k = 0; k < colls.length; k++) for (var j = 0; j < colls[k].items.length; j++) {
        var hc = String(colls[k].items[j].font.highlightColor || "").toUpperCase();
        if (hc === HL_COLOR || hc === "PINK" || hc === "MAGENTA") colls[k].items[j].font.highlightColor = null;
      }
      state.highlighted = [];
      return ctx.sync();
    });
  }

  // ---------------- পুরনো Word (2013) মোড ----------------
  function legacyCheck(scope) {
    if (state.web) { legacyAnalyze($("webText").value, false); return; }
    if (scope === "doc") {
      setStatus("ডকুমেন্টের লেখা পড়া হচ্ছে…");
      readWholeDocText(function (text) { legacyAnalyze(text, true); },
        function () { setStatus("এই Word থেকে পুরো ডকুমেন্ট পড়া যায়নি। লেখা সিলেক্ট করে 'নির্বাচিত অংশ চেক' দিন।", "err"); });
      return;
    }
    Office.context.document.getSelectedDataAsync(Office.CoercionType.Text, function (r) {
      if (r.status !== Office.AsyncResultStatus.Succeeded || !r.value) { setStatus("আগে কিছু লেখা সিলেক্ট করুন।", "err"); return; }
      legacyAnalyze(r.value, false);
    });
  }
  function readWholeDocText(ok, fail) {
    try {
      Office.context.document.getFileAsync(Office.FileType.Text, { sliceSize: 65536 }, function (res) {
        if (res.status !== Office.AsyncResultStatus.Succeeded) return fail();
        var file = res.value, n = file.sliceCount, got = 0, parts = [];
        function next(i) {
          file.getSliceAsync(i, function (sr) {
            if (sr.status !== Office.AsyncResultStatus.Succeeded) { file.closeAsync(); return fail(); }
            parts[i] = sr.value.data; got++;
            if (got === n) { file.closeAsync(); ok(parts.join("")); } else next(i + 1);
          });
        }
        if (n === 0) { file.closeAsync(); ok(""); } else next(0);
      });
    } catch (e) { fail(); }
  }
  function legacyAnalyze(text, isDoc) {
    var issues = BNSpell.checkText(text, engineOpts(false));
    var out = [];
    for (var i = 0; i < issues.length; i++) if (settings.categories[issues[i].category]) out.push(issues[i]);
    state.legacy = { text: text, issues: out, isDoc: isDoc };
    // render() পুরনো মোডেও state.paras থেকে কার্ড বানায়
    var paras = text.split(/\r\n|\r|\n/);
    state.paras = [];
    for (i = 0; i < paras.length; i++) state.paras.push({ text: paras[i], res: null, issues: [], partial: false });
    for (i = 0; i < out.length; i++) state.paras[out[i].paragraph].issues.push(out[i]);
    setStatus(out.length ? bn(out.length) + "টি সম্ভাব্য ভুল পাওয়া গেছে।" + (isDoc ? " ঠিক করতে সংশ্লিষ্ট লেখা সিলেক্ট করে 'নির্বাচিত অংশ চেক' দিন।" : "") : "কোনো ভুল পাওয়া যায়নি। 👍");
    render();
  }
  function legacyChoose(is, sug) {
    if (state.web) { is.chosen = sug; applyLegacy(); return; }
    if (!state.legacy || state.legacy.isDoc) { setStatus("পুরো ডকুমেন্ট মোডে সরাসরি বদলানো যায় না — লেখা সিলেক্ট করে 'নির্বাচিত অংশ চেক' দিন।", "err"); return; }
    is.chosen = (is.chosen === sug) ? undefined : sug;
    render();
  }
  function applyLegacy() {
    if (!state.legacy || state.legacy.isDoc) return;
    var list = [];
    for (var i = 0; i < state.legacy.issues.length; i++) {
      var is = state.legacy.issues[i];
      if (is.chosen !== undefined) list.push({ offset: is.offset, length: is.length, suggestions: [is.chosen] });
    }
    if (!list.length) { setStatus("কোনো সংশোধন বেছে নেওয়া হয়নি।"); return; }
    var newText = BNSpell.applyFixes(state.legacy.text, list);
    if (state.web) {
      $("webText").value = newText;
      setStatus(bn(list.length) + "টি সংশোধন প্রয়োগ হয়েছে।", "okc");
      legacyAnalyze(newText, false);
      return;
    }
    Office.context.document.setSelectedDataAsync(newText, { coercionType: Office.CoercionType.Text }, function (r) {
      if (r.status === Office.AsyncResultStatus.Succeeded) {
        setStatus(bn(list.length) + "টি সংশোধন প্রয়োগ হয়েছে।", "okc");
        legacyAnalyze(newText, false);
      } else setStatus("প্রয়োগ করা যায়নি: " + (r.error ? r.error.message : ""), "err");
    });
  }

  // ---------------- বিজয় ⇄ ইউনিকোড ----------------
  var UNICODE_FONTS = ["Nikosh", "Kalpurush", "SolaimanLipi", "Siyam Rupali", "Noto Sans Bengali", "Nirmala UI", "Vrinda"];
  var BIJOY_FONTS = ["SutonnyMJ", "SutonnyOMJ", "SalmaMJ", "AnondaMJ", "ChandrabatiMJ", "KongshoMJ", "JamunaMJ", "BoishakhiMJ"];
  var HAS_BN = /[\u0980-\u09FF]/;
  var HAS_LATIN = /[A-Za-z]/;

  function convDir() {
    var r = document.getElementsByName("convDir");
    for (var i = 0; i < r.length; i++) if (r[i].checked) return r[i].value;
    return "b2u";
  }
  function setConvDir(d) {
    var r = document.getElementsByName("convDir");
    for (var i = 0; i < r.length; i++) { r[i].checked = r[i].value === d; r[i].parentNode.className = r[i].checked ? "on" : ""; }
    store.set("convDir", d);
    var fonts = d === "b2u" ? UNICODE_FONTS : BIJOY_FONTS;
    var cur = store.get(d === "b2u" ? "convFontU" : "convFontB", fonts[0]), h = "";
    for (i = 0; i < fonts.length; i++) h += "<option" + (fonts[i] === cur ? " selected" : "") + ">" + fonts[i] + "</option>";
    $("convFont").innerHTML = h;
    if (d === "b2u") {
      $("convNote").textContent = "SutonnyMJ ইত্যাদি বিজয় ফন্টে লেখা বাংলা বানান-পরীক্ষায় ধরা যায় না। আগে ইউনিকোডে রূপান্তর করে নিন।";
      $("btnConvDoc").textContent = "পুরো ডকুমেন্টে বিজয় লেখা খুঁজে ইউনিকোড করুন";
      $("convIn").setAttribute("placeholder", "বিজয়ে লেখা টেক্সট পেস্ট করুন (যেমন: Avwg evsjvq Mvb MvB)");
      $("convPasteNote").textContent = "ফলাফল ইউনিকোড — যেকোনো জায়গায় পেস্ট করলেই বাংলা দেখাবে।";
    } else {
      $("convNote").textContent = "প্রেস, পুরনো ডিজাইন সফটওয়্যার বা বিজয় ফন্ট চায় এমন জায়গার জন্য ইউনিকোড লেখাকে বিজয় (ANSI)-তে রূপান্তর। ইংরেজি শব্দ আগের ফন্টেই থাকবে।";
      $("btnConvDoc").textContent = "পুরো ডকুমেন্টের ইউনিকোড বাংলা বিজয়ে রূপান্তর করুন";
      $("convIn").setAttribute("placeholder", "ইউনিকোড বাংলা পেস্ট করুন (যেমন: আমি বাংলায় গান গাই)");
      $("convPasteNote").textContent = "ফলাফল পেস্ট করার পর লেখাটিতে বিজয় ফন্ট (যেমন SutonnyMJ) দিন। মাঝে ইংরেজি থাকলে সেই অংশের ফন্ট আলাদা করে দিন।";
    }
  }

  // একটি লেখা রূপান্তর; null = বদলানোর দরকার নেই
  function convText(t, d) {
    if (!t) return null;
    var o = d === "b2u" ? BijoyConverter.bijoyToUnicode(t, { keepEnglish: true }) : BijoyConverter.unicodeToBijoy(t);
    return o === t ? null : o;
  }

  // ইউনিকোড → বিজয়: ইংরেজি থাকলে শব্দে শব্দে (ইংরেজি শব্দ বাদ রেখে) রূপান্তর
  function u2bRanges(ctx, rangeOwners, font, onCount) {
    // rangeOwners: Paragraph বা Range, যাদের text লোড করা আছে
    var whole = [], split = [];
    for (var i = 0; i < rangeOwners.length; i++) {
      var r = rangeOwners[i], t = r.text;
      if (!t || !HAS_BN.test(t)) continue;
      if (!HAS_LATIN.test(t)) whole.push(r);
      else if (state.hasApi13) split.push(r);
    }
    for (i = 0; i < whole.length; i++) {
      var o = convText(whole[i].text, "u2b");
      if (o) { var nr = whole[i].insertText(o, "Replace"); nr.font.name = font; onCount(); }
    }
    if (!split.length) return ctx.sync();
    var colls = [];
    for (i = 0; i < split.length; i++) { var c = split[i].getTextRanges([" "], false); c.load("text"); colls.push(c); }
    return ctx.sync().then(function () {
      for (var k = 0; k < colls.length; k++) {
        var hit = false;
        for (var j = colls[k].items.length - 1; j >= 0; j--) {
          var it = colls[k].items[j];
          if (!HAS_BN.test(it.text) || HAS_LATIN.test(it.text)) continue;
          var o2 = convText(it.text, "u2b");
          if (o2) { var rr = it.insertText(o2, "Replace"); rr.font.name = font; hit = true; }
        }
        if (hit) onCount();
      }
      return ctx.sync();
    });
  }

  function convertSelection() {
    var font = $("convFont").value, d = convDir();
    if (state.web) {
      var o = convText($("webText").value, d);
      if (o) $("webText").value = o;
      setConvStatus(o ? "ওপরের লেখার বাক্সটি রূপান্তর হয়েছে।" : "রূপান্তরের মতো লেখা নেই।", o ? "okc" : "");
      return;
    }
    if (state.mode === "legacy") {
      Office.context.document.getSelectedDataAsync(Office.CoercionType.Text, function (r) {
        if (r.status !== Office.AsyncResultStatus.Succeeded || !r.value) { setConvStatus("আগে লেখা সিলেক্ট করুন।", "err"); return; }
        var out = convText(r.value, d);
        if (!out) { setConvStatus("রূপান্তরের মতো লেখা পাওয়া যায়নি।"); return; }
        Office.context.document.setSelectedDataAsync(out, { coercionType: Office.CoercionType.Text }, function (r2) {
          var ok = r2.status === Office.AsyncResultStatus.Succeeded;
          setConvStatus(ok ? "রূপান্তর হয়েছে। এখন লেখাটি সিলেক্ট করে ফন্ট " + font + " দিন।" : "রূপান্তর করা যায়নি।", ok ? "okc" : "err");
        });
      });
      return;
    }
    setBusy(true); setConvStatus("রূপান্তর হচ্ছে…");
    var count = 0;
    Word.run(function (ctx) {
      var sel = ctx.document.getSelection();
      var sp = sel.paragraphs;
      sel.load("text"); sp.load("text");
      return ctx.sync().then(function () {
        if (!sel.text) throw new Error("আগে লেখা সিলেক্ট করুন");
        var owners = sp.items.length <= 1 ? [sel] : sp.items;
        if (d === "u2b") return u2bRanges(ctx, owners, font, function () { count++; });
        for (var i = 0; i < owners.length; i++) {
          var o = convText(owners[i].text, "b2u");
          if (o) { var r = owners[i].insertText(o, "Replace"); r.font.name = font; count++; }
        }
        return ctx.sync();
      });
    }).then(function () {
      setBusy(false);
      setConvStatus(count ? "রূপান্তর সম্পন্ন।" + (d === "b2u" ? " এখন বানান চেক করতে পারেন।" : "") : "রূপান্তরের মতো লেখা পাওয়া যায়নি।", count ? "okc" : "");
    }, function (e) { setBusy(false); setConvStatus(errText(e), "err"); });
  }

  function convertDocument() {
    var d = convDir();
    if (state.web) return convertSelection();
    if (state.mode === "legacy") { setConvStatus("পুরনো Word-এ পুরো ডকুমেন্ট একসাথে রূপান্তর হয় না — অংশ সিলেক্ট করে রূপান্তর করুন।", "err"); return; }
    var font = $("convFont").value;
    setBusy(true); setConvStatus(d === "b2u" ? "বিজয় লেখা খোঁজা হচ্ছে…" : "ইউনিকোড বাংলা রূপান্তর হচ্ছে…");
    var count = 0;
    Word.run(function (ctx) {
      var paras = ctx.document.body.paragraphs;
      paras.load("text,font/name");
      return ctx.sync().then(function () {
        if (d === "u2b") {
          var owners = [];
          for (var q = 0; q < paras.items.length; q++) {
            var fnm = paras.items[q].font.name;
            if (fnm && BijoyConverter.isBijoyFont(fnm)) continue; // আগেই বিজয়
            owners.push(paras.items[q]);
          }
          return u2bRanges(ctx, owners, font, function () { count++; });
        }
        var mixed = [];
        for (var i = 0; i < paras.items.length; i++) {
          var p = paras.items[i], t = p.text, fn = p.font.name;
          if (!t || !/[A-Za-z`~|\u2020\u2021\u2018\u2019\u201C\u201D]/.test(t)) continue;
          if (fn && BijoyConverter.isBijoyFont(fn)) {
            var r = p.insertText(BijoyConverter.bijoyToUnicode(t), "Replace"); r.font.name = font; count++;
          } else if (!fn && state.hasApi13) {
            mixed.push(p);
          } else {
            var det = BijoyConverter.detectEncoding(t);
            if (det.kind === "bijoy" && det.confidence >= 0.5) {
              var r2 = p.insertText(BijoyConverter.bijoyToUnicode(t, { keepEnglish: true }), "Replace"); r2.font.name = font; count++;
            }
          }
        }
        if (!mixed.length) return ctx.sync();
        // একাধিক ফন্টের অনুচ্ছেদ: শব্দে শব্দে ফন্ট দেখে রূপান্তর
        var ranges = [];
        for (i = 0; i < mixed.length; i++) { var tr = mixed[i].getTextRanges([" "], false); tr.load("text,font/name"); ranges.push(tr); }
        return ctx.sync().then(function () {
          for (var k = 0; k < ranges.length; k++) {
            var hit = false;
            for (var j = ranges[k].items.length - 1; j >= 0; j--) {
              var it = ranges[k].items[j];
              if (it.font.name && BijoyConverter.isBijoyFont(it.font.name) && it.text) {
                var rr = it.insertText(BijoyConverter.bijoyToUnicode(it.text), "Replace"); rr.font.name = font; hit = true;
              }
            }
            if (hit) count++;
          }
          return ctx.sync();
        });
      });
    }).then(function () {
      setBusy(false);
      if (d === "b2u") setConvStatus(count ? bn(count) + "টি অনুচ্ছেদ ইউনিকোডে রূপান্তর হয়েছে। এখন বানান চেক করুন।" : "বিজয় ফন্টের কোনো লেখা পাওয়া যায়নি।", count ? "okc" : "");
      else setConvStatus(count ? bn(count) + "টি অনুচ্ছেদ বিজয়ে রূপান্তর হয়েছে (ফন্ট: " + font + ")।" : "রূপান্তরের মতো ইউনিকোড বাংলা পাওয়া যায়নি।", count ? "okc" : "");
    }, function (e) { setBusy(false); setConvStatus(errText(e), "err"); });
  }

  // ---------------- একই ভুল (বাল্ক) ----------------
  function buildGroups() {
    var map = {}, groups = [], i, j;
    for (i = 0; i < state.paras.length; i++) {
      var p = state.paras[i];
      for (j = 0; j < p.issues.length; j++) {
        var is = p.issues[j];
        var key = is.category + "\u0001" + BNSpell.normalize(is.word) + "\u0001" + is.suggestions.join("\u0002") + "\u0001" + (is.category === "punct" ? is.message : "");
        var g = map[key];
        if (!g) { g = map[key] = { key: key, is: is, items: [], paras: [], byPara: {} }; groups.push(g); }
        g.items.push({ pi: i, p: p, is: is });
        if (!g.byPara[i]) { g.byPara[i] = []; g.paras.push(i); }
        g.byPara[i].push(is);
      }
    }
    var out = [];
    for (i = 0; i < groups.length; i++) if (groups[i].items.length >= 2) out.push(groups[i]);
    out.sort(function (a, b) { return b.items.length - a.items.length; });
    return out;
  }
  function groupSug(g) {
    var custom = state.bulkCustom[g.key];
    if (custom) return custom;
    var k = state.bulkChoice[g.key] || 0;
    return g.is.suggestions.length ? g.is.suggestions[Math.min(k, g.is.suggestions.length - 1)] : null;
  }
  function fixGroup(g, paraIndex) {
    var sug = groupSug(g);
    if (sug === null || sug === undefined) { setStatus("আগে একটি সাজেশন বেছে নিন বা সঠিক বানান লিখুন।", "err"); return; }
    var pairs = [];
    for (var i = 0; i < g.items.length; i++) if (paraIndex === undefined || g.items[i].pi === paraIndex) pairs.push({ is: g.items[i].is, sug: sug });
    applyMany(pairs, "'" + g.is.word + "' ঠিক করা হচ্ছে…");
  }
  function fixAllGroups() {
    var groups = buildGroups(), pairs = [], skipped = 0;
    for (var i = 0; i < groups.length; i++) {
      var sug = groupSug(groups[i]);
      if (sug === null || sug === undefined) { skipped++; continue; }
      for (var j = 0; j < groups[i].items.length; j++) pairs.push({ is: groups[i].items[j].is, sug: sug });
    }
    if (!pairs.length) { setStatus("ঠিক করার মতো গ্রুপ নেই।"); return; }
    applyMany(pairs, "সব গ্রুপ ঠিক করা হচ্ছে…", function () {
      if (skipped) setStatus($("bulkStatus").textContent + " " + bn(skipped) + "টি গ্রুপে সাজেশন না থাকায় বাদ রইল।");
    });
  }
  function shownWord(w) {
    if (/^[\u0980-\u09FF\u200C\u200D]+$/.test(w)) return esc(w);
    return /^\s+$/.test(w) ? "ফাঁকা জায়গা" : esc(w.replace(/ /g, "·"));
  }
  function sugLabel(is, s) {
    if (s === "") return is.fixLabel || "মুছে ফেলুন";
    if (/^\s+$/.test(s) || /^[।,;!?:]\s$/.test(s)) return is.fixLabel || "ঠিক করুন";
    return s;
  }
  function renderBulk() {
    var groups = buildGroups(), i;
    $("bulkCount").textContent = groups.length ? bn(groups.length) : "";
    $("btnBulkAll").disabled = !groups.length || state.busy;
    var list = $("bulkList");
    if (!groups.length) {
      list.innerHTML = '<div class="empty">' + (state.paras.length ? "একাধিকবার আসা কোনো ভুল নেই।" : "আগে ডকুমেন্ট চেক করুন।") + "</div>";
      return;
    }
    var h = [];
    for (i = 0; i < groups.length && i < MAX_CARDS; i++) {
      var g = groups[i], is = g.is, c = is.category, cur = groupSug(g);
      var wordLike = /^[\u0980-\u09FF\u200C\u200D]+$/.test(is.word);
      var x = '<div class="card c-' + c + '" data-g="' + i + '">';
      x += '<div class="head"><span><span class="wrong' + (wordLike ? "" : " ws") + '">' + shownWord(is.word) + '</span><span class="count">×' + bn(g.items.length) + '</span></span><span class="cat c-' + c + '">' + CAT[c].label + "</span></div>";
      x += '<div class="msg">' + esc(is.message) + "</div>";
      if (is.suggestions.length) {
        x += '<div class="sugs">';
        for (var k = 0; k < is.suggestions.length; k++) {
          var on = !state.bulkCustom[g.key] && is.suggestions[k] === cur;
          x += '<button class="sug' + (on ? " chosen" : "") + '" data-s="' + k + '">' + esc(sugLabel(is, is.suggestions[k])) + "</button>";
        }
        x += "</div>";
      }
      if (wordLike) x += '<div class="custom"><input type="text" data-custom="1" placeholder="অথবা নিজে সঠিক বানান লিখুন" value="' + esc(state.bulkCustom[g.key] || "") + '"></div>';
      var target = cur === null || cur === undefined ? "" : (cur === "" ? "মুছে ফেলা" : sugLabel(is, cur));
      x += '<button class="btn success bigfix" data-fix="all"' + (target === "" && cur !== "" ? " disabled" : "") + ">সব " + bn(g.items.length) + "টি ঠিক করুন" + (target && wordLike ? " → " + esc(target) : "") + "</button>";
      x += '<div class="paras">';
      for (k = 0; k < g.paras.length && k < 12; k++) {
        var pi = g.paras[k], n = g.byPara[pi].length;
        var label = (state.scope === "doc" ? "অনুচ্ছেদ " + bn(pi + 1) : "অংশ " + bn(pi + 1)) + (n > 1 ? " — " + bn(n) + " বার" : "");
        var snippet = state.paras[pi].text.substr(0, 40);
        x += '<div class="prow"><span class="ptxt" title="' + esc(state.paras[pi].text.substr(0, 200)) + '"><b>' + label + "</b> · " + esc(snippet) + "</span>";
        if (state.mode !== "legacy") x += '<a data-p="' + pi + '" data-act="see">দেখুন</a>';
        x += '<a data-p="' + pi + '" data-act="fix">এখানে ঠিক করুন</a></div>';
      }
      if (g.paras.length > 12) x += '<div class="note">আরও ' + bn(g.paras.length - 12) + "টি অনুচ্ছেদে আছে।</div>";
      x += "</div>";
      x += '<div class="acts">' + (wordLike ? '<a data-a="ignall">সব জায়গায় উপেক্ষা</a>' : "") + (wordLike && (c === "spelling" || c === "standard") ? '<a data-a="add">অভিধানে যোগ</a>' : "") + "</div>";
      x += "</div>";
      h.push(x);
    }
    list.innerHTML = h.join("");
    var cards = list.getElementsByTagName("div");
    for (i = 0; i < cards.length; i++) {
      if (cards[i].className.indexOf("card") !== 0) continue;
      (function (card) {
        var g = groups[+card.getAttribute("data-g")];
        var btns = card.getElementsByTagName("button");
        for (var b = 0; b < btns.length; b++) btns[b].addEventListener("click", function () {
          if (this.getAttribute("data-fix") === "all") { fixGroup(g); return; }
          state.bulkChoice[g.key] = +this.getAttribute("data-s");
          delete state.bulkCustom[g.key];
          renderBulk();
        });
        var inp = card.getElementsByTagName("input")[0];
        if (inp) {
          inp.addEventListener("change", function () {
            var v = this.value.replace(/^\s+|\s+$/g, "");
            if (v) state.bulkCustom[g.key] = BNSpell.normalize(v); else delete state.bulkCustom[g.key];
            renderBulk();
          });
          inp.addEventListener("keydown", function (ev) { if (ev.keyCode === 13) { ev.preventDefault(); this.blur(); } });
        }
        var links = card.getElementsByTagName("a");
        for (var l = 0; l < links.length; l++) links[l].addEventListener("click", function (ev) {
          ev.preventDefault();
          var act = this.getAttribute("data-act"), a = this.getAttribute("data-a");
          if (act === "fix") fixGroup(g, +this.getAttribute("data-p"));
          else if (act === "see") selectIssue(g.byPara[+this.getAttribute("data-p")][0]);
          else if (a === "ignall") ignoreEverywhere(g.is);
          else if (a === "add") addUserWord(g.is.word);
        });
      })(cards[i]);
    }
  }

  // ---------------- তালিকা দেখানো ----------------
  function allIssues() {
    var out = [];
    for (var i = 0; i < state.paras.length; i++) {
      var p = state.paras[i];
      for (var j = 0; j < p.issues.length; j++) out.push({ pi: i, p: p, is: p.issues[j] });
    }
    return out;
  }
  function render() {
    if (!state.ready) return;
    renderBulk();
    var items = allIssues();
    // সারাংশ
    var counts = {}, i;
    for (i = 0; i < items.length; i++) counts[items[i].is.category] = (counts[items[i].is.category] || 0) + 1;
    var sh = "";
    if (items.length) {
      sh += '<span class="chip' + (!state.filter ? " active" : "") + '" data-f="">সব<b>' + bn(items.length) + "</b></span>";
      for (i = 0; i < CAT_ORDER.length; i++) {
        var c = CAT_ORDER[i];
        if (counts[c]) sh += '<span class="chip' + (state.filter === c ? " active" : "") + '" data-f="' + c + '"><i class="dot c-' + c + '"></i>' + CAT[c].label + "<b>" + bn(counts[c]) + "</b></span>";
      }
    }
    var sum = $("summary"); sum.innerHTML = sh;
    var chips = sum.getElementsByTagName("span");
    for (i = 0; i < chips.length; i++) chips[i].addEventListener("click", function () {
      var f = this.getAttribute("data-f"); state.filter = f || null; state.showAll = false; render();
    });

    // লিগেসি বার
    var lb = $("legacyBar");
    if (state.mode === "legacy" && state.legacy && !state.legacy.isDoc) {
      var chosen = 0; for (i = 0; i < state.legacy.issues.length; i++) if (state.legacy.issues[i].chosen !== undefined) chosen++;
      lb.style.display = ""; $("legacyInfo").textContent = "বেছে নেওয়া সংশোধন: " + bn(chosen);
    } else lb.style.display = "none";

    var list = $("list");
    var filtered = [];
    for (i = 0; i < items.length; i++) if (!state.filter || items[i].is.category === state.filter) filtered.push(items[i]);
    if (!filtered.length) {
      list.innerHTML = state.paras.length ? '<div class="empty"><div class="big">✔</div>কোনো ভুল নেই।</div>' :
        '<div class="empty">এখনো চেক করা হয়নি।<br>উপরের বাটন চাপুন' + (state.mode !== "legacy" && settings.auto ? " অথবা লিখতে শুরু করুন" : "") + "।</div>";
      return;
    }
    var limit = state.showAll ? filtered.length : Math.min(filtered.length, MAX_CARDS);
    var html = [];
    for (i = 0; i < limit; i++) html.push(cardHtml(filtered[i], i));
    if (limit < filtered.length) html.push('<div class="more"><button class="btn small" id="btnMore">আরও ' + bn(filtered.length - limit) + "টি দেখুন</button></div>");
    list.innerHTML = html.join("");
    bindCards(filtered);
    if ($("btnMore")) onClick("btnMore", function () { state.showAll = true; render(); });
  }

  function contextHtml(text, is) {
    var a = Math.max(0, is.start - 25), b = Math.min(text.length, is.start + is.length + 25);
    var before = text.substring(a, is.start), mid = text.substring(is.start, is.start + is.length), after = text.substring(is.start + is.length, b);
    if (/^\s+$/.test(mid)) mid = mid.replace(/ /g, "·");
    return (a > 0 ? "…" : "") + esc(before) + "<mark>" + esc(mid) + "</mark>" + esc(after) + (b < text.length ? "…" : "");
  }
  function cardHtml(item, idx) {
    var is = item.is, c = is.category;
    var wordLike = /^[ঀ-৿‌‍]+$/.test(is.word);
    var shown = wordLike ? esc(is.word) : (/^\s+$/.test(is.word) ? "ফাঁকা জায়গা" : esc(is.word.replace(/ /g, "·")));
    var key = issueKey(item.pi, is);
    var h = '<div class="card c-' + c + (state.focusKey === key ? " focus" : "") + '" data-i="' + idx + '">';
    h += '<div class="head"><span class="wrong' + (wordLike ? "" : " ws") + '">' + shown + '</span><span class="cat c-' + c + '">' + CAT[c].label + "</span></div>";
    if (!wordLike || is.word.length < 3) h += '<div class="ctx">' + contextHtml(item.p.text, is) + "</div>";
    h += '<div class="msg">' + esc(is.message) + "</div>";
    if (is.suggestions.length) {
      h += '<div class="sugs">';
      for (var k = 0; k < is.suggestions.length; k++) {
        var s = is.suggestions[k];
        var label = s === "" ? (is.fixLabel || "মুছে ফেলুন") : (/^\s+$/.test(s) || /^[।,;!?:]\s$/.test(s) ? (is.fixLabel || "ঠিক করুন") : s);
        h += '<button class="sug' + (is.chosen === s ? " chosen" : "") + '" data-s="' + k + '">' + esc(label) + "</button>";
      }
      h += "</div>";
    }
    h += '<div class="acts">';
    if (state.mode !== "legacy") h += '<a data-a="sel">ডকুমেন্টে দেখুন</a>';
    h += '<a data-a="ign">উপেক্ষা</a>';
    if (wordLike) h += '<a data-a="ignall">সব জায়গায় উপেক্ষা</a>';
    if (wordLike && (c === "spelling" || c === "standard")) h += '<a data-a="add">অভিধানে যোগ</a>';
    h += "</div></div>";
    return h;
  }
  function bindCards(filtered) {
    var cards = $("list").getElementsByTagName("div");
    for (var i = 0; i < cards.length; i++) {
      if (cards[i].className.indexOf("card") !== 0) continue;
      (function (card) {
        var item = filtered[+card.getAttribute("data-i")];
        var btns = card.getElementsByTagName("button");
        for (var b = 0; b < btns.length; b++) btns[b].addEventListener("click", function () {
          applyFix(item.is, item.is.suggestions[+this.getAttribute("data-s")]);
        });
        var links = card.getElementsByTagName("a");
        for (var l = 0; l < links.length; l++) links[l].addEventListener("click", function (ev) {
          ev.preventDefault();
          var a = this.getAttribute("data-a");
          if (a === "sel") { state.focusKey = issueKey(item.pi, item.is); selectIssue(item.is); render(); }
          else if (a === "ign") { if (state.mode === "legacy") { removeLegacyIssue(item.is); } else ignoreOccurrence(item.is); }
          else if (a === "ignall") ignoreEverywhere(item.is);
          else if (a === "add") addUserWord(item.is.word);
        });
      })(cards[i]);
    }
  }
  function removeLegacyIssue(is) {
    if (!state.legacy) return;
    var k = indexOf(state.legacy.issues, is); if (k >= 0) state.legacy.issues.splice(k, 1);
    for (var i = 0; i < state.paras.length; i++) { var j = indexOf(state.paras[i].issues, is); if (j >= 0) state.paras[i].issues.splice(j, 1); }
    render();
  }
  function focusIssue(is) {
    var items = allIssues();
    for (var i = 0; i < items.length; i++) if (items[i].is === is) { state.focusKey = issueKey(items[i].pi, is); break; }
    if (state.filter && state.filter !== is.category) state.filter = null;
    render();
    var cards = $("list").getElementsByTagName("div");
    for (i = 0; i < cards.length; i++) if (cards[i].className.indexOf("focus") >= 0) { try { cards[i].scrollIntoView(); } catch (e) {} break; }
  }

  // ---------------- সেটিংস দেখানো ----------------
  function renderSettings() {
    var box = $("catBoxes"), h = "", i;
    for (i = 0; i < CAT_ORDER.length; i++) {
      var c = CAT_ORDER[i];
      h += '<label class="check"><input type="checkbox" data-c="' + c + '"' + (settings.categories[c] ? " checked" : "") + "> <span>" + CAT_SETTING_LABEL[c] + "</span></label>";
    }
    box.innerHTML = h;
    var ins = box.getElementsByTagName("input");
    for (i = 0; i < ins.length; i++) ins[i].addEventListener("change", function () {
      settings.categories[this.getAttribute("data-c")] = this.checked; saveSettings(); recheckLocal();
    });
    $("optAnnot").checked = !!settings.annot;
    $("optAnnot").disabled = !state.annotSupported;
    $("annotNote").textContent = state.annotSupported ? "আপনার Word রঙিন দাগ সমর্থন করে।" :
      (state.mode === "legacy" ? "পুরনো Word — শুধু প্যানেলের তালিকা দেখা যাবে।" : "আপনার Word-এ রঙিন দাগের সুবিধা নেই (এর জন্য Microsoft 365 সাবস্ক্রিপশনের হালনাগাদ Word লাগে)। তালিকা ও হাইলাইট ব্যবহার করুন।");
    $("optHighlight").checked = !!settings.highlight;
    $("optHighlight").disabled = state.mode !== "panel";
    $("optInterval").value = String(settings.interval);
    chipsHtml("userWords", userWords, function (w) {
      var k = indexOf(userWords, w); if (k >= 0) userWords.splice(k, 1);
      persistWords(); BNSpell.setUserWords(userWords); renderSettings(); recheckLocal();
    });
    chipsHtml("ignoredWords", ignoredWords, function (w) {
      var k = indexOf(ignoredWords, w); if (k >= 0) ignoredWords.splice(k, 1);
      persistWords(); BNSpell.setIgnored(ignoredWords); renderSettings(); recheckLocal();
    });
  }
  function chipsHtml(id, arr, onRemove) {
    var el = $(id);
    if (!arr.length) { el.innerHTML = '<span class="note">খালি</span>'; return; }
    var h = "";
    for (var i = 0; i < arr.length; i++) h += '<span class="chip">' + esc(arr[i]) + '<a data-w="' + esc(arr[i]) + '" title="সরান">✕</a></span>';
    el.innerHTML = h;
    var links = el.getElementsByTagName("a");
    for (i = 0; i < links.length; i++) links[i].addEventListener("click", function (ev) { ev.preventDefault(); onRemove(this.getAttribute("data-w")); });
  }

  // টেস্টের জন্য
  window.__bnspell = { state: state, buildWindow: buildWindow };
})();
