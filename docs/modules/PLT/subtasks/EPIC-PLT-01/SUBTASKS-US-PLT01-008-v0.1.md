# Sub-tasks · US-PLT01-008 · Platform stores secrets as salted hashes and makes every token from a secure random source

**Version 0.1** · 27 Dec 2026 · Draft for review · Built from the LLD v0.1, the story and the pseudo-code  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document lists the work of one story as small cards. Each card names the file, the class and method, what to do, what it needs, the test to write first and when it is done. The LLD reserved the IDs; this document adds the detail and does not change an ID.

| Item | Value |
|---|---|
| Story | US-PLT01-008 · Platform stores secrets as salted hashes and makes every token from a secure random source |
| Epic | EPIC-PLT-01 |
| Built from | LLD LLD-EPIC-PLT-01-security-baseline-v0.1.md (v0.1), slice 8; section 7a for the controls; pseudo-code folder `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code` |
| Sub-tasks | 10 cards (9 BE, 1 IN) |
| Criteria | 2 (2 security) |
| Test closer | ST-PLT01-008-IN-01 (see section 8) |
| Version | 0.1 |

## 2. Acceptance criteria and tests

A security criterion has one security test (`S01`, `S02`, ...). Other criteria have two tests, as the story test plan names them. Results are saved under `docs/releases/R&lt;n&gt;/sprints/S&lt;nn&gt;/test-results/security/` for security tests.

| Criterion | Epic criterion | Meaning (Given / When / Then) | Unit or API test | End-to-end or security test | Cards that make it pass |
|---|---|---|---|---|---|
| AC-US-PLT01-008-01 | AC-SEC-PLT-08 | Given the database after a password or token is saved, when the stored value is read, then it is a salted hash, never the original. | - | `TC-PLT01-008-S01` (S01) | ST-PLT01-008-BE-02, ST-PLT01-008-BE-03, ST-PLT01-008-BE-04, ST-PLT01-008-BE-05, ST-PLT01-008-BE-06, ST-PLT01-008-BE-07, ST-PLT01-008-BE-08, ST-PLT01-008-BE-09 |
| AC-US-PLT01-008-02 | AC-SEC-PLT-12 | Given a token, session value, reset link or one-time value, when it is created, then it comes from the platform's cryptographically secure random source and is long enough to be guessed only by chance; a non-secure random call in security code is refused by the static rule. | - | `TC-PLT01-008-S02` (S02) | ST-PLT01-008-BE-01, ST-PLT01-008-BE-03, ST-PLT01-008-IN-01 |

## 3. What must exist first

There is no foundation sub-task (story number 000) in this epic. The folders, libraries and apps of the scaffold exist; the cards fill them.

| Sub-task of another story | Class | Needed by cards |
|---|---|---|
| ST-PLT01-001-BE-12 | TenantPolicyBuilder | ST-PLT01-008-BE-09 |

## 4. Work order (test first)

Step 0: **ST-PLT01-008-IN-01** writes the placeholder for each security test of this story (TC-PLT01-008-S01, TC-PLT01-008-S02) from the Given / When / Then of the criterion. Then the cards below, each starting with its own tests.

| Order | Sub-task | Tests to write first | Then the code |
|---|---|---|---|
| 1 | ST-PLT01-008-BE-01 | TC-PLT01-008-S02 · `secure-random.service.spec.ts` | `secure-random.service.ts`: SecureRandom |
| 2 | ST-PLT01-008-BE-02 | TC-PLT01-008-S01 · `password-hasher.service.spec.ts` | `password-hasher.service.ts`: PasswordHasher |
| 3 | ST-PLT01-008-BE-04 | TC-PLT01-008-S01 · `key-service.port.spec.ts` | `key-service.port.ts`: KeyServicePort |
| 4 | ST-PLT01-008-BE-03 | TC-PLT01-008-S01, TC-PLT01-008-S02 · `token-factory.service.spec.ts` | `token-factory.service.ts`: TokenFactory |
| 5 | ST-PLT01-008-BE-05 | TC-PLT01-008-S01 · `kms-key-service.adapter.spec.ts` | `kms-key-service.adapter.ts`: KmsKeyServiceAdapter |
| 6 | ST-PLT01-008-BE-06 | TC-PLT01-008-S01 · `credential.model.spec.ts` | `credential.model.ts`: Credential |
| 7 | ST-PLT01-008-BE-07 | TC-PLT01-008-S01 · `contract.spec.ts` | `contract.ts`: CredentialRepository |
| 8 | ST-PLT01-008-BE-08 | TC-PLT01-008-S01 · `hashing-failed.exception.spec.ts` | `hashing-failed.exception.ts`: HashingFailedException |
| 9 | ST-PLT01-008-BE-09 | TC-PLT01-008-S01 · `YYYYMMDDHHmm_create_credential.spec.ts` | `YYYYMMDDHHmm_create_credential.ts`: CreateCredentialMigration |
| 10 | ST-PLT01-008-IN-01 | TC-PLT01-008-S02 | `random-rules.yml`: SemgrepRandomRules |

