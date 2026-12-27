# Security test cases - EPIC-TEN-03 Results: dashboard, customers, certificates register and summaries (v0.1)

Colours: black text is stated; text marked (suggested) is a project suggestion for the team to confirm.

[TOC]

## 1. Purpose and how to read

This document gives, for every security case (letter S) of the epic, the criterion `AC-SEC`, the control the low-level design names, the internal OWASP tag, the abuse steps, the expected answer, the test layer, the data set and account, the sub-task card and where the case must run. The case ids are exactly the ids of the trace file of the epic; no id is added. It is generated from the stories file, the trace, the LLD control table, the test-data index, the baseline and the contracts; do not edit it by hand.

The OWASP codes (A01 to A10, 2021 list) are internal tags that trace each control to its test. This document is not an OWASP compliance claim, a certification or a penetration test (VAPT).

| Item | Value |
|---|---|
| Epic | EPIC-TEN-03 Results: dashboard, customers, certificates register and summaries |
| Security cases (S) | 32 in 8 stories |
| Cases by OWASP tag | A01 12, A02 5, A03 6, A04 4, A08 1, A09 3, A10 1 |
| Cases by layer | Jest unit 2, Playwright 2, pytest API 28 |
| Cases that need the real environment or the pipeline | 0 (named skips with owners in section 6) |
| Controls with no case (N/A in the LLD or the baseline) | 3 (reasons in section 3) |
| Routes in the sweep | 7 |
| Authentication status matrix | not needed: the epic has no sign-in, session renewal or password path |

Layers. pytest API: a call to the route of the test application. Jest unit: a unit test of a back-end class (hash, mask, signature, allow-list). Playwright and Vitest component: a screen test in a real browser, or a component test, for a front-end story. Pipeline scan, Configuration check and Review record: controls of the baseline that are proved by a build step, a setting or a written record.

Tag. Every automated test carries `// @owasp <A-code> <AC-SEC id>  (<control>)` so the OWASP check can trace it; the tag is shown in the third column.

## 2. Security cases by story

### US-TEN03-001 Platform calculates the dashboard figures for one tenant (phase 1)

Type BE | actor Tenant Administrator | routes: API-RES-01 GET /api/admin/v1/reports/dashboard

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-TEN03-001-S01 | AC-SEC-TEN03-26-01 (AC-US-TEN03-001-10): Given a caller who is not a Tenant Administrator of the tenant, when API-RES-01 is called directly, then it is refused with the standard error and a security-log entry is written. | `@owasp A01 AC-SEC-TEN03-26-01  (Only a Tenant Administrator of the tenant may call the dashboard)` | 1. Call it as hero-content (Content Owner) instead of hero-admin; call the action directly although the screen hides the button. | 403 FORBIDDEN and a security-log entry; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-TEN03-001-S02 | AC-SEC-TEN03-26-02 (AC-US-TEN03-001-11): Given a period, dealer, group or city value that is wrong or not on the allowed list, when it is sent, then it is refused with the standard error and nothing is calculated. | `@owasp A03 AC-SEC-TEN03-26-02  (A period, dealer, group or city value that is wrong or not on the allowed list is refused)` | 1. Send a sort or filter name that is not on the list, and a page size over the limit.<br>2. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | 422 VALIDATION_FAILED naming the field, nothing returned; refused or stored as plain text; no header or log line is split; no query changes; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-TEN03-001-S03 | AC-SEC-TEN03-26-03 (AC-US-TEN03-001-12): Given a tenant id, dealer id or group id of another tenant in the request, when the dashboard is asked for, then it is ignored or refused and the answer holds none of that tenant's data. | `@owasp A01 AC-SEC-TEN03-26-03  (A tenant, dealer or group id of another tenant is ignored or refused and the answer is of)` | 1. Call it as demo-admin; send a body or query field that names another tenant or dealer. | 404 NOT_FOUND with no data of the other tenant (403 where the story says so); the field is ignored; nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-TEN03-001-S04 | AC-SEC-TEN03-26-04 (AC-US-TEN03-001-13): Given the dashboard figures, when the response and the log are read, then no mobile number or other personal field is present. | `@owasp A02 AC-SEC-TEN03-26-04  (The dashboard response and log hold no mobile number or other personal field)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value. | the plain value is in none of them; the stored form is a hash or cipher text and the response shows a masked form or nothing; evidence: the scan or read result; no stack, query or library name in any answer; audit record: none beyond the request log. |
| TC-TEN03-001-S05 | AC-SEC-TEN03-26-05 (AC-US-TEN03-001-14): Given many dashboard requests in a short time, when the limit is passed, then they are limited with the standard error. | `@owasp A04 AC-SEC-TEN03-26-05  (Many dashboard requests in a short time are limited with the standard error)` | 1. Send a request over the stated size, page size or rate, then one just inside it. | 413 or 422 or 429 RATE_LIMITED for the first; the second is served; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-TEN03-001-S01 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D2 Tenants | own: hero-admin; wrong role: hero-content (Content Owner) | ST-TEN03-001-BE-11 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TEN03-001-S02 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D2 Tenants | own: hero-admin | ST-TEN03-001-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TEN03-001-S03 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D2 Tenants | own: hero-admin; other tenant: demo-admin | ST-TEN03-001-BE-07 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TEN03-001-S04 | pytest API | D3 Staff accounts, D7 Limits and sign-in states, D2 Tenants, D4 Programme content | own: hero-admin | ST-TEN03-001-BE-10 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TEN03-001-S05 | pytest API | D3 Staff accounts, D7 Limits and sign-in states, D2 Tenants, D4 Programme content | own: hero-admin | ST-TEN03-001-BE-11 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-TEN03-001 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | Only a Tenant Administrator of the tenant may call the dashboard; any other caller is refused with the standard error and a security log entry | DashboardController.read | ST-TEN03-001-BE-11 | AC-SEC-TEN03-26-01 | TC-TEN03-001-S01 |
| A01 | A tenant, dealer or group id of another tenant is ignored or refused and the answer is of the signed-in tenant | DashboardQuery.forPeriod | ST-TEN03-001-BE-07 | AC-SEC-TEN03-26-03 | TC-TEN03-001-S03 |
| A02 | The dashboard response and log hold no mobile number or other personal field | DashboardTransformer.toDashboard | ST-TEN03-001-BE-10 | AC-SEC-TEN03-26-04 | TC-TEN03-001-S04 |
| A03 | A period, dealer, group or city value that is wrong or not on the allowed list is refused with the standard error | DashboardPeriodPolicy.assertFilters | ST-TEN03-001-BE-02 | AC-SEC-TEN03-26-02 | TC-TEN03-001-S02 |
| A04 | Many dashboard requests in a short time are limited with the standard error | DashboardController.read | ST-TEN03-001-BE-11 | AC-SEC-TEN03-26-05 | TC-TEN03-001-S05 |

