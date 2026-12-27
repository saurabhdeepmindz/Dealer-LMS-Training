# executed inside wf.py (batch b): customer screens WF-11..WF-19, assessment and certificate. CQ-20..CQ-29.
def _q(i, wf, area, question, assumption, oi=None):
    d = {'id': i, 'wf': wf, 'area': area, 'question': question, 'assumption': assumption}
    if oi: d['oi'] = oi
    return m.add_query(d)

_q('CQ-20', 'WF-11', 'Pass mark', 'What is the pass mark, and may each tenant set its own?', '70 percent, a tenant setting.')
_q('CQ-21', 'WF-12', 'Question set', 'How many questions are in one quiz, and are they fixed or drawn from a larger bank in random order?', '10 questions drawn at random from a bank of at least 30.')
_q('CQ-22', 'WF-13', 'Skipped questions', 'May a customer submit with skipped questions, and do they count as wrong?', 'Yes, after a warning. Skipped questions count as wrong.')
_q('CQ-23', 'WF-15', 'Retry rules', 'How many times may a customer retry, is there a waiting time, and are the questions the same?', 'No limit and no wait; each try draws new questions.')
_q('CQ-24', 'WF-16', 'Certificate content', 'What must the certificate show: wording, serial number format, signatory and validity?', 'Name, date, serial number SM-year-number, tenant name and QR. No signatory, no expiry.')
_q('CQ-25', 'WF-17', 'Certificate language and layout', 'In which language is the certificate (English, Hindi or both), and does it show the dealer name?', 'English and Hindi, in the language the customer uses; the dealer name is not shown.')
_q('CQ-26', 'WF-18', 'What is shared', 'What does the customer share: an image of the certificate, a link to the public check page, or both?', 'Both: the image and the link. WhatsApp delivery by the tenant is a later feature (FR-031).')
_q('CQ-27', 'WF-14', 'Answer review', 'After submitting, may the customer see which answers were right?', 'No. The result shows the score and the lessons to revisit, not the answer key.')

spec('WF-11', [
    {'n': 1, 'label': 'Number of questions', 'ref': 'FR-027', 'control': 'Fact card', 'description': 'Tells the customer how many questions there are before they start. Single choice with four options.'},
    {'n': 2, 'label': 'No timer, skip allowed', 'ref': 'FR-027', 'control': 'Fact cards', 'description': 'Decision: there is no timer, and a question can be skipped and answered later.'},
    {'n': 3, 'label': 'Pass mark', 'ref': 'FR-029', 'control': 'Fact card', 'tone': 'open', 'description': 'Shows the tenant\'s pass mark (sample 70 percent).', 'query': {'text': 'What is the pass mark, and may each tenant set its own?', 'ref': 'CQ-20'}},
    {'n': 4, 'label': 'Start the quiz', 'ref': 'FR-027', 'control': 'Primary button', 'description': 'Clears earlier answers and opens question 1. Becomes "Start again" when a quiz is in progress.'},
    {'n': 5, 'label': 'Continue where I stopped', 'ref': 'FR-027', 'control': 'Primary button, only if answers exist', 'description': 'Returns to the quiz with the answers kept.'}],
    [{'action': 'Start the quiz', 'to': 'WF-12'}, {'action': 'Continue where I stopped', 'to': 'WF-12'}, {'action': 'Back', 'to': 'WF-05'}, {'action': 'Menu', 'to': 'WF-20', 'note': 'Proposed screen'}],
    {'states': ['Quiz in progress', 'Quiz already passed'], 'detail': ['Hindi text', 'Real question bank'], 'most': 'What the customer sees when the quiz is already passed is not drawn; it should lead to the certificate.'},
    intro='Shown when the customer opens the Assessment stage. It sets the rules before the first question: how many, no timer, skip allowed and the pass mark.')

