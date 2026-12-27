# Sub-tasks · US-PLT01-014 · Platform starts only with valid secure settings and runs with encryption and least rights

**Version 0.1** · 27 Dec 2026 · Draft for review · Built from the LLD v0.1, the story and the pseudo-code  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document lists the work of one story as small cards. Each card names the file, the class and method, what to do, what it needs, the test to write first and when it is done. The LLD reserved the IDs; this document adds the detail and does not change an ID.

| Item | Value |
|---|---|
| Story | US-PLT01-014 · Platform starts only with valid secure settings and runs with encryption and least rights |
| Epic | EPIC-PLT-01 |
| Built from | LLD LLD-EPIC-PLT-01-security-baseline-v0.1.md (v0.1), slice 14; section 7a for the controls; pseudo-code folder `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code` |
| Sub-tasks | 11 cards (6 BE, 5 IN) |
| Criteria | 6 (6 security) |
| Test closer | ST-PLT01-014-IN-05 (see section 8) |
| Version | 0.1 |

## 2. Acceptance criteria and tests

A security criterion has one security test (`S01`, `S02`, ...). Other criteria have two tests, as the story test plan names them. Results are saved under `docs/releases/R&lt;n&gt;/sprints/S&lt;nn&gt;/test-results/security/` for security tests.

| Criterion | Epic criterion | Meaning (Given / When / Then) | Unit or API test | End-to-end or security test | Cards that make it pass |
|---|---|---|---|---|---|
| AC-US-PLT01-014-01 | AC-SEC-PLT-06 | Given any request over plain HTTP, when it reaches the entry point, then it is redirected or refused; secure transport settings are on for the database, cache and outside calls. | - | `TC-PLT01-014-S01` (S01) | ST-PLT01-014-BE-03, ST-PLT01-014-BE-05, ST-PLT01-014-IN-01 |
| AC-US-PLT01-014-02 | AC-SEC-PLT-07 | Given stored business data, files and backups, when the storage settings are read, then encryption at rest is on and keys are held in a key service. | - | `TC-PLT01-014-S02` (S02) | ST-PLT01-014-IN-02 |
| AC-US-PLT01-014-03 | AC-SEC-PLT-29 | Given the production configuration, when it is inspected, then there are no default credentials and no debug or documentation endpoints. | - | `TC-PLT01-014-S03` (S03) | ST-PLT01-014-BE-04, ST-PLT01-014-BE-05, ST-PLT01-014-IN-05 |
| AC-US-PLT01-014-04 | AC-SEC-PLT-31 | Given the repository, when it is searched, then no production value is stored; each environment reads its own settings. | - | `TC-PLT01-014-S04` (S04) | ST-PLT01-014-BE-02, ST-PLT01-014-IN-05 |
| AC-US-PLT01-014-05 | AC-SEC-PLT-32 | Given a running service or container, when its settings are read, then it does not run as the administrator user and holds only the cloud permissions it needs (no wildcard permissions). | - | `TC-PLT01-014-S05` (S05) | ST-PLT01-014-IN-03, ST-PLT01-014-IN-04 |
| AC-US-PLT01-014-06 | AC-SEC-PLT-33 | Given a service or command-line tool started with a required setting missing or invalid, when it starts, then it refuses to start and names the setting; and given a security duration, threshold or cookie flag, when code needs it, then it reads it from typed central configuration, never from a number or flag written in the code. | - | `TC-PLT01-014-S06` (S06) | ST-PLT01-014-BE-01, ST-PLT01-014-BE-02, ST-PLT01-014-BE-04, ST-PLT01-014-BE-06 |

## 3. What must exist first

There is no foundation sub-task (story number 000) in this epic. The folders, libraries and apps of the scaffold exist; the cards fill them.

No card of this story calls a class of another story of this epic.

## 4. Work order (test first)

