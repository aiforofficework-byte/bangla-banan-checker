# -*- coding: utf-8 -*-
import json, sys, os
sys.path.insert(0, os.path.dirname(__file__))
import overrides, verbs

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, "..", "data", "bn-data.js")

def norm(s):
    return (s.replace("ড়", "ড়").replace("ঢ়", "ঢ়").replace("য়", "য়")
             .replace("ো", "ো").replace("ৌ", "ৌ").replace("ত্‍", "ৎ")
             .replace("‌", "").replace("‍", ""))

raw = open(os.path.join(HERE, "bn", "bn_BD.dic"), encoding="utf-8").read().split("\n")[1:]
stems, forbidden = set(), set()
for line in raw:
    w = line.split("/")[0].strip()
    if not w:
        continue
    if w.startswith("*"):
        forbidden.add(norm(w[1:])); continue
    w = norm(w)
    if any(not ("ঀ" <= ch <= "৿" or ch in ".'-") for ch in w):
        continue
    stems.add(w)

ov = {norm(a): (norm(b), c) for a, (b, c) in overrides.load().items()}
SUPP = open(os.path.join(HERE, "supplement.txt"), encoding="utf-8").read().split()
supp = set(norm(w) for w in SUPP if not w.startswith("#"))

# ক্রিয়া
V = verbs.build()
ch, sa, cm, s2c = verbs.forms_and_maps(V)
caus_stems = sorted(set(w[:-3] for w in stems if w.endswith("ানো") and len(w) > 4))
cch, csa, ccm, cs2c = verbs.causative_forms(caus_stems)

words = set()
words |= stems | supp | ch | sa | cm | cch | csa | ccm
words |= set(b for b, c in ov.values())
words |= set(verbs.SADHU_WORDS.keys()) | set(v for v in verbs.SADHU_WORDS.values() if v) | set(verbs.CHALIT_PRONOUNS)
words = set(norm(w) for w in words)
words -= set(ov.keys())
words -= forbidden
words.discard("")

# সাধু→চলিত
s2c_all = {}
for k, v in list(s2c.items()) + list(cs2c.items()):
    k, v = norm(k), norm(v)
    if k != v:
        s2c_all[k] = v
for k, v in verbs.SADHU_WORDS.items():
    if v:
        s2c_all[norm(k)] = norm(v)
sadhu_only = [norm(k) for k, v in verbs.SADHU_WORDS.items() if v is None]
chalit_forms = set(norm(x) for x in (ch | cch))
sadhu_forms = set(norm(x) for x in (sa | csa))
common_forms = set(norm(x) for x in (cm | ccm))
conj_forms = set()
for v in V:
    for c in v.ch.get("conj", []): conj_forms.add(norm(c))
for S in caus_stems:
    pass
# চলিত চিহ্নিত রূপ: সাধুতে নেই, সাধারণ রূপ নয়, অসমাপিকা (করে/বলে) নয়
chalit_markers = sorted(chalit_forms - sadhu_forms - common_forms - conj_forms - set(s2c_all.keys()))
c2s = {}
for k, v in s2c_all.items():
    if v in chalit_markers or v in verbs.CHALIT_PRONOUNS:
        c2s.setdefault(v, k)
for p in verbs.CHALIT_PRONOUNS:
    p = norm(p)
    if p not in c2s:
        for k, v in s2c_all.items():
            if v == p:
                c2s[p] = k; break
markers = set(chalit_markers) | set(norm(p) for p in verbs.CHALIT_PRONOUNS)
# সাধু রূপ যেগুলো চলিতেও আছে সেগুলো বাদ
AMBIG = set(norm(x) for x in """বাড়িতে জমিতে চিনিতে ছুটিতে গলিতে মুড়িতে লড়াইতে সারিতে মরিয়া হাসিল হাসিলে নড়াইল নড়াইলে
সরাইল সরাইলে উমাইয়া সাজিয়া টিকিতে চাটিতে ঝাঁপিতে কলাইতে চড়াইতে তরাইতে উতরাইতে দোহাইতে ডাঁটিতে আঁটিতে কুঁচিতে
ফুলিতে বাজিতে নাড়িতে পুঁতিতে ছড়িতে মজিব মজিবে ঘটিতে ঢালাইতে বাছাইতে যাচাইতে কালাইতে ঝালাইতে ছাঁটাইতে ছাপাইতে
চাটাইতে টিপাইতে টোকাইতে শানাইতে দোলাইতে দিয়া রহিত জমিয়া""".split())
def ambiguous(k):
    if k in AMBIG: return True
    if (k.endswith("িত") or k.endswith("াইত")) and k != "হইত": return True
    return False
s2c_final = {k: v for k, v in s2c_all.items() if k not in chalit_forms and k not in common_forms and not ambiguous(k)}

wl = sorted(words)
s2c_marked = {k: v for k, v in s2c_final.items() if v in markers}
s2c_plain = {k: v for k, v in s2c_final.items() if v not in markers}
data = {
    "words": "\n".join(wl),
    "overrides": {k: [v[0], v[1]] for k, v in sorted(ov.items())},
    "reasons": overrides.REASONS,
    "s2cMarked": s2c_marked,
    "s2cPlain": s2c_plain,
    "sadhuOnly": sadhu_only,
    "chalitPronouns": [norm(p) for p in verbs.CHALIT_PRONOUNS],
}
os.makedirs(os.path.dirname(OUT), exist_ok=True)
with open(OUT, "w", encoding="utf-8") as f:
    f.write("/* বাংলা শব্দভান্ডার — উৎস: LibreOffice bn_BD hunspell (GPL-2.0, Bengal Creative Media), "
            "ক্রিয়ারূপ ও প্রমিত বানান তালিকা: এই প্রকল্প। */\n")
    f.write("var BN_DATA = ")
    json.dump(data, f, ensure_ascii=False, separators=(",", ":"))
    f.write(";\nif (typeof module !== 'undefined') { module.exports = BN_DATA; }\n")
print("words", len(wl), "overrides", len(ov), "s2c", len(s2c_final), "marked", len(s2c_marked),
      "caus", len(caus_stems), "size", os.path.getsize(OUT))
