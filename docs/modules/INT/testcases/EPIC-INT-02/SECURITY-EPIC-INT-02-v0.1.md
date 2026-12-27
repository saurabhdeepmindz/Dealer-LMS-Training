# Security test cases - EPIC-INT-02 Connector framework and customer ID file import (v0.1)

Colours: black text is stated; text marked (suggested) is a project suggestion for the team to confirm.

[TOC]

## 1. Purpose and how to read

This document gives, for every security case (letter S) of the epic, the criterion `AC-SEC`, the control the low-level design names, the internal OWASP tag, the abuse steps, the expected answer, the test layer, the data set and account, the sub-task card and where the case must run. The case ids are exactly the ids of the trace file of the epic; no id is added. It is generated from the stories file, the trace, the LLD control table, the test-data index, the baseline and the contracts; do not edit it by hand.

The OWASP codes (A01 to A10, 2021 list) are internal tags that trace each control to its test. This document is not an OWASP compliance claim, a certification or a penetration test (VAPT).

| Item | Value |
|---|---|
| Epic | EPIC-INT-02 Connector framework and customer ID file import |
| Security cases (S) | 45 in 11 stories |
| Cases by OWASP tag | A01 7, A02 6, A03 6, A04 12, A07 1, A08 2, A09 7, A10 4 |
| Cases by layer | Jest unit 3, pytest API 42 |
| Cases that need the real environment or the pipeline | 1 (named skips with owners in section 6) |
| Controls with no case (N/A in the LLD or the baseline) | 2 (reasons in section 3) |
| Routes in the sweep | 9 |
| Authentication status matrix | not needed: the epic has no sign-in, session renewal or password path |

Layers. pytest API: a call to the route of the test application. Jest unit: a unit test of a back-end class (hash, mask, signature, allow-list). Playwright and Vitest component: a screen test in a real browser, or a component test, for a front-end story. Pipeline scan, Configuration check and Review record: controls of the baseline that are proved by a build step, a setting or a written record.

Tag. Every automated test carries `// @owasp <A-code> <AC-SEC id>  (<control>)` so the OWASP check can trace it; the tag is shown in the third column.

## 2. Security cases by story

### US-INT02-001 Platform defines one standard connector per kind and uses the tenant's chosen one (MVP: text message, speech and answer)

Type BE | actor Platform Administrator | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-INT02-001-S01 | AC-SEC-INT02-X-20 (AC-US-INT02-001-07): Given a check inside a connector or import guard fails (permission lookup or token check), when the request is handled, then it is refused and never allowed. | `@owasp A04 AC-SEC-INT02-X-20  (A failed check inside a connector or import guard means refuse)` | 1. Request every change of status that is not an allowed step, from each status.<br>2. Force a failure in the second step of the action (stub raises) and in the permission check. | 409 CONFLICT, nothing changed; the whole action is undone or refused; a failing check refuses, never allows; no cache, mail or queue effect before the commit; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-INT02-001-S01 | pytest API | D3 Staff accounts, D2 Tenants, D8 Question-bank import files, D4 Programme content | own: platform-admin | ST-INT02-001-BE-06 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-INT02-001 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A04 | A failed check inside a connector or import guard means refuse | ConnectorFactory.forTenant | ST-INT02-001-BE-06 | AC-SEC-INT02-X-20 | TC-INT02-001-S01 |

### US-INT02-002 Tenant Administrator reads the providers and the connector settings, secrets masked

