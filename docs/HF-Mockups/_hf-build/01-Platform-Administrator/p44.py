from hfkit import *
from pltdata import *

# WF-44 Tenant details and lifecycle. Active = Hero MotoCorp; Suspended and Offboarded = Demo Motors (the trial that ended).
T = {t['id']: t for t in TENANTS}

def detail(t, state, hist, banner='', btns='', dealers=None, cust=None, models=True):
    d = dealers if dealers is not None else t['dealers']; c = cust if cust is not None else t['cust']
    kv = ''.join(f'<div><dt>{k}</dt><dd>{v}</dd></div>' for k, v in [('Company', t['name']), ('Short code', t['code']), ('Programme', t['prog']), ('Region', t['region']),
                 ('Language', t['lang']), ('Created', t['created']), ('Primary contact', t['contact']), ('Email', t['email']), ('Dealers', d), ('Customers', c)])
    side = ''
    if models:
        side = ('<div class="g2">' + card('Models and avatar', f'<p style="margin-top:0">{t["engine"]}</p><a class="btn btn-neutral sm" href="{MODELS_PG}">Change mapping</a>')
                + card('Limits and usage', ('<p style="margin-top:0">4,120 of 5,000 assistant questions this month</p>' if t['id'] == 'hero' else '<p style="margin-top:0">880 of 2,000 assistant questions last month</p>')
                       + f'<a class="btn btn-neutral sm" href="{LIMITS_PG}">See limits and usage</a>') + '</div>')
    hr = [f'<tr><td>{w}</td><td>{x}</td><td>{b}</td><td>{r}</td></tr>' for w, x, b, r in hist]
    return (crumbs((('Tenants', TENANTS_PG)), t['name'])
            + f'<div class="page-head"><div><div class="ph-head"><h1>{t["name"]}</h1>{state_badge(state)}</div><p>{t["prog"]} · {t["code"]}</p></div><div class="page-actions">{btns}</div></div>'
            + banner + card('Details', f'<dl class="kv">{kv}</dl>', right=state_badge(state)) + side
            + card('History', table(['When', 'Change', 'By', 'Reason'], hr), sub='Every change of state, with who made it and why', pad=False))

H_hero = [('02 Nov 2026, 11:20', 'Tenant created', 'Anita Rao (Deepmindz)', 'First tenant, signed contract')]
H_demo = [('08 Dec 2026, 10:00', 'Tenant created', 'Anita Rao (Deepmindz)', 'Trial'),
          ('04 Jan 2027, 17:40', 'Suspended', 'Anita Rao (Deepmindz)', 'Trial ended before the contract was signed')]
H_demo_off = H_demo + [('18 Jan 2027, 12:10', 'Offboarded', 'Anita Rao (Deepmindz)', 'Trial finished; customer data removed. The record is kept for the agreed period (Q-020).')]
b_susp = '<button class="btn btn-neutral" type="button" data-open="susM">Suspend</button>'
b_off = '<button class="btn btn-danger-outline" type="button" data-open="offM">Offboard</button>'
b_rea = '<button class="btn btn-primary" type="button" data-open="reaM">Reactivate</button>'
main = views(
    active=detail(T['hero'], 'Active', H_hero, btns=b_susp + b_off),
    suspended=detail(T['demo'], 'Suspended', H_demo, btns=b_rea + b_off,
                     banner=alert('warning', 'This tenant is suspended', 'Its dealers and customers see "programme paused". Nothing has been deleted.', 'ban') + '<div style="height:24px"></div>'),
    offboarded=detail(T['demo'], 'Offboarded', H_demo_off, dealers=0, cust=0, models=False,
                      banner=alert('info', 'This tenant is offboarded', 'Customer data and keys were removed; only the record below is kept. There are no actions left.', 'archive' if False else 'info') + '<div style="height:24px"></div>'))
modals = (modal('susM', 'Suspend Hero MotoCorp?', '<p style="margin-top:0">Sign-in and API access stop at once. Nothing is deleted.</p><form id="fS">'
                + fld('susR', 'Reason', '', True, 'For example: contract not renewed.', 'input') + '</form>',
                '<button class="btn btn-neutral" type="button" data-close="susM">Cancel</button><button class="btn btn-danger" type="button" id="susGo">Suspend</button>')
          + modal('reaM', 'Reactivate Demo Motors?', '<p style="margin:0">Service returns and all progress is still there.</p>',
                  '<button class="btn btn-neutral" type="button" data-close="reaM">Cancel</button><button class="btn btn-primary" type="button" id="reaGo">Reactivate</button>')
          + modal('offM', 'Offboard Demo Motors?',
                  '<div style="margin-bottom:12px">' + alert('danger', 'This cannot be undone', 'It removes the tenant\'s customers, progress and keys for good. A record of the offboarding is kept.', 'alert') + '</div>'
                  '<form id="fO">' + fld('offR', 'Reason', '', True, 'For example: contract ended.', 'input') + '</form>',
                  '<button class="btn btn-neutral" type="button" data-close="offM">Cancel</button><button class="btn btn-danger" type="button" id="offNext">Continue</button>', sub='Step 1 of 2: a reason')
          + modal('off2M', 'Type DEMO to confirm', '<p style="margin-top:0">Confirm with the tenant code. Customer data and keys of Demo Motors are removed.</p><form id="fO2">'
                  + fld('offC', 'Tenant code', '', True, 'The short code is DEMO.', 'input') + '</form>',
                  '<button class="btn btn-neutral" type="button" data-close="off2M">Cancel</button><button class="btn btn-danger" type="button" id="offGo">Offboard Demo Motors</button>', sub='Step 2 of 2'))
js = r"""
$('susGo').onclick = function () { if (!A.validate($('fS'))) return; A.close('susM'); A.toast('success', 'Hero MotoCorp suspended', 'The reason is saved in the history.'); A.state('suspended'); };
$('reaGo').onclick = function () { A.close('reaM'); A.toast('success', 'Demo Motors is active again'); A.state('active'); };
$('offNext').onclick = function () { if (!A.validate($('fO'))) return; A.close('offM'); A.open('off2M'); };
$('offGo').onclick = function () {
  var f = $('offC').closest('.field');
  if ($('offC').value.trim().toUpperCase() !== 'DEMO') { f.classList.add('invalid'); f.querySelector('.err span').textContent = 'The code does not match. Nothing was changed.'; return; }
  A.close('off2M'); A.toast('success', 'Demo Motors offboarded', 'Customer data removed.'); A.state('offboarded');
};
window.onState = function (s, v) {};
"""
page(DETAIL_PG, 'Tenant details and lifecycle', 'tenants', sid('44'), 'wf-44-tenant-details-and-lifecycle.html',
     states(('main', 'Main view', 'active'), ('active', 'Active', 'active'), ('suspended', 'Suspended', 'suspended'), ('offboarded', 'Offboarded', 'offboarded'),
            ('suspend-dialog', 'Suspend dialog', 'active', 'susM'), ('offboard-dialog', 'Offboard dialog, step 1', 'suspended', 'offM'),
            ('offboard-confirm', 'Offboard dialog, step 2', 'suspended', 'off2M')), main, modals, js,
     desc='One tenant: details, suspend, reactivate, offboard and the history of changes.')
