# Functional detail - EPIC-PLT-01 (v0.1)

Colours: black text is stated; text marked (suggested) is a project suggestion for the client to confirm.

[TOC]

## 1. Purpose and how to read

This document gives, for every functional test case of the epic, the detail a tester needs before the test is written: the layer, the Given / When / Then in plain words taken from the story, the expected status code or screen state, the audit record, the test-data set and the sub-task card that carries the test. The case ids are exactly the ids of the trace file of the epic. It is generated from `stories.json`, the trace csv, the SUBTASKS documents, the high-fidelity pages and the test-data index; do not edit it by hand.

| Item | Value |
|---|---|
| Epic | EPIC-PLT-01 Security Baseline |
| Stories | 17 |
| Letters | J unit, P pytest API, E Playwright, N alternative flow or error, V field rule, C contract, K keyboard (new) |
| Not repeated here | S security cases and W workflow cases of the trace (own documents) |
| Layers | BE story: J Jest, P pytest. FE story: J Vitest, E Playwright. INT story: P pytest, E Playwright. N and V: pytest (BE, INT) or Vitest (FE). C: pytest if the story owns the contract, else Playwright |

| Kind | Cases |
|---|---|
| J | 0 |
| P | 0 |
| E | 0 |
| N | 36 |
| V | 21 |
| C | 0 |
| Total of the trace kinds above | 57 |
| K (new keyboard cases, 0 dialogs x 4 rules) | 0 |

## 2. US-PLT01-001 Platform refuses callers without the right, and keeps every tenant's records apart

Type BE | actor Platform developer | screens - | test pack card ST-PLT01-001-BE-01 (first controller or page card) | data sets (story level) D3, D2, D9

### Alternative flow and error cases (N)

| Case | Layer | Given | When (alternative flow or error) | Then | Status code or screen state | Error row | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|---|
| TC-PLT01-001-N01 | pytest API | the normal flow of the story has started (Any request reaches a protected route; a role or permission is changed.) | A caller changes an ID to another user's or unit's record: the record is not returned or changed and the answer does not say whether it exists. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated for this case | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases | ST-PLT01-001-BE-01 (first controller or page card) |
| TC-PLT01-001-N02 | pytest API | the normal flow of the story has started (Any request reaches a protected route; a role or permission is changed.) | A button is hidden for a role but the action is called directly: it is refused. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated for this case | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases | ST-PLT01-001-BE-01 (first controller or page card) |
| TC-PLT01-001-N03 | pytest API | the normal flow of the story has started (Any request reaches a protected route; a role or permission is changed.) | Another person tries to act on an item held by someone else: refused and logged. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | yes: A role or permission change is applied from the next request and an audit entry records who, what and when. | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases | ST-PLT01-001-BE-01 (first controller or page card) |
| TC-PLT01-001-N04 | pytest API | the normal flow of the story has started (Any request reaches a protected route; a role or permission is changed.) | The permission lookup fails: the request is refused (see the story on fail-closed checks). | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated for this case | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases | ST-PLT01-001-BE-01 (first controller or page card) |

### Validation cases (V)

| Case | Layer | Field | Rule | Expected | Status code or screen state | Boundary values to try | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-PLT01-001-V01 | pytest API | route | on the public list or has a guard | build fails | refusal as the outcome says | 'list': accepted<br>'has': accepted<br>any other value: refused<br>empty: as the rule says (accepted when the field is optional)<br>wrong type (a number or an object where text is expected, and the reverse): refused<br>too long (10,000 characters): refused or cut as the rule says, nothing saved | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases | ST-PLT01-001-BE-01 (first controller or page card) |
| TC-PLT01-001-V02 | pytest API | token claims | role, tenant, unit present | 403 FORBIDDEN | 403 FORBIDDEN | empty: as the rule says (accepted when the field is optional)<br>wrong type (a number or an object where text is expected, and the reverse): refused<br>too long (10,000 characters): refused or cut as the rule says, nothing saved | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases, D5 Dealers and QR codes | ST-PLT01-001-BE-01 (first controller or page card) |

