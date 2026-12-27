# Security test cases - EPIC-INT-01 Public API, API keys and webhooks (v0.1)

Colours: black text is stated; text marked (suggested) is a project suggestion for the team to confirm.

[TOC]

## 1. Purpose and how to read

This document gives, for every security case (letter S) of the epic, the criterion `AC-SEC`, the control the low-level design names, the internal OWASP tag, the abuse steps, the expected answer, the test layer, the data set and account, the sub-task card and where the case must run. The case ids are exactly the ids of the trace file of the epic; no id is added. It is generated from the stories file, the trace, the LLD control table, the test-data index, the baseline and the contracts; do not edit it by hand.

The OWASP codes (A01 to A10, 2021 list) are internal tags that trace each control to its test. This document is not an OWASP compliance claim, a certification or a penetration test (VAPT).

| Item | Value |
|---|---|
| Epic | EPIC-INT-01 Public API, API keys and webhooks |
| Security cases (S) | 34 in 12 stories |
| Cases by OWASP tag | A01 5, A02 4, A03 4, A04 4, A05 4, A07 2, A08 3, A09 5, A10 3 |
| Cases by layer | Jest unit 3, pytest API 31 |
| Cases that need the real environment or the pipeline | 1 (named skips with owners in section 6) |
| Controls with no case (N/A in the LLD or the baseline) | 1 (reasons in section 3) |
| Routes in the sweep | 9 |
| Authentication status matrix | not needed: the epic has no sign-in, session renewal or password path |

Layers. pytest API: a call to the route of the test application. Jest unit: a unit test of a back-end class (hash, mask, signature, allow-list). Playwright and Vitest component: a screen test in a real browser, or a component test, for a front-end story. Pipeline scan, Configuration check and Review record: controls of the baseline that are proved by a build step, a setting or a written record.

Tag. Every automated test carries `// @owasp <A-code> <AC-SEC id>  (<control>)` so the OWASP check can trace it; the tag is shown in the third column.

## 2. Security cases by story

### US-INT01-001 Every screen function is a contract operation with one envelope and error body, and the public path stays closed (Phase 1)

Type BE | actor Developer of an outside system | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-INT01-001-S01 | AC-SEC-INT01-X-15 (AC-US-INT01-001-08): Given any failure, when the answer is sent, then it has the standard failure body without stack, query or library names. | `@owasp A05 AC-SEC-INT01-X-15  (Any failure gives the standard body without stack, query or library names)` | 1. Read the response headers and the error body of a good call and of a forced error (a thrown error, an unknown route, a wrong method); send an origin that is not on the allow-list. | the project's header set is present, an unknown origin gets no allow header, an error body is the standard body with no stack or setting; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-INT01-001-S01 | pytest API | D3 Staff accounts, D4 Programme content, D6 Customers and progress states | own: an API key of tenant Hero created in the test (no staff session) | ST-INT01-001-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-INT01-001 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A05 | Any failure gives the standard body without stack, query or library names | ErrorBodyContract.assertNoInternalDetail | ST-INT01-001-BE-02 | AC-SEC-INT01-X-15 | TC-INT01-001-S01 |

### US-INT01-002 The tenant of every call comes from the token or key, never from the request (Phase 1)

Type BE | actor Tenant Administrator | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-INT01-002-S01 | AC-SEC-INT01-X-01 (AC-US-INT01-002-04): Given a caller without a valid token or key, when they call a protected operation, then the call is refused with the standard error and a security entry is written. | `@owasp A01 AC-SEC-INT01-X-01  (Call without a valid token or key is refused with the standard error and a security entry)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-INT01-002-S02 | AC-SEC-INT01-X-02 (AC-US-INT01-002-05): Given a signed-in user or key of tenant A, when they change an id in the request to a record of tenant B, then nothing is returned or changed. | `@owasp A01 AC-SEC-INT01-X-02  (A tenant id in the request is ignored or refused)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as demo-admin, then as hero-admin with a body or query field naming another tenant or dealer: the field must be ignored.<br>3. Change one character of the signed value or payload; replay a valid one a second time. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); a changed or replayed value fails the signature check: 401 or 403 with the standard error; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-INT01-002-S01 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants | own: hero-admin | ST-INT01-002-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-INT01-002-S02 | pytest API | D3 Staff accounts, D2 Tenants | own: hero-admin; other tenant: demo-admin | ST-INT01-002-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-INT01-002 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | Call without a valid token or key is refused with the standard error and a security entry | TenantFromCredential.fix | ST-INT01-002-BE-01 | AC-SEC-INT01-X-01 | TC-INT01-002-S01 |
| A01 | A tenant id in the request is ignored or refused; another tenant's record is never returned or changed | IntegrationsTenancyProbe.crossTenantRead | ST-INT01-002-BE-02 | AC-SEC-INT01-X-02 | TC-INT01-002-S02 |

