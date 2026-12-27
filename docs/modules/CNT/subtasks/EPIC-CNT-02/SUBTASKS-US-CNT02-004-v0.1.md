# Sub-tasks · US-CNT02-004 Platform gives the import template and checks a question file (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CNT02-004** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CNT02-004 Platform gives the import template and checks a question file (phase 1) |
| Epic | EPIC-CNT-02 (Quiz question bank and import) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-CNT-02-quiz-bank-import-v0.1.md, slice 4; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 13 |
| Acceptance criteria | 15 (8 security) |
| Contracts | API-CNT-30, API-CNT-31, API-CNT-33 |
| Items decided later (TBD) | TBD-CNT02-04 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CNT02-004-01 | AC-CNT02-40-02 | Given the Template button, when it is chosen (API-CNT-33), then an address for the empty spreadsheet template is returned and it downloads. | TC-CNT02-004-J01 | TC-CNT02-004-P01 | ST-CNT02-004-BE-01, ST-CNT02-004-BE-10 |
| AC-US-CNT02-004-02 | AC-CNT02-40-03 | Given a spreadsheet is sent (API-CNT-30), when it is accepted, then the check starts, nothing is saved to the question bank, and an import id is returned; the check runs in the background and its report is read with API-CNT-31. | TC-CNT02-004-J02 | TC-CNT02-004-P02 | ST-CNT02-004-BE-01, ST-CNT02-004-BE-10 |
| AC-US-CNT02-004-03 | AC-CNT02-40-04 | Given a checked file, when the report is read (API-CNT-31), then it gives rows found, errors, warnings and the picture names found, and the report does not change the question bank. | TC-CNT02-004-J03 | TC-CNT02-004-P03 | ST-CNT02-004-BE-01, ST-CNT02-004-BE-10 |
| AC-US-CNT02-004-04 | AC-CNT02-40-05 | Given a file with a question number missing from the sequence, when it is checked, then the report lists the missing numbers (for the tenant 278, 400, 423, 425, 433) as warnings (open point P-5). | TC-CNT02-004-J04 | TC-CNT02-004-P04 | ST-CNT02-004-BE-01, ST-CNT02-004-BE-10 |
| AC-US-CNT02-004-05 | AC-CNT02-40-06 | Given a row whose correct option is not 1, 2 or 3 (for example 4), or whose option is empty, when it is checked, then the report gives an error for that row naming the row, the field and the reason. | TC-CNT02-004-J05 | TC-CNT02-004-P05 | ST-CNT02-004-BE-01, ST-CNT02-004-BE-10 |
| AC-US-CNT02-004-06 | AC-CNT02-40-07 | Given a row that names a picture that is not in the files sent, when it is checked, then the report gives a warning for that row (for the tenant question 343), and the question loads with a Picture missing note. | TC-CNT02-004-J06 | TC-CNT02-004-P06 | ST-CNT02-004-BE-01, ST-CNT02-004-BE-10 |
| AC-US-CNT02-004-07 | AC-CNT02-40-08 | Given a file that has the same question twice, when it is checked, then the report names both rows and the state shows Same question twice. | TC-CNT02-004-J07 | TC-CNT02-004-P07 | ST-CNT02-004-BE-01, ST-CNT02-004-BE-10 |
| AC-US-CNT02-004-08 | AC-SEC-CNT02-40-01 | Given a caller without the content role, when they start, read or load an import or ask for the template (API-CNT-30 to API-CNT-33), then the call is refused and logged. | TC-CNT02-004-S01 (security) | - | ST-CNT02-004-BE-10 |
| AC-US-CNT02-004-09 | AC-SEC-CNT02-40-02 | Given the import id of another tenant, when it is read or loaded, then nothing is returned or changed. | TC-CNT02-004-S02 (security) | - | ST-CNT02-004-BE-07, ST-CNT02-004-BE-08, ST-CNT02-004-BE-13 |
| AC-US-CNT02-004-10 | AC-SEC-CNT02-40-03 | Given a file that is not a spreadsheet by its content, too large, has an unsafe name or is damaged, when it is sent, then it is refused with the standard error and nothing is stored. | TC-CNT02-004-S03 (security) | - | ST-CNT02-004-BE-01, ST-CNT02-004-BE-11 |
| AC-US-CNT02-004-11 | AC-SEC-CNT02-40-04 | Given a cell that starts with a formula sign or holds a script, when it is read and later exported or shown, then it is kept as plain text and no formula or script runs. | TC-CNT02-004-S04 (security) | - | ST-CNT02-004-BE-03 |
| AC-US-CNT02-004-12 | AC-SEC-CNT02-40-05 | Given a zip file with pictures, when it is read, then paths that point outside the intake area, files that are too many or too large and nested zip files are refused. | TC-CNT02-004-S05 (security) | - | ST-CNT02-004-BE-04 |
| AC-US-CNT02-004-13 | AC-SEC-CNT02-40-06 | Given the stored spreadsheet and pictures, when they are read again, then their checksum is checked and a changed file is refused. | TC-CNT02-004-S06 (security) | - | ST-CNT02-004-BE-02 |
| AC-US-CNT02-004-14 | AC-SEC-CNT02-40-07 | Given a load sent twice or a check sent twice, when the second arrives, then it has no second effect. | TC-CNT02-004-S07 (security) | - |  |
| AC-US-CNT02-004-15 | AC-SEC-CNT02-40-10 | Given a file that is bigger than the limit or many files sent quickly, when they arrive, then they are limited with the standard error. | TC-CNT02-004-S08 (security) | - | ST-CNT02-004-BE-01 |

