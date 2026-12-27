# -*- coding: utf-8 -*-
"""build_pseudo_plt01.py - write the pseudo-code files of ONE epic from its LLD (pass 2 of create-epic-lld).

Generic (the name only says where it was made). Run from the project root:

  PYTHONIOENCODING=utf8 python docs/modules/_epic-work/tools/build_pseudo_plt01.py \
      --lld docs/modules/<MOD>/lld/<EPIC>/LLD-<EPIC>-<title>-vX.Y.md \
      --stories docs/modules/<MOD>/stories/<epic folder>/stories.json \
      [--out docs/modules/<MOD>/lld/<EPIC>/pseudo-code] [--overrides <json>] [--root .]

One file per file-table row of the LLD, written in the same tree as the repository (path as in the LLD).
Header: @lld @lld-file @pseudo-source @lld-synced @status pseudo (+ @hf on front-end files).
Class block: @rtm @story @subtask @contract @ac @owasp (control classes, from section 7a) @dependencies.
Method blocks: '// TODO:' steps from the LLD steps tables; where the LLD has no steps row, the steps come from the
control sentence of section 7a and the Given/When/Then of the criteria the row serves.
Comment style follows the file: TypeScript/JavaScript JSDoc, '#' for yml/toml/tf/npmrc/ignore/Dockerfile/txt,
'--' for sql, '<!-- -->' for md, '//' for json and Jenkinsfile.

--overrides: optional JSON {"Class.method": ["step", ...], "Class": {"plain": "text", "deps": ["A.b"]}} for hand-written text.
"""
import argparse
import json
import re
import sys
from datetime import date
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from plt01_lldlib import Lld, Stories, CAMEL  # noqa: E402

AUTHOR = "Platform team"
HASH_EXT = {".yml", ".yaml", ".toml", ".tf", ".npmrc", ".dockerignore", ".txt", ".base", ".sh"}
HASH_NAMES = {"Dockerfile", ".gitignore", ".dockerignore", ".npmrc"}
SLASH_EXT = {".json", ".cjs", ".mjs", ".js"}
JS_EXT = {".ts", ".tsx", ".cjs", ".mjs", ".js"}


def style_of(path):
    p = Path(path)
    if p.suffix in (".ts", ".tsx", ".cjs", ".mjs", ".js"):
        return "code"
    if p.suffix == ".sql":
        return "sql"
    if p.suffix == ".md":
        return "html"
    if p.name in HASH_NAMES or p.suffix in HASH_EXT or p.name.startswith("Dockerfile"):
        return "hash"
    return "slash"  # Jenkinsfile, json


def module_name(path):
    parts = Path(path).parts
    for key in ("libs", "apps"):
        if key in parts:
            i = parts.index(key)
            return "".join(w.capitalize() for w in parts[i + 1].split("-")) if len(parts) > i + 1 else "Platform"
    for key in ("config", "tests", "migrations", "scripts", "infra", "docs", "docker", "resources", "frontend"):
        if key in parts:
            return key.capitalize()
    return "Platform"


