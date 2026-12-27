# executed inside wf.py (batch a): WF-03, WF-06, WF-07, WF-08, WF-09, WF-10. Customer queries CQ-10 to CQ-19 (used: CQ-10 to CQ-16).
def _q(id_, wf, area, question, assumption, oi=None):
    d = {'id': id_, 'wf': wf, 'area': area, 'question': question, 'assumption': assumption}
    if oi: d['oi'] = oi
    return m.add_query(d)

# ---------------------------------------------------------------- WF-03
spec('WF-03', [
    {'n': 1, 'label': 'Short summary', 'ref': 'FR-015', 'control': 'Heading and three choices', 'description': 'What the programme keeps, in a few lines, in the customer\'s language.'},
    {'n': 2, 'label': 'Consent choices', 'ref': 'FR-015', 'control': 'Tick boxes', 'tone': 'open', 'description': 'Learning record (needed), messages and improving the lessons (optional). The choices are recorded before the code is sent.', 'query': {'text': 'Which consent choices are needed, and which are optional?', 'ref': 'CQ-10'}},
    {'n': 3, 'label': 'What is never kept', 'ref': 'FR-015', 'control': 'Note', 'description': 'Nothing about children, no Aadhaar number, no face or voice recordings.'},
    {'n': 4, 'label': 'Full text', 'ref': 'FR-015', 'control': 'Expandable text', 'description': 'The complete notice, scrollable. The wording is sample content until the tenant supplies it.'},
    {'n': 5, 'label': 'Changing the choices later', 'ref': 'FR-015', 'control': 'Note', 'description': 'A customer can withdraw a choice, and the matching use then stops. The place to do it (menu) is proposed.'},
    {'n': 6, 'label': 'Back to registration', 'ref': 'FR-011', 'control': 'Primary button', 'description': 'Saves the choices and returns to registration, where the customer ticks the agreement box.'}],
    [{'action': 'Back to registration or Back arrow', 'to': 'WF-02'}, {'action': 'Menu', 'to': 'WF-20', 'note': 'Proposed screen'}],
    {'states': ['Hindi text', 'Full text failed to load'], 'detail': ['Withdraw a choice later (screen not drawn)', 'Who holds the consent record (open in the FRD)'], 'most': 'Where a customer withdraws consent is not drawn.'},
    intro='What the customer agrees to, shown in short and in full. It opens from the registration form and returns to it.')
_q('CQ-10', 'WF-03', 'Consent choices', 'Which consent choices does Hero need: only the learning record, or also messages and use of answers to improve lessons? Are they separate tick boxes?', 'One required choice (learning record) and two optional ones (messages, improving the lessons), each its own tick box.')

# ---------------------------------------------------------------- WF-06
spec('WF-06', [
    {'n': 1, 'label': 'Stage name and back', 'ref': 'FR-022', 'control': 'Heading, back arrow', 'description': 'The stage the customer is in. Back goes to the previous tip, and from the first tip to the home screen.'},
    {'n': 2, 'label': 'Assistant guide card', 'ref': 'FR-023', 'control': 'Card with sound switch and expand', 'description': 'The assistant reads the tip aloud and subtitles are always on. Expand opens the guide and transcript.'},
    {'n': 3, 'label': 'Progress', 'ref': 'FR-016', 'control': 'Segmented bar and "Tip 1 of 5"', 'description': 'Red for the current tip, pink for seen tips, amber for skipped tips.'},
    {'n': 4, 'label': 'Picture', 'ref': 'FR-016', 'control': 'Image placeholder', 'description': 'A picture made by AI carries the label "AI-generated picture".'},
    {'n': 5, 'label': 'Heading and short text', 'ref': 'FR-016', 'control': 'Text', 'tone': 'open', 'description': 'One short tip at a time. The tips follow the tenant\'s own inspection guide and safety messages. If tips were skipped, the last step offers to go back to them.', 'query': {'text': 'How many tips and in which order does Hero want?', 'ref': 'CQ-11'}},
    {'n': 6, 'label': 'Continue and Skip', 'ref': 'FR-016', 'control': 'Buttons', 'description': 'Continue within the stage, Finish on the last tip. Skip is allowed; a skipped tip stays "not seen" until the customer goes back to it.'}],
    [{'action': 'Finish on the last tip (all seen)', 'to': 'WF-08'}, {'action': 'Expand the guide card', 'to': 'WF-09'}, {'action': 'Back from the first tip, or Not now', 'to': 'WF-05'}],
    {'states': ['Hindi text', 'Picture slow to load', 'Skipped tips offered again'], 'detail': ['Video tips (later feature)'], 'most': 'The real tips and pictures come from the tenant. Five sample tips are drawn here.'},
    intro='The first Awareness module: one safety tip at a time with a picture, the assistant, a progress bar and skip.')
