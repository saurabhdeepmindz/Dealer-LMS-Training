"""S02: register the wireframes in the FRD master, render the pages and check them.
Run AFTER run_all.py (which rebuilds the master from scratch):   python _build/wf.py
Screens are drawn in docs/FRD/wireframes-src/screens/WF-nn.jsx; this file holds the screen list."""
import os, sys, subprocess
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.abspath(os.path.join(HERE, '..'))
SK = r'D:\Saurabh Verma\NewPresales\Skills\Project-Skills'
S = SK + r'\screen-mockups\scripts'; F = SK + r'\FRD-Template\frd-from-transcript-v2\scripts'
sys.path.insert(0, S)
from project import Project
P = os.path.join(OUT, 'DealerLMS_FRD.master.json')
VER = os.environ.get('FRD_VER', 'v3')
m = Project.load(P); st = m.structure()
# S09 (26 Dec 2026): IA <-> role map and stable high-fidelity codes
_HF = {'V05': ('PLT', ['A1']), 'V06': ('TEN', ['A2']), 'V07': ('CNT', ['A3']), 'V08': ('DLR', ['A4', 'A5']), 'V09': ('CUS', ['A6'])}
for _v in st.get('visuals', []):
    if _v.get('kind') == 'ia' and _v['id'] in _HF:
        _v['hf_code'], _v['roles'] = _HF[_v['id']]; _v.setdefault('ia_kind', 'signin')
st['wireframes'] = []; st['customer_queries'] = []
st['wireframe_pages'] = {
    'base_url': 'https://dealer-lms-training-sow.vercel.app/FRD/wireframes', 'src': 'wireframes-src',
    'product': {'name': 'Suraksha Mitra', 'sub': 'Dealer-LMS-Training', 'host': 'app.example.com'},
    'chips': ['Phone first', 'Tablet, web and kiosk (1440)'], 'project_key': 'dlms',
    'group_icons': {'Start': 'log-in', 'Learn': 'book-open', 'Ask': 'message-circle', 'Assess and reward': 'award',
                    'Network': 'building-2', 'Tenants': 'building', 'Platform': 'sliders-horizontal', 'Results': 'bar-chart-3', 'Content': 'files', 'Integration': 'plug'}}

