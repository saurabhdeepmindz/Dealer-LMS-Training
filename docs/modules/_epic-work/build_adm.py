"""build_cus.py <EPIC-ID> [--check]  - builds epic.json from specs/<EPIC>.json + FRD + wireframes + pictures, then renders Word and HTML."""
import json, sys, os, re, subprocess
from adm_epics import EPICS
D = 'D:/Saurabh Verma/COE/Dealer-LMS-Training/docs/'
RENDER = 'D:/Saurabh Verma/NewPresales/Skills/Project-Skills/create-epics/scripts/render_epic.py'
SITE = 'https://dealer-lms-training-sow.vercel.app/HighFidelity/'
eid = sys.argv[1]; check_only = '--check' in sys.argv
mod, folder, name, frs, SCR, who, itf = EPICS[eid]
code = eid.replace('EPIC-', '')            # TNT-01
cc = code.replace('-', '')
scr = [n for _, _, n in SCR]; HFC = {n: (hf, hc) for hf, hc, n in SCR}
sp = json.load(open(f'specs/{eid}.json', encoding='utf-8'))
m = json.load(open(D + 'FRD/DealerLMS_FRD.master.json', encoding='utf-8'))
secs = {s['fr_ids'][0]: s for s in m['sections']}
wfs = {w['id']: w for w in m['structure']['wireframes']}
st0 = json.load(open('adm_states.json')); st = {n: st0[f'{HFC[n][1]}-{n}'] for n in scr}
errs = []
reqs = [(r['id'], r['kind'], r['text']) for f in frs for r in secs[f]['requirements']]
covered = set(); acs = []   # rows for RTM: (frd list, screen, ac id, owasp)
def cov(lst):
    for x in lst: covered.add(x)
B = []
H = lambda t, s: B.append({'t': t, 'text': s})
P = lambda s: B.append({'t': 'p', 'text': s})
T = lambda h, r, w=None: B.append({'t': 'table', 'headers': h, 'rows': r, **({'widths': w} if w else {})})
UL = lambda items: B.extend({'t': 'ul', 'items': [i]} for i in items)
bl = lambda s: s if s.startswith('{blue}') else s
# --- FRD features
H('h3', 'FRD features in this EPIC')
T(['FRD ID', 'Requirement', 'Status'], [[('{blue}' if k == 'blue' else '') + i, ('{blue}' if k == 'blue' else '') + t, 'Suggested (to confirm)' if k == 'blue' else 'Stated'] for i, k, t in reqs], [12, 70, 18])
P(f'Features: {", ".join(frs)}. Requirements in this EPIC: {len(reqs)}. Every requirement is covered by at least one acceptance criterion in section 12 (and listed in Appendix A).')
# --- screens
H('h3', 'Screens in this EPIC')
if not scr: P('None. This EPIC has no screen of its own; its criteria describe back-end behaviour and the interface.')
for n in scr:
    w = wfs[f'WF-{n}']; s = w['spec']; page = st[n]['file']
    H('h4', f'{HFC[n][1]}-{n} - {w["title"]}')
    P(f'{s.get("headline","")} (wireframe {w["id"]}; live page: {SITE}{HFC[n][0]}/{page})')
    T(['#', 'Element', 'Control', 'FRD', 'Description'], [[str(i['n']), i['label'], i.get('control', ''), i.get('ref', ''), i.get('description', '')] for i in s.get('items', [])], [5, 20, 17, 9, 49])
    for sid, label in st[n]['states']:
        B.append({'t': 'img', 'file': f'images/{HFC[n][1].lower()}-{n}-{sid}.png', 'caption': f'{HFC[n][1]}-{n} - {label}', 'link': f'{SITE}{HFC[n][0]}/{page}#{sid}'})
