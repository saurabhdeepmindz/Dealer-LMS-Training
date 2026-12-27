from hfkit import *
from tenhelp import *

# WF-34 Programme settings. T-D8: pass mark 7 of 10 (CQ-52). Retakes unlimited by default (T-D8, K-D21).

MSGS = [
    ('A typed or spoken question outside road safety and the vehicle', 'I can only help with road safety and your vehicle. Please ask me something about riding safely.', 'मैं केवल सड़क सुरक्षा और आपके वाहन में मदद कर सकता हूँ। कृपया सुरक्षित सवारी के बारे में पूछें।'),
    ('A question about price, finance or offers', 'For price and finance, please ask the salesperson at the showroom. Road safety does not depend on buying anything.', 'कीमत और फाइनेंस के लिए कृपया शोरूम में सेल्सपर्सन से पूछें। सड़क सुरक्षा कुछ खरीदने पर निर्भर नहीं करती।'),
    ('A complaint, payment, refund or certificate problem', 'This needs a person to help. Please speak to your dealer or contact support. I can help with road safety questions.', 'इसके लिए किसी व्यक्ति की मदद चाहिए। कृपया अपने डीलर से बात करें या सहायता से संपर्क करें। मैं सड़क सुरक्षा के सवालों में मदद कर सकता हूँ।'),
    ('Rude or unsafe wording (the words are not repeated)', 'Let us keep this friendly. I am happy to help with road safety.', 'आइए बातचीत को सभ्य रखें। मैं सड़क सुरक्षा में खुशी से मदद करूँगा।'),
]


def view(k, pass_='7', idle='90', notice='20', msg_changed=False, errs=None, dirty=False, saved=False):
    e = errs or {}
    mrows = ''
    for i, (when, en, hi) in enumerate(MSGS):
        ch = msg_changed and i == 3
        en2 = 'Let us keep our talk friendly. I am glad to help with road safety.' if ch else en
        mrows += (f'<div class="msg-row"><div class="pill-row"><b>{when}</b>{badge("Changed", "b-primary") if ch else ""}'
                  + ('<button class="btn btn-text sm" type="button" data-restore>Restore</button>' if ch else '') + '</div>'
                  + f'<div class="cols-2">{fi(f"me{i}", "English", en2, type="text", req=False)}{fi(f"mh{i}", "Hindi", hi, type="text", req=False)}</div></div>')
    top = ''
    if dirty:
        top = alert('warning', 'You have unsaved changes', 'Save the settings to use them for new sessions, or discard the changes.', 'alert') + '<div style="height:16px"></div>'
    if saved:
        top = alert('success', 'Programme settings saved', 'New sessions use them. Sessions already open keep the old settings until they end.', 'checkC') + '<div style="height:16px"></div>'
    if e:
        top = alert('danger', 'Some settings need a change', 'See the messages in red below. Nothing is saved until every field is right.', 'alertC') + '<div style="height:16px"></div>'
    can = dirty or bool(e)
    d = '' if can else ' disabled'
    acts = (f'<button class="btn btn-neutral" type="button" data-discard{d}>Discard changes</button><button class="btn btn-primary" type="button" data-save{d}>Save settings</button>')
    assess = card('Assessment', '<div class="stack"><div class="cols-2">'
                  + fi('ps', 'Pass mark (correct answers out of 10)', pass_, 'Sample value 7 (T-D8). Retakes: 3 in the sample data; T-D8 assumed unlimited. To be confirmed with Hero.', e.get('pass', ''), name='pass')
                  + sel('sk', 'Questions can be skipped', ['Yes'], 'Yes', 'Fixed rule. A skipped question counts as not correct.', dis=True)
                  + '</div><div><div style="font-weight:600;font-size:var(--fs-2);margin-bottom:8px">Question types used in the quiz</div><div class="toggles">'
                  + chk('qg', 'Generic (32 questions)', True) + chk('qt', 'Two-wheeler (8 questions)', True) + '</div>'
                  + '<span class="help" style="margin-top:6px">The ten questions are drawn only from the types switched on. The bank holds 40 questions, English and Hindi.</span></div></div>', 'Applies to the quiz in the Assessment stage')
    avatar = card('Avatar window', '<div class="cols-2">' + fi('fq', 'Suggested questions shown first', '6', 'From 3 to 8. A phone shows the first 4; the others are under More questions.')
                  + fi('vs', 'Voice conversation length (seconds)', '300', 'Platform default 300 seconds (5 minutes).') + '</div>', 'How the assistant window opens for your customers')
    accepts = card('Questions the window accepts', '<div class="cols-2">' + fi('mt', 'Longest typed question (characters)', '300', 'Platform default 300. Longer text is cut off with a message.')
                   + fi('ms', 'Longest spoken question (seconds)', '30', 'Platform default 30.')
                   + fi('or', 'Outside questions in a row before examples are shown', '2', 'Platform default 2.')
                   + fi('rr', 'Rude messages in a session before the reset message', '3', 'Platform default 3.') + '</div>', 'Limits for typed and spoken questions')
    msgs = card('Messages', f'<div class="stack">{mrows}<span class="help">A message is read aloud, so keep it to one or two short sentences. Rude words are never repeated back. These messages are not the approved answers; they are never sent to the language model.</span></div>',
                'What the avatar says when it cannot answer. One wording per language; the avatar speaks it and shows it as text. Four of the standard messages are shown.')
    idle_c = card('Idle session', '<div class="cols-2">' + fi('id', 'Idle time before the notice (seconds)', idle, '', e.get('idle', ''), name='idle')
                  + fi('nt', '"Are you still there?" notice (seconds)', notice, '', e.get('notice', ''), name='notice') + '</div>'
                  + f'<span class="help" style="margin-top:10px">After {idle} seconds without a touch the notice shows for {notice} seconds, then the session ends and the kiosk returns to the start.</span>',
                  'Used mainly on the shared kiosk')
    lang = card('Languages', '<div class="toggles">' + chk('le', 'English', True) + chk('lh', 'Hindi', True) + '</div><span class="help" style="margin-top:8px">A language can be on only when all its lessons and questions are translated and approved.</span>', 'The customer switches between them at any time')
    order = card('Order and certificate', '<div class="cols-2">' + sel('uo', 'Unlock order of the three stages', [('seq', 'In sequence (Awareness, Education, Assessment)'), ('open', 'All stages open')], 'seq')
                 + chk('ce', 'Issue the "Safety Ready" certificate', True) + '</div>')
    foot = (f'<div class="page-actions" style="margin-bottom:24px"><button class="btn btn-primary" type="button" data-save{d}>Save settings</button>'
            '<a href="HF-TEN-33-branding.html">Branding settings are on their own page</a></div>')
    return head('Programme settings', 'How the programme runs for your customers.', acts) + top + assess + avatar + accepts + msgs + idle_c + lang + order + foot


