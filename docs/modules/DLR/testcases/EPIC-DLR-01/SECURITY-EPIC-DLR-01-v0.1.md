# Security test cases - User Stories — EPIC-DLR-01 Dealer dashboard, redemption tracking and performance (v0.1)

Colours: black text is stated; text marked (suggested) is a project suggestion for the team to confirm.

[TOC]

## 1. Purpose and how to read

This document gives, for every security case (letter S) of the epic, the criterion `AC-SEC`, the control the low-level design names, the internal OWASP tag, the abuse steps, the expected answer, the test layer, the data set and account, the sub-task card and where the case must run. The case ids are exactly the ids of the trace file of the epic; no id is added. It is generated from the stories file, the trace, the LLD control table, the test-data index, the baseline and the contracts; do not edit it by hand.

The OWASP codes (A01 to A10, 2021 list) are internal tags that trace each control to its test. This document is not an OWASP compliance claim, a certification or a penetration test (VAPT).

| Item | Value |
|---|---|
| Epic | EPIC-DLR-01 Dealer dashboard, redemption tracking and performance |
| Security cases (S) | 27 in 11 stories |
| Cases by OWASP tag | A01 15, A02 2, A03 3, A04 6, A09 1 |
| Cases by layer | pytest API 27 |
| Cases that need the real environment or the pipeline | 0 (named skips with owners in section 6) |
| Controls with no case (N/A in the LLD or the baseline) | 5 (reasons in section 3) |
| Routes in the sweep | 12 |
| Authentication status matrix | not needed: the epic has no sign-in, session renewal or password path |

Layers. pytest API: a call to the route of the test application. Jest unit: a unit test of a back-end class (hash, mask, signature, allow-list). Playwright and Vitest component: a screen test in a real browser, or a component test, for a front-end story. Pipeline scan, Configuration check and Review record: controls of the baseline that are proved by a build step, a setting or a written record.

Tag. Every automated test carries `// @owasp <A-code> <AC-SEC id>  (<control>)` so the OWASP check can trace it; the tag is shown in the third column.

## 2. Security cases by story

### US-DLR01-001 Dealer Administrator reads the dealer dashboard and funnel

Type BE | actor Dealer Administrator | routes: TBD-DLR01-01 GET /api/admin/v1/dealer-console/dashboard

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-DLR01-001-S01 | AC-SEC-DLR01-X-06 (AC-US-DLR01-001-09): Given a recent-activity list, when it is returned, then it carries no phone number, e-mail, vehicle or other personal data beyond the customer name; the same holds in logs. | `@owasp A02 AC-SEC-DLR01-X-06  (It carries no phone number, e-mail, vehicle or other personal data beyond the customer)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value. | the plain value is found in no response, error body, log line or stored field; a masked or hashed form only; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-DLR01-001-S02 | AC-SEC-DLR01-X-08 (AC-US-DLR01-001-10): Given a period that is wrong in type, length or range or not on the allowed list, when it is sent, then it is refused with the field named. | `@owasp A03 AC-SEC-DLR01-X-08  (It is refused with the field named)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-DLR01-001-S01 | pytest API | D3 Staff accounts, D4 Programme content, D5 Dealers and QR codes, D6 Customers and progress states | own: no dealer account in D3 yet (open point 5 of the test-data index): a Tenant Administrator token with the dealer scope set in the test | ST-DLR01-001-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-DLR01-001-S02 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D4 Programme content, D5 Dealers and QR codes | own: no dealer account in D3 yet (open point 5 of the test-data index): a Tenant Administrator token with the dealer scope set in the test | ST-DLR01-001-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-DLR01-001 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A02 | It carries no phone number, e-mail, vehicle or other personal data beyond the customer name; the same holds in logs | DealerDashboardTransformer.toBody | ST-DLR01-001-BE-03 | AC-SEC-DLR01-X-06 | TC-DLR01-001-S01 |
| A03 | It is refused with the field named | DashboardQueryDto.rules | ST-DLR01-001-BE-02 | AC-SEC-DLR01-X-08 | TC-DLR01-001-S02 |

### US-DLR01-002 Dealer Administrator tracks the dealer's coupons

