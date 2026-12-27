# Security test cases - EPIC-TEN-01 Branding and programme settings (v0.1)

Colours: black text is stated; text marked (suggested) is a project suggestion for the team to confirm.

[TOC]

## 1. Purpose and how to read

This document gives, for every security case (letter S) of the epic, the criterion `AC-SEC`, the control the low-level design names, the internal OWASP tag, the abuse steps, the expected answer, the test layer, the data set and account, the sub-task card and where the case must run. The case ids are exactly the ids of the trace file of the epic; no id is added. It is generated from the stories file, the trace, the LLD control table, the test-data index, the baseline and the contracts; do not edit it by hand.

The OWASP codes (A01 to A10, 2021 list) are internal tags that trace each control to its test. This document is not an OWASP compliance claim, a certification or a penetration test (VAPT).

| Item | Value |
|---|---|
| Epic | EPIC-TEN-01 Branding and programme settings |
| Security cases (S) | 23 in 7 stories |
| Cases by OWASP tag | A01 8, A02 2, A03 7, A04 4, A09 2 |
| Cases by layer | Playwright 2, pytest API 21 |
| Cases that need the real environment or the pipeline | 0 (named skips with owners in section 6) |
| Controls with no case (N/A in the LLD or the baseline) | 5 (reasons in section 3) |
| Routes in the sweep | 8 |
| Authentication status matrix | not needed: the epic has no sign-in, session renewal or password path |

Layers. pytest API: a call to the route of the test application. Jest unit: a unit test of a back-end class (hash, mask, signature, allow-list). Playwright and Vitest component: a screen test in a real browser, or a component test, for a front-end story. Pipeline scan, Configuration check and Review record: controls of the baseline that are proved by a build step, a setting or a written record.

Tag. Every automated test carries `// @owasp <A-code> <AC-SEC id>  (<control>)` so the OWASP check can trace it; the tag is shown in the third column.

## 2. Security cases by story

### US-TEN01-001 Platform keeps every settings save for one tenant, audited and versioned (phase 1)

