"""Shared small helpers for the Content Owner pages (IA 03)."""
from hfkit import *

TONE = {'Published': 'b-success', 'In review': 'b-warning', 'Draft': 'b-neutral', 'Archived': 'b-neutral', 'Flagged': 'b-danger', 'To review': 'b-warning',
        'Draft answer added': 'b-success', 'Not relevant': 'b-neutral'}
CUS = '../05-Customer/'
LESSON_PREVIEW = CUS + 'HF-CUS-06-lesson-tip-awareness.html'
QUIZ_PREVIEW = CUS + 'HF-CUS-12-quiz-question.html'


def status(s):
    return badge(s, TONE.get(s, 'b-neutral'))


def btn(label, kind='btn-neutral', icon='', attrs='', sm=True):
    return f'<button type="button" class="btn {kind}{" sm" if sm else ""}" {attrs}>{ic(icon) if icon else ""}{label}</button>'


def lnk(label, href, kind='btn-neutral', icon='', sm=True, attrs=''):
    return f'<a class="btn {kind}{" sm" if sm else ""}" href="{href}" {attrs}>{ic(icon) if icon else ""}{label}</a>'


def toast_btn(label, tone, title, body='', kind='btn-neutral', icon='', sm=True):
    return btn(label, kind, icon, f'data-toast="{tone}|{E(title)}|{E(body)}"', sm)


def empty(icon, title, body, action=''):
    return f'<div class="cnt-empty"><span class="ico">{ic(icon)}</span><b>{title}</b><span>{body}</span>{action}</div>'


def sel(id, label, options, val=None):
    return (f'<div class="field"><label for="{id}">{label}</label><select class="select" id="{id}">' +
            ''.join(f'<option{" selected" if o == val else ""}>{o}</option>' for o in options) + '</select></div>')


def toolbar(*items):
    return '<div class="toolbar">' + ''.join(items) + '</div>'


def search(id, ph, val=''):
    return f'<div class="search">{ic("search")}<input class="input" id="{id}" type="search" placeholder="{ph}" value="{E(val)}" aria-label="{ph}"></div>'


def fsel(id, options, val=None, label=''):
    return f'<select class="select" id="{id}" aria-label="{label or id}">' + ''.join(f'<option{" selected" if o == val else ""}>{o}</option>' for o in options) + '</select>'


def inp(id, label, val='', req=False, help='', err=''):
    """Single-line field with an optional visible error (invalid)."""
    f = fld(id, label, val, req, help, 'input')
    if err:
        f = f.replace('class="field"', 'class="field invalid"', 1).replace('<span></span>', f'<span>{err}</span>', 1)
    return f


def txt(id, label, val='', req=False, help='', err=''):
    f = fld(id, label, val, req, help, 'textarea')
    if err:
        f = f.replace('class="field"', 'class="field invalid"', 1).replace('<span></span>', f'<span>{err}</span>', 1)
    return f


COMMON_JS = r"""
document.addEventListener('click', function (e) {
  var t = e.target.closest('[data-toast]'); if (!t) return;
  var p = t.dataset.toast.split('|'); A.toast(p[0], p[1], p[2] || '');
});
"""
