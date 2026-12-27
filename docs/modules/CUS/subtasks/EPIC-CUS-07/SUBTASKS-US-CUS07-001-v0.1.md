# Sub-tasks · US-CUS07-001 Platform issues the Safety Ready certificate once, with a serial number and a signed code

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS07-001** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS07-001 Platform issues the Safety Ready certificate once, with a serial number and a signed code |
| Epic | EPIC-CUS-07 (Safety Ready certificate, sharing and public check page) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-CUS-07-certificate-v0.1.md, slice 1; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 17 |
| Acceptance criteria | 12 (5 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-CUS07-01 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS07-001-01 | AC-CUS-16-06 | Given a customer who passed the assessment, when the result is saved, then exactly one certificate is issued for that customer (API-ASM-05 (US-CUS06-005)). | TC-CUS07-001-J01 | TC-CUS07-001-P01 | ST-CUS07-001-BE-01 |
| AC-US-CUS07-001-02 | AC-CUS-07-X-01 | Given the assessment is passed and all three stages are complete, when the result is saved, then the platform issues the certificate with a serial number and a signed code in the same transaction (HLD v3). | TC-CUS07-001-J02 | TC-CUS07-001-P02 | ST-CUS07-001-BE-01 |
| AC-US-CUS07-001-03 | AC-CUS-07-X-02 | Given the assessment is passed but a stage is not complete, when the result is saved, then no certificate is issued. | TC-CUS07-001-J03 | TC-CUS07-001-P03 | ST-CUS07-001-BE-01 |
| AC-US-CUS07-001-04 | AC-CUS-07-X-03 | Given the assessment is not passed, when the result is saved, then no certificate is issued. | TC-CUS07-001-J04 | TC-CUS07-001-P04 | ST-CUS07-001-BE-01 |
| AC-US-CUS07-001-05 | AC-CUS-07-X-04 | Given a customer who already has a certificate, when they pass another attempt, then no second certificate is issued and the first one stays unchanged. | TC-CUS07-001-J05 | TC-CUS07-001-P05 | ST-CUS07-001-BE-01 |
| AC-US-CUS07-001-06 | AC-CUS-07-X-05 | Given a signed code is created, when it is checked later with no change, then the check succeeds; given any character of the code or of the data it covers was changed, then the check fails. | TC-CUS07-001-J06 | TC-CUS07-001-P06 | ST-CUS07-001-BE-01 |
| AC-US-CUS07-001-07 | AC-CUS-07-X-06 | Given a new certificate, when it is created, then its serial number is unique across the platform and cannot be changed afterwards. | TC-CUS07-001-J07 | TC-CUS07-001-P07 | ST-CUS07-001-BE-01 |
| AC-US-CUS07-001-08 | AC-SEC-CUS-07-X-01 | Given two pass results for the same customer arrive at the same moment, when both are handled, then only one certificate is created. | TC-CUS07-001-S01 (security) | - | ST-CUS07-001-BE-01, ST-CUS07-001-BE-03, ST-CUS07-001-BE-06, ST-CUS07-001-BE-09, ST-CUS07-001-BE-12, ST-CUS07-001-BE-13 |
| AC-US-CUS07-001-09 | AC-SEC-CUS-07-X-02 | Given a certificate status, when a change that is not an allowed step is requested (for example issued back to not earned), then it is refused and the status stays. | TC-CUS07-001-S02 (security) | - | ST-CUS07-001-BE-11 |
| AC-US-CUS07-001-10 | AC-SEC-CUS-07-X-03 | Given the issue of a certificate fails after a step, when the failure happens, then the pass result and the certificate are either both saved or both not saved. | TC-CUS07-001-S03 (security) | - | ST-CUS07-001-BE-13, ST-CUS07-001-BE-14 |
| AC-US-CUS07-001-11 | AC-SEC-CUS-07-X-04 | Given a certificate is issued, shown for download or shared, when it happens, then an audit entry with who, what, when and result is written; the entry holds no mobile number. | TC-CUS07-001-S04 (security) | - | ST-CUS07-001-BE-13 |
| AC-US-CUS07-001-12 | AC-SEC-CUS-07-X-05 | Given the signing key, when the repository, images and logs are scanned, then the key is not found; it is read only from the key service. | TC-CUS07-001-S05 (security) | - | ST-CUS07-001-BE-13 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AuditWriter | ST-PLT01-012-BE-01 | ST-CUS07-001-BE-13 |
| BaseModel | ST-PLT01-001-BE-10 | ST-CUS07-001-BE-04, ST-CUS07-001-BE-05, ST-CUS07-001-BE-06, ST-CUS07-001-BE-07, ST-CUS07-001-BE-08 |
| DocumentSigner | ST-PLT01-004-BE-07 | ST-CUS07-001-BE-13 |
| KeyServicePort | ST-PLT01-008-BE-04 | ST-CUS07-001-BE-13 |
| OutboxWriter | ST-PLT01-006-BE-02 | ST-CUS07-001-BE-13 |
| StatusTransitionPolicy | ST-PLT01-005-BE-01 | ST-CUS07-001-BE-07, ST-CUS07-001-BE-11, ST-CUS07-001-BE-13 |
| TenantContext | ST-PLT01-001-BE-09 | ST-CUS07-001-BE-06, ST-CUS07-001-BE-08 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-CUS07-001-BE-01, ST-CUS07-001-BE-02, ST-CUS07-001-BE-03 |
| TransactionHelper | ST-PLT01-006-BE-01 | ST-CUS07-001-BE-13 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| CertificateDesignReader | ST-CUS07-002-BE-05 | ST-CUS07-001-BE-15 |
| PdfRenderPort | ST-CUS07-011-BE-04 | ST-CUS07-001-BE-16 |

## 4. Work order (test first)

Start with card ST-CUS07-001-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS07-001-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS07-001-BE-15 | supporting unit test | CertificateConfig: defaults |
| 2 | ST-CUS07-001-BE-01 | TC-CUS07-001-J01, TC-CUS07-001-P01, TC-CUS07-001-J02, TC-CUS07-001-P02, TC-CUS07-001-J03, TC-CUS07-001-P03, TC-CUS07-001-J04, TC-CUS07-001-P04, TC-CUS07-001-J05, TC-CUS07-001-P05, TC-CUS07-001-J06, TC-CUS07-001-P06, TC-CUS07-001-J07, TC-CUS07-001-P07, TC-CUS07-001-S01 | CreateCertificateMigration: up, down |
| 3 | ST-CUS07-001-BE-02 | supporting unit test | CreateCertificateFileMigration: up, down |
| 4 | ST-CUS07-001-BE-03 | TC-CUS07-001-S01 | CreateSerialCounterMigration: up, down |
| 5 | ST-CUS07-001-BE-04 | supporting unit test | CertificateModel: (model, extends BaseModel) |
| 6 | ST-CUS07-001-BE-05 | supporting unit test | CertificateFileModel: (model, extends BaseModel) |
| 7 | ST-CUS07-001-BE-14 | TC-CUS07-001-S03 | CertificateIssueFailedException: toBody |
| 8 | ST-CUS07-001-BE-11 | TC-CUS07-001-S02 | CertificateTransitions: table |
| 9 | ST-CUS07-001-BE-06 | TC-CUS07-001-S01 | CertificateRepository: lockForCustomer, insert, findOwned, findCurrent, findBySerial, findForRender, listForTenant, markRevoked |
| 10 | ST-CUS07-001-BE-08 | supporting unit test | CertificateFileRepository: find, insertPending, markReady, markFailed |
| 11 | ST-CUS07-001-BE-09 | TC-CUS07-001-S01 | SerialCounterRepository: next |
| 12 | ST-CUS07-001-BE-07 | supporting unit test | CertificateStoreAdapter: findPage, findOne, countByStatus, markRevoked |
| 13 | ST-CUS07-001-BE-10 | supporting unit test | CertificateStatus: (enum) |
| 14 | ST-CUS07-001-BE-12 | TC-CUS07-001-S01 | SerialNumberService: next, isWellFormed |
| 15 | ST-CUS07-001-BE-13 | TC-CUS07-001-S01, TC-CUS07-001-S03, TC-CUS07-001-S04, TC-CUS07-001-S05 | CertificateIssueService: issueIfEligible, currentFor |
| 16 | ST-CUS07-001-BE-16 | supporting unit test | CertificatesModule: providers |
| 17 | ST-CUS07-001-BE-17 | supporting unit test | CertificatesIndex: exports |

## 5. The sub-tasks

### ST-CUS07-001-BE-01 CreateCertificateMigration

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/migrations/YYYYMMDDHHmm_create_certificate.ts` (new). |
| Classes and methods | CreateCertificateMigration: up, down |
| What to do | `up`:<br>1. Create table certificate_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>2. Create table certificate_file_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>`down`: Drop certificate_model, certificate_file_model in reverse order of creation (policy first, then table).<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Cases TC-CUS07-001-J01, TC-CUS07-001-J02, TC-CUS07-001-J03, TC-CUS07-001-J04, TC-CUS07-001-J05, TC-CUS07-001-J06, TC-CUS07-001-J07, TC-CUS07-001-P01, TC-CUS07-001-P02, TC-CUS07-001-P03, TC-CUS07-001-P04, TC-CUS07-001-P05, TC-CUS07-001-P06, TC-CUS07-001-P07, TC-CUS07-001-S01. Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_certificate.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS07-001-J01, TC-CUS07-001-J02, TC-CUS07-001-J03, TC-CUS07-001-J04, TC-CUS07-001-J05, TC-CUS07-001-J06, TC-CUS07-001-J07, TC-CUS07-001-P01, TC-CUS07-001-P02, TC-CUS07-001-P03, TC-CUS07-001-P04, TC-CUS07-001-P05, TC-CUS07-001-P06, TC-CUS07-001-P07, TC-CUS07-001-S01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-001-BE-02 CreateCertificateFileMigration

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/migrations/YYYYMMDDHHmm_create_certificate_file.ts` (new). |
| Classes and methods | CreateCertificateFileMigration: up, down |
| What to do | `up`:<br>1. Create table certificate_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>2. Create table certificate_file_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>`down`: Drop certificate_model, certificate_file_model in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-CUS07-001. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_certificate_file.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-001-BE-03 CreateSerialCounterMigration

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/migrations/YYYYMMDDHHmm_create_certificate_serial_counter.ts` (new). |
| Classes and methods | CreateSerialCounterMigration: up, down |
| What to do | `up`:<br>1. Create table certificate_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>2. Create table certificate_file_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>`down`: Drop certificate_model, certificate_file_model in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Cases TC-CUS07-001-S01. Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_certificate_serial_counter.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS07-001-S01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-001-BE-04 CertificateModel

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/certificates/src/models/certificate.model.ts` (new). Test file: `backend/libs/certificates/src/models/certificate.model.spec.ts`. |
| Classes and methods | CertificateModel: (model, extends BaseModel) |
| What to do | 1. LLD says: (model, extends BaseModel)<br>2. Describe the record of this class; extend BaseModel so that every read goes through forTenant. |
| Depends on | BaseModel (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-CUS07-001. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/models/certificate.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-001-BE-05 CertificateFileModel

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/certificates/src/models/certificate-file.model.ts` (new). Test file: `backend/libs/certificates/src/models/certificate-file.model.spec.ts`. |
| Classes and methods | CertificateFileModel: (model, extends BaseModel) |
| What to do | 1. LLD says: (model, extends BaseModel)<br>2. Describe the record of this class; extend BaseModel so that every read goes through forTenant. |
| Depends on | BaseModel (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-CUS07-001. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/models/certificate-file.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-001-BE-06 CertificateRepository

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/certificates/src/repositories/certificate/contract.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/certificates/src/repositories/certificate/contract.spec.ts`. |
| Classes and methods | CertificateRepository: lockForCustomer, insert, findOwned, findCurrent, findBySerial, findForRender, listForTenant, markRevoked |
| What to do | **Call BaseModel** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) for control A01; do not rebuild it.<br>`lockForCustomer`:<br>1. Query table certificate through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, customer_id, attempt_id, serial, signed_code, status (issued, revoked), issued_on, holder_name (as at issue), certificate_name, issuer, design_ref, language<br>`insert`:<br>1. Insert the row(s) for table certificate; tenant_id comes from TenantContext, never from the caller; return the stored row.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, customer_id, attempt_id, serial, signed_code, status (issued, revoked), issued_on, holder_name (as at issue), certificate_name, issuer, design_ref, language<br>`findOwned`:<br>1. Read table certificate by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, customer_id, attempt_id, serial, signed_code, status (issued, revoked), issued_on, holder_name (as at issue), certificate_name, issuer, design_ref, language<br>`findCurrent`:<br>1. Read table certificate by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, customer_id, attempt_id, serial, signed_code, status (issued, revoked), issued_on, holder_name (as at issue), certificate_name, issuer, design_ref, language<br>`findBySerial`:<br>1. Read table certificate by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, customer_id, attempt_id, serial, signed_code, status (issued, revoked), issued_on, holder_name (as at issue), certificate_name, issuer, design_ref, language<br>`findForRender`:<br>1. Read table certificate by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, customer_id, attempt_id, serial, signed_code, status (issued, revoked), issued_on, holder_name (as at issue), certificate_name, issuer, design_ref, language<br>`listForTenant`:<br>1. Query table certificate through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, customer_id, attempt_id, serial, signed_code, status (issued, revoked), issued_on, holder_name (as at issue), certificate_name, issuer, design_ref, language<br>`markRevoked`:<br>1. Change table certificate with one conditional update (the WHERE clause holds the expected state), so that two callers at the same moment cannot both win; say how many rows changed.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, customer_id, attempt_id, serial, signed_code, status (issued, revoked), issued_on, holder_name (as at issue), certificate_name, issuer, design_ref, language |
| Depends on | TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) |
| Test first | Cases TC-CUS07-001-S01. Integration test on the test database: each method with two tenants; the other tenant's rows never appear. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/repositories/certificate/contract.ts` |
| OWASP | A01 · AC-SEC-CUS-16-01 · A signed-in customer - when they change the certificate ID in the request to the ID of another customer's certificate (API-CRT-01 uses the signed session, API-CRT-02 and API-CRT-03 take an ID) : no certificate data is returned ... |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS07-001-S01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-001-BE-07 CertificateStoreAdapter

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/certificates/src/adapters/certificate-store.adapter.ts` (new). Test file: `backend/libs/certificates/src/adapters/certificate-store.adapter.spec.ts`. |
| Classes and methods | CertificateStoreAdapter: findPage, findOne, countByStatus, markRevoked |
| What to do | `findPage`: Read through BaseModel.forTenant with the filters and page of the caller; return rows without the mobile number.<br>`findOne`: Read one row through forTenant; an id of another tenant is not found.<br>`countByStatus`: Count issued and revoked rows of the tenant through forTenant.<br>`markRevoked`: StatusTransitionPolicy.assertAllowed(CertificateTransitions.table, issued, revoked); store who and when; a revoked certificate answers not found on the public page. |
| Depends on | BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01); CertificateTransitions.table (ST-CUS07-001-BE-11) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS07-001. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/adapters/certificate-store.adapter.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-001-BE-08 CertificateFileRepository

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/certificates/src/repositories/certificate-file/contract.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/certificates/src/repositories/certificate-file/contract.spec.ts`. |
| Classes and methods | CertificateFileRepository: find, insertPending, markReady, markFailed |
| What to do | `find`:<br>1. Read table certificate_file by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, certificate_id, kind (pdf, share_image), file_ref, checksum, state (pending, ready, failed), attempts<br>`insertPending`:<br>1. Insert the row(s) for table certificate_file; tenant_id comes from TenantContext, never from the caller; return the stored row.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, certificate_id, kind (pdf, share_image), file_ref, checksum, state (pending, ready, failed), attempts<br>`markReady`:<br>1. Change table certificate_file with one conditional update (the WHERE clause holds the expected state), so that two callers at the same moment cannot both win; say how many rows changed.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, certificate_id, kind (pdf, share_image), file_ref, checksum, state (pending, ready, failed), attempts<br>`markFailed`:<br>1. Change table certificate_file with one conditional update (the WHERE clause holds the expected state), so that two callers at the same moment cannot both win; say how many rows changed.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, certificate_id, kind (pdf, share_image), file_ref, checksum, state (pending, ready, failed), attempts |
| Depends on | BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-CUS07-001. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/repositories/certificate-file/contract.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-001-BE-09 SerialCounterRepository

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/certificates/src/repositories/certificate-serial-counter/contract.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/certificates/src/repositories/certificate-serial-counter/contract.spec.ts`. |
| Classes and methods | SerialCounterRepository: next |
| What to do | `next`:<br>1. Query table serial_counter through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5. |
| Depends on | none (can start at once) |
| Test first | Cases TC-CUS07-001-S01. Integration test on the test database: each method with two tenants; the other tenant's rows never appear. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/repositories/certificate-serial-counter/contract.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS07-001-S01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-001-BE-10 CertificateStatus

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/certificates/src/enums/certificate-status.enum.ts` (new). Test file: `backend/libs/certificates/src/enums/certificate-status.enum.spec.ts`. |
| Classes and methods | CertificateStatus: (enum) |
| What to do | 1. LLD says: (enum)<br>2. Per the LLD slice 1: (enum) |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS07-001. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/enums/certificate-status.enum.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-001-BE-11 CertificateTransitions

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/certificates/src/policies/certificate-transitions.policy.ts` (new). Test file: `backend/libs/certificates/src/policies/certificate-transitions.policy.spec.ts`. |
| Classes and methods | CertificateTransitions: table |
| What to do | **Call StatusTransitionPolicy** (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01) for control A04; do not rebuild it.<br>`table`: Allowed: none to issued, issued to revoked. Anything else (for example issued back to not earned) is refused by StatusTransitionPolicy and the status stays (AC-SEC-CUS-07-X-02). |
| Depends on | StatusTransitionPolicy (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01) |
| Test first | Cases TC-CUS07-001-S02. Unit test: each rule at its limit, one below and one above. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/policies/certificate-transitions.policy.ts` |
| OWASP | A04 · AC-SEC-CUS-07-X-02 · A certificate status - when a change that is not an allowed step is requested (for example issued back to not earned) : it is refused and the status stays. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS07-001-S02). The security test TC-CUS07-001-S02 of AC-SEC-CUS-07-X-02 passes, and `@owasp A04 AC-SEC-CUS-07-X-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-001-BE-12 SerialNumberService

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/certificates/src/services/serial-number.service.ts` (new). Test file: `backend/libs/certificates/src/services/serial-number.service.spec.ts`. |
| Classes and methods | SerialNumberService: next, isWellFormed |
| What to do | `next`: Lock the counter row of the tenant and year (SerialCounterRepository.next), add one, return the serial in the configured format (the sample on the HF pages is SR-2027-000123; the format is not agreed, kept in CertificateConfig). isWellFormed checks the shape with a fixed pattern, nothing else.<br>`isWellFormed`: Match the fixed pattern of CertificateConfig.defaults and nothing else; no database call, so an odd value costs nothing and gives the not-found answer. |
| Depends on | SerialCounterRepository.next (ST-CUS07-001-BE-09); CertificateConfig.defaults (ST-CUS07-001-BE-15) |
| Test first | Cases TC-CUS07-001-S01. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/services/serial-number.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS07-001-S01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-001-BE-13 CertificateIssueService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/certificates/src/services/certificate-issue.service.ts` (new). Test file: `backend/libs/certificates/src/services/certificate-issue.service.spec.ts`. |
| Classes and methods | CertificateIssueService: issueIfEligible, currentFor |
| What to do | **Call DocumentSigner** (LLD-EPIC-PLT-01, ST-PLT01-004-BE-07) for control A02; do not rebuild it.<br>**Call KeyServicePort** (LLD-EPIC-PLT-01, ST-PLT01-008-BE-04) for control A02; do not rebuild it.<br>**Call TransactionHelper** (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01) for control A04; do not rebuild it.<br>**Call AuditWriter** (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01) for control A09; do not rebuild it.<br>**New control A04, built here:** Two pass results for the same customer arrive at the same moment - when both are handled : only one certificate is created..<br>`issueIfEligible`:<br>1. Join the caller's transaction (TransactionHelper.run of the quiz submit; no new one).<br>2. CertificateRepository.lockForCustomer: advisory lock on the customer, and the unique index on tenant and customer is the second lock (control: two passes at the same moment give one certificate).<br>3. When a certificate exists return it unchanged.<br>4. Check AttemptSummaryService.summarise says PASSED and StageCompletionReaderPort.openStages is empty; otherwise return no certificate.<br>5. StatusTransitionPolicy.assertAllowed(CertificateTransitions.table, none, ISSUED) (control).<br>6. SerialNumberService.next; DocumentSigner.sign(tenant, serial, issued date) with the key from KeyServicePort (control: key only from the key service, never in code, images or logs).<br>7. CertificateRepository.insert and CertificateFileRepository.insertPending for the pdf and the share image.<br>8. OutboxWriter.add('certificate.render', certificateId).<br>9. AuditWriter.record: who, what, when, result, no mobile number (control).<br>10. Any failure throws CertificateIssueFailedException; the caller's transaction rolls back the quiz result too (control).<br>`currentFor`: CertificateRepository.findCurrent for the session's customer (used by the quiz result to show certificate id and serial). |
| Depends on | TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); CertificateRepository.lockForCustomer (ST-CUS07-001-BE-06); AttemptSummaryService.summarise (owner epic or framework; use the stand-in port until it exists); StageCompletionReaderPort.openStages (owner epic or framework; use the stand-in port until it exists); StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01); SerialNumberService.next (ST-CUS07-001-BE-12); DocumentSigner.sign (LLD-EPIC-PLT-01, ST-PLT01-004-BE-07); OutboxWriter.add (LLD-EPIC-PLT-01, ST-PLT01-006-BE-02); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); CertificateTransitions.table (ST-CUS07-001-BE-11); KeyServicePort (LLD-EPIC-PLT-01, ST-PLT01-008-BE-04); CertificateFileRepository.insertPending (ST-CUS07-001-BE-08); CertificateIssueFailedException (ST-CUS07-001-BE-14) |
| Test first | Cases TC-CUS07-001-S01, TC-CUS07-001-S03, TC-CUS07-001-S04, TC-CUS07-001-S05. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/services/certificate-issue.service.ts` |
| OWASP | A02, A04, A09 · AC-SEC-CUS-07-X-01; AC-SEC-CUS-07-X-03; AC-SEC-CUS-07-X-04; AC-SEC-CUS-07-X-05 · The signing key - when the repository, images and logs are scanned : the key is not found; it is read only from the key service.; Two pass results for the same customer arrive at the same moment - when both are handled : only one certificate is created.; The issue of a certificate fails after a step - when the failure happens : the pass result and the certificate are either both saved or both not saved.; A certificate is issued, shown for download or shared - when it happens : an audit entry with who, what, when and result is written; the entry holds no mobile number. |
| Rollback test | Make the second write fail and show that the first is undone (one transaction); a supporting test that carries US-CUS07-001. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS07-001-S01, TC-CUS07-001-S03, TC-CUS07-001-S04, TC-CUS07-001-S05). The security test TC-CUS07-001-S01 of AC-SEC-CUS-07-X-01 passes, and `@owasp A04 AC-SEC-CUS-07-X-01` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS07-001-S03 of AC-SEC-CUS-07-X-03 passes, and `@owasp A04 AC-SEC-CUS-07-X-03` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS07-001-S04 of AC-SEC-CUS-07-X-04 passes, and `@owasp A09 AC-SEC-CUS-07-X-04` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS07-001-S05 of AC-SEC-CUS-07-X-05 passes, and `@owasp A02 AC-SEC-CUS-07-X-05` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-001-BE-14 CertificateIssueFailedException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/certificates/src/errors/certificate-issue-failed.exception.ts` (new). Test file: `backend/libs/certificates/src/errors/certificate-issue-failed.exception.spec.ts`. |
| Classes and methods | CertificateIssueFailedException: toBody |
| What to do | `toBody`: Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Cases TC-CUS07-001-S03. Unit test: the error body holds the standard code and message and no personal data. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/errors/certificate-issue-failed.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS07-001-S03). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-001-BE-15 CertificateConfig

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/config/certificate.ts` (new). Test file: `backend/config/certificate.spec.ts`. |
| Classes and methods | CertificateConfig: defaults |
| What to do | `defaults`:<br>1. Serial format SR-<year>-<six digits> (suggested; not agreed, P-1), address validity 5 minutes (P-10), public check limit 30 a minute from one address (P-10), check alert threshold (suggested).<br>2. The tenant's name, wording, logo and design are read by CertificateDesignReader, not kept here. |
| Depends on | CertificateDesignReader (ST-CUS07-002-BE-05) |
| Test first | Unit test: values are read from settings, the defaults hold, a missing or bad value stops the start-up. No case id of its own: it carries US-CUS07-001. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/config/certificate.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-001-BE-16 CertificatesModule

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/certificates/src/module.ts` (extend). Test file: `backend/libs/certificates/src/module.spec.ts`. |
| Classes and methods | CertificatesModule: providers |
| What to do | `providers`: List every class of this epic as a provider; bind PdfRenderPort and the message ports; in tests replace them with stand-ins. |
| Depends on | PdfRenderPort (ST-CUS07-011-BE-04) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS07-001. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/module.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-001-BE-17 CertificatesIndex

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/certificates/src/index.ts` (extend). Test file: `backend/libs/certificates/src/index.spec.ts`. |
| Classes and methods | CertificatesIndex: exports |
| What to do | `exports`: Export CertificateIssueService, CertificateStoreAdapter and the ports; do not export repositories or models (B3). |
| Depends on | CertificateIssueService (ST-CUS07-001-BE-13); CertificateStoreAdapter (ST-CUS07-001-BE-07) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS07-001. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/index.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS07-001-BE-01 | AC-US-CUS07-001-01, AC-US-CUS07-001-02, AC-US-CUS07-001-03, AC-US-CUS07-001-04, AC-US-CUS07-001-05, AC-US-CUS07-001-06, AC-US-CUS07-001-07, AC-US-CUS07-001-08 | TC-CUS07-001-J01, TC-CUS07-001-P01, TC-CUS07-001-J02, TC-CUS07-001-P02, TC-CUS07-001-J03, TC-CUS07-001-P03, TC-CUS07-001-J04, TC-CUS07-001-P04, TC-CUS07-001-J05, TC-CUS07-001-P05, TC-CUS07-001-J06, TC-CUS07-001-P06, TC-CUS07-001-J07, TC-CUS07-001-P07, TC-CUS07-001-S01 | `backend/migrations/YYYYMMDDHHmm_create_certificate.ts` | section 6, slice 1 |
| ST-CUS07-001-BE-02 | - | - | `backend/migrations/YYYYMMDDHHmm_create_certificate_file.ts` | section 6, slice 1 |
| ST-CUS07-001-BE-03 | AC-US-CUS07-001-08 | TC-CUS07-001-S01 | `backend/migrations/YYYYMMDDHHmm_create_certificate_serial_counter.ts` | section 6, slice 1 |
| ST-CUS07-001-BE-04 | - | - | `backend/libs/certificates/src/models/certificate.model.ts` | section 6, slice 1 |
| ST-CUS07-001-BE-05 | - | - | `backend/libs/certificates/src/models/certificate-file.model.ts` | section 6, slice 1 |
| ST-CUS07-001-BE-06 | AC-US-CUS07-001-08 | TC-CUS07-001-S01 | `backend/libs/certificates/src/repositories/certificate/contract.ts` | section 6, slice 1 |
| ST-CUS07-001-BE-07 | - | - | `backend/libs/certificates/src/adapters/certificate-store.adapter.ts` | section 6, slice 1 |
| ST-CUS07-001-BE-08 | - | - | `backend/libs/certificates/src/repositories/certificate-file/contract.ts` | section 6, slice 1 |
| ST-CUS07-001-BE-09 | AC-US-CUS07-001-08 | TC-CUS07-001-S01 | `backend/libs/certificates/src/repositories/certificate-serial-counter/contract.ts` | section 6, slice 1 |
| ST-CUS07-001-BE-10 | - | - | `backend/libs/certificates/src/enums/certificate-status.enum.ts` | section 6, slice 1 |
| ST-CUS07-001-BE-11 | AC-US-CUS07-001-09 | TC-CUS07-001-S02 | `backend/libs/certificates/src/policies/certificate-transitions.policy.ts` | section 6, slice 1 |
| ST-CUS07-001-BE-12 | AC-US-CUS07-001-08 | TC-CUS07-001-S01 | `backend/libs/certificates/src/services/serial-number.service.ts` | section 6, slice 1 |
| ST-CUS07-001-BE-13 | AC-US-CUS07-001-08, AC-US-CUS07-001-10, AC-US-CUS07-001-11, AC-US-CUS07-001-12 | TC-CUS07-001-S01, TC-CUS07-001-S03, TC-CUS07-001-S04, TC-CUS07-001-S05 | `backend/libs/certificates/src/services/certificate-issue.service.ts` | section 6, slice 1 |
| ST-CUS07-001-BE-14 | AC-US-CUS07-001-10 | TC-CUS07-001-S03 | `backend/libs/certificates/src/errors/certificate-issue-failed.exception.ts` | section 6, slice 1 |
| ST-CUS07-001-BE-15 | - | - | `backend/config/certificate.ts` | section 6, slice 1 |
| ST-CUS07-001-BE-16 | - | - | `backend/libs/certificates/src/module.ts` | section 6, slice 1 |
| ST-CUS07-001-BE-17 | - | - | `backend/libs/certificates/src/index.ts` | section 6, slice 1 |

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
| P-1 | Serial format (HF pages SR-2027-000123, epic sample SM-2026-004217) | {blue}Keep the format in CertificateConfig; start with the HF format until the tenant agrees{/blue} | open |
| P-5 | Time limit of the PDF address | {blue}5 minutes, in CertificateConfig{/blue} | open |
| TBD-CUS07-01 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-07-certificate-v0.1.md, the story and the pseudo-code. |
