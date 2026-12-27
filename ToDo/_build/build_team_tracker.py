"""Builds ToDo/Team-Input-Tracker.xlsx and .html (what inputs the team and Hero must give, where, what was recommended, which pipeline step).
Re-run after any change:  python ToDo/_build/build_team_tracker.py
Answers typed in the xlsx (Status, Team response, Comments, Date answered, Decided by) are kept by ID when the tracker is rebuilt."""
import json, re, os, glob, datetime, html as H
from openpyxl import Workbook, load_workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
TODO = os.path.join(ROOT, 'ToDo'); XL = os.path.join(TODO, 'Team-Input-Tracker.xlsx'); HT = os.path.join(TODO, 'Team-Input-Tracker.html')
SITE = 'https://dealer-lms-training-sow.vercel.app'
TODAY = datetime.date.today().strftime('%a, %d %b %Y')
REG = json.load(open(r'D:\Saurabh Verma\NewPresales\Skills\Project-Skills\create-pipeline\registry\skills-registry.json', encoding='utf-8'))
def _steps(o, acc):
    if isinstance(o, dict):
        if str(o.get('id', '')).startswith('S') and 'title' in o: acc[o['id']] = o['title']
        for v in o.values(): _steps(v, acc)
    elif isinstance(o, list):
        for v in o: _steps(v, acc)
    return acc
SN = _steps(REG, {})
PS = json.load(open(os.path.join(ROOT, 'docs', 'Pipeline', 'pipeline-state.json'), encoding='utf-8'))['steps']
FRD = json.load(open(os.path.join(ROOT, 'docs', 'FRD', 'DealerLMS_FRD.master.json'), encoding='utf-8'))
LATEST = max(glob.glob(os.path.join(ROOT, 'docs', 'FRD', 'downloads', 'DealerLMS_FRD-v*.docx')), key=lambda p: int(re.search(r'-v(\d+)', p).group(1)))
FRDV = re.search(r'-(v\d+)', LATEST).group(1)
HLDF = max(glob.glob(os.path.join(ROOT, 'docs', 'HLD', 'HLD-v*.md')), key=lambda p: int(re.search(r'-v(\d+)', p).group(1)))
HLDV = re.search(r'-(v\d+)', HLDF).group(1)
rows = []
def add(**k): rows.append(k)
rel = lambda p: os.path.relpath(p, ROOT).replace('\\', '/')
# ---- A. the five review documents (S10 Phase A -> S11)
REV = {'V05': ('01-P', 'IA01-Platform-Administrator'), 'V06': ('02-T', 'IA02-Tenant-Administrator'), 'V07': ('03-C', 'IA03-Content-Owner'), 'V08': ('04-D', 'IA04-Dealer-Administrator-and-Staff'), 'V09': ('05-K', 'IA05-Customer')}
for v, (k, nm) in REV.items():
    jf = os.path.join(ROOT, 'docs', 'HF-Mockups', 'review', 'json', k + '.json')
    if not os.path.exists(jf): continue
    d = json.load(open(jf, encoding='utf-8'))
    docx = f'docs/HF-Mockups/review/Dealer-LMS-Training_{nm}_Wireframe_Review_2026-12-26.docx'
    for x in d['decisions']:
        opts = x.get('options') or []
        rec = re.sub(r'^Accepted — ', '', opts[0]) if opts else x.get('suggestion', '')
        add(id=x['id'], step='S11', raised='S10', type='Review point', item=x['decision'][:150], detail=x['detail'], rec=rec, po='Agrees with the recommendation (26 Dec 2026)',
            owner='Team (review of IA %s)' % k.split('-')[0], needed='Before S12 (high-fidelity build)', prio='Medium', doc=f'Wireframe review, {nm.replace("-", " ")}', loc=f'Section 2 "Decisions needed", row {x["id"]}', path=docx, site='')
