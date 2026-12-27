from hfkit import *
from tenhelp import *

# WF-38 Usage and limits. T-D12: limits for Hero are 5,000 assistant questions, 1,000 language-model calls, 3,000 speech minutes a month; at the limit approved answers only.
# Limits are set by the platform (WF-46); the tenant sees them and may ask for a change.
LIM = [('Assistant questions', 5000, 'questions'), ('Language-model calls', 1000, 'calls'), ('Speech minutes', 3000, 'minutes')]
USE = {
    'main': [2140, 340, 2460],
    'limit': [3890, 1000, 1710],
    'none': [0, 0, 0],
}


def tone(p):
    return ('bad', 'b-danger', 'Limit reached') if p >= 100 else (('warn', 'b-warning', 'Over 80%') if p >= 80 else ('', 'b-success', 'Within limit'))


def panels(vals):
    out = ''
    for (name, lim, unit), u in zip(LIM, vals):
        p = round(u * 100 / lim)
        t, b, lab = tone(p)
        out += card(name, f'<div style="font:700 var(--fs-7)/32px var(--font-heading)">{u:,} <span class="muted" style="font:500 var(--fs-3)/20px var(--font-body)">of {lim:,} {unit}</span></div>'
                    f'<div style="margin:10px 0 6px">{bar(p, t)}</div><div style="display:flex;justify-content:space-between" class="muted"><span>{p}% used</span><span>{max(lim - u, 0):,} left</span></div>'
                    f'<div style="margin-top:12px"><button class="btn btn-neutral sm" type="button" data-open="reqD" data-what="{name}">Ask for more</button></div>', right=badge(lab, b))
    return f'<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(280px,1fr))">{panels_wrap(out)}</div>'


def panels_wrap(x):
    return x


def acts():
    return ('<div style="display:flex;gap:8px;align-items:flex-end">' + sel('per', 'Period', ['This month (Jan 2027)', 'Last month (Dec 2026)'], 'This month (Jan 2027)', dis=False)
            + '<button class="btn btn-primary" type="button" data-open="reqD">Request a change</button></div>')


platform = f'<p class="help">{ic("info", "sm")} Limits are set by the platform owner, so you can see them but not change them. When a limit is reached the assistant keeps answering from approved content only (T-D12). The platform side is on Limits and usage (all tenants).</p>'


def view(k, vals, extra=''):
    return head('Usage and limits', 'What the programme has used against the limits for your tenant, since 01 Jan 2027.', acts()) + extra + panels(vals) + platform


warn = alert('warning', 'Speech minutes is over 80% of the limit', '2,460 of 3,000 minutes are used. You can ask the platform owner for more.', 'alert') + '<div style="height:16px"></div>'
reach = alert('danger', 'Language-model calls: limit reached', 'All 1,000 calls of January 2027 are used. Until 01 Feb 2027 the assistant answers from <strong>approved answers only</strong> (T-D12). Customers can still ask questions.', 'ban') + '<div style="height:16px"></div>'
nouse = alert('info', 'No usage yet this month', 'Usage appears when customers start asking the assistant. Limits are shown below.', 'info') + '<div style="height:16px"></div>'

main = crumbs('Usage and limits') + views(main=view('m', USE['main'], warn), limit_reached=view('l', USE['limit'], reach), no_usage=view('n', USE['none'], nouse))

modals = drawer('reqD', 'Request a change to a limit', '<form id="fReq" class="stack"><p class="muted" style="margin:0">Goes to the platform owner (Anita Rao, Deepmindz).</p>'
                + sel('rw', 'Which limit', [l[0] for l in LIM], 'Speech minutes')
                + fld('rn', 'New limit you need', '4000', kind='input', type='number', help='Now: 3,000 minutes a month.')
                + fld('ry', 'Why do you need it', 'Kiosk use at the pilot dealers is higher than planned.') + '</form>',
                '<button class="btn btn-neutral" type="button" data-close="reqD">Cancel</button><button class="btn btn-primary" type="button" id="reqGo">Send request</button>')

js = r"""
document.addEventListener('click', function (e) { var b = e.target.closest('[data-what]'); if (b) { var s = document.querySelector('#reqD select'); s.value = b.dataset.what; } });
[].forEach.call(document.querySelectorAll('[id^=per-]'), function (p) { p.addEventListener('change', function () { A.toast('info', 'Period: ' + p.value, 'Sample figures. December 2026 had pilot testing only.'); }); });
$('reqGo').onclick = function () { if (!A.validate($('fReq'))) return; A.close('reqD'); A.toast('success', 'Request sent', 'The platform owner replies by email.'); };
window.onState = function (s, v) { };
"""
page('HF-TEN-38-usage-and-limits.html', 'Usage and limits', 'usage', sid('38'), 'wf-38-usage-and-limits.html',
     states(('main', 'Main view'), ('limit-reached', 'Limit reached', 'limit_reached'), ('no-usage-yet', 'No usage yet', 'no_usage'),
            ('request-change', 'Request a change (dialog)', 'main', 'reqD')), main, modals, js,
     desc='Assistant and speech usage against the tenant limits.')
