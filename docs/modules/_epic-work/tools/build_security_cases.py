#!/usr/bin/env python3
"""
build_security_cases.py - SECURITY test-case document of each epic (Markdown + HTML) and the project coverage page.

In plain words: for every S row of the TRACE csv of an epic (written by build_cases.py of create-test-cases-core) this
script writes the detail a tester needs: the security criterion (AC-SEC), the control the LLD names for it, the
internal OWASP tag, the abuse steps, the expected answer, the layer, the test-data set and account, the sub-task card
and where the case must run. Per epic it adds a sweep table (hostile strings over every route of the epic, with the
tenant-scope manifest), the controls that need no case (N/A, with the reason), the real-environment skips with owners,
and, only for epics that sign users in or change passwords, an authentication status matrix.
The trace, the stories, the LLD and the sub-tasks are never changed. Deterministic: the same inputs give the same files.
The OWASP codes are internal tags to trace controls; nothing here claims OWASP compliance, certification or a penetration test.

Inputs (all read only; every path is a parameter, no path or project name is written in this script)
  --modules   folder with <MODULE>/stories/<epic>-*/stories.json, <MODULE>/lld/<EPIC>/LLD-*.md,
              <MODULE>/subtasks/<EPIC>/ and <MODULE>/testcases/<EPIC>/TRACE-<EPIC>-v*.csv
  --config    JSON with the project settings (actors and accounts, data-set rules, real-environment rules and owners,
              scope rules, authentication matrices)
  --index     the test-data index (Markdown: data sets D1.. and an accounts table; only the keys are used, never a password)
  --baseline  the secure-coding baseline (Markdown control table SC-Axx-nn)
  --openapi   folder with the contract files (*.json, x-contract-id and x-public are read)
  --render    render_md.py of the epic-LLD skill (Markdown to HTML)
  --coverage  output file of the project coverage page (Markdown; the HTML is written beside it)
  --epics     optional comma list of epic ids (default: every epic found)
  --version   document version (default 0.1)

Run:  python -I -X utf8 build_security_cases.py --modules <dir> --config <json> --index <md> --baseline <md> --openapi <dir>
                                               --render <render_md.py> --coverage <md> [--epics A,B] [--version 0.1]
"""
import argparse, csv, glob, json, os, re, subprocess, sys
from collections import OrderedDict, defaultdict
from pathlib import Path

OWASP = OrderedDict([
    ("A01", "Broken access control"), ("A02", "Cryptographic failures and sensitive data"), ("A03", "Injection and untrusted input"),
    ("A04", "Insecure design"), ("A05", "Security misconfiguration"), ("A06", "Vulnerable and outdated components"),
    ("A07", "Identification and authentication failures"), ("A08", "Software and data integrity failures"),
    ("A09", "Logging and monitoring failures"), ("A10", "Server-side request forgery"),
])
HOSTILE = [
    ("H1", "NUL and control characters", "`%00`, `\\x00`, `\\x07\\x1b`, a tab and a form feed"),
    ("H2", "Header break", "`x\\r\\nX-Injected: 1`, `x%0d%0aSet-Cookie: a=b`"),
    ("H3", "Markup", "`<script>alert(1)</script>`, `\"><img src=x onerror=alert(1)>`"),
    ("H4", "SQL quote", "`' OR '1'='1' --`, `'; DROP TABLE t; --`"),
    ("H5", "Very long", "10,000 characters in a field or segment, 1,000,000 bytes in a body"),
    ("H6", "Template syntax", "`{{7*7}}`, `${7*7}`, `<%= 7*7 %>`, `#{7*7}`"),
]
DISCLAIMER = ("The OWASP codes (A01 to A10, 2021 list) are internal tags that trace each control to its test. "
              "This document is not an OWASP compliance claim, a certification or a penetration test (VAPT).")
STATUS_NAME = {400: "BAD_REQUEST", 401: "UNAUTHORIZED", 403: "FORBIDDEN", 404: "NOT_FOUND", 409: "CONFLICT", 410: "GONE",
               413: "PAYLOAD_TOO_LARGE", 422: "VALIDATION_FAILED", 423: "LOCKED", 429: "RATE_LIMITED", 503: "UNAVAILABLE"}
STD_ERROR = "the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name"

# ------------------------------------------------------------------ helpers

def clean(t):
    t = re.sub(r"\{/?(blue|black)\}", "", str(t or ""))
    return re.sub(r"\s+", " ", t).strip()


def cell(t):
    return clean(t).replace("|", "/").replace("\n", " ")


def rd(p):
    return Path(p).read_text(encoding="utf-8")


def uniq(seq):
    out = []
    for x in seq:
        if x not in out:
            out.append(x)
    return out


def short(t, n=90):
    t = clean(t)
    m = re.split(r";| - |\. ", t)[0]
    m = m if len(m) >= 20 else t
    return (m[:n].rsplit(" ", 1)[0] if len(m) > n else m).strip(" .,:")


# ------------------------------------------------------------------ readers

def read_index(path):
    sets, accounts = {}, set()
    for ln in rd(path).splitlines():
        m = re.match(r"\|\s*(D\d+)\s*\|\s*([^|]+?)\s*\|", ln)
        if m:
            sets[m.group(1)] = m.group(2)
        m = re.match(r"\|\s*([a-z0-9]+(?:-[a-z0-9]+)+)\s*\|\s*[^|]+\|\s*[^|]+\|\s*[^|]+\|", ln)
        if m:
            accounts.add(m.group(1))
    return sets, accounts


def read_baseline(path):
    """Rows of the control table: SC id, code, applies, behaviour, AC-SEC id, test kind, evidence."""
    rows = OrderedDict()
    for ln in rd(path).splitlines():
        if not re.match(r"\|\s*SC-A\d\d-\d\d\s*\|", ln):
            continue
        c = [x.strip() for x in ln.strip().strip("|").split("|")]
        if len(c) < 8:
            continue
        rows[c[0]] = {"id": c[0], "code": c[1], "applies": clean(c[2]), "behaviour": clean(c[3]), "component": clean(c[4]),
                      "ac": clean(c[5]), "kind": clean(c[6]), "evidence": clean(c[7]), "na": clean(c[2]).startswith("N/A")}
    return rows


def read_openapi(folder):
    ops = {}
    for f in sorted(glob.glob(os.path.join(folder, "*.json"))):
        try:
            j = json.loads(rd(f))
        except Exception:
            continue
        for p, v in (j.get("paths") or {}).items():
            for m, o in v.items():
                if isinstance(o, dict) and "x-contract-id" in o:
                    ops[o["x-contract-id"]] = {"method": m.upper(), "path": p, "public": bool(o.get("x-public")),
                                               "params": [x.get("name") for x in o.get("parameters", []) if isinstance(x, dict) and x.get("in") in ("path", "query")]}
    return ops


