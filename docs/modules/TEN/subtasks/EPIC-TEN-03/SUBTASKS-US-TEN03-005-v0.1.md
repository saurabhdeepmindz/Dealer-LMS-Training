# Sub-tasks · US-TEN03-005 Platform exports customers or certificates without a mobile number (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-TEN03-005** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-TEN03-005 Platform exports customers or certificates without a mobile number (phase 1) |
| Epic | EPIC-TEN-03 (Results: dashboard, customers, certificates, exports and reports) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-TEN-03-results-v0.1.md, slice 5; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 12 |
| Acceptance criteria | 9 (6 security) |
| Contracts | API-RES-07, API-RES-08 |
| Items decided later (TBD) | TBD-TEN03-02 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-TEN03-005-01 | AC-TEN03-36-12 | Given the Export button, when it is pressed, then an export of customers is started (API-RES-07, report 'customers'), it runs in the background, and when it is ready a signed address of the file is given (API-RES-08). | TC-TEN03-005-J01 | TC-TEN03-005-P01 | ST-TEN03-005-BE-08, ST-TEN03-005-BE-12 |
| AC-US-TEN03-005-02 | AC-TEN03-36-13 | Given a customers export, when the file is read, then it holds no mobile number, and holds only the fields staff may see. | TC-TEN03-005-J02 | TC-TEN03-005-P02 | ST-TEN03-005-BE-08, ST-TEN03-005-BE-12 |
| AC-US-TEN03-005-03 | AC-TEN03-37-17 | Given the Export button, when it is pressed, then an export of certificates is started (API-RES-07, report 'certificates') and given by signed address when ready (API-RES-08), without any mobile number. | TC-TEN03-005-J03 | TC-TEN03-005-P03 | ST-TEN03-005-BE-08, ST-TEN03-005-BE-12 |
| AC-US-TEN03-005-04 | AC-SEC-TEN03-36-01 | Given a caller who is not a Tenant Administrator of the tenant, when API-RES-02, API-RES-03 or API-RES-07 is called directly, then it is refused and a security-log entry is written. | TC-TEN03-005-S01 (security) | - | ST-TEN03-005-BE-12 |
| AC-US-TEN03-005-05 | AC-SEC-TEN03-36-07 | Given a spreadsheet export opened by staff, when a name begins with = + - or @, then it is written as plain text so that no formula runs. | TC-TEN03-005-S02 (security) | - | ST-TEN03-005-BE-06 |
| AC-US-TEN03-005-06 | AC-SEC-TEN03-36-08 | Given an export address, when it is used after it has expired, or by a user of another tenant, then it is refused. | TC-TEN03-005-S03 (security) | - | ST-TEN03-005-BE-08 |
| AC-US-TEN03-005-07 | AC-SEC-TEN03-36-09 | Given a record is opened or an export is started, when it happens, then an audit entry with who, what, when and result is written. | TC-TEN03-005-S04 (security) | - | ST-TEN03-005-BE-08 |
| AC-US-TEN03-005-08 | AC-SEC-TEN03-36-10 | Given the same export request is sent twice, when the second arrives, then no second export is started. | TC-TEN03-005-S05 (security) | - | ST-TEN03-005-BE-12 |
| AC-US-TEN03-005-09 | AC-SEC-TEN03-37-01 | Given a caller who is not a Tenant Administrator of the tenant, when API-RES-04, API-RES-05 or API-RES-07 is called directly, then it is refused and a security-log entry is written; a Content Owner cannot revoke. | TC-TEN03-005-S06 (security) | - | ST-TEN03-005-BE-12 |

