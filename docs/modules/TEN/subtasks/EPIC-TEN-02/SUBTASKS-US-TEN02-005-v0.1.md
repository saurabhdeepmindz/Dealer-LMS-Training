# Sub-tasks · US-TEN02-005 Platform loads many dealers from one file (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-TEN02-005** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-TEN02-005 Platform loads many dealers from one file (phase 1) |
| Epic | EPIC-TEN-02 (Dealers, QR codes and access channels) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-TEN-02-dealers-qr-channels-v0.1.md, slice 5; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 11 |
| Acceptance criteria | 3 (2 security) |
| Contracts | API-NET-07 |
| Items decided later (TBD) | TBD-TEN02-04 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-TEN02-005-01 | AC-TEN02-35-24 | Given a spreadsheet of dealers, when it is sent (API-NET-07), then the job is accepted at once, each row is checked with the rules of API-NET-02, and the report lists accepted rows and refused rows with the reason for each. | TC-TEN02-005-J01 | TC-TEN02-005-P01 | ST-TEN02-005-BE-07, ST-TEN02-005-BE-10 |
| AC-US-TEN02-005-02 | AC-SEC-TEN02-35-09 | Given a bulk sheet with a wrong type, too large, damaged or a formula or macro in a cell, when it is sent, then it is refused or the row is treated as plain text, and only plain data with a schema is read. | TC-TEN02-005-S01 (security) | - | ST-TEN02-005-BE-07 |
| AC-US-TEN02-005-03 | AC-SEC-TEN02-35-10 | Given a bulk load in which one step fails, when the job ends, then no half-loaded batch remains and the standard error is given. | TC-TEN02-005-S02 (security) | - | ST-TEN02-005-BE-09 |

| Contract | Contract check | Card |
|---|---|---|
| API-NET-07 | TC-TEN02-005-C07 | ST-TEN02-005-BE-10 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| ActionFailedException | ST-PLT01-006-BE-07 | ST-TEN02-005-BE-09 |
| AuditWriter | ST-PLT01-012-BE-01 | ST-TEN02-005-BE-09 |
| BaseModel | ST-PLT01-001-BE-10 | ST-TEN02-005-BE-02, ST-TEN02-005-BE-03 |
| FileChecker | ST-PLT01-004-BE-01 | ST-TEN02-005-BE-07 |
| FileStore | ST-PLT01-004-BE-04 | ST-TEN02-005-BE-07, ST-TEN02-005-BE-09 |
| IdempotencyInterceptor | ST-PLT01-005-BE-03 | ST-TEN02-005-BE-10 |
| MaskedLogger | ST-PLT01-011-BE-03 | ST-TEN02-005-BE-09 |
| OutboxWriter | ST-PLT01-006-BE-02 | ST-TEN02-005-BE-07 |
| PlainDataReader | ST-PLT01-002-BE-04 | ST-TEN02-005-BE-05 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-TEN02-005-BE-10 |
| TenantContext | ST-PLT01-001-BE-09 | ST-TEN02-005-BE-03 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-TEN02-005-BE-01 |
| TransactionHelper | ST-PLT01-006-BE-01 | ST-TEN02-005-BE-07, ST-TEN02-005-BE-09 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| DealerRepository | ST-TEN02-001-BE-04 | ST-TEN02-005-BE-09 |
| DealerGroupPolicy | ST-TEN02-001-BE-08 | ST-TEN02-005-BE-06 |
| DealerCodePolicy | ST-TEN02-002-BE-01 | ST-TEN02-005-BE-06, ST-TEN02-005-BE-09 |

## 4. Work order (test first)

