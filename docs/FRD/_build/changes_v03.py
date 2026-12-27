"""Version 0.3 changes (Session 06, Fri, 25 Dec 2026): applied on top of the v0.2 content by build.py.
Sources: sample screens (team ideation), MVP scope PDF shared with Hero, decisions document DECISIONS-NEEDED-CONSOLIDATED-v0.4, system design (docs/SystemDesign).
Requirement numbers are kept stable: a requirement is reworded in place, new ones are appended."""
S6 = 'Fri, 25 Dec 2026, 14:00 IST'
SRC = 'Decisions, 24-25 Dec 2026'


def R(text, ref, kind='black', s='06'):
    return {'text': text, 'ts': ref, 'kind': kind, 'session': s}


# ---------------------------------------------------------------- release plan
MVP, JAN, LATER = 'MVP', 'After 10 January', 'Later phase'
REL = {
 'FR-001': (MVP, 'The platform is built tenant-ready and Hero is set up by Deepmindz; the create-tenant screens come later.'),
 'FR-002': (LATER, ''), 'FR-003': (MVP, 'Dealers and their QR codes are loaded into the database until the administration screens exist.'),
 'FR-004': (MVP, 'Settings, branding and content are loaded into the database from a template Deepmindz provides; the settings screen follows after 10 January.'),
 'FR-005': (MVP, ''), 'FR-006': (MVP, 'MVP: the usage limit on the assistant; the rest of the metering follows after 10 January.'),
 'FR-007': (MVP, ''), 'FR-008': (MVP, ''), 'FR-009': (MVP, ''), 'FR-010': (MVP, ''),
 'FR-011': (MVP, ''), 'FR-012': (MVP, ''), 'FR-013': (MVP, ''), 'FR-014': (JAN, 'Until then administrators work directly in the database.'), 'FR-015': (MVP, ''),
 'FR-016': (MVP, 'Text and pictures in the MVP.'), 'FR-017': (MVP, 'Text and pictures in the MVP.'), 'FR-018': (MVP, 'Text and pictures in the MVP.'), 'FR-019': (MVP, 'Text and pictures in the MVP.'),
 'FR-020': (LATER, ''), 'FR-021': (LATER, ''), 'FR-022': (MVP, ''),
 'FR-023': (MVP, ''), 'FR-024': (MVP, ''), 'FR-025': (MVP, ''), 'FR-026': (MVP, ''), 'FR-054': (MVP, 'The window and the answer videos recorded by Deepmindz and Hero; the content screens that manage the videos follow after 10 January.'), 'FR-055': (MVP, ''), 'FR-056': (MVP, ''),
 'FR-027': (MVP, ''), 'FR-028': (LATER, ''), 'FR-029': (MVP, ''), 'FR-030': (MVP, ''), 'FR-031': (MVP, 'Sharing through the phone\'s own options and a QR code; the WhatsApp channel is later.'), 'FR-032': (LATER, ''),
 'FR-033': (LATER, 'No rewards, points or coupons in the MVP.'), 'FR-034': (LATER, ''), 'FR-035': (LATER, ''), 'FR-036': (LATER, ''), 'FR-037': (LATER, ''),
 'FR-038': (LATER, 'No dealer console in the MVP.'), 'FR-039': (LATER, ''), 'FR-040': (LATER, ''), 'FR-041': (LATER, ''),
 'FR-042': (JAN, ''), 'FR-043': (JAN, ''), 'FR-044': (LATER, ''),
 'FR-045': (JAN, 'Until then content is loaded into the database from a template Deepmindz provides.'), 'FR-046': (JAN, 'Until then content is loaded into the database.'), 'FR-047': (JAN, ''), 'FR-048': (JAN, ''),
 'FR-049': (MVP, 'Built and documented for the platform\'s own screens; opened to outside parties later.'), 'FR-050': (LATER, ''), 'FR-051': (LATER, ''), 'FR-052': (MVP, 'MVP: the text message and the speech and answer connectors only.'), 'FR-053': (LATER, 'Not needed while customers register themselves.')}
MOD_SCOPE = {'M001': 'In scope - MVP (administration screens after 10 January)', 'M002': 'In scope - MVP', 'M003': 'In scope - MVP (text and pictures)', 'M004': 'In scope - MVP',
             'M005': 'In scope - MVP (hazard and awareness checks later)', 'M006': 'Later phase (not in the MVP)', 'M007': 'Later phase (not in the MVP)',
             'M008': 'After 10 January', 'M009': 'After 10 January (content loaded into the database until then)', 'M010': 'In scope - MVP (public opening later)'}


def mods(MODS):
    return [(i, n, b, pu, MOD_SCOPE[i], stt) for i, n, b, pu, sc, stt in MODS]


def _walk(f, fn):
    for k in ('ov', 'expl', 'ex'):
        v = f.get(k)
        if isinstance(v, list): f[k] = [fn(x) for x in v]
        elif isinstance(v, str): f[k] = fn(v)
    for r in f['reqs']: r['text'] = fn(r['text'])
    t = f.get('table')
    if t:
        t['rows'] = [[fn(c) for c in row] for row in t['rows']]


def setreq(f, n, text, ref, kind='black'):
    r = R(text, ref, kind)
    if n <= len(f['reqs']): f['reqs'][n - 1] = r
    else:
        assert n == len(f['reqs']) + 1, (f['fr'], n, len(f['reqs']))
        f['reqs'].append(r)


