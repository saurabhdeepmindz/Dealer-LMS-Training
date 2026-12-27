#!/usr/bin/env python3
"""build_owasp_web.py - project-level OWASP web probe plan (test cases, kind WEB).

Builds one Markdown plan (and the HTML through --render) of probes against the running web application and API, one table per
A-code, with ids TC-WEB-<A code>-<nn>. The ids are project-level and new: they are not in any epic trace and no trace is edited.
No project text is in this script; project facts (probes, owners, skips, environments) are in the --config JSON.

Parameters
  --config     JSON: title, environments, skips, probes per A-code, chat probes, defect scale, decisions
  --openapi    folder with the contract files <door>.v1.json (the route classes are the tags of the operations)
  --modules    folder with <MODULE>/testcases/<EPIC>/SECURITY-<EPIC>-v*.md (epic security cases, read only)
  --coverage   security coverage document (table "OWASP tag by epic")
  --index      test-data index (data-set table and accounts table; the password column is never read)
  --out        Markdown output
  --render     render_md.py (optional);  --html  HTML output (with --render)
Rules checked (exit 1 on a failure): every A-code has probes; ids unique; each probe has tool, target, expected result,
data and account, environment, owner; a staging probe names a skip; every route class has at least one A01 and one A03 probe;
every class with an identifier in the path has an A01 probe for identifiers; referenced accounts and data sets exist;
referenced S ids exist in the SECURITY documents. Deterministic; read only on every input.
"""
import argparse, glob, json, os, re, subprocess, sys
from collections import OrderedDict, defaultdict

CODES = ['A01', 'A02', 'A03', 'A04', 'A05', 'A06', 'A07', 'A08', 'A09', 'A10']
NAMES = {'A01': 'Broken access control', 'A02': 'Cryptographic failures and sensitive data', 'A03': 'Injection and untrusted input',
         'A04': 'Insecure design', 'A05': 'Security misconfiguration', 'A06': 'Vulnerable and outdated components',
         'A07': 'Identification and authentication failures', 'A08': 'Software and data integrity failures',
         'A09': 'Logging and monitoring failures', 'A10': 'Server-side request forgery'}
METHODS = ('get', 'post', 'put', 'patch', 'delete')


def rd(p): return open(p, encoding='utf-8-sig').read()
def esc(s): return str(s).replace('|', '/').replace('\n', ' ')
def norm(path): return re.sub(r'\{[^}]*\}', '{}', path.rstrip('/'))


def load_openapi(folder):
    classes = OrderedDict()   # class -> dict(door, routes[(method,path,public,hasid)])
    pathmap = {}
    for f in sorted(glob.glob(os.path.join(folder, '*.v1.json'))):
        door = os.path.basename(f).split('.')[0]
        d = json.load(open(f, encoding='utf-8'))
        for path, ops in d['paths'].items():
            for m, o in ops.items():
                if m not in METHODS: continue
                cls = (o.get('tags') or ['untagged'])[0]
                c = classes.setdefault(cls, {'door': door, 'routes': []})
                c['routes'].append((m.upper(), path, o.get('security', None) == [], '{' in path))
                pathmap[norm(path)] = cls
    return classes, pathmap


def load_security(modules, pathmap):
    cases, epics = [], OrderedDict()
    for f in sorted(glob.glob(os.path.join(modules, '*', 'testcases', '*', 'SECURITY-EPIC-*-v*.md'))):
        t = rd(f)
        m = re.search(r'^# Security test cases - .*?(EPIC-[A-Z]+-\d+) (.+?) \(v', t, re.M)
        if not m: continue
        epic = m.group(1)
        epics[epic] = m.group(2)
        story, scl = '', set()
        for line in t.split('\n'):
            if line.startswith('### '):
                story, scl = line[4:], set()
            elif line.startswith('Type ') and 'routes:' in line:
                for mm in re.finditer(r'\b(?:GET|POST|PUT|PATCH|DELETE)\s+(/\S+?)(?=,|\s|$)', line.split('routes:', 1)[1]):
                    c = pathmap.get(norm(mm.group(1)))
                    if c: scl.add(c)
            elif line.startswith('| TC-') and '@owasp' in line:
                cells = [x.strip() for x in line.strip().strip('|').split('|')]
                tag = re.search(r'@owasp (A\d\d)', line)
                if tag and len(cells) >= 5:
                    cases.append({'id': cells[0], 'epic': epic, 'code': tag.group(1), 'classes': set(scl), 'text': line.lower()})
    return cases, epics