Type BE | actor Tenant Administrator | routes: TBD-INT02-C01 GET /api/admin/v1/settings/connectors/providers, TBD-INT02-C02 GET /api/admin/v1/settings/connectors

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-INT02-002-S01 | AC-SEC-INT02-X-01 (AC-US-INT02-002-02): Given a caller who is not a Tenant Administrator (or Platform Administrator where agreed) of the tenant, when they call any operation to read or change connectors, test a connection, send a customer file, or read an import result or history, then the call is refused with the standard error and a security-log entry is written. | `@owasp A01 AC-SEC-INT02-X-01  (Only the Tenant Administrator of the tenant may read or change connectors)` | 1. Call it as hero-content (Content Owner) instead of hero-admin; call the action directly although the screen hides the button. | 403 FORBIDDEN and a security-log entry; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-INT02-002-S02 | AC-SEC-INT02-X-02 (AC-US-INT02-002-03): Given a Tenant Administrator of tenant A, when they change an ID in the request to a connector setting, an import, a layout or a customer of tenant B, then nothing of tenant B is returned or changed, and the import writes customers only to tenant A. | `@owasp A01 AC-SEC-INT02-X-02  (A setting, import, layout or customer of another tenant is never returned or changed)` | 1. Call it as hero-content (Content Owner) instead of hero-admin; call the action directly although the screen hides the button. | 403 FORBIDDEN and a security-log entry; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-INT02-002-S03 | AC-SEC-INT02-X-04 (AC-US-INT02-002-04): Given the role or permission of a Tenant Administrator is changed, when they make their next request to connectors or imports, then the new rights apply at once. | `@owasp A01 AC-SEC-INT02-X-04  (New rights of the administrator apply on the next request)` | 1. Call it as hero-content (Content Owner) instead of hero-admin; call the action directly although the screen hides the button. | 403 FORBIDDEN and a security-log entry; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-INT02-002-S04 | AC-SEC-INT02-X-06 (AC-US-INT02-002-05): Given a response, a log line, a failure record, a test result or an audit entry of a connector, when it is produced, then no provider key, token, password or one-time code appears in it, and the settings call returns each secret only in masked form. | `@owasp A02 AC-SEC-INT02-X-06  (Secrets come back masked only)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value. | the plain value is in none of them; the stored form is a hash or cipher text and the response shows a masked form or nothing; evidence: the scan or read result; no stack, query or library name in any answer; audit record: none beyond the request log. |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-INT02-002-S01 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D9 Assistant questions and guardrail phrases | own: hero-admin; wrong role: hero-content (Content Owner) | ST-INT02-002-BE-07 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-INT02-002-S02 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D2 Tenants | own: hero-admin; wrong role: hero-content (Content Owner) | ST-INT02-002-BE-09 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-INT02-002-S03 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D2 Tenants | own: hero-admin; wrong role: hero-content (Content Owner) | ST-INT02-002-BE-07 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-INT02-002-S04 | pytest API | D3 Staff accounts, D7 Limits and sign-in states, D2 Tenants, D1 Platform masters | own: hero-admin | ST-INT02-002-BE-06 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-INT02-002 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | Only the Tenant Administrator of the tenant may read or change connectors; refusal logged | ConnectorSettingsReadController.read | ST-INT02-002-BE-07 | AC-SEC-INT02-X-01 | TC-INT02-002-S01 |
| A01 | A setting, import, layout or customer of another tenant is never returned or changed | ConnectorsTenancyProbe.crossTenantRead | ST-INT02-002-BE-09 | AC-SEC-INT02-X-02 | TC-INT02-002-S02 |
| A01 | New rights of the administrator apply on the next request | ConnectorSettingsReadController.listProviders | ST-INT02-002-BE-07 | AC-SEC-INT02-X-04 | TC-INT02-002-S03 |
| A02 | Secrets come back masked only; none in a response, log, failure record, test result or audit entry | SecretMasker.maskOne | ST-INT02-002-BE-06 | AC-SEC-INT02-X-06 | TC-INT02-002-S04 |

### US-INT02-003 Tenant Administrator chooses a provider and saves the settings of a connector

Type BE | actor Tenant Administrator | routes: TBD-INT02-C03 PUT /api/admin/v1/settings/connectors/{kind}

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-INT02-003-S01 | AC-SEC-INT02-X-10 (AC-US-INT02-003-08): Given a request that sends connector settings or a file layout with a wrong type, length, format or range in a field, when it is sent, then it is refused with the standard error naming the field and nothing is saved. | `@owasp A03 AC-SEC-INT02-X-10  (Settings and layouts with a wrong type, length, format or range are refused naming the)` | 1. Send a file with a wrong type (by content, not name), over the size limit, with an unsafe name, and a damaged file.<br>2. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route. | 422 VALIDATION_FAILED (413 over the size limit), nothing stored; 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 over the size limit), nothing saved; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-INT02-003-S02 | AC-SEC-INT02-X-16 (AC-US-INT02-003-09): Given a file sent twice or a Test or save pressed twice, when the second arrives with the same key, then it has no second effect. | `@owasp A04 AC-SEC-INT02-X-16  (A file, Test or save sent twice with the same key has no second effect)` | 1. Send the same action twice with the same Idempotency-Key, and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-INT02-003-S03 | AC-SEC-INT02-X-19 (AC-US-INT02-003-10): Given an import has several writes, when a step fails, then every earlier write of that import is undone and the caller gets the standard error; the connector settings save and its secret write are also one action, and if the secret cannot be stored the setting is not saved. | `@owasp A04 AC-SEC-INT02-X-19  (All writes of an import (and the settings save with its secret write) are one action)` | 1. Force a failure in the second step of the action (stub raises) and in the permission check. | the whole action is undone or refused; a failing check refuses, never allows; no cache, mail or queue effect before the commit; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-INT02-003-S04 | AC-SEC-INT02-X-21 (AC-US-INT02-003-11): Given a setting that holds an address (for example a provider address or a file transfer address), when the platform would call it, then only addresses on the platform's own provider list or configured allow list are called, and an address of an internal service or a private network is refused. | `@owasp A10 AC-SEC-INT02-X-21  (Only addresses on the provider list or the configured allow list are called)` | 1. Give an internal address, a link-local address and a redirecting address wherever the server would fetch a user-supplied address. | 422 VALIDATION_FAILED, no outgoing call is made; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-INT02-003-S05 | AC-SEC-INT02-X-26 (AC-US-INT02-003-12): Given a connector change, a secret change, a Test, an import start, an import end or a refused call, when it happens, then an audit entry is written with who, what, tenant, when and result, and it contains no secret and no customer value. | `@owasp A09 AC-SEC-INT02-X-26  (Audit entry for a connector or secret change, Test, import start or end, refused call)` | 1. After the action (and after a refused call), read the audit log for the entry.<br>2. Scan the logs of the test run for secrets and unmasked personal values. | one record with who, what, when, tenant and reason; no secret or unmasked personal value; none found; audit record: the event of the control (who, what, when, tenant). |
| TC-INT02-003-S06 | AC-SEC-INT02-X-27 (AC-US-INT02-003-13): Given an entry of the audit log, when a past entry is changed or removed, then the change is detected. | `@owasp A09 AC-SEC-INT02-X-27  (A change or removal of a past audit entry is detected)` | 1. After the action (and after a refused call), read the audit log for the entry. | one record with who, what, when, tenant and reason; no secret or unmasked personal value; audit record: the event of the control (who, what, when, tenant). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-INT02-003-S01 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D1 Platform masters | own: hero-admin | ST-INT02-003-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-INT02-003-S02 | pytest API | D3 Staff accounts, D2 Tenants, D1 Platform masters | own: hero-admin | ST-INT02-008-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-INT02-003-S03 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D2 Tenants | own: hero-admin | ST-INT02-009-BE-06 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-INT02-003-S04 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D1 Platform masters | own: hero-admin | ST-INT02-003-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-INT02-003-S05 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D9 Assistant questions and guardrail phrases | own: hero-admin | ST-INT02-003-BE-06 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-INT02-003-S06 | pytest API | D3 Staff accounts, D2 Tenants, D1 Platform masters | own: hero-admin | ST-INT02-003-BE-06 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-INT02-003 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A03 | Settings and layouts with a wrong type, length, format or range are refused naming the field | SaveConnectorSettingsDto.schema | ST-INT02-003-BE-02 | AC-SEC-INT02-X-10 | TC-INT02-003-S01 |
| A09 | Audit entry for a connector or secret change, Test, import start or end, refused call; no secret, no customer data | IntegrationAuditRecorder.record | ST-INT02-003-BE-06 | AC-SEC-INT02-X-26 | TC-INT02-003-S05 |
| A09 | A change or removal of a past audit entry is detected | IntegrationAuditRecorder.record | ST-INT02-003-BE-06 | AC-SEC-INT02-X-27 | TC-INT02-003-S06 |
| A10 | Only addresses on the provider list or the configured allow list are called | ConnectorAddressRules.assertAllowed | ST-INT02-003-BE-04 | AC-SEC-INT02-X-21 | TC-INT02-003-S04 |

### US-INT02-004 Connector secrets live in the secrets store and never appear anywhere else

Type BE | actor Tenant Administrator | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-INT02-004-S01 | AC-SEC-INT02-X-05 (AC-US-INT02-004-02): Given stored connector secrets, when the storage settings are read, then the secrets store is encrypted with a key service and each tenant's secrets are under its own path that another tenant's service role cannot read. | `@owasp A02 AC-SEC-INT02-X-05  (Secrets stored encrypted with the key service, each tenant under its own path)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value.<br>2. Read the same record as a caller of another tenant. | the plain value is in none of them; the stored form is a hash or cipher text and the response shows a masked form or nothing; 404 NOT_FOUND, no data of the other tenant; evidence: the scan or read result; no stack, query or library name in any answer; audit record: none beyond the request log. |
| TC-INT02-004-S02 | AC-SEC-INT02-X-06 (AC-US-INT02-004-03): Given a response, a log line, a failure record, a test result or an audit entry of a connector, when it is produced, then no provider key, token, password or one-time code appears in it, and the settings call returns each secret only in masked form. | `@owasp A02 AC-SEC-INT02-X-06  (Secrets come back masked only)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value. | the plain value is in none of them; the stored form is a hash or cipher text and the response shows a masked form or nothing; evidence: the scan or read result; no stack, query or library name in any answer; audit record: none beyond the request log. |
| TC-INT02-004-S03 | AC-SEC-INT02-X-07 (AC-US-INT02-004-04): Given the repository, the build images, the test data and the logs, when they are scanned, then no real provider key, token or password is found; tests use fake values and each environment reads its own settings. | `@owasp A02 AC-SEC-INT02-X-07  (No real provider key in the repository, images, test data or logs)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value. | the plain value is in none of them; the stored form is a hash or cipher text and the response shows a masked form or nothing; evidence: the scan or read result; no stack, query or library name in any answer; audit record: none beyond the request log. |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-INT02-004-S01 | Jest unit | D3 Staff accounts, D2 Tenants, D1 Platform masters | own: hero-admin; other tenant: demo-admin | ST-INT02-004-BE-03 | Real environment (test or staging) only. Outside it: named skip `needs-storage-encryption-backups-and-key-service`, owner Delivery lead |
| TC-INT02-004-S02 | pytest API | D3 Staff accounts, D7 Limits and sign-in states, D2 Tenants, D1 Platform masters | own: hero-admin | ST-INT02-002-BE-06 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-INT02-004-S03 | pytest API | D3 Staff accounts, D2 Tenants, D1 Platform masters | own: hero-admin | ST-INT02-004-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-INT02-004 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A02 | Secrets stored encrypted with the key service, each tenant under its own path | ConnectorSecretStore.put | ST-INT02-004-BE-03 | AC-SEC-INT02-X-05 | TC-INT02-004-S01 |
| A02 | No real provider key in the repository, images, test data or logs | ConnectorSecretScan.run | ST-INT02-004-BE-04 | AC-SEC-INT02-X-07 | TC-INT02-004-S03 |