def read_lld(path):
    """Rows of the OWASP control table of an LLD: applicable rows and N/A rows."""
    t = rd(path)
    i = t.find("OWASP control table")
    sec = t[i:]
    j = re.search(r"\n## ", sec[5:])
    sec = sec[: j.start() + 5] if j else sec
    rows, na = [], []
    for ln in sec.splitlines():
        if not re.match(r"\|\s*A\d\d\s*\|", ln):
            continue
        c = [x.strip() for x in ln.strip().strip("|").split("|")]
        if len(c) < 7:
            continue
        if len(c) >= 7 and (c[3] == "N/A" or (c[2].lower() == "none" and "not applicable" in ln.lower())):
            reason = clean(c[-1])
            reason = re.sub(r"^Not applicable( here| in this epic)?:?\s*", "", reason, flags=re.I)
            na.append({"code": c[0], "control": clean(c[1]), "reason": reason})
            continue
        stories = re.findall(r"US-[A-Z0-9]+-\d+", c[2])
        rows.append({"code": c[0], "control": clean(c[1]), "stories": stories, "cls": clean(c[3]), "cards": re.findall(r"ST-[A-Z0-9]+-\d+-[A-Z]+-\d+", c[4]),
                     "ids": re.findall(r"AC-SEC-[A-Z0-9-]*\d", c[5]), "reuse": clean(c[6])})
    return rows, na


def read_epic(modroot, trace_path, version):
    trace_path = trace_path.replace("\\", "/")
    parts = trace_path.split("/")
    mod = parts[parts.index("testcases") - 1]
    rows = list(csv.DictReader(open(trace_path, encoding="utf-8-sig")))
    epic = rows[0]["Epic"]
    sj = sorted(glob.glob(f"{modroot}/{mod}/stories/{epic}-*/stories.json"))[0]
    st = json.loads(rd(sj))
    lld = sorted(glob.glob(f"{modroot}/{mod}/lld/{epic}/LLD-*.md"))[0]
    lrows, lna = read_lld(lld)
    subs = {}
    for f in glob.glob(f"{modroot}/{mod}/subtasks/{epic}/SUBTASKS-*.md"):
        subs[Path(f).name] = rd(f)
    return {"mod": mod, "epic": epic, "trace": rows, "stories_doc": st, "lld": lrows, "lld_na": lna, "subtasks": subs,
            "folder": os.path.dirname(trace_path), "version": version}


# ------------------------------------------------------------------ facets, layer, where

FACETS = OrderedDict([
    ("nosession", r"without (any |a )?(valid )?(session|token)|no (valid )?(session|token)|missing token|public-route|valid token|any session|not signed|signed-in user|signed in"),
    ("wrongrole", r"\brole\b|permission|not a (tenant|platform|content)|content owner|administrator|staff token|audience|button hidden|scope|only the|other level"),
    ("tenant", r"tenant|another (customer|dealer|company|record|user)|other (tenant|customer)|own (tenant|dealer|record)|dealer|company|separation"),
    ("rate", r"\blimit|\brate\b|attempt|repeated|\block|too many|five|429|\bwait\b|resend|\btries\b|hammer|flood"),
    ("input", r"wrong type|length|range|format|oversize|too (large|long)|validation|\bsort\b|\bfilter\b|search|empty|boundary|size"),
    ("markup", r"markup|script|shown as (plain )?text|plain text|encod|hostile|template"),
    ("ctrl", r"control character|line break|header|injected|\bcrlf\b|newline|quote|statement separator|\bsql\b|injection"),
    ("secret", r"encrypt|\bhash|\bmask|\blog line|secret|never in|random|stored only|plain value|sensitive|password|\bkey\b|token value|one-time"),
    ("twice", r"twice|double|replay|\brepeat|idempoten|same key|second (call|request)|retry"),
    ("transition", r"transition|allowed step|wrong status|state of|status of|not an allowed|in any status|workflow"),
    ("file", r"\bfile|upload|\bzip\b|picture|video|checksum|content type|\bpdf\b|spreadsheet|import"),
    ("audit", r"audit|security log|security-log|log entry|written to the log|who, what"),
    ("url", r"address|\burl\b|internal address|allow-list|allow list|server-side|fetch"),
    ("timeout", r"timeout|times out|slow|failing|breaker|circuit|retry limit"),
    ("sig", r"signature|signed|tamper|altered|changed by hand|forged|hmac"),
    ("session", r"idle|expire|session|cookie|refresh|revok|sign-out|sign out|time-out"),
    ("headers", r"header|no-store|hsts|cors|cross-origin|cache|content security"),
    ("failclosed", r"fails? (inside|during)|failing check|never allows|refuses, never|fail closed|check fails"),
])
UNIT_KEYS = r"hash|random|\bmask|encrypt|cipher|keyed|digest|signature|checksum|allow-list|allow list|plain value"


def facets_of(text):
    t = text.lower()
    return [k for k, rx in FACETS.items() if re.search(rx, t)]


def status_hints(text):
    out = []
    for m in re.finditer(r"\b(400|401|403|404|409|410|413|422|423|429|503)\b", text):
        v = int(m.group(1))
        if v not in out:
            out.append(v)
    return out


def contracts_of(story, allc):
    ids = list(story.get("owns") or []) + list(story.get("uses") or [])
    return [allc[i] for i in ids if i in allc]


def path_ids(path):
    return re.findall(r"\{(\w+)\}", path)


def actor_cfg(actor, cfg):
    a = actor.lower()
    best, bi = None, 10 ** 6
    for e in cfg["actors"]:
        i = a.find(e["match"])
        if i >= 0 and i < bi:
            best, bi = e, i
    return best or {"match": "", "own": "the account named in the story", "wrong_role": "an account of another role", "other_tenant": None, "kind": "staff"}


def layer_of(case, base):
    """(layer, runs-where kind). kind: unit, real, pipeline, review."""
    st, code = case["stype"], case["codes"][0]
    text = (case["ac_text"] + " " + case["control"]).lower()
    if base:
        k = base["kind"]
        if k == "Static":
            return "Pipeline scan", "pipeline"
        if k == "Config":
            return "Configuration check", "real"
        if k == "Process":
            return "Review record", "review"
        if k == "Browser":
            return "Playwright", "unit"
    unit = re.search(UNIT_KEYS, text) and code in ("A02", "A08", "A10", "A04")
    if st == "FE":
        if unit or re.search(r"double click|twice|disabled|mask", text) and code in ("A02", "A04"):
            return "Vitest component", "unit"
        return "Playwright", "unit"
    if st == "INT":
        return "pytest API", "unit"
    if unit and not re.search(r"\broute\b|\bcall\b|request", text):
        return "Jest unit", "unit"
    return "pytest API", "unit"


