# Security test cases - EPIC-PLT-02 Platform foundation, rollout and monitoring (v0.1)

Colours: black text is stated; text marked (suggested) is a project suggestion for the team to confirm.

[TOC]

## 1. Purpose and how to read

This document gives, for every security case (letter S) of the epic, the criterion `AC-SEC`, the control the low-level design names, the internal OWASP tag, the abuse steps, the expected answer, the test layer, the data set and account, the sub-task card and where the case must run. The case ids are exactly the ids of the trace file of the epic; no id is added. It is generated from the stories file, the trace, the LLD control table, the test-data index, the baseline and the contracts; do not edit it by hand.

The OWASP codes (A01 to A10, 2021 list) are internal tags that trace each control to its test. This document is not an OWASP compliance claim, a certification or a penetration test (VAPT).

| Item | Value |
|---|---|
| Epic | EPIC-PLT-02 Platform foundation, rollout and monitoring |
| Security cases (S) | 15 in 8 stories |
| Cases by OWASP tag | A01 2, A02 1, A04 2, A05 4, A06 1, A08 1, A09 3, A10 1 |
| Cases by layer | pytest API 15 |
| Cases that need the real environment or the pipeline | 1 (named skips with owners in section 6) |
| Controls with no case (N/A in the LLD or the baseline) | 2 (reasons in section 3) |
| Routes in the sweep | 5 |
| Authentication status matrix | not needed: the epic has no sign-in, session renewal or password path |

Layers. pytest API: a call to the route of the test application. Jest unit: a unit test of a back-end class (hash, mask, signature, allow-list). Playwright and Vitest component: a screen test in a real browser, or a component test, for a front-end story. Pipeline scan, Configuration check and Review record: controls of the baseline that are proved by a build step, a setting or a written record.

Tag. Every automated test carries `// @owasp <A-code> <AC-SEC id>  (<control>)` so the OWASP check can trace it; the tag is shown in the third column.

## 2. Security cases by story

### US-PLT02-001 Load balancer and monitoring ask whether the program is running and ready

Type BE | actor Platform administrator | routes: API-HLT-01 GET /health/live, API-HLT-02 GET /health/ready

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-PLT02-001-S01 | AC-SEC-PLT02-X-04 (AC-US-PLT02-001-03): Given a probe (API-HLT-01 or API-HLT-02) or any failure, when the answer is sent, then it carries no stack, path, version or setting name and no tenant data. | `@owasp A05 AC-SEC-PLT02-X-04  (It carries no stack, path, version or setting name and no tenant data)` | 1. Read the response headers and the error body of a good call and of a forced error (a thrown error, an unknown route, a wrong method); send an origin that is not on the allow-list. | the project's header set is present, an unknown origin gets no allow header, an error body is the standard body with no stack or setting; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-PLT02-001-S02 | AC-SEC-PLT02-X-12 (AC-US-PLT02-001-04): Given an error inside a check such as the permission lookup or the database, when the request is handled, then it is refused (fail closed) and the readiness probe shows the problem. | `@owasp A04 AC-SEC-PLT02-X-12  (It is refused (fail closed) and the readiness probe shows the problem)` | 1. Call it as hero-admin (Tenant Administrator) instead of platform-admin; the same call must be refused although the screen hides the button.<br>2. Make the permission or token check fail on purpose (stub raises); the request must be refused, never allowed. | the second call has no second effect and returns the first result (or 409 where the story says so); a failing check refuses (401 or 403 or 503), it never allows; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-PLT02-001-S01 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases, D4 Programme content | own: platform-admin | ST-PLT02-001-BE-07 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-PLT02-001-S02 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases | own: platform-admin; wrong role: hero-admin (Tenant Administrator) | ST-PLT02-001-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-PLT02-001 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A04 | It is refused (fail closed) and the readiness probe shows the problem | ReadinessProbe.check | ST-PLT02-001-BE-03 | AC-SEC-PLT02-X-12 | TC-PLT02-001-S02 |
| A05 | It carries no stack, path, version or setting name and no tenant data | NotReadyException.toBody | ST-PLT02-001-BE-07 | AC-SEC-PLT02-X-04 | TC-PLT02-001-S01 |

### US-PLT02-003 Platform administrator puts a new tenant into service by configuration and content only

