# Sub-tasks · US-CUS04-012 Customer asks by typing or speaking and is told clearly when the input cannot be used

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS04-012** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS04-012 Customer asks by typing or speaking and is told clearly when the input cannot be used |
| Epic | EPIC-CUS-04 (Avatar card and conversation window) |
| Layer | Front end |
| Story size | High |
| Built from | LLD-EPIC-CUS-04-avatar-card-window-v0.1.md, slice 12; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 8 |
| Acceptance criteria | 13 (2 security) |
| Contracts | API-AST-03, API-AST-04 |
| Items decided later (TBD) | TBD-CUS04-05 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an end-to-end test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS04-012-01 | AC-CUS-10-15 | Given the customer taps the microphone, when the browser asks, then the platform asks for the microphone, captures the speech, and shows the spoken text in the transcript as the customer's question before answering it; the state line says 'Listening'. | TC-CUS04-012-J01 | TC-CUS04-012-E01 | ST-CUS04-012-FE-01 |
| {blue}AC-US-CUS04-012-02{/blue} | AC-CUS-10-16 | {blue}Given the customer asks by voice or by text, when the language is English, Hindi or Hinglish, then the question is accepted; the chat component returns the answer in the customer's language (Hinglish handling: open point P-3).{/blue} | TC-CUS04-012-J02 | TC-CUS04-012-E02 | ST-CUS04-012-FE-01 |
| AC-US-CUS04-012-03 | AC-CUS-10-17 | Given the customer has sent a question, when the platform waits for the chat component, then the question stays visible in the transcript, the text box and microphone do not accept a second question, and only one answer video plays at a time. | TC-CUS04-012-J03 | TC-CUS04-012-E03 | ST-CUS04-012-FE-01 |
| AC-US-CUS04-012-04 | AC-CUS-10-31 | Given the browser or device refuses the microphone, when the customer taps it, then the avatar says how to allow the microphone or invites the customer to type, and the text box stays ready. | TC-CUS04-012-J04 | TC-CUS04-012-E04 | ST-CUS04-012-FE-01 |
| AC-US-CUS04-012-05 | AC-CUS-10-32 | Given the device has no microphone, when the window opens, then the microphone button shows as not available (a different message from a blocked microphone) and the text box stays ready. | TC-CUS04-012-J05 | TC-CUS04-012-E05 | ST-CUS04-012-FE-01 |
| AC-US-CUS04-012-06 | AC-CUS-10-33 | Given the speech is empty or unclear, when the speech is turned into text, then the avatar asks the customer to repeat or type and nothing is answered. | TC-CUS04-012-J06 | TC-CUS04-012-E06 | ST-CUS04-012-FE-01 |
| AC-US-CUS04-012-07 | AC-CUS-10-34 | Given the microphone hears nothing, or the customer sends an empty text box, when the customer sends, then nothing is sent as a question, the avatar says so and asks again, and the microphone returns to ready. | TC-CUS04-012-J07 | TC-CUS04-012-E07 | ST-CUS04-012-FE-01 |
| AC-US-CUS04-012-08 | AC-CUS-10-35 | Given the words are in a language the programme does not offer, or cannot be read as words, when the question is checked, then the avatar says it did not understand and names the languages it understands (English and Hindi). | TC-CUS04-012-J08 | TC-CUS04-012-E08 | ST-CUS04-012-FE-01 |
| AC-US-CUS04-012-09 | AC-CUS-10-36 | Given the customer types, when the text reaches the tenant's character limit (300 by default), then the text box stops, shows 'x of 300 characters' near the limit, pasted text is cut at the limit and the avatar asks the customer to keep the question short. | TC-CUS04-012-J09 | TC-CUS04-012-E09 | ST-CUS04-012-FE-01 |
| AC-US-CUS04-012-10 | AC-CUS-10-37 | Given the customer speaks, when the speech reaches the tenant's time limit (30 seconds by default), then listening stops, nothing is sent and the avatar asks for a shorter question. | TC-CUS04-012-J10 | TC-CUS04-012-E10 | ST-CUS04-012-FE-01 |
| AC-US-CUS04-012-11 | AC-CUS-10-38 | Given a voice conversation has run about 4 minutes 30 seconds of the tenant's length (5 minutes by default), when about 30 seconds remain, then the avatar says so and a counter shows the time left; at zero the microphone is switched off and typing and New chat still work. | TC-CUS04-012-J11 | TC-CUS04-012-E11 | ST-CUS04-012-FE-01 |
| AC-US-CUS04-012-12 | AC-SEC-CUS-10-03 | Given a typed question that is empty or longer than the limit, when the server refuses it naming the field, then the screen shows the avatar's message and nothing is answered. | TC-CUS04-012-S01 (security) | - | ST-CUS04-012-FE-01 |
| AC-US-CUS04-012-13 | AC-SEC-CUS-10-04 | Given a typed or spoken question or an answer that contains markup or script, when it is shown in the transcript, then it is shown as text and does not run. | TC-CUS04-012-S02 (security) | - | ST-CUS04-012-FE-01 |

