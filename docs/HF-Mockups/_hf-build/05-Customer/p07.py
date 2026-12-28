import json
from cx import *

# WF-07 Lesson tip (Education: know your bike). States: main, model-not-covered-general-tips, hindi-text. Decision K-D13 (customer chooses the model on this screen; covered models first, others see general tips).
MODELS = ['Hero Splendor+', 'Hero HF Deluxe', 'Hero Passion Pro', 'Hero Glamour', 'Hero Xtreme 160R']
TIPS = [('Your brakes', 'Know which lever works which wheel. Use both brakes together, and start braking early on wet roads.', 'Front brake and rear brake of the vehicle',
         [(22, 58, 'Front brake lever', 'Squeeze smoothly, never grab.'), (70, 74, 'Rear brake pedal', 'Press with the right foot together with the front brake.')]),
        ('Your tyres', 'The right pressure keeps the bike steady and the tyres lasting longer. Check it every week.', 'Front tyre with the air valve',
         [(30, 70, 'Air valve', 'Check the pressure when the tyre is cold.'), (62, 62, 'Tread', 'Replace tyres when the wear marks show.')]),
        ('Chain and stand', 'A clean, lightly oiled chain runs quietly. The side-stand must be fully up before you ride away.', 'Chain, sprocket and side-stand',
         [(55, 66, 'Chain', 'Light oil every 500 km. Too loose or too tight needs the dealer.'), (38, 80, 'Side-stand', 'Up before you ride, every time.')]),
        ('Lights and horn', 'Use the low beam in the city. Test indicators and the brake lamp when you park next to a wall or glass.', 'Headlamp, indicators and horn',
         [(25, 40, 'Headlamp', 'Low beam in the city, high beam only on open roads.'), (68, 34, 'Horn', 'A short press to warn, not a long blast.')])]

def spots(sp):
    return ''.join(f'<button type="button" class="cx-spot" data-sp="{k}" style="left:calc({x}% - 24px);top:calc({y}% - 24px)" aria-label="{l}"><i></i></button>' for k, (x, y, l, d) in enumerate(sp))

def guide():
    return (f'<div class="cx-guide">{avatar()}<div><b>Mitra</b><small>Guide &amp; transcript</small></div><button type="button" class="cx-iconbtn" data-snd aria-label="Sound on">{I("volume", 22)}</button><a class="cx-iconbtn" href="{L(9)}" aria-label="Open guide and transcript">{I("expand", 20)}</a></div>')

def chooser():
    rows = ''.join(f'<button type="button" class="cx-opt" data-model="{m}" data-group="mdl"><span class="r"></span>{m}</button>' for m in MODELS + ['Another model'])
    return f'<div id="chooser" hidden><div class="cx-card sel" style="display:flex;flex-direction:column;gap:8px"><b style="font:700 16px/1.3 var(--font-body)">Which vehicle do you ride?</b>{rows}<p class="cx-note">Six models are covered at first; others see general tips. {ref("K-D13")}</p></div></div>'

def modelbtn(m):
    return f'<div class="cx-hd"><a class="cx-link" href="#" data-pick>{I("bike", 18)} <span class="mdl">{m}</span> {I("down", 16)}</a><span id="cnt">Tip 1 of 4</span></div>'

def pic(cap, sp='', gen=False):
    return f'<div class="cx-pic" id="pic"><div class="cap">{I("image", 40)}<span id="piccap">Picture: {cap}</span></div>{sp}</div>'

h, t, p, sp = TIPS[0]
main = ('<h1 class="cx-title">Education: know your bike</h1>' + guide() + modelbtn('Hero Splendor+') + chooser() + '<div id="tipbox" class="cx-stack">' + seg(4, 0) + pic('Hero Splendor+ · ' + p, spots(sp)) +
        '<div class="cx-card" id="spotinfo" style="background:var(--primary-50);border-color:var(--primary-100);min-height:56px;font:500 14px/1.45 var(--font-body)">Tap a red point on the picture to learn more.</div>'
        f'<div><h2 id="tt" style="font:700 22px/1.3 var(--font-body);margin:0">{h}</h2><p id="tx" style="font:400 17px/1.6 var(--font-body);margin:8px 0 0">{t}</p></div></div>'
        '<p class="cx-note">Sample content: the real vehicle data and pictures come from Hero.</p>')
