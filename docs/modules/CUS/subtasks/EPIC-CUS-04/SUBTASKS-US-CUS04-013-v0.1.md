# Sub-tasks · US-CUS04-013 Customer gets the answer: video, text, refusal or a waiting message in the avatar's words

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS04-013** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS04-013 Customer gets the answer: video, text, refusal or a waiting message in the avatar's words |
| Epic | EPIC-CUS-04 (Avatar card and conversation window) |
| Layer | Front end |
| Story size | High |
| Built from | LLD-EPIC-CUS-04-avatar-card-window-v0.1.md, slice 13; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 9 |
| Acceptance criteria | 20 (3 security) |
| Contracts | API-AST-03, API-AST-04, API-AST-05, API-AST-06 |
| Items decided later (TBD) | TBD-CUS04-02, TBD-CUS04-10 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an end-to-end test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| {blue}AC-US-CUS04-013-01{/blue} | AC-CUS-10-18 | {blue}{blue}Given a question has been waiting about 3 seconds, when no answer has arrived, then the avatar says 'Let me think about that', spoken and written (wording and time are tenant settings).{/blue} | TC-CUS04-013-J01 | TC-CUS04-013-E01 | ST-CUS04-013-FE-01 |
| {blue}AC-US-CUS04-013-02{/blue} | AC-CUS-10-19 | {blue}{blue}Given a question has been waiting about 8 seconds, when no answer has arrived, then the avatar says 'Still working on it, thank you for waiting'.{/blue} | TC-CUS04-013-J02 | TC-CUS04-013-E02 | ST-CUS04-013-FE-01 |
| {blue}AC-US-CUS04-013-03{/blue} | AC-CUS-10-20 | {blue}{blue}Given the answer video has not loaded after about 15 seconds, when the video is the slow part, then the window offers a button that shows the answer as written text; when the chat component is the slow part, then the avatar says the answer is still being put together.{/blue} | TC-CUS04-013-J03 | TC-CUS04-013-E03 | ST-CUS04-013-FE-01 |
| {blue}AC-US-CUS04-013-04{/blue} | AC-CUS-10-21 | {blue}{blue}Given nothing has arrived after about 30 seconds, when the wait ends, then the avatar apologises, the question stays in the transcript and a Try again button sends the same question again.{/blue} | TC-CUS04-013-J04 | TC-CUS04-013-E04 | ST-CUS04-013-FE-01 |
| AC-US-CUS04-013-05 | AC-CUS-10-22 | Given the chat component returns an approved answer with a video id, when the platform gets the signed address (API-AST-05) and the video is fully loaded, then the idle animation fades into the video in the same frame (same size and place) without flicker or blank frame, with pause, replay and sound and subtitles on; the state line says the avatar is answering. | TC-CUS04-013-J05 | TC-CUS04-013-E05 | ST-CUS04-013-FE-01 |
| AC-US-CUS04-013-06 | AC-CUS-10-23 | Given the browser blocks sound, when the answer video plays, then the answer is still shown as text with subtitles and a short note says the browser has blocked sound. | TC-CUS04-013-J06 | TC-CUS04-013-E06 | ST-CUS04-013-FE-01 |
| AC-US-CUS04-013-07 | AC-CUS-10-24 | Given an answer video has finished, when it ends, then the video fades back to the idle animation, the transcript shows the question and the answer text, two related questions on the same topic may be offered, and the state line says the answer is finished. | TC-CUS04-013-J07 | TC-CUS04-013-E07 | ST-CUS04-013-FE-01 |
| AC-US-CUS04-013-08 | AC-CUS-10-26 | Given the chat component returns no approved answer and the tenant fallback is on, its limit is not used up and the question is inside the guardrails, when the answer arrives, then it is shown as text with the tenant label ('Agent response' by default), read aloud with a speaking animation that is not lip-synced, and without a video. | TC-CUS04-013-J08 | TC-CUS04-013-E08 | ST-CUS04-013-FE-01 |
| {blue}AC-US-CUS04-013-09{/blue} | AC-CUS-10-28 | {blue}{blue}Given the tenant has switched the fallback off or its usage limit is reached, when no approved answer fits, then the avatar says it can answer only from approved answers now and the suggested questions stay available (no separate state is drawn: open point P-6).{/blue} | TC-CUS04-013-J09 | TC-CUS04-013-E09 | ST-CUS04-013-FE-01 |
| {blue}AC-US-CUS04-013-10{/blue} | AC-CUS-10-29 | {blue}{blue}Given a question is outside road safety and the vehicle, or asks for medical, legal or competitor advice, or for personal details, when the chat component returns a refusal, then the window shows the tenant's polite refusal in the customer's language, typed or spoken alike; a price, finance or buying question is referred to a salesperson and safety is never tied to a sale.{/blue} | TC-CUS04-013-J10 | TC-CUS04-013-E10 | ST-CUS04-013-FE-01 |
| AC-US-CUS04-013-11 | AC-CUS-10-30 | Given the question was spoken and is outside the guardrails, when the speech has been turned into text, then the text is shown in the transcript as the customer's question and the same refusal message is shown; the question never reaches the language model. | TC-CUS04-013-J11 | TC-CUS04-013-E11 | ST-CUS04-013-FE-01 |
| AC-US-CUS04-013-12 | AC-CUS-10-39 | Given the question is rude or unsafe wording, typed or spoken, when it is checked, then the avatar gives a calm reply that does not repeat the words; after the tenant's number of such messages in one session (3 by default) the avatar says it is going back to road safety and shows the suggested questions again. | TC-CUS04-013-J12 | TC-CUS04-013-E12 | ST-CUS04-013-FE-01 |
| AC-US-CUS04-013-13 | AC-CUS-10-40 | Given the customer asks outside questions in a row (2 by default, tenant setting), when the next refusal would come, then the avatar stops repeating the refusal and gives examples of what it can help with, shown as questions the customer can tap. | TC-CUS04-013-J13 | TC-CUS04-013-E13 | ST-CUS04-013-FE-01 |
| {blue}AC-US-CUS04-013-14{/blue} | AC-CUS-10-41 | {blue}{blue}Given a complaint, payment, refund or certificate problem, when the question is checked, then the avatar says a person is needed and shows where to go (the dealer or support contact the tenant has set); the question is not sent to the language model.{/blue} | TC-CUS04-013-J14 | TC-CUS04-013-E14 | ST-CUS04-013-FE-01 |
| AC-US-CUS04-013-15 | AC-CUS-10-42 | Given an answer video is missing or cannot be loaded, when the customer asks, then the answer is shown in writing and read aloud with a short note that the video is not available. | TC-CUS04-013-J15 | TC-CUS04-013-E15 | ST-CUS04-013-FE-01 |
| AC-US-CUS04-013-16 | AC-CUS-10-43 | Given the connection is lost while a question is open, when the platform cannot reach the server, then the avatar says so, the question stays in the transcript and Try again sends it again. | TC-CUS04-013-J16 | TC-CUS04-013-E16 | ST-CUS04-013-FE-01 |
| AC-US-CUS04-013-17 | AC-CUS-10-44 | Given any waiting, refusal or error case above, when the avatar says a message, then it is spoken and shown as text in the customer's language, from the tenant's message set (API-AST-06), never from the chat component's own wording. | TC-CUS04-013-J17 | TC-CUS04-013-E17 | ST-CUS04-013-FE-01 |
| AC-US-CUS04-013-18 | AC-SEC-CUS-10-04 | Given a typed or spoken question or an answer that contains markup or script, when it is shown in the transcript, then it is shown as text and does not run. | TC-CUS04-013-S01 (security) | - | ST-CUS04-013-FE-01 |
| AC-US-CUS04-013-19 | AC-SEC-CUS-10-07 | Given more questions in a minute than the stated rate, when the server limits the next one, then the window shows the try-again message of the tenant. | TC-CUS04-013-S02 (security) | - | ST-CUS04-013-FE-04 |
| AC-US-CUS04-013-20 | AC-SEC-CUS-10-08 | Given the chat component fails or does not answer, when the window handles it, then it shows the tenant's try-again message and nothing unchecked is shown. | TC-CUS04-013-S03 (security) | - | ST-CUS04-013-FE-04 |

