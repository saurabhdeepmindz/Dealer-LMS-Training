from hfkit import *
from tenhelp import *

# WF-25 Sign in (staff of the tenant). T-D1 one staff sign-in, role decides the menu. T-D4 work email and password, lock 15 minutes after 5 wrong tries.


def form(k, alert='', u='', p='', uerr='', perr='', dis=False, locked=False):
    d = ' disabled' if dis else ''
    return (f'<div class="signin"><div class="si-wrap">'
            f'<div class="si-brand"><span class="lg">Client<br>logo</span><div><b>Suraksha Mitra</b><small>Hero MotoCorp programme administration</small></div></div>'
            + card('', f'<form class="si-form" id="f-{k}" data-signin="{k}" novalidate>'
                   f'<div><h1 style="font-size:var(--fs-6);line-height:30px">Sign in</h1><p class="muted" style="margin:4px 0 0">Staff of the programme: tenant administrators, content owners and dealer staff (T-D1).</p></div>'
                   + alert
                   + fi(f'u-{k}', 'User name (work email)', u, type='email', ph='name@hero.example', err=uerr, dis=dis, name='u')
                   + fi(f'p-{k}', 'Password', p, type='password', err=perr, hint='At least 8 characters.', dis=dis, name='p')
                   + f'<button class="btn btn-primary block" type="submit"{d}>Sign in</button>'
                   + '<div style="text-align:center"><a href="#" data-forgot>Forgot password?</a></div></form>')
            + '<div class="si-foot">Sample screen: any work email and a password of 8 or more characters signs in. After sign-in your role decides the menu (T-D1). A one-time code may be added later (T-D4).</div>'
            '</div></div>')


expired = (f'<div class="signin"><div class="si-wrap">'
           f'<div class="si-brand"><span class="lg">Client<br>logo</span><div><b>Suraksha Mitra</b><small>Hero MotoCorp programme administration</small></div></div>'
           + card('', '<form class="si-form" id="f-expired" data-newpw novalidate>'
                  '<div><h1 style="font-size:var(--fs-6);line-height:30px">Set a new password</h1></div>'
                  + alert('warning', 'Your password has expired', 'Choose a new password to continue. You are signed in as <strong>rohit.sharma@hero.example</strong>.', 'clock')
                  + fi('np-expired', 'New password', '', type='password', hint='At least 8 characters. Not the same as the old one.', name='np')
                  + fi('cp-expired', 'Confirm new password', '', type='password', name='cp')
                  + '<button class="btn btn-primary block" type="submit">Save and sign in</button>'
                  '<div style="text-align:center"><a href="HF-TEN-25-sign-in-tenant-administrator.html#main">Back to sign in</a></div></form>')
           + '<div class="si-foot">The password validity period is not agreed yet (open point CQ-32).</div></div></div>')

main = views(
    main=form('main'),
    wrong_password=form('wrong', alert('danger', 'Email or password is not right', 'Check them and try again. <strong>4 tries left</strong> before the account is locked for 15 minutes (T-D4).', 'alertC'),
                        u='rohit.sharma@hero.example', p='wrongpass1'),
    locked_account=form('locked', alert('danger', 'This account is locked', 'Five wrong tries in a row. It unlocks by itself in <strong>14 minutes</strong> (15 minutes in all, T-D4). A tenant administrator can unlock it sooner.', 'lock'),
                        u='rohit.sharma@hero.example', p='', dis=True),
    password_expired=expired)

js = r"""
function emailOk(v){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v).trim());}
function setErr(el, msg){var f=el.closest('.field'); f.classList.toggle('invalid', !!msg); f.querySelector('.err span').textContent = msg || '';}
[].forEach.call(document.querySelectorAll('[data-signin]'), function(f){
  f.addEventListener('submit', function(e){
    e.preventDefault();
    var u=f.querySelector('[name=u]'), p=f.querySelector('[name=p]'), bad=false;
    var mu = !u.value.trim() ? 'Enter your user name.' : (!emailOk(u.value) ? 'Use your work email address.' : '');
    var mp = !p.value ? 'Enter your password.' : (p.value.length < 8 ? 'The password has at least 8 characters.' : '');
    setErr(u, mu); setErr(p, mp);
    if (mu || mp) { A.toast('danger', 'Please complete the highlighted fields'); return; }
    A.toast('success', 'Signed in as Rohit Sharma', 'Opening the dashboard.');
    setTimeout(function(){ location.href = 'HF-TEN-26-dashboard-programme-progress.html'; }, 900);
  });
});
[].forEach.call(document.querySelectorAll('[data-newpw]'), function(f){
  f.addEventListener('submit', function(e){
    e.preventDefault();
    var a=f.querySelector('[name=np]'), b=f.querySelector('[name=cp]');
    var ma = !a.value ? 'Enter a new password.' : (a.value.length < 8 ? 'The password has at least 8 characters.' : '');
    var mb = !b.value ? 'Repeat the new password.' : (b.value !== a.value ? 'The two passwords are not the same.' : '');
    setErr(a, ma); setErr(b, mb);
    if (ma || mb) return;
    A.toast('success', 'Password changed', 'Opening the dashboard.');
    setTimeout(function(){ location.href = 'HF-TEN-26-dashboard-programme-progress.html'; }, 900);
  });
});
[].forEach.call(document.querySelectorAll('[data-forgot]'), function(a){ a.addEventListener('click', function(e){ e.preventDefault(); A.toast('info', 'Forgot password', 'The reset flow has no wireframe yet. A link would go to the work email.'); }); });
window.onState = function (s, v) { };
"""
page('HF-TEN-25-sign-in-tenant-administrator.html', 'Sign in (staff)', 'signin', sid('25'), 'wf-25-sign-in-tenant-administrator.html',
     states(('main', 'Main view'), ('wrong-password', 'Wrong password', 'wrong_password'), ('locked-account', 'Locked account', 'locked_account'),
            ('password-expired', 'Password expired', 'password_expired')), main, '', js,
     desc='Staff sign in with user name and password.')
