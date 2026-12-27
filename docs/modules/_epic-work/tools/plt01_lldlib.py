# -*- coding: utf-8 -*-
"""plt01_lldlib.py - shared reader of an epic LLD (Markdown) and its stories file.

Used by build_pseudo_plt01.py (pseudo-code) and build_subtasks_plt01.py (sub-task cards).
Generic: nothing here is specific to EPIC-PLT-01; it reads the tables the skill create-epic-lld fixes:
  - slice headings   '### Slice N: <title> (US-XXXX-nnn)'
  - file tables      '| Sub-task | File | Class: methods | Criteria | Contract | Action |'
  - steps tables     '| Method | Steps | Depends on |'   (Method = Class.method)
  - section 7a       '| Code | Control | Story or contract | Class.method | Sub-task | Epic criterion | Reuse or new |'
  - section 5 table  '| Table | Library (owner) | Main columns | Rule | Criteria |'   (optional)
  - reuse register   rows '| Class | Folder | Methods | How an epic uses it | Sub-task |'   (optional)
"""
import json
import re
from pathlib import Path

ST = re.compile(r"ST-[A-Z0-9]+-\d{3}-[A-Z]{2}-\d{2}")
CAMEL = re.compile(r"\b[A-Z][A-Za-z0-9]+(?=[.\s,)(:;]|$)")


def clean(c):
    c = re.sub(r"<[^>]+>", "", c)
    return c.replace("{blue}", "").replace("{/blue}", "").replace("`", "").replace("**", "").strip()


def cells(line):
    return [clean(x) for x in line.strip().strip("|").split("|")]


def is_sep(cs):
    return all(re.fullmatch(r":?-{2,}:?", c) for c in cs)


def split_steps(text):
    """'1 Do this. 2 Do that.' -> ['Do this.', 'Do that.']; no numbers -> one step."""
    t = text.strip()
    parts = re.split(r"(?:^|\s)(?=\d{1,2}\s+[A-Z(])", t)
    parts = [re.sub(r"^\d{1,2}\s+", "", p).strip() for p in parts if p.strip()]
    return parts or [t]


