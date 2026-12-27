# Shared helpers for the administration story builders STF-01, TNT-01 and TNT-02 (shape of cus_story_common.py).
import json, pathlib, sys
ROOT = pathlib.Path("D:/Saurabh Verma/COE/Dealer-LMS-Training/docs/modules")
HF = "https://dealer-lms-training-sow.vercel.app/HighFidelity/"
PLT = HF + "01-Platform-Administrator/"
TEN = HF + "02-Tenant-Administrator/"
IDEM = ["Idempotency-Key (header)", "string 16 to 64", "yes", "A new random value for each action; a repeat returns the first result with no second effect"]
COMMON = [["400 BAD_REQUEST", "The request cannot be read"], ["401 UNAUTHORIZED", "No valid staff session"], ["403 FORBIDDEN", "The role may not do this, or the record is another tenant's"],
          ["422 VALIDATION_FAILED", "A field is wrong; `error.fields` names each one and nothing is saved"], ["429 RATE_LIMITED", "A limit was passed"]]
REV = "v0.1 - 28 Dec 2026 - first draft"
CN_COMMON = ("Paths follow the contract file docs/openapi/admin.v1.json (base path /api/admin/v1). Every POST, PUT and PATCH carries an Idempotency-Key header. "
             "The tenant and the role always come from the signed staff session token, never from a field the caller types (a Platform Administrator names the tenant in the path). "
             "Most operations of the admin contract are still draft (the request and response bodies are not written); the shapes below are suggested ({blue}) and are fixed by the owner story with the contract. "
             "Error codes other than the ones in the contract file are suggested names. ")

def scr(name, base, f, st, img):
    return {"name": name, "image": "images/" + img, "link": base + f + "#" + st}

def C(id, method, path, purpose, owner, req, resp, errs, notes=None, internal=False):
    d = {"id": id, "method": method, "path": path, "purpose": purpose, "owner": owner, "request": req, "response": resp, "errors": errs}
    if notes: d["notes"] = notes
    if internal: d["internal"] = True
    return d

