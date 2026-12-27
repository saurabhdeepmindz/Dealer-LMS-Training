# Security test cases - EPIC-TEN-02 Dealers, QR codes and access channels (v0.1)

Colours: black text is stated; text marked (suggested) is a project suggestion for the team to confirm.

[TOC]

## 1. Purpose and how to read

This document gives, for every security case (letter S) of the epic, the criterion `AC-SEC`, the control the low-level design names, the internal OWASP tag, the abuse steps, the expected answer, the test layer, the data set and account, the sub-task card and where the case must run. The case ids are exactly the ids of the trace file of the epic; no id is added. It is generated from the stories file, the trace, the LLD control table, the test-data index, the baseline and the contracts; do not edit it by hand.

The OWASP codes (A01 to A10, 2021 list) are internal tags that trace each control to its test. This document is not an OWASP compliance claim, a certification or a penetration test (VAPT).

| Item | Value |
|---|---|
| Epic | EPIC-TEN-02 Dealers, QR codes and access channels |
| Security cases (S) | 25 in 7 stories |
| Cases by OWASP tag | A01 10, A02 1, A03 6, A04 4, A08 1, A09 3 |
| Cases by layer | Playwright 2, pytest API 23 |
| Cases that need the real environment or the pipeline | 0 (named skips with owners in section 6) |
| Controls with no case (N/A in the LLD or the baseline) | 4 (reasons in section 3) |
| Routes in the sweep | 7 |
| Authentication status matrix | not needed: the epic has no sign-in, session renewal or password path |

Layers. pytest API: a call to the route of the test application. Jest unit: a unit test of a back-end class (hash, mask, signature, allow-list). Playwright and Vitest component: a screen test in a real browser, or a component test, for a front-end story. Pipeline scan, Configuration check and Review record: controls of the baseline that are proved by a build step, a setting or a written record.

Tag. Every automated test carries `// @owasp <A-code> <AC-SEC id>  (<control>)` so the OWASP check can trace it; the tag is shown in the third column.

## 2. Security cases by story

### US-TEN02-001 Platform lists and filters the dealers of one tenant (phase 1)