spec('WF-12', [
    {'n': 1, 'label': 'Progress', 'ref': 'FR-027', 'control': 'Heading and 10 markers', 'tone': 'open', 'description': 'Question number and one marker per question: dark when answered, light when open.', 'query': {'text': 'How many questions are in one quiz, and are they fixed or drawn from a bank?', 'ref': 'CQ-21'}},
    {'n': 2, 'label': 'Answer options', 'ref': 'FR-027', 'control': 'Single choice, 4 options', 'description': 'A tap selects. The selected answer is dark grey, not green or red, so the customer is not told whether it is right.'},
    {'n': 3, 'label': 'No timer', 'ref': 'FR-027', 'control': 'Note', 'description': 'Decision: no timer. The note reassures the customer.'},
    {'n': 4, 'label': 'Next', 'ref': 'FR-027', 'control': 'Primary button', 'description': 'Moves on; switched on once an answer is chosen. On the last question it reads "Review my answers".'},
    {'n': 5, 'label': 'Skip this question', 'ref': 'FR-027', 'control': 'Secondary button', 'description': 'Moves on without an answer. The question can be answered later from the review.'}],
    [{'action': 'Next (last question)', 'to': 'WF-13'}, {'action': 'Skip (last question)', 'to': 'WF-13'}, {'action': 'Back (first question)', 'to': 'WF-11'}, {'action': 'Back to my answers (opened from the review)', 'to': 'WF-13'}],
    {'states': ['Answer chosen', 'Question skipped', 'Opened from the review'], 'detail': ['Questions with a picture', 'Hindi text'], 'most': 'The hazard perception check (FR-028) is a later feature and is not drawn.'},
    intro='One question at a time. Answers are kept in the quiz store, so the result is worked out from them. The ten questions are sample content.')

spec('WF-13', [
    {'n': 1, 'label': 'Question list', 'ref': 'FR-027', 'control': 'List of 10 rows', 'description': 'Each row shows the question and either the chosen answer or "Skipped". A tap opens that question to answer or change it.'},
    {'n': 2, 'label': 'Skipped rule', 'ref': 'FR-029', 'control': 'Note', 'tone': 'open', 'description': 'Skipped questions count as wrong.', 'query': {'text': 'May a customer submit with skipped questions, and do they count as wrong?', 'ref': 'CQ-22'}},
    {'n': 3, 'label': 'Answer the skipped ones', 'ref': 'FR-027', 'control': 'Secondary button, only if some are skipped', 'description': 'Opens the first skipped question.'},
    {'n': 4, 'label': 'Submit my answers', 'ref': 'FR-029', 'control': 'Primary button', 'description': 'If questions are skipped, asks the customer to confirm. The score is worked out and the customer goes to the passed or not-passed result.'}],
    [{'action': 'A question row', 'to': 'WF-12'}, {'action': 'Answer the skipped ones', 'to': 'WF-12'}, {'action': 'Submit (score at or above the pass mark)', 'to': 'WF-14'}, {'action': 'Submit (score below the pass mark)', 'to': 'WF-15'}, {'action': 'Back', 'to': 'WF-12'}],
    {'states': ['All answered', 'Some skipped', 'Confirm dialog'], 'detail': ['Hindi text'], 'most': 'Saving progress if the customer leaves before submitting is not drawn.'},
    intro='The last look before the answers are sent. Answered and skipped questions are counted and listed.')

spec('WF-14', [
    {'n': 1, 'label': 'Score', 'ref': 'FR-029', 'control': 'Ring with percentage', 'description': 'The percentage worked out from the saved answers and the number correct out of 10.'},
    {'n': 2, 'label': 'Pass mark', 'ref': 'FR-029', 'control': 'Text', 'tone': 'open', 'description': 'The tenant\'s pass mark, sample 70 percent.', 'query': {'text': 'What is the pass mark, and may each tenant set its own?', 'ref': 'CQ-20'}},
    {'n': 3, 'label': 'Breakdown', 'ref': 'FR-029', 'control': 'List', 'description': 'Correct, wrong and skipped. Skipped counts as wrong.'},
    {'n': 4, 'label': 'Get my certificate', 'ref': 'FR-030', 'control': 'Primary button', 'description': 'Opens the Safety Ready certificate.'},
    {'n': 5, 'label': 'Right answers not shown', 'ref': 'FR-029', 'control': 'Note', 'tone': 'open', 'description': 'The result does not show the answer key.', 'query': {'text': 'After submitting, may the customer see which answers were right?', 'ref': 'CQ-27'}}],
    [{'action': 'Get my certificate', 'to': 'WF-16'}, {'action': 'Back to home', 'to': 'WF-05'}, {'action': 'Score below the pass mark', 'to': 'WF-15', 'note': 'Opens automatically'}],
    {'states': ['Opened without a quiz: sample result 80 percent'], 'detail': ['Hindi text'], 'most': 'A celebration animation is not drawn.'},
    intro='Shown after a pass. The score is computed from the answers saved in the quiz store; opened directly, it shows a sample result.')

