# Sub-tasks · US-PLT01-004 · Platform checks every uploaded file, keeps it safe and detects a changed file or a changed signature

**Version 0.1** · 27 Dec 2026 · Draft for review · Built from the LLD v0.1, the story and the pseudo-code  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document lists the work of one story as small cards. Each card names the file, the class and method, what to do, what it needs, the test to write first and when it is done. The LLD reserved the IDs; this document adds the detail and does not change an ID.

| Item | Value |
|---|---|
| Story | US-PLT01-004 · Platform checks every uploaded file, keeps it safe and detects a changed file or a changed signature |
| Epic | EPIC-PLT-01 |
| Built from | LLD LLD-EPIC-PLT-01-security-baseline-v0.1.md (v0.1), slice 4; section 7a for the controls; pseudo-code folder `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code` |
| Sub-tasks | 10 cards (10 BE) |
| Criteria | 3 (3 security) |
| Test closer | ST-PLT01-004-BE-10 (see section 8) |
| Version | 0.1 |

## 2. Acceptance criteria and tests

A security criterion has one security test (`S01`, `S02`, ...). Other criteria have two tests, as the story test plan names them. Results are saved under `docs/releases/R&lt;n&gt;/sprints/S&lt;nn&gt;/test-results/security/` for security tests.

| Criterion | Epic criterion | Meaning (Given / When / Then) | Unit or API test | End-to-end or security test | Cards that make it pass |
|---|---|---|---|---|---|
| AC-US-PLT01-004-01 | AC-SEC-PLT-16 | Given a file with a wrong type (by content, not name), too large, an unsafe name or damaged, when it is uploaded, then it is refused; accepted files are stored outside the web path and served only after a permission check. | - | `TC-PLT01-004-S01` (S01) | ST-PLT01-004-BE-01, ST-PLT01-004-BE-02, ST-PLT01-004-BE-03, ST-PLT01-004-BE-04, ST-PLT01-004-BE-08, ST-PLT01-004-BE-09 |
| AC-US-PLT01-004-02 | AC-SEC-PLT-49 | Given a stored file, when it is read, then its checksum is checked and a changed file is refused. | - | `TC-PLT01-004-S02` (S02) | ST-PLT01-004-BE-04, ST-PLT01-004-BE-05, ST-PLT01-004-BE-10 |
| AC-US-PLT01-004-03 | AC-SEC-PLT-51 | Given a signed document, when it is changed after signing, then the signature check fails. | - | `TC-PLT01-004-S03` (S03) | ST-PLT01-004-BE-06, ST-PLT01-004-BE-07 |

## 3. What must exist first

There is no foundation sub-task (story number 000) in this epic. The folders, libraries and apps of the scaffold exist; the cards fill them.

| Sub-task of another story | Class | Needed by cards |
|---|---|---|
| ST-PLT01-001-BE-12 | TenantPolicyBuilder | ST-PLT01-004-BE-10 |

## 4. Work order (test first)

Step 0: **ST-PLT01-004-BE-10** writes the placeholder for each security test of this story (TC-PLT01-004-S01, TC-PLT01-004-S02, TC-PLT01-004-S03) from the Given / When / Then of the criterion. Then the cards below, each starting with its own tests.

| Order | Sub-task | Tests to write first | Then the code |
|---|---|---|---|
| 1 | ST-PLT01-004-BE-01 | TC-PLT01-004-S01 · `file-checker.service.spec.ts` | `file-checker.service.ts`: FileChecker |
| 2 | ST-PLT01-004-BE-02 | TC-PLT01-004-S01 · `file-storage.port.spec.ts` | `file-storage.port.ts`: FileStoragePort |
| 3 | ST-PLT01-004-BE-03 | TC-PLT01-004-S01 · `s3-file-storage.adapter.spec.ts` | `s3-file-storage.adapter.ts`: S3FileStorageAdapter |
| 4 | ST-PLT01-004-BE-04 | TC-PLT01-004-S01, TC-PLT01-004-S02 · `file-store.service.spec.ts` | `file-store.service.ts`: FileStore |
| 5 | ST-PLT01-004-BE-05 | TC-PLT01-004-S02 · `checksum-guard.service.spec.ts` | `checksum-guard.service.ts`: ChecksumGuard |
| 6 | ST-PLT01-004-BE-06 | TC-PLT01-004-S03 · `hmac-signer.service.spec.ts` | `hmac-signer.service.ts`: HmacSigner |
| 7 | ST-PLT01-004-BE-07 | TC-PLT01-004-S03 · `document-signer.service.spec.ts` | `document-signer.service.ts`: DocumentSigner |
| 8 | ST-PLT01-004-BE-08 | TC-PLT01-004-S01 · `download-permission.guard.spec.ts` | `download-permission.guard.ts`: DownloadPermissionGuard |
| 9 | ST-PLT01-004-BE-09 | TC-PLT01-004-S01 · `file-refused.exception.spec.ts` | `file-refused.exception.ts`: FileRefusedException |
| 10 | ST-PLT01-004-BE-10 | TC-PLT01-004-S02 · `YYYYMMDDHHmm_create_stored_file.spec.ts` | `YYYYMMDDHHmm_create_stored_file.ts`: CreateStoredFileMigration |

