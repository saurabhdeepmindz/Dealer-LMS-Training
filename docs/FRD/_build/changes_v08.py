"""Version 0.8 (Session 11, Sat, 26 Dec 2026): how the avatar window is opened from the other customer screens."""
S11 = 'Sat, 26 Dec 2026, 21:00 IST'
SRC = 'Product owner, 26 Dec 2026 (how WF-10 is reached from the previous screens)'


def apply(m):
    m.add_session({'id': '11', 'kind': 'document', 'date': S11, 'meeting_date': S11, 'span': 'Entry point of the avatar window',
                   'source': 'Product owner question of 26 Dec 2026', 'speakers': 'Deepmindz presales (product owner)'})
    s, _ = m.requirement('FR-054.1')
    n = len(s['requirements']) + 1
    m.add_requirement(s['no'], {'id': f'FR-054.{n}', 'kind': 'black', 'session': '11', 'ts': SRC,
        'text': 'After the customer has signed in, an "Ask" button showing the assistant\'s picture and name shall stay in view on every customer screen except the consent and code screens, the error screens and the window itself; tapping it shall open the conversation window, and closing the window shall return the customer to the screen it was opened from, with nothing lost on that screen.'})
    m.d['intro']['notes'].append('Note: Version 0.8 (Sat, 26 Dec 2026) adds the way into the avatar window: an "Ask" button that stays in view on the customer screens after sign-in, and a Close that returns to the screen the customer came from.')
    m.bump_version('11', 'Entry point of the avatar window: an Ask button on the customer screens after sign-in and a Close that returns to the screen of origin')
