# Security test cases - EPIC-CNT-03 Assistant knowledge: approved answers, vehicle information and review of unanswered questions (v0.1)

Colours: black text is stated; text marked (suggested) is a project suggestion for the team to confirm.

[TOC]

## 1. Purpose and how to read

This document gives, for every security case (letter S) of the epic, the criterion `AC-SEC`, the control the low-level design names, the internal OWASP tag, the abuse steps, the expected answer, the test layer, the data set and account, the sub-task card and where the case must run. The case ids are exactly the ids of the trace file of the epic; no id is added. It is generated from the stories file, the trace, the LLD control table, the test-data index, the baseline and the contracts; do not edit it by hand.

The OWASP codes (A01 to A10, 2021 list) are internal tags that trace each control to its test. This document is not an OWASP compliance claim, a certification or a penetration test (VAPT).

| Item | Value |
|---|---|
| Epic | EPIC-CNT-03 Assistant knowledge: approved answers, vehicle information and review of unanswered questions |
| Security cases (S) | 24 in 8 stories |
| Cases by OWASP tag | A01 7, A02 1, A03 7, A04 4, A08 1, A09 4 |
| Cases by layer | Jest unit 1, pytest API 23 |
| Cases that need the real environment or the pipeline | 0 (named skips with owners in section 6) |
| Controls with no case (N/A in the LLD or the baseline) | 4 (reasons in section 3) |
| Routes in the sweep | 7 |
| Authentication status matrix | not needed: the epic has no sign-in, session renewal or password path |

Layers. pytest API: a call to the route of the test application. Jest unit: a unit test of a back-end class (hash, mask, signature, allow-list). Playwright and Vitest component: a screen test in a real browser, or a component test, for a front-end story. Pipeline scan, Configuration check and Review record: controls of the baseline that are proved by a build step, a setting or a written record.

Tag. Every automated test carries `// @owasp <A-code> <AC-SEC id>  (<control>)` so the OWASP check can trace it; the tag is shown in the third column.

## 2. Security cases by story

### US-CNT03-001 Platform lists the approved answers of a tenant (phase 1)

