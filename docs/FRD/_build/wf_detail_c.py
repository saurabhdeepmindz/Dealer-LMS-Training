# batch c: customer gap screens WF-20..24 (drawn as proposals) and admin WF-25, WF-27. CQ range CQ-30..CQ-39.

spec('WF-20', [
    {'n': 1, 'label': 'Language', 'ref': 'FR-025', 'control': 'English / Hindi switch', 'description': 'Changes the language of the whole app. The same switch is in the header.'},
    {'n': 2, 'label': 'My progress', 'ref': 'FR-022', 'control': 'List row', 'description': 'Shows how far the customer is and opens the home screen with the three stages.'},
    {'n': 3, 'label': 'My certificate', 'ref': 'FR-030', 'control': 'List row', 'description': 'Opens the certificate once earned; before that, the screen that says what is left to do.'},
    {'n': 4, 'label': 'Exit session', 'ref': 'FR-012', 'control': 'List row with confirmation', 'tone': 'open', 'description': 'Asks "Exit session?" and then ends the session. Progress stays saved.', 'query': {'text': 'Is the Menu wanted as drawn?', 'ref': 'CQ-01'}}],
    [{'action': 'Back or My progress', 'to': 'WF-05'}, {'action': 'My certificate (earned)', 'to': 'WF-16'}, {'action': 'My certificate (not yet)', 'to': 'WF-19'}, {'action': 'Exit session (after confirming)', 'to': 'WF-22'}],
    {'states': ['Hindi labels', 'Certificate earned'], 'detail': ['Profile and consent withdrawal'], 'most': 'Whether the customer can see or withdraw their consent here is not decided.'},
    intro='Proposed screen. The sample screens show a menu and an exit, but the IA has no screen for them.')

spec('WF-21', [
    {'n': 1, 'label': 'Notice over a dimmed screen', 'ref': 'FR-012', 'control': 'Modal', 'tone': 'open', 'description': 'Appears after 90 seconds without a touch and sits over the current screen.', 'query': {'text': 'Are the idle times right?', 'ref': 'CQ-02'}},
    {'n': 2, 'label': 'Countdown', 'ref': 'FR-012', 'control': '20 second counter', 'description': 'Counts down in front of the customer. At zero the session ends.'},
    {'n': 3, 'label': 'I\'m still here', 'ref': 'FR-012', 'control': 'Primary button', 'description': 'Closes the notice and returns to the home screen in this mock-up.'},
    {'n': 4, 'label': 'Exit session', 'ref': 'FR-012', 'control': 'Secondary button', 'description': 'Ends the session straight away.'}],
    [{'action': 'I\'m still here', 'to': 'WF-05'}, {'action': 'Exit session, or the counter reaching zero', 'to': 'WF-22'}],
    {'states': ['Counter in the last 5 seconds (red)', 'Hindi text'], 'detail': ['Screen reader announcement'], 'most': 'In the real app the notice closes on the screen the customer was on, not the home screen.'},
    intro='Proposed screen. The counter really counts down; wait 20 seconds to see the session end.')

spec('WF-22', [
    {'n': 1, 'label': 'Session ended message', 'ref': 'FR-012', 'control': 'Heading and text', 'tone': 'open', 'description': 'Tells the customer the session is closed and progress is saved.', 'query': {'text': 'What does the customer see after the session ends?', 'ref': 'CQ-03'}},
    {'n': 2, 'label': 'Details cleared', 'ref': 'FR-015', 'control': 'Text', 'description': 'Personal details are no longer on screen. Starting again clears the name and number held in this mock-up.'},
    {'n': 3, 'label': 'Start again', 'ref': 'FR-012', 'control': 'Primary button', 'description': 'Returns to the welcome screen.'},
    {'n': 4, 'label': 'Automatic return on a kiosk', 'ref': 'FR-012', 'control': 'Note', 'tone': 'open', 'description': 'On a kiosk the screen returns to the start by itself after a short wait.', 'query': {'text': 'How many seconds should the kiosk wait before returning to the start?', 'ref': 'CQ-30'}}],
    [{'action': 'Start again', 'to': 'WF-01'}],
    {'states': ['Kiosk with automatic return', 'Phone with a "come back any time" line'], 'detail': ['Hindi text'], 'most': 'The wait before the kiosk returns to the start is not drawn.'},
    intro='Proposed screen. Shown after Exit session or after the idle notice runs out.')
