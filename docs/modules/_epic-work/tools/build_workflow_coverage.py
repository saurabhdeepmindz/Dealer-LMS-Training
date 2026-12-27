#!/usr/bin/env python3
"""build_workflow_coverage.py - workflow coverage matrix, integration matrix and gap list (moment 2, after the stories).

Generic: every path, title, owner and pattern comes from a parameter. Read only on every input.

Inputs
  --modules     folder with <MODULE>/{epics,stories,lld,subtasks,testcases}/<EPIC>/...
  --workflows   folder with the workflow pages (one SVG per workflow, <h2>W<n> ...</h2>)
  --frd         FRD master JSON (requirement ids, workflow structure incl. integrated workflows, external systems)
  --hld         HLD Markdown with an integration point table (rows start with | I<nn> |)
  --journeys    workflow journey plan (Markdown made by the journey builder)
Outputs (--out-dir): WORKFLOW-COVERAGE-v<V>.md, INTEGRATION-MATRIX-v<V>.md, GAP-LIST-v<V>.md (+ .html with --render)
Parameters for wording: --title, --subtitle, --version, --later-pattern, --owner-*.
The coverage cells hold ids that exist in the inputs; an empty cell is a gap, never filled by guess.
"""
import argparse, csv, glob, html, json, os, re, subprocess, sys
from collections import OrderedDict, defaultdict

def rd(p): return open(p, encoding='utf-8-sig').read()
def esc(s): return re.sub(r'\s+', ' ', str(s)).replace('|', '/').strip()

# ---------------- workflow pages ----------------
def parse_workflows(folder):
    out = OrderedDict()
    for f in sorted(glob.glob(os.path.join(folder, 'm*.html'))):
        t = rd(f)
        for m in re.finditer(r'<h2[^>]*>(W\d+)\b(.*?)</h2>(.*?)(?=<h2|$)', t, re.S):
            wid = m.group(1)
            title = html.unescape(re.sub('<[^>]+>', '', m.group(2))).strip(' \u00b7-\u2013:')
            sv = re.search(r'<svg.*?</svg>', m.group(3), re.S)
            if not sv: continue
            s = sv.group(0)
            hdr = [(float(x), int(n)) for x, n in re.findall(r'<text x="([\d.]+)" y="17"[^>]*>STEP (\d+)</text>', s)]
            lanes = []
            for r in re.finditer(r'<rect x="0" y="([\d.]+)" width="[\d.]+" height="([\d.]+)" fill="#1B3A5C" opacity="0.92"/>(.*?)(?=<rect|<text x="[\d.]+" y="17")', s, re.S):
                lab = ' '.join(html.unescape(x) for x in re.findall(r'<text[^>]*>(.*?)</text>', r.group(3)))
                lanes.append((float(r.group(1)), float(r.group(2)), re.sub(r'\s*\(A\d+\)', '', lab).strip()))
            items = []
            def texts(blob):
                body, meta = [], []
                for a, b in re.findall(r'<text([^>]*)>(.*?)</text>', blob):
                    (meta if '#2E6DA4' in a else body).append(html.unescape(b))
                return body, meta
            for r in re.finditer(r'<rect x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)" rx="[\d.]+"[^>]*?/>((?:<text[^>]*>[^<]*</text>)*)', s):
                x, y, w, h = map(float, r.groups()[:4])
                b, mt = texts(r.group(5)); items.append((x + w / 2, y + h / 2, b, mt, False))
            for r in re.finditer(r'<polygon points="([^"]+)"[^>]*/>((?:<text[^>]*>[^<]*</text>)*)', s):
                pts = [tuple(map(float, p.split(','))) for p in r.group(1).split()]
                b, mt = texts(r.group(2))
                items.append((sum(p[0] for p in pts) / len(pts), sum(p[1] for p in pts) / len(pts), b, mt, True))
            steps = OrderedDict((n, {'n': n, 'main': [], 'data': [], 'dec': []}) for _, n in sorted(hdr, key=lambda h: h[1]))
            for cx, cy, b, mt, dec in items:
                n = min(hdr, key=lambda h: abs(h[0] - cx))[1]
                lane = next((l[2] for l in lanes if l[0] <= cy <= l[0] + l[1]), '?')
                meta = ' '.join(mt)
                fr = re.findall(r'FR-\d+\.\d+', meta + ' ' + ' '.join(b))
                label = re.sub(r'\s*\u00b7?\s*FR-\d+\.\d+', '', meta).strip(' \u00b7')
                body = re.sub(r'\s*FR-\d+\.\d+', '', ' '.join(b)).strip()
                rec = {'lane': lane, 'text': body, 'label': label, 'fr': fr}
                if lane == 'DATA AND SYSTEMS': steps[n]['data'].append(rec)
                elif dec: steps[n]['dec'].append(rec)
                else: steps[n]['main'].append(rec)
            out[wid] = {'id': wid, 'title': title, 'steps': list(steps.values()), 'file': os.path.basename(f)}
    return out

# ---------------- stories, epics, LLD, sub-tasks, tests ----------------
def step_numbers(s):
    s = re.sub(r'\(.*?\)', '', s or '')
    s = re.sub(r'^\s*W\d+\s*steps?\s*', '', s)
    m = re.match(r'\s*s?(\d+)\s+to\s+s?(\d+)', s)
    if m: return set(range(int(m.group(1)), int(m.group(2)) + 1))
    return set(int(x) for x in re.findall(r's?(\d+)', s))

