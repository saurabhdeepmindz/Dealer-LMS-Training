from hfkit import *
from cb import *

# WF-15 Quiz result: not passed. Pass mark 7 of 10 (K-D18); retries per K-D21 (no limit, no wait; the retry-limit state shows the sample-data limit of 3 retries).
WARN = 'var(--warning-default)'


def lessons(rows):
    out = ''
    for name, n, to in rows:
        out += (f'<a class="cx-row" href="{L(to)}"><span class="g"><b>{name}</b><small>{n} {"question" if n == 1 else "questions"} to review</small></span>{I("right", 20)}</a>')
    return out


def view(sc, rows, text, extra='', limit=False):
    pct = sc * 10
    body = (f'<div class="cb-score">{ring(pct / 100, 140, 52, 12, WARN, 30, str(pct) + "%")}<b>Not passed yet</b>'
            f'<span>{sc} out of 10 correct. You need 7 out of 10 (70%) to pass. {ref("K-D18")}</span></div>'
            f'{asst(text)}<div><div style="font:700 16px/1.3 var(--font-body);margin-bottom:8px">Lessons to look at again</div><div class="cx-stack" style="display:flex;flex-direction:column;gap:8px">{lessons(rows)}</div></div>{extra}')
    act = (btn('Try the quiz again', dis=True) if limit else btn('Try the quiz again', L(12))) + btn('Back to home', L(5), sec=True)
    return body, act


m, ma = view(6, [('Helmet tips', 2, 6), ('Reaction and stopping distance', 1, 7), ('Safety tips', 1, 6)],
             'Not there yet, Amit, but you are close. Look at these lessons again and try once more. Each try draws new questions.',
             note('Each try draws new questions, with no limit and no waiting time (K-D21).'))
s2, s2a = view(5, [('Helmet tips', 2, 6), ('Reaction and stopping distance', 2, 7), ('Safety tips', 1, 6)],
               'Not there yet, Amit, but you are close. Look at these lessons again and try once more.',
               note('Sample result. Finish the quiz to see your own score.'))
r, ra = view(6, [('Helmet tips', 2, 6), ('Reaction and stopping distance', 1, 7), ('Safety tips', 1, 6)],
             'Amit, you have used all 3 retries. Please speak to your dealer or contact support. I can still help you with road safety questions.',
             alert('warn', '<b>Retry limit reached.</b> You have used all 3 retries. The retry button is switched off. Shown only when the tenant sets a limit; by default there is no limit (K-D21).', 'alert'), limit=True)
cxpage(15, 'Quiz result: not passed', 'quiz-result-', 'wf-15-quiz-result-not-passed.html',
       [('main', 'Main view', m, ma), ('opened-without-a-quiz-sample-result-50-percent', 'Opened without a quiz: sample result 50 percent', s2, s2a), ('retry-limit-reached', 'Retry limit reached', r, ra)],
       'The score, what to revisit and a retry.')
