# Sub-tasks · US-CNT02-008 Content Owner imports a question bank from a spreadsheet (phase 2)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CNT02-008** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CNT02-008 Content Owner imports a question bank from a spreadsheet (phase 2) |
| Epic | EPIC-CNT-02 (Quiz question bank and import) |
| Layer | Front end |
| Story size | High |
| Built from | LLD-EPIC-CNT-02-quiz-bank-import-v0.1.md, slice 8; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 9 |
| Acceptance criteria | 7 (0 security) |
| Contracts | API-CNT-30, API-CNT-31, API-CNT-32, API-CNT-33 |
| Items decided later (TBD) | TBD-CNT02-04 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an end-to-end test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CNT02-008-01 | AC-CNT02-40-01 | Given the import page, when it opens, then it offers Choose the file, Download the template and shows the columns: number, question, option 1, option 2, option 3, the correct option (1, 2 or 3) and the picture file name. | TC-CNT02-008-J01 | TC-CNT02-008-E01 | ST-CNT02-008-FE-02 |
| AC-US-CNT02-008-02 | AC-CNT02-40-09 | Given a checked file with errors, when the report is shown, then the counts of errors and warnings are shown, each error is listed with its row, and Load as drafts is not offered. | TC-CNT02-008-J02 | TC-CNT02-008-E02 | ST-CNT02-008-FE-02 |
| AC-US-CNT02-008-03 | AC-CNT02-40-10 | Given the report for the tenant's file, when it is shown, then it shows no errors, five missing numbers, question 343 without its picture and a warning that all pictures are under 150 pixels wide, and Load as drafts is offered. | TC-CNT02-008-J03 | TC-CNT02-008-E03 | ST-CNT02-008-FE-02 |
| AC-US-CNT02-008-04 | AC-CNT02-40-11 | Given a file with repeated questions, when the report is shown, then the page asks how to treat them (skip or load both) before Load as drafts can be used (open point P-4). | TC-CNT02-008-J04 | TC-CNT02-008-E04 | ST-CNT02-008-FE-02 |
| AC-US-CNT02-008-05 | AC-CNT02-40-12 | Given the pictures come in a separate zip file, when the report is shown, then the page says that the pictures are matched by name and lists the names not found (open point P-7). | TC-CNT02-008-J05 | TC-CNT02-008-E05 | ST-CNT02-008-FE-02 |
| AC-US-CNT02-008-06 | AC-CNT02-40-13 | Given a checked file without errors, when the Content Owner chooses Load as drafts, then the page asks for a confirmation that says nothing reaches customers until each question is reviewed and published. | TC-CNT02-008-J06 | TC-CNT02-008-E06 | ST-CNT02-008-FE-02 |
| AC-US-CNT02-008-07 | AC-CNT02-40-22 | Given Back to questions, when it is chosen, then CNT-29 opens with no change to the question bank. | TC-CNT02-008-J07 | TC-CNT02-008-E07 | ST-CNT02-008-FE-02 |

| Contract | Contract check | Card |
|---|---|---|
| API-CNT-30 | TC-CNT02-008-C30 | ST-CNT02-008-FE-02 |
| API-CNT-31 | TC-CNT02-008-C31 | ST-CNT02-008-FE-02 |
| API-CNT-32 | TC-CNT02-008-C32 | ST-CNT02-008-FE-02 |
| API-CNT-33 | TC-CNT02-008-C33 | ST-CNT02-008-FE-02 |

The UX cases (one per state of the screen, at 390 px and 1440 px, English and Hindi) are owned by card ST-CNT02-008-FE-02:

| UX case | Screen and state | HF page |
|---|---|---|
| UX-CNT-40-main | CNT-40 main view | HF-CNT-40-import-a-question-bank.html |
| UX-CNT-40-file-with-errors-answer-4-empty-option | CNT-40 file with errors | HF-CNT-40-import-a-question-bank.html#file-with-errors-answer-4-empty-option |
| UX-CNT-40-same-question-twice | CNT-40 same question twice | HF-CNT-40-import-a-question-bank.html#same-question-twice |
| UX-CNT-40-pictures-in-a-separate-zip-file | CNT-40 pictures in a separate zip | HF-CNT-40-import-a-question-bank.html#pictures-in-a-separate-zip-file |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| OutputEncoder | ST-PLT01-003-FE-01 | ST-CNT02-008-FE-04 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| QuestionImportService | ST-CNT02-004-BE-01 | ST-CNT02-008-FE-03 |

## 4. Work order (test first)

