# Sub-tasks · US-CUS04-009 Customer reads the assistant card, the transcript and the day's questions

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS04-009** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS04-009 Customer reads the assistant card, the transcript and the day's questions |
| Epic | EPIC-CUS-04 (Avatar card and conversation window) |
| Layer | Front end |
| Story size | Medium |
| Built from | LLD-EPIC-CUS-04-avatar-card-window-v0.1.md, slice 9; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 7 |
| Acceptance criteria | 9 (1 security) |
| Contracts | API-PRG-03 |
| Items decided later (TBD) | TBD-CUS04-09 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an end-to-end test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS04-009-01 | AC-CUS-09-01 | Given a signed-in customer opens the assistant card, when the card shows, then it shows the tenant's assistant name, picture and the label 'AI assistant' (tenant settings), the transcript lines with the line being read highlighted, read-aloud and sound buttons, Ask a question and Close. | TC-CUS04-009-J01 | TC-CUS04-009-E01 | ST-CUS04-009-FE-01 |
| AC-US-CUS04-009-02 | AC-CUS-09-02 | Given the card is open, when the customer reads the transcript lines, then subtitles are always on, and tapping a line moves the highlight to that line. | TC-CUS04-009-J02 | TC-CUS04-009-E02 | ST-CUS04-009-FE-01 |
| AC-US-CUS04-009-03 | AC-CUS-09-03 | Given the card is open, when the customer turns the sound switch off, then the voice stops and the subtitles stay on. | TC-CUS04-009-J03 | TC-CUS04-009-E03 | ST-CUS04-009-FE-01 |
| AC-US-CUS04-009-04 | AC-CUS-09-04 | Given the card is open, when the customer taps Ask a question, then the conversation window (CUS-10) opens; when the customer taps Close or the back arrow, then the card closes and the customer returns to the screen it was opened from. | TC-CUS04-009-J04 | TC-CUS04-009-E04 | ST-CUS04-009-FE-01 |
| AC-US-CUS04-009-05 | AC-CUS-09-05 | Given the card lists 'Your questions today', when the session ends, then the list is cleared. | TC-CUS04-009-J05 | TC-CUS04-009-E05 | ST-CUS04-009-FE-01 |
| AC-US-CUS04-009-06 | AC-CUS-09-06 | Given the customer has asked nothing yet, when the card opens, then 'Your questions today' shows the empty message and the Ask a question button. | TC-CUS04-009-J06 | TC-CUS04-009-E06 | ST-CUS04-009-FE-01 |
| AC-US-CUS04-009-07 | AC-CUS-09-07 | Given speech is not available on the device or for the tenant, when the card opens, then the microphone and read-aloud buttons show as not available, the text box stays ready and no progress is lost. | TC-CUS04-009-J07 | TC-CUS04-009-E07 | ST-CUS04-009-FE-01 |
| AC-US-CUS04-009-08 | AC-CUS-09-08 | Given the customer's language is Hindi, when the card opens, then the card, the labels and the transcript lines are shown in Hindi. | TC-CUS04-009-J08 | TC-CUS04-009-E08 | ST-CUS04-009-FE-01 |
| AC-US-CUS04-009-09 | AC-SEC-CUS-09-01 | Given a signed-in customer, when the card lists 'Your questions today', then only the questions and answers of that customer's own session are shown. | TC-CUS04-009-S01 (security) | - | ST-CUS04-009-FE-03 |

The UX cases (one per state of the screen, at 390 px and 1440 px, English and Hindi) are owned by card ST-CUS04-009-FE-01:

| UX case | Screen and state | HF page |
|---|---|---|
| UX-CUS-09-main | CUS-09 main | HF-CUS-09-assistant-card-expanded.html |
| UX-CUS-09-speech-not-available-text-only | CUS-09 speech not available, text only | HF-CUS-09-assistant-card-expanded.html#speech-not-available-text-only |
| UX-CUS-09-no-questions-asked-yet | CUS-09 no questions yet | HF-CUS-09-assistant-card-expanded.html#no-questions-asked-yet |
| UX-CUS-09-hindi-transcript | CUS-09 Hindi transcript | HF-CUS-09-assistant-card-expanded.html#hindi-transcript |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| OutputEncoder | ST-PLT01-003-FE-01 | ST-CUS04-009-FE-02, ST-CUS04-009-FE-03 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| TranscriptStore | ST-CUS04-010-FE-07 | ST-CUS04-009-FE-03 |

