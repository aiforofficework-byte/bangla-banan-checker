/*!
 * বাংলা বানান পরীক্ষক — চেকিং ইঞ্জিন (ES5, সব ব্রাউজার/Word ভার্সনে চলে)
 * বানান, বাংলা একাডেমির প্রমিত রীতি, সাধু-চলিত মিশ্রণ, যতিচিহ্ন, পুনরাবৃত্তি
 */
(function (root) {
  "use strict";

  // ---------- সাধারণ সহায়ক ----------
  function endsWith(s, t) { return s.length >= t.length && s.substr(s.length - t.length) === t; }
  function startsWith(s, t) { return s.substr(0, t.length) === t; }
  function hasOwn(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  function newMap() { return Object.create ? Object.create(null) : {}; }
  function inMap(m, k) { return m[k] === 1 || m[k] === true; }

  function normalize(s) {
    return s
      .replace(/ড়/g, "ড়")
      .replace(/ঢ়/g, "ঢ়")
      .replace(/য়/g, "য়")
      .replace(/ো/g, "ো")
      .replace(/ৌ/g, "ৌ")
      .replace(/ত্‍/g, "ৎ")
      .replace(/[‌‍]/g, "");
  }

  var BN_LETTER = /[অ-হড়-য়ৎ]/;
  var BN_CHAR = /[ঀ-৥ৰৱ‌‍]/;
  var BN_DIGIT = /[০-৯0-9]/;
  var COMBINING = /[ঁ-ঃ়া-্ৗ]/;
  var CONSONANT = /[ক-হড়-য়]/;

  // ---------- প্রত্যয়/বিভক্তি (শব্দমূল খোঁজার জন্য) ----------
  // স্তর: ১ = যুক্ত পদ (ভিত্তিক, ভাবে...), ২ = নির্দেশক/বহুবচন (টি, গুলো, রা...), ৩ = কারক বিভক্তি (কে, তে, র...), ৪ = জোর (ই, ও, নি)
  var SUFFIX_LEVELS = {
    1: "ভাবে গত মূলক জনিত ভুক্ত কেন্দ্রিক ভিত্তিক নির্ভর জুড়ে সংক্রান্ত বিরোধী বাসী মুখী গামী বিষয়ক মুক্ত পালক প্রীতি প্রেমী হীন কারী পূর্ণ যুক্ত সম্পন্ন ময় শীল দার ওয়ালা মাত্র রূপে স্বরূপ পন্থী প্রিয় সহ",
    2: "গুলো গুলি গুলা দের দিগ েরা রা গণ বৃন্দ সমূহ টি টা টুকু খানা খানি জন",
    3: "কে তে েতে য়ে য় ে ের য়ের এর র 'র কেই",
    4: "ই ও নি তো"
  };
  var SUFFIXES = [], SUFFIX_LEVEL = newMap();
  (function () {
    for (var lv = 1; lv <= 4; lv++) {
      var arr = SUFFIX_LEVELS[lv].split(" ");
      for (var i = 0; i < arr.length; i++) if (arr[i]) { SUFFIXES.push(arr[i]); SUFFIX_LEVEL[arr[i]] = lv; }
    }
  })();
  // কোন বিভক্তি কোন ধরনের শব্দশেষের পরে বসে: V = স্বরান্ত, C = ব্যঞ্জনান্ত
  var SUFFIX_NEED = { "য়": "V", "য়ে": "V", "য়ের": "V", "র": "V", "তে": "V", "ে": "C", "ের": "C", "েতে": "C", "েরা": "C" };
  var VOWEL_END = /[\u0985-\u0994\u09BE-\u09CC\u0982\u0981]$/;
  function suffixFits(stem, suf) {
    var need = SUFFIX_NEED[suf];
    if (!need) return true;
    var v = VOWEL_END.test(stem);
    return need === "V" ? v : !v;
  }
  // অক্ষর-বিন্যাস ঠিক আছে কি না (পরামর্শে অসম্ভব রূপ বাদ দিতে)
  var BAD_SEQ = /^[\u0981-\u0983\u09BC-\u09CD\u09D7]|[\u09BE-\u09CC][\u09BE-\u09CD]|[\u0985-\u0994][\u09BE-\u09CD]|\u09CD$|\u09CD[^\u0995-\u09B9\u09DC-\u09DF]|[\u0982\u0983][\u09BE-\u09CD]|\u0981\u0981/;
  function wellFormed(w) { return !BAD_SEQ.test(w); }
  var SUFFIX_BY_LAST = newMap();
  (function () {
    SUFFIXES.sort(function (a, b) { return b.length - a.length; });
    for (var i = 0; i < SUFFIXES.length; i++) {
      var s = SUFFIXES[i]; if (!s) continue;
      var last = s.charAt(s.length - 1);
      if (!SUFFIX_BY_LAST[last]) SUFFIX_BY_LAST[last] = [];
      SUFFIX_BY_LAST[last].push(s);
    }
  })();
  // সাধু/চলিত রূপে যুক্ত হওয়া ছোট বিভক্তি
  var STYLE_TAILS = ["ই", "ও", "নি"];

  // পুনরাবৃত্তি পরীক্ষার জন্য (যেগুলো দ্বিরুক্তি হয় না)
  var REPEAT_WORDS = toSet(("আমি তুমি আপনি তিনি আমরা তোমরা আপনারা তারা এবং কিন্তু অথবা কিংবা যদি তবে তাহলে তাই " +
    "কারণ জন্য থেকে দিয়ে নিয়ে সঙ্গে সাথে মধ্যে উপর ওপর আমার তোমার আপনার তার তাঁর তাদের আমাদের এই সেই ওই " +
    "হয় হয়েছে ছিল ছিলেন হবে এটা এটি সেটা সেটি একটি একটা অনেক খুব সব সকল প্রতি পর্যন্ত বা ও").split(" "));

  // সংক্ষেপ (শেষে ডট থাকা স্বাভাবিক)
  var ABBR = toSet(("ড ডা মো মোছা মোসা মোসাম্মৎ প্রফে প্রফেসর মি মিসেস কি মি খ্রি খ্রিস্টপূর্ব পৃ সা রা আ বি এ এম " +
    "এস সি ইং নং সং অনু ঢা বি দ্র সংখ্যা বিশ্ব লি কোং প্রা ইউ এন জে আর").split(" "));

  function toSet(arr) { var m = newMap(); for (var i = 0; i < arr.length; i++) if (arr[i]) m[arr[i]] = 1; return m; }

  // ---------- ইঞ্জিন অবস্থা ----------
  var DICT = newMap(), USER = newMap(), IGNORE = newMap();
  var OVERRIDES = newMap(), REASONS = {}, S2C = newMap(), C2S = newMap(), SADHU_ONLY = newMap();
  var READY = false;
  var wordCache = newMap(), wordCacheSize = 0;
  var sugCache = newMap(), sugCacheSize = 0;

  function init(data) {
    var w = data.words.split("\n");
    for (var i = 0; i < w.length; i++) DICT[w[i]] = 1;
    var k;
    for (k in data.overrides) if (hasOwn(data.overrides, k)) OVERRIDES[k] = data.overrides[k];
    REASONS = data.reasons || {};
    if (!REASONS.hasanta) REASONS.hasanta = "বাংলা একাডেমির প্রমিত বানানরীতি: শব্দের শেষে অপ্রয়োজনীয় হসন্ত (্) বসবে না।";
    for (k in data.s2cMarked) if (hasOwn(data.s2cMarked, k)) { S2C[k] = data.s2cMarked[k]; C2S[data.s2cMarked[k]] = C2S[data.s2cMarked[k]] || k; }
    for (k in data.s2cPlain) if (hasOwn(data.s2cPlain, k)) S2C[k] = data.s2cPlain[k];
    var pr = data.chalitPronouns || [];
    for (i = 0; i < pr.length; i++) {
      if (!C2S[pr[i]]) C2S[pr[i]] = "";
      for (k in data.s2cPlain) if (hasOwn(data.s2cPlain, k) && data.s2cPlain[k] === pr[i]) { C2S[pr[i]] = k; break; }
    }
    var so = data.sadhuOnly || [];
    for (i = 0; i < so.length; i++) SADHU_ONLY[so[i]] = 1;
    READY = true;
    clearCaches();
  }
  function clearCaches() { wordCache = newMap(); wordCacheSize = 0; sugCache = newMap(); sugCacheSize = 0; }

  function setUserWords(arr) { USER = newMap(); for (var i = 0; i < (arr || []).length; i++) USER[normalize(arr[i])] = 1; clearCaches(); }
  function addUserWord(w) { USER[normalize(w)] = 1; clearCaches(); }
  function removeUserWord(w) { delete USER[normalize(w)]; clearCaches(); }
  function setIgnored(arr) { IGNORE = newMap(); for (var i = 0; i < (arr || []).length; i++) IGNORE[normalize(arr[i])] = 1; }
  function addIgnored(w) { IGNORE[normalize(w)] = 1; }

  // ---------- শব্দ যাচাই ----------
  function isBase(w) {
    if (inMap(DICT, w) || inMap(USER, w)) return true;
    // জগৎ → জগতের, ভবিষ্যৎ → ভবিষ্যতে
    if (endsWith(w, "ত") && inMap(DICT, w.substr(0, w.length - 1) + "ৎ")) return true;
    return false;
  }
  // শব্দমূল খোঁজা: শেষ থেকে বিভক্তি সরানো, স্তরের ক্রম মেনে (মূল + যুক্তপদ + নির্দেশক + কারক + জোর)
  function isWordStrip(w, maxLevel) {
    if (isBase(w)) return true;
    if (!maxLevel) maxLevel = 5;
    if (w.length < 3) return false;
    var list = SUFFIX_BY_LAST[w.charAt(w.length - 1)];
    if (!list) return false;
    for (var i = 0; i < list.length; i++) {
      var s = list[i], lv = SUFFIX_LEVEL[s];
      if (lv >= maxLevel) continue;
      if (w.length - s.length >= 2 && endsWith(w, s)) {
        var st = w.substr(0, w.length - s.length);
        if (COMBINING.test(st.charAt(0)) || !suffixFits(st, s)) continue;
        if (isWordStrip(st, lv)) return true;
      }
    }
    return false;
  }
  function isCompound(w) {
    if (w.length < 6) return false;
    for (var i = 2; i <= w.length - 3; i++) {
      var c = w.charAt(i);
      if (COMBINING.test(c) || w.charAt(i - 1) === "্") continue;
      var left = w.substr(0, i), right = w.substr(i);
      if (left.length + 0 < 2 || right.length < 3) continue;
      if ((left.length >= 3 || right.length >= 4) && isBase(left) && isWordStrip(right, 0)) return true;
    }
    return false;
  }
  function isKnown(w) {
    if (wordCache[w] !== undefined) return wordCache[w];
    var r = isWordStrip(w, 0) || isCompound(w);
    if (wordCacheSize > 50000) { wordCache = newMap(); wordCacheSize = 0; }
    wordCache[w] = r; wordCacheSize++;
    return r;
  }

  // প্রমিত বানান তালিকা (প্রত্যয়সহ)
  function overrideLookup(w) {
    if (OVERRIDES[w]) return { word: OVERRIDES[w][0], code: OVERRIDES[w][1] };
    for (var depth = 0; depth < 2; depth++) {
      var list = SUFFIX_BY_LAST[w.charAt(w.length - 1)] || [];
      for (var i = 0; i < list.length; i++) {
        var s = list[i];
        if (w.length - s.length >= 2 && endsWith(w, s)) {
          var st = w.substr(0, w.length - s.length);
          if (OVERRIDES[st]) return { word: OVERRIDES[st][0] + s, code: OVERRIDES[st][1] };
          // দুই স্তর: শ্রেণীগুলোর → শ্রেণী + গুলো + র
          var list2 = SUFFIX_BY_LAST[st.charAt(st.length - 1)] || [];
          for (var j = 0; j < list2.length; j++) {
            var s2 = list2[j];
            if (st.length - s2.length >= 2 && endsWith(st, s2)) {
              var st2 = st.substr(0, st.length - s2.length);
              if (OVERRIDES[st2]) return { word: OVERRIDES[st2][0] + s2 + s, code: OVERRIDES[st2][1] };
            }
          }
        }
      }
      break;
    }
    // সমাসের প্রথম অংশ: সরকারীকরণ → সরকারিকরণ
    for (var k = 3; k <= w.length - 2; k++) {
      var left = w.substr(0, k);
      if (OVERRIDES[left] && !COMBINING.test(w.charAt(k)) && isWordStrip(w.substr(k), 0)) {
        return { word: OVERRIDES[left][0] + w.substr(k), code: OVERRIDES[left][1] };
      }
    }
    return null;
  }

  // ---------- নিয়মভিত্তিক প্রমিত বানান ----------
  var REPH_DOUBLE = /র্([ক-হড়-য়])্\1/g;
  function ruleChecks(w) {
    var out = [];
    if (REPH_DOUBLE.test(w)) {
      REPH_DOUBLE.lastIndex = 0;
      var c = w.replace(REPH_DOUBLE, "র্$1");
      out.push({ word: c, code: "reph", sure: true });
    }
    REPH_DOUBLE.lastIndex = 0;
    if (w.length > 3 && endsWith(w, "ঃ")) {
      var c2 = w.substr(0, w.length - 1);
      if (isKnown(c2)) out.push({ word: c2, code: "visarga", sure: true });
    }
    if (w.length > 2 && endsWith(w, "্") && CONSONANT.test(w.charAt(w.length - 2))) {
      var c3 = w.substr(0, w.length - 1);
      if (isKnown(c3)) out.push({ word: c3, code: "hasanta", sure: true });
    }
    return out;
  }
  REASONS.hasanta = "বাংলা একাডেমির প্রমিত বানানরীতি: শব্দের শেষে অপ্রয়োজনীয় হসন্ত (্) বসবে না।";

  // ---------- পরামর্শ (সাজেশন) ----------
  var ALPHA = ("অ আ ই ঈ উ ঊ ঋ এ ঐ ও ঔ ক খ গ ঘ ঙ চ ছ জ ঝ ঞ ট ঠ ড ঢ ণ ত থ দ ধ ন প ফ ব ভ ম য র ল শ ষ স হ ড় ঢ় য় ৎ ং ঃ ঁ " +
    "া ি ী ু ূ ৃ ে ৈ ো ৌ ্").split(" ");
  var CONF = [
    ["ি", "ী", 0.3], ["ু", "ূ", 0.3], ["ন", "ণ", 0.3], ["ই", "ঈ", 0.3], ["উ", "ঊ", 0.3], ["ং", "ঙ", 0.3], ["ত", "ৎ", 0.3],
    ["স", "শ", 0.4], ["স", "ষ", 0.4], ["শ", "ষ", 0.4], ["জ", "য", 0.4], ["র", "ড়", 0.4], ["ড", "ড়", 0.4], ["য়", "য", 0.4],
    ["ঙ্গ", "ং", 0.4], ["ষ্ট", "ষ্ঠ", 0.3], ["স্ক", "ষ্ক", 0.3], ["স্ট", "ষ্ট", 0.3], ["ক্ষ", "খ", 0.5], ["ক্ষ", "ক্স", 0.5],
    ["জ্ঞ", "গ্য", 0.5], ["ৃ", "্রি", 0.4], ["ঋ", "রি", 0.4], ["ো", "ৌ", 0.5], ["ে", "ৈ", 0.5], ["ড়", "ঢ়", 0.5],
    ["ট", "ঠ", 0.5], ["ঝ", "জ", 0.6], ["ছ", "চ", 0.6], ["থ", "ত", 0.6], ["দ", "ধ", 0.6], ["ব", "ভ", 0.6], ["প", "ফ", 0.6],
    ["গ", "ঘ", 0.6], ["ক", "খ", 0.6], ["ং", "ঙ্গ", 0.4], ["ঞ্চ", "ন্চ", 0.5], ["ঞ্জ", "ন্জ", 0.5], ["ঙ্ক", "ংক", 0.3],
    ["ঙ্খ", "ংখ", 0.3], ["ঙ্ক্ষ", "ংখ", 0.4], ["ঙ্ক্ষ", "ঙ্খ", 0.4], ["ে", "ি", 0.5], ["ো", "ু", 0.5], ["া", "্যা", 0.4], ["ত্ত", "ত্ব", 0.3], ["ত্ত্ব", "ত্ব", 0.3],
    ["ত্ত্ব", "ত্ত", 0.3], ["হ্ন", "হ্ণ", 0.3], ["ণ্ড", "ন্ড", 0.3], ["ণ্ট", "ন্ট", 0.4], ["ঈ", "ই", 0.3]
  ];
  var INS = [["্য", 0.4], ["্ব", 0.4], ["্র", 0.5], ["র্", 0.5], ["্", 0.5], ["ঁ", 0.4], ["ং", 0.6], ["া", 0.6]];

  function isSugWord(w) {
    if (!w || IGNORE[w] || !wellFormed(w)) return false;
    return isWordStrip(w, 0);
  }
  function addCand(map, w, cost) { if (map[w] === undefined || map[w] > cost) map[w] = cost; }

  function confEdits(w, base, out) {
    var i, j, a, b, p;
    for (i = 0; i < CONF.length; i++) {
      for (j = 0; j < 2; j++) {
        a = CONF[i][j]; b = CONF[i][1 - j];
        p = w.indexOf(a);
        while (p >= 0) {
          addCand(out, w.substr(0, p) + b + w.substr(p + a.length), base + CONF[i][2]);
          p = w.indexOf(a, p + 1);
        }
      }
    }
    for (i = 0; i < INS.length; i++) {
      a = INS[i][0];
      for (p = 1; p <= w.length; p++) addCand(out, w.substr(0, p) + a + w.substr(p), base + INS[i][1]);
      p = w.indexOf(a);
      while (p >= 0) {
        addCand(out, w.substr(0, p) + w.substr(p + a.length), base + INS[i][1]);
        p = w.indexOf(a, p + 1);
      }
    }
    // দ্বিত্ব ব্যঞ্জন সরানো/যোগ (কার্য্য → কার্য, উজ্জল ← উজ্জ্বল)
    for (p = 0; p < w.length - 2; p++) {
      if (CONSONANT.test(w.charAt(p)) && w.charAt(p + 1) === "্" && w.charAt(p + 2) === w.charAt(p)) {
        addCand(out, w.substr(0, p + 1) + w.substr(p + 3), base + 0.4);
      }
    }
  }
  function genericEdits(w, base, out) {
    var i, j;
    for (i = 0; i < w.length; i++) {
      addCand(out, w.substr(0, i) + w.substr(i + 1), base + 1);
      if (i < w.length - 1) addCand(out, w.substr(0, i) + w.charAt(i + 1) + w.charAt(i) + w.substr(i + 2), base + 0.8);
      for (j = 0; j < ALPHA.length; j++) addCand(out, w.substr(0, i) + ALPHA[j] + w.substr(i + 1), base + 1);
    }
    for (i = 0; i <= w.length; i++) for (j = 0; j < ALPHA.length; j++) addCand(out, w.substr(0, i) + ALPHA[j] + w.substr(i), base + 1);
  }

  function suggest(word, max) {
    max = max || 6;
    var w = normalize(word);
    if (sugCache[w]) return sugCache[w].slice(0, max);
    var lvl1 = newMap(), found = newMap(), k, n = 0;
    confEdits(w, 0, lvl1);
    for (k in lvl1) if (isSugWord(k) && k !== w) { found[k] = lvl1[k]; n++; }
    if (w.length <= 18) {
      var gen = newMap();
      genericEdits(w, 0, gen);
      for (k in gen) if (found[k] === undefined && lvl1[k] === undefined && k !== w && isSugWord(k)) { found[k] = gen[k]; n++; }
    }
    if (n < 3) {
      var lvl2 = newMap();
      for (k in lvl1) if (lvl1[k] <= 0.6) confEdits(k, lvl1[k], lvl2);
      for (k in lvl2) if (k !== w && (found[k] === undefined || found[k] > lvl2[k]) && isSugWord(k)) { if (found[k] === undefined) n++; found[k] = lvl2[k]; }
    }
    var arr = [];
    for (k in found) {
      var score = found[k];
      if (isBase(k)) score -= 0.05; else score += 0.15;
      if (k.length === w.length) score -= 0.02;
      score += Math.abs(k.length - w.length) * 0.01;
      arr.push({ w: k, s: score });
    }
    arr.sort(function (a, b) { return a.s - b.s || (a.w < b.w ? -1 : 1); });
    var res = [];
    for (var i = 0; i < arr.length && res.length < 10; i++) res.push(arr[i].w);
    if (sugCacheSize > 3000) { sugCache = newMap(); sugCacheSize = 0; }
    sugCache[w] = res; sugCacheSize++;
    return res.slice(0, max);
  }

  // ইনপুট ও পরামর্শের পার্থক্য প্রমিত-রীতির কোনো নিয়মে পড়ে কি না
  function standardRuleOf(input, sug) {
    if (input.length !== sug.length) return null;
    var diff = -1;
    for (var i = 0; i < input.length; i++) {
      if (input.charAt(i) !== sug.charAt(i)) { if (diff >= 0) return null; diff = i; }
    }
    if (diff < 0) return null;
    var a = input.charAt(diff), b = sug.charAt(diff);
    if (a === "ী" && b === "ি") return "ii";
    if (a === "ূ" && b === "ু") return "uu";
    if (a === "ণ" && b === "ন") return "nn";
    if (a === "ষ" && b === "স") return "ss";
    return null;
  }

  // ---------- টোকেন ----------
  function tokenize(text) {
    var tokens = [], re = /[ঀ-৥ৰৱ‌‍]+/g, m;
    while ((m = re.exec(text)) !== null) tokens.push({ word: m[0], start: m.index, end: m.index + m[0].length });
    return tokens;
  }

  var DEFAULT_CATS = { spelling: true, standard: true, style: true, punct: true, repeat: true, hint: true, encoding: false };
  function catsOf(opts) {
    var c = {}, k;
    for (k in DEFAULT_CATS) c[k] = DEFAULT_CATS[k];
    if (opts && opts.categories) for (k in opts.categories) if (hasOwn(opts.categories, k)) c[k] = opts.categories[k];
    return c;
  }

  // ---------- অনুচ্ছেদ পরীক্ষা ----------
  function checkParagraph(text, opts) {
    if (!READY) throw new Error("BNSpell.init() আগে কল করুন");
    opts = opts || {};
    var cats = catsOf(opts);
    var issues = [], style = [];
    var tokens = tokenize(text);
    var i, t;
    for (i = 0; i < tokens.length; i++) {
      t = tokens[i];
      if (opts.skipTrailing && t.end === text.length) continue;
      checkToken(text, t, tokens, i, cats, issues, style);
    }
    if (cats.punct) punctChecks(text, issues);
    issues.sort(function (a, b) { return a.start - b.start; });
    return { issues: issues, style: style };
  }

  function stripMarksEdge(word) {
    // শব্দের শুরুতে ভুলবশত থাকা কার/চিহ্ন থাকলে সেটা আলাদা ভুল
    return word;
  }

  function checkToken(text, t, tokens, idx, cats, issues, style) {
    var raw = t.word, w = normalize(raw);
    if (!w) return;
    if (cats.encoding && w !== raw.replace(/[‌‍]/g, "")) {
      issues.push(mk(t.start, raw.length, raw, "encoding", [w], "ইউনিকোড এনকোডিং ভিন্ন (দেখতে একই, কিন্তু সার্চ/সর্টে সমস্যা হয়)। সঠিক ইউনিকোড রূপে বদলান।", true));
    }
    if (inMap(IGNORE, w) || inMap(USER, w)) return;
    var nextCh = text.charAt(t.end), prevCh = t.start > 0 ? text.charAt(t.start - 1) : "";
    // সংখ্যার পরের নির্দেশক (১০টি, ৫ম) এবং সংক্ষেপ (ড., মো.)
    if (BN_DIGIT.test(prevCh) && w.length <= 5) return;
    if (nextCh === "." && (ABBR[w] || w.length <= 2)) return;
    if (w.length === 1 && !COMBINING.test(w)) return;

    // পুনরাবৃত্তি
    if (cats.repeat && idx > 0) {
      var p = tokens[idx - 1];
      var between = text.substring(p.end, t.start);
      if (/^\s+$/.test(between) && normalize(p.word) === w && REPEAT_WORDS[w]) {
        issues.push(mk(p.end, t.end - p.end, between + raw, "repeat", [""], "একই শব্দ পরপর দুবার লেখা হয়েছে: '" + w + " " + w + "'।", false, "পুনরাবৃত্ত শব্দ মুছুন"));
      }
    }
    // কি / কী
    if (cats.hint && w === "কি" && /^\s*\?/.test(text.substr(t.end, 3))) {
      issues.push(mk(t.start, raw.length, raw, "hint", ["কী"], "প্রশ্নবাচক সর্বনাম হিসেবে (কোন জিনিস/বিষয়) 'কী' লিখতে হয়; শুধু হ্যাঁ/না উত্তরের প্রশ্নে 'কি'। যেমন: তোমার নাম কী? — তুমি কি যাবে?", false));
    }

    // ১. প্রমিত বানান তালিকা
    var ov = overrideLookup(w);
    if (ov) {
      if (cats.standard) issues.push(mk(t.start, raw.length, raw, "standard", [ov.word], REASONS[ov.code] || REASONS.common, true));
      return;
    }
    // ২. নিয়মভিত্তিক
    var rc = ruleChecks(w);
    if (rc.length) {
      if (cats.standard) {
        var sugs = []; for (var r = 0; r < rc.length; r++) sugs.push(rc[r].word);
        issues.push(mk(t.start, raw.length, raw, "standard", sugs, REASONS[rc[0].code], true));
      }
      return;
    }
    // ৩. অভিধানে আছে?
    if (isKnown(w)) {
      if (cats.style) styleOf(w, t, raw, style);
      return;
    }
    if (!cats.spelling && !cats.standard) return;
    // ৪. অজানা শব্দ → পরামর্শ
    var s = suggest(w, 6);
    var rule = s.length ? standardRuleOf(w, s[0]) : null;
    if (rule && cats.standard) {
      issues.push(mk(t.start, raw.length, raw, "standard", s, REASONS[rule], false));
    } else if (cats.spelling) {
      var msg = s.length ? "অভিধানে শব্দটি পাওয়া যায়নি। সম্ভবত বানান ভুল।" :
        "অভিধানে শব্দটি পাওয়া যায়নি (নাম বা নতুন শব্দ হলে 'অভিধানে যোগ করুন')।";
      issues.push(mk(t.start, raw.length, raw, "spelling", s, msg, false));
    }
  }

  function consonantCount(w) { var n = 0; for (var i = 0; i < w.length; i++) if (CONSONANT.test(w.charAt(i)) && w.charAt(i + 1) !== "্") n++; return n; }

  function styleOf(w, t, raw, style) {
    var base = w, tail = "";
    function look(x) {
      if (S2C[x] !== undefined) return { style: "sadhu", sug: S2C[x] };
      if (SADHU_ONLY[x]) return { style: "sadhu", sug: null };
      if (C2S[x] !== undefined) return { style: "chalit", sug: C2S[x] || null };
      return null;
    }
    var r = look(base);
    if (!r) {
      for (var i = 0; i < STYLE_TAILS.length; i++) {
        var tl = STYLE_TAILS[i];
        if (endsWith(w, tl) && w.length > tl.length + 1) {
          r = look(w.substr(0, w.length - tl.length));
          if (r) { tail = tl; break; }
        }
      }
    }
    if (r) style.push({ start: t.start, length: raw.length, word: raw, style: r.style, suggestion: r.sug ? r.sug + tail : null });
  }

  function mk(start, length, word, category, suggestions, message, autoFix, fixLabel) {
    return { start: start, length: length, word: word, category: category, suggestions: suggestions || [], message: message, autoFix: !!autoFix, fixLabel: fixLabel || null };
  }

  // ---------- যতিচিহ্ন ও ফাঁকা জায়গা ----------
  function isBn(ch) { return !!ch && (BN_CHAR.test(ch) || /[০-৯]/.test(ch)); }
  function punctChecks(text, issues) {
    var m, re;
    // যতিচিহ্নের আগে ফাঁকা জায়গা
    re = /([^\s])([ \t ]+)([।,;!?:॥])/g;
    while ((m = re.exec(text)) !== null) {
      if (!isBn(m[1])) continue;
      var st = m.index + m[1].length;
      issues.push(mk(st, m[2].length, m[2], "punct", [""], "যতিচিহ্নের (" + m[3] + ") আগে ফাঁকা জায়গা থাকবে না।", true, "ফাঁকা জায়গা মুছুন"));
    }
    // যতিচিহ্নের পরে ফাঁকা জায়গা নেই
    re = /([।,;!?])(?=[অ-হড়-য়ৎ])/g;
    while ((m = re.exec(text)) !== null) {
      issues.push(mk(m.index, 1, m[1], "punct", [m[1] + " "], "যতিচিহ্নের (" + m[1] + ") পরে একটি ফাঁকা জায়গা দিতে হবে।", true, "ফাঁকা জায়গা যোগ করুন"));
    }
    // একাধিক ফাঁকা জায়গা
    re = /([^\s])( {2,})(?=[^\s])/g;
    while ((m = re.exec(text)) !== null) {
      var after = text.charAt(m.index + m[0].length);
      if (!isBn(m[1]) && !isBn(after)) continue;
      issues.push(mk(m.index + 1, m[2].length, m[2], "punct", [" "], "দুটি শব্দের মাঝে একাধিক ফাঁকা জায়গা।", true, "একটি ফাঁকা রাখুন"));
    }
    // বাংলা বাক্যের শেষে ইংরেজি ফুলস্টপ
    re = /([ঀ-৥]+)\.(?!\.)(?=\s+[অ-হড়-য়]|\s*$)/g;
    while ((m = re.exec(text)) !== null) {
      var wd = normalize(m[1]);
      if (ABBR[wd] || wd.length <= 2) continue;
      if (m.index > 0 && text.charAt(m.index - 1) === ".") continue;
      issues.push(mk(m.index + m[1].length, 1, ".", "punct", ["।"], "বাংলা বাক্যের শেষে দাঁড়ি (।) বসবে, ইংরেজি ফুলস্টপ (.) নয়।", true));
    }
    // দ্বিগুণ যতিচিহ্ন
    re = /(,,+|।।+)/g;
    while ((m = re.exec(text)) !== null) {
      issues.push(mk(m.index, m[1].length, m[1], "punct", [m[1].charAt(0)], "একই যতিচিহ্ন পরপর একাধিকবার।", true));
    }
  }

  // ---------- সাধু-চলিত মিশ্রণ (পুরো লেখা ধরে) ----------
  // results: [{style:[...]}, ...] — প্রতিটি অনুচ্ছেদের ফল। ফেরত দেয়: অনুচ্ছেদভিত্তিক issue তালিকা
  function resolveStyle(results) {
    var sadhu = 0, chalit = 0, i, j, st;
    for (i = 0; i < results.length; i++) {
      st = (results[i] && results[i].style) || [];
      for (j = 0; j < st.length; j++) { if (st[j].style === "sadhu") sadhu++; else chalit++; }
    }
    var out = [];
    for (i = 0; i < results.length; i++) out.push([]);
    if (!sadhu || !chalit) return { issues: out, sadhu: sadhu, chalit: chalit, major: sadhu ? "sadhu" : (chalit ? "chalit" : null) };
    var major = chalit >= sadhu ? "chalit" : "sadhu";
    for (i = 0; i < results.length; i++) {
      st = (results[i] && results[i].style) || [];
      for (j = 0; j < st.length; j++) {
        if (st[j].style === major) continue;
        var msg = major === "chalit"
          ? "সাধু ও চলিত রীতির মিশ্রণ (গুরুচণ্ডালী দোষ)। লেখার বেশিরভাগ চলিত রীতিতে, কিন্তু '" + st[j].word + "' সাধু রূপ।"
          : "সাধু ও চলিত রীতির মিশ্রণ (গুরুচণ্ডালী দোষ)। লেখার বেশিরভাগ সাধু রীতিতে, কিন্তু '" + st[j].word + "' চলিত রূপ।";
        out[i].push(mk(st[j].start, st[j].length, st[j].word, "style", st[j].suggestion ? [st[j].suggestion] : [], msg, !!st[j].suggestion));
      }
    }
    return { issues: out, sadhu: sadhu, chalit: chalit, major: major };
  }

  // পুরো টেক্সট (একাধিক লাইন) — পুরনো Word/টেস্টের জন্য
  function checkText(text, opts) {
    var paras = text.split(/\r\n|\r|\n/), res = [], i;
    for (i = 0; i < paras.length; i++) res.push(checkParagraph(paras[i], opts));
    var cats = catsOf(opts);
    var st = cats.style ? resolveStyle(res).issues : null;
    var all = [], offset = 0;
    for (i = 0; i < paras.length; i++) {
      var list = res[i].issues.concat(st ? st[i] : []);
      list.sort(function (a, b) { return a.start - b.start; });
      for (var j = 0; j < list.length; j++) { list[j].paragraph = i; list[j].offset = offset + list[j].start; all.push(list[j]); }
      offset += paras[i].length + 1;
    }
    return all;
  }

  // সব সংশোধন একসাথে টেক্সটে প্রয়োগ (পুরনো Word মোডের জন্য)
  function applyFixes(text, issues) {
    var sorted = issues.slice().sort(function (a, b) { return b.offset - a.offset; });
    var last = Infinity;
    for (var i = 0; i < sorted.length; i++) {
      var is = sorted[i];
      if (!is.suggestions || !is.suggestions.length) continue;
      if (is.offset + is.length > last) continue;
      text = text.substr(0, is.offset) + is.suggestions[0] + text.substr(is.offset + is.length);
      last = is.offset;
    }
    return text;
  }

  var api = {
    init: init, normalize: normalize, isKnown: function (w) { return isKnown(normalize(w)); },
    suggest: suggest, checkParagraph: checkParagraph, resolveStyle: resolveStyle, checkText: checkText,
    applyFixes: applyFixes, tokenize: tokenize, setUserWords: setUserWords, addUserWord: addUserWord,
    removeUserWord: removeUserWord, setIgnored: setIgnored, addIgnored: addIgnored, reasons: function () { return REASONS; },
    categories: function () { var c = {}; for (var k in DEFAULT_CATS) c[k] = DEFAULT_CATS[k]; return c; },
    isReady: function () { return READY; }
  };
  root.BNSpell = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : this);
