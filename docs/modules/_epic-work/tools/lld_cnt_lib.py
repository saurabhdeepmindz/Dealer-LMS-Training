# -*- coding: utf-8 -*-
"""Shared builder of the four CNT epic LLDs (EPIC-CNT-01 to 04). Pattern of build_lld_plt01.py, but one library:
the data of each epic is in lld_cnt0N_data.py, the sections are made here, so IDs, register, section 7a and counts cannot disagree.

Row of a slice = (path, class, methods, criteria, kind, use, extend)
  criteria: tail of the epic criteria, e.g. '27-01' or 'X-03' (comma separated)
  kind: BE | FE | IN ; use: one line 'how another epic uses it' (empty = not in the reuse register) ; extend: True when the file exists in the scaffold
Run through build_lld_cnt01.py ... build_lld_cnt04.py:  python -I build_lld_cnt01.py <repo root>
"""
import json, re, sys
from pathlib import Path

DATE = "29 Dec 2026"
VERSION = "0.1"


def esc(t):
    return str(t).replace("|", "/")


def contract_of(r, story):
    own = story.get("owns") or []
    if own and ("controller" in r["path"] or ".dto." in r["path"] or "transformer" in r["path"]):
        return ", ".join(own)
    return "none (internal)"


class Epic:
    def __init__(self, root, short, eid, folder, slug, title, module="CNT"):
        self.root = Path(root)
        self.short, self.eid, self.folder, self.slug, self.title, self.module = short, eid, folder, slug, title, module
        self.stories_path = self.root / f"docs/modules/{module}/stories/{eid.replace('EPIC-', 'EPIC-')}-{slug}/stories.json"
        self.stories_path = next((self.root / f"docs/modules/{module}/stories").glob(f"{eid}-*/stories.json"))
        self.S = json.load(open(self.stories_path, encoding="utf-8"))
        self.out_dir = self.root / f"docs/modules/{module}/lld/{eid}"
        self.out = self.out_dir / f"LLD-{eid}-{slug}-v{VERSION}.md"
        self.slices = {}
        self.cites = []      # (class, source LLD, how)
        plt = (self.root / "docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md").read_text(encoding="utf-8")
        reg = plt.split("### Platform security classes (reuse register)")[1].split("## 4. Architecture")[0]
        self.plt = {}
        for ln in reg.splitlines():
            m = re.match(r"\| (\w+) \| `([^`]+)` \| ([^|]*) \|", ln)
            if m and m.group(1) != "Class":
                self.plt[m.group(1)] = (m.group(2), m.group(3).strip())
        self.crit = {}   # tail -> dict(code, stories[list of story no], text)
        for s in self.S["stories"]:
            sno = int(s["id"][-3:])
            for k, v in (s.get("owasp") or {}).items():
                tail = k.replace(f"AC-SEC-{short}-", "")
                self.crit.setdefault(tail, dict(code=v[0], stories=[], text=""))["stories"].append(sno)
            for a in s["ac"]:
                if a[1].startswith("AC-SEC"):
                    tail = a[1].replace(f"AC-SEC-{short}-", "")
                    self.crit.setdefault(tail, dict(code="?", stories=[], text=a[2]))["text"] = a[2]

    # ----- data entry
    def sl(self, no, title, layer, rows, steps, note="", screens=None, hf=None, diagram="", phase=1, cites=()):
        self.slices[no] = dict(title=title, layer=layer, rows=rows, steps=steps, note=note, screens=screens or [], hf=hf or [],
                               diagram=diagram, phase=phase)
        for c in cites:
            self.cites.append((c[0], c[1], c[2], no))

    # ----- build
    def build(self, D):
        S, short = self.S, self.short
        stories = {int(s["id"][-3:]): s for s in S["stories"]}
        rows, seen = [], set()
        for sno in sorted(self.slices):
            cnt = {}
            for r in self.slices[sno]["rows"]:
                path, cls, meths, crit, kind, use, ext = r
                cnt[kind] = cnt.get(kind, 0) + 1
                sid = f"ST-{short}-{sno:03d}-{kind}-{cnt[kind]:02d}"
                assert sid not in seen; seen.add(sid)
                crits = [c.strip() for c in crit.split(",") if c.strip()]
                for c in crits: assert c in self.crit, f"{c} is not a criterion of {short}"
                rows.append(dict(slice=sno, id=sid, path=path, cls=cls, meths=meths, crits=crits, kind=kind, use=use, ext=ext))
        self.rows = rows
        by_cls = {}
        for r in rows:
            assert r["cls"] not in by_cls or by_cls[r["cls"]]["slice"] == r["slice"] or r["cls"].startswith("("), f"class {r['cls']} written twice"
            by_cls.setdefault(r["cls"], r)
        classes = sorted({r["cls"] for r in rows})
        reg = [r for r in rows if r["use"]]
        def count(k): return sum(1 for r in rows if r["kind"] == k)
        # control rows
        control = {}
        for tail, info in self.crit.items():
            clsm = D.CTRL[tail][1]
            cls, meth = clsm.split(".")
            assert cls in by_cls, f"{tail}: class {cls} is in no slice"
            r = by_cls[cls]
            control[tail] = (r, meth)
        for tail in self.crit: assert tail in D.CTRL, f"no control words for {tail}"
        for tail in D.CTRL: assert tail in self.crit, f"control words for unknown {tail}"
        # check reuse names
        for tail, c in D.CTRL.items():
            if c[2].startswith("Reuse"):
                for m in re.findall(r"(\w+)\.\w+", c[2]):
                    assert m in self.plt or m in D.OTHER_LLD, f"{tail}: {m} is not in the PLT-01 register nor in the cited LLDs"
        L = []; w = L.append
        ac = lambda t: f"AC-SEC-{short}-{t}"
        n_ac = sum(len(s["ac"]) for s in S["stories"])
        n_sec = len(self.crit)
        n_be_st = sum(1 for s in S["stories"] if "(phase 1)" in s["name"])
        n_fe_st = len(S["stories"]) - n_be_st
        # ---------- title and 1
        w(f"# LLD · {self.eid} {self.title}")
        w("")
        w(f"**Version {VERSION}** · {DATE} · Draft for review · Pass 1 (design only; pseudo-code comes after acceptance)  ")
        w("Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.")
        w(""); w("[TOC]"); w("")
        w("## 1. Purpose, scope, status"); w("")
        w(D.PURPOSE); w("")
        w("| Item | Value |"); w("|---|---|")
        w(f"| Stories | {len(S['stories'])} ({n_be_st} back-end stories of phase 1, {n_fe_st} screen stories of phase 2): " + ", ".join(s["id"] for s in S["stories"][:1]) + " to " + S["stories"][-1]["id"] + " |")
        w(f"| Epic criteria | {n_sec} (AC-SEC-{short}-nn), all placed in section 7a and in a slice; codes with no control are N/A with a reason |")
        w(f"| Contracts owned | " + D.CONTRACTS_LINE + " |")
        w(f"| Screens | " + ", ".join(f"{k} {v['name']}" for k, v in S["screens"].items() if re.match(r"^[A-Z]+-\d+$", k)) + " |")
        w("| Sources read | The epic, its stories and contracts; the high-fidelity pages named in the stories; the LLD of EPIC-PLT-01 (platform security classes); the project structure v0.6; the back-end and front-end scaffold; the HLD and the API rules |")
        w("| Status | Draft v0.1 for review |")
        w("")
        w("**Documents that do not exist yet.** There is **no coding and documentation standard** and **no foundation data model** in this project (those steps were deferred). So: (1) the limits of this LLD are taken from the skill, **250 lines per class and 30 lines per method**; (2) the data this epic needs is listed in section 5, marked {blue}Suggested - to confirm{/blue}, and moves into the foundation data model when that step is done.")
        w("")
        w("**Paths.** Back-end paths start at `source-code/backend`, front-end paths at `source-code/frontend`, `docs/` is at the repository root. The security controls are reused from the platform security classes (LLD-EPIC-PLT-01, the table in its section 3 named *Platform security classes (reuse register)*); this LLD never redesigns them.")
        w("")
        # ---------- 2
        w("## 2. Approach in plain words"); w("")
        for b in D.APPROACH: w(f"- {b}")
        w("")
        # ---------- 3
        w("## 3. Reuse and change register"); w("")
        w("### 3.1 What exists in the source today"); w("")
        w("| Item | What is there | Action | Why |"); w("|---|---|---|---|")
        for a in D.SOURCE: w("| " + " | ".join(esc(x) for x in a) + " |")
        w("")
        w("### 3.2 Platform and domain"); w("")
        w(D.PLATFORM_DOMAIN); w("")
        w("### 3.3 Story hint and class name"); w("")
        w("The stories name classes and libraries in their hints. Where this LLD uses another name or folder, the table says why (the structure v0.6 has no library named in the hint).")
        w(""); w("| Story hint | Class or place in this LLD | Reason |"); w("|---|---|---|")
        for a in D.RENAMES: w("| " + " | ".join(esc(x) for x in a) + " |")
        w("")
        w("### 3.4 Classes of this epic that other epics use (reuse register)"); w("")
        w("Names, folders and methods in this table are stable once the LLD is accepted; a later epic never renames them. Columns: class, folder, methods, how another epic uses it, sub-task.")
        w(""); w("| Class | Folder | Methods | How another epic uses it | Sub-task |"); w("|---|---|---|---|---|")
        for r in reg: w(f"| {r['cls']} | `{r['path'].rsplit('/', 1)[0]}/` | {esc(r['meths'])} | {esc(r['use'])} | {r['id']} |")
        w("")
        w("### 3.5 Platform classes this epic reuses (from LLD-EPIC-PLT-01)"); w("")
        text_for_scan = "\n".join(" ".join([st for st in sl["steps"][i][1:]] ) for sl in self.slices.values() for i in range(len(sl["steps"])))
        
        used = []
        for name in self.plt:
            hits = sorted({no for no, sl in self.slices.items() for st in sl["steps"] if re.search(r"\b" + name + r"\b", " ".join(st[1:]))})
            ctrl_hit = [t for t, c in D.CTRL.items() if c[2].startswith("Reuse") and re.search(r"\b" + name + r"\.", c[2])]
            if hits or ctrl_hit: used.append((name, hits, len(ctrl_hit)))
        w("| Platform class | Folder | Used in slices | Criteria served here |"); w("|---|---|---|---|")
        for name, hits, nc in used:
            w(f"| {name} | `{self.plt[name][0]}` | {', '.join(str(h) for h in hits) or '-'} | {nc} |")
        w("")
        self.used_plt = [u[0] for u in used]
        # ---------- 4
        w("## 4. Architecture"); w("")
        w("### 4.1 Back-end classes and layers"); w("")
        w("```mermaid"); w(D.ARCH.strip("\n")); w("```"); w("")
        w(D.ARCH_NOTE); w("")
        if D.STATE:
            w("### 4.2 Status life"); w("")
            for st in D.STATE:
                w("```mermaid"); w(st.strip("\n")); w("```"); w("")
        w("### 4.3 Front-end folders"); w("")
        w(D.FRONT); w("")
        # ---------- 5
        w("## 5. Data"); w("")
        w("The foundation data model does not exist yet. {blue}Suggested - to confirm: the tables this epic needs, to be merged into the foundation data model later. Every tenant-owned table has `tenant_id` and a row-level policy added by `TenantPolicyBuilder.apply` (LLD-EPIC-PLT-01) in the migration that creates it.{/blue}")
        w(""); w("{blue}"); w("")
        w("| Table | Library (owner) | Main columns | Rule | Criteria |"); w("|---|---|---|---|---|")
        for t in D.TABLES: w("| " + " | ".join(esc(x) for x in t) + " |")
        w(""); w("{/blue}"); w("")
        w("Read and write per story (tables of other epics are read only):"); w("")
        w("| Story | Reads | Writes |"); w("|---|---|---|")
        for a in D.RW: w("| " + " | ".join(esc(x) for x in a) + " |")
        w("")
        # ---------- 6
        w("## 6. Slices"); w("")
        n_logic = [r for r in rows if r["kind"] in ("BE", "FE") and not r["meths"].startswith("(") and not r["cls"].startswith("route ")]
        w(f"A **slice** is one story with its classes (back end) or one screen with its states (front end, phase 2). {len(self.slices)} slices, {len(rows)} files (sub-tasks), {len(classes)} classes. Sub-task kinds: **BE** back-end code ({count('BE')}), **FE** front-end code ({count('FE')}), **IN** infrastructure, rule and document items ({count('IN')}). A migration is listed as a class named `<Name>Migration` so that it has an ID. Each class is planned within 250 lines and each method within 30 lines. Admin screens are phase 2; the back-end slices are phase 1.")
        w("")
        for sno in sorted(self.slices):
            sd = self.slices[sno]; story = stories[sno]
            crs = sorted({c for r in rows if r["slice"] == sno for c in r["crits"]})
            ph = "phase 2" if sd["layer"] == "FE" else "phase 1"
            w(f"### Slice {sno}: {sd['title']}{' (phase 2)' if sd['layer'] == 'FE' else ''} ({story['id']})"); w("")
            w(f"Story: {re.sub(r'\s*\(phase [12]\)', '', story['name'])}. Size: {story['size']}. {ph}. Criteria served: " + (", ".join(crs) if crs else "none (no security criterion on the story)") + f" (AC-SEC-{short}-nn).")
            w("")
            if sd["note"]: w(sd["note"]); w("")
            if sd["screens"]:
                w("Screens and states: " + "; ".join(sd["screens"]) + "."); w("")
            w("| Sub-task | File | Class: methods | Criteria | Contract | Action |"); w("|---|---|---|---|---|---|")
            for r in [x for x in rows if x["slice"] == sno]:
                owned = ", ".join(story.get("owns") or []) if False else ""
                w(f"| {r['id']} | `{r['path']}` | {r['cls']}: {esc(r['meths'])} | {', '.join(r['crits']) or '-'} | {contract_of(r, story)} | {'extend' if r['ext'] else 'new'} |")
            w("")
            if sd["hf"]:
                w("High-fidelity blocks and the component that draws each (skill v1.1; the ported stylesheet and the console frame come from the foundation, section 8):"); w("")
                w("| HF block | Component | States |"); w("|---|---|---|")
                for a in sd["hf"]: w("| " + " | ".join(esc(x) for x in a) + " |")
                w("")
            w("Steps of the main methods (control steps in bold words):"); w("")
            w("| Method | Steps | Depends on |"); w("|---|---|---|")
            for m, steps, dep in sd["steps"]: w(f"| {m} | {esc(steps)} | {esc(dep)} |")
            w("")
            if sd["diagram"]:
                w("```mermaid"); w(sd["diagram"].strip("\n")); w("```"); w("")
        # ---------- 7
        w("## 7. Contract ownership"); w("")
        w("| Contract | Operation | Owner story | Built by |"); w("|---|---|---|---|")
        for c in S["contracts"]:
            w(f"| {c['id']} | {c['method']} `{c['path']}` | {c['owner']} | {esc(D.BUILT_BY.get(c['id'], ''))} |")
        w("")
        for line in D.CONTRACT_NOTES: w(line)
        w("")
        # ---------- 7a
        w("## 7a. Security controls (OWASP control table)"); w("")
        w(f"One row per control, grouped under A01 to A10. All {n_sec} criteria of the epic are here. Each control is built by a platform class of LLD-EPIC-PLT-01 (last column says `Reuse`) and applied by the class of this epic named in the Class.method column; `New` marks a control the platform does not give. A code with no criterion is N/A with its reason.")
        w(""); w("| Code | Control (plain words) | Story or contract | Class.method | Sub-task | Epic criterion | Reuse or new |"); w("|---|---|---|---|---|---|---|")
        order = sorted(self.crit, key=lambda t: (self.crit[t]["code"], t))
        codes_done = set()
        for code in [f"A{n:02d}" for n in range(1, 11)]:
            tails = [t for t in order if self.crit[t]["code"] == code]
            for t in tails:
                r, m = control[t]
                sts = ", ".join(f"US-{short}-{n:03d}" for n in sorted(set(self.crit[t]["stories"])))
                w(f"| {code} | {esc(D.CTRL[t][0])} | {sts} | {r['cls']}.{m} | {r['id']} | {ac(t)} | {esc(D.CTRL[t][2])} |")
            if not tails:
                assert code in D.NA, f"{code} has no criterion and no N/A reason"
                w(f"| {code} | {esc(D.NA[code][0])} | none | N/A | none | none | {esc(D.NA[code][1])} |")
        w("")
        w(D.SEC_NOTE); w("")
        # ---------- 8
        w("## 8. Integration and Dependencies"); w("")
        w("### 8.1 What this epic needs from others"); w("")
        w("| Need | Status | Where used | How reached | Stand-in until it exists |"); w("|---|---|---|---|---|")
        for a in D.NEEDS: w("| " + " | ".join(esc(x) if "{blue}" not in x else x.replace("|", "/") for x in a) + " |")
        w("")
        w("### 8.2 Classes cited from other LLDs"); w("")
        w("A class that another epic owns is cited, never written again here. Where the owner LLD is not written yet, the owner is the epic of the story that owns the contract, and the consumer uses a stand-in until then.")
        w(""); w("| Class | Owner LLD | How it is used here | Slice |"); w("|---|---|---|---|")
        for c in self.cites: w(f"| {c[0]} | {c[1]} | {esc(c[2])} | {c[3]} |")
        w("")
        w("### 8.3 What other epics need from this one"); w("")
        w(D.NEEDED_BY); w("")
        w("### 8.4 Risks"); w("")
        w("| Risk | Effect | Answer |"); w("|---|---|---|")
        for a in D.RISKS: w("| " + " | ".join(a) + " |")
        w("")
        # ---------- 9
        w("## 9. Build order"); w("")
        w("By dependency, not by story number (sprint allocation comes at sprint planning).")
        w(""); w("| Step | What | Slices | Needs |"); w("|---|---|---|---|")
        for a in D.BUILD: w("| " + " | ".join(a) + " |")
        w("")
        # ---------- 10
        w("## 10. Test plan summary"); w("")
        n_ux = sum(len(sd["screens"]) for sd in self.slices.values() if sd["layer"] == "FE")
        n_api = sum(1 for c in S["contracts"] if not c["id"].startswith("API-FIL") or short == "CNT01")
        w(f"Counted from the stories: {len(S['stories'])} stories, {n_ac} acceptance criteria, of which {n_sec} are security criteria (AC-SEC). The security tests (S) come one per criterion from section 7a. The unit tests are one file per class with logic ({len(n_logic)} files).")
        w(""); w("| Type | Tool | Count | Where the result goes |"); w("|---|---|---|---|")
        w(f"| Unit (J) | Vitest, `*.spec.ts` beside the class; Vitest and Testing Library for components | {len(n_logic)} files | test results folder of the module |")
        w(f"| API (P) | Vitest with supertest, `backend/tests/api` | {n_api} operations (one suite each: allowed, refused, wrong input, repeat) | same |")
        w(f"| Contract (C) | contract test of the API rules against `docs/openapi` | {n_api} | same |")
        w(f"| Security (S) | the tests of section 7a, `backend/tests/rbac`, `backend/tests/tenancy` | {n_sec} (one per criterion) | same |")
        w(f"| End-to-end (E) | Playwright, `frontend/tests/e2e` | {D.N_E2E} journeys | same |")
        w(f"| UX | `frontend/tests/ux`: one case per screen and state | {n_ux} | same |")
        w(f"| Workflow (WF-) and integration (IT-) | owning journeys that use this epic | {D.WF} | - |")
        w("")
        w("{blue}O (OWASP suite): the criteria of section 7a; N (negative cases): one per refusal row of the steps tables; F (performance): the list endpoints at the stated sizes. These suites are named here and written once their skills exist.{/blue}")
        w("")
        # ---------- 11
        w("## 11. Open points"); w("")
        w("{blue}Each point has a suggested answer; none is confirmed.{/blue}"); w("")
        w("| # | Point | Suggested answer |"); w("|---|---|---|")
        for a in D.POINTS: w("| " + " | ".join(esc(x) for x in a) + " |")
        w("")
        # ---------- 12
        w("## 12. Version history"); w("")
        w("| Version | Date | Change |"); w("|---|---|---|")
        w(f"| {VERSION} | {DATE} | First draft (pass 1) |")
        w("")
        self.out_dir.mkdir(parents=True, exist_ok=True)
        self.out.write_text("\n".join(L), encoding="utf-8")
        stats = dict(slices=len(self.slices), files=len(rows), classes=len(classes), BE=count("BE"), FE=count("FE"), IN=count("IN"),
                     register=len(reg), criteria=n_sec, na=sum(1 for c in [f"A{n:02d}" for n in range(1, 11)] if not any(self.crit[t]["code"] == c for t in self.crit)))
        print("written", self.out); print(stats)
        return stats
