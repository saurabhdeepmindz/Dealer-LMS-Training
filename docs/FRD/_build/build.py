"""Builds the Dealer-LMS-Training FRD master from the content files (first run, document-based).
Run from docs/FRD/_build:  python build.py     - rebuilds docs/FRD/DealerLMS_FRD.master.json from scratch."""
import os, sys, importlib
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.abspath(os.path.join(HERE, '..'))
SKILL = r'D:\Saurabh Verma\NewPresales\Skills\Project-Skills\FRD-Template\frd-from-transcript-v2'
S = os.path.join(SKILL, 'scripts')
sys.path.insert(0, S); sys.path.insert(0, HERE)
from frd_model import Master
import content_a, content_b, content_c
import changes_v03 as CH
from queries import QUERIES

P = os.path.join(OUT, 'DealerLMS_FRD.master.json')
if os.path.exists(P): os.remove(P)

D1 = 'October 2026'                      # customer deck
D2 = 'Tue, 15 Dec 2026, 09:35 IST'       # team feature list (updated)
D3 = 'Tue, 15 Dec 2026, 08:04 IST'       # technology stack
D4 = 'Tue, 15 Dec 2026, 12:00 IST'       # product-owner clarifications

m = Master.new({
    'project': 'Dealer-LMS-Training', 'module': 'Dealer-LMS-Training - Phase 1 Feature Requirements',
    'module_long': 'Multi-tenant Learning and Road-safety Training Platform for Automotive Dealers - Functional Requirements and Feature List',
    'system': 'Dealer-LMS-Training platform (first programme: Suraksha Mitra, Drive Safe kiosk and QR phone access)', 'client': 'Hero MotoCorp', 'vendor': 'Deepmindz',
    'author': 'Deepmindz presales', 'layman': True, 'date': D4,
    'jargon_terms': ['API', 'APIs', 'REST', 'JWT', 'RBAC', 'OTP', 'SMS', 'JSON', 'webhook', 'webhooks', 'tenant', 'tenants', 'multi-tenant', 'connector', 'connectors',
                     'ECS', 'AWS', 'S3', 'CDN', 'CloudFront', 'CloudWatch', 'BullMQ', 'Redis', 'PostgreSQL', 'NestJS', 'Next.js', 'Jenkins', 'DPDP', 'OEM', 'LMS',
                     'hash', 'token', 'tokens', 'queue', 'queues', 'p95', 'latency'],
}, path=P)
m.meta['layout'] = 'modules'
m.meta['client_short'] = 'Hero'
m.meta['client_queries_section'] = True
m.meta['timezone'] = 'IST'
m.meta['status'] = 'For Review'
m.meta['offering_matrix'] = False
m.meta['product_type'] = 'platform'
m.meta['multi_tenant'] = True
m.meta['first_tenant'] = 'Hero MotoCorp (programme: Suraksha Mitra)'
m.meta['public_api'] = 'Yes, in future (API-first from Phase 1)'
m.meta['hierarchy'] = 'Platform owner (Deepmindz) > Tenant (OEM, first: Hero MotoCorp) > Dealer > Customer'
m.meta['jargon_allow'] = []

# ------------------------------------------------------------------ sessions (document-based: each source document is a session)
m.add_session({'id': '01', 'kind': 'document', 'date': D1, 'meeting_date': D1, 'span': 'Suraksha Mitra - Dealer Safety Hero, v1.3 (customer presentation)',
               'source': 'Suraksha_Mitra_Dealer_Safety_Hero_v1.3_PharynxAI.pdf: scope, modules, rewards, phases, targets, safe-by-design rules (Phase 1 used; Phases 2 and 3 noted as out of scope)',
               'speakers': 'Customer presentation (document)'})
m.add_session({'id': '02', 'kind': 'document', 'date': D2, 'meeting_date': D2, 'span': 'Functional features proposed by the team',
               'source': 'FunctionalFeatures-Team.docx: eight feature areas and content management', 'speakers': 'Deepmindz team (document)'})
