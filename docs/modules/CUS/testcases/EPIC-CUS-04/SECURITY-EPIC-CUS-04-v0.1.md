# Security test cases - EPIC-CUS-04 Avatar assistant: card and conversation window (interface epic) (v0.1)

Colours: black text is stated; text marked (suggested) is a project suggestion for the team to confirm.

[TOC]

## 1. Purpose and how to read

This document gives, for every security case (letter S) of the epic, the criterion `AC-SEC`, the control the low-level design names, the internal OWASP tag, the abuse steps, the expected answer, the test layer, the data set and account, the sub-task card and where the case must run. The case ids are exactly the ids of the trace file of the epic; no id is added. It is generated from the stories file, the trace, the LLD control table, the test-data index, the baseline and the contracts; do not edit it by hand.

The OWASP codes (A01 to A10, 2021 list) are internal tags that trace each control to its test. This document is not an OWASP compliance claim, a certification or a penetration test (VAPT).

| Item | Value |
|---|---|
| Epic | EPIC-CUS-04 Avatar assistant: card and conversation window (interface epic) |
| Security cases (S) | 34 in 14 stories |
| Cases by OWASP tag | A01 8, A02 6, A03 6, A04 7, A05 3, A07 2, A09 1, A10 1 |
| Cases by layer | Jest unit 1, Playwright 9, pytest API 24 |
| Cases that need the real environment or the pipeline | 4 (named skips with owners in section 6) |
| Controls with no case (N/A in the LLD or the baseline) | 2 (reasons in section 3) |
| Routes in the sweep | 6 |
| Authentication status matrix | not needed: the epic has no sign-in, session renewal or password path |

Layers. pytest API: a call to the route of the test application. Jest unit: a unit test of a back-end class (hash, mask, signature, allow-list). Playwright and Vitest component: a screen test in a real browser, or a component test, for a front-end story. Pipeline scan, Configuration check and Review record: controls of the baseline that are proved by a build step, a setting or a written record.

Tag. Every automated test carries `// @owasp <A-code> <AC-SEC id>  (<control>)` so the OWASP check can trace it; the tag is shown in the third column.

## 2. Security cases by story

### US-CUS04-001 Platform opens the conversation window with the assistant's face, welcome and suggested questions

Type BE | actor Customer | routes: API-AST-01 POST /api/customer/v1/assistant/window

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS04-001-S01 | AC-SEC-CUS-10-01 (AC-US-CUS04-001-07): Given a caller without a signed-in customer session, when they call any assistant operation (API-AST-01 to API-AST-06), then the server refuses with the standard error and writes a security-log entry. | `@owasp A01 AC-SEC-CUS-10-01  (Every assistant operation is refused without a customer session, and the refusal is logged)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Change one character of the signed value or payload; replay a valid one a second time.<br>3. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); a changed or replayed value fails the signature check: 401 or 403 with the standard error; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS04-001-S02 | AC-SEC-CUS-10-02 (AC-US-CUS04-001-08): Given a signed-in customer of one tenant, when they change an id in an assistant request (suggested question, answer id for the video address), then another tenant's question or video address is not returned. | `@owasp A01 AC-SEC-CUS-10-02  (Another tenant's question or video address is never returned)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as the D6 customer of another tenant, then as a D6 customer in tenant Hero (own session) with a body or query field naming another tenant or dealer: the field must be ignored.<br>3. Give an internal address, a link-local address and a redirecting address wherever the server would fetch a user-supplied address; stub a slow and a failing outside system.<br>4. Change one character of the signed value or payload; replay a valid one a second time. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); an address not on the allow-list: 422 VALIDATION_FAILED, no outgoing call; a slow outside system: timeout inside the stated time, a clear error, no hang; a changed or replayed value fails the signature check: 401 or 403 with the standard error; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS04-001-S03 | AC-SEC-CUS-10-14 (AC-US-CUS04-001-09): Given any failure of an assistant operation, when the server answers, then the body is the standard failure body without stack, provider name or path. | `@owasp A05 AC-SEC-CUS-10-14  (A failure answers with the standard body, no stack, provider name or path)` | 1. Read the response headers and the error body of a good call and of a forced error (a thrown error, an unknown route, a wrong method); send an origin that is not on the allow-list. | the project's header set is present, an unknown origin gets no allow header, an error body is the standard body with no stack or setting; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS04-001-S01 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS04-001-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS04-001-S02 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | own: a D6 customer in tenant Hero (own session); other tenant: the D6 customer of another tenant | ST-CUS04-001-BE-05 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS04-001-S03 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D2 Tenants, D1 Platform masters | own: a D6 customer in tenant Hero (own session) | ST-CUS04-001-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS04-001 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | Every assistant operation is refused without a customer session, and the refusal is logged | AssistantWindowController.open | ST-CUS04-001-BE-01 | AC-SEC-CUS-10-01 | TC-CUS04-001-S01 |
| A01 | Another tenant's question or video address is never returned | AssistantWindowService.open | ST-CUS04-001-BE-05 | AC-SEC-CUS-10-02 | TC-CUS04-001-S02 |
| A05 | A failure answers with the standard body, no stack, provider name or path | AssistantWindowController.open | ST-CUS04-001-BE-01 | AC-SEC-CUS-10-14 | TC-CUS04-001-S03 |

### US-CUS04-002 Platform lists more questions and matching questions a few at a time

Type BE | actor Customer | routes: API-AST-02 GET /api/customer/v1/assistant/questions

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS04-002-S01 | AC-SEC-CUS-10-02 (AC-US-CUS04-002-03): Given a signed-in customer of one tenant, when they change an id in an assistant request (suggested question, answer id for the video address), then another tenant's question or video address is not returned. | `@owasp A01 AC-SEC-CUS-10-02  (The question list is read inside the caller's tenant only)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as the D6 customer of another tenant, then as a D6 customer in tenant Hero (own session) with a body or query field naming another tenant or dealer: the field must be ignored.<br>3. Give an internal address, a link-local address and a redirecting address wherever the server would fetch a user-supplied address; stub a slow and a failing outside system.<br>4. Change one character of the signed value or payload; replay a valid one a second time. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); an address not on the allow-list: 422 VALIDATION_FAILED, no outgoing call; a slow outside system: timeout inside the stated time, a clear error, no hang; a changed or replayed value fails the signature check: 401 or 403 with the standard error; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS04-002-S02 | AC-SEC-CUS-10-14 (AC-US-CUS04-002-04): Given any failure of an assistant operation, when the server answers, then the body is the standard failure body without stack, provider name or path. | `@owasp A05 AC-SEC-CUS-10-14  (A failure answers with the standard body)` | 1. Read the response headers and the error body of a good call and of a forced error (a thrown error, an unknown route, a wrong method); send an origin that is not on the allow-list. | the project's header set is present, an unknown origin gets no allow header, an error body is the standard body with no stack or setting; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS04-002-S01 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | own: a D6 customer in tenant Hero (own session); other tenant: the D6 customer of another tenant | ST-CUS04-002-BE-05 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS04-002-S02 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D2 Tenants, D1 Platform masters | own: a D6 customer in tenant Hero (own session) | ST-CUS04-002-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS04-002 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | The question list is read inside the caller's tenant only | SuggestedQuestionService.page | ST-CUS04-002-BE-05 | AC-SEC-CUS-10-02 | TC-CUS04-002-S01 |
| A05 | A failure answers with the standard body | SuggestedQuestionController.list | ST-CUS04-002-BE-01 | AC-SEC-CUS-10-14 | TC-CUS04-002-S02 |

