import json
from cx import *

# WF-06 Lesson tip (Awareness). States: main, hindi-text, picture-slow-to-load, skipped-tips-offered-again. Decisions K-D12 (about 9 tips, Hero supplies text and pictures), K-D15 (transcript = lesson text).
TIPS = [('Walk round it before you ride', 'Tyres firm and not worn, both brakes firm, lights, indicators and horn working, mirrors set, side-stand up. It takes less than a minute.', 'Rider crouching to check the front tyre'),
        ('Check your tyres', 'Look for cracks, nails and low air. Check the pressure when the tyres are cold, using the sticker or the owner\'s manual.', 'Close view of a tyre tread'),
        ('Test both brakes', 'Squeeze the front lever and press the rear pedal before you move off. Both should feel firm, not soft.', 'Hand on the front brake lever'),
        ('Lights and horn', 'Switch on the headlamp, brake lamp and indicators. Give the horn a short press. You must see and be seen.', 'Headlamp and indicators lit at dusk'),
        ('Mirrors and chain', 'Set both mirrors so you can see the road behind without leaning. A dry or loose chain needs the dealer\'s attention.', 'Rear-view mirror on a handlebar')]

def guide(hi=False):
    return (f'<div class="cx-guide">{avatar()}<div><b>Mitra</b><small>{"गाइड और ट्रांसक्रिप्ट" if hi else "Guide &amp; transcript"}</small></div>'
            f'<button type="button" class="cx-iconbtn" data-snd aria-label="Sound on">{I("volume", 22)}</button>'
            f'<a class="cx-iconbtn" href="{L(9)}" aria-label="Open guide and transcript">{I("expand", 20)}</a></div>')

def pic(t, slow=False):
    if slow:
        return (f'<div class="cx-pic slow" aria-busy="true"><div class="cx-skel" style="position:absolute;inset:0;border-radius:0"></div><div class="cap" style="position:relative">{I("image", 40)}Picture is loading, slow network. The tip and the audio are ready.</div></div>')
    return f'<div class="cx-pic"><div class="cap">{I("image", 40)}Picture: {t}</div><span class="tag">AI-generated picture</span></div>'

def tipbox(i, hi=False, slow=False):
    h, t, p = TIPS[i]
    return (f'<div class="cx-hd"><b>Safety tips</b><span>Tip {i + 1} of 5</span></div>' + seg(5, i) + pic(p, slow) +
            f'<div><h2 style="font:700 22px/1.3 var(--font-body);margin:0">{h}</h2><p style="font:400 17px/1.6 var(--font-body);margin:8px 0 0">{t}</p></div>'
            '<p class="cx-note">Sample content. About 9 tips, in the order of Hero\'s inspection guide; Hero supplies the text and the pictures. ' + ref('K-D12') + '</p>')

T = '<h1 class="cx-title">Awareness</h1>'
main = T + guide() + '<div id="tipbox" class="cx-stack">' + tipbox(0) + '</div>'
hi = (T.replace('Awareness', 'जागरूकता') + guide(True) + '<div class="cx-hd"><b>सुरक्षा सुझाव</b><span>सुझाव 1 / 5</span></div>' + seg(5, 0) + pic('सामने के टायर की जाँच करता सवार') +
      '<div><h2 style="font:700 22px/1.3 var(--font-body);margin:0">सवारी से पहले बाइक का एक चक्कर लगाएँ</h2><p style="font:400 17px/1.6 var(--font-body);margin:8px 0 0">टायर कसे हुए और घिसे नहीं हों, दोनों ब्रेक कसे हों, लाइट, इंडिकेटर और हॉर्न चल रहे हों, शीशे ठीक हों, साइड-स्टैंड ऊपर हो। इसमें एक मिनट से भी कम लगता है।</p></div>')
slow = T + guide() + tipbox(0, slow=True) + alert('info', 'The picture is slow to load. You can carry on without it; it shows when the network is back.', 'info')
offer = T + guide() + '<div class="cx-hd"><b>Safety tips</b><span>Tip 5 of 5</span></div>' + seg(5, 4, (0, 2, 4), (1, 3)) + alert('warn', '<strong>You skipped 2 tips: 2, 4.</strong> Do you want to go back to them before you finish?', 'alert') + '<p class="cx-note">Awareness stays open until the skipped tips are seen.</p>'
cont = btn('Continue', id='go')
vs = [('main', 'Main view', main, cont + btn('Skip', sec=True, id='skip')),
      ('hindi-text', 'Hindi text', hi, btn('जारी रखें') + btn('छोड़ें', sec=True)),
      ('picture-slow-to-load', 'Picture slow to load', slow, btn('Continue') + btn('Skip', sec=True)),
      ('skipped-tips-offered-again', 'Skipped tips offered again', offer, btn('Go back to skipped tips', L(6)) + btn('Not now', L(5), sec=True))]
js = r"""
var TIPS = %s, cur = 0, seen = [], skip = [];
function draw() {
  var t = TIPS[cur], b = document.getElementById('tipbox');
  b.querySelector('.cx-hd span').textContent = 'Tip ' + (cur + 1) + ' of ' + TIPS.length;
  b.querySelector('h2').textContent = t[0]; b.querySelector('p').textContent = t[1];
  b.querySelector('.cap').lastChild.textContent = 'Picture: ' + t[2];
  [].forEach.call(b.querySelectorAll('.cx-seg i'), function (i, k) { i.className = k === cur ? 'on' : seen.indexOf(k) >= 0 ? 'seen' : skip.indexOf(k) >= 0 ? 'skip' : ''; });
  document.getElementById('go').textContent = cur === TIPS.length - 1 ? 'Finish' : 'Continue';
}
function step(isSkip) {
  if (isSkip) { if (seen.indexOf(cur) < 0 && skip.indexOf(cur) < 0) skip.push(cur); } else { if (seen.indexOf(cur) < 0) seen.push(cur); skip = skip.filter(function (x) { return x !== cur; }); }
  if (cur === TIPS.length - 1) { if (skip.length) { A.state('skipped-tips-offered-again'); return; } location.href = 'HF-CUS-08-stage-complete.html'; return; }
  cur++; draw();
}
document.getElementById('go').addEventListener('click', function () { step(false); });
document.getElementById('skip').addEventListener('click', function () { step(true); });
document.addEventListener('click', function (e) { var s = e.target.closest('[data-snd]'); if (s) { var on = s.classList.toggle('on'); A.toast('info', on ? 'Sound off. The words still show as subtitles.' : 'Sound on'); } });
""" % json.dumps(TIPS)
cxpage(6, 'Lesson tip (Awareness)', 'awareness', 'wf-06-lesson-tip-awareness.html', vs, 'One short tip at a time, with a picture and the assistant reading it.', back=L(5), js=js)
