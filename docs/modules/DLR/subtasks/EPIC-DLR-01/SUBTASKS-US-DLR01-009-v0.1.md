# Sub-tasks · US-DLR01-009 Dealer scope comes from the session on every dealer-console route

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-DLR01-009** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-DLR01-009 Dealer scope comes from the session on every dealer-console route |
| Epic | EPIC-DLR-01 (Dealer dashboard and performance (dealer console)) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md, slice 9; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 5 |
| Acceptance criteria | 9 (7 security) |
| Contracts | none (internal story) |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-DLR01-009-01 | AC-DLR01-X-08 | Given a Dealer Administrator of dealer D1, when they send the id of dealer D2 or of another tenant in any dashboard request, then it is refused or returns not found, and no figure of D2 is returned. | TC-DLR01-009-J01 | TC-DLR01-009-P01 | ST-DLR01-009-BE-01 |
| AC-US-DLR01-009-02 | AC-DLR01-X-09 | Given a Dealer Administrator, when they request the dashboard, then the dealer is taken from their signed-in session and not from the request body; a body or query dealer id that differs is ignored or refused. | TC-DLR01-009-J02 | TC-DLR01-009-P02 | ST-DLR01-009-BE-01 |
| AC-US-DLR01-009-03 | AC-SEC-DLR01-X-01 | Given a caller without a Dealer Administrator or Dealer Staff role, when they call a dealer-console route, then it is refused and a security-log entry is written. | TC-DLR01-009-S01 (security) | - | ST-DLR01-009-BE-01 |
| AC-US-DLR01-009-04 | AC-SEC-DLR01-X-02 | Given a signed-in dealer user of dealer D1 in tenant A, when they send an id of dealer D2 or of tenant B (a customer, coupon, question or export id), then the record is not returned or changed. | TC-DLR01-009-S02 (security) | - | ST-DLR01-009-BE-01 |
| AC-US-DLR01-009-05 | AC-SEC-DLR01-X-03 | Given a Dealer Administrator, when they ask for a figure, list or export, then the dealer filter is applied in the data layer on every query; a direct call without the filter returns nothing. | TC-DLR01-009-S03 (security) | - | ST-DLR01-009-BE-01 |
| AC-US-DLR01-009-06 | AC-SEC-DLR01-X-05 | Given a staff member whose dealer assignment is changed or who is deactivated, when they make their next request, then the new rights apply. | TC-DLR01-009-S04 (security) | - | ST-DLR01-009-BE-01 |
| AC-US-DLR01-009-07 | AC-SEC-DLR01-X-12 | Given the dealer's id, when it is read for a request, then it comes from the signed session only; a different id in the body, query or header does not change the scope. | TC-DLR01-009-S05 (security) | - | ST-DLR01-009-BE-01 |
| AC-US-DLR01-009-08 | AC-SEC-DLR01-X-15 | Given an error inside a permission or dealer-scope lookup, when the request is handled, then it is refused (safe on error) and no figure is returned. | TC-DLR01-009-S06 (security) | - | ST-DLR01-009-BE-01 |
| AC-US-DLR01-009-09 | AC-SEC-DLR01-X-16 | Given a suspended or offboarded tenant, when a dealer user calls a dealer-console route, then the call is refused with the standard message and the session ends. | TC-DLR01-009-S07 (security) | - | ST-DLR01-009-BE-03 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AccessDeniedException | ST-PLT01-001-BE-15 | ST-DLR01-009-BE-01 |
| BaseModel | ST-PLT01-001-BE-10 | ST-DLR01-009-BE-01 |
| FailClosedRunner | ST-PLT01-007-BE-04 | ST-DLR01-009-BE-01 |
| PermissionResolver | ST-PLT01-001-BE-04 | ST-DLR01-009-BE-01, ST-DLR01-009-BE-02 |
| RlsSession | ST-PLT01-001-BE-11 | ST-DLR01-009-BE-01 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-DLR01-009-BE-01 |
| RouteInventory | ST-PLT01-001-BE-16 | ST-DLR01-009-BE-03 |
| SessionEnd | ST-PLT01-010-BE-06 | ST-DLR01-009-BE-03 |
| TenantContext | ST-PLT01-001-BE-09 | ST-DLR01-009-BE-01 |

## 4. Work order (test first)

Start with card ST-DLR01-009-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-DLR01-009-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-DLR01-009-BE-03 | TC-DLR01-009-S07 | DealerConsoleRoutes: list |
| 2 | ST-DLR01-009-BE-01 | TC-DLR01-009-J01, TC-DLR01-009-P01, TC-DLR01-009-J02, TC-DLR01-009-P02, TC-DLR01-009-S01, TC-DLR01-009-S02, TC-DLR01-009-S03, TC-DLR01-009-S04, TC-DLR01-009-S05, TC-DLR01-009-S06 | DealerScope: fromSession, requireDealer, scopeFor, rolesNow |
| 3 | ST-DLR01-009-BE-02 | supporting unit test | DealerConsolePermissions: names |
| 4 | ST-DLR01-009-BE-04 | supporting unit test | DealerScopeProbe: crossDealerRead, crossDealerWrite, crossTenantRead |
| 5 | ST-DLR01-009-BE-05 | supporting unit test | DealerScopeSpec: assertSessionOnly, assertErrorRefuses, assertSuspendedTenantRefused, assertRoleChangeNextRequest |

