from cx import *

# WF-01 Welcome. States: main, hindi-text, kiosk-with-a-dealer-name-from-the-qr.
def stages(hi=False):
    t = ['1 जागरूकता', '2 शिक्षा', '3 मूल्यांकन'] if hi else ['1 Awareness', '2 Education', '3 Assessment']
    return '<div class="cx-chips" style="justify-content:center">' + ''.join(f'<span class="cx-pill">{x}</span>' for x in t) + '</div>'

def body(hi=False, dealer=False):
    if hi:
        h, p, a, lg = 'सुरक्षा मित्र में आपका स्वागत है', 'तीन छोटे चरणों में सड़क सुरक्षा सीखें और अपना Safety Ready प्रमाणपत्र पाएँ।', 'नमस्ते, मैं मित्र हूँ। मैं कदम-दर-कदम आपका मार्गदर्शन करूँगा। सुरक्षित सवारी के बारे में आप मुझसे कुछ भी पूछ सकते हैं।', 'भाषा: ऊपर के बटन से बदलें'
    else:
        h, p, a, lg = 'Welcome to Suraksha Mitra', 'Learn road safety in three short stages and earn your Safety Ready certificate.', "Hi, I'm Mitra. I'll guide you step by step. You can ask me anything about riding safely.", 'Language: use the switch at the top'
    d = f'<div class="cx-alert info" style="align-self:stretch">{I("pin", 20)}<div>You are at <strong>Singh Motors, Jaipur</strong> (from the QR code on the kiosk). Your certificate stays with the programme, not the dealer (K-D23).</div></div>' if dealer else ''
    return (f'<div class="cx-center" style="display:flex;flex-direction:column;gap:16px;align-items:center;padding:12px 0">{avatar("xl")}'
            f'<h1 class="cx-title lg" style="margin:0">{h}</h1><p class="cx-sub" style="max-width:420px">{p}</p>{d}'
            f'<div style="width:100%;max-width:520px;text-align:left">{asst(a)}</div>{stages(hi)}<p class="cx-note">{lg}</p></div>')

def act(hi=False):
    if hi:
        return btn('शुरू करें', L(2)) + btn('मैं पहले से पंजीकृत हूँ', L(4), sec=True)
    return btn('Get started', L(2)) + btn('I already registered', L(4), sec=True)

vs = [('main', 'Main view', body(), act()),
      ('hindi-text', 'Hindi text', body(True), act(True)),
      ('kiosk-with-a-dealer-name-from-the-qr', 'Kiosk with a dealer name from the QR', body(False, True), act())]
cxpage(1, 'Welcome', 'welcome', 'wf-01-welcome.html', vs, 'The first screen: the assistant greets the customer and invites them to start.', ask=False)
