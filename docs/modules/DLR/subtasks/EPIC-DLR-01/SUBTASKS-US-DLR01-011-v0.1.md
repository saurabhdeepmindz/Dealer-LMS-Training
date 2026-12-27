# Sub-tasks · US-DLR01-011 Dealer isolation test pack

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-DLR01-011** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-DLR01-011 Dealer isolation test pack |
| Epic | EPIC-DLR-01 (Dealer dashboard and performance (dealer console)) |
| Layer | Integration (back-end classes) |
| Story size | No build hours (test-pack story: its effort sits in the Testing line) |
| Built from | LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md, slice 11; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 4 |
| Acceptance criteria | 5 (3 security) |
| Contracts | none (internal story) |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-DLR01-011-01 | AC-DLR01-X-10 | Given the sum of all dealers' figures of a tenant, when the dealer dashboards of two dealers are read, then each customer is counted for one dealer only (the dealer of entry). | - | TC-DLR01-011-P01 | ST-DLR01-011-BE-01 |
| AC-US-DLR01-011-02 | AC-DLR01-X-08 | Given a Dealer Administrator of dealer D1, when they send the id of dealer D2 or of another tenant in any request, then it is refused or returns not found, and no figure of D2 is returned. | - | TC-DLR01-011-P02 | ST-DLR01-011-BE-01 |
| AC-US-DLR01-011-03 | AC-SEC-DLR01-X-02 | Given a signed-in dealer user of dealer D1 in tenant A, when they send an id of dealer D2 or of tenant B, then the record is not returned or changed. | TC-DLR01-011-S01 (security) | - | ST-DLR01-011-BE-01 |
| AC-US-DLR01-011-04 | AC-SEC-DLR01-X-03 | Given a direct call to any dealer-console query without the dealer filter, when it is made, then it returns nothing. | TC-DLR01-011-S02 (security) | - | ST-DLR01-011-BE-01 |
| AC-US-DLR01-011-05 | AC-SEC-DLR01-X-04 | Given a Tenant Administrator or Content Owner, when they call a dealer-console route, then they are refused unless the contract names that role for the route. | TC-DLR01-011-S03 (security) | - | ST-DLR01-011-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| RbacMatrix | ST-PLT01-001-BE-17 | ST-DLR01-011-BE-02 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| DealerDashboardQuery | ST-DLR01-001-BE-04 | ST-DLR01-011-BE-02 |
| DealerConsoleRoutes | ST-DLR01-009-BE-03 | ST-DLR01-011-BE-02 |
| DealerScopeProbe | ST-DLR01-009-BE-04 | ST-DLR01-011-BE-02 |

## 4. Work order (test first)

Start with card ST-DLR01-011-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-DLR01-011-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-DLR01-011-BE-03 | supporting unit test | TenantTotalsReaderPort: totalsForPeriod |
| 2 | ST-DLR01-011-BE-04 | supporting unit test | InMemoryTenantTotalsReader: seed, totalsForPeriod |
| 3 | ST-DLR01-011-BE-01 | TC-DLR01-011-E01, TC-DLR01-011-P01, TC-DLR01-011-E02, TC-DLR01-011-P02, TC-DLR01-011-S01, TC-DLR01-011-S02, TC-DLR01-011-S03 | DealerConsoleRestrictedActions: list |
| 4 | ST-DLR01-011-BE-02 | supporting unit test | DealerIsolationSpec: runMatrix, crossDealer, crossTenant, dealerFiguresAddUp |

## 5. The sub-tasks

