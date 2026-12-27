#!/usr/bin/env python3
"""
build_functional.py - FUNCTIONAL DETAIL document of each epic (Markdown + HTML) and the dialog keyboard matrix.

In plain words: for every J, P, E, N, V and C case of the TRACE csv of an epic (written by build_cases.py of
create-test-cases-core) this script writes the detail a tester needs: layer, Given / When / Then taken from the
criterion, the alternative flow, error row or validation row, the expected status code or screen state, the audit
record, the test-data set, and the sub-task card that carries the test. For every dialog, drawer or pop-up of
the front-end stories it adds keyboard cases (kind letter K, four rules). Nothing in the trace, the stories,
the LLD or the sub-tasks is changed. Deterministic: the same inputs give the same files.

Inputs (all read only; every path is a parameter, none is written in this script)
  --modules  folder with <MODULE>/stories/<epic folder>/stories.json, <MODULE>/subtasks/<EPIC>/SUBTASKS-<story>-vX.Y.md,
             <MODULE>/testcases/<EPIC>/TRACE-<EPIC>-vX.Y.csv
  --hf       folder with the high-fidelity pages (searched recursively; the pages named in stories[].hf are read)
  --index    the test-data index (Markdown table of data sets D1, D2, ...)
  --render   render_md.py of the epic-LLD skill (Markdown to HTML)
  --matrix   output file of the dialog keyboard matrix (Markdown; the HTML is written beside it)
  --epics    optional comma list of epic ids (default: every epic found)

Letters. J, P, E per criterion (J unit, P pytest API, E Playwright), N alternative flow, V field rule, C contract.
S (security) and W (workflow) rows of the trace belong to the security and workflow documents and are not repeated.
K (keyboard) ids TC-<module><epic no>-<story no>-K<nn> are new. create-test-cases-core cannot add K rows (it lists a K
case only from an @tc tag in a test file), so the K cases are written in their own table in the functional document
and in the matrix; the trace csv is not touched.

Layer rule. Story type BE: J Jest unit, P pytest API. FE: J Vitest component, E Playwright. INT: P pytest, E Playwright.
N and V: pytest API for BE and INT stories, Vitest component for FE stories. C: pytest for a contract the story owns,
Playwright for one it only uses. K: Vitest (shared dialog component, one parametrised test); K04 (focus returns to the
opener) and the first dialog of each kind of the project also run in Playwright because only a real browser shows them.

Card rule. The test-pack card named in section 4 of the SUBTASKS document ("Start with card ...") carries the test.
When the document names none, the first controller or page card of its trace table (section 6), else its first card.
The card that first takes the case from the pack (section 4 work-order row that lists the id) is shown as "first used by".

Data-set rule (D ids exist in the test-data index; only set names are written, never values). First the actor:
  Customer -> D6; Tenant Administrator, Content Owner, staff -> D3; Platform Administrator -> D3 and D2.
Then the topic of the story (name, goal, trigger, screens, contract paths), each match adds its sets in this order:
  R1 import, spreadsheet, zip, csv, file upload       -> D8 (and D4)
  R2 assistant, ask, voice, speech, guardrail, refus, avatar, unanswered, answer video -> D9 (and D4)
  R3 limit, usage, quota, metering, lock, one-time code, rate, expired -> D7
  R4 tenant, onboard, suspend, offboard, lifecycle    -> D2
  R5 model, provider, default limit, message provider -> D1
  R6 staff, role, invite, password, user              -> D3
  R7 lesson, stage, quiz, question, answer, video, certificate, assessment, result, tip, programme -> D4
  R8 dealer, qr, kiosk, channel, welcome              -> D5
  R9 customer, register, consent, mobile, progress, session, menu -> D6
  R10 paging, page by page, search, filter, many, volume, list of -> D10 (volumes, on request only)
Then the text of the single case adds: Hindi -> D6; locked, expired, five wrong, limit -> D7; another tenant,
other tenant, cross-tenant -> D2; token, qr, dealer -> D5; import file, zip -> D8; typed, spoken, too long (assistant) -> D9.
At most four sets are named per case, in the order found.

Run:  python -I build_functional.py --modules <dir> --hf <dir> --index <file> --render <render_md.py> --matrix <file.md> [--epics A,B]
"""
import argparse, csv, html, json, re, subprocess, sys, glob, os
from pathlib import Path

HTTP = {200, 201, 202, 204, 400, 401, 403, 404, 405, 409, 410, 413, 415, 422, 423, 429, 500, 502, 503}
STOP = set("the and with that this from when then given have has into than which where their there they will shall must been being does done also only each other same none more less over under about after before without within while such your user users".split())
DIALOG_WORDS = set("dialog drawer panel modal confirm closed open asked done saved".split())

