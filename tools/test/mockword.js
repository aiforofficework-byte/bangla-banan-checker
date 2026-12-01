// চালাতে: npm i jsdom  তারপর  node tools/test/mockword.js 1.8   (1.3 / none / web)
// Word/Office API-র একটি ছোট নকল (mock) — টাস্কপেন কোড ব্রাউজার ছাড়াই পরীক্ষা করতে
var fs = require("fs");
var path = require("path");
var JSDOM = require("jsdom").JSDOM;

var ROOT = require("path").join(__dirname, "..", "..");
var LEVEL = process.argv[2] || "1.8";       // WordApi সংস্করণ: 1.8 / 1.3 / none
var DOC = [
  "বাংলাদেশ একটি সুন্দর দেশ। এখানকার মানুষ অত্যান্ত অতিথিপরায়ণ এবং সরকারী অফিসে লোক আসে।",
  "আমি গতকাল বাজারে গিয়েছিলাম। তাহার পর আমরা বাড়ীতে ফিরিয়া আসিলাম।",
  "শিক্ষক বললেন , পরিক্ষার আগে ভালো করে পড়তে হবে।সবাই শুনল।",
  "মূলতঃ এই কার্য্যটি কঠিন ছিল  এবং আশা করি দ্রুত শেষ হবে.",
  "তোমার নাম কি? আমি আমি তোমাকে চিনি।"
];