_q('CQ-11', 'WF-06', 'Awareness tips', 'How many safety tips does Hero want in Awareness, in which order, and who supplies the pictures?', 'About 9 tips in the order of Hero\'s inspection guide (brakes, tyres, lamps and horn, mirrors, chain); Hero supplies the text and the pictures.')

# ---------------------------------------------------------------- WF-07
spec('WF-07', [
    {'n': 1, 'label': 'Stage and lesson name', 'ref': 'FR-022', 'control': 'Heading, back arrow', 'description': 'Education stage, lesson "Know your bike". Back goes to the previous tip.'},
    {'n': 2, 'label': 'Assistant guide card', 'ref': 'FR-023', 'control': 'Card with expand', 'description': 'The same guide card as in Awareness.'},
    {'n': 3, 'label': 'Customer\'s vehicle', 'ref': 'FR-018', 'control': 'Vehicle picker', 'tone': 'open', 'description': 'The model comes from the tenant\'s record or is chosen by the customer. Other models see general vehicle tips.', 'query': {'text': 'How do we know the customer\'s vehicle?', 'ref': 'CQ-12'}},
    {'n': 4, 'label': 'Picture with tappable points', 'ref': 'FR-018', 'control': 'Image with red points', 'description': 'Tapping a point shows a short note about that part of the vehicle.'},
    {'n': 5, 'label': 'Heading and short text', 'ref': 'FR-018', 'control': 'Text', 'description': 'One short tip at a time about the customer\'s own vehicle. Text and pictures only in the MVP.'},
    {'n': 6, 'label': 'Continue and Skip', 'ref': 'FR-022', 'control': 'Buttons', 'description': 'Same rule as Awareness: skip is allowed, skipped tips are offered again before the stage is finished.'}],
    [{'action': 'Finish on the last tip (all seen)', 'to': 'WF-08'}, {'action': 'Expand the guide card', 'to': 'WF-09'}, {'action': 'Back from the first tip', 'to': 'WF-08'}, {'action': 'Not now', 'to': 'WF-05'}],
    {'states': ['Model not covered (general tips)', 'Hindi text'], 'detail': ['The other Education modules: family story, hazard scenarios, reaction and stopping distance (FR-019 to FR-021) are not drawn here'], 'most': 'Only one Education lesson is drawn; the other modules in the stage are not.'},
    intro='The first Education lesson: tips about the customer\'s own vehicle, with points to tap on the picture.')
_q('CQ-12', 'WF-07', 'Customer\'s vehicle', 'Does Hero know which vehicle the customer rides, or must the customer choose the model? Which six models come first?', 'The customer chooses the model on this screen (not asked at registration); six models are covered first and others see general tips.')

# ---------------------------------------------------------------- WF-08
spec('WF-08', [
    {'n': 1, 'label': 'Stage complete heading', 'ref': 'FR-022', 'control': 'Heading and tick', 'description': 'A stage is complete only when every tip has been seen; skipped tips keep it open.'},
    {'n': 2, 'label': 'Assistant message', 'ref': 'FR-023', 'control': 'Assistant card', 'description': 'The assistant congratulates the customer by name and says what is next.'},
    {'n': 3, 'label': 'Summary', 'ref': 'FR-022', 'control': 'Text', 'description': 'How many tips were seen in the stage.'},
    {'n': 4, 'label': 'The three stages', 'ref': 'FR-022', 'control': 'List with state', 'tone': 'open', 'description': 'Done, open now or locked. The next stage opens; stages unlock in order unless the tenant turns that off.', 'query': {'text': 'Should the next stage open straight away, or should the customer return home first?', 'ref': 'CQ-13'}},
    {'n': 5, 'label': 'Next stage', 'ref': 'FR-022', 'control': 'Primary button', 'description': 'The home screen always offers the next step, and so does this screen. There are no points or badges in the MVP.'}],
    [{'action': 'Next: Education', 'to': 'WF-07'}, {'action': 'Next: Assessment', 'to': 'WF-11'}, {'action': 'Back to home', 'to': 'WF-05'}],
    {'states': ['Awareness complete', 'Education complete', 'Assessment complete (shown with the result instead)'], 'detail': ['Time taken per stage'], 'most': 'The "Mock-up view" switch at the bottom is only for reviewers to see both states.'},
    intro='Shown when the last tip of a stage is finished. It opens the next stage.')
_q('CQ-13', 'WF-08', 'Next stage', 'After a stage, should the next stage open straight away, or should the customer go back to the home screen first?', 'This screen offers both: "Next" opens the next stage and "Back to home" returns to the three stages.')

