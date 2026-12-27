# Security test cases - EPIC-CUS-06 Assessment: quiz, hazard check, scoring and awareness check (v0.1)

Colours: black text is stated; text marked (suggested) is a project suggestion for the team to confirm.

[TOC]

## 1. Purpose and how to read

This document gives, for every security case (letter S) of the epic, the criterion `AC-SEC`, the control the low-level design names, the internal OWASP tag, the abuse steps, the expected answer, the test layer, the data set and account, the sub-task card and where the case must run. The case ids are exactly the ids of the trace file of the epic; no id is added. It is generated from the stories file, the trace, the LLD control table, the test-data index, the baseline and the contracts; do not edit it by hand.

The OWASP codes (A01 to A10, 2021 list) are internal tags that trace each control to its test. This document is not an OWASP compliance claim, a certification or a penetration test (VAPT).

| Item | Value |
|---|---|
| Epic | EPIC-CUS-06 Assessment: quiz, hazard check, scoring and awareness check |
| Security cases (S) | 41 in 13 stories |
| Cases by OWASP tag | A01 15, A02 3, A03 3, A04 16, A05 1, A07 2, A09 1 |
| Cases by layer | Playwright 3, Vitest component 2, pytest API 36 |
| Cases that need the real environment or the pipeline | 0 (named skips with owners in section 6) |
| Controls with no case (N/A in the LLD or the baseline) | 3 (reasons in section 3) |
| Routes in the sweep | 6 |
| Authentication status matrix | not needed: the epic has no sign-in, session renewal or password path |

Layers. pytest API: a call to the route of the test application. Jest unit: a unit test of a back-end class (hash, mask, signature, allow-list). Playwright and Vitest component: a screen test in a real browser, or a component test, for a front-end story. Pipeline scan, Configuration check and Review record: controls of the baseline that are proved by a build step, a setting or a written record.

Tag. Every automated test carries `// @owasp <A-code> <AC-SEC id>  (<control>)` so the OWASP check can trace it; the tag is shown in the third column.

## 2. Security cases by story

### US-CUS06-001 Platform gives the quiz introduction: status, number of questions, pass mark and tries

Type BE | actor Customer | routes: API-ASM-01 GET /api/customer/v1/assessment/summary

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS06-001-S01 | AC-SEC-CUS-11-01 (AC-US-CUS06-001-06): Given a request for the summary without a valid session, when API-ASM-01 is called, then it is refused with the standard error and no quiz data is returned. | `@owasp A01 AC-SEC-CUS-11-01  (A request for the summary without a valid session)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed. | 401 UNAUTHORIZED and a security-log entry; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS06-001-S02 | AC-SEC-CUS-11-02 (AC-US-CUS06-001-07): Given the introduction data, when it is returned, then it holds counts, pass mark and attempt status only, never a question or an answer key. | `@owasp A01 AC-SEC-CUS-11-02  (The introduction data)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed. | 401 UNAUTHORIZED and a security-log entry; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS06-001-S01 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS06-001-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS06-001-S02 | pytest API | D6 Customers and progress states, D7 Limits and sign-in states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS06-001-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS06-001 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | A request for the summary without a valid session - when API-ASM-01 is called : it is refused with the standard error and no quiz data is returned. | AssessmentController.getSummary | ST-CUS06-001-BE-01 | AC-SEC-CUS-11-01 | TC-CUS06-001-S01 |
| A01 | The introduction data - when it is returned : it holds counts, pass mark and attempt status only, never a question or an answer key. | AttemptSummaryTransformer.toView | ST-CUS06-001-BE-02 | AC-SEC-CUS-11-02 | TC-CUS06-001-S02 |

### US-CUS06-002 Platform draws the questions and starts an attempt