### US-CUS04-003 Platform takes a typed question, checks it and passes it to the chat component

Type BE | actor Customer | routes: API-AST-03 POST /api/customer/v1/assistant/ask/text

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS04-003-S01 | AC-SEC-CUS-10-03 (AC-US-CUS04-003-09): Given a typed question that is empty, longer than the tenant's limit (300 by default) or has a wrong language value, when it is sent to API-AST-03, then the server refuses it with the standard error naming the field and nothing is answered. | `@owasp A03 AC-SEC-CUS-10-03  (An empty, too long or wrong-language question is refused naming the field)` | 1. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again.<br>2. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>3. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>4. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS04-003-S02 | AC-SEC-CUS-10-06 (AC-US-CUS04-003-10): Given the same question sent twice (double tap, retry), when the second arrives with the same idempotency key, then it has no second effect and no second answer is logged. | `@owasp A04 AC-SEC-CUS-10-06  (The same question with the same key has no second effect and no second log)` | 1. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result (or 409 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS04-003-S03 | AC-SEC-CUS-10-07 (AC-US-CUS04-003-11): Given more questions in a minute than the stated rate for one session, when another is sent, then it is limited with the standard error and the window shows the 'try again' message. | `@owasp A04 AC-SEC-CUS-10-07  (Questions above the stated rate in a minute are limited)` | 1. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again.<br>2. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay). | past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS04-003-S04 | AC-SEC-CUS-10-08 (AC-US-CUS04-003-12): Given the chat component or a check inside it fails or does not answer, when the platform handles the question, then the question is not answered from the model and the tenant's 'try again' message is shown; nothing unchecked is shown. | `@owasp A04 AC-SEC-CUS-10-08  (When the chat fails or does not answer, nothing unchecked is shown)` | 1. Call it as the D6 customer of another tenant, then as a D6 customer in tenant Hero (own session) with a body or query field naming another tenant or dealer: the field must be ignored.<br>2. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result (or 409 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS04-003-S05 | AC-SEC-CUS-10-14 (AC-US-CUS04-003-13): Given any failure of an assistant operation, when the server answers, then the body is the standard failure body without stack, provider name or path. | `@owasp A05 AC-SEC-CUS-10-14  (A failure answers with the standard body)` | 1. Read the response headers and the error body of a good call and of a forced error (a thrown error, an unknown route, a wrong method); send an origin that is not on the allow-list. | the project's header set is present, an unknown origin gets no allow header, an error body is the standard body with no stack or setting; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS04-003-S01 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D2 Tenants | own: a D6 customer in tenant Hero (own session) | ST-CUS04-003-BE-07 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS04-003-S02 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS04-003-BE-05 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS04-003-S03 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS04-003-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS04-003-S04 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D2 Tenants, D1 Platform masters | own: a D6 customer in tenant Hero (own session); other tenant: the D6 customer of another tenant | ST-CUS04-003-BE-05 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS04-003-S05 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D1 Platform masters, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS04-003-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS04-003 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A03 | An empty, too long or wrong-language question is refused naming the field | QuestionLimitsPolicy.assertLength | ST-CUS04-003-BE-07 | AC-SEC-CUS-10-03 | TC-CUS04-003-S01 |
| A04 | The same question with the same key has no second effect and no second log | QuestionIntakeService.handleText | ST-CUS04-003-BE-05 | AC-SEC-CUS-10-06 | TC-CUS04-003-S02 |
| A04 | Questions above the stated rate in a minute are limited | AskTextController.ask | ST-CUS04-003-BE-01 | AC-SEC-CUS-10-07 | TC-CUS04-003-S03 |
| A04 | When the chat fails or does not answer, nothing unchecked is shown; the try-again message is returned | QuestionIntakeService.handleText | ST-CUS04-003-BE-05 | AC-SEC-CUS-10-08 | TC-CUS04-003-S04 |
| A05 | A failure answers with the standard body | AskTextController.ask | ST-CUS04-003-BE-01 | AC-SEC-CUS-10-14 | TC-CUS04-003-S05 |

### US-CUS04-004 Platform takes a spoken question, turns it into text and checks it like a typed one

Type BE | actor Customer | routes: API-AST-04 POST /api/customer/v1/assistant/ask/speech

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS04-004-S01 | AC-SEC-CUS-10-05 (AC-US-CUS04-004-05): Given a speech clip that is of the wrong type (by content), longer than 30 seconds or too large, when it is sent to API-AST-04, then it is refused with the standard error (413 for size) and is not kept. | `@owasp A03 AC-SEC-CUS-10-05  (A clip of the wrong type, too long or too large is refused and not kept)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; status codes the story names: 413 PAYLOAD_TOO_LARGE; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS04-004-S02 | AC-SEC-CUS-04-X-03 (AC-US-CUS04-004-06): Given a voice clip is received, when the text has been produced or the call has failed, then the clip is deleted and no voice recording exists in storage, logs or backups (FR-025.3). | `@owasp A02 AC-SEC-CUS-04-X-03  (The clip is deleted when the text is back or the call has failed)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value. | the plain value is found in no response, error body, log line or stored field; a masked or hashed form only; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS04-004-S01 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS04-004-BE-06 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS04-004-S02 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS04-004-BE-05 | Real environment (test or staging) only. Outside it: named skip `needs-storage-encryption-backups-and-key-service`, owner Delivery lead |

Controls the LLD lists for US-CUS04-004 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A02 | The clip is deleted when the text is back or the call has failed | SpeechIntakeService.ask | ST-CUS04-004-BE-05 | AC-SEC-CUS-04-X-03 | TC-CUS04-004-S02 |
| A03 | A clip of the wrong type, too long or too large is refused and not kept | SpeechClipPolicy.assertClip | ST-CUS04-004-BE-06 | AC-SEC-CUS-10-05 | TC-CUS04-004-S01 |

### US-CUS04-005 Platform gives a signed, time-limited address for an answer video

Type BE | actor Customer | routes: API-AST-05 GET /api/customer/v1/assistant/answers/{answerId}/video

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS04-005-S01 | AC-SEC-CUS-10-01 (AC-US-CUS04-005-03): Given a caller without a signed-in customer session, when they call any assistant operation (API-AST-01 to API-AST-06), then the server refuses with the standard error and writes a security-log entry. | `@owasp A01 AC-SEC-CUS-10-01  (A video address is refused without a customer session)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as the D6 customer of another tenant, then as a D6 customer in tenant Hero (own session) with a body or query field naming another tenant or dealer: the field must be ignored.<br>3. Replace `{answerId}` in the path with an id of another tenant (D2 or D5) and with a made-up id.<br>4. Give an internal address, a link-local address and a redirecting address wherever the server would fetch a user-supplied address; stub a slow and a failing outside system.<br>5. Change one character of the signed value or payload; replay a valid one a second time.<br>6. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); an address not on the allow-list: 422 VALIDATION_FAILED, no outgoing call; a slow outside system: timeout inside the stated time, a clear error, no hang; a changed or replayed value fails the signature check: 401 or 403 with the standard error; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS04-005-S02 | AC-SEC-CUS-10-02 (AC-US-CUS04-005-04): Given a signed-in customer of one tenant, when they change an id in an assistant request (suggested question, answer id for the video address), then another tenant's question or video address is not returned. | `@owasp A01 AC-SEC-CUS-10-02  (An answer id of another tenant returns no address)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as the D6 customer of another tenant, then as a D6 customer in tenant Hero (own session) with a body or query field naming another tenant or dealer: the field must be ignored.<br>3. Replace `{answerId}` in the path with an id of another tenant (D2 or D5) and with a made-up id.<br>4. Give an internal address, a link-local address and a redirecting address wherever the server would fetch a user-supplied address; stub a slow and a failing outside system.<br>5. Change one character of the signed value or payload; replay a valid one a second time. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); an address not on the allow-list: 422 VALIDATION_FAILED, no outgoing call; a slow outside system: timeout inside the stated time, a clear error, no hang; a changed or replayed value fails the signature check: 401 or 403 with the standard error; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS04-005-S03 | AC-SEC-CUS-10-10 (AC-US-CUS04-005-05): Given an answer video address, when it is requested for an answer of the customer's own tenant, then it is signed and time-limited; after it expires, the video is not served. | `@owasp A01 AC-SEC-CUS-10-10  (The video address is signed and time-limited)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as the D6 customer of another tenant, then as a D6 customer in tenant Hero (own session) with a body or query field naming another tenant or dealer: the field must be ignored.<br>3. Replace `{answerId}` in the path with an id of another tenant (D2 or D5) and with a made-up id.<br>4. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again.<br>5. Give an internal address, a link-local address and a redirecting address wherever the server would fetch a user-supplied address; stub a slow and a failing outside system.<br>6. Change one character of the signed value or payload; replay a valid one a second time. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; an address not on the allow-list: 422 VALIDATION_FAILED, no outgoing call; a slow outside system: timeout inside the stated time, a clear error, no hang; a changed or replayed value fails the signature check: 401 or 403 with the standard error; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS04-005-S01 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D4 Programme content | own: a D6 customer in tenant Hero (own session); other tenant: the D6 customer of another tenant | ST-CUS04-005-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS04-005-S02 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D2 Tenants | own: a D6 customer in tenant Hero (own session); other tenant: the D6 customer of another tenant | ST-CUS04-005-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS04-005-S03 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D2 Tenants | own: a D6 customer in tenant Hero (own session); other tenant: the D6 customer of another tenant | ST-CUS04-005-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS04-005 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | A video address is refused without a customer session | AnswerVideoController.getAddress | ST-CUS04-005-BE-01 | AC-SEC-CUS-10-01 | TC-CUS04-005-S01 |
| A01 | An answer id of another tenant returns no address | AnswerVideoSigner.sign | ST-CUS04-005-BE-04 | AC-SEC-CUS-10-02 | TC-CUS04-005-S02 |
| A01 | The video address is signed and time-limited; after expiry the video is not served | AnswerVideoSigner.sign | ST-CUS04-005-BE-04 | AC-SEC-CUS-10-10 | TC-CUS04-005-S03 |

