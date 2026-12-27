# Security test cases - User Stories — EPIC-RWD-01 Rewards, coupons and loyalty points (v0.1)

Colours: black text is stated; text marked (suggested) is a project suggestion for the team to confirm.

[TOC]

## 1. Purpose and how to read

This document gives, for every security case (letter S) of the epic, the criterion `AC-SEC`, the control the low-level design names, the internal OWASP tag, the abuse steps, the expected answer, the test layer, the data set and account, the sub-task card and where the case must run. The case ids are exactly the ids of the trace file of the epic; no id is added. It is generated from the stories file, the trace, the LLD control table, the test-data index, the baseline and the contracts; do not edit it by hand.

The OWASP codes (A01 to A10, 2021 list) are internal tags that trace each control to its test. This document is not an OWASP compliance claim, a certification or a penetration test (VAPT).

| Item | Value |
|---|---|
| Epic | EPIC-RWD-01 Rewards, coupons and loyalty points |
| Security cases (S) | 34 in 12 stories |
| Cases by OWASP tag | A01 15, A02 2, A03 4, A04 7, A07 1, A08 2, A09 1, A10 2 |
| Cases by layer | Jest unit 4, pytest API 30 |
| Cases that need the real environment or the pipeline | 0 (named skips with owners in section 6) |
| Controls with no case (N/A in the LLD or the baseline) | 2 (reasons in section 3) |
| Routes in the sweep | 12 |
| Authentication status matrix | not needed: the epic has no sign-in, session renewal or password path |

Layers. pytest API: a call to the route of the test application. Jest unit: a unit test of a back-end class (hash, mask, signature, allow-list). Playwright and Vitest component: a screen test in a real browser, or a component test, for a front-end story. Pipeline scan, Configuration check and Review record: controls of the baseline that are proved by a build step, a setting or a written record.

Tag. Every automated test carries `// @owasp <A-code> <AC-SEC id>  (<control>)` so the OWASP check can trace it; the tag is shown in the third column.

## 2. Security cases by story

### US-RWD01-001 Tenant Administrator sets the three reward tiers

