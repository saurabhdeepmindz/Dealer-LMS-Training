# Security test cases - EPIC-CUS-05 Assistant engine: speech, languages, answer safety rules and fallback (interface epic) (v0.1)

Colours: black text is stated; text marked (suggested) is a project suggestion for the team to confirm.

[TOC]

## 1. Purpose and how to read

This document gives, for every security case (letter S) of the epic, the criterion `AC-SEC`, the control the low-level design names, the internal OWASP tag, the abuse steps, the expected answer, the test layer, the data set and account, the sub-task card and where the case must run. The case ids are exactly the ids of the trace file of the epic; no id is added. It is generated from the stories file, the trace, the LLD control table, the test-data index, the baseline and the contracts; do not edit it by hand.

The OWASP codes (A01 to A10, 2021 list) are internal tags that trace each control to its test. This document is not an OWASP compliance claim, a certification or a penetration test (VAPT).

| Item | Value |
|---|---|
| Epic | EPIC-CUS-05 Assistant engine: speech, languages, answer safety rules and fallback (interface epic) |
| Security cases (S) | 22 in 8 stories |
| Cases by OWASP tag | A01 7, A02 4, A03 2, A04 4, A05 1, A09 2, A10 2 |
| Cases by layer | Jest unit 3, pytest API 19 |
| Cases that need the real environment or the pipeline | 0 (named skips with owners in section 6) |
| Controls with no case (N/A in the LLD or the baseline) | 3 (reasons in section 3) |
| Routes in the sweep | 0 |
| Authentication status matrix | not needed: the epic has no sign-in, session renewal or password path |

Layers. pytest API: a call to the route of the test application. Jest unit: a unit test of a back-end class (hash, mask, signature, allow-list). Playwright and Vitest component: a screen test in a real browser, or a component test, for a front-end story. Pipeline scan, Configuration check and Review record: controls of the baseline that are proved by a build step, a setting or a written record.

Tag. Every automated test carries `// @owasp <A-code> <AC-SEC id>  (<control>)` so the OWASP check can trace it; the tag is shown in the third column.

## 2. Security cases by story

### US-CUS05-001 Platform gives the chat the tenant's assistant settings and wording

Type BE | actor Tenant administrator | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS05-001-S01 | AC-SEC-CUS-05-X-02 (AC-US-CUS05-001-05): Given a signed-in user of one tenant, when they change an id to another tenant's question record or answer, then it is not returned; unanswered questions and the answer log are visible only inside the tenant. | `@owasp A01 AC-SEC-CUS-05-X-02  (A signed-in user of one tenant)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as demo-admin, then as hero-admin with a body or query field naming another tenant or dealer: the field must be ignored.<br>3. Change one character of the signed value or payload; replay a valid one a second time. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); a changed or replayed value fails the signature check: 401 or 403 with the standard error; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS05-001-S02 | AC-SEC-CUS-05-X-14 (AC-US-CUS05-001-06): Given an answer, a fallback review or a setting change (switch, limit, label), when it happens, then an entry with who, what, when and result is written to the audit log. | `@owasp A09 AC-SEC-CUS-05-X-14  (An answer, a fallback review or a setting change (switch, limit, label))` | 1. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again.<br>2. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; one audit or security-log record per event: who, what, when, tenant, reason; no secret or unmasked personal value; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: the event of the control (who, what, when, tenant). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS05-001-S01 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | own: hero-admin; other tenant: demo-admin | ST-CUS05-006-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS05-001-S02 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D2 Tenants | own: hero-admin | ST-CUS05-007-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS05-001 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | A signed-in user of one tenant - when they change an id to another tenant's question record or answer : it is not returned; unanswered questions and the answer log are visible only inside the tenant. | UnansweredQuestionRepository.findByNormalised | ST-CUS05-006-BE-03 | AC-SEC-CUS-05-X-02 | TC-CUS05-001-S01 |
| A09 | An answer, a fallback review or a setting change (switch, limit, label) - when it happens : an entry with who, what, when and result is written to the audit log. | AssistantAnswerLog.append | ST-CUS05-007-BE-04 | AC-SEC-CUS-05-X-14 | TC-CUS05-001-S02 |

### US-CUS05-002 Platform decides whether the fallback answer may be used and counts its use per tenant

