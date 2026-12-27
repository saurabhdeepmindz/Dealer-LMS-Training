#!/usr/bin/env python3
"""build_pseudo.py - write the pseudo-code files of ONE epic from its LLD (pass 2 of create-epic-lld).

GENERIC: nothing in this file belongs to one epic. Run it for another epic by changing the parameters:

    PYTHONIOENCODING=utf8 python build_pseudo.py \
        --root <project root> \
        --lld  docs/modules/<MOD>/lld/<EPIC>/LLD-<EPIC>-<title>-vX.Y.md \
        --stories docs/modules/<MOD>/stories/<folder>/stories.json \
        --out  docs/modules/<MOD>/lld/<EPIC>/pseudo-code \
        [--platform-lld docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md] \
        [--notes <notes.json>] [--hf-root docs/HF-Mockups/HighFidelity] [--hf-keys <json>] [--fe-phase 2]

What it reads from the LLD
  * every slice ("### Slice N: ... (US-xxx)"): the file table (Sub-task | File | Class: methods | Criteria | Contract | Action),
    the steps table (Method | Steps | Depends on), the HF screen table and the HF component table of a front-end slice
  * section 7a (OWASP control table) -> the @owasp tag of every control class
  * section 3 register tables (class -> how an epic uses it) and section 5 data table (table -> columns)
What it writes: one file per file-table row, in the same tree as the repository, with the full header, class RTM block,
"In plain words", @dependencies, method blocks whose bodies are '// TODO:' steps from the steps table.
The optional notes file (JSON) overrides the text per class:
  {"ClassName": {"plain": "...", "todo": ["step", ...], "methods": {"method": {"plain": "...", "todo": [...]}}}}
Also importable: parse_lld(), parse_stories(), build_all() are used by build_subtasks.py.
"""
import argparse
import json
import re
import sys
import textwrap
from pathlib import Path

ST = r"ST-[A-Z0-9]+-\d{3}-[A-Z]{2}-\d{2}"
# words in the "Class: words" column that name data, not methods (a DTO has fields, a config has values ...)
GENERIC = [False]  # --generic-text: neutral wording where the first customer epics wrote their own
FOLDER_FILE = [""]  # --folder-file NAME: a file-table row that names a folder (ends with "/") gets this file name; "" = leave as written
NON_METHODS = {"fields", "values", "names", "strings", "define"}


# ----------------------------------------------------------------------------- text helpers
def clean(t):
    t = t.replace("**", "").replace("{/blue}", "").replace("{blue}", "")
    t = re.sub(r"<[^>]+>", "", t).replace("`", "")
    return re.sub(r"\s+", " ", t).strip()


def cells(line):
    s = line.strip()
    if s.startswith("|"):
        s = s[1:]
    if s.endswith("|"):
        s = s[:-1]
    return [c.strip() for c in s.split("|")]


def is_sep(cs):
    return all(re.fullmatch(r":?-{2,}:?", c) for c in cs)


def split_steps(text):
    """Split '1 Do this. 2 Do that.' into steps. Numbers must run 1, 2, 3 ... and each must follow a full stop,
    a semicolon or a colon (so '5 an hour' inside a sentence is not a step number)."""
    t = clean(text)
    if not re.match(r"1\s+\S", t):
        return [t]
    pos, i, n = [0], 0, 2
    while True:
        m = re.compile(r"(?<=[.;:)])\s+%d\s+(?=\S)" % n).search(t, i + 2)
        if not m:
            break
        pos.append(m.start())
        i, n = m.end(), n + 1
    parts = [t[a:b].strip() for a, b in zip(pos, pos[1:] + [len(t)])]
    return [re.sub(r"^\d+\s+", "", p) for p in parts]


def scan_deps(lines, own, plat, me):
    """Class.method names (or class names) written inside TODO text that belong to this epic or the platform."""
    found = []
    for t in lines:
        for m in re.finditer(r"\b([A-Z][A-Za-z0-9]+)(?:\.([a-z]\w+))?", t):
            c = m.group(1)
            if c != me and (c in own or c in plat):
                d = c + ("." + m.group(2) if m.group(2) else "")
                if d not in found:
                    found.append(d)
    return found


def short(t, n=190):
    t = lower_first(t)
    return t if len(t) <= n else t[:n - 3].rsplit(" ", 1)[0] + " ..."


def lower_first(s):
    """Lower-case the first letter of a sentence, but not a class name such as RegistrationHandle."""
    return s[:1].lower() + s[1:] if re.match(r"[A-Z][a-z]+(?![A-Za-z0-9.])", s) else s


def snake(name):
    return re.sub(r"(?<!^)(?=[A-Z])", "_", name).lower()