Start with card ST-TEN02-005-BE-10: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-TEN02-005-BE-10 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-TEN02-005-BE-01 | supporting unit test | CreateDealerImportMigration: up, down |
| 2 | ST-TEN02-005-BE-02 | supporting unit test | DealerImportModel: (table model) |
| 3 | ST-TEN02-005-BE-06 | supporting unit test | DealerImportRowPolicy: check |
| 4 | ST-TEN02-005-BE-03 | supporting unit test | DealerImportRepository: insert, find, finish |
| 5 | ST-TEN02-005-BE-04 | supporting unit test | DealerImportMessage: (message shape) |
| 6 | ST-TEN02-005-BE-05 | supporting unit test | DealerImportRowReader: read |
| 7 | ST-TEN02-005-BE-07 | TC-TEN02-005-J01, TC-TEN02-005-S01 | DealerImportService: start |
| 8 | ST-TEN02-005-BE-08 | supporting unit test | DealerImportReportService: read |
| 9 | ST-TEN02-005-BE-09 | TC-TEN02-005-S02 | DealerImportProcessor: run |
| 10 | ST-TEN02-005-IN-01 | supporting unit test | DealerImportTemplate: download |
| 11 | ST-TEN02-005-BE-10 | TC-TEN02-005-P01, TC-TEN02-005-C07 | DealerImportController: start |

## 5. The sub-tasks

