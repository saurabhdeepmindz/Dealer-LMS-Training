# -*- coding: utf-8 -*-
"""Shared builder for the epic LLDs of module TEN (step S18, pass 1).
A data module (lld_ten0N_data.py) gives the content; build(cfg, root) writes the Markdown file.
The IDs, the reuse register, section 7a and the counts are made here so tables cannot disagree.
Row = (story no, path, class, methods, criteria, kind, use, extend)
  criteria: comma list of keys such as '35-01' or '33-03=validate' (the method after '=' is the one named in 7a)
  kind: BE | FE | IN ; use: one line 'how another epic uses it' (empty = not in the epic register)
"""
import json, re
from pathlib import Path

IDENT = re.compile(r"^[A-Za-z_]\w*$")
FALLBACK = "define"


def esc(t):
    return str(t).replace("|", "/")


def load_platform_register(root):
    t = (root / "docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md").read_text(encoding="utf-8")
    i = t.index("### Platform security classes (reuse register)")
    j = t.index("Classes and files for infrastructure", i)
    reg = {}
    for l in t[i:j].splitlines():
        c = [x.strip() for x in l.strip().strip("|").split("|")]
        if len(c) >= 5 and c[0] not in ("Class", "---") and not c[0].startswith("**"):
            reg[c[0]] = dict(folder=c[1], methods=c[2], use=c[3], sub=c[4])
    return reg