# ----------------------------------------------------------------------------- parse the LLD
def parse_lld(text, hf=None, fe_phase=""):
    lines = text.splitlines()
    out = {"slices": [], "controls": [], "register": {}, "tables": {}, "points": [], "epic": "", "title": ""}
    m = re.search(r"^# LLD\W+(EPIC-[A-Z0-9]+-\d+)\s+(.*)$", text, re.M)
    if m:
        out["epic"], out["title"] = m.group(1), m.group(2).strip()
    cur, mode, section = None, None, ""
    for ln in lines:
        h2 = re.match(r"^## (.*)", ln)
        h3 = re.match(r"^### (.*)", ln)
        if h2:
            section, cur, mode = h2.group(1), None, None
        if h3:
            ms = re.match(r"Slice (\d+): (.*) \((US-[A-Z0-9]+-\d+)\)(?:\s*\(phase (\d)\))?\s*$", h3.group(1))
            mode = None
            if ms:
                cur = {"no": int(ms.group(1)), "title": ms.group(2), "story": ms.group(3), "rows": [], "steps": {},
                       "hf": [], "blocks": [], "head": "", "phase": ms.group(4) or ""}
                out["slices"].append(cur)
            else:
                cur = None
            continue
        if not ln.strip().startswith("|"):
            if not ln.strip():
                mode = None
            elif cur is not None and ln.startswith("Story:"):
                cur["head"] = ln
            elif cur is not None and re.match(r"(HF )?[Ss]creens and states:|High-fidelity screens:", ln):
                cur["hf_line"] = ln
            elif cur is not None and ln.startswith("**High-fidelity screens and states**"):
                mp = re.search(r"`(HF-[A-Z]+-\d+[^`]*?\.html)`", ln)
                cur["hf_page"] = mp.group(1) if mp else ""
            continue
        cs = cells(ln)
        if is_sep(cs):
            continue
        low = [c.lower() for c in cs]
        if cur is not None:
            if low[0] == "sub-task":
                mode = "files"
            elif low[0] == "method":
                mode = "steps"
            elif low[0] == "hf screen":
                mode = "hf"
            elif low[0] == "hf block":
                mode = "blocks"
            elif low[0] == "hf page and state":
                mode = "hf2"
            elif low[0] == "screen id":
                mode = "hfid"
            elif mode == "files" and len(cs) >= 6 and re.fullmatch(ST, cs[0]):
                cls, _, meth = clean(cs[2]).partition(":")
                if meth.strip().startswith("(") or meth.strip() in NON_METHODS:
                    meth_list = []
                else:
                    meth_list = [re.sub(r"\s*\(.*$", "", x).strip() for x in split_top(meth)]
                    meth_list = [x for x in meth_list if x]
                fl = clean(cs[1])
                if FOLDER_FILE[0] and fl.endswith("/"):
                    fl += FOLDER_FILE[0]
                elif GENERIC[0] and "." not in fl.rsplit("/", 1)[-1] and not re.search(r"\s", fl):
                    fl += ".md"  # a path that names no file type (a field or a folder-like name) becomes a short note file
                cur["rows"].append({"id": cs[0], "file": fl, "cls": cls.strip(),
                                    "methods": meth_list,
                                    "meth_raw": meth.strip(), "criteria": clean(cs[3]), "contract": clean(cs[4]),
                                    "action": clean(cs[5]), "slice": cur["no"], "story": cur["story"]})
            elif mode == "steps" and len(cs) >= 3:
                cur["steps"][clean(cs[0])] = (cs[1], clean(cs[2]))
            elif mode == "hf" and len(cs) >= 3:
                cur["hf"].append((clean(cs[0]), clean(cs[1]), hf.fix_link(clean(cs[0]), clean(cs[2])) if hf else clean(cs[2])))
            elif mode == "hf2" and len(cs) >= 3:
                for hfrow in (hf.rows_v2(cs, cur) if hf else []):
                    cur["hf"].append(hfrow)
                    cur["blocks"].append((hfrow[0], clean(cs[2]), hfrow[2]))
            elif mode == "hfid" and len(cs) >= 3 and low[0] not in ("hf block", "sub-task", "method"):
                cur.setdefault("hf_rows", []).append((clean(cs[0]), clean(cs[1]), clean(cs[2])))
            elif mode == "blocks" and len(cs) >= 3:
                cur["blocks"].append((clean(cs[0]), clean(cs[1]), clean(cs[2])))
            continue
        if section.startswith("7a") and re.fullmatch(r"A(0[1-9]|10)", clean(cs[0])) and len(cs) >= 7:
            out["controls"].append({"code": clean(cs[0]), "control": clean(cs[1]), "story": clean(cs[2]),
                                    "cm": clean(cs[3]), "st": clean(cs[4]), "ac": clean(cs[5]), "last": clean(cs[6])})
        elif section.startswith("3.") or section.startswith("3 "):
            if len(cs) >= 5 and re.fullmatch(ST, clean(cs[-1])) and re.fullmatch(r"[A-Za-z]\w*", clean(cs[0])):
                out["register"][clean(cs[0])] = clean(cs[3])
        elif section.startswith("5.") and len(cs) >= 5 and re.fullmatch(r"[a-z_]+", clean(cs[0])):
            out["tables"][clean(cs[0])] = {"lib": clean(cs[1]), "columns": clean(cs[2]), "rule": clean(cs[3])}
        elif section.startswith("11.") and len(cs) >= 3 and re.fullmatch(r"P-\d+", clean(cs[0])):
            out["points"].append((clean(cs[0]), clean(cs[1]), clean(cs[2])))
    for sl in out["slices"]:
        if not sl["hf"] and hf:
            if sl.get("hf_line"):
                sl["hf"] = hf.from_line(sl["hf_line"])
            elif sl.get("hf_rows") and sl.get("hf_page"):
                sl["hf"] = hf.from_rows(sl["hf_rows"], sl["hf_page"])
    return out


def split_top(t):
    """Split at commas that are not inside brackets."""
    parts, depth, cur = [], 0, ""
    for ch in t:
        if ch == "(":
            depth += 1
        elif ch == ")":
            depth = max(0, depth - 1)
        if ch == "," and depth == 0:
            parts.append(cur)
            cur = ""
        else:
            cur += ch
    parts.append(cur)
    return [p.strip() for p in parts if p.strip()]


