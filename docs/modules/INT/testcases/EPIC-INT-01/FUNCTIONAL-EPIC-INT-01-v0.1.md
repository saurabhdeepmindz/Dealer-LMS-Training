# Functional detail - EPIC-INT-01 (v0.1)

Colours: black text is stated; text marked (suggested) is a project suggestion for the client to confirm.

[TOC]

## 1. Purpose and how to read

This document gives, for every functional test case of the epic, the detail a tester needs before the test is written: the layer, the Given / When / Then in plain words taken from the story, the expected status code or screen state, the audit record, the test-data set and the sub-task card that carries the test. The case ids are exactly the ids of the trace file of the epic. It is generated from `stories.json`, the trace csv, the SUBTASKS documents, the high-fidelity pages and the test-data index; do not edit it by hand.

| Item | Value |
|---|---|
| Epic | EPIC-INT-01 Public API, API keys and webhooks |
| Stories | 12 |
| Letters | J unit, P pytest API, E Playwright, N alternative flow or error, V field rule, C contract, K keyboard (new) |
| Not repeated here | S security cases and W workflow cases of the trace (own documents) |
| Layers | BE story: J Jest, P pytest. FE story: J Vitest, E Playwright. INT story: P pytest, E Playwright. N and V: pytest (BE, INT) or Vitest (FE). C: pytest if the story owns the contract, else Playwright |

| Kind | Cases |
|---|---|
| J | 36 |
| P | 42 |
| E | 6 |
| N | 33 |
| V | 14 |
| C | 9 |
| Total of the trace kinds above | 140 |
| K (new keyboard cases, 0 dialogs x 4 rules) | 0 |

## 2. US-INT01-001 Every screen function is a contract operation with one envelope and error body, and the public path stays closed (Phase 1)

Type BE | actor Developer of an outside system | screens - | test pack card ST-INT01-001-IN-01 (test pack) | data sets (story level) D3, D6

### Criterion cases (J, P, E)

| Case | Layer | Given | When | Then | Code or screen state | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-INT01-001-J01 | Jest unit | any function that a customer screen or an administration screen performs | the contract is read | there is an operation for it under /api/customer/v1 or /api/admin/v1, and the screen calls that operation; no screen uses a path that is not in the contract | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D6 Customers and progress states | ST-INT01-001-IN-01 (test pack) |
| TC-INT01-001-P01 | pytest API | any function that a customer screen or an administration screen performs | the contract is read | there is an operation for it under /api/customer/v1 or /api/admin/v1, and the screen calls that operation; no screen uses a path that is not in the contract | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D6 Customers and progress states | ST-INT01-001-IN-01 (test pack) |
| TC-INT01-001-J02 | Jest unit | a response from any operation | it is read | a success has the envelope with data and meta and a failure has the error body with code, message, requestId and the fields that failed (the contract rules) | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D6 Customers and progress states | ST-INT01-001-IN-01 (test pack) |
| TC-INT01-001-P02 | pytest API | a response from any operation | it is read | a success has the envelope with data and meta and a failure has the error body with code, message, requestId and the fields that failed (the contract rules) | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D6 Customers and progress states | ST-INT01-001-IN-01 (test pack) |
| TC-INT01-001-J03 | Jest unit | the contract files customer.v1, admin.v1 and public.v1 | the build runs the contract check | every operation has an id, a method, a path, its roles, its errors and an example; a missing part stops the build | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D6 Customers and progress states | ST-INT01-001-IN-01 (test pack) |
| TC-INT01-001-P03 | pytest API | the contract files customer.v1, admin.v1 and public.v1 | the build runs the contract check | every operation has an id, a method, a path, its roles, its errors and an example; a missing part stops the build | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D6 Customers and progress states | ST-INT01-001-IN-01 (test pack) |
| TC-INT01-001-J04 | Jest unit | a token for one base path | it is used on another base path (for example a customer token on /api/admin/v1) | the call is refused with the standard error | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D6 Customers and progress states, D5 Dealers and QR codes | ST-INT01-001-IN-01 (test pack) |
| TC-INT01-001-P04 | pytest API | a token for one base path | it is used on another base path (for example a customer token on /api/admin/v1) | the call is refused with the standard error | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D6 Customers and progress states, D5 Dealers and QR codes | ST-INT01-001-IN-01 (test pack) |
| TC-INT01-001-J05 | Jest unit | the platform's own screens and an outside caller | they call the same operation with the same rights | they get the same answer; no hidden path exists that only the screens can use | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D6 Customers and progress states | ST-INT01-001-IN-01 (test pack) |
| TC-INT01-001-P05 | pytest API | the platform's own screens and an outside caller | they call the same operation with the same rights | they get the same answer; no hidden path exists that only the screens can use | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D6 Customers and progress states | ST-INT01-001-IN-01 (test pack) |
| TC-INT01-001-J06 | Jest unit | phase 1 | the public base path is read | it holds only the certificate check (API-PUB-01 (US-CUS07-005)) and the health probes (API-HLT-01 (US-PLT02-001), API-HLT-02 (US-PLT02-001)); no other operation is open to outside parties and no key is accepted by any operation | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D6 Customers and progress states | ST-INT01-001-IN-01 (test pack) |
| TC-INT01-001-P06 | pytest API | phase 1 | the public base path is read | it holds only the certificate check (API-PUB-01 (US-CUS07-005)) and the health probes (API-HLT-01 (US-PLT02-001), API-HLT-02 (US-PLT02-001)); no other operation is open to outside parties and no key is accepted by any operation | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D6 Customers and progress states | ST-INT01-001-IN-01 (test pack) |
| TC-INT01-001-J07 | Jest unit | the API is to become public | the decision to open it is taken | the opening needs only the key and webhook parts of this epic and the public base path, with no change to the operations that the screens use (see P-1) | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D6 Customers and progress states | ST-INT01-001-IN-01 (test pack) |
| TC-INT01-001-P07 | pytest API | the API is to become public | the decision to open it is taken | the opening needs only the key and webhook parts of this epic and the public base path, with no change to the operations that the screens use (see P-1) | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D6 Customers and progress states | ST-INT01-001-IN-01 (test pack) |

### Alternative flow and error cases (N)

| Case | Layer | Given | When (alternative flow or error) | Then | Status code or screen state | Error row | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|---|
| TC-INT01-001-N01 | pytest API | the normal flow of the story has started (The build runs the contract check, or a call is made on a base path.) | A screen calls a path that is not in the contract: the build stops and names the path. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | ContractViolationException - A contract part is missing or a screen path is not in the contract -> Build stops with the operation or path named | none stated by the story | D3 Staff accounts, D6 Customers and progress states | ST-INT01-001-IN-01 (test pack) |
| TC-INT01-001-N02 | pytest API | the normal flow of the story has started (The build runs the contract check, or a call is made on a base path.) | A customer token is used on /api/admin/v1: refused with the standard error. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | WrongBasePathException - Token for another base path -> Standard error, call logged | none stated by the story | D3 Staff accounts, D6 Customers and progress states, D5 Dealers and QR codes | ST-INT01-001-IN-01 (test pack) |
| TC-INT01-001-N03 | pytest API | the normal flow of the story has started (The build runs the contract check, or a call is made on a base path.) | A conversation-chat call through its adapter is an internal interface and is not listed here until it is decided (open point P-9). (suggested) | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated by the story | D3 Staff accounts, D6 Customers and progress states | ST-INT01-001-IN-01 (test pack) |

### Validation cases (V)

| Case | Layer | Field | Rule | Expected | Status code or screen state | Boundary values to try | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-INT01-001-V01 | pytest API | token audience | must match the base path | 401 or 403 with the standard error | 401, 403 | empty (field missing or blank): refused<br>wrong type (a number or an object where text is expected, and the reverse): refused<br>too long (10,000 characters): refused or cut as the rule says, nothing saved | D3 Staff accounts, D6 Customers and progress states, D5 Dealers and QR codes | ST-INT01-001-IN-01 (test pack) |