Start with card ST-CNT02-008-FE-02: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CNT02-008-FE-02 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CNT02-008-FE-09 | supporting unit test | ImportSchema: parse |
| 2 | ST-CNT02-008-FE-08 | supporting unit test | ImportApi: template, startCheck, report, load |
| 3 | ST-CNT02-008-FE-07 | supporting unit test | useImportRun: (hook) |
| 4 | ST-CNT02-008-FE-02 | TC-CNT02-008-E01, TC-CNT02-008-J01, TC-CNT02-008-E02, TC-CNT02-008-J02, TC-CNT02-008-E03, TC-CNT02-008-J03, TC-CNT02-008-E04, TC-CNT02-008-J04, TC-CNT02-008-E05, TC-CNT02-008-J05, TC-CNT02-008-E06, TC-CNT02-008-J06, TC-CNT02-008-E07, TC-CNT02-008-J07, TC-CNT02-008-C30, TC-CNT02-008-C31, TC-CNT02-008-C32, TC-CNT02-008-C33 | ImportPage: render |
| 5 | ST-CNT02-008-FE-03 | supporting unit test | ImportFileStep: render |
| 6 | ST-CNT02-008-FE-04 | supporting unit test | ImportReportStep: render |
| 7 | ST-CNT02-008-FE-05 | supporting unit test | RepeatChoiceCard: render |
| 8 | ST-CNT02-008-FE-06 | supporting unit test | ImportLoadStep: render |
| 9 | ST-CNT02-008-FE-01 | supporting unit test | route /content/import: (renders ImportPage) |

## 5. The sub-tasks

