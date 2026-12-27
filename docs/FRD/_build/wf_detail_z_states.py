# S09: states of every screen for the high-fidelity hand-over (26 Dec 2026).
# First state = the main view (drawn). The states a screen's spec lists as "not drawn" are named here with drawn False,
# so the high-fidelity step knows them by the same ids. The 25 states of the avatar window are drawn on WF-47.
import re as _re
def _slug(t):
    s = _re.sub(r'[^a-z0-9]+', '-', t.lower()).strip('-')
    return (s if _re.match(r'[a-z]', s) else 's-' + s)[:48].rstrip('-')
_wfs = {w['id']: w for w in st['wireframes']}
for _id, _w in _wfs.items():
    _sp = _w.setdefault('spec', {}); _ms = _sp.get('missing') or {}
    _states = [{'id': 'main', 'label': 'Main view', 'drawn': True}]
    _seen = {'main'}
    for _t in (_ms.get('states') or []) if isinstance(_ms, dict) else []:
        _i = _slug(_t)
        if _i in _seen: _i += '-2'
        _seen.add(_i); _states.append({'id': _i, 'label': _t, 'drawn': False})
    _sp['states'] = _states
# the avatar window: its states are drawn together on WF-47 (same wording as the cards there)
_src = open(os.path.join(OUT, 'wireframes-src', 'screens', 'WF-47.jsx'), encoding='utf-8').read()
_titles = _re.findall(r"\{n: (\d+), t: '([^']*)'", _src)
_av = [{'id': 'main', 'label': 'Ready for a question (first view)', 'drawn': True}]
for _n, _t in _titles[1:]:
    _i = _slug(_t)
    if _i in {x['id'] for x in _av}: _i += '-' + _n
    _av.append({'id': _i, 'label': _t, 'drawn': True, 'note': 'Drawn on WF-47 (state %s)' % _n})
_wfs['WF-10']['spec']['states'] = _av