C, A = 'A6', 'A2'
# (id, title, ia list, group, url, headline, kind)
CUST = [
 (1, 'Welcome', [['V09', '#login'], ['V09', 'Welcome and Sign-in']], 'Start', 'welcome', 'The first screen: the assistant greets the customer and invites them to start.'),
 (2, 'Registration (name and mobile number)', [['V09', 'Welcome and Sign-in']], 'Start', 'register', 'The customer gives a name and mobile number and agrees to the terms.'),
 (3, 'Consent', [['V09', 'Welcome and Sign-in']], 'Start', 'consent', 'What the customer agrees to, in short and in full.'),
 (4, 'Enter the code', [['V09', 'Welcome and Sign-in']], 'Start', 'otp', 'The customer types the 6-digit code sent to their phone.'),
 (5, 'Home: the three stages', [['V09', '#dashboard'], ['V09', 'Programme Map']], 'Learn', 'home', 'Three stages, with the next step highlighted.'),
 (6, 'Lesson tip (Awareness)', [['V09', 'Learning Module Pages']], 'Learn', 'lesson-awareness', 'One short tip at a time, with a picture and the assistant reading it.'),
 (7, 'Lesson tip (Education: know your bike)', [['V09', 'Learning Module Pages']], 'Learn', 'lesson-education', 'A tip about the customer\'s own vehicle.'),
 (8, 'Stage complete', [['V09', 'Programme Map']], 'Learn', 'stage-complete', 'A stage is finished and the next one opens.'),
 (9, 'Assistant card expanded', [['V09', 'Ask Me Anything']], 'Ask', 'assistant', 'The assistant card opened to show the guide and the conversation.'),
 (10, 'Avatar conversation window', [['V09', 'Ask Me Anything'], ['V09', 'Avatar Conversation Window']], 'Ask', 'ask', 'The window with the avatar: suggested questions, microphone, answer videos, transcript and waiting messages.'),
 (49, 'How the screens grow: more questions and more stages', [['V09', 'Avatar Conversation Window'], ['V09', 'Programme Map']], 'Ask', 'avatar-scale', 'A review page that shows the suggested questions and the learning stages with 4 to 400 questions and 3 to 15 stages.'),
 (47, 'Avatar window: every state', [['V09', 'Avatar Conversation Window']], 'Ask', 'avatar-states', 'A review page with every state of the avatar window, from the first view to the error messages.'),
 (11, 'Assessment introduction', [['V09', 'Quiz and Results']], 'Assess and reward', 'assessment', 'What the quiz is, how many questions, no timer.'),
 (12, 'Quiz question', [['V09', 'Quiz and Results']], 'Assess and reward', 'quiz', 'One question at a time; skip allowed.'),
 (13, 'Review before submit', [['V09', 'Quiz and Results']], 'Assess and reward', 'review', 'Answered and skipped questions, before submitting.'),
 (14, 'Quiz result: passed', [['V09', 'Quiz and Results']], 'Assess and reward', 'passed', 'The score and the way to the certificate.'),
 (15, 'Quiz result: not passed', [['V09', 'Quiz and Results']], 'Assess and reward', 'not-passed', 'The score, what to revisit and a retry.'),
 (16, 'Certificate (phone view)', [['V09', 'Certificate']], 'Assess and reward', 'certificate', 'The Safety Ready certificate on the phone.'),
 (17, 'Certificate full view', [['V09', 'Certificate']], 'Assess and reward', 'certificate-full', 'The certificate full screen, with download.'),
 (18, 'Share the certificate', [['V09', 'Certificate']], 'Assess and reward', 'share', 'The phone\'s own share options.'),
 (19, 'Certificate not yet earned', [['V09', 'Certificate']], 'Assess and reward', 'certificate-locked', 'What is left to do before the certificate.'),
]
GAPS = [  # screens no IA screen covers yet: recorded as missing screens, drawn as proposals
 (20, 'Menu', 'Start', 'menu', 'Language, profile, my progress and exit.', 'Menu and Exit session are in the sample screens but not in the IA.', 'Wanted as drawn?'),
 (21, 'Are you still there?', 'Start', 'still-there', 'The notice 20 seconds before the session ends.', 'Idle rule: 90 s, then a 20 s notice (FR-012).', 'Are the idle times right?'),
 (22, 'Session ended', 'Start', 'session-ended', 'Shown after the session closes.', 'FR-012: the session closes and the kiosk returns to the start.', 'What does the customer see after the session ends?'),
 (23, 'Error, offline, empty and slow-network states', 'Start', 'states', 'One page of every message the customer can meet.', 'Not in the IA; needed for a phone on a weak network.', 'Any wording from Hero for these messages?'),
 (24, 'Certificate check page (public)', 'Assess and reward', 'verify', 'Anyone scans the code and sees whether the certificate is genuine.', 'FR-030: serial number, QR and a public check page.', 'What may the public page show about the customer?'),
]
ADMIN = [  # AD-01..15 -> WF-25..39, then WF-40 (import, added with the question bank 26 Dec 2026)
 (25, 'Sign in (tenant administrator)', [['V06', '#login']], 'Network', 'admin-sign-in', 'Staff sign in with user name and password.', ['A2', 'A3']),
 (26, 'Dashboard (programme progress)', [['V06', '#dashboard'], ['V06', 'Tenant Dashboard']], 'Results', 'admin-dashboard', 'How the programme is going across dealers.', ['A2']),
 (27, 'Stages and lessons list', [['V07', 'Content Library and Review Queue']], 'Content', 'admin-lessons', 'The three stages and their lessons, with status.', ['A2', 'A3']),
 (28, 'Lesson editor (text, image, English and Hindi)', [['V07', 'Content Library and Review Queue']], 'Content', 'admin-lesson-edit', 'Edit one lesson in two languages.', ['A3']),
 (29, 'Quiz question bank', [['V07', 'Content Library and Review Queue']], 'Content', 'admin-questions', 'All quiz questions with status.', ['A2', 'A3']),
 (30, 'Question editor', [['V07', 'Content Library and Review Queue']], 'Content', 'admin-question-edit', 'Edit a question, its options and the right answer.', ['A3']),
 (31, 'Assistant settings', [['V06', 'Tenant Settings']], 'Network', 'admin-assistant', 'Name, labels, standard answers and the language-model switch.', ['A2']),
 (32, 'Unanswered and language-model answers review', [['V07', 'Content Library and Review Queue']], 'Content', 'admin-review', 'Questions the assistant could not answer, and answers the language model gave.', ['A2', 'A3']),
 (33, 'Branding', [['V06', 'Tenant Settings']], 'Network', 'admin-branding', 'Logo, name, primary colour and certificate wording.', ['A2']),
 (34, 'Programme settings', [['V06', 'Tenant Settings']], 'Network', 'admin-programme', 'Pass mark, idle time, languages and unlock order.', ['A2']),
 (35, 'Dealers and QR codes', [['V06', 'Dealers']], 'Network', 'admin-dealers', 'Add dealers and print their QR codes.', ['A2']),
 (36, 'Customers and progress', [['V06', 'Reports and Summaries']], 'Results', 'admin-customers', 'Who registered, where each one is.', ['A2']),
 (37, 'Certificates register', [['V06', 'Reports and Summaries']], 'Results', 'admin-certificates', 'Every certificate issued, with its serial number.', ['A2']),
 (38, 'Usage and limits', [['V06', 'Reports and Summaries']], 'Results', 'admin-usage', 'Assistant and speech usage against the tenant limits.', ['A2']),
 (39, 'Users and roles', [['V06', 'Users and Roles']], 'Network', 'admin-users', 'Invite staff and set their roles.', ['A2']),
 (48, 'Answer videos', [['V07', 'Content Library and Review Queue']], 'Content', 'admin-answer-videos', 'The recorded answer videos, one by one or in bulk, and the suggested questions of the avatar window.', ['A2', 'A3']),
 (40, 'Import a question bank', [['V07', 'Content Library and Review Queue']], 'Content', 'admin-import-questions', 'Load questions from a spreadsheet; the file is checked before anything is saved.', ['A2', 'A3']),
]
for n, t, ia, g, url, h in CUST:
    m.add_item('wireframes', {'id': f'WF-{n:02d}', 'title': t, 'module': 'M004' if n in (10, 47, 49) else 'M003', 'ia': ia, 'access': {C: 'Full'}, 'access_stated': [C], 'batch': 1,
        'spec': {'group': g, 'url': url, 'headline': h, 'intro': h}}, status='analyst')