## 4. Work order (test first)

Start with card ST-CUS04-009-FE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS04-009-FE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS04-009-IN-01 | supporting unit test | AssistantCardUxSpec: run |
| 2 | ST-CUS04-009-FE-06 | supporting unit test | CardText: (text, both languages) |
| 3 | ST-CUS04-009-FE-02 | supporting unit test | AssistantCard: render |
| 4 | ST-CUS04-009-FE-03 | TC-CUS04-009-S01 | QuestionsToday: render |
| 5 | ST-CUS04-009-FE-04 | supporting unit test | SoundSwitch: render, onToggle |
| 6 | ST-CUS04-009-FE-05 | supporting unit test | UnavailableNotice: render |
| 7 | ST-CUS04-009-FE-01 | TC-CUS04-009-E01, TC-CUS04-009-J01, TC-CUS04-009-E02, TC-CUS04-009-J02, TC-CUS04-009-E03, TC-CUS04-009-J03, TC-CUS04-009-E04, TC-CUS04-009-J04, TC-CUS04-009-E05, TC-CUS04-009-J05, TC-CUS04-009-E06, TC-CUS04-009-J06, TC-CUS04-009-E07, TC-CUS04-009-J07, TC-CUS04-009-E08, TC-CUS04-009-J08 | AssistantGuideRoute: default |

## 5. The sub-tasks