| Contract | Contract check | Card |
|---|---|---|
| API-CNT-30 | TC-CNT02-004-C30 | ST-CNT02-004-BE-10 |
| API-CNT-31 | TC-CNT02-004-C31 | ST-CNT02-004-BE-10 |
| API-CNT-33 | TC-CNT02-004-C33 | ST-CNT02-004-BE-10 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AuditWriter | ST-PLT01-012-BE-01 | ST-CNT02-004-BE-01 |
| BaseModel | ST-PLT01-001-BE-10 | ST-CNT02-004-BE-07, ST-CNT02-004-BE-08 |
| ChecksumGuard | ST-PLT01-004-BE-05 | ST-CNT02-004-BE-02 |
| FileChecker | ST-PLT01-004-BE-01 | ST-CNT02-004-BE-04 |
| FileStore | ST-PLT01-004-BE-04 | ST-CNT02-004-BE-02, ST-CNT02-004-BE-04, ST-CNT02-004-BE-06 |
| PlainDataReader | ST-PLT01-002-BE-04 | ST-CNT02-004-BE-03 |
| RateLimitGuard | ST-PLT01-007-BE-02 | ST-CNT02-004-BE-10 |
| RequestLimitsPolicy | ST-PLT01-007-BE-03 | ST-CNT02-004-BE-01, ST-CNT02-004-BE-10 |
| ResponseMapper | ST-PLT01-011-BE-04 | ST-CNT02-004-BE-12 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-CNT02-004-BE-10 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-CNT02-004-BE-11 |
| TenantContext | ST-PLT01-001-BE-09 | ST-CNT02-004-BE-08, ST-CNT02-004-BE-09 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-CNT02-004-BE-13 |
| TransactionHelper | ST-PLT01-006-BE-01 | ST-CNT02-004-BE-01 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| QuestionOptionRules | ST-CNT02-002-BE-02 | ST-CNT02-004-BE-02 |
| QuestionNumberService | ST-CNT02-002-BE-03 | ST-CNT02-004-BE-02 |

## 4. Work order (test first)

