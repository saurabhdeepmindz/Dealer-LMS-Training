from cx import *

# WF-05 Home: the three stages. States: main, first-visit, all-stages-done. Decision K-D10 (stages open in order; a tenant setting can open all).
LES = {1: 'Safety tips · Helmet tips · My vehicle\'s safety', 2: 'Family story · Hazard scenarios · Reaction and stopping distance', 3: 'Quiz · Your result · Certificate'}
NAME = {1: 'Awareness', 2: 'Education', 3: 'Assessment'}
HREF = {1: L(6), 2: L(7), 3: L(11)}

def card(n, state, pct):
    if state == 'done':
        mark = ring(1, 52, 20, 6, 'var(--success-default)', 15, '✓')
        tail = I('right', 22)
    elif state == 'locked':
        mark = ring(0, 52, 20, 6, 'var(--primary-500)', 14, str(n)); tail = I('lock', 20)
    else:
        mark = ring(pct, 52, 20, 6, 'var(--primary-500)', 14, str(n)); tail = I('right', 22)
    if state == 'locked':
        extra = ' data-locked="' + (NAME[n - 1] if n > 1 else '') + '"'
        return f'<div class="cx-stage locked" role="button" tabindex="0"{extra}>{mark}<div class="g"><b>{NAME[n]}</b><small>{LES[n]}</small></div>{tail}</div>'
    return f'<a class="cx-stage {state}" href="{HREF[n]}">{mark}<div class="g"><b>{NAME[n]}</b><small>{LES[n]}</small></div>{tail}</a>'

def body(states, text, pct=1 / 3):
    cards = ''.join(card(i + 1, s, pct if s == 'open' else 0) for i, s in enumerate(states))
    return (f'<h1 class="cx-title">Hello, Amit</h1>' + asst(text) + f'<div style="display:flex;flex-direction:column;gap:12px">{cards}</div>' +
            f'<p class="cx-note">Stages open in order. {ref("K-D10")} The number of stages is the tenant\'s choice; with more than four the list folds finished stages (see the page on how the screens grow).</p>'
            '<p class="cx-note">Sample content: the nine module names are placeholders until Hero sends the real ones.</p>')

vs = [('main', 'Main view', body(['open', 'locked', 'locked'], "Great to see you again, Amit! Let's carry on with Awareness. It takes about 5 minutes."), btn('Continue: Safety tips', L(6))),
      ('first-visit', 'First visit', body(['open', 'locked', 'locked'], "Welcome, Amit! There are three short stages. Let's start with Awareness. It takes about 5 minutes.", 0) +
       alert('info', '<strong>Your profile is ready.</strong> Your progress is saved each time you finish a tip, so you can stop and come back.', 'info'), btn('Start: Safety tips', L(6))),
      ('all-stages-done', 'All stages done', body(['done', 'done', 'done'], 'Well done, Amit! You finished all three stages and passed the quiz. Your certificate is ready.'), btn('See my Safety Ready certificate', L(16)) + btn('Take the quiz again', L(11), sec=True))]
js = r"""
document.addEventListener('click', function (e) {
  var s = e.target.closest('[data-locked]'); if (s) A.toast('warning', 'Finish ' + (s.dataset.locked || 'the stage before') + ' first.');
});
"""
cxpage(5, 'Home: the three stages', 'home', 'wf-05-home-the-three-stages.html', vs, 'Three stages, with the next step highlighted.', js=js)
