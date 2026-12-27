# executed inside wf.py: annotations (spec items, flows, missing) and customer queries for the drawn screens
def W(i):
    return next(w for w in st['wireframes'] if w['id'] == i)

def spec(i, items, flows, missing, intro=None):
    s = W(i)['spec']; s['items'] = items; s['flows'] = flows; s['missing'] = missing
    if intro: s['intro'] = intro

def Q(wf, area, question, assumption, oi=None):
    d = {'wf': wf, 'area': area, 'question': question, 'assumption': assumption}
    if oi: d['oi'] = oi
    return m.add_query(d)

spec('WF-01', [
    {'n': 1, 'label': 'Tenant logo and programme name', 'ref': 'FR-004', 'control': 'Header', 'description': 'The manufacturer\'s logo and the programme name. Both are set by the tenant.'},
    {'n': 2, 'label': 'Assistant greeting', 'ref': 'FR-023', 'control': 'Assistant card', 'description': 'The assistant says hello. Its name and picture are tenant settings; the label "AI assistant" is also a setting.'},
    {'n': 3, 'label': 'Language', 'ref': 'FR-016', 'control': 'English / Hindi switch', 'description': 'One switch for the whole app.'},
    {'n': 4, 'label': 'Get started', 'ref': 'FR-011', 'control': 'Primary button', 'description': 'New customers register. Returning customers use "I already registered".'}],
    [{'action': 'Get started', 'to': 'WF-02'}, {'action': 'I already registered', 'to': 'WF-04'}, {'action': 'Menu', 'to': 'WF-20', 'note': 'Missing screen, drawn later'}],
    {'states': ['Hindi text', 'Kiosk with a dealer name from the QR'], 'detail': ['Real logo', 'Final wording'], 'most': 'The wording is from the sample screens and will be replaced by the content agency.'})

spec('WF-02', [
    {'n': 1, 'label': 'Dealer line', 'ref': 'FR-011', 'control': 'Read-only text', 'description': 'The dealer is known from the QR code the customer scanned; the customer does not choose it.'},
    {'n': 2, 'label': 'Name', 'ref': 'FR-011', 'control': 'Text field, required', 'description': 'Shown on the home screen and the certificate.'},
    {'n': 3, 'label': 'Mobile number', 'ref': 'FR-011', 'control': 'Number field, 10 digits', 'description': 'The code is sent here.'},
    {'n': 4, 'label': 'Consent', 'ref': 'FR-015', 'control': 'Tick box with link', 'tone': 'open', 'description': 'The customer must agree before the code is sent. The wording comes from Hero.', 'query': {'text': 'Who supplies the consent wording?', 'ref': 'CQ-06'}},
    {'n': 5, 'label': 'Send code', 'ref': 'FR-011', 'control': 'Primary button', 'description': 'Checks the fields, then sends the code.'}],
    [{'action': 'Read what you agree to', 'to': 'WF-03', 'note': 'Missing details, drawn later'}, {'action': 'Send code', 'to': 'WF-04'}, {'action': 'Back', 'to': 'WF-01'}],
    {'states': ['Mobile number already registered', 'Text message could not be sent'], 'detail': ['Child or guardian rule'], 'most': 'What happens when the number is already registered is not drawn.'})
Q('WF-02', 'Consent wording', 'Who supplies the consent text and the privacy notice shown at registration?', 'Hero supplies it; we show a short summary and a link to the full text.')

spec('WF-04', [
    {'n': 1, 'label': 'Code boxes', 'ref': 'FR-011', 'control': '6 single-digit boxes', 'description': 'Typing moves to the next box. Any code except 000000 works in this mock-up; 000000 shows the wrong-code message.'},
    {'n': 2, 'label': 'Resend', 'ref': 'FR-011', 'control': 'Link with countdown', 'tone': 'open', 'description': 'Resend becomes available after 30 seconds.', 'query': {'text': 'How long is the code valid and how many resends are allowed?', 'ref': 'CQ-07'}},
    {'n': 3, 'label': 'Verify', 'ref': 'FR-011', 'control': 'Primary button', 'description': 'On success the customer ID is created and the home screen opens.'}],
    [{'action': 'Verify', 'to': 'WF-05'}, {'action': 'Change number', 'to': 'WF-02'}],
    {'states': ['Code expired', 'Too many wrong codes'], 'detail': [], 'most': 'The lock-out after too many wrong codes is not drawn.'})
Q('WF-04', 'Code rules', 'How long is the code valid, how many resends and wrong tries are allowed?', 'Valid 5 minutes, 3 resends, 5 wrong tries, then a 15 minute wait.')

spec('WF-05', [
    {'n': 1, 'label': 'Greeting with the customer\'s name', 'ref': 'FR-011', 'control': 'Heading', 'description': 'The name given at registration, never "Guest".'},
    {'n': 2, 'label': 'Three stage cards', 'ref': 'FR-022', 'control': 'Cards', 'description': 'Awareness, Education and Assessment, each with its lessons and progress.'},
    {'n': 3, 'label': 'Unlock order', 'ref': 'FR-022', 'control': 'Lock state', 'tone': 'open', 'description': 'Stages open in order. A tenant setting can open all of them.', 'query': {'text': 'Must stages be taken in order?', 'ref': 'CQ-08'}},
    {'n': 4, 'label': 'Continue', 'ref': 'FR-022', 'control': 'Primary button', 'description': 'Opens the next lesson.'}],
    [{'action': 'Awareness card or Continue', 'to': 'WF-06', 'note': 'Drawn later'}, {'action': 'Menu', 'to': 'WF-20', 'note': 'Missing screen'}],
    {'states': ['First visit', 'All stages done'], 'detail': ['The nine module names are placeholders'], 'most': 'The real module titles are waiting for Hero.'})
Q('WF-05', 'Stage order', 'Must the customer finish a stage before the next opens?', 'Yes, in order; a tenant setting can open all stages.', 'OI-012')

spec('WF-26', [
    {'n': 1, 'label': 'Key figures', 'ref': 'FR-042', 'control': 'Tiles', 'description': 'Registered, learning, completed and certificates issued. Tiles open the lists behind them.'},
    {'n': 2, 'label': 'Date range', 'ref': 'FR-042', 'control': 'Dropdown', 'description': 'Filters every figure on the page.'},
    {'n': 3, 'label': 'Progress by dealer', 'ref': 'FR-042', 'control': 'Table', 'description': 'Each dealer\'s registrations and completions, sortable.'},
    {'n': 4, 'label': 'Assistant answers', 'ref': 'FR-026', 'control': 'Split bar', 'description': 'Share answered from approved content, answered by the language model, and not answered.'}],
    [{'action': 'Registered tile', 'to': 'WF-36'}, {'action': 'Certificates tile', 'to': 'WF-37'}, {'action': 'Unanswered link', 'to': 'WF-32'}],
    {'states': ['No data yet', 'Loading'], 'detail': ['Charts over time'], 'most': 'Trends over time are not drawn.'},
    intro='The first page the tenant administrator sees after signing in. The figures are sample data.')
Q('WF-26', 'Dashboard figures', 'Which five figures should the tenant dashboard open with?', 'Registered, learning now, completed, certificates issued and pass rate.')