## 3. US-INT01-002 The tenant of every call comes from the token or key, never from the request (Phase 1)

Type BE | actor Tenant Administrator | screens - | test pack card ST-INT01-002-BE-01 (test pack) | data sets (story level) D3, D2

### Criterion cases (J, P, E)

| Case | Layer | Given | When | Then | Code or screen state | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-INT01-002-J01 | Jest unit | a signed-in user of tenant A | they call any operation | the tenant is read from the signed token and never from the body, the query or the address; a tenant id sent by the caller is ignored or refused | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D2 Tenants, D5 Dealers and QR codes | ST-INT01-002-BE-01 (test pack) |
| TC-INT01-002-P01 | pytest API | a signed-in user of tenant A | they call any operation | the tenant is read from the signed token and never from the body, the query or the address; a tenant id sent by the caller is ignored or refused | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D2 Tenants, D5 Dealers and QR codes | ST-INT01-002-BE-01 (test pack) |
| TC-INT01-002-J02 | Jest unit | a call for a record of tenant B with a valid token of tenant A | it is made (by id or by search) | nothing is returned or changed and the answer is the same as for a record that does not exist | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D2 Tenants, D5 Dealers and QR codes | ST-INT01-002-BE-01 (test pack) |
| TC-INT01-002-P02 | pytest API | a call for a record of tenant B with a valid token of tenant A | it is made (by id or by search) | nothing is returned or changed and the answer is the same as for a record that does not exist | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D2 Tenants, D5 Dealers and QR codes | ST-INT01-002-BE-01 (test pack) |
| TC-INT01-002-J03 | Jest unit | a list operation | it is called | only records of the caller's tenant are returned and the total counts only those records | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D2 Tenants | ST-INT01-002-BE-01 (test pack) |
| TC-INT01-002-P03 | pytest API | a list operation | it is called | only records of the caller's tenant are returned and the total counts only those records | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D2 Tenants | ST-INT01-002-BE-01 (test pack) |

### Alternative flow and error cases (N)

| Case | Layer | Given | When (alternative flow or error) | Then | Status code or screen state | Error row | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|---|
| TC-INT01-002-N01 | pytest API | the normal flow of the story has started (Any call to any operation.) | A record of tenant B is asked for by id or by search with a token of tenant A: the answer is the same as for a record that does not exist and nothing is changed. | the result written in the flow; nothing outside it changes | 404 | NotFoundException - Record of another tenant -> 404 as for a missing record | none stated by the story | D3 Staff accounts, D2 Tenants, D5 Dealers and QR codes | ST-INT01-002-BE-01 (test pack) |
| TC-INT01-002-N02 | pytest API | the normal flow of the story has started (Any call to any operation.) | A tenant id is sent by the caller: ignored or refused with the standard error. | the result written in the flow; nothing outside it changes | 401 | UnauthorizedException - No valid token or key -> 401 standard error, security entry | none stated by the story | D3 Staff accounts, D2 Tenants | ST-INT01-002-BE-01 (test pack) |

### Validation cases (V)

| Case | Layer | Field | Rule | Expected | Status code or screen state | Boundary values to try | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-INT01-002-V01 | pytest API | tenant id in body, query or address | never read | Ignored or 422 VALIDATION_FAILED | 422 VALIDATION_FAILED | empty: as the rule says (accepted when the field is optional)<br>wrong type (a number or an object where text is expected, and the reverse): refused<br>too long (10,000 characters): refused or cut as the rule says, nothing saved | D3 Staff accounts, D2 Tenants | ST-INT01-002-BE-01 (test pack) |

## 4. US-INT01-003 Breaking changes only in a new version, with a support time and a notice (Phase 1)

Type BE | actor Developer of an outside system | screens - | test pack card ST-INT01-003-IN-01 (test pack) | data sets (story level) D3

### Criterion cases (J, P, E)

| Case | Layer | Given | When | Then | Code or screen state | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-INT01-003-J01 | Jest unit | a change that would break a user of the API (a removed or renamed field, a new required field, a changed meaning) | it is planned | it is made only in a new version (a new base path such as /api/customer/v2) and the old version keeps working | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts | ST-INT01-003-IN-01 (test pack) |
| TC-INT01-003-P01 | pytest API | a change that would break a user of the API (a removed or renamed field, a new required field, a changed meaning) | it is planned | it is made only in a new version (a new base path such as /api/customer/v2) and the old version keeps working | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts | ST-INT01-003-IN-01 (test pack) |
| TC-INT01-003-J02 | Jest unit | a change that does not break users (a new optional field, a new operation) | it is made | it is added to the current version and the contract file is updated | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts | ST-INT01-003-IN-01 (test pack) |
| TC-INT01-003-P02 | pytest API | a change that does not break users (a new optional field, a new operation) | it is made | it is added to the current version and the contract file is updated | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts | ST-INT01-003-IN-01 (test pack) |
| TC-INT01-003-J03 | Jest unit | a new version is published | the old version is called within its support time (12 months) | it works as before; when called after that time, then it is refused with an error that names the new version | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts | ST-INT01-003-IN-01 (test pack) |
| TC-INT01-003-P03 | pytest API | a new version is published | the old version is called within its support time (12 months) | it works as before; when called after that time, then it is refused with an error that names the new version | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts | ST-INT01-003-IN-01 (test pack) |
| TC-INT01-003-J04 | Jest unit | a version is to be retired | the announcement is made | the end date is stated in the contract file and the reference page at least 6 months before the date (to confirm, P-3) | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts | ST-INT01-003-IN-01 (test pack) |
| TC-INT01-003-P04 | pytest API | a version is to be retired | the announcement is made | the end date is stated in the contract file and the reference page at least 6 months before the date (to confirm, P-3) | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts | ST-INT01-003-IN-01 (test pack) |
| TC-INT01-003-J05 | Jest unit | the build | the contract check compares the new contract file with the last published one | a removed or changed field or a changed required rule inside the same version stops the build | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts | ST-INT01-003-IN-01 (test pack) |
| TC-INT01-003-P05 | pytest API | the build | the contract check compares the new contract file with the last published one | a removed or changed field or a changed required rule inside the same version stops the build | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts | ST-INT01-003-IN-01 (test pack) |

### Alternative flow and error cases (N)

| Case | Layer | Given | When (alternative flow or error) | Then | Status code or screen state | Error row | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|---|
| TC-INT01-003-N01 | pytest API | the normal flow of the story has started (A change to the contract is planned, built or published, or an old version is called.) | An old version is called after its support time: refused with an error that names the new version. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | VersionRetiredException - Old version called after its end date -> Standard error naming the new version | none stated by the story | D3 Staff accounts | ST-INT01-003-IN-01 (test pack) |
| TC-INT01-003-N02 | pytest API | the normal flow of the story has started (A change to the contract is planned, built or published, or an old version is called.) | A retirement is announced with less than 6 months notice: the check stops the publish. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated by the story | D3 Staff accounts | ST-INT01-003-IN-01 (test pack) |

### Validation cases (V)

| Case | Layer | Field | Rule | Expected | Status code or screen state | Boundary values to try | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-INT01-003-V01 | pytest API | notice before end date | at least 6 months (suggested) | Publish check fails | refusal as the outcome says | 5 characters (below the minimum): refused<br>6 characters (the minimum): accepted<br>empty: as the rule says (accepted when the field is optional)<br>wrong type (a number or an object where text is expected, and the reverse): refused<br>too long (10,000 characters): refused or cut as the rule says, nothing saved | D3 Staff accounts | ST-INT01-003-IN-01 (test pack) |

## 5. US-INT01-004 Contract file and reference page are built from the code and are not served by production (Phase 1)

