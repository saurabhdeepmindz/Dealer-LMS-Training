# -*- coding: utf-8 -*-
"""Shared builder of the epic LLDs of module CUS (EPIC-CUS-05, 06, 07). Same shape as build_lld_plt01.py, but the
sections are fed by a data module (lld_cus0N_data.py) so that sub-task ids, the register, section 7a and the counts
cannot disagree with the slice tables.

Data module contract (all plain python):
  EPIC (dict): id, short, folder, title, name (file name part), stories_json, out_dir, subtitle
  SEC1 (list of (item, value)) extra rows of the section 1 table
  APPROACH (list of str)
  SCAFFOLD (list of (item, what, action, why))
  HINTS (list of (story hint, class here, reason))
  CITED (list of (class, from LLD, status, how used here, stand-in))
  PLT_USED (list of (platform class, how this epic uses it))
  MISSING (list of (request, why, suggested place))
  ARCH (mermaid text), LIFE (list of (heading, mermaid text)), FE_FOLDERS (str)
  TABLES (list of (table, lib, columns, rule, criteria))   RW (list of (story, reads, writes))
  SLICES: dict no -> dict(title, story=no, layer, phase2, note, rows, steps, seq, hf)
     row = R(path, cls, meths, st, kind, crits, contract, act, use)
  CONTRACTS (rows), CONTROLS (dict criterion short id -> (class, method, story no, reuse or None, text or None))
  NA (dict code -> reason), NEEDS, NEEDED_BY, RISKS, ORDER, TESTS_EXTRA, OPEN, HISTORY
"""
import json, re, sys
from pathlib import Path


def R(path, cls, meths, st, kind="BE", crits="", contract="", act="new", use=""):
    return dict(path=path, cls=cls, meths=meths, st=st, kind=kind,
                crits=[c.strip() for c in crits.split(",") if c.strip()], contract=contract, act=act, use=use)


NA_TITLE = {
    "A01": "Who may do what", "A02": "Protection of sensitive data and secrets", "A03": "Untrusted input",
    "A04": "Flaws in the flow itself", "A05": "Settings and defaults", "A06": "Libraries and their versions",
    "A07": "Sign-in, session, passwords", "A08": "Integrity of files, updates and data in transit",
    "A09": "Audit and logging", "A10": "Calls to other addresses made on a user's behalf",
}


def esc(t):
    return str(t).replace("|", "/").replace("\n", " ")


def norm(path):
    p = path
    if re.match(r"^(backend|frontend|docs|source-code)/", p):
        return p.replace("source-code/", "")
    if re.match(r"^(libs|apps|config|migrations|tests|resources)/", p):
        p = "backend/" + p
    elif re.match(r"^(src|tests-fe)/", p):
        p = "frontend/" + p
    return p