### US-CUS04-006 Platform gives the tenant's waiting, refusal and error messages in each language

Type BE | actor Customer | routes: API-AST-06 GET /api/customer/v1/assistant/messages

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS04-006-S01 | AC-SEC-CUS-10-01 (AC-US-CUS04-006-06): Given a caller without a signed-in customer session, when they call any assistant operation (API-AST-01 to API-AST-06), then the server refuses with the standard error and writes a security-log entry. | `@owasp A01 AC-SEC-CUS-10-01  (The message set is refused without a customer session)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Change one character of the signed value or payload; replay a valid one a second time.<br>3. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); a changed or replayed value fails the signature check: 401 or 403 with the standard error; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS04-006-S01 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D2 Tenants | own: a D6 customer in tenant Hero (own session) | ST-CUS04-006-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS04-006 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | The message set is refused without a customer session | AssistantMessagesController.list | ST-CUS04-006-BE-01 | AC-SEC-CUS-10-01 | TC-CUS04-006-S01 |

### US-CUS04-007 Platform records unanswered questions and keeps an audit trail of answers

Type BE | actor Content owner | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS04-007-S01 | AC-SEC-CUS-10-12 (AC-US-CUS04-007-03): Given a speech clip or typed question that contains personal details, when the platform writes logs and records, then no voice recording, name or mobile number is stored with the unanswered question and the log lines are masked. | `@owasp A02 AC-SEC-CUS-10-12  (No voice, name or mobile number is stored with the unanswered question)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value. | the plain value is found in no response, error body, log line or stored field; a masked or hashed form only; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS04-007-S02 | AC-SEC-CUS-10-13 (AC-US-CUS04-007-04): Given an answer is given, when it is shown, then an audit entry with the question, the answer version or model, the time and the result is written (FR-026.4). | `@owasp A09 AC-SEC-CUS-10-13  (Each answer writes an audit entry with question, answer version or model, time and result)` | 1. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | one audit or security-log record per event: who, what, when, tenant, reason; no secret or unmasked personal value; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: the event of the control (who, what, when, tenant). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS04-007-S01 | Jest unit | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D1 Platform masters | own: hero-content | ST-CUS04-007-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS04-007-S02 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D1 Platform masters | own: hero-content | ST-CUS04-007-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS04-007 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A02 | No voice, name or mobile number is stored with the unanswered question; log lines are masked | AnswerRecordingService.afterAnswer | ST-CUS04-007-BE-01 | AC-SEC-CUS-10-12 | TC-CUS04-007-S01 |
| A09 | Each answer writes an audit entry with question, answer version or model, time and result | AnswerRecordingService.afterAnswer | ST-CUS04-007-BE-01 | AC-SEC-CUS-10-13 | TC-CUS04-007-S02 |