| Contract | Contract check | Card |
|---|---|---|
| API-AST-05 | TC-CUS04-013-C05 | ST-CUS04-013-FE-01 |
| API-AST-06 | TC-CUS04-013-C06 | ST-CUS04-013-FE-01 |

The UX cases (one per state of the screen, at 390 px and 1440 px, English and Hindi) are owned by card ST-CUS04-013-FE-01:

| UX case | Screen and state | HF page |
|---|---|---|
| UX-CUS-10-thinking-after-about-3-seconds | CUS-10 thinking 3 s, 8 s, 15 s, 30 s | HF-CUS-10-avatar-conversation-window.html#thinking-after-about-3-seconds |
| UX-CUS-10-answer-video-playing | CUS-10 answer video playing / finished / sound blocked | HF-CUS-10-avatar-conversation-window.html#answer-video-playing |
| UX-CUS-10-language-model-answer-no-video | CUS-10 language-model answer, no video | HF-CUS-10-avatar-conversation-window.html#language-model-answer-no-video |
| UX-CUS-10-outside-the-guardrails-typed-or-spoken | CUS-10 outside the guardrails (typed, spoken, again and again), rude, needs a person | HF-CUS-10-avatar-conversation-window.html#outside-the-guardrails-typed-or-spoken |
| UX-CUS-10-video-cannot-be-loaded | CUS-10 video cannot be loaded / offline / too slow (30 s) | HF-CUS-10-avatar-conversation-window.html#video-cannot-be-loaded |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| FailClosedRunner | ST-PLT01-007-BE-04 | ST-CUS04-013-FE-04 |
| OutputEncoder | ST-PLT01-003-FE-01 | ST-CUS04-013-FE-01, ST-CUS04-013-FE-02 |
| RateLimitGuard | ST-PLT01-007-BE-02 | ST-CUS04-013-FE-04 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| WindowStateMachine | ST-CUS04-010-FE-08 | ST-CUS04-013-FE-01 |