### US-TEN03-002 Platform lists customers and shows one customer record with the mobile number masked (phase 1)

Type BE | actor Tenant Administrator | routes: API-RES-02 GET /api/admin/v1/reports/customers, API-RES-03 GET /api/admin/v1/reports/customers/{customerId}

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-TEN03-002-S01 | AC-SEC-TEN03-36-01 (AC-US-TEN03-002-08): Given a caller who is not a Tenant Administrator of the tenant, when API-RES-02, API-RES-03 or API-RES-07 is called directly, then it is refused and a security-log entry is written. | `@owasp A01 AC-SEC-TEN03-36-01  (Only a Tenant Administrator of the tenant may list or open customers, or start an export)` | 1. Call it as hero-content (Content Owner) instead of hero-admin; call the action directly although the screen hides the button.<br>2. Call it as demo-admin; replace `{customerId}` in the path with an id of another tenant (D2 or D5) and with a made-up id; send a body or query field that names another tenant or dealer. | 403 FORBIDDEN and a security-log entry; 404 NOT_FOUND with no data of the other tenant (403 where the story says so); the field is ignored; nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-TEN03-002-S02 | AC-SEC-TEN03-36-02 (AC-US-TEN03-002-09): Given a customer id of another tenant, when the record or export is asked for, then nothing is returned. | `@owasp A01 AC-SEC-TEN03-36-02  (A customer id of another tenant returns nothing for the record or the export)` | 1. Call it as demo-admin; replace `{customerId}` in the path with an id of another tenant (D2 or D5) and with a made-up id; send a body or query field that names another tenant or dealer. | 404 NOT_FOUND with no data of the other tenant (403 where the story says so); the field is ignored; nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-TEN03-002-S03 | AC-SEC-TEN03-36-03 (AC-US-TEN03-002-10): Given the mobile number, when a response, a log line or an export is produced, then it is masked or left out. | `@owasp A02 AC-SEC-TEN03-36-03  (The mobile number is masked or left out of every response, log line and export)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value.<br>2. Read the same record as a caller of another tenant. | the plain value is in none of them; the stored form is a hash or cipher text and the response shows a masked form or nothing; 404 NOT_FOUND, no data of the other tenant; evidence: the scan or read result; no stack, query or library name in any answer; audit record: none beyond the request log. |
| TC-TEN03-002-S04 | AC-SEC-TEN03-36-04 (AC-US-TEN03-002-11): Given the customer list and record responses, when they are returned, then they carry the no-store header. | `@owasp A02 AC-SEC-TEN03-36-04  (The customer list and record responses carry the no-store header)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value.<br>2. Read the headers of the answer that carries the sensitive value.<br>3. Read the same record as a caller of another tenant. | the plain value is in none of them; the stored form is a hash or cipher text and the response shows a masked form or nothing; the answer tells browsers and proxies not to store it; 404 NOT_FOUND, no data of the other tenant; evidence: the scan or read result; no stack, query or library name in any answer; audit record: none beyond the request log. |
| TC-TEN03-002-S05 | AC-SEC-TEN03-36-05 (AC-US-TEN03-002-12): Given a search text with quote, comment or markup characters, when the list is searched, then it is plain text and no query changes; a sort or filter name not on the list is refused. | `@owasp A03 AC-SEC-TEN03-36-05  (A search text with quote, comment or markup characters is plain text and changes no query)` | 1. Send a sort or filter name that is not on the list, and a page size over the limit.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | 422 VALIDATION_FAILED naming the field, nothing returned; stored and shown as plain text; nothing runs; no template is evaluated; refused or stored as plain text; no header or log line is split; no query changes; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-TEN03-002-S06 | AC-SEC-TEN03-36-09 (AC-US-TEN03-002-13): Given a record is opened or an export is started, when it happens, then an audit entry with who, what, when and result is written. | `@owasp A09 AC-SEC-TEN03-36-09  (Opening a customer record and starting or downloading an export each write an audit entry)` | 1. After the action (and after a refused call), read the audit log for the entry. | one record with who, what, when, tenant and reason; no secret or unmasked personal value; audit record: the event of the control (who, what, when, tenant). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-TEN03-002-S01 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | own: hero-admin; wrong role: hero-content (Content Owner); other tenant: demo-admin | ST-TEN03-002-BE-08 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TEN03-002-S02 | pytest API | D3 Staff accounts, D2 Tenants, D4 Programme content, D6 Customers and progress states | own: hero-admin; other tenant: demo-admin | ST-TEN03-002-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TEN03-002-S03 | Jest unit | D3 Staff accounts, D2 Tenants, D4 Programme content, D6 Customers and progress states | own: hero-admin; other tenant: demo-admin | ST-TEN03-002-BE-07 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TEN03-002-S04 | pytest API | D3 Staff accounts, D2 Tenants, D4 Programme content, D6 Customers and progress states | own: hero-admin; other tenant: demo-admin | ST-TEN03-002-BE-08 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TEN03-002-S05 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | own: hero-admin | ST-TEN03-002-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TEN03-002-S06 | pytest API | D3 Staff accounts, D2 Tenants, D4 Programme content, D6 Customers and progress states | own: hero-admin | ST-TEN03-002-BE-08 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-TEN03-002 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | Only a Tenant Administrator of the tenant may list or open customers, or start an export; any other caller is refused and a security log entry is written | CustomerReportController.list | ST-TEN03-002-BE-08 | AC-SEC-TEN03-36-01 | TC-TEN03-002-S01 |
| A01 | A customer id of another tenant returns nothing for the record or the export | CustomerReportRepository.findOne | ST-TEN03-002-BE-02 | AC-SEC-TEN03-36-02 | TC-TEN03-002-S02 |
| A02 | The mobile number is masked or left out of every response, log line and export | CustomerReportTransformer.toItem | ST-TEN03-002-BE-07 | AC-SEC-TEN03-36-03 | TC-TEN03-002-S03 |
| A02 | The customer list and record responses carry the no-store header | CustomerReportController.list | ST-TEN03-002-BE-08 | AC-SEC-TEN03-36-04 | TC-TEN03-002-S04 |
| A03 | A search text with quote, comment or markup characters is plain text and changes no query; a sort or filter not on the list is refused | CustomerReportQuery.list | ST-TEN03-002-BE-03 | AC-SEC-TEN03-36-05 | TC-TEN03-002-S05 |
| A09 | Opening a customer record and starting or downloading an export each write an audit entry with who, what, when and result | CustomerReportController.record | ST-TEN03-002-BE-08 | AC-SEC-TEN03-36-09 | TC-TEN03-002-S06 |