# ---------------------------------------------------------------- small helpers

def clean(t):
    t = re.sub(r"\{/?(blue|black)\}", "", str(t or ""))
    return re.sub(r"\s+", " ", t).strip()


def is_blue(t):
    return "{blue}" in str(t or "")


def cell(t):
    return clean(t).replace("|", "/")


def stem(w):
    for suf in ("ing", "es", "ed", "s"):
        if w.endswith(suf) and len(w) - len(suf) >= 4:
            return w[: -len(suf)]
    return w


def words(t):
    return {stem(w) for w in re.findall(r"[a-z]{3,}", clean(t).lower()) if w not in STOP and len(w) >= 4}


def sugg(t):
    return cell(t) + (" (suggested)" if is_blue(t) else "")


# ---------------------------------------------------------------- test-data index

def read_index(path):
    sets = {}
    for ln in Path(path).read_text(encoding="utf-8").splitlines():
        m = re.match(r"\|\s*(D\d+)\s*\|\s*([^|]+?)\s*\|", ln)
        if m:
            sets[m.group(1)] = m.group(2)
    return sets


RULES = [
    (r"import|spreadsheet|\bzip\b|\bcsv\b|file upload|upload a file", ["D8", "D4"]),
    (r"assistant|\bask\b|voice|speech|spoken|guardrail|refus|avatar|unanswered|answer video", ["D9"]),
    (r"\blimit|usage|quota|metering|\block|one-time code|\brate\b|expired", ["D7"]),
    (r"\btenant|onboard|suspend|offboard|lifecycle", ["D2"]),
    (r"\bmodels?\b|provider|default limit", ["D1"]),
    (r"\bstaff|\broles?\b|invite|password|\busers?\b", ["D3"]),
    (r"lesson|stage|quiz|question|answer|video|certificate|assessment|result|\btips?\b|programme", ["D4"]),
    (r"dealer|\bqr\b|kiosk|channel|welcome", ["D5"]),
    (r"customer|register|consent|mobile|progress|session|menu", ["D6"]),
    (r"paging|page by page|search|filter|\bmany\b|volume|list of", ["D10"]),
]
CASE_RULES = [
    (r"hindi", ["D6"]), (r"locked|expired|five wrong|limit", ["D7"]),
    (r"another tenant|other tenant|cross-tenant", ["D2"]), (r"token|\bqr\b|dealer", ["D5"]),
    (r"import file|\bzip\b", ["D8"]), (r"typed|spoken|too long", ["D9"]),
]


def story_sets(s, scr, contracts):
    actor = clean(s.get("actor")).lower()
    out = []
    def add(l):
        for x in l:
            if x not in out:
                out.append(x)
    if "platform" in actor:
        add(["D3", "D2"])
    elif "customer" in actor:
        add(["D6"])
    else:
        add(["D3"])
    text = " ".join([clean(s.get("name")), clean(s.get("goal")), clean(s.get("trigger")),
                     " ".join(scr.get(x, {}).get("name", "") for x in s.get("screens", [])),
                     " ".join(c["path"] for c in contracts if c["id"] in s.get("owns", []) + s.get("uses", []))]).lower()
    for rx, l in RULES:
        if re.search(rx, text):
            add(l)
    return out


def case_sets(base, text, names):
    out = list(base)
    for rx, l in CASE_RULES:
        if re.search(rx, text.lower()):
            for x in l:
                if x not in out:
                    out.append(x)
    out = [x for x in out if x in names][:4]
    return ", ".join(f"{x} {names[x]}" + (" (on request)" if x == "D10" else "") for x in out)


# ---------------------------------------------------------------- sub-task documents

def read_sub(path):
    r = {"pack": None, "rows": {}, "cards": [], "path": path}
    if not Path(path).exists():
        return r
    t = Path(path).read_text(encoding="utf-8")
    m = re.search(r"Start with card (ST-[A-Z0-9-]+)", t)
    if m:
        r["pack"] = m.group(1)
    for ln in t.splitlines():
        m = re.match(r"\|\s*(\d+)\s*\|\s*(ST-[A-Z0-9-]+)\s*\|(.*)", ln)
        if m and int(m.group(1)) >= 1:
            for tc in re.findall(r"TC-[A-Z0-9]+-\d+-[A-Z]\d+", m.group(3)):
                r["rows"].setdefault(tc, m.group(2))
        m = re.match(r"\|\s*(ST-[A-Z0-9-]+)\s*\|[^|]*\|[^|]*\|\s*`?([^|`]*)`?\s*\|", ln)
        if m:
            r["cards"].append((m.group(1), m.group(2)))
    return r