### US-INT01-003 Breaking changes only in a new version, with a support time and a notice (Phase 1)

Type BE | actor Developer of an outside system | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-INT01-003-S01 | AC-SEC-INT01-X-20 (AC-US-INT01-003-06): Given the build, when the contract check runs, then a change that removes or renames a field in a published version stops the build. | `@owasp A08 AC-SEC-INT01-X-20  (A change that removes or renames a field of a published version stops the build)` | 1. Change one character of the signed value or payload; replay a valid one a second time. | a changed or replayed value fails the signature check: 401 or 403 with the standard error; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-INT01-003-S01 | pytest API | D3 Staff accounts | own: an API key of tenant Hero created in the test (no staff session) | ST-INT01-003-IN-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-INT01-003 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A08 | A change that removes or renames a field of a published version stops the build | BreakingChangeCheck.run | ST-INT01-003-IN-01 | AC-SEC-INT01-X-20 | TC-INT01-003-S01 |

### US-INT01-004 Contract file and reference page are built from the code and are not served by production (Phase 1)

Type BE | actor Developer of an outside system | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-INT01-004-S01 | AC-SEC-INT01-X-13 (AC-US-INT01-004-04): Given production, when it is inspected, then it serves no interactive reference page or debug endpoint, and the contract file is the only description given. | `@owasp A05 AC-SEC-INT01-X-13  (Production serves no reference page or debug endpoint)` | 1. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>2. Read the response headers and the error body of a good call and of a forced error (a thrown error, an unknown route, a wrong method); send an origin that is not on the allow-list. | the project's header set is present, an unknown origin gets no allow header, an error body is the standard body with no stack or setting; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-INT01-004-S02 | AC-SEC-INT01-X-14 (AC-US-INT01-004-05): Given an origin that is not on the allow-list, when it calls the API from a browser, then the call is refused. | `@owasp A05 AC-SEC-INT01-X-14  (A browser call from an origin not on the allow-list is refused)` | 1. Give an internal address, a link-local address and a redirecting address wherever the server would fetch a user-supplied address; stub a slow and a failing outside system.<br>2. Read the response headers and the error body of a good call and of a forced error (a thrown error, an unknown route, a wrong method); send an origin that is not on the allow-list. | an address not on the allow-list: 422 VALIDATION_FAILED, no outgoing call; a slow outside system: timeout inside the stated time, a clear error, no hang; the project's header set is present, an unknown origin gets no allow header, an error body is the standard body with no stack or setting; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-INT01-004-S03 | AC-SEC-INT01-X-15 (AC-US-INT01-004-06): Given any failure, when the answer is sent, then it has the standard failure body without stack, query or library names. | `@owasp A05 AC-SEC-INT01-X-15  (Any failure gives the standard body without stack, query or library names)` | 1. Read the response headers and the error body of a good call and of a forced error (a thrown error, an unknown route, a wrong method); send an origin that is not on the allow-list. | the project's header set is present, an unknown origin gets no allow header, an error body is the standard body with no stack or setting; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-INT01-004-S01 | pytest API | D3 Staff accounts | own: an API key of tenant Hero created in the test (no staff session) | ST-INT01-004-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-INT01-004-S02 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases | own: an API key of tenant Hero created in the test (no staff session) | ST-INT01-004-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-INT01-004-S03 | pytest API | D3 Staff accounts, D4 Programme content | own: an API key of tenant Hero created in the test (no staff session) | ST-INT01-001-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-INT01-004 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A05 | Production serves no reference page or debug endpoint; the contract file is the only description | NoReferenceInProduction.assertNoPage | ST-INT01-004-BE-01 | AC-SEC-INT01-X-13 | TC-INT01-004-S01 |
| A05 | A browser call from an origin not on the allow-list is refused | OriginRefusedSpec.assertRefused | ST-INT01-004-BE-02 | AC-SEC-INT01-X-14 | TC-INT01-004-S02 |

### US-INT01-005 Tenant Administrator creates and lists API keys (Later phase)

