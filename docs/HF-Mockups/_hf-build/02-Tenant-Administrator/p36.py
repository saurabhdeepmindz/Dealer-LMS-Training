from hfkit import *
from tenhelp import *

# WF-36 Customers and progress. T-D10: mobile number masked for staff; the export has no mobile number. Stages Awareness, Education, Assessment.
# id, name, last4, dealer, stage, quiz, skipped, cert, registered
C = [
    ('C-001184', 'Amit Verma', '4821', 'Singh Motors, Jaipur', 'Assessment', 9, 0, 'SR-2027-000123', '06 Jan 2027'),
    ('C-001231', 'Priya Nair', '3388', 'Patel Auto, Surat', 'Education', None, 0, '', '16 Jan 2027'),
    ('C-001205', 'Rahul Yadav', '0412', 'Gupta Wheels, Lucknow', 'Awareness', None, 0, '', '17 Jan 2027'),
    ('C-001167', 'Sunita Devi', '0365', 'Gupta Wheels, Lucknow', 'Assessment', 8, 0, 'SR-2027-000187', '05 Jan 2027'),
    ('C-001219', 'Kiran Reddy', '7712', 'Reddy Hero, Hyderabad', 'Awareness', None, 0, '', '17 Jan 2027'),
    ('C-001198', 'Mohit Joshi', '1190', 'Kumar Motors, Pune', 'Education', 5, 3, '', '12 Jan 2027'),
    ('C-001226', 'Neha Gupta', '6650', 'Mehta Wheels, Ahmedabad', 'Awareness', None, 0, '', '18 Jan 2027'),
    ('C-001152', 'Harpreet Singh', '3017', 'Singh Motors, Jaipur', 'Assessment', 10, 0, 'SR-2027-000256', '05 Jan 2027'),
]
PCT = {'Awareness': 33, 'Education': 66, 'Assessment': 100}
TONE = {'Awareness': 'b-neutral', 'Education': 'b-primary', 'Assessment': 'b-success'}
ORDER = ['Awareness', 'Education', 'Assessment']


def stage_pill(c, i):
    s = ORDER[i]
    cur = ORDER.index(c[4])
    if c[4] == 'Assessment' or cur > i:
        return badge('Done', 'b-success')
    return badge('In progress', 'b-primary') if cur == i else badge('Not started', 'b-neutral')


def rows(lst):
    out = []
    for k, c in enumerate(lst):
        i, n, m, d, s, q, sk, cert, dt = c
        out.append(f'<tr class="sel-row" data-open="cD{k}"><td><b>{n}</b></td><td class="mono">{i}</td><td class="mono">+91 ******{m}</td><td>{d}</td><td>{badge(s, TONE[s])}</td>'
                   f'<td><span class="mini">{bar(PCT[s], "" if s == "Earn" else "info")}{PCT[s]}%</span></td><td>{dt}</td></tr>')
    return rows_wrap(out)


def rows_wrap(out):
    return table(['Name', 'Customer ID', 'Mobile (masked)', 'Dealer', 'Stage', 'Progress', 'Registered'], out)


DEALER_OPTS = ['All dealers'] + sorted({c[3] for c in C})


def filters(q='', cnt=''):
    return (f'<div class="filter-row"><div class="search">{ic("search")}<input class="input" data-q placeholder="Search name or customer ID" value="{E(q)}" aria-label="Search customers"></div>'
            + '<select class="select" aria-label="Dealer">' + ''.join(f'<option>{o}</option>' for o in DEALER_OPTS) + '</select>'
            + '<select class="select" aria-label="Stage"><option>All stages</option><option>Awareness</option><option>Education</option><option>Assessment</option></select></div>')


exp = '<button class="btn btn-neutral" type="button" data-toast="List exported as a spreadsheet (sample). The export has no mobile number (T-D10).">' + ic('download', 'sm') + ' Export</button>'
privacy = f'<p class="help" style="margin-bottom:16px">{ic("info", "sm")} Staff never see the full mobile number, and the export has none (T-D10). Customers can ask for their data to be deleted.</p>'


