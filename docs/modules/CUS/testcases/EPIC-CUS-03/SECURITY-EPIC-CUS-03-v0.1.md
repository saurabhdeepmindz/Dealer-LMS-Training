# Security test cases - EPIC-CUS-03 Learning: home, stages and lesson tips (v0.1)

Colours: black text is stated; text marked (suggested) is a project suggestion for the team to confirm.

[TOC]

## 1. Purpose and how to read

This document gives, for every security case (letter S) of the epic, the criterion `AC-SEC`, the control the low-level design names, the internal OWASP tag, the abuse steps, the expected answer, the test layer, the data set and account, the sub-task card and where the case must run. The case ids are exactly the ids of the trace file of the epic; no id is added. It is generated from the stories file, the trace, the LLD control table, the test-data index, the baseline and the contracts; do not edit it by hand.

The OWASP codes (A01 to A10, 2021 list) are internal tags that trace each control to its test. This document is not an OWASP compliance claim, a certification or a penetration test (VAPT).

| Item | Value |
|---|---|
| Epic | EPIC-CUS-03 Learning: home, stages and lesson tips |
| Security cases (S) | 38 in 11 stories |
| Cases by OWASP tag | A01 11, A02 7, A03 6, A04 10, A05 1, A07 1, A08 1, A09 1 |
| Cases by layer | Jest unit 2, Playwright 9, pytest API 27 |
| Cases that need the real environment or the pipeline | 1 (named skips with owners in section 6) |
| Controls with no case (N/A in the LLD or the baseline) | 2 (reasons in section 3) |
| Routes in the sweep | 4 |
| Authentication status matrix | not needed: the epic has no sign-in, session renewal or password path |

Layers. pytest API: a call to the route of the test application. Jest unit: a unit test of a back-end class (hash, mask, signature, allow-list). Playwright and Vitest component: a screen test in a real browser, or a component test, for a front-end story. Pipeline scan, Configuration check and Review record: controls of the baseline that are proved by a build step, a setting or a written record.

Tag. Every automated test carries `// @owasp <A-code> <AC-SEC id>  (<control>)` so the OWASP check can trace it; the tag is shown in the third column.

## 2. Security cases by story

### US-CUS03-001 Platform serves the programme: stages, parts and order, the same for every customer