Type BE | actor Dealer Administrator | routes: TBD-DLR01-02 GET /api/admin/v1/dealer-console/coupons

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-DLR01-002-S01 | AC-SEC-DLR01-X-01 (AC-US-DLR01-002-08): Given a caller without a Dealer Administrator or Dealer Staff role, when they call a dealer-console route, then it is refused and a security-log entry is written; Dealer Staff cannot read the coupon list, score or formula. | `@owasp A01 AC-SEC-DLR01-X-01  (It is refused and a security-log entry is written)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as hero-content (Content Owner) instead of no dealer account in D3 yet (open point 5 of the test-data index): a Tenant Administrator token with the dealer scope set in the test; the same call must be refused although the screen hides the button.<br>3. Call it as a dealer of tenant Demo Motors (D5), then as no dealer account in D3 yet (open point 5 of the test-data index): a Tenant Administrator token with the dealer scope set in the test with a body or query field naming another tenant or dealer: the field must be ignored.<br>4. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-DLR01-002-S02 | AC-SEC-DLR01-X-03 (AC-US-DLR01-002-09): Given a Dealer Administrator, when they ask for a list or total, then the dealer filter is applied in the data layer on every query, including counts and totals; a direct call without the filter returns nothing. | `@owasp A01 AC-SEC-DLR01-X-03  (The dealer filter is applied in the data layer on every query, including counts and totals)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as hero-content (Content Owner) instead of no dealer account in D3 yet (open point 5 of the test-data index): a Tenant Administrator token with the dealer scope set in the test; the same call must be refused although the screen hides the button.<br>3. Call it as a dealer of tenant Demo Motors (D5), then as no dealer account in D3 yet (open point 5 of the test-data index): a Tenant Administrator token with the dealer scope set in the test with a body or query field naming another tenant or dealer: the field must be ignored. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-DLR01-002-S03 | AC-SEC-DLR01-X-09 (AC-US-DLR01-002-10): Given a request for more rows than the page limit, when it is sent, then it is refused or limited with a clear message. | `@owasp A04 AC-SEC-DLR01-X-09  (It is refused or limited with a clear message)` | 1. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again.<br>2. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay). | past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-DLR01-002-S01 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D5 Dealers and QR codes, D6 Customers and progress states | own: no dealer account in D3 yet (open point 5 of the test-data index): a Tenant Administrator token with the dealer scope set in the test; wrong role: hero-content (Content Owner); other tenant: a dealer of tenant Demo Motors (D5) | ST-DLR01-002-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-DLR01-002-S02 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D5 Dealers and QR codes, D6 Customers and progress states | own: no dealer account in D3 yet (open point 5 of the test-data index): a Tenant Administrator token with the dealer scope set in the test; wrong role: hero-content (Content Owner); other tenant: a dealer of tenant Demo Motors (D5) | ST-DLR01-002-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-DLR01-002-S03 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D5 Dealers and QR codes | own: no dealer account in D3 yet (open point 5 of the test-data index): a Tenant Administrator token with the dealer scope set in the test | ST-DLR01-010-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-DLR01-002 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | It is refused and a security-log entry is written; Dealer Staff cannot read the coupon list, score or formula | DealerCouponController.list | ST-DLR01-002-BE-01 | AC-SEC-DLR01-X-01 | TC-DLR01-002-S01 |
| A01 | The dealer filter is applied in the data layer on every query, including counts and totals; a direct call without the filter returns nothing | DealerCouponReport.list | ST-DLR01-002-BE-04 | AC-SEC-DLR01-X-03 | TC-DLR01-002-S02 |
| A04 | It is refused or limited with a clear message | DealerConsoleLimiter.assertPage | ST-DLR01-010-BE-03 | AC-SEC-DLR01-X-09 | TC-DLR01-002-S03 |

### US-DLR01-003 Dealer Administrator exports the coupon list

Type BE | actor Dealer Administrator | routes: TBD-DLR01-03 POST /api/admin/v1/dealer-console/coupons/exports, TBD-DLR01-04 GET /api/admin/v1/dealer-console/coupons/exports/{exportId}

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-DLR01-003-S01 | AC-SEC-DLR01-X-07 (AC-US-DLR01-003-03): Given a coupon export, when the file is created, then cells starting with =, +, - or @ are written as text, and the file address works only for the requesting dealer's user, expires after a short time, and is not valid for another file. | `@owasp A03 AC-SEC-DLR01-X-07  (Cells starting with =, +)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line.<br>4. Send a file with a wrong type (by content, not name), over the size limit, with an unsafe name, and a damaged file; then change one byte of a stored file.<br>5. Give an internal address, a link-local address and a redirecting address wherever the server would fetch a user-supplied address; stub a slow and a failing outside system. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; a bad file: 422 VALIDATION_FAILED or 415/413 as the contract says, nothing stored; a changed stored file is detected and refused; an address not on the allow-list: 422 VALIDATION_FAILED, no outgoing call; a slow outside system: timeout inside the stated time, a clear error, no hang; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-DLR01-003-S02 | AC-SEC-DLR01-X-09 (AC-US-DLR01-003-04): Given many exports in a short time, when they are sent, then they are refused or limited with a clear message. | `@owasp A04 AC-SEC-DLR01-X-09  (It is refused or limited with a clear message)` | 1. Call it as a dealer of tenant Demo Motors (D5), then as no dealer account in D3 yet (open point 5 of the test-data index): a Tenant Administrator token with the dealer scope set in the test with a body or query field naming another tenant or dealer: the field must be ignored.<br>2. Replace `{exportId}` in the path with an id of another tenant (D2 or D5) and with a made-up id.<br>3. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again.<br>4. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay). | past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-DLR01-003-S01 | pytest API | D3 Staff accounts, D5 Dealers and QR codes, D2 Tenants | own: no dealer account in D3 yet (open point 5 of the test-data index): a Tenant Administrator token with the dealer scope set in the test | ST-DLR01-003-BE-06 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-DLR01-003-S02 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D5 Dealers and QR codes | own: no dealer account in D3 yet (open point 5 of the test-data index): a Tenant Administrator token with the dealer scope set in the test; other tenant: a dealer of tenant Demo Motors (D5) | ST-DLR01-010-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-DLR01-003 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A03 | Cells starting with =, +, - or @ are written as text, and the file address works only for the requesting dealer's user, expires after a short time, and is not valid for another file | CsvCellEncoder.safe | ST-DLR01-003-BE-06 | AC-SEC-DLR01-X-07 | TC-DLR01-003-S01 |

