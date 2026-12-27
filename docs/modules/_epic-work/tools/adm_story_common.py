# Shared helpers for the administration story builders (shape of cus_story_common.py).
# Differences: any module folder, workflow id, phase tag (phase 1 = API, phase 2 = screen), phase check against the epic.
import json, pathlib, re
DOCS = pathlib.Path("D:/Saurabh Verma/COE/Dealer-LMS-Training/docs/modules")
BASE02 = "https://dealer-lms-training-sow.vercel.app/HighFidelity/02-Tenant-Administrator/"
IDEM = ["Idempotency-Key (header)", "string 16 to 64", "yes", "A new random value for each action; a repeat returns the first result with no second effect"]
COMMON = [["400 BAD_REQUEST", "The request cannot be read"], ["401 UNAUTHORIZED", "No valid staff session"],
          ["403 FORBIDDEN", "{blue}The role may not do this, or the record is not of the signed-in tenant (written to the security log)"],
          ["422 VALIDATION_FAILED", "A field is wrong; `error.fields` names each one and nothing is saved"], ["429 RATE_LIMITED", "A limit was passed"]]
REV = "v0.1 - 28 Dec 2026 - first draft"
PHASE_NOTE = ("Build order: the administration APIs are phase 1 (built and tested first); the administration screens are phase 2. "
              "Backend and Integration stories carry 'phase 1', Frontend stories carry 'phase 2'.")
CN_COMMON = ("Paths follow docs/openapi/admin.v1.json (base path /api/admin/v1). Every POST, PUT and PATCH carries an Idempotency-Key header. "
             "The tenant and the role always come from the signed staff token, never from a field the administrator types; a tenant id sent in a body or address is ignored. "
             "The contract file is mostly draft: bodies are not detailed there, so request and response rows below are suggested shapes and error codes other than VALIDATION_FAILED are suggested names, fixed with the contract. ")

def scr(name, f, st, img):
    return {"name": name, "image": "images/" + img, "link": BASE02 + f + "#" + st}

def C(id, method, path, purpose, owner, req, resp, errs, notes=None, internal=False):
    d = {"id": id, "method": method, "path": path, "purpose": purpose, "owner": owner, "request": req, "response": resp, "errors": errs}
    if notes: d["notes"] = notes
    if internal: d["internal"] = True
    return d

# platform controls of EPIC-PLT-01 (words of its section 9c)
def ctl(name, what): return "%s (EPIC-PLT-01) [INTERNAL-CONFIRMED] \u2014 %s" % (name, what)
GUARD = ctl("Access guards (role, tenant, dealer) and public-route list", "uses them; this story tests only its own role rule")
TENF = ctl("Tenant filter and row-level security", "uses it; every read and write is of the signed-in tenant")
VALP = ctl("Validation pipes and whitelists", "uses them and the standard error body; this story tests only its own fields")
AUD = ctl("Audit writer (append-only, hash chain)", "uses it for the entry of this story")
RATE = ctl("Rate limiter and WAF rules", "uses the shared limiter with the page size and limits of this story")
FILE = ctl("File checks and storage", "uses them for the type, size and name checks")
OUTENC = ctl("Output encoding and content security policy", "uses it; text from the tenant is shown as text")
LOGS = ctl("Logging and alarms", "uses the security log for each refusal")
OBX = ctl("Outbox and worker", "uses it for the background job")
OCC = ctl("Outside-call client (timeout, retry, breaker, allow-list)", "uses it for the outside call")