Type BE | actor Customer | routes: API-PRG-01 GET /api/customer/v1/programme

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS03-001-S01 | AC-SEC-CUS-05-01 (AC-US-CUS03-001-04): Given a request for the programme or the progress without a valid session, when it reaches the server, then it is refused with the standard error and a security-log entry is written; no stage or progress is returned. | `@owasp A01 AC-SEC-CUS-05-01  (Programme read refused without a valid session)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed. | 401 UNAUTHORIZED and a security-log entry; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS03-001-S02 | AC-SEC-CUS-05-02 (AC-US-CUS03-001-05): Given a signed-in customer, when they change an identifier in a request to read another customer's progress or another tenant's programme, then nothing of the other record is returned. | `@owasp A01 AC-SEC-CUS-05-02  (Tenant and customer come from the session, never from a request value)` | 1. Call it as the D6 customer of another tenant; send a body or query field that names another tenant or dealer. | 404 NOT_FOUND with no data of the other tenant (403 where the story says so); the field is ignored; nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS03-001-S03 | AC-SEC-CUS-05-06 (AC-US-CUS03-001-06): Given the permission or tenant-setting lookup fails inside the server, when the home screen data is requested, then the request is refused and no stage is shown as open by default. | `@owasp A04 AC-SEC-CUS-05-06  (A failed lookup refuses)` | 1. Force a failure in the second step of the action (stub raises) and in the permission check. | the whole action is undone or refused; a failing check refuses, never allows; no cache, mail or queue effect before the commit; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS03-001-S04 | AC-SEC-CUS-03-X-01 (AC-US-CUS03-001-07): Given a stage or lesson list that grows, when the list is requested, then page size and sort are limited to the contract's allowed values. | `@owasp A04 AC-SEC-CUS-03-X-01  (Page size and sort limited to the contract's values)` | 1. Request every change of status that is not an allowed step, from each status.<br>2. Send a request over the stated size, page size or rate, then one just inside it. | 409 CONFLICT, nothing changed; 413 or 422 or 429 RATE_LIMITED for the first; the second is served; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS03-001-S05 | AC-SEC-CUS-03-X-02 (AC-US-CUS03-001-08): Given a failure on any programme call, when the server answers, then the body is the standard failure body without stack, query or library names. | `@owasp A05 AC-SEC-CUS-03-X-02  (Failure answers with the standard body, no stack or library name)` | 1. Force an error (a thrown error, an unknown route, a wrong method) and read the body; ask for the documentation page. | the standard error body only; no stack, setting or library name; the documentation page answers 404 outside the test environment; evidence: the scan or read result; no stack, query or library name in any answer; audit record: none beyond the request log. |
| TC-CUS03-001-S06 | AC-SEC-CUS-03-X-03 (AC-US-CUS03-001-09): Given the programme definition is the same for every customer of a tenant, when it is cached by version and ETag, then no customer state is inside it. | `@owasp A01 AC-SEC-CUS-03-X-03  (The cached programme holds no customer state)` | 1. Call the route as a caller who must be refused (no session, wrong role, other tenant) and with hostile input. | refused with the standard error and a security-log entry; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS03-001-S01 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D2 Tenants | own: a D6 customer in tenant Hero (own session) | ST-CUS03-001-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS03-001-S02 | pytest API | D6 Customers and progress states, D7 Limits and sign-in states, D2 Tenants, D4 Programme content | own: a D6 customer in tenant Hero (own session); other tenant: the D6 customer of another tenant | ST-CUS03-001-BE-05 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS03-001-S03 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D2 Tenants | own: a D6 customer in tenant Hero (own session) | ST-CUS03-001-BE-05 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS03-001-S04 | pytest API | D6 Customers and progress states, D7 Limits and sign-in states, D2 Tenants, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS03-001-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS03-001-S05 | pytest API | D6 Customers and progress states, D7 Limits and sign-in states, D2 Tenants, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS03-001-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS03-001-S06 | pytest API | D6 Customers and progress states, D7 Limits and sign-in states, D2 Tenants, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS03-001-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS03-001 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | The cached programme holds no customer state | ProgrammeTransformer.toResponse | ST-CUS03-001-BE-04 | AC-SEC-CUS-03-X-03 | TC-CUS03-001-S06 |
| A01 | Programme read refused without a valid session; refusal is logged | ProgrammeController.getProgramme | ST-CUS03-001-BE-01 | AC-SEC-CUS-05-01 | TC-CUS03-001-S01 |
| A01 | Tenant and customer come from the session, never from a request value | ProgrammeDefinitionService.read | ST-CUS03-001-BE-05 | AC-SEC-CUS-05-02 | TC-CUS03-001-S02 |
| A04 | Page size and sort limited to the contract's values | ProgrammeController.getProgramme | ST-CUS03-001-BE-01 | AC-SEC-CUS-03-X-01 | TC-CUS03-001-S04 |
| A04 | A failed lookup refuses; no stage is open by default | ProgrammeDefinitionService.read | ST-CUS03-001-BE-05 | AC-SEC-CUS-05-06 | TC-CUS03-001-S03 |
| A05 | Failure answers with the standard body, no stack or library name | ProgrammeController.getProgramme | ST-CUS03-001-BE-01 | AC-SEC-CUS-03-X-02 | TC-CUS03-001-S05 |

### US-CUS03-002 Platform works out each stage's state, the next step and the unlock order

Type BE | actor Customer | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS03-002-S01 | AC-SEC-CUS-05-03 (AC-US-CUS03-002-13): Given a stage that is locked for this customer, when the customer's app calls the stage or its lessons directly on the API, then the server refuses it, because the lock is not only a screen rule. | `@owasp A01 AC-SEC-CUS-05-03  (A locked stage is refused on a direct call: the lock is a server rule)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed. | 401 UNAUTHORIZED and a security-log entry; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS03-002-S02 | AC-SEC-CUS-05-05 (AC-US-CUS03-002-14): Given the progress response, when it is read, then it carries no mobile number and no other personal field, and the response tells browsers and proxies not to store it. | `@owasp A02 AC-SEC-CUS-05-05  (Stage state carries no personal field)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value. | the plain value is in none of them; the stored form is a hash or cipher text and the response shows a masked form or nothing; evidence: the scan or read result; no stack, query or library name in any answer; audit record: none beyond the request log. |
| TC-CUS03-002-S03 | AC-SEC-CUS-05-06 (AC-US-CUS03-002-15): Given the permission or tenant-setting lookup fails inside the server, when the home screen data is requested, then the request is refused and no stage is shown as open by default. | `@owasp A04 AC-SEC-CUS-05-06  (A failed setting or permission lookup refuses (fail closed))` | 1. Force a failure in the second step of the action (stub raises) and in the permission check. | the whole action is undone or refused; a failing check refuses, never allows; no cache, mail or queue effect before the commit; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS03-002-S04 | AC-SEC-CUS-05-07 (AC-US-CUS03-002-16): Given a customer idle for 90 seconds, when the 20-second notice passes, then the session ends and the next request is refused. | `@owasp A07 AC-SEC-CUS-05-07  (An idle session ends and the next programme call is refused)` | 1. Use a value after sign-out, after the idle time and after the longest time; send two refresh calls with one value at the same moment; read the cookie flags. | 401 UNAUTHORIZED for each; exactly one refresh succeeds and a reuse ends the session family; the cookie is secure, http-only and same-site; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS03-002-S01 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS03-002-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS03-002-S02 | pytest API | D6 Customers and progress states, D7 Limits and sign-in states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS03-002-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS03-002-S03 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D2 Tenants | own: a D6 customer in tenant Hero (own session) | ST-CUS03-002-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS03-002-S04 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS03-002-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS03-002 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | A locked stage is refused on a direct call: the lock is a server rule | StageUnlockPolicy.assertOpen | ST-CUS03-002-BE-02 | AC-SEC-CUS-05-03 | TC-CUS03-002-S01 |
| A02 | Stage state carries no personal field; browsers store nothing | StageProgressService.statesFor | ST-CUS03-002-BE-01 | AC-SEC-CUS-05-05 | TC-CUS03-002-S02 |
| A04 | A failed setting or permission lookup refuses (fail closed) | StageUnlockPolicy.isOpen | ST-CUS03-002-BE-02 | AC-SEC-CUS-05-06 | TC-CUS03-002-S03 |
| A07 | An idle session ends and the next programme call is refused | StageProgressService.statesFor | ST-CUS03-002-BE-01 | AC-SEC-CUS-05-07 | TC-CUS03-002-S04 |

### US-CUS03-003 Platform serves a lesson with its tips, pictures and clips in the customer's language

Type BE | actor Customer | routes: API-PRG-03 GET /api/customer/v1/programme/lessons/{lessonId}

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS03-003-S01 | AC-SEC-CUS-06-01 (AC-US-CUS03-003-16): Given a customer who has not unlocked this stage, when they request the lesson by its identifier (API-PRG-03), then the server refuses it and returns no tip content. | `@owasp A01 AC-SEC-CUS-06-01  (A lesson of a stage that is not unlocked is refused with no tip content)` | 1. Call it as the D6 customer of another tenant; replace `{lessonId}` in the path with an id of another tenant (D2 or D5) and with a made-up id; send a body or query field that names another tenant or dealer. | 404 NOT_FOUND with no data of the other tenant (403 where the story says so); the field is ignored; nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS03-003-S02 | AC-SEC-CUS-06-02 (AC-US-CUS03-003-17): Given a lesson identifier that belongs to another tenant, when a signed-in customer requests it, then the server returns not found and the content is not returned. | `@owasp A01 AC-SEC-CUS-06-02  (A lesson id of another tenant answers not found)` | 1. Call it as the D6 customer of another tenant; replace `{lessonId}` in the path with an id of another tenant (D2 or D5) and with a made-up id; send a body or query field that names another tenant or dealer. | 404 NOT_FOUND with no data of the other tenant (403 where the story says so); the field is ignored; nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS03-003-S03 | AC-SEC-CUS-06-07 (AC-US-CUS03-003-18): Given a picture or clip address, when it is used after its time limit, then the file is not served; and when a stored file's checksum has changed, then the file is refused. | `@owasp A08 AC-SEC-CUS-06-07  (A used-up address is not served)` | 1. Change one byte of a stored file and read it. | the checksum check fails and the file is refused; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS03-003-S04 | AC-SEC-CUS-07-05 (AC-US-CUS03-003-19): Given a locked stage, when the Education lesson is requested directly, then it is refused. | `@owasp A01 AC-SEC-CUS-07-05  (A locked Education lesson is refused when requested directly)` | 1. Call it as the D6 customer of another tenant; replace `{lessonId}` in the path with an id of another tenant (D2 or D5) and with a made-up id; send a body or query field that names another tenant or dealer. | 404 NOT_FOUND with no data of the other tenant (403 where the story says so); the field is ignored; nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS03-003-S05 | AC-SEC-CUS-03-X-04 (AC-US-CUS03-003-20): Given a customer's progress and a vehicle model, when the tenant retention rule is set (Q-009), then no new personal data field is added by this epic: only the stage and lesson state, the vehicle model and the language are kept. | `@owasp A02 AC-SEC-CUS-03-X-04  (No new personal data field is added)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value.<br>2. Read the same record as a caller of another tenant. | the plain value is in none of them; the stored form is a hash or cipher text and the response shows a masked form or nothing; 404 NOT_FOUND, no data of the other tenant; evidence: the scan or read result; no stack, query or library name in any answer; audit record: none beyond the request log. |
| TC-CUS03-003-S06 | AC-SEC-CUS-03-X-05 (AC-US-CUS03-003-21): Given the family story and the reaction-time test, when they run, then no child data and no reaction time is written to any log. | `@owasp A02 AC-SEC-CUS-03-X-05  (No child data and no reaction time in any log)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value.<br>2. Read the same record as a caller of another tenant. | the plain value is in none of them; the stored form is a hash or cipher text and the response shows a masked form or nothing; 404 NOT_FOUND, no data of the other tenant; evidence: the scan or read result; no stack, query or library name in any answer; audit record: none beyond the request log. |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS03-003-S01 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D4 Programme content, D2 Tenants | own: a D6 customer in tenant Hero (own session); other tenant: the D6 customer of another tenant | ST-CUS03-003-BE-05 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS03-003-S02 | pytest API | D6 Customers and progress states, D2 Tenants, D4 Programme content | own: a D6 customer in tenant Hero (own session); other tenant: the D6 customer of another tenant | ST-CUS03-003-BE-05 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS03-003-S03 | Jest unit | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS03-003-BE-07 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS03-003-S04 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D4 Programme content | own: a D6 customer in tenant Hero (own session); other tenant: the D6 customer of another tenant | ST-CUS03-003-BE-05 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS03-003-S05 | pytest API | D6 Customers and progress states, D2 Tenants, D1 Platform masters, D4 Programme content | own: a D6 customer in tenant Hero (own session); other tenant: the D6 customer of another tenant | ST-CUS03-003-BE-06 | Real environment (test or staging) only. Outside it: named skip `needs-alarms-log-store-and-retention`, owner Delivery lead |
| TC-CUS03-003-S06 | pytest API | D6 Customers and progress states, D4 Programme content, D2 Tenants | own: a D6 customer in tenant Hero (own session); other tenant: the D6 customer of another tenant | ST-CUS03-003-BE-05 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS03-003 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | A lesson of a stage that is not unlocked is refused with no tip content | LessonOpenService.open | ST-CUS03-003-BE-05 | AC-SEC-CUS-06-01 | TC-CUS03-003-S01 |
| A01 | A lesson id of another tenant answers not found | LessonOpenService.open | ST-CUS03-003-BE-05 | AC-SEC-CUS-06-02 | TC-CUS03-003-S02 |
| A01 | A locked Education lesson is refused when requested directly | LessonOpenService.open | ST-CUS03-003-BE-05 | AC-SEC-CUS-07-05 | TC-CUS03-003-S04 |
| A02 | No new personal data field is added; only stage, lesson state, model and language are kept | LessonContentReader.readForLanguage | ST-CUS03-003-BE-06 | AC-SEC-CUS-03-X-04 | TC-CUS03-003-S05 |
| A02 | No child data and no reaction time in any log | LessonOpenService.open | ST-CUS03-003-BE-05 | AC-SEC-CUS-03-X-05 | TC-CUS03-003-S06 |
| A08 | A used-up address is not served; a changed file is refused | LessonMediaAddressResolver.resolve | ST-CUS03-003-BE-07 | AC-SEC-CUS-06-07 | TC-CUS03-003-S03 |

### US-CUS03-004 Platform keeps a skipped tip 'not seen' and completes a stage only when every tip is seen

Type BE | actor Customer | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS03-004-S01 | AC-SEC-CUS-06-03 (AC-US-CUS03-004-11): Given a progress save with a wrong state or a tip number outside the lesson (API-PRG-04 (US-CUS02-005)), when it is sent, then the server refuses it with the standard error naming the field and nothing is saved. | `@owasp A03 AC-SEC-CUS-06-03  (A wrong state or a tip number outside the lesson is refused naming the field)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 over the size limit), nothing saved; refused or stored as plain text; no header or log line is split; no query changes; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS03-004-S02 | AC-SEC-CUS-06-05 (AC-US-CUS03-004-12): Given a progress save sent twice (double tap or retry), when the second arrives, then it has no second effect and the customer moves one tip only. | `@owasp A04 AC-SEC-CUS-06-05  (A repeated save has no second effect)` | 1. Send the same action twice with the same Idempotency-Key, and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS03-004-S03 | AC-SEC-CUS-06-06 (AC-US-CUS03-004-13): Given a tip already seen, when a save tries to change it to an invalid state, then it is refused and the state is unchanged. | `@owasp A04 AC-SEC-CUS-06-06  (A seen tip cannot be changed to an invalid state)` | 1. Request every change of status that is not an allowed step, from each status. | 409 CONFLICT, nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS03-004-S04 | AC-SEC-CUS-06-08 (AC-US-CUS03-004-14): Given repeated progress saves beyond the stated rate from one customer, when the limit is passed, then they are limited with the standard error. | `@owasp A04 AC-SEC-CUS-06-08  (Saves above the stated rate are limited)` | 1. Send the same action twice with the same Idempotency-Key, and once with a new key (double click, retry, replay).<br>2. Send a request over the stated size, page size or rate, then one just inside it. | the second call has no second effect and returns the first result; 413 or 422 or 429 RATE_LIMITED for the first; the second is served; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS03-004-S01 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS03-004-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS03-004-S02 | pytest API | D6 Customers and progress states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS03-004-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS03-004-S03 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS03-004-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS03-004-S04 | pytest API | D6 Customers and progress states, D7 Limits and sign-in states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS03-004-BE-07 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS03-004 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A03 | A wrong state or a tip number outside the lesson is refused naming the field | TipStepPolicy.assertStep | ST-CUS03-004-BE-03 | AC-SEC-CUS-06-03 | TC-CUS03-004-S01 |
| A04 | A repeated save has no second effect | LessonProgressService.applyStep | ST-CUS03-004-BE-01 | AC-SEC-CUS-06-05 | TC-CUS03-004-S02 |
| A04 | A seen tip cannot be changed to an invalid state | LessonProgressService.applyStep | ST-CUS03-004-BE-01 | AC-SEC-CUS-06-06 | TC-CUS03-004-S03 |
| A04 | Saves above the stated rate are limited | LearningLimits.saveRule | ST-CUS03-004-BE-07 | AC-SEC-CUS-06-08 | TC-CUS03-004-S04 |

### US-CUS03-005 Platform lists the vehicle models and gives general tips for a model not covered

Type BE | actor Customer | routes: API-PRG-05 GET /api/customer/v1/programme/vehicle-models

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS03-005-S01 | AC-SEC-CUS-07-01 (AC-US-CUS03-005-07): Given a model identifier that is not in the tenant's list, when it is sent with a save or a picker choice, then the server refuses it with the standard error and nothing is saved. | `@owasp A03 AC-SEC-CUS-07-01  (A model id not in the tenant's list is refused and nothing is saved)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 over the size limit), nothing saved; refused or stored as plain text; no header or log line is split; no query changes; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS03-005-S02 | AC-SEC-CUS-07-02 (AC-US-CUS03-005-08): Given the vehicle model of a customer, when the response or a log line is produced, then it holds the model only and no other personal field. | `@owasp A02 AC-SEC-CUS-07-02  (Only the model is returned or logged, no other personal field)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value. | the plain value is in none of them; the stored form is a hash or cipher text and the response shows a masked form or nothing; evidence: the scan or read result; no stack, query or library name in any answer; audit record: none beyond the request log. |
| TC-CUS03-005-S03 | AC-SEC-CUS-07-03 (AC-US-CUS03-005-09): Given the vehicle-model list is requested with a page size or filter that is not allowed (API-PRG-05), when it is sent, then it is refused. | `@owasp A04 AC-SEC-CUS-07-03  (A page size or filter that is not allowed is refused)` | 1. Request every change of status that is not an allowed step, from each status.<br>2. Send a request over the stated size, page size or rate, then one just inside it. | 409 CONFLICT, nothing changed; 413 or 422 or 429 RATE_LIMITED for the first; the second is served; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS03-005-S01 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D2 Tenants, D1 Platform masters | own: a D6 customer in tenant Hero (own session) | ST-CUS03-005-BE-05 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS03-005-S02 | pytest API | D6 Customers and progress states, D2 Tenants, D1 Platform masters, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS03-005-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS03-005-S03 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D2 Tenants, D1 Platform masters | own: a D6 customer in tenant Hero (own session) | ST-CUS03-005-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS03-005 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A02 | Only the model is returned or logged, no other personal field | VehicleModelTransformer.toResponse | ST-CUS03-005-BE-04 | AC-SEC-CUS-07-02 | TC-CUS03-005-S02 |
| A03 | A model id not in the tenant's list is refused and nothing is saved | VehicleModelCatalogue.resolve | ST-CUS03-005-BE-05 | AC-SEC-CUS-07-01 | TC-CUS03-005-S01 |
| A04 | A page size or filter that is not allowed is refused | VehicleModelController.list | ST-CUS03-005-BE-01 | AC-SEC-CUS-07-03 | TC-CUS03-005-S03 |

### US-CUS03-006 Platform tells what a finished stage means and opens the next one

Type BE | actor Customer | routes: API-PRG-06 GET /api/customer/v1/programme/stages/{stageId}/completion

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS03-006-S01 | AC-SEC-CUS-08-01 (AC-US-CUS03-006-11): Given a stage-complete request for a stage the customer has not completed (API-PRG-06), when it is sent, then the server returns no completion and no next stage is opened. | `@owasp A04 AC-SEC-CUS-08-01  (A stage not completed returns no completion and opens no next stage)` | 1. Send the action twice and out of order; make one step fail on purpose. | no second effect; the failure leaves the data as it was; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS03-006-S02 | AC-SEC-CUS-08-02 (AC-US-CUS03-006-12): Given a stage-complete request for another customer's progress or another tenant's stage, when it is sent, then nothing is returned. | `@owasp A01 AC-SEC-CUS-08-02  (Another customer's progress or another tenant's stage returns nothing)` | 1. Call it as the D6 customer of another tenant; replace `{stageId}` in the path with an id of another tenant (D2 or D5) and with a made-up id; send a body or query field that names another tenant or dealer. | 404 NOT_FOUND with no data of the other tenant (403 where the story says so); the field is ignored; nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS03-006-S03 | AC-SEC-CUS-08-03 (AC-US-CUS03-006-13): Given a stage becomes complete and the next stage opens, when a database step fails, then neither the completion nor the unlock is saved and the customer receives the standard error. | `@owasp A04 AC-SEC-CUS-08-03  (Completion and unlock are saved together or not at all)` | 1. Force a failure in the second step of the action (stub raises) and in the permission check. | the whole action is undone or refused; a failing check refuses, never allows; no cache, mail or queue effect before the commit; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS03-006-S04 | AC-SEC-CUS-08-04 (AC-US-CUS03-006-14): Given a stage is completed, when the completion is saved, then an entry with who, what, when and result is written to the audit log. | `@owasp A09 AC-SEC-CUS-08-04  (A completed stage writes an audit entry with who, what, when and result)` | 1. After the action (and after a refused call), read the audit log for the entry. | one record with who, what, when, tenant and reason; no secret or unmasked personal value; audit record: the event of the control (who, what, when, tenant). |
| TC-CUS03-006-S05 | AC-SEC-CUS-08-05 (AC-US-CUS03-006-15): Given the customer's name on the guide message, when it is logged or sent in a response, then it appears only where the screen needs it and is masked in logs. | `@owasp A02 AC-SEC-CUS-08-05  (The customer's name is returned only where the screen needs it and masked in logs)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value.<br>2. Read the same record as a caller of another tenant. | the plain value is in none of them; the stored form is a hash or cipher text and the response shows a masked form or nothing; 404 NOT_FOUND, no data of the other tenant; evidence: the scan or read result; no stack, query or library name in any answer; audit record: none beyond the request log. |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS03-006-S01 | pytest API | D6 Customers and progress states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS03-006-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS03-006-S02 | pytest API | D6 Customers and progress states, D2 Tenants, D4 Programme content | own: a D6 customer in tenant Hero (own session); other tenant: the D6 customer of another tenant | ST-CUS03-006-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS03-006-S03 | pytest API | D6 Customers and progress states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS03-006-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS03-006-S04 | pytest API | D6 Customers and progress states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS03-006-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS03-006-S05 | Jest unit | D6 Customers and progress states, D4 Programme content, D2 Tenants | own: a D6 customer in tenant Hero (own session); other tenant: the D6 customer of another tenant | ST-CUS03-006-BE-05 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS03-006 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | Another customer's progress or another tenant's stage returns nothing | StageCompletionController.getCompletion | ST-CUS03-006-BE-01 | AC-SEC-CUS-08-02 | TC-CUS03-006-S02 |
| A02 | The customer's name is returned only where the screen needs it and masked in logs | StageSummaryBuilder.build | ST-CUS03-006-BE-05 | AC-SEC-CUS-08-05 | TC-CUS03-006-S05 |
| A04 | A stage not completed returns no completion and opens no next stage | StageCompletionService.complete | ST-CUS03-006-BE-04 | AC-SEC-CUS-08-01 | TC-CUS03-006-S01 |
| A04 | Completion and unlock are saved together or not at all | StageCompletionService.complete | ST-CUS03-006-BE-04 | AC-SEC-CUS-08-03 | TC-CUS03-006-S03 |
| A09 | A completed stage writes an audit entry with who, what, when and result | StageCompletionService.complete | ST-CUS03-006-BE-04 | AC-SEC-CUS-08-04 | TC-CUS03-006-S04 |

### US-CUS03-007 Platform keeps later-phase modules switched off in the MVP and ready for later

Type BE | actor Tenant administrator | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS03-007-S01 | AC-SEC-CUS-03-X-05 (AC-US-CUS03-007-09): Given the family story and the reaction-time test, when they run, then no child data and no reaction time is written to any log. | `@owasp A02 AC-SEC-CUS-03-X-05  (No child data and no reaction time reach a log)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value. | the plain value is in none of them; the stored form is a hash or cipher text and the response shows a masked form or nothing; evidence: the scan or read result; no stack, query or library name in any answer; audit record: none beyond the request log. |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS03-007-S01 | pytest API | D3 Staff accounts, D2 Tenants, D4 Programme content | own: hero-admin | ST-CUS03-007-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS03-007 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A02 | No child data and no reaction time reach a log | ModuleSwitchPolicy.filterOn | ST-CUS03-007-BE-01 | AC-SEC-CUS-03-X-05 | TC-CUS03-007-S01 |

### US-CUS03-008 Customer sees the home screen with the stages and the next step

Type FE | actor Customer | routes: API-PRG-01 GET /api/customer/v1/programme

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS03-008-S01 | AC-SEC-CUS-05-03 (AC-US-CUS03-008-17): Given a stage locked for the customer, when the customer reaches it by a link or a changed identifier, then the server's refusal is shown as the home screen and no tip content is shown. | `@owasp A01 AC-SEC-CUS-05-03  (A locked stage reached by a link shows the home screen with no tip content)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed. | 401 UNAUTHORIZED and a security-log entry; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS03-008-S02 | AC-SEC-CUS-05-04 (AC-US-CUS03-008-18): Given the greeting name, when it contains markup or script characters, then it is shown as plain text and nothing runs. | `@owasp A03 AC-SEC-CUS-05-04  (The greeting name is shown as plain text)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen. | 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 over the size limit), nothing saved; stored and shown as plain text; nothing runs; no template is evaluated; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS03-008-S01 | Playwright | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS03-008-FE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS03-008-S02 | Playwright | D6 Customers and progress states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS03-008-FE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS03-008 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | A locked stage reached by a link shows the home screen with no tip content | StageCard.render | ST-CUS03-008-FE-04 | AC-SEC-CUS-05-03 | TC-CUS03-008-S01 |
| A03 | The greeting name is shown as plain text | HomePage.render | ST-CUS03-008-FE-02 | AC-SEC-CUS-05-04 | TC-CUS03-008-S02 |

### US-CUS03-009 Customer reads the Awareness tips one at a time and can skip

Type FE | actor Customer | routes: API-PRG-03 GET /api/customer/v1/programme/lessons/{lessonId}

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS03-009-S01 | AC-SEC-CUS-06-01 (AC-US-CUS03-009-25): Given a stage that is not unlocked, when the customer reaches a lesson of it, then the server's refusal is shown as the home screen and no tip text is shown. | `@owasp A01 AC-SEC-CUS-06-01  (A lesson of a stage not unlocked shows the home screen with no tip text)` | 1. Call it as the D6 customer of another tenant; replace `{lessonId}` in the path with an id of another tenant (D2 or D5) and with a made-up id; send a body or query field that names another tenant or dealer. | 404 NOT_FOUND with no data of the other tenant (403 where the story says so); the field is ignored; nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS03-009-S02 | AC-SEC-CUS-06-04 (AC-US-CUS03-009-26): Given a tip heading or text that contains markup or script, when it is shown, then it is shown as text and does not run. | `@owasp A03 AC-SEC-CUS-06-04  (Tip heading and text are shown as text)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen. | 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 over the size limit), nothing saved; stored and shown as plain text; nothing runs; no template is evaluated; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS03-009-S03 | AC-SEC-CUS-06-05 (AC-US-CUS03-009-27): Given the customer double taps Continue, when the second tap arrives, then only one tip is saved and the screen moves one tip only. | `@owasp A04 AC-SEC-CUS-06-05  (A double tap on Continue saves one tip and moves one tip)` | 1. Send the same action twice with the same Idempotency-Key, and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS03-009-S01 | Playwright | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D4 Programme content, D2 Tenants | own: a D6 customer in tenant Hero (own session); other tenant: the D6 customer of another tenant | ST-CUS03-009-FE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS03-009-S02 | Playwright | D6 Customers and progress states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS03-009-FE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS03-009-S03 | Playwright | D6 Customers and progress states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS03-009-FE-05 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS03-009 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | A lesson of a stage not unlocked shows the home screen with no tip text | LessonTipRoute.default | ST-CUS03-009-FE-01 | AC-SEC-CUS-06-01 | TC-CUS03-009-S01 |
| A03 | Tip heading and text are shown as text; script does not run | LessonTipPage.render | ST-CUS03-009-FE-02 | AC-SEC-CUS-06-04 | TC-CUS03-009-S02 |
| A04 | A double tap on Continue saves one tip and moves one tip | TipActions.onContinue | ST-CUS03-009-FE-05 | AC-SEC-CUS-06-05 | TC-CUS03-009-S03 |

