# Sub-tasks · US-CNT02-007 Content Owner edits one question and its options (phase 2)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CNT02-007** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CNT02-007 Content Owner edits one question and its options (phase 2) |
| Epic | EPIC-CNT-02 (Quiz question bank and import) |
| Layer | Front end |
| Story size | High |
| Built from | LLD-EPIC-CNT-02-quiz-bank-import-v0.1.md, slice 7; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 8 |
| Acceptance criteria | 9 (0 security) |
| Contracts | API-CNT-13, API-CNT-14, API-CNT-15, API-CNT-16 |
| Items decided later (TBD) | TBD-CNT02-01 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an end-to-end test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CNT02-007-01 | AC-CNT02-30-01 | Given a new question, when CNT-30 opens from Add question, then the form is empty, there is no correct answer chosen and the status is Draft. | TC-CNT02-007-J01 | TC-CNT02-007-E01 | ST-CNT02-007-FE-04 |
| AC-US-CNT02-007-02 | AC-CNT02-30-06 | Given the editor shows two equal options, when the Content Owner chooses Save question, then the equal options are marked and the message says that options must differ. | TC-CNT02-007-J02 | TC-CNT02-007-E02 | ST-CNT02-007-FE-04 |
| AC-US-CNT02-007-03 | AC-CNT02-30-08 | Given no correct answer is chosen, when the Content Owner chooses Save question, then the page shows an error beside the round buttons and keeps the typed text. | TC-CNT02-007-J03 | TC-CNT02-007-E03 | ST-CNT02-007-FE-04 |
| AC-US-CNT02-007-04 | AC-CNT02-30-09 | Given the Correct answer control, when the Content Owner chooses one round button, then exactly one option is marked correct and the others are cleared. | TC-CNT02-007-J04 | TC-CNT02-007-E04 | ST-CNT02-007-FE-04 |
| AC-US-CNT02-007-05 | AC-CNT02-30-12 | Given the Picture control, when the Content Owner adds, replaces or removes the picture, then the preview shows the change and the note reminds the owner to use at least 400 pixels (open point P-6). | TC-CNT02-007-J05 | TC-CNT02-007-E05 | ST-CNT02-007-FE-04 |
| AC-US-CNT02-007-06 | AC-CNT02-30-13 | Given a question that is a Missing question row or has a missing picture, when CNT-30 opens, then the Gap note shows, and says that the answer key of the customer's file is followed as supplied and that a note records where our reading differs. | TC-CNT02-007-J06 | TC-CNT02-007-E06 | ST-CNT02-007-FE-04 |
| AC-US-CNT02-007-07 | AC-CNT02-30-14 | Given the Status dropdown, when it is used, then it offers Draft, In review and Published (open point P-2) and only a Published question is drawn in the customer quiz. | TC-CNT02-007-J07 | TC-CNT02-007-E07 | ST-CNT02-007-FE-04 |
| AC-US-CNT02-007-08 | AC-CNT02-30-22 | Given a valid question, when the Content Owner chooses Save question, then it is saved and CNT-29 shows again with that row highlighted. | TC-CNT02-007-J08 | TC-CNT02-007-E08 | ST-CNT02-007-FE-04 |
| AC-US-CNT02-007-09 | AC-CNT02-30-23 | Given unsaved changes, when the Content Owner chooses Back to questions, then the page asks first with Stay and Leave without saving. | TC-CNT02-007-J09 | TC-CNT02-007-E09 | ST-CNT02-007-FE-04 |

| Contract | Contract check | Card |
|---|---|---|
| API-CNT-13 | TC-CNT02-007-C13 | ST-CNT02-007-FE-04 |
| API-CNT-14 | TC-CNT02-007-C14 | ST-CNT02-007-FE-04 |
| API-CNT-15 | TC-CNT02-007-C15 | ST-CNT02-007-FE-04 |
| API-CNT-16 | TC-CNT02-007-C16 | ST-CNT02-007-FE-04 |

The UX cases (one per state of the screen, at 390 px and 1440 px, English and Hindi) are owned by card ST-CNT02-007-FE-04:

| UX case | Screen and state | HF page |
|---|---|---|
| UX-CNT-30-main | CNT-30 main view | HF-CNT-30-question-editor.html |
| UX-CNT-30-new-question-empty-form | CNT-30 new question | HF-CNT-30-question-editor.html#new-question-empty-form |
| UX-CNT-30-no-correct-answer-chosen | CNT-30 no correct answer chosen | HF-CNT-30-question-editor.html#no-correct-answer-chosen |
| UX-CNT-30-duplicate-options | CNT-30 duplicate options | HF-CNT-30-question-editor.html#duplicate-options |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| OutputEncoder | ST-PLT01-003-FE-01 | ST-CNT02-007-FE-04, ST-CNT02-007-FE-05 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| QuestionApi | ST-CNT02-006-FE-09 | ST-CNT02-007-FE-04 |

