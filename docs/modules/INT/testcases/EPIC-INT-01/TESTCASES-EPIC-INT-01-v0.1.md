# Test cases - EPIC-INT-01 (v0.1)

Built by `build_cases.py` from `stories.json` and the tags `@tc` and `@ac` in the test files. Do not edit by hand: change the story or the test and run again.

## Summary

| Item | Count |
|---|---|
| Stories | 12 |
| Acceptance criteria | 76 |
| Criteria with an automated test case | 0 |
| Criteria without one (gap) | 76 |
| Automated test cases found for these stories | 0 |
| Proposed cases (no test yet) | 186 |

Letters (v1.1): per criterion J Jest or Vitest, P pytest, E Playwright (same IDs as the story test plan), S security, C contract; extra cases V validation, N negative or error, W workflow journey, K keyboard.

## US-INT01-001 - Every screen function is a contract operation with one envelope and error body, and the public path stays closed (Phase 1)

Type BE | workflow none (no workflow drawn for this epic; IA views V05 to V07) | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-INT01-001-01 | Given any function that a customer screen or an administration screen performs, when the contract is read, then there is an operation for it under /api/customer/v1 or /api/admin/v1, and the screen calls that operation; no screen uses a path that is not in the contract. | TC-INT01-001-J01 (proposed), TC-INT01-001-P01 (proposed) | Proposed |
| AC-US-INT01-001-02 | Given a response from any operation, when it is read, then a success has the envelope with data and meta and a failure has the error body with code, message, requestId and the fields that failed (the contract rules). | TC-INT01-001-J02 (proposed), TC-INT01-001-P02 (proposed) | Proposed |
| AC-US-INT01-001-03 | Given the contract files customer.v1, admin.v1 and public.v1, when the build runs the contract check, then every operation has an id, a method, a path, its roles, its errors and an example; a missing part stops the build. | TC-INT01-001-J03 (proposed), TC-INT01-001-P03 (proposed) | Proposed |
| AC-US-INT01-001-04 | Given a token for one base path, when it is used on another base path (for example a customer token on /api/admin/v1), then the call is refused with the standard error. | TC-INT01-001-J04 (proposed), TC-INT01-001-P04 (proposed) | Proposed |
| AC-US-INT01-001-05 | Given the platform's own screens and an outside caller, when they call the same operation with the same rights, then they get the same answer; no hidden path exists that only the screens can use. | TC-INT01-001-J05 (proposed), TC-INT01-001-P05 (proposed) | Proposed |
| AC-US-INT01-001-06 | Given phase 1, when the public base path is read, then it holds only the certificate check (API-PUB-01 (US-CUS07-005)) and the health probes (API-HLT-01 (US-PLT02-001), API-HLT-02 (US-PLT02-001)); no other operation is open to outside parties and no key is accepted by any operation. | TC-INT01-001-J06 (proposed), TC-INT01-001-P06 (proposed) | Proposed |
| AC-US-INT01-001-07 | Given the API is to become public, when the decision to open it is taken, then the opening needs only the key and webhook parts of this epic and the public base path, with no change to the operations that the screens use (see P-1). | TC-INT01-001-J07 (proposed), TC-INT01-001-P07 (proposed) | Proposed |
| AC-US-INT01-001-08 | Given any failure, when the answer is sent, then it has the standard failure body without stack, query or library names. | TC-INT01-001-S01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-INT01-001-N01 | negative or error | A screen calls a path that is not in the contract: the build stops and names the path. | Proposed |
| TC-INT01-001-N02 | negative or error | A customer token is used on /api/admin/v1: refused with the standard error. | Proposed |
| TC-INT01-001-N03 | negative or error | A conversation-chat call through its adapter is an internal interface and is not listed here until it is decided (open point P-9). | Proposed |
| TC-INT01-001-V01 | validation | token audience: must match the base path -> 401 or 403 with the standard error | Proposed |
| TC-INT01-001-W01 | workflow | Journey none (no workflow drawn for this epic; IA views V05 to V07): the steps of the workflow that touch this story (none) | Proposed |