def words(text, n=300):
    t = re.sub(r"\s+", " ", text).strip()
    if len(t) <= n:
        return t
    cut = t[:n]
    k = max(cut.rfind(". "), cut.rfind("; "))
    return (cut[:k] if k > n // 3 else cut.rsplit(" ", 1)[0]).rstrip(" ,;.:") + " ..."


def build(lld, stories, root, out, overrides):
    lld_rel = lld.path.resolve().relative_to(root).as_posix()
    ctrl = {}
    for c in lld.controls:
        ctrl.setdefault(c["cls"], []).append(c)
    known = lld.class_names()
    written = []
    for sl in lld.slices:
        story = stories.by_id[sl["story"]]
        for row in sl["rows"]:
            rel = row["path"].strip("/")
            target = out / rel
            pseudo_rel = target.resolve().relative_to(root).as_posix()
            written.append((row, target, render(lld, stories, story, sl, row, lld_rel, pseudo_rel, ctrl, known, overrides)))
    return written


def crit_list(lld, stories, row):
    out = []
    for n in row["crit"]:
        for a in stories.resolve(row["story"], n):
            if a not in out:
                out.append(a)
    return out


def steps_for(lld, stories, sl, row, meth, ctrl, crit, overrides):
    key = f"{row['cls']}.{meth}"
    if key in overrides:
        return overrides[key], "override"
    if key in sl["steps"]:
        from plt01_lldlib import split_steps
        return split_steps(sl["steps"][key][0]), "LLD steps table"
    steps = []
    for c in ctrl.get(row["cls"], []):
        if c["method"] == meth or not meth:
            steps.append(f"Make the control true ({c['code']} {c['ac']}): {words(c['text'])}")
    first_free = [m for m in row["methods"] if f"{row['cls']}.{m}" not in sl["steps"] and not any(c["method"] == m for c in ctrl.get(row["cls"], []))]
    if (meth in first_free and first_free[0] == meth) or not meth:
        for ac_id, sec, gwt in crit:
            sec = sec or ac_id
            if any(sec in s for s in steps):
                continue
            if any(c["ac"] == sec and c["method"] != meth for c in ctrl.get(row["cls"], [])) and meth:
                continue
            steps.append(f"Make {sec} true: {words(gwt, 260)}")
    if row["cls"].endswith("Exception"):
        steps.append("Build the standard error body (code, message, requestId, fields) without internal detail; the status code is the one named in the LLD.")
    if row["cls"].endswith("Migration"):
        steps = migration_steps(lld, row, meth) + (steps if meth == "up" else [])
    if not steps:
        main = [m for m in row["methods"] if m != meth]
        if meth and main:
            steps.append("Helper of " + ", ".join(f"{row['cls']}.{m}" for m in main) + ": do the part of the work its name says, as the steps of those methods need it (LLD slice " + str(row["slice"]) + ").")
        else:
            steps.append(f"Do what the LLD slice {row['slice']} says for {row['cls']}" + (f".{meth}" if meth else "") + ".")
    return steps, "control and criteria"


def migration_steps(lld, row, meth):
    name = re.sub(r"^.*?_create_", "", Path(row["path"]).stem)
    names = [t for t in lld.tables if t == name or t.startswith(name) or name.startswith(t)]
    out = []
    for t in names:
        lib, cols, rule = lld.tables[t]
        if meth == "up":
            out.append(f"Create table {t} (owner {lib}): {words(cols, 240)}. Rule: {words(rule, 160)}")
            out.append(f"Add the tenant row-level policy with TenantPolicyBuilder.apply for {t} when it has a tenant column.")
        else:
            out.append(f"Drop table {t} (the reverse of up, in the reverse order).")
    return out


def deps_for(lld, sl, row, steps_by_method, extra, known):
    d = []
    for key, (txt, dep) in sl["steps"].items():
        if key.split(".")[0] == row["cls"]:
            for x in re.findall(r"[A-Z]\w+\.\$?\w+", dep) or []:
                d.append(x)
            for tok in re.findall(r"\b[A-Z]\w+\.\$?\w+\b", txt):
                d.append(tok)
    for steps in steps_by_method.values():
        for s in steps:
            for tok in re.findall(r"\b[A-Z]\w+\.\$?\w+\b", s):
                if tok.split(".")[0] in known:
                    d.append(tok)
    d += extra
    seen, out = set(), []
    for x in d:
        if x.split(".")[0] != row["cls"] and x not in seen and x.split(".")[0] in known:
            seen.add(x)
            out.append(x)
    return out


def render(lld, stories, story, sl, row, lld_rel, pseudo_rel, ctrl, known, overrides):
    st = style_of(row["path"])
    cls, path = row["cls"], row["path"]
    reg = lld.register.get(cls)
    cl_over = overrides.get(cls, {}) if isinstance(overrides.get(cls), dict) else {}
    crit = crit_list(lld, stories, row)
    acs = [a[0] for a in crit]
    contract = row["contract"] if re.search(r"API-[A-Z]{3}-\d{2}", row["contract"]) else "none"
    contract = ", ".join(re.findall(r"API-[A-Z]{3}-\d{2}", row["contract"])) or "none"
    frd = ", ".join(story.get("frd", [])) or "none"
    wf = story.get("workflow") or "none"
    meths = list(row["methods"])
    for c in ctrl.get(cls, []):
        if c["method"] and c["method"] not in meths:
            meths.append(c["method"])
    for key in sl["steps"]:
        c0, _, m0 = key.partition(".")
        if c0 == cls and m0 not in meths:
            meths.append(m0)
    steps_by = {}
    src_by = {}
    for m in meths:
        steps_by[m], src_by[m] = steps_for(lld, stories, sl, row, m, ctrl, crit, overrides)
    if not meths:
        steps_by[""], src_by[""] = steps_for(lld, stories, sl, row, "", ctrl, crit, overrides)
    deps = cl_over.get("deps") or deps_for(lld, sl, row, steps_by, [], known)
    if reg and not re.match(r"(?i)(not|never)\s+(called|used)", reg["use"]):
        plain = reg["use"]
    elif ctrl.get(cls):
        plain = f"{words(ctrl[cls][0]['text'], 200)}."
    elif crit:
        plain = f"Helps the platform keep this promise: {words(crit[0][2], 200)}"
    else:
        plain = f"Part of the story: {story['name']}."
    if cls.endswith("Migration"):
        nm = re.sub(r"^.*?_create_", "", Path(path).stem)
        plain = f"Creates the database table for {nm.replace('_', ' ')} (up) and removes it again (down)."
    plain = cl_over.get("plain", plain)
    summary = f"{cls}: {', '.join(row['methods']) or row['note'] or 'see the LLD'}. {sl['title']}."
    # ---------- header and class block as plain lines
    fe = row["kind"] == "FE"
    hf = ""
    if fe:
        found = sorted(set(re.findall(r"\bHF[-_][A-Za-z0-9_.-]+", sl["text"])))
        hf = ", ".join(found) if found else "none (shell file, no screen)"
    head = [
        f"@file    {Path(path).name}",
        f"@module  {module_name(path)}",
        f"@lld          {lld.path.name} {lld.version}",
        f"@lld-file     {lld_rel}",
        f"@pseudo-source {pseudo_rel}",
        f"@lld-synced   {lld.version}",
        f"@status       pseudo",
        f"@subtask {row['st']}",
        f"@story   {row['story']}",
        f"@contract {contract}",
    ]
    if fe:
        head.append(f"@hf      {hf}")
    head += [
        f"@author  {AUTHOR}",
        "@version 0.1.0",
        f"@since   {date.today().isoformat()}",
        "",
        f"{summary} In plain words: {plain}",
    ]
    cblock = [summary, f"In plain words: {plain}", ""]
    cblock.append(f"@rtm      epic {lld.epic} | story {row['story']} | workflow {wf} | frd {frd} | contract {contract} | subtask {row['st']}")
    cblock.append(f"@story    {row['story']}")
    cblock.append(f"@subtask  {row['st']}")
    cblock.append(f"@contract {contract}")
    for a in acs:
        cblock.append(f"@ac       {a}")
    for c in ctrl.get(cls, []):
        cblock.append(f"@owasp {c['code']} {c['ac']}")
    cblock.append(f"@dependencies {', '.join(deps) if deps else 'none (framework only)'}")
    blocks = []
    for m in (meths or [""]):
        mc = [c for c in ctrl.get(cls, []) if c["method"] == m]
        mp = words(mc[0]["text"], 200) if mc else (f"{m} of {cls}." if m else words(plain, 200))
        b = [f"{cls}.{m}: {words(mp, 110)}" if m else f"{cls}: {words(mp, 110)}", f"In plain words: {mp}", ""]
        b += [f"@story    {row['story']}", f"@subtask  {row['st']}", f"@contract {contract}"]
        mine = [a for a in acs]
        if mc:
            mine = [a[0] for a in crit if a[1] in {c["ac"] for c in mc}] or mine
        for a in mine:
            b.append(f"@ac       {a}")
        md = [x for x in re.findall(r"\b[A-Z]\w+\.\$?\w+\b", " ".join(steps_by[m])) if x.split(".")[0] in known and x.split(".")[0] != cls]
        md += [x for x in re.findall(r"[A-Z]\w+\.\$?\w+", sl["steps"].get(f"{cls}.{m}", ("", ""))[1])]
        md = list(dict.fromkeys(md))
        if md:
            b.append(f"@dependencies {', '.join(md)}")
        blocks.append((m, b, steps_by[m], src_by[m]))
    return emit(st, path, cls, head, cblock, blocks, row, ctrl)


def wrap(st, lines, indent=""):
    if st == "code":
        return [f"{indent}/**"] + [f"{indent} * {l}".rstrip() for l in lines] + [f"{indent} */"]
    pre = {"hash": "# ", "sql": "-- ", "slash": "// "}.get(st, "")
    return [f"{indent}{pre}{l}".rstrip() for l in lines]


def emit(st, path, cls, head, cblock, blocks, row, ctrl):
    out = []
    ext = Path(path).suffix
    if st == "html":
        body = []
        body += head + [""] + [f"class {cls}"] + cblock
        for m, b, steps, src in blocks:
            body += ["", f"method {m or '(document)'}"] + b + [f"// TODO: {i} {s}" for i, s in enumerate(steps, 1)]
        return "<!-- " + "\n".join(body).replace("-->", "--&gt;") + "\n-->\n"
    if st != "code":
        pre = {"hash": "# ", "sql": "-- ", "slash": "// "}[st]
        out += wrap(st, head)
        out += [""] + wrap(st, [f"class {cls}"] + cblock)
        for m, b, steps, src in blocks:
            out += [""] + wrap(st, [f"method {m or '(settings, rules or document)'}"] + b)
            out += [f"{pre}TODO: {i} {s}" for i, s in enumerate(steps, 1)]
        return "\n".join(out) + "\n"
    # TypeScript or JavaScript
    out += wrap("code", head)
    out.append("")
    out.append("// Pseudo-code: bodies are TODO steps; /prd elaborates them. Imports are added when the class is elaborated.")
    out.append("")
    is_const = "constant" in row["note"] and cls not in ctrl
    is_iface = "interface" in row["note"] and cls not in ctrl
    exc = cls.endswith("Exception")
    cjs = ext in (".cjs", ".mjs", ".js")
    out += wrap("code", cblock)
    if is_const:
        out.append(f"export const {cls} = [")
        out += ["  // TODO: fill from the LLD " + row["note"]] + [f"  // TODO: {i} {s}" for i, s in enumerate(blocks[0][2], 1)]
        out.append("];")
        return "\n".join(out) + "\n"
    if is_iface:
        out.append(f"export interface {cls} {{")
        out += ["  // TODO: members as in the LLD " + row["note"]] + [f"  // TODO: {i} {s}" for i, s in enumerate(blocks[0][2], 1)]
        out.append("}")
        return "\n".join(out) + "\n"
    decl = ("class " if cjs and ext == ".cjs" else "export class ") + cls
    if exc:
        decl += " extends BaseException"
    out.append(decl + " {")
    first = True
    for m, b, steps, src in blocks:
        if not first:
            out.append("")
        first = False
        if not m:
            out += [f"  // TODO: {i} {s}" for i, s in enumerate(steps, 1)]
            out.append("  // Members are decided when the class is elaborated (see the LLD).")
            continue
        out += wrap("code", b, "  ")
        sig = "(): unknown" if ext in (".ts", ".tsx") else "()"
        out.append(f"  {m}{sig} {{")
        out += [f"    // TODO: {i} {s}" for i, s in enumerate(steps, 1)]
        out.append("  }")
    out.append("}")
    if ext == ".cjs":
        out.append("")
        out.append(f"module.exports = {{ {cls} }};")
    return "\n".join(out) + "\n"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--lld", required=True)
    ap.add_argument("--stories", required=True)
    ap.add_argument("--out")
    ap.add_argument("--root", default=".")
    ap.add_argument("--overrides")
    a = ap.parse_args()
    root = Path(a.root).resolve()
    lld = Lld(root / a.lld if not Path(a.lld).is_absolute() else a.lld)
    stories = Stories(root / a.stories if not Path(a.stories).is_absolute() else a.stories)
    out = Path(a.out) if a.out else lld.path.parent / "pseudo-code"
    out = (root / out).resolve() if not out.is_absolute() else out.resolve()
    overrides = json.loads(Path(a.overrides).read_text(encoding="utf-8")) if a.overrides else {}
    items = build(lld, stories, root, out, overrides)
    n = 0
    for row, target, text in items:
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(text, encoding="utf-8", newline="\n")
        n += 1
    print(f"{lld.epic}: {len(lld.slices)} slices, {n} pseudo-code files written under {out.relative_to(root).as_posix()}")
    print(f"controls in 7a: {len(lld.controls)} rows, {len({c['cls'] for c in lld.controls})} classes")


if __name__ == "__main__":
    main()