Type BE | actor Tenant Administrator | routes: TBD-RWD01-01 GET /api/admin/v1/rewards/tiers, TBD-RWD01-02 PUT /api/admin/v1/rewards/tiers/{tier}

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-RWD01-001-S01 | AC-SEC-RWD01-X-01 (AC-US-RWD01-001-08): Given a caller without the Tenant Administrator role, when they define a tier, then it is refused and a security-log entry is written. | `@owasp A01 AC-SEC-RWD01-X-01  (It is refused and a security-log entry is written)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as hero-content (Content Owner) instead of hero-admin; the same call must be refused although the screen hides the button.<br>3. Call it as demo-admin, then as hero-admin with a body or query field naming another tenant or dealer: the field must be ignored.<br>4. Replace `{tier}` in the path with an id of another tenant (D2 or D5) and with a made-up id.<br>5. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-RWD01-001-S02 | AC-SEC-RWD01-X-02 (AC-US-RWD01-001-09): Given a signed-in user of tenant A, when they send a tier id of tenant B, then the record is not returned or changed. | `@owasp A01 AC-SEC-RWD01-X-02  (The record is not returned or changed)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as demo-admin, then as hero-admin with a body or query field naming another tenant or dealer: the field must be ignored.<br>3. Replace `{tier}` in the path with an id of another tenant (D2 or D5) and with a made-up id.<br>4. Change one character of the signed value or payload; replay a valid one a second time. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); a changed or replayed value fails the signature check: 401 or 403 with the standard error; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-RWD01-001-S03 | AC-SEC-RWD01-X-12 (AC-US-RWD01-001-10): Given any field of a tier (wrong type, length, range, hostile text), when it is sent, then it is refused or stored as plain text. | `@owasp A03 AC-SEC-RWD01-X-12  (It is refused or stored as plain text)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-RWD01-001-S01 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants | own: hero-admin; wrong role: hero-content (Content Owner); other tenant: demo-admin | ST-RWD01-001-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-RWD01-001-S02 | pytest API | D3 Staff accounts, D2 Tenants | own: hero-admin; other tenant: demo-admin | ST-RWD01-001-BE-06 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-RWD01-001-S03 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants | own: hero-admin | ST-RWD01-001-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-RWD01-001 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | It is refused and a security-log entry is written | RewardTierController.save | ST-RWD01-001-BE-01 | AC-SEC-RWD01-X-01 | TC-RWD01-001-S01 |
| A01 | The record is not returned or changed | RewardTierRepository.find | ST-RWD01-001-BE-06 | AC-SEC-RWD01-X-02 | TC-RWD01-001-S02 |
| A03 | It is refused or stored as plain text | SaveRewardTierDto.rules | ST-RWD01-001-BE-02 | AC-SEC-RWD01-X-12 | TC-RWD01-001-S03 |

### US-RWD01-002 Platform grants a tier once when a stage is completed

Type BE | actor Tenant Administrator | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-RWD01-002-S01 | AC-SEC-RWD01-X-10 (AC-US-RWD01-002-06): Given a tier grant, coupon issue and credit request, when one step fails, then none of them is kept; a tier is never granted without its coupon or credit request. | `@owasp A04 AC-SEC-RWD01-X-10  (None of them is kept)` | 1. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result (or 409 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-RWD01-002-S01 | pytest API | D3 Staff accounts, D2 Tenants, D4 Programme content, D6 Customers and progress states | own: hero-admin | ST-RWD01-002-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-RWD01-002 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A04 | None of them is kept; a tier is never granted without its coupon or credit request | RewardTierGrantService.grant | ST-RWD01-002-BE-01 | AC-SEC-RWD01-X-10 | TC-RWD01-002-S01 |

### US-RWD01-003 Tenant and dealer administrators define coupons

Type BE | actor Tenant Administrator | routes: TBD-RWD01-04 GET /api/admin/v1/rewards/coupon-definitions, TBD-RWD01-05 POST /api/admin/v1/rewards/coupon-definitions, TBD-RWD01-06 PATCH /api/admin/v1/rewards/coupon-definitions/{definitionId}, TBD-RWD01-07 POST /api/admin/v1/rewards/coupon-definitions/{definitionId}/deactivate

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-RWD01-003-S01 | AC-SEC-RWD01-X-01 (AC-US-RWD01-003-08): Given a Dealer Administrator, when they define a tenant coupon, or the tenant does not allow it, then it is refused and a security-log entry is written; a Dealer Administrator may define only dealer coupons, and only when the tenant allows it. | `@owasp A01 AC-SEC-RWD01-X-01  (It is refused and a security-log entry is written)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as hero-content (Content Owner) instead of hero-admin; the same call must be refused although the screen hides the button.<br>3. Call it as demo-admin, then as hero-admin with a body or query field naming another tenant or dealer: the field must be ignored.<br>4. Replace `{definitionId}` in the path with an id of another tenant (D2 or D5) and with a made-up id.<br>5. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-RWD01-003-S02 | AC-SEC-RWD01-X-02 (AC-US-RWD01-003-09): Given a signed-in user of tenant A, when they send a coupon definition id of tenant B, then the record is not returned or changed. | `@owasp A01 AC-SEC-RWD01-X-02  (The record is not returned or changed)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as demo-admin, then as hero-admin with a body or query field naming another tenant or dealer: the field must be ignored.<br>3. Replace `{definitionId}` in the path with an id of another tenant (D2 or D5) and with a made-up id.<br>4. Change one character of the signed value or payload; replay a valid one a second time. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); a changed or replayed value fails the signature check: 401 or 403 with the standard error; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-RWD01-003-S03 | AC-SEC-RWD01-X-03 (AC-US-RWD01-003-10): Given Dealer Staff of dealer D1, when they call a coupon definition route or ask for a record of dealer D2, then it is refused; staff can only check and redeem. | `@owasp A01 AC-SEC-RWD01-X-03  (It is refused; staff can only check and redeem)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as demo-admin, then as hero-admin with a body or query field naming another tenant or dealer: the field must be ignored.<br>3. Replace `{definitionId}` in the path with an id of another tenant (D2 or D5) and with a made-up id. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-RWD01-003-S04 | AC-SEC-RWD01-X-12 (AC-US-RWD01-003-11): Given any field of a coupon (name, value, code; wrong type, length, range, hostile text), when it is sent, then it is refused or stored as plain text; a coupon name shown to customers cannot carry script. | `@owasp A03 AC-SEC-RWD01-X-12  (It is refused or stored as plain text)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-RWD01-003-S05 | AC-SEC-RWD01-X-13 (AC-US-RWD01-003-12): Given a list with a sort or filter name that is not on the allowed list, when it is sent, then it is refused. | `@owasp A03 AC-SEC-RWD01-X-13  (It is refused)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-RWD01-003-S01 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D5 Dealers and QR codes | own: hero-admin; wrong role: hero-content (Content Owner); other tenant: demo-admin | ST-RWD01-001-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-RWD01-003-S02 | pytest API | D3 Staff accounts, D2 Tenants, D5 Dealers and QR codes | own: hero-admin; other tenant: demo-admin | ST-RWD01-001-BE-06 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-RWD01-003-S03 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D5 Dealers and QR codes | own: hero-admin; other tenant: demo-admin | ST-RWD01-003-BE-06 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-RWD01-003-S04 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D5 Dealers and QR codes | own: hero-admin | ST-RWD01-001-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-RWD01-003-S05 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D5 Dealers and QR codes | own: hero-admin | ST-RWD01-003-BE-09 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-RWD01-003 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | It is refused; staff can only check and redeem | CouponDefinitionService.change | ST-RWD01-003-BE-06 | AC-SEC-RWD01-X-03 | TC-RWD01-003-S03 |
| A03 | It is refused | CouponDefinitionLists.names | ST-RWD01-003-BE-09 | AC-SEC-RWD01-X-13 | TC-RWD01-003-S05 |