## US-INT01-002 - The tenant of every call comes from the token or key, never from the request (Phase 1)

Type BE | workflow none (no workflow drawn for this epic; IA views V05 to V07) | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-INT01-002-01 | Given a signed-in user of tenant A, when they call any operation, then the tenant is read from the signed token and never from the body, the query or the address; a tenant id sent by the caller is ignored or refused. | TC-INT01-002-J01 (proposed), TC-INT01-002-P01 (proposed) | Proposed |
| AC-US-INT01-002-02 | Given a call for a record of tenant B with a valid token of tenant A, when it is made (by id or by search), then nothing is returned or changed and the answer is the same as for a record that does not exist. | TC-INT01-002-J02 (proposed), TC-INT01-002-P02 (proposed) | Proposed |
| AC-US-INT01-002-03 | Given a list operation, when it is called, then only records of the caller's tenant are returned and the total counts only those records. | TC-INT01-002-J03 (proposed), TC-INT01-002-P03 (proposed) | Proposed |
| AC-US-INT01-002-04 | Given a caller without a valid token or key, when they call a protected operation, then the call is refused with the standard error and a security entry is written. | TC-INT01-002-S01 (proposed) | Proposed |
| AC-US-INT01-002-05 | Given a signed-in user or key of tenant A, when they change an id in the request to a record of tenant B, then nothing is returned or changed. | TC-INT01-002-S02 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-INT01-002-N01 | negative or error | A record of tenant B is asked for by id or by search with a token of tenant A: the answer is the same as for a record that does not exist and nothing is changed. | Proposed |
| TC-INT01-002-N02 | negative or error | A tenant id is sent by the caller: ignored or refused with the standard error. | Proposed |
| TC-INT01-002-V01 | validation | tenant id in body, query or address: never read -> Ignored or 422 VALIDATION_FAILED | Proposed |
| TC-INT01-002-W01 | workflow | Journey none (no workflow drawn for this epic; IA views V05 to V07): the steps of the workflow that touch this story (none) | Proposed |

## US-INT01-003 - Breaking changes only in a new version, with a support time and a notice (Phase 1)

Type BE | workflow none (no workflow drawn for this epic; IA views V05 to V07) | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-INT01-003-01 | Given a change that would break a user of the API (a removed or renamed field, a new required field, a changed meaning), when it is planned, then it is made only in a new version (a new base path such as /api/customer/v2) and the old version keeps working. | TC-INT01-003-J01 (proposed), TC-INT01-003-P01 (proposed) | Proposed |
| AC-US-INT01-003-02 | Given a change that does not break users (a new optional field, a new operation), when it is made, then it is added to the current version and the contract file is updated. | TC-INT01-003-J02 (proposed), TC-INT01-003-P02 (proposed) | Proposed |
| AC-US-INT01-003-03 | Given a new version is published, when the old version is called within its support time (12 months), then it works as before; when called after that time, then it is refused with an error that names the new version. | TC-INT01-003-J03 (proposed), TC-INT01-003-P03 (proposed) | Proposed |
| AC-US-INT01-003-04 | Given a version is to be retired, when the announcement is made, then the end date is stated in the contract file and the reference page at least 6 months before the date (to confirm, P-3). | TC-INT01-003-J04 (proposed), TC-INT01-003-P04 (proposed) | Proposed |
| AC-US-INT01-003-05 | Given the build, when the contract check compares the new contract file with the last published one, then a removed or changed field or a changed required rule inside the same version stops the build. | TC-INT01-003-J05 (proposed), TC-INT01-003-P05 (proposed) | Proposed |
| AC-US-INT01-003-06 | Given the build, when the contract check runs, then a change that removes or renames a field in a published version stops the build. | TC-INT01-003-S01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-INT01-003-N01 | negative or error | An old version is called after its support time: refused with an error that names the new version. | Proposed |
| TC-INT01-003-N02 | negative or error | A retirement is announced with less than 6 months notice: the check stops the publish. | Proposed |
| TC-INT01-003-V01 | validation | notice before end date: at least 6 months (suggested) -> Publish check fails | Proposed |
| TC-INT01-003-W01 | workflow | Journey none (no workflow drawn for this epic; IA views V05 to V07): the steps of the workflow that touch this story (none) | Proposed |

