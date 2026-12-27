# -*- coding: utf-8 -*-
"""Shared builder of the two INT epic LLDs (EPIC-INT-01, EPIC-INT-02).
A data module (lld_int01_data.py, lld_int02_data.py) holds the slices, the control words and the prose;
this file makes the IDs, the tables, section 7a and the counts so that IDs and tables cannot disagree.
Row = (path, class, methods, criteria, kind, extend, calls, register_use)
  criteria: 'NN, NN' (epic criteria the row serves); kind BE | IN; extend True when the file exists in the scaffold;
  calls: platform classes the methods call (cited from LLD-EPIC-PLT-01); register_use: one line for other epics (empty = not in the register).
"""
import json, re, sys
from pathlib import Path

PLT_MD = "docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md"
IDENT = re.compile(r"^[A-Za-z_]\w*$")


def esc(t):
    return str(t).replace("|", "/")


def plt_register(root):
    """class -> (folder, methods) from the section 3 register of the PLT-01 LLD, plus classes named in its 7a."""
    t = (root / PLT_MD).read_text(encoding="utf-8")
    i = t.index("### Platform security classes (reuse register)")
    j = t.index("## 4. Architecture")
    reg = {}
    for l in t[i:j].splitlines():
        c = [x.strip() for x in l.strip().strip("|").split("|")]
        if len(c) >= 5 and not c[0].startswith(("Class", "---")):
            reg[c[0]] = (c[1].strip("`"), c[2])
    k = t.index("## 7a.")
    k2 = t.index("## 8.", k)
    extra = {}
    for l in t[k:k2].splitlines():
        c = [x.strip() for x in l.strip().strip("|").split("|")]
        if len(c) >= 7 and re.match(r"A\d\d$", c[0]) and "." in c[3]:
            extra[c[3].split(".")[0]] = c[3].split(".")[1]
    return reg, extra