| Contract | Contract check | Card |
|---|---|---|
| API-RES-07 | TC-TEN03-005-C07 | ST-TEN03-005-BE-12 |
| API-RES-08 | TC-TEN03-005-C08 | ST-TEN03-005-BE-12 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AuditWriter | ST-PLT01-012-BE-01 | ST-TEN03-005-BE-08 |
| BaseModel | ST-PLT01-001-BE-10 | ST-TEN03-005-BE-02, ST-TEN03-005-BE-04 |
| DownloadPermissionGuard | ST-PLT01-004-BE-08 | ST-TEN03-005-BE-08 |
| FileStore | ST-PLT01-004-BE-04 | ST-TEN03-005-BE-06, ST-TEN03-005-BE-08, ST-TEN03-005-BE-09 |
| IdempotencyInterceptor | ST-PLT01-005-BE-03 | ST-TEN03-005-BE-12 |
| MaskedLogger | ST-PLT01-011-BE-03 | ST-TEN03-005-BE-09 |
| OutboxDispatcher | ST-PLT01-006-BE-05 | ST-TEN03-005-BE-09 |
| OutboxWriter | ST-PLT01-006-BE-02 | ST-TEN03-005-BE-08 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-TEN03-005-BE-12 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-TEN03-005-BE-10, ST-TEN03-005-BE-11, ST-TEN03-005-BE-12 |
| TenantContext | ST-PLT01-001-BE-09 | ST-TEN03-005-BE-04 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-TEN03-005-BE-01 |
| TransactionHelper | ST-PLT01-006-BE-01 | ST-TEN03-005-BE-08 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| CustomerReportQuery | ST-TEN03-002-BE-03 | ST-TEN03-005-BE-09 |
| CertificateRegisterService | ST-TEN03-003-BE-04 | ST-TEN03-005-BE-09 |

## 4. Work order (test first)

Start with card ST-TEN03-005-BE-12: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-TEN03-005-BE-12 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-TEN03-005-BE-01 | supporting unit test | CreateReportExportJobMigration: up, down |
| 2 | ST-TEN03-005-BE-02 | supporting unit test | ReportExportJobModel: (table model) |
| 3 | ST-TEN03-005-BE-07 | supporting unit test | InMemoryFileAddress: signDownload, seed |
| 4 | ST-TEN03-005-BE-04 | supporting unit test | ReportExportJobRepository: insert, find, findActive, setState |
| 5 | ST-TEN03-005-BE-03 | supporting unit test | ExportState: (enum: queued, running, ready, failed) |
| 6 | ST-TEN03-005-BE-05 | supporting unit test | ExportMessage: (message shape) |
| 7 | ST-TEN03-005-BE-06 | TC-TEN03-005-S02 | ExportFileBuilder: build |
| 8 | ST-TEN03-005-BE-08 | TC-TEN03-005-J01, TC-TEN03-005-J02, TC-TEN03-005-J03, TC-TEN03-005-S03, TC-TEN03-005-S04 | ExportService: start, read |
| 9 | ST-TEN03-005-BE-09 | supporting unit test | ExportJobProcessor: run |
| 10 | ST-TEN03-005-BE-10 | supporting unit test | StartReportExportDto: schema |
| 11 | ST-TEN03-005-BE-11 | supporting unit test | ExportStateDto: (response shape) |
| 12 | ST-TEN03-005-BE-12 | TC-TEN03-005-P01, TC-TEN03-005-P02, TC-TEN03-005-P03, TC-TEN03-005-S01, TC-TEN03-005-S05, TC-TEN03-005-S06, TC-TEN03-005-C07, TC-TEN03-005-C08 | ExportController: start, read |

## 5. The sub-tasks

