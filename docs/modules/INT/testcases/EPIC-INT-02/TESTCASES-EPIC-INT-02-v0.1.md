# Test cases - EPIC-INT-02 (v0.1)

Built by `build_cases.py` from `stories.json` and the tags `@tc` and `@ac` in the test files. Do not edit by hand: change the story or the test and run again.

## Summary

| Item | Count |
|---|---|
| Stories | 12 |
| Acceptance criteria | 95 |
| Criteria with an automated test case | 0 |
| Criteria without one (gap) | 95 |
| Automated test cases found for these stories | 0 |
| Proposed cases (no test yet) | 208 |

Letters (v1.1): per criterion J Jest or Vitest, P pytest, E Playwright (same IDs as the story test plan), S security, C contract; extra cases V validation, N negative or error, W workflow journey, K keyboard.

## US-INT02-001 - Platform defines one standard connector per kind and uses the tenant's chosen one (MVP: text message, speech and answer)

Type BE | workflow none (no workflow drawn for this epic; IA views V05 to V07) | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-INT02-001-01 | Given the platform, when a connector kind is listed, then there is one standard connector for each of text message, WhatsApp, loyalty points and speech and answer engine, and a service is always called through that connector and never directly (no operation for this in the contract: see P-1). | TC-INT02-001-J01 (proposed), TC-INT02-001-P01 (proposed) | Proposed |
| AC-US-INT02-001-02 | Given a provider that the platform offers for a kind, when it is added to the list, then a tenant can choose it for that kind without any change to the programme itself. | TC-INT02-001-J02 (proposed), TC-INT02-001-P02 (proposed) | Proposed |
| AC-US-INT02-001-03 | Given a tenant that changes its provider for a kind, when the change is saved, then the next call uses the new provider, the old provider's secret is no longer used, and no programme data (customers, progress, results) changes. | TC-INT02-001-J03 (proposed), TC-INT02-001-P03 (proposed) | Proposed |
| AC-US-INT02-001-04 | Given a tenant that has chosen no connector for a kind, when a feature needs that kind, then the feature reports that the service is not set up and the rest of the programme keeps working. | TC-INT02-001-J04 (proposed), TC-INT02-001-P04 (proposed) | Proposed |
| AC-US-INT02-001-05 | Given a tenant that has chosen the tenant's WhatsApp channel or the tenant's loyalty system, when the connector is later built, then it fits the standard connector of its kind without a change to the standard (the two are the first WhatsApp and loyalty connectors). | TC-INT02-001-J05 (proposed), TC-INT02-001-P05 (proposed) | Proposed |
| AC-US-INT02-001-06 | Given the MVP, when the platform is released, then the text message connector for one-time codes and the speech and answer connectors work for a tenant, and the WhatsApp and loyalty connectors are not offered. | TC-INT02-001-J06 (proposed), TC-INT02-001-P06 (proposed) | Proposed |
| AC-US-INT02-001-07 | Given a check inside a connector or import guard fails (permission lookup or token check), when the request is handled, then it is refused and never allowed. | TC-INT02-001-S01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-INT02-001-N01 | negative or error | A feature calls a service directly, not through the connector: the code review and test refuse it. | Proposed |
| TC-INT02-001-N02 | negative or error | A connector check inside the factory fails (permission lookup): the request is refused, never allowed. | Proposed |
| TC-INT02-001-W01 | workflow | Journey none (no workflow drawn for this epic; IA views V05 to V07): the steps of the workflow that touch this story (none) | Proposed |

## US-INT02-002 - Tenant Administrator reads the providers and the connector settings, secrets masked

Type BE | workflow none (no workflow drawn for this epic; IA views V05 to V07) | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-INT02-002-01 | Given settings have been saved, when a Tenant Administrator or any other role reads the connector settings, then each secret field comes back masked (for example only the last characters, or 'set') and never in full; a secret cannot be read back by any call. | TC-INT02-002-J01 (proposed), TC-INT02-002-P01 (proposed) | Proposed |
| AC-US-INT02-002-02 | Given a caller who is not a Tenant Administrator (or Platform Administrator where agreed) of the tenant, when they call any operation to read or change connectors, test a connection, send a customer file, or read an import result or history, then the call is refused with the standard error and a security-log entry is written. | TC-INT02-002-S01 (proposed) | Proposed |
| AC-US-INT02-002-03 | Given a Tenant Administrator of tenant A, when they change an ID in the request to a connector setting, an import, a layout or a customer of tenant B, then nothing of tenant B is returned or changed, and the import writes customers only to tenant A. | TC-INT02-002-S02 (proposed) | Proposed |
| AC-US-INT02-002-04 | Given the role or permission of a Tenant Administrator is changed, when they make their next request to connectors or imports, then the new rights apply at once. | TC-INT02-002-S03 (proposed) | Proposed |
| AC-US-INT02-002-05 | Given a response, a log line, a failure record, a test result or an audit entry of a connector, when it is produced, then no provider key, token, password or one-time code appears in it, and the settings call returns each secret only in masked form. | TC-INT02-002-S04 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-INT02-002-N01 | negative or error | A role other than Tenant Administrator (or Platform Administrator where agreed) calls it: refused with a security-log entry. | Proposed |
| TC-INT02-002-N02 | negative or error | A kind or setting of another tenant is named: nothing is returned. | Proposed |
| TC-INT02-002-W01 | workflow | Journey none (no workflow drawn for this epic; IA views V05 to V07): the steps of the workflow that touch this story (none) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-INT02-002-C01 | TBD-INT02-C01 | pytest | Proposed |
| TC-INT02-002-C02 | TBD-INT02-C02 | pytest | Proposed |