Type BE | actor Tenant administrator | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS05-002-S01 | AC-SEC-CUS-05-X-10 (AC-US-CUS05-002-03): Given a tenant's fallback usage limit and a request rate beyond the stated rate, when a question is sent, then the fallback is not called past the limit and the request is limited with the standard error. | `@owasp A04 AC-SEC-CUS-05-X-10  (A tenant's fallback usage limit and a request rate beyond the stated rate)` | 1. Call it as demo-admin, then as hero-admin with a body or query field naming another tenant or dealer: the field must be ignored.<br>2. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again.<br>3. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay). | past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS05-002-S02 | AC-SEC-CUS-05-X-11 (AC-US-CUS05-002-04): Given an error inside the answer check or the settings lookup, when the question is handled, then the fallback is not used and the tenant's refusal message is shown, never an unchecked answer. | `@owasp A04 AC-SEC-CUS-05-X-11  (An error inside the answer check or the settings lookup)` | 1. Call it as demo-admin, then as hero-admin with a body or query field naming another tenant or dealer: the field must be ignored.<br>2. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result (or 409 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS05-002-S01 | pytest API | D3 Staff accounts, D7 Limits and sign-in states, D2 Tenants, D1 Platform masters | own: hero-admin; other tenant: demo-admin | ST-CUS05-002-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS05-002-S02 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D2 Tenants | own: hero-admin; other tenant: demo-admin | ST-CUS05-002-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS05-002 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A04 | A tenant's fallback usage limit and a request rate beyond the stated rate - when a question is sent : the fallback is not called past the limit and the request is limited with the standard error. | FallbackLimitPolicy.isAllowed | ST-CUS05-002-BE-01 | AC-SEC-CUS-05-X-10 | TC-CUS05-002-S01 |
| A04 | An error inside the answer check or the settings lookup - when the question is handled : the fallback is not used and the tenant's refusal message is shown, never an unchecked answer. | FallbackLimitPolicy.isAllowed | ST-CUS05-002-BE-01 | AC-SEC-CUS-05-X-11 | TC-CUS05-002-S02 |

### US-CUS05-003 Platform turns a customer's speech into text and discards the clip

Type BE | actor Customer | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS05-003-S01 | AC-SEC-CUS-05-X-05 (AC-US-CUS05-003-05): Given a speech clip, a typed question or a stored record, when it is read from storage or from a log line, then no voice recording, name or mobile number is present and sensitive fields are masked. | `@owasp A02 AC-SEC-CUS-05-X-05  (A speech clip, a typed question or a stored record)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value. | the plain value is found in no response, error body, log line or stored field; a masked or hashed form only; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS05-003-S02 | AC-SEC-CUS-05-X-07 (AC-US-CUS05-003-06): Given a speech clip that is of the wrong type, too long or too large, when it is sent, then it is refused with the standard error and nothing is kept. | `@owasp A03 AC-SEC-CUS-05-X-07  (A speech clip that is of the wrong type, too long or too large)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS05-003-S01 | Jest unit | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS05-003-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS05-003-S02 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS05-003-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS05-003 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A02 | A speech clip, a typed question or a stored record - when it is read from storage or from a log line : no voice recording, name or mobile number is present and sensitive fields are masked. | SpeechAdapter.toText | ST-CUS05-003-BE-02 | AC-SEC-CUS-05-X-05 | TC-CUS05-003-S01 |
| A03 | A speech clip that is of the wrong type, too long or too large - when it is sent : it is refused with the standard error and nothing is kept. | SpeechAdapter.toText | ST-CUS05-003-BE-02 | AC-SEC-CUS-05-X-07 | TC-CUS05-003-S02 |

### US-CUS05-004 Tenant's own speech service delivers speech to text and text to speech

Type INT | actor Tenant administrator | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS05-004-S01 | AC-SEC-CUS-05-X-06 (AC-US-CUS05-004-02): Given the tenant's speech keys and language-model keys, when the repository, build images and logs are scanned, then no key is found; keys are read per tenant from the secrets store. | `@owasp A02 AC-SEC-CUS-05-X-06  (The tenant's speech keys and language-model keys)` | 1. Call it as demo-admin, then as hero-admin with a body or query field naming another tenant or dealer: the field must be ignored.<br>2. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value. | the plain value is found in no response, error body, log line or stored field; a masked or hashed form only; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS05-004-S02 | AC-SEC-CUS-05-X-12 (AC-US-CUS05-004-03): Given a slow or failing speech service, language model or chat component, when the platform calls it, then the call times out, retries back off and stop, a breaker holds further calls, and no provider detail reaches the customer. | `@owasp A10 AC-SEC-CUS-05-X-12  (A slow or failing speech service, language model or chat component)` | 1. Give an internal address, a link-local address and a redirecting address wherever the server would fetch a user-supplied address; stub a slow and a failing outside system. | an address not on the allow-list: 422 VALIDATION_FAILED, no outgoing call; a slow outside system: timeout inside the stated time, a clear error, no hang; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS05-004-S01 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D1 Platform masters | own: hero-admin; other tenant: demo-admin | ST-CUS05-003-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS05-004-S02 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D1 Platform masters | own: hero-admin | ST-CUS05-005-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS05-004 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A02 | The tenant's speech keys and language-model keys - when the repository, build images and logs are scanned : no key is found; keys are read per tenant from the secrets store. | SpeechAdapter.toText | ST-CUS05-003-BE-02 | AC-SEC-CUS-05-X-06 | TC-CUS05-004-S01 |
| A10 | A slow or failing speech service, language model or chat component - when the platform calls it : the call times out, retries back off and stop, a breaker holds further calls, and no provider detail reaches the customer. | ChatGatewayAdapter.ask | ST-CUS05-005-BE-02 | AC-SEC-CUS-05-X-12 | TC-CUS05-004-S02 |

### US-CUS05-005 Platform hands the question to the chat component and takes back the answer

Type INT | actor Customer | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS05-005-S01 | AC-SEC-CUS-05-X-01 (AC-US-CUS05-005-04): Given a caller without a signed-in session, when they call an assistant operation or read unanswered questions, then the server refuses with the standard error and writes a security-log entry. | `@owasp A01 AC-SEC-CUS-05-X-01  (A caller without a signed-in session)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Change one character of the signed value or payload; replay a valid one a second time.<br>3. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); a changed or replayed value fails the signature check: 401 or 403 with the standard error; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS05-005-S02 | AC-SEC-CUS-05-X-12 (AC-US-CUS05-005-05): Given a slow or failing speech service, language model or chat component, when the platform calls it, then the call times out, retries back off and stop, a breaker holds further calls, and no provider detail reaches the customer. | `@owasp A10 AC-SEC-CUS-05-X-12  (A slow or failing speech service, language model or chat component)` | 1. Give an internal address, a link-local address and a redirecting address wherever the server would fetch a user-supplied address; stub a slow and a failing outside system. | an address not on the allow-list: 422 VALIDATION_FAILED, no outgoing call; a slow outside system: timeout inside the stated time, a clear error, no hang; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS05-005-S03 | AC-SEC-CUS-05-X-13 (AC-US-CUS05-005-06): Given a failure, when the server answers, then the body is the standard failure body without stack, provider name or key. | `@owasp A05 AC-SEC-CUS-05-X-13  (A failure - when the server answers : the body is the standard failure body without)` | 1. Read the response headers and the error body of a good call and of a forced error (a thrown error, an unknown route, a wrong method); send an origin that is not on the allow-list. | the project's header set is present, an unknown origin gets no allow header, an error body is the standard body with no stack or setting; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS05-005-S04 | AC-SEC-CUS-05-X-15 (AC-US-CUS05-005-07): Given the assistant interface, when the design is reviewed, then a threat note for the assistant exists (gap G8). | `@owasp A04 AC-SEC-CUS-05-X-15  (The assistant interface)` | 1. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result (or 409 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS05-005-S01 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS05-005-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS05-005-S02 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D1 Platform masters, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS05-005-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS05-005-S03 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D1 Platform masters, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS05-005-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS05-005-S04 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS05-005-IN-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS05-005 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | A caller without a signed-in session - when they call an assistant operation or read unanswered questions : the server refuses with the standard error and writes a security-log entry. | ChatGatewayAdapter.ask | ST-CUS05-005-BE-02 | AC-SEC-CUS-05-X-01 | TC-CUS05-005-S01 |
| A04 | The assistant interface - when the design is reviewed : a threat note for the assistant exists (gap G8). | AssistantThreatNote.copyFor | ST-CUS05-005-IN-01 | AC-SEC-CUS-05-X-15 | TC-CUS05-005-S04 |
| A05 | A failure - when the server answers : the body is the standard failure body without stack, provider name or key. | ChatGatewayAdapter.ask | ST-CUS05-005-BE-02 | AC-SEC-CUS-05-X-13 | TC-CUS05-005-S03 |

### US-CUS05-006 Platform records a question with no approved answer, without personal details

Type BE | actor Content owner | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS05-006-S01 | AC-SEC-CUS-05-X-01 (AC-US-CUS05-006-03): Given a caller without a signed-in session, when they call an assistant operation or read unanswered questions, then the server refuses with the standard error and writes a security-log entry. | `@owasp A01 AC-SEC-CUS-05-X-01  (A caller without a signed-in session)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Change one character of the signed value or payload; replay a valid one a second time.<br>3. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); a changed or replayed value fails the signature check: 401 or 403 with the standard error; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS05-006-S02 | AC-SEC-CUS-05-X-02 (AC-US-CUS05-006-04): Given a signed-in user of one tenant, when they change an id to another tenant's question record or answer, then it is not returned; unanswered questions and the answer log are visible only inside the tenant. | `@owasp A01 AC-SEC-CUS-05-X-02  (A signed-in user of one tenant)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as demo-content, then as hero-content with a body or query field naming another tenant or dealer: the field must be ignored.<br>3. Change one character of the signed value or payload; replay a valid one a second time. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); a changed or replayed value fails the signature check: 401 or 403 with the standard error; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS05-006-S03 | AC-SEC-CUS-05-X-05 (AC-US-CUS05-006-05): Given a speech clip, a typed question or a stored record, when it is read from storage or from a log line, then no voice recording, name or mobile number is present and sensitive fields are masked. | `@owasp A02 AC-SEC-CUS-05-X-05  (A speech clip, a typed question or a stored record)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value. | the plain value is found in no response, error body, log line or stored field; a masked or hashed form only; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS05-006-S04 | AC-SEC-CUS-05-X-08 (AC-US-CUS05-006-06): Given a question or label that contains hostile strings or markup, when it is stored, shown to the content owner or shown to the customer, then it is plain text and no query or script runs. | `@owasp A03 AC-SEC-CUS-05-X-08  (A question or label that contains hostile strings or markup)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS05-006-S01 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D4 Programme content, D5 Dealers and QR codes | own: hero-content | ST-CUS05-005-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS05-006-S02 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | own: hero-content; other tenant: demo-content | ST-CUS05-006-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS05-006-S03 | Jest unit | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D4 Programme content, D5 Dealers and QR codes | own: hero-content | ST-CUS05-003-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS05-006-S04 | pytest API | D3 Staff accounts, D4 Programme content, D5 Dealers and QR codes, D6 Customers and progress states | own: hero-content | ST-CUS05-006-BE-06 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS05-006 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A03 | A question or label that contains hostile strings or markup - when it is stored, shown to the content owner or shown to the customer : it is plain text and no query or script runs. | UnansweredQuestionRecorder.record | ST-CUS05-006-BE-06 | AC-SEC-CUS-05-X-08 | TC-CUS05-006-S04 |

