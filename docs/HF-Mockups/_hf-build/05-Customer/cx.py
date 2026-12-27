"""cx.py - customer shell helpers for IA 05 (part A). Markup matches assets/customer.css (classes cx-*).
Part B may import it: `from cx import *`. Uses hfkit.page, so the build, index and mapping keep working.
cxpage(n, title, nav, wf, vs, desc, ask=True, back=None, js='', modals='') draws the phone shell and one view per state:
vs = [(state_id, 'Label', body_html, action_html_or_''), ...]. Labels may not hold a colon (the shell splits on it).
"""
import hfkit
from hfkit import *   # modal, drawer, E ... (names defined below override the admin ones)

FILES = {
    '01': 'welcome', '02': 'registration-name-and-mobile-number', '03': 'consent', '04': 'enter-the-code',
    '05': 'home-the-three-stages', '06': 'lesson-tip-awareness', '07': 'lesson-tip-education-know-your-bike',
    '08': 'stage-complete', '09': 'assistant-card-expanded', '10': 'avatar-conversation-window',
    '11': 'assessment-introduction', '12': 'quiz-question', '13': 'review-before-submit', '14': 'quiz-result-passed',
    '15': 'quiz-result-not-passed', '16': 'certificate-phone-view', '17': 'certificate-full-view',
    '18': 'share-the-certificate', '19': 'certificate-not-yet-earned', '20': 'menu', '21': 'are-you-still-there',
    '22': 'session-ended', '23': 'error-offline-empty-and-slow-network-sta', '24': 'certificate-check-page-public',
    '47': 'avatar-window-every-state', '49': 'how-the-screens-grow-more-questions-and-'}


def L(n):
    """File name of customer page n ('05' -> 'HF-CUS-05-home-the-three-stages.html')."""
    n = '%02d' % int(n)
    return 'HF-CUS-%s-%s.html' % (n, FILES[n])


_SV = {
    'volume': '<path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a9 9 0 0 1 0 14"/>',
    'volumex': '<path d="M11 5 6 9H2v6h4l5 4z"/><path d="m22 9-6 6M16 9l6 6"/>',
    'play': '<path d="m6 3 14 9-14 9z"/>', 'pause': '<path d="M6 4h4v16H6zM14 4h4v16h-4z"/>',
    'expand': '<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>',
    'image': '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>',
    'back': '<path d="m12 19-7-7 7-7M19 12H5"/>', 'menu': '<path d="M4 6h16M4 12h16M4 18h16"/>', 'check': '<path d="M20 6 9 17l-5-5"/>',
    'lock': '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    'right': '<path d="m9 6 6 6-6 6"/>', 'down': '<path d="m6 9 6 6 6-6"/>', 'up': '<path d="m18 15-6-6-6 6"/>',
    'checks': '<path d="m3 17 2 2 4-4M3 7l2 2 4-4M13 6h8M13 12h8M13 18h8"/>',
    'clock': '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', 'skip': '<path d="m5 4 10 8-10 8zM19 5v14"/>',
    'award': '<circle cx="12" cy="8" r="6"/><path d="M15.5 13 17 22l-5-3-5 3 1.5-9"/>',
    'info': '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>',
    'alert': '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
    'shield': '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    'pin': '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
    'bike': '<circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path d="M15 6h2l-3 6-3-3 3-2M12 17.5V14l-3-3"/>',
    'sound': '<path d="M11 5 6 9H2v6h4l5 4z"/>',
}


def I(name, size=20, color='', sw=2):
    st = f' style="color:{color}"' if color else ''
    return f'<svg class="ic" width="{size}" height="{size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"{st}>{_SV[name]}</svg>'


def avatar(size=''):
    return f'<span class="cx-avatar {size}" aria-hidden="true">M</span>'


def asst(text, compact=False, hi=''):
    t = f' data-hi="{E(hi)}"' if hi else ''
    return (f'<div class="cx-asst{" compact" if compact else ""}">{avatar("sm" if compact else "")}<div style="min-width:0"><div class="cx-asst-name">Mitra <span>· AI assistant</span></div>'
            f'<div class="cx-asst-text"{t}>{text}</div></div></div>')


def btn(text, href='', sec=False, dis=False, id='', hi='', extra=''):
    c = 'cx-btn' + (' sec' if sec else '') + (' dis' if dis else '')
    h = f' data-hi="{E(hi)}"' if hi else ''
    i = f' id="{id}"' if id else ''
    if href:
        return f'<a class="{c}" href="{href}"{i}{h} {extra}>{text}</a>'
    return f'<button type="button" class="{c}"{i}{h}{" disabled" if dis else ""} {extra}>{text}</button>'


def link(text, href='#', extra=''):
    return f'<a class="cx-link" href="{href}" {extra}>{text}</a>'


def note(t):
    return f'<p class="cx-note">{t}</p>'