def pack_card(sub):
    if sub["pack"]:
        return sub["pack"], "test pack"
    for c, f in sub["cards"]:
        if re.search(r"controller|page|route\.guard|\.guard\.", f, re.I):
            return c, "first controller or page card"
    if sub["cards"]:
        return sub["cards"][0][0], "first card"
    return "(no sub-task document)", ""


def card_text(sub, tc):
    c, why = pack_card(sub)
    used = sub["rows"].get(tc)
    t = f"{c} ({why})" if why else c
    if used and used != c:
        t += f"; first used by {used}"
    return t


# ---------------------------------------------------------------- criterion, alternative flow, validation, contract

def gwt(text):
    t = clean(text)
    m = re.match(r"Given\s+(.*?),?\s+when\s+(.*?),?\s+then\s+(.*)$", t, re.I | re.S)
    if m:
        return m.group(1).strip(), m.group(2).strip(), m.group(3).strip().rstrip(".")
    return "the story is in its normal state", t, "as the criterion says"


def codes_in(text):
    out = []
    for m in re.finditer(r"\b([1-5]\d\d)\b(\s+[A-Z][A-Z_]{3,})?", text):
        if int(m.group(1)) in HTTP:
            v = m.group(1) + (m.group(2) or "")
            if v not in out:
                out.append(v)
    for m in re.finditer(r"\b[A-Z][A-Z_]{4,}\b", text):
        if m.group(0) not in out and not any(m.group(0) in o for o in out):
            out.append(m.group(0))
    return out


def best_state(s, text):
    """Screen state of a front-end story: the HF state or the part of the story states that shares most words with the text."""
    w = words(text)
    best, bs = None, 0
    cand = [x for h in s.get("hf", []) for x in h.get("states", [])] + [p.strip() for p in re.split(r"[|;]|\u2192", s.get("states", ""))]
    for c in cand:
        k = len(words(c.replace("-", " ")) & w)
        if k > bs:
            best, bs = c, k
    return best


def audit_cell(s, text, write_hint):
    lines = [clean(x) for x in s.get("flow", []) + s.get("rules", []) + s.get("alt", []) + s.get("entities", []) if re.search(r"audit", str(x), re.I)]
    if not lines:
        return "none stated by the story"
    if re.search(r"audit|logged|history|recorded", text, re.I):
        return "yes: " + cell(lines[0])
    if write_hint and re.search(r"\b(saves?|creates?|changes?|sets?|adds?|removes?|deactivates?|revokes?|archives?|publishes?|loads?|writes?|deletes?|suspends?|imports?|invites?|moves?|orders?|updates?|reactivates?|offboards?|approves?)\b", text, re.I):
        return "as the story says: " + cell(lines[0])
    return "none stated for this case"


def best_error(s, text):
    w = words(text)
    best, bs = None, 0
    for e in s.get("errors", []) or []:
        k = len(w & words(" ".join(map(str, e))))
        if k > bs:
            best, bs = e, k
    return best if bs >= 2 else None


def boundaries(field, rule, outcome):
    """List of boundary values (descriptions, never real data) for a field rule."""
    r = clean(rule).lower()
    out = []
    unit = "characters"
    um = re.search(r"\d+\s*(digits?|characters?|chars?|items?|mb|kb|seconds?|minutes?|hours?|days?|%|percent|rows?|questions?|options?|words?)", r)
    if um:
        unit = um.group(1)
    rng = re.search(r"(\d+)\s*(?:to|-|\u2013|and)\s*(\d+)", r)
    mx = re.search(r"(?:up to|max(?:imum)?(?: of)?|at most|no more than|not more than|under|limit(?: of)?|within)\s*(\d+)", r) or re.search(r"(\d+)\s*(?:or fewer|or less|at most)", r)
    mn = re.search(r"(?:at least|min(?:imum)?(?: of)?|not less than|no fewer than)\s*(\d+)", r) or re.search(r"(\d+)\s*(?:or more)", r)
    exact = re.search(r"\b(\d+)\s*(digits?|characters?)\b", r)
    lim = None
    if rng:
        lo, hi = int(rng.group(1)), int(rng.group(2))
        out += [f"{lo - 1} {unit} (below the limit): refused" if lo > 0 else None, f"{lo} {unit} (lower limit): accepted",
                f"{hi} {unit} (upper limit): accepted", f"{hi + 1} {unit} (limit + 1): refused"]
        lim = hi
    else:
        if mx:
            n = int(mx.group(1)); lim = n
            out += [f"{n} {unit} (the limit): accepted", f"{n + 1} {unit} (limit + 1): refused"]
        if mn:
            n = int(mn.group(1))
            out += [f"{max(n - 1, 0)} {unit} (below the minimum): refused", f"{n} {unit} (the minimum): accepted"]
        if exact and not mx and not mn:
            n = int(exact.group(1)); lim = n
            out += [f"{max(n - 1, 0)} {exact.group(2)}: refused", f"{n} {exact.group(2)} (exact): accepted", f"{n + 1} {exact.group(2)} (limit + 1): refused"]
    em = re.search(r"\b([a-z0-9_\-]{1,20})\s+or\s+([a-z0-9_\-]{1,20})\b", r)
    if em and not (rng or mx or mn) and len(r) < 60:
        out += [f"'{em.group(1)}': accepted", f"'{em.group(2)}': accepted", "any other value: refused"]
    out = [x for x in out if x]
    if re.search(r"required|must|not empty|mandatory", r) or True:
        out.append("empty (field missing or blank): refused" if re.search(r"required|must|not empty|mandatory|signed|plain", r) else "empty: as the rule says (accepted when the field is optional)")
    if re.search(r"digit|number|integer|count|percent|seconds|minutes|\bage\b", r):
        out.append("wrong type (letters in a numeric field): refused")
    elif re.search(r"date|time", r):
        out.append("wrong type (a text that is not a date): refused")
    elif re.search(r"email|e-mail", r):
        out.append("wrong type (no @ sign): refused")
    elif re.search(r"colour|color|hex", r):
        out.append("wrong type (a code that is not a colour code): refused")
    else:
        out.append("wrong type (a number or an object where text is expected, and the reverse): refused")
    if lim:
        out.append(f"too long ({lim * 10} {unit}, ten times the limit): refused, nothing saved")
    else:
        out.append("too long (10,000 characters): refused or cut as the rule says, nothing saved")
    return out


