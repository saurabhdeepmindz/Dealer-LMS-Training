# Sub-tasks · US-RWD01-005 Customer reads own tier, coupons and credit status

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-RWD01-005** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-RWD01-005 Customer reads own tier, coupons and credit status |
| Epic | EPIC-RWD-01 (Rewards, coupons and points) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md, slice 5; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 7 |
| Acceptance criteria | 6 (3 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-RWD01-09 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-RWD01-005-01 | AC-RWD01-X-27 | Given an unused coupon past its expiry date, when it is read or presented, then its state is Expired and it cannot be redeemed. | TC-RWD01-005-J01 | TC-RWD01-005-P01 | ST-RWD01-005-BE-01, ST-RWD01-005-BE-04 |
| AC-US-RWD01-005-02 | AC-RWD01-X-28 | Given a coupon is Valid, Redeemed or Expired, when a change is requested to any other state (for example Redeemed back to Valid, or Expired to Valid), then it is refused and the state stays. | TC-RWD01-005-J02 | TC-RWD01-005-P02 | ST-RWD01-005-BE-01, ST-RWD01-005-BE-04 |
| AC-US-RWD01-005-03 | AC-RWD01-X-30 | Given a customer, when they list their coupons, then they see only their own, each with name, value, state, expiry and code; another customer's coupon id returns not found. | TC-RWD01-005-J03 | TC-RWD01-005-P03 | ST-RWD01-005-BE-01, ST-RWD01-005-BE-04 |
| AC-US-RWD01-005-04 | AC-SEC-RWD01-X-04 | Given a customer, when they change the customer id or coupon id in a request, then they cannot read or present another customer's coupon. | TC-RWD01-005-S01 (security) | - | ST-RWD01-005-BE-04 |
| AC-US-RWD01-005-05 | AC-SEC-RWD01-X-11 | Given a coupon in any state, when a change that is not an allowed move (Valid to Redeemed or Expired) is requested, then it is refused. | TC-RWD01-005-S02 (security) | - | ST-RWD01-005-BE-05 |
| AC-US-RWD01-005-06 | AC-SEC-RWD01-X-13 | Given a list of coupons with a sort or filter name that is not on the allowed list, when it is sent, then it is refused. | TC-RWD01-005-S03 (security) | - | ST-RWD01-005-BE-01 |

| Contract | Contract check | Card |
|---|---|---|
| TBD-RWD01-09 | TC-RWD01-005-C09 | ST-RWD01-005-BE-01 |
| TBD-RWD01-10 | TC-RWD01-005-C10 | ST-RWD01-005-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| RequestLimitsPolicy | ST-PLT01-007-BE-03 | ST-RWD01-005-BE-01 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-RWD01-005-BE-01, ST-RWD01-005-BE-04 |
| SortFilterWhitelist | ST-PLT01-002-BE-02 | ST-RWD01-005-BE-02 |
| StatusTransitionPolicy | ST-PLT01-005-BE-01 | ST-RWD01-005-BE-05, ST-RWD01-005-BE-06 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| TierGrantRepository | ST-RWD01-002-BE-08 | ST-RWD01-005-BE-04 |
| CouponRepository | ST-RWD01-004-BE-04 | ST-RWD01-005-BE-04 |
| PointsCreditRepository | ST-RWD01-008-BE-04 | ST-RWD01-005-BE-04 |

## 4. Work order (test first)

Start with card ST-RWD01-005-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-RWD01-005-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-RWD01-005-BE-05 | TC-RWD01-005-S02 | CouponStatePolicy: effectiveState, assertMove |
| 2 | ST-RWD01-005-BE-04 | TC-RWD01-005-J01, TC-RWD01-005-J02, TC-RWD01-005-J03, TC-RWD01-005-S01 | CouponQueryService: ownRewards, ownCoupons |
| 3 | ST-RWD01-005-BE-06 | supporting unit test | CouponTransitions: (table: Valid to Redeemed or Expired; both final) |
| 4 | ST-RWD01-005-BE-02 | supporting unit test | CouponListQueryDto: rules |
| 5 | ST-RWD01-005-BE-03 | supporting unit test | CustomerCouponTransformer: toBody |
| 6 | ST-RWD01-005-BE-01 | TC-RWD01-005-P01, TC-RWD01-005-P02, TC-RWD01-005-P03, TC-RWD01-005-S03, TC-RWD01-005-C09, TC-RWD01-005-C10 | CustomerRewardsController: get, listCoupons |
| 7 | ST-RWD01-005-BE-07 | supporting unit test | CustomerCouponIsolationSpec: assertOtherCustomerNotFound, assertExpiredNeverValid |

## 5. The sub-tasks

### ST-RWD01-005-BE-01 CustomerRewardsController

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `apps/customer-api/src/controllers/rewards/customer-rewards.controller.ts` (new). Test file: `apps/customer-api/src/controllers/rewards/customer-rewards.controller.spec.ts`. |
| Classes and methods | CustomerRewardsController: get, listCoupons |
| What to do | `get`:<br>1. Route needs the customer session (RouteGuard); the customer id comes from the session; any id in the query or body is ignored.<br>2. Call CouponQueryService.ownRewards and return the tier, its value and validity at the time of earning and the credit status through CustomerCouponTransformer.<br>`listCoupons`:<br>1. Validate the query with CouponListQueryDto (state filter, sort, page).<br>2. Call CouponQueryService.ownCoupons with the customer from the session; RequestLimitsPolicy.assertWithin limits the page size.<br>3. Return name, value, state, expiry and code of each coupon through CustomerCouponTransformer; a coupon of another customer is never in the list.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RouteGuard (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); CouponQueryService.ownRewards (ST-RWD01-005-BE-04); CustomerCouponTransformer (ST-RWD01-005-BE-03); CouponListQueryDto (ST-RWD01-005-BE-02); RequestLimitsPolicy.assertWithin (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03) |
| Test first | Cases TC-RWD01-005-C09, TC-RWD01-005-C10, TC-RWD01-005-P01, TC-RWD01-005-P02, TC-RWD01-005-P03, TC-RWD01-005-S03. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/apps/customer-api/src/controllers/rewards/customer-rewards.controller.ts` |
| OWASP | A03 · AC-SEC-RWD01-X-13 · It is refused |
| Identifiers in the path | Not applicable: the route has no identifier in its path (its values travel in the query or the body and are checked by the DTO). The route stays on the route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-RWD01-005-C09, TC-RWD01-005-C10, TC-RWD01-005-P01, TC-RWD01-005-P02, TC-RWD01-005-P03, TC-RWD01-005-S03). The security test TC-RWD01-005-S03 of AC-SEC-RWD01-X-13 passes, and `@owasp A03 AC-SEC-RWD01-X-13` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-005-BE-02 CouponListQueryDto

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `apps/customer-api/src/dtos/rewards/coupon-list-query.dto.ts` (new). Test file: `apps/customer-api/src/dtos/rewards/coupon-list-query.dto.spec.ts`. |
| Classes and methods | CouponListQueryDto: rules |
| What to do | `rules`:<br>1. state: valid, redeemed or expired; sort: expiresAt or issuedAt; both checked by SortFilterWhitelist, any other name is refused 422.<br>2. page and pageSize: whole numbers; pageSize at most 50 (suggested); no customer id field. |
| Depends on | SortFilterWhitelist (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-RWD01-005. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/apps/customer-api/src/dtos/rewards/coupon-list-query.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-005-BE-03 CustomerCouponTransformer

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `apps/customer-api/src/transformer/customer-coupon.transformer.ts` (new). Test file: `apps/customer-api/src/transformer/customer-coupon.transformer.spec.ts`. |
| Classes and methods | CustomerCouponTransformer: toBody |
| What to do | `toBody`:<br>1. Return tier, value, validityDays (copied at earning), creditStatus (on its way, done, failed) and the coupons: name, value, state, expiresAt and code.<br>2. The state is the effective state (Expired when the date has passed); the loyalty identifier, phone number and dealer staff names are never returned. |
| Depends on | none (can start at once) |
| Test first | Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. No case id of its own: it carries US-RWD01-005. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/apps/customer-api/src/transformer/customer-coupon.transformer.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-005-BE-04 CouponQueryService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `libs/rewards/src/services/coupon-query.service.ts` (new). Test file: `libs/rewards/src/services/coupon-query.service.spec.ts`. |
| Classes and methods | CouponQueryService: ownRewards, ownCoupons |
| What to do | **Call RouteGuard, BaseModel** (LLD-EPIC-PLT-01) for control A01; do not rebuild it.<br>`ownRewards`: Return the tier grant of the customer and the credit status read through PointsCreditRepository.statusFor(customer): none, on its way, done, or failed (contact the dealer). Wording and any notice by message are open (P-7).<br>`ownCoupons`:<br>1. Customer id from RouteGuard.readCaller (the session); no customer or coupon id is accepted from the request, so another customer's coupon is a 404.<br>2. Read own coupons through the tenant-filtered repository.<br>3. CouponStatePolicy.effectiveState(coupon, now): Expired from the date on every read.<br>4. Show the code of own coupons only; CustomerCouponTransformer drops every other field. |
| Depends on | RouteGuard.readCaller (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); CouponRepository.listForCustomer (ST-RWD01-004-BE-04); CouponStatePolicy.effectiveState (ST-RWD01-005-BE-05); TierGrantRepository.find (ST-RWD01-002-BE-08); PointsCreditRepository.statusFor (slice 8) (ST-RWD01-008-BE-04); CustomerCouponTransformer (ST-RWD01-005-BE-03) |
| Test first | Cases TC-RWD01-005-J01, TC-RWD01-005-J02, TC-RWD01-005-J03, TC-RWD01-005-S01. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/services/coupon-query.service.ts` |
| OWASP | A01 · AC-SEC-RWD01-X-04 · They cannot read or present another customer's coupon |
| Date rule | Compare dates and times only through the shared day helper; test with the clock at 23:00 local time and at the exact limit. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-RWD01-005-J01, TC-RWD01-005-J02, TC-RWD01-005-J03, TC-RWD01-005-S01). The security test TC-RWD01-005-S01 of AC-SEC-RWD01-X-04 passes, and `@owasp A01 AC-SEC-RWD01-X-04` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-005-BE-05 CouponStatePolicy

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/rewards/src/policies/coupon-state.policy.ts` (new). Test file: `libs/rewards/src/policies/coupon-state.policy.spec.ts`. |
| Classes and methods | CouponStatePolicy: effectiveState, assertMove |
| What to do | **Call StatusTransitionPolicy** (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01) for control A04; do not rebuild it.<br>`effectiveState`:<br>1. Take the stored state and the expiry date of the coupon and the current time from the shared clock.<br>2. Return Redeemed when stored Redeemed; Expired when stored Valid and the expiry is before now; otherwise Valid.<br>3. Never write the result back from here: it is worked out on every read.<br>`assertMove`: StatusTransitionPolicy.assertAllowed(CouponTransitions, from, to): only Valid to Redeemed or Valid to Expired; Redeemed and Expired are final; any other move is refused and the state stays. |
| Depends on | StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01); CouponTransitions (ST-RWD01-005-BE-06) |
| Test first | Cases TC-RWD01-005-S02. Unit test: each rule at its limit, one below and one above. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/policies/coupon-state.policy.ts` |
| OWASP | A04 · AC-SEC-RWD01-X-11 · It is refused |
| Date rule | Compare dates and times only through the shared day helper; test with the clock at 23:00 local time and at the exact limit. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-RWD01-005-S02). The security test TC-RWD01-005-S02 of AC-SEC-RWD01-X-11 passes, and `@owasp A04 AC-SEC-RWD01-X-11` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-005-BE-06 CouponTransitions

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/rewards/src/constants/coupon-transitions.ts` (new). Test file: `libs/rewards/src/constants/coupon-transitions.spec.ts`. |
| Classes and methods | CouponTransitions: (table: Valid to Redeemed or Expired; both final) |
| What to do | 1. Named in the LLD: table: Valid to Redeemed or Expired; both final<br>2. Declare the table: Valid to Redeemed, Valid to Expired; Redeemed and Expired are final (no entry leaves them).<br>3. Pass it to StatusTransitionPolicy.assertAllowed; do not repeat the rule in a service. |
| Depends on | StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-RWD01-005. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/constants/coupon-transitions.ts` |
| Date rule | Compare dates and times only through the shared day helper; test with the clock at 23:00 local time and at the exact limit. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-005-BE-07 CustomerCouponIsolationSpec

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `tests/api/customer-coupon-isolation.spec.ts` (new). Test file: `tests/api/customer-coupon-isolation.spec.spec.ts`. |
| Classes and methods | CustomerCouponIsolationSpec: assertOtherCustomerNotFound, assertExpiredNeverValid |
| What to do | `assertOtherCustomerNotFound`:<br>1. Seed coupons for customer A and customer B; sign in as A and read the coupon list.<br>2. Expect only A's coupons; send B's coupon id or customer id in the query and expect it ignored or 404, with no data of B.<br>`assertExpiredNeverValid`:<br>1. Seed a Valid coupon whose expiry is one second before the clock; read the list.<br>2. Expect state Expired; move the clock back and expect Valid again (the state is worked out, not stored). |
| Depends on | none (can start at once) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-RWD01-005. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/tests/api/customer-coupon-isolation.spec.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-RWD01-005-BE-01 | AC-US-RWD01-005-01, AC-US-RWD01-005-02, AC-US-RWD01-005-03, AC-US-RWD01-005-06 | TC-RWD01-005-P01, TC-RWD01-005-P02, TC-RWD01-005-P03, TC-RWD01-005-S03, TC-RWD01-005-C09, TC-RWD01-005-C10 | `apps/customer-api/src/controllers/rewards/customer-rewards.controller.ts` | section 6, slice 5 |
| ST-RWD01-005-BE-02 | - | - | `apps/customer-api/src/dtos/rewards/coupon-list-query.dto.ts` | section 6, slice 5 |
| ST-RWD01-005-BE-03 | - | - | `apps/customer-api/src/transformer/customer-coupon.transformer.ts` | section 6, slice 5 |
| ST-RWD01-005-BE-04 | AC-US-RWD01-005-01, AC-US-RWD01-005-02, AC-US-RWD01-005-03, AC-US-RWD01-005-04 | TC-RWD01-005-J01, TC-RWD01-005-J02, TC-RWD01-005-J03, TC-RWD01-005-S01 | `libs/rewards/src/services/coupon-query.service.ts` | section 6, slice 5 |
| ST-RWD01-005-BE-05 | AC-US-RWD01-005-05 | TC-RWD01-005-S02 | `libs/rewards/src/policies/coupon-state.policy.ts` | section 6, slice 5 |
| ST-RWD01-005-BE-06 | - | - | `libs/rewards/src/constants/coupon-transitions.ts` | section 6, slice 5 |
| ST-RWD01-005-BE-07 | - | - | `tests/api/customer-coupon-isolation.spec.ts` | section 6, slice 5 |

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
| TBD-RWD01-09 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md, the story and the pseudo-code. |
