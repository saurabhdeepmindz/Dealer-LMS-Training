# Security test cases - EPIC-TNT-02 Models, avatar mapping, limits and usage metering (v0.1)

Colours: black text is stated; text marked (suggested) is a project suggestion for the team to confirm.

[TOC]

## 1. Purpose and how to read

This document gives, for every security case (letter S) of the epic, the criterion `AC-SEC`, the control the low-level design names, the internal OWASP tag, the abuse steps, the expected answer, the test layer, the data set and account, the sub-task card and where the case must run. The case ids are exactly the ids of the trace file of the epic; no id is added. It is generated from the stories file, the trace, the LLD control table, the test-data index, the baseline and the contracts; do not edit it by hand.

The OWASP codes (A01 to A10, 2021 list) are internal tags that trace each control to its test. This document is not an OWASP compliance claim, a certification or a penetration test (VAPT).

| Item | Value |
|---|---|
| Epic | EPIC-TNT-02 Models, avatar mapping, limits and usage metering |
| Security cases (S) | 30 in 11 stories |
| Cases by OWASP tag | A01 11, A02 2, A03 7, A04 6, A09 4 |
| Cases by layer | Playwright 3, pytest API 27 |
| Cases that need the real environment or the pipeline | 0 (named skips with owners in section 6) |
| Controls with no case (N/A in the LLD or the baseline) | 5 (reasons in section 3) |
| Routes in the sweep | 7 |
| Authentication status matrix | not needed: the epic has no sign-in, session renewal or password path |

Layers. pytest API: a call to the route of the test application. Jest unit: a unit test of a back-end class (hash, mask, signature, allow-list). Playwright and Vitest component: a screen test in a real browser, or a component test, for a front-end story. Pipeline scan, Configuration check and Review record: controls of the baseline that are proved by a build step, a setting or a written record.

Tag. Every automated test carries `// @owasp <A-code> <AC-SEC id>  (<control>)` so the OWASP check can trace it; the tag is shown in the third column.

## 2. Security cases by story

### US-TNT02-001 Platform administrator keeps the catalogue and the platform default set (phase 1)

