from hfkit import *
from tenhelp import *

# WF-35 Dealers and QR codes. T-D9: dealers added one by one in the first release; bulk upload later. Dealer code format from sample data (HM-RJ-0142), to be confirmed (CQ-53).
GRP = {'Large': 'b-primary', 'Small': 'b-neutral', 'Control': 'b-warning'}


def rows(only=None, hl=''):
    out = []
    for n, c, code, g, cu, act in DEALERS:
        if only is not None and not only(n, c, code):
            continue
        cls = ' class="sel-row"' if code == hl else ''
        out.append(f'<tr{cls}><td><b>{n}</b></td><td>{c}</td><td class="mono">{code}</td><td>{badge(g, GRP[g])}</td><td class="num">{cu}</td>'
                   f'<td>{badge("Active", "b-success") if act else badge("Inactive", "b-neutral")}</td>'
                   f'<td class="act"><button class="btn btn-neutral sm" type="button" data-open="qrD" data-dealer="{n}, {c}" data-code="{code}">{ic("layers", "sm")} QR code</button>'
                   f'<button class="btn btn-text sm" type="button" data-toggle="{n}" data-active="{1 if act else 0}">{"Deactivate" if act else "Activate"}</button></td></tr>')
    return out


def bar_filters(q=''):
    cities = ['All cities'] + sorted({d[1] for d in DEALERS})
    return (f'<div class="filter-row"><div class="search">{ic("search")}<input class="input" data-q placeholder="Search dealer, city or code" value="{E(q)}" aria-label="Search dealers"></div>'
            + '<select class="select" aria-label="City">' + ''.join(f'<option>{c}</option>' for c in cities) + '</select>'
            + '<select class="select" aria-label="Group"><option>All groups</option><option>Large</option><option>Small</option><option>Control</option></select></div>')


HEAD = ['Dealer', 'City', 'Dealer code', 'Group', 'num:Customers', 'Status', 'act:QR code']
acts = ('<button class="btn btn-neutral" type="button" data-open="bulkD">' + ic('upload', 'sm') + ' Bulk upload</button><button class="btn btn-primary" type="button" data-open="addD">' + ic('plus', 'sm') + ' Add dealer</button>')


def main_v():
    return (head('Dealers and QR codes', 'Each dealer has its own QR code. 25 pilot dealers: 5 large, 15 small, 5 control. Eight are shown here.', acts)
            + card('Dealers', bar_filters() + table(HEAD, rows(), '') + '<div class="pager"><span>Showing 1 to 8 of 25 dealers (24 active, 1 inactive)</span><span>Page 1 of 4</span></div>', pad=False)
            + f'<p class="help">{ic("info", "sm")} Dealers are added one by one in the first release; bulk upload comes later (T-D9). The dealer code format (sample: HM-RJ-0142) and the dealer list are to be confirmed by Hero (CQ-53).</p>')


def none_v():
    return (head('Dealers and QR codes', 'Each dealer has its own QR code.', acts)
            + card('Dealers', bar_filters('Bhopal') + '<div class="empty"><span class="ico" data-icon="search"></span><b>No dealer found</b><span>No dealer matches "Bhopal". Check the spelling, or clear the search.</span>'
                   '<div class="pill-row"><button class="btn btn-neutral" type="button" data-clear>Clear the search</button><button class="btn btn-primary" type="button" data-open="addD">Add this dealer</button></div></div>', pad=False))


def inactive_v():
    cust = phone('<div class="phone-top"><span class="mk">S</span><div><b>Suraksha Mitra</b><small>Hero MotoCorp</small></div></div>'
                 '<div class="empty" style="padding:12px 0"><span class="ico warn" data-icon="alert"></span><b>This dealer is not taking part right now</b>'
                 '<span>Please ask at the showroom, or scan the code of another Hero dealer.</span>'
                 '<span lang="hi" class="hi">यह डीलर अभी कार्यक्रम में भाग नहीं ले रहा है। कृपया शोरूम पर पूछें।</span></div>', 'Customer scans the QR code of Das Automobiles, Kolkata')
    left = card('Dealers', table(HEAD, rows(hl='HM-WB-0054')), 'Das Automobiles is inactive (highlighted).', pad=False)
    side = card('', cust)
    return (head('Dealers and QR codes', 'What happens when a customer scans the code of an inactive dealer.', acts)
            + alert('warning', 'Inactive dealer', 'Customers who scan the QR code of <strong>Das Automobiles, Kolkata</strong> see a message instead of the programme. Existing records stay (WF-35).', 'alert')
            + '<div style="height:16px"></div>' + left + '<div style="display:flex;justify-content:center">' + side + '</div>')


main = crumbs('Dealers and QR codes') + views(main=main_v(), no_dealer=none_v(), inactive=inactive_v())

