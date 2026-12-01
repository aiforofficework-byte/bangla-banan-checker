# -*- coding: utf-8 -*-
"""বাংলা ক্রিয়ার রূপ তৈরি (চলিত + সাধু) এবং সাধু→চলিত ম্যাপিং।"""

A_ROOTS = "কর বল চল ধর পড় মর সর গড় নড় ভর লড় চড় জ্বল গল ঝর হট বক টল ঢল বস পর ঘট দেখ ফেল খেল ঠেল জম গজ রট বদল সহ কহ নড় ছড় মজ".split()
AA_ROOTS = ("জান রাখ থাক ডাক আন পার বাঁচ ভাব মার কাট বাঁধ নাচ হাস কাঁদ ছাড় নাম জাগ ঢাক টান মান ফাট চাখ বাজ সাজ "
            "আঁক হাঁট চাট ঝাড় মাখ চাপ ছাপ ভাঙ রাঁধ বাড় নাড় গাঁথ পাক হার লাগ ঢাল হাঁক ঘাম আঁট কাঁপ খাট বাছ মাপ বাঁক সার "
            "জ্বাল ছাঁট ঝাঁপ ডাঁট টাঙ").split()
EI_ROOTS = [("লেখ", "লিখ"), ("শেখ", "শিখ"), ("ফের", "ফির"), ("মেল", "মিল"), ("চেন", "চিন"), ("ভেজ", "ভিজ"),
            ("গেল", "গিল"), ("ছেঁড়", "ছিঁড়"), ("পেষ", "পিষ"), ("জেত", "জিত"), ("মেট", "মিট"), ("টেক", "টিক"),
            ("পেট", "পিট"), ("ঘেঁষ", "ঘিঁষ"), ("সেঁধ", "সিঁধ")]
OU_ROOTS = [("খোল", "খুল"), ("শোন", "শুন"), ("তোল", "তুল"), ("ঘোর", "ঘুর"), ("বোঝ", "বুঝ"), ("খোঁজ", "খুঁজ"),
            ("ছোট", "ছুট"), ("ওঠ", "উঠ"), ("ফোট", "ফুট"), ("জোড়", "জুড়"), ("পোড়", "পুড়"), ("গোন", "গুন"),
            ("খোঁড়", "খুঁড়"), ("মোছ", "মুছ"), ("পোষ", "পুষ"), ("ঘোচ", "ঘুচ"), ("ডোব", "ডুব"), ("ঢোক", "ঢুক"),
            ("চোষ", "চুষ"), ("লোট", "লুট"), ("ফোল", "ফুল"), ("জোট", "জুট"), ("ভোল", "ভুল"), ("গোঁজ", "গুঁজ"),
            ("ঠোক", "ঠুক"), ("মোড়", "মুড়"), ("কোঁচ", "কুঁচ"), ("ওড়", "উড়"), ("শোঁক", "শুঁক"), ("রোখ", "রুখ"),
            ("পোঁত", "পুঁত"), ("বোন", "বুন"), ("চোক", "চুক")]
EI_ROOTS += [("কেন", "কিন"), ("ছেঁক", "ছিঁক"), ("ঝেম", "ঝিম")]

PERF_END_CH = ["ি", "িস", "", "ো", "েন", "ে", "িলাম", "িলে", "িলি", "িল", "িলো", "িলেন"]
PERF_END_SA = ["ি", "িস", "", "েন", "ে", "িলাম", "িলে", "িলি", "িল", "িলেন"]
PAST_END_CH = ["াম", "ে", "ি", "", "ো", "েন"]
PAST_END_SA = ["াম", "ে", "ি", "", "েন"]
FUT_END_CH = ["", "ো", "ি", "ে", "েন"]
FUT_END_SA = ["", "ি", "ে", "েন"]
HAB_END_CH = ["াম", "ে", "িস", "", "ো", "েন"]
HAB_END_SA = ["াম", "ে", "িস", "", "েন"]

def aa_to_e(root):
    """প্রথম আ-কার → এ-কার, আদ্য আ → এ (জান → জেন, আস → এস)।"""
    if root.startswith("আ"):
        return "এ" + root[1:]
    i = root.find("া")
    if i >= 0:
        return root[:i] + "ে" + root[i + 1:]
    return root