Type BE | actor Tenant Administrator | routes: TBD-INT01-C01 POST /api/admin/v1/api-keys, TBD-INT01-C02 GET /api/admin/v1/api-keys

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-INT01-005-S01 | AC-SEC-INT01-X-03 (AC-US-INT01-005-05): Given a role that is not Tenant Administrator, when it calls key or webhook operations directly (even if a button is hidden), then the call is refused and logged. | `@owasp A01 AC-SEC-INT01-X-03  (Only a Tenant Administrator may call key or webhook operations)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as hero-content (Content Owner) instead of hero-admin; the same call must be refused although the screen hides the button.<br>3. Call it as demo-admin, then as hero-admin with a body or query field naming another tenant or dealer: the field must be ignored. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-INT01-005-S02 | AC-SEC-INT01-X-08 (AC-US-INT01-005-06): Given a key name, an address, an event name or any field, when it has a wrong type, length or format or hostile text, then it is refused with the standard error and treated as plain text. | `@owasp A03 AC-SEC-INT01-X-08  (Wrong type, length, format or hostile text in a name, address, event or field is refused)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line.<br>4. Give an internal address, a link-local address and a redirecting address wherever the server would fetch a user-supplied address; stub a slow and a failing outside system. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; an address not on the allow-list: 422 VALIDATION_FAILED, no outgoing call; a slow outside system: timeout inside the stated time, a clear error, no hang; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-INT01-005-S03 | AC-SEC-INT01-X-09 (AC-US-INT01-005-07): Given a sort or filter name on the key list or the event log that is not on the list, when it is sent, then it is refused. | `@owasp A03 AC-SEC-INT01-X-09  (A sort or filter name not on the list is refused)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-INT01-005-S04 | AC-SEC-INT01-X-10 (AC-US-INT01-005-08): Given a key creation or revoke sent twice (double click, retry), when the second arrives, then it has no second effect and no second key is made. | `@owasp A04 AC-SEC-INT01-X-10  (A key creation or revoke sent twice has no second effect)` | 1. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result (or 409 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-INT01-005-S05 | AC-SEC-INT01-X-21 (AC-US-INT01-005-09): Given key creation, key revoke, a change of allowed actions, and a webhook registration or removal, when they happen, then an entry with who, what, when and from where is written and cannot be changed afterwards. | `@owasp A09 AC-SEC-INT01-X-21  (Key create, revoke, change and webhook register or remove write an entry that cannot be)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value.<br>2. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | the plain value is found in no response, error body, log line or stored field; a masked or hashed form only; one audit or security-log record per event: who, what, when, tenant, reason; no secret or unmasked personal value; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: the event of the control (who, what, when, tenant). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-INT01-005-S01 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants | own: hero-admin; wrong role: hero-content (Content Owner); other tenant: demo-admin | ST-INT01-005-BE-08 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-INT01-005-S02 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants | own: hero-admin | ST-INT01-005-BE-09 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-INT01-005-S03 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants | own: hero-admin | ST-INT01-005-BE-06 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-INT01-005-S04 | pytest API | D3 Staff accounts, D2 Tenants | own: hero-admin | ST-INT01-005-BE-07 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-INT01-005-S05 | pytest API | D3 Staff accounts, D2 Tenants | own: hero-admin | ST-INT01-005-BE-07 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-INT01-005 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | Only a Tenant Administrator may call key or webhook operations; refusal logged even when a button is hidden | ApiKeyController.create | ST-INT01-005-BE-08 | AC-SEC-INT01-X-03 | TC-INT01-005-S01 |
| A03 | Wrong type, length, format or hostile text in a name, address, event or field is refused | CreateApiKeyDto.schema | ST-INT01-005-BE-09 | AC-SEC-INT01-X-08 | TC-INT01-005-S02 |
| A03 | A sort or filter name not on the list is refused | ApiKeyListFields.names | ST-INT01-005-BE-06 | AC-SEC-INT01-X-09 | TC-INT01-005-S03 |
| A04 | A key creation or revoke sent twice has no second effect | ApiKeyService.create | ST-INT01-005-BE-07 | AC-SEC-INT01-X-10 | TC-INT01-005-S04 |
| A09 | Key create, revoke, change and webhook register or remove write an entry that cannot be changed afterwards | ApiKeyService.create | ST-INT01-005-BE-07 | AC-SEC-INT01-X-21 | TC-INT01-005-S05 |

### US-INT01-006 Tenant Administrator revokes a key and changes its allowed actions (Later phase)

