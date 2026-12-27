# Sub-tasks · US-RWD01-012 Rewards access-control and isolation test pack

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-RWD01-012** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-RWD01-012 Rewards access-control and isolation test pack |
| Epic | EPIC-RWD-01 (Rewards, coupons and points) |
| Layer | Integration (back-end classes) |
| Story size | No build hours (test-pack story: its effort sits in the Testing line) |
| Built from | LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md, slice 12; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 2 |
| Acceptance criteria | 6 (6 security) |
| Contracts | none (internal story) |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-RWD01-012-01 | AC-SEC-RWD01-X-01 | Given a caller without the Tenant Administrator role, when they define a tier or tenant coupon, then it is refused and a security-log entry is written; a Dealer Administrator may define only dealer coupons, and only when the tenant allows it. | TC-RWD01-012-S01 (security) | - | ST-RWD01-012-BE-01 |
| AC-US-RWD01-012-02 | AC-SEC-RWD01-X-02 | Given a signed-in user of tenant A, when they send an id of tenant B (tier, coupon definition, coupon, redemption), then the record is not returned or changed. | TC-RWD01-012-S02 (security) | - | ST-RWD01-012-BE-01 |
| AC-US-RWD01-012-03 | AC-SEC-RWD01-X-03 | Given Dealer Staff of dealer D1, when they ask for a coupon or redemption record of dealer D2 or call a coupon definition route, then it is refused; staff can only check and redeem. | TC-RWD01-012-S03 (security) | - | ST-RWD01-012-BE-01 |
| AC-US-RWD01-012-04 | AC-SEC-RWD01-X-04 | Given a customer, when they change the customer id or coupon id in a request, then they cannot read or present another customer's coupon. | TC-RWD01-012-S04 (security) | - | ST-RWD01-012-BE-01 |
| AC-US-RWD01-012-05 | AC-SEC-RWD01-X-19 | Given a role or dealer assignment change for a staff member, when they make their next request, then the new rights apply and a deactivated staff member cannot redeem. | TC-RWD01-012-S05 (security) | - | ST-RWD01-012-BE-01 |
| AC-US-RWD01-012-06 | AC-SEC-RWD01-X-20 | Given a suspended or offboarded tenant, when a coupon is presented or defined, then the call is refused with the standard message and nothing is changed. | TC-RWD01-012-S06 (security) | - | ST-RWD01-012-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| RbacMatrix | ST-PLT01-001-BE-17 | ST-RWD01-012-BE-01, ST-RWD01-012-BE-02 |
| TenancyProbe | ST-PLT01-001-BE-18 | ST-RWD01-012-BE-02 |

## 4. Work order (test first)

Start with card ST-RWD01-012-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-RWD01-012-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-RWD01-012-BE-01 | TC-RWD01-012-S01, TC-RWD01-012-S02, TC-RWD01-012-S03, TC-RWD01-012-S04, TC-RWD01-012-S05, TC-RWD01-012-S06 | RewardsRestrictedActions: list |
| 2 | ST-RWD01-012-BE-02 | supporting unit test | RewardsRbacSpec: runMatrix, crossTenant, crossDealer, crossCustomer, suspendedTenant |

## 5. The sub-tasks