## 4. Work order (test first)

Start with card ST-CUS04-013-FE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS04-013-FE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS04-013-IN-01 | supporting unit test | AnswerStatesUxSpec: run |
| 2 | ST-CUS04-013-FE-08 | supporting unit test | AnswerText: (text, both languages) |
| 3 | ST-CUS04-013-FE-07 | supporting unit test | AnswerClient: getVideoAddress, getMessages |
| 4 | ST-CUS04-013-FE-05 | supporting unit test | useAnswerVideo: useAnswerVideo |
| 5 | ST-CUS04-013-FE-06 | supporting unit test | useWaitingMessages: useWaitingMessages |
| 6 | ST-CUS04-013-FE-01 | TC-CUS04-013-E01, TC-CUS04-013-J01, TC-CUS04-013-E02, TC-CUS04-013-J02, TC-CUS04-013-E03, TC-CUS04-013-J03, TC-CUS04-013-E04, TC-CUS04-013-J04, TC-CUS04-013-E05, TC-CUS04-013-J05, TC-CUS04-013-E06, TC-CUS04-013-J06, TC-CUS04-013-E07, TC-CUS04-013-J07, TC-CUS04-013-E08, TC-CUS04-013-J08, TC-CUS04-013-E09, TC-CUS04-013-J09, TC-CUS04-013-E10, TC-CUS04-013-J10, TC-CUS04-013-E11, TC-CUS04-013-J11, TC-CUS04-013-E12, TC-CUS04-013-J12, TC-CUS04-013-E13, TC-CUS04-013-J13, TC-CUS04-013-E14, TC-CUS04-013-J14, TC-CUS04-013-E15, TC-CUS04-013-J15, TC-CUS04-013-E16, TC-CUS04-013-J16, TC-CUS04-013-E17, TC-CUS04-013-J17, TC-CUS04-013-S01, TC-CUS04-013-C05, TC-CUS04-013-C06 | AnswerBubble: render |
| 7 | ST-CUS04-013-FE-02 | supporting unit test | WaitingBubble: render |
| 8 | ST-CUS04-013-FE-03 | supporting unit test | AnswerVideo: render, onPlay, onBlocked |
| 9 | ST-CUS04-013-FE-04 | TC-CUS04-013-S02, TC-CUS04-013-S03 | RefusalNotice: render |

## 5. The sub-tasks