## 3. US-PLT01-002 Platform accepts only well-formed input and treats hostile text as plain text

Type BE | actor Platform developer | screens - | test pack card ST-PLT01-002-BE-01 (first card) | data sets (story level) D3, D2

### Alternative flow and error cases (N)

| Case | Layer | Given | When (alternative flow or error) | Then | Status code or screen state | Error row | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|---|
| TC-PLT01-002-N01 | pytest API | the normal flow of the story has started (Any request carries a body, query value, header value, file name or queued message.) | Hostile strings (quote, comment, statement separator) are stored and shown as plain text. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated by the story | D3 Staff accounts, D2 Tenants | ST-PLT01-002-BE-01 (first card) |
| TC-PLT01-002-N02 | pytest API | the normal flow of the story has started (Any request carries a body, query value, header value, file name or queued message.) | A sort name not on the list is refused with the standard error. | the result written in the flow; nothing outside it changes | 422 | ValidationFailedException - A field rule is broken -> 422 standard error with `fields`; nothing saved | none stated by the story | D3 Staff accounts, D2 Tenants | ST-PLT01-002-BE-01 (first card) |
| TC-PLT01-002-N03 | pytest API | the normal flow of the story has started (Any request carries a body, query value, header value, file name or queued message.) | A crafted queue payload with an object type is refused. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated by the story | D3 Staff accounts, D2 Tenants | ST-PLT01-002-BE-01 (first card) |

### Validation cases (V)

| Case | Layer | Field | Rule | Expected | Status code or screen state | Boundary values to try | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-PLT01-002-V01 | pytest API | every field | type, length, format, range per contract | 422 VALIDATION_FAILED naming the field | 422 VALIDATION_FAILED | empty: as the rule says (accepted when the field is optional)<br>wrong type (a number or an object where text is expected, and the reverse): refused<br>too long (10,000 characters): refused or cut as the rule says, nothing saved | D3 Staff accounts, D2 Tenants | ST-PLT01-002-BE-01 (first card) |
| TC-PLT01-002-V02 | pytest API | sort and filter name | on the contract's list | 422 VALIDATION_FAILED | 422 VALIDATION_FAILED | empty: as the rule says (accepted when the field is optional)<br>wrong type (a number or an object where text is expected, and the reverse): refused<br>too long (10,000 characters): refused or cut as the rule says, nothing saved | D3 Staff accounts, D2 Tenants | ST-PLT01-002-BE-01 (first card) |
| TC-PLT01-002-V03 | pytest API | queued input | plain data with schema | message refused | refusal as the outcome says | empty (field missing or blank): refused<br>wrong type (a number or an object where text is expected, and the reverse): refused<br>too long (10,000 characters): refused or cut as the rule says, nothing saved | D3 Staff accounts, D2 Tenants | ST-PLT01-002-BE-01 (first card) |

## 4. US-PLT01-003 Platform shows text as text and sends the project's browser protections with every response

Type BE | actor Platform developer | screens - | test pack card ST-PLT01-003-FE-01 (first card) | data sets (story level) D3, D2

### Alternative flow and error cases (N)

| Case | Layer | Given | When (alternative flow or error) | Then | Status code or screen state | Error row | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|---|
| TC-PLT01-003-N01 | pytest API | the normal flow of the story has started (A page shows user-supplied text; any response is sent; a page loads a file from another origin.) | An origin not on the allow-list is refused. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | CorsRefusedException - Origin not allowed -> Request refused with the standard error | none stated by the story | D3 Staff accounts, D2 Tenants | ST-PLT01-003-FE-01 (first card) |
| TC-PLT01-003-N02 | pytest API | the normal flow of the story has started (A page shows user-supplied text; any response is sent; a page loads a file from another origin.) | A header is missing on a sample route: the header test fails the build. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated by the story | D3 Staff accounts, D2 Tenants | ST-PLT01-003-FE-01 (first card) |

