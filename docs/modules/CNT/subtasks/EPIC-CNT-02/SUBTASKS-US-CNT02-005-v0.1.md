# Sub-tasks · US-CNT02-005 Platform loads a checked question file as drafts (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CNT02-005** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CNT02-005 Platform loads a checked question file as drafts (phase 1) |
| Epic | EPIC-CNT-02 (Quiz question bank and import) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-CNT-02-quiz-bank-import-v0.1.md, slice 5; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 11 |
| Acceptance criteria | 12 (4 security) |
| Contracts | API-CNT-32 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CNT02-005-01 | AC-CNT02-40-14 | Given a confirmed load (API-CNT-32) of a file that passed the check, when it is done, then every question is stored as Draft, with the customer's number, the vehicle type, the picture and the language of the file, and the Content Owner returns to CNT-29. | TC-CNT02-005-J01 | TC-CNT02-005-P01 | ST-CNT02-005-BE-01, ST-CNT02-005-BE-08 |
| AC-US-CNT02-005-02 | AC-CNT02-40-15 | Given a file with errors, when a load of that import is requested, then it is refused and nothing is saved. | TC-CNT02-005-J02 | TC-CNT02-005-P02 | ST-CNT02-005-BE-01, ST-CNT02-005-BE-08 |
| AC-US-CNT02-005-03 | AC-CNT02-40-16 | Given the load option for repeated questions (skip or load-both in API-CNT-32), when skip is chosen, then the repeat is not loaded and the report says so; when load-both is chosen, both are loaded as Draft. | TC-CNT02-005-J03 | TC-CNT02-005-P03 | ST-CNT02-005-BE-01, ST-CNT02-005-BE-08 |
| AC-US-CNT02-005-04 | AC-CNT02-40-17 | Given a customer's file with a number missing, when it is loaded, then a Missing question row is kept for that number and is never drawn in a quiz. | TC-CNT02-005-J04 | TC-CNT02-005-P04 | ST-CNT02-005-BE-01, ST-CNT02-005-BE-08 |
| AC-US-CNT02-005-05 | AC-CNT02-40-18 | Given a question loaded from the customer's file, when it is published, then the correct option is the one the file gave, as supplied; a note field records any difference in our reading. | TC-CNT02-005-J05 | TC-CNT02-005-P05 | ST-CNT02-005-BE-01, ST-CNT02-005-BE-08 |
| AC-US-CNT02-005-06 | AC-CNT02-40-19 | Given a load that is sent again with the same idempotency key, when it arrives, then no question is stored twice. | TC-CNT02-005-J06 | TC-CNT02-005-P06 | ST-CNT02-005-BE-01, ST-CNT02-005-BE-08 |
| AC-US-CNT02-005-07 | AC-CNT02-40-20 | Given a load that fails part way, when the failure happens, then all questions of that load are undone and the import shows the failure. | TC-CNT02-005-J07 | TC-CNT02-005-P07 | ST-CNT02-005-BE-01, ST-CNT02-005-BE-08 |
| AC-US-CNT02-005-08 | AC-CNT02-40-21 | Given questions of a loaded bank, when they are Draft, then no customer sees them, and only the tenant's own customers see them after publishing. | TC-CNT02-005-J08 | TC-CNT02-005-P08 | ST-CNT02-005-BE-01, ST-CNT02-005-BE-08 |
| AC-US-CNT02-005-09 | AC-SEC-CNT02-40-01 | Given a caller without the content role, when they start, read or load an import or ask for the template (API-CNT-30 to API-CNT-33), then the call is refused and logged. | TC-CNT02-005-S01 (security) | - |  |
| AC-US-CNT02-005-10 | AC-SEC-CNT02-40-07 | Given a load sent twice or a check sent twice, when the second arrives, then it has no second effect. | TC-CNT02-005-S02 (security) | - | ST-CNT02-005-BE-08 |
| AC-US-CNT02-005-11 | AC-SEC-CNT02-40-08 | Given a load of many rows, when one write fails, then every earlier write of that load is undone. | TC-CNT02-005-S03 (security) | - | ST-CNT02-005-BE-01 |
| AC-US-CNT02-005-12 | AC-SEC-CNT02-40-09 | Given an import started, loaded or refused, when it happens, then an audit entry with who, when, the file name, the counts and the result is written. | TC-CNT02-005-S04 (security) | - | ST-CNT02-005-BE-01 |