def contract_by_tc(s, contracts, key):
    byid = {c["id"]: c for c in contracts}
    out = {}
    for cid in list(s.get("owns", [])) + list(s.get("uses", [])):
        out[f"TC-{key}-C{cid[-2:]}"] = (byid.get(cid), cid, cid in s.get("owns", []))
    return out


# ---------------------------------------------------------------- dialogs of the high-fidelity pages

def find_hf(hfroot):
    return {os.path.basename(p): p for p in glob.glob(os.path.join(hfroot, "**", "HF-*.html"), recursive=True)}


def dialogs_of(path):
    t = Path(path).read_text(encoding="utf-8")
    tags = list(re.finditer(r'<(div|aside|section)\b[^>]*role="(dialog|alertdialog)"[^>]*>', t))
    res = []
    for i, m in enumerate(tags):
        tag = m.group(0)
        role = m.group(2)
        cls = re.search(r'class="([^"]*)"', tag)
        cls = cls.group(1) if cls else ""
        kind = "alertdialog" if role == "alertdialog" else ("drawer" if "drawer" in cls else "modal")
        pre = t[max(0, m.start() - 160): m.start()]
        ids = re.findall(r'id="([^"]+)"', pre + tag)
        did = ids[-1] if ids else ""
        lab = re.search(r'aria-labelledby="([^"]+)"', tag)
        title = ""
        if lab:
            tm = re.search(r'id="' + re.escape(lab.group(1)) + r'"[^>]*>(.*?)</h\d>', t[m.end(): m.end() + 800], re.S)
            title = tm.group(1) if tm else ""
        else:
            al = re.search(r'aria-label="([^"]+)"', tag)
            title = al.group(1) if al else ""
        end = tags[i + 1].start() if i + 1 < len(tags) else m.start() + 6000
        seg = t[m.end(): min(end, m.end() + 6000)]
        foot = re.search(r'class="modal-foot"(.*?)(</div></div>|$)', seg, re.S)
        foot_btns = [re.sub(r"<[^>]+>", "", b).strip() for b in re.findall(r"<button\b[^>]*>(.*?)</button>", foot.group(1) if foot else seg, re.S)]
        foot_btns = [b for b in foot_btns if b]
        body = seg.split('class="modal-foot"')[0]
        n_inputs = len(re.findall(r"<(input|select|textarea)\b", body))
        first_field = re.search(r'<(input|select|textarea)\b[^>]*', body)
        has_close = bool(re.search(r'data-close="' + re.escape(did) + r'"', seg)) if did else False
        n_focus = len(re.findall(r"<(input|select|textarea|button|a)\b", seg.split("</aside>")[0] if kind == "drawer" else seg[:4000]))
        opener = re.search(r'data-open="' + re.escape(did) + r'"[^>]*>([^<]{0,40})', t) if did else None
        scripted = bool(did and re.search(r"open\('" + re.escape(did) + r"'\)", t))
        title = re.sub(r"<[^>]*>", "", re.sub(r"<span[^>]*id=[^>]*>.*?</span>", "(name)", title, flags=re.S))
        if ":" in title:
            title = title.split(":")[0] + ": (name)"
        res.append(dict(id=did, kind=kind, title=clean(title), buttons=foot_btns, inputs=n_inputs, has_close=has_close,
                        focusables=max(n_focus, 1), opener=clean(opener.group(1)) if opener else "", scripted=scripted))
    # collapse repeated variants of one drawer (same id stem with a trailing number)
    groups = {}
    for d in res:
        groups.setdefault((re.sub(r"\d+$", "", d["id"]) or d["title"], d["kind"]), []).append(d)
    out = []
    seen = set()
    for d in res:
        k = (re.sub(r"\d+$", "", d["id"]) or d["title"], d["kind"])
        if d["kind"] == "alertdialog" and len(groups[k]) > 1:
            if k in seen:
                continue
            seen.add(k)
        elif len(groups[k]) >= 3:
            if k in seen:
                continue
            seen.add(k)
            d = dict(d, title="", variants=len(groups[k]))
        out.append(d)
    return out