# ---- B. FRD queries for the customer (S06)
for q in FRD['client_queries']:
    if q.get('status') != 'open': continue
    add(id=q['id'], step='S06', raised='S01', type='Client query (FRD)', item=q['question'][:150], detail=q['question'], rec=q.get('suggestion', ''), po='-', owner=q.get('owner') or 'Hero MotoCorp', needed=q.get('needed_by', ''), prio='Medium',
        doc=f'FRD {FRDV}, Queries for the customer', loc=f'Queries table, row {q["id"]} (features {", ".join(q.get("fr_ids", []) if isinstance(q.get("fr_ids"), list) else [str(q.get("fr_ids"))])})', path='docs/FRD/downloads/DealerLMSTraining_Queries_for_Hero.xlsx (and ' + f'docs/FRD/downloads/DealerLMS_FRD-{FRDV}.docx)', site=f'{SITE}/FRD/DealerLMS_FRD-{FRDV}.html')
# ---- C. HLD tables (G.1 decisions, G.3 client queries, G.5 confirmations) -> S03 conditional approval
hl = open(HLDF, encoding='utf-8').read().split('\n')
def cells(l): return [c.strip() for c in l.strip().strip('|').split('|')]
hp = rel(HLDF); hs = f'{SITE}/HLD/HLD-{HLDV}.html'
for l in hl:
    if re.match(r'\| D-\d+ \|', l):
        c = cells(l); opt = c[3].split(';')[0]
        add(id=c[0], step='S03', raised='S03', type='Design decision (HLD)', item=c[2][:150], detail=f'{c[2]} Options: {c[3]}. What it changes: {c[4]}', rec=opt, po='-', owner=c[5], needed=c[6], prio='Medium', doc=f'HLD {HLDV}, G.1 Open design decisions', loc=f'Gaps & Assumptions, G.1, row {c[0]} (section {c[1]})', path=hp + ' (also .docx and .html)', site=hs)
    elif re.match(r'\| HQ-\d+ \|', l):
        c = cells(l)
        add(id=c[0], step='S03', raised='S03', type='Client query (HLD)', item=c[2][:150], detail=c[2], rec='The assumption is in G.2 and the value used in G.5 (see related items: %s)' % c[5], po='-', owner=c[3], needed='Before baseline sign-off (S08)', prio=c[4], doc=f'HLD {HLDV}, G.3 Client queries', loc=f'Gaps & Assumptions, G.3, row {c[0]} (section {c[1]})', path=hp + ' (also .docx and .html)', site=hs)
    elif re.match(r'\| C-\d+ \|', l):
        c = cells(l)
        add(id=c[0], step='S03', raised='S03', type='Confirmation (HLD)', item=c[2][:150], detail=f'{c[2]}. Value used: {c[3]}. If different: {c[5]}', rec=c[3], po='-', owner='Hero MotoCorp (confirm)', needed='Before baseline sign-off (S08)', prio='Medium', doc=f'HLD {HLDV}, G.5 Confirmations', loc=f'Gaps & Assumptions, G.5, row {c[0]} (section {c[1]})', path=hp + ' (also .docx and .html)', site=hs)
# ---- D. open action items of the FRD
for a in FRD['action_items']:
    if a.get('status') != 'open': continue
    hero = 'Hero' in (a.get('owner') or '')
    add(id=a['id'], step='S06' if hero else 'S12', raised='S01', type='Action item (FRD)', item=a['task'][:150], detail=a['task'], rec='-', po='-', owner=a.get('owner', ''), needed=a.get('due', '') or '', prio='Medium', doc=f'FRD {FRDV}, Action items', loc=f'Action items table, row {a["id"]}', path=f'docs/FRD/downloads/DealerLMS_FRD-{FRDV}.docx', site=f'{SITE}/FRD/DealerLMS_FRD-{FRDV}.html')
# ---- E. questions for the team lead (gap analysis of sample.txt)
try:
    from openpyxl import load_workbook as _lw
    gx = _lw(os.path.join(TODO, '..', 'docs', 'ideation-inputs', 'gap-analysis', 'sample-gap-analysis-recommendation.xlsx'))['Questions']
    for r in list(gx.iter_rows(min_row=2, values_only=True)):
        if r[0]: add(id=r[0], step='S03', raised='S03', type='Question to the team lead', item=r[1][:150], detail=r[1], rec=r[2], po='Agrees (26 Dec 2026)', owner='Team lead', needed='Before the HLD conditional approval is closed', prio='Medium', doc='Gap analysis of the sample programme definition', loc=f'Sheet "Questions", row {r[0]}', path='docs/ideation-inputs/gap-analysis/sample-gap-analysis-recommendation.xlsx (and .html, note-to-lead.md)', site='')
