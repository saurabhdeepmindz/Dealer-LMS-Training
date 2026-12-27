# Shared helpers for the CUS story builders (shape of build_stories_cus01.py).
import json, pathlib
ROOT = pathlib.Path("D:/Saurabh Verma/COE/Dealer-LMS-Training/docs/modules/CUS")
BASE = "https://dealer-lms-training-sow.vercel.app/HighFidelity/05-Customer/"
IDEM = ["Idempotency-Key (header)", "string 16 to 64", "yes", "A new random value for each action; a repeat returns the first result with no second effect"]
COMMON = [["400 BAD_REQUEST", "The request cannot be read"], ["401 UNAUTHORIZED", "No valid session"], ["403 FORBIDDEN", "The record is another customer's or the tenant does not match"], ["422 VALIDATION_FAILED", "A field is wrong; `error.fields` names each one and nothing is saved"], ["429 RATE_LIMITED", "A limit was passed"]]
REV = "v0.1 - 28 Dec 2026 - first draft"
CN_COMMON = ("Paths follow the contract files in docs/openapi (base path /api/customer/v1). Every POST, PUT and PATCH carries an Idempotency-Key header. "
             "The tenant and the customer always come from the signed session token, never from a field the customer types. "
             "Error codes other than the ones in the contract file are suggested names and are fixed with the contract. ")

def scr(name, f, st, img):
    return {"name": name, "image": "images/" + img, "link": BASE + f + "#" + st}

def C(id, method, path, purpose, owner, req, resp, errs, notes=None, internal=False):
    d = {"id": id, "method": method, "path": path, "purpose": purpose, "owner": owner, "request": req, "response": resp, "errors": errs}
    if notes: d["notes"] = notes
    if internal: d["internal"] = True
    return d

class Set:
    def __init__(self, n, folder):
        self.n = n; self.folder = folder; self.sid = "US-CUS%02d-" % n
        self.epic_path = ROOT / "epics" / folder / "epic.json"
        self.epic = json.load(open(self.epic_path, encoding="utf-8"))
        self.OW, self.TXT = {}, {}
        for b in self.epic["blocks"]:
            if b["t"] == "table" and b["headers"][:3] == ["ID", "Given / When / Then", "OWASP"]:
                for r in b["rows"]:
                    self.OW[r[0]] = [x.strip() for x in r[2].split(",")]
                    self.TXT[r[0]] = r[1]
            elif b["t"] == "table" and b["headers"][:2] == ["ID", "Given / When / Then"]:
                for r in b["rows"]: self.TXT[r[0].replace("{blue}", "")] = r[1]
        self.stories = []

    def story(self, no, name, typ, status, basis, size, frd, wf, steps, screens, goal, actor, trigger, flow, alt, states, entities, rules, integ, acs, cls, **kw):
        ac, ow = [], {}
        for i, a in enumerate(acs, 1):
            crit = a[0]
            text = a[1] if len(a) > 1 and a[1] else self.TXT[crit]
            blue = len(a) > 2 and a[2]
            ac.append([("{blue}" if blue else "") + "AC-US-CUS%02d-%03d-%02d" % (self.n, no, i), crit, ("{blue}" if blue else "") + text])
            if crit.startswith("AC-SEC-"):
                ow[crit] = self.OW[crit]
        s = {"id": "US-CUS%02d-%03d" % (self.n, no), "name": name, "type": typ, "status": status, "basis": basis, "size": size, "frd": frd, "workflow": wf, "wf_steps": steps,
             "screens": screens, "goal": goal, "actor": actor, "trigger": trigger, "flow": flow, "alt": alt, "states": states, "entities": entities,
             "rules": rules, "integ": integ, "ac": ac, "cls": cls}
        if ow: s["owasp"] = ow
        s.update(kw)
        self.stories.append(s)
        return s

    def write(self, meta_title, subtitle, screens, contracts, cn, screens_count, observation_extra=""):
        stories = sorted(self.stories, key=lambda s: s["id"])
        meta = {"file_stem": "STORIES-%s-v0.1" % self.folder, "title": "User Stories \u00b7 EPIC-CUS-%02d %s" % (self.n, meta_title),
                "subtitle": subtitle + " \u00b7 Customer journey, Phase 1 \u00b7 Draft v0.1 \u00b7 28 Dec 2026 \u00b7 HTML first",
                "colour_note": "Colours: black text is stated or agreed. Blue text is Suggested by the project team \u2014 the client to confirm.",
                "epic_id": "EPIC-CUS-%02d" % self.n, "module": "CUS Customer journey", "revision": REV}
        sizing = {"mode": "no-estimate", "baseline": "placeholder rate: no estimation workbook exists yet (S07 deferred); replace when it does",
                  "screens": screens_count, "fe_hours_per_screen": 12, "be_hours_per_screen": 14, "points": {"Low": 1, "Medium": 2, "High": 3},
                  "reference": [["Placeholder (no workbook yet)", "12", "14", "%d h" % (screens_count * 26)]],
                  "observation": "{blue}The hours are a placeholder, not an estimate: no estimation workbook exists yet. Only the story points are meaningful now; when the estimate arrives, change the mode to workbook and re-render. " + observation_extra}
        out = {"meta": meta, "sizing": sizing, "contract_note": CN_COMMON + cn, "screens": screens, "contracts": contracts, "stories": stories}
        p = ROOT / "stories" / self.folder
        p.mkdir(parents=True, exist_ok=True)
        json.dump(out, open(p / "stories.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
        print("written", len(json.dumps(out)), "stories", len(stories), "contracts", len(contracts))