## 5. The sub-tasks

### ST-DLR01-009-BE-01 DealerScope

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/reports/src/services/dealer-scope.service.ts` (new). Test file: `libs/reports/src/services/dealer-scope.service.spec.ts`. |
| Classes and methods | DealerScope: fromSession, requireDealer, scopeFor, rolesNow |
| What to do | **Call BaseModel, RlsSession, TenantContext** (LLD-EPIC-PLT-01) for control A01; do not rebuild it.<br>**Call PermissionResolver** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-04) for control A01; do not rebuild it.<br>**Call RouteGuard, TenantContext** (LLD-EPIC-PLT-01) for control A01; do not rebuild it.<br>**Call FailClosedRunner** (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04) for control A04; do not rebuild it.<br>`fromSession`: Read tenant, dealer and role from RouteGuard.readCaller (the verified session); a dealer id in the body, query or header is ignored and never read.<br>`requireDealer`: Run inside FailClosedRunner.run: an error in the permission or dealer-scope lookup refuses the request and returns no figure. A caller without a dealer is refused (AccessDeniedException).<br>`scopeFor`: Return the dealer condition that every repository query of this epic carries, counts and totals included; BaseModel.forTenant adds the tenant and the unit condition and RlsSession.bind applies the row-level policy, so a direct call without the filter returns nothing.<br>`rolesNow`: PermissionResolver.has(caller, permission) on every request: a changed dealer assignment or a deactivated staff member is effective on the next request.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RouteGuard.readCaller (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); FailClosedRunner.run (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04); AccessDeniedException (LLD-EPIC-PLT-01, ST-PLT01-001-BE-15); BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); RlsSession.bind (LLD-EPIC-PLT-01, ST-PLT01-001-BE-11); PermissionResolver.has (LLD-EPIC-PLT-01, ST-PLT01-001-BE-04) |
| Test first | Cases TC-DLR01-009-J01, TC-DLR01-009-J02, TC-DLR01-009-P01, TC-DLR01-009-P02, TC-DLR01-009-S01, TC-DLR01-009-S02, TC-DLR01-009-S03, TC-DLR01-009-S04, TC-DLR01-009-S05, TC-DLR01-009-S06. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/services/dealer-scope.service.ts` |
| OWASP | A01, A04 · AC-SEC-DLR01-X-01; AC-SEC-DLR01-X-02; AC-SEC-DLR01-X-03; AC-SEC-DLR01-X-05; AC-SEC-DLR01-X-12; AC-SEC-DLR01-X-15 · The record is not returned or changed; The new rights apply; It comes from the signed session only; a different id in the body, query or header does not change the scope; It is refused (safe on error) and no figure is returned; It is refused and a security-log entry is written; Dealer Staff cannot read the coupon list, score or formula; The dealer filter is applied in the data layer on every query, including counts and totals; a direct call without the filter returns nothing |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-DLR01-009-J01, TC-DLR01-009-J02, TC-DLR01-009-P01, TC-DLR01-009-P02, TC-DLR01-009-S01, TC-DLR01-009-S02, TC-DLR01-009-S03, TC-DLR01-009-S04, TC-DLR01-009-S05, TC-DLR01-009-S06). The security test TC-DLR01-009-S01 of AC-SEC-DLR01-X-01 passes, and `@owasp A01 AC-SEC-DLR01-X-01` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-DLR01-009-S02 of AC-SEC-DLR01-X-02 passes, and `@owasp A01 AC-SEC-DLR01-X-02` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-DLR01-009-S03 of AC-SEC-DLR01-X-03 passes, and `@owasp A01 AC-SEC-DLR01-X-03` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-DLR01-009-S04 of AC-SEC-DLR01-X-05 passes, and `@owasp A01 AC-SEC-DLR01-X-05` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-DLR01-009-S05 of AC-SEC-DLR01-X-12 passes, and `@owasp A01 AC-SEC-DLR01-X-12` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-DLR01-009-S06 of AC-SEC-DLR01-X-15 passes, and `@owasp A04 AC-SEC-DLR01-X-15` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-009-BE-02 DealerConsolePermissions

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/reports/src/constants/dealer-console-permissions.ts` (new). Test file: `libs/reports/src/constants/dealer-console-permissions.spec.ts`. |
| Classes and methods | DealerConsolePermissions: names |
| What to do | **Call RequirePermission, RouteGuard, PermissionResolver** (LLD-EPIC-PLT-01) for control A01; do not rebuild it.<br>`names`:<br>1. Declare dealer.console.read, dealer.console.export, dealer.console.questions, dealer.console.formula, dealer.console.scores.all and dealer.console.performance.<br>2. PermissionResolver resolves them for the role in the session; no role name is written in a route. |
| Depends on | PermissionResolver (LLD-EPIC-PLT-01, ST-PLT01-001-BE-04) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-DLR01-009. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/constants/dealer-console-permissions.ts` |
| OWASP | A01 · AC-SEC-DLR01-X-04 · They are refused unless the contract names that role for the route; tenant-wide reports stay on the tenant report routes |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-009-BE-03 DealerConsoleRoutes

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `config/dealer-console-routes.ts` (new). Test file: `config/dealer-console-routes.spec.ts`. |
| Classes and methods | DealerConsoleRoutes: list |
| What to do | **Call TenantOpenGuard (LLD-EPIC-PLT-02); SessionEnd** (LLD-EPIC-PLT-01) for control A01; do not rebuild it.<br>`list`: Names each route, its roles and its permission; the route inventory and the matrix read it. Tenant Administrator and Content Owner are refused on routes for dealer users unless the list names the role; a suspended or offboarded tenant is refused by TenantOpenGuard with the standard message and the session ends. |
| Depends on | RouteInventory.collect (LLD-EPIC-PLT-01, ST-PLT01-001-BE-16); TenantOpenGuard.canActivate (LLD-EPIC-PLT-02) (owner epic or framework; use the stand-in port until it exists); SessionEnd.end (LLD-EPIC-PLT-01, ST-PLT01-010-BE-06) |
| Test first | Cases TC-DLR01-009-S07. Unit test: values are read from settings, the defaults hold, a missing or bad value stops the start-up. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/config/dealer-console-routes.ts` |
| OWASP | A01 · AC-SEC-DLR01-X-16 · The call is refused with the standard message and the session ends |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-DLR01-009-S07). The security test TC-DLR01-009-S07 of AC-SEC-DLR01-X-16 passes, and `@owasp A01 AC-SEC-DLR01-X-16` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-009-BE-04 DealerScopeProbe

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `tests/tenancy/dealer-scope.probe.ts` (new). Test file: `tests/tenancy/dealer-scope.probe.spec.ts`. |
| Classes and methods | DealerScopeProbe: crossDealerRead, crossDealerWrite, crossTenantRead |
| What to do | `crossDealerRead`:<br>1. For each route that reads, call it as an Administrator of D1 with the id of a row of D2.<br>2. Expect 404 or a refusal and no data of D2.<br>`crossDealerWrite`:<br>1. For each route that writes (marks, export start), call it as D1 with an id of D2.<br>2. Expect 404 and no row changed.<br>`crossTenantRead`:<br>1. Repeat the reads with an id of another tenant.<br>2. Expect 404 and no data. |
| Depends on | none (can start at once) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-DLR01-009. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/tests/tenancy/dealer-scope.probe.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-009-BE-05 DealerScopeSpec

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `tests/api/dealer-scope.spec.ts` (new). Test file: `tests/api/dealer-scope.spec.spec.ts`. |
| Classes and methods | DealerScopeSpec: assertSessionOnly, assertErrorRefuses, assertSuspendedTenantRefused, assertRoleChangeNextRequest |
| What to do | `assertSessionOnly`:<br>1. Send a different dealer id in the body, the query and a header.<br>2. Expect the answer to be for the session's dealer or a refusal, never for the sent id.<br>`assertErrorRefuses`:<br>1. Make the permission lookup throw.<br>2. Expect a refusal (ScopeLookupFailedException handled as 403), not data.<br>`assertSuspendedTenantRefused`:<br>1. Suspend the tenant; call a console route.<br>2. Expect the standard refusal and the session ended.<br>`assertRoleChangeNextRequest`:<br>1. Move a staff member to another dealer, or deactivate them, between two requests.<br>2. Expect the second request to use the new rights. |
| Depends on | none (can start at once) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-DLR01-009. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/tests/api/dealer-scope.spec.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-DLR01-009-BE-01 | AC-US-DLR01-009-01, AC-US-DLR01-009-02, AC-US-DLR01-009-03, AC-US-DLR01-009-04, AC-US-DLR01-009-05, AC-US-DLR01-009-06, AC-US-DLR01-009-07, AC-US-DLR01-009-08 | TC-DLR01-009-J01, TC-DLR01-009-P01, TC-DLR01-009-J02, TC-DLR01-009-P02, TC-DLR01-009-S01, TC-DLR01-009-S02, TC-DLR01-009-S03, TC-DLR01-009-S04, TC-DLR01-009-S05, TC-DLR01-009-S06 | `libs/reports/src/services/dealer-scope.service.ts` | section 6, slice 9 |
| ST-DLR01-009-BE-02 | - | - | `libs/reports/src/constants/dealer-console-permissions.ts` | section 6, slice 9 |
| ST-DLR01-009-BE-03 | AC-US-DLR01-009-09 | TC-DLR01-009-S07 | `config/dealer-console-routes.ts` | section 6, slice 9 |
| ST-DLR01-009-BE-04 | - | - | `tests/tenancy/dealer-scope.probe.ts` | section 6, slice 9 |
| ST-DLR01-009-BE-05 | - | - | `tests/api/dealer-scope.spec.ts` | section 6, slice 9 |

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
