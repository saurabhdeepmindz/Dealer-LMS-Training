"""Builds the epic assignment map (S16 step 2) and checks it: every feature FR-001..FR-056 once, every wireframe once."""
import json, re, collections, markdown
D = 'D:/Saurabh Verma/COE/Dealer-LMS-Training/docs/'
m = json.load(open(D + 'FRD/DealerLMS_FRD.master.json', encoding='utf-8'))
fr_title = {s['fr_ids'][0]: (s['title'], len(s['requirements']), s['module']) for s in m['sections']}
wf = {w['id']: w['title'] for w in m['structure']['wireframes']}
# (id, name, IA/role, FR list, wireframes, note)
E = [
 ('EPIC-PLT-01','Security baseline (shared controls)','Platform (all roles)',['FR-009'],[],'Built first; every other epic reuses it. Criteria AC-SEC-PLT-01 to 62 from the secure coding baseline.'),
 ('EPIC-PLT-02','Platform foundation, rollout and monitoring','Platform',['FR-008','FR-010'],[],'Environments, deployment, health, performance and availability targets.'),
 ('EPIC-STF-01','Staff sign-in, roles and permissions','Platform and tenant administrators',['FR-014'],['WF-41','WF-25','WF-39'],''),
 ('EPIC-TNT-01','Tenant onboarding and lifecycle','Platform administrator',['FR-001','FR-002'],['WF-42','WF-43','WF-44'],''),
 ('EPIC-TNT-02','Models, avatar mapping, limits and usage metering','Platform administrator, tenant administrator',['FR-005','FR-006'],['WF-45','WF-46','WF-38'],''),
 ('EPIC-TEN-01','Branding and programme settings','Tenant administrator',['FR-004'],['WF-33','WF-34'],''),
 ('EPIC-TEN-02','Dealers, QR codes and access channels','Tenant administrator',['FR-003','FR-007'],['WF-35'],'Kiosk, phone and WhatsApp channels; dealer screens of the dealer role are a later phase (D-D1).'),
 ('EPIC-TEN-03','Results: dashboard, customers, certificates register and summaries','Tenant administrator',['FR-042','FR-043','FR-044'],['WF-26','WF-36','WF-37'],''),
 ('EPIC-CNT-01','Stages and lessons content','Content owner',['FR-045'],['WF-27','WF-28'],''),
 ('EPIC-CNT-02','Quiz question bank and import','Content owner',['FR-048'],['WF-29','WF-30','WF-40'],'Review, approval and publishing rules are drawn on the same screens.'),
 ('EPIC-CNT-03','Assistant knowledge: approved answers, vehicle information and review of unanswered questions','Content owner, tenant administrator',['FR-046','FR-047'],['WF-31','WF-32'],'Separate code base for the chat: interface epic only.'),
 ('EPIC-CNT-04','Answer videos','Content owner',['FR-055'],['WF-48'],'The customer window only plays them (EPIC-CUS-04). Separate code base: interface epic only.'),
 ('EPIC-CUS-01','Welcome, registration, consent and code sign-in','Customer',['FR-011','FR-015'],['WF-01','WF-02','WF-03','WF-04'],''),
 ('EPIC-CUS-02','Session, idle logout, menu and system states','Customer',['FR-012','FR-013'],['WF-20','WF-21','WF-22','WF-23'],''),
 ('EPIC-CUS-03','Learning: home, stages and lesson tips','Customer',['FR-016','FR-017','FR-018','FR-019','FR-020','FR-021','FR-022'],['WF-05','WF-06','WF-07','WF-08'],'Helmet, family, hazard and reaction-time lessons are content in the same screens (no own screen).'),
 ('EPIC-CUS-04','Avatar assistant: card and conversation window','Customer',['FR-023','FR-024','FR-054','FR-056'],['WF-09','WF-10','WF-47','WF-49'],'Separate code base: interface epic only.'),
 ('EPIC-CUS-05','Assistant engine: speech, languages, answer safety rules and fallback','Customer (no screen of its own)',['FR-025','FR-026'],[],'Back-end behaviour behind EPIC-CUS-04. Separate code base: interface epic only.'),
 ('EPIC-CUS-06','Assessment: quiz, hazard check, scoring and awareness check','Customer',['FR-027','FR-028','FR-029','FR-032'],['WF-11','WF-12','WF-13','WF-14','WF-15'],''),
 ('EPIC-CUS-07','Safety Ready certificate, sharing and public check page','Customer, public',['FR-030','FR-031'],['WF-16','WF-17','WF-18','WF-19','WF-24'],''),
 ('EPIC-RWD-01','Rewards, coupons and loyalty points','Customer, dealer (later phase)',['FR-033','FR-034','FR-035','FR-036','FR-037'],[],'No screens drawn yet (later phase).'),
 ('EPIC-DLR-01','Dealer dashboard, redemption tracking and performance','Dealer (later phase)',['FR-038','FR-039','FR-040','FR-041'],[],'No screens drawn yet (D-D1).'),
 ('EPIC-INT-01','Public API, API keys and webhooks','Outside systems',['FR-049','FR-050','FR-051'],[],'Contract: docs/openapi (public.v1.json is the start).'),
 ('EPIC-INT-02','Connector framework and customer ID file import','Outside systems, tenant',['FR-052','FR-053'],[],''),
]
seen_f = collections.Counter(f for e in E for f in e[3]); seen_w = collections.Counter(w for e in E for w in e[4])
allf = [f'FR-{i:03d}' for i in range(1, 57)]
bad = [f for f in allf if seen_f[f] != 1] + [w for w in wf if seen_w[w] != 1]
assert not bad, bad
L = ['# Epic assignment map v0.1 - Dealer-LMS-Training (S16, step 2)', '',
     'Written for: the Deepmindz delivery lead, to approve before any epic is written.', '',
     f'**{len(E)} epics. {len(allf)} features ({sum(v[1] for v in fr_title.values())} requirements), {len(wf)} screens. Unassigned features: 0. Unassigned screens: 0. Features or screens in two epics: 0.**', '',
     '## 1. Why this many epics', '',
     'The skill expects 25 to 40 epics for about 50 screens. This project has 49 screens but they are small and share a few rules, and 25 features have no screen yet (rewards, dealer, outside systems, platform rules). Grouping by job gives 23 epics; none has more than 5 screens. {blue}Suggested: keep 23; do not split further.{/blue}', '',
     '## 2. Map', '', '| Epic | Name | Who | Features (requirements) | Screens | Note |', '|---|---|---|---|---|---|']