spec('WF-15', [
    {'n': 1, 'label': 'Score', 'ref': 'FR-029', 'control': 'Ring with percentage', 'description': 'The percentage and the number correct. The wording is kind, not a failure message.'},
    {'n': 2, 'label': 'Lessons to look at again', 'ref': 'FR-029', 'control': 'List of lessons with counts', 'description': 'Topics of the wrong and skipped questions, each opening the lesson.'},
    {'n': 3, 'label': 'Try the quiz again', 'ref': 'FR-027', 'control': 'Primary button', 'tone': 'open', 'description': 'Clears the answers and opens question 1.', 'query': {'text': 'How many times may a customer retry, is there a waiting time, and are the questions the same?', 'ref': 'CQ-23'}},
    {'n': 4, 'label': 'Pass mark', 'ref': 'FR-029', 'control': 'Text', 'tone': 'open', 'description': 'Tells the customer the mark needed, sample 70 percent.', 'query': {'text': 'What is the pass mark, and may each tenant set its own?', 'ref': 'CQ-20'}}],
    [{'action': 'A lesson in the list', 'to': 'WF-06'}, {'action': 'A lesson in the list (Education)', 'to': 'WF-07'}, {'action': 'Try the quiz again', 'to': 'WF-12'}, {'action': 'Back to home', 'to': 'WF-05'}, {'action': 'Score at or above the pass mark', 'to': 'WF-14', 'note': 'Opens automatically'}],
    {'states': ['Opened without a quiz: sample result 50 percent', 'Retry limit reached'], 'detail': ['Hindi text'], 'most': 'A waiting time before a retry is not drawn until Hero answers.'},
    intro='Shown after a score below the pass mark. It points to the lessons to look at again and offers a retry.')

spec('WF-16', [
    {'n': 1, 'label': 'Certificate card', 'ref': 'FR-030', 'control': 'Card', 'description': 'The "Safety Ready" certificate with the tenant\'s logo and programme name.'},
    {'n': 2, 'label': 'Name and date', 'ref': 'FR-030', 'control': 'Text', 'description': 'The name given at registration and the date issued.'},
    {'n': 3, 'label': 'Serial number and QR code', 'ref': 'FR-030', 'control': 'Text and QR placeholder', 'tone': 'open', 'description': 'A unique serial number and a QR code that opens the public check page.', 'query': {'text': 'What must the certificate show: wording, serial number format, signatory and validity?', 'ref': 'CQ-24'}},
    {'n': 4, 'label': 'View full certificate', 'ref': 'FR-030', 'control': 'Primary button', 'description': 'Opens the large view with the PDF download.'},
    {'n': 5, 'label': 'Share', 'ref': 'FR-031', 'control': 'Secondary button', 'description': 'Opens the share sheet.'}],
    [{'action': 'View full certificate', 'to': 'WF-17'}, {'action': 'Share', 'to': 'WF-18'}, {'action': 'Back to home', 'to': 'WF-05'}, {'action': 'Quiz not passed', 'to': 'WF-19', 'note': 'Opens automatically'}],
    {'states': ['Hindi text', 'Long name'], 'detail': ['Real wording and layout'], 'most': 'The certificate design is a placeholder until Hero approves it.'},
    intro='The Safety Ready certificate on the phone, shown after a pass.')