### US-INT02-005 Tenant Administrator tests a connection without exposing a secret

Type BE | actor Tenant Administrator | routes: TBD-INT02-C04 POST /api/admin/v1/settings/connectors/{kind}/test

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-INT02-005-S01 | AC-SEC-INT02-X-01 (AC-US-INT02-005-05): Given a caller who is not a Tenant Administrator (or Platform Administrator where agreed) of the tenant, when they call any operation to read or change connectors, test a connection, send a customer file, or read an import result or history, then the call is refused with the standard error and a security-log entry is written. | `@owasp A01 AC-SEC-INT02-X-01  (Only the Tenant Administrator of the tenant may read or change connectors)` | 1. Call it as hero-content (Content Owner) instead of hero-admin; call the action directly although the screen hides the button.<br>2. Call it as demo-admin; replace `{kind}` in the path with an id of another tenant (D2 or D5) and with a made-up id; send a body or query field that names another tenant or dealer. | 403 FORBIDDEN and a security-log entry; 404 NOT_FOUND with no data of the other tenant (403 where the story says so); the field is ignored; nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-INT02-005-S02 | AC-SEC-INT02-X-16 (AC-US-INT02-005-06): Given a file sent twice or a Test or save pressed twice, when the second arrives with the same key, then it has no second effect. | `@owasp A04 AC-SEC-INT02-X-16  (A file, Test or save sent twice with the same key has no second effect)` | 1. Send the same action twice with the same Idempotency-Key, and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-INT02-005-S03 | AC-SEC-INT02-X-17 (AC-US-INT02-005-07): Given a request beyond the stated file size, row count, page size or rate, when it is sent, then it is refused or limited with the standard error. | `@owasp A04 AC-SEC-INT02-X-17  (Size, row, page and rate limits refuse with the standard error)` | 1. Request every change of status that is not an allowed step, from each status.<br>2. Send a request over the stated size, page size or rate, then one just inside it. | 409 CONFLICT, nothing changed; 413 or 422 or 429 RATE_LIMITED for the first; the second is served; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-INT02-005-S04 | AC-SEC-INT02-X-18 (AC-US-INT02-005-08): Given the import and connector flows, when the design is reviewed, then a short threat note exists with the abuse cases (file with hostile rows, secrets leaking, Test used to flood a provider) and the controls that answer them. | `@owasp A04 AC-SEC-INT02-X-18  (A short threat note exists with the abuse cases and their controls)` | 1. Send the action twice and out of order; make one step fail on purpose. | no second effect; the failure leaves the data as it was; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-INT02-005-S05 | AC-SEC-INT02-X-26 (AC-US-INT02-005-09): Given a connector change, a secret change, a Test, an import start, an import end or a refused call, when it happens, then an audit entry is written with who, what, tenant, when and result, and it contains no secret and no customer value. | `@owasp A09 AC-SEC-INT02-X-26  (Audit entry for a connector or secret change, Test, import start or end, refused call)` | 1. After the action (and after a refused call), read the audit log for the entry.<br>2. Scan the logs of the test run for secrets and unmasked personal values. | one record with who, what, when, tenant and reason; no secret or unmasked personal value; none found; audit record: the event of the control (who, what, when, tenant). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-INT02-005-S01 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D9 Assistant questions and guardrail phrases | own: hero-admin; wrong role: hero-content (Content Owner); other tenant: demo-admin | ST-INT02-002-BE-07 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-INT02-005-S02 | pytest API | D3 Staff accounts, D2 Tenants, D6 Customers and progress states | own: hero-admin | ST-INT02-008-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-INT02-005-S03 | pytest API | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D2 Tenants | own: hero-admin | ST-INT02-008-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-INT02-005-S04 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D2 Tenants | own: hero-admin | ST-INT02-005-IN-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-INT02-005-S05 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D9 Assistant questions and guardrail phrases | own: hero-admin | ST-INT02-003-BE-06 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-INT02-005 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A04 | A short threat note exists with the abuse cases and their controls | ConnectorImportThreatNote.write | ST-INT02-005-IN-01 | AC-SEC-INT02-X-18 | TC-INT02-005-S04 |