### US-CUS05-007 Platform logs every answer with its source for audit

Type BE | actor Safety reviewer | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS05-007-S01 | AC-SEC-CUS-05-X-02 (AC-US-CUS05-007-02): Given a signed-in user of one tenant, when they change an id to another tenant's question record or answer, then it is not returned; unanswered questions and the answer log are visible only inside the tenant. | `@owasp A01 AC-SEC-CUS-05-X-02  (A signed-in user of one tenant)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as demo-content, then as hero-content with a body or query field naming another tenant or dealer: the field must be ignored.<br>3. Change one character of the signed value or payload; replay a valid one a second time. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); a changed or replayed value fails the signature check: 401 or 403 with the standard error; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS05-007-S02 | AC-SEC-CUS-05-X-05 (AC-US-CUS05-007-03): Given a speech clip, a typed question or a stored record, when it is read from storage or from a log line, then no voice recording, name or mobile number is present and sensitive fields are masked. | `@owasp A02 AC-SEC-CUS-05-X-05  (A speech clip, a typed question or a stored record)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value. | the plain value is found in no response, error body, log line or stored field; a masked or hashed form only; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS05-007-S03 | AC-SEC-CUS-05-X-09 (AC-US-CUS05-007-04): Given the same question sent twice, when the second arrives, then it has no second effect: one answer log entry and one count increase. | `@owasp A04 AC-SEC-CUS-05-X-09  (The same question sent twice)` | 1. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay).<br>2. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | the second call has no second effect and returns the first result (or 409 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS05-007-S04 | AC-SEC-CUS-05-X-14 (AC-US-CUS05-007-05): Given an answer, a fallback review or a setting change (switch, limit, label), when it happens, then an entry with who, what, when and result is written to the audit log. | `@owasp A09 AC-SEC-CUS-05-X-14  (An answer, a fallback review or a setting change (switch, limit, label))` | 1. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again.<br>2. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; one audit or security-log record per event: who, what, when, tenant, reason; no secret or unmasked personal value; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: the event of the control (who, what, when, tenant). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS05-007-S01 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D1 Platform masters | own: hero-content; other tenant: demo-content | ST-CUS05-006-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS05-007-S02 | Jest unit | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D1 Platform masters, D4 Programme content | own: hero-content | ST-CUS05-003-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS05-007-S03 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D1 Platform masters, D4 Programme content | own: hero-content | ST-CUS05-007-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS05-007-S04 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D1 Platform masters | own: hero-content | ST-CUS05-007-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS05-007 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A04 | The same question sent twice - when the second arrives : it has no second effect: one answer log entry and one count increase. | AssistantAnswerLog.append | ST-CUS05-007-BE-04 | AC-SEC-CUS-05-X-09 | TC-CUS05-007-S03 |