## 5. The sub-tasks

### ST-PLT01-004-BE-01 · FileChecker

| Row | Content |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/infrastructure/src/services/file-checker.service.ts` (new file) |
| Classes and methods | FileChecker: check · story US-PLT01-004 · contract none (platform) |
| What to do | check: 1) Read the real type from the first bytes. 2) Compare with the allowed kinds. 3) Check size, name (no path parts, no control characters) and structure (spreadsheet or image opens). 4) Refuse with FileRefusedException naming the reason. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-004-S01`; unit test `file-checker.service.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/infrastructure/src/services/file-checker.service.ts` |
| OWASP | A03 · AC-SEC-PLT-16 · Upload checked by content, size, name; stored outside the web path; served after permission check |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the security test of each criterion named in the OWASP row passes (`S` test of AC-SEC-PLT-16), and `@owasp <code> <criterion>` is in the class block of the pseudo-code. The class is not marked built before that. |

### ST-PLT01-004-BE-02 · FileStoragePort

| Row | Content |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/infrastructure/src/ports/file-storage.port.ts` (new file) |
| Classes and methods | FileStoragePort: put, get, remove · story US-PLT01-004 · contract none (platform) |
| What to do | put: 1) Make AC-SEC-PLT-16 true: Given a file with a wrong type (by content, not name), too large, an unsafe name or damaged, when it is uploaded, then it is refused; accepted files are stored outside the web path and served only after a permission check.<br>get: 1) Helper of FileStoragePort.put, FileStoragePort.remove: do the part of the work its name says, as the steps of those methods need it (LLD slice 4).<br>remove: 1) Helper of FileStoragePort.put, FileStoragePort.get: do the part of the work its name says, as the steps of those methods need it (LLD slice 4). |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-004-S01`; unit test `file-storage.port.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/infrastructure/src/ports/file-storage.port.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-004-BE-03 · S3FileStorageAdapter

| Row | Content |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/infrastructure/src/adapters/s3-file-storage.adapter.ts` (new file) |
| Classes and methods | S3FileStorageAdapter: put, get, remove · story US-PLT01-004 · contract none (platform) |
| What to do | put: 1) Make AC-SEC-PLT-16 true: Given a file with a wrong type (by content, not name), too large, an unsafe name or damaged, when it is uploaded, then it is refused; accepted files are stored outside the web path and served only after a permission check.<br>get: 1) Helper of S3FileStorageAdapter.put, S3FileStorageAdapter.remove: do the part of the work its name says, as the steps of those methods need it (LLD slice 4).<br>remove: 1) Helper of S3FileStorageAdapter.put, S3FileStorageAdapter.get: do the part of the work its name says, as the steps of those methods need it (LLD slice 4). |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-004-S01`; unit test `s3-file-storage.adapter.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/infrastructure/src/adapters/s3-file-storage.adapter.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-004-BE-04 · FileStore

| Row | Content |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/infrastructure/src/services/file-store.service.ts` (new file) |
| Classes and methods | FileStore: put, get · story US-PLT01-004 · contract none (platform) |
| What to do | put: 1) Make the control true (A08 AC-SEC-PLT-49): Stored file checksum checked on read<br>get: 1) Make AC-SEC-PLT-16 true: Given a file with a wrong type (by content, not name), too large, an unsafe name or damaged, when it is uploaded, then it is refused; accepted files are stored outside the web path and served only after a permission check. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-004-S01`, `TC-PLT01-004-S02`; unit test `file-store.service.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/infrastructure/src/services/file-store.service.ts` |
| OWASP | A08 · AC-SEC-PLT-49 · Stored file checksum checked on read |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the security test of each criterion named in the OWASP row passes (`S` test of AC-SEC-PLT-49), and `@owasp <code> <criterion>` is in the class block of the pseudo-code. The class is not marked built before that. |

### ST-PLT01-004-BE-05 · ChecksumGuard

