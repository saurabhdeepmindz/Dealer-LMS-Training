# -*- coding: utf-8 -*-
"""Shared builder for non-platform epic LLDs (step S18). Reads a data module (see lld_cus01_data.py) and the stories file,
writes the LLD markdown. IDs, the reuse register, the file tables, section 7a and the counts are made here, so that they cannot disagree.

Row of a slice: (story_no, path, class, methods, kind, contract, use, action)
  kind BE | FE | IN ; use = one line 'how another epic uses it' (empty = not in the reuse register) ; action new | extend | replace | keep
Control (D.CRIT): { 'tail of AC-SEC-CUS-': [ (story_no, Class, method, control text, reuse text), ... ] }
  reuse text starts with 'Reuse ' (class.method of a register, then the LLD) or 'New'.
"""
import json, re
from pathlib import Path

PLT_LLD = "docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md"


def load_plt_register(root):
    t = (Path(root) / PLT_LLD).read_text(encoding="utf-8")
    i = t.index("### Platform security classes (reuse register)")
    j = t.index("\n## ", i)
    reg = {}
    for ln in t[i:j].splitlines():
        c = [x.strip() for x in ln.strip().strip("|").split("|")]
        if len(c) == 5 and c[0] not in ("Class", "---") and not c[0].startswith("-"):
            reg[c[0]] = [m.strip() for m in c[2].split(",")]
    return reg


def esc(t):
    return str(t).replace("|", "/")


def norm(p):
    if re.match(r"^(libs|apps|config|migrations|tests|seeds|resources)/", p):
        return "backend/" + p
    if re.match(r"^(src|scripts)/", p):
        return "frontend/" + p
    return p


