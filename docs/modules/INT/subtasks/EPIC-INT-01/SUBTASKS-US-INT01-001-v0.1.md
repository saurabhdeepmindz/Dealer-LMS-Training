# Sub-tasks · US-INT01-001 Every screen function is a contract operation with one envelope and error body, and the public path stays closed (Phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-INT01-001** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-INT01-001 Every screen function is a contract operation with one envelope and error body, and the public path stays closed (Phase 1) |
| Epic | EPIC-INT-01 (Public API, API keys and webhooks) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md, slice 1; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 5 |
| Acceptance criteria | 8 (1 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-INT01-C01 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-INT01-001-01 | AC-INT01-X-01 | Given any function that a customer screen or an administration screen performs, when the contract is read, then there is an operation for it under /api/customer/v1 or /api/admin/v1, and the screen calls that operation; no screen uses a path that is not in the contract. | TC-INT01-001-J01 | TC-INT01-001-P01 | ST-INT01-001-IN-01 |
| AC-US-INT01-001-02 | AC-INT01-X-02 | Given a response from any operation, when it is read, then a success has the envelope with data and meta and a failure has the error body with code, message, requestId and the fields that failed (the contract rules). | TC-INT01-001-J02 | TC-INT01-001-P02 | ST-INT01-001-IN-01 |
| AC-US-INT01-001-03 | AC-INT01-X-03 | Given the contract files customer.v1, admin.v1 and public.v1, when the build runs the contract check, then every operation has an id, a method, a path, its roles, its errors and an example; a missing part stops the build. | TC-INT01-001-J03 | TC-INT01-001-P03 | ST-INT01-001-IN-01 |
| AC-US-INT01-001-04 | AC-INT01-X-04 | Given a token for one base path, when it is used on another base path (for example a customer token on /api/admin/v1), then the call is refused with the standard error. | TC-INT01-001-J04 | TC-INT01-001-P04 | ST-INT01-001-IN-01 |
| AC-US-INT01-001-05 | AC-INT01-X-05 | Given the platform's own screens and an outside caller, when they call the same operation with the same rights, then they get the same answer; no hidden path exists that only the screens can use. | TC-INT01-001-J05 | TC-INT01-001-P05 | ST-INT01-001-IN-01 |
| AC-US-INT01-001-06 | AC-INT01-X-06 | Given phase 1, when the public base path is read, then it holds only the certificate check (API-PUB-01 (US-CUS07-005)) and the health probes (API-HLT-01 (US-PLT02-001), API-HLT-02 (US-PLT02-001)); no other operation is open to outside parties and no key is accepted by any operation. | TC-INT01-001-J06 | TC-INT01-001-P06 | ST-INT01-001-IN-01 |
| AC-US-INT01-001-07 | AC-INT01-X-07 | Given the API is to become public, when the decision to open it is taken, then the opening needs only the key and webhook parts of this epic and the public base path, with no change to the operations that the screens use (see P-1). | TC-INT01-001-J07 | TC-INT01-001-P07 | ST-INT01-001-IN-01 |
| AC-US-INT01-001-08 | AC-SEC-INT01-X-15 | Given any failure, when the answer is sent, then it has the standard failure body without stack, query or library names. | TC-INT01-001-S01 (security) | - | ST-INT01-001-BE-02 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AccessTokenService | ST-PLT01-010-BE-01 | ST-INT01-001-BE-01 |
| FailClosedRunner | ST-PLT01-007-BE-04 | ST-INT01-001-BE-01 |
| RouteInventory | ST-PLT01-001-BE-16 | ST-INT01-001-BE-03 |
| StandardErrorFilter | ST-PLT01-011-BE-06 | ST-INT01-001-BE-02 |

## 4. Work order (test first)

Start with card ST-INT01-001-IN-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-INT01-001-IN-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-INT01-001-BE-01 | supporting unit test | BasePathGuard: canActivate |
| 2 | ST-INT01-001-BE-02 | TC-INT01-001-S01 | ErrorBodyContract: assertShape, assertNoInternalDetail |
| 3 | ST-INT01-001-BE-03 | supporting unit test | PublicPathClosed: assertOnlyKnownOperations, assertNoKeyAccepted |
| 4 | ST-INT01-001-IN-01 | TC-INT01-001-J01, TC-INT01-001-P01, TC-INT01-001-J02, TC-INT01-001-P02, TC-INT01-001-J03, TC-INT01-001-P03, TC-INT01-001-J04, TC-INT01-001-P04, TC-INT01-001-J05, TC-INT01-001-P05, TC-INT01-001-J06, TC-INT01-001-P06, TC-INT01-001-J07, TC-INT01-001-P07 | ContractCheck: run, collectMisses |
| 5 | ST-INT01-001-IN-02 | supporting unit test | ScreenPathCheck: run |

## 5. The sub-tasks

### ST-INT01-001-IN-01 ContractCheck

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `scripts/contract/contract-check.cjs` (-). Test file: `scripts/contract/contract-check.spec.ts`. |
| Classes and methods | ContractCheck: run, collectMisses |
| What to do | `run`:<br>1. Read the three contract files.<br>2. For each operation check id, method, path, roles, errors and example; collect the misses.<br>3. Stop the build if anything is missing or unknown.<br>4. ScreenPathCheck.run compares the paths used by the screens (front-end service layer) with the contract paths and stops the build on a path that is not in the contract.<br>`collectMisses`:<br>1. For each operation of customer.v1, admin.v1 and public.v1 test these parts: id, method, path, roles, errors, example.<br>2. Add one line to the list of misses for each missing part, naming the file, the operation id and the part.<br>3. Return the list; run() stops the build with exit code 1 when the list is not empty.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | ScreenPathCheck.run (ST-INT01-001-IN-02) |
| Test first | Cases TC-INT01-001-J01, TC-INT01-001-J02, TC-INT01-001-J03, TC-INT01-001-J04, TC-INT01-001-J05, TC-INT01-001-J06, TC-INT01-001-J07, TC-INT01-001-P01, TC-INT01-001-P02, TC-INT01-001-P03, TC-INT01-001-P04, TC-INT01-001-P05, TC-INT01-001-P06, TC-INT01-001-P07. Unit test beside the file. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/scripts/contract/contract-check.cjs` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT01-001-J01, TC-INT01-001-J02, TC-INT01-001-J03, TC-INT01-001-J04, TC-INT01-001-J05, TC-INT01-001-J06, TC-INT01-001-J07, TC-INT01-001-P01, TC-INT01-001-P02, TC-INT01-001-P03, TC-INT01-001-P04, TC-INT01-001-P05, TC-INT01-001-P06, TC-INT01-001-P07). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT01-001-IN-02 ScreenPathCheck

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `scripts/contract/screen-path-check.cjs` (-). Test file: `scripts/contract/screen-path-check.spec.ts`. |
| Classes and methods | ScreenPathCheck: run |
| What to do | `run`:<br>1. Read the paths the screens call: the api service files of the front end, one path string for each call.<br>2. Read the paths of the three contract files and compare each screen path with them, treating {id} parts as wildcards.<br>3. Print every screen path that is not in the contract with the file and line; stop the build with exit code 1 when there is one. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the file. No case id of its own: it carries US-INT01-001. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/scripts/contract/screen-path-check.cjs` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT01-001-BE-01 BasePathGuard

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/security/src/guards/base-path.guard.ts` (FailClosedRunner, AccessTokenService). Test file: `libs/security/src/guards/base-path.guard.spec.ts`. |
| Classes and methods | BasePathGuard: canActivate |
| What to do | `canActivate`:<br>1. Read the base path of the request (customer, admin, public) and the audience of the verified token (AccessTokenService.verify).<br>2. Refuse with the standard error when they do not match (a customer token on the admin path).<br>3. The check runs inside FailClosedRunner.run: if it cannot decide, refuse. |
| Depends on | AccessTokenService.verify (LLD-EPIC-PLT-01, ST-PLT01-010-BE-01); FailClosedRunner.run (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-INT01-001. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/security/src/guards/base-path.guard.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT01-001-BE-02 ErrorBodyContract

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `tests/api/error-body-contract.spec.ts` (StandardErrorFilter, BaseException). Test file: `tests/api/error-body-contract.spec.spec.ts`. |
| Classes and methods | ErrorBodyContract: assertShape, assertNoInternalDetail |
| What to do | **Call StandardErrorFilter.catch** (LLD-EPIC-PLT-01, ST-PLT01-011-BE-06) for control A05; do not rebuild it.<br>`assertShape`:<br>1. Call one route of each base path with a wrong body, a wrong token and an unknown id.<br>2. Expect every answer to have exactly code, message, requestId and the failed fields (when the error is a validation error), and the success answers data and meta.<br>`assertNoInternalDetail`:<br>1. For each app provoke a failure of every kind (validation, refusal, unknown error).<br>2. Assert the body is the standard error (code, message, requestId, fields) and holds no stack, query text or library name (StandardErrorFilter.catch). |
| Depends on | StandardErrorFilter.catch (LLD-EPIC-PLT-01, ST-PLT01-011-BE-06) |
| Test first | Cases TC-INT01-001-S01. This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/tests/api/error-body-contract.spec.ts` |
| OWASP | A05 · AC-SEC-INT01-X-15 · Any failure gives the standard body without stack, query or library names |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT01-001-S01). The security test TC-INT01-001-S01 of AC-SEC-INT01-X-15 passes, and `@owasp A05 AC-SEC-INT01-X-15` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT01-001-BE-03 PublicPathClosed

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `tests/api/public-path-closed.spec.ts` (RouteInventory, PublicRoutes). Test file: `tests/api/public-path-closed.spec.spec.ts`. |
| Classes and methods | PublicPathClosed: assertOnlyKnownOperations, assertNoKeyAccepted |
| What to do | `assertOnlyKnownOperations`:<br>1. Collect the routes of the public base path with RouteInventory.collect.<br>2. Expect exactly API-PUB-01, API-HLT-01 and API-HLT-02; any other route is a failure naming the route.<br>`assertNoKeyAccepted`:<br>1. List the operations of the public contract: only the certificate check (API-PUB-01) and the health probes (API-HLT-01, API-HLT-02).<br>2. Send a request with an API key header to every operation.<br>3. Assert it is refused: no key is accepted in phase 1. |
| Depends on | RouteInventory.collect (LLD-EPIC-PLT-01, ST-PLT01-001-BE-16) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-INT01-001. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/tests/api/public-path-closed.spec.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-INT01-001-IN-01 | AC-US-INT01-001-01, AC-US-INT01-001-02, AC-US-INT01-001-03, AC-US-INT01-001-04, AC-US-INT01-001-05, AC-US-INT01-001-06, AC-US-INT01-001-07 | TC-INT01-001-J01, TC-INT01-001-P01, TC-INT01-001-J02, TC-INT01-001-P02, TC-INT01-001-J03, TC-INT01-001-P03, TC-INT01-001-J04, TC-INT01-001-P04, TC-INT01-001-J05, TC-INT01-001-P05, TC-INT01-001-J06, TC-INT01-001-P06, TC-INT01-001-J07, TC-INT01-001-P07 | `scripts/contract/contract-check.cjs` | section 6, slice 1 |
| ST-INT01-001-IN-02 | - | - | `scripts/contract/screen-path-check.cjs` | section 6, slice 1 |
| ST-INT01-001-BE-01 | - | - | `libs/security/src/guards/base-path.guard.ts` | section 6, slice 1 |
| ST-INT01-001-BE-02 | AC-US-INT01-001-08 | TC-INT01-001-S01 | `tests/api/error-body-contract.spec.ts` | section 6, slice 1 |
| ST-INT01-001-BE-03 | - | - | `tests/api/public-path-closed.spec.ts` | section 6, slice 1 |

## 7. Rules for the developer

- Start from the copied pseudo-code of the card (the path is on the card). `/prd` copies it into the source folder, one story at a time; this document never copies it.
- Write the card's tests first, from the test pack. Run them and see them fail; then write the code.
- Keep each class within 250 lines and each method within 30 lines. Split before you pass the limit and add the new class to the LLD first.
- When the code differs from the LLD, update the LLD and its pseudo-code in the same piece of work and raise the version; the old version goes to `archive/`.
- Status values in the class block: `pseudo` then `elaborated` then `built`. A control class is not `built` until its security test passes.
- No secret, name, mobile number or code in a log line, error body or test output. Use the platform masking.
- Call the platform classes named on the cards. Do not write a second copy of a guard, pipe, filter, interceptor, session class or audit writer.
- Dates and times: use the shared day helper, never the machine clock directly; test at 23:00 local time.

## 8. Open points

{blue}Each point has a suggested answer; none is confirmed.{/blue}

| # | Point | Suggested answer | Decision made |
|---|---|---|---|
| TBD-INT01-C01 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md, the story and the pseudo-code. |