def features(FEATURES):
    F = {f['fr']: f for f in FEATURES}
    miss = []
    def sub(old, new, only=None):
        hit = [0]
        def fn(s):
            if old in s: hit[0] += 1
            return s.replace(old, new)
        for f in FEATURES:
            if only and f['fr'] not in only: continue
            _walk(f, fn)
        if not hit[0]: miss.append(old[:60])

    # ---- M001
    f = F['FR-004']
    f['ov'] = ['Each tenant sets how the programme looks and behaves for its customers without any change to the platform. The platform is white label: a tenant puts its own name, logo and colour on every screen and on the certificate.']
    f['expl'] = 'Two manufacturers using the same platform should not look or sound the same. This feature is the settings panel of a manufacturer. It picks its programme name, logo and main colour, the name and picture of its assistant, the wording on the certificate, the languages offered, whether stages unlock one after another, how many questions a quiz has, what score passes, how long a screen may stay idle, and whether the assistant may answer beyond the standard answers. Hero fills it with Suraksha Mitra; another maker fills it with its own identity. Until the settings screen is ready, Deepmindz loads these values for the manufacturer.'
    f['ex'] = 'For Hero the programme name is "Suraksha Mitra", the languages are English and Hindi and the assistant carries its own name. Another manufacturer uses its own logo, a different main colour and a catchy name for its assistant, a stricter pass mark and no extra assistant answers, all from the same settings page.'
    setreq(f, 1, 'A tenant shall be able to set its programme name, logo, main colour, welcome text, assistant name and picture, the label shown on assistant answers and the certificate wording; every screen, the certificate and the messages shall show them. A new main colour shall be checked for readability before it is saved.', 'Product owner, 24 Dec 2026 (white label); Deck p.3', 'black')
    setreq(f, 2, 'A tenant shall be able to choose which languages are offered (English and Hindi content; English, Hindi and Hinglish for the assistant) and which learning modules are switched on.', 'Team features, section 8; Deck p.6; MVP scope PDF', 'black')
    setreq(f, 3, 'A tenant shall be able to set the number of quiz questions, the pass mark, whether the right answer is shown after each question, whether stages unlock in order (on by default), the kiosk idle time (90 seconds by default) and the length of the "Are you still there?" notice (20 seconds by default).', 'Product owner, 24 Dec 2026; MVP scope PDF', 'black')
    setreq(f, 4, 'Changes shall apply to the tenant only, shall be recorded with who made them, and the previous values shall be kept.', 'Analyst', 'blue')
    setreq(f, 5, 'Until the administration screens are ready (after 10 January) the settings, branding and content shall be loaded straight into the database from a template that Deepmindz provides to the tenant.', 'MVP scope PDF; Product owner, 24 Dec 2026', 'black')
    setreq(f, 6, 'A tenant shall be able to switch the language-model fallback of the assistant on or off (FR-026) and shall have its own usage limit (FR-006).', 'Product owner, 24 Dec 2026', 'black')
    f['table'] = {**f['table'], 'rows': [['Programme name, logo, main colour', 'Text and image', 'What customers see on every screen and on the certificate.'], ['Assistant name, picture and labels', 'Text and image', 'Default labels are "AI assistant" and "Agent response".'], ['Languages offered', 'Multi-select', 'English, Hindi, and later others.'], ['Modules switched on', 'Toggles', 'The nine modules.'], ['Stages unlock in order', 'Toggle', 'On by default.'], ['Quiz length and pass mark', 'Numbers', 'Defaults 10 questions; pass mark set by the tenant.'], ['Right answer after each question', 'Toggle', 'Off by default.'], ['Idle time and notice', 'Numbers of seconds', '90 and 20 by default.'], ['Assistant fallback on or off', 'Toggle', 'The language-model fallback.']]}

    f = F['FR-005']
    setreq(f, 3, 'The MVP is built on one chosen answer engine and speech service (the MVP scope names OpenAI or Gemini, and Azure speech); both stay replaceable. The customer (tenant) pays for the providers and supplies their keys.', 'Product owner, 24 Dec 2026; MVP scope PDF', 'black')
    setreq(f, 6, 'The mapping shall also cover the model used for the language-model fallback (FR-026), so that its cost and quality can differ per tenant.', 'Product owner, 24 Dec 2026', 'blue')
    sub('The choice of avatar and engines is made by Deepmindz;', 'The tenant pays for the engines and supplies their keys;')

    f = F['FR-006']
    setreq(f, 5, 'The use of the language-model fallback shall have a usage limit per tenant; when it is reached the assistant shall answer only from the standard answers and say so.', 'Product owner, 24 Dec 2026', 'black')

    f = F['FR-007']
    f['ov'] = ['Customers reach the programme on the Drive Safe kiosk (a large touch screen in the showroom) or on their own phone by scanning the dealer\'s QR code. The screens are fully responsive and work on phone, tablet, web and kiosk. WhatsApp is a later channel.']
    f['expl'] = 'The same programme must work on a large screen in a showroom and on a small phone at a poster. The kiosk is a touch screen 1440 pixels wide that shows the same screens as the phone, laid out with the guide on one side and the lesson on the other and with larger buttons. The phone version needs no app: the customer scans the dealer\'s code and registers. Tablets and ordinary computers are served by the same design.'
    setreq(f, 2, 'The platform shall provide a responsive web application for phones, tablets, computers and the kiosk, opened by scanning the dealer\'s QR code; the kiosk is a touch screen 1440 pixels wide with the same screens as the phone.', 'Product owner, 25 Dec 2026; Deck p.5', 'black')
    setreq(f, 4, 'The certificate shall be shared through the phone\'s own sharing options and a QR code; delivery through WhatsApp is a later feature (FR-031).', 'MVP scope PDF; Product owner, 24 Dec 2026', 'black')
    setreq(f, 5, 'The look and feel shall follow the approved sample screens and the project system design (colours, Inter type, spacing and components); the same red-and-white look shall be used for the administration screens.', 'Sample screens; Product owner, 25 Dec 2026', 'black')
    setreq(f, 6, 'Touch targets shall be at least 48 pixels on phone and tablet and 72 pixels on the kiosk, and text shall be readable in English and Hindi.', 'System design', 'blue')

    f = F['FR-008']
    f['ov'] = ['The MVP goes live with Hero in Gurugram; the content and administration data are loaded before 10 January. The platform runs in the cloud, in the customer\'s own cloud account on serverless services, and the customer pays for the cloud environment.']
    setreq(f, 2, 'The platform shall run on serverless cloud services of AWS, in the customer\'s own AWS account for Hero; the customer pays for the cloud environments. Later tenants share the platform with separate data unless one pays for its own environment (OI-001, OI-010).', 'Product owner, 24-25 Dec 2026', 'black')
    sub('hosted in the cloud by Deepmindz', 'hosted in the cloud account of the customer')
    sub('provided by Deepmindz', 'paid for by the customer')

    f = F['FR-010']
    setreq(f, 4, 'Background work (sending messages, reports, scheduled jobs) shall run through the cloud\'s queue and scheduling services so that it never slows the screens; logs and alerts shall be available to operations (the design of queues and caching on serverless services is OI-011).', 'Technology stack; Product owner, 25 Dec 2026', 'black')

    # ---- M002
    f = F['FR-011']
    f['title'] = 'Customer Registration, Sign-in and OTP'
    f['ov'] = ['A customer registers once with a mobile number and name, agrees to the consent notice, and proves the number with a one-time code (OTP) sent by text message. The platform then creates the customer\'s Customer ID. The customer arrives through the dealer\'s QR code, which links them to that dealer. The text message provider is supplied by the tenant and can be swapped.']
    f['expl'] = 'Customers should not need a password, an app or an ID that the dealer must look up. The customer scans the dealer\'s code, types a mobile number and name, agrees to a short notice and enters a code sent to the phone. That proves the number, creates the customer\'s own record and a Customer ID, and ties the customer to the dealer whose code was scanned. Next time the same number and a new code bring the customer back to the same progress. The text message service is a plug-in the manufacturer provides.'
    f['ex'] = 'Sunita scans the poster at a dealer, enters her number and name, agrees to the notice and types the code she receives. She is welcomed by name and starts the first stage. Next week she opens the programme on her phone, enters the same number and a new code, and carries on where she stopped.'
    setreq(f, 1, 'A customer shall register with a mobile number and name, accept the consent notice, and verify the number with a one-time code sent by text message; the platform shall then generate the Customer ID. Registration and sign-in shall work on the kiosk and on the phone.', 'MVP scope PDF; Product owner, 24 Dec 2026', 'black')
    setreq(f, 2, 'Codes shall expire after a short time, be single-use, and be limited in number of tries and of requests; the screen shall show a wrong code, an expired code and a wait before sending again.', 'Analyst', 'blue')
    setreq(f, 3, 'The text message provider shall be a connector chosen by the tenant (FR-052); the tenant provides it and pays for it.', 'Product owner, 24 Dec 2026', 'black')
    setreq(f, 4, 'The platform shall generate and keep the Customer ID; the tenant\'s daily Customer ID file is not needed in the MVP (FR-053 is a later feature).', 'MVP scope PDF; Product owner, 24 Dec 2026', 'black')
    setreq(f, 5, 'A returning customer shall sign in with the same mobile number and a new code and shall be recognised as the same person on any device.', 'Analyst', 'blue')
    setreq(f, 6, 'The customer shall be linked to the dealer whose QR code was scanned; the kiosk shall be registered against its dealer.', 'MVP scope PDF', 'black')
    f['table'] = {**f['table'], 'title': 'Screen Field Reference - Registration and Sign-in', 'rows': [['Mobile number', 'Text', 'Ten digits.'], ['Name', 'Text', 'As the customer wants to be addressed.'], ['Consent notice', 'Checkbox and text', 'Short notice with a link to the full text.'], ['Send code', 'Button', 'Sends the one-time code by text message.'], ['Code', 'Six boxes', 'Six digits, with a clear message when wrong or expired.'], ['Send again', 'Button', 'Available after a short wait.']]}
    sub('Customer ID file (FR-053)', 'Customer ID file (FR-053, later)')

    f = F['FR-012']
    f['ov'] = ['A kiosk is a shared screen in a public room. After 90 seconds without use it shows an "Are you still there?" notice for 20 seconds; if the customer does not answer, it closes the session and returns to the welcome screen so the next person cannot see the earlier customer\'s details. The customer can also end the session at once from the menu.']
    setreq(f, 1, 'The kiosk shall show an "Are you still there?" notice after 90 seconds of no touch or voice, for 20 seconds, with the choices "I\'m here" and "End session"; if there is no answer it shall sign the customer out.', 'MVP scope PDF; Product owner, 24-25 Dec 2026', 'black')
    setreq(f, 3, 'The idle time and the length of the notice shall be tenant settings (90 and 20 seconds by default) and apply in the same way on the phone unless the tenant sets a different time (FR-004).', 'Product owner, 25 Dec 2026', 'black')
    setreq(f, 4, 'The menu shall offer "Exit session", which ends the session at once in the same way as the idle timeout.', 'Product owner, 24 Dec 2026', 'black')

    f = F['FR-015']
    sub('At first sign-in', 'At registration')
    setreq(f, 1, 'At registration the platform shall show a short consent notice in the customer\'s language and record the choices made (learning record, messages, insight use) before the one-time code is sent.', 'Deck p.16, p.17; MVP scope PDF', 'black')

    # ---- M003
    f = F['FR-016']
    f['ov'] = ['The first Awareness module, shown as a run of safety tips: a picture, a heading and short text each, in the customer\'s language. In the MVP the tips are text and pictures.']
    setreq(f, 1, 'The module shall present safety tips as cards with a picture, a heading and short text, with a segmented progress bar ("Tip 1 of 9"), in the languages the tenant has switched on; videos are a later feature.', 'Sample screens; MVP scope PDF; Deck p.6', 'black')
    setreq(f, 3, 'Seeing every tip shall mark the module complete for that customer; a customer may skip a tip, but a skipped tip stays "not seen", and on the last tip the customer is offered to go back to the skipped ones before finishing.', 'Product owner, 24 Dec 2026', 'black')
    setreq(f, 4, 'Pictures made by AI shall carry the label "AI-generated picture".', 'Sample screens', 'black')
    setreq(f, 5, 'The buttons shall read "Continue" within a stage, "Next" to move to the next stage and "Finish" on the last tip.', 'Product owner, 24 Dec 2026', 'black')
    for fr in ('FR-017', 'FR-018', 'FR-019'):
        F[fr]['reqs'].append(R('In the MVP this module is shown as text and pictures inside the stages of the programme (FR-022); other formats are a later feature.', 'MVP scope PDF', 'black'))
    for fr in ('FR-020', 'FR-021'):
        F[fr]['reqs'].append(R('This module is a later feature and is not part of the MVP (text and pictures only in the MVP).', 'MVP scope PDF', 'black'))

    f = F['FR-022']
    f['title'] = 'Programme Stages, Progress and Completion'
    f['ov'] = ['The customer sees the programme as three stages, Awareness, Education and Assessment, each with its time (for example 2, 2 and 10 minutes). The nine modules sit inside the stages. Each stage is done, open or locked, and stages unlock one after another unless the tenant turns that off.']
    f['expl'] = 'Customers need to see how far they have got without a map of nine parts. The home screen shows three stage cards: Awareness, Education and Assessment, each with its time and a tick, a play sign or a lock. The nine modules sit inside the first two stages and the assessment is the third. The next stage opens when the one before it is finished, and the home screen always offers the next step.'
    f['ex'] = 'Meena opens the programme and sees Awareness ticked, Education open with a button "Start first lesson" and Assessment locked. When she finishes Education the third card opens with "Start Assessment".'
    setreq(f, 1, 'The platform shall show the programme as three stages (Awareness, Education, Assessment) with the time of each and its state (done, open, locked), with the nine modules inside the stages.', 'Sample screens; MVP scope PDF; Deck p.6', 'black')
    setreq(f, 2, 'A stage shall be complete only when every item in it has been seen or answered; skipped items stay open and are offered again before the stage is finished.', 'Product owner, 24 Dec 2026', 'black')
    setreq(f, 3, 'Completion shall feed the dealer and tenant reports (FR-042); reward tiers are a later feature (FR-033).', 'Deck p.7', 'black')
    setreq(f, 4, 'The home screen shall always offer the next step; stages shall unlock in order unless the tenant turns this off (FR-004).', 'Product owner, 24 Dec 2026', 'black')
    f['table'] = {**f['table'], 'title': 'Screen Field Reference - Home: Three Stages', 'rows': [['Assistant card', 'Card', 'Name, label "AI assistant", sound and expand.'], ['Stage card', 'Card', 'Stage name, time, state and button.'], ['Menu', 'Icon', 'Name, language, certificate and Exit session.'], ['Language switch', 'Switch', 'English or Hindi.']]}

    # ---- M004
    f = F['FR-023']
    sub('introduce itself as an AI assistant', 'be labelled as an AI assistant (the label and the assistant\'s name are tenant settings)')
    f['reqs'].append(R('The name and picture of the assistant and the "AI assistant" label shall be tenant settings (FR-004).', 'Product owner, 24-25 Dec 2026', 'black'))

    f = F['FR-024']
    f['ov'] = ['The customer asks a road-safety question by voice or text. Standard questions get the tenant\'s approved answer; other road-safety questions go to a language model that answers only from the tenant\'s approved content and labels the answer.']
    f['expl'] = 'Customers have questions the lessons do not cover: how to carry luggage, what a warning light means, how to ride in rain. They can ask in their own words, by speaking or typing. The assistant first looks for an approved answer written by the manufacturer\'s safety team. If there is none that fits, and the manufacturer has allowed it, a language model writes an answer using only the manufacturer\'s approved content and the answer is marked as an agent response. Anything outside road safety and the vehicle is politely declined.'
    f['ex'] = 'Sunita asks in Hindi how to ride in the rain. The assistant finds the approved answer and reads it aloud with subtitles. Her next question about a rare fault light has no approved answer; the assistant answers from the approved content, marks it "Agent response", and the question is saved for the safety team.'
    setreq(f, 2, 'The assistant shall first look for an approved answer; when none fits and the tenant has switched the fallback on, a language model shall answer using only the tenant\'s approved content (FR-026); otherwise it shall say it cannot help with that.', 'Product owner, 24-25 Dec 2026; Deck p.4, p.16', 'black')
    setreq(f, 3, 'Every question without an approved answer shall be recorded as unanswered (FR-026), whether or not the fallback answered it.', 'Deck p.4; Team features, section 6', 'black')
    setreq(f, 5, 'The assistant panel shall have a text box, a microphone, a sound switch and a close button; the conversation shall be cleared when the session ends.', 'Sample screens; Product owner, 24 Dec 2026', 'black')
    f['table'] = {**f['table'], 'rows': [['Microphone', 'Button', 'Speak the question.'], ['Text box', 'Text', 'Type the question.'], ['Answer', 'Text and voice', 'The approved answer, or an answer marked "Agent response".'], ['Sound switch', 'Toggle', 'Voice on or off; subtitles stay on.']]}

    f = F['FR-025']
    sub('Speech services shall be supplied by Deepmindz and mapped per tenant (FR-005)', 'Speech services shall be paid for by the tenant, with its keys, and mapped per tenant (FR-005)')
    sub('Speech services are supplied by Deepmindz and chosen per tenant.', 'Speech services are paid for by the tenant and chosen per tenant.')
    sub('The speech services are provided by Deepmindz', 'The speech services are paid for by the manufacturer')

    f = F['FR-026']
    f['title'] = 'Answer Safety Rules, Language-model Fallback and Unanswered Questions'
    f['ov'] = ['Rules that keep the assistant safe, the language-model fallback with its guardrails, and a record of the questions it could not answer from the approved answers so that the tenant can add answers.']
    f['expl'] = 'A safety assistant that guesses is dangerous. The rules are: use an approved answer when there is one; if there is none and the manufacturer has switched the fallback on, answer only from the manufacturer\'s approved content and only about road safety and the vehicle; say plainly when it cannot help; never recommend anything unsafe; never push a sale. Fallback answers are marked "Agent response", logged with the question and flagged for the safety team. Every question without an approved answer is saved, without the customer\'s name, so the safety team can add a good approved answer.'
    f['ex'] = 'Several riders ask how to carry a gas cylinder on a scooter. No approved answer exists. The assistant answers only from the approved content or says it cannot advise on that, marks the reply "Agent response", and the question appears in the review list. The safety team writes an approved answer and publishes it; next time that answer is used.'
    setreq(f, 1, 'The assistant shall use the approved answer when there is one; when there is none and the tenant has switched the fallback on, a language model may answer, and it shall never guess or invent safety advice.', 'Deck p.16; Product owner, 25 Dec 2026', 'black')
    setreq(f, 2, 'Every question without an approved answer shall be recorded, with the dealer and date but without personal details, and shown to the content owner (FR-046) and, later, the dealer console (FR-040).', 'Team features, section 6; Deck p.8', 'black')
    setreq(f, 3, 'An answer audit before launch shall check that at least 98 percent of sampled answers, including fallback answers, are correct and none is unsafe.', 'Deck p.11, p.15; Product owner, 25 Dec 2026', 'black')
    setreq(f, 4, 'Each answer given shall be logged with the question, the version of the approved answer or the model used, for audit.', 'Analyst; Product owner, 25 Dec 2026', 'black')
    setreq(f, 5, 'The language model shall answer only about road safety and the vehicle, use only the tenant\'s approved content as its source and not its general knowledge, and decline everything else.', 'Product owner, 25 Dec 2026 (guardrails, grounding)', 'black')
    setreq(f, 6, 'A fallback answer shall carry a label, "Agent response" by default, that the tenant can change; the assistant itself stays labelled "AI assistant" by default.', 'Product owner, 25 Dec 2026 (labelling)', 'black')
    setreq(f, 7, 'The tenant shall be able to switch the fallback on or off, and a usage limit per tenant shall apply (FR-006); when it is off or the limit is reached the assistant shall answer only from approved answers.', 'Product owner, 25 Dec 2026', 'black')
    setreq(f, 8, 'Fallback answers shall be flagged for the safety team to review, and a reviewed answer can be marked unsafe or made an approved answer.', 'Product owner, 25 Dec 2026 (logging and review)', 'black')
    setreq(f, 9, 'Hero\'s deck says the assistant never guesses; Hero has to accept the fallback with these guardrails (OI-009, Q-024).', 'Product owner, 25 Dec 2026', 'black')

    # ---- M005
    f = F['FR-027']
    f['ov'] = ['An Assessment stage: a quiz of 10 questions in the style of the learner\'s test, from the tenant\'s own question bank. There is no timer in the MVP.']
    f['expl'] = 'The quiz checks what the customer has taken in. It has ten questions with three choices each, like the written driving test. The questions come from the manufacturer\'s own question bank, so the sample questions will be replaced by the manufacturer\'s real ones, and the pass mark is set by the manufacturer. A customer may skip a question and come back to it before pressing Submit; a skipped question counts as wrong. At the end the customer sees the score and whether they passed.'
    f['ex'] = 'Anil starts the quiz and sees question 1 of 10. He skips one, answers nine, goes back to the skipped one before Submit and sees 8 out of 10 and "Passed".'
    setreq(f, 1, 'The quiz shall have 10 questions in learner\'s-test style, drawn from the tenant\'s question bank; the questions and answers are configurable per tenant and the customer supplies the real content (sample content only in the MVP).', 'Product owner, 24 Dec 2026; MVP scope PDF', 'black')
    setreq(f, 2, 'The number of questions and the pass mark shall be tenant settings (FR-004); there is no timer in the MVP.', 'Product owner, 24 Dec 2026', 'black')
    setreq(f, 3, 'If the tenant switches it on, the customer shall see after each question whether the answer was right, with a short reason; this is off by default. The selected answer is shown in a neutral colour until it is checked.', 'Product owner, 25 Dec 2026; Sample screens', 'black')
    setreq(f, 5, 'A customer may skip any question; a skipped question counts as wrong, can be answered before Submit, and a review screen shall show the skipped ones.', 'Product owner, 24 Dec 2026', 'black')
    f['table'] = {**f['table'], 'rows': [['Question', 'Text and options', 'Multiple choice, three options.'], ['Progress', 'Bar', 'Question number of total.'], ['Skip and Next', 'Buttons', 'Skip is allowed; the last question shows Submit.'], ['Review', 'List', 'Skipped questions before Submit.']]}

    f = F['FR-029']
    setreq(f, 2, 'The results screen shall show the score out of the total, "Passed" or not passed, and offer "View certificate" or "Try again"; areas to improve are a later feature.', 'MVP scope PDF; Sample screens', 'black')

    f = F['FR-030']
    f['ov'] = ['A certificate earned on passing all three stages. It carries a signed code, a serial number and a QR code that opens a public check page. By default it is called the Safety Ready certificate; the tenant can change the name.']
    setreq(f, 1, 'The platform shall issue the certificate only when the customer has completed all three stages and passed the assessment, once per customer.', 'MVP scope PDF; Deck p.7', 'black')
    setreq(f, 2, 'Each certificate shall carry a signed code, a serial number and a QR code that opens a public page saying whether it is valid; a forged or altered code is rejected.', 'Deck p.7; Product owner, 25 Dec 2026', 'black')
    setreq(f, 3, 'The name (default "Safety Ready certificate"), wording, logo and design shall come from the tenant\'s settings; it shall show the learner\'s name, the completion date and the dealer.', 'Product owner, 24 Dec 2026; Sample screens', 'black')
    setreq(f, 4, 'The customer shall be able to view the certificate, download it as a PDF and, if not yet earned, see what is still to do.', 'MVP scope PDF', 'black')

    f = F['FR-031']
    f['title'] = 'Certificate Sharing'
    f['ov'] = ['The customer can share the certificate through the phone\'s own sharing options or by showing its QR code. Delivery through the tenant\'s WhatsApp channel is a later feature.']
    f['expl'] = 'A certificate is more useful when it can be shared with family. In the MVP the customer taps Share and chooses any app on the phone, or shows the QR code on the certificate. Sending through the manufacturer\'s own WhatsApp business channel comes later, because it needs the manufacturer\'s channel details and the customer\'s agreement.'
    f['ex'] = 'After passing, Sunita taps "Share certificate", picks her family chat and sends it. Later, when the manufacturer\'s WhatsApp channel is connected, the same button can also send it from the manufacturer\'s channel.'
    setreq(f, 1, 'The customer shall be able to share the certificate through the phone\'s sharing options and by its QR code.', 'MVP scope PDF; Product owner, 24 Dec 2026', 'black')
    setreq(f, 2, 'Later, messages shall go through the tenant\'s WhatsApp channel as a connector (FR-052) and only with the customer\'s consent (FR-015).', 'Deck p.18; Product owner, 24 Dec 2026', 'black')

    # ---- M009
    for fr in ('FR-045', 'FR-046'):
        F[fr]['reqs'].append(R('All lessons, quiz questions, approved answers and vehicle data are configurable per tenant and come from the customer or its agency; Deepmindz provides the loading template and loads only sample content for the MVP.', 'Product owner, 24 Dec 2026', 'black'))
    # ---- M010
    F['FR-052']['reqs'].append(R('In the MVP only two connectors are needed: the text message service for one-time codes and the speech and answer services; the others are later.', 'Product owner, 24 Dec 2026', 'black'))
    F['FR-053']['reqs'].append(R('The customer file is not needed in the MVP because customers register themselves (FR-011).', 'MVP scope PDF', 'black'))

    # ---- release note on every feature
    for fr, (label, det) in REL.items():
        F[fr]['ov'].insert(0, f'Note: Release - {label}.' + (' ' + det if det else ''))
    # the layman view must not repeat old statements
    if miss: print('CHANGES: texts not found ->', miss)


