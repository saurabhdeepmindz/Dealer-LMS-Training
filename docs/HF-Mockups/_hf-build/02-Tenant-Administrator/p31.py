from hfkit import *
from tenhelp import *

# WF-31 Assistant settings. T-D5 limit counts language-model answers per month; at the limit approved answers only.
# T-D6 content agency writes, Hero approves, about 50 answers to start. Limit figure 1,000 and 340 used: same as WF-38 (T-D12).

ANS = [
    ('A-01', 'Is it safe to ride without a helmet for a short distance?', 'No. Most accidents happen close to home. Wear your helmet on every ride.', 'नहीं। ज़्यादातर दुर्घटनाएँ घर के पास होती हैं। हर सवारी पर हेलमेट पहनें।', 'Published'),
    ('A-02', 'How do I check my tyre pressure?', 'Use a pressure gauge when the tyres are cold and compare with the value in your owner manual.', '', 'Published'),
    ('A-03', 'Why does my Splendor+ skid in the rain?', 'Wet roads reduce grip. Slow down, brake early and gently, and avoid painted lines.', 'गीली सड़क पर पकड़ कम होती है। धीमे चलें, जल्दी और हल्के से ब्रेक लगाएँ।', 'In review'),
]
TONE = {'Published': 'b-success', 'In review': 'b-warning', 'Draft': 'b-neutral'}


def answers_card(empty=False):
    add = '<button class="btn btn-outline sm" type="button" data-open="ansD">' + ic('plus', 'sm') + ' Add answer</button>'
    if empty:
        body = ('<div class="empty"><span class="ico" data-icon="file"></span><b>No approved answers yet</b>'
                '<span>The assistant answers from this list first. The content agency writes the answers and Hero approves them; about 50 are expected before launch (T-D6).</span>'
                '<button class="btn btn-primary" type="button" data-open="ansD">Add the first one</button></div>')
        return card('Approved answers', body, 'The assistant answers from this list first.', add, pad=False)
    rows = [[f'<span class="mono">{c}</span>', q, f'<span class="muted">{a[:74]}{"..." if len(a) > 74 else ""}</span>' + ('' if h else f'<small>{ic("alertC", "sm")} Hindi answer missing</small>'),
             badge(s, TONE[s]), f'<button class="btn btn-text sm" type="button" data-open="ansD">Edit</button><button class="btn btn-text sm" type="button" data-open="delM">Delete</button>']
            for c, q, a, h, s in ANS]
    return card('Approved answers', table(['ID', 'Customer question', 'Answer', 'Status', 'act:Actions'], rows), 'The assistant answers from this list first. 3 of about 50 expected (T-D6).', add, pad=False)


def llm_card(on, used, limit, reached=False):
    pct = round(used * 100 / limit)
    tone = 'bad' if pct >= 100 else ('warn' if pct >= 80 else '')
    al = ''
    if reached:
        al = alert('danger', 'Monthly limit reached', f'All {limit:,} language-model answers of January 2027 are used. Until 01 Feb 2027 the assistant answers from <strong>approved answers only</strong> (T-D5, T-D12).', 'ban')
    top = (f'<label class="check" style="font-weight:600"><input type="checkbox" class="llm-sw" {"checked" if on else ""}> '
           + ('On: used only when no approved answer is found' if on else 'Off: approved answers only') + '</label>')
    guard = note('Guardrails', 'The language model answers only road safety and vehicle questions. It uses your approved content as its source, labels every answer "Agent response", and politely declines other topics. Questions it cannot answer go to the unanswered list.')
    lim = (f'<div class="{"" if on else "dim"}" style="margin-top:16px;display:grid;gap:12px;max-width:460px">'
           + f'<div class="row-inline">{fi("lim-" + str(used), "Monthly usage limit (answers)", f"{limit}", "Applies to language-model answers only. Hero limit for the pilot: 1,000 (T-D12). Whole number 100 to 100,000.", dis=not on, name="lim")}'
           + f'<button class="btn btn-neutral" type="button" data-save="limit"{"" if on else " disabled"}>Save limit</button></div>'
           + f'<div><div style="display:flex;justify-content:space-between;font-size:var(--fs-2)"><span>Used this month</span><b>{used:,} of {limit:,}</b></div>{bar(pct, tone)}'
           + f'<span class="help" style="margin-top:4px">At the limit, the assistant answers from approved answers only (T-D5).</span></div></div>')
    return card('Language-model answers', al + (f'<div style="height:12px"></div>' if al else '') + top + f'<div style="margin-top:12px">{guard}</div>' + lim)


def identity(llm_on=True):
    prev = ('<div class="stack" style="align-content:start"><span class="muted" style="font-size:var(--fs-2)">What customers see</span>'
            '<div class="bub"><b>Mitra</b> <small>· AI assistant</small><div>Always wear your helmet, even for a short ride.</div></div>'
            + ('<div class="bub alt"><b>Mitra</b> <small>· Agent response</small><div>Sample content. Check tyre pressure when tyres are cold.</div></div>' if llm_on else '') + '</div>')
    form = ('<div class="stack">' + fi('nm', 'Assistant name', 'Mitra', type='text', hint='Up to 20 characters.')
            + '<div style="display:flex;gap:12px;align-items:center"><span class="avatar-pic" aria-hidden="true">M</span><div><button class="btn btn-neutral sm" type="button" data-toast="Picture upload is not part of this mock-up. The default character stays.">'
            + ic('upload', 'sm') + ' Change picture</button><div class="help" style="margin-top:6px">Square image, at least 256 px. Until you upload one, the default friendly character "Mitra" is shown.</div></div></div>'
            + fi('lb1', 'Label on approved answers', 'AI assistant', type='text') + fi('lb2', 'Label on language-model answers', 'Agent response', type='text', hint='The two labels must be different so customers can tell the answers apart.')
            + '<div><button class="btn btn-primary" type="button" data-save="details">Save details</button></div></div>')
    return card('Name, picture and labels', f'<div class="cols-2">{form}{prev}</div>')


