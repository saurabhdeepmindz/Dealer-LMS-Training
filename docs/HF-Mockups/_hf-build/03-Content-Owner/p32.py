from cntkit import *

# WF-32 Unanswered and language-model answers review.
D = ['Singh Motors, Jaipur', 'Gupta Wheels, Lucknow', 'Patel Auto, Surat', 'Reddy Hero, Hyderabad']
U = [('u1', 'What is a safe following distance on a wet road?', 14, '17 Jan 2027', D[0]), ('u2', 'Is it fine to carry a child in front of me on the bike?', 9, '16 Jan 2027', D[1]),
     ('u3', 'How do I brake safely on a gravel road?', 6, '15 Jan 2027', D[2]), ('u4', 'What does the amber ABS light mean?', 5, '14 Jan 2027', D[3]),
     ('u5', 'Which cricket team will win today?', 3, '14 Jan 2027', D[2]), ('u6', 'Can I ride after taking cold medicine?', 2, '13 Jan 2027', D[0])]
LM = [('l1', 'How should I ride through water on the road?', 'Slow down, keep a steady throttle, avoid sudden braking and test the brakes gently after you come out of the water.', '18 Jan 2027', D[3], False),
      ('l2', 'Is it safe to ride with one hand to use the phone?', 'It is not safe. Stop at a safe place before you use the phone.', '18 Jan 2027', D[0], True),
      ('l3', 'How tight should the helmet strap be?', 'You should be able to fit two fingers under the strap. The helmet should not move when you shake your head.', '17 Jan 2027', D[1], False),
      ('l4', 'What tyre pressure should my bike have?', 'Keep the pressure printed on the sticker near the chain cover; check it when the tyres are cold.', '16 Jan 2027', D[2], False)]


def addbtn(r, a=''):
    return btn('Add as approved answer', 'btn-primary', '', f'data-add="{E(r[1])}" data-a="{E(a)}" data-w="{r[4] if len(r) == 5 else r[4]}" data-d="{r[3]}"')


def unrows(rs):
    out = ''
    for r in rs:
        out += (f'<tr><td>{r[1]}</td><td class="num">{r[2]}</td><td>{r[3]}</td><td>{r[4]}</td><td>{status("To review")}</td><td class="act">{addbtn((r[0], r[1], r[2], r[3], r[4]))}'
                f'{toast_btn("Not relevant", "info", "Marked as not relevant", "It is not counted again.")}</td></tr>')
    return out


def lmrows(rs):
    out = ''
    for r in rs:
        fl = r[5]
        act = f'{btn("Add as approved answer", "btn-primary", "", "data-add=" + chr(34) + E(r[1]) + chr(34) + " data-a=" + chr(34) + E(r[2]) + chr(34) + " data-w=" + chr(34) + r[4] + chr(34) + " data-d=" + chr(34) + r[3] + chr(34))}'
        act += toast_btn('Remove flag' if fl else 'Flag for safety review', 'warning' if not fl else 'info', 'Flag removed' if fl else 'Flagged', '' if fl else 'It stays in this list for the content owner; no email is sent in this release (C-D7).')
        out += f'<tr{" class=cnt-flag" if fl else ""}><td>{r[1]}</td><td>{r[2]}</td><td>{r[3]}</td><td>{r[4]}</td><td>{status("Flagged") if fl else status("To review")}</td><td class="act">{act}</td></tr>'
    return out


def tbl(h, body):
    th = ''.join(f'<th{" class=num" if x.startswith("num:") else " class=act" if x.startswith("act:") else ""}>{x.split(":", 1)[1] if ":" in x else x}</th>' for x in h)
    return f'<div class="table-wrap"><table class="tbl"><thead><tr>{th}</tr></thead><tbody>{body}</tbody></table></div>'


def tabs(p, nu, nl, first='un'):
    return (f'<div class="tabs" role="tablist" data-p="{p}"><button type="button" role="tab" aria-selected="{"true" if first == "un" else "false"}" data-tab="un">Unanswered <span class="count">{nu}</span></button>'
            f'<button type="button" role="tab" aria-selected="{"true" if first != "un" else "false"}" data-tab="lm">Language-model answers <span class="count">{nl}</span></button></div>')


_n = [0]


def uid(p):
    _n[0] += 1
    return f'{p}{_n[0]}'


def bar(dealer='All dealers', period='Last 30 days'):
    return toolbar(fsel(uid('d'), ['All dealers'] + D, dealer, 'Dealer'), fsel(uid('p'), ['Today', 'Last 7 days', 'Last 30 days'], period, 'Period'))