m.add_session({'id': '03', 'kind': 'document', 'date': D3, 'meeting_date': D3, 'span': 'Proposed technology stack',
               'source': 'Proposed Technology Stack.docx: Next.js, NestJS, PostgreSQL, Redis, JWT / RBAC, AWS (ECS, ALB, S3, Secrets Manager, CloudWatch, CloudFront), Jenkins, BullMQ',
               'speakers': 'Deepmindz team (document)'})
m.add_session({'id': '04', 'kind': 'document', 'date': D4, 'meeting_date': D4, 'span': 'Product-owner clarifications: platform, tenants, hierarchy, configuration',
               'source': 'Product owner (chat): the product is a multi-tenant platform for many OEMs with public APIs; hierarchy Deepmindz > OEM > dealers; coupons, rewards, SMS, WhatsApp, vehicle and learning content provided by the tenant; hosting and AI vendors by Deepmindz; AI model and avatar configurable per tenant; Channels, Deployment and Non-functional are sections not modules',
               'speakers': 'Product owner, Deepmindz; Deepmindz presales'})
m.d['history'].append({'version': '0.1', 'date': D4, 'author': 'Deepmindz presales',
                       'summary': 'Initial draft from the customer deck, the team feature list, the technology stack and the product-owner clarifications: Phase 1 only, 53 features in 10 modules.', 'session': '04'})

m.d['intro'] = {
    'purpose': 'This document lists the functional requirements of Dealer-LMS-Training, a multi-tenant platform that Deepmindz is developing so that automotive manufacturers (OEMs) can teach, assess and reward their end customers through their dealers. The first tenant is Hero MotoCorp, whose programme Suraksha Mitra is a self-service road-safety friend at every Hero dealer. The document is written for business readers: each feature has a plain-language explanation with an example, and the exact requirements follow.',
    'notes': ['Note: Dealer-LMS-Training is a platform, not a one-customer application. Hero MotoCorp is its first tenant. Everything specific to Hero (the programme name, the Hero GoodLife loyalty programme, the safety line, the six vehicle models, the reward values) is configuration or content of that tenant. The levels are: platform owner (Deepmindz), tenant (an OEM), dealer, and customer.',
              'Note: The platform will be API-first, so that other learning systems can also use it in future. The customer presentation does not mention multi-tenancy or the public API; these were stated by the product owner on Tue, 15 Dec 2026 (Session 04).',
              'Note: Dates carry the weekday and the time (IST). Text in black is stated in the sources or by the product owner; text in blue is suggested by Deepmindz for the tenant to confirm.'],
    'scope': ['In scope, Phase 1 (build from November 2026, live on 4 January 2027): all nine learning modules in learn formats, English and Hindi content, the assistant in English, Hindi and Hinglish, sign-in with Customer ID and one-time code, kiosk and phone access, assessment and certificate, rewards and coupons, the dealer console, the tenant administration dashboard, content management, the tenant hierarchy and per-tenant configuration, and the API and connectors.',
              'First rollout (Hero): 5 large dealers with Drive Safe screens and 15 small dealers with QR posters, all in Gurugram, with 5 control dealers that are only measured.',
              'Out of scope: Phase 2 (points and levels, badges, streaks, mini-games, leagues, more languages, NCR rollout) and Phase 3 (riding simulator, coaching by camera, simulator on phones); a live link to the dealer system (a daily Customer ID file is used first); opening the API to outside parties (built and documented in Phase 1, opened later).'],
    'source_note': 'The customer deck lists commercial benefits, market statistics and a project plan; only what shapes the product is used here.',
}