def main_v():
    return (head('Customers and progress', 'Who registered and where each one is. 1,240 registered; 910 started the quiz; 702 passed.', exp) + privacy
            + card('Customers (1,240)', filters() + rows(C) + '<div class="pager"><span>Showing 1 to 8 of 1,240 customers</span><span>Page 1 of 155</span></div>', pad=False))


def none_v():
    return (head('Customers and progress', 'Who registered and where each one is.', exp) + privacy
            + card('Customers (0)', filters('Ravi Kumar') + '<div class="empty"><span class="ico" data-icon="search"></span><b>No customer matches</b><span>No customer matches "Ravi Kumar" with these filters. Clear the search or the filters.</span>'
                   '<button class="btn btn-neutral" type="button" data-clear>Clear the search and filters</button></div>', pad=False))


def body(c):
    i, n, m, d, s, q, sk, cert, dt = c
    st = ''.join(f'<div class="stage-line"><span>{k + 1}. {ORDER[k]}</span>{stage_pill(c, k)}</div>' for k in range(3))
    if q is None:
        quiz = 'Not taken'
    elif sk:
        quiz = f'{q} out of 10'
    else:
        quiz = f'{q} out of 10'
    skip_note = ''
    if sk:
        skip_note = alert('warning', f'{sk} questions skipped', f'Skipping is allowed. A skipped question counts as not correct, so the score is {q} out of 10. The pass mark is 7; the customer can take the quiz again.', 'alert')
    cert_btns = ''
    if cert:
        cert_btns = '<div class="pill-row"><a class="btn btn-neutral sm" href="HF-TEN-37-certificates-register.html">See in certificates register</a></div>'
    return ('<div class="stack">' + f'<dl class="dl"><dt>Name</dt><dd>{n}</dd><dt>Mobile (masked)</dt><dd class="mono">+91 ******{m}</dd><dt>Dealer</dt><dd>{d}</dd><dt>Registered</dt><dd>{dt}</dd></dl>'
            + f'<div><h3 style="margin-bottom:4px">Stages</h3>{st}</div>' + skip_note
            + f'<dl class="dl"><dt>Quiz score</dt><dd>{quiz}</dd><dt>Certificate</dt><dd class="mono">{cert or "Not issued"}</dd></dl>' + cert_btns
            + note('Privacy', 'The full mobile number is not shown to staff. Customers can ask for their data to be deleted.') + '</div>')


modals = ''.join(drawer(f'cD{k}', c[1], f'<p class="muted" style="margin:0 0 12px">Customer {c[0]}</p>' + body(c), '<button class="btn btn-neutral" type="button" data-close="cD%d">Close</button>' % k) for k, c in enumerate(C))

main = crumbs('Customers and progress') + views(main=main_v(), no_match=none_v())

js = r"""
document.addEventListener('click', function (e) {
  var t = e.target.closest('[data-toast]'); if (t) A.toast('success', 'Export', t.dataset.toast);
  if (e.target.closest('[data-clear]')) A.state('main');
});
[].forEach.call(document.querySelectorAll('[data-q]'), function (q) { q.addEventListener('input', function () {
  var v = q.value.toLowerCase(), v0 = q.closest('[data-view]');
  [].forEach.call(v0.querySelectorAll('tbody tr'), function (r) { r.hidden = v && r.textContent.toLowerCase().indexOf(v) < 0; });
}); });
window.onState = function (s, v) { };
"""
page('HF-TEN-36-customers-and-progress.html', 'Customers and progress', 'customers', sid('36'), 'wf-36-customers-and-progress.html',
     states(('main', 'Main view'), ('no-customer-matches', 'No customer matches', 'no_match'),
            ('customer-who-skipped-questions', 'Customer who skipped questions', 'main', 'cD5'),
            ('customer-record', 'Customer record (Amit Verma)', 'main', 'cD0')), main, modals, js,
     desc='Who registered, where each one is.')
