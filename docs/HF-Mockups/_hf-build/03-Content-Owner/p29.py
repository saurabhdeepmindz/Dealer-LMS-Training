from cntkit import *
from qdata import QS

# WF-29 Quiz question bank.
EDIT = 'HF-CNT-30-question-editor.html'
IMP = 'HF-CNT-40-import-a-question-bank.html'
TOPICS = ['All topics', 'Helmets', 'Tyres and brakes', 'Family and children', 'Weather and night', 'Rules and papers', 'Your bike']


def rows(qs, cls=''):
    out = ''
    for x in qs:
        pic = ' ' + badge('Picture', 'b-neutral', True) if x['pic'] else ''
        gap = '' if x['hi'] else badge('Hindi missing', 'b-warning', True)
        act = lnk('Edit', f'{EDIT}#main', 'btn-neutral', 'edit')
        if x['s'] != 'Archived':
            act += btn('Archive', 'btn-danger-outline', '', f'data-open=arcM data-name="Question {x["n"]}"')
        else:
            act += toast_btn('Restore', 'success', f'Question {x["n"]} restored', 'It is a Draft again.')
        out += (f'<tr class="qr" data-s="{x["s"]}" data-tp="{x["tp"]}" data-p="{int(x["pic"])}" data-t="{E(x["q"].lower())} {x["n"]}">'
                f'<td class="mono">{x["n"]}</td><td><a href="{EDIT}#main">{x["q"]}</a>{pic}</td><td>{x["tp"]}</td><td>{gap or "-"}</td><td>{status(x["s"])}</td><td class="act">{act}</td></tr>')
    return out


HEAD = ['No.', 'Question', 'Topic (suggested)', 'Gap', 'Status', '']


def tbl(body):
    th = ''.join(f'<th{" class=act" if not h else ""}>{h}</th>' for h in HEAD)
    return f'<div class="table-wrap"><table class="tbl"><thead><tr>{th}</tr></thead><tbody>{body}</tbody></table></div>'


def stats():
    return tiles(kpi('Questions', '40', 'English and Hindi', 'file'), kpi('Published', '32', 'Drawn into quizzes', 'checkC', 'ok'),
                 kpi('With a picture', '6', 'Shown above the options', 'clip'), kpi('Hindi missing', '6', 'Needed before publishing', 'alert', 'warn'))


def bar(idp, status_val='All statuses', topic='All topics', pic='All questions', q=''):
    return toolbar(search(idp + 'q', 'Search questions or a number', q), fsel(idp + 's', ['All statuses', 'Draft', 'In review', 'Published', 'Archived'], status_val, 'Status'),
                   fsel(idp + 't', TOPICS, topic, 'Topic'), fsel(idp + 'p', ['All questions', 'With a picture', 'Text only'], pic, 'Picture'))


note = alert('info', 'How the quiz uses the bank', 'The quiz draws 10 questions from the Published ones; the pass mark is 7 of 10 by default. Customers see a question only after it is reviewed and Published (C-D2). Each question has four options and one correct answer (C-D5).')
acts = lnk('Import question bank', IMP, 'btn-neutral', 'upload', sm=False) + lnk('Add question', EDIT + '#new-question-empty-form', 'btn-primary', 'plus', sm=False)
active = [x for x in QS]
main = crumbs('Content', 'Quiz question bank') + head('Quiz question bank', 'All 40 quiz questions with status, in English and Hindi.', acts) + stats() + note + '<div style="height:16px"></div>' + views(**{
    'main': card('Questions', bar('m') + tbl(rows(active)) + '<div class="cnt-pager"><span id="mcount">Showing 1 to 10 of 40</span><span style="display:flex;gap:8px">'
                 '<button class="btn btn-neutral sm" type="button" id="mprev">Previous</button><button class="btn btn-neutral sm" type="button" id="mnext">Next</button></span></div>', pad=False),
    'no-questions-yet': card('Questions', empty('file', 'No questions yet', 'Import Hero\'s spreadsheet to load the first questions as drafts, or add one by hand.',
                                                  '<span style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center">' + lnk('Import question bank', IMP, 'btn-primary', 'upload') + lnk('Add question', EDIT + '#new-question-empty-form', 'btn-neutral', 'plus') + '</span>'), pad=False),
    'no-match-for-the-filters': card('Questions', bar('n', 'Published', 'Helmets', 'With a picture', 'strap') + empty('search', 'No questions match', 'Clear the search or the filters.', btn('Clear filters', 'btn-neutral', '', 'data-clear=1')), pad=False),
    'archived-questions': card('Archived questions', bar('a', 'Archived') + tbl(rows([x for x in QS if x['s'] == 'Archived'])) +
                               '<div class="cnt-pager"><span>Showing 2 of 2 archived questions. Archived questions are not drawn into new quizzes; customers who answered them keep their results.</span></div>', pad=False)})