gen = ('<h1 class="cx-title">Education: know your bike</h1>' + guide() + modelbtn('Another model') + '<div class="cx-hd" style="justify-content:flex-end"><span>Tip 1 of 3</span></div>' + seg(3, 0) +
       alert('info', '<strong>We do not have tips for your model yet.</strong><br>Here are general tips that fit every two-wheeler. Pick another model above if you ride one of the six covered models.', 'info') +
       f'<div class="cx-pic"><div class="cap">{I("image", 40)}Picture: A generic motorcycle, front brake and tyre</div></div>'
       '<div><h2 style="font:700 22px/1.3 var(--font-body);margin:0">Your brakes</h2><p style="font:400 17px/1.6 var(--font-body);margin:8px 0 0">Know which lever works which wheel. Use both brakes together, and start braking early on wet roads.</p></div>' + note('General tips. ' + ref('K-D13')))
hi = ('<h1 class="cx-title">शिक्षा: अपनी बाइक को जानें</h1>' + guide() + modelbtn('Hero Splendor+') + seg(4, 0) + pic('Hero Splendor+ · आगे और पीछे का ब्रेक', spots(sp)) +
      '<div class="cx-card" style="background:var(--primary-50);border-color:var(--primary-100);min-height:56px;font:500 14px/1.45 var(--font-body)">और जानने के लिए तस्वीर पर लाल बिंदु दबाएँ।</div>'
      '<div><h2 style="font:700 22px/1.3 var(--font-body);margin:0">आपके ब्रेक</h2><p style="font:400 17px/1.6 var(--font-body);margin:8px 0 0">जानें कौन सा लीवर किस पहिये का ब्रेक है। दोनों ब्रेक साथ लगाएँ, और गीली सड़क पर पहले से ब्रेक लगाना शुरू करें।</p></div>')
vs = [('main', 'Main view', main, btn('Continue', id='go') + btn('Skip', sec=True, id='skip')),
      ('model-not-covered-general-tips', 'Model not covered (general tips)', gen, btn('Continue', L(8)) + btn('Skip', sec=True, extra=f'data-href="{L(8)}"')),
      ('hindi-text', 'Hindi text', hi, btn('जारी रखें') + btn('छोड़ें', sec=True))]
js = r"""
var TIPS = %s, cur = 0;
function draw() {
  var t = TIPS[cur];
  document.getElementById('tt').textContent = t[0]; document.getElementById('tx').textContent = t[1];
  document.getElementById('cnt').textContent = 'Tip ' + (cur + 1) + ' of ' + TIPS.length;
  document.getElementById('piccap').textContent = 'Picture: ' + document.querySelector('.mdl').textContent + ' \u00b7 ' + t[2];
  [].forEach.call(document.querySelectorAll('#tipbox .cx-seg i'), function (i, k) { i.className = k === cur ? 'on' : k < cur ? 'seen' : ''; });
  [].forEach.call(document.querySelectorAll('#pic .cx-spot'), function (s) { s.remove(); });
  t[3].forEach(function (p, k) { var b = document.createElement('button'); b.type = 'button'; b.className = 'cx-spot'; b.dataset.sp = k; b.style.left = 'calc(' + p[0] + '%% - 24px)'; b.style.top = 'calc(' + p[1] + '%% - 24px)'; b.setAttribute('aria-label', p[2]); b.innerHTML = '<i></i>'; document.getElementById('pic').appendChild(b); });
  document.getElementById('spotinfo').textContent = 'Tap a red point on the picture to learn more.';
  document.getElementById('go').textContent = cur === TIPS.length - 1 ? 'Finish' : 'Continue';
}
function step() { if (cur === TIPS.length - 1) { location.href = 'HF-CUS-08-stage-complete.html#education-complete'; return; } cur++; draw(); }
document.getElementById('go').addEventListener('click', step);
document.getElementById('skip').addEventListener('click', step);
document.addEventListener('click', function (e) {
  var p = e.target.closest('[data-pick]'); if (p) { e.preventDefault(); var c = document.getElementById('chooser'); c.hidden = !c.hidden; return; }
  var m = e.target.closest('[data-model]'); if (m) { document.querySelector('.mdl').textContent = m.dataset.model; document.getElementById('chooser').hidden = true; if (m.dataset.model === 'Another model') A.state('model-not-covered-general-tips'); else draw(); return; }
  var s = e.target.closest('.cx-spot'); if (s) { var v = s.closest('[data-view]'); [].forEach.call(v.querySelectorAll('.cx-spot'), function (x) { x.classList.toggle('on', x === s); }); var i = v.querySelector('#spotinfo'); if (i && TIPS[cur]) { var d = TIPS[cur][3][+s.dataset.sp]; i.innerHTML = '<b>' + d[2] + '.</b> ' + d[3]; } }
  var h = e.target.closest('[data-href]'); if (h) location.href = h.dataset.href;
});
""" % json.dumps([(a, b, c, d) for a, b, c, d in TIPS])
cxpage(7, 'Lesson tip (Education: know your bike)', 'education', 'wf-07-lesson-tip-education-know-your-bike.html', vs, "A tip about the customer's own vehicle.", back=L(5), js=js)
