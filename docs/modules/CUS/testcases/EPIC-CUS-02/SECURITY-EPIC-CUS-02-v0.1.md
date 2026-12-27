# Security test cases - EPIC-CUS-02 Session, idle logout, menu and system states (v0.1)

Colours: black text is stated; text marked (suggested) is a project suggestion for the team to confirm.

[TOC]

## 1. Purpose and how to read

This document gives, for every security case (letter S) of the epic, the criterion `AC-SEC`, the control the low-level design names, the internal OWASP tag, the abuse steps, the expected answer, the test layer, the data set and account, the sub-task card and where the case must run. The case ids are exactly the ids of the trace file of the epic; no id is added. It is generated from the stories file, the trace, the LLD control table, the test-data index, the baseline and the contracts; do not edit it by hand.

The OWASP codes (A01 to A10, 2021 list) are internal tags that trace each control to its test. This document is not an OWASP compliance claim, a certification or a penetration test (VAPT).

| Item | Value |
|---|---|
| Epic | EPIC-CUS-02 Session, idle logout, menu and system states |
| Security cases (S) | 29 in 11 stories |
| Cases by OWASP tag | A01 6, A02 6, A03 1, A04 4, A05 2, A07 7, A09 3 |
| Cases by layer | Jest unit 2, Playwright 9, pytest API 18 |
| Cases that need the real environment or the pipeline | 1 (named skips with owners in section 6) |
| Controls with no case (N/A in the LLD or the baseline) | 4 (reasons in section 3) |
| Routes in the sweep | 5 |
| Authentication status matrix | yes (section 5) |

Layers. pytest API: a call to the route of the test application. Jest unit: a unit test of a back-end class (hash, mask, signature, allow-list). Playwright and Vitest component: a screen test in a real browser, or a component test, for a front-end story. Pipeline scan, Configuration check and Review record: controls of the baseline that are proved by a build step, a setting or a written record.

Tag. Every automated test carries `// @owasp <A-code> <AC-SEC id>  (<control>)` so the OWASP check can trace it; the tag is shown in the third column.

## 2. Security cases by story

### US-CUS02-001 Platform tells the screen who is signed in and the idle times

Type BE | actor Customer | routes: API-AUTH-06 GET /api/customer/v1/auth/session

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS02-001-S01 | AC-SEC-CUS-21-03 (AC-US-CUS02-001-04): Given the idle time and notice time, when code needs them, then they are read from typed central configuration per tenant and not from a number written in the code or sent by the browser. | `@owasp A05 AC-SEC-CUS-21-03  (Idle and notice times come from typed central configuration per tenant, not a number in)` | 1. Read the response headers and the error body of a good call and of a forced error (a thrown error, an unknown route, a wrong method); send an origin that is not on the allow-list. | the project's header set is present, an unknown origin gets no allow header, an error body is the standard body with no stack or setting; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS02-001-S02 | AC-SEC-CUS-02-X-01 (AC-US-CUS02-001-05): Given the session is read without a valid session, when the request is made, then it is refused with the standard error and a security-log entry is written. | `@owasp A01 AC-SEC-CUS-02-X-01  (A session read without a valid session is refused with the standard error and a)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS02-001-S03 | AC-SEC-CUS-20-04 (AC-US-CUS02-001-06): Given the session answer, when it is returned, then it carries the name but no mobile number, and it is marked as not to be stored by browsers or proxies. | `@owasp A02 AC-SEC-CUS-20-04  (The session answer carries the name but no mobile number and is not to be stored by)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value. | the plain value is found in no response, error body, log line or stored field; a masked or hashed form only; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS02-001-S01 | pytest API | D6 Customers and progress states, D2 Tenants, D5 Dealers and QR codes | own: a D6 customer in tenant Hero (own session) | ST-CUS02-001-BE-05 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS02-001-S02 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D5 Dealers and QR codes | own: a D6 customer in tenant Hero (own session) | ST-CUS02-001-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS02-001-S03 | pytest API | D6 Customers and progress states, D4 Programme content, D5 Dealers and QR codes | own: a D6 customer in tenant Hero (own session) | ST-CUS02-001-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS02-001 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | A session read without a valid session is refused with the standard error and a security-log entry | SessionController.read | ST-CUS02-001-BE-01 | AC-SEC-CUS-02-X-01 | TC-CUS02-001-S02 |
| A02 | The session answer carries the name but no mobile number and is not to be stored by browsers or proxies | SessionReadTransformer.toResponse | ST-CUS02-001-BE-02 | AC-SEC-CUS-20-04 | TC-CUS02-001-S03 |
| A05 | Idle and notice times come from typed central configuration per tenant, not a number in the code or a value sent by the browser | CustomerSessionConfig.values | ST-CUS02-001-BE-05 | AC-SEC-CUS-21-03 | TC-CUS02-001-S01 |