def dialog_owner(stories, dlg):
    """The FE story that names the page and has most words in common with the dialog title (else the first one)."""
    tw = {w for w in words(dlg["title"]) if w not in DIALOG_WORDS}
    best, bs = None, -1
    for s in stories:
        hfs = " ".join(" ".join(h.get("states", [])) for h in s.get("hf", [])).replace("-", " ")
        top = clean(s["name"]) + " " + s.get("states", "")
        rest = " ".join([str(x) for x in s["alt"] + s["rules"] + s.get("flow", [])] + [x[0] for x in s.get("fields", [])])
        k = 3 * len(tw & words(hfs)) + 2 * len(tw & words(top)) + len(tw & words(rest))
        if dlg.get("variants"):
            k = len(words("record detail profile") & words(hfs + " " + top))
        if k > bs:
            best, bs = s, k
    return best


# ---------------------------------------------------------------- one epic

def build_epic(modroot, hfmap, names, epic_dir_stories, trace, render, ver):
    d = json.loads(Path(epic_dir_stories).read_text(encoding="utf-8"))
    meta, stories = d["meta"], d["stories"]
    epic = meta["epic_id"]
    scr, contracts = d.get("screens", {}), d.get("contracts", [])
    module = Path(trace).parts[-4]
    rows = list(csv.DictReader(open(trace, encoding="utf-8-sig", newline="")))
    by_story = {}
    for r in rows:
        by_story.setdefault(r["Story"], []).append(r["Test case"])
    md = []
    counts = {k: 0 for k in "JPENVC"}
    kcases = []   # (story id, dialog, [(id, rule, ...)])
    # dialogs of the epic
    dlg_by_story = {}
    fe = [s for s in stories if s["type"] == "FE"]
    seen_pages = set()
    for s in fe:
        for h in s.get("hf", []):
            if h["file"] in seen_pages or h["file"] not in hfmap:
                continue
            seen_pages.add(h["file"])
            owners = [x for x in fe if any(hh["file"] == h["file"] for hh in x.get("hf", []))]
            for dg in dialogs_of(hfmap[h["file"]]):
                o = dialog_owner(owners, dg)
                dlg_by_story.setdefault(o["id"], []).append(dict(dg, page=h["file"], screens=", ".join(clean(scr.get(x, {}).get("name", x)) for x in o.get("screens", []))))
    md.append(f"# Functional detail - {epic} (v{ver})\n")
    md.append("Colours: black text is stated; text marked (suggested) is a project suggestion for the client to confirm.\n")
    md.append("[TOC]\n")
    md.append("## 1. Purpose and how to read\n")
    md.append("This document gives, for every functional test case of the epic, the detail a tester needs before the test is written: the layer, the Given / When / Then in plain words taken from the story, the expected status code or screen state, the audit record, the test-data set and the sub-task card that carries the test. "
              "The case ids are exactly the ids of the trace file of the epic. It is generated from `stories.json`, the trace csv, the SUBTASKS documents, the high-fidelity pages and the test-data index; do not edit it by hand.\n")
    md.append("| Item | Value |\n|---|---|")
    md.append(f"| Epic | {epic} {cell(re.sub(r'^.*?' + re.escape(epic) + r'\s*', '', meta.get('title', '')))} |")
    md.append(f"| Stories | {len(stories)} |")
    md.append("| Letters | J unit, P pytest API, E Playwright, N alternative flow or error, V field rule, C contract, K keyboard (new) |")
    md.append("| Not repeated here | S security cases and W workflow cases of the trace (own documents) |")
    md.append("| Layers | BE story: J Jest, P pytest. FE story: J Vitest, E Playwright. INT story: P pytest, E Playwright. N and V: pytest (BE, INT) or Vitest (FE). C: pytest if the story owns the contract, else Playwright |\n")
    summary_row = md.__len__()
    md.append("COUNTS_PLACEHOLDER\n")
    sec = 2
    for s in stories:
        sid = s["id"]
        key = sid.replace("US-", "", 1)
        ids = by_story.get(sid, [])
        sub = read_sub(os.path.join(modroot, module, "subtasks", epic, f"SUBTASKS-{sid}-v0.1.md"))
        base = story_sets(s, scr, contracts)
        typ = s.get("type")
        lay = {"BE": {"J": "Jest unit", "P": "pytest API"}, "FE": {"J": "Vitest component", "E": "Playwright"}, "INT": {"P": "pytest API", "E": "Playwright"}}[typ]
        nv_layer = "Vitest component" if typ == "FE" else "pytest API"
        md.append(f"## {sec}. {sid} {cell(s['name'])}\n")
        sec += 1
        packc, why = pack_card(sub)
        md.append(f"Type {typ} | actor {cell(s.get('actor'))} | screens {cell(', '.join(clean(scr.get(x, {}).get('name', x)) for x in s.get('screens', [])) or '-')} | test pack card {packc}" + (f" ({why})" if why else "") + f" | data sets (story level) {', '.join(base) or '-'}\n")
        # J P E
        plain = [(a[0], a[2]) for a in s["ac"] if not clean(a[1]).startswith("AC-SEC-")]
        jpe = [i for i in ids if re.search(r"-[JPE]\d+$", i)]
        if jpe:
            md.append("### Criterion cases (J, P, E)\n")
            md.append("| Case | Layer | Given | When | Then | Code or screen state | Audit record | Test data | Card |\n|---|---|---|---|---|---|---|---|---|")
            for tc in jpe:
                L, n = tc[-3], int(tc[-2:])
                acid, text = plain[n - 1]
                g, w, th = gwt(text)
                code = ", ".join(codes_in(th)) or ""
                if typ == "FE" or L == "E":
                    st = best_state(s, th)
                    code = (code + "; " if code else "") + "screen state: " + (cell(st) if st else "as in the Then column")
                elif not code:
                    code = "response as in the Then column (shape per the contract case)"
                md.append(f"| {tc} | {lay.get(L, '?')} | {sugg(g)} | {sugg(w)} | {sugg(th)} | {code} | {audit_cell(s, text, typ != 'FE')} | {case_sets(base, text, names)} | {card_text(sub, tc)} |")
                counts[L] += 1
            md.append("")
        # N
        ns = [i for i in ids if re.search(r"-N\d+$", i)]
        if ns:
            md.append("### Alternative flow and error cases (N)\n")
            md.append("| Case | Layer | Given | When (alternative flow or error) | Then | Status code or screen state | Error row | Audit record | Test data | Card |\n|---|---|---|---|---|---|---|---|---|---|")
            for tc in ns:
                n = int(tc[-2:])
                alt = s["alt"][n - 1]
                at = clean(alt)
                er = best_error(s, at)
                code = ", ".join(codes_in(at))
                errc = ""
                if er:
                    errc = cell(f"{er[0]} - {er[1]} -> {er[2]}")
                    ecodes = ", ".join(codes_in(" ".join(map(str, er))))
                    code = code or ecodes
                if typ == "FE":
                    st = best_state(s, at + " " + (" ".join(map(str, er)) if er else ""))
                    code = (code + "; " if code else "") + "screen state: " + (cell(st) if st else "as the alternative flow says")
                elif not code:
                    code = "refusal or alternative result as the flow says; standard error body, nothing changed"
                md.append(f"| {tc} | {nv_layer} | the normal flow of the story has started ({cell(s.get('trigger'))}) | {sugg(alt)} | the result written in the flow; nothing outside it changes | {code} | {errc or '-'} | {audit_cell(s, at, False)} | {case_sets(base, at, names)} | {card_text(sub, tc)} |")
                counts["N"] += 1
            md.append("")
        # V
        vs = [i for i in ids if re.search(r"-V\d+$", i)]
        if vs:
            md.append("### Validation cases (V)\n")
            md.append("| Case | Layer | Field | Rule | Expected | Status code or screen state | Boundary values to try | Test data | Card |\n|---|---|---|---|---|---|---|---|---|")
            for tc in vs:
                n = int(tc[-2:])
                f, rule, outc = s["vals"][n - 1]
                bv = boundaries(f, rule, outc)
                code = ", ".join(codes_in(clean(outc))) or ("screen state: field error shown, nothing saved" if typ == "FE" else "refusal as the outcome says")
                md.append(f"| {tc} | {nv_layer} | {sugg(f)} | {sugg(rule)} | {sugg(outc)} | {code} | " + "<br>".join(cell(b) for b in bv) + f" | {case_sets(base, clean(f) + ' ' + clean(rule), names)} | {card_text(sub, tc)} |")
                counts["V"] += 1
            md.append("")
        # C
        cs = [i for i in ids if re.search(r"-C\d+$", i)]
        if cs:
            cmap = contract_by_tc(s, contracts, key)
            md.append("### Contract cases (C)\n")
            md.append("| Case | Layer | Contract | Request (field, type, required) | Expected response | Error codes | Audit record | Test data | Card |\n|---|---|---|---|---|---|---|---|---|")
            for tc in cs:
                c, cid, owns = cmap.get(tc, (None, tc, False))
                if c:
                    rq = "<br>".join(cell(f"{x[0]}: {x[1]}, {'required' if str(x[2]).lower().startswith('y') else 'optional'}") for x in c.get("request", [])) or "no body"
                    er = "<br>".join(cell(f"{x[0]} - {x[1]}") for x in c.get("errors", [])) or "-"
                    ctext = f"{cid} {c['method']} {c['path']}"
                    resp = cell(c.get("response", ""))
                else:
                    rq, er, ctext, resp = "-", "-", cid, "-"
                md.append(f"| {tc} | {'pytest API' if owns else 'Playwright'} | {ctext} | {rq} | {resp}; a field that is not in the contract is refused | {er} | {audit_cell(s, resp, True)} | {case_sets(base, ctext, names)} | {card_text(sub, tc)} |")
                counts["C"] += 1
            md.append("")
        # K
        for dg in dlg_by_story.get(sid, []):
            kcases.append((s, key, sub, base, dg))
    # K section
    ktable = []
    kn = {}
    for s, key, sub, base, dg in kcases:
        n = kn.get(key, 0)
        ktable.append((s, key, sub, base, dg, n + 1))
        kn[key] = n + 4
    if ktable:
        md.append(f"## {sec}. Keyboard cases (K) for dialogs, drawers and pop-ups\n")
        md.append("These ids are new. The core builder (`create-test-cases-core`) cannot add a K row to the trace csv (it lists a K case only when a test file carries an `@tc` tag), so they are written here and in the dialog keyboard matrix; the trace csv is unchanged. "
                  "Rule 3 (Escape) is taken from the close or cancel control drawn on the high-fidelity page; the story is silent about Escape, so it is a suggestion to confirm.\n")
        md.append("| Case | Layer | Story | Dialog (page, kind) | Rule | Given / When / Then | Data | Card |\n|---|---|---|---|---|---|---|---|")
        for s, key, sub, base, dg, n0 in ktable:
            for r in k_rules(dg, n0, key):
                md.append(f"| {r['id']} | {r['layer']} | {s['id']} | {cell(dg_name(dg))} ({dg['page']}, {dg['kind']}) | {r['rule']} | {cell(r['gwt'])} | {case_sets(base, 'x', names)} | {k_card(sub, dg)} |")
    out_stem = f"FUNCTIONAL-{epic}-v{ver}"
    folder = Path(trace).parent
    # counts line
    tot = sum(counts.values())
    kcount = 4 * len(ktable)
    md[summary_row] = ("| Kind | Cases |\n|---|---|\n" + "\n".join(f"| {k} | {counts[k]} |" for k in "JPENVC") + f"\n| Total of the trace kinds above | {tot} |\n| K (new keyboard cases, {len(ktable)} dialogs x 4 rules) | {kcount} |\n")
    (folder / f"{out_stem}.md").write_text("\n".join(md) + "\n", encoding="utf-8")
    subprocess.run([sys.executable, "-I", render, str(folder / f"{out_stem}.md"), "--out", str(folder / f"{out_stem}.html"),
                    "--title", f"Functional detail - {epic}", "--subtitle", clean(meta.get("subtitle", ""))], check=True, capture_output=True)
    return epic, counts, ktable