def _slug(t):
    return re.sub(r"[^a-z0-9]+", "-", t.lower()).strip("-")


STOP = {"the", "and", "of", "in", "to", "is", "an", "for", "on", "or", "no", "with", "view", "state", "screen"}


class HFIndex:
    """Reads the high-fidelity pages. Scans EVERY sub-folder of <root>/<hf_root> for HF-*.html (no folder names are fixed).
    states of a page come from its data-states attribute 'key:Label:anchor|key:Label:anchor' (two-part entries also accepted)."""

    def __init__(self, root, hf_root="docs/HF-Mockups/HighFidelity", keys=None):
        self.rel = hf_root.replace("\\", "/").rstrip("/")
        self.base = Path(root) / hf_root
        self.keys = keys or {}
        self.by_code, self.by_name, self._st = {}, {}, {}
        if self.base.is_dir():
            for d in sorted(p for p in self.base.iterdir() if p.is_dir()):
                for f in sorted(d.glob("HF-*.html")):
                    self.by_name.setdefault(f.name, f)
                    m = re.match(r"HF-([A-Z]+-\d+)", f.name)
                    if m:
                        self.by_code.setdefault(m.group(1), f)

    def states(self, f):
        if f not in self._st:
            txt = f.read_text(encoding="utf-8", errors="ignore")
            ds = re.search(r'data-states="([^"]*)"', txt)
            out = []
            if ds:
                for part in ds.group(1).split("|"):
                    a = part.split(":")
                    if len(a) >= 2:
                        out.append((a[0], a[1].strip().lower()))
            self._st[f] = out
        return self._st[f]

    def link(self, f, key):
        return "%s/%s/%s%s" % (self.rel, f.parent.name, f.name, "" if key == "main" else "#" + key)

    def resolve(self, f, label, anchor=None):
        """State key of page f for a label (and optional anchor of a link). Falls back to a slug of the label."""
        st = self.states(f)
        keys = [k for k, _ in st]
        l = (label or "").strip().lower()
        if l in ("", "main", "main view") and not anchor:
            return "main"
        if anchor and anchor in keys:
            return anchor
        for k, name in st:
            if name == l or k == _slug(label or ""):
                return k
        if anchor:
            for k, name in st:
                if k == _slug(anchor) or _slug(name) == _slug(anchor):
                    return k
        for k, name in st:
            if l and (name.startswith(l) or l.startswith(name)):
                return k
        for k, name in st:
            if l and _slug(name)[:20] == _slug(label)[:20]:
                return k
        words = set(re.findall(r"[a-z]{2,}", l + " " + (anchor or "").replace("-", " "))) - STOP
        best, bs = None, 0
        for k, name in st:
            if k == "main":
                continue
            sc = len(words & (set(re.findall(r"[a-z]{2,}", name + " " + k.replace("-", " "))) - STOP))
            if sc > bs:
                best, bs = k, sc
        return best or (anchor or _slug(label or ""))[:40] or "main"

    def fix_link(self, screen, link):
        """Table 'HF screen | States drawn | Link': keep the LLD link, but make its anchor the real state key of the page."""
        path, _, anc = link.partition("#")
        f = self.by_name.get(path.split("/")[-1])
        if not f:
            return link
        m = re.match(r"[A-Z]+-\d+\s*(.*)$", screen)
        lab = re.sub(r"\s*\(main\)\s*$", "", m.group(1) if m else screen)
        if not anc:
            return path
        key = self.resolve(f, lab, anc)
        return path if key == "main" else path + "#" + key

    def rows_v2(self, cs, cur):
        """Row of the table 'HF page and state | What it shows | Component'. 'HF-CUS-05, 06, 07, 08 Ask button' gives one entry per page;
        a row without a code takes the screen code from 'Screens:' of the slice header."""
        first = clean(cs[0])
        m = re.match(r"HF-([A-Z]+)-(\d+(?:\s*,\s*\d+)*)\s*(.*)$", first)
        if m:
            codes = ["%s-%s" % (m.group(1), c.strip()) for c in m.group(2).split(",")]
            state = m.group(3)
        else:
            mh = re.search(r"Screens:\s*([A-Z]+-\d+)", cur.get("head", ""))
            codes = [mh.group(1)] if mh else []
            state = first
        out = []
        for c in codes:
            f = self.by_code.get(c)
            if f:
                out.append(("%s %s" % (c, state or "main"), clean(cs[1]), self.link(f, self.resolve(f, state))))
            else:
                out.append(("%s %s" % (c, state or "main"), clean(cs[1]), "%s/HF-%s.html#%s" % (self.rel, c, _slug(state)[:38] or "main")))
        return out

    def from_line(self, line):
        """Three line forms -> [(screen, state label, link)]:
        'HF screens and states: CUS-11 main view; A; B (3 states).'   'Screens and states: CNT-48 main; A; B'
        'High-fidelity screens: **HF-PLT-42 tenants**. States: main; a; b. Stylesheet: ...'"""
        if line.startswith("High-fidelity screens:"):
            m = re.search(r"\*\*HF-([A-Z]+-\d+)\b([^*]*)\*\*\.?\s*States:\s*(.*?)\.\s*Stylesheet", line)
            if not m:
                m = re.search(r"\*\*HF-([A-Z]+-\d+)\b([^*]*)\*\*\.?\s*States:\s*(.*?)\.?\s*$", line)
            if not m:
                return []
            code = m.group(1)
            items = [x.strip() for x in m.group(3).split(";") if x.strip()]
        else:
            body = re.sub(r"^(HF )?[Ss]creens and states:\s*", "", line).strip().rstrip(".")
            body = re.sub(r"\s*\(\d+ states?[^)]*\)\s*$", "", body)
            items = [x.strip() for x in body.split(";") if x.strip()]
            if not items:
                return []
            m = re.match(r"([A-Z]+-\d+)\s*(.*)", items[0])
            if not m:
                return []
            code = m.group(1)
            items[0] = m.group(2) or "main view"
        items = [re.sub(r"^%s\s*" % re.escape(code), "", x) or "main view" for x in items]  # some LLDs repeat the code on every item
        f = self.by_code.get(code)
        if not f:
            return []
        out = []
        for i, lab in enumerate(items):
            l = lab.lower()
            key = "main" if (i == 0 and l in ("main", "main view")) else self.resolve(f, lab)
            out.append(("%s %s" % (code, lab if i or l not in ("main", "main view") else "main view"), lab, self.link(f, key)))
        return out

    def from_rows(self, rows, page):
        """Table 'Screen id | Screen | States to build' + the page name -> [(screen, label, link)]. A screen id with no suffix is the main view;
        otherwise the key is read from data-states by word match (or from the optional --hf-keys json: screen id -> key)."""
        f = self.by_name.get(page)
        if not f:
            return []
        out = []
        for sid, scr, st in rows:
            key = self.keys.get(sid)
            m = re.match(r"([A-Z]+-\d+)(?:-(\w+))?$", sid)
            if key is None:
                if m and not m.group(2):
                    key = "main"
                else:
                    key = self.resolve(f, scr + " " + st + " " + (m.group(2) if m and m.group(2) else ""))
            out.append((sid + " " + scr, st, self.link(f, key)))
        return out