Type BE | actor Tenant Administrator | routes: API-NET-01 GET /api/admin/v1/dealers

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-TEN02-001-S01 | AC-SEC-TEN02-35-01 (AC-US-TEN02-001-06): Given a caller who is not a Tenant Administrator of the tenant (for example a Content Owner, a customer or no token), when any dealer operation API-NET-01 to API-NET-07 is called directly, then it is refused with the standard error and a security-log entry is written. | `@owasp A01 AC-SEC-TEN02-35-01  (Only a Tenant Administrator of the tenant may use any dealer operation)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as hero-content (Content Owner) instead of hero-admin; the same call must be refused although the screen hides the button.<br>3. Call it as demo-admin, then as hero-admin with a body or query field naming another tenant or dealer: the field must be ignored.<br>4. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-TEN02-001-S02 | AC-SEC-TEN02-35-02 (AC-US-TEN02-001-07): Given a dealer id or a dealer code of another tenant, when it is used in API-NET-03 to API-NET-06, then the dealer is neither returned nor changed. | `@owasp A01 AC-SEC-TEN02-35-02  (A dealer id or code of another tenant is neither returned nor changed (answered as not)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as demo-admin, then as hero-admin with a body or query field naming another tenant or dealer: the field must be ignored. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-TEN02-001-S03 | AC-SEC-TEN02-35-03 (AC-US-TEN02-001-08): Given the tenant comes from the signed token, when a request body or address carries a different tenant id, then it is ignored. | `@owasp A01 AC-SEC-TEN02-35-03  (The tenant comes from the signed token)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as demo-admin, then as hero-admin with a body or query field naming another tenant or dealer: the field must be ignored.<br>3. Give an internal address, a link-local address and a redirecting address wherever the server would fetch a user-supplied address; stub a slow and a failing outside system.<br>4. Change one character of the signed value or payload; replay a valid one a second time. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); an address not on the allow-list: 422 VALIDATION_FAILED, no outgoing call; a slow outside system: timeout inside the stated time, a clear error, no hang; a changed or replayed value fails the signature check: 401 or 403 with the standard error; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-TEN02-001-S04 | AC-SEC-TEN02-35-04 (AC-US-TEN02-001-09): Given a dealer name, city, code, search text or group with quote, comment or markup characters, when it is saved or searched, then it is treated as plain text, no query changes, and the page shows it as text. | `@owasp A03 AC-SEC-TEN02-35-04  (Name, city, code, search text and group with quote, comment or markup characters are)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-TEN02-001-S05 | AC-SEC-TEN02-35-05 (AC-US-TEN02-001-10): Given a sort or filter name that is not on the list (city, group, status), when the list is requested, then it is refused. | `@owasp A03 AC-SEC-TEN02-35-05  (A sort or filter name that is not on the list (city, group, status) is refused)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-TEN02-001-S06 | AC-SEC-TEN02-35-06 (AC-US-TEN02-001-11): Given a request above the page size or the rate limit, when the list is asked for, then it is refused or limited with the standard error. | `@owasp A04 AC-SEC-TEN02-35-06  (A page size above the limit, or too many requests, is refused or limited with the)` | 1. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again.<br>2. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>3. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay). | past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-TEN02-001-S07 | AC-SEC-TEN02-35-12 (AC-US-TEN02-001-12): Given the customer count and city shown in the list, when the response is read, then it holds no customer name or mobile number. | `@owasp A02 AC-SEC-TEN02-35-12  (The list holds a customer count and a city only: no customer name or mobile number in the)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value. | the plain value is found in no response, error body, log line or stored field; a masked or hashed form only; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-TEN02-001-S01 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D5 Dealers and QR codes | own: hero-admin; wrong role: hero-content (Content Owner); other tenant: demo-admin | ST-TEN02-001-BE-13 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TEN02-001-S02 | pytest API | D3 Staff accounts, D2 Tenants, D5 Dealers and QR codes, D6 Customers and progress states | own: hero-admin; other tenant: demo-admin | ST-TEN02-001-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TEN02-001-S03 | pytest API | D3 Staff accounts, D2 Tenants, D5 Dealers and QR codes, D6 Customers and progress states | own: hero-admin; other tenant: demo-admin | ST-TEN02-001-BE-09 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TEN02-001-S04 | pytest API | D3 Staff accounts, D2 Tenants, D5 Dealers and QR codes, D6 Customers and progress states | own: hero-admin | ST-TEN02-001-BE-10 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TEN02-001-S05 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D5 Dealers and QR codes | own: hero-admin | ST-TEN02-001-BE-07 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TEN02-001-S06 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D2 Tenants | own: hero-admin | ST-TEN02-001-BE-09 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TEN02-001-S07 | pytest API | D3 Staff accounts, D2 Tenants, D5 Dealers and QR codes, D6 Customers and progress states | own: hero-admin | ST-TEN02-001-BE-12 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-TEN02-001 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | Only a Tenant Administrator of the tenant may use any dealer operation; a content owner, a customer or no token is refused with a log entry | DealerListController.list | ST-TEN02-001-BE-13 | AC-SEC-TEN02-35-01 | TC-TEN02-001-S01 |
| A01 | A dealer id or code of another tenant is neither returned nor changed (answered as not found) | DealerRepository.findById | ST-TEN02-001-BE-04 | AC-SEC-TEN02-35-02 | TC-TEN02-001-S02 |
| A01 | The tenant comes from the signed token; a tenant id in a body or address is ignored | DealerListService.list | ST-TEN02-001-BE-09 | AC-SEC-TEN02-35-03 | TC-TEN02-001-S03 |
| A02 | The list holds a customer count and a city only: no customer name or mobile number in the answer | DealerListTransformer.toItem | ST-TEN02-001-BE-12 | AC-SEC-TEN02-35-12 | TC-TEN02-001-S07 |
| A03 | Name, city, code, search text and group with quote, comment or markup characters are treated as plain text | DealerListQueryDto.schema | ST-TEN02-001-BE-10 | AC-SEC-TEN02-35-04 | TC-TEN02-001-S04 |
| A03 | A sort or filter name that is not on the list (city, group, status) is refused | DealerListFields.filterNames | ST-TEN02-001-BE-07 | AC-SEC-TEN02-35-05 | TC-TEN02-001-S05 |
| A04 | A page size above the limit, or too many requests, is refused or limited with the standard error | DealerListService.list | ST-TEN02-001-BE-09 | AC-SEC-TEN02-35-06 | TC-TEN02-001-S06 |

### US-TEN02-002 Platform adds and edits a dealer (phase 1)

Type BE | actor Tenant Administrator | routes: API-NET-02 POST /api/admin/v1/dealers, API-NET-03 PATCH /api/admin/v1/dealers/{dealerId}

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-TEN02-002-S01 | AC-SEC-TEN02-35-01 (AC-US-TEN02-002-06): Given a caller who is not a Tenant Administrator of the tenant (for example a Content Owner, a customer or no token), when any dealer operation API-NET-01 to API-NET-07 is called directly, then it is refused with the standard error and a security-log entry is written. | `@owasp A01 AC-SEC-TEN02-35-01  (Only a Tenant Administrator of the tenant may use any dealer operation)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as hero-content (Content Owner) instead of hero-admin; the same call must be refused although the screen hides the button.<br>3. Call it as demo-admin, then as hero-admin with a body or query field naming another tenant or dealer: the field must be ignored.<br>4. Replace `{dealerId}` in the path with an id of another tenant (D2 or D5) and with a made-up id.<br>5. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-TEN02-002-S02 | AC-SEC-TEN02-35-02 (AC-US-TEN02-002-07): Given a dealer id or a dealer code of another tenant, when it is used in API-NET-03 to API-NET-06, then the dealer is neither returned nor changed. | `@owasp A01 AC-SEC-TEN02-35-02  (A dealer id or code of another tenant is neither returned nor changed (answered as not)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as demo-admin, then as hero-admin with a body or query field naming another tenant or dealer: the field must be ignored.<br>3. Replace `{dealerId}` in the path with an id of another tenant (D2 or D5) and with a made-up id. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-TEN02-002-S03 | AC-SEC-TEN02-35-03 (AC-US-TEN02-002-08): Given the tenant comes from the signed token, when a request body or address carries a different tenant id, then it is ignored. | `@owasp A01 AC-SEC-TEN02-35-03  (The tenant comes from the signed token)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as demo-admin, then as hero-admin with a body or query field naming another tenant or dealer: the field must be ignored.<br>3. Replace `{dealerId}` in the path with an id of another tenant (D2 or D5) and with a made-up id.<br>4. Give an internal address, a link-local address and a redirecting address wherever the server would fetch a user-supplied address; stub a slow and a failing outside system.<br>5. Change one character of the signed value or payload; replay a valid one a second time. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); an address not on the allow-list: 422 VALIDATION_FAILED, no outgoing call; a slow outside system: timeout inside the stated time, a clear error, no hang; a changed or replayed value fails the signature check: 401 or 403 with the standard error; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-TEN02-002-S04 | AC-SEC-TEN02-35-04 (AC-US-TEN02-002-09): Given a dealer name, city, code, search text or group with quote, comment or markup characters, when it is saved or searched, then it is treated as plain text, no query changes, and the page shows it as text. | `@owasp A03 AC-SEC-TEN02-35-04  (Name, city, code, search text and group with quote, comment or markup characters are)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-TEN02-002-S05 | AC-SEC-TEN02-35-07 (AC-US-TEN02-002-10): Given activate, deactivate or create is sent twice, when the second arrives, then it has no second effect. | `@owasp A04 AC-SEC-TEN02-35-07  (Create, activate or deactivate sent twice has no second effect)` | 1. Call it as demo-admin, then as hero-admin with a body or query field naming another tenant or dealer: the field must be ignored.<br>2. Replace `{dealerId}` in the path with an id of another tenant (D2 or D5) and with a made-up id.<br>3. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result (or 409 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-TEN02-002-S06 | AC-SEC-TEN02-35-11 (AC-US-TEN02-002-11): Given a dealer is created, edited, activated, deactivated, or a QR code is read, when it happens, then an audit entry with who, what, when and result is written. | `@owasp A09 AC-SEC-TEN02-35-11  (Create, edit, activate, deactivate and QR code read each write an audit entry with who)` | 1. Call it as demo-admin, then as hero-admin with a body or query field naming another tenant or dealer: the field must be ignored.<br>2. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | one audit or security-log record per event: who, what, when, tenant, reason; no secret or unmasked personal value; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: the event of the control (who, what, when, tenant). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-TEN02-002-S01 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D5 Dealers and QR codes | own: hero-admin; wrong role: hero-content (Content Owner); other tenant: demo-admin | ST-TEN02-001-BE-13 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TEN02-002-S02 | pytest API | D3 Staff accounts, D2 Tenants, D5 Dealers and QR codes | own: hero-admin; other tenant: demo-admin | ST-TEN02-001-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TEN02-002-S03 | pytest API | D3 Staff accounts, D2 Tenants, D5 Dealers and QR codes | own: hero-admin; other tenant: demo-admin | ST-TEN02-001-BE-09 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TEN02-002-S04 | pytest API | D3 Staff accounts, D2 Tenants, D5 Dealers and QR codes | own: hero-admin | ST-TEN02-001-BE-10 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TEN02-002-S05 | pytest API | D3 Staff accounts, D2 Tenants, D5 Dealers and QR codes | own: hero-admin; other tenant: demo-admin | ST-TEN02-002-BE-09 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TEN02-002-S06 | pytest API | D3 Staff accounts, D2 Tenants, D4 Programme content, D5 Dealers and QR codes | own: hero-admin; other tenant: demo-admin | ST-TEN02-002-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-TEN02-002 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | Only a Tenant Administrator of the tenant may use any dealer operation; a content owner, a customer or no token is refused with a log entry | DealerListController.list | ST-TEN02-001-BE-13 | AC-SEC-TEN02-35-01 | TC-TEN02-002-S01 |
| A01 | A dealer id or code of another tenant is neither returned nor changed (answered as not found) | DealerRepository.findById | ST-TEN02-001-BE-04 | AC-SEC-TEN02-35-02 | TC-TEN02-002-S02 |
| A01 | The tenant comes from the signed token; a tenant id in a body or address is ignored | DealerListService.list | ST-TEN02-001-BE-09 | AC-SEC-TEN02-35-03 | TC-TEN02-002-S03 |
| A03 | Name, city, code, search text and group with quote, comment or markup characters are treated as plain text | DealerListQueryDto.schema | ST-TEN02-001-BE-10 | AC-SEC-TEN02-35-04 | TC-TEN02-002-S04 |
| A04 | Create, activate or deactivate sent twice has no second effect | DealerWriteController.create | ST-TEN02-002-BE-09 | AC-SEC-TEN02-35-07 | TC-TEN02-002-S05 |
| A09 | Create, edit, activate, deactivate and QR code read each write an audit entry with who, what, when and result | DealerCommandService.create | ST-TEN02-002-BE-04 | AC-SEC-TEN02-35-11 | TC-TEN02-002-S06 |

### US-TEN02-003 Platform switches a dealer on or off (phase 1)

Type BE | actor Tenant Administrator | routes: API-NET-04 POST /api/admin/v1/dealers/{dealerId}/deactivate, API-NET-05 POST /api/admin/v1/dealers/{dealerId}/activate

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-TEN02-003-S01 | AC-SEC-TEN02-35-01 (AC-US-TEN02-003-04): Given a caller who is not a Tenant Administrator of the tenant (for example a Content Owner, a customer or no token), when any dealer operation API-NET-01 to API-NET-07 is called directly, then it is refused with the standard error and a security-log entry is written. | `@owasp A01 AC-SEC-TEN02-35-01  (Only a Tenant Administrator of the tenant may use any dealer operation)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as hero-content (Content Owner) instead of hero-admin; the same call must be refused although the screen hides the button.<br>3. Call it as demo-admin, then as hero-admin with a body or query field naming another tenant or dealer: the field must be ignored.<br>4. Replace `{dealerId}` in the path with an id of another tenant (D2 or D5) and with a made-up id.<br>5. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-TEN02-003-S02 | AC-SEC-TEN02-35-02 (AC-US-TEN02-003-05): Given a dealer id or a dealer code of another tenant, when it is used in API-NET-03 to API-NET-06, then the dealer is neither returned nor changed. | `@owasp A01 AC-SEC-TEN02-35-02  (A dealer id or code of another tenant is neither returned nor changed (answered as not)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as demo-admin, then as hero-admin with a body or query field naming another tenant or dealer: the field must be ignored.<br>3. Replace `{dealerId}` in the path with an id of another tenant (D2 or D5) and with a made-up id. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-TEN02-003-S03 | AC-SEC-TEN02-35-07 (AC-US-TEN02-003-06): Given activate, deactivate or create is sent twice, when the second arrives, then it has no second effect. | `@owasp A04 AC-SEC-TEN02-35-07  (Create, activate or deactivate sent twice has no second effect)` | 1. Call it as demo-admin, then as hero-admin with a body or query field naming another tenant or dealer: the field must be ignored.<br>2. Replace `{dealerId}` in the path with an id of another tenant (D2 or D5) and with a made-up id.<br>3. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result (or 409 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-TEN02-003-S04 | AC-SEC-TEN02-35-11 (AC-US-TEN02-003-07): Given a dealer is created, edited, activated, deactivated, or a QR code is read, when it happens, then an audit entry with who, what, when and result is written. | `@owasp A09 AC-SEC-TEN02-35-11  (Create, edit, activate, deactivate and QR code read each write an audit entry with who)` | 1. Call it as demo-admin, then as hero-admin with a body or query field naming another tenant or dealer: the field must be ignored.<br>2. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | one audit or security-log record per event: who, what, when, tenant, reason; no secret or unmasked personal value; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: the event of the control (who, what, when, tenant). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-TEN02-003-S01 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D5 Dealers and QR codes | own: hero-admin; wrong role: hero-content (Content Owner); other tenant: demo-admin | ST-TEN02-001-BE-13 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TEN02-003-S02 | pytest API | D3 Staff accounts, D2 Tenants, D5 Dealers and QR codes | own: hero-admin; other tenant: demo-admin | ST-TEN02-001-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TEN02-003-S03 | pytest API | D3 Staff accounts, D2 Tenants, D5 Dealers and QR codes | own: hero-admin; other tenant: demo-admin | ST-TEN02-002-BE-09 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TEN02-003-S04 | pytest API | D3 Staff accounts, D2 Tenants, D4 Programme content, D5 Dealers and QR codes | own: hero-admin; other tenant: demo-admin | ST-TEN02-002-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-TEN02-003 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | Only a Tenant Administrator of the tenant may use any dealer operation; a content owner, a customer or no token is refused with a log entry | DealerListController.list | ST-TEN02-001-BE-13 | AC-SEC-TEN02-35-01 | TC-TEN02-003-S01 |
| A01 | A dealer id or code of another tenant is neither returned nor changed (answered as not found) | DealerRepository.findById | ST-TEN02-001-BE-04 | AC-SEC-TEN02-35-02 | TC-TEN02-003-S02 |
| A04 | Create, activate or deactivate sent twice has no second effect | DealerWriteController.create | ST-TEN02-002-BE-09 | AC-SEC-TEN02-35-07 | TC-TEN02-003-S03 |
| A09 | Create, edit, activate, deactivate and QR code read each write an audit entry with who, what, when and result | DealerCommandService.create | ST-TEN02-002-BE-04 | AC-SEC-TEN02-35-11 | TC-TEN02-003-S04 |

### US-TEN02-004 Platform gives each dealer its own QR code and web address (phase 1)

Type BE | actor Tenant Administrator | routes: API-NET-06 GET /api/admin/v1/dealers/{dealerId}/qr-code

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-TEN02-004-S01 | AC-SEC-TEN02-35-01 (AC-US-TEN02-004-02): Given a caller who is not a Tenant Administrator of the tenant (for example a Content Owner, a customer or no token), when any dealer operation API-NET-01 to API-NET-07 is called directly, then it is refused with the standard error and a security-log entry is written. | `@owasp A01 AC-SEC-TEN02-35-01  (Only a Tenant Administrator of the tenant may use any dealer operation)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as hero-content (Content Owner) instead of hero-admin; the same call must be refused although the screen hides the button.<br>3. Call it as demo-admin, then as hero-admin with a body or query field naming another tenant or dealer: the field must be ignored.<br>4. Replace `{dealerId}` in the path with an id of another tenant (D2 or D5) and with a made-up id.<br>5. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-TEN02-004-S02 | AC-SEC-TEN02-35-02 (AC-US-TEN02-004-03): Given a dealer id or a dealer code of another tenant, when it is used in API-NET-03 to API-NET-06, then the dealer is neither returned nor changed. | `@owasp A01 AC-SEC-TEN02-35-02  (A dealer id or code of another tenant is neither returned nor changed (answered as not)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as demo-admin, then as hero-admin with a body or query field naming another tenant or dealer: the field must be ignored.<br>3. Replace `{dealerId}` in the path with an id of another tenant (D2 or D5) and with a made-up id. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-TEN02-004-S03 | AC-SEC-TEN02-35-08 (AC-US-TEN02-004-04): Given the QR address, when its token is changed by even one character, or made for another dealer, then the welcome screen refuses it and shows no dealer. | `@owasp A08 AC-SEC-TEN02-35-08  (A dealer token changed by one character, or made for another dealer, is refused by the)` | 1. Give an internal address, a link-local address and a redirecting address wherever the server would fetch a user-supplied address; stub a slow and a failing outside system.<br>2. Change one character of the signed value or payload; replay a valid one a second time. | an address not on the allow-list: 422 VALIDATION_FAILED, no outgoing call; a slow outside system: timeout inside the stated time, a clear error, no hang; a changed or replayed value fails the signature check: 401 or 403 with the standard error; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-TEN02-004-S04 | AC-SEC-TEN02-35-11 (AC-US-TEN02-004-05): Given a dealer is created, edited, activated, deactivated, or a QR code is read, when it happens, then an audit entry with who, what, when and result is written. | `@owasp A09 AC-SEC-TEN02-35-11  (Create, edit, activate, deactivate and QR code read each write an audit entry with who)` | 1. Call it as demo-admin, then as hero-admin with a body or query field naming another tenant or dealer: the field must be ignored.<br>2. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | one audit or security-log record per event: who, what, when, tenant, reason; no secret or unmasked personal value; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: the event of the control (who, what, when, tenant). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-TEN02-004-S01 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | own: hero-admin; wrong role: hero-content (Content Owner); other tenant: demo-admin | ST-TEN02-001-BE-13 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TEN02-004-S02 | pytest API | D3 Staff accounts, D2 Tenants, D4 Programme content, D5 Dealers and QR codes | own: hero-admin; other tenant: demo-admin | ST-TEN02-001-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TEN02-004-S03 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | own: hero-admin | ST-TEN02-004-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TEN02-004-S04 | pytest API | D3 Staff accounts, D2 Tenants, D4 Programme content, D5 Dealers and QR codes | own: hero-admin; other tenant: demo-admin | ST-TEN02-002-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-TEN02-004 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | Only a Tenant Administrator of the tenant may use any dealer operation; a content owner, a customer or no token is refused with a log entry | DealerListController.list | ST-TEN02-001-BE-13 | AC-SEC-TEN02-35-01 | TC-TEN02-004-S01 |
| A01 | A dealer id or code of another tenant is neither returned nor changed (answered as not found) | DealerRepository.findById | ST-TEN02-001-BE-04 | AC-SEC-TEN02-35-02 | TC-TEN02-004-S02 |
| A08 | A dealer token changed by one character, or made for another dealer, is refused by the welcome screen and shows no dealer | DealerTokenService.verify | ST-TEN02-004-BE-01 | AC-SEC-TEN02-35-08 | TC-TEN02-004-S03 |
| A09 | Create, edit, activate, deactivate and QR code read each write an audit entry with who, what, when and result | DealerCommandService.create | ST-TEN02-002-BE-04 | AC-SEC-TEN02-35-11 | TC-TEN02-004-S04 |

### US-TEN02-005 Platform loads many dealers from one file (phase 1)

Type BE | actor Tenant Administrator | routes: API-NET-07 POST /api/admin/v1/dealers/imports

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-TEN02-005-S01 | AC-SEC-TEN02-35-09 (AC-US-TEN02-005-02): Given a bulk sheet with a wrong type, too large, damaged or a formula or macro in a cell, when it is sent, then it is refused or the row is treated as plain text, and only plain data with a schema is read. | `@owasp A03 AC-SEC-TEN02-35-09  (A bulk sheet of wrong type, too large, damaged, or with a formula or macro in a cell is)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-TEN02-005-S02 | AC-SEC-TEN02-35-10 (AC-US-TEN02-005-03): Given a bulk load in which one step fails, when the job ends, then no half-loaded batch remains and the standard error is given. | `@owasp A04 AC-SEC-TEN02-35-10  (A bulk load in which one step fails leaves no half-loaded batch and returns the standard)` | 1. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result (or 409 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-TEN02-005-S01 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D9 Assistant questions and guardrail phrases | own: hero-admin | ST-TEN02-005-BE-07 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TEN02-005-S02 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D9 Assistant questions and guardrail phrases | own: hero-admin | ST-TEN02-005-BE-09 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-TEN02-005 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A03 | A bulk sheet of wrong type, too large, damaged, or with a formula or macro in a cell is refused or the cell is treated as text | DealerImportService.start | ST-TEN02-005-BE-07 | AC-SEC-TEN02-35-09 | TC-TEN02-005-S01 |
| A04 | A bulk load in which one step fails leaves no half-loaded batch and returns the standard error | DealerImportProcessor.run | ST-TEN02-005-BE-09 | AC-SEC-TEN02-35-10 | TC-TEN02-005-S02 |

### US-TEN02-009 Tenant administrator sees the dealer list and switches dealers on or off (phase 2)

Type FE | actor Tenant Administrator | routes: API-NET-01 GET /api/admin/v1/dealers, API-NET-04 POST /api/admin/v1/dealers/{dealerId}/deactivate, API-NET-05 POST /api/admin/v1/dealers/{dealerId}/activate

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-TEN02-009-S01 | AC-SEC-TEN02-35-13 (AC-US-TEN02-009-05): Given a dealer name that holds a script string, when the list or the QR panel shows it, then it is shown as text and does not run. | `@owasp A03 AC-SEC-TEN02-35-13  (A dealer name that holds a script string is shown as text on the list and the QR panel)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-TEN02-009-S01 | Playwright | D3 Staff accounts, D2 Tenants, D5 Dealers and QR codes, D6 Customers and progress states | own: hero-admin | ST-TEN02-009-FE-05 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-TEN02-009 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A03 | A dealer name that holds a script string is shown as text on the list and the QR panel and does not run | DealersTable.render | ST-TEN02-009-FE-05 | AC-SEC-TEN02-35-13 | TC-TEN02-009-S01 |

### US-TEN02-010 Tenant administrator adds a dealer and prints its QR code (phase 2)

Type FE | actor Tenant Administrator | routes: API-NET-02 POST /api/admin/v1/dealers, API-NET-06 GET /api/admin/v1/dealers/{dealerId}/qr-code

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-TEN02-010-S01 | AC-SEC-TEN02-35-13 (AC-US-TEN02-010-04): Given a dealer name that holds a script string, when the list or the QR panel shows it, then it is shown as text and does not run. | `@owasp A03 AC-SEC-TEN02-35-13  (A dealer name that holds a script string is shown as text on the list and the QR panel)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-TEN02-010-S01 | Playwright | D3 Staff accounts, D2 Tenants, D5 Dealers and QR codes | own: hero-admin | ST-TEN02-009-FE-05 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-TEN02-010 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A03 | A dealer name that holds a script string is shown as text on the list and the QR panel and does not run | DealersTable.render | ST-TEN02-009-FE-05 | AC-SEC-TEN02-35-13 | TC-TEN02-010-S01 |

## 3. Controls with no case (N/A)

A control marked N/A in the baseline or in the LLD gets no case; the reason is kept so a reviewer can disagree.

| Code | Where marked | Control | Reason |
|---|---|---|---|
| A05 | LLD EPIC-TEN-02 | Settings and defaults: this epic adds no setting, header or default of its own | no setting or header is added; security headers, error detail and no-store come from the platform and are set once at start-up (LLD-EPIC-PLT-01) |
| A06 | LLD EPIC-TEN-02 | Libraries and versions: no criterion in this epic | no epic criterion; the QR picture library is checked by the platform dependency gates when it is chosen (point P-5) |
| A07 | LLD EPIC-TEN-02 | Sign-in, session and passwords: not in this epic | sign-in and sessions belong to the sign-in epics; this epic only reads the verified staff token |
| A10 | LLD EPIC-TEN-02 | Calls to other addresses on a user's behalf: none | the QR address is built here and opened by the customer; the server never fetches an address a user typed |

OWASP codes claimed with a case: A01, A02, A03, A04, A08, A09. Codes marked N/A: A05, A06, A07, A10.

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
| API-NET-01 | GET /api/admin/v1/dealers | no | an extra segment | limit, cursor, search, city, group, status | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| API-NET-02 | POST /api/admin/v1/dealers | no | an extra segment | a made-up parameter | name, city, code, group, type, manager | Idempotency-Key | H1 to H6 in each place |
| API-NET-03 | PATCH /api/admin/v1/dealers/{dealerId} | no | dealerId | a made-up parameter | name, city, group | Idempotency-Key | H1 to H6 in each place |
| API-NET-04 | POST /api/admin/v1/dealers/{dealerId}/deactivate | no | dealerId | a made-up parameter | a made-up field | Idempotency-Key | H1 to H6 in each place |
| API-NET-05 | POST /api/admin/v1/dealers/{dealerId}/activate | no | dealerId | a made-up parameter | a made-up field | Idempotency-Key | H1 to H6 in each place |
| API-NET-06 | GET /api/admin/v1/dealers/{dealerId}/qr-code | no | dealerId | a made-up parameter | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| API-NET-07 | POST /api/admin/v1/dealers/imports | no | an extra segment | a made-up parameter | file | Idempotency-Key | H1 to H6 in each place |

Company and tenant scope manifest: every route with an identifier in the path, the scope rule, and the case that proves the limit.

| Route | Identifier in the path | Scope rule | Proving case or reason |
|---|---|---|---|
| API-NET-03 PATCH /api/admin/v1/dealers/{dealerId} | dealerId | Tenant filter from the token (row-level security); an id of another tenant answers as not found | TC-TEN02-002-S01 |
| API-NET-04 POST /api/admin/v1/dealers/{dealerId}/deactivate | dealerId | Tenant filter from the token (row-level security); an id of another tenant answers as not found | TC-TEN02-003-S01 |
| API-NET-05 POST /api/admin/v1/dealers/{dealerId}/activate | dealerId | Tenant filter from the token (row-level security); an id of another tenant answers as not found | TC-TEN02-003-S01 |
| API-NET-06 GET /api/admin/v1/dealers/{dealerId}/qr-code | dealerId | Tenant filter from the token (row-level security); an id of another tenant answers as not found | TC-TEN02-004-S01 |

## 5. Authentication status matrix

Not needed: the epic has no path that signs a user in, renews a session or sets a password. The authentication matrices are in the epics that have such paths (EPIC-STF-01, EPIC-CUS-01, EPIC-CUS-02).

## 6. Real-environment skips

A control that needs the real environment (headers behind the load balancer, certificates, container user, alarms, stored-data settings) runs there; outside it the test is skipped by name and the owner answers for it. Controls proved only by a build step run in the pipeline and are skipped by name outside it.

None: every case of the epic runs in the unit or integration run.

## 7. Sources and checks

Sources: the stories file of the epic (criteria, OWASP map, contracts), the trace file, the OWASP control table of the LLD, the secure-coding baseline, the test-data index, the contract files, the SUBTASKS documents. The functional document and the trace are not changed.

Checks run by the build: every S id of the trace appears once and no other id appears; every control row of the LLD for a story with a case is carried by a case; every OWASP code the LLD claims has a case or an N/A reason. Cases whose LLD row was matched by criterion only (not by story): 0; cases with no card in the LLD: 0.