def raise_vowel(s):
    """এ/ও স্বর উঁচু করা (শেখা → শিখ, ঘোরা → ঘুর)।"""
    if s.startswith("এ"):
        return "ই" + s[1:]
    if s.startswith("ও"):
        return "উ" + s[1:]
    for a, b in (("ে", "ি"), ("ো", "ু")):
        i = s.find(a)
        if i >= 0:
            return s[:i] + b + s[i + 1:]
    return s

class Verb:
    def __init__(self, ch, sa, present, extra_ch=(), extra_sa=()):
        # ch/sa: slot -> base   slots: conj, perf, cont, past, fut, hab
        self.ch, self.sa, self.present = ch, sa, list(present)
        self.extra_ch, self.extra_sa = list(extra_ch), list(extra_sa)

def consonant_verb(low, high, perf_stem):
    sb = high + "ি"
    ch = {"conj": [perf_stem + "ে"], "perf": [perf_stem + "েছ"], "cont": [high + "ছ"],
          "past": [high + "ল"], "fut": [high + "ব"], "hab": [high + "ত"]}
    sa = {"conj": [sb + "য়া"], "perf": [sb + "য়াছ"], "cont": [sb + "তেছ"],
          "past": [sb + "ল"], "fut": [sb + "ব"], "hab": [sb + "ত"]}
    present = [high + "ি", high + "িস", low + "ো", low, low + "েন", low + "ে", high + "ুন", high + "ুক",
               low + "া", low + "ার", low + "াটা", low + "ায়"]
    return Verb(ch, sa, present)

def causative_verb(S):
    R = raise_vowel(S)
    perf_stems = {S, R}
    ch = {"conj": [p + "িয়ে" for p in perf_stems], "perf": [p + "িয়েছ" for p in perf_stems],
          "cont": [S + "াচ্ছ"], "past": [S + "াল"], "fut": [S + "াব"], "hab": [S + "াত"]}
    sb = S + "াই"
    sa = {"conj": [sb + "য়া"], "perf": [sb + "য়াছ"], "cont": [sb + "তেছ"],
          "past": [sb + "ল"], "fut": [sb + "ব"], "hab": [sb + "ত"]}
    present = [S + "াই", S + "াস", S + "াও", S + "ায়", S + "ান", S + "াক", S + "ানো", S + "ানোর",
               S + "ানোটা", S + "ানোয়", S + "ানোতে"]
    return Verb(ch, sa, present)