## US-INT01-004 - Contract file and reference page are built from the code and are not served by production (Phase 1)

Type BE | workflow none (no workflow drawn for this epic; IA views V05 to V07) | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-INT01-004-01 | Given the API, when a developer asks for the contract file, then a downloadable OpenAPI file for each base path is available and matches the running code. | TC-INT01-004-J01 (proposed), TC-INT01-004-P01 (proposed) | Proposed |
| AC-US-INT01-004-02 | Given the API, when a developer opens the reference page, then it shows every operation with its parameters, answers, errors and examples and lets the developer try a call against the test environment with a test key. | TC-INT01-004-J02 (proposed), TC-INT01-004-P02 (proposed) | Proposed |
| AC-US-INT01-004-03 | Given the production environment, when the reference page is requested there, then it is not served by production; it is delivered with the contract and served offline or in the test environment (see P-4). | TC-INT01-004-J03 (proposed), TC-INT01-004-P03 (proposed) | Proposed |
| AC-US-INT01-004-04 | Given production, when it is inspected, then it serves no interactive reference page or debug endpoint, and the contract file is the only description given. | TC-INT01-004-S01 (proposed) | Proposed |
| AC-US-INT01-004-05 | Given an origin that is not on the allow-list, when it calls the API from a browser, then the call is refused. | TC-INT01-004-S02 (proposed) | Proposed |
| AC-US-INT01-004-06 | Given any failure, when the answer is sent, then it has the standard failure body without stack, query or library names. | TC-INT01-004-S03 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-INT01-004-N01 | negative or error | The page is requested on production: not served. | Proposed |
| TC-INT01-004-N02 | negative or error | A call comes from an origin that is not on the allow-list: refused. | Proposed |
| TC-INT01-004-W01 | workflow | Journey none (no workflow drawn for this epic; IA views V05 to V07): the steps of the workflow that touch this story (none) | Proposed |

## US-INT01-005 - Tenant Administrator creates and lists API keys (Later phase)

