# Sub-tasks · US-INT01-004 Contract file and reference page are built from the code and are not served by production (Phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-INT01-004** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-INT01-004 Contract file and reference page are built from the code and are not served by production (Phase 1) |
| Epic | EPIC-INT-01 (Public API, API keys and webhooks) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md, slice 4; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 4 |
| Acceptance criteria | 6 (3 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-INT01-C01 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-INT01-004-01 | AC-INT01-X-16 | Given the API, when a developer asks for the contract file, then a downloadable OpenAPI file for each base path is available and matches the running code. | TC-INT01-004-J01 | TC-INT01-004-P01 | ST-INT01-004-IN-01 |
| AC-US-INT01-004-02 | AC-INT01-X-17 | Given the API, when a developer opens the reference page, then it shows every operation with its parameters, answers, errors and examples and lets the developer try a call against the test environment with a test key. | TC-INT01-004-J02 | TC-INT01-004-P02 | ST-INT01-004-IN-01 |
| AC-US-INT01-004-03 | AC-INT01-X-18 | Given the production environment, when the reference page is requested there, then it is not served by production; it is delivered with the contract and served offline or in the test environment (see P-4). | TC-INT01-004-J03 | TC-INT01-004-P03 | ST-INT01-004-IN-01 |
| AC-US-INT01-004-04 | AC-SEC-INT01-X-13 | Given production, when it is inspected, then it serves no interactive reference page or debug endpoint, and the contract file is the only description given. | TC-INT01-004-S01 (security) | - | ST-INT01-004-BE-01 |
| AC-US-INT01-004-05 | AC-SEC-INT01-X-14 | Given an origin that is not on the allow-list, when it calls the API from a browser, then the call is refused. | TC-INT01-004-S02 (security) | - | ST-INT01-004-BE-02 |
| AC-US-INT01-004-06 | AC-SEC-INT01-X-15 | Given any failure, when the answer is sent, then it has the standard failure body without stack, query or library names. | TC-INT01-004-S03 (security) | - | ST-INT01-004-IN-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| CorsAllowList | ST-PLT01-003-BE-01 | ST-INT01-004-BE-02 |
| SecureBootstrap | ST-PLT01-014-BE-05 | ST-INT01-004-BE-01 |
| StartupCheck | ST-PLT01-014-BE-04 | ST-INT01-004-BE-01 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| ContractCheck | ST-INT01-001-IN-01 | ST-INT01-004-IN-01 |

## 4. Work order (test first)

Start with card ST-INT01-004-IN-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-INT01-004-IN-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-INT01-004-BE-01 | TC-INT01-004-S01 | NoReferenceInProduction: assertNoPage, assertNoDebugRoute |
| 2 | ST-INT01-004-BE-02 | TC-INT01-004-S02 | OriginRefusedSpec: assertRefused |
| 3 | ST-INT01-004-IN-01 | TC-INT01-004-J01, TC-INT01-004-P01, TC-INT01-004-J02, TC-INT01-004-P02, TC-INT01-004-J03, TC-INT01-004-P03, TC-INT01-004-S03 | OpenApiPublisher: build, compareWithRunning |
| 4 | ST-INT01-004-IN-02 | supporting unit test | ReferencePageBuilder: build |

## 5. The sub-tasks

### ST-INT01-004-IN-01 OpenApiPublisher

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `scripts/contract/openapi-publish.cjs` (-). Test file: `scripts/contract/openapi-publish.spec.ts`. |
| Classes and methods | OpenApiPublisher: build, compareWithRunning |
| What to do | `build`:<br>1. Build the OpenAPI file of each base path from the code annotations.<br>2. compareWithRunning: stop the build if the file and the running code differ.<br>3. ReferencePageBuilder.build makes the offline page from the file and packages it with the contract.<br>`compareWithRunning`:<br>1. Build the OpenAPI file from the code annotations and read the contract file of the same base path.<br>2. Compare operation by operation: id, method, path, parameters, answers and errors.<br>3. Print each difference and stop the build when there is one, so that file and code cannot drift.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | ContractCheck.run (ST-INT01-001-IN-01); ReferencePageBuilder.build (ST-INT01-004-IN-02) |
| Test first | Cases TC-INT01-004-J01, TC-INT01-004-J02, TC-INT01-004-J03, TC-INT01-004-P01, TC-INT01-004-P02, TC-INT01-004-P03, TC-INT01-004-S03. Unit test beside the file. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/scripts/contract/openapi-publish.cjs` |
| OWASP | A05 · AC-SEC-INT01-X-15 · Any failure gives the standard body without stack, query or library names |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT01-004-J01, TC-INT01-004-J02, TC-INT01-004-J03, TC-INT01-004-P01, TC-INT01-004-P02, TC-INT01-004-P03, TC-INT01-004-S03). The security test TC-INT01-004-S03 of AC-SEC-INT01-X-15 passes, and `@owasp A05 AC-SEC-INT01-X-15` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT01-004-IN-02 ReferencePageBuilder

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `scripts/contract/reference-page-build.cjs` (-). Test file: `scripts/contract/reference-page-build.spec.ts`. |
| Classes and methods | ReferencePageBuilder: build |
| What to do | `build`:<br>1. Read the contract file of each base path.<br>2. Write one static page with every operation, its parameters, answers, errors and examples; the try-a-call part is only in the test-environment build and uses a test key.<br>3. Write the page into the delivery folder of the contract, never into the production image. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the file. No case id of its own: it carries US-INT01-004. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/scripts/contract/reference-page-build.cjs` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT01-004-BE-01 NoReferenceInProduction

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `tests/api/no-reference-in-production.spec.ts` (StartupCheck, SecureBootstrap). Test file: `tests/api/no-reference-in-production.spec.spec.ts`. |
| Classes and methods | NoReferenceInProduction: assertNoPage, assertNoDebugRoute |
| What to do | **Call StartupCheck.run** (LLD-EPIC-PLT-01, ST-PLT01-014-BE-04) for control A05; do not rebuild it.<br>`assertNoPage`:<br>1. Start the app with the production settings (StartupCheck.run).<br>2. Assert that no route serves the reference page, the OpenAPI file or a debug endpoint; the contract file is the only description given.<br>`assertNoDebugRoute`:<br>1. Start the app in production mode; request /docs, /swagger, /api-docs, /debug, /metrics and /health/detail from outside.<br>2. Expect 404 for each (the two health probes of API-HLT-01 and API-HLT-02 excepted). |
| Depends on | StartupCheck.run (LLD-EPIC-PLT-01, ST-PLT01-014-BE-04); SecureBootstrap.apply (LLD-EPIC-PLT-01, ST-PLT01-014-BE-05) |
| Test first | Cases TC-INT01-004-S01. This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/tests/api/no-reference-in-production.spec.ts` |
| OWASP | A05 · AC-SEC-INT01-X-13 · Production serves no reference page or debug endpoint; the contract file is the only description |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT01-004-S01). The security test TC-INT01-004-S01 of AC-SEC-INT01-X-13 passes, and `@owasp A05 AC-SEC-INT01-X-13` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT01-004-BE-02 OriginRefusedSpec

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `tests/api/origin-refused.spec.ts` (CorsAllowList). Test file: `tests/api/origin-refused.spec.spec.ts`. |
| Classes and methods | OriginRefusedSpec: assertRefused |
| What to do | **Call CorsAllowList.isAllowed** (LLD-EPIC-PLT-01, ST-PLT01-003-BE-01) for control A05; do not rebuild it.<br>`assertRefused`:<br>1. Call from a browser origin that is not on the list.<br>2. Assert the call is refused (CorsAllowList.isAllowed). |
| Depends on | CorsAllowList.isAllowed (LLD-EPIC-PLT-01, ST-PLT01-003-BE-01) |
| Test first | Cases TC-INT01-004-S02. This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/tests/api/origin-refused.spec.ts` |
| OWASP | A05 · AC-SEC-INT01-X-14 · A browser call from an origin not on the allow-list is refused |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT01-004-S02). The security test TC-INT01-004-S02 of AC-SEC-INT01-X-14 passes, and `@owasp A05 AC-SEC-INT01-X-14` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-INT01-004-IN-01 | AC-US-INT01-004-01, AC-US-INT01-004-02, AC-US-INT01-004-03, AC-US-INT01-004-06 | TC-INT01-004-J01, TC-INT01-004-P01, TC-INT01-004-J02, TC-INT01-004-P02, TC-INT01-004-J03, TC-INT01-004-P03, TC-INT01-004-S03 | `scripts/contract/openapi-publish.cjs` | section 6, slice 4 |
| ST-INT01-004-IN-02 | - | - | `scripts/contract/reference-page-build.cjs` | section 6, slice 4 |
| ST-INT01-004-BE-01 | AC-US-INT01-004-04 | TC-INT01-004-S01 | `tests/api/no-reference-in-production.spec.ts` | section 6, slice 4 |
| ST-INT01-004-BE-02 | AC-US-INT01-004-05 | TC-INT01-004-S02 | `tests/api/origin-refused.spec.ts` | section 6, slice 4 |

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