### US-CUS04-008 Customer taps the Ask button on any signed-in screen and comes back to the same place

Type FE | actor Customer | routes: API-AST-01 POST /api/customer/v1/assistant/window

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS04-008-S01 | AC-SEC-CUS-10-11 (AC-US-CUS04-008-05): Given the customer's session ends (sign-out, idle time, administrator action), when the next assistant request is refused, then the screen clears the transcript and shows the session-ended screen. | `@owasp A07 AC-SEC-CUS-10-11  (When the session ends the next request is refused and the screen shows the session-ended)` | 1. Call it as hero-admin (staff token on a customer route) instead of a D6 customer in tenant Hero (own session); the same call must be refused although the screen hides the button.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Use a value after sign-out, after the idle time and after the longest time; send two refresh calls with one value at the same moment; read the cookie flags. | sign-in and session rules hold: wrong or old values give one neutral answer, a lock shows `lockedUntil`, a used refresh value ends the session family; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS04-008-S01 | Playwright | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D3 Staff accounts | own: a D6 customer in tenant Hero (own session); wrong role: hero-admin (staff token on a customer route) | ST-CUS04-008-FE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS04-008 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A07 | When the session ends the next request is refused and the screen shows the session-ended screen | AskButton.onTap | ST-CUS04-008-FE-01 | AC-SEC-CUS-10-11 | TC-CUS04-008-S01 |