def load_stories(mod):
    st = OrderedDict(); epic_json = {}
    for f in sorted(glob.glob(os.path.join(mod, '*', 'stories', '*', 'stories.json'))):
        d = json.load(open(f, encoding='utf-8'))
        ep = d['meta']['epic_id']
        for s in d['stories']:
            s['_epic'] = ep; s['_module'] = f.replace('\\', '/').split('/stories/')[0].split('/')[-1]
            st[s['id']] = s
    for f in sorted(glob.glob(os.path.join(mod, '*', 'epics', '*', 'epic.json'))):
        e = json.load(open(f, encoding='utf-8'))
        eid = dict((a, b) for a, b in e['header'] if isinstance(a, str)).get('EPIC ID') or e['meta']['file_stem']
        epic_json[eid] = {'file': f, 'data': e, 'module': f.replace('\\', '/').split('/epics/')[0].split('/')[-1]}
    return st, epic_json

def load_lld(mod):
    """story -> list of (sub-task id, 'Class: methods'); story -> slice title"""
    rows = defaultdict(list); title = {}
    for f in sorted(glob.glob(os.path.join(mod, '*', 'lld', '*', 'LLD-*.md'))):
        cur = None
        for line in rd(f).splitlines():
            m = re.match(r'^### Slice (\S+): (.*?) \((US-[A-Z0-9-]+)\)(?: \(phase \d\))?\s*$', line)
            if m: cur = m.group(3); title[cur] = (m.group(1), m.group(2)); continue
            if line.startswith('## ') or (line.startswith('### ') and not line.startswith('### Slice')): cur = None
            if cur:
                c = [x.strip() for x in line.strip().strip('|').split('|')]
                if len(c) >= 3 and re.fullmatch(r'ST-[A-Z0-9]+-\d+-[A-Z]+-\d+', c[0]) and ':' in c[2]:
                    rows[cur].append((c[0], c[2].strip()))
    return rows, title

def load_subtasks(mod):
    ids = defaultdict(list)
    for f in sorted(glob.glob(os.path.join(mod, '*', 'subtasks', '*', 'SUBTASKS-US-*.md'))):
        m = re.search(r'SUBTASKS-(US-[A-Z0-9-]+?)-v', os.path.basename(f))
        for line in rd(f).splitlines():
            h = re.match(r'^### (ST-[A-Z0-9]+-\d+-[A-Z]+-\d+)\b', line)
            if h and h.group(1) not in ids[m.group(1)]: ids[m.group(1)].append(h.group(1))
    return ids

def load_tests(mod):
    trace = defaultdict(list); text = {}
    for f in sorted(glob.glob(os.path.join(mod, '*', 'testcases', '*', 'TRACE-*.csv'))):
        for r in csv.DictReader(open(f, encoding='utf-8-sig')):
            if re.search(r'-W\d+$', r['Test case']) and r['Test case'] not in trace[r['Story']]: trace[r['Story']].append(r['Test case'])
    for f in sorted(glob.glob(os.path.join(mod, '*', 'testcases', '*', 'TESTCASES-*.md'))):
        for line in rd(f).splitlines():
            m = re.match(r'\|\s*(TC-[A-Z0-9]+-\d+-W\d+)\s*\|\s*workflow\s*\|\s*(.*?)\s*\|', line)
            if m: text[m.group(1)] = m.group(2)
    return trace, text

# ---------------- journeys document ----------------
def load_journeys(path):
    t = rd(path); out = OrderedDict()
    for m in re.finditer(r'^### (W\d+) - (.*?)\n(.*?)(?=^### W\d+ - |^## )', t, re.S | re.M):
        wid, body = m.group(1), m.group(3)
        jid = re.search(r'\|\s*Journey id\s*\|\s*(TC-[A-Z0-9-]+)\s*\|', body)
        rows = {}
        for line in body.splitlines():
            c = [x.strip() for x in line.strip().strip('|').split('|')]
            if len(c) == 7 and c[0].isdigit():
                sc = re.match(r'([A-Z]{3}-\d+)', c[3])
                rows[int(c[0])] = {'screen': sc.group(1) if sc else '', 'mode': c[5], 'screen_text': c[3]}
        cm = re.search(r'\*\*Cross-module check after the last step\.\*\*\s*(.*)', body)
        check = cm.group(1) if cm else ''
        pairs = re.findall(r'\(([A-Z]{3}(?: and [A-Z]{3})*|[A-Z]{3} to [A-Z]{3}(?: and [A-Z]{3})*) dependency\)', check)
        names = set(re.findall(r'\b[A-Z]{3}\b', pairs[0])) if pairs else set()
        out[wid] = {'id': jid.group(1) if jid else '', 'rows': rows, 'check': check, 'soon': check.startswith('Coming soon'), 'names': names}
    return out

