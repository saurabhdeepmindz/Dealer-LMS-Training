# Security test cases - EPIC-CNT-04 Answer videos (interface epic) (v0.1)

Colours: black text is stated; text marked (suggested) is a project suggestion for the team to confirm.

[TOC]

## 1. Purpose and how to read

This document gives, for every security case (letter S) of the epic, the criterion `AC-SEC`, the control the low-level design names, the internal OWASP tag, the abuse steps, the expected answer, the test layer, the data set and account, the sub-task card and where the case must run. The case ids are exactly the ids of the trace file of the epic; no id is added. It is generated from the stories file, the trace, the LLD control table, the test-data index, the baseline and the contracts; do not edit it by hand.

The OWASP codes (A01 to A10, 2021 list) are internal tags that trace each control to its test. This document is not an OWASP compliance claim, a certification or a penetration test (VAPT).

| Item | Value |
|---|---|
| Epic | EPIC-CNT-04 Answer videos (interface epic) |
| Security cases (S) | 23 in 8 stories |
| Cases by OWASP tag | A01 7, A03 4, A04 6, A08 3, A09 3 |
| Cases by layer | Jest unit 1, pytest API 22 |
| Cases that need the real environment or the pipeline | 0 (named skips with owners in section 6) |
| Controls with no case (N/A in the LLD or the baseline) | 5 (reasons in section 3) |
| Routes in the sweep | 5 |
| Authentication status matrix | not needed: the epic has no sign-in, session renewal or password path |

Layers. pytest API: a call to the route of the test application. Jest unit: a unit test of a back-end class (hash, mask, signature, allow-list). Playwright and Vitest component: a screen test in a real browser, or a component test, for a front-end story. Pipeline scan, Configuration check and Review record: controls of the baseline that are proved by a build step, a setting or a written record.

Tag. Every automated test carries `// @owasp <A-code> <AC-SEC id>  (<control>)` so the OWASP check can trace it; the tag is shown in the third column.

## 2. Security cases by story

### US-CNT04-001 Platform lists the answer videos with counts and filters (phase 1)