Type BE | workflow none (no workflow drawn for this epic; IA views V05 to V07) | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-INT01-005-01 | Given a Tenant Administrator, when they create an API key (later phase; no contract operation yet, see P-2) with a name and one or more allowed actions, then the key is made, the list shows its name, allowed actions, created time and last used time, and an audit entry is written. | TC-INT01-005-J01 (proposed), TC-INT01-005-P01 (proposed) | Proposed |
| AC-US-INT01-005-02 | Given the key creation form, when the name is empty, when no action is chosen, or when an action is chosen that is not on the list of allowed actions, then the request is refused with the fields that failed and no key is made. | TC-INT01-005-J02 (proposed), TC-INT01-005-P02 (proposed) | Proposed |
| AC-US-INT01-005-03 | Given a Tenant Administrator of tenant A, when they list keys, then only keys of tenant A are shown; a Content Owner, a Dealer Administrator and a Customer cannot create, list or revoke keys. | TC-INT01-005-J03 (proposed), TC-INT01-005-P03 (proposed) | Proposed |
| AC-US-INT01-005-04 | Given a key is created, when the creation answer is sent, then the full key is shown once; when the list or any later read is made, then the full key is never returned, only a short end part for recognition. | TC-INT01-005-J04 (proposed), TC-INT01-005-P04 (proposed) | Proposed |
| AC-US-INT01-005-05 | Given a role that is not Tenant Administrator, when it calls key or webhook operations directly (even if a button is hidden), then the call is refused and logged. | TC-INT01-005-S01 (proposed) | Proposed |
| AC-US-INT01-005-06 | Given a key name, an address, an event name or any field, when it has a wrong type, length or format or hostile text, then it is refused with the standard error and treated as plain text. | TC-INT01-005-S02 (proposed) | Proposed |
| AC-US-INT01-005-07 | Given a sort or filter name on the key list or the event log that is not on the list, when it is sent, then it is refused. | TC-INT01-005-S03 (proposed) | Proposed |
| AC-US-INT01-005-08 | Given a key creation or revoke sent twice (double click, retry), when the second arrives, then it has no second effect and no second key is made. | TC-INT01-005-S04 (proposed) | Proposed |
| AC-US-INT01-005-09 | Given key creation, key revoke, a change of allowed actions, and a webhook registration or removal, when they happen, then an entry with who, what, when and from where is written and cannot be changed afterwards. | TC-INT01-005-S05 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-INT01-005-N01 | negative or error | Name empty, no action chosen or an action not on the list: refused with the failed fields and no key is made. | Proposed |
| TC-INT01-005-N02 | negative or error | A Content Owner, Dealer Administrator or Customer calls create or list: refused and logged. | Proposed |
| TC-INT01-005-N03 | negative or error | The same creation is sent twice (double click, retry): one key only. | Proposed |
| TC-INT01-005-N04 | negative or error | A sort or filter name that is not on the list: refused. | Proposed |
| TC-INT01-005-V01 | validation | name: required, 1 to 80, plain text -> 422 VALIDATION_FAILED with the field | Proposed |
| TC-INT01-005-V02 | validation | allowedActions: at least one, each on the list -> 422 VALIDATION_FAILED with the field | Proposed |
| TC-INT01-005-V03 | validation | sort and filter names: on the fixed list -> 422 VALIDATION_FAILED | Proposed |
| TC-INT01-005-W01 | workflow | Journey none (no workflow drawn for this epic; IA views V05 to V07): the steps of the workflow that touch this story (none) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-INT01-005-C01 | TBD-INT01-C01 | pytest | Proposed |
| TC-INT01-005-C02 | TBD-INT01-C02 | pytest | Proposed |

## US-INT01-006 - Tenant Administrator revokes a key and changes its allowed actions (Later phase)

Type BE | workflow none (no workflow drawn for this epic; IA views V05 to V07) | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-INT01-006-01 | Given a key, when the Tenant Administrator revokes it, then the next call with that key is refused with the standard error, the list shows it as revoked with the time, and an audit entry is written; a second revoke has no further effect. | TC-INT01-006-J01 (proposed), TC-INT01-006-P01 (proposed) | Proposed |
| AC-US-INT01-006-02 | Given a key, when its actions are changed or it is revoked, then the new rights apply from the next call and the change is in the audit log with who and when. | TC-INT01-006-S01 (proposed) | Proposed |
| AC-US-INT01-006-03 | Given a key that is revoked or a version that is retired, when it is used, then it is refused and its status does not change back by a later request. | TC-INT01-006-S02 (proposed) | Proposed |
| AC-US-INT01-006-04 | Given key creation, key revoke, a change of allowed actions, and a webhook registration or removal, when they happen, then an entry with who, what, when and from where is written and cannot be changed afterwards. | TC-INT01-006-S03 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-INT01-006-N01 | negative or error | A revoke arrives while a call is running: the next call is refused at once. | Proposed |
| TC-INT01-006-N02 | negative or error | A change is asked for a revoked key: refused, status unchanged. | Proposed |
| TC-INT01-006-N03 | negative or error | A key of another tenant is named: the answer is the same as for a missing key. | Proposed |
| TC-INT01-006-V01 | validation | allowedActions: each on the list -> 422 VALIDATION_FAILED | Proposed |
| TC-INT01-006-V02 | validation | ratePerMinute: not above the tenant limit -> 422 naming the allowed maximum | Proposed |
| TC-INT01-006-W01 | workflow | Journey none (no workflow drawn for this epic; IA views V05 to V07): the steps of the workflow that touch this story (none) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-INT01-006-C03 | TBD-INT01-C03 | pytest | Proposed |
| TC-INT01-006-C04 | TBD-INT01-C04 | pytest | Proposed |

