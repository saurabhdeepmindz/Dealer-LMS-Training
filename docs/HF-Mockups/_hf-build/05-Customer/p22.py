from hfkit import *
from cb import *

# WF-22 Session ended. K-D5 (the session closes), K-D26 (kiosk returns to the start after 10 seconds; the phone waits for the customer).
def view(kind):
    extra = ''
    if kind == 'kiosk':
        extra = (f'<div class="cb-bar" aria-hidden="true" style="width:100%"><i style="width:100%"></i></div><p class="cx-sub" style="font-size:15px">Returning to the start in 10 seconds {ref("K-D26")}</p>')
    if kind == 'phone':
        extra = '<p class="cx-sub" style="font-size:15px">You can come back any time. Enter your mobile number and you will continue where you left off.</p>'
    body = (f'<div class="cx-center" style="display:flex;flex-direction:column;align-items:center;gap:14px;padding:24px 0;text-align:center"><span class="cb-big-i">{K("logout", 32)}</span>'
            f'<h1 class="cx-title lg" style="margin:0">Your session has ended</h1>'
            f'<p class="cx-sub" style="max-width:380px">Thank you, Amit. Your progress is saved. Your details are no longer shown on this screen. {ref("K-D5")}</p>{extra}</div>')
    if kind == 'main':
        body += '<p class="cx-note">On a kiosk the app returns to the start by itself after 10 seconds; on a phone it waits for the customer (K-D26).</p>'
    return body, btn('Start again', L(1))


cxpage(22, 'Session ended', 'session-ende', 'wf-22-session-ended.html',
       [('main', 'Main view', *view('main')), ('kiosk-with-automatic-return', 'Kiosk with automatic return', *view('kiosk')), ('phone-with-a-come-back-any-time-line', 'Phone with a "come back any time" line', *view('phone'))],
       'The session has closed and the details are cleared.', ask=False)