class Set:
    def __init__(self, mod, n, folder, short):
        self.mod, self.n, self.folder, self.short = mod, n, folder, short
        self.sid = "US-%s%02d-" % (mod, n)
        self.epic_path = ROOT / mod / "epics" / folder / "epic.json"
        self.epic = json.load(open(self.epic_path, encoding="utf-8"))
        self.OW, self.TXT = {}, {}
        for b in self.epic["blocks"]:
            if b["t"] == "table" and b["headers"][:3] == ["ID", "Given / When / Then", "OWASP"]:
                for r in b["rows"]:
                    self.OW[r[0]] = [x.strip() for x in r[2].split(",")]
                    self.TXT[r[0]] = r[1].replace("{blue}", "").replace("{/blue}", "").strip()
            elif b["t"] == "table" and b["headers"][:2] == ["ID", "Given / When / Then"]:
                for r in b["rows"]: self.TXT[r[0].replace("{blue}", "")] = r[1].replace("{blue}", "").replace("{/blue}", "").strip()
        self.stories = []

    def story(self, no, name, typ, status, basis, size, frd, wf, steps, screens, goal, actor, trigger, flow, alt, states, entities, rules, integ, acs, cls, phase=None, **kw):
        ph = phase or ("phase 2" if typ == "FE" else "phase 1")
        ac, ow = [], {}
        for i, a in enumerate(acs, 1):
            crit = a[0]
            text = a[1] if len(a) > 1 and a[1] else self.TXT[crit]
            blue = len(a) > 2 and a[2]
            ac.append([("{blue}" if blue else "") + "AC-US-%s%02d-%03d-%02d" % (self.mod, self.n, no, i), crit, ("{blue}" if blue else "") + text])
            if crit.startswith("AC-SEC-"):
                ow[crit] = self.OW[crit]
        s = {"id": "US-%s%02d-%03d" % (self.mod, self.n, no), "name": "%s (%s)" % (name, ph), "phase": ph, "type": typ, "status": status, "basis": basis, "size": size, "frd": frd, "workflow": wf, "wf_steps": steps,
             "screens": screens, "goal": goal, "actor": actor, "trigger": trigger, "flow": flow, "alt": alt, "states": states, "entities": entities,
             "rules": rules, "integ": integ, "ac": ac, "cls": cls}
        if ow: s["owasp"] = ow
        s.update(kw)
        self.stories.append(s)
        return s

    def write(self, meta_title, screens, contracts, cn, screens_count, observation_extra=""):
        stories = sorted(self.stories, key=lambda s: s["id"])
        be = [s for s in stories if s["phase"] == "phase 1"]; fe = [s for s in stories if s["phase"] == "phase 2"]
        meta = {"file_stem": "STORIES-%s-v0.1" % self.folder, "title": "User Stories \u00b7 EPIC-%s-%02d %s" % (self.mod, self.n, meta_title),
                "subtitle": "Suraksha Mitra (Dealer-LMS-Training) \u00b7 Administration \u00b7 Back end phase 1, screens phase 2 \u00b7 Draft v0.1 \u00b7 28 Dec 2026 \u00b7 HTML first",
                "colour_note": "Colours: black text is stated or agreed. Blue text is Suggested by the project team \u2014 the client to confirm.",
                "epic_id": "EPIC-%s-%02d" % (self.mod, self.n), "module": "%s Administration" % self.mod, "revision": REV,
                "phases": "Phase 1 (API, built and tested first): %s. Phase 2 (screens, built after the customer journey): %s." % (", ".join(s["id"][-3:] for s in be), ", ".join(s["id"][-3:] for s in fe))}
        sizing = {"mode": "no-estimate", "baseline": "placeholder rate: no estimation workbook exists yet (S07 deferred); replace when it does",
                  "screens": screens_count, "fe_hours_per_screen": 12, "be_hours_per_screen": 14, "points": {"Low": 1, "Medium": 2, "High": 3},
                  "reference": [["Placeholder (no workbook yet)", "12", "14", "%d h" % (screens_count * 26)]],
                  "observation": "{blue}The hours are a placeholder, not an estimate: no estimation workbook exists yet. Only the story points are meaningful now; when the estimate arrives, change the mode to workbook and re-render. Back-end stories are built first (phase 1); screen stories follow in phase 2. " + observation_extra}
        out = {"meta": meta, "sizing": sizing, "contract_note": CN_COMMON + cn, "screens": screens, "contracts": contracts, "stories": stories}
        p = ROOT / self.mod / "stories" / self.folder
        p.mkdir(parents=True, exist_ok=True)
        json.dump(out, open(p / "stories.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
        print("written", len(json.dumps(out)), "stories", len(stories), "contracts", len(contracts))

# platform controls of EPIC-PLT-01 (words of the epic, section 9c / criteria AC-SEC-PLT-nn)
ROLEG = "Role guard and tenant filter (EPIC-PLT-01) [INTERNAL-CONFIRMED] \u2014 uses them as they are; this story tests only its own rules"
VAL = "Validation pipes and standard error body (EPIC-PLT-01) [INTERNAL-CONFIRMED] \u2014 uses them as they are; this story tests only its own fields"
RATE = "Rate limits (EPIC-PLT-01) [INTERNAL-CONFIRMED] \u2014 uses the shared limiter with the limits of this story"
AUD = "Audit log (EPIC-PLT-01) [INTERNAL-CONFIRMED] \u2014 uses the audit writer; no secret or full e-mail address is written"
IDEMP = "Idempotency (EPIC-PLT-01) [INTERNAL-CONFIRMED] \u2014 uses the shared Idempotency-Key handling"
SESS = "Session service and shared session-end function (EPIC-PLT-01) [INTERNAL-CONFIRMED] \u2014 uses them as they are"
ENC = "Output encoding and security header set (EPIC-PLT-01) [INTERNAL-CONFIRMED] \u2014 uses them; text is shown as text"
TXN = "Transaction and rollback rules (EPIC-PLT-01) [INTERNAL-CONFIRMED] \u2014 uses them: all writes of the action are undone together"
