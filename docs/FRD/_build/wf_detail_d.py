# executed inside wf.py: annotations for WF-28, WF-29, WF-30, WF-31, WF-33 (admin content and tenant settings). CQ range 40-49.
m.add_query({'id': 'CQ-40', 'wf': 'WF-28', 'area': 'Hindi lesson text', 'question': 'Who writes the Hindi version of each lesson, and may a lesson be published with English only?',
             'assumption': 'The content agency supplies both languages. A lesson cannot be published without Hindi.'})
m.add_query({'id': 'CQ-41', 'wf': 'WF-30', 'area': 'Quiz question format', 'question': 'Do quiz questions need more than text with four options and one correct answer (for example pictures, or more than one correct option)?',
             'assumption': 'Text only, four options, exactly one correct answer.'})
m.add_query({'id': 'CQ-42', 'wf': 'WF-31', 'area': 'Usage limit', 'question': 'Should the monthly limit count language-model answers, or be set as a money amount? What should happen at the limit?',
             'assumption': 'A number of language-model answers per month. At the limit the assistant answers from approved answers only.'})
m.add_query({'id': 'CQ-43', 'wf': 'WF-31', 'area': 'Approved answers', 'question': 'Who writes and approves the standard answers before launch, and how many does Hero expect to start with?',
             'assumption': 'The content agency writes them, Hero approves them, starting with about 50 answers.'})
m.add_query({'id': 'CQ-44', 'wf': 'WF-33', 'area': 'Certificate wording', 'question': 'Who supplies the certificate wording, and may the tenant change it after launch?',
             'assumption': 'Hero supplies the wording. The tenant administrator can edit it here.'})

spec('WF-28', [
    {'n': 1, 'label': 'Title', 'ref': 'FR-045', 'control': 'Text field, required, 60 characters', 'description': 'The lesson title shown to customers. English is required.'},
    {'n': 2, 'label': 'Text in English and Hindi', 'ref': 'FR-045', 'control': 'Two text areas (tabs on a phone)', 'tone': 'open',
     'description': 'English and Hindi are edited side by side. Hindi may be empty while the lesson is a draft, but it is required to publish.', 'query': {'text': 'Who writes the Hindi text, and may a lesson go live in English only?', 'ref': 'CQ-40'}},
    {'n': 3, 'label': 'Picture', 'ref': 'FR-045', 'control': 'Upload placeholder', 'description': 'One picture per lesson. Choose, replace or remove. Real upload is not part of the mock-up.'},
    {'n': 4, 'label': 'Stage and status', 'ref': 'FR-048', 'control': 'Two dropdowns', 'description': 'Stage is Awareness, Education or Assessment. Status is Draft, In review or Published; customers see only Published lessons.'},
    {'n': 5, 'label': 'Save lesson', 'ref': 'FR-048', 'control': 'Primary button', 'description': 'Checks the title, the English text and, for Published, the Hindi text. Then returns to the lessons list with the row highlighted.'}],
    [{'action': 'Save lesson', 'to': 'WF-27'}, {'action': 'Back to lessons', 'to': 'WF-27', 'note': 'Asks first if there are unsaved changes'}],
    {'states': ['New lesson (empty form)', 'Hindi missing on a Published lesson', 'Unsaved changes warning'], 'detail': ['Rich text, bold and lists', 'Picture crop and alternative text'], 'most': 'Version history and who approved the lesson are not drawn.'},
    intro='Where an administrator writes or edits one lesson in two languages. Sample content only.')

spec('WF-29', [
    {'n': 1, 'label': 'Question counts', 'ref': 'FR-027', 'control': 'Tiles', 'description': 'Total, published, in review and questions still missing Hindi.'},
    {'n': 2, 'label': 'Publishing rule', 'ref': 'FR-048', 'control': 'Note', 'description': 'A question reaches customers only after review and publishing.'},
    {'n': 3, 'label': 'Search and filters', 'ref': 'FR-045', 'control': 'Search box, Status and Stage dropdowns', 'description': 'Narrow the list by words, status or stage. An empty result says so.'},
    {'n': 4, 'label': 'Add question', 'ref': 'FR-027', 'control': 'Primary button', 'description': 'Opens the question editor with an empty form. Each row opens the same editor; the row menu offers copy and archive.'}],
    [{'action': 'Add question', 'to': 'WF-30'}, {'action': 'Click a row or Edit', 'to': 'WF-30'}],
    {'states': ['No questions yet', 'No match for the filters', 'Archived questions'], 'detail': ['Bulk publish', 'Import from a spreadsheet'], 'most': 'Which stage a question belongs to when it is used in the final quiz is not drawn.'},
    intro='All quiz questions with their stage, languages and status. Sample content only.')

