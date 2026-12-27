#!/usr/bin/env python3
"""build_subtasks.py - write the sub-task documents (one per story) of ONE epic (step S19, skill create-subtasks).

GENERIC: nothing here belongs to one epic. It imports the parser of build_pseudo.py (same folder). Parameters:

    PYTHONIOENCODING=utf8 python build_subtasks.py \
        --root <project root> \
        --lld  docs/modules/<MOD>/lld/<EPIC>/LLD-<EPIC>-<title>-vX.Y.md \
        --stories docs/modules/<MOD>/stories/<folder>/stories.json \
        [--stories-html <STORIES-....html>]            test-case ids are read from the test plan table of the story page
        --pseudo docs/modules/<MOD>/lld/<EPIC>/pseudo-code \
        --out  docs/modules/<MOD>/subtasks/<EPIC> \
        --platform-lld docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md \
        [--data <subtasks data json>] [--only US-XXXX-nnn] [--date "29 Dec 2026"]

One card per reserved sub-task id of the story (ids never change). Everything per card is derived from: the LLD file table,
the steps table and the 7a control table; the stories file (criteria, contracts, HF files); the pseudo-code file (the TODO
steps and the real path); the platform LLD (class -> sub-task id). Rules that cannot be derived live in the data file:
  {"plain_ac": {"AC-US-...-03": ["ST-..-BE-04"]},            # which cards make a plain criterion pass (default: the main cards)
   "test_pack": {"US-...": "ST-..."},                        # card that owns the story's test pack (default: first controller / page)
   "size": {"ST-...": "Large"}, "extra_points": {"US-...": [["Q-1", "point", "suggested answer"]]},
   "test_first": {"ST-...": "text"}, "extra_rows": {"ST-...": [["Row", "text"]]}}
"""
import argparse
import html as htmlmod
import json
import re
import subprocess
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import build_pseudo as bp  # noqa: E402

DATE_WORDS = re.compile(r"\b(expired|locked_until|lockedUntil|is locked|reduce by one|since the last request|countdown)\b", re.I)


def fixblue(t):
    t = t.strip()
    if "{blue}" in t and "{/blue}" not in t:
        t += "{/blue}"
    return t


def cell(t):
    return fixblue(re.sub(r"\s*\n\s*", " ", str(t))).replace("|", "/")


def plain(t):
    return t.replace("{blue}", "").replace("{/blue}", "")


# ----------------------------------------------------------------------------- test plan of the story page
def read_test_rows(html_path):
    """{story short no: [(criterion or contract id, layer, TC id)]} from the 'Test plan' tables of the story page."""
    out = {}
    if not html_path or not Path(html_path).exists():
        return out
    t = Path(html_path).read_text(encoding="utf-8")
    for m in re.finditer(r"<tr><td>([^<]*)</td><td>([^<]*)</td><td>(TC-[A-Z0-9]+-(\d{3})-[A-Z]\d+)</td>", t):
        out.setdefault(m.group(4), []).append((htmlmod.unescape(m.group(1)), htmlmod.unescape(m.group(2)), m.group(3)))
    return out


def story_tests(story, rows, epic_short):
    """-> dict with plain ACs, sec ACs and their test ids {ac id: {'J':tc,...}}, contracts {api id: tc}."""
    no = story["id"].split("-")[-1]
    sec, pl = [], []
    for ac in story["ac"]:
        (sec if str(ac[1]).replace("{blue}", "").startswith("AC-SEC-") else pl).append(ac)
    codes = {"BE": "JP", "FE": "JE", "INT": "PE"}[story["type"]]
    tcs, cons = {}, {}
    for crit, layer, tc in rows.get(no, []):
        letter = tc.rsplit("-", 1)[1][0]
        if crit.startswith("AC-"):
            tcs.setdefault(crit, {})[letter] = tc
        else:
            cons[crit] = tc
    for i, ac in enumerate(pl, 1):  # fall back to the numbering rule when the page is not given
        for c in codes:
            tcs.setdefault(ac[0], {}).setdefault(c, "TC-%s-%s-%s%02d" % (epic_short, no, c, i))
    for i, ac in enumerate(sec, 1):
        tcs.setdefault(ac[0], {}).setdefault("S", "TC-%s-%s-S%02d" % (epic_short, no, i))
    return {"plain": pl, "sec": sec, "tcs": tcs, "cons": cons, "codes": codes}