def irregulars():
    V = []
    V.append(Verb({"conj": ["হয়ে"], "perf": ["হয়েছ"], "cont": ["হচ্ছ"], "past": ["হল"], "fut": ["হব"], "hab": ["হত"]},
                  {"conj": ["হইয়া"], "perf": ["হইয়াছ"], "cont": ["হইতেছ"], "past": ["হইল"], "fut": ["হইব"], "hab": ["হইত"]},
                  "হই হোস হও হয় হন হোন হোক হওয়া হওয়ার হওয়াটা হউক হউন হয়নি হইনি".split()))
    V.append(Verb({"conj": ["গিয়ে"], "perf": ["গিয়েছ", "গেছ"], "cont": ["যাচ্ছ"], "past": ["গেল"], "fut": ["যাব"], "hab": ["যেত"]},
                  {"conj": ["গিয়া", "যাইয়া"], "perf": ["গিয়াছ"], "cont": ["যাইতেছ"], "past": ["গেল"], "fut": ["যাইব"], "hab": ["যাইত"]},
                  "যাই যাস যাও যায় যান যাক যাওয়া যাওয়ার যাওয়াটা".split()))
    for c, past_variant in (("খ", "e"), ("প", "e"), ("চ", "ai"), ("গ", "ai")):
        root = c + "া"
        hi = c + "ে"
        if past_variant == "e":
            past, hab = [hi + "ল"], [hi + "ত"]
        else:
            past, hab = [root + "ইল", hi + "ল"], [root + "ইত", hi + "ত"]
        cont = [root + "চ্ছ"] + ([root + "ইছ"] if past_variant == "ai" else [])
        V.append(Verb({"conj": [hi + "য়ে"], "perf": [hi + "য়েছ"], "cont": cont, "past": past, "fut": [root + "ব"], "hab": hab},
                      {"conj": [root + "ইয়া"], "perf": [root + "ইয়াছ"], "cont": [root + "ইতেছ"], "past": [root + "ইল"],
                       "fut": [root + "ইব"], "hab": [root + "ইত"]},
                      [root + "ই", root + "স", root + "ও", root + "য়", root + "ন", root + "ক", root + "ওয়া", root + "ওয়ার"]))
    for c, sadhu_c in (("দ", "দ"), ("ন", "ল")):
        V.append(Verb({"conj": [c + "িয়ে"], "perf": [c + "িয়েছ"], "cont": [c + "িচ্ছ"], "past": [c + "িল"],
                       "fut": [c + "েব", c + "িব"], "hab": [c + "িত"]},
                      {"conj": [sadhu_c + ("িয়া" if c == "দ" else "ইয়া")], "perf": [sadhu_c + ("িয়াছ" if c == "দ" else "ইয়াছ")],
                       "cont": [sadhu_c + ("িতেছ" if c == "দ" else "ইতেছ")], "past": (["দিল"] if c == "দ" else ["লইল"]),
                       "fut": (["দিব"] if c == "দ" else ["লইব"]), "hab": (["দিত"] if c == "দ" else ["লইত"])},
                      [c + "িই", c + "িস", c + "াও", c + "েয়", c + "েন", c + "িন", c + "িক", c + "েওয়া", c + "েয়া", c + "ে",
                       c + "েওয়ার", c + "েয়ার", c + "িয়া"]))
    for lo, hi in (("শো", "শু"), ("ধো", "ধু"), ("ছোঁ", "ছুঁ"), ("রো", "রু")):
        V.append(Verb({"conj": [hi + "য়ে"], "perf": [hi + "য়েছ"], "cont": [hi + "চ্ছ"], "past": [hi + "ল"], "fut": [lo + "ব", hi + "ব"], "hab": [hi + "ত"]},
                      {"conj": [hi + "ইয়া"], "perf": [hi + "ইয়াছ"], "cont": [hi + "ইতেছ"], "past": [hi + "ইল"], "fut": [hi + "ইব"], "hab": [hi + "ইত"]},
                      [hi + "ই", hi + "স", lo + "ও", lo + "য়", lo + "ন", hi + "ন", hi + "ক", lo + "য়া", lo + "য়ার"]))
    # রহ্‌ (থাকা অর্থে)
    V.append(Verb({"conj": ["রয়ে"], "perf": ["রয়েছ"], "cont": ["রইছ"], "past": ["রইল"], "fut": ["রইব"], "hab": ["রইত"]},
                  {"conj": ["রহিয়া"], "perf": ["রহিয়াছ"], "cont": ["রহিতেছ"], "past": ["রহিল"], "fut": ["রহিব"], "hab": ["রহিত"]},
                  "রই রও রয় রন রওয়া রহে".split()))
    # আসা: অনিয়মিত রূপ যোগ (আস-এর নিয়মিত রূপ AA শ্রেণিতে)
    V.append(Verb({"conj": ["এসে"], "perf": ["এসেছ"], "cont": ["আসছ"], "past": ["এল", "আসল"], "fut": ["আসব"], "hab": ["আসত"]},
                  {"conj": ["আসিয়া"], "perf": ["আসিয়াছ"], "cont": ["আসিতেছ"], "past": ["আসিল"], "fut": ["আসিব"], "hab": ["আসিত"]},
                  "আসি আসিস আসো আসে আসেন এসো আসুন আসুক আসা আসার আসাটা আসায়".split()))
    return V

EXTRA_WORDS = ("আছি আছিস আছ আছো আছেন আছে ছিলাম ছিলে ছিলি ছিল ছিলো ছিলেন নেই নাই নয় নই নও নন নহে নহি নহ না নি "
               "যাক যেও এসো দিও নিও কোরো বোলো কোরো").split()

