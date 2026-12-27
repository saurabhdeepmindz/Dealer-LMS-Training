# Shared helpers for the back-end-only story sets of the later-phase epics (RWD-01, DLR-01): no screens, every story Backend or Integration
import json, re, pathlib

MODS = pathlib.Path("D:/Saurabh Verma/COE/Dealer-LMS-Training/docs/modules")
IDEM = ["Idempotency-Key (header)", "string 16 to 64", "yes", "A new random value for each action; a repeat returns the first result with no second effect"]
COMMON = [["400 BAD_REQUEST", "The request cannot be read"], ["401 UNAUTHORIZED", "No valid session"], ["403 FORBIDDEN", "Signed in but not allowed (role, dealer scope, tenant or suspended tenant); a security-log entry is written"],
          ["422 VALIDATION_FAILED", "A field is wrong; `error.fields` names each one and nothing is saved"], ["429 RATE_LIMITED", "A limit was passed; try later"]]
# words of the platform controls (EPIC-PLT-01), as the epics' section 9c uses them
GUARD = "Role guard (EPIC-PLT-01) [INTERNAL-CONFIRMED] \u2014 uses it with the roles named in this story; the route needs the permission and the tenant of the signed-in session"
TENF = "Tenant filter (EPIC-PLT-01) [INTERNAL-CONFIRMED] \u2014 uses it so that every read and write stays inside the signed-in tenant"
DEALF = "Dealer filter (EPIC-PLT-01) [INTERNAL-CONFIRMED] \u2014 uses it in the data layer so that a dealer user reads and changes only the own dealer's rows"
VAL = "Validation pipes and standard error body (EPIC-PLT-01) [INTERNAL-CONFIRMED] \u2014 uses them as they are; this story tests only its own fields"
IDEMP = "Idempotency keys (EPIC-PLT-01) [INTERNAL-CONFIRMED] \u2014 uses them; a repeat returns the first result with no second effect"
AUD = "Audit log (EPIC-PLT-01) [INTERNAL-CONFIRMED] \u2014 uses it for the entry of who, tenant, dealer, action, object, result and time"
MASK = "Log masking (EPIC-PLT-01) [INTERNAL-CONFIRMED] \u2014 uses it so that no phone number, loyalty identifier or full coupon code reaches a log line"
TXN = "Transaction helper (EPIC-PLT-01) [INTERNAL-CONFIRMED] \u2014 uses it so that the writes of one action are kept together or not at all"
STAT = "Status-transition guard (EPIC-PLT-01) [INTERNAL-CONFIRMED] \u2014 uses it so that only the allowed state steps are accepted"
RATE = "Rate limits (EPIC-PLT-01) [INTERNAL-CONFIRMED] \u2014 uses the shared limiter with the limits of this story"
SIGN = "Signing function (EPIC-PLT-01, the one the certificate uses) [INTERNAL-CONFIRMED] \u2014 uses it to sign and to check a coupon code"
OUTCALL = "Outside-call timeout, retry rule and breaker (EPIC-PLT-01) [INTERNAL-CONFIRMED] \u2014 uses them for every call to an outside service"
SECRETS = "Secrets store (EPIC-PLT-01) [INTERNAL-CONFIRMED] \u2014 uses it; keys are read per tenant and never held in the code, responses or logs"
JOBS = "Repeatable job rules (EPIC-PLT-01) [INTERNAL-CONFIRMED] \u2014 uses them: a stored key, a run that can be repeated, a failed run that can be resumed"
EXPORT = "Export and file-address rules (EPIC-PLT-01) [INTERNAL-CONFIRMED] \u2014 uses them: text-safe cells, a short-lived file address that works only for the requester"
PHASE = "Phase: later phase (not needed from the start); this story is built when the later-phase scope is released."


def load_epic(mod, folder):
    e = json.load(open(MODS / mod / "epics" / folder / "epic.json", encoding="utf-8"))
    ow = {}
    for b in e["blocks"]:
        if b["t"] == "table" and b["headers"][:3] == ["ID", "Given / When / Then", "OWASP"]:
            for r in b["rows"]:
                ow[r[0]] = [x.strip() for x in r[2].split(",")]
    return e, ow


def C(id, method, path, purpose, owner, req, resp, errs, notes=None):
    d = {"id": id, "method": method, "path": path, "purpose": purpose, "owner": owner, "request": req, "response": resp, "errors": errs, "internal": True}
    d["notes"] = "[TBD-Future] The contract file has no such operation yet (open point P-1 of the epic); this is the assumed interface. " + (notes or "")
    return d


def make_story(short, OW):
    def story(no, name, typ, size, frd, goal, actor, trigger, flow, alt, states, entities, rules, integ, acs, cls, vals, errors, algo,
              owns=None, uses=None, tbd=None, platform=False, test_pack=False, sec_none=None, basis="Mixed", **kw):
        sid = "US-%s-%03d" % (short, no)
        ac, ow = [], {}
        for i, a in enumerate(acs, 1):
            crit, text = a[0], a[1]
            blue = len(a) > 2 and a[2]
            ac.append([("{blue}" if blue else "") + "AC-US-%s-%03d-%02d" % (short, no, i), crit, ("{blue}" if blue else "") + text])
            if crit.startswith("AC-SEC-"):
                ow[crit] = OW[crit]
        s = {"id": sid, "name": name, "type": typ, "status": "CONFIRMED-PARTIAL" if tbd else "CONFIRMED", "basis": basis, "size": size, "frd": frd,
             "workflow": "none", "wf_steps": "none", "screens": [], "phase": "Later phase", "goal": goal, "actor": actor, "trigger": trigger, "flow": flow,
             "alt": alt, "states": states, "entities": entities, "rules": [PHASE] + rules, "integ": integ, "ac": ac, "cls": cls,
             "vals": vals, "errors": errors, "algo": algo}
        if owns: s["owns"] = owns
        if uses: s["uses"] = uses
        if tbd: s["tbd"] = tbd
        if platform: s["platform"] = True
        if test_pack:
            s["test_pack"] = True
            del s["size"]; s["size"] = None
        if ow: s["owasp"] = ow
        if sec_none: s["sec_none"] = sec_none
        s.update(kw)
        if test_pack:
            s.pop("size", None)
        return s
    return story
