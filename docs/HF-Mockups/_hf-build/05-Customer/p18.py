from hfkit import *
from cb import *

# WF-18 Share the certificate. K-D24: both the image and the link; WhatsApp delivery by the tenant is later (FR-031).
OPTS = [('msg', 'WhatsApp'), ('msg', 'Messages'), ('mail', 'Email'), ('image', 'Save image'), ('copy', 'Copy link'), ('dots', 'More')]


def icon(n):
    return I('image', 24) if n == 'image' else K(n, 24)


def sheet(state):
    b = ''
    for n, l in OPTS:
        cls = ' class="hl"' if state == 'noapp' and l == 'Copy link' else ''
        dis = ' disabled' if state == 'noapp' and l in ('WhatsApp', 'Messages', 'Email', 'More') else ''
        act = "HF.toast('ok','Link copied','" + LINK + "')" if l == 'Copy link' else ("HF.state('sharing-cancelled')" if l == 'More' else "HF.toast('info','Sample','The phone opens " + l + " here with the certificate.')")
        b += f'<button type="button"{cls}{dis} onclick="{act}">{icon(n)}{l}</button>'
    return f'<div class="cb-sheet"><div class="grip"></div><h2>Share with</h2><div class="cb-share">{b}</div></div>'


def view(state):
    top = ''
    if state == 'cancel':
        top = alert('info', '<b>Sharing cancelled.</b> Nothing was sent. You can choose again below.', 'info')
    if state == 'noapp':
        top = alert('warn', '<b>No app to share with.</b> This phone has no app that can take the certificate. Copy the link instead and send it yourself.', 'alert')
    body = (f'<h1 class="cx-title">Share your certificate</h1>{top}<div class="cb-shrink">{cert("Amit Verma", "अमित वर्मा")}</div>{sheet(state)}'
            f'<p class="cx-note">This sheet stands in for the phone\'s own share sheet. Both the image and the link are shared; the link opens the public check page ({LINK}). <a class="cx-link" style="min-height:0" href="{L(24)}">Open the check page</a> {ref("K-D24")}</p>')
    return body, btn('Close', L(16), sec=True)


cxpage(18, 'Share the certificate', 'share-the-ce', 'wf-18-share-the-certificate.html',
       [('main', 'Main view', *view('main')), ('sharing-cancelled', 'Sharing cancelled', *view('cancel')), ('no-app-to-share-with', 'No app to share with', *view('noapp'))],
       'Share the certificate image and the check link.', back=L(16))
