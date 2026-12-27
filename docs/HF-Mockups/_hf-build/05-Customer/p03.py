from cx import *

# WF-03 Consent. States: main, hindi-text, full-text-failed-to-load. Decisions K-D8, K-D11.
def row(t, d, on=True, locked=False, tag=''):
    return (f'<label class="cx-card" style="display:flex;gap:12px;align-items:flex-start;min-height:56px"><input type="checkbox" style="width:24px;height:24px;accent-color:var(--primary-500);flex:none;margin-top:2px" '
            f'{"checked" if on else ""}{" disabled" if locked else ""}><span><b style="font:700 15px/1.3 var(--font-body)">{t}</b>{tag}<br><span class="cx-note" style="font-size:14px">{d}</span></span></label>')

FULL = [('What we keep', 'We keep your name, mobile number, the dealer you registered at, your progress, your quiz scores and your certificate. We do not keep anything about children, no Aadhaar number, and no face or voice recordings.'),
        ('Why we keep it', 'To run the programme, to show you where you left off and to issue and check your Safety Ready certificate.'),
        ('Messages', 'If you agree, we may send you messages about your progress and your certificate by text message.'),
        ('Learning from the programme', 'If you agree, your answers may be used, without your name, to improve the lessons.'),
        ('Changing your mind', 'You can withdraw any of these choices later. We then stop that use.')]

def full(open_=False, fail=False):
    inner = ''
    if fail:
        inner = alert('err', '<strong>The full text did not load.</strong><br>Check your signal and try again. The short version above still applies.', 'alert') + '<div style="margin-top:8px">' + btn('Try again', '#', sec=True) + '</div>'
    else:
        inner = '<div class="cx-card" style="max-height:300px;overflow:auto;display:flex;flex-direction:column;gap:12px"><p class="cx-note">Sample content: the real text comes from Hero MotoCorp (K-D8).</p>' + ''.join(f'<div><b style="font:700 14px/1.4 var(--font-body)">{h}</b><div style="font:400 14px/1.55 var(--font-body)">{t}</div></div>' for h, t in FULL) + '</div>'
    o = open_ or fail
    return f'<div><a class="cx-link" href="#" data-ft>{"Hide the full text" if o else "Read the full text"} {I("up" if o else "down", 18)}</a><div class="ft"{"" if o else " hidden"}>{inner}</div></div>'

def body(hi=False, o=False, f=False):
    if hi:
        return (asst('यहाँ कुछ पंक्तियों में बताया गया है कि हम क्या रखते हैं और क्यों। पूरा पाठ नीचे पढ़ सकते हैं।', True) + '<h1 class="cx-title">आप किससे सहमत हैं</h1>' +
                '<div style="display:flex;flex-direction:column;gap:10px">' +
                row('मेरा सीखने का रिकॉर्ड', 'कार्यक्रम पूरा करने और प्रमाणपत्र पाने के लिए मेरा नाम, मोबाइल नंबर, प्रगति और अंक रखें।', True, True, ' <span class="cx-note">· कार्यक्रम के लिए ज़रूरी</span>') +
                row('संदेश', 'मेरी प्रगति और प्रमाणपत्र के बारे में मुझे संदेश भेजें।') + row('पाठों को बेहतर बनाएँ', 'मेरा नाम हटाकर, मेरे उत्तरों का उपयोग पाठों को बेहतर बनाने में करें।', False) + '</div>' +
                f'<div class="cx-alert" style="background:var(--neutral-50);border-color:var(--stroke-100)">{I("shield", 18)}<div>हम बच्चों के बारे में कुछ नहीं रखते, कोई आधार नंबर नहीं, और कोई चेहरे या आवाज़ की रिकॉर्डिंग नहीं।</div></div>' +
                f'<div><a class="cx-link" href="#">पूरा पाठ पढ़ें {I("down", 18)}</a></div><p class="cx-note">आप ये विकल्प बाद में मेनू से बदल सकते हैं।</p>')
    return (asst('Here is what we keep and why, in a few lines. You can read the full text below.', True) + '<h1 class="cx-title">What you agree to</h1>' +
            '<div style="display:flex;flex-direction:column;gap:10px">' +
            row('My learning record', 'Keep my name, mobile number, progress and scores so I can finish the programme and get my certificate.', True, True, ' <span class="cx-note">· needed for the programme</span>') +
            row('Messages', 'Send me messages about my progress and certificate.') + row('Improve the lessons', 'Use my answers, without my name, to improve the lessons.', False) + '</div>' +
            f'<div class="cx-alert" style="background:var(--neutral-50);border-color:var(--stroke-100)">{I("shield", 18)}<div>We keep nothing about children, no Aadhaar number, and no face or voice recordings.</div></div>' +
            full(o, f) + f'<p class="cx-note">You can change these choices later from the menu. One required choice and two optional ones, each its own tick box. {ref("K-D11")}</p>')

js = r"""
document.addEventListener('click', function (e) {
  var l = e.target.closest('[data-ft]'); if (!l) return; e.preventDefault();
  var box = l.parentNode.querySelector('.ft'); box.hidden = !box.hidden;
  l.firstChild.textContent = box.hidden ? 'Read the full text ' : 'Hide the full text ';
});
"""
vs = [('main', 'Main view', body(), btn('Back to registration', L(2))),
      ('hindi-text', 'Hindi text', body(True), btn('पंजीकरण पर वापस', L(2))),
      ('full-text-failed-to-load', 'Full text failed to load', body(False, False, True), btn('Back to registration', L(2)))]
cxpage(3, 'Consent', 'welcome', 'wf-03-consent.html', vs, 'What the customer agrees to, in short and in full.', ask=False, back=L(2), js=js)
