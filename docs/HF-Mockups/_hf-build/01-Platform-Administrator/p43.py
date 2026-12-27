from hfkit import *
from pltdata import *

# WF-43 Create a tenant: four steps (company, programme, first administrator, review)
STEPS = ['Company', 'Programme', 'First administrator', 'Review']
stepnav = '<ol class="stepnav" id="sn">' + ''.join(f'<li data-i="{i}"><b>{i + 1}</b> {s}</li>' for i, s in enumerate(STEPS)) + '</ol>'

def panel(i, title, body):
    return f'<div data-step="{i}"{"" if i == 0 else " hidden"}>' + card(title, body) + '</div>'

s0 = ('<div class="form-grid">' + fld('cn', 'Company name', '', True, '', 'input')
      + fld('cc', 'Short code', '', True, '3 to 6 letters. Used in reports and links.', 'input')
      + fld('cr', 'Region (where data is kept)', 'India', False, 'India is the only region now.', 'select', ['India'])
      + fld('cl', 'Default language', 'English and Hindi', False, '', 'select', ['English', 'Hindi', 'English and Hindi']) + '</div>')
s1 = ('<div style="display:grid;gap:16px;max-width:560px">' + fld('cp', 'Programme name shown to customers', '', True, 'For Hero MotoCorp this is Suraksha Mitra. Logo and colours are set later by the tenant.', 'input')
      + '<label class="check"><input type="checkbox" id="cd" checked> Use the platform default models and avatar</label>'
      + '<div id="cdn" hidden>' + alert('info', 'Choose the tenant\'s own set later', 'Pick it on the Models and avatar page after the tenant is created.') + '</div></div>')
s2 = ('<div class="form-grid">' + fld('an', 'Administrator\'s name', '', True, '', 'input')
      + fld('ae', 'Administrator\'s work email', '', True, 'An invitation to set a password goes here.', 'input', type='email') + '</div>')
s3 = ('<dl class="kv" id="rv"></dl><p class="muted" style="margin:16px 0 0;font-size:var(--fs-2)">The tenant starts Active with the default limits. Nothing is shared with any other tenant.</p>')
foot = ('<div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn btn-neutral" type="button" id="bk" hidden>Back</button>'
        '<button class="btn btn-primary" type="button" id="nx">Next</button>'
        '<button class="btn btn-primary" type="button" id="mk" hidden>Create tenant and send invitation</button>'
        f'<a class="btn btn-neutral" href="{TENANTS_PG}">Cancel</a></div>')
wiz = ('<div id="dupA" hidden>' + alert('danger', 'This short code is already used', 'Hero MotoCorp already has HERO. Another short code is needed. Use 3 to 6 letters.', 'alertC') + '<div style="height:16px"></div></div>'
       + stepnav + '<form id="fW" novalidate>' + panel(0, 'Company', s0) + panel(1, 'Programme', s1) + panel(2, 'First administrator', s2) + panel(3, 'Review', s3) + '</form>' + foot)

def done(failed):
    nxt = ('<ol style="margin:0;padding-left:20px;display:grid;gap:6px">'
           '<li>An invitation goes to <strong>pm@sunrise-two-wheelers.example</strong> to set a password.</li>'
           '<li>The tenant starts with the platform default models and avatar, and the default limits.</li>'
           '<li>The administrator adds dealers, branding and content from the tenant console.</li></ol>')
    al = (alert('warning', 'The invitation email could not be sent', 'Sunrise Two-Wheelers is created and Active, but <strong>pm@sunrise-two-wheelers.example</strong> did not receive the invitation. Check the address, then send it again. An invitation can be sent again.', 'alertC') + '<div style="height:16px"></div>') if failed else \
         alert('success', 'Sunrise Two-Wheelers is created', 'The invitation is on its way.', 'checkC') + '<div style="height:16px"></div>'
    btns = (f'<div style="display:flex;gap:10px;margin-top:16px;flex-wrap:wrap">' + ('<button class="btn btn-primary" type="button" data-resend="1">Send the invitation again</button>' if failed else '')
            + f'<a class="btn {"btn-neutral" if failed else "btn-primary"}" href="{DETAIL_PG}">Open the tenant</a><a class="btn btn-neutral" href="{TENANTS_PG}">Back to tenants</a></div>')
    return al + card('What happens next', nxt + btns)