Type BE | actor Tenant Administrator | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-TEN01-001-S01 | AC-SEC-TEN01-33-06 (AC-US-TEN01-001-04): Given a branding save, when it is stored, then the audit log shows who, which fields, old and new values, and when. | `@owasp A09 AC-SEC-TEN01-33-06  (A branding save shows in the audit log who, which fields, old and new values and when)` | 1. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | one audit or security-log record per event: who, what, when, tenant, reason; no secret or unmasked personal value; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: the event of the control (who, what, when, tenant). |
| TC-TEN01-001-S02 | AC-SEC-TEN01-33-07 (AC-US-TEN01-001-05): Given two saves at the same moment, when the second arrives with an old version, then it is refused as a conflict. | `@owasp A04 AC-SEC-TEN01-33-07  (A save with an old version is refused as a conflict when two saves arrive together)` | 1. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result (or 409 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-TEN01-001-S03 | AC-SEC-TEN01-34-05 (AC-US-TEN01-001-06): Given a save, when it is stored, then the audit log shows who, which fields, old and new values, and when; earlier values are kept and cannot be edited. | `@owasp A09 AC-SEC-TEN01-34-05  (Every save shows in the audit log who, which fields, old and new values and when)` | 1. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | one audit or security-log record per event: who, what, when, tenant, reason; no secret or unmasked personal value; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: the event of the control (who, what, when, tenant). |
| TC-TEN01-001-S04 | AC-SEC-TEN01-34-06 (AC-US-TEN01-001-07): Given the same save sent twice, when the second arrives, then it gives the same result and one audit entry per real change. | `@owasp A04 AC-SEC-TEN01-34-06  (The same save sent twice gives the same result and one audit entry per real change)` | 1. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay).<br>2. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | the second call has no second effect and returns the first result (or 409 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-TEN01-001-S05 | AC-SEC-TEN01-34-07 (AC-US-TEN01-001-08): Given two saves at the same moment, when the second arrives with an old version, then it is refused as a conflict. | `@owasp A04 AC-SEC-TEN01-34-07  (A save with an old version is refused as a conflict)` | 1. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result (or 409 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-TEN01-001-S06 | AC-SEC-TEN01-34-08 (AC-US-TEN01-001-09): Given a failure while saving several fields, when one step fails, then no field is changed. | `@owasp A04 AC-SEC-TEN01-34-08  (A failure while saving several fields leaves every field unchanged)` | 1. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result (or 409 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-TEN01-001-S07 | AC-SEC-TEN01-X-02 (AC-US-TEN01-001-10): Given any settings operation, when the response or log is written, then it holds no customer personal data and no secret. | `@owasp A02 AC-SEC-TEN01-X-02  (No settings response, audit entry or log holds customer personal data or a secret)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value.<br>2. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | the plain value is found in no response, error body, log line or stored field; a masked or hashed form only; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-TEN01-001-S01 | pytest API | D3 Staff accounts, D2 Tenants | own: hero-admin | ST-TEN01-001-BE-06 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TEN01-001-S02 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants | own: hero-admin | ST-TEN01-001-BE-06 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TEN01-001-S03 | pytest API | D3 Staff accounts, D2 Tenants | own: hero-admin | ST-TEN01-001-BE-06 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TEN01-001-S04 | pytest API | D3 Staff accounts, D2 Tenants, D4 Programme content | own: hero-admin | ST-TEN01-001-BE-06 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TEN01-001-S05 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants | own: hero-admin | ST-TEN01-001-BE-06 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TEN01-001-S06 | pytest API | D3 Staff accounts, D2 Tenants | own: hero-admin | ST-TEN01-001-BE-06 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TEN01-001-S07 | pytest API | D3 Staff accounts, D2 Tenants, D6 Customers and progress states | own: hero-admin | ST-TEN01-001-BE-05 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-TEN01-001 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A02 | No settings response, audit entry or log holds customer personal data or a secret | SettingsChangeDiff.diff | ST-TEN01-001-BE-05 | AC-SEC-TEN01-X-02 | TC-TEN01-001-S07 |
| A04 | A save with an old version is refused as a conflict when two saves arrive together | SettingsSaveService.save | ST-TEN01-001-BE-06 | AC-SEC-TEN01-33-07 | TC-TEN01-001-S02 |
| A04 | The same save sent twice gives the same result and one audit entry per real change | SettingsSaveService.save | ST-TEN01-001-BE-06 | AC-SEC-TEN01-34-06 | TC-TEN01-001-S04 |
| A04 | A save with an old version is refused as a conflict | SettingsSaveService.save | ST-TEN01-001-BE-06 | AC-SEC-TEN01-34-07 | TC-TEN01-001-S05 |
| A04 | A failure while saving several fields leaves every field unchanged | SettingsSaveService.save | ST-TEN01-001-BE-06 | AC-SEC-TEN01-34-08 | TC-TEN01-001-S06 |
| A09 | A branding save shows in the audit log who, which fields, old and new values and when | SettingsSaveService.save | ST-TEN01-001-BE-06 | AC-SEC-TEN01-33-06 | TC-TEN01-001-S01 |
| A09 | Every save shows in the audit log who, which fields, old and new values and when; earlier values are kept and cannot be edited | SettingsSaveService.save | ST-TEN01-001-BE-06 | AC-SEC-TEN01-34-05 | TC-TEN01-001-S03 |

### US-TEN01-002 Platform reads and saves the branding of a tenant (phase 1)

Type BE | actor Tenant Administrator | routes: API-SET-01 GET /api/admin/v1/settings/branding, API-SET-02 PUT /api/admin/v1/settings/branding

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-TEN01-002-S01 | AC-SEC-TEN01-33-01 (AC-US-TEN01-002-13): Given a caller who is not a Tenant Administrator (or the role allowed to edit branding) of this tenant, when they call API-SET-02, then it is refused with the standard error and a security-log entry. | `@owasp A01 AC-SEC-TEN01-33-01  (Only the Tenant Administrator (or the role allowed to edit branding) of this tenant may)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as hero-content (Content Owner) instead of hero-admin; the same call must be refused although the screen hides the button.<br>3. Call it as demo-admin, then as hero-admin with a body or query field naming another tenant or dealer: the field must be ignored.<br>4. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-TEN01-002-S02 | AC-SEC-TEN01-33-02 (AC-US-TEN01-002-14): Given a Tenant Administrator changes a tenant id in the request, when API-SET-01 or API-SET-02 is called, then only their own tenant's branding is read or saved. | `@owasp A01 AC-SEC-TEN01-33-02  (Only the signed-in tenant's branding is read or saved)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as hero-content (Content Owner) instead of hero-admin; the same call must be refused although the screen hides the button.<br>3. Call it as demo-admin, then as hero-admin with a body or query field naming another tenant or dealer: the field must be ignored.<br>4. Change one character of the signed value or payload; replay a valid one a second time. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); a changed or replayed value fails the signature check: 401 or 403 with the standard error; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-TEN01-002-S03 | AC-SEC-TEN01-33-03 (AC-US-TEN01-002-15): Given a name, wording or colour of the wrong type, length or format, when it is sent, then it is refused with a field error. | `@owasp A03 AC-SEC-TEN01-33-03  (A name, wording or colour of the wrong type, length or format is refused with a field)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-TEN01-002-S04 | AC-SEC-TEN01-33-04 (AC-US-TEN01-002-16): Given a name or certificate wording that holds markup or script, when it is shown on any customer screen, the preview or the certificate, then it is shown as plain text. | `@owasp A03 AC-SEC-TEN01-33-04  (A name or certificate wording with markup or script is stored and shown as plain text on)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-TEN01-002-S05 | AC-SEC-TEN01-33-05 (AC-US-TEN01-002-17): Given a logo file of a wrong type (by content), too large, with an unsafe name or damaged, when it is uploaded, then it is refused and not stored. A script inside an SVG logo is removed or the file is refused. | `@owasp A03 AC-SEC-TEN01-33-05  (A logo of the wrong type (by content), too large, with an unsafe name or damaged is)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line.<br>4. Send a file with a wrong type (by content, not name), over the size limit, with an unsafe name, and a damaged file; then change one byte of a stored file. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; a bad file: 422 VALIDATION_FAILED or 415/413 as the contract says, nothing stored; a changed stored file is detected and refused; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-TEN01-002-S01 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | own: hero-admin; wrong role: hero-content (Content Owner); other tenant: demo-admin | ST-TEN01-002-BE-13 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TEN01-002-S02 | pytest API | D3 Staff accounts, D2 Tenants, D4 Programme content, D5 Dealers and QR codes | own: hero-admin; wrong role: hero-content (Content Owner); other tenant: demo-admin | ST-TEN01-002-BE-09 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TEN01-002-S03 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | own: hero-admin | ST-TEN01-002-BE-10 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TEN01-002-S04 | pytest API | D3 Staff accounts, D2 Tenants, D4 Programme content, D5 Dealers and QR codes | own: hero-admin | ST-TEN01-002-BE-07 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TEN01-002-S05 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D9 Assistant questions and guardrail phrases | own: hero-admin | ST-TEN01-002-BE-08 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-TEN01-002 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | Only the Tenant Administrator (or the role allowed to edit branding) of this tenant may save branding; any other caller is refused | BrandingController.save | ST-TEN01-002-BE-13 | AC-SEC-TEN01-33-01 | TC-TEN01-002-S01 |
| A01 | Only the signed-in tenant's branding is read or saved; a tenant id changed in the request is ignored | BrandingService.read | ST-TEN01-002-BE-09 | AC-SEC-TEN01-33-02 | TC-TEN01-002-S02 |
| A03 | A name, wording or colour of the wrong type, length or format is refused with a field error | BrandingDto.schema | ST-TEN01-002-BE-10 | AC-SEC-TEN01-33-03 | TC-TEN01-002-S03 |
| A03 | A name or certificate wording with markup or script is stored and shown as plain text on every customer screen, the preview and the certificate | CertificateWordingPolicy.assertPlaceholders | ST-TEN01-002-BE-07 | AC-SEC-TEN01-33-04 | TC-TEN01-002-S04 |
| A03 | A logo of the wrong type (by content), too large, with an unsafe name or damaged is refused and not stored | LogoFileGuard.assertOwnChecked | ST-TEN01-002-BE-08 | AC-SEC-TEN01-33-05 | TC-TEN01-002-S05 |

### US-TEN01-003 Platform reads and saves the programme settings of a tenant (phase 1)

Type BE | actor Tenant Administrator | routes: API-SET-03 GET /api/admin/v1/settings/programme, API-SET-04 PUT /api/admin/v1/settings/programme

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-TEN01-003-S01 | AC-SEC-TEN01-34-01 (AC-US-TEN01-003-14): Given a caller who is not a Tenant Administrator (or the role allowed to edit settings) of this tenant, when they call API-SET-04 or API-SET-08, then it is refused with the standard error and a security-log entry. | `@owasp A01 AC-SEC-TEN01-34-01  (Only the Tenant Administrator (or the role allowed to edit settings) of this tenant may)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as hero-content (Content Owner) instead of hero-admin; the same call must be refused although the screen hides the button.<br>3. Call it as demo-admin, then as hero-admin with a body or query field naming another tenant or dealer: the field must be ignored.<br>4. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-TEN01-003-S02 | AC-SEC-TEN01-34-02 (AC-US-TEN01-003-15): Given a Tenant Administrator changes a tenant id in the request to API-SET-03, API-SET-04, API-SET-07 or API-SET-08, then only their own tenant's values are read or saved. | `@owasp A01 AC-SEC-TEN01-34-02  (Only the signed-in tenant's values are read or saved)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as hero-content (Content Owner) instead of hero-admin; the same call must be refused although the screen hides the button.<br>3. Call it as demo-admin, then as hero-admin with a body or query field naming another tenant or dealer: the field must be ignored.<br>4. Change one character of the signed value or payload; replay a valid one a second time. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); a changed or replayed value fails the signature check: 401 or 403 with the standard error; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-TEN01-003-S03 | AC-SEC-TEN01-34-03 (AC-US-TEN01-003-16): Given any value of the wrong type, length, format or range, when it is sent, then it is refused with a field error and nothing is saved. | `@owasp A03 AC-SEC-TEN01-34-03  (A value of the wrong type, length, format or range is refused with a field error and)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-TEN01-003-S04 | AC-SEC-TEN01-34-09 (AC-US-TEN01-003-17): Given a role changed to one that cannot edit settings, when the user makes the next save, then it is refused. | `@owasp A01 AC-SEC-TEN01-34-09  (A user whose role was changed to one that cannot edit settings is refused on the next save)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as hero-content (Content Owner) instead of hero-admin; the same call must be refused although the screen hides the button. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-TEN01-003-S05 | AC-SEC-TEN01-X-02 (AC-US-TEN01-003-18): Given any settings operation, when the response or log is written, then it holds no customer personal data and no secret. | `@owasp A02 AC-SEC-TEN01-X-02  (No settings response, audit entry or log holds customer personal data or a secret)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value.<br>2. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | the plain value is found in no response, error body, log line or stored field; a masked or hashed form only; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-TEN01-003-S01 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | own: hero-admin; wrong role: hero-content (Content Owner); other tenant: demo-admin | ST-TEN01-003-BE-12 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TEN01-003-S02 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | own: hero-admin; wrong role: hero-content (Content Owner); other tenant: demo-admin | ST-TEN01-003-BE-08 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TEN01-003-S03 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | own: hero-admin | ST-TEN01-003-BE-07 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TEN01-003-S04 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | own: hero-admin; wrong role: hero-content (Content Owner) | ST-TEN01-003-BE-08 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TEN01-003-S05 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | own: hero-admin | ST-TEN01-001-BE-05 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-TEN01-003 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | Only the Tenant Administrator (or the role allowed to edit settings) of this tenant may save settings or messages | ProgrammeSettingsController.save | ST-TEN01-003-BE-12 | AC-SEC-TEN01-34-01 | TC-TEN01-003-S01 |
| A01 | Only the signed-in tenant's values are read or saved; a tenant id changed in the request is ignored | ProgrammeSettingsService.read | ST-TEN01-003-BE-08 | AC-SEC-TEN01-34-02 | TC-TEN01-003-S02 |
| A01 | A user whose role was changed to one that cannot edit settings is refused on the next save | ProgrammeSettingsService.save | ST-TEN01-003-BE-08 | AC-SEC-TEN01-34-09 | TC-TEN01-003-S04 |
| A02 | No settings response, audit entry or log holds customer personal data or a secret | SettingsChangeDiff.diff | ST-TEN01-001-BE-05 | AC-SEC-TEN01-X-02 | TC-TEN01-003-S05 |
| A03 | A value of the wrong type, length, format or range is refused with a field error and nothing is saved | ProgrammeSettingsPolicy.assertValid | ST-TEN01-003-BE-07 | AC-SEC-TEN01-34-03 | TC-TEN01-003-S03 |

### US-TEN01-004 Platform keeps the fourteen avatar messages and restores the standard wording (phase 1)

Type BE | actor Tenant Administrator | routes: API-SET-07 GET /api/admin/v1/settings/messages, API-SET-08 PUT /api/admin/v1/settings/messages

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-TEN01-004-S01 | AC-SEC-TEN01-34-01 (AC-US-TEN01-004-03): Given a caller who is not a Tenant Administrator (or the role allowed to edit settings) of this tenant, when they call API-SET-04 or API-SET-08, then it is refused with the standard error and a security-log entry. | `@owasp A01 AC-SEC-TEN01-34-01  (Only the Tenant Administrator (or the role allowed to edit settings) of this tenant may)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as hero-content (Content Owner) instead of hero-admin; the same call must be refused although the screen hides the button.<br>3. Call it as demo-admin, then as hero-admin with a body or query field naming another tenant or dealer: the field must be ignored.<br>4. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-TEN01-004-S02 | AC-SEC-TEN01-34-02 (AC-US-TEN01-004-04): Given a Tenant Administrator changes a tenant id in the request to API-SET-03, API-SET-04, API-SET-07 or API-SET-08, then only their own tenant's values are read or saved. | `@owasp A01 AC-SEC-TEN01-34-02  (Only the signed-in tenant's values are read or saved)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as hero-content (Content Owner) instead of hero-admin; the same call must be refused although the screen hides the button.<br>3. Call it as demo-admin, then as hero-admin with a body or query field naming another tenant or dealer: the field must be ignored.<br>4. Change one character of the signed value or payload; replay a valid one a second time. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); a changed or replayed value fails the signature check: 401 or 403 with the standard error; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-TEN01-004-S03 | AC-SEC-TEN01-34-04 (AC-US-TEN01-004-05): Given a message that holds markup or script, when it is shown or spoken, then it is shown as plain text and is never sent to the language model. | `@owasp A03 AC-SEC-TEN01-34-04  (A message with markup or script is shown or spoken as plain text and is never sent to the)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-TEN01-004-S01 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | own: hero-admin; wrong role: hero-content (Content Owner); other tenant: demo-admin | ST-TEN01-003-BE-12 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TEN01-004-S02 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | own: hero-admin; wrong role: hero-content (Content Owner); other tenant: demo-admin | ST-TEN01-003-BE-08 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-TEN01-004-S03 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D1 Platform masters | own: hero-admin | ST-TEN01-004-BE-05 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-TEN01-004 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | Only the Tenant Administrator (or the role allowed to edit settings) of this tenant may save settings or messages | ProgrammeSettingsController.save | ST-TEN01-003-BE-12 | AC-SEC-TEN01-34-01 | TC-TEN01-004-S01 |
| A01 | Only the signed-in tenant's values are read or saved; a tenant id changed in the request is ignored | ProgrammeSettingsService.read | ST-TEN01-003-BE-08 | AC-SEC-TEN01-34-02 | TC-TEN01-004-S02 |
| A03 | A message with markup or script is shown or spoken as plain text and is never sent to the language model | AvatarMessagePolicy.assertMessage | ST-TEN01-004-BE-05 | AC-SEC-TEN01-34-04 | TC-TEN01-004-S03 |

### US-TEN01-005 Platform administrator loads settings, branding and content from a template (phase 1)

Type BE | actor Platform Administrator | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-TEN01-005-S01 | AC-SEC-TEN01-X-01 (AC-US-TEN01-005-02): Given the template load, when a file or row has a wrong type, size or content, then it is refused or reported and no partial load is saved. | `@owasp A03 AC-SEC-TEN01-X-01  (A template row of the wrong type, size or content is refused or reported and no partial)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line.<br>4. Send a file with a wrong type (by content, not name), over the size limit, with an unsafe name, and a damaged file; then change one byte of a stored file. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; a bad file: 422 VALIDATION_FAILED or 415/413 as the contract says, nothing stored; a changed stored file is detected and refused; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-TEN01-005-S01 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases, D4 Programme content | own: platform-admin | ST-TEN01-005-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-TEN01-005 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A03 | A template row of the wrong type, size or content is refused or reported and no partial load is saved (the file checks and the single transaction are those of the content load) | SettingsTemplateRowPolicy.checkRows | ST-TEN01-005-BE-01 | AC-SEC-TEN01-X-01 | TC-TEN01-005-S01 |