def build(D, root, registers_extra=None):
    root = Path(root)
    EPIC = D.EPIC            # e.g. CUS01
    EPIC_ID = D.EPIC_ID      # e.g. EPIC-CUS-01
    stories = json.load(open(root / D.STORIES, encoding="utf-8"))
    snames = {int(s["id"][-3:]): s for s in stories["stories"]}
    plt = load_plt_register(root)
    regs = {"LLD-EPIC-PLT-01": plt}
    if registers_extra:
        regs.update(registers_extra)
    warnings = []

    # ---- criteria from stories
    used = []
    code_of = {}
    for s in stories["stories"]:
        for a in s["ac"]:
            if a[1].startswith("AC-SEC"):
                if a[1] not in used: used.append(a[1])
        for k, v in (s.get("owasp") or {}).items():
            code_of[k] = v[0]
    tails = {u: u[len("AC-SEC-CUS-"):] for u in used}
    assert set(tails.values()) == set(D.CRIT), (set(tails.values()) ^ set(D.CRIT))

    # ---- rows and ids
    rows, ids, cnt = [], set(), {}
    for sl in D.SLICES:
        for r in sl["rows"]:
            sno, path, cls, meths, kind, contract, use, action = r
            assert sno in snames, f"story {sno} unknown"
            assert sno in sl["stories"], f"row story {sno} not in slice {sl['no']}"
            k = (sno, kind)
            cnt[k] = cnt.get(k, 0) + 1
            sid = f"ST-{EPIC}-{sno:03d}-{kind}-{cnt[k]:02d}"
            assert sid not in ids
            ids.add(sid)
            rows.append(dict(slice=sl["no"], story=sno, id=sid, path=norm(path), cls=cls, meths=meths, kind=kind,
                             contract=contract, use=use, action=action))
    by_sc = {}
    for r in rows:
        by_sc.setdefault((r["story"], r["cls"]), []).append(r)
    for r in rows:
        r["crit"] = []

    def reuse_check(txt, where):
        for m in re.finditer(r"\b([A-Z][A-Za-z0-9]+)\.([A-Za-z_$][\w$]*)\b", txt):
            c, me = m.group(1), m.group(2)
            for rg in regs.values():
                if c in rg:
                    if me not in rg[c] and not any(x.startswith("(") for x in rg[c]):
                        warnings.append(f"{where}: {c}.{me} is not a method of the register ({', '.join(rg[c])})")
                    break

    controls = []   # (code, tail, story, cls, meth, text, reuse, sid)
    for tail, lst in D.CRIT.items():
        full = "AC-SEC-CUS-" + tail
        code = code_of[full]
        for (sno, cls, meth, text, reuse) in lst:
            cand = by_sc.get((sno, cls))
            assert cand, f"control {tail}: no row for story {sno} class {cls}"
            r = cand[0]
            assert re.match(r"^[A-Za-z_]\w*$", meth), meth
            assert reuse.startswith("Reuse") or reuse.startswith("New"), reuse
            reuse_check(reuse, "reuse of " + tail)
            r["crit"].append(tail)
            controls.append((code, tail, sno, cls, meth, text, reuse, r["id"]))
    for r in rows:
        r["crit"] = sorted(set(r["crit"]))

    for sl in D.SLICES:
        for (m, steps, dep) in sl["steps"]:
            reuse_check(dep, f"steps {sl['no']} {m}")

    classes = sorted({r["cls"] for r in rows})
    reg = [r for r in rows if r["use"]]

    def count(kind): return sum(1 for r in rows if r["kind"] == kind)
    def cc(r): return ", ".join(r["crit"]) if r["crit"] else "-"

    L = []
    w = L.append
    w(f"# LLD · {EPIC_ID} {D.TITLE}")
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
    nb = sum(1 for s in stories["stories"] if s["type"] == "BE")
    nf = sum(1 for s in stories["stories"] if s["type"] == "FE")
    ni = sum(1 for s in stories["stories"] if s["type"] == "INT")
    first, last = stories["stories"][0]["id"], stories["stories"][-1]["id"]
    w(f"| Stories | {len(stories['stories'])} ({first} to {last[-3:]}): {nb} back end, {nf} front end, {ni} integration |")
    w(f"| Epic criteria | {len(used)} security criteria (AC-SEC-CUS-...), all placed in section 7a and in a slice |")
    w("| Contracts owned | " + "; ".join(f"{c['id']} ({c['method']})" for c in stories["contracts"]) + " |")
    w(f"| Screens | {D.SCREENS} |")
    w(f"| Sources read | {D.SOURCES} |")
    w("| Status | Draft v" + D.VERSION + " for review |")
    w("")
    w("**Documents that do not exist yet.** There is **no coding and documentation standard** and **no foundation data model** in this project (those pipeline steps were deferred). So: (1) the limits are taken from the skill, **250 lines per class and 30 lines per method**; (2) the trace tags and class block rules are those of the skill; (3) the tables this epic needs are listed in section 5, marked {blue}Suggested - to confirm{/blue}, and move into the foundation data model when that step is done.")
    w("")
    w("**Paths.** Back-end paths start at `source-code/backend`, front-end paths at `source-code/frontend`, build and infrastructure files at `source-code/` (their final place is fixed by the later step create-ci-cd), and `docs/` at the repository root. A repository is listed by its `contract.ts`; its `database.ts` and `index.ts` (rule B5) come with the same sub-task. A migration is listed as a class named `<Name>Migration` so that it has an ID.")
    w("")
    # ---- 2
    w("## 2. Approach in plain words")
    w("")
    for b in D.APPROACH: w("- " + b)
    w("")
    # ---- 3
    w("## 3. Reuse and change register")
    w("")
    w("### 3.1 What exists in the source today")
    w("")
    w("| Item | What is there | Action | Why |")
    w("|---|---|---|---|")
    for a in D.SCAFFOLD: w("| " + " | ".join(esc(x) for x in a) + " |")
    w("")
    w("### 3.2 Platform and domain")
    w("")
    w(D.PLATFORM_DOMAIN)
    w("")
    w("### 3.3 Story hint and class name")
    w("")
    w("The stories name classes and folders in their hints. Where this LLD uses another name or place, the table says why. Nothing else changes.")
    w("")
    w("| Story hint | Class in this LLD | Reason |")
    w("|---|---|---|")
    for a in D.HINTS: w("| " + " | ".join(esc(x) for x in a) + " |")
    w("")
    w("### 3.4 Classes cited from other epics")
    w("")
    w("Each row is written once, in the owner epic's LLD. This epic only calls it, through the stand-in port named in the last column. {blue}Where the owner LLD is marked (to come), the method names are those this epic needs; the owner confirms them.{/blue}")
    w("")
    w("| Class or contract | Owner LLD | How this epic uses it | Port and stand-in until it exists |")
    w("|---|---|---|---|")
    for a in D.CITES: w("| " + " | ".join(a if "{blue}" in " ".join(a) else [esc(x) for x in a]) + " |")
    w("")
    w(f"### {D.REGISTER_TITLE}")
    w("")
    w(D.REGISTER_INTRO)
    w("")
    w("| Class | Folder | Methods | How an epic uses it | Sub-task |")
    w("|---|---|---|---|---|")
    for r in reg:
        w(f"| {r['cls']} | `{r['path'].rsplit('/', 1)[0]}/` | {esc(r['meths'])} | {esc(r['use'])} | {r['id']} |")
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
    w(f"### 4.2 {D.STATE_TITLE}")
    w("")
    w("```mermaid")
    w(D.STATE.strip("\n"))
    w("```")
    w("")
    w(D.STATE_NOTE)
    w("")
    w("### 4.3 Front-end folders")
    w("")
    w(D.FRONT)
    w("")
    # ---- 5
    w("## 5. Data")
    w("")
    w("The foundation data model does not exist yet (step deferred). {blue}Suggested - to confirm: the tables this epic needs, to be merged into the foundation data model later. Every tenant-owned table has `tenant_id` (T1) and a row-level policy added by `TenantPolicyBuilder.apply` (LLD-EPIC-PLT-01). Tables of other epics are read through a port and are not repeated.{/blue}")
    w("")
    w("{blue}")
    w("")
    w("| Table | Library (owner) | Main columns | Rule | Criteria |")
    w("|---|---|---|---|---|")
    for t in D.TABLES: w("| " + " | ".join(esc(x) for x in t) + " |")
    w("")
    w("{/blue}")
    w("")
    w("Read and write per story:")
    w("")
    w("| Story | Reads | Writes |")
    w("|---|---|---|")
    for a in D.RW: w("| " + " | ".join(esc(x) for x in a) + " |")
    w("")
    # ---- 6
    w("## 6. Slices")
    w("")
    nfe = len([s for s in D.SLICES if s["layer"] == "FE"])
    w(f"{len(D.SLICES)} slices ({len(D.SLICES) - nfe} back end, {nfe} front end), {len(rows)} files (sub-tasks), {len(classes)} classes. Sub-task kinds: **BE** back-end code ({count('BE')}), **FE** front-end code ({count('FE')}), **IN** infrastructure, pipeline, rule and document items ({count('IN')}; {{blue}}Suggested - to confirm: the skill defines IN as integration, this LLD uses it for items that are not application code, as the Security Baseline LLD does{{/blue}}). Each class is planned within 250 lines and each method within 30 lines. Admin screens are phase 2; this epic has {D.PHASE_NOTE}.")
    w("")
    if getattr(D, "FE_FOUNDATION", None):
        w(D.FE_FOUNDATION)
        w("")
    for sl in D.SLICES:
        ss = ", ".join(f"{snames[n]['id']}" for n in sl["stories"])
        w(f"### Slice {sl['no']}: {sl['title']} ({ss})")
        w("")
        crs = sorted({t for r in rows if r["slice"] == sl["no"] for t in r["crit"]})
        sizes = ", ".join(snames[n]["size"] for n in sl["stories"])
        w(f"Story: {snames[sl['stories'][0]]['name']}. Size: {sizes}. Layer: {'front end' if sl['layer']=='FE' else 'back end'}. Contract: {sl.get('contract','none')}. Criteria served: " + (", ".join(crs) if crs else "none") + " (AC-SEC-CUS-nn).")
        w("")
        if sl.get("note"): w(sl["note"]); w("")
        if sl.get("hf"):
            w("HF screens and states of this slice (the HF pages are the design; the stylesheet port and the shared frame come from the foundation rows of slice " + str(D.FE_FIRST) + "):")
            w("")
            w("| HF screen | States drawn | Link to the HF page |")
            w("|---|---|---|")
            for a in sl["hf"]: w("| " + " | ".join(esc(x) for x in a) + " |")
            w("")
            w("Component per HF block:")
            w("")
            w("| HF block | Component | File |")
            w("|---|---|---|")
            for a in sl["blocks"]: w("| " + " | ".join(esc(x) for x in a) + " |")
            w("")
        w("| Sub-task | File | Class: methods | Criteria | Contract | Action |")
        w("|---|---|---|---|---|---|")
        for r in [x for x in rows if x["slice"] == sl["no"]]:
            w(f"| {r['id']} | `{r['path']}` | {r['cls']}: {esc(r['meths'])} | {cc(r)} | {esc(r['contract'])} | {r['action']} |")
        w("")
        w("Steps of the main methods (control steps in bold words):")
        w("")
        w("| Method | Steps | Depends on |")
        w("|---|---|---|")
        for m, steps, dep in sl["steps"]: w(f"| {m} | {esc(steps)} | {esc(dep)} |")
        w("")
        if sl.get("diagram"):
            w(sl["diagram_title"]); w("")
            w("```mermaid"); w(sl["diagram"].strip("\n")); w("```"); w("")
    # ---- 7
    w("## 7. Contract ownership")
    w("")
    w("| Contract | Owner story | Use in this epic |")
    w("|---|---|---|")
    for a in D.OWNERSHIP: w("| " + " | ".join(esc(x) for x in a) + " |")
    w("")
    # ---- 7a
    w("## 7a. Security controls (OWASP control table)")
    w("")
    w(D.CTRL_INTRO)
    w("")
    w("| Code | Control (plain words) | Story or contract | Class.method | Sub-task | Epic criterion | Reuse or new |")
    w("|---|---|---|---|---|---|---|")
    codes = [f"A{n:02d}" for n in range(1, 11)]
    present = {c[0] for c in controls}
    for code in codes:
        cl = sorted([c for c in controls if c[0] == code], key=lambda c: (c[1], c[2]))
        for (cd, tail, sno, cls, meth, text, reuse, sid) in cl:
            w(f"| {cd} | {esc(text)} | {snames[sno]['id']} | {cls}.{meth} | {sid} | AC-SEC-CUS-{tail} | {esc(reuse)} |")
        if code not in present:
            w(f"| {code} | {esc(D.NA[code][0])} | none | N/A | none | none | {esc(D.NA[code][1])} |")
    w("")
    nctl = len(controls)
    w(f"{len(used)} criteria are placed in {nctl} control rows (a criterion used by two stories has one row for each story's class); {len([c for c in codes if c not in present])} codes are N/A with a reason. {D.CTRL_END}")
    w("")
    # ---- 8
    w("## 8. Integration and Dependencies")
    w("")
    w("### 8.1 What this epic needs from others")
    w("")
    w("| Need | Status | Where used | How reached | Stand-in until it exists |")
    w("|---|---|---|---|---|")
    for a in D.NEEDS: w("| " + " | ".join(a if "{blue}" in " ".join(a) else [esc(x) for x in a]) + " |")
    w("")
    w("### 8.2 What other epics need from this one")
    w("")
    w(D.OTHERS_NEED)
    w("")
    w("### 8.3 Risks")
    w("")
    w("| Risk | Effect | Answer |")
    w("|---|---|---|")
    for a in D.RISKS: w("| " + " | ".join(a if "{blue}" in " ".join(a) else [esc(x) for x in a]) + " |")
    w("")
    # ---- 9
    w("## 9. Build order")
    w("")
    w("By dependency, not by story number (sprint allocation comes at sprint planning).")
    w("")
    w("| Step | What | Slices | Needs |")
    w("|---|---|---|---|")
    for a in D.BUILD: w("| " + " | ".join(esc(x) for x in a) + " |")
    w("")
    # ---- 10
    w("## 10. Test plan summary")
    w("")
    n_ac = sum(len(s["ac"]) for s in stories["stories"])
    logic = [r for r in rows if r["kind"] in ("BE", "FE") and not r["meths"].startswith("(") and "up, down" not in r["meths"]]
    w(f"Counted from the stories: {len(stories['stories'])} stories, {n_ac} acceptance criteria ({len(used)} of them security criteria). The security tests (S) come one per control row of section 7a; the stories' own test plans give the rest.")
    w("")
    w("| Type | Tool | Count | Where the result goes |")
    w("|---|---|---|---|")
    w(f"| Unit (J) | Vitest, `*.spec.ts` beside the class | {len(logic)} files (one per class with logic) | test results folder of the module |")
    for a in D.TESTS: w("| " + " | ".join(esc(x) for x in a) + " |")
    w(f"| Security (S) | the tests of section 7a, `backend/tests/rbac`, `backend/tests/tenancy`, header and cookie tests | {nctl} (one per control row) | same |")
    w("")
    w(D.TEST_NOTE)
    w("")
    # ---- 11
    w("## 11. Open points")
    w("")
    w("{blue}Each point has a suggested answer; none is confirmed.{/blue}")
    w("")
    w("| # | Point | Suggested answer |")
    w("|---|---|---|")
    for a in D.OPEN: w("| " + " | ".join(esc(x) for x in a) + " |")
    w("")
    # ---- 12
    w("## 12. Version history")
    w("")
    w("| Version | Date | Change |")
    w("|---|---|---|")
    w(f"| {D.VERSION} | 29 Dec 2026 | First draft (pass 1) |")
    w("")
    out = root / D.OUT
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text("\n".join(L), encoding="utf-8")
    print("written", out)
    print("slices", len(D.SLICES), "files", len(rows), "classes", len(classes), "register", len(reg),
          "BE/FE/IN", count("BE"), count("FE"), count("IN"), "criteria", len(used), "control rows", nctl)
    for x in warnings: print("WARN", x)
    # every story in a slice
    inslice = {n for sl in D.SLICES for n in sl["stories"]}
    missing = [s["id"] for s in stories["stories"] if int(s["id"][-3:]) not in inslice]
    print("stories not in a slice:", missing)
    return rows
