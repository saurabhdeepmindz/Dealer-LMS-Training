from cntkit import *

# WF-30 Question editor.
BANK = 'HF-CNT-29-quiz-question-bank.html'
L = 'ABCD'
Q_EN = 'How tight should the helmet strap be?'
Q_HI = 'हेलमेट का पट्टा कितना कसा होना चाहिए?'
O_EN = ['Loose enough to slide off the chin', 'Tight enough to hurt', 'Two fingers fit under the strap', 'No strap is needed for short rides']
O_HI = ['इतना ढीला कि ठुड्डी से फिसल जाए', 'इतना कसा कि दर्द हो', 'पट्टे के नीचे दो उँगलियाँ आएँ', 'छोटी दूरी के लिए पट्टा ज़रूरी नहीं']
TOP = ['Helmets', 'Tyres and brakes', 'Family and children', 'Weather and night', 'Rules and papers', 'Your bike']


def qform(p, qen, qhi, oen, ohi, correct, topic, status, reason='', pic='', dup=(), e_corr=False, e_empty=False):
    qcard = card('Question', '<div class="g2" style="gap:16px;align-items:start">' + txt(p + 'qe', 'Question (English)', qen, True) +
                 txt(p + 'qh', 'Question (Hindi)', qhi, False, 'Needed with all four Hindi options before the question is published.') + '</div>'
                 '<div class="form-grid" style="margin-top:16px">' + sel(p + 'tp', 'Topic (suggested by Deepmindz, not from Hero)', TOP, topic) + sel(p + 'st', 'Status', ['Draft', 'In review', 'Published'], status) + '</div>'
                 '<p class="help" style="margin-top:8px">Only Published questions are used in the customer quiz. One person reviews and publishes (C-D2).</p>')
    opts = ''
    for i in range(4):
        bad = ' bad' if i in dup else ''
        e = 'Two options are the same. Make each option different.' if i in dup else ('Enter option ' + L[i] + '.' if e_empty and not oen[i] else '')
        opts += (f'<div class="cnt-opt{bad}"><label class="pick"><input type="radio" name="{p}r" value="{i}" aria-label="Option {L[i]} is correct"{" checked" if correct == i else ""}>{L[i]}</label>'
                 f'{inp(p + "oe" + str(i), "Option " + L[i] + " (English)", oen[i], True, "", e)}'
                 f'<div class="hi">{inp(p + "oh" + str(i), "Option " + L[i] + " (Hindi)", ohi[i])}</div></div>')
    status_line = (badge('Correct answer: option ' + L[correct], 'b-success') if correct >= 0 else badge('No correct answer chosen', 'b-danger'))
    err = f'<div class="alert danger" style="margin-top:12px">{ic("alertC")}<div><b>Mark exactly one option as the correct answer.</b>Choose the round button beside the right option.</div></div>' if e_corr else ''
    ocard = card('Answer options', opts + f'<div style="margin-top:12px;display:flex;gap:8px;align-items:center;flex-wrap:wrap" id="{p}sum">{status_line}</div>{err}'
                 f'<div style="margin-top:16px">{txt(p + "rs", "Reason shown after the answer (optional)", reason, False, "Used only if the tenant switches on show the right answer after each question.")}</div>',
                 sub='Four options and exactly one correct answer (C-D5). Choose the round button beside the correct option.')
    picb = card('Picture (optional)', f'<div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap"><div class="cnt-pic">{ic("file")}<span>{pic or "No picture"}</span></div>'
                f'<div style="display:grid;gap:6px;justify-items:start">{toast_btn("Replace picture" if pic else "Add picture", "info", "Picture", "In the real screen a file is chosen here.", icon="upload")}'
                f'<span class="help">Shown above the options in the customer quiz. Use a picture at least 400 pixels wide.</span></div></div>')
    return f'<form id="{p}f" onsubmit="return false" novalidate>{qcard}{ocard}{picb}</form>'


def view(p, title, sub, body, alerts=''):
    acts = (lnk('Preview as the customer', QUIZ_PREVIEW, 'btn-neutral', 'eye', sm=False, attrs='target="_blank" rel="noopener"') + lnk('Back to questions', BANK, 'btn-neutral', 'chevL', sm=False) +
            btn('Save question', 'btn-primary', 'check', f'data-save={p}', False))
    return head(title, sub, acts) + alerts + body


E4 = ['', '', '', '']
dupo = O_EN[:3] + [O_EN[1]]
main = crumbs(('Quiz question bank', BANK), 'Question editor') + views(**{
    'main': view('a', 'Edit question 12', 'Hero question bank. Each question has four options and one correct answer.',
                 qform('a', Q_EN, Q_HI, O_EN, O_HI, 2, 'Helmets', 'Published', 'Two fingers under the strap keep the helmet firm without hurting.', 'helmet-strap.png')),
    'new-question-empty-form': view('b', 'New question', 'A new question starts as a Draft.', qform('b', '', '', E4, E4, -1, 'Helmets', 'Draft'),
                 alert('info', 'Write the question in English; add Hindi before publishing', 'A question needs four different options and one correct answer.')),
    'no-correct-answer-chosen': view('c', 'Edit question 12', 'Hero question bank.', qform('c', Q_EN, Q_HI, O_EN, O_HI, -1, 'Helmets', 'Draft', e_corr=True),
                 alert('danger', 'The question cannot be saved yet', 'No correct answer is chosen. Mark exactly one option as the correct answer.')),
    'duplicate-options': view('d', 'Edit question 12', 'Hero question bank.', qform('d', Q_EN, Q_HI, dupo, O_HI, 2, 'Helmets', 'Draft', dup=(1, 3)),
                 alert('danger', 'The question cannot be saved yet', 'Option B and option D are the same. Make each option different.'))})
js = COMMON_JS + r"""
document.addEventListener('click', function (e) {
  var s = e.target.closest('[data-save]'); if (!s) return;
  var p = s.dataset.save, f = $(p + 'f');
  if (!A.validate(f)) return;
  var o = [0, 1, 2, 3].map(function (i) { return $(p + 'oe' + i).value.trim().toLowerCase(); });
  if (o.some(function (x, i) { return o.indexOf(x) !== i; })) { A.toast('danger', 'Two options are the same', 'Make each option different.'); return; }
  if (!f.querySelector('input[type=radio]:checked')) { A.toast('danger', 'Mark exactly one option as the correct answer'); return; }
  if ($(p + 'st').value === 'Published') {
    var h = $(p + 'qh').value.trim() && [0, 1, 2, 3].every(function (i) { return $(p + 'oh' + i).value.trim(); });
    if (!h) { A.toast('danger', 'Add the Hindi question and all four Hindi options before publishing'); return; }
  }
  A.toast('success', 'Question saved', 'Saved as ' + $(p + 'st').value.toLowerCase() + '.');
});
document.addEventListener('change', function (e) {
  if (e.target.type !== 'radio') return;
  var p = e.target.name.slice(0, -1), L = 'ABCD', el = $(p + 'sum'); if (el) el.innerHTML = '<span class="badge b-success">Correct answer: option ' + L[+e.target.value] + '</span>';
});
window.onState = function (s) { };
"""
page('HF-CNT-30-question-editor.html', 'Question editor', 'questions', sid('30'), 'wf-30-question-editor.html',
     states(('main', 'Main view'), ('new-question-empty-form', 'New question (empty form)'), ('no-correct-answer-chosen', 'No correct answer chosen'), ('duplicate-options', 'Duplicate options')), main, '', js,
     desc='Edit a question, its options and the right answer.')