Type BE | actor Tenant Administrator | routes: TBD-INT01-C03 POST /api/admin/v1/api-keys/{keyId}/revoke, TBD-INT01-C04 PATCH /api/admin/v1/api-keys/{keyId}

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-INT01-006-S01 | AC-SEC-INT01-X-04 (AC-US-INT01-006-02): Given a key, when its actions are changed or it is revoked, then the new rights apply from the next call and the change is in the audit log with who and when. | `@owasp A01 AC-SEC-INT01-X-04  (Changed or revoked key rights apply from the next call)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as demo-admin, then as hero-admin with a body or query field naming another tenant or dealer: the field must be ignored.<br>3. Replace `{keyId}` in the path with an id of another tenant (D2 or D5) and with a made-up id.<br>4. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-INT01-006-S02 | AC-SEC-INT01-X-12 (AC-US-INT01-006-03): Given a key that is revoked or a version that is retired, when it is used, then it is refused and its status does not change back by a later request. | `@owasp A04 AC-SEC-INT01-X-12  (A revoked key or a retired version is refused and its status never goes back)` | 1. Call it as demo-admin, then as hero-admin with a body or query field naming another tenant or dealer: the field must be ignored.<br>2. Replace `{keyId}` in the path with an id of another tenant (D2 or D5) and with a made-up id.<br>3. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result (or 409 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-INT01-006-S03 | AC-SEC-INT01-X-21 (AC-US-INT01-006-04): Given key creation, key revoke, a change of allowed actions, and a webhook registration or removal, when they happen, then an entry with who, what, when and from where is written and cannot be changed afterwards. | `@owasp A09 AC-SEC-INT01-X-21  (Key create, revoke, change and webhook register or remove write an entry that cannot be)` | 1. Call it as demo-admin, then as hero-admin with a body or query field naming another tenant or dealer: the field must be ignored.<br>2. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value.<br>3. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | the plain value is found in no response, error body, log line or stored field; a masked or hashed form only; one audit or security-log record per event: who, what, when, tenant, reason; no secret or unmasked personal value; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: the event of the control (who, what, when, tenant). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-INT01-006-S01 | pytest API | D3 Staff accounts, D2 Tenants | own: hero-admin; other tenant: demo-admin | ST-INT01-006-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-INT01-006-S02 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants | own: hero-admin; other tenant: demo-admin | ST-INT01-006-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-INT01-006-S03 | pytest API | D3 Staff accounts, D2 Tenants | own: hero-admin; other tenant: demo-admin | ST-INT01-005-BE-07 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-INT01-006 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | Changed or revoked key rights apply from the next call; change in the audit log with who and when | ApiKeyLifecycleService.changeRights | ST-INT01-006-BE-02 | AC-SEC-INT01-X-04 | TC-INT01-006-S01 |
| A04 | A revoked key or a retired version is refused and its status never goes back | KeyStatusPolicy.assertChangeAllowed | ST-INT01-006-BE-01 | AC-SEC-INT01-X-12 | TC-INT01-006-S02 |

### US-INT01-007 Keys and webhook secrets are random, stored as hash or in the secrets store, and shown once (Later phase)

Type BE | actor Tenant Administrator | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-INT01-007-S01 | AC-SEC-INT01-X-05 (AC-US-INT01-007-03): Given a key or a webhook secret, when it is created, then it comes from the platform's secure random source, is long enough not to be guessed, and is not written to logs, responses after creation or test data. | `@owasp A02 AC-SEC-INT01-X-05  (Key and secret come from the secure random source and are long enough)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value. | the plain value is found in no response, error body, log line or stored field; a masked or hashed form only; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-INT01-007-S02 | AC-SEC-INT01-X-06 (AC-US-INT01-007-04): Given the stored form of a key, when it is read, then it is a one-way hash; the signing secret of a webhook is held in the secrets store and shown once only. | `@owasp A02 AC-SEC-INT01-X-06  (Key stored as a one-way hash)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value. | the plain value is found in no response, error body, log line or stored field; a masked or hashed form only; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-INT01-007-S03 | AC-SEC-INT01-X-07 (AC-US-INT01-007-05): Given a response that carries a new key or secret, when it is returned, then it tells browsers and proxies not to store it. | `@owasp A02 AC-SEC-INT01-X-07  (Answer that carries a new key or secret tells browsers and proxies not to store it)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value. | the plain value is found in no response, error body, log line or stored field; a masked or hashed form only; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-INT01-007-S04 | AC-SEC-INT01-X-22 (AC-US-INT01-007-06): Given the logs and the event log, when they are scanned, then no key, secret or personal value is present. | `@owasp A09 AC-SEC-INT01-X-22  (No key, secret or personal value in the logs or the event log)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value.<br>2. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | the plain value is found in no response, error body, log line or stored field; a masked or hashed form only; one audit or security-log record per event: who, what, when, tenant, reason; no secret or unmasked personal value; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: the event of the control (who, what, when, tenant). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-INT01-007-S01 | Jest unit | D3 Staff accounts, D2 Tenants | own: hero-admin | ST-INT01-007-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-INT01-007-S02 | Jest unit | D3 Staff accounts, D2 Tenants | own: hero-admin | ST-INT01-007-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-INT01-007-S03 | pytest API | D3 Staff accounts, D2 Tenants | own: hero-admin | ST-INT01-007-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-INT01-007-S04 | pytest API | D3 Staff accounts, D2 Tenants | own: hero-admin | ST-INT01-012-BE-05 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-INT01-007 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A02 | Key and secret come from the secure random source and are long enough | KeySecretMaker.makeKey | ST-INT01-007-BE-01 | AC-SEC-INT01-X-05 | TC-INT01-007-S01 |
| A02 | Key stored as a one-way hash; webhook signing secret in the secrets store, shown once | WebhookSecretService.create | ST-INT01-007-BE-02 | AC-SEC-INT01-X-06 | TC-INT01-007-S02 |
| A02 | Answer that carries a new key or secret tells browsers and proxies not to store it | ShownOnceSpec.assertNoStoreHeader | ST-INT01-007-BE-03 | AC-SEC-INT01-X-07 | TC-INT01-007-S03 |

### US-INT01-008 A call with a key is checked for tenant, allowed action and call rate, and is counted (Later phase)

Type BE | actor Developer of an outside system | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-INT01-008-S01 | AC-SEC-INT01-X-11 (AC-US-INT01-008-04): Given calls above the rate limit of a key, a page size above the maximum, or a request above the size limit, when they are sent, then they are refused or limited with the standard error. | `@owasp A04 AC-SEC-INT01-X-11  (Calls above the key's rate, page size above the maximum or a request above the size limit)` | 1. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again.<br>2. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>3. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay). | past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-INT01-008-S02 | AC-SEC-INT01-X-16 (AC-US-INT01-008-05): Given an outside call with an expired, revoked or unknown key, when it is made, then the answer does not say which of the three it is. | `@owasp A07 AC-SEC-INT01-X-16  (An expired, revoked or unknown key gets one answer that does not say which)` | 1. Use a value after sign-out, after the idle time and after the longest time; send two refresh calls with one value at the same moment; read the cookie flags.<br>2. Fail the sign-in step the stated number of times, then use the right value; check the lock, the answer wording and the delay. | sign-in and session rules hold: wrong or old values give one neutral answer, a lock shows `lockedUntil`, a used refresh value ends the session family; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-INT01-008-S03 | AC-SEC-INT01-X-17 (AC-US-INT01-008-06): Given many failed calls with wrong keys from one source, when the limit is passed, then further calls from it are limited and an alert is raised. | `@owasp A07 AC-SEC-INT01-X-17  (Many failed keys from one source are limited and raise an alert)` | 1. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again. | past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; sign-in and session rules hold: wrong or old values give one neutral answer, a lock shows `lockedUntil`, a used refresh value ends the session family; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-INT01-008-S01 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D2 Tenants | own: an API key of tenant Hero created in the test (no staff session) | ST-INT01-008-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-INT01-008-S02 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D2 Tenants | own: an API key of tenant Hero created in the test (no staff session) | ST-INT01-008-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-INT01-008-S03 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D2 Tenants | own: an API key of tenant Hero created in the test (no staff session) | ST-INT01-008-BE-05 | Real environment (test or staging) only. Outside it: named skip `needs-alarms-log-store-and-retention`, owner Delivery lead |

Controls the LLD lists for US-INT01-008 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A04 | Calls above the key's rate, page size above the maximum or a request above the size limit are refused or limited | KeyRateLimiter.hit | ST-INT01-008-BE-03 | AC-SEC-INT01-X-11 | TC-INT01-008-S01 |
| A07 | An expired, revoked or unknown key gets one answer that does not say which | ApiKeyAuthService.authenticate | ST-INT01-008-BE-02 | AC-SEC-INT01-X-16 | TC-INT01-008-S02 |
| A07 | Many failed keys from one source are limited and raise an alert | FailedKeyWatch.recordFailure | ST-INT01-008-BE-05 | AC-SEC-INT01-X-17 | TC-INT01-008-S03 |

### US-INT01-009 Tenant Administrator reads the use of a key and sets its call rate (Later phase)

Type BE | actor Tenant Administrator | routes: TBD-INT01-C05 GET /api/admin/v1/api-keys/{keyId}/usage

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-INT01-009-S01 | AC-SEC-INT01-X-11 (AC-US-INT01-009-03): Given calls above the rate limit of a key, a page size above the maximum, or a request above the size limit, when they are sent, then they are refused or limited with the standard error. | `@owasp A04 AC-SEC-INT01-X-11  (Calls above the key's rate, page size above the maximum or a request above the size limit)` | 1. Call it as demo-admin, then as hero-admin with a body or query field naming another tenant or dealer: the field must be ignored.<br>2. Replace `{keyId}` in the path with an id of another tenant (D2 or D5) and with a made-up id.<br>3. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again.<br>4. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>5. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay). | past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-INT01-009-S01 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D2 Tenants | own: hero-admin; other tenant: demo-admin | ST-INT01-008-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-INT01-009 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|