### US-DLR01-004 Dealer users read the dealer's unanswered questions

Type BE | actor Dealer Staff | routes: TBD-DLR01-05 GET /api/admin/v1/dealer-console/unanswered-questions

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-DLR01-004-S01 | AC-SEC-DLR01-X-06 (AC-US-DLR01-004-05): Given an unanswered list, when it is returned, then it carries no phone number, e-mail, vehicle or other personal data; the same holds in logs. | `@owasp A02 AC-SEC-DLR01-X-06  (It carries no phone number, e-mail, vehicle or other personal data beyond the customer)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value. | the plain value is found in no response, error body, log line or stored field; a masked or hashed form only; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-DLR01-004-S02 | AC-SEC-DLR01-X-13 (AC-US-DLR01-004-06): Given a question text typed by a customer, when it is shown in the dealer list, then it is shown as plain text and any markup or script in it does not run. | `@owasp A03 AC-SEC-DLR01-X-13  (It is shown as plain text and any markup or script in it does not run)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-DLR01-004-S01 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D4 Programme content, D5 Dealers and QR codes | own: no dealer account in D3 yet (open point 5 of the test-data index): a Tenant Administrator token with the dealer scope set in the test | ST-DLR01-001-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-DLR01-004-S02 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D4 Programme content, D5 Dealers and QR codes | own: no dealer account in D3 yet (open point 5 of the test-data index): a Tenant Administrator token with the dealer scope set in the test | ST-DLR01-004-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-DLR01-004 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A03 | It is shown as plain text and any markup or script in it does not run | UnansweredQuestionTransformer.toBody | ST-DLR01-004-BE-03 | AC-SEC-DLR01-X-13 | TC-DLR01-004-S02 |

### US-DLR01-005 Dealer staff mark a question handled or pass it to the content owner