## 5. The sub-tasks

### ST-PLT01-008-BE-01 · SecureRandom

| Row | Content |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/common/src/services/secure-random.service.ts` (new file) |
| Classes and methods | SecureRandom: bytes, token, digits · story US-PLT01-008 · contract none (platform) |
| What to do | bytes: 1) Make AC-SEC-PLT-12 true: Given a token, session value, reset link or one-time value, when it is created, then it comes from the platform's cryptographically secure random source and is long enough to be guessed only by chance ...<br>token: 1) Helper of SecureRandom.bytes, SecureRandom.digits: do the part of the work its name says, as the steps of those methods need it (LLD slice 8).<br>digits: 1) Helper of SecureRandom.bytes, SecureRandom.token: do the part of the work its name says, as the steps of those methods need it (LLD slice 8). |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-008-S02`; unit test `secure-random.service.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/common/src/services/secure-random.service.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-008-BE-02 · PasswordHasher

| Row | Content |
|---|---|
| Relative size | Large |
| Files | `backend/libs/common/src/services/password-hasher.service.ts` (new file) |
| Classes and methods | PasswordHasher: hash, verify, needsRehash, verifyDummy · story US-PLT01-008 · contract none (platform) |
| What to do | hash: 1) Make a salt with SecureRandom.bytes. 2) Hash with argon2id and the stated cost. 3) Return the encoded hash with the algorithm name. verifyDummy spends the same time for an unknown account.<br>verify: 1) Helper of PasswordHasher.hash, PasswordHasher.needsRehash, PasswordHasher.verifyDummy: do the part of the work its name says, as the steps of those methods need it (LLD slice 8).<br>needsRehash: 1) Helper of PasswordHasher.hash, PasswordHasher.verify, PasswordHasher.verifyDummy: do the part of the work its name says, as the steps of those methods need it (LLD slice 8).<br>verifyDummy: 1) Helper of PasswordHasher.hash, PasswordHasher.verify, PasswordHasher.needsRehash: do the part of the work its name says, as the steps of those methods need it (LLD slice 8). |
| Depends on | ST-PLT01-008-BE-01 (SecureRandom.bytes) |
| Test first | `TC-PLT01-008-S01`; unit test `password-hasher.service.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/common/src/services/password-hasher.service.ts` |
| OWASP | A02 · AC-SEC-PLT-08 · Passwords and tokens stored only as salted hashes |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the security test of each criterion named in the OWASP row passes (`S` test of AC-SEC-PLT-08), and `@owasp <code> <criterion>` is in the class block of the pseudo-code. The class is not marked built before that. |

### ST-PLT01-008-BE-03 · TokenFactory

| Row | Content |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/common/src/services/token-factory.service.ts` (new file) |
| Classes and methods | TokenFactory: create, hashForStore · story US-PLT01-008 · contract none (platform) |
| What to do | create: 1) SecureRandom.token with at least 32 bytes. 2) Return the value to the caller once. 3 hashForStore gives the stored form (fast keyed hash, because the value is already random).<br>hashForStore: 1) Make AC-SEC-PLT-08 true: Given the database after a password or token is saved, when the stored value is read, then it is a salted hash, never the original. |
| Depends on | ST-PLT01-008-BE-01 (SecureRandom.token); ST-PLT01-008-BE-04 (KeyServicePort.getKey) |
| Test first | `TC-PLT01-008-S01`, `TC-PLT01-008-S02`; unit test `token-factory.service.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/common/src/services/token-factory.service.ts` |
| OWASP | A02 · AC-SEC-PLT-12 · All tokens from the secure random source; weak random fails the build |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the security test of each criterion named in the OWASP row passes (`S` test of AC-SEC-PLT-12), and `@owasp <code> <criterion>` is in the class block of the pseudo-code. The class is not marked built before that. |