## US-INT02-003 - Tenant Administrator chooses a provider and saves the settings of a connector

Type BE | workflow none (no workflow drawn for this epic; IA views V05 to V07) | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-INT02-003-01 | Given a Tenant Administrator of tenant A, when they choose a provider for a kind from the platform list and save valid settings, then tenant A uses that provider for that kind, the choice is stored for tenant A only and an audit entry records who, what and when (no operation in the contract: P-1). | TC-INT02-003-J01 (proposed), TC-INT02-003-P01 (proposed) | Proposed |
| AC-US-INT02-003-02 | Given a Tenant Administrator, when they choose their own text message or WhatsApp provider and give its settings, then the platform accepts it for that tenant only, and other tenants are not affected. | TC-INT02-003-J02 (proposed), TC-INT02-003-P02 (proposed) | Proposed |
| AC-US-INT02-003-03 | Given a tenant that changes its provider for a kind, when the change is saved, then the next call uses the new provider, the old provider's secret is no longer used, and no programme data (customers, progress, results) changes. | TC-INT02-003-J03 (proposed), TC-INT02-003-P03 (proposed) | Proposed |
| AC-US-INT02-003-04 | Given a provider that is not on the platform list and not allowed as the tenant's own for that kind, when it is chosen, then it is refused with the standard error and nothing is saved. | TC-INT02-003-J04 (proposed), TC-INT02-003-P04 (proposed) | Proposed |
| AC-US-INT02-003-05 | Given a required setting is missing or has a wrong format (for example an empty key or a malformed address), when the settings are saved, then the request is refused with the standard error naming the field and nothing is saved. | TC-INT02-003-J05 (proposed), TC-INT02-003-P05 (proposed) | Proposed |
| AC-US-INT02-003-06 | Given a tenant that chooses WhatsApp or loyalty before those connectors are built, when the choice is saved, then it is refused with the message that the connector is not yet available, and the tenant keeps its other connectors. | TC-INT02-003-J06 (proposed), TC-INT02-003-P06 (proposed) | Proposed |
| AC-US-INT02-003-07 | Given a Tenant Administrator edits connector settings, when they leave a secret field empty, then the stored secret is kept; when they send a new value, then it replaces the old one and the old one is no longer used. | TC-INT02-003-J07 (proposed), TC-INT02-003-P07 (proposed) | Proposed |
| AC-US-INT02-003-08 | Given a request that sends connector settings or a file layout with a wrong type, length, format or range in a field, when it is sent, then it is refused with the standard error naming the field and nothing is saved. | TC-INT02-003-S01 (proposed) | Proposed |
| AC-US-INT02-003-09 | Given a file sent twice or a Test or save pressed twice, when the second arrives with the same key, then it has no second effect. | TC-INT02-003-S02 (proposed) | Proposed |
| AC-US-INT02-003-10 | Given an import has several writes, when a step fails, then every earlier write of that import is undone and the caller gets the standard error; the connector settings save and its secret write are also one action, and if the secret cannot be stored the setting is not saved. | TC-INT02-003-S03 (proposed) | Proposed |
| AC-US-INT02-003-11 | Given a setting that holds an address (for example a provider address or a file transfer address), when the platform would call it, then only addresses on the platform's own provider list or configured allow list are called, and an address of an internal service or a private network is refused. | TC-INT02-003-S04 (proposed) | Proposed |
| AC-US-INT02-003-12 | Given a connector change, a secret change, a Test, an import start, an import end or a refused call, when it happens, then an audit entry is written with who, what, tenant, when and result, and it contains no secret and no customer value. | TC-INT02-003-S05 (proposed) | Proposed |
| AC-US-INT02-003-13 | Given an entry of the audit log, when a past entry is changed or removed, then the change is detected. | TC-INT02-003-S06 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-INT02-003-N01 | negative or error | Provider not allowed: refused and nothing saved. | Proposed |
| TC-INT02-003-N02 | negative or error | A required setting is empty or malformed: refused naming the field. | Proposed |
| TC-INT02-003-N03 | negative or error | A save sent twice: no second effect. | Proposed |
| TC-INT02-003-N04 | negative or error | The tenant keeps its other connectors when a choice is refused. | Proposed |
| TC-INT02-003-V01 | validation | providerKey: on the platform list or an allowed own provider -> 422 PROVIDER_NOT_ALLOWED | Proposed |
| TC-INT02-003-V02 | validation | required settings: present, correct type, length and format -> 422 VALIDATION_FAILED with the field | Proposed |
| TC-INT02-003-V03 | validation | provider address: on the allow list, not internal or private -> 422 with the field | Proposed |
| TC-INT02-003-W01 | workflow | Journey none (no workflow drawn for this epic; IA views V05 to V07): the steps of the workflow that touch this story (none) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-INT02-003-C03 | TBD-INT02-C03 | pytest | Proposed |