D = [('Platform owner', 'Deepmindz, which builds and runs the platform and lets many manufacturers use it.'),
     ('Tenant', 'One manufacturer (OEM) using the platform, for example Hero MotoCorp. Each tenant has its own dealers, customers, content, rewards and settings, kept apart from every other tenant.'),
     ('Dealer', 'A dealership of a tenant where customers buy and collect their vehicle. A dealer is either a large dealer with a Drive Safe screen or a small dealer with a QR poster.'),
     ('Customer', 'The person who bought a vehicle and uses the programme to learn; identified by a Customer ID.'),
     ('Customer ID', 'The number a dealer holds for each buyer. It is used to sign in and to keep the customer\'s progress.'),
     ('Drive Safe kiosk', 'A large screen in a dealer showroom with voice and touch, where customers use the programme.'),
     ('QR poster', 'A poster at a dealer\'s counter or lounge. Scanning its code opens the programme on the customer\'s own phone.'),
     ('Suraksha Mitra', 'Hero\'s name for its programme and its friendly assistant. Other tenants choose their own names.'),
     ('Module', 'One part of the learning programme, such as Safety tips. There are nine modules in three pillars: Awareness, Education and Assessment.'),
     ('Pillar', 'A group of modules: Awareness (understand the risks), Education (practise and ask), Assessment (prove it).'),
     ('Assistant (Ask Me Anything)', 'The part of the programme that answers a customer\'s road-safety question by voice or text, using only approved answers.'),
     ('Approved answer', 'An answer written and signed off by the tenant\'s safety team. The assistant may give only approved answers.'),
     ('Avatar', 'The animated character that greets and guides the customer. Its look and voice can be different for each tenant.'),
     ('Reward tier', 'One of three stages of the programme (Awareness, Awareness and Education, all three pillars with the assessment passed), each with a reward the tenant defines.'),
     ('Coupon', 'A reward that a customer redeems at a dealer. Each has a signed code and can be used once.'),
     ('Safety Ready certificate', 'The certificate issued when a customer finishes all three pillars; each tenant can name it.'),
     ('Dealer console', 'The web pages where a dealer sees its customers, coupons and questions, and redeems coupons.'),
     ('Content owner', 'The person at a tenant who approves the learning content and the approved answers.'),
     ('Connector', 'A replaceable link to an outside service such as text messages, WhatsApp, a loyalty programme, or speech and answer services.'),
     ('Public API', 'A documented way for other systems to use the platform. It is built from Phase 1 and opened to outside parties in future.'),
     ('Control dealer', 'A dealer that does not get the programme in the pilot and is measured for comparison.'),
     ('Safety score', 'A monthly figure for each dealer built from how many customers used and finished the programme.'),
     ('Hero GoodLife', 'Hero MotoCorp\'s loyalty programme; points earned in the programme are credited to it.'),
     ('One-time code (OTP)', 'A short code sent by text message to prove it is the customer signing in.'),
     ('Phase', 'Phase 1 is the build for 4 January 2027. Phases 2 and 3 are outside this document.')]
D = CH.defs(D)
CH.intro(m)
for t, mean in D: m.add_definition(t, mean, '04' if t in ('Platform owner', 'Tenant', 'Connector', 'Public API') else '01')

st = m.structure()
st['bands'] = [
    {'id': 'B1', 'name': 'Platform and tenancy', 'scope': 'Phase 1', 'note': 'How tenants, dealers, settings, channels and delivery are set up and run.'},
    {'id': 'B2', 'name': 'Customer journey', 'scope': 'Phase 1', 'note': 'Sign-in, learning, the assistant, assessment and rewards.'},
    {'id': 'B3', 'name': 'Dealer and tenant operations', 'scope': 'Phase 1', 'note': 'Dashboards, reports and content management.'},
    {'id': 'B4', 'name': 'Integration', 'scope': 'Phase 1 built; public later', 'note': 'API, webhooks, connectors and the customer file.'}]