### ST-PLT01-008-BE-04 · KeyServicePort

| Row | Content |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/infrastructure/src/ports/key-service.port.ts` (new file) |
| Classes and methods | KeyServicePort: getKey, currentKeyId · story US-PLT01-008 · contract none (platform) |
| What to do | getKey: 1) Make AC-SEC-PLT-08 true: Given the database after a password or token is saved, when the stored value is read, then it is a salted hash, never the original.<br>currentKeyId: 1) Helper of KeyServicePort.getKey: do the part of the work its name says, as the steps of those methods need it (LLD slice 8). |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-008-S01`; unit test `key-service.port.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/infrastructure/src/ports/key-service.port.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-008-BE-05 · KmsKeyServiceAdapter

| Row | Content |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/infrastructure/src/adapters/kms-key-service.adapter.ts` (new file) |
| Classes and methods | KmsKeyServiceAdapter: getKey, currentKeyId · story US-PLT01-008 · contract none (platform) |
| What to do | getKey: 1) Make AC-SEC-PLT-08 true: Given the database after a password or token is saved, when the stored value is read, then it is a salted hash, never the original.<br>currentKeyId: 1) Helper of KmsKeyServiceAdapter.getKey: do the part of the work its name says, as the steps of those methods need it (LLD slice 8). |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-008-S01`; unit test `kms-key-service.adapter.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/infrastructure/src/adapters/kms-key-service.adapter.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-008-BE-06 · Credential

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `backend/libs/identity/src/models/credential.model.ts` (new file) |
| Classes and methods | Credential: (model) · story US-PLT01-008 · contract none (platform) |
| What to do | 1) Make AC-SEC-PLT-08 true: Given the database after a password or token is saved, when the stored value is read, then it is a salted hash, never the original. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-008-S01`; unit test `credential.model.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/identity/src/models/credential.model.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-008-BE-07 · CredentialRepository

