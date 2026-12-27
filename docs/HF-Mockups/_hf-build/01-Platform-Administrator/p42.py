from hfkit import *
from pltdata import *

# WF-42 Tenants (P-D1: the landing page after sign-in; P-D2: console in the first release, commands until then)
def row(t):
    return (f'<tr data-name="{E(t["name"] + " " + t["code"] + " " + t["prog"]).lower()}" data-state="Active" data-id="{t["id"]}" data-tn="{E(t["name"])}">'
            f'<td><a href="{DETAIL_PG}#{"active" if t["id"] == "hero" else "active"}"><b>{t["name"]}</b></a>{note_badge(t["note"])}</td>'
            f'<td class="mono">{t["code"]}</td><td>{t["prog"]}</td><td class="num">{t["dealers"]}</td><td class="num">{t["cust"]}</td>'
            f'<td class="st">{state_badge("Active")}</td>'
            f'<td class="act"><span class="rowact"><a class="btn btn-neutral sm" href="{DETAIL_PG}">Open</a>'
            f'<a class="btn btn-text sm" href="{MODELS_PG}">Models</a><a class="btn btn-text sm" href="{LIMITS_PG}">Limits</a>'
            f'<button class="btn btn-neutral sm act-btn" type="button" data-susp="1">Suspend</button></span></td></tr>')

hdr = ['Tenant', 'Code', 'Programme', 'num:Dealers', 'num:Customers', 'State', 'act:Actions']
tb = table(hdr, [row(t) for t in TENANTS]).replace('<table class="tbl "', '<table class="tbl" id="tt"')
toolbar = ('<div class="toolbar"><label class="search"><span class="sr-only">Search tenant, code or programme</span>' + ic('search') +
           '<input class="input" id="q" type="search" placeholder="Search tenant, code or programme"></label>'
           '<select class="select" id="stf" aria-label="State"><option>All states</option><option>Active</option><option>Suspended</option><option>Offboarded</option></select></div>')
tot = sum(t['customers'] for t in TENANTS)
stats = tiles(kpi('Active', '<span id="nA">3</span>', 'Hero MotoCorp, Demo Motors, Sunrise Two-Wheelers', 'checkC', 'ok'),
              kpi('Suspended', '<span id="nS">0</span>', 'Service paused, nothing deleted', 'ban', 'warn'),
              kpi('Offboarded', '<span id="nO">0</span>', 'Customer data removed', 'archive' if False else 'file'),
              kpi('Customers across tenants', f'{tot:,}', 'Active and suspended tenants', 'users'))
actions = f'<a class="btn btn-primary" href="{CREATE_PG}">{ic("plus")}Create a tenant</a>'
note = alert('info', 'Suspend and Reactivate are done here', 'Offboarding, which removes customer data, is done on the tenant\'s own page after a second confirmation. '
             'Deepmindz staff use the control-panel commands until this console is released (P-D2).')

main = crumbs('Tenants') + head('Tenants', 'Every manufacturer on the platform, with its state. You land here after sign-in (P-D1).', actions) + views(
    main=stats + card('Tenants', toolbar + tb + '<div class="empty" id="noMatch" hidden><b>No tenant matches</b><span class="muted">Clear the search or the state filter.</span></div>', pad=False) + note,
    no_tenants_yet=card('', '<div class="empty"><span class="ico">' + ic('building') + '</span><h2>No tenants yet</h2>'
        '<p class="muted" style="margin:0;max-width:50ch">Create the first tenant: company, programme and its first administrator. The administrator receives an invitation to set a password.</p>'
        f'<a class="btn btn-primary" href="{CREATE_PG}">{ic("plus")}Create a tenant</a></div>'),
    loading=card('Tenants', table(hdr, [('<tr>' + '<td><span class="skel w1"></span></td><td><span class="skel w2"></span></td><td><span class="skel w3"></span></td>' * 1
        + '<td class="num"><span class="skel w2"></span></td><td class="num"><span class="skel w2"></span></td><td><span class="skel w2"></span></td><td class="act"><span class="skel w3"></span></td></tr>') for _ in range(3)]) , pad=False))

modals = (modal('susM', 'Suspend <span id="susN">Demo Motors</span>?',
                '<p style="margin-top:0">Sign-in and API access stop at once and customers see "programme paused". Nothing is deleted. A reason is required.</p>'
                '<form id="fS">' + fld('susR', 'Reason', '', True, 'For example: contract not renewed. It is kept in the tenant history.', 'input') + '</form>',
                '<button class="btn btn-neutral" type="button" data-close="susM">Cancel</button><button class="btn btn-danger" type="button" id="susGo">Suspend</button>')
          + modal('reaM', 'Reactivate <span id="reaN">Demo Motors</span>?',
                  '<p style="margin:0">Service returns for its dealers and customers. Their progress is still there.</p>',
                  '<button class="btn btn-neutral" type="button" data-close="reaM">Cancel</button><button class="btn btn-primary" type="button" id="reaGo">Reactivate</button>'))
js = r"""
var cur = null;
function recount() {
  var r = [].slice.call(document.querySelectorAll('#tt tbody tr')), c = {Active: 0, Suspended: 0, Offboarded: 0};
  r.forEach(function (x) { c[x.dataset.state]++; });
  $('nA').textContent = c.Active; $('nS').textContent = c.Suspended; $('nO').textContent = c.Offboarded;
}
function filt() {
  var q = $('q').value.trim().toLowerCase(), s = $('stf').value, n = 0;
  [].forEach.call(document.querySelectorAll('#tt tbody tr'), function (r) {
    var ok = (s === 'All states' || r.dataset.state === s) && (!q || r.dataset.name.indexOf(q) >= 0); r.hidden = !ok; if (ok) n++; });
  $('noMatch').hidden = n > 0; $('tt').parentNode.hidden = n === 0;
}
$('q').oninput = filt; $('stf').onchange = filt;
document.addEventListener('click', function (e) {
  var b = e.target.closest('.act-btn'); if (!b) return;
  cur = b.closest('tr');
  if (cur.dataset.state === 'Active') { $('susN').textContent = cur.dataset.tn; $('susR').value = ''; A.open('susM'); }
  else { $('reaN').textContent = cur.dataset.tn; A.open('reaM'); }
});
function mark(tone, label, btn) {
  cur.dataset.state = label; cur.querySelector('.st').innerHTML = '<span class="badge ' + tone + '">' + label + '</span>';
  cur.querySelector('.act-btn').textContent = btn; recount(); filt();
}
$('susGo').onclick = function () {
  if (!A.validate($('fS'))) return;
  mark('b-warning', 'Suspended', 'Reactivate'); A.close('susM'); A.toast('success', cur.dataset.tn + ' suspended', 'The reason is saved in its history.');
};
$('reaGo').onclick = function () { mark('b-success', 'Active', 'Suspend'); A.close('reaM'); A.toast('success', cur.dataset.tn + ' is active again'); };
window.onState = function (s, v) {
  if (s === 'suspend-dialog') { cur = document.querySelector('#tt tbody tr[data-id=demo]'); $('susN').textContent = 'Demo Motors'; A.open('susM'); }
};
"""
page(TENANTS_PG, 'Tenants', 'tenants', sid('42'), 'wf-42-tenants.html',
     states(('main', 'Main view', 'main'), ('no-tenants-yet', 'No tenants yet', 'no_tenants_yet'), ('loading', 'Loading', 'loading'),
            ('suspend-dialog', 'Suspend dialog', 'main', 'susM')), main, modals, js,
     desc='Every manufacturer on the platform, with its state.')