def build(cfg, root):
    root = Path(root)
    PLT = load_platform_register(root)
    ST = json.load(open(root / f"docs/modules/TEN/stories/{cfg.EPIC_DIR}/stories.json", encoding="utf-8"))
    stories = {int(s["id"][-3:]): s for s in ST["stories"]}
    pre = f"AC-SEC-{cfg.SHORT}-"
    # criteria of the stories, with codes
    crit_text, crit_code, crit_story = {}, {}, {}
    n_ac = 0
    for sno, s in sorted(stories.items()):
        for a in s["ac"]:
            n_ac += 1
            if a[1].startswith("AC-SEC"):
                k = a[1][len(pre):]
                crit_text[k] = a[2]
                crit_story.setdefault(k, []).append(sno)
        for key, v in s.get("owasp", {}).items():
            crit_code[key[len(pre):]] = v[0]
    assert set(crit_text) == set(crit_code), (set(crit_text) ^ set(crit_code))
    # rows
    rows, seen = [], set()
    for sno in sorted(cfg.S):
        sd = cfg.S[sno]
        cnt = {}
        for r in sd["rows"]:
            st, path, cls, meths, acs, kind, use, ext = r
            cnt[(st, kind)] = cnt.get((st, kind), 0) + 1
            sid = f"ST-{cfg.SHORT}-{st:03d}-{kind}-{cnt[(st, kind)]:02d}"
            assert sid not in seen, sid
            seen.add(sid)
            crits, over = [], {}
            for tok in [x.strip() for x in acs.split(",") if x.strip()]:
                if "=" in tok:
                    k, m = tok.split("=")
                    over[k] = m
                    crits.append(k)
                else:
                    crits.append(tok)
            for k in crits:
                assert k in crit_text, f"unknown criterion {k} in {cls}"
            rows.append(dict(slice=sno, st=st, id=sid, path=path, cls=cls, meths=meths, crits=crits, over=over, kind=kind, use=use, ext=ext))
    classes = sorted({r["cls"] for r in rows})
    # every story in a slice
    covered = {st for sd in cfg.S.values() for st in sd["stories"]}
    assert covered == set(stories), (covered ^ set(stories))

    def pick_method(row, k):
        m = row["over"].get(k) or row["meths"].split(",")[0].strip()
        return m if IDENT.match(m) else FALLBACK

    control = {}
    for k in crit_text:
        cand = [r for r in rows if k in r["crits"] and r["st"] in crit_story[k]]
        assert cand, f"criterion {k} has no row in its story slice"
        pref = [r for r in cand if k in r["over"]] or cand
        control[k] = (pref[0], pick_method(pref[0], k))
    for k in crit_text:
        assert k in cfg.CTRL, f"words missing for {k}"

    def plt_ok(spec):
        cls, _, meth = spec.partition(".")
        assert cls in PLT, f"platform class {cls} not in the register"
        if meth:
            assert meth in PLT[cls]["methods"], f"{spec}: method not in register ({PLT[cls]['methods']})"

    for k, v in cfg.CTRL.items():
        if v[1] and "(LLD" not in v[1]:
            plt_ok(v[1])
    for c, *_ in cfg.PLT_USED:
        assert c.split(".")[0] in PLT, f"{c} not in the register"

    def count(kind):
        return sum(1 for r in rows if r["kind"] == kind)

    L = []
    w = L.append
    w(f"# LLD · {cfg.EPIC} {cfg.TITLE}")
    w("")
    w(f"**Version 0.1** · 29 Dec 2026 · Draft for review · Pass 1 (design only; pseudo-code comes after acceptance)  ")
    w("Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.")
    w("")
    w("[TOC]")
    w("")
    # ---- 1
    w("## 1. Purpose, scope, status")
    w("")
    w(cfg.PURPOSE)
    w("")
    w("| Item | Value |")
    w("|---|---|")
    n_be = sum(1 for s in stories.values() if s["type"] in ("BE", "INT"))
    n_fe = sum(1 for s in stories.values() if s["type"] == "FE")
    w(f"| Stories | {len(stories)} ({cfg.SHORT[:3]}-{cfg.SHORT[3:]} stories {min(stories):03d} to {max(stories):03d}): {n_be} back end or integration (phase 1), {n_fe} front end (phase 2) |")
    w(f"| Epic criteria | {len(crit_text)} (security acceptance criteria AC-SEC-{cfg.SHORT}-...), all placed in section 7a and in a slice |")
    w(f"| Contracts owned | {cfg.CONTRACTS_OWNED} |")
    w(f"| Screens | {cfg.SCREENS} |")
    w("| Sources read | The epic and its stories; the platform security LLD (EPIC-PLT-01, the reuse register); the project structure v0.6; the back-end and front-end scaffold; the HLD; the contract file; the high-fidelity pages named in the stories |")
    w("| Status | Draft v0.1 for review |")
    w("")
    w("**Documents that do not exist yet.** There is **no coding and documentation standard** and **no foundation data model** in this project (those steps were deferred). So: (1) the limits of this LLD are taken from the skill, **250 lines per class and 30 lines per method**; (2) trace tags and class blocks follow the skill; (3) the data this epic needs is listed in section 5, marked {blue}Suggested - to confirm{/blue}, and moves into the foundation data model when that step is done.")
    w("")
    w("**Paths.** Back-end paths start at `source-code/backend`, front-end paths at `source-code/frontend`; `docs/` is at the repository root. In the tables the first part is left out only where the column says so.")
    w("")
    # ---- 2
    w("## 2. Approach in plain words")
    w("")
    for b in cfg.APPROACH:
        w("- " + b)
    w("")
    # ---- 3
    w("## 3. Reuse and change register")
    w("")
    w("### 3.1 What exists in the source today")
    w("")
    w("| Item | What is there | Action | Why |")
    w("|---|---|---|---|")
    for a in cfg.SRC:
        w("| " + " | ".join(esc(x) for x in a) + " |")
    w("")
    w("### 3.2 Platform and domain")
    w("")
    w(cfg.PLATFORM_DOMAIN)
    w("")
    w("### 3.3 Story hint and class name")
    w("")
    w("The stories name classes and libraries in their hints. Where this LLD uses another name or folder, the table says why. Nothing else changes.")
    w("")
    w("| Story hint | Class or folder in this LLD | Reason |")
    w("|---|---|---|")
    for a in cfg.HINTS:
        w("| " + " | ".join(esc(x) for x in a) + " |")
    w("")
    w("### 3.4 Platform classes this epic reuses (not redesigned)")
    w("")
    w("All of these are built by EPIC-PLT-01 (LLD-EPIC-PLT-01, section 3 register). Names and methods are those of the register.")
    w("")
    w("| Platform class | Method used | Used by (this LLD) | Purpose here |")
    w("|---|---|---|---|")
    for c, by, why in cfg.PLT_USED:
        cls, _, m = c.partition(".")
        w(f"| {cls} | {m or PLT[cls]['methods'].split(',')[0].strip()} | {esc(by)} | {esc(why)} |")
    w("")
    w("### 3.5 Classes of this epic that other epics call (epic register)")
    w("")
    w("| Class | Folder | Methods | How another epic uses it | Action | Sub-task |")
    w("|---|---|---|---|---|---|")
    for r in rows:
        if r["use"]:
            fol = r["path"].rsplit("/", 1)[0] + "/" if "." in r["path"].rsplit("/", 1)[-1] else r["path"]
            w(f"| {r['cls']} | `{fol}` | {esc(r['meths'])} | {esc(r['use'])} | {cfg.REG_ACTION.get(r['cls'], 'epic-specific')} | {r['id']} |")
    w("")
    w("### 3.6 Classes this epic cites from other epics")
    w("")
    w("| Class | Owner epic LLD | Status | Stand-in until it exists | Used in |")
    w("|---|---|---|---|---|")
    for a in cfg.CITED:
        w("| " + " | ".join(esc(x) for x in a) + " |")
    w("")
    # ---- 4
    w("## 4. Architecture")
    w("")
    for h, body in cfg.ARCH:
        w(f"### {h}")
        w("")
        w(body)
        w("")
    # ---- 5
    w("## 5. Data")
    w("")
    w(cfg.DATA_INTRO)
    w("")
    w("{blue}")
    w("")
    w("| Table | Library (owner) | Main columns | Rule | Criteria |")
    w("|---|---|---|---|---|")
    for t in cfg.TABLES:
        w("| " + " | ".join(esc(x) for x in t) + " |")
    w("")
    w("{/blue}")
    w("")
    w("Read and write per story (tables of other epics are read only):")
    w("")
    w("| Story | Reads | Writes |")
    w("|---|---|---|")
    for a in cfg.RW:
        w("| " + " | ".join(esc(x) for x in a) + " |")
    w("")
    # ---- 6
    w("## 6. Slices")
    w("")
    n_fe_slices = sum(1 for s in cfg.S.values() if s.get("hf"))
    w(f"{len(cfg.S)} slices: {len(cfg.S) - n_fe_slices} back-end or integration slices (phase 1) and {n_fe_slices} front-end slices **(phase 2)**. {len(rows)} files (sub-tasks), {len(classes)} classes. Sub-task kinds: **BE** back-end code ({count('BE')}), **FE** front-end code ({count('FE')}), **IN** integration, test, pipeline and document items ({count('IN')}). A migration is listed as a class named `<Name>Migration` so that it has an ID. A repository is one folder (`contract.ts`, `database.ts`, `index.ts`) with one ID. Each class is planned within 250 lines and each method within 30 lines. Platform classes named in the steps tables belong to LLD-EPIC-PLT-01.")
    w("")
    for sno in sorted(cfg.S):
        sd = cfg.S[sno]
        sr = [r for r in rows if r["slice"] == sno]
        ids = ", ".join(f"US-{cfg.SHORT}-{s:03d}" for s in sd["stories"])
        crs = sorted({k for r in sr for k in r["crits"]})
        ph = " (phase 2)" if sd.get("hf") else " (phase 1)"
        w(f"### Slice {sno}: {sd['title']} ({ids}){ph}")
        w("")
        names = "; ".join(stories[s]["name"] for s in sd["stories"])
        w(f"Story: {names}. Size: " + ", ".join(stories[s]["size"] for s in sd["stories"]) + ". Criteria served: " + (", ".join(crs) if crs else "none of its own") + f" (AC-SEC-{cfg.SHORT}-nn).")
        w("")
        if sd.get("note"):
            w(sd["note"])
            w("")
        if sd.get("hf"):
            hf = sd["hf"]
            w("**High-fidelity screens and states** (page: " + hf["page"] + ")")
            w("")
            w("| Screen id | Screen | States to build |")
            w("|---|---|---|")
            for a in hf["screens"]:
                w("| " + " | ".join(esc(x) for x in a) + " |")
            w("")
            w("**Component per block of the page** (skill v1.1; stylesheet ported once in the foundation list, point P-" + str(hf.get("pfound", 1)) + ")")
            w("")
            w("| HF block | Component | Existing or new |")
            w("|---|---|---|")
            for a in hf["blocks"]:
                w("| " + " | ".join(esc(x) for x in a) + " |")
            w("")
        w("| Sub-task | File | Class: methods | Criteria | Contract | Action |")
        w("|---|---|---|---|---|---|")
        for r in sr:
            ctr = cfg.CONTRACT_OF.get(r["cls"], cfg.CONTRACT_OF.get(f"#{r['st']}", "none"))
            ck = ", ".join(r["crits"]) if r["crits"] else "-"
            w(f"| {r['id']} | `{r['path']}` | {r['cls']}: {esc(r['meths'])} | {ck} | {ctr} | {'extend' if r['ext'] else 'new'} |")
        w("")
        w("Steps of the main methods (control steps in bold words):")
        w("")
        w("| Method | Steps | Depends on |")
        w("|---|---|---|")
        for m, steps, dep in sd["steps"]:
            w(f"| {m} | {esc(steps)} | {esc(dep)} |")
        w("")
        if sd.get("seq"):
            w(sd["seq_title"])
            w("")
            w("```mermaid")
            w(sd["seq"].strip("\n"))
            w("```")
            w("")
    # ---- 7
    w("## 7. Contract ownership")
    w("")
    w("| Contract | Owner story | Use in this epic |")
    w("|---|---|---|")
    for a in cfg.CONTRACTS_TABLE:
        w("| " + " | ".join(esc(x) if "{blue}" not in x else x.replace("|", "/") for x in a) + " |")
    w("")
    # ---- 7a
    w("## 7a. Security controls (OWASP control table)")
    w("")
    w(f"One row per control, grouped under A01 to A10. All {len(crit_text)} criteria of the epic are here; a code with no criterion shows N/A with its reason. Controls the platform already gives are written `Reuse <platform class> (LLD-EPIC-PLT-01)`; the Class.method and sub-task are those of this epic's slice that calls or configures the platform class.")
    w("")
    w("| Code | Control (plain words) | Story or contract | Class.method | Sub-task | Epic criterion | Reuse or new |")
    w("|---|---|---|---|---|---|---|")
    order = sorted(crit_text, key=lambda k: (crit_code[k], k))
    for code in [f"A{n:02d}" for n in range(1, 11)]:
        ks = [k for k in order if crit_code[k] == code]
        if not ks:
            reason = cfg.NA.get(code)
            assert reason, f"{code} has no criterion and no N/A reason"
            w(f"| {code} | {esc(reason[0])} | none | N/A | none | none | {esc(reason[1])} |")
            continue
        for k in ks:
            r, m = control[k]
            words, plt = cfg.CTRL[k]
            last = (f"Reuse {plt}" if "(LLD" in plt else f"Reuse {plt} (LLD-EPIC-PLT-01)") if plt else "New"
            if not plt and k in cfg.NEW_NOTE:
                last += " - " + cfg.NEW_NOTE[k]
            sn = "/".join(f"US-{cfg.SHORT}-{s:03d}" for s in crit_story[k])
            w(f"| {code} | {esc(words)} | {sn} | {r['cls']}.{m} | {r['id']} | {pre}{k} | {esc(last)} |")
    w("")
    w(cfg.SEC_NOTE)
    w("")
    # ---- 8
    w("## 8. Integration and Dependencies")
    w("")
    w("### 8.1 What this epic needs from others")
    w("")
    w("| Need | Status | Where used | How reached | Stand-in until it exists |")
    w("|---|---|---|---|---|")
    for a in cfg.NEEDS:
        w("| " + " | ".join(x if "{blue}" in x else esc(x) for x in a) + " |")
    w("")
    w("### 8.2 What other epics need from this one")
    w("")
    w(cfg.PROVIDES)
    w("")
    w("### 8.3 Risks")
    w("")
    w("| Risk | Effect | Answer |")
    w("|---|---|---|")
    for a in cfg.RISKS:
        w("| " + " | ".join(x if "{blue}" in x else esc(x) for x in a) + " |")
    w("")
    # ---- 9
    w("## 9. Build order")
    w("")
    w("By dependency, not by story number (sprint allocation comes at sprint planning).")
    w("")
    w("| Step | What | Slices | Needs |")
    w("|---|---|---|---|")
    for a in cfg.BUILD:
        w("| " + " | ".join(esc(x) for x in a) + " |")
    w("")
    # ---- 10
    w("## 10. Test plan summary")
    w("")
    logic = [r for r in rows if r["kind"] in ("BE", "FE") and not r["meths"].startswith("(")]
    ux = sum(len(sd["hf"]["screens"]) and sum(len(a[2].split(",")) for a in sd["hf"]["screens"]) for sd in cfg.S.values() if sd.get("hf"))
    w(f"Counted from the stories: {len(stories)} stories, {n_ac} acceptance criteria ({len(crit_text)} security criteria). The security tests (S) come one per criterion from section 7a.")
    w("")
    w("| Type | Tool | Count | Where the result goes |")
    w("|---|---|---|---|")
    w(f"| Unit (J) | Vitest, `*.spec.ts` beside the class | {len(logic)} files (one per class with logic) | test results folder of the module |")
    w(f"| API (P) | Vitest with supertest, `backend/tests/api` | {cfg.N_API} (one per operation and per error code of the contract) | same |")
    w(f"| Contract (C) | contract test against `docs/openapi/admin.v1.json` | {cfg.N_CONTRACT} | same |")
    w(f"| Security (S) | tests of section 7a, `backend/tests/rbac`, `backend/tests/tenancy` | {len(crit_text)} (one per criterion) | same |")
    w(f"| End-to-end (E) | Playwright, `frontend/tests/e2e` | {cfg.N_E2E} | same |")
    w(f"| UX | `frontend/tests/ux` | {ux} (one per HF screen state of the front-end slices) | same |")
    w(f"| Workflow (WF-) and integration (IT-) journeys | the owning epics | {cfg.JOURNEYS} | - |")
    w("")
    w("The dedicated OWASP (O), negative-case (N) and performance (F) suites are listed by name once their skills exist: {blue}O: the criteria of section 7a; N: one per refusal row of the steps tables; F: " + cfg.PERF + "{/blue}.")
    w("")
    # ---- 11
    w("## 11. Open points")
    w("")
    w("{blue}Each point has a suggested answer; none is confirmed.{/blue}")
    w("")
    w("| # | Point | Suggested answer |")
    w("|---|---|---|")
    for a in cfg.POINTS:
        w("| " + " | ".join(esc(x) for x in a) + " |")
    w("")
    # ---- 12
    w("## 12. Version history")
    w("")
    w("| Version | Date | Change |")
    w("|---|---|---|")
    w(f"| 0.1 | 29 Dec 2026 | First draft (pass 1) of the epic LLD |")
    w("")
    out = root / f"docs/modules/TEN/lld/{cfg.EPIC}/LLD-{cfg.EPIC}-{cfg.SLUG}-v0.1.md"
    out.parent.mkdir(parents=True, exist_ok=True)
    text = "\n".join(L)
    # rule 5: every reused platform class is in a slice (outside 7a)
    i7a = text.index("## 7a.")
    j7a = text.index("## 8. Integration")
    outside = text[:i7a] + text[j7a:]
    for k, v in cfg.CTRL.items():
        if v[1]:
            c = re.split(r"[ .]", v[1])[0]
            assert re.search(r"\b" + c + r"\b", text[text.index("## 6. Slices"):i7a]), f"{c} (criterion {k}) is not in a slice"
    out.write_text(text, encoding="utf-8")
    print("written", out)
    print("slices", len(cfg.S), "files", len(rows), "classes", len(classes), "BE/FE/IN", count("BE"), count("FE"), count("IN"), "criteria", len(crit_text), "register", sum(1 for r in rows if r["use"]))
    return out
