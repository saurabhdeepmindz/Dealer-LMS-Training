# Security test cases - EPIC-CUS-01 Welcome, registration, consent and code sign-in (v0.1)

Colours: black text is stated; text marked (suggested) is a project suggestion for the team to confirm.

[TOC]

## 1. Purpose and how to read

This document gives, for every security case (letter S) of the epic, the criterion `AC-SEC`, the control the low-level design names, the internal OWASP tag, the abuse steps, the expected answer, the test layer, the data set and account, the sub-task card and where the case must run. The case ids are exactly the ids of the trace file of the epic; no id is added. It is generated from the stories file, the trace, the LLD control table, the test-data index, the baseline and the contracts; do not edit it by hand.

The OWASP codes (A01 to A10, 2021 list) are internal tags that trace each control to its test. This document is not an OWASP compliance claim, a certification or a penetration test (VAPT).

| Item | Value |
|---|---|
| Epic | EPIC-CUS-01 Welcome, registration, consent and code sign-in |
| Security cases (S) | 37 in 10 stories |
| Cases by OWASP tag | A01 6, A02 4, A03 8, A04 7, A05 2, A07 6, A09 3, A10 1 |
| Cases by layer | Jest unit 3, Playwright 6, pytest API 28 |
| Cases that need the real environment or the pipeline | 0 (named skips with owners in section 6) |
| Controls with no case (N/A in the LLD or the baseline) | 3 (reasons in section 3) |
| Routes in the sweep | 7 |
| Authentication status matrix | yes (section 5) |

Layers. pytest API: a call to the route of the test application. Jest unit: a unit test of a back-end class (hash, mask, signature, allow-list). Playwright and Vitest component: a screen test in a real browser, or a component test, for a front-end story. Pipeline scan, Configuration check and Review record: controls of the baseline that are proved by a build step, a setting or a written record.

Tag. Every automated test carries `// @owasp <A-code> <AC-SEC id>  (<control>)` so the OWASP check can trace it; the tag is shown in the third column.

## 2. Security cases by story

### US-CUS01-001 Platform opens the welcome entry from a dealer QR code