except Exception as e: print('gap analysis questions not read:', e)
# ---- F. manual pipeline steps
for sid, txt, rec, loc in [('S05', 'Publish the review site to the customer: send Hero the link and the password and note the date.', f'{SITE} (password is held by the product owner)', 'Pipeline step S05'),
                           ('S06', 'Send the client queries to the customer (FRD queries, HLD client queries HQ-01 to HQ-16, confirmations C-01 to C-22).', 'Send the query workbook and the HLD G.3 and G.5 tables together', 'Pipeline step S06'),
                           ('S08', 'Baseline sign-off of the FRD and the HLD by the customer (with the versions and the date).', 'Record FRD %s and HLD %s with the date' % (FRDV, HLDV), 'Pipeline step S08')]:
    add(id='STEP-' + sid, step=sid, raised=sid, type='Manual step', item=txt[:150], detail=txt, rec=rec, po='Will do later (26 Dec 2026)', owner='Product owner', needed='When ready', prio='Medium', doc='Pipeline tracker', loc=loc, path='docs/Pipeline/DLMS.md (and docs/Pipeline/DLMS-pipeline.html)', site='')
# ---- G. open points found while building the high-fidelity screens (S12)
HFN = 'docs/HF-Mockups/HF-BUILD-NOTES.md'
for i, (it, rc, own) in enumerate([
 ('C-D2 and C-D3 disagree: one person reviews and publishes (C-D2) against an editor sends for review and the tenant administrator publishes (C-D3). Screens follow C-D2.', 'Keep C-D2 (one person reviews and publishes); drop the second approval step', 'Team (content and tenant roles)'),
 ('Certificate serial format: K-D22 says SM-year-number, the sample data and screens use SR-2027-000123.', 'Use one format; screens show SR-2027-000123 until Hero confirms', 'Hero MotoCorp'),
 ('Hindi wording written by Deepmindz on the customer screens (welcome, consent, tips, menu, certificate, check page, avatar chips) needs a native-speaker check.', 'Hero or a translator approves the Hindi', 'Hero MotoCorp'),
 ('Retakes: unlimited by default (K-D21, T-D8). The retry-limit state is drawn only for a tenant that sets a limit.', 'Unlimited by default; tenant may set a limit', 'Team (tenant settings)'),
 ('Dealer administrator and staff screens are not built (later phase, D-D1). Needs the wireframes first.', 'Build in the rewards phase', 'Product owner'),
 ('Offboarding record retention period (Q-020) is open; the Platform screens say "to be named".', 'Confirm the retention period', 'Hero MotoCorp')], 1):
    add(id='HFB-%02d' % i, step='S12', raised='S12', type='Open point (HF build)', item=it[:150], detail=it, rec=rc, po='Not yet decided', owner=own, needed='Before the HF screens are signed off', prio='Medium', doc='High-fidelity build notes', loc='Open points, row %d' % i, path=HFN, site='')
# keep the team's answers when the tracker is rebuilt
keep = {}
if os.path.exists(XL):
    try:
        ws = load_workbook(XL)['Tracker']; hd = [c.value for c in ws[1]]
        ix = {n: hd.index(n) for n in ('ID', 'Status', 'Team response', 'Comments', 'Date answered', 'Decided by') if n in hd}
        for r in ws.iter_rows(min_row=2, values_only=True):
            if r[ix['ID']]: keep[r[ix['ID']]] = {n: r[i] for n, i in ix.items() if n != 'ID'}
    except Exception as e: print('could not read earlier answers:', e)