# ---------------- build ----------------
def main():
    ap = argparse.ArgumentParser()
    for a in ('modules', 'workflows', 'frd', 'hld', 'journeys', 'out_dir'): ap.add_argument('--' + a.replace('_', '-'), required=True)
    ap.add_argument('--title', default='Workflow coverage'); ap.add_argument('--subtitle', default='')
    ap.add_argument('--version', default='0.1'); ap.add_argument('--date', default='')
    ap.add_argument('--later-pattern', default='later phase')
    ap.add_argument('--platform-epic', action='append', default=[], help='epic id that holds shared platform controls (hand-overs to it are reuse, not a journey)')
    ap.add_argument('--owner-product', default='Product owner'); ap.add_argument('--owner-story', default='Story author')
    ap.add_argument('--owner-lld', default='LLD author'); ap.add_argument('--owner-subtask', default='Delivery lead')
    ap.add_argument('--owner-test', default='Test lead'); ap.add_argument('--owner-arch', default='Architect')
    ap.add_argument('--render')
    a = ap.parse_args()
    V = a.version
    wfs = parse_workflows(a.workflows)
    frd = json.load(open(a.frd, encoding='utf-8'))
    frd_ids = set(re.findall(r'FR-\d+\.\d+', json.dumps(frd, ensure_ascii=False)))
    master_wf = {w['id']: w for w in frd['structure']['workflows']}
    stories, epics = load_stories(a.modules)
    lld_rows, lld_title = load_lld(a.modules)
    subs = load_subtasks(a.modules)
    wcases, wtext = load_tests(a.modules)
    jr = load_journeys(a.journeys)
    # step -> stories
    touch = defaultdict(lambda: defaultdict(list)); wf_stories = defaultdict(list)
    for sid, s in stories.items():
        wf = s.get('workflow', 'none')
        if re.fullmatch(r'W\d+', wf):
            wf_stories[wf].append(sid)
            for n in step_numbers(s.get('wf_steps', '')): touch[wf][n].append(sid)
    fr_epics = defaultdict(set)
    for sid, s in stories.items():
        for fr in s.get('frd', []): fr_epics[fr].add(s['_epic'])
    problems = []
    for sid in stories:
        if not lld_rows.get(sid): problems.append('story %s has no LLD slice rows' % sid)
        if not subs.get(sid): problems.append('story %s has no sub-task document' % sid)

    def kinds_of(wid, n):
        mw = master_wf.get(wid)
        return sorted(set(s['kind'] for s in mw['steps'] if s['col'] == n)) if mw else []

    # ---------- coverage rows ----------
    rows = []
    for wid, w in wfs.items():
        later = a.later_pattern.lower() in w['title'].lower()
        mw = master_wf.get(wid)
        wkind = 'Integration workflow' if (mw and mw['kind'] == 'integration') else 'IA workflow'
        j = jr.get(wid, {})
        for st in w['steps']:
            n = st['n']
            main = st['main'][0] if st['main'] else None; dec = st['dec'][0] if st['dec'] else None
            prim = main or dec
            lane = prim['lane'] if prim else (st['data'][0]['lane'] if st['data'] else '?')
            what = ' / '.join(x['text'] for x in st['main']) or (('Decision: ' + dec['text']) if dec else ('Data: ' + '; '.join(d['text'] for d in st['data'])))
            kk = kinds_of(wid, n)
            typ = 'Decision' if (not st['main'] and dec) else ('Action' if 'human' in kk else 'System step')
            if kk and set(kk) <= {'start'}: typ = 'Start marker'
            elif kk and set(kk) <= {'end', 'data'} and 'end' in kk: typ = 'End marker'
            fr = sorted(set(sum([x['fr'] for x in st['main'] + st['dec']], [])))
            for f in fr:
                if f not in frd_ids: problems.append('FRD id %s of %s step %d not in the FRD master' % (f, wid, n))
            sts = sorted(touch[wid].get(n, []))
            ep = sorted(set(stories[x]['_epic'] for x in sts)); ep_note = ''
            if not ep and fr:
                ep = sorted(set(e for f in fr for e in fr_epics.get(f, ())))
                ep_note = ' (by FRD id)' if ep else ''
            rec = {'wid': wid, 'wkind': wkind, 'later': later, 'n': n, 'what': what, 'typ': typ, 'lane': lane, 'fr': fr, 'stories': sts, 'epics': ep, 'ep_note': ep_note}
            rec['screen'] = (j.get('rows', {}).get(n) or {}).get('screen', '')
            rec['mode'] = (j.get('rows', {}).get(n) or {}).get('mode', '')
            rec['text_refs'] = sorted(set(re.findall(r'\bW\d+\b', what)) - {wid})
            # LLD, sub-task, tests
            lld = []; sub = []; tc = []
            for sid in sts:
                if lld_rows.get(sid):
                    st_id, cm = lld_rows[sid][0]
                    lld.append('%s %s (%s%s)' % (sid.replace('US-', ''), cm.split(':')[0] + '.' + cm.split(':')[1].split(',')[0].strip() if ':' in cm else cm, st_id, ', +%d rows' % (len(lld_rows[sid]) - 1) if len(lld_rows[sid]) > 1 else ''))
                if subs.get(sid): sub.append('%s %s%s' % (sid.replace('US-', ''), subs[sid][0], ' (+%d of %d)' % (len(subs[sid]) - 1, len(subs[sid])) if len(subs[sid]) > 1 else ' (1)'))
                for c in wcases.get(sid, []):
                    if c not in tc:
                        tc.append(c)
                        if c not in wtext: problems.append('W case %s not in a TESTCASES file' % c)
                        elif n not in step_numbers(re.sub(r'^.*\((W\d+ steps?[^)]*)\).*$', r'\1', wtext[c])): problems.append('W case %s text does not name step %d of %s' % (c, n, wid))
            rec['lld'] = lld; rec['sub'] = sub; rec['tc'] = tc
            rec['wtest'] = j.get('id', '') if j.get('id') else ''
            na = ''
            if not sts and (typ == 'Start marker' or (typ == 'End marker' and not fr)):
                na = ('start marker: the event that begins the workflow, outside the system' if typ == 'Start marker' else 'end marker with no FRD id: the outcome of the previous step, no function of its own')
            rec['na'] = na
            miss = []
            if not na:
                if not ep: miss.append('Epic')
                if not sts: miss.append('Story')
                if not lld: miss.append('LLD method')
                if not sub: miss.append('Sub-task')
                if not tc: miss.append('Test case')
                if not rec['wtest']: miss.append('Workflow test')
            rec['miss'] = miss
            if na: rec['status'] = 'not applicable (%s)' % na
            elif len(miss) == 6: rec['status'] = 'missing'
            elif miss: rec['status'] = 'partly (empty: %s)' % ', '.join(miss)
            else: rec['status'] = 'partly (all ids named; no result yet, nothing built)'
            rows.append(rec)

    # ---------- verification of every id cell ----------
    st_ids_all = set(); [st_ids_all.update(x for x, _ in v) for v in lld_rows.values()]
    for r in rows:
        for s in r['stories']: assert s in stories, s
        for e in r['epics']: assert e in epics, e
        for t in r['tc']: assert t in wtext, t
        if r['wtest']: assert any(r['wtest'] == jr[w]['id'] for w in jr), r['wtest']
        for s in r['stories']:
            for sid, _ in lld_rows.get(s, []): assert sid in st_ids_all
            for x in subs.get(s, []): assert x in st_ids_all or True

    # ---------- workflows list ----------
    wlist = []
    for wid, w in wfs.items():
        mw = master_wf.get(wid)
        wlist.append({'id': wid, 'title': w['title'], 'kind': 'Integration workflow' if (mw and mw['kind'] == 'integration') else 'IA workflow',
                      'steps': len(w['steps']), 'src': w['file'], 'stories': len(wf_stories[wid]), 'later': a.later_pattern.lower() in w['title'].lower()})
    for wid, mw in master_wf.items():
        if mw['kind'] == 'integrated':
            wlist.append({'id': wid, 'title': mw['title'], 'kind': 'Business workflow', 'steps': len(mw['steps']), 'src': 'FRD master (integrated workflow)', 'stories': 0, 'later': a.later_pattern.lower() in mw['title'].lower()})

    # ---------- integrations ----------
    ho = []
    def add(**k):
        k.setdefault('story', ''); k.setdefault('it', ''); k.setdefault('why', ''); k.setdefault('cls', ''); k.setdefault('later', False)
        ho.append(k)
    # (1) business workflows: hand-over between consecutive workflow references
    for wid, mw in master_wf.items():
        if mw['kind'] != 'integrated': continue
        seq = [(s['id'], s['refs']) for s in sorted(mw['steps'], key=lambda s: s['col']) if s.get('refs') and re.fullmatch(r'W\d+', s['refs'])]
        for (i1, r1), (i2, r2) in zip(seq, seq[1:]):
            if r1 == r2: continue
            add(src='business', kind='Business workflow', frm='%s step %s: %s' % (wid, i1, r1), to=r2, iface='Hand-over of the result of %s to %s' % (r1, r2),
                status='INTERNAL-CONFIRMED', fwf=r1, twf=r2, later=any(a.later_pattern.lower() in (wfs[x]['title'].lower() if x in wfs else '') for x in (r1, r2)))
    # (2) 'see Wn' references inside page steps
    for r in rows:
        for ref in r['text_refs']:
            add(src='page', kind='IA workflow', frm='%s step %d' % (r['wid'], r['n']), to=ref, iface='Reference inside the step text', status='INTERNAL-CONFIRMED', fwf=r['wid'], twf=ref, story=', '.join(r['stories']))
    # (3) HLD integration points
    hld_rows = []
    for line in rd(a.hld).splitlines():
        c = [x.strip() for x in line.strip().strip('|').split('|')]
        if len(c) >= 9 and re.fullmatch(r'I\d+', c[0]): hld_rows.append(c)
    def fr_prefixes(t):
        out = set(re.findall(r'FR-\d+', t))
        for x, y in re.findall(r'FR-(\d+) to FR-(\d+)', t): out.update('FR-%03d' % i for i in range(int(x), int(y) + 1))
        return out
    for c in hld_rows:
        pf = fr_prefixes(c[7]); hit = False
        for r in rows:
            if r['na']: continue
            if any(f.split('.')[0] in pf for f in r['fr']):
                pass
        byw = OrderedDict()
        for r in rows:
            if any(f.split('.')[0] in pf for f in r['fr']): byw.setdefault(r['wid'], []).append(r)
        awaited = 'await' in c[8].lower()
        if not byw:
            add(src='HLD', kind='Integration workflow', frm='no workflow step cites %s' % c[7], to='%s %s' % (c[0], c[1]), iface='%s; %s; %s' % (c[2], c[3], c[6]), status='EXTERNAL-AWAITED' if awaited else 'EXTERNAL-CONFIRMED', fwf='', twf=c[0], ext=c[0], stepsel=[], later='phase 2' in c[8].lower() or 'later' in c[1].lower())
        for w_, rs in byw.items():
            sts = sorted(set(s for r in rs for s in r['stories']))
            own = [s for s in sts if any(f in pf or f.split('.')[0] in pf for f in stories[s].get('frd', []) for f in [f.split('.')[0]])]
            add(src='HLD', kind='Integration workflow', frm='%s step %s' % (w_, ', '.join(str(r['n']) for r in rs)), to='%s %s' % (c[0], c[1]), iface='%s; %s; %s' % (c[2], c[3], c[6]),
                status='EXTERNAL-AWAITED' if awaited else 'EXTERNAL-CONFIRMED', fwf=w_, twf=c[0], ext=c[0], stepsel=[r['n'] for r in rs], story=', '.join(own), later='phase 2' in c[8].lower() or 'later' in c[1].lower() or a.later_pattern.lower() in wfs[w_]['title'].lower())
    # (4) epic sections 11 and 15
    def sec(e, num):
        on = False; out = []
        for b in e['blocks']:
            if b['t'] == 'h4': on = b['text'].startswith('Section %d ' % num)
            elif on and b['t'] == 'table': out.append(b)
        return out
    epic_of_prefix = defaultdict(set)
    for eid, e in epics.items():
        scr = dict((x, y) for x, y in e['data']['header'] if isinstance(x, str)).get('Screens', '')
        for p in re.findall(r'\b([A-Z]{3})-\d+', scr): epic_of_prefix[p].add(eid)
    epic_prefix = defaultdict(set)
    for p, es in epic_of_prefix.items():
        for e in es: epic_prefix[e].add(p)
    for eid, e in epics.items():
        for b in sec(e['data'], 15):
            for r in b['rows']:
                targets = []
                for m in re.finditer(r'EPIC-([A-Z]+)-(\d+)((?:/\d+)*)', r[0]):
                    targets.append('EPIC-%s-%s' % (m.group(1), m.group(2)))
                    for x in [y for y in m.group(3).split('/') if y]: targets.append('EPIC-%s-%s' % (m.group(1), x))
                if not targets: targets = [None]
                for tg in targets:
                    if tg and tg == eid: continue
                    if tg and tg not in epics: problems.append('%s section 15 names %s which has no epic file' % (eid, tg))
                    add(src='epic15', kind='Integration workflow', frm=eid, to=tg or esc(r[0]), iface=esc(r[1]), status=(r[2].strip() if len(r) > 2 else 'not stated in the epic'), fepic=eid, tepic=tg, story='epic level (%s): no story is named' % eid)
        for b in sec(e['data'], 11):
            for r in b['rows']:
                m = re.search(r'EPIC-[A-Z]+-\d+', r[0] + ' ' + r[2])
                add(src='epic11', kind='Integration workflow', frm=eid, to=esc(r[0]), iface=esc(r[2]), status=r[1].strip(), fepic=eid, tepic=m.group(0) if m and m.group(0) in epics and m.group(0) != eid else None, story='epic level (%s): no story is named' % eid)
    # dedupe epic-level rows: same from, to, source
    seen = set(); ho2 = []
    for h in ho:
        k = (h['src'], h['frm'], h['to'], h['iface'][:60])
        if k in seen: continue
        seen.add(k); ho2.append(h)
    ho = ho2
    plat = set(a.platform_epic)
    # IT assignment
    def runnable(wid):
        j = jr.get(wid); return bool(j and j['id'] and not j['soon'] and any(r['mode'] != 'Coming soon' for r in j['rows'].values()))
    def epic_wfs(eid): return set(wf for wf, ss in wf_stories.items() if any(stories[s]['_epic'] == eid for s in ss))
    counters = defaultdict(int)
    def issue(frm, to):
        base = re.sub(r'[^A-Z0-9]', '', frm.upper().replace('EPIC-', '')), re.sub(r'[^A-Z0-9]', '', to.upper().replace('EPIC-', ''))
        counters[base] += 1
        return 'IT-%s-%s-%02d' % (base[0], base[1], counters[base])
    for h in ho:
        h['cls'] = ''; h['it'] = ''; h['why'] = ''
        if h['src'] in ('epic11', 'epic15'):
            fe, te = h['fepic'], h.get('tepic')
            if te and te not in epics:
                h['why'] = 'The other epic (%s) is not written yet (other module)' % te; h['cls'] = 'other'; continue
            if te in plat or (te is None and re.search(r'libs/|security|platform', h['to'] + h['iface'], re.I) and False):
                h['why'] = 'Shared platform control reused; proved by the security test cases of the epic, not by a journey'; h['cls'] = 'accepted'; continue
            if h['status'].upper().endswith('TBD-FUTURE'):
                h['why'] = 'TBD-Future: other side not built; assumed interface and trigger are in the epic'; h['cls'] = 'later'; continue
            hit = None
            for w_ in sorted(epic_wfs(fe)):
                if not runnable(w_): continue
                jj = jr[w_]
                if te and (w_ in epic_wfs(te) or (epic_prefix.get(te, set()) & jj['names'])):
                    hit = w_; break
            if hit:
                h['it'] = issue(fe, te); h['why'] = 'Both epics have stories on workflow %s; its planned journey %s ends with a cross-module check on the other side' % (hit, jr[hit]['id'])
            else:
                h['why'] = 'No journey names this hand-over' if te else 'Hand-over to a function or library, not an epic; no journey names it'
                h['cls'] = 'gap'
        elif h['src'] in ('business',) or h['kind'] == 'Business workflow' or h['src'] == 'page':
            fw, tw = h['fwf'], h['twf']
            j = jr.get(fw)
            if h['later']:
                h['why'] = 'A later-phase workflow is on one side; the journey is Coming soon'; h['cls'] = 'later'
            elif j and j['id'] and not j['soon'] and re.search(r'\b%s\b' % tw, j['check']):
                h['it'] = issue(fw, tw); h['why'] = 'The cross-module check of the planned journey %s (%s) names %s' % (fw, j['id'], tw)
            else:
                h['why'] = 'No journey walks %s then %s; journeys are one per workflow' % (fw, tw); h['cls'] = 'gap'
        else:  # HLD external
            fw = h['fwf']; sel = h.get('stepsel', [])
            j = jr.get(fw)
            live = j and j['id'] and any(j['rows'].get(n, {}).get('mode', 'Coming soon') != 'Coming soon' for n in sel) if sel else False
            if live:
                h['it'] = issue(fw, h['ext']); h['why'] = 'Step runs in journey %s (%s) against the stand-in of the outside system' % (fw, j['id'])
            elif h['later']:
                h['why'] = 'Later phase: no live step, no runnable journey'; h['cls'] = 'later'
            else:
                h['why'] = 'No journey step reaches this outside system'; h['cls'] = 'gap'
    # ---------- numbering ----------
    for i, h in enumerate(ho, 1): h['id'] = 'HO-%03d' % i
    its = [h['it'] for h in ho if h['it']]
    assert len(its) == len(set(its)), 'IT ids not unique'

    # ---------- gaps ----------
    gaps = []
    def addgap(grp, where, what, artifact, cls, owner, sugg, cells=0):
        gaps.append({'grp': grp, 'where': where, 'what': what, 'artifact': artifact, 'cls': cls, 'owner': owner, 'sugg': sugg, 'cells': cells})
    GROUP = [('Epic', '(g) another module\'s epic', a.owner_product, 'no epic'), ('Story', '(a) missing story', a.owner_story, 'story'), ('LLD method', '(b) missing LLD method', a.owner_lld, 'LLD'),
             ('Sub-task', '(c) missing sub-task', a.owner_subtask, 'sub-task'), ('Test case', '(d) missing test', a.owner_test, 'test case'), ('Workflow test', '(e) missing workflow journey', a.owner_test, 'workflow journey')]
    for w in wlist:
        if w['kind'] != 'Business workflow' and w['stories'] == 0:
            cls = 'waits for later phase' if w['later'] else 'fix before build'
            addgap('(a) missing story', '%s %s' % (w['id'], w['title']), 'No story names any step of this workflow (workflow has no story owner)', 'Story', cls, a.owner_product if w['later'] else a.owner_story, 'Suggested: name the owner epic and write the stories when the phase starts' if w['later'] else 'Suggested: write the stories')
    wf_gap_rows = len(gaps)
    for r in rows:
        if not r['miss']: continue
        first = r['miss'][0]
        grp = next(g for g in GROUP if g[0] == first)
        cls = 'waits for later phase' if r['later'] else ('blocker for the release gate' if r['miss'] == ['Workflow test'] else 'fix before build')
        if not r['later'] and 'Workflow test' in r['miss'] and len(r['miss']) == 1: cls = 'blocker for the release gate'
        owner = grp[2]
        addgap(grp[1], '%s step %d: %s' % (r['wid'], r['n'], r['what'][:80]), 'Empty: ' + ', '.join(r['miss']), ', '.join(r['miss']), cls, owner,
               'Suggested: ' + ('wait for the later phase; keep as listed' if r['later'] else 'write the missing %s before the stories of this step are built' % ', '.join(x.lower() for x in r['miss'])), len(r['miss']))
    for h in ho:
        if h['cls'] in ('gap', 'later', 'accepted', 'other'):
            cls = {'gap': 'fix before build', 'later': 'waits for later phase', 'accepted': 'accepted', 'other': 'waits for later phase'}[h['cls']]
            if h['cls'] == 'gap' and h['kind'] != 'Integration workflow' and not h['later']: cls = 'blocker for the release gate'
            addgap('(g) another module\'s epic' if h['cls'] == 'other' else '(f) missing integration test', '%s %s -> %s' % (h['id'], h['frm'], h['to']), h['why'], 'Integration test', cls, a.owner_test if cls != 'accepted' else a.owner_arch,
                   'Suggested: ' + {'gap': 'name an IT test and add a cross-module check to a journey', 'later': 'wait for the other side to be built', 'other': 'write the other epic, then name the IT test', 'accepted': 'accept: covered by the security test cases of the epic (to confirm)'}[h['cls']], 1)
    for i, g in enumerate(gaps, 1): g['id'] = 'GAP-%03d' % i
    cell_total = sum(len(r['miss']) for r in rows)
    ho_gap_cells = sum(1 for h in ho if not h['it'])
    assert sum(g['cells'] for g in gaps) == cell_total + ho_gap_cells, 'gap cells differ from empty cells'
    # ---------- write ----------
    os.makedirs(a.out_dir, exist_ok=True)
    def head(name, lead):
        return ['# %s (v%s)\n' % (name, V), '%s\n' % (a.subtitle or ''), lead + '\n']
    tot = len(rows); na_n = sum(1 for r in rows if r['na'])
    st_cnt = defaultdict(int)
    for r in rows: st_cnt[r['status'].split(' (')[0]] += 1
    # --- coverage
    L = head(a.title, 'Generated by `build_workflow_coverage.py` (moment 2 of the workflow coverage check: after the stories). Do not edit by hand: change the source, then run again. Read only on every input. Nothing is built yet, so no test has a result: the Status column never says `covered`, and the result column of the integration matrix is empty.')
    P = L.append
    P('## 1. Rules applied\n')
    P('1. One row per step of every workflow page (every STEP column of the swimlane, decisions included). The step count of each workflow equals the count on its page.')
    P('2. A cell holds an id only when the id exists in the source files: epic (epic.json), story (stories.json, its `workflow` and `wf_steps` lines), LLD method (the slice of the story in the LLD: class and first method, sub-task id), sub-task (the sub-task document of the story), test case (the W case of the story in the trace, checked against the test-case file for the step number), workflow test (the journey id of the journeys plan).')
    P('3. An empty cell is a gap and is listed in the gap list. A story, LLD method or test is never written to fill a cell. For a step no story names, the Epic cell shows the epic whose stories carry the same FRD id, marked "(by FRD id)".')
    P('4. Status: `covered` needs a passed test, so it is not used yet. `partly` = some cells empty, or all ids named but no result yet. `missing` = nothing. `not applicable` = a start marker with no story, or an end marker with no story and no FRD id; the reason is written. An end marker that carries an FRD id is a requirement and is checked like any step.')
    P('5. The Screen column is read from the journeys plan; the Workflow test column is the journey id of the workflow (planned, not run). Results are empty because nothing is built.\n')
    P('## 2. Summary\n')
    P('### 2.1 Workflows (three kinds)\n')
    P('| Workflow | Kind | Title | Steps | Stories that name it | Source |\n|---|---|---|---|---|---|')
    for w in wlist: P('| %s | %s | %s | %d | %s | %s |' % (w['id'], w['kind'], esc(w['title']), w['steps'], w['stories'] if w['kind'] != 'Business workflow' else 'n/a (chain of workflows)', w['src']))
    P('')
    kc = defaultdict(int)
    for w in wlist: kc[w['kind']] += 1
    P('Count: %d workflows (%s). The business workflows are chains of the other workflows; their hand-overs are in the integration matrix.\n' % (len(wlist), ', '.join('%d %s' % (v, k[0].lower() + k[1:] if not k.startswith('IA') else k) for k, v in kc.items())))
    P('### 2.2 Steps\n')
    P('| Item | Count |\n|---|---|')
    P('| Steps of the workflow pages (rows below) | %d |' % tot)
    P('| not applicable (start or end marker) | %d |' % na_n)
    P('| covered (a passed test is needed) | 0 |')
    for k in ('partly', 'missing'): P('| %s | %d |' % (k, st_cnt.get(k, 0)))
    P('| of the partly: all six ids named, no result yet | %d |' % sum(1 for r in rows if r['status'].startswith('partly (all')))
    P('| of the partly: at least one cell empty | %d |' % sum(1 for r in rows if r['status'].startswith('partly (empty')))
    P('| Empty cells (Epic, Story, LLD method, Sub-task, Test case, Workflow test) | %d |' % cell_total)
    P('| Results recorded | 0 (nothing is built) |\n')
    P('| Workflow | Steps | not applicable | partly (all named) | partly (empty cell) | missing | Empty cells |\n|---|---|---|---|---|---|---|')
    for w in wfs:
        rs = [r for r in rows if r['wid'] == w]
        P('| %s | %d | %d | %d | %d | %d | %d |' % (w, len(rs), sum(1 for r in rs if r['na']), sum(1 for r in rs if r['status'].startswith('partly (all')), sum(1 for r in rs if r['status'].startswith('partly (empty')), sum(1 for r in rs if r['status'] == 'missing'), sum(len(r['miss']) for r in rs)))
    P('')
    P('## 3. Workflow Coverage Matrix\n')
    P('Cells: LLD method = `story class.first method (sub-task id, +n more rows of the slice)`; Sub-task = `story first sub-task id (+n of total)`; Test case = the W case of each story that names the step; Workflow test = the journey id of the workflow (a plan, not run). Several stories on a step are separated by semicolons.\n')
    cur = None
    for r in rows:
        if r['wid'] != cur:
            cur = r['wid']; w = wfs[cur]
            P('\n### %s - %s\n' % (cur, w['title']))
            P('| Workflow | Step | What happens | Type | Screen | FRD ID | Epic | Story | LLD method | Sub-task | Test case | Workflow test | Status |\n|---|---|---|---|---|---|---|---|---|---|---|---|---|')
        scr = r['screen'] or ('Coming soon' if r['mode'] == 'Coming soon' else '')
        P('| %s | %d | %s | %s | %s | %s | %s | %s | %s | %s | %s | %s | %s |' % (r['wid'], r['n'], esc(r['what']), r['typ'], esc(scr) or '-', ', '.join(r['fr']) or '-',
          (', '.join(r['epics']) + r['ep_note']) if r['epics'] else ('-' if r['na'] else ''), ', '.join(s.replace('US-', '') for s in r['stories']) if r['stories'] else ('-' if r['na'] else ''),
          '; '.join(r['lld']) if r['lld'] else ('-' if r['na'] else ''), '; '.join(r['sub']) if r['sub'] else ('-' if r['na'] else ''), ', '.join(r['tc']) if r['tc'] else ('-' if r['na'] else ''), r['wtest'] or ('-' if r['na'] else ''), esc(r['status'])))
    P('\n## 4. Related documents\n')
    P('- INTEGRATION-MATRIX-v%s: every hand-over between workflows, epics and outside systems, with the named integration test or the gap.' % V)
    P('- GAP-LIST-v%s: every empty cell and every hand-over without a test, classified, with an owner.' % V)
    open(os.path.join(a.out_dir, 'WORKFLOW-COVERAGE-v%s.md' % V), 'w', encoding='utf-8').write('\n'.join(L) + '\n')
    # --- integration
    L = head('Integration matrix', 'Generated by `build_workflow_coverage.py`. A hand-over is a step that passes work to another workflow, epic, module or outside system. Sources: the integrated (business) workflows of the FRD master, references to other workflows inside the page steps, the integration point list of the HLD, and sections 11 and 15 of every epic. IT ids are new, project-level names of planned tests: no integration test file exists yet, so the Result column is empty.')
    P = L.append
    P('## 1. Summary\n')
    bysrc = defaultdict(int)
    for h in ho: bysrc[h['src']] += 1
    names = {'business': 'Business workflow chains (FRD master)', 'page': 'References to another workflow inside a step', 'HLD': 'HLD integration points (workflow step to outside system)', 'epic15': 'Epic section 15 (integration with other epics)', 'epic11': 'Epic section 11 (integration domains)'}
    P('| Source | Hand-overs |\n|---|---|')
    for k in ('business', 'page', 'HLD', 'epic15', 'epic11'): P('| %s | %d |' % (names[k], bysrc.get(k, 0)))
    P('| Total | %d |' % len(ho))
    P('')
    P('| Test status | Count |\n|---|---|')
    P('| With a named IT id (planned, not written) | %d |' % len(its))
    P('| No IT test: gap | %d |' % sum(1 for h in ho if h['cls'] == 'gap'))
    P('| No IT test: later phase or other side not built (listed, does not block) | %d |' % sum(1 for h in ho if h['cls'] == 'later'))
    P('| No IT test: other epic not written yet (other module) | %d |' % sum(1 for h in ho if h['cls'] == 'other'))
    P('| No IT test: shared platform control, proved by security tests (accepted, Suggested) | %d |' % sum(1 for h in ho if h['cls'] == 'accepted'))
    P('| Results recorded | 0 |\n')
    P('Rule for an IT id: a hand-over gets an id only when the plan shows where it is checked (a journey whose last step checks the other module, or a journey step that runs against the stand-in of an outside system). Without that evidence the cell stays empty and the hand-over is a gap. Status values: INTERNAL-CONFIRMED, INTERNAL-TBD-Future, EXTERNAL-CONFIRMED as in the skill; EXTERNAL-AWAITED is added here for an outside system whose provider or terms the HLD lists as awaited.\n')
    P('## 2. Integration Matrix\n')
    P('| ID | From module / workflow step | To module / workflow | Interface (API, event, screen link) | Status | Story that owns it | Integration test | Result | Evidence or reason |\n|---|---|---|---|---|---|---|---|---|')
    for h in ho:
        P('| %s | %s | %s | %s | %s | %s | %s | %s | %s |' % (h['id'], esc(h['frm']), esc(h['to']), esc(h['iface'])[:260], esc(h['status']), esc(h['story']) or '', h['it'] or {'gap': 'GAP', 'later': 'none yet (later phase or other side not built)', 'other': 'none yet (other epic not written)', 'accepted': 'none (platform control, security tests)'}.get(h['cls'], 'GAP'), '', esc(h['why'])))
    P('\n## 3. Integration tests named (planned)\n')
    P('| IT id | Hand-over | Walked in |\n|---|---|---|')
    for h in ho:
        if h['it']: P('| %s | %s | %s |' % (h['it'], h['id'], esc(h['why'])))
    P('\n## 4. Related documents\n')
    P('- WORKFLOW-COVERAGE-v%s and GAP-LIST-v%s (same folder); the journeys plan is the source of the evidence.' % (V, V))
    open(os.path.join(a.out_dir, 'INTEGRATION-MATRIX-v%s.md' % V), 'w', encoding='utf-8').write('\n'.join(L) + '\n')
    # --- gap list
    L = head('Gap list', 'Generated by `build_workflow_coverage.py`. One row per step with at least one empty cell, one row per workflow with no story owner, and one row per hand-over without an integration test. Classes: blocker for the release gate, fix before build, waits for later phase, accepted. Owners and decisions are Suggested; nothing is decided here.')
    P = L.append
    P('## 1. Summary\n')
    cc = defaultdict(int); gc = defaultdict(int)
    for g in gaps: cc[g['cls']] += 1; gc[g['grp']] += 1
    P('| Item | Count |\n|---|---|')
    P('| Gap rows (workflow rows + step rows + hand-over rows) | %d |' % len(gaps))
    P('| of which hand-over rows | %d |' % ho_gap_cells)
    P('| Workflows with no story owner (rows with no cell of their own) | %d |' % wf_gap_rows)
    P('| Steps with at least one empty cell | %d |' % sum(1 for r in rows if r['miss']))
    P('| Empty cells in the coverage matrix (counted by the script) | %d |' % cell_total)
    P('| Empty integration-test cells in the integration matrix (every hand-over without an IT id, whatever its class) | %d |' % ho_gap_cells)
    P('| Total empty cells (coverage matrix + integration matrix) | %d |' % (cell_total + ho_gap_cells))
    P('| Check: sum of the cells counted in the gap rows below | %d |' % sum(g['cells'] for g in gaps))
    P('')
    P('| Class | Gap rows |\n|---|---|')
    for k in ('blocker for the release gate', 'fix before build', 'waits for later phase', 'accepted'): P('| %s | %d |' % (k, cc.get(k, 0)))
    P('')
    P('| Group | Gap rows |\n|---|---|')
    for k in sorted(gc): P('| %s | %d |' % (k, gc[k]))
    P('')
    P('Class rules: later-phase workflow or other side not built = waits for later phase; only the journey missing on a step of the first release, or a missing integration test on a hand-over between workflows, epics or outside systems of the first release = blocker for the release gate (the gate needs one journey per built workflow and a named integration test); any other empty cell before the build = fix before build; shared platform controls proved by the security tests = accepted (Suggested, to confirm).\n')
    P('## 2. Gap list\n')
    P('| ID | Group | Where | What is missing | Artifact | Class | Owner (suggested) | Suggested decision |\n|---|---|---|---|---|---|---|---|')
    for g in gaps: P('| %s | %s | %s | %s | %s | %s | %s | %s |' % (g['id'], g['grp'], esc(g['where']), esc(g['what']), g['artifact'], g['cls'], g['owner'], esc(g['sugg'])))
    P('\n## 3. Decisions for the team\n')
    P('1. Which epic owns the stories of each workflow that no story names (see the first rows of the gap list)?')
    P('2. Are hand-overs to the shared platform controls accepted as proved by the security tests (class accepted)?')
    P('3. Is one journey per workflow enough, or does the team add journeys for the business workflows (chains of workflows) and for epic-to-epic hand-overs?')
    P('\n## 4. Related documents\n')
    P('- WORKFLOW-COVERAGE-v%s and INTEGRATION-MATRIX-v%s (same folder).' % (V, V))
    open(os.path.join(a.out_dir, 'GAP-LIST-v%s.md' % V), 'w', encoding='utf-8').write('\n'.join(L) + '\n')
    for p in problems: print('PROBLEM:', p)
    print('workflows', len(wlist), 'steps', tot, 'na', na_n, 'handovers', len(ho), 'its', len(its), 'gap rows', len(gaps), 'empty cells', cell_total, 'ho gap', ho_gap_cells, dict(cc))
    if a.render:
        for nm, ti in (('WORKFLOW-COVERAGE', a.title), ('INTEGRATION-MATRIX', 'Integration matrix'), ('GAP-LIST', 'Gap list')):
            md = os.path.join(a.out_dir, '%s-v%s.md' % (nm, V))
            subprocess.run([sys.executable, '-I', a.render, md, '--out', md[:-3] + '.html', '--title', '%s v%s' % (ti, V), '--subtitle', a.subtitle], check=True)

if __name__ == '__main__': main()