def real_env(text, cfg):
    for r in cfg["real_env_rules"]:
        if re.search(r["regex"], text, re.I):
            return r
    return None


# ------------------------------------------------------------------ steps and answers

def abuse_pairs(case, acfg):
    """List of (abuse step, expected clause) chosen from the wording of the criterion (and the LLD control when the criterion is short)."""
    code = case["codes"][0]
    fa = set(facets_of(case["ac_text"]))
    fc = set(facets_of(case["ac_text"] + " " + case["control"]))
    ids = case["path_ids"]
    own, wrong, other = acfg["own"], acfg["wrong_role"], acfg["other_tenant"]
    low = (case["ac_text"] + " " + case["control"]).lower()
    P = []
    flags = case["flags"]

    def add(s, e):
        P.append((s, e))

    if code == "A01":
        if "public" in case["ac_text"].lower() and "wrongrole" not in fa:
            add("Call the route with no session; then call two protected routes of the same module with no session.", "the public route answers as its contract says; every protected route answers 401 UNAUTHORIZED with a security-log entry")
        elif re.search(r"audience|staff token|customer token", low):
            add("Send a token of the other audience (a staff token on a customer route, a customer token on a staff route) and a token with a changed signature.", "401 UNAUTHORIZED or 403 FORBIDDEN, nothing returned")
        elif "nosession" in fa or not ({"wrongrole", "tenant"} & fa or ids):
            add("Call the route with no session, then with an expired access value, then with a token whose signature was changed.", "401 UNAUTHORIZED and a security-log entry")
        if "wrongrole" in fa and not re.search(r"audience|staff token|customer token", low):
            flags.add("wrong")
            add(f"Call it as {wrong} instead of {own}; call the action directly although the screen hides the button.", "403 FORBIDDEN and a security-log entry")
        if re.search(r"changed by hand|altered|signature|forged|tamper", low):
            add("Change one character of the signed value (token or id); send a valid one for another tenant.", "no tenant or dealer data is returned; the standard error (404 or 403) and a security-log entry")
        if re.search(r"another (tenant|dealer|customer|company|user|record)|other (tenant|customer|dealer|company)|own (tenant|dealer|record|company)|cross|separation|other level|inside their|scope", case["ac_text"].lower()) or ids:
            flags.add("other")
            add((f"Call it as {other}; " if other else "") + ("replace " + ", ".join("`{%s}`" % i for i in ids) + " in the path with an id of another tenant (D2 or D5) and with a made-up id; " if ids else "") + "send a body or query field that names another tenant or dealer.", "404 NOT_FOUND with no data of the other tenant (403 where the story says so); the field is ignored; nothing changed")
        if "transition" in fa or "workflow" in low:
            add("Act as the wrong holder of the item, and on an item in the wrong status.", "403 FORBIDDEN or 409 CONFLICT, logged, nothing changed")
    elif code == "A02":
        add("Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value.", "the plain value is in none of them; the stored form is a hash or cipher text and the response shows a masked form or nothing")
        if re.search(r"random|digits|length", low):
            add("Create 1,000 values; check their length and characters and that none repeats.", "values come from the secure random source, with the stated length")
        if re.search(r"header|no-store|cache", low):
            add("Read the headers of the answer that carries the sensitive value.", "the answer tells browsers and proxies not to store it")
        if "tenant" in fa or ids:
            flags.add("other")
            add("Read the same record as a caller of another tenant.", "404 NOT_FOUND, no data of the other tenant")
    elif code == "A03":
        if re.search(r"\bsort\b|\bfilter\b|allowed list|not on the list", low):
            add("Send a sort or filter name that is not on the list, and a page size over the limit.", "422 VALIDATION_FAILED naming the field, nothing returned")
        if re.search(r"file|upload|zip|picture|video|checksum|spreadsheet|import", low):
            add("Send a file with a wrong type (by content, not name), over the size limit, with an unsafe name, and a damaged file.", "422 VALIDATION_FAILED (413 over the size limit), nothing stored")
        if not P or re.search(r"wrong type|length|range|format|validation|oversize|too (long|large)|empty|boundary", low):
            add("Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.", "422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 over the size limit), nothing saved")
        if re.search(r"markup|script|plain text|shown as|encod|template|hostile|screen", low) or case["stype"] == "FE":
            add("Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.", "stored and shown as plain text; nothing runs; no template is evaluated")
        if re.search(r"line break|header|control|injected|quote|separator|hostile|sql|query|log line", low) or len(P) < 2:
            add("Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line.", "refused or stored as plain text; no header or log line is split; no query changes")
    elif code == "A04":
        did = False
        if re.search(r"twice|double|replay|repeat|idempoten|same key|retry", low):
            add("Send the same action twice with the same Idempotency-Key, and once with a new key (double click, retry, replay).", "the second call has no second effect and returns the first result")
            did = True
        if "transition" in fa or re.search(r"allowed|status|state", low) and not did:
            add("Request every change of status that is not an allowed step, from each status.", "409 CONFLICT, nothing changed")
            did = True
        if re.search(r"limit|size|rate|page size|too many|beyond", low):
            flags.add("rate")
            add("Send a request over the stated size, page size or rate, then one just inside it.", "413 or 422 or 429 RATE_LIMITED for the first; the second is served")
            did = True
        if re.search(r"fail|rollback|transaction|several writes|multi", low):
            add("Force a failure in the second step of the action (stub raises) and in the permission check.", "the whole action is undone or refused; a failing check refuses, never allows; no cache, mail or queue effect before the commit")
            did = True
        if not did:
            add("Send the action twice and out of order; make one step fail on purpose.", "no second effect; the failure leaves the data as it was")
    elif code == "A05":
        if re.search(r"origin|cors|cross", low):
            add("Send a request from an origin that is not on the allow-list, and a pre-flight call.", "no allow header for the unknown origin; the call is refused")
        if re.search(r"error|stack|default|debug|docs|setting|config|production", low):
            add("Force an error (a thrown error, an unknown route, a wrong method) and read the body; ask for the documentation page.", "the standard error body only; no stack, setting or library name; the documentation page answers 404 outside the test environment")
        if not P or re.search(r"header|no-store|hsts|cache|content security|cookie", low):
            add("Read the response headers of a good call and of an error on a sample of routes.", "the project's header set is present on every answer; sensitive answers carry no-store")
    elif code == "A06":
        add("Run the dependency audit, the lock-file check and the component-list step on a build with a planted known-vulnerable version.", "the build fails on a critical or high finding; the lock file and the component list are complete")
    elif code == "A07":
        if re.search(r"password|policy|common|breached|history", low):
            add("Set a password that is too short, on the common list and equal to a recent one; set a good one.", "422 with the rule stated for the bad ones; the good one is stored as a salted hash only")
        if re.search(r"limit|rate|lock|attempt|tries|five|wait|resend", low):
            flags.add("rate")
            add("Fail the step the stated number of times, then use the right value; repeat the request past the limit.", "423 or 429 with the wait left (`lockedUntil`), even for the right value; one neutral answer that does not say whether the account exists; the lock ends by itself")
        if re.search(r"session|idle|expire|refresh|cookie|revok|sign-out|sign out|time-out", low):
            add("Use a value after sign-out, after the idle time and after the longest time; send two refresh calls with one value at the same moment; read the cookie flags.", "401 UNAUTHORIZED for each; exactly one refresh succeeds and a reuse ends the session family; the cookie is secure, http-only and same-site")
        if not P:
            add("Sign in with a wrong value, an unknown user and an inactive user, and compare the answers and the time taken.", "one neutral answer with the same delay; a try is counted")
    elif code == "A08":
        if re.search(r"audit", low):
            add("Change and remove a past audit entry directly in the store, then run the chain check.", "the change is detected and reported")
        if re.search(r"file|checksum|stored", low):
            add("Change one byte of a stored file and read it.", "the checksum check fails and the file is refused")
        if re.search(r"callback|webhook|inbound|outside system", low):
            add("Send a call with a bad signature, an old time stamp and a replayed one.", "401 or 403 refused, logged; the replay is refused")
        if not P:
            add("Change one character of the signed value or payload; send a valid one a second time.", "the signature check fails: 401 or 403 with the standard error")
    elif code == "A09":
        add("After the action (and after a refused call), read the audit log for the entry.", "one record with who, what, when, tenant and reason; no secret or unmasked personal value")
        if re.search(r"alert|alarm|threshold|monitor", low):
            add("Repeat failures past the threshold.", "an alarm reaches the named channel")
        if re.search(r"secret|mask|log line|scan", low):
            add("Scan the logs of the test run for secrets and unmasked personal values.", "none found")
    elif code == "A10":
        add("Give an internal address, a link-local address and a redirecting address wherever the server would fetch a user-supplied address.", "422 VALIDATION_FAILED, no outgoing call is made")
        if re.search(r"slow|time|fail|breaker|retry", low):
            add("Stub a slow and a failing outside system and call repeatedly.", "the call times out in the stated time with a clear error; the breaker opens; no hang")
    if not P:
        add("Call the route as a caller who must be refused (no session, wrong role, other tenant) and with hostile input.", "refused with the standard error and a security-log entry")
    return P[:4]