### US-CUS04-009 Customer reads the assistant card, the transcript and the day's questions

Type FE | actor Customer | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS04-009-S01 | AC-SEC-CUS-09-01 (AC-US-CUS04-009-09): Given a signed-in customer, when the card lists 'Your questions today', then only the questions and answers of that customer's own session are shown. | `@owasp A01 AC-SEC-CUS-09-01  (The card lists only this customer's own session questions)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as hero-admin (staff token on a customer route) instead of a D6 customer in tenant Hero (own session); the same call must be refused although the screen hides the button.<br>3. Change one character of the signed value or payload; replay a valid one a second time. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); a changed or replayed value fails the signature check: 401 or 403 with the standard error; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS04-009-S01 | Playwright | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D4 Programme content | own: a D6 customer in tenant Hero (own session); wrong role: hero-admin (staff token on a customer route) | ST-CUS04-009-FE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS04-009 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | The card lists only this customer's own session questions | QuestionsToday.render | ST-CUS04-009-FE-03 | AC-SEC-CUS-09-01 | TC-CUS04-009-S01 |

### US-CUS04-010 Customer sees the avatar window with the face, the state line and the controls

Type FE | actor Customer | routes: API-AST-01 POST /api/customer/v1/assistant/window

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS04-010-S01 | AC-SEC-CUS-10-04 (AC-US-CUS04-010-13): Given a typed or spoken question or an answer that contains markup or script, when it is shown in the transcript, then it is shown as text and does not run. | `@owasp A03 AC-SEC-CUS-10-04  (Questions and answers in the transcript are shown as text)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS04-010-S02 | AC-SEC-CUS-10-11 (AC-US-CUS04-010-14): Given the customer's session ends (sign-out, idle time, administrator action), when the next assistant request arrives, then it is refused and the transcript on the screen is cleared. | `@owasp A07 AC-SEC-CUS-10-11  (When the session ends the transcript is cleared)` | 1. Call it as hero-admin (staff token on a customer route) instead of a D6 customer in tenant Hero (own session); the same call must be refused although the screen hides the button.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Use a value after sign-out, after the idle time and after the longest time; send two refresh calls with one value at the same moment; read the cookie flags. | sign-in and session rules hold: wrong or old values give one neutral answer, a lock shows `lockedUntil`, a used refresh value ends the session family; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS04-010-S01 | Playwright | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS04-010-FE-06 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS04-010-S02 | Playwright | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D3 Staff accounts | own: a D6 customer in tenant Hero (own session); wrong role: hero-admin (staff token on a customer route) | ST-CUS04-010-FE-07 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS04-010 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A03 | Questions and answers in the transcript are shown as text; script does not run | Transcript.render | ST-CUS04-010-FE-06 | AC-SEC-CUS-10-04 | TC-CUS04-010-S01 |
| A07 | When the session ends the transcript is cleared | TranscriptStore.clear | ST-CUS04-010-FE-07 | AC-SEC-CUS-10-11 | TC-CUS04-010-S02 |

### US-CUS04-012 Customer asks by typing or speaking and is told clearly when the input cannot be used

Type FE | actor Customer | routes: API-AST-03 POST /api/customer/v1/assistant/ask/text, API-AST-04 POST /api/customer/v1/assistant/ask/speech

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS04-012-S01 | AC-SEC-CUS-10-03 (AC-US-CUS04-012-12): Given a typed question that is empty or longer than the limit, when the server refuses it naming the field, then the screen shows the avatar's message and nothing is answered. | `@owasp A03 AC-SEC-CUS-10-03  (The server's refusal of an empty or long question is shown as the avatar's message)` | 1. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again.<br>2. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>3. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>4. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS04-012-S02 | AC-SEC-CUS-10-04 (AC-US-CUS04-012-13): Given a typed or spoken question or an answer that contains markup or script, when it is shown in the transcript, then it is shown as text and does not run. | `@owasp A03 AC-SEC-CUS-10-04  (A typed question that holds markup is shown as text)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS04-012-S01 | Playwright | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS04-012-FE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS04-012-S02 | Playwright | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS04-012-FE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS04-012 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A03 | The server's refusal of an empty or long question is shown as the avatar's message | AskBox.onSubmit | ST-CUS04-012-FE-01 | AC-SEC-CUS-10-03 | TC-CUS04-012-S01 |
| A03 | A typed question that holds markup is shown as text | AskBox.onSubmit | ST-CUS04-012-FE-01 | AC-SEC-CUS-10-04 | TC-CUS04-012-S02 |

