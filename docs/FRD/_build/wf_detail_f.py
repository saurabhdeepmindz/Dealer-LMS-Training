# v0.4 (26 Dec 2026): Hero's question bank. Executed inside wf.py after the other detail files.
S7 = '07'
def QI(qid, wf, area, question, assumption, oi=None):
    d = {'id': qid, 'wf': wf, 'area': area, 'question': question, 'assumption': assumption}
    if oi: d['oi'] = oi
    return m.add_query(d)
def items_of(i): return W(i)['spec']['items']
def item(i, n): return next(x for x in items_of(i) if x['n'] == n)

# ---- customer quiz screens
item('WF-11', 1).update(description='Tells the customer how many questions there are before they start. Three options, one right answer; some questions have a picture.')
sp = W('WF-11')['spec']; sp['missing']['detail'] = [d for d in sp['missing']['detail'] if d != 'Real question bank']
sp = W('WF-12')['spec']
item('WF-12', 2).update(control='Single choice, 3 options', description='A tap selects. The selected answer is dark grey, not green or red, so the customer is not told whether it is right. Hero\'s bank has three options per question.')
item('WF-12', 1).pop('query', None); item('WF-12', 1).pop('tone', None)
item('WF-12', 1)['description'] = 'Question number and one marker per question: dark when answered, light when open. The ten questions are drawn at random from Hero\'s bank of 431 (FR-027.1).'
sp['items'].append({'n': 6, 'label': 'Picture', 'ref': 'FR-027', 'control': 'Image above the options', 'tone': 'open',
    'description': '95 of the 431 questions carry a picture (road signs, markings, dashboard symbols). Hero\'s pictures are only about 100 pixels wide, so they may look soft on a phone or kiosk.',
    'query': {'text': 'Can Hero send the pictures in a larger size (at least 400 pixels wide)?', 'ref': 'CQ-60'}})
sp['missing']['detail'] = [d for d in sp['missing']['detail'] if d != 'Questions with a picture']
sp['intro'] = 'One question at a time. The ten questions are real questions from Hero\'s bank (three of them with a picture); answers are kept in the quiz store, so the result is worked out from them.'
QI('CQ-60', 'WF-12', 'Picture size', 'The sign pictures in the question bank are about 100 pixels wide. Can Hero send larger originals (at least 400 pixels wide), or should we redraw the signs?', 'We have assumed larger originals from Hero; until then the pictures are shown as they are.', oi='OI-014')
# CQ ids: Q() above assigns CQ-{n}; make the id the one used in the annotation
W('WF-13')['spec']['intro'] = 'The last look before the answers are sent. Answered and skipped questions are counted and listed, with the questions drawn from Hero\'s bank.'

# ---- admin screens
sp = W('WF-29')['spec']
sp['items'] = [
    {'n': 1, 'label': 'Question counts', 'ref': 'FR-027', 'control': 'Tiles', 'description': 'Total (431), with a picture (95), numbers missing from Hero\'s file (5) and questions still missing Hindi.'},
    {'n': 2, 'label': 'Publishing rule', 'ref': 'FR-048', 'control': 'Note', 'description': 'A question reaches customers only after review and publishing. Everything loaded from Hero\'s file is a draft first (FR-045.6).'},
    {'n': 3, 'label': 'Search and filters', 'ref': 'FR-045.9', 'control': 'Search box; Status, Topic and Picture dropdowns', 'description': 'Narrow the list by words, number, status, topic or picture. The filters combine. An empty result says so.'},
    {'n': 4, 'label': 'Add question', 'ref': 'FR-027', 'control': 'Primary button', 'description': 'Opens the question editor with an empty form. Each row opens the same editor; the row menu offers archive.'},
    {'n': 5, 'label': 'Import question bank', 'ref': 'FR-045.6', 'control': 'Secondary button', 'description': 'Opens the import screen, which checks a spreadsheet before loading it.'},
    {'n': 6, 'label': 'Show types', 'ref': 'FR-045.9', 'control': 'Switch buttons, several on at once', 'description': 'Generic, Two-wheeler, Car and light vehicle, Goods and heavy vehicle, Bus, taxi and autorickshaw, Tractor and towing, and Missing question. Switch some off to skip them; "In quiz" shows which types the quiz draws from (set in Programme settings).'},
    {'n': 7, 'label': 'Missing question and gaps', 'ref': 'FR-045.10', 'control': 'Rows and labels', 'description': 'The five numbers missing from Hero\'s file (278, 400, 423, 425, 433) are listed as "Missing question" and skipped by the filters. Question 343 carries "Picture missing".'}]