ACT = [('A1', 'Platform Administrator', 'User', 'Deepmindz staff who set up tenants, limits, and the model and avatar mapping.', 'stated', '04'),
       ('A2', 'Tenant Administrator', 'User', 'The manufacturer\'s administrator: dealers, settings, rewards, coupons, reports and keys.', 'stated', '04'),
       ('A3', 'Content Owner', 'User', 'The manufacturer\'s person who reviews and approves content and approved answers.', 'stated', '01'),
       ('A4', 'Dealer Administrator', 'User', 'The dealer manager who sees dealer figures and its coupons.', 'stated', '02'),
       ('A5', 'Dealer Staff', 'User', 'Dealership staff who redeem coupons at billing and see unanswered questions.', 'stated', '02'),
       ('A6', 'Customer', 'User', 'The vehicle buyer who signs in with Customer ID and a one-time code and uses the programme on the kiosk or the phone.', 'stated', '01'),
       ('A7', 'Third-party System', 'External party', 'Another learning or business system that uses the platform through the API (from a later phase).', 'stated', '04'),
       ('A8', 'Connected Services', 'System', 'Text message, WhatsApp, loyalty, speech and answer services plugged in as connectors.', 'analyst', None)]
ACT = CH.actors(ACT)
for i, n, ty, no, stt, ses in ACT:
    a = m.add_item('actors', {'id': i, 'name': n, 'type': ty, 'notes': no}, session=ses, ts='Product owner, Session 04' if ses == '04' else '', status=stt)
    a['login'] = i in ('A1', 'A2', 'A3', 'A4', 'A5', 'A6')
MODS = [('M001', 'Platform, Tenancy and Delivery', 'B1', 'Tenants, dealers, per-tenant settings and avatar mapping, limits, access channels, rollout, security and performance.', 'In scope - Phase 1', 'stated'),
        ('M002', 'Identity and Access', 'B2', 'Customer sign-in, kiosk idle logout, shared progress, staff roles and consent.', 'In scope - Phase 1', 'stated'),
        ('M003', 'Learning Experience', 'B2', 'Safety tips, helmet tips, vehicle safety, family story, hazard scenarios, reaction and stopping distance, progress.', 'In scope - Phase 1', 'stated'),
        ('M004', 'AI Avatar and Assistant', 'B2', 'The avatar, Ask Me Anything, speech and languages, and the safety rules for answers.', 'In scope - Phase 1', 'stated'),
        ('M005', 'Assessment and Certification', 'B2', 'Quiz, hazard perception check, results, certificate, WhatsApp sharing and awareness check.', 'In scope - Phase 1', 'stated'),
        ('M006', 'Rewards and Coupons', 'B2', 'Reward tiers, coupon definition and issue, redemption at the dealer, loyalty points.', 'In scope - Phase 1', 'stated'),
        ('M007', 'Dealer Console', 'B3', 'Funnel, coupon tracking, unanswered questions and the safety score for a dealer.', 'In scope - Phase 1', 'stated'),
        ('M008', 'Tenant Administration Dashboard', 'B3', 'All dealers, participation, reports and customer summaries for the manufacturer.', 'In scope - Phase 1', 'stated'),
        ('M009', 'Content Management', 'B3', 'Learning content, approved answers, vehicle data, review and publishing.', 'In scope - Phase 1', 'stated'),
        ('M010', 'Public API and Integrations', 'B4', 'The API and its keys, webhooks, connectors and the customer file.', 'In scope - Phase 1 (public opening later)', 'stated')]
MODS = CH.mods(MODS)
for i, n, b, pu, sc, stt in MODS:
    m.add_item('modules', {'id': i, 'name': n, 'band': b, 'purpose': pu, 'scope': sc}, session='04', ts='Product owner, Session 04', status=stt)

import re
def lay(t):
    # layman text speaks of the manufacturer, not of tenants or connectors
    for a, b in [('tenant\'s', 'manufacturer\'s'), ('tenants', 'manufacturers'), ('tenant', 'manufacturer'), ('Tenant', 'Manufacturer'), ('connectors', 'plug-ins'), ('connector', 'plug-in')]:
        t = t.replace(a, b)
    return t