### Validation cases (V)

| Case | Layer | Field | Rule | Expected | Status code or screen state | Boundary values to try | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-PLT01-003-V01 | pytest API | origin | on the allow-list | refused | refusal as the outcome says | empty: as the rule says (accepted when the field is optional)<br>wrong type (a number or an object where text is expected, and the reverse): refused<br>too long (10,000 characters): refused or cut as the rule says, nothing saved | D3 Staff accounts, D2 Tenants | ST-PLT01-003-FE-01 (first card) |

## 5. US-PLT01-004 Platform checks every uploaded file, keeps it safe and detects a changed file or a changed signature

Type BE | actor Content owner | screens - | test pack card ST-PLT01-004-BE-08 (first controller or page card) | data sets (story level) D3

### Alternative flow and error cases (N)

| Case | Layer | Given | When (alternative flow or error) | Then | Status code or screen state | Error row | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|---|
| TC-PLT01-004-N01 | pytest API | the normal flow of the story has started (A file is uploaded, read, or a signed document is checked.) | A file with a wrong extension but right content is judged by content only. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated for this case | D3 Staff accounts | ST-PLT01-004-BE-08 (first controller or page card) |
| TC-PLT01-004-N02 | pytest API | the normal flow of the story has started (A file is uploaded, read, or a signed document is checked.) | A tampered stored file is refused and an alarm raised. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated for this case | D3 Staff accounts | ST-PLT01-004-BE-08 (first controller or page card) |

### Validation cases (V)

| Case | Layer | Field | Rule | Expected | Status code or screen state | Boundary values to try | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-PLT01-004-V01 | pytest API | file | content type, size, safe name, not damaged | 422 VALIDATION_FAILED | 422 VALIDATION_FAILED | empty: as the rule says (accepted when the field is optional)<br>wrong type (a number or an object where text is expected, and the reverse): refused<br>too long (10,000 characters): refused or cut as the rule says, nothing saved | D3 Staff accounts | ST-PLT01-004-BE-08 (first controller or page card) |

## 6. US-PLT01-005 Platform lets an item change status only by an allowed step, once, and keeps a threat note for each sensitive flow

Type BE | actor Platform developer | screens - | test pack card ST-PLT01-005-BE-01 (first card) | data sets (story level) D3, D2

### Alternative flow and error cases (N)

| Case | Layer | Given | When (alternative flow or error) | Then | Status code or screen state | Error row | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|---|
| TC-PLT01-005-N01 | pytest API | the normal flow of the story has started (A status change or a repeated action arrives; a sensitive flow is designed.) | The same key with a different body is refused. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated by the story | D3 Staff accounts, D2 Tenants | ST-PLT01-005-BE-01 (first card) |
| TC-PLT01-005-N02 | pytest API | the normal flow of the story has started (A status change or a repeated action arrives; a sensitive flow is designed.) | A flow without a threat note fails the design review. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated by the story | D3 Staff accounts, D2 Tenants | ST-PLT01-005-BE-01 (first card) |

### Validation cases (V)

| Case | Layer | Field | Rule | Expected | Status code or screen state | Boundary values to try | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-PLT01-005-V01 | pytest API | Idempotency-Key | 16 to 64 characters on every POST, PUT and PATCH | 422 VALIDATION_FAILED | 422 VALIDATION_FAILED | 15 characters (below the limit): refused<br>16 characters (lower limit): accepted<br>64 characters (upper limit): accepted<br>65 characters (limit + 1): refused<br>empty: as the rule says (accepted when the field is optional)<br>wrong type (a number or an object where text is expected, and the reverse): refused<br>too long (640 characters, ten times the limit): refused, nothing saved | D3 Staff accounts, D2 Tenants | ST-PLT01-005-BE-01 (first card) |

