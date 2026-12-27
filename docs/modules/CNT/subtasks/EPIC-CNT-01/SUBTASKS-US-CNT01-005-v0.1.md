# Sub-tasks · US-CNT01-005 Platform stores pictures and files and delivers them from the network (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CNT01-005** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CNT01-005 Platform stores pictures and files and delivers them from the network (phase 1) |
| Epic | EPIC-CNT-01 (Stages and lessons content) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-CNT-01-lessons-content-v0.1.md, slice 5; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 21 |
| Acceptance criteria | 5 (3 security) |
| Contracts | API-FIL-01, API-FIL-02, API-FIL-03 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CNT01-005-01 | AC-CNT01-28-10 | Given a picture file, when it is sent (API-FIL-01, API-FIL-02), then its type, size and name are checked before it is saved; a refused file gives a message and the lesson keeps its old picture (limits are open point P-11). | TC-CNT01-005-J01 | TC-CNT01-005-P01 | ST-CNT01-005-BE-01, ST-CNT01-005-BE-15 |
| AC-US-CNT01-005-02 | AC-CNT01-28-11 | Given a stored picture, when a customer lesson uses it, then it is delivered from the content delivery network through a signed address (API-FIL-03) and not from the database. | TC-CNT01-005-J02 | TC-CNT01-005-P02 | ST-CNT01-005-BE-01, ST-CNT01-005-BE-15 |
| AC-US-CNT01-005-03 | AC-SEC-CNT01-28-02 | Given the id of a lesson or a stored picture of another tenant, when it is sent to the lesson or file operations, then nothing is returned or changed. | TC-CNT01-005-S01 (security) | - | ST-CNT01-005-BE-05, ST-CNT01-005-BE-08, ST-CNT01-005-BE-09, ST-CNT01-005-BE-21 |
| AC-US-CNT01-005-04 | AC-SEC-CNT01-28-05 | Given a picture with the wrong type by its content (not by its name), too large, with an unsafe name or damaged, when it is uploaded, then it is refused; an accepted picture is stored with a checksum and a changed file is refused when read. | TC-CNT01-005-S02 (security) | - | ST-CNT01-005-BE-01, ST-CNT01-005-BE-04, ST-CNT01-005-BE-14 |
| AC-US-CNT01-005-05 | AC-SEC-CNT01-X-03 | Given a bulk file upload, when files are sent in one batch, then each file is checked on its own by its content and a harmful or damaged file is refused without stopping the others. | TC-CNT01-005-S03 (security) | - | ST-CNT01-005-BE-01 |

| Contract | Contract check | Card |
|---|---|---|
| API-FIL-01 | TC-CNT01-005-C01 | ST-CNT01-005-BE-15 |
| API-FIL-02 | TC-CNT01-005-C02 | ST-CNT01-005-BE-15 |
| API-FIL-03 | TC-CNT01-005-C03 | ST-CNT01-005-BE-15 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AuditWriter | ST-PLT01-012-BE-01 | ST-CNT01-005-BE-01 |
| BaseModel | ST-PLT01-001-BE-10 | ST-CNT01-005-BE-08, ST-CNT01-005-BE-09 |
| ChecksumGuard | ST-PLT01-004-BE-05 | ST-CNT01-005-BE-01, ST-CNT01-005-BE-03 |
| DownloadPermissionGuard | ST-PLT01-004-BE-08 | ST-CNT01-005-BE-02 |
| FileChecker | ST-PLT01-004-BE-01 | ST-CNT01-005-BE-01, ST-CNT01-005-BE-04 |
| FileStoragePort | ST-PLT01-004-BE-02 | ST-CNT01-005-BE-01, ST-CNT01-005-BE-20 |
| FileStore | ST-PLT01-004-BE-04 | ST-CNT01-005-BE-01, ST-CNT01-005-BE-02, ST-CNT01-005-BE-05, ST-CNT01-005-BE-07 |
| HmacSigner | ST-PLT01-004-BE-06 | ST-CNT01-005-BE-11 |
| KeyServicePort | ST-PLT01-008-BE-04 | ST-CNT01-005-BE-11 |
| RateLimitGuard | ST-PLT01-007-BE-02 | ST-CNT01-005-BE-01 |
| ResponseMapper | ST-PLT01-011-BE-04 | ST-CNT01-005-BE-19 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-CNT01-005-BE-17, ST-CNT01-005-BE-18 |
| TenantContext | ST-PLT01-001-BE-09 | ST-CNT01-005-BE-07, ST-CNT01-005-BE-09 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-CNT01-005-BE-21 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| ContentNotFoundException | ST-CNT01-001-BE-07 | ST-CNT01-005-BE-05, ST-CNT01-005-BE-06 |

