# -*- coding: utf-8 -*-
"""Shared builder of the epic LLDs written for EPIC-PLT-02, EPIC-RWD-01 and EPIC-DLR-01 (same shape as the pilot builder).
The epic file (build_lld_<epic>.py) holds the data; this file makes the IDs, the register, section 7a, the
'platform classes called' tables and the counts, so the tables and the IDs cannot disagree.
Row = (path, class, methods, criteria, kind, use, extend, contract)
  criteria : '' or '01,03' (security criterion numbers served; the number is the last two digits of AC-SEC-<epic>-X-nn)
  kind     : BE | FE | IN ; use: one line 'how another epic uses it' (empty = not in this epic's reuse register)
Control spec: n -> (slice no, class, method, [platform 'Class.method', ...] or None for New, text or None)
"""
import json, re, sys
from pathlib import Path

CODES = [f"A{n:02d}" for n in range(1, 11)]
PLT01 = "LLD-EPIC-PLT-01"
NA_LABEL = {"A01": "Who may do what", "A02": "Protection of sensitive data and secrets", "A03": "Untrusted input", "A04": "Flaws in the flow (order, repeats, limits)",
            "A05": "Settings and defaults", "A06": "Libraries and their versions", "A07": "Sign-in, session, passwords", "A08": "Integrity of files, updates and data in transit",
            "A09": "Audit and logging", "A10": "Calls to other addresses on a user's behalf"}


def esc(t):
    return str(t).replace("|", "/")


def _read_table(md, heading, stop):
    reg, on = {}, False
    for ln in md.splitlines():
        if ln.startswith(heading):
            on = True
            continue
        if on and ln.startswith(stop):
            break
        if on and ln.startswith("| ") and not ln.startswith("| Class") and not ln.startswith("|---"):
            c = [x.strip() for x in ln.strip().strip("|").split("|")]
            if len(c) >= 5:
                reg[c[0]] = dict(folder=c[1].strip("`"), methods=c[2], use=c[3], st=c[4])
    return reg


def load_register(root):
    md = (Path(root) / "docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md").read_text(encoding="utf-8")
    reg = _read_table(md, "### Platform security classes", "## ")
    assert len(reg) > 100, "register not read"
    return reg


def load_register2(root):
    p = Path(root) / "docs/modules/PLT/lld/EPIC-PLT-02/LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md"
    if not p.exists():
        return {}
    return _read_table(p.read_text(encoding="utf-8"), "### 3.5 Classes of this epic", "## ")


