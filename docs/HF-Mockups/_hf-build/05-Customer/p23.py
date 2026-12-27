from hfkit import *
from cb import *

# WF-23 Error, offline, empty and slow-network states (K-D6, CQ-04). Wording is ours until Hero sends theirs. Not shown: the Ask button (error screens).
CARDS = [
    ('offline', 'wifioff', 'var(--danger-default)', 'You are offline', 'We cannot reach the internet. Your answers are kept and will be sent when you are back online.', 'Try again', 'Still offline (sample).', ''),
    ('server', 'server', 'var(--danger-default)', 'Something went wrong on our side', 'This is not your fault. Please try again in a moment.', 'Try again', 'Loaded (sample).', ''),
    ('empty', 'inbox', 'var(--text-muted)', 'Nothing here yet', 'Finish the Awareness stage and your first results will show here.', 'Go to the lessons', '', L(5)),
    ('slow', 'hourglass', 'var(--warning-default)', 'This is taking longer than usual', 'Your connection looks slow. We are still trying.', 'Keep waiting', 'Still waiting (sample).', ''),
    ('otp', 'msgx', 'var(--danger-default)', 'We could not send the code', 'Check your mobile number and try again. You can also ask the dealer for help.', 'Check my number', '', L(2)),
    ('perm', 'micoff', 'var(--warning-default)', 'Microphone or camera is blocked', 'To speak to the assistant, allow the microphone in your phone settings. You can type your question instead.', 'Type instead', '', L(10)),
]
cards = ''
for k, ic_, col, t, tx, b, ok, go in CARDS:
    bar = '<div class="cb-bar"><i></i></div>' if k == 'slow' else ''
    act = f'<a class="cx-btn sec" href="{go}">{b}</a>' if go else f'<button type="button" class="cx-btn sec" onclick="HF.toast(\'info\',\'{ok}\')">{b}</button>'
    cards += f'<div class="cb-ecard"><div class="h">{K(ic_, 26, col)}<span>{t}</span></div><p>{tx}</p>{bar}{act}</div>'
m = (f'<h1 class="cx-title">Messages the customer can see</h1><p class="cx-sub" style="font-size:15px">One card for each situation. Wording is ours until Hero sends theirs {ref("K-D6")}</p><div class="cb-err-grid">{cards}</div>', '')
MAP = [('You are offline', 'Quiz question', L(12), 'Avatar window, No connection', L(10) + '#no-connection'),
       ('Something went wrong on our side', 'Any screen', L(5), 'Avatar window, Video cannot be loaded', L(10) + '#video-cannot-be-loaded'),
       ('Nothing here yet', 'Home: the three stages', L(5), 'Certificate not yet earned', L(19)),
       ('This is taking longer than usual', 'Lesson tip (Awareness)', L(6), 'Picture slow to load', L(6) + '#picture-slow-to-load'),
       ('We could not send the code', 'Registration', L(2), 'Text message could not be sent', L(2) + '#text-message-could-not-be-sent'),
       ('Microphone or camera is blocked', 'Avatar conversation window', L(10), 'Microphone blocked', L(10) + '#microphone-blocked')]
rows = ''.join(f'<a class="cx-row" href="{h2}"><span class="g"><b>{c}</b><small>Shown on: {s} · state: <u>{st}</u></small></span>{I("right", 20)}</a>' for c, s, h1, st, h2 in MAP)
s2 = (f'<h1 class="cx-title">Messages the customer can see</h1><p class="cx-sub" style="font-size:15px">Each card is a state of a real screen. Tap a row to open that state {ref("K-D6")}</p><div class="cb-map">{rows}</div>'
      '<p class="cx-note">Where a real screen has no state of its own yet, the row opens the screen where the message would appear.</p>', '')
cxpage(23, 'Error, offline, empty and slow-network states', 'error-offlin', 'wf-23-error-offline-empty-and-slow-network-states.html',
       [('main', 'Main view', *m), ('each-card-is-a-state-of-a-real-screen', 'Each card is a state of a real screen', *s2)],
       'The messages for no connection, errors, empty lists, slow networks and blocked permissions.', ask=False, back=L(5))
