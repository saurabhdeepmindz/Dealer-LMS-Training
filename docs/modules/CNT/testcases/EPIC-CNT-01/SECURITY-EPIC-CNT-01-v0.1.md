# Security test cases - EPIC-CNT-01 Stages and lessons content (v0.1)

Colours: black text is stated; text marked (suggested) is a project suggestion for the team to confirm.

[TOC]

## 1. Purpose and how to read

This document gives, for every security case (letter S) of the epic, the criterion `AC-SEC`, the control the low-level design names, the internal OWASP tag, the abuse steps, the expected answer, the test layer, the data set and account, the sub-task card and where the case must run. The case ids are exactly the ids of the trace file of the epic; no id is added. It is generated from the stories file, the trace, the LLD control table, the test-data index, the baseline and the contracts; do not edit it by hand.

The OWASP codes (A01 to A10, 2021 list) are internal tags that trace each control to its test. This document is not an OWASP compliance claim, a certification or a penetration test (VAPT).

| Item | Value |
|---|---|
| Epic | EPIC-CNT-01 Stages and lessons content |
| Security cases (S) | 24 in 7 stories |
| Cases by OWASP tag | A01 6, A03 5, A04 6, A05 1, A08 2, A09 4 |
| Cases by layer | Jest unit 1, pytest API 23 |
| Cases that need the real environment or the pipeline | 0 (named skips with owners in section 6) |
| Controls with no case (N/A in the LLD or the baseline) | 4 (reasons in section 3) |
| Routes in the sweep | 14 |
| Authentication status matrix | not needed: the epic has no sign-in, session renewal or password path |

Layers. pytest API: a call to the route of the test application. Jest unit: a unit test of a back-end class (hash, mask, signature, allow-list). Playwright and Vitest component: a screen test in a real browser, or a component test, for a front-end story. Pipeline scan, Configuration check and Review record: controls of the baseline that are proved by a build step, a setting or a written record.

Tag. Every automated test carries `// @owasp <A-code> <AC-SEC id>  (<control>)` so the OWASP check can trace it; the tag is shown in the third column.

## 2. Security cases by story

### US-CNT01-001 Platform keeps the stages of a tenant (phase 1)