| Contract | Contract check | Card |
|---|---|---|
| API-CNT-32 | TC-CNT02-005-C32 | ST-CNT02-005-BE-08 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AuditWriter | ST-PLT01-012-BE-01 | ST-CNT02-005-BE-01 |
| BaseModel | ST-PLT01-001-BE-10 | ST-CNT02-005-BE-04 |
| IdempotencyInterceptor | ST-PLT01-005-BE-03 | ST-CNT02-005-BE-08 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-CNT02-005-BE-08 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-CNT02-005-BE-09 |
| TenantContext | ST-PLT01-001-BE-09 | ST-CNT02-005-BE-05, ST-CNT02-005-BE-07 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-CNT02-005-BE-10 |
| TransactionHelper | ST-PLT01-006-BE-01 | ST-CNT02-005-BE-01 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| QuestionRepository | ST-CNT02-001-BE-04 | ST-CNT02-005-BE-01 |
| QuestionVersionRepository | ST-CNT02-001-BE-05 | ST-CNT02-005-BE-01 |
| QuestionOptionRepository | ST-CNT02-001-BE-06 | ST-CNT02-005-BE-01 |
| QuestionImportRepository | ST-CNT02-004-BE-08 | ST-CNT02-005-BE-01 |

## 4. Work order (test first)

Start with card ST-CNT02-005-BE-08: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CNT02-005-BE-08 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CNT02-005-BE-10 | supporting unit test | CreateMissingQuestionMigration: up, down |
| 2 | ST-CNT02-005-BE-04 | supporting unit test | MissingQuestionModel: tableName |
| 3 | ST-CNT02-005-BE-02 | supporting unit test | RepeatChoicePolicy: apply |
| 4 | ST-CNT02-005-BE-05 | supporting unit test | MissingQuestionRepository: insertAll, listFor |
| 5 | ST-CNT02-005-BE-01 | TC-CNT02-005-J01, TC-CNT02-005-J02, TC-CNT02-005-J03, TC-CNT02-005-J04, TC-CNT02-005-J05, TC-CNT02-005-J06, TC-CNT02-005-J07, TC-CNT02-005-J08, TC-CNT02-005-S03, TC-CNT02-005-S04 | QuestionImportLoader: load, writeAll, finish |
| 6 | ST-CNT02-005-BE-03 | supporting unit test | MissingQuestionWriter: write |
| 7 | ST-CNT02-005-BE-06 | supporting unit test | QuestionTemplatePartLoader: part, load |
| 8 | ST-CNT02-005-BE-07 | supporting unit test | QuestionImportLoadHandler: handle |
| 9 | ST-CNT02-005-BE-09 | supporting unit test | LoadImportDto: (repeatChoice) |
| 10 | ST-CNT02-005-BE-08 | TC-CNT02-005-P01, TC-CNT02-005-P02, TC-CNT02-005-P03, TC-CNT02-005-P04, TC-CNT02-005-P05, TC-CNT02-005-P06, TC-CNT02-005-P07, TC-CNT02-005-P08, TC-CNT02-005-S02, TC-CNT02-005-C32 | QuestionImportLoadController: load |
| 11 | ST-CNT02-005-BE-11 | supporting unit test | QuestionCrossCheckScenarios: register |

## 5. The sub-tasks