Type BE | actor Content Owner | routes: API-CNT-25 GET /api/admin/v1/content/videos

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CNT04-001-S01 | AC-SEC-CNT04-48-01 (AC-US-CNT04-001-04): Given a user of tenant A, when they list, preview or change a video of tenant B by ID, then nothing is returned or changed. | `@owasp A01 AC-SEC-CNT04-48-01  (A user of tenant A cannot list, preview or change a video of tenant B by id)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as demo-content, then as hero-content with a body or query field naming another tenant or dealer: the field must be ignored. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CNT04-001-S02 | AC-SEC-CNT04-48-05 (AC-US-CNT04-001-05): Given a title or search text with markup or script, when it is saved and shown in the table, then it is shown as plain text. | `@owasp A03 AC-SEC-CNT04-48-05  (A title or search text with markup or script is shown as plain text)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CNT04-001-S03 | AC-SEC-CNT04-48-06 (AC-US-CNT04-001-06): Given a sort or filter name that is not on the allowed list, when it is sent, then it is refused. | `@owasp A03 AC-SEC-CNT04-48-06  (A sort or filter name not on the allowed list is refused)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CNT04-001-S04 | AC-SEC-CNT04-48-10 (AC-US-CNT04-001-07): Given a request beyond the stated file size, page size or rate, when it is sent, then it is refused or limited with the standard error. | `@owasp A04 AC-SEC-CNT04-48-10  (A request beyond the file size, page size or rate is refused or limited with the standard)` | 1. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again.<br>2. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>3. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay). | past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CNT04-001-S01 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | own: hero-content; other tenant: demo-content | ST-CNT04-001-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT04-001-S02 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | own: hero-content | ST-CNT04-001-BE-08 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT04-001-S03 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | own: hero-content | ST-CNT04-001-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT04-001-S04 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D2 Tenants | own: hero-content | ST-CNT04-001-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CNT04-001 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | A user of tenant A cannot list, preview or change a video of tenant B by id | AnswerVideoRepository.findForTenant | ST-CNT04-001-BE-02 | AC-SEC-CNT04-48-01 | TC-CNT04-001-S01 |
| A03 | A title or search text with markup or script is shown as plain text | AnswerVideoTransformer.toListItem | ST-CNT04-001-BE-08 | AC-SEC-CNT04-48-05 | TC-CNT04-001-S02 |
| A03 | A sort or filter name not on the allowed list is refused | AnswerVideoListPolicy.assertSort | ST-CNT04-001-BE-04 | AC-SEC-CNT04-48-06 | TC-CNT04-001-S03 |
| A04 | A request beyond the file size, page size or rate is refused or limited with the standard error | AnswerVideoListPolicy.assertPage | ST-CNT04-001-BE-04 | AC-SEC-CNT04-48-10 | TC-CNT04-001-S04 |

### US-CNT04-002 Platform registers an uploaded video and links it to an answer (phase 1)

Type BE | actor Content Owner | routes: API-CNT-26 POST /api/admin/v1/content/videos

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CNT04-002-S01 | AC-SEC-CNT04-48-01 (AC-US-CNT04-002-05): Given a user of tenant A, when they list, preview or change a video of tenant B by ID, then nothing is returned or changed. | `@owasp A01 AC-SEC-CNT04-48-01  (A user of tenant A cannot list, preview or change a video of tenant B by id)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as demo-content, then as hero-content with a body or query field naming another tenant or dealer: the field must be ignored. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CNT04-002-S02 | AC-SEC-CNT04-48-02 (AC-US-CNT04-002-06): Given a role that is not Content Owner (and not Platform Administrator for support), when it calls API-CNT-26 to API-CNT-29, then the call is refused and logged even if the button is hidden. | `@owasp A01 AC-SEC-CNT04-48-02  (A role that is not Content Owner (nor Platform Administrator for support) is refused on)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as a D6 customer token instead of hero-content; the same call must be refused although the screen hides the button. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CNT04-002-S03 | AC-SEC-CNT04-48-05 (AC-US-CNT04-002-07): Given a title or search text with markup or script, when it is saved and shown in the table, then it is shown as plain text. | `@owasp A03 AC-SEC-CNT04-48-05  (A title or search text with markup or script is shown as plain text)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CNT04-002-S04 | AC-SEC-CNT04-48-09 (AC-US-CNT04-002-08): Given a registration where the file record is saved but the video record fails, when the call fails, then the earlier write is undone. | `@owasp A04 AC-SEC-CNT04-48-09  (When the file record is saved but the video record fails, the earlier write is undone)` | 1. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result (or 409 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CNT04-002-S05 | AC-SEC-CNT04-48-11 (AC-US-CNT04-002-09): Given an upload, publish, retire or shown-first change, when it is done, then the audit log records who, what, when and the old and new state. | `@owasp A09 AC-SEC-CNT04-48-11  (Upload, publish, retire and shown-first changes are audited with who, what, when and the)` | 1. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | one audit or security-log record per event: who, what, when, tenant, reason; no secret or unmasked personal value; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: the event of the control (who, what, when, tenant). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CNT04-002-S01 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D9 Assistant questions and guardrail phrases | own: hero-content; other tenant: demo-content | ST-CNT04-001-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT04-002-S02 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D9 Assistant questions and guardrail phrases | own: hero-content; wrong role: a D6 customer token | ST-CNT04-002-BE-08 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT04-002-S03 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D9 Assistant questions and guardrail phrases | own: hero-content | ST-CNT04-001-BE-08 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT04-002-S04 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D9 Assistant questions and guardrail phrases | own: hero-content | ST-CNT04-002-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT04-002-S05 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D9 Assistant questions and guardrail phrases | own: hero-content | ST-CNT04-002-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CNT04-002 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | A user of tenant A cannot list, preview or change a video of tenant B by id | AnswerVideoRepository.findForTenant | ST-CNT04-001-BE-02 | AC-SEC-CNT04-48-01 | TC-CNT04-002-S01 |
| A01 | A role that is not Content Owner (nor Platform Administrator for support) is refused on API-CNT-26 to 29 and logged | AnswerVideoWriteController.register | ST-CNT04-002-BE-08 | AC-SEC-CNT04-48-02 | TC-CNT04-002-S02 |
| A03 | A title or search text with markup or script is shown as plain text | AnswerVideoTransformer.toListItem | ST-CNT04-001-BE-08 | AC-SEC-CNT04-48-05 | TC-CNT04-002-S03 |
| A04 | When the file record is saved but the video record fails, the earlier write is undone | AnswerVideoService.register | ST-CNT04-002-BE-01 | AC-SEC-CNT04-48-09 | TC-CNT04-002-S04 |
| A09 | Upload, publish, retire and shown-first changes are audited with who, what, when and the old and new state | AnswerVideoService.save | ST-CNT04-002-BE-01 | AC-SEC-CNT04-48-11 | TC-CNT04-002-S05 |

### US-CNT04-003 Platform edits, publishes, retires and removes a video (phase 1)

Type BE | actor Content Owner | routes: API-CNT-27 PATCH /api/admin/v1/content/videos/{videoId}, API-CNT-28 DELETE /api/admin/v1/content/videos/{videoId}

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CNT04-003-S01 | AC-SEC-CNT04-48-01 (AC-US-CNT04-003-03): Given a user of tenant A, when they list, preview or change a video of tenant B by ID, then nothing is returned or changed. | `@owasp A01 AC-SEC-CNT04-48-01  (A user of tenant A cannot list, preview or change a video of tenant B by id)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as demo-content, then as hero-content with a body or query field naming another tenant or dealer: the field must be ignored.<br>3. Replace `{videoId}` in the path with an id of another tenant (D2 or D5) and with a made-up id. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CNT04-003-S02 | AC-SEC-CNT04-48-02 (AC-US-CNT04-003-04): Given a role that is not Content Owner (and not Platform Administrator for support), when it calls API-CNT-26 to API-CNT-29, then the call is refused and logged even if the button is hidden. | `@owasp A01 AC-SEC-CNT04-48-02  (A role that is not Content Owner (nor Platform Administrator for support) is refused on)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as a D6 customer token instead of hero-content; the same call must be refused although the screen hides the button.<br>3. Call it as demo-content, then as hero-content with a body or query field naming another tenant or dealer: the field must be ignored.<br>4. Replace `{videoId}` in the path with an id of another tenant (D2 or D5) and with a made-up id. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CNT04-003-S03 | AC-SEC-CNT04-48-07 (AC-US-CNT04-003-05): Given a video state, when a change that is not allowed is asked (for example Retired to Published without review), then it is refused and the state stays. | `@owasp A04 AC-SEC-CNT04-48-07  (A video status change that is not allowed (retired to published without review) is)` | 1. Call it as demo-content, then as hero-content with a body or query field naming another tenant or dealer: the field must be ignored.<br>2. Replace `{videoId}` in the path with an id of another tenant (D2 or D5) and with a made-up id.<br>3. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result (or 409 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CNT04-003-S04 | AC-SEC-CNT04-48-08 (AC-US-CNT04-003-06): Given a publish or retire sent twice, when the second arrives, then it has no second effect. | `@owasp A04 AC-SEC-CNT04-48-08  (A publish or retire sent twice has no second effect)` | 1. Call it as demo-content, then as hero-content with a body or query field naming another tenant or dealer: the field must be ignored.<br>2. Replace `{videoId}` in the path with an id of another tenant (D2 or D5) and with a made-up id.<br>3. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result (or 409 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CNT04-003-S05 | AC-SEC-CNT04-48-11 (AC-US-CNT04-003-07): Given an upload, publish, retire or shown-first change, when it is done, then the audit log records who, what, when and the old and new state. | `@owasp A09 AC-SEC-CNT04-48-11  (Upload, publish, retire and shown-first changes are audited with who, what, when and the)` | 1. Call it as demo-content, then as hero-content with a body or query field naming another tenant or dealer: the field must be ignored.<br>2. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | one audit or security-log record per event: who, what, when, tenant, reason; no secret or unmasked personal value; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: the event of the control (who, what, when, tenant). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CNT04-003-S01 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | own: hero-content; other tenant: demo-content | ST-CNT04-001-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT04-003-S02 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D4 Programme content, D2 Tenants | own: hero-content; wrong role: a D6 customer token; other tenant: demo-content | ST-CNT04-002-BE-08 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT04-003-S03 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D4 Programme content, D2 Tenants | own: hero-content; other tenant: demo-content | ST-CNT04-001-BE-05 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT04-003-S04 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D4 Programme content, D2 Tenants | own: hero-content; other tenant: demo-content | ST-CNT04-003-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT04-003-S05 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D9 Assistant questions and guardrail phrases | own: hero-content; other tenant: demo-content | ST-CNT04-002-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CNT04-003 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | A user of tenant A cannot list, preview or change a video of tenant B by id | AnswerVideoRepository.findForTenant | ST-CNT04-001-BE-02 | AC-SEC-CNT04-48-01 | TC-CNT04-003-S01 |
| A01 | A role that is not Content Owner (nor Platform Administrator for support) is refused on API-CNT-26 to 29 and logged | AnswerVideoWriteController.register | ST-CNT04-002-BE-08 | AC-SEC-CNT04-48-02 | TC-CNT04-003-S02 |
| A04 | A video status change that is not allowed (retired to published without review) is refused and the state stays | AnswerVideoTransitions.table | ST-CNT04-001-BE-05 | AC-SEC-CNT04-48-07 | TC-CNT04-003-S03 |
| A04 | A publish or retire sent twice has no second effect | AnswerVideoStatusController.update | ST-CNT04-003-BE-04 | AC-SEC-CNT04-48-08 | TC-CNT04-003-S04 |
| A09 | Upload, publish, retire and shown-first changes are audited with who, what, when and the old and new state | AnswerVideoService.save | ST-CNT04-002-BE-01 | AC-SEC-CNT04-48-11 | TC-CNT04-003-S05 |

### US-CNT04-004 Platform keeps the questions shown first in the avatar window (phase 1)

Type BE | actor Content Owner | routes: API-CNT-29 PUT /api/admin/v1/content/videos/shown-first

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CNT04-004-S01 | AC-SEC-CNT04-48-02 (AC-US-CNT04-004-02): Given a role that is not Content Owner (and not Platform Administrator for support), when it calls API-CNT-26 to API-CNT-29, then the call is refused and logged even if the button is hidden. | `@owasp A01 AC-SEC-CNT04-48-02  (A role that is not Content Owner (nor Platform Administrator for support) is refused on)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as a D6 customer token instead of hero-content; the same call must be refused although the screen hides the button. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CNT04-004-S02 | AC-SEC-CNT04-48-11 (AC-US-CNT04-004-03): Given an upload, publish, retire or shown-first change, when it is done, then the audit log records who, what, when and the old and new state. | `@owasp A09 AC-SEC-CNT04-48-11  (Upload, publish, retire and shown-first changes are audited with who, what, when and the)` | 1. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | one audit or security-log record per event: who, what, when, tenant, reason; no secret or unmasked personal value; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: the event of the control (who, what, when, tenant). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CNT04-004-S01 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D4 Programme content | own: hero-content; wrong role: a D6 customer token | ST-CNT04-002-BE-08 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT04-004-S02 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D9 Assistant questions and guardrail phrases | own: hero-content | ST-CNT04-002-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CNT04-004 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | A role that is not Content Owner (nor Platform Administrator for support) is refused on API-CNT-26 to 29 and logged | AnswerVideoWriteController.register | ST-CNT04-002-BE-08 | AC-SEC-CNT04-48-02 | TC-CNT04-004-S01 |
| A09 | Upload, publish, retire and shown-first changes are audited with who, what, when and the old and new state | AnswerVideoService.save | ST-CNT04-002-BE-01 | AC-SEC-CNT04-48-11 | TC-CNT04-004-S02 |

### US-CNT04-005 Platform checks many video files before anything is saved (phase 1)

Type BE | actor Content Owner | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CNT04-005-S01 | AC-SEC-CNT04-48-03 (AC-US-CNT04-005-06): Given a file whose content is not a video of the accepted type (by content, not by name), too large, with an unsafe name or damaged, when it is uploaded (API-FIL-01 (US-CNT01-005), API-FIL-02 (US-CNT01-005)), then it is refused. | `@owasp A03 AC-SEC-CNT04-48-03  (A file that is not a video by content, too large, unsafe name or damaged is refused on)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line.<br>4. Send a file with a wrong type (by content, not name), over the size limit, with an unsafe name, and a damaged file; then change one byte of a stored file. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; a bad file: 422 VALIDATION_FAILED or 415/413 as the contract says, nothing stored; a changed stored file is detected and refused; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CNT04-005-S02 | AC-SEC-CNT04-48-10 (AC-US-CNT04-005-07): Given a request beyond the stated file size, page size or rate, when it is sent, then it is refused or limited with the standard error. | `@owasp A04 AC-SEC-CNT04-48-10  (A request beyond the file size, page size or rate is refused or limited with the standard)` | 1. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again.<br>2. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>3. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay). | past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CNT04-005-S01 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D9 Assistant questions and guardrail phrases | own: hero-content | ST-CNT04-005-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT04-005-S02 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D9 Assistant questions and guardrail phrases | own: hero-content | ST-CNT04-001-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CNT04-005 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A03 | A file that is not a video by content, too large, unsafe name or damaged is refused on upload and in a bulk check | VideoUploadCheck.check | ST-CNT04-005-BE-01 | AC-SEC-CNT04-48-03 | TC-CNT04-005-S01 |
| A04 | A request beyond the file size, page size or rate is refused or limited with the standard error | AnswerVideoListPolicy.assertPage | ST-CNT04-001-BE-04 | AC-SEC-CNT04-48-10 | TC-CNT04-005-S02 |

### US-CNT04-006 Platform prepares each uploaded video for a weak network (phase 1)

Type BE | actor Content Owner | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CNT04-006-S01 | AC-SEC-CNT04-48-04 (AC-US-CNT04-006-02): Given a stored video, when it is read for delivery, then its stored checksum is checked and a changed file is refused. | `@owasp A08 AC-SEC-CNT04-48-04  (A stored video is checked against its checksum when read for delivery)` | 1. Send a file with a wrong type (by content, not name), over the size limit, with an unsafe name, and a damaged file; then change one byte of a stored file.<br>2. Change one character of the signed value or payload; replay a valid one a second time. | a bad file: 422 VALIDATION_FAILED or 415/413 as the contract says, nothing stored; a changed stored file is detected and refused; a changed or replayed value fails the signature check: 401 or 403 with the standard error; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CNT04-006-S01 | Jest unit | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D9 Assistant questions and guardrail phrases | own: hero-content | ST-CNT04-007-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CNT04-006 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A08 | A stored video is checked against its checksum when read for delivery; a changed file is refused | VideoAddressService.addressFor | ST-CNT04-007-BE-01 | AC-SEC-CNT04-48-04 | TC-CNT04-006-S01 |

### US-CNT04-007 Platform gives the chat the answer text and a safe video address (phase 1)

Type BE | actor Customer | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CNT04-007-S01 | AC-SEC-CNT04-X-01 (AC-US-CNT04-007-08): Given the address of a video, when it is created for the chat, then it works only for that tenant's video, expires after a short time and is not valid for another file. | `@owasp A01 AC-SEC-CNT04-X-01  (A video address made for the chat works only for that tenant's video, expires soon and is)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as the D6 customer of another tenant, then as a D6 customer in tenant Hero (own session) with a body or query field naming another tenant or dealer: the field must be ignored.<br>3. Give an internal address, a link-local address and a redirecting address wherever the server would fetch a user-supplied address; stub a slow and a failing outside system. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); an address not on the allow-list: 422 VALIDATION_FAILED, no outgoing call; a slow outside system: timeout inside the stated time, a clear error, no hang; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CNT04-007-S02 | AC-SEC-CNT04-X-02 (AC-US-CNT04-007-09): Given a call from the chat to the platform adapter, when it has no valid session or signature, or it is an old or repeated call, then it is refused. | `@owasp A08 AC-SEC-CNT04-X-02  (A call from the chat without a valid session or signature, or an old or repeated call, is)` | 1. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again.<br>2. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay).<br>3. Change one character of the signed value or payload; replay a valid one a second time. | past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; the second call has no second effect and returns the first result (or 409 where the story says so); a changed or replayed value fails the signature check: 401 or 403 with the standard error; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CNT04-007-S03 | AC-SEC-CNT04-X-03 (AC-US-CNT04-007-10): Given an error in the permission or address check, when the request is handled, then it is refused and no address is returned. | `@owasp A04 AC-SEC-CNT04-X-03  (An error in the permission or address check refuses the request and returns no address)` | 1. Call it as hero-admin (staff token on a customer route) instead of a D6 customer in tenant Hero (own session); the same call must be refused although the screen hides the button.<br>2. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay).<br>3. Give an internal address, a link-local address and a redirecting address wherever the server would fetch a user-supplied address; stub a slow and a failing outside system. | the second call has no second effect and returns the first result (or 409 where the story says so); an address not on the allow-list: 422 VALIDATION_FAILED, no outgoing call; a slow outside system: timeout inside the stated time, a clear error, no hang; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CNT04-007-S01 | pytest API | D6 Customers and progress states, D2 Tenants, D4 Programme content | own: a D6 customer in tenant Hero (own session); other tenant: the D6 customer of another tenant | ST-CNT04-007-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT04-007-S02 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D4 Programme content, D7 Limits and sign-in states | own: a D6 customer in tenant Hero (own session) | ST-CNT04-007-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT04-007-S03 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D4 Programme content | own: a D6 customer in tenant Hero (own session); wrong role: hero-admin (staff token on a customer route) | ST-CNT04-007-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CNT04-007 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | A video address made for the chat works only for that tenant's video, expires soon and is not valid for another file | VideoAddressService.forChat | ST-CNT04-007-BE-01 | AC-SEC-CNT04-X-01 | TC-CNT04-007-S01 |
| A04 | An error in the permission or address check refuses the request and returns no address | VideoAddressService.forChat | ST-CNT04-007-BE-01 | AC-SEC-CNT04-X-03 | TC-CNT04-007-S03 |
| A08 | A call from the chat without a valid session or signature, or an old or repeated call, is refused | ChatVideoController.answer | ST-CNT04-007-BE-02 | AC-SEC-CNT04-X-02 | TC-CNT04-007-S02 |