Type BE | actor Customer | routes: API-ASM-02 POST /api/customer/v1/assessment/attempts

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS06-002-S01 | AC-SEC-CUS-11-03 (AC-US-CUS06-002-06): Given a customer who taps Start the quiz twice quickly, when both calls arrive with the same Idempotency-Key, then only one attempt is created. | `@owasp A04 AC-SEC-CUS-11-03  (A customer who taps Start the quiz twice quickly)` | 1. Send the same action twice with the same Idempotency-Key, and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS06-002-S02 | AC-SEC-CUS-11-04 (AC-US-CUS06-002-07): Given more start calls than the stated rate, when the limit is passed, then they are refused with the standard error. | `@owasp A04 AC-SEC-CUS-11-04  (More start calls than the stated rate)` | 1. Request every change of status that is not an allowed step, from each status.<br>2. Send a request over the stated size, page size or rate, then one just inside it. | 409 CONFLICT, nothing changed; 413 or 422 or 429 RATE_LIMITED for the first; the second is served; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS06-002-S03 | AC-SEC-CUS-12-01 (AC-US-CUS06-002-08): Given an attempt, when the questions are returned (API-ASM-02, API-ASM-03), then the response holds the question text, picture and options only, never the correct answer, the reason or a score, before submit. | `@owasp A01 AC-SEC-CUS-12-01  (An attempt - when the questions are returned (API-ASM-02, API-ASM-03) : the response)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed. | 401 UNAUTHORIZED and a security-log entry; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS06-002-S04 | AC-SEC-CUS-15-01 (AC-US-CUS06-002-09): Given the tenant has set a limit of tries and it is reached, when the customer calls API-ASM-02 directly, then it is refused with the conflict error and no attempt is created. | `@owasp A04 AC-SEC-CUS-15-01  (The tenant has set a limit of tries and it is reached)` | 1. Send a request over the stated size, page size or rate, then one just inside it. | 413 or 422 or 429 RATE_LIMITED for the first; the second is served; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS06-002-S05 | AC-SEC-CUS-15-04 (AC-US-CUS06-002-10): Given repeated retry calls in a short time beyond the stated rate, when the limit is passed, then they are refused with the standard error. | `@owasp A04 AC-SEC-CUS-15-04  (Repeated retry calls in a short time beyond the stated rate)` | 1. Send the same action twice with the same Idempotency-Key, and once with a new key (double click, retry, replay).<br>2. Send a request over the stated size, page size or rate, then one just inside it. | the second call has no second effect and returns the first result; 413 or 422 or 429 RATE_LIMITED for the first; the second is served; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS06-002-S01 | pytest API | D6 Customers and progress states, D7 Limits and sign-in states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS06-002-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS06-002-S02 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS06-002-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS06-002-S03 | pytest API | D6 Customers and progress states, D7 Limits and sign-in states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS06-002-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS06-002-S04 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D2 Tenants | own: a D6 customer in tenant Hero (own session) | ST-CUS06-002-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS06-002-S05 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS06-002-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS06-002 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | An attempt - when the questions are returned (API-ASM-02, API-ASM-03) : the response holds the question text, picture and options only, never the correct answer, the reason or a score, before submit. | AttemptTransformer.toAttemptView | ST-CUS06-002-BE-04 | AC-SEC-CUS-12-01 | TC-CUS06-002-S03 |
| A04 | A customer who taps Start the quiz twice quickly - when both calls arrive with the same Idempotency-Key : only one attempt is created. | AssessmentController.startAttempt | ST-CUS06-002-BE-01 | AC-SEC-CUS-11-03 | TC-CUS06-002-S01 |
| A04 | More start calls than the stated rate - when the limit is passed : they are refused with the standard error. | AssessmentController.startAttempt | ST-CUS06-002-BE-01 | AC-SEC-CUS-11-04 | TC-CUS06-002-S02 |
| A04 | The tenant has set a limit of tries and it is reached - when the customer calls API-ASM-02 directly : it is refused with the conflict error and no attempt is created. | QuizDrawService.start | ST-CUS06-002-BE-02 | AC-SEC-CUS-15-01 | TC-CUS06-002-S04 |
| A04 | Repeated retry calls in a short time beyond the stated rate - when the limit is passed : they are refused with the standard error. | AssessmentController.startAttempt | ST-CUS06-002-BE-01 | AC-SEC-CUS-15-04 | TC-CUS06-002-S05 |

### US-CUS06-003 Platform returns the attempt so far for continuing and for the review

Type BE | actor Customer | routes: API-ASM-03 GET /api/customer/v1/assessment/attempts/{attemptId}

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS06-003-S01 | AC-SEC-CUS-12-01 (AC-US-CUS06-003-04): Given an attempt, when the questions are returned (API-ASM-02, API-ASM-03), then the response holds the question text, picture and options only, never the correct answer, the reason or a score, before submit. | `@owasp A01 AC-SEC-CUS-12-01  (An attempt - when the questions are returned (API-ASM-02, API-ASM-03) : the response)` | 1. Call it as the D6 customer of another tenant; replace `{attemptId}` in the path with an id of another tenant (D2 or D5) and with a made-up id; send a body or query field that names another tenant or dealer. | 404 NOT_FOUND with no data of the other tenant (403 where the story says so); the field is ignored; nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS06-003-S02 | AC-SEC-CUS-12-02 (AC-US-CUS06-003-05): Given an attempt of customer A, when customer B calls API-ASM-03 or API-ASM-04 with that attemptId, then the call is refused and nothing is returned or saved. | `@owasp A01 AC-SEC-CUS-12-02  (An attempt of customer A)` | 1. Call it as the D6 customer of another tenant; replace `{attemptId}` in the path with an id of another tenant (D2 or D5) and with a made-up id; send a body or query field that names another tenant or dealer. | 404 NOT_FOUND with no data of the other tenant (403 where the story says so); the field is ignored; nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS06-003-S03 | AC-SEC-CUS-12-07 (AC-US-CUS06-003-06): Given the picture of a question, when it is requested, then it is served only to a signed-in customer through an address of the platform, not through an open address. | `@owasp A01 AC-SEC-CUS-12-07  (The picture of a question)` | 1. Call it as the D6 customer of another tenant; replace `{attemptId}` in the path with an id of another tenant (D2 or D5) and with a made-up id; send a body or query field that names another tenant or dealer. | 404 NOT_FOUND with no data of the other tenant (403 where the story says so); the field is ignored; nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS06-003-S04 | AC-SEC-CUS-12-08 (AC-US-CUS06-003-07): Given an answer request without a valid session, when it is sent, then it is refused and the refusal is written to the security log. | `@owasp A07 AC-SEC-CUS-12-08  (An answer request without a valid session)` | 1. Use a value after sign-out, after the idle time and after the longest time; send two refresh calls with one value at the same moment; read the cookie flags. | 401 UNAUTHORIZED for each; exactly one refresh succeeds and a reuse ends the session family; the cookie is secure, http-only and same-site; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS06-003-S01 | pytest API | D6 Customers and progress states, D7 Limits and sign-in states, D4 Programme content, D2 Tenants | own: a D6 customer in tenant Hero (own session); other tenant: the D6 customer of another tenant | ST-CUS06-002-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS06-003-S02 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D4 Programme content | own: a D6 customer in tenant Hero (own session); other tenant: the D6 customer of another tenant | ST-CUS06-003-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS06-003-S03 | pytest API | D6 Customers and progress states, D7 Limits and sign-in states, D4 Programme content, D2 Tenants | own: a D6 customer in tenant Hero (own session); other tenant: the D6 customer of another tenant | ST-CUS06-003-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS06-003-S04 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS06-003-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS06-003 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | An attempt of customer A - when customer B calls API-ASM-03 or API-ASM-04 with that attemptId : the call is refused and nothing is returned or saved. | AttemptService.getForCustomer | ST-CUS06-003-BE-03 | AC-SEC-CUS-12-02 | TC-CUS06-003-S02 |
| A01 | The picture of a question - when it is requested : it is served only to a signed-in customer through an address of the platform, not through an open address. | QuestionPictureLinker.addressFor | ST-CUS06-003-BE-04 | AC-SEC-CUS-12-07 | TC-CUS06-003-S03 |
| A07 | An answer request without a valid session - when it is sent : it is refused and the refusal is written to the security log. | AssessmentController.getAttempt | ST-CUS06-003-BE-01 | AC-SEC-CUS-12-08 | TC-CUS06-003-S04 |

### US-CUS06-004 Platform saves or skips one answer as soon as it is given

Type BE | actor Customer | routes: API-ASM-04 PUT /api/customer/v1/assessment/attempts/{attemptId}/answers/{questionId}

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS06-004-S01 | AC-SEC-CUS-12-02 (AC-US-CUS06-004-06): Given an attempt of customer A, when customer B calls API-ASM-03 or API-ASM-04 with that attemptId, then the call is refused and nothing is returned or saved. | `@owasp A01 AC-SEC-CUS-12-02  (An attempt of customer A)` | 1. Call it as the D6 customer of another tenant; replace `{attemptId}`, `{questionId}` in the path with an id of another tenant (D2 or D5) and with a made-up id; send a body or query field that names another tenant or dealer. | 404 NOT_FOUND with no data of the other tenant (403 where the story says so); the field is ignored; nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS06-004-S02 | AC-SEC-CUS-12-03 (AC-US-CUS06-004-07): Given a signed-in customer, when they save an answer for a questionId that is not part of the attempt, then it is refused and nothing is saved. | `@owasp A01 AC-SEC-CUS-12-03  (A signed-in customer)` | 1. Call it as the D6 customer of another tenant; replace `{attemptId}`, `{questionId}` in the path with an id of another tenant (D2 or D5) and with a made-up id; send a body or query field that names another tenant or dealer. | 404 NOT_FOUND with no data of the other tenant (403 where the story says so); the field is ignored; nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS06-004-S03 | AC-SEC-CUS-12-04 (AC-US-CUS06-004-08): Given an answer with a wrong type, an option number outside 1 to 3 or a missing field, when it is sent to API-ASM-04, then the server refuses it with the standard error naming the field. | `@owasp A03 AC-SEC-CUS-12-04  (An answer with a wrong type, an option number outside 1 to 3 or a missing field)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 over the size limit), nothing saved; refused or stored as plain text; no header or log line is split; no query changes; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS06-004-S04 | AC-SEC-CUS-12-06 (AC-US-CUS06-004-09): Given an attempt that is already submitted, when an answer is saved to it, then the call is refused and the stored answers are unchanged. | `@owasp A04 AC-SEC-CUS-12-06  (An attempt that is already submitted)` | 1. Send the action twice and out of order; make one step fail on purpose. | no second effect; the failure leaves the data as it was; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS06-004-S05 | AC-SEC-CUS-12-08 (AC-US-CUS06-004-10): Given an answer request without a valid session, when it is sent, then it is refused and the refusal is written to the security log. | `@owasp A07 AC-SEC-CUS-12-08  (An answer request without a valid session)` | 1. Use a value after sign-out, after the idle time and after the longest time; send two refresh calls with one value at the same moment; read the cookie flags. | 401 UNAUTHORIZED for each; exactly one refresh succeeds and a reuse ends the session family; the cookie is secure, http-only and same-site; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS06-004-S01 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D4 Programme content | own: a D6 customer in tenant Hero (own session); other tenant: the D6 customer of another tenant | ST-CUS06-003-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS06-004-S02 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D4 Programme content | own: a D6 customer in tenant Hero (own session); other tenant: the D6 customer of another tenant | ST-CUS06-004-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS06-004-S03 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS06-004-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS06-004-S04 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS06-007-BE-11 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS06-004-S05 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS06-003-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS06-004 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | A signed-in customer - when they save an answer for a questionId that is not part of the attempt : it is refused and nothing is saved. | AttemptService.saveAnswer | ST-CUS06-004-BE-04 | AC-SEC-CUS-12-03 | TC-CUS06-004-S02 |
| A03 | An answer with a wrong type, an option number outside 1 to 3 or a missing field - when it is sent to API-ASM-04 : the server refuses it with the standard error naming the field. | SaveAnswerDto.schema | ST-CUS06-004-BE-02 | AC-SEC-CUS-12-04 | TC-CUS06-004-S03 |
| A04 | An attempt that is already submitted - when an answer is saved to it : the call is refused and the stored answers are unchanged. | AttemptTransitions.table | ST-CUS06-007-BE-11 | AC-SEC-CUS-12-06 | TC-CUS06-004-S04 |