### US-TEN01-007 Tenant administrator edits the branding with a live preview (phase 2)

Type FE | actor Tenant Administrator | routes: API-SET-01 GET /api/admin/v1/settings/branding, API-SET-02 PUT /api/admin/v1/settings/branding

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-TEN01-007-S01 | AC-SEC-TEN01-33-08 (AC-US-TEN01-007-06): Given the preview, when it shows the logo, then the logo is fetched through a short-lived file address of the own tenant only. | `@owasp A01 AC-SEC-TEN01-33-08  (The preview shows the logo only through a short-lived file address of the own tenant)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as demo-admin, then as hero-admin with a body or query field naming another tenant or dealer: the field must be ignored.<br>3. Give an internal address, a link-local address and a redirecting address wherever the server would fetch a user-supplied address; stub a slow and a failing outside system. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); an address not on the allow-list: 422 VALIDATION_FAILED, no outgoing call; a slow outside system: timeout inside the stated time, a clear error, no hang; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-TEN01-007-S01 | Playwright | D3 Staff accounts, D2 Tenants, D4 Programme content, D6 Customers and progress states | own: hero-admin; other tenant: demo-admin | ST-TEN01-007-FE-06 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-TEN01-007 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | The preview shows the logo only through a short-lived file address of the own tenant | BrandingPreview.render | ST-TEN01-007-FE-06 | AC-SEC-TEN01-33-08 | TC-TEN01-007-S01 |

### US-TEN01-008 Tenant administrator sets how the programme runs (phase 2)

Type FE | actor Tenant Administrator | routes: API-SET-03 GET /api/admin/v1/settings/programme, API-SET-04 PUT /api/admin/v1/settings/programme, API-SET-07 GET /api/admin/v1/settings/messages, API-SET-08 PUT /api/admin/v1/settings/messages

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-TEN01-008-S01 | AC-SEC-TEN01-34-10 (AC-US-TEN01-008-08): Given a message shown on the page, when it holds markup or script, then it is shown as plain text. | `@owasp A03 AC-SEC-TEN01-34-10  (A message shown on the page is shown as plain text even if it holds markup or script)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-TEN01-008-S01 | Playwright | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D2 Tenants | own: hero-admin | ST-TEN01-008-FE-06 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-TEN01-008 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A03 | A message shown on the page is shown as plain text even if it holds markup or script | MessagesSection.render | ST-TEN01-008-FE-06 | AC-SEC-TEN01-34-10 | TC-TEN01-008-S01 |

