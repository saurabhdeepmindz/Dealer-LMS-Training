import json
from cx import *
from quizdata import QS, SIGNS

# WF-12 Quiz question. States: main, answer-chosen, question-skipped, opened-from-the-review. Decisions K-D19 (10 of a bank), K-D27 (sign pictures are small, larger originals assumed from Hero).
N = len(QS)

def qseg(cur, ans):
    return '<div class="cx-seg dark" aria-hidden="true">' + ''.join(f'<i class="{"on" if k in ans else ""}"{" style=&quot;outline:2px solid var(--primary-500);outline-offset:1px&quot;" if k == cur else ""}></i>'.replace('&quot;', '"') for k in range(N)) + '</div>'

def qpic(i, force=False):
    if not QS[i][4] and not force:
        return ''
    return f'<div class="cx-qpic"{"" if QS[i][4] else " style=display:none"}><span class="cx-sign">{SIGNS.get(i, "SIGN")}</span><span class="cx-note">Sign picture, shown as sent (about 100 px wide). {ref("K-D27")}</span></div>'

def opts(i, sel, grp):
    return '<div role="radiogroup" aria-label="Answers" style="display:flex;flex-direction:column;gap:12px">' + ''.join(
        f'<button type="button" role="radio" aria-checked="{"true" if sel == k else "false"}" class="cx-opt{" on" if sel == k else ""}" data-group="{grp}" data-k="{k}"><span class="r"></span><span>{o}</span></button>' for k, o in enumerate(QS[i][1])) + '</div>'

def view(i, sel, ans, grp, extra='', clear=True, live=False):
    return (f'<h1 class="cx-title"><span class="qn">Question {i + 1} of {N}</span></h1>' + extra + qseg(i, ans) + f'<div class="cx-q" id="q-{grp}">{QS[i][0]}</div>' + qpic(i, grp == 'm') + opts(i, sel, grp) +
            (f'<a class="cx-link" href="#" data-clear style="{"" if sel is not None else "display:none"}">Clear my answer</a>') +
            f'<p class="cx-note">{I("clock", 14)} No timer. Take your time. Questions from Hero\'s question bank (ten drawn at random). {ref("K-D19")}</p>')

nxt = lambda dis, lab='Next': btn(lab, dis=dis, id='nx' if lab == 'Next' else '')
vs = [('main', 'Main view', view(0, None, set(), 'm'), btn('Next', dis=True, id='nx') + btn('Skip this question', sec=True, id='sk')),
      ('answer-chosen', 'Answer chosen', view(0, 2, {0}, 'c'), btn('Next', L(12) + '#question-skipped')),
      ('question-skipped', 'Question skipped', view(1, None, {0}, 's', alert('info', 'Question 1 was skipped. You can answer it before you submit.', 'info')), btn('Next', dis=True) + btn('Skip this question', L(12) + '#main', sec=True)),
      ('opened-from-the-review', 'Opened from the review', view(3, 2, {0, 1, 2, 3, 4, 5, 7, 8}, 'r', alert('info', 'Opened from your review. Change your answer if you want, then go back to your answers.', 'info')), btn('Back to my answers', L(13)))]
js = r"""
var QS = %s, SIGNS = %s, cur = 0, ans = {};
var N = QS.length;
function mainDraw() {
  var v = document.querySelector('[data-view="main"]');
  v.querySelector('.qn').textContent = 'Question ' + (cur + 1) + ' of ' + N;
  v.querySelector('.cx-q').textContent = QS[cur][0];
  var g = v.querySelector('[role=radiogroup]'); g.innerHTML = '';
  QS[cur][1].forEach(function (o, k) { var b = document.createElement('button'); b.type = 'button'; b.setAttribute('role', 'radio'); b.className = 'cx-opt' + (ans[cur] === k ? ' on' : ''); b.dataset.group = 'm'; b.dataset.k = k; b.setAttribute('aria-checked', ans[cur] === k); b.innerHTML = '<span class="r"></span><span></span>'; b.lastChild.textContent = o; g.appendChild(b); });
  [].forEach.call(v.querySelectorAll('.cx-seg i'), function (i, k) { i.className = ans[k] !== undefined ? 'on' : ''; i.style.outline = k === cur ? '2px solid var(--primary-500)' : ''; i.style.outlineOffset = k === cur ? '1px' : ''; });
  var p = v.querySelector('.cx-qpic'); if (p) p.style.display = QS[cur][2] ? '' : 'none';
  if (p && QS[cur][2]) p.querySelector('.cx-sign').textContent = SIGNS[cur] || 'SIGN';
  v.querySelector('[data-clear]').style.display = ans[cur] === undefined ? 'none' : '';
  var nx = document.getElementById('nx'); nx.disabled = ans[cur] === undefined; nx.classList.toggle('dis', ans[cur] === undefined);
  nx.textContent = cur === N - 1 ? 'Review my answers' : 'Next';
  document.getElementById('sk').style.display = ans[cur] === undefined ? '' : 'none';
}
function go(skip) { if (cur === N - 1) { location.href = 'HF-CUS-13-review-before-submit.html'; return; } cur++; mainDraw(); }
document.getElementById('nx').addEventListener('click', function () { go(false); });
document.getElementById('sk').addEventListener('click', function () { A.toast('info', 'Question skipped', 'You can answer it before you submit.'); go(true); });
document.addEventListener('click', function (e) {
  var o = e.target.closest('.cx-opt'); var v = e.target.closest('[data-view]');
  if (o && v) { var l = v.querySelector('[data-clear]'); if (l) l.style.display = ''; if (v.dataset.view === 'main') { ans[cur] = +o.dataset.k; mainDraw(); } }
  var c = e.target.closest('[data-clear]'); if (c) { e.preventDefault(); [].forEach.call(c.closest('[data-view]').querySelectorAll('.cx-opt'), function (x) { x.classList.remove('on'); x.setAttribute('aria-checked', 'false'); }); c.style.display = 'none'; if (c.closest('[data-view]').dataset.view === 'main') { delete ans[cur]; mainDraw(); } }
});
""" % (json.dumps([(q[0], q[1], q[4]) for q in QS]), json.dumps({str(k): v for k, v in SIGNS.items()}))
cxpage(12, 'Quiz question', 'quiz', 'wf-12-quiz-question.html', vs, 'One question at a time; skip allowed.', back=L(11), js=js)