modals = modal('arcM', 'Archive this question?', '<p style="margin:0" id="arcTxt">It will no longer be drawn into new quizzes. Customers who already answered it keep their results.</p>',
               '<button class="btn btn-neutral" type="button" data-close="arcM">Cancel</button><button class="btn btn-danger" type="button" id="arcGo">Archive</button>')
js = COMMON_JS + r"""
var pg = 0, PS = 10;
function rowsOf() {
  var q = ($('mq').value || '').toLowerCase(), s = $('ms').value, t = $('mt').value, p = $('mp').value;
  return [].filter.call(document.querySelectorAll('[data-view=main] tr.qr'), function (r) {
    return (s === 'All statuses' ? r.dataset.s !== 'Archived' : r.dataset.s === s) && (t === 'All topics' || r.dataset.tp === t) &&
      (p === 'All questions' || (p === 'With a picture' ? r.dataset.p === '1' : r.dataset.p === '0')) && (!q || r.dataset.t.indexOf(q) >= 0); });
}
function draw() {
  var all = [].slice.call(document.querySelectorAll('[data-view=main] tr.qr')), m = rowsOf(), s = $('ms').value;
  if (pg * PS >= m.length) pg = 0;
  all.forEach(function (r) { r.hidden = m.indexOf(r) < pg * PS || m.indexOf(r) >= (pg + 1) * PS; });
  $('mcount').textContent = m.length ? 'Showing ' + (pg * PS + 1) + ' to ' + Math.min(m.length, (pg + 1) * PS) + ' of ' + m.length + (s === 'All statuses' ? ' (2 archived are under Archived)' : '') : 'No questions match. Clear the search or the filters.';
  $('mprev').disabled = pg === 0; $('mnext').disabled = (pg + 1) * PS >= m.length;
}
['mq', 'ms', 'mt', 'mp'].forEach(function (i) { $(i).addEventListener('input', function () { pg = 0; draw(); }); });
$('mprev').onclick = function () { pg--; draw(); }; $('mnext').onclick = function () { pg++; draw(); };
document.addEventListener('click', function (e) {
  var d = e.target.closest('[data-name]'); if (d) $('arcTxt').textContent = d.dataset.name + ' will no longer be drawn into new quizzes. Customers who already answered it keep their results.';
  if (e.target.closest('[data-clear]')) A.state('main');
});
$('arcGo').onclick = function () { A.close('arcM'); A.toast('success', 'Question archived'); };
draw();
window.onState = function (s) { };
"""
page('HF-CNT-29-quiz-question-bank.html', 'Quiz question bank', 'questions', sid('29'), 'wf-29-quiz-question-bank.html',
     states(('main', 'Main view'), ('no-questions-yet', 'No questions yet'), ('no-match-for-the-filters', 'No match for the filters'), ('archived-questions', 'Archived questions')), main, modals, js,
     desc='All quiz questions with status.')
