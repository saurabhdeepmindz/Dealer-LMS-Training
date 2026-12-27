"""Version 0.5 changes (Session 08, Sat, 26 Dec 2026): the avatar conversation window and the answer videos.
New features FR-054, FR-055, FR-056 sit in content_b.py (module M004). This file changes the features they touch and adds the session, queries, issue and actions.
Source: Suraksha_Mitra_Feature_Flow_Document.docx and the product owner's description of 26 Dec 2026. Requirement numbers stay stable."""
S8 = 'Sat, 26 Dec 2026, 16:00 IST'
SRC = 'Product owner, 26 Dec 2026; Suraksha Mitra Feature Flow Document'


def apply(m):
    m.add_session({'id': '08', 'kind': 'document', 'date': S8, 'meeting_date': S8, 'span': 'Avatar conversation window: product owner description and Feature Flow Document',
                   'source': 'Suraksha_Mitra_Feature_Flow_Document.docx; product owner message of 26 Dec 2026 with a screenshot of an earlier avatar solution',
                   'speakers': 'Deepmindz presales (product owner)'})

    def add(fr, text, kind='black', ts=SRC):
        s, _ = m.requirement(fr + '.1')
        n = len(s['requirements']) + 1
        m.add_requirement(s['no'], {'id': f'{fr}.{n}', 'text': text, 'kind': kind, 'session': '08', 'ts': ts})

    add('FR-004', 'A tenant shall be able to choose the suggested questions of the avatar window (from its approved answers that have a video), their order, the assistant\'s picture (a default friendly cartoon character is shown until the tenant supplies one), and the wording and timing of the waiting messages (FR-056.2).')
    add('FR-005', 'The platform default for the length of one voice conversation shall be 300 seconds (5 minutes); a tenant can set its own length (FR-004, FR-054.10).')
    add('FR-023', 'The avatar shall be shown in the conversation window (FR-054), where it answers in videos recorded beforehand (FR-055) and says what is happening while it waits (FR-056).', 'blue')
    add('FR-024', 'The avatar conversation window (FR-054) is the place where the customer asks; the suggested questions, the transcript, the answer videos and the waiting messages are described in FR-054 to FR-056.', 'blue')
    add('FR-025', 'The length of one voice conversation shall be 5 minutes by default and a tenant setting (FR-054.10).', 'black')
    add('FR-045', 'The content owner shall be able to upload answer videos and other documents one by one or many at a time (bulk), each file being checked (type, size, language, name) before anything is saved, with a report of the files accepted and refused; the store shall hold as many videos and documents as the tenant needs.', 'black')
    add('FR-045', 'Each video shall be linked to an approved answer (FR-046) or to a lesson, and shall have a language, a category (frequently asked question, awareness, education, assessment), a length and a status (draft, in review, published, retired); a video without a linked answer shall not be used by the avatar.', 'blue')
    add('FR-046', 'An approved answer may have a video for each language, and may be marked as a suggested question of the avatar window; the content owner shall see which answers have no video in a language.', 'blue')

    # ---- queries, issue, actions
    base = dict(source=SRC, session='08', module='M004', oi='OI-015')
    Qs = [
     ('Which questions should appear as the suggested buttons in the avatar window (we suggest six to eight), and how many answer videos does Hero want at launch? Who will record or produce them, in which languages, and how long should each be (we suggest 30 to 60 seconds)?',
      'We have assumed about 150 approved answers, a first set of videos for the six to eight suggested questions and the awareness and education tips, produced offline, English first and Hindi when the texts arrive.', ['FR-054', 'FR-055', 'FR-046']),
     ('Does Hero want a particular face and voice for its avatar in the videos, or will Deepmindz propose one? Until a picture is chosen the window shows a default friendly cartoon character called "Mitra".',
      'We have assumed Hero chooses from the options Deepmindz shows, and the default cartoon character is used as the placeholder until then.', ['FR-054', 'FR-005']),
     ('Please confirm the guardrails of the avatar window: road safety and the vehicle only; price and finance referred to a salesperson; no medical, legal or competitor advice; no personal details. Is there anything else Hero\'s legal or brand team requires?',
      'We have assumed these five rules and that Hero can add to them later without a change to the platform.', ['FR-056', 'FR-026'])]
    for question, suggestion, frs in Qs:
        m.add_client_query(dict(base, question=question, suggestion=suggestion, fr_ids=frs))
    m.add_issue({'id': 'OI-015', 'priority': 'Medium', 'owner': 'Hero MotoCorp - to be named; Deepmindz presales', 'session': '08',
                 'description': 'The avatar conversation window (FR-054 to FR-056) answers with videos recorded beforehand. Open: which questions become suggested buttons, how many videos Hero wants and who produces them, the avatar\'s face and voice, Hindi videos, and Hero\'s extra guardrails (Q-033 to Q-035). The tool that makes the lip-synced videos and the delivery of the videos are decided in the high-level design.'})
    m.add_action_item({'id': 'AI-013', 'task': 'Send the list of suggested questions and the plan for the answer videos (number, languages, who records them), and confirm the guardrails of the avatar window', 'owner': 'Hero MotoCorp - to be named', 'session': '08', 'ts': SRC, 'due': ''})
    m.add_action_item({'id': 'AI-014', 'task': 'Propose the avatar face and voice options and the default cartoon character, and set up the way answer videos are produced and loaded', 'owner': 'Deepmindz presales', 'session': '08', 'ts': SRC, 'due': ''})

    m.d['intro']['notes'].append('Note: Version 0.5 (Sat, 26 Dec 2026) adds the avatar conversation window: three new features (FR-054 Avatar Conversation Window, FR-055 Avatar Answer Videos, FR-056 Avatar Waiting Messages, Guardrails and Fallbacks), answer videos in the content library, a new screen in the customer information architecture, the wireframes of the window, three new queries (Q-033 to Q-035) and a new open issue (OI-015).')
    m.bump_version('08', 'Avatar conversation window: suggested questions, microphone, transcript, answer videos recorded beforehand with the avatar\'s lips in step with the voice, smooth fade between the idle animation and the video, waiting messages so the avatar is never silent, guardrails before any question reaches the language model, answer videos in the content library (one by one and in bulk), the 5-minute default voice conversation; three new queries and OI-015; new customer screen and wireframes')
