# Sub-tasks · US-CUS04-010 Customer sees the avatar window with the face, the state line and the controls

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS04-010** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS04-010 Customer sees the avatar window with the face, the state line and the controls |
| Epic | EPIC-CUS-04 (Avatar card and conversation window) |
| Layer | Front end |
| Story size | High |
| Built from | LLD-EPIC-CUS-04-avatar-card-window-v0.1.md, slice 10; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 10 |
| Acceptance criteria | 14 (2 security) |
| Contracts | API-AST-01 |
| Items decided later (TBD) | TBD-CUS04-02 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an end-to-end test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS04-010-01 | AC-CUS-10-02 | Given the customer taps the Ask button, when the window opens (API-AST-01), then it shows the avatar in its idle animation, the welcome message (spoken and written), the suggested questions, a microphone button and a text box. | TC-CUS04-010-J01 | TC-CUS04-010-E01 | ST-CUS04-010-FE-01 |
| AC-US-CUS04-010-02 | AC-CUS-10-03 | Given the window is open, when the customer taps Close, then any video and any microphone capture stop, the microphone is released, and the customer returns to the screen the window was opened from with nothing lost on it. | TC-CUS04-010-J02 | TC-CUS04-010-E02 | ST-CUS04-010-FE-01 |
| AC-US-CUS04-010-03 | AC-CUS-10-04 | Given the window is open, when it shows, then the avatar frame shows the tenant's assistant name, picture and the label 'AI assistant'; when the tenant has supplied no picture, the default friendly character (Mitra) is shown. | TC-CUS04-010-J03 | TC-CUS04-010-E03 | ST-CUS04-010-FE-01 |
| AC-US-CUS04-010-04 | AC-CUS-10-05 | Given a tenant has chosen a look and voice from the catalogue, when the window opens, then that avatar is shown; Phase 1 uses an illustrated character. | TC-CUS04-010-J04 | TC-CUS04-010-E04 | ST-CUS04-010-FE-01 |
| AC-US-CUS04-010-05 | AC-CUS-10-06 | Given the window is open, when the customer reads the window, then a short line under the avatar says which of these states it is in: first view, waiting for a question, listening, thinking, loading the video, playing the answer, answer finished, new chat. | TC-CUS04-010-J05 | TC-CUS04-010-E05 | ST-CUS04-010-FE-01 |
| {blue}AC-US-CUS04-010-06{/blue} | AC-CUS-10-07 | {blue}Given the window is open on a kiosk, tablet or computer, then the avatar is on the left and the conversation on the right; on a phone the avatar sits at the top in a smaller frame, the conversation is below and the microphone and text box are fixed at the bottom.{/blue} | TC-CUS04-010-J06 | TC-CUS04-010-E06 | ST-CUS04-010-FE-01 |
| AC-US-CUS04-010-07 | AC-CUS-10-12 | Given the window shows the sound switch, replay, New chat and Close, when the customer turns sound off, then the voice stops and subtitles stay on; when the customer taps replay, then the last answer video plays again. | TC-CUS04-010-J07 | TC-CUS04-010-E07 | ST-CUS04-010-FE-01 |
| AC-US-CUS04-010-08 | AC-CUS-10-13 | Given the window holds a conversation, when the customer taps New chat, then any video stops, the transcript is cleared and the avatar, welcome message and suggested questions return to the first view. | TC-CUS04-010-J08 | TC-CUS04-010-E08 | ST-CUS04-010-FE-01 |
| AC-US-CUS04-010-09 | AC-CUS-10-14 | Given the avatar was swapped, when the window opens, then it works the same way and the content, scores and records are not changed (see also the platform criterion on swapping). | TC-CUS04-010-J09 | TC-CUS04-010-E09 | ST-CUS04-010-FE-01 |
| AC-US-CUS04-010-10 | AC-CUS-10-25 | Given the transcript holds questions and answers, when the window stays open, then every question and its answer text stay in the transcript in the customer's language; no voice recording is kept. | TC-CUS04-010-J10 | TC-CUS04-010-E10 | ST-CUS04-010-FE-01 |
| AC-US-CUS04-010-11 | AC-CUS-04-X-06 | Given the session ends (FR-012), when the next screen shows, then the conversation and the transcript of that session are cleared. | TC-CUS04-010-J11 | TC-CUS04-010-E11 | ST-CUS04-010-FE-01 |
| AC-US-CUS04-010-12 | AC-CUS-04-X-01 | Given the tenant's avatar is changed, when the window shows it, then the content, scores and records the customer sees are unchanged. | TC-CUS04-010-J12 | TC-CUS04-010-E12 | ST-CUS04-010-FE-01 |
| AC-US-CUS04-010-13 | AC-SEC-CUS-10-04 | Given a typed or spoken question or an answer that contains markup or script, when it is shown in the transcript, then it is shown as text and does not run. | TC-CUS04-010-S01 (security) | - | ST-CUS04-010-FE-06 |
| AC-US-CUS04-010-14 | AC-SEC-CUS-10-11 | Given the customer's session ends (sign-out, idle time, administrator action), when the next assistant request arrives, then it is refused and the transcript on the screen is cleared. | TC-CUS04-010-S02 (security) | - | ST-CUS04-010-FE-07 |