Type BE | actor Platform administrator | routes: TBD-PLT02-02 GET /api/admin/v1/platform/tenants/{tenantId}/readiness

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-PLT02-003-S01 | AC-SEC-PLT02-X-14 (AC-US-PLT02-003-05): Given a new tenant created by configuration, when its data and files are used, then the tenant filter, per-tenant file prefixes and per-tenant secrets apply from the first request. | `@owasp A01 AC-SEC-PLT02-X-14  (The tenant filter, per-tenant file prefixes and per-tenant secrets apply from the first)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Send a body or query field that names another tenant or dealer; the field must be ignored.<br>3. Replace `{tenantId}` in the path with an id of another tenant (D2 or D5) and with a made-up id. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-PLT02-003-S02 | AC-SEC-PLT02-X-15 (AC-US-PLT02-003-06): Given an administrator action on an environment, a deployment or a tenant creation, when it happens, then an audit entry records who, what, when and from where. | `@owasp A09 AC-SEC-PLT02-X-15  (An audit entry records who, what, when and from where)` | 1. Call it as hero-admin (Tenant Administrator) instead of platform-admin; the same call must be refused although the screen hides the button.<br>2. Send a body or query field that names another tenant or dealer; the field must be ignored.<br>3. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | one audit or security-log record per event: who, what, when, tenant, reason; no secret or unmasked personal value; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: the event of the control (who, what, when, tenant). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-PLT02-003-S01 | pytest API | D3 Staff accounts, D2 Tenants, D7 Limits and sign-in states | own: platform-admin | ST-PLT02-003-BE-12 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-PLT02-003-S02 | pytest API | D3 Staff accounts, D2 Tenants, D7 Limits and sign-in states | own: platform-admin; wrong role: hero-admin (Tenant Administrator) | ST-PLT02-003-BE-11 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-PLT02-003 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | The tenant filter, per-tenant file prefixes and per-tenant secrets apply from the first request | NewTenantIsolationProbe.assertSeparateData | ST-PLT02-003-BE-12 | AC-SEC-PLT02-X-14 | TC-PLT02-003-S01 |
| A09 | An audit entry records who, what, when and from where | RecordPlatformActionCommand.run | ST-PLT02-003-BE-11 | AC-SEC-PLT02-X-15 | TC-PLT02-003-S02 |

### US-PLT02-004 Operations build the same environments in the customer's AWS account

Type INT | actor Platform administrator | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-PLT02-004-S01 | AC-SEC-PLT02-X-02 (AC-US-PLT02-004-04): Given a production setting, when the repository, the images and the logs are searched, then no production secret or key is found; each environment reads its own settings and a service with a missing or invalid required setting refuses to start and names it. | `@owasp A05 AC-SEC-PLT02-X-02  (No production secret or key is found)` | 1. Read the response headers and the error body of a good call and of a forced error (a thrown error, an unknown route, a wrong method); send an origin that is not on the allow-list. | bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; the project's header set is present, an unknown origin gets no allow header, an error body is the standard body with no stack or setting; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-PLT02-004-S02 | AC-SEC-PLT02-X-03 (AC-US-PLT02-004-05): Given a running service, when its settings are read, then it does not run as the administrator user, holds only the cloud permissions it needs, and production has no debug or documentation endpoint and no default password. | `@owasp A05 AC-SEC-PLT02-X-03  (It does not run as the administrator user, holds only the cloud permissions it needs, and)` | 1. Read the response headers and the error body of a good call and of a forced error (a thrown error, an unknown route, a wrong method); send an origin that is not on the allow-list. | the project's header set is present, an unknown origin gets no allow header, an error body is the standard body with no stack or setting; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-PLT02-004-S03 | AC-SEC-PLT02-X-05 (AC-US-PLT02-004-06): Given a request over plain HTTP to the platform or the delivery network, when it arrives, then it is redirected or refused; storage, database and backups are encrypted at rest. | `@owasp A02 AC-SEC-PLT02-X-05  (It is redirected or refused)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value. | the plain value is found in no response, error body, log line or stored field; a masked or hashed form only; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-PLT02-004-S04 | AC-SEC-PLT02-X-07 (AC-US-PLT02-004-07): Given the deployment role used by the pipeline, when its rights are read, then it can change only the resources of the platform in the customer's account and not other parts of the account. | `@owasp A05 AC-SEC-PLT02-X-07  (It can change only the resources of the platform in the customer's account and not other)` | 1. Read the response headers and the error body of a good call and of a forced error (a thrown error, an unknown route, a wrong method); send an origin that is not on the allow-list. | the project's header set is present, an unknown origin gets no allow header, an error body is the standard body with no stack or setting; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-PLT02-004-S05 | AC-SEC-PLT02-X-11 (AC-US-PLT02-004-08): Given a request beyond the stated size, page size or rate (the rate rules of the firewall and the application), when it is sent, then it is refused or limited with the standard error and the limit headers. | `@owasp A04 AC-SEC-PLT02-X-11  (It is refused or limited with the standard error and the limit headers)` | 1. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again.<br>2. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line.<br>4. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay).<br>5. Read the response headers and the error body of a good call and of a forced error (a thrown error, an unknown route, a wrong method); send an origin that is not on the allow-list. | past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; bad value: 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 for a body over the size limit); markup, template and control text are stored and shown as plain text and nothing runs; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-PLT02-004-S01 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases, D6 Customers and progress states | own: platform-admin | ST-PLT02-004-IN-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-PLT02-004-S02 | pytest API | D3 Staff accounts, D2 Tenants, D6 Customers and progress states | own: platform-admin | ST-PLT02-004-IN-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-PLT02-004-S03 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases, D6 Customers and progress states | own: platform-admin | ST-PLT02-004-IN-05 | Real environment (test or staging) only. Outside it: named skip `needs-transport-security-and-headers-behind-the-load-balancer`, owner Delivery lead |
| TC-PLT02-004-S04 | pytest API | D3 Staff accounts, D2 Tenants, D6 Customers and progress states | own: platform-admin | ST-PLT02-004-IN-06 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-PLT02-004-S05 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states | own: platform-admin | ST-PLT02-004-IN-07 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-PLT02-004 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A02 | It is redirected or refused; storage, database and backups are encrypted at rest | TransportAndEncryption.enforce | ST-PLT02-004-IN-05 | AC-SEC-PLT02-X-05 | TC-PLT02-004-S03 |
| A04 | It is refused or limited with the standard error and the limit headers | EdgeRateRules.limitAtEdge | ST-PLT02-004-IN-07 | AC-SEC-PLT02-X-11 | TC-PLT02-004-S05 |
| A05 | No production secret or key is found; each environment reads its own settings and a service with a missing or invalid required setting refuses to start and names it | EnvironmentSecretsLayout.provision | ST-PLT02-004-IN-04 | AC-SEC-PLT02-X-02 | TC-PLT02-004-S01 |
| A05 | It does not run as the administrator user, holds only the cloud permissions it needs, and production has no debug or documentation endpoint and no default password | ServiceTaskSettings.runLeastRights | ST-PLT02-004-IN-03 | AC-SEC-PLT02-X-03 | TC-PLT02-004-S02 |
| A05 | It can change only the resources of the platform in the customer's account and not other parts of the account | DeploymentRole.limitRights | ST-PLT02-004-IN-06 | AC-SEC-PLT02-X-07 | TC-PLT02-004-S04 |

### US-PLT02-005 Operations deploy each release through the pipeline and put the previous release back if it fails

Type INT | actor Platform administrator | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-PLT02-005-S01 | AC-SEC-PLT02-X-01 (AC-US-PLT02-005-04): Given a person who is not a platform operator, when they try to change an environment, deploy a release or read production logs, then the access is refused and the attempt is logged. | `@owasp A01 AC-SEC-PLT02-X-01  (Only platform operators change an environment, deploy or read production logs)` | 1. Call the route with no session, then with an expired access value, then with a token whose signature was changed.<br>2. Call it as hero-admin (Tenant Administrator) instead of platform-admin; the same call must be refused although the screen hides the button.<br>3. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again. | No session: 401 UNAUTHORIZED; wrong role: 403 FORBIDDEN; another tenant or a forged id: 404 NOT_FOUND with no data of the other tenant (403 where the story says so); past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |
| TC-PLT02-005-S02 | AC-SEC-PLT02-X-06 (AC-US-PLT02-005-05): Given a release, when the pipeline runs, then the change was reviewed, known critical and high findings with a fix stop the build, the image is built by the pipeline only, and the production deployment needs the manual approval of the customer's release approver. | `@owasp A06 AC-SEC-PLT02-X-06  (The change was reviewed, known critical and high findings with a fix stop the build, the)` | 1. Run the dependency audit, the lock-file and component-list checks on a build with a planted known-vulnerable version. | the build fails on a known critical or high finding; lock file and component list are complete; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-PLT02-005-S01 | pytest API | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states | own: platform-admin; wrong role: hero-admin (Tenant Administrator) | ST-PLT02-005-IN-06 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-PLT02-005-S02 | pytest API | D3 Staff accounts, D2 Tenants, D6 Customers and progress states | own: platform-admin | ST-PLT02-005-IN-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-PLT02-005 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | Only platform operators change an environment, deploy or read production logs; other attempts are refused and logged | OperatorAccess.restrict | ST-PLT02-005-IN-06 | AC-SEC-PLT02-X-01 | TC-PLT02-005-S01 |
| A06 | The change was reviewed, known critical and high findings with a fix stop the build, the image is built by the pipeline only, and the production deployment needs the manual approval of the customer's release approver | ReleasePipeline.gate | ST-PLT02-005-IN-01 | AC-SEC-PLT02-X-06 | TC-PLT02-005-S02 |

### US-PLT02-008 Slow work and timed jobs run in the background and are safe to repeat

Type BE | actor Platform administrator | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-PLT02-008-S01 | AC-SEC-PLT02-X-10 (AC-US-PLT02-008-05): Given a queue message or a job input, when it is read, then only plain data is accepted, an old or foreign message is refused, and a message of tenant A never changes data of tenant B. | `@owasp A08 AC-SEC-PLT02-X-10  (Only plain data is accepted, an old or foreign message is refused, and a message of)` | 1. Change one character of the signed value or payload; replay a valid one a second time. | a changed or replayed value fails the signature check: 401 or 403 with the standard error; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-PLT02-008-S01 | pytest API | D3 Staff accounts, D2 Tenants, D8 Question-bank import files, D4 Programme content | own: platform-admin | ST-PLT02-008-BE-05 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-PLT02-008 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A08 | Only plain data is accepted, an old or foreign message is refused, and a message of tenant A never changes data of tenant B | MessageEnvelope.open | ST-PLT02-008-BE-05 | AC-SEC-PLT02-X-10 | TC-PLT02-008-S01 |

### US-PLT02-009 The assistant's speech and text-message providers fail without stopping the programme

Type INT | actor Customer | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-PLT02-009-S01 | AC-SEC-PLT02-X-13 (AC-US-PLT02-009-02): Given a request to a connected provider (speech, text message), when the provider is slow or fails, then the call times out, retries wait longer each time and stop after a stated number, and no internal detail reaches the customer. | `@owasp A10 AC-SEC-PLT02-X-13  (The call times out, retries wait longer each time and stop after a stated number, and no)` | 1. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again.<br>2. Give an internal address, a link-local address and a redirecting address wherever the server would fetch a user-supplied address; stub a slow and a failing outside system. | past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; an address not on the allow-list: 422 VALIDATION_FAILED, no outgoing call; a slow outside system: timeout inside the stated time, a clear error, no hang; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: a security-log entry for every refusal (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-PLT02-009-S01 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D1 Platform masters, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-PLT02-009-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-PLT02-009 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A10 | The call times out, retries wait longer each time and stop after a stated number, and no internal detail reaches the customer | ProviderCallPolicy.forTarget | ST-PLT02-009-BE-01 | AC-SEC-PLT02-X-13 | TC-PLT02-009-S01 |

### US-PLT02-010 Every service writes structured logs and metrics and an availability report is made

Type BE | actor Platform administrator | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-PLT02-010-S01 | AC-SEC-PLT02-X-08 (AC-US-PLT02-010-04): Given the logs of every service, when their settings are read, then they go to one store, cannot be changed by the services that write them, and are kept for the stated time (90 days). | `@owasp A09 AC-SEC-PLT02-X-08  (They go to one store, cannot be changed by the services that write them, and are kept for)` | 1. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | one audit or security-log record per event: who, what, when, tenant, reason; no secret or unmasked personal value; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: the event of the control (who, what, when, tenant). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-PLT02-010-S01 | pytest API | D3 Staff accounts, D2 Tenants | own: platform-admin | ST-PLT02-010-IN-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-PLT02-010 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A09 | They go to one store, cannot be changed by the services that write them, and are kept for the stated time (90 days) | EnvironmentLogStore.configure | ST-PLT02-010-IN-01 | AC-SEC-PLT02-X-08 | TC-PLT02-010-S01 |

### US-PLT02-011 Operations are alarmed to problems before customers feel them

Type INT | actor Platform administrator | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-PLT02-011-S01 | AC-SEC-PLT02-X-09 (AC-US-PLT02-011-02): Given repeated failures or a message in a dead-letter queue, when the threshold is passed, then an alert goes to the named owner in operations. | `@owasp A09 AC-SEC-PLT02-X-09  (An alert goes to the named owner in operations)` | 1. Repeat the call past the stated limit (numbers of the baseline section 7), then once more; wait out the window and call again.<br>2. Send the same action twice with the same Idempotency-Key and once with a new key (double click, retry, replay).<br>3. After the abuse call, read the audit log for the entry (who, what, when, tenant, reason) and check it holds no secret or personal value. | past the limit: 429 RATE_LIMITED (423 with `lockedUntil` for a lock), no statement about any account; the second call has no second effect and returns the first result (or 409 where the story says so); one audit or security-log record per event: who, what, when, tenant, reason; no secret or unmasked personal value; body is the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; nothing changed in the data; audit record: the event of the control (who, what, when, tenant). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-PLT02-011-S01 | pytest API | D3 Staff accounts, D2 Tenants, D6 Customers and progress states, D7 Limits and sign-in states | own: platform-admin | ST-PLT02-011-IN-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-PLT02-011 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A09 | An alert goes to the named owner in operations | AlertRouting.route | ST-PLT02-011-IN-02 | AC-SEC-PLT02-X-09 | TC-PLT02-011-S01 |

## 3. Controls with no case (N/A)

A control marked N/A in the baseline or in the LLD gets no case; the reason is kept so a reviewer can disagree.

| Code | Where marked | Control | Reason |
|---|---|---|---|
| A03 | LLD EPIC-PLT-02 | Untrusted input | no free text or file is read by this epic; the only values from a caller are tenantId and language, which the platform pipe validates |
| A07 | LLD EPIC-PLT-02 | Sign-in, session, passwords | no sign-in, session or password is built here; sign-in and sessions belong to EPIC-PLT-01 and the sign-in epics |

OWASP codes claimed with a case: A01, A02, A04, A05, A06, A08, A09, A10. Codes marked N/A: A03, A07.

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
| API-HLT-01 | GET /health/live | yes | an extra segment | a made-up parameter | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| API-HLT-02 | GET /health/ready | yes | an extra segment | a made-up parameter | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| TBD-PLT02-01 | GET /api/admin/v1/platform/go-live-check | no | an extra segment | tenantId, language | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| TBD-PLT02-02 | GET /api/admin/v1/platform/tenants/{tenantId}/readiness | no | tenantId | a made-up parameter | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| TBD-PLT02-03 | GET /api/admin/v1/platform/assistant-quality | no | an extra segment | month | none sent; a body is ignored or refused | - | H1 to H6 in each place |

Company and tenant scope manifest: every route with an identifier in the path, the scope rule, and the case that proves the limit.

| Route | Identifier in the path | Scope rule | Proving case or reason |
|---|---|---|---|
| TBD-PLT02-02 GET /api/admin/v1/platform/tenants/{tenantId}/readiness | tenantId | Platform route; the caller is a Platform Administrator and no tenant limit applies, but the role is checked | TC-PLT02-003-S01 |

## 5. Authentication status matrix

Not needed: the epic has no path that signs a user in, renews a session or sets a password. The authentication matrices are in the epics that have such paths (EPIC-STF-01, EPIC-CUS-01, EPIC-CUS-02).

## 6. Real-environment skips

A control that needs the real environment (headers behind the load balancer, certificates, container user, alarms, stored-data settings) runs there; outside it the test is skipped by name and the owner answers for it. Controls proved only by a build step run in the pipeline and are skipped by name outside it.

| Skip name | Needs | Owner | Cases |
|---|---|---|---|
| `needs-transport-security-and-headers-behind-the-load-balancer` | Transport security and headers behind the load balancer | Delivery lead | TC-PLT02-004-S03 |

## 7. Sources and checks

Sources: the stories file of the epic (criteria, OWASP map, contracts), the trace file, the OWASP control table of the LLD, the secure-coding baseline, the test-data index, the contract files, the SUBTASKS documents. The functional document and the trace are not changed.

Checks run by the build: every S id of the trace appears once and no other id appears; every control row of the LLD for a story with a case is carried by a case; every OWASP code the LLD claims has a case or an N/A reason. Cases whose LLD row was matched by criterion only (not by story): 0; cases with no card in the LLD: 0.
