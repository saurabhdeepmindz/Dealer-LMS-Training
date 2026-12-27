# Sub-tasks · US-CUS04-008 Customer taps the Ask button on any signed-in screen and comes back to the same place

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS04-008** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS04-008 Customer taps the Ask button on any signed-in screen and comes back to the same place |
| Epic | EPIC-CUS-04 (Avatar card and conversation window) |
| Layer | Front end |
| Story size | Medium |
| Built from | LLD-EPIC-CUS-04-avatar-card-window-v0.1.md, slice 8; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 8 |
| Acceptance criteria | 5 (1 security) |
| Contracts | API-AST-01 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an end-to-end test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS04-008-01 | AC-CUS-10-01 | Given a signed-in customer on any customer screen except the consent screen, code screens, error screens and the window itself, when the screen shows, then an Ask button with the assistant's picture and name stays in view. | TC-CUS04-008-J01 | TC-CUS04-008-E01 | ST-CUS04-008-FE-01 |
| AC-US-CUS04-008-02 | AC-CUS-10-03 | Given the window is open, when the customer taps Close, then any video and any microphone capture stop, the microphone is released, and the customer returns to the screen the window was opened from with nothing lost on it. | TC-CUS04-008-J02 | TC-CUS04-008-E02 | ST-CUS04-008-FE-01 |
| AC-US-CUS04-008-03 | AC-CUS-04-X-06 | Given the session ends (FR-012), when the next screen shows, then the conversation and the transcript of that session are cleared. | TC-CUS04-008-J03 | TC-CUS04-008-E03 | ST-CUS04-008-FE-01 |
| AC-US-CUS04-008-04 | AC-CUS-04-X-07 | Given the customer taps the Ask button on a screen with an unsaved state (a quiz answer, a lesson position), when the window is closed, then the customer returns to that screen with nothing lost. | TC-CUS04-008-J04 | TC-CUS04-008-E04 | ST-CUS04-008-FE-01 |
| AC-US-CUS04-008-05 | AC-SEC-CUS-10-11 | Given the customer's session ends (sign-out, idle time, administrator action), when the next assistant request is refused, then the screen clears the transcript and shows the session-ended screen. | TC-CUS04-008-S01 (security) | - | ST-CUS04-008-FE-01 |

| Contract | Contract check | Card |
|---|---|---|
| API-AST-01 | TC-CUS04-008-C01 | ST-CUS04-008-FE-01 |

The UX cases (one per state of the screen, at 390 px and 1440 px, English and Hindi) are owned by card ST-CUS04-008-FE-01:

| UX case | Screen and state | HF page |
|---|---|---|
| UX-CUS-05-ask-button | CUS-05 Ask button | HF-CUS-05-home-the-three-stages.html#ask-button |
| UX-CUS-06-ask-button | CUS-06 Ask button | HF-CUS-06-lesson-tip-awareness.html#ask-button |
| UX-CUS-07-ask-button | CUS-07 Ask button | HF-CUS-07-lesson-tip-education-know-your-bike.html#ask-button |
| UX-CUS-08-ask-button | CUS-08 Ask button | HF-CUS-08-stage-complete.html#ask-button |
| UX-CUS-10-hidden-states | CUS-10 Hidden states | HF-CUS-10-avatar-conversation-window.html#hidden-states |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| SessionEnd | ST-PLT01-010-BE-06 | ST-CUS04-008-FE-01 |

## 4. Work order (test first)

Start with card ST-CUS04-008-FE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS04-008-FE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS04-008-IN-01 | supporting unit test | AskButtonUxSpec: run |
| 2 | ST-CUS04-008-FE-05 | supporting unit test | AssistantTypes: (types: WindowAnswer, Limits, Message) |
| 3 | ST-CUS04-008-FE-06 | supporting unit test | RoutesMap: (constant: assistant, assistant guide, review pages) |
| 4 | ST-CUS04-008-FE-07 | supporting unit test | AskButtonText: (text, both languages) |
| 5 | ST-CUS04-008-FE-04 | supporting unit test | AssistantWindowClient: openWindow |
| 6 | ST-CUS04-008-FE-02 | supporting unit test | useAssistantWindow: useAssistantWindow |
| 7 | ST-CUS04-008-FE-03 | supporting unit test | assistantKeys: all, window, questions, messages |
| 8 | ST-CUS04-008-FE-01 | TC-CUS04-008-E01, TC-CUS04-008-J01, TC-CUS04-008-E02, TC-CUS04-008-J02, TC-CUS04-008-E03, TC-CUS04-008-J03, TC-CUS04-008-E04, TC-CUS04-008-J04, TC-CUS04-008-S01, TC-CUS04-008-C01 | AskButton: render, onTap |