### US-CUS03-010 Customer reads the Education tips about their own bike and taps points on it

Type FE | actor Customer | routes: API-PRG-03 GET /api/customer/v1/programme/lessons/{lessonId}, API-PRG-05 GET /api/customer/v1/programme/vehicle-models

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS03-010-S01 | AC-SEC-CUS-07-01 (AC-US-CUS03-010-14): Given the customer picks a model, when the server refuses an identifier that is not in the tenant's list, then the picker shows the standard message, keeps the earlier choice and nothing is saved. | `@owasp A03 AC-SEC-CUS-07-01  (A refused model id keeps the earlier choice and saves nothing)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen. | 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 over the size limit), nothing saved; stored and shown as plain text; nothing runs; no template is evaluated; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS03-010-S02 | AC-SEC-CUS-07-04 (AC-US-CUS03-010-15): Given point notes and tip text that contain markup, when they are shown, then they are shown as text and do not run. | `@owasp A03 AC-SEC-CUS-07-04  (Point notes and tip text are shown as text)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen. | 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 over the size limit), nothing saved; stored and shown as plain text; nothing runs; no template is evaluated; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS03-010-S03 | AC-SEC-CUS-07-05 (AC-US-CUS03-010-16): Given a locked stage, when the customer reaches the Education lesson by a link, then the refusal is shown as the home screen and no tip is shown. | `@owasp A01 AC-SEC-CUS-07-05  (A locked Education lesson reached by a link shows the home screen)` | 1. Call it as the D6 customer of another tenant; replace `{lessonId}` in the path with an id of another tenant (D2 or D5) and with a made-up id; send a body or query field that names another tenant or dealer. | 404 NOT_FOUND with no data of the other tenant (403 where the story says so); the field is ignored; nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS03-010-S01 | Playwright | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D2 Tenants, D1 Platform masters | own: a D6 customer in tenant Hero (own session) | ST-CUS03-010-FE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS03-010-S02 | Playwright | D6 Customers and progress states, D1 Platform masters, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS03-010-FE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS03-010-S03 | Playwright | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D1 Platform masters | own: a D6 customer in tenant Hero (own session); other tenant: the D6 customer of another tenant | ST-CUS03-010-FE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS03-010 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | A locked Education lesson reached by a link shows the home screen | LessonTipPage.showRefusal | ST-CUS03-010-FE-01 | AC-SEC-CUS-07-05 | TC-CUS03-010-S03 |
| A03 | A refused model id keeps the earlier choice and saves nothing | VehiclePicker.onPick | ST-CUS03-010-FE-02 | AC-SEC-CUS-07-01 | TC-CUS03-010-S01 |
| A03 | Point notes and tip text are shown as text; script does not run | HotspotPicture.render | ST-CUS03-010-FE-03 | AC-SEC-CUS-07-04 | TC-CUS03-010-S02 |