var html = fs.readFileSync(path.join(ROOT, "taskpane.html"), "utf8")
  .replace(/<script src="https:\/\/appsforoffice[^>]*><\/script>/, "")
  .replace(/<script src="engine\/bn-engine.js"><\/script>/, "")
  .replace(/<script src="js\/taskpane.js"><\/script>/, "");
var dom = new JSDOM(html, { runScripts: "outside-only", url: "https://example.github.io/bangla-banan-checker/taskpane.html" });
var w = dom.window;
var log = [];
w.console = console;

// ---- নকল Word অবজেক্ট ----
var annSeq = 1, annotations = {}; // id -> {para, start, length}
function P(i) { return { _i: i }; }
function Coll(items) { return { items: items, load: function () { return this; } }; }
var pending = [];
function mkPara(i) {
  return {
    get text() { return DOC[i]; },
    font: { name: "Nikosh" },
    load: function () { return this; },
    search: function (s) {
      s = s.replace(/\^\^/g, "^");
      var res = [], pos = 0, f;
      while ((f = DOC[i].indexOf(s, pos)) >= 0) { res.push(mkRange(i, f, s.length)); pos = f + s.length; }
      return Coll(res);
    },
    getAnnotations: function () {
      var items = [];
      for (var id in annotations) if (annotations[id].para === i) (function (id) { items.push({ id: id, delete: function () { delete annotations[id]; } }); })(id);
      return Coll(items);
    },
    insertAnnotations: function (set) {
      var ids = [];
      set.critiques.forEach(function (c) {
        if (c.start < 0 || c.start + c.length > DOC[i].length) throw new Error("critique out of range");
        if (["Red", "Green", "Blue", "Lavender", "Berry"].indexOf(c.colorScheme) < 0) throw new Error("bad color " + c.colorScheme);
        var id = "a" + (annSeq++); annotations[id] = { para: i, start: c.start, length: c.length, c: c }; ids.push(id);
      });
      return { value: ids };
    },
    insertText: function (t) { DOC[i] = t; return mkRange(i, 0, t.length); },
    getTextRanges: function () { return Coll([]); },
    select: function () { log.push("select para " + i); }
  };
}
function mkRange(i, start, len) {
  return {
    text: DOC[i].substr(start, len), font: { highlightColor: null, name: "" },
    insertText: function (t, mode) {
      if (mode !== "Replace") throw new Error("mode");
      DOC[i] = DOC[i].substr(0, start) + t + DOC[i].substr(start + len);
      log.push("replace p" + i + " @" + start + " «" + this.text + "» → «" + t + "»");
      return mkRange(i, start, t.length);
    },
    select: function () { log.push("select «" + this.text + "»"); },
    load: function () { return this; }
  };
}
var SEL = [1];
var ctxFactory = function () {
  return {
    document: {
      body: {
        get paragraphs() { return Coll(DOC.map(function (_, i) { return mkPara(i); })); },
        search: function (s) { var all = []; DOC.forEach(function (_, i) { all = all.concat(mkPara(i).search(s).items); }); return Coll(all); }
      },
      getSelection: function () {
        return { text: SEL.map(function (i) { return DOC[i]; }).join("\r"), paragraphs: Coll(SEL.map(mkPara)), load: function () {}, insertText: function (t) { DOC[SEL[0]] = t; return mkRange(SEL[0], 0, t.length); } };
      },
      onAnnotationClicked: { add: function (h) { w.__annClick = h; } },
      onAnnotationPopupAction: { add: function (h) { w.__annPopup = h; } },
      getAnnotationById: function (id) {
        var a = annotations[id];
        return { load: function () {}, critiqueAnnotation: { range: mkRange(a.para, a.start, a.length) } };
      }
    },
    sync: function () { return Promise.resolve(); }
  };
};
w.OfficeExtension = { Promise: Promise };
w.Word = { run: function (fn) { try { return Promise.resolve(fn(ctxFactory())); } catch (e) { return Promise.reject(e); } } };
var sets = { "1.8": ["1.1", "1.3", "1.7", "1.8"], "1.3": ["1.1", "1.3"], "none": [], "web": [] }[LEVEL];
w.Office = {
  onReady: function (cb) { setTimeout(function () { cb({ host: "Word" }); }, 0); },
  context: {
    requirements: { isSetSupported: function (n, v) { return n === "WordApi" && sets.indexOf(v) >= 0; } },
    document: {
      addHandlerAsync: function () {},
      getSelectedDataAsync: function (t, cb) { cb({ status: "succeeded", value: DOC.slice(0, 3).join("\n") }); },
      setSelectedDataAsync: function (t, o, cb) { log.push("setSelected: " + t.slice(0, 60)); cb({ status: "succeeded" }); },
      getFileAsync: function (t, o, cb) { cb({ status: "failed" }); }
    }
  },
  EventType: { DocumentSelectionChanged: "sel" }, CoercionType: { Text: "text" }, FileType: { Text: "text" },
  AsyncResultStatus: { Succeeded: "succeeded" }
};
if (LEVEL === "none") w.Word = undefined;
if (LEVEL === "web") { w.Word = undefined; delete w.Office; }
// স্ক্রিপ্ট লোড (loadScript-এর জন্য appendChild ধরা)
var origAppend = w.document.body.appendChild.bind(w.document.body);
w.document.body.appendChild = function (el) {
  if (el.tagName === "SCRIPT") {
    var src = el.src.replace(/^https:\/\/example.github.io\/bangla-banan-checker\//, "");
    setTimeout(function () {
      try { w.eval(fs.readFileSync(path.join(ROOT, src), "utf8")); el.onload && el.onload(); } catch (e) { console.error("script err", src, e); el.onerror && el.onerror(); }
    }, 0);
    return el;
  }
  return origAppend(el);
};
w.eval(fs.readFileSync(path.join(ROOT, "engine/bn-engine.js"), "utf8"));
w.eval(fs.readFileSync(path.join(ROOT, "js/taskpane.js"), "utf8"));

function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
function $(id) { return w.document.getElementById(id); }
function cards() { return Array.prototype.slice.call($("list").querySelectorAll(".card")); }

(async function () {
  await wait(1500);
  console.log("MODE:", $("modeBadge").textContent, "| STATUS:", $("status").textContent);
  if (LEVEL === "web") {
    $("webText").value = DOC.join("\n");
    $("btnCheckAll").click(); await wait(200);
    console.log("WEB:", $("modeBadge").textContent, "|", $("status").textContent, "|", $("summary").textContent);
    cards()[0].querySelector(".sug").click(); await wait(100);
    $("btnFixAll").click(); await wait(100);
    console.log("WEB after:", $("summary").textContent, "\n", $("webText").value);
    process.exit(0);
  }
  if (LEVEL === "none") {
    $("btnCheckSel").click(); await wait(300);
    console.log("LEGACY STATUS:", $("status").textContent, "|", $("summary").textContent);
    var cc = cards(); cc[0].querySelector(".sug").click(); await wait(100);
    console.log("chosen:", $("legacyInfo").textContent);
    $("btnFixAll").click(); await wait(300);
    console.log("LEGACY FIXALL:", $("status").textContent, "|", $("summary").textContent);
    console.log("LOG:\n  " + log.join("\n  "));
    process.exit(0);
  }
  $("btnCheckAll").click();
  await wait(300);
  console.log("STATUS:", $("status").textContent);
  console.log("SUMMARY:", $("summary").textContent);
  console.log("ANNOTATIONS:", Object.keys(annotations).length);
  cards().slice(0, 30).forEach(function (c) { console.log("  card:", c.querySelector(".wrong").textContent, "|", c.querySelector(".cat").textContent, "|", Array.prototype.map.call(c.querySelectorAll(".sug"), function (b) { return b.textContent; }).join(", ")); });
  // প্রথম কার্ডের প্রথম সাজেশন
  var c0 = cards()[0];
  c0.querySelector(".sug").click(); await wait(200);
  console.log("AFTER FIX:", $("status").textContent, "\n  DOC[0]:", DOC[0]);
  // সব নিশ্চিত ভুল
  $("btnFixAll").click(); await wait(400);
  console.log("FIXALL:", $("status").textContent);
  DOC.forEach(function (d, i) { console.log("  DOC[" + i + "]:", d); });
  console.log("REMAINING:", $("summary").textContent, "ann:", Object.keys(annotations).length);
  // অটো টাইপিং অনুকরণ
  DOC[4] = DOC[4] + " আমরা ইংরেজী";
  await wait(3000);
  console.log("AUTO after typing:", $("summary").textContent);
  DOC[4] = DOC[4] + " শিখি।";
  await wait(3000);
  console.log("AUTO after finish:", $("summary").textContent);
  // annotation popup accept
  if (w.__annPopup) {
    var id = Object.keys(annotations)[0];
    if (id) { var a = annotations[id]; var sug = a.c.popupOptions && a.c.popupOptions.suggestions[0]; console.log("POPUP accept", id, DOC[a.para].substr(a.start, a.length), "→", sug); w.__annPopup({ id: id, action: "Accept", critiqueSuggestion: sug }); await wait(600); console.log("  DOC[" + a.para + "]:", DOC[a.para]); }
  }
  // উপেক্ষা ও অভিধানে যোগ
  var cs = cards(); if (cs.length) { var ign = cs[0].querySelector('a[data-a="ign"]'); ign.click(); await wait(200); console.log("after ignore:", $("summary").textContent); }
  $("btnCheckSel").click(); await wait(300); console.log("SEL CHECK:", $("status").textContent, $("summary").textContent);
  $("btnClear").click(); await wait(300); console.log("CLEAR:", $("status").textContent, "ann:", Object.keys(annotations).length);
  DOC[1] = "Avwg evsjvq Mvb MvB| evsjv‡`k Avgvi †`k|"; DOC[3] = "Zvnvi ci Avgiv evox wdwiqv Avwmjvg|";
  $("btnConvSel").click(); await wait(800);
  console.log("CONV SEL:", $("convStatus").textContent, "→", DOC[1]);
  $("btnConvDoc").click(); await wait(800);
  console.log("CONV DOC:", $("convStatus").textContent, "→", DOC[3]);
  console.log("LOG:\n  " + log.join("\n  "));
  process.exit(0);
})().catch(function (e) { console.error("TEST ERROR", e); process.exit(1); });