main = crumbs((('Tenants', TENANTS_PG)), 'Create a tenant') + views(
    wiz=head('Create a tenant', 'Four short steps.') + wiz,
    failed=head('Tenant created', 'Sunrise Two-Wheelers') + done(True),
    created=head('Tenant created', 'Sunrise Two-Wheelers') + done(False))
js = r"""
var st = 0, F = {};
function se(el, m) { var f = el.closest('.field'); f.classList.toggle('invalid', !!m); if (m) f.querySelector('.err span').textContent = m; }
function show(i) {
  st = i;
  [].forEach.call(document.querySelectorAll('[data-step]'), function (p) { p.hidden = +p.dataset.step !== i; });
  [].forEach.call(document.querySelectorAll('#sn li'), function (l) { var k = +l.dataset.i; l.className = k < i ? 'done' : k === i ? 'cur' : ''; });
  $('bk').hidden = i === 0; $('nx').hidden = i === 3; $('mk').hidden = i !== 3;
  if (i === 3) {
    var rows = [['Company', $('cn').value], ['Short code', $('cc').value], ['Region', $('cr').value], ['Language', $('cl').value], ['Programme', $('cp').value],
      ['Models and avatar', $('cd').checked ? 'Platform default' : 'Own set (to be chosen)'], ['First administrator', $('an').value + ' (' + $('ae').value + ')']];
    $('rv').innerHTML = rows.map(function (r) { return '<div><dt>' + r[0] + '</dt><dd></dd></div>'; }).join('');
    [].forEach.call($('rv').querySelectorAll('dd'), function (d, k) { d.textContent = rows[k][1]; });
  }
}
function check(i) {
  var ok = true;
  if (i === 0) {
    se($('cn'), $('cn').value.trim() ? '' : 'Enter the company name.');
    var c = $('cc').value.trim().toUpperCase(); $('cc').value = c;
    var m = !/^[A-Z]{3,6}$/.test(c) ? 'Use 3 to 6 letters, for example HERO.' : (c === 'HERO' || c === 'DEMO' ? 'This short code is already used.' : '');
    se($('cc'), m); $('dupA').hidden = m !== 'This short code is already used.';
  }
  if (i === 1) se($('cp'), $('cp').value.trim() ? '' : 'Enter the programme name customers will see.');
  if (i === 2) { se($('an'), $('an').value.trim() ? '' : 'Enter the administrator\'s name.'); se($('ae'), /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($('ae').value.trim()) ? '' : 'Enter a work email address.'); }
  return !document.querySelector('[data-step="' + i + '"] .field.invalid');
}
$('nx').onclick = function () { if (check(st)) show(st + 1); };
$('bk').onclick = function () { show(st - 1); };
$('cd').onchange = function () { $('cdn').hidden = $('cd').checked; };
$('mk').onclick = function () { A.toast('success', 'Sunrise Two-Wheelers created', 'The invitation is on its way.'); A.state('created'); };
document.addEventListener('click', function (e) { if (e.target.closest('[data-resend]')) A.toast('success', 'Invitation sent again', 'To pm@sunrise-two-wheelers.example.'); });
function fill(code) { $('cn').value = code === 'HERO' ? 'Hero MotoCorp' : 'Sunrise Two-Wheelers'; $('cc').value = code; $('cp').value = 'Sunrise Safe Ride'; $('an').value = 'Sunrise programme manager'; $('ae').value = 'pm@sunrise-two-wheelers.example'; }
window.onState = function (s, v) {
  if (v !== 'wiz') return;
  ['cn', 'cc', 'cp', 'an', 'ae'].forEach(function (k) { $(k).value = ''; se($(k), ''); }); $('dupA').hidden = true; show(0);
  if (s === 'duplicate-short-code') { $('cn').value = 'Hero MotoCorp'; $('cc').value = 'HERO'; check(0); }
};
"""
page(CREATE_PG, 'Create a tenant', 'tenants', sid('43'), 'wf-43-create-a-tenant.html',
     states(('main', 'Main view', 'wiz'), ('invitation-email-could-not-be-sent', 'Invitation email could not be sent', 'failed'),
            ('duplicate-short-code', 'Duplicate short code', 'wiz'), ('created', 'Tenant created', 'created')), main, '', js,
     desc='Four steps: company, programme, first administrator, review.')
