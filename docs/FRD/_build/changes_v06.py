"""Version 0.6 changes (Session 09, Sat, 26 Dec 2026): the screens keep working when the content grows.
Suggested questions of the avatar window (4 to hundreds) and learning stages (3 to many). Requirement numbers stay stable; new ones are appended."""
S9 = 'Sat, 26 Dec 2026, 18:00 IST'
SRC = 'Product owner, 26 Dec 2026 (scalability of the avatar questions and the learning categories)'


def apply(m):
    m.add_session({'id': '09', 'kind': 'document', 'date': S9, 'meeting_date': S9, 'span': 'Scalability of suggested questions and learning stages',
                   'source': 'Product owner message of 26 Dec 2026 with a screenshot of the avatar window on a phone', 'speakers': 'Deepmindz presales (product owner)'})

    def add(fr, text, kind='black', ts=SRC):
        s, _ = m.requirement(fr + '.1')
        n = len(s['requirements']) + 1
        m.add_requirement(s['no'], {'id': f'{fr}.{n}', 'text': text, 'kind': kind, 'session': '09', 'ts': ts})
    add('FR-054', 'The window shall not depend on how many suggested questions there are: it shall show only the first few as buttons that wrap onto new lines (a tenant setting from 3 to 8, default 6; a phone shows the first 4), and shall never need a sideways scroll to reach a question.')
    add('FR-054', 'A "More questions" button shall open a list of every other published question that has an answer video, with a search box and topics, that works for hundreds of questions (30 or 400) by showing a few at a time; tapping a question shall ask it.')
    add('FR-054', 'While the customer types, up to three matching questions shall be offered under the box; after a video answer, up to two related questions on the same topic shall be offered.', 'blue')
    add('FR-046', 'Each approved answer shall have a topic chosen from a list the tenant keeps (for example Helmets, Tyres and brakes), which groups the questions under "More questions"; the answer base shall support hundreds of answers and the tenant can add more at any time.')
    add('FR-022', 'The learning programme shall not be limited to three stages: Awareness, Education and Assessment are the first three, and a tenant can add more (for example Hazard perception or Night riding) and rename or reorder them, without a change to the platform.', 'black')
    add('FR-022', 'The customer\'s home screen shall show up to four stages as cards; with more, it shall show the next stage in full, finished stages folded into one line and the stages after it as short rows, with a way to show all, so the screen stays short as stages are added.', 'blue')
    add('FR-004', 'A tenant shall be able to add, rename, reorder and remove learning stages (a stage can be removed only when it has no lessons), and to set how many suggested questions the avatar window shows first.', 'black')
    add('FR-045', 'Each lesson shall belong to one stage of the tenant\'s list, and the content library shall stay usable with many stages, lessons, videos and questions (search, filters, sorting and folded groups).', 'blue')
    m.d['intro']['notes'].append('Note: Version 0.6 (Sat, 26 Dec 2026) makes the screens scale: the avatar window shows a few suggested questions and a searchable "More questions" list instead of a sideways scroll, and the learning stages are a list the tenant can extend beyond three.')
    m.bump_version('09', 'Scalability: suggested questions of the avatar window (first few as wrapping buttons, More questions with search and topics, matching and related questions), topics on approved answers, learning stages as a tenant list beyond three with a folded home screen layout; wireframes WF-05, WF-10, WF-27, WF-28, WF-34, WF-48 updated and a review page WF-49')