Step 0: **ST-PLT01-014-IN-05** writes the placeholder for each security test of this story (TC-PLT01-014-S01, TC-PLT01-014-S02, TC-PLT01-014-S03, TC-PLT01-014-S04, TC-PLT01-014-S05, TC-PLT01-014-S06) from the Given / When / Then of the criterion. Then the cards below, each starting with its own tests.

| Order | Sub-task | Tests to write first | Then the code |
|---|---|---|---|
| 1 | ST-PLT01-014-BE-01 | TC-PLT01-014-S06 · `security.spec.ts` | `security.ts`: SecurityConfig |
| 2 | ST-PLT01-014-BE-02 | TC-PLT01-014-S04, TC-PLT01-014-S06 · `env.spec.ts` | `env.ts`: EnvSchema |
| 3 | ST-PLT01-014-BE-03 | TC-PLT01-014-S01 · `database.spec.ts` | `database.ts`: DatabaseTlsConfig |
| 4 | ST-PLT01-014-BE-04 | TC-PLT01-014-S06, TC-PLT01-014-S03 · `startup-check.service.spec.ts` | `startup-check.service.ts`: StartupCheck |
| 5 | ST-PLT01-014-BE-05 | TC-PLT01-014-S01, TC-PLT01-014-S03 · `secure-bootstrap.service.spec.ts` | `secure-bootstrap.service.ts`: SecureBootstrap |
| 6 | ST-PLT01-014-BE-06 | TC-PLT01-014-S06 · `config-invalid.exception.spec.ts` | `config-invalid.exception.ts`: ConfigInvalidException |
| 7 | ST-PLT01-014-IN-01 | TC-PLT01-014-S01 | `edge-tls.tf`: TlsBaseline |
| 8 | ST-PLT01-014-IN-02 | TC-PLT01-014-S02 | `encryption.tf`: EncryptionBaseline |
| 9 | ST-PLT01-014-IN-03 | TC-PLT01-014-S05 | `task-roles.tf`: LeastPrivilegeRoles |
| 10 | ST-PLT01-014-IN-04 | TC-PLT01-014-S05 | `Dockerfile.base`: ContainerBaseline |
| 11 | ST-PLT01-014-IN-05 | TC-PLT01-014-S03, TC-PLT01-014-S04 | `check-environment.cjs`: EnvironmentChecklist |

## 5. The sub-tasks

### ST-PLT01-014-BE-01 · SecurityConfig

| Row | Content |
|---|---|
| Relative size | Large |
| Files | `backend/config/security.ts` (new file) |
| Classes and methods | SecurityConfig: lockout, session, cookie, limits, retry · story US-PLT01-014 · contract none (platform) |
| What to do | lockout: 1) Helper of SecurityConfig.session, SecurityConfig.cookie, SecurityConfig.limits, SecurityConfig.retry: do the part of the work its name says, as the steps of those methods need it (LLD slice 14).<br>session: 1) Make the control true (A05 AC-SEC-PLT-33): Start refused when a setting is missing or invalid; durations and flags from one place<br>cookie: 1) Helper of SecurityConfig.lockout, SecurityConfig.session, SecurityConfig.limits, SecurityConfig.retry: do the part of the work its name says, as the steps of those methods need it (LLD slice 14).<br>limits: 1) Helper of SecurityConfig.lockout, SecurityConfig.session, SecurityConfig.cookie, SecurityConfig.retry: do the part of the work its name says, as the steps of those methods need it (LLD slice 14).<br>retry: 1) Helper of SecurityConfig.lockout, SecurityConfig.session, SecurityConfig.cookie, SecurityConfig.limits: do the part of the work its name says, as the steps of those methods need it (LLD slice 14). |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-014-S06`; unit test `security.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/config/security.ts` |
| OWASP | A05 · AC-SEC-PLT-33 · Start refused when a setting is missing or invalid; durations and flags from one place |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the security test of each criterion named in the OWASP row passes (`S` test of AC-SEC-PLT-33), and `@owasp <code> <criterion>` is in the class block of the pseudo-code. The class is not marked built before that. |

### ST-PLT01-014-BE-02 · EnvSchema

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `backend/config/env.ts` (new file) |
| Classes and methods | EnvSchema: parse · story US-PLT01-014 · contract none (platform) |
| What to do | parse: 1) Make the control true (A05 AC-SEC-PLT-31): No production value in the repository; each environment reads its own settings |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-014-S04`, `TC-PLT01-014-S06`; unit test `env.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/config/env.ts` |
| OWASP | A05 · AC-SEC-PLT-31 · No production value in the repository; each environment reads its own settings |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the security test of each criterion named in the OWASP row passes (`S` test of AC-SEC-PLT-31), and `@owasp <code> <criterion>` is in the class block of the pseudo-code. The class is not marked built before that. |

