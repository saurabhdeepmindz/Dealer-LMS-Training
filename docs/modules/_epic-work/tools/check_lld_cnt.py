# -*- coding: utf-8 -*-
"""Extra checks of a CNT epic LLD: every story id present, sub-task ids unique and well formed, no local path or client name.
Run: python -I -X utf8 check_lld_cnt.py <lld md> <stories json>"""
import json, re, sys
md = open(sys.argv[1], encoding="utf-8").read()
st = json.load(open(sys.argv[2], encoding="utf-8"))
bad = 0
for s in st["stories"]:
    if s["id"] not in md:
        print("MISSING story", s["id"]); bad += 1
ids = re.findall(r"\| (ST-[A-Z0-9]+-\d{3}-[A-Z]{2}-\d{2}) \| `", md)
if len(ids) != len(set(ids)):
    print("DUPLICATE sub-task id"); bad += 1
print("file rows with id:", len(ids))
rows = [l for l in md.splitlines() if re.match(r"\| ST-", l) and "`" in l]
for l in rows:
    if not re.match(r"\| ST-[A-Z0-9]+-\d{3}-(BE|FE|IN)-\d{2} \|", l): print("BAD id row", l[:60]); bad += 1
for pat in [r"[A-Za-z]:\\", r"/Users/", r"\bHero\b", r"Suraksha", r"Deepmindz", r"Good ?Life"]:
    for m in re.finditer(pat, md):
        print("FOUND", pat, md[max(0, m.start()-30):m.end()+30].replace("\n", " ")); bad += 1
print("EXTRA RESULT:", "PASS" if not bad else "FAIL")