### US-CNT04-008 Platform stores a language-model answer with no video (phase 1)

Type BE | actor Customer | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CNT04-008-S01 | AC-SEC-CNT04-X-02 (AC-US-CNT04-008-02): Given a call from the chat to the platform adapter, when it has no valid session or signature, or it is an old or repeated call, then it is refused. | `@owasp A08 AC-SEC-CNT04-X-02  (A call from the chat without a valid session or signature, or an old or repeated call, is)` | 1. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again.<br>2. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay).<br>3. Change one character of the signed value or payload; replay a valid one a second time. | past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; the second call has no second effect and returns the first result (or 409 where the story says so); a changed or replayed value fails the signature check: 401 or 403 with the standard error; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CNT04-008-S01 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D1 Platform masters, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CNT04-007-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CNT04-008 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A08 | A call from the chat without a valid session or signature, or an old or repeated call, is refused | ChatVideoController.answer | ST-CNT04-007-BE-02 | AC-SEC-CNT04-X-02 | TC-CNT04-008-S01 |

## 3. Controls with no case (N/A)

A control marked N/A in the baseline or in the LLD gets no case; the reason is kept so a reviewer can disagree.

| Code | Where marked | Control | Reason |
|---|---|---|---|
| A02 | LLD EPIC-CNT-04 | Protection of sensitive data and secrets | video records hold no personal data, password or key; the answer log text is masked by EPIC-CUS-05 and the transport and key rules are platform settings |
| A05 | LLD EPIC-CNT-04 | Secure configuration | this epic adds no setting of its own; video kinds, size and length limits are read from `StorageConfig` of EPIC-CNT-01 |
| A06 | LLD EPIC-CNT-04 | Libraries and their versions | no library is added; the media tools are outside programs run through `SafeCommand`, and the dependency audit is a build gate of LLD-EPIC-PLT-01 |
| A07 | LLD EPIC-CNT-04 | Sign-in, session, passwords | no sign-in, session or password code; the epic receives the staff session (EPIC-STF-01) and a signed chat call (A08) |
| A10 | LLD EPIC-CNT-04 | Calls to other addresses made on a user's behalf | no outgoing call to an address given by a user; the media tools read files from the file store only |