# --- numbered sections
H('h4', 'Section 1 - EPIC Name'); P(name)
H('h4', 'Section 2 - Initiative Reference'); P(f'Dealer-LMS-Training (programme Suraksha Mitra). FRD v0.8 features {", ".join(frs)}. High-fidelity sets IA 01, 02 and 03. API contract docs/openapi (customer and public files). Secure coding baseline v0.1 and EPIC-PLT-01.')
H('h4', 'Section 3 - Summary'); P(sp['summary'])
H('h4', 'Section 4 - Business Context'); P(sp['business_context'])
H('h4', 'Section 5 - Key Actors'); T(['Actor', 'Role in this EPIC'], sp['actors'], [30, 70])
H('h4', 'Section 6 - High-Level Flow'); P(sp['flow'])
H('h4', 'Section 7 - Pre-requisites'); P(sp['prereq'])
H('h4', 'Section 8 - Trigger'); P(sp['trigger'])
H('h4', 'Section 9 - Scope')
H('h5', '9a Module'); P((f'{mod} (back-end only, no screens drawn yet). Every criterion is back-end behaviour.' if not scr else f'{mod} (administration). Two parts: the API part is phase 1 (built and tested with the customer functionality); the screen part is phase 2 (built after the customer journey is developed and tested).'))
H('h5', '9b Features'); P(sp.get('features_note', ', '.join(frs)))
H('h5', '9c Class and component inventory')
T(['Class or component', 'Where', 'Purpose', 'State', 'Security'], [[c['name'], c['where'], c['purpose'], c.get('state', 'New'), ('[security] ' + c['security']) if c.get('security') else '-'] for c in sp['classes']], [22, 20, 34, 6, 18])
P('Names are suggestions; the LLD fixes them. Every class traces to a sub-task later.')
H('h5', '9d Edge cases'); UL(sp['edge_cases'])
H('h4', 'Section 10 - Module / Package Name'); P(sp['package'])
H('h4', 'Section 11 - Integration Domains'); T(['Integration', 'Status', 'Note'], sp['integrations'], [30, 24, 46])
# --- AC
H('h4', 'Section 12 - Acceptance Criteria')
P('Given / When / Then. IDs: `AC-' + cc + '-nn-kk` per screen (nn = screen number, kk = running number) and `AC-SEC-' + cc + '-nn-kk` for security criteria. Each criterion is tagged Phase 1 (API: the rule is enforced and tested on the API) or Phase 2 (screen: how the page shows or asks for it). A security criterion reuses a shared control of EPIC-PLT-01 (`AC-SEC-PLT-nn`). OWASP codes are internal tags.')
rtm = []
def PH(a, i):
    p = a.get('part')
    if p not in ('API', 'Screen'): errs.append(f'{i}: part must be API or Screen'); return '?'
    return 'Phase 1 (API)' if p == 'API' else 'Phase 2 (screen)'
def ac_block(tag, items, sec=False, prefix=None):
    rows = []
    for k, a in enumerate(items, 1):
        i = f'{prefix}-{k:02d}'
        if sec:
            ph = PH(a, i); rows.append([i, a['t'], a.get('owasp', '-'), a.get('serves', ''), ph]); rtm.append((a.get('serves', ''), tag, i, a.get('owasp', '-')))
        else:
            fl = a.get('frd', [])
            if not fl: errs.append(f'{i}: no frd id')
            cov(fl); rows.append([i, a['t'], ', '.join(fl), a.get('state', ''), PH(a, i)]); rtm.append((', '.join(fl), tag, i, '-'))
    return rows
for n in scr:
    s = sp['screens'].get(n)
    if not s: errs.append(f'screen {n}: no spec'); continue
    H('h5', f'{HFC[n][1]}-{n} - {wfs[f"WF-{n}"]["title"]}')
    if not s.get('ac'): errs.append(f'screen {n}: no acceptance criteria')
    T(['ID', 'Given / When / Then', 'FRD', 'State', 'Phase'], ac_block(f'{HFC[n][1]}-{n}', s.get('ac', []), prefix=f'AC-{cc}-{n}'), [14, 54, 12, 10, 10])
    used = {a.get('state') for a in s.get('ac', [])} | {a.get('state') for a in s.get('sec', [])}
    miss = [sid for sid, _ in st[n]['states'] if sid not in used]
    if miss: errs.append(f'screen {n}: states without a criterion: {miss}')
    H('h5', f'{HFC[n][1]}-{n} - Security acceptance criteria')
    if s.get('sec'):
        T(['ID', 'Given / When / Then', 'OWASP', 'Serves', 'Phase'], ac_block(f'{HFC[n][1]}-{n}', s['sec'], True, f'AC-SEC-{cc}-{n}'), [16, 46, 8, 20, 10])
    elif s.get('sec_none'): P(s['sec_none'])
    else: errs.append(f'screen {n}: no security criteria and no sec_none')
