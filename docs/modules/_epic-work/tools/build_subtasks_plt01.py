# -*- coding: utf-8 -*-
"""build_subtasks_plt01.py - write the sub-task documents (one per story) of ONE epic (skill create-subtasks v1.3).

Generic (the name only says where it was made). Run from the project root:

  PYTHONIOENCODING=utf8 python docs/modules/_epic-work/tools/build_subtasks_plt01.py \
      --lld docs/modules/<MOD>/lld/<EPIC>/LLD-<EPIC>-<title>-vX.Y.md \
      --stories docs/modules/<MOD>/stories/<epic folder>/stories.json \
      [--pseudo docs/modules/<MOD>/lld/<EPIC>/pseudo-code] [--out docs/modules/<MOD>/subtasks/<EPIC>] \
      [--platform-lld <platform LLD md>] [--data <json>] [--story US-XXXX-nnn ...] [--render]

Reads: the LLD (slice file tables, steps tables, section 7a), the stories JSON (criteria, owasp, test cases), the pseudo-code
files written by build_pseudo_plt01.py (class dependencies, owasp tags, TODO steps per method).
Writes: <out>/SUBTASKS-<STORY>-v0.1.md, one card per reserved sub-task id (ids never change), and the .html when --render.

--data: optional JSON for text that cannot be derived:
  {"cards": {"ST-...": {"size": "Large", "what": ["step", ...], "test": "text", "done": "text", "hf": "text"}},
   "testpack": {"US-...": "ST-..."},            # card that closes the story tests (default: see pick_testpack)
   "open": {"US-...": [["point", "suggested answer"], ...]}}
--platform-lld: the Security Baseline LLD; a 'Reuse <Class> (LLD-EPIC-PLT-01)' control then cites that class's sub-task id.
"""
import argparse
import json
import re
import subprocess
import sys
from datetime import date
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from plt01_lldlib import Lld, Stories, ST, split_steps  # noqa: E402

SKILLS = "D:/Saurabh Verma/NewPresales/Skills/Project-Skills"
SEC_FOLDER = "docs/releases/R&lt;n&gt;/sprints/S&lt;nn&gt;/test-results/security/"


def esc(t):
    return re.sub(r"\s+", " ", str(t)).replace("|", "/").strip()


