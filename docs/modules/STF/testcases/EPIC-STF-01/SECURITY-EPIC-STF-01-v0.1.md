# Security test cases - EPIC-STF-01 Staff sign-in, roles and permissions (v0.1)

Colours: black text is stated; text marked (suggested) is a project suggestion for the team to confirm.

[TOC]

## 1. Purpose and how to read

This document gives, for every security case (letter S) of the epic, the criterion `AC-SEC`, the control the low-level design names, the internal OWASP tag, the abuse steps, the expected answer, the test layer, the data set and account, the sub-task card and where the case must run. The case ids are exactly the ids of the trace file of the epic; no id is added. It is generated from the stories file, the trace, the LLD control table, the test-data index, the baseline and the contracts; do not edit it by hand.

The OWASP codes (A01 to A10, 2021 list) are internal tags that trace each control to its test. This document is not an OWASP compliance claim, a certification or a penetration test (VAPT).

| Item | Value |
|---|---|
| Epic | EPIC-STF-01 Staff sign-in, roles and permissions |
| Security cases (S) | 35 in 11 stories |
| Cases by OWASP tag | A01 9, A02 4, A03 3, A04 3, A07 11, A09 5 |
| Cases by layer | Jest unit 3, Playwright 2, pytest API 30 |
| Cases that need the real environment or the pipeline | 0 (named skips with owners in section 6) |
| Controls with no case (N/A in the LLD or the baseline) | 5 (reasons in section 3) |
| Routes in the sweep | 15 |
| Authentication status matrix | yes (section 5) |

Layers. pytest API: a call to the route of the test application. Jest unit: a unit test of a back-end class (hash, mask, signature, allow-list). Playwright and Vitest component: a screen test in a real browser, or a component test, for a front-end story. Pipeline scan, Configuration check and Review record: controls of the baseline that are proved by a build step, a setting or a written record.

Tag. Every automated test carries `// @owasp <A-code> <AC-SEC id>  (<control>)` so the OWASP check can trace it; the tag is shown in the third column.

## 2. Security cases by story

### US-STF01-001 Staff sign in with user name and password (phase 1)

Type BE | actor Platform Administrator, Tenant Administrator or Content Owner | routes: API-STA-01 POST /api/admin/v1/auth/sign-in

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-STF01-001-S01 | AC-SEC-STF01-41-01 (AC-US-STF01-001-10): Given many failed attempts on one account or from one address, when the rate limit is passed, then further sign-in, second-step and reset calls are limited, and the answer never says whether the account exists. | `@owasp A07 AC-SEC-STF01-41-01  (Sign-in and reset limited by account and by address)` | 1. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again.<br>2. Give an internal address, a link-local address and a redirecting address wherever the server would fetch a user-supplied address; stub a slow and a failing outside system. | past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; an address not on the allow-list: 422 VALIDATION_FAILED, no outgoing call; a slow outside system: timeout inside the stated time, a clear error, no hang; sign-in and session rules hold: wrong or old values give one neutral answer, a lock shows `lockedUntil`, a used refresh value ends the session family; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-STF01-001-S02 | AC-SEC-STF01-41-03 (AC-US-STF01-001-11): Given a staff token, when it is sent to a customer API route, or a customer token to a staff route, then the call is refused. | `@owasp A01 AC-SEC-STF01-41-03  (A staff token never opens a customer route and the other way round)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as hero-admin (Tenant Administrator) instead of platform-admin; the same call must be refused although the screen hides the button. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-STF01-001-S03 | AC-SEC-STF01-41-04 (AC-US-STF01-001-12): Given a sign-in, a failure, a lock or a second-step failure, when it happens, then an audit entry with who, what, when and result is written, and the password and code are never written. | `@owasp A09 AC-SEC-STF01-41-04  (A second-step failure is audited and the code is never written)` | 1. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again.<br>2. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value.<br>3. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; the plain value is found in no response, error body, log line or stored field; a masked or hashed form only; one audit or security-log record per event: who, what, when, tenant, reason; no secret or unmasked personal value; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: the event of the control (who, what, when, tenant). |
| TC-STF01-001-S04 | AC-SEC-STF01-41-05 (AC-US-STF01-001-13): Given the sign-in response, when it is returned, then it tells browsers and proxies not to store it, and the session value is not readable by page scripts. | `@owasp A02 AC-SEC-STF01-41-05  (The sign-in answer is not stored by browsers and the session value is not readable by)` | 1. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>2. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value. | the plain value is found in no response, error body, log line or stored field; a masked or hashed form only; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-STF01-001-S05 | AC-SEC-STF01-25-04 (AC-US-STF01-001-14): Given the stored passwords, when the database is read, then only salted hashes are found, and no password appears in a response or log. | `@owasp A02 AC-SEC-STF01-25-04  (Only salted hashes of passwords are stored)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value. | the plain value is found in no response, error body, log line or stored field; a masked or hashed form only; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-STF01-001-S06 | AC-SEC-STF01-25-07 (AC-US-STF01-001-15): Given each sign-in outcome, when it happens, then an audit entry is written with who, when and result, without the password. | `@owasp A09 AC-SEC-STF01-25-07  (Every sign-in outcome is audited with who, when and result, never the password)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value.<br>2. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | the plain value is found in no response, error body, log line or stored field; a masked or hashed form only; one audit or security-log record per event: who, what, when, tenant, reason; no secret or unmasked personal value; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: the event of the control (who, what, when, tenant). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-STF01-001-S01 | pytest API | D3 Staff accounts, D2 Tenants, D7 Limits and sign-in states, D4 Programme content | own: platform-admin | ST-STF01-001-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-STF01-001-S02 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases, D6 Customers and progress states | own: platform-admin; wrong role: hero-admin (Tenant Administrator) | ST-STF01-001-BE-08 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-STF01-001-S03 | pytest API | D3 Staff accounts, D2 Tenants, D7 Limits and sign-in states, D4 Programme content | own: platform-admin | ST-STF01-002-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-STF01-001-S04 | pytest API | D3 Staff accounts, D2 Tenants, D6 Customers and progress states | own: platform-admin | ST-STF01-001-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-STF01-001-S05 | Jest unit | D3 Staff accounts, D2 Tenants, D6 Customers and progress states | own: platform-admin | ST-STF01-004-BE-05 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-STF01-001-S06 | pytest API | D3 Staff accounts, D2 Tenants, D4 Programme content, D6 Customers and progress states | own: platform-admin | ST-STF01-001-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-STF01-001 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | A staff token never opens a customer route and the other way round | StaffSessionIssuer.issue | ST-STF01-001-BE-08 | AC-SEC-STF01-41-03 | TC-STF01-001-S02 |
| A02 | The sign-in answer is not stored by browsers and the session value is not readable by scripts | StaffSignInController.signIn | ST-STF01-001-BE-01 | AC-SEC-STF01-41-05 | TC-STF01-001-S04 |
| A07 | Sign-in and reset limited by account and by address; one answer for a known and an unknown account | StaffSignInController.signIn | ST-STF01-001-BE-01 | AC-SEC-STF01-41-01 | TC-STF01-001-S01 |
| A09 | Every sign-in outcome is audited with who, when and result, never the password | StaffSignInService.recordOutcome | ST-STF01-001-BE-04 | AC-SEC-STF01-25-07 | TC-STF01-001-S06 |

### US-STF01-002 Platform and tenant administrators pass a second sign-in step (phase 1)

Type BE | actor Platform Administrator, Tenant Administrator | routes: API-STA-02 POST /api/admin/v1/auth/second-step

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-STF01-002-S01 | AC-SEC-STF01-41-02 (AC-US-STF01-002-05): Given a person with the Platform Administrator role, when they sign in, then a second proof is required before any token is issued. | `@owasp A07 AC-SEC-STF01-41-02  (Platform administrators need a second proof before any session value is issued)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as hero-admin (Tenant Administrator) instead of platform-admin; the same call must be refused although the screen hides the button.<br>3. Use a value after sign-out, after the idle time and after the longest time; send two refresh calls with one value at the same moment; read the cookie flags. | sign-in and session rules hold: wrong or old values give one neutral answer, a lock shows `lockedUntil`, a used refresh value ends the session family; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-STF01-002-S02 | AC-SEC-STF01-41-04 (AC-US-STF01-002-06): Given a second-step failure, when it happens, then an audit entry with who, what, when and result is written, and the code is never written. | `@owasp A09 AC-SEC-STF01-41-04  (A second-step failure is audited and the code is never written)` | 1. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | one audit or security-log record per event: who, what, when, tenant, reason; no secret or unmasked personal value; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: the event of the control (who, what, when, tenant). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-STF01-002-S01 | pytest API | D3 Staff accounts, D2 Tenants, D6 Customers and progress states | own: platform-admin; wrong role: hero-admin (Tenant Administrator) | ST-STF01-002-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-STF01-002-S02 | pytest API | D3 Staff accounts, D2 Tenants, D4 Programme content, D6 Customers and progress states | own: platform-admin | ST-STF01-002-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-STF01-002 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A07 | Platform administrators need a second proof before any session value is issued | SecondStepService.verify | ST-STF01-002-BE-03 | AC-SEC-STF01-41-02 | TC-STF01-002-S01 |
| A09 | A second-step failure is audited and the code is never written | SecondStepService.verify | ST-STF01-002-BE-03 | AC-SEC-STF01-41-04 | TC-STF01-002-S02 |

