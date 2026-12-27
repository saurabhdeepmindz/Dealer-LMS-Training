# Shared helpers for the story builders of EPIC-CUS-05, -06 and -07 (same shape as build_stories_cus01.py)
import json, re, pathlib, shutil

ROOT = pathlib.Path("D:/Saurabh Verma/COE/Dealer-LMS-Training/docs/modules/CUS")
IDEM = ["Idempotency-Key (header)", "string 16 to 64", "yes", "A new random value for each action; a repeat returns the first result with no second effect"]
COMMON = [["400 BAD_REQUEST", "The request cannot be read"], ["401 UNAUTHORIZED", "No valid session"], ["403 FORBIDDEN", "Signed in but not allowed (role, tenant or suspended tenant)"],
          ["422 VALIDATION_FAILED", "A field is wrong; `error.fields` names each one and nothing is saved"], ["429 RATE_LIMITED", "A limit was passed; try later"]]

# words of the platform controls (EPIC-PLT-01), as the epics' section 9c uses them
PUB = "Public-route list and route guards (EPIC-PLT-01) [INTERNAL-CONFIRMED] \u2014 uses them; no customer route opens without a valid session unless it is on the written public list"
GUARD = "Route guards and session check (EPIC-PLT-01) [INTERNAL-CONFIRMED] \u2014 uses them; the route needs the permission of the Customer role"
VAL = "Validation pipes and standard error body (EPIC-PLT-01) [INTERNAL-CONFIRMED] \u2014 uses them as they are; this story tests only its own fields"
RATE = "Rate limits (EPIC-PLT-01) [INTERNAL-CONFIRMED] \u2014 uses the shared limiter with the limits of this story"
AUD = "Audit log (EPIC-PLT-01) [INTERNAL-CONFIRMED] \u2014 uses it for the entry of who, what, when and result"
TENF = "Tenant filter (EPIC-PLT-01) [INTERNAL-CONFIRMED] \u2014 uses it so that every read and write stays inside the signed-in customer's tenant and own records"
IDEMP = "Idempotency keys (EPIC-PLT-01) [INTERNAL-CONFIRMED] \u2014 uses them; a repeat returns the first result with no second effect"
MASK = "Log masking (EPIC-PLT-01) [INTERNAL-CONFIRMED] \u2014 uses it so that no name, mobile number or answer key reaches a log line"
TXN = "Transaction helper (EPIC-PLT-01) [INTERNAL-CONFIRMED] \u2014 uses it so that the writes of one action are kept together or not at all"
OUTCALL = "Outside-call timeout, retry rule and breaker (EPIC-PLT-01) [INTERNAL-CONFIRMED] \u2014 uses them for every call to an outside service"
SECRETS = "Secrets store (EPIC-PLT-01) [INTERNAL-CONFIRMED] \u2014 uses it; keys are read per tenant and never held in the repository, images or logs"
OUTENC = "Output encoding and security header set (EPIC-PLT-01) [INTERNAL-CONFIRMED] \u2014 uses them as they are"
NOSTORE = "Response headers (EPIC-PLT-01) [INTERNAL-CONFIRMED] \u2014 uses the no-store setting for personal data"
STAT = "Status-transition guard (EPIC-PLT-01) [INTERNAL-CONFIRMED] \u2014 uses it so that only the allowed status steps are accepted"
TEN = "Tenant settings (FR-004) [INTERNAL-CONFIRMED] \u2014 reads the values of the tenant (the settings screens are phase 2)"
SESSION = "Customer session (US-CUS01-005, EPIC-CUS-01) [INTERNAL-CONFIRMED] \u2014 the signed-in session comes from the code sign-in (API-AUTH-03, owned by US-CUS01-005)"


def load_epic(folder):
    e = json.load(open(ROOT / "epics" / folder / "epic.json", encoding="utf-8"))
    ow = {}
    for b in e["blocks"]:
        if b["t"] == "table" and b["headers"][:3] == ["ID", "Given / When / Then", "OWASP"]:
            for r in b["rows"]:
                ow[r[0]] = [x.strip() for x in r[2].split(",")]
    return e, ow


def screens_from_epic(e, hf_names=None):
    """one entry per picture in the epic: key CUS-nn for the main state, CUS-nn-<state> for the others"""
    out = {}
    for b in e["blocks"]:
        if b["t"] != "img":
            continue
        fn = b["file"].split("/")[-1]
        m = re.match(r"cus-(\d+)-(.+)\.png", fn)
        nn, st = m.group(1), m.group(2)
        key = "CUS-" + nn if st == "main" else "CUS-%s-%s" % (nn, st)
        out[key] = {"name": b["caption"].replace(" - ", ", ", 1).replace("Main view", "main view"), "image": "images/" + fn, "link": b["link"]}
    return out


def C(id, method, path, purpose, owner, req, resp, errs, notes=None, internal=False):
    d = {"id": id, "method": method, "path": path, "purpose": purpose, "owner": owner, "request": req, "response": resp, "errors": errs}
    if notes:
        d["notes"] = notes
    if internal:
        d["internal"] = True
    return d


def make_story(short, OW):
    def story(no, name, typ, status, basis, size, frd, wf, steps, screens, goal, actor, trigger, flow, alt, states, entities, rules, integ, acs, cls, **kw):
        sid = "US-%s-%03d" % (short, no)
        ac, ow = [], {}
        for i, a in enumerate(acs, 1):
            crit, text = a[0], a[1]
            blue = len(a) > 2 and a[2]
            ac.append([("{blue}" if blue else "") + "AC-US-%s-%03d-%02d" % (short, no, i), crit, ("{blue}" if blue else "") + text])
            if crit.startswith("AC-SEC-"):
                ow[crit] = OW[crit]
        s = {"id": sid, "name": name, "type": typ, "status": status, "basis": basis, "size": size, "frd": frd, "workflow": wf, "wf_steps": steps,
             "screens": screens, "goal": goal, "actor": actor, "trigger": trigger, "flow": flow, "alt": alt, "states": states, "entities": entities,
             "rules": rules, "integ": integ, "ac": ac, "cls": cls}
        if ow:
            s["owasp"] = ow
        s.update(kw)
        return s
    return story


def write(folder, epic_folder_name, META, SIZING, CN, SCREENS, CONTRACTS, STORIES):
    STORIES.sort(key=lambda s: s["id"])
    out = {"meta": META, "sizing": SIZING, "contract_note": CN, "screens": SCREENS, "contracts": CONTRACTS, "stories": STORIES}
    p = ROOT / "stories" / folder
    p.mkdir(parents=True, exist_ok=True)
    json.dump(out, open(p / "stories.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    img = ROOT / "epics" / folder / "images"
    if img.exists():
        shutil.copytree(img, p / "images", dirs_exist_ok=True)
    print("written", len(json.dumps(out)), "bytes;", len(STORIES), "stories")