def parse_platform(text):
    """class -> (sub-task id, file) from the file tables of the platform LLD."""
    res = {}
    for ln in text.splitlines():
        cs = cells(ln) if ln.strip().startswith("|") else []
        if len(cs) >= 6 and re.fullmatch(ST, cs[0]):
            cls = clean(cs[2]).split(":")[0].strip()
            res.setdefault(cls, (cs[0], clean(cs[1])))
    return res


def parse_stories(path):
    d = json.loads(Path(path).read_text(encoding="utf-8"))
    sec = {}
    for s in d["stories"]:
        for ac in s["ac"]:
            if str(ac[1]).replace("{blue}", "").startswith("AC-SEC-"):
                sec.setdefault(ac[1].replace("{blue}", ""), []).append(s["id"])
    d["sec_ids"] = sec
    d["by_id"] = {s["id"]: s for s in d["stories"]}
    d["contract_by_id"] = {c["id"]: c for c in d["contracts"]}
    return d


def full_sec(x, stories, story_id):
    """'01-03' -> 'AC-SEC-CUS-01-03' (the criterion the story uses)."""
    if x.startswith("AC-SEC-"):
        return x
    c = [s for s in stories["sec_ids"] if s.endswith("-" + x)]
    mine = [s for s in c if story_id in stories["sec_ids"][s]]
    return (mine or c or [None])[0]


# ----------------------------------------------------------------------------- kinds
def kind_of(row):
    if GENERIC[0] and row["file"].endswith(".ts") and not row["file"].startswith(("backend/", "frontend/")):
        # later-phase LLDs write paths without the backend/ prefix (libs/..., apps/..., config/...): read them as back-end files
        if row["file"].endswith(".spec.ts"):
            return "test"
        return kind_of(dict(row, file="backend/" + row["file"]))
    f, cls = row["file"], row["cls"]
    if f.endswith(".md"):
        return "doc"
    if f.endswith(".tf"):
        return "infra"
    if "/controllers/" in f:
        return "controller"
    if "/dtos/" in f:
        return "dto"
    if "/transformer/" in f:
        return "transformer"
    if "/repositories/" in f:
        return "repository"
    if "/models/" in f:
        return "model"
    if "/errors/" in f:
        return "exception"
    if "/migrations/" in f:
        return "migration"
    if "/seeds/" in f:
        return "seed"
    if f.startswith("backend/config/"):
        return "config"
    if "/tests/" in f or f.startswith("backend/tests/"):
        return "test"
    if f.endswith(".fakes.ts"):
        return "fake"
    if f.endswith(".port.ts"):
        return "port"
    if "/policies/" in f:
        return "policy"
    if f.startswith("backend/"):
        return "service"
    if f.startswith("frontend/"):
        if "/app/" in f and f.endswith("page.tsx"):
            return "route"
        if "/components/" in f:
            return "component"
        if "/hooks/" in f:
            return "hook"
        if "/services/" in f:
            return "api"
        if "/schemas/" in f:
            return "schema"
        if "/store/" in f:
            return "store"
        if "/providers/" in f:
            return "provider"
        if "/resources/" in f:
            return "resource"
        return "lib"
    return "other"