### US-CUS03-011 Customer sees the stage complete and moves to the next stage

Type FE | actor Customer | routes: API-PRG-06 GET /api/customer/v1/programme/stages/{stageId}/completion

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS03-011-S01 | AC-SEC-CUS-08-05 (AC-US-CUS03-011-14): Given the customer's name on the stage-complete screen, when it is shown, then it appears only in the assistant message and is shown as text. | `@owasp A02 AC-SEC-CUS-08-05  (The name appears only in the assistant message and is shown as text)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value.<br>2. Read the same record as a caller of another tenant. | the plain value is in none of them; the stored form is a hash or cipher text and the response shows a masked form or nothing; 404 NOT_FOUND, no data of the other tenant; evidence: the scan or read result; no stack, query or library name in any answer; audit record: none beyond the request log. |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS03-011-S01 | Playwright | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D4 Programme content, D2 Tenants | own: a D6 customer in tenant Hero (own session); other tenant: the D6 customer of another tenant | ST-CUS03-011-FE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS03-011 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A02 | The name appears only in the assistant message and is shown as text | StageCompletePage.render | ST-CUS03-011-FE-02 | AC-SEC-CUS-08-05 | TC-CUS03-011-S01 |

## 3. Controls with no case (N/A)

A control marked N/A in the baseline or in the LLD gets no case; the reason is kept so a reviewer can disagree.

