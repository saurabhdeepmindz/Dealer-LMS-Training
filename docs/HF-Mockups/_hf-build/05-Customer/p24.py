from hfkit import *
from cb import *
import cx as _cx

# WF-24 Certificate check page (public): no menu, no Ask button, no session. K-D7: first name and last initial, serial, date, issuer.
def result(ok, serial):
    if ok:
        return (f'<div class="cb-result" role="status"><h2>{K("badge", 26)}<span data-hi="यह प्रमाणपत्र असली है">This certificate is genuine</span></h2><dl>'
                f'<dt data-hi="जारीकर्ता">Issued by</dt><dd>Hero MotoCorp · Suraksha Mitra</dd><dt data-hi="नाम">Name</dt><dd data-hi="अमित व.">Amit V.</dd>'
                f'<dt data-hi="तारीख़">Date</dt><dd data-hi="{ISSUED_HI}">{ISSUED}</dd><dt data-hi="क्रम संख्या">Serial</dt><dd>{SERIAL}</dd><dt data-hi="प्रमाणपत्र">Certificate</dt><dd data-hi="सुरक्षा के लिए तैयार">Safety Ready</dd></dl></div>')
    return (f'<div class="cb-result bad" role="status"><h2>{K("circlex", 26)}<span>Certificate not found</span></h2>'
            f'<p>We could not find serial <b>{serial or "(empty)"}</b>. Check the number and try again, or ask the dealer who gave you the certificate.</p></div>')


def view(serial, res, empty=False):
    f = (f'<div class="cx-field" id="f-serial"><label class="cx-label" for="serial" data-hi="क्रम संख्या">Serial number</label><div class="cx-input-wrap"><input class="cx-input" id="serial" value="{serial}" placeholder="SR-2027-000000" data-rule="req" data-reqmsg="Enter the serial number printed on the certificate."></div>'
         f'<div class="cx-err" style="display:{"block" if empty else "none"}">Enter the serial number printed on the certificate.</div></div>')
    body = (f'<h1 class="cx-title" data-hi="प्रमाणपत्र जाँचें">Check a certificate</h1>{f}{btn("Check", id="chk", hi="जाँचें")}{res}'
            f'<p class="cx-note">Public page: it shows only the first name and last initial, the date and the serial number {ref("K-D7")}</p>')
    return body, ''


vs = [('main', 'Main view', *view('', '')), ('genuine', 'Genuine', *view(SERIAL, result(True, SERIAL))),
      ('not-found', 'Not found', *view('SR-2027-000999', result(False, 'SR-2027-000999'))), ('hindi-text', 'Hindi text', *view(SERIAL, result(True, SERIAL)))]
inner = ''
for k, (i, lab, body, _a) in enumerate(vs):
    inner += f'<div data-view="{i}"{"" if k == 0 else " hidden"}><div class="cx-body">{body}</div></div>'
head_ = (f'<header class="cx-head"><div class="cx-head-l"><a class="cx-logo" href="#"><span class="cx-logo-mark">H</span><span class="cx-logo-text"><b>Suraksha Mitra</b><small>Hero MotoCorp</small></span></a></div>'
         f'<div class="cx-head-r"><div class="cx-lang" role="group" aria-label="Language"><button type="button" class="on" data-l="en">EN</button><button type="button" data-l="hi">हिं</button></div></div></header>')
js = _cx.CXJS + r"""
document.getElementById('chk').addEventListener('click', function () {
  var v = document.getElementById('serial').value.trim().toUpperCase();
  if (!v) { var f = document.getElementById('f-serial'); f.classList.add('invalid'); f.querySelector('.cx-err').style.display = 'block'; return; }
  HF.state(v === '""" + SERIAL + r"""' ? 'genuine' : 'not-found');
});
""" + _cx.CXTAIL
page(L(24), 'Certificate check page (public)', 'certificate-', sid('24'), 'wf-24-certificate-check-page-public.html',
     states(*[(i, lab, i) for i, lab, _, _ in vs]), f'<div class="cx-app">{head_}{inner}</div>', '', js,
     desc='Anyone scans the code and sees whether the certificate is genuine. A public page with no menu.')