## 7. US-PLT01-006 Platform keeps a multi-step action all-or-nothing and releases side effects only after commit

Type BE | actor Platform developer | screens - | test pack card ST-PLT01-006-BE-01 (first card) | data sets (story level) D3, D2, D6

### Alternative flow and error cases (N)

| Case | Layer | Given | When (alternative flow or error) | Then | Status code or screen state | Error row | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|---|
| TC-PLT01-006-N01 | pytest API | the normal flow of the story has started (An action with several writes or with side effects runs.) | The commit fails: the outbox entry is rolled back with it and nothing is sent. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated by the story | D3 Staff accounts, D2 Tenants, D6 Customers and progress states | ST-PLT01-006-BE-01 (first card) |
| TC-PLT01-006-N02 | pytest API | the normal flow of the story has started (An action with several writes or with side effects runs.) | The worker fails after the commit: it retries; delivery is not lost. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated by the story | D3 Staff accounts, D2 Tenants, D6 Customers and progress states | ST-PLT01-006-BE-01 (first card) |

### Validation cases (V)

| Case | Layer | Field | Rule | Expected | Status code or screen state | Boundary values to try | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-PLT01-006-V01 | pytest API | outbox entry | written in the action's transaction | action rolled back | refusal as the outcome says | empty: as the rule says (accepted when the field is optional)<br>wrong type (a number or an object where text is expected, and the reverse): refused<br>too long (10,000 characters): refused or cut as the rule says, nothing saved | D3 Staff accounts, D2 Tenants, D6 Customers and progress states | ST-PLT01-006-BE-01 (first card) |

## 8. US-PLT01-007 Platform limits oversized and too frequent requests and refuses when a security check fails

Type BE | actor Platform administrator | screens - | test pack card ST-PLT01-007-BE-02 (first controller or page card) | data sets (story level) D3, D2, D9, D7

### Alternative flow and error cases (N)

| Case | Layer | Given | When (alternative flow or error) | Then | Status code or screen state | Error row | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|---|
| TC-PLT01-007-N01 | pytest API | the normal flow of the story has started (A request is larger or more frequent than allowed; a security check raises an error.) | A limit passed: refused or slowed with the standard error and limit headers. | the result written in the flow; nothing outside it changes | 429 | RateLimitedException - A limit was passed -> 429 with limit headers | none stated by the story | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states | ST-PLT01-007-BE-02 (first controller or page card) |
| TC-PLT01-007-N02 | pytest API | the normal flow of the story has started (A request is larger or more frequent than allowed; a security check raises an error.) | The permission lookup is down: every protected request is refused. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated by the story | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states | ST-PLT01-007-BE-02 (first controller or page card) |

### Validation cases (V)

| Case | Layer | Field | Rule | Expected | Status code or screen state | Boundary values to try | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-PLT01-007-V01 | pytest API | request size, page size | within the stated limits | 413 or 422 standard error | 413, 422 | empty: as the rule says (accepted when the field is optional)<br>wrong type (a number or an object where text is expected, and the reverse): refused<br>too long (10,000 characters): refused or cut as the rule says, nothing saved | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases, D7 Limits and sign-in states | ST-PLT01-007-BE-02 (first controller or page card) |

## 9. US-PLT01-008 Platform stores secrets as salted hashes and makes every token from a secure random source

Type BE | actor Platform developer | screens - | test pack card ST-PLT01-008-BE-01 (first card) | data sets (story level) D3, D2, D6

### Alternative flow and error cases (N)