m.add_query({'id': 'CQ-30', 'wf': 'WF-22', 'area': 'Kiosk return', 'question': 'After a session ends on a kiosk, how many seconds should the screen wait before it returns to the welcome screen?', 'assumption': '10 seconds on a kiosk; on a phone it waits for the customer.'})

spec('WF-23', [
    {'n': 1, 'label': 'One card per situation', 'ref': 'FR-007', 'control': 'Cards', 'description': 'Every message the customer can meet on a phone, a tablet or the kiosk, shown together for review.'},
    {'n': 2, 'label': 'Wording', 'ref': 'FR-007', 'control': 'Note', 'tone': 'open', 'description': 'Sample wording, to be replaced by Hero\'s.', 'query': {'text': 'Any wording from Hero for these messages?', 'ref': 'CQ-04'}},
    {'n': 3, 'label': 'Offline', 'ref': 'FR-013', 'control': 'Card with Try again', 'description': 'Answers are kept and sent when the connection returns, so progress is not lost across devices.'},
    {'n': 4, 'label': 'Slow network', 'ref': 'FR-007', 'control': 'Card with progress bar', 'description': 'Says it is still trying and offers Keep waiting.'},
    {'n': 5, 'label': 'Code not sent', 'ref': 'FR-011', 'control': 'Card', 'description': 'The text message could not be sent; the customer goes back to check the number.'},
    {'n': 6, 'label': 'Microphone or camera blocked', 'ref': 'FR-025', 'control': 'Card', 'description': 'Tells the customer to allow it, or to type the question instead.'}],
    [{'action': 'Go to the lessons', 'to': 'WF-05'}, {'action': 'Check my number', 'to': 'WF-02'}, {'action': 'Type instead', 'to': 'WF-10'}, {'action': 'Back', 'to': 'WF-05'}],
    {'states': ['Each card is a state of a real screen'], 'detail': ['Hindi wording', 'Illustrations'], 'most': 'The real app shows one card at a time on the screen where it happens, not all together.'},
    intro='Proposed screen. A review page that shows every message in one place; the real app shows them where they occur.')

spec('WF-24', [
    {'n': 1, 'label': 'Serial number', 'ref': 'FR-030', 'control': 'Text field and Check', 'description': 'The page opens from the QR code on the certificate. The serial can also be typed. Sample serial SM-2026-004217 is genuine; anything else is not found.'},
    {'n': 2, 'label': 'Result', 'ref': 'FR-030', 'control': 'Result card', 'tone': 'open', 'description': 'A genuine certificate shows the tenant, name, date and serial number. Anything else says it was not found.', 'query': {'text': 'What may the public page show about the customer?', 'ref': 'CQ-05'}},
    {'n': 3, 'label': 'No personal contact data', 'ref': 'FR-015', 'control': 'Rule', 'description': 'The mobile number and dealer are never shown on the public page.'},
    {'n': 4, 'label': 'Switch example', 'ref': 'FR-030', 'control': 'Secondary button', 'description': 'Review aid: switches between the genuine and not-found results. It is not part of the real page.'}],
    [{'action': 'Check', 'to': 'WF-24', 'note': 'Same screen'}],
    {'states': ['Genuine', 'Not found', 'Hindi text'], 'detail': ['Revoked certificate'], 'most': 'A certificate that was withdrawn is not drawn.'},
    intro='Proposed screen. Public page, no sign-in, opened by scanning the QR code on the certificate.')