### US-RWD01-004 Platform issues one signed coupon per earned tier

Type BE | actor Tenant Administrator | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-RWD01-004-S01 | AC-SEC-RWD01-X-05 (AC-US-RWD01-004-08): Given a coupon code, when it is built, then it cannot be guessed or forged: a code with a changed character, a changed value or another tenant's signature fails the signature check. | `@owasp A08 AC-SEC-RWD01-X-05  (It cannot be guessed or forged: a code with a changed character, a changed value or)` | 1. Change one character of the signed value or payload; replay a valid one a second time. | a changed or replayed value fails the signature check: 401 or 403 with the standard error; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-RWD01-004-S01 | Jest unit | D3 Staff accounts, D2 Tenants | own: hero-admin | ST-RWD01-004-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-RWD01-004 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A08 | It cannot be guessed or forged: a code with a changed character, a changed value or another tenant's signature fails the signature check | CouponCodeSigner.verify | ST-RWD01-004-BE-02 | AC-SEC-RWD01-X-05 | TC-RWD01-004-S01 |

### US-RWD01-005 Customer reads own tier, coupons and credit status

Type BE | actor Customer | routes: TBD-RWD01-09 GET /api/customer/v1/rewards, TBD-RWD01-10 GET /api/customer/v1/rewards/coupons

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-RWD01-005-S01 | AC-SEC-RWD01-X-04 (AC-US-RWD01-005-04): Given a customer, when they change the customer id or coupon id in a request, then they cannot read or present another customer's coupon. | `@owasp A01 AC-SEC-RWD01-X-04  (They cannot read or present another customer's coupon)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as the D6 customer of another tenant, then as a D6 customer in tenant Hero (own session) with a body or query field naming another tenant or dealer: the field must be ignored. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-RWD01-005-S02 | AC-SEC-RWD01-X-11 (AC-US-RWD01-005-05): Given a coupon in any state, when a change that is not an allowed move (Valid to Redeemed or Expired) is requested, then it is refused. | `@owasp A04 AC-SEC-RWD01-X-11  (It is refused)` | 1. Request every status change that is not an allowed step from each status (every pair of the transition table). | the second call has no second effect and returns the first result (or 409 where the story says so); a change that is not an allowed step: 409 CONFLICT, nothing changed; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-RWD01-005-S03 | AC-SEC-RWD01-X-13 (AC-US-RWD01-005-06): Given a list of coupons with a sort or filter name that is not on the allowed list, when it is sent, then it is refused. | `@owasp A03 AC-SEC-RWD01-X-13  (It is refused)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-RWD01-005-S01 | pytest API | D6 Customers and progress states, D5 Dealers and QR codes, D2 Tenants | own: a D6 customer in tenant Hero (own session); other tenant: the D6 customer of another tenant | ST-RWD01-005-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-RWD01-005-S02 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D5 Dealers and QR codes | own: a D6 customer in tenant Hero (own session) | ST-RWD01-005-BE-05 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-RWD01-005-S03 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D5 Dealers and QR codes | own: a D6 customer in tenant Hero (own session) | ST-RWD01-003-BE-09 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-RWD01-005 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | They cannot read or present another customer's coupon | CouponQueryService.ownCoupons | ST-RWD01-005-BE-04 | AC-SEC-RWD01-X-04 | TC-RWD01-005-S01 |
| A04 | It is refused | CouponStatePolicy.assertMove | ST-RWD01-005-BE-05 | AC-SEC-RWD01-X-11 | TC-RWD01-005-S02 |

### US-RWD01-006 Dealer staff check a coupon code and see why it is refused

Type BE | actor Dealer Staff | routes: TBD-RWD01-11 POST /api/admin/v1/rewards/coupons/check

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-RWD01-006-S01 | AC-SEC-RWD01-X-03 (AC-US-RWD01-006-10): Given Dealer Staff of dealer D1, when they ask for a coupon or redemption record of dealer D2, then it is refused; staff can only check and redeem. | `@owasp A01 AC-SEC-RWD01-X-03  (It is refused; staff can only check and redeem)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as a dealer of tenant Demo Motors (D5), then as no dealer account in D3 yet (open point 5 of the test-data index): a Tenant Administrator token with the dealer scope set in the test with a body or query field naming another tenant or dealer: the field must be ignored. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-RWD01-006-S02 | AC-SEC-RWD01-X-06 (AC-US-RWD01-006-11): Given the signature check is slow or fails inside the platform, when a code is presented, then the coupon is refused and not treated as valid (safe on error). | `@owasp A04 AC-SEC-RWD01-X-06  (The coupon is refused and not treated as valid (safe on error))` | 1. Make the permission or token check fail on purpose (stub raises); the request must be refused, never allowed.<br>2. Change one character of the signed value or payload; replay a valid one a second time. | the second call has no second effect and returns the first result (or 409 where the story says so); a failing check refuses (401 or 403 or 503), it never allows; a changed or replayed value fails the signature check: 401 or 403 with the standard error; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-RWD01-006-S03 | AC-SEC-RWD01-X-07 (AC-US-RWD01-006-12): Given repeated wrong codes from one staff session or one address, when the limit of 20 failed checks in 10 minutes is passed, then further checks are limited with a clear message and a security-log entry is written. | `@owasp A07 AC-SEC-RWD01-X-07  (Further checks are limited with a clear message and a security-log entry is written)` | 1. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again.<br>2. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay).<br>3. Give an internal address, a link-local address and a redirecting address wherever the server would fetch a user-supplied address; stub a slow and a failing outside system.<br>4. Use a value after sign-out, after the idle time and after the longest time; send two refresh calls with one value at the same moment; read the cookie flags.<br>5. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; the second call has no second effect and returns the first result (or 409 where the story says so); an address not on the allow-list: 422 VALIDATION_FAILED, no outgoing call; a slow outside system: timeout inside the stated time, a clear error, no hang; sign-in and session rules hold: wrong or old values give one neutral answer, a lock shows `lockedUntil`, a used refresh value ends the session family; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-RWD01-006-S04 | AC-SEC-RWD01-X-17 (AC-US-RWD01-006-13): Given a response or log line for a coupon, redemption or credit, when it is produced, then it carries no phone number, loyalty identifier or full code beyond what the actor needs; a code in a log is masked. | `@owasp A02 AC-SEC-RWD01-X-17  (It carries no phone number, loyalty identifier or full code beyond what the actor needs)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value. | the plain value is found in no response, error body, log line or stored field; a masked or hashed form only; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-RWD01-006-S05 | AC-SEC-RWD01-X-20 (AC-US-RWD01-006-14): Given a suspended or offboarded tenant, when a coupon is presented or defined, then the call is refused with the standard message and nothing is changed. | `@owasp A01 AC-SEC-RWD01-X-20  (The call is refused with the standard message and nothing is changed)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as a dealer of tenant Demo Motors (D5), then as no dealer account in D3 yet (open point 5 of the test-data index): a Tenant Administrator token with the dealer scope set in the test with a body or query field naming another tenant or dealer: the field must be ignored. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-RWD01-006-S01 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D5 Dealers and QR codes, D2 Tenants | own: no dealer account in D3 yet (open point 5 of the test-data index): a Tenant Administrator token with the dealer scope set in the test; other tenant: a dealer of tenant Demo Motors (D5) | ST-RWD01-003-BE-06 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-RWD01-006-S02 | Jest unit | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D5 Dealers and QR codes | own: no dealer account in D3 yet (open point 5 of the test-data index): a Tenant Administrator token with the dealer scope set in the test | ST-RWD01-006-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-RWD01-006-S03 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D5 Dealers and QR codes | own: no dealer account in D3 yet (open point 5 of the test-data index): a Tenant Administrator token with the dealer scope set in the test | ST-RWD01-006-BE-06 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-RWD01-006-S04 | Jest unit | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D5 Dealers and QR codes | own: no dealer account in D3 yet (open point 5 of the test-data index): a Tenant Administrator token with the dealer scope set in the test | ST-RWD01-006-BE-08 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-RWD01-006-S05 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D5 Dealers and QR codes | own: no dealer account in D3 yet (open point 5 of the test-data index): a Tenant Administrator token with the dealer scope set in the test; other tenant: a dealer of tenant Demo Motors (D5) | ST-RWD01-006-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-RWD01-006 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | The call is refused with the standard message and nothing is changed | CouponCheckService.check | ST-RWD01-006-BE-04 | AC-SEC-RWD01-X-20 | TC-RWD01-006-S05 |
| A02 | It carries no phone number, loyalty identifier or full code beyond what the actor needs; a code in a log is masked | CouponCodeMasker.mask | ST-RWD01-006-BE-08 | AC-SEC-RWD01-X-17 | TC-RWD01-006-S04 |
| A04 | The coupon is refused and not treated as valid (safe on error) | CouponCheckService.check | ST-RWD01-006-BE-04 | AC-SEC-RWD01-X-06 | TC-RWD01-006-S02 |
| A07 | Further checks are limited with a clear message and a security-log entry is written | FailedCheckLimiter.assertWithin | ST-RWD01-006-BE-06 | AC-SEC-RWD01-X-07 | TC-RWD01-006-S03 |

