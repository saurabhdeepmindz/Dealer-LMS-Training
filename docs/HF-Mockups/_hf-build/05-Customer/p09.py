from cx import *

# WF-09 Assistant card expanded. States: main, speech-not-available-text-only, no-questions-asked-yet, hindi-transcript. Decision K-D15 (transcript is the lesson text, shown as subtitles).
LINES = ['Before you ride, walk round your bike once.', 'Look at both tyres. They should be firm and not worn.', 'Press both brakes. They should feel firm, not soft.', 'Check lights, indicators and the horn.', 'Set your mirrors and put the side-stand up. It takes less than a minute.']
HLINES = ['सवारी से पहले अपनी बाइक का एक चक्कर लगाएँ।', 'दोनों टायर देखें। वे कसे हुए और घिसे नहीं होने चाहिए।', 'दोनों ब्रेक दबाकर देखें। वे कसे हुए लगने चाहिए, ढीले नहीं।', 'लाइट, इंडिकेटर और हॉर्न जाँचें।', 'शीशे सेट करें और साइड-स्टैंड ऊपर करें। इसमें एक मिनट से भी कम लगता है।']

def top(sub):
    return (f'<div class="cx-asst" style="align-items:center">{avatar("lg")}<div><div style="font:700 18px/1.3 var(--font-body)">Mitra</div><div class="cx-note">AI assistant</div><div class="cx-note" style="margin-top:4px">{sub}</div></div></div>')

def ctl(nosound=False):
    if nosound:
        return alert('warn', '<strong>Speech is not available</strong> on this device. Mitra works in text only. Read the lines below.', 'alert')
    return (f'<div style="display:flex;gap:10px;flex-wrap:wrap"><button type="button" class="cx-ctl on" data-play>{I("play", 20)}<span>Read aloud</span></button>'
            f'<button type="button" class="cx-ctl on" data-snd>{I("volume", 20)}<span>Sound on</span></button></div>')

def trans(lines, hi=False, head='Transcript'):
    rows = ''.join(f'<div class="cx-tline{" on" if k == 1 else ""}">{l}</div>' for k, l in enumerate(lines))
    return (f'<div><div style="font:700 16px/1.3 var(--font-body);margin-bottom:8px">{head}</div><div class="cx-card" style="display:flex;flex-direction:column;gap:6px">{rows}'
            f'<p class="cx-note">{"उपशीर्षक हमेशा चालू रहते हैं।" if hi else "Subtitles are always on. The transcript is the lesson text, read aloud (K-D15)."} Sample content.</p></div></div>')

def chat(empty=False, hi=False):
    h = 'आज के आपके प्रश्न' if hi else 'Your questions today'
    if empty:
        inner = '<p class="cx-note" style="font-size:14px">No questions yet. Tap "Ask a question".</p>'
    elif hi:
        inner = '<div class="cx-bubble me">मेरी बाइक के टायर में कितनी हवा होनी चाहिए?</div><div class="cx-bubble">टायर ठंडे हों तब स्टिकर या ओनर्स मैनुअल में दिया दबाव रखें।</div>'
    else:
        inner = '<div class="cx-bubble me">What is the right tyre pressure for my bike?</div><div class="cx-bubble">Use the pressure on the sticker or in your owner\'s manual, and check it when the tyres are cold.</div>'
    return f'<div><div class="cx-hd"><b style="font-size:16px">{h}</b><span style="font-size:12.5px">{"सत्र खत्म होने पर हटाए जाते हैं" if hi else "Cleared when your session ends"}</span></div><div style="display:flex;flex-direction:column;gap:8px;margin-top:8px">{inner}</div></div>'

T = f'<h1 class="cx-title">Guide and transcript</h1>'
act = btn('Ask a question', L(10)) + btn('Close', L(6), sec=True)
vs = [('main', 'Main view', T + top('Guide for: Safety tips') + ctl() + trans(LINES) + chat(), act),
      ('speech-not-available-text-only', 'Speech not available (text only)', T + top('Guide for: Safety tips') + ctl(True) + trans(LINES) + chat(), act),
      ('no-questions-asked-yet', 'No questions asked yet', T + top('Guide for: Safety tips') + ctl() + trans(LINES) + chat(True), act),
      ('hindi-transcript', 'Hindi transcript', '<h1 class="cx-title">गाइड और ट्रांसक्रिप्ट</h1>' + top('इसके लिए गाइड: सुरक्षा सुझाव') + ctl() + trans(HLINES, True, 'ट्रांसक्रिप्ट') + chat(False, True), btn('प्रश्न पूछें', L(10)) + btn('बंद करें', L(6), sec=True))]
js = r"""
document.addEventListener('click', function (e) {
  var t = e.target.closest('.cx-tline'); if (t) { [].forEach.call(t.parentNode.querySelectorAll('.cx-tline'), function (x) { x.classList.toggle('on', x === t); }); }
  var s = e.target.closest('[data-snd]'); if (s) { var on = s.classList.toggle('on'); s.querySelector('span').textContent = on ? 'Sound on' : 'Sound off'; }
  var p = e.target.closest('[data-play]'); if (p) { var on = p.dataset.on !== '1'; p.dataset.on = on ? '1' : '0'; p.querySelector('span').textContent = on ? 'Pause' : 'Read aloud'; }
});
"""
cxpage(9, 'Assistant card expanded', 'ask', 'wf-09-assistant-card-expanded.html', vs, 'The assistant card opened to show the guide and the conversation.', ask=False, back=L(6), js=js)
