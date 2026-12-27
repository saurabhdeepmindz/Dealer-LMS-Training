from cx import *

# WF-02 Registration (name and mobile number). States: main, mobile-number-already-registered, text-message-could-not-be-sent.
def form(s, name='Amit Verma', mob='9876544821'):
    return f'''<div class="cx-alert" style="background:var(--neutral-50);border-color:var(--stroke-100)">{I("pin", 18)}<div>You are at <strong>Singh Motors, Jaipur</strong> (from the QR code)</div></div>
<div class="cx-field" id="fn{s}"><label class="cx-label" for="nm{s}">Your name</label><div class="cx-input-wrap"><input class="cx-input" id="nm{s}" value="{name}" placeholder="e.g. Rahul Verma" autocomplete="name"></div><div class="cx-err">Please enter your name.</div></div>
<div class="cx-field" id="fm{s}"><label class="cx-label" for="mb{s}">Mobile number</label><div class="cx-input-wrap"><span class="cx-prefix">+91</span><input class="cx-input" id="mb{s}" value="{mob}" inputmode="numeric" maxlength="10" placeholder="98XXXXXXXX"></div><div class="cx-err">Enter a 10-digit mobile number.</div></div>
<div id="fa{s}"><label class="cx-check"><input type="checkbox" id="ag{s}" checked><span>I agree that Hero MotoCorp and its dealer may keep my details to run this programme and issue my certificate. <a class="cx-link" style="min-height:0;display:inline" href="{L(3)}">Read what you agree to</a></span></label><div class="cx-err" style="margin-top:4px">Please agree to continue.</div></div>
<p class="cx-note">The consent wording comes from Hero; we show a short summary and a link to the full text. {ref("K-D8")}</p>'''

A = asst('Tell me your name and mobile number. I will send a code to check it is you.', True)
send = btn('Send code', id='send', extra='data-form="main"')
title = '<h1 class="cx-title">Create your profile</h1>'
vs = [('main', 'Main view', title + A + form('a'), send),
      ('mobile-number-already-registered', 'Mobile number already registered',
       title + alert('warn', '<strong>This mobile number is already registered.</strong><br>Sign in with a code instead. Your progress is saved.', 'alert') + form('b'),
       btn('Send me a code to sign in', L(4)) + btn('Use another number', '#', sec=True, extra='data-form="focus"')),
      ('text-message-could-not-be-sent', 'Text message could not be sent',
       title + alert('err', '<strong>We could not send the text message.</strong><br>Check the number and your signal. You can try again, or ask the salesperson at the dealer for help.', 'alert') + form('c'),
       btn('Try again', id='retry', extra='data-form="retry"') + btn('Change the number', '#', sec=True, extra='data-form="focus"'))]
js = r"""
function fld(box, inp, bad) { var f = document.getElementById(box); f.classList.toggle('invalid', bad); return bad; }
function check(s) {
  var n = document.getElementById('nm' + s).value.trim(), m = document.getElementById('mb' + s).value, a = document.getElementById('ag' + s).checked;
  var b1 = fld('fn' + s, 0, !n), b2 = fld('fm' + s, 0, !/^[6-9]\d{9}$/.test(m)), b3 = !a;
  document.getElementById('fa' + s).querySelector('.cx-err').style.display = b3 ? 'block' : 'none';
  return !(b1 || b2 || b3);
}
document.addEventListener('click', function (e) {
  var b = e.target.closest('[data-form]'); if (!b) return;
  var v = b.closest('[data-view]'), s = v.dataset.view === 'main' ? 'a' : v.dataset.view.indexOf('mobile') === 0 ? 'b' : 'c';
  if (b.dataset.form === 'focus') { e.preventDefault(); document.getElementById('mb' + s).focus(); return; }
  if (check(s)) { A.toast('success', 'Code sent', 'to +91 98XXXX4821'); setTimeout(function () { location.href = 'HF-CUS-04-enter-the-code.html'; }, 900); }
});
window.onState = function () {};
"""
cxpage(2, 'Registration (name and mobile number)', 'welcome', 'wf-02-registration-name-and-mobile-number.html', vs,
       'The customer gives a name and mobile number and agrees to the terms.', ask=False, back=L(1), js=js)