PLAIN = {
    "controller": "Thin door for {contract}. It reads the checked input, calls the service and answers through the transformer. It holds no business rule.",
    "dto": "Names and checks the fields of {contract}. Anything that is not listed is refused before any work starts.",
    "transformer": "Builds the answer of {contract} and sends back only the fields of the contract, so that no secret or personal data leaves the server.",
    "service": "Does one job of the story: {story}.",
    "policy": "Keeps one rule of the story ({story}) in one small place, so that the services stay short.",
    "port": "A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later.",
    "fake": "A stand-in for the port, used by tests until the owner epic gives the real class.",
    "model": "The record shape of one table; every read goes through the tenant filter.",
    "repository": "The only place that reads or writes its table; every query is tenant-scoped and built with bound values.",
    "exception": "A named refusal. The platform error filter turns it into the standard error body; the message holds no personal data.",
    "migration": "Creates the tables of this story with the tenant column and the row-level policy.",
    "seed": "Puts sample data in place until the tenant gives its own.",
    "config": "Typed settings read from one place; the numbers are never written inside the code.",
    "test": "A test that walks the story or the epic from end to end.",
    "doc": "A short document the build and the review use.",
    "infra": "An infrastructure item that raises an alarm so that nobody has to look for the fault.",
    "route": "A thin route: it reads the address and renders one feature component. It holds no logic.",
    "component": "Draws one part of the screen as the high-fidelity page shows it; all text comes from the text files, not from the code.",
    "hook": "Loads or sends data for the screen and hands the result to the component.",
    "api": "Client of one contract; it calls the shared client and maps the answer.",
    "schema": "Checks the typed input in the browser before anything is sent; the server checks again.",
    "store": "Holds client-only state in browser memory; nothing secret is kept here.",
    "provider": "Holds shared screen state for every component below it.",
    "resource": "The screen text for one language.",
    "lib": "A small shared helper of the front end.",
    "other": "Part of the story.",
}


def method_blocks(row, lld, sl, stories):
    """[(method name, [todo steps], plain, [dependencies])] for a file-table row."""
    cls = row["cls"]
    out = []
    names = row["methods"] or [None]
    for m in names:
        key = f"{cls}.{m}" if m else cls
        hit = sl["steps"].get(key)
        todo, deps, plain = None, [], None
        if hit is None:
            for k, v in sl["steps"].items():  # combined keys: "Class.a / b" or "Class.a, b"
                kk = re.match(r"([A-Za-z]\w*)\.(.+)", k)
                if kk and kk.group(1) == cls and m and m in [x.strip() for x in re.split(r"[/,]", kk.group(2))]:
                    hit = v
                    break
        if hit is not None:
            text, dep = hit
            if m and re.search(r"\b%s: " % re.escape(m), clean(text)):
                parts = re.split(r"\b(?:\w+): ", clean(text))
                tags = re.findall(r"\b(\w+): ", clean(text))
                seg = {t: p.strip() for t, p in zip(tags, parts[1:])}
                todo = split_steps(seg.get(m, clean(text)))
            else:
                todo = split_steps(text)
            deps = [d.strip() for d in dep.split(",") if d.strip() and d.strip().lower() != "none"]
            plain = (lower_first(todo[0]) if todo else None)
            if plain and len(plain) > 190:
                plain = plain[:187].rsplit(" ", 1)[0] + " ..."
        out.append((m, todo, plain, deps))
    return out


def contract_info(stories, row):
    ids = re.findall(r"API-[A-Z]+-\d{2}", row["contract"])
    return [stories["contract_by_id"][i] for i in ids if i in stories["contract_by_id"]]


def _repo_generic(t, n):
    """Steps of a repository method from its name (later-phase epics); the legacy wording is kept for the first epics."""
    if n.startswith("insertIfAbsent"):
        return ["Insert the row of table %s only when its unique key is not there yet (one statement, ON CONFLICT DO NOTHING); tenant_id comes from TenantContext." % t,
                "Say whether a row was added; when not, return the row that exists, so that a repeat has no second effect."]
    if n.startswith(("insert", "add", "record")):
        many = n.endswith("Many")
        return ["Insert the row%s of table %s in one statement; tenant_id comes from TenantContext, never from the caller; return the stored row%s." % ("s" if many else "", t, "s" if many else "")]
    if n.startswith(("upsert", "save")):
        return ["Insert or update the row of table %s by its unique key in one statement; tenant_id comes from TenantContext; return the stored row." % t]
    if n.startswith(("lock", "findForUpdate")):
        return ["Read the row of table %s by id with a row lock (SELECT ... FOR UPDATE) inside the caller's transaction, so that a second caller waits; the tenant filter stays on; return nothing when absent." % t]
    if n.startswith("increment"):
        return ["Raise the counter of table %s by one with one conditional update (the WHERE clause holds the limit not yet reached), so that two callers at the same moment cannot pass the limit." % t,
                "Say how many rows changed; 0 means the limit was used up."]
    if n.startswith(("mark", "set", "switch", "supersede", "update", "touch", "clear", "remove")):
        return ["Change table %s with one conditional update (the WHERE clause holds the expected state), so that two callers at the same moment cannot both win; say how many rows changed." % t]
    if n.startswith(("find", "latest", "read")) and not n.startswith("readPeriod"):
        return ["Read table %s by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent." % t]
    if n.startswith(("count", "average", "totals")):
        return ["Count or total the rows of table %s for the tenant in one aggregate query; the filter values are bound; return numbers only, no row." % t]
    return ["List rows of table %s for the tenant (and the dealer where the caller is a dealer); sort and filter names are checked against the whitelist before they reach the query; return one page and the total." % t]