GAPIA = {20: 'Menu', 21: 'Session Timeout', 22: 'Session Timeout', 23: 'Messages and States', 24: 'Certificate Check Page'}
for n, t, g, url, h, why, q in GAPS:
    m.add_item('wireframes', {'id': f'WF-{n:02d}', 'title': t, 'module': 'M003', 'ia': [['V09', GAPIA[n]]], 'access': {C: 'Full'}, 'access_stated': [C], 'batch': 1,
        'spec': {'group': g, 'url': url, 'headline': h, 'intro': h}}, status='analyst')
    m.add_query({'wf': f'WF-{n:02d}', 'area': t, 'question': q, 'assumption': why})
PLAT = [  # WF-41..46: platform administrator (IA 01, V05), added 26 Dec 2026
 (41, 'Sign in (platform administrator)', [['V05', '#login']], 'Tenants', 'platform-sign-in', 'Deepmindz staff sign in with password and a one-time code.', ['A1']),
 (42, 'Tenants', [['V05', 'Tenant List and Create Tenant'], ['V05', '#dashboard']], 'Tenants', 'platform-tenants', 'Every manufacturer on the platform, with its state.', ['A1']),
 (43, 'Create a tenant', [['V05', 'Tenant List and Create Tenant']], 'Tenants', 'platform-create-tenant', 'Four steps: company, programme, first administrator, review.', ['A1']),
 (44, 'Tenant details and lifecycle', [['V05', 'Tenant List and Create Tenant']], 'Tenants', 'platform-tenant', 'One tenant: details, suspend, reactivate, offboard and the history of changes.', ['A1']),
 (45, 'Models and avatar', [['V05', 'Model and Avatar Mapping']], 'Platform', 'platform-models', 'The platform default set and each tenant\'s mapping.', ['A1']),
 (46, 'Limits and usage (all tenants)', [['V05', 'Tenant Limits and Usage']], 'Platform', 'platform-limits', 'Usage against limits for every tenant; set limits and switches.', ['A1']),
]
for n, t, ia, g, url, h, roles in ADMIN + PLAT:
    m.add_item('wireframes', {'id': f'WF-{n:02d}', 'title': t, 'module': 'M009' if n == 48 else 'M001' if 41 <= n <= 46 else 'M008', 'ia': ia, 'access': {r: 'Full' for r in roles}, 'access_stated': [], 'batch': 2,
        'spec': {'group': g, 'url': url, 'headline': h, 'intro': h}}, status='analyst')
import glob
for _f in ['wf_detail.py'] + sorted(os.path.basename(x) for x in glob.glob(os.path.join(HERE, 'wf_detail_*.py'))):
    exec(open(os.path.join(HERE, _f), encoding='utf-8').read())
# dashboards point at wireframes: only the tenant dashboard is drawn (WF-26); dealer and platform dashboards are later phase
for _d in st.get('dashboards', []):
    _d['screens'] = ['WF-26'] if _d['id'] == 'D02' else (['WF-46'] if _d['id'] == 'D03' else [])
m.save()

def run(*a):
    r = subprocess.run([sys.executable, *a], capture_output=True, text=True, encoding='utf-8', errors='replace')
    print('\n'.join((r.stdout + r.stderr).strip().splitlines()[-12:])); return r.returncode
os.chdir(OUT)
run(os.path.join(S, 'render_mockups.py'), P, os.path.join(OUT, 'wireframes'))
run(os.path.join(S, 'check_mockups.py'), P, os.path.join(OUT, 'wireframes'))
run(os.path.join(F, 'render_site.py'), P, OUT, '--frd', f'DealerLMS_FRD-{VER}.html')
