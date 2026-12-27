from cx import *
from quizdata import QS

# WF-13 Review before submit. States: main, all-answered, some-skipped, confirm-dialog. Decision K-D20 (submit after a warning; skipped count as wrong).
N = len(QS)

def rows(skipped):
    out = ''
    for i, q in enumerate(QS):
        sk = i in skipped
        ans = QS[i][1][QS[i][2] if i % 4 else (QS[i][2] + 1) % 3]
        small = 'Skipped' if sk else 'Your answer: ' + ans
        out += (f'<a class="cx-ans{" skipped" if sk else ""}" href="{L(12)}#opened-from-the-review"><span class="n">{i + 1}</span><span class="g"><b>{q[0]}</b><small>{small}</small></span>{I("right", 20)}</a>')
    return f'<div style="display:flex;flex-direction:column;gap:8px">{out}</div>'

def body(skipped):
    d = N - len(skipped); s = len(skipped)
    return ('<h1 class="cx-title">Check your answers</h1>'
            f'<div style="display:flex;gap:10px"><div class="cx-stat"><b>{d}</b><span>Answered</span></div><div class="cx-stat{" skip" if s else ""}"><b>{s}</b><span>Skipped</span></div></div>'
            f'<div class="cx-alert" style="background:var(--neutral-50);border-color:var(--stroke-100)">{I("info", 18)}<div>Skipped questions count as wrong. Tap any question to answer or change it. {ref("K-D20")}</div></div>' + rows(skipped))

M = {3, 6}
SK3 = {2, 5, 8}
def act(skipped, modal=False):
    a = btn('Submit my answers', id='submit', extra='data-open="confirm"' if skipped else f'data-href="{L(14)}"')
    if skipped:
        a += btn('Answer the skipped ones', L(12) + '#opened-from-the-review', sec=True)
    return a

foot = btn('Go back', sec=True, extra='data-close="confirm"') + btn('Submit anyway', L(14))
modals = modal('confirm', 'Submit with 2 skipped?', '<p style="font:400 15px/1.5 var(--font-body);margin:0">Skipped questions count as wrong. You can still go back and answer them.</p>', foot)
vs = [('main', 'Main view', body(M), act(M)),
      ('all-answered', 'All answered', body(set()), act(set())),
      ('some-skipped', 'Some skipped', body(SK3), act(SK3)),
      ('confirm-dialog', 'Confirm dialog', body(M), act(M), 'confirm')]
js = r"""
document.addEventListener('click', function (e) { var h = e.target.closest('[data-href]'); if (h) location.href = h.dataset.href; });
"""
cxpage(13, 'Review before submit', 'quiz', 'wf-13-review-before-submit.html', vs, 'Answered and skipped questions, before submitting.', back=L(12), js=js, modals=modals)