LINK = 'https://learn.example.in/start?dealer='
modals = (drawer('addD', 'Add dealer', '<form id="fAdd" class="stack"><p class="muted" style="margin:0">The dealer gets a QR code as soon as it is saved.</p>'
                 + fld('dn', 'Dealer name', 'Verma Motors', kind='input') + fld('dc', 'City', 'Indore', kind='input')
                 + '<div class="field"><label for="dk">Dealer code<span class="req">*</span></label><input class="input mono" id="dk" data-rule="req" value="HM-MP-0201"><span class="err">' + ic('alertC', 'sm') + '<span></span></span><span class="help">' + ic('info', 'sm') + 'Sample format HM-RJ-0142 (CQ-53).</span></div>'
                 + sel('dg', 'Group', ['Large', 'Small', 'Control'], 'Small') + '</form>',
                 '<button class="btn btn-neutral" type="button" data-close="addD">Cancel</button><button class="btn btn-primary" type="button" id="addGo">Save and show QR code</button>')
          + drawer('qrD', 'QR code: Singh Motors, Jaipur', f'<div class="stack" style="justify-items:center;text-align:center"><span class="muted" id="qrSub">Jaipur · HM-RJ-0142</span>{qr("HM-RJ-0142", 220)}'
                   f'<div style="font:700 var(--fs-4)/22px var(--font-heading)" id="qrName">Singh Motors, Jaipur</div><div class="mono" style="word-break:break-all" id="qrLink">{LINK}HM-RJ-0142</div>'
                   + note('Sample picture', 'This is a sample picture, not a working code. The real code opens the programme with this dealer already chosen, on any phone.') + '</div>',
                   '<button class="btn btn-neutral" type="button" data-toast="Sent to the printer (sample). The print has the dealer name below the code.">' + ic('file', 'sm') + ' Print</button><button class="btn btn-primary" type="button" data-toast="QR code image downloaded (sample).">' + ic('download', 'sm') + ' Download</button>')
          + drawer('bulkD', 'Bulk upload dealers', '<div class="stack">' + alert('info', 'Not part of the first release', 'Dealers are added one by one for now; bulk upload comes later (T-D9).', 'info')
                   + '<div class="dz">' + ic('upload') + '<span>Drop a CSV file here</span><button class="btn btn-neutral sm" type="button" disabled>Choose file</button></div><a href="#" data-toast="The CSV template is not part of the first release.">Download the CSV template (name, city, dealer code)</a></div>',
                   '<button class="btn btn-neutral" type="button" data-close="bulkD">Close</button>')
          + modal('offM', 'Deactivate this dealer?', '<p style="margin:0">Customers who scan this dealer\'s QR code will see a message instead of the programme. Existing records stay.</p>',
                  '<button class="btn btn-neutral" type="button" data-close="offM">Cancel</button><button class="btn btn-danger" type="button" id="offGo">Deactivate</button>'))

js = r"""
var cur = null;
document.addEventListener('click', function (e) {
  var b = e.target.closest('[data-dealer]');
  if (b) { $('qrD-t').textContent = 'QR code: ' + b.dataset.dealer; $('qrName').textContent = b.dataset.dealer; $('qrSub').textContent = b.dataset.dealer.split(', ')[1] + ' · ' + b.dataset.code; $('qrLink').textContent = 'https://learn.example.in/start?dealer=' + b.dataset.code; }
  var t = e.target.closest('[data-toggle]');
  if (t) { cur = t; if (t.dataset.active === '1') A.open('offM'); else A.toast('success', t.dataset.toggle + ' activated'); }
  var tt = e.target.closest('[data-toast]'); if (tt) { e.preventDefault(); A.toast('info', tt.dataset.toast); }
  if (e.target.closest('[data-clear]')) A.state('main');
});
$('offGo').onclick = function () { A.close('offM'); A.toast('success', (cur ? cur.dataset.toggle : 'Dealer') + ' deactivated'); };
$('addGo').onclick = function () { var f = $('fAdd'); if (!A.validate(f)) return;
  var code = $('dk').value.trim().toUpperCase();
  if (!/^[A-Z]{2}-[A-Z]{2}-\d{4}$/.test(code)) { var fl = $('dk').closest('.field'); fl.classList.add('invalid'); fl.querySelector('.err span').textContent = 'Use the format HM-RJ-0142 (sample format).'; return; }
  A.close('addD'); A.toast('success', 'Verma Motors added', 'Its QR code is ready.'); setTimeout(function () { A.open('qrD'); }, 300); };
document.querySelectorAll('[data-q]').forEach(function (q) { q.addEventListener('input', function () {
  var v = q.value.toLowerCase(), v0 = q.closest('[data-view]');
  [].forEach.call(v0.querySelectorAll('tbody tr'), function (r) { r.hidden = v && r.textContent.toLowerCase().indexOf(v) < 0; });
}); });
window.onState = function (s, v) { };
"""
page('HF-TEN-35-dealers-and-qr-codes.html', 'Dealers and QR codes', 'dealers', sid('35'), 'wf-35-dealers-and-qr-codes.html',
     states(('main', 'Main view'), ('no-dealer-found', 'No dealer found', 'no_dealer'),
            ('inactive-dealer-scanned-by-a-customer', 'Inactive dealer scanned by a customer', 'inactive'),
            ('add-dealer', 'Add dealer (dialog)', 'main', 'addD'), ('qr-code', 'QR code (dialog)', 'main', 'qrD')), main, modals, js,
     desc='Add dealers and print their QR codes.')