def kind_todo(kind, row, m, lld, sl, stories, rows_by_story):
    """Default TODO lines when the LLD has no steps row for the method."""
    cons = contract_info(stories, row)
    c = cons[0] if cons else None
    cls = row["cls"]
    if kind == "dto" and c:
        t = ["The fields of %s (name, type, required, rule):" % c["id"]]
        for r in c["request"]:
            t.append("field %s : %s : required %s : %s" % (clean(r[0]), clean(r[1]), clean(r[2]), clean(r[3])))
        t.append("Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens.")
        return t
    if kind == "transformer" and c:
        return ["Return only what the contract answers: " + clean(c["response"]),
                "Leave out every secret and every personal field (ResponseMapper rules); no stored value is copied as it is."]
    if kind == "controller" and c:
        return ["Route: %s %s (contract %s)." % (c["method"], c["path"], c["id"]),
                "Refusals the contract names: " + "; ".join(clean(e[0]) for e in c["errors"]) + ".",
                "Call the service of the story; do no work here."]
    if kind == "model":
        t = snake(cls[:-5] if GENERIC[0] and cls.endswith("Model") else cls)
        d = lld["tables"].get(t)
        return (["Table %s: %s" % (t, d["columns"]), "Rule: " + d["rule"]] if d else
                ["Describe the record of this class; extend BaseModel so that every read goes through forTenant."])
    if kind == "repository":
        base = cls.replace("Repository", "")
        t = snake(base)
        d = lld["tables"].get(t)
        n = m or ""
        if GENERIC[0]:
            r = _repo_generic(t, n)
        elif n.startswith("insert"):
            r = ["Insert the row(s) for table %s; tenant_id comes from TenantContext, never from the caller; return the stored row." % t]
        elif n.startswith("find") or n.startswith("latest"):
            r = ["Read table %s by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent." % t]
        elif n.startswith(("mark", "set", "switch", "add", "supersede")):
            r = ["Change table %s with one conditional update (the WHERE clause holds the expected state), so that two callers at the same moment cannot both win; say how many rows changed." % t]
        else:
            r = ["Query table %s through the model with the tenant filter and bound values." % t]
        r.append("No raw SQL text is built from input. Columns are in LLD section 5" + ((": " + d["columns"]) if d else "."))
        return r
    if kind == "migration":
        tabs = [snake(r2["cls"]) for r2 in rows_by_story.get(row["story"], []) if "/models/" in r2["file"]]
        if m == "down":
            return ["Drop %s in reverse order of creation (policy first, then table)." % ", ".join(tabs or ["the tables"])]
        t = []
        for x in tabs:
            t.append("Create table %s with tenant_id, then TenantPolicyBuilder.apply (row-level policy)." % x)
            if x in lld["tables"]:
                t.append("Columns of %s: %s" % (x, lld["tables"][x]["columns"]))
        return t or ["Create the tables of this story with tenant_id and the row-level policy."]
    if kind in ("port", "fake"):
        reg = lld["register"].get(cls)
        n = m or ""
        if kind == "fake":
            if n == "seed":
                return ["Fill the stand-in with the values a test wants (tenant, dealer, customer ...)."] if GENERIC[0] else \
                    ["Fill the stand-in with the values a test wants (tenant, dealer, look ...)."]
            if n == "failNext":
                return ["Make the next call fail once, so that the retry and dead-letter tests can run."]
            if GENERIC[0]:
                return ["Keep everything in memory: answer from the values given to seed(); a call for something never seeded gets the same 'nothing found' answer as the real class, not an error.",
                        "Never read or write a file, a table or the network; failNext, where the class has it, makes the next call fail once."]
            return ["Behave as the real class will, from the values given to seed(); keep everything in memory."]
        return ["Contract of %s: input, answer and refusals as in the register of LLD section 3 (%s)." % (n, reg or "owner epic")]
    if kind == "exception":
        if GENERIC[0]:
            for e in stories["by_id"].get(row["story"], {}).get("errors", []):
                if e and e[0] == cls and len(e) >= 3:
                    return ["Raised when: %s. What the caller gets: %s." % (clean(e[1]).rstrip("."), clean(e[2]).rstrip(".")),
                            "Carry a stable error code and a safe message; no name, number or code value in the message (the platform error filter builds the body)."]
        return ["Carry the error code and a safe message; no name, number or code value in the message."]
    return None


# ----------------------------------------------------------------------------- render
def wrap_todo(items, indent, numbered=True):
    out = []
    for i, t in enumerate(items, 1):
        lines = textwrap.wrap("TODO: %d %s" % (i, t) if (len(items) > 1 and numbered) else "TODO: " + t, width=100 - len(indent), break_on_hyphens=False)
        out.append(indent + "// " + lines[0])
        out += [indent + "//       " + x for x in lines[1:]]
    return out


def comment_style(path):
    if path.endswith(".md"):
        return "<!--", "-->", ""
    if path.endswith(".tf"):
        return "", "", "# "
    return "/**", " */", " * "


def phase_of(sl, row, ctx):
    """Phase number written in the slice heading '(phase N)'; else --fe-phase for front-end sub-task ids (-FE-); else ''."""
    return sl.get("phase") or (ctx.get("fe_phase", "") if "-FE-" in row["id"] else "")