Type BE | actor Customer | routes: API-AUTH-09 GET /api/customer/v1/auth/entry

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS01-001-S01 | AC-SEC-CUS-01-01 (AC-US-CUS01-001-04): Given the entry is requested without any session, when API-AUTH-09 is called, then it is served because it is on the written public-route list, and no other customer route opens without a valid token. | `@owasp A01 AC-SEC-CUS-01-01  (The welcome entry is served without a session because it is on the written public-route)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as the D6 customer of another tenant, then as a D6 customer in tenant Hero (own session) with a body or query field naming another tenant or dealer: the field must be ignored. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS01-001-S02 | AC-SEC-CUS-01-02 (AC-US-CUS01-001-05): Given a dealer token that was changed by hand, when the entry is requested, then no tenant or dealer data is returned and the answer is the standard error. | `@owasp A01 AC-SEC-CUS-01-02  (A dealer token changed by hand gives no tenant or dealer data and the standard error)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as the D6 customer of another tenant, then as a D6 customer in tenant Hero (own session) with a body or query field naming another tenant or dealer: the field must be ignored.<br>3. Change one character of the signed value or payload; replay a valid one a second time. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); a changed or replayed value fails the signature check: 401 or 403 with the standard error; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS01-001-S03 | AC-SEC-CUS-01-03 (AC-US-CUS01-001-06): Given a dealer token or language value with script text or line breaks, when the entry is requested, then it is treated as plain text and nothing runs or is added to a header. | `@owasp A03 AC-SEC-CUS-01-03  (Script text or line breaks in the dealer token or language are plain text and never reach)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line.<br>4. Read the response headers and the error body of a good call and of a forced error (a thrown error, an unknown route, a wrong method); send an origin that is not on the allow-list. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS01-001-S01 | pytest API | D6 Customers and progress states, D4 Programme content, D5 Dealers and QR codes, D2 Tenants | own: a D6 customer in tenant Hero (own session); other tenant: the D6 customer of another tenant | ST-CUS01-001-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS01-001-S02 | pytest API | D6 Customers and progress states, D2 Tenants, D4 Programme content, D5 Dealers and QR codes | own: a D6 customer in tenant Hero (own session); other tenant: the D6 customer of another tenant | ST-CUS01-001-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS01-001-S03 | pytest API | D6 Customers and progress states, D4 Programme content, D5 Dealers and QR codes, D2 Tenants | own: a D6 customer in tenant Hero (own session) | ST-CUS01-001-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS01-001 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | The welcome entry is served without a session because it is on the written public-route list; no other customer route opens without a valid token | EntryController.resolve | ST-CUS01-001-BE-01 | AC-SEC-CUS-01-01 | TC-CUS01-001-S01 |
| A01 | A dealer token changed by hand gives no tenant or dealer data and the standard error | EntryResolver.resolve | ST-CUS01-001-BE-04 | AC-SEC-CUS-01-02 | TC-CUS01-001-S02 |
| A03 | Script text or line breaks in the dealer token or language are plain text and never reach a header | EntryQueryDto.fields | ST-CUS01-001-BE-02 | AC-SEC-CUS-01-03 | TC-CUS01-001-S03 |

### US-CUS01-002 Platform serves the consent notice and keeps the withdrawal of a choice

Type BE | actor Customer | routes: API-AUTH-08 GET /api/customer/v1/auth/consent-notice, API-AUTH-07 POST /api/customer/v1/auth/consent/withdraw

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS01-002-S01 | AC-SEC-CUS-03-01 (AC-US-CUS01-002-06): Given the consent text is requested before any sign-in, when API-AUTH-08 is called, then it is served because it is on the public-route list; a withdrawal (API-AUTH-07) without a valid session is refused. | `@owasp A01 AC-SEC-CUS-03-01  (The consent text is public)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS01-002-S02 | AC-SEC-CUS-03-02 (AC-US-CUS01-002-07): Given a withdrawal sent for another customer's record, when it is called, then it is refused and no record changes. | `@owasp A01 AC-SEC-CUS-03-02  (A withdrawal for another customer's record is refused and nothing changes (customer taken)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as the D6 customer of another tenant, then as a D6 customer in tenant Hero (own session) with a body or query field naming another tenant or dealer: the field must be ignored. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS01-002-S03 | AC-SEC-CUS-03-03 (AC-US-CUS01-002-08): Given a consent choice or its withdrawal, when it is made, then an audit entry records who, what, when and result and the entry cannot be changed afterwards. | `@owasp A09 AC-SEC-CUS-03-03  (Every consent choice and withdrawal writes an audit entry that cannot be changed)` | 1. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | one audit or security-log record per event: who, what, when, tenant, reason; no secret or unmasked personal value; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: the event of the control (who, what, when, tenant). |
| TC-CUS01-002-S04 | AC-SEC-CUS-03-04 (AC-US-CUS01-002-09): Given consent records, when a response or log line is produced, then the consent record is masked or left out unless the owner of the record asks for it. | `@owasp A02 AC-SEC-CUS-03-04  (Consent records are masked or left out of responses and logs unless the owner asks)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value. | the plain value is found in no response, error body, log line or stored field; a masked or hashed form only; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS01-002-S05 | AC-SEC-CUS-03-05 (AC-US-CUS01-002-10): Given the withdrawal is sent twice, when the second call arrives, then it has no second effect and no error is shown to the customer. | `@owasp A04 AC-SEC-CUS-03-05  (A withdrawal sent twice has no second effect and shows no error)` | 1. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result (or 409 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS01-002-S06 | AC-SEC-CUS-03-06 (AC-US-CUS01-002-11): Given consent text from the tenant that contains markup or script, when it is returned, then it is plain text. | `@owasp A03 AC-SEC-CUS-03-06  (Tenant consent text with markup or script is returned as plain text)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS01-002-S01 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS01-002-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS01-002-S02 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D4 Programme content, D2 Tenants | own: a D6 customer in tenant Hero (own session); other tenant: the D6 customer of another tenant | ST-CUS01-002-BE-06 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS01-002-S03 | pytest API | D6 Customers and progress states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS01-002-BE-06 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS01-002-S04 | Jest unit | D6 Customers and progress states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS01-002-BE-05 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS01-002-S05 | pytest API | D6 Customers and progress states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS01-002-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS01-002-S06 | pytest API | D6 Customers and progress states, D2 Tenants, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS01-002-BE-07 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS01-002 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | The consent text is public; a withdrawal without a valid session is refused | ConsentController.withdraw | ST-CUS01-002-BE-01 | AC-SEC-CUS-03-01 | TC-CUS01-002-S01 |
| A01 | A withdrawal for another customer's record is refused and nothing changes (customer taken from the token only) | ConsentService.withdraw | ST-CUS01-002-BE-06 | AC-SEC-CUS-03-02 | TC-CUS01-002-S02 |
| A02 | Consent records are masked or left out of responses and logs unless the owner asks | ConsentChoicesTransformer.toResponse | ST-CUS01-002-BE-05 | AC-SEC-CUS-03-04 | TC-CUS01-002-S04 |
| A03 | Tenant consent text with markup or script is returned as plain text | NoticeTextCleaner.clean | ST-CUS01-002-BE-07 | AC-SEC-CUS-03-06 | TC-CUS01-002-S06 |
| A04 | A withdrawal sent twice has no second effect and shows no error | ConsentController.withdraw | ST-CUS01-002-BE-01 | AC-SEC-CUS-03-05 | TC-CUS01-002-S05 |
| A09 | Every consent choice and withdrawal writes an audit entry that cannot be changed | ConsentService.withdraw | ST-CUS01-002-BE-06 | AC-SEC-CUS-03-03 | TC-CUS01-002-S03 |

### US-CUS01-003 Platform registers a customer with name, number and consent

