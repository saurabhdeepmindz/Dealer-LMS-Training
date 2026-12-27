from hfkit import *
from tenhelp import *

# WF-26 Dashboard (programme progress). T-D3: five figures. Numbers from SAMPLE-DATA (1,240 registered, 910 started, 702 passed).
def act(k):
    return '<div style="min-width:200px">' + sel('rng-' + k, 'Period', ['Today', 'Last 7 days', 'Last 30 days', 'Programme to date'], 'Programme to date') + '</div>'

DEAL = [('Singh Motors, Jaipur', 168, 121, 121), ('Gupta Wheels, Lucknow', 143, 104, 104), ('Patel Auto, Surat', 131, 96, 96),
        ('Reddy Hero, Hyderabad', 121, 88, 88), ('Kumar Motors, Pune', 96, 70, 70), ('Mehta Wheels, Ahmedabad', 88, 61, 61)]
rows = [[f'<b>{d}</b>', f'{r:,}', f'{c:,}', f'<a href="HF-TEN-37-certificates-register.html">{p:,}</a>'] for d, r, c, p in DEAL]
rows.append(['<span class="muted">19 more dealers</span>', '493', '162', '162'])
dealer_tbl = table(['Dealer', 'num:Registered', 'num:Passed the quiz', 'num:Certificates'], rows)

ans = ('<div class="seg" aria-hidden="true"><i class="s1" style="width:91%"></i><i class="s2" style="width:7%"></i><i class="s3" style="width:2%"></i></div>'
       '<div class="legend"><span class="l1">Approved answers 91%</span><span class="l2">Language-model answers 7%</span><span class="l3">Not answered 2%</span></div>')


def kpis(vals):
    return tiles(
        kpi('Registered', vals[0], 'customers', 'users', href='HF-TEN-36-customers-and-progress.html'),
        kpi('Learning now', vals[1], 'started, not yet passed', 'activity'),
        kpi('Completed', vals[2], 'passed the quiz (pass mark 7 of 10)', 'checkC', 'ok'),
        kpi('Certificates issued', vals[3], '"Safety Ready"', 'star', 'ok', href='HF-TEN-37-certificates-register.html'),
        kpi('Pass rate', vals[4], 'of those who took the quiz, average score 8.1 of 10', 'chart'), cols=5)


main_v = (head('Dashboard', 'Programme progress for Hero MotoCorp, Suraksha Mitra. Pilot: 25 dealers, 04 Jan to 31 Mar 2027. Figures as on Mon 18 Jan 2027.', act('m'))
          + kpis(['1,240', '208', '702', '702', '77%'])
          + f'<p class="help" style="margin:-8px 0 24px">{ic("info", "sm")} The five opening figures: registered, learning now, completed, certificates issued and pass rate (T-D3).</p>'
          + card('Progress by dealer', dealer_tbl, 'Programme to date. Top six of 25 dealers.', f'<a class="btn btn-neutral sm" href="HF-TEN-35-dealers-and-qr-codes.html">All dealers</a>')
          + card('Assistant answers', ans, 'Mitra, programme to date', '<a class="btn btn-neutral sm" href="HF-TEN-31-assistant-settings.html">Assistant settings</a>'))

none_v = (head('Dashboard', 'Programme progress for Hero MotoCorp, Suraksha Mitra. No customer has registered yet.', act('n'))
          + kpis(['0', '0', '0', '0', '-'])
          + card('', '<div class="empty"><span class="ico" data-icon="users"></span><b>No data yet</b>'
                 '<span>Figures appear when the first customer registers through a dealer QR code. Add dealers and print their codes first.</span>'
                 '<a class="btn btn-primary" href="HF-TEN-35-dealers-and-qr-codes.html">Go to Dealers and QR codes</a></div>'))

load_v = (head('Dashboard', 'Programme progress for Hero MotoCorp, Suraksha Mitra.', act('l'))
          + '<div aria-busy="true" aria-live="polite"><span class="sr-only">Loading figures</span>'
          + tiles(*[f'<div class="kpi">{skel(14, "60%")}{skel(34, "50%")}{skel(12, "80%")}</div>' for _ in range(5)], cols=5)
          + card('', f'<div class="stack">{skel(20, "30%")}{skel(16)}{skel(16)}{skel(16)}{skel(16)}</div>') + '</div>')

main = crumbs('Dashboard') + views(main=main_v, no_data=none_v, loading=load_v)

js = r"""
var R = {
 'Programme to date': ['1,240','208','702','702','77%'],
 'Last 30 days': ['1,240','208','702','702','77%'],
 'Last 7 days': ['690','140','380','380','76%'],
 'Today': ['58','22','31','31','78%']};
[].forEach.call(document.querySelectorAll('[id^=rng-]'), function(s){
  s.addEventListener('change', function(){
    var v = R[s.value], k = document.querySelectorAll('[data-view=main] .kpi .val');
    if (!v || !k.length) return;
    v.forEach(function(x, i){ k[i].textContent = x; });
    A.toast('info', 'Period: ' + s.value, s.value === 'Last 30 days' ? 'The programme started on 04 Jan 2027, so this is the same as programme to date.' : 'Sample figures for this period.');
  });
});
window.onState = function (s, v) { };
"""
page('HF-TEN-26-dashboard-programme-progress.html', 'Dashboard (programme progress)', 'dashboard', sid('26'), 'wf-26-dashboard-programme-progress.html',
     states(('main', 'Main view'), ('no-data-yet', 'No data yet', 'no_data'), ('loading', 'Loading')), main, '', js,
     desc='How the programme is going across dealers.')
