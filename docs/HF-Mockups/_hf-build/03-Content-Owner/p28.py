from cntkit import *

# WF-28 Lesson editor (text, image, English and Hindi).
LIST = 'HF-CNT-27-stages-and-lessons-list.html'
EN_TXT = 'Fasten the chin strap on every ride, even a short one to the market. A loose helmet can come off in a fall.'
HI_TXT = 'हर सवारी पर हेलमेट का पट्टा बाँधें, बाज़ार तक की छोटी दूरी पर भी। ढीला हेलमेट गिरने पर निकल सकता है।'
SPL = 'Press both brakes together and keep your eyes on the road ahead. Check the brake lever travel on your Splendor+ every month.'


def form(p, code, titleEn, textEn, titleHi, textHi, stage, status, pic, hi_err=''):
    he = hi_err
    en = card('English', '<div style="display:grid;gap:16px">' +
              inp(p + 'te', 'Title (English)', titleEn, True, f'Up to 60 characters. Shown when the customer chooses English.') +
              txt(p + 'xe', 'Lesson text (English)', textEn, True, 'At least 20 characters.') + '</div>', sub='Required')
    hi = card('हिंदी (Hindi)', '<div style="display:grid;gap:16px">' +
              inp(p + 'th', 'Title (Hindi)', titleHi, False, 'Shown when the customer chooses हिंदी.', he and 'Add the Hindi title before publishing.') +
              txt(p + 'xh', 'Lesson text (Hindi)', textHi, False, 'The Hindi text can be added later, but a lesson cannot be published without it (C-D4).', he) + '</div>',
              sub='Needed before the lesson is published')
    picb = card('Picture', f'<div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap"><div class="cnt-pic">{ic("file")}<span>{pic or "No picture"}</span></div>'
                f'<div style="display:grid;gap:6px;justify-items:start">{toast_btn("Replace picture" if pic else "Choose picture", "info", "Picture", "In the real screen a file is chosen here.", icon="upload")}'
                f'<span class="help">JPG or PNG, up to 2 MB.</span></div></div>')
    stat = card('Stage and status', '<div class="form-grid">' + sel(p + 'sg', 'Stage', ['Awareness', 'Education', 'Assessment'], stage) + sel(p + 'st', 'Status', ['Draft', 'In review', 'Published'], status) +
                '</div><p class="help" style="margin-top:12px">Customers see only lessons that are Published, and can skip any lesson. One person reviews and publishes (C-D2); the tenant administrator has the same rights (C-D1).</p>')
    return f'<form id="{p}f" onsubmit="return false" novalidate><div class="g2" style="align-items:start">{en}{hi}</div>{picb}{stat}</form>'


def actions(p):
    return (lnk('Preview as the customer', LESSON_PREVIEW, 'btn-neutral', 'eye', sm=False, attrs='target="_blank" rel="noopener"') +
            btn('Back to lessons', 'btn-neutral', 'chevL', 'data-back=1', False) +
            btn('Save lesson', 'btn-primary', 'check', f'data-save={p}', False))


def view(p, title, sub, body, alerts=''):
    return head(title, sub, actions(p)) + alerts + body


main = crumbs(('Stages and lessons', LIST), 'Lesson editor') + views(**{
    'main': view('a', 'Edit lesson L-01', 'Lesson L-01 in the Awareness stage. English and Hindi are written here.',
                 form('a', 'L-01', 'Wear a helmet, every ride', EN_TXT, 'हर सवारी पर हेलमेट पहनें', HI_TXT, 'Awareness', 'Published', 'helmet-strap.jpg')),
    'new-lesson-empty-form': view('b', 'New lesson', 'A new lesson starts as a Draft.',
                 form('b', '', '', '', '', '', 'Awareness', 'Draft', ''),
                 alert('info', 'Both languages are written here', 'The Hindi text can be added later, but a lesson cannot be published without it (C-D4).')),
    'hindi-missing-on-a-published-lesson': view('c', 'Edit lesson L-04', 'Lesson L-04 in the Education stage.',
                 form('c', 'L-04', 'Know your Splendor+', SPL, '', '', 'Education', 'Published', 'splendor-brake.jpg', 'Add the Hindi text. A lesson cannot be published without it.'),
                 alert('warning', 'This lesson is Published but the Hindi text is missing', 'A lesson cannot be published without Hindi (C-D4). Add the Hindi title and text, or set the status to Draft so customers stop seeing it.')),
    'unsaved-changes-warning': view('d', 'Edit lesson L-01', 'Lesson L-01 in the Awareness stage. English and Hindi are written here.',
                 form('d', 'L-01', 'Wear a helmet, every ride today', EN_TXT, 'हर सवारी पर हेलमेट पहनें', HI_TXT, 'Awareness', 'Published', 'helmet-strap.jpg'))})
modals = modal('leaveM', 'Leave without saving?', '<p style="margin:0">Your changes to this lesson will be lost.</p>',
               '<button class="btn btn-neutral" type="button" data-close="leaveM">Keep editing</button><a class="btn btn-danger" href="' + LIST + '">Leave</a>')
js = COMMON_JS + r"""
function dirty() { return A.current === 'unsaved-changes-warning'; }
document.addEventListener('click', function (e) {
  if (e.target.closest('[data-back]')) { if (dirty()) A.open('leaveM'); else location.href = '""" + LIST + r"""'; }
  var s = e.target.closest('[data-save]'); if (!s) return;
  var p = s.dataset.save, f = $(p + 'f'), pub = $(p + 'st').value === 'Published';
  var hi = $(p + 'th').value.trim() && $(p + 'xh').value.trim();
  if (!A.validate(f)) return;
  if ($(p + 'te').value.length > 60) { A.toast('danger', 'Keep the title to 60 characters or fewer'); return; }
  if ($(p + 'xe').value.trim().length < 20) { A.toast('danger', 'The English text needs at least 20 characters'); return; }
  if (pub && !hi) { [$(p + 'th'), $(p + 'xh')].forEach(function (x) { x.closest('.field').classList.add('invalid'); x.closest('.field').querySelector('.err span').textContent = 'Add the Hindi text before publishing (C-D4).'; }); A.toast('danger', 'Add the Hindi title and text before publishing'); return; }
  A.toast('success', 'Lesson saved', 'Saved as ' + $(p + 'st').value.toLowerCase() + '.');
});
window.onState = function (s) { if (s === 'unsaved-changes-warning') A.open('leaveM'); };
"""
page('HF-CNT-28-lesson-editor-text-image-english-and-hin.html', 'Lesson editor (text, image, English and Hindi)', 'lessons', sid('28'), 'wf-28-lesson-editor-text-image-english-and-hindi.html',
     states(('main', 'Main view'), ('new-lesson-empty-form', 'New lesson (empty form)'), ('hindi-missing-on-a-published-lesson', 'Hindi missing on a Published lesson'),
            ('unsaved-changes-warning', 'Unsaved changes warning', 'unsaved-changes-warning', 'leaveM')), main, modals, js,
     desc='Edit one lesson in two languages.')