# ----------------------------------------------------------------------------- pseudo-code file
def read_pseudo(path):
    """[(method name or '', [step text])] from the // TODO lines of a pseudo-code file."""
    if not path.exists():
        return []
    out, cur, steps = [], "", []
    last = None
    for ln in path.read_text(encoding="utf-8").splitlines():
        m = re.match(r"^\s{2}(?:function\s+)?([A-Za-z_]\w*)\(\)\s*:\s*\w+", ln)
        if m:
            if steps:
                out.append((cur, steps))
            cur, steps, last = m.group(1), [], None
            continue
        m = re.match(r"^\s*(?://|#) TODO:?\s*(?:\d+\s+)?(.*)$", ln)
        if m:
            steps.append(m.group(1).strip())
            last = len(steps) - 1
        elif re.match(r"^\s*(?://|#)\s{3,}\S", ln) and last is not None:
            steps[last] += " " + ln.split("//", 1)[-1].strip() if "//" in ln else " " + ln.strip("# ").strip()
        else:
            m2 = re.match(r"^TODO \d+: (.*)$", ln)
            if m2:
                steps.append(m2.group(1))
    if steps:
        out.append((cur, steps))
    return out


# ----------------------------------------------------------------------------- derived facts
def kind_label(k):
    return k


def size_of(row, kind, nsteps, ndeps, controls, override):
    if row["id"] in override:
        return override[row["id"]]
    if nsteps >= 6 or ndeps >= 8 or (controls and nsteps >= 5):
        return "Large"
    if nsteps >= 3 or ndeps >= 3 or len(row["methods"]) >= 3 or controls:
        return "Medium"
    return "Small"


ORDER = {"config": 0, "migration": 1, "model": 2, "exception": 3, "port": 4, "fake": 5, "policy": 6, "repository": 7,
         "service": 8, "dto": 9, "transformer": 10, "controller": 11, "seed": 12, "test": 13, "doc": 14, "infra": 14,
         "lib": 20, "store": 21, "schema": 22, "provider": 23, "resource": 24, "api": 25, "hook": 26, "component": 27,
         "route": 28, "other": 29}

TEST_BY_KIND = {
    "controller": "API test (P cases): the route answers as the contract says for a good call and for each refusal it names.",
    "dto": "Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused.",
    "transformer": "Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out.",
    "service": "Unit test beside the class: one case per step of the pseudo-code and one per refusal.",
    "policy": "Unit test: each rule at its limit, one below and one above.",
    "port": "Contract test of the port against the stand-in: same inputs and answers as the owner epic will give.",
    "fake": "Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext).",
    "model": "Unit test: the record keeps its columns and every read is tenant-scoped.",
    "repository": "Integration test on the test database: each method with two tenants; the other tenant's rows never appear.",
    "exception": "Unit test: the error body holds the standard code and message and no personal data.",
    "migration": "Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them.",
    "seed": "Unit test: the sample rows load once and twice with the same result.",
    "config": "Unit test: values are read from settings, the defaults hold, a missing or bad value stops the start-up.",
    "test": "This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed.",
    "doc": "Review: the reviewer signs the document once; no test code.",
    "infra": "Plan check and a test fire of the alarm in the test environment.",
    "route": "Component test: the route renders its feature component inside the shell and holds no logic.",
    "component": "Component test (Vitest): each state of the screen with English and Hindi text.",
    "hook": "Unit test (Vitest): loading, success and each error state.",
    "api": "Unit test (Vitest): the call goes through ApiClient with the right method, address and body; answers map to the contract.",
    "schema": "Unit test (Vitest): good and bad values with the exact field messages.",
    "store": "Unit test (Vitest): set, read, clear; nothing is kept after clear.",
    "provider": "Component test: children read the stored value.",
    "resource": "Unit test: every key exists in English and Hindi.",
    "lib": "Unit test (Vitest): the helper does what its pseudo-code says.",
    "other": "Unit test beside the file.",
}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--root", required=True)
    ap.add_argument("--lld", required=True)
    ap.add_argument("--stories", required=True)
    ap.add_argument("--stories-html", default="")
    ap.add_argument("--pseudo", required=True)
    ap.add_argument("--out", required=True)
    ap.add_argument("--platform-lld", default="")
    ap.add_argument("--data", default="")
    ap.add_argument("--only", default="")
    ap.add_argument("--date", default="29 Dec 2026")
    ap.add_argument("--hf-root", default="docs/HF-Mockups/HighFidelity")
    ap.add_argument("--hf-keys", default="")
    ap.add_argument("--fe-phase", default="")
    ap.add_argument("--render", default="", help="path of render_md.py: also write the html")
    ap.add_argument("--folder-file", default="", help="file name added to a file-table row that names a folder (same value as for build_pseudo.py)")
    ap.add_argument("--generic-text", action="store_true", help="neutral wording for the identifier-in-path row (default: the wording written for the first customer epics)")
    a = ap.parse_args()
    bp.FOLDER_FILE[0] = a.folder_file
    bp.GENERIC[0] = a.generic_text
    root = Path(a.root)
    ctx = bp.load_context(a.root, a.lld, a.stories, a.platform_lld or None, None, a.hf_root, a.hf_keys or None, a.fe_phase)
    lld, stories, plat, own = ctx["lld"], ctx["stories"], ctx["plat"], ctx["own"]
    data = json.loads(Path(a.data).read_text(encoding="utf-8")) if a.data else {}
    rows_html = read_test_rows(root / a.stories_html if a.stories_html else None)
    epic = lld["epic"]
    short = re.sub(r"[^A-Z0-9]", "", epic.replace("EPIC-", ""))
    lld_name = Path(ctx["lld_rel"]).name
    out_dir = root / a.out
    out_dir.mkdir(parents=True, exist_ok=True)
    made = []
    for sl in lld["slices"]:
        story = stories["by_id"][sl["story"]]
        if a.only and story["id"] != a.only:
            continue
        made.append(build_story(a, ctx, sl, story, rows_html, data, short, lld_name, out_dir))
    print("sub-task documents written:", len(made), "| cards:", sum(m[1] for m in made))
    if a.render:
        for md, _ in made:
            st = md.name.split("-v")[0].replace("SUBTASKS-", "")
            subprocess.run([sys.executable, "-I", a.render, str(md), "--out", str(md.with_suffix(".html")),
                            "--title", "Sub-tasks %s" % st, "--subtitle", "%s - sub-task cards - draft v0.1" % epic],
                           check=True, stdout=subprocess.DEVNULL)
    return 0