Type BE | actor Customer | routes: API-AUTH-01 POST /api/customer/v1/auth/register

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS01-003-S01 | AC-SEC-CUS-02-01 (AC-US-CUS01-003-09): Given a name or number with hostile strings, when it is called, then the value is refused or treated as plain text, nothing is stored as code and no query changes. | `@owasp A03 AC-SEC-CUS-02-01  (Name or number with hostile strings is refused or stored as plain text)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS01-003-S02 | AC-SEC-CUS-02-03 (AC-US-CUS01-003-10): Given a registration stored, when the data store is read, then name and mobile number are encrypted with a keyed hash for lookup, and they do not appear in logs or error bodies. | `@owasp A02 AC-SEC-CUS-02-03  (Name and mobile number are encrypted with a keyed hash for lookup and are not in logs or)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value. | the plain value is found in no response, error body, log line or stored field; a masked or hashed form only; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS01-003-S03 | AC-SEC-CUS-02-04 (AC-US-CUS01-003-11): Given the register call is sent twice (double tap, retry), when the second arrives, then no second registration is made. | `@owasp A04 AC-SEC-CUS-02-04  (A register call sent twice makes no second registration)` | 1. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result (or 409 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS01-003-S04 | AC-SEC-CUS-02-05 (AC-US-CUS01-003-12): Given valid fields, when it is sent without the signed dealer token or with a token of another tenant, then it is refused and the refusal is written to the security log. | `@owasp A01 AC-SEC-CUS-02-05  (A register call without the signed dealer token, or with one of another tenant, is)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as the D6 customer of another tenant, then as a D6 customer in tenant Hero (own session) with a body or query field naming another tenant or dealer: the field must be ignored.<br>3. Change one character of the signed value or payload; replay a valid one a second time.<br>4. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); a changed or replayed value fails the signature check: 401 or 403 with the standard error; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS01-003-S05 | AC-SEC-CUS-02-07 (AC-US-CUS01-003-13): Given a registration, when it is made, then an audit entry records who (masked number), what (registration, consent choices), when and result. | `@owasp A09 AC-SEC-CUS-02-07  (A registration writes an audit entry with the masked number, choices, time and result)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value.<br>2. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | the plain value is found in no response, error body, log line or stored field; a masked or hashed form only; one audit or security-log record per event: who, what, when, tenant, reason; no secret or unmasked personal value; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: the event of the control (who, what, when, tenant). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS01-003-S01 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D4 Programme content, D5 Dealers and QR codes | own: a D6 customer in tenant Hero (own session) | ST-CUS01-003-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS01-003-S02 | Jest unit | D6 Customers and progress states, D4 Programme content, D5 Dealers and QR codes | own: a D6 customer in tenant Hero (own session) | ST-CUS01-003-BE-08 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS01-003-S03 | pytest API | D6 Customers and progress states, D4 Programme content, D5 Dealers and QR codes | own: a D6 customer in tenant Hero (own session) | ST-CUS01-003-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS01-003-S04 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | own: a D6 customer in tenant Hero (own session); other tenant: the D6 customer of another tenant | ST-CUS01-003-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS01-003-S05 | pytest API | D6 Customers and progress states, D4 Programme content, D5 Dealers and QR codes | own: a D6 customer in tenant Hero (own session) | ST-CUS01-003-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS01-003 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | A register call without the signed dealer token, or with one of another tenant, is refused and written to the security log | RegistrationService.register | ST-CUS01-003-BE-04 | AC-SEC-CUS-02-05 | TC-CUS01-003-S04 |
| A02 | Name and mobile number are encrypted with a keyed hash for lookup and are not in logs or error bodies | FieldCipher.encrypt | ST-CUS01-003-BE-08 | AC-SEC-CUS-02-03 | TC-CUS01-003-S02 |
| A03 | Name or number with hostile strings is refused or stored as plain text; no query changes | RegisterDto.fields | ST-CUS01-003-BE-02 | AC-SEC-CUS-02-01 | TC-CUS01-003-S01 |
| A04 | A register call sent twice makes no second registration | RegistrationController.register | ST-CUS01-003-BE-01 | AC-SEC-CUS-02-04 | TC-CUS01-003-S03 |
| A09 | A registration writes an audit entry with the masked number, choices, time and result | RegistrationService.register | ST-CUS01-003-BE-04 | AC-SEC-CUS-02-07 | TC-CUS01-003-S05 |

### US-CUS01-004 Platform sends a one-time code to a registered number

Type BE | actor Customer | routes: API-AUTH-02 POST /api/customer/v1/auth/code/request

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS01-004-S01 | AC-SEC-CUS-02-02 (AC-US-CUS01-004-05): Given a number of any state, when a code is requested, then the answer to a third party does not reveal more than the screen's own states and repeated requests are limited. | `@owasp A07 AC-SEC-CUS-02-02  (A code request reveals no more than the screen's own states and repeated requests are)` | 1. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again.<br>2. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay). | past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; the second call has no second effect and returns the first result (or 409 where the story says so); sign-in and session rules hold: wrong or old values give one neutral answer, a lock shows `lockedUntil`, a used refresh value ends the session family; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS01-004-S02 | AC-SEC-CUS-04-01 (AC-US-CUS01-004-06): Given a one-time code, when it is stored, then only a keyed hash is in the data store; it is made from the secure random source and is never in a response, a log line or an error body. | `@owasp A02 AC-SEC-CUS-04-01  (The code is made from the secure random source, stored only as a keyed hash and never in)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value. | the plain value is found in no response, error body, log line or stored field; a masked or hashed form only; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS01-004-S03 | AC-SEC-CUS-04-02 (AC-US-CUS01-004-07): Given repeated code requests over the limit, when another arrives, then it is limited with the standard error and the answer does not say whether the number has an account. | `@owasp A07 AC-SEC-CUS-04-02  (Code requests over the limit are refused with the standard error that does not say)` | 1. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again.<br>2. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay). | past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; the second call has no second effect and returns the first result (or 409 where the story says so); sign-in and session rules hold: wrong or old values give one neutral answer, a lock shows `lockedUntil`, a used refresh value ends the session family; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS01-004-S04 | AC-SEC-CUS-01-X-02 (AC-US-CUS01-004-08): Given the code numbers (life, tries, wait, requests per hour), when code needs them, then they are read from typed central configuration and not written in the code. | `@owasp A05 AC-SEC-CUS-01-X-02  (Code life, tries, wait and requests per hour come from typed central configuration)` | 1. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again.<br>2. Read the response headers and the error body of a good call and of a forced error (a thrown error, an unknown route, a wrong method); send an origin that is not on the allow-list. | past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; the project's header set is present, an unknown origin gets no allow header, an error body is the standard body with no stack or setting; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS01-004-S05 | AC-SEC-CUS-01-X-03 (AC-US-CUS01-004-09): Given the sign-in flow, when the design is reviewed, then a short threat note exists with abuse cases (code guessing, number harvesting, text message pumping) and the controls that answer them. | `@owasp A04 AC-SEC-CUS-01-X-03  (A threat note lists code guessing, number harvesting and text message pumping with the)` | 1. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result (or 409 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS01-004-S01 | pytest API | D6 Customers and progress states, D7 Limits and sign-in states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS01-004-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS01-004-S02 | Jest unit | D6 Customers and progress states, D7 Limits and sign-in states | own: a D6 customer in tenant Hero (own session) | ST-CUS01-004-BE-05 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS01-004-S03 | pytest API | D6 Customers and progress states, D7 Limits and sign-in states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS01-004-BE-06 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS01-004-S04 | pytest API | D6 Customers and progress states, D7 Limits and sign-in states | own: a D6 customer in tenant Hero (own session) | ST-CUS01-004-BE-11 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS01-004-S05 | pytest API | D6 Customers and progress states, D7 Limits and sign-in states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS01-004-IN-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS01-004 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A02 | The code is made from the secure random source, stored only as a keyed hash and never in a response, log line or error body | OneTimeCodeHasher.hash | ST-CUS01-004-BE-05 | AC-SEC-CUS-04-01 | TC-CUS01-004-S02 |
| A04 | A threat note lists code guessing, number harvesting and text message pumping with the control for each | CustomerSignInThreatNote.walkThrough | ST-CUS01-004-IN-01 | AC-SEC-CUS-01-X-03 | TC-CUS01-004-S05 |
| A05 | Code life, tries, wait and requests per hour come from typed central configuration | OneTimeCodeConfig.values | ST-CUS01-004-BE-11 | AC-SEC-CUS-01-X-02 | TC-CUS01-004-S04 |
| A07 | A code request reveals no more than the screen's own states and repeated requests are limited | OneTimeCodeService.request | ST-CUS01-004-BE-04 | AC-SEC-CUS-02-02 | TC-CUS01-004-S01 |
| A07 | Code requests over the limit are refused with the standard error that does not say whether the number has an account | CodeAttemptsPolicy.assertCanRequest | ST-CUS01-004-BE-06 | AC-SEC-CUS-04-02 | TC-CUS01-004-S03 |