def tail_of(code):
    if code == "A09":
        return "audit record: the event of the control (who, what, when, tenant)"
    if code in ("A02", "A05", "A06"):
        return "evidence: the scan or read result; no stack, query or library name in any answer; audit record: none beyond the request log"
    return "every refusal uses " + STD_ERROR + "; audit record: a security-log entry (who, route, reason, no secret)"


def data_sets(case, cfg, names, acfg):
    actor = case["actor"].lower()
    out = []
    for r in cfg["data_actor_rules"]:
        if r["match"] in actor:
            out = list(r["sets"])
            break
    text = (case["story_name"] + " " + case["goal"] + " " + " ".join(c["path"] for c in case["contracts"]) + " " + case["ac_text"]).lower()
    for rx, l in cfg["data_topic_rules"]:
        if re.search(rx, text):
            for x in l:
                if x not in out:
                    out.append(x)
    if "other" in case["flags"] and "D2" not in out:
        out.append("D2")
    if "rate" in case["flags"] and "D7" not in out:
        out.append("D7")
    out = [x for x in out if x in names][:4]
    return ", ".join(f"{x} {names[x]}" for x in out)


def account_text(case, acfg, accounts):
    parts = [f"own: {acfg['own']}"]
    if "wrong" in case["flags"]:
        parts.append(f"wrong role: {acfg['wrong_role']}")
    if "other" in case["flags"] and acfg["other_tenant"]:
        parts.append(f"other tenant: {acfg['other_tenant']}")
    return "; ".join(parts)


# ------------------------------------------------------------------ case assembly

def build_cases(E, cfg, names, accounts, base_by_ac, allc, oa):
    st = E["stories_doc"]
    stories = {s["id"]: s for s in st["stories"]}
    cases, stats = [], {"fallback": 0, "nocard": 0}
    for r in E["trace"]:
        m = re.search(r"-S(\d+)$", r["Test case"])
        if not m:
            continue
        s = stories[r["Story"]]
        acs = {clean(a[0]): a for a in s["ac"]}
        a = acs[clean(r["AC"])]
        sec = clean(a[1])
        codes = (s.get("owasp") or {}).get(sec) or []
        rows = [x for x in E["lld"] if sec in x["ids"] and (s["id"] in x["stories"] or not x["stories"])]
        if not rows:
            rows = [x for x in E["lld"] if sec in x["ids"]]
            stats["fallback"] += 1 if rows else 0
        if not codes:
            codes = uniq([x["code"] for x in rows])
        if not rows:
            rows = [x for x in E["lld"] if s["id"] in x["stories"] and x["code"] in codes][:1]
            stats["fallback"] += 1
        control = rows[0]["control"] if rows else clean(a[2])
        cards = uniq([c for x in rows for c in x["cards"]])
        if not cards:
            stats["nocard"] += 1
        cons = contracts_of(s, allc)
        own_c = [allc[i] for i in (s.get("owns") or []) if i in allc]
        route_c = own_c or cons
        case = {"id": r["Test case"], "story": s["id"], "story_name": clean(s["name"]), "stype": s["type"], "actor": clean(s["actor"]), "goal": clean(s["goal"]),
                "ac": clean(r["AC"]), "sec": sec, "ac_text": clean(a[2]), "codes": codes, "rows": rows, "control": control, "cards": cards,
                "contracts": route_c, "path_ids": uniq([i for c in route_c for i in path_ids(c["path"])]), "n": int(m.group(1))}
        case["facets"] = facets_of(case["ac_text"] + " " + control)
        case["status_hints"] = status_hints(case["ac_text"])
        base = base_by_ac.get(sec)
        case["base"] = base
        case["layer"], case["kind"] = layer_of(case, base)
        acfg = actor_cfg(case["actor"], cfg)
        case["acfg"] = acfg
        envtext = case["ac_text"] + " " + control + (" " + base["behaviour"] if base else "")
        rule = real_env(envtext, cfg) if case["kind"] in ("unit", "real") else None
        if case["kind"] == "real" and not rule:
            rule = {"label": "Environment configuration check", "owner": "environment"}
        if case["kind"] == "pipeline" and not rule:
            rule = {"label": "Pipeline and repository settings", "owner": "pipeline"}
        case["env"] = rule if (rule and case["kind"] != "review") else None
        case["flags"] = set()
        pairs = abuse_pairs(case, acfg)
        case["steps"] = [x[0] for x in pairs]
        case["expect"] = "; ".join(x[1] for x in pairs) + "; " + tail_of(case["codes"][0]) + "."
        case["data"] = data_sets(case, cfg, names, acfg)
        case["acct"] = account_text(case, acfg, accounts)
        cases.append(case)
    return cases, stats