Type BE | actor Developer of an outside system | screens - | test pack card ST-INT01-004-IN-01 (test pack) | data sets (story level) D3

### Criterion cases (J, P, E)

| Case | Layer | Given | When | Then | Code or screen state | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-INT01-004-J01 | Jest unit | the API | a developer asks for the contract file | a downloadable OpenAPI file for each base path is available and matches the running code | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts | ST-INT01-004-IN-01 (test pack) |
| TC-INT01-004-P01 | pytest API | the API | a developer asks for the contract file | a downloadable OpenAPI file for each base path is available and matches the running code | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts | ST-INT01-004-IN-01 (test pack) |
| TC-INT01-004-J02 | Jest unit | the API | a developer opens the reference page | it shows every operation with its parameters, answers, errors and examples and lets the developer try a call against the test environment with a test key | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts | ST-INT01-004-IN-01 (test pack) |
| TC-INT01-004-P02 | pytest API | the API | a developer opens the reference page | it shows every operation with its parameters, answers, errors and examples and lets the developer try a call against the test environment with a test key | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts | ST-INT01-004-IN-01 (test pack) |
| TC-INT01-004-J03 | Jest unit | the production environment | the reference page is requested there | it is not served by production; it is delivered with the contract and served offline or in the test environment (see P-4) | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts | ST-INT01-004-IN-01 (test pack) |
| TC-INT01-004-P03 | pytest API | the production environment | the reference page is requested there | it is not served by production; it is delivered with the contract and served offline or in the test environment (see P-4) | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts | ST-INT01-004-IN-01 (test pack) |

### Alternative flow and error cases (N)

| Case | Layer | Given | When (alternative flow or error) | Then | Status code or screen state | Error row | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|---|
| TC-INT01-004-N01 | pytest API | the normal flow of the story has started (The build publishes the contract, or a developer asks for the contract or the reference page.) | The page is requested on production: not served. | the result written in the flow; nothing outside it changes | 404 | ReferencePageNotServedException - Page asked for on production -> 404 standard error | none stated by the story | D3 Staff accounts | ST-INT01-004-IN-01 (test pack) |
| TC-INT01-004-N02 | pytest API | the normal flow of the story has started (The build publishes the contract, or a developer asks for the contract or the reference page.) | A call comes from an origin that is not on the allow-list: refused. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated by the story | D3 Staff accounts | ST-INT01-004-IN-01 (test pack) |

## 6. US-INT01-005 Tenant Administrator creates and lists API keys (Later phase)

Type BE | actor Tenant Administrator | screens - | test pack card ST-INT01-005-BE-08 (test pack) | data sets (story level) D3, D2

### Criterion cases (J, P, E)

| Case | Layer | Given | When | Then | Code or screen state | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-INT01-005-J01 | Jest unit | a Tenant Administrator | they create an API key (later phase; no contract operation yet, see P-2) with a name and one or more allowed actions | the key is made, the list shows its name, allowed actions, created time and last used time, and an audit entry is written | response as in the Then column (shape per the contract case) | yes: It makes the key from the secure random source, keeps only its one-way hash and a short end part, and writes an audit entry. | D3 Staff accounts, D2 Tenants | ST-INT01-005-BE-08 (test pack); first used by ST-INT01-005-BE-07 |
| TC-INT01-005-P01 | pytest API | a Tenant Administrator | they create an API key (later phase; no contract operation yet, see P-2) with a name and one or more allowed actions | the key is made, the list shows its name, allowed actions, created time and last used time, and an audit entry is written | response as in the Then column (shape per the contract case) | yes: It makes the key from the secure random source, keeps only its one-way hash and a short end part, and writes an audit entry. | D3 Staff accounts, D2 Tenants | ST-INT01-005-BE-08 (test pack) |
| TC-INT01-005-J02 | Jest unit | the key creation form | the name is empty, when no action is chosen, or when an action is chosen that is not on the list of allowed actions | the request is refused with the fields that failed and no key is made | response as in the Then column (shape per the contract case) | none stated for this case | D3 Staff accounts, D2 Tenants | ST-INT01-005-BE-08 (test pack); first used by ST-INT01-005-BE-07 |
| TC-INT01-005-P02 | pytest API | the key creation form | the name is empty, when no action is chosen, or when an action is chosen that is not on the list of allowed actions | the request is refused with the fields that failed and no key is made | response as in the Then column (shape per the contract case) | none stated for this case | D3 Staff accounts, D2 Tenants | ST-INT01-005-BE-08 (test pack) |
| TC-INT01-005-J03 | Jest unit | a Tenant Administrator of tenant A | they list keys | only keys of tenant A are shown; a Content Owner, a Dealer Administrator and a Customer cannot create, list or revoke keys | response as in the Then column (shape per the contract case) | as the story says: It makes the key from the secure random source, keeps only its one-way hash and a short end part, and writes an audit entry. | D3 Staff accounts, D2 Tenants, D5 Dealers and QR codes | ST-INT01-005-BE-08 (test pack); first used by ST-INT01-005-BE-07 |
| TC-INT01-005-P03 | pytest API | a Tenant Administrator of tenant A | they list keys | only keys of tenant A are shown; a Content Owner, a Dealer Administrator and a Customer cannot create, list or revoke keys | response as in the Then column (shape per the contract case) | as the story says: It makes the key from the secure random source, keeps only its one-way hash and a short end part, and writes an audit entry. | D3 Staff accounts, D2 Tenants, D5 Dealers and QR codes | ST-INT01-005-BE-08 (test pack) |
| TC-INT01-005-J04 | Jest unit | a key is created | the creation answer is sent | the full key is shown once; when the list or any later read is made, then the full key is never returned, only a short end part for recognition | response as in the Then column (shape per the contract case) | none stated for this case | D3 Staff accounts, D2 Tenants | ST-INT01-005-BE-08 (test pack); first used by ST-INT01-005-BE-07 |
| TC-INT01-005-P04 | pytest API | a key is created | the creation answer is sent | the full key is shown once; when the list or any later read is made, then the full key is never returned, only a short end part for recognition | response as in the Then column (shape per the contract case) | none stated for this case | D3 Staff accounts, D2 Tenants | ST-INT01-005-BE-08 (test pack) |

### Alternative flow and error cases (N)

| Case | Layer | Given | When (alternative flow or error) | Then | Status code or screen state | Error row | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|---|
| TC-INT01-005-N01 | pytest API | the normal flow of the story has started (The administrator creates a key or opens the key list.) | Name empty, no action chosen or an action not on the list: refused with the failed fields and no key is made. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated for this case | D3 Staff accounts, D2 Tenants | ST-INT01-005-BE-08 (test pack) |
| TC-INT01-005-N02 | pytest API | the normal flow of the story has started (The administrator creates a key or opens the key list.) | A Content Owner, Dealer Administrator or Customer calls create or list: refused and logged. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | yes: It makes the key from the secure random source, keeps only its one-way hash and a short end part, and writes an audit entry. | D3 Staff accounts, D2 Tenants, D5 Dealers and QR codes | ST-INT01-005-BE-08 (test pack) |
| TC-INT01-005-N03 | pytest API | the normal flow of the story has started (The administrator creates a key or opens the key list.) | The same creation is sent twice (double click, retry): one key only. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated for this case | D3 Staff accounts, D2 Tenants | ST-INT01-005-BE-08 (test pack) |
| TC-INT01-005-N04 | pytest API | the normal flow of the story has started (The administrator creates a key or opens the key list.) | A sort or filter name that is not on the list: refused. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated for this case | D3 Staff accounts, D2 Tenants | ST-INT01-005-BE-08 (test pack) |

### Validation cases (V)