### US-CUS06-005 Platform scores the attempt once on the server and issues the certificate on a pass

Type BE | actor Customer | routes: API-ASM-05 POST /api/customer/v1/assessment/attempts/{attemptId}/submit

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS06-005-S01 | AC-SEC-CUS-13-01 (AC-US-CUS06-005-09): Given a submit sent twice (double tap or replay) with the same Idempotency-Key, when the second arrives, then the attempt is scored once and the second call returns the stored result. | `@owasp A04 AC-SEC-CUS-13-01  (A submit sent twice (double tap or replay) with the same Idempotency-Key)` | 1. Send the same action twice with the same Idempotency-Key, and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS06-005-S02 | AC-SEC-CUS-13-02 (AC-US-CUS06-005-10): Given a submit sent twice at the same moment without a key, when both arrive, then the attempt row is locked and only one scoring is stored. | `@owasp A04 AC-SEC-CUS-13-02  (A submit sent twice at the same moment without a key)` | 1. Send the same action twice with the same Idempotency-Key, and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS06-005-S03 | AC-SEC-CUS-13-03 (AC-US-CUS06-005-11): Given an attempt already Submitted, when a submit with another Idempotency-Key arrives, then it is refused with the conflict error and the stored result is unchanged. | `@owasp A04 AC-SEC-CUS-13-03  (An attempt already Submitted)` | 1. Send the same action twice with the same Idempotency-Key, and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS06-005-S04 | AC-SEC-CUS-13-04 (AC-US-CUS06-005-12): Given a submit that lists a questionId not in the attempt, or an option outside 1 to 3, when it is sent, then it is refused and nothing is scored. | `@owasp A03 AC-SEC-CUS-13-04  (A submit that lists a questionId not in the attempt, or an option outside 1 to 3)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 over the size limit), nothing saved; refused or stored as plain text; no header or log line is split; no query changes; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS06-005-S05 | AC-SEC-CUS-13-05 (AC-US-CUS06-005-13): Given a submit for an attempt of another customer, when it is sent, then it is refused and the attempt is not changed. | `@owasp A01 AC-SEC-CUS-13-05  (A submit for an attempt of another customer)` | 1. Call it as the D6 customer of another tenant; replace `{attemptId}` in the path with an id of another tenant (D2 or D5) and with a made-up id; send a body or query field that names another tenant or dealer. | 404 NOT_FOUND with no data of the other tenant (403 where the story says so); the field is ignored; nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS06-005-S06 | AC-SEC-CUS-13-06 (AC-US-CUS06-005-14): Given a submit, when it is scored, then the scoring, the stored result and the audit record are written in one transaction; if a step fails, none is kept. | `@owasp A04 AC-SEC-CUS-13-06  (A submit - when it is scored : the scoring, the stored result and the audit record are)` | 1. Force a failure in the second step of the action (stub raises) and in the permission check. | the whole action is undone or refused; a failing check refuses, never allows; no cache, mail or queue effect before the commit; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS06-005-S07 | AC-SEC-CUS-13-07 (AC-US-CUS06-005-15): Given a submit, when it is stored, then an audit entry with who, what, when and result is written. | `@owasp A09 AC-SEC-CUS-13-07  (A submit - when it is stored : an audit entry with who, what, when and result is written)` | 1. After the action (and after a refused call), read the audit log for the entry. | one record with who, what, when, tenant and reason; no secret or unmasked personal value; audit record: the event of the control (who, what, when, tenant). |
| TC-CUS06-005-S08 | AC-SEC-CUS-06-X-03 (AC-US-CUS06-005-16): Given an attempt, when the status is changed, then only the moves In progress to Submitted, and Submitted to Passed or Not passed, are accepted. | `@owasp A04 AC-SEC-CUS-06-X-03  (An attempt - when the status is changed : only the moves In progress to Submitted, and)` | 1. Request every change of status that is not an allowed step, from each status. | 409 CONFLICT, nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS06-005-S09 | AC-SEC-CUS-06-X-05 (AC-US-CUS06-005-17): Given the stored score and result, when a request tries to change them after submit, then no route allows it; only the platform's scoring writes them. | `@owasp A04 AC-SEC-CUS-06-X-05  (The stored score and result)` | 1. Send the action twice and out of order; make one step fail on purpose. | no second effect; the failure leaves the data as it was; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS06-005-S10 | AC-SEC-CUS-14-04 (AC-US-CUS06-005-18): Given the score shown on screen, when the device or the request is changed by the customer, then the stored result and the certificate do not change, because the score was worked out on the server. | `@owasp A04 AC-SEC-CUS-14-04  (The score shown on screen)` | 1. Send the action twice and out of order; make one step fail on purpose. | no second effect; the failure leaves the data as it was; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS06-005-S01 | pytest API | D6 Customers and progress states, D7 Limits and sign-in states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS06-005-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS06-005-S02 | pytest API | D6 Customers and progress states, D7 Limits and sign-in states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS06-007-BE-07 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS06-005-S03 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS06-005-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS06-005-S04 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS06-005-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS06-005-S05 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D4 Programme content | own: a D6 customer in tenant Hero (own session); other tenant: the D6 customer of another tenant | ST-CUS06-005-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS06-005-S06 | pytest API | D6 Customers and progress states, D7 Limits and sign-in states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS06-005-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS06-005-S07 | pytest API | D6 Customers and progress states, D7 Limits and sign-in states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS06-005-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS06-005-S08 | pytest API | D6 Customers and progress states, D7 Limits and sign-in states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS06-007-BE-11 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS06-005-S09 | pytest API | D6 Customers and progress states, D7 Limits and sign-in states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS06-007-BE-07 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS06-005-S10 | pytest API | D6 Customers and progress states, D7 Limits and sign-in states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS06-005-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS06-005 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | A submit for an attempt of another customer - when it is sent : it is refused and the attempt is not changed. | SubmitAttemptService.submit | ST-CUS06-005-BE-03 | AC-SEC-CUS-13-05 | TC-CUS06-005-S05 |
| A03 | A submit that lists a questionId not in the attempt, or an option outside 1 to 3 - when it is sent : it is refused and nothing is scored. | SubmitAnswersDto.schema | ST-CUS06-005-BE-02 | AC-SEC-CUS-13-04 | TC-CUS06-005-S04 |
| A04 | An attempt - when the status is changed : only the moves In progress to Submitted, and Submitted to Passed or Not passed, are accepted. | AttemptTransitions.table | ST-CUS06-007-BE-11 | AC-SEC-CUS-06-X-03 | TC-CUS06-005-S08 |
| A04 | The stored score and result - when a request tries to change them after submit : no route allows it; only the platform's scoring writes them. | QuizAttemptRepository.markSubmitted | ST-CUS06-007-BE-07 | AC-SEC-CUS-06-X-05 | TC-CUS06-005-S09 |
| A04 | A submit sent twice (double tap or replay) with the same Idempotency-Key - when the second arrives : the attempt is scored once and the second call returns the stored result. | AssessmentController.submitAttempt | ST-CUS06-005-BE-01 | AC-SEC-CUS-13-01 | TC-CUS06-005-S01 |
| A04 | A submit sent twice at the same moment without a key - when both arrive : the attempt row is locked and only one scoring is stored. | QuizAttemptRepository.lockOwned | ST-CUS06-007-BE-07 | AC-SEC-CUS-13-02 | TC-CUS06-005-S02 |
| A04 | An attempt already Submitted - when a submit with another Idempotency-Key arrives : it is refused with the conflict error and the stored result is unchanged. | SubmitAttemptService.submit | ST-CUS06-005-BE-03 | AC-SEC-CUS-13-03 | TC-CUS06-005-S03 |
| A04 | A submit - when it is scored : the scoring, the stored result and the audit record are written in one transaction; if a step fails, none is kept. | SubmitAttemptService.submit | ST-CUS06-005-BE-03 | AC-SEC-CUS-13-06 | TC-CUS06-005-S06 |
| A04 | The score shown on screen - when the device or the request is changed by the customer : the stored result and the certificate do not change, because the score was worked out on the server. | ScoringService.score | ST-CUS06-005-BE-04 | AC-SEC-CUS-14-04 | TC-CUS06-005-S10 |
| A09 | A submit - when it is stored : an audit entry with who, what, when and result is written. | SubmitAttemptService.submit | ST-CUS06-005-BE-03 | AC-SEC-CUS-13-07 | TC-CUS06-005-S07 |

### US-CUS06-006 Platform returns the result and the lessons to look at again

Type BE | actor Customer | routes: API-ASM-06 GET /api/customer/v1/assessment/attempts/{attemptId}/result

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS06-006-S01 | AC-SEC-CUS-14-01 (AC-US-CUS06-006-10): Given a result, when API-ASM-06 is called by a customer other than the owner of the attempt, then it is refused and nothing is returned. | `@owasp A01 AC-SEC-CUS-14-01  (A result - when API-ASM-06 is called by a customer other than the owner of the attempt)` | 1. Call it as the D6 customer of another tenant; replace `{attemptId}` in the path with an id of another tenant (D2 or D5) and with a made-up id; send a body or query field that names another tenant or dealer. | 404 NOT_FOUND with no data of the other tenant (403 where the story says so); the field is ignored; nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS06-006-S02 | AC-SEC-CUS-14-02 (AC-US-CUS06-006-11): Given the result response, when it is read, then it holds counts, pass mark, passed flag and lessons to revisit only, never the answer key. | `@owasp A01 AC-SEC-CUS-14-02  (The result response - when it is read : it holds counts, pass mark, passed flag and)` | 1. Call it as the D6 customer of another tenant; replace `{attemptId}` in the path with an id of another tenant (D2 or D5) and with a made-up id; send a body or query field that names another tenant or dealer. | 404 NOT_FOUND with no data of the other tenant (403 where the story says so); the field is ignored; nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS06-006-S03 | AC-SEC-CUS-14-03 (AC-US-CUS06-006-12): Given a result, when it is returned, then it tells browsers and proxies not to store it. | `@owasp A02 AC-SEC-CUS-14-03  (A result - when it is returned : it tells browsers and proxies not to store it)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value.<br>2. Read the same record as a caller of another tenant. | the plain value is in none of them; the stored form is a hash or cipher text and the response shows a masked form or nothing; 404 NOT_FOUND, no data of the other tenant; evidence: the scan or read result; no stack, query or library name in any answer; audit record: none beyond the request log. |
| TC-CUS06-006-S04 | AC-SEC-CUS-15-02 (AC-US-CUS06-006-13): Given a result of another customer's attempt, when it is requested, then it is refused and nothing is returned. | `@owasp A01 AC-SEC-CUS-15-02  (A result of another customer's attempt)` | 1. Call it as the D6 customer of another tenant; replace `{attemptId}` in the path with an id of another tenant (D2 or D5) and with a made-up id; send a body or query field that names another tenant or dealer. | 404 NOT_FOUND with no data of the other tenant (403 where the story says so); the field is ignored; nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS06-006-S05 | AC-SEC-CUS-15-03 (AC-US-CUS06-006-14): Given the lessons to look at again, when they are returned, then only lesson ids and titles are given, never the right answers of the questions. | `@owasp A01 AC-SEC-CUS-15-03  (The lessons to look at again)` | 1. Call it as the D6 customer of another tenant; replace `{attemptId}` in the path with an id of another tenant (D2 or D5) and with a made-up id; send a body or query field that names another tenant or dealer. | 404 NOT_FOUND with no data of the other tenant (403 where the story says so); the field is ignored; nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS06-006-S06 | AC-SEC-CUS-06-X-04 (AC-US-CUS06-006-15): Given the stored answer key of the questions, when any customer-facing response, log line or error is produced, then it never contains the correct option. | `@owasp A02 AC-SEC-CUS-06-X-04  (The stored answer key of the questions)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value.<br>2. Read the same record as a caller of another tenant. | the plain value is in none of them; the stored form is a hash or cipher text and the response shows a masked form or nothing; 404 NOT_FOUND, no data of the other tenant; evidence: the scan or read result; no stack, query or library name in any answer; audit record: none beyond the request log. |
| TC-CUS06-006-S07 | AC-SEC-CUS-06-X-07 (AC-US-CUS06-006-16): Given any failure in an assessment call, when the server answers, then the body is the standard failure body without stack, query, path or library names. | `@owasp A05 AC-SEC-CUS-06-X-07  (Any failure in an assessment call)` | 1. Force an error (a thrown error, an unknown route, a wrong method) and read the body; ask for the documentation page. | the standard error body only; no stack, setting or library name; the documentation page answers 404 outside the test environment; evidence: the scan or read result; no stack, query or library name in any answer; audit record: none beyond the request log. |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS06-006-S01 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D4 Programme content | own: a D6 customer in tenant Hero (own session); other tenant: the D6 customer of another tenant | ST-CUS06-006-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS06-006-S02 | pytest API | D6 Customers and progress states, D7 Limits and sign-in states, D4 Programme content, D2 Tenants | own: a D6 customer in tenant Hero (own session); other tenant: the D6 customer of another tenant | ST-CUS06-006-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS06-006-S03 | pytest API | D6 Customers and progress states, D7 Limits and sign-in states, D4 Programme content, D2 Tenants | own: a D6 customer in tenant Hero (own session); other tenant: the D6 customer of another tenant | ST-CUS06-006-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS06-006-S04 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D4 Programme content | own: a D6 customer in tenant Hero (own session); other tenant: the D6 customer of another tenant | ST-CUS06-006-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS06-006-S05 | pytest API | D6 Customers and progress states, D7 Limits and sign-in states, D4 Programme content, D2 Tenants | own: a D6 customer in tenant Hero (own session); other tenant: the D6 customer of another tenant | ST-CUS06-005-BE-05 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS06-006-S06 | pytest API | D6 Customers and progress states, D7 Limits and sign-in states, D4 Programme content, D2 Tenants | own: a D6 customer in tenant Hero (own session); other tenant: the D6 customer of another tenant | ST-CUS06-006-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS06-006-S07 | pytest API | D6 Customers and progress states, D7 Limits and sign-in states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS06-006-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS06-006 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | A result - when API-ASM-06 is called by a customer other than the owner of the attempt : it is refused and nothing is returned. | ResultService.read | ST-CUS06-006-BE-03 | AC-SEC-CUS-14-01 | TC-CUS06-006-S01 |
| A01 | The result response - when it is read : it holds counts, pass mark, passed flag and lessons to revisit only, never the answer key. | ResultTransformer.toView | ST-CUS06-006-BE-02 | AC-SEC-CUS-14-02 | TC-CUS06-006-S02 |
| A01 | A result of another customer's attempt - when it is requested : it is refused and nothing is returned. | ResultService.read | ST-CUS06-006-BE-03 | AC-SEC-CUS-15-02 | TC-CUS06-006-S04 |
| A01 | The lessons to look at again - when they are returned : only lesson ids and titles are given, never the right answers of the questions. | LessonRevisitBuilder.build | ST-CUS06-005-BE-05 | AC-SEC-CUS-15-03 | TC-CUS06-006-S05 |
| A02 | The stored answer key of the questions - when any customer-facing response, log line or error is produced : it never contains the correct option. | AnswerKeyLeakTest.assertNoKey | ST-CUS06-006-BE-04 | AC-SEC-CUS-06-X-04 | TC-CUS06-006-S06 |
| A02 | A result - when it is returned : it tells browsers and proxies not to store it. | AssessmentController.getResult | ST-CUS06-006-BE-01 | AC-SEC-CUS-14-03 | TC-CUS06-006-S03 |
| A05 | Any failure in an assessment call - when the server answers : the body is the standard failure body without stack, query, path or library names. | AssessmentController.getResult | ST-CUS06-006-BE-01 | AC-SEC-CUS-06-X-07 | TC-CUS06-006-S07 |