### US-TEN03-003 Platform lists the certificates of a tenant (phase 1)

Type BE | actor Tenant Administrator | routes: API-RES-04 GET /api/admin/v1/reports/certificates

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-TEN03-003-S01 | AC-SEC-TEN03-37-01 (AC-US-TEN03-003-07): Given a caller who is not a Tenant Administrator of the tenant, when API-RES-04, API-RES-05 or API-RES-07 is called directly, then it is refused and a security-log entry is written; a Content Owner cannot revoke. | `@owasp A01 AC-SEC-TEN03-37-01  (Only a Tenant Administrator of the tenant may list, revoke or export certificates)` | 1. Call it as hero-content (Content Owner) instead of hero-admin; call the action directly although the screen hides the button. | 403 FORBIDDEN and a security-log entry; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-TEN03-003-S02 | AC-SEC-TEN03-37-02 (AC-US-TEN03-003-08): Given a certificate id of another tenant, when it is read or revoked, then it is not found and not changed. | `@owasp A01 AC-SEC-TEN03-37-02  (A certificate id of another tenant is not found and not changed)` | 1. Call it as demo-admin; send a body or query field that names another tenant or dealer. | 404 NOT_FOUND with no data of the other tenant (403 where the story says so); the field is ignored; nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-TEN03-003-S03 | AC-SEC-TEN03-37-08 (AC-US-TEN03-003-09): Given the register response, when it is read, then it holds no mobile number. | `@owasp A02 AC-SEC-TEN03-37-08  (The certificate register response holds no mobile number)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value. | the plain value is in none of them; the stored form is a hash or cipher text and the response shows a masked form or nothing; evidence: the scan or read result; no stack, query or library name in any answer; audit record: none beyond the request log. |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-TEN03-003-S01 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | own: hero-admin; wrong role: hero-content (Content Owner) | ST-TEN03-003-BE-08 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TEN03-003-S02 | pytest API | D3 Staff accounts, D2 Tenants, D4 Programme content, D6 Customers and progress states | own: hero-admin; other tenant: demo-admin | ST-TEN03-003-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TEN03-003-S03 | pytest API | D3 Staff accounts, D2 Tenants, D4 Programme content, D6 Customers and progress states | own: hero-admin | ST-TEN03-003-BE-07 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-TEN03-003 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | Only a Tenant Administrator of the tenant may list, revoke or export certificates; any other caller is refused and a security log entry is written | CertificateRegisterController.list | ST-TEN03-003-BE-08 | AC-SEC-TEN03-37-01 | TC-TEN03-003-S01 |
| A01 | A certificate id of another tenant is not found and not changed | CertificateRegisterService.list | ST-TEN03-003-BE-04 | AC-SEC-TEN03-37-02 | TC-TEN03-003-S02 |
| A02 | The certificate register response holds no mobile number | CertificateRegisterTransformer.toItem | ST-TEN03-003-BE-07 | AC-SEC-TEN03-37-08 | TC-TEN03-003-S03 |

### US-TEN03-004 Platform revokes a certificate with a written reason (phase 1)

Type BE | actor Tenant Administrator | routes: API-RES-05 POST /api/admin/v1/reports/certificates/{certificateId}/revoke

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-TEN03-004-S01 | AC-SEC-TEN03-37-01 (AC-US-TEN03-004-05): Given a caller who is not a Tenant Administrator of the tenant, when API-RES-04, API-RES-05 or API-RES-07 is called directly, then it is refused and a security-log entry is written; a Content Owner cannot revoke. | `@owasp A01 AC-SEC-TEN03-37-01  (Only a Tenant Administrator of the tenant may list, revoke or export certificates)` | 1. Call it as hero-content (Content Owner) instead of hero-admin; call the action directly although the screen hides the button.<br>2. Call it as demo-admin; replace `{certificateId}` in the path with an id of another tenant (D2 or D5) and with a made-up id; send a body or query field that names another tenant or dealer. | 403 FORBIDDEN and a security-log entry; 404 NOT_FOUND with no data of the other tenant (403 where the story says so); the field is ignored; nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-TEN03-004-S02 | AC-SEC-TEN03-37-02 (AC-US-TEN03-004-06): Given a certificate id of another tenant, when it is read or revoked, then it is not found and not changed. | `@owasp A01 AC-SEC-TEN03-37-02  (A certificate id of another tenant is not found and not changed)` | 1. Call it as demo-admin; replace `{certificateId}` in the path with an id of another tenant (D2 or D5) and with a made-up id; send a body or query field that names another tenant or dealer. | 404 NOT_FOUND with no data of the other tenant (403 where the story says so); the field is ignored; nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-TEN03-004-S03 | AC-SEC-TEN03-37-03 (AC-US-TEN03-004-07): Given a certificate that is Revoked, when a change back to Valid is asked for through the same operation, then it is refused as not an allowed transition. | `@owasp A04 AC-SEC-TEN03-37-03  (A revoked certificate cannot be changed back to Valid through the same operation)` | 1. Request every change of status that is not an allowed step, from each status. | 409 CONFLICT, nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-TEN03-004-S04 | AC-SEC-TEN03-37-04 (AC-US-TEN03-004-08): Given the revoke is sent twice (double click or retry), when the second arrives, then it has no second effect. | `@owasp A04 AC-SEC-TEN03-37-04  (A revoke sent twice (double click or retry) has no second effect)` | 1. Send the same action twice with the same Idempotency-Key, and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-TEN03-004-S05 | AC-SEC-TEN03-37-05 (AC-US-TEN03-004-09): Given a reason with quote, comment or markup characters or line breaks, when it is saved and shown, then it is stored and shown as plain text. | `@owasp A03 AC-SEC-TEN03-37-05  (A revoke reason with quote, comment or markup characters or line breaks is stored and)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 over the size limit), nothing saved; stored and shown as plain text; nothing runs; no template is evaluated; refused or stored as plain text; no header or log line is split; no query changes; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-TEN03-004-S06 | AC-SEC-TEN03-37-06 (AC-US-TEN03-004-10): Given a revoke, when it happens, then an audit entry names who revoked which serial number, with the reason, when and the result. | `@owasp A09 AC-SEC-TEN03-37-06  (A revoke writes an audit entry naming who revoked which serial number, with the reason)` | 1. After the action (and after a refused call), read the audit log for the entry. | one record with who, what, when, tenant and reason; no secret or unmasked personal value; audit record: the event of the control (who, what, when, tenant). |
| TC-TEN03-004-S07 | AC-SEC-TEN03-37-07 (AC-US-TEN03-004-11): Given the certificate was signed, when its public check is made after a revoke, then the signature still verifies but the status shows not valid. | `@owasp A08 AC-SEC-TEN03-37-07  (After a revoke the signature of the certificate still verifies but the public check shows)` | 1. Change one character of the signed value or payload; send a valid one a second time. | the signature check fails: 401 or 403 with the standard error; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-TEN03-004-S01 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | own: hero-admin; wrong role: hero-content (Content Owner); other tenant: demo-admin | ST-TEN03-003-BE-08 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TEN03-004-S02 | pytest API | D3 Staff accounts, D2 Tenants, D4 Programme content | own: hero-admin; other tenant: demo-admin | ST-TEN03-003-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TEN03-004-S03 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | own: hero-admin | ST-TEN03-004-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TEN03-004-S04 | pytest API | D3 Staff accounts, D2 Tenants, D4 Programme content | own: hero-admin | ST-TEN03-004-BE-06 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TEN03-004-S05 | pytest API | D3 Staff accounts, D2 Tenants, D4 Programme content | own: hero-admin | ST-TEN03-004-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TEN03-004-S06 | pytest API | D3 Staff accounts, D2 Tenants, D4 Programme content | own: hero-admin | ST-TEN03-004-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TEN03-004-S07 | Jest unit | D3 Staff accounts, D2 Tenants, D4 Programme content | own: hero-admin | ST-TEN03-004-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-TEN03-004 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | Only a Tenant Administrator of the tenant may list, revoke or export certificates; any other caller is refused and a security log entry is written | CertificateRegisterController.list | ST-TEN03-003-BE-08 | AC-SEC-TEN03-37-01 | TC-TEN03-004-S01 |
| A01 | A certificate id of another tenant is not found and not changed | CertificateRegisterService.list | ST-TEN03-003-BE-04 | AC-SEC-TEN03-37-02 | TC-TEN03-004-S02 |
| A03 | A revoke reason with quote, comment or markup characters or line breaks is stored and shown as plain text | RevokeReasonPolicy.assertReason | ST-TEN03-004-BE-03 | AC-SEC-TEN03-37-05 | TC-TEN03-004-S05 |
| A04 | A revoked certificate cannot be changed back to Valid through the same operation | CertificateRevokeService.revoke | ST-TEN03-004-BE-04 | AC-SEC-TEN03-37-03 | TC-TEN03-004-S03 |
| A04 | A revoke sent twice (double click or retry) has no second effect | CertificateRevokeController.revoke | ST-TEN03-004-BE-06 | AC-SEC-TEN03-37-04 | TC-TEN03-004-S04 |
| A08 | After a revoke the signature of the certificate still verifies but the public check shows it as not valid | CertificateRevokeService.revoke | ST-TEN03-004-BE-04 | AC-SEC-TEN03-37-07 | TC-TEN03-004-S07 |
| A09 | A revoke writes an audit entry naming who revoked which serial number, with the reason, when and the result | CertificateRevokeService.revoke | ST-TEN03-004-BE-04 | AC-SEC-TEN03-37-06 | TC-TEN03-004-S06 |