| Case | Layer | Field | Rule | Expected | Status code or screen state | Boundary values to try | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-INT01-005-V01 | pytest API | name | required, 1 to 80, plain text | 422 VALIDATION_FAILED with the field | 422 VALIDATION_FAILED | 0 characters (below the limit): refused<br>1 characters (lower limit): accepted<br>80 characters (upper limit): accepted<br>81 characters (limit + 1): refused<br>empty (field missing or blank): refused<br>wrong type (a number or an object where text is expected, and the reverse): refused<br>too long (800 characters, ten times the limit): refused, nothing saved | D3 Staff accounts, D2 Tenants | ST-INT01-005-BE-08 (test pack) |
| TC-INT01-005-V02 | pytest API | allowedActions | at least one, each on the list | 422 VALIDATION_FAILED with the field | 422 VALIDATION_FAILED | empty: as the rule says (accepted when the field is optional)<br>wrong type (a number or an object where text is expected, and the reverse): refused<br>too long (10,000 characters): refused or cut as the rule says, nothing saved | D3 Staff accounts, D2 Tenants | ST-INT01-005-BE-08 (test pack) |
| TC-INT01-005-V03 | pytest API | sort and filter names | on the fixed list | 422 VALIDATION_FAILED | 422 VALIDATION_FAILED | empty: as the rule says (accepted when the field is optional)<br>wrong type (a number or an object where text is expected, and the reverse): refused<br>too long (10,000 characters): refused or cut as the rule says, nothing saved | D3 Staff accounts, D2 Tenants | ST-INT01-005-BE-08 (test pack) |

### Contract cases (C)

| Case | Layer | Contract | Request (field, type, required) | Expected response | Error codes | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-INT01-005-C01 | pytest API | TBD-INT01-C01 POST /api/admin/v1/api-keys | Idempotency-Key (header): string 16 to 64, required<br>name: string 1 to 80, required<br>allowedActions: array of action names from the platform list, at least 1, required<br>ratePerMinute: integer 1 to the tenant limit, optional | 201 `{data:{keyId, name, key, keyEnd, allowedActions, ratePerMinute, createdAt}}`: `key` is shown in this answer only; the answer is marked not cacheable; a field that is not in the contract is refused | 409 CONFLICT - A repeat with a different body for the same Idempotency-Key<br>400 BAD_REQUEST - The request cannot be read<br>401 UNAUTHORIZED - No valid session<br>403 FORBIDDEN - Signed in but not allowed (role or tenant)<br>422 VALIDATION_FAILED - A field is wrong; `error.fields` names each one and nothing is saved<br>429 RATE_LIMITED - A limit was passed; try later | none stated for this case | D3 Staff accounts, D2 Tenants | ST-INT01-005-BE-08 (test pack) |
| TC-INT01-005-C02 | pytest API | TBD-INT01-C02 GET /api/admin/v1/api-keys | page, pageSize (query): integer; pageSize at most 100, optional<br>sort (query): name / createdAt / lastUsedAt, optionally -, optional<br>status (query): active / revoked, optional | 200 `{data:[{keyId, name, keyEnd, allowedActions, ratePerMinute, status, createdAt, lastUsedAt, revokedAt}], meta:{total}}`: never the full key; a field that is not in the contract is refused | 400 BAD_REQUEST - The request cannot be read<br>401 UNAUTHORIZED - No valid session<br>403 FORBIDDEN - Signed in but not allowed (role or tenant)<br>422 VALIDATION_FAILED - A field is wrong; `error.fields` names each one and nothing is saved<br>429 RATE_LIMITED - A limit was passed; try later | none stated for this case | D3 Staff accounts, D2 Tenants | ST-INT01-005-BE-08 (test pack) |

## 7. US-INT01-006 Tenant Administrator revokes a key and changes its allowed actions (Later phase)

Type BE | actor Tenant Administrator | screens - | test pack card ST-INT01-006-BE-03 (test pack) | data sets (story level) D3, D2

### Criterion cases (J, P, E)

| Case | Layer | Given | When | Then | Code or screen state | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-INT01-006-J01 | Jest unit | a key | the Tenant Administrator revokes it | the next call with that key is refused with the standard error, the list shows it as revoked with the time, and an audit entry is written; a second revoke has no further effect | response as in the Then column (shape per the contract case) | yes: Revoke sets the status to revoked with the time and writes an audit entry; a second revoke has no further effect. | D3 Staff accounts, D2 Tenants | ST-INT01-006-BE-03 (test pack); first used by ST-INT01-006-BE-02 |
| TC-INT01-006-P01 | pytest API | a key | the Tenant Administrator revokes it | the next call with that key is refused with the standard error, the list shows it as revoked with the time, and an audit entry is written; a second revoke has no further effect | response as in the Then column (shape per the contract case) | yes: Revoke sets the status to revoked with the time and writes an audit entry; a second revoke has no further effect. | D3 Staff accounts, D2 Tenants | ST-INT01-006-BE-03 (test pack) |

### Alternative flow and error cases (N)

| Case | Layer | Given | When (alternative flow or error) | Then | Status code or screen state | Error row | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|---|
| TC-INT01-006-N01 | pytest API | the normal flow of the story has started (The administrator revokes a key or changes its actions.) | A revoke arrives while a call is running: the next call is refused at once. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated for this case | D3 Staff accounts, D2 Tenants | ST-INT01-006-BE-03 (test pack) |
| TC-INT01-006-N02 | pytest API | the normal flow of the story has started (The administrator revokes a key or changes its actions.) | A change is asked for a revoked key: refused, status unchanged. | the result written in the flow; nothing outside it changes | 409 | KeyRevokedException - Change asked for a revoked key -> 409, nothing changes | none stated for this case | D3 Staff accounts, D2 Tenants | ST-INT01-006-BE-03 (test pack) |
| TC-INT01-006-N03 | pytest API | the normal flow of the story has started (The administrator revokes a key or changes its actions.) | A key of another tenant is named: the answer is the same as for a missing key. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated for this case | D3 Staff accounts, D2 Tenants | ST-INT01-006-BE-03 (test pack) |

### Validation cases (V)

| Case | Layer | Field | Rule | Expected | Status code or screen state | Boundary values to try | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-INT01-006-V01 | pytest API | allowedActions | each on the list | 422 VALIDATION_FAILED | 422 VALIDATION_FAILED | empty: as the rule says (accepted when the field is optional)<br>wrong type (a number or an object where text is expected, and the reverse): refused<br>too long (10,000 characters): refused or cut as the rule says, nothing saved | D3 Staff accounts, D2 Tenants | ST-INT01-006-BE-03 (test pack) |
| TC-INT01-006-V02 | pytest API | ratePerMinute | not above the tenant limit | 422 naming the allowed maximum | 422 | empty: as the rule says (accepted when the field is optional)<br>wrong type (a number or an object where text is expected, and the reverse): refused<br>too long (10,000 characters): refused or cut as the rule says, nothing saved | D3 Staff accounts, D2 Tenants, D7 Limits and sign-in states | ST-INT01-006-BE-03 (test pack) |

### Contract cases (C)