XTRA = {}
FEPH = [""]
GENERIC = [False]


def build_story(a, ctx, sl, story, rows_html, data, short, lld_name, out_dir):
    lld, stories, plat, own = ctx["lld"], ctx["stories"], ctx["plat"], ctx["own"]
    FEPH[0] = ctx.get("fe_phase", "")
    GENERIC[0] = bool(getattr(a, "generic_text", False))
    sid = story["id"]
    no = sid.split("-")[-1]
    epic = lld["epic"]
    rows = sl["rows"]
    T = story_tests(story, rows_html, sid.split("-")[1])
    pseudo_root = a.pseudo.rstrip("/")
    fe = story["type"] == "FE"
    by_id = {r["id"]: r for r in rows}
    kinds = {r["id"]: bp.kind_of(r) for r in rows}
    ctrl_rows = {}
    for c in lld["controls"]:
        ctrl_rows.setdefault(c["st"], []).append(c)
    pse = {r["id"]: read_pseudo(Path(ctx["root"]) / pseudo_root / r["file"]) for r in rows}
    ux = []
    for scr, states, link in sl["hf"]:
        m = re.match(r"([A-Z]+-\d+)", scr)
        uid = "UX-%s-%s" % (m.group(1) if m else scr, link.split("#")[1] if "#" in link else "main")
        if not any(u[0] == uid for u in ux):  # two LLD rows may name the same HF state
            ux.append((uid, scr, link))
    hf_files = sorted({re.sub(r"#.*", "", l).split("/")[-1] for _, _, l in ux})

    # ---- main cards and test pack
    controllers = [r["id"] for r in rows if kinds[r["id"]] == "controller"]
    pages = [r["id"] for r in rows if r["cls"].endswith("Page") and kinds[r["id"]] == "component"]
    if fe:
        api_card = pages[0] if pages else rows[0]["id"]
        svc_card = api_card
    else:
        api_card = controllers[0] if controllers else rows[0]["id"]
        names = []
        for k, (txt, dep) in sl["steps"].items():
            if k.startswith(by_id[api_card]["cls"] + "."):
                names += [d.strip().split(".")[0] for d in dep.split(",")]
                names += [x.split(".")[0] for x in bp.scan_deps([bp.clean(txt)], own, plat, by_id[api_card]["cls"])]
        svc = [r["id"] for r in rows if r["cls"] in names and kinds[r["id"]] == "service"]
        if not controllers:
            svc = [rows[0]["id"]]
        if not svc:  # the first service-kind card that has steps of its own
            svc = [r["id"] for r in rows if kinds[r["id"]] == "service" and any(k.startswith(r["cls"] + ".") for k in sl["steps"])]
        svc_card = svc[0] if svc else api_card
    test_pack = data.get("test_pack", {}).get(sid, api_card)

    # ---- criteria to cards
    ac_cards = {}
    for ac in story["ac"]:
        cid = ac[1].replace("{blue}", "")
        if cid.startswith("AC-SEC-"):
            cs = [c["st"] for c in lld["controls"] if c["ac"] == cid and c["st"] in by_id]
            cs += [r["id"] for r in rows if cid in [bp.full_sec(x.strip(), stories, sid) for x in re.split(r"[,\s]+", r["criteria"]) if re.match(r"^\d\d-", x.strip())]]
            if not any(c["ac"] == cid for x in cs for c in ctrl_rows.get(x, [])):
                # the LLD gives this criterion to a sub-task of another story: cite that control on this story's API card
                own_c = [c for c in lld["controls"] if c["ac"] == cid]
                if own_c:
                    cc = dict(own_c[0])
                    cc["last"] = "Cited: built by card %s of %s (this story reaches it through the same control)" % (cc["st"], cc["story"])
                    ctrl_rows.setdefault(api_card, []).append(cc)
                    cs = sorted(set(cs) | {api_card})
            ac_cards[ac[0]] = sorted(set(cs), key=lambda x: x)
        else:
            ac_cards[ac[0]] = data.get("plain_ac", {}).get(ac[0]) or sorted({api_card, svc_card})
    card_tcs = {r["id"]: [] for r in rows}

    def put(cid, tc):
        if tc not in card_tcs[cid]:
            card_tcs[cid].append(tc)

    for ac in story["ac"]:
        tcs = T["tcs"][ac[0]]
        for cid in ac_cards[ac[0]]:
            for letter, tc in sorted(tcs.items()):
                if "S" in tcs or ac[0] in data.get("plain_ac", {}):
                    put(cid, tc)
                elif letter == "J" and cid == svc_card:
                    put(cid, tc)
                elif letter != "J" and cid == api_card:
                    put(cid, tc)
    for con, tc in sorted(T["cons"].items()):
        put(api_card, tc)

    L = []
    short_name = story["name"]
    L.append("# Sub-tasks · %s %s" % (sid, short_name))
    L.append("")
    L.append("**Version 0.1** · %s · Draft for review  " % a.date)
    L.append("Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.")
    L.append("")
    L.append("[TOC]")
    L.append("")
    # 1
    L.append("## 1. Purpose and status")
    L.append("")
    L.append("This document turns the LLD slice of **%s** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here." % sid)
    L.append("")
    L.append("| Item | Value |\n|---|---|")
    L.append("| Story | %s %s |" % (sid, cell(short_name)))
    L.append("| Epic | %s (%s) |" % (epic, cell(lld["title"])))
    L.append("| Layer | %s |" % {"BE": "Back end", "FE": "Front end", "INT": "Integration (back-end classes)"}[story["type"]])
    L.append("| Story size | %s |" % story.get("size", "No build hours (test-pack story: its effort sits in the Testing line)"))
    L.append("| Built from | %s, slice %d; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |" % (lld_name, sl["no"]))
    L.append("| Sub-tasks (cards) | %d |" % len(rows))
    L.append("| Acceptance criteria | %d (%d security) |" % (len(story["ac"]), len(T["sec"])))
    cons_all = sorted(set(story.get("uses", [])) | {c for r in rows for c in re.findall(r"API-[A-Z]+-\d{2}", r["contract"])})
    L.append("| Contracts | %s |" % (", ".join(cons_all) or "none (internal story)"))
    if story.get("tbd"):
        L.append("| Items decided later (TBD) | %s |" % ", ".join(story["tbd"]))
    L.append("| Version | v0.1 draft |")
    L.append("")
    # 2
    L.append("## 2. Acceptance criteria and tests")
    L.append("")
    L.append("The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an %s test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}" % ("end-to-end" if fe else "API"))
    L.append("")
    L.append("| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | %s test | Card(s) that make it pass |" % ("End-to-end (E)" if fe else "API (P)"))
    L.append("|---|---|---|---|---|---|")
    for ac in story["ac"]:
        t = T["tcs"][ac[0]]
        if "S" in t:
            u, p = t["S"] + " (security)", "-"
        else:
            u = t.get("J", "-")
            p = t.get("E" if fe else "P", t.get("P", t.get("E", "-")))
        L.append("| %s | %s | %s | %s | %s | %s |" % (cell(ac[0]), cell(ac[1]), cell(ac[2]), u, p, ", ".join(ac_cards[ac[0]])))
    L.append("")
    if T["cons"]:
        L.append("| Contract | Contract check | Card |\n|---|---|---|")
        for k, tc in sorted(T["cons"].items()):
            L.append("| %s | %s | %s |" % (k, tc, api_card))
        L.append("")
    if fe and ux:
        L.append("The UX cases (one per state of the screen, at 390 px and 1440 px, English and Hindi) are owned by card %s:" % test_pack)
        L.append("")
        L.append("| UX case | Screen and state | HF page |\n|---|---|---|")
        for u, scr, link in ux:
            L.append("| %s | %s | %s |" % (u, cell(scr), link.split("/")[-1]))
        L.append("")
    # 3
    L.append("## 3. What must exist first")
    L.append("")
    L.append("This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.")
    L.append("")
    plat_used, own_used = {}, {}
    cards_deps = {}
    for r in rows:
        ds = []
        for m, steps, deps in [(x, None, []) for x in r["methods"]]:
            pass
        for key, (txt, dep) in sl["steps"].items():
            kk = re.match(r"([A-Za-z]\w*)\.", key)
            if kk and kk.group(1) == r["cls"]:
                ds += [d.strip() for d in dep.split(",") if d.strip() and d.strip().lower() != "none"]
        for t in pse[r["id"]]:
            ds += bp.scan_deps(t[1], own, plat, r["cls"])
        cards_deps[r["id"]] = ds
    for r in rows:
        for d in cards_deps[r["id"]]:
            c = d.split(".")[0]
            if c in plat and c not in own:
                plat_used.setdefault(c, (plat[c][0], set()))[1].add(r["id"])
            elif c in own and own[c][0] not in by_id and own[c][0] != r["id"]:
                own_used.setdefault(c, (own[c][0], set()))[1].add(r["id"])
    if plat_used:
        L.append("**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.")
        L.append("")
        L.append("| Platform class | Platform sub-task | Called by card |\n|---|---|---|")
        for c, (pid, used) in sorted(plat_used.items()):
            L.append("| %s | %s | %s |" % (c, pid, ", ".join(sorted(used))))
        L.append("")
    if own_used:
        L.append("**Cards of other stories of this epic.**")
        L.append("")
        L.append("| Class | Card | Needed by card |\n|---|---|---|")
        for c, (pid, used) in sorted(own_used.items(), key=lambda x: x[1][0]):
            L.append("| %s | %s | %s |" % (c, pid, ", ".join(sorted(used))))
        L.append("")
    if not plat_used and not own_used:
        L.append("Nothing outside this story.")
        L.append("")
    # 4
    L.append("## 4. Work order (test first)")
    L.append("")
    L.append("Start with card %s: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack." % test_pack)
    L.append("")
    L.append("| Order | Sub-task | Tests to write first | Then write |\n|---|---|---|---|")
    ordered = sorted(rows, key=lambda r: (ORDER.get(kinds[r["id"]], 9), r["id"]))
    L.append("| 0 | %s | Every test case of section 2 (tests only, all failing) | Nothing yet |" % test_pack)
    for i, r in enumerate(ordered, 1):
        tcs = ", ".join(card_tcs[r["id"]]) or "supporting unit test"
        L.append("| %d | %s | %s | %s: %s |" % (i, r["id"], tcs, r["cls"], cell(", ".join(r["methods"]) or r["meth_raw"] or "type only")))
    L.append("")
    # 5 cards
    L.append("## 5. The sub-tasks")
    L.append("")
    cards_out = []
    # criteria whose 7a row sits in another story's card: the story's own card takes a cross-story OWASP entry (check rule)
    XTRA.clear()
    own_ids = {r["id"] for r in rows}
    covered = {c["ac"] for sid2 in own_ids for c in ctrl_rows.get(sid2, [])}
    for ac in story["ac"]:
        cid = str(ac[1]).replace("{blue}", "")
        if cid.startswith("AC-SEC-") and cid not in covered:
            for c in lld["controls"]:
                if c["ac"] == cid:
                    cn = re.split(r"[.\s]", c["cm"])[0]
                    host = next((r["id"] for r in rows if r["cls"] == cn), api_card)
                    XTRA.setdefault(host, []).append(c)
    for r in rows:
        cards_out.append(card(r, ctx, sl, story, T, kinds, pse, ctrl_rows, card_tcs, ac_cards, plat, own, by_id, pseudo_root, fe, ux, hf_files,
                              cards_deps, test_pack, api_card, data))
    L += cards_out
    # 6 trace
    L.append("## 6. Trace of the story's sub-tasks")
    L.append("")
    L.append("| Sub-task | Criteria | Test cases | File | LLD section |\n|---|---|---|---|---|")
    for r in rows:
        acs = [ac[0] for ac in story["ac"] if r["id"] in ac_cards[ac[0]]]
        L.append("| %s | %s | %s | `%s` | %s, slice %d |" % (r["id"], ", ".join(acs) or "-", ", ".join(card_tcs[r["id"]]) or "-", r["file"], "section 6", sl["no"]))
    L.append("")
    # 7
    L.append("## 7. Rules for the developer")
    L.append("")
    for t in [
        "Start from the copied pseudo-code of the card (the path is on the card). `/prd` copies it into the source folder, one story at a time; this document never copies it.",
        "Write the card's tests first, from the test pack. Run them and see them fail; then write the code.",
        "Keep each class within 250 lines and each method within 30 lines. Split before you pass the limit and add the new class to the LLD first.",
        "When the code differs from the LLD, update the LLD and its pseudo-code in the same piece of work and raise the version; the old version goes to `archive/`.",
        "Status values in the class block: `pseudo` then `elaborated` then `built`. A control class is not `built` until its security test passes.",
        "No secret, name, mobile number or code in a log line, error body or test output. Use the platform masking.",
        "Call the platform classes named on the cards. Do not write a second copy of a guard, pipe, filter, interceptor, session class or audit writer.",
        "Dates and times: use the shared day helper, never the machine clock directly; test at 23:00 local time.",
    ]:
        L.append("- " + t)
    L.append("")
    # 8
    L.append("## 8. Open points")
    L.append("")
    L.append("{blue}Each point has a suggested answer; none is confirmed.{/blue}")
    L.append("")
    L.append("| # | Point | Suggested answer | Decision made |\n|---|---|---|---|")
    names = {r["cls"] for r in rows}
    n = 0
    for pid, pt, ans in lld["points"]:
        if sid in pt or sid in ans or any(re.search(r"\b%s\b" % re.escape(c), pt + " " + ans) for c in names):
            L.append("| %s | %s | {blue}%s{/blue} | open |" % (pid, cell(pt), cell(ans)))
            n += 1
    for x in data.get("extra_points", {}).get(sid, []):
        L.append("| %s | %s | {blue}%s{/blue} | open |" % (x[0], cell(x[1]), cell(x[2])))
        n += 1
    if story.get("tbd"):
        L.append("| %s | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |" % "/".join(story["tbd"]))
        n += 1
    L.append("| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |")
    L.append("| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |")
    L.append("")
    # 9
    L.append("## 9. Version history")
    L.append("")
    L.append("| Version | Date | Change |\n|---|---|---|")
    L.append("| v0.1 | %s | First draft from %s, the story and the pseudo-code. |" % (a.date, lld_name))
    L.append("")
    path = out_dir / ("SUBTASKS-%s-v0.1.md" % sid)
    path.write_text("\n".join(L), encoding="utf-8", newline="\n")
    return path, len(rows)


