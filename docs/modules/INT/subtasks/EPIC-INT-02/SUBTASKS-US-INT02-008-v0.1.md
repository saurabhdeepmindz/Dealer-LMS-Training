# Sub-tasks · US-INT02-008 Tenant Administrator sends a customer file and the import starts as a job (Later phase)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-INT02-008** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-INT02-008 Tenant Administrator sends a customer file and the import starts as a job (Later phase) |
| Epic | EPIC-INT-02 (Connector framework and customer ID file import) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md, slice 8; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 14 |
| Acceptance criteria | 15 (11 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-INT02-C07 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-INT02-008-01 | AC-INT02-X-25 | Given a customer file is sent by a Tenant Administrator of tenant A in the default layout with Customer ID, name, phone number, vehicle model and dealer, when the file is accepted for import, then the platform returns at once that the import is started (a job, not a wait for the result) and the rows are handled by the worker (no operation in the contract: P-2). | TC-INT02-008-J01 | TC-INT02-008-P01 | ST-INT02-008-BE-01, ST-INT02-008-BE-05 |
| {blue}AC-US-INT02-008-02{/blue} | AC-INT02-X-34 | {blue}Given a file with a wrong type (checked by content, not by name), an empty file, a damaged file, or a file larger than the limit, when it is sent, then the whole file is refused with the reason and no customer is changed; the limit is 5 MB and 50,000 rows (to confirm, P-7).{/blue} | TC-INT02-008-J02 | TC-INT02-008-P02 | ST-INT02-008-BE-01, ST-INT02-008-BE-05 |
| AC-US-INT02-008-03 | AC-INT02-X-35 | Given a file whose first row does not carry the columns of the chosen layout (a column missing, renamed or extra), when it is sent, then the file is refused as a whole with the list of missing columns. | TC-INT02-008-J03 | TC-INT02-008-P03 | ST-INT02-008-BE-01, ST-INT02-008-BE-05 |
| AC-US-INT02-008-04 | AC-INT02-X-44 | Given the same upload request is repeated by a double click or a retry, when the second arrives with the same key, then only one import is started. | TC-INT02-008-J04 | TC-INT02-008-P04 | ST-INT02-008-BE-01, ST-INT02-008-BE-05 |
| AC-US-INT02-008-05 | AC-SEC-INT02-X-01 | Given a caller who is not a Tenant Administrator (or Platform Administrator where agreed) of the tenant, when they call any operation to read or change connectors, test a connection, send a customer file, or read an import result or history, then the call is refused with the standard error and a security-log entry is written. | TC-INT02-008-S01 (security) | - | ST-INT02-008-BE-01 |
| AC-US-INT02-008-06 | AC-SEC-INT02-X-02 | Given a Tenant Administrator of tenant A, when they change an ID in the request to a connector setting, an import, a layout or a customer of tenant B, then nothing of tenant B is returned or changed, and the import writes customers only to tenant A. | TC-INT02-008-S02 (security) | - | ST-INT02-008-BE-01 |
| {blue}AC-US-INT02-008-07{/blue} | AC-SEC-INT02-X-08 | {blue}Given the customer file holds personal data (name and phone number), when the file is stored and when the report or history is produced, then the stored file is encrypted at rest, is kept only for 30 days after the import (to confirm, P-10), and phone numbers and names are masked in logs and in lists for staff who may not see them in full.{/blue} | TC-INT02-008-S03 (security) | - | ST-INT02-008-BE-06 |
| AC-US-INT02-008-08 | AC-SEC-INT02-X-13 | Given a customer file with a wrong type (by content, not name), too large, an unsafe name or damaged, when it is uploaded, then it is refused; an accepted file is stored outside the web path and read only after a permission check. | TC-INT02-008-S04 (security) | - | ST-INT02-008-BE-05 |
| AC-US-INT02-008-09 | AC-SEC-INT02-X-15 | Given an import that is in a state (running, finished, failed), when a change that is not an allowed step is asked (for example repeating a finished import with a different tenant's file), then it is refused and the state is unchanged. | TC-INT02-008-S05 (security) | - | ST-INT02-008-BE-07 |
| AC-US-INT02-008-10 | AC-SEC-INT02-X-16 | Given a file sent twice or a Test or save pressed twice, when the second arrives with the same key, then it has no second effect. | TC-INT02-008-S06 (security) | - | ST-INT02-008-BE-01 |
| AC-US-INT02-008-11 | AC-SEC-INT02-X-17 | Given a request beyond the stated file size, row count, page size or rate, when it is sent, then it is refused or limited with the standard error. | TC-INT02-008-S07 (security) | - | ST-INT02-008-BE-01 |
| AC-US-INT02-008-12 | AC-SEC-INT02-X-18 | Given the import and connector flows, when the design is reviewed, then a short threat note exists with the abuse cases (file with hostile rows, secrets leaking, Test used to flood a provider) and the controls that answer them. | TC-INT02-008-S08 (security) | - | ST-INT02-008-BE-01 |
| AC-US-INT02-008-13 | AC-SEC-INT02-X-20 | Given a check inside a connector or import guard fails (permission lookup or token check), when the request is handled, then it is refused and never allowed. | TC-INT02-008-S09 (security) | - | ST-INT02-008-BE-01 |
| AC-US-INT02-008-14 | AC-SEC-INT02-X-24 | Given a customer file or a connector payload, when it is read, then only plain data formats with a schema are accepted and no code or object type comes from the input. | TC-INT02-008-S10 (security) | - | ST-INT02-008-BE-05 |
| AC-US-INT02-008-15 | AC-SEC-INT02-X-26 | Given a connector change, a secret change, a Test, an import start, an import end or a refused call, when it happens, then an audit entry is written with who, what, tenant, when and result, and it contains no secret and no customer value. | TC-INT02-008-S11 (security) | - | ST-INT02-008-BE-01 |

| Contract | Contract check | Card |
|---|---|---|
| TBD-INT02-C07 | TC-INT02-008-C07 | ST-INT02-008-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| BaseModel | ST-PLT01-001-BE-10 | ST-INT02-008-BE-01, ST-INT02-008-BE-10 |
| ChecksumGuard | ST-PLT01-004-BE-05 | ST-INT02-008-BE-06 |
| FileChecker | ST-PLT01-004-BE-01 | ST-INT02-008-BE-05 |
| FileRefusedException | ST-PLT01-004-BE-09 | ST-INT02-008-BE-05 |
| FileStore | ST-PLT01-004-BE-04 | ST-INT02-008-BE-06 |
| IdempotencyInterceptor | ST-PLT01-005-BE-03 | ST-INT02-008-BE-01 |
| IllegalTransitionException | ST-PLT01-005-BE-06 | ST-INT02-008-BE-07, ST-INT02-008-BE-08 |
| OutboxWriter | ST-PLT01-006-BE-02 | ST-INT02-008-BE-08 |
| PlainDataReader | ST-PLT01-002-BE-04 | ST-INT02-008-BE-05 |
| RequestLimitsPolicy | ST-PLT01-007-BE-03 | ST-INT02-008-BE-01 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-INT02-008-BE-01 |
| TenantContext | ST-PLT01-001-BE-09 | ST-INT02-008-BE-10 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-INT02-008-BE-11 |
| TransactionHelper | ST-PLT01-006-BE-01 | ST-INT02-008-BE-08 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| IntegrationAuditRecorder | ST-INT02-003-BE-06 | ST-INT02-008-BE-08 |
| CustomerFileLayouts | ST-INT02-007-BE-03 | ST-INT02-008-BE-05 |
| ImportSwitch | ST-INT02-012-BE-03 | ST-INT02-008-BE-03 |

## 4. Work order (test first)

Start with card ST-INT02-008-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-INT02-008-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-INT02-008-BE-04 | supporting unit test | CustomerImportLimits: limits |
| 2 | ST-INT02-008-BE-11 | supporting unit test | CreateCustomerImportMigration: up, down |
| 3 | ST-INT02-008-BE-09 | supporting unit test | CustomerImport: (model) |
| 4 | ST-INT02-008-BE-14 | supporting unit test | ImportOffException: (409 IMPORT_OFF) |
| 5 | ST-INT02-008-BE-07 | TC-INT02-008-S05 | CustomerImportStatePolicy: assertAllowed |
| 6 | ST-INT02-008-BE-10 | supporting unit test | CustomerImportRepository: insert, findById, updateState, listForTenant |
| 7 | ST-INT02-008-BE-03 | supporting unit test | ImportSwitchGuard: canActivate |
| 8 | ST-INT02-008-BE-05 | TC-INT02-008-J01, TC-INT02-008-J02, TC-INT02-008-J03, TC-INT02-008-J04, TC-INT02-008-S04, TC-INT02-008-S10 | CustomerFileCheck: check, firstRowMatches, parsePlain |
| 9 | ST-INT02-008-BE-06 | TC-INT02-008-S03 | CustomerFileStore: put, get, expire |
| 10 | ST-INT02-008-BE-08 | supporting unit test | CustomerImportService: start, markFinished, markFailed |
| 11 | ST-INT02-008-BE-12 | supporting unit test | CustomerImportMessage: (schema: tenant, import id, file ref, checksum) |
| 12 | ST-INT02-008-BE-13 | supporting unit test | CustomerFileExpiry: run |
| 13 | ST-INT02-008-BE-02 | supporting unit test | StartCustomerImportDto: schema |
| 14 | ST-INT02-008-BE-01 | TC-INT02-008-P01, TC-INT02-008-P02, TC-INT02-008-P03, TC-INT02-008-P04, TC-INT02-008-S01, TC-INT02-008-S02, TC-INT02-008-S06, TC-INT02-008-S07, TC-INT02-008-S08, TC-INT02-008-S09, TC-INT02-008-S11, TC-INT02-008-C07 | CustomerImportController: start |

## 5. The sub-tasks

### ST-INT02-008-BE-01 CustomerImportController

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `apps/admin-api/src/controllers/integrations/customer-import.controller.ts` (RouteGuard, RequirePermission, IdempotencyInterceptor, RequestLimitsPolicy, RateLimitGuard). Test file: `apps/admin-api/src/controllers/integrations/customer-import.controller.spec.ts`. |
| Classes and methods | CustomerImportController: start |
| What to do | **Call IdempotencyInterceptor.intercept** (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03) for control A04; do not rebuild it.<br>**Call RequestLimitsPolicy.assertWithin** (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03) for control A04; do not rebuild it.<br>`start`:<br>1. Refuse without the permission (RouteGuard).<br>2. The tenant comes from the token; an import id or layout id of another tenant returns the same answer as a missing one (BaseModel.forTenant).<br>3. Idempotency-Key: the same file sent twice starts one import.<br>4. RequestLimitsPolicy.assertWithin (5 MB, 50,000 rows) and the rate limit of the route.<br>5. CustomerFileCheck.check, firstRowMatches.<br>6. CustomerImportService.start.<br>7. Return the import id and state running at once.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); RequestLimitsPolicy.assertWithin (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03); CustomerFileCheck.check (ST-INT02-008-BE-05); CustomerImportService.start (ST-INT02-008-BE-08); BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); StartCustomerImportDto (ST-INT02-008-BE-02) |
| Test first | Cases TC-INT02-008-C07, TC-INT02-008-P01, TC-INT02-008-P02, TC-INT02-008-P03, TC-INT02-008-P04, TC-INT02-008-S01, TC-INT02-008-S02, TC-INT02-008-S06, TC-INT02-008-S07, TC-INT02-008-S08, TC-INT02-008-S09, TC-INT02-008-S11. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/apps/admin-api/src/controllers/integrations/customer-import.controller.ts` |
| OWASP | A01, A04, A09 · AC-SEC-INT02-X-01; AC-SEC-INT02-X-02; AC-SEC-INT02-X-16; AC-SEC-INT02-X-17; AC-SEC-INT02-X-18; AC-SEC-INT02-X-20; AC-SEC-INT02-X-26 · A file, Test or save sent twice with the same key has no second effect; Size, row, page and rate limits refuse with the standard error; Only the Tenant Administrator of the tenant may read or change connectors; refusal logged; A setting, import, layout or customer of another tenant is never returned or changed; A short threat note exists with the abuse cases and their controls; A failed check inside a connector or import guard means refuse; Audit entry for a connector or secret change, Test, import start or end, refused call; no secret, no customer data |
| Identifiers in the path | Not applicable: the route has no identifier in its path (its values travel in the query or the body and are checked by the DTO). The route stays on the route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT02-008-C07, TC-INT02-008-P01, TC-INT02-008-P02, TC-INT02-008-P03, TC-INT02-008-P04, TC-INT02-008-S01, TC-INT02-008-S02, TC-INT02-008-S06, TC-INT02-008-S07, TC-INT02-008-S08, TC-INT02-008-S09, TC-INT02-008-S11). The security test TC-INT02-008-S01 of AC-SEC-INT02-X-01 passes, and `@owasp A01 AC-SEC-INT02-X-01` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-INT02-008-S02 of AC-SEC-INT02-X-02 passes, and `@owasp A01 AC-SEC-INT02-X-02` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-INT02-008-S06 of AC-SEC-INT02-X-16 passes, and `@owasp A04 AC-SEC-INT02-X-16` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-INT02-008-S07 of AC-SEC-INT02-X-17 passes, and `@owasp A04 AC-SEC-INT02-X-17` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-INT02-008-S08 of AC-SEC-INT02-X-18 passes, and `@owasp A04 AC-SEC-INT02-X-18` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-INT02-008-S09 of AC-SEC-INT02-X-20 passes, and `@owasp A04 AC-SEC-INT02-X-20` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-INT02-008-S11 of AC-SEC-INT02-X-26 passes, and `@owasp A09 AC-SEC-INT02-X-26` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-008-BE-02 StartCustomerImportDto

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `apps/admin-api/src/dtos/integrations/start-customer-import.dto.ts` (StrictValidationPipe). Test file: `apps/admin-api/src/dtos/integrations/start-customer-import.dto.spec.ts`. |
| Classes and methods | StartCustomerImportDto: schema |
| What to do | `schema`:<br>1. file: one uploaded file; name at most 100 characters from letters, digits, dot, hyphen and underscore; the type is decided by content, not by name.<br>2. layoutId: UUID of the tenant's layout, or empty for the default.<br>3. Idempotency-Key header: 16 to 64 characters, required. Unknown fields are refused. |
| Depends on | none (can start at once) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-INT02-008. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/apps/admin-api/src/dtos/integrations/start-customer-import.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-008-BE-03 ImportSwitchGuard

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `apps/admin-api/src/guards/import-switch.guard.ts` (FailClosedRunner). Test file: `apps/admin-api/src/guards/import-switch.guard.spec.ts`. |
| Classes and methods | ImportSwitchGuard: canActivate |
| What to do | `canActivate`:<br>1. Read the import switch of the tenant with ImportSwitch.assertOn.<br>2. When off the call is refused with ImportOffException (409) before the file is read; any error in the lookup is a refusal. |
| Depends on | ImportSwitch.assertOn (ST-INT02-012-BE-03); ImportOffException (ST-INT02-008-BE-14) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-INT02-008. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/apps/admin-api/src/guards/import-switch.guard.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-008-BE-04 CustomerImportLimits

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `config/customer-import.ts` (SecurityConfig, RequestLimitsPolicy). Test file: `config/customer-import.spec.ts`. |
| Classes and methods | CustomerImportLimits: limits |
| What to do | `limits`: Return the largest file 5 MB, the most rows 50,000, the stored-file life 30 days, the start rate 3 imports per hour per tenant (suggested) (first three from the story, P-10). |
| Depends on | none (can start at once) |
| Test first | Unit test: values are read from settings, the defaults hold, a missing or bad value stops the start-up. No case id of its own: it carries US-INT02-008. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/config/customer-import.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-008-BE-05 CustomerFileCheck

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `libs/integrations/src/services/customer-file-check.service.ts` (FileChecker, PlainDataReader, FileRefusedException). Test file: `libs/integrations/src/services/customer-file-check.service.spec.ts`. |
| Classes and methods | CustomerFileCheck: check, firstRowMatches, parsePlain |
| What to do | **Call FileChecker.check** (LLD-EPIC-PLT-01, ST-PLT01-004-BE-01) for control A03; do not rebuild it.<br>**Call PlainDataReader.parse** (LLD-EPIC-PLT-01, ST-PLT01-002-BE-04) for control A08; do not rebuild it.<br>`check`:<br>1. FileChecker.check by content (not by name): type, size, safe name, damage, row count.<br>2. Refuse the whole file with FileRefusedException; no customer is changed.<br>3. parsePlain: PlainDataReader.parse reads rows as plain text with a schema; no code or object type comes from the input.<br>4. firstRowMatches compares the first row with the layout and lists the missing columns.<br>`firstRowMatches`:<br>1. Read the first row as plain text; compare its headers with the columns of the chosen layout, ignoring case and spaces.<br>2. Return the list of missing columns; extra or renamed columns are also named.<br>`parsePlain`:<br>1. Read the file as plain data with a schema (a row is a list of text values); no formula, no object type and no code from the input is evaluated.<br>2. Return the rows one at a time so that a 50,000-row file is never held whole in memory. |
| Depends on | FileChecker.check (LLD-EPIC-PLT-01, ST-PLT01-004-BE-01); PlainDataReader.parse (LLD-EPIC-PLT-01, ST-PLT01-002-BE-04); CustomerFileLayouts.forTenant (ST-INT02-007-BE-03); FileRefusedException (LLD-EPIC-PLT-01, ST-PLT01-004-BE-09) |
| Test first | Cases TC-INT02-008-J01, TC-INT02-008-J02, TC-INT02-008-J03, TC-INT02-008-J04, TC-INT02-008-S04, TC-INT02-008-S10. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/services/customer-file-check.service.ts` |
| OWASP | A03, A08 · AC-SEC-INT02-X-13; AC-SEC-INT02-X-24 · File of wrong type by content, too large, unsafe name or damaged is refused; accepted file stored outside the web path; Only plain data formats with a schema are read; no code or object type from input |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT02-008-J01, TC-INT02-008-J02, TC-INT02-008-J03, TC-INT02-008-J04, TC-INT02-008-S04, TC-INT02-008-S10). The security test TC-INT02-008-S04 of AC-SEC-INT02-X-13 passes, and `@owasp A03 AC-SEC-INT02-X-13` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-INT02-008-S10 of AC-SEC-INT02-X-24 passes, and `@owasp A08 AC-SEC-INT02-X-24` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-008-BE-06 CustomerFileStore

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `libs/integrations/src/services/customer-file-store.service.ts` (FileStore, ChecksumGuard, FileStoragePort, KeyServicePort). Test file: `libs/integrations/src/services/customer-file-store.service.spec.ts`. |
| Classes and methods | CustomerFileStore: put, get, expire |
| What to do | **Call FileStore.put** (LLD-EPIC-PLT-01, ST-PLT01-004-BE-04) for control A02; do not rebuild it.<br>`put`:<br>1. FileStore.put stores the file encrypted outside the web path and ChecksumGuard.compute keeps the checksum.<br>2. Return the file reference.<br>3. The file is read only after a permission check (the job, with the tenant of the import).<br>4. expire (CustomerFileExpiry, scheduled) deletes files 30 days after the import.<br>`get`:<br>1. Read the stored encrypted file by reference for the worker; check the checksum before returning it.<br>2. A file past its life or missing returns nothing.<br>`expire`: Delete stored files older than CustomerImportLimits 30 days; keep the import row with its counts and reasons. |
| Depends on | FileStore.put (LLD-EPIC-PLT-01, ST-PLT01-004-BE-04); ChecksumGuard.compute (LLD-EPIC-PLT-01, ST-PLT01-004-BE-05); CustomerFileExpiry (ST-INT02-008-BE-13); CustomerImportLimits (ST-INT02-008-BE-04) |
| Test first | Cases TC-INT02-008-S03. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/services/customer-file-store.service.ts` |
| OWASP | A02 · AC-SEC-INT02-X-08 · Customer file stored encrypted, kept 30 days; names and phone numbers masked in the report |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT02-008-S03). The security test TC-INT02-008-S03 of AC-SEC-INT02-X-08 passes, and `@owasp A02 AC-SEC-INT02-X-08` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-008-BE-07 CustomerImportStatePolicy

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/integrations/src/policies/customer-import-state.policy.ts` (StatusTransitionPolicy, TransitionTable, IllegalTransitionException). Test file: `libs/integrations/src/policies/customer-import-state.policy.spec.ts`. |
| Classes and methods | CustomerImportStatePolicy: assertAllowed |
| What to do | **Call StatusTransitionPolicy.assertAllowed** (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01) for control A04; do not rebuild it.<br>`assertAllowed`:<br>1. Allow running to finished and running to failed only; finished and failed are final.<br>2. Any other change throws IllegalTransitionException and leaves the state as it was. |
| Depends on | IllegalTransitionException (LLD-EPIC-PLT-01, ST-PLT01-005-BE-06) |
| Test first | Cases TC-INT02-008-S05. Unit test: each rule at its limit, one below and one above. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/policies/customer-import-state.policy.ts` |
| OWASP | A04 · AC-SEC-INT02-X-15 · An import changes state only by an allowed step |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT02-008-S05). The security test TC-INT02-008-S05 of AC-SEC-INT02-X-15 passes, and `@owasp A04 AC-SEC-INT02-X-15` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-008-BE-08 CustomerImportService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `libs/integrations/src/services/customer-import.service.ts` (TransactionHelper, OutboxWriter, IdempotencyRecordRepository). Test file: `libs/integrations/src/services/customer-import.service.spec.ts`. |
| Classes and methods | CustomerImportService: start, markFinished, markFailed |
| What to do | `start`:<br>1. TransactionHelper.run: insert customer_import in state running (CustomerImportStatePolicy allows none to running only), write the queue message with OutboxWriter.add in the same transaction, IntegrationAuditRecorder.record (import start).<br>2. JobStatusService.start(customer-import) gives the job id kept as job_ref (LLD-EPIC-PLT-02).<br>3. Return the id.<br>4. A change of state that is not an allowed step (for example finishing twice) is refused with IllegalTransitionException and the state is unchanged.<br>`markFinished`:<br>1. Check running to finished with CustomerImportStatePolicy; update the import with one conditional update (state still running) and set added, updated, refused and ended_at.<br>2. Write the audit entry 'import finished' with counts only.<br>`markFailed`:<br>1. Check running to failed; update with one conditional update and set a safe reason (no value of the file).<br>2. Write the audit entry 'import failed'. |
| Depends on | TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); CustomerImportRepository.insert (ST-INT02-008-BE-10); OutboxWriter.add (LLD-EPIC-PLT-01, ST-PLT01-006-BE-02); CustomerImportStatePolicy.assertAllowed (ST-INT02-008-BE-07); IntegrationAuditRecorder.record (ST-INT02-003-BE-06); JobStatusService.start (LLD-EPIC-PLT-02) (owner epic or framework; use the stand-in port until it exists); IllegalTransitionException (LLD-EPIC-PLT-01, ST-PLT01-005-BE-06) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-INT02-008. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/services/customer-import.service.ts` |
| Rollback test | Make the second write fail and show that the first is undone (one transaction); a supporting test that carries US-INT02-008. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-008-BE-09 CustomerImport

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/integrations/src/models/customer-import.model.ts` (BaseModel). Test file: `libs/integrations/src/models/customer-import.model.spec.ts`. |
| Classes and methods | CustomerImport: (model) |
| What to do | 1. Table customer_import: id, tenant_id, layout_id, file_ref, file_name, checksum, job_ref (JobStatusService of LLD-EPIC-PLT-02), sender (user id or 'scheduled'), state (running, finished, failed), added, updated, refused, started_at, ended_at<br>2. Rule: State changes only through CustomerImportStatePolicy; the stored file is deleted after 30 days (P-10 of the epic) |
| Depends on | CustomerImportStatePolicy (ST-INT02-008-BE-07) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-INT02-008. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/models/customer-import.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-008-BE-10 CustomerImportRepository

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `libs/integrations/src/repositories/customer-import/contract.ts` (-) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `libs/integrations/src/repositories/customer-import/contract.spec.ts`. |
| Classes and methods | CustomerImportRepository: insert, findById, updateState, listForTenant |
| What to do | `insert`:<br>1. Insert the row of table customer_import in one statement; tenant_id comes from TenantContext, never from the caller; return the stored row.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, layout_id, file_ref, file_name, checksum, job_ref (JobStatusService of LLD-EPIC-PLT-02), sender (user id or 'scheduled'), state (running, finished, failed), added, updated, refused, started_at, ended_at<br>`findById`:<br>1. Read table customer_import by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, layout_id, file_ref, file_name, checksum, job_ref (JobStatusService of LLD-EPIC-PLT-02), sender (user id or 'scheduled'), state (running, finished, failed), added, updated, refused, started_at, ended_at<br>`updateState`:<br>1. Change table customer_import with one conditional update (the WHERE clause holds the expected state), so that two callers at the same moment cannot both win; say how many rows changed.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, layout_id, file_ref, file_name, checksum, job_ref (JobStatusService of LLD-EPIC-PLT-02), sender (user id or 'scheduled'), state (running, finished, failed), added, updated, refused, started_at, ended_at<br>`listForTenant`:<br>1. List rows of table customer_import for the tenant (and the dealer where the caller is a dealer); sort and filter names are checked against the whitelist before they reach the query; return one page and the total.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, layout_id, file_ref, file_name, checksum, job_ref (JobStatusService of LLD-EPIC-PLT-02), sender (user id or 'scheduled'), state (running, finished, failed), added, updated, refused, started_at, ended_at |
| Depends on | TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); CustomerImport (ST-INT02-008-BE-09) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-INT02-008. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/repositories/customer-import/contract.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-008-BE-11 CreateCustomerImportMigration

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `migrations/YYYYMMDDHHmm_create_customer_import.ts` (TenantPolicyBuilder). |
| Classes and methods | CreateCustomerImportMigration: up, down |
| What to do | `up`:<br>1. Create table customer_import with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>2. Columns of customer_import: id, tenant_id, layout_id, file_ref, file_name, checksum, job_ref (JobStatusService of LLD-EPIC-PLT-02), sender (user id or 'scheduled'), state (running, finished, failed), added, updated, refused, started_at, ended_at<br>`down`: Drop customer_import in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-INT02-008. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/migrations/YYYYMMDDHHmm_create_customer_import.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-008-BE-12 CustomerImportMessage

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `apps/background-worker/src/messages/customer-import.message.ts` (PlainDataReader). Test file: `apps/background-worker/src/messages/customer-import.message.spec.ts`. |
| Classes and methods | CustomerImportMessage: (schema: tenant, import id, file ref, checksum) |
| What to do | 1. Named in the LLD: schema: tenant, import id, file ref, checksum<br>2. Declare tenantId, importId, fileRef and checksum; the schema is checked when the worker reads it.<br>3. No customer value is in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-INT02-008. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/apps/background-worker/src/messages/customer-import.message.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-008-BE-13 CustomerFileExpiry

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `apps/scheduler-job/src/services/customer-file-expiry.service.ts` (AuditWriter). Test file: `apps/scheduler-job/src/services/customer-file-expiry.service.spec.ts`. |
| Classes and methods | CustomerFileExpiry: run |
| What to do | `run`:<br>1. Select stored files older than the life of CustomerImportLimits (30 days).<br>2. Delete each through CustomerFileStore.expire; the import row and its counts stay.<br>3. Write one audit entry with the number of files removed. |
| Depends on | CustomerImportLimits (ST-INT02-008-BE-04); CustomerFileStore.expire (ST-INT02-008-BE-06) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-INT02-008. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/apps/scheduler-job/src/services/customer-file-expiry.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-008-BE-14 ImportOffException

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/integrations/src/errors/import-off.exception.ts` (BaseException). Test file: `libs/integrations/src/errors/import-off.exception.spec.ts`. |
| Classes and methods | ImportOffException: (409 IMPORT_OFF) |
| What to do | 1. Named in the LLD: 409 IMPORT_OFF<br>2. Raised when: Import switched off for the tenant. What the caller gets: 409.<br>3. Carry a stable error code and a safe message; no name, number or code value in the message (the platform error filter builds the body). |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-INT02-008. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/errors/import-off.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-INT02-008-BE-01 | AC-US-INT02-008-01, {blue}AC-US-INT02-008-02, AC-US-INT02-008-03, AC-US-INT02-008-04, AC-US-INT02-008-05, AC-US-INT02-008-06, AC-US-INT02-008-10, AC-US-INT02-008-11, AC-US-INT02-008-12, AC-US-INT02-008-13, AC-US-INT02-008-15 | TC-INT02-008-P01, TC-INT02-008-P02, TC-INT02-008-P03, TC-INT02-008-P04, TC-INT02-008-S01, TC-INT02-008-S02, TC-INT02-008-S06, TC-INT02-008-S07, TC-INT02-008-S08, TC-INT02-008-S09, TC-INT02-008-S11, TC-INT02-008-C07 | `apps/admin-api/src/controllers/integrations/customer-import.controller.ts` | section 6, slice 8 |
| ST-INT02-008-BE-02 | - | - | `apps/admin-api/src/dtos/integrations/start-customer-import.dto.ts` | section 6, slice 8 |
| ST-INT02-008-BE-03 | - | - | `apps/admin-api/src/guards/import-switch.guard.ts` | section 6, slice 8 |
| ST-INT02-008-BE-04 | - | - | `config/customer-import.ts` | section 6, slice 8 |
| ST-INT02-008-BE-05 | AC-US-INT02-008-01, {blue}AC-US-INT02-008-02, AC-US-INT02-008-03, AC-US-INT02-008-04, AC-US-INT02-008-08, AC-US-INT02-008-14 | TC-INT02-008-J01, TC-INT02-008-J02, TC-INT02-008-J03, TC-INT02-008-J04, TC-INT02-008-S04, TC-INT02-008-S10 | `libs/integrations/src/services/customer-file-check.service.ts` | section 6, slice 8 |
| ST-INT02-008-BE-06 | {blue}AC-US-INT02-008-07 | TC-INT02-008-S03 | `libs/integrations/src/services/customer-file-store.service.ts` | section 6, slice 8 |
| ST-INT02-008-BE-07 | AC-US-INT02-008-09 | TC-INT02-008-S05 | `libs/integrations/src/policies/customer-import-state.policy.ts` | section 6, slice 8 |
| ST-INT02-008-BE-08 | - | - | `libs/integrations/src/services/customer-import.service.ts` | section 6, slice 8 |
| ST-INT02-008-BE-09 | - | - | `libs/integrations/src/models/customer-import.model.ts` | section 6, slice 8 |
| ST-INT02-008-BE-10 | - | - | `libs/integrations/src/repositories/customer-import/contract.ts` | section 6, slice 8 |
| ST-INT02-008-BE-11 | - | - | `migrations/YYYYMMDDHHmm_create_customer_import.ts` | section 6, slice 8 |
| ST-INT02-008-BE-12 | - | - | `apps/background-worker/src/messages/customer-import.message.ts` | section 6, slice 8 |
| ST-INT02-008-BE-13 | - | - | `apps/scheduler-job/src/services/customer-file-expiry.service.ts` | section 6, slice 8 |
| ST-INT02-008-BE-14 | - | - | `libs/integrations/src/errors/import-off.exception.ts` | section 6, slice 8 |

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
| TBD-INT02-C07 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md, the story and the pseudo-code. |