| Case | Layer | Contract | Request (field, type, required) | Expected response | Error codes | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-INT01-006-C03 | pytest API | TBD-INT01-C03 POST /api/admin/v1/api-keys/{keyId}/revoke | Idempotency-Key (header): string 16 to 64, required<br>keyId (path): string, required | 200 `{data:{keyId, status: revoked, revokedAt}}`; a second revoke gives the same answer; a field that is not in the contract is refused | 404 NOT_FOUND - No such key for this tenant (the same answer as for another tenant's key)<br>400 BAD_REQUEST - The request cannot be read<br>401 UNAUTHORIZED - No valid session<br>403 FORBIDDEN - Signed in but not allowed (role or tenant)<br>422 VALIDATION_FAILED - A field is wrong; `error.fields` names each one and nothing is saved<br>429 RATE_LIMITED - A limit was passed; try later | as the story says: Revoke sets the status to revoked with the time and writes an audit entry; a second revoke has no further effect. | D3 Staff accounts, D2 Tenants | ST-INT01-006-BE-03 (test pack) |
| TC-INT01-006-C04 | pytest API | TBD-INT01-C04 PATCH /api/admin/v1/api-keys/{keyId} | Idempotency-Key (header): string 16 to 64, required<br>keyId (path): string, required<br>allowedActions: array from the platform list, optional<br>ratePerMinute: integer 1 to the tenant limit, optional | 200 `{data:{keyId, allowedActions, ratePerMinute}}`; a field that is not in the contract is refused | 404 NOT_FOUND - No such key for this tenant<br>409 CONFLICT - The key is revoked: a revoked key cannot be changed back<br>400 BAD_REQUEST - The request cannot be read<br>401 UNAUTHORIZED - No valid session<br>403 FORBIDDEN - Signed in but not allowed (role or tenant)<br>422 VALIDATION_FAILED - A field is wrong; `error.fields` names each one and nothing is saved<br>429 RATE_LIMITED - A limit was passed; try later | none stated for this case | D3 Staff accounts, D2 Tenants | ST-INT01-006-BE-03 (test pack) |

## 8. US-INT01-007 Keys and webhook secrets are random, stored as hash or in the secrets store, and shown once (Later phase)

Type BE | actor Tenant Administrator | screens - | test pack card ST-INT01-007-BE-01 (test pack) | data sets (story level) D3, D2

### Criterion cases (J, P, E)

| Case | Layer | Given | When | Then | Code or screen state | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-INT01-007-J01 | Jest unit | the stored data of a key | it is read directly | only a one-way hash is found and the key cannot be read back from it; a lost key cannot be shown again and a new key must be made | response as in the Then column (shape per the contract case) | none stated for this case | D3 Staff accounts, D2 Tenants | ST-INT01-007-BE-01 (test pack) |
| TC-INT01-007-P01 | pytest API | the stored data of a key | it is read directly | only a one-way hash is found and the key cannot be read back from it; a lost key cannot be shown again and a new key must be made | response as in the Then column (shape per the contract case) | none stated for this case | D3 Staff accounts, D2 Tenants | ST-INT01-007-BE-01 (test pack) |
| TC-INT01-007-J02 | Jest unit | a key is created | it is shown | the answer is not stored in logs, audit entries or browser history, and tells the browser and proxies not to keep it | response as in the Then column (shape per the contract case) | yes: No key or secret is written to a log, an audit entry, a later response or test data; a log scan finds none. | D3 Staff accounts, D2 Tenants | ST-INT01-007-BE-01 (test pack) |
| TC-INT01-007-P02 | pytest API | a key is created | it is shown | the answer is not stored in logs, audit entries or browser history, and tells the browser and proxies not to keep it | response as in the Then column (shape per the contract case) | yes: No key or secret is written to a log, an audit entry, a later response or test data; a log scan finds none. | D3 Staff accounts, D2 Tenants | ST-INT01-007-BE-01 (test pack) |

### Alternative flow and error cases (N)

| Case | Layer | Given | When (alternative flow or error) | Then | Status code or screen state | Error row | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|---|
| TC-INT01-007-N01 | pytest API | the normal flow of the story has started (A key or a webhook secret is created.) | A lost key: it cannot be shown again; a new key is made and the old one revoked. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated for this case | D3 Staff accounts, D2 Tenants | ST-INT01-007-BE-01 (test pack) |
| TC-INT01-007-N02 | pytest API | the normal flow of the story has started (A key or a webhook secret is created.) | A log, audit entry or test data contains a key: the log scan fails the build. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | SecretLeakDetectedException - A key or secret found in a log or response by the scan -> Build fails | yes: No key or secret is written to a log, an audit entry, a later response or test data; a log scan finds none. | D3 Staff accounts, D2 Tenants | ST-INT01-007-BE-01 (test pack) |

## 9. US-INT01-008 A call with a key is checked for tenant, allowed action and call rate, and is counted (Later phase)

Type BE | actor Developer of an outside system | screens - | test pack card ST-INT01-008-BE-01 (test pack) | data sets (story level) D3, D9, D7, D2

### Criterion cases (J, P, E)

| Case | Layer | Given | When | Then | Code or screen state | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-INT01-008-J01 | Jest unit | a key with only the action 'read progress' | it calls an operation for another action (for example issue a certificate) | the call is refused and logged; when it calls a read-progress operation, then the answer is given for its own tenant only | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D2 Tenants | ST-INT01-008-BE-01 (test pack) |
| TC-INT01-008-P01 | pytest API | a key with only the action 'read progress' | it calls an operation for another action (for example issue a certificate) | the call is refused and logged; when it calls a read-progress operation, then the answer is given for its own tenant only | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D2 Tenants | ST-INT01-008-BE-01 (test pack) |
| TC-INT01-008-J02 | Jest unit | each key has a call rate limit (a default of 60 calls a minute, set per key by the Tenant Administrator within the tenant limit) | a call exceeds it | it is refused with the limit error and the limit headers (X-RateLimit-Limit, X-RateLimit-Remaining, suggested names in the contract) and the next call after the window is accepted | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D2 Tenants | ST-INT01-008-BE-01 (test pack) |
| TC-INT01-008-P02 | pytest API | each key has a call rate limit (a default of 60 calls a minute, set per key by the Tenant Administrator within the tenant limit) | a call exceeds it | it is refused with the limit error and the limit headers (X-RateLimit-Limit, X-RateLimit-Remaining, suggested names in the contract) and the next call after the window is accepted | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D2 Tenants | ST-INT01-008-BE-01 (test pack) |
| TC-INT01-008-J03 | Jest unit | a key is used | a call is accepted | the use count of the key goes up by one and its last used time is updated; a refused call is counted separately | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D2 Tenants | ST-INT01-008-BE-01 (test pack) |
| TC-INT01-008-P03 | pytest API | a key is used | a call is accepted | the use count of the key goes up by one and its last used time is updated; a refused call is counted separately | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D2 Tenants | ST-INT01-008-BE-01 (test pack) |

### Alternative flow and error cases (N)

| Case | Layer | Given | When (alternative flow or error) | Then | Status code or screen state | Error row | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|---|
| TC-INT01-008-N01 | pytest API | the normal flow of the story has started (An outside system calls an operation with a key.) | A key is revoked while a call runs: the next call is refused. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated by the story | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D2 Tenants | ST-INT01-008-BE-01 (test pack) |
| TC-INT01-008-N02 | pytest API | the normal flow of the story has started (An outside system calls an operation with a key.) | A key passes its limit: refused until the window ends. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated by the story | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D2 Tenants | ST-INT01-008-BE-01 (test pack) |
| TC-INT01-008-N03 | pytest API | the normal flow of the story has started (An outside system calls an operation with a key.) | A request above the size limit or page maximum: refused with the standard error. | the result written in the flow; nothing outside it changes | 429 | RateLimitedException - Key above its rate -> 429 with limit headers | none stated by the story | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D2 Tenants | ST-INT01-008-BE-01 (test pack) |

### Validation cases (V)

| Case | Layer | Field | Rule | Expected | Status code or screen state | Boundary values to try | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-INT01-008-V01 | pytest API | key | present and valid | 401 with one neutral answer | 401 | empty: as the rule says (accepted when the field is optional)<br>wrong type (a number or an object where text is expected, and the reverse): refused<br>too long (10,000 characters): refused or cut as the rule says, nothing saved | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states, D2 Tenants | ST-INT01-008-BE-01 (test pack) |

## 10. US-INT01-009 Tenant Administrator reads the use of a key and sets its call rate (Later phase)

Type BE | actor Tenant Administrator | screens - | test pack card ST-INT01-009-BE-01 (test pack) | data sets (story level) D3, D7, D2

### Criterion cases (J, P, E)

| Case | Layer | Given | When | Then | Code or screen state | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-INT01-009-J01 | Jest unit | a Tenant Administrator | they read the use of a key | they see the number of calls, refused calls and the last used time for a chosen period; a key with no use shows 0 and 'never used' | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D7 Limits and sign-in states, D2 Tenants | ST-INT01-009-BE-01 (test pack); first used by ST-INT01-009-BE-03 |
| TC-INT01-009-P01 | pytest API | a Tenant Administrator | they read the use of a key | they see the number of calls, refused calls and the last used time for a chosen period; a key with no use shows 0 and 'never used' | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D7 Limits and sign-in states, D2 Tenants | ST-INT01-009-BE-01 (test pack) |
| TC-INT01-009-J02 | Jest unit | a rate limit that is set higher than the limit the tenant has (EPIC-TNT-02) | it is saved | it is refused with a message that names the allowed maximum | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D7 Limits and sign-in states, D2 Tenants | ST-INT01-009-BE-01 (test pack); first used by ST-INT01-009-BE-03 |
| TC-INT01-009-P02 | pytest API | a rate limit that is set higher than the limit the tenant has (EPIC-TNT-02) | it is saved | it is refused with a message that names the allowed maximum | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D7 Limits and sign-in states, D2 Tenants | ST-INT01-009-BE-01 (test pack) |

### Alternative flow and error cases (N)

| Case | Layer | Given | When (alternative flow or error) | Then | Status code or screen state | Error row | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|---|
| TC-INT01-009-N01 | pytest API | the normal flow of the story has started (The administrator reads the use of a key or saves a call rate.) | A period that ends before it starts is refused. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated by the story | D3 Staff accounts, D7 Limits and sign-in states, D2 Tenants | ST-INT01-009-BE-01 (test pack) |
| TC-INT01-009-N02 | pytest API | the normal flow of the story has started (The administrator reads the use of a key or saves a call rate.) | A key of another tenant is named: the answer is the same as for a missing key. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated by the story | D3 Staff accounts, D7 Limits and sign-in states, D2 Tenants | ST-INT01-009-BE-01 (test pack) |

### Validation cases (V)

| Case | Layer | Field | Rule | Expected | Status code or screen state | Boundary values to try | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-INT01-009-V01 | pytest API | from, to | valid dates, to not before from | 422 VALIDATION_FAILED | 422 VALIDATION_FAILED | empty: as the rule says (accepted when the field is optional)<br>wrong type (a text that is not a date): refused<br>too long (10,000 characters): refused or cut as the rule says, nothing saved | D3 Staff accounts, D7 Limits and sign-in states, D2 Tenants | ST-INT01-009-BE-01 (test pack) |

### Contract cases (C)

| Case | Layer | Contract | Request (field, type, required) | Expected response | Error codes | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-INT01-009-C05 | pytest API | TBD-INT01-C05 GET /api/admin/v1/api-keys/{keyId}/usage | keyId (path): string, required<br>from, to (query): dates, to not before from, optional | 200 `{data:{keyId, calls, refusedCalls, lastUsedAt}}`; a key with no use shows 0 and lastUsedAt null; a field that is not in the contract is refused | 404 NOT_FOUND - No such key for this tenant<br>400 BAD_REQUEST - The request cannot be read<br>401 UNAUTHORIZED - No valid session<br>403 FORBIDDEN - Signed in but not allowed (role or tenant)<br>422 VALIDATION_FAILED - A field is wrong; `error.fields` names each one and nothing is saved<br>429 RATE_LIMITED - A limit was passed; try later | none stated by the story | D3 Staff accounts, D7 Limits and sign-in states, D2 Tenants | ST-INT01-009-BE-01 (test pack) |

## 11. US-INT01-010 Tenant Administrator registers web addresses and chooses events (Later phase)

Type BE | actor Tenant Administrator | screens - | test pack card ST-INT01-010-BE-07 (test pack) | data sets (story level) D3, D2, D4, D6

### Criterion cases (J, P, E)

| Case | Layer | Given | When | Then | Code or screen state | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-INT01-010-J01 | Jest unit | a Tenant Administrator | they register a web address and choose events (later phase; no contract operation yet, see P-2) | the registration is saved for their tenant, shows in the list, and an audit entry is written | response as in the Then column (shape per the contract case) | yes: It saves the registration for the tenant, makes a signing secret for the address, returns it once and writes an audit entry. | D3 Staff accounts, D2 Tenants, D4 Programme content, D6 Customers and progress states | ST-INT01-010-BE-07 (test pack); first used by ST-INT01-010-BE-06 |
| TC-INT01-010-P01 | pytest API | a Tenant Administrator | they register a web address and choose events (later phase; no contract operation yet, see P-2) | the registration is saved for their tenant, shows in the list, and an audit entry is written | response as in the Then column (shape per the contract case) | yes: It saves the registration for the tenant, makes a signing secret for the address, returns it once and writes an audit entry. | D3 Staff accounts, D2 Tenants, D4 Programme content, D6 Customers and progress states | ST-INT01-010-BE-07 (test pack) |
| TC-INT01-010-J02 | Jest unit | the registration | the address is empty, is not a secure address (https), is not a valid address, points to an internal or private network, or no event is chosen | it is refused with the fields that failed and nothing is saved | response as in the Then column (shape per the contract case) | none stated for this case | D3 Staff accounts, D2 Tenants, D4 Programme content, D6 Customers and progress states | ST-INT01-010-BE-07 (test pack); first used by ST-INT01-010-BE-06 |
| TC-INT01-010-P02 | pytest API | the registration | the address is empty, is not a secure address (https), is not a valid address, points to an internal or private network, or no event is chosen | it is refused with the fields that failed and nothing is saved | response as in the Then column (shape per the contract case) | none stated for this case | D3 Staff accounts, D2 Tenants, D4 Programme content, D6 Customers and progress states | ST-INT01-010-BE-07 (test pack) |
| TC-INT01-010-J03 | Jest unit | the list of events | the Tenant Administrator reads it | it shows only events that the platform really sends (for example module completed, stage completed, coupon redeemed); the final list is to be agreed (P-5) | response as in the Then column (shape per the contract case) | none stated for this case | D3 Staff accounts, D2 Tenants, D4 Programme content, D6 Customers and progress states | ST-INT01-010-BE-07 (test pack); first used by ST-INT01-010-BE-06 |
| TC-INT01-010-P03 | pytest API | the list of events | the Tenant Administrator reads it | it shows only events that the platform really sends (for example module completed, stage completed, coupon redeemed); the final list is to be agreed (P-5) | response as in the Then column (shape per the contract case) | none stated for this case | D3 Staff accounts, D2 Tenants, D4 Programme content, D6 Customers and progress states | ST-INT01-010-BE-07 (test pack) |

### Alternative flow and error cases (N)

| Case | Layer | Given | When (alternative flow or error) | Then | Status code or screen state | Error row | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|---|
| TC-INT01-010-N01 | pytest API | the normal flow of the story has started (The administrator registers, lists or removes an address.) | Address empty, not https, not valid, internal or private, or no event chosen: refused with the failed fields and nothing saved. | the result written in the flow; nothing outside it changes | 422 | InternalAddressException - Address points to an internal or private network -> 422 and nothing saved | none stated for this case | D3 Staff accounts, D2 Tenants, D4 Programme content, D6 Customers and progress states | ST-INT01-010-BE-07 (test pack) |
| TC-INT01-010-N02 | pytest API | the normal flow of the story has started (The administrator registers, lists or removes an address.) | A non-administrator role calls it directly: refused and logged. | the result written in the flow; nothing outside it changes | 403 | ForbiddenException - Role other than Tenant Administrator -> 403, logged | yes: It saves the registration for the tenant, makes a signing secret for the address, returns it once and writes an audit entry. | D3 Staff accounts, D2 Tenants, D4 Programme content, D6 Customers and progress states | ST-INT01-010-BE-07 (test pack) |
| TC-INT01-010-N03 | pytest API | the normal flow of the story has started (The administrator registers, lists or removes an address.) | The event list names an event the platform does not send: it cannot be chosen. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated for this case | D3 Staff accounts, D2 Tenants, D4 Programme content, D6 Customers and progress states | ST-INT01-010-BE-07 (test pack) |

### Validation cases (V)

| Case | Layer | Field | Rule | Expected | Status code or screen state | Boundary values to try | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-INT01-010-V01 | pytest API | address | https, valid, public host, at most 2000 | 422 VALIDATION_FAILED with the field | 422 VALIDATION_FAILED | 2000 characters (the limit): accepted<br>2001 characters (limit + 1): refused<br>empty: as the rule says (accepted when the field is optional)<br>wrong type (a number or an object where text is expected, and the reverse): refused<br>too long (20000 characters, ten times the limit): refused, nothing saved | D3 Staff accounts, D2 Tenants, D4 Programme content, D6 Customers and progress states | ST-INT01-010-BE-07 (test pack) |
| TC-INT01-010-V02 | pytest API | events | at least one, each on the list | 422 VALIDATION_FAILED with the field | 422 VALIDATION_FAILED | empty: as the rule says (accepted when the field is optional)<br>wrong type (a number or an object where text is expected, and the reverse): refused<br>too long (10,000 characters): refused or cut as the rule says, nothing saved | D3 Staff accounts, D2 Tenants, D4 Programme content, D6 Customers and progress states | ST-INT01-010-BE-07 (test pack) |

### Contract cases (C)

| Case | Layer | Contract | Request (field, type, required) | Expected response | Error codes | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-INT01-010-C06 | pytest API | TBD-INT01-C06 POST /api/admin/v1/webhooks | Idempotency-Key (header): string 16 to 64, required<br>address: string, https address of a public host, at most 2000, required<br>events: array of event types from C07, at least 1, required | 201 `{data:{webhookId, address, events, signingSecret, createdAt}}`: `signingSecret` is shown once; answer not cacheable; a field that is not in the contract is refused | 409 CONFLICT - The same address is registered already for the tenant<br>400 BAD_REQUEST - The request cannot be read<br>401 UNAUTHORIZED - No valid session<br>403 FORBIDDEN - Signed in but not allowed (role or tenant)<br>422 VALIDATION_FAILED - A field is wrong; `error.fields` names each one and nothing is saved<br>429 RATE_LIMITED - A limit was passed; try later | none stated for this case | D3 Staff accounts, D2 Tenants, D4 Programme content, D6 Customers and progress states | ST-INT01-010-BE-07 (test pack) |
| TC-INT01-010-C07 | pytest API | TBD-INT01-C07 GET /api/admin/v1/webhooks | page, pageSize (query): integer; pageSize at most 100, optional | 200 `{data:{webhooks:[{webhookId, address, events, createdAt}], availableEvents:[...]}, meta:{total}}`: never the signing secret; a field that is not in the contract is refused | 400 BAD_REQUEST - The request cannot be read<br>401 UNAUTHORIZED - No valid session<br>403 FORBIDDEN - Signed in but not allowed (role or tenant)<br>422 VALIDATION_FAILED - A field is wrong; `error.fields` names each one and nothing is saved<br>429 RATE_LIMITED - A limit was passed; try later | none stated for this case | D3 Staff accounts, D2 Tenants, D4 Programme content, D6 Customers and progress states | ST-INT01-010-BE-07 (test pack) |
| TC-INT01-010-C08 | pytest API | TBD-INT01-C08 DELETE /api/admin/v1/webhooks/{webhookId} | Idempotency-Key (header): string 16 to 64, required<br>webhookId (path): string, required | 204 no body; a second delete has the same answer; a field that is not in the contract is refused | 404 NOT_FOUND - No such address for this tenant<br>400 BAD_REQUEST - The request cannot be read<br>401 UNAUTHORIZED - No valid session<br>403 FORBIDDEN - Signed in but not allowed (role or tenant)<br>422 VALIDATION_FAILED - A field is wrong; `error.fields` names each one and nothing is saved<br>429 RATE_LIMITED - A limit was passed; try later | as the story says: It saves the registration for the tenant, makes a signing secret for the address, returns it once and writes an audit entry. | D3 Staff accounts, D2 Tenants, D4 Programme content, D6 Customers and progress states | ST-INT01-010-BE-07 (test pack) |

## 12. US-INT01-011 Platform sends signed event messages from a queue and retries them (Later phase)

Type INT | actor Tenant Administrator | screens - | test pack card ST-INT01-011-BE-10 (test pack) | data sets (story level) D3, D2, D4, D6

### Criterion cases (J, P, E)

| Case | Layer | Given | When | Then | Code or screen state | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-INT01-011-P01 | pytest API | an event that the tenant did not choose | it occurs | no message is sent; given an event that the tenant chose, when it occurs, then one message is sent to each registered address that chose it | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D2 Tenants, D4 Programme content, D6 Customers and progress states | ST-INT01-011-BE-10 (test pack) |
| TC-INT01-011-E01 | Playwright | an event that the tenant did not choose | it occurs | no message is sent; given an event that the tenant chose, when it occurs, then one message is sent to each registered address that chose it | screen state: Message: queued | none stated by the story | D3 Staff accounts, D2 Tenants, D4 Programme content, D6 Customers and progress states | ST-INT01-011-BE-10 (test pack) |
| TC-INT01-011-P02 | pytest API | an event occurs | the message is sent | it carries a stable event id, the event type, the time and the tenant, and a signature with a time stamp so that the receiver can check that it is genuine and not old | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D2 Tenants, D4 Programme content, D6 Customers and progress states | ST-INT01-011-BE-10 (test pack) |
| TC-INT01-011-E02 | Playwright | an event occurs | the message is sent | it carries a stable event id, the event type, the time and the tenant, and a signature with a time stamp so that the receiver can check that it is genuine and not old | screen state: as in the Then column | none stated by the story | D3 Staff accounts, D2 Tenants, D4 Programme content, D6 Customers and progress states | ST-INT01-011-BE-10 (test pack) |
| TC-INT01-011-P03 | pytest API | a receiver that answers with an error or does not answer within the time limit | the message was sent | it is retried with a longer wait each time up to a stated number of tries (5 tries over about 24 hours), then marked failed and an alarm is raised | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D2 Tenants, D4 Programme content, D6 Customers and progress states | ST-INT01-011-BE-10 (test pack) |
| TC-INT01-011-E03 | Playwright | a receiver that answers with an error or does not answer within the time limit | the message was sent | it is retried with a longer wait each time up to a stated number of tries (5 tries over about 24 hours), then marked failed and an alarm is raised | screen state: failed (alarm). | none stated by the story | D3 Staff accounts, D2 Tenants, D4 Programme content, D6 Customers and progress states | ST-INT01-011-BE-10 (test pack) |
| TC-INT01-011-P04 | pytest API | an event occurs in a request (for example a stage is completed) | the customer's own request finishes | it is not slowed or failed by the sending; the message is put on a queue in the same step as the change and sent by the background worker | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D2 Tenants, D4 Programme content, D6 Customers and progress states | ST-INT01-011-BE-10 (test pack) |
| TC-INT01-011-E04 | Playwright | an event occurs in a request (for example a stage is completed) | the customer's own request finishes | it is not slowed or failed by the sending; the message is put on a queue in the same step as the change and sent by the background worker | screen state: Message: queued | none stated by the story | D3 Staff accounts, D2 Tenants, D4 Programme content, D6 Customers and progress states | ST-INT01-011-BE-10 (test pack) |
| TC-INT01-011-P05 | pytest API | a message is retried | the receiver gets it again | it has the same event id, so a receiver can ignore the second copy | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D2 Tenants, D4 Programme content, D6 Customers and progress states | ST-INT01-011-BE-10 (test pack) |
| TC-INT01-011-E05 | Playwright | a message is retried | the receiver gets it again | it has the same event id, so a receiver can ignore the second copy | screen state: as in the Then column | none stated by the story | D3 Staff accounts, D2 Tenants, D4 Programme content, D6 Customers and progress states | ST-INT01-011-BE-10 (test pack) |
| TC-INT01-011-P06 | pytest API | a tenant has several addresses | one is failing | messages to the other addresses are not delayed | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D2 Tenants, D4 Programme content, D6 Customers and progress states | ST-INT01-011-BE-10 (test pack) |
| TC-INT01-011-E06 | Playwright | a tenant has several addresses | one is failing | messages to the other addresses are not delayed | screen state: as in the Then column | none stated by the story | D3 Staff accounts, D2 Tenants, D4 Programme content, D6 Customers and progress states | ST-INT01-011-BE-10 (test pack) |

### Alternative flow and error cases (N)

| Case | Layer | Given | When (alternative flow or error) | Then | Status code or screen state | Error row | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|---|
| TC-INT01-011-N01 | pytest API | the normal flow of the story has started (A chosen event occurs, for example a stage is completed.) | The customer's own request finishes first: the sending never slows or fails it. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated by the story | D3 Staff accounts, D2 Tenants, D4 Programme content, D6 Customers and progress states | ST-INT01-011-BE-10 (test pack) |
| TC-INT01-011-N02 | pytest API | the normal flow of the story has started (A chosen event occurs, for example a stage is completed.) | An address is down for long: messages stay in the log as failed. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated by the story | D3 Staff accounts, D2 Tenants, D4 Programme content, D6 Customers and progress states | ST-INT01-011-BE-10 (test pack) |
| TC-INT01-011-N03 | pytest API | the normal flow of the story has started (A chosen event occurs, for example a stage is completed.) | The queue holds a message of one tenant: it is never sent to an address of another tenant. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | CrossTenantMessageException - Message and address belong to different tenants -> Refused, logged | none stated by the story | D3 Staff accounts, D2 Tenants, D4 Programme content, D6 Customers and progress states | ST-INT01-011-BE-10 (test pack) |
| TC-INT01-011-N04 | pytest API | the normal flow of the story has started (A chosen event occurs, for example a stage is completed.) | An address now points to a private network: refused at sending. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | CrossTenantMessageException - Message and address belong to different tenants -> Refused, logged | none stated by the story | D3 Staff accounts, D2 Tenants, D4 Programme content, D6 Customers and progress states | ST-INT01-011-BE-10 (test pack) |

### Validation cases (V)

| Case | Layer | Field | Rule | Expected | Status code or screen state | Boundary values to try | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-INT01-011-V01 | pytest API | queue message | plain data with a schema | Refused and sent to the dead letter | refusal as the outcome says | empty (field missing or blank): refused<br>wrong type (a number or an object where text is expected, and the reverse): refused<br>too long (10,000 characters): refused or cut as the rule says, nothing saved | D3 Staff accounts, D2 Tenants, D4 Programme content, D6 Customers and progress states | ST-INT01-011-BE-10 (test pack) |

## 13. US-INT01-012 Tenant Administrator reads the log of the event messages sent (Later phase)

Type BE | actor Tenant Administrator | screens - | test pack card ST-INT01-012-BE-01 (test pack) | data sets (story level) D3, D2, D4

### Criterion cases (J, P, E)

| Case | Layer | Given | When | Then | Code or screen state | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-INT01-012-J01 | Jest unit | a Tenant Administrator | they open the event log | they see for each message the event, the address, the time, the state (sent, failed, retried), the number of tries and the answer code of the receiver; they can filter by state and by time | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D2 Tenants, D4 Programme content | ST-INT01-012-BE-01 (test pack); first used by ST-INT01-012-BE-04 |
| TC-INT01-012-P01 | pytest API | a Tenant Administrator | they open the event log | they see for each message the event, the address, the time, the state (sent, failed, retried), the number of tries and the answer code of the receiver; they can filter by state and by time | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D2 Tenants, D4 Programme content | ST-INT01-012-BE-01 (test pack) |
| TC-INT01-012-J02 | Jest unit | the event log | it is read by tenant A | only messages of tenant A are shown; the body of the message is not shown with personal data beyond what the event carries | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D2 Tenants, D4 Programme content | ST-INT01-012-BE-01 (test pack); first used by ST-INT01-012-BE-04 |
| TC-INT01-012-P02 | pytest API | the event log | it is read by tenant A | only messages of tenant A are shown; the body of the message is not shown with personal data beyond what the event carries | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D2 Tenants, D4 Programme content | ST-INT01-012-BE-01 (test pack) |
| TC-INT01-012-J03 | Jest unit | no message has been sent | the log is read | it is empty and says so; given a failed message, when it is read, then it shows the last error text without secret values | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D2 Tenants, D4 Programme content | ST-INT01-012-BE-01 (test pack); first used by ST-INT01-012-BE-04 |
| TC-INT01-012-P03 | pytest API | no message has been sent | the log is read | it is empty and says so; given a failed message, when it is read, then it shows the last error text without secret values | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D2 Tenants, D4 Programme content | ST-INT01-012-BE-01 (test pack) |

### Alternative flow and error cases (N)

| Case | Layer | Given | When (alternative flow or error) | Then | Status code or screen state | Error row | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|---|
| TC-INT01-012-N01 | pytest API | the normal flow of the story has started (The administrator opens the event log.) | A sort or filter name not on the list: refused. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated by the story | D3 Staff accounts, D2 Tenants, D4 Programme content | ST-INT01-012-BE-01 (test pack) |
| TC-INT01-012-N02 | pytest API | the normal flow of the story has started (The administrator opens the event log.) | A message of another tenant: not shown. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated by the story | D3 Staff accounts, D2 Tenants, D4 Programme content | ST-INT01-012-BE-01 (test pack) |
| TC-INT01-012-N03 | pytest API | the normal flow of the story has started (The administrator opens the event log.) | No message yet: the answer is empty and says so. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated by the story | D3 Staff accounts, D2 Tenants, D4 Programme content | ST-INT01-012-BE-01 (test pack) |

### Validation cases (V)

| Case | Layer | Field | Rule | Expected | Status code or screen state | Boundary values to try | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-INT01-012-V01 | pytest API | state, from, to, sort | from the fixed lists and valid dates | 422 VALIDATION_FAILED | 422 VALIDATION_FAILED | empty: as the rule says (accepted when the field is optional)<br>wrong type (a text that is not a date): refused<br>too long (10,000 characters): refused or cut as the rule says, nothing saved | D3 Staff accounts, D2 Tenants, D4 Programme content | ST-INT01-012-BE-01 (test pack) |

### Contract cases (C)

| Case | Layer | Contract | Request (field, type, required) | Expected response | Error codes | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-INT01-012-C09 | pytest API | TBD-INT01-C09 GET /api/admin/v1/webhooks/deliveries | state (query): sent / failed / retried, optional<br>from, to (query): date-times, optional<br>sort (query): time / state, optionally -, optional<br>page, pageSize (query): integer; pageSize at most 100, optional | 200 `{data:[{eventId, eventType, address, time, state, tries, lastAnswerCode, lastError}], meta:{total}}`; empty list says so; lastError has no secret value; a field that is not in the contract is refused | 400 BAD_REQUEST - The request cannot be read<br>401 UNAUTHORIZED - No valid session<br>403 FORBIDDEN - Signed in but not allowed (role or tenant)<br>422 VALIDATION_FAILED - A field is wrong; `error.fields` names each one and nothing is saved<br>429 RATE_LIMITED - A limit was passed; try later | none stated by the story | D3 Staff accounts, D2 Tenants, D4 Programme content | ST-INT01-012-BE-01 (test pack) |