| Code | Where marked | Control | Reason |
|---|---|---|---|
| A06 | LLD EPIC-CUS-03 | Libraries and their versions | this epic adds no new third-party package; the dependency and version gates are those of EPIC-PLT-01 (slice 15 there) |
| A10 | LLD EPIC-CUS-03 | Calls to other addresses made on a user's behalf | no outside call is made by this epic; pictures and clips are fetched by the browser from short-lived signed addresses of the file service, and the outside calls of the assistant are in EPIC-CUS-04 |

OWASP codes claimed with a case: A01, A02, A03, A04, A05, A07, A08, A09. Codes marked N/A: A06, A10.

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

Routes of the epic: 4 HTTP routes owned

| Route | Method and path | Public | In the path | In the query | In the body | Header | Hostile strings sent |
|---|---|---|---|---|---|---|---|
| API-PRG-01 | GET /api/customer/v1/programme | no | an extra segment | a made-up parameter | none sent; a body is ignored or refused | If-None-Match | H1 to H6 in each place |
| API-PRG-03 | GET /api/customer/v1/programme/lessons/{lessonId} | no | lessonId | language, modelId | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| API-PRG-05 | GET /api/customer/v1/programme/vehicle-models | no | an extra segment | a made-up parameter | limit, cursor, search | - | H1 to H6 in each place |
| API-PRG-06 | GET /api/customer/v1/programme/stages/{stageId}/completion | no | stageId | a made-up parameter | none sent; a body is ignored or refused | - | H1 to H6 in each place |

