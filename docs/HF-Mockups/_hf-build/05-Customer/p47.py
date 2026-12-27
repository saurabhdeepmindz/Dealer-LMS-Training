from hfkit import *
from cb import *

# WF-47 Avatar window: every state. One card per state, each linking to the same state of WF-10 (same ids).
def card_(s, big=False):
    say = ''
    b = s.get('bubble')
    if big and isinstance(b, tuple):
        m = MSGS[b[1]]
        say = (f'<div class="say"><b>When:</b> {E(m[1])}<small>English: {E(m[2])}</small><small>Hindi: {E(m[3])}</small></div>')
    ref_ = f' {ref(s["refs"])}' if s.get('refs') else ''
    return (f'<div class="cb-gcard" id="c-{s["id"]}">{stage(s, 300 if big else 230)}<div class="tx"><h3>{s["n"]}. {E(s["label"])}{ref_}</h3><p>{E(s["d"])}</p>{say}'
            f'<a class="cx-link" href="{L(10)}#{s["id"]}">Open state {s["n"]} in the window (WF-10)</a></div></div>')


intro = ('<h1 class="cx-title">Avatar window: every state</h1><p class="cx-sub" style="font-size:15px">A review page. The real window shows one state at a time, in the window you can try on the previous screen.</p>'
         f'<a class="cx-btn sec" href="{L(10)}">Try the window</a>')
foot = ('<p class="cx-note">The mock-up draws the avatar as a cartoon character. The real answers are recorded videos; until a tenant supplies its own picture the window shows this default character. The Ask button is not shown on the window or on this page (K-D1).</p>')
m = intro + '<div class="cb-gal two">' + ''.join(card_(s) for s in S) + '</div>' + foot
b = intro + '<p class="cx-note">One card per state, larger, with the wording the avatar says in English and Hindi.</p><div class="cb-gal">' + ''.join(card_(s, True) for s in S) + '</div>' + foot
cxpage(47, 'Avatar window: every state', 'avatar-windo', 'wf-47-avatar-window-every-state.html',
       [('main', 'Main view', m, ''), ('one-card-per-state', 'One card per state', b, '')],
       'A review page with every state of the avatar window, from the first view to the error messages.', ask=False, back=L(10))
