from cx import *
from quizdata import QS

# WF-14 Quiz result: passed. States: main, opened-without-a-quiz-sample-result-80-percent. Decisions K-D18 (pass mark 7 of 10), K-D25 (no answer key; lessons to revisit instead).
COL = '\uff1a'   # the state label holds a colon; the shell splits states on ':', so a full-width colon is used
def body(c, w, s, sample=False):
    rev = ''
    if w + s:
        rev = ('<div class="cx-card"><b style="font:700 15px/1.3 var(--font-body)">Lessons to revisit</b><p class="cx-note" style="font-size:14px;margin:4px 0 0">Helmet tips · Hazard scenarios</p></div>')
    return ('<h1 class="cx-title">Your result</h1>' + asst('Well done, Amit! You passed. You are one step from your Safety Ready certificate.') +
            f'<div class="cx-center" style="display:flex;flex-direction:column;align-items:center;gap:8px;padding:8px 0">{ring(c / 10, 140, 52, 12, "var(--success-default)", 30, str(c * 10) + "%")}'
            f'<div style="display:flex;align-items:center;gap:8px;font:700 20px/1.2 var(--font-body);color:var(--success-default)">{I("check", 24)} You passed</div>'
            f'<div style="font:400 15px/1.4 var(--font-body);color:var(--text-muted)">{c} out of 10 correct</div>'
            f'<div style="font:600 14px/1.4 var(--font-body)">Pass mark: 7 of 10 (70%) {ref("K-D18")}</div></div>'
            f'<div style="display:flex;flex-direction:column">' + ''.join(f'<div style="display:flex;justify-content:space-between;padding:12px 0;border-bottom:1px solid var(--stroke-100);font:500 15px/1.4 var(--font-body)"><span>{l}</span><b>{v}</b></div>' for l, v in (('Correct', c), ('Wrong', w), ('Skipped (counted as wrong)', s))) + '</div>' +
            rev + f'<p class="cx-note">The right answers are not shown after submitting. {ref("K-D25")}</p>' +
            ('<p class="cx-note">Sample result. Finish the quiz to see your own score.</p>' if sample else ''))
act = btn('Get my certificate', L(16)) + btn('Back to home', L(5), sec=True)
vs = [('main', 'Main view', body(8, 1, 1), act),
      ('opened-without-a-quiz-sample-result-80-percent', 'Opened without a quiz' + COL + ' sample result 80 percent', body(8, 2, 0, True), act)]
cxpage(14, 'Quiz result: passed', 'quiz', 'wf-14-quiz-result-passed.html', vs, 'The score and the way to the certificate.')