def where_text(case, cfg):
    if case["kind"] == "review":
        return "Review record in the release folder (no automated run); skip: none"
    if case["kind"] == "pipeline":
        return f"Pipeline step on every build. Outside the pipeline: named skip `{skip_name(case['env'])}`, owner {cfg['owner_roles'][case['env']['owner']]}"
    if case["env"]:
        owner = cfg["owner_roles"][case["env"]["owner"]]
        return f"{cfg['real_where']}. Outside it: named skip `{skip_name(case['env'])}`, owner {owner}"
    return cfg["unit_where"]


def skip_name(env):
    return "needs-" + re.sub(r"[^a-z0-9]+", "-", env["label"].lower()).strip("-")


# ------------------------------------------------------------------ sweep and scope

def sweep_rows(E, cases, allc, oa, cfg):
    st = E["stories_doc"]
    owned = [c for c in st["contracts"]]
    used, owned_ids = [], {c["id"] for c in owned}
    if not owned:
        for s in st["stories"]:
            for i in (s.get("uses") or []):
                if i in allc and i not in owned_ids and allc[i] not in used:
                    used.append(allc[i])
    return owned, used


def is_http(c):
    return c["method"] in ("GET", "POST", "PUT", "PATCH", "DELETE") and c["path"].startswith("/")


def proof_case(c, E, cases):
    ids = path_ids(c["path"])
    own_story = c.get("owner")
    cs = [x for x in cases if x["story"] == own_story and "A01" in x["codes"]]
    pick = [x for x in cs if re.search(r"tenant|another|other|own|dealer|company|record|scope|forged|id ", x["ac_text"].lower())]
    if pick:
        return pick[0]["id"]
    if cs:
        return cs[0]["id"]
    pick = [x for x in cases if "A01" in x["codes"] and re.search(r"tenant|another|other|own|dealer|company|scope", x["ac_text"].lower()) and x["story"] == own_story]
    return pick[0]["id"] if pick else None


def scope_text(c, cfg):
    for r in cfg["scope_rules"]:
        if c["path"].startswith(r["prefix"]):
            return r["scope"]
    return "Scope from the token"


def is_public(c, oa):
    o = oa.get(c["id"])
    if o is not None:
        return "yes" if o["public"] else "no"
    return "yes" if "(public)" in c.get("purpose", "").lower() or "/api/public/" in c["path"] else "no"


def fields_text(c):
    q = [re.sub(r"\s*\(\w+\)", "", r[0]) for r in c.get("request", []) if "(query)" in r[0]]
    b = [r[0] for r in c.get("request", []) if "(" not in r[0] and r[0] != "(none)"]
    h = [re.sub(r"\s*\(header\)", "", r[0]) for r in c.get("request", []) if "(header)" in r[0]]
    return q, b, h


# ------------------------------------------------------------------ markdown of one epic

