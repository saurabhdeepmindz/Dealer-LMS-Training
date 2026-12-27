from cx import *

# WF-08 Stage complete. States: main, awareness-complete, education-complete, assessment-complete-shown-with-the-result-instead. Decision K-D14 (both Next and Back to home).
NAMES = ['Awareness', 'Education', 'Assessment']

def stagelist(done):
    out = ''
    for k, s in enumerate(NAMES):
        if k < done:
            n, st, c = f'<span class="n ok">{I("check", 14)}</span>', 'Done', 'var(--success-default)'
        elif k == done:
            n, st, c = f'<span class="n" style="background:var(--neutral-0);border:1.5px solid var(--primary-500)">{k + 1}</span>', 'Open now', 'var(--primary-700)'
        else:
            n, st, c = f'<span class="n">{k + 1}</span>', 'Locked', 'var(--text-muted)'
        sty = 'border-color:var(--primary-500);background:var(--neutral-0)' if k == done else ''
        out += f'<div class="cx-stage-row" style="min-height:56px;{sty}">{n}<span class="g" style="font-size:16px">{s}</span><small style="color:{c};font-weight:600;font-size:13px">{st}</small>{I("lock", 16) if k > done else ""}</div>'
    return f'<div style="display:flex;flex-direction:column;gap:10px">{out}</div>'

def body(done, text, tips):
    return (f'<h1 class="cx-title">Stage {done} complete</h1>' + asst(text) +
            f'<div class="cx-center" style="display:flex;flex-direction:column;align-items:center;gap:12px"><span class="cx-big-check">{I("check", 52, "", 3)}</span>'
            f'<p class="cx-sub" style="font-size:16px">{tips}</p></div>' + stagelist(done) +
            f'<p class="cx-note" style="text-align:center">Sample content. No points or badges in this release. {ref("K-D14")}</p>')

def act(nxt, to):
    return btn(f'Next: {nxt}', to) + btn('Back to home', L(5), sec=True)

aw = body(1, 'Well done, Amit! You finished Awareness. Next, let us look at your own bike.', 'You have seen all 5 of 5 tips in Awareness.')
ed = body(2, 'Well done, Amit! You finished Education. Now a short quiz. There is no timer, and you can skip any question.', 'You have seen all 4 of 4 tips in Education.')
res = (f'<h1 class="cx-title">Stage 3 complete</h1>' + alert('info', '<strong>The result page takes over.</strong> When Assessment is finished the customer sees the quiz result straight away, not this screen (CQ-13, K-D14).', 'info') +
       f'<div class="cx-card" style="display:flex;gap:12px;align-items:center">{ring(.8, 64, 26, 7, "var(--success-default)", 15)}<div><b>Quiz result: 8 out of 10</b><br><span class="cx-note">Pass mark 7 of 10</span></div></div>' + stagelist(3))
vs = [('main', 'Main view', aw, act('Education', L(7))),
      ('awareness-complete', 'Awareness complete', aw, act('Education', L(7))),
      ('education-complete', 'Education complete', ed, act('Assessment', L(11))),
      ('assessment-complete-shown-with-the-result-instead', 'Assessment complete (shown with the result instead)', res, btn('See my result', L(14)))]
cxpage(8, 'Stage complete', 'home', 'wf-08-stage-complete.html', vs, 'A stage is finished and the next one opens.', back=L(5))