| Row | Content |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/identity/src/repositories/credential/contract.ts` (new file) |
| Classes and methods | CredentialRepository: save, findByOwner · story US-PLT01-008 · contract none (platform) |
| What to do | save: 1) Make AC-SEC-PLT-08 true: Given the database after a password or token is saved, when the stored value is read, then it is a salted hash, never the original.<br>findByOwner: 1) Helper of CredentialRepository.save: do the part of the work its name says, as the steps of those methods need it (LLD slice 8). |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-008-S01`; unit test `contract.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/identity/src/repositories/credential/contract.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-008-BE-08 · HashingFailedException

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `backend/libs/common/src/errors/hashing-failed.exception.ts` (new file) |
| Classes and methods | HashingFailedException: (refusal) · story US-PLT01-008 · contract none (platform) |
| What to do | 1) Make AC-SEC-PLT-08 true: Given the database after a password or token is saved, when the stored value is read, then it is a salted hash, never the original. 2) Build the standard error body (code, message, requestId, fields) without internal detail; the status code is the one named in the LLD. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-008-S01`; unit test `hashing-failed.exception.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/common/src/errors/hashing-failed.exception.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-008-BE-09 · CreateCredentialMigration

| Row | Content |
|---|---|
| Relative size | Medium |
| Files | `backend/migrations/YYYYMMDDHHmm_create_credential.ts` (new file) |
| Classes and methods | CreateCredentialMigration: up, down · story US-PLT01-008 · contract none (platform) |
| What to do | up: 1) Create table credential (owner libs/identity): id, tenant_id, owner_id, kind, hash, algorithm, created_at. Rule: Password and token hashes only; never the original 2) Add the tenant row-level policy with TenantPolicyBuilder.apply for credential when it has a tenant column. 3) Make AC-SEC-PLT-08 true: Given the database after a password or token is saved, when the stored value is read, then it is a salted hash, never the original.<br>down: 1) Drop table credential (the reverse of up, in the reverse order). |
| Depends on | ST-PLT01-001-BE-12 (TenantPolicyBuilder.apply) |
| Test first | `TC-PLT01-008-S01`; unit test `YYYYMMDDHHmm_create_credential.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_credential.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-008-IN-01 · SemgrepRandomRules

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `infra/semgrep/random-rules.yml` (new file) |
| Classes and methods | SemgrepRandomRules: noWeakRandom · story US-PLT01-008 · contract none (platform) |
| What to do | noWeakRandom: 1) Make AC-SEC-PLT-12 true: Given a token, session value, reset link or one-time value, when it is created, then it comes from the platform's cryptographically secure random source and is long enough to be guessed only by chance ... |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-008-S02`; evidence is the pipeline or configuration check named in the story test plan, saved as a report; this card also writes the placeholders of all security tests of the story first |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/infra/semgrep/random-rules.yml` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. All security tests of the story (TC-PLT01-008-S01, TC-PLT01-008-S02) are real and saved under `docs/releases/R&lt;n&gt;/sprints/S&lt;nn&gt;/test-results/security/`. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-PLT01-008-BE-01 | AC-US-PLT01-008-02 (AC-SEC-PLT-12) | TC-PLT01-008-S02 | `backend/libs/common/src/services/secure-random.service.ts` | EPIC-PLT-01 section 6, slice 8 |
| ST-PLT01-008-BE-02 | AC-US-PLT01-008-01 (AC-SEC-PLT-08) | TC-PLT01-008-S01 | `backend/libs/common/src/services/password-hasher.service.ts` | EPIC-PLT-01 section 6, slice 8, section 7a |
| ST-PLT01-008-BE-03 | AC-US-PLT01-008-01, AC-US-PLT01-008-02 (AC-SEC-PLT-08, AC-SEC-PLT-12) | TC-PLT01-008-S01, TC-PLT01-008-S02 | `backend/libs/common/src/services/token-factory.service.ts` | EPIC-PLT-01 section 6, slice 8, section 7a |
| ST-PLT01-008-BE-04 | AC-US-PLT01-008-01 (AC-SEC-PLT-08) | TC-PLT01-008-S01 | `backend/libs/infrastructure/src/ports/key-service.port.ts` | EPIC-PLT-01 section 6, slice 8 |
| ST-PLT01-008-BE-05 | AC-US-PLT01-008-01 (AC-SEC-PLT-08) | TC-PLT01-008-S01 | `backend/libs/infrastructure/src/adapters/kms-key-service.adapter.ts` | EPIC-PLT-01 section 6, slice 8 |
| ST-PLT01-008-BE-06 | AC-US-PLT01-008-01 (AC-SEC-PLT-08) | TC-PLT01-008-S01 | `backend/libs/identity/src/models/credential.model.ts` | EPIC-PLT-01 section 6, slice 8 |
| ST-PLT01-008-BE-07 | AC-US-PLT01-008-01 (AC-SEC-PLT-08) | TC-PLT01-008-S01 | `backend/libs/identity/src/repositories/credential/contract.ts` | EPIC-PLT-01 section 6, slice 8 |
| ST-PLT01-008-BE-08 | AC-US-PLT01-008-01 (AC-SEC-PLT-08) | TC-PLT01-008-S01 | `backend/libs/common/src/errors/hashing-failed.exception.ts` | EPIC-PLT-01 section 6, slice 8 |
| ST-PLT01-008-BE-09 | AC-US-PLT01-008-01 (AC-SEC-PLT-08) | TC-PLT01-008-S01 | `backend/migrations/YYYYMMDDHHmm_create_credential.ts` | EPIC-PLT-01 section 6, slice 8 |
| ST-PLT01-008-IN-01 | AC-US-PLT01-008-02 (AC-SEC-PLT-12) | TC-PLT01-008-S02 | `infra/semgrep/random-rules.yml` | EPIC-PLT-01 section 6, slice 8 |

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
| The LLD reserves no separate test-pack sub-task for this story | {blue}ST-PLT01-008-IN-01 closes the story tests: it writes the security test placeholders first and saves the results{/blue} | |
| Relative sizes are a first view | {blue}Check sizes at sprint planning; hours come from the estimate allowance, never from this document{/blue} | |
| Pipeline, infrastructure and rule files are placed by the later step create-ci-cd | {blue}Keep the paths of the LLD until that step confirms them{/blue} | |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| 0.1 | 27 Dec 2026 | First draft from LLD v0.1 and the pseudo-code |