spec('WF-30', [
    {'n': 1, 'label': 'Question text', 'ref': 'FR-027', 'control': 'Two text areas', 'description': 'English is required. Hindi is required before the question is published.'},
    {'n': 2, 'label': 'Four options', 'ref': 'FR-027', 'control': 'Text fields in two languages', 'tone': 'open',
     'description': 'Four options, each in English and Hindi. None may be empty and no two may be the same.', 'query': {'text': 'Is text with four options and one right answer enough, or are pictures or several right answers needed?', 'ref': 'CQ-41'}},
    {'n': 3, 'label': 'Correct answer', 'ref': 'FR-029', 'control': 'Round button beside each option', 'description': 'Exactly one option is marked correct. Saving without one shows an error. The result is scored from this.'},
    {'n': 4, 'label': 'Status', 'ref': 'FR-048', 'control': 'Dropdown', 'description': 'Draft, In review or Published. Only Published questions appear in the customer quiz.'},
    {'n': 5, 'label': 'Save question', 'ref': 'FR-048', 'control': 'Primary button', 'description': 'Checks all of the above, then returns to the question bank with the row highlighted.'}],
    [{'action': 'Save question', 'to': 'WF-29'}, {'action': 'Back to questions', 'to': 'WF-29', 'note': 'Asks first if there are unsaved changes'}],
    {'states': ['New question (empty form)', 'No correct answer chosen', 'Duplicate options'], 'detail': ['Explanation shown after the answer', 'Preview as the customer sees it'], 'most': 'An explanation shown after a wrong answer is not drawn.'},
    intro='Edit one quiz question, its four options and the correct answer. Customers may skip a question and there is no timer. Sample content only.')

spec('WF-31', [
    {'n': 1, 'label': 'Assistant name and picture', 'ref': 'FR-005', 'control': 'Text field and picture placeholder', 'description': 'The name and picture customers see on every assistant message. A live preview is beside the form.'},
    {'n': 2, 'label': 'Labels', 'ref': 'FR-023', 'control': 'Two text fields', 'description': 'The label on approved answers ("AI assistant") and on language-model answers ("Agent response"). They must differ.'},
    {'n': 3, 'label': 'Approved answers', 'ref': 'FR-046', 'control': 'Table with a side panel to add and edit', 'tone': 'open',
     'description': 'The assistant answers from this list first. Each answer has English and Hindi text and a status.', 'query': {'text': 'Who writes and approves the standard answers before launch?', 'ref': 'CQ-43'}},
    {'n': 4, 'label': 'Language-model switch', 'ref': 'FR-026', 'control': 'Switch with a confirm dialog', 'description': 'On or off for the tenant. The guardrail note explains that the model answers only road safety and vehicle questions, from approved content, and labels each answer.'},
    {'n': 5, 'label': 'Monthly usage limit', 'ref': 'FR-006', 'control': 'Number field and usage bar', 'tone': 'open',
     'description': 'A whole number from 100 to 100,000, checked on save. Greyed out when the switch is off.', 'query': {'text': 'Is the limit a count of answers or a money amount, and what happens at the limit?', 'ref': 'CQ-42'}}],
    [],
    {'states': ['Switch off', 'Limit reached', 'No approved answers yet'], 'detail': ['Picture upload and crop', 'Import answers from a file'], 'most': 'Which topics count as road safety and vehicle topics is not drawn as a setting.'},
    intro='Tenant settings for the assistant: look, labels, standard answers and the language-model fallback. Sample content only.')

spec('WF-33', [
    {'n': 1, 'label': 'Tenant and programme name', 'ref': 'FR-004', 'control': 'Two text fields, required', 'description': 'Shown in the customer app header and on the certificate.'},
    {'n': 2, 'label': 'Logo', 'ref': 'FR-004', 'control': 'Upload placeholder', 'description': 'The tenant logo for the header. Choose, replace or remove; real upload is not part of the mock-up.'},
    {'n': 3, 'label': 'Primary colour with live preview', 'ref': 'FR-004', 'control': 'Colour picker, code field, preview card', 'description': 'The preview shows the app header, the main button and the certificate in the chosen colour. A colour that makes white text hard to read is refused.'},
    {'n': 4, 'label': 'Certificate wording', 'ref': 'FR-030', 'control': 'Title and text, with {name}, {programme} and {tenant}', 'tone': 'open',
     'description': 'The words on the "Safety Ready" certificate. The preview fills in a sample name.', 'query': {'text': 'Who supplies the certificate wording and may the tenant change it?', 'ref': 'CQ-44'}},
    {'n': 5, 'label': 'Language defaults', 'ref': 'FR-025', 'control': 'Dropdown and switch', 'description': 'Which language the app opens in, and whether customers may switch between English and Hindi.'}],
    [],
    {'states': ['Invalid colour code', 'Low contrast colour', 'No logo'], 'detail': ['Dark logo variant for dark headers', 'Font choice'], 'most': 'The Hindi version of the certificate wording is not drawn.'},
    intro='Where the tenant sets the look of the customer app. The preview updates as you type. Sample content only.')