# ---------------------------------------------------------------- the rest of the document
def intro(m):
    i = m.d['intro']
    i['notes'].append('Note: Version 0.3 (Fri, 25 Dec 2026) incorporates the MVP scope shared with Hero, the sample screens made by the team and the decisions of 24 and 25 December. Each feature says whether it is in the MVP, after 10 January or in a later phase. The earlier features are kept so that nothing agreed is lost.')
    i['scope'] = ['In scope, MVP (loaded with content before 10 January 2027): self-registration with a mobile number and a one-time code, consent, the generated Customer ID and the link to the dealer by QR; three stages (Awareness, Education, Assessment) of lessons in text and pictures, in English and Hindi; the AI assistant with voice, standard answers and a language-model fallback; a 10-question quiz with the score and pass or fail; the Safety Ready certificate to view, download as PDF and share; the kiosk and phone with idle logout; the tenant-ready, white-label platform and its internal API. Content and settings are loaded into the database until the administration screens exist.',
                  'After 10 January: the tenant administration portal (settings, content, quiz, assistant review, branding, dealers, customers, usage).',
                  'Later phases: rewards, coupons, loyalty points, the dealer console, the WhatsApp channel, the hazard perception check, the awareness check, the interactive vehicle and videos, the customer file, the public API for outside parties, the platform-owner screens, and Phases 2 and 3 of the deck (games, more regions, riding simulator).',
                  'First rollout (Hero): five large dealers with Drive Safe screens and fifteen small dealers with QR codes, all in Gurugram, with five control dealers that are only measured.']