### US-STF01-003 Session upkeep: renew, sign out and who am I (phase 1)

Type BE | actor Platform Administrator, Tenant Administrator or Content Owner | routes: API-STA-03 POST /api/admin/v1/auth/token/refresh, API-STA-04 POST /api/admin/v1/auth/sign-out, API-STA-08 GET /api/admin/v1/auth/me

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-STF01-003-S01 | AC-SEC-STF01-41-06 (AC-US-STF01-003-04): Given a sign-out or an idle session, when the next request arrives, then it is refused and the session is revoked on the server (API-STA-04). | `@owasp A07 AC-SEC-STF01-41-06  (Sign-out and idle end the session on the server)` | 1. Use a value after sign-out, after the idle time and after the longest time; send two refresh calls with one value at the same moment; read the cookie flags.<br>2. Fail the sign-in step the stated number of times, then use the right value; check the lock, the answer wording and the delay. | sign-in and session rules hold: wrong or old values give one neutral answer, a lock shows `lockedUntil`, a used refresh value ends the session family; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-STF01-003-S01 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases, D6 Customers and progress states | own: platform-admin | ST-STF01-003-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-STF01-003 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A07 | Sign-out and idle end the session on the server | StaffSessionService.signOut | ST-STF01-003-BE-04 | AC-SEC-STF01-41-06 | TC-STF01-003-S01 |

### US-STF01-004 Staff ask for a password reset and set a new password (phase 1)