main = crumbs('Programme settings') + views(
    main=view('m'),
    unsaved=view('u', pass_='8', msg_changed=True, dirty=True),
    err=view('e', pass_='11', idle='20', notice='45', errs={'pass': 'Enter a whole number from 1 to 10.', 'idle': 'Enter seconds from 30 to 600.', 'notice': 'The notice must be shorter than the idle time.'}),
    saved=view('s', pass_='8', msg_changed=True, saved=True))

js = r"""
[].forEach.call(document.querySelectorAll('[data-view]'), function (v) {
  var d = v.querySelectorAll('[data-save],[data-discard]');
  function mark() { [].forEach.call(d, function (b) { b.disabled = false; }); if (!v.querySelector('.alert.warning')) { var h = v.querySelector('.page-head'); if (h && !v.dataset.warned) { v.dataset.warned = 1; h.insertAdjacentHTML('afterend', '<div class="alert warning" style="margin-bottom:16px"><span data-icon="alert"></span><div><b>You have unsaved changes</b>Save the settings to use them for new sessions, or discard the changes.</div></div>'); A.icons(v); } } }
  v.addEventListener('input', mark);
  [].forEach.call(v.querySelectorAll('[data-save]'), function (b) { b.addEventListener('click', function () {
    var bad = false;
    var ps = v.querySelector('[name=pass]'), id = v.querySelector('[name=idle]'), nt = v.querySelector('[name=notice]');
    function se(el, m) { var f = el.closest('.field'); f.classList.toggle('invalid', !!m); f.querySelector('.err span').textContent = m || ''; if (m) bad = true; }
    var p = +ps.value, i = +id.value, n = +nt.value;
    se(ps, (!Number.isInteger(p) || p < 1 || p > 10) ? 'Enter a whole number from 1 to 10.' : '');
    se(id, (!Number.isInteger(i) || i < 30 || i > 600) ? 'Enter seconds from 30 to 600.' : '');
    se(nt, (!Number.isInteger(n) || n < 5 || n > 60) ? 'Enter seconds from 5 to 60.' : (n >= i ? 'The notice must be shorter than the idle time.' : ''));
    if (bad) { A.toast('danger', 'Some settings need a change', 'See the messages in red.'); return; }
    A.state('saved'); A.toast('success', 'Programme settings saved', 'New sessions use them.');
  }); });
  [].forEach.call(v.querySelectorAll('[data-discard]'), function (b) { b.addEventListener('click', function () { A.state('main'); A.toast('info', 'Changes discarded'); }); });
  [].forEach.call(v.querySelectorAll('[data-restore]'), function (b) { b.addEventListener('click', function () { A.toast('info', 'Standard wording restored'); }); });
});
window.onState = function (s, v) { };
"""
page('HF-TEN-34-programme-settings.html', 'Programme settings', 'programme', sid('34'), 'wf-34-programme-settings.html',
     states(('main', 'Main view'), ('unsaved-changes', 'Unsaved changes', 'unsaved'), ('a-field-in-error', 'A field in error', 'err'), ('saved', 'Saved')), main, '', js,
     desc='Pass mark, idle time, languages and unlock order.')