## US-INT02-004 - Connector secrets live in the secrets store and never appear anywhere else

Type BE | workflow none (no workflow drawn for this epic; IA views V05 to V07) | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-INT02-004-01 | Given connector settings are saved, when they are stored, then the secret values (keys, tokens, passwords) go to the secrets store under the tenant's own path, and the platform database keeps only a reference and the non-secret choice. | TC-INT02-004-J01 (proposed), TC-INT02-004-P01 (proposed) | Proposed |
| AC-US-INT02-004-02 | Given stored connector secrets, when the storage settings are read, then the secrets store is encrypted with a key service and each tenant's secrets are under its own path that another tenant's service role cannot read. | TC-INT02-004-S01 (proposed) | Proposed |
| AC-US-INT02-004-03 | Given a response, a log line, a failure record, a test result or an audit entry of a connector, when it is produced, then no provider key, token, password or one-time code appears in it, and the settings call returns each secret only in masked form. | TC-INT02-004-S02 (proposed) | Proposed |
| AC-US-INT02-004-04 | Given the repository, the build images, the test data and the logs, when they are scanned, then no real provider key, token or password is found; tests use fake values and each environment reads its own settings. | TC-INT02-004-S03 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-INT02-004-N01 | negative or error | A secret is found in a log or in test data: the scan fails the build. | Proposed |
| TC-INT02-004-N02 | negative or error | A service role of another tenant asks for a path: refused. | Proposed |
| TC-INT02-004-W01 | workflow | Journey none (no workflow drawn for this epic; IA views V05 to V07): the steps of the workflow that touch this story (none) | Proposed |

## US-INT02-005 - Tenant Administrator tests a connection without exposing a secret

Type BE | workflow none (no workflow drawn for this epic; IA views V05 to V07) | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-INT02-005-01 | Given a Tenant Administrator presses Test for a kind with valid saved settings, when the check runs, then the platform calls the provider through the connector and returns pass, and the result is recorded with who tested and when (no operation in the contract: P-1). | TC-INT02-005-J01 (proposed), TC-INT02-005-P01 (proposed) | Proposed |
| AC-US-INT02-005-02 | Given Test is run with wrong or expired credentials, or the provider does not answer in time, when the check ends, then the result is fail with a safe reason (for example 'login refused' or 'no answer'), the settings stay as they were and no secret is shown. | TC-INT02-005-J02 (proposed), TC-INT02-005-P02 (proposed) | Proposed |
| AC-US-INT02-005-03 | Given Test is pressed again and again, when the number of tests passes the limit, then further tests are limited with the standard error so that the provider is not flooded; the limit is 5 tests a minute for each tenant and kind. | TC-INT02-005-J03 (proposed), TC-INT02-005-P03 (proposed) | Proposed |
| AC-US-INT02-005-04 | Given the Test of a text message connector, when it runs, then it does not send a real one-time code to a customer; what it sends instead is stated before it is built (P-5). | TC-INT02-005-J04 (proposed), TC-INT02-005-P04 (proposed) | Proposed |
| AC-US-INT02-005-05 | Given a caller who is not a Tenant Administrator (or Platform Administrator where agreed) of the tenant, when they call any operation to read or change connectors, test a connection, send a customer file, or read an import result or history, then the call is refused with the standard error and a security-log entry is written. | TC-INT02-005-S01 (proposed) | Proposed |
| AC-US-INT02-005-06 | Given a file sent twice or a Test or save pressed twice, when the second arrives with the same key, then it has no second effect. | TC-INT02-005-S02 (proposed) | Proposed |
| AC-US-INT02-005-07 | Given a request beyond the stated file size, row count, page size or rate, when it is sent, then it is refused or limited with the standard error. | TC-INT02-005-S03 (proposed) | Proposed |
| AC-US-INT02-005-08 | Given the import and connector flows, when the design is reviewed, then a short threat note exists with the abuse cases (file with hostile rows, secrets leaking, Test used to flood a provider) and the controls that answer them. | TC-INT02-005-S04 (proposed) | Proposed |
| AC-US-INT02-005-09 | Given a connector change, a secret change, a Test, an import start, an import end or a refused call, when it happens, then an audit entry is written with who, what, tenant, when and result, and it contains no secret and no customer value. | TC-INT02-005-S05 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-INT02-005-N01 | negative or error | Wrong or expired credentials, or no answer in time: fail with a safe reason. | Proposed |
| TC-INT02-005-N02 | negative or error | Test pressed again and again beyond 5 a minute for the tenant and kind: limited with the standard error. | Proposed |
| TC-INT02-005-N03 | negative or error | No settings saved for the kind: refused. | Proposed |
| TC-INT02-005-W01 | workflow | Journey none (no workflow drawn for this epic; IA views V05 to V07): the steps of the workflow that touch this story (none) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-INT02-005-C04 | TBD-INT02-C04 | pytest | Proposed |