### US-CUS05-008 Safety team reviews fallback answers and marks them unsafe or approves them

Type BE | actor Safety reviewer | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS05-008-S01 | AC-SEC-CUS-05-X-03 (AC-US-CUS05-008-02): Given a content owner or safety reviewer action (mark unsafe, make approved answer), when someone without that role tries it, then it is refused and logged. | `@owasp A01 AC-SEC-CUS-05-X-03  (A content owner or safety reviewer action (mark unsafe, make approved answer))` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as a D6 customer token instead of hero-content; the same call must be refused although the screen hides the button.<br>3. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS05-008-S02 | AC-SEC-CUS-05-X-04 (AC-US-CUS05-008-03): Given a fallback answer waiting for review, when a person who is not the named reviewer tries to act on it, then it is refused and logged. | `@owasp A01 AC-SEC-CUS-05-X-04  (A fallback answer waiting for review)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS05-008-S01 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D4 Programme content, D7 Limits and sign-in states | own: hero-content; wrong role: a D6 customer token | ST-CUS05-008-BE-05 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS05-008-S02 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D4 Programme content, D7 Limits and sign-in states | own: hero-content | ST-CUS05-008-BE-05 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS05-008 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | A content owner or safety reviewer action (mark unsafe, make approved answer) - when someone without that role tries it : it is refused and logged. | FallbackReviewQueue.decide | ST-CUS05-008-BE-05 | AC-SEC-CUS-05-X-03 | TC-CUS05-008-S01 |
| A01 | A fallback answer waiting for review - when a person who is not the named reviewer tries to act on it : it is refused and logged. | FallbackReviewQueue.decide | ST-CUS05-008-BE-05 | AC-SEC-CUS-05-X-04 | TC-CUS05-008-S02 |

## 3. Controls with no case (N/A)

A control marked N/A in the baseline or in the LLD gets no case; the reason is kept so a reviewer can disagree.

| Code | Where marked | Control | Reason |
|---|---|---|---|
| A06 | LLD EPIC-CUS-05 | Libraries and their versions | no new library is added as a control; the speech and language-model software kits are chosen at dependency review (LLD-EPIC-PLT-01) and no criterion of the stories names one |
| A07 | LLD EPIC-CUS-05 | Sign-in, session, passwords | this epic has no sign-in, session or password of its own; the session of the customer is checked by SessionGuard on the routes of EPIC-CUS-04 (LLD-EPIC-PLT-01) |
| A08 | LLD EPIC-CUS-05 | Integrity of files, updates and data in transit | no file is stored and no signed update is made; the speech clip is checked by `FileChecker` (see A03) and discarded |

OWASP codes claimed with a case: A01, A02, A03, A04, A05, A09, A10. Codes marked N/A: A06, A07, A08.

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

Routes of the epic: 0 HTTP routes owned. The epic owns no route; 0 route(s) used from other epics are listed for the scope manifest and are swept in their own epic.

| Route | Method and path | Public | In the path | In the query | In the body | Header | Hostile strings sent |
|---|---|---|---|---|---|---|---|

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

Checks run by the build: every S id of the trace appears once and no other id appears; every control row of the LLD for a story with a case is carried by a case; every OWASP code the LLD claims has a case or an N/A reason. Cases whose LLD row was matched by criterion only (not by story): 7; cases with no card in the LLD: 0.