sp['flows'] = [{'action': 'Add question', 'to': 'WF-30'}, {'action': 'Click a row or Edit', 'to': 'WF-30'}, {'action': 'Import question bank', 'to': 'WF-40'}]
sp['missing'] = {'states': ['No questions yet', 'No match for the filters', 'Archived questions'], 'detail': ['Bulk publish', 'Hindi missing filter'], 'most': 'Which stage a question belongs to when it is used in the final quiz is not drawn.'}
sp['intro'] = 'Hero\'s bank of 431 questions, loaded as drafts: number, question, suggested vehicle type and topic (Deepmindz\'s suggestion, not Hero\'s), whether the quiz uses it, and status.'

sp = W('WF-30')['spec']
item('WF-30', 1).update(description='English is required. Hindi is required before the question is published (Hero\'s file has English only).')
sp['items'][1] = {'n': 2, 'label': 'Three options', 'ref': 'FR-027', 'control': 'Text fields in two languages', 'description': 'Three options, each in English and Hindi, as in Hero\'s bank. None may be empty and no two may be the same.'}
item('WF-30', 3).update(description='Exactly one option is marked correct (kept as 1, 2 or 3 as in Hero\'s file). Saving without one shows an error. The result is scored from this.')
sp['items'].append({'n': 6, 'label': 'Picture', 'ref': 'FR-027.6', 'control': 'Preview with Add, Replace and Remove', 'description': 'An optional picture shown above the options. A note reminds the content owner to use at least 400 pixels.'})
sp['items'].append({'n': 7, 'label': 'Gap note', 'ref': 'FR-045.10', 'control': 'Warning note', 'description': 'Shown for a number missing from Hero\'s file, or a question whose picture is missing. The answer key in Hero\'s file is followed as supplied; a note records where our reading differs.'})
sp['missing']['detail'] = ['Preview as the customer sees it']
sp['missing']['most'] = 'The reason shown after an answer is optional and only used when the tenant switches it on.'
sp['intro'] = 'Edit one quiz question from Hero\'s bank: text, optional picture, three options and the correct answer, with a suggested vehicle type and topic and an optional reason.'
m.answer_query('CQ-41', 'Pictures are needed (95 of the 431 questions have one). Each question has three options and one correct answer; no multiple right answers (Hero\'s question bank, 26 Dec 2026).', S7)
m.answer_query('CQ-21', 'Ten questions, drawn at random from the tenant\'s bank (Hero\'s bank has 431 questions, 26 Dec 2026).', S7)

# ---- the new import screen
W('WF-40')['spec'].update({
    'headline': 'Load questions from a spreadsheet; the file is checked before anything is saved.',
    'intro': 'Where the content owner loads a question bank. The check reports what is wrong or missing in plain words; loaded questions start as drafts. For the MVP Deepmindz loads Hero\'s file itself; this screen follows after 10 January.',
    'items': [
        {'n': 1, 'label': 'Choose the file', 'ref': 'FR-045.6', 'control': 'Button', 'description': 'A spreadsheet with one row per question: number, question, three options, the correct option (1, 2 or 3) and the picture file name.'},
        {'n': 2, 'label': 'Template', 'ref': 'FR-045.6', 'control': 'Button', 'description': 'Downloads the layout Deepmindz provides, so Hero or its agency can fill it in.'},
        {'n': 3, 'label': 'What the check found', 'ref': 'FR-045.6', 'control': 'Counts and a list', 'description': 'Errors stop the load; warnings do not. Shown for Hero\'s file: no errors; five numbers missing, question 343 without its picture, all pictures under 150 pixels wide.'},
        {'n': 4, 'label': 'Load as drafts', 'ref': 'FR-048', 'control': 'Primary button with a confirmation', 'description': 'Loads every question as a Draft with Hero\'s numbers kept. Nothing reaches customers until each question is reviewed and published.'}],
    'flows': [{'action': 'Load as drafts', 'to': 'WF-29'}, {'action': 'Back to questions', 'to': 'WF-29'}],
    'missing': {'states': ['File with errors (answer 4, empty option)', 'Same question twice', 'Pictures in a separate zip file'], 'detail': ['Choose how to treat questions that already exist'], 'most': 'How pictures are supplied together with the spreadsheet (a folder or a zip file) is not drawn.'}})
QI('CQ-62', 'WF-40', 'Picture supply', 'How will Hero send the pictures with the spreadsheet: in the file itself, in a folder or in a zip file named by question number?', 'We have assumed a zip file whose picture names are given in the spreadsheet, and for the MVP Deepmindz loads them.', oi='OI-014')


# ---- programme settings: question types
sp = W('WF-34')['spec']
sp['items'].append({'n': 6, 'label': 'Question types used in the quiz', 'ref': 'FR-027.9', 'control': 'Six switches with counts', 'description': 'The ten questions are drawn only from the types switched on. Suggested for Hero: Generic and Two-wheeler (361 questions). Saving is refused if the chosen types hold fewer than ten questions.'})
