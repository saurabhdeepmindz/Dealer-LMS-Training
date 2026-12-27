#!/usr/bin/env python3
"""build_journeys.py - project-level workflow journey document (test cases, kind W).

One journey per workflow of the workflow pages. Journey id = the W case id of the owner story (the story that holds the
lowest step of the workflow, lowest story number on a tie), read from the trace files; ids are never invented. Stories whose
workflow is 'none' keep their single W case in a second table.

Parameters (all paths; no project text is inside this script, project facts are in the --config JSON):
  --modules   folder with <MODULE>/stories/<epic>/stories.json, <MODULE>/testcases/<EPIC>/TRACE-*.csv and TESTCASES-*.md
  --workflows folder with the workflow pages (one SVG per workflow, <h2>W<n> ...</h2>)
  --handover  hf-handover.json (screens, information-architecture labels, roles per screen)
  --hf        folder of the high-fidelity pages (body attributes data-sid, data-wf, data-states)
  --index     test-data index (Markdown: data-set table, accounts table, Build/Reset rows)
  --config    JSON with titles, lane-to-account map, stand-ins, data sets and cross-module checks per workflow
  --out       Markdown output (the HTML is made by --render)
  --render    render_md.py (optional)
Deterministic; read only on every input.
"""
import argparse, csv, glob, html, json, os, re, subprocess, sys
from collections import OrderedDict, defaultdict

def rd(p): return open(p, encoding='utf-8-sig').read()
def esc(s): return str(s).replace('|', '/').replace('\n', ' ')

# ---------- workflow pages ----------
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
            out[wid] = {'id': wid, 'title': title, 'steps': list(steps.values())}
    return out

# ---------- stories / trace ----------
def parse_step_numbers(s):
    s = re.sub(r'\(.*?\)', '', s or '')
    s = re.sub(r'^\s*W\d+\s*steps?\s*', '', s)
    nums = set()
    m = re.match(r'\s*s?(\d+)\s+to\s+s?(\d+)', s)
    if m: return set(range(int(m.group(1)), int(m.group(2)) + 1))
    for x in re.findall(r's?(\d+)', s): nums.add(int(x))
    return nums

def load_stories(modules):
    st = OrderedDict(); epic_of = {}
    for f in sorted(glob.glob(os.path.join(modules, '*', 'stories', '*', 'stories.json'))):
        d = json.load(open(f, encoding='utf-8'))
        ep = d['meta']['epic_id']
        for s in d['stories']:
            st[s['id']] = s; epic_of[s['id']] = ep
    return st, epic_of

def load_trace(modules):
    cases = defaultdict(list)          # story -> [W case ids]
    for f in sorted(glob.glob(os.path.join(modules, '*', 'testcases', '*', 'TRACE-*.csv'))):
        for r in csv.DictReader(open(f, encoding='utf-8-sig')):
            c = r['Test case']
            if re.search(r'-W\d+$', c) and c not in cases[r['Story']]: cases[r['Story']].append(c)
    text = {}
    for f in sorted(glob.glob(os.path.join(modules, '*', 'testcases', '*', 'TESTCASES-*.md'))):
        for line in rd(f).splitlines():
            m = re.match(r'\|\s*(TC-[A-Z0-9]+-\d+-W\d+)\s*\|\s*workflow\s*\|\s*(.*?)\s*\|\s*(\w+)\s*\|', line)
            if m: text[m.group(1)] = m.group(2)
    return cases, text

# ---------- high-fidelity pages ----------
def load_hf(folder, handover):
    pages = {}
    for f in sorted(glob.glob(os.path.join(folder, '**', '*.html'), recursive=True)):
        t = open(f, encoding='utf-8', errors='ignore').read(6000)
        m = re.search(r'data-sid="([^"]+)"[^>]*data-states="([^"]*)"', t)
        if not m: continue
        wf = re.search(r'data-wf="wf-(\d+)', t)
        states = []
        for part in m.group(2).split('|'):
            p = part.split(':')
            if p and p[0]: states.append((p[0], p[1] if len(p) > 1 else p[0]))
        ti = re.search(r'<title>(.*?)</title>', t)
        pages[m.group(1)] = {'sid': m.group(1), 'file': os.path.basename(f), 'states': states,
                             'wfno': wf.group(1) if wf else None, 'title': html.unescape(ti.group(1)) if ti else m.group(1)}
    hd = json.load(open(handover, encoding='utf-8'))
    by_wf = {p['wfno']: p['sid'] for p in pages.values() if p['wfno']}
    label_map = defaultdict(list); roles = {}
    for wid, sc in hd['screens'].items():
        no = wid.split('-')[1]; sid = by_wf.get(no)
        if not sid: continue
        roles[sid] = [r['name'] for r in sc['roles']]
        for ia in sc['ia']:
            if not ia[1].startswith('#') and sid not in label_map[ia[1]]: label_map[ia[1]].append(sid)
    return pages, label_map, roles