## US-INT01-007 - Keys and webhook secrets are random, stored as hash or in the secrets store, and shown once (Later phase)

Type BE | workflow none (no workflow drawn for this epic; IA views V05 to V07) | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-INT01-007-01 | Given the stored data of a key, when it is read directly, then only a one-way hash is found and the key cannot be read back from it; a lost key cannot be shown again and a new key must be made. | TC-INT01-007-J01 (proposed), TC-INT01-007-P01 (proposed) | Proposed |
| AC-US-INT01-007-02 | Given a key is created, when it is shown, then the answer is not stored in logs, audit entries or browser history, and tells the browser and proxies not to keep it. | TC-INT01-007-J02 (proposed), TC-INT01-007-P02 (proposed) | Proposed |
| AC-US-INT01-007-03 | Given a key or a webhook secret, when it is created, then it comes from the platform's secure random source, is long enough not to be guessed, and is not written to logs, responses after creation or test data. | TC-INT01-007-S01 (proposed) | Proposed |
| AC-US-INT01-007-04 | Given the stored form of a key, when it is read, then it is a one-way hash; the signing secret of a webhook is held in the secrets store and shown once only. | TC-INT01-007-S02 (proposed) | Proposed |
| AC-US-INT01-007-05 | Given a response that carries a new key or secret, when it is returned, then it tells browsers and proxies not to store it. | TC-INT01-007-S03 (proposed) | Proposed |
| AC-US-INT01-007-06 | Given the logs and the event log, when they are scanned, then no key, secret or personal value is present. | TC-INT01-007-S04 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-INT01-007-N01 | negative or error | A lost key: it cannot be shown again; a new key is made and the old one revoked. | Proposed |
| TC-INT01-007-N02 | negative or error | A log, audit entry or test data contains a key: the log scan fails the build. | Proposed |
| TC-INT01-007-W01 | workflow | Journey none (no workflow drawn for this epic; IA views V05 to V07): the steps of the workflow that touch this story (none) | Proposed |

## US-INT01-008 - A call with a key is checked for tenant, allowed action and call rate, and is counted (Later phase)

Type BE | workflow none (no workflow drawn for this epic; IA views V05 to V07) | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-INT01-008-01 | Given a key with only the action 'read progress', when it calls an operation for another action (for example issue a certificate), then the call is refused and logged; when it calls a read-progress operation, then the answer is given for its own tenant only. | TC-INT01-008-J01 (proposed), TC-INT01-008-P01 (proposed) | Proposed |
| AC-US-INT01-008-02 | Given each key has a call rate limit (a default of 60 calls a minute, set per key by the Tenant Administrator within the tenant limit), when a call exceeds it, then it is refused with the limit error and the limit headers (X-RateLimit-Limit, X-RateLimit-Remaining, suggested names in the contract) and the next call after the window is accepted. | TC-INT01-008-J02 (proposed), TC-INT01-008-P02 (proposed) | Proposed |
| AC-US-INT01-008-03 | Given a key is used, when a call is accepted, then the use count of the key goes up by one and its last used time is updated; a refused call is counted separately. | TC-INT01-008-J03 (proposed), TC-INT01-008-P03 (proposed) | Proposed |
| AC-US-INT01-008-04 | Given calls above the rate limit of a key, a page size above the maximum, or a request above the size limit, when they are sent, then they are refused or limited with the standard error. | TC-INT01-008-S01 (proposed) | Proposed |
| AC-US-INT01-008-05 | Given an outside call with an expired, revoked or unknown key, when it is made, then the answer does not say which of the three it is. | TC-INT01-008-S02 (proposed) | Proposed |
| AC-US-INT01-008-06 | Given many failed calls with wrong keys from one source, when the limit is passed, then further calls from it are limited and an alert is raised. | TC-INT01-008-S03 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-INT01-008-N01 | negative or error | A key is revoked while a call runs: the next call is refused. | Proposed |
| TC-INT01-008-N02 | negative or error | A key passes its limit: refused until the window ends. | Proposed |
| TC-INT01-008-N03 | negative or error | A request above the size limit or page maximum: refused with the standard error. | Proposed |
| TC-INT01-008-V01 | validation | key: present and valid -> 401 with one neutral answer | Proposed |
| TC-INT01-008-W01 | workflow | Journey none (no workflow drawn for this epic; IA views V05 to V07): the steps of the workflow that touch this story (none) | Proposed |