### ST-DLR01-011-BE-01 DealerConsoleRestrictedActions

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `tests/rbac/dealer-console-restricted-actions.ts` (new). Test file: `tests/rbac/dealer-console-restricted-actions.spec.ts`. |
| Classes and methods | DealerConsoleRestrictedActions: list |
| What to do | `list`:<br>1. Return one row for each route of stories 1 to 10: route, allowed roles, refused roles.<br>2. A new route is added here in the same change; the matrix test reads this list.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | none (can start at once) |
| Test first | Cases TC-DLR01-011-E01, TC-DLR01-011-E02, TC-DLR01-011-P01, TC-DLR01-011-P02, TC-DLR01-011-S01, TC-DLR01-011-S02, TC-DLR01-011-S03. This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/tests/rbac/dealer-console-restricted-actions.ts` |
| OWASP | A01 · AC-SEC-DLR01-X-02; AC-SEC-DLR01-X-03; AC-SEC-DLR01-X-04 · The record is not returned or changed; The dealer filter is applied in the data layer on every query, including counts and totals; a direct call without the filter returns nothing; They are refused unless the contract names that role for the route; tenant-wide reports stay on the tenant report routes |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-DLR01-011-E01, TC-DLR01-011-E02, TC-DLR01-011-P01, TC-DLR01-011-P02, TC-DLR01-011-S01, TC-DLR01-011-S02, TC-DLR01-011-S03). The security test TC-DLR01-011-S01 of AC-SEC-DLR01-X-02 passes, and `@owasp A01 AC-SEC-DLR01-X-02` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-DLR01-011-S02 of AC-SEC-DLR01-X-03 passes, and `@owasp A01 AC-SEC-DLR01-X-03` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-DLR01-011-S03 of AC-SEC-DLR01-X-04 passes, and `@owasp A01 AC-SEC-DLR01-X-04` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-011-BE-02 DealerIsolationSpec

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `tests/rbac/dealer-isolation.spec.ts` (new). Test file: `tests/rbac/dealer-isolation.spec.spec.ts`. |
| Classes and methods | DealerIsolationSpec: runMatrix, crossDealer, crossTenant, dealerFiguresAddUp |
| What to do | `runMatrix`: Build the matrix of routes by roles from DealerConsoleRestrictedActions and DealerConsoleRoutes; RbacMatrix.forEachRestrictedAction calls each cell and expects the standard refusal; then the cross-dealer and cross-tenant id cases (DealerScopeProbe).<br>`crossDealer`:<br>1. Call every route of stories 1 to 10 as the Administrator of D1 with an id of D2.<br>2. Expect a refusal or 404 and no data of D2.<br>`crossTenant`:<br>1. Call every route with an id of another tenant.<br>2. Expect a refusal or 404 and no data.<br>`dealerFiguresAddUp`: Seed two dealers; the sum of the dealers' dashboard figures equals the tenant totals read through TenantTotalsReaderPort for the same period. |
| Depends on | RbacMatrix.forEachRestrictedAction (LLD-EPIC-PLT-01, ST-PLT01-001-BE-17); DealerScopeProbe (ST-DLR01-009-BE-04); DealerDashboardQuery.read (ST-DLR01-001-BE-04); TenantTotalsReaderPort.totalsForPeriod (ST-DLR01-011-BE-03); DealerConsoleRestrictedActions (ST-DLR01-011-BE-01); DealerConsoleRoutes (ST-DLR01-009-BE-03) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-DLR01-011. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/tests/rbac/dealer-isolation.spec.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-011-BE-03 TenantTotalsReaderPort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/reports/src/ports/tenant-totals-reader.port.ts` (new). Test file: `libs/reports/src/ports/tenant-totals-reader.port.spec.ts`. |
| Classes and methods | TenantTotalsReaderPort: totalsForPeriod |
| What to do | Input: tenant and period. Answer: the tenant's signed in, Awareness, Education and Assessment counts, worked by the same rules as the tenant reports (EPIC-TEN-03). |
| Depends on | none (can start at once) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-DLR01-011. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/ports/tenant-totals-reader.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-011-BE-04 InMemoryTenantTotalsReader

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/reports/src/ports/tenant-totals-reader.fakes.ts` (new). Test file: `libs/reports/src/ports/tenant-totals-reader.fakes.spec.ts`. |
| Classes and methods | InMemoryTenantTotalsReader: seed, totalsForPeriod |
| What to do | `seed`: Fill the stand-in with the values a test wants (tenant, dealer, customer ...).<br>`totalsForPeriod`:<br>1. Keep everything in memory: answer from the values given to seed(); a call for something never seeded gets the same 'nothing found' answer as the real class, not an error.<br>2. Never read or write a file, a table or the network; failNext, where the class has it, makes the next call fail once. |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-DLR01-011. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/ports/tenant-totals-reader.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-DLR01-011-BE-01 | AC-US-DLR01-011-01, AC-US-DLR01-011-02, AC-US-DLR01-011-03, AC-US-DLR01-011-04, AC-US-DLR01-011-05 | TC-DLR01-011-E01, TC-DLR01-011-P01, TC-DLR01-011-E02, TC-DLR01-011-P02, TC-DLR01-011-S01, TC-DLR01-011-S02, TC-DLR01-011-S03 | `tests/rbac/dealer-console-restricted-actions.ts` | section 6, slice 11 |
| ST-DLR01-011-BE-02 | - | - | `tests/rbac/dealer-isolation.spec.ts` | section 6, slice 11 |
| ST-DLR01-011-BE-03 | - | - | `libs/reports/src/ports/tenant-totals-reader.port.ts` | section 6, slice 11 |
| ST-DLR01-011-BE-04 | - | - | `libs/reports/src/ports/tenant-totals-reader.fakes.ts` | section 6, slice 11 |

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
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md, the story and the pseudo-code. |