def card(r, ctx, sl, story, T, kinds, pse, ctrl_rows, card_tcs, ac_cards, plat, own, by_id, pseudo_root, fe, ux, hf_files, cards_deps, test_pack, api_card, data):
    lld, stories = ctx["lld"], ctx["stories"]
    sid = r["id"]
    kind = kinds[sid]
    cls = r["cls"]
    controls = ctrl_rows.get(sid, [])
    steps = pse[sid]
    nsteps = sum(len(s) for _, s in steps)
    deps = []
    for d in cards_deps[sid]:
        if d not in deps and d.split(".")[0] != cls:
            deps.append(d)
    # structural dependencies
    if kind == "controller":
        for r2 in sl["rows"]:
            if kinds[r2["id"]] in ("dto", "transformer"):
                deps.append(r2["cls"])
    if kind == "repository":
        for r2 in sl["rows"]:
            if kinds[r2["id"]] == "model" and cls.replace("Repository", "") == r2["cls"]:
                deps.append(r2["cls"])
    dep_txt, seen = [], set()
    for d in deps:
        c = d.split(".")[0]
        if c in seen:
            continue
        seen.add(c)
        if c in own and own[c][0] != sid:
            dep_txt.append("%s (%s)" % (d, own[c][0]))
        elif c in plat:
            dep_txt.append("%s (LLD-EPIC-PLT-01, %s)" % (d, plat[c][0]))
        elif c not in own:
            dep_txt.append("%s (owner epic or framework; use the stand-in port until it exists)" % d)
    ph = bp.phase_of(sl, r, {"fe_phase": FEPH[0]})
    L = ["### %s %s%s" % (sid, cls, " (phase %s)" % ph if ph == "2" else ""), ""]
    L.append("| Item | Detail |\n|---|---|")
    R = []
    sz = bp  # keep import used
    R.append(("Relative size", size_of(r, kind, nsteps, len(dep_txt), controls, data.get("size", {}))))
    ext = {"repository": " (with `database.ts` and `index.ts` of the same folder, rule B5)", "migration": ""}.get(kind, "")
    spec = ""
    if kind not in ("doc", "infra", "migration", "seed", "resource", "route"):
        base = r["file"].rsplit(".", 1)[0]
        spec = " Test file: `%s.%s`." % (base, "test.tsx" if r["file"].endswith(".tsx") else ("test.ts" if fe else "spec.ts"))
    R.append(("Files", "`%s` (%s)%s.%s" % (r["file"], r["action"], ext, spec)))
    R.append(("Classes and methods", "%s: %s" % (cls, ", ".join(r["methods"]) or cell(r["meth_raw"]) or "type only")))
    wd = []
    reuse = [c for c in controls if c["last"].lower().startswith("reuse")]
    for c in reuse:
        m = re.search(r"Reuse\s+(.+?)\s*\(LLD-EPIC-PLT-01\)", c["last"])
        if m:
            for nm in re.split(r"\s+and\s+", m.group(1)):
                cn = nm.split(".")[0]
                pid = plat.get(cn, ("", ""))[0]
                wd.append("**Call %s** (LLD-EPIC-PLT-01%s) for control %s; do not rebuild it." % (nm, ", " + pid if pid else "", c["code"]))
    for c in controls:
        if c["last"].lower().startswith("new"):
            wd.append("**New control %s, built here:** %s." % (c["code"], cell(c["control"])))
    for m, st in steps:
        if not st:
            continue
        body = "<br>".join("%d. %s" % (i, cell(s)) for i, s in enumerate(st, 1)) if len(st) > 1 else cell(st[0])
        wd.append(("`%s`:<br>" % m if m and len(st) > 1 else ("`%s`: " % m if m else "")) + body)
    if not steps:
        wd.append("Follow the pseudo-code of this card.")
    if sid == test_pack:
        wd.append("**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built).")
    R.append(("What to do", "<br>".join(wd)))
    R.append(("Depends on", "; ".join(dep_txt) or "none (can start at once)"))
    tf = data.get("test_first", {}).get(sid)
    if not tf:
        parts = []
        if card_tcs[sid]:
            parts.append("Cases " + ", ".join(sorted(card_tcs[sid])) + ".")
        parts.append(TEST_BY_KIND.get(kind, TEST_BY_KIND["other"]) + (" No case id of its own: it carries %s." % story["id"] if not card_tcs[sid] else ""))
        tf = " ".join(parts)
    R.append(("Test first", tf))
    R.append(("Pseudo-code", "`%s/%s`" % (pseudo_root, r["file"])))
    xt = XTRA.get(sid, [])
    if controls or xt:
        codes = sorted({c["code"] for c in controls + xt})
        acs = sorted({c["ac"] for c in controls + xt})
        txt = cell("; ".join(c["control"] for c in controls))
        if xt:
            txt = (txt + "; " if txt else "") + "Also proved here, built in another card: " + "; ".join("%s %s (built in %s, %s)" % (c["ac"], cell(c["control"]), c["st"], c["last"]) for c in xt)
        R.append(("OWASP", "%s · %s · %s" % (", ".join(codes), "; ".join(acs), txt)))
    if fe:
        blocks = [b for b in sl["blocks"] if re.search(r"\b%s\b" % re.escape(cls), b[1])]
        uxids = ", ".join(u for u, _, _ in ux)
        if kind in ("component", "route") and (blocks or cls.endswith(("Page", "Route"))):
            R.append(("HF reference", "%s; states %s; blocks %s; UX cases %s" % (", ".join(hf_files), ", ".join(l.split("#")[1] if "#" in l else "main" for _, _, l in ux),
                                                                           cell("; ".join(b[0] for b in blocks) or "the whole screen"), uxids)))
        else:
            R.append(("HF reference", "No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (%s; %s)" % (", ".join(hf_files), uxids)))
    # prevention rows
    n_ap, notapp = [], []

    def add(name, applies, text, why):
        if applies:
            R.append((name, text))
        else:
            notapp.append("%s (%s)" % (name, why))

    txt_all = " ".join(" ".join(s) for _, s in steps)
    txt_dep = " ".join(deps)
    add("Branch table", cls in ("ApiClient", "PublicTenantResolver"),
        "Every answer class has its own case: 401 (hand to the session-ended handler), 403, 404, 422, 429, 5xx, network error and a late answer; each case is a supporting test that carries %s." % story["id"],
        "not a shared client, guard or interceptor")
    add("Rollback test", "TransactionHelper" in txt_all + txt_dep and kind in ("service", "controller"),
        "Make the second write fail and show that the first is undone (one transaction); a supporting test that carries %s." % story["id"],
        "no write of more than one row")
    add("Date rule", bool(DATE_WORDS.search(txt_all)) and kind in ("service", "policy", "hook", "component", "repository"),
        "Compare dates and times only through the shared day helper; test with the clock at 23:00 local time and at the exact limit.",
        "no date or time comparison")
    ids_path = []
    if GENERIC[0] and kind == "controller":
        for c_ in bp.contract_info(stories, r):
            ids_path += re.findall(r"[{:](\w+)\}?", c_["path"])
    if GENERIC[0] and kind == "controller" and ids_path:
        add("Identifiers in the path", True,
            "The path holds %s: the DTO accepts it only as a UUID, and the service reads the row with the tenant filter (and the dealer filter where the row belongs to a dealer), so an id of another tenant or dealer answers not found; a test sends such an id and expects the same answer as for an id that does not exist." % ", ".join(sorted(set(ids_path))),
            "not a route")
    elif GENERIC[0]:
        add("Identifiers in the path", kind == "controller",
            "Not applicable: the route has no identifier in its path (its values travel in the query or the body and are checked by the DTO). The route stays on the route manifest and in the hostile-input sweep.",
            "not a route")
    else:
      add("Identifiers in the path", kind == "controller",
        "Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep.",
        "not a route")
    add("Credential question", fe and cls in ("CodePage", "OtpBoxes", "RegisterPage"),
        ("The form carries a one-time code: the code is sent in the body of a POST, never in the address, and the markup test checks the input is not a link or a GET form." if cls != "RegisterPage"
         else "The form carries a name and a mobile number but no code, password or e-mail address; it is sent by script as a POST with no value in the address; the markup test checks that."),
        "no form")
    add("Late call", cls in ("CustomerSessionService", "SessionStore", "ApiClient", "CodePage"),
        "A call still on its way when the session ends is ignored: its answer must not set a session or show data; test: end the session, then let the late answer arrive.",
        "not a sign-out or an end of session")
    if notapp:
        R.append(("Prevention checks", "not applicable: " + "; ".join(notapp) + "."))
    # done when
    dw = ["Every test of this card passes (%s)." % (", ".join(sorted(card_tcs[sid])) if card_tcs[sid] else "its supporting tests")]
    if controls:
        sn = []
        for c in controls:
            for ac in story["ac"]:
                if ac[1].replace("{blue}", "") == c["ac"] and "S" in T["tcs"][ac[0]]:
                    sn.append((T["tcs"][ac[0]]["S"], c["ac"], c["code"]))
        for tc, ac_, code in sorted(set(sn)):
            dw.append("The security test %s of %s passes, and `@owasp %s %s` is in the class block of the pseudo-code; the class is not marked built before." % (tc, ac_, code, ac_))
    if fe and ux:
        dw.append("The UX test of its states passes (or an accepted difference is recorded).")
    dw.append("Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.")
    R.append(("Done when", " ".join(dw)))
    for k, v in data.get("extra_rows", {}).get(sid, []):
        R.append((k, v))
    for k, v in R:
        L.append("| %s | %s |" % (k, v))
    L.append("")
    return "\n".join(L)


if __name__ == "__main__":
    sys.exit(main())