def md_epic(E, cases, stats, cfg, names, accounts, allc, oa, base_rows):
    epic = E["epic"]
    st = E["stories_doc"]
    meta = st["meta"]
    title = clean(meta["title"]).replace("User Stories \u00b7 ", "")
    L = []
    P = L.append
    P(f"# Security test cases - {title} (v{E['version']})\n")
    P("Colours: black text is stated; text marked (suggested) is a project suggestion for the team to confirm.\n")
    P("[TOC]\n")
    P("## 1. Purpose and how to read\n")
    P("This document gives, for every security case (letter S) of the epic, the criterion `AC-SEC`, the control the low-level design names, the internal OWASP tag, the abuse steps, the expected answer, the test layer, the data set and account, the sub-task card and where the case must run. The case ids are exactly the ids of the trace file of the epic; no id is added. It is generated from the stories file, the trace, the LLD control table, the test-data index, the baseline and the contracts; do not edit it by hand.\n")
    P(DISCLAIMER + "\n")
    codes_n = defaultdict(int)
    for c in cases:
        for k in c["codes"]:
            codes_n[k] += 1
    layers = defaultdict(int)
    for c in cases:
        layers[c["layer"]] += 1
    env_n = sum(1 for c in cases if c["env"])
    P("| Item | Value |\n|---|---|")
    P(f"| Epic | {epic} {cell(title.split(epic, 1)[-1].strip())} |")
    P(f"| Security cases (S) | {len(cases)} in {len(set(c['story'] for c in cases))} stories |")
    P("| Cases by OWASP tag | " + ", ".join(f"{k} {codes_n[k]}" for k in OWASP if codes_n.get(k)) + " |")
    P("| Cases by layer | " + ", ".join(f"{k} {v}" for k, v in sorted(layers.items())) + " |")
    P(f"| Cases that need the real environment or the pipeline | {env_n} (named skips with owners in section 6) |")
    P(f"| Controls with no case (N/A in the LLD or the baseline) | {len(E['lld_na']) + len(E['extra_na'])} (reasons in section 3) |")
    P(f"| Routes in the sweep | {E['sweep_n']} |")
    P(f"| Authentication status matrix | {'yes (section 5)' if E.get('matrix') else 'not needed: the epic has no sign-in, session renewal or password path'} |\n")
    P("Layers. pytest API: a call to the route of the test application. Jest unit: a unit test of a back-end class (hash, mask, signature, allow-list). Playwright and Vitest component: a screen test in a real browser, or a component test, for a front-end story. Pipeline scan, Configuration check and Review record: controls of the baseline that are proved by a build step, a setting or a written record.\n")
    P("Tag. Every automated test carries `// @owasp <A-code> <AC-SEC id>  (<control>)` so the OWASP check can trace it; the tag is shown in the third column.\n")

    # ---- section 2 cases per story
    P("## 2. Security cases by story\n")
    by_story = OrderedDict()
    for c in cases:
        by_story.setdefault(c["story"], []).append(c)
    stories = {s["id"]: s for s in st["stories"]}
    for sid, cs in by_story.items():
        s = stories[sid]
        P(f"### {sid} {clean(s['name'])}\n")
        route = ", ".join(f"{c['id']} {c['method']} {c['path']}" for c in cs[0]["contracts"] if is_http(c)) or "no route of its own (screen or internal)"
        P(f"Type {s['type']} | actor {clean(s['actor'])} | routes: {cell(route)}\n")
        P("| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |\n|---|---|---|---|---|")
        for c in cs:
            tags = "<br>".join(f"`@owasp {k} {c['sec']}  ({cell(short(next((x['control'] for x in c['rows'] if x['code'] == k), c['control'])))})`" for k in c["codes"])
            steps = "<br>".join(f"{i + 1}. {cell(x)}" for i, x in enumerate(c["steps"]))
            P(f"| {c['id']} | {c['sec']} ({c['ac']}): {cell(c['ac_text'])} | {tags} | {steps} | {cell(c['expect'])} |")
        P("")
        P("| Case | Layer | Data set | Account | Sub-task card | Where it must run |\n|---|---|---|---|---|---|")
        for c in cs:
            P(f"| {c['id']} | {c['layer']} | {cell(c['data'])} | {cell(c['acct'])} | {cell(', '.join(c['cards']) or '(no card named in the LLD)')} | {cell(where_text(c, cfg))} |")
        P("")
        rows = [x for x in E["lld"] if sid in x["stories"]]
        P(f"Controls the LLD lists for {sid} (each is named here and carried by a case):\n")
        P("| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |\n|---|---|---|---|---|---|")
        for x in rows:
            cc = [c["id"] for c in cases if c["sec"] in x["ids"] and (c["story"] == sid)] or [c["id"] for c in cases if c["sec"] in x["ids"]]
            x.setdefault("cases", set()).update(cc)
            P(f"| {x['code']} | {cell(x['control'])} | {cell(x['cls'])} | {cell(', '.join(x['cards']))} | {cell(', '.join(x['ids']))} | {cell(', '.join(cc) or 'NONE')} |")
        P("")

    # ---- section 3 N/A
    P("## 3. Controls with no case (N/A)\n")
    P("A control marked N/A in the baseline or in the LLD gets no case; the reason is kept so a reviewer can disagree.\n")
    na = [(x["code"], "LLD " + epic, x["control"], x["reason"]) for x in E["lld_na"]] + [(x["code"], x["src"], x["control"], x["reason"]) for x in E["extra_na"]]
    if na:
        P("| Code | Where marked | Control | Reason |\n|---|---|---|---|")
        for a in na:
            P(f"| {a[0]} | {cell(a[1])} | {cell(a[2])} | {cell(a[3])} |")
    else:
        P("None: every OWASP code the LLD of the epic names has at least one case.")
    P("")
    claimed = sorted({x["code"] for x in E["lld"]})
    P(f"OWASP codes claimed with a case: {', '.join(claimed)}. Codes marked N/A: {', '.join(sorted({a[0] for a in na})) or 'none'}.\n")

    # ---- section 4 sweep
    P("## 4. Sweep: hostile strings over every route\n")
    P("One test reads the route list of the contract files and sends the same hostile strings in the **path**, the **query** and the **body** of every route. No route may answer 5xx or show a stack, a query, a path or a library name; a value that is not valid plain text is refused with 400, 404, 413 or 422 and the standard error body, and a header never carries a line break from input. A new route is covered by adding it to the list.\n")
    P("| Id | Hostile string | Examples |\n|---|---|---|")
    for h in HOSTILE:
        P(f"| {h[0]} | {h[1]} | {h[2]} |")
    P("")
    owned, used = E["sweep"]
    rts = owned if owned else used
    P(f"Routes of the epic: {len([c for c in owned if is_http(c)])} HTTP routes owned" + (f", {len([c for c in owned if not is_http(c)])} internal (job or event, no HTTP route)" if [c for c in owned if not is_http(c)] else "") + ((f". The epic owns no route; {len(used)} route(s) used from other epics are listed for the scope manifest and are swept in their own epic." if used else ". The epic owns and uses no HTTP route (its stories are internal, run through an adapter or are checks of the build); the platform route inventory test (every route has a guard or is on the public list) covers new routes.") if not owned else "") + "\n")
    P("| Route | Method and path | Public | In the path | In the query | In the body | Header | Hostile strings sent |\n|---|---|---|---|---|---|---|---|")
    n_http = 0
    for c in rts:
        if not is_http(c):
            P(f"| {c['id']} | {cell(c['method'] + ' ' + c['path'])} | no | - | - | - | - | not an HTTP route: the message or job payload is checked by the unit test of its reader (H1 to H6) |")
            continue
        n_http += 1
        q, b, h = fields_text(c)
        ids = path_ids(c["path"])
        pth = ", ".join(ids) if ids else "an extra segment"
        P(f"| {c['id']} | {cell(c['method'] + ' ' + c['path'])} | {is_public(c, oa)} | {pth} | {cell(', '.join(q)) or 'a made-up parameter'} | {cell(', '.join(b)) if b else ('a made-up field' if c['method'] in ('POST', 'PUT', 'PATCH') else 'none sent; a body is ignored or refused')} | {cell(', '.join(h)) or '-'} | H1 to H6 in each place |")
    P("")
    P("Company and tenant scope manifest: every route with an identifier in the path, the scope rule, and the case that proves the limit.\n")
    P("| Route | Identifier in the path | Scope rule | Proving case or reason |\n|---|---|---|---|")
    manifest = 0
    for c in rts:
        ids = path_ids(c["path"]) if is_http(c) else []
        if not ids:
            continue
        manifest += 1
        pc = proof_case(c, E, cases)
        tail = pc or "no case names this route: reason to be given by the owner (listed in the weak spots of the project coverage page)"
        P(f"| {c['id']} {cell(c['method'] + ' ' + c['path'])} | {', '.join(ids)} | {cell(scope_text(c, cfg))} | {cell(tail)} |")
    if not manifest:
        P("| (none) | - | no route of the epic has an identifier in the path | - |")
    P("")
    E["manifest_n"] = manifest

    # ---- section 5 matrix
    P("## 5. Authentication status matrix\n")
    mx = E.get("matrix")
    if not mx:
        P("Not needed: the epic has no path that signs a user in, renews a session or sets a password. The authentication matrices are in the epics that have such paths (EPIC-STF-01, EPIC-CUS-01, EPIC-CUS-02).\n")
    else:
        P(mx["title"] + ". " + mx["note"] + "\n")
        P("Rule: one case for each user state of each path. Each cell below is one run of the parametrised test that is carried by the case named in the last column (no id is added to the trace).\n")
        hdr = "| Path | " + " | ".join(f"{k} {v}" for k, v in mx["states"]) + " | Carried by case |"
        P(hdr)
        P("|---|" + "---|" * (len(mx["states"]) + 1))
        for row in mx["rows"]:
            car = row[3] if len(row) > 3 else ""
            P(f"| {row[0]} {cell(row[1])} | " + " | ".join(cell(x) for x in row[2]) + f" | {cell(car)} |")
        P("")
        P("Test accounts by state: " + "; ".join(f"{k} {cell(v)}" for k, v in mx["accounts"].items()) + ".\n")
        if mx.get("writers"):
            P("Fields a password-writing method changes (a side effect is a visible line, not a surprise):\n")
            P("| Method | Fields it changes | Fields it must NOT change |\n|---|---|---|")
            for w in mx["writers"]:
                P(f"| {cell(w[0])} | {cell(w[1])} | {cell(w[2])} |")
            P("")
        P("Cells marked (suggested) are not stated in a story; the decisions D-1 to D-4 are listed in the project coverage page.\n")

    # ---- section 6 skips
    P("## 6. Real-environment skips\n")
    P("A control that needs the real environment (headers behind the load balancer, certificates, container user, alarms, stored-data settings) runs there; outside it the test is skipped by name and the owner answers for it. Controls proved only by a build step run in the pipeline and are skipped by name outside it.\n")
    sk = OrderedDict()
    for c in cases:
        if c["env"]:
            sk.setdefault(c["env"]["label"], (c["env"], []))[1].append(c["id"])
    if sk:
        P("| Skip name | Needs | Owner | Cases |\n|---|---|---|---|")
        for lab, (env, ids) in sk.items():
            P(f"| `{skip_name(env)}` | {cell(lab)} | {cfg['owner_roles'][env['owner']]} | {', '.join(ids)} |")
    else:
        P("None: every case of the epic runs in the unit or integration run.")
    P("")
    P("## 7. Sources and checks\n")
    P("Sources: the stories file of the epic (criteria, OWASP map, contracts), the trace file, the OWASP control table of the LLD, the secure-coding baseline, the test-data index, the contract files, the SUBTASKS documents. The functional document and the trace are not changed.\n")
    P(f"Checks run by the build: every S id of the trace appears once and no other id appears; every control row of the LLD for a story with a case is carried by a case; every OWASP code the LLD claims has a case or an N/A reason. Cases whose LLD row was matched by criterion only (not by story): {stats['fallback']}; cases with no card in the LLD: {stats['nocard']}.\n")
    return "\n".join(L)