Type BE | actor Platform Administrator, Tenant Administrator or Content Owner | routes: API-STA-05 POST /api/admin/v1/auth/password/forgot, API-STA-06 POST /api/admin/v1/auth/password/reset

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-STF01-004-S01 | AC-SEC-STF01-41-01 (AC-US-STF01-004-04): Given many reset requests from one address or for one account, when the rate limit is passed, then they are limited, and the answer never says whether the account exists. | `@owasp A07 AC-SEC-STF01-41-01  (Sign-in and reset limited by account and by address)` | 1. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again.<br>2. Give an internal address, a link-local address and a redirecting address wherever the server would fetch a user-supplied address; stub a slow and a failing outside system. | past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; an address not on the allow-list: 422 VALIDATION_FAILED, no outgoing call; a slow outside system: timeout inside the stated time, a clear error, no hang; sign-in and session rules hold: wrong or old values give one neutral answer, a lock shows `lockedUntil`, a used refresh value ends the session family; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-STF01-004-S02 | AC-SEC-STF01-25-01 (AC-US-STF01-004-05): Given repeated sign-in or reset requests, when the limit is passed, then they are limited and the answer does not say whether the account exists. | `@owasp A07 AC-SEC-STF01-25-01  (Reset and sign-in requests are limited and never say whether an account exists)` | 1. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again.<br>2. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay). | past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; the second call has no second effect and returns the first result (or 409 where the story says so); sign-in and session rules hold: wrong or old values give one neutral answer, a lock shows `lockedUntil`, a used refresh value ends the session family; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-STF01-004-S03 | AC-SEC-STF01-25-02 (AC-US-STF01-004-06): Given a new password that breaks the policy or is on the list of common passwords, when it is set, then it is refused with the standard error and the rule is stated. | `@owasp A07 AC-SEC-STF01-25-02  (A new password must follow the policy and not be on the common-password list)` | 1. Fail the sign-in step the stated number of times, then use the right value; check the lock, the answer wording and the delay. | sign-in and session rules hold: wrong or old values give one neutral answer, a lock shows `lockedUntil`, a used refresh value ends the session family; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-STF01-004-S04 | AC-SEC-STF01-25-05 (AC-US-STF01-004-07): Given a reset link, when it is used twice or after 24 hours, then the second use is refused. | `@owasp A07 AC-SEC-STF01-25-05  (A reset link works once and ends after 24 hours)` | 1. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay).<br>2. Fail the sign-in step the stated number of times, then use the right value; check the lock, the answer wording and the delay. | the second call has no second effect and returns the first result (or 409 where the story says so); sign-in and session rules hold: wrong or old values give one neutral answer, a lock shows `lockedUntil`, a used refresh value ends the session family; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-STF01-004-S05 | AC-SEC-STF01-25-04 (AC-US-STF01-004-08): Given a reset, when the new password is stored, then only a salted hash is written, and the password appears in no response or log. | `@owasp A02 AC-SEC-STF01-25-04  (Only salted hashes of passwords are stored)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value. | the plain value is found in no response, error body, log line or stored field; a masked or hashed form only; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-STF01-004-S01 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states | own: platform-admin | ST-STF01-001-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-STF01-004-S02 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states | own: platform-admin | ST-STF01-004-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-STF01-004-S03 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases | own: platform-admin | ST-STF01-004-BE-05 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-STF01-004-S04 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases | own: platform-admin | ST-STF01-004-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-STF01-004-S05 | Jest unit | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases | own: platform-admin | ST-STF01-004-BE-05 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-STF01-004 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A02 | Only salted hashes of passwords are stored; none appears in a response or log | StaffPasswordWriter.store | ST-STF01-004-BE-05 | AC-SEC-STF01-25-04 | TC-STF01-004-S05 |
| A07 | Reset and sign-in requests are limited and never say whether an account exists | StaffPasswordController.forgot | ST-STF01-004-BE-01 | AC-SEC-STF01-25-01 | TC-STF01-004-S02 |
| A07 | A new password must follow the policy and not be on the common-password list | StaffPasswordWriter.store | ST-STF01-004-BE-05 | AC-SEC-STF01-25-02 | TC-STF01-004-S03 |
| A07 | A reset link works once and ends after 24 hours | PasswordResetService.reset | ST-STF01-004-BE-04 | AC-SEC-STF01-25-05 | TC-STF01-004-S04 |

### US-STF01-005 Tenant administrator invites a user and sends an invitation again (phase 1)

Type BE | actor Tenant Administrator | routes: API-ACC-02 POST /api/admin/v1/users/invitations, API-ACC-03 POST /api/admin/v1/users/{userId}/invitation/resend

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-STF01-005-S01 | AC-SEC-STF01-39-02 (AC-US-STF01-005-06): Given a user id that belongs to another tenant, when a Tenant Administrator calls resend with it, then nothing is returned or changed and the answer is the standard not-found error. | `@owasp A01 AC-SEC-STF01-39-02  (A user id of another tenant gives the standard not-found and changes nothing)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as hero-content (Content Owner) instead of hero-admin; the same call must be refused although the screen hides the button.<br>3. Call it as demo-admin, then as hero-admin with a body or query field naming another tenant or dealer: the field must be ignored.<br>4. Replace `{userId}` in the path with an id of another tenant (D2 or D5) and with a made-up id.<br>5. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-STF01-005-S02 | AC-SEC-STF01-39-04 (AC-US-STF01-005-07): Given a name or e-mail with hostile strings or markup, when it is sent, then it is treated as plain text and nothing runs. | `@owasp A03 AC-SEC-STF01-39-04  (Names and e-mails with markup are plain text in the table and in the invitation)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-STF01-005-S03 | AC-SEC-STF01-39-05 (AC-US-STF01-005-08): Given an invitation sent twice by a double click, when the second request arrives, then no second invitation is created. | `@owasp A04 AC-SEC-STF01-39-05  (A double click on Invite makes one invitation)` | 1. Call it as demo-admin, then as hero-admin with a body or query field naming another tenant or dealer: the field must be ignored.<br>2. Replace `{userId}` in the path with an id of another tenant (D2 or D5) and with a made-up id.<br>3. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result (or 409 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-STF01-005-S04 | AC-SEC-STF01-39-07 (AC-US-STF01-005-09): Given an invitation link, when it is created, then it is unguessable, works once and ends at its validity time. | `@owasp A07 AC-SEC-STF01-39-07  (An invitation link is unguessable, works once and ends at its time)` | 1. Fail the sign-in step the stated number of times, then use the right value; check the lock, the answer wording and the delay. | sign-in and session rules hold: wrong or old values give one neutral answer, a lock shows `lockedUntil`, a used refresh value ends the session family; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-STF01-005-S05 | AC-SEC-STF01-39-10 (AC-US-STF01-005-10): Given an invitation or a resend, when it happens, then an audit entry with who, what, when and result is written. | `@owasp A09 AC-SEC-STF01-39-10  (Invite, resend, role change, removal and reactivation are audited)` | 1. Call it as hero-content (Content Owner) instead of hero-admin; the same call must be refused although the screen hides the button.<br>2. Call it as demo-admin, then as hero-admin with a body or query field naming another tenant or dealer: the field must be ignored.<br>3. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again.<br>4. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; one audit or security-log record per event: who, what, when, tenant, reason; no secret or unmasked personal value; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: the event of the control (who, what, when, tenant). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-STF01-005-S01 | pytest API | D3 Staff accounts, D7 Limits and sign-in states, D2 Tenants, D4 Programme content | own: hero-admin; wrong role: hero-content (Content Owner); other tenant: demo-admin | ST-STF01-008-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-STF01-005-S02 | pytest API | D3 Staff accounts, D7 Limits and sign-in states, D2 Tenants | own: hero-admin | ST-STF01-014-FE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-STF01-005-S03 | pytest API | D3 Staff accounts, D7 Limits and sign-in states, D2 Tenants | own: hero-admin; other tenant: demo-admin | ST-STF01-005-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-STF01-005-S04 | pytest API | D3 Staff accounts, D7 Limits and sign-in states, D2 Tenants | own: hero-admin | ST-STF01-005-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-STF01-005-S05 | pytest API | D3 Staff accounts, D7 Limits and sign-in states, D2 Tenants, D4 Programme content | own: hero-admin; wrong role: hero-content (Content Owner); other tenant: demo-admin | ST-STF01-008-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-STF01-005 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A04 | A double click on Invite makes one invitation | UserInvitationController.invite | ST-STF01-005-BE-01 | AC-SEC-STF01-39-05 | TC-STF01-005-S03 |
| A07 | An invitation link is unguessable, works once and ends at its time | InvitationService.invite | ST-STF01-005-BE-03 | AC-SEC-STF01-39-07 | TC-STF01-005-S04 |

### US-STF01-006 Invited staff member opens the link and chooses a password (phase 1)

Type BE | actor Invited staff member | routes: API-STA-07 POST /api/admin/v1/auth/invitations/accept

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-STF01-006-S01 | AC-SEC-STF01-25-02 (AC-US-STF01-006-02): Given a new password that breaks the policy or is on the list of common passwords, when it is set, then it is refused with the standard error and the rule is stated. | `@owasp A07 AC-SEC-STF01-25-02  (A new password must follow the policy and not be on the common-password list)` | 1. Fail the sign-in step the stated number of times, then use the right value; check the lock, the answer wording and the delay. | sign-in and session rules hold: wrong or old values give one neutral answer, a lock shows `lockedUntil`, a used refresh value ends the session family; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-STF01-006-S02 | AC-SEC-STF01-39-07 (AC-US-STF01-006-03): Given an invitation link, when it is opened a second time or after its validity, then it is refused: it is unguessable, works once and ends at its validity time. | `@owasp A07 AC-SEC-STF01-39-07  (An invitation link is unguessable, works once and ends at its time)` | 1. Fail the sign-in step the stated number of times, then use the right value; check the lock, the answer wording and the delay. | sign-in and session rules hold: wrong or old values give one neutral answer, a lock shows `lockedUntil`, a used refresh value ends the session family; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-STF01-006-S01 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants | own: hero-invite-expired (expired link) and a fresh invitation | ST-STF01-004-BE-05 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-STF01-006-S02 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants | own: hero-invite-expired (expired link) and a fresh invitation | ST-STF01-005-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-STF01-006 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|

### US-STF01-007 Tenant administrator reads the user list and the roles (phase 1)

Type BE | actor Tenant Administrator | routes: API-ACC-01 GET /api/admin/v1/users, API-ACC-07 GET /api/admin/v1/users/roles

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-STF01-007-S01 | AC-SEC-STF01-39-01 (AC-US-STF01-007-04): Given a button hidden for a role, when the same action is called directly on the API as that role, then it is refused. | `@owasp A01 AC-SEC-STF01-39-01  (A hidden button is still refused when the API is called directly as that role)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as hero-content (Content Owner) instead of hero-admin; the same call must be refused although the screen hides the button. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-STF01-007-S02 | AC-SEC-STF01-39-09 (AC-US-STF01-007-05): Given the user list, when names and e-mails are returned, then they go only to the tenant's own administrators and are masked in logs. | `@owasp A02 AC-SEC-STF01-39-09  (User names and e-mails go only to the tenant's own administrators and are masked in logs)` | 1. Call it as demo-admin, then as hero-admin with a body or query field naming another tenant or dealer: the field must be ignored.<br>2. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value. | the plain value is found in no response, error body, log line or stored field; a masked or hashed form only; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-STF01-007-S01 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants | own: hero-admin; wrong role: hero-content (Content Owner) | ST-STF01-009-BE-09 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-STF01-007-S02 | Jest unit | D3 Staff accounts, D2 Tenants | own: hero-admin; other tenant: demo-admin | ST-STF01-007-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-STF01-007 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A02 | User names and e-mails go only to the tenant's own administrators and are masked in logs | UserListTransformer.toPage | ST-STF01-007-BE-03 | AC-SEC-STF01-39-09 | TC-STF01-007-S02 |

### US-STF01-008 Tenant administrator changes a role, removes and reactivates a user (phase 1)

Type BE | actor Tenant Administrator | routes: API-ACC-04 PATCH /api/admin/v1/users/{userId}/role, API-ACC-05 POST /api/admin/v1/users/{userId}/deactivate, API-ACC-06 POST /api/admin/v1/users/{userId}/reactivate

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-STF01-008-S01 | AC-SEC-STF01-39-01 (AC-US-STF01-008-07): Given a button hidden for a role, when change role, remove or reactivate is called directly on the API as that role, then it is refused. | `@owasp A01 AC-SEC-STF01-39-01  (A hidden button is still refused when the API is called directly as that role)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as hero-content (Content Owner) instead of hero-admin; the same call must be refused although the screen hides the button.<br>3. Call it as demo-admin, then as hero-admin with a body or query field naming another tenant or dealer: the field must be ignored.<br>4. Replace `{userId}` in the path with an id of another tenant (D2 or D5) and with a made-up id. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-STF01-008-S02 | AC-SEC-STF01-39-02 (AC-US-STF01-008-08): Given a user id that belongs to another tenant, when a Tenant Administrator calls role change or deactivate with it, then nothing is returned or changed and the answer is the standard not-found error. | `@owasp A01 AC-SEC-STF01-39-02  (A user id of another tenant gives the standard not-found and changes nothing)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as hero-content (Content Owner) instead of hero-admin; the same call must be refused although the screen hides the button.<br>3. Call it as demo-admin, then as hero-admin with a body or query field naming another tenant or dealer: the field must be ignored.<br>4. Replace `{userId}` in the path with an id of another tenant (D2 or D5) and with a made-up id. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-STF01-008-S03 | AC-SEC-STF01-39-03 (AC-US-STF01-008-09): Given a role change, when the person makes the next request, then the new rights apply, and the audit entry shows who changed what and when. | `@owasp A01 AC-SEC-STF01-39-03  (A role change applies at the next request and the entry shows who changed what)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as hero-content (Content Owner) instead of hero-admin; the same call must be refused although the screen hides the button.<br>3. Call it as demo-admin, then as hero-admin with a body or query field naming another tenant or dealer: the field must be ignored.<br>4. Replace `{userId}` in the path with an id of another tenant (D2 or D5) and with a made-up id.<br>5. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-STF01-008-S04 | AC-SEC-STF01-39-06 (AC-US-STF01-008-10): Given two administrators who deactivate each other at the same moment, when both calls arrive, then at least one tenant administrator remains and the other call is refused. | `@owasp A04 AC-SEC-STF01-39-06  (Two administrators removing each other at once leave at least one)` | 1. Call it as hero-content (Content Owner) instead of hero-admin; the same call must be refused although the screen hides the button.<br>2. Call it as demo-admin, then as hero-admin with a body or query field naming another tenant or dealer: the field must be ignored.<br>3. Replace `{userId}` in the path with an id of another tenant (D2 or D5) and with a made-up id.<br>4. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result (or 409 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-STF01-008-S05 | AC-SEC-STF01-39-08 (AC-US-STF01-008-11): Given a deactivation or role removal, when it happens, then the person's sessions are revoked and removed from the active list. | `@owasp A07 AC-SEC-STF01-39-08  (Deactivation or role removal ends the person's sessions and lists them out)` | 1. Call it as hero-content (Content Owner) instead of hero-admin; the same call must be refused although the screen hides the button.<br>2. Use a value after sign-out, after the idle time and after the longest time; send two refresh calls with one value at the same moment; read the cookie flags.<br>3. Fail the sign-in step the stated number of times, then use the right value; check the lock, the answer wording and the delay. | sign-in and session rules hold: wrong or old values give one neutral answer, a lock shows `lockedUntil`, a used refresh value ends the session family; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-STF01-008-S06 | AC-SEC-STF01-39-10 (AC-US-STF01-008-12): Given a role change, a deactivation or a reactivation, when it happens, then an audit entry with who, what, when and result is written. | `@owasp A09 AC-SEC-STF01-39-10  (Invite, resend, role change, removal and reactivation are audited)` | 1. Call it as hero-content (Content Owner) instead of hero-admin; the same call must be refused although the screen hides the button.<br>2. Call it as demo-admin, then as hero-admin with a body or query field naming another tenant or dealer: the field must be ignored.<br>3. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again.<br>4. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; one audit or security-log record per event: who, what, when, tenant, reason; no secret or unmasked personal value; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: the event of the control (who, what, when, tenant). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-STF01-008-S01 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D2 Tenants | own: hero-admin; wrong role: hero-content (Content Owner); other tenant: demo-admin | ST-STF01-009-BE-09 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-STF01-008-S02 | pytest API | D3 Staff accounts, D7 Limits and sign-in states, D2 Tenants, D4 Programme content | own: hero-admin; wrong role: hero-content (Content Owner); other tenant: demo-admin | ST-STF01-008-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-STF01-008-S03 | pytest API | D3 Staff accounts, D7 Limits and sign-in states, D2 Tenants | own: hero-admin; wrong role: hero-content (Content Owner); other tenant: demo-admin | ST-STF01-008-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-STF01-008-S04 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D2 Tenants | own: hero-admin; wrong role: hero-content (Content Owner); other tenant: demo-admin | ST-STF01-008-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-STF01-008-S05 | pytest API | D3 Staff accounts, D7 Limits and sign-in states, D2 Tenants, D6 Customers and progress states | own: hero-admin; wrong role: hero-content (Content Owner) | ST-STF01-008-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-STF01-008-S06 | pytest API | D3 Staff accounts, D7 Limits and sign-in states, D2 Tenants, D4 Programme content | own: hero-admin; wrong role: hero-content (Content Owner); other tenant: demo-admin | ST-STF01-008-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-STF01-008 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | A user id of another tenant gives the standard not-found and changes nothing | UserAdminService.changeRole | ST-STF01-008-BE-03 | AC-SEC-STF01-39-02 | TC-STF01-008-S02 |
| A01 | A role change applies at the next request and the entry shows who changed what | UserAdminService.changeRole | ST-STF01-008-BE-03 | AC-SEC-STF01-39-03 | TC-STF01-008-S03 |
| A04 | Two administrators removing each other at once leave at least one | AdministratorFloorPolicy.assertNotLast | ST-STF01-008-BE-04 | AC-SEC-STF01-39-06 | TC-STF01-008-S04 |
| A07 | Deactivation or role removal ends the person's sessions and lists them out | UserAdminService.deactivate | ST-STF01-008-BE-03 | AC-SEC-STF01-39-08 | TC-STF01-008-S05 |
| A09 | Invite, resend, role change, removal and reactivation are audited | UserAdminService.changeRole | ST-STF01-008-BE-03 | AC-SEC-STF01-39-10 | TC-STF01-008-S06 |

### US-STF01-009 Platform checks role, level and tenant on every request (phase 1)

Type BE | actor Platform Administrator | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-STF01-009-S01 | AC-SEC-STF01-X-01 (AC-US-STF01-009-04): Given a route that is not on the written public list, when it is called without a valid token, then it is refused and a security-log entry is written. | `@owasp A01 AC-SEC-STF01-X-01  (A route not on the written public list needs a valid token)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-STF01-009-S02 | AC-SEC-STF01-X-02 (AC-US-STF01-009-05): Given an error inside the permission or token check, when the request is handled, then it is refused, never allowed. | `@owasp A04 AC-SEC-STF01-X-02  (An error inside the permission or token check refuses)` | 1. Call it as hero-admin (Tenant Administrator) instead of platform-admin; the same call must be refused although the screen hides the button.<br>2. Make the permission or token check fail on purpose (stub raises); the request must be refused, never allowed. | the second call has no second effect and returns the first result (or 409 where the story says so); a failing check refuses (401 or 403 or 503), it never allows; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-STF01-009-S03 | AC-SEC-STF01-25-03 (AC-US-STF01-009-06): Given a token from tenant A, when it is used on a record of tenant B, then the record is not returned or changed. | `@owasp A01 AC-SEC-STF01-25-03  (A token of one tenant never reads or changes a record of another)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Send a body or query field that names another tenant or dealer; the field must be ignored. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-STF01-009-S04 | AC-SEC-STF01-39-01 (AC-US-STF01-009-07): Given a button hidden for a role, when the same action is called directly on the API as that role, then it is refused. | `@owasp A01 AC-SEC-STF01-39-01  (A hidden button is still refused when the API is called directly as that role)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as hero-admin (Tenant Administrator) instead of platform-admin; the same call must be refused although the screen hides the button. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-STF01-009-S01 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states | own: platform-admin | ST-STF01-009-BE-08 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-STF01-009-S02 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states | own: platform-admin; wrong role: hero-admin (Tenant Administrator) | ST-STF01-009-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-STF01-009-S03 | pytest API | D3 Staff accounts, D2 Tenants, D7 Limits and sign-in states | own: platform-admin | ST-STF01-009-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-STF01-009-S04 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states | own: platform-admin; wrong role: hero-admin (Tenant Administrator) | ST-STF01-009-BE-09 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-STF01-009 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | A token of one tenant never reads or changes a record of another | StaffRolePermissionReader.read | ST-STF01-009-BE-02 | AC-SEC-STF01-25-03 | TC-STF01-009-S03 |
| A01 | A hidden button is still refused when the API is called directly as that role | StaffRbacMatrix.register | ST-STF01-009-BE-09 | AC-SEC-STF01-39-01 | TC-STF01-009-S04 |
| A01 | A route not on the written public list needs a valid token; a refusal writes a security-log entry | PublicRoutes.list | ST-STF01-009-BE-08 | AC-SEC-STF01-X-01 | TC-STF01-009-S01 |
| A04 | An error inside the permission or token check refuses; it never allows | RoleCatalogue.permissionsOf | ST-STF01-009-BE-01 | AC-SEC-STF01-X-02 | TC-STF01-009-S02 |