Start with card ST-CNT02-004-BE-10: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CNT02-004-BE-10 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CNT02-004-BE-13 | TC-CNT02-004-S02 | CreateQuestionImportMigration: up, down |
| 2 | ST-CNT02-004-BE-07 | TC-CNT02-004-S02 | QuestionImportModel: tableName |
| 3 | ST-CNT02-004-BE-08 | TC-CNT02-004-S02 | QuestionImportRepository: insert, findForTenant, save, setState |
| 4 | ST-CNT02-004-BE-01 | TC-CNT02-004-J01, TC-CNT02-004-J02, TC-CNT02-004-J03, TC-CNT02-004-J04, TC-CNT02-004-J05, TC-CNT02-004-J06, TC-CNT02-004-J07, TC-CNT02-004-S03, TC-CNT02-004-S08 | QuestionImportService: startCheck, report |
| 5 | ST-CNT02-004-BE-02 | TC-CNT02-004-S06 | QuestionImportChecker: check |
| 6 | ST-CNT02-004-BE-03 | TC-CNT02-004-S04 | ImportRowReader: rows |
| 7 | ST-CNT02-004-BE-04 | TC-CNT02-004-S05 | PictureZipReader: open, assertSafe, readEntry |
| 8 | ST-CNT02-004-BE-05 | supporting unit test | ImportReportBuilder: add, build |
| 9 | ST-CNT02-004-BE-06 | supporting unit test | ImportTemplateService: build, columns |
| 10 | ST-CNT02-004-BE-09 | supporting unit test | QuestionImportCheckHandler: handle |
| 11 | ST-CNT02-004-BE-11 | TC-CNT02-004-S03 | StartImportDto: (fileId, zipFileId) |
| 12 | ST-CNT02-004-BE-12 | supporting unit test | ImportReportTransformer: toReport |
| 13 | ST-CNT02-004-BE-10 | TC-CNT02-004-P01, TC-CNT02-004-P02, TC-CNT02-004-P03, TC-CNT02-004-P04, TC-CNT02-004-P05, TC-CNT02-004-P06, TC-CNT02-004-P07, TC-CNT02-004-S01, TC-CNT02-004-C30, TC-CNT02-004-C31, TC-CNT02-004-C33 | QuestionImportController: startCheck, report, template |

## 5. The sub-tasks