Type BE | actor Content Owner | routes: API-CNT-01 GET /api/admin/v1/content/stages, API-CNT-02 POST /api/admin/v1/content/stages, API-CNT-03 PATCH /api/admin/v1/content/stages/{stageId}, API-CNT-04 DELETE /api/admin/v1/content/stages/{stageId}

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CNT01-001-S01 | AC-SEC-CNT01-27-01 (AC-US-CNT01-001-05): Given a caller whose role is not Content Owner or Tenant Administrator (for example a Customer or a role of another area), when they call any stage or lesson operation (API-CNT-01 to API-CNT-11), then the call is refused with the standard error and a security-log entry is written, even if the button is hidden. | `@owasp A01 AC-SEC-CNT01-27-01  (Callers who are not Content Owner or Tenant Administrator are refused on every stage and)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as a D6 customer token instead of hero-content; the same call must be refused although the screen hides the button.<br>3. Call it as demo-content, then as hero-content with a body or query field naming another tenant or dealer: the field must be ignored.<br>4. Replace `{stageId}` in the path with an id of another tenant (D2 or D5) and with a made-up id.<br>5. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CNT01-001-S02 | AC-SEC-CNT01-27-02 (AC-US-CNT01-001-06): Given a Content Owner of tenant A, when they send the id of a stage or lesson of tenant B to any operation, then nothing of tenant B is returned or changed and the answer is the same as for an id that does not exist. | `@owasp A01 AC-SEC-CNT01-27-02  (A stage or lesson id of another tenant returns and changes nothing (tenant filter plus)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as a D6 customer token instead of hero-content; the same call must be refused although the screen hides the button.<br>3. Call it as demo-content, then as hero-content with a body or query field naming another tenant or dealer: the field must be ignored.<br>4. Replace `{stageId}` in the path with an id of another tenant (D2 or D5) and with a made-up id. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CNT01-001-S03 | AC-SEC-CNT01-27-05 (AC-US-CNT01-001-07): Given a stage name or a search word with quote marks or script, when it is sent, then it is stored and searched as plain text, and shown on CNT-27 as text that does not run. | `@owasp A03 AC-SEC-CNT01-27-05  (Stage name and search words are stored and searched as plain text and shown as text)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CNT01-001-S04 | AC-SEC-CNT01-27-07 (AC-US-CNT01-001-08): Given a stage added, renamed, moved or deleted, or a lesson created, changed, ordered, published, unpublished or deleted, when it happens, then an audit entry with who, what, when and the tenant is written and cannot be changed afterwards. | `@owasp A09 AC-SEC-CNT01-27-07  (Every stage and lesson change writes an audit entry (who, what, when, tenant))` | 1. Call it as demo-content, then as hero-content with a body or query field naming another tenant or dealer: the field must be ignored.<br>2. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | one audit or security-log record per event: who, what, when, tenant, reason; no secret or unmasked personal value; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: the event of the control (who, what, when, tenant). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CNT01-001-S01 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | own: hero-content; wrong role: a D6 customer token; other tenant: demo-content | ST-CNT01-001-BE-08 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT01-001-S02 | pytest API | D3 Staff accounts, D2 Tenants, D4 Programme content, D6 Customers and progress states | own: hero-content; wrong role: a D6 customer token; other tenant: demo-content | ST-CNT01-001-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT01-001-S03 | pytest API | D3 Staff accounts, D2 Tenants, D4 Programme content, D6 Customers and progress states | own: hero-content | ST-CNT01-001-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT01-001-S04 | pytest API | D3 Staff accounts, D2 Tenants, D4 Programme content, D6 Customers and progress states | own: hero-content; other tenant: demo-content | ST-CNT01-001-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CNT01-001 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | Callers who are not Content Owner or Tenant Administrator are refused on every stage and lesson operation; refusal logged | StageController.list | ST-CNT01-001-BE-08 | AC-SEC-CNT01-27-01 | TC-CNT01-001-S01 |
| A01 | A stage or lesson id of another tenant returns and changes nothing (tenant filter plus row-level security) | StageRepository.listForTenant | ST-CNT01-001-BE-02 | AC-SEC-CNT01-27-02 | TC-CNT01-001-S02 |
| A03 | Stage name and search words are stored and searched as plain text and shown as text | StageService.create | ST-CNT01-001-BE-03 | AC-SEC-CNT01-27-05 | TC-CNT01-001-S03 |
| A09 | Every stage and lesson change writes an audit entry (who, what, when, tenant) | StageService.create | ST-CNT01-001-BE-03 | AC-SEC-CNT01-27-07 | TC-CNT01-001-S04 |

### US-CNT01-002 Platform lists and opens the lessons of a tenant (phase 1)

Type BE | actor Content Owner | routes: API-CNT-05 GET /api/admin/v1/content/lessons, API-CNT-07 GET /api/admin/v1/content/lessons/{lessonId}

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CNT01-002-S01 | AC-SEC-CNT01-27-05 (AC-US-CNT01-002-03): Given a stage name or a search word with quote marks or script, when it is sent, then it is stored and searched as plain text, and shown on CNT-27 as text that does not run. | `@owasp A03 AC-SEC-CNT01-27-05  (Stage name and search words are stored and searched as plain text and shown as text)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CNT01-002-S02 | AC-SEC-CNT01-27-06 (AC-US-CNT01-002-04): Given a sort or filter name that is not on the list for API-CNT-05, when it is sent, then it is refused. | `@owasp A03 AC-SEC-CNT01-27-06  (A sort or filter name that is not on the list is refused)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CNT01-002-S03 | AC-SEC-CNT01-27-08 (AC-US-CNT01-002-05): Given a request over the page size or the rate limit, when it is sent, then it is limited with the standard error. | `@owasp A04 AC-SEC-CNT01-27-08  (A request over the page size or the rate limit is limited with the standard error)` | 1. Call it as demo-content, then as hero-content with a body or query field naming another tenant or dealer: the field must be ignored.<br>2. Replace `{lessonId}` in the path with an id of another tenant (D2 or D5) and with a made-up id.<br>3. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again.<br>4. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>5. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay). | past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CNT01-002-S01 | pytest API | D3 Staff accounts, D2 Tenants, D4 Programme content | own: hero-content | ST-CNT01-001-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT01-002-S02 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | own: hero-content | ST-CNT01-002-BE-07 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT01-002-S03 | pytest API | D3 Staff accounts, D7 Limits and sign-in states, D2 Tenants, D4 Programme content | own: hero-content; other tenant: demo-content | ST-CNT01-002-BE-07 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CNT01-002 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A03 | Stage name and search words are stored and searched as plain text and shown as text | StageService.create | ST-CNT01-001-BE-03 | AC-SEC-CNT01-27-05 | TC-CNT01-002-S01 |
| A03 | A sort or filter name that is not on the list is refused | LessonListPolicy.assertSort | ST-CNT01-002-BE-07 | AC-SEC-CNT01-27-06 | TC-CNT01-002-S02 |
| A04 | A request over the page size or the rate limit is limited with the standard error | LessonListPolicy.assertPage | ST-CNT01-002-BE-07 | AC-SEC-CNT01-27-08 | TC-CNT01-002-S03 |

### US-CNT01-003 Platform creates and saves a lesson and keeps every version (phase 1)

Type BE | actor Content Owner | routes: API-CNT-06 POST /api/admin/v1/content/lessons, API-CNT-08 PATCH /api/admin/v1/content/lessons/{lessonId}

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CNT01-003-S01 | AC-SEC-CNT01-28-01 (AC-US-CNT01-003-10): Given a caller without the content role, when they open or save a lesson (API-CNT-06 to API-CNT-08) or ask for a picture upload, then the call is refused with the standard error and a security-log entry. | `@owasp A01 AC-SEC-CNT01-28-01  (A caller without the content role cannot open, save a lesson or ask for a picture upload)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as a D6 customer token instead of hero-content; the same call must be refused although the screen hides the button.<br>3. Call it as demo-content, then as hero-content with a body or query field naming another tenant or dealer: the field must be ignored.<br>4. Replace `{lessonId}` in the path with an id of another tenant (D2 or D5) and with a made-up id.<br>5. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CNT01-003-S02 | AC-SEC-CNT01-28-02 (AC-US-CNT01-003-11): Given the id of a lesson or a stored picture of another tenant, when it is sent to the lesson or file operations, then nothing is returned or changed. | `@owasp A01 AC-SEC-CNT01-28-02  (A lesson or stored picture of another tenant is never returned or changed)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as demo-content, then as hero-content with a body or query field naming another tenant or dealer: the field must be ignored.<br>3. Replace `{lessonId}` in the path with an id of another tenant (D2 or D5) and with a made-up id. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CNT01-003-S03 | AC-SEC-CNT01-28-03 (AC-US-CNT01-003-12): Given a title or text with script or markup, when it is saved and later shown in the editor, the list or the customer app, then it is shown as text and does not run. | `@owasp A03 AC-SEC-CNT01-28-03  (Title and text with script or markup are shown as text and do not run)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CNT01-003-S04 | AC-SEC-CNT01-28-04 (AC-US-CNT01-003-13): Given a field that is too long, of the wrong type or outside the allowed range, when it is sent, then the server refuses it and the message names the field. | `@owasp A03 AC-SEC-CNT01-28-04  (A field that is too long, of the wrong type or out of range is refused naming the field)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CNT01-003-S05 | AC-SEC-CNT01-28-07 (AC-US-CNT01-003-14): Given a save that writes the lesson, a version and an audit entry, when one write fails, then none of them stays. | `@owasp A04 AC-SEC-CNT01-28-07  (A save that writes lesson, version and audit entry is all-or-nothing)` | 1. Call it as demo-content, then as hero-content with a body or query field naming another tenant or dealer: the field must be ignored.<br>2. Replace `{lessonId}` in the path with an id of another tenant (D2 or D5) and with a made-up id.<br>3. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay).<br>4. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | the second call has no second effect and returns the first result (or 409 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CNT01-003-S06 | AC-SEC-CNT01-28-08 (AC-US-CNT01-003-15): Given a lesson saved, published, unpublished or deleted, when it happens, then an audit entry with who, what, when, the tenant and the lesson id is written. | `@owasp A09 AC-SEC-CNT01-28-08  (Save, publish, unpublish and delete of a lesson write an audit entry with the lesson id)` | 1. Call it as demo-content, then as hero-content with a body or query field naming another tenant or dealer: the field must be ignored.<br>2. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | one audit or security-log record per event: who, what, when, tenant, reason; no secret or unmasked personal value; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: the event of the control (who, what, when, tenant). |
| TC-CNT01-003-S07 | AC-SEC-CNT01-28-09 (AC-US-CNT01-003-16): Given the editor after a failure, when the server answers, then the body is the standard failure body without stack, path or library names. | `@owasp A05 AC-SEC-CNT01-28-09  (After a failure the editor gets the standard body without stack, path or library names)` | 1. Read the response headers and the error body of a good call and of a forced error (a thrown error, an unknown route, a wrong method); send an origin that is not on the allow-list. | the project's header set is present, an unknown origin gets no allow header, an error body is the standard body with no stack or setting; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CNT01-003-S01 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D9 Assistant questions and guardrail phrases | own: hero-content; wrong role: a D6 customer token; other tenant: demo-content | ST-CNT01-003-BE-10 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT01-003-S02 | pytest API | D3 Staff accounts, D2 Tenants, D4 Programme content | own: hero-content; other tenant: demo-content | ST-CNT01-002-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT01-003-S03 | pytest API | D3 Staff accounts, D4 Programme content, D6 Customers and progress states, D2 Tenants | own: hero-content | ST-CNT01-002-BE-10 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT01-003-S04 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D4 Programme content, D2 Tenants | own: hero-content | ST-CNT01-003-BE-10 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT01-003-S05 | pytest API | D3 Staff accounts, D4 Programme content, D2 Tenants | own: hero-content; other tenant: demo-content | ST-CNT01-003-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT01-003-S06 | pytest API | D3 Staff accounts, D2 Tenants, D4 Programme content | own: hero-content; other tenant: demo-content | ST-CNT01-003-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT01-003-S07 | pytest API | D3 Staff accounts, D4 Programme content, D2 Tenants | own: hero-content | ST-CNT01-003-BE-10 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CNT01-003 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | A caller without the content role cannot open, save a lesson or ask for a picture upload | LessonWriteController.create | ST-CNT01-003-BE-10 | AC-SEC-CNT01-28-01 | TC-CNT01-003-S01 |
| A01 | A lesson or stored picture of another tenant is never returned or changed | LessonRepository.findForTenant | ST-CNT01-002-BE-04 | AC-SEC-CNT01-28-02 | TC-CNT01-003-S02 |
| A03 | Title and text with script or markup are shown as text and do not run | LessonTransformer.toDetail | ST-CNT01-002-BE-10 | AC-SEC-CNT01-28-03 | TC-CNT01-003-S03 |
| A03 | A field that is too long, of the wrong type or out of range is refused naming the field | LessonWriteController.create | ST-CNT01-003-BE-10 | AC-SEC-CNT01-28-04 | TC-CNT01-003-S04 |
| A04 | A save that writes lesson, version and audit entry is all-or-nothing | LessonService.save | ST-CNT01-003-BE-01 | AC-SEC-CNT01-28-07 | TC-CNT01-003-S05 |
| A05 | After a failure the editor gets the standard body without stack, path or library names | LessonWriteController.save | ST-CNT01-003-BE-10 | AC-SEC-CNT01-28-09 | TC-CNT01-003-S07 |
| A09 | Save, publish, unpublish and delete of a lesson write an audit entry with the lesson id | LessonService.save | ST-CNT01-003-BE-01 | AC-SEC-CNT01-28-08 | TC-CNT01-003-S06 |

### US-CNT01-004 Platform publishes, unpublishes and deletes a lesson (phase 1)

Type BE | actor Content Owner | routes: API-CNT-09 DELETE /api/admin/v1/content/lessons/{lessonId}, API-CNT-10 POST /api/admin/v1/content/lessons/{lessonId}/publish, API-CNT-11 POST /api/admin/v1/content/lessons/{lessonId}/unpublish

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CNT01-004-S01 | AC-SEC-CNT01-27-03 (AC-US-CNT01-004-06): Given a lesson in a status, when a change that is not an allowed step is asked (for example publish of a deleted lesson, or publish of a lesson with no Hindi text), then it is refused and the status stays. | `@owasp A04 AC-SEC-CNT01-27-03  (Lesson status changes only by an allowed step (no publish of a deleted lesson, none)` | 1. Call it as demo-content, then as hero-content with a body or query field naming another tenant or dealer: the field must be ignored.<br>2. Replace `{lessonId}` in the path with an id of another tenant (D2 or D5) and with a made-up id.<br>3. Request every status change that is not an allowed step from each status (every pair of the transition table). | the second call has no second effect and returns the first result (or 409 where the story says so); a change that is not an allowed step: 409 CONFLICT, nothing changed; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CNT01-004-S02 | AC-SEC-CNT01-27-04 (AC-US-CNT01-004-07): Given a double click or a retry of publish, delete or add stage with the same idempotency key, when the second request arrives, then it has no second effect. | `@owasp A04 AC-SEC-CNT01-27-04  (A repeated publish, delete or add stage has no second effect)` | 1. Call it as demo-content, then as hero-content with a body or query field naming another tenant or dealer: the field must be ignored.<br>2. Replace `{lessonId}` in the path with an id of another tenant (D2 or D5) and with a made-up id.<br>3. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again.<br>4. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay). | past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; the second call has no second effect and returns the first result (or 409 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CNT01-004-S03 | AC-SEC-CNT01-27-07 (AC-US-CNT01-004-08): Given a stage added, renamed, moved or deleted, or a lesson created, changed, ordered, published, unpublished or deleted, when it happens, then an audit entry with who, what, when and the tenant is written and cannot be changed afterwards. | `@owasp A09 AC-SEC-CNT01-27-07  (Every stage and lesson change writes an audit entry (who, what, when, tenant))` | 1. Call it as demo-content, then as hero-content with a body or query field naming another tenant or dealer: the field must be ignored.<br>2. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | one audit or security-log record per event: who, what, when, tenant, reason; no secret or unmasked personal value; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: the event of the control (who, what, when, tenant). |
| TC-CNT01-004-S04 | AC-SEC-CNT01-28-06 (AC-US-CNT01-004-09): Given a status change to Published or Unpublished, when it is asked by a role that may not do it or as a step that is not allowed, then it is refused and the status stays. | `@owasp A04 AC-SEC-CNT01-28-06  (Publish and unpublish are refused for a role that may not do it or for a step that is not)` | 1. Call it as a D6 customer token instead of hero-content; the same call must be refused although the screen hides the button.<br>2. Call it as demo-content, then as hero-content with a body or query field naming another tenant or dealer: the field must be ignored.<br>3. Replace `{lessonId}` in the path with an id of another tenant (D2 or D5) and with a made-up id.<br>4. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result (or 409 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CNT01-004-S05 | AC-SEC-CNT01-28-08 (AC-US-CNT01-004-10): Given a lesson saved, published, unpublished or deleted, when it happens, then an audit entry with who, what, when, the tenant and the lesson id is written. | `@owasp A09 AC-SEC-CNT01-28-08  (Save, publish, unpublish and delete of a lesson write an audit entry with the lesson id)` | 1. Call it as demo-content, then as hero-content with a body or query field naming another tenant or dealer: the field must be ignored.<br>2. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | one audit or security-log record per event: who, what, when, tenant, reason; no secret or unmasked personal value; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: the event of the control (who, what, when, tenant). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CNT01-004-S01 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D4 Programme content, D6 Customers and progress states | own: hero-content; other tenant: demo-content | ST-CNT01-004-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT01-004-S02 | pytest API | D3 Staff accounts, D4 Programme content, D6 Customers and progress states, D2 Tenants | own: hero-content; other tenant: demo-content | ST-CNT01-004-BE-06 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT01-004-S03 | pytest API | D3 Staff accounts, D2 Tenants, D4 Programme content, D6 Customers and progress states | own: hero-content; other tenant: demo-content | ST-CNT01-001-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT01-004-S04 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D4 Programme content, D6 Customers and progress states | own: hero-content; wrong role: a D6 customer token; other tenant: demo-content | ST-CNT01-004-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT01-004-S05 | pytest API | D3 Staff accounts, D2 Tenants, D4 Programme content, D6 Customers and progress states | own: hero-content; other tenant: demo-content | ST-CNT01-003-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CNT01-004 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A04 | Lesson status changes only by an allowed step (no publish of a deleted lesson, none without Hindi text) | LessonTransitions.table | ST-CNT01-004-BE-02 | AC-SEC-CNT01-27-03 | TC-CNT01-004-S01 |
| A04 | A repeated publish, delete or add stage has no second effect | LessonStatusController.publish | ST-CNT01-004-BE-06 | AC-SEC-CNT01-27-04 | TC-CNT01-004-S02 |
| A04 | Publish and unpublish are refused for a role that may not do it or for a step that is not allowed | PublishPolicy.assertMayPublish | ST-CNT01-004-BE-03 | AC-SEC-CNT01-28-06 | TC-CNT01-004-S04 |
| A09 | Every stage and lesson change writes an audit entry (who, what, when, tenant) | StageService.create | ST-CNT01-001-BE-03 | AC-SEC-CNT01-27-07 | TC-CNT01-004-S03 |
| A09 | Save, publish, unpublish and delete of a lesson write an audit entry with the lesson id | LessonService.save | ST-CNT01-003-BE-01 | AC-SEC-CNT01-28-08 | TC-CNT01-004-S05 |

### US-CNT01-005 Platform stores pictures and files and delivers them from the network (phase 1)

Type BE | actor Content Owner | routes: API-FIL-01 POST /api/admin/v1/files/uploads, API-FIL-02 POST /api/admin/v1/files/uploads/{uploadId}/complete, API-FIL-03 GET /api/admin/v1/files/{fileId}/address

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CNT01-005-S01 | AC-SEC-CNT01-28-02 (AC-US-CNT01-005-03): Given the id of a lesson or a stored picture of another tenant, when it is sent to the lesson or file operations, then nothing is returned or changed. | `@owasp A01 AC-SEC-CNT01-28-02  (A lesson or stored picture of another tenant is never returned or changed)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as demo-content, then as hero-content with a body or query field naming another tenant or dealer: the field must be ignored.<br>3. Replace `{uploadId}`, `{fileId}` in the path with an id of another tenant (D2 or D5) and with a made-up id. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CNT01-005-S02 | AC-SEC-CNT01-28-05 (AC-US-CNT01-005-04): Given a picture with the wrong type by its content (not by its name), too large, with an unsafe name or damaged, when it is uploaded, then it is refused; an accepted picture is stored with a checksum and a changed file is refused when read. | `@owasp A08 AC-SEC-CNT01-28-05  (A picture with the wrong type by content, too large, unsafe name or damaged is refused)` | 1. Send a file with a wrong type (by content, not name), over the size limit, with an unsafe name, and a damaged file; then change one byte of a stored file.<br>2. Change one character of the signed value or payload; replay a valid one a second time. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; a bad file: 422 VALIDATION_FAILED or 415/413 as the contract says, nothing stored; a changed stored file is detected and refused; a changed or replayed value fails the signature check: 401 or 403 with the standard error; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CNT01-005-S03 | AC-SEC-CNT01-X-03 (AC-US-CNT01-005-05): Given a bulk file upload, when files are sent in one batch, then each file is checked on its own by its content and a harmful or damaged file is refused without stopping the others. | `@owasp A08 AC-SEC-CNT01-X-03  (In a batch of files each is checked on its own by content)` | 1. Send a file with a wrong type (by content, not name), over the size limit, with an unsafe name, and a damaged file; then change one byte of a stored file.<br>2. Change one character of the signed value or payload; replay a valid one a second time. | a bad file: 422 VALIDATION_FAILED or 415/413 as the contract says, nothing stored; a changed stored file is detected and refused; a changed or replayed value fails the signature check: 401 or 403 with the standard error; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CNT01-005-S01 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D2 Tenants | own: hero-content; other tenant: demo-content | ST-CNT01-002-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT01-005-S02 | Jest unit | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D9 Assistant questions and guardrail phrases | own: hero-content | ST-CNT01-005-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT01-005-S03 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D9 Assistant questions and guardrail phrases | own: hero-content | ST-CNT01-005-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CNT01-005 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | A lesson or stored picture of another tenant is never returned or changed | LessonRepository.findForTenant | ST-CNT01-002-BE-04 | AC-SEC-CNT01-28-02 | TC-CNT01-005-S01 |
| A08 | A picture with the wrong type by content, too large, unsafe name or damaged is refused | ContentFileService.completeUpload | ST-CNT01-005-BE-01 | AC-SEC-CNT01-28-05 | TC-CNT01-005-S02 |
| A08 | In a batch of files each is checked on its own by content; a harmful or damaged one is refused without stopping the others | ContentFileService.completeUpload | ST-CNT01-005-BE-01 | AC-SEC-CNT01-X-03 | TC-CNT01-005-S03 |

### US-CNT01-006 Platform loads the starting content of a tenant from the template (phase 1)

Type BE | actor Platform Administrator | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CNT01-006-S01 | AC-SEC-CNT01-X-02 (AC-US-CNT01-006-03): Given the starting-content load, when a row or file is wrong, then the whole load is undone and nothing half-loaded stays. | `@owasp A04 AC-SEC-CNT01-X-02  (A starting-content load with one wrong row or file is undone whole)` | 1. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result (or 409 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CNT01-006-S01 | pytest API | D3 Staff accounts, D2 Tenants, D4 Programme content | own: platform-admin | ST-CNT01-006-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CNT01-006 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A04 | A starting-content load with one wrong row or file is undone whole | ContentImportLoader.load | ST-CNT01-006-BE-01 | AC-SEC-CNT01-X-02 | TC-CNT01-006-S01 |

### US-CNT01-007 Platform applies the shared rules of the content library (phase 1)

Type BE | actor Content Owner | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CNT01-007-S01 | AC-SEC-CNT01-X-01 (AC-US-CNT01-007-11): Given a tenant that is suspended or offboarded, when its staff call a content operation, then the call is refused with the standard error. | `@owasp A01 AC-SEC-CNT01-X-01  (A suspended or offboarded tenant's staff are refused on every content operation)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as demo-content, then as hero-content with a body or query field naming another tenant or dealer: the field must be ignored. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CNT01-007-S01 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | own: hero-content; other tenant: demo-content | ST-CNT01-007-BE-06 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CNT01-007 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | A suspended or offboarded tenant's staff are refused on every content operation; proved by the cross-check | ContentCrossCheck.forEachOwnerOperation | ST-CNT01-007-BE-06 | AC-SEC-CNT01-X-01 | TC-CNT01-007-S01 |

## 3. Controls with no case (N/A)

A control marked N/A in the baseline or in the LLD gets no case; the reason is kept so a reviewer can disagree.

| Code | Where marked | Control | Reason |
|---|---|---|---|
| A02 | LLD EPIC-CNT-01 | Protection of sensitive data and secrets | stages, lessons and pictures hold no personal data, password or key; encryption in transit and at rest and the key service are platform settings (LLD-EPIC-PLT-01 slice 14) that this epic does not change |
| A06 | LLD EPIC-CNT-01 | Libraries and their versions | this epic adds no library of its own; the dependency audit and the lock rules are build gates of LLD-EPIC-PLT-01 (slice 15) |
| A07 | LLD EPIC-CNT-01 | Sign-in, session, passwords | this epic has no sign-in, session or password code; it only receives the signed-in staff session (EPIC-STF-01; LLD-EPIC-PLT-01 slice 10) |
| A10 | LLD EPIC-CNT-01 | Calls to other addresses made on a user's behalf | no operation fetches an address given by a user; storage and the delivery network are reached through `FileStoragePort` and `ObjectAddressPort` with addresses from settings only |

OWASP codes claimed with a case: A01, A03, A04, A05, A08, A09. Codes marked N/A: A02, A06, A07, A10.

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

Routes of the epic: 14 HTTP routes owned

| Route | Method and path | Public | In the path | In the query | In the body | Header | Hostile strings sent |
|---|---|---|---|---|---|---|---|
| API-CNT-01 | GET /api/admin/v1/content/stages | no | an extra segment | a made-up parameter | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| API-CNT-02 | POST /api/admin/v1/content/stages | no | an extra segment | a made-up parameter | name | Idempotency-Key | H1 to H6 in each place |
| API-CNT-03 | PATCH /api/admin/v1/content/stages/{stageId} | no | stageId | a made-up parameter | name, move | Idempotency-Key | H1 to H6 in each place |
| API-CNT-04 | DELETE /api/admin/v1/content/stages/{stageId} | no | stageId | a made-up parameter | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| API-CNT-05 | GET /api/admin/v1/content/lessons | no | an extra segment | limit, cursor, search, stage, status, sort | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| API-CNT-06 | POST /api/admin/v1/content/lessons | no | an extra segment | a made-up parameter | stageId, title, text, pictureFileId | Idempotency-Key | H1 to H6 in each place |
| API-CNT-07 | GET /api/admin/v1/content/lessons/{lessonId} | no | lessonId | a made-up parameter | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| API-CNT-08 | PATCH /api/admin/v1/content/lessons/{lessonId} | no | lessonId | a made-up parameter | baseVersion, title / text / stageId / pictureFileId, status, position | Idempotency-Key | H1 to H6 in each place |
| API-CNT-09 | DELETE /api/admin/v1/content/lessons/{lessonId} | no | lessonId | a made-up parameter | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| API-CNT-10 | POST /api/admin/v1/content/lessons/{lessonId}/publish | no | lessonId | a made-up parameter | baseVersion | Idempotency-Key | H1 to H6 in each place |
| API-CNT-11 | POST /api/admin/v1/content/lessons/{lessonId}/unpublish | no | lessonId | a made-up parameter | a made-up field | Idempotency-Key | H1 to H6 in each place |
| API-FIL-01 | POST /api/admin/v1/files/uploads | no | an extra segment | a made-up parameter | purpose, fileName, contentType, sizeBytes | Idempotency-Key | H1 to H6 in each place |
| API-FIL-02 | POST /api/admin/v1/files/uploads/{uploadId}/complete | no | uploadId | a made-up parameter | checksum | Idempotency-Key | H1 to H6 in each place |
| API-FIL-03 | GET /api/admin/v1/files/{fileId}/address | no | fileId | a made-up parameter | none sent; a body is ignored or refused | - | H1 to H6 in each place |

Company and tenant scope manifest: every route with an identifier in the path, the scope rule, and the case that proves the limit.

| Route | Identifier in the path | Scope rule | Proving case or reason |
|---|---|---|---|
| API-CNT-03 PATCH /api/admin/v1/content/stages/{stageId} | stageId | Tenant filter from the token (row-level security); an id of another tenant answers as not found | TC-CNT01-001-S01 |
| API-CNT-04 DELETE /api/admin/v1/content/stages/{stageId} | stageId | Tenant filter from the token (row-level security); an id of another tenant answers as not found | TC-CNT01-001-S01 |
| API-CNT-07 GET /api/admin/v1/content/lessons/{lessonId} | lessonId | Tenant filter from the token (row-level security); an id of another tenant answers as not found | no case names this route: reason to be given by the owner (listed in the weak spots of the project coverage page) |
| API-CNT-08 PATCH /api/admin/v1/content/lessons/{lessonId} | lessonId | Tenant filter from the token (row-level security); an id of another tenant answers as not found | TC-CNT01-003-S02 |
| API-CNT-09 DELETE /api/admin/v1/content/lessons/{lessonId} | lessonId | Tenant filter from the token (row-level security); an id of another tenant answers as not found | no case names this route: reason to be given by the owner (listed in the weak spots of the project coverage page) |
| API-CNT-10 POST /api/admin/v1/content/lessons/{lessonId}/publish | lessonId | Tenant filter from the token (row-level security); an id of another tenant answers as not found | no case names this route: reason to be given by the owner (listed in the weak spots of the project coverage page) |
| API-CNT-11 POST /api/admin/v1/content/lessons/{lessonId}/unpublish | lessonId | Tenant filter from the token (row-level security); an id of another tenant answers as not found | no case names this route: reason to be given by the owner (listed in the weak spots of the project coverage page) |
| API-FIL-02 POST /api/admin/v1/files/uploads/{uploadId}/complete | uploadId | Tenant filter from the token (row-level security); an id of another tenant answers as not found | TC-CNT01-005-S01 |
| API-FIL-03 GET /api/admin/v1/files/{fileId}/address | fileId | Tenant filter from the token (row-level security); an id of another tenant answers as not found | TC-CNT01-005-S01 |

## 5. Authentication status matrix

Not needed: the epic has no path that signs a user in, renews a session or sets a password. The authentication matrices are in the epics that have such paths (EPIC-STF-01, EPIC-CUS-01, EPIC-CUS-02).

## 6. Real-environment skips

A control that needs the real environment (headers behind the load balancer, certificates, container user, alarms, stored-data settings) runs there; outside it the test is skipped by name and the owner answers for it. Controls proved only by a build step run in the pipeline and are skipped by name outside it.

None: every case of the epic runs in the unit or integration run.

## 7. Sources and checks

Sources: the stories file of the epic (criteria, OWASP map, contracts), the trace file, the OWASP control table of the LLD, the secure-coding baseline, the test-data index, the contract files, the SUBTASKS documents. The functional document and the trace are not changed.

Checks run by the build: every S id of the trace appears once and no other id appears; every control row of the LLD for a story with a case is carried by a case; every OWASP code the LLD claims has a case or an N/A reason. Cases whose LLD row was matched by criterion only (not by story): 0; cases with no card in the LLD: 0.