| Row | Content |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/infrastructure/src/services/checksum-guard.service.ts` (new file) |
| Classes and methods | ChecksumGuard: compute, verify · story US-PLT01-004 · contract none (platform) |
| What to do | compute: 1) Make AC-SEC-PLT-49 true: Given a stored file, when it is read, then its checksum is checked and a changed file is refused.<br>verify: 1) Helper of ChecksumGuard.compute: do the part of the work its name says, as the steps of those methods need it (LLD slice 4). |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-004-S02`; unit test `checksum-guard.service.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/infrastructure/src/services/checksum-guard.service.ts` |
| Branch table | answer classes 401 (no valid session), 403 (no right), 500 (a check fails: refuse, fail closed), network (no outside call here: not applicable unless the card calls one), late call (arrives after the end of the session or limit); one case each inside TC-PLT01-004-S02 |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-004-BE-06 · HmacSigner

| Row | Content |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/common/src/services/hmac-signer.service.ts` (new file) |
| Classes and methods | HmacSigner: sign, verify · story US-PLT01-004 · contract none (platform) |
| What to do | sign: 1) Make the control true (A08 AC-SEC-PLT-51): Signed document changed after signing fails the check<br>verify: 1) Helper of HmacSigner.sign: do the part of the work its name says, as the steps of those methods need it (LLD slice 4). |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-004-S03`; unit test `hmac-signer.service.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/common/src/services/hmac-signer.service.ts` |
| OWASP | A08 · AC-SEC-PLT-51 · Signed document changed after signing fails the check |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the security test of each criterion named in the OWASP row passes (`S` test of AC-SEC-PLT-51), and `@owasp <code> <criterion>` is in the class block of the pseudo-code. The class is not marked built before that. |

### ST-PLT01-004-BE-07 · DocumentSigner

| Row | Content |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/certificates/src/services/document-signer.service.ts` (new file) |
| Classes and methods | DocumentSigner: sign, verify · story US-PLT01-004 · contract none (platform) |
| What to do | sign: 1) Make AC-SEC-PLT-51 true: Given a signed document, when it is changed after signing, then the signature check fails.<br>verify: 1) Helper of DocumentSigner.sign: do the part of the work its name says, as the steps of those methods need it (LLD slice 4). |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-004-S03`; unit test `document-signer.service.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/certificates/src/services/document-signer.service.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-004-BE-08 · DownloadPermissionGuard

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `backend/apps/file-services/src/guards/download-permission.guard.ts` (new file) |
| Classes and methods | DownloadPermissionGuard: canActivate · story US-PLT01-004 · contract none (platform) |
| What to do | canActivate: 1) Make AC-SEC-PLT-16 true: Given a file with a wrong type (by content, not name), too large, an unsafe name or damaged, when it is uploaded, then it is refused; accepted files are stored outside the web path and served only after a permission check. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-004-S01`; unit test `download-permission.guard.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/apps/file-services/src/guards/download-permission.guard.ts` |
| Branch table | answer classes 401 (no valid session), 403 (no right), 500 (a check fails: refuse, fail closed), network (no outside call here: not applicable unless the card calls one), late call (arrives after the end of the session or limit); one case each inside TC-PLT01-004-S01 |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-004-BE-09 · FileRefusedException

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `backend/libs/infrastructure/src/errors/file-refused.exception.ts` (new file) |
| Classes and methods | FileRefusedException: (422 or 409) · story US-PLT01-004 · contract none (platform) |
| What to do | 1) Make AC-SEC-PLT-16 true: Given a file with a wrong type (by content, not name), too large, an unsafe name or damaged, when it is uploaded, then it is refused; accepted files are stored outside the web path and served only after a permission check. 2) Build the standard error body (code, message, requestId, fields) without internal detail; the status code is the one named in the LLD. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-004-S01`; unit test `file-refused.exception.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/infrastructure/src/errors/file-refused.exception.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-004-BE-10 · CreateStoredFileMigration