### US-TEN03-005 Platform exports customers or certificates without a mobile number (phase 1)

Type BE | actor Tenant Administrator | routes: API-RES-07 POST /api/admin/v1/reports/exports, API-RES-08 GET /api/admin/v1/reports/exports/{exportId}

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-TEN03-005-S01 | AC-SEC-TEN03-36-01 (AC-US-TEN03-005-04): Given a caller who is not a Tenant Administrator of the tenant, when API-RES-02, API-RES-03 or API-RES-07 is called directly, then it is refused and a security-log entry is written. | `@owasp A01 AC-SEC-TEN03-36-01  (Only a Tenant Administrator of the tenant may list or open customers, or start an export)` | 1. Call it as hero-content (Content Owner) instead of hero-admin; call the action directly although the screen hides the button.<br>2. Call it as demo-admin; replace `{exportId}` in the path with an id of another tenant (D2 or D5) and with a made-up id; send a body or query field that names another tenant or dealer. | 403 FORBIDDEN and a security-log entry; 404 NOT_FOUND with no data of the other tenant (403 where the story says so); the field is ignored; nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-TEN03-005-S02 | AC-SEC-TEN03-36-07 (AC-US-TEN03-005-05): Given a spreadsheet export opened by staff, when a name begins with = + - or @, then it is written as plain text so that no formula runs. | `@owasp A03 AC-SEC-TEN03-36-07  (In a spreadsheet export, a name that begins with = +)` | 1. Send a file with a wrong type (by content, not name), over the size limit, with an unsafe name, and a damaged file.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen. | 422 VALIDATION_FAILED (413 over the size limit), nothing stored; stored and shown as plain text; nothing runs; no template is evaluated; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-TEN03-005-S03 | AC-SEC-TEN03-36-08 (AC-US-TEN03-005-06): Given an export address, when it is used after it has expired, or by a user of another tenant, then it is refused. | `@owasp A01 AC-SEC-TEN03-36-08  (An export address that has expired, or is used by a user of another tenant, is refused)` | 1. Call it as demo-admin; replace `{exportId}` in the path with an id of another tenant (D2 or D5) and with a made-up id; send a body or query field that names another tenant or dealer. | 404 NOT_FOUND with no data of the other tenant (403 where the story says so); the field is ignored; nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-TEN03-005-S04 | AC-SEC-TEN03-36-09 (AC-US-TEN03-005-07): Given a record is opened or an export is started, when it happens, then an audit entry with who, what, when and result is written. | `@owasp A09 AC-SEC-TEN03-36-09  (Opening a customer record and starting or downloading an export each write an audit entry)` | 1. After the action (and after a refused call), read the audit log for the entry. | one record with who, what, when, tenant and reason; no secret or unmasked personal value; audit record: the event of the control (who, what, when, tenant). |
| TC-TEN03-005-S05 | AC-SEC-TEN03-36-10 (AC-US-TEN03-005-08): Given the same export request is sent twice, when the second arrives, then no second export is started. | `@owasp A04 AC-SEC-TEN03-36-10  (The same export request sent twice does not start a second export)` | 1. Send the same action twice with the same Idempotency-Key, and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-TEN03-005-S06 | AC-SEC-TEN03-37-01 (AC-US-TEN03-005-09): Given a caller who is not a Tenant Administrator of the tenant, when API-RES-04, API-RES-05 or API-RES-07 is called directly, then it is refused and a security-log entry is written; a Content Owner cannot revoke. | `@owasp A01 AC-SEC-TEN03-37-01  (Only a Tenant Administrator of the tenant may list, revoke or export certificates)` | 1. Call it as hero-content (Content Owner) instead of hero-admin; call the action directly although the screen hides the button.<br>2. Call it as demo-admin; replace `{exportId}` in the path with an id of another tenant (D2 or D5) and with a made-up id; send a body or query field that names another tenant or dealer. | 403 FORBIDDEN and a security-log entry; 404 NOT_FOUND with no data of the other tenant (403 where the story says so); the field is ignored; nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-TEN03-005-S01 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D9 Assistant questions and guardrail phrases | own: hero-admin; wrong role: hero-content (Content Owner); other tenant: demo-admin | ST-TEN03-002-BE-08 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TEN03-005-S02 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D2 Tenants | own: hero-admin | ST-TEN03-005-BE-06 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TEN03-005-S03 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D9 Assistant questions and guardrail phrases | own: hero-admin; other tenant: demo-admin | ST-TEN03-005-BE-08 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TEN03-005-S04 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D2 Tenants | own: hero-admin | ST-TEN03-002-BE-08 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TEN03-005-S05 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D2 Tenants | own: hero-admin | ST-TEN03-005-BE-12 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TEN03-005-S06 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D9 Assistant questions and guardrail phrases | own: hero-admin; wrong role: hero-content (Content Owner); other tenant: demo-admin | ST-TEN03-003-BE-08 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-TEN03-005 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | Only a Tenant Administrator of the tenant may list or open customers, or start an export; any other caller is refused and a security log entry is written | CustomerReportController.list | ST-TEN03-002-BE-08 | AC-SEC-TEN03-36-01 | TC-TEN03-005-S01 |
| A01 | An export address that has expired, or is used by a user of another tenant, is refused | ExportService.read | ST-TEN03-005-BE-08 | AC-SEC-TEN03-36-08 | TC-TEN03-005-S03 |
| A01 | Only a Tenant Administrator of the tenant may list, revoke or export certificates; any other caller is refused and a security log entry is written | CertificateRegisterController.list | ST-TEN03-003-BE-08 | AC-SEC-TEN03-37-01 | TC-TEN03-005-S06 |
| A03 | In a spreadsheet export, a name that begins with = + - or @ is written as plain text so that no formula runs | ExportFileBuilder.build | ST-TEN03-005-BE-06 | AC-SEC-TEN03-36-07 | TC-TEN03-005-S02 |
| A04 | The same export request sent twice does not start a second export | ExportController.start | ST-TEN03-005-BE-12 | AC-SEC-TEN03-36-10 | TC-TEN03-005-S05 |
| A09 | Opening a customer record and starting or downloading an export each write an audit entry with who, what, when and result | CustomerReportController.record | ST-TEN03-002-BE-08 | AC-SEC-TEN03-36-09 | TC-TEN03-005-S04 |