### US-CUS06-007 Platform applies the tenant's quiz settings, tries rule and question bank to every attempt

Type BE | actor Tenant administrator | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS06-007-S01 | AC-SEC-CUS-06-X-01 (AC-US-CUS06-007-08): Given any assessment route, when it is called without the permission of the Customer role, then it is refused with the standard error and a security-log entry is written; no route is open unless on the written list. | `@owasp A01 AC-SEC-CUS-06-X-01  (Any assessment route)` | 1. Call it as hero-content (Content Owner) instead of hero-admin; call the action directly although the screen hides the button. | 403 FORBIDDEN and a security-log entry; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-CUS06-007-S02 | AC-SEC-CUS-06-X-02 (AC-US-CUS06-007-09): Given every read and write of attempts and answers, when it runs, then it is limited to the signed-in customer's own tenant and own records. | `@owasp A01 AC-SEC-CUS-06-X-02  (Every read and write of attempts and answers)` | 1. Call it as demo-admin; send a body or query field that names another tenant or dealer. | 404 NOT_FOUND with no data of the other tenant (403 where the story says so); the field is ignored; nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS06-007-S01 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D2 Tenants | own: hero-admin; wrong role: hero-content (Content Owner) | ST-CUS06-001-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS06-007-S02 | pytest API | D3 Staff accounts, D7 Limits and sign-in states, D2 Tenants, D4 Programme content | own: hero-admin; other tenant: demo-admin | ST-CUS06-007-BE-07 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS06-007 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | Any assessment route - when it is called without the permission of the Customer role : it is refused with the standard error and a security-log entry is written; no route is open unless on the written list. | AssessmentController.getSummary | ST-CUS06-001-BE-01 | AC-SEC-CUS-06-X-01 | TC-CUS06-007-S01 |
| A01 | Every read and write of attempts and answers - when it runs : it is limited to the signed-in customer's own tenant and own records. | QuizAttemptRepository.findOwned | ST-CUS06-007-BE-07 | AC-SEC-CUS-06-X-02 | TC-CUS06-007-S02 |

