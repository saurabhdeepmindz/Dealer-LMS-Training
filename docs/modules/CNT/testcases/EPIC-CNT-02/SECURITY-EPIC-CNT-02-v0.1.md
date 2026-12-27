# Security test cases - EPIC-CNT-02 Quiz question bank and import (v0.1)

Colours: black text is stated; text marked (suggested) is a project suggestion for the team to confirm.

[TOC]

## 1. Purpose and how to read

This document gives, for every security case (letter S) of the epic, the criterion `AC-SEC`, the control the low-level design names, the internal OWASP tag, the abuse steps, the expected answer, the test layer, the data set and account, the sub-task card and where the case must run. The case ids are exactly the ids of the trace file of the epic; no id is added. It is generated from the stories file, the trace, the LLD control table, the test-data index, the baseline and the contracts; do not edit it by hand.

The OWASP codes (A01 to A10, 2021 list) are internal tags that trace each control to its test. This document is not an OWASP compliance claim, a certification or a penetration test (VAPT).

| Item | Value |
|---|---|
| Epic | EPIC-CNT-02 Quiz question bank and import |
| Security cases (S) | 31 in 5 stories |
| Cases by OWASP tag | A01 10, A03 5, A04 8, A08 4, A09 4 |
| Cases by layer | Jest unit 1, pytest API 30 |
| Cases that need the real environment or the pipeline | 0 (named skips with owners in section 6) |
| Controls with no case (N/A in the LLD or the baseline) | 5 (reasons in section 3) |
| Routes in the sweep | 10 |
| Authentication status matrix | not needed: the epic has no sign-in, session renewal or password path |

Layers. pytest API: a call to the route of the test application. Jest unit: a unit test of a back-end class (hash, mask, signature, allow-list). Playwright and Vitest component: a screen test in a real browser, or a component test, for a front-end story. Pipeline scan, Configuration check and Review record: controls of the baseline that are proved by a build step, a setting or a written record.

Tag. Every automated test carries `// @owasp <A-code> <AC-SEC id>  (<control>)` so the OWASP check can trace it; the tag is shown in the third column.

## 2. Security cases by story

### US-CNT02-001 Platform lists the quiz questions with counts and combined filters (phase 1)

Type BE | actor Content Owner | routes: API-CNT-12 GET /api/admin/v1/content/questions

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CNT02-001-S01 | AC-SEC-CNT02-29-01 (AC-US-CNT02-001-08): Given a caller without the content role, when they call a question operation (API-CNT-12 to API-CNT-17), then the call is refused with the standard error and a security-log entry, even if the button is hidden. | `@owasp A01 AC-SEC-CNT02-29-01  (Callers who are not Content Owner or Tenant Administrator are refused on every question)` | 1. Call it as a D6 customer token instead of hero-content; call the action directly although the screen hides the button. | 403 FORBIDDEN and a security-log entry; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CNT02-001-S02 | AC-SEC-CNT02-29-02 (AC-US-CNT02-001-09): Given an id of a question of another tenant, when it is sent to any question operation, then nothing is returned or changed. | `@owasp A01 AC-SEC-CNT02-29-02  (A question id of another tenant returns and changes nothing)` | 1. Call it as demo-content; send a body or query field that names another tenant or dealer. | 404 NOT_FOUND with no data of the other tenant (403 where the story says so); the field is ignored; nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CNT02-001-S03 | AC-SEC-CNT02-29-03 (AC-US-CNT02-001-10): Given a sort or filter name that is not on the list (status, topic, picture, vehicle type, language, number), when it is sent, then it is refused; search words with quotes or script are treated as plain text. | `@owasp A03 AC-SEC-CNT02-29-03  (A sort or filter name not on the list is refused)` | 1. Send a sort or filter name that is not on the list, and a page size over the limit.<br>2. Send a file with a wrong type (by content, not name), over the size limit, with an unsafe name, and a damaged file.<br>3. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>4. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | 422 VALIDATION_FAILED naming the field, nothing returned; 422 VALIDATION_FAILED (413 over the size limit), nothing stored; stored and shown as plain text; nothing runs; no template is evaluated; refused or stored as plain text; no header or log line is split; no query changes; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CNT02-001-S04 | AC-SEC-CNT02-29-07 (AC-US-CNT02-001-11): Given a list request above the page size or the rate limit, when it is sent, then it is limited with the standard error. | `@owasp A04 AC-SEC-CNT02-29-07  (A list request over the page size or the rate limit is limited with the standard error)` | 1. Send a request over the stated size, page size or rate, then one just inside it. | 413 or 422 or 429 RATE_LIMITED for the first; the second is served; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CNT02-001-S05 | AC-SEC-CNT02-X-01 (AC-US-CNT02-001-12): Given a tenant that is suspended or offboarded, when its staff call a question or import operation, then the call is refused with the standard error. | `@owasp A01 AC-SEC-CNT02-X-01  (A suspended or offboarded tenant's staff are refused on every question and import)` | 1. Call the route as a caller who must be refused (no session, wrong role, other tenant) and with hostile input. | refused with the standard error and a security-log entry; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CNT02-001-S01 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D4 Programme content | own: hero-content; wrong role: a D6 customer token | ST-CNT02-001-BE-10 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT02-001-S02 | pytest API | D3 Staff accounts, D2 Tenants, D4 Programme content | own: hero-content; other tenant: demo-content | ST-CNT02-001-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT02-001-S03 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D4 Programme content | own: hero-content | ST-CNT02-001-BE-09 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT02-001-S04 | pytest API | D3 Staff accounts, D7 Limits and sign-in states, D4 Programme content | own: hero-content | ST-CNT02-001-BE-09 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT02-001-S05 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D9 Assistant questions and guardrail phrases | own: hero-content | ST-CNT02-005-BE-11 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CNT02-001 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | Callers who are not Content Owner or Tenant Administrator are refused on every question operation; refusal logged | QuestionController.list | ST-CNT02-001-BE-10 | AC-SEC-CNT02-29-01 | TC-CNT02-001-S01 |
| A01 | A question id of another tenant returns and changes nothing | QuestionRepository.listPage | ST-CNT02-001-BE-04 | AC-SEC-CNT02-29-02 | TC-CNT02-001-S02 |
| A01 | A suspended or offboarded tenant's staff are refused on every question and import operation | QuestionCrossCheckScenarios.register | ST-CNT02-005-BE-11 | AC-SEC-CNT02-X-01 | TC-CNT02-001-S05 |
| A03 | A sort or filter name not on the list is refused; search words are plain text | QuestionListPolicy.assertSort | ST-CNT02-001-BE-09 | AC-SEC-CNT02-29-03 | TC-CNT02-001-S03 |
| A04 | A list request over the page size or the rate limit is limited with the standard error | QuestionListPolicy.assertPage | ST-CNT02-001-BE-09 | AC-SEC-CNT02-29-07 | TC-CNT02-001-S04 |