class Lld:
    def __init__(self, path):
        self.path = Path(path)
        self.text = self.path.read_text(encoding="utf-8")
        self.lines = self.text.splitlines()
        m = re.search(r"-v(\d+\.\d+)\.md$", self.path.name)
        self.version = "v" + m.group(1) if m else "v0.0"
        self.epic = (re.search(r"EPIC-[A-Z]+-\d+", self.path.name) or re.search(r"EPIC-[A-Z]+-\d+", self.text)).group(0)
        self.slices = []      # dict(no,title,story,start,end,rows,steps,text)
        self.rows = []        # file rows (all slices)
        self.controls = []    # 7a rows
        self.register = {}    # class -> dict(folder, methods, use, subtask)
        self.tables = {}      # section 5: table name -> (library, columns, rule)
        self._parse_slices()
        self._parse_controls()
        self._parse_register()
        self._parse_tables()

    # ---- slices
    def _parse_slices(self):
        heads = [(i, re.match(r"^###\s+Slice\s+(\d+):\s+(.*?)\s+\((US-[A-Z0-9]+-\d{3})\)\s*$", l)) for i, l in enumerate(self.lines)]
        heads = [(i, m) for i, m in heads if m]
        for k, (i, m) in enumerate(heads):
            end = next((j for j in range(i + 1, len(self.lines)) if re.match(r"^#{1,3}\s", self.lines[j])), len(self.lines))
            sl = dict(no=int(m.group(1)), title=m.group(2), story=m.group(3), start=i, end=end, rows=[], steps={}, text="\n".join(self.lines[i:end]))
            for ln in self.lines[i:end]:
                if not ln.startswith("|"):
                    continue
                cs = cells(ln)
                if is_sep(cs):
                    continue
                if ST.fullmatch(cs[0]) and len(cs) >= 6:
                    cls, _, meths = cs[2].partition(":")
                    meths = [x.strip() for x in meths.split(",") if x.strip()]
                    methods = [x for x in meths if not x.startswith("(")]
                    note = " ".join(x for x in meths if x.startswith("("))
                    row = dict(st=cs[0], path=cs[1], cls=cls.strip(), methods=methods, note=note, crit=re.findall(r"\d+(?:-\d+)*", cs[3]),
                               contract=cs[4], action=cs[5], story=sl["story"], slice=sl["no"], kind=cs[0].split("-")[-2])
                    sl["rows"].append(row)
                    self.rows.append(row)
                elif len(cs) == 3 and re.match(r"^[A-Z]\w+\.\$?\w+$", cs[0]):
                    sl["steps"][cs[0]] = (cs[1], cs[2])
            self.slices.append(sl)

    # ---- section 7a
    def _parse_controls(self):
        start = next((i for i, l in enumerate(self.lines) if re.match(r"^#{2,3}\s+.*OWASP control table", l)), None)
        if start is None:
            return
        lvl = len(re.match(r"^(#+)", self.lines[start]).group(1))
        end = next((j for j in range(start + 1, len(self.lines)) if re.match(r"^#{1,%d}\s" % lvl, self.lines[j])), len(self.lines))
        for ln in self.lines[start + 1:end]:
            if not ln.startswith("|"):
                continue
            cs = cells(ln)
            if is_sep(cs) or not re.fullmatch(r"A(0[1-9]|10)", cs[0]) or len(cs) < 7:
                continue
            if cs[3].upper().startswith("N/A"):
                continue
            cls, _, meth = cs[3].partition(".")
            self.controls.append(dict(code=cs[0], text=cs[1], story=cs[2], cls=cls, method=meth, st=cs[4], ac=cs[5], last=cs[6]))

    # ---- reuse register (platform LLD only; other LLDs may have none)
    def _parse_register(self):
        for ln in self.lines:
            if not ln.startswith("|"):
                continue
            cs = cells(ln)
            if len(cs) == 5 and ST.fullmatch(cs[4]) and re.fullmatch(r"[A-Z]\w+", cs[0]):
                self.register[cs[0]] = dict(folder=cs[1], methods=cs[2], use=cs[3], st=cs[4])

    # ---- section 5 data table
    def _parse_tables(self):
        for ln in self.lines:
            if not ln.startswith("|"):
                continue
            cs = cells(ln)
            if len(cs) == 5 and re.fullmatch(r"[a-z][a-z0-9_]*", cs[0]) and cs[1].startswith("libs/"):
                self.tables[cs[0]] = (cs[1], cs[2], cs[3])

    def story_rows(self, story):
        return [r for r in self.rows if r["story"] == story]

    def class_names(self):
        return {r["cls"] for r in self.rows}


class Stories:
    def __init__(self, path):
        self.data = json.loads(Path(path).read_text(encoding="utf-8"))
        self.by_id = {s["id"]: s for s in self.data["stories"]}
        self.meta = self.data.get("meta", {})

    def sec_ac(self, story, number):
        """The (ac id, sec id, text) of a story whose sec id ends with the given number."""
        for a in self.by_id[story]["ac"]:
            sid = str(a[1]).replace("{blue}", "")
            m = re.search(r"-(\d+)$", sid)
            if m and int(m.group(1)) == int(number):
                return a[0].replace("{blue}", ""), sid, a[2]
        return None

    def resolve(self, story, token):
        """Criteria of a story named by a token of the file table: a security number ('13' -> AC-SEC-xxx-13) or a
        suffix ('01-03' -> an AC id or security id ending with it). Returns [(ac id, sec id or '', text)]."""
        out = []
        for a in self.by_id[story]["ac"]:
            aid = a[0].replace("{blue}", "")
            sid = str(a[1]).replace("{blue}", "")
            sec = sid if sid.startswith("AC-SEC-") else ""
            hit = False
            if sec:
                m = re.search(r"-(\d+)$", sec)
                hit = sec.endswith("-" + token) or (token.isdigit() and m and int(m.group(1)) == int(token))
            if not hit and not token.isdigit():
                hit = aid.endswith("-" + token) or aid.endswith(token)
            if hit:
                out.append((aid, sec, a[2]))
        return out

    def contracts(self, story):
        s = self.by_id[story]
        found = set(re.findall(r"API-[A-Z]{3}-\d{2}", json.dumps(s, ensure_ascii=False)))
        return sorted(found)
