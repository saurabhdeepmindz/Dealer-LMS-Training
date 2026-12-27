from hfkit import *
from pltdata import *

# WF-46 Limits and usage (all tenants). Figures are sample figures (assumption: SAMPLE-DATA.md gives none).
def fmt(n): return f'{n:,}'
def cell(u, l):
    if l is None:
        return f'<div class="plt-use"><span class="t warn">{fmt(u)} used, no limit set</span><small>Set a limit to stop runaway use</small></div>'
    if l == 0: return '<span class="muted">Off</span>'
    p = round(u * 100 / l); tone = 'over' if p >= 100 else 'warn' if p >= 80 else ''
    lab = f' · {"at or over the limit" if p >= 100 else "over 80%"}' if tone else ''
    return (f'<div class="plt-use"><span class="t {tone}">{fmt(u)} of {fmt(l)} ({p}%){lab}</span>'
            f'<div class="plt-bar {tone}" role="progressbar" aria-valuenow="{min(p,100)}" aria-valuemin="0" aria-valuemax="100"><i style="width:{min(p,100)}%"></i></div></div>')
BASE = {'HERO': [(4120, 5000), (340, 1000), (1980, 3000)], 'DEMO': [(880, 2000), (120, 400), (410, 1000)], 'SUNR': [(0, 2000), (0, 400), (0, 1000)]}
def rows(over=False, nolim=False):
    out = []
    for t in TENANTS:
        u = [list(x) for x in BASE[t['code']]]
        if over and t['code'] == 'DEMO': u[0] = [2140, 2000]
        if nolim and t['code'] == 'DEMO': u[1] = [120, None]
        out.append(f'<tr data-n="{t["name"].lower()}"><td><b>{t["name"]}</b> {state_badge(t["state"])}{note_badge(t["note"])}</td><td>{cell(*u[0])}</td><td>{cell(*u[1])}</td><td>{cell(*u[2])}</td>'
                   f'<td class="act"><button class="btn btn-neutral sm" type="button" data-open="limD" data-tn="{t["name"]}">Set limits</button></td></tr>')
    return out
H = ['Tenant', 'Assistant questions', 'Language-model calls', 'Speech minutes', 'act:Limits']
tool = ('<div class="toolbar"><label class="search"><span class="sr-only">Search tenant</span>' + ic('search') + '<input class="input" id="q" type="search" placeholder="Search tenant"></label>'
        '<select class="select" id="per" aria-label="Period"><option>This month</option><option>Last month</option></select>'
        f'<button class="btn btn-neutral" type="button" id="exp">{ic("download")}Export</button></div>')
warn80 = alert('warning', 'Hero MotoCorp has passed 80% of a limit', 'Assistant questions: 4,120 of 5,000 (82%). The tenant administrators are warned at 80%.', 'alert')
over = alert('danger', 'Demo Motors is over a limit', 'Assistant questions: 2,140 of 2,000 (107%). At the limit the capability stops with a clear message to the customer; the assistant keeps answering from approved content only.', 'alertC')
nolim = alert('info', 'Demo Motors has no limit set for language-model calls', '120 calls used. Open Set limits to give it a monthly limit. A limit of 0 means none allowed.', 'info')
gap = '<div style="height:24px"></div>'
foot = alert('info', 'At a limit the capability stops', 'The customer sees a clear message and the assistant keeps answering from approved content only. Invoicing is outside the platform.')
def view(alerts, rws, title='All tenants'):
    return alerts + gap + card(title, tool + table(H, rws).replace('<table class="tbl "', '<table class="tbl tt"'), pad=False) + gap + foot
sk = lambda: '<tr><td><span class="skel w1"></span></td>' + '<td><span class="skel w3"></span></td>' * 3 + '<td class="act"><span class="skel w2"></span></td></tr>'
main = crumbs('Limits and usage') + head('Limits and usage', 'What each tenant has used against its limits, with switches for the assistant (sample figures).') + views(
    main=view(warn80, rows()), over_100=view(over, rows(over=True)), no_limit_set=view(nolim, rows(nolim=True)),
    loading=card('All tenants', table(H, [sk() for _ in range(3)]), pad=False))
sw = lambda i, t, s, on: f'<label class="sw"><input type="checkbox" id="{i}"{" checked" if on else ""}><span><b>{t}</b><small>{s}</small></span></label>'
dr = drawer('limD', 'Limits for <span id="limN">Hero MotoCorp</span>',
            '<p class="muted" style="margin-top:0">Monthly limits and switches.</p><form id="fL" novalidate><div style="display:grid;gap:14px">'
            + fld('lq', 'Assistant questions per month', '5000', False, 'A whole number. 0 means none.', 'input', type='number')
            + fld('ll', 'Language-model calls per month', '1000', False, '', 'input', type='number')
            + fld('ls', 'Speech minutes per month', '3000', False, '', 'input', type='number')
            + fld('lv', 'Voice conversation length (seconds)', '300', False, 'Platform default is 300 seconds (5 minutes). From 30 to 1800.', 'input', type='number')
            + '<div>' + sw('sf', 'Language-model fallback for the assistant', 'Used only after approved answers', True) + sw('sw', 'WhatsApp sharing', 'Tenant can share through WhatsApp', False)
            + sw('sa', 'Public API access', 'For the tenant\'s own systems', False) + '</div></div></form>',
            '<button class="btn btn-neutral" type="button" data-close="limD">Cancel</button><button class="btn btn-primary" type="button" id="limGo">Save</button>')
js = r"""
document.addEventListener('click', function (e) { var b = e.target.closest('[data-tn]'); if (b) $('limN').textContent = b.dataset.tn; });
$('q') && ([].forEach.call(document.querySelectorAll('#q'), function (q) { q.oninput = function () {
  var s = q.value.trim().toLowerCase(); [].forEach.call(q.closest('[data-view]').querySelectorAll('tbody tr'), function (r) { r.hidden = !!s && r.dataset.n.indexOf(s) < 0; }); }; }));
[].forEach.call(document.querySelectorAll('#exp'), function (b) { b.onclick = function () { A.toast('success', 'Usage exported', 'This month, all tenants (sample).'); }; });
$('limGo').onclick = function () {
  var ok = true;
  ['lq', 'll', 'ls', 'lv'].forEach(function (k) { var v = $(k).value, n = Number(v), f = $(k).closest('.field');
    var bad = !/^\d+$/.test(v) || (k === 'lv' && (n < 30 || n > 1800));
    f.classList.toggle('invalid', bad); if (bad) { ok = false; f.querySelector('.err span').textContent = k === 'lv' ? 'Enter seconds from 30 to 1800.' : 'Enter a whole number (0 means none).'; } });
  if (!ok) return; A.close('limD'); A.toast('success', 'Limits and switches saved', 'For ' + $('limN').textContent + '.');
};
window.onState = function (s, v) {};
"""
page(LIMITS_PG, 'Limits and usage (all tenants)', 'limits', sid('46'), 'wf-46-limits-and-usage-all-tenants.html',
     states(('main', 'Main view', 'main'), ('over-100', 'Over 100%', 'over_100'), ('no-limit-set', 'No limit set', 'no_limit_set'), ('loading', 'Loading', 'loading'),
            ('limits-drawer', 'Set limits drawer', 'main', 'limD')), main, dr, js,
     desc='Usage against limits for every tenant; set limits and switches.')