### US-CNT02-002 Platform adds, opens and saves a question with its options (phase 1)

Type BE | actor Content Owner | routes: API-CNT-13 POST /api/admin/v1/content/questions, API-CNT-14 GET /api/admin/v1/content/questions/{questionId}, API-CNT-15 PATCH /api/admin/v1/content/questions/{questionId}

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CNT02-002-S01 | AC-SEC-CNT02-29-04 (AC-US-CNT02-002-09): Given a question text with markup or script, when it is shown in the list or the customer quiz, then it is shown as text and does not run. | `@owasp A03 AC-SEC-CNT02-29-04  (Question text with markup or script is shown as text in the list and the quiz)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen. | 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 over the size limit), nothing saved; stored and shown as plain text; nothing runs; no template is evaluated; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CNT02-002-S02 | AC-SEC-CNT02-30-01 (AC-US-CNT02-002-10): Given a caller without the content role, when they open, save, publish or archive a question (API-CNT-13 to API-CNT-17), then the call is refused and a security-log entry is written. | `@owasp A01 AC-SEC-CNT02-30-01  (Open, save, publish and archive are refused for a caller without the content role)` | 1. Call it as a D6 customer token instead of hero-content; call the action directly although the screen hides the button.<br>2. Call it as demo-content; replace `{questionId}` in the path with an id of another tenant (D2 or D5) and with a made-up id; send a body or query field that names another tenant or dealer. | 403 FORBIDDEN and a security-log entry; 404 NOT_FOUND with no data of the other tenant (403 where the story says so); the field is ignored; nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CNT02-002-S03 | AC-SEC-CNT02-30-03 (AC-US-CNT02-002-11): Given a question id of another tenant, when it is opened or saved, then nothing is returned or changed. | `@owasp A01 AC-SEC-CNT02-30-03  (A question of another tenant is never opened or saved)` | 1. Call it as demo-content; replace `{questionId}` in the path with an id of another tenant (D2 or D5) and with a made-up id; send a body or query field that names another tenant or dealer. | 404 NOT_FOUND with no data of the other tenant (403 where the story says so); the field is ignored; nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CNT02-002-S04 | AC-SEC-CNT02-30-04 (AC-US-CNT02-002-12): Given a field of the wrong type, too long or out of range (correct option outside 1 to 3, a vehicle type not on the list), when it is sent, then the server refuses it and names the field. | `@owasp A03 AC-SEC-CNT02-30-04  (A wrong type, too long or out of range field (correct option outside 1 to 3, vehicle type)` | 1. Send a sort or filter name that is not on the list, and a page size over the limit.<br>2. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route. | 422 VALIDATION_FAILED naming the field, nothing returned; 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 over the size limit), nothing saved; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CNT02-002-S05 | AC-SEC-CNT02-30-05 (AC-US-CNT02-002-13): Given question or option text with script or markup, when it is saved and shown in the editor or in the customer quiz, then it shows as text and does not run. | `@owasp A03 AC-SEC-CNT02-30-05  (Question and option text with script or markup shows as text in the editor and the quiz)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen. | 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 over the size limit), nothing saved; stored and shown as plain text; nothing runs; no template is evaluated; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CNT02-002-S06 | AC-SEC-CNT02-30-06 (AC-US-CNT02-002-14): Given a picture with the wrong type by its content, too large, with an unsafe name or damaged, when it is uploaded, then it is refused. | `@owasp A08 AC-SEC-CNT02-30-06  (A picture with the wrong type by content, too large, unsafe name or damaged is refused)` | 1. Change one character of the signed value or payload; send a valid one a second time. | the signature check fails: 401 or 403 with the standard error; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CNT02-002-S07 | AC-SEC-CNT02-30-08 (AC-US-CNT02-002-15): Given a save that writes the question, a version and an audit entry, when one write fails, then none of them stays. | `@owasp A04 AC-SEC-CNT02-30-08  (A save of question, version and audit entry is all-or-nothing)` | 1. Force a failure in the second step of the action (stub raises) and in the permission check. | the whole action is undone or refused; a failing check refuses, never allows; no cache, mail or queue effect before the commit; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CNT02-002-S01 | pytest API | D3 Staff accounts, D4 Programme content, D6 Customers and progress states | own: hero-content | ST-CNT02-001-BE-12 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT02-002-S02 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D4 Programme content, D6 Customers and progress states | own: hero-content; wrong role: a D6 customer token; other tenant: demo-content | ST-CNT02-002-BE-09 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT02-002-S03 | pytest API | D3 Staff accounts, D2 Tenants, D4 Programme content, D6 Customers and progress states | own: hero-content; other tenant: demo-content | ST-CNT02-001-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT02-002-S04 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D4 Programme content, D6 Customers and progress states | own: hero-content | ST-CNT02-002-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT02-002-S05 | pytest API | D3 Staff accounts, D4 Programme content, D6 Customers and progress states | own: hero-content | ST-CNT02-001-BE-12 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT02-002-S06 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D9 Assistant questions and guardrail phrases | own: hero-content | ST-CNT02-002-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT02-002-S07 | pytest API | D3 Staff accounts, D4 Programme content, D6 Customers and progress states | own: hero-content | ST-CNT02-002-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CNT02-002 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | Open, save, publish and archive are refused for a caller without the content role; refusal logged | QuestionWriteController.create | ST-CNT02-002-BE-09 | AC-SEC-CNT02-30-01 | TC-CNT02-002-S02 |
| A01 | A question of another tenant is never opened or saved | QuestionRepository.findForTenant | ST-CNT02-001-BE-04 | AC-SEC-CNT02-30-03 | TC-CNT02-002-S03 |
| A03 | Question text with markup or script is shown as text in the list and the quiz | QuestionTransformer.toListItem | ST-CNT02-001-BE-12 | AC-SEC-CNT02-29-04 | TC-CNT02-002-S01 |
| A03 | A wrong type, too long or out of range field (correct option outside 1 to 3, vehicle type not on the list) is refused naming the field | QuestionOptionRules.assertOptions | ST-CNT02-002-BE-02 | AC-SEC-CNT02-30-04 | TC-CNT02-002-S04 |
| A03 | Question and option text with script or markup shows as text in the editor and the quiz | QuestionTransformer.toDetail | ST-CNT02-001-BE-12 | AC-SEC-CNT02-30-05 | TC-CNT02-002-S05 |
| A04 | A save of question, version and audit entry is all-or-nothing | QuestionService.save | ST-CNT02-002-BE-01 | AC-SEC-CNT02-30-08 | TC-CNT02-002-S07 |
| A08 | A picture with the wrong type by content, too large, unsafe name or damaged is refused | QuestionService.save | ST-CNT02-002-BE-01 | AC-SEC-CNT02-30-06 | TC-CNT02-002-S06 |