def render(row, ctx):
    lld, stories, plat, notes = ctx["lld"], ctx["stories"], ctx["plat"], ctx["notes"]
    sl = ctx["slice_of"][row["id"]]
    story = stories["by_id"][row["story"]]
    kind = kind_of(row)
    cls = row["cls"]
    own = ctx["own"]
    note = notes.get(cls, {})
    cons = contract_info(stories, row)
    cids = ", ".join(c["id"] for c in cons) or (row["contract"] if row["contract"] and row["contract"] != "-" else "none")
    crit = [full_sec(x.strip(), stories, row["story"]) for x in re.split(r"[,\s]+", row["criteria"]) if re.match(r"^\d\d-", x.strip())]
    crit = [c for c in crit if c]
    controls = [c for c in lld["controls"] if c["st"] == row["id"]]
    pseudo_path = ctx["pseudo_rel"](row)
    fe = row["file"].startswith("frontend/")
    ph = phase_of(sl, row, ctx)
    hf_files = sorted({re.sub(r"#.*", "", h[2]).split("/")[-1] for h in sl["hf"]})
    hf_states = [h[2].split("#")[1] if "#" in h[2] else "main" for h in sl["hf"]]
    story_low = lower_first(story["name"])

    def dep_text(d):
        c, _, meth = d.partition(".")
        if c in own:
            return "%s (%s)" % (d, own[c][0])
        if c in plat:
            return "%s (LLD-EPIC-PLT-01, %s)" % (d, plat[c][0])
        return "%s (other epic or framework)" % d

    blocks = method_blocks(row, lld, sl, stories)
    todo_override = note.get("todo")
    resolved = []
    for m, todo, plain_m, deps in blocks:
        mn = note.get("methods", {}).get(m, {})
        numbered = bool(mn.get("todo") or todo)
        steps = mn.get("todo") or todo or kind_todo(kind, row, m, lld, sl, stories, ctx["rows_by_story"]) or \
            (todo_override if len(blocks) == 1 and todo_override else None) or \
            ["%s of %s for the story (%s): follow the LLD slice %d; keep the method within 30 lines." % (m, cls, story_low, row["slice"])]
        if not deps:
            deps = scan_deps(steps, own, plat, cls)
        resolved.append((m, steps, numbered, mn, plain_m, deps))
    blocks = [(r[0], None, r[4], r[5]) for r in resolved]
    cdeps = []
    if not row["methods"]:
        cdeps = scan_deps(note.get("todo") or kind_todo(kind, row, None, lld, sl, stories, ctx["rows_by_story"]) or [], own, plat, cls)
    for _, _, _, deps in blocks:
        for d in deps:
            if d not in cdeps:
                cdeps.append(d)
    op, cl, pre = comment_style(row["file"])
    L = []
    hdr = [
        "@lld %s %s" % (lld["epic"], ctx["version"]),
        "@lld-file %s" % ctx["lld_rel"],
        "@pseudo-source %s" % pseudo_path,
        "@lld-synced %s" % ctx["version"],
        "@status pseudo",
        "@subtask %s" % row["id"],
        "@story %s" % row["story"],
        "@contract %s" % cids,
        "@slice %d  @action %s  @kind %s%s" % (row["slice"], row["action"], kind, ("  @phase %s%s" % (ph, " (phase 2)" if ph == "2" else "")) if ph else ""),
    ]
    if fe:
        hdr.append("@hf %s  (states: %s)" % (", ".join(hf_files), ", ".join(hf_states)))
    cbl = [
        "Class RTM: %s | %s | %s | criteria %s" % (row["id"], row["story"], cids, ", ".join(crit) or "none of its own (platform controls apply)"),
        "@class %s" % cls,
    ]
    for c in controls:
        cbl.append("@owasp %s %s" % (c["code"], c["ac"]))
    for c in controls:
        cbl.append("Control (%s): %s [%s]" % (c["code"], c["control"], c["last"]))
    plain = note.get("plain")
    if not plain:
        reg = lld["register"].get(cls)
        t = PLAIN.get(kind, PLAIN["other"]).format(contract=cids, story=story_low)
        if fe and kind == "component":
            bl = [b for b in sl["blocks"] if re.search(r"\b%s\b" % re.escape(cls), b[1])]
            if bl:
                t = "Draws %s of the screen (%s)." % ("; ".join(b[0] for b in bl), "; ".join(sorted({h[0] for h in sl["hf"]}))) + " All text comes from UseText."
        first = [b for b in blocks if b[2]]
        plain = t + ((" In short: " + first[0][2]) if first and kind in ("service", "policy") else "")
        if reg and kind not in ("service", "policy"):
            plain += " Others use it: " + reg
    cbl.append("In plain words: " + plain)
    cbl.append("@dependencies " + (("; ".join(dep_text(d) for d in cdeps)) if cdeps else "none beyond the platform base"))
    cbl.append("Limits: class within 250 lines, each method within 30 lines (LLD section 6).")

    def block(lines, indent=""):
        if op == "/**":
            return [indent + "/**"] + [indent + " * " + x for x in lines] + [indent + " */"]
        if op == "<!--":
            return ["<!--"] + ["  " + x for x in lines] + ["-->"]
        return [indent + "# " + x for x in lines]

    L += block(hdr)
    L.append("")
    L += block(cbl)

    # ---- body
    if kind in ("doc", "infra"):
        todo = todo_override or (resolved[0][1] if resolved and resolved[0][1] else None) or ["Fill in per the LLD slice %d." % row["slice"]]
        L.append("" if kind == "doc" else "")
        for i, t in enumerate(todo, 1):
            L.append(("TODO %d: " % i if kind == "doc" else "# TODO: %d " % i) + t)
        return "\n".join(L) + "\n"

    comp_fn = fe and kind in ("component", "route", "hook")
    nm = cls
    if comp_fn:
        L.append("export function %s(): unknown {" % nm)
    elif kind in ("port",):
        L.append("export interface %s {" % nm)
    else:
        L.append("export class %s {" % nm)
    ind = "  "
    if not row["methods"]:
        hint = row["meth_raw"] or ""
        todo = todo_override or kind_todo(kind, row, None, lld, sl, stories, ctx["rows_by_story"]) or \
            ["Per the LLD slice %d: %s" % (row["slice"], hint or "no method; the file holds the type only.")]
        if hint.startswith("(") and GENERIC[0]:
            if kind != "model":
                todo = ["Named in the LLD: " + hint[1:-1] if hint.endswith(")") else "Named in the LLD: " + hint] + list(todo)
        elif hint.startswith("("):
            todo = ["LLD says: " + hint] + list(todo)
        L += wrap_todo(todo, ind, numbered=False)
    for m, steps, numbered, mn, plain_m, deps in resolved:
        if m is None:
            continue
        ml = ["@story %s  @contract %s  @subtask %s" % (row["story"], cids, row["id"]),
              "In plain words: " + (mn.get("plain") or plain_m or short(steps[0])),
              "@dependencies " + ("; ".join(dep_text(d) for d in deps) if deps else "none")]
        L.append("")
        L += block(ml, ind)
        if kind == "port" and not comp_fn:
            L += wrap_todo(steps, ind, numbered)
            L.append(ind + "%s(): unknown;" % m)
            continue
        L.append(ind + ("function %s(): void {" % m if comp_fn else "%s(): void {" % m))
        L += wrap_todo(steps, ind + "  ", numbered)
        L.append(ind + "}")
    L.append("}" if True else "")
    return "\n".join(L) + "\n"