### ST-CNT02-008-FE-01 route /content/import

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/app/(console)/content/import/page.tsx` (new). |
| Classes and methods | route /content/import: (renders ImportPage) |
| What to do | 1. LLD says: (renders ImportPage)<br>2. Per the LLD slice 8: (renders ImportPage) |
| Depends on | ImportPage (ST-CNT02-008-FE-02) |
| Test first | Component test: the route renders its feature component inside the shell and holds no logic. No case id of its own: it carries US-CNT02-008. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/frontend/src/app/(console)/content/import/page.tsx` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CNT-40-import-a-question-bank.html; UX-CNT-40-main, UX-CNT-40-file-with-errors-answer-4-empty-option, UX-CNT-40-same-question-twice, UX-CNT-40-pictures-in-a-separate-zip-file) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-008-FE-02 ImportPage

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/content/components/ImportPage/ImportPage.tsx` (new). Test file: `frontend/src/features/content/components/ImportPage/ImportPage.test.tsx`. |
| Classes and methods | ImportPage: render |
| What to do | `render`: Four steps in cards: 1 Choose the file (ImportFileStep: template link, spreadsheet upload through FileUploadService); 2 Pictures (optional zip); 3 What the check found (ImportReportStep: tiles, errors and warnings in a table, shown as text); repeat choice (RepeatChoiceCard) when a number is sent twice; 4 Load (ImportLoadStep), enabled only when the report has no error.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | ImportFileStep (ST-CNT02-008-FE-03); ImportReportStep (ST-CNT02-008-FE-04); RepeatChoiceCard (ST-CNT02-008-FE-05); ImportLoadStep (ST-CNT02-008-FE-06); FileUploadService (owner epic or framework; use the stand-in port until it exists) |
| Test first | Cases TC-CNT02-008-C30, TC-CNT02-008-C31, TC-CNT02-008-C32, TC-CNT02-008-C33, TC-CNT02-008-E01, TC-CNT02-008-E02, TC-CNT02-008-E03, TC-CNT02-008-E04, TC-CNT02-008-E05, TC-CNT02-008-E06, TC-CNT02-008-E07, TC-CNT02-008-J01, TC-CNT02-008-J02, TC-CNT02-008-J03, TC-CNT02-008-J04, TC-CNT02-008-J05, TC-CNT02-008-J06, TC-CNT02-008-J07. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/frontend/src/features/content/components/ImportPage/ImportPage.tsx` |
| HF reference | HF-CNT-40-import-a-question-bank.html; states main, file-with-errors-answer-4-empty-option, same-question-twice, pictures-in-a-separate-zip-file; blocks the whole screen; UX cases UX-CNT-40-main, UX-CNT-40-file-with-errors-answer-4-empty-option, UX-CNT-40-same-question-twice, UX-CNT-40-pictures-in-a-separate-zip-file |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT02-008-C30, TC-CNT02-008-C31, TC-CNT02-008-C32, TC-CNT02-008-C33, TC-CNT02-008-E01, TC-CNT02-008-E02, TC-CNT02-008-E03, TC-CNT02-008-E04, TC-CNT02-008-E05, TC-CNT02-008-E06, TC-CNT02-008-E07, TC-CNT02-008-J01, TC-CNT02-008-J02, TC-CNT02-008-J03, TC-CNT02-008-J04, TC-CNT02-008-J05, TC-CNT02-008-J06, TC-CNT02-008-J07). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-008-FE-03 ImportFileStep

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/components/ImportFileStep/ImportFileStep.tsx` (new). Test file: `frontend/src/features/content/components/ImportFileStep/ImportFileStep.test.tsx`. |
| Classes and methods | ImportFileStep: render |
| What to do | `render`:<br>1. Show Download the template, a spreadsheet picker and an optional picture zip picker; each uses useFileUpload.<br>2. Check starts QuestionImportService through ImportApi.startCheck and moves to the report step; a refused file shows its reason. |
| Depends on | QuestionImportService (ST-CNT02-004-BE-01); ImportApi.startCheck (ST-CNT02-008-FE-08) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CNT02-008. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/frontend/src/features/content/components/ImportFileStep/ImportFileStep.tsx` |
| HF reference | HF-CNT-40-import-a-question-bank.html; states main, file-with-errors-answer-4-empty-option, same-question-twice, pictures-in-a-separate-zip-file; blocks Card 1. Choose the file; Card 2. Pictures (optional); UX cases UX-CNT-40-main, UX-CNT-40-file-with-errors-answer-4-empty-option, UX-CNT-40-same-question-twice, UX-CNT-40-pictures-in-a-separate-zip-file |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-008-FE-04 ImportReportStep

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/components/ImportReportStep/ImportReportStep.tsx` (new). Test file: `frontend/src/features/content/components/ImportReportStep/ImportReportStep.test.tsx`. |
| Classes and methods | ImportReportStep: render |
| What to do | `render`:<br>1. Show counts of rows, errors and warnings and a table of findings (row, column, message) through OutputEncoder.<br>2. Show RepeatChoiceCard when a number is sent twice; with errors show Choose another file. |
| Depends on | OutputEncoder (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01); RepeatChoiceCard (ST-CNT02-008-FE-05) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CNT02-008. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/frontend/src/features/content/components/ImportReportStep/ImportReportStep.tsx` |
| HF reference | HF-CNT-40-import-a-question-bank.html; states main, file-with-errors-answer-4-empty-option, same-question-twice, pictures-in-a-separate-zip-file; blocks Card 3. What the check found (cnt-rep, tile grid); UX cases UX-CNT-40-main, UX-CNT-40-file-with-errors-answer-4-empty-option, UX-CNT-40-same-question-twice, UX-CNT-40-pictures-in-a-separate-zip-file |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-008-FE-05 RepeatChoiceCard

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/components/RepeatChoiceCard/RepeatChoiceCard.tsx` (new). Test file: `frontend/src/features/content/components/RepeatChoiceCard/RepeatChoiceCard.test.tsx`. |
| Classes and methods | RepeatChoiceCard: render |
| What to do | `render`:<br>1. Show three radios: keep the first, skip the repeat, replace with the later row; the choice is sent with the load (stored on the import).<br>2. No default is picked silently: the Load button stays disabled until a choice is made (suggested), to confirm. |
| Depends on | none (can start at once) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CNT02-008. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/frontend/src/features/content/components/RepeatChoiceCard/RepeatChoiceCard.tsx` |
| HF reference | HF-CNT-40-import-a-question-bank.html; states main, file-with-errors-answer-4-empty-option, same-question-twice, pictures-in-a-separate-zip-file; blocks Card What to do with the repeat; UX cases UX-CNT-40-main, UX-CNT-40-file-with-errors-answer-4-empty-option, UX-CNT-40-same-question-twice, UX-CNT-40-pictures-in-a-separate-zip-file |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-008-FE-06 ImportLoadStep

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/components/ImportLoadStep/ImportLoadStep.tsx` (new). Test file: `frontend/src/features/content/components/ImportLoadStep/ImportLoadStep.test.tsx`. |
| Classes and methods | ImportLoadStep: render |
| What to do | `render`:<br>1. Show the counts of the checked file and the button Load as drafts; disabled while the report has errors.<br>2. Load calls ImportApi.load with a new Idempotency-Key and shows progress from the job state; success shows the loaded count. |
| Depends on | ImportApi.load (ST-CNT02-008-FE-08) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CNT02-008. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/frontend/src/features/content/components/ImportLoadStep/ImportLoadStep.tsx` |
| HF reference | HF-CNT-40-import-a-question-bank.html; states main, file-with-errors-answer-4-empty-option, same-question-twice, pictures-in-a-separate-zip-file; blocks Card 4. Load; UX cases UX-CNT-40-main, UX-CNT-40-file-with-errors-answer-4-empty-option, UX-CNT-40-same-question-twice, UX-CNT-40-pictures-in-a-separate-zip-file |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-008-FE-07 useImportRun

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/hooks/useImportRun.ts` (new). Test file: `frontend/src/features/content/hooks/useImportRun.test.ts`. |
| Classes and methods | useImportRun: (hook) |
| What to do | 1. LLD says: (hook)<br>2. Per the LLD slice 8: (hook) |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-CNT02-008. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/frontend/src/features/content/hooks/useImportRun.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CNT-40-import-a-question-bank.html; UX-CNT-40-main, UX-CNT-40-file-with-errors-answer-4-empty-option, UX-CNT-40-same-question-twice, UX-CNT-40-pictures-in-a-separate-zip-file) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-008-FE-08 ImportApi

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/content/services/import.service.ts` (new). Test file: `frontend/src/features/content/services/import.service.test.ts`. |
| Classes and methods | ImportApi: template, startCheck, report, load |
| What to do | `template`: GET API-CNT-33 through the shared api client and give the file to the browser.<br>`startCheck`: POST API-CNT-30 with the spreadsheet and zip file ids; return the import id.<br>`report`: GET API-CNT-31 for the import id until the state is checked or failed.<br>`load`: POST API-CNT-32 with the import id, the repeat choice and a new Idempotency-Key. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the call goes through ApiClient with the right method, address and body; answers map to the contract. No case id of its own: it carries US-CNT02-008. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/frontend/src/features/content/services/import.service.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CNT-40-import-a-question-bank.html; UX-CNT-40-main, UX-CNT-40-file-with-errors-answer-4-empty-option, UX-CNT-40-same-question-twice, UX-CNT-40-pictures-in-a-separate-zip-file) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-008-FE-09 ImportSchema

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/content/schemas/importSchema.ts` (new). Test file: `frontend/src/features/content/schemas/importSchema.test.ts`. |
| Classes and methods | ImportSchema: parse |
| What to do | `parse`: A spreadsheet is chosen; the zip is optional; the repeat choice is one of the three values; return the field messages; the server checks again. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): good and bad values with the exact field messages. No case id of its own: it carries US-CNT02-008. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/frontend/src/features/content/schemas/importSchema.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CNT-40-import-a-question-bank.html; UX-CNT-40-main, UX-CNT-40-file-with-errors-answer-4-empty-option, UX-CNT-40-same-question-twice, UX-CNT-40-pictures-in-a-separate-zip-file) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CNT02-008-FE-01 | - | - | `frontend/src/app/(console)/content/import/page.tsx` | section 6, slice 8 |
| ST-CNT02-008-FE-02 | AC-US-CNT02-008-01, AC-US-CNT02-008-02, AC-US-CNT02-008-03, AC-US-CNT02-008-04, AC-US-CNT02-008-05, AC-US-CNT02-008-06, AC-US-CNT02-008-07 | TC-CNT02-008-E01, TC-CNT02-008-J01, TC-CNT02-008-E02, TC-CNT02-008-J02, TC-CNT02-008-E03, TC-CNT02-008-J03, TC-CNT02-008-E04, TC-CNT02-008-J04, TC-CNT02-008-E05, TC-CNT02-008-J05, TC-CNT02-008-E06, TC-CNT02-008-J06, TC-CNT02-008-E07, TC-CNT02-008-J07, TC-CNT02-008-C30, TC-CNT02-008-C31, TC-CNT02-008-C32, TC-CNT02-008-C33 | `frontend/src/features/content/components/ImportPage/ImportPage.tsx` | section 6, slice 8 |
| ST-CNT02-008-FE-03 | - | - | `frontend/src/features/content/components/ImportFileStep/ImportFileStep.tsx` | section 6, slice 8 |
| ST-CNT02-008-FE-04 | - | - | `frontend/src/features/content/components/ImportReportStep/ImportReportStep.tsx` | section 6, slice 8 |
| ST-CNT02-008-FE-05 | - | - | `frontend/src/features/content/components/RepeatChoiceCard/RepeatChoiceCard.tsx` | section 6, slice 8 |
| ST-CNT02-008-FE-06 | - | - | `frontend/src/features/content/components/ImportLoadStep/ImportLoadStep.tsx` | section 6, slice 8 |
| ST-CNT02-008-FE-07 | - | - | `frontend/src/features/content/hooks/useImportRun.ts` | section 6, slice 8 |
| ST-CNT02-008-FE-08 | - | - | `frontend/src/features/content/services/import.service.ts` | section 6, slice 8 |
| ST-CNT02-008-FE-09 | - | - | `frontend/src/features/content/schemas/importSchema.ts` | section 6, slice 8 |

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
| TBD-CNT02-04 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CNT-02-quiz-bank-import-v0.1.md, the story and the pseudo-code. |
