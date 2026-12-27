from cntkit import *

# WF-27 Stages and lessons list.
ED = 'HF-CNT-28-lesson-editor-text-image-english-and-hin.html'
LESSONS = [
    ('L-01', 'Awareness', 'Wear a helmet, every ride', 'Published', True),
    ('L-02', 'Awareness', 'Keep a safe gap in city traffic', 'Published', True),
    ('L-03', 'Awareness', 'Check your tyre pressure', 'Published', True),
    ('L-04', 'Education', 'Know your Splendor+', 'Published', True),
    ('L-05', 'Education', 'Know your HF Deluxe', 'In review', False),
    ('L-06', 'Education', 'Know your Passion Pro', 'Draft', False),
    ('L-07', 'Education', 'Know your Glamour', 'Draft', False),
    ('L-08', 'Education', 'Know your Xtreme 160R', 'Draft', False),
    ('L-09', 'Assessment', 'Quiz introduction', 'Published', True),
    ('L-10', 'Assessment', 'Your Safety Ready certificate', 'In review', True)]
STAGES = ['Awareness', 'Education', 'Assessment']
NEXT = {'Draft': ('Send for review', 'send', 'Sent for review', 'The lesson is In review. One person reviews and publishes it (C-D2).'),
        'In review': ('Approve and publish', 'check', 'Published', 'Customers see the lesson now. Hindi text is present (C-D4).'),
        'Published': ('Unpublish', 'undo', 'Unpublished', 'The lesson is back to Draft and customers no longer see it.')}


def lrow(l, hide=False):
    code, st, title, s, hi = l
    lab, icon, tt, tb = NEXT[s]
    kind = 'btn-outline' if s == 'In review' else 'btn-neutral'
    return (f'<div class="cnt-lrow" data-status="{s}" data-t="{E(title.lower())}"><span class="code">{code}</span>'
            f'<a class="ttl" href="{ED}#main">{title}</a>'
            f'{badge("EN + HI", "b-primary", True) if hi else badge("EN only", "b-warning", True)}{status(s)}'
            f'<span class="acts">{toast_btn("", "info", "Moved", "Order changed.", icon="chevL") if False else ""}'
            f'{toast_btn(lab, "success", tt, tb, kind, icon)}'
            f'{lnk("Edit", ED + "#main", "btn-neutral", "edit")}'
            f'{btn("Delete", "btn-danger-outline", "x", "data-open=delM data-name=" + chr(34) + E(title) + chr(34))}</span></div>')


def stage(name, i, lessons, shown=True):
    n = len(lessons)
    pub = sum(1 for l in lessons if l[3] == 'Published')
    arrows = toast_btn('', 'info', 'Stage moved', 'The customer sees the stages in this order.', icon='chevL') if False else ''
    if not shown:
        body = '<div class="cnt-empty"><span>No lessons match this search and status.</span></div>'
    elif not lessons:
        body = empty('layers', f'No lessons in {name} yet', 'Customers do not see a stage until it has a published lesson. Add the first lesson.',
                     lnk('Add lesson', ED + '#new-lesson-empty-form', 'btn-primary', 'plus'))
    else:
        body = ''.join(lrow(l) for l in lessons)
    return (f'<section class="cnt-stage"><div class="cnt-stage-h"><h2>Stage {i + 1}: {name}</h2>'
            f'<span class="grow">{n} lesson{'' if n == 1 else 's'}, {pub} published</span>'
            f'{toast_btn("Move up", "info", "Stage moved", "The customer sees the stages in this order.", icon="chevL") if i else ""}'
            f'{toast_btn("Move down", "info", "Stage moved", "The customer sees the stages in this order.", icon="chevR") if i < 2 else ""}'
            f'{lnk("Add lesson", ED + "#new-lesson-empty-form", "btn-neutral", "plus")}</div>{body}</section>')


