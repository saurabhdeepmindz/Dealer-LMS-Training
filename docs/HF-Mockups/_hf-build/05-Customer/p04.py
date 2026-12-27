from cx import *

# WF-04 Enter the code. States: main, code-expired, too-many-wrong-codes. Decision K-D9 (valid 5 min, 3 resends, 5 wrong tries, then a 15 minute wait).
def boxes(s, cls='', val='', dis=False):
    d = ' disabled' if dis else ''
    return f'<div class="cx-otp {cls}" id="otp{s}">' + ''.join(f'<input class="cx-otp-box" inputmode="numeric" maxlength="1" aria-label="Digit {i + 1}" value="{val[i] if i < len(val) else ""}"{d}>' for i in range(6)) + '</div>'

sent = 'Code sent to <b>+91 98XXXX4821</b>. ' + link('Change number', L(2))
T = '<h1 class="cx-title">Enter the code</h1>'
A = asst('I have sent a 6-digit code by text message. Type it here.', True)
main = (T + A + f'<p class="cx-sub" style="font-size:15px">{sent}</p>' + boxes('a') + '<div class="cx-err" id="oerr" style="display:none;text-align:center;font-size:14px">That code is not right. Please try again.</div>' +
        f'<div class="cx-center" style="display:flex;flex-direction:column;align-items:center"><a class="cx-link" href="#" id="resend">Resend code</a><span class="cx-note">Available after 30 seconds. You can ask for 3 new codes. {ref("K-D9")}</span></div>')
exp = (T + A + alert('warn', '<strong>This code has expired.</strong><br>A code works for 5 minutes. Ask for a new one and type it here.', 'clock') + boxes('b', 'off', '482159', True) +
       f'<p class="cx-note" style="text-align:center">New codes left today: 2 of 3. {ref("K-D9")}</p>')
lock = (T + A + alert('err', '<strong>Too many wrong codes.</strong><br>After 5 wrong tries we pause for 15 minutes to keep your number safe. Try again in <b>14:52</b>, or ask the salesperson at the dealer to help.', 'alert') + boxes('c', 'bad off', '', True) +
        f'<p class="cx-note" style="text-align:center">{ref("K-D9")}</p>')
js = r"""
(function () {
  var bs = [].slice.call(document.querySelectorAll('#otpa .cx-otp-box'));
  bs.forEach(function (b, i) {
    b.addEventListener('input', function () { b.value = b.value.replace(/\D/g, '').slice(-1); document.getElementById('otpa').classList.remove('bad'); document.getElementById('oerr').style.display = 'none'; if (b.value && bs[i + 1]) bs[i + 1].focus(); });
    b.addEventListener('keydown', function (e) { if (e.key === 'Backspace' && !b.value && bs[i - 1]) bs[i - 1].focus(); });
  });
  document.getElementById('verify').addEventListener('click', function () {
    var c = bs.map(function (b) { return b.value; }).join('');
    if (c.length < 6 || c === '000000') { document.getElementById('otpa').classList.add('bad'); var m = document.getElementById('oerr'); m.style.display = 'block'; m.textContent = c.length < 6 ? 'Enter all 6 digits.' : 'That code is not right. Please try again.'; return; }
    A.toast('success', 'Verified', 'Your Customer ID is created.'); setTimeout(function () { location.href = 'HF-CUS-05-home-the-three-stages.html'; }, 900);
  });
  document.getElementById('resend').addEventListener('click', function (e) { e.preventDefault(); A.toast('success', 'A new code has been sent'); });
})();
"""
vs = [('main', 'Main view', main, btn('Verify', id='verify')),
      ('code-expired', 'Code expired', exp, btn('Send a new code', L(4) + '#main')),
      ('too-many-wrong-codes', 'Too many wrong codes', lock, btn('Verify', dis=True) + btn('Back to start', L(1), sec=True))]
cxpage(4, 'Enter the code', 'welcome', 'wf-04-enter-the-code.html', vs, 'The customer types the 6-digit code sent to their phone.', ask=False, back=L(2), js=js)