### ST-CUS04-013-FE-01 AnswerBubble

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/assistant/components/AnswerBubble/AnswerBubble.tsx` (new). Test file: `frontend/src/features/assistant/components/AnswerBubble/AnswerBubble.test.tsx`. |
| Classes and methods | AnswerBubble: render |
| What to do | **Call OutputEncoder** (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) for control A03; do not rebuild it.<br>`render`: text only, never markup. 2 For an approved answer show the label as on the HF page; for a model answer show the model label (TBD-CUS04-02). 3 Speak and show the same words in the customer's language.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01); WindowStateMachine.next (ST-CUS04-010-FE-08) |
| Test first | Cases TC-CUS04-013-C05, TC-CUS04-013-C06, TC-CUS04-013-E01, TC-CUS04-013-E02, TC-CUS04-013-E03, TC-CUS04-013-E04, TC-CUS04-013-E05, TC-CUS04-013-E06, TC-CUS04-013-E07, TC-CUS04-013-E08, TC-CUS04-013-E09, TC-CUS04-013-E10, TC-CUS04-013-E11, TC-CUS04-013-E12, TC-CUS04-013-E13, TC-CUS04-013-E14, TC-CUS04-013-E15, TC-CUS04-013-E16, TC-CUS04-013-E17, TC-CUS04-013-J01, TC-CUS04-013-J02, TC-CUS04-013-J03, TC-CUS04-013-J04, TC-CUS04-013-J05, TC-CUS04-013-J06, TC-CUS04-013-J07, TC-CUS04-013-J08, TC-CUS04-013-J09, TC-CUS04-013-J10, TC-CUS04-013-J11, TC-CUS04-013-J12, TC-CUS04-013-J13, TC-CUS04-013-J14, TC-CUS04-013-J15, TC-CUS04-013-J16, TC-CUS04-013-J17, TC-CUS04-013-S01. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/src/features/assistant/components/AnswerBubble/AnswerBubble.tsx` |
| OWASP | A03 · AC-SEC-CUS-10-04 · A spoken or typed question or an answer with markup is shown as text |
| HF reference | HF-CUS-10-avatar-conversation-window.html; states thinking-after-about-3-seconds, answer-video-playing, language-model-answer-no-video, outside-the-guardrails-typed-or-spoken, video-cannot-be-loaded; blocks CUS-10 answer video playing / finished / sound blocked; CUS-10 language-model answer, no video; UX cases UX-CUS-10-thinking-after-about-3-seconds, UX-CUS-10-answer-video-playing, UX-CUS-10-language-model-answer-no-video, UX-CUS-10-outside-the-guardrails-typed-or-spoken, UX-CUS-10-video-cannot-be-loaded |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS04-013-C05, TC-CUS04-013-C06, TC-CUS04-013-E01, TC-CUS04-013-E02, TC-CUS04-013-E03, TC-CUS04-013-E04, TC-CUS04-013-E05, TC-CUS04-013-E06, TC-CUS04-013-E07, TC-CUS04-013-E08, TC-CUS04-013-E09, TC-CUS04-013-E10, TC-CUS04-013-E11, TC-CUS04-013-E12, TC-CUS04-013-E13, TC-CUS04-013-E14, TC-CUS04-013-E15, TC-CUS04-013-E16, TC-CUS04-013-E17, TC-CUS04-013-J01, TC-CUS04-013-J02, TC-CUS04-013-J03, TC-CUS04-013-J04, TC-CUS04-013-J05, TC-CUS04-013-J06, TC-CUS04-013-J07, TC-CUS04-013-J08, TC-CUS04-013-J09, TC-CUS04-013-J10, TC-CUS04-013-J11, TC-CUS04-013-J12, TC-CUS04-013-J13, TC-CUS04-013-J14, TC-CUS04-013-J15, TC-CUS04-013-J16, TC-CUS04-013-J17, TC-CUS04-013-S01). The security test TC-CUS04-013-S01 of AC-SEC-CUS-10-04 passes, and `@owasp A03 AC-SEC-CUS-10-04` is in the class block of the pseudo-code; the class is not marked built before. The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-013-FE-02 WaitingBubble

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/assistant/components/WaitingBubble/WaitingBubble.tsx` (new). Test file: `frontend/src/features/assistant/components/WaitingBubble/WaitingBubble.test.tsx`. |
| Classes and methods | WaitingBubble: render |
| What to do | `render`: Show the message that useWaitingMessages gives for the time passed, through OutputEncoder.render. |
| Depends on | OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CUS04-013. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/src/features/assistant/components/WaitingBubble/WaitingBubble.tsx` |
| HF reference | HF-CUS-10-avatar-conversation-window.html; states thinking-after-about-3-seconds, answer-video-playing, language-model-answer-no-video, outside-the-guardrails-typed-or-spoken, video-cannot-be-loaded; blocks CUS-10 thinking 3 s, 8 s, 15 s, 30 s; UX cases UX-CUS-10-thinking-after-about-3-seconds, UX-CUS-10-answer-video-playing, UX-CUS-10-language-model-answer-no-video, UX-CUS-10-outside-the-guardrails-typed-or-spoken, UX-CUS-10-video-cannot-be-loaded |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-013-FE-03 AnswerVideo

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/assistant/components/AnswerVideo/AnswerVideo.tsx` (new). Test file: `frontend/src/features/assistant/components/AnswerVideo/AnswerVideo.test.tsx`. |
| Classes and methods | AnswerVideo: render, onPlay, onBlocked |
| What to do | `render`: Show the video in the stage frame with the signed address; a 404 (no video) shows the text read aloud with a note.<br>`onPlay`:<br>1. Ask AnswerClient.getVideoAddress for the signed address when the answer has a video id.<br>2. A 404 (no video) is a normal case: read the text aloud with a note.<br>3. Play in the same frame as the idle animation; a browser that blocks sound shows the sound-blocked notice.<br>`onBlocked`: Show the sound-blocked notice with a Tap to play button; the text stays visible. |
| Depends on | useAnswerVideo (ST-CUS04-013-FE-05); AnswerClient.getVideoAddress (ST-CUS04-013-FE-07) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CUS04-013. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/src/features/assistant/components/AnswerVideo/AnswerVideo.tsx` |
| HF reference | HF-CUS-10-avatar-conversation-window.html; states thinking-after-about-3-seconds, answer-video-playing, language-model-answer-no-video, outside-the-guardrails-typed-or-spoken, video-cannot-be-loaded; blocks CUS-10 answer video playing / finished / sound blocked; CUS-10 video cannot be loaded / offline / too slow (30 s); UX cases UX-CUS-10-thinking-after-about-3-seconds, UX-CUS-10-answer-video-playing, UX-CUS-10-language-model-answer-no-video, UX-CUS-10-outside-the-guardrails-typed-or-spoken, UX-CUS-10-video-cannot-be-loaded |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-013-FE-04 RefusalNotice

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/assistant/components/RefusalNotice/RefusalNotice.tsx` (new). Test file: `frontend/src/features/assistant/components/RefusalNotice/RefusalNotice.test.tsx`. |
| Classes and methods | RefusalNotice: render |
| What to do | **Call RateLimitGuard** (LLD-EPIC-PLT-01, ST-PLT01-007-BE-02) for control A04; do not rebuild it.<br>**Call FailClosedRunner** (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04) for control A04; do not rebuild it.<br>`render`:<br>1. When the server limits the question (429) or the chat did not answer (503) show only the tenant's try-again message from AST-06; nothing unchecked is shown.<br>2. Pick the wording by the answer kind (outside, rude, empty, language, person). |
| Depends on | AnswerClient.getMessages (ST-CUS04-013-FE-07); RateLimitGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-007-BE-02); FailClosedRunner.run (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04) |
| Test first | Cases TC-CUS04-013-S02, TC-CUS04-013-S03. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/src/features/assistant/components/RefusalNotice/RefusalNotice.tsx` |
| OWASP | A04 · AC-SEC-CUS-10-07; AC-SEC-CUS-10-08 · A limited question shows the tenant's try-again message; A chat failure shows the tenant's try-again message and nothing unchecked |
| HF reference | HF-CUS-10-avatar-conversation-window.html; states thinking-after-about-3-seconds, answer-video-playing, language-model-answer-no-video, outside-the-guardrails-typed-or-spoken, video-cannot-be-loaded; blocks CUS-10 outside the guardrails (typed, spoken, again and again), rude, needs a person; CUS-10 video cannot be loaded / offline / too slow (30 s); UX cases UX-CUS-10-thinking-after-about-3-seconds, UX-CUS-10-answer-video-playing, UX-CUS-10-language-model-answer-no-video, UX-CUS-10-outside-the-guardrails-typed-or-spoken, UX-CUS-10-video-cannot-be-loaded |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS04-013-S02, TC-CUS04-013-S03). The security test TC-CUS04-013-S02 of AC-SEC-CUS-10-07 passes, and `@owasp A04 AC-SEC-CUS-10-07` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS04-013-S03 of AC-SEC-CUS-10-08 passes, and `@owasp A04 AC-SEC-CUS-10-08` is in the class block of the pseudo-code; the class is not marked built before. The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-013-FE-05 useAnswerVideo

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/assistant/hooks/useAnswerVideo.ts` (new). Test file: `frontend/src/features/assistant/hooks/useAnswerVideo.test.ts`. |
| Classes and methods | useAnswerVideo: useAnswerVideo |
| What to do | `useAnswerVideo`:<br>1. Call AnswerClient.getVideoAddress when the answer has a video id; expose loading, ready, no-video and failed states.<br>2. Ask again when the address has expired. |
| Depends on | AnswerClient.getVideoAddress (ST-CUS04-013-FE-07) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-CUS04-013. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/src/features/assistant/hooks/useAnswerVideo.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-10-avatar-conversation-window.html; UX-CUS-10-thinking-after-about-3-seconds, UX-CUS-10-answer-video-playing, UX-CUS-10-language-model-answer-no-video, UX-CUS-10-outside-the-guardrails-typed-or-spoken, UX-CUS-10-video-cannot-be-loaded) |
| Date rule | Compare dates and times only through the shared day helper; test with the clock at 23:00 local time and at the exact limit. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-013-FE-06 useWaitingMessages

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/assistant/hooks/useWaitingMessages.ts` (new). Test file: `frontend/src/features/assistant/hooks/useWaitingMessages.test.ts`. |
| Classes and methods | useWaitingMessages: useWaitingMessages |
| What to do | `useWaitingMessages`:<br>1. Read the messages and times from AnswerClient.getMessages (about 3, 8, 15 and 30 seconds, tenant settings).<br>2. At each time switch the message and the state line; at the last time show the tenant's too-slow message. |
| Depends on | AnswerClient.getMessages (ST-CUS04-013-FE-07) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-CUS04-013. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/src/features/assistant/hooks/useWaitingMessages.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-10-avatar-conversation-window.html; UX-CUS-10-thinking-after-about-3-seconds, UX-CUS-10-answer-video-playing, UX-CUS-10-language-model-answer-no-video, UX-CUS-10-outside-the-guardrails-typed-or-spoken, UX-CUS-10-video-cannot-be-loaded) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-013-FE-07 AnswerClient

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/assistant/services/answer.service.ts` (new). Test file: `frontend/src/features/assistant/services/answer.service.test.ts`. |
| Classes and methods | AnswerClient: getVideoAddress, getMessages |
| What to do | `getVideoAddress`: GET API-AST-05 through ApiClient with the answer id; return the address and its expiry; a 404 means no video (a normal case).<br>`getMessages`: GET API-AST-06 through ApiClient; return the waiting, refusal and error wording in both languages and the times. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the call goes through ApiClient with the right method, address and body; answers map to the contract. No case id of its own: it carries US-CUS04-013. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/src/features/assistant/services/answer.service.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-10-avatar-conversation-window.html; UX-CUS-10-thinking-after-about-3-seconds, UX-CUS-10-answer-video-playing, UX-CUS-10-language-model-answer-no-video, UX-CUS-10-outside-the-guardrails-typed-or-spoken, UX-CUS-10-video-cannot-be-loaded) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-013-FE-08 AnswerText

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/resources/{en,hi}/assistant-answer.ts` (new). |
| Classes and methods | AnswerText: (text, both languages) |
| What to do | 1. LLD says: (text, both languages)<br>2. Per the LLD slice 13: (text, both languages) |
| Depends on | none (can start at once) |
| Test first | Unit test: every key exists in English and Hindi. No case id of its own: it carries US-CUS04-013. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/resources/{en,hi}/assistant-answer.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-10-avatar-conversation-window.html; UX-CUS-10-thinking-after-about-3-seconds, UX-CUS-10-answer-video-playing, UX-CUS-10-language-model-answer-no-video, UX-CUS-10-outside-the-guardrails-typed-or-spoken, UX-CUS-10-video-cannot-be-loaded) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-013-IN-01 AnswerStatesUxSpec

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/tests/ux/answer-states.ux.spec.ts` (new). Test file: `frontend/tests/ux/answer-states.ux.spec.test.ts`. |
| Classes and methods | AnswerStatesUxSpec: run |
| What to do | `run`:<br>1. Thinking at 3, 8, 15 and 30 seconds, video playing, finished and sound blocked, model answer, refusals, video cannot be loaded, offline and too slow.<br>2. One case per state drawn on the HF page (UX-CUS-nn-state ids of the sub-task document), at 390 px and 1440 px, in English and Hindi, with an axe check and no overlap of boxes. |
| Depends on | none (can start at once) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-CUS04-013. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/tests/ux/answer-states.ux.spec.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-10-avatar-conversation-window.html; UX-CUS-10-thinking-after-about-3-seconds, UX-CUS-10-answer-video-playing, UX-CUS-10-language-model-answer-no-video, UX-CUS-10-outside-the-guardrails-typed-or-spoken, UX-CUS-10-video-cannot-be-loaded) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS04-013-FE-01 | {blue}AC-US-CUS04-013-01, {blue}AC-US-CUS04-013-02, {blue}AC-US-CUS04-013-03, {blue}AC-US-CUS04-013-04, AC-US-CUS04-013-05, AC-US-CUS04-013-06, AC-US-CUS04-013-07, AC-US-CUS04-013-08, {blue}AC-US-CUS04-013-09, {blue}AC-US-CUS04-013-10, AC-US-CUS04-013-11, AC-US-CUS04-013-12, AC-US-CUS04-013-13, {blue}AC-US-CUS04-013-14, AC-US-CUS04-013-15, AC-US-CUS04-013-16, AC-US-CUS04-013-17, AC-US-CUS04-013-18 | TC-CUS04-013-E01, TC-CUS04-013-J01, TC-CUS04-013-E02, TC-CUS04-013-J02, TC-CUS04-013-E03, TC-CUS04-013-J03, TC-CUS04-013-E04, TC-CUS04-013-J04, TC-CUS04-013-E05, TC-CUS04-013-J05, TC-CUS04-013-E06, TC-CUS04-013-J06, TC-CUS04-013-E07, TC-CUS04-013-J07, TC-CUS04-013-E08, TC-CUS04-013-J08, TC-CUS04-013-E09, TC-CUS04-013-J09, TC-CUS04-013-E10, TC-CUS04-013-J10, TC-CUS04-013-E11, TC-CUS04-013-J11, TC-CUS04-013-E12, TC-CUS04-013-J12, TC-CUS04-013-E13, TC-CUS04-013-J13, TC-CUS04-013-E14, TC-CUS04-013-J14, TC-CUS04-013-E15, TC-CUS04-013-J15, TC-CUS04-013-E16, TC-CUS04-013-J16, TC-CUS04-013-E17, TC-CUS04-013-J17, TC-CUS04-013-S01, TC-CUS04-013-C05, TC-CUS04-013-C06 | `frontend/src/features/assistant/components/AnswerBubble/AnswerBubble.tsx` | section 6, slice 13 |
| ST-CUS04-013-FE-02 | - | - | `frontend/src/features/assistant/components/WaitingBubble/WaitingBubble.tsx` | section 6, slice 13 |
| ST-CUS04-013-FE-03 | - | - | `frontend/src/features/assistant/components/AnswerVideo/AnswerVideo.tsx` | section 6, slice 13 |
| ST-CUS04-013-FE-04 | AC-US-CUS04-013-19, AC-US-CUS04-013-20 | TC-CUS04-013-S02, TC-CUS04-013-S03 | `frontend/src/features/assistant/components/RefusalNotice/RefusalNotice.tsx` | section 6, slice 13 |
| ST-CUS04-013-FE-05 | - | - | `frontend/src/features/assistant/hooks/useAnswerVideo.ts` | section 6, slice 13 |
| ST-CUS04-013-FE-06 | - | - | `frontend/src/features/assistant/hooks/useWaitingMessages.ts` | section 6, slice 13 |
| ST-CUS04-013-FE-07 | - | - | `frontend/src/features/assistant/services/answer.service.ts` | section 6, slice 13 |
| ST-CUS04-013-FE-08 | - | - | `frontend/resources/{en,hi}/assistant-answer.ts` | section 6, slice 13 |
| ST-CUS04-013-IN-01 | - | - | `frontend/tests/ux/answer-states.ux.spec.ts` | section 6, slice 13 |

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
| TBD-CUS04-02/TBD-CUS04-10 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-04-avatar-card-window-v0.1.md, the story and the pseudo-code. |
