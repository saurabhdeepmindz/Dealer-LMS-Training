# Sub-tasks · US-CNT01-009 Content Owner writes a lesson in English and Hindi (phase 2)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CNT01-009** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CNT01-009 Content Owner writes a lesson in English and Hindi (phase 2) |
| Epic | EPIC-CNT-01 (Stages and lessons content) |
| Layer | Front end |
| Story size | High |
| Built from | LLD-EPIC-CNT-01-lessons-content-v0.1.md, slice 9; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 13 |
| Acceptance criteria | 7 (0 security) |
| Contracts | API-CNT-06, API-CNT-07, API-CNT-08, API-FIL-01, API-FIL-02, API-FIL-03 |
| Items decided later (TBD) | TBD-CNT01-01 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an end-to-end test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CNT01-009-01 | AC-CNT01-28-01 | Given a new lesson, when the Content Owner opens CNT-28 from Add lesson, then the form is empty, the stage is the one chosen, the status is Draft and the title, English text and Hindi text fields are empty. | TC-CNT01-009-J01 | TC-CNT01-009-E01 | ST-CNT01-009-FE-04 |
| AC-US-CNT01-009-02 | AC-CNT01-28-02 | Given the lesson editor, when it opens an existing lesson (API-CNT-07), then it shows the title, the English and Hindi text, the picture, the stage and the status as saved. | TC-CNT01-009-J02 | TC-CNT01-009-E02 | ST-CNT01-009-FE-04 |
| AC-US-CNT01-009-03 | AC-CNT01-28-07 | Given the Hindi text is missing on a Published lesson, when the editor shows the error, then the Hindi text area is marked, the message says Hindi is required to publish, and the typed English text is kept. | TC-CNT01-009-J03 | TC-CNT01-009-E03 | ST-CNT01-009-FE-04 |
| AC-US-CNT01-009-04 | AC-CNT01-28-09 | Given the picture control, when the Content Owner chooses, replaces or removes the one picture of a lesson, then the editor shows a preview, and only one picture is kept per lesson. | TC-CNT01-009-J04 | TC-CNT01-009-E04 | ST-CNT01-009-FE-04 |
| AC-US-CNT01-009-05 | AC-CNT01-28-12 | Given the stage and status dropdowns, when the editor opens, then the stage lists the tenant's stages (Awareness, Education, Assessment for Suraksha Mitra) and the status lists Draft, In review and Published. | TC-CNT01-009-J05 | TC-CNT01-009-E05 | ST-CNT01-009-FE-04 |
| AC-US-CNT01-009-06 | AC-CNT01-28-15 | Given a valid lesson, when the Content Owner chooses Save lesson, then the lesson is saved and CNT-27 shows again with that row highlighted. | TC-CNT01-009-J06 | TC-CNT01-009-E06 | ST-CNT01-009-FE-04 |
| AC-US-CNT01-009-07 | AC-CNT01-28-16 | Given unsaved changes, when the Content Owner chooses Back to lessons, then the page asks first with Stay and Leave without saving; Stay keeps the form, Leave returns to CNT-27 and drops the changes. | TC-CNT01-009-J07 | TC-CNT01-009-E07 | ST-CNT01-009-FE-04 |

| Contract | Contract check | Card |
|---|---|---|
| API-CNT-06 | TC-CNT01-009-C06 | ST-CNT01-009-FE-04 |
| API-CNT-07 | TC-CNT01-009-C07 | ST-CNT01-009-FE-04 |
| API-CNT-08 | TC-CNT01-009-C08 | ST-CNT01-009-FE-04 |
| API-FIL-01 | TC-CNT01-009-C01 | ST-CNT01-009-FE-04 |
| API-FIL-02 | TC-CNT01-009-C02 | ST-CNT01-009-FE-04 |
| API-FIL-03 | TC-CNT01-009-C03 | ST-CNT01-009-FE-04 |

The UX cases (one per state of the screen, at 390 px and 1440 px, English and Hindi) are owned by card ST-CNT01-009-FE-04:

| UX case | Screen and state | HF page |
|---|---|---|
| UX-CNT-28-main | CNT-28 main view | HF-CNT-28-lesson-editor-text-image-english-and-hin.html |
| UX-CNT-28-new-lesson-empty-form | CNT-28 new lesson (empty form) | HF-CNT-28-lesson-editor-text-image-english-and-hin.html#new-lesson-empty-form |
| UX-CNT-28-hindi-missing-on-a-published-lesson | CNT-28 Hindi missing on a Published lesson | HF-CNT-28-lesson-editor-text-image-english-and-hin.html#hindi-missing-on-a-published-lesson |
| UX-CNT-28-unsaved-changes-warning | CNT-28 unsaved changes warning | HF-CNT-28-lesson-editor-text-image-english-and-hin.html#unsaved-changes-warning |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| OutputEncoder | ST-PLT01-003-FE-01 | ST-CNT01-009-FE-04, ST-CNT01-009-FE-08 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| StageApi | ST-CNT01-008-FE-13 | ST-CNT01-009-FE-04, ST-CNT01-009-FE-06 |
| LessonApi | ST-CNT01-008-FE-14 | ST-CNT01-009-FE-04 |

## 4. Work order (test first)

Start with card ST-CNT01-009-FE-04: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CNT01-009-FE-04 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CNT01-009-FE-13 | supporting unit test | LessonSchema: parse |
| 2 | ST-CNT01-009-FE-12 | supporting unit test | FileUploadService: createUpload, send, complete, address |
| 3 | ST-CNT01-009-FE-09 | supporting unit test | useLessonEditor: (hook) |
| 4 | ST-CNT01-009-FE-10 | supporting unit test | useUnsavedChanges: (hook) |
| 5 | ST-CNT01-009-FE-11 | supporting unit test | useFileUpload: (hook) |
| 6 | ST-CNT01-009-FE-03 | supporting unit test | LessonEditorRoute: render |
| 7 | ST-CNT01-009-FE-04 | TC-CNT01-009-E01, TC-CNT01-009-J01, TC-CNT01-009-E02, TC-CNT01-009-J02, TC-CNT01-009-E03, TC-CNT01-009-J03, TC-CNT01-009-E04, TC-CNT01-009-J04, TC-CNT01-009-E05, TC-CNT01-009-J05, TC-CNT01-009-E06, TC-CNT01-009-J06, TC-CNT01-009-E07, TC-CNT01-009-J07, TC-CNT01-009-C06, TC-CNT01-009-C07, TC-CNT01-009-C08, TC-CNT01-009-C01, TC-CNT01-009-C02, TC-CNT01-009-C03 | LessonEditorPage: render |
| 8 | ST-CNT01-009-FE-05 | supporting unit test | LessonLanguageCard: render |
| 9 | ST-CNT01-009-FE-06 | supporting unit test | StageStatusCard: render |
| 10 | ST-CNT01-009-FE-07 | supporting unit test | LeaveWithoutSavingDialog: render |
| 11 | ST-CNT01-009-FE-08 | supporting unit test | PictureField: render |
| 12 | ST-CNT01-009-FE-01 | supporting unit test | route /content/lessons/[lessonId]: (renders LessonEditorRoute) |
| 13 | ST-CNT01-009-FE-02 | supporting unit test | route /content/lessons/new: (renders LessonEditorPage empty) |

## 5. The sub-tasks