def block(empty_stage='', nomatch=False, filt='All statuses', q=''):
    out = ''
    for i, s in enumerate(STAGES):
        ls = [l for l in LESSONS if l[1] == s] if s != empty_stage else []
        out += stage(s, i, ls, not nomatch)
    bar = toolbar(search('q' + ('n' if nomatch else ''), 'Search lessons', q),
                  fsel('f' + ('n' if nomatch else ''), ['All statuses', 'Draft', 'In review', 'Published'], filt, 'Status'),
                  btn('Clear filters', 'btn-text', '', 'data-clear=1') if nomatch else '')
    return card('', bar + f'<div class="lessons" data-main="{0 if nomatch else 1}">{out}</div>', pad=False)


notes = alert('info', 'The programme the customer sees, in order',
              'Quiz questions are managed in the <a href="HF-CNT-29-quiz-question-bank.html">question bank</a>. A lesson goes Draft, In review, Published; one person reviews and publishes (C-D2). The tenant administrator has the same rights (C-D1). Customers see only Published lessons and can skip any lesson. (C-D3 is still open.)')
acts = btn('Add stage', 'btn-neutral', 'plus', 'data-open=stgM') + lnk('Add lesson', ED + '#new-lesson-empty-form', 'btn-primary', 'plus', sm=False)
acts = acts.replace('class="btn btn-neutral sm"', 'class="btn btn-neutral"')
main = crumbs('Content', 'Stages and lessons') + head('Stages and lessons', 'The programme the customer sees, in order. Suraksha Mitra has three stages: Awareness, Education and Assessment.', acts) + notes + '<div style="height:16px"></div>' + views(**{
    'main': block(),
    'no-lessons-in-a-stage': block(empty_stage='Assessment'),
    'filter-with-no-match': block(nomatch=True, filt='In review', q='helmet')})
modals = (modal('stgM', 'Add a stage', fld('stgName', 'Stage name', '', True, 'A stage groups lessons, for example Awareness. It is added at the end; move it up or down. There is no fixed number of stages.', 'input'),
                '<button class="btn btn-neutral" type="button" data-close="stgM">Cancel</button><button class="btn btn-primary" type="button" id="stgGo">Add stage</button>') +
          modal('delM', 'Delete this lesson?', '<p id="delTxt" style="margin:0">The lesson will be removed from the draft programme. A Published lesson stays live until the change is published.</p>',
                '<button class="btn btn-neutral" type="button" data-close="delM">Cancel</button><button class="btn btn-danger" type="button" id="delGo">Delete</button>'))
js = COMMON_JS + r"""
document.addEventListener('click', function (e) {
  var d = e.target.closest('[data-name]'); if (d) $('delTxt').innerHTML = 'The lesson <strong>' + A.esc(d.dataset.name) + '</strong> will be removed from the draft programme. A Published lesson stays live until the change is published.';
});
$('stgGo').onclick = function () { if (!$('stgName').value.trim()) { A.validate($('stgName').closest('.modal-body')); return; } A.close('stgM'); A.toast('success', 'Stage added', 'It is added at the end. Customers see it once it has a published lesson.'); };
$('delGo').onclick = function () { A.close('delM'); A.toast('success', 'Lesson deleted'); };
function flt(root) {
  var q = (root.querySelector('input[type=search]').value || '').toLowerCase(), s = root.querySelector('select').value;
  [].forEach.call(root.querySelectorAll('.cnt-lrow'), function (r) { r.hidden = !((s === 'All statuses' || r.dataset.status === s) && (!q || r.dataset.t.indexOf(q) >= 0)); });
}
[].forEach.call(document.querySelectorAll('[data-main="1"]'), function (b) { var c = b.closest('.card'); c.addEventListener('input', function () { flt(c); }); c.addEventListener('change', function () { flt(c); }); });
document.addEventListener('click', function (e) { if (e.target.closest('[data-clear]')) A.state('main'); });
window.onState = function (s) { };
"""
page('HF-CNT-27-stages-and-lessons-list.html', 'Stages and lessons list', 'lessons', sid('27'), 'wf-27-stages-and-lessons-list.html',
     states(('main', 'Main view'), ('no-lessons-in-a-stage', 'No lessons in a stage'), ('filter-with-no-match', 'Filter with no match')), main, modals, js,
     desc='The three stages and their lessons, with status.')