def defs(D):
    out = []
    for t, mean in D:
        if t == 'Customer ID': mean = 'The number the platform creates for each customer when they register. It is kept with their progress.'
        if t == 'Assistant (Ask Me Anything)': mean = 'The part of the programme that answers a customer\'s road-safety question by voice or text, from approved answers first and then, if the manufacturer allows it, from a language model that uses only approved content.'
        if t == 'Phase': mean = 'The MVP is the first release, with content loaded before 10 January 2027. The administration portal follows after 10 January. Later phases add rewards, the dealer console and more.'
        if t == 'Reward tier': mean = 'One of three stages of rewards (a later feature), each with a reward the tenant defines.'
        out.append((t, mean))
    out += [('Stage', 'One of the three steps the customer sees: Awareness, Education and Assessment. The nine modules sit inside them.'),
            ('Agent response', 'The label on an answer written by the language model instead of taken from the approved answers. The tenant can change the wording.'),
            ('MVP', 'The first release: the smallest version that a customer can use from registration to certificate.')]
    return out


def actors(ACT):
    out = []
    for r in ACT:
        r = list(r)
        if r[0] == 'A6': r[3] = 'The vehicle buyer who registers with a mobile number and a one-time code and uses the programme on the kiosk or the phone.'
        out.append(tuple(r))
    return out


