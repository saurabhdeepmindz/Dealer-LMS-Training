import sys,re
for c in sys.argv[1:]:
    p='build_pseudo_%s.py'%c
    s=open(p,encoding='utf8').read()
    s=s.replace('''            elif cur is not None and ln.startswith("HF screens and states:"):
                cur["hf_line"] = ln''','''            elif cur is not None and (ln.startswith("HF screens and states:") or ln.startswith("High-fidelity screens:")):
                cur["hf_line"] = ln''')
    s=s.replace('HF_DIR = Path("docs/HF-Mockups/HighFidelity/05-Customer")','HF_ROOT = Path("docs/HF-Mockups/HighFidelity")\nHF_DIR = HF_ROOT / "05-Customer"')
    old=s[s.index('def hf_from_line(line):'):s.index('def parse_platform')]
    new='''def hf_from_line(line):
    """Two forms: 'HF screens and states: CUS-11 main view; A; B (3 states).' and
    'High-fidelity screens: **HF-PLT-42 tenants**. States: main; a; b. Stylesheet: ...'.
    Returns [(screen, state label, link)]; the state key is taken from the data-states list of the HF page (real UX ids)."""
    if line.startswith("High-fidelity screens:"):
        m = re.search(r"\\*\\*HF-([A-Z]+-\\d+)\\b([^*]*)\\*\\*\\.?\\s*States:\\s*(.*?)\\.\\s*Stylesheet", line)
        if not m:
            m = re.search(r"\\*\\*HF-([A-Z]+-\\d+)\\b([^*]*)\\*\\*\\.?\\s*States:\\s*(.*?)\\.?\\s*$", line)
        if not m:
            return []
        code = m.group(1)
        items = [x.strip() for x in m.group(3).split(";") if x.strip()]
    else:
        body = re.sub(r"^HF screens and states:\\s*", "", line).strip().rstrip(".")
        body = re.sub(r"\\s*\\(\\d+ states?[^)]*\\)\\s*$", "", body)
        items = [x.strip() for x in body.split(";") if x.strip()]
        if not items:
            return []
        m = re.match(r"([A-Z]+-\\d+)\\s*(.*)", items[0])
        if not m:
            return []
        code = m.group(1)
        items[0] = m.group(2) or "main view"
    files = sorted(HF_ROOT.glob("*/HF-%s-*.html" % code))
    if not files:
        return []
    f = files[0]
    hdir = f.parent
    txt = f.read_text(encoding="utf-8", errors="ignore")
    ds = re.search(r'data-states="([^"]*)"', txt)
    states = []
    if ds:
        for part in ds.group(1).split("|"):
            a = part.split(":")
            if len(a) >= 2:
                states.append((a[0], a[1].strip().lower(), a[2] if len(a) > 2 else ""))
    out = []
    for i, lab in enumerate(items):
        key = None
        l = lab.lower()
        if i == 0 and l in ("main", "main view"):
            key = "main"
        else:
            for k, name, _ in states:
                if name == l or k == _slug(lab):
                    key = k
                    break
            if key is None:
                for k, name, _ in states:
                    if name.startswith(l) or l.startswith(name):
                        key = k
                        break
            if key is None:
                for k, name, _ in states:
                    if _slug(name)[:20] == _slug(lab)[:20]:
                        key = k
                        break
            key = key or _slug(lab)[:40]
        link = "%s/%s%s" % (str(hdir).replace("\\\\", "/"), f.name, "" if key == "main" else "#" + key)
        out.append(("%s %s" % (code, lab if i or l not in ("main", "main view") else "main view"), lab, link))
    return out


'''
    s=s.replace(old,new)
    open(p,'w',encoding='utf8').write(s)