def words(text, n=260):
    t = re.sub(r"\s+", " ", text).strip()
    if len(t) <= n:
        return t
    cut = t[:n]
    k = max(cut.rfind(". "), cut.rfind("; "))
    return (cut[:k] if k > n // 3 else cut.rsplit(" ", 1)[0]).rstrip(" ,;.:") + " ..."


def read_pseudo(path):
    """class dependencies, owasp tags and TODO steps per method of one pseudo-code file."""
    info = dict(deps=[], owasp=[], steps={}, hf="")
    if not path.exists():
        return info
    cur = ""
    seen_dep = False
    for ln in path.read_text(encoding="utf-8").splitlines():
        t = re.sub(r"^\s*(\*|//|#|--|<!--)\s?", "", ln).rstrip()
        m = re.search(r"@dependencies\s+(.*)$", t)
        if m and not seen_dep:
            seen_dep = True
            info["deps"] = [] if m.group(1).startswith("none") else [x.strip() for x in m.group(1).split(",") if x.strip()]
        m = re.match(r"@owasp\s+(A\d\d)\s+(AC-SEC-\S+)", t)
        if m and (m.group(1), m.group(2)) not in info["owasp"]:
            info["owasp"].append((m.group(1), m.group(2)))
        m = re.match(r"@hf\s+(.*)$", t)
        if m:
            info["hf"] = m.group(1)
        m = re.match(r"^\s{2}(\$?\w+)\(.*\)(: \w+)? \{$", ln)
        if not m and not ln.startswith("  "):
            m = re.match(r"^method\s+(\S+)", t)
        if m and not t.startswith("TODO"):
            cur = m.group(1)
            continue
        m = re.match(r"TODO:\s+(\d+)\s+(.*)$", t)
        if m:
            info["steps"].setdefault(cur, []).append(m.group(2))
    return info


def tc_ids(story, epic_short):
    """{ac id: [test case ids]} and the ordered list of security criteria, as the story test plan numbers them."""
    no = story["id"].split("-")[-1]
    layers = {"BE": "JP", "FE": "JE", "INT": "PE"}[story["type"]]
    out, sec_i, plain_i = {}, 0, 0
    for a in story["ac"]:
        aid = a[0].replace("{blue}", "")
        if str(a[1]).replace("{blue}", "").startswith("AC-SEC-"):
            sec_i += 1
            out[aid] = [f"TC-{epic_short}-{no}-S{sec_i:02d}"]
        else:
            plain_i += 1
            out[aid] = [f"TC-{epic_short}-{no}-{c}{plain_i:02d}" for c in layers]
    return out


def pick_testpack(rows):
    tests = [r for r in rows if "/tests/" in "/" + r["path"] and ".fakes" not in r["path"]]
    if tests:
        return tests[-1]["st"]
    return rows[-1]["st"]


def spec_name(path):
    p = Path(path)
    if p.suffix in (".ts", ".tsx") and ".spec" not in p.name and ".fakes" not in p.name:
        return p.with_suffix(".spec" + p.suffix).name
    return None


def size_of(row, steps_n):
    if steps_n <= 2 and len(row["methods"]) <= 1:
        return "Small"
    if steps_n >= 7 or len(row["methods"]) >= 4:
        return "Large"
    return "Medium"


def topo(rows, deps_of):
    ids = [r["st"] for r in rows]
    done, order = set(), []
    while len(order) < len(ids):
        ready = [i for i in ids if i not in done and all(d in done or d not in ids or d == i for d in deps_of(i))]
        if not ready:
            ready = [i for i in ids if i not in done][:1]  # a cycle: take the next id
        order.append(ready[0])
        done.add(ready[0])
    return order


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--lld", required=True)
    ap.add_argument("--stories", required=True)
    ap.add_argument("--pseudo")
    ap.add_argument("--out")
    ap.add_argument("--platform-lld")
    ap.add_argument("--data")
    ap.add_argument("--story", action="append")
    ap.add_argument("--render", action="store_true")
    ap.add_argument("--root", default=".")
    a = ap.parse_args()
    root = Path(a.root).resolve()
    lld = Lld(root / a.lld)
    stories = Stories(root / a.stories)
    pdir = (root / a.pseudo) if a.pseudo else lld.path.parent / "pseudo-code"
    mod = lld.path.parts[lld.path.parts.index("modules") + 1] if "modules" in lld.path.parts else "MOD"
    out = (root / a.out) if a.out else root / "docs/modules" / mod / "subtasks" / lld.epic
    out.mkdir(parents=True, exist_ok=True)
    data = json.loads(Path(a.data).read_text(encoding="utf-8")) if a.data else {}
    plat = Lld(root / a.platform_lld) if a.platform_lld else None
    st_class = {r["st"]: r["cls"] for r in lld.rows}
    class_st = {}
    for r in lld.rows:
        class_st.setdefault(r["cls"], r["st"])
    ctrl_by_st = {}
    for c in lld.controls:
        ctrl_by_st.setdefault(c["st"], []).append(c)
    epic_short = lld.rows[0]["st"].split("-")[1]
    pseudo_cache = {}
    for r in lld.rows:
        r["pseudo"] = (pdir / r["path"].strip("/"))
        pseudo_cache[r["st"]] = read_pseudo(r["pseudo"])
    made = []
    for sl in lld.slices:
        sid = sl["story"]
        if a.story and sid not in a.story:
            continue
        story = stories.by_id[sid]
        rows = sl["rows"]
        no = sid.split("-")[-1]
        tcs = tc_ids(story, epic_short)
        sec_acs = [(x[0].replace("{blue}", ""), str(x[1]).replace("{blue}", ""), x[2]) for x in story["ac"] if str(x[1]).replace("{blue}", "").startswith("AC-SEC-")]
        sec_of = {s: aid for aid, s, _ in sec_acs}
        testpack = data.get("testpack", {}).get(sid) or pick_testpack(rows)
        story_ids = {r["st"] for r in rows}

        def deps_sts(row):
            res = []
            for d in pseudo_cache[row["st"]]["deps"]:
                cls = d.split(".")[0]
                if cls in class_st and class_st[cls] != row["st"]:
                    res.append((class_st[cls], d))
            return res

        def deps_of(i):
            row = next(r for r in rows if r["st"] == i)
            return [s for s, _ in deps_sts(row)]

        crit_of = {}
        for r in rows:
            crit_of[r["st"]] = []
            for tok in r["crit"]:
                for aid, sec, gwt in stories.resolve(sid, tok):
                    if aid not in [x[0] for x in crit_of[r["st"]]]:
                        crit_of[r["st"]].append((aid, sec, gwt))
        # a criterion is "made to pass" by the control card of section 7a, and by every card that serves it
        card_of = {}
        for r in rows:
            for aid, sec, gwt in crit_of[r["st"]]:
                card_of.setdefault(aid, []).append(r["st"])
        for c in lld.controls:
            if c["story"].endswith(sid[3:]) or c["story"] == sid:
                aid = sec_of.get(c["ac"])
                if aid:
                    card_of.setdefault(aid, [])
                    if c["st"] not in card_of[aid]:
                        card_of[aid].insert(0, c["st"])
        L = []
        w = L.append
        w(f"# Sub-tasks · {sid} · {story['name']}")
        w("")
        w(f"**Version 0.1** · {date.today().strftime('%d %b %Y')} · Draft for review · Built from the LLD {lld.version}, the story and the pseudo-code  ")
        w("Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.")
        w("")
        w("[TOC]")
        w("")
        w("## 1. Purpose and status")
        w("")
        w("This document lists the work of one story as small cards. Each card names the file, the class and method, what to do, what it needs, the test to write first and when it is done. The LLD reserved the IDs; this document adds the detail and does not change an ID.")
        w("")
        kinds = {}
        for r in rows:
            kinds[r["kind"]] = kinds.get(r["kind"], 0) + 1
        w("| Item | Value |")
        w("|---|---|")
        w(f"| Story | {sid} · {esc(story['name'])} |")
        w(f"| Epic | {lld.epic} |")
        w(f"| Built from | LLD {lld.path.name} ({lld.version}), slice {sl['no']}; section 7a for the controls; pseudo-code folder `{pdir.relative_to(root).as_posix()}` |")
        w(f"| Sub-tasks | {len(rows)} cards ({', '.join(f'{v} {k}' for k, v in sorted(kinds.items()))}) |")
        w(f"| Criteria | {len(story['ac'])} ({len(sec_acs)} security) |")
        w(f"| Test closer | {testpack} (see section 8) |")
        w("| Version | 0.1 |")
        w("")
        w("## 2. Acceptance criteria and tests")
        w("")
        w("A security criterion has one security test (`S01`, `S02`, ...). Other criteria have two tests, as the story test plan names them. Results are saved under `" + SEC_FOLDER + "` for security tests.")
        w("")
        w("| Criterion | Epic criterion | Meaning (Given / When / Then) | Unit or API test | End-to-end or security test | Cards that make it pass |")
        w("|---|---|---|---|---|---|")
        for x in story["ac"]:
            aid = x[0].replace("{blue}", "")
            sec = str(x[1]).replace("{blue}", "")
            t = tcs[aid]
            if sec.startswith("AC-SEC-"):
                cols = ("-", f"`{t[0]}` ({t[0].split('-')[-1]})")
            else:
                cols = (f"`{t[0]}` ({t[0].split('-')[-1]})", f"`{t[1]}` ({t[1].split('-')[-1]})")
            w(f"| {aid} | {sec if sec.startswith('AC-SEC-') else '-'} | {esc(x[2])} | {cols[0]} | {cols[1]} | {', '.join(card_of.get(aid, ['(none)']))} |")
        w("")
        w("## 3. What must exist first")
        w("")
        cross = sorted({s for r in rows for s, _ in deps_sts(r) if s not in story_ids})
        w("There is no foundation sub-task (story number 000) in this epic. The folders, libraries and apps of the scaffold exist; the cards fill them.")
        w("")
        if cross:
            w("| Sub-task of another story | Class | Needed by cards |")
            w("|---|---|---|")
            for s in cross:
                by = [r["st"] for r in rows if s in [x for x, _ in deps_sts(r)]]
                w(f"| {s} | {st_class[s]} | {', '.join(by)} |")
        else:
            w("No card of this story calls a class of another story of this epic.")
        w("")
        w("## 4. Work order (test first)")
        w("")
        w(f"Step 0: **{testpack}** writes the placeholder for each security test of this story ({', '.join(t[0] for t in tcs.values() if '-S' in t[0]) or 'none'}) from the Given / When / Then of the criterion. Then the cards below, each starting with its own tests.")
        w("")
        w("| Order | Sub-task | Tests to write first | Then the code |")
        w("|---|---|---|---|")
        order = topo(rows, deps_of)
        for i, sid_ in enumerate(order, 1):
            r = next(x for x in rows if x["st"] == sid_)
            ts = [t for aid, sec, _ in crit_of[sid_] for t in tcs.get(aid, [])]
            sp = spec_name(r["path"])
            w(f"| {i} | {sid_} | {', '.join(ts) if ts else 'supporting unit test only'}{' · `' + sp + '`' if sp else ''} | `{Path(r['path']).name}`: {esc(r['cls'])} |")
        w("")
        w("## 5. The sub-tasks")
        w("")
        for r in rows:
            st = r["st"]
            info = pseudo_cache[st]
            dcards = data.get("cards", {}).get(st, {})
            crit = crit_of[st]
            ctr = ctrl_by_st.get(st, [])
            w(f"### {st} · {r['cls']}")
            w("")
            w("| Row | Content |")
            w("|---|---|")
            n_steps = sum(len(v) for v in info["steps"].values())
            w(f"| Relative size | {dcards.get('size') or size_of(r, n_steps)} |")
            w(f"| Files | `{r['path']}` ({'extend the existing file' if r['action'] == 'extend' else 'new file'}) |")
            w(f"| Classes and methods | {esc(r['cls'])}: {', '.join(r['methods']) or esc(r['note']) or 'see the LLD'} · story {sid} · contract {esc(r['contract'])} |")
            what = dcards.get("what")
            if not what:
                what = []
                for c in ctr:
                    if c["last"].lower().startswith("reuse"):
                        m = re.search(r"Reuse\s+(\w+)", c["last"])
                        pc = m.group(1) if m else "the platform class"
                        pst = ""
                        if plat and pc in plat.register:
                            pst = ", " + plat.register[pc]["st"]
                        what.append(f"Do not rebuild: call {pc} ({plat.epic if plat else 'LLD-EPIC-PLT-01'}{pst}) and test only the behaviour.")
                for mname, steps in info["steps"].items():
                    lab = (mname + ": ") if mname else ""
                    what.append(lab + " ".join(f"{i}) {s}" for i, s in enumerate(steps, 1)))
            w(f"| What to do | {'<br>'.join(esc(x) for x in what)} |")
            deps = deps_sts(r)
            dtxt = "; ".join(f"{s} ({d})" for s, d in deps) if deps else "none (leaf card; the framework only)"
            unknown = sorted({d.split('.')[0] for d in info["deps"] if d.split('.')[0] not in class_st})
            if unknown:
                dtxt += "; not in this LLD (call the platform class or the stand-in named in LLD section 8): " + ", ".join(unknown)
            w(f"| Depends on | {esc(dtxt)} |")
            tl = [t for aid, sec, _ in crit for t in tcs.get(aid, [])]
            sp = spec_name(r["path"])
            tf = dcards.get("test") or (f"{', '.join('`' + t + '`' for t in tl) if tl else 'no own test case id'}" + (f"; unit test `{sp}` beside the class" if sp else "; evidence is the pipeline or configuration check named in the story test plan, saved as a report") + ("; this card also writes the placeholders of all security tests of the story first" if st == testpack else ""))
            w(f"| Test first | {esc(tf)} |")
            w(f"| Pseudo-code | `{r['pseudo'].relative_to(root).as_posix()}` |")
            if ctr:
                lines = []
                for c in ctr:
                    lines.append(f"{c['code']} · {c['ac']} · {esc(c['text'])}")
                w(f"| OWASP | {'<br>'.join(lines)} |")
            if r["kind"] == "FE":
                hf = dcards.get("hf") or (f"HF file: {info['hf']}; states: none; UX tests: none" if info["hf"].startswith("none") else f"{info['hf']}; states and UX ids as in the LLD slice {sl['no']} (UX-<CODE>-<nn>-<state>)")
                w(f"| HF reference | {esc(hf)}{' (shell file: the LLD lists no HF screen for it)' if info['hf'].startswith('none') else ''} |")
            stext = " ".join(" ".join(v) for v in info["steps"].values()).lower()
            nm = r["cls"]
            sid_s = [t for aid, sec, _ in crit for t in tcs.get(aid, []) if "-S" in t] or ["the story security tests"]
            if re.search(r"(Guard|Interceptor|Filter|Pipe|Client|Proxy)$", nm):
                w(f"| Branch table | answer classes 401 (no valid session), 403 (no right), 500 (a check fails: refuse, fail closed), network (no outside call here: not applicable unless the card calls one), late call (arrives after the end of the session or limit); one case each inside {', '.join(sid_s)} |")
            else:
                w("| Branch table | not applicable: not a shared client, guard or interceptor |")
            if re.search(r"transaction|rollback|all-or-nothing|undone|after commit|aftercommit|outbox", stext) and re.search(r"(Service|Helper|Writer|Dispatcher|Processor)$", nm):
                w(f"| Rollback test | make the second write fail and show the first is undone ({', '.join(sid_s)}) |")
            else:
                w("| Rollback test | not applicable: the card does not write more than one row in one action |")
            if re.search(r"expir|idle|absolute|older than|\bdays\b|\bhours\b|\bminutes\b|retention|clock", stext):
                w("| Date rule | uses the shared day helper, no own date arithmetic; a test with the clock at 23:00 local time |")
            else:
                w("| Date rule | not applicable: no date comparison in this card |")
            if "/controllers/" in r["path"]:
                w("| Identifiers in the path | format of each identifier and the shared pipe that refuses a bad one; add the route to the hostile-input sweep and the company-scope manifest |")
            else:
                w("| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |")
            if r["kind"] == "FE" and re.search(r"form|input", stext):
                w("| Credential question | the form must use `method=\"post\"`; markup test |")
            else:
                w("| Credential question | not applicable: no form on this card |")
            if re.search(r"sign-out|session end|sessionend|ends? the session|revoke|revoked", stext):
                w(f"| Late call | a call still on its way after the end is refused; case inside {', '.join(sid_s)} |")
            else:
                w("| Late call | not applicable: not a sign-out or an end of session |")
            if ctr:
                ids = "; ".join(f"`S` test of {c['ac']}" for c in ctr)
                done = f"the security test of each criterion named in the OWASP row passes ({ids}), and `@owasp <code> <criterion>` is in the class block of the pseudo-code. The class is not marked built before that."
            else:
                done = "the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed."
            if r["kind"] == "FE" and not info["hf"].startswith("none"):
                done += " The UX test of its states passes (or an accepted difference is recorded)."
            if st == testpack:
                done += f" All security tests of the story ({', '.join(t[0] for t in tcs.values() if '-S' in t[0])}) are real and saved under `{SEC_FOLDER}`."
            w(f"| Done when | {dcards.get('done') or esc(done)} |")
            w("")
        w("## 6. Trace of the story's sub-tasks")
        w("")
        w("| Sub-task | Criteria | Test cases | File | LLD section |")
        w("|---|---|---|---|---|")
        for r in rows:
            cr = crit_of[r["st"]]
            ts = [t for aid, sec, _ in cr for t in tcs.get(aid, [])]
            w(f"| {r['st']} | {', '.join(x[0] for x in cr) or '-'}{' (' + ', '.join(x[1] for x in cr if x[1]) + ')' if any(x[1] for x in cr) else ''} | {', '.join(ts) or '-'} | `{r['path']}` | {lld.epic} section 6, slice {sl['no']}{', section 7a' if r['st'] in ctrl_by_st else ''} |")
        w("")
        w("## 7. Rules for the developer")
        w("")
        w("1. Start from the copied pseudo-code (`/prd` copies it into the source folder one story at a time; never overwrite an existing file).")
        w("2. Write the test first and see it fail for the right reason. A test not yet written is `it.todo`.")
        w("3. Keep each class within 250 lines and each method within 30 lines.")
        w("4. Update the LLD and the pseudo-code in the same piece of work as the code; raise the LLD version; the old version goes to `archive/`.")
        w("5. `@status` goes `pseudo`, then `elaborated`, then `built` (tested and merged). A control class is not `built` before its security test passes.")
        w("6. No secret, token, password or personal value in a log line, a test file or a message.")
        w("7. Call a platform class instead of writing the check again; settings come from `config/` only.")
        w("")
        w("## 8. Open points")
        w("")
        w("| Point | Suggested answer | Decision made |")
        w("|---|---|---|")
        w(f"| The LLD reserves no separate test-pack sub-task for this story | {{blue}}{testpack} closes the story tests: it writes the security test placeholders first and saves the results{{/blue}} | |")
        w("| Relative sizes are a first view | {blue}Check sizes at sprint planning; hours come from the estimate allowance, never from this document{/blue} | |")
        for p_, s_ in data.get("open", {}).get(sid, []):
            w(f"| {esc(p_)} | {{blue}}{esc(s_)}{{/blue}} | |")
        if any(r["kind"] == "IN" for r in rows):
            w("| Pipeline, infrastructure and rule files are placed by the later step create-ci-cd | {blue}Keep the paths of the LLD until that step confirms them{/blue} | |")
        w("")
        w("## 9. Version history")
        w("")
        w("| Version | Date | Change |")
        w("|---|---|---|")
        w(f"| 0.1 | {date.today().strftime('%d %b %Y')} | First draft from LLD {lld.version} and the pseudo-code |")
        w("")
        f = out / f"SUBTASKS-{sid}-v0.1.md"
        f.write_text("\n".join(L), encoding="utf-8", newline="\n")
        made.append((sid, f, len(rows)))
        if a.render:
            subprocess.run([sys.executable, "-I", f"{SKILLS}/create-epic-lld/scripts/render_md.py", str(f), "--out", str(f.with_suffix(".html")),
                            "--title", f"Sub-tasks {sid}", "--subtitle", f"{lld.epic} · draft v0.1"], check=True, capture_output=True)
    print(f"{lld.epic}: {len(made)} documents, {sum(n for _, _, n in made)} cards under {out.relative_to(root).as_posix()}")


if __name__ == "__main__":
    main()