### US-STF01-012 Tenant staff sign in with user name and password (phase 2)

Type FE | actor Tenant Administrator, Content Owner | routes: API-STA-01 POST /api/admin/v1/auth/sign-in, API-STA-02 POST /api/admin/v1/auth/second-step

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-STF01-012-S01 | AC-SEC-STF01-25-06 (AC-US-STF01-012-07): Given text with markup in the user name field, when it is shown back, then it is shown as text and does not run. | `@owasp A03 AC-SEC-STF01-25-06  (Text with markup in the user name is shown as text and does not run)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-STF01-012-S01 | Playwright | D3 Staff accounts, D2 Tenants, D4 Programme content | own: hero-admin | ST-STF01-012-FE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-STF01-012 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A03 | Text with markup in the user name is shown as text and does not run | TenantSignInPage.render | ST-STF01-012-FE-01 | AC-SEC-STF01-25-06 | TC-STF01-012-S01 |

### US-STF01-014 Tenant administrator sees the staff of the tenant and what each role can do (phase 2)

Type FE | actor Tenant Administrator | routes: API-ACC-01 GET /api/admin/v1/users, API-ACC-07 GET /api/admin/v1/users/roles, API-STA-08 GET /api/admin/v1/auth/me

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-STF01-014-S01 | AC-SEC-STF01-39-04 (AC-US-STF01-014-06): Given a name or e-mail with hostile strings or markup, when it is shown in the table, then it is treated as plain text and nothing runs. | `@owasp A03 AC-SEC-STF01-39-04  (Names and e-mails with markup are plain text in the table and in the invitation)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-STF01-014-S01 | Playwright | D3 Staff accounts, D2 Tenants | own: hero-admin | ST-STF01-014-FE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-STF01-014 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A03 | Names and e-mails with markup are plain text in the table and in the invitation | UserTable.render | ST-STF01-014-FE-02 | AC-SEC-STF01-39-04 | TC-STF01-014-S01 |

