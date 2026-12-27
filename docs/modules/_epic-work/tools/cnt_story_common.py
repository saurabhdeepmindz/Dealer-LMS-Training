# Shared helpers for the CNT story builders (shape of build_stories_cus01.py; admin API, phase 1 = API, phase 2 = screens).
import json, pathlib, re
ROOT = pathlib.Path("D:/Saurabh Verma/COE/Dealer-LMS-Training/docs/modules/CNT")
OPENAPI = json.load(open("D:/Saurabh Verma/COE/Dealer-LMS-Training/docs/openapi/admin.v1.json", encoding="utf-8"))
BASE = "https://dealer-lms-training-sow.vercel.app/HighFidelity/"
REV = "v0.1 - 28 Dec 2026 - first draft"
OPS = {}
for _p, _v in OPENAPI["paths"].items():
    for _m, _o in _v.items():
        if isinstance(_o, dict) and "x-contract-id" in _o:
            OPS[_o["x-contract-id"]] = (_m.upper(), _p, _o["summary"], _o["operationId"])

IDEM = ["Idempotency-Key (header)", "string 16 to 64", "yes", "A new random value for each action; a repeat returns the first result with no second effect"]
E400 = ["400 BAD_REQUEST", "The request cannot be read"]
E401 = ["401 UNAUTHORIZED", "No valid staff session"]
E403 = ["403 FORBIDDEN", "The role may not use this operation (security-log entry written)"]
E404 = ["404 NOT_FOUND", "The record does not exist or belongs to another tenant (the same answer for both)"]
E409 = ["409 CONFLICT", "{blue}The step is not allowed from the current state, or the record was changed by someone else"]
E422 = ["422 VALIDATION_FAILED", "A field is wrong; `error.fields` names each one and nothing is saved"]
E429 = ["429 RATE_LIMITED", "A limit was passed"]
def errs(*extra, c404=True, c409=False, c422=True):
    r = [E400, E401, E403]
    if c404: r.append(E404)
    if c409: r.append(E409)
    if c422: r.append(E422)
    r.append(E429)
    return list(extra) + r
PAGING = [["limit (query)", "integer 1 to 100", "no", "Page size; {blue}default 20 (50 on the question list), maximum 100"], ["cursor (query)", "string", "no", "From the previous page"], ["search (query)", "string up to 100", "no", "Plain text; quotes and script are treated as text"]]

def C(id, req, resp, error_rows, owner, notes=None, internal=False, purpose=None):
    m, p, summ, opid = OPS[id]
    d = {"id": id, "method": m, "path": p, "purpose": purpose or (summ + " (" + opid + ")"), "owner": owner, "request": req, "response": resp, "errors": error_rows}
    if notes: d["notes"] = notes
    if internal: d["internal"] = True
    return d

def scr(name, folder, f, st, img):
    return {"name": name, "image": "images/" + img, "link": BASE + folder + "/" + f + "#" + st}

GUARD = "Access guards (role, tenant, dealer) and public-route list (EPIC-PLT-01) [INTERNAL-CONFIRMED] \u2014 uses the role guard; this story allows the Content Owner and the Tenant Administrator only"
TENF = "Tenant filter and row-level security (EPIC-PLT-01) [INTERNAL-CONFIRMED] \u2014 uses it; every read and write carries the tenant of the signed-in staff member"
VAL = "Validation pipes and whitelists (EPIC-PLT-01) [INTERNAL-CONFIRMED] \u2014 uses them and the standard error body; this story tests only its own fields"
AUD = "Audit writer (EPIC-PLT-01) [INTERNAL-CONFIRMED] \u2014 uses it; one entry for each change, with who, what, when and the tenant"
RATE = "Rate limiter (EPIC-PLT-01) [INTERNAL-CONFIRMED] \u2014 uses it with the page size and request limit of this story"
FILEC = "File checks and storage (EPIC-PLT-01) [INTERNAL-CONFIRMED] \u2014 uses them; type is read from the content, not from the name"
STAFF = "Staff sign-in and roles (EPIC-STF-01, EPIC-STF-02) [INTERNAL-CONFIRMED] \u2014 gives the signed-in role and tenant"