### US-CUS06-010 Customer reads the quiz introduction and starts, continues or restarts the quiz

Type FE | actor Customer | routes: API-ASM-01 GET /api/customer/v1/assessment/summary, API-ASM-02 POST /api/customer/v1/assessment/attempts, API-ASM-03 GET /api/customer/v1/assessment/attempts/{attemptId}

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS06-010-S01 | AC-SEC-CUS-11-03 (AC-US-CUS06-010-10): Given a customer who taps Start the quiz twice quickly, when both calls arrive with the same Idempotency-Key, then only one attempt is created. | `@owasp A04 AC-SEC-CUS-11-03  (A customer who taps Start the quiz twice quickly)` | 1. Send the same action twice with the same Idempotency-Key, and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS06-010-S01 | Vitest component | D6 Customers and progress states, D7 Limits and sign-in states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS06-002-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS06-010 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|

### US-CUS06-011 Customer answers or skips one question at a time

Type FE | actor Customer | routes: API-ASM-03 GET /api/customer/v1/assessment/attempts/{attemptId}, API-ASM-04 PUT /api/customer/v1/assessment/attempts/{attemptId}/answers/{questionId}

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS06-011-S01 | AC-SEC-CUS-12-05 (AC-US-CUS06-011-18): Given a question text that carries markup or script, when it is shown, then it is shown as plain text and does not run. | `@owasp A03 AC-SEC-CUS-12-05  (A question text that carries markup or script)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen. | 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 over the size limit), nothing saved; stored and shown as plain text; nothing runs; no template is evaluated; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS06-011-S01 | Playwright | D6 Customers and progress states, D7 Limits and sign-in states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS06-011-FE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS06-011 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A03 | A question text that carries markup or script - when it is shown : it is shown as plain text and does not run. | QuizQuestionPage.render | ST-CUS06-011-FE-02 | AC-SEC-CUS-12-05 | TC-CUS06-011-S01 |

### US-CUS06-012 Customer checks all answers and submits

Type FE | actor Customer | routes: API-ASM-03 GET /api/customer/v1/assessment/attempts/{attemptId}, API-ASM-05 POST /api/customer/v1/assessment/attempts/{attemptId}/submit

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS06-012-S01 | AC-SEC-CUS-13-01 (AC-US-CUS06-012-14): Given a submit sent twice (double tap or replay) with the same Idempotency-Key, when the second arrives, then the attempt is scored once and the second call returns the stored result. | `@owasp A04 AC-SEC-CUS-13-01  (A submit sent twice (double tap or replay) with the same Idempotency-Key)` | 1. Send the same action twice with the same Idempotency-Key, and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS06-012-S01 | Vitest component | D6 Customers and progress states, D7 Limits and sign-in states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS06-005-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS06-012 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|

### US-CUS06-013 Customer sees a passed result and the way to the certificate

Type FE | actor Customer | routes: API-ASM-06 GET /api/customer/v1/assessment/attempts/{attemptId}/result

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS06-013-S01 | AC-SEC-CUS-14-04 (AC-US-CUS06-013-11): Given the score shown on screen, when the device or the request is changed by the customer, then the stored result and the certificate do not change, because the score was worked out on the server. | `@owasp A04 AC-SEC-CUS-14-04  (The score shown on screen)` | 1. Send the action twice and out of order; make one step fail on purpose. | no second effect; the failure leaves the data as it was; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS06-013-S01 | Playwright | D6 Customers and progress states, D7 Limits and sign-in states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS06-005-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS06-013 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|

### US-CUS06-014 Customer sees a not-passed result, the lessons to look at again and tries again

Type FE | actor Customer | routes: API-ASM-06 GET /api/customer/v1/assessment/attempts/{attemptId}/result, API-ASM-02 POST /api/customer/v1/assessment/attempts

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS06-014-S01 | AC-SEC-CUS-15-01 (AC-US-CUS06-014-12): Given the tenant has set a limit of tries and it is reached, when the customer calls API-ASM-02 directly, then it is refused with the conflict error and no attempt is created; the screen shows the retry-limit message. | `@owasp A04 AC-SEC-CUS-15-01  (The tenant has set a limit of tries and it is reached)` | 1. Send the same action twice with the same Idempotency-Key, and once with a new key (double click, retry, replay).<br>2. Send a request over the stated size, page size or rate, then one just inside it. | the second call has no second effect and returns the first result; 413 or 422 or 429 RATE_LIMITED for the first; the second is served; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS06-014-S01 | Playwright | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D2 Tenants | own: a D6 customer in tenant Hero (own session) | ST-CUS06-002-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS06-014 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|

### US-CUS06-015 Platform sends the 30-day awareness check by message, only with consent (later phase)

Type INT | actor Customer | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS06-015-S01 | AC-SEC-CUS-06-X-06 (AC-US-CUS06-015-02): Given the later awareness message, when it is sent, then it is sent only after consent and carries no score or personal data in the message text. | `@owasp A02 AC-SEC-CUS-06-X-06  (The later awareness message)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value. | the plain value is in none of them; the stored form is a hash or cipher text and the response shows a masked form or nothing; evidence: the scan or read result; no stack, query or library name in any answer; audit record: none beyond the request log. |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS06-015-S01 | pytest API | D6 Customers and progress states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS06-015-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS06-015 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A02 | The later awareness message - when it is sent : it is sent only after consent and carries no score or personal data in the message text. | AwarenessMessageProcessor.handle | ST-CUS06-015-BE-01 | AC-SEC-CUS-06-X-06 | TC-CUS06-015-S01 |