### US-RWD01-007 Dealer staff redeem a coupon exactly once

Type BE | actor Dealer Staff | routes: TBD-RWD01-12 POST /api/admin/v1/rewards/coupons/redeem

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-RWD01-007-S01 | AC-SEC-RWD01-X-08 (AC-US-RWD01-007-05): Given a coupon, when two redemptions arrive at the same moment, then the coupon is locked so that only one succeeds; the loser is refused as already used. | `@owasp A04 AC-SEC-RWD01-X-08  (The coupon is locked so that only one succeeds)` | 1. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again.<br>2. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay). | past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-RWD01-007-S02 | AC-SEC-RWD01-X-11 (AC-US-RWD01-007-06): Given a coupon in any state, when a change that is not an allowed move (Valid to Redeemed or Expired) is requested, then it is refused. | `@owasp A04 AC-SEC-RWD01-X-11  (It is refused)` | 1. Request every status change that is not an allowed step from each status (every pair of the transition table). | the second call has no second effect and returns the first result (or 409 where the story says so); a change that is not an allowed step: 409 CONFLICT, nothing changed; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-RWD01-007-S03 | AC-SEC-RWD01-X-19 (AC-US-RWD01-007-07): Given a role or dealer assignment change for a staff member, when they make their next request, then the new rights apply and a deactivated staff member cannot redeem. | `@owasp A01 AC-SEC-RWD01-X-19  (The new rights apply and a deactivated staff member cannot redeem)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as hero-content (Content Owner) instead of no dealer account in D3 yet (open point 5 of the test-data index): a Tenant Administrator token with the dealer scope set in the test; the same call must be refused although the screen hides the button.<br>3. Call it as a dealer of tenant Demo Motors (D5), then as no dealer account in D3 yet (open point 5 of the test-data index): a Tenant Administrator token with the dealer scope set in the test with a body or query field naming another tenant or dealer: the field must be ignored. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-RWD01-007-S01 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D5 Dealers and QR codes | own: no dealer account in D3 yet (open point 5 of the test-data index): a Tenant Administrator token with the dealer scope set in the test | ST-RWD01-007-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-RWD01-007-S02 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D5 Dealers and QR codes | own: no dealer account in D3 yet (open point 5 of the test-data index): a Tenant Administrator token with the dealer scope set in the test | ST-RWD01-005-BE-05 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-RWD01-007-S03 | pytest API | D3 Staff accounts, D5 Dealers and QR codes, D2 Tenants | own: no dealer account in D3 yet (open point 5 of the test-data index): a Tenant Administrator token with the dealer scope set in the test; wrong role: hero-content (Content Owner); other tenant: a dealer of tenant Demo Motors (D5) | ST-RWD01-007-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-RWD01-007 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | The new rights apply and a deactivated staff member cannot redeem | CouponRedeemController.redeem | ST-RWD01-007-BE-01 | AC-SEC-RWD01-X-19 | TC-RWD01-007-S03 |
| A04 | The coupon is locked so that only one succeeds; the loser is refused as already used | CouponRedemptionService.redeem | ST-RWD01-007-BE-04 | AC-SEC-RWD01-X-08 | TC-RWD01-007-S01 |

### US-RWD01-008 Platform stores a points credit and shows its status

Type BE | actor Tenant Administrator | routes: TBD-RWD01-14 GET /api/admin/v1/rewards/credits

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-RWD01-008-S01 | AC-SEC-RWD01-X-10 (AC-US-RWD01-008-05): Given a tier grant, coupon issue and credit request, when one step fails, then none of them is kept; a tier is never granted without its coupon or credit request. | `@owasp A04 AC-SEC-RWD01-X-10  (None of them is kept)` | 1. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result (or 409 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-RWD01-008-S02 | AC-SEC-RWD01-X-17 (AC-US-RWD01-008-06): Given a response or log line for a credit, when it is produced, then it carries no phone number or loyalty identifier beyond what the actor needs. | `@owasp A02 AC-SEC-RWD01-X-17  (It carries no phone number, loyalty identifier or full code beyond what the actor needs)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value. | the plain value is found in no response, error body, log line or stored field; a masked or hashed form only; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-RWD01-008-S01 | pytest API | D3 Staff accounts, D2 Tenants | own: hero-admin | ST-RWD01-002-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-RWD01-008-S02 | Jest unit | D3 Staff accounts, D2 Tenants | own: hero-admin | ST-RWD01-006-BE-08 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-RWD01-008 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|