## 3. Controls with no case (N/A)

A control marked N/A in the baseline or in the LLD gets no case; the reason is kept so a reviewer can disagree.

| Code | Where marked | Control | Reason |
|---|---|---|---|
| A05 | LLD EPIC-STF-01 | Settings, headers and error detail | headers, cookie flags and error bodies are the platform defaults (SecurityHeadersInterceptor, SecurityConfig, StandardErrorFilter); this epic adds only the numbers of StaffAuthConfig, which carry no secret |
| A06 | LLD EPIC-STF-01 | Libraries and their versions | no new library; the dependency review of LLD-EPIC-PLT-01 covers the build (the authenticator-code library is chosen there, point P-8 of that LLD) |
| A08 | LLD EPIC-STF-01 | Integrity of files, updates and data in transit | the epic stores no file and runs no update; tokens and cookies are signed by the platform classes |
| A10 | LLD EPIC-STF-01 | Calls to other addresses on a user's behalf | the only outside call is the e-mail send to the fixed target name `email` (OutsideAddresses); no address is taken from a user |
| A07 | Baseline SC-A07-05 | Given a valid single sign-on identity with no application account (or the identity service down), when sign-in is tried, | no single sign-on in the design: customers use mobile number and code, staff use user name and password (HQ-05; revisit if Hero asks) |