FEATURES = content_a.FEATURES + content_b.FEATURES + content_c.FEATURES
CH.features(FEATURES)
SEC = {}
for i, f in enumerate(FEATURES):
    no = 3 + i
    SEC[f['fr']] = no
    ov = [({'kind': 'note', 'text': t} if t.startswith('Note:') else {'text': t}) for t in f['ov']]
    reqs = []
    for k, r in enumerate(f['reqs'], 1):
        d = dict(r); d['id'] = f"{f['fr']}.{k}"; reqs.append(d)
    sec = {'no': no, 'fr_ids': [f['fr']], 'title': f['title'], 'module': f['mod'], 'overview': ov,
           'layman': [{'lead': '', 'explanation': lay(f['expl']), 'example': lay(f['ex'])}], 'requirements': reqs, 'tables': [f['table']] if f.get('table') else []}
    m.add_section(sec)

# ------------------------------------------------------------------ screens and integrations (wireframes follow in step S02)
SCR = [('S01', 'Tenant List and Create Tenant', 'M001', 'The platform administrator sees tenants and creates or suspends them.', ['FR-001', 'FR-002']),
       ('S02', 'Model and Avatar Mapping', 'M001', 'Map a tenant to the platform default or its own models and avatar.', ['FR-005']),
       ('S03', 'Tenant Limits and Usage', 'M001', 'Limits, switches and usage of a tenant.', ['FR-006']),
       ('S04', 'Dealers', 'M001', 'The tenant administrator manages dealers and groups.', ['FR-003']),
       ('S05', 'Tenant Settings', 'M001', 'Programme name, languages, modules, pass marks and idle time.', ['FR-004']),
       ('S06', 'Users and Roles', 'M002', 'Invite and manage staff users and roles.', ['FR-014']),
       ('S07', 'Welcome and Sign-in', 'M002', 'The customer\'s welcome, Customer ID and code.', ['FR-011', 'FR-012', 'FR-023']),
       ('S08', 'Programme Map', 'M003', 'The customer\'s nine modules, progress and next step.', ['FR-022']),
       ('S09', 'Learning Module Pages', 'M003', 'Safety tips, helmet tips, vehicle safety, family story, hazard scenarios, reaction test.', ['FR-016', 'FR-017', 'FR-018', 'FR-019', 'FR-020', 'FR-021']),
       ('S10', 'Ask Me Anything', 'M004', 'Ask a question by voice or text and hear the approved answer.', ['FR-024', 'FR-025']),
       ('S24', 'Avatar Conversation Window', 'M004', 'The avatar window: suggested questions, microphone, answer videos, transcript and waiting messages.', ['FR-054', 'FR-055', 'FR-056']),
       ('S11', 'Quiz and Hazard Check', 'M005', 'The timed quiz and the hazard perception check, and the results.', ['FR-027', 'FR-028', 'FR-029']),
       ('S12', 'Certificate and Rewards', 'M005', 'The certificate, its sharing, and the coupons earned.', ['FR-030', 'FR-031', 'FR-033', 'FR-035']),
       ('S13', 'Coupon Definition', 'M006', 'Define coupons and reward tiers.', ['FR-033', 'FR-034']),
       ('S14', 'Redeem Coupon', 'M006', 'The dealer staff redeems a coupon.', ['FR-036']),
       ('S15', 'Dealer Dashboard', 'M007', 'Funnel, coupons, unanswered questions and the safety score.', ['FR-038', 'FR-039', 'FR-040', 'FR-041']),
       ('S16', 'Tenant Dashboard', 'M008', 'Participation, dealer ranking and pilot against control.', ['FR-042']),
       ('S17', 'Reports and Summaries', 'M008', 'Completion, assessment and reward reports, and WhatsApp summaries.', ['FR-043', 'FR-044']),
       ('S18', 'Content Library and Review Queue', 'M009', 'Content, approved answers, vehicle models, review and publishing.', ['FR-045', 'FR-046', 'FR-047', 'FR-048']),
       ('S19', 'API Keys, Webhooks and Connectors', 'M010', 'Keys, event addresses and connector settings, and the customer file import.', ['FR-050', 'FR-051', 'FR-052', 'FR-053']),
       ('S20', 'Menu', 'M003', 'Language, profile, my progress and exit.', ['FR-023']),
       ('S21', 'Session Timeout', 'M002', 'The "Are you still there?" notice and the session-ended screen.', ['FR-012']),
       ('S22', 'Messages and States', 'M003', 'Error, offline, empty and slow-network messages the customer can meet.', ['FR-022']),
       ('S23', 'Certificate Check Page', 'M005', 'The public page where anyone scans the code and sees whether a certificate is genuine.', ['FR-030'])]