### ST-RWD01-012-BE-01 RewardsRestrictedActions

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `tests/rbac/rewards-restricted-actions.ts` (new). Test file: `tests/rbac/rewards-restricted-actions.spec.ts`. |
| Classes and methods | RewardsRestrictedActions: list |
| What to do | `list`:<br>1. Return one row for each route of stories 1 to 11: route, allowed roles, refused roles.<br>2. A new route is added here in the same change; RbacMatrix.forEachRestrictedAction reads this list.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RbacMatrix.forEachRestrictedAction (LLD-EPIC-PLT-01, ST-PLT01-001-BE-17) |
| Test first | Cases TC-RWD01-012-S01, TC-RWD01-012-S02, TC-RWD01-012-S03, TC-RWD01-012-S04, TC-RWD01-012-S05, TC-RWD01-012-S06. This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/tests/rbac/rewards-restricted-actions.ts` |
| OWASP | A01 · AC-SEC-RWD01-X-01; AC-SEC-RWD01-X-02; AC-SEC-RWD01-X-03; AC-SEC-RWD01-X-04; AC-SEC-RWD01-X-19; AC-SEC-RWD01-X-20 · It is refused and a security-log entry is written; The record is not returned or changed; It is refused; staff can only check and redeem; They cannot read or present another customer's coupon; The new rights apply and a deactivated staff member cannot redeem; The call is refused with the standard message and nothing is changed |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-RWD01-012-S01, TC-RWD01-012-S02, TC-RWD01-012-S03, TC-RWD01-012-S04, TC-RWD01-012-S05, TC-RWD01-012-S06). The security test TC-RWD01-012-S01 of AC-SEC-RWD01-X-01 passes, and `@owasp A01 AC-SEC-RWD01-X-01` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-RWD01-012-S02 of AC-SEC-RWD01-X-02 passes, and `@owasp A01 AC-SEC-RWD01-X-02` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-RWD01-012-S03 of AC-SEC-RWD01-X-03 passes, and `@owasp A01 AC-SEC-RWD01-X-03` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-RWD01-012-S04 of AC-SEC-RWD01-X-04 passes, and `@owasp A01 AC-SEC-RWD01-X-04` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-RWD01-012-S05 of AC-SEC-RWD01-X-19 passes, and `@owasp A01 AC-SEC-RWD01-X-19` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-RWD01-012-S06 of AC-SEC-RWD01-X-20 passes, and `@owasp A01 AC-SEC-RWD01-X-20` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-012-BE-02 RewardsRbacSpec

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `tests/rbac/rewards-rbac.spec.ts` (new). Test file: `tests/rbac/rewards-rbac.spec.spec.ts`. |
| Classes and methods | RewardsRbacSpec: runMatrix, crossTenant, crossDealer, crossCustomer, suspendedTenant |
| What to do | `runMatrix`: Build the matrix of routes by roles from RewardsRestrictedActions (Tenant Administrator, Dealer Administrator, Dealer Staff, Customer, platform operator, no role); RbacMatrix.forEachRestrictedAction calls each cell as every other role and expects the standard refusal.<br>`crossTenant`: TenancyProbe.crossTenantRead and crossTenantWrite for tier, definition, coupon, redemption and credit; the cross-dealer and cross-customer id cases; a suspended tenant (needs TenantOpenGuard).<br>`crossDealer`:<br>1. Call each dealer-scoped route with the id of a definition or coupon of another dealer.<br>2. Expect 404 or a refusal and no data of the other dealer.<br>`crossCustomer`:<br>1. Sign in as customer A and call each customer route with the id of a coupon of customer B.<br>2. Expect not found and no data of B.<br>`suspendedTenant`:<br>1. Suspend the tenant and call each route of stories 1 to 11.<br>2. Expect the standard refusal on every route. |
| Depends on | RbacMatrix.forEachRestrictedAction (LLD-EPIC-PLT-01, ST-PLT01-001-BE-17); TenancyProbe.crossTenantRead (LLD-EPIC-PLT-01, ST-PLT01-001-BE-18); RewardsRestrictedActions (ST-RWD01-012-BE-01) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-RWD01-012. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/tests/rbac/rewards-rbac.spec.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-RWD01-012-BE-01 | AC-US-RWD01-012-01, AC-US-RWD01-012-02, AC-US-RWD01-012-03, AC-US-RWD01-012-04, AC-US-RWD01-012-05, AC-US-RWD01-012-06 | TC-RWD01-012-S01, TC-RWD01-012-S02, TC-RWD01-012-S03, TC-RWD01-012-S04, TC-RWD01-012-S05, TC-RWD01-012-S06 | `tests/rbac/rewards-restricted-actions.ts` | section 6, slice 12 |
| ST-RWD01-012-BE-02 | - | - | `tests/rbac/rewards-rbac.spec.ts` | section 6, slice 12 |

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
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md, the story and the pseudo-code. |