### ST-CUS04-009-FE-01 AssistantGuideRoute

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/app/(customer)/assistant/guide/page.tsx` (new). |
| Classes and methods | AssistantGuideRoute: default |
| What to do | `default`: Render AssistantCard inside CustomerShell. No logic here (F1).<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | AssistantCard (ST-CUS04-009-FE-02) |
| Test first | Cases TC-CUS04-009-E01, TC-CUS04-009-E02, TC-CUS04-009-E03, TC-CUS04-009-E04, TC-CUS04-009-E05, TC-CUS04-009-E06, TC-CUS04-009-E07, TC-CUS04-009-E08, TC-CUS04-009-J01, TC-CUS04-009-J02, TC-CUS04-009-J03, TC-CUS04-009-J04, TC-CUS04-009-J05, TC-CUS04-009-J06, TC-CUS04-009-J07, TC-CUS04-009-J08. Component test: the route renders its feature component inside the shell and holds no logic. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/src/app/(customer)/assistant/guide/page.tsx` |
| HF reference | HF-CUS-09-assistant-card-expanded.html; states main, speech-not-available-text-only, no-questions-asked-yet, hindi-transcript; blocks the whole screen; UX cases UX-CUS-09-main, UX-CUS-09-speech-not-available-text-only, UX-CUS-09-no-questions-asked-yet, UX-CUS-09-hindi-transcript |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS04-009-E01, TC-CUS04-009-E02, TC-CUS04-009-E03, TC-CUS04-009-E04, TC-CUS04-009-E05, TC-CUS04-009-E06, TC-CUS04-009-E07, TC-CUS04-009-E08, TC-CUS04-009-J01, TC-CUS04-009-J02, TC-CUS04-009-J03, TC-CUS04-009-J04, TC-CUS04-009-J05, TC-CUS04-009-J06, TC-CUS04-009-J07, TC-CUS04-009-J08). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-009-FE-02 AssistantCard

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/assistant/components/AssistantCard/AssistantCard.tsx` (new). Test file: `frontend/src/features/assistant/components/AssistantCard/AssistantCard.test.tsx`. |
| Classes and methods | AssistantCard: render |
| What to do | `render`:<br>1. Read the lesson text lines through useLesson of EPIC-CUS-03 (the transcript is the lesson text read aloud).<br>2. Show every line through OutputEncoder.render (text, never markup).<br>3. On a phone show the smaller guide with the same behaviour (FR-023.4).<br>4. Ask a question opens the window. |
| Depends on | useLesson (owner epic or framework; use the stand-in port until it exists); OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01); SoundSwitch.render (ST-CUS04-009-FE-04); QuestionsToday.render (ST-CUS04-009-FE-03) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CUS04-009. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/src/features/assistant/components/AssistantCard/AssistantCard.tsx` |
| HF reference | HF-CUS-09-assistant-card-expanded.html; states main, speech-not-available-text-only, no-questions-asked-yet, hindi-transcript; blocks CUS-09 main; CUS-09 speech not available, text only; CUS-09 Hindi transcript; UX cases UX-CUS-09-main, UX-CUS-09-speech-not-available-text-only, UX-CUS-09-no-questions-asked-yet, UX-CUS-09-hindi-transcript |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-009-FE-03 QuestionsToday

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/assistant/components/QuestionsToday/QuestionsToday.tsx` (new). Test file: `frontend/src/features/assistant/components/QuestionsToday/QuestionsToday.test.tsx`. |
| Classes and methods | QuestionsToday: render |
| What to do | **Call SessionGuard** (LLD-EPIC-PLT-01, ST-PLT01-010-BE-08) for control A01; do not rebuild it.<br>`render`: List only the questions and answers of this customer's own session from the window's memory (TranscriptStore.listToday); nothing is read from the server and the list is cleared when the session ends. |
| Depends on | TranscriptStore.listToday (ST-CUS04-010-FE-07); OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) |
| Test first | Cases TC-CUS04-009-S01. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/src/features/assistant/components/QuestionsToday/QuestionsToday.tsx` |
| OWASP | A01 · AC-SEC-CUS-09-01 · The card lists only this customer's own session questions |
| HF reference | HF-CUS-09-assistant-card-expanded.html; states main, speech-not-available-text-only, no-questions-asked-yet, hindi-transcript; blocks CUS-09 main; CUS-09 no questions yet; UX cases UX-CUS-09-main, UX-CUS-09-speech-not-available-text-only, UX-CUS-09-no-questions-asked-yet, UX-CUS-09-hindi-transcript |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS04-009-S01). The security test TC-CUS04-009-S01 of AC-SEC-CUS-09-01 passes, and `@owasp A01 AC-SEC-CUS-09-01` is in the class block of the pseudo-code; the class is not marked built before. The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-009-FE-04 SoundSwitch

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/assistant/components/SoundSwitch/SoundSwitch.tsx` (new). Test file: `frontend/src/features/assistant/components/SoundSwitch/SoundSwitch.test.tsx`. |
| Classes and methods | SoundSwitch: render, onToggle |
| What to do | `render`: Show 'Read aloud' and 'Sound on' or off; the label and the state are text, colour is never the only signal.<br>`onToggle`: Flip the sound flag in the window state; the choice is kept only for the open window. |
| Depends on | none (can start at once) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CUS04-009. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/src/features/assistant/components/SoundSwitch/SoundSwitch.tsx` |
| HF reference | HF-CUS-09-assistant-card-expanded.html; states main, speech-not-available-text-only, no-questions-asked-yet, hindi-transcript; blocks CUS-09 main; UX cases UX-CUS-09-main, UX-CUS-09-speech-not-available-text-only, UX-CUS-09-no-questions-asked-yet, UX-CUS-09-hindi-transcript |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-009-FE-05 UnavailableNotice

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/assistant/components/UnavailableNotice/UnavailableNotice.tsx` (new). Test file: `frontend/src/features/assistant/components/UnavailableNotice/UnavailableNotice.test.tsx`. |
| Classes and methods | UnavailableNotice: render |
| What to do | `render`: Show the text from UseText; the transcript lines stay visible so that the customer can read. |
| Depends on | none (can start at once) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CUS04-009. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/src/features/assistant/components/UnavailableNotice/UnavailableNotice.tsx` |
| HF reference | HF-CUS-09-assistant-card-expanded.html; states main, speech-not-available-text-only, no-questions-asked-yet, hindi-transcript; blocks CUS-09 speech not available, text only; UX cases UX-CUS-09-main, UX-CUS-09-speech-not-available-text-only, UX-CUS-09-no-questions-asked-yet, UX-CUS-09-hindi-transcript |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-009-FE-06 CardText

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/resources/{en,hi}/assistant-card.ts` (new). |
| Classes and methods | CardText: (text, both languages) |
| What to do | 1. LLD says: (text, both languages)<br>2. Per the LLD slice 9: (text, both languages) |
| Depends on | none (can start at once) |
| Test first | Unit test: every key exists in English and Hindi. No case id of its own: it carries US-CUS04-009. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/resources/{en,hi}/assistant-card.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-09-assistant-card-expanded.html; UX-CUS-09-main, UX-CUS-09-speech-not-available-text-only, UX-CUS-09-no-questions-asked-yet, UX-CUS-09-hindi-transcript) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-009-IN-01 AssistantCardUxSpec

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/tests/ux/assistant-card.ux.spec.ts` (new). Test file: `frontend/tests/ux/assistant-card.ux.spec.test.ts`. |
| Classes and methods | AssistantCardUxSpec: run |
| What to do | `run`:<br>1. Main, speech not available, no questions yet and Hindi transcript; the lines are text only and the day's questions come from the window memory.<br>2. One case per state drawn on the HF page (UX-CUS-nn-state ids of the sub-task document), at 390 px and 1440 px, in English and Hindi, with an axe check and no overlap of boxes. |
| Depends on | none (can start at once) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-CUS04-009. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/tests/ux/assistant-card.ux.spec.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-09-assistant-card-expanded.html; UX-CUS-09-main, UX-CUS-09-speech-not-available-text-only, UX-CUS-09-no-questions-asked-yet, UX-CUS-09-hindi-transcript) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS04-009-FE-01 | AC-US-CUS04-009-01, AC-US-CUS04-009-02, AC-US-CUS04-009-03, AC-US-CUS04-009-04, AC-US-CUS04-009-05, AC-US-CUS04-009-06, AC-US-CUS04-009-07, AC-US-CUS04-009-08 | TC-CUS04-009-E01, TC-CUS04-009-J01, TC-CUS04-009-E02, TC-CUS04-009-J02, TC-CUS04-009-E03, TC-CUS04-009-J03, TC-CUS04-009-E04, TC-CUS04-009-J04, TC-CUS04-009-E05, TC-CUS04-009-J05, TC-CUS04-009-E06, TC-CUS04-009-J06, TC-CUS04-009-E07, TC-CUS04-009-J07, TC-CUS04-009-E08, TC-CUS04-009-J08 | `frontend/src/app/(customer)/assistant/guide/page.tsx` | section 6, slice 9 |
| ST-CUS04-009-FE-02 | - | - | `frontend/src/features/assistant/components/AssistantCard/AssistantCard.tsx` | section 6, slice 9 |
| ST-CUS04-009-FE-03 | AC-US-CUS04-009-09 | TC-CUS04-009-S01 | `frontend/src/features/assistant/components/QuestionsToday/QuestionsToday.tsx` | section 6, slice 9 |
| ST-CUS04-009-FE-04 | - | - | `frontend/src/features/assistant/components/SoundSwitch/SoundSwitch.tsx` | section 6, slice 9 |
| ST-CUS04-009-FE-05 | - | - | `frontend/src/features/assistant/components/UnavailableNotice/UnavailableNotice.tsx` | section 6, slice 9 |
| ST-CUS04-009-FE-06 | - | - | `frontend/resources/{en,hi}/assistant-card.ts` | section 6, slice 9 |
| ST-CUS04-009-IN-01 | - | - | `frontend/tests/ux/assistant-card.ux.spec.ts` | section 6, slice 9 |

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
| TBD-CUS04-09 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-04-avatar-card-window-v0.1.md, the story and the pseudo-code. |