### US-RWD01-009 Platform retries a pending points credit without crediting twice

Type BE | actor Tenant Administrator | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-RWD01-009-S01 | AC-SEC-RWD01-X-09 (AC-US-RWD01-009-03): Given a points credit sent twice (retry, replay, queue repeat), when the second is handled, then no second credit is applied; the stored credit key makes the repeat harmless. | `@owasp A04 AC-SEC-RWD01-X-09  (No second credit is applied)` | 1. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result (or 409 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-RWD01-009-S02 | AC-SEC-RWD01-X-14 (AC-US-RWD01-009-04): Given a call to the loyalty system, when it is slow or down, then it times out, retries wait longer each time, and the platform stays available. | `@owasp A10 AC-SEC-RWD01-X-14  (It times out, retries wait longer each time, and the platform stays available)` | 1. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again.<br>2. Give an internal address, a link-local address and a redirecting address wherever the server would fetch a user-supplied address; stub a slow and a failing outside system. | past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; an address not on the allow-list: 422 VALIDATION_FAILED, no outgoing call; a slow outside system: timeout inside the stated time, a clear error, no hang; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-RWD01-009-S01 | pytest API | D3 Staff accounts, D2 Tenants, D4 Programme content, D6 Customers and progress states | own: hero-admin | ST-RWD01-009-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-RWD01-009-S02 | pytest API | D3 Staff accounts, D2 Tenants, D4 Programme content, D6 Customers and progress states | own: hero-admin | ST-RWD01-009-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-RWD01-009 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A04 | No second credit is applied; the stored credit key makes the repeat harmless | PointsCreditRetryService.sendOne | ST-RWD01-009-BE-01 | AC-SEC-RWD01-X-09 | TC-RWD01-009-S01 |
| A10 | It times out, retries wait longer each time, and the platform stays available | PointsCreditRetryService.runDue | ST-RWD01-009-BE-01 | AC-SEC-RWD01-X-14 | TC-RWD01-009-S02 |

### US-RWD01-010 Loyalty connector port with a first adapter and a signed callback

Type INT | actor Tenant Administrator | routes: TBD-RWD01-16 POST /api/public/v1/rewards/credits/callback

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-RWD01-010-S01 | AC-SEC-RWD01-X-15 (AC-US-RWD01-010-04): Given the loyalty connector address and keys, when the platform calls out, then only the address the Tenant Administrator or the platform provider configured is used and a user-typed address is never fetched; the keys are held outside the code and never appear in responses or logs. | `@owasp A10 AC-SEC-RWD01-X-15  (Only the address the Tenant Administrator or the platform provider configured is used and)` | 1. Give an internal address, a link-local address and a redirecting address wherever the server would fetch a user-supplied address; stub a slow and a failing outside system. | an address not on the allow-list: 422 VALIDATION_FAILED, no outgoing call; a slow outside system: timeout inside the stated time, a clear error, no hang; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-RWD01-010-S02 | AC-SEC-RWD01-X-16 (AC-US-RWD01-010-05): Given the loyalty system calls back to confirm a credit, when the call arrives without a valid signature or repeats an old one, then it is refused. | `@owasp A08 AC-SEC-RWD01-X-16  (It is refused)` | 1. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay).<br>2. Change one character of the signed value or payload; replay a valid one a second time. | the second call has no second effect and returns the first result (or 409 where the story says so); a changed or replayed value fails the signature check: 401 or 403 with the standard error; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-RWD01-010-S01 | pytest API | D3 Staff accounts, D2 Tenants, D1 Platform masters, D4 Programme content | own: hero-admin | ST-RWD01-010-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-RWD01-010-S02 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | own: hero-admin | ST-RWD01-010-BE-07 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-RWD01-010 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A08 | It is refused | CreditCallbackController.receive | ST-RWD01-010-BE-07 | AC-SEC-RWD01-X-16 | TC-RWD01-010-S02 |
| A10 | Only the address the Tenant Administrator or the platform provider configured is used and a user-typed address is never fetched; the keys are held outside the code and never appear in responses or logs | LoyaltyTargetResolver.targetFor | ST-RWD01-010-BE-04 | AC-SEC-RWD01-X-15 | TC-RWD01-010-S01 |

