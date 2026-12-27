# Sub-tasks · US-CNT03-010 Tenant Administrator keeps the approved answers on the assistant settings page (phase 2)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CNT03-010** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CNT03-010 Tenant Administrator keeps the approved answers on the assistant settings page (phase 2) |
| Epic | EPIC-CNT-03 (Assistant knowledge) |
| Layer | Front end |
| Story size | Medium |
| Built from | LLD-EPIC-CNT-03-assistant-knowledge-v0.1.md, slice 10; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 14 |
| Acceptance criteria | 3 (0 security) |
| Contracts | API-CNT-18, API-CNT-19, API-CNT-20, API-CNT-21 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an end-to-end test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CNT03-010-01 | AC-CNT03-31-02 | Given the Approved answers table, when it is read, then each row shows the ID, the customer question, the answer text, the languages that have text, a status (Draft, In review, Approved or Published, Retired) and Edit and Delete actions; the status words are to be fixed (P-3). | TC-CNT03-010-J01 | TC-CNT03-010-E01 | ST-CNT03-010-FE-02 |
| AC-US-CNT03-010-02 | AC-CNT03-31-05 | Given the Add approved answer panel, when it opens, then it shows Customer question, Answer (English), Answer (Hindi) with the note 'Needed before the answer can be Published', Status, Cancel and Save answer. | TC-CNT03-010-J02 | TC-CNT03-010-E02 | ST-CNT03-010-FE-02 |
| AC-US-CNT03-010-03 | AC-CNT03-31-14 | Given the tenant has no approved answers, when the page loads, then the table shows the 'No approved answers yet' state with an Add answer button and the assistant answers from the language model only if the switch is on. | TC-CNT03-010-J03 | TC-CNT03-010-E03 | ST-CNT03-010-FE-02 |

| Contract | Contract check | Card |
|---|---|---|
| API-CNT-18 | TC-CNT03-010-C18 | ST-CNT03-010-FE-02 |
| API-CNT-19 | TC-CNT03-010-C19 | ST-CNT03-010-FE-02 |
| API-CNT-20 | TC-CNT03-010-C20 | ST-CNT03-010-FE-02 |
| API-CNT-21 | TC-CNT03-010-C21 | ST-CNT03-010-FE-02 |

The UX cases (one per state of the screen, at 390 px and 1440 px, English and Hindi) are owned by card ST-CNT03-010-FE-02:

| UX case | Screen and state | HF page |
|---|---|---|
| UX-TEN-31-main | TEN-31 main view | HF-TEN-31-assistant-settings.html |
| UX-TEN-31-switch-off | TEN-31 switch off | HF-TEN-31-assistant-settings.html#switch-off |
| UX-TEN-31-limit-reached | TEN-31 limit reached | HF-TEN-31-assistant-settings.html#limit-reached |
| UX-TEN-31-no-approved-answers-yet | TEN-31 no approved answers yet | HF-TEN-31-assistant-settings.html#no-approved-answers-yet |
| UX-TEN-31-add-answer | TEN-31 add approved answer (dialog) | HF-TEN-31-assistant-settings.html#add-answer |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| OutputEncoder | ST-PLT01-003-FE-01 | ST-CNT03-010-FE-05 |

## 4. Work order (test first)

Start with card ST-CNT03-010-FE-02: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CNT03-010-FE-02 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CNT03-010-FE-13 | supporting unit test | ApprovedAnswerTypes: (types) |
| 2 | ST-CNT03-010-FE-14 | supporting unit test | AddressMap (assistant): (ROUTES: assistant settings, review) |
| 3 | ST-CNT03-010-FE-12 | supporting unit test | ApprovedAnswerSchema: parse |
| 4 | ST-CNT03-010-FE-04 | supporting unit test | AssistantSettingsApi: read, save |
| 5 | ST-CNT03-010-FE-11 | supporting unit test | ApprovedAnswerApi: list, create, save, remove |
| 6 | ST-CNT03-010-FE-03 | supporting unit test | useAssistantSettings: (hook) |
| 7 | ST-CNT03-010-FE-09 | supporting unit test | useApprovedAnswers: (hook) |
| 8 | ST-CNT03-010-FE-10 | supporting unit test | useAnswerActions: (hook) |
| 9 | ST-CNT03-010-FE-02 | TC-CNT03-010-E01, TC-CNT03-010-J01, TC-CNT03-010-E02, TC-CNT03-010-J02, TC-CNT03-010-E03, TC-CNT03-010-J03, TC-CNT03-010-C18, TC-CNT03-010-C19, TC-CNT03-010-C20, TC-CNT03-010-C21 | AssistantSettingsPage: render |
| 10 | ST-CNT03-010-FE-05 | supporting unit test | ApprovedAnswersPanel: render |
| 11 | ST-CNT03-010-FE-06 | supporting unit test | ApprovedAnswerTable: render |
| 12 | ST-CNT03-010-FE-07 | supporting unit test | ApprovedAnswerDialog: render |
| 13 | ST-CNT03-010-FE-08 | supporting unit test | DeleteAnswerDialog: render |
| 14 | ST-CNT03-010-FE-01 | supporting unit test | route /settings/assistant: (renders AssistantSettingsPage) |