### US-CUS01-005 Platform checks the code and starts the customer session

Type BE | actor Customer | routes: API-AUTH-03 POST /api/customer/v1/auth/code/verify

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS01-005-S01 | AC-SEC-CUS-04-03 (AC-US-CUS01-005-10): Given a code that is wrong, expired, used or locked, when the customer is told, then the text does not reveal the correct code or the account state beyond the screen's own states. | `@owasp A07 AC-SEC-CUS-04-03  (A wrong, expired, used or locked code message reveals neither the correct code nor the)` | 1. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again.<br>2. Use a value after sign-out, after the idle time and after the longest time; send two refresh calls with one value at the same moment; read the cookie flags. | past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; sign-in and session rules hold: wrong or old values give one neutral answer, a lock shows `lockedUntil`, a used refresh value ends the session family; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS01-005-S02 | AC-SEC-CUS-04-04 (AC-US-CUS01-005-11): Given a successful verify, when the cookies are set, then the access and refresh values are http-only, secure and not sent on cross-site requests, and a new session value is issued; an old session value no longer works. | `@owasp A07 AC-SEC-CUS-04-04  (Cookies are http-only, secure and same-site and a new session value is issued)` | 1. Use a value after sign-out, after the idle time and after the longest time; send two refresh calls with one value at the same moment; read the cookie flags.<br>2. Fail the sign-in step the stated number of times, then use the right value; check the lock, the answer wording and the delay. | sign-in and session rules hold: wrong or old values give one neutral answer, a lock shows `lockedUntil`, a used refresh value ends the session family; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS01-005-S03 | AC-SEC-CUS-04-05 (AC-US-CUS01-005-12): Given two verify calls with the same code arrive at the same moment, when both are handled, then only one succeeds and one session is issued. | `@owasp A04 AC-SEC-CUS-04-05  (Two verify calls with the same code at the same moment: only one succeeds and one session)` | 1. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result (or 409 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS01-005-S04 | AC-SEC-CUS-04-06 (AC-US-CUS01-005-13): Given the customer session ends (idle, longest time, exit), when it ends, then it is revoked, removed from the list of active sessions and an audit entry is written. | `@owasp A07 AC-SEC-CUS-04-06  (An ended session (idle, longest time, exit) is revoked, removed from the active list and)` | 1. Use a value after sign-out, after the idle time and after the longest time; send two refresh calls with one value at the same moment; read the cookie flags.<br>2. Fail the sign-in step the stated number of times, then use the right value; check the lock, the answer wording and the delay.<br>3. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | sign-in and session rules hold: wrong or old values give one neutral answer, a lock shows `lockedUntil`, a used refresh value ends the session family; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS01-005-S05 | AC-SEC-CUS-04-07 (AC-US-CUS01-005-14): Given the verify response, when it is returned, then it tells browsers and proxies not to store it. | `@owasp A02 AC-SEC-CUS-04-07  (The verify response tells browsers and proxies not to store it)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value. | the plain value is found in no response, error body, log line or stored field; a masked or hashed form only; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS01-005-S06 | AC-SEC-CUS-04-08 (AC-US-CUS01-005-15): Given a code that is not six digits, when it is sent, then the server refuses it naming the field and nothing is checked. | `@owasp A03 AC-SEC-CUS-04-08  (A code that is not six digits is refused naming the field and nothing is checked)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS01-005-S07 | AC-SEC-CUS-04-09 (AC-US-CUS01-005-16): Given any sign-in success, failure or lock-out, when it happens, then an audit entry with who (masked number), what, when and result is written; repeated failures past the threshold raise an alert. | `@owasp A09 AC-SEC-CUS-04-09  (Every sign-in success, failure and lock-out is audited with the masked number)` | 1. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again.<br>2. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value.<br>3. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay).<br>4. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; the plain value is found in no response, error body, log line or stored field; a masked or hashed form only; the second call has no second effect and returns the first result (or 409 where the story says so); one audit or security-log record per event: who, what, when, tenant, reason; no secret or unmasked personal value; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: the event of the control (who, what, when, tenant). |
| TC-CUS01-005-S08 | AC-SEC-CUS-04-10 (AC-US-CUS01-005-17): Given the permission or token check fails inside the server, when a request is handled, then it is refused, never allowed. | `@owasp A04 AC-SEC-CUS-04-10  (If the permission or token check fails inside the server the request is refused, never)` | 1. Call it as hero-admin (staff token on a customer route) instead of a D6 customer in tenant Hero (own session); the same call must be refused although the screen hides the button.<br>2. Make the permission or token check fail on purpose (stub raises); the request must be refused, never allowed. | the second call has no second effect and returns the first result (or 409 where the story says so); a failing check refuses (401 or 403 or 503), it never allows; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS01-005-S09 | AC-SEC-CUS-04-11 (AC-US-CUS01-005-18): Given a staff access token, when it is sent to a customer route, then it is refused because the customer and staff tokens have different audiences. | `@owasp A01 AC-SEC-CUS-04-11  (A staff access token sent to a customer route is refused because the audiences differ)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as hero-admin (staff token on a customer route) instead of a D6 customer in tenant Hero (own session); the same call must be refused although the screen hides the button. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS01-005-S01 | pytest API | D6 Customers and progress states, D7 Limits and sign-in states | own: a D6 customer in tenant Hero (own session) | ST-CUS01-005-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS01-005-S02 | pytest API | D6 Customers and progress states | own: a D6 customer in tenant Hero (own session) | ST-CUS01-005-BE-05 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS01-005-S03 | pytest API | D6 Customers and progress states | own: a D6 customer in tenant Hero (own session) | ST-CUS01-005-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS01-005-S04 | pytest API | D6 Customers and progress states | own: a D6 customer in tenant Hero (own session) | ST-CUS01-005-BE-05 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS01-005-S05 | pytest API | D6 Customers and progress states | own: a D6 customer in tenant Hero (own session) | ST-CUS01-005-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS01-005-S06 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases | own: a D6 customer in tenant Hero (own session) | ST-CUS01-005-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS01-005-S07 | pytest API | D6 Customers and progress states, D7 Limits and sign-in states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS01-005-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS01-005-S08 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases | own: a D6 customer in tenant Hero (own session); wrong role: hero-admin (staff token on a customer route) | ST-CUS01-005-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS01-005-S09 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D3 Staff accounts | own: a D6 customer in tenant Hero (own session); wrong role: hero-admin (staff token on a customer route) | ST-CUS01-005-BE-05 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS01-005 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | A staff access token sent to a customer route is refused because the audiences differ | CustomerSessionService.start | ST-CUS01-005-BE-05 | AC-SEC-CUS-04-11 | TC-CUS01-005-S09 |
| A02 | The verify response tells browsers and proxies not to store it | SignInController.verify | ST-CUS01-005-BE-01 | AC-SEC-CUS-04-07 | TC-CUS01-005-S05 |
| A03 | A code that is not six digits is refused naming the field and nothing is checked | CodeVerifyDto.fields | ST-CUS01-005-BE-02 | AC-SEC-CUS-04-08 | TC-CUS01-005-S06 |
| A04 | Two verify calls with the same code at the same moment: only one succeeds and one session is issued | CodeVerificationService.verify | ST-CUS01-005-BE-04 | AC-SEC-CUS-04-05 | TC-CUS01-005-S03 |
| A04 | If the permission or token check fails inside the server the request is refused, never allowed | CodeVerificationService.verify | ST-CUS01-005-BE-04 | AC-SEC-CUS-04-10 | TC-CUS01-005-S08 |
| A07 | A wrong, expired, used or locked code message reveals neither the correct code nor the account state | CodeVerificationService.verify | ST-CUS01-005-BE-04 | AC-SEC-CUS-04-03 | TC-CUS01-005-S01 |
| A07 | Cookies are http-only, secure and same-site and a new session value is issued; an old one no longer works | CustomerSessionService.start | ST-CUS01-005-BE-05 | AC-SEC-CUS-04-04 | TC-CUS01-005-S02 |
| A07 | An ended session (idle, longest time, exit) is revoked, removed from the active list and audited | CustomerSessionService.end | ST-CUS01-005-BE-05 | AC-SEC-CUS-04-06 | TC-CUS01-005-S04 |
| A09 | Every sign-in success, failure and lock-out is audited with the masked number; repeated failures raise an alert | CodeVerificationService.verify | ST-CUS01-005-BE-04 | AC-SEC-CUS-04-09 | TC-CUS01-005-S07 |

### US-CUS01-007 Customer sees the welcome screen and chooses how to start

Type FE | actor Customer | routes: API-AUTH-09 GET /api/customer/v1/auth/entry, API-AUTH-10 PATCH /api/customer/v1/auth/profile/language

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS01-007-S01 | AC-SEC-CUS-01-03 (AC-US-CUS01-007-07): Given a dealer token or language value with script text, when the welcome screen shows them, then they are shown as plain text and nothing runs. | `@owasp A03 AC-SEC-CUS-01-03  (Dealer token and language shown on the welcome screen are plain text and nothing runs)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS01-007-S01 | Playwright | D6 Customers and progress states, D5 Dealers and QR codes, D2 Tenants | own: a D6 customer in tenant Hero (own session) | ST-CUS01-007-FE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS01-007 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A03 | Dealer token and language shown on the welcome screen are plain text and nothing runs | WelcomePage.render | ST-CUS01-007-FE-02 | AC-SEC-CUS-01-03 | TC-CUS01-007-S01 |