### ST-CNT02-004-BE-01 QuestionImportService

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/content/src/services/question-import.service.ts` (new). Test file: `backend/libs/content/src/services/question-import.service.spec.ts`. |
| Classes and methods | QuestionImportService: startCheck, report |
| What to do | **Call RequestLimitsPolicy.assertWithin, RateLimitGuard.canActivate** (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03) for control A04; do not rebuild it.<br>**Call FileChecker.check** (LLD-EPIC-PLT-01, ST-PLT01-004-BE-01) for control A08; do not rebuild it.<br>`startCheck`:<br>1. StoredFileLinkChecker.assertOwnedAccepted for the spreadsheet and the optional zip; RequestLimitsPolicy.assertWithin on the size.<br>2. In one transaction QuestionImportRepository.insert (Received), write the audit entry and send question-import.check through QueuePort; return the import id.<br>`report`: Read the import of the tenant (another tenant's id is not found); return the state, counts and findings with Cache-Control no-store. |
| Depends on | StoredFileLinkChecker.assertOwnedAccepted (owner epic or framework; use the stand-in port until it exists); RequestLimitsPolicy.assertWithin (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03); QuestionImportRepository.insert (ST-CNT02-004-BE-08); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); QueuePort.send (owner epic or framework; use the stand-in port until it exists); JobStatusService.start (owner epic or framework; use the stand-in port until it exists) |
| Test first | Cases TC-CNT02-004-J01, TC-CNT02-004-J02, TC-CNT02-004-J03, TC-CNT02-004-J04, TC-CNT02-004-J05, TC-CNT02-004-J06, TC-CNT02-004-J07, TC-CNT02-004-S03, TC-CNT02-004-S08. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/libs/content/src/services/question-import.service.ts` |
| OWASP | A04, A08 · AC-SEC-CNT02-40-03; AC-SEC-CNT02-40-10 · A file over the limit or many files sent quickly are limited with the standard error; A file that is not a spreadsheet by content, too large, unsafe name or damaged is refused and nothing is saved |
| Rollback test | Make the second write fail and show that the first is undone (one transaction); a supporting test that carries US-CNT02-004. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT02-004-J01, TC-CNT02-004-J02, TC-CNT02-004-J03, TC-CNT02-004-J04, TC-CNT02-004-J05, TC-CNT02-004-J06, TC-CNT02-004-J07, TC-CNT02-004-S03, TC-CNT02-004-S08). The security test TC-CNT02-004-S03 of AC-SEC-CNT02-40-03 passes, and `@owasp A08 AC-SEC-CNT02-40-03` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CNT02-004-S08 of AC-SEC-CNT02-40-10 passes, and `@owasp A04 AC-SEC-CNT02-40-10` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-004-BE-02 QuestionImportChecker

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/content/src/services/question-import-checker.service.ts` (new). Test file: `backend/libs/content/src/services/question-import-checker.service.spec.ts`. |
| Classes and methods | QuestionImportChecker: check |
| What to do | **Call ChecksumGuard.verify, FileStore.get** (LLD-EPIC-PLT-01, ST-PLT01-004-BE-05) for control A08; do not rebuild it.<br>`check`:<br>1. FileStore.get for the spreadsheet and the zip; ChecksumGuard.verify refuses a changed file (checksum).<br>2. PictureZipReader.open and assertSafe when a zip exists.<br>3. ImportRowReader.rows reads each row with every cell as text.<br>4. For each row: QuestionOptionRules.assertOptions, number free (QuestionNumberService.assertFree) and a picture name found in the zip; each finding goes to ImportReportBuilder.add as error or warning (point P-7).<br>5. Save the report and set Checked (no error) or Failed (any error). |
| Depends on | FileStore.get (LLD-EPIC-PLT-01, ST-PLT01-004-BE-04); ChecksumGuard.verify (LLD-EPIC-PLT-01, ST-PLT01-004-BE-05); PictureZipReader.assertSafe (ST-CNT02-004-BE-04); ImportRowReader.rows (ST-CNT02-004-BE-03); QuestionOptionRules.assertOptions (ST-CNT02-002-BE-02); ImportReportBuilder.add (ST-CNT02-004-BE-05); QuestionNumberService.assertFree (ST-CNT02-002-BE-03) |
| Test first | Cases TC-CNT02-004-S06. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/libs/content/src/services/question-import-checker.service.ts` |
| OWASP | A08 · AC-SEC-CNT02-40-06 · The stored spreadsheet and pictures are checked against their checksum when read again; a changed file is refused |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT02-004-S06). The security test TC-CNT02-004-S06 of AC-SEC-CNT02-40-06 passes, and `@owasp A08 AC-SEC-CNT02-40-06` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-004-BE-03 ImportRowReader

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/content/src/services/import-row-reader.service.ts` (new). Test file: `backend/libs/content/src/services/import-row-reader.service.spec.ts`. |
| Classes and methods | ImportRowReader: rows |
| What to do | **Call PlainDataReader.parse, OutputEncoder.render** (LLD-EPIC-PLT-01, ST-PLT01-002-BE-04) for control A03; do not rebuild it.<br>`rows`: PlainDataReader.parse reads the spreadsheet; a cell that starts with =, +, -, @ is kept as plain text, never evaluated; rows are read in batches of 200. |
| Depends on | PlainDataReader.parse (LLD-EPIC-PLT-01, ST-PLT01-002-BE-04) |
| Test first | Cases TC-CNT02-004-S04. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/libs/content/src/services/import-row-reader.service.ts` |
| OWASP | A03 · AC-SEC-CNT02-40-04 · A cell that starts with a formula sign or holds script is kept as plain text; nothing runs when exported or shown |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT02-004-S04). The security test TC-CNT02-004-S04 of AC-SEC-CNT02-40-04 passes, and `@owasp A03 AC-SEC-CNT02-40-04` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-004-BE-04 PictureZipReader

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/content/src/services/picture-zip-reader.service.ts` (new). Test file: `backend/libs/content/src/services/picture-zip-reader.service.spec.ts`. |
| Classes and methods | PictureZipReader: open, assertSafe, readEntry |
| What to do | **New control A08, built here:** A zip entry with a path outside the intake area, too many or too large files and nested zips are refused.<br>`open`: Open the stored zip from FileStore.get as a stream; refuse a file that is not a zip.<br>`assertSafe`:<br>1. Before any entry is read refuse a path with .. or an absolute path, more entries than the limit, an entry or a total above the size limit, and an entry that is itself a zip (AC-SEC-CNT02-40-05).<br>2. Limits come from StorageConfig.<br>`readEntry`: Read the named entry in memory, up to its limit; hand the bytes to FileChecker and FileStore like any other upload. |
| Depends on | FileStore.get (LLD-EPIC-PLT-01, ST-PLT01-004-BE-04); FileChecker (LLD-EPIC-PLT-01, ST-PLT01-004-BE-01) |
| Test first | Cases TC-CNT02-004-S05. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/libs/content/src/services/picture-zip-reader.service.ts` |
| OWASP | A08 · AC-SEC-CNT02-40-05 · A zip entry with a path outside the intake area, too many or too large files and nested zips are refused |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT02-004-S05). The security test TC-CNT02-004-S05 of AC-SEC-CNT02-40-05 passes, and `@owasp A08 AC-SEC-CNT02-40-05` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-004-BE-05 ImportReportBuilder

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/services/import-report.builder.ts` (new). Test file: `backend/libs/content/src/services/import-report.builder.spec.ts`. |
| Classes and methods | ImportReportBuilder: add, build |
| What to do | `add`: Add row number, column, kind (error or warning) and a plain message that never repeats the cell text (it may hold formulas or markup) (AC-SEC-CNT02-40-03).<br>`build`: Return the findings in row order with the counts of rows, errors and warnings; stored as the report of the import. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CNT02-004. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/libs/content/src/services/import-report.builder.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-004-BE-06 ImportTemplateService

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/services/import-template.service.ts` (new). Test file: `backend/libs/content/src/services/import-template.service.spec.ts`. |
| Classes and methods | ImportTemplateService: build, columns |
| What to do | `build`: Make the spreadsheet with the column titles, one sample row and the notes; keep it as a plain stored file; serve with Cache-Control no-store.<br>`columns`: Return the column names that ImportRowReader and the template share, so that the template and the reader never differ. |
| Depends on | FileStore.get (LLD-EPIC-PLT-01, ST-PLT01-004-BE-04); ImportRowReader (ST-CNT02-004-BE-03) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CNT02-004. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/libs/content/src/services/import-template.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-004-BE-07 QuestionImportModel

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/models/question-import.model.ts` (new). Test file: `backend/libs/content/src/models/question-import.model.spec.ts`. |
| Classes and methods | QuestionImportModel: tableName |
| What to do | `tableName`: Describe the record of this class; extend BaseModel so that every read goes through forTenant. |
| Depends on | BaseModel (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) |
| Test first | Cases TC-CNT02-004-S02. Unit test: the record keeps its columns and every read is tenant-scoped. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/libs/content/src/models/question-import.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT02-004-S02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-004-BE-08 QuestionImportRepository

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/content/src/repositories/question-import/{contract,database,index}.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/content/src/repositories/question-import/{contract,database,index}.spec.ts`. |
| Classes and methods | QuestionImportRepository: insert, findForTenant, save, setState |
| What to do | **Call BaseModel.forTenant** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) for control A01; do not rebuild it.<br>`insert`:<br>1. Insert the row(s) for table question_import; tenant_id comes from TenantContext, never from the caller; return the stored row.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, spreadsheet_file_id, zip_file_id, state (received, checking, checked, loading, loaded, failed), report, counts, repeat_choice, created_by<br>`findForTenant`:<br>1. Read table question_import by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, spreadsheet_file_id, zip_file_id, state (received, checking, checked, loading, loaded, failed), report, counts, repeat_choice, created_by<br>`save`:<br>1. Query table question_import through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, spreadsheet_file_id, zip_file_id, state (received, checking, checked, loading, loaded, failed), report, counts, repeat_choice, created_by<br>`setState`:<br>1. Change table question_import with one conditional update (the WHERE clause holds the expected state), so that two callers at the same moment cannot both win; say how many rows changed.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, spreadsheet_file_id, zip_file_id, state (received, checking, checked, loading, loaded, failed), report, counts, repeat_choice, created_by |
| Depends on | TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) |
| Test first | Cases TC-CNT02-004-S02. Integration test on the test database: each method with two tenants; the other tenant's rows never appear. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/libs/content/src/repositories/question-import/{contract,database,index}.ts` |
| OWASP | A01 · AC-SEC-CNT02-40-02 · An import of another tenant is never read or loaded |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT02-004-S02). The security test TC-CNT02-004-S02 of AC-SEC-CNT02-40-02 passes, and `@owasp A01 AC-SEC-CNT02-40-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-004-BE-09 QuestionImportCheckHandler

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/background-worker/src/processors/question-import-check.handler.ts` (new). Test file: `backend/apps/background-worker/src/processors/question-import-check.handler.spec.ts`. |
| Classes and methods | QuestionImportCheckHandler: handle |
| What to do | `handle`: Registered with JobConsumer by message type question-import.check; MessageDedupe.claim drops a repeat; set state Checking; call QuestionImportChecker.check inside TenantContext.run(tenant of the message); on an unreadable file set Failed with the reason. |
| Depends on | MessageDedupe.claim (owner epic or framework; use the stand-in port until it exists); TenantContext.run (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); QuestionImportChecker.check (ST-CNT02-004-BE-02); QuestionImportRepository.setState (ST-CNT02-004-BE-08) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CNT02-004. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/apps/background-worker/src/processors/question-import-check.handler.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-004-BE-10 QuestionImportController

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/controllers/content/question-import.controller.ts` (new). Test file: `backend/apps/admin-api/src/controllers/content/question-import.controller.spec.ts`. |
| Classes and methods | QuestionImportController: startCheck, report, template |
| What to do | **Call RouteGuard.canActivate with RequirePermission.forRoute** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01) for control A01; do not rebuild it.<br>`startCheck`:<br>1. Role check (role check; the same for report and template).<br>2. RateLimitGuard and RequestLimitsPolicy (limit).<br>3. QuestionImportService.startCheck.<br>4. Answer 202 with the import id.<br>`report`:<br>1. Route: POST /api/admin/v1/content/imports (contract API-CNT-30).<br>2. Refusals the contract names: 400 BAD_REQUEST; 401 UNAUTHORIZED; 403 FORBIDDEN; 409 CONFLICT; 422 VALIDATION_FAILED; 429 RATE_LIMITED; 413 PAYLOAD_TOO_LARGE.<br>3. Call the service of the story; do no work here.<br>`template`:<br>1. Route: POST /api/admin/v1/content/imports (contract API-CNT-30).<br>2. Refusals the contract names: 400 BAD_REQUEST; 401 UNAUTHORIZED; 403 FORBIDDEN; 409 CONFLICT; 422 VALIDATION_FAILED; 429 RATE_LIMITED; 413 PAYLOAD_TOO_LARGE.<br>3. Call the service of the story; do no work here.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); RateLimitGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-007-BE-02); QuestionImportService.startCheck (ST-CNT02-004-BE-01); RequestLimitsPolicy (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03); StartImportDto (ST-CNT02-004-BE-11); ImportReportTransformer (ST-CNT02-004-BE-12) |
| Test first | Cases TC-CNT02-004-C30, TC-CNT02-004-C31, TC-CNT02-004-C33, TC-CNT02-004-P01, TC-CNT02-004-P02, TC-CNT02-004-P03, TC-CNT02-004-P04, TC-CNT02-004-P05, TC-CNT02-004-P06, TC-CNT02-004-P07, TC-CNT02-004-S01. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/apps/admin-api/src/controllers/content/question-import.controller.ts` |
| OWASP | A01, A04 · AC-SEC-CNT02-40-01; AC-SEC-CNT02-40-07 · Start, read, load and template are refused for a caller without the content role; refusal logged; Also proved here, built in another card: AC-SEC-CNT02-40-07 A check or load sent twice has no second effect (built in ST-CNT02-005-BE-08, Reuse IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01)) |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT02-004-C30, TC-CNT02-004-C31, TC-CNT02-004-C33, TC-CNT02-004-P01, TC-CNT02-004-P02, TC-CNT02-004-P03, TC-CNT02-004-P04, TC-CNT02-004-P05, TC-CNT02-004-P06, TC-CNT02-004-P07, TC-CNT02-004-S01). The security test TC-CNT02-004-S01 of AC-SEC-CNT02-40-01 passes, and `@owasp A01 AC-SEC-CNT02-40-01` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-004-BE-11 StartImportDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/dtos/content/start-import.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/content/start-import.dto.spec.ts`. |
| Classes and methods | StartImportDto: (fileId, zipFileId) |
| What to do | 1. LLD says: (fileId, zipFileId)<br>2. The fields of API-CNT-30 (name, type, required, rule):<br>3. field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for each action; a repeat returns the first result with no second effect<br>4. field spreadsheetFileId : string : required yes : A finished upload of purpose importFile (API-FIL-02)<br>5. field picturesZipFileId : string : required no : Optional zip of pictures (open point P-7; the contract takes one file today)<br>6. field language : en / hi : required no : The language of the file; default en<br>7. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Cases TC-CNT02-004-S03. Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/apps/admin-api/src/dtos/content/start-import.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT02-004-S03). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-004-BE-12 ImportReportTransformer

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/apps/admin-api/src/transformer/import-report.transformer.ts` (new). Test file: `backend/apps/admin-api/src/transformer/import-report.transformer.spec.ts`. |
| Classes and methods | ImportReportTransformer: toReport |
| What to do | `toReport`:<br>1. Return only what the contract answers: 202 {data:{importId}}; the check runs in the background and saves nothing to the bank<br>2. Leave out every secret and every personal field (ResponseMapper rules); no stored value is copied as it is. |
| Depends on | ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) |
| Test first | Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. No case id of its own: it carries US-CNT02-004. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/apps/admin-api/src/transformer/import-report.transformer.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-004-BE-13 CreateQuestionImportMigration

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/migrations/YYYYMMDDHHmm_create_question_import.ts` (new). |
| Classes and methods | CreateQuestionImportMigration: up, down |
| What to do | `up`: Create table question_import_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>`down`: Drop question_import_model in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Cases TC-CNT02-004-S02. Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_question_import.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT02-004-S02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CNT02-004-BE-01 | AC-US-CNT02-004-01, AC-US-CNT02-004-02, AC-US-CNT02-004-03, AC-US-CNT02-004-04, AC-US-CNT02-004-05, AC-US-CNT02-004-06, AC-US-CNT02-004-07, AC-US-CNT02-004-10, AC-US-CNT02-004-15 | TC-CNT02-004-J01, TC-CNT02-004-J02, TC-CNT02-004-J03, TC-CNT02-004-J04, TC-CNT02-004-J05, TC-CNT02-004-J06, TC-CNT02-004-J07, TC-CNT02-004-S03, TC-CNT02-004-S08 | `backend/libs/content/src/services/question-import.service.ts` | section 6, slice 4 |
| ST-CNT02-004-BE-02 | AC-US-CNT02-004-13 | TC-CNT02-004-S06 | `backend/libs/content/src/services/question-import-checker.service.ts` | section 6, slice 4 |
| ST-CNT02-004-BE-03 | AC-US-CNT02-004-11 | TC-CNT02-004-S04 | `backend/libs/content/src/services/import-row-reader.service.ts` | section 6, slice 4 |
| ST-CNT02-004-BE-04 | AC-US-CNT02-004-12 | TC-CNT02-004-S05 | `backend/libs/content/src/services/picture-zip-reader.service.ts` | section 6, slice 4 |
| ST-CNT02-004-BE-05 | - | - | `backend/libs/content/src/services/import-report.builder.ts` | section 6, slice 4 |
| ST-CNT02-004-BE-06 | - | - | `backend/libs/content/src/services/import-template.service.ts` | section 6, slice 4 |
| ST-CNT02-004-BE-07 | AC-US-CNT02-004-09 | TC-CNT02-004-S02 | `backend/libs/content/src/models/question-import.model.ts` | section 6, slice 4 |
| ST-CNT02-004-BE-08 | AC-US-CNT02-004-09 | TC-CNT02-004-S02 | `backend/libs/content/src/repositories/question-import/{contract,database,index}.ts` | section 6, slice 4 |
| ST-CNT02-004-BE-09 | - | - | `backend/apps/background-worker/src/processors/question-import-check.handler.ts` | section 6, slice 4 |
| ST-CNT02-004-BE-10 | AC-US-CNT02-004-01, AC-US-CNT02-004-02, AC-US-CNT02-004-03, AC-US-CNT02-004-04, AC-US-CNT02-004-05, AC-US-CNT02-004-06, AC-US-CNT02-004-07, AC-US-CNT02-004-08 | TC-CNT02-004-P01, TC-CNT02-004-P02, TC-CNT02-004-P03, TC-CNT02-004-P04, TC-CNT02-004-P05, TC-CNT02-004-P06, TC-CNT02-004-P07, TC-CNT02-004-S01, TC-CNT02-004-C30, TC-CNT02-004-C31, TC-CNT02-004-C33 | `backend/apps/admin-api/src/controllers/content/question-import.controller.ts` | section 6, slice 4 |
| ST-CNT02-004-BE-11 | AC-US-CNT02-004-10 | TC-CNT02-004-S03 | `backend/apps/admin-api/src/dtos/content/start-import.dto.ts` | section 6, slice 4 |
| ST-CNT02-004-BE-12 | - | - | `backend/apps/admin-api/src/transformer/import-report.transformer.ts` | section 6, slice 4 |
| ST-CNT02-004-BE-13 | AC-US-CNT02-004-09 | TC-CNT02-004-S02 | `backend/migrations/YYYYMMDDHHmm_create_question_import.ts` | section 6, slice 4 |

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
| P-3 | No platform class reads zip archives safely (entry count, size, nesting, path) | {blue}Suggested: add an ArchiveReader to the platform register; until then PictureZipReader is written here{/blue} | open |
| TBD-CNT02-04 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CNT-02-quiz-bank-import-v0.1.md, the story and the pseudo-code. |
