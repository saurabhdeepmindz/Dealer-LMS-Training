from hfkit import *
from pltdata import *

# WF-41 Sign in (platform administrator): minimal page, no console frame (assets/plt.css hides the sidebar and top bar for data-nav="signin").
def form(user='', pw='', code='', locked=False, err=None, x=''):
    err = err or {}
    dis = ' disabled' if locked else ''
    def f(id, label, ph, val, typ, helptxt='', e=''):
        cls = ' invalid' if e else ''
        return (f'<div class="field{cls}"><label for="{id}{x}">{label}<span class="req">*</span></label>'
                f'<input class="input" id="{id}{x}" type="{typ}" value="{val}" placeholder="{ph}" data-rule="req"{dis} autocomplete="off">'
                f'<span class="err">{ic("alertC", "sm")}<span>{e}</span></span>'
                + (f'<span class="help">{ic("info", "sm")}{helptxt}</span>' if helptxt else '') + '</div>')
    return ('<form novalidate>' + f('su', 'User name (work email)', 'name@deepmindz.example', user, 'email', '', err.get('u', ''))
            + f('sp', 'Password', '', pw, 'password', '', err.get('p', ''))
            + f('sc', 'One-time code', '6 digits', code, 'text', 'From your authenticator app.', err.get('c', ''))
            + f'<button type="button" class="btn btn-primary" id="goBtn"{dis}>Sign in</button>'
            + '<div><a href="#" id="forgot">Forgot password?</a></div></form>')

head_ = ('<div class="who-am"><span class="logo">Logo</span><div><b>Dealer-LMS Platform</b><small>Platform console · Deepmindz staff only</small></div></div>')
foot_ = ('<p class="muted" style="font-size:var(--fs-1);margin:16px 0 0">This console is separate from the tenant administration sign-in. After sign-in you land on the Tenants list (P-D1). '
         'Until the console is released, Deepmindz staff use the control-panel commands (P-D2).</p>')

def screen(body, alerts=''):
    return '<div class="signin">' + head_ + card('Platform administrator', alerts + body, sub='Sign in with your password and a one-time code.') + foot_ + '</div>'

main = views(
    main=screen(form()),
    wrong=screen(form('anita.rao@deepmindz.example', 'wrongpass1', '482913', x='w'),
                 alert('danger', 'The user name, password or code is not right', 'Check them and try again. The one-time code changes every 30 seconds. <strong>Two tries are left</strong> before sign-in is locked for a time.', 'alertC')),
    locked=screen(form('anita.rao@deepmindz.example', '', '', locked=True, x='l'),
                  alert('danger', 'Sign-in is locked for a time', 'Too many wrong passwords or codes. Try again later. Nothing else about your account has changed.', 'lock')))
js = r"""
document.addEventListener('click', function (e) {
  if (e.target.closest('#forgot')) { e.preventDefault(); A.toast('info', 'Forgot password', 'Not part of this sample: a reset link would go to the work email.'); return; }
  var b = e.target.closest('#goBtn'); if (!b) return;
  var v = b.closest('[data-view]');
  var u = v.querySelector('[id^=su]'), p = v.querySelector('[id^=sp]'), c = v.querySelector('[id^=sc]');
  var okU = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(u.value.trim());
  function se(el, m) { var f = el.closest('.field'); f.classList.toggle('invalid', !!m); if (m) f.querySelector('.err span').textContent = m; }
  se(u, !u.value.trim() ? 'Enter your user name.' : (!okU ? 'Use your work email address.' : ''));
  se(p, !p.value ? 'Enter your password.' : (p.value.length < 8 ? 'The password has at least 8 characters.' : ''));
  se(c, /^\d{6}$/.test(c.value) ? '' : 'Enter the 6-digit code from your authenticator app.');
  if (v.querySelector('.field.invalid')) return;
  A.toast('success', 'Signed in as platform administrator', 'Opening the Tenants list.');
  setTimeout(function () { location.href = 'HF-PLT-42-tenants.html'; }, 700);
});
window.onState = function (s, v) {};
"""
page(SIGNIN, 'Sign in (platform administrator)', 'signin', sid('41'), 'wf-41-sign-in-platform-administrator.html',
     states(('main', 'Main view', 'main'), ('wrong-password-or-code', 'Wrong password or code', 'wrong'), ('locked-account', 'Locked account', 'locked')), main, '', js,
     desc='Deepmindz staff sign in with password and a one-time code.')
