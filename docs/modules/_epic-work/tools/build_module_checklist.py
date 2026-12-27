#!/usr/bin/env python3
"""build_module_checklist.py - generate the module checklist and the standby sprint files.

Generic: every name, path and date is a parameter or is read from the docs folder.

    python -I build_module_checklist.py --docs <docs folder> --order PLT,CUS,CNT --date "27 Dec 2026" \
        --wf-map W9=RWD,W10=DLR [--defects <csv>]

Reads:  <docs>/modules/<CODE>/MODULE-HOME.md (first heading = module name), epics/, rtm/, testcases/*/SECURITY-*.md;
        <docs>/coverage/INTEGRATION-MATRIX-*.md (the hand-over table; IT ids are reused, never invented);
        <docs>/workflow-tests/WORKFLOW-JOURNEYS-*.md (journey ids); <docs>/security-tests/*.md (OWASP suite).
Writes: <docs>/module-checklist/MODULE-CHECKLIST.md
        <docs>/releases/planned/STANDBY-DEP-nn-A-B.md, STANDBY-MCT-<code>.md, STANDBY-REG-nn.md, STANDBY-FINAL.md
        (old STANDBY-*.md files in that folder are replaced)
Rendering to html is done separately with the renderer of the epic LLD skill.
"""
import argparse
import csv
import re
import sys
from collections import OrderedDict, defaultdict
from pathlib import Path

EPIC = re.compile(r"EPIC-([A-Z]+)-(\d+)")


def read(p):
    return Path(p).read_text(encoding="utf-8-sig")


def pick(folder, pattern):
    files = sorted(Path(folder).glob(pattern))
    if not files:
        sys.exit(f"no file {pattern} in {folder}")
    return files[-1]


def table_rows(text, first_prefix):
    for line in text.splitlines():
        if line.startswith("| " + first_prefix):
            yield [c.strip() for c in line.strip().strip("|").split("|")]


