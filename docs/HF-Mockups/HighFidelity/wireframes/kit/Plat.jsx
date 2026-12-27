// Sample data shared by the platform administrator screens (WF-41 to WF-46). Sample tenants only; not real contracts.
window.PLAT_TENANTS = [
  {id: 't1', name: 'Hero MotoCorp', code: 'HERO', programme: 'Suraksha Mitra', region: 'India', lang: 'English and Hindi', state: 'Active', since: '15 Dec 2026',
   contact: 'Safety team lead', email: 'safety.lead@hero.example', customers: 1136, dealers: 25, map: 'default', engine: 'Platform default', usage: {q: [4120, 5000], lm: [340, 1000], sp: [1980, 3000]}, voice: 300, fallback: true, whatsapp: false, api: false},
  {id: 't2', name: 'Sample Motors', code: 'SMPL', programme: 'Ride Right', region: 'India', lang: 'English', state: 'Active', since: '02 Feb 2027',
   contact: 'Programme manager', email: 'pm@samplemotors.example', customers: 214, dealers: 6, map: 'own', engine: 'Own set', usage: {q: [880, 2000], lm: [120, 400], sp: [410, 1000]}, voice: 180, fallback: true, whatsapp: false, api: true},
  {id: 't3', name: 'Demo Auto Works', code: 'DEMO', programme: 'Safe Miles', region: 'India', lang: 'English', state: 'Suspended', since: '10 Jan 2027',
   contact: 'Trial contact', email: 'trial@demoauto.example', customers: 41, dealers: 2, map: 'default', engine: 'Platform default', usage: {q: [1960, 2000], lm: [0, 0], sp: [310, 500]}, voice: 300, fallback: false, whatsapp: false, api: false},
  {id: 't4', name: 'Old Pilot Co', code: 'OLDP', programme: 'Pilot', region: 'India', lang: 'English', state: 'Offboarded', since: '01 Nov 2026',
   contact: 'Former contact', email: 'former@oldpilot.example', customers: 0, dealers: 0, map: 'default', engine: 'Platform default', usage: {q: [0, 0], lm: [0, 0], sp: [0, 0]}, voice: 300, fallback: false, whatsapp: false, api: false}];
window.PLAT_HISTORY = {
  t1: [{when: '15 Dec 2026, 11:20', who: 'Deepmindz admin', what: 'Tenant created', why: 'First tenant, signed contract'}],
  t2: [{when: '02 Feb 2027, 15:05', who: 'Deepmindz admin', what: 'Tenant created', why: 'New customer'}],
  t3: [{when: '10 Jan 2027, 10:00', who: 'Deepmindz admin', what: 'Tenant created', why: 'Trial'}, {when: '24 Jan 2027, 17:40', who: 'Deepmindz admin', what: 'Suspended', why: 'Trial ended before the contract was signed'}],
  t4: [{when: '01 Nov 2026, 09:00', who: 'Deepmindz admin', what: 'Tenant created', why: 'Pilot'}, {when: '30 Nov 2026, 16:10', who: 'Deepmindz admin', what: 'Offboarded', why: 'Pilot finished; customer data removed'}]};
window.PLAT_DEFAULTS = {answer: 'Approved answers first, language model as fallback', speechIn: 'Cloud speech to text (to be named)', speechOut: 'Cloud text to speech (to be named)', avatar: 'Illustrated character', voice: 300};
window.PLAT_CATALOGUE = {
  answer: ['Approved answers first, language model as fallback', 'Approved answers only'],
  speechIn: ['Cloud speech to text (to be named)', 'Tenant own speech service'],
  speechOut: ['Cloud text to speech (to be named)', 'Tenant own speech service'],
  avatar: ['Illustrated character', 'Licensed persona (later)']};
window.platStateTone = s => s === 'Active' ? 'ok' : s === 'Suspended' ? 'warn' : 'neutral';
// the platform console belongs to the platform, not to a tenant: it does not carry a tenant's programme name
try { if (/wf-4[1-6]-/.test(location.pathname) && window.WF_DATA) window.WF_DATA.product = Object.assign({}, window.WF_DATA.product, {name: 'Dealer-LMS Platform', sub: 'Platform console'}); } catch (e) {}