### US-CNT02-003 Platform reviews, publishes and archives a question (phase 1)

Type BE | actor Content Owner | routes: API-CNT-16 POST /api/admin/v1/content/questions/{questionId}/publish, API-CNT-17 POST /api/admin/v1/content/questions/{questionId}/archive

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CNT02-003-S01 | AC-SEC-CNT02-29-05 (AC-US-CNT02-003-11): Given a status change that is not an allowed step (for example archive of an archived question, or publish of an archived question), when it is asked, then it is refused and the status stays; a repeated request has no second effect. | `@owasp A04 AC-SEC-CNT02-29-05  (A status step that is not allowed (archive of archived, publish of archived) is refused)` | 1. Send the same action twice with the same Idempotency-Key, and once with a new key (double click, retry, replay).<br>2. Request every change of status that is not an allowed step, from each status. | the second call has no second effect and returns the first result; 409 CONFLICT, nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CNT02-003-S02 | AC-SEC-CNT02-29-06 (AC-US-CNT02-003-12): Given a question archived, published or retired, when it happens, then an audit entry with who, what, when and the tenant is written and cannot be changed afterwards. | `@owasp A09 AC-SEC-CNT02-29-06  (Archive, publish and retire write an audit entry that cannot be changed afterwards)` | 1. After the action (and after a refused call), read the audit log for the entry. | one record with who, what, when, tenant and reason; no secret or unmasked personal value; audit record: the event of the control (who, what, when, tenant). |
| TC-CNT02-003-S03 | AC-SEC-CNT02-30-01 (AC-US-CNT02-003-13): Given a caller without the content role, when they open, save, publish or archive a question (API-CNT-13 to API-CNT-17), then the call is refused and a security-log entry is written. | `@owasp A01 AC-SEC-CNT02-30-01  (Open, save, publish and archive are refused for a caller without the content role)` | 1. Call it as a D6 customer token instead of hero-content; call the action directly although the screen hides the button.<br>2. Call it as demo-content; replace `{questionId}` in the path with an id of another tenant (D2 or D5) and with a made-up id; send a body or query field that names another tenant or dealer. | 403 FORBIDDEN and a security-log entry; 404 NOT_FOUND with no data of the other tenant (403 where the story says so); the field is ignored; nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CNT02-003-S04 | AC-SEC-CNT02-30-02 (AC-US-CNT02-003-14): Given the approval of a question, when a person who is not the named approver tries it, then it is refused and logged. | `@owasp A01 AC-SEC-CNT02-30-02  (Approval by a person who is not the named approver is refused and logged)` | 1. Call it as demo-content; replace `{questionId}` in the path with an id of another tenant (D2 or D5) and with a made-up id; send a body or query field that names another tenant or dealer. | 404 NOT_FOUND with no data of the other tenant (403 where the story says so); the field is ignored; nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CNT02-003-S05 | AC-SEC-CNT02-30-07 (AC-US-CNT02-003-15): Given a publish or a save sent twice, when the second request arrives, then it has no second effect, and a status step that is not allowed is refused. | `@owasp A04 AC-SEC-CNT02-30-07  (A publish or save sent twice has no second effect)` | 1. Send the same action twice with the same Idempotency-Key, and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CNT02-003-S06 | AC-SEC-CNT02-30-09 (AC-US-CNT02-003-16): Given a question created, saved, sent for review, approved, published, retired or archived, when it happens, then an audit entry with who, what, when and the question number is written. | `@owasp A09 AC-SEC-CNT02-30-09  (Create, save, send for review, approve, publish, retire and archive write an audit entry)` | 1. After the action (and after a refused call), read the audit log for the entry. | one record with who, what, when, tenant and reason; no secret or unmasked personal value; audit record: the event of the control (who, what, when, tenant). |
| TC-CNT02-003-S07 | AC-SEC-CNT02-X-02 (AC-US-CNT02-003-17): Given the history of a question, when a past entry is changed or removed, then the change is detected. | `@owasp A09 AC-SEC-CNT02-X-02  (A past audit entry of a question that is changed or removed is detected)` | 1. After the action (and after a refused call), read the audit log for the entry. | one record with who, what, when, tenant and reason; no secret or unmasked personal value; audit record: the event of the control (who, what, when, tenant). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CNT02-003-S01 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D4 Programme content, D6 Customers and progress states | own: hero-content | ST-CNT02-003-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT02-003-S02 | pytest API | D3 Staff accounts, D2 Tenants, D4 Programme content, D6 Customers and progress states | own: hero-content | ST-CNT02-003-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT02-003-S03 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D4 Programme content, D6 Customers and progress states | own: hero-content; wrong role: a D6 customer token; other tenant: demo-content | ST-CNT02-002-BE-09 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT02-003-S04 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D4 Programme content, D6 Customers and progress states | own: hero-content; other tenant: demo-content | ST-CNT02-003-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT02-003-S05 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D4 Programme content, D6 Customers and progress states | own: hero-content | ST-CNT02-003-BE-11 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT02-003-S06 | pytest API | D3 Staff accounts, D4 Programme content, D6 Customers and progress states | own: hero-content | ST-CNT02-003-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT02-003-S07 | pytest API | D3 Staff accounts, D4 Programme content, D6 Customers and progress states | own: hero-content | ST-CNT02-002-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CNT02-003 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | Open, save, publish and archive are refused for a caller without the content role; refusal logged | QuestionWriteController.create | ST-CNT02-002-BE-09 | AC-SEC-CNT02-30-01 | TC-CNT02-003-S03 |
| A01 | Approval by a person who is not the named approver is refused and logged | ReviewStepRecorder.assertNamedApprover | ST-CNT02-003-BE-03 | AC-SEC-CNT02-30-02 | TC-CNT02-003-S04 |
| A04 | A status step that is not allowed (archive of archived, publish of archived) is refused | QuestionTransitions.table | ST-CNT02-003-BE-02 | AC-SEC-CNT02-29-05 | TC-CNT02-003-S01 |
| A04 | A publish or save sent twice has no second effect; a step not allowed is refused | QuestionStatusController.publish | ST-CNT02-003-BE-11 | AC-SEC-CNT02-30-07 | TC-CNT02-003-S05 |
| A09 | Archive, publish and retire write an audit entry that cannot be changed afterwards | QuestionLifecycleService.archive | ST-CNT02-003-BE-01 | AC-SEC-CNT02-29-06 | TC-CNT02-003-S02 |
| A09 | Create, save, send for review, approve, publish, retire and archive write an audit entry with the question number | QuestionLifecycleService.publish | ST-CNT02-003-BE-01 | AC-SEC-CNT02-30-09 | TC-CNT02-003-S06 |
| A09 | A past audit entry of a question that is changed or removed is detected | QuestionService.open | ST-CNT02-002-BE-01 | AC-SEC-CNT02-X-02 | TC-CNT02-003-S07 |