Type BE | actor Dealer Staff | routes: TBD-DLR01-06 PUT /api/admin/v1/dealer-console/unanswered-questions/{questionId}/handled, TBD-DLR01-07 DELETE /api/admin/v1/dealer-console/unanswered-questions/{questionId}/handled, TBD-DLR01-08 POST /api/admin/v1/dealer-console/unanswered-questions/{questionId}/pass-on

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-DLR01-005-S01 | AC-SEC-DLR01-X-10 (AC-US-DLR01-005-05): Given the handled mark or the pass-on is sent twice (double click, retry), when the second arrives, then it has no second effect. | `@owasp A04 AC-SEC-DLR01-X-10  (It has no second effect)` | 1. Call it as a dealer of tenant Demo Motors (D5), then as no dealer account in D3 yet (open point 5 of the test-data index): a Tenant Administrator token with the dealer scope set in the test with a body or query field naming another tenant or dealer: the field must be ignored.<br>2. Replace `{questionId}` in the path with an id of another tenant (D2 or D5) and with a made-up id.<br>3. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result (or 409 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-DLR01-005-S01 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D4 Programme content, D5 Dealers and QR codes | own: no dealer account in D3 yet (open point 5 of the test-data index): a Tenant Administrator token with the dealer scope set in the test; other tenant: a dealer of tenant Demo Motors (D5) | ST-DLR01-005-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-DLR01-005 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A04 | It has no second effect | DealerQuestionMarkService.markHandled | ST-DLR01-005-BE-03 | AC-SEC-DLR01-X-10 | TC-DLR01-005-S01 |

### US-DLR01-006 Platform computes the monthly safety score of each dealer

Type BE | actor Tenant Administrator | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-DLR01-006-S01 | AC-SEC-DLR01-X-11 (AC-US-DLR01-006-04): Given the score job fails midway, when it is run again, then no dealer is left with a partial score and no dealer is scored twice. | `@owasp A04 AC-SEC-DLR01-X-11  (No dealer is left with a partial score and no dealer is scored twice)` | 1. Call it as demo-admin, then as hero-admin with a body or query field naming another tenant or dealer: the field must be ignored.<br>2. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result (or 409 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-DLR01-006-S01 | pytest API | D3 Staff accounts, D2 Tenants, D5 Dealers and QR codes | own: hero-admin; other tenant: demo-admin | ST-DLR01-006-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-DLR01-006 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A04 | No dealer is left with a partial score and no dealer is scored twice | DealerScoreService.runForMonth | ST-DLR01-006-BE-02 | AC-SEC-DLR01-X-11 | TC-DLR01-006-S01 |

### US-DLR01-007 Tenant Administrator sets the score formula and reads all dealers' scores

Type BE | actor Tenant Administrator | routes: TBD-DLR01-10 GET /api/admin/v1/dealer-console/score-formula, TBD-DLR01-11 PUT /api/admin/v1/dealer-console/score-formula, TBD-DLR01-12 GET /api/admin/v1/dealer-console/scores

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-DLR01-007-S01 | AC-SEC-DLR01-X-01 (AC-US-DLR01-007-03): Given a caller without the Tenant Administrator role, when they call the formula or all-scores route, then it is refused and a security-log entry is written. | `@owasp A01 AC-SEC-DLR01-X-01  (It is refused and a security-log entry is written)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as hero-content (Content Owner) instead of hero-admin; the same call must be refused although the screen hides the button.<br>3. Call it as demo-admin, then as hero-admin with a body or query field naming another tenant or dealer: the field must be ignored.<br>4. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-DLR01-007-S02 | AC-SEC-DLR01-X-04 (AC-US-DLR01-007-04): Given a Tenant Administrator or Content Owner, when they call a dealer-console route meant for dealer users, then they are refused unless the contract names that role for the route; tenant-wide reports stay on the tenant report routes. | `@owasp A01 AC-SEC-DLR01-X-04  (They are refused unless the contract names that role for the route)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as hero-content (Content Owner) instead of hero-admin; the same call must be refused although the screen hides the button.<br>3. Call it as demo-admin, then as hero-admin with a body or query field naming another tenant or dealer: the field must be ignored. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-DLR01-007-S01 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D5 Dealers and QR codes | own: hero-admin; wrong role: hero-content (Content Owner); other tenant: demo-admin | ST-DLR01-002-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-DLR01-007-S02 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D5 Dealers and QR codes | own: hero-admin; wrong role: hero-content (Content Owner); other tenant: demo-admin | ST-DLR01-009-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-DLR01-007 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | They are refused unless the contract names that role for the route; tenant-wide reports stay on the tenant report routes | DealerConsolePermissions.names | ST-DLR01-009-BE-02 | AC-SEC-DLR01-X-04 | TC-DLR01-007-S02 |

### US-DLR01-008 Dealer Administrator reads the dealer's performance report

Type BE | actor Dealer Administrator | routes: TBD-DLR01-13 GET /api/admin/v1/dealer-console/performance

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-DLR01-008-S01 | AC-SEC-DLR01-X-02 (AC-US-DLR01-008-04): Given a signed-in dealer user of dealer D1 in tenant A, when they send an id of dealer D2 or of tenant B, then the record is not returned or changed. | `@owasp A01 AC-SEC-DLR01-X-02  (The record is not returned or changed)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as a dealer of tenant Demo Motors (D5), then as no dealer account in D3 yet (open point 5 of the test-data index): a Tenant Administrator token with the dealer scope set in the test with a body or query field naming another tenant or dealer: the field must be ignored.<br>3. Change one character of the signed value or payload; replay a valid one a second time. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); a changed or replayed value fails the signature check: 401 or 403 with the standard error; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-DLR01-008-S02 | AC-SEC-DLR01-X-03 (AC-US-DLR01-008-05): Given a Dealer Administrator, when they ask for a figure, then the dealer filter is applied in the data layer on every query, including the tenant average; a direct call without the filter returns nothing. | `@owasp A01 AC-SEC-DLR01-X-03  (The dealer filter is applied in the data layer on every query, including counts and totals)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as hero-content (Content Owner) instead of no dealer account in D3 yet (open point 5 of the test-data index): a Tenant Administrator token with the dealer scope set in the test; the same call must be refused although the screen hides the button.<br>3. Call it as a dealer of tenant Demo Motors (D5), then as no dealer account in D3 yet (open point 5 of the test-data index): a Tenant Administrator token with the dealer scope set in the test with a body or query field naming another tenant or dealer: the field must be ignored. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-DLR01-008-S01 | pytest API | D3 Staff accounts, D2 Tenants, D5 Dealers and QR codes | own: no dealer account in D3 yet (open point 5 of the test-data index): a Tenant Administrator token with the dealer scope set in the test; other tenant: a dealer of tenant Demo Motors (D5) | ST-DLR01-009-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-DLR01-008-S02 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D5 Dealers and QR codes | own: no dealer account in D3 yet (open point 5 of the test-data index): a Tenant Administrator token with the dealer scope set in the test; wrong role: hero-content (Content Owner); other tenant: a dealer of tenant Demo Motors (D5) | ST-DLR01-002-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-DLR01-008 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | The record is not returned or changed | DealerScope.scopeFor | ST-DLR01-009-BE-01 | AC-SEC-DLR01-X-02 | TC-DLR01-008-S01 |

### US-DLR01-009 Dealer scope comes from the session on every dealer-console route

Type BE | actor Dealer Administrator | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-DLR01-009-S01 | AC-SEC-DLR01-X-01 (AC-US-DLR01-009-03): Given a caller without a Dealer Administrator or Dealer Staff role, when they call a dealer-console route, then it is refused and a security-log entry is written. | `@owasp A01 AC-SEC-DLR01-X-01  (It is refused and a security-log entry is written)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as hero-content (Content Owner) instead of no dealer account in D3 yet (open point 5 of the test-data index): a Tenant Administrator token with the dealer scope set in the test; the same call must be refused although the screen hides the button.<br>3. Call it as a dealer of tenant Demo Motors (D5), then as no dealer account in D3 yet (open point 5 of the test-data index): a Tenant Administrator token with the dealer scope set in the test with a body or query field naming another tenant or dealer: the field must be ignored.<br>4. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-DLR01-009-S02 | AC-SEC-DLR01-X-02 (AC-US-DLR01-009-04): Given a signed-in dealer user of dealer D1 in tenant A, when they send an id of dealer D2 or of tenant B (a customer, coupon, question or export id), then the record is not returned or changed. | `@owasp A01 AC-SEC-DLR01-X-02  (The record is not returned or changed)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as a dealer of tenant Demo Motors (D5), then as no dealer account in D3 yet (open point 5 of the test-data index): a Tenant Administrator token with the dealer scope set in the test with a body or query field naming another tenant or dealer: the field must be ignored.<br>3. Change one character of the signed value or payload; replay a valid one a second time. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); a changed or replayed value fails the signature check: 401 or 403 with the standard error; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-DLR01-009-S03 | AC-SEC-DLR01-X-03 (AC-US-DLR01-009-05): Given a Dealer Administrator, when they ask for a figure, list or export, then the dealer filter is applied in the data layer on every query; a direct call without the filter returns nothing. | `@owasp A01 AC-SEC-DLR01-X-03  (The dealer filter is applied in the data layer on every query, including counts and totals)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as hero-content (Content Owner) instead of no dealer account in D3 yet (open point 5 of the test-data index): a Tenant Administrator token with the dealer scope set in the test; the same call must be refused although the screen hides the button.<br>3. Call it as a dealer of tenant Demo Motors (D5), then as no dealer account in D3 yet (open point 5 of the test-data index): a Tenant Administrator token with the dealer scope set in the test with a body or query field naming another tenant or dealer: the field must be ignored. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-DLR01-009-S04 | AC-SEC-DLR01-X-05 (AC-US-DLR01-009-06): Given a staff member whose dealer assignment is changed or who is deactivated, when they make their next request, then the new rights apply. | `@owasp A01 AC-SEC-DLR01-X-05  (The new rights apply)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as a dealer of tenant Demo Motors (D5), then as no dealer account in D3 yet (open point 5 of the test-data index): a Tenant Administrator token with the dealer scope set in the test with a body or query field naming another tenant or dealer: the field must be ignored. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-DLR01-009-S05 | AC-SEC-DLR01-X-12 (AC-US-DLR01-009-07): Given the dealer's id, when it is read for a request, then it comes from the signed session only; a different id in the body, query or header does not change the scope. | `@owasp A01 AC-SEC-DLR01-X-12  (It comes from the signed session only)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as hero-content (Content Owner) instead of no dealer account in D3 yet (open point 5 of the test-data index): a Tenant Administrator token with the dealer scope set in the test; the same call must be refused although the screen hides the button.<br>3. Call it as a dealer of tenant Demo Motors (D5), then as no dealer account in D3 yet (open point 5 of the test-data index): a Tenant Administrator token with the dealer scope set in the test with a body or query field naming another tenant or dealer: the field must be ignored.<br>4. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line.<br>5. Change one character of the signed value or payload; replay a valid one a second time.<br>6. Read the response headers and the error body of a good call and of a forced error (a thrown error, an unknown route, a wrong method); send an origin that is not on the allow-list. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); a changed or replayed value fails the signature check: 401 or 403 with the standard error; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-DLR01-009-S06 | AC-SEC-DLR01-X-15 (AC-US-DLR01-009-08): Given an error inside a permission or dealer-scope lookup, when the request is handled, then it is refused (safe on error) and no figure is returned. | `@owasp A04 AC-SEC-DLR01-X-15  (It is refused (safe on error) and no figure is returned)` | 1. Call it as hero-content (Content Owner) instead of no dealer account in D3 yet (open point 5 of the test-data index): a Tenant Administrator token with the dealer scope set in the test; the same call must be refused although the screen hides the button.<br>2. Call it as a dealer of tenant Demo Motors (D5), then as no dealer account in D3 yet (open point 5 of the test-data index): a Tenant Administrator token with the dealer scope set in the test with a body or query field naming another tenant or dealer: the field must be ignored.<br>3. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result (or 409 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-DLR01-009-S07 | AC-SEC-DLR01-X-16 (AC-US-DLR01-009-09): Given a suspended or offboarded tenant, when a dealer user calls a dealer-console route, then the call is refused with the standard message and the session ends. | `@owasp A01 AC-SEC-DLR01-X-16  (The call is refused with the standard message and the session ends)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as a dealer of tenant Demo Motors (D5), then as no dealer account in D3 yet (open point 5 of the test-data index): a Tenant Administrator token with the dealer scope set in the test with a body or query field naming another tenant or dealer: the field must be ignored. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-DLR01-009-S01 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D2 Tenants | own: no dealer account in D3 yet (open point 5 of the test-data index): a Tenant Administrator token with the dealer scope set in the test; wrong role: hero-content (Content Owner); other tenant: a dealer of tenant Demo Motors (D5) | ST-DLR01-002-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-DLR01-009-S02 | pytest API | D3 Staff accounts, D7 Limits and sign-in states, D2 Tenants, D4 Programme content | own: no dealer account in D3 yet (open point 5 of the test-data index): a Tenant Administrator token with the dealer scope set in the test; other tenant: a dealer of tenant Demo Motors (D5) | ST-DLR01-009-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-DLR01-009-S03 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D2 Tenants | own: no dealer account in D3 yet (open point 5 of the test-data index): a Tenant Administrator token with the dealer scope set in the test; wrong role: hero-content (Content Owner); other tenant: a dealer of tenant Demo Motors (D5) | ST-DLR01-002-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-DLR01-009-S04 | pytest API | D3 Staff accounts, D7 Limits and sign-in states, D2 Tenants, D5 Dealers and QR codes | own: no dealer account in D3 yet (open point 5 of the test-data index): a Tenant Administrator token with the dealer scope set in the test; other tenant: a dealer of tenant Demo Motors (D5) | ST-DLR01-009-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-DLR01-009-S05 | pytest API | D3 Staff accounts, D7 Limits and sign-in states, D2 Tenants, D5 Dealers and QR codes | own: no dealer account in D3 yet (open point 5 of the test-data index): a Tenant Administrator token with the dealer scope set in the test; wrong role: hero-content (Content Owner); other tenant: a dealer of tenant Demo Motors (D5) | ST-DLR01-009-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-DLR01-009-S06 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D2 Tenants | own: no dealer account in D3 yet (open point 5 of the test-data index): a Tenant Administrator token with the dealer scope set in the test; wrong role: hero-content (Content Owner); other tenant: a dealer of tenant Demo Motors (D5) | ST-DLR01-009-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-DLR01-009-S07 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D2 Tenants | own: no dealer account in D3 yet (open point 5 of the test-data index): a Tenant Administrator token with the dealer scope set in the test; other tenant: a dealer of tenant Demo Motors (D5) | ST-DLR01-009-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-DLR01-009 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | The new rights apply | DealerScope.rolesNow | ST-DLR01-009-BE-01 | AC-SEC-DLR01-X-05 | TC-DLR01-009-S04 |
| A01 | It comes from the signed session only; a different id in the body, query or header does not change the scope | DealerScope.fromSession | ST-DLR01-009-BE-01 | AC-SEC-DLR01-X-12 | TC-DLR01-009-S05 |
| A01 | The call is refused with the standard message and the session ends | DealerConsoleRoutes.list | ST-DLR01-009-BE-03 | AC-SEC-DLR01-X-16 | TC-DLR01-009-S07 |
| A04 | It is refused (safe on error) and no figure is returned | DealerScope.requireDealer | ST-DLR01-009-BE-01 | AC-SEC-DLR01-X-15 | TC-DLR01-009-S06 |

### US-DLR01-010 Dealer-console reads, exports and changes are audited and limited

Type BE | actor Tenant Administrator | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-DLR01-010-S01 | AC-SEC-DLR01-X-09 (AC-US-DLR01-010-02): Given a request for more rows than the page limit, or many exports in a short time, when it is sent, then it is refused or limited with a clear message. | `@owasp A04 AC-SEC-DLR01-X-09  (It is refused or limited with a clear message)` | 1. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again.<br>2. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay). | past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-DLR01-010-S02 | AC-SEC-DLR01-X-14 (AC-US-DLR01-010-03): Given the dealer-console read of any export, list or score, when it happens, then the audit log records it; an entry cannot be changed or removed unnoticed. | `@owasp A09 AC-SEC-DLR01-X-14  (The audit log records it)` | 1. Call it as demo-admin, then as hero-admin with a body or query field naming another tenant or dealer: the field must be ignored.<br>2. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | one audit or security-log record per event: who, what, when, tenant, reason; no secret or unmasked personal value; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: the event of the control (who, what, when, tenant). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-DLR01-010-S01 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D2 Tenants | own: hero-admin | ST-DLR01-010-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-DLR01-010-S02 | pytest API | D3 Staff accounts, D7 Limits and sign-in states, D2 Tenants, D5 Dealers and QR codes | own: hero-admin; other tenant: demo-admin | ST-DLR01-010-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-DLR01-010 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A09 | The audit log records it; an entry cannot be changed or removed unnoticed | DealerConsoleAudit.record | ST-DLR01-010-BE-01 | AC-SEC-DLR01-X-14 | TC-DLR01-010-S02 |