### ST-TEN03-005-BE-01 CreateReportExportJobMigration

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/migrations/YYYYMMDDHHmm_create_report_export_job.ts` (new). |
| Classes and methods | CreateReportExportJobMigration: up, down |
| What to do | `up`: Create table report_export_job_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>`down`: Drop report_export_job_model in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-TEN03-005. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_report_export_job.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-005-BE-02 ReportExportJobModel

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/reports/src/models/report-export-job.model.ts` (new). Test file: `backend/libs/reports/src/models/report-export-job.model.spec.ts`. |
| Classes and methods | ReportExportJobModel: (table model) |
| What to do | 1. LLD says: (table model)<br>2. Describe the record of this class; extend BaseModel so that every read goes through forTenant. |
| Depends on | BaseModel (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-TEN03-005. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/libs/reports/src/models/report-export-job.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-005-BE-03 ExportState

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/reports/src/enums/export-state.enum.ts` (new). Test file: `backend/libs/reports/src/enums/export-state.enum.spec.ts`. |
| Classes and methods | ExportState: (enum: queued, running, ready, failed) |
| What to do | 1. LLD says: (enum: queued, running, ready, failed)<br>2. Per the LLD slice 5: (enum: queued, running, ready, failed) |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-TEN03-005. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/libs/reports/src/enums/export-state.enum.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-005-BE-04 ReportExportJobRepository

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/reports/src/repositories/report-export-job/` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/reports/src/repositories/report-export-job/.spec.ts`. |
| Classes and methods | ReportExportJobRepository: insert, find, findActive, setState |
| What to do | `insert`:<br>1. Insert the row(s) for table report_export_job; tenant_id comes from TenantContext, never from the caller; return the stored row.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, report (customers or certificates), filters, state (queued, running, ready, failed), file reference, expires at, requested by, created and ended times<br>`find`:<br>1. Read table report_export_job by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, report (customers or certificates), filters, state (queued, running, ready, failed), file reference, expires at, requested by, created and ended times<br>`findActive`:<br>1. Read table report_export_job by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, report (customers or certificates), filters, state (queued, running, ready, failed), file reference, expires at, requested by, created and ended times<br>`setState`:<br>1. Change table report_export_job with one conditional update (the WHERE clause holds the expected state), so that two callers at the same moment cannot both win; say how many rows changed.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, report (customers or certificates), filters, state (queued, running, ready, failed), file reference, expires at, requested by, created and ended times |
| Depends on | TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-TEN03-005. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/libs/reports/src/repositories/report-export-job/` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-005-BE-05 ExportMessage

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/queues/src/interfaces/export.message.ts` (new). Test file: `backend/libs/queues/src/interfaces/export.message.spec.ts`. |
| Classes and methods | ExportMessage: (message shape) |
| What to do | 1. LLD says: (message shape)<br>2. Per the LLD slice 5: (message shape) |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-TEN03-005. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/libs/queues/src/interfaces/export.message.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-005-BE-06 ExportFileBuilder

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/reports/src/services/export-file-builder.service.ts` (new). Test file: `backend/libs/reports/src/services/export-file-builder.service.spec.ts`. |
| Classes and methods | ExportFileBuilder: build |
| What to do | `build`:<br>1. Write the header row, then each row; the mobile number column does not exist in the layout.<br>2. Pass every text cell through CsvCellPolicy.neutralise (and CsvCellEncoder.safe of LLD-EPIC-DLR-01): a cell that begins with = + - or @ is written as plain text so that no formula runs.<br>3. Return the bytes to the processor; storing the file is done by the processor (FileStore.put). |
| Depends on | FileStore.put (LLD-EPIC-PLT-01, ST-PLT01-004-BE-04) |
| Test first | Cases TC-TEN03-005-S02. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/libs/reports/src/services/export-file-builder.service.ts` |
| OWASP | A03 · AC-SEC-TEN03-36-07 · In a spreadsheet export, a name that begins with = + - or @ is written as plain text so that no formula runs |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN03-005-S02). The security test TC-TEN03-005-S02 of AC-SEC-TEN03-36-07 passes, and `@owasp A03 AC-SEC-TEN03-36-07` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-005-BE-07 InMemoryFileAddress

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/reports/src/ports/file-address.fakes.ts` (new). Test file: `backend/libs/reports/src/ports/file-address.fakes.spec.ts`. |
| Classes and methods | InMemoryFileAddress: signDownload, seed |
| What to do | `signDownload`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`seed`: Fill the stand-in with the values a test wants (tenant, dealer, look ...). |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-TEN03-005. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/libs/reports/src/ports/file-address.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-005-BE-08 ExportService

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/reports/src/services/export.service.ts` (new). Test file: `backend/libs/reports/src/services/export.service.spec.ts`. |
| Classes and methods | ExportService: start, read |
| What to do | **Call DownloadPermissionGuard.canActivate** (LLD-EPIC-PLT-01, ST-PLT01-004-BE-08) for control A01; do not rebuild it.<br>`start`: Validate the report type (customers or certificates only) and the filters of the page; refuse a second active export of the same type (ReportExportJobRepository.findActive, point P-10); in one transaction insert the job row, queue the message (OutboxWriter.add) and write the audit entry for the start (AuditWriter.record); return 202 with the job<br>`read`: Read the export of the tenant (an export of another tenant gives not found); when ready, ask for a short-lived signed address bound to the tenant and the file (FileAddressPort.signDownload of LLD-EPIC-CNT-01); an expired address, or one used by a user of another tenant, is refused (DownloadPermissionGuard on the download route); write the audit entry for the download (AuditWriter.record) |
| Depends on | ReportExportJobRepository.insert (ST-TEN03-005-BE-04); OutboxWriter.add (LLD-EPIC-PLT-01, ST-PLT01-006-BE-02); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); FileStore.get (LLD-EPIC-PLT-01, ST-PLT01-004-BE-04); FileAddressPort.signDownload (owner epic or framework; use the stand-in port until it exists); DownloadPermissionGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-004-BE-08) |
| Test first | Cases TC-TEN03-005-J01, TC-TEN03-005-J02, TC-TEN03-005-J03, TC-TEN03-005-S03, TC-TEN03-005-S04. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/libs/reports/src/services/export.service.ts` |
| OWASP | A01 · AC-SEC-TEN03-36-08 · An export address that has expired, or is used by a user of another tenant, is refused |
| Rollback test | Make the second write fail and show that the first is undone (one transaction); a supporting test that carries US-TEN03-005. |
| Date rule | Compare dates and times only through the shared day helper; test with the clock at 23:00 local time and at the exact limit. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN03-005-J01, TC-TEN03-005-J02, TC-TEN03-005-J03, TC-TEN03-005-S03, TC-TEN03-005-S04). The security test TC-TEN03-005-S03 of AC-SEC-TEN03-36-08 passes, and `@owasp A01 AC-SEC-TEN03-36-08` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-005-BE-09 ExportJobProcessor

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/background-worker/src/processors/export-job.processor.ts` (new). Test file: `backend/apps/background-worker/src/processors/export-job.processor.spec.ts`. |
| Classes and methods | ExportJobProcessor: run |
| What to do | `run`: Called by OutboxDispatcher.dispatch; set running; read the rows with the same filters as the list (CustomerReportQuery.list or CertificateRegisterService.list) leaving out the mobile number; write every text cell through CsvCellEncoder.safe (LLD-EPIC-DLR-01); write the file through ExportFileBuilder.build, which passes every text cell through CsvCellPolicy.neutralise (a name that begins with = + - or @ is written as plain text so that no formula runs); store it outside the web path (FileStore.put); set ready and the expiry; on any error set failed and keep nothing; log counts only |
| Depends on | OutboxDispatcher.dispatch (LLD-EPIC-PLT-01, ST-PLT01-006-BE-05); CustomerReportQuery.list (ST-TEN03-002-BE-03); CertificateRegisterService.list (ST-TEN03-003-BE-04); ExportFileBuilder.build (ST-TEN03-005-BE-06); FileStore.put (LLD-EPIC-PLT-01, ST-PLT01-004-BE-04); ReportExportJobRepository.setState (ST-TEN03-005-BE-04); MaskedLogger.log (LLD-EPIC-PLT-01, ST-PLT01-011-BE-03) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-TEN03-005. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/apps/background-worker/src/processors/export-job.processor.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-005-BE-10 StartReportExportDto

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/admin-api/src/dtos/reports/start-report-export.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/reports/start-report-export.dto.spec.ts`. |
| Classes and methods | StartReportExportDto: schema |
| What to do | `schema`:<br>1. The fields of API-RES-07 (name, type, required, rule):<br>2. field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for each action; a repeat returns the first result with no second effect<br>3. field report : customers / certificates : required yes : Only these two in the contract; other reports are TBD-Future (open point P-3)<br>4. field search, dealer, stage, status : as the list : required no : The export follows the filters of the page it is started from<br>5. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-TEN03-005. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/apps/admin-api/src/dtos/reports/start-report-export.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-005-BE-11 ExportStateDto

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/admin-api/src/dtos/reports/export-state.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/reports/export-state.dto.spec.ts`. |
| Classes and methods | ExportStateDto: (response shape) |
| What to do | 1. LLD says: (response shape)<br>2. The fields of API-RES-08 (name, type, required, rule):<br>3. field exportId (path) : string : required yes : An export started by the signed-in tenant<br>4. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-TEN03-005. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/apps/admin-api/src/dtos/reports/export-state.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-005-BE-12 ExportController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/admin-api/src/controllers/reports/export.controller.ts` (new). Test file: `backend/apps/admin-api/src/controllers/reports/export.controller.spec.ts`. |
| Classes and methods | ExportController: start, read |
| What to do | **Call IdempotencyInterceptor.intercept** (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03) for control A04; do not rebuild it.<br>`start`: Role check; repeat key gives the first answer so that the same export request sent twice starts one export (IdempotencyInterceptor); tenant from the token; one call to the service<br>`read`: Role check; repeat key gives the first answer so that the same export request sent twice starts one export (IdempotencyInterceptor); tenant from the token; one call to the service<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); StrictValidationPipe.transform (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01); ExportService (ST-TEN03-005-BE-08); StartReportExportDto (ST-TEN03-005-BE-10); ExportStateDto (ST-TEN03-005-BE-11) |
| Test first | Cases TC-TEN03-005-C07, TC-TEN03-005-C08, TC-TEN03-005-P01, TC-TEN03-005-P02, TC-TEN03-005-P03, TC-TEN03-005-S01, TC-TEN03-005-S05, TC-TEN03-005-S06. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/apps/admin-api/src/controllers/reports/export.controller.ts` |
| OWASP | A01, A04, A09 · AC-SEC-TEN03-36-01; AC-SEC-TEN03-36-09; AC-SEC-TEN03-36-10; AC-SEC-TEN03-37-01 · The same export request sent twice does not start a second export; Also proved here, built in another card: AC-SEC-TEN03-36-01 Only a Tenant Administrator of the tenant may list or open customers, or start an export; any other caller is refused and a security log entry is written (built in ST-TEN03-002-BE-08, Reuse RouteGuard.canActivate (LLD-EPIC-PLT-01)); AC-SEC-TEN03-36-09 Opening a customer record and starting or downloading an export each write an audit entry with who, what, when and result (built in ST-TEN03-002-BE-08, Reuse AuditInterceptor.intercept (LLD-EPIC-PLT-01)); AC-SEC-TEN03-37-01 Only a Tenant Administrator of the tenant may list, revoke or export certificates; any other caller is refused and a security log entry is written (built in ST-TEN03-003-BE-08, Reuse RouteGuard.canActivate (LLD-EPIC-PLT-01)) |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN03-005-C07, TC-TEN03-005-C08, TC-TEN03-005-P01, TC-TEN03-005-P02, TC-TEN03-005-P03, TC-TEN03-005-S01, TC-TEN03-005-S05, TC-TEN03-005-S06). The security test TC-TEN03-005-S05 of AC-SEC-TEN03-36-10 passes, and `@owasp A04 AC-SEC-TEN03-36-10` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-TEN03-005-BE-01 | - | - | `backend/migrations/YYYYMMDDHHmm_create_report_export_job.ts` | section 6, slice 5 |
| ST-TEN03-005-BE-02 | - | - | `backend/libs/reports/src/models/report-export-job.model.ts` | section 6, slice 5 |
| ST-TEN03-005-BE-03 | - | - | `backend/libs/reports/src/enums/export-state.enum.ts` | section 6, slice 5 |
| ST-TEN03-005-BE-04 | - | - | `backend/libs/reports/src/repositories/report-export-job/` | section 6, slice 5 |
| ST-TEN03-005-BE-05 | - | - | `backend/libs/queues/src/interfaces/export.message.ts` | section 6, slice 5 |
| ST-TEN03-005-BE-06 | AC-US-TEN03-005-05 | TC-TEN03-005-S02 | `backend/libs/reports/src/services/export-file-builder.service.ts` | section 6, slice 5 |
| ST-TEN03-005-BE-07 | - | - | `backend/libs/reports/src/ports/file-address.fakes.ts` | section 6, slice 5 |
| ST-TEN03-005-BE-08 | AC-US-TEN03-005-01, AC-US-TEN03-005-02, AC-US-TEN03-005-03, AC-US-TEN03-005-06, AC-US-TEN03-005-07 | TC-TEN03-005-J01, TC-TEN03-005-J02, TC-TEN03-005-J03, TC-TEN03-005-S03, TC-TEN03-005-S04 | `backend/libs/reports/src/services/export.service.ts` | section 6, slice 5 |
| ST-TEN03-005-BE-09 | - | - | `backend/apps/background-worker/src/processors/export-job.processor.ts` | section 6, slice 5 |
| ST-TEN03-005-BE-10 | - | - | `backend/apps/admin-api/src/dtos/reports/start-report-export.dto.ts` | section 6, slice 5 |
| ST-TEN03-005-BE-11 | - | - | `backend/apps/admin-api/src/dtos/reports/export-state.dto.ts` | section 6, slice 5 |
| ST-TEN03-005-BE-12 | AC-US-TEN03-005-01, AC-US-TEN03-005-02, AC-US-TEN03-005-03, AC-US-TEN03-005-04, AC-US-TEN03-005-08, AC-US-TEN03-005-09 | TC-TEN03-005-P01, TC-TEN03-005-P02, TC-TEN03-005-P03, TC-TEN03-005-S01, TC-TEN03-005-S05, TC-TEN03-005-S06, TC-TEN03-005-C07, TC-TEN03-005-C08 | `backend/apps/admin-api/src/controllers/reports/export.controller.ts` | section 6, slice 5 |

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
| TBD-TEN03-02 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-TEN-03-results-v0.1.md, the story and the pseudo-code. |