def dg_name(dg):
    if dg.get("variants"):
        return f"record drawer ({dg['variants']} variants, one component; title is data)"
    return dg["title"] or dg["id"]


def k_card(sub, dg):
    for c, f in sub["cards"]:
        if re.search(r"dialog|drawer|modal|panel|notice", f, re.I):
            return c
    return pack_card(sub)[0]


def k_rules(dg, n0, key):
    ttl = dg_name(dg)
    if dg["kind"] == "alertdialog":
        esc = "Escape does not close it (no close control is drawn; the countdown keeps running and the session ends as the story says) (suggested)"
        first = "the first button of the notice"
        opener = "the control that had focus before the notice appeared (no control opened it: a timer did)"
    else:
        lab = next((b for b in dg["buttons"] if re.search(r"cancel|close|back|keep|not now|no\b", b, re.I)), (dg["buttons"] or ["Close"])[0] if dg["has_close"] or dg["buttons"] else "Close")
        esc = f"Escape closes it with the same effect as the button '{lab}': nothing is saved or changed and no audit record is written (suggested)"
        if dg["inputs"]:
            first = "the first field of the form"
        elif dg["kind"] == "modal" and dg["buttons"]:
            first = f"the safe button '{lab}' (not the destructive action)"
        else:
            first = "the close control of the dialog"
        opener = f"the control that opened it ('{dg['opener']}')" if dg["opener"] else ("the control that triggered it" if dg["scripted"] else "the control named by the story")
    n = dg["focusables"]
    res = []
    spec = [
        ("rule 1: first focus", "Vitest component",
         f"Given the screen is shown, when {opener} is activated by keyboard, then '{ttl}' opens and focus is on {first}, inside the dialog."),
        ("rule 2: Tab and Shift+Tab stay inside", "Vitest component",
         f"Given '{ttl}' is open with about {n} focusable controls, when Tab is pressed from the last control and Shift+Tab from the first, then focus wraps inside the dialog and never reaches the page behind it."),
        ("rule 3: Escape", "Vitest component",
         f"Given '{ttl}' is open, when Escape is pressed, then {esc}."),
        ("rule 4: focus returns to the opener", "Vitest component and Playwright",
         f"Given '{ttl}' was opened from {opener}, when it closes (button or Escape), then focus is back on that control; if the control was removed from the page, focus goes to the nearest stable element of the same area, never to the page body."),
    ]
    for i, (rule, layer, g) in enumerate(spec):
        res.append(dict(id=f"TC-{key}-K{n0 + i:02d}", rule=rule, layer=layer, gwt=g))
    return res


