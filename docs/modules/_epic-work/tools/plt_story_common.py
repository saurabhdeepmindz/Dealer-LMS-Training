# Shared helpers for the story builders of EPIC-PLT-01 and EPIC-PLT-02 (platform epics without screens)
import json, re, pathlib
BLUE = set()
ROOT = pathlib.Path("D:/Saurabh Verma/COE/Dealer-LMS-Training/docs/modules/PLT")

def load(folder):
    e = json.load(open(ROOT / "epics" / folder / "epic.json", encoding="utf-8"))
    ow, txt = {}, {}
    for b in e["blocks"]:
        if b["t"] != "table" or "Sub-task" in b["headers"]:
            continue
        if b["headers"][:3] == ["ID", "Given / When / Then", "OWASP"]:
            for r in b["rows"]:
                ow[r[0]] = [x.strip() for x in r[2].split(",")]
        if b["headers"][:2] == ["ID", "Given / When / Then"]:
            for r in b["rows"]:
                txt[r[0]] = r[1].replace("{blue}", "").replace("{/blue}", "")
                if "{blue}" in r[1]:
                    BLUE.add(r[0])
    return e, ow, txt

def make(short, OW, TXT):
    def story(no, name, typ, status, basis, size, frd, phase, goal, actor, trigger, flow, alt, states, entities, rules, integ, acs, cls, **kw):
        """acs: list of epic ids (text taken from the epic) or (epic id, own text[, blue])"""
        sid = "US-%s-%03d" % (short, no)
        ac, ow = [], {}
        for i, a in enumerate(acs, 1):
            if isinstance(a, str):
                crit, text, blue = a, TXT[a], a in BLUE
            else:
                crit, text, blue = a[0], a[1], len(a) > 2 and a[2]
            ac.append([("{blue}" if blue else "") + "AC-US-%s-%03d-%02d" % (short, no, i), crit, ("{blue}" if blue else "") + text])
            if crit.startswith("AC-SEC-"):
                ow[crit] = OW[crit]
        s = {"id": sid, "name": name, "type": typ, "status": status, "basis": basis, "size": size, "frd": frd, "workflow": "none", "wf_steps": "none",
             "screens": [], "phase": phase, "goal": goal, "actor": actor, "trigger": trigger, "flow": flow, "alt": alt, "states": states, "entities": entities,
             "rules": ["Phase: " + phase] + rules, "integ": integ, "ac": ac, "cls": cls, "platform": True}
        if ow:
            s["owasp"] = ow
        s.update(kw)
        return s
    return story

def write(folder, META, SIZING, CN, CONTRACTS, STORIES):
    STORIES.sort(key=lambda s: s["id"])
    out = {"meta": META, "sizing": SIZING, "contract_note": CN, "screens": {}, "contracts": CONTRACTS, "stories": STORIES}
    p = ROOT / "stories" / folder
    p.mkdir(parents=True, exist_ok=True)
    json.dump(out, open(p / "stories.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print("written", len(json.dumps(out)), "bytes;", len(STORIES), "stories")