### US-CUS01-008 Customer registers with name, number and agreement

Type FE | actor Customer | routes: API-AUTH-01 POST /api/customer/v1/auth/register, API-AUTH-02 POST /api/customer/v1/auth/code/request

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS01-008-S01 | AC-SEC-CUS-02-01 (AC-US-CUS01-008-13): Given a name or number with hostile strings, when it is shown back or sent, then it is plain text and nothing runs. | `@owasp A03 AC-SEC-CUS-02-01  (Name and number shown back are plain text)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS01-008-S02 | AC-SEC-CUS-02-04 (AC-US-CUS01-008-14): Given a double tap on Send code, when the second tap comes, then no second registration or second text message is made. | `@owasp A04 AC-SEC-CUS-02-04  (A double tap on Send code makes no second registration or text message)` | 1. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result (or 409 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS01-008-S01 | Playwright | D6 Customers and progress states | own: a D6 customer in tenant Hero (own session) | ST-CUS01-008-FE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS01-008-S02 | Playwright | D6 Customers and progress states | own: a D6 customer in tenant Hero (own session) | ST-CUS01-008-FE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS01-008 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A03 | Name and number shown back are plain text | RegisterPage.render | ST-CUS01-008-FE-02 | AC-SEC-CUS-02-01 | TC-CUS01-008-S01 |
| A04 | A double tap on Send code makes no second registration or text message | RegisterPage.submit | ST-CUS01-008-FE-02 | AC-SEC-CUS-02-04 | TC-CUS01-008-S02 |

### US-CUS01-009 Customer reads what the programme keeps and chooses

Type FE | actor Customer | routes: API-AUTH-08 GET /api/customer/v1/auth/consent-notice

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS01-009-S01 | AC-SEC-CUS-03-06 (AC-US-CUS01-009-09): Given consent text that contains markup or script, when it is shown, then it is shown as plain text. | `@owasp A03 AC-SEC-CUS-03-06  (Consent text shown on the screen is plain text)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS01-009-S01 | Playwright | D6 Customers and progress states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS01-009-FE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS01-009 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A03 | Consent text shown on the screen is plain text | ConsentPage.render | ST-CUS01-009-FE-02 | AC-SEC-CUS-03-06 | TC-CUS01-009-S01 |

