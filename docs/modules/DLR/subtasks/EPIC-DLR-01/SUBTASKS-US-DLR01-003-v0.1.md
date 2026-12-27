# Sub-tasks · US-DLR01-003 Dealer Administrator exports the coupon list

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-DLR01-003** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-DLR01-003 Dealer Administrator exports the coupon list |
| Epic | EPIC-DLR-01 (Dealer dashboard and performance (dealer console)) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md, slice 3; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 15 |
| Acceptance criteria | 4 (2 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-DLR01-03 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-DLR01-003-01 | AC-DLR01-X-18 | Given a Dealer Administrator, when they ask for an export of the coupon list, then a file with the same rows and totals as the list for the chosen filter is created for download and holds only their dealer's rows. | TC-DLR01-003-J01 | TC-DLR01-003-P01 | ST-DLR01-003-BE-01, ST-DLR01-003-BE-04 |
| AC-US-DLR01-003-02 | AC-DLR01-X-19 | Given an export that is not ready, expired, or asked for by another dealer's user, when the download is requested, then it is refused and no file address is given. | TC-DLR01-003-J02 | TC-DLR01-003-P02 | ST-DLR01-003-BE-01, ST-DLR01-003-BE-04 |
| AC-US-DLR01-003-03 | AC-SEC-DLR01-X-07 | Given a coupon export, when the file is created, then cells starting with =, +, - or @ are written as text, and the file address works only for the requesting dealer's user, expires after a short time, and is not valid for another file. | TC-DLR01-003-S01 (security) | - | ST-DLR01-003-BE-06 |
| AC-US-DLR01-003-04 | AC-SEC-DLR01-X-09 | Given many exports in a short time, when they are sent, then they are refused or limited with a clear message. | TC-DLR01-003-S02 (security) | - | ST-DLR01-003-BE-01 |

| Contract | Contract check | Card |
|---|---|---|
| TBD-DLR01-03 | TC-DLR01-003-C03 | ST-DLR01-003-BE-01 |
| TBD-DLR01-04 | TC-DLR01-003-C04 | ST-DLR01-003-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| BaseModel | ST-PLT01-001-BE-10 | ST-DLR01-003-BE-10 |
| DownloadPermissionGuard | ST-PLT01-004-BE-08 | ST-DLR01-003-BE-04 |
| FileStore | ST-PLT01-004-BE-04 | ST-DLR01-003-BE-04, ST-DLR01-003-BE-13 |
| RequirePermission | ST-PLT01-001-BE-06 | ST-DLR01-003-BE-01 |
| TenantContext | ST-PLT01-001-BE-09 | ST-DLR01-003-BE-10 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-DLR01-003-BE-14 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| CouponReportQueryDto | ST-DLR01-002-BE-02 | ST-DLR01-003-BE-02 |
| DealerCouponReport | ST-DLR01-002-BE-04 | ST-DLR01-003-BE-13 |
| DealerScope | ST-DLR01-009-BE-01 | ST-DLR01-003-BE-04 |
| DealerConsoleAudit | ST-DLR01-010-BE-01 | ST-DLR01-003-BE-04 |
| DealerConsoleLimiter | ST-DLR01-010-BE-03 | ST-DLR01-003-BE-04 |

## 4. Work order (test first)

Start with card ST-DLR01-003-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-DLR01-003-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-DLR01-003-BE-08 | supporting unit test | DealerExportSettings: maxRows, addressLifeSeconds, format |
| 2 | ST-DLR01-003-BE-14 | supporting unit test | CreateExportJobMigration: up, down |
| 3 | ST-DLR01-003-BE-09 | supporting unit test | ExportJobModel: (table export_job, extends BaseModel) |
| 4 | ST-DLR01-003-BE-11 | supporting unit test | ExportTooLargeException: toBody |
| 5 | ST-DLR01-003-BE-12 | supporting unit test | ExportNotFoundException: toBody |
| 6 | ST-DLR01-003-BE-07 | supporting unit test | ExportLimitsPolicy: assertWithinRows |
| 7 | ST-DLR01-003-BE-10 | supporting unit test | ExportJobRepository: insert, findForRequester, markReady, markFailed |
| 8 | ST-DLR01-003-BE-04 | TC-DLR01-003-J01, TC-DLR01-003-J02 | DealerExportService: start, status |
| 9 | ST-DLR01-003-BE-05 | supporting unit test | DealerCouponCsvWriter: write |
| 10 | ST-DLR01-003-BE-06 | TC-DLR01-003-S01 | CsvCellEncoder: safe |
| 11 | ST-DLR01-003-BE-13 | supporting unit test | DealerExportProcessor: handle |
| 12 | ST-DLR01-003-BE-02 | supporting unit test | StartExportDto: rules |
| 13 | ST-DLR01-003-BE-03 | supporting unit test | DealerExportTransformer: toBody |
| 14 | ST-DLR01-003-BE-01 | TC-DLR01-003-P01, TC-DLR01-003-P02, TC-DLR01-003-S02, TC-DLR01-003-C03, TC-DLR01-003-C04 | DealerCouponExportController: start, status |
| 15 | ST-DLR01-003-BE-15 | supporting unit test | DealerExportSpec: assertFormulaCellsAsText, assertAddressOnlyForRequester, assertAddressExpires, assertTooLarge |

## 5. The sub-tasks

### ST-DLR01-003-BE-01 DealerCouponExportController

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `apps/admin-api/src/controllers/dealer-console/dealer-coupon-export.controller.ts` (new). Test file: `apps/admin-api/src/controllers/dealer-console/dealer-coupon-export.controller.spec.ts`. |
| Classes and methods | DealerCouponExportController: start, status |
| What to do | `start`:<br>1. Route needs dealer.console.export (RequirePermission); only a Dealer Administrator passes.<br>2. Validate the body with StartExportDto and take the Idempotency-Key; a repeat returns the first export id.<br>3. Call DealerExportService.start; answer 202 with the export id through DealerExportTransformer.<br>`status`:<br>1. Take the export id from the path (UUID) and call DealerExportService.status with the dealer and requester of the session.<br>2. An export of another dealer or another user, not ready or expired answers 404 with no address (ExportNotFoundException).<br>3. Return the state and, when ready, the short-lived address through the transformer.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RequirePermission (LLD-EPIC-PLT-01, ST-PLT01-001-BE-06); StartExportDto (ST-DLR01-003-BE-02); DealerExportService.start (ST-DLR01-003-BE-04); DealerExportTransformer (ST-DLR01-003-BE-03); ExportNotFoundException (ST-DLR01-003-BE-12) |
| Test first | Cases TC-DLR01-003-C03, TC-DLR01-003-C04, TC-DLR01-003-P01, TC-DLR01-003-P02, TC-DLR01-003-S02. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/apps/admin-api/src/controllers/dealer-console/dealer-coupon-export.controller.ts` |
| OWASP | A04 · AC-SEC-DLR01-X-09 · It is refused or limited with a clear message |
| Identifiers in the path | Not applicable: the route has no identifier in its path (its values travel in the query or the body and are checked by the DTO). The route stays on the route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-DLR01-003-C03, TC-DLR01-003-C04, TC-DLR01-003-P01, TC-DLR01-003-P02, TC-DLR01-003-S02). The security test TC-DLR01-003-S02 of AC-SEC-DLR01-X-09 passes, and `@owasp A04 AC-SEC-DLR01-X-09` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-003-BE-02 StartExportDto

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `apps/admin-api/src/dtos/dealer-console/start-export.dto.ts` (new). Test file: `apps/admin-api/src/dtos/dealer-console/start-export.dto.spec.ts`. |
| Classes and methods | StartExportDto: rules |
| What to do | `rules`:<br>1. Same fields and rules as CouponReportQueryDto for state, from and to; no page fields (the export takes every row of the filter).<br>2. Unknown fields and any dealer id are refused. |
| Depends on | CouponReportQueryDto (ST-DLR01-002-BE-02) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-DLR01-003. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/apps/admin-api/src/dtos/dealer-console/start-export.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-003-BE-03 DealerExportTransformer

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `apps/admin-api/src/transformer/dealer-export.transformer.ts` (new). Test file: `apps/admin-api/src/transformer/dealer-export.transformer.spec.ts`. |
| Classes and methods | DealerExportTransformer: toBody |
| What to do | `toBody`:<br>1. Start: exportId and state running. Status: state (running, ready, failed), row count when ready, and the address and its expiry time when ready.<br>2. Never return the storage path, the checksum or another user's export. |
| Depends on | none (can start at once) |
| Test first | Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. No case id of its own: it carries US-DLR01-003. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/apps/admin-api/src/transformer/dealer-export.transformer.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-003-BE-04 DealerExportService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `libs/reports/src/services/dealer-export.service.ts` (new). Test file: `libs/reports/src/services/dealer-export.service.spec.ts`. |
| Classes and methods | DealerExportService: start, status |
| What to do | `start`:<br>1. DealerScope.requireDealer; DealerConsoleLimiter.assertExport(dealer) (rate limit before any read).<br>2. ExportLimitsPolicy.assertWithinRows: more rows than the limit gives ExportTooLargeException (409).<br>3. ExportJobRepository.insert (dealer, requester, filter, key, status running).<br>4. JobStatusService.start('dealer-coupon-export') and QueuePort.enqueue(MessageEnvelope.wrap(type, tenant, key, body)); return the export id (the job id).<br>5. DealerConsoleAudit.record('export started').<br>`status`: ExportJobRepository.findForRequester(exportId, requester, dealer): an export of another dealer or user, not ready or expired is ExportNotFoundException (404, no address). Only a ready, unexpired export gets a short-lived address from FileStore.get that works only for the requester and is not valid for another file; DownloadPermissionGuard checks the owner on download. Audit 'export downloaded'. |
| Depends on | DealerConsoleLimiter.assertExport (ST-DLR01-010-BE-03); ExportLimitsPolicy (ST-DLR01-003-BE-07); ExportJobRepository.insert (ST-DLR01-003-BE-10); JobStatusService.start (LLD-EPIC-PLT-02) (owner epic or framework; use the stand-in port until it exists); QueuePort.enqueue (LLD-EPIC-PLT-02) (owner epic or framework; use the stand-in port until it exists); MessageEnvelope.wrap (LLD-EPIC-PLT-02) (owner epic or framework; use the stand-in port until it exists); FileStore.get (LLD-EPIC-PLT-01, ST-PLT01-004-BE-04); DownloadPermissionGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-004-BE-08); DealerConsoleAudit.record (ST-DLR01-010-BE-01); DealerScope.requireDealer (ST-DLR01-009-BE-01); ExportTooLargeException (ST-DLR01-003-BE-11); ExportNotFoundException (ST-DLR01-003-BE-12) |
| Test first | Cases TC-DLR01-003-J01, TC-DLR01-003-J02. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/services/dealer-export.service.ts` |
| Date rule | Compare dates and times only through the shared day helper; test with the clock at 23:00 local time and at the exact limit. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-DLR01-003-J01, TC-DLR01-003-J02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-003-BE-05 DealerCouponCsvWriter

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/reports/src/services/dealer-coupon-csv-writer.service.ts` (new). Test file: `libs/reports/src/services/dealer-coupon-csv-writer.service.spec.ts`. |
| Classes and methods | DealerCouponCsvWriter: write |
| What to do | `write`: Every cell goes through CsvCellEncoder.safe: a cell that starts with =, +, - or @ is written as text. The file holds only the requester's dealer rows. |
| Depends on | CsvCellEncoder.safe (ST-DLR01-003-BE-06) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-DLR01-003. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/services/dealer-coupon-csv-writer.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-003-BE-06 CsvCellEncoder

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/common/src/services/csv-cell-encoder.service.ts` (new). Test file: `libs/common/src/services/csv-cell-encoder.service.spec.ts`. |
| Classes and methods | CsvCellEncoder: safe |
| What to do | **New control A03, built here:** Cells starting with =, +, - or @ are written as text, and the file address works only for the requesting dealer's user, expires after a short time, and is not valid for another file.<br>`safe`:<br>1. Take the cell text; when it starts with =, +, - or @ (also after a tab or a line break) put a single quote in front so that a spreadsheet reads it as text.<br>2. Wrap the cell in quotes when it holds a comma, a quote or a line break and double any quote inside; return the text. |
| Depends on | none (can start at once) |
| Test first | Cases TC-DLR01-003-S01. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/common/src/services/csv-cell-encoder.service.ts` |
| OWASP | A03 · AC-SEC-DLR01-X-07 · Cells starting with =, +, - or @ are written as text, and the file address works only for the requesting dealer's user, expires after a short time, and is not valid for another file |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-DLR01-003-S01). The security test TC-DLR01-003-S01 of AC-SEC-DLR01-X-07 passes, and `@owasp A03 AC-SEC-DLR01-X-07` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-003-BE-07 ExportLimitsPolicy

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/reports/src/policies/export-limits.policy.ts` (new). Test file: `libs/reports/src/policies/export-limits.policy.spec.ts`. |
| Classes and methods | ExportLimitsPolicy: assertWithinRows |
| What to do | `assertWithinRows`:<br>1. Count the rows of the filter with one count query (no rows are read).<br>2. When the count is above DealerExportSettings.maxRows throw ExportTooLargeException (409, message to narrow the filter). |
| Depends on | DealerExportSettings.maxRows (ST-DLR01-003-BE-08); ExportTooLargeException (ST-DLR01-003-BE-11) |
| Test first | Unit test: each rule at its limit, one below and one above. No case id of its own: it carries US-DLR01-003. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/policies/export-limits.policy.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-003-BE-08 DealerExportSettings

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `config/dealer-export-settings.ts` (new). Test file: `config/dealer-export-settings.spec.ts`. |
| Classes and methods | DealerExportSettings: maxRows, addressLifeSeconds, format |
| What to do | `maxRows`: Return 50000 rows (from the story; open point P-8, not settled).<br>`addressLifeSeconds`: Return 300 seconds as the life of the file address (suggested).<br>`format`: Return csv with a header row, a comma as separator and UTF-8 with a byte order mark (suggested). |
| Depends on | none (can start at once) |
| Test first | Unit test: values are read from settings, the defaults hold, a missing or bad value stops the start-up. No case id of its own: it carries US-DLR01-003. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/config/dealer-export-settings.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-003-BE-09 ExportJobModel

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/reports/src/models/export-job.model.ts` (new). Test file: `libs/reports/src/models/export-job.model.spec.ts`. |
| Classes and methods | ExportJobModel: (table export_job, extends BaseModel) |
| What to do | 1. Table export_job: id, tenant_id, dealer_id, requester_id, filter, job_id, status, file_ref, expires_at<br>2. Rule: Read only by its requester (dealer and user) |
| Depends on | none (can start at once) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-DLR01-003. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/models/export-job.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-003-BE-10 ExportJobRepository

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `libs/reports/src/repositories/export-job/contract.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `libs/reports/src/repositories/export-job/contract.spec.ts`. |
| Classes and methods | ExportJobRepository: insert, findForRequester, markReady, markFailed |
| What to do | `insert`:<br>1. Insert the row of table export_job in one statement; tenant_id comes from TenantContext, never from the caller; return the stored row.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, dealer_id, requester_id, filter, job_id, status, file_ref, expires_at<br>`findForRequester`:<br>1. Read table export_job by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, dealer_id, requester_id, filter, job_id, status, file_ref, expires_at<br>`markReady`:<br>1. Change table export_job with one conditional update (the WHERE clause holds the expected state), so that two callers at the same moment cannot both win; say how many rows changed.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, dealer_id, requester_id, filter, job_id, status, file_ref, expires_at<br>`markFailed`:<br>1. Change table export_job with one conditional update (the WHERE clause holds the expected state), so that two callers at the same moment cannot both win; say how many rows changed.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, dealer_id, requester_id, filter, job_id, status, file_ref, expires_at |
| Depends on | TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-DLR01-003. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/repositories/export-job/contract.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-003-BE-11 ExportTooLargeException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/reports/src/errors/export-too-large.exception.ts` (new). Test file: `libs/reports/src/errors/export-too-large.exception.spec.ts`. |
| Classes and methods | ExportTooLargeException: toBody |
| What to do | `toBody`:<br>1. Raised when: More rows than the limit. What the caller gets: 409 with a message.<br>2. Carry a stable error code and a safe message; no name, number or code value in the message (the platform error filter builds the body). |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-DLR01-003. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/errors/export-too-large.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-003-BE-12 ExportNotFoundException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/reports/src/errors/export-not-found.exception.ts` (new). Test file: `libs/reports/src/errors/export-not-found.exception.spec.ts`. |
| Classes and methods | ExportNotFoundException: toBody |
| What to do | `toBody`:<br>1. Raised when: Export of another dealer, not ready or expired. What the caller gets: 404, no address.<br>2. Carry a stable error code and a safe message; no name, number or code value in the message (the platform error filter builds the body). |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-DLR01-003. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/errors/export-not-found.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-003-BE-13 DealerExportProcessor

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `apps/background-worker/src/processors/dealer-export.processor.ts` (new). Test file: `apps/background-worker/src/processors/dealer-export.processor.spec.ts`. |
| Classes and methods | DealerExportProcessor: handle |
| What to do | `handle`: Registered with JobConsumer for the type dealer-coupon-export (the consumer has opened the envelope, set the tenant and claimed the message key, so a repeat is harmless). Build the rows as the list does (DealerCouponReport.list for the stored dealer and filter); DealerCouponCsvWriter.write; store the file through FileStore.put under the tenant prefix; ExportJobRepository.markReady(file reference, expiry); JobStatusService.complete; on error markFailed (the run can be repeated). |
| Depends on | JobConsumer.consume (LLD-EPIC-PLT-02) (owner epic or framework; use the stand-in port until it exists); DealerCouponCsvWriter.write (ST-DLR01-003-BE-05); FileStore.put (LLD-EPIC-PLT-01, ST-PLT01-004-BE-04); ExportJobRepository.markReady (ST-DLR01-003-BE-10); JobStatusService.complete (LLD-EPIC-PLT-02) (owner epic or framework; use the stand-in port until it exists); DealerCouponReport.list (ST-DLR01-002-BE-04) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-DLR01-003. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/apps/background-worker/src/processors/dealer-export.processor.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-003-BE-14 CreateExportJobMigration

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `migrations/20261231_create_export_job.ts` (new). |
| Classes and methods | CreateExportJobMigration: up, down |
| What to do | `up`: Create table export_job_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>`down`: Drop export_job_model in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-DLR01-003. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/migrations/20261231_create_export_job.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-003-BE-15 DealerExportSpec

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `tests/api/dealer-export.spec.ts` (new). Test file: `tests/api/dealer-export.spec.spec.ts`. |
| Classes and methods | DealerExportSpec: assertFormulaCellsAsText, assertAddressOnlyForRequester, assertAddressExpires, assertTooLarge |
| What to do | `assertFormulaCellsAsText`:<br>1. Seed a coupon whose customer name starts with =HYPERLINK; run the export; read the file.<br>2. Expect the cell written as text with the leading quote.<br>`assertAddressOnlyForRequester`:<br>1. Ask for the status as another user of the same dealer and as an Administrator of another dealer.<br>2. Expect 404 and no address for both.<br>`assertAddressExpires`:<br>1. Get an address; move the clock past addressLifeSeconds; use it.<br>2. Expect refusal; the status call gives a new address only while the file exists.<br>`assertTooLarge`:<br>1. Seed 50001 rows for the filter and start an export.<br>2. Expect 409 EXPORT_TOO_LARGE and no job started. |
| Depends on | none (can start at once) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-DLR01-003. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/tests/api/dealer-export.spec.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-DLR01-003-BE-01 | AC-US-DLR01-003-01, AC-US-DLR01-003-02, AC-US-DLR01-003-04 | TC-DLR01-003-P01, TC-DLR01-003-P02, TC-DLR01-003-S02, TC-DLR01-003-C03, TC-DLR01-003-C04 | `apps/admin-api/src/controllers/dealer-console/dealer-coupon-export.controller.ts` | section 6, slice 3 |
| ST-DLR01-003-BE-02 | - | - | `apps/admin-api/src/dtos/dealer-console/start-export.dto.ts` | section 6, slice 3 |
| ST-DLR01-003-BE-03 | - | - | `apps/admin-api/src/transformer/dealer-export.transformer.ts` | section 6, slice 3 |
| ST-DLR01-003-BE-04 | AC-US-DLR01-003-01, AC-US-DLR01-003-02 | TC-DLR01-003-J01, TC-DLR01-003-J02 | `libs/reports/src/services/dealer-export.service.ts` | section 6, slice 3 |
| ST-DLR01-003-BE-05 | - | - | `libs/reports/src/services/dealer-coupon-csv-writer.service.ts` | section 6, slice 3 |
| ST-DLR01-003-BE-06 | AC-US-DLR01-003-03 | TC-DLR01-003-S01 | `libs/common/src/services/csv-cell-encoder.service.ts` | section 6, slice 3 |
| ST-DLR01-003-BE-07 | - | - | `libs/reports/src/policies/export-limits.policy.ts` | section 6, slice 3 |
| ST-DLR01-003-BE-08 | - | - | `config/dealer-export-settings.ts` | section 6, slice 3 |
| ST-DLR01-003-BE-09 | - | - | `libs/reports/src/models/export-job.model.ts` | section 6, slice 3 |
| ST-DLR01-003-BE-10 | - | - | `libs/reports/src/repositories/export-job/contract.ts` | section 6, slice 3 |
| ST-DLR01-003-BE-11 | - | - | `libs/reports/src/errors/export-too-large.exception.ts` | section 6, slice 3 |
| ST-DLR01-003-BE-12 | - | - | `libs/reports/src/errors/export-not-found.exception.ts` | section 6, slice 3 |
| ST-DLR01-003-BE-13 | - | - | `apps/background-worker/src/processors/dealer-export.processor.ts` | section 6, slice 3 |
| ST-DLR01-003-BE-14 | - | - | `migrations/20261231_create_export_job.ts` | section 6, slice 3 |
| ST-DLR01-003-BE-15 | - | - | `tests/api/dealer-export.spec.ts` | section 6, slice 3 |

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
| P-5 | CsvCellEncoder is missing in the platform register | {blue}Add to the PLT-01 register (libs/common, method safe){/blue} | open |
| TBD-DLR01-03 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md, the story and the pseudo-code. |