## 4. Work order (test first)

Start with card ST-CNT01-005-BE-15: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CNT01-005-BE-15 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CNT01-005-BE-14 | TC-CNT01-005-S02 | StorageConfig: purposes, addressLifetimes, videoLength |
| 2 | ST-CNT01-005-BE-21 | TC-CNT01-005-S01 | CreateUploadMigration: up, down |
| 3 | ST-CNT01-005-BE-08 | TC-CNT01-005-S01 | UploadModel: tableName |
| 4 | ST-CNT01-005-BE-10 | supporting unit test | UploadExpiredException: (409) |
| 5 | ST-CNT01-005-BE-12 | supporting unit test | ObjectAddressPort: issueUpload, signDownload |
| 6 | ST-CNT01-005-BE-04 | TC-CNT01-005-S02 | FilePurposePolicy: rulesFor |
| 7 | ST-CNT01-005-BE-09 | TC-CNT01-005-S01 | UploadRepository: insert, find, markSent, markChecked, expireOlderThan |
| 8 | ST-CNT01-005-BE-01 | TC-CNT01-005-J01, TC-CNT01-005-J02, TC-CNT01-005-S02, TC-CNT01-005-S03 | ContentFileService: startUpload, completeUpload, expireStale |
| 9 | ST-CNT01-005-BE-02 | supporting unit test | FileAddressService: forStaff, forChat, forTenantFile |
| 10 | ST-CNT01-005-BE-03 | supporting unit test | FileDeliveryService: deliver |
| 11 | ST-CNT01-005-BE-05 | TC-CNT01-005-S01 | StoredFileLinkChecker: assertOwnedAccepted |
| 12 | ST-CNT01-005-BE-06 | supporting unit test | MediaAddressAdapter: signedAddress |
| 13 | ST-CNT01-005-BE-07 | supporting unit test | LogoFileAdapter: readOwn, shortAddress |
| 14 | ST-CNT01-005-BE-11 | supporting unit test | SignedFileAddressAdapter: addressFor, verify |
| 15 | ST-CNT01-005-BE-13 | supporting unit test | CdnObjectAddressAdapter: issueUpload, signDownload |
| 16 | ST-CNT01-005-BE-20 | supporting unit test | UploadExpiryJob: run |
| 17 | ST-CNT01-005-BE-17 | supporting unit test | CreateUploadDto: (purpose, fileName, type, size) |
| 18 | ST-CNT01-005-BE-18 | supporting unit test | CompleteUploadDto: (uploadId) |
| 19 | ST-CNT01-005-BE-19 | supporting unit test | FileTransformer: toUpload, toAddress |
| 20 | ST-CNT01-005-BE-15 | TC-CNT01-005-P01, TC-CNT01-005-P02, TC-CNT01-005-C01, TC-CNT01-005-C02, TC-CNT01-005-C03 | FileController: createUpload, completeUpload, address |
| 21 | ST-CNT01-005-BE-16 | supporting unit test | FileDeliveryController: deliver |

## 5. The sub-tasks