# ----------------------------------------------------------------------------- driver
def load_context(root, lld_path, stories_path, platform_path=None, notes_path=None, hf_root="docs/HF-Mockups/HighFidelity", hf_keys=None, fe_phase=""):
    root = Path(root)
    lld_file = Path(lld_path) if Path(lld_path).is_absolute() else root / lld_path
    text = lld_file.read_text(encoding="utf-8")
    keys = json.loads(Path(hf_keys).read_text(encoding="utf-8")) if hf_keys else {}
    hf = HFIndex(root, hf_root, keys)
    lld = parse_lld(text, hf, fe_phase)
    stories = parse_stories(stories_path if Path(stories_path).is_absolute() else root / stories_path)
    plat = {}
    if platform_path:
        pp = Path(platform_path) if Path(platform_path).is_absolute() else root / platform_path
        plat = parse_platform(pp.read_text(encoding="utf-8"))
    notes = json.loads(Path(notes_path).read_text(encoding="utf-8")) if notes_path else {}
    m = re.search(r"-v(\d+\.\d+)\.md$", lld_file.name)
    ctx = {"root": root, "lld": lld, "stories": stories, "plat": plat, "notes": notes, "version": "v" + m.group(1),
           "lld_rel": lld_file.relative_to(root).as_posix(), "lld_text": text, "fe_phase": fe_phase, "hf": hf}
    ctx["slice_of"] = {r["id"]: s for s in lld["slices"] for r in s["rows"]}
    ctx["own"] = {}
    ctx["rows_by_story"] = {}
    for s in lld["slices"]:
        for r in s["rows"]:
            ctx["own"].setdefault(r["cls"], (r["id"], r["file"]))
            ctx["rows_by_story"].setdefault(r["story"], []).append(r)
    return ctx


def build_all(ctx, out_rel):
    out_rel = out_rel.rstrip("/")
    root = ctx["root"]
    ctx["pseudo_rel"] = lambda row: "%s/%s" % (out_rel, row["file"])
    written = []
    for s in ctx["lld"]["slices"]:
        for row in s["rows"]:
            p = root / out_rel / row["file"]
            p.parent.mkdir(parents=True, exist_ok=True)
            p.write_text(render(row, ctx), encoding="utf-8", newline="\n")
            written.append(p)
    return written


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--root", required=True)
    ap.add_argument("--lld", required=True)
    ap.add_argument("--stories", required=True)
    ap.add_argument("--out", required=True, help="pseudo-code folder, relative to --root")
    ap.add_argument("--platform-lld", default="")
    ap.add_argument("--notes", default="")
    ap.add_argument("--hf-root", default="docs/HF-Mockups/HighFidelity", help="folder (relative to --root) whose sub-folders hold the HF pages")
    ap.add_argument("--hf-keys", default="", help="optional json: screen id -> state key, where the word match is not enough")
    ap.add_argument("--fe-phase", default="", help="phase number written on front-end sub-tasks whose slice heading has no (phase N)")
    ap.add_argument("--generic-text", action="store_true", help="neutral wording of generated text (default: the wording of the first customer epics)")
    ap.add_argument("--folder-file", default="", help="file name added to a file-table row that names a folder (for example contract.ts)")
    a = ap.parse_args()
    FOLDER_FILE[0] = a.folder_file
    GENERIC[0] = a.generic_text
    ctx = load_context(a.root, a.lld, a.stories, a.platform_lld or None, a.notes or None, a.hf_root, a.hf_keys or None, a.fe_phase)
    files = build_all(ctx, a.out)
    print("pseudo-code files written:", len(files), "| slices:", len(ctx["lld"]["slices"]), "| controls (7a rows):", len(ctx["lld"]["controls"]))
    return 0


if __name__ == "__main__":
    sys.exit(main())