OWASP codes claimed with a case: A01, A02, A03, A04, A07, A09. Codes marked N/A: A05, A06, A07, A08, A10.

## 4. Sweep: hostile strings over every route

One test reads the route list of the contract files and sends the same hostile strings in the **path**, the **query** and the **body** of every route. No route may answer 5xx or show a stack, a query, a path or a library name; a value that is not valid plain text is refused with 400, 404, 413 or 422 and the standard error body, and a header never carries a line break from input. A new route is covered by adding it to the list.

| Id | Hostile string | Examples |
|---|---|---|
| H1 | NUL and control characters | `%00`, `\x00`, `\x07\x1b`, a tab and a form feed |
| H2 | Header break | `x\r\nX-Injected: 1`, `x%0d%0aSet-Cookie: a=b` |
| H3 | Markup | `<script>alert(1)</script>`, `"><img src=x onerror=alert(1)>` |
| H4 | SQL quote | `' OR '1'='1' --`, `'; DROP TABLE t; --` |
| H5 | Very long | 10,000 characters in a field or segment, 1,000,000 bytes in a body |
| H6 | Template syntax | `{{7*7}}`, `${7*7}`, `<%= 7*7 %>`, `#{7*7}` |

Routes of the epic: 15 HTTP routes owned

| Route | Method and path | Public | In the path | In the query | In the body | Header | Hostile strings sent |
|---|---|---|---|---|---|---|---|
| API-STA-01 | POST /api/admin/v1/auth/sign-in | yes | an extra segment | a made-up parameter | email, password | Idempotency-Key | H1 to H6 in each place |
| API-STA-02 | POST /api/admin/v1/auth/second-step | yes | an extra segment | a made-up parameter | code | Idempotency-Key | H1 to H6 in each place |
| API-STA-03 | POST /api/admin/v1/auth/token/refresh | no | an extra segment | a made-up parameter | a made-up field | Idempotency-Key | H1 to H6 in each place |
| API-STA-04 | POST /api/admin/v1/auth/sign-out | no | an extra segment | a made-up parameter | a made-up field | Idempotency-Key | H1 to H6 in each place |
| API-STA-05 | POST /api/admin/v1/auth/password/forgot | yes | an extra segment | a made-up parameter | email | Idempotency-Key | H1 to H6 in each place |
| API-STA-06 | POST /api/admin/v1/auth/password/reset | yes | an extra segment | a made-up parameter | token, newPassword | Idempotency-Key | H1 to H6 in each place |
| API-STA-07 | POST /api/admin/v1/auth/invitations/accept | yes | an extra segment | a made-up parameter | token, password | Idempotency-Key | H1 to H6 in each place |
| API-STA-08 | GET /api/admin/v1/auth/me | no | an extra segment | a made-up parameter | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| API-ACC-01 | GET /api/admin/v1/users | no | an extra segment | limit, cursor, search, role, status | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| API-ACC-02 | POST /api/admin/v1/users/invitations | no | an extra segment | a made-up parameter | name, email, role | Idempotency-Key | H1 to H6 in each place |
| API-ACC-03 | POST /api/admin/v1/users/{userId}/invitation/resend | no | userId | a made-up parameter | a made-up field | Idempotency-Key | H1 to H6 in each place |
| API-ACC-04 | PATCH /api/admin/v1/users/{userId}/role | no | userId | a made-up parameter | role | Idempotency-Key | H1 to H6 in each place |
| API-ACC-05 | POST /api/admin/v1/users/{userId}/deactivate | no | userId | a made-up parameter | a made-up field | Idempotency-Key | H1 to H6 in each place |
| API-ACC-06 | POST /api/admin/v1/users/{userId}/reactivate | no | userId | a made-up parameter | a made-up field | Idempotency-Key | H1 to H6 in each place |
| API-ACC-07 | GET /api/admin/v1/users/roles | no | an extra segment | a made-up parameter | none sent; a body is ignored or refused | - | H1 to H6 in each place |