### US-CUS04-013 Customer gets the answer: video, text, refusal or a waiting message in the avatar's words

Type FE | actor Customer | routes: API-AST-05 GET /api/customer/v1/assistant/answers/{answerId}/video, API-AST-06 GET /api/customer/v1/assistant/messages

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS04-013-S01 | AC-SEC-CUS-10-04 (AC-US-CUS04-013-18): Given a typed or spoken question or an answer that contains markup or script, when it is shown in the transcript, then it is shown as text and does not run. | `@owasp A03 AC-SEC-CUS-10-04  (A spoken or typed question or an answer with markup is shown as text)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS04-013-S02 | AC-SEC-CUS-10-07 (AC-US-CUS04-013-19): Given more questions in a minute than the stated rate, when the server limits the next one, then the window shows the try-again message of the tenant. | `@owasp A04 AC-SEC-CUS-10-07  (A limited question shows the tenant's try-again message)` | 1. Call it as the D6 customer of another tenant, then as a D6 customer in tenant Hero (own session) with a body or query field naming another tenant or dealer: the field must be ignored.<br>2. Replace `{answerId}` in the path with an id of another tenant (D2 or D5) and with a made-up id.<br>3. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again.<br>4. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay). | past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS04-013-S03 | AC-SEC-CUS-10-08 (AC-US-CUS04-013-20): Given the chat component fails or does not answer, when the window handles it, then it shows the tenant's try-again message and nothing unchecked is shown. | `@owasp A04 AC-SEC-CUS-10-08  (A chat failure shows the tenant's try-again message and nothing unchecked)` | 1. Call it as the D6 customer of another tenant, then as a D6 customer in tenant Hero (own session) with a body or query field naming another tenant or dealer: the field must be ignored.<br>2. Replace `{answerId}` in the path with an id of another tenant (D2 or D5) and with a made-up id.<br>3. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result (or 409 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS04-013-S01 | Playwright | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D4 Programme content, D2 Tenants | own: a D6 customer in tenant Hero (own session) | ST-CUS04-013-FE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS04-013-S02 | Playwright | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D2 Tenants | own: a D6 customer in tenant Hero (own session); other tenant: the D6 customer of another tenant | ST-CUS04-013-FE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS04-013-S03 | Playwright | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | own: a D6 customer in tenant Hero (own session); other tenant: the D6 customer of another tenant | ST-CUS04-013-FE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS04-013 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A03 | A spoken or typed question or an answer with markup is shown as text | AnswerBubble.render | ST-CUS04-013-FE-01 | AC-SEC-CUS-10-04 | TC-CUS04-013-S01 |
| A04 | A limited question shows the tenant's try-again message | RefusalNotice.render | ST-CUS04-013-FE-04 | AC-SEC-CUS-10-07 | TC-CUS04-013-S02 |
| A04 | A chat failure shows the tenant's try-again message and nothing unchecked | RefusalNotice.render | ST-CUS04-013-FE-04 | AC-SEC-CUS-10-08 | TC-CUS04-013-S03 |

### US-CUS04-015 Platform passes the question to the chat component and shows what it returns

Type INT | actor Tenant administrator | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS04-015-S01 | AC-SEC-CUS-10-08 (AC-US-CUS04-015-08): Given the chat component or a check inside it fails or does not answer, when the platform handles the question, then the question is not answered from the model and the tenant's 'try again' message is shown; nothing unchecked is shown. | `@owasp A04 AC-SEC-CUS-10-08  (An incomplete chat answer shows nothing and returns the try-again message)` | 1. Call it as demo-admin, then as hero-admin with a body or query field naming another tenant or dealer: the field must be ignored.<br>2. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result (or 409 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS04-015-S02 | AC-SEC-CUS-10-09 (AC-US-CUS04-015-09): Given the chat component is slow or failing, when the platform calls it, then the call times out, no provider or internal detail reaches the customer, and repeated calls back off and stop after a stated number. | `@owasp A10 AC-SEC-CUS-10-09  (The chat call times out, backs off and stops after a stated number of tries)` | 1. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again.<br>2. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay).<br>3. Give an internal address, a link-local address and a redirecting address wherever the server would fetch a user-supplied address; stub a slow and a failing outside system. | past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; the second call has no second effect and returns the first result (or 409 where the story says so); an address not on the allow-list: 422 VALIDATION_FAILED, no outgoing call; a slow outside system: timeout inside the stated time, a clear error, no hang; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS04-015-S03 | AC-SEC-CUS-04-X-01 (AC-US-CUS04-015-10): Given a new assistant interface, when the design is reviewed, then a short threat note exists for the assistant (abuse cases: prompt injection, flooding, personal data in questions) and the controls that answer them (gap G8). | `@owasp A04 AC-SEC-CUS-04-X-01  (A threat note for the assistant exists with the control for each abuse case)` | 1. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again.<br>2. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line.<br>3. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay). | past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS04-015-S04 | AC-SEC-CUS-04-X-02 (AC-US-CUS04-015-11): Given the platform calls the speech service or the chat component, when it needs a key, then the key is read from the secrets store and no key appears in the repository, logs or responses. | `@owasp A02 AC-SEC-CUS-04-X-02  (Chat and speech keys are read from the key service only)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value. | the plain value is found in no response, error body, log line or stored field; a masked or hashed form only; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS04-015-S01 | pytest API | D3 Staff accounts, D2 Tenants, D1 Platform masters, D4 Programme content | own: hero-admin; other tenant: demo-admin | ST-CUS04-015-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS04-015-S02 | pytest API | D3 Staff accounts, D2 Tenants, D1 Platform masters, D4 Programme content | own: hero-admin | ST-CUS04-015-BE-06 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS04-015-S03 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | own: hero-admin | ST-CUS04-015-IN-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS04-015-S04 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | own: hero-admin | ST-CUS04-015-BE-06 | Real environment (test or staging) only. Outside it: named skip `needs-storage-encryption-backups-and-key-service`, owner Delivery lead |

Controls the LLD lists for US-CUS04-015 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A02 | Chat and speech keys are read from the key service only | AssistantOutsideCalls.keyNames | ST-CUS04-015-BE-06 | AC-SEC-CUS-04-X-02 | TC-CUS04-015-S04 |
| A04 | A threat note for the assistant exists with the control for each abuse case | AssistantThreatNote.walkThrough | ST-CUS04-015-IN-01 | AC-SEC-CUS-04-X-01 | TC-CUS04-015-S03 |
| A04 | An incomplete chat answer shows nothing and returns the try-again message | ChatResultValidator.assertComplete | ST-CUS04-015-BE-02 | AC-SEC-CUS-10-08 | TC-CUS04-015-S01 |
| A10 | The chat call times out, backs off and stops after a stated number of tries; no provider detail reaches the customer | AssistantOutsideCalls.chatRule | ST-CUS04-015-BE-06 | AC-SEC-CUS-10-09 | TC-CUS04-015-S02 |

### US-CUS04-016 Platform turns speech into text with the tenant's speech service and keeps no recording

Type INT | actor Tenant administrator | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS04-016-S01 | AC-SEC-CUS-04-X-02 (AC-US-CUS04-016-01): Given the platform calls the speech service, when it needs a key, then the key is read from the secret service and no key appears in the repository, logs or responses. | `@owasp A02 AC-SEC-CUS-04-X-02  (The speech key is read from the key service only)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value. | the plain value is found in no response, error body, log line or stored field; a masked or hashed form only; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS04-016-S02 | AC-SEC-CUS-04-X-03 (AC-US-CUS04-016-02): Given a voice clip is received, when the text has been produced or the call has failed, then the clip is deleted and no voice recording exists in storage, logs or backups (FR-025.3). | `@owasp A02 AC-SEC-CUS-04-X-03  (The clip is deleted after the call)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value. | the plain value is found in no response, error body, log line or stored field; a masked or hashed form only; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS04-016-S03 | AC-SEC-CUS-10-12 (AC-US-CUS04-016-03): Given a speech clip that contains personal details, when the platform writes logs and records, then no voice recording, name or mobile number is stored and the log lines are masked. | `@owasp A02 AC-SEC-CUS-10-12  (No voice recording, name or number is stored)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value. | the plain value is found in no response, error body, log line or stored field; a masked or hashed form only; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS04-016-S01 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D1 Platform masters | own: hero-admin | ST-CUS04-016-BE-01 | Real environment (test or staging) only. Outside it: named skip `needs-storage-encryption-backups-and-key-service`, owner Delivery lead |
| TC-CUS04-016-S02 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D1 Platform masters | own: hero-admin | ST-CUS04-016-BE-02 | Real environment (test or staging) only. Outside it: named skip `needs-storage-encryption-backups-and-key-service`, owner Delivery lead |
| TC-CUS04-016-S03 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D1 Platform masters | own: hero-admin | ST-CUS04-016-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS04-016 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A02 | The speech key is read from the key service only | SpeechCallRunner.run | ST-CUS04-016-BE-01 | AC-SEC-CUS-04-X-02 | TC-CUS04-016-S01 |
| A02 | The clip is deleted after the call | ClipDisposer.dispose | ST-CUS04-016-BE-02 | AC-SEC-CUS-04-X-03 | TC-CUS04-016-S02 |
| A02 | No voice recording, name or number is stored; log lines are masked | SpeechCallRunner.run | ST-CUS04-016-BE-01 | AC-SEC-CUS-10-12 | TC-CUS04-016-S03 |

## 3. Controls with no case (N/A)

A control marked N/A in the baseline or in the LLD gets no case; the reason is kept so a reviewer can disagree.

| Code | Where marked | Control | Reason |
|---|---|---|---|
| A06 | LLD EPIC-CUS-04 | Libraries and their versions | this epic adds no new third-party package; the dependency and version gates are those of EPIC-PLT-01. The speech and chat providers are reached over HTTP through the outside-call client, not through a provider package |
| A08 | LLD EPIC-CUS-04 | Integrity of files, updates and data in transit between parts | this epic stores and accepts no file; the answer videos are checked and signed by the file service (EPIC-CNT-01, EPIC-CNT-04) and a voice clip is deleted after one call; the signed-call check of the chat is in EPIC-CUS-05 |

OWASP codes claimed with a case: A01, A02, A03, A04, A05, A07, A09, A10. Codes marked N/A: A06, A08.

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
| API-AST-01 | POST /api/customer/v1/assistant/window | no | an extra segment | a made-up parameter | language | Idempotency-Key | H1 to H6 in each place |
| API-AST-02 | GET /api/customer/v1/assistant/questions | no | an extra segment | a made-up parameter | limit, cursor, search, topic | - | H1 to H6 in each place |
| API-AST-03 | POST /api/customer/v1/assistant/ask/text | no | an extra segment | a made-up parameter | text, language, chipId | Idempotency-Key | H1 to H6 in each place |
| API-AST-04 | POST /api/customer/v1/assistant/ask/speech | no | an extra segment | a made-up parameter | a made-up field | Idempotency-Key | H1 to H6 in each place |
| API-AST-05 | GET /api/customer/v1/assistant/answers/{answerId}/video | no | answerId | a made-up parameter | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| API-AST-06 | GET /api/customer/v1/assistant/messages | no | an extra segment | a made-up parameter | none sent; a body is ignored or refused | - | H1 to H6 in each place |

Company and tenant scope manifest: every route with an identifier in the path, the scope rule, and the case that proves the limit.

| Route | Identifier in the path | Scope rule | Proving case or reason |
|---|---|---|---|
| API-AST-05 GET /api/customer/v1/assistant/answers/{answerId}/video | answerId | Customer taken from the session token only; an id in the path is checked against that customer and the tenant of the token | TC-CUS04-005-S02 |

## 5. Authentication status matrix

Not needed: the epic has no path that signs a user in, renews a session or sets a password. The authentication matrices are in the epics that have such paths (EPIC-STF-01, EPIC-CUS-01, EPIC-CUS-02).

## 6. Real-environment skips

A control that needs the real environment (headers behind the load balancer, certificates, container user, alarms, stored-data settings) runs there; outside it the test is skipped by name and the owner answers for it. Controls proved only by a build step run in the pipeline and are skipped by name outside it.

| Skip name | Needs | Owner | Cases |
|---|---|---|---|
| `needs-storage-encryption-backups-and-key-service` | Storage encryption, backups and key service | Delivery lead | TC-CUS04-004-S02, TC-CUS04-015-S04, TC-CUS04-016-S01, TC-CUS04-016-S02 |

## 7. Sources and checks

Sources: the stories file of the epic (criteria, OWASP map, contracts), the trace file, the OWASP control table of the LLD, the secure-coding baseline, the test-data index, the contract files, the SUBTASKS documents. The functional document and the trace are not changed.

Checks run by the build: every S id of the trace appears once and no other id appears; every control row of the LLD for a story with a case is carried by a case; every OWASP code the LLD claims has a case or an N/A reason. Cases whose LLD row was matched by criterion only (not by story): 0; cases with no card in the LLD: 0.