### ST-CNT02-005-BE-01 QuestionImportLoader

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/content/src/services/question-import-loader.service.ts` (new). Test file: `backend/libs/content/src/services/question-import-loader.service.spec.ts`. |
| Classes and methods | QuestionImportLoader: load, writeAll, finish |
| What to do | **Call TransactionHelper.run** (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01) for control A04; do not rebuild it.<br>**Call AuditWriter.record** (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01) for control A09; do not rebuild it.<br>`load`:<br>1. QuestionImportRepository.findForTenant (other tenant: not found).<br>2. State must be Checked with no error, else refuse (409).<br>3. Set Loading and send question-import.load through QueuePort; the handler calls writeAll.<br>`writeAll`:<br>1. In one TransactionHelper.run: for each row QuestionRepository.insert as Draft with the number kept (source imported), a version and its options; MissingQuestionWriter.write the numbers that the file leaves free; RepeatChoicePolicy.apply handles a number sent twice (keep the first, skip, or replace as the owner chose).<br>2. Any failed write undoes every earlier write and the import is set Failed.<br>`finish`: Write the audit entry with who, when, file name, counts and result (loaded or refused) with AuditWriter.record, and set the final state with JobStatusService. |
| Depends on | QuestionImportRepository.findForTenant (ST-CNT02-004-BE-08); QueuePort.send (owner epic or framework; use the stand-in port until it exists); JobStatusService.start (owner epic or framework; use the stand-in port until it exists); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); QuestionRepository.insert (ST-CNT02-001-BE-04); QuestionVersionRepository.insert (ST-CNT02-001-BE-05); QuestionOptionRepository.insertAll (ST-CNT02-001-BE-06); MissingQuestionWriter.write (ST-CNT02-005-BE-03); RepeatChoicePolicy.apply (ST-CNT02-005-BE-02); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01) |
| Test first | Cases TC-CNT02-005-J01, TC-CNT02-005-J02, TC-CNT02-005-J03, TC-CNT02-005-J04, TC-CNT02-005-J05, TC-CNT02-005-J06, TC-CNT02-005-J07, TC-CNT02-005-J08, TC-CNT02-005-S03, TC-CNT02-005-S04. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/libs/content/src/services/question-import-loader.service.ts` |
| OWASP | A04, A09 · AC-SEC-CNT02-40-08; AC-SEC-CNT02-40-09 · When one write of a load fails, every earlier write of that load is undone; An import started, loaded or refused writes an audit entry with who, when, file name, counts and result |
| Rollback test | Make the second write fail and show that the first is undone (one transaction); a supporting test that carries US-CNT02-005. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT02-005-J01, TC-CNT02-005-J02, TC-CNT02-005-J03, TC-CNT02-005-J04, TC-CNT02-005-J05, TC-CNT02-005-J06, TC-CNT02-005-J07, TC-CNT02-005-J08, TC-CNT02-005-S03, TC-CNT02-005-S04). The security test TC-CNT02-005-S03 of AC-SEC-CNT02-40-08 passes, and `@owasp A04 AC-SEC-CNT02-40-08` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CNT02-005-S04 of AC-SEC-CNT02-40-09 passes, and `@owasp A09 AC-SEC-CNT02-40-09` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-005-BE-02 RepeatChoicePolicy

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/policies/repeat-choice.policy.ts` (new). Test file: `backend/libs/content/src/policies/repeat-choice.policy.spec.ts`. |
| Classes and methods | RepeatChoicePolicy: apply |
| What to do | `apply`:<br>1. Take the repeat choice stored on the import: keep the first, skip the repeat, or replace with the later row.<br>2. Return the rows to write and the numbers skipped, so that the report counts are the same as the load counts. |
| Depends on | none (can start at once) |
| Test first | Unit test: each rule at its limit, one below and one above. No case id of its own: it carries US-CNT02-005. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/libs/content/src/policies/repeat-choice.policy.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-005-BE-03 MissingQuestionWriter

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/services/missing-question.writer.ts` (new). Test file: `backend/libs/content/src/services/missing-question.writer.spec.ts`. |
| Classes and methods | MissingQuestionWriter: write |
| What to do | `write`: For every number between the first and the last of the file that has no row, MissingQuestionRepository.insert (number, import id) inside the load transaction, so that numbers stay as sent (AC-SEC-CNT02-40-08). |
| Depends on | MissingQuestionRepository.insert (ST-CNT02-005-BE-05) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CNT02-005. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/libs/content/src/services/missing-question.writer.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-005-BE-04 MissingQuestionModel

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/models/missing-question.model.ts` (new). Test file: `backend/libs/content/src/models/missing-question.model.spec.ts`. |
| Classes and methods | MissingQuestionModel: tableName |
| What to do | `tableName`: Describe the record of this class; extend BaseModel so that every read goes through forTenant. |
| Depends on | BaseModel (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-CNT02-005. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/libs/content/src/models/missing-question.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-005-BE-05 MissingQuestionRepository

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/content/src/repositories/missing-question/{contract,database,index}.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/content/src/repositories/missing-question/{contract,database,index}.spec.ts`. |
| Classes and methods | MissingQuestionRepository: insertAll, listFor |
| What to do | `insertAll`:<br>1. Insert the row(s) for table missing_question; tenant_id comes from TenantContext, never from the caller; return the stored row.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, number, import_id<br>`listFor`:<br>1. Query table missing_question through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, number, import_id |
| Depends on | TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-CNT02-005. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/libs/content/src/repositories/missing-question/{contract,database,index}.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-005-BE-06 QuestionTemplatePartLoader

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/services/question-template-part-loader.service.ts` (new). Test file: `backend/libs/content/src/services/question-template-part-loader.service.spec.ts`. |
| Classes and methods | QuestionTemplatePartLoader: part, load |
| What to do | `part`: Return the part name questions, used by ContentImportLoader.order to load questions after stages and lessons.<br>`load`: Implements TemplatePartLoader of CNT-01: reads the question rows of the starting content and calls QuestionImportLoader.writeAll inside the caller's transaction. |
| Depends on | QuestionImportLoader.writeAll (ST-CNT02-005-BE-01) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CNT02-005. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/libs/content/src/services/question-template-part-loader.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-005-BE-07 QuestionImportLoadHandler

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/background-worker/src/processors/question-import-load.handler.ts` (new). Test file: `backend/apps/background-worker/src/processors/question-import-load.handler.spec.ts`. |
| Classes and methods | QuestionImportLoadHandler: handle |
| What to do | `handle`:<br>1. Registered with JobConsumer by message type question-import.load; MessageDedupe.claim drops a repeat message.<br>2. Run QuestionImportLoader.writeAll inside TenantContext.run(tenant of the message); on success QuestionImportLoader.finish with the counts.<br>3. On any failure the transaction is undone, the import is set Failed with the reason and finish writes the refused result (AC-SEC-CNT02-40-09). |
| Depends on | QuestionImportLoader.writeAll (ST-CNT02-005-BE-01); TenantContext.run (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CNT02-005. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/apps/background-worker/src/processors/question-import-load.handler.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-005-BE-08 QuestionImportLoadController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/admin-api/src/controllers/content/question-import-load.controller.ts` (new). Test file: `backend/apps/admin-api/src/controllers/content/question-import-load.controller.spec.ts`. |
| Classes and methods | QuestionImportLoadController: load |
| What to do | **Call IdempotencyInterceptor.intercept** (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03) for control A04; do not rebuild it.<br>`load`:<br>1. Role check (role check).<br>2. IdempotencyInterceptor (a load sent twice has no second effect).<br>3. QuestionImportLoader.load starts the job and answers 202.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); QuestionImportLoader.load (ST-CNT02-005-BE-01); LoadImportDto (ST-CNT02-005-BE-09) |
| Test first | Cases TC-CNT02-005-C32, TC-CNT02-005-P01, TC-CNT02-005-P02, TC-CNT02-005-P03, TC-CNT02-005-P04, TC-CNT02-005-P05, TC-CNT02-005-P06, TC-CNT02-005-P07, TC-CNT02-005-P08, TC-CNT02-005-S02. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/apps/admin-api/src/controllers/content/question-import-load.controller.ts` |
| OWASP | A01, A04 · AC-SEC-CNT02-40-01; AC-SEC-CNT02-40-07 · A check or load sent twice has no second effect; Also proved here, built in another card: AC-SEC-CNT02-40-01 Start, read, load and template are refused for a caller without the content role; refusal logged (built in ST-CNT02-004-BE-10, Reuse RouteGuard.canActivate with RequirePermission.forRoute (LLD-EPIC-PLT-01)) |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT02-005-C32, TC-CNT02-005-P01, TC-CNT02-005-P02, TC-CNT02-005-P03, TC-CNT02-005-P04, TC-CNT02-005-P05, TC-CNT02-005-P06, TC-CNT02-005-P07, TC-CNT02-005-P08, TC-CNT02-005-S02). The security test TC-CNT02-005-S02 of AC-SEC-CNT02-40-07 passes, and `@owasp A04 AC-SEC-CNT02-40-07` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-005-BE-09 LoadImportDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/dtos/content/load-import.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/content/load-import.dto.spec.ts`. |
| Classes and methods | LoadImportDto: (repeatChoice) |
| What to do | 1. LLD says: (repeatChoice)<br>2. The fields of API-CNT-32 (name, type, required, rule):<br>3. field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for each action; a repeat returns the first result with no second effect<br>4. field importId (path) : string : required yes : A checked import of the tenant<br>5. field repeats : skip / loadBoth : required no : Default skip (open point P-4)<br>6. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-CNT02-005. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/apps/admin-api/src/dtos/content/load-import.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-005-BE-10 CreateMissingQuestionMigration

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/migrations/YYYYMMDDHHmm_create_missing_question.ts` (new). |
| Classes and methods | CreateMissingQuestionMigration: up, down |
| What to do | `up`: Create table missing_question_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>`down`: Drop missing_question_model in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-CNT02-005. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_missing_question.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-005-BE-11 QuestionCrossCheckScenarios

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/tests/api/question-cross-check.spec.ts` (new). Test file: `backend/tests/api/question-cross-check.spec.spec.ts`. |
| Classes and methods | QuestionCrossCheckScenarios: register |
| What to do | `register`: Registers the question and import operations (API-CNT-12 to 17, 30 to 33) with ContentCrossCheck.forEachOwnerOperation: suspended tenant refused by TenantOpenGuard, another tenant's id gives nothing, a second save writes a version. |
| Depends on | TenantOpenGuard.canActivate (owner epic or framework; use the stand-in port until it exists) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-CNT02-005. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/tests/api/question-cross-check.spec.ts` |
| OWASP | A01 · AC-SEC-CNT02-X-01 · A suspended or offboarded tenant's staff are refused on every question and import operation |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CNT02-005-BE-01 | AC-US-CNT02-005-01, AC-US-CNT02-005-02, AC-US-CNT02-005-03, AC-US-CNT02-005-04, AC-US-CNT02-005-05, AC-US-CNT02-005-06, AC-US-CNT02-005-07, AC-US-CNT02-005-08, AC-US-CNT02-005-11, AC-US-CNT02-005-12 | TC-CNT02-005-J01, TC-CNT02-005-J02, TC-CNT02-005-J03, TC-CNT02-005-J04, TC-CNT02-005-J05, TC-CNT02-005-J06, TC-CNT02-005-J07, TC-CNT02-005-J08, TC-CNT02-005-S03, TC-CNT02-005-S04 | `backend/libs/content/src/services/question-import-loader.service.ts` | section 6, slice 5 |
| ST-CNT02-005-BE-02 | - | - | `backend/libs/content/src/policies/repeat-choice.policy.ts` | section 6, slice 5 |
| ST-CNT02-005-BE-03 | - | - | `backend/libs/content/src/services/missing-question.writer.ts` | section 6, slice 5 |
| ST-CNT02-005-BE-04 | - | - | `backend/libs/content/src/models/missing-question.model.ts` | section 6, slice 5 |
| ST-CNT02-005-BE-05 | - | - | `backend/libs/content/src/repositories/missing-question/{contract,database,index}.ts` | section 6, slice 5 |
| ST-CNT02-005-BE-06 | - | - | `backend/libs/content/src/services/question-template-part-loader.service.ts` | section 6, slice 5 |
| ST-CNT02-005-BE-07 | - | - | `backend/apps/background-worker/src/processors/question-import-load.handler.ts` | section 6, slice 5 |
| ST-CNT02-005-BE-08 | AC-US-CNT02-005-01, AC-US-CNT02-005-02, AC-US-CNT02-005-03, AC-US-CNT02-005-04, AC-US-CNT02-005-05, AC-US-CNT02-005-06, AC-US-CNT02-005-07, AC-US-CNT02-005-08, AC-US-CNT02-005-10 | TC-CNT02-005-P01, TC-CNT02-005-P02, TC-CNT02-005-P03, TC-CNT02-005-P04, TC-CNT02-005-P05, TC-CNT02-005-P06, TC-CNT02-005-P07, TC-CNT02-005-P08, TC-CNT02-005-S02, TC-CNT02-005-C32 | `backend/apps/admin-api/src/controllers/content/question-import-load.controller.ts` | section 6, slice 5 |
| ST-CNT02-005-BE-09 | - | - | `backend/apps/admin-api/src/dtos/content/load-import.dto.ts` | section 6, slice 5 |
| ST-CNT02-005-BE-10 | - | - | `backend/migrations/YYYYMMDDHHmm_create_missing_question.ts` | section 6, slice 5 |
| ST-CNT02-005-BE-11 | - | - | `backend/tests/api/question-cross-check.spec.ts` | section 6, slice 5 |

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
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CNT-02-quiz-bank-import-v0.1.md, the story and the pseudo-code. |