# সাধু সর্বনাম/অব্যয় → চলিত
SADHU_WORDS = {
 "তাহা": "তা", "তাহার": "তার", "তাহাকে": "তাকে", "তাহারা": "তারা", "তাহাদের": "তাদের", "তাহাদিগকে": "তাদের",
 "তাহাদিগের": "তাদের", "তাঁহার": "তাঁর", "তাঁহাকে": "তাঁকে", "তাঁহারা": "তাঁরা", "তাঁহাদের": "তাঁদের",
 "যাহা": "যা", "যাহার": "যার", "যাহাকে": "যাকে", "যাহারা": "যারা", "যাহাদের": "যাদের", "যাঁহার": "যাঁর",
 "যাঁহারা": "যাঁরা", "যাঁহাকে": "যাঁকে", "কাহার": "কার", "কাহাকে": "কাকে", "কাহারা": "কারা", "কাহাদের": "কাদের",
 "ইহা": "এটা", "ইহার": "এর", "ইহাকে": "একে", "ইহারা": "এরা", "ইহাদের": "এদের", "উহা": "ওটা", "উহার": "ওর",
 "উহাকে": "ওকে", "উহারা": "ওরা", "উহাদের": "ওদের", "সেইরূপ": "সেরকম", "এইরূপ": "এরকম", "কেহ": "কেউ",
 "সহিত": "সঙ্গে", "এক্ষণে": "এখন", "নাই": "নেই", "নহে": "নয়", "নহি": "নই", "নহ": "নও", "হইতে": "থেকে",
 "লইয়া": "নিয়ে", "দিয়া": "দিয়ে", "নিয়া": "নিয়ে", "বলিয়া": "বলে", "চাহিয়া": "চেয়ে", "চাহিল": "চাইল",
 "চাহিতে": "চাইতে", "চাহে": "চায়", "চাহিয়াছে": "চেয়েছে", "কহিল": "বলল", "কহিলেন": "বললেন", "কহিয়া": "বলে",
 "কহিতে": "বলতে", "গেলেন": None, "ন্যায়": None,
}
CHALIT_PRONOUNS = "তার তাকে তাদের তাঁর তাঁকে তাঁরা তাঁদের যার যাকে যারা যাদের কার কাকে কাদের এটা ওটা সেটা এদের ওদের কেউ নেই থেকে".split()

def build():
    verbs = []
    for r in A_ROOTS:
        verbs.append(consonant_verb(r, r, r))
    for r in AA_ROOTS:
        verbs.append(consonant_verb(r, r, aa_to_e(r)))
    for lo, hi in EI_ROOTS + OU_ROOTS:
        verbs.append(consonant_verb(lo, hi, hi))
    verbs += irregulars()
    return verbs

def forms_and_maps(verbs):
    chalit, sadhu, common = set(), set(), set()
    s2c = {}
    ends = {"perf": (PERF_END_CH, PERF_END_SA), "cont": (PERF_END_CH, PERF_END_SA),
            "past": (PAST_END_CH, PAST_END_SA), "fut": (FUT_END_CH, FUT_END_SA), "hab": (HAB_END_CH, HAB_END_SA)}
    for v in verbs:
        common.update(v.present)
        for slot in ("conj", "perf", "cont", "past", "fut", "hab"):
            chb, sab = v.ch.get(slot, []), v.sa.get(slot, [])
            if slot == "conj":
                for c in chb: chalit.add(c)
                for s in sab:
                    sadhu.add(s)
                    if chb: s2c.setdefault(s, chb[0])
                continue
            ech, esa = ends[slot]
            for c in chb:
                for e in ech: chalit.add(c + e)
            for s in sab:
                for e in esa:
                    sadhu.add(s + e)
                    if chb: s2c.setdefault(s + e, chb[0] + e)
    common.update(EXTRA_WORDS)
    return chalit, sadhu, common, s2c

def causative_forms(stems):
    chalit, sadhu, common, s2c = set(), set(), set(), {}
    for S in stems:
        v = causative_verb(S)
        c, s, cm, m = forms_and_maps([v])
        chalit |= c; sadhu |= s; common |= cm; s2c.update(m)
    return chalit, sadhu, common, s2c