| Contract | Contract check | Card |
|---|---|---|
| API-AST-01 | TC-CUS04-010-C01 | ST-CUS04-010-FE-01 |

The UX cases (one per state of the screen, at 390 px and 1440 px, English and Hindi) are owned by card ST-CUS04-010-FE-01:

| UX case | Screen and state | HF page |
|---|---|---|
| UX-CUS-10-first-view | CUS-10 first view | HF-CUS-10-avatar-conversation-window.html#first-view |
| UX-CUS-10-answer-finished | CUS-10 answer finished | HF-CUS-10-avatar-conversation-window.html#answer-finished |
| UX-CUS-10-other-states-23 | CUS-10 other states (23) | HF-CUS-10-avatar-conversation-window.html#other-states-23 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| OutputEncoder | ST-PLT01-003-FE-01 | ST-CUS04-010-FE-02, ST-CUS04-010-FE-06, ST-CUS04-010-FE-07 |
| SessionEnd | ST-PLT01-010-BE-06 | ST-CUS04-010-FE-07 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| useAssistantWindow | ST-CUS04-008-FE-02 | ST-CUS04-010-FE-02 |
| AnswerVideo | ST-CUS04-013-FE-03 | ST-CUS04-010-FE-03 |
| WindowStateCards | ST-CUS04-014-FE-03 | ST-CUS04-010-FE-08 |

## 4. Work order (test first)

Start with card ST-CUS04-010-FE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS04-010-FE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS04-010-IN-01 | supporting unit test | AvatarWindowUxSpec: run |
| 2 | ST-CUS04-010-FE-08 | supporting unit test | WindowStateMachine: next, stateLabel |
| 3 | ST-CUS04-010-FE-07 | TC-CUS04-010-S02 | TranscriptStore: add, clear, listToday, setAvatarState |
| 4 | ST-CUS04-010-FE-09 | supporting unit test | WindowText: (text, both languages) |
| 5 | ST-CUS04-010-FE-02 | supporting unit test | ConversationWindow: render, onClose, onNewChat |
| 6 | ST-CUS04-010-FE-03 | supporting unit test | AvatarStage: render |
| 7 | ST-CUS04-010-FE-04 | supporting unit test | StateLine: render |
| 8 | ST-CUS04-010-FE-05 | supporting unit test | WindowControls: render |
| 9 | ST-CUS04-010-FE-06 | TC-CUS04-010-S01 | Transcript: render |
| 10 | ST-CUS04-010-FE-01 | TC-CUS04-010-E01, TC-CUS04-010-J01, TC-CUS04-010-E02, TC-CUS04-010-J02, TC-CUS04-010-E03, TC-CUS04-010-J03, TC-CUS04-010-E04, TC-CUS04-010-J04, TC-CUS04-010-E05, TC-CUS04-010-J05, TC-CUS04-010-E06, TC-CUS04-010-J06, TC-CUS04-010-E07, TC-CUS04-010-J07, TC-CUS04-010-E08, TC-CUS04-010-J08, TC-CUS04-010-E09, TC-CUS04-010-J09, TC-CUS04-010-E10, TC-CUS04-010-J10, TC-CUS04-010-E11, TC-CUS04-010-J11, TC-CUS04-010-E12, TC-CUS04-010-J12, TC-CUS04-010-C01 | AssistantRoute: default |