## 3. Controls with no case (N/A)

A control marked N/A in the baseline or in the LLD gets no case; the reason is kept so a reviewer can disagree.

| Code | Where marked | Control | Reason |
|---|---|---|---|
| A06 | LLD EPIC-CUS-06 | Libraries and their versions | no new library is added by this epic; the dependency checks run in the build for the whole project (LLD-EPIC-PLT-01) and no criterion of the stories names one |
| A08 | LLD EPIC-CUS-06 | Integrity of files, updates and data in transit | no file upload and no signed update in this epic; question pictures are delivered by the file services of the files epic |
| A10 | LLD EPIC-CUS-06 | Calls to other addresses made on a user's behalf | no call to another address on a customer's behalf in phase 1; the later awareness message uses OutsideCallClient (LLD-EPIC-PLT-01) and no criterion of the stories names it |

OWASP codes claimed with a case: A01, A02, A03, A04, A05, A07, A09. Codes marked N/A: A06, A08, A10.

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
| API-ASM-01 | GET /api/customer/v1/assessment/summary | no | an extra segment | a made-up parameter | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| API-ASM-02 | POST /api/customer/v1/assessment/attempts | no | an extra segment | a made-up parameter | a made-up field | Idempotency-Key | H1 to H6 in each place |
| API-ASM-03 | GET /api/customer/v1/assessment/attempts/{attemptId} | no | attemptId | a made-up parameter | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| API-ASM-04 | PUT /api/customer/v1/assessment/attempts/{attemptId}/answers/{questionId} | no | attemptId, questionId | a made-up parameter | optionId | Idempotency-Key | H1 to H6 in each place |
| API-ASM-05 | POST /api/customer/v1/assessment/attempts/{attemptId}/submit | no | attemptId | a made-up parameter | answers | Idempotency-Key | H1 to H6 in each place |
| API-ASM-06 | GET /api/customer/v1/assessment/attempts/{attemptId}/result | no | attemptId | a made-up parameter | none sent; a body is ignored or refused | - | H1 to H6 in each place |