OWASP codes claimed with a case: A01, A03, A04, A08, A09. Codes marked N/A: A02, A05, A06, A07, A10.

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

Routes of the epic: 5 HTTP routes owned

| Route | Method and path | Public | In the path | In the query | In the body | Header | Hostile strings sent |
|---|---|---|---|---|---|---|---|
| API-CNT-25 | GET /api/admin/v1/content/videos | no | an extra segment | limit, cursor, search, category, topic, language, status, linked, sort | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| API-CNT-26 | POST /api/admin/v1/content/videos | no | an extra segment | a made-up parameter | fileId, title, category, language, answerId, lessonId | Idempotency-Key | H1 to H6 in each place |
| API-CNT-27 | PATCH /api/admin/v1/content/videos/{videoId} | no | videoId | a made-up parameter | baseVersion, title / answerId / language, status | Idempotency-Key | H1 to H6 in each place |
| API-CNT-28 | DELETE /api/admin/v1/content/videos/{videoId} | no | videoId | a made-up parameter | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| API-CNT-29 | PUT /api/admin/v1/content/videos/shown-first | no | an extra segment | a made-up parameter | videoIds | Idempotency-Key | H1 to H6 in each place |

Company and tenant scope manifest: every route with an identifier in the path, the scope rule, and the case that proves the limit.