COLS = ['ID', 'Pipeline step', 'Step name', 'Raised in step', 'Type', 'Item', 'Detail', 'Recommended response', 'Product owner view', 'Who gives the input', 'Needed by', 'Priority',
        'Source document', 'Exact location', 'Project path', 'Site link', 'Status', 'Team response', 'Comments', 'Date answered', 'Decided by']
ORDER = {'S03': 1, 'S06': 2, 'S05': 3, 'S08': 4, 'S11': 5, 'S12': 6}
rows.sort(key=lambda r: (ORDER.get(r['step'], 9), r['type'], r['id'] if not re.search(r'\d', r['id']) else (re.sub(r'\d+', '', r['id']), int(re.findall(r'\d+', r['id'])[0]))))
def rec(r):
    k = keep.get(r['id'], {})
    return [r['id'], r['step'], SN.get(r['step'], ''), r['raised'], r['type'], r['item'], r['detail'], r['rec'], r['po'], r['owner'], r['needed'], r['prio'], r['doc'], r['loc'], r['path'], r['site'],
            k.get('Status') or 'Open', k.get('Team response') or '', k.get('Comments') or '', k.get('Date answered') or '', k.get('Decided by') or '']
data = [rec(r) for r in rows]
# ---- xlsx
thin = Side(style='thin', color='BBBBBB'); B = Border(left=thin, right=thin, top=thin, bottom=thin)
HF = PatternFill('solid', fgColor='1F2D3D'); YF = PatternFill('solid', fgColor='FFF9C4')
wb = Workbook()
ws0 = wb.active; ws0.title = 'How to use'
for l in ['Team input tracker: Dealer-LMS-Training', f'Built {TODAY}. Documents: FRD {FRDV}, HLD {HLDV}, five wireframe review documents (26 Dec 2026), gap analysis of the team lead\'s sample file.', '',
          'What this is: every input the team, the team lead and Hero must give, one row each, with the exact document and place to find it, what Deepmindz recommends, and the pipeline step it belongs to.',
          'How to answer: on sheet "Tracker" use the yellow columns (Status, Team response, Comments, Date answered, Decided by). Status has a drop-down: Open, In discussion, Answered, Accepted as recommended, Not needed, Deferred.',
          'Where to find the item: columns "Source document", "Exact location" and "Project path" (and "Site link" for documents on the review site).',
          'The product owner has agreed the recommendations in the five wireframe review documents; the team may still change them.',
          'Rebuilding: Deepmindz adds new rows and keeps your answers (matched by ID) when the tracker is rebuilt. Do not change the IDs.',
          'Sheets: Summary (counts), Tracker (rows), Documents (where each document is and what is pending in it), Pipeline steps (step, status and pending inputs).', '',
          'Risk accepted by the product owner (26 Dec 2026): the next steps continue before the team\'s answers; rework is possible, mainly in S07 (estimate, deferred), S12 (high-fidelity build) and the HLD (conditional approval).']:
    ws0.append([l])
ws0['A1'].font = Font(bold=True, size=14); ws0.column_dimensions['A'].width = 150
for r in ws0.iter_rows():
    for c in r: c.alignment = Alignment(wrap_text=True, vertical='top')
wt = wb.create_sheet('Tracker'); wt.append(COLS)
for c in wt[1]: c.fill = HF; c.font = Font(bold=True, color='FFFFFF'); c.alignment = Alignment(wrap_text=True, vertical='center'); c.border = B
for r in data: wt.append(r)
widths = [11, 9, 30, 9, 18, 44, 60, 52, 26, 24, 22, 9, 30, 38, 50, 34, 16, 40, 30, 14, 16]
for i, w in enumerate(widths, 1): wt.column_dimensions[get_column_letter(i)].width = w
n = len(data) + 1
for row in wt.iter_rows(min_row=2, max_row=n):
    for c in row:
        c.alignment = Alignment(wrap_text=True, vertical='top'); c.border = B
    for c in row[16:21]: c.fill = YF
    if row[15].value and str(row[15].value).startswith('http'): row[15].hyperlink = row[15].value; row[15].font = Font(color='0563C1', underline='single')