for e in E:
    fs = ', '.join(f"{f} ({fr_title[f][1]})" for f in e[3]); ws = ', '.join(e[4]) or 'none'
    L.append(f'| {e[0]} | {e[1]} | {e[2]} | {fs} | {ws} | {e[5]} |')
L += ['', '## 3. Features and where they went', '', '| Feature | Title | Requirements | Epic |', '|---|---|---|---|']
own = {f: e[0] for e in E for f in e[3]}
for f in allf: L.append(f'| {f} | {fr_title[f][0]} | {fr_title[f][1]} | {own[f]} |')
L += ['', '## 4. Screens and where they went', '', '| Screen | Title | Epic |', '|---|---|---|']
ow = {w: e[0] for e in E for w in e[4]}
for w, t in wf.items(): L.append(f'| {w} | {t} | {ow[w]} |')
L += ['', '## 5. Order of writing (suggested)', '',
      '(Within Phase 1.) 1. EPIC-PLT-01 (security baseline) - first, it is built first.', '2. Customer journey: CUS-01, 02, 03, 04, 05, 06, 07.', '3. Administration: STF-01, TNT-01, TNT-02, TEN-01, TEN-02, TEN-03.', '4. Content: CNT-01 to 04.', '5. Platform foundation PLT-02, then the later-phase epics (RWD-01, DLR-01, INT-01, INT-02) as short epics marked later phase.', '',
      '## 6. Build order decided by the owner (27 Dec 2026)', '',
      'Platform administrator and tenant screens are built later. The back-end APIs for them come first; their screens follow once the full customer functionality is developed and tested. So: **Phase 1** = customer screens (CUS-01 to CUS-07) with their APIs, plus the back-end APIs of the administration epics (STF-01, TNT-01, TNT-02, TEN-01 to TEN-03, CNT-01 to CNT-04), tested through the API contract and test data. **Phase 2** = the administration screens (WF-25 to WF-46, WF-48). Each administration epic therefore carries two parts: an API part (Phase 1) and a screen part (Phase 2); stories and sub-tasks are tagged with the phase. Later-phase epics (RWD, DLR, INT) stay after both.', '',
      '## 7. Conversation chat: separate code base (owner, 27 Dec 2026)', '',
      'The conversation chat (avatar assistant) comes from a separate code base that the owner will provide. It is **not developed in this project for now**. Affected epics: EPIC-CUS-04 (card and window), EPIC-CUS-05 (assistant engine), EPIC-CNT-03 (assistant knowledge, review of unanswered), EPIC-CNT-04 (answer videos). They stay in the map so that every requirement keeps an owner, but they are written as **interface epics**: what the platform gives the chat (sign-in context, tenant settings, content, limits, audit) and what it expects back. No stories or sub-tasks to build the chat itself until the code base arrives. The assistant security controls (prompt-injection check, gap G9) wait with it.', '',
      '## 8. Points to decide', '',
      '- **E-1** Each requirement of a feature stays in one epic (the feature is the unit). Where a screen shows more than one feature (for example WF-31, Assistant settings, shows five), the screen goes to one epic and the others list it as a dependency. {blue}Suggested: accept.{/blue}',
      '- **E-2** Later-phase epics (RWD-01, DLR-01, INT-01, INT-02) are written short (no screens, no pictures) so that every requirement has an epic; stories wait for their phase. {blue}Suggested: accept.{/blue}',
      '- **E-3** WF-31 (Assistant settings) sits in EPIC-CNT-03 although a tenant administrator uses it; its limits part belongs to EPIC-TNT-02. {blue}Suggested: accept.{/blue}',
      '- **E-4** Module codes for folders under `docs/modules/`: PLT, STF, TNT, TEN, CNT, CUS, RWD, DLR, INT. {blue}Suggested: accept.{/blue}', '']
t = '\n'.join(L)
open('../EPIC-ASSIGNMENT-MAP-v0.1.md', 'w', encoding='utf-8').write(t)
h = markdown.markdown(re.sub(r'\{blue\}(.*?)\{/blue\}', r'<span class="b">\1</span>', t), extensions=['tables'])
open('../EPIC-ASSIGNMENT-MAP-v0.1.html', 'w', encoding='utf-8').write('<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Epic assignment map v0.1</title><style>body{font:15px/1.5 Inter,Arial,sans-serif;max-width:1200px;margin:24px auto;padding:0 16px;color:#222}table{border-collapse:collapse;width:100%;margin:12px 0}td,th{border:1px solid #ccc;padding:6px 8px;vertical-align:top;font-size:13px}th{background:#f3f3f3;text-align:left}.b{color:#1f4fd8}h1{color:#E31B22}</style></head><body>' + h + '</body></html>')
print('ok', len(E))