# ---------- test-data index ----------
def load_index(path):
    t = rd(path)
    sets = {}; accounts = {}
    for line in t.splitlines():
        c = [x.strip() for x in line.strip().strip('|').split('|')]
        if re.fullmatch(r'D\d+', c[0] if c else ''): sets[c[0]] = c[1]
        if len(c) >= 4 and re.fullmatch(r'[a-z][a-z0-9-]+', c[0]) and c[0] not in ('platform',) and ('example.test' in line): accounts[c[0]] = c[1]
    kv = {}
    for line in t.splitlines():
        m = re.match(r'\|\s*(Build|Reset|Environment guard)\s*\|\s*(.*?)\s*\|', line)
        if m: kv[m.group(1)] = m.group(2).replace('`', '')
    return t, sets, accounts, kv

# ---------- build ----------
def main():
    ap = argparse.ArgumentParser()
    for a in ('modules', 'workflows', 'handover', 'hf', 'index', 'config', 'out'): ap.add_argument('--' + a, required=True)
    ap.add_argument('--render'); ap.add_argument('--title')
    a = ap.parse_args()
    cfg = json.load(open(a.config, encoding='utf-8'))
    wfs = parse_workflows(a.workflows)
    stories, epic_of = load_stories(a.modules)
    cases, ctext = load_trace(a.modules)
    pages, label_map, hroles = load_hf(a.hf, a.handover)
    idx_text, dsets, accounts, kv = load_index(a.index)
    roles_ok = set(accounts) | set(cfg['extra_roles'])
    for k, v in cfg['extra_roles'].items():
        assert v['index_phrase'] in idx_text, 'role phrase missing in index: ' + k

    def story_no(sid): return sid
    # step -> stories
    touch = defaultdict(lambda: defaultdict(list))    # wid -> step -> [story ids]
    wf_stories = defaultdict(list)
    for sid, s in stories.items():
        wf = s.get('workflow', 'none')
        if re.fullmatch(r'W\d+', wf):
            wf_stories[wf].append(sid)
            for n in parse_step_numbers(s.get('wf_steps', '')): touch[wf][n].append(sid)
    def wcase(sid): return cases[sid][0] if cases[sid] else None

    def klass(role):
        return 'customer' if role == 'customer' else ('staff' if role else None)

    def resolve_screen(w, step, role, prev_screen):
        label = next((r['label'] for r in step['main'] if r['label']), '')
        cands = list(label_map.get(label, [])) if label else []
        cnt = defaultdict(int); order = []
        for sid in touch[w['id']].get(step['n'], []):
            for sc in stories[sid].get('screens', []):
                if sc in pages:
                    cnt[sc] += 1
                    if sc not in order: order.append(sc)
        def okrole(sc):
            k = klass(role)
            if not k: return True
            isc = 'Customer' in hroles.get(sc, [])
            return isc == (k == 'customer')
        ss = [sc for sc in order if okrole(sc)]
        cands = [sc for sc in cands if okrole(sc)]
        ss.sort(key=lambda sc: -cnt[sc])
        inter = [c for c in cands if c in ss]
        pool = inter or ss or cands
        return pool, label

    journeys = []; all_ids_used = []
    for wid, w in wfs.items():
        later = 'later phase' in w['title'].lower()
        # owner story
        lowest = None
        for n in sorted(touch[wid]):
            if touch[wid][n]: lowest = n; break
        owner = min(touch[wid][lowest]) if lowest is not None else None
        owner_case = wcase(owner) if owner else None
        # steps
        rows = []; last_role = None; actors = []
        for st in w['steps']:
            main = st['main'][0] if st['main'] else None
            dec = st['dec'][0] if st['dec'] else None
            prim = main or dec
            lane = prim['lane'] if prim else (st['data'][0]['lane'] if st['data'] else '?')
            text = ' / '.join(x['text'] for x in st['main']) or (('Decision: ' + dec['text'] + ' (yes continues, no takes the other branch)') if dec else '')
            if not st['main'] and not dec and st['data']: text = 'Data: ' + '; '.join(d['text'] for d in st['data'])
            kind = 'Decision' if (not st['main'] and dec) else ('System step' if lane in cfg['system_lanes'] or (not st['main']) else 'Action')
            fr = sorted(set(sum([x['fr'] for x in st['main'] + st['dec']], [])))
            row = {'n': st['n'], 'kind': kind, 'lane': lane, 'text': text, 'fr': fr, 'data': '; '.join(d['text'] for d in st['data']) if st['main'] or dec else '', 'stories': sorted(touch[wid].get(st['n'], []))}
            row['neg'] = bool(re.search(r'refus|error|wrong|not passed|unanswered|offers another|another try|fail|instead|session closes|idle', text, re.I)) and kind != 'Decision'
            row['label'] = next((x['label'] for x in st['main'] if x['label']), ''); row['step'] = st
            rows.append(row)
        # roles and modes
        for r in rows:
            lane = r['lane']
            if lane in cfg['lane_roles']: r['role'] = cfg['lane_roles'][lane]; last_role = r['role']
            r['mode'] = 'Run'
        # inherit roles for system / external lanes from the nearest acting role
        human = [r['role'] for r in rows if 'role' in r]
        for i, r in enumerate(rows):
            lane = r['lane']
            if 'role' in r: continue
            near = next((rows[j]['role'] for j in range(i - 1, -1, -1) if 'role' in rows[j]), None) or next((rows[j]['role'] for j in range(i + 1, len(rows)) if 'role' in rows[j]), None)
            if lane in cfg['no_account_lanes']:
                r['role'] = None; r['role_note'] = cfg['no_account_lanes'][lane]
            else:
                r['role'] = near; r['role_note'] = 'system step seen through this account' if near else ''
            if lane in cfg['standin_lanes']:
                r['standin'] = cfg['standin_lanes'][lane]
        prev = None
        for r in rows:
            pool, _ = resolve_screen(w, r['step'], r['role'], prev)
            pick = None
            if pool:
                if r['neg']:
                    pick = next((c for c in pool if any(re.search(cfg['state_regex'], k) for k, _ in pages[c]['states'])), None)
                if not pick and r['kind'] != 'Action' and prev in pool: pick = prev
                if not pick: pick = pool[0]
            r['screen'] = pick
            if pick and r['kind'] == 'Action': prev = pick
        # screens: inherit for steps with no own screen
        for i, r in enumerate(rows):
            r['own_screen'] = r['screen']
        for i, r in enumerate(rows):
            if not r['screen'] and not r['label']:
                near = next((rows[j]['screen'] for j in range(i - 1, -1, -1) if rows[j]['own_screen']), None) or next((rows[j]['screen'] for j in range(i + 1, len(rows)) if rows[j]['own_screen']), None)
                r['screen'] = near; r['inherited'] = bool(near)
        for r in rows:
            ov = cfg.get('step_overrides', {}).get('%s.s%d' % (wid, r['n']))
            if ov:
                if 'role' in ov: r['role'] = ov['role']; r['role_note'] = 'seen as this account'
                if 'screen' in ov: r['screen'] = ov['screen']; r['inherited'] = False
        # modes
        for r in rows:
            txt = r['text']; nstory = len(r['stories'])
            soon = False; why = ''
            if r['role'] is None and r['lane'] in cfg['no_account_lanes']: soon = True; why = r['role_note']
            elif re.match(r'Later:', txt): soon = True; why = 'later phase'
            elif later and nstory == 0: soon = True; why = 'later phase, no story yet'
            elif r['label'] and not r['screen']: soon = True; why = 'no screen yet for "%s"' % r['label']
            elif not r['screen']: soon = True; why = 'no screen yet'
            if r['lane'] in cfg['standin_lanes']:
                r['mode'] = 'Interface only, stand-in'; r['mode_note'] = cfg['standin_lanes'][r['lane']]['note']; r['owner'] = cfg['standin_lanes'][r['lane']]['owner']
                if soon and why.startswith('later'): r['mode'] = 'Coming soon'; r['mode_note'] = why + '; ' + cfg['standin_lanes'][r['lane']]['note']; r['owner'] = cfg['standin_lanes'][r['lane']]['owner']
            elif soon:
                r['mode'] = 'Coming soon'; r['mode_note'] = why; r['owner'] = cfg['coming_soon_owner']
            elif r['screen'] in cfg['standin_screens'] and r['kind'] == 'Action':
                r['mode'] = 'Interface only, stand-in'; r['mode_note'] = cfg['standin_screens'][r['screen']]; r['owner'] = cfg['standin_owner']
            elif r['neg']:
                r['mode'] = 'Negative'
            # state
            if r['screen'] and r['screen'] in pages and r['mode'] != 'Coming soon':
                keys = [k for k, _ in pages[r['screen']]['states']]
                hint = cfg['state_hints'].get('%s.s%d' % (wid, r['n']))
                if hint and hint in keys: r['state'] = hint
                elif r['neg']:
                    r['state'] = next((k for k in keys if re.search(cfg['state_regex'], k)), keys[0] if keys else 'main')
                else: r['state'] = 'main' if 'main' in keys else (keys[0] if keys else 'main')
        # RBAC negatives
        neg = []
        scr = [r['screen'] for r in rows if r['screen'] and r['mode'] in ('Run', 'Negative')]
        owner_role = None
        if scr:
            s0 = scr[0]; rl = hroles.get(s0, [])
            staff_acc = cfg['role_accounts']
            if rl and rl[0] in staff_acc:
                for rn, acc in staff_acc.items():
                    if rn not in rl:
                        neg.append({'role': acc, 'screen': s0, 'text': 'Signs in as %s and opens %s by its address' % (acc, s0), 'exp': 'Refused (no access); the audit trail holds a refusal entry; no data of the screen is shown.'})
                own = staff_acc[rl[0]]
                if own in cfg['other_tenant_account']:
                    o = cfg['other_tenant_account'][own]
                    neg.append({'role': o, 'screen': s0, 'text': 'Signs in as %s (same role, other tenant) and looks for the records the journey created' % o, 'exp': 'Nothing of the first tenant is listed or opened (tenant separation).'})
            elif rl and rl[0] == 'Customer':
                pub = s0 in cfg['public_screens']
                if not pub:
                    s1 = next((s for s in scr if s not in cfg['public_screens'] and wid != 'W5'), None)
                    if s1:
                        neg.append({'role': 'customer', 'screen': s1, 'text': 'Opens %s with no session (not signed in, or after the session closed)' % s1, 'exp': 'Sent back to the sign-in screen; no progress or certificate data is shown.'})
        # coverage / ids
        others = []
        for sid in sorted(wf_stories[wid]):
            c = wcase(sid)
            if c and c != owner_case: others.append(c)
        journeys.append({'id': wid, 'title': w['title'], 'later': later, 'owner': owner, 'owner_case': owner_case, 'others': others,
                         'rows': rows, 'neg': neg, 'lowest': lowest, 'stories': sorted(wf_stories[wid])})
        if owner_case: all_ids_used.append(owner_case)
        all_ids_used += others

    # second table
    second = []
    for sid, s in stories.items():
        if not re.fullmatch(r'W\d+', s.get('workflow', 'none')):
            for c in cases[sid]:
                scs = [x for x in s.get('screens', []) if x in pages]
                if scs:
                    hf = '; '.join('%s (%s) state main' % (x, pages[x]['file']) for x in scs)
                else:
                    hf = 'none: story of type %s with no screen; checked through the interface and the audit trail, no HF state' % s.get('type', '?')
                second.append({'case': c, 'story': sid, 'epic': epic_of[sid], 'name': s['name'], 'text': ctext.get(c, ''), 'hf': hf, 'wf': s.get('workflow', 'none')})
                all_ids_used.append(c)

    # ---------- write markdown ----------
    L = []
    P = L.append
    nj = len(journeys)
    soon_steps = sum(1 for j in journeys for r in j['rows'] if r['mode'] == 'Coming soon')
    stand_steps = sum(1 for j in journeys for r in j['rows'] if r['mode'].startswith('Interface'))
    tot_steps = sum(len(j['rows']) for j in journeys)
    neg_steps = sum(len(j['neg']) + sum(1 for r in j['rows'] if r['mode'] == 'Negative') for j in journeys)
    P('# %s (v%s)\n' % (cfg['title'], cfg['version']))
    P('%s\n' % cfg['subtitle'])
    P('Generated by `build_journeys.py` from the workflow pages, the high-fidelity pages, the stories, the traces and the test-data index. Do not edit by hand: change the source, then run again. A journey is a browser test that walks one workflow from its first step to its last and checks the result in the other module. This document holds plans, never results.\n')
    P('## 1. Rules applied\n')
    P('1. One journey per workflow of the workflow pages. Its id is the W case id of the owner story, read from the trace (owner = the story that holds the lowest step of the workflow, lowest story number on a tie). The other W case ids of stories that touch the same workflow are listed with the journey.')
    P('2. Every step names a screen and its high-fidelity state key, or is marked **Coming soon** (the journey then opens the placeholder page and checks it is not a dead click). A step with no screen of its own shows the screen of the nearest step (marked "same screen").')
    P('3. The role of a step is a demo account of the test-data index (accounts table), or the customer with a test number of D6. System steps show the account through which the result is seen. Steps of a role that has no account yet are Coming soon. Refusal (RBAC) steps are listed as negative steps (rows N1, N2, ...).')
    P('4. After the last step the journey checks the result in the other module (the dependency across epics and modules).')
    P('5. Each journey names its data sets (D1 to D10) and runs on a fresh seed: %s' % cfg['clean_up'])
    P('6. Artifacts: %s Steps that cannot run are **named skips with an owner**, never a silent pass. A step on a service that is a stand-in is marked **Interface only, stand-in**.\n' % cfg['artifacts'])
    if kv: P('Environment: %s. Build: `%s`. Reset: `%s`.\n' % ('`APP_ENV` guard ' + kv.get('Environment guard', ''), kv.get('Build', ''), kv.get('Reset', '')))
    P('## 2. Summary\n')
    P('| Item | Count |\n|---|---|')
    with_case = sum(1 for j in journeys if j['owner_case'])
    P('| Workflows on the workflow pages (journeys) | %d |' % nj)
    P('| Journeys with a journey id from a story | %d |' % with_case)
    P('| Journeys with no story yet (no id issued) | %d |' % (nj - with_case))
    P('| Steps in all journeys | %d |' % tot_steps)
    P('| Steps marked Coming soon | %d |' % soon_steps)
    P('| Steps marked Interface only, stand-in | %d |' % stand_steps)
    P('| Negative steps (error branches and refusal) | %d |' % neg_steps)
    P('| W cases in the 23 traces | %d |' % len(all_ids_used))
    P('| W cases that are journey ids | %d |' % with_case)
    P('| W cases of other stories on a journey | %d |' % sum(len(j['others']) for j in journeys))
    P('| W cases of stories with no drawn workflow (section 5) | %d |' % len(second))
    P('')
    P('| Journey | Workflow | Owner story (its W case is the journey id) | Steps | Coming soon | Stand-in | Negative | Data sets |\n|---|---|---|---|---|---|---|---|')
    for j in journeys:
        c = cfg['journeys'][j['id']]
        P('| %s | %s | %s | %d | %d | %d | %d | %s |' % (j['id'], esc(j['title']), j['owner'] or 'none yet (no story)', len(j['rows']),
          sum(1 for r in j['rows'] if r['mode'] == 'Coming soon'), sum(1 for r in j['rows'] if r['mode'].startswith('Interface')),
          len(j['neg']) + sum(1 for r in j['rows'] if r['mode'] == 'Negative'), ', '.join(c['sets'])))
    P('')
    P('## 3. Journeys\n')
    for j in journeys:
        c = cfg['journeys'][j['id']]
        P('### %s - %s\n' % (j['id'], j['title']))
        P('| Item | Value |\n|---|---|')
        P('| Journey id | %s |' % (j['owner_case'] or 'none yet: no story touches this workflow'))
        P('| Owner story | %s |' % (('%s (holds step %d)' % (j['owner'], j['lowest'])) if j['owner'] else 'none yet'))
        P('| Other W cases of stories on this workflow (%d) | %s |' % (len(j['others']), ', '.join(j['others']) if j['others'] else 'none'))
        P('| Stories that touch it | %d (%s) |' % (len(j['stories']), ', '.join(sorted(set(epic_of[s] for s in j['stories']))) or 'none'))
        P('| Data sets | %s (%s) |' % (', '.join(c['sets']), '; '.join('%s %s' % (d, dsets.get(d, '?')) for d in c['sets'])))
        P('| Clean-up | Fresh seed (rule 5). |')
        P('| Artifacts | Screenshot per step, video per journey, browser trace (rule 6). |')
        P('')
        P('| # | Step | Role (account) | Screen and HF state | Expected result | Mode | Stories at this step |\n|---|---|---|---|---|---|---|')
        for r in j['rows']:
            role = r['role'] if r['role'] else 'no account yet'
            if r['role'] and r.get('role_note'): role += ' (%s)' % r['role_note']
            if r['role'] is None: role += ' (%s)' % r['role_note']
            if r['mode'] == 'Coming soon':
                scr = 'Coming soon (%s)' % r['mode_note']
                exp = 'The coming-soon placeholder page opens from the menu entry or button and is not a dead click.' + ((' Intended: ' + r['text']) if r['text'] else '')
            else:
                pg = pages.get(r['screen'])
                if pg:
                    scr = '%s %s, state `%s`%s' % (r['screen'], esc(pg['title'].split(' \u00b7')[0]), r.get('state', 'main'), ' (same screen)' if r.get('inherited') else '')
                else: scr = '-'
                exp = r['text'] + ((' [%s]' % ', '.join(r['fr'])) if r['fr'] else '') + ((' Data: ' + r['data'] + '.') if r['data'] else '')
                if r['mode'].startswith('Interface'): exp += ' Run against the stand-in (%s). Owner: %s.' % (r['mode_note'], r['owner'])
            P('| %d | %s (%s) | %s | %s | %s | %s | %s |' % (r['n'], esc(r['kind']), esc(r['lane'].capitalize()), esc(role), esc(scr), esc(exp), r['mode'], ', '.join(s.replace('US-', '') for s in r['stories']) or '-'))
        for i, n in enumerate(j['neg'], 1):
            pg = pages.get(n['screen'])
            P('| N%d | RBAC refusal | %s | %s %s, state `main` | %s. Expected: %s | Negative | - |' % (i, n['role'], n['screen'], esc(pg['title'].split(' \u00b7')[0]) if pg else '', esc(n['text']), esc(n['exp'])))
        if not j['neg']:
            P('| N | RBAC refusal | - | - | No screen to refuse yet; refusal steps are added when the screens exist. | Coming soon | - |' if all(r['mode'] == 'Coming soon' for r in j['rows']) else '| N | RBAC refusal | - | - | The first screen is open to every signed-in or public visitor; the refusal case is the error branch above. | Negative | - |')
        P('')
        P('**Cross-module check after the last step.** %s\n' % c['cross'])
        sk = [r for r in j['rows'] if r['mode'] in ('Coming soon',) or r['mode'].startswith('Interface')]
        if sk:
            P('**Named skips.** ' + ' '.join('Step %d: %s - %s, owner %s.' % (r['n'], r['mode'].lower(), r['mode_note'], r['owner']) for r in sk) + '\n')
        else:
            P('**Named skips.** None.\n')
    # coverage
    P('## 4. Epic by workflow coverage\n')
    P('Number of stories of each epic that have a step in each workflow (rows: epics; columns: workflows). "-" = no step.\n')
    epics = sorted(set(epic_of.values()))
    wlist = [j['id'] for j in journeys]
    cov = defaultdict(lambda: defaultdict(int))
    for sid, s in stories.items():
        if re.fullmatch(r'W\d+', s.get('workflow', 'none')): cov[epic_of[sid]][s['workflow']] += 1
    P('| Epic | ' + ' | '.join(wlist) + ' | No drawn workflow |')
    P('|---|' + '---|' * (len(wlist) + 1))
    for e in epics:
        none_n = sum(1 for sid in stories if epic_of[sid] == e and not re.fullmatch(r'W\d+', stories[sid].get('workflow', 'none')))
        P('| %s | ' % e + ' | '.join(str(cov[e][w]) if cov[e][w] else '-' for w in wlist) + ' | %s |' % (none_n or '-'))
    P('')
    P('Epics per workflow: ' + '; '.join('%s: %s' % (j['id'], ', '.join(sorted(set(epic_of[s] for s in j['stories']))) or 'no epic yet') for j in journeys) + '.\n')
    # second table
    P('## 5. Story-level W cases without a drawn workflow\n')
    P('These stories keep their single W case from the trace (no workflow is drawn for their epic, or the story has no step in one). The case text is the one of the trace.\n')
    P('| W case | Story | Epic | Workflow field | Case text (from the trace) | HF state to open |\n|---|---|---|---|---|---|')
    for r in second:
        P('| %s | %s | %s | %s | %s | %s |' % (r['case'], r['story'], r['epic'], esc(r['wf'][:60]), esc(r['text']), esc(r['hf'])))
    P('')
    # skip register
    P('## 6. Skip register\n')
    P('| Journey | Step | Mode | Reason | Owner |\n|---|---|---|---|---|')
    for j in journeys:
        for r in j['rows']:
            if r['mode'] == 'Coming soon' or r['mode'].startswith('Interface'):
                P('| %s | %d | %s | %s | %s |' % (j['id'], r['n'], r['mode'], esc(r['mode_note']), esc(r['owner'])))
    P('')
    P('## 7. Decisions for the team\n')
    for d in cfg['decisions']: P('- ' + d)
    P('')
    os.makedirs(os.path.dirname(os.path.abspath(a.out)), exist_ok=True)
    open(a.out, 'w', encoding='utf-8', newline='\n').write('\n'.join(L))

    # ---------- checks ----------
    md = '\n'.join(L); bad = []
    allw = []
    for sid in stories: allw += cases[sid]
    ids_in_doc = re.findall(r'TC-[A-Z0-9]+-\d+-W\d+', md)
    for c in allw:
        n = ids_in_doc.count(c)
        if n != 1: bad.append('case %s appears %d times' % (c, n))
    for c in set(ids_in_doc):
        if c not in allw: bad.append('unknown case ' + c)
    for wid in wfs:
        if wid not in [j['id'] for j in journeys]: bad.append('no journey ' + wid)
        if wid not in cfg['journeys']: bad.append('no config ' + wid)
    for j in journeys:
        for r in j['rows']:
            if r['mode'] != 'Coming soon' and not (r['screen'] in pages): bad.append('%s step %d has no screen' % (j['id'], r['n']))
            if r['mode'] != 'Coming soon' and r['screen'] in pages and r.get('state') not in [k for k, _ in pages[r['screen']]['states']]: bad.append('%s step %d unknown state' % (j['id'], r['n']))
            if r['role'] is not None and r['role'] not in roles_ok: bad.append('%s step %d role %s' % (j['id'], r['n'], r['role']))
            if r['role'] is None and r['mode'] != 'Coming soon': bad.append('%s step %d no role and not coming soon' % (j['id'], r['n']))
        for n in j['neg']:
            if n['role'] not in roles_ok: bad.append('neg role ' + n['role'])
        for d in cfg['journeys'][j['id']]['sets']:
            if d not in dsets: bad.append('data set ' + d)
        for sc in re.findall(r'\b[A-Z]{3}-\d+\b', cfg['journeys'][j['id']]['cross']):
            if sc not in pages: bad.append('cross check screen %s not in HF' % sc)
    for sc in list(cfg['standin_screens']) + cfg['public_screens']:
        if sc not in pages: bad.append('config screen ' + sc)
    print('journeys %d | with id %d | steps %d | coming soon %d | stand-in %d | negative %d | W cases in traces %d | second table %d | others %d' % (
        nj, with_case, tot_steps, soon_steps, stand_steps, neg_steps, len(allw), len(second), sum(len(j['others']) for j in journeys)))
    print('CHECK', 'FAIL' if bad else 'OK'); [print('  ', b) for b in bad]
    if a.render:
        subprocess.run([sys.executable, '-I', a.render, a.out, '--out', os.path.splitext(a.out)[0] + '.html', '--title', cfg['title'] + ' v' + cfg['version'], '--subtitle', cfg['subtitle']], check=True)
    sys.exit(1 if bad else 0)

if __name__ == '__main__':
    main()