| Case | Layer | Given | When (alternative flow or error) | Then | Status code or screen state | Error row | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|---|
| TC-PLT01-008-N01 | pytest API | the normal flow of the story has started (A password or token is saved; a token, session value, reset link or one-time value is created.) | A unit test checks token length. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated by the story | D3 Staff accounts, D2 Tenants, D6 Customers and progress states, D5 Dealers and QR codes | ST-PLT01-008-BE-01 (first card) |
| TC-PLT01-008-N02 | pytest API | the normal flow of the story has started (A password or token is saved; a token, session value, reset link or one-time value is created.) | A data-store test reads the stored value and finds a hash. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated by the story | D3 Staff accounts, D2 Tenants, D6 Customers and progress states | ST-PLT01-008-BE-01 (first card) |

### Validation cases (V)

| Case | Layer | Field | Rule | Expected | Status code or screen state | Boundary values to try | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-PLT01-008-V01 | pytest API | token length | long enough to be guessed only by chance | unit test fails | refusal as the outcome says | empty: as the rule says (accepted when the field is optional)<br>wrong type (a number or an object where text is expected, and the reverse): refused<br>too long (10,000 characters): refused or cut as the rule says, nothing saved | D3 Staff accounts, D2 Tenants, D6 Customers and progress states, D5 Dealers and QR codes | ST-PLT01-008-BE-01 (first card) |

## 10. US-PLT01-009 Platform locks an account after repeated failures and keeps staff passwords and the second step strong

Type BE | actor Tenant administrator | screens - | test pack card ST-PLT01-009-BE-01 (first card) | data sets (story level) D3, D7, D2

### Alternative flow and error cases (N)

| Case | Layer | Given | When (alternative flow or error) | Then | Status code or screen state | Error row | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|---|
| TC-PLT01-009-N01 | pytest API | the normal flow of the story has started (A sign-in fails; a password is set or reset; a most-privileged role signs in.) | A locked account stays locked until the time passes or it is unlocked. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated for this case | D3 Staff accounts, D7 Limits and sign-in states, D2 Tenants | ST-PLT01-009-BE-01 (first card) |
| TC-PLT01-009-N02 | pytest API | the normal flow of the story has started (A sign-in fails; a password is set or reset; a most-privileged role signs in.) | A reset link used a second time is refused. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated for this case | D3 Staff accounts, D7 Limits and sign-in states, D2 Tenants | ST-PLT01-009-BE-01 (first card) |

### Validation cases (V)

| Case | Layer | Field | Rule | Expected | Status code or screen state | Boundary values to try | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-PLT01-009-V01 | pytest API | password | policy, not recent, not on the list | 422 VALIDATION_FAILED with the rule | 422 VALIDATION_FAILED | empty: as the rule says (accepted when the field is optional)<br>wrong type (a number or an object where text is expected, and the reverse): refused<br>too long (10,000 characters): refused or cut as the rule says, nothing saved | D3 Staff accounts, D7 Limits and sign-in states, D2 Tenants | ST-PLT01-009-BE-01 (first card) |
| TC-PLT01-009-V02 | pytest API | reset link | unused and in time | refused | refusal as the outcome says | empty: as the rule says (accepted when the field is optional)<br>wrong type (a text that is not a date): refused<br>too long (10,000 characters): refused or cut as the rule says, nothing saved | D3 Staff accounts, D7 Limits and sign-in states, D2 Tenants | ST-PLT01-009-BE-01 (first card) |

## 11. US-PLT01-010 Platform ends sessions on time, rotates refresh values and ends every session in one shared way

Type BE | actor Customer | screens - | test pack card ST-PLT01-010-BE-08 (first controller or page card) | data sets (story level) D6, D7

### Alternative flow and error cases (N)

| Case | Layer | Given | When (alternative flow or error) | Then | Status code or screen state | Error row | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|---|
| TC-PLT01-010-N01 | pytest API | the normal flow of the story has started (A request arrives after the session limit; a refresh value is used; a session ends.) | Reuse of a refresh value ends the whole session family. | the result written in the flow; nothing outside it changes | 401 | RefreshReuseException - Value already used -> 401, family ended, audit entry | none stated for this case | D6 Customers and progress states, D7 Limits and sign-in states | ST-PLT01-010-BE-08 (first controller or page card) |
| TC-PLT01-010-N02 | pytest API | the normal flow of the story has started (A request arrives after the session limit; a refresh value is used; a session ends.) | A role removal ends the user's sessions at once. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated for this case | D6 Customers and progress states, D7 Limits and sign-in states | ST-PLT01-010-BE-08 (first controller or page card) |

