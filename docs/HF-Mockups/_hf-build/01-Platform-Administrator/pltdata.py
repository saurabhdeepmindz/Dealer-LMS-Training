"""Sample data of the platform console (SAMPLE-DATA.md). Shared by p41..p46."""
from hfkit import *

# name, code, programme, state, plan note, created, contact, email, dealers, customers
TENANTS = [
    dict(id='hero', name='Hero MotoCorp', code='HERO', prog='Suraksha Mitra', state='Active', note='', created='02 Nov 2026', region='India',
         lang='English and Hindi', contact='Rohit Sharma (Tenant Administrator)', email='rohit.sharma@hero.example', dealers=25, customers=1240, cust='1,240',
         engine='Platform default'),
    dict(id='demo', name='Demo Motors', code='DEMO', prog='Demo programme', state='Active', note='Trial', created='08 Dec 2026', region='India',
         lang='English', contact='Trial administrator', email='trial@demomotors.example', dealers=3, customers=40, cust='40', engine='Platform default'),
    dict(id='sunr', name='Sunrise Two-Wheelers', code='SUNR', prog='To be named', state='Active', note='Setup in progress', created='14 Jan 2027', region='India',
         lang='English', contact='Programme manager', email='pm@sunrise-two-wheelers.example', dealers=0, customers=0, cust='0', engine='Platform default'),
]

def state_badge(s):
    return badge(s, {'Active': 'b-success', 'Suspended': 'b-warning'}.get(s, 'b-neutral'))

def note_badge(n):
    return ' ' + badge(n, 'b-primary', True) if n else ''

SIGNIN = 'HF-PLT-41-sign-in-platform-administrator.html'
TENANTS_PG = 'HF-PLT-42-tenants.html'
CREATE_PG = 'HF-PLT-43-create-a-tenant.html'
DETAIL_PG = 'HF-PLT-44-tenant-details-and-lifecycle.html'
MODELS_PG = 'HF-PLT-45-models-and-avatar.html'
LIMITS_PG = 'HF-PLT-46-limits-and-usage-all-tenants.html'