dv = DataValidation(type='list', formula1='"Open,In discussion,Answered,Accepted as recommended,Not needed,Deferred"', allow_blank=False); wt.add_data_validation(dv); dv.add(f'Q2:Q{n}')
wt.freeze_panes = 'C2'; wt.auto_filter.ref = f'A1:U{n}'
# summary with formulas
sm = wb.create_sheet('Summary', 1)
sm.append(['Summary (counts update from the Tracker sheet)']); sm['A1'].font = Font(bold=True, size=13)
sm.append([]); sm.append(['Status', 'Rows']); STAT = ['Open', 'In discussion', 'Answered', 'Accepted as recommended', 'Not needed', 'Deferred']
for s in STAT: sm.append([s, f'=COUNTIF(Tracker!$Q$2:$Q${n},"{s}")'])
sm.append(['Total', f'=COUNTA(Tracker!$A$2:$A${n})']); sm.append([])
sm.append(['Pipeline step', 'Step name', 'Rows', 'Still open or in discussion'])
for s in sorted({r[1] for r in data}, key=lambda x: ORDER.get(x, 9)):
    sm.append([s, SN.get(s, ''), f'=COUNTIF(Tracker!$B$2:$B${n},"{s}")', f'=COUNTIFS(Tracker!$B$2:$B${n},"{s}",Tracker!$Q$2:$Q${n},"Open")+COUNTIFS(Tracker!$B$2:$B${n},"{s}",Tracker!$Q$2:$Q${n},"In discussion")'])
sm.append([]); sm.append(['Type', '', 'Rows', 'Still open or in discussion'])
for t in sorted({r[4] for r in data}):
    sm.append([t, '', f'=COUNTIF(Tracker!$E$2:$E${n},"{t}")', f'=COUNTIFS(Tracker!$E$2:$E${n},"{t}",Tracker!$Q$2:$Q${n},"Open")+COUNTIFS(Tracker!$E$2:$E${n},"{t}",Tracker!$Q$2:$Q${n},"In discussion")'])
for col, w in zip('ABCD', (34, 60, 10, 26)): sm.column_dimensions[col].width = w
for r in sm.iter_rows():
    for c in r: c.alignment = Alignment(wrap_text=True, vertical='top')
# documents
docs = {}
for r in data:
    k = (r[12], r[14], r[15]); d = docs.setdefault(k, [0, set(), set()]); d[0] += 1; d[1].add(r[1]); d[2].add(r[9])
wd = wb.create_sheet('Documents'); wd.append(['Document', 'Project path', 'Site link', 'Pending rows', 'Pipeline steps', 'Who gives the input'])
for c in wd[1]: c.fill = HF; c.font = Font(bold=True, color='FFFFFF')
for (a, b, c_), (cnt, stp, own) in sorted(docs.items(), key=lambda kv: kv[0][0]): wd.append([a, b, c_, cnt, ', '.join(sorted(stp)), '; '.join(sorted(own))[:200]])
for col, w in zip('ABCDEF', (46, 70, 44, 12, 18, 60)): wd.column_dimensions[col].width = w
for r in wd.iter_rows():
    for c in r: c.alignment = Alignment(wrap_text=True, vertical='top')
for r in wd.iter_rows(min_row=2):
    if r[2].value and str(r[2].value).startswith('http'): r[2].hyperlink = r[2].value; r[2].font = Font(color='0563C1', underline='single')
# pipeline steps
wp = wb.create_sheet('Pipeline steps'); wp.append(['Step', 'Name', 'Status now', 'Evidence or note (from the pipeline tracker)', 'Rows in this tracker'])
for c in wp[1]: c.fill = HF; c.font = Font(bold=True, color='FFFFFF')
for sid in sorted(PS, key=lambda s: ({'S':0}.get(s[0], 0), int(s[1:]))):
    p = PS[sid]
    if p.get('status') in ('Done', 'Waiting on others', 'In progress') or any(r[1] == sid for r in data):
        wp.append([sid, SN.get(sid, ''), p.get('status', ''), (p.get('evidence') or p.get('note') or '')[:300], f'=COUNTIF(Tracker!$B$2:$B${n},"{sid}")'])