SCR = CH.screens(SCR)
for i, n, mod, pu, fr in SCR:
    m.add_item('screens', {'id': i, 'name': n, 'module': mod, 'purpose': pu + ' Wireframe to follow in step S02.', 'fr_ids': fr}, status='analyst')
INT = [('I01', 'Text message service (tenant-provided)', 'Out of the platform (one-time codes)', 'M010', ['FR-011', 'FR-052'], 'Sends the sign-in code to the customer.', 'A customer asks for a code.', 'OI-004'),
       ('I02', 'WhatsApp channel (tenant-provided)', 'Out of the platform (certificate, summaries)', 'M010', ['FR-031', 'FR-044', 'FR-052'], 'Delivers the certificate and progress messages with consent.', 'The customer shares the certificate, or a summary is due.', ''),
       ('I03', 'Loyalty programme (Hero GoodLife first)', 'Out of the platform (points credit)', 'M010', ['FR-037', 'FR-052'], 'Credits points when a tier is earned; credited once.', 'A points reward is earned.', ''),
       ('I04', 'Tenant customer file', 'Into the platform (daily file)', 'M010', ['FR-053'], 'Customer ID, name, phone, vehicle model and dealer.', 'Once a day.', ''),
       ('I05', 'Speech and answer services (Deepmindz-provided)', 'Both ways', 'M010', ['FR-005', 'FR-024', 'FR-025'], 'Turns speech into text, finds the approved answer and speaks it.', 'The customer asks a question.', 'OI-002'),
       ('I06', 'Third-party learning systems', 'Both ways (public API, later)', 'M010', ['FR-049', 'FR-050', 'FR-051'], 'Reads progress, starts assessments, receives events.', 'Another system calls the API.', 'OI-003')]
INT = CH.ints(INT)
for i, sy, di, mod, frs, da, tr, oi in INT:
    d = {'id': i, 'system': sy, 'direction': di, 'module': mod, 'fr_ids': frs, 'data': da, 'trigger': tr}
    if oi: d['oi'] = oi
    m.add_item('integrations', d, status='depends' if oi else 'analyst')

# ------------------------------------------------------------------ open issues
OI = [('OI-001', 'High', 'The way tenants are kept apart (separate records in shared storage, or more separation for some tenants) is decided in the design stage; the rule that tenants are isolated is fixed. Bears on FR-001 and FR-009.', 'Deepmindz presales', '04'),
      ('OI-002', 'Medium', 'The catalogue of answer engines, speech services and avatars, their quality tiers and costs, and the default set are not yet fixed. The choice is made by Deepmindz. Bears on FR-005 and FR-025.', 'Deepmindz presales', '04'),
      ('OI-003', 'Medium', 'When and on what terms the API is opened to outside learning systems is not decided. It is built and documented from Phase 1. Bears on FR-049 and FR-050 (Q-018).', 'Deepmindz presales', '04'),
      ('OI-004', 'Medium', 'What happens to a customer who is not on the daily file (for example a delivery made today) is not decided. Bears on FR-011 and FR-053 (Q-007).', 'Hero MotoCorp - to be named', '04'),
      ('OI-005', 'Medium', 'Retention of progress and who holds the consent record are not decided. Bears on FR-013 and FR-015 (Q-009).', 'Hero MotoCorp - to be named', '04'),
      ('OI-006', 'Low', 'Whether a coupon may be redeemed at any dealer of the tenant or only at the one it was issued by is a tenant choice to be confirmed (Q-002).', 'Hero MotoCorp - to be named', '04'),
      ('OI-007', 'Low', 'The wireframes of the screens are not yet drawn; they are step S02 of the pipeline. Section Screens lists the screens with their requirements.', 'Deepmindz presales', '04')]