Type BE | actor Platform Administrator | routes: API-PLT-07 GET /api/admin/v1/platform/models, API-PLT-08 PUT /api/admin/v1/platform/models/default

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-TNT02-001-S01 | AC-SEC-TNT02-45-01 (AC-US-TNT02-001-08): Given a caller who is not a Platform Administrator (a Tenant Administrator, Content Owner or a customer), when they call API-PLT-07 or API-PLT-08, then the call is refused with the standard error and a security-log entry is written. | `@owasp A01 AC-SEC-TNT02-45-01  (Only a Platform Administrator may map a tenant or save the default set)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as hero-admin (Tenant Administrator) instead of platform-admin; the same call must be refused although the screen hides the button.<br>3. Send a body or query field that names another tenant or dealer; the field must be ignored.<br>4. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-TNT02-001-S02 | AC-SEC-TNT02-45-02 (AC-US-TNT02-001-09): Given a saved default set, when it is saved, then the audit log shows who, the old set and the new set, and when. | `@owasp A09 AC-SEC-TNT02-45-02  (Every default or mapping save is audited with who, tenant, old set, new set and when)` | 1. Send a body or query field that names another tenant or dealer; the field must be ignored.<br>2. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | one audit or security-log record per event: who, what, when, tenant, reason; no secret or unmasked personal value; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: the event of the control (who, what, when, tenant). |
| TC-TNT02-001-S03 | AC-SEC-TNT02-45-04 (AC-US-TNT02-001-10): Given a request with a wrong type, an unknown catalogue id or a voice length out of range, when it is sent to API-PLT-08, then it is refused with a field error and nothing is stored. | `@owasp A03 AC-SEC-TNT02-45-04  (A wrong type or an unknown catalogue id is refused with a field error and nothing is)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-TNT02-001-S04 | AC-SEC-TNT02-45-05 (AC-US-TNT02-001-11): Given the same save sent twice (double click or retry), when the second arrives, then the result is the same and one audit entry per real change is written. | `@owasp A04 AC-SEC-TNT02-45-05  (The same save sent twice gives the same result and one audit entry per real change)` | 1. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay).<br>2. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | the second call has no second effect and returns the first result (or 409 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-TNT02-001-S01 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases, D1 Platform masters | own: platform-admin; wrong role: hero-admin (Tenant Administrator) | ST-TNT02-002-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TNT02-001-S02 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases, D1 Platform masters | own: platform-admin | ST-TNT02-002-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TNT02-001-S03 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases, D1 Platform masters | own: platform-admin | ST-TNT02-001-BE-05 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TNT02-001-S04 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases, D1 Platform masters | own: platform-admin | ST-TNT02-001-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-TNT02-001 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A03 | A wrong type or an unknown catalogue id is refused with a field error and nothing is stored | ModelSetPolicy.assertValid | ST-TNT02-001-BE-05 | AC-SEC-TNT02-45-04 | TC-TNT02-001-S03 |
| A04 | The same save sent twice gives the same result and one audit entry per real change | ModelCatalogueController.saveDefault | ST-TNT02-001-BE-01 | AC-SEC-TNT02-45-05 | TC-TNT02-001-S04 |

### US-TNT02-002 Platform administrator maps a tenant to the default set or its own set (phase 1)

Type BE | actor Platform Administrator | routes: API-PLT-09 PUT /api/admin/v1/platform/tenants/{tenantId}/models

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-TNT02-002-S01 | AC-SEC-TNT02-45-01 (AC-US-TNT02-002-08): Given a caller who is not a Platform Administrator, when they call API-PLT-09, then the call is refused with the standard error and a security-log entry is written. | `@owasp A01 AC-SEC-TNT02-45-01  (Only a Platform Administrator may map a tenant or save the default set)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as hero-admin (Tenant Administrator) instead of platform-admin; the same call must be refused although the screen hides the button.<br>3. Send a body or query field that names another tenant or dealer; the field must be ignored.<br>4. Replace `{tenantId}` in the path with an id of another tenant (D2 or D5) and with a made-up id.<br>5. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-TNT02-002-S02 | AC-SEC-TNT02-45-02 (AC-US-TNT02-002-09): Given a tenant mapping, when it is saved, then the audit log shows who, which tenant, the old set and the new set, and when. | `@owasp A09 AC-SEC-TNT02-45-02  (Every default or mapping save is audited with who, tenant, old set, new set and when)` | 1. Send a body or query field that names another tenant or dealer; the field must be ignored.<br>2. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | one audit or security-log record per event: who, what, when, tenant, reason; no secret or unmasked personal value; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: the event of the control (who, what, when, tenant). |
| TC-TNT02-002-S03 | AC-SEC-TNT02-45-03 (AC-US-TNT02-002-10): Given a provider key supplied for a tenant, when any response, log line or screen is produced, then the key is never shown in full (at most the last four characters). | `@owasp A02 AC-SEC-TNT02-45-03  (A provider key is never shown in full: at most its last four characters)` | 1. Send a body or query field that names another tenant or dealer; the field must be ignored.<br>2. Replace `{tenantId}` in the path with an id of another tenant (D2 or D5) and with a made-up id.<br>3. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value. | the plain value is found in no response, error body, log line or stored field; a masked or hashed form only; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-TNT02-002-S04 | AC-SEC-TNT02-45-04 (AC-US-TNT02-002-11): Given a request with a wrong type or an unknown catalogue id, when it is sent to API-PLT-09, then it is refused with a field error and nothing is stored. | `@owasp A03 AC-SEC-TNT02-45-04  (A wrong type or an unknown catalogue id is refused with a field error and nothing is)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-TNT02-002-S05 | AC-SEC-TNT02-45-05 (AC-US-TNT02-002-12): Given the same mapping save sent twice (double click or retry), when the second arrives, then the result is the same and one audit entry per real change is written. | `@owasp A04 AC-SEC-TNT02-45-05  (The same save sent twice gives the same result and one audit entry per real change)` | 1. Send a body or query field that names another tenant or dealer; the field must be ignored.<br>2. Replace `{tenantId}` in the path with an id of another tenant (D2 or D5) and with a made-up id.<br>3. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay).<br>4. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | the second call has no second effect and returns the first result (or 409 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-TNT02-002-S01 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases, D1 Platform masters | own: platform-admin; wrong role: hero-admin (Tenant Administrator) | ST-TNT02-002-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TNT02-002-S02 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases, D1 Platform masters | own: platform-admin | ST-TNT02-002-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TNT02-002-S03 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases, D1 Platform masters | own: platform-admin | ST-TNT02-002-BE-05 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TNT02-002-S04 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases, D1 Platform masters | own: platform-admin | ST-TNT02-001-BE-05 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TNT02-002-S05 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases, D1 Platform masters | own: platform-admin | ST-TNT02-001-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-TNT02-002 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | Only a Platform Administrator may map a tenant or save the default set; others get the standard refusal and a security-log entry | ModelMappingController.map | ST-TNT02-002-BE-01 | AC-SEC-TNT02-45-01 | TC-TNT02-002-S01 |
| A02 | A provider key is never shown in full: at most its last four characters | ProviderKeyMask.show | ST-TNT02-002-BE-05 | AC-SEC-TNT02-45-03 | TC-TNT02-002-S03 |
| A09 | Every default or mapping save is audited with who, tenant, old set, new set and when | TenantModelMappingService.map | ST-TNT02-002-BE-03 | AC-SEC-TNT02-45-02 | TC-TNT02-002-S02 |

### US-TNT02-003 Platform administrator sets limits, switches and voice length for a tenant (phase 1)

Type BE | actor Platform Administrator | routes: API-PLT-11 PUT /api/admin/v1/platform/tenants/{tenantId}/limits

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-TNT02-003-S01 | AC-SEC-TNT02-46-01 (AC-US-TNT02-003-08): Given a caller who is not a Platform Administrator, when they call API-PLT-11, then the call is refused with the standard error and a security-log entry. | `@owasp A01 AC-SEC-TNT02-46-01  (Only a Platform Administrator may read all tenants' usage or set limits)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as hero-admin (Tenant Administrator) instead of platform-admin; the same call must be refused although the screen hides the button.<br>3. Send a body or query field that names another tenant or dealer; the field must be ignored.<br>4. Replace `{tenantId}` in the path with an id of another tenant (D2 or D5) and with a made-up id.<br>5. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again.<br>6. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-TNT02-003-S02 | AC-SEC-TNT02-46-02 (AC-US-TNT02-003-09): Given a Tenant Administrator, when they call API-PLT-11, then they get the refusal; the tenant can only ask for a change (US-TNT02-008). | `@owasp A01 AC-SEC-TNT02-46-02  (A Tenant Administrator calling the all-tenants usage gets the refusal)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as hero-admin (Tenant Administrator) instead of platform-admin; the same call must be refused although the screen hides the button.<br>3. Send a body or query field that names another tenant or dealer; the field must be ignored.<br>4. Replace `{tenantId}` in the path with an id of another tenant (D2 or D5) and with a made-up id. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-TNT02-003-S03 | AC-SEC-TNT02-46-03 (AC-US-TNT02-003-10): Given a limit, switch or length is saved for a tenant, when it is saved, then the audit log shows who, which tenant, which fields, old and new values, and when. | `@owasp A09 AC-SEC-TNT02-46-03  (Saving limits, switches or length is audited with fields, old and new values)` | 1. Send a body or query field that names another tenant or dealer; the field must be ignored.<br>2. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again.<br>3. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; one audit or security-log record per event: who, what, when, tenant, reason; no secret or unmasked personal value; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: the event of the control (who, what, when, tenant). |
| TC-TNT02-003-S04 | AC-SEC-TNT02-46-04 (AC-US-TNT02-003-11): Given a limit value that is out of range, not a whole number or a text, when it is sent, then it is refused with a field error. | `@owasp A03 AC-SEC-TNT02-46-04  (A limit that is out of range, not a whole number or a text is refused with a field error)` | 1. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again.<br>2. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>3. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>4. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-TNT02-003-S05 | AC-SEC-TNT02-46-05 (AC-US-TNT02-003-12): Given two saves for the same tenant at the same moment, when the second arrives with an old version, then it is refused as a conflict and nothing is overwritten. | `@owasp A04 AC-SEC-TNT02-46-05  (Two saves at the same moment: the one with an old version is refused as a conflict)` | 1. Send a body or query field that names another tenant or dealer; the field must be ignored.<br>2. Replace `{tenantId}` in the path with an id of another tenant (D2 or D5) and with a made-up id.<br>3. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result (or 409 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-TNT02-003-S01 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states | own: platform-admin; wrong role: hero-admin (Tenant Administrator) | ST-TNT02-003-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TNT02-003-S02 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states | own: platform-admin; wrong role: hero-admin (Tenant Administrator) | ST-TNT02-006-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TNT02-003-S03 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states | own: platform-admin | ST-TNT02-003-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TNT02-003-S04 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states | own: platform-admin | ST-TNT02-003-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TNT02-003-S05 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states | own: platform-admin | ST-TNT02-003-BE-06 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-TNT02-003 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | Only a Platform Administrator may read all tenants' usage or set limits | TenantLimitController.set | ST-TNT02-003-BE-01 | AC-SEC-TNT02-46-01 | TC-TNT02-003-S01 |
| A03 | A limit that is out of range, not a whole number or a text is refused with a field error | LimitValuePolicy.assertValid | ST-TNT02-003-BE-04 | AC-SEC-TNT02-46-04 | TC-TNT02-003-S04 |
| A04 | Two saves at the same moment: the one with an old version is refused as a conflict | TenantLimitRepository.saveIfVersion | ST-TNT02-003-BE-06 | AC-SEC-TNT02-46-05 | TC-TNT02-003-S05 |
| A09 | Saving limits, switches or length is audited with fields, old and new values | TenantLimitService.set | ST-TNT02-003-BE-03 | AC-SEC-TNT02-46-03 | TC-TNT02-003-S03 |

### US-TNT02-004 Platform counts every use per tenant and month (phase 1)

Type BE | actor Platform Administrator | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-TNT02-004-S01 | AC-SEC-TNT02-X-02 (AC-US-TNT02-004-04): Given a count or a limit of one tenant, when logs or reports are written, then no customer name, mobile number or provider key is in them. | `@owasp A02 AC-SEC-TNT02-X-02  (No customer name, mobile number or provider key is in a count, log or report)` | 1. Send a body or query field that names another tenant or dealer; the field must be ignored.<br>2. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again.<br>3. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value. | past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; the plain value is found in no response, error body, log line or stored field; a masked or hashed form only; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-TNT02-004-S01 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states | own: platform-admin | ST-TNT02-004-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-TNT02-004 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A02 | No customer name, mobile number or provider key is in a count, log or report | UsageMeter.record | ST-TNT02-004-BE-01 | AC-SEC-TNT02-X-02 | TC-TNT02-004-S01 |

### US-TNT02-005 Platform warns at 80 percent and stops a capability at its limit (phase 1)

Type BE | actor Tenant Administrator, Platform Administrator | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-TNT02-005-S01 | AC-SEC-TNT02-X-01 (AC-US-TNT02-005-07): Given the usage roll-up or the limit check fails inside the platform, when the chat asks whether a capability may be used, then the answer is 'not allowed' for the paid capabilities (fail closed), and the assistant answers from approved content only. | `@owasp A04 AC-SEC-TNT02-X-01  (If the check or the roll-up fails, paid capabilities are 'not allowed' (fail closed))` | 1. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again.<br>2. Make the permission or token check fail on purpose (stub raises); the request must be refused, never allowed. | past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; a failing check refuses (401 or 403 or 503), it never allows; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-TNT02-005-S01 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states | own: hero-admin | ST-TNT02-005-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-TNT02-005 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A04 | If the check or the roll-up fails, paid capabilities are 'not allowed' (fail closed); the assistant keeps answering from approved content | LimitChecker.mayUse | ST-TNT02-005-BE-01 | AC-SEC-TNT02-X-01 | TC-TNT02-005-S01 |

### US-TNT02-006 Platform administrator reads usage against limits for all tenants (phase 1)

Type BE | actor Platform Administrator | routes: API-PLT-10 GET /api/admin/v1/platform/limits

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-TNT02-006-S01 | AC-SEC-TNT02-46-01 (AC-US-TNT02-006-05): Given a caller who is not a Platform Administrator, when they call API-PLT-10, then the call is refused with the standard error and a security-log entry. | `@owasp A01 AC-SEC-TNT02-46-01  (Only a Platform Administrator may read all tenants' usage or set limits)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as hero-admin (Tenant Administrator) instead of platform-admin; the same call must be refused although the screen hides the button.<br>3. Send a body or query field that names another tenant or dealer; the field must be ignored.<br>4. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again.<br>5. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-TNT02-006-S02 | AC-SEC-TNT02-46-02 (AC-US-TNT02-006-06): Given a Tenant Administrator, when they call API-PLT-10, then they get the refusal, not their own row; their own figures come only from API-RES-06 for their tenant. | `@owasp A01 AC-SEC-TNT02-46-02  (A Tenant Administrator calling the all-tenants usage gets the refusal)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as hero-admin (Tenant Administrator) instead of platform-admin; the same call must be refused although the screen hides the button.<br>3. Send a body or query field that names another tenant or dealer; the field must be ignored. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-TNT02-006-S03 | AC-SEC-TNT02-46-06 (AC-US-TNT02-006-07): Given the usage list asks for many tenants, when a page size above the maximum or an unknown sort name is sent, then it is refused. | `@owasp A04 AC-SEC-TNT02-46-06  (A page size above the maximum or an unknown sort name is refused)` | 1. Send a body or query field that names another tenant or dealer; the field must be ignored.<br>2. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>3. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay). | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-TNT02-006-S04 | AC-SEC-TNT02-46-07 (AC-US-TNT02-006-08): Given the exported file is requested, when it is downloaded, then it is reached only through a short-lived address for the requesting Platform Administrator. | `@owasp A01 AC-SEC-TNT02-46-07  (The exported file is reached only through a short-lived address for the requesting)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as hero-admin (Tenant Administrator) instead of platform-admin; the same call must be refused although the screen hides the button.<br>3. Give an internal address, a link-local address and a redirecting address wherever the server would fetch a user-supplied address; stub a slow and a failing outside system. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); an address not on the allow-list: 422 VALIDATION_FAILED, no outgoing call; a slow outside system: timeout inside the stated time, a clear error, no hang; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-TNT02-006-S01 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states | own: platform-admin; wrong role: hero-admin (Tenant Administrator) | ST-TNT02-003-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TNT02-006-S02 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states | own: platform-admin; wrong role: hero-admin (Tenant Administrator) | ST-TNT02-006-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TNT02-006-S03 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states | own: platform-admin | ST-TNT02-006-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TNT02-006-S04 | pytest API | D3 Staff accounts, D2 Tenants, D7 Limits and sign-in states | own: platform-admin; wrong role: hero-admin (Tenant Administrator) | ST-TNT02-006-BE-06 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-TNT02-006 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | A Tenant Administrator calling the all-tenants usage gets the refusal; own figures only from API-RES-06 | PlatformLimitsController.list | ST-TNT02-006-BE-01 | AC-SEC-TNT02-46-02 | TC-TNT02-006-S02 |
| A01 | The exported file is reached only through a short-lived address for the requesting Platform Administrator | UsageExportPort.start | ST-TNT02-006-BE-06 | AC-SEC-TNT02-46-07 | TC-TNT02-006-S04 |
| A04 | A page size above the maximum or an unknown sort name is refused | UsageReportService.listAll | ST-TNT02-006-BE-04 | AC-SEC-TNT02-46-06 | TC-TNT02-006-S03 |

### US-TNT02-007 Tenant administrator reads the tenant's own usage against its limits (phase 1)

Type BE | actor Tenant Administrator | routes: API-RES-06 GET /api/admin/v1/reports/usage

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-TNT02-007-S01 | AC-SEC-TNT02-38-01 (AC-US-TNT02-007-06): Given a Tenant Administrator, when they change a tenant id or customer id in the request to API-RES-06, API-RES-07 (US-TEN03-005) or API-RES-08 (US-TEN03-005), then only their own tenant's data is returned or changed. | `@owasp A01 AC-SEC-TNT02-38-01  (A changed tenant id in the request has no effect: only the caller's tenant is read or)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as hero-content (Content Owner) instead of hero-admin; the same call must be refused although the screen hides the button.<br>3. Call it as demo-admin, then as hero-admin with a body or query field naming another tenant or dealer: the field must be ignored. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-TNT02-007-S02 | AC-SEC-TNT02-38-02 (AC-US-TNT02-007-07): Given a caller who is not a Tenant Administrator or Platform Administrator, when they call API-RES-06, then the call is refused with the standard error and a security-log entry. | `@owasp A01 AC-SEC-TNT02-38-02  (A caller who is not a Tenant Administrator or Platform Administrator is refused and logged)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as hero-content (Content Owner) instead of hero-admin; the same call must be refused although the screen hides the button.<br>3. Call it as demo-admin, then as hero-admin with a body or query field naming another tenant or dealer: the field must be ignored.<br>4. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-TNT02-007-S01 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D2 Tenants | own: hero-admin; wrong role: hero-content (Content Owner); other tenant: demo-admin | ST-TNT02-007-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TNT02-007-S02 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D2 Tenants | own: hero-admin; wrong role: hero-content (Content Owner); other tenant: demo-admin | ST-TNT02-007-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-TNT02-007 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | A changed tenant id in the request has no effect: only the caller's tenant is read or changed | TenantUsageController.read | ST-TNT02-007-BE-01 | AC-SEC-TNT02-38-01 | TC-TNT02-007-S01 |
| A01 | A caller who is not a Tenant Administrator or Platform Administrator is refused and logged | TenantUsageController.read | ST-TNT02-007-BE-01 | AC-SEC-TNT02-38-02 | TC-TNT02-007-S02 |

### US-TNT02-008 Tenant administrator asks the platform owner to change a limit (phase 1)

Type BE | actor Tenant Administrator | routes: API-SET-09 POST /api/admin/v1/settings/limit-change-requests

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-TNT02-008-S01 | AC-SEC-TNT02-38-01 (AC-US-TNT02-008-03): Given a Tenant Administrator, when they change a tenant id in the request to API-SET-09, then only their own tenant's data is changed. | `@owasp A01 AC-SEC-TNT02-38-01  (A changed tenant id in the request has no effect: only the caller's tenant is read or)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as hero-content (Content Owner) instead of hero-admin; the same call must be refused although the screen hides the button.<br>3. Call it as demo-admin, then as hero-admin with a body or query field naming another tenant or dealer: the field must be ignored. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-TNT02-008-S02 | AC-SEC-TNT02-38-02 (AC-US-TNT02-008-04): Given a caller who is not a Tenant Administrator or Platform Administrator, when they call API-SET-09, then the call is refused with the standard error and a security-log entry. | `@owasp A01 AC-SEC-TNT02-38-02  (A caller who is not a Tenant Administrator or Platform Administrator is refused and logged)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as hero-content (Content Owner) instead of hero-admin; the same call must be refused although the screen hides the button.<br>3. Call it as demo-admin, then as hero-admin with a body or query field naming another tenant or dealer: the field must be ignored.<br>4. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-TNT02-008-S03 | AC-SEC-TNT02-38-03 (AC-US-TNT02-008-05): Given the reason text of a change request holds markup, script or a very long text, when it is sent, then it is limited in length and stored and shown as plain text. | `@owasp A03 AC-SEC-TNT02-38-03  (The reason of a change request is limited in length and stored as plain text)` | 1. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again.<br>2. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>3. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>4. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-TNT02-008-S04 | AC-SEC-TNT02-38-04 (AC-US-TNT02-008-06): Given a change request, when it is sent twice by a double click, then one request is stored. | `@owasp A04 AC-SEC-TNT02-38-04  (A double click on Send makes one request)` | 1. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result (or 409 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-TNT02-008-S05 | AC-SEC-TNT02-38-05 (AC-US-TNT02-008-07): Given a change request is sent, when it is stored, then the audit log shows who, which limit, the new number and when. | `@owasp A09 AC-SEC-TNT02-38-05  (A change request is audited with who, which limit, new number and when)` | 1. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again.<br>2. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; one audit or security-log record per event: who, what, when, tenant, reason; no secret or unmasked personal value; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: the event of the control (who, what, when, tenant). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-TNT02-008-S01 | pytest API | D3 Staff accounts, D7 Limits and sign-in states, D2 Tenants | own: hero-admin; wrong role: hero-content (Content Owner); other tenant: demo-admin | ST-TNT02-007-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TNT02-008-S02 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D2 Tenants | own: hero-admin; wrong role: hero-content (Content Owner); other tenant: demo-admin | ST-TNT02-007-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TNT02-008-S03 | pytest API | D3 Staff accounts, D7 Limits and sign-in states, D2 Tenants | own: hero-admin | ST-TNT02-008-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TNT02-008-S04 | pytest API | D3 Staff accounts, D7 Limits and sign-in states, D2 Tenants | own: hero-admin | ST-TNT02-008-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TNT02-008-S05 | pytest API | D3 Staff accounts, D7 Limits and sign-in states, D2 Tenants | own: hero-admin | ST-TNT02-008-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-TNT02-008 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A03 | The reason of a change request is limited in length and stored as plain text | LimitChangeRequestController.send | ST-TNT02-008-BE-01 | AC-SEC-TNT02-38-03 | TC-TNT02-008-S03 |
| A04 | A double click on Send makes one request | LimitChangeRequestController.send | ST-TNT02-008-BE-01 | AC-SEC-TNT02-38-04 | TC-TNT02-008-S04 |
| A09 | A change request is audited with who, which limit, new number and when | LimitChangeRequestService.send | ST-TNT02-008-BE-03 | AC-SEC-TNT02-38-05 | TC-TNT02-008-S05 |

### US-TNT02-011 Platform administrator sets the default models and maps tenants (phase 2)

Type FE | actor Platform Administrator | routes: API-PLT-07 GET /api/admin/v1/platform/models, API-PLT-08 PUT /api/admin/v1/platform/models/default, API-PLT-09 PUT /api/admin/v1/platform/tenants/{tenantId}/models

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-TNT02-011-S01 | AC-SEC-TNT02-45-06 (AC-US-TNT02-011-06): Given a catalogue name or a tenant name shown in the table, when it holds markup or script, then it is shown as plain text. | `@owasp A03 AC-SEC-TNT02-45-06  (Catalogue and tenant names with markup are shown as plain text)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-TNT02-011-S01 | Playwright | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases, D1 Platform masters | own: platform-admin | ST-TNT02-011-FE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-TNT02-011 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A03 | Catalogue and tenant names with markup are shown as plain text | TenantMappingTable.render | ST-TNT02-011-FE-03 | AC-SEC-TNT02-45-06 | TC-TNT02-011-S01 |

### US-TNT02-012 Platform administrator sees usage against limits and sets limits (phase 2)

Type FE | actor Platform Administrator | routes: API-PLT-10 GET /api/admin/v1/platform/limits, API-PLT-11 PUT /api/admin/v1/platform/tenants/{tenantId}/limits

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-TNT02-012-S01 | AC-SEC-TNT02-46-08 (AC-US-TNT02-012-07): Given a tenant name that holds markup or script, when the table shows it, then it is shown as plain text. | `@owasp A03 AC-SEC-TNT02-46-08  (A tenant name with markup is shown as plain text in the table)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-TNT02-012-S01 | Playwright | D3 Staff accounts, D2 Tenants, D7 Limits and sign-in states | own: platform-admin | ST-TNT02-012-FE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-TNT02-012 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A03 | A tenant name with markup is shown as plain text in the table | UsageTable.render | ST-TNT02-012-FE-02 | AC-SEC-TNT02-46-08 | TC-TNT02-012-S01 |

### US-TNT02-013 Tenant administrator sees usage against limits and asks for a change (phase 2)

Type FE | actor Tenant Administrator | routes: API-RES-06 GET /api/admin/v1/reports/usage, API-SET-09 POST /api/admin/v1/settings/limit-change-requests

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-TNT02-013-S01 | AC-SEC-TNT02-38-06 (AC-US-TNT02-013-08): Given the Request a change dialog, when the reason is shown on the platform side, then it is shown as plain text. | `@owasp A03 AC-SEC-TNT02-38-06  (The reason is shown as plain text wherever it is displayed)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-TNT02-013-S01 | Playwright | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D2 Tenants | own: hero-admin | ST-TNT02-013-FE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-TNT02-013 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A03 | The reason is shown as plain text wherever it is displayed | RequestChangeDialog.submit | ST-TNT02-013-FE-03 | AC-SEC-TNT02-38-06 | TC-TNT02-013-S01 |

## 3. Controls with no case (N/A)

A control marked N/A in the baseline or in the LLD gets no case; the reason is kept so a reviewer can disagree.

| Code | Where marked | Control | Reason |
|---|---|---|---|
| A05 | LLD EPIC-TNT-02 | Settings, headers and error detail | headers, cookies and error bodies are the platform defaults; the numbers of LimitsConfig carry no secret and come from config/ (B12) |
| A06 | LLD EPIC-TNT-02 | Libraries and their versions | no new library is introduced; the dependency review of LLD-EPIC-PLT-01 covers the build |
| A07 | LLD EPIC-TNT-02 | Sign-in, session and passwords | this epic has no sign-in or session of its own; the staff session and its rules belong to EPIC-STF-01 and the platform session classes |
| A08 | LLD EPIC-TNT-02 | Integrity of files, updates and data in transit | no file is read or stored by this epic; the signed route of the chat adapter (SignatureGuard) is TBD-Future and carries no criterion in the stories |
| A10 | LLD EPIC-TNT-02 | Calls to other addresses on a user's behalf | no address comes from a user; the warning notice leaves through the notification port and the platform outside-call client with a fixed target |

OWASP codes claimed with a case: A01, A02, A03, A04, A09. Codes marked N/A: A05, A06, A07, A08, A10.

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

Routes of the epic: 7 HTTP routes owned

| Route | Method and path | Public | In the path | In the query | In the body | Header | Hostile strings sent |
|---|---|---|---|---|---|---|---|
| API-PLT-07 | GET /api/admin/v1/platform/models | no | an extra segment | a made-up parameter | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| API-PLT-08 | PUT /api/admin/v1/platform/models/default | no | an extra segment | a made-up parameter | answerEngine, speechIn, speechOut, avatar, fallbackModel, voiceLengthSeconds, version | Idempotency-Key | H1 to H6 in each place |
| API-PLT-09 | PUT /api/admin/v1/platform/tenants/{tenantId}/models | no | tenantId | a made-up parameter | mode, set, providerKeys, version | Idempotency-Key | H1 to H6 in each place |
| API-PLT-10 | GET /api/admin/v1/platform/limits | no | an extra segment | period, limit, cursor, search, sort | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| API-PLT-11 | PUT /api/admin/v1/platform/tenants/{tenantId}/limits | no | tenantId | a made-up parameter | limits, switches, voiceLengthSeconds, version | Idempotency-Key | H1 to H6 in each place |
| API-RES-06 | GET /api/admin/v1/reports/usage | no | an extra segment | period | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| API-SET-09 | POST /api/admin/v1/settings/limit-change-requests | no | an extra segment | a made-up parameter | limit, requestedValue, reason | Idempotency-Key | H1 to H6 in each place |

Company and tenant scope manifest: every route with an identifier in the path, the scope rule, and the case that proves the limit.

| Route | Identifier in the path | Scope rule | Proving case or reason |
|---|---|---|---|
| API-PLT-09 PUT /api/admin/v1/platform/tenants/{tenantId}/models | tenantId | Platform route; the caller is a Platform Administrator and no tenant limit applies, but the role is checked | TC-TNT02-002-S01 |
| API-PLT-11 PUT /api/admin/v1/platform/tenants/{tenantId}/limits | tenantId | Platform route; the caller is a Platform Administrator and no tenant limit applies, but the role is checked | TC-TNT02-003-S02 |

## 5. Authentication status matrix

Not needed: the epic has no path that signs a user in, renews a session or sets a password. The authentication matrices are in the epics that have such paths (EPIC-STF-01, EPIC-CUS-01, EPIC-CUS-02).

## 6. Real-environment skips

A control that needs the real environment (headers behind the load balancer, certificates, container user, alarms, stored-data settings) runs there; outside it the test is skipped by name and the owner answers for it. Controls proved only by a build step run in the pipeline and are skipped by name outside it.

None: every case of the epic runs in the unit or integration run.

## 7. Sources and checks

Sources: the stories file of the epic (criteria, OWASP map, contracts), the trace file, the OWASP control table of the LLD, the secure-coding baseline, the test-data index, the contract files, the SUBTASKS documents. The functional document and the trace are not changed.

Checks run by the build: every S id of the trace appears once and no other id appears; every control row of the LLD for a story with a case is carried by a case; every OWASP code the LLD claims has a case or an N/A reason. Cases whose LLD row was matched by criterion only (not by story): 8; cases with no card in the LLD: 0.