### Validation cases (V)

| Case | Layer | Field | Rule | Expected | Status code or screen state | Boundary values to try | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-PLT01-010-V01 | pytest API | refresh value | unused | refused as reuse, family ended | refusal as the outcome says | empty: as the rule says (accepted when the field is optional)<br>wrong type (a number or an object where text is expected, and the reverse): refused<br>too long (10,000 characters): refused or cut as the rule says, nothing saved | D6 Customers and progress states, D7 Limits and sign-in states | ST-PLT01-010-BE-08 (first controller or page card) |

## 12. US-PLT01-011 Platform keeps sensitive values out of responses and logs and never leaks failure detail

Type BE | actor Customer | screens - | test pack card ST-PLT01-011-BE-01 (first card) | data sets (story level) D6

### Alternative flow and error cases (N)

| Case | Layer | Given | When (alternative flow or error) | Then | Status code or screen state | Error row | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|---|
| TC-PLT01-011-N01 | pytest API | the normal flow of the story has started (A response or log line is produced; any failure occurs.) | A new sensitive field is added to the list and is masked everywhere at once. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated by the story | D6 Customers and progress states | ST-PLT01-011-BE-01 (first card) |
| TC-PLT01-011-N02 | pytest API | the normal flow of the story has started (A response or log line is produced; any failure occurs.) | A failure inside the mapper still returns the standard body. | the result written in the flow; nothing outside it changes | 500 | InternalErrorException - Any unexpected failure -> 500 standard failure body, no detail | none stated by the story | D6 Customers and progress states | ST-PLT01-011-BE-01 (first card) |

### Validation cases (V)

| Case | Layer | Field | Rule | Expected | Status code or screen state | Boundary values to try | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-PLT01-011-V01 | pytest API | sensitive fields | on the masking list | masked or removed | refusal as the outcome says | empty: as the rule says (accepted when the field is optional)<br>wrong type (a number or an object where text is expected, and the reverse): refused<br>too long (10,000 characters): refused or cut as the rule says, nothing saved | D6 Customers and progress states | ST-PLT01-011-BE-01 (first card) |

## 13. US-PLT01-012 Platform writes a tamper-evident audit entry for each sign-in, refusal, administrator action and privilege change

Type BE | actor Tenant administrator | screens - | test pack card ST-PLT01-012-BE-01 (first card) | data sets (story level) D3, D9, D2, D4

### Alternative flow and error cases (N)

| Case | Layer | Given | When (alternative flow or error) | Then | Status code or screen state | Error row | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|---|
| TC-PLT01-012-N01 | pytest API | the normal flow of the story has started (A sign-in, refusal, administrator action or privilege change happens.) | The audit write fails: the action is refused (the audit is not optional). | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | AuditWriteFailedException - Entry could not be written -> The action is refused with the standard error | yes: The audit writer adds an entry with who, what, when and result for each such event. | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | ST-PLT01-012-BE-01 (first card) |
| TC-PLT01-012-N02 | pytest API | the normal flow of the story has started (A sign-in, refusal, administrator action or privilege change happens.) | A removed entry breaks the chain and raises an alarm. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated for this case | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | ST-PLT01-012-BE-01 (first card) |

### Validation cases (V)

| Case | Layer | Field | Rule | Expected | Status code or screen state | Boundary values to try | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-PLT01-012-V01 | pytest API | entry | has who, what, when, result | action refused | refusal as the outcome says | empty: as the rule says (accepted when the field is optional)<br>wrong type (a number or an object where text is expected, and the reverse): refused<br>too long (10,000 characters): refused or cut as the rule says, nothing saved | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D2 Tenants, D4 Programme content | ST-PLT01-012-BE-01 (first card) |