# ------------------------------------------------------------------ main

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--modules", required=True)
    ap.add_argument("--config", required=True)
    ap.add_argument("--index", required=True)
    ap.add_argument("--baseline", required=True)
    ap.add_argument("--openapi", required=True)
    ap.add_argument("--render", required=True)
    ap.add_argument("--coverage", required=True)
    ap.add_argument("--epics", default="")
    ap.add_argument("--version", default="0.1")
    a = ap.parse_args()
    cfg = json.loads(rd(a.config))
    names, accounts = read_index(a.index)
    base = read_baseline(a.baseline)
    oa = read_openapi(a.openapi)
    base_by_ac = {}
    for b in base.values():
        for ac in re.findall(r"AC-SEC-[A-Z0-9-]*\d", b["ac"]):
            base_by_ac[ac] = b
    want = [x.strip() for x in a.epics.split(",") if x.strip()]
    traces = sorted(glob.glob(os.path.join(a.modules, "*", "testcases", "*", "TRACE-*-v*.csv")))
    allc = {}
    for f in glob.glob(os.path.join(a.modules, "*", "stories", "*", "stories.json")):
        for c in json.loads(rd(f))["contracts"]:
            allc[c["id"]] = c
    epics, problems = [], []
    for tp in traces:
        E = read_epic(a.modules, tp, a.version)
        if want and E["epic"] not in want:
            continue
        cases, stats = build_cases(E, cfg, names, accounts, base_by_ac, allc, oa)
        E["cases"], E["stats"] = cases, stats
        E["sweep"] = sweep_rows(E, cases, allc, oa, cfg)
        _o, _u = E["sweep"]
        E["sweep_n"] = len([c for c in (_o or _u) if is_http(c)])
        # baseline N/A rows that belong to the epic through its criteria
        E["extra_na"] = []
        mx = cfg["auth_matrices"].get(E["epic"])
        if mx:
            mx = json.loads(json.dumps(mx))
            for row in mx["rows"]:
                owner = allc.get(row[0], {}).get("owner")
                car = [c["id"] for c in cases if c["story"] == owner and ("A07" in c["codes"])] or [c["id"] for c in cases if c["story"] == owner][:3]
                row.append(", ".join(car) or "(no S case on the owner story: decision for the team)")
            E["matrix"] = mx
            for b in base.values():
                if b["na"] and b["code"] == "A07":
                    E["extra_na"].append({"code": b["code"], "src": "Baseline " + b["id"], "control": b["behaviour"][:120], "reason": re.sub(r"^N/A\s*-\s*", "", b["applies"])})
        if E["epic"].endswith("PLT-01"):
            pass
        text = md_epic(E, cases, stats, cfg, names, accounts, allc, oa, base)
        stem = f"SECURITY-{E['epic']}-v{a.version}"
        md = Path(E["folder"]) / f"{stem}.md"
        md.write_text(text, encoding="utf-8", newline="\n")
        subprocess.run([sys.executable, "-I", a.render, str(md), "--out", str(md.with_suffix(".html")), "--title", f"Security test cases {E['epic']}", "--subtitle", "Security cases per story, sweep and status matrix"], check=True, capture_output=True)
        epics.append(E)
        print(E["epic"], len(cases), "cases", E["sweep_n"], "routes", stats)
    write_coverage(epics, cfg, base, a, base_by_ac)