## US-INT02-006 - Platform calls the provider through the connector, records a failure and keeps the programme running

Type INT | workflow none (no workflow drawn for this epic; IA views V05 to V07) | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-INT02-006-01 | Given a connector call fails (provider error, timeout or refusal), when the failure happens, then a failure record is written with tenant, kind, time and a safe reason, and no secret or personal value is in it. | TC-INT02-006-P01 (proposed), TC-INT02-006-E01 (proposed) | Proposed |
| AC-US-INT02-006-02 | Given the text message connector fails while a customer asks for a one-time code, when the call fails, then the customer is told to try again, the failure is recorded, and customer data, progress and results are untouched (HLD v3 13.4). | TC-INT02-006-P02 (proposed), TC-INT02-006-E02 (proposed) | Proposed |
| AC-US-INT02-006-03 | Given one connector of a tenant keeps failing, when calls fail repeatedly, then calls to it stop for a short time (circuit breaker) while all other parts of the programme and the other connectors of the tenant still work. | TC-INT02-006-P03 (proposed), TC-INT02-006-E03 (proposed) | Proposed |
| AC-US-INT02-006-04 | Given a failed message job, when it has been tried again the stated number of times with waits between tries, then it goes to the dead letter queue, an alarm is raised and the failure record shows the attempts; the number of tries is 3 with back-off (HLD v3 13.4, to confirm). | TC-INT02-006-P04 (proposed), TC-INT02-006-E04 (proposed) | Proposed |
| AC-US-INT02-006-05 | Given a retry of a message or a points credit that already succeeded, when the same request arrives again, then no second message or credit is made (a stored key with the result). | TC-INT02-006-P05 (proposed), TC-INT02-006-E05 (proposed) | Proposed |
| AC-US-INT02-006-06 | Given the speech and answer connector fails or is not set up, when a customer types a question, then typed questions and approved answers still work and the failure is recorded. | TC-INT02-006-P06 (proposed), TC-INT02-006-E06 (proposed) | Proposed |
| AC-US-INT02-006-07 | Given a setting that holds an address (for example a provider address or a file transfer address), when the platform would call it, then only addresses on the platform's own provider list or configured allow list are called, and an address of an internal service or a private network is refused. | TC-INT02-006-S01 (proposed) | Proposed |
| AC-US-INT02-006-08 | Given a provider that is slow or fails, when the platform calls it through a connector, then the call times out, the failure is handled, and no provider detail or internal detail is returned to the caller. | TC-INT02-006-S02 (proposed) | Proposed |
| AC-US-INT02-006-09 | Given a provider that keeps failing, when the platform calls it again and again, then retries wait longer each time and stop after a stated number, a breaker stops calls for a stated time, and the number of calls at once is capped. | TC-INT02-006-S03 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-INT02-006-N01 | negative or error | The provider is slow: the call times out and no provider or internal detail reaches the caller. | Proposed |
| TC-INT02-006-N02 | negative or error | The provider is changed while jobs wait: waiting jobs use the connector chosen when they run, none sent twice. | Proposed |
| TC-INT02-006-N03 | negative or error | The provider answer holds an internal address: refused. | Proposed |
| TC-INT02-006-W01 | workflow | Journey none (no workflow drawn for this epic; IA views V05 to V07): the steps of the workflow that touch this story (none) | Proposed |

## US-INT02-007 - Tenant Administrator gets the default file layout and may use its own (Later phase)

