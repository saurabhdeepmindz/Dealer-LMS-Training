# -*- coding: utf-8 -*-
"""Shared builder for the epic LLDs EPIC-CUS-03 and EPIC-CUS-04. Reads a data module D and the epic's stories.json.
D supplies the words; this file makes the IDs, section 7a and the counts so that tables cannot disagree.

Row = (path, class, methods, kind, use, extend, contract)
  kind: BE | FE | IN ; use: one line 'how another epic uses it' (empty = not in the epic's register); extend: True when the file exists already
Control = (story_no, ac_id, control_words, class, method, reuse_text)   reuse_text starts with 'Reuse' or 'New'
"""
import json
from pathlib import Path

CODES = [f"A{n:02d}" for n in range(1, 11)]


def esc(t):
    return str(t).replace("|", "/")


def cells(row):
    return "| " + " | ".join(esc(x) if "{blue}" not in str(x) else str(x).replace("|", "/") for x in row) + " |"


def build(D, root):
    root = Path(root)
    ST = json.load(open(root / D.STORIES_PATH, encoding="utf-8"))
    stories = {int(s["id"][-3:]): s for s in ST["stories"]}
    EP = D.EPIC_SHORT
    out = root / D.OUT
    out.parent.mkdir(parents=True, exist_ok=True)

    rows, seen = [], set()
    for sno in sorted(D.SLICES):
        sl = D.SLICES[sno]
        cnt = {}
        assert sno in stories, f"story {sno} unknown"
        for r in sl["rows"]:
            path, cls, meths, kind, use, ext, contract = r
            cnt[kind] = cnt.get(kind, 0) + 1
            sid = f"ST-{EP}-{sno:03d}-{kind}-{cnt[kind]:02d}"
            assert sid not in seen
            seen.add(sid)
            rows.append(dict(slice=sno, id=sid, path=path, cls=cls, meths=meths, kind=kind, use=use, ext=ext, contract=contract))
    assert set(D.SLICES) == set(stories), f"stories without slice: {set(stories) - set(D.SLICES)}"

    def count(k):
        return sum(1 for r in rows if r["kind"] == k)

    classes = sorted({r["cls"] for r in rows})
    logic_rows = [r for r in rows if r["kind"] in ("BE", "FE") and not r["meths"].startswith("(")]
    reg = [r for r in rows if r["use"]]

    story_ac, all_ac, n_story_ac = {}, set(), 0
    for sno, s in stories.items():
        for a in s["ac"]:
            n_story_ac += 1
            if a[1].startswith("AC-SEC"):
                all_ac.add(a[1])
        for k, v in (s.get("owasp") or {}).items():
            story_ac[(sno, k)] = v[0]
    ctrl = {}
    for c in D.CONTROLS:
        sno, ac, words, cls, meth, reuse = c
        assert (sno, ac) in story_ac, f"{ac} not in owasp of story {sno}"
        assert reuse.startswith(("Reuse", "New"))
        cand = [r for r in rows if r["cls"] == cls and r["slice"] == sno] or [r for r in rows if r["cls"] == cls]
        assert cand, f"control class {cls} has no row ({ac})"
        ctrl[(sno, ac)] = (story_ac[(sno, ac)], words, cls, meth, cand[0]["id"], reuse)
    missing = set(story_ac) - set(ctrl)
    assert not missing, f"controls missing: {sorted(missing)}"
    crit_total = len({ac for (_, ac) in ctrl})
    assert {ac for (_, ac) in ctrl} == all_ac, "criteria differ from stories"

    L = []
    w = L.append
    w(f"# LLD · {D.EPIC_ID} {D.TITLE}")
    w("")
    w(f"**Version {D.VERSION}** · {D.DATE} · Draft for review · Pass 1 (design only; pseudo-code comes after acceptance)  ")
    w("Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.")
    w("")
    w("[TOC]")
    w("")
    w("## 1. Purpose, scope, status")
    w("")
    w(D.PURPOSE)
    w("")
    w("| Item | Value |")
    w("|---|---|")
    nbe = sum(1 for s in stories.values() if s["type"] == "BE")
    nfe = sum(1 for s in stories.values() if s["type"] == "FE")
    nin = sum(1 for s in stories.values() if s["type"] == "INT")
    w(f"| Stories | {len(stories)} (US-{EP}-001 to {len(stories):03d}): {nbe} back end, {nfe} front end, {nin} interface. Every story is in one slice. |")
    w(f"| Epic security criteria | {crit_total} different AC-SEC criteria, {len(ctrl)} control rows in section 7a (one per story and criterion) |")
    w(f"| Contracts owned | {', '.join(c['id'] for c in ST['contracts'])} |")
    w(f"| Screens | {D.SCREENS_TEXT} |")
    w("| Phase | Back-end and customer front-end slices are phase 1. Admin screens are phase 2 and are not in this epic. |")
    w("| Sources read | The epic and its stories; the high-fidelity pages named in the front-end slices; project structure v0.6; the back-end and front-end scaffold; HLD v3; the contract files in `docs/openapi`; the finished LLD of EPIC-PLT-01 (platform security classes) |")
    w("| Status | Draft v0.1 for review |")
    w("")
    w("**Documents that do not exist yet.** There is **no coding and documentation standard** and **no foundation data model** in this project (those steps were deferred). So: (1) the limits are taken from the skill: **250 lines per class and 30 lines per method**; (2) the tables this epic needs are listed in section 5, marked {blue}Suggested - to confirm{/blue}, and move into the foundation data model when it is written.")
    w("")
    w("**Paths.** Back-end paths start at `source-code/backend`, front-end paths at `source-code/frontend`, documents at the repository root `docs/`.")
    w("")
    w("## 2. Approach in plain words")
    w("")
    for x in D.APPROACH:
        w("- " + x)
    w("")
    w("## 3. Reuse and change register")
    w("")
    w("### 3.1 What exists in the source today")
    w("")
    w("| Item | What is there | Action | Why |")
    w("|---|---|---|---|")
    for a in D.REG_SRC:
        w(cells(a))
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
        w(cells(a))
    w("")
    w("### 3.4 Classes of this epic that other epics use (reuse register)")
    w("")
    w("Names, folders and methods in this table are stable once the LLD is accepted. Columns: class, folder, methods, how another epic uses it, sub-task.")
    w("")
    w("| Class | Folder | Methods | How another epic uses it | Sub-task |")
    w("|---|---|---|---|---|")
    for r in reg:
        w(f"| {r['cls']} | `{r['path'].rsplit('/', 1)[0]}/` | {esc(r['meths'])} | {esc(r['use'])} | {r['id']} |")
    w("")
    w("### 3.5 Classes cited from other epics")
    w("")
    w("These classes are **not** designed here. The owner epic writes them once; this epic cites them. Where the owner LLD does not exist yet it is written as `(to come)` and a stand-in port keeps this epic from being blocked. Classes of EPIC-PLT-01 are cited by name in the steps tables and in section 7a.")
    w("")
    w("| Class | Owner (LLD) | Used by this epic for | Stand-in until the owner exists |")
    w("|---|---|---|---|")
    for a in D.CITED:
        w(cells(a))
    w("")
    w("## 4. Architecture")
    w("")
    for blk in D.ARCH:
        w(blk)
        w("")
    w("## 5. Data")
    w("")
    w(D.DATA_INTRO)
    w("")
    w("{blue}")
    w("")
    w("| Table | Library (owner) | Main columns | Rule | Criteria |")
    w("|---|---|---|---|---|")
    for t in D.TABLES:
        w(cells(t))
    w("")
    w("{/blue}")
    w("")
    w("Read and write per story (tables of other epics are read only):")
    w("")
    w("| Story | Reads | Writes |")
    w("|---|---|---|")
    for a in D.RW:
        w(cells(a))
    w("")
    w("## 6. Slices")
    w("")
    w(f"{len(D.SLICES)} slices (one per story), {len(rows)} files (sub-tasks), {len(classes)} classes. Sub-task kinds: **BE** back-end code ({count('BE')}), **FE** front-end code ({count('FE')}), **IN** document, test or story items ({count('IN')}). A migration is listed as a class named `<Name>Migration` so that it has an ID. A repository is one row for its folder (`contract.ts`, `database.ts`, `index.ts` are made together). Each class is planned within 250 lines and each method within 30 lines. Back-end slices and customer screens are phase 1; there is no admin screen in this epic.")
    w("")
    w("### 6.0 Foundation shared by the slices")
    w("")
    w(D.FOUNDATION)
    w("")
    for sno in sorted(D.SLICES):
        sd = D.SLICES[sno]
        s = stories[sno]
        own = ", ".join(s.get("owns") or []) or "none"
        w(f"### Slice {sno}: {sd['title']} (US-{EP}-{sno:03d})")
        w("")
        w(f"Story: {s['name']}. Type: {s['type']}. Size: {s['size']}. Contracts owned: {own}. Screens: {', '.join(s.get('screens') or []) or 'none'}. Layer and phase: {sd['phase']}.")
        w("")
        if sd.get("note"):
            w(sd["note"])
            w("")
        w("| Sub-task | File | Class: methods | Story | Contract | Action |")
        w("|---|---|---|---|---|---|")
        for r in [x for x in rows if x["slice"] == sno]:
            act = "extend" if r["ext"] else "new"
            w(f"| {r['id']} | `{r['path']}` | {r['cls']}: {esc(r['meths'])} | US-{EP}-{sno:03d} | {esc(r['contract'])} | {act} |")
        w("")
        if sd.get("hf"):
            w("High-fidelity screens and states (page, state, what it shows and the component that draws it):")
            w("")
            w("| HF page and state | What it shows | Component |")
            w("|---|---|---|")
            for h in sd["hf"]:
                w(cells(h))
            w("")
        if sd.get("steps"):
            w("Steps of the main methods (control steps in bold words):")
            w("")
            w("| Method | Steps | Depends on |")
            w("|---|---|---|")
            for m, steps, dep in sd["steps"]:
                w(f"| {m} | {esc(steps)} | {esc(dep)} |")
            w("")
        if sd.get("diagram"):
            w(sd["diagram"])
            w("")
    w("## 7. Contract ownership")
    w("")
    w("| Contract | Owner story | Use in this epic |")
    w("|---|---|---|")
    for a in D.CONTRACTS:
        w(cells(a))
    w("")
    w("## 7a. Security controls (OWASP control table)")
    w("")
    w(f"One row per control, grouped under A01 to A10; one row for each story and criterion. All {crit_total} criteria of the stories are here. The security controls of the platform are not written again: the last column names the class of EPIC-PLT-01 that gives the control, and the class and sub-task of the row are the ones of this epic that call or configure it. Codes with no control in this epic are shown as N/A with the reason.")
    w("")
    w("| Code | Control (plain words) | Story or contract | Class.method | Sub-task | Epic criterion | Reuse or new |")
    w("|---|---|---|---|---|---|---|")
    used = set()
    for k in sorted(ctrl, key=lambda k: (ctrl[k][0], k[1], k[0])):
        code, words, cls, meth, sid, reuse = ctrl[k]
        w(f"| {code} | {esc(words)} | US-{EP}-{k[0]:03d} | {cls}.{meth} | {sid} | {k[1]} | {esc(reuse)} |")
        used.add(code)
    for c in CODES:
        if c not in used:
            assert c in D.NA, f"{c} needs a control or an N/A reason"
            w(f"| {c} | {esc(D.NA[c][0])} | none | N/A | none | none | {esc(D.NA[c][1])} |")
    w("")
    w(D.SEC_NOTE)
    w("")
    w("## 8. Integration and Dependencies")
    w("")
    w("### 8.1 What this epic needs from others")
    w("")
    w("| Need | Status | Where used | How reached | Stand-in until it exists |")
    w("|---|---|---|---|---|")
    for a in D.NEEDS:
        w(cells(a))
    w("")
    w("### 8.2 What other epics need from this one")
    w("")
    w(D.NEEDED_BY)
    w("")
    w("### 8.3 Risks")
    w("")
    w("| Risk | Effect | Answer |")
    w("|---|---|---|")
    for a in D.RISKS:
        w(cells(a))
    w("")
    w("## 9. Build order")
    w("")
    w("By dependency, not by story number (sprint allocation comes at sprint planning).")
    w("")
    w("| Step | What | Slices | Needs |")
    w("|---|---|---|---|")
    for a in D.BUILD:
        w(cells(a))
    w("")
    w("## 10. Test plan summary")
    w("")
    n_api = sum(1 + len(c["errors"]) for c in ST["contracts"])
    w(f"Counted from the stories: {len(stories)} stories, {n_story_ac} acceptance criteria, of which {crit_total} different ones are security criteria (AC-SEC). The security tests (S) come one per control row of section 7a ({len(ctrl)}).")
    w("")
    w("| Type | Tool | Count | Where the result goes |")
    w("|---|---|---|---|")
    w(f"| Unit (J) | Vitest, `*.spec.ts` beside the class (back end) and `*.test.tsx` beside the component (front end) | {len(logic_rows)} files (one per class with logic) | test results folder of the module |")
    w(f"| API (P) | Vitest with supertest, `backend/tests/api` | {n_api} (one per contract operation and one per documented error code) | same |")
    w(f"| Contract (C) | contract test against the files in `docs/openapi` | {len(ST['contracts'])} (one per owned contract) | same |")
    w(f"| Security (S) | tests of section 7a, `backend/tests/rbac`, `backend/tests/tenancy`, header and text-display tests | {len(ctrl)} (one per control row) | same |")
    w(f"| End-to-end (E) | Playwright, `frontend/tests/e2e` | {len(D.E2E)} journeys: " + "; ".join(D.E2E) + " | same |")
    w(f"| UX | Playwright and axe, `frontend/tests/ux`, one per HF screen and state | {len(D.UX)}: " + "; ".join(D.UX) + " | same |")
    w("| Workflow (WF-) and integration (IT-) journeys | the owning epics | " + D.WF + " | - |")
    w("")
    w("{blue}The dedicated OWASP (O), negative-case (N) and performance (F) suites are listed here by name once their skills exist: " + D.SUITES + "{/blue}")
    w("")
    w("## 11. Open points")
    w("")
    w("{blue}Each point has a suggested answer; none is confirmed.{/blue}")
    w("")
    w("| # | Point | Suggested answer |")
    w("|---|---|---|")
    for a in D.OPEN:
        w(cells(a))
    w("")
    w("## 12. Version history")
    w("")
    w("| Version | Date | Change |")
    w("|---|---|---|")
    w(f"| {D.VERSION} | {D.DATE} | First draft (pass 1) |")
    w("")
    out.write_text("\n".join(L), encoding="utf-8")
    print("written", out)
    print("slices", len(D.SLICES), "files", len(rows), "classes", len(classes), "register", len(reg),
          "BE/FE/IN", count("BE"), count("FE"), count("IN"), "controls", len(ctrl), "criteria", crit_total)
    print("cited:", "; ".join(sorted({c[0] for c in D.CITED})))
    txt = "\n".join(L)
    for sno in stories:
        assert f"US-{EP}-{sno:03d}" in txt