Company and tenant scope manifest: every route with an identifier in the path, the scope rule, and the case that proves the limit.

| Route | Identifier in the path | Scope rule | Proving case or reason |
|---|---|---|---|
| API-ASM-03 GET /api/customer/v1/assessment/attempts/{attemptId} | attemptId | Customer taken from the session token only; an id in the path is checked against that customer and the tenant of the token | TC-CUS06-003-S01 |
| API-ASM-04 PUT /api/customer/v1/assessment/attempts/{attemptId}/answers/{questionId} | attemptId, questionId | Customer taken from the session token only; an id in the path is checked against that customer and the tenant of the token | TC-CUS06-004-S02 |
| API-ASM-05 POST /api/customer/v1/assessment/attempts/{attemptId}/submit | attemptId | Customer taken from the session token only; an id in the path is checked against that customer and the tenant of the token | TC-CUS06-005-S05 |
| API-ASM-06 GET /api/customer/v1/assessment/attempts/{attemptId}/result | attemptId | Customer taken from the session token only; an id in the path is checked against that customer and the tenant of the token | TC-CUS06-006-S01 |

## 5. Authentication status matrix

Not needed: the epic has no path that signs a user in, renews a session or sets a password. The authentication matrices are in the epics that have such paths (EPIC-STF-01, EPIC-CUS-01, EPIC-CUS-02).

## 6. Real-environment skips

A control that needs the real environment (headers behind the load balancer, certificates, container user, alarms, stored-data settings) runs there; outside it the test is skipped by name and the owner answers for it. Controls proved only by a build step run in the pipeline and are skipped by name outside it.

None: every case of the epic runs in the unit or integration run.

## 7. Sources and checks

Sources: the stories file of the epic (criteria, OWASP map, contracts), the trace file, the OWASP control table of the LLD, the secure-coding baseline, the test-data index, the contract files, the SUBTASKS documents. The functional document and the trace are not changed.

Checks run by the build: every S id of the trace appears once and no other id appears; every control row of the LLD for a story with a case is carried by a case; every OWASP code the LLD claims has a case or an N/A reason. Cases whose LLD row was matched by criterion only (not by story): 7; cases with no card in the LLD: 0.