## 4. Work order (test first)

Start with card ST-CNT02-007-FE-04: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CNT02-007-FE-04 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CNT02-007-FE-08 | supporting unit test | QuestionSchema: parse |
| 2 | ST-CNT02-007-FE-07 | supporting unit test | useQuestionEditor: (hook) |
| 3 | ST-CNT02-007-FE-03 | supporting unit test | QuestionEditorRoute: render |
| 4 | ST-CNT02-007-FE-04 | TC-CNT02-007-E01, TC-CNT02-007-J01, TC-CNT02-007-E02, TC-CNT02-007-J02, TC-CNT02-007-E03, TC-CNT02-007-J03, TC-CNT02-007-E04, TC-CNT02-007-J04, TC-CNT02-007-E05, TC-CNT02-007-J05, TC-CNT02-007-E06, TC-CNT02-007-J06, TC-CNT02-007-E07, TC-CNT02-007-J07, TC-CNT02-007-E08, TC-CNT02-007-J08, TC-CNT02-007-E09, TC-CNT02-007-J09, TC-CNT02-007-C13, TC-CNT02-007-C14, TC-CNT02-007-C15, TC-CNT02-007-C16 | QuestionEditorPage: render |
| 5 | ST-CNT02-007-FE-05 | supporting unit test | QuestionTextCard: render |
| 6 | ST-CNT02-007-FE-06 | supporting unit test | AnswerOptionsCard: render |
| 7 | ST-CNT02-007-FE-01 | supporting unit test | route /content/questions/[questionId]: (renders QuestionEditorRoute) |
| 8 | ST-CNT02-007-FE-02 | supporting unit test | route /content/questions/new: (renders QuestionEditorPage empty) |

## 5. The sub-tasks