### US-INT01-010 Tenant Administrator registers web addresses and chooses events (Later phase)

Type BE | actor Tenant Administrator | routes: TBD-INT01-C06 POST /api/admin/v1/webhooks, TBD-INT01-C07 GET /api/admin/v1/webhooks, TBD-INT01-C08 DELETE /api/admin/v1/webhooks/{webhookId}

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-INT01-010-S01 | AC-SEC-INT01-X-03 (AC-US-INT01-010-04): Given a role that is not Tenant Administrator, when it calls key or webhook operations directly (even if a button is hidden), then the call is refused and logged. | `@owasp A01 AC-SEC-INT01-X-03  (Only a Tenant Administrator may call key or webhook operations)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as hero-content (Content Owner) instead of hero-admin; the same call must be refused although the screen hides the button.<br>3. Call it as demo-admin, then as hero-admin with a body or query field naming another tenant or dealer: the field must be ignored.<br>4. Replace `{webhookId}` in the path with an id of another tenant (D2 or D5) and with a made-up id. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-INT01-010-S02 | AC-SEC-INT01-X-06 (AC-US-INT01-010-05): Given the stored form of a key, when it is read, then it is a one-way hash; the signing secret of a webhook is held in the secrets store and shown once only. | `@owasp A02 AC-SEC-INT01-X-06  (Key stored as a one-way hash)` | 1. Call it as demo-admin, then as hero-admin with a body or query field naming another tenant or dealer: the field must be ignored.<br>2. Replace `{webhookId}` in the path with an id of another tenant (D2 or D5) and with a made-up id.<br>3. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value. | the plain value is found in no response, error body, log line or stored field; a masked or hashed form only; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-INT01-010-S03 | AC-SEC-INT01-X-08 (AC-US-INT01-010-06): Given a key name, an address, an event name or any field, when it has a wrong type, length or format or hostile text, then it is refused with the standard error and treated as plain text. | `@owasp A03 AC-SEC-INT01-X-08  (Wrong type, length, format or hostile text in a name, address, event or field is refused)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line.<br>4. Give an internal address, a link-local address and a redirecting address wherever the server would fetch a user-supplied address; stub a slow and a failing outside system. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; an address not on the allow-list: 422 VALIDATION_FAILED, no outgoing call; a slow outside system: timeout inside the stated time, a clear error, no hang; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-INT01-010-S04 | AC-SEC-INT01-X-21 (AC-US-INT01-010-07): Given key creation, key revoke, a change of allowed actions, and a webhook registration or removal, when they happen, then an entry with who, what, when and from where is written and cannot be changed afterwards. | `@owasp A09 AC-SEC-INT01-X-21  (Key create, revoke, change and webhook register or remove write an entry that cannot be)` | 1. Call it as demo-admin, then as hero-admin with a body or query field naming another tenant or dealer: the field must be ignored.<br>2. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value.<br>3. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | the plain value is found in no response, error body, log line or stored field; a masked or hashed form only; one audit or security-log record per event: who, what, when, tenant, reason; no secret or unmasked personal value; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: the event of the control (who, what, when, tenant). |
| TC-INT01-010-S05 | AC-SEC-INT01-X-23 (AC-US-INT01-010-08): Given a web address supplied by a Tenant Administrator, when the server would send a message to it, then it is refused unless it is a secure public address; internal and private network addresses are refused at registration and at sending, and the platform follows no redirect to such an address. | `@owasp A10 AC-SEC-INT01-X-23  (A tenant-given address is refused unless it is a secure public address, at registration)` | 1. Give an internal address, a link-local address and a redirecting address wherever the server would fetch a user-supplied address; stub a slow and a failing outside system. | an address not on the allow-list: 422 VALIDATION_FAILED, no outgoing call; a slow outside system: timeout inside the stated time, a clear error, no hang; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-INT01-010-S01 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | own: hero-admin; wrong role: hero-content (Content Owner); other tenant: demo-admin | ST-INT01-005-BE-08 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-INT01-010-S02 | Jest unit | D3 Staff accounts, D2 Tenants, D4 Programme content, D6 Customers and progress states | own: hero-admin; other tenant: demo-admin | ST-INT01-007-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-INT01-010-S03 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | own: hero-admin | ST-INT01-005-BE-09 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-INT01-010-S04 | pytest API | D3 Staff accounts, D2 Tenants, D4 Programme content, D6 Customers and progress states | own: hero-admin; other tenant: demo-admin | ST-INT01-005-BE-07 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-INT01-010-S05 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | own: hero-admin | ST-INT01-010-BE-05 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-INT01-010 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A10 | A tenant-given address is refused unless it is a secure public address, at registration and at sending | TenantAddressPolicy.assertPublicHttps | ST-INT01-010-BE-05 | AC-SEC-INT01-X-23 | TC-INT01-010-S05 |

