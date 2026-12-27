from cx import *

# WF-11 Assessment introduction. States: main, quiz-in-progress, quiz-already-passed. Decisions K-D18 (pass mark 7 of 10, a tenant setting), K-D19 (10 questions drawn at random from the bank).
def fact(ic, h, t, r=''):
    return f'<div class="cx-fact"><span class="ic-box">{I(ic, 22)}</span><div><b>{h} {r}</b><span class="t">{t}</span></div></div>'

facts = (fact('checks', '10 questions', 'Each one has three answers. Pick one. Some have a picture.', ref('K-D19')) + fact('clock', 'No timer', 'Take as long as you need.') +
         fact('skip', 'You can skip', 'Skip a question and come back to it before you submit.') + fact('award', 'Pass mark 7 of 10', 'Pass to get your Safety Ready certificate.', ref('K-D18')))
T = '<h1 class="cx-title">Your safety quiz</h1>'
A = asst("You've learnt a lot. Let's see what stayed with you. Don't worry, there is no timer.", True)
foot = note("The questions come from Hero's question bank of 40 questions in English and Hindi; ten are drawn at random each time.")
vs = [('main', 'Main view', T + A + f'<div style="display:flex;flex-direction:column;gap:12px">{facts}</div>' + foot, btn('Start the quiz', L(12))),
      ('quiz-in-progress', 'Quiz in progress', T + alert('info', '<strong>You have a quiz in progress.</strong> You answered 4 of 10 questions and skipped 1. Pick up where you stopped, or start again with new questions.', 'info') + f'<div style="display:flex;flex-direction:column;gap:12px">{facts}</div>' + foot,
       btn('Continue where I stopped', L(12) + '#answer-chosen') + btn('Start again', L(12), sec=True)),
      ('quiz-already-passed', 'Quiz already passed', T + alert('ok', '<strong>You already passed this quiz</strong> with 8 out of 10. Your Safety Ready certificate is ready.', 'check'.replace('check', 'info')) + f'<div style="display:flex;flex-direction:column;gap:12px">{facts}</div>' + foot,
       btn('See my certificate', L(16)) + btn('Take the quiz again', L(12), sec=True))]
cxpage(11, 'Assessment introduction', 'quiz', 'wf-11-assessment-introduction.html', vs, 'What the quiz is, how many questions, no timer.', back=L(5))