for col, w in zip('ABCDE', (8, 60, 20, 90, 14)): wp.column_dimensions[col].width = w
for r in wp.iter_rows():
    for c in r: c.alignment = Alignment(wrap_text=True, vertical='top')
wb.save(XL)
# ---- html
E = H.escape
def stat_class(s): return {'Open': 'open', 'In discussion': 'disc', 'Answered': 'done', 'Accepted as recommended': 'done', 'Not needed': 'na', 'Deferred': 'na'}.get(s, 'open')
cnt = lambda f: sum(1 for r in data if f(r))
steps = sorted({r[1] for r in data}, key=lambda x: ORDER.get(x, 9)); types = sorted({r[4] for r in data}); owners = sorted({r[9] for r in data})
def link(p, s):
    out = E(p)
    if s: out += f'<br><a href="{E(s)}" target="_blank">Open on the review site</a>'
    return out
body = ''
for r in data:
    body += (f'<tr data-step="{r[1]}" data-type="{E(r[4])}" data-owner="{E(r[9])}" data-status="{E(r[16])}"><td><b>{E(r[0])}</b></td><td><b>{r[1]}</b><br><span class="s">{E(r[2][:46])}</span></td><td>{E(r[4])}</td>'
             f'<td>{E(r[5])}<details><summary>Detail</summary>{E(r[6])}</details></td><td>{E(r[7])}<div class="po">{E(r[8])}</div></td><td>{E(r[9])}<br><span class="s">{E(r[10])}</span></td>'
             f'<td>{E(r[12])}<br><span class="s">{E(r[13])}</span><br><code>{link(r[14], r[15])}</code></td><td class="st {stat_class(r[16])}">{E(r[16])}{("<br><span class=s>" + E(r[17]) + "</span>") if r[17] else ""}</td></tr>')
