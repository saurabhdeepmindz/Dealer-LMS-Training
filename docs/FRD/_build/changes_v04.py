"""Version 0.4 changes (Session 07, Sat, 26 Dec 2026): Hero's question bank (New Question Bank Morth.pdf, 431 questions) is applied on top of v0.3.
Facts from the file: 431 questions numbered 1 to 436 (5 numbers missing), 3 options each, one correct answer, 95 with a picture, English only, no topic, no explanation.
Requirement numbers stay stable: a requirement is reworded in place with override(), new ones are appended."""
S7 = 'Sat, 26 Dec 2026, 12:00 IST'
SRC = 'Question bank from Hero, 26 Dec 2026 (New Question Bank Morth.pdf)'
B = lambda t: dict(kind='blue', text=t)


def apply(m):
    m.add_session({'id': '07', 'kind': 'document', 'date': S7, 'meeting_date': S7, 'span': 'Question bank received from Hero MotoCorp',
                   'source': 'New Question Bank Morth.pdf (431 questions, 95 with a picture); our reading of it is in docs/coverage/QUESTION-BANK-REVIEW-v0.1.html',
                   'speakers': 'Hero MotoCorp (document); Deepmindz presales'})

    def over(fr, text, reason, kind=None):
        m.override(fr, text, '07', SRC, reason, kind)

    def add(fr_sec_of, fr_id, text, kind='black', ts=SRC):
        s, _ = m.requirement(fr_sec_of)
        m.add_requirement(s['no'], {'id': fr_id, 'text': text, 'kind': kind, 'session': '07', 'ts': ts})

    # ---- M005 quiz
    over('FR-027.1', 'The quiz shall have 10 questions in learner\'s-test style, each with three options and one correct answer, drawn at random from the tenant\'s question bank; the questions and answers are configurable per tenant. Hero\'s first bank has 431 questions (received 26 Dec 2026).',
         'Hero sent its question bank: 431 questions, three options each, one correct answer.', 'black')
    over('FR-027.3', 'If the tenant switches it on, the customer shall see after each question whether the answer was right, with the correct answer and, where the bank has one, a short reason; this is off by default. The selected answer is shown in a neutral colour until it is checked.',
         'Hero\'s bank gives the right answer but no reason for it, so the reason is shown only where the tenant has added one.', 'black')
    add('FR-027.5', 'FR-027.6', 'A question may carry a picture (a road sign, a road marking, a dashboard symbol or a traffic scene) shown above the options and large enough to read on a phone; 95 of Hero\'s 431 questions have one.')
    add('FR-027.5', 'FR-027.7', 'Each attempt shall draw its questions at random from the bank, never the same question twice in one attempt; on a retry the draw shall prefer questions the customer has not seen.', 'blue')
    add('FR-027.5', 'FR-027.8', 'The correct answer shall be kept as the position of the option (1, 2 or 3) as in Hero\'s file; if a tenant later switches on shuffling of options, the platform shall keep the right option marked.', 'blue')
    add('FR-027.5', 'FR-027.9', 'The tenant shall choose which vehicle types the quiz draws from, several at once; for Hero the suggestion is Generic and Two-wheeler (361 of the 431 questions). The ten questions are drawn only from the types switched on, and the settings screen shall warn if they leave fewer than ten questions.', 'blue')
    s, _ = m.requirement('FR-027.1')
    s['layman'][0]['explanation'] = ('The quiz checks what the customer has taken in. It has ten questions with three choices each, like the written driving test, '
        'drawn at random from the manufacturer\'s question bank. Hero has sent its bank of 431 questions, 95 of them with a picture such as a road sign, so two customers rarely get the same ten. The bank is a general driving-test bank, so the manufacturer chooses which kinds of question are used, for example only the general ones and those about two-wheelers. '
        'The pass mark is set by the manufacturer. A customer may skip a question and come back to it before pressing Submit; a skipped question counts as wrong. At the end the customer sees the score and whether they passed.')
    s['layman'][0]['example'] = 'Anil starts the quiz and sees question 1 of 10. Question 3 shows a red octagon and asks what the sign means. He skips one, answers nine, goes back to the skipped one before Submit and sees 8 out of 10 and "Passed".'
    for t in s['tables']:
        for row in t.get('rows', []):
            if row and row[0] == 'Question': row[1:] = ['Text, an optional picture and three options', 'Multiple choice, one correct answer; the picture sits above the options.']

    # ---- M009 content library and import
    over('FR-045.5', 'All lessons, quiz questions, approved answers and vehicle data are configurable per tenant and come from the customer or its agency; Deepmindz provides the loading template. For the MVP Deepmindz loads Hero\'s 431-question bank from its file and sample lessons; the other content is sample until Hero sends it.',
         'The quiz questions are no longer sample content; Hero supplied the bank on 26 Dec 2026.', 'black')
    add('FR-045.5', 'FR-045.6', 'The content owner shall be able to load a question bank from a spreadsheet (number, question, three options, the correct option and the name of a picture); the platform shall report missing numbers, answers other than 1 to 3, missing pictures and repeated questions before anything is saved, and loaded questions start as drafts (FR-048).')
    add('FR-045.5', 'FR-045.7', 'Each question shall have a language, an optional picture, a vehicle type (Generic, Two-wheeler, Car and light vehicle, Goods and heavy vehicle, Bus, taxi and autorickshaw, Tractor and towing), an optional topic and an optional reason; Hero\'s bank is English only, the types and topics in it are suggested by Deepmindz for Hero to confirm, and the Hindi version is to come (Q-030).', 'blue')
    add('FR-045.5', 'FR-045.8', 'The bank shall keep Hero\'s question numbers, so that a later correction from Hero can be matched to the question.', 'blue')
    add('FR-045.5', 'FR-045.9', 'The content owner shall be able to filter the question list by vehicle type (several at once), topic, picture, status and missing numbers, and to combine these filters.', 'blue')
    add('FR-045.5', 'FR-045.10', 'A number missing from a customer\'s file shall be kept as a "Missing question" row, so that the gap is visible; filters can skip these rows and the quiz never draws them.')
    over('FR-048.1', m.requirement('FR-048.1')[1]['text'] + ' Every question loaded from a customer file shall be reviewed by the tenant before it is published; the answers are taken as supplied by the customer.',
         'The bank comes from the Ministry\'s question set; its answers and legal values are followed as supplied (decision of 26 Dec 2026).', None)

    # ---- settings
    over('FR-004.3', m.requirement('FR-004.3')[1]['text'] + ' The tenant shall also choose which vehicle types the quiz draws from (FR-027.9).',
         'Hero\'s bank is a general driving-test bank; the tenant chooses which kinds of question are used (decision of 26 Dec 2026).', None)

    # ---- queries, issues, actions
    q = next(x for x in m.client_queries() if x['id'] == 'Q-027')
    q['question'] = 'By what date will Hero or its agency send the final lessons, the Hindi texts, the approved answers, logos, brand guidelines and font, and what pass mark applies? (The quiz questions arrived on 26 Dec 2026.)'
    q['suggestion'] = 'We have assumed the content comes through the template from Deepmindz in time for the load before 10 January, and a pass mark of 7 out of 10 until Hero says otherwise.'
    o = m.issue('OI-012'); o['description'] = 'The pass mark, the real lessons, the Hindi texts and the approved answers come from Hero or its agency; the date by which they are sent is open (Q-027). The quiz questions arrived on 26 Dec 2026 (OI-014).'
    m.add_issue({'id': 'OI-014', 'priority': 'Medium', 'owner': 'Hero MotoCorp - to be named', 'session': '07',
                 'description': 'Hero\'s question bank (431 questions) is used as supplied, answers and legal values included, as decided on 26 Dec 2026. Still open: the pictures are small and one is missing, there is no Hindi version, five numbers are missing (kept as "Missing question" rows), and Hero has to confirm the vehicle types and topics Deepmindz suggested (Q-029 to Q-032).'})
    base = dict(source='Question bank from Hero, 26 Dec 2026', session='07', module='M009', oi='OI-014')
    Qs = [
     ('The sign pictures in the question bank are only about 100 pixels wide (the largest is 148), and question 343 refers to a picture that is not in the file. Can Hero send the pictures as larger originals (at least 400 pixels wide), and the picture for question 343?',
      'We have assumed larger originals from Hero; until then the pictures are shown as they are and question 343 is kept as a draft marked "Picture missing".', ['FR-027', 'FR-045']),
     ('Please send the Hindi version of the questions and options, or tell us who will translate them. Pictures need no translation.',
      'We have assumed the quiz is English only for the MVP and Hindi follows when Hero sends the texts (FR-004.2).', ['FR-027', 'FR-045']),
     ('Should the customer see a short reason after each answer? The bank gives only the correct option, and the "show the right answer" setting (FR-027.3) is off by default.',
      'We have assumed the reason is optional, the setting stays off in the MVP and the customer sees only the correct option when it is switched on.', ['FR-027']),
     ('Should the ten questions be balanced across topics (for example at least two on road signs), or purely random? Roughly one question in four in the bank is a picture question.',
      'We have assumed purely random for the MVP, with no more than five picture questions in one attempt if Hero wants a limit.', ['FR-027'])]
    for question, suggestion, frs in Qs:
        m.add_client_query(dict(base, question=question, suggestion=suggestion, fr_ids=frs))
    for a in m.d['action_items']:
        if a['id'] == 'AI-008': a['task'] = 'Send the final lessons, the Hindi texts, the logos, brand guidelines and font from Hero\'s agency, using the template from Deepmindz (the quiz questions arrived on 26 Dec 2026)'
    m.add_action_item({'id': 'AI-011', 'task': 'Send the Hindi version of the question bank and the pictures in a larger size (at least 400 pixels wide), with the picture for question 343, and confirm the vehicle types and topics suggested by Deepmindz', 'owner': 'Hero MotoCorp - to be named', 'session': '07', 'ts': SRC, 'due': ''})
    m.add_action_item({'id': 'AI-012', 'task': 'Load Hero\'s question bank as drafts into the database with its pictures, and check the load against the file (431 questions, 95 pictures)', 'owner': 'Deepmindz presales', 'session': '07', 'ts': SRC, 'due': '10 Jan 2027'})

    m.d['intro']['notes'].append('Note: Version 0.4 (Sat, 26 Dec 2026) adds the question bank sent by Hero (431 questions, three options each, 95 with a picture): the quiz, the content library, the settings, the wireframes of the quiz and the question screens, four new queries (Q-029 to Q-032) and a new open issue (OI-014).')
    m.bump_version('07', 'Question bank from Hero (431 questions, three options, 95 with pictures): quiz draws at random with pictures, bank loaded by Deepmindz for the MVP and by an import screen later, answers followed as supplied, vehicle types chosen per tenant, missing numbers kept as rows, four new queries and OI-014; wireframes of the quiz, question bank, question editor, programme settings and a new import screen updated.')