### ST-CNT01-009-FE-01 route /content/lessons/[lessonId]

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/app/(console)/content/lessons/[lessonId]/page.tsx` (new). |
| Classes and methods | route /content/lessons/[lessonId]: (renders LessonEditorRoute) |
| What to do | 1. LLD says: (renders LessonEditorRoute)<br>2. Per the LLD slice 9: (renders LessonEditorRoute) |
| Depends on | LessonEditorRoute (ST-CNT01-009-FE-03) |
| Test first | Component test: the route renders its feature component inside the shell and holds no logic. No case id of its own: it carries US-CNT01-009. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/frontend/src/app/(console)/content/lessons/[lessonId]/page.tsx` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CNT-28-lesson-editor-text-image-english-and-hin.html; UX-CNT-28-main, UX-CNT-28-new-lesson-empty-form, UX-CNT-28-hindi-missing-on-a-published-lesson, UX-CNT-28-unsaved-changes-warning) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-009-FE-02 route /content/lessons/new

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/app/(console)/content/lessons/new/page.tsx` (new). |
| Classes and methods | route /content/lessons/new: (renders LessonEditorPage empty) |
| What to do | 1. LLD says: (renders LessonEditorPage empty)<br>2. Per the LLD slice 9: (renders LessonEditorPage empty) |
| Depends on | LessonEditorPage (ST-CNT01-009-FE-04) |
| Test first | Component test: the route renders its feature component inside the shell and holds no logic. No case id of its own: it carries US-CNT01-009. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/frontend/src/app/(console)/content/lessons/new/page.tsx` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CNT-28-lesson-editor-text-image-english-and-hin.html; UX-CNT-28-main, UX-CNT-28-new-lesson-empty-form, UX-CNT-28-hindi-missing-on-a-published-lesson, UX-CNT-28-unsaved-changes-warning) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-009-FE-03 LessonEditorRoute

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/components/LessonEditorRoute/LessonEditorRoute.tsx` (new). Test file: `frontend/src/features/content/components/LessonEditorRoute/LessonEditorRoute.test.tsx`. |
| Classes and methods | LessonEditorRoute: render |
| What to do | `render`: Read lessonId from the URL and render LessonEditorPage; a wrong id shows the not-found state (404 from the server). |
| Depends on | LessonEditorPage (ST-CNT01-009-FE-04) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CNT01-009. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/frontend/src/features/content/components/LessonEditorRoute/LessonEditorRoute.tsx` |
| HF reference | HF-CNT-28-lesson-editor-text-image-english-and-hin.html; states main, new-lesson-empty-form, hindi-missing-on-a-published-lesson, unsaved-changes-warning; blocks the whole screen; UX cases UX-CNT-28-main, UX-CNT-28-new-lesson-empty-form, UX-CNT-28-hindi-missing-on-a-published-lesson, UX-CNT-28-unsaved-changes-warning |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-009-FE-04 LessonEditorPage

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `frontend/src/features/content/components/LessonEditorPage/LessonEditorPage.tsx` (new). Test file: `frontend/src/features/content/components/LessonEditorPage/LessonEditorPage.test.tsx`. |
| Classes and methods | LessonEditorPage: render |
| What to do | `render`:<br>1. New lesson: empty form, status Draft. Existing: useLessonEditor reads API-CNT-07 (both languages, picture, status).<br>2. Two LessonLanguageCard (English required, Hindi optional until publish), PictureField, StageStatusCard (stage select from StageApi.list, status select).<br>3. Save calls LessonApi.create or save with baseVersion; 409 shows a reload message; 422 shows the field messages.<br>4. Hindi missing on a Published lesson shows the warning StateMessage.<br>5. All text fields are plain text (OutputEncoder.render for any echo).<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | useLessonEditor (ST-CNT01-009-FE-09); LessonLanguageCard (ST-CNT01-009-FE-05); PictureField (ST-CNT01-009-FE-08); StageStatusCard (ST-CNT01-009-FE-06); LessonApi.save (ST-CNT01-008-FE-14); StateMessage (owner epic or framework; use the stand-in port until it exists); OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01); StageApi.list (ST-CNT01-008-FE-13) |
| Test first | Cases TC-CNT01-009-C01, TC-CNT01-009-C02, TC-CNT01-009-C03, TC-CNT01-009-C06, TC-CNT01-009-C07, TC-CNT01-009-C08, TC-CNT01-009-E01, TC-CNT01-009-E02, TC-CNT01-009-E03, TC-CNT01-009-E04, TC-CNT01-009-E05, TC-CNT01-009-E06, TC-CNT01-009-E07, TC-CNT01-009-J01, TC-CNT01-009-J02, TC-CNT01-009-J03, TC-CNT01-009-J04, TC-CNT01-009-J05, TC-CNT01-009-J06, TC-CNT01-009-J07. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/frontend/src/features/content/components/LessonEditorPage/LessonEditorPage.tsx` |
| HF reference | HF-CNT-28-lesson-editor-text-image-english-and-hin.html; states main, new-lesson-empty-form, hindi-missing-on-a-published-lesson, unsaved-changes-warning; blocks Page head: Back to lessons, title, Save lesson; UX cases UX-CNT-28-main, UX-CNT-28-new-lesson-empty-form, UX-CNT-28-hindi-missing-on-a-published-lesson, UX-CNT-28-unsaved-changes-warning |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT01-009-C01, TC-CNT01-009-C02, TC-CNT01-009-C03, TC-CNT01-009-C06, TC-CNT01-009-C07, TC-CNT01-009-C08, TC-CNT01-009-E01, TC-CNT01-009-E02, TC-CNT01-009-E03, TC-CNT01-009-E04, TC-CNT01-009-E05, TC-CNT01-009-E06, TC-CNT01-009-E07, TC-CNT01-009-J01, TC-CNT01-009-J02, TC-CNT01-009-J03, TC-CNT01-009-J04, TC-CNT01-009-J05, TC-CNT01-009-J06, TC-CNT01-009-J07). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-009-FE-05 LessonLanguageCard

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/components/LessonLanguageCard/LessonLanguageCard.tsx` (new). Test file: `frontend/src/features/content/components/LessonLanguageCard/LessonLanguageCard.test.tsx`. |
| Classes and methods | LessonLanguageCard: render |
| What to do | `render`:<br>1. Show the title field (up to 60 characters) and the text field (20 to 5000 characters) of the language of the card; English is required, Hindi is optional until publish.<br>2. Show the field messages sent by the server (422); the Hindi-missing warning is shown by the page above the card. |
| Depends on | none (can start at once) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CNT01-009. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/frontend/src/features/content/components/LessonLanguageCard/LessonLanguageCard.tsx` |
| HF reference | HF-CNT-28-lesson-editor-text-image-english-and-hin.html; states main, new-lesson-empty-form, hindi-missing-on-a-published-lesson, unsaved-changes-warning; blocks Card English (title, text); Card Hindi (title, text); UX cases UX-CNT-28-main, UX-CNT-28-new-lesson-empty-form, UX-CNT-28-hindi-missing-on-a-published-lesson, UX-CNT-28-unsaved-changes-warning |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-009-FE-06 StageStatusCard

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/components/StageStatusCard/StageStatusCard.tsx` (new). Test file: `frontend/src/features/content/components/StageStatusCard/StageStatusCard.test.tsx`. |
| Classes and methods | StageStatusCard: render |
| What to do | `render`:<br>1. Show a stage select filled from StageApi.list and a status select (Draft, In review, Published).<br>2. Choosing Published shows nothing extra here; the server decides whether the lesson may be published. |
| Depends on | StageApi.list (ST-CNT01-008-FE-13) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CNT01-009. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/frontend/src/features/content/components/StageStatusCard/StageStatusCard.tsx` |
| HF reference | HF-CNT-28-lesson-editor-text-image-english-and-hin.html; states main, new-lesson-empty-form, hindi-missing-on-a-published-lesson, unsaved-changes-warning; blocks Card Stage and status; UX cases UX-CNT-28-main, UX-CNT-28-new-lesson-empty-form, UX-CNT-28-hindi-missing-on-a-published-lesson, UX-CNT-28-unsaved-changes-warning |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-009-FE-07 LeaveWithoutSavingDialog

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/components/LeaveWithoutSavingDialog/LeaveWithoutSavingDialog.tsx` (new). Test file: `frontend/src/features/content/components/LeaveWithoutSavingDialog/LeaveWithoutSavingDialog.test.tsx`. |
| Classes and methods | LeaveWithoutSavingDialog: render |
| What to do | `render`:<br>1. Show the title and the line that changes are not saved; two buttons: Keep editing and Leave.<br>2. Close on Escape and keep the focus on the first button. |
| Depends on | none (can start at once) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CNT01-009. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/frontend/src/features/content/components/LeaveWithoutSavingDialog/LeaveWithoutSavingDialog.tsx` |
| HF reference | HF-CNT-28-lesson-editor-text-image-english-and-hin.html; states main, new-lesson-empty-form, hindi-missing-on-a-published-lesson, unsaved-changes-warning; blocks Modal Leave without saving?; UX cases UX-CNT-28-main, UX-CNT-28-new-lesson-empty-form, UX-CNT-28-hindi-missing-on-a-published-lesson, UX-CNT-28-unsaved-changes-warning |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-009-FE-08 PictureField

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/components/shared/PictureField/PictureField.tsx` (new). Test file: `frontend/src/components/shared/PictureField/PictureField.test.tsx`. |
| Classes and methods | PictureField: render |
| What to do | `render`:<br>1. Show the current picture, a Choose button and a Replace button; the choice calls useFileUpload and shows progress.<br>2. A refused file shows the reason of the 422 in a StateMessage; the field returns the fileId to the form only after the upload is accepted.<br>3. Alternative text for the picture is a plain text field (OutputEncoder for any echo). |
| Depends on | OutputEncoder (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CNT01-009. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/frontend/src/components/shared/PictureField/PictureField.tsx` |
| HF reference | HF-CNT-28-lesson-editor-text-image-english-and-hin.html; states main, new-lesson-empty-form, hindi-missing-on-a-published-lesson, unsaved-changes-warning; blocks Card Picture (preview, Choose, Replace); UX cases UX-CNT-28-main, UX-CNT-28-new-lesson-empty-form, UX-CNT-28-hindi-missing-on-a-published-lesson, UX-CNT-28-unsaved-changes-warning |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-009-FE-09 useLessonEditor

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/hooks/useLessonEditor.ts` (new). Test file: `frontend/src/features/content/hooks/useLessonEditor.test.ts`. |
| Classes and methods | useLessonEditor: (hook) |
| What to do | 1. LLD says: (hook)<br>2. Per the LLD slice 9: (hook) |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-CNT01-009. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/frontend/src/features/content/hooks/useLessonEditor.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CNT-28-lesson-editor-text-image-english-and-hin.html; UX-CNT-28-main, UX-CNT-28-new-lesson-empty-form, UX-CNT-28-hindi-missing-on-a-published-lesson, UX-CNT-28-unsaved-changes-warning) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-009-FE-10 useUnsavedChanges

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/hooks/useUnsavedChanges.ts` (new). Test file: `frontend/src/features/content/hooks/useUnsavedChanges.test.ts`. |
| Classes and methods | useUnsavedChanges: (hook) |
| What to do | 1. LLD says: (hook)<br>2. Per the LLD slice 9: (hook) |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-CNT01-009. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/frontend/src/features/content/hooks/useUnsavedChanges.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CNT-28-lesson-editor-text-image-english-and-hin.html; UX-CNT-28-main, UX-CNT-28-new-lesson-empty-form, UX-CNT-28-hindi-missing-on-a-published-lesson, UX-CNT-28-unsaved-changes-warning) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-009-FE-11 useFileUpload

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/hooks/useFileUpload.ts` (new). Test file: `frontend/src/features/content/hooks/useFileUpload.test.ts`. |
| Classes and methods | useFileUpload: (hook) |
| What to do | 1. LLD says: (hook)<br>2. Per the LLD slice 9: (hook) |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-CNT01-009. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/frontend/src/features/content/hooks/useFileUpload.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CNT-28-lesson-editor-text-image-english-and-hin.html; UX-CNT-28-main, UX-CNT-28-new-lesson-empty-form, UX-CNT-28-hindi-missing-on-a-published-lesson, UX-CNT-28-unsaved-changes-warning) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-009-FE-12 FileUploadService

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/content/services/file.service.ts` (new). Test file: `frontend/src/features/content/services/file.service.test.ts`. |
| Classes and methods | FileUploadService: createUpload, send, complete, address |
| What to do | `createUpload`: POST API-FIL-01 with purpose, file name, type and size through the shared api client; return the upload id and signed address.<br>`send`: PUT the file to the signed address and report progress to the caller; no session token is sent to the storage address.<br>`complete`: POST API-FIL-02 with the upload id; return the file id or the refusal reason of the 422.<br>`address`: GET API-FIL-03 for a file id; return the address and its expiry; never keep it after it expires. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the call goes through ApiClient with the right method, address and body; answers map to the contract. No case id of its own: it carries US-CNT01-009. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/frontend/src/features/content/services/file.service.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CNT-28-lesson-editor-text-image-english-and-hin.html; UX-CNT-28-main, UX-CNT-28-new-lesson-empty-form, UX-CNT-28-hindi-missing-on-a-published-lesson, UX-CNT-28-unsaved-changes-warning) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-009-FE-13 LessonSchema

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/schemas/lessonSchema.ts` (new). Test file: `frontend/src/features/content/schemas/lessonSchema.test.ts`. |
| Classes and methods | LessonSchema: parse |
| What to do | `parse`: Title 1 to 60 characters, text 20 to 5000 characters, a stage chosen, a known status; return the field messages; the server checks again. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): good and bad values with the exact field messages. No case id of its own: it carries US-CNT01-009. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/frontend/src/features/content/schemas/lessonSchema.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CNT-28-lesson-editor-text-image-english-and-hin.html; UX-CNT-28-main, UX-CNT-28-new-lesson-empty-form, UX-CNT-28-hindi-missing-on-a-published-lesson, UX-CNT-28-unsaved-changes-warning) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CNT01-009-FE-01 | - | - | `frontend/src/app/(console)/content/lessons/[lessonId]/page.tsx` | section 6, slice 9 |
| ST-CNT01-009-FE-02 | - | - | `frontend/src/app/(console)/content/lessons/new/page.tsx` | section 6, slice 9 |
| ST-CNT01-009-FE-03 | - | - | `frontend/src/features/content/components/LessonEditorRoute/LessonEditorRoute.tsx` | section 6, slice 9 |
| ST-CNT01-009-FE-04 | AC-US-CNT01-009-01, AC-US-CNT01-009-02, AC-US-CNT01-009-03, AC-US-CNT01-009-04, AC-US-CNT01-009-05, AC-US-CNT01-009-06, AC-US-CNT01-009-07 | TC-CNT01-009-E01, TC-CNT01-009-J01, TC-CNT01-009-E02, TC-CNT01-009-J02, TC-CNT01-009-E03, TC-CNT01-009-J03, TC-CNT01-009-E04, TC-CNT01-009-J04, TC-CNT01-009-E05, TC-CNT01-009-J05, TC-CNT01-009-E06, TC-CNT01-009-J06, TC-CNT01-009-E07, TC-CNT01-009-J07, TC-CNT01-009-C06, TC-CNT01-009-C07, TC-CNT01-009-C08, TC-CNT01-009-C01, TC-CNT01-009-C02, TC-CNT01-009-C03 | `frontend/src/features/content/components/LessonEditorPage/LessonEditorPage.tsx` | section 6, slice 9 |
| ST-CNT01-009-FE-05 | - | - | `frontend/src/features/content/components/LessonLanguageCard/LessonLanguageCard.tsx` | section 6, slice 9 |
| ST-CNT01-009-FE-06 | - | - | `frontend/src/features/content/components/StageStatusCard/StageStatusCard.tsx` | section 6, slice 9 |
| ST-CNT01-009-FE-07 | - | - | `frontend/src/features/content/components/LeaveWithoutSavingDialog/LeaveWithoutSavingDialog.tsx` | section 6, slice 9 |
| ST-CNT01-009-FE-08 | - | - | `frontend/src/components/shared/PictureField/PictureField.tsx` | section 6, slice 9 |
| ST-CNT01-009-FE-09 | - | - | `frontend/src/features/content/hooks/useLessonEditor.ts` | section 6, slice 9 |
| ST-CNT01-009-FE-10 | - | - | `frontend/src/features/content/hooks/useUnsavedChanges.ts` | section 6, slice 9 |
| ST-CNT01-009-FE-11 | - | - | `frontend/src/features/content/hooks/useFileUpload.ts` | section 6, slice 9 |
| ST-CNT01-009-FE-12 | - | - | `frontend/src/features/content/services/file.service.ts` | section 6, slice 9 |
| ST-CNT01-009-FE-13 | - | - | `frontend/src/features/content/schemas/lessonSchema.ts` | section 6, slice 9 |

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
| P-6 | No epic owns the console shell and the shared set (ConsoleShell, ConfirmDialog, StateMessage, Pill); STF-01, TEN-01 and TEN-02 also use local minimal versions | {blue}One owner is named for the shared set; this epic only adds PictureField{/blue} | open |
| TBD-CNT01-01 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CNT-01-lessons-content-v0.1.md, the story and the pseudo-code. |