cards = ''.join(f'<div class="card"><b>{cnt(lambda r, s=s: r[16] == s)}</b>{s}</div>' for s in ['Open', 'In discussion', 'Answered', 'Accepted as recommended', 'Not needed', 'Deferred'])
step_rows = ''.join(f'<tr><td><b>{s}</b></td><td>{E(SN.get(s, ""))}</td><td>{cnt(lambda r, s=s: r[1] == s)}</td><td>{cnt(lambda r, s=s: r[1] == s and r[16] in ("Open", "In discussion"))}</td></tr>' for s in steps)
doc_rows = ''.join(f'<tr><td>{E(a)}</td><td><code>{E(b)}</code>{("<br><a href=" + c_ + " target=_blank>Open on the review site</a>") if c_ else ""}</td><td>{cnt_}</td><td>{E(", ".join(sorted(stp)))}</td></tr>' for (a, b, c_), (cnt_, stp, own) in sorted(docs.items(), key=lambda kv: kv[0][0]))
opt = lambda xs: ''.join(f'<option>{E(x)}</option>' for x in xs)
page = f"""<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Team input tracker - Dealer-LMS-Training</title>
<style>body{{font:15px/1.5 Inter,Segoe UI,Arial,sans-serif;margin:0;background:#f6f7f9;color:#1b1f24}}main{{max-width:1400px;margin:0 auto;padding:24px 18px 60px}}h1{{margin:0 0 4px;font-size:26px}}h2{{font-size:19px;margin:30px 0 10px;border-bottom:2px solid #e31b22;padding-bottom:4px}}.meta{{color:#555}}.cards{{display:flex;gap:10px;flex-wrap:wrap;margin:14px 0}}.card{{background:#fff;border:1px solid #dde0e4;border-radius:10px;padding:10px 16px;min-width:110px}}.card b{{display:block;font-size:24px}}.tw{{overflow-x:auto;background:#fff;border:1px solid #dde0e4;border-radius:10px}}table{{border-collapse:collapse;width:100%;font-size:13.5px}}th{{background:#1f2d3d;color:#fff;text-align:left;padding:8px 10px;position:sticky;top:0}}td{{padding:8px 10px;border-top:1px solid #e6e8eb;vertical-align:top}}.s{{color:#666;font-size:12.5px}}.po{{margin-top:6px;color:#0b6b2e;font-size:12.5px}}details summary{{cursor:pointer;color:#0563c1;font-size:12.5px}}code{{font-size:12px;word-break:break-all}}td.st{{font-weight:700;text-align:center;white-space:nowrap}}td.open{{background:#fff3cd}}td.disc{{background:#e1ecf8}}td.done{{background:#e2f0d9}}td.na{{background:#eceff1}}.f{{display:flex;gap:10px;flex-wrap:wrap;margin:10px 0}}.f select,.f input{{padding:7px 10px;border:1px solid #c9cdd2;border-radius:8px;font:inherit;background:#fff}}.note{{background:#fff8e1;border-left:4px solid #f5a623;padding:10px 14px;border-radius:6px}}</style></head><body><main>
<h1>Team input tracker</h1><div class="meta">Dealer-LMS-Training · built {E(TODAY)} · FRD {FRDV}, HLD {HLDV}, five wireframe review documents · answers are typed in <b>Team-Input-Tracker.xlsx</b>; this page is for reading.</div>
<p class="note">Every row is one input someone must give, with the exact document and place, what Deepmindz recommends and the pipeline step. The product owner has agreed the recommendations in the five review documents; the team may change them. Risk accepted by the product owner: later steps continue before the answers arrive, so rework is possible.</p>
<div class="cards"><div class="card"><b>{len(data)}</b>rows</div>{cards}</div>
<h2>By pipeline step</h2><div class="tw"><table><thead><tr><th>Step</th><th>Name</th><th>Rows</th><th>Still open or in discussion</th></tr></thead><tbody>{step_rows}</tbody></table></div>
<h2>Where the documents are</h2><div class="tw"><table><thead><tr><th>Document</th><th>Project path</th><th>Rows</th><th>Steps</th></tr></thead><tbody>{doc_rows}</tbody></table></div>
<h2>All inputs</h2><div class="f"><input id="q" placeholder="Search text" size="28"><select id="fs"><option value="">All steps</option>{opt(steps)}</select><select id="ft"><option value="">All types</option>{opt(types)}</select><select id="fo"><option value="">All owners</option>{opt(owners)}</select><select id="fst"><option value="">All statuses</option>{opt(['Open', 'In discussion', 'Answered', 'Accepted as recommended', 'Not needed', 'Deferred'])}</select><span id="n" class="s"></span></div>
<div class="tw"><table id="t"><thead><tr><th>ID</th><th>Step</th><th>Type</th><th>Item</th><th>Recommended</th><th>Who gives it</th><th>Where to find it</th><th>Status</th></tr></thead><tbody>{body}</tbody></table></div>
<script>const q=document.getElementById('q'),a={{s:document.getElementById('fs'),t:document.getElementById('ft'),o:document.getElementById('fo'),st:document.getElementById('fst')}};function f(){{let c=0;document.querySelectorAll('#t tbody tr').forEach(r=>{{const ok=(!a.s.value||r.dataset.step==a.s.value)&&(!a.t.value||r.dataset.type==a.t.value)&&(!a.o.value||r.dataset.owner==a.o.value)&&(!a.st.value||r.dataset.status==a.st.value)&&(!q.value||r.innerText.toLowerCase().includes(q.value.toLowerCase()));r.style.display=ok?'':'none';if(ok)c++;}});document.getElementById('n').textContent=c+' shown';}}[q,a.s,a.t,a.o,a.st].forEach(e=>e.addEventListener('input',f));f();</script></main></body></html>"""
open(HT, 'w', encoding='utf-8').write(page)
print('rows', len(data), 'steps', {s: cnt(lambda r, s=s: r[1] == s) for s in steps}, 'kept answers', len(keep))
import shutil
os.makedirs(os.path.join(ROOT, 'docs', 'TeamInput'), exist_ok=True)
for f in (XL, HT): shutil.copy2(f, os.path.join(ROOT, 'docs', 'TeamInput', os.path.basename(f)))
print('publish copy written to docs/TeamInput')