spec('WF-17', [
    {'n': 1, 'label': 'Certificate', 'ref': 'FR-030', 'control': 'Large card', 'description': 'The full certificate.'},
    {'n': 2, 'label': 'Genuine-check note', 'ref': 'FR-030', 'control': 'Note', 'description': 'The serial number and QR code let anyone check the certificate.'},
    {'n': 3, 'label': 'Download PDF', 'ref': 'FR-030', 'control': 'Primary button', 'description': 'Prepares the PDF and saves it to the phone. Here it shows a sample message.'},
    {'n': 4, 'label': 'Share', 'ref': 'FR-031', 'control': 'Secondary button', 'description': 'Opens the share sheet.'},
    {'n': 5, 'label': 'PDF layout', 'ref': 'FR-030', 'control': 'Note', 'tone': 'open', 'description': 'The PDF is a landscape A4 page, in the customer\'s language.', 'query': {'text': 'In which language is the certificate, and does it show the dealer name?', 'ref': 'CQ-25'}}],
    [{'action': 'Download PDF', 'to': 'WF-17', 'note': 'Stays here; shows a message'}, {'action': 'Share', 'to': 'WF-18'}, {'action': 'Back', 'to': 'WF-16'}],
    {'states': ['Preparing the PDF', 'Download failed'], 'detail': ['Hindi text'], 'most': 'The failed-download message is not drawn; it belongs with the error states (WF-23).'},
    intro='The certificate at full size, with the download.')

spec('WF-18', [
    {'n': 1, 'label': 'Certificate preview', 'ref': 'FR-031', 'control': 'Card', 'description': 'What will be shared.'},
    {'n': 2, 'label': 'Share options', 'ref': 'FR-031', 'control': 'Grid of options', 'tone': 'open', 'description': 'The phone\'s own share sheet: messaging apps, email, save image, copy link. Drawn here only as a stand-in.', 'query': {'text': 'What does the customer share: an image, a link to the public check page, or both?', 'ref': 'CQ-26'}},
    {'n': 3, 'label': 'Public check link', 'ref': 'FR-030', 'control': 'Link', 'description': 'The shared link opens the public check page, where anyone can see the certificate is genuine.'},
    {'n': 4, 'label': 'Close', 'ref': 'FR-031', 'control': 'Secondary button', 'description': 'Returns to the certificate.'}],
    [{'action': 'Open the check page', 'to': 'WF-24', 'note': 'Proposed screen'}, {'action': 'Close or Back', 'to': 'WF-16'}],
    {'states': ['Sharing cancelled', 'No app to share with'], 'detail': ['Real share sheet is the phone\'s own'], 'most': 'Delivery by the tenant\'s WhatsApp channel is a later feature and is not drawn.'},
    intro='Sharing uses the phone\'s own share options and a QR code. The sheet in this mock-up only shows where the phone\'s sheet would appear.')

spec('WF-19', [
    {'n': 1, 'label': 'Locked state', 'ref': 'FR-030', 'control': 'Icon and heading', 'description': 'Says plainly that the certificate is not earned yet.'},
    {'n': 2, 'label': 'What is left', 'ref': 'FR-022', 'control': 'Step list', 'description': 'The three stages with their state, so the customer sees what remains.'},
    {'n': 3, 'label': 'Go to the quiz', 'ref': 'FR-027', 'control': 'Primary button', 'description': 'Opens the assessment introduction.'},
    {'n': 4, 'label': 'Sample progress', 'ref': 'FR-022', 'control': 'Note', 'description': 'The steps here are sample values; in the product they follow the customer\'s progress.'}],
    [{'action': 'Go to the quiz', 'to': 'WF-11'}, {'action': 'Back to home', 'to': 'WF-05'}],
    {'states': ['Quiz not taken', 'Quiz not passed'], 'detail': ['Hindi text'], 'most': 'The link to a specific unfinished lesson is not drawn.'},
    intro='Shown when the customer opens the certificate before passing the quiz.')