## 5. The sub-tasks

### ST-CUS04-008-FE-01 AskButton

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `frontend/src/features/assistant/components/AskButton/AskButton.tsx` (new). Test file: `frontend/src/features/assistant/components/AskButton/AskButton.test.tsx`. |
| Classes and methods | AskButton: render, onTap |
| What to do | **Call SessionEnd, SessionGuard** (LLD-EPIC-PLT-01) for control A07; do not rebuild it.<br>`render`:<br>1. Round button with the assistant's picture and 'Ask <name>' (text from UseText); 48 px touch target on a phone, 72 px on a kiosk.<br>2. Hidden on the consent, code and error screens and inside the window (visible flag from the shell route).<br>`onTap`:<br>1. Open the window through useAssistantWindow (API-AST-01) with a new Idempotency-Key.<br>2. On success go to the window route and return to the same place on Close.<br>3. When the server refuses (session ended) the transcript is cleared and the session-ended screen of EPIC-CUS-02 is shown.<br>4. When the window could not be opened show the tenant's try-again message.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | useAssistantWindow (ST-CUS04-008-FE-02); AssistantWindowClient.openWindow (ST-CUS04-008-FE-04); SessionEnd (LLD-EPIC-PLT-01, ST-PLT01-010-BE-06); SessionEndedScreen (owner epic or framework; use the stand-in port until it exists) |
| Test first | Cases TC-CUS04-008-C01, TC-CUS04-008-E01, TC-CUS04-008-E02, TC-CUS04-008-E03, TC-CUS04-008-E04, TC-CUS04-008-J01, TC-CUS04-008-J02, TC-CUS04-008-J03, TC-CUS04-008-J04, TC-CUS04-008-S01. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/src/features/assistant/components/AskButton/AskButton.tsx` |
| OWASP | A07 · AC-SEC-CUS-10-11 · When the session ends the next request is refused and the screen shows the session-ended screen |
| HF reference | HF-CUS-05-home-the-three-stages.html, HF-CUS-06-lesson-tip-awareness.html, HF-CUS-07-lesson-tip-education-know-your-bike.html, HF-CUS-08-stage-complete.html, HF-CUS-10-avatar-conversation-window.html; states ask-button, ask-button, ask-button, ask-button, hidden-states; blocks CUS-05 Ask button; CUS-06 Ask button; CUS-07 Ask button; CUS-08 Ask button; CUS-10 Hidden states; UX cases UX-CUS-05-ask-button, UX-CUS-06-ask-button, UX-CUS-07-ask-button, UX-CUS-08-ask-button, UX-CUS-10-hidden-states |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS04-008-C01, TC-CUS04-008-E01, TC-CUS04-008-E02, TC-CUS04-008-E03, TC-CUS04-008-E04, TC-CUS04-008-J01, TC-CUS04-008-J02, TC-CUS04-008-J03, TC-CUS04-008-J04, TC-CUS04-008-S01). The security test TC-CUS04-008-S01 of AC-SEC-CUS-10-11 passes, and `@owasp A07 AC-SEC-CUS-10-11` is in the class block of the pseudo-code; the class is not marked built before. The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-008-FE-02 useAssistantWindow

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/assistant/hooks/useAssistantWindow.ts` (new). Test file: `frontend/src/features/assistant/hooks/useAssistantWindow.test.ts`. |
| Classes and methods | useAssistantWindow: useAssistantWindow |
| What to do | `useAssistantWindow`:<br>1. Call AssistantWindowClient.openWindow once for the action; expose loading, ready and failed states.<br>2. Keep the limits from the answer for askSchema and the microphone; none are typed in the screen. |
| Depends on | AssistantWindowClient.openWindow (ST-CUS04-008-FE-04) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-CUS04-008. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/src/features/assistant/hooks/useAssistantWindow.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-05-home-the-three-stages.html, HF-CUS-06-lesson-tip-awareness.html, HF-CUS-07-lesson-tip-education-know-your-bike.html, HF-CUS-08-stage-complete.html, HF-CUS-10-avatar-conversation-window.html; UX-CUS-05-ask-button, UX-CUS-06-ask-button, UX-CUS-07-ask-button, UX-CUS-08-ask-button, UX-CUS-10-hidden-states) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-008-FE-03 assistantKeys

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/assistant/hooks/assistant.keys.ts` (new). Test file: `frontend/src/features/assistant/hooks/assistant.keys.test.ts`. |
| Classes and methods | assistantKeys: all, window, questions, messages |
| What to do | `all`: Return ['assistant']; the other keys start with it.<br>`window`: Return the root key plus 'window' and the language.<br>`questions`: Return the root key plus 'questions', the search text, the topic and the cursor.<br>`messages`: Return the root key plus 'messages' and the language. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-CUS04-008. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/src/features/assistant/hooks/assistant.keys.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-05-home-the-three-stages.html, HF-CUS-06-lesson-tip-awareness.html, HF-CUS-07-lesson-tip-education-know-your-bike.html, HF-CUS-08-stage-complete.html, HF-CUS-10-avatar-conversation-window.html; UX-CUS-05-ask-button, UX-CUS-06-ask-button, UX-CUS-07-ask-button, UX-CUS-08-ask-button, UX-CUS-10-hidden-states) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-008-FE-04 AssistantWindowClient

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/assistant/services/assistant-window.service.ts` (new). Test file: `frontend/src/features/assistant/services/assistant-window.service.test.ts`. |
| Classes and methods | AssistantWindowClient: openWindow |
| What to do | `openWindow`:<br>1. POST through ApiClient with the language and one Idempotency-Key per action; return name, picture, label, welcome, suggested questions and limits.<br>2. Map a 401 to the session-ended handler of EPIC-CUS-02; map the standard error body to an ApiError. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the call goes through ApiClient with the right method, address and body; answers map to the contract. No case id of its own: it carries US-CUS04-008. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/src/features/assistant/services/assistant-window.service.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-05-home-the-three-stages.html, HF-CUS-06-lesson-tip-awareness.html, HF-CUS-07-lesson-tip-education-know-your-bike.html, HF-CUS-08-stage-complete.html, HF-CUS-10-avatar-conversation-window.html; UX-CUS-05-ask-button, UX-CUS-06-ask-button, UX-CUS-07-ask-button, UX-CUS-08-ask-button, UX-CUS-10-hidden-states) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-008-FE-05 AssistantTypes

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/assistant/types/assistant.types.ts` (new). Test file: `frontend/src/features/assistant/types/assistant.types.test.ts`. |
| Classes and methods | AssistantTypes: (types: WindowAnswer, Limits, Message) |
| What to do | 1. LLD says: (types: WindowAnswer, Limits, Message)<br>2. Per the LLD slice 8: (types: WindowAnswer, Limits, Message) |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the helper does what its pseudo-code says. No case id of its own: it carries US-CUS04-008. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/src/features/assistant/types/assistant.types.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-05-home-the-three-stages.html, HF-CUS-06-lesson-tip-awareness.html, HF-CUS-07-lesson-tip-education-know-your-bike.html, HF-CUS-08-stage-complete.html, HF-CUS-10-avatar-conversation-window.html; UX-CUS-05-ask-button, UX-CUS-06-ask-button, UX-CUS-07-ask-button, UX-CUS-08-ask-button, UX-CUS-10-hidden-states) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-008-FE-06 RoutesMap

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/constants/addressMap.ts` (extend). Test file: `frontend/src/constants/addressMap.test.ts`. |
| Classes and methods | RoutesMap: (constant: assistant, assistant guide, review pages) |
| What to do | 1. LLD says: (constant: assistant, assistant guide, review pages)<br>2. Per the LLD slice 8: (constant: assistant, assistant guide, review pages) |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the helper does what its pseudo-code says. No case id of its own: it carries US-CUS04-008. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/src/constants/addressMap.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-05-home-the-three-stages.html, HF-CUS-06-lesson-tip-awareness.html, HF-CUS-07-lesson-tip-education-know-your-bike.html, HF-CUS-08-stage-complete.html, HF-CUS-10-avatar-conversation-window.html; UX-CUS-05-ask-button, UX-CUS-06-ask-button, UX-CUS-07-ask-button, UX-CUS-08-ask-button, UX-CUS-10-hidden-states) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-008-FE-07 AskButtonText

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/resources/{en,hi}/assistant-ask.ts` (new). |
| Classes and methods | AskButtonText: (text, both languages) |
| What to do | 1. LLD says: (text, both languages)<br>2. Per the LLD slice 8: (text, both languages) |
| Depends on | none (can start at once) |
| Test first | Unit test: every key exists in English and Hindi. No case id of its own: it carries US-CUS04-008. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/resources/{en,hi}/assistant-ask.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-05-home-the-three-stages.html, HF-CUS-06-lesson-tip-awareness.html, HF-CUS-07-lesson-tip-education-know-your-bike.html, HF-CUS-08-stage-complete.html, HF-CUS-10-avatar-conversation-window.html; UX-CUS-05-ask-button, UX-CUS-06-ask-button, UX-CUS-07-ask-button, UX-CUS-08-ask-button, UX-CUS-10-hidden-states) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-008-IN-01 AskButtonUxSpec

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/tests/ux/ask-button.ux.spec.ts` (new). Test file: `frontend/tests/ux/ask-button.ux.spec.test.ts`. |
| Classes and methods | AskButtonUxSpec: run |
| What to do | `run`:<br>1. The button shows on the home and lesson screens and is hidden on consent, code, error screens and inside the window; tapping it opens the window and Close returns to the same place.<br>2. One case per state drawn on the HF page (UX-CUS-nn-state ids of the sub-task document), at 390 px and 1440 px, in English and Hindi, with an axe check and no overlap of boxes. |
| Depends on | none (can start at once) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-CUS04-008. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/tests/ux/ask-button.ux.spec.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-05-home-the-three-stages.html, HF-CUS-06-lesson-tip-awareness.html, HF-CUS-07-lesson-tip-education-know-your-bike.html, HF-CUS-08-stage-complete.html, HF-CUS-10-avatar-conversation-window.html; UX-CUS-05-ask-button, UX-CUS-06-ask-button, UX-CUS-07-ask-button, UX-CUS-08-ask-button, UX-CUS-10-hidden-states) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS04-008-FE-01 | AC-US-CUS04-008-01, AC-US-CUS04-008-02, AC-US-CUS04-008-03, AC-US-CUS04-008-04, AC-US-CUS04-008-05 | TC-CUS04-008-E01, TC-CUS04-008-J01, TC-CUS04-008-E02, TC-CUS04-008-J02, TC-CUS04-008-E03, TC-CUS04-008-J03, TC-CUS04-008-E04, TC-CUS04-008-J04, TC-CUS04-008-S01, TC-CUS04-008-C01 | `frontend/src/features/assistant/components/AskButton/AskButton.tsx` | section 6, slice 8 |
| ST-CUS04-008-FE-02 | - | - | `frontend/src/features/assistant/hooks/useAssistantWindow.ts` | section 6, slice 8 |
| ST-CUS04-008-FE-03 | - | - | `frontend/src/features/assistant/hooks/assistant.keys.ts` | section 6, slice 8 |
| ST-CUS04-008-FE-04 | - | - | `frontend/src/features/assistant/services/assistant-window.service.ts` | section 6, slice 8 |
| ST-CUS04-008-FE-05 | - | - | `frontend/src/features/assistant/types/assistant.types.ts` | section 6, slice 8 |
| ST-CUS04-008-FE-06 | - | - | `frontend/src/constants/addressMap.ts` | section 6, slice 8 |
| ST-CUS04-008-FE-07 | - | - | `frontend/resources/{en,hi}/assistant-ask.ts` | section 6, slice 8 |
| ST-CUS04-008-IN-01 | - | - | `frontend/tests/ux/ask-button.ux.spec.ts` | section 6, slice 8 |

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
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-04-avatar-card-window-v0.1.md, the story and the pseudo-code. |