### US-RWD01-011 Reward events are written to the audit log

Type BE | actor Tenant Administrator | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-RWD01-011-S01 | AC-SEC-RWD01-X-18 (AC-US-RWD01-011-02): Given a tier, coupon, redemption or credit event, when it happens, then the audit log records it; a past entry cannot be changed or removed unnoticed. | `@owasp A09 AC-SEC-RWD01-X-18  (The audit log records it)` | 1. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | one audit or security-log record per event: who, what, when, tenant, reason; no secret or unmasked personal value; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: the event of the control (who, what, when, tenant). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-RWD01-011-S01 | pytest API | D3 Staff accounts, D2 Tenants | own: hero-admin | ST-RWD01-011-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-RWD01-011 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A09 | The audit log records it; a past entry cannot be changed or removed unnoticed | RewardAuditRecorder.record | ST-RWD01-011-BE-01 | AC-SEC-RWD01-X-18 | TC-RWD01-011-S01 |

### US-RWD01-012 Rewards access-control and isolation test pack

Type INT | actor QA engineer | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-RWD01-012-S01 | AC-SEC-RWD01-X-01 (AC-US-RWD01-012-01): Given a caller without the Tenant Administrator role, when they define a tier or tenant coupon, then it is refused and a security-log entry is written; a Dealer Administrator may define only dealer coupons, and only when the tenant allows it. | `@owasp A01 AC-SEC-RWD01-X-01  (It is refused and a security-log entry is written)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as hero-admin instead of pipeline or tool run (no user session); the same call must be refused although the screen hides the button.<br>3. Send a body or query field that names another tenant or dealer; the field must be ignored.<br>4. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-RWD01-012-S02 | AC-SEC-RWD01-X-02 (AC-US-RWD01-012-02): Given a signed-in user of tenant A, when they send an id of tenant B (tier, coupon definition, coupon, redemption), then the record is not returned or changed. | `@owasp A01 AC-SEC-RWD01-X-02  (The record is not returned or changed)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Send a body or query field that names another tenant or dealer; the field must be ignored.<br>3. Change one character of the signed value or payload; replay a valid one a second time. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); a changed or replayed value fails the signature check: 401 or 403 with the standard error; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-RWD01-012-S03 | AC-SEC-RWD01-X-03 (AC-US-RWD01-012-03): Given Dealer Staff of dealer D1, when they ask for a coupon or redemption record of dealer D2 or call a coupon definition route, then it is refused; staff can only check and redeem. | `@owasp A01 AC-SEC-RWD01-X-03  (It is refused; staff can only check and redeem)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Send a body or query field that names another tenant or dealer; the field must be ignored. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-RWD01-012-S04 | AC-SEC-RWD01-X-04 (AC-US-RWD01-012-04): Given a customer, when they change the customer id or coupon id in a request, then they cannot read or present another customer's coupon. | `@owasp A01 AC-SEC-RWD01-X-04  (They cannot read or present another customer's coupon)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Send a body or query field that names another tenant or dealer; the field must be ignored. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-RWD01-012-S05 | AC-SEC-RWD01-X-19 (AC-US-RWD01-012-05): Given a role or dealer assignment change for a staff member, when they make their next request, then the new rights apply and a deactivated staff member cannot redeem. | `@owasp A01 AC-SEC-RWD01-X-19  (The new rights apply and a deactivated staff member cannot redeem)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as hero-admin instead of pipeline or tool run (no user session); the same call must be refused although the screen hides the button.<br>3. Send a body or query field that names another tenant or dealer; the field must be ignored. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-RWD01-012-S06 | AC-SEC-RWD01-X-20 (AC-US-RWD01-012-06): Given a suspended or offboarded tenant, when a coupon is presented or defined, then the call is refused with the standard message and nothing is changed. | `@owasp A01 AC-SEC-RWD01-X-20  (The call is refused with the standard message and nothing is changed)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Send a body or query field that names another tenant or dealer; the field must be ignored. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-RWD01-012-S01 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D5 Dealers and QR codes | own: pipeline or tool run (no user session); wrong role: hero-admin | ST-RWD01-001-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-RWD01-012-S02 | pytest API | D3 Staff accounts, D2 Tenants, D5 Dealers and QR codes | own: pipeline or tool run (no user session) | ST-RWD01-001-BE-06 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-RWD01-012-S03 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D5 Dealers and QR codes | own: pipeline or tool run (no user session) | ST-RWD01-003-BE-06 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-RWD01-012-S04 | pytest API | D3 Staff accounts, D2 Tenants, D5 Dealers and QR codes, D6 Customers and progress states | own: pipeline or tool run (no user session) | ST-RWD01-005-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-RWD01-012-S05 | pytest API | D3 Staff accounts, D2 Tenants, D5 Dealers and QR codes | own: pipeline or tool run (no user session); wrong role: hero-admin | ST-RWD01-007-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-RWD01-012-S06 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D5 Dealers and QR codes | own: pipeline or tool run (no user session) | ST-RWD01-006-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-RWD01-012 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|

## 3. Controls with no case (N/A)

A control marked N/A in the baseline or in the LLD gets no case; the reason is kept so a reviewer can disagree.

| Code | Where marked | Control | Reason |
|---|---|---|---|
| A05 | LLD EPIC-RWD-01 | Settings and defaults | no new setting, header or error detail is introduced; headers, the standard error body and the production settings come from the platform (LLD-EPIC-PLT-01 slices 3, 11 and 14) |
| A06 | LLD EPIC-RWD-01 | Libraries and their versions | no library is added by this epic; coupon signing and random values use the platform classes and the dependency rules of LLD-EPIC-PLT-01 slice 15 |

OWASP codes claimed with a case: A01, A02, A03, A04, A07, A08, A09, A10. Codes marked N/A: A05, A06.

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

Routes of the epic: 12 HTTP routes owned, 4 internal (job or event, no HTTP route)

| Route | Method and path | Public | In the path | In the query | In the body | Header | Hostile strings sent |
|---|---|---|---|---|---|---|---|
| TBD-RWD01-01 | GET /api/admin/v1/rewards/tiers | no | an extra segment | a made-up parameter | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| TBD-RWD01-02 | PUT /api/admin/v1/rewards/tiers/{tier} | no | tier | a made-up parameter | rewardType, value, validityDays, fundingNote, otherDescription | Idempotency-Key | H1 to H6 in each place |
| TBD-RWD01-03 | EVENT internal: stage.completed -> RewardTierService.grant (no public route) | no | - | - | - | - | not an HTTP route: the message or job payload is checked by the unit test of its reader (H1 to H6) |
| TBD-RWD01-04 | GET /api/admin/v1/rewards/coupon-definitions | no | an extra segment | status, tier, sort, page, pageSize | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| TBD-RWD01-05 | POST /api/admin/v1/rewards/coupon-definitions | no | an extra segment | a made-up parameter | name, type, value, validityDays, limit, tier | Idempotency-Key | H1 to H6 in each place |
| TBD-RWD01-06 | PATCH /api/admin/v1/rewards/coupon-definitions/{definitionId} | no | definitionId | a made-up parameter | name, value, validityDays, limit, tier | Idempotency-Key | H1 to H6 in each place |
| TBD-RWD01-07 | POST /api/admin/v1/rewards/coupon-definitions/{definitionId}/deactivate | no | definitionId | a made-up parameter | a made-up field | Idempotency-Key | H1 to H6 in each place |
| TBD-RWD01-08 | EVENT internal: tier.granted -> CouponIssueService.issue (no public route) | no | - | - | - | - | not an HTTP route: the message or job payload is checked by the unit test of its reader (H1 to H6) |
| TBD-RWD01-09 | GET /api/customer/v1/rewards | no | an extra segment | a made-up parameter | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| TBD-RWD01-10 | GET /api/customer/v1/rewards/coupons | no | an extra segment | state, sort | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| TBD-RWD01-11 | POST /api/admin/v1/rewards/coupons/check | no | an extra segment | a made-up parameter | code | Idempotency-Key | H1 to H6 in each place |
| TBD-RWD01-12 | POST /api/admin/v1/rewards/coupons/redeem | no | an extra segment | a made-up parameter | code | Idempotency-Key | H1 to H6 in each place |
| TBD-RWD01-13 | EVENT internal: tier.granted (points) -> LoyaltyPort.queueCredit (no public route) | no | - | - | - | - | not an HTTP route: the message or job payload is checked by the unit test of its reader (H1 to H6) |
| TBD-RWD01-14 | GET /api/admin/v1/rewards/credits | no | an extra segment | status, page, pageSize | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| TBD-RWD01-15 | JOB internal: PointsCreditJob (worker, no public route) | no | - | - | - | - | not an HTTP route: the message or job payload is checked by the unit test of its reader (H1 to H6) |
| TBD-RWD01-16 | POST /api/public/v1/rewards/credits/callback | yes | an extra segment | a made-up parameter | creditKey, result | signature, timestamp | H1 to H6 in each place |

Company and tenant scope manifest: every route with an identifier in the path, the scope rule, and the case that proves the limit.

| Route | Identifier in the path | Scope rule | Proving case or reason |
|---|---|---|---|
| TBD-RWD01-02 PUT /api/admin/v1/rewards/tiers/{tier} | tier | Tenant filter from the token (row-level security); an id of another tenant answers as not found | TC-RWD01-001-S01 |
| TBD-RWD01-06 PATCH /api/admin/v1/rewards/coupon-definitions/{definitionId} | definitionId | Tenant filter from the token (row-level security); an id of another tenant answers as not found | TC-RWD01-003-S01 |
| TBD-RWD01-07 POST /api/admin/v1/rewards/coupon-definitions/{definitionId}/deactivate | definitionId | Tenant filter from the token (row-level security); an id of another tenant answers as not found | TC-RWD01-003-S01 |

## 5. Authentication status matrix

Not needed: the epic has no path that signs a user in, renews a session or sets a password. The authentication matrices are in the epics that have such paths (EPIC-STF-01, EPIC-CUS-01, EPIC-CUS-02).

## 6. Real-environment skips

A control that needs the real environment (headers behind the load balancer, certificates, container user, alarms, stored-data settings) runs there; outside it the test is skipped by name and the owner answers for it. Controls proved only by a build step run in the pipeline and are skipped by name outside it.

None: every case of the epic runs in the unit or integration run.

## 7. Sources and checks

Sources: the stories file of the epic (criteria, OWASP map, contracts), the trace file, the OWASP control table of the LLD, the secure-coding baseline, the test-data index, the contract files, the SUBTASKS documents. The functional document and the trace are not changed.

Checks run by the build: every S id of the trace appears once and no other id appears; every control row of the LLD for a story with a case is carried by a case; every OWASP code the LLD claims has a case or an N/A reason. Cases whose LLD row was matched by criterion only (not by story): 14; cases with no card in the LLD: 0.