WAIT = [('3', 'Let me think about that.'), ('8', 'Still working on it. Thank you for waiting.'), ('15', 'This is taking longer than usual. You can read the answer as text.'), ('30', 'Sorry, this is taking too long. Please try again.')]


def waiting():
    r = ''.join(f'<div class="row-inline"><div style="flex:0 0 140px">{fi("ws" + str(i), "After (seconds)" if i == 0 else "", s, name="ws")}</div><div style="flex:1 1 280px">{fi("wm" + str(i), "Message the avatar says" if i == 0 else "", t, type="text", name="wm")}</div></div>' for i, (s, t) in enumerate(WAIT))
    return card('Waiting messages', f'<div class="stack">{r}<div><button class="btn btn-primary" type="button" data-save="wait">Save waiting messages</button></div>'
                '<span class="help">What the avatar says when an answer is slow. Spoken and shown, in each language you offer. The times must go up from the first message to the last. Defaults: 3, 8, 15 and 30 seconds.</span></div>')


def view(llm=True, used=340, empty=False, reached=False):
    return (head('Assistant settings', 'How Mitra looks and answers for your customers.')
            + identity(llm) + answers_card(empty) + llm_card(llm, used, 1000, reached) + waiting())


main = crumbs('Assistant settings') + views(main=view(), switch_off=view(llm=False), limit_reached=view(used=1000, reached=True), no_answers=view(empty=True))

modals = (drawer('ansD', 'Add approved answer', '<form id="fAns" class="stack">'
                 + fld('aq', 'Customer question', 'Is it safe to ride without a helmet for a short distance?', kind='input')
                 + fld('aen', 'Answer (English)', 'No. Most accidents happen close to home. Wear your helmet on every ride.')
                 + '<div class="field"><label for="ahi">Answer (Hindi)</label><textarea class="textarea" id="ahi">नहीं। ज़्यादातर दुर्घटनाएँ घर के पास होती हैं। हर सवारी पर हेलमेट पहनें।</textarea><span class="help">' + ic('info', 'sm') + 'Needed before the answer can be Published.</span></div>'
                 + sel('ast', 'Status', ['Draft', 'In review', 'Published'], 'In review') + '</form>',
                 '<button class="btn btn-neutral" type="button" data-close="ansD">Cancel</button><button class="btn btn-primary" type="button" id="ansGo">Save answer</button>')
          + modal('delM', 'Delete A-03?', '<p style="margin:0">The assistant will stop using this answer.</p>',
                  '<button class="btn btn-neutral" type="button" data-close="delM">Cancel</button><button class="btn btn-danger" type="button" id="delGo">Delete</button>')
          + modal('onM', 'Turn on language-model answers?', '<p style="margin:0">When an approved answer is not found, the assistant may answer road safety and vehicle questions with a language model, using only your approved content. Answers are labelled "Agent response". Usage counts against your monthly limit.</p>',
                  '<button class="btn btn-neutral" type="button" data-close="onM">Cancel</button><button class="btn btn-primary" type="button" id="onGo">Turn on</button>')
          + modal('offM', 'Turn off language-model answers?', '<p style="margin:0">The assistant will answer only from approved answers. Other questions go to the unanswered list for your team to review.</p>',
                  '<button class="btn btn-neutral" type="button" data-close="offM">Cancel</button><button class="btn btn-danger" type="button" id="offGo">Turn off</button>'))

js = r"""
[].forEach.call(document.querySelectorAll('.llm-sw'), function (sw) {
  sw.addEventListener('change', function () { var on = sw.checked; sw.checked = !on; A.open(on ? 'onM' : 'offM'); });
});
$('onGo').onclick = function () { A.close('onM'); A.state('main'); A.toast('success', 'Language-model answers are on'); };
$('offGo').onclick = function () { A.close('offM'); A.state('switch-off'); A.toast('warning', 'Language-model answers are off'); };
$('ansGo').onclick = function () { if (!A.validate($('fAns'))) return; A.close('ansD'); A.toast('success', 'Approved answer saved'); };
$('delGo').onclick = function () { A.close('delM'); A.toast('success', 'A-03 deleted'); };
[].forEach.call(document.querySelectorAll('[data-toast]'), function (b) { b.addEventListener('click', function () { A.toast('info', b.dataset.toast); }); });
var MSG = {details: 'Assistant details saved', limit: 'Monthly limit saved', wait: 'Waiting messages saved'};
[].forEach.call(document.querySelectorAll('[data-save]'), function (b) { b.addEventListener('click', function () { A.toast('success', MSG[b.dataset.save]); }); });
window.onState = function (s, v) { };
"""
page('HF-TEN-31-assistant-settings.html', 'Assistant settings', 'assistant', sid('31'), 'wf-31-assistant-settings.html',
     states(('main', 'Main view'), ('switch-off', 'Switch off', 'switch_off'), ('limit-reached', 'Limit reached', 'limit_reached'),
            ('no-approved-answers-yet', 'No approved answers yet', 'no_answers'),
            ('add-answer', 'Add approved answer (dialog)', 'main', 'ansD')), main, modals, js,
     desc='Name, labels, standard answers and the language-model switch.')