### ST-PLT01-014-BE-03 · DatabaseTlsConfig

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `backend/config/database.ts` (new file) |
| Classes and methods | DatabaseTlsConfig: options · story US-PLT01-014 · contract none (platform) |
| What to do | options: 1) Make AC-SEC-PLT-06 true: Given any request over plain HTTP, when it reaches the entry point, then it is redirected or refused; secure transport settings are on for the database, cache and outside calls. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-014-S01`; unit test `database.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/config/database.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-014-BE-04 · StartupCheck

| Row | Content |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/core/src/services/startup-check.service.ts` (new file) |
| Classes and methods | StartupCheck: run · story US-PLT01-014 · contract none (platform) |
| What to do | run: 1) Load typed configuration (EnvSchema.parse). 2) Check each required value and each security duration, threshold and cookie flag. 3) In production check: no default credential, documentation and debug off, secure transport on. 4) On the first failure stop the start with a message that names the setting (not its value). |
| Depends on | ST-PLT01-014-BE-02 (EnvSchema.parse) |
| Test first | `TC-PLT01-014-S06`, `TC-PLT01-014-S03`; unit test `startup-check.service.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/core/src/services/startup-check.service.ts` |
| OWASP | A05 · AC-SEC-PLT-29 · No default credential, no debug or documentation endpoint in production |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the security test of each criterion named in the OWASP row passes (`S` test of AC-SEC-PLT-29), and `@owasp <code> <criterion>` is in the class block of the pseudo-code. The class is not marked built before that. |

### ST-PLT01-014-BE-05 · SecureBootstrap

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `backend/libs/core/src/services/secure-bootstrap.service.ts` (new file) |
| Classes and methods | SecureBootstrap: apply · story US-PLT01-014 · contract none (platform) |
| What to do | apply: 1) Redirect or refuse plain HTTP, set body limits, register the global guards, interceptors, pipe and filter of this LLD in the fixed order (SecurityHeadersInterceptor, RateLimitGuard, SessionGuard, RouteGuard, StrictValidationPipe, IdempotencyInterceptor, StandardErrorFilter), switch off the Swagger and OpenAPI file in production. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-014-S01`, `TC-PLT01-014-S03`; unit test `secure-bootstrap.service.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/core/src/services/secure-bootstrap.service.ts` |
| OWASP | A02 · AC-SEC-PLT-06 · Plain HTTP refused or redirected; secure transport to database, cache and outside calls |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the security test of each criterion named in the OWASP row passes (`S` test of AC-SEC-PLT-06), and `@owasp <code> <criterion>` is in the class block of the pseudo-code. The class is not marked built before that. |