def build(D, root):
    E = D.EPIC
    ROOT = Path(root)
    STORIES = json.load(open(ROOT / E["stories_json"], encoding="utf-8"))
    OUT = ROOT / E["out_dir"] / f"LLD-{E['id']}-{E['name']}-v0.1.md"
    OUT.parent.mkdir(parents=True, exist_ok=True)
    short = E["short"]
    stories = {int(s["id"][-3:]): s for s in STORIES["stories"]}
    # ---- criteria from the stories
    crit_code, crit_text, crit_story = {}, {}, {}
    n_ac_total = 0
    n_ac_sec = 0
    for no, s in stories.items():
        for a in s["ac"]:
            n_ac_total += 1
            cid = a[1].replace("{blue}", "")
            if cid.startswith("AC-SEC"):
                n_ac_sec += 1
        for k, v in s.get("owasp", {}).items():
            k = k.replace("{blue}", "")
            crit_code[k] = v[0]
        for a in s["ac"]:
            cid = a[1].replace("{blue}", "")
            if cid.startswith("AC-SEC") and cid not in crit_text:
                crit_text[cid] = re.sub(r"^\{blue\}", "", a[2])
                crit_story[cid] = no
    all_crit = sorted(crit_code)
    # ---- rows and ids
    rows = []
    seen = set()
    for sno in sorted(D.SLICES):
        sl = D.SLICES[sno]
        cnt = {}
        for r in sl["rows"]:
            key = (r["st"], r["kind"])
            cnt[key] = cnt.get(key, 0) + 1
            sid = f"ST-{short}-{r['st']:03d}-{r['kind']}-{cnt[key]:02d}"
            assert sid not in seen, sid
            seen.add(sid)
            rr = dict(r)
            rr.update(slice=sno, id=sid, path=norm(r["path"]))
            rows.append(rr)
    for r in rows:
        assert r["st"] in stories, f"unknown story {r['st']}"
    # every story in a slice
    covered = {r["st"] for r in rows} | {sl.get("story") for sl in D.SLICES.values()}
    missing_story = [n for n in stories if n not in covered]
    assert not missing_story, f"stories not in a slice: {missing_story}"
    # ---- platform register (to check Reuse names)
    plt_md = (ROOT / "docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md").read_text(encoding="utf-8")
    a = plt_md.index("### Platform security classes (reuse register)")
    b = plt_md.index("\n## 4. Architecture")
    plt_classes = set(re.findall(r"^\| ([A-Z][A-Za-z0-9]+) \| `", plt_md[a:b], re.M))
    for cls, _ in D.PLT_USED:
        assert cls in plt_classes, f"{cls} is not in the PLT-01 register"
    # ---- controls
    controls = {}
    for sc, v in D.CONTROLS.items():
        cid = "AC-SEC-CUS-" + sc
        cls, meth, sno, reuse, text = v
        assert cid in crit_code, f"{cid} unknown"
        if reuse and not reuse.startswith("New"):
            for pc in re.findall(r"[A-Z][A-Za-z0-9]+", reuse.split("(")[0].replace("Reuse", "")):
                if pc not in ("and", "or"):
                    assert pc in plt_classes, f"{cid}: reuse {pc} not in PLT-01 register"
        cand = [r for r in rows if r["cls"] == cls and r["st"] == sno] or [r for r in rows if r["cls"] == cls]
        assert cand, f"{cid}: class {cls} has no row"
        controls[cid] = (cand[0], meth, reuse, text)
    miss = set(all_crit) - set(controls)
    extra = set(controls) - set(all_crit)
    assert not miss, f"criteria without a control: {sorted(miss)}"
    assert not extra, f"controls without a criterion: {sorted(extra)}"
    # method must be named in the class row methods or be an identifier
    for cid, (r, m, reuse, text) in controls.items():
        assert re.match(r"^[A-Za-z_]\w*$", m), (cid, m)

    classes = sorted({r["cls"] for r in rows})
    reg = [r for r in rows if r["use"]]

    def count(k): return sum(1 for r in rows if r["kind"] == k)
    logic_rows = [r for r in rows if r["kind"] in ("BE", "FE") and not r["meths"].startswith("(")
                  and "up, down" not in r["meths"] and r["act"] != "keep"]

    L = []
    w = L.append
    w(f"# LLD · {E['id']} {E['title']}")
    w("")
    w(f"**Version 0.1** · {E.get('date', '27 Dec 2026')} · Draft for review · Pass 1 (design only; pseudo-code comes after acceptance)  ")
    w("Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.")
    w("")
    w("[TOC]")
    w("")
    # ---- 1
    w("## 1. Purpose, scope, status")
    w("")
    w(E["purpose"])
    w("")
    w("| Item | Value |")
    w("|---|---|")
    for k, v in D.SEC1:
        w(f"| {k} | {esc(v) if '{blue}' not in v else v.replace('|', '/')} |")
    w("| Status | Draft v0.1 for review |")
    w("")
    w("**Documents that do not exist yet.** There is **no coding and documentation standard** and **no foundation data model** in this project (those pipeline steps were deferred). So: (1) the limits of this LLD are taken from the skill, **250 lines per class and 30 lines per method**; (2) the trace tags and class block rules are those of the skill; (3) the data this epic needs is listed in the short table of section 5, marked {blue}Suggested - to confirm{/blue}, and moves into the foundation data model when that step is done.")
    w("")
    w("**Paths.** Back-end paths start at `source-code/backend`, front-end paths at `source-code/frontend`, and `docs/` at the repository root. Admin screens are phase 2; back-end slices are phase 1. The platform security classes are those of the reuse register of LLD-EPIC-PLT-01; this LLD names them and does not redesign them.")
    w("")
    # ---- 2
    w("## 2. Approach in plain words")
    w("")
    for x in D.APPROACH:
        w(f"- {x}")
    w("- **Reuse first.** Security controls come from the platform register of LLD-EPIC-PLT-01 (guards, pipe, idempotency, transaction helper, audit, error body, headers, outside-call client, signer). Only what is specific to this epic is written here.")
    w("- **Thin controllers, small classes.** A controller has a route, a guard, a DTO and one service call (B4); a class stays within 250 lines and a method within 30.")
    w("- **One owner per class.** A class that another epic owns is cited with its LLD, and a stand-in port is named when that LLD or the code does not exist yet (section 3.4, section 8). Nothing blocks.")
    w("- **Wording.** This is the secure coding baseline; nothing here claims a standard or certificate. The tenant is written \"the tenant\"; stage names are Awareness, Education and Assessment.")
    w("")
    # ---- 3
    w("## 3. Reuse and change register")
    w("")
    w("### 3.1 What exists in the source today")
    w("")
    w("| Item | What is there | Action | Why |")
    w("|---|---|---|---|")
    for x in D.SCAFFOLD:
        w("| " + " | ".join(esc(c) if "{blue}" not in c else c.replace("|", "/") for c in x) + " |")
    w("")
    w("### 3.2 Platform and domain")
    w("")
    w(D.PLATFORM_DOMAIN)
    w("")
    w("### 3.3 Story hint and class name")
    w("")
    w("The stories name classes in their hints. Where this LLD uses another name, folder or owner, the table says why. Nothing else changes.")
    w("")
    w("| Story hint | Class in this LLD | Reason |")
    w("|---|---|---|")
    for x in D.HINTS:
        w("| " + " | ".join(esc(c) for c in x) + " |")
    w("")
    w("### 3.4 Classes cited from other epics")
    w("")
    w("A class owned by another epic is not designed here. Where the owner LLD does not exist yet, the table gives the owner by the contract rule (the story that owns a contract owns its service) and the stand-in used until it exists.")
    w("")
    w("| Class | Owner LLD | Status | How this epic uses it | Stand-in until it exists |")
    w("|---|---|---|---|---|")
    for x in D.CITED:
        w("| " + " | ".join(esc(c) if "{blue}" not in c else c.replace("|", "/") for c in x) + " |")
    w("")
    w("### 3.5 Platform security classes used (from LLD-EPIC-PLT-01)")
    w("")
    w("| Platform class | How this epic uses it |")
    w("|---|---|")
    for cls, how in D.PLT_USED:
        w(f"| {cls} | {esc(how)} |")
    w("")
    w("### 3.6 Platform class missing (requests to the owner)")
    w("")
    if D.MISSING:
        w("| Request | Why | Suggested place |")
        w("|---|---|---|")
        for x in D.MISSING:
            w("| " + " | ".join(c.replace("|", "/") for c in x) + " |")
    else:
        w("None.")
    w("")
    w("### 3.7 Classes of this epic that other epics use (register)")
    w("")
    w("Names, folders and methods are stable. Columns: class, folder, methods, how another epic uses it, sub-task.")
    w("")
    w("| Class | Folder | Methods | How another epic uses it | Sub-task |")
    w("|---|---|---|---|---|")
    if reg:
        for r in reg:
            w(f"| {r['cls']} | `{r['path'].rsplit('/', 1)[0]}/` | {esc(r['meths'])} | {esc(r['use'])} | {r['id']} |")
    else:
        w("| none | - | - | No other epic calls a class of this epic. | - |")
    w("")
    # ---- 4
    w("## 4. Architecture")
    w("")
    w("### 4.1 Back-end layers and classes")
    w("")
    w("```mermaid")
    w(D.ARCH.strip())
    w("```")
    w("")
    w(D.ARCH_NOTE)
    w("")
    n = 2
    for head, mer in D.LIFE:
        w(f"### 4.{n} {head}")
        w("")
        w("```mermaid")
        w(mer.strip())
        w("```")
        w("")
        n += 1
    w(f"### 4.{n} Front-end folders")
    w("")
    w(D.FE_FOLDERS)
    w("")
    # ---- 5
    w("## 5. Data")
    w("")
    w("The foundation data model does not exist yet (step deferred). {blue}Suggested - to confirm: the tables this epic needs, to be merged into the foundation data model later. Every tenant-owned table has `tenant_id` (T1) and a row-level policy added by `TenantPolicyBuilder.apply` (LLD-EPIC-PLT-01).{/blue}")
    w("")
    if D.TABLES:
        w("{blue}")
        w("")
        w("| Table | Library (owner) | Main columns | Rule | Criteria |")
        w("|---|---|---|---|---|")
        for t in D.TABLES:
            w("| " + " | ".join(esc(x) for x in t) + " |")
        w("")
        w("{/blue}")
        w("")
    w("Read and write per story (tables of other epics are read only, through a port):")
    w("")
    w("| Story | Reads | Writes |")
    w("|---|---|---|")
    for x in D.RW:
        w("| " + " | ".join(esc(c) for c in x) + " |")
    w("")
    # ---- 6
    w("## 6. Slices")
    w("")
    beC, feC, inC = count("BE"), count("FE"), count("IN")
    w(f"{len(D.SLICES)} slices, {len(rows)} files (sub-tasks), {len(classes)} classes. A slice is one story, with its classes; front-end slices are per screen group and list the high-fidelity (HF) screens and states. Sub-task kinds: **BE** back-end code ({beC}), **FE** front-end code ({feC}), **IN** infrastructure, rule and document items ({inC}). A migration is listed as a class named `<Name>Migration` so that it has an ID. A repository folder (`contract.ts`, `database.ts`, `index.ts`) has one ID. A file that several stories touch has one ID per story, the first `new`, the others `extend`. Each class is planned within 250 lines and each method within 30 lines.")
    w("")
    if getattr(D, "FE_FOUNDATION", None):
        w("### 6.0 Front-end foundation used by every screen slice")
        w("")
        w(D.FE_FOUNDATION)
        w("")
    for sno in sorted(D.SLICES):
        sl = D.SLICES[sno]
        st = stories[sl["story"]]
        crs = sorted({c for r in rows if r["slice"] == sno for c in r["crits"]})
        tag = " (phase 2)" if sl.get("phase2") else ""
        w(f"### Slice {sno}: {sl['title']}{tag} (US-{short}-{sl['story']:03d})")
        w("")
        scr = ", ".join(st.get("screens", [])) or "none"
        w(f"Story: {re.sub(chr(123)+'blue'+chr(125), '', st['name'])}. Type: {st['type']}. Size: {st['size']}. Screens: {scr}. Criteria served: " + (", ".join(crs) if crs else "none") + " (AC-SEC-CUS-nn).")
        w("")
        if sl.get("note"):
            w(sl["note"])
            w("")
        if sl.get("hf"):
            w("HF screens and states: " + sl["hf"]["states"])
            w("")
            w("| HF block | Component (feature folder) | Notes |")
            w("|---|---|---|")
            for x in sl["hf"]["blocks"]:
                w("| " + " | ".join(esc(c) for c in x) + " |")
            w("")
        w("| Sub-task | File | Class: methods | Criteria | Contract | Action |")
        w("|---|---|---|---|---|---|")
        for r in [x for x in rows if x["slice"] == sno]:
            w(f"| {r['id']} | `{r['path']}` | {r['cls']}: {esc(r['meths'])} | {', '.join(r['crits']) or '-'} | {r['contract'] or 'none'} | {r['act']} |")
        w("")
        if sl.get("steps"):
            w("Steps of the main methods (control steps are marked **control**):")
            w("")
            w("| Method | Steps | Depends on |")
            w("|---|---|---|")
            for m, steps, dep in sl["steps"]:
                w(f"| {m} | {esc(steps)} | {esc(dep)} |")
            w("")
        if sl.get("seq"):
            w(sl["seq_title"] if sl.get("seq_title") else "Sequence:")
            w("")
            w("```mermaid")
            w(sl["seq"].strip())
            w("```")
            w("")
    # ---- 7
    w("## 7. Contract ownership")
    w("")
    w("| Contract | Owner story | Use in this epic |")
    w("|---|---|---|")
    for x in D.CONTRACTS:
        w("| " + " | ".join(esc(c) for c in x) + " |")
    w("")
    # ---- 7a
    w("## 7a. Security controls (OWASP control table)")
    w("")
    nc = len(controls)
    w(f"One row per control, grouped under A01 to A10. All {nc} security criteria of the epic's stories are here. A code that does not apply shows N/A with its reason. Every row says `Reuse <platform class> (LLD-EPIC-PLT-01)` or `New`; the Class.method and sub-task are those of this epic's own slice that calls or configures the platform class.")
    w("")
    w("| Code | Control (plain words) | Story or contract | Class.method | Sub-task | Epic criterion | Reuse or new |")
    w("|---|---|---|---|---|---|---|")
    by_code = {}
    for cid in all_crit:
        by_code.setdefault(crit_code[cid], []).append(cid)
    for code in [f"A{i:02d}" for i in range(1, 11)]:
        if code in by_code:
            for cid in by_code[code]:
                r, m, reuse, text = controls[cid]
                t = text
                if not t:
                    t = crit_text[cid]
                    t = re.sub(r"^Given\s+", "", t).strip()
                    t = re.sub(r",?\s+then\s+", " : ", t, count=1)
                    t = re.sub(r",?\s+when\s+", " - when ", t, count=1)
                    t = t[:1].upper() + t[1:]
                    if len(t) > 230:
                        t = t[:227].rsplit(" ", 1)[0] + " ..."
                last = (reuse if (reuse and reuse.startswith("New")) else (f"Reuse {reuse} (LLD-EPIC-PLT-01)" if reuse else "New"))
                w(f"| {code} | {esc(t)} | US-{short}-{crit_story[cid]:03d} | {r['cls']}.{m} | {r['id']} | {cid} | {last} |")
        else:
            reason = D.NA[code]
            assert len(reason) >= 8
            w(f"| {code} | {esc(getattr(D, 'NA_TITLE', NA_TITLE)[code])} | none | N/A | none | none | Not applicable: {esc(reason)} |")
    w("")
    w("The classes of the rows above that read Reuse are those of the platform register (section 3.5). Rows that say New are listed in section 3.7 or in the slice that adds them.")
    w("")
    # ---- 8
    w("## 8. Integration and Dependencies")
    w("")
    w("### 8.1 What this epic needs from others")
    w("")
    w("| Need | Status | Where used | How reached | Stand-in until it exists |")
    w("|---|---|---|---|---|")
    for x in D.NEEDS:
        w("| " + " | ".join(esc(c) if "{blue}" not in c else c.replace("|", "/") for c in x) + " |")
    w("")
    w("### 8.2 What other epics need from this one")
    w("")
    w(D.NEEDED_BY)
    w("")
    w("### 8.3 Risks")
    w("")
    w("| Risk | Effect | Answer |")
    w("|---|---|---|")
    for x in D.RISKS:
        w("| " + " | ".join(esc(c) if "{blue}" not in c else c.replace("|", "/") for c in x) + " |")
    w("")
    # ---- 9
    w("## 9. Build order")
    w("")
    w("By dependency, not by story number (sprint allocation comes at sprint planning).")
    w("")
    w("| Step | What | Slices | Needs |")
    w("|---|---|---|---|")
    for x in D.ORDER:
        w("| " + " | ".join(esc(c) for c in x) + " |")
    w("")
    # ---- 10
    w("## 10. Test plan summary")
    w("")
    fe_states = len(STORIES.get("screens", {}))
    api_n = sum(1 for s in stories.values() if s["type"] in ("BE", "INT") for x in s["ac"] if not x[1].replace("{blue}", "").startswith("AC-SEC"))
    w(f"Counted from the stories: {len(stories)} stories, {n_ac_total} acceptance criteria of which {n_ac_sec} are security rows ({len(all_crit)} distinct AC-SEC criteria). The security tests (S) come one per criterion from the table of section 7a. {len(logic_rows)} files carry logic and get a unit test file.")
    w("")
    w("| Type | Tool | Count | Where the result goes |")
    w("|---|---|---|---|")
    w(f"| Unit (J) | Vitest, `*.spec.ts` / `*.test.tsx` beside the class | {len(logic_rows)} files | test results folder of the module |")
    w(f"| API (P) | Vitest with supertest, `backend/tests/api` | {api_n} (one per non-security criterion of the back-end and integration stories) | same |")
    w(f"| Contract (C) | contract test against `docs/openapi` | {len(STORIES['contracts'])} (one per operation owned: request, response shape, error codes) | same |")
    w(f"| Security (S) | the tests of section 7a, `backend/tests/rbac`, `backend/tests/tenancy` | {len(all_crit)} (one per criterion) | same |")
    w(f"| End-to-end (E) | Playwright, `frontend/tests/e2e` | {D.TESTS_E2E} | same |")
    w(f"| UX | `frontend/tests/ux` | {fe_states} (one per HF screen and state of the stories) | same |")
    w(f"| Workflow (WF-) and integration (IT-) journeys | the owning epics | {D.TESTS_WF} | same |")
    w("")
    w("The dedicated OWASP (O), negative-case (N) and performance (F) suites are listed by name once their skills exist: {blue}O: the criteria of section 7a; N: one per refusal row of the steps tables; F: the rate limits named in the stories{/blue}.")
    w("")
    # ---- 11
    w("## 11. Open points")
    w("")
    w("{blue}Each point has a suggested answer; none is confirmed.{/blue}")
    w("")
    w("| # | Point | Suggested answer |")
    w("|---|---|---|")
    for x in D.OPEN:
        w("| " + " | ".join(esc(c) for c in x) + " |")
    w("")
    # ---- 12
    w("## 12. Version history")
    w("")
    w("| Version | Date | Change |")
    w("|---|---|---|")
    w(f"| 0.1 | {E.get('date', '27 Dec 2026')} | First draft (pass 1) |")
    w("")
    OUT.write_text("\n".join(L), encoding="utf-8")
    print("written", OUT)
    print(f"{E['id']}: slices {len(D.SLICES)} files {len(rows)} classes {len(classes)} BE/FE/IN {beC}/{feC}/{inC} criteria {len(all_crit)} ac {n_ac_total}")
    return OUT