Company and tenant scope manifest: every route with an identifier in the path, the scope rule, and the case that proves the limit.

| Route | Identifier in the path | Scope rule | Proving case or reason |
|---|---|---|---|
| API-ACC-03 POST /api/admin/v1/users/{userId}/invitation/resend | userId | Tenant filter from the token (row-level security); an id of another tenant answers as not found | TC-STF01-005-S01 |
| API-ACC-04 PATCH /api/admin/v1/users/{userId}/role | userId | Tenant filter from the token (row-level security); an id of another tenant answers as not found | TC-STF01-008-S02 |
| API-ACC-05 POST /api/admin/v1/users/{userId}/deactivate | userId | Tenant filter from the token (row-level security); an id of another tenant answers as not found | TC-STF01-008-S02 |
| API-ACC-06 POST /api/admin/v1/users/{userId}/reactivate | userId | Tenant filter from the token (row-level security); an id of another tenant answers as not found | TC-STF01-008-S02 |

## 5. Authentication status matrix

Staff sign-in, session, password and invitation paths. User states from the stories of EPIC-STF-01 and the test accounts of D3. Fields changed by a method that writes a password are listed under the table.

Rule: one case for each user state of each path. Each cell below is one run of the parametrised test that is carried by the case named in the last column (no id is added to the trace).