class Set:
    def __init__(self, n, folder):
        self.n = n; self.folder = folder
        self.epic_path = ROOT / "epics" / folder / "epic.json"
        self.epic = json.load(open(self.epic_path, encoding="utf-8"))
        self.OW, self.TXT, self.PH = {}, {}, {}
        for b in self.epic["blocks"]:
            if b["t"] != "table" or "Sub-task" in b["headers"]: continue
            h = b["headers"]
            if h[:3] == ["ID", "Given / When / Then", "OWASP"]:
                for r in b["rows"]:
                    self.OW[r[0]] = [x.strip() for x in r[2].split(",")]
                    self.TXT[r[0]] = r[1]; self.PH[r[0]] = r[-1]
            elif h[:2] == ["ID", "Given / When / Then"]:
                for r in b["rows"]:
                    k = r[0].replace("{blue}", "")
                    self.TXT[k] = r[1]; self.PH[k] = r[-1]
        self.stories = []

    def story(self, no, name, typ, status, basis, size, frd, wf, steps, screens, goal, actor, trigger, flow, alt, states, entities, rules, integ, acs, cls, **kw):
        ac, ow = [], {}
        for i, a in enumerate(acs, 1):
            crit = a[0]
            text = a[1] if len(a) > 1 and a[1] else self.TXT[crit]
            blue = (len(a) > 2 and a[2]) or ("{blue}" in text)
            text = text.replace("{blue} ", "").replace("{blue}", "").replace("{/blue}", "")
            ac.append([("{blue}" if blue else "") + "AC-US-CNT%02d-%03d-%02d" % (self.n, no, i), crit, ("{blue}" if blue else "") + text])
            if crit.startswith("AC-SEC-"):
                ow[crit] = self.OW[crit]
        ph = "phase 2" if typ == "FE" else "phase 1"
        s = {"id": "US-CNT%02d-%03d" % (self.n, no), "name": name + " (" + ph + ")", "phase": ph, "type": typ, "status": status, "basis": basis, "size": size, "frd": frd, "workflow": wf, "wf_steps": steps,
             "screens": screens, "goal": goal, "actor": actor, "trigger": trigger, "flow": flow, "alt": alt, "states": states, "entities": entities,
             "rules": rules, "integ": integ, "ac": ac, "cls": cls}
        if ow: s["owasp"] = ow
        s.update(kw)
        self.stories.append(s)
        return s

    def write(self, meta_title, subtitle, screens, contracts, cn, screens_count, observation_extra=""):
        stories = sorted(self.stories, key=lambda s: s["id"])
        meta = {"file_stem": "STORIES-%s-v0.1" % self.folder, "title": "User Stories \u00b7 EPIC-CNT-%02d %s" % (self.n, meta_title),
                "subtitle": subtitle + " \u00b7 Administration, API phase 1 and screens phase 2 \u00b7 Draft v0.1 \u00b7 28 Dec 2026 \u00b7 HTML first",
                "colour_note": "Colours: black text is stated or agreed. Blue text is Suggested by the project team \u2014 the client to confirm.",
                "epic_id": "EPIC-CNT-%02d" % self.n, "module": "CNT Content (administration)", "revision": REV,
                "phases": "Backend stories carry phase 1 (the APIs are built and tested first); Frontend stories carry phase 2 (the screens follow after the customer journey is tested)."}
        sizing = {"mode": "no-estimate", "baseline": "placeholder rate: no estimation workbook exists yet (S07 deferred); replace when it does",
                  "screens": screens_count, "fe_hours_per_screen": 12, "be_hours_per_screen": 14, "points": {"Low": 1, "Medium": 2, "High": 3},
                  "reference": [["Placeholder (no workbook yet)", "12", "14", "%d h" % (screens_count * 26)]],
                  "observation": "{blue}The hours are a placeholder, not an estimate: no estimation workbook exists yet. Only the story points are meaningful now; when the estimate arrives, change the mode to workbook and re-render. " + observation_extra}
        out = {"meta": meta, "sizing": sizing, "contract_note": cn, "screens": screens, "contracts": contracts, "stories": stories}
        p = ROOT / "stories" / self.folder
        p.mkdir(parents=True, exist_ok=True)
        txt = json.dumps(out, ensure_ascii=False, indent=1)
        txt = txt.replace("Hero's tenant", "the first tenant").replace("Hero's", "the tenant's").replace("Hero", "the tenant")
        open(p / "stories.json", "w", encoding="utf-8").write(txt)
        print("written", len(json.dumps(out)), "stories", len(stories), "contracts", len(contracts))
