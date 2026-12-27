# Security test cases - EPIC-TNT-01 Tenant onboarding and lifecycle (v0.1)

Colours: black text is stated; text marked (suggested) is a project suggestion for the team to confirm.

[TOC]

## 1. Purpose and how to read

This document gives, for every security case (letter S) of the epic, the criterion `AC-SEC`, the control the low-level design names, the internal OWASP tag, the abuse steps, the expected answer, the test layer, the data set and account, the sub-task card and where the case must run. The case ids are exactly the ids of the trace file of the epic; no id is added. It is generated from the stories file, the trace, the LLD control table, the test-data index, the baseline and the contracts; do not edit it by hand.

The OWASP codes (A01 to A10, 2021 list) are internal tags that trace each control to its test. This document is not an OWASP compliance claim, a certification or a penetration test (VAPT).

| Item | Value |
|---|---|
| Epic | EPIC-TNT-01 Tenant onboarding and lifecycle |
| Security cases (S) | 37 in 7 stories |
| Cases by OWASP tag | A01 10, A02 2, A03 6, A04 9, A07 4, A08 1, A09 5 |
| Cases by layer | Jest unit 1, pytest API 36 |
| Cases that need the real environment or the pipeline | 1 (named skips with owners in section 6) |
| Controls with no case (N/A in the LLD or the baseline) | 3 (reasons in section 3) |
| Routes in the sweep | 6 |
| Authentication status matrix | not needed: the epic has no sign-in, session renewal or password path |

Layers. pytest API: a call to the route of the test application. Jest unit: a unit test of a back-end class (hash, mask, signature, allow-list). Playwright and Vitest component: a screen test in a real browser, or a component test, for a front-end story. Pipeline scan, Configuration check and Review record: controls of the baseline that are proved by a build step, a setting or a written record.

Tag. Every automated test carries `// @owasp <A-code> <AC-SEC id>  (<control>)` so the OWASP check can trace it; the tag is shown in the third column.

## 2. Security cases by story

### US-TNT01-001 Platform administrator lists all tenants with their state (phase 1)