### US-DLR01-011 Dealer isolation test pack

Type INT | actor QA engineer | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-DLR01-011-S01 | AC-SEC-DLR01-X-02 (AC-US-DLR01-011-03): Given a signed-in dealer user of dealer D1 in tenant A, when they send an id of dealer D2 or of tenant B, then the record is not returned or changed. | `@owasp A01 AC-SEC-DLR01-X-02  (The record is not returned or changed)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Send a body or query field that names another tenant or dealer; the field must be ignored.<br>3. Change one character of the signed value or payload; replay a valid one a second time. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); a changed or replayed value fails the signature check: 401 or 403 with the standard error; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-DLR01-011-S02 | AC-SEC-DLR01-X-03 (AC-US-DLR01-011-04): Given a direct call to any dealer-console query without the dealer filter, when it is made, then it returns nothing. | `@owasp A01 AC-SEC-DLR01-X-03  (The dealer filter is applied in the data layer on every query, including counts and totals)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Send a body or query field that names another tenant or dealer; the field must be ignored. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-DLR01-011-S03 | AC-SEC-DLR01-X-04 (AC-US-DLR01-011-05): Given a Tenant Administrator or Content Owner, when they call a dealer-console route, then they are refused unless the contract names that role for the route. | `@owasp A01 AC-SEC-DLR01-X-04  (They are refused unless the contract names that role for the route)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as hero-admin instead of pipeline or tool run (no user session); the same call must be refused although the screen hides the button.<br>3. Send a body or query field that names another tenant or dealer; the field must be ignored. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-DLR01-011-S01 | pytest API | D3 Staff accounts, D2 Tenants, D5 Dealers and QR codes | own: pipeline or tool run (no user session) | ST-DLR01-009-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-DLR01-011-S02 | pytest API | D3 Staff accounts, D2 Tenants, D5 Dealers and QR codes | own: pipeline or tool run (no user session) | ST-DLR01-002-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-DLR01-011-S03 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D5 Dealers and QR codes | own: pipeline or tool run (no user session); wrong role: hero-admin | ST-DLR01-009-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-DLR01-011 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|

## 3. Controls with no case (N/A)

A control marked N/A in the baseline or in the LLD gets no case; the reason is kept so a reviewer can disagree.

| Code | Where marked | Control | Reason |
|---|---|---|---|
| A05 | LLD EPIC-DLR-01 | Settings and defaults | no new setting, header or error detail is introduced; headers, the standard error body and production settings come from the platform (LLD-EPIC-PLT-01 slices 3, 11 and 14) |
| A06 | LLD EPIC-DLR-01 | Libraries and their versions | no library is added by this epic; the platform dependency rules of LLD-EPIC-PLT-01 slice 15 apply |
| A07 | LLD EPIC-DLR-01 | Sign-in, session, passwords | no sign-in, session or password is built here; sessions and roles are read from the platform session (LLD-EPIC-PLT-01 slice 10) |
| A08 | LLD EPIC-DLR-01 | Integrity of files, updates and data in transit | the export file is only written and never read back as input, and no update or outside data is accepted; storage and queue integrity come from FileStore (LLD-EPIC-PLT-01) and MessageEnvelope (LLD-EPIC-PLT-02) |
| A10 | LLD EPIC-DLR-01 | Calls to other addresses on a user's behalf | this epic makes no call to an address on a user's behalf; the dealer console only reads stored data |

OWASP codes claimed with a case: A01, A02, A03, A04, A09. Codes marked N/A: A05, A06, A07, A08, A10.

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

Routes of the epic: 12 HTTP routes owned, 1 internal (job or event, no HTTP route)

| Route | Method and path | Public | In the path | In the query | In the body | Header | Hostile strings sent |
|---|---|---|---|---|---|---|---|
| TBD-DLR01-01 | GET /api/admin/v1/dealer-console/dashboard | no | an extra segment | period, from, to | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| TBD-DLR01-02 | GET /api/admin/v1/dealer-console/coupons | no | an extra segment | state, period, from, to, sort, page, pageSize | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| TBD-DLR01-03 | POST /api/admin/v1/dealer-console/coupons/exports | no | an extra segment | a made-up parameter | state, period, from, to | Idempotency-Key | H1 to H6 in each place |
| TBD-DLR01-04 | GET /api/admin/v1/dealer-console/coupons/exports/{exportId} | no | exportId | a made-up parameter | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| TBD-DLR01-05 | GET /api/admin/v1/dealer-console/unanswered-questions | no | an extra segment | period, from, to, handled, sort, page, pageSize | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| TBD-DLR01-06 | PUT /api/admin/v1/dealer-console/unanswered-questions/{questionId}/handled | no | questionId | a made-up parameter | a made-up field | Idempotency-Key | H1 to H6 in each place |
| TBD-DLR01-07 | DELETE /api/admin/v1/dealer-console/unanswered-questions/{questionId}/handled | no | questionId | a made-up parameter | none sent; a body is ignored or refused | Idempotency-Key | H1 to H6 in each place |
| TBD-DLR01-08 | POST /api/admin/v1/dealer-console/unanswered-questions/{questionId}/pass-on | no | questionId | a made-up parameter | a made-up field | Idempotency-Key | H1 to H6 in each place |
| TBD-DLR01-09 | JOB internal: DealerScoreJob (monthly, no public route) | no | - | - | - | - | not an HTTP route: the message or job payload is checked by the unit test of its reader (H1 to H6) |
| TBD-DLR01-10 | GET /api/admin/v1/dealer-console/score-formula | no | an extra segment | a made-up parameter | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| TBD-DLR01-11 | PUT /api/admin/v1/dealer-console/score-formula | no | an extra segment | a made-up parameter | measures | Idempotency-Key | H1 to H6 in each place |
| TBD-DLR01-12 | GET /api/admin/v1/dealer-console/scores | no | an extra segment | month, page, pageSize | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| TBD-DLR01-13 | GET /api/admin/v1/dealer-console/performance | no | an extra segment | month | none sent; a body is ignored or refused | - | H1 to H6 in each place |

Company and tenant scope manifest: every route with an identifier in the path, the scope rule, and the case that proves the limit.

| Route | Identifier in the path | Scope rule | Proving case or reason |
|---|---|---|---|
| TBD-DLR01-04 GET /api/admin/v1/dealer-console/coupons/exports/{exportId} | exportId | Tenant filter from the token (row-level security); an id of another tenant answers as not found | no case names this route: reason to be given by the owner (listed in the weak spots of the project coverage page) |
| TBD-DLR01-06 PUT /api/admin/v1/dealer-console/unanswered-questions/{questionId}/handled | questionId | Tenant filter from the token (row-level security); an id of another tenant answers as not found | no case names this route: reason to be given by the owner (listed in the weak spots of the project coverage page) |
| TBD-DLR01-07 DELETE /api/admin/v1/dealer-console/unanswered-questions/{questionId}/handled | questionId | Tenant filter from the token (row-level security); an id of another tenant answers as not found | no case names this route: reason to be given by the owner (listed in the weak spots of the project coverage page) |
| TBD-DLR01-08 POST /api/admin/v1/dealer-console/unanswered-questions/{questionId}/pass-on | questionId | Tenant filter from the token (row-level security); an id of another tenant answers as not found | no case names this route: reason to be given by the owner (listed in the weak spots of the project coverage page) |

## 5. Authentication status matrix

Not needed: the epic has no path that signs a user in, renews a session or sets a password. The authentication matrices are in the epics that have such paths (EPIC-STF-01, EPIC-CUS-01, EPIC-CUS-02).

## 6. Real-environment skips

A control that needs the real environment (headers behind the load balancer, certificates, container user, alarms, stored-data settings) runs there; outside it the test is skipped by name and the owner answers for it. Controls proved only by a build step run in the pipeline and are skipped by name outside it.

None: every case of the epic runs in the unit or integration run.

## 7. Sources and checks

Sources: the stories file of the epic (criteria, OWASP map, contracts), the trace file, the OWASP control table of the LLD, the secure-coding baseline, the test-data index, the contract files, the SUBTASKS documents. The functional document and the trace are not changed.

Checks run by the build: every S id of the trace appears once and no other id appears; every control row of the LLD for a story with a case is carried by a case; every OWASP code the LLD claims has a case or an N/A reason. Cases whose LLD row was matched by criterion only (not by story): 11; cases with no card in the LLD: 0.