### US-CUS01-010 Customer enters the code and signs in

Type FE | actor Customer | routes: API-AUTH-02 POST /api/customer/v1/auth/code/request, API-AUTH-03 POST /api/customer/v1/auth/code/verify

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS01-010-S01 | AC-SEC-CUS-04-03 (AC-US-CUS01-010-10): Given a code that is wrong, expired, used or locked, when the customer is told, then the text does not reveal the correct code or the account state beyond the screen's own states. | `@owasp A07 AC-SEC-CUS-04-03  (The screen shows only the fixed text of each code state)` | 1. Call it as hero-admin (staff token on a customer route) instead of a D6 customer in tenant Hero (own session); the same call must be refused although the screen hides the button.<br>2. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again.<br>3. Use a value after sign-out, after the idle time and after the longest time; send two refresh calls with one value at the same moment; read the cookie flags. | past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; sign-in and session rules hold: wrong or old values give one neutral answer, a lock shows `lockedUntil`, a used refresh value ends the session family; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS01-010-S02 | AC-SEC-CUS-04-08 (AC-US-CUS01-010-11): Given anything but digits is typed or pasted, when the code is sent, then only six digits are sent and a server refusal names the field. | `@owasp A03 AC-SEC-CUS-04-08  (Anything but digits is dropped and only six digits are sent)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS01-010-S01 | Playwright | D6 Customers and progress states, D7 Limits and sign-in states | own: a D6 customer in tenant Hero (own session); wrong role: hero-admin (staff token on a customer route) | ST-CUS01-010-FE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS01-010-S02 | Playwright | D6 Customers and progress states, D9 Assistant questions and guardrail phrases | own: a D6 customer in tenant Hero (own session) | ST-CUS01-010-FE-08 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS01-010 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A03 | Anything but digits is dropped and only six digits are sent | CodeSchema.parse | ST-CUS01-010-FE-08 | AC-SEC-CUS-04-08 | TC-CUS01-010-S02 |
| A07 | The screen shows only the fixed text of each code state | CodePage.submit | ST-CUS01-010-FE-02 | AC-SEC-CUS-04-03 | TC-CUS01-010-S01 |