### ST-CNT01-005-BE-01 ContentFileService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/content/src/services/content-file.service.ts` (new). Test file: `backend/libs/content/src/services/content-file.service.spec.ts`. |
| Classes and methods | ContentFileService: startUpload, completeUpload, expireStale |
| What to do | **Call FileChecker.check, FileStore.put** (LLD-EPIC-PLT-01, ST-PLT01-004-BE-01) for control A08; do not rebuild it.<br>**Call FileChecker.check** (LLD-EPIC-PLT-01, ST-PLT01-004-BE-01) for control A08; do not rebuild it.<br>`startUpload`:<br>1. Call FilePurposePolicy.rulesFor(purpose); refuse a declared type or size outside the rules before anything is stored.<br>2. UploadRepository.insert (state started, expiry from StorageConfig), then ObjectAddressPort.issueUpload for a quarantine address bound to the upload id, size and type.<br>3. Return the upload id and the signed address; the route is rate limited.<br>`completeUpload`:<br>1. Find the upload of the tenant (other tenant: not found); refuse when expired (UploadExpiredException).<br>2. Read the quarantine bytes (FileStoragePort.get), FileChecker.check by content, size and structure (wrong type, too large, unsafe name or damaged: refused, quarantine file removed).<br>3. FileStore.put stores the accepted file with the checksum (ChecksumGuard.compute) and the reference row.<br>4. UploadRepository.markChecked, AuditWriter.record.<br>5. Each file is its own upload, so a refused file never stops the others of a batch.<br>`expireStale`:<br>1. UploadRepository.expireOlderThan(now) marks the uploads whose lifetime ended as expired; remove their quarantine bytes with FileStoragePort.remove.<br>2. Called by UploadExpiryJob.run; a failed removal is logged and retried at the next run. |
| Depends on | FilePurposePolicy.rulesFor (ST-CNT01-005-BE-04); UploadRepository.insert (ST-CNT01-005-BE-09); ObjectAddressPort.issueUpload (ST-CNT01-005-BE-12); RateLimitGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-007-BE-02); FileChecker.check (LLD-EPIC-PLT-01, ST-PLT01-004-BE-01); FileStoragePort.get (LLD-EPIC-PLT-01, ST-PLT01-004-BE-02); FileStore.put (LLD-EPIC-PLT-01, ST-PLT01-004-BE-04); ChecksumGuard.compute (LLD-EPIC-PLT-01, ST-PLT01-004-BE-05); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); StorageConfig (ST-CNT01-005-BE-14); UploadExpiredException (ST-CNT01-005-BE-10); UploadExpiryJob.run (ST-CNT01-005-BE-20) |
| Test first | Cases TC-CNT01-005-J01, TC-CNT01-005-J02, TC-CNT01-005-S02, TC-CNT01-005-S03. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/services/content-file.service.ts` |
| OWASP | A08 · AC-SEC-CNT01-28-05; AC-SEC-CNT01-X-03 · A picture with the wrong type by content, too large, unsafe name or damaged is refused; In a batch of files each is checked on its own by content; a harmful or damaged one is refused without stopping the others |
| Date rule | Compare dates and times only through the shared day helper; test with the clock at 23:00 local time and at the exact limit. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT01-005-J01, TC-CNT01-005-J02, TC-CNT01-005-S02, TC-CNT01-005-S03). The security test TC-CNT01-005-S02 of AC-SEC-CNT01-28-05 passes, and `@owasp A08 AC-SEC-CNT01-28-05` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CNT01-005-S03 of AC-SEC-CNT01-X-03 passes, and `@owasp A08 AC-SEC-CNT01-X-03` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-005-BE-02 FileAddressService

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/content/src/services/file-address.service.ts` (new). Test file: `backend/libs/content/src/services/file-address.service.spec.ts`. |
| Classes and methods | FileAddressService: forStaff, forChat, forTenantFile |
| What to do | `forStaff`:<br>1. Read the file of the tenant with FileStore.get (the checksum is checked); DownloadPermissionGuard has already checked the permission.<br>2. Call FileAddressPort.addressFor with the staff id and the short lifetime from StorageConfig; set CacheHeaderPolicy.forPrivateFile.<br>`forChat`: Same as forStaff for a customer: the address is bound to the customer of the session, one file, and expires after a few minutes; used by EPIC-CNT-04 for the chat video.<br>`forTenantFile`:<br>1. Read the file of the tenant with FileStore.get; make the address bound to the tenant and the file, with the lifetime from StorageConfig.<br>2. Used for the logo of the tenant settings epic through LogoFileAdapter. |
| Depends on | DownloadPermissionGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-004-BE-08); FileStore.get (LLD-EPIC-PLT-01, ST-PLT01-004-BE-04); CacheHeaderPolicy.forPrivateFile (owner epic or framework; use the stand-in port until it exists); StorageConfig (ST-CNT01-005-BE-14); LogoFileAdapter (ST-CNT01-005-BE-07) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CNT01-005. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/services/file-address.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-005-BE-03 FileDeliveryService

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/content/src/services/file-delivery.service.ts` (new). Test file: `backend/libs/content/src/services/file-delivery.service.spec.ts`. |
| Classes and methods | FileDeliveryService: deliver |
| What to do | `deliver`:<br>1. FileAddressPort.verify(address, subject): wrong, changed or expired address is refused.<br>2. ChecksumGuard.verify against the stored checksum; refuse a changed file (409).<br>3. ObjectAddressPort.signDownload gives the network address for a very short time; answer with a redirect and CacheHeaderPolicy.forPrivateFile. |
| Depends on | FileAddressPort.verify (owner epic or framework; use the stand-in port until it exists); ChecksumGuard.verify (LLD-EPIC-PLT-01, ST-PLT01-004-BE-05); ObjectAddressPort.signDownload (ST-CNT01-005-BE-12); CacheHeaderPolicy.forPrivateFile (owner epic or framework; use the stand-in port until it exists) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CNT01-005. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/services/file-delivery.service.ts` |
| Date rule | Compare dates and times only through the shared day helper; test with the clock at 23:00 local time and at the exact limit. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-005-BE-04 FilePurposePolicy

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/policies/file-purpose.policy.ts` (new). Test file: `backend/libs/content/src/policies/file-purpose.policy.spec.ts`. |
| Classes and methods | FilePurposePolicy: rulesFor |
| What to do | `rulesFor`:<br>1. Take the purpose and read its allowed kinds and largest size from StorageConfig.purposes; an unknown purpose throws a standard 422 (AC-SEC-CNT01-28-05).<br>2. Return the rules only; the checking of the bytes is done by FileChecker. |
| Depends on | StorageConfig.purposes (ST-CNT01-005-BE-14); FileChecker (LLD-EPIC-PLT-01, ST-PLT01-004-BE-01) |
| Test first | Cases TC-CNT01-005-S02. Unit test: each rule at its limit, one below and one above. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/policies/file-purpose.policy.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT01-005-S02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-005-BE-05 StoredFileLinkChecker

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/content/src/services/stored-file-link-checker.service.ts` (new). Test file: `backend/libs/content/src/services/stored-file-link-checker.service.spec.ts`. |
| Classes and methods | StoredFileLinkChecker: assertOwnedAccepted |
| What to do | `assertOwnedAccepted`:<br>1. Read the file of the tenant through FileStore (a file id of another tenant gives ContentNotFoundException).<br>2. State is accepted.<br>3. Purpose matches the field (a picture field accepts a picture file only). |
| Depends on | FileStore.get (LLD-EPIC-PLT-01, ST-PLT01-004-BE-04); ContentNotFoundException (ST-CNT01-001-BE-07) |
| Test first | Cases TC-CNT01-005-S01. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/services/stored-file-link-checker.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT01-005-S01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-005-BE-06 MediaAddressAdapter

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/adapters/media-address.adapter.ts` (new). Test file: `backend/libs/content/src/adapters/media-address.adapter.spec.ts`. |
| Classes and methods | MediaAddressAdapter: signedAddress |
| What to do | `signedAddress`:<br>1. Call FileAddressService.forChat for the customer of the session (an address bound to one customer and one file) and return it with its expiry.<br>2. A file that is not an accepted lesson picture of the tenant gives ContentNotFoundException; no address is made. |
| Depends on | FileAddressService.forChat (ST-CNT01-005-BE-02); ContentNotFoundException (ST-CNT01-001-BE-07) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CNT01-005. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/adapters/media-address.adapter.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-005-BE-07 LogoFileAdapter

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/content/src/adapters/logo-file.adapter.ts` (new). Test file: `backend/libs/content/src/adapters/logo-file.adapter.spec.ts`. |
| Classes and methods | LogoFileAdapter: readOwn, shortAddress |
| What to do | `readOwn`:<br>1. Read the stored file of the logo through FileStore.get for the tenant in TenantContext; a file of another tenant is not found.<br>2. Return the file reference and kind only.<br>`shortAddress`: Call FileAddressService.forTenantFile for the logo and return the short-lived address (lifetime from StorageConfig). |
| Depends on | FileStore.get (LLD-EPIC-PLT-01, ST-PLT01-004-BE-04); TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); FileAddressService.forTenantFile (ST-CNT01-005-BE-02); StorageConfig (ST-CNT01-005-BE-14) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CNT01-005. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/adapters/logo-file.adapter.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-005-BE-08 UploadModel

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/models/upload.model.ts` (new). Test file: `backend/libs/content/src/models/upload.model.spec.ts`. |
| Classes and methods | UploadModel: tableName |
| What to do | `tableName`: Describe the record of this class; extend BaseModel so that every read goes through forTenant. |
| Depends on | BaseModel (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) |
| Test first | Cases TC-CNT01-005-S01. Unit test: the record keeps its columns and every read is tenant-scoped. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/models/upload.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT01-005-S01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-005-BE-09 UploadRepository

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/content/src/repositories/upload/{contract,database,index}.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/content/src/repositories/upload/{contract,database,index}.spec.ts`. |
| Classes and methods | UploadRepository: insert, find, markSent, markChecked, expireOlderThan |
| What to do | `insert`:<br>1. Insert the row(s) for table upload; tenant_id comes from TenantContext, never from the caller; return the stored row.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, purpose, file_name, declared_type, declared_size, state (started, sent, checked, refused, expired), file_id, expires_at, result_reason, created_by<br>`find`:<br>1. Read table upload by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, purpose, file_name, declared_type, declared_size, state (started, sent, checked, refused, expired), file_id, expires_at, result_reason, created_by<br>`markSent`:<br>1. Change table upload with one conditional update (the WHERE clause holds the expected state), so that two callers at the same moment cannot both win; say how many rows changed.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, purpose, file_name, declared_type, declared_size, state (started, sent, checked, refused, expired), file_id, expires_at, result_reason, created_by<br>`markChecked`:<br>1. Change table upload with one conditional update (the WHERE clause holds the expected state), so that two callers at the same moment cannot both win; say how many rows changed.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, purpose, file_name, declared_type, declared_size, state (started, sent, checked, refused, expired), file_id, expires_at, result_reason, created_by<br>`expireOlderThan`:<br>1. Query table upload through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, purpose, file_name, declared_type, declared_size, state (started, sent, checked, refused, expired), file_id, expires_at, result_reason, created_by |
| Depends on | TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) |
| Test first | Cases TC-CNT01-005-S01. Integration test on the test database: each method with two tenants; the other tenant's rows never appear. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/repositories/upload/{contract,database,index}.ts` |
| Date rule | Compare dates and times only through the shared day helper; test with the clock at 23:00 local time and at the exact limit. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT01-005-S01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-005-BE-10 UploadExpiredException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/errors/upload-expired.exception.ts` (new). Test file: `backend/libs/content/src/errors/upload-expired.exception.spec.ts`. |
| Classes and methods | UploadExpiredException: (409) |
| What to do | 1. LLD says: (409)<br>2. Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CNT01-005. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/errors/upload-expired.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-005-BE-11 SignedFileAddressAdapter

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/infrastructure/src/adapters/signed-file-address.adapter.ts` (new). Test file: `backend/libs/infrastructure/src/adapters/signed-file-address.adapter.spec.ts`. |
| Classes and methods | SignedFileAddressAdapter: addressFor, verify |
| What to do | `addressFor`: Sign the file id, the subject id and the expiry time with HmacSigner using the key of KeyServicePort; return the address.<br>`verify`: Check the signature, the expiry time and the subject; a wrong, changed or expired address is refused with the standard error and no file detail. |
| Depends on | HmacSigner (LLD-EPIC-PLT-01, ST-PLT01-004-BE-06); KeyServicePort (LLD-EPIC-PLT-01, ST-PLT01-008-BE-04) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CNT01-005. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/infrastructure/src/adapters/signed-file-address.adapter.ts` |
| Date rule | Compare dates and times only through the shared day helper; test with the clock at 23:00 local time and at the exact limit. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-005-BE-12 ObjectAddressPort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/infrastructure/src/ports/object-address.port.ts` (new). Test file: `backend/libs/infrastructure/src/ports/object-address.port.spec.ts`. |
| Classes and methods | ObjectAddressPort: issueUpload, signDownload |
| What to do | Contract of issueUpload: input, answer and refusals as in the register of LLD section 3 (Used only by ContentFileService and FileDeliveryService; never imported by another epic.).<br>`issueUpload`: Contract of signDownload: input, answer and refusals as in the register of LLD section 3 (Used only by ContentFileService and FileDeliveryService; never imported by another epic.). |
| Depends on | ContentFileService (ST-CNT01-005-BE-01); FileDeliveryService (ST-CNT01-005-BE-03) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-CNT01-005. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/infrastructure/src/ports/object-address.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-005-BE-13 CdnObjectAddressAdapter

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/infrastructure/src/adapters/cdn-object-address.adapter.ts` (new). Test file: `backend/libs/infrastructure/src/adapters/cdn-object-address.adapter.spec.ts`. |
| Classes and methods | CdnObjectAddressAdapter: issueUpload, signDownload |
| What to do | `issueUpload`: Make a time-limited address for one object key in the quarantine place, bound to the size and the type; the key is made by the server, never by the client.<br>`signDownload`: Make a network address for the stored object that lives for a very short time; the object key never reaches the screen. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CNT01-005. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/infrastructure/src/adapters/cdn-object-address.adapter.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-005-BE-14 StorageConfig

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/config/storage.ts` (new). Test file: `backend/config/storage.spec.ts`. |
| Classes and methods | StorageConfig: purposes, addressLifetimes, videoLength |
| What to do | `purposes`:<br>1. One entry per purpose: lesson picture, question picture, vehicle picture, assistant picture, spreadsheet, picture zip, answer video; each with allowed kinds and the largest size (values (suggested), to confirm).<br>2. FilePurposePolicy.rulesFor reads this list; no number is written anywhere else (AC-SEC-CNT01-28-05).<br>`addressLifetimes`:<br>1. Seconds for a staff address, a customer chat address, a tenant file address and an upload address; short by default (values (suggested), to confirm).<br>2. FileAddressService and the adapters read these; nothing else sets a lifetime.<br>`videoLength`: One value for the longest answer video, used by FilePurposePolicy for the answer video purpose (value (suggested), to confirm). |
| Depends on | FilePurposePolicy.rulesFor (ST-CNT01-005-BE-04); FileAddressService (ST-CNT01-005-BE-02) |
| Test first | Cases TC-CNT01-005-S02. Unit test: values are read from settings, the defaults hold, a missing or bad value stops the start-up. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/config/storage.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT01-005-S02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-005-BE-15 FileController

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/file-services/src/controllers/files/file.controller.ts` (new). Test file: `backend/apps/file-services/src/controllers/files/file.controller.spec.ts`. |
| Classes and methods | FileController: createUpload, completeUpload, address |
| What to do | `createUpload`:<br>1. Route: POST /api/admin/v1/files/uploads (contract API-FIL-01).<br>2. Refusals the contract names: 400 BAD_REQUEST; 401 UNAUTHORIZED; 403 FORBIDDEN; 422 VALIDATION_FAILED; 429 RATE_LIMITED; 413 PAYLOAD_TOO_LARGE.<br>3. Call the service of the story; do no work here.<br>`completeUpload`:<br>1. Route: POST /api/admin/v1/files/uploads (contract API-FIL-01).<br>2. Refusals the contract names: 400 BAD_REQUEST; 401 UNAUTHORIZED; 403 FORBIDDEN; 422 VALIDATION_FAILED; 429 RATE_LIMITED; 413 PAYLOAD_TOO_LARGE.<br>3. Call the service of the story; do no work here.<br>`address`:<br>1. Route: POST /api/admin/v1/files/uploads (contract API-FIL-01).<br>2. Refusals the contract names: 400 BAD_REQUEST; 401 UNAUTHORIZED; 403 FORBIDDEN; 422 VALIDATION_FAILED; 429 RATE_LIMITED; 413 PAYLOAD_TOO_LARGE.<br>3. Call the service of the story; do no work here.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | CreateUploadDto (ST-CNT01-005-BE-17); CompleteUploadDto (ST-CNT01-005-BE-18); FileTransformer (ST-CNT01-005-BE-19) |
| Test first | Cases TC-CNT01-005-C01, TC-CNT01-005-C02, TC-CNT01-005-C03, TC-CNT01-005-P01, TC-CNT01-005-P02. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/apps/file-services/src/controllers/files/file.controller.ts` |
| OWASP | A01 · AC-SEC-CNT01-28-02 · Also proved here, built in another card: AC-SEC-CNT01-28-02 A lesson or stored picture of another tenant is never returned or changed (built in ST-CNT01-002-BE-04, Reuse BaseModel.forTenant (LLD-EPIC-PLT-01)) |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT01-005-C01, TC-CNT01-005-C02, TC-CNT01-005-C03, TC-CNT01-005-P01, TC-CNT01-005-P02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-005-BE-16 FileDeliveryController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/file-services/src/controllers/files/file-delivery.controller.ts` (new). Test file: `backend/apps/file-services/src/controllers/files/file-delivery.controller.spec.ts`. |
| Classes and methods | FileDeliveryController: deliver |
| What to do | `deliver`:<br>1. Route: POST /api/admin/v1/files/uploads (contract API-FIL-01).<br>2. Refusals the contract names: 400 BAD_REQUEST; 401 UNAUTHORIZED; 403 FORBIDDEN; 422 VALIDATION_FAILED; 429 RATE_LIMITED; 413 PAYLOAD_TOO_LARGE.<br>3. Call the service of the story; do no work here. |
| Depends on | CreateUploadDto (ST-CNT01-005-BE-17); CompleteUploadDto (ST-CNT01-005-BE-18); FileTransformer (ST-CNT01-005-BE-19) |
| Test first | API test (P cases): the route answers as the contract says for a good call and for each refusal it names. No case id of its own: it carries US-CNT01-005. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/apps/file-services/src/controllers/files/file-delivery.controller.ts` |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-005-BE-17 CreateUploadDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/file-services/src/dtos/files/create-upload.dto.ts` (new). Test file: `backend/apps/file-services/src/dtos/files/create-upload.dto.spec.ts`. |
| Classes and methods | CreateUploadDto: (purpose, fileName, type, size) |
| What to do | 1. LLD says: (purpose, fileName, type, size)<br>2. The fields of API-FIL-01 (name, type, required, rule):<br>3. field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for each action; a repeat returns the first result with no second effect<br>4. field purpose : lessonPicture / questionPicture / answerVideo / document / importFile / assistantPicture / vehiclePicture : required yes : Decides the allowed types and size<br>5. field fileName : string up to 120 : required yes : Plain characters only; never used as a path<br>6. field contentType : string : required yes : Checked again by content on API-FIL-02<br>7. field sizeBytes : integer : required yes : Lesson picture: JPEG or PNG up to 5 MB (open point P-11; the HF page says 2 MB)<br>8. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-CNT01-005. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/apps/file-services/src/dtos/files/create-upload.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-005-BE-18 CompleteUploadDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/file-services/src/dtos/files/complete-upload.dto.ts` (new). Test file: `backend/apps/file-services/src/dtos/files/complete-upload.dto.spec.ts`. |
| Classes and methods | CompleteUploadDto: (uploadId) |
| What to do | 1. LLD says: (uploadId)<br>2. The fields of API-FIL-01 (name, type, required, rule):<br>3. field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for each action; a repeat returns the first result with no second effect<br>4. field purpose : lessonPicture / questionPicture / answerVideo / document / importFile / assistantPicture / vehiclePicture : required yes : Decides the allowed types and size<br>5. field fileName : string up to 120 : required yes : Plain characters only; never used as a path<br>6. field contentType : string : required yes : Checked again by content on API-FIL-02<br>7. field sizeBytes : integer : required yes : Lesson picture: JPEG or PNG up to 5 MB (open point P-11; the HF page says 2 MB)<br>8. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-CNT01-005. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/apps/file-services/src/dtos/files/complete-upload.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-005-BE-19 FileTransformer

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/file-services/src/transformer/file.transformer.ts` (new). Test file: `backend/apps/file-services/src/transformer/file.transformer.spec.ts`. |
| Classes and methods | FileTransformer: toUpload, toAddress |
| What to do | `toUpload`:<br>1. Return only what the contract answers: 201 {data:{uploadId, uploadUrl, expiresAt}}; a signed, short-lived address that fits this one file<br>2. Leave out every secret and every personal field (ResponseMapper rules); no stored value is copied as it is.<br>`toAddress`:<br>1. Return only what the contract answers: 201 {data:{uploadId, uploadUrl, expiresAt}}; a signed, short-lived address that fits this one file<br>2. Leave out every secret and every personal field (ResponseMapper rules); no stored value is copied as it is. |
| Depends on | ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) |
| Test first | Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. No case id of its own: it carries US-CNT01-005. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/apps/file-services/src/transformer/file.transformer.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-005-BE-20 UploadExpiryJob

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/scheduler-job/src/jobs/upload-expiry.job.ts` (new). Test file: `backend/apps/scheduler-job/src/jobs/upload-expiry.job.spec.ts`. |
| Classes and methods | UploadExpiryJob: run |
| What to do | `run`: Registered with SchedulerJobs.register; calls ContentFileService.expireStale: uploads older than their lifetime are marked expired and their quarantine bytes removed (FileStoragePort.remove). |
| Depends on | SchedulerJobs.register (owner epic or framework; use the stand-in port until it exists); ContentFileService.expireStale (ST-CNT01-005-BE-01); FileStoragePort.remove (LLD-EPIC-PLT-01, ST-PLT01-004-BE-02) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CNT01-005. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/apps/scheduler-job/src/jobs/upload-expiry.job.ts` |
| Date rule | Compare dates and times only through the shared day helper; test with the clock at 23:00 local time and at the exact limit. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-005-BE-21 CreateUploadMigration

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/migrations/YYYYMMDDHHmm_create_upload.ts` (new). |
| Classes and methods | CreateUploadMigration: up, down |
| What to do | `up`: Create table upload_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>`down`: Drop upload_model in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Cases TC-CNT01-005-S01. Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_upload.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT01-005-S01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CNT01-005-BE-01 | AC-US-CNT01-005-01, AC-US-CNT01-005-02, AC-US-CNT01-005-04, AC-US-CNT01-005-05 | TC-CNT01-005-J01, TC-CNT01-005-J02, TC-CNT01-005-S02, TC-CNT01-005-S03 | `backend/libs/content/src/services/content-file.service.ts` | section 6, slice 5 |
| ST-CNT01-005-BE-02 | - | - | `backend/libs/content/src/services/file-address.service.ts` | section 6, slice 5 |
| ST-CNT01-005-BE-03 | - | - | `backend/libs/content/src/services/file-delivery.service.ts` | section 6, slice 5 |
| ST-CNT01-005-BE-04 | AC-US-CNT01-005-04 | TC-CNT01-005-S02 | `backend/libs/content/src/policies/file-purpose.policy.ts` | section 6, slice 5 |
| ST-CNT01-005-BE-05 | AC-US-CNT01-005-03 | TC-CNT01-005-S01 | `backend/libs/content/src/services/stored-file-link-checker.service.ts` | section 6, slice 5 |
| ST-CNT01-005-BE-06 | - | - | `backend/libs/content/src/adapters/media-address.adapter.ts` | section 6, slice 5 |
| ST-CNT01-005-BE-07 | - | - | `backend/libs/content/src/adapters/logo-file.adapter.ts` | section 6, slice 5 |
| ST-CNT01-005-BE-08 | AC-US-CNT01-005-03 | TC-CNT01-005-S01 | `backend/libs/content/src/models/upload.model.ts` | section 6, slice 5 |
| ST-CNT01-005-BE-09 | AC-US-CNT01-005-03 | TC-CNT01-005-S01 | `backend/libs/content/src/repositories/upload/{contract,database,index}.ts` | section 6, slice 5 |
| ST-CNT01-005-BE-10 | - | - | `backend/libs/content/src/errors/upload-expired.exception.ts` | section 6, slice 5 |
| ST-CNT01-005-BE-11 | - | - | `backend/libs/infrastructure/src/adapters/signed-file-address.adapter.ts` | section 6, slice 5 |
| ST-CNT01-005-BE-12 | - | - | `backend/libs/infrastructure/src/ports/object-address.port.ts` | section 6, slice 5 |
| ST-CNT01-005-BE-13 | - | - | `backend/libs/infrastructure/src/adapters/cdn-object-address.adapter.ts` | section 6, slice 5 |
| ST-CNT01-005-BE-14 | AC-US-CNT01-005-04 | TC-CNT01-005-S02 | `backend/config/storage.ts` | section 6, slice 5 |
| ST-CNT01-005-BE-15 | AC-US-CNT01-005-01, AC-US-CNT01-005-02 | TC-CNT01-005-P01, TC-CNT01-005-P02, TC-CNT01-005-C01, TC-CNT01-005-C02, TC-CNT01-005-C03 | `backend/apps/file-services/src/controllers/files/file.controller.ts` | section 6, slice 5 |
| ST-CNT01-005-BE-16 | - | - | `backend/apps/file-services/src/controllers/files/file-delivery.controller.ts` | section 6, slice 5 |
| ST-CNT01-005-BE-17 | - | - | `backend/apps/file-services/src/dtos/files/create-upload.dto.ts` | section 6, slice 5 |
| ST-CNT01-005-BE-18 | - | - | `backend/apps/file-services/src/dtos/files/complete-upload.dto.ts` | section 6, slice 5 |
| ST-CNT01-005-BE-19 | - | - | `backend/apps/file-services/src/transformer/file.transformer.ts` | section 6, slice 5 |
| ST-CNT01-005-BE-20 | - | - | `backend/apps/scheduler-job/src/jobs/upload-expiry.job.ts` | section 6, slice 5 |
| ST-CNT01-005-BE-21 | AC-US-CNT01-005-03 | TC-CNT01-005-S01 | `backend/migrations/YYYYMMDDHHmm_create_upload.ts` | section 6, slice 5 |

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
| P-3 | ObjectAddressPort, CdnObjectAddressAdapter, SignedFileAddressAdapter and a FileStore.adopt method are not in the platform register | {blue}Accept the three classes as epic-specific here (the port FileAddressPort itself is named in LLD-EPIC-CUS-06); ask the PLT-01 owner whether to add FileStore.adopt and move the three classes to the platform{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CNT-01-lessons-content-v0.1.md, the story and the pseudo-code. |