## 5. The sub-tasks

### ST-CUS04-010-FE-01 AssistantRoute

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/app/(customer)/assistant/page.tsx` (new). |
| Classes and methods | AssistantRoute: default |
| What to do | `default`: Render ConversationWindow inside CustomerShell. No logic here (F1).<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | ConversationWindow (ST-CUS04-010-FE-02) |
| Test first | Cases TC-CUS04-010-C01, TC-CUS04-010-E01, TC-CUS04-010-E02, TC-CUS04-010-E03, TC-CUS04-010-E04, TC-CUS04-010-E05, TC-CUS04-010-E06, TC-CUS04-010-E07, TC-CUS04-010-E08, TC-CUS04-010-E09, TC-CUS04-010-E10, TC-CUS04-010-E11, TC-CUS04-010-E12, TC-CUS04-010-J01, TC-CUS04-010-J02, TC-CUS04-010-J03, TC-CUS04-010-J04, TC-CUS04-010-J05, TC-CUS04-010-J06, TC-CUS04-010-J07, TC-CUS04-010-J08, TC-CUS04-010-J09, TC-CUS04-010-J10, TC-CUS04-010-J11, TC-CUS04-010-J12. Component test: the route renders its feature component inside the shell and holds no logic. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/src/app/(customer)/assistant/page.tsx` |
| HF reference | HF-CUS-10-avatar-conversation-window.html; states first-view, answer-finished, other-states-23; blocks the whole screen; UX cases UX-CUS-10-first-view, UX-CUS-10-answer-finished, UX-CUS-10-other-states-23 |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS04-010-C01, TC-CUS04-010-E01, TC-CUS04-010-E02, TC-CUS04-010-E03, TC-CUS04-010-E04, TC-CUS04-010-E05, TC-CUS04-010-E06, TC-CUS04-010-E07, TC-CUS04-010-E08, TC-CUS04-010-E09, TC-CUS04-010-E10, TC-CUS04-010-E11, TC-CUS04-010-E12, TC-CUS04-010-J01, TC-CUS04-010-J02, TC-CUS04-010-J03, TC-CUS04-010-J04, TC-CUS04-010-J05, TC-CUS04-010-J06, TC-CUS04-010-J07, TC-CUS04-010-J08, TC-CUS04-010-J09, TC-CUS04-010-J10, TC-CUS04-010-J11, TC-CUS04-010-J12). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-010-FE-02 ConversationWindow

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `frontend/src/features/assistant/components/ConversationWindow/ConversationWindow.tsx` (new). Test file: `frontend/src/features/assistant/components/ConversationWindow/ConversationWindow.test.tsx`. |
| Classes and methods | ConversationWindow: render, onClose, onNewChat |
| What to do | `render`:<br>1. Open from useAssistantWindow (AST-01).<br>2. AvatarStage keeps one frame for the idle animation and the answer video.<br>3. StateLine shows the label of the state from WindowStateMachine.stateLabel.<br>4. Transcript shows every question and answer through OutputEncoder.render, as text only.<br>5. Close and New chat call TranscriptStore.clear and release the microphone.<br>`onClose`: TranscriptStore.clear and release the microphone (useVoiceCapture.release); go back to the screen the customer came from.<br>`onNewChat`: TranscriptStore.clear, release the microphone and return the window to its first view. |
| Depends on | useAssistantWindow (ST-CUS04-008-FE-02); WindowStateMachine.stateLabel (ST-CUS04-010-FE-08); Transcript.render (ST-CUS04-010-FE-06); TranscriptStore.clear (ST-CUS04-010-FE-07); OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01); AvatarStage (ST-CUS04-010-FE-03); StateLine (ST-CUS04-010-FE-04) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CUS04-010. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/src/features/assistant/components/ConversationWindow/ConversationWindow.tsx` |
| HF reference | HF-CUS-10-avatar-conversation-window.html; states first-view, answer-finished, other-states-23; blocks CUS-10 first view; CUS-10 answer finished; UX cases UX-CUS-10-first-view, UX-CUS-10-answer-finished, UX-CUS-10-other-states-23 |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-010-FE-03 AvatarStage

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/assistant/components/AvatarStage/AvatarStage.tsx` (new). Test file: `frontend/src/features/assistant/components/AvatarStage/AvatarStage.test.tsx`. |
| Classes and methods | AvatarStage: render |
| What to do | `render`:<br>1. Show the face with the animation of the current state (idle, listening, thinking, speaking) or the answer video when AnswerVideo plays.<br>2. The label 'AI assistant' is always shown; subtitles are always on. |
| Depends on | AnswerVideo (ST-CUS04-013-FE-03) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CUS04-010. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/src/features/assistant/components/AvatarStage/AvatarStage.tsx` |
| HF reference | HF-CUS-10-avatar-conversation-window.html; states first-view, answer-finished, other-states-23; blocks CUS-10 first view; CUS-10 other states (23); UX cases UX-CUS-10-first-view, UX-CUS-10-answer-finished, UX-CUS-10-other-states-23 |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-010-FE-04 StateLine

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/assistant/components/StateLine/StateLine.tsx` (new). Test file: `frontend/src/features/assistant/components/StateLine/StateLine.test.tsx`. |
| Classes and methods | StateLine: render |
| What to do | `render`: Show the text for the current state through WindowStateMachine.stateLabel and UseText; the timer shows while listening. |
| Depends on | WindowStateMachine.stateLabel (ST-CUS04-010-FE-08) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CUS04-010. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/src/features/assistant/components/StateLine/StateLine.tsx` |
| HF reference | HF-CUS-10-avatar-conversation-window.html; states first-view, answer-finished, other-states-23; blocks CUS-10 first view; CUS-10 other states (23); UX cases UX-CUS-10-first-view, UX-CUS-10-answer-finished, UX-CUS-10-other-states-23 |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-010-FE-05 WindowControls

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/assistant/components/WindowControls/WindowControls.tsx` (new). Test file: `frontend/src/features/assistant/components/WindowControls/WindowControls.test.tsx`. |
| Classes and methods | WindowControls: render |
| What to do | `render`: Show Ask again after an answer, New chat and Close with text from UseText; each is a large touch target. |
| Depends on | none (can start at once) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CUS04-010. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/src/features/assistant/components/WindowControls/WindowControls.tsx` |
| HF reference | HF-CUS-10-avatar-conversation-window.html; states first-view, answer-finished, other-states-23; blocks CUS-10 first view; CUS-10 answer finished; UX cases UX-CUS-10-first-view, UX-CUS-10-answer-finished, UX-CUS-10-other-states-23 |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-010-FE-06 Transcript

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/assistant/components/Transcript/Transcript.tsx` (new). Test file: `frontend/src/features/assistant/components/Transcript/Transcript.test.tsx`. |
| Classes and methods | Transcript: render |
| What to do | **Call OutputEncoder** (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) for control A03; do not rebuild it.<br>`render`: Show every line from TranscriptStore through OutputEncoder.render as text only, never markup; keep the newest line in view. |
| Depends on | TranscriptStore (ST-CUS04-010-FE-07); OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) |
| Test first | Cases TC-CUS04-010-S01. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/src/features/assistant/components/Transcript/Transcript.tsx` |
| OWASP | A03 · AC-SEC-CUS-10-04 · Questions and answers in the transcript are shown as text; script does not run |
| HF reference | HF-CUS-10-avatar-conversation-window.html; states first-view, answer-finished, other-states-23; blocks CUS-10 first view; CUS-10 answer finished; UX cases UX-CUS-10-first-view, UX-CUS-10-answer-finished, UX-CUS-10-other-states-23 |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS04-010-S01). The security test TC-CUS04-010-S01 of AC-SEC-CUS-10-04 passes, and `@owasp A03 AC-SEC-CUS-10-04` is in the class block of the pseudo-code; the class is not marked built before. The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-010-FE-07 TranscriptStore

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/assistant/store/conversation.store.ts` (new). Test file: `frontend/src/features/assistant/store/conversation.store.test.ts`. |
| Classes and methods | TranscriptStore: add, clear, listToday, setAvatarState |
| What to do | **Call SessionEnd** (LLD-EPIC-PLT-01, ST-PLT01-010-BE-06) for control A07; do not rebuild it.<br>`add`: Append the line (kind, text, time) to the window memory; the text is always shown through OutputEncoder.render.<br>`clear`: When the session ends (sign-out, idle time, administrator action) and the next assistant request is refused, clear the transcript and show the session-ended screen (EPIC-CUS-02).<br>`listToday`: Return only this customer's questions and answers from the window memory; nothing is read from the server.<br>`setAvatarState`: Store the state name given by WindowStateMachine; it never holds a server list. |
| Depends on | SessionEnd (LLD-EPIC-PLT-01, ST-PLT01-010-BE-06); SessionEndedScreen (owner epic or framework; use the stand-in port until it exists); OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01); WindowStateMachine (ST-CUS04-010-FE-08) |
| Test first | Cases TC-CUS04-010-S02. Unit test (Vitest): set, read, clear; nothing is kept after clear. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/src/features/assistant/store/conversation.store.ts` |
| OWASP | A07 · AC-SEC-CUS-10-11 · When the session ends the transcript is cleared |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-10-avatar-conversation-window.html; UX-CUS-10-first-view, UX-CUS-10-answer-finished, UX-CUS-10-other-states-23) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS04-010-S02). The security test TC-CUS04-010-S02 of AC-SEC-CUS-10-11 passes, and `@owasp A07 AC-SEC-CUS-10-11` is in the class block of the pseudo-code; the class is not marked built before. The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-010-FE-08 WindowStateMachine

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/assistant/utils/window-state-machine.ts` (new). Test file: `frontend/src/features/assistant/utils/window-state-machine.test.ts`. |
| Classes and methods | WindowStateMachine: next, stateLabel |
| What to do | `next`:<br>1. Take the current state and an event (open, listening, sent, waiting after 3, 8, 15 or 30 seconds, answered, refused, failed, closed) and return the next state.<br>2. An event that is not allowed from the current state leaves the state as it is.<br>`stateLabel`: Return the text key of the state line for a state; the window and the review page WindowStateCards read the same list. |
| Depends on | WindowStateCards (ST-CUS04-014-FE-03) |
| Test first | Unit test (Vitest): the helper does what its pseudo-code says. No case id of its own: it carries US-CUS04-010. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/src/features/assistant/utils/window-state-machine.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-10-avatar-conversation-window.html; UX-CUS-10-first-view, UX-CUS-10-answer-finished, UX-CUS-10-other-states-23) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-010-FE-09 WindowText

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/resources/{en,hi}/assistant-window.ts` (new). |
| Classes and methods | WindowText: (text, both languages) |
| What to do | 1. LLD says: (text, both languages)<br>2. Per the LLD slice 10: (text, both languages) |
| Depends on | none (can start at once) |
| Test first | Unit test: every key exists in English and Hindi. No case id of its own: it carries US-CUS04-010. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/resources/{en,hi}/assistant-window.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-10-avatar-conversation-window.html; UX-CUS-10-first-view, UX-CUS-10-answer-finished, UX-CUS-10-other-states-23) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-010-IN-01 AvatarWindowUxSpec

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/tests/ux/avatar-window.ux.spec.ts` (new). Test file: `frontend/tests/ux/avatar-window.ux.spec.test.ts`. |
| Classes and methods | AvatarWindowUxSpec: run |
| What to do | `run`:<br>1. First view and answer finished; the frame holds the idle animation and the answer video in the same place so nothing moves when they swap.<br>2. One case per state drawn on the HF page (UX-CUS-nn-state ids of the sub-task document), at 390 px and 1440 px, in English and Hindi, with an axe check and no overlap of boxes. |
| Depends on | none (can start at once) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-CUS04-010. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/tests/ux/avatar-window.ux.spec.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-10-avatar-conversation-window.html; UX-CUS-10-first-view, UX-CUS-10-answer-finished, UX-CUS-10-other-states-23) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS04-010-FE-01 | AC-US-CUS04-010-01, AC-US-CUS04-010-02, AC-US-CUS04-010-03, AC-US-CUS04-010-04, AC-US-CUS04-010-05, {blue}AC-US-CUS04-010-06, AC-US-CUS04-010-07, AC-US-CUS04-010-08, AC-US-CUS04-010-09, AC-US-CUS04-010-10, AC-US-CUS04-010-11, AC-US-CUS04-010-12 | TC-CUS04-010-E01, TC-CUS04-010-J01, TC-CUS04-010-E02, TC-CUS04-010-J02, TC-CUS04-010-E03, TC-CUS04-010-J03, TC-CUS04-010-E04, TC-CUS04-010-J04, TC-CUS04-010-E05, TC-CUS04-010-J05, TC-CUS04-010-E06, TC-CUS04-010-J06, TC-CUS04-010-E07, TC-CUS04-010-J07, TC-CUS04-010-E08, TC-CUS04-010-J08, TC-CUS04-010-E09, TC-CUS04-010-J09, TC-CUS04-010-E10, TC-CUS04-010-J10, TC-CUS04-010-E11, TC-CUS04-010-J11, TC-CUS04-010-E12, TC-CUS04-010-J12, TC-CUS04-010-C01 | `frontend/src/app/(customer)/assistant/page.tsx` | section 6, slice 10 |
| ST-CUS04-010-FE-02 | - | - | `frontend/src/features/assistant/components/ConversationWindow/ConversationWindow.tsx` | section 6, slice 10 |
| ST-CUS04-010-FE-03 | - | - | `frontend/src/features/assistant/components/AvatarStage/AvatarStage.tsx` | section 6, slice 10 |
| ST-CUS04-010-FE-04 | - | - | `frontend/src/features/assistant/components/StateLine/StateLine.tsx` | section 6, slice 10 |
| ST-CUS04-010-FE-05 | - | - | `frontend/src/features/assistant/components/WindowControls/WindowControls.tsx` | section 6, slice 10 |
| ST-CUS04-010-FE-06 | AC-US-CUS04-010-13 | TC-CUS04-010-S01 | `frontend/src/features/assistant/components/Transcript/Transcript.tsx` | section 6, slice 10 |
| ST-CUS04-010-FE-07 | AC-US-CUS04-010-14 | TC-CUS04-010-S02 | `frontend/src/features/assistant/store/conversation.store.ts` | section 6, slice 10 |
| ST-CUS04-010-FE-08 | - | - | `frontend/src/features/assistant/utils/window-state-machine.ts` | section 6, slice 10 |
| ST-CUS04-010-FE-09 | - | - | `frontend/resources/{en,hi}/assistant-window.ts` | section 6, slice 10 |
| ST-CUS04-010-IN-01 | - | - | `frontend/tests/ux/avatar-window.ux.spec.ts` | section 6, slice 10 |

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
| TBD-CUS04-02 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-04-avatar-card-window-v0.1.md, the story and the pseudo-code. |