## 14. US-PLT01-013 Operations receive alerts on repeated failures, keep logs in one safe store, and hold a written incident plan

Type INT | actor Delivery lead | screens - | test pack card ST-PLT01-013-BE-01 (first card) | data sets (story level) D3

### Alternative flow and error cases (N)

| Case | Layer | Given | When (alternative flow or error) | Then | Status code or screen state | Error row | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|---|
| TC-PLT01-013-N01 | pytest API | the normal flow of the story has started (Failures pass a threshold; a service writes logs; a suspected security event is raised.) | The alert owner is not named: the alert goes to the delivery team's operations first. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated by the story | D3 Staff accounts | ST-PLT01-013-BE-01 (first card) |
| TC-PLT01-013-N02 | pytest API | the normal flow of the story has started (Failures pass a threshold; a service writes logs; a suspected security event is raised.) | The plan has not been walked through: the build gate does not pass. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated by the story | D3 Staff accounts | ST-PLT01-013-BE-01 (first card) |

### Validation cases (V)

| Case | Layer | Field | Rule | Expected | Status code or screen state | Boundary values to try | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-PLT01-013-V01 | pytest API | log store settings | write-only for services, retention set | configuration test fails | refusal as the outcome says | empty: as the rule says (accepted when the field is optional)<br>wrong type (a number or an object where text is expected, and the reverse): refused<br>too long (10,000 characters): refused or cut as the rule says, nothing saved | D3 Staff accounts | ST-PLT01-013-BE-01 (first card) |

## 15. US-PLT01-014 Platform starts only with valid secure settings and runs with encryption and least rights

Type INT | actor Platform developer | screens - | test pack card ST-PLT01-014-BE-01 (first card) | data sets (story level) D3, D2

### Alternative flow and error cases (N)

| Case | Layer | Given | When (alternative flow or error) | Then | Status code or screen state | Error row | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|---|
| TC-PLT01-014-N01 | pytest API | the normal flow of the story has started (A service starts; an environment is set up; a request arrives over plain HTTP.) | A required setting removed in turn: the start test shows the service refuses and names it. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | ConfigInvalidException - Missing or invalid setting -> Start refused with the setting name | none stated by the story | D3 Staff accounts, D2 Tenants | ST-PLT01-014-BE-01 (first card) |
| TC-PLT01-014-N02 | pytest API | the normal flow of the story has started (A service starts; an environment is set up; a request arrives over plain HTTP.) | A literal lock-out time found in service code fails the scan. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated by the story | D3 Staff accounts, D2 Tenants | ST-PLT01-014-BE-01 (first card) |

### Validation cases (V)

| Case | Layer | Field | Rule | Expected | Status code or screen state | Boundary values to try | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-PLT01-014-V01 | pytest API | required settings | present and valid | service refuses to start and names the setting | refusal as the outcome says | empty: as the rule says (accepted when the field is optional)<br>wrong type (a number or an object where text is expected, and the reverse): refused<br>too long (10,000 characters): refused or cut as the rule says, nothing saved | D3 Staff accounts, D2 Tenants | ST-PLT01-014-BE-01 (first card) |

## 16. US-PLT01-015 The build pipeline stops insecure code, vulnerable dependencies and unreviewed releases

Type INT | actor Delivery lead | screens - | test pack card ST-PLT01-015-IN-01 (first card) | data sets (story level) D3, D7

### Alternative flow and error cases (N)