OI = CH.issues(OI)
for i, pr, d, ow, se in OI: m.add_issue({'id': i, 'priority': pr, 'description': d, 'owner': ow, 'session': se})

QUERIES = CH.queries(QUERIES)
for q in QUERIES:
    q = dict(q); ans = q.pop('answer', None); q['session'] = '06' if q['source'] in ('MVP scope PDF', 'Product owner, 25 Dec 2026') and not ans else '04'; q.setdefault('needed_by', 'FRD sign-off')
    qd = m.add_client_query(q)
    if ans:
        m.answer_client_query(qd['id'], ans, session='06' if ('Dec 2026)' in ans and ('24 Dec' in ans or '25 Dec' in ans)) else '04')

AIS = [('AI-001', 'Name the content owner and confirm the 48-hour review for content and approved answers', 'Hero MotoCorp - to be named', '', 'Deck p.18'),
       ('AI-002', 'Send the list of the 5 large, 15 small and 5 control dealers in Gurugram, with codes and managers', 'Hero MotoCorp - to be named', '', 'Deck p.18'),
       ('AI-003', 'Send the pictures and safety information for the six vehicle models, and the first set of approved answers', 'Hero MotoCorp - to be named', '', 'Team features s.7'),
       ('AI-004', 'Draw the screens (wireframes) of the platform and the customer, dealer and administrator roles (step S02)', 'Deepmindz presales', '', 'Product owner, Session 04'),
       ('AI-005', 'Confirm the catalogue of answer engines, speech services and avatars and the platform default set', 'Deepmindz presales', '', 'Product owner, Session 04')]
AIS = CH.actions(AIS)
for i, task, ow, due, ts in AIS: m.add_action_item({'id': i, 'task': task, 'owner': ow, 'session': '06' if i >= 'AI-006' else '04', 'ts': ts, 'due': due})

for f in FEATURES:
    if not f.get('table') or f.get('na'): m.set_empty(SEC[f['fr']], 'screen_fields', 'na', reason=f['na'])

try:
    stage2 = importlib.import_module('stage2')
except ModuleNotFoundError:
    stage2 = None
if stage2:
    stage2.apply(m, SEC)
    CH.finish(m)
    import changes_v04 as CH4
    CH4.apply(m)
    import changes_v05 as CH5
    CH5.apply(m)
    import changes_v06 as CH6
    CH6.apply(m)
    import changes_v07 as CH7
    CH7.apply(m)
    import changes_v08 as CH8
    CH8.apply(m)
else:
    for mod in m.modules_in_order():
        m.set_empty(mod['id'], 'workflows', 'tbc', reason='workflows are drawn after the feature list is approved', oi='OI-007')
        if not [x for x in st['screens'] if x['module'] == mod['id']]:
            m.set_empty(mod['id'], 'screens', 'na', reason='this module works behind the screens and through the API.')
        if mod['id'] != 'M010':
            m.set_empty(mod['id'], 'integrations', 'na', reason='no integration other than those in M010.')
    for k in ('overall_use_case', 'overall_integration', 'overall_actor', 'overall_ia', 'overall_business', 'so_concept', 'so_ecosystem', 'so_statechart'):
        m.set_empty('document', k, 'tbc', reason='drawn after the feature list is approved', oi='OI-007')
    for a in ('A1', 'A2', 'A3', 'A4', 'A5', 'A6'):
        m.set_empty(a, 'ia', 'tbc', reason='drawn after the feature list is approved', oi='OI-007')
m.set_empty('document', 'appendix_a', 'none')
m.set_empty('document', 'appendix_d', 'na', reason='the sources are a customer presentation and team documents for a product still to be built, not a signed baseline; additions made for the platform (tenancy, configuration, API, connectors) are marked as suggested.')
m.save()
print('master written', P, m.index()['next_fr_family'] - 1, 'feature families')