## US-INT01-009 - Tenant Administrator reads the use of a key and sets its call rate (Later phase)

Type BE | workflow none (no workflow drawn for this epic; IA views V05 to V07) | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-INT01-009-01 | Given a Tenant Administrator, when they read the use of a key, then they see the number of calls, refused calls and the last used time for a chosen period; a key with no use shows 0 and 'never used'. | TC-INT01-009-J01 (proposed), TC-INT01-009-P01 (proposed) | Proposed |
| AC-US-INT01-009-02 | Given a rate limit that is set higher than the limit the tenant has (EPIC-TNT-02), when it is saved, then it is refused with a message that names the allowed maximum. | TC-INT01-009-J02 (proposed), TC-INT01-009-P02 (proposed) | Proposed |
| AC-US-INT01-009-03 | Given calls above the rate limit of a key, a page size above the maximum, or a request above the size limit, when they are sent, then they are refused or limited with the standard error. | TC-INT01-009-S01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-INT01-009-N01 | negative or error | A period that ends before it starts is refused. | Proposed |
| TC-INT01-009-N02 | negative or error | A key of another tenant is named: the answer is the same as for a missing key. | Proposed |
| TC-INT01-009-V01 | validation | from, to: valid dates, to not before from -> 422 VALIDATION_FAILED | Proposed |
| TC-INT01-009-W01 | workflow | Journey none (no workflow drawn for this epic; IA views V05 to V07): the steps of the workflow that touch this story (none) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-INT01-009-C05 | TBD-INT01-C05 | pytest | Proposed |

## US-INT01-010 - Tenant Administrator registers web addresses and chooses events (Later phase)