### US-INT02-006 Platform calls the provider through the connector, records a failure and keeps the programme running

Type INT | actor Customer | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-INT02-006-S01 | AC-SEC-INT02-X-21 (AC-US-INT02-006-07): Given a setting that holds an address (for example a provider address or a file transfer address), when the platform would call it, then only addresses on the platform's own provider list or configured allow list are called, and an address of an internal service or a private network is refused. | `@owasp A10 AC-SEC-INT02-X-21  (Only addresses on the provider list or the configured allow list are called)` | 1. Give an internal address, a link-local address and a redirecting address wherever the server would fetch a user-supplied address. | 422 VALIDATION_FAILED, no outgoing call is made; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-INT02-006-S02 | AC-SEC-INT02-X-22 (AC-US-INT02-006-08): Given a provider that is slow or fails, when the platform calls it through a connector, then the call times out, the failure is handled, and no provider detail or internal detail is returned to the caller. | `@owasp A10 AC-SEC-INT02-X-22  (Slow or failing provider: time limit, failure handled, no provider detail returned)` | 1. Give an internal address, a link-local address and a redirecting address wherever the server would fetch a user-supplied address.<br>2. Stub a slow and a failing outside system and call repeatedly. | 422 VALIDATION_FAILED, no outgoing call is made; the call times out in the stated time with a clear error; the breaker opens; no hang; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-INT02-006-S03 | AC-SEC-INT02-X-23 (AC-US-INT02-006-09): Given a provider that keeps failing, when the platform calls it again and again, then retries wait longer each time and stop after a stated number, a breaker stops calls for a stated time, and the number of calls at once is capped. | `@owasp A10 AC-SEC-INT02-X-23  (Retries wait longer and stop)` | 1. Give an internal address, a link-local address and a redirecting address wherever the server would fetch a user-supplied address.<br>2. Stub a slow and a failing outside system and call repeatedly. | 422 VALIDATION_FAILED, no outgoing call is made; the call times out in the stated time with a clear error; the breaker opens; no hang; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-INT02-006-S01 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D1 Platform masters, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-INT02-003-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-INT02-006-S02 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D1 Platform masters, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-INT02-006-BE-07 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-INT02-006-S03 | pytest API | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D1 Platform masters, D4 Programme content | own: a D6 customer in tenant Hero (own session) | ST-INT02-006-BE-07 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-INT02-006 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A10 | Slow or failing provider: time limit, failure handled, no provider detail returned | ConnectorCallService.call | ST-INT02-006-BE-07 | AC-SEC-INT02-X-22 | TC-INT02-006-S02 |
| A10 | Retries wait longer and stop; breaker stops calls for a time; calls at once capped | ConnectorCallService.call | ST-INT02-006-BE-07 | AC-SEC-INT02-X-23 | TC-INT02-006-S03 |

### US-INT02-007 Tenant Administrator gets the default file layout and may use its own (Later phase)

Type BE | actor Tenant Administrator | routes: TBD-INT02-C05 GET /api/admin/v1/customer-imports/layout, TBD-INT02-C06 PUT /api/admin/v1/customer-imports/layout

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-INT02-007-S01 | AC-SEC-INT02-X-10 (AC-US-INT02-007-04): Given a request that sends connector settings or a file layout with a wrong type, length, format or range in a field, when it is sent, then it is refused with the standard error naming the field and nothing is saved. | `@owasp A03 AC-SEC-INT02-X-10  (Settings and layouts with a wrong type, length, format or range are refused naming the)` | 1. Send a file with a wrong type (by content, not name), over the size limit, with an unsafe name, and a damaged file.<br>2. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route. | 422 VALIDATION_FAILED (413 over the size limit), nothing stored; 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 over the size limit), nothing saved; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-INT02-007-S01 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D9 Assistant questions and guardrail phrases | own: hero-admin | ST-INT02-003-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-INT02-007 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|

### US-INT02-008 Tenant Administrator sends a customer file and the import starts as a job (Later phase)