### US-INT01-011 Platform sends signed event messages from a queue and retries them (Later phase)

Type INT | actor Tenant Administrator | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-INT01-011-S01 | AC-SEC-INT01-X-18 (AC-US-INT01-011-07): Given an event message, when it is made, then it is signed with a time stamp, and the platform's own check of incoming signed calls (for example from a provider) refuses a wrong, changed or old signature. | `@owasp A08 AC-SEC-INT01-X-18  (Event messages signed with a time stamp)` | 1. Change one character of the signed value or payload; replay a valid one a second time. | a changed or replayed value fails the signature check: 401 or 403 with the standard error; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-INT01-011-S02 | AC-SEC-INT01-X-19 (AC-US-INT01-011-08): Given a queue message for a webhook, when it is read by the worker, then only plain data is accepted and the message of one tenant is never sent to an address of another tenant. | `@owasp A08 AC-SEC-INT01-X-19  (Only plain data is read from the queue)` | 1. Give an internal address, a link-local address and a redirecting address wherever the server would fetch a user-supplied address; stub a slow and a failing outside system.<br>2. Change one character of the signed value or payload; replay a valid one a second time. | an address not on the allow-list: 422 VALIDATION_FAILED, no outgoing call; a slow outside system: timeout inside the stated time, a clear error, no hang; a changed or replayed value fails the signature check: 401 or 403 with the standard error; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-INT01-011-S03 | AC-SEC-INT01-X-23 (AC-US-INT01-011-09): Given a web address supplied by a Tenant Administrator, when the server would send a message to it, then it is refused unless it is a secure public address; internal and private network addresses are refused at registration and at sending, and the platform follows no redirect to such an address. | `@owasp A10 AC-SEC-INT01-X-23  (A tenant-given address is refused unless it is a secure public address, at registration)` | 1. Give an internal address, a link-local address and a redirecting address wherever the server would fetch a user-supplied address; stub a slow and a failing outside system. | an address not on the allow-list: 422 VALIDATION_FAILED, no outgoing call; a slow outside system: timeout inside the stated time, a clear error, no hang; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-INT01-011-S04 | AC-SEC-INT01-X-24 (AC-US-INT01-011-10): Given a slow or failing receiver, when the platform calls it, then the call times out, retries wait longer each time and stop after a stated number, and no internal detail is put in the log shown to the tenant. | `@owasp A10 AC-SEC-INT01-X-24  (Slow or failing receiver: time limit, longer waits, stop after a stated number, no)` | 1. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again.<br>2. Give an internal address, a link-local address and a redirecting address wherever the server would fetch a user-supplied address; stub a slow and a failing outside system. | past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; an address not on the allow-list: 422 VALIDATION_FAILED, no outgoing call; a slow outside system: timeout inside the stated time, a clear error, no hang; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-INT01-011-S01 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D1 Platform masters | own: hero-admin | ST-INT01-011-BE-05 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-INT01-011-S02 | pytest API | D3 Staff accounts, D2 Tenants, D6 Customers and progress states | own: hero-admin | ST-INT01-011-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-INT01-011-S03 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D6 Customers and progress states | own: hero-admin | ST-INT01-010-BE-05 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-INT01-011-S04 | pytest API | D3 Staff accounts, D2 Tenants, D6 Customers and progress states, D7 Limits and sign-in states | own: hero-admin | ST-INT01-011-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-INT01-011 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A08 | Event messages signed with a time stamp; inbound signed calls with a wrong, changed or old signature are refused | WebhookSigner.sign | ST-INT01-011-BE-05 | AC-SEC-INT01-X-18 | TC-INT01-011-S01 |
| A08 | Only plain data is read from the queue; a message of one tenant never goes to an address of another | WebhookSendProcessor.handle | ST-INT01-011-BE-03 | AC-SEC-INT01-X-19 | TC-INT01-011-S02 |
| A10 | Slow or failing receiver: time limit, longer waits, stop after a stated number, no internal detail in the tenant's log | WebhookDispatcher.send | ST-INT01-011-BE-04 | AC-SEC-INT01-X-24 | TC-INT01-011-S04 |