### US-CUS01-011 Text message provider delivers the one-time code

Type INT | actor Tenant administrator | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS01-011-S01 | AC-SEC-CUS-02-06 (AC-US-CUS01-011-04): Given the text message provider is called, when it is slow or fails, then the call times out, is retried within the stated limit and the failure does not expose provider details to the customer. | `@owasp A10 AC-SEC-CUS-02-06  (The provider call times out, is retried within the limit and shows no provider detail to)` | 1. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again.<br>2. Give an internal address, a link-local address and a redirecting address wherever the server would fetch a user-supplied address; stub a slow and a failing outside system. | past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; an address not on the allow-list: 422 VALIDATION_FAILED, no outgoing call; a slow outside system: timeout inside the stated time, a clear error, no hang; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS01-011-S02 | AC-SEC-CUS-01-X-01 (AC-US-CUS01-011-05): Given the connector settings and keys, when they are read, then they are held in the secret service and never appear in the repository, logs or responses. | `@owasp A05 AC-SEC-CUS-01-X-01  (Connector settings and keys are held in the secret service and never in the repository)` | 1. Read the response headers and the error body of a good call and of a forced error (a thrown error, an unknown route, a wrong method); send an origin that is not on the allow-list. | the project's header set is present, an unknown origin gets no allow header, an error body is the standard body with no stack or setting; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS01-011-S03 | AC-SEC-CUS-01-X-04 (AC-US-CUS01-011-06): Given the send job, when a step fails after the code record was written, then the writes are undone or the job is retried so that no code exists that was never sent. | `@owasp A04 AC-SEC-CUS-01-X-04  (If a step fails after the code record is written, the writes are undone or the job is)` | 1. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result (or 409 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS01-011-S01 | pytest API | D3 Staff accounts, D7 Limits and sign-in states, D2 Tenants, D1 Platform masters | own: hero-admin | ST-CUS01-011-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS01-011-S02 | pytest API | D3 Staff accounts, D7 Limits and sign-in states, D2 Tenants, D1 Platform masters | own: hero-admin | ST-CUS01-011-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS01-011-S03 | pytest API | D3 Staff accounts, D7 Limits and sign-in states, D2 Tenants, D1 Platform masters | own: hero-admin | ST-CUS01-011-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS01-011 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A04 | If a step fails after the code record is written, the writes are undone or the job is retried so that no code exists that was never sent | SmsSendJob.onDeadLetter | ST-CUS01-011-BE-01 | AC-SEC-CUS-01-X-04 | TC-CUS01-011-S03 |
| A05 | Connector settings and keys are held in the secret service and never in the repository, logs or responses | SmsSendJob.handle | ST-CUS01-011-BE-01 | AC-SEC-CUS-01-X-01 | TC-CUS01-011-S02 |
| A10 | The provider call times out, is retried within the limit and shows no provider detail to the customer | SmsSendJob.handle | ST-CUS01-011-BE-01 | AC-SEC-CUS-02-06 | TC-CUS01-011-S01 |

## 3. Controls with no case (N/A)

A control marked N/A in the baseline or in the LLD gets no case; the reason is kept so a reviewer can disagree.

| Code | Where marked | Control | Reason |
|---|---|---|---|
| A06 | LLD EPIC-CUS-01 | Libraries and their versions | no library is chosen here; the dependency gates of LLD-EPIC-PLT-01 (PipelineGates, RegistryPolicy) apply to every epic |
| A08 | LLD EPIC-CUS-01 | Integrity of files, updates and data in transit between parts | no file upload, no signed document and no inbound call; the signed dealer token is checked as a control under A01 |
| A07 | Baseline SC-A07-05 | Given a valid single sign-on identity with no application account (or the identity service down), when sign-in is tried, | no single sign-on in the design: customers use mobile number and code, staff use user name and password (HQ-05; revisit if Hero asks) |

OWASP codes claimed with a case: A01, A02, A03, A04, A05, A07, A09, A10. Codes marked N/A: A06, A07, A08.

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
| API-AUTH-01 | POST /api/customer/v1/auth/register | yes | an extra segment | a made-up parameter | name, mobile, dealerToken, language, consent | Idempotency-Key | H1 to H6 in each place |
| API-AUTH-02 | POST /api/customer/v1/auth/code/request | yes | an extra segment | a made-up parameter | registrationId | Idempotency-Key | H1 to H6 in each place |
| API-AUTH-03 | POST /api/customer/v1/auth/code/verify | yes | an extra segment | a made-up parameter | registrationId, code | Idempotency-Key | H1 to H6 in each place |
| API-AUTH-07 | POST /api/customer/v1/auth/consent/withdraw | no | an extra segment | a made-up parameter | messages, improveLessons | Idempotency-Key | H1 to H6 in each place |
| API-AUTH-08 | GET /api/customer/v1/auth/consent-notice | yes | an extra segment | language | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| API-AUTH-09 | GET /api/customer/v1/auth/entry | yes | an extra segment | dealerToken | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| API-AUTH-10 | PATCH /api/customer/v1/auth/profile/language | no | an extra segment | a made-up parameter | language | Idempotency-Key | H1 to H6 in each place |