| Contract | Contract check | Card |
|---|---|---|
| API-AST-03 | TC-CUS04-012-C03 | ST-CUS04-012-FE-01 |
| API-AST-04 | TC-CUS04-012-C04 | ST-CUS04-012-FE-01 |

The UX cases (one per state of the screen, at 390 px and 1440 px, English and Hindi) are owned by card ST-CUS04-012-FE-01:

| UX case | Screen and state | HF page |
|---|---|---|
| UX-CUS-10-listening | CUS-10 listening | HF-CUS-10-avatar-conversation-window.html#listening |
| UX-CUS-10-microphone-blocked | CUS-10 microphone blocked / no microphone / speech not clear | HF-CUS-10-avatar-conversation-window.html#microphone-blocked |
| UX-CUS-10-typed-question-too-long | CUS-10 empty / typed too long / spoken too long | HF-CUS-10-avatar-conversation-window.html#typed-question-too-long |
| UX-CUS-10-another-language-or-unreadable | CUS-10 another language or unreadable | HF-CUS-10-avatar-conversation-window.html#another-language-or-unreadable |
| UX-CUS-10-voice-time-almost-over | CUS-10 voice time almost over | HF-CUS-10-avatar-conversation-window.html#voice-time-almost-over |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| OutputEncoder | ST-PLT01-003-FE-01 | ST-CUS04-012-FE-01 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-CUS04-012-FE-01 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| WindowStateMachine | ST-CUS04-010-FE-08 | ST-CUS04-012-FE-03 |

## 4. Work order (test first)

Start with card ST-CUS04-012-FE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS04-012-FE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS04-012-IN-01 | supporting unit test | AskInputUxSpec: run |
| 2 | ST-CUS04-012-FE-06 | supporting unit test | askSchema: (zod: text length from the window limits, language) |
| 3 | ST-CUS04-012-FE-07 | supporting unit test | InputText: (text, both languages) |
| 4 | ST-CUS04-012-FE-05 | supporting unit test | AskClient: askText, askSpeech |
| 5 | ST-CUS04-012-FE-03 | supporting unit test | useAsk: useAsk |
| 6 | ST-CUS04-012-FE-04 | supporting unit test | useVoiceCapture: start, stop, release |
| 7 | ST-CUS04-012-FE-01 | TC-CUS04-012-E01, TC-CUS04-012-J01, TC-CUS04-012-E02, TC-CUS04-012-J02, TC-CUS04-012-E03, TC-CUS04-012-J03, TC-CUS04-012-E04, TC-CUS04-012-J04, TC-CUS04-012-E05, TC-CUS04-012-J05, TC-CUS04-012-E06, TC-CUS04-012-J06, TC-CUS04-012-E07, TC-CUS04-012-J07, TC-CUS04-012-E08, TC-CUS04-012-J08, TC-CUS04-012-E09, TC-CUS04-012-J09, TC-CUS04-012-E10, TC-CUS04-012-J10, TC-CUS04-012-E11, TC-CUS04-012-J11, TC-CUS04-012-S01, TC-CUS04-012-S02, TC-CUS04-012-C03, TC-CUS04-012-C04 | AskBox: render, onSubmit |
| 8 | ST-CUS04-012-FE-02 | supporting unit test | MicrophoneButton: render, onPress |

## 5. The sub-tasks