Type BE | workflow none (no workflow drawn for this epic; IA views V05 to V07) | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-INT01-010-01 | Given a Tenant Administrator, when they register a web address and choose events (later phase; no contract operation yet, see P-2), then the registration is saved for their tenant, shows in the list, and an audit entry is written. | TC-INT01-010-J01 (proposed), TC-INT01-010-P01 (proposed) | Proposed |
| AC-US-INT01-010-02 | Given the registration, when the address is empty, is not a secure address (https), is not a valid address, points to an internal or private network, or no event is chosen, then it is refused with the fields that failed and nothing is saved. | TC-INT01-010-J02 (proposed), TC-INT01-010-P02 (proposed) | Proposed |
| AC-US-INT01-010-03 | Given the list of events, when the Tenant Administrator reads it, then it shows only events that the platform really sends (for example module completed, stage completed, coupon redeemed); the final list is to be agreed (P-5). | TC-INT01-010-J03 (proposed), TC-INT01-010-P03 (proposed) | Proposed |
| AC-US-INT01-010-04 | Given a role that is not Tenant Administrator, when it calls key or webhook operations directly (even if a button is hidden), then the call is refused and logged. | TC-INT01-010-S01 (proposed) | Proposed |
| AC-US-INT01-010-05 | Given the stored form of a key, when it is read, then it is a one-way hash; the signing secret of a webhook is held in the secrets store and shown once only. | TC-INT01-010-S02 (proposed) | Proposed |
| AC-US-INT01-010-06 | Given a key name, an address, an event name or any field, when it has a wrong type, length or format or hostile text, then it is refused with the standard error and treated as plain text. | TC-INT01-010-S03 (proposed) | Proposed |
| AC-US-INT01-010-07 | Given key creation, key revoke, a change of allowed actions, and a webhook registration or removal, when they happen, then an entry with who, what, when and from where is written and cannot be changed afterwards. | TC-INT01-010-S04 (proposed) | Proposed |
| AC-US-INT01-010-08 | Given a web address supplied by a Tenant Administrator, when the server would send a message to it, then it is refused unless it is a secure public address; internal and private network addresses are refused at registration and at sending, and the platform follows no redirect to such an address. | TC-INT01-010-S05 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-INT01-010-N01 | negative or error | Address empty, not https, not valid, internal or private, or no event chosen: refused with the failed fields and nothing saved. | Proposed |
| TC-INT01-010-N02 | negative or error | A non-administrator role calls it directly: refused and logged. | Proposed |
| TC-INT01-010-N03 | negative or error | The event list names an event the platform does not send: it cannot be chosen. | Proposed |
| TC-INT01-010-V01 | validation | address: https, valid, public host, at most 2000 -> 422 VALIDATION_FAILED with the field | Proposed |
| TC-INT01-010-V02 | validation | events: at least one, each on the list -> 422 VALIDATION_FAILED with the field | Proposed |
| TC-INT01-010-W01 | workflow | Journey none (no workflow drawn for this epic; IA views V05 to V07): the steps of the workflow that touch this story (none) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-INT01-010-C06 | TBD-INT01-C06 | pytest | Proposed |
| TC-INT01-010-C07 | TBD-INT01-C07 | pytest | Proposed |
| TC-INT01-010-C08 | TBD-INT01-C08 | pytest | Proposed |

## US-INT01-011 - Platform sends signed event messages from a queue and retries them (Later phase)