Type BE | actor Platform Administrator | routes: API-PLT-01 GET /api/admin/v1/platform/tenants

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-TNT01-001-S01 | AC-SEC-TNT01-42-01 (AC-US-TNT01-001-03): Given a Tenant Administrator, Content Owner or customer token, when API-PLT-01 is called, then it is refused and a security-log entry is written. | `@owasp A01 AC-SEC-TNT01-42-01  (Only a Platform Administrator may list, suspend or offboard tenants)` | 1. Send a token of the other audience (a staff token on a customer route, a customer token on a staff route) and a token with a changed signature. | 401 UNAUTHORIZED or 403 FORBIDDEN, nothing returned; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-TNT01-001-S02 | AC-SEC-TNT01-42-03 (AC-US-TNT01-001-04): Given a sort or filter name that is not on the list, when it is sent to API-PLT-01, then it is refused; and given a page size beyond the limit, it is limited. | `@owasp A03 AC-SEC-TNT01-42-03  (A sort or filter name not on the list is refused)` | 1. Send a sort or filter name that is not on the list, and a page size over the limit.<br>2. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | 422 VALIDATION_FAILED naming the field, nothing returned; refused or stored as plain text; no header or log line is split; no query changes; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-TNT01-001-S03 | AC-SEC-TNT01-42-04 (AC-US-TNT01-001-05): Given hostile strings in the search box, when they are sent, then they are treated as plain text. | `@owasp A03 AC-SEC-TNT01-42-04  (Hostile text in the search box is treated as plain text)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 over the size limit), nothing saved; stored and shown as plain text; nothing runs; no template is evaluated; refused or stored as plain text; no header or log line is split; no query changes; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-TNT01-001-S01 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases, D4 Programme content | own: platform-admin | ST-TNT01-001-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TNT01-001-S02 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states | own: platform-admin | ST-TNT01-001-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TNT01-001-S03 | pytest API | D3 Staff accounts, D2 Tenants, D4 Programme content, D5 Dealers and QR codes | own: platform-admin | ST-TNT01-001-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-TNT01-001 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | Only a Platform Administrator may list, suspend or offboard tenants; others are refused and logged | TenantListController.list | ST-TNT01-001-BE-01 | AC-SEC-TNT01-42-01 | TC-TNT01-001-S01 |
| A03 | A sort or filter name not on the list is refused; a page above the limit is limited | TenantQueryService.list | ST-TNT01-001-BE-04 | AC-SEC-TNT01-42-03 | TC-TNT01-001-S02 |
| A03 | Hostile text in the search box is treated as plain text | TenantQueryService.list | ST-TNT01-001-BE-04 | AC-SEC-TNT01-42-04 | TC-TNT01-001-S03 |

### US-TNT01-002 Platform administrator creates a tenant and invites its first administrator (phase 1)

Type BE | actor Platform Administrator | routes: API-PLT-02 POST /api/admin/v1/platform/tenants

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-TNT01-002-S01 | AC-SEC-TNT01-43-01 (AC-US-TNT01-002-06): Given a caller who is not a Platform Administrator, when API-PLT-02 is called, then it is refused and logged. | `@owasp A01 AC-SEC-TNT01-43-01  (Only a Platform Administrator may create a tenant)` | 1. Call it as hero-admin (Tenant Administrator) instead of platform-admin; call the action directly although the screen hides the button. | 403 FORBIDDEN and a security-log entry; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-TNT01-002-S02 | AC-SEC-TNT01-43-02 (AC-US-TNT01-002-07): Given a wrong type, length, format or range in any field, when it is sent, then it is refused naming the field and nothing is saved. | `@owasp A03 AC-SEC-TNT01-43-02  (A wrong type, length, format or range names the field and saves nothing)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 over the size limit), nothing saved; refused or stored as plain text; no header or log line is split; no query changes; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-TNT01-002-S03 | AC-SEC-TNT01-43-03 (AC-US-TNT01-002-08): Given text with markup in the company or programme name, when it is shown on any screen or e-mail, then it is shown as text and does not run. | `@owasp A03 AC-SEC-TNT01-43-03  (Markup in the company or programme name is shown as text on any screen or e-mail)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen. | 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 over the size limit), nothing saved; stored and shown as plain text; nothing runs; no template is evaluated; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-TNT01-002-S04 | AC-SEC-TNT01-43-04 (AC-US-TNT01-002-09): Given Create sent twice (double click or retry), when the second arrives, then only one tenant and one invitation exist. | `@owasp A04 AC-SEC-TNT01-43-04  (Create sent twice makes one tenant and one invitation)` | 1. Send the same action twice with the same Idempotency-Key, and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-TNT01-002-S05 | AC-SEC-TNT01-43-05 (AC-US-TNT01-002-10): Given a step that fails inside Create, when it fails, then the tenant, the programme and the invitation are all undone, or the e-mail is sent only after the data is committed. | `@owasp A04 AC-SEC-TNT01-43-05  (A failing step undoes the tenant, the programme and the invitation)` | 1. Force a failure in the second step of the action (stub raises) and in the permission check. | the whole action is undone or refused; a failing check refuses, never allows; no cache, mail or queue effect before the commit; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-TNT01-002-S06 | AC-SEC-TNT01-43-06 (AC-US-TNT01-002-11): Given the first administrator's name and e-mail, when stored and logged, then the e-mail is masked in logs and shown only to platform administrators and that tenant's administrators. | `@owasp A02 AC-SEC-TNT01-43-06  (The administrator's e-mail is masked in logs and shown only to platform administrators)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value.<br>2. Read the same record as a caller of another tenant. | the plain value is in none of them; the stored form is a hash or cipher text and the response shows a masked form or nothing; 404 NOT_FOUND, no data of the other tenant; evidence: the scan or read result; no stack, query or library name in any answer; audit record: none beyond the request log. |
| TC-TNT01-002-S07 | AC-SEC-TNT01-43-07 (AC-US-TNT01-002-12): Given the invitation link, when it is created, then it is unguessable, single use and expires. | `@owasp A07 AC-SEC-TNT01-43-07  (The invitation link is unguessable, single use and expires)` | 1. Use a value after sign-out, after the idle time and after the longest time; send two refresh calls with one value at the same moment; read the cookie flags. | 401 UNAUTHORIZED for each; exactly one refresh succeeds and a reuse ends the session family; the cookie is secure, http-only and same-site; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-TNT01-002-S08 | AC-SEC-TNT01-43-09 (AC-US-TNT01-002-13): Given a tenant is created, when it is saved, then an audit entry is written with who, what, when and result. | `@owasp A09 AC-SEC-TNT01-43-09  (A created tenant is audited with who, what, when and result)` | 1. After the action (and after a refused call), read the audit log for the entry. | one record with who, what, when, tenant and reason; no secret or unmasked personal value; audit record: the event of the control (who, what, when, tenant). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-TNT01-002-S01 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases, D4 Programme content | own: platform-admin; wrong role: hero-admin (Tenant Administrator) | ST-TNT01-002-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TNT01-002-S02 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases, D4 Programme content | own: platform-admin | ST-TNT01-002-BE-06 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TNT01-002-S03 | pytest API | D3 Staff accounts, D2 Tenants, D4 Programme content | own: platform-admin | ST-TNT01-002-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TNT01-002-S04 | pytest API | D3 Staff accounts, D2 Tenants, D4 Programme content | own: platform-admin | ST-TNT01-002-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TNT01-002-S05 | pytest API | D3 Staff accounts, D2 Tenants, D4 Programme content | own: platform-admin | ST-TNT01-002-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TNT01-002-S06 | Jest unit | D3 Staff accounts, D2 Tenants, D4 Programme content | own: platform-admin | ST-TNT01-002-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TNT01-002-S07 | pytest API | D3 Staff accounts, D2 Tenants, D4 Programme content | own: platform-admin | ST-TNT01-002-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TNT01-002-S08 | pytest API | D3 Staff accounts, D2 Tenants, D4 Programme content | own: platform-admin | ST-TNT01-002-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-TNT01-002 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | Only a Platform Administrator may create a tenant; others are refused and logged | TenantCreateController.create | ST-TNT01-002-BE-01 | AC-SEC-TNT01-43-01 | TC-TNT01-002-S01 |
| A02 | The administrator's e-mail is masked in logs and shown only to platform administrators and that tenant's administrators | TenantCreateTransformer.toResult | ST-TNT01-002-BE-03 | AC-SEC-TNT01-43-06 | TC-TNT01-002-S06 |
| A03 | A wrong type, length, format or range names the field and saves nothing | ShortCodePolicy.assertFormat | ST-TNT01-002-BE-06 | AC-SEC-TNT01-43-02 | TC-TNT01-002-S02 |
| A03 | Markup in the company or programme name is shown as text on any screen or e-mail | CreateTenantService.create | ST-TNT01-002-BE-04 | AC-SEC-TNT01-43-03 | TC-TNT01-002-S03 |
| A04 | Create sent twice makes one tenant and one invitation | TenantCreateController.create | ST-TNT01-002-BE-01 | AC-SEC-TNT01-43-04 | TC-TNT01-002-S04 |
| A04 | A failing step undoes the tenant, the programme and the invitation; the e-mail goes only after the commit | CreateTenantService.create | ST-TNT01-002-BE-04 | AC-SEC-TNT01-43-05 | TC-TNT01-002-S05 |
| A07 | The invitation link is unguessable, single use and expires | CreateTenantService.create | ST-TNT01-002-BE-04 | AC-SEC-TNT01-43-07 | TC-TNT01-002-S07 |
| A09 | A created tenant is audited with who, what, when and result | CreateTenantService.create | ST-TNT01-002-BE-04 | AC-SEC-TNT01-43-09 | TC-TNT01-002-S08 |

### US-TNT01-003 Platform administrator reads one tenant with its history (phase 1)

Type BE | actor Platform Administrator | routes: API-PLT-03 GET /api/admin/v1/platform/tenants/{tenantId}

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-TNT01-003-S01 | AC-SEC-TNT01-44-01 (AC-US-TNT01-003-03): Given a caller who is not a Platform Administrator, when API-PLT-03 is called, then it is refused and logged. | `@owasp A01 AC-SEC-TNT01-44-01  (Only a Platform Administrator may read, suspend or offboard a tenant)` | 1. Call it as hero-admin (Tenant Administrator) instead of platform-admin; call the action directly although the screen hides the button.<br>2. replace `{tenantId}` in the path with an id of another tenant (D2 or D5) and with a made-up id; send a body or query field that names another tenant or dealer. | 403 FORBIDDEN and a security-log entry; 404 NOT_FOUND with no data of the other tenant (403 where the story says so); the field is ignored; nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-TNT01-003-S02 | AC-SEC-TNT01-44-08 (AC-US-TNT01-003-04): Given the history, when a past entry is changed or removed, then the change is detected. | `@owasp A08 AC-SEC-TNT01-44-08  (A changed or removed history entry is detected)` | 1. Change one character of the signed value or payload; send a valid one a second time. | the signature check fails: 401 or 403 with the standard error; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-TNT01-003-S03 | AC-SEC-TNT01-44-09 (AC-US-TNT01-003-05): Given a tenant id of another path, when the page reads a tenant, then no cross-tenant read happens. | `@owasp A09 AC-SEC-TNT01-44-09  (Every suspend, reactivate and offboard is audited with who, what, when, reason and result)` | 1. After the action (and after a refused call), read the audit log for the entry. | one record with who, what, when, tenant and reason; no secret or unmasked personal value; audit record: the event of the control (who, what, when, tenant). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-TNT01-003-S01 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states | own: platform-admin; wrong role: hero-admin (Tenant Administrator) | ST-TNT01-003-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TNT01-003-S02 | pytest API | D3 Staff accounts, D2 Tenants, D7 Limits and sign-in states, D1 Platform masters | own: platform-admin | ST-TNT01-003-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TNT01-003-S03 | pytest API | D3 Staff accounts, D2 Tenants, D7 Limits and sign-in states, D1 Platform masters | own: platform-admin | ST-TNT01-005-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-TNT01-003 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | Only a Platform Administrator may read, suspend or offboard a tenant; others are refused and logged | TenantDetailController.read | ST-TNT01-003-BE-01 | AC-SEC-TNT01-44-01 | TC-TNT01-003-S01 |
| A08 | A changed or removed history entry is detected | TenantHistoryVerifier.verify | ST-TNT01-003-BE-04 | AC-SEC-TNT01-44-08 | TC-TNT01-003-S02 |

### US-TNT01-004 Platform administrator suspends and reactivates a tenant (phase 1)

Type BE | actor Platform Administrator | routes: API-PLT-04 POST /api/admin/v1/platform/tenants/{tenantId}/suspend, API-PLT-05 POST /api/admin/v1/platform/tenants/{tenantId}/reactivate

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-TNT01-004-S01 | AC-SEC-TNT01-42-01 (AC-US-TNT01-004-08): Given a Tenant Administrator, Content Owner or customer token, when API-PLT-04 or API-PLT-05 is called, then each is refused and a security-log entry is written. | `@owasp A01 AC-SEC-TNT01-42-01  (Only a Platform Administrator may list, suspend or offboard tenants)` | 1. Send a token of the other audience (a staff token on a customer route, a customer token on a staff route) and a token with a changed signature.<br>2. replace `{tenantId}` in the path with an id of another tenant (D2 or D5) and with a made-up id; send a body or query field that names another tenant or dealer. | 401 UNAUTHORIZED or 403 FORBIDDEN, nothing returned; 404 NOT_FOUND with no data of the other tenant (403 where the story says so); the field is ignored; nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-TNT01-004-S02 | AC-SEC-TNT01-42-02 (AC-US-TNT01-004-09): Given a button hidden for a role, when Suspend is called directly on the API as that role, then it is refused. | `@owasp A01 AC-SEC-TNT01-42-02  (A hidden Suspend button is still refused when the API is called directly as that role)` | 1. Call it as hero-admin (Tenant Administrator) instead of platform-admin; call the action directly although the screen hides the button.<br>2. replace `{tenantId}` in the path with an id of another tenant (D2 or D5) and with a made-up id; send a body or query field that names another tenant or dealer. | 403 FORBIDDEN and a security-log entry; 404 NOT_FOUND with no data of the other tenant (403 where the story says so); the field is ignored; nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-TNT01-004-S03 | AC-SEC-TNT01-42-05 (AC-US-TNT01-004-10): Given a Suspend or Reactivate sent twice, when the second arrives, then it has no second effect and writes no second history row. | `@owasp A04 AC-SEC-TNT01-42-05  (A repeated Suspend or Reactivate has no second effect and writes no second history row)` | 1. Send the same action twice with the same Idempotency-Key, and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-TNT01-004-S04 | AC-SEC-TNT01-42-06 (AC-US-TNT01-004-11): Given a state change, when it happens, then an audit entry with who, what, when, reason and result is written. | `@owasp A09 AC-SEC-TNT01-42-06  (Every state change is audited with who, what, when, reason and result)` | 1. After the action (and after a refused call), read the audit log for the entry. | one record with who, what, when, tenant and reason; no secret or unmasked personal value; audit record: the event of the control (who, what, when, tenant). |
| TC-TNT01-004-S05 | AC-SEC-TNT01-42-07 (AC-US-TNT01-004-12): Given a suspension, when it is saved, then the sessions of the tenant are revoked through the shared session-end function and none is left active. | `@owasp A07 AC-SEC-TNT01-42-07  (A suspension ends every session of the tenant through the shared function)` | 1. Use a value after sign-out, after the idle time and after the longest time; send two refresh calls with one value at the same moment; read the cookie flags. | 401 UNAUTHORIZED for each; exactly one refresh succeeds and a reuse ends the session family; the cookie is secure, http-only and same-site; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-TNT01-004-S06 | AC-SEC-TNT01-44-01 (AC-US-TNT01-004-13): Given a caller who is not a Platform Administrator, when suspend or reactivate is called, then it is refused and logged. | `@owasp A01 AC-SEC-TNT01-44-01  (Only a Platform Administrator may read, suspend or offboard a tenant)` | 1. Call it as hero-admin (Tenant Administrator) instead of platform-admin; call the action directly although the screen hides the button.<br>2. replace `{tenantId}` in the path with an id of another tenant (D2 or D5) and with a made-up id; send a body or query field that names another tenant or dealer. | 403 FORBIDDEN and a security-log entry; 404 NOT_FOUND with no data of the other tenant (403 where the story says so); the field is ignored; nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-TNT01-004-S07 | AC-SEC-TNT01-44-02 (AC-US-TNT01-004-14): Given a tenant that is not allowed the change, when a state change is requested, then it is refused and the state is unchanged. | `@owasp A04 AC-SEC-TNT01-44-02  (A change the state table does not allow is refused and the state stays)` | 1. Request every change of status that is not an allowed step, from each status. | 409 CONFLICT, nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-TNT01-004-S08 | AC-SEC-TNT01-44-03 (AC-US-TNT01-004-15): Given a double click or a retry on Suspend or Reactivate, when the second call arrives, then it has no second effect. | `@owasp A04 AC-SEC-TNT01-44-03  (A double click or retry on Offboard has no second effect)` | 1. Send the same action twice with the same Idempotency-Key, and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-TNT01-004-S09 | AC-SEC-TNT01-44-05 (AC-US-TNT01-004-16): Given a reason with markup or line breaks, when it is stored and shown in History or logs, then it is shown as text and line breaks are removed from log lines. | `@owasp A03 AC-SEC-TNT01-44-05  (A reason with markup or line breaks is stored and shown as text)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 over the size limit), nothing saved; stored and shown as plain text; nothing runs; no template is evaluated; refused or stored as plain text; no header or log line is split; no query changes; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-TNT01-004-S10 | AC-SEC-TNT01-44-07 (AC-US-TNT01-004-17): Given a suspension, when it is saved, then the tenant's sessions are revoked through the shared session-end function. | `@owasp A07 AC-SEC-TNT01-44-07  (Offboarding ends every session of the tenant through the shared function)` | 1. Use a value after sign-out, after the idle time and after the longest time; send two refresh calls with one value at the same moment; read the cookie flags. | 401 UNAUTHORIZED for each; exactly one refresh succeeds and a reuse ends the session family; the cookie is secure, http-only and same-site; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-TNT01-004-S11 | AC-SEC-TNT01-44-09 (AC-US-TNT01-004-18): Given a suspend or reactivate, when it happens, then an audit entry with who, what, when, reason and result is written. | `@owasp A09 AC-SEC-TNT01-44-09  (Every suspend, reactivate and offboard is audited with who, what, when, reason and result)` | 1. After the action (and after a refused call), read the audit log for the entry. | one record with who, what, when, tenant and reason; no secret or unmasked personal value; audit record: the event of the control (who, what, when, tenant). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-TNT01-004-S01 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases, D6 Customers and progress states | own: platform-admin | ST-TNT01-001-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TNT01-004-S02 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases | own: platform-admin; wrong role: hero-admin (Tenant Administrator) | ST-TNT01-004-BE-11 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TNT01-004-S03 | pytest API | D3 Staff accounts, D2 Tenants | own: platform-admin | ST-TNT01-004-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TNT01-004-S04 | pytest API | D3 Staff accounts, D2 Tenants, D4 Programme content | own: platform-admin | ST-TNT01-004-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TNT01-004-S05 | pytest API | D3 Staff accounts, D2 Tenants, D6 Customers and progress states | own: platform-admin | ST-TNT01-004-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TNT01-004-S06 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases | own: platform-admin; wrong role: hero-admin (Tenant Administrator) | ST-TNT01-003-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TNT01-004-S07 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases | own: platform-admin | ST-TNT01-004-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TNT01-004-S08 | pytest API | D3 Staff accounts, D2 Tenants | own: platform-admin | ST-TNT01-005-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TNT01-004-S09 | pytest API | D3 Staff accounts, D2 Tenants | own: platform-admin | ST-TNT01-004-BE-08 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TNT01-004-S10 | pytest API | D3 Staff accounts, D2 Tenants, D6 Customers and progress states | own: platform-admin | ST-TNT01-005-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TNT01-004-S11 | pytest API | D3 Staff accounts, D2 Tenants, D4 Programme content | own: platform-admin | ST-TNT01-005-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-TNT01-004 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | A hidden Suspend button is still refused when the API is called directly as that role | TenantRbacMatrix.register | ST-TNT01-004-BE-11 | AC-SEC-TNT01-42-02 | TC-TNT01-004-S02 |
| A03 | A reason with markup or line breaks is stored and shown as text; line breaks are removed from log lines | ReasonTextPolicy.clean | ST-TNT01-004-BE-08 | AC-SEC-TNT01-44-05 | TC-TNT01-004-S09 |
| A04 | A repeated Suspend or Reactivate has no second effect and writes no second history row | TenantLifecycleController.suspend | ST-TNT01-004-BE-01 | AC-SEC-TNT01-42-05 | TC-TNT01-004-S03 |
| A04 | A change the state table does not allow is refused and the state stays | TenantStateService.change | ST-TNT01-004-BE-04 | AC-SEC-TNT01-44-02 | TC-TNT01-004-S07 |
| A04 | An error inside the tenant or permission check refuses the request; it never allows | TenantStateReader.stateOf | ST-TNT01-004-BE-05 | AC-SEC-TNT01-X-01 | TC-TNT01-007-S02 |
| A07 | A suspension ends every session of the tenant through the shared function | TenantLifecycleService.suspend | ST-TNT01-004-BE-03 | AC-SEC-TNT01-42-07 | TC-TNT01-004-S05 |
| A09 | Every state change is audited with who, what, when, reason and result | TenantLifecycleService.suspend | ST-TNT01-004-BE-03 | AC-SEC-TNT01-42-06 | TC-TNT01-004-S04 |

### US-TNT01-005 Platform administrator offboards a tenant (phase 1)

Type BE | actor Platform Administrator | routes: API-PLT-06 POST /api/admin/v1/platform/tenants/{tenantId}/offboard

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-TNT01-005-S01 | AC-SEC-TNT01-42-01 (AC-US-TNT01-005-04): Given a Tenant Administrator, Content Owner or customer token, when API-PLT-06 is called, then it is refused and a security-log entry is written. | `@owasp A01 AC-SEC-TNT01-42-01  (Only a Platform Administrator may list, suspend or offboard tenants)` | 1. Send a token of the other audience (a staff token on a customer route, a customer token on a staff route) and a token with a changed signature.<br>2. replace `{tenantId}` in the path with an id of another tenant (D2 or D5) and with a made-up id; send a body or query field that names another tenant or dealer. | 401 UNAUTHORIZED or 403 FORBIDDEN, nothing returned; 404 NOT_FOUND with no data of the other tenant (403 where the story says so); the field is ignored; nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-TNT01-005-S02 | AC-SEC-TNT01-44-01 (AC-US-TNT01-005-05): Given a caller who is not a Platform Administrator, when API-PLT-06 is called, then it is refused and logged. | `@owasp A01 AC-SEC-TNT01-44-01  (Only a Platform Administrator may read, suspend or offboard a tenant)` | 1. Call it as hero-admin (Tenant Administrator) instead of platform-admin; call the action directly although the screen hides the button.<br>2. replace `{tenantId}` in the path with an id of another tenant (D2 or D5) and with a made-up id; send a body or query field that names another tenant or dealer. | 403 FORBIDDEN and a security-log entry; 404 NOT_FOUND with no data of the other tenant (403 where the story says so); the field is ignored; nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-TNT01-005-S03 | AC-SEC-TNT01-44-02 (AC-US-TNT01-005-06): Given a tenant that is not allowed the change, when offboarding is requested, then it is refused and the state is unchanged. | `@owasp A04 AC-SEC-TNT01-44-02  (A change the state table does not allow is refused and the state stays)` | 1. Request every change of status that is not an allowed step, from each status. | 409 CONFLICT, nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-TNT01-005-S04 | AC-SEC-TNT01-44-03 (AC-US-TNT01-005-07): Given a double click or a retry on Offboard, when the second call arrives, then it has no second effect. | `@owasp A04 AC-SEC-TNT01-44-03  (A double click or retry on Offboard has no second effect)` | 1. Send the same action twice with the same Idempotency-Key, and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-TNT01-005-S05 | AC-SEC-TNT01-44-04 (AC-US-TNT01-005-08): Given Offboard, when a step fails (data, keys, sessions), then every earlier write of the action is undone and the caller gets the standard error. | `@owasp A04 AC-SEC-TNT01-44-04  (A failing step of Offboard undoes every earlier write of the action)` | 1. Force a failure in the second step of the action (stub raises) and in the permission check. | the whole action is undone or refused; a failing check refuses, never allows; no cache, mail or queue effect before the commit; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-TNT01-005-S06 | AC-SEC-TNT01-44-05 (AC-US-TNT01-005-09): Given a reason with markup or line breaks, when it is stored and shown in History or logs, then it is shown as text and line breaks are removed from log lines. | `@owasp A03 AC-SEC-TNT01-44-05  (A reason with markup or line breaks is stored and shown as text)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 over the size limit), nothing saved; stored and shown as plain text; nothing runs; no template is evaluated; refused or stored as plain text; no header or log line is split; no query changes; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-TNT01-005-S07 | AC-SEC-TNT01-44-07 (AC-US-TNT01-005-10): Given an offboarding, when it is saved, then the tenant's sessions are revoked through the shared session-end function. | `@owasp A07 AC-SEC-TNT01-44-07  (Offboarding ends every session of the tenant through the shared function)` | 1. Use a value after sign-out, after the idle time and after the longest time; send two refresh calls with one value at the same moment; read the cookie flags. | 401 UNAUTHORIZED for each; exactly one refresh succeeds and a reuse ends the session family; the cookie is secure, http-only and same-site; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-TNT01-005-S08 | AC-SEC-TNT01-44-09 (AC-US-TNT01-005-11): Given an offboard, when it happens, then an audit entry with who, what, when, reason and result is written. | `@owasp A09 AC-SEC-TNT01-44-09  (Every suspend, reactivate and offboard is audited with who, what, when, reason and result)` | 1. After the action (and after a refused call), read the audit log for the entry. | one record with who, what, when, tenant and reason; no secret or unmasked personal value; audit record: the event of the control (who, what, when, tenant). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-TNT01-005-S01 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases, D6 Customers and progress states | own: platform-admin | ST-TNT01-001-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TNT01-005-S02 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases, D6 Customers and progress states | own: platform-admin; wrong role: hero-admin (Tenant Administrator) | ST-TNT01-003-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TNT01-005-S03 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases, D6 Customers and progress states | own: platform-admin | ST-TNT01-004-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TNT01-005-S04 | pytest API | D3 Staff accounts, D2 Tenants, D6 Customers and progress states | own: platform-admin | ST-TNT01-005-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TNT01-005-S05 | pytest API | D3 Staff accounts, D2 Tenants, D6 Customers and progress states | own: platform-admin | ST-TNT01-005-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TNT01-005-S06 | pytest API | D3 Staff accounts, D2 Tenants, D6 Customers and progress states | own: platform-admin | ST-TNT01-004-BE-08 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TNT01-005-S07 | pytest API | D3 Staff accounts, D2 Tenants, D6 Customers and progress states | own: platform-admin | ST-TNT01-005-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TNT01-005-S08 | pytest API | D3 Staff accounts, D2 Tenants, D4 Programme content, D6 Customers and progress states | own: platform-admin | ST-TNT01-005-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-TNT01-005 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A04 | A double click or retry on Offboard has no second effect | TenantOffboardController.offboard | ST-TNT01-005-BE-01 | AC-SEC-TNT01-44-03 | TC-TNT01-005-S04 |
| A04 | A failing step of Offboard undoes every earlier write of the action | TenantOffboardingService.offboard | ST-TNT01-005-BE-03 | AC-SEC-TNT01-44-04 | TC-TNT01-005-S05 |
| A07 | Offboarding ends every session of the tenant through the shared function | TenantOffboardingService.offboard | ST-TNT01-005-BE-03 | AC-SEC-TNT01-44-07 | TC-TNT01-005-S07 |
| A09 | Every suspend, reactivate and offboard is audited with who, what, when, reason and result | TenantOffboardingService.offboard | ST-TNT01-005-BE-03 | AC-SEC-TNT01-44-09 | TC-TNT01-005-S08 |