### ST-PLT01-014-BE-06 · ConfigInvalidException

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `backend/libs/core/src/errors/config-invalid.exception.ts` (new file) |
| Classes and methods | ConfigInvalidException: (start refused) · story US-PLT01-014 · contract none (platform) |
| What to do | 1) Make AC-SEC-PLT-33 true: Given a service or command-line tool started with a required setting missing or invalid, when it starts, then it refuses to start and names the setting ... 2) Build the standard error body (code, message, requestId, fields) without internal detail; the status code is the one named in the LLD. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-014-S06`; unit test `config-invalid.exception.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/core/src/errors/config-invalid.exception.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-014-IN-01 · TlsBaseline

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `infra/terraform/edge-tls.tf` (new file) |
| Classes and methods | TlsBaseline: redirect) · story US-PLT01-014 · contract none (platform) |
| What to do | redirect): 1) Make AC-SEC-PLT-06 true: Given any request over plain HTTP, when it reaches the entry point, then it is redirected or refused; secure transport settings are on for the database, cache and outside calls. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-014-S01`; evidence is the pipeline or configuration check named in the story test plan, saved as a report |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/infra/terraform/edge-tls.tf` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-014-IN-02 · EncryptionBaseline

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `infra/terraform/encryption.tf` (new file) |
| Classes and methods | EncryptionBaseline: storage settings) · story US-PLT01-014 · contract none (platform) |
| What to do | storage: 1) Do what the LLD slice 14 says for EncryptionBaseline.storage settings).<br>encryptAtRest: 1) Make the control true (A02 AC-SEC-PLT-07): Encryption at rest on storage and backups; keys in the key service |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-014-S02`; evidence is the pipeline or configuration check named in the story test plan, saved as a report |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/infra/terraform/encryption.tf` |
| OWASP | A02 · AC-SEC-PLT-07 · Encryption at rest on storage and backups; keys in the key service |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the security test of each criterion named in the OWASP row passes (`S` test of AC-SEC-PLT-07), and `@owasp <code> <criterion>` is in the class block of the pseudo-code. The class is not marked built before that. |

### ST-PLT01-014-IN-03 · LeastPrivilegeRoles

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `infra/terraform/task-roles.tf` (new file) |
| Classes and methods | LeastPrivilegeRoles: no wildcard) · story US-PLT01-014 · contract none (platform) |
| What to do | no: 1) Do what the LLD slice 14 says for LeastPrivilegeRoles.no wildcard).<br>limitRights: 1) Make the control true (A05 AC-SEC-PLT-32): Services do not run as administrator; cloud rights limited, no wildcard |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-014-S05`; evidence is the pipeline or configuration check named in the story test plan, saved as a report |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/infra/terraform/task-roles.tf` |
| OWASP | A05 · AC-SEC-PLT-32 · Services do not run as administrator; cloud rights limited, no wildcard |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the security test of each criterion named in the OWASP row passes (`S` test of AC-SEC-PLT-32), and `@owasp <code> <criterion>` is in the class block of the pseudo-code. The class is not marked built before that. |