### US-TEN03-007 Platform sends progress summaries by WhatsApp to customers who agreed (later phase) (phase 1)

Type INT | actor Tenant Administrator | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-TEN03-007-S01 | AC-SEC-TEN03-X-01 (AC-US-TEN03-007-04): Later phase. Given a customer who has not agreed or has withdrawn consent, when a summary is due, then nothing is sent and the skipped send is logged. | `@owasp A02 AC-SEC-TEN03-X-01  (Later phase. A customer who has not agreed or has withdrawn consent gets no summary and)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value. | the plain value is in none of them; the stored form is a hash or cipher text and the response shows a masked form or nothing; evidence: the scan or read result; no stack, query or library name in any answer; audit record: none beyond the request log. |
| TC-TEN03-007-S02 | AC-SEC-TEN03-X-02 (AC-US-TEN03-007-05): Later phase. Given a message template that was not approved by the tenant, when a send is tried, then it is refused. | `@owasp A01 AC-SEC-TEN03-X-02  (Later phase. A message template that the tenant did not approve cannot be sent)` | 1. Call the route as a caller who must be refused (no session, wrong role, other tenant) and with hostile input. | refused with the standard error and a security-log entry; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-TEN03-007-S03 | AC-SEC-TEN03-X-03 (AC-US-TEN03-007-06): Later phase. Given the outside messaging service fails or is slow, when a message is sent, then the call times out and retries stop after a stated number, with no internal detail returned. | `@owasp A10 AC-SEC-TEN03-X-03  (Later phase. When the outside messaging service fails or is slow the call times out and)` | 1. Give an internal address, a link-local address and a redirecting address wherever the server would fetch a user-supplied address.<br>2. Stub a slow and a failing outside system and call repeatedly. | 422 VALIDATION_FAILED, no outgoing call is made; the call times out in the stated time with a clear error; the breaker opens; no hang; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-TEN03-007-S01 | pytest API | D3 Staff accounts, D2 Tenants, D1 Platform masters, D6 Customers and progress states | own: hero-admin | ST-TEN03-007-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TEN03-007-S02 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D1 Platform masters | own: hero-admin | ST-TEN03-007-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TEN03-007-S03 | pytest API | D3 Staff accounts, D2 Tenants, D1 Platform masters, D6 Customers and progress states | own: hero-admin | ST-TEN03-007-BE-07 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-TEN03-007 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | Later phase. A message template that the tenant did not approve cannot be sent | TemplateApprovalPolicy.assertApproved | ST-TEN03-007-BE-04 | AC-SEC-TEN03-X-02 | TC-TEN03-007-S02 |
| A02 | Later phase. A customer who has not agreed or has withdrawn consent gets no summary and the skipped send is logged | SummaryAudiencePolicy.select | ST-TEN03-007-BE-03 | AC-SEC-TEN03-X-01 | TC-TEN03-007-S01 |
| A10 | Later phase. When the outside messaging service fails or is slow the call times out and retries stop after a stated number | SummaryMessageService.send | ST-TEN03-007-BE-07 | AC-SEC-TEN03-X-03 | TC-TEN03-007-S03 |

### US-TEN03-009 Tenant administrator sees who registered and where each customer is (phase 2)

Type FE | actor Tenant Administrator | routes: API-RES-02 GET /api/admin/v1/reports/customers, API-RES-03 GET /api/admin/v1/reports/customers/{customerId}, API-RES-07 POST /api/admin/v1/reports/exports, API-RES-08 GET /api/admin/v1/reports/exports/{exportId}

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-TEN03-009-S01 | AC-SEC-TEN03-36-06 (AC-US-TEN03-009-06): Given a customer name with a script string, when it is shown in the list or panel, then it is shown as text and does not run. | `@owasp A03 AC-SEC-TEN03-36-06  (A customer name with a script string is shown as text in the list and the panel and does)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen. | 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 over the size limit), nothing saved; stored and shown as plain text; nothing runs; no template is evaluated; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-TEN03-009-S01 | Playwright | D3 Staff accounts, D2 Tenants, D6 Customers and progress states | own: hero-admin | ST-TEN03-009-FE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-TEN03-009 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A03 | A customer name with a script string is shown as text in the list and the panel and does not run | CustomersTable.render | ST-TEN03-009-FE-04 | AC-SEC-TEN03-36-06 | TC-TEN03-009-S01 |