if sp.get('ac_other'):
    H('h5', 'Criteria that belong to no single screen')
    T(['ID', 'Given / When / Then', 'FRD', 'State', 'Phase'], ac_block('-', sp['ac_other'], prefix=f'AC-{cc}-X'), [14, 54, 12, 10, 10])
if sp.get('sec_other'):
    H('h5', 'Security criteria that belong to no single screen')
    T(['ID', 'Given / When / Then', 'OWASP', 'Serves', 'Phase'], ac_block('-', sp['sec_other'], True, f'AC-SEC-{cc}-X'), [16, 46, 8, 20, 10])
H('h4', 'Section 13 - NFRs'); T(['NFR', 'Value', 'Source'], sp['nfrs'], [26, 46, 28])
H('h4', 'Section 14 - Business Value'); P(sp['value'])
H('h4', 'Section 15 - Integration with Other EPICs')
T(['EPIC', 'Relation', 'Status'], [['EPIC-PLT-01', 'Shared security controls reused (guards, validation, session, audit, error body, headers)', 'INTERNAL-CONFIRMED']] + sp['dependencies'], [22, 58, 20])
H('h4', 'Section 16 - Out of Scope'); UL(sp['out_of_scope'])
H('h4', 'Section 17 - Risks'); T(['Risk', 'Effect', 'Answer'], sp['risks'], [34, 26, 40])
H('h4', 'Appendix A - Traceability (RTM rows)')
rows = [[x[0] or '-', 'FRD v0.8', 'V05 V06 V07 administration', x[1], eid, 'HLD v3', x[2], x[3], '', '', '', '', ''] for x in rtm]
T(['FRD ID', 'Source', 'IA workflow', 'Screen', 'EPIC', 'HLD ref', 'Acceptance criteria', 'OWASP', 'User story', 'LLD file', 'Sub-task', 'Test case', 'Sprint'], rows)
H('h4', 'Appendix B - Open Points'); T(['#', 'Gap or conflict', 'Suggested decision'], sp['open_points'], [8, 56, 36])
# --- checks
miss = [i for i, k, t in reqs if i not in covered]
if miss: errs.append('requirements without a criterion: ' + ', '.join(miss))
for _, a in [(0, a) for a in rtm]: pass
text = json.dumps(sp)
for bad in ('OWASP compliance', 'C:\\\\', 'D:/', 'IPL'):
    if bad in text: errs.append('forbidden text: ' + bad)
nac = sum(len(s.get('ac', [])) for s in sp.get('screens', {}).values()) + len(sp.get('ac_other', []))
nsec = sum(len(s.get('sec', [])) for s in sp.get('screens', {}).values()) + len(sp.get('sec_other', []))
print(f'{eid}: {len(reqs)} requirements, {len(scr)} screens, {nac} criteria, {nsec} security criteria, {len(sp["open_points"])} open points')
if errs:
    print('FAIL'); [print(' -', e) for e in errs]; sys.exit(1)
print('CHECK PASS')
if check_only: sys.exit(0)
out = f'{D}modules/{mod}/epics/{eid}-{folder}/'; os.makedirs(out, exist_ok=True)
meta = {'file_stem': f'{eid}-{folder}', 'title': f'{eid} {name}', 'subtitle': 'Dealer-LMS-Training (Suraksha Mitra) - administration', 'colour_note': 'Blue text is a suggestion to confirm.'}
header = [['EPIC ID', eid], ['Name', name], ['Module', mod + (' (later phase, no screens drawn)' if not scr else ' (administration)')], ['Version', '0.1 - 27 Dec 2026'], ['Phase', 'Back-end (phase 1 or later, see criteria)' if not scr else 'API part phase 1; screen part phase 2'], ['Status', 'Draft for approval'], ['Screens', ', '.join(f'{HFC[n][1]}-{n}' for n in scr) or 'None'], ['FRD features', ', '.join(frs)]]
json.dump({'meta': meta, 'header': header, 'blocks': B}, open(out + 'epic.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
r = subprocess.run([sys.executable, '-I', RENDER, out + 'epic.json', '--out-dir', out], capture_output=True, text=True); print(r.stdout.strip(), r.stderr.strip()[-300:])