def load_coverage(path):
    out = {}
    for line in rd(path).split('\n'):
        c = [x.strip() for x in line.strip().strip('|').split('|')]
        if len(c) == 12 and c[0].startswith('EPIC-'):
            out[c[0]] = dict(zip(CODES, c[1:11]))
    return out


def load_index(path):
    t = rd(path)
    sets = set(re.findall(r'^\| (D\d+) \|', t, re.M))
    acc = set()
    sec = t.split('## Accounts', 1)[1].split('\n## ', 1)[0]
    for line in sec.split('\n'):
        c = [x.strip() for x in line.strip().strip('|').split('|')]
        if len(c) >= 4 and re.match(r'^[a-z][a-z-]+$', c[0]) and c[0] != 'key': acc.add(c[0])
    return sets, acc


def resolve(spec, classes):
    out = []
    for s in spec:
        idonly = s.endswith(':id')
        base = s[:-3] if idonly else s
        if base == '@all': names = list(classes)
        elif base.startswith('@'): names = [k for k, v in classes.items() if v['door'] == base[1:]]
        else: names = [base]
        for n in names:
            if n not in classes: raise SystemExit('unknown route class or group: ' + s)
            if idonly and not any(r[3] for r in classes[n]['routes']): continue
            if n not in out: out.append(n)
    return out


def count_routes(names, classes, idonly=False):
    return sum(1 for n in names for r in classes[n]['routes'] if (r[3] or not idonly))


def describe(spec, names, classes):
    idonly = all(s.endswith(':id') for s in spec)
    n = count_routes(names, classes, idonly)
    if len(names) == len(classes) and not idonly: return 'All %d route classes (%d routes)' % (len(names), n)
    if idonly and len(spec) == 1 and spec[0].startswith('@'):
        return '%d route classes, %d routes with an identifier in the path: %s' % (len(names), n, ', '.join(names))
    if len(spec) == 1 and spec[0].startswith('@'):
        return 'All %s route classes (%d classes, %d routes): %s' % (spec[0][1:], len(names), n, ', '.join(names))
    return ', '.join('%s (%d)' % (x, len(classes[x]['routes'])) for x in names)