### US-TEN03-010 Tenant administrator sees and revokes the certificates (phase 2)

Type FE | actor Tenant Administrator | routes: API-RES-04 GET /api/admin/v1/reports/certificates, API-RES-05 POST /api/admin/v1/reports/certificates/{certificateId}/revoke, API-RES-07 POST /api/admin/v1/reports/exports, API-RES-08 GET /api/admin/v1/reports/exports/{exportId}

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-TEN03-010-S01 | AC-SEC-TEN03-37-09 (AC-US-TEN03-010-07): Given a serial number or name with a script string, when it is shown, then it is shown as text. | `@owasp A03 AC-SEC-TEN03-37-09  (A serial number or name with a script string is shown as text and does not run)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen. | 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 over the size limit), nothing saved; stored and shown as plain text; nothing runs; no template is evaluated; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-TEN03-010-S01 | Playwright | D3 Staff accounts, D2 Tenants, D4 Programme content, D6 Customers and progress states | own: hero-admin | ST-TEN03-010-FE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-TEN03-010 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A03 | A serial number or name with a script string is shown as text and does not run | CertificatesTable.render | ST-TEN03-010-FE-03 | AC-SEC-TEN03-37-09 | TC-TEN03-010-S01 |

## 3. Controls with no case (N/A)

A control marked N/A in the baseline or in the LLD gets no case; the reason is kept so a reviewer can disagree.

| Code | Where marked | Control | Reason |
|---|---|---|---|
| A05 | LLD EPIC-TEN-03 | Settings and defaults: no security setting is added by this epic | no setting or header is added; headers, no-store default and error detail come from the platform (the no-store header on customer data is a control under A02) |
| A06 | LLD EPIC-TEN-03 | Libraries and versions: no criterion in this epic | no epic criterion; the spreadsheet or CSV library is checked by the platform dependency gates when it is chosen |
| A07 | LLD EPIC-TEN-03 | Sign-in, session and passwords: not in this epic | sign-in and sessions belong to the staff sign-in epic; this epic reads the verified token only |

OWASP codes claimed with a case: A01, A02, A03, A04, A08, A09, A10. Codes marked N/A: A05, A06, A07.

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
| API-RES-01 | GET /api/admin/v1/reports/dashboard | no | an extra segment | period, group, city, dealer | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| API-RES-02 | GET /api/admin/v1/reports/customers | no | an extra segment | limit, cursor, search, dealer, stage | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| API-RES-03 | GET /api/admin/v1/reports/customers/{customerId} | no | customerId | a made-up parameter | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| API-RES-04 | GET /api/admin/v1/reports/certificates | no | an extra segment | limit, cursor, search, status, dealer | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| API-RES-05 | POST /api/admin/v1/reports/certificates/{certificateId}/revoke | no | certificateId | a made-up parameter | reason | Idempotency-Key | H1 to H6 in each place |
| API-RES-07 | POST /api/admin/v1/reports/exports | no | an extra segment | a made-up parameter | report, search, dealer, stage, status | Idempotency-Key | H1 to H6 in each place |
| API-RES-08 | GET /api/admin/v1/reports/exports/{exportId} | no | exportId | a made-up parameter | none sent; a body is ignored or refused | - | H1 to H6 in each place |

Company and tenant scope manifest: every route with an identifier in the path, the scope rule, and the case that proves the limit.

| Route | Identifier in the path | Scope rule | Proving case or reason |
|---|---|---|---|
| API-RES-03 GET /api/admin/v1/reports/customers/{customerId} | customerId | Tenant filter from the token (row-level security); an id of another tenant answers as not found | TC-TEN03-002-S01 |
| API-RES-05 POST /api/admin/v1/reports/certificates/{certificateId}/revoke | certificateId | Tenant filter from the token (row-level security); an id of another tenant answers as not found | TC-TEN03-004-S01 |
| API-RES-08 GET /api/admin/v1/reports/exports/{exportId} | exportId | Tenant filter from the token (row-level security); an id of another tenant answers as not found | TC-TEN03-005-S01 |

## 5. Authentication status matrix

Not needed: the epic has no path that signs a user in, renews a session or sets a password. The authentication matrices are in the epics that have such paths (EPIC-STF-01, EPIC-CUS-01, EPIC-CUS-02).

## 6. Real-environment skips

A control that needs the real environment (headers behind the load balancer, certificates, container user, alarms, stored-data settings) runs there; outside it the test is skipped by name and the owner answers for it. Controls proved only by a build step run in the pipeline and are skipped by name outside it.

None: every case of the epic runs in the unit or integration run.

## 7. Sources and checks

Sources: the stories file of the epic (criteria, OWASP map, contracts), the trace file, the OWASP control table of the LLD, the secure-coding baseline, the test-data index, the contract files, the SUBTASKS documents. The functional document and the trace are not changed.

Checks run by the build: every S id of the trace appears once and no other id appears; every control row of the LLD for a story with a case is carried by a case; every OWASP code the LLD claims has a case or an N/A reason. Cases whose LLD row was matched by criterion only (not by story): 0; cases with no card in the LLD: 0.