Type INT | workflow none (no workflow drawn for this epic; IA views V05 to V07) | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-INT01-011-01 | Given an event that the tenant did not choose, when it occurs, then no message is sent; given an event that the tenant chose, when it occurs, then one message is sent to each registered address that chose it. | TC-INT01-011-P01 (proposed), TC-INT01-011-E01 (proposed) | Proposed |
| AC-US-INT01-011-02 | Given an event occurs, when the message is sent, then it carries a stable event id, the event type, the time and the tenant, and a signature with a time stamp so that the receiver can check that it is genuine and not old. | TC-INT01-011-P02 (proposed), TC-INT01-011-E02 (proposed) | Proposed |
| AC-US-INT01-011-03 | Given a receiver that answers with an error or does not answer within the time limit, when the message was sent, then it is retried with a longer wait each time up to a stated number of tries (5 tries over about 24 hours), then marked failed and an alarm is raised. | TC-INT01-011-P03 (proposed), TC-INT01-011-E03 (proposed) | Proposed |
| AC-US-INT01-011-04 | Given an event occurs in a request (for example a stage is completed), when the customer's own request finishes, then it is not slowed or failed by the sending; the message is put on a queue in the same step as the change and sent by the background worker. | TC-INT01-011-P04 (proposed), TC-INT01-011-E04 (proposed) | Proposed |
| AC-US-INT01-011-05 | Given a message is retried, when the receiver gets it again, then it has the same event id, so a receiver can ignore the second copy. | TC-INT01-011-P05 (proposed), TC-INT01-011-E05 (proposed) | Proposed |
| AC-US-INT01-011-06 | Given a tenant has several addresses, when one is failing, then messages to the other addresses are not delayed. | TC-INT01-011-P06 (proposed), TC-INT01-011-E06 (proposed) | Proposed |
| AC-US-INT01-011-07 | Given an event message, when it is made, then it is signed with a time stamp, and the platform's own check of incoming signed calls (for example from a provider) refuses a wrong, changed or old signature. | TC-INT01-011-S01 (proposed) | Proposed |
| AC-US-INT01-011-08 | Given a queue message for a webhook, when it is read by the worker, then only plain data is accepted and the message of one tenant is never sent to an address of another tenant. | TC-INT01-011-S02 (proposed) | Proposed |
| AC-US-INT01-011-09 | Given a web address supplied by a Tenant Administrator, when the server would send a message to it, then it is refused unless it is a secure public address; internal and private network addresses are refused at registration and at sending, and the platform follows no redirect to such an address. | TC-INT01-011-S03 (proposed) | Proposed |
| AC-US-INT01-011-10 | Given a slow or failing receiver, when the platform calls it, then the call times out, retries wait longer each time and stop after a stated number, and no internal detail is put in the log shown to the tenant. | TC-INT01-011-S04 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-INT01-011-N01 | negative or error | The customer's own request finishes first: the sending never slows or fails it. | Proposed |
| TC-INT01-011-N02 | negative or error | An address is down for long: messages stay in the log as failed. | Proposed |
| TC-INT01-011-N03 | negative or error | The queue holds a message of one tenant: it is never sent to an address of another tenant. | Proposed |
| TC-INT01-011-N04 | negative or error | An address now points to a private network: refused at sending. | Proposed |
| TC-INT01-011-V01 | validation | queue message: plain data with a schema -> Refused and sent to the dead letter | Proposed |
| TC-INT01-011-W01 | workflow | Journey none (no workflow drawn for this epic; IA views V05 to V07): the steps of the workflow that touch this story (none) | Proposed |

## US-INT01-012 - Tenant Administrator reads the log of the event messages sent (Later phase)

Type BE | workflow none (no workflow drawn for this epic; IA views V05 to V07) | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-INT01-012-01 | Given a Tenant Administrator, when they open the event log, then they see for each message the event, the address, the time, the state (sent, failed, retried), the number of tries and the answer code of the receiver; they can filter by state and by time. | TC-INT01-012-J01 (proposed), TC-INT01-012-P01 (proposed) | Proposed |
| AC-US-INT01-012-02 | Given the event log, when it is read by tenant A, then only messages of tenant A are shown; the body of the message is not shown with personal data beyond what the event carries. | TC-INT01-012-J02 (proposed), TC-INT01-012-P02 (proposed) | Proposed |
| AC-US-INT01-012-03 | Given no message has been sent, when the log is read, then it is empty and says so; given a failed message, when it is read, then it shows the last error text without secret values. | TC-INT01-012-J03 (proposed), TC-INT01-012-P03 (proposed) | Proposed |
| AC-US-INT01-012-04 | Given a sort or filter name on the key list or the event log that is not on the list, when it is sent, then it is refused. | TC-INT01-012-S01 (proposed) | Proposed |
| AC-US-INT01-012-05 | Given the logs and the event log, when they are scanned, then no key, secret or personal value is present. | TC-INT01-012-S02 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-INT01-012-N01 | negative or error | A sort or filter name not on the list: refused. | Proposed |
| TC-INT01-012-N02 | negative or error | A message of another tenant: not shown. | Proposed |
| TC-INT01-012-N03 | negative or error | No message yet: the answer is empty and says so. | Proposed |
| TC-INT01-012-V01 | validation | state, from, to, sort: from the fixed lists and valid dates -> 422 VALIDATION_FAILED | Proposed |
| TC-INT01-012-W01 | workflow | Journey none (no workflow drawn for this epic; IA views V05 to V07): the steps of the workflow that touch this story (none) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-INT01-012-C09 | TBD-INT01-C09 | pytest | Proposed |