| Route | Identifier in the path | Scope rule | Proving case or reason |
|---|---|---|---|
| API-CNT-27 PATCH /api/admin/v1/content/videos/{videoId} | videoId | Tenant filter from the token (row-level security); an id of another tenant answers as not found | TC-CNT04-003-S01 |
| API-CNT-28 DELETE /api/admin/v1/content/videos/{videoId} | videoId | Tenant filter from the token (row-level security); an id of another tenant answers as not found | TC-CNT04-003-S01 |

## 5. Authentication status matrix

Not needed: the epic has no path that signs a user in, renews a session or sets a password. The authentication matrices are in the epics that have such paths (EPIC-STF-01, EPIC-CUS-01, EPIC-CUS-02).

## 6. Real-environment skips

A control that needs the real environment (headers behind the load balancer, certificates, container user, alarms, stored-data settings) runs there; outside it the test is skipped by name and the owner answers for it. Controls proved only by a build step run in the pipeline and are skipped by name outside it.

None: every case of the epic runs in the unit or integration run.

## 7. Sources and checks

Sources: the stories file of the epic (criteria, OWASP map, contracts), the trace file, the OWASP control table of the LLD, the secure-coding baseline, the test-data index, the contract files, the SUBTASKS documents. The functional document and the trace are not changed.

Checks run by the build: every S id of the trace appears once and no other id appears; every control row of the LLD for a story with a case is carried by a case; every OWASP code the LLD claims has a case or an N/A reason. Cases whose LLD row was matched by criterion only (not by story): 0; cases with no card in the LLD: 0.
