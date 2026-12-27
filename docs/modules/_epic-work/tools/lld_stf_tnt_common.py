# -*- coding: utf-8 -*-
"""Builder of the epic LLDs EPIC-STF-01, EPIC-TNT-02, EPIC-TNT-01 (shape of the EPIC-PLT-01 pilot; the epics REUSE the platform security classes).
A per-epic module (lld_<epic>_data.py) holds the data; build_lld_<epic>.py calls build(module, repo_root).
Row = (path, class, methods, criteria, kind, use, extend)   criteria: 'NN-NN' or 'NN-NN=method', comma separated
"""
import json, re
from pathlib import Path

IDENT = re.compile(r"^[A-Za-z_]\w*$")


def norm(p):
    if p.startswith("source-code/"): p = p[len("source-code/"):]
    if re.match(r"^(libs|apps|config|migrations|tests|seeds|resources)/", p): p = "backend/" + p
    return p


def esc(t): return str(t).replace("|", "/")


def build(D, root):
    ROOT = Path(root)
    ST = json.load(open(ROOT / D.STORIES_PATH, encoding="utf-8"))
    OUT = ROOT / D.OUT_PATH
    EPIC = D.EPIC
    pre = "AC-SEC-" + EPIC + "-"
    stories = {int(s["id"][-3:]): s for s in ST["stories"]}
    crit_code = {}
    n_story_ac = 0
    for s in ST["stories"]:
        for a in s["ac"]:
            n_story_ac += 1
        for k, v in s.get("owasp", {}).items():
            crit_code.setdefault(k[len(pre):], v[0])
    rows, seen = [], set()
    for sno in sorted(D.S):
        assert sno in stories, f"slice {sno} is not a story"
        cnt = {}
        for r in D.S[sno]["rows"]:
            path, cls, meths, acs, kind, use, ext = r
            cnt[kind] = cnt.get(kind, 0) + 1
            sid = f"ST-{EPIC}-{sno:03d}-{kind}-{cnt[kind]:02d}"
            assert sid not in seen; seen.add(sid)
            crits = [x.split("=")[0].strip() for x in acs.split(",") if x.strip()]
            rows.append(dict(slice=sno, id=sid, path=norm(path), cls=cls, meths=meths, crits=crits, kind=kind, use=use, ext=ext))
    for sno in stories: assert sno in D.S, f"story {sno} has no slice"
    controls = []
    for c, (text, sno, cm, reuse) in D.CTRL.items():
        assert c in crit_code, f"control {c} is not a story criterion"
        cls, meth = cm.split(".")
        cand = [r for r in rows if r["slice"] == sno and r["cls"] == cls]
        assert cand, f"control {c}: class {cls} not in slice {sno}"
        assert IDENT.match(meth)
        controls.append((crit_code[c], c, text, sno, cm, cand[0]["id"], reuse))
    missing = set(crit_code) - set(D.CTRL)
    assert not missing, f"criteria without control: {sorted(missing)}"
    for sno, s in stories.items():
        for k in s.get("owasp", {}):
            c = k[len(pre):]
            if not any(c in r["crits"] for r in rows if r["slice"] == sno):
                print(f"NOTE: criterion {c} of story {sno} is not on a row of slice {sno} (only in section 7a)")

    def ac(c): return pre + c
    plat_used = {}
    for (_, c, _, sno, cm, sid, reuse) in controls:
        for m in re.findall(r"Reuse ([A-Za-z0-9_., ]+?) \(LLD-EPIC-PLT-01\)", reuse):
            for cl in [x.strip() for x in m.split(",") if x.strip()]: plat_used.setdefault(cl.split(".")[0], set()).add(sno)
    for sno, sd in D.S.items():
        for cl in sd.get("uses", []): plat_used.setdefault(cl, set()).add(sno)
    classes = sorted({r["cls"] for r in rows})
    reg = [r for r in rows if r["use"]]
    def count(k): return sum(1 for r in rows if r["kind"] == k)
    logic_rows = [r for r in rows if r["kind"] in ("BE", "FE") and not r["meths"].startswith("(") and "up, down" not in r["meths"]]
    nstates = sum(len(sd["hf"]["states"]) for sd in D.S.values() if sd.get("hf"))

    L = []; w = L.append
    w(f"# LLD · {D.EPIC_ID} {D.TITLE}"); w("")
    w("**Version 0.1** · 29 Dec 2026 · Draft for review · Pass 1 (design only; pseudo-code comes after acceptance)  ")
    w("Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.")
    w(""); w("[TOC]"); w("")
    w("## 1. Purpose, scope, status"); w("")
    w(D.PURPOSE); w("")
    w("| Item | Value |"); w("|---|---|")
    nfe = sum(1 for s in stories.values() if s["type"].startswith("FE"))
    w(f"| Stories | {len(stories)} (US-{EPIC}-001 to {len(stories):03d}): {len(stories)-nfe} back end or integration (phase 1), {nfe} front end (phase 2) |")
    w(f"| Epic criteria | {len(crit_code)} (AC-SEC-{EPIC}-nn), all placed in section 7a |")
    w(f"| Contracts | {D.CONTRACTS_LINE} |")
    w(f"| Screens | {D.SCREENS_LINE} |")
    w("| Sources read | The epic and its stories; the platform security LLD (LLD-EPIC-PLT-01, the reuse register); the project structure v0.6; the back-end and front-end scaffold; the HLD; the contract files under `docs/openapi`; the high-fidelity pages named in the stories |")
    w("| Status | Draft v0.1 for review |"); w("")
    w("**Documents that do not exist yet.** There is **no coding and documentation standard** and **no foundation data model** in this project (those pipeline steps were deferred). So: (1) the limits of this LLD are those of the skill, **250 lines per class and 30 lines per method**; (2) the tables of section 5 are {blue}Suggested - to confirm{/blue} and move into the foundation data model when that step is done.")
    w("")
    w("**Paths.** Back-end paths start at `source-code/backend`, front-end paths at `source-code/frontend`. A file-table row is one file, or one small folder unit named in the row (a repository folder holds `contract.ts`, `database.ts` and `index.ts`; a DTO row holds the request and the result class of one operation): one reserved ID per row, and the sub-task step may split it without changing the ID {blue}(point P-1){/blue}.")
    w("")
    w("## 2. Approach in plain words"); w("")
    for b in ["**Reuse first.** Every security control is taken from the platform security classes of LLD-EPIC-PLT-01 (section 3, \"Platform security classes (reuse register)\"); this LLD never redesigns them. It writes only what is specific to its own operations and screens.",
              "**Thin controllers, small classes.** A controller has a route, a permission, a DTO and one service call (B4). One class, one file; 250 lines and 30 lines per method at most. Repositories are the only code that touches the database (B5).",
              "**One owner per contract.** The story that owns a contract owns its controller and service; other epics call the service, never copy it.",
              "**Assume, never block.** Work owned by a later or parallel epic is reached through a named port with a stand-in and marked TBD-Future (section 8).",
              "**Wording.** This is the secure coding baseline; nothing here claims a standard or certificate."] + D.APPROACH_EXTRA:
        w("- " + b)
    w("")
    w("## 3. Reuse and change register"); w("")
    w("### 3.1 What exists in the source today"); w("")
    w("| Item | What is there | Action | Why |"); w("|---|---|---|---|")
    for a in D.REG_SRC: w("| " + " | ".join(esc(x) for x in a) + " |")
    w(""); w("### 3.2 Platform and domain"); w(""); w(D.PLATFORM_DOMAIN); w("")
    w("### 3.3 Story hint and class name"); w("")
    w("The stories name classes and libraries in their hints. Where this LLD uses another name, folder or library, the table says why. Nothing else changes.")
    w(""); w("| Story hint | In this LLD | Reason |"); w("|---|---|---|")
    for a in D.HINTS: w("| " + " | ".join(esc(x) for x in a) + " |")
    w(""); w("### 3.4 Platform security classes this epic reuses (from LLD-EPIC-PLT-01)"); w("")
    w("Names, folders and methods are those of the register in section 3 of LLD-EPIC-PLT-01. Nothing is added to the platform except what the open points ask for. The second column says where this epic calls or configures the class.")
    w(""); w("| Platform class | Slices that call or configure it |"); w("|---|---|")
    for cl in sorted(plat_used): w(f"| {cl} | " + ", ".join(str(x) for x in sorted(plat_used[cl])) + " |")
    w("")
    if reg:
        w("### Epic classes other epics may call (register of this epic)"); w("")
        w("Names and methods are stable once this LLD is accepted.")
        w(""); w("| Class | Folder | Methods | How another epic uses it | Sub-task |"); w("|---|---|---|---|---|")
        for r in reg: w(f"| {r['cls']} | `{r['path'].rsplit('/',1)[0]}/` | {esc(r['meths'])} | {esc(r['use'])} | {r['id']} |")
        w("")
    w("## 4. Architecture"); w("")
    w("### 4.1 Back-end layers and classes"); w("")
    w("```mermaid"); w(D.ARCH.strip("\n")); w("```"); w("")
    w(D.ARCH_NOTE); w("")
    if getattr(D, "STATE", None):
        w("### 4.2 " + D.STATE_TITLE); w(""); w("```mermaid"); w(D.STATE.strip("\n")); w("```"); w("")
    w("### 4.3 Front-end folders"); w(""); w(D.FE_FOLDERS); w("")
    w("## 5. Data"); w("")
    w("The foundation data model does not exist yet (step deferred). {blue}Suggested - to confirm: the tables this epic needs, to be merged into the foundation data model later. " + D.DATA_NOTE + "{/blue}")
    w(""); w("{blue}"); w("")
    w("| Table | Library (owner) | Main columns | Rule | Criteria |"); w("|---|---|---|---|---|")
    for t in D.TABLES: w("| " + " | ".join(esc(x) for x in t) + " |")
    w(""); w("{/blue}"); w("")
    w("Read and write per story (tables of other epics are read only):"); w("")
    w("| Story | Reads | Writes |"); w("|---|---|---|")
    for a in D.RW: w("| " + " | ".join(esc(x) for x in a) + " |")
    w("")
    w("## 6. Slices"); w("")
    w(f"A **slice is one story** (back-end slices are phase 1; front-end slices carry **(phase 2)** and list their screens, states and components). {len(D.S)} slices, {len(rows)} files (sub-tasks), {len(classes)} classes. Sub-task kinds: **BE** back-end code ({count('BE')}), **FE** front-end code ({count('FE')}), **IN** infrastructure, pipeline and document items ({count('IN')}). A migration is listed as a class named `<Name>Migration` so that it has an ID. Each class is planned within 250 lines and each method within 30 lines.")
    w("")
    for sno in sorted(D.S):
        sd = D.S[sno]; story = stories[sno]
        crs = sorted({c for r in rows if r["slice"] == sno for c in r["crits"]})
        ph = " (phase 2)" if story["phase"].endswith("2") else ""
        w(f"### Slice {sno}: {sd['title']}{ph} (US-{EPIC}-{sno:03d})"); w("")
        w(f"Story: {story['name']}. Size: {story['size']}. Contracts owned: {', '.join(story.get('owns') or []) or 'none'}. Criteria served: " + (", ".join(crs) if crs else "none") + f" (AC-SEC-{EPIC}-nn).")
        w("")
        if sd.get("note"): w(sd["note"]); w("")
        if sd.get("uses"): w("Platform classes called by this slice (LLD-EPIC-PLT-01): " + ", ".join(sd["uses"]) + "."); w("")
        if sd.get("hf"):
            hf = sd["hf"]
            w(f"High-fidelity screens: **{hf['page']}**. States: " + "; ".join(hf["states"]) + ". Stylesheet: the ported HF stylesheet of the console (`check-hf-fidelity`, foundation list); frame components `ConsoleShell` or the platform shell (point P-2).")
            w(""); w("| HF block | Component | Notes |"); w("|---|---|---|")
            for b in hf["blocks"]: w("| " + " | ".join(esc(x) for x in b) + " |")
            w("")
        w("| Sub-task | File | Class: methods | Criteria | Contract | Action |"); w("|---|---|---|---|---|---|")
        for r in [x for x in rows if x["slice"] == sno]:
            w(f"| {r['id']} | `{r['path']}` | {r['cls']}: {esc(r['meths'])} | {', '.join(r['crits'])} | {sd.get('contract_of', {}).get(r['cls'], 'none')} | {'extend' if r['ext'] else 'new'} |")
        w("")
        if sd.get("steps"):
            w("Steps of the main methods (control steps in bold words):"); w("")
            w("| Method | Steps | Depends on |"); w("|---|---|---|")
            for m, steps, dep in sd["steps"]: w(f"| {m} | {esc(steps)} | {esc(dep)} |")
            w("")
        if sd.get("seq"): w("```mermaid"); w(sd["seq"].strip("\n")); w("```"); w("")
    w("## 7. Contract ownership"); w("")
    w("| Contract | Owner story | Use in this epic |"); w("|---|---|---|")
    for a in D.CONTRACT_ROWS: w("| " + " | ".join(esc(x) for x in a) + " |")
    w("")
    na = D.NA
    w("## 7a. Security controls (OWASP control table)"); w("")
    w(f"One row per control, grouped under A01 to A10. All {len(crit_code)} criteria of the epic are here; a code with no criterion in this epic is shown as N/A with its reason. Class.method and the sub-task are those of this epic's own slice that calls or configures the class; the last column names the platform class that does the work (LLD-EPIC-PLT-01) or says New.")
    w(""); w("| Code | Control (plain words) | Story or contract | Class.method | Sub-task | Epic criterion | Reuse or new |"); w("|---|---|---|---|---|---|---|")
    allrows = [(code, c, text, f"US-{EPIC}-{sno:03d}", cm, sid, ac(c), reuse) for (code, c, text, sno, cm, sid, reuse) in controls]
    for code in [f"A{n:02d}" for n in range(1, 11)]:
        mine = sorted([r for r in allrows if r[0] == code], key=lambda r: r[1])
        for (cd, c, text, st, cm, sid, a, reuse) in mine:
            w(f"| {cd} | {esc(text)} | {st} | {cm} | {sid} | {a} | {esc(reuse)} |")
        if not mine:
            assert code in na, f"{code} needs a row or an N/A"
            w(f"| {code} | {esc(na[code][0])} | none | N/A | none | none | {esc(na[code][1])} |")
    w(""); w(D.CTRL_NOTE); w("")
    w("## 8. Integration and Dependencies"); w("")
    w("### 8.1 What this epic needs from others"); w("")
    w("| Need | Status | Where used | How reached | Stand-in until it exists |"); w("|---|---|---|---|---|")
    for a in D.DEPS: w("| " + " | ".join(x.replace("|", "/") for x in a) + " |")
    w(""); w("### 8.2 What other epics need from this one"); w(""); w(D.NEEDED_BY); w("")
    w("### 8.3 Classes cited from other epics"); w("")
    w("| Class | Owner epic and LLD | Status | Used in slice | Stand-in |"); w("|---|---|---|---|---|")
    for a in D.CITED: w("| " + " | ".join(x.replace("|", "/") for x in a) + " |")
    w(""); w("### 8.4 Risks"); w(""); w("| Risk | Effect | Answer |"); w("|---|---|---|")
    for a in D.RISKS: w("| " + " | ".join(x.replace("|", "/") for x in a) + " |")
    w("")
    w("## 9. Build order"); w("")
    w("By dependency, not by story number (sprint allocation comes at sprint planning)."); w("")
    w("| Step | What | Slices | Needs |"); w("|---|---|---|---|")
    for a in D.BUILD: w("| " + " | ".join(a) + " |")
    w("")
    w("## 10. Test plan summary"); w("")
    w(f"Counted from the stories: {len(stories)} stories, {n_story_ac} acceptance criteria ({len(crit_code)} are security criteria). The security tests (S) come one per criterion from section 7a.")
    w(""); w("| Type | Tool | Count | Where the result goes |"); w("|---|---|---|---|")
    w(f"| Unit (J) | Vitest, `*.spec.ts` beside the class | {len(logic_rows)} files (one per class with logic) | test results folder of the module |")
    w(f"| API (P) | Vitest with supertest, `backend/tests/api` | {D.N_OPS} operations (success, each error code of the contract, refusal for each other role) | same |")
    w(f"| Contract (C) | contract test against `docs/openapi` | {D.N_OPS} (one per operation) | same |")
    w(f"| Security (S) | the tests of section 7a, `tests/rbac`, `tests/tenancy` | {len(crit_code)} (one per criterion) | same |")
    w(f"| End-to-end (E) | Playwright, `tests/e2e` | {D.N_E2E} | same |")
    w(f"| UX | `tests/ux` | {nstates} (one `UX-*` case per screen and state of the front-end slices) | same |")
    w(f"| Workflow (WF-) and integration (IT-) journeys | the owning epics | {D.WF_LINE} | - |")
    w("")
    w("The dedicated OWASP (O), negative-case (N) and performance (F) suites are listed by name once their skills exist: {blue}" + D.SUITES + "{/blue}.")
    w("")
    w("## 11. Open points"); w(""); w("{blue}Each point has a suggested answer; none is confirmed.{/blue}"); w("")
    w("| # | Point | Suggested answer |"); w("|---|---|---|")
    for a in D.POINTS: w("| " + " | ".join(esc(x) for x in a) + " |")
    w("")
    w("## 12. Version history"); w(""); w("| Version | Date | Change |"); w("|---|---|---|")
    w("| 0.1 | 29 Dec 2026 | First draft (pass 1) of the epic LLD step |"); w("")
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text("\n".join(L), encoding="utf-8")
    print("written", OUT)
    print(f"slices {len(D.S)} files {len(rows)} classes {len(classes)} BE/FE/IN {count('BE')}/{count('FE')}/{count('IN')} criteria {len(crit_code)} controls {len(controls)} NA {len(na)} plat-classes {len(plat_used)} register {len(reg)}")
