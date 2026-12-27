"""Version 0.7 changes (Session 10, Sat, 26 Dec 2026): what the avatar says to wrong, empty, too long, rude or off-topic input, typed or spoken."""
S10 = 'Sat, 26 Dec 2026, 20:00 IST'
SRC = 'Product owner, 26 Dec 2026 (wrong audio or text input outside the guardrails; 300-character limit per tenant)'


def apply(m):
    m.add_session({'id': '10', 'kind': 'document', 'date': S10, 'meeting_date': S10, 'span': 'Wrong or off-topic input to the avatar window',
                   'source': 'Product owner message of 26 Dec 2026', 'speakers': 'Deepmindz presales (product owner)'})

    def add(fr, text, kind='black', ts=SRC):
        s, _ = m.requirement(fr + '.1')
        n = len(s['requirements']) + 1
        m.add_requirement(s['no'], {'id': f'{fr}.{n}', 'text': text, 'kind': kind, 'session': '10', 'ts': ts})
    add('FR-056', 'A question given by the microphone shall go through the same guardrails as a typed one: the speech shall first be turned into text, the text shall be shown in the transcript as the customer\'s question, and it shall then be checked; a spoken question outside the guardrails shall be declined with the same message and shall never reach the language model. The audio shall not be kept (FR-025).')
    add('FR-056', 'When the microphone hears nothing, or the customer sends an empty text box, nothing shall be sent as a question; the avatar shall say so and ask again, and the microphone shall return to ready.')
    add('FR-056', 'When the words are in a language the programme does not offer, or cannot be read as words, the avatar shall say it did not understand and name the languages it understands (English and Hindi).')
    add('FR-056', 'A typed question shall have a longest length, 300 characters by default and a tenant setting; the text box shall stop at the limit and show how many characters are used, pasted text shall be cut at the limit, and the avatar shall ask the customer to keep the question short.')
    add('FR-056', 'A spoken question shall have a longest length, 30 seconds by default and a tenant setting; listening shall stop at the limit, nothing shall be sent, and the avatar shall ask for a shorter question.')
    add('FR-056', 'Rude or unsafe wording, typed or spoken, shall get a calm reply that does not repeat the words; after a number of such messages in one session (3 by default, a tenant setting) the avatar shall say it is going back to road safety and show the suggested questions again.')
    add('FR-056', 'After a number of outside questions in a row (2 by default, a tenant setting) the avatar shall stop repeating the refusal and give examples of what it can help with, shown as questions the customer can tap.')
    add('FR-056', 'A complaint, payment, refund or certificate problem shall be answered with a message that a person is needed and where to go (the dealer or support contact the tenant has set), and shall not be sent to the language model.', 'blue')
    add('FR-056', 'When the device has no microphone the microphone button shall be shown as not available and the text box shall stay ready; this is a different message from a blocked microphone.')
    add('FR-056', 'Every message the avatar says for these cases (and for the earlier cases of this feature) shall have a standard wording in each language the programme offers; the tenant can change any of them in the programme settings, and the avatar shall say the message aloud and show it as text. These messages are not approved answers and shall never be sent to the language model; an empty message shall not be allowed.')
    add('FR-004', 'A tenant shall be able to set the longest typed question (default 300 characters), the longest spoken question (default 30 seconds), the number of outside questions in a row before examples are shown (default 2), the number of rude messages before the reset message (default 3), and the wording of every avatar message in each language, with a way to restore the standard wording.')
    add('FR-054', 'The text box shall stop at the tenant\'s character limit and the microphone shall stop listening at the tenant\'s time limit (FR-056.12 and FR-056.13).', 'black')

    m.add_client_query(dict(source=SRC, session='10', module='M004', oi='OI-015', fr_ids=['FR-056', 'FR-004'],
        question='Where should the avatar send a customer who has a complaint, a payment problem or a certificate problem: the dealer, a Hero support number or e-mail, or both? And may Deepmindz propose the Hindi wording of the avatar messages for Hero to approve?',
        suggestion='We have assumed the dealer first and a Hero support contact that Hero supplies, and that Deepmindz writes the first Hindi wording for Hero to approve (the messages are editable by Hero afterwards).'))
    m.add_action_item({'id': 'AI-015', 'task': 'Give the support contact for the avatar message "needs a person", and approve the wording of the avatar messages in English and Hindi', 'owner': 'Hero MotoCorp - to be named', 'session': '10', 'ts': SRC, 'due': ''})
    m.d['intro']['notes'].append('Note: Version 0.7 (Sat, 26 Dec 2026) says what the avatar does with wrong input: spoken or typed questions outside the guardrails, empty or silent input, another language, too long a question (300 characters or 30 seconds, tenant settings), rude words, repeated outside questions, complaints that need a person and a device with no microphone. The tenant can edit every message.')
    m.bump_version('10', 'Wrong or off-topic input to the avatar window, typed or spoken: guardrails apply to speech after it is turned into text, empty or silent input, another language, 300-character and 30-second limits (tenant settings), rude wording, repeated outside questions, complaints that need a person, no microphone, and a Messages panel where the tenant edits every message; WF-47 has nine new states and WF-34 a Messages panel')