### US-CUS02-002 Platform ends the session and saves progress first

Type BE | actor Customer | routes: API-AUTH-05 POST /api/customer/v1/auth/session/end

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS02-002-S01 | AC-SEC-CUS-20-01 (AC-US-CUS02-002-06): Given a customer who ends the session from the menu, when the same access token or refresh value is used afterwards, then the server refuses it with the standard error and an audit entry for the session end exists. | `@owasp A07 AC-SEC-CUS-20-01  (After exit the same access or refresh value is refused and an audit entry for the end)` | 1. Use a value after sign-out, after the idle time and after the longest time; send two refresh calls with one value at the same moment; read the cookie flags.<br>2. Fail the sign-in step the stated number of times, then use the right value; check the lock, the answer wording and the delay.<br>3. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | sign-in and session rules hold: wrong or old values give one neutral answer, a lock shows `lockedUntil`, a used refresh value ends the session family; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS02-002-S02 | AC-SEC-CUS-20-03 (AC-US-CUS02-002-07): Given Exit session is sent twice (double tap or retry with the same idempotency key), when the second request arrives, then it has no second effect and the customer still sees the session-ended result. | `@owasp A04 AC-SEC-CUS-20-03  (Exit sent twice has no second effect and the customer still sees the ended result)` | 1. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result (or 409 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS02-002-S03 | AC-SEC-CUS-22-02 (AC-US-CUS02-002-08): Given a session that has ended on one device, when the revoked token is used from another device, then it is refused; signing in again issues a new session value. | `@owasp A07 AC-SEC-CUS-22-02  (A revoked token used from another device is refused)` | 1. Use a value after sign-out, after the idle time and after the longest time; send two refresh calls with one value at the same moment; read the cookie flags.<br>2. Fail the sign-in step the stated number of times, then use the right value; check the lock, the answer wording and the delay. | sign-in and session rules hold: wrong or old values give one neutral answer, a lock shows `lockedUntil`, a used refresh value ends the session family; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS02-002-S04 | AC-SEC-CUS-22-03 (AC-US-CUS02-002-09): Given the end of a session is logged, when the log of the test run is scanned, then no mobile number or name appears in clear text. | `@owasp A09 AC-SEC-CUS-22-03  (The log of the end-of-session test run has no mobile number or name in the clear)` | 1. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | one audit or security-log record per event: who, what, when, tenant, reason; no secret or unmasked personal value; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: the event of the control (who, what, when, tenant). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS02-002-S01 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases | own: a D6 customer in tenant Hero (own session) | ST-CUS02-002-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS02-002-S02 | pytest API | D6 Customers and progress states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS02-002-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS02-002-S03 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases | own: a D6 customer in tenant Hero (own session) | ST-CUS02-002-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS02-002-S04 | pytest API | D6 Customers and progress states | own: a D6 customer in tenant Hero (own session) | ST-CUS02-002-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS02-002 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A04 | Exit sent twice has no second effect and the customer still sees the ended result | SessionEndController.end | ST-CUS02-002-BE-01 | AC-SEC-CUS-20-03 | TC-CUS02-002-S02 |
| A07 | After exit the same access or refresh value is refused and an audit entry for the end exists | SessionEndController.end | ST-CUS02-002-BE-01 | AC-SEC-CUS-20-01 | TC-CUS02-002-S01 |
| A07 | A revoked token used from another device is refused; signing in again issues a new session value | SessionEndController.end | ST-CUS02-002-BE-01 | AC-SEC-CUS-22-02 | TC-CUS02-002-S03 |
| A09 | The log of the end-of-session test run has no mobile number or name in the clear | SessionEndJourney.scanLogs | ST-CUS02-002-BE-02 | AC-SEC-CUS-22-03 | TC-CUS02-002-S04 |

### US-CUS02-003 Platform ends a quiet session on its own and renews the token

Type BE | actor Customer | routes: API-AUTH-04 POST /api/customer/v1/auth/token/refresh

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS02-003-S01 | AC-SEC-CUS-21-01 (AC-US-CUS02-003-02): Given a session that has been idle longer than the limit, when any request arrives with its token (even if the kiosk timer did not run), then the server refuses it with the standard error; the limit does not depend on the browser timer. | `@owasp A07 AC-SEC-CUS-21-01  (A session idle past the limit is refused on any request even if the kiosk timer did not)` | 1. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again.<br>2. Use a value after sign-out, after the idle time and after the longest time; send two refresh calls with one value at the same moment; read the cookie flags. | past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; sign-in and session rules hold: wrong or old values give one neutral answer, a lock shows `lockedUntil`, a used refresh value ends the session family; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS02-003-S02 | AC-SEC-CUS-21-02 (AC-US-CUS02-003-03): Given a session that ends by idle time-out, when it ends, then it is revoked, removed from the customer's active sessions and an audit entry with who, what, when and result is written. | `@owasp A07 AC-SEC-CUS-21-02  (An idle time-out revokes the session, removes it from the active list and writes an audit)` | 1. Use a value after sign-out, after the idle time and after the longest time; send two refresh calls with one value at the same moment; read the cookie flags.<br>2. Fail the sign-in step the stated number of times, then use the right value; check the lock, the answer wording and the delay.<br>3. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | sign-in and session rules hold: wrong or old values give one neutral answer, a lock shows `lockedUntil`, a used refresh value ends the session family; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS02-003-S03 | AC-SEC-CUS-21-04 (AC-US-CUS02-003-04): Given the session service fails when the idle check is made, when the request is handled, then it is refused with the standard error and never allowed. | `@owasp A04 AC-SEC-CUS-21-04  (If the session service fails during the idle check the request is refused, never allowed)` | 1. Make the permission or token check fail on purpose (stub raises); the request must be refused, never allowed. | the second call has no second effect and returns the first result (or 409 where the story says so); a failing check refuses (401 or 403 or 503), it never allows; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS02-003-S01 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D5 Dealers and QR codes | own: a D6 customer in tenant Hero (own session) | ST-CUS02-003-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS02-003-S02 | pytest API | D6 Customers and progress states, D4 Programme content, D5 Dealers and QR codes | own: a D6 customer in tenant Hero (own session) | ST-CUS02-003-BE-06 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS02-003-S03 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D5 Dealers and QR codes | own: a D6 customer in tenant Hero (own session) | ST-CUS02-003-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS02-003 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A04 | If the session service fails during the idle check the request is refused, never allowed | CustomerIdleGuard.canActivate | ST-CUS02-003-BE-02 | AC-SEC-CUS-21-04 | TC-CUS02-003-S03 |
| A07 | A session idle past the limit is refused on any request even if the kiosk timer did not run | CustomerIdleGuard.canActivate | ST-CUS02-003-BE-02 | AC-SEC-CUS-21-01 | TC-CUS02-003-S01 |
| A07 | An idle time-out revokes the session, removes it from the active list and writes an audit entry | CustomerIdleSweep.run | ST-CUS02-003-BE-06 | AC-SEC-CUS-21-02 | TC-CUS02-003-S02 |

### US-CUS02-004 Platform returns my progress, scores and rewards on any device

Type BE | actor Customer | routes: API-PRG-02 GET /api/customer/v1/programme/progress

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS02-004-S01 | AC-SEC-CUS-02-X-01 (AC-US-CUS02-004-04): Given a request to read or save progress without a valid session, when it is made, then it is refused with the standard error and a security-log entry is written. | `@owasp A01 AC-SEC-CUS-02-X-01  (Progress read without a valid session is refused and logged)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS02-004-S02 | AC-SEC-CUS-02-X-02 (AC-US-CUS02-004-05): Given a progress request with a customer identifier of another customer, when it is sent, then the other customer's record is neither returned nor changed. | `@owasp A01 AC-SEC-CUS-02-X-02  (A progress read with another customer's identifier returns nothing of that customer (held)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as the D6 customer of another tenant, then as a D6 customer in tenant Hero (own session) with a body or query field naming another tenant or dealer: the field must be ignored. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS02-004-S03 | AC-SEC-CUS-20-02 (AC-US-CUS02-004-06): Given a customer who changes the customer or tenant identifier in a progress or session request, when the request is sent, then only the signed-in customer's own record is returned or changed. | `@owasp A01 AC-SEC-CUS-20-02  (Changing the customer or tenant identifier in a request returns only the signed-in)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as hero-admin (staff token on a customer route) instead of a D6 customer in tenant Hero (own session); the same call must be refused although the screen hides the button.<br>3. Call it as the D6 customer of another tenant, then as a D6 customer in tenant Hero (own session) with a body or query field naming another tenant or dealer: the field must be ignored.<br>4. Change one character of the signed value or payload; replay a valid one a second time. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); a changed or replayed value fails the signature check: 401 or 403 with the standard error; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS02-004-S04 | AC-SEC-CUS-02-X-05 (AC-US-CUS02-004-07): Given progress is read, when the data is stored and returned, then it is encrypted at rest and the read response marks it as not to be stored by browsers. | `@owasp A02 AC-SEC-CUS-02-X-05  (A progress read response is marked not to be stored by browsers)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value. | the plain value is found in no response, error body, log line or stored field; a masked or hashed form only; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS02-004-S01 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D4 Programme content, D5 Dealers and QR codes | own: a D6 customer in tenant Hero (own session) | ST-CUS02-004-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS02-004-S02 | pytest API | D6 Customers and progress states, D4 Programme content, D5 Dealers and QR codes, D2 Tenants | own: a D6 customer in tenant Hero (own session); other tenant: the D6 customer of another tenant | ST-CUS02-004-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS02-004-S03 | pytest API | D6 Customers and progress states, D2 Tenants, D4 Programme content, D5 Dealers and QR codes | own: a D6 customer in tenant Hero (own session); wrong role: hero-admin (staff token on a customer route); other tenant: the D6 customer of another tenant | ST-CUS02-004-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS02-004-S04 | Jest unit | D6 Customers and progress states, D4 Programme content, D5 Dealers and QR codes | own: a D6 customer in tenant Hero (own session) | ST-CUS02-004-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS02-004 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | Progress read without a valid session is refused and logged | ProgressController.read | ST-CUS02-004-BE-01 | AC-SEC-CUS-02-X-01 | TC-CUS02-004-S01 |
| A01 | A progress read with another customer's identifier returns nothing of that customer (held against the Customer ID inside the tenant) | ProgressService.read | ST-CUS02-004-BE-03 | AC-SEC-CUS-02-X-02 | TC-CUS02-004-S02 |
| A01 | Changing the customer or tenant identifier in a request returns only the signed-in customer's own record | ProgressService.read | ST-CUS02-004-BE-03 | AC-SEC-CUS-20-02 | TC-CUS02-004-S03 |
| A02 | A progress read response is marked not to be stored by browsers | ProgressTransformer.toResponse | ST-CUS02-004-BE-02 | AC-SEC-CUS-02-X-05 | TC-CUS02-004-S04 |

### US-CUS02-005 Platform saves progress after every step

Type BE | actor Customer | routes: API-PRG-04 PUT /api/customer/v1/programme/lessons/{lessonId}/progress

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS02-005-S01 | AC-SEC-CUS-02-X-01 (AC-US-CUS02-005-05): Given a request to read or save progress without a valid session, when it is made, then it is refused with the standard error and a security-log entry is written. | `@owasp A01 AC-SEC-CUS-02-X-01  (Progress save without a valid session is refused and logged)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as the D6 customer of another tenant, then as a D6 customer in tenant Hero (own session) with a body or query field naming another tenant or dealer: the field must be ignored.<br>3. Replace `{lessonId}` in the path with an id of another tenant (D2 or D5) and with a made-up id.<br>4. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS02-005-S02 | AC-SEC-CUS-02-X-02 (AC-US-CUS02-005-06): Given a progress request with a customer identifier of another customer, when it is sent, then the other customer's record is neither returned nor changed. | `@owasp A01 AC-SEC-CUS-02-X-02  (A progress save with another customer's identifier changes nothing of that customer)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as the D6 customer of another tenant, then as a D6 customer in tenant Hero (own session) with a body or query field naming another tenant or dealer: the field must be ignored.<br>3. Replace `{lessonId}` in the path with an id of another tenant (D2 or D5) and with a made-up id. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS02-005-S03 | AC-SEC-CUS-02-X-03 (AC-US-CUS02-005-07): Given a progress save with a wrong type, length or value (for example a state other than seen, skipped or done), when it is sent, then it is refused naming the field and nothing is saved. | `@owasp A03 AC-SEC-CUS-02-X-03  (A save with a wrong type, length or value is refused naming the field and nothing is saved)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS02-005-S04 | AC-SEC-CUS-02-X-04 (AC-US-CUS02-005-08): Given a progress save sent twice, when the second arrives with the same idempotency key, then it has no second effect. | `@owasp A04 AC-SEC-CUS-02-X-04  (A progress save sent twice with the same key has no second effect)` | 1. Call it as the D6 customer of another tenant, then as a D6 customer in tenant Hero (own session) with a body or query field naming another tenant or dealer: the field must be ignored.<br>2. Replace `{lessonId}` in the path with an id of another tenant (D2 or D5) and with a made-up id.<br>3. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result (or 409 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS02-005-S05 | AC-SEC-CUS-02-X-05 (AC-US-CUS02-005-09): Given progress is saved by the customer, when the data is stored, then it is encrypted at rest and a read response marks it as not to be stored by browsers. | `@owasp A02 AC-SEC-CUS-02-X-05  (Progress is encrypted at rest when saved)` | 1. Call it as the D6 customer of another tenant, then as a D6 customer in tenant Hero (own session) with a body or query field naming another tenant or dealer: the field must be ignored.<br>2. Replace `{lessonId}` in the path with an id of another tenant (D2 or D5) and with a made-up id.<br>3. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value. | the plain value is found in no response, error body, log line or stored field; a masked or hashed form only; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS02-005-S01 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D4 Programme content, D2 Tenants | own: a D6 customer in tenant Hero (own session); other tenant: the D6 customer of another tenant | ST-CUS02-005-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS02-005-S02 | pytest API | D6 Customers and progress states, D4 Programme content, D2 Tenants | own: a D6 customer in tenant Hero (own session); other tenant: the D6 customer of another tenant | ST-CUS02-005-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS02-005-S03 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D4 Programme content, D2 Tenants | own: a D6 customer in tenant Hero (own session) | ST-CUS02-005-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS02-005-S04 | pytest API | D6 Customers and progress states, D4 Programme content, D2 Tenants | own: a D6 customer in tenant Hero (own session); other tenant: the D6 customer of another tenant | ST-CUS02-005-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS02-005-S05 | Jest unit | D6 Customers and progress states, D4 Programme content, D2 Tenants | own: a D6 customer in tenant Hero (own session); other tenant: the D6 customer of another tenant | ST-CUS02-005-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS02-005 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | Progress save without a valid session is refused and logged | ProgressSaveController.save | ST-CUS02-005-BE-01 | AC-SEC-CUS-02-X-01 | TC-CUS02-005-S01 |
| A01 | A progress save with another customer's identifier changes nothing of that customer | ProgressSaveService.save | ST-CUS02-005-BE-04 | AC-SEC-CUS-02-X-02 | TC-CUS02-005-S02 |
| A02 | Progress is encrypted at rest when saved | ProgressSaveService.save | ST-CUS02-005-BE-04 | AC-SEC-CUS-02-X-05 | TC-CUS02-005-S05 |
| A03 | A save with a wrong type, length or value is refused naming the field and nothing is saved | ProgressSaveDto.fields | ST-CUS02-005-BE-02 | AC-SEC-CUS-02-X-03 | TC-CUS02-005-S03 |
| A04 | A progress save sent twice with the same key has no second effect | ProgressSaveController.save | ST-CUS02-005-BE-01 | AC-SEC-CUS-02-X-04 | TC-CUS02-005-S04 |

### US-CUS02-006 Platform removes progress after the tenant's retention period

Type BE | actor Tenant administrator | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS02-006-S01 | AC-SEC-CUS-02-X-06 (AC-US-CUS02-006-03): Given retention removal of progress, when it runs, then an audit entry with what, when and result is written. | `@owasp A09 AC-SEC-CUS-02-X-06  (Retention removal writes an audit entry with what, when and result)` | 1. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | one audit or security-log record per event: who, what, when, tenant, reason; no secret or unmasked personal value; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: the event of the control (who, what, when, tenant). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS02-006-S01 | pytest API | D3 Staff accounts, D2 Tenants, D4 Programme content, D6 Customers and progress states | own: hero-admin | ST-CUS02-006-BE-01 | Real environment (test or staging) only. Outside it: named skip `needs-alarms-log-store-and-retention`, owner Delivery lead |

Controls the LLD lists for US-CUS02-006 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A09 | Retention removal writes an audit entry with what, when and result | ProgressRetentionJob.run | ST-CUS02-006-BE-01 | AC-SEC-CUS-02-X-06 | TC-CUS02-006-S01 |

### US-CUS02-007 Customer opens the menu and chooses language, progress, certificate or exit

Type FE | actor Customer | routes: API-AUTH-05 POST /api/customer/v1/auth/session/end, API-PRG-02 GET /api/customer/v1/programme/progress

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS02-007-S01 | AC-SEC-CUS-20-01 (AC-US-CUS02-007-10): Given the customer ended the session from the menu, when the browser Back button or a stale screen asks for data, then the server's refusal is handled by showing the session-ended screen and no earlier detail. | `@owasp A07 AC-SEC-CUS-20-01  (A stale screen or the Back button after exit shows Session ended and no earlier detail)` | 1. Use a value after sign-out, after the idle time and after the longest time; send two refresh calls with one value at the same moment; read the cookie flags.<br>2. Fail the sign-in step the stated number of times, then use the right value; check the lock, the answer wording and the delay. | sign-in and session rules hold: wrong or old values give one neutral answer, a lock shows `lockedUntil`, a used refresh value ends the session family; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS02-007-S02 | AC-SEC-CUS-20-03 (AC-US-CUS02-007-11): Given the customer double taps Exit session, when the second tap arrives, then only one end call is sent and the customer sees the session-ended result. | `@owasp A04 AC-SEC-CUS-20-03  (A double tap on Exit session sends one end call)` | 1. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result (or 409 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS02-007-S03 | AC-SEC-CUS-20-04 (AC-US-CUS02-007-12): Given the menu shows the customer's name, when it is displayed, then the mobile number is not shown at all and the name is shown as text. | `@owasp A02 AC-SEC-CUS-20-04  (The menu shows the name as text and never the mobile number)` | 1. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>2. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value. | the plain value is found in no response, error body, log line or stored field; a masked or hashed form only; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS02-007-S01 | Playwright | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS02-007-FE-07 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS02-007-S02 | Playwright | D6 Customers and progress states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS02-007-FE-05 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS02-007-S03 | Playwright | D6 Customers and progress states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS02-007-FE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS02-007 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A02 | The menu shows the name as text and never the mobile number | MenuPage.render | ST-CUS02-007-FE-02 | AC-SEC-CUS-20-04 | TC-CUS02-007-S03 |
| A04 | A double tap on Exit session sends one end call | useExitSession.exit | ST-CUS02-007-FE-05 | AC-SEC-CUS-20-03 | TC-CUS02-007-S02 |
| A07 | A stale screen or the Back button after exit shows Session ended and no earlier detail | SessionExpiredHandler.handle | ST-CUS02-007-FE-07 | AC-SEC-CUS-20-01 | TC-CUS02-007-S01 |

### US-CUS02-008 Customer is asked "Are you still there?" before the session ends

Type FE | actor Customer | routes: API-AUTH-06 GET /api/customer/v1/auth/session, API-AUTH-05 POST /api/customer/v1/auth/session/end

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS02-008-S01 | AC-SEC-CUS-21-01 (AC-US-CUS02-008-12): Given the server has ended the session although the timer did not run, when the kiosk's next call is refused, then the screen shows no personal details and opens Session ended. | `@owasp A07 AC-SEC-CUS-21-01  (When the server ended the session the screen shows no personal details and opens Session)` | 1. Use a value after sign-out, after the idle time and after the longest time; send two refresh calls with one value at the same moment; read the cookie flags.<br>2. Fail the sign-in step the stated number of times, then use the right value; check the lock, the answer wording and the delay. | sign-in and session rules hold: wrong or old values give one neutral answer, a lock shows `lockedUntil`, a used refresh value ends the session family; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS02-008-S01 | Playwright | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D5 Dealers and QR codes | own: a D6 customer in tenant Hero (own session) | ST-CUS02-008-FE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS02-008 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A07 | When the server ended the session the screen shows no personal details and opens Session ended | useIdleTimer.onServerEnd | ST-CUS02-008-FE-03 | AC-SEC-CUS-21-01 | TC-CUS02-008-S01 |

### US-CUS02-009 Customer sees that the session has ended and nothing is left on the screen

Type FE | actor Customer | routes: API-AUTH-05 POST /api/customer/v1/auth/session/end

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS02-009-S01 | AC-SEC-CUS-22-01 (AC-US-CUS02-009-07): Given a session that has ended, when the screen is shown, then personal details (name, mobile number, scores) are removed from the screen, from browser storage and from the cache, and the page is marked as not to be stored. | `@owasp A02 AC-SEC-CUS-22-01  (After a session end name, number and scores are removed from the screen, browser storage)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value.<br>2. Read the response headers and the error body of a good call and of a forced error (a thrown error, an unknown route, a wrong method); send an origin that is not on the allow-list. | the plain value is found in no response, error body, log line or stored field; a masked or hashed form only; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS02-009-S02 | AC-SEC-CUS-22-03 (AC-US-CUS02-009-08): Given the Session ended screen, when the log of the test run is scanned, then no mobile number or name appears in clear text. | `@owasp A09 AC-SEC-CUS-22-03  (The log of the session-ended screen test has no mobile number or name in the clear)` | 1. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | one audit or security-log record per event: who, what, when, tenant, reason; no secret or unmasked personal value; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: the event of the control (who, what, when, tenant). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS02-009-S01 | Playwright | D6 Customers and progress states, D5 Dealers and QR codes | own: a D6 customer in tenant Hero (own session) | ST-CUS02-009-FE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS02-009-S02 | Playwright | D6 Customers and progress states, D5 Dealers and QR codes | own: a D6 customer in tenant Hero (own session) | ST-CUS02-009-FE-05 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS02-009 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A02 | After a session end name, number and scores are removed from the screen, browser storage and cache and the page is not stored | DeviceDataCleaner.clear | ST-CUS02-009-FE-03 | AC-SEC-CUS-22-01 | TC-CUS02-009-S01 |
| A09 | The log of the session-ended screen test has no mobile number or name in the clear | SessionEndedUxCheck.scanLogs | ST-CUS02-009-FE-05 | AC-SEC-CUS-22-03 | TC-CUS02-009-S02 |

### US-CUS02-010 Customer sees a clear message for every error, offline, empty and slow situation

Type FE | actor Customer | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS02-010-S01 | AC-SEC-CUS-23-01 (AC-US-CUS02-010-09): Given any failure answered by the server, when the card shows, then the message contains no stack, query, path or library name, and the server body is the standard failure body. | `@owasp A05 AC-SEC-CUS-23-01  (A failure card holds no stack, query, path or library name)` | 1. Read the response headers and the error body of a good call and of a forced error (a thrown error, an unknown route, a wrong method); send an origin that is not on the allow-list. | the project's header set is present, an unknown origin gets no allow header, an error body is the standard body with no stack or setting; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-CUS02-010-S02 | AC-SEC-CUS-23-02 (AC-US-CUS02-010-10): Given the code could not be sent, when the card shows, then the wording is the same whether or not the number is registered and does not say if an account exists. | `@owasp A07 AC-SEC-CUS-23-02  (The wording for a text message that could not be sent is the same for a registered and an)` | 1. Fail the sign-in step the stated number of times, then use the right value; check the lock, the answer wording and the delay. | sign-in and session rules hold: wrong or old values give one neutral answer, a lock shows `lockedUntil`, a used refresh value ends the session family; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS02-010-S01 | Playwright | D6 Customers and progress states, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-CUS02-010-FE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-CUS02-010-S02 | Playwright | D6 Customers and progress states | own: a D6 customer in tenant Hero (own session) | ST-CUS02-010-FE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS02-010 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A05 | A failure card holds no stack, query, path or library name; the server body is the standard failure body | ErrorText.forResponse | ST-CUS02-010-FE-03 | AC-SEC-CUS-23-01 | TC-CUS02-010-S01 |
| A07 | The wording for a text message that could not be sent is the same for a registered and an unregistered number | ErrorText.forCodeFailure | ST-CUS02-010-FE-03 | AC-SEC-CUS-23-02 | TC-CUS02-010-S02 |

### US-CUS02-011 Customer's answers are kept when offline and sent when the connection returns

Type FE | actor Customer | routes: API-PRG-04 PUT /api/customer/v1/programme/lessons/{lessonId}/progress

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-CUS02-011-S01 | AC-SEC-CUS-23-03 (AC-US-CUS02-011-04): Given answers are kept while offline, when the session ends, then no personal detail stays in the device store after sign-out other than what the exit rule in open point P-8 allows. | `@owasp A02 AC-SEC-CUS-23-03  (After sign-out no personal detail stays in the device store other than what the exit rule)` | 1. Call it as the D6 customer of another tenant, then as a D6 customer in tenant Hero (own session) with a body or query field naming another tenant or dealer: the field must be ignored.<br>2. Replace `{lessonId}` in the path with an id of another tenant (D2 or D5) and with a made-up id.<br>3. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value. | the plain value is found in no response, error body, log line or stored field; a masked or hashed form only; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-CUS02-011-S01 | Playwright | D6 Customers and progress states, D4 Programme content, D2 Tenants | own: a D6 customer in tenant Hero (own session); other tenant: the D6 customer of another tenant | ST-CUS02-011-FE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-CUS02-011 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A02 | After sign-out no personal detail stays in the device store other than what the exit rule allows | OfflineAnswerQueue.clearOnExit | ST-CUS02-011-FE-01 | AC-SEC-CUS-23-03 | TC-CUS02-011-S01 |

## 3. Controls with no case (N/A)

A control marked N/A in the baseline or in the LLD gets no case; the reason is kept so a reviewer can disagree.

| Code | Where marked | Control | Reason |
|---|---|---|---|
| A06 | LLD EPIC-CUS-02 | Libraries and their versions | no library is chosen here; the dependency gates of LLD-EPIC-PLT-01 apply to every epic |
| A08 | LLD EPIC-CUS-02 | Integrity of files, updates and data in transit between parts | no file upload, signed document or inbound call |
| A10 | LLD EPIC-CUS-02 | Calls to other addresses made on a user's behalf | the server makes no outside call (the text message send is in LLD-EPIC-CUS-01) |
| A07 | Baseline SC-A07-05 | Given a valid single sign-on identity with no application account (or the identity service down), when sign-in is tried, | no single sign-on in the design: customers use mobile number and code, staff use user name and password (HQ-05; revisit if Hero asks) |

OWASP codes claimed with a case: A01, A02, A03, A04, A05, A07, A09. Codes marked N/A: A06, A07, A08, A10.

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
| API-AUTH-06 | GET /api/customer/v1/auth/session | no | an extra segment | a made-up parameter | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| API-AUTH-05 | POST /api/customer/v1/auth/session/end | no | an extra segment | a made-up parameter | a made-up field | Idempotency-Key | H1 to H6 in each place |
| API-AUTH-04 | POST /api/customer/v1/auth/token/refresh | no | an extra segment | a made-up parameter | a made-up field | Idempotency-Key | H1 to H6 in each place |
| API-PRG-02 | GET /api/customer/v1/programme/progress | no | an extra segment | a made-up parameter | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| API-PRG-04 | PUT /api/customer/v1/programme/lessons/{lessonId}/progress | no | lessonId | a made-up parameter | state, tipIndex | Idempotency-Key | H1 to H6 in each place |

Company and tenant scope manifest: every route with an identifier in the path, the scope rule, and the case that proves the limit.

| Route | Identifier in the path | Scope rule | Proving case or reason |
|---|---|---|---|
| API-PRG-04 PUT /api/customer/v1/programme/lessons/{lessonId}/progress | lessonId | Customer taken from the session token only; an id in the path is checked against that customer and the tenant of the token | TC-CUS02-005-S01 |

## 5. Authentication status matrix

Customer session paths (read, end, renew). The session paths renew or end a customer sign-in. The user model has no password; the columns are the session states of the stories of EPIC-CUS-02 and the callers that must be refused.

Rule: one case for each user state of each path. Each cell below is one run of the parametrised test that is carried by the case named in the last column (no id is added to the trace).

| Path | S1 Active session | S2 Idle limit passed | S3 Ended (revoked) | S4 Refresh value already used | S5 Staff token (other audience) | S6 Session of another tenant | S7 No token | Carried by case |
|---|---|---|---|---|---|---|---|---|
| API-AUTH-06 GET session | 200 who is signed in, language, idle and notice times | 401 UNAUTHORIZED, security-log entry | 404 session not found (ended on another device) or 401 for a revoked token | 401 UNAUTHORIZED | 401 UNAUTHORIZED (audience differs) | 200 own session only; tenant and customer never taken from the request | 401 UNAUTHORIZED, security-log entry | TC-CUS02-001-S01, TC-CUS02-001-S02, TC-CUS02-001-S03 |
| API-AUTH-05 POST session end | 200 session ended, progress saved first | 401, shown as success by the screen | 200 no second effect (success so the screen shows session ended) | 401 UNAUTHORIZED (family ended) | 401 UNAUTHORIZED | 200 ends the caller's own session only | 401 UNAUTHORIZED | TC-CUS02-002-S01, TC-CUS02-002-S03 |
| API-AUTH-04 POST token refresh | 200 new access value; the refresh value works once | 401 SessionExpired | 401 UNAUTHORIZED | 401 and the whole session family ends | 401 UNAUTHORIZED | 200 for the caller's own session only | 401 UNAUTHORIZED | TC-CUS02-003-S01, TC-CUS02-003-S02 |

Test accounts by state: S1 a D6 customer with a live session; S2 a session aged past idle plus notice time; S3 a session ended by exit or by the idle job; S4 a refresh value sent twice; S5 hero-admin access value; S6 the D6 customer of another tenant; S7 no cookie.

Cells marked (suggested) are not stated in a story; the decisions D-1 to D-4 are listed in the project coverage page.

## 6. Real-environment skips

A control that needs the real environment (headers behind the load balancer, certificates, container user, alarms, stored-data settings) runs there; outside it the test is skipped by name and the owner answers for it. Controls proved only by a build step run in the pipeline and are skipped by name outside it.

| Skip name | Needs | Owner | Cases |
|---|---|---|---|
| `needs-alarms-log-store-and-retention` | Alarms, log store and retention | Delivery lead | TC-CUS02-006-S01 |

## 7. Sources and checks

Sources: the stories file of the epic (criteria, OWASP map, contracts), the trace file, the OWASP control table of the LLD, the secure-coding baseline, the test-data index, the contract files, the SUBTASKS documents. The functional document and the trace are not changed.

Checks run by the build: every S id of the trace appears once and no other id appears; every control row of the LLD for a story with a case is carried by a case; every OWASP code the LLD claims has a case or an N/A reason. Cases whose LLD row was matched by criterion only (not by story): 0; cases with no card in the LLD: 0.