| Path | S1 Active | S2 Active, role needs the second step | S3 Deactivated | S4 Locked (5 failed tries, 15 minutes) | S5 Invited, not accepted | S6 Invitation expired | S7 Tenant suspended | S8 Password past its allowed age | Carried by case |
|---|---|---|---|---|---|---|---|---|---|
| API-STA-01 POST sign-in | 200 session started (no second step) | 200 first proof only, no token (the password alone never issues a token) | 401 CREDENTIALS_INVALID, same answer and delay as a wrong password, try counted | 423 ACCOUNT_LOCKED with lockedUntil, even for the right password | 401 CREDENTIALS_INVALID (no password set yet) (suggested) | 401 CREDENTIALS_INVALID (suggested) | 403 TENANT_SUSPENDED after the right password, no session | 200 passwordExpired true, no session, only a password change is allowed | TC-STF01-001-S01 |
| API-STA-02 POST second-step | 401 CODE_INVALID (no proof from step one) (suggested) | 200 session started with the right code; wrong, reused or late code 401 CODE_INVALID, counted with step one | 401 CODE_INVALID, same answer | 423 ACCOUNT_LOCKED with lockedUntil | 401 CODE_INVALID (suggested) | 401 CODE_INVALID (suggested) | 401 CODE_INVALID (no proof exists: step one refused) (suggested) | 401 CODE_INVALID (no proof exists) (suggested) | TC-STF01-002-S01 |
| API-STA-03 POST token refresh | 200 new access value; the refresh value works once | 200 as S1; reuse of the value 401 and the whole session family ends | 401 UNAUTHORIZED (sessions ended at deactivation) | 401 UNAUTHORIZED or 200 until the session ends (decision D-1) (suggested) | 401 UNAUTHORIZED (no session) | 401 UNAUTHORIZED (no session) | 401 UNAUTHORIZED (sessions ended at suspension) (suggested) | 401 UNAUTHORIZED (no session) | TC-STF01-003-S01 |
| API-STA-04 POST sign-out | 200 session ended; a later call 401 | 200 session ended; a later call 401 | 401 UNAUTHORIZED (no session) | 200 session ended if one exists (suggested) | 401 UNAUTHORIZED (no session) | 401 UNAUTHORIZED (no session) | 401 UNAUTHORIZED (no session) (suggested) | 401 UNAUTHORIZED (no session) | TC-STF01-003-S01 |
| API-STA-05 POST password forgot | 202 same body and time; link sent | 202 same body and time; link sent | 202 same body and time; nothing sent (suggested) | 202 same body and time; link sent (a reset does not clear the lock, see API-STA-06) | 202 same body and time; nothing sent (suggested) | 202 same body and time; nothing sent (suggested) | 202 same body and time; nothing sent (suggested) | 202 same body and time; link sent | TC-STF01-004-S01, TC-STF01-004-S02, TC-STF01-004-S03, TC-STF01-004-S04 |
| API-STA-06 POST password reset | 200 password changed, other sessions ended, link used | 200 password changed; the second step stays required at the next sign-in | 410 LINK_EXPIRED; user stays Deactivated, password unchanged (a past defect: a reset worked for an inactive user) | 200 password changed; lockedUntil and the failed-try count NOT cleared (decision D-2) (suggested) | 410 LINK_EXPIRED; user stays Invited (suggested) | 410 LINK_EXPIRED; user stays Invited (suggested) | 403 TENANT_SUSPENDED; nothing changed (suggested) | 200 password changed, password age restarts, passwordExpired no longer returned | TC-STF01-004-S01, TC-STF01-004-S02, TC-STF01-004-S03, TC-STF01-004-S04 |
| API-STA-07 POST invitation accept | 410 INVITATION_EXPIRED (link already used) | 410 INVITATION_EXPIRED (link already used) | 410 INVITATION_EXPIRED (deactivated in between), user stays Deactivated | 410 INVITATION_EXPIRED; lock unchanged (suggested) | 200 password set, user becomes Active; wrong policy 422 and the link stays usable | 410 INVITATION_EXPIRED; user stays Invited; an administrator resends (API-ACC-03) | 403 TENANT_SUSPENDED; user stays Invited (suggested) | not applicable (no password yet) | TC-STF01-006-S01, TC-STF01-006-S02 |
| API-STA-08 GET me | 200 own user, role and menu | 200 own user, role and menu | 401 UNAUTHORIZED | 401 UNAUTHORIZED or 200 until the session ends (decision D-1) (suggested) | 401 UNAUTHORIZED (no session) | 401 UNAUTHORIZED (no session) | 401 UNAUTHORIZED (sessions ended) (suggested) | 401 UNAUTHORIZED (no session) | TC-STF01-003-S01 |
| API-ACC-02 POST invite user (by a Tenant Administrator, state of the invited e-mail) | 409 CONFLICT, nothing saved | 409 CONFLICT, nothing saved | 409 CONFLICT, nothing saved (suggested) | 409 CONFLICT, nothing saved | 409 CONFLICT (use resend) | 409 CONFLICT (use resend) | 403 TENANT_SUSPENDED for the inviting administrator (suggested) | 409 CONFLICT, nothing saved | TC-STF01-005-S04 |
| API-ACC-03 POST invitation resend (state of the target user) | 409 CONFLICT (user not Invited) | 409 CONFLICT (user not Invited) | 409 CONFLICT (user not Invited) | 409 CONFLICT (user not Invited) | 200 fresh link | 200 fresh link, old link ends | 403 TENANT_SUSPENDED (suggested) | 409 CONFLICT (user not Invited) | TC-STF01-005-S04 |

Test accounts by state: S1 hero-content; S2 platform-admin; S3 hero-content-deactivated; S4 hero-admin-locked; S5 a new invitation made in the test; S6 hero-invite-expired; S7 suspended-admin; S8 set in the test (password_changed_at moved back).

Fields a password-writing method changes (a side effect is a visible line, not a surprise):

| Method | Fields it changes | Fields it must NOT change |
|---|---|---|
| API-STA-06 reset (StaffPasswordWriter.store) | password hash, password_changed_at, password history entry; the reset link marked used; the user's other sessions ended; one audit entry | status, role, lock count and lockedUntil, second-step secret (decision D-2 for the lock) |
| API-STA-07 accept invitation | password hash, password_changed_at, password history entry, status Invited to Active; the invitation link marked used; one audit entry | role, tenant, lock fields |
| Password change from the expired-password page (StaffPasswordWriter.store) | password hash, password_changed_at, password history entry; passwordExpired no longer returned | status, role, lock fields |

Cells marked (suggested) are not stated in a story; the decisions D-1 to D-4 are listed in the project coverage page.

## 6. Real-environment skips

A control that needs the real environment (headers behind the load balancer, certificates, container user, alarms, stored-data settings) runs there; outside it the test is skipped by name and the owner answers for it. Controls proved only by a build step run in the pipeline and are skipped by name outside it.

None: every case of the epic runs in the unit or integration run.

## 7. Sources and checks

Sources: the stories file of the epic (criteria, OWASP map, contracts), the trace file, the OWASP control table of the LLD, the secure-coding baseline, the test-data index, the contract files, the SUBTASKS documents. The functional document and the trace are not changed.

Checks run by the build: every S id of the trace appears once and no other id appears; every control row of the LLD for a story with a case is carried by a case; every OWASP code the LLD claims has a case or an N/A reason. Cases whose LLD row was matched by criterion only (not by story): 10; cases with no card in the LLD: 0.