def screens(SCR):
    out = []
    for i, n, mod, pu, fr in SCR:
        if i == 'S07': n, pu = 'Welcome and Sign-in', 'The customer\'s welcome, registration (mobile number, name, consent) and one-time code.'
        if i == 'S08': pu = 'The three stages, progress and next step.'
        if i == 'S11': n = 'Quiz and Results'
        if i == 'S12': n = 'Certificate'
        if i == 'S11': pu = 'The quiz and its results (the hazard check is later).'
        if i == 'S12': pu = 'The certificate, its sharing and its check page (coupons are later).'
        out.append((i, n, mod, pu, fr))
    return out


def ints(INT):
    out = []
    for r in INT:
        r = list(r)
        if r[0] == 'I01': r[1] = 'Text message service (tenant-provided and paid)'
        if r[0] == 'I02': r[1] = 'WhatsApp channel (tenant-provided, later)'
        if r[0] == 'I03': r[1] = 'Loyalty programme (Hero GoodLife first, later)'
        if r[0] == 'I04': r[1] = 'Tenant customer file (later)'
        if r[0] == 'I05': r[1] = 'Speech and answer services (tenant-paid, provider keys from the tenant)'
        out.append(tuple(r))
    return out


def issues(OI):
    out = []
    for r in OI:
        r = list(r)
        if r[0] == 'OI-004': r[2] = 'Closed by the decision of 24 Dec 2026: customers register themselves and the platform creates the Customer ID. Whether the daily customer file returns in a later phase is open. Bears on FR-011 and FR-053.'; r[1] = 'Low'
        if r[0] == 'OI-006': r[2] = 'Later phase: whether a coupon may be redeemed at any dealer of the tenant or only where it was issued (Q-002).'; r[1] = 'Low'
        if r[0] == 'OI-002': r[2] = 'The pair of answer engine and speech service for the MVP (OpenAI or Gemini, and Azure speech, as the MVP scope names) is to be named and the tenant supplies the keys. Bears on FR-005 and FR-025.'
        if r[0] == 'OI-001': r[2] = 'The way tenants are kept apart for later tenants (shared platform with separate data, or an own environment for a tenant that pays for it) is decided in the design stage; Hero runs in its own AWS account. The rule that tenants are isolated is fixed. Bears on FR-001, FR-008 and FR-009.'
        out.append(tuple(r))
    return out