Type BE | workflow none (no workflow drawn for this epic; IA views V05 to V07) | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-INT02-007-01 | Given a Tenant Administrator who has no layout of their own, when they choose Layout, then the default layout is offered, it is the one given to the tenant as a template with the named columns, and the file can be sent in it as is. | TC-INT02-007-J01 (proposed), TC-INT02-007-P01 (proposed) | Proposed |
| AC-US-INT02-007-02 | Given the tenant has its own layout, when it is chosen for an import, then the file is read by that layout and a file that does not follow it is refused; the choice of layout applies to that tenant only. | TC-INT02-007-J02 (proposed), TC-INT02-007-P02 (proposed) | Proposed |
| AC-US-INT02-007-03 | Given the default layout, when it is read, then the default file format is CSV with one header row (HLD v3 I04, to confirm: Q-006). | TC-INT02-007-J03 (proposed), TC-INT02-007-P03 (proposed) | Proposed |
| AC-US-INT02-007-04 | Given a request that sends connector settings or a file layout with a wrong type, length, format or range in a field, when it is sent, then it is refused with the standard error naming the field and nothing is saved. | TC-INT02-007-S01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-INT02-007-N01 | negative or error | A column definition has a wrong type or length: refused naming the field. | Proposed |
| TC-INT02-007-N02 | negative or error | An own layout lacks one of the five fields: refused. | Proposed |
| TC-INT02-007-V01 | validation | columns: five required fields, valid definitions -> 422 VALIDATION_FAILED with the field | Proposed |
| TC-INT02-007-W01 | workflow | Journey none (no workflow drawn for this epic; IA views V05 to V07): the steps of the workflow that touch this story (none) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-INT02-007-C05 | TBD-INT02-C05 | pytest | Proposed |
| TC-INT02-007-C06 | TBD-INT02-C06 | pytest | Proposed |

## US-INT02-008 - Tenant Administrator sends a customer file and the import starts as a job (Later phase)