def build(D, root):
    root = Path(root)
    STORIES = json.load(open(root / D.STORIES, encoding="utf-8"))
    out = root / D.OUT
    out.parent.mkdir(parents=True, exist_ok=True)
    EP = D.EPIC
    reg_plt, extra_plt = plt_register(root)
    known_plt = set(reg_plt) | set(extra_plt)

    # ---- criteria from the stories
    crit_story, crit_code = {}, {}
    n_ac = 0
    for s in STORIES["stories"]:
        sno = int(s["id"][-3:])
        for a in s["ac"]:
            n_ac += 1
        for k, v in (s.get("owasp") or {}).items():
            n = int(k[-2:])
            crit_story.setdefault(n, []).append(sno)
            crit_code[n] = v[0]
    ncrit = len(crit_code)
    assert sorted(crit_code) == sorted(D.CTRL), f"criteria differ: {sorted(set(crit_code) ^ set(D.CTRL))}"
    assert sorted(crit_code) == list(range(1, ncrit + 1))

    # ---- rows and ids
    rows, seen = [], set()
    for sno in sorted(D.S):
        cnt = {}
        for r in D.S[sno]["rows"]:
            path, cls, meths, crits, kind, ext, calls, use = r
            cnt[kind] = cnt.get(kind, 0) + 1
            sid = f"ST-{EP}-{sno:03d}-{kind}-{cnt[kind]:02d}"
            assert sid not in seen
            seen.add(sid)
            cl = [int(x) for x in re.findall(r"\d+", crits)]
            cs = [c.strip() for c in calls.split(",") if c.strip()]
            for c in cs:
                assert c in known_plt, f"{cls}: platform class {c} is not in the PLT-01 LLD"
            rows.append(dict(slice=sno, id=sid, path=path, cls=cls, meths=meths, crits=cl, kind=kind, ext=ext, calls=cs, use=use))
    by_cls = {}
    for r in rows:
        assert r["cls"] not in by_cls, "class twice: " + r["cls"]
        by_cls[r["cls"]] = r
    all_calls = sorted({c for r in rows for c in r["calls"]})

    # ---- control table checks
    ctrl_rows = {}
    for n, (txt, sno, cls, meth, reuse) in D.CTRL.items():
        r = by_cls[cls]
        assert r["slice"] == sno, f"criterion {n}: class {cls} is in slice {r['slice']}, not {sno}"
        assert sno in crit_story[n], f"criterion {n} is not an owasp field of story {sno}"
        assert n in r["crits"], f"criterion {n} is not in the criteria of row {cls}"
        assert IDENT.match(meth)
        assert meth in r["meths"], f"{cls} has no method {meth}"
        if reuse[0] == "R":
            assert reuse[1] in known_plt, reuse
            pm = reg_plt.get(reuse[1], ("", ""))[1]
            if pm and reuse[2] and "(" not in pm:
                assert reuse[2] in pm, f"{reuse[1]} has no method {reuse[2]} (register: {pm})"
        ctrl_rows[n] = (r, meth)
    # every criterion shown in a row exists
    for r in rows:
        for n in r["crits"]:
            assert n in crit_code, f"row {r['cls']} names criterion {n}"
    for sno, sd in D.S.items():
        assert any(int(s["id"][-3:]) == sno for s in STORIES["stories"])
    assert sorted(D.S) == sorted(int(s["id"][-3:]) for s in STORIES["stories"]), "a story has no slice"
    for cid, cm in D.CONTRACT_MAP.items():
        assert cm.split(".")[0] in by_cls, cm

    classes = sorted(by_cls)
    logic = [r for r in rows if not r["meths"].startswith("(") and r["kind"] == "BE" and "up, down" not in r["meths"]]
    def count(k): return sum(1 for r in rows if r["kind"] == k)
    def crit_cell(r): return ", ".join(f"{n:02d}" for n in r["crits"]) or "-"
    ac = lambda n: f"AC-SEC-{EP[:3]}{EP[3:]}-X-{n:02d}"  # INT01 -> INT01
    ac = lambda n: f"AC-SEC-INT{EP[3:]}-X-{n:02d}"
    story_name = {int(s["id"][-3:]): s for s in STORIES["stories"]}
    contract_by_story = {}
    for c in STORIES["contracts"]:
        contract_by_story.setdefault(int(c["owner"][-3:]), []).append(c["id"])

    L = []
    w = L.append
    w(f"# LLD · {D.EPIC_ID} {D.TITLE}")
    w("")
    w(f"**Version {D.VERSION}** · 29 Dec 2026 · Draft for review · Pass 1 (design only; pseudo-code comes after acceptance)  ")
    w("Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.")
    w("")
    w("[TOC]")
    w("")
    # ---- 1
    w("## 1. Purpose, scope, status")
    w("")
    w(D.PURPOSE)
    w("")
    w("| Item | Value |")
    w("|---|---|")
    nstory = len(STORIES["stories"])
    n_secac = sum(1 for s in STORIES["stories"] for a in s["ac"] if a[1].startswith("AC-SEC"))
    w(f"| Stories | {nstory} ({D.STORY_RANGE}); {D.STORY_PHASES} |")
    w(f"| Epic criteria | {ncrit} security criteria (AC-SEC-INT{EP[3:]}-X-01 to {ncrit:02d}), all placed in section 7a and in a slice; {D.NA_NOTE} |")
    w(f"| Contracts | {len(STORIES['contracts'])} assumed interfaces, all TBD-Future (none is in the contract files yet); owned here, see section 7 |")
    w("| Screens | None. This epic is back end only; there is no front-end slice |")
    w(f"| Sources read | {D.SOURCES} |")
    w("| Status | Draft v0.1 for review |")
    w("")
    w("**Documents that do not exist yet.** There is **no coding and documentation standard** and **no foundation data model** in this project (those pipeline steps were deferred). So: (1) the limits of this LLD are taken from the skill, **250 lines per class and 30 lines per method**; (2) the trace tags and class block rules are those of the skill; (3) the data this epic needs is listed in the short table of section 5, marked {blue}Suggested - to confirm{/blue}, and moves into the foundation data model when that step is done.")
    w("")
    w("**Paths.** Back-end paths start at `source-code/backend`, front-end paths at `source-code/frontend` (not used here), documents at `docs/` of the repository root. Path words in tables are written from `backend/` (for example `libs/integrations/src/...`).")
    w("")
    # ---- 2
    w("## 2. Approach in plain words")
    w("")
    for b in D.APPROACH:
        w("- " + b)
    w("")
    # ---- 3
    w("## 3. Reuse and change register")
    w("")
    w("### 3.1 What exists in the source today")
    w("")
    w("| Item | What is there | Action | Why |")
    w("|---|---|---|---|")
    for a in D.SCAFFOLD:
        w("| " + " | ".join(esc(x) for x in a) + " |")
    w("")
    w("### 3.2 Platform and domain")
    w("")
    w(D.PLATFORM_DOMAIN)
    w("")
    w("### 3.3 Story hint and class name")
    w("")
    w("The stories name classes in their hints. Where this LLD uses another name or folder, the table says why. Nothing else changes.")
    w("")
    w("| Story hint | Class in this LLD | Reason |")
    w("|---|---|---|")
    for a in D.HINTS:
        w("| " + " | ".join(esc(x) for x in a) + " |")
    w("")
    w("### 3.4 Platform classes reused (from LLD-EPIC-PLT-01)")
    w("")
    w("Nothing below is redesigned. Names, folders and methods are those of the section 3 register of the platform security LLD; this epic only calls them or configures them.")
    w("")
    w("| Platform class | Folder | Methods | Called by (this epic) |")
    w("|---|---|---|---|")
    users = {}
    for r in rows:
        for c in r["calls"]:
            users.setdefault(c, []).append(r["cls"])
    for c in all_calls:
        folder, meths = reg_plt.get(c, ("(named in section 7a of the platform LLD)", extra_plt.get(c, "")))
        w(f"| {c} | `{folder}` | {esc(meths)} | {', '.join(sorted(set(users[c])))} |")
    w("")
    w("### 3.5 Classes of this epic that other epics call (reuse register of this epic)")
    w("")
    w("| Class | Folder | Methods | How an epic uses it | Action | Sub-task |")
    w("|---|---|---|---|---|---|")
    for r in rows:
        if r["use"]:
            act = "epic-specific" if not r["use"].startswith("{platform}") else "add to platform"
            use = r["use"].replace("{platform}", "")
            w(f"| {r['cls']} | `{r['path'].rsplit('/', 1)[0]}/` | {esc(r['meths'])} | {esc(use)} | {act} | {r['id']} |")
    w("")
    w("### 3.6 Classes cited from other epics (not designed here)")
    w("")
    w("| Class | Owner (LLD) | Used by | Stand-in until the owner LLD exists |")
    w("|---|---|---|---|")
    for a in D.CITES:
        w("| " + " | ".join(esc(x) if "{blue}" not in x else x.replace("|", "/") for x in a) + " |")
    w("")
    w("### 3.7 Requests to the platform (class missing or to extend)")
    w("")
    w("The owner of the platform security LLD decides once whether the register grows. Until then the epic carries the class as written below.")
    w("")
    w("| Request | Why | Suggested home | Written here as |")
    w("|---|---|---|---|")
    for a in D.REQUESTS:
        w("| " + " | ".join(esc(x) for x in a) + " |")
    w("")
    # ---- 4
    w("## 4. Architecture")
    w("")
    w("### 4.1 Back-end layers and classes")
    w("")
    w("```mermaid")
    w(D.ARCH.strip("\n"))
    w("```")
    w("")
    w(D.ARCH_NOTE)
    w("")
    if getattr(D, "STATUS_DIAGRAM", ""):
        w("### 4.2 " + D.STATUS_TITLE)
        w("")
        w("```mermaid")
        w(D.STATUS_DIAGRAM.strip("\n"))
        w("```")
        w("")
    w("### 4.3 Front-end folders")
    w("")
    w("None. The epic has no screen. Admin screens for these operations are phase 2 and will get their own slices in a later version of this LLD (they will call the operations of section 7 through the front-end service layer).")
    w("")
    # ---- 5
    w("## 5. Data")
    w("")
    w("The foundation data model does not exist yet (step deferred). {blue}Suggested - to confirm: the tables this epic needs, to be merged into the foundation data model later. Every tenant-owned table has `tenant_id` (T1) and a row-level policy added by `TenantPolicyBuilder.apply`.{/blue}")
    w("")
    w("{blue}")
    w("")
    w("| Table | Library (owner) | Main columns | Rule | Criteria |")
    w("|---|---|---|---|---|")
    for t in D.TABLES:
        w("| " + " | ".join(esc(x) for x in t) + " |")
    w("")
    w("{/blue}")
    w("")
    w("Read and write per story (tables of other epics are read only):")
    w("")
    w("| Story | Reads | Writes |")
    w("|---|---|---|")
    for a in D.RW:
        w("| " + " | ".join(esc(x) for x in a) + " |")
    w("")
    # ---- 6
    w("## 6. Slices")
    w("")
    w(f"This epic has no screens, so a **slice is one story** with its classes. {len(D.S)} slices, {len(rows)} files (sub-tasks), {len(classes)} classes. Sub-task kinds: **BE** back-end code ({count('BE')}), **IN** infrastructure, pipeline, rule and document items ({count('IN')}; {{blue}}Suggested - to confirm: as in the platform LLD, IN is also used for items that are not application code{{/blue}}). A migration file is listed as a class named `<Name>Migration` so that it has an ID. Each class is planned within 250 lines and each method within 30 lines. Phases follow the story titles.")
    w("")
    for sno in sorted(D.S):
        sd = D.S[sno]
        st = story_name[sno]
        own = sorted(int(k[-2:]) for k in (st.get("owasp") or {}))
        here = sorted({n for r in rows if r["slice"] == sno for n in r["crits"]})
        ctl = sorted(n for n, (_, s, *_x) in D.CTRL.items() if s == sno)
        w(f"### Slice {sno}: {sd['title']} ({st['id']})")
        w("")
        w(f"Story: {st['name']}. Size: {st['size']}. Security criteria of the story: " + (", ".join(f"{n:02d}" for n in own) or "none") + f" (AC-SEC-INT{EP[3:]}-X-nn). Controls placed in this slice (section 7a rows): " + (", ".join(f"{n:02d}" for n in ctl) or "none") + ". The other criteria of the story are served by the class of the slice named in section 7a.")
        w("")
        if sd.get("note"):
            w(sd["note"])
            w("")
        w("| Sub-task | File | Class: methods | Criteria | Contract | Calls (platform classes) | Action |")
        w("|---|---|---|---|---|---|---|")
        for r in [x for x in rows if x["slice"] == sno]:
            ctr = ", ".join(c for c in contract_by_story.get(sno, [])) if r["cls"].endswith("Controller") else "-"
            if r["cls"].endswith("Controller"):
                ctr = ", ".join(k for k, v in D.CONTRACT_MAP.items() if v.split(".")[0] == r["cls"]) or ctr
            if not ctr: ctr = "-"
            w(f"| {r['id']} | `{r['path']}` | {r['cls']}: {esc(r['meths'])} | {crit_cell(r)} | {ctr} | {', '.join(r['calls']) or '-'} | {'extend' if r['ext'] else 'new'} |")
        w("")
        w("Steps of the main methods (control steps in bold words):")
        w("")
        w("| Method | Steps | Depends on |")
        w("|---|---|---|")
        for m, steps, dep in sd["steps"]:
            w(f"| {m} | {esc(steps)} | {esc(dep)} |")
        w("")
        if sd.get("seq"):
            w(sd["seq_title"] if sd.get("seq_title") else "Sequence of the key flow:")
            w("")
            w("```mermaid")
            w(sd["seq"].strip("\n"))
            w("```")
            w("")
    # ---- 7
    w("## 7. Contract ownership")
    w("")
    w(D.CONTRACT_NOTE)
    w("")
    w("| Contract | Operation | Owner story | Controller.method (this LLD) | Sub-task |")
    w("|---|---|---|---|---|")
    for c in STORIES["contracts"]:
        cm = D.CONTRACT_MAP[c["id"]]
        r = by_cls[cm.split(".")[0]]
        w(f"| {c['id']} (TBD-Future) | {c['method']} `{c['path']}` | {c['owner']} | {cm} | {r['id']} |")
    for a in D.CONTRACT_OTHERS:
        w("| " + " | ".join(esc(x) for x in a) + " |")
    w("")
    # ---- 7a
    w("## 7a. Security controls (OWASP control table)")
    w("")
    w(D.CTRL_INTRO)
    w("")
    w("| Code | Control (plain words) | Story or contract | Class.method | Sub-task | Epic criterion | Reuse or new |")
    w("|---|---|---|---|---|---|---|")
    order = sorted(D.CTRL, key=lambda n: (crit_code[n], n))
    codes_done = set()
    for n in order:
        code = crit_code[n]
        # N/A row for A06 placed in code order
        txt, sno, cls, meth, reuse = D.CTRL[n]
        r, m = ctrl_rows[n]
        if reuse[0] == "R":
            last = f"Reuse {reuse[1]}" + (f".{reuse[2]}" if reuse[2] else "") + " (LLD-EPIC-PLT-01)"
        else:
            last = reuse[1]
        assert last.startswith(("Reuse", "New"))
        story_id = f"US-INT{EP[3:]}-{sno:03d}"
        w(f"| {code} | {esc(txt)} | {story_id} | {r['cls']}.{m} | {r['id']} | {ac(n)} | {esc(last)} |")
        codes_done.add(code)
    for code, reason in D.NA.items():
        assert code not in codes_done, code
        w(f"| {code} | {esc(reason[0])} | none | N/A | none | none | {esc(reason[1])} |")
        codes_done.add(code)
    assert codes_done == {f"A{i:02d}" for i in range(1, 11)}, sorted(codes_done)
    w("")
    w(D.CTRL_TAIL)
    w("")
    # ---- 8
    w("## 8. Integration and Dependencies")
    w("")
    w("### 8.1 What this epic needs from others")
    w("")
    w("| Need | Status | Where used | How reached | Stand-in until it exists |")
    w("|---|---|---|---|---|")
    for a in D.NEEDS:
        w("| " + " | ".join(esc(x) if "{blue}" not in x else x.replace("|", "/") for x in a) + " |")
    w("")
    w("### 8.2 What other epics need from this one")
    w("")
    w(D.OTHERS_NEED)
    w("")
    w("### 8.3 Risks")
    w("")
    w("| Risk | Effect | Answer |")
    w("|---|---|---|")
    for a in D.RISKS:
        w("| " + " | ".join(a) + " |")
    w("")
    # ---- 9
    w("## 9. Build order")
    w("")
    w("By dependency, not by story number (sprint allocation comes at sprint planning).")
    w("")
    w("| Step | What | Slices | Needs |")
    w("|---|---|---|---|")
    for a in D.BUILD:
        w("| " + " | ".join(a) + " |")
    w("")
    w(D.BUILD_NOTE)
    w("")
    # ---- 10
    w("## 10. Test plan summary")
    w("")
    n_ops = len(STORIES["contracts"])
    w(f"Counted from the stories: {nstory} stories, {n_ac} acceptance criteria, {n_secac} of them security criteria (AC-SEC rows). The security tests (S) come one per criterion from the table of section 7a ({len(D.CTRL)} controls plus {len(D.NA)} N/A). The story test plans are not in the stories file, so the counts below are planned from the slices.")
    w("")
    w("| Type | Tool | Count | Where the result goes |")
    w("|---|---|---|---|")
    w(f"| Unit (J) | Vitest, `*.spec.ts` beside the class | {len(logic)} files (one per class with logic) | test results folder of the module |")
    w(f"| API (P) | Vitest with supertest, `backend/tests/api` | {n_ops} (one per operation: success, refusal, validation) plus the files named `tests/api/...` in the slices | same |")
    w(f"| Contract (C) | contract test of the API rules | {n_ops} (shape of each answer and of the standard error body) | same |")
    w(f"| Security (S) | the tests of section 7a, `backend/tests/rbac`, `backend/tests/tenancy` | {len(D.CTRL)} (one per control row) | same |")
    w(f"| Static and configuration (S) | secret scan, rule files, threat note | {D.STATIC_COUNT} | pipeline reports |")
    w(f"| End-to-end (E) | Playwright, `backend/tests/e2e` | {D.E2E} | same |")
    w("| UX | none | 0 (no screen) | - |")
    w(f"| Workflow (WF-) and integration (IT-) journeys | the owning epics | {D.JOURNEYS} | - |")
    w("")
    w(D.TEST_NOTE)
    w("")
    # ---- 11
    w("## 11. Open points")
    w("")
    w("{blue}Each point has a suggested answer; none is confirmed. Points are numbered L-n (this LLD); the epic's own open points keep their P-n numbers in the epic file.{/blue}")
    w("")
    w("| # | Point | Suggested answer |")
    w("|---|---|---|")
    for a in D.POINTS:
        w("| " + " | ".join(esc(x) for x in a) + " |")
    w("")
    # ---- 12
    w("## 12. Version history")
    w("")
    w("| Version | Date | Change |")
    w("|---|---|---|")
    w(f"| {D.VERSION} | 29 Dec 2026 | First draft (pass 1) |")
    w("")
    out.write_text("\n".join(L), encoding="utf-8")
    print("written", out)
    print("slices", len(D.S), "files", len(rows), "classes", len(classes), "BE", count("BE"), "IN", count("IN"),
          "controls", len(D.CTRL), "NA", len(D.NA), "platform classes reused", len(all_calls))
    return out