### ST-CNT02-007-FE-01 route /content/questions/[questionId]

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/app/(console)/content/questions/[questionId]/page.tsx` (new). |
| Classes and methods | route /content/questions/[questionId]: (renders QuestionEditorRoute) |
| What to do | 1. LLD says: (renders QuestionEditorRoute)<br>2. Per the LLD slice 7: (renders QuestionEditorRoute) |
| Depends on | QuestionEditorRoute (ST-CNT02-007-FE-03) |
| Test first | Component test: the route renders its feature component inside the shell and holds no logic. No case id of its own: it carries US-CNT02-007. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/frontend/src/app/(console)/content/questions/[questionId]/page.tsx` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CNT-30-question-editor.html; UX-CNT-30-main, UX-CNT-30-new-question-empty-form, UX-CNT-30-no-correct-answer-chosen, UX-CNT-30-duplicate-options) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-007-FE-02 route /content/questions/new

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/app/(console)/content/questions/new/page.tsx` (new). |
| Classes and methods | route /content/questions/new: (renders QuestionEditorPage empty) |
| What to do | 1. LLD says: (renders QuestionEditorPage empty)<br>2. Per the LLD slice 7: (renders QuestionEditorPage empty) |
| Depends on | QuestionEditorPage (ST-CNT02-007-FE-04) |
| Test first | Component test: the route renders its feature component inside the shell and holds no logic. No case id of its own: it carries US-CNT02-007. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/frontend/src/app/(console)/content/questions/new/page.tsx` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CNT-30-question-editor.html; UX-CNT-30-main, UX-CNT-30-new-question-empty-form, UX-CNT-30-no-correct-answer-chosen, UX-CNT-30-duplicate-options) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-007-FE-03 QuestionEditorRoute

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/components/QuestionEditorRoute/QuestionEditorRoute.tsx` (new). Test file: `frontend/src/features/content/components/QuestionEditorRoute/QuestionEditorRoute.test.tsx`. |
| Classes and methods | QuestionEditorRoute: render |
| What to do | `render`: Read the question id from the address and render QuestionEditorPage; a wrong id shows the not-found state (404 from the server); no logic here (F1, F3). |
| Depends on | QuestionEditorPage (ST-CNT02-007-FE-04) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CNT02-007. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/frontend/src/features/content/components/QuestionEditorRoute/QuestionEditorRoute.tsx` |
| HF reference | HF-CNT-30-question-editor.html; states main, new-question-empty-form, no-correct-answer-chosen, duplicate-options; blocks the whole screen; UX cases UX-CNT-30-main, UX-CNT-30-new-question-empty-form, UX-CNT-30-no-correct-answer-chosen, UX-CNT-30-duplicate-options |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-007-FE-04 QuestionEditorPage

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `frontend/src/features/content/components/QuestionEditorPage/QuestionEditorPage.tsx` (new). Test file: `frontend/src/features/content/components/QuestionEditorPage/QuestionEditorPage.test.tsx`. |
| Classes and methods | QuestionEditorPage: render |
| What to do | `render`:<br>1. New: empty form, Draft. Existing: useQuestionEditor reads API-CNT-14.<br>2. QuestionTextCard (English and Hindi text, topic, vehicle type, reason), AnswerOptionsCard (options and the correct one), PictureField and useFileUpload from CNT-01.<br>3. Save calls QuestionApi.create or save with the base version; 409 shows a reload message; 422 shows each field message.<br>4. No correct answer chosen and duplicate options show the danger StateMessage before the call (QuestionSchema) and again from the server answer.<br>5. Publish and Send for review buttons by status; the approver field appears when sending for review (P-6).<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | useQuestionEditor (ST-CNT02-007-FE-07); QuestionTextCard (ST-CNT02-007-FE-05); AnswerOptionsCard (ST-CNT02-007-FE-06); PictureField (owner epic or framework; use the stand-in port until it exists); useFileUpload (owner epic or framework; use the stand-in port until it exists); QuestionApi.save (ST-CNT02-006-FE-09); StateMessage (owner epic or framework; use the stand-in port until it exists); OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01); QuestionSchema (ST-CNT02-007-FE-08) |
| Test first | Cases TC-CNT02-007-C13, TC-CNT02-007-C14, TC-CNT02-007-C15, TC-CNT02-007-C16, TC-CNT02-007-E01, TC-CNT02-007-E02, TC-CNT02-007-E03, TC-CNT02-007-E04, TC-CNT02-007-E05, TC-CNT02-007-E06, TC-CNT02-007-E07, TC-CNT02-007-E08, TC-CNT02-007-E09, TC-CNT02-007-J01, TC-CNT02-007-J02, TC-CNT02-007-J03, TC-CNT02-007-J04, TC-CNT02-007-J05, TC-CNT02-007-J06, TC-CNT02-007-J07, TC-CNT02-007-J08, TC-CNT02-007-J09. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/frontend/src/features/content/components/QuestionEditorPage/QuestionEditorPage.tsx` |
| HF reference | HF-CNT-30-question-editor.html; states main, new-question-empty-form, no-correct-answer-chosen, duplicate-options; blocks Page head: title, Save, Publish; UX cases UX-CNT-30-main, UX-CNT-30-new-question-empty-form, UX-CNT-30-no-correct-answer-chosen, UX-CNT-30-duplicate-options |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT02-007-C13, TC-CNT02-007-C14, TC-CNT02-007-C15, TC-CNT02-007-C16, TC-CNT02-007-E01, TC-CNT02-007-E02, TC-CNT02-007-E03, TC-CNT02-007-E04, TC-CNT02-007-E05, TC-CNT02-007-E06, TC-CNT02-007-E07, TC-CNT02-007-E08, TC-CNT02-007-E09, TC-CNT02-007-J01, TC-CNT02-007-J02, TC-CNT02-007-J03, TC-CNT02-007-J04, TC-CNT02-007-J05, TC-CNT02-007-J06, TC-CNT02-007-J07, TC-CNT02-007-J08, TC-CNT02-007-J09). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-007-FE-05 QuestionTextCard

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/components/QuestionTextCard/QuestionTextCard.tsx` (new). Test file: `frontend/src/features/content/components/QuestionTextCard/QuestionTextCard.test.tsx`. |
| Classes and methods | QuestionTextCard: render |
| What to do | `render`:<br>1. Show English and Hindi text fields, topic, vehicle type (from the allowed list) and reason; show field messages from QuestionSchema and from the server (422).<br>2. Plain text only; OutputEncoder for any echo. |
| Depends on | QuestionSchema (ST-CNT02-007-FE-08); OutputEncoder (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CNT02-007. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/frontend/src/features/content/components/QuestionTextCard/QuestionTextCard.tsx` |
| HF reference | HF-CNT-30-question-editor.html; states main, new-question-empty-form, no-correct-answer-chosen, duplicate-options; blocks Card Question; UX cases UX-CNT-30-main, UX-CNT-30-new-question-empty-form, UX-CNT-30-no-correct-answer-chosen, UX-CNT-30-duplicate-options |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-007-FE-06 AnswerOptionsCard

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/components/AnswerOptionsCard/AnswerOptionsCard.tsx` (new). Test file: `frontend/src/features/content/components/AnswerOptionsCard/AnswerOptionsCard.test.tsx`. |
| Classes and methods | AnswerOptionsCard: render |
| What to do | `render`: One cnt-opt row per option (three, one setting, point P-1) with a radio for the correct one; equal options in one language are marked. |
| Depends on | QuestionSchema.parse (ST-CNT02-007-FE-08) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CNT02-007. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/frontend/src/features/content/components/AnswerOptionsCard/AnswerOptionsCard.tsx` |
| HF reference | HF-CNT-30-question-editor.html; states main, new-question-empty-form, no-correct-answer-chosen, duplicate-options; blocks Card Answer options (cnt-opt); UX cases UX-CNT-30-main, UX-CNT-30-new-question-empty-form, UX-CNT-30-no-correct-answer-chosen, UX-CNT-30-duplicate-options |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-007-FE-07 useQuestionEditor

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/hooks/useQuestionEditor.ts` (new). Test file: `frontend/src/features/content/hooks/useQuestionEditor.test.ts`. |
| Classes and methods | useQuestionEditor: (hook) |
| What to do | 1. LLD says: (hook)<br>2. Per the LLD slice 7: (hook) |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-CNT02-007. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/frontend/src/features/content/hooks/useQuestionEditor.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CNT-30-question-editor.html; UX-CNT-30-main, UX-CNT-30-new-question-empty-form, UX-CNT-30-no-correct-answer-chosen, UX-CNT-30-duplicate-options) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-007-FE-08 QuestionSchema

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/schemas/questionSchema.ts` (new). Test file: `frontend/src/features/content/schemas/questionSchema.test.ts`. |
| Classes and methods | QuestionSchema: parse |
| What to do | `parse`: Text present; every option present; no two options equal in one language; one correct option chosen; a vehicle type chosen; return field messages (states no correct answer, duplicate options). |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): good and bad values with the exact field messages. No case id of its own: it carries US-CNT02-007. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/frontend/src/features/content/schemas/questionSchema.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CNT-30-question-editor.html; UX-CNT-30-main, UX-CNT-30-new-question-empty-form, UX-CNT-30-no-correct-answer-chosen, UX-CNT-30-duplicate-options) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CNT02-007-FE-01 | - | - | `frontend/src/app/(console)/content/questions/[questionId]/page.tsx` | section 6, slice 7 |
| ST-CNT02-007-FE-02 | - | - | `frontend/src/app/(console)/content/questions/new/page.tsx` | section 6, slice 7 |
| ST-CNT02-007-FE-03 | - | - | `frontend/src/features/content/components/QuestionEditorRoute/QuestionEditorRoute.tsx` | section 6, slice 7 |
| ST-CNT02-007-FE-04 | AC-US-CNT02-007-01, AC-US-CNT02-007-02, AC-US-CNT02-007-03, AC-US-CNT02-007-04, AC-US-CNT02-007-05, AC-US-CNT02-007-06, AC-US-CNT02-007-07, AC-US-CNT02-007-08, AC-US-CNT02-007-09 | TC-CNT02-007-E01, TC-CNT02-007-J01, TC-CNT02-007-E02, TC-CNT02-007-J02, TC-CNT02-007-E03, TC-CNT02-007-J03, TC-CNT02-007-E04, TC-CNT02-007-J04, TC-CNT02-007-E05, TC-CNT02-007-J05, TC-CNT02-007-E06, TC-CNT02-007-J06, TC-CNT02-007-E07, TC-CNT02-007-J07, TC-CNT02-007-E08, TC-CNT02-007-J08, TC-CNT02-007-E09, TC-CNT02-007-J09, TC-CNT02-007-C13, TC-CNT02-007-C14, TC-CNT02-007-C15, TC-CNT02-007-C16 | `frontend/src/features/content/components/QuestionEditorPage/QuestionEditorPage.tsx` | section 6, slice 7 |
| ST-CNT02-007-FE-05 | - | - | `frontend/src/features/content/components/QuestionTextCard/QuestionTextCard.tsx` | section 6, slice 7 |
| ST-CNT02-007-FE-06 | - | - | `frontend/src/features/content/components/AnswerOptionsCard/AnswerOptionsCard.tsx` | section 6, slice 7 |
| ST-CNT02-007-FE-07 | - | - | `frontend/src/features/content/hooks/useQuestionEditor.ts` | section 6, slice 7 |
| ST-CNT02-007-FE-08 | - | - | `frontend/src/features/content/schemas/questionSchema.ts` | section 6, slice 7 |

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
| TBD-CNT02-01 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CNT-02-quiz-bank-import-v0.1.md, the story and the pseudo-code. |