Type BE | workflow none (no workflow drawn for this epic; IA views V05 to V07) | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-INT02-008-01 | Given a customer file is sent by a Tenant Administrator of tenant A in the default layout with Customer ID, name, phone number, vehicle model and dealer, when the file is accepted for import, then the platform returns at once that the import is started (a job, not a wait for the result) and the rows are handled by the worker (no operation in the contract: P-2). | TC-INT02-008-J01 (proposed), TC-INT02-008-P01 (proposed) | Proposed |
| AC-US-INT02-008-02 | Given a file with a wrong type (checked by content, not by name), an empty file, a damaged file, or a file larger than the limit, when it is sent, then the whole file is refused with the reason and no customer is changed; the limit is 5 MB and 50,000 rows (to confirm, P-7). | TC-INT02-008-J02 (proposed), TC-INT02-008-P02 (proposed) | Proposed |
| AC-US-INT02-008-03 | Given a file whose first row does not carry the columns of the chosen layout (a column missing, renamed or extra), when it is sent, then the file is refused as a whole with the list of missing columns. | TC-INT02-008-J03 (proposed), TC-INT02-008-P03 (proposed) | Proposed |
| AC-US-INT02-008-04 | Given the same upload request is repeated by a double click or a retry, when the second arrives with the same key, then only one import is started. | TC-INT02-008-J04 (proposed), TC-INT02-008-P04 (proposed) | Proposed |
| AC-US-INT02-008-05 | Given a caller who is not a Tenant Administrator (or Platform Administrator where agreed) of the tenant, when they call any operation to read or change connectors, test a connection, send a customer file, or read an import result or history, then the call is refused with the standard error and a security-log entry is written. | TC-INT02-008-S01 (proposed) | Proposed |
| AC-US-INT02-008-06 | Given a Tenant Administrator of tenant A, when they change an ID in the request to a connector setting, an import, a layout or a customer of tenant B, then nothing of tenant B is returned or changed, and the import writes customers only to tenant A. | TC-INT02-008-S02 (proposed) | Proposed |
| AC-US-INT02-008-07 | Given the customer file holds personal data (name and phone number), when the file is stored and when the report or history is produced, then the stored file is encrypted at rest, is kept only for 30 days after the import (to confirm, P-10), and phone numbers and names are masked in logs and in lists for staff who may not see them in full. | TC-INT02-008-S03 (proposed) | Proposed |
| AC-US-INT02-008-08 | Given a customer file with a wrong type (by content, not name), too large, an unsafe name or damaged, when it is uploaded, then it is refused; an accepted file is stored outside the web path and read only after a permission check. | TC-INT02-008-S04 (proposed) | Proposed |
| AC-US-INT02-008-09 | Given an import that is in a state (running, finished, failed), when a change that is not an allowed step is asked (for example repeating a finished import with a different tenant's file), then it is refused and the state is unchanged. | TC-INT02-008-S05 (proposed) | Proposed |
| AC-US-INT02-008-10 | Given a file sent twice or a Test or save pressed twice, when the second arrives with the same key, then it has no second effect. | TC-INT02-008-S06 (proposed) | Proposed |
| AC-US-INT02-008-11 | Given a request beyond the stated file size, row count, page size or rate, when it is sent, then it is refused or limited with the standard error. | TC-INT02-008-S07 (proposed) | Proposed |
| AC-US-INT02-008-12 | Given the import and connector flows, when the design is reviewed, then a short threat note exists with the abuse cases (file with hostile rows, secrets leaking, Test used to flood a provider) and the controls that answer them. | TC-INT02-008-S08 (proposed) | Proposed |
| AC-US-INT02-008-13 | Given a check inside a connector or import guard fails (permission lookup or token check), when the request is handled, then it is refused and never allowed. | TC-INT02-008-S09 (proposed) | Proposed |
| AC-US-INT02-008-14 | Given a customer file or a connector payload, when it is read, then only plain data formats with a schema are accepted and no code or object type comes from the input. | TC-INT02-008-S10 (proposed) | Proposed |
| AC-US-INT02-008-15 | Given a connector change, a secret change, a Test, an import start, an import end or a refused call, when it happens, then an audit entry is written with who, what, tenant, when and result, and it contains no secret and no customer value. | TC-INT02-008-S11 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-INT02-008-N01 | negative or error | Wrong type, empty, damaged, too large or an unsafe name: whole file refused with the reason. | Proposed |
| TC-INT02-008-N02 | negative or error | A column is missing, renamed or extra: refused with the list of missing columns. | Proposed |
| TC-INT02-008-N03 | negative or error | The same upload is sent twice with the same key: one import. | Proposed |
| TC-INT02-008-N04 | negative or error | The import is switched off for the tenant: refused. | Proposed |
| TC-INT02-008-V01 | validation | file: type by content, at most 5 MB and 50,000 rows, safe name -> 422 FILE_REFUSED or 413 FILE_TOO_LARGE | Proposed |
| TC-INT02-008-V02 | validation | first row: has the layout columns -> 422 FILE_REFUSED with the missing columns | Proposed |
| TC-INT02-008-W01 | workflow | Journey none (no workflow drawn for this epic; IA views V05 to V07): the steps of the workflow that touch this story (none) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-INT02-008-C07 | TBD-INT02-C07 | pytest | Proposed |

## US-INT02-009 - Import job adds or updates customers row by row and never touches progress (Later phase)

Type INT | workflow none (no workflow drawn for this epic; IA views V05 to V07) | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-INT02-009-01 | Given a valid row of a new Customer ID, when the import runs, then a customer is added for tenant A with the name, phone, vehicle model and dealer of the row, with no progress, and the row counts as 'added'. | TC-INT02-009-P01 (proposed), TC-INT02-009-E01 (proposed) | Proposed |
| AC-US-INT02-009-02 | Given a valid row of a Customer ID that already exists for tenant A, when the import runs, then the name, phone, vehicle model and dealer are updated, the row counts as 'updated', and the customer's progress, results, certificates and consent are not changed. | TC-INT02-009-P02 (proposed), TC-INT02-009-E02 (proposed) | Proposed |
| AC-US-INT02-009-03 | Given a customer who has already finished stages or earned a certificate, when a file row for that customer is imported (even with different values), then the stages, scores, attempts, certificate and language of the customer are exactly as before the import. | TC-INT02-009-P03 (proposed), TC-INT02-009-E03 (proposed) | Proposed |
| AC-US-INT02-009-04 | Given a row with a phone number that is not a valid Indian mobile number, a missing Customer ID, a missing name, or a value that is too long, when the import runs, then only that row is refused with the row number, the field and the reason, and the other rows are handled. | TC-INT02-009-P04 (proposed), TC-INT02-009-E04 (proposed) | Proposed |
| AC-US-INT02-009-05 | Given a row that names a dealer which does not exist or is not active for tenant A, when the import runs, then the row is refused with the reason 'dealer not found' and no dealer is created from the file. | TC-INT02-009-P05 (proposed), TC-INT02-009-E05 (proposed) | Proposed |
| AC-US-INT02-009-06 | Given a row that names a vehicle model which is not in the tenant's model list, when the import runs, then the row is refused with the reason 'model not found' and no model is created from the file (to confirm, P-9). | TC-INT02-009-P06 (proposed), TC-INT02-009-E06 (proposed) | Proposed |
| AC-US-INT02-009-07 | Given two rows with the same Customer ID in one file, when the import runs, then the first valid row is used and the second is refused as a duplicate, and the report names both row numbers. | TC-INT02-009-P07 (proposed), TC-INT02-009-E07 (proposed) | Proposed |
| AC-US-INT02-009-08 | Given a row whose phone number already belongs to a different customer of the tenant, when the import runs, then the row is refused with the reason 'phone number already used' and neither customer is changed (rule to confirm, P-8). | TC-INT02-009-P08 (proposed), TC-INT02-009-E08 (proposed) | Proposed |
| AC-US-INT02-009-09 | Given an import fails half way (for example the database refuses a step), when the failure happens, then every write of that import is undone, the history shows the import as failed with a safe reason and the file can be sent again. | TC-INT02-009-P09 (proposed), TC-INT02-009-E09 (proposed) | Proposed |
| AC-US-INT02-009-10 | Given the same file is sent a second time, when the import runs, then no duplicate customers are made, rows already loaded count as 'updated' with no change, and progress is not changed (to confirm, P-6). | TC-INT02-009-P10 (proposed), TC-INT02-009-E10 (proposed) | Proposed |
| AC-US-INT02-009-11 | Given a customer who registered themselves earlier, when a file later carries the same Customer ID or phone number, then the registered customer and the file row are matched by the rule agreed in P-8 and the customer's progress is kept. | TC-INT02-009-P11 (proposed), TC-INT02-009-E11 (proposed) | Proposed |
| AC-US-INT02-009-12 | Given a customer added by the file who has not yet signed in, when the customer registers or asks for a one-time code for the same phone number, then they are handled as the existing customer and get no second record (the rule for this is open: P-8). | TC-INT02-009-P12 (proposed), TC-INT02-009-E12 (proposed) | Proposed |
| AC-US-INT02-009-13 | Given a log of an import or a connector call, when the logs of a test run are scanned, then no phone number, customer name or secret is found in them in full. | TC-INT02-009-S01 (proposed) | Proposed |
| AC-US-INT02-009-14 | Given hostile strings (quotes, comments, statement separators) in a setting, a file cell or a search, when they are sent, then they are treated as plain text and no query is changed. | TC-INT02-009-S02 (proposed) | Proposed |
| AC-US-INT02-009-15 | Given a customer file cell that starts with =, +, -, @ or holds markup or script, when it is read, shown in the result or put in a later export, then it is stored and shown as plain text and nothing runs. | TC-INT02-009-S03 (proposed) | Proposed |
| AC-US-INT02-009-16 | Given a value with line-break characters in a connector setting or a file cell that is written to a log line or a header, when it is used, then the line breaks are removed or encoded and no extra log entry appears. | TC-INT02-009-S04 (proposed) | Proposed |
| AC-US-INT02-009-17 | Given an import has several writes, when a step fails, then every earlier write of that import is undone and the caller gets the standard error; the connector settings save and its secret write are also one action, and if the secret cannot be stored the setting is not saved. | TC-INT02-009-S05 (proposed) | Proposed |
| AC-US-INT02-009-18 | Given a stored customer file, when it is read for import, then its checksum is checked and a changed file is refused. | TC-INT02-009-S06 (proposed) | Proposed |
| AC-US-INT02-009-19 | Given a connector change, a secret change, a Test, an import start, an import end or a refused call, when it happens, then an audit entry is written with who, what, tenant, when and result, and it contains no secret and no customer value. | TC-INT02-009-S07 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-INT02-009-N01 | negative or error | Two rows carry the same Customer ID: the first valid one is used, the second is refused, and the report names both rows. | Proposed |
| TC-INT02-009-N02 | negative or error | A customer who registered earlier matches the file row by the rule agreed in P-8 and keeps all progress. | Proposed |
| TC-INT02-009-N03 | negative or error | A customer added by the file registers later with the same phone number: they are the existing customer and no second record is made. | Proposed |
| TC-INT02-009-N04 | negative or error | The import fails half way: nothing half-written stays; it can be repeated. | Proposed |
| TC-INT02-009-V01 | validation | phone number: valid Indian mobile number -> Row refused: 'phone number not valid' | Proposed |
| TC-INT02-009-V02 | validation | Customer ID, name: present, within length -> Row refused with the field | Proposed |
| TC-INT02-009-V03 | validation | dealer, vehicle model: exist and active for the tenant -> Row refused: 'dealer not found' or 'model not found' | Proposed |
| TC-INT02-009-W01 | workflow | Journey none (no workflow drawn for this epic; IA views V05 to V07): the steps of the workflow that touch this story (none) | Proposed |

## US-INT02-010 - Daily customer file arrives by schedule and is handled like an upload (Later phase)

Type INT | workflow none (no workflow drawn for this epic; IA views V05 to V07) | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-INT02-010-01 | Given a daily file that is sent by the tenant on a schedule, when it arrives, then it is handled in the same way as an upload and appears in History as 'scheduled'; whether this uses an upload address or a file transfer is open (P-4). | TC-INT02-010-P01 (proposed), TC-INT02-010-E01 (proposed) | Proposed |
| AC-US-INT02-010-02 | Given the daily file is sent by file transfer rather than by upload, when a sender connects, then it must prove who it is with a key or credential of the tenant and may write only to its own tenant's drop place (to confirm, P-4). | TC-INT02-010-S01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-INT02-010-N01 | negative or error | The sender cannot prove who it is: refused. | Proposed |
| TC-INT02-010-N02 | negative or error | The sender writes outside its own drop place: refused. | Proposed |
| TC-INT02-010-W01 | workflow | Journey none (no workflow drawn for this epic; IA views V05 to V07): the steps of the workflow that touch this story (none) | Proposed |

## US-INT02-011 - Tenant Administrator reads the import result and the history (Later phase)

Type BE | workflow none (no workflow drawn for this epic; IA views V05 to V07) | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-INT02-011-01 | Given an import has finished, when the Tenant Administrator reads its result, then they see the number of rows added, updated and refused and, for each refused row, the row number, the Customer ID, the field and the reason. | TC-INT02-011-J01 (proposed), TC-INT02-011-P01 (proposed) | Proposed |
| AC-US-INT02-011-02 | Given the import report is read by someone who may see customer details, when the refused rows are listed, then the name and phone number follow the masking rule of the platform and are masked for staff roles that may not see them in full (T-D10). | TC-INT02-011-J02 (proposed), TC-INT02-011-P02 (proposed) | Proposed |
| AC-US-INT02-011-03 | Given several imports have run, when the Tenant Administrator reads History, then each earlier import is listed with date and time, the layout, the file name, who sent it (or 'scheduled'), the counts added, updated and refused, and its state (running, finished, failed), newest first, one page at a time. | TC-INT02-011-J03 (proposed), TC-INT02-011-P03 (proposed) | Proposed |
| AC-US-INT02-011-04 | Given an import that is still running or has finished, when someone other than a Tenant Administrator of that tenant tries to cancel, repeat or read it, then it is refused and logged. | TC-INT02-011-S01 (proposed) | Proposed |
| AC-US-INT02-011-05 | Given the customer file holds personal data (name and phone number), when the file is stored and when the report or history is produced, then the stored file is encrypted at rest, is kept only for 30 days after the import (to confirm, P-10), and phone numbers and names are masked in logs and in lists for staff who may not see them in full. | TC-INT02-011-S02 (proposed) | Proposed |
| AC-US-INT02-011-06 | Given a log of an import or a connector call, when the logs of a test run are scanned, then no phone number, customer name or secret is found in them in full. | TC-INT02-011-S03 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-INT02-011-N01 | negative or error | An import of another tenant is named: the answer is the same as for a missing one. | Proposed |
| TC-INT02-011-N02 | negative or error | The stored file is older than 30 days: it is gone but counts and reasons stay in the history. | Proposed |
| TC-INT02-011-V01 | validation | page, pageSize, sort: pageSize at most 100, sort from a fixed list -> 422 VALIDATION_FAILED | Proposed |
| TC-INT02-011-W01 | workflow | Journey none (no workflow drawn for this epic; IA views V05 to V07): the steps of the workflow that touch this story (none) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-INT02-011-C08 | TBD-INT02-C08 | pytest | Proposed |
| TC-INT02-011-C09 | TBD-INT02-C09 | pytest | Proposed |

## US-INT02-012 - File import is off in the MVP and no live link to the dealer system exists

Type BE | workflow none (no workflow drawn for this epic; IA views V05 to V07) | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-INT02-012-01 | Given the live link to the tenant's dealer system, when the platform is released in the first phase, then there is no such link and no operation for it; the daily file is the only way to load customers. | TC-INT02-012-J01 (proposed), TC-INT02-012-P01 (proposed) | Proposed |
| AC-US-INT02-012-02 | Given the MVP, when customers register themselves (FR-011), then the customer file import is not needed, the import is switched off for the tenant and a customer who registers keeps working in the same way when the import is later switched on. | TC-INT02-012-J02 (proposed), TC-INT02-012-P02 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-INT02-012-N01 | negative or error | An import is asked for while off: refused with the standard error. | Proposed |
| TC-INT02-012-N02 | negative or error | A live link is asked for: there is no such operation. | Proposed |
| TC-INT02-012-W01 | workflow | Journey none (no workflow drawn for this epic; IA views V05 to V07): the steps of the workflow that touch this story (none) | Proposed |