def actions(AIS):
    return AIS + [('AI-006', 'Send the AWS account details and access, the three domains, the expected number of users and the text message service details', 'Hero MotoCorp - to be named', '', 'MVP scope PDF'),
                  ('AI-007', 'Provide the answer-engine and speech keys and pay for them (OpenAI or Gemini, Azure speech)', 'Hero MotoCorp - to be named', '', 'Product owner, 24 Dec 2026'),
                  ('AI-008', 'Send the final lessons, the 10 quiz questions, the Hindi texts, the logos, brand guidelines and font from Hero\'s agency, using the template from Deepmindz', 'Hero MotoCorp - to be named', '', 'MVP scope PDF'),
                  ('AI-009', 'Confirm the final user flow and the MVP scope list, and accept the language-model fallback', 'Hero MotoCorp - to be named', '', 'MVP scope PDF; Product owner, 25 Dec 2026'),
                  ('AI-010', 'Provide the content-loading template and load the sample content before 10 January', 'Deepmindz presales', '10 Jan 2027', 'Product owner, 24 Dec 2026')]


def queries(Q):
    def q(start):
        for x in Q:
            if x['question'].startswith(start): return x
        raise KeyError(start)
    q('Which text message provider')['answer'] = 'The tenant provides the SMS provider and pays for it (24 Dec 2026).'
    q('What should happen when a customer comes to the kiosk')['answer'] = 'Customers register themselves with a mobile number and a one-time code, and the platform generates the Customer ID. The daily file is not needed for the MVP (24 Dec 2026).'
    q('Is it acceptable for Hero')['answer'] = 'The customer pays for all the cloud environments (24 Dec 2026); for Hero, in its own AWS account on serverless services (25 Dec 2026).'
    q('Who supplies the speech and answer services')['answer'] = 'The customer pays for all providers and keys (24 Dec 2026). Earlier answer (15 Dec: provided by Deepmindz) is replaced.'
    q('What pass marks should apply')['answer'] = 'No timer in the MVP; the pass mark is a tenant setting and Hero sets the value; skip is allowed on lessons and questions (24 Dec 2026). The hazard check is a later feature.'
    q('Is a live link')['answer'] = 'None of the later items (daily file, dealer-system link) is required now (24 Dec 2026).'
    Q += [dict(module='M004', fr_ids=['FR-026', 'FR-024'], oi='OI-009', source='Product owner, 25 Dec 2026',
               question='The platform will send questions without a standard answer to a language model that answers only from approved content, only about road safety and the vehicle, labelled "Agent response", with logging, review and a usage limit. Hero\'s deck says the assistant never guesses. Does Hero accept this?',
               suggestion='We have assumed Hero accepts it with these guardrails, and that Hero can switch it off for its tenant.', answer=None),
          dict(module='M001', fr_ids=['FR-008', 'FR-010'], oi='OI-010', source='MVP scope PDF',
               question='Please send the details of the AWS account in which the platform will run (the customer pays), the three domains or subdomains (API, customer portal, admin), and the expected number of users.',
               suggestion='We have assumed Hero\'s own AWS account, serverless services, one address per tenant, and a start with the Gurugram pilot volumes.', answer=None),
          dict(module='M004', fr_ids=['FR-005', 'FR-025'], oi='OI-002', source='MVP scope PDF',
               question='Which answer engine (OpenAI or Gemini) and which speech service (Azure) will be used, and who will hold the keys? The customer pays.',
               suggestion='We have assumed OpenAI or Gemini for answers and Azure for speech and text, with keys supplied by Hero and kept in the platform\'s secrets store.', answer=None),
          dict(module='M009', fr_ids=['FR-045', 'FR-046', 'FR-027'], oi='OI-012', source='MVP scope PDF',
               question='By what date will Hero or its agency send the final lessons, the 10 quiz questions, the Hindi texts, the approved answers, logos, brand guidelines and font, and what pass mark applies?',
               suggestion='We have assumed the content comes through the template from Deepmindz in time for the load before 10 January, and a pass mark of 7 out of 10 until Hero says otherwise.', answer=None),
          dict(module='M002', fr_ids=['FR-011', 'FR-007'], oi='', source='MVP scope PDF',
               question='Please confirm the final end-to-end user flow (welcome, registration, one-time code, three stages, assistant, quiz, certificate, exit) and the MVP scope list.',
               suggestion='We have assumed the flow in the sample screens and the MVP scope PDF, with the changes recorded in this version.', answer=None)]
    return Q