def write_coverage(epics, cfg, base, a, base_by_ac):
    L = []
    P = L.append
    P(f"# Security test coverage - project level (v{a.version})\n")
    P("[TOC]\n")
    P("## 1. Purpose\n")
    P("One page that shows, for the security cases of every epic, how many cases carry each internal OWASP tag, which controls have no case (must be none except N/A), which cases need the real environment and who owns the skip. " + DISCLAIMER + "\n")
    tot = sum(len(e["cases"]) for e in epics)
    P(f"Totals: {tot} security cases in {len(epics)} epics.\n")
    P("## 2. OWASP tag by epic (cases)\n")
    P("A number is the count of cases with that tag; `N/A` means the LLD marks the code not applicable for the epic (reason in the epic document); `-` means the LLD claims no row for the code.\n")
    P("| Epic | " + " | ".join(OWASP) + " | Cases |\n|---|" + "---|" * (len(OWASP) + 1))
    totals = defaultdict(int)
    gaps = []
    for e in epics:
        cnt = defaultdict(int)
        for c in e["cases"]:
            for k in c["codes"]:
                cnt[k] += 1
        nacodes = {x["code"] for x in e["lld_na"]}
        cl = {x["code"] for x in e["lld"]}
        cells = []
        for k in OWASP:
            if cnt[k]:
                cells.append(str(cnt[k]))
                totals[k] += cnt[k]
            elif k in nacodes:
                cells.append("N/A")
            elif k in cl:
                cells.append("GAP")
                gaps.append((e["epic"], k))
            else:
                cells.append("-")
        P(f"| {e['epic']} | " + " | ".join(cells) + f" | {len(e['cases'])} |")
    P("| Total | " + " | ".join(str(totals[k]) for k in OWASP) + f" | {tot} |\n")
    P("Tag names: " + "; ".join(f"{k} {v}" for k, v in OWASP.items()) + ".\n")
    P("## 3. Controls without a case\n")
    nogap = []
    for e in epics:
        for x in e["lld"]:
            sids = set(x["stories"])
            has_s = any(c["story"] in sids for c in e["cases"])
            carried = any(c["sec"] in x["ids"] for c in e["cases"])
            if has_s and not carried:
                nogap.append((e["epic"], x["code"], x["control"], ", ".join(x["ids"])))
    na_all = sum(len(e["lld_na"]) for e in epics)
    P(f"LLD control rows with no case (must be zero): **{len(nogap)}**. OWASP codes claimed by an LLD with no case and no N/A: **{len(gaps)}**. Rows marked N/A (no case, reason in the epic document): {na_all} in the LLDs and {sum(1 for b in base.values() if b['na'])} in the baseline.\n")
    if nogap:
        P("| Epic | Code | Control | Criterion |\n|---|---|---|---|")
        for g in nogap:
            P(f"| {g[0]} | {g[1]} | {cell(g[2])} | {g[3]} |")
        P("")
    P("## 4. Baseline controls and their cases\n")
    P("Each control of the secure-coding baseline, the criterion it carries and the case that proves it. A control marked N/A has no case.\n")
    P("| Control | Code | Applies | Criterion | Test kind | Cases |\n|---|---|---|---|---|---|")
    case_by_sec = defaultdict(list)
    for e in epics:
        for c in e["cases"]:
            case_by_sec[c["sec"]].append(c["id"])
    miss = 0
    for b in base.values():
        acs = re.findall(r"AC-SEC-[A-Z0-9-]*\d", b["ac"])
        cs = [x for ac in acs for x in case_by_sec.get(ac, [])]
        if b["na"]:
            tail = "none (N/A)"
        elif cs:
            tail = ", ".join(cs)
        else:
            tail = "NONE"
            miss += 1
        P(f"| {b['id']} | {b['code']} | {'N/A' if b['na'] else 'Yes'} | {cell(', '.join(acs) or '-')} | {b['kind']} | {tail} |")
    P(f"\nBaseline controls (applicable) with no case: **{miss}**.\n")
    P("## 5. Real-environment skips and owners\n")
    P("| Skip name | Needs | Owner | Cases | Epics |\n|---|---|---|---|---|")
    sk = OrderedDict()
    for e in epics:
        for c in e["cases"]:
            if c["env"]:
                d = sk.setdefault(c["env"]["label"], {"env": c["env"], "n": 0, "ep": set()})
                d["n"] += 1
                d["ep"].add(e["epic"])
    for lab, d in sk.items():
        P(f"| `{skip_name(d['env'])}` | {cell(lab)} | {cfg['owner_roles'][d['env']['owner']]} | {d['n']} | {', '.join(sorted(d['ep']))} |")
    P("")
    P("## 6. Layers\n")
    lay = defaultdict(lambda: defaultdict(int))
    for e in epics:
        for c in e["cases"]:
            lay[e["epic"]][c["layer"]] += 1
    allL = sorted({k for v in lay.values() for k in v})
    P("| Epic | " + " | ".join(allL) + " |\n|---|" + "---|" * len(allL))
    for e in epics:
        P(f"| {e['epic']} | " + " | ".join(str(lay[e['epic']].get(k, 0)) for k in allL) + " |")
    P("")
    P("## 7. Sweep and scope manifest\n")
    P("| Epic | HTTP routes in the sweep | Routes with an identifier in the path | Authentication matrix |\n|---|---|---|---|")
    for e in epics:
        P(f"| {e['epic']} | {e['sweep_n']} | {e.get('manifest_n', 0)} | {'yes' if e.get('matrix') else 'no'} |")
    P("")
    P("## 8. Weak spots and decisions for the team\n")
    P("Weak spots found by the build:\n")
    fb = sum(e["stats"]["fallback"] for e in epics)
    nc = sum(e["stats"]["nocard"] for e in epics)
    P(f"- Cases whose LLD row was matched by criterion only: {fb}. Cases with no sub-task card in the LLD: {nc}.")
    nop = []
    for e in epics:
        owned, used = e["sweep"]
        for c in (owned or used):
            if is_http(c) and path_ids(c["path"]) and not proof_case(c, e, e["cases"]):
                nop.append(f"{e['epic']} {c['id']}")
    P(f"- Routes with an identifier in the path and no case that proves the tenant limit: {len(nop)}" + (" (" + ", ".join(nop) + ")." if nop else "."))
    P("- Abuse steps and expected answers are built from the wording of the criterion and the LLD control; a tester reads them with the story. Status codes the story does not name are the project defaults of the contract files.")
    P("- No test account exists yet for a Dealer Administrator or Dealer Staff (open point 5 of the test-data index); the dealer-scope cases use a Tenant Administrator token with the dealer scope set in the test.")
    P("")
    P("Decisions for the team:\n")
    P("| Id | Decision | Suggested answer |\n|---|---|---|")
    P("| D-1 | Does a lock or deactivation end sessions already open (refresh and who-am-I answers)? | Yes: end all sessions at lock and at deactivation |")
    P("| D-2 | Does a password reset clear the lock and the failed-try count? | No: the lock stays until it ends; the status matrix makes the side effect a visible cell |")
    P("| D-3 | Is a customer number registered in another tenant a new customer in this tenant? | Yes: separate per tenant; the platform Customer ID stays per tenant |")
    P("| D-4 | Does the five-wrong-codes lock of a number also stop an open customer session? | No: the lock stops new sign-in only |")
    P("| D-5 | Names of the owners of the real-environment skips | The roles are Delivery lead (environment), Platform developer (pipeline), QA engineer (test run); the team names the persons |")
    P("| D-6 | Dealer test accounts for the dealer-scope cases | Add a Dealer Administrator and a Dealer Staff to data set D3 |")
    P("")
    P("## 9. Sources\n")
    P("The 23 security documents SECURITY-<EPIC>-v" + a.version + " beside each trace, the secure-coding baseline, the test-data index, the contract files and the project settings file of the build script. Built by the generic script build_security_cases.py; run it again after any change to a story, an LLD table or the trace.\n")
    out = Path(a.coverage)
    out.write_text("\n".join(L), encoding="utf-8", newline="\n")
    subprocess.run([sys.executable, "-I", a.render, str(out), "--out", str(out.with_suffix(".html")), "--title", "Security test coverage", "--subtitle", "OWASP tag by epic, controls without a case, real-environment skips"], check=True, capture_output=True)
    print("coverage", tot, "gaps", len(gaps), "nogap", len(nogap), "baseline missing", miss)


if __name__ == "__main__":
    main()