def main():
    ap = argparse.ArgumentParser()
    for a in ('config', 'openapi', 'modules', 'coverage', 'index', 'out'): ap.add_argument('--' + a, required=True)
    ap.add_argument('--render'); ap.add_argument('--html')
    a = ap.parse_args()
    cfg = json.load(open(a.config, encoding='utf-8'))
    classes, pathmap = load_openapi(a.openapi)
    cases, epics = load_security(a.modules, pathmap)
    cov = load_coverage(a.coverage)
    sets, accs = load_index(a.index)
    caseids = {c['id'] for c in cases}
    errors, weak = [], []
    skips = cfg['skips']
    envname = {e['key']: e['name'] for e in cfg['environments']}

    # --- probes
    probes = []
    for code in CODES:
        lst = cfg['probes'].get(code, [])
        if not lst: errors.append('no probes for ' + code)
        for i, p in enumerate(lst, 1):
            p = dict(p); p['id'] = 'TC-WEB-%s-%02d' % (code, i); p['code'] = code
            for k in ('w', 't', 'c', 'x', 'd', 'e'):
                if not p.get(k): errors.append('%s has no %s' % (p['id'], k))
            p['names'] = resolve(p['c'], classes)
            p['idnames'] = resolve([x for x in p['c'] if x.endswith(':id')], classes)
            p['idonly'] = all(x.endswith(':id') for x in p['c'])
            if not p['names']: errors.append(p['id'] + ' resolves to no route class')
            p['skip'] = p.get('k', '')
            if p['e'] not in envname: errors.append('%s unknown environment %s' % (p['id'], p['e']))
            if p['e'] == 'staging' and not p['skip']: errors.append(p['id'] + ' is a staging probe with no named skip')
            if p['skip'] and p['skip'] not in skips: errors.append('%s unknown skip %s' % (p['id'], p['skip']))
            p['owner'] = skips[p['skip']]['owner'] if p['skip'] else p.get('o', cfg['default_owner'])
            dd = re.sub(r'\(.*?\)', '', p['d'])
            for s in re.findall(r'\bD\d+\b', dd):
                if s not in sets: errors.append('%s unknown data set %s' % (p['id'], s))
            for s in re.findall(r'\b[a-z]+(?:-[a-z]+)+\b', dd):
                if s not in accs: errors.append('%s unknown account %s' % (p['id'], s))
            probes.append(p)
    ids = [p['id'] for p in probes]
    if len(ids) != len(set(ids)): errors.append('duplicate probe ids')

    # --- complements: cases of the same A-code on the same route classes (kw picks examples)
    for p in probes:
        allc = len(p['names']) == len(classes)
        pool = [c for c in cases if c['code'] == p['code'] and (not c['classes'] and allc or c['classes'] & set(p['names']))]
        p['epics'] = sorted({c['epic'] for c in pool})
        p['ncases'] = len(pool)
        kw = re.compile(p['kw'], re.I) if p.get('kw') else None
        hit = [c for c in pool if kw and kw.search(c['text'])] if kw else []
        if kw and not hit: weak.append('%s: keyword matched no case; examples are the first case per epic' % p['id'])
        src = hit or pool
        by = OrderedDict()
        for c in src: by.setdefault(c['epic'], []).append(c['id'])
        ex = []
        for r in range(3):
            for e, l in by.items():
                if r < len(l) and len(ex) < 3: ex.append(l[r])
        p['ex'] = ex
        for x in ex:
            if x not in caseids: errors.append('%s cites unknown case %s' % (p['id'], x))
        if not pool: weak.append('%s: no epic security case on these classes (probe stands alone)' % p['id'])

    # --- coverage rule
    cl_cov = OrderedDict()
    for n, v in classes.items():
        a1 = [p['id'] for p in probes if p['code'] == 'A01' and n in p['names']]
        a3 = [p['id'] for p in probes if p['code'] == 'A03' and n in p['names']]
        ai = [p['id'] for p in probes if p['code'] == 'A01' and n in p['idnames']]
        hasid = any(r[3] for r in v['routes'])
        if not a1: errors.append('class %s has no A01 probe' % n)
        if not a3: errors.append('class %s has no A03 probe' % n)
        if hasid and not ai: errors.append('class %s has identifier routes and no A01 identifier probe' % n)
        cl_cov[n] = (a1, a3, ai)

    # --- chat
    chat = []
    for i, p in enumerate(cfg['chat']['probes'], 1):
        q = dict(p); q['id'] = 'TC-WEB-CHT-%02d' % i
        chat.append(q)
    if cfg['chat']['skip'] not in skips: errors.append('chat skip unknown')
    if len({q['id'] for q in chat} | set(ids)) != len(chat) + len(ids): errors.append('chat id clash')

    # --- coverage cross-check
    cnt = defaultdict(lambda: defaultdict(int))
    for c in cases: cnt[c['epic']][c['code']] += 1
    for e in epics:
        for k in CODES:
            v = cov.get(e, {}).get(k)
            if v is None: errors.append('epic %s missing in the coverage table' % e)
            elif v.isdigit() and int(v) != cnt[e][k]: errors.append('coverage count differs %s %s: %s vs %d' % (e, k, v, cnt[e][k]))
    ncase = len(cases)

    # ================= Markdown
    L = []
    w = L.append
    nroutes = sum(len(v['routes']) for v in classes.values())
    npub = sum(1 for v in classes.values() for r in v['routes'] if r[2])
    w('# %s (v%s)' % (cfg['title'], cfg['version'])); w('')
    w(cfg['subtitle']); w('')
    w('Generated by `build_owasp_web.py` from the contract files, the epic security documents, the security coverage document, the test-data index and a configuration file. Do not edit by hand: change the source, then run again. This document holds plans, never results.'); w('')
    w('The OWASP codes (A01 to A10, 2021 list) are internal tags that trace each probe to the epic security cases it complements. This document is not an OWASP compliance claim, a certification or a penetration test (VAPT).'); w('')
    w('[TOC]'); w('')
    w('## 1. Scope, environment and rules'); w('')
    w('| Item | Value |'); w('|---|---|')
    w('| Probes | %d in %d A-codes, plus %d chat-boundary probes (section 6) |' % (len(probes), len(CODES), len(chat)))
    w('| Application | %d route classes, %d routes in %d contract files (%d public) |' % (len(classes), nroutes, len({v['door'] for v in classes.values()}), npub))
    w('| Epic security cases complemented | %d cases in %d epics (read from the epic security documents) |' % (ncase, len(epics)))
    w('| Probes that run in the test environment | %d |' % sum(1 for p in probes if not p['skip']))
    w('| Named skips (staging, pipeline or chat) | %d probes in %d skip names |' % (sum(1 for p in probes if p['skip']), len({p['skip'] for p in probes if p['skip']})))
    w(''); w('Rules applied:'); w('')
    w('1. The scope and the environment are named here. A probe runs only against the test or staging environment owned by the project. %s' % cfg['production_rule'])
    w('2. A finding is a defect: severity, evidence file and the control it breaks (section 3).')
    w('3. A tool warning that is not a real defect is logged as an accepted risk with a reason, not deleted (section 3).')
    w('4. The report lists, per A-code, the probes run, the findings and the skips with the owner (section 4).')
    w('5. A probe never changes data of a real person; test accounts and data sets are those of the test-data index. %s' % cfg['accounts_note'])
    w(''); w('### 1.1 Environments'); w('')
    w('| Key | Environment | What it is | Owner |'); w('|---|---|---|---|')
    for e in cfg['environments']: w('| %s | %s | %s | %s |' % (e['key'], e['name'], esc(e['what']), e['owner']))
    w('| production | Client production | Never probed. %s | Client owner (named in the written permission) |' % esc(cfg['production_rule']))
    w(''); w('### 1.2 Route classes and the coverage rule'); w('')
    w('A route class is the tag of the operations in the contract files. **Coverage rule:** every route class has at least one A01 probe and at least one A03 probe, and every class that has a route with an identifier in the path has an A01 probe that forges identifiers. The build stops when the rule fails; a new route is covered by its class, and a new class is covered by adding it to a probe.'); w('')
    w('| Route class | Contract | Routes | With identifier | Public | A01 probes | A03 probes |'); w('|---|---|---|---|---|---|---|')
    for n, v in classes.items():
        r = v['routes']
        w('| %s | %s | %d | %d | %d | %s | %s |' % (n, v['door'], len(r), sum(1 for x in r if x[3]), sum(1 for x in r if x[2]), ', '.join(i[-2:] for i in cl_cov[n][0]) and ', '.join(i.replace('TC-WEB-', '') for i in cl_cov[n][0]), ', '.join(i.replace('TC-WEB-', '') for i in cl_cov[n][1])))
    w(''); w('Result: %d of %d classes have an A01 probe and an A03 probe; the rule holds.' % (len(classes), len(classes)) if not errors else 'Result: the rule FAILS, see the check output.'); w('')
    w('### 1.3 Payload list used by the A03 probes'); w('')
    w('| Payload class | Sample |'); w('|---|---|')
    for p in cfg['payload_list']: w('| %s | `%s` |' % (p['name'], esc(p['sample']).replace('`', "'")))
    w('')
    w('### 1.4 Tools'); w('')
    tools = OrderedDict()
    for p in probes: tools.setdefault(p['t'], []).append(p['id'].replace('TC-WEB-', ''))
    w('| Tool | Probes |'); w('|---|---|')
    for t, l in tools.items(): w('| %s | %s |' % (esc(t), ', '.join(l)))
    w('')
    w('## 2. Probes by A-code'); w('')
    w('Columns: **Runs against** is read from the contract files and the screens of the epic sweeps; **Complements** names the epic security cases (S ids of the epic SECURITY documents) of the same A-code on the same route classes, with the number of epics and cases; the examples are chosen by keyword, not a full list (the full list is the A-code column of each epic document).'); w('')
    for code in CODES:
        ps = [p for p in probes if p['code'] == code]
        w('### %s %s' % (code, NAMES[code])); w('')
        w('%d probes. Epic security cases with this tag: %d.' % (len(ps), sum(1 for c in cases if c['code'] == code))); w('')
        w('| Id | Probe | Tool | Runs against | Expected result | Data and account | Where and owner | Complements |'); w('|---|---|---|---|---|---|---|---|')
        for p in ps:
            tgt = describe(p['c'], p['names'], classes) + (('. Screens: ' + p['s']) if p.get('s') else '')
            where = envname[p['e']] + ('. Named skip `%s`: %s. Owner: %s' % (p['skip'], skips[p['skip']]['needs'], p['owner']) if p['skip'] else '. Owner: ' + p['owner'])
            comp = ('%d epics, %d cases. E.g. %s' % (len(p['epics']), p['ncases'], ', '.join(p['ex']))) if p['ncases'] else 'none on these classes'
            w('| %s | %s | %s | %s | %s | %s | %s | %s |' % (p['id'], esc(p['w']), esc(p['t']), esc(tgt), esc(p['x']), esc(p['d']), esc(where), esc(comp)))
        w('')
    # section 3
    d = cfg['defect']
    w('## 3. Findings, defects and accepted risks'); w('')
    w('A finding enters the defect register (`%s`) the same day it is seen:' % d['register']); w('')
    w('1. Raise one defect per finding with: the probe id (TC-WEB-...), the severity, the evidence file (request and answer, screenshot or tool report, kept in the test-results folder of the run and attached to the defect), the control it breaks (the control id of the secure-coding baseline and the epic security case that should have caught it), the environment and the account used.')
    w('2. Severity: %s' % d['severity_note']); w('')
    w('| Severity | Meaning for a probe finding | Effect |'); w('|---|---|---|')
    for s in d['scale']: w('| %s | %s | %s |' % tuple(s))
    w('')
    w('3. A failed probe that an epic security case also covers is a second reason to look: the defect names both ids, and the epic case is checked for why it did not fail first.')
    w('4. **Accepted risk.** A tool warning that is not a real defect (a false positive, a dev-only package, a header that does not apply to a file answer) is not deleted: it is logged with the probe id, the tool rule or advisory id, the reason, the person who accepted it, the date and an end date for review. A warning with no reason is a defect. The log is kept beside the run report.')
    w('')
    w('| Accepted-risk field | Content |'); w('|---|---|')
    for f_, c_ in (('Probe id', 'TC-WEB-...'), ('Tool and rule or advisory id', 'for example a ZAP rule number or an advisory id'), ('Reason', 'why it is not a defect here'), ('Accepted by', 'name and role'), ('Date and review date', 'dd mmm yyyy; a review date is always set')): w('| %s | %s |' % (f_, c_))
    w('')
    # section 4
    w('## 4. Report template'); w('')
    w('%s Fill one block per run; the planned figures are the counts of this plan.' % cfg['report_note']); w('')
    w('Run id: ____  Date: ____  Environment: test / staging  Build: ____  Run by: ____'); w('')
    w('| A-code | Probes planned | Probes run | Passed | Findings (defect ids) | Accepted risks | Skips (name, owner) |'); w('|---|---|---|---|---|---|---|')
    for code in CODES:
        ps = [p for p in probes if p['code'] == code]
        sk = OrderedDict()
        for p in ps:
            if p['skip']: sk.setdefault(p['skip'], p['owner'])
        w('| %s %s | %d | ___ | ___ | ___ | ___ | %s |' % (code, NAMES[code], len(ps), '; '.join('%s (%s)' % (k, v) for k, v in sk.items()) or 'none planned'))
    w('')
    w('Sign-off line: probes run ___ of %d; S1 or S2 findings open ___ (release stops if more than 0); skips without an owner 0.' % len(probes)); w('')
    w('### 4.1 Named skips and owners'); w('')
    w('| Skip name | Needs | Owner | Probes |'); w('|---|---|---|---|')
    for k, v in skips.items():
        pl = [p['id'].replace('TC-WEB-', '') for p in probes if p['skip'] == k]
        if k == cfg['chat']['skip']: pl += [q['id'].replace('TC-WEB-', '') for q in chat]
        if pl: w('| `%s` | %s | %s | %s |' % (k, esc(v['needs']), v['owner'], ', '.join(pl)))
    w('')
    # section 5
    w('## 5. Coverage: A-code by epic'); w('')
    w('Each cell is **probes / epic cases**: the number of probes of this plan that run on the route classes of the epic, and the number of the epic security cases carrying the tag (from the security coverage document). `N/A` is a code the epic marks not applicable; `-` is a code the epic does not claim. A probe that complements no case of an epic is not counted there.'); w('')
    w('| Epic | ' + ' | '.join(CODES) + ' | Cases |'); w('|---|' + '---|' * 11)
    tot = {k: 0 for k in CODES}
    for e in epics:
        row = []
        for k in CODES:
            v = cov[e][k]
            if v.isdigit() and int(v) > 0:
                npb = sum(1 for p in probes if p['code'] == k and e in p['epics'])
                row.append('%d / %s' % (npb, v)); tot[k] += int(v)
            else: row.append(v)
        w('| %s | %s | %d |' % (e, ' | '.join(row), sum(cnt[e].values())))
    w('| Total | ' + ' | '.join('%d probes / %d' % (sum(1 for p in probes if p['code'] == k), tot[k]) for k in CODES) + ' | %d |' % ncase)
    w(''); w('Epics: ' + '; '.join('%s %s' % (e, n) for e, n in epics.items()) + '.'); w('')
    zero = [(e, k) for e in epics for k in CODES if cov[e][k].isdigit() and int(cov[e][k]) > 0 and not any(p['code'] == k and e in p['epics'] for p in probes)]
    w('Epic and A-code pairs with epic cases and no probe of this plan on the same route classes: %d%s.' % (len(zero), (' (' + ', '.join('%s %s' % x for x in zero) + ')') if zero else '')); w('')
    # section 6
    w('## 6. The chat code base'); w(''); w(cfg['chat']['intro']); w('')
    w('| Id | Probe | Tool | Expected result | Tag | Status | Owner |'); w('|---|---|---|---|---|---|---|')
    for q in chat:
        w('| %s | %s | %s | %s | %s | Interface only, stand-in | %s |' % (q['id'], esc(q['w']), esc(q['t']), esc(q['x']), q['tag'], cfg['chat']['owner']))
    w('')
    w('Prompt-injection and output checks (gap G9 of the security baseline) wait until the control exists and the chat code base is built; they are not claimed as covered.'); w('')
    # section 7
    w('## 7. Weak spots and decisions for the team'); w('')
    w('Weak spots found by the build:'); w('')
    nok = sorted({x.split(':')[0].replace('TC-WEB-', '') for x in weak if 'keyword' in x})
    alone = sorted({x.split(':')[0].replace('TC-WEB-', '') for x in weak if 'stands alone' in x})
    w('- Example case ids are chosen by keyword. %d probes had no keyword match and show the first case per epic: %s.' % (len(nok), ', '.join(nok) or 'none'))
    w('- %d probes complement no epic security case on the same route classes (they stand alone, mostly pipeline, network and outbound-address checks the epics do not write as route cases): %s.' % (len(alone), ', '.join(alone) or 'none'))
    w('- The staging probes (%d) and the pipeline probes cannot run until the staging environment and the pipeline settings exist; they are named skips, not passes.' % sum(1 for p in probes if p['skip']))
    w('- No dealer administrator or dealer staff account exists (open point 5 of the test-data index); A01 dealer-scope probes use a tenant administrator token.')
    w('- The probes are a plan: no tool has been run, and no figure of this document is a result.'); w('')
    w('| Id | Decision | Suggested answer |'); w('|---|---|---|')
    for x in cfg['decisions']: w('| %s | %s | %s |' % tuple(x))
    w('')
    open(a.out, 'w', encoding='utf-8', newline='\n').write('\n'.join(L))
    if a.render and a.html:
        subprocess.check_call([sys.executable, '-I', a.render, a.out, '--out', a.html, '--title', cfg['title'], '--subtitle', cfg['subtitle']])
    per = ', '.join('%s %d' % (c, sum(1 for p in probes if p['code'] == c)) for c in CODES)
    print('probes %d (%s); chat %d; classes %d routes %d; cases %d epics %d; weak %d' % (len(probes), per, len(chat), len(classes), nroutes, ncase, len(epics), len(weak)))
    for w_ in weak: print('WEAK', w_)
    for e in errors: print('ERROR', e)
    sys.exit(1 if errors else 0)


if __name__ == '__main__':
    main()