NEW_OI = [('OI-009', 'High', 'Hero has to accept the language-model fallback because its deck says the assistant never guesses; the guardrails are in FR-026 (Q-024).', 'Hero MotoCorp - to be named', '06'),
        ('OI-010', 'High', 'Whose cloud account runs the platform and what a later tenant gets (own environment or shared) are not final; for Hero the customer\'s own AWS account and the customer pays (FR-008).', 'Deepmindz presales', '06'),
        ('OI-011', 'Medium', 'On serverless services the background work, the caching and the streaming voice need their own design (queues and the cache of the stack, long voice sessions). To be settled in the design stage. Bears on FR-010 and FR-025.', 'Deepmindz presales', '06'),
        ('OI-012', 'Medium', 'The pass mark, the real lessons, the 10 quiz questions, the Hindi texts and the approved answers come from Hero or its agency; the date by which they are sent is open (Q-027).', 'Hero MotoCorp - to be named', '06'),
        ('OI-013', 'Medium', 'The first release of the administration portal after 10 January: whether it is all 15 screens in the system design inventory or only content, quiz and branding.', 'Deepmindz presales', '06')]


def finish(m):
    for i, pr, d, ow, se in NEW_OI:
        m.add_issue({'id': i, 'priority': pr, 'description': d, 'owner': ow, 'session': se})
    m.add_session({'id': '06', 'kind': 'document', 'date': S6, 'meeting_date': S6, 'span': 'MVP scope, sample screens and the decisions of 24 and 25 December',
                   'source': 'Hero Project - Safety Ready Programme.pdf (MVP scope shared with the customer); sample screens by the team (19 pictures); decisions document v0.4 (answers of the product owner); system design v0.1',
                   'speakers': 'Product owner, Deepmindz; Deepmindz presales'})
    m.bump_version('06', 'MVP and later-phase split; self-registration with generated Customer ID; three stages; skip rules, no quiz timer, Safety Ready certificate with check page; idle notice; language-model fallback with guardrails; white label per tenant; serverless AWS paid by the customer; sharing by phone options; new open issues OI-009 to OI-013 and queries Q-024 to Q-028.', date=S6)