## 3. Controls with no case (N/A)

A control marked N/A in the baseline or in the LLD gets no case; the reason is kept so a reviewer can disagree.

| Code | Where marked | Control | Reason |
|---|---|---|---|
| A05 | LLD EPIC-TEN-01 | Settings and defaults: no security setting is added by this epic | the programme defaults are product values, not security settings; headers and error detail are the platform defaults (LLD-EPIC-PLT-01) |
| A06 | LLD EPIC-TEN-01 | Libraries and versions: no criterion in this epic | no epic criterion and no library is added by this epic; the platform dependency gates cover the rest |
| A07 | LLD EPIC-TEN-01 | Sign-in, session and passwords: not in this epic | sign-in and sessions belong to the staff sign-in epic; this epic reads the verified token only |
| A08 | LLD EPIC-TEN-01 | Integrity of files, updates and data in transit: no criterion in this epic | no epic criterion; the logo and template file checks are placed under A03, and the version rows are append only (A09) |
| A10 | LLD EPIC-TEN-01 | Calls to other addresses on a user's behalf: none | this epic makes no call to an address typed by a user; the logo is read through the platform file store |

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

Routes of the epic: 8 HTTP routes owned

| Route | Method and path | Public | In the path | In the query | In the body | Header | Hostile strings sent |
|---|---|---|---|---|---|---|---|
| API-SET-01 | GET /api/admin/v1/settings/branding | no | an extra segment | a made-up parameter | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| API-SET-02 | PUT /api/admin/v1/settings/branding | no | an extra segment | a made-up parameter | version, tenantName, programmeName, logoFileId, primaryColour, certificateTitle, certificateWording, welcomeText, languageFirst, customersMaySwitch | Idempotency-Key | H1 to H6 in each place |
| API-SET-03 | GET /api/admin/v1/settings/programme | no | an extra segment | a made-up parameter | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| API-SET-04 | PUT /api/admin/v1/settings/programme | no | an extra segment | a made-up parameter | version, passMark, quizLength, showRightAnswer, idleSeconds, noticeSeconds, languages, modules, unlockOrder, certificateEnabled, quizTypes, suggestedShown, voiceSeconds, limits | Idempotency-Key | H1 to H6 in each place |
| API-SET-07 | GET /api/admin/v1/settings/messages | no | an extra segment | a made-up parameter | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| API-SET-08 | PUT /api/admin/v1/settings/messages | no | an extra segment | a made-up parameter | version, messages, restore | Idempotency-Key | H1 to H6 in each place |
| API-SET-05 | GET /api/admin/v1/settings/assistant | no | an extra segment | a made-up parameter | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| API-SET-06 | PUT /api/admin/v1/settings/assistant | no | an extra segment | a made-up parameter | version, messages, restore | Idempotency-Key | H1 to H6 in each place |