### ST-CUS04-012-FE-01 AskBox

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `frontend/src/features/assistant/components/AskBox/AskBox.tsx` (new). Test file: `frontend/src/features/assistant/components/AskBox/AskBox.test.tsx`. |
| Classes and methods | AskBox: render, onSubmit |
| What to do | **Call StrictValidationPipe** (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) for control A03; do not rebuild it.<br>**Call OutputEncoder** (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) for control A03; do not rebuild it.<br>`render`: A text box with the limit from the window answer, a Send button and the MicrophoneButton; the label and the messages come from UseText.<br>`onSubmit`:<br>1. Check the text against askSchema with the limits read from the window answer (never typed in the screen).<br>2. The server's refusal (422) names the field and the screen shows the avatar's message; nothing is answered.<br>3. useAsk sends one Idempotency-Key for the action and disables sending until the answer arrives.<br>4. Echo the typed text through OutputEncoder.render.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | askSchema (ST-CUS04-012-FE-06); useAsk (ST-CUS04-012-FE-03); AskClient.askText (ST-CUS04-012-FE-05); StrictValidationPipe.transform (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01); OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01); MicrophoneButton (ST-CUS04-012-FE-02) |
| Test first | Cases TC-CUS04-012-C03, TC-CUS04-012-C04, TC-CUS04-012-E01, TC-CUS04-012-E02, TC-CUS04-012-E03, TC-CUS04-012-E04, TC-CUS04-012-E05, TC-CUS04-012-E06, TC-CUS04-012-E07, TC-CUS04-012-E08, TC-CUS04-012-E09, TC-CUS04-012-E10, TC-CUS04-012-E11, TC-CUS04-012-J01, TC-CUS04-012-J02, TC-CUS04-012-J03, TC-CUS04-012-J04, TC-CUS04-012-J05, TC-CUS04-012-J06, TC-CUS04-012-J07, TC-CUS04-012-J08, TC-CUS04-012-J09, TC-CUS04-012-J10, TC-CUS04-012-J11, TC-CUS04-012-S01, TC-CUS04-012-S02. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/src/features/assistant/components/AskBox/AskBox.tsx` |
| OWASP | A03 · AC-SEC-CUS-10-03; AC-SEC-CUS-10-04 · The server's refusal of an empty or long question is shown as the avatar's message; A typed question that holds markup is shown as text |
| HF reference | HF-CUS-10-avatar-conversation-window.html; states listening, microphone-blocked, typed-question-too-long, another-language-or-unreadable, voice-time-almost-over; blocks CUS-10 empty / typed too long / spoken too long; UX cases UX-CUS-10-listening, UX-CUS-10-microphone-blocked, UX-CUS-10-typed-question-too-long, UX-CUS-10-another-language-or-unreadable, UX-CUS-10-voice-time-almost-over |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS04-012-C03, TC-CUS04-012-C04, TC-CUS04-012-E01, TC-CUS04-012-E02, TC-CUS04-012-E03, TC-CUS04-012-E04, TC-CUS04-012-E05, TC-CUS04-012-E06, TC-CUS04-012-E07, TC-CUS04-012-E08, TC-CUS04-012-E09, TC-CUS04-012-E10, TC-CUS04-012-E11, TC-CUS04-012-J01, TC-CUS04-012-J02, TC-CUS04-012-J03, TC-CUS04-012-J04, TC-CUS04-012-J05, TC-CUS04-012-J06, TC-CUS04-012-J07, TC-CUS04-012-J08, TC-CUS04-012-J09, TC-CUS04-012-J10, TC-CUS04-012-J11, TC-CUS04-012-S01, TC-CUS04-012-S02). The security test TC-CUS04-012-S01 of AC-SEC-CUS-10-03 passes, and `@owasp A03 AC-SEC-CUS-10-03` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS04-012-S02 of AC-SEC-CUS-10-04 passes, and `@owasp A03 AC-SEC-CUS-10-04` is in the class block of the pseudo-code; the class is not marked built before. The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-012-FE-02 MicrophoneButton

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/assistant/components/MicrophoneButton/MicrophoneButton.tsx` (new). Test file: `frontend/src/features/assistant/components/MicrophoneButton/MicrophoneButton.test.tsx`. |
| Classes and methods | MicrophoneButton: render, onPress |
| What to do | `render`: Show Start, Stop and the countdown while listening (useVoiceCapture); blocked and missing microphone show the avatar's message and typing stays available.<br>`onPress`: Start listening with useVoiceCapture.start; a second press or the tenant's listening limit stops it and sends the clip once. |
| Depends on | none (can start at once) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CUS04-012. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/src/features/assistant/components/MicrophoneButton/MicrophoneButton.tsx` |
| HF reference | HF-CUS-10-avatar-conversation-window.html; states listening, microphone-blocked, typed-question-too-long, another-language-or-unreadable, voice-time-almost-over; blocks CUS-10 listening; CUS-10 microphone blocked / no microphone / speech not clear; CUS-10 voice time almost over; UX cases UX-CUS-10-listening, UX-CUS-10-microphone-blocked, UX-CUS-10-typed-question-too-long, UX-CUS-10-another-language-or-unreadable, UX-CUS-10-voice-time-almost-over |
| Date rule | Compare dates and times only through the shared day helper; test with the clock at 23:00 local time and at the exact limit. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-012-FE-03 useAsk

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/assistant/hooks/useAsk.ts` (new). Test file: `frontend/src/features/assistant/hooks/useAsk.test.ts`. |
| Classes and methods | useAsk: useAsk |
| What to do | `useAsk`:<br>1. Use AskClient.askText or askSpeech with one Idempotency-Key for the action; keep the key until the answer arrives.<br>2. Disable sending until the answer arrives so that a double tap sends once; move WindowStateMachine to thinking, then to the answer or refusal. |
| Depends on | AskClient.askText (ST-CUS04-012-FE-05); WindowStateMachine (ST-CUS04-010-FE-08) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-CUS04-012. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/src/features/assistant/hooks/useAsk.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-10-avatar-conversation-window.html; UX-CUS-10-listening, UX-CUS-10-microphone-blocked, UX-CUS-10-typed-question-too-long, UX-CUS-10-another-language-or-unreadable, UX-CUS-10-voice-time-almost-over) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-012-FE-04 useVoiceCapture

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/assistant/hooks/useVoiceCapture.ts` (new). Test file: `frontend/src/features/assistant/hooks/useVoiceCapture.test.ts`. |
| Classes and methods | useVoiceCapture: start, stop, release |
| What to do | `start`:<br>1. Ask the browser for the microphone; when it is blocked or missing return the state microphone-blocked or no-microphone (typing stays available).<br>2. Start the timer; stop at the tenant's listening limit.<br>`stop`: Stop the recorder and send the clip once to AskClient.askSpeech; keep nothing of the clip afterwards.<br>`release`: Release the microphone on Close and on New chat; send the clip once to AskClient.askSpeech; stop at the listening limit. |
| Depends on | AskClient.askSpeech (ST-CUS04-012-FE-05) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-CUS04-012. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/src/features/assistant/hooks/useVoiceCapture.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-10-avatar-conversation-window.html; UX-CUS-10-listening, UX-CUS-10-microphone-blocked, UX-CUS-10-typed-question-too-long, UX-CUS-10-another-language-or-unreadable, UX-CUS-10-voice-time-almost-over) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-012-FE-05 AskClient

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/assistant/services/ask.service.ts` (new). Test file: `frontend/src/features/assistant/services/ask.service.test.ts`. |
| Classes and methods | AskClient: askText, askSpeech |
| What to do | `askText`: POST through ApiClient to API-AST-03 with the text, the language and one Idempotency-Key per action; map 422, 429 and 503 to the avatar's message.<br>`askSpeech`: POST the clip once through ApiClient to API-AST-04 with the language and one Idempotency-Key; map 413, 422, 429 and 503 to the avatar's message. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the call goes through ApiClient with the right method, address and body; answers map to the contract. No case id of its own: it carries US-CUS04-012. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/src/features/assistant/services/ask.service.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-10-avatar-conversation-window.html; UX-CUS-10-listening, UX-CUS-10-microphone-blocked, UX-CUS-10-typed-question-too-long, UX-CUS-10-another-language-or-unreadable, UX-CUS-10-voice-time-almost-over) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-012-FE-06 askSchema

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/assistant/schemas/askSchema.ts` (new). Test file: `frontend/src/features/assistant/schemas/askSchema.test.ts`. |
| Classes and methods | askSchema: (zod: text length from the window limits, language) |
| What to do | 1. LLD says: (zod: text length from the window limits, language)<br>2. Per the LLD slice 12: (zod: text length from the window limits, language) |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): good and bad values with the exact field messages. No case id of its own: it carries US-CUS04-012. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/src/features/assistant/schemas/askSchema.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-10-avatar-conversation-window.html; UX-CUS-10-listening, UX-CUS-10-microphone-blocked, UX-CUS-10-typed-question-too-long, UX-CUS-10-another-language-or-unreadable, UX-CUS-10-voice-time-almost-over) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-012-FE-07 InputText

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/resources/{en,hi}/assistant-input.ts` (new). |
| Classes and methods | InputText: (text, both languages) |
| What to do | 1. LLD says: (text, both languages)<br>2. Per the LLD slice 12: (text, both languages) |
| Depends on | none (can start at once) |
| Test first | Unit test: every key exists in English and Hindi. No case id of its own: it carries US-CUS04-012. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/resources/{en,hi}/assistant-input.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-10-avatar-conversation-window.html; UX-CUS-10-listening, UX-CUS-10-microphone-blocked, UX-CUS-10-typed-question-too-long, UX-CUS-10-another-language-or-unreadable, UX-CUS-10-voice-time-almost-over) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-012-IN-01 AskInputUxSpec

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/tests/ux/ask-input.ux.spec.ts` (new). Test file: `frontend/tests/ux/ask-input.ux.spec.test.ts`. |
| Classes and methods | AskInputUxSpec: run |
| What to do | `run`:<br>1. Listening, blocked or missing microphone, empty and too long text, another language and voice time almost over; typing always stays available.<br>2. One case per state drawn on the HF page (UX-CUS-nn-state ids of the sub-task document), at 390 px and 1440 px, in English and Hindi, with an axe check and no overlap of boxes. |
| Depends on | none (can start at once) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-CUS04-012. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/tests/ux/ask-input.ux.spec.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-10-avatar-conversation-window.html; UX-CUS-10-listening, UX-CUS-10-microphone-blocked, UX-CUS-10-typed-question-too-long, UX-CUS-10-another-language-or-unreadable, UX-CUS-10-voice-time-almost-over) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS04-012-FE-01 | AC-US-CUS04-012-01, {blue}AC-US-CUS04-012-02, AC-US-CUS04-012-03, AC-US-CUS04-012-04, AC-US-CUS04-012-05, AC-US-CUS04-012-06, AC-US-CUS04-012-07, AC-US-CUS04-012-08, AC-US-CUS04-012-09, AC-US-CUS04-012-10, AC-US-CUS04-012-11, AC-US-CUS04-012-12, AC-US-CUS04-012-13 | TC-CUS04-012-E01, TC-CUS04-012-J01, TC-CUS04-012-E02, TC-CUS04-012-J02, TC-CUS04-012-E03, TC-CUS04-012-J03, TC-CUS04-012-E04, TC-CUS04-012-J04, TC-CUS04-012-E05, TC-CUS04-012-J05, TC-CUS04-012-E06, TC-CUS04-012-J06, TC-CUS04-012-E07, TC-CUS04-012-J07, TC-CUS04-012-E08, TC-CUS04-012-J08, TC-CUS04-012-E09, TC-CUS04-012-J09, TC-CUS04-012-E10, TC-CUS04-012-J10, TC-CUS04-012-E11, TC-CUS04-012-J11, TC-CUS04-012-S01, TC-CUS04-012-S02, TC-CUS04-012-C03, TC-CUS04-012-C04 | `frontend/src/features/assistant/components/AskBox/AskBox.tsx` | section 6, slice 12 |
| ST-CUS04-012-FE-02 | - | - | `frontend/src/features/assistant/components/MicrophoneButton/MicrophoneButton.tsx` | section 6, slice 12 |
| ST-CUS04-012-FE-03 | - | - | `frontend/src/features/assistant/hooks/useAsk.ts` | section 6, slice 12 |
| ST-CUS04-012-FE-04 | - | - | `frontend/src/features/assistant/hooks/useVoiceCapture.ts` | section 6, slice 12 |
| ST-CUS04-012-FE-05 | - | - | `frontend/src/features/assistant/services/ask.service.ts` | section 6, slice 12 |
| ST-CUS04-012-FE-06 | - | - | `frontend/src/features/assistant/schemas/askSchema.ts` | section 6, slice 12 |
| ST-CUS04-012-FE-07 | - | - | `frontend/resources/{en,hi}/assistant-input.ts` | section 6, slice 12 |
| ST-CUS04-012-IN-01 | - | - | `frontend/tests/ux/ask-input.ux.spec.ts` | section 6, slice 12 |

## 7. Rules for the developer

- Start from the copied pseudo-code of the card (the path is on the card). `/prd` copies it into the source folder, one story at a time; this document never copies it.
- Write the card's tests first, from the test pack. Run them and see them fail; then write the code.
- Keep each class within 250 lines and each method within 30 lines. Split before you pass the limit and add the new class to the LLD first.
- When the code differs from the LLD, update the LLD and its pseudo-code in the same piece of work and raise the version; the old version goes to `archive/`.
- Status values in the class block: `pseudo` then `elaborated` then `built`. A control class is not `built` until its security test passes.
- No secret, name, mobile number or code in a log line, error body or test output. Use the platform masking.
- Call the platform classes named on the cards. Do not write a second copy of a guard, pipe, filter, interceptor, session class or audit writer.
- Dates and times: use the shared day helper, never the machine clock directly; test at 23:00 local time.

## 8. Open points

{blue}Each point has a suggested answer; none is confirmed.{/blue}

| # | Point | Suggested answer | Decision made |
|---|---|---|---|
| TBD-CUS04-05 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-04-avatar-card-window-v0.1.md, the story and the pseudo-code. |