Company and tenant scope manifest: every route with an identifier in the path, the scope rule, and the case that proves the limit.

| Route | Identifier in the path | Scope rule | Proving case or reason |
|---|---|---|---|
| API-PRG-03 GET /api/customer/v1/programme/lessons/{lessonId} | lessonId | Customer taken from the session token only; an id in the path is checked against that customer and the tenant of the token | TC-CUS03-003-S02 |
| API-PRG-06 GET /api/customer/v1/programme/stages/{stageId}/completion | stageId | Customer taken from the session token only; an id in the path is checked against that customer and the tenant of the token | TC-CUS03-006-S02 |

## 5. Authentication status matrix

Not needed: the epic has no path that signs a user in, renews a session or sets a password. The authentication matrices are in the epics that have such paths (EPIC-STF-01, EPIC-CUS-01, EPIC-CUS-02).

## 6. Real-environment skips

A control that needs the real environment (headers behind the load balancer, certificates, container user, alarms, stored-data settings) runs there; outside it the test is skipped by name and the owner answers for it. Controls proved only by a build step run in the pipeline and are skipped by name outside it.

| Skip name | Needs | Owner | Cases |
|---|---|---|---|
| `needs-alarms-log-store-and-retention` | Alarms, log store and retention | Delivery lead | TC-CUS03-003-S05 |

## 7. Sources and checks

Sources: the stories file of the epic (criteria, OWASP map, contracts), the trace file, the OWASP control table of the LLD, the secure-coding baseline, the test-data index, the contract files, the SUBTASKS documents. The functional document and the trace are not changed.

Checks run by the build: every S id of the trace appears once and no other id appears; every control row of the LLD for a story with a case is carried by a case; every OWASP code the LLD claims has a case or an N/A reason. Cases whose LLD row was matched by criterion only (not by story): 0; cases with no card in the LLD: 0.