Type BE | actor Content Owner | routes: API-CNT-18 GET /api/admin/v1/content/answers

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CNT03-001-S01 | AC-SEC-CNT03-31-01 (AC-US-CNT03-001-05): Given a Content Owner or Tenant Administrator of tenant A, when they call any approved-answer or assistant-settings operation with an ID of tenant B, then the record is not returned or changed. | `@owasp A01 AC-SEC-CNT03-31-01  (A record of tenant B is never returned or changed for a caller of tenant A (answers)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as a D6 customer token instead of hero-content; the same call must be refused although the screen hides the button.<br>3. Call it as demo-content, then as hero-content with a body or query field naming another tenant or dealer: the field must be ignored. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CNT03-001-S01 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | own: hero-content; wrong role: a D6 customer token; other tenant: demo-content | ST-CNT03-001-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CNT03-001 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | A record of tenant B is never returned or changed for a caller of tenant A (answers, settings) | ApprovedAnswerRepository.findForTenant | ST-CNT03-001-BE-03 | AC-SEC-CNT03-31-01 | TC-CNT03-001-S01 |

### US-CNT03-002 Platform adds, edits and publishes an approved answer (phase 1)

Type BE | actor Content Owner | routes: API-CNT-19 POST /api/admin/v1/content/answers, API-CNT-20 PATCH /api/admin/v1/content/answers/{answerId}

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CNT03-002-S01 | AC-SEC-CNT03-31-01 (AC-US-CNT03-002-07): Given a Content Owner or Tenant Administrator of tenant A, when they call any approved-answer or assistant-settings operation with an ID of tenant B, then the record is not returned or changed. | `@owasp A01 AC-SEC-CNT03-31-01  (A record of tenant B is never returned or changed for a caller of tenant A (answers)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as a D6 customer token instead of hero-content; the same call must be refused although the screen hides the button.<br>3. Call it as demo-content, then as hero-content with a body or query field naming another tenant or dealer: the field must be ignored.<br>4. Replace `{answerId}` in the path with an id of another tenant (D2 or D5) and with a made-up id. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CNT03-002-S02 | AC-SEC-CNT03-31-02 (AC-US-CNT03-002-08): Given a role that is not Tenant Administrator or Content Owner (or a Dealer Administrator), when it calls API-SET-06 (US-TEN01-006) or API-CNT-19, then the call is refused and logged, even if the button is hidden. | `@owasp A01 AC-SEC-CNT03-31-02  (A role that is not Tenant Administrator or Content Owner (or a Dealer Administrator) is)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as a D6 customer token instead of hero-content; the same call must be refused although the screen hides the button.<br>3. Call it as demo-content, then as hero-content with a body or query field naming another tenant or dealer: the field must be ignored.<br>4. Replace `{answerId}` in the path with an id of another tenant (D2 or D5) and with a made-up id. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CNT03-002-S03 | AC-SEC-CNT03-31-03 (AC-US-CNT03-002-09): Given a question or answer text with markup or script, when it is saved and shown in the table or the customer chat, then it is shown as plain text. | `@owasp A03 AC-SEC-CNT03-31-03  (Question and answer text with markup or script is shown as text in the table and the)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CNT03-002-S04 | AC-SEC-CNT03-31-04 (AC-US-CNT03-002-10): Given a wrong type, length or range in any field (name over 20 characters, limit not a number), when it is sent, then the API refuses it with the standard error. | `@owasp A03 AC-SEC-CNT03-31-04  (A wrong type, length or range in any field is refused with the standard error (answers)` | 1. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again.<br>2. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>3. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>4. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CNT03-002-S05 | AC-SEC-CNT03-31-06 (AC-US-CNT03-002-11): Given an answer in a state, when a change that is not an allowed step is asked (for example Retired to Published without review), then it is refused and the state is unchanged. | `@owasp A04 AC-SEC-CNT03-31-06  (A status change that is not an allowed step (retired to approved without review) is)` | 1. Call it as demo-content, then as hero-content with a body or query field naming another tenant or dealer: the field must be ignored.<br>2. Replace `{answerId}` in the path with an id of another tenant (D2 or D5) and with a made-up id.<br>3. Request every status change that is not an allowed step from each status (every pair of the transition table). | the second call has no second effect and returns the first result (or 409 where the story says so); a change that is not an allowed step: 409 CONFLICT, nothing changed; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CNT03-002-S06 | AC-SEC-CNT03-31-07 (AC-US-CNT03-002-12): Given a save sent twice by a double click, when the second arrives, then it has no second effect. | `@owasp A04 AC-SEC-CNT03-31-07  (A save sent twice by a double click has no second effect)` | 1. Call it as demo-content, then as hero-content with a body or query field naming another tenant or dealer: the field must be ignored.<br>2. Replace `{answerId}` in the path with an id of another tenant (D2 or D5) and with a made-up id.<br>3. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result (or 409 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CNT03-002-S07 | AC-SEC-CNT03-31-08 (AC-US-CNT03-002-13): Given any change to an answer, a label, the switch, the limit or a waiting message, when it is saved, then the audit log records who, what, when and the old and new value; no secret is in the entry. | `@owasp A09 AC-SEC-CNT03-31-08  (Every change to an answer, label, switch, limit or waiting message is audited with who)` | 1. Call it as demo-content, then as hero-content with a body or query field naming another tenant or dealer: the field must be ignored.<br>2. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again.<br>3. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value.<br>4. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; the plain value is found in no response, error body, log line or stored field; a masked or hashed form only; one audit or security-log record per event: who, what, when, tenant, reason; no secret or unmasked personal value; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: the event of the control (who, what, when, tenant). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CNT03-002-S01 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | own: hero-content; wrong role: a D6 customer token; other tenant: demo-content | ST-CNT03-001-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT03-002-S02 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | own: hero-content; wrong role: a D6 customer token; other tenant: demo-content | ST-CNT03-002-BE-06 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT03-002-S03 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D4 Programme content, D6 Customers and progress states | own: hero-content | ST-CNT03-001-BE-11 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT03-002-S04 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D4 Programme content | own: hero-content | ST-CNT03-002-BE-06 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT03-002-S05 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D4 Programme content, D2 Tenants | own: hero-content; other tenant: demo-content | ST-CNT03-002-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT03-002-S06 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D4 Programme content, D2 Tenants | own: hero-content; other tenant: demo-content | ST-CNT03-002-BE-06 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT03-002-S07 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D4 Programme content | own: hero-content; other tenant: demo-content | ST-CNT03-002-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CNT03-002 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | A record of tenant B is never returned or changed for a caller of tenant A (answers, settings) | ApprovedAnswerRepository.findForTenant | ST-CNT03-001-BE-03 | AC-SEC-CNT03-31-01 | TC-CNT03-002-S01 |
| A01 | A role that is not Tenant Administrator or Content Owner (or a Dealer Administrator) is refused on API-CNT-19 and the settings save | ApprovedAnswerWriteController.create | ST-CNT03-002-BE-06 | AC-SEC-CNT03-31-02 | TC-CNT03-002-S02 |
| A03 | Question and answer text with markup or script is shown as text in the table and the customer chat | ApprovedAnswerTransformer.toListItem | ST-CNT03-001-BE-11 | AC-SEC-CNT03-31-03 | TC-CNT03-002-S03 |
| A03 | A wrong type, length or range in any field is refused with the standard error (answers here; name and limit in the settings save of LLD-EPIC-TEN-01) | ApprovedAnswerWriteController.create | ST-CNT03-002-BE-06 | AC-SEC-CNT03-31-04 | TC-CNT03-002-S04 |
| A04 | A status change that is not an allowed step (retired to approved without review) is refused and the state is unchanged | ApprovedAnswerTransitions.table | ST-CNT03-002-BE-04 | AC-SEC-CNT03-31-06 | TC-CNT03-002-S05 |
| A04 | A save sent twice by a double click has no second effect | ApprovedAnswerWriteController.create | ST-CNT03-002-BE-06 | AC-SEC-CNT03-31-07 | TC-CNT03-002-S06 |
| A09 | Every change to an answer, label, switch, limit or waiting message is audited with who, what, when and the old and new value | ApprovedAnswerService.save | ST-CNT03-002-BE-01 | AC-SEC-CNT03-31-08 | TC-CNT03-002-S07 |

### US-CNT03-003 Platform retires an approved answer and keeps its history (phase 1)

Type BE | actor Content Owner | routes: API-CNT-21 DELETE /api/admin/v1/content/answers/{answerId}

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CNT03-003-S01 | AC-SEC-CNT03-31-01 (AC-US-CNT03-003-02): Given a Content Owner or Tenant Administrator of tenant A, when they call any approved-answer or assistant-settings operation with an ID of tenant B, then the record is not returned or changed. | `@owasp A01 AC-SEC-CNT03-31-01  (A record of tenant B is never returned or changed for a caller of tenant A (answers)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as a D6 customer token instead of hero-content; the same call must be refused although the screen hides the button.<br>3. Call it as demo-content, then as hero-content with a body or query field naming another tenant or dealer: the field must be ignored.<br>4. Replace `{answerId}` in the path with an id of another tenant (D2 or D5) and with a made-up id. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CNT03-003-S02 | AC-SEC-CNT03-31-08 (AC-US-CNT03-003-03): Given any change to an answer, a label, the switch, the limit or a waiting message, when it is saved, then the audit log records who, what, when and the old and new value; no secret is in the entry. | `@owasp A09 AC-SEC-CNT03-31-08  (Every change to an answer, label, switch, limit or waiting message is audited with who)` | 1. Call it as demo-content, then as hero-content with a body or query field naming another tenant or dealer: the field must be ignored.<br>2. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again.<br>3. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value.<br>4. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; the plain value is found in no response, error body, log line or stored field; a masked or hashed form only; one audit or security-log record per event: who, what, when, tenant, reason; no secret or unmasked personal value; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: the event of the control (who, what, when, tenant). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CNT03-003-S01 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | own: hero-content; wrong role: a D6 customer token; other tenant: demo-content | ST-CNT03-001-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT03-003-S02 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D4 Programme content | own: hero-content; other tenant: demo-content | ST-CNT03-002-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CNT03-003 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | A record of tenant B is never returned or changed for a caller of tenant A (answers, settings) | ApprovedAnswerRepository.findForTenant | ST-CNT03-001-BE-03 | AC-SEC-CNT03-31-01 | TC-CNT03-003-S01 |
| A09 | Every change to an answer, label, switch, limit or waiting message is audited with who, what, when and the old and new value | ApprovedAnswerService.save | ST-CNT03-002-BE-01 | AC-SEC-CNT03-31-08 | TC-CNT03-003-S02 |

### US-CNT03-004 Platform lists the questions the assistant could not answer (phase 1)

Type BE | actor Content Owner | routes: API-CNT-22 GET /api/admin/v1/content/unanswered

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CNT03-004-S01 | AC-SEC-CNT03-32-01 (AC-US-CNT03-004-03): Given a user from another tenant, when they list or act on unanswered items (API-CNT-22 to API-CNT-24), then they get nothing from this tenant. | `@owasp A01 AC-SEC-CNT03-32-01  (A user of another tenant gets nothing from this tenant when listing or acting on)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as demo-content, then as hero-content with a body or query field naming another tenant or dealer: the field must be ignored. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CNT03-004-S02 | AC-SEC-CNT03-32-03 (AC-US-CNT03-004-04): Given a rider question that contains a phone number or name, when it is stored and shown in the list or the log, then the personal value is masked and no customer name is shown. | `@owasp A02 AC-SEC-CNT03-32-03  (A phone number or name in a rider question is masked when stored and shown)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value. | the plain value is found in no response, error body, log line or stored field; a masked or hashed form only; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CNT03-004-S03 | AC-SEC-CNT03-32-04 (AC-US-CNT03-004-05): Given question text with markup or script, when it is listed on the page, then it is shown as plain text. | `@owasp A03 AC-SEC-CNT03-32-04  (Question text with markup or script is shown as text on the page)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CNT03-004-S04 | AC-SEC-CNT03-32-05 (AC-US-CNT03-004-06): Given a sort or filter name that is not on the allowed list, when it is sent, then it is refused. | `@owasp A03 AC-SEC-CNT03-32-05  (A sort or filter name not on the allowed list is refused)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CNT03-004-S01 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D1 Platform masters | own: hero-content; other tenant: demo-content | ST-CNT03-004-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT03-004-S02 | Jest unit | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D1 Platform masters, D4 Programme content | own: hero-content | ST-CNT03-004-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT03-004-S03 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D1 Platform masters, D4 Programme content | own: hero-content | ST-CNT03-004-BE-05 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT03-004-S04 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D1 Platform masters, D4 Programme content | own: hero-content | ST-CNT03-004-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CNT03-004 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | A user of another tenant gets nothing from this tenant when listing or acting on unanswered items | UnansweredReviewService.list | ST-CNT03-004-BE-01 | AC-SEC-CNT03-32-01 | TC-CNT03-004-S01 |
| A02 | A phone number or name in a rider question is masked when stored and shown; no customer name is shown | UnansweredReviewService.list | ST-CNT03-004-BE-01 | AC-SEC-CNT03-32-03 | TC-CNT03-004-S02 |
| A03 | Question text with markup or script is shown as text on the page | UnansweredTransformer.toItem | ST-CNT03-004-BE-05 | AC-SEC-CNT03-32-04 | TC-CNT03-004-S03 |
| A03 | A sort or filter name not on the allowed list is refused | UnansweredListPolicy.assertSort | ST-CNT03-004-BE-02 | AC-SEC-CNT03-32-05 | TC-CNT03-004-S04 |

### US-CNT03-005 Platform turns an unanswered question into a draft answer or flags a model answer (phase 1)

Type BE | actor Content Owner | routes: API-CNT-23 POST /api/admin/v1/content/unanswered/{itemId}/resolve, API-CNT-24 POST /api/admin/v1/content/unanswered/{itemId}/flag

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CNT03-005-S01 | AC-SEC-CNT03-32-01 (AC-US-CNT03-005-06): Given a user from another tenant, when they list or act on unanswered items (API-CNT-22 to API-CNT-24), then they get nothing from this tenant. | `@owasp A01 AC-SEC-CNT03-32-01  (A user of another tenant gets nothing from this tenant when listing or acting on)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as demo-content, then as hero-content with a body or query field naming another tenant or dealer: the field must be ignored.<br>3. Replace `{itemId}` in the path with an id of another tenant (D2 or D5) and with a made-up id. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CNT03-005-S02 | AC-SEC-CNT03-32-02 (AC-US-CNT03-005-07): Given a role that is not Content Owner, Tenant Administrator or Platform Administrator, when it calls API-CNT-23 or API-CNT-24, then the call is refused and logged. | `@owasp A01 AC-SEC-CNT03-32-02  (A role that is not Content Owner, Tenant Administrator or Platform Administrator is)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as a D6 customer token instead of hero-content; the same call must be refused although the screen hides the button.<br>3. Call it as demo-content, then as hero-content with a body or query field naming another tenant or dealer: the field must be ignored.<br>4. Replace `{itemId}` in the path with an id of another tenant (D2 or D5) and with a made-up id. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CNT03-005-S03 | AC-SEC-CNT03-32-06 (AC-US-CNT03-005-08): Given an item already resolved or flagged, when the same action is sent again, then it has no second effect and the status does not change. | `@owasp A04 AC-SEC-CNT03-32-06  (An item already resolved or flagged does not change when the same action is sent again)` | 1. Call it as demo-content, then as hero-content with a body or query field naming another tenant or dealer: the field must be ignored.<br>2. Replace `{itemId}` in the path with an id of another tenant (D2 or D5) and with a made-up id.<br>3. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result (or 409 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CNT03-005-S04 | AC-SEC-CNT03-32-07 (AC-US-CNT03-005-09): Given add as answer, not relevant, flag or remove flag, when it is done, then the audit log records who, what and when. | `@owasp A09 AC-SEC-CNT03-32-07  (Add as answer, not relevant, flag and remove flag are audited with who, what and when)` | 1. Call it as demo-content, then as hero-content with a body or query field naming another tenant or dealer: the field must be ignored.<br>2. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | one audit or security-log record per event: who, what, when, tenant, reason; no secret or unmasked personal value; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: the event of the control (who, what, when, tenant). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CNT03-005-S01 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D1 Platform masters | own: hero-content; other tenant: demo-content | ST-CNT03-004-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT03-005-S02 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D1 Platform masters | own: hero-content; wrong role: a D6 customer token; other tenant: demo-content | ST-CNT03-005-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT03-005-S03 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D1 Platform masters, D4 Programme content | own: hero-content; other tenant: demo-content | ST-CNT03-005-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT03-005-S04 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D1 Platform masters, D4 Programme content | own: hero-content; other tenant: demo-content | ST-CNT03-004-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CNT03-005 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | A user of another tenant gets nothing from this tenant when listing or acting on unanswered items | UnansweredReviewService.list | ST-CNT03-004-BE-01 | AC-SEC-CNT03-32-01 | TC-CNT03-005-S01 |
| A01 | A role that is not Content Owner, Tenant Administrator or Platform Administrator is refused on API-CNT-23 and 24 and logged | UnansweredActionController.resolve | ST-CNT03-005-BE-04 | AC-SEC-CNT03-32-02 | TC-CNT03-005-S02 |
| A04 | An item already resolved or flagged does not change when the same action is sent again | UnansweredActionController.resolve | ST-CNT03-005-BE-04 | AC-SEC-CNT03-32-06 | TC-CNT03-005-S03 |
| A09 | Add as answer, not relevant, flag and remove flag are audited with who, what and when | UnansweredReviewService.resolve | ST-CNT03-004-BE-01 | AC-SEC-CNT03-32-07 | TC-CNT03-005-S04 |

### US-CNT03-006 Platform gives the chat its content and takes back unanswered questions (phase 1)

Type BE | actor Content Owner | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CNT03-006-S01 | AC-SEC-CNT03-X-01 (AC-US-CNT03-006-03): Given a call from the chat to the platform adapter, when it has no valid signature or session of a tenant, then it is refused; an old or repeated call is refused. | `@owasp A08 AC-SEC-CNT03-X-01  (A call from the chat without a valid signature or tenant session, or an old or repeated)` | 1. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again.<br>2. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay).<br>3. Change one character of the signed value or payload; replay a valid one a second time. | past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; the second call has no second effect and returns the first result (or 409 where the story says so); a changed or replayed value fails the signature check: 401 or 403 with the standard error; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CNT03-006-S01 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | own: hero-content | ST-CNT03-006-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CNT03-006 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A08 | A call from the chat without a valid signature or tenant session, or an old or repeated call, is refused | ChatContentController.read | ST-CNT03-006-BE-01 | AC-SEC-CNT03-X-01 | TC-CNT03-006-S01 |

### US-CNT03-007 Platform keeps the vehicle models of a tenant (phase 1)

Type BE | actor Content Owner | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CNT03-007-S01 | AC-SEC-CNT03-X-02 (AC-US-CNT03-007-04): Given a picture file for a vehicle model, when it is uploaded, then type is checked by content, size is limited and an unsafe file is refused. | `@owasp A03 AC-SEC-CNT03-X-02  (A vehicle-model picture is checked by content, size is limited and an unsafe file is)` | 1. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again.<br>2. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>3. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>4. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line.<br>5. Send a file with a wrong type (by content, not name), over the size limit, with an unsafe name, and a damaged file; then change one byte of a stored file. | past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; a bad file: 422 VALIDATION_FAILED or 415/413 as the contract says, nothing stored; a changed stored file is detected and refused; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CNT03-007-S01 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D9 Assistant questions and guardrail phrases | own: hero-content | ST-CNT03-007-BE-07 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CNT03-007 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A03 | A vehicle-model picture is checked by content, size is limited and an unsafe file is refused | VehiclePictureRules.assertAccepted | ST-CNT03-007-BE-07 | AC-SEC-CNT03-X-02 | TC-CNT03-007-S01 |

### US-CNT03-009 Platform applies the assistant settings rules that the settings page needs (phase 1)

Type BE | actor Tenant Administrator | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CNT03-009-S01 | AC-SEC-CNT03-31-04 (AC-US-CNT03-009-05): Given a wrong type, length or range in any field (name over 20 characters, limit not a number), when it is sent, then the API refuses it with the standard error. | `@owasp A03 AC-SEC-CNT03-31-04  (A wrong type, length or range in any field is refused with the standard error (answers)` | 1. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again.<br>2. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>3. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>4. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CNT03-009-S02 | AC-SEC-CNT03-31-05 (AC-US-CNT03-009-06): Given a picture that is the wrong type by content, too large or damaged, when it is uploaded for the assistant, then it is refused (API-FIL-01 (US-CNT01-005), API-FIL-02 (US-CNT01-005)). | `@owasp A03 AC-SEC-CNT03-31-05  (An assistant picture of the wrong type by content, too large or damaged is refused)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line.<br>4. Send a file with a wrong type (by content, not name), over the size limit, with an unsafe name, and a damaged file; then change one byte of a stored file. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; a bad file: 422 VALIDATION_FAILED or 415/413 as the contract says, nothing stored; a changed stored file is detected and refused; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CNT03-009-S03 | AC-SEC-CNT03-31-07 (AC-US-CNT03-009-07): Given a save sent twice by a double click, when the second arrives, then it has no second effect. | `@owasp A04 AC-SEC-CNT03-31-07  (A save sent twice by a double click has no second effect)` | 1. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result (or 409 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CNT03-009-S04 | AC-SEC-CNT03-31-08 (AC-US-CNT03-009-08): Given any change to an answer, a label, the switch, the limit or a waiting message, when it is saved, then the audit log records who, what, when and the old and new value; no secret is in the entry. | `@owasp A09 AC-SEC-CNT03-31-08  (Every change to an answer, label, switch, limit or waiting message is audited with who)` | 1. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again.<br>2. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value.<br>3. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; the plain value is found in no response, error body, log line or stored field; a masked or hashed form only; one audit or security-log record per event: who, what, when, tenant, reason; no secret or unmasked personal value; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: the event of the control (who, what, when, tenant). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CNT03-009-S01 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D2 Tenants | own: hero-admin | ST-CNT03-002-BE-06 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT03-009-S02 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D9 Assistant questions and guardrail phrases | own: hero-admin | ST-CNT03-009-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT03-009-S03 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D2 Tenants | own: hero-admin | ST-CNT03-002-BE-06 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT03-009-S04 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D2 Tenants | own: hero-admin | ST-CNT03-002-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CNT03-009 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A03 | A wrong type, length or range in any field is refused with the standard error (answers here; name and limit in the settings save of LLD-EPIC-TEN-01) | ApprovedAnswerWriteController.create | ST-CNT03-002-BE-06 | AC-SEC-CNT03-31-04 | TC-CNT03-009-S01 |
| A03 | An assistant picture of the wrong type by content, too large or damaged is refused | AssistantPictureRules.assertAccepted | ST-CNT03-009-BE-01 | AC-SEC-CNT03-31-05 | TC-CNT03-009-S02 |
| A04 | A save sent twice by a double click has no second effect | ApprovedAnswerWriteController.create | ST-CNT03-002-BE-06 | AC-SEC-CNT03-31-07 | TC-CNT03-009-S03 |
| A09 | Every change to an answer, label, switch, limit or waiting message is audited with who, what, when and the old and new value | ApprovedAnswerService.save | ST-CNT03-002-BE-01 | AC-SEC-CNT03-31-08 | TC-CNT03-009-S04 |

## 3. Controls with no case (N/A)

A control marked N/A in the baseline or in the LLD gets no case; the reason is kept so a reviewer can disagree.

| Code | Where marked | Control | Reason |
|---|---|---|---|
| A05 | LLD EPIC-CNT-03 | Secure configuration | this epic adds no setting of its own; file kinds and sizes come from the storage settings of EPIC-CNT-01 (`StorageConfig`) |
| A06 | LLD EPIC-CNT-03 | Libraries and their versions | no library of its own is added; dependency audit is a build gate of LLD-EPIC-PLT-01 |
| A07 | LLD EPIC-CNT-03 | Sign-in, session, passwords | no sign-in, session or password code; the epic receives the signed-in staff session (EPIC-STF-01) and, for the chat, a signed call (A08) |
| A10 | LLD EPIC-CNT-03 | Calls to other addresses made on a user's behalf | this epic makes no outgoing call; the chat calls the platform, and the platform call to the chat is in EPIC-CUS-05 (`ConversationServiceAdapter`) |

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
| API-CNT-18 | GET /api/admin/v1/content/answers | no | an extra segment | limit, cursor, search, status, topic, language, sort | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| API-CNT-19 | POST /api/admin/v1/content/answers | no | an extra segment | a made-up parameter | question, text, topic, status, fromItemId | Idempotency-Key | H1 to H6 in each place |
| API-CNT-20 | PATCH /api/admin/v1/content/answers/{answerId} | no | answerId | a made-up parameter | baseVersion, question / text / topic, status, suggestedFirst | Idempotency-Key | H1 to H6 in each place |
| API-CNT-21 | DELETE /api/admin/v1/content/answers/{answerId} | no | answerId | a made-up parameter | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| API-CNT-22 | GET /api/admin/v1/content/unanswered | no | an extra segment | limit, cursor, search, tab, dealer, days, sort | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| API-CNT-23 | POST /api/admin/v1/content/unanswered/{itemId}/resolve | no | itemId | a made-up parameter | action, text, topic | Idempotency-Key | H1 to H6 in each place |
| API-CNT-24 | POST /api/admin/v1/content/unanswered/{itemId}/flag | no | itemId | a made-up parameter | flagged | Idempotency-Key | H1 to H6 in each place |

Company and tenant scope manifest: every route with an identifier in the path, the scope rule, and the case that proves the limit.

| Route | Identifier in the path | Scope rule | Proving case or reason |
|---|---|---|---|
| API-CNT-20 PATCH /api/admin/v1/content/answers/{answerId} | answerId | Tenant filter from the token (row-level security); an id of another tenant answers as not found | TC-CNT03-002-S01 |
| API-CNT-21 DELETE /api/admin/v1/content/answers/{answerId} | answerId | Tenant filter from the token (row-level security); an id of another tenant answers as not found | TC-CNT03-003-S01 |
| API-CNT-23 POST /api/admin/v1/content/unanswered/{itemId}/resolve | itemId | Tenant filter from the token (row-level security); an id of another tenant answers as not found | TC-CNT03-005-S01 |
| API-CNT-24 POST /api/admin/v1/content/unanswered/{itemId}/flag | itemId | Tenant filter from the token (row-level security); an id of another tenant answers as not found | TC-CNT03-005-S01 |

## 5. Authentication status matrix

Not needed: the epic has no path that signs a user in, renews a session or sets a password. The authentication matrices are in the epics that have such paths (EPIC-STF-01, EPIC-CUS-01, EPIC-CUS-02).

## 6. Real-environment skips

A control that needs the real environment (headers behind the load balancer, certificates, container user, alarms, stored-data settings) runs there; outside it the test is skipped by name and the owner answers for it. Controls proved only by a build step run in the pipeline and are skipped by name outside it.

None: every case of the epic runs in the unit or integration run.

## 7. Sources and checks

Sources: the stories file of the epic (criteria, OWASP map, contracts), the trace file, the OWASP control table of the LLD, the secure-coding baseline, the test-data index, the contract files, the SUBTASKS documents. The functional document and the trace are not changed.

Checks run by the build: every S id of the trace appears once and no other id appears; every control row of the LLD for a story with a case is carried by a case; every OWASP code the LLD claims has a case or an N/A reason. Cases whose LLD row was matched by criterion only (not by story): 0; cases with no card in the LLD: 0.
