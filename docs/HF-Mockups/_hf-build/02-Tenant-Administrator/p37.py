from hfkit import *
from tenhelp import *

# WF-37 Certificates register. T-D11: the tenant administrator may revoke with a written reason; the public page then says it is not valid (CQ-55).
# 702 issued. One revoked in the sample (701 valid). Serial format SR-2027-000123 (SAMPLE-DATA).
R = [
    ('SR-2027-000702', 'Neelam Chauhan', 'Patel Auto, Surat', '18 Jan 2027', 'Valid', ''),
    ('SR-2027-000701', 'Dinesh Pillai', 'Reddy Hero, Hyderabad', '18 Jan 2027', 'Valid', ''),
    ('SR-2027-000700', 'Farhan Ali', 'Gupta Wheels, Lucknow', '18 Jan 2027', 'Valid', ''),
    ('SR-2027-000699', 'Seema Kulkarni', 'Kumar Motors, Pune', '17 Jan 2027', 'Valid', ''),
    ('SR-2027-000698', 'Vijay Rathore', 'Singh Motors, Jaipur', '17 Jan 2027', 'Revoked', 'Issued twice by mistake'),
    ('SR-2027-000697', 'Anjali Desai', 'Mehta Wheels, Ahmedabad', '17 Jan 2027', 'Valid', ''),
    ('SR-2027-000696', 'Pooja Menon', 'Iyer Two-Wheelers, Chennai', '17 Jan 2027', 'Valid', ''),
    ('SR-2027-000695', 'Sachin Bhatt', 'Patel Auto, Surat', '16 Jan 2027', 'Valid', ''),
    ('SR-2027-000123', 'Amit Verma', 'Singh Motors, Jaipur', '11 Jan 2027', 'Valid', ''),
]
exp = '<button class="btn btn-neutral" type="button" data-toast="Register exported as a spreadsheet (sample).">' + ic('download', 'sm') + ' Export</button>'


def stats(issued, valid, revoked):
    return tiles(kpi('Issued', f'{issued:,}', '"Safety Ready"', 'star'), kpi('Valid', f'{valid:,}', 'show valid', 'checkC', 'ok'), kpi('Revoked', f'{revoked:,}', 'show revoked', 'ban', 'err'), cols=3)


def flt(q='', st='All'):
    return (f'<div class="filter-row"><div class="search">{ic("search")}<input class="input" data-q placeholder="Search serial number or name" value="{E(q)}" aria-label="Search certificates"></div>'
            '<select class="select" aria-label="Status"><option>All</option><option>Valid</option><option>Revoked</option></select></div>')


def rows():
    out = []
    for k, (s, n, d, dt, st, why) in enumerate(R):
        tone = 'b-success' if st == 'Valid' else 'b-danger'
        reason = f'<small>{why}</small>' if why else ''
        rev = '' if st == 'Revoked' else f'<button class="btn btn-text sm" type="button" data-revoke="{s}">Revoke</button>'
        hide = ' data-p2="1"' if k == 8 else ''
        out.append(f'<tr{hide}><td class="mono">{s}</td><td>{n}</td><td>{d}</td><td>{dt}</td><td>{badge(st, tone)}{reason}</td>'
                   f'<td class="act"><a class="btn btn-neutral sm" href="#" data-toast="Opens the public check page for {s} (WF-24).">Verify</a>{rev}</td></tr>')
    return table(['Serial number', 'Name', 'Dealer', 'Date issued', 'Status', 'act:Actions'], out)


def main_v():
    return (head('Certificates register', 'Every "Safety Ready" certificate issued, with its serial number.', exp)
            + stats(702, 701, 1)
            + card('Certificates', flt() + rows() + '<div class="pager"><span>Showing the latest 8 of 702. Search for an older certificate, for example 000123 or Verma.</span><span>Page 1 of 88</span></div>', pad=False)
            + f'<p class="help">{ic("info", "sm")} The tenant administrator may revoke a certificate with a written reason; the public check page then says it is not valid. The customer is not told automatically (T-D11).</p>')


def none_v():
    return (head('Certificates register', 'Every "Safety Ready" certificate issued, with its serial number.', exp)
            + stats(0, 0, 0)
            + card('', '<div class="empty"><span class="ico" data-icon="star"></span><b>No certificate yet</b><span>A certificate is issued when a customer passes the quiz with at least 7 of 10. Customers are registering now; none has passed yet.</span>'
                   '<a class="btn btn-neutral" href="HF-TEN-36-customers-and-progress.html">See customers and progress</a></div>'))


def nomatch_v():
    return (head('Certificates register', 'Every "Safety Ready" certificate issued, with its serial number.', exp)
            + stats(702, 701, 1)
            + card('Certificates', flt('SR-2027-009999') + '<div class="empty"><span class="ico" data-icon="search"></span><b>No match</b><span>No certificate matches "SR-2027-009999". Serial numbers look like SR-2027-000123. Clear the search to see all certificates.</span>'
                   '<button class="btn btn-neutral" type="button" data-clear>Clear the search</button></div>', pad=False))


main = crumbs('Certificates register') + views(main=main_v(), no_certificate=none_v(), no_match=nomatch_v())

modals = modal('revM', 'Revoke certificate <span class="mono" id="revS">SR-2027-000699</span>?',
               '<form id="fRev" class="stack"><p style="margin:0">The public check page will say this certificate is not valid. The customer is not notified automatically.</p>'
               + fld('rsn', 'Reason (required)', '', kind='input') + '</form>',
               '<button class="btn btn-neutral" type="button" data-close="revM">Cancel</button><button class="btn btn-danger" type="button" id="revGo">Revoke</button>')

js = r"""
var cur = '';
document.addEventListener('click', function (e) {
  var t = e.target.closest('[data-toast]'); if (t) { e.preventDefault(); A.toast('info', t.dataset.toast); }
  var r = e.target.closest('[data-revoke]'); if (r) { cur = r.dataset.revoke; $('revS').textContent = cur; $('rsn').value = ''; $('rsn').closest('.field').classList.remove('invalid'); A.open('revM'); }
  if (e.target.closest('[data-clear]')) A.state('main');
});
$('revGo').onclick = function () { if (!A.validate($('fRev'))) return; A.close('revM'); A.toast('success', cur + ' revoked', 'The public check page now says it is not valid.'); };
[].forEach.call(document.querySelectorAll('[data-q]'), function (q) { q.addEventListener('input', function () {
  var v = q.value.toLowerCase(), v0 = q.closest('[data-view]');
  [].forEach.call(v0.querySelectorAll('tbody tr'), function (r) { var hit = r.textContent.toLowerCase().indexOf(v) >= 0; r.hidden = v ? !hit : !!r.dataset.p2; });
}); q.dispatchEvent(new Event('input')); });
window.onState = function (s, v) { };
"""
page('HF-TEN-37-certificates-register.html', 'Certificates register', 'certificates', sid('37'), 'wf-37-certificates-register.html',
     states(('main', 'Main view'), ('no-certificate-yet', 'No certificate yet', 'no_certificate'), ('no-match', 'No match', 'no_match'),
            ('revoke', 'Revoke a certificate (dialog)', 'main', 'revM')), main, modals, js,
     desc='Every certificate issued, with its serial number.')
