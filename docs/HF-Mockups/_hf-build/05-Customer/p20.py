from hfkit import *
from cb import *

# WF-20 Menu (K-D3: in the sample screens, not in the IA). Language, progress, certificate, exit.
def view(earned):
    lang = ('<div class="cb-menu-lang"><span class="l">' + K('langs', 22) + '<span data-hi="भाषा">Language</span></span>'
            '<div class="cx-lang" role="group" aria-label="Language"><button type="button" class="on" data-l="en">English</button><button type="button" data-l="hi">हिन्दी</button></div></div>')
    cert_row = (f'<a class="cx-row" href="{L(16) if earned else L(19)}">{K("award", 22)}<span class="g"><b data-hi="मेरा प्रमाणपत्र">My certificate</b>'
                f'<small data-hi="{"सुरक्षा के लिए तैयार प्रमाणपत्र" if earned else "अभी तक नहीं मिला"}">{"Safety Ready certificate" if earned else "Not yet earned"}</small></span>{I("right", 20)}</a>')
    body = (f'<h1 class="cx-title">Menu</h1>'
            f'<div class="cx-asst compact"><span class="cx-avatar sm" aria-hidden="true">M</span><div style="min-width:0"><div class="cx-asst-name">Mitra <span>· AI assistant</span></div><div class="cx-asst-text" data-hi="नमस्ते अमित। भाषा बदलें, अपनी प्रगति देखें या अभी के लिए समाप्त करें।">Hi Amit. Change the language, see your progress or finish for now.</div></div></div>'
            f'<div style="display:flex;flex-direction:column;gap:12px">{lang}'
            f'<a class="cx-row" href="{L(5)}">{K("chart", 22)}<span class="g"><b data-hi="मेरी प्रगति">My progress</b><small data-hi="चरण 1 / 3 शुरू, 1 पाठ पूरा">Stage 1 of 3 started, 1 lesson done</small></span><span class="pct">11%</span></a>'
            f'{cert_row}'
            f'<button type="button" class="cx-row danger" data-open="exit">{K("logout", 22)}<span class="g"><b data-hi="सत्र समाप्त करें">Exit session</b><small data-hi="अभी के लिए समाप्त करें">Finish for now</small></span></button></div>'
            f'<p class="cx-note">Menu and Exit session are in the sample screens but not in the IA {ref("K-D3")}</p>')
    return body, ''


foot = f'<button class="btn btn-secondary" type="button" data-close="exit">Stay here</button><a class="btn btn-primary" href="{L(22)}">Exit session</a>'
modals = modal('exit', 'Exit session?', '<p style="margin:0">Your progress is saved. You will need to enter your mobile number again to come back.</p>', foot)
cxpage(20, 'Menu', 'menu', 'wf-20-menu.html',
       [('main', 'Main view', *view(False)), ('hindi-labels', 'Hindi labels', *view(False)), ('certificate-earned', 'Certificate earned', *view(True))],
       'Language, progress, certificate and exit session.', back=L(5), modals=modals)