### ST-TEN02-005-BE-01 CreateDealerImportMigration

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/migrations/YYYYMMDDHHmm_create_dealer_import.ts` (new). |
| Classes and methods | CreateDealerImportMigration: up, down |
| What to do | `up`: Create table dealer_import_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>`down`: Drop dealer_import_model in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-TEN02-005. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_dealer_import.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-005-BE-02 DealerImportModel

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/dealers/src/models/dealer-import.model.ts` (new). Test file: `backend/libs/dealers/src/models/dealer-import.model.spec.ts`. |
| Classes and methods | DealerImportModel: (table model) |
| What to do | 1. LLD says: (table model)<br>2. Describe the record of this class; extend BaseModel so that every read goes through forTenant. |
| Depends on | BaseModel (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-TEN02-005. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/libs/dealers/src/models/dealer-import.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-005-BE-03 DealerImportRepository

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/dealers/src/repositories/dealer-import/` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/dealers/src/repositories/dealer-import/.spec.ts`. |
| Classes and methods | DealerImportRepository: insert, find, finish |
| What to do | `insert`:<br>1. Insert the row(s) for table dealer_import; tenant_id comes from TenantContext, never from the caller; return the stored row.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, file reference, state (queued, running, done, failed), accepted count, refused rows (row number, reason), started and ended times<br>`find`:<br>1. Read table dealer_import by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, file reference, state (queued, running, done, failed), accepted count, refused rows (row number, reason), started and ended times<br>`finish`:<br>1. Query table dealer_import through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, file reference, state (queued, running, done, failed), accepted count, refused rows (row number, reason), started and ended times |
| Depends on | TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-TEN02-005. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/libs/dealers/src/repositories/dealer-import/` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-005-BE-04 DealerImportMessage

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/queues/src/interfaces/dealer-import.message.ts` (new). Test file: `backend/libs/queues/src/interfaces/dealer-import.message.spec.ts`. |
| Classes and methods | DealerImportMessage: (message shape) |
| What to do | 1. LLD says: (message shape)<br>2. Per the LLD slice 5: (message shape) |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-TEN02-005. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/libs/queues/src/interfaces/dealer-import.message.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-005-BE-05 DealerImportRowReader

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/dealers/src/services/dealer-import-row-reader.service.ts` (new). Test file: `backend/libs/dealers/src/services/dealer-import-row-reader.service.spec.ts`. |
| Classes and methods | DealerImportRowReader: read |
| What to do | `read`: Read the sheet as plain data with a schema (PlainDataReader.parse); a cell that starts with = + - or @ is stored as text and the row is marked so that no formula can run later; no code or object type is read |
| Depends on | PlainDataReader.parse (LLD-EPIC-PLT-01, ST-PLT01-002-BE-04) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-TEN02-005. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/libs/dealers/src/services/dealer-import-row-reader.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-005-BE-06 DealerImportRowPolicy

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/dealers/src/policies/dealer-import-row.policy.ts` (new). Test file: `backend/libs/dealers/src/policies/dealer-import-row.policy.spec.ts`. |
| Classes and methods | DealerImportRowPolicy: check |
| What to do | `check`:<br>1. Apply the add rules of DealerCodePolicy (format, unique in the tenant and unique in the sheet) and DealerGroupPolicy to the row.<br>2. A row that fails is refused with its row number and a reason; the reasons go to the report, not to the log.<br>3. A row marked by DealerImportRowReader as starting with = + - or @ is refused (AC-SEC-TEN02-35-09). |
| Depends on | DealerCodePolicy (ST-TEN02-002-BE-01); DealerGroupPolicy (ST-TEN02-001-BE-08); DealerImportRowReader (ST-TEN02-005-BE-05) |
| Test first | Unit test: each rule at its limit, one below and one above. No case id of its own: it carries US-TEN02-005. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/libs/dealers/src/policies/dealer-import-row.policy.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-005-BE-07 DealerImportService

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/dealers/src/services/dealer-import.service.ts` (new). Test file: `backend/libs/dealers/src/services/dealer-import.service.spec.ts`. |
| Classes and methods | DealerImportService: start |
| What to do | **Call FileChecker.check** (LLD-EPIC-PLT-01, ST-PLT01-004-BE-01) for control A03; do not rebuild it.<br>`start`: Check the file by content, size, name and macro (FileChecker.check; wrong type, too large or damaged is refused); store it (FileStore.put); in one transaction insert the job row and queue the message (OutboxWriter.add); return the job |
| Depends on | FileChecker.check (LLD-EPIC-PLT-01, ST-PLT01-004-BE-01); FileStore.put (LLD-EPIC-PLT-01, ST-PLT01-004-BE-04); DealerImportRepository.insert (ST-TEN02-005-BE-03); OutboxWriter.add (LLD-EPIC-PLT-01, ST-PLT01-006-BE-02); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01) |
| Test first | Cases TC-TEN02-005-J01, TC-TEN02-005-S01. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/libs/dealers/src/services/dealer-import.service.ts` |
| OWASP | A03 · AC-SEC-TEN02-35-09 · A bulk sheet of wrong type, too large, damaged, or with a formula or macro in a cell is refused or the cell is treated as text |
| Rollback test | Make the second write fail and show that the first is undone (one transaction); a supporting test that carries US-TEN02-005. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN02-005-J01, TC-TEN02-005-S01). The security test TC-TEN02-005-S01 of AC-SEC-TEN02-35-09 passes, and `@owasp A03 AC-SEC-TEN02-35-09` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-005-BE-08 DealerImportReportService

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/dealers/src/services/dealer-import-report.service.ts` (new). Test file: `backend/libs/dealers/src/services/dealer-import-report.service.spec.ts`. |
| Classes and methods | DealerImportReportService: read |
| What to do | `read`:<br>1. Behind the service only; no route exists yet (point P-9). Read DealerImportRepository.find inside the tenant and return accepted and refused counts and the refused rows.<br>2. A job of another tenant answers not found. |
| Depends on | DealerImportRepository.find (ST-TEN02-005-BE-03) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-TEN02-005. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/libs/dealers/src/services/dealer-import-report.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-005-BE-09 DealerImportProcessor

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/background-worker/src/processors/dealer-import.processor.ts` (new). Test file: `backend/apps/background-worker/src/processors/dealer-import.processor.spec.ts`. |
| Classes and methods | DealerImportProcessor: run |
| What to do | **Call TransactionHelper.run** (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01) for control A04; do not rebuild it.<br>`run`: Read the file (FileStore.get); for each row apply the add rules (DealerImportRowPolicy.check, which uses DealerCodePolicy); collect accepted and refused rows; in one transaction write all accepted dealers and one audit entry; on any failure undo the whole batch and mark the job failed (TransactionHelper.run, ActionFailedException); log counts only |
| Depends on | FileStore.get (LLD-EPIC-PLT-01, ST-PLT01-004-BE-04); DealerImportRowReader.read (ST-TEN02-005-BE-05); DealerImportRowPolicy.check (ST-TEN02-005-BE-06); DealerRepository.insert (ST-TEN02-001-BE-04); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); MaskedLogger.log (LLD-EPIC-PLT-01, ST-PLT01-011-BE-03); DealerCodePolicy (ST-TEN02-002-BE-01); ActionFailedException (LLD-EPIC-PLT-01, ST-PLT01-006-BE-07) |
| Test first | Cases TC-TEN02-005-S02. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/apps/background-worker/src/processors/dealer-import.processor.ts` |
| OWASP | A04 · AC-SEC-TEN02-35-10 · A bulk load in which one step fails leaves no half-loaded batch and returns the standard error |
| Rollback test | Make the second write fail and show that the first is undone (one transaction); a supporting test that carries US-TEN02-005. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN02-005-S02). The security test TC-TEN02-005-S02 of AC-SEC-TEN02-35-10 passes, and `@owasp A04 AC-SEC-TEN02-35-10` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-005-BE-10 DealerImportController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/admin-api/src/controllers/dealers/dealer-import.controller.ts` (new). Test file: `backend/apps/admin-api/src/controllers/dealers/dealer-import.controller.spec.ts`. |
| Classes and methods | DealerImportController: start |
| What to do | `start`: Role check; repeat key gives the first answer; accept one multipart file; call the service; answer 202 with job id and status path<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); DealerImportService.start (ST-TEN02-005-BE-07) |
| Test first | Cases TC-TEN02-005-C07, TC-TEN02-005-P01. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/apps/admin-api/src/controllers/dealers/dealer-import.controller.ts` |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN02-005-C07, TC-TEN02-005-P01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-005-IN-01 DealerImportTemplate

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/resources/dealer-import-template.csv` (new). Test file: `backend/resources/dealer-import-template.spec.ts`. |
| Classes and methods | DealerImportTemplate: download |
| What to do | `download`:<br>1. The file holds the header row of the add panel fields: name, city, code, group (suggested).<br>2. No route serves it yet (point P-9); the file is ready for the route when the contract adds it. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-TEN02-005. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/resources/dealer-import-template.csv` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-TEN02-005-BE-01 | - | - | `backend/migrations/YYYYMMDDHHmm_create_dealer_import.ts` | section 6, slice 5 |
| ST-TEN02-005-BE-02 | - | - | `backend/libs/dealers/src/models/dealer-import.model.ts` | section 6, slice 5 |
| ST-TEN02-005-BE-03 | - | - | `backend/libs/dealers/src/repositories/dealer-import/` | section 6, slice 5 |
| ST-TEN02-005-BE-04 | - | - | `backend/libs/queues/src/interfaces/dealer-import.message.ts` | section 6, slice 5 |
| ST-TEN02-005-BE-05 | - | - | `backend/libs/dealers/src/services/dealer-import-row-reader.service.ts` | section 6, slice 5 |
| ST-TEN02-005-BE-06 | - | - | `backend/libs/dealers/src/policies/dealer-import-row.policy.ts` | section 6, slice 5 |
| ST-TEN02-005-BE-07 | AC-US-TEN02-005-01, AC-US-TEN02-005-02 | TC-TEN02-005-J01, TC-TEN02-005-S01 | `backend/libs/dealers/src/services/dealer-import.service.ts` | section 6, slice 5 |
| ST-TEN02-005-BE-08 | - | - | `backend/libs/dealers/src/services/dealer-import-report.service.ts` | section 6, slice 5 |
| ST-TEN02-005-BE-09 | AC-US-TEN02-005-03 | TC-TEN02-005-S02 | `backend/apps/background-worker/src/processors/dealer-import.processor.ts` | section 6, slice 5 |
| ST-TEN02-005-BE-10 | AC-US-TEN02-005-01 | TC-TEN02-005-P01, TC-TEN02-005-C07 | `backend/apps/admin-api/src/controllers/dealers/dealer-import.controller.ts` | section 6, slice 5 |
| ST-TEN02-005-IN-01 | - | - | `backend/resources/dealer-import-template.csv` | section 6, slice 5 |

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
| TBD-TEN02-04 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-TEN-02-dealers-qr-channels-v0.1.md, the story and the pseudo-code. |