| Case | Layer | Given | When (alternative flow or error) | Then | Status code or screen state | Error row | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|---|
| TC-PLT01-015-N01 | pytest API | the normal flow of the story has started (A change is merged; a build runs; a release is made.) | A finding with no fix is logged with a reason and does not stop the build. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | yes: The dependency audit stops the build on known critical and high findings that have a fix; others are logged with a reason. | D3 Staff accounts, D7 Limits and sign-in states | ST-PLT01-015-IN-01 (first card) |
| TC-PLT01-015-N02 | pytest API | the normal flow of the story has started (A change is merged; a build runs; a release is made.) | A package with a wrong hash stops the install. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated for this case | D3 Staff accounts, D7 Limits and sign-in states | ST-PLT01-015-IN-01 (first card) |

### Validation cases (V)

| Case | Layer | Field | Rule | Expected | Status code or screen state | Boundary values to try | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-PLT01-015-V01 | pytest API | build | no secret, no fixable critical or high finding, lock file hashes match | build stops | refusal as the outcome says | empty: as the rule says (accepted when the field is optional)<br>wrong type (a number or an object where text is expected, and the reverse): refused<br>too long (10,000 characters): refused or cut as the rule says, nothing saved | D3 Staff accounts, D7 Limits and sign-in states | ST-PLT01-015-IN-01 (first card) |

## 17. US-PLT01-016 Platform calls outside systems only at configured addresses and fails safely when they are slow

Type INT | actor Platform developer | screens - | test pack card ST-PLT01-016-BE-01 (first card) | data sets (story level) D3, D2, D9, D1

### Alternative flow and error cases (N)

| Case | Layer | Given | When (alternative flow or error) | Then | Status code or screen state | Error row | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|---|
| TC-PLT01-016-N01 | pytest API | the normal flow of the story has started (The server calls a text message, e-mail, speech or other outside provider.) | An internal address given by a user is refused. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated by the story | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases, D1 Platform masters | ST-PLT01-016-BE-01 (first card) |
| TC-PLT01-016-N02 | pytest API | the normal flow of the story has started (The server calls a text message, e-mail, speech or other outside provider.) | The breaker is open: the caller gets a quick failure and the standard error. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | OutsideCallFailedException - Timeout, error or open breaker -> Standard error, no provider detail | none stated by the story | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases, D1 Platform masters | ST-PLT01-016-BE-01 (first card) |

### Validation cases (V)

| Case | Layer | Field | Rule | Expected | Status code or screen state | Boundary values to try | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-PLT01-016-V01 | pytest API | address | in the configured allow-list | call refused | refusal as the outcome says | empty: as the rule says (accepted when the field is optional)<br>wrong type (a number or an object where text is expected, and the reverse): refused<br>too long (10,000 characters): refused or cut as the rule says, nothing saved | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases, D1 Platform masters | ST-PLT01-016-BE-01 (first card) |

## 18. US-PLT01-017 Platform accepts calls from outside systems only when their signature is valid and fresh

Type INT | actor Tenant administrator | screens - | test pack card ST-PLT01-017-BE-03 (first controller or page card) | data sets (story level) D3, D2

### Alternative flow and error cases (N)

| Case | Layer | Given | When (alternative flow or error) | Then | Status code or screen state | Error row | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|---|
| TC-PLT01-017-N01 | pytest API | the normal flow of the story has started (An outside system calls a callback or webhook of the platform.) | A replay of a valid call is refused as repeated. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | BadSignatureException - Signature or timestamp wrong, or call repeated -> Standard error | none stated by the story | D3 Staff accounts, D2 Tenants | ST-PLT01-017-BE-03 (first controller or page card) |

### Validation cases (V)

| Case | Layer | Field | Rule | Expected | Status code or screen state | Boundary values to try | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-PLT01-017-V01 | pytest API | signature and timestamp | valid and recent | call refused | refusal as the outcome says | empty: as the rule says (accepted when the field is optional)<br>wrong type (a number or an object where text is expected, and the reverse): refused<br>too long (10,000 characters): refused or cut as the rule says, nothing saved | D3 Staff accounts, D2 Tenants | ST-PLT01-017-BE-03 (first controller or page card) |