### US-TNT01-006 Platform deletes an offboarded tenant's customer data and keys on the due date (phase 1)

Type BE | actor Platform Administrator | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-TNT01-006-S01 | AC-SEC-TNT01-44-06 (AC-US-TNT01-006-02): Given an offboarded tenant, when its customer data is deleted, then keys are deleted too, and no personal data of customers remains in backups beyond the stated period. | `@owasp A02 AC-SEC-TNT01-44-06  (An offboarded tenant's customer data and keys are deleted on the due date)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value.<br>2. Read the same record as a caller of another tenant. | the plain value is in none of them; the stored form is a hash or cipher text and the response shows a masked form or nothing; 404 NOT_FOUND, no data of the other tenant; evidence: the scan or read result; no stack, query or library name in any answer; audit record: none beyond the request log. |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-TNT01-006-S01 | pytest API | D3 Staff accounts, D2 Tenants, D6 Customers and progress states | own: platform-admin | ST-TNT01-006-BE-02 | Real environment (test or staging) only. Outside it: named skip `needs-storage-encryption-backups-and-key-service`, owner Delivery lead |

Controls the LLD lists for US-TNT01-006 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A02 | An offboarded tenant's customer data and keys are deleted on the due date; backups do not keep personal data beyond the period | TenantDataEraser.eraseStep | ST-TNT01-006-BE-02 | AC-SEC-TNT01-44-06 | TC-TNT01-006-S01 |

### US-TNT01-007 Platform keeps every tenant apart and holds tenant specifics only as tenant data (phase 1)

Type BE | actor Platform Administrator | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-TNT01-007-S01 | AC-SEC-TNT01-43-08 (AC-US-TNT01-007-05): Given tenant 1 data, when a user of tenant 2 asks for it by changing an id, then nothing is returned. | `@owasp A01 AC-SEC-TNT01-43-08  (A user of tenant 2 asking for tenant 1 data by changing an id gets nothing)` | 1. Call the route as a caller who must be refused (no session, wrong role, other tenant) and with hostile input. | refused with the standard error and a security-log entry; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-TNT01-007-S02 | AC-SEC-TNT01-X-01 (AC-US-TNT01-007-06): Given an error inside the tenant or permission check, when the request is handled, then it is refused, never allowed. | `@owasp A04 AC-SEC-TNT01-X-01  (An error inside the tenant or permission check refuses the request)` | 1. Request every change of status that is not an allowed step, from each status. | 409 CONFLICT, nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-TNT01-007-S03 | AC-SEC-TNT01-X-02 (AC-US-TNT01-007-07): Given tenant filters, when a query runs without the tenant filter, then the database refuses to return rows of another tenant. | `@owasp A01 AC-SEC-TNT01-X-02  (A query without the tenant filter returns no rows of another tenant because the database)` | 1. send a body or query field that names another tenant or dealer. | 404 NOT_FOUND with no data of the other tenant (403 where the story says so); the field is ignored; nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-TNT01-007-S01 | pytest API | D3 Staff accounts, D2 Tenants | own: platform-admin | ST-TNT01-007-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TNT01-007-S02 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases | own: platform-admin | ST-TNT01-004-BE-05 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TNT01-007-S03 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases | own: platform-admin | ST-TNT01-007-IN-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-TNT01-007 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | A user of tenant 2 asking for tenant 1 data by changing an id gets nothing | TenantIsolationSuite.run | ST-TNT01-007-BE-01 | AC-SEC-TNT01-43-08 | TC-TNT01-007-S01 |
| A01 | A query without the tenant filter returns no rows of another tenant because the database refuses | TenantTableCheck.run | ST-TNT01-007-IN-01 | AC-SEC-TNT01-X-02 | TC-TNT01-007-S03 |

## 3. Controls with no case (N/A)

A control marked N/A in the baseline or in the LLD gets no case; the reason is kept so a reviewer can disagree.

| Code | Where marked | Control | Reason |
|---|---|---|---|
| A05 | LLD EPIC-TNT-01 | Settings, headers and error detail | headers, cookie flags and error bodies are the platform defaults; the numbers of TenantsConfig carry no secret and come from config/ (B12) |
| A06 | LLD EPIC-TNT-01 | Libraries and their versions | no new library; the dependency review of LLD-EPIC-PLT-01 covers the build |
| A10 | LLD EPIC-TNT-01 | Calls to other addresses on a user's behalf | the only outgoing call is the invitation mail through the staff mail sender (fixed target `email`); no address comes from a user |

OWASP codes claimed with a case: A01, A02, A03, A04, A07, A08, A09. Codes marked N/A: A05, A06, A10.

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

Routes of the epic: 6 HTTP routes owned

| Route | Method and path | Public | In the path | In the query | In the body | Header | Hostile strings sent |
|---|---|---|---|---|---|---|---|
| API-PLT-01 | GET /api/admin/v1/platform/tenants | no | an extra segment | search, state, sort, limit, cursor | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| API-PLT-02 | POST /api/admin/v1/platform/tenants | no | an extra segment | a made-up parameter | companyName, shortCode, region, defaultLanguage, programmeName, useDefaultModels, firstAdministrator | Idempotency-Key | H1 to H6 in each place |
| API-PLT-03 | GET /api/admin/v1/platform/tenants/{tenantId} | no | tenantId | a made-up parameter | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| API-PLT-04 | POST /api/admin/v1/platform/tenants/{tenantId}/suspend | no | tenantId | a made-up parameter | reason | Idempotency-Key | H1 to H6 in each place |
| API-PLT-05 | POST /api/admin/v1/platform/tenants/{tenantId}/reactivate | no | tenantId | a made-up parameter | reason | Idempotency-Key | H1 to H6 in each place |
| API-PLT-06 | POST /api/admin/v1/platform/tenants/{tenantId}/offboard | no | tenantId | a made-up parameter | reason, tenantCode | Idempotency-Key | H1 to H6 in each place |

Company and tenant scope manifest: every route with an identifier in the path, the scope rule, and the case that proves the limit.

| Route | Identifier in the path | Scope rule | Proving case or reason |
|---|---|---|---|
| API-PLT-03 GET /api/admin/v1/platform/tenants/{tenantId} | tenantId | Platform route; the caller is a Platform Administrator and no tenant limit applies, but the role is checked | TC-TNT01-003-S01 |
| API-PLT-04 POST /api/admin/v1/platform/tenants/{tenantId}/suspend | tenantId | Platform route; the caller is a Platform Administrator and no tenant limit applies, but the role is checked | TC-TNT01-004-S01 |
| API-PLT-05 POST /api/admin/v1/platform/tenants/{tenantId}/reactivate | tenantId | Platform route; the caller is a Platform Administrator and no tenant limit applies, but the role is checked | TC-TNT01-004-S01 |
| API-PLT-06 POST /api/admin/v1/platform/tenants/{tenantId}/offboard | tenantId | Platform route; the caller is a Platform Administrator and no tenant limit applies, but the role is checked | TC-TNT01-005-S01 |

## 5. Authentication status matrix

Not needed: the epic has no path that signs a user in, renews a session or sets a password. The authentication matrices are in the epics that have such paths (EPIC-STF-01, EPIC-CUS-01, EPIC-CUS-02).

## 6. Real-environment skips

A control that needs the real environment (headers behind the load balancer, certificates, container user, alarms, stored-data settings) runs there; outside it the test is skipped by name and the owner answers for it. Controls proved only by a build step run in the pipeline and are skipped by name outside it.

| Skip name | Needs | Owner | Cases |
|---|---|---|---|
| `needs-storage-encryption-backups-and-key-service` | Storage encryption, backups and key service | Delivery lead | TC-TNT01-006-S01 |

## 7. Sources and checks

Sources: the stories file of the epic (criteria, OWASP map, contracts), the trace file, the OWASP control table of the LLD, the secure-coding baseline, the test-data index, the contract files, the SUBTASKS documents. The functional document and the trace are not changed.

Checks run by the build: every S id of the trace appears once and no other id appears; every control row of the LLD for a story with a case is carried by a case; every OWASP code the LLD claims has a case or an N/A reason. Cases whose LLD row was matched by criterion only (not by story): 11; cases with no card in the LLD: 0.