### ST-PLT01-014-IN-04 · ContainerBaseline

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `docker/Dockerfile.base` (new file) |
| Classes and methods | ContainerBaseline: (non-root user) · story US-PLT01-014 · contract none (platform) |
| What to do | (settings,: 1) Make AC-SEC-PLT-32 true: Given a running service or container, when its settings are read, then it does not run as the administrator user and holds only the cloud permissions it needs (no wildcard permissions). |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-014-S05`; evidence is the pipeline or configuration check named in the story test plan, saved as a report |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/docker/Dockerfile.base` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-014-IN-05 · EnvironmentChecklist

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `scripts/security-gates/check-environment.cjs` (new file) |
| Classes and methods | EnvironmentChecklist: run · story US-PLT01-014 · contract none (platform) |
| What to do | run: 1) Make AC-SEC-PLT-29 true: Given the production configuration, when it is inspected, then there are no default credentials and no debug or documentation endpoints. 2) Make AC-SEC-PLT-31 true: Given the repository, when it is searched, then no production value is stored; each environment reads its own settings. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-014-S03`, `TC-PLT01-014-S04`; evidence is the pipeline or configuration check named in the story test plan, saved as a report; this card also writes the placeholders of all security tests of the story first |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/scripts/security-gates/check-environment.cjs` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. All security tests of the story (TC-PLT01-014-S01, TC-PLT01-014-S02, TC-PLT01-014-S03, TC-PLT01-014-S04, TC-PLT01-014-S05, TC-PLT01-014-S06) are real and saved under `docs/releases/R&lt;n&gt;/sprints/S&lt;nn&gt;/test-results/security/`. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-PLT01-014-BE-01 | AC-US-PLT01-014-06 (AC-SEC-PLT-33) | TC-PLT01-014-S06 | `backend/config/security.ts` | EPIC-PLT-01 section 6, slice 14, section 7a |
| ST-PLT01-014-BE-02 | AC-US-PLT01-014-04, AC-US-PLT01-014-06 (AC-SEC-PLT-31, AC-SEC-PLT-33) | TC-PLT01-014-S04, TC-PLT01-014-S06 | `backend/config/env.ts` | EPIC-PLT-01 section 6, slice 14, section 7a |
| ST-PLT01-014-BE-03 | AC-US-PLT01-014-01 (AC-SEC-PLT-06) | TC-PLT01-014-S01 | `backend/config/database.ts` | EPIC-PLT-01 section 6, slice 14 |
| ST-PLT01-014-BE-04 | AC-US-PLT01-014-06, AC-US-PLT01-014-03 (AC-SEC-PLT-33, AC-SEC-PLT-29) | TC-PLT01-014-S06, TC-PLT01-014-S03 | `backend/libs/core/src/services/startup-check.service.ts` | EPIC-PLT-01 section 6, slice 14, section 7a |
| ST-PLT01-014-BE-05 | AC-US-PLT01-014-01, AC-US-PLT01-014-03 (AC-SEC-PLT-06, AC-SEC-PLT-29) | TC-PLT01-014-S01, TC-PLT01-014-S03 | `backend/libs/core/src/services/secure-bootstrap.service.ts` | EPIC-PLT-01 section 6, slice 14, section 7a |
| ST-PLT01-014-BE-06 | AC-US-PLT01-014-06 (AC-SEC-PLT-33) | TC-PLT01-014-S06 | `backend/libs/core/src/errors/config-invalid.exception.ts` | EPIC-PLT-01 section 6, slice 14 |
| ST-PLT01-014-IN-01 | AC-US-PLT01-014-01 (AC-SEC-PLT-06) | TC-PLT01-014-S01 | `infra/terraform/edge-tls.tf` | EPIC-PLT-01 section 6, slice 14 |
| ST-PLT01-014-IN-02 | AC-US-PLT01-014-02 (AC-SEC-PLT-07) | TC-PLT01-014-S02 | `infra/terraform/encryption.tf` | EPIC-PLT-01 section 6, slice 14, section 7a |
| ST-PLT01-014-IN-03 | AC-US-PLT01-014-05 (AC-SEC-PLT-32) | TC-PLT01-014-S05 | `infra/terraform/task-roles.tf` | EPIC-PLT-01 section 6, slice 14, section 7a |
| ST-PLT01-014-IN-04 | AC-US-PLT01-014-05 (AC-SEC-PLT-32) | TC-PLT01-014-S05 | `docker/Dockerfile.base` | EPIC-PLT-01 section 6, slice 14 |
| ST-PLT01-014-IN-05 | AC-US-PLT01-014-03, AC-US-PLT01-014-04 (AC-SEC-PLT-29, AC-SEC-PLT-31) | TC-PLT01-014-S03, TC-PLT01-014-S04 | `scripts/security-gates/check-environment.cjs` | EPIC-PLT-01 section 6, slice 14 |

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
| The LLD reserves no separate test-pack sub-task for this story | {blue}ST-PLT01-014-IN-05 closes the story tests: it writes the security test placeholders first and saves the results{/blue} | |
| Relative sizes are a first view | {blue}Check sizes at sprint planning; hours come from the estimate allowance, never from this document{/blue} | |
| Pipeline, infrastructure and rule files are placed by the later step create-ci-cd | {blue}Keep the paths of the LLD until that step confirms them{/blue} | |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| 0.1 | 27 Dec 2026 | First draft from LLD v0.1 and the pseudo-code |