class Set:
    def __init__(self, n, mod, folder, wf, screens_label):
        self.n = n; self.mod = mod; self.folder = folder; self.wf = wf
        self.pre = "US-%s%02d-" % (mod, n)
        self.root = DOCS / mod
        self.epic = json.load(open(self.root / "epics" / folder / "epic.json", encoding="utf-8"))
        self.OW, self.TXT, self.PH = {}, {}, {}
        for b in self.epic["blocks"]:
            if b["t"] != "table" or "Sub-task" in b["headers"]: continue
            h = b["headers"]
            if h[:3] == ["ID", "Given / When / Then", "OWASP"]:
                for r in b["rows"]:
                    self.OW[r[0]] = [x.strip() for x in r[2].split(",")]; self.TXT[r[0]] = r[1]; self.PH[r[0]] = r[-1]
            elif h[:2] == ["ID", "Given / When / Then"]:
                for r in b["rows"]:
                    k = r[0].replace("{blue}", ""); self.TXT[k] = r[1]; self.PH[k] = r[-1]
        self.stories = []

    def story(self, no, name, typ, status, basis, size, frd, steps, screens, goal, actor, trigger, flow, alt, states, entities, rules, integ, acs, cls, **kw):
        ph = 2 if typ == "FE" else 1
        ac, ow = [], {}
        for i, a in enumerate(acs, 1):
            if isinstance(a, str): a = (a,)
            crit = a[0]
            text = a[1] if len(a) > 1 and a[1] else self.TXT[crit]
            blue = (len(a) > 2 and a[2]) or text.lstrip().startswith("{blue}")
            text = text.replace("{blue}", "").strip()
            real = self.PH.get(crit, "")
            if ("Phase %d" % ph) not in real and not kw.get("phase_ok"):
                print("PHASE MISMATCH", self.pre, no, crit, real)
            ac.append([("{blue}" if blue else "") + "AC-%s%02d-%03d-%02d" % ("US-" + self.mod, self.n, no, i), crit, ("{blue}" if blue else "") + text])
            if crit.startswith("AC-SEC-"): ow[crit] = self.OW[crit]
        kw.pop("phase_ok", None)
        s = {"id": "%s%03d" % (self.pre, no), "name": name + " (phase %d)" % ph, "phase": "phase %d" % ph, "type": typ, "status": status, "basis": basis, "size": size,
             "frd": frd, "workflow": self.wf, "wf_steps": steps, "screens": screens, "goal": goal, "actor": actor, "trigger": trigger, "flow": flow, "alt": alt,
             "states": states, "entities": entities, "rules": rules, "integ": integ, "ac": ac, "cls": cls}
        if ow: s["owasp"] = ow
        s.update(kw)
        self.stories.append(s)
        return s

    def write(self, meta_title, subtitle, screens, contracts, cn, screens_count, observation_extra=""):
        stories = sorted(self.stories, key=lambda s: s["id"])
        epic_id = "EPIC-%s-%02d" % (self.mod, self.n)
        meta = {"file_stem": "STORIES-%s-v0.1" % self.folder, "title": "User Stories \u00b7 %s %s" % (epic_id, meta_title),
                "subtitle": subtitle + " \u00b7 Administration \u00b7 Draft v0.1 \u00b7 28 Dec 2026 \u00b7 HTML first",
                "colour_note": "Colours: black text is stated or agreed. Blue text is Suggested by the project team \u2014 the client to confirm.",
                "epic_id": epic_id, "module": "TEN Tenant administration", "revision": REV, "phase_note": PHASE_NOTE}
        sizing = {"mode": "no-estimate", "baseline": "placeholder rate: no estimation workbook exists yet (S07 deferred); replace when it does",
                  "screens": screens_count, "fe_hours_per_screen": 12, "be_hours_per_screen": 14, "points": {"Low": 1, "Medium": 2, "High": 3},
                  "reference": [["Placeholder (no workbook yet)", "12", "14", "%d h" % (screens_count * 26)]],
                  "observation": "{blue}The hours are a placeholder, not an estimate: no estimation workbook exists yet. Only the story points are meaningful now; when the estimate arrives, change the mode to workbook and re-render. " + observation_extra}
        out = {"meta": meta, "sizing": sizing, "contract_note": CN_COMMON + cn, "screens": screens, "contracts": contracts, "stories": stories}
        p = self.root / "stories" / self.folder
        p.mkdir(parents=True, exist_ok=True)
        json.dump(out, open(p / "stories.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
        print("written", len(json.dumps(out)), "stories", len(stories), "contracts", len(contracts))