# ---------------------------------------------------------------- WF-09
spec('WF-09', [
    {'n': 1, 'label': 'Assistant card and title', 'ref': 'FR-023', 'control': 'Card', 'description': 'Name and picture of the assistant and the label "AI assistant" are tenant settings.'},
    {'n': 2, 'label': 'Read aloud and sound', 'ref': 'FR-024', 'control': 'Two toggle buttons', 'description': 'A text box, microphone, sound switch and close button make up the assistant panel. Here: read aloud and the sound switch.'},
    {'n': 3, 'label': 'Transcript', 'ref': 'FR-023', 'control': 'Lines, current one highlighted', 'tone': 'open', 'description': 'Subtitles are always on. The line being read is highlighted; tapping a line moves to it.', 'query': {'text': 'Is the transcript the lesson text, or a separate script for the assistant?', 'ref': 'CQ-14'}},
    {'n': 4, 'label': 'Your questions today', 'ref': 'FR-024', 'control': 'Conversation list', 'description': 'The conversation is cleared when the session ends.'},
    {'n': 5, 'label': 'Ask a question', 'ref': 'FR-024', 'control': 'Primary button', 'description': 'Opens the question screen; the customer may use voice or text.'},
    {'n': 6, 'label': 'Close', 'ref': 'FR-024', 'control': 'Secondary button', 'description': 'Returns to the lesson.'}],
    [{'action': 'Ask a question', 'to': 'WF-10'}, {'action': 'Close or Back arrow', 'to': 'WF-06'}],
    {'states': ['Speech not available (text only)', 'No questions asked yet', 'Hindi transcript'], 'detail': ['Speed of reading'], 'most': 'The sound is not played in the mock-up; the highlight moves to show the idea.'},
    intro='The assistant card opened out: the guide for the current tip, its transcript and the questions asked in this session.')
_q('CQ-14', 'WF-09', 'Transcript', 'Is the transcript the same as the lesson text, or does Hero supply a separate spoken script for each tip?', 'The transcript is the lesson text, read aloud and shown as subtitles; no separate script.')

# ---------------------------------------------------------------- WF-10
spec('WF-10', [
    {'n': 1, 'label': 'Question box with microphone', 'ref': 'FR-024', 'control': 'Text field, microphone, Send', 'description': 'Ask by voice or by text in English, Hindi or Hinglish. If speech is unavailable the customer can use text without losing progress. In the mock-up the microphone fills in a sample question.'},
    {'n': 2, 'label': 'Approved answer', 'ref': 'FR-024', 'control': 'Answer bubble, "Approved answer"', 'description': 'The assistant first looks for an approved answer and shows where it comes from.'},
    {'n': 3, 'label': 'Language-model answer', 'ref': 'FR-026', 'control': 'Answer bubble with the tenant\'s label', 'tone': 'open', 'description': 'When there is no approved answer and the tenant has switched the fallback on, a language model answers only from approved content. The answer carries the label "Agent response" (a tenant setting) and is flagged for review. The assistant itself stays labelled "AI assistant".', 'query': {'text': 'Does Hero accept the fallback and the label wording?', 'ref': 'CQ-15'}},
    {'n': 4, 'label': 'Could not answer', 'ref': 'FR-024', 'control': 'Answer bubble', 'description': 'When there is no approved answer and the fallback is off or has reached its limit, the assistant says it cannot help. The question is recorded as unanswered, with the dealer and date and no personal details.'},
    {'n': 5, 'label': 'Out-of-scope guardrail and price questions', 'ref': 'FR-026', 'control': 'Answer bubble', 'tone': 'open', 'description': 'Anything other than road safety and the vehicle is declined. Price and finance questions are referred to a salesperson, and safety is never tied to a sale.', 'query': {'text': 'What exact wording should the assistant use to decline and to refer to a salesperson?', 'ref': 'CQ-16'}},
    {'n': 6, 'label': 'Sound switch', 'ref': 'FR-024', 'control': 'Toggle', 'description': 'Turns the spoken answers on or off.'}],
    [{'action': 'Back arrow', 'to': 'WF-09'}, {'action': 'Menu', 'to': 'WF-20', 'note': 'Proposed screen'}],
    {'states': ['Fallback switched off by the tenant', 'Tenant usage limit reached', 'Speech not available', 'Weak network'], 'detail': ['Hinglish voice', 'Long answers'], 'most': 'Usage-limit and weak-network messages are not drawn.'},
    intro='Ask the assistant by voice or text. The sample conversation shows an approved answer, a language-model answer, a question the assistant could not answer, and an out-of-scope question.')
_q('CQ-15', 'WF-10', 'Language-model fallback', 'Does Hero accept an assistant that may answer from approved content with a language model when no approved answer exists, with the label "Agent response" and a review by the safety team?', 'Yes, with the guardrails in the FRD: road safety and vehicle only, approved content only, a tenant on/off switch and a usage limit.', 'OI-009')
_q('CQ-16', 'WF-10', 'Declined and sales questions', 'What exact wording should the assistant use when a question is outside road safety, and when it refers a price or finance question to a salesperson? In English and Hindi.', 'Sample wording as drawn: "I can only help with road safety and your vehicle" and "please ask the salesperson at the showroom".')
