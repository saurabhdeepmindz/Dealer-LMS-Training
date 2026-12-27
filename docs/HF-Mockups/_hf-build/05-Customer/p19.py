from hfkit import *
from cb import *

# WF-19 Certificate not yet earned. Stages Awareness, Education, Assessment per the FRD; pass mark 7 of 10 (K-D18).
def step(i, t, s, kind=''):
    mark = I('check', 18) if kind == 'done' else f'<span>{i}</span>'
    return f'<div class="cb-step {kind}"><span class="n">{mark}</span><span><b>{t}</b><small>{s}</small></span></div>'


def view(rows, goto, label, text):
    body = (f'<h1 class="cx-title">Your certificate is waiting</h1>{asst(text)}'
            f'<div class="cb-score"><span class="cb-lock">{I("lock", 40)}</span><b>Certificate not earned yet</b></div>'
            f'<div style="display:flex;flex-direction:column;gap:10px">{rows}</div>'
            f'<p class="cx-note">Sample progress: the steps follow the customer\'s real progress.</p>')
    return body, btn(label, goto) + btn('Back to home', L(5), sec=True)


t = 'You are almost there. Finish these steps and your Safety Ready certificate appears here.'
m = view(step(1, 'Awareness and Education', 'Awareness done. Education tips not finished', 'cur') + step(2, 'Assessment: the quiz', 'Not taken yet') + step(3, 'Your certificate', 'Opens when you pass'), L(6), 'Continue learning', t)
nt = view(step(1, 'Awareness and Education', 'Done', 'done') + step(2, 'Assessment: the quiz', 'Not taken yet. Pass mark 7 of 10 (70%)', 'cur') + step(3, 'Your certificate', 'Opens when you pass'), L(11), 'Go to the quiz', t)
np = view(step(1, 'Awareness and Education', 'Done', 'done') + step(2, 'Assessment: the quiz', 'Not passed yet. Pass mark 7 of 10 (70%)', 'cur') + step(3, 'Your certificate', 'Opens when you pass'), L(11), 'Go to the quiz', 'Not there yet, Amit. Try the quiz again. Your Safety Ready certificate appears here when you pass.')
cxpage(19, 'Certificate not yet earned', 'certificate-', 'wf-19-certificate-not-yet-earned.html',
       [('main', 'Main view', *m), ('quiz-not-taken', 'Quiz not taken', *nt), ('quiz-not-passed', 'Quiz not passed', *np)],
       'What is left to do before the certificate appears.')
