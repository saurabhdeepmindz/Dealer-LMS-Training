# batch i: the screens grow (26 Dec 2026): suggested questions 4 to 400, stages 3 to 15.
item('WF-10', 2).update({'label': 'Suggested questions and More questions', 'ref': 'FR-054', 'control': 'Buttons that wrap, and a list with search and topics', 'description': 'The first few questions (tenant setting, 3 to 8; a phone shows 4) are buttons that wrap onto new lines, so nothing scrolls sideways. "More questions" opens a list of every other published question with a search box and topics; it works for 30 or 400 questions. Tapping one asks it. Only one question is handled at a time.'})
items_of('WF-10').append({'n': 11, 'label': 'Matching and related questions', 'ref': 'FR-054', 'control': 'Suggestions under the box and after an answer', 'description': 'While the customer types, up to three matching questions appear under the box. After a video answer, two related questions on the same topic are offered.'})
W('WF-10')['spec']['flows'].append({'action': 'See how the list grows', 'to': 'WF-49', 'note': 'Review page'})

item('WF-05', 2).update({'label': 'Stage list', 'ref': 'FR-022', 'control': 'Cards, or a folded list when there are many', 'description': 'Awareness, Education and Assessment are the first three stages, not a fixed set. Up to four stages are cards. With more, the next stage is shown in full, finished stages are folded into one line and the stages after it are short rows. Each shows its parts and progress.'})
W('WF-05')['spec']['flows'].append({'action': 'See how the list grows', 'to': 'WF-49', 'note': 'Review page'})

items_of('WF-27').append({'n': 6, 'label': 'Add and order stages', 'ref': 'FR-004', 'control': 'Button, side panel, up and down', 'description': 'The tenant adds a stage by name, moves stages up or down, and removes a stage that has no lessons. There is no fixed number of stages. A lesson belongs to one stage.'})

item('WF-48', 1).update({'description': 'Every answer video with its linked approved answer, category, topic, language, length and status (Draft, In review, Published). Filter by category, topic, language, status or "No linked answer". The table is searchable and sortable, so it works for hundreds of videos.'})
item('WF-48', 4).update({'label': 'Shown first (up to 8)', 'description': 'The questions that appear as buttons when the avatar window opens, in this order. At most 8; a ninth is refused with a message. Every other published question stays available to the customer under "More questions", grouped by the topic set here, so the list can grow without changing the window.'})

items_of('WF-34').append({'n': 7, 'label': 'Avatar window settings', 'ref': 'FR-004', 'control': 'Two number fields', 'description': 'How many suggested questions are shown first (3 to 8, a phone shows 4) and the length of a voice conversation (30 to 1800 seconds, default 300 = 5 minutes).'})

spec('WF-49', [
    {'n': 1, 'label': 'Review page', 'ref': 'FR-054', 'control': 'Page with two live previews', 'description': 'Shows what the customer sees when the content grows. Nothing on this page is a real setting; the numbers are chosen here only to show the layout.'},
    {'n': 2, 'label': 'Number of questions', 'ref': 'FR-054', 'control': 'Choice of 4, 10, 30, 100 or 400, and phone or kiosk', 'description': 'The suggested questions of the avatar window with that many questions in the list.'},
    {'n': 3, 'label': 'First view and More questions', 'ref': 'FR-054', 'control': 'Wrapping buttons and a searchable list', 'description': 'A few buttons are shown first (4 on a phone, 6 on a kiosk). The rest are under "More questions" with a search box, topics (a drop-down when there are many) and "Show 8 more". With 4 questions no extra button is needed. No sideways scrolling.'},
    {'n': 4, 'label': 'Number of stages', 'ref': 'FR-022', 'control': 'Choice of 3, 6, 10 or 15', 'description': 'The learning stages on the customer\'s home screen with that many stages.'},
    {'n': 5, 'label': 'Cards or folded list', 'ref': 'FR-022', 'control': 'Cards, or a folded list', 'description': 'Up to four stages are cards. More than four: the current stage in full, finished stages folded into "Completed stages", the next three as short rows and "Show all" for the rest.'}],
    [{'action': 'Back arrow', 'to': 'WF-10'}],
    {'states': ['4, 10, 30, 100 and 400 questions', '3, 6, 10 and 15 stages'], 'detail': ['Hindi labels', 'Kiosk layout of the stage list'], 'most': 'On a kiosk the stage list is drawn at phone width; a wider arrangement is not drawn.'},
    intro='A review page: the suggested questions and the learning stages with more content than today.')