spec('WF-25', [
    {'n': 1, 'label': 'User name', 'ref': 'FR-014', 'control': 'Text field, required', 'description': 'The administrator\'s work email. Shows an error when empty or not an email.'},
    {'n': 2, 'label': 'Password', 'ref': 'FR-014', 'control': 'Password field, required', 'description': 'At least 8 characters in this mock-up.'},
    {'n': 3, 'label': 'Sign in', 'ref': 'FR-014', 'control': 'Primary button', 'description': 'Checks both fields, then opens the dashboard.'},
    {'n': 4, 'label': 'Forgot password', 'ref': 'FR-014', 'control': 'Link', 'tone': 'open', 'description': 'Not drawn; the link says so.'},
    {'n': 5, 'label': 'Sign-in rules', 'ref': 'FR-014', 'control': 'Note', 'tone': 'open', 'description': 'Second step and lock-out are not decided.', 'query': {'text': 'Is a password enough, or is a one-time code also needed? What lock-out after wrong tries?', 'ref': 'CQ-32'}}],
    [{'action': 'Sign in', 'to': 'WF-26'}],
    {'states': ['Wrong password', 'Locked account', 'Password expired'], 'detail': ['Tenant logo on the page'], 'most': 'Forgot password, lock-out and expiry are not drawn.'},
    intro='The tenant administrator signs in. The admin portal opens after 10 January; it is drawn now so the backend stays in step.')
m.add_query({'id': 'CQ-32', 'wf': 'WF-25', 'area': 'Admin sign-in', 'question': 'Is a user name and password enough for tenant staff, or is a one-time code needed too? How many wrong tries before the account is locked?', 'assumption': 'Work email and password; lock for 15 minutes after 5 wrong tries; one-time code later.'})

spec('WF-27', [
    {'n': 1, 'label': 'Three stages', 'ref': 'FR-022', 'control': 'Expandable panels', 'description': 'Awareness, Education and Assessment, each opens to show its lessons in the order the customer sees them.'},
    {'n': 2, 'label': 'Status', 'ref': 'FR-048', 'control': 'Status label', 'tone': 'open', 'description': 'Draft, In review or Published. A lesson goes live only when published.', 'query': {'text': 'Must a second person approve a lesson before it is published?', 'ref': 'CQ-33'}},
    {'n': 3, 'label': 'Reorder and row menu', 'ref': 'FR-045', 'control': 'Arrow buttons and menu', 'description': 'Move a lesson up or down within its stage. The menu edits, sends for review, publishes, unpublishes or deletes (asks first).'},
    {'n': 4, 'label': 'Add lesson', 'ref': 'FR-045', 'control': 'Primary button', 'description': 'Opens the lesson editor for a new lesson in the chosen stage.'},
    {'n': 5, 'label': 'Status flow', 'ref': 'FR-048', 'control': 'Note', 'tone': 'open', 'description': 'The Draft, In review, Published flow is our proposal.', 'query': {'text': 'Must a second person approve a lesson before it is published?', 'ref': 'CQ-33'}}],
    [{'action': 'Add lesson', 'to': 'WF-28', 'hash': 'new'}, {'action': 'Lesson title or Edit', 'to': 'WF-28'}, {'action': 'Question bank link', 'to': 'WF-29'}],
    {'states': ['No lessons in a stage', 'Filter with no match'], 'detail': ['Dragging to reorder', 'Preview as the customer'], 'most': 'Previewing a lesson as the customer sees it is not drawn.'},
    intro='The tenant administrator manages lessons by stage. Sample content.')
m.add_query({'id': 'CQ-33', 'wf': 'WF-27', 'area': 'Lesson approval', 'question': 'Must a second person approve a lesson before it is published, or can the author publish it?', 'assumption': 'A content editor sends it for review and a tenant administrator publishes it.'})