| Row | Content |
|---|---|
| Relative size | Medium |
| Files | `backend/migrations/YYYYMMDDHHmm_create_stored_file.ts` (new file) |
| Classes and methods | CreateStoredFileMigration: up, down · story US-PLT01-004 · contract none (platform) |
| What to do | up: 1) Create table stored_file (owner libs/infrastructure): id, tenant_id, storage_key, kind, size, checksum, created_at. Rule: The database holds the reference, never the bytes (B17) 2) Add the tenant row-level policy with TenantPolicyBuilder.apply for stored_file when it has a tenant column. 3) Make AC-SEC-PLT-49 true: Given a stored file, when it is read, then its checksum is checked and a changed file is refused.<br>down: 1) Drop table stored_file (the reverse of up, in the reverse order). |
| Depends on | ST-PLT01-001-BE-12 (TenantPolicyBuilder.apply) |
| Test first | `TC-PLT01-004-S02`; unit test `YYYYMMDDHHmm_create_stored_file.spec.ts` beside the class; this card also writes the placeholders of all security tests of the story first |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_stored_file.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. All security tests of the story (TC-PLT01-004-S01, TC-PLT01-004-S02, TC-PLT01-004-S03) are real and saved under `docs/releases/R&lt;n&gt;/sprints/S&lt;nn&gt;/test-results/security/`. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-PLT01-004-BE-01 | AC-US-PLT01-004-01 (AC-SEC-PLT-16) | TC-PLT01-004-S01 | `backend/libs/infrastructure/src/services/file-checker.service.ts` | EPIC-PLT-01 section 6, slice 4, section 7a |
| ST-PLT01-004-BE-02 | AC-US-PLT01-004-01 (AC-SEC-PLT-16) | TC-PLT01-004-S01 | `backend/libs/infrastructure/src/ports/file-storage.port.ts` | EPIC-PLT-01 section 6, slice 4 |
| ST-PLT01-004-BE-03 | AC-US-PLT01-004-01 (AC-SEC-PLT-16) | TC-PLT01-004-S01 | `backend/libs/infrastructure/src/adapters/s3-file-storage.adapter.ts` | EPIC-PLT-01 section 6, slice 4 |
| ST-PLT01-004-BE-04 | AC-US-PLT01-004-01, AC-US-PLT01-004-02 (AC-SEC-PLT-16, AC-SEC-PLT-49) | TC-PLT01-004-S01, TC-PLT01-004-S02 | `backend/libs/infrastructure/src/services/file-store.service.ts` | EPIC-PLT-01 section 6, slice 4, section 7a |
| ST-PLT01-004-BE-05 | AC-US-PLT01-004-02 (AC-SEC-PLT-49) | TC-PLT01-004-S02 | `backend/libs/infrastructure/src/services/checksum-guard.service.ts` | EPIC-PLT-01 section 6, slice 4 |
| ST-PLT01-004-BE-06 | AC-US-PLT01-004-03 (AC-SEC-PLT-51) | TC-PLT01-004-S03 | `backend/libs/common/src/services/hmac-signer.service.ts` | EPIC-PLT-01 section 6, slice 4, section 7a |
| ST-PLT01-004-BE-07 | AC-US-PLT01-004-03 (AC-SEC-PLT-51) | TC-PLT01-004-S03 | `backend/libs/certificates/src/services/document-signer.service.ts` | EPIC-PLT-01 section 6, slice 4 |
| ST-PLT01-004-BE-08 | AC-US-PLT01-004-01 (AC-SEC-PLT-16) | TC-PLT01-004-S01 | `backend/apps/file-services/src/guards/download-permission.guard.ts` | EPIC-PLT-01 section 6, slice 4 |
| ST-PLT01-004-BE-09 | AC-US-PLT01-004-01 (AC-SEC-PLT-16) | TC-PLT01-004-S01 | `backend/libs/infrastructure/src/errors/file-refused.exception.ts` | EPIC-PLT-01 section 6, slice 4 |
| ST-PLT01-004-BE-10 | AC-US-PLT01-004-02 (AC-SEC-PLT-49) | TC-PLT01-004-S02 | `backend/migrations/YYYYMMDDHHmm_create_stored_file.ts` | EPIC-PLT-01 section 6, slice 4 |

## 7. Rules for the developer

1. Start from the copied pseudo-code (`/prd` copies it into the source folder one story at a time; never overwrite an existing file).
2. Write the test first and see it fail for the right reason. A test not yet written is `it.todo`.
3. Keep each class within 250 lines and each method within 30 lines.
4. Update the LLD and the pseudo-code in the same piece of work as the code; raise the LLD version; the old version goes to `archive/`.
5. `@status` goes `pseudo`, then `elaborated`, then `built` (tested and merged). A control class is not `built` before its security test passes.
6. No secret, token, password or personal value in a log line, a test file or a message.
7. Call a platform class instead of writing the check again; settings come from `config/` only.

## 8. Open points

| Point | Suggested answer | Decision made |
|---|---|---|
| The LLD reserves no separate test-pack sub-task for this story | {blue}ST-PLT01-004-BE-10 closes the story tests: it writes the security test placeholders first and saves the results{/blue} | |
| Relative sizes are a first view | {blue}Check sizes at sprint planning; hours come from the estimate allowance, never from this document{/blue} | |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| 0.1 | 27 Dec 2026 | First draft from LLD v0.1 and the pseudo-code |