UH = ['Question', 'num:Times asked', 'Last asked', 'Dealer', 'Status', 'act:Action']
LH = ['Question', 'Answer given', 'Date', 'Dealer', 'Status', 'act:Action']
NOTE_UN = alert('info', 'The assistant could not find these in the approved answers', 'Add the ones customers keep asking. An added answer stays a draft until the content owner approves it (C-D6).')
NOTE_LM = alert('warning', 'Customers see these answers with the label Agent response', 'The model answers only road-safety and vehicle questions, grounded in approved content. The tenant administrator turns the fallback on or off in Assistant settings. Flagged answers appear in this list; no email is sent in the first release (C-D7).')


def screen(nu_rows, lm_rows_, nu, nl, bar_html, un_empty, lm_empty):
    unp = NOTE_UN + (tbl(UH, nu_rows) if nu_rows else empty('checkC', 'Nothing waiting', un_empty))
    lmp = NOTE_LM + (tbl(LH, lm_rows_) if lm_rows_ else empty('checkC', 'Nothing waiting', lm_empty))
    return card('', tabs('x', nu, nl) + bar_html + f'<div data-pane="un" style="padding:16px 20px;display:grid;gap:16px">{unp}</div><div data-pane="lm" style="padding:16px 20px;display:grid;gap:16px" hidden>{lmp}</div>', pad=False)


DR = drawer('addD', 'Add as approved answer',
            '<div style="display:grid;gap:16px"><div class="note-box"><b id="addQ">What is a safe following distance on a wet road?</b>Saved as a draft. The content owner approves it before customers can see it (C-D6).</div>'
            + fld('addEn', 'Answer in English', 'Keep at least four seconds behind the vehicle ahead on a wet road, and brake early and gently.', True, 'At least 10 characters.')
            + fld('addHi', 'Answer in Hindi (optional now, needed before it goes live)', '', False, 'Without the Hindi answer, Hindi customers will not get this answer.')
            + '<div id="addHiWarn" class="alert warning">' + ic('alert') + '<div><b>Hindi answer missing</b>You can save the draft now. It cannot go live without the Hindi answer.</div></div>'
            + '<dl class="dl"><dt>Last asked</dt><dd id="addD1">17 Jan 2027</dd><dt>Dealer</dt><dd id="addW1">Singh Motors, Jaipur</dd></dl></div>',
            '<button class="btn btn-neutral" type="button" data-close="addD">Cancel</button><button class="btn btn-primary" type="button" id="addGo">Save draft answer</button>')
main = crumbs('Content', 'Unanswered and model answers') + head('Unanswered and language-model answers', 'Questions the assistant could not answer, and answers the language model gave.') + views(**{
    'main': screen(unrows(U), lmrows(LM), 6, 4, bar(), '', ''),
    'nothing-waiting': screen('', '', 0, 0, bar(), 'Every question was answered.', 'No language-model answers in this period.'),
    'hindi-answer-missing': screen(unrows(U), lmrows(LM), 6, 4, bar(), '', ''),
    'filter-returns-nothing': screen('', '', 0, 0, bar('Reddy Hero, Hyderabad', 'Today'), 'No unanswered questions for this dealer and period. Change the dealer or the period.', 'No language-model answers for this dealer and period. Change the dealer or the period.')})
js = COMMON_JS + r"""
document.addEventListener('click', function (e) {
  var t = e.target.closest('[data-tab]'); if (t) { var c = t.closest('.card'); [].forEach.call(c.querySelectorAll('[data-tab]'), function (b) { b.setAttribute('aria-selected', b === t ? 'true' : 'false'); });
    [].forEach.call(c.querySelectorAll('[data-pane]'), function (p) { p.hidden = p.dataset.pane !== t.dataset.tab; }); return; }
  var a = e.target.closest('[data-add]'); if (a) { $('addQ').textContent = a.dataset.add; $('addEn').value = a.dataset.a || ''; $('addHi').value = ''; $('addD1').textContent = a.dataset.d; $('addW1').textContent = a.dataset.w; A.open('addD'); }
});
$('addGo').onclick = function () { if (!A.validate($('addD'))) return; if ($('addEn').value.trim().length < 10) { A.toast('danger', 'Write the answer, at least 10 characters'); return; } A.close('addD'); A.toast('success', 'Saved as a draft answer', 'It goes live after you approve it.'); };
window.onState = function (s) { };
"""
page('HF-CNT-32-unanswered-and-language-model-answers-re.html', 'Unanswered and language-model answers review', 'review', sid('32'), 'wf-32-unanswered-and-language-model-answers-review.html',
     states(('main', 'Main view'), ('nothing-waiting', 'Nothing waiting'), ('hindi-answer-missing', 'Hindi answer missing', 'hindi-answer-missing', 'addD'), ('filter-returns-nothing', 'Filter returns nothing')), main, DR, js,
     desc='Questions the assistant could not answer, and answers the language model gave.')