# ---------------------------------------------------------------- main

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--modules", required=True)
    ap.add_argument("--hf", required=True)
    ap.add_argument("--index", required=True)
    ap.add_argument("--render", required=True)
    ap.add_argument("--matrix", required=True)
    ap.add_argument("--epics", default="")
    ap.add_argument("--version", default="0.1")
    a = ap.parse_args()
    names = read_index(a.index)
    hfmap = find_hf(a.hf)
    want = set(x for x in a.epics.split(",") if x)
    results = []
    for sj in sorted(glob.glob(os.path.join(a.modules, "*", "stories", "*", "stories.json"))):
        epic = json.loads(Path(sj).read_text(encoding="utf-8"))["meta"]["epic_id"]
        if want and epic not in want:
            continue
        tr = glob.glob(os.path.join(a.modules, "*", "testcases", epic, f"TRACE-{epic}-v{a.version}.csv"))
        if not tr:
            print("no trace for", epic)
            continue
        e, counts, kt = build_epic(a.modules, hfmap, names, sj, tr[0], a.render, a.version)
        results.append((e, counts, kt))
        print(e, counts, "dialogs", len(kt))
    # matrix
    first_kind = set()
    lines = ["# Dialog keyboard matrix", "",
             "One row per dialog, drawer or pop-up of the front-end stories (found in the high-fidelity pages named by the stories). Four keyboard cases per row: K a = first focus inside, K b = Tab and Shift+Tab stay inside, K c = Escape does what the screen says, K d = focus returns to the opener. "
             "Cases run in Vitest (shared dialog component, one parametrised test); K d and every row marked real browser also run in Playwright (first dialog of each kind in the project). Escape behaviour is taken from the close or cancel control of the page and is a suggestion to confirm. Generated by `build_functional.py`; do not edit by hand.", "",
             "| Epic | Story | Screen | Dialog (page, state) | Kind | Real browser | K ids (focus in, Tab, Escape, focus back) |", "|---|---|---|---|---|---|---|"]
    n = 0
    for e, counts, kt in results:
        for s, key, sub, base, dg, n0 in kt:
            rb = "yes (first of its kind)" if dg["kind"] not in first_kind else "K04 only"
            first_kind.add(dg["kind"])
            ids = ", ".join(f"TC-{key}-K{n0 + i:02d}" for i in range(4))
            scr = dg.get("screens", "")
            lines.append(f"| {e} | {s['id']} | {cell(scr)} | {cell(dg_name(dg))} ({dg['page']}; state {dg['id'] or '-'}) | {dg['kind']} | {rb} | {ids} |")
            n += 1
    lines += ["", f"Dialogs: {n}. K cases: {4 * n}."]
    mp = Path(a.matrix)
    mp.write_text("\n".join(lines) + "\n", encoding="utf-8")
    subprocess.run([sys.executable, "-I", a.render, str(mp), "--out", str(mp.with_suffix(".html")), "--title", "Dialog keyboard matrix"], check=True, capture_output=True)
    print("matrix rows", n)


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    main()