def build(cfg, root):
    root = Path(root)
    REG1 = load_register(root)
    REG2 = load_register2(root)
    REG = REG1
    PLT02 = 'LLD-EPIC-PLT-02'

    def look(tok):
        if tok.startswith('PLT02:'):
            tok = tok[6:]
            return PLT02, tok.split('.')[0], (tok.split('.')[1] if '.' in tok else ''), REG2
        return PLT01, tok.split('.')[0], (tok.split('.')[1] if '.' in tok else ''), REG1
    E = cfg["epic"]                       # PLT02
    EID = cfg["epic_id"]                  # EPIC-PLT-02
    ST = json.load(open(root / cfg["stories_path"], encoding="utf-8"))
    stories = ST["stories"]
    sno = lambda s: int(s["id"][-3:])
    story_of = {sno(s): s for s in stories}
    # --- security criteria of the epic
    crit_text, crit_code, crit_stories = {}, {}, {}
    for s in stories:
        for a in s["ac"]:
            if str(a[1]).lstrip("{blue}").startswith("AC-SEC"):
                n = int(a[1][-2:])
                crit_text.setdefault(n, re.sub(r"^\{blue\}", "", a[2]))
                crit_stories.setdefault(n, []).append(sno(s))
        for k, v in s.get("owasp", {}).items():
            crit_code[int(k[-2:])] = v[0]
    assert set(crit_text) == set(crit_code), (sorted(crit_text), sorted(crit_code))
    n_story_ac = sum(len(s["ac"]) for s in stories)
    ac = lambda n: f"AC-SEC-{E}-X-{n:02d}"

    # --- rows and ids
    rows, seen = [], set()
    slices = cfg["slices"]
    for sl in slices:
        cnt = {}
        for r in sl["rows"]:
            path, cls, meths, crits, kind, use, ext, contract = r
            cnt[kind] = cnt.get(kind, 0) + 1
            sid = f"ST-{E}-{sl['no']:03d}-{kind}-{cnt[kind]:02d}"
            assert sid not in seen
            seen.add(sid)
            cl = [int(x) for x in re.split(r"[ ,]+", crits.strip()) if x] if crits.strip() else []
            rows.append(dict(slice=sl["no"], id=sid, path=path, cls=cls, meths=meths, crits=cl, kind=kind, use=use, ext=ext, contract=contract))
    classes = sorted({r["cls"] for r in rows})
    count = lambda k: sum(1 for r in rows if r["kind"] == k)
    logic_rows = [r for r in rows if r["kind"] in ("BE", "FE") and not r["meths"].startswith("(")]
    reg_own = [r for r in rows if r["use"]]

    # --- controls
    spec = cfg["controls"]
    assert sorted(spec) == sorted(crit_text), ("controls missing", sorted(set(crit_text) ^ set(spec)))
    ctrl = {}
    for n, (sn, cls, meth, reuse, text) in spec.items():
        cand = [r for r in rows if r["slice"] == sn and r["cls"] == cls]
        assert cand, f"criterion {n}: class {cls} not in slice {sn}"
        r = cand[0]
        if n not in r["crits"]:
            r["crits"].append(n)
        for pc in (reuse or []):
            lld, c, m, RG = look(pc)
            assert c in RG, f"platform class {c} not in the {lld} register"
            ms = [x.strip() for x in re.split(r",", RG[c]["methods"])]
            ident = [x for x in ms if re.match(r"^[A-Za-z_$][\w$]*$", x)]
            assert (not ident) or m in ident, f"{pc}: method not in register {ms}"
        ctrl[n] = (r, meth, reuse, text)
    for n in crit_text:
        assert any(n in r["crits"] for r in rows)
    for s in stories:
        assert any(r["slice"] == sno(s) for r in rows) or any(sno(s) in sl.get("stories", []) for sl in slices), f"story {s['id']} not in a slice"

    # --- platform classes called per slice (from the control reuse and from the slice's own 'calls')
    called = {}
    for sl in slices:
        called[sl["no"]] = {}
    for n, (r, meth, reuse, text) in ctrl.items():
        for pc in (reuse or []):
            lld, c, m, RG = look(pc)
            if lld == PLT02:
                c = c + " (" + PLT02 + ")"
            called[r["slice"]].setdefault(c, {"m": set(), "n": set()})
            called[r["slice"]][c]["m"].add(m)
            called[r["slice"]][c]["n"].add(n)
    for sl in slices:
        for (c, m, why) in sl.get("calls", []):
            lld, c0, _, RG = look(c)
            assert c0 in RG, f"{c} not in the register"
            if lld == PLT02:
                c = c0 + " (" + PLT02 + ")"
            called[sl["no"]].setdefault(c, {"m": set(), "n": set()})
            called[sl["no"]][c]["m"].add(m)
            called[sl["no"]][c].setdefault("why", why)
    all_called = sorted({c for d in called.values() for c in d})

    L = []
    w = L.append
    v = cfg.get("version", "0.1")
    w(f"# LLD · {EID} {cfg['title']}")
    w("")
    w(f"**Version {v}** · 29 Dec 2026 · Draft for review · Pass 1 (design only; pseudo-code comes after acceptance)  ")
    w("Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.")
    w("")
    w("[TOC]")
    w("")
    # ---------- 1
    w("## 1. Purpose, scope, status")
    w("")
    w(cfg["purpose"])
    w("")
    w("| Item | Value |")
    w("|---|---|")
    for a, b in cfg["sec1"]:
        w(f"| {a} | {esc(b) if '{blue}' not in b else b.replace('|', '/')} |")
    w(f"| Status | Draft v{v} for review |")
    w("")
    w("**Documents that do not exist yet.** There is **no coding and documentation standard** and **no foundation data model** in this project (those pipeline steps were deferred). So: (1) the limits of this LLD are taken from the skill, **250 lines per class and 30 lines per method**; (2) the trace tags and class block rules are those of the skill; (3) the data this epic needs is listed in section 5, marked {blue}Suggested - to confirm{/blue}, and moves into the foundation data model when that step is done.")
    w("")
    w("**Paths.** Back-end paths start at `source-code/backend`, front-end paths at `source-code/frontend`, build and infrastructure files at `source-code/` (their final place is fixed by the later step create-ci-cd), and `docs/` at the repository root.")
    w("")
    # ---------- 2
    w("## 2. Approach in plain words")
    w("")
    for b in cfg["approach"]:
        w(f"- {b}")
    w("")
    # ---------- 3
    w("## 3. Reuse and change register")
    w("")
    w("### 3.1 What exists in the source today")
    w("")
    w("| Item | What is there | Action | Why |")
    w("|---|---|---|---|")
    for a in cfg["reg_src"]:
        w("| " + " | ".join(esc(x) for x in a) + " |")
    w("")
    w("### 3.2 Platform and domain")
    w("")
    w(cfg["platform_domain"])
    w("")
    w("### 3.3 Story hint and class name")
    w("")
    w("The stories name classes and folders in their hints. Where this LLD uses another name or folder, the table says why. Nothing else changes.")
    w("")
    w("| Story hint | Class in this LLD | Reason |")
    w("|---|---|---|")
    for a in cfg["hints"]:
        w("| " + " | ".join(esc(x) if "{blue}" not in x else x.replace("|", "/") for x in a) + " |")
    w("")
    w("### 3.4 Platform classes reused from other LLDs (LLD-EPIC-PLT-01, and LLD-EPIC-PLT-02 where marked)")
    w("")
    w(f"Every class below is in the table **Platform security classes (reuse register)** of the {PLT01} LLD, or in section 3.5 of LLD-EPIC-PLT-02 where marked; its name, folder and methods are not changed here. The slices say where each one is called.")
    w("")
    w("| Platform class | Methods used here | Called in slice |")
    w("|---|---|---|")
    for c in all_called:
        ms = sorted({m for d in called.values() if c in d for m in d[c]["m"]})
        sls = ", ".join(str(k) for k, d in called.items() if c in d)
        w(f"| {c} | {', '.join(ms)} | {sls} |")
    w("")
    if reg_own:
        w("### 3.5 Classes of this epic that other epics use (reuse register of this epic)")
        w("")
        w("Names, folders and methods are stable once this LLD is accepted. Columns: class, folder, methods, how another epic uses it, sub-task.")
        w("")
        w("| Class | Folder | Methods | How another epic uses it | Sub-task |")
        w("|---|---|---|---|---|")
        for r in reg_own:
            w(f"| {r['cls']} | `{r['path'].rsplit('/', 1)[0]}/` | {esc(r['meths'])} | {esc(r['use'])} | {r['id']} |")
        w("")
    # ---------- 4
    w("## 4. Architecture")
    w("")
    w("### 4.1 Back-end layers and classes")
    w("")
    w("```mermaid")
    w(cfg["diagram"].strip("\n"))
    w("```")
    w("")
    w(cfg["diagram_note"])
    w("")
    n = 2
    for title, body in cfg.get("extra_diagrams", []):
        w(f"### 4.{n} {title}")
        w("")
        w("```mermaid")
        w(body.strip("\n"))
        w("```")
        w("")
        n += 1
    w(f"### 4.{n} Front-end folders")
    w("")
    w(cfg["fe_text"])
    w("")
    # ---------- 5
    w("## 5. Data")
    w("")
    w(cfg["data_intro"])
    w("")
    w("{blue}")
    w("")
    w("| Table | Library (owner) | Main columns | Rule | Criteria |")
    w("|---|---|---|---|---|")
    for t in cfg["tables"]:
        w("| " + " | ".join(esc(x) for x in t) + " |")
    w("")
    w("{/blue}")
    w("")
    w("Read and write per story (tables of other epics are read only):")
    w("")
    w("| Story | Reads | Writes |")
    w("|---|---|---|")
    for a in cfg["rw"]:
        w("| " + " | ".join(esc(x) for x in a) + " |")
    w("")
    # ---------- 6
    w("## 6. Slices")
    w("")
    w(cfg["slices_intro"].format(n=len(slices), files=len(rows), classes=len(classes), be=count("BE"), fe=count("FE"), inn=count("IN")))
    w("")
    for sl in slices:
        sn = sl["no"]
        ss = [story_of[x] for x in sl.get("stories", [sn])]
        crs = sorted({n for r in rows if r["slice"] == sn for n in r["crits"]})
        head = ", ".join(s["id"] for s in ss)
        w(f"### Slice {sn}: {sl['title']} ({head})")
        w("")
        w("Story: " + "; ".join(f"{s['name']} (size {s.get('size', '-')})" for s in ss) + ". Criteria served: " + (", ".join(f"{k:02d}" for k in crs) if crs else "none of the security criteria") + f" (AC-SEC-{E}-X-nn). Phase: {sl.get('phase', cfg['phase_short'])}.")
        w("")
        if sl.get("note"):
            w(sl["note"])
            w("")
        w("| Sub-task | File | Class: methods | Criteria | Contract | Action |")
        w("|---|---|---|---|---|---|")
        for r in [x for x in rows if x["slice"] == sn]:
            w(f"| {r['id']} | `{r['path']}` | {r['cls']}: {esc(r['meths'])} | {', '.join(f'{k:02d}' for k in r['crits']) or '-'} | {r['contract']} | {'extend' if r['ext'] else 'new'} |")
        w("")
        w("Steps of the main methods (control steps in bold words):")
        w("")
        w("| Method | Steps | Depends on |")
        w("|---|---|---|")
        for m, steps, dep in sl["steps"]:
            w(f"| {m} | {esc(steps)} | {esc(dep)} |")
        w("")
        if called[sn]:
            w("Platform classes called by this slice (calls, not redesigned):")
            w("")
            w("| Platform class | Methods | Used for criteria |")
            w("|---|---|---|")
            for c, d in sorted(called[sn].items()):
                cs = ", ".join(f"{k:02d}" for k in sorted(d["n"])) if d["n"] else d.get("why", "-")
                if d["n"] and d.get("why"):
                    cs += "; " + d["why"]
                w(f"| {c} | {', '.join(sorted(d['m']))} | {cs} |")
            w("")
        if sl.get("cites"):
            w("Classes of other epics that this slice calls (cited, not written here):")
            w("")
            w("| Class | Owner | Stand-in until it exists | Why |")
            w("|---|---|---|---|")
            for c in sl["cites"]:
                w("| " + " | ".join(esc(x) for x in c) + " |")
            w("")
        if sl.get("diagram"):
            w(sl.get("diagram_title", "Sequence of the main flow:"))
            w("")
            w("```mermaid")
            w(sl["diagram"].strip("\n"))
            w("```")
            w("")
    # ---------- 7
    w("## 7. Contract ownership")
    w("")
    w("| Contract | Owner story | Use in this epic |")
    w("|---|---|---|")
    for a in cfg["contracts"]:
        w("| " + " | ".join(esc(x) if "{blue}" not in x else x.replace("|", "/") for x in a) + " |")
    w("")
    # ---------- 7a
    w("## 7a. Security controls (OWASP control table)")
    w("")
    w(cfg["sec_intro"].format(n=len(crit_text)))
    w("")
    w("| Code | Control (plain words) | Story or contract | Class.method | Sub-task | Epic criterion | Reuse or new |")
    w("|---|---|---|---|---|---|---|")
    placed = 0
    for code in CODES:
        ns = sorted(k for k in crit_text if crit_code[k] == code)
        if not ns:
            reason = cfg["na"][code]
            assert len(reason) >= 8
            w(f"| {code} | {esc(NA_LABEL[code])} | none | N/A | none | none | Not applicable: {esc(reason)} |")
            continue
        for k in ns:
            r, meth, reuse, text = ctrl[k]
            t = text or crit_text[k].split(", then ", 1)[-1].rstrip(".")
            t = t[0].upper() + t[1:]
            if len(t) > 230:
                t = t[:227].rsplit(" ", 1)[0] + " ..."
            sid = "US-" + EID.split("EPIC-")[1].replace("-", "") + f"-{crit_stories[k][0]:03d}"
            if reuse:
                grp = {}
                for pc in reuse:
                    lld, c, _, _ = look(pc)
                    if c not in grp.setdefault(lld, []):
                        grp[lld].append(c)
                cl = [", ".join(v) + f" ({k})" for k, v in grp.items()]
                last = "Reuse " + "; ".join(cl)
            else:
                last = "New" + (f": {cfg['new_why'][k]}" if k in cfg.get("new_why", {}) else "")
            w(f"| {code} | {esc(t)} | {sid} | {r['cls']}.{meth} | {r['id']} | {ac(k)} | {esc(last)} |")
            placed += 1
    w("")
    w(cfg["sec_after"])
    w("")
    # ---------- 8
    w("## 8. Integration and Dependencies")
    w("")
    w("### 8.1 What this epic needs from others")
    w("")
    w("| Need | Status | Where used | How reached | Stand-in until it exists |")
    w("|---|---|---|---|---|")
    for a in cfg["needs"]:
        w("| " + " | ".join(esc(x) if "{blue}" not in x else x.replace("|", "/") for x in a) + " |")
    w("")
    w("### 8.2 What other epics need from this one")
    w("")
    w(cfg["others_need"])
    w("")
    w("### 8.3 Risks")
    w("")
    w("| Risk | Effect | Answer |")
    w("|---|---|---|")
    for a in cfg["risks"]:
        w("| " + " | ".join(x if "{blue}" in x else esc(x) for x in a) + " |")
    w("")
    # ---------- 9
    w("## 9. Build order")
    w("")
    w("By dependency, not by story number (sprint allocation comes at sprint planning).")
    w("")
    w("| Step | What | Slices | Needs |")
    w("|---|---|---|---|")
    for a in cfg["build"]:
        w("| " + " | ".join(esc(x) for x in a) + " |")
    w("")
    # ---------- 10
    w("## 10. Test plan summary")
    w("")
    ctx = dict(logic=len(logic_rows), n_sec=len(crit_text), n_ac=n_story_ac, n_st=len(stories), files=len(rows))
    w(cfg["test_intro"].format(**ctx))
    w("")
    w("| Type | Tool | Count | Where the result goes |")
    w("|---|---|---|---|")
    for a in cfg["tests"](ctx):
        w("| " + " | ".join(esc(x) for x in a) + " |")
    w("")
    w(cfg["test_after"])
    w("")
    # ---------- 11
    w("## 11. Open points")
    w("")
    w("{blue}Each point has a suggested answer; none is confirmed.{/blue}")
    w("")
    w("| # | Point | Suggested answer |")
    w("|---|---|---|")
    for a in cfg["points"]:
        w("| " + " | ".join(esc(x) for x in a) + " |")
    w("")
    # ---------- 12
    w("## 12. Version history")
    w("")
    w("| Version | Date | Change |")
    w("|---|---|---|")
    w(f"| {v} | 29 Dec 2026 | First draft (pass 1) |")
    w("")
    out = root / cfg["out"]
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text("\n".join(L), encoding="utf-8")
    cited = sorted({c[0] + " (" + c[1] + ")" for sl in slices for c in sl.get("cites", [])})
    print("written", out)
    print(f"slices {len(slices)} files {len(rows)} classes {len(classes)} BE/FE/IN {count('BE')}/{count('FE')}/{count('IN')} register {len(reg_own)} criteria placed {placed}/{len(crit_text)} (+{sum(1 for c in CODES if not any(crit_code[k]==c for k in crit_text))} N/A)")
    print("platform classes called:", len(all_called))
    print("cited from other epics:", "; ".join(cited))
    return dict(rows=rows, ctx=ctx)