Company and tenant scope manifest: every route with an identifier in the path, the scope rule, and the case that proves the limit.

| Route | Identifier in the path | Scope rule | Proving case or reason |
|---|---|---|---|
| (none) | - | no route of the epic has an identifier in the path | - |

## 5. Authentication status matrix

Customer registration, one-time code and consent paths. User states from the stories of EPIC-CUS-01 and data set D6 / D7. A customer signs in with a mobile number and a one-time code; there is no password.

Rule: one case for each user state of each path. Each cell below is one run of the parametrised test that is carried by the case named in the last column (no id is added to the trace).

| Path | S1 Not registered | S2 Registered, code not yet verified | S3 Active customer | S4 Optional consent withdrawn | S5 Number locked (5 wrong codes) | S6 Customer of another tenant | S7 Dealer of the QR deactivated | Carried by case |
|---|---|---|---|---|---|---|---|---|
| API-AUTH-09 GET entry (public) | 200 look and dealer name | 200 look and dealer name | 200 look and dealer name | 200 look and dealer name | 200 look and dealer name; nothing about the number | 200 for the tenant of the token only | 200 state DEALER_INACTIVE, no registration can start | TC-CUS01-001-S01, TC-CUS01-001-S02, TC-CUS01-001-S03 |
| API-AUTH-08 GET consent notice (public) | 200 plain text | 200 plain text | 200 plain text | 200 plain text | 200 plain text | 200 notice of the token's tenant only | 200 plain text (suggested) | TC-CUS01-002-S01, TC-CUS01-002-S02, TC-CUS01-002-S03 |
| API-AUTH-01 POST register (public) | 201 alreadyRegistered false, nothing is a customer until the code is checked | 201 same registrationId, no second record | 201 alreadyRegistered true, neutral and limited | 201 alreadyRegistered true; choices unchanged (suggested) | 201 alreadyRegistered true (suggested) | treated as a new number for the tenant of the token (decision D-3) (suggested) | 403 FORBIDDEN, security-log entry | TC-CUS01-003-S01, TC-CUS01-003-S02, TC-CUS01-003-S03 |
| API-AUTH-02 POST code request (public) | same neutral answer as a registered number; no number-existence statement (suggested) | 200 code sent; repeat inside 30 seconds refused with the wait left | 200 code sent, same answer as a new number | 200 code sent (suggested) | 429 CODE_RATE_LIMITED or 423 with the wait left (suggested) | tenant of the token only; no code for the other tenant (suggested) | 403 FORBIDDEN, security-log entry (suggested) | TC-CUS01-004-S01, TC-CUS01-004-S03 |
| API-AUTH-03 POST code verify (public) | 401 CODE_WRONG, same as a wrong code, no account statement | 200 customer created on the first good code, session started | 200 same Customer ID and progress, a new session value; the old one stops working | 200 session started | 423 CODE_LOCKED with lockedUntil, even for the right code | 401 CODE_WRONG for a code of the other tenant (suggested) | 403 FORBIDDEN (suggested) | TC-CUS01-005-S01, TC-CUS01-005-S02, TC-CUS01-005-S04 |
| API-AUTH-07 POST consent withdraw (signed in) | 401 UNAUTHORIZED (no session) | 401 UNAUTHORIZED (no session) | 200 optional choice withdrawn; the learning record cannot be withdrawn (422) | 200 no second effect on a repeat | 401 UNAUTHORIZED unless a session exists; existing session works (decision D-4) (suggested) | 403 FORBIDDEN for a record of another customer, nothing changes, security-log entry | 403 FORBIDDEN (suggested) | TC-CUS01-002-S01, TC-CUS01-002-S02, TC-CUS01-002-S03 |
| API-AUTH-10 PATCH language (signed in) | 401 UNAUTHORIZED | 401 UNAUTHORIZED | 200 en or hi saved; a repeat has no second effect | 200 saved | 401 UNAUTHORIZED unless a session exists (decision D-4) (suggested) | 200 on the customer's own profile only; the id is never taken from the request | 200 on an existing session (suggested) | (no S case on the owner story: decision for the team) |

Test accounts by state: S1 a number outside D6; S2 a number registered in the test; S3 a D6 customer (active); S4 the D6 customer with consent withdrawn; S5 the D7 number with five wrong codes; S6 the D6 customer of another tenant; S7 a D6 customer behind the inactive dealer of D5.

Cells marked (suggested) are not stated in a story; the decisions D-1 to D-4 are listed in the project coverage page.

## 6. Real-environment skips

A control that needs the real environment (headers behind the load balancer, certificates, container user, alarms, stored-data settings) runs there; outside it the test is skipped by name and the owner answers for it. Controls proved only by a build step run in the pipeline and are skipped by name outside it.

None: every case of the epic runs in the unit or integration run.

## 7. Sources and checks

Sources: the stories file of the epic (criteria, OWASP map, contracts), the trace file, the OWASP control table of the LLD, the secure-coding baseline, the test-data index, the contract files, the SUBTASKS documents. The functional document and the trace are not changed.

Checks run by the build: every S id of the trace appears once and no other id appears; every control row of the LLD for a story with a case is carried by a case; every OWASP code the LLD claims has a case or an N/A reason. Cases whose LLD row was matched by criterion only (not by story): 0; cases with no card in the LLD: 0.