Type BE | actor Tenant Administrator | routes: TBD-INT02-C07 POST /api/admin/v1/customer-imports

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-INT02-008-S01 | AC-SEC-INT02-X-01 (AC-US-INT02-008-05): Given a caller who is not a Tenant Administrator (or Platform Administrator where agreed) of the tenant, when they call any operation to read or change connectors, test a connection, send a customer file, or read an import result or history, then the call is refused with the standard error and a security-log entry is written. | `@owasp A01 AC-SEC-INT02-X-01  (Only the Tenant Administrator of the tenant may read or change connectors)` | 1. Call it as hero-content (Content Owner) instead of hero-admin; call the action directly although the screen hides the button. | 403 FORBIDDEN and a security-log entry; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-INT02-008-S02 | AC-SEC-INT02-X-02 (AC-US-INT02-008-06): Given a Tenant Administrator of tenant A, when they change an ID in the request to a connector setting, an import, a layout or a customer of tenant B, then nothing of tenant B is returned or changed, and the import writes customers only to tenant A. | `@owasp A01 AC-SEC-INT02-X-02  (A setting, import, layout or customer of another tenant is never returned or changed)` | 1. Call it as hero-content (Content Owner) instead of hero-admin; call the action directly although the screen hides the button. | 403 FORBIDDEN and a security-log entry; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-INT02-008-S03 | AC-SEC-INT02-X-08 (AC-US-INT02-008-07): Given the customer file holds personal data (name and phone number), when the file is stored and when the report or history is produced, then the stored file is encrypted at rest, is kept only for 30 days after the import (to confirm, P-10), and phone numbers and names are masked in logs and in lists for staff who may not see them in full. | `@owasp A02 AC-SEC-INT02-X-08  (Customer file stored encrypted, kept 30 days)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value. | the plain value is in none of them; the stored form is a hash or cipher text and the response shows a masked form or nothing; evidence: the scan or read result; no stack, query or library name in any answer; audit record: none beyond the request log. |
| TC-INT02-008-S04 | AC-SEC-INT02-X-13 (AC-US-INT02-008-08): Given a customer file with a wrong type (by content, not name), too large, an unsafe name or damaged, when it is uploaded, then it is refused; an accepted file is stored outside the web path and read only after a permission check. | `@owasp A03 AC-SEC-INT02-X-13  (File of wrong type by content, too large, unsafe name or damaged is refused)` | 1. Send a file with a wrong type (by content, not name), over the size limit, with an unsafe name, and a damaged file.<br>2. Send empty, oversized (10,000 characters), wrong-type and out-of-range values in every field of the route. | 422 VALIDATION_FAILED (413 over the size limit), nothing stored; 422 VALIDATION_FAILED naming each field (400 for an unreadable body, 413 over the size limit), nothing saved; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-INT02-008-S05 | AC-SEC-INT02-X-15 (AC-US-INT02-008-09): Given an import that is in a state (running, finished, failed), when a change that is not an allowed step is asked (for example repeating a finished import with a different tenant's file), then it is refused and the state is unchanged. | `@owasp A04 AC-SEC-INT02-X-15  (An import changes state only by an allowed step)` | 1. Send the same action twice with the same Idempotency-Key, and once with a new key (double click, retry, replay).<br>2. Request every change of status that is not an allowed step, from each status.<br>3. Force a failure in the second step of the action (stub raises) and in the permission check. | the second call has no second effect and returns the first result; 409 CONFLICT, nothing changed; the whole action is undone or refused; a failing check refuses, never allows; no cache, mail or queue effect before the commit; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-INT02-008-S06 | AC-SEC-INT02-X-16 (AC-US-INT02-008-10): Given a file sent twice or a Test or save pressed twice, when the second arrives with the same key, then it has no second effect. | `@owasp A04 AC-SEC-INT02-X-16  (A file, Test or save sent twice with the same key has no second effect)` | 1. Send the same action twice with the same Idempotency-Key, and once with a new key (double click, retry, replay). | the second call has no second effect and returns the first result; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-INT02-008-S07 | AC-SEC-INT02-X-17 (AC-US-INT02-008-11): Given a request beyond the stated file size, row count, page size or rate, when it is sent, then it is refused or limited with the standard error. | `@owasp A04 AC-SEC-INT02-X-17  (Size, row, page and rate limits refuse with the standard error)` | 1. Request every change of status that is not an allowed step, from each status.<br>2. Send a request over the stated size, page size or rate, then one just inside it. | 409 CONFLICT, nothing changed; 413 or 422 or 429 RATE_LIMITED for the first; the second is served; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-INT02-008-S08 | AC-SEC-INT02-X-18 (AC-US-INT02-008-12): Given the import and connector flows, when the design is reviewed, then a short threat note exists with the abuse cases (file with hostile rows, secrets leaking, Test used to flood a provider) and the controls that answer them. | `@owasp A04 AC-SEC-INT02-X-18  (A short threat note exists with the abuse cases and their controls)` | 1. Send the action twice and out of order; make one step fail on purpose. | no second effect; the failure leaves the data as it was; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-INT02-008-S09 | AC-SEC-INT02-X-20 (AC-US-INT02-008-13): Given a check inside a connector or import guard fails (permission lookup or token check), when the request is handled, then it is refused and never allowed. | `@owasp A04 AC-SEC-INT02-X-20  (A failed check inside a connector or import guard means refuse)` | 1. Request every change of status that is not an allowed step, from each status.<br>2. Force a failure in the second step of the action (stub raises) and in the permission check. | 409 CONFLICT, nothing changed; the whole action is undone or refused; a failing check refuses, never allows; no cache, mail or queue effect before the commit; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-INT02-008-S10 | AC-SEC-INT02-X-24 (AC-US-INT02-008-14): Given a customer file or a connector payload, when it is read, then only plain data formats with a schema are accepted and no code or object type comes from the input. | `@owasp A08 AC-SEC-INT02-X-24  (Only plain data formats with a schema are read)` | 1. Change one byte of a stored file and read it. | the checksum check fails and the file is refused; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-INT02-008-S11 | AC-SEC-INT02-X-26 (AC-US-INT02-008-15): Given a connector change, a secret change, a Test, an import start, an import end or a refused call, when it happens, then an audit entry is written with who, what, tenant, when and result, and it contains no secret and no customer value. | `@owasp A09 AC-SEC-INT02-X-26  (Audit entry for a connector or secret change, Test, import start or end, refused call)` | 1. After the action (and after a refused call), read the audit log for the entry.<br>2. Scan the logs of the test run for secrets and unmasked personal values. | one record with who, what, when, tenant and reason; no secret or unmasked personal value; none found; audit record: the event of the control (who, what, when, tenant). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-INT02-008-S01 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D9 Assistant questions and guardrail phrases | own: hero-admin; wrong role: hero-content (Content Owner) | ST-INT02-002-BE-07 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-INT02-008-S02 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D2 Tenants | own: hero-admin; wrong role: hero-content (Content Owner) | ST-INT02-002-BE-09 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-INT02-008-S03 | Jest unit | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D2 Tenants | own: hero-admin | ST-INT02-008-BE-06 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-INT02-008-S04 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D9 Assistant questions and guardrail phrases | own: hero-admin | ST-INT02-008-BE-05 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-INT02-008-S05 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D9 Assistant questions and guardrail phrases | own: hero-admin | ST-INT02-008-BE-07 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-INT02-008-S06 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D2 Tenants | own: hero-admin | ST-INT02-008-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-INT02-008-S07 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D9 Assistant questions and guardrail phrases | own: hero-admin | ST-INT02-008-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-INT02-008-S08 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D2 Tenants | own: hero-admin | ST-INT02-005-IN-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-INT02-008-S09 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D9 Assistant questions and guardrail phrases | own: hero-admin | ST-INT02-001-BE-06 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-INT02-008-S10 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D2 Tenants | own: hero-admin | ST-INT02-008-BE-05 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-INT02-008-S11 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D9 Assistant questions and guardrail phrases | own: hero-admin | ST-INT02-003-BE-06 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-INT02-008 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A02 | Customer file stored encrypted, kept 30 days; names and phone numbers masked in the report | CustomerFileStore.put | ST-INT02-008-BE-06 | AC-SEC-INT02-X-08 | TC-INT02-008-S03 |
| A03 | File of wrong type by content, too large, unsafe name or damaged is refused; accepted file stored outside the web path | CustomerFileCheck.check | ST-INT02-008-BE-05 | AC-SEC-INT02-X-13 | TC-INT02-008-S04 |
| A04 | An import changes state only by an allowed step | CustomerImportStatePolicy.assertAllowed | ST-INT02-008-BE-07 | AC-SEC-INT02-X-15 | TC-INT02-008-S05 |
| A04 | A file, Test or save sent twice with the same key has no second effect | CustomerImportController.start | ST-INT02-008-BE-01 | AC-SEC-INT02-X-16 | TC-INT02-008-S06 |
| A04 | Size, row, page and rate limits refuse with the standard error | CustomerImportController.start | ST-INT02-008-BE-01 | AC-SEC-INT02-X-17 | TC-INT02-008-S07 |
| A08 | Only plain data formats with a schema are read; no code or object type from input | CustomerFileCheck.parsePlain | ST-INT02-008-BE-05 | AC-SEC-INT02-X-24 | TC-INT02-008-S10 |

### US-INT02-009 Import job adds or updates customers row by row and never touches progress (Later phase)

Type INT | actor Tenant Administrator | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-INT02-009-S01 | AC-SEC-INT02-X-09 (AC-US-INT02-009-13): Given a log of an import or a connector call, when the logs of a test run are scanned, then no phone number, customer name or secret is found in them in full. | `@owasp A09 AC-SEC-INT02-X-09  (No full phone number, name or secret in the logs of an import or connector call)` | 1. After the action (and after a refused call), read the audit log for the entry.<br>2. Scan the logs of the test run for secrets and unmasked personal values. | one record with who, what, when, tenant and reason; no secret or unmasked personal value; none found; audit record: the event of the control (who, what, when, tenant). |
| TC-INT02-009-S02 | AC-SEC-INT02-X-11 (AC-US-INT02-009-14): Given hostile strings (quotes, comments, statement separators) in a setting, a file cell or a search, when they are sent, then they are treated as plain text and no query is changed. | `@owasp A03 AC-SEC-INT02-X-11  (Hostile strings in a setting, cell or search stay plain text)` | 1. Send a file with a wrong type (by content, not name), over the size limit, with an unsafe name, and a damaged file.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | 422 VALIDATION_FAILED (413 over the size limit), nothing stored; stored and shown as plain text; nothing runs; no template is evaluated; refused or stored as plain text; no header or log line is split; no query changes; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-INT02-009-S03 | AC-SEC-INT02-X-12 (AC-US-INT02-009-15): Given a customer file cell that starts with =, +, -, @ or holds markup or script, when it is read, shown in the result or put in a later export, then it is stored and shown as plain text and nothing runs. | `@owasp A03 AC-SEC-INT02-X-12  (A cell that starts with = +)` | 1. Send a file with a wrong type (by content, not name), over the size limit, with an unsafe name, and a damaged file.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen. | 422 VALIDATION_FAILED (413 over the size limit), nothing stored; stored and shown as plain text; nothing runs; no template is evaluated; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-INT02-009-S04 | AC-SEC-INT02-X-14 (AC-US-INT02-009-16): Given a value with line-break characters in a connector setting or a file cell that is written to a log line or a header, when it is used, then the line breaks are removed or encoded and no extra log entry appears. | `@owasp A03 AC-SEC-INT02-X-14  (Line breaks removed or encoded before a value reaches a log line or header)` | 1. Send a file with a wrong type (by content, not name), over the size limit, with an unsafe name, and a damaged file.<br>2. Send markup and template text (`<script>`, `{{7*7}}`) and read it back through the API and the screen.<br>3. Send NUL, CR LF and other control characters, a SQL quote and a statement separator in every text field and in any value that reaches a header or a log line. | 422 VALIDATION_FAILED (413 over the size limit), nothing stored; stored and shown as plain text; nothing runs; no template is evaluated; refused or stored as plain text; no header or log line is split; no query changes; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-INT02-009-S05 | AC-SEC-INT02-X-19 (AC-US-INT02-009-17): Given an import has several writes, when a step fails, then every earlier write of that import is undone and the caller gets the standard error; the connector settings save and its secret write are also one action, and if the secret cannot be stored the setting is not saved. | `@owasp A04 AC-SEC-INT02-X-19  (All writes of an import (and the settings save with its secret write) are one action)` | 1. Force a failure in the second step of the action (stub raises) and in the permission check. | the whole action is undone or refused; a failing check refuses, never allows; no cache, mail or queue effect before the commit; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-INT02-009-S06 | AC-SEC-INT02-X-25 (AC-US-INT02-009-18): Given a stored customer file, when it is read for import, then its checksum is checked and a changed file is refused. | `@owasp A08 AC-SEC-INT02-X-25  (Checksum of the stored file checked before import)` | 1. Change one byte of a stored file and read it. | the checksum check fails and the file is refused; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-INT02-009-S07 | AC-SEC-INT02-X-26 (AC-US-INT02-009-19): Given a connector change, a secret change, a Test, an import start, an import end or a refused call, when it happens, then an audit entry is written with who, what, tenant, when and result, and it contains no secret and no customer value. | `@owasp A09 AC-SEC-INT02-X-26  (Audit entry for a connector or secret change, Test, import start or end, refused call)` | 1. After the action (and after a refused call), read the audit log for the entry.<br>2. Scan the logs of the test run for secrets and unmasked personal values. | one record with who, what, when, tenant and reason; no secret or unmasked personal value; none found; audit record: the event of the control (who, what, when, tenant). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-INT02-009-S01 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D9 Assistant questions and guardrail phrases | own: hero-admin | ST-INT02-009-BE-13 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-INT02-009-S02 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D9 Assistant questions and guardrail phrases | own: hero-admin | ST-INT02-009-BE-04 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-INT02-009-S03 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D9 Assistant questions and guardrail phrases | own: hero-admin | ST-INT02-009-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-INT02-009-S04 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D9 Assistant questions and guardrail phrases | own: hero-admin | ST-INT02-009-BE-03 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-INT02-009-S05 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D9 Assistant questions and guardrail phrases | own: hero-admin | ST-INT02-009-BE-06 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-INT02-009-S06 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D9 Assistant questions and guardrail phrases | own: hero-admin | ST-INT02-009-BE-02 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-INT02-009-S07 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D9 Assistant questions and guardrail phrases | own: hero-admin | ST-INT02-003-BE-06 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-INT02-009 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A03 | Hostile strings in a setting, cell or search stay plain text; no query is changed | CustomerRowValidator.validate | ST-INT02-009-BE-04 | AC-SEC-INT02-X-11 | TC-INT02-009-S02 |
| A03 | A cell that starts with = + - @ or holds markup is stored and shown as text; nothing runs | CellTextPolicy.asText | ST-INT02-009-BE-03 | AC-SEC-INT02-X-12 | TC-INT02-009-S03 |
| A03 | Line breaks removed or encoded before a value reaches a log line or header | CellTextPolicy.stripLineBreaks | ST-INT02-009-BE-03 | AC-SEC-INT02-X-14 | TC-INT02-009-S04 |
| A04 | All writes of an import (and the settings save with its secret write) are one action; a failure undoes all | CustomerImportApplier.apply | ST-INT02-009-BE-06 | AC-SEC-INT02-X-19 | TC-INT02-009-S05 |
| A08 | Checksum of the stored file checked before import; a changed file is refused | CustomerFileReader.verifyChecksum | ST-INT02-009-BE-02 | AC-SEC-INT02-X-25 | TC-INT02-009-S06 |
| A09 | No full phone number, name or secret in the logs of an import or connector call | RefusedRowMasker.mask | ST-INT02-009-BE-13 | AC-SEC-INT02-X-09 | TC-INT02-009-S01 |

### US-INT02-010 Daily customer file arrives by schedule and is handled like an upload (Later phase)

Type INT | actor Tenant Administrator | routes: no route of its own (screen or internal)

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-INT02-010-S01 | AC-SEC-INT02-X-28 (AC-US-INT02-010-02): Given the daily file is sent by file transfer rather than by upload, when a sender connects, then it must prove who it is with a key or credential of the tenant and may write only to its own tenant's drop place (to confirm, P-4). | `@owasp A07 AC-SEC-INT02-X-28  (A sender of the daily file proves who it is and writes only to its own tenant's place)` | 1. Sign in with a wrong value, an unknown user and an inactive user, and compare the answers and the time taken. | one neutral answer with the same delay; a try is counted; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-INT02-010-S01 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D2 Tenants | own: hero-admin | ST-INT02-010-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-INT02-010 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A07 | A sender of the daily file proves who it is and writes only to its own tenant's place | TenantDropPlacePort.authenticateSender | ST-INT02-010-BE-01 | AC-SEC-INT02-X-28 | TC-INT02-010-S01 |

### US-INT02-011 Tenant Administrator reads the import result and the history (Later phase)

Type BE | actor Tenant Administrator | routes: TBD-INT02-C08 GET /api/admin/v1/customer-imports/{importId}, TBD-INT02-C09 GET /api/admin/v1/customer-imports

| Case | Criterion (AC-SEC) | OWASP tag | Abuse steps | Expected answer |
|---|---|---|---|---|
| TC-INT02-011-S01 | AC-SEC-INT02-X-03 (AC-US-INT02-011-04): Given an import that is still running or has finished, when someone other than a Tenant Administrator of that tenant tries to cancel, repeat or read it, then it is refused and logged. | `@owasp A01 AC-SEC-INT02-X-03  (An import is read, cancelled or repeated only by a Tenant Administrator of its tenant)` | 1. Call it as hero-content (Content Owner) instead of hero-admin; call the action directly although the screen hides the button.<br>2. Call it as demo-admin; replace `{importId}` in the path with an id of another tenant (D2 or D5) and with a made-up id; send a body or query field that names another tenant or dealer. | 403 FORBIDDEN and a security-log entry; 404 NOT_FOUND with no data of the other tenant (403 where the story says so); the field is ignored; nothing changed; every refusal uses the standard error body `{error:{code, message, requestId}}` with no stack, path, query or library name; audit record: a security-log entry (who, route, reason, no secret). |
| TC-INT02-011-S02 | AC-SEC-INT02-X-08 (AC-US-INT02-011-05): Given the customer file holds personal data (name and phone number), when the file is stored and when the report or history is produced, then the stored file is encrypted at rest, is kept only for 30 days after the import (to confirm, P-10), and phone numbers and names are masked in logs and in lists for staff who may not see them in full. | `@owasp A02 AC-SEC-INT02-X-08  (Customer file stored encrypted, kept 30 days)` | 1. Read the stored value, the response, the error body and the log line the call produced; scan each for the plain value.<br>2. Read the same record as a caller of another tenant. | the plain value is in none of them; the stored form is a hash or cipher text and the response shows a masked form or nothing; 404 NOT_FOUND, no data of the other tenant; evidence: the scan or read result; no stack, query or library name in any answer; audit record: none beyond the request log. |
| TC-INT02-011-S03 | AC-SEC-INT02-X-09 (AC-US-INT02-011-06): Given a log of an import or a connector call, when the logs of a test run are scanned, then no phone number, customer name or secret is found in them in full. | `@owasp A09 AC-SEC-INT02-X-09  (No full phone number, name or secret in the logs of an import or connector call)` | 1. After the action (and after a refused call), read the audit log for the entry.<br>2. Scan the logs of the test run for secrets and unmasked personal values. | one record with who, what, when, tenant and reason; no secret or unmasked personal value; none found; audit record: the event of the control (who, what, when, tenant). |

| Case | Layer | Data set | Account | Sub-task card | Where it must run |
|---|---|---|---|---|---|
| TC-INT02-011-S01 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D9 Assistant questions and guardrail phrases | own: hero-admin; wrong role: hero-content (Content Owner); other tenant: demo-admin | ST-INT02-011-BE-01 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-INT02-011-S02 | Jest unit | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D9 Assistant questions and guardrail phrases | own: hero-admin; other tenant: demo-admin | ST-INT02-008-BE-06 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |
| TC-INT02-011-S03 | pytest API | D3 Staff accounts, D8 Question-bank import files, D4 Programme content, D9 Assistant questions and guardrail phrases | own: hero-admin | ST-INT02-009-BE-13 | Unit or integration run in the pipeline (test application, test database, stubbed outside services) |

Controls the LLD lists for US-INT02-011 (each is named here and carried by a case):

| Code | Control (from the LLD OWASP table) | Class.method | Card | Criterion | Carried by case |
|---|---|---|---|---|---|
| A01 | An import is read, cancelled or repeated only by a Tenant Administrator of its tenant; refusal logged | CustomerImportReportController.readOne | ST-INT02-011-BE-01 | AC-SEC-INT02-X-03 | TC-INT02-011-S01 |

## 3. Controls with no case (N/A)

A control marked N/A in the baseline or in the LLD gets no case; the reason is kept so a reviewer can disagree.

| Code | Where marked | Control | Reason |
|---|---|---|---|
| A05 | LLD EPIC-INT-02 | Settings and defaults | the epic has no security criterion on headers, error detail or debug of its own; the header set, the standard error body and the production start-up check come from the platform for every route (LLD-EPIC-PLT-01 slices 3, 11, 14), and this epic reads its limits from `config/`. |
| A06 | LLD EPIC-INT-02 | Libraries and versions | this epic has no criterion of its own for libraries; the dependency audit, the locked versions and the component list are the platform gates of LLD-EPIC-PLT-01 (slice 15). A new provider kit is added only after that review. |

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

Routes of the epic: 9 HTTP routes owned

| Route | Method and path | Public | In the path | In the query | In the body | Header | Hostile strings sent |
|---|---|---|---|---|---|---|---|
| TBD-INT02-C01 | GET /api/admin/v1/settings/connectors/providers | no | an extra segment | a made-up parameter | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| TBD-INT02-C02 | GET /api/admin/v1/settings/connectors | no | an extra segment | a made-up parameter | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| TBD-INT02-C03 | PUT /api/admin/v1/settings/connectors/{kind} | no | kind | a made-up parameter | providerKey, settings, secrets | Idempotency-Key | H1 to H6 in each place |
| TBD-INT02-C04 | POST /api/admin/v1/settings/connectors/{kind}/test | no | kind | a made-up parameter | testTarget | Idempotency-Key | H1 to H6 in each place |
| TBD-INT02-C05 | GET /api/admin/v1/customer-imports/layout | no | an extra segment | layout | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| TBD-INT02-C06 | PUT /api/admin/v1/customer-imports/layout | no | an extra segment | a made-up parameter | columns | Idempotency-Key | H1 to H6 in each place |
| TBD-INT02-C07 | POST /api/admin/v1/customer-imports | no | an extra segment | a made-up parameter | file, layout | Idempotency-Key | H1 to H6 in each place |
| TBD-INT02-C08 | GET /api/admin/v1/customer-imports/{importId} | no | importId | page, pageSize | none sent; a body is ignored or refused | - | H1 to H6 in each place |
| TBD-INT02-C09 | GET /api/admin/v1/customer-imports | no | an extra segment | page, pageSize, sort | none sent; a body is ignored or refused | - | H1 to H6 in each place |

Company and tenant scope manifest: every route with an identifier in the path, the scope rule, and the case that proves the limit.

| Route | Identifier in the path | Scope rule | Proving case or reason |
|---|---|---|---|
| TBD-INT02-C03 PUT /api/admin/v1/settings/connectors/{kind} | kind | Tenant filter from the token (row-level security); an id of another tenant answers as not found | no case names this route: reason to be given by the owner (listed in the weak spots of the project coverage page) |
| TBD-INT02-C04 POST /api/admin/v1/settings/connectors/{kind}/test | kind | Tenant filter from the token (row-level security); an id of another tenant answers as not found | TC-INT02-005-S01 |
| TBD-INT02-C08 GET /api/admin/v1/customer-imports/{importId} | importId | Tenant filter from the token (row-level security); an id of another tenant answers as not found | TC-INT02-011-S01 |

## 5. Authentication status matrix

Not needed: the epic has no path that signs a user in, renews a session or sets a password. The authentication matrices are in the epics that have such paths (EPIC-STF-01, EPIC-CUS-01, EPIC-CUS-02).

## 6. Real-environment skips

A control that needs the real environment (headers behind the load balancer, certificates, container user, alarms, stored-data settings) runs there; outside it the test is skipped by name and the owner answers for it. Controls proved only by a build step run in the pipeline and are skipped by name outside it.

| Skip name | Needs | Owner | Cases |
|---|---|---|---|
| `needs-storage-encryption-backups-and-key-service` | Storage encryption, backups and key service | Delivery lead | TC-INT02-004-S01 |

## 7. Sources and checks

Sources: the stories file of the epic (criteria, OWASP map, contracts), the trace file, the OWASP control table of the LLD, the secure-coding baseline, the test-data index, the contract files, the SUBTASKS documents. The functional document and the trace are not changed.

Checks run by the build: every S id of the trace appears once and no other id appears; every control row of the LLD for a story with a case is carried by a case; every OWASP code the LLD claims has a case or an N/A reason. Cases whose LLD row was matched by criterion only (not by story): 17; cases with no card in the LLD: 0.
