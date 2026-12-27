from cntkit import *

# WF-40 Import a question bank.
BANK = 'HF-CNT-29-quiz-question-bank.html'


def steps(cur):
    names = ['Choose the file', 'Pictures (optional)', 'Check', 'Load']
    return '<ol class="stepnav">' + ''.join(f'<li class="{"done" if i < cur else "cur" if i == cur else ""}"><b>{i + 1}.</b> {n}</li>' for i, n in enumerate(names)) + '</ol>'


def step1(fname):
    return card('1. Choose the file', f'<p class="muted" style="margin-top:0">One row per question: number, the question, four options, the number of the correct option (1, 2, 3 or 4) and, if there is one, the name of the picture file (C-D5, C-D8). Hindi columns are optional now.</p>'
                f'<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">{toast_btn("Choose another file", "info", "Choose a file", "In the real screen a spreadsheet is chosen here.", icon="upload", sm=False)}'
                f'{toast_btn("Download the template", "info", "Template", "In the real screen the template downloads here.", icon="download", sm=False)}{badge(ic("check") + fname, "b-success")}</div>')


def report(rows):
    return '<div class="cnt-rep">' + ''.join(f'<div class="{t}">{badge({"ok": "Passed", "warn": "Warning", "bad": "Error"}[t], {"ok": "b-success", "warn": "b-warning", "bad": "b-danger"}[t])}<span>{a}<small>{b}</small></span></div>' for t, a, b in rows) + '</div>'


def check(found, errors, warns, rows):
    return card('3. What the check found', tiles(kpi('Questions found', found, 'In the spreadsheet', 'file'), kpi('Errors', errors, 'Must be fixed', 'alertC', 'err' if errors != '0' else 'ok'),
                                                  kpi('Warnings', warns, 'The file can still be loaded', 'alert', 'warn'), kpi('With a picture', '6', 'Named in the file', 'clip')) + report(rows))


def foot(ok, label='Load 40 questions as drafts', extra=''):
    dis = '' if ok else ' disabled'
    return card('4. Load', alert('info', 'Nothing is saved until you confirm', 'Loaded questions start as Draft. Nothing reaches customers until each question is reviewed and Published (C-D2). Question numbers from the file are kept.') +
                f'<div style="margin-top:16px;display:flex;gap:10px;flex-wrap:wrap">{extra}<button type="button" class="btn btn-primary" data-open="loadM"{dis}>{ic("check")}{label}</button>{lnk("Cancel", BANK, "btn-neutral", sm=False)}</div>')


PASS = ('ok', 'Every answer is 1, 2, 3 or 4, no option is empty, no number is used twice.', 'Checked row by row.')
HIN = ('warn', '6 questions have no Hindi text.', 'They are loaded as English only. A question cannot be published without Hindi (C-D4 applies the same rule to lessons).')
PICW = ('warn', 'The file names 6 pictures, but no picture file has been added.', 'Add them in step 2 as a zip file. For the MVP Deepmindz loads the pictures for you (C-D8).')

main = crumbs(('Quiz question bank', BANK), 'Import a question bank') + head('Import a question bank', 'Load questions from a spreadsheet. The file is checked before anything is saved.', lnk('Back to questions', BANK, 'btn-neutral', 'chevL', sm=False)) + views(**{
    'main': steps(2) + step1('hero-question-bank.xlsx') + check('40', '0', '2', [PASS, HIN, PICW]) + foot(True),
    'file-with-errors-answer-4-empty-option': steps(2) + step1('hero-question-bank-v2.xlsx') +
        alert('danger', '1 error: the file cannot be loaded yet', 'Fix the row in the spreadsheet and choose the file again. Nothing has been saved.') + '<div style="height:16px"></div>' +
        check('40', '1', '1', [('bad', 'Row 18, question 17: the correct answer is 4, but option 4 is empty.', 'Fill in option 4 or change the correct answer to 1, 2 or 3.'), HIN, ('ok', 'No number is used twice.', 'Checked row by row.')]) + foot(False),
    'same-question-twice': steps(2) + step1('hero-question-bank-v3.xlsx') +
        check('40', '0', '2', [PASS, ('warn', 'Questions 9 and 26 are the same question.', 'Same text and same options. Choose below what to do; nothing is loaded until you confirm.'), HIN]) +
        card('What to do with the repeat', '<label class="check"><input type="radio" name="rep" checked> Load question 9 and skip question 26 (suggested)</label><label class="check" style="margin-top:8px"><input type="radio" name="rep"> Load both questions</label>') +
        foot(True, 'Load 39 questions as drafts'),
    'pictures-in-a-separate-zip-file': steps(2) + step1('hero-question-bank.xlsx') +
        card('2. Pictures (optional)', '<p class="muted" style="margin-top:0">Add one zip file. Each picture name must match the picture file name given in the spreadsheet (C-D8). For the MVP Deepmindz loads the pictures.</p>'
             f'<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">{toast_btn("Choose a zip file", "info", "Choose a file", "In the real screen a zip file is chosen here.", icon="upload", sm=False)}{badge(ic("check") + "question-pictures.zip", "b-success")}</div>'
             '<div class="table-wrap" style="margin-top:12px"><table class="tbl"><thead><tr><th>Picture name in the file</th><th>Question</th><th>Found in the zip</th></tr></thead><tbody>'
             + ''.join(f'<tr><td class="mono">{a}</td><td>{b}</td><td>{badge("Found", "b-success")}</td></tr>' for a, b in [('q05-abs-light.png', '5'), ('q12-helmet-strap.png', '12'), ('q18-tyre-tread.png', '18'), ('q24-helmet-wear.png', '24'), ('q27-front-brake.png', '27'), ('q31-visor.png', '31')]) + '</tbody></table></div></div>') +
        check('40', '0', '1', [PASS, HIN, ('ok', 'All 6 pictures named in the file are in the zip.', 'Pictures are about 400 pixels wide or more.')]) + foot(True)})
modals = modal('loadM', 'Load the questions as drafts?', '<p style="margin:0">Nothing reaches customers until each question is reviewed and Published. Question numbers from the file are kept.</p>',
               '<button class="btn btn-neutral" type="button" data-close="loadM">Cancel</button><button class="btn btn-primary" type="button" id="loadGo">Load as drafts</button>')
js = COMMON_JS + r"""
$('loadGo').onclick = function () { A.close('loadM'); A.toast('success', 'Questions loaded as drafts', 'Open the question bank to review them.'); };
window.onState = function (s) { };
"""
page('HF-CNT-40-import-a-question-bank.html', 'Import a question bank', 'import', sid('40'), 'wf-40-import-a-question-bank.html',
     states(('main', 'Main view'), ('file-with-errors-answer-4-empty-option', 'File with errors (answer 4, empty option)'), ('same-question-twice', 'Same question twice'),
            ('pictures-in-a-separate-zip-file', 'Pictures in a separate zip file')), main, modals, js,
     desc='Load questions from a spreadsheet; the file is checked before anything is saved.')