def clean(s):
    return s.replace("|", "/").replace("\n", " ").strip()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--docs", required=True)
    ap.add_argument("--order", required=True, help="module codes in build order, comma separated")
    ap.add_argument("--date", required=True)
    ap.add_argument("--wf-map", default="", help="workflow=MODULE for workflows with no owner story, e.g. W9=RWD")
    ap.add_argument("--defects", help="defect register csv (optional)")
    a = ap.parse_args()

    docs = Path(a.docs)
    root = docs.parent
    order = [c.strip() for c in a.order.split(",") if c.strip()]
    pos = {c: i for i, c in enumerate(order)}
    wfmap = dict(x.split("=") for x in a.wf_map.split(",") if "=" in x)

    # ---- modules
    mods = OrderedDict()
    for c in order:
        home = docs / "modules" / c / "MODULE-HOME.md"
        if not home.exists():
            sys.exit(f"missing {home}")
        htext = read(home)
        h1 = next(l for l in htext.splitlines() if l.startswith("# "))
        name = re.sub(r"^#\s*Module\s+" + c + r"\s*-\s*", "", h1)
        name = re.sub(r"\s*\(.*$", "", name).strip()
        epics = sorted(p.name for p in (docs / "modules" / c / "epics").iterdir() if p.is_dir())
        rtm = sorted((docs / "modules" / c / "rtm").glob("RTM-*.csv"))
        rtm_rows = 0
        for f in rtm:
            with open(f, encoding="utf-8-sig", newline="") as fh:
                rtm_rows += sum(1 for _ in csv.reader(fh)) - 1
        sec = []
        for f in sorted((docs / "modules" / c / "testcases").glob("*/SECURITY-*.md")):
            m = re.search(r"Security cases \(S\) \| (\d+)", read(f))
            ep = EPIC.search(f.name)
            sec.append((f"EPIC-{ep.group(1)}-{ep.group(2)}", int(m.group(1)) if m else 0, f.relative_to(root).as_posix()))
        func = [f.relative_to(root).as_posix() for f in sorted((docs / "modules" / c / "testcases").glob("*/FUNCTIONAL-*.md"))]
        mods[c] = dict(name=name, epic_ids=sorted({"EPIC-%s-%s" % EPIC.search(e).groups() for e in epics}),
                       rtm=[f.relative_to(root).as_posix() for f in rtm], rtm_rows=rtm_rows, sec=sec, func=func,
                       later="later-phase" in h1.lower())

    # ---- workflow journeys
    jtext = read(pick(docs / "workflow-tests", "WORKFLOW-JOURNEYS-*.md"))
    journeys = OrderedDict()
    for m in re.finditer(r"^### (W\d+) - (.+?)\n(.*?)(?=^### |\Z)", jtext, re.S | re.M):
        w, title, body = m.groups()
        jid = re.search(r"\| Journey id \| (.+?) \|", body)
        jid = jid.group(1).strip() if jid else ""
        mc = re.search(r"TC-([A-Z]+)\d+-", jid)
        mod = mc.group(1) if mc and mc.group(1) in mods else wfmap.get(w, "")
        journeys[w] = dict(title=title.strip(), id=jid if jid.startswith("TC-") else "", module=mod)

    def wmod(w):
        return journeys.get(w, {}).get("module") or wfmap.get(w, "")

    # ---- hand-overs
    mpath = pick(docs / "coverage", "INTEGRATION-MATRIX-*.md")
    hos = []
    for r in table_rows(read(mpath), "HO-"):
        hid, frm, to, iface, status, story, itest, result, ev = (r + [""] * 9)[:9]
        fm = EPIC.search(frm)
        tm = EPIC.search(to)
        if fm:
            a_mod = fm.group(1)
        elif frm.startswith("IBW"):
            w = re.search(r":\s*(W\d+)", frm)
            a_mod = wmod(w.group(1)) if w else ""
        else:
            w = re.match(r"(W\d+)\b", frm)
            a_mod = wmod(w.group(1)) if w else ""
        short = re.search(r"\b(" + "|".join(order) + r")-\d\d\b", to)
        if tm:
            b_mod = tm.group(1)
        elif short:
            b_mod = short.group(1)
        else:
            w = re.fullmatch(r"(W\d+)", to)
            b_mod = wmod(w.group(1)) if w else ""
        a_mod = a_mod if a_mod in mods else ""
        b_mod = b_mod if b_mod in mods else ""
        it = itest if itest.startswith("IT-") else ""
        if it:
            kind = "named"
        elif itest.startswith("GAP"):
            kind = "gap"
        elif "platform control" in itest:
            kind = "platform"
        elif "other epic not written" in itest:
            kind = "other-epic"
        else:
            kind = "later"
        if a_mod and b_mod and a_mod != b_mod:
            cls = "pair"
        elif a_mod and b_mod:
            cls = "internal"
        else:
            cls = "outside"
        hos.append(dict(id=hid, frm=frm, to=to, iface=iface, status=status, it=it, kind=kind, a=a_mod, b=b_mod, cls=cls, ev=ev))

    total = len(hos)
    by_cls = defaultdict(int)
    kinds = defaultdict(int)
    for h in hos:
        by_cls[h["cls"]] += 1
        kinds[h["kind"]] += 1
    pairs = OrderedDict()
    for h in hos:
        if h["cls"] == "pair":
            needs, gives = sorted((h["a"], h["b"]), key=lambda c: -pos[c])  # the later-built module needs the earlier one
            pairs.setdefault((needs, gives), []).append(h)
    ordered_pairs = sorted(pairs, key=lambda p: (max(pos[p[0]], pos[p[1]]), min(pos[p[0]], pos[p[1]])))
    dep_id = {p: f"DEP-{i + 1:02d}" for i, p in enumerate(ordered_pairs)}
    outside = [h for h in hos if h["cls"] == "outside"]
    all_it = sorted({h["it"] for h in hos if h["it"]})

    openbad = defaultdict(int)
    if a.defects and Path(a.defects).exists():
        with open(a.defects, encoding="utf-8-sig", newline="") as fh:
            for r in csv.DictReader(fh):
                m = re.match(r"^DEF-(.+)-\d{3}$", (r.get("ID") or "").strip())
                if m and (r.get("Status") or "").strip().lower() not in ("verified", "closed", "rejected") \
                        and (r.get("Severity") or "").strip()[:2].upper() in ("S1", "S2"):
                    openbad[m.group(1)] += 1

    out = docs / "module-checklist"
    plan = docs / "releases" / "planned"
    out.mkdir(parents=True, exist_ok=True)
    plan.mkdir(parents=True, exist_ok=True)
    for f in plan.glob("STANDBY-*.md"):
        f.unlink()

    def dep_file(p):
        return f"STANDBY-{dep_id[p]}-{p[0]}-{p[1]}.md"

    reg = [(f"REG-{i:02d}", order[i]) for i in range(1, len(order))]
    matrix_rel = mpath.relative_to(root).as_posix()
    journeys_rel = pick(docs / "workflow-tests", "WORKFLOW-JOURNEYS-*.md").relative_to(root).as_posix()
    owasp = sorted((docs / "security-tests").glob("OWASP-*.md"))
    owasp_rel = owasp[-1].relative_to(root).as_posix() if owasp else ""
    perf = [p for p in docs.rglob("*") if p.is_dir() and re.search(r"performance[-_ ]?(suite|tests?)", p.name, re.I)]
    perf_line = "a performance suite exists; run it in staging." if perf else \
        "no performance suite exists yet, so the full run is deferred to step S43."

    state_text = {"gap": "GAP (no IT id yet)", "platform": "platform control, proved by S tests",
                  "other-epic": "other epic not written", "later": "later phase or other side not built"}

    def ho_table(rows):
        L = ["| Hand-over | From | To | Interface | Status | IT journey or test state |", "|---|---|---|---|---|---|"]
        for h in rows:
            L.append(f"| {h['id']} | {clean(h['frm'])} | {clean(h['to'])} | {clean(h['iface'])[:140]} | {h['status']} | {h['it'] or state_text.get(h['kind'], '')} |")
        return L

    def write(name, lines):
        (plan / name).write_text("\n".join(lines) + "\n", encoding="utf-8")

    # ---- DEP files
    for p in ordered_pairs:
        rows = pairs[p]
        n, g = p
        its = sorted({h["it"] for h in rows if h["it"]})
        gaps = [h for h in rows if h["kind"] == "gap"]
        standins = [h for h in rows if h["kind"] in ("later", "other-epic")]
        plat = [h for h in rows if h["kind"] == "platform"]
        epics = sorted({"EPIC-%s-%s" % x for h in rows for x in EPIC.findall(h["frm"] + " " + h["to"])})
        L = [f"# STANDBY {dep_id[p]}: Hand-overs between {n} ({mods[n]['name']}) and {g} ({mods[g]['name']})", "",
             "Standby sprint plan. It is a plan, not a release: no release or sprint number is given until `/prd` makes it.", "",
             "## Trigger", "",
             f"- Module {n} and module {g} are both in state Built (release gate Go for the last story of each).",
             f"- `trigger_check.py` shows the row {dep_id[p]} as READY. The owner says go ahead; the status becomes `triggered`.", "",
             "## Scope", "",
             f"- Modules: {n} (needs, built later) and {g} (gives, built earlier). Hand-overs of both directions are listed.",
             f"- Hand-overs: {len(rows)} ({len(its)} with a named IT journey, {len(gaps)} gap, {len(standins)} waiting for a later phase or an unwritten epic, {len(plat)} platform controls proved by security tests). Source: `{matrix_rel}`.",
             f"- IT journeys (ids issued in the matrix; none is invented here): {', '.join(its) if its else 'none issued yet'}.",
             f"- Epics touched: {', '.join(epics)}.", "",
             "Hand-overs:", ""] + ho_table(rows) + ["", "Stand-ins to remove:", ""]
        if standins:
            L += [f"- {h['id']} ({clean(h['to'])[:90]}): the side not yet built is replaced by a stub or fixture in the journeys of the module built first; switch it off and run the real call. Matrix reason: {clean(h['ev'])[:120]}." for h in standins]
        else:
            L += ["- None named in the matrix; the Task 0 check below confirms it."]
        if gaps:
            L += ["", f"Gaps to close here ({len(gaps)} hand-overs with no IT id): " + ", ".join(h["id"] for h in gaps) +
                  ". Each needs an IT journey or a recorded reason; the id is issued by re-issuing the integration matrix, not in this file."]
        L += ["", "## Work", "",
              f"1. Task 0 baseline: the whole suites of {n} and {g} run green before any change (unit, API, access, S security, journeys).",
              "2. Tests first: write the IT journeys named above and the journeys for the gap hand-overs; they fail for the right reason.",
              "3. Build the missing glue (interface calls, events, screen links) for the listed hand-overs and remove the stand-ins above.",
              "4. Closing regression: both module suites again, plus the W journeys that cross this pair.",
              "5. RTM: record the IT results in both RTM files (`maintain-rtm`); update the integration matrix.",
              "6. Release gate: defect gate (no open S1 or S2 in either module).", "",
              "## Exit", "",
              "- Every IT journey above passes in the test environment; no stand-in of the list is left on.",
              "- Every gap hand-over has an IT journey that passes or an owner-accepted reason with a date.",
              f"- No open S1 or S2 defect in {n} or {g}.", "",
              "## Status", "", f"standby (planned {a.date}). Triggered: -. Done: -."]
        write(dep_file(p), L)

    # ---- MCT files
    for i, c in enumerate(order):
        m = mods[c]
        earlier = order[:i]
        later = order[i + 1:]
        wlist = [(w, j) for w, j in journeys.items() if j["module"] == c]
        deps_c = [p for p in ordered_pairs if c in p]
        with_earlier = sorted({h["it"] for p in deps_c for h in pairs[p] if h["it"] and (set(p) - {c}) <= set(earlier)})
        waits = [dep_id[p] for p in deps_c if (set(p) - {c}) & set(later)]
        ext = [h for h in outside if c in (h["a"], h["b"])]
        ext_it = sorted({h["it"] for h in ext if h["it"]})
        s_total = sum(s[1] for s in m["sec"])
        L = [f"# STANDBY MCT-{c}: Module completion testing of {c} ({m['name']})", "",
             "## Trigger", "",
             f"- Module {c} is in state Built (every story built, last release gate Go).",
             "- The owner says go ahead; `/prd` turns this file into a release with its sprint numbers.", "",
             "## Scope", "",
             f"- Epics: {', '.join(m['epic_ids'])}." + (" Later-phase module: behaviour is back end only." if m["later"] else ""),
             f"- Functional re-run from the RTM: {m['rtm_rows']} RTM rows in {len(m['rtm'])} files (" + ", ".join(f"`{f}`" for f in m["rtm"]) + ").",
             "- Functional test files: " + (", ".join(f"`{f}`" for f in m["func"]) or "none (no functional file for this module in the test cases folder; the RTM rows above are the source)") + ".",
             f"- Workflow journeys owned by this module (one browser journey per workflow, from `{journeys_rel}`): " +
             (", ".join(f"{w} ({j['id'] or 'no journey id yet'})" for w, j in wlist) or "none owned; the module is exercised by journeys of other modules") + ".",
             f"- Integration journeys with modules that already exist ({', '.join(earlier) if earlier else 'none: first module'}): {', '.join(with_earlier) or 'none issued yet'}. Journeys with later modules wait for their dependency rows: {', '.join(waits) or 'none'}.",
             f"- Outside-system IT journeys (against stand-ins): {', '.join(ext_it) or 'none'}. Outside-system hand-overs of this module in the matrix: {len(ext)}.",
             "- Access pack: every role and demo account of the test-data index against every API route and screen of the module (allowed and refused), with tenant isolation checks.",
             f"- Security: every S case of the module ({s_total} cases in {len(m['sec'])} files: " + ", ".join(f"{e} {n} (`{f}`)" for e, n, f in m["sec"]) +
             f"); the OWASP web probes of `{owasp_rel}` for the routes of this module; static analysis and dependency audit (`run-tests`, mode `mct`).",
             "- UX suite of all screens built so far (`check-hf-fidelity`): a failing test, or an accepted difference without a recorded decision, blocks.",
             "- Coming soon register of the module: open lines counted; a line pointing at a module not yet built keeps the module at Completion-tested at best.",
             "- Defect gate: no open S1 or S2 of the module; every open S3 has a release and sprint in the register; no S3 raised by a security or workflow test.",
             "- Performance smoke of the heaviest scenarios in staging when a staging environment exists (results indicative while staging is smaller than production)." +
             ("" if perf else " No performance suite exists yet: only the smoke is planned here; the full run is deferred to step S43."), "",
             "## Work", "",
             "1. Task 0 baseline: freeze the build, record the suite results of the module.",
             "2. Re-run the functional tests from the RTM; log every failure as a defect with a severity.",
             "3. Run the workflow and integration journeys and the access pack.",
             "4. Run the S cases, the OWASP probes, static analysis and dependency audit.",
             "5. Run the UX suite and the performance smoke.",
             "6. RTM check (`maintain-rtm --require-security`), coverage check, defect gate.",
             "7. Release gate; run `trigger_check.py --defects`; set the module to Completion-tested; revisit the checklist.", "",
             "## Exit", "",
             "- Functional, workflow, integration, access, UX and security tests pass; RTM and coverage checks pass.",
             "- No open S1 or S2 defect; every open S3 planned.",
             "- State Completion-tested recorded in the checklist; the regression release of this module is triggered where it applies.", "",
             "## Status", "", f"standby (planned {a.date}). Triggered: -. Done: -."]
        write(f"STANDBY-MCT-{c}.md", L)

    # ---- REG files
    for rid, after in reg:
        earlier = order[:pos[after]]
        deps_after = [p for p in ordered_pairs if after in p and (set(p) - {after}) <= set(earlier)]
        its = sorted({h["it"] for p in deps_after for h in pairs[p] if h["it"]})
        L = [f"# STANDBY {rid}: Regression release after module {after} ({mods[after]['name']})", "",
             "## Trigger", "",
             f"- Module {after} becomes Completion-tested (after STANDBY-MCT-{after}). `trigger_check.py` shows {rid} as DUE.",
             "- A regression release is never skipped and never merged into a feature release.", "",
             "## Scope", "",
             f"- Whole suites of every earlier module: {', '.join(earlier)} (unit, API, access, S security cases, journeys, W and IT journeys). S cases in these modules: {sum(s[1] for c in earlier for s in mods[c]['sec'])}.",
             f"- Journeys that cross module {after} and the earlier modules ({len(deps_after)} dependency rows: {', '.join(dep_id[p] for p in deps_after) or 'none'}); IT ids: {', '.join(its) or 'none issued yet'}.",
             f"- Security: the S cases of the earlier modules and the OWASP web probes of `{owasp_rel}` against the current build.",
             "- UX suite of all screens built so far.",
             "- Open-defect gate: no open S1 or S2 in any earlier module; a security control that regresses is a defect of S1 or S2.",
             "- Performance smoke in staging when a staging environment exists." + ("" if perf else " No performance suite exists yet; full run deferred to step S43."),
             "- No new feature. The first run fixes the baseline.", "",
             "## Work", "",
             "1. Task 0: tag the build under test and record the baseline of the suites.",
             "2. Run the automated suites listed in Scope on the current build.",
             f"3. Triage every failure as a defect with a severity; S1 and S2 block the client UAT of {after}.",
             "4. Fix in a defect sprint if needed; re-run the failed suites.",
             "5. RTM and checklist updated; release gate.", "",
             "## Exit", "",
             f"- All suites of {', '.join(earlier)} pass on the build that contains {after}.",
             "- No open S1 or S2 in those modules; every open S3 has a plan.", "",
             "## Status", "", f"standby (planned {a.date}). Triggered: -. Done: -."]
        write(f"STANDBY-{rid}.md", L)

    # ---- FINAL
    L = ["# STANDBY FINAL: Whole-system release before go-live", "",
         "## Trigger", "",
         "- Every module is Complete (no `waiting`, `ready` or `triggered` dependency row) and the last regression release is done.", "",
         "## Scope", "",
         f"- All W journeys ({len(journeys)}: {', '.join(journeys)}) and the business workflow chains, from `{journeys_rel}`.",
         f"- All IT journeys issued in the integration matrix ({len(all_it)}): {', '.join(all_it)}.",
         f"- The whole security suite: every S case of all modules ({sum(s[1] for m in mods.values() for s in m['sec'])} cases) and the whole OWASP web probe suite (`{owasp_rel}`).",
         "- Static analysis and dependency audit of the whole code base.",
         f"- Full performance run in staging (workload, thresholds and profiles of the performance test skill): {perf_line} Staging smaller than production makes results indicative.",
         "- Go-live defect gate: 0 open S1 and S2; every open S3 listed and accepted by the owner.",
         "- The list of CR-baseline work (`maintain-rtm`) is attached to the release notes.", "",
         "## Work", "",
         "1. Task 0: freeze the release candidate; baseline of all suites.",
         "2. Run all W and IT journeys, the security and OWASP suites, static analysis and dependency audit.",
         "3. Run the performance run in staging when the suite exists.",
         "4. Triage, fix, re-run; RTM complete; checklist shows every module Complete.",
         "5. Release gate and owner sign-off for go-live.", "",
         "## Exit", "",
         "- All journeys and suites pass; defect gate as above; owner accepts the open S3 list.", "",
         "## Status", "", f"standby (planned {a.date}). Triggered: -. Done: -."]
    write("STANDBY-FINAL.md", L)

    # ---- CHECKLIST
    C = ["# Module checklist", "",
         f"Master list of modules, dependencies and regression releases, generated {a.date} by `build_module_checklist.py`. It is read by `trigger_check.py` (skill plan-module-completion v1.3).", "",
         "## 1. How to read", "",
         "- Build order: " + " > ".join(order) + ". Customer first; administration back-end APIs are phase 1, administration screens phase 2; the last modules are the later phase.",
         "- State of every module today: Mapped (epics, stories, LLD, sub-tasks, test cases and RTM exist; nothing is built). Dates stay empty until a release gate is passed.",
         "- A dependency row is one pair of modules with hand-overs. Needs is the module built later, Gives the module built earlier; hand-overs of both directions are in its standby file.",
         "- Standby files are plans in `docs/releases/planned/`; no release or sprint number is given until `/prd` makes it.", "",
         "## 2. Modules", "",
         "| Code | Module | State | Built | Completion tested | Complete | Open re-tests | Open S1/S2 |",
         "|---|---|---|---|---|---|---|---|"]
    for c in order:
        ds = [dep_id[p] for p in ordered_pairs if c in p]
        C.append(f"| {c} | {mods[c]['name']} | Mapped | - | - | - | none yet (nothing built); {len(ds)} dependency rows; MCT file STANDBY-MCT-{c}.md | {openbad.get(c, 0)} |")
    C += ["", "## 3. Dependencies", "",
          "| ID | Needs | Gives | Hand-overs | IT journeys | Standby sprint | Status |", "|---|---|---|---|---|---|---|"]
    for p in ordered_pairs:
        rows = pairs[p]
        its = sorted({h["it"] for h in rows if h["it"]})
        C.append(f"| {dep_id[p]} | {p[0]} | {p[1]} | {len(rows)} | {(', '.join(its)) if its else 'none issued'} | {dep_file(p)} | waiting |")
    C += ["", "## 4. Regression releases", "",
          "| ID | After module | Scope | Standby file | Status |", "|---|---|---|---|---|"]
    for rid, after in reg:
        C.append(f"| {rid} | {after} | Whole suites of {', '.join(order[:pos[after]])}: functional, S security, OWASP, W and IT journeys, UX; no new feature | STANDBY-{rid}.md | standby |")
    C.append("| FINAL | ALL | Whole system before go-live: all W and IT journeys, security and OWASP suites, staging performance (" +
             ("run" if perf else "deferred to step S43, no performance suite yet") + "), go-live defect gate | STANDBY-FINAL.md | standby |")
    C += ["", "## 5. Hand-over accounting", "",
          f"The integration matrix lists {total} hand-overs (`{matrix_rel}`). They are grouped here:", "",
          "| Group | Hand-overs | Where it is planned |", "|---|---|---|",
          f"| Between two different modules | {by_cls['pair']} | the {len(ordered_pairs)} dependency rows above |",
          f"| Inside one module (epic to epic) | {by_cls['internal']} | the MCT file of that module |",
          f"| To an outside system, a library or a function (not a module) | {by_cls['outside']} | the MCT file of the module that owns the step |",
          f"| Total | {total} | |", "",
          "| Integration test state (all hand-overs) | Count |", "|---|---|",
          f"| Named IT id (reused from the matrix) | {kinds['named']} |", f"| Gap (no IT id yet) | {kinds['gap']} |",
          f"| Later phase or other side not built | {kinds['later']} |", f"| Other epic not written | {kinds['other-epic']} |",
          f"| Platform control proved by security tests | {kinds['platform']} |", "",
          "## 6. Related documents", "",
          f"- Integration matrix: `{matrix_rel}`; the gap list is in the same folder.",
          f"- Workflow journeys: `{journeys_rel}`.", f"- OWASP web probes: `{owasp_rel}`.",
          "- Standby plans: `docs/releases/planned/`.", "- Skill: plan-module-completion."]
    (out / "MODULE-CHECKLIST.md").write_text("\n".join(C) + "\n", encoding="utf-8")

    # ---- checks
    print(f"modules {len(mods)}, hand-overs {total}, pair rows {len(ordered_pairs)} ({by_cls['pair']} hand-overs), internal {by_cls['internal']}, outside {by_cls['outside']}")
    print(f"standby files: DEP {len(ordered_pairs)}, MCT {len(order)}, REG {len(reg)}, FINAL 1")
    matrix_its = set(re.findall(r"IT-[A-Z0-9]+-[A-Z0-9]+-\d\d", read(mpath)))
    cited = set()
    for f in list(plan.glob("STANDBY-*.md")) + [out / "MODULE-CHECKLIST.md"]:
        cited |= set(re.findall(r"IT-[A-Z0-9]+-[A-Z0-9]+-\d\d", read(f)))
    bad = cited - matrix_its
    print("IT ids cited:", len(cited), "of", len(matrix_its), "in matrix; not in matrix:", sorted(bad))
    if bad:
        sys.exit(1)


if __name__ == "__main__":
    main()
