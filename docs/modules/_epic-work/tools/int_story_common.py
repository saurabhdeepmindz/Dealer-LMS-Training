# Shared helpers for the story builders of EPIC-INT-01 and EPIC-INT-02 (no screens: Backend and Integration stories only)
import json, re, pathlib

ROOT = pathlib.Path("D:/Saurabh Verma/COE/Dealer-LMS-Training/docs/modules/INT")
IDEM = ["Idempotency-Key (header)", "string 16 to 64", "yes", "A new random value for each action; a repeat returns the first result with no second effect"]
COMMON = [["400 BAD_REQUEST", "The request cannot be read"], ["401 UNAUTHORIZED", "No valid session"], ["403 FORBIDDEN", "Signed in but not allowed (role or tenant)"],
          ["422 VALIDATION_FAILED", "A field is wrong; `error.fields` names each one and nothing is saved"], ["429 RATE_LIMITED", "A limit was passed; try later"]]
# words of the platform controls (EPIC-PLT-01) as the INT epics' section 9c uses them
GUARD = "Role guard and session check (EPIC-PLT-01) [INTERNAL-CONFIRMED] \u2014 uses them; the route needs the permission of the Tenant Administrator"
TENF = "Tenant isolation (EPIC-PLT-01) [INTERNAL-CONFIRMED] \u2014 uses it so that every read and write stays inside the signed-in tenant"
VAL = "Validation and standard error body (EPIC-PLT-01) [INTERNAL-CONFIRMED] \u2014 uses them as they are; this story tests only its own fields"
RATE = "Rate limits (EPIC-PLT-01) [INTERNAL-CONFIRMED] \u2014 uses the shared limiter with the limits of this story"
AUD = "Audit log (EPIC-PLT-01) [INTERNAL-CONFIRMED] \u2014 uses it for the entry of who, what, when and result"
IDEMP = "Idempotency keys (EPIC-PLT-01) [INTERNAL-CONFIRMED] \u2014 uses them; a repeat returns the first result with no second effect"
MASK = "Log masking (EPIC-PLT-01) [INTERNAL-CONFIRMED] \u2014 uses it so that no key, secret or personal value reaches a log line"
SECRETS = "Secret handling and secrets store (EPIC-PLT-01) [INTERNAL-CONFIRMED] \u2014 uses them; secrets are never held in the repository, images or logs"
OUTCALL = "Outside-call controls: timeout, retry rule and breaker (EPIC-PLT-01) [INTERNAL-CONFIRMED] \u2014 uses them for every call to an outside service"
OUTADDR = "Outside-address check (EPIC-PLT-01) [INTERNAL-CONFIRMED] \u2014 uses it; only secure public addresses are called"
QUEUE = "Queue service and background worker (EPIC-PLT-02) [INTERNAL-CONFIRMED] \u2014 uses them with retry and dead letter"
FILEC = "File checks (EPIC-PLT-01) [INTERNAL-CONFIRMED] \u2014 uses them for type by content, size and name"
TXN = "Transaction rollback (EPIC-PLT-01) [INTERNAL-CONFIRMED] \u2014 uses it so that the writes of one action are kept together or not at all"
NOSTORE = "Response headers (EPIC-PLT-01) [INTERNAL-CONFIRMED] \u2014 uses the no-store setting for anything secret"

def load_epic(folder):
    e = json.load(open(ROOT / "epics" / folder / "epic.json", encoding="utf-8"))
    ow, txt = {}, {}
    for b in e["blocks"]:
        if b["t"] != "table" or "Sub-task" in b["headers"]:
            continue
        for r in b["rows"]:
            if re.fullmatch(r"AC-[A-Z0-9]+(?:-[A-Z0-9]+)*-\d{2}", r[0]):
                txt[r[0]] = r[1]
        if b["headers"][:3] == ["ID", "Given / When / Then", "OWASP"]:
            for r in b["rows"]:
                ow[r[0]] = [x.strip() for x in r[2].split(",")]
    return e, ow, txt

def plain(t):
    t = t.replace("Hero's WhatsApp channel", "the tenant's WhatsApp channel").replace("the Hero GoodLife loyalty system", "the tenant's loyalty system")
    blue = "{blue}" in t
    t = t.replace("{blue}", "").replace("{/blue}", "")
    return ("{blue}" if blue else "") + t

def make_story_fn(prefix, OW, TXT):
    def story(no, name, typ, status, basis, size, frd, goal, actor, trigger, flow, alt, states, entities, rules, integ, acs, cls, **kw):
        """acs: list of epic criterion ids (text taken from the epic) or (id, text) to override"""
        ac, ow = [], {}
        for i, a in enumerate(acs, 1):
            crit, text = (a, None) if isinstance(a, str) else a
            text = plain(text if text else TXT[crit])
            blue = text.startswith("{blue}")
            body = text[6:] if blue else text
            ac.append([("{blue}" if blue else "") + "AC-US-%s-%03d-%02d" % (prefix, no, i), crit, ("{blue}" if blue else "") + body])
            if crit.startswith("AC-SEC-"):
                ow[crit] = OW[crit]
        s = {"id": "US-%s-%03d" % (prefix, no), "name": name, "type": typ, "status": status, "basis": basis, "size": size, "frd": frd,
             "workflow": "none (no workflow drawn for this epic; IA views V05 to V07)", "wf_steps": "none", "screens": [],
             "goal": goal, "actor": actor, "trigger": trigger, "flow": flow, "alt": alt, "states": states, "entities": entities,
             "rules": rules, "integ": integ, "ac": ac, "cls": cls}
        if ow:
            s["owasp"] = ow
        s.update(kw)
        return s
    return story

def C(id, method, path, purpose, owner, req, resp, errs, notes=None):
    d = {"id": id, "method": method, "path": path, "purpose": purpose, "owner": owner, "request": req, "response": resp, "errors": errs, "internal": True}
    if notes:
        d["notes"] = notes
    return d

def _fix(x):
    if isinstance(x, str):
        lead = x.startswith("{blue}")
        y = x.replace("{blue}", "").replace("{/blue}", "")
        return ("{blue}" if lead else "") + y
    if isinstance(x, list):
        return [_fix(i) for i in x]
    if isinstance(x, dict):
        return {k: _fix(v) for k, v in x.items()}
    return x

def finish(folder_name, meta, sizing, cn, contracts, stories, mod_epics):
    OUT = {"meta": meta, "sizing": sizing, "contract_note": cn, "screens": {}, "contracts": contracts, "stories": sorted(stories, key=lambda s: s["id"])}
    OUT = _fix(OUT)
    p = ROOT / "stories" / folder_name
    p.mkdir(parents=True, exist_ok=True)
    json.dump(OUT, open(p / "stories.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print("written", len(json.dumps(OUT)), "bytes,", len(stories), "stories")
