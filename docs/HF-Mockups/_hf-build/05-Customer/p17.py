from hfkit import *
from cb import *

# WF-17 Certificate full view. K-D23 (English and Hindi, dealer name not shown); landscape PDF note (CQ-25).
def view(state):
    dl = {'main': btn('Download PDF', extra="onclick=\"HF.toast('ok','Saved','Safety-Ready-" + SERIAL + ".pdf (sample)')\""),
          'preparing': btn('Preparing...', dis=True), 'failed': btn('Try again', extra="onclick=\"HF.state('preparing-the-pdf')\"")}[state]
    top = ''
    if state == 'preparing':
        top = alert('info', '<b>Preparing your PDF.</b> This takes a moment.', 'info')
    if state == 'failed':
        top = alert('err', '<b>The PDF could not be downloaded.</b> Your certificate is safe. Please try again. If it keeps failing, you can share the link instead.', 'alert')
    body = (f'<h1 class="cx-title">Your certificate</h1>{top}{cert("Amit Verma", "अमित वर्मा", compact=False)}'
            f'<p class="cx-note">{I("info", 16)} The serial number and QR code let anyone check the certificate is genuine. {ref("K-D22")}</p>'
            f'<p class="cx-note">{I("pin", 16)} The PDF is a landscape page, in English and Hindi, in the language the customer uses. Dealer name is not shown. On the phone, turn it sideways to read it in full. {ref("K-D23")}</p>')
    return body, dl + btn('Share', L(18), sec=True)


vs = [('main', 'Main view', *view('main')), ('preparing-the-pdf', 'Preparing the PDF', *view('preparing')), ('download-failed', 'Download failed', *view('failed'))]
cxpage(17, 'Certificate full view', 'certificate-', 'wf-17-certificate-full-view.html', [(a, b, c, d) for a, b, c, d in vs],
       'The certificate full size, with a PDF download.', back=L(16))