### US-CNT02-004 Platform gives the import template and checks a question file (phase 1)

Type BE | actor Content Owner | routes: API-CNT-30 POST /api/admin/v1/content/imports, API-CNT-31 GET /api/admin/v1/content/imports/{importId}, API-CNT-33 GET /api/admin/v1/content/import-template

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CNT02-004-S01 | AC-SEC-CNT02-40-01 (AC-US-CNT02-004-08): Given a caller without the content role, when they start, read or load an import or ask for the template (API-CNT-30 to API-CNT-33), then the call is refused and logged. | `@owasp A01 AC-SEC-CNT02-40-01  (Start, read, load and template are refused for a caller without the content role)` | 1. Call it as a D6 customer token instead of hero-content; call the action directly although the screen hides the button.<br>2. Call it as demo-content; replace `{importId}` in the path with an id of another tenant (D2 or D5) and with a made-up id; send a body or query field that names another tenant or dealer. | 403 FORBIDDEN and a security-log entry; 404 NOT_FOUND with no data of the other tenant (403 where the story says so); the field is ignored; nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CNT02-004-S02 | AC-SEC-CNT02-40-02 (AC-US-CNT02-004-09): Given the import id of another tenant, when it is read or loaded, then nothing is returned or changed. | `@owasp A01 AC-SEC-CNT02-40-02  (An import of another tenant is never read or loaded)` | 1. Call it as demo-content; replace `{importId}` in the path with an id of another tenant (D2 or D5) and with a made-up id; send a body or query field that names another tenant or dealer. | 404 NOT_FOUND with no data of the other tenant (403 where the story says so); the field is ignored; nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CNT02-004-S03 | AC-SEC-CNT02-40-03 (AC-US-CNT02-004-10): Given a file that is not a spreadsheet by its content, too large, has an unsafe name or is damaged, when it is sent, then it is refused with the standard error and nothing is stored. | `@owasp A08 AC-SEC-CNT02-40-03  (A file that is not a spreadsheet by content, too large, unsafe name or damaged is refused)` | 1. Change one byte of a stored file and read it. | the checksum check fails and the file is refused; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CNT02-004-S04 | AC-SEC-CNT02-40-04 (AC-US-CNT02-004-11): Given a cell that starts with a formula sign or holds a script, when it is read and later exported or shown, then it is kept as plain text and no formula or script runs. | `@owasp A03 AC-SEC-CNT02-40-04  (A cell that starts with a formula sign or holds script is kept as plain text)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen. | 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 over the size limit), nothing saved; stored and shown as plain text; nothing runs; no template is evaluated; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CNT02-004-S05 | AC-SEC-CNT02-40-05 (AC-US-CNT02-004-12): Given a zip file with pictures, when it is read, then paths that point outside the intake area, files that are too many or too large and nested zip files are refused. | `@owasp A08 AC-SEC-CNT02-40-05  (A zip entry with a path outside the intake area, too many or too large files and nested)` | 1. Change one byte of a stored file and read it. | the checksum check fails and the file is refused; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CNT02-004-S06 | AC-SEC-CNT02-40-06 (AC-US-CNT02-004-13): Given the stored spreadsheet and pictures, when they are read again, then their checksum is checked and a changed file is refused. | `@owasp A08 AC-SEC-CNT02-40-06  (The stored spreadsheet and pictures are checked against their checksum when read again)` | 1. Change one byte of a stored file and read it. | the checksum check fails and the file is refused; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CNT02-004-S07 | AC-SEC-CNT02-40-07 (AC-US-CNT02-004-14): Given a load sent twice or a check sent twice, when the second arrives, then it has no second effect. | `@owasp A04 AC-SEC-CNT02-40-07  (A check or load sent twice has no second effect)` | 1. Send the same action twice with the same Idempotency-Key, and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CNT02-004-S08 | AC-SEC-CNT02-40-10 (AC-US-CNT02-004-15): Given a file that is bigger than the limit or many files sent quickly, when they arrive, then they are limited with the standard error. | `@owasp A04 AC-SEC-CNT02-40-10  (A file over the limit or many files sent quickly are limited with the standard error)` | 1. Send a request over the stated size, page size or rate, then one just inside it. | 413 or 422 or 429 RATE_LIMITED for the first; the second is served; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CNT02-004-S01 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D9 Assistant questions and guardrail phrases | own: hero-content; wrong role: a D6 customer token; other tenant: demo-content | ST-CNT02-004-BE-10 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT02-004-S02 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D2 Tenants | own: hero-content; other tenant: demo-content | ST-CNT02-004-BE-08 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT02-004-S03 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D9 Assistant questions and guardrail phrases | own: hero-content | ST-CNT02-004-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT02-004-S04 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content | own: hero-content | ST-CNT02-004-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT02-004-S05 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D9 Assistant questions and guardrail phrases | own: hero-content | ST-CNT02-004-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT02-004-S06 | Jest unit | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D9 Assistant questions and guardrail phrases | own: hero-content | ST-CNT02-004-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT02-004-S07 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content | own: hero-content | ST-CNT02-005-BE-08 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT02-004-S08 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D7 Limits and sign-in states | own: hero-content | ST-CNT02-004-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CNT02-004 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | Start, read, load and template are refused for a caller without the content role; refusal logged | QuestionImportController.startCheck | ST-CNT02-004-BE-10 | AC-SEC-CNT02-40-01 | TC-CNT02-004-S01 |
| A01 | An import of another tenant is never read or loaded | QuestionImportRepository.findForTenant | ST-CNT02-004-BE-08 | AC-SEC-CNT02-40-02 | TC-CNT02-004-S02 |
| A03 | A cell that starts with a formula sign or holds script is kept as plain text; nothing runs when exported or shown | ImportRowReader.rows | ST-CNT02-004-BE-03 | AC-SEC-CNT02-40-04 | TC-CNT02-004-S04 |
| A04 | A check or load sent twice has no second effect | QuestionImportLoadController.load | ST-CNT02-005-BE-08 | AC-SEC-CNT02-40-07 | TC-CNT02-004-S07 |
| A04 | A file over the limit or many files sent quickly are limited with the standard error | QuestionImportService.startCheck | ST-CNT02-004-BE-01 | AC-SEC-CNT02-40-10 | TC-CNT02-004-S08 |
| A08 | A file that is not a spreadsheet by content, too large, unsafe name or damaged is refused and nothing is saved | QuestionImportService.startCheck | ST-CNT02-004-BE-01 | AC-SEC-CNT02-40-03 | TC-CNT02-004-S03 |
| A08 | A zip entry with a path outside the intake area, too many or too large files and nested zips are refused | PictureZipReader.assertSafe | ST-CNT02-004-BE-04 | AC-SEC-CNT02-40-05 | TC-CNT02-004-S05 |
| A08 | The stored spreadsheet and pictures are checked against their checksum when read again; a changed file is refused | QuestionImportChecker.check | ST-CNT02-004-BE-02 | AC-SEC-CNT02-40-06 | TC-CNT02-004-S06 |

### US-CNT02-005 Platform loads a checked question file as drafts (phase 1)

Type BE | actor Content Owner | routes: API-CNT-32 POST /api/admin/v1/content/imports/{importId}/load

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CNT02-005-S01 | AC-SEC-CNT02-40-01 (AC-US-CNT02-005-09): Given a caller without the content role, when they start, read or load an import or ask for the template (API-CNT-30 to API-CNT-33), then the call is refused and logged. | `@owasp A01 AC-SEC-CNT02-40-01  (Start, read, load and template are refused for a caller without the content role)` | 1. Call it as a D6 customer token instead of hero-content; call the action directly although the screen hides the button.<br>2. Call it as demo-content; replace `{importId}` in the path with an id of another tenant (D2 or D5) and with a made-up id; send a body or query field that names another tenant or dealer. | 403 FORBIDDEN and a security-log entry; 404 NOT_FOUND with no data of the other tenant (403 where the story says so); the field is ignored; nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CNT02-005-S02 | AC-SEC-CNT02-40-07 (AC-US-CNT02-005-10): Given a load sent twice or a check sent twice, when the second arrives, then it has no second effect. | `@owasp A04 AC-SEC-CNT02-40-07  (A check or load sent twice has no second effect)` | 1. Send the same action twice with the same Idempotency-Key, and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CNT02-005-S03 | AC-SEC-CNT02-40-08 (AC-US-CNT02-005-11): Given a load of many rows, when one write fails, then every earlier write of that load is undone. | `@owasp A04 AC-SEC-CNT02-40-08  (When one write of a load fails, every earlier write of that load is undone)` | 1. Force a failure in the second step of the action (stub raises) and in the permission check. | the whole action is undone or refused; a failing check refuses, never allows; no cache, mail or queue effect before the commit; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CNT02-005-S04 | AC-SEC-CNT02-40-09 (AC-US-CNT02-005-12): Given an import started, loaded or refused, when it happens, then an audit entry with who, when, the file name, the counts and the result is written. | `@owasp A09 AC-SEC-CNT02-40-09  (An import started, loaded or refused writes an audit entry with who, when, file name)` | 1. After the action (and after a refused call), read the audit log for the entry. | one record with who, what, when, tenant and reason; no secret or unmasked personal value; audit record: the event of the control (who, what, when, tenant). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CNT02-005-S01 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D9 Assistant questions and guardrail phrases | own: hero-content; wrong role: a D6 customer token; other tenant: demo-content | ST-CNT02-004-BE-10 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT02-005-S02 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D6 Customers and progress states | own: hero-content | ST-CNT02-005-BE-08 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT02-005-S03 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D6 Customers and progress states | own: hero-content | ST-CNT02-005-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CNT02-005-S04 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D9 Assistant questions and guardrail phrases | own: hero-content | ST-CNT02-005-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CNT02-005 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | Start, read, load and template are refused for a caller without the content role; refusal logged | QuestionImportController.startCheck | ST-CNT02-004-BE-10 | AC-SEC-CNT02-40-01 | TC-CNT02-005-S01 |
| A04 | A check or load sent twice has no second effect | QuestionImportLoadController.load | ST-CNT02-005-BE-08 | AC-SEC-CNT02-40-07 | TC-CNT02-005-S02 |
| A04 | When one write of a load fails, every earlier write of that load is undone | QuestionImportLoader.load | ST-CNT02-005-BE-01 | AC-SEC-CNT02-40-08 | TC-CNT02-005-S03 |
| A09 | An import started, loaded or refused writes an audit entry with who, when, file name, counts and result | QuestionImportLoader.finish | ST-CNT02-005-BE-01 | AC-SEC-CNT02-40-09 | TC-CNT02-005-S04 |

## 3. Controls with no case (N/A)

A control marked N/A in the baseline or in the LLD gets no case; the reason is kept so a reviewer can disagree.

| Code | Where marked | Control | Reason |
|---|---|---|---|
| A02 | LLD EPIC-CNT-02 | Protection of sensitive data and secrets | questions, options and imports hold no personal data, password or key; encryption and the key service are platform settings (LLD-EPIC-PLT-01) |
| A05 | LLD EPIC-CNT-02 | Secure configuration | this epic adds no setting of its own; file kinds, sizes and the zip limits are read from the storage settings of EPIC-CNT-01 (`StorageConfig`) |
| A06 | LLD EPIC-CNT-02 | Libraries and their versions | no library of its own is added; the spreadsheet reader is the platform `PlainDataReader`; dependency audit is a build gate of LLD-EPIC-PLT-01 |
| A07 | LLD EPIC-CNT-02 | Sign-in, session, passwords | no sign-in, session or password code; the epic receives the signed-in staff session (EPIC-STF-01) |
| A10 | LLD EPIC-CNT-02 | Calls to other addresses made on a user's behalf | no operation fetches an address given by a user; the spreadsheet and the zip come from the file store by file id |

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

Routes of the epic: 10 HTTP routes owned

| Route | Method and path | Public | In the path | In the query | In the body | Header | Hostile strings sent |
|---|---|---|---|---|---|---|---|
| API-CNT-12 | GET /api/admin/v1/content/questions | no | an extra segment | limit, cursor, search, status, topic, language, vehicleType, picture, missing, late, number, sort | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| API-CNT-13 | POST /api/admin/v1/content/questions | no | an extra segment | a made-up parameter | number, text, options, correct, pictureFileId, vehicleType, topic, reason, readingNote | Idempotency-Key | H1 to H6 in each place |
| API-CNT-14 | GET /api/admin/v1/content/questions/{questionId} | no | questionId | a made-up parameter | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| API-CNT-15 | PATCH /api/admin/v1/content/questions/{questionId} | no | questionId | a made-up parameter | baseVersion, fields, status | Idempotency-Key | H1 to H6 in each place |
| API-CNT-16 | POST /api/admin/v1/content/questions/{questionId}/publish | no | questionId | a made-up parameter | baseVersion | Idempotency-Key | H1 to H6 in each place |
| API-CNT-17 | POST /api/admin/v1/content/questions/{questionId}/archive | no | questionId | a made-up parameter | a made-up field | Idempotency-Key | H1 to H6 in each place |
| API-CNT-30 | POST /api/admin/v1/content/imports | no | an extra segment | a made-up parameter | spreadsheetFileId, picturesZipFileId, language | Idempotency-Key | H1 to H6 in each place |
| API-CNT-31 | GET /api/admin/v1/content/imports/{importId} | no | importId | a made-up parameter | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| API-CNT-32 | POST /api/admin/v1/content/imports/{importId}/load | no | importId | a made-up parameter | repeats | Idempotency-Key | H1 to H6 in each place |
| API-CNT-33 | GET /api/admin/v1/content/import-template | no | an extra segment | a made-up parameter | none sent; a body is ignored or refused | - | H1 to H6 in each place |

Company and tenant scope manifest: every route with an identifier in the path, the scope rule, and the case that proves the limit.

| Route | Identifier in the path | Scope rule | Proving case or reason |
|---|---|---|---|
| API-CNT-14 GET /api/admin/v1/content/questions/{questionId} | questionId | Tenant filter from the token (row-level security); an id of another tenant answers as not found | TC-CNT02-002-S03 |
| API-CNT-15 PATCH /api/admin/v1/content/questions/{questionId} | questionId | Tenant filter from the token (row-level security); an id of another tenant answers as not found | TC-CNT02-002-S03 |
| API-CNT-16 POST /api/admin/v1/content/questions/{questionId}/publish | questionId | Tenant filter from the token (row-level security); an id of another tenant answers as not found | TC-CNT02-003-S03 |
| API-CNT-17 POST /api/admin/v1/content/questions/{questionId}/archive | questionId | Tenant filter from the token (row-level security); an id of another tenant answers as not found | TC-CNT02-003-S03 |
| API-CNT-31 GET /api/admin/v1/content/imports/{importId} | importId | Tenant filter from the token (row-level security); an id of another tenant answers as not found | TC-CNT02-004-S02 |
| API-CNT-32 POST /api/admin/v1/content/imports/{importId}/load | importId | Tenant filter from the token (row-level security); an id of another tenant answers as not found | TC-CNT02-005-S01 |

## 5. Authentication status matrix

Not needed: the epic has no path that signs a user in, renews a session or sets a password. The authentication matrices are in the epics that have such paths (EPIC-STF-01, EPIC-CUS-01, EPIC-CUS-02).

## 6. Real-environment skips

A control that needs the real environment (headers behind the load balancer, certificates, container user, alarms, stored-data settings) runs there; outside it the test is skipped by name and the owner answers for it. Controls proved only by a build step run in the pipeline and are skipped by name outside it.

None: every case of the epic runs in the unit or integration run.

## 7. Sources and checks

Sources: the stories file of the epic (criteria, OWASP map, contracts), the trace file, the OWASP control table of the LLD, the secure-coding baseline, the test-data index, the contract files, the SUBTASKS documents. The functional document and the trace are not changed.

Checks run by the build: every S id of the trace appears once and no other id appears; every control row of the LLD for a story with a case is carried by a case; every OWASP code the LLD claims has a case or an N/A reason. Cases whose LLD row was matched by criterion only (not by story): 0; cases with no card in the LLD: 0.