## 5. The sub-tasks

### ST-CNT03-010-FE-01 route /settings/assistant (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/app/(console)/settings/assistant/page.tsx` (new). |
| Classes and methods | route /settings/assistant: (renders AssistantSettingsPage) |
| What to do | 1. LLD says: (renders AssistantSettingsPage)<br>2. Per the LLD slice 10: (renders AssistantSettingsPage) |
| Depends on | AssistantSettingsPage (ST-CNT03-010-FE-02) |
| Test first | Component test: the route renders its feature component inside the shell and holds no logic. No case id of its own: it carries US-CNT03-010. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/frontend/src/app/(console)/settings/assistant/page.tsx` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-TEN-31-assistant-settings.html; UX-TEN-31-main, UX-TEN-31-switch-off, UX-TEN-31-limit-reached, UX-TEN-31-no-approved-answers-yet, UX-TEN-31-add-answer) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-010-FE-02 AssistantSettingsPage (phase 2)

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/tenant-settings/components/AssistantSettingsPage/AssistantSettingsPage.tsx` (new). Test file: `frontend/src/features/tenant-settings/components/AssistantSettingsPage/AssistantSettingsPage.test.tsx`. |
| Classes and methods | AssistantSettingsPage: render |
| What to do | `render`:<br>1. useAssistantSettings reads API-SET-05.<br>2. Cards in order: Name, picture and labels; Language-model answers (switch with confirm dialogs for on and off; limit reached shows the limit state); Waiting messages; Approved answers (ApprovedAnswersPanel).<br>3. Save calls API-SET-06 with a new Idempotency-Key; 409 and 422 as TEN-01.<br>4. Picture through PictureField (CNT-01). The settings fields and their rules are built by EPIC-TEN-01; this page lays them out.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | useAssistantSettings (ST-CNT03-010-FE-03); AssistantSettingsApi.save (ST-CNT03-010-FE-04); PictureField (owner epic or framework; use the stand-in port until it exists); ConfirmDialog (owner epic or framework; use the stand-in port until it exists); StateMessage (owner epic or framework; use the stand-in port until it exists); ApprovedAnswersPanel (ST-CNT03-010-FE-05) |
| Test first | Cases TC-CNT03-010-C18, TC-CNT03-010-C19, TC-CNT03-010-C20, TC-CNT03-010-C21, TC-CNT03-010-E01, TC-CNT03-010-E02, TC-CNT03-010-E03, TC-CNT03-010-J01, TC-CNT03-010-J02, TC-CNT03-010-J03. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/frontend/src/features/tenant-settings/components/AssistantSettingsPage/AssistantSettingsPage.tsx` |
| HF reference | HF-TEN-31-assistant-settings.html; states main, switch-off, limit-reached, no-approved-answers-yet, add-answer; blocks Page head and Save; Card Name, picture and labels; Card Language-model answers; Card Waiting messages; UX cases UX-TEN-31-main, UX-TEN-31-switch-off, UX-TEN-31-limit-reached, UX-TEN-31-no-approved-answers-yet, UX-TEN-31-add-answer |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT03-010-C18, TC-CNT03-010-C19, TC-CNT03-010-C20, TC-CNT03-010-C21, TC-CNT03-010-E01, TC-CNT03-010-E02, TC-CNT03-010-E03, TC-CNT03-010-J01, TC-CNT03-010-J02, TC-CNT03-010-J03). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-010-FE-03 useAssistantSettings (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/tenant-settings/hooks/useAssistantSettings.ts` (new). Test file: `frontend/src/features/tenant-settings/hooks/useAssistantSettings.test.ts`. |
| Classes and methods | useAssistantSettings: (hook) |
| What to do | 1. LLD says: (hook)<br>2. Per the LLD slice 10: (hook) |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-CNT03-010. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/frontend/src/features/tenant-settings/hooks/useAssistantSettings.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-TEN-31-assistant-settings.html; UX-TEN-31-main, UX-TEN-31-switch-off, UX-TEN-31-limit-reached, UX-TEN-31-no-approved-answers-yet, UX-TEN-31-add-answer) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-010-FE-04 AssistantSettingsApi (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/tenant-settings/services/assistant-settings.service.ts` (new). Test file: `frontend/src/features/tenant-settings/services/assistant-settings.service.test.ts`. |
| Classes and methods | AssistantSettingsApi: read, save |
| What to do | `read`: GET the settings route (API-SET-05) through the shared api client.<br>`save`: PUT the settings route (API-SET-06) with an Idempotency-Key; field checks are on the server. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the call goes through ApiClient with the right method, address and body; answers map to the contract. No case id of its own: it carries US-CNT03-010. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/frontend/src/features/tenant-settings/services/assistant-settings.service.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-TEN-31-assistant-settings.html; UX-TEN-31-main, UX-TEN-31-switch-off, UX-TEN-31-limit-reached, UX-TEN-31-no-approved-answers-yet, UX-TEN-31-add-answer) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-010-FE-05 ApprovedAnswersPanel (phase 2)

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/content/components/ApprovedAnswersPanel/ApprovedAnswersPanel.tsx` (new). Test file: `frontend/src/features/content/components/ApprovedAnswersPanel/ApprovedAnswersPanel.test.tsx`. |
| Classes and methods | ApprovedAnswersPanel: render |
| What to do | `render`: useApprovedAnswers reads API-CNT-18 (server side, B19); ApprovedAnswerTable shows code, question, text, topic, a Pill for the status, video marks per language, Edit and Delete; no answers shows the empty state. Add and Edit open ApprovedAnswerDialog (question and text in English and Hindi, topic, suggested), Delete opens DeleteAnswerDialog. Every text goes through OutputEncoder.render (shown as text). |
| Depends on | useApprovedAnswers (ST-CNT03-010-FE-09); ApprovedAnswerTable (ST-CNT03-010-FE-06); ApprovedAnswerDialog (ST-CNT03-010-FE-07); DeleteAnswerDialog (ST-CNT03-010-FE-08); StateMessage (owner epic or framework; use the stand-in port until it exists); Pill (owner epic or framework; use the stand-in port until it exists); OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CNT03-010. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/frontend/src/features/content/components/ApprovedAnswersPanel/ApprovedAnswersPanel.tsx` |
| HF reference | HF-TEN-31-assistant-settings.html; states main, switch-off, limit-reached, no-approved-answers-yet, add-answer; blocks Card Approved answers (table-wrap); UX cases UX-TEN-31-main, UX-TEN-31-switch-off, UX-TEN-31-limit-reached, UX-TEN-31-no-approved-answers-yet, UX-TEN-31-add-answer |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-010-FE-06 ApprovedAnswerTable (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/components/ApprovedAnswerTable/ApprovedAnswerTable.tsx` (new). Test file: `frontend/src/features/content/components/ApprovedAnswerTable/ApprovedAnswerTable.test.tsx`. |
| Classes and methods | ApprovedAnswerTable: render |
| What to do | `render`: Show code, question, topic, status and the video flags for each language; sort and search through ApprovedAnswerApi.list; show the empty state when there are none. |
| Depends on | ApprovedAnswerApi.list (ST-CNT03-010-FE-11) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CNT03-010. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/frontend/src/features/content/components/ApprovedAnswerTable/ApprovedAnswerTable.tsx` |
| HF reference | HF-TEN-31-assistant-settings.html; states main, switch-off, limit-reached, no-approved-answers-yet, add-answer; blocks Card Approved answers (table-wrap); UX cases UX-TEN-31-main, UX-TEN-31-switch-off, UX-TEN-31-limit-reached, UX-TEN-31-no-approved-answers-yet, UX-TEN-31-add-answer |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-010-FE-07 ApprovedAnswerDialog (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/components/ApprovedAnswerDialog/ApprovedAnswerDialog.tsx` (new). Test file: `frontend/src/features/content/components/ApprovedAnswerDialog/ApprovedAnswerDialog.test.tsx`. |
| Classes and methods | ApprovedAnswerDialog: render |
| What to do | `render`: Show question, text in both languages, topic and status; check with ApprovedAnswerSchema; save through ApprovedAnswerApi with an idempotency key; keep the base version to meet a stale save. |
| Depends on | ApprovedAnswerSchema (ST-CNT03-010-FE-12); ApprovedAnswerApi (ST-CNT03-010-FE-11) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CNT03-010. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/frontend/src/features/content/components/ApprovedAnswerDialog/ApprovedAnswerDialog.tsx` |
| HF reference | HF-TEN-31-assistant-settings.html; states main, switch-off, limit-reached, no-approved-answers-yet, add-answer; blocks Modal Add approved answer; UX cases UX-TEN-31-main, UX-TEN-31-switch-off, UX-TEN-31-limit-reached, UX-TEN-31-no-approved-answers-yet, UX-TEN-31-add-answer |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-010-FE-08 DeleteAnswerDialog (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/components/DeleteAnswerDialog/DeleteAnswerDialog.tsx` (new). Test file: `frontend/src/features/content/components/DeleteAnswerDialog/DeleteAnswerDialog.test.tsx`. |
| Classes and methods | DeleteAnswerDialog: render |
| What to do | `render`: Use ConfirmDialog (shared console set, open point L-06) to ask; on yes call ApprovedAnswerApi.remove; show the result. |
| Depends on | ApprovedAnswerApi.remove (ST-CNT03-010-FE-11) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CNT03-010. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/frontend/src/features/content/components/DeleteAnswerDialog/DeleteAnswerDialog.tsx` |
| HF reference | HF-TEN-31-assistant-settings.html; states main, switch-off, limit-reached, no-approved-answers-yet, add-answer; blocks Modal Delete A-03?; UX cases UX-TEN-31-main, UX-TEN-31-switch-off, UX-TEN-31-limit-reached, UX-TEN-31-no-approved-answers-yet, UX-TEN-31-add-answer |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-010-FE-09 useApprovedAnswers (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/hooks/useApprovedAnswers.ts` (new). Test file: `frontend/src/features/content/hooks/useApprovedAnswers.test.ts`. |
| Classes and methods | useApprovedAnswers: (hook) |
| What to do | 1. LLD says: (hook)<br>2. Per the LLD slice 10: (hook) |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-CNT03-010. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/frontend/src/features/content/hooks/useApprovedAnswers.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-TEN-31-assistant-settings.html; UX-TEN-31-main, UX-TEN-31-switch-off, UX-TEN-31-limit-reached, UX-TEN-31-no-approved-answers-yet, UX-TEN-31-add-answer) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-010-FE-10 useAnswerActions (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/hooks/useAnswerActions.ts` (new). Test file: `frontend/src/features/content/hooks/useAnswerActions.test.ts`. |
| Classes and methods | useAnswerActions: (hook) |
| What to do | 1. LLD says: (hook)<br>2. Per the LLD slice 10: (hook) |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-CNT03-010. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/frontend/src/features/content/hooks/useAnswerActions.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-TEN-31-assistant-settings.html; UX-TEN-31-main, UX-TEN-31-switch-off, UX-TEN-31-limit-reached, UX-TEN-31-no-approved-answers-yet, UX-TEN-31-add-answer) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-010-FE-11 ApprovedAnswerApi (phase 2)

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/content/services/approved-answer.service.ts` (new). Test file: `frontend/src/features/content/services/approved-answer.service.test.ts`. |
| Classes and methods | ApprovedAnswerApi: list, create, save, remove |
| What to do | `list`: GET the list route with search, sort and cursor through the shared api client; return typed rows.<br>`create`: POST the create route (API-CNT-19) with an Idempotency-Key; return the Draft.<br>`save`: PUT the update route (API-CNT-20) with the base version and an Idempotency-Key.<br>`remove`: DELETE the route (API-CNT-21); expect 204. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the call goes through ApiClient with the right method, address and body; answers map to the contract. No case id of its own: it carries US-CNT03-010. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/frontend/src/features/content/services/approved-answer.service.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-TEN-31-assistant-settings.html; UX-TEN-31-main, UX-TEN-31-switch-off, UX-TEN-31-limit-reached, UX-TEN-31-no-approved-answers-yet, UX-TEN-31-add-answer) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-010-FE-12 ApprovedAnswerSchema (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/schemas/approvedAnswerSchema.ts` (new). Test file: `frontend/src/features/content/schemas/approvedAnswerSchema.test.ts`. |
| Classes and methods | ApprovedAnswerSchema: parse |
| What to do | `parse`: Require question and text in the lengths of the contract and a topic from the list; refuse anything else with a field error; the server checks again. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): good and bad values with the exact field messages. No case id of its own: it carries US-CNT03-010. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/frontend/src/features/content/schemas/approvedAnswerSchema.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-TEN-31-assistant-settings.html; UX-TEN-31-main, UX-TEN-31-switch-off, UX-TEN-31-limit-reached, UX-TEN-31-no-approved-answers-yet, UX-TEN-31-add-answer) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-010-FE-13 ApprovedAnswerTypes (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/types/approved-answer.types.ts` (new). Test file: `frontend/src/features/content/types/approved-answer.types.test.ts`. |
| Classes and methods | ApprovedAnswerTypes: (types) |
| What to do | 1. LLD says: (types)<br>2. Per the LLD slice 10: (types) |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the helper does what its pseudo-code says. No case id of its own: it carries US-CNT03-010. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/frontend/src/features/content/types/approved-answer.types.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-TEN-31-assistant-settings.html; UX-TEN-31-main, UX-TEN-31-switch-off, UX-TEN-31-limit-reached, UX-TEN-31-no-approved-answers-yet, UX-TEN-31-add-answer) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-010-FE-14 AddressMap (assistant) (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/constants/addressMap.ts` (extend). Test file: `frontend/src/constants/addressMap.test.ts`. |
| Classes and methods | AddressMap (assistant): (ROUTES: assistant settings, review) |
| What to do | 1. LLD says: (ROUTES: assistant settings, review)<br>2. Per the LLD slice 10: (ROUTES: assistant settings, review) |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the helper does what its pseudo-code says. No case id of its own: it carries US-CNT03-010. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/frontend/src/constants/addressMap.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-TEN-31-assistant-settings.html; UX-TEN-31-main, UX-TEN-31-switch-off, UX-TEN-31-limit-reached, UX-TEN-31-no-approved-answers-yet, UX-TEN-31-add-answer) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CNT03-010-FE-01 | - | - | `frontend/src/app/(console)/settings/assistant/page.tsx` | section 6, slice 10 |
| ST-CNT03-010-FE-02 | AC-US-CNT03-010-01, AC-US-CNT03-010-02, AC-US-CNT03-010-03 | TC-CNT03-010-E01, TC-CNT03-010-J01, TC-CNT03-010-E02, TC-CNT03-010-J02, TC-CNT03-010-E03, TC-CNT03-010-J03, TC-CNT03-010-C18, TC-CNT03-010-C19, TC-CNT03-010-C20, TC-CNT03-010-C21 | `frontend/src/features/tenant-settings/components/AssistantSettingsPage/AssistantSettingsPage.tsx` | section 6, slice 10 |
| ST-CNT03-010-FE-03 | - | - | `frontend/src/features/tenant-settings/hooks/useAssistantSettings.ts` | section 6, slice 10 |
| ST-CNT03-010-FE-04 | - | - | `frontend/src/features/tenant-settings/services/assistant-settings.service.ts` | section 6, slice 10 |
| ST-CNT03-010-FE-05 | - | - | `frontend/src/features/content/components/ApprovedAnswersPanel/ApprovedAnswersPanel.tsx` | section 6, slice 10 |
| ST-CNT03-010-FE-06 | - | - | `frontend/src/features/content/components/ApprovedAnswerTable/ApprovedAnswerTable.tsx` | section 6, slice 10 |
| ST-CNT03-010-FE-07 | - | - | `frontend/src/features/content/components/ApprovedAnswerDialog/ApprovedAnswerDialog.tsx` | section 6, slice 10 |
| ST-CNT03-010-FE-08 | - | - | `frontend/src/features/content/components/DeleteAnswerDialog/DeleteAnswerDialog.tsx` | section 6, slice 10 |
| ST-CNT03-010-FE-09 | - | - | `frontend/src/features/content/hooks/useApprovedAnswers.ts` | section 6, slice 10 |
| ST-CNT03-010-FE-10 | - | - | `frontend/src/features/content/hooks/useAnswerActions.ts` | section 6, slice 10 |
| ST-CNT03-010-FE-11 | - | - | `frontend/src/features/content/services/approved-answer.service.ts` | section 6, slice 10 |
| ST-CNT03-010-FE-12 | - | - | `frontend/src/features/content/schemas/approvedAnswerSchema.ts` | section 6, slice 10 |
| ST-CNT03-010-FE-13 | - | - | `frontend/src/features/content/types/approved-answer.types.ts` | section 6, slice 10 |
| ST-CNT03-010-FE-14 | - | - | `frontend/src/constants/addressMap.ts` | section 6, slice 10 |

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
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CNT-03-assistant-knowledge-v0.1.md, the story and the pseudo-code. |