def ref(t):
    return f'<span class="cx-ref">{t}</span>'


def alert(tone, html, icon='info'):
    return f'<div class="cx-alert {tone}">{I(icon, 20)}<div>{html}</div></div>'


def seg(n, cur, seen=(), skip=(), dark=False):
    return '<div class="cx-seg%s" role="progressbar" aria-valuemin="1" aria-valuemax="%d" aria-valuenow="%d">' % (' dark' if dark else '', n, cur + 1) + ''.join(
        f'<i class="{"on" if k == cur else "seen" if k in seen else "skip" if k in skip else ""}"></i>' for k in range(n)) + '</div>'


def ring(pct, size=56, r=22, w=6, color='var(--primary-500)', fs=13, label=''):
    c = 2 * 3.14159265 * r
    h = size / 2
    lab = label or f'{round(pct * 100)}%'
    return (f'<svg width="{size}" height="{size}" viewBox="0 0 {size} {size}" style="flex:none" role="img" aria-label="{lab}"><circle cx="{h}" cy="{h}" r="{r}" fill="none" stroke="var(--stroke-100)" stroke-width="{w}"/>'
            f'<circle cx="{h}" cy="{h}" r="{r}" fill="none" stroke="{color}" stroke-width="{w}" stroke-dasharray="{c:.1f}" stroke-dashoffset="{c * (1 - pct):.1f}" stroke-linecap="round" transform="rotate(-90 {h} {h})"/>'
            f'<text x="{h}" y="{h + fs * .36}" text-anchor="middle" style="font-family:var(--font-body)" font-weight="700" font-size="{fs}" fill="var(--text-default)">{lab}</text></svg>')


def head(back=None, kiosk=False):
    b = f'<a class="cx-back" href="{back}" aria-label="Back">{I("back", 22)}</a>' if back else ''
    return (f'<header class="cx-head"><div class="cx-head-l">{b}<a class="cx-logo" href="{L(1)}"><span class="cx-logo-mark">H</span>'
            f'<span class="cx-logo-text"><b>Suraksha Mitra</b><small>Hero MotoCorp</small></span></a></div>'
            f'<div class="cx-head-r"><div class="cx-lang" role="group" aria-label="Language"><button type="button" class="on" data-l="en">EN</button><button type="button" data-l="hi">हिं</button></div>'
            f'<a class="cx-menu-btn" href="{L(20)}" aria-label="Menu">{I("menu", 24)}</a></div></header>')


def ask_btn():
    return f'<a class="cx-ask" href="{L(10)}" aria-label="Ask Mitra, the AI assistant">{avatar()}<span data-hi="मित्र से पूछें">Ask Mitra</span></a>'


CXJS = r"""
var CX = {
  btn: function (l) { [].forEach.call(document.querySelectorAll('.cx-lang button'), function (b) { b.classList.toggle('on', b.dataset.l === l); }); },
  lang: function (l) {
    CX.btn(l);
    [].forEach.call(document.querySelectorAll('[data-hi]'), function (e) {
      if (e.dataset.en === undefined) e.dataset.en = e.innerHTML;
      e.innerHTML = l === 'hi' ? e.dataset.hi : e.dataset.en;
    });
  }
};
document.addEventListener('click', function (e) {
  var b = e.target.closest('.cx-lang button'); if (b) CX.lang(b.dataset.l);
  var o = e.target.closest('.cx-opt'); if (o && o.dataset.group) {
    [].forEach.call(document.querySelectorAll('.cx-opt[data-group="' + o.dataset.group + '"]'), function (x) { x.classList.toggle('on', x === o); x.setAttribute('aria-checked', x === o ? 'true' : 'false'); });
  }
});
"""
CXTAIL = r"""
(function () { var o = window.onState; window.onState = function (s, v) { CX.lang(/hindi/.test(s) ? 'hi' : 'en'); if (/hindi/.test(s)) CX.btn('hi'); if (o) o(s, v); }; })();
"""


def cxpage(n, title, nav, wf, vs, desc, ask=True, back=None, js='', modals='', css=''):
    n = '%02d' % int(n)
    stt = hfkit.states(*[(v[0], v[1], v[0]) + ((v[4],) if len(v) > 4 else ()) for v in vs])
    inner = ''
    for k, v in enumerate(vs):
        i, lab, body, action = v[:4]
        fab = ask_btn() if ask else ''
        if action or fab:
            bar = f'<div class="cx-action{"" if action else " ghost"}">{fab}{action}</div>'
        else:
            bar = ''
        inner += f'<div data-view="{i}"{"" if k == 0 else " hidden"}><div class="cx-body{" withask" if ask else ""}">{body}</div>{bar}</div>'
    main = f'<div class="cx-app">{head(back)}{inner}</div>'
    return hfkit.page(L(n), title, nav, hfkit.sid(n), wf, stt, main, modals, CXJS + js + CXTAIL, css, desc)