### US-INT01-012 Tenant Administrator reads the log of the event messages sent (Later phase)

Type BE | actor Tenant Administrator | routes: TBD-INT01-C09 GET /api/admin/v1/webhooks/deliveries

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-INT01-012-S01 | AC-SEC-INT01-X-09 (AC-US-INT01-012-04): Given a sort or filter name on the key list or the event log that is not on the list, when it is sent, then it is refused. | `@owasp A03 AC-SEC-INT01-X-09  (A sort or filter name not on the list is refused)` | 1. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-INT01-012-S02 | AC-SEC-INT01-X-22 (AC-US-INT01-012-05): Given the logs and the event log, when they are scanned, then no key, secret or personal value is present. | `@owasp A09 AC-SEC-INT01-X-22  (No key, secret or personal value in the logs or the event log)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value.<br>2. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | the plain value is found in no response, error body, log line or stored field; a masked or hashed form only; one audit or security-log record per event: who, what, when, tenant, reason; no secret or unmasked personal value; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: the event of the control (who, what, when, tenant). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-INT01-012-S01 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | own: hero-admin | ST-INT01-005-BE-06 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-INT01-012-S02 | pytest API | D3 Staff accounts, D2 Tenants, D4 Programme content | own: hero-admin | ST-INT01-012-BE-05 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-INT01-012 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A09 | No key, secret or personal value in the logs or the event log | SafeErrorText.clean | ST-INT01-012-BE-05 | AC-SEC-INT01-X-22 | TC-INT01-012-S02 |

## 3. Controls with no case (N/A)

A control marked N/A in the baseline or in the LLD gets no case; the reason is kept so a reviewer can disagree.

| Code | Where marked | Control | Reason |
|---|---|---|---|
| A06 | LLD EPIC-INT-01 | Libraries and versions | this epic has no criterion of its own for libraries; the dependency audit, the locked versions and the component list are the platform gates of LLD-EPIC-PLT-01 (slice 15). The only new tools are the contract scripts, which use libraries already under the same gates. |

OWASP codes claimed with a case: A01, A02, A03, A04, A05, A07, A08, A09, A10. Codes marked N/A: A06.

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

Routes of the epic: 9 HTTP routes owned

| Route | Method and path | Public | In the path | In the query | In the body | Header | Hostile strings sent |
|---|---|---|---|---|---|---|---|
| TBD-INT01-C01 | POST /api/admin/v1/api-keys | no | an extra segment | a made-up parameter | name, allowedActions, ratePerMinute | Idempotency-Key | H1 to H6 in each place |
| TBD-INT01-C02 | GET /api/admin/v1/api-keys | no | an extra segment | page, pageSize, sort, status | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| TBD-INT01-C03 | POST /api/admin/v1/api-keys/{keyId}/revoke | no | keyId | a made-up parameter | a made-up field | Idempotency-Key | H1 to H6 in each place |
| TBD-INT01-C04 | PATCH /api/admin/v1/api-keys/{keyId} | no | keyId | a made-up parameter | allowedActions, ratePerMinute | Idempotency-Key | H1 to H6 in each place |
| TBD-INT01-C05 | GET /api/admin/v1/api-keys/{keyId}/usage | no | keyId | from, to | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| TBD-INT01-C06 | POST /api/admin/v1/webhooks | no | an extra segment | a made-up parameter | address, events | Idempotency-Key | H1 to H6 in each place |
| TBD-INT01-C07 | GET /api/admin/v1/webhooks | no | an extra segment | page, pageSize | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| TBD-INT01-C08 | DELETE /api/admin/v1/webhooks/{webhookId} | no | webhookId | a made-up parameter | none sent; a body is ignored or refused | Idempotency-Key | H1 to H6 in each place |
| TBD-INT01-C09 | GET /api/admin/v1/webhooks/deliveries | no | an extra segment | state, from, to, sort, page, pageSize | none sent; a body is ignored or refused | - | H1 to H6 in each place |

Company and tenant scope manifest: every route with an identifier in the path, the scope rule, and the case that proves the limit.

| Route | Identifier in the path | Scope rule | Proving case or reason |
|---|---|---|---|
| TBD-INT01-C03 POST /api/admin/v1/api-keys/{keyId}/revoke | keyId | Tenant filter from the token (row-level security); an id of another tenant answers as not found | TC-INT01-006-S01 |
| TBD-INT01-C04 PATCH /api/admin/v1/api-keys/{keyId} | keyId | Tenant filter from the token (row-level security); an id of another tenant answers as not found | TC-INT01-006-S01 |
| TBD-INT01-C05 GET /api/admin/v1/api-keys/{keyId}/usage | keyId | Tenant filter from the token (row-level security); an id of another tenant answers as not found | no case names this route: reason to be given by the owner (listed in the weak spots of the project coverage page) |
| TBD-INT01-C08 DELETE /api/admin/v1/webhooks/{webhookId} | webhookId | Tenant filter from the token (row-level security); an id of another tenant answers as not found | TC-INT01-010-S01 |

## 5. Authentication status matrix

Not needed: the epic has no path that signs a user in, renews a session or sets a password. The authentication matrices are in the epics that have such paths (EPIC-STF-01, EPIC-CUS-01, EPIC-CUS-02).

## 6. Real-environment skips

A control that needs the real environment (headers behind the load balancer, certificates, container user, alarms, stored-data settings) runs there; outside it the test is skipped by name and the owner answers for it. Controls proved only by a build step run in the pipeline and are skipped by name outside it.

| Skip name | Needs | Owner | Cases |
|---|---|---|---|
| `needs-alarms-log-store-and-retention` | Alarms, log store and retention | Delivery lead | TC-INT01-008-S03 |

## 7. Sources and checks

Sources: the stories file of the epic (criteria, OWASP map, contracts), the trace file, the OWASP control table of the LLD, the secure-coding baseline, the test-data index, the contract files, the SUBTASKS documents. The functional document and the trace are not changed.

Checks run by the build: every S id of the trace appears once and no other id appears; every control row of the LLD for a story with a case is carried by a case; every OWASP code the LLD claims has a case or an N/A reason. Cases whose LLD row was matched by criterion only (not by story): 10; cases with no card in the LLD: 0.