Company and tenant scope manifest: every route with an identifier in the path, the scope rule, and the case that proves the limit.

| Route | Identifier in the path | Scope rule | Proving case or reason |
|---|---|---|---|
| (none) | - | no route of the epic has an identifier in the path | - |

## 5. Authentication status matrix

Not needed: the epic has no path that signs a user in, renews a session or sets a password. The authentication matrices are in the epics that have such paths (EPIC-STF-01, EPIC-CUS-01, EPIC-CUS-02).

## 6. Real-environment skips

A control that needs the real environment (headers behind the load balancer, certificates, container user, alarms, stored-data settings) runs there; outside it the test is skipped by name and the owner answers for it. Controls proved only by a build step run in the pipeline and are skipped by name outside it.

None: every case of the epic runs in the unit or integration run.

## 7. Sources and checks

Sources: the stories file of the epic (criteria, OWASP map, contracts), the trace file, the OWASP control table of the LLD, the secure-coding baseline, the test-data index, the contract files, the SUBTASKS documents. The functional document and the trace are not changed.

Checks run by the build: every S id of the trace appears once and no other id appears; every control row of the LLD for a story with a case is carried by a case; every OWASP code the LLD claims has a case or an N/A reason. Cases whose LLD row was matched by criterion only (not by story): 0; cases with no card in the LLD: 0.
