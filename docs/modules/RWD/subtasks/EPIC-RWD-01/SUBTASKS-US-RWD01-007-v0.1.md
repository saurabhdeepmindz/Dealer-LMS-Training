# Sub-tasks · US-RWD01-007 Dealer staff redeem a coupon exactly once

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-RWD01-007** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-RWD01-007 Dealer staff redeem a coupon exactly once |
| Epic | EPIC-RWD-01 (Rewards, coupons and points) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md, slice 7; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 9 |
| Acceptance criteria | 7 (3 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-RWD01-12 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-RWD01-007-01 | AC-RWD01-X-37 | Given a valid coupon, when staff confirm Redeem, then its state becomes Redeemed and the record stores the dealer, the staff member and the time. | TC-RWD01-007-J01 | TC-RWD01-007-P01 | ST-RWD01-007-BE-01, ST-RWD01-007-BE-04 |
| AC-US-RWD01-007-02 | AC-RWD01-X-38 | Given two dealers redeem the same valid code at the same moment, when both requests are handled, then exactly one succeeds and the other is refused as already used; one redemption record exists. | TC-RWD01-007-J02 | TC-RWD01-007-P02 | ST-RWD01-007-BE-01, ST-RWD01-007-BE-04 |
| AC-US-RWD01-007-03 | AC-RWD01-X-39 | Given the redeem request is sent twice by the same staff member (double click, retry with the same key), when the second arrives, then no second redemption is made and the first result is returned. | TC-RWD01-007-J03 | TC-RWD01-007-P03 | ST-RWD01-007-BE-01, ST-RWD01-007-BE-04 |
| AC-US-RWD01-007-04 | AC-RWD01-X-41 | Given staff of a dealer, when they redeem, then the tenant, dealer and staff member come from the signed-in session and not from the request body. | TC-RWD01-007-J04 | TC-RWD01-007-P04 | ST-RWD01-007-BE-01, ST-RWD01-007-BE-04 |
| AC-US-RWD01-007-05 | AC-SEC-RWD01-X-08 | Given a coupon, when two redemptions arrive at the same moment, then the coupon is locked so that only one succeeds; the loser is refused as already used. | TC-RWD01-007-S01 (security) | - | ST-RWD01-007-BE-04 |
| AC-US-RWD01-007-06 | AC-SEC-RWD01-X-11 | Given a coupon in any state, when a change that is not an allowed move (Valid to Redeemed or Expired) is requested, then it is refused. | TC-RWD01-007-S02 (security) | - | ST-RWD01-007-BE-01 |
| AC-US-RWD01-007-07 | AC-SEC-RWD01-X-19 | Given a role or dealer assignment change for a staff member, when they make their next request, then the new rights apply and a deactivated staff member cannot redeem. | TC-RWD01-007-S03 (security) | - | ST-RWD01-007-BE-01 |

| Contract | Contract check | Card |
|---|---|---|
| TBD-RWD01-12 | TC-RWD01-007-C12 | ST-RWD01-007-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| BaseModel | ST-PLT01-001-BE-10 | ST-RWD01-007-BE-06 |
| IdempotencyInterceptor | ST-PLT01-005-BE-03 | ST-RWD01-007-BE-01 |
| PermissionResolver | ST-PLT01-001-BE-04 | ST-RWD01-007-BE-01 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-RWD01-007-BE-01 |
| TenantContext | ST-PLT01-001-BE-09 | ST-RWD01-007-BE-06 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-RWD01-007-BE-08 |
| TransactionHelper | ST-PLT01-006-BE-01 | ST-RWD01-007-BE-04 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| CouponRepository | ST-RWD01-004-BE-04 | ST-RWD01-007-BE-04 |
| CouponStatePolicy | ST-RWD01-005-BE-05 | ST-RWD01-007-BE-04 |
| CheckCouponDto | ST-RWD01-006-BE-02 | ST-RWD01-007-BE-02 |
| CouponCheckService | ST-RWD01-006-BE-04 | ST-RWD01-007-BE-04 |
| RewardAuditRecorder | ST-RWD01-011-BE-01 | ST-RWD01-007-BE-04 |

## 4. Work order (test first)

Start with card ST-RWD01-007-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-RWD01-007-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-RWD01-007-BE-08 | supporting unit test | CreateRedemptionMigration: up, down |
| 2 | ST-RWD01-007-BE-05 | supporting unit test | RedemptionModel: (table redemption, extends BaseModel) |
| 3 | ST-RWD01-007-BE-07 | supporting unit test | AlreadyUsedException: toBody |
| 4 | ST-RWD01-007-BE-06 | supporting unit test | RedemptionRepository: insert, findByCoupon |
| 5 | ST-RWD01-007-BE-04 | TC-RWD01-007-J01, TC-RWD01-007-J02, TC-RWD01-007-J03, TC-RWD01-007-J04, TC-RWD01-007-S01 | CouponRedemptionService: redeem |
| 6 | ST-RWD01-007-BE-02 | supporting unit test | RedeemCouponDto: rules |
| 7 | ST-RWD01-007-BE-03 | supporting unit test | CouponRedeemTransformer: toBody |
| 8 | ST-RWD01-007-BE-01 | TC-RWD01-007-P01, TC-RWD01-007-P02, TC-RWD01-007-P03, TC-RWD01-007-P04, TC-RWD01-007-S02, TC-RWD01-007-S03, TC-RWD01-007-C12 | CouponRedeemController: redeem |
| 9 | ST-RWD01-007-BE-09 | supporting unit test | CouponRedeemRaceSpec: assertTwoAtOnceOneWins, assertRoleChangeAppliesNextRequest, assertDeactivatedStaffRefused |

## 5. The sub-tasks

### ST-RWD01-007-BE-01 CouponRedeemController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `apps/admin-api/src/controllers/rewards/coupon-redeem.controller.ts` (new). Test file: `apps/admin-api/src/controllers/rewards/coupon-redeem.controller.spec.ts`. |
| Classes and methods | CouponRedeemController: redeem |
| What to do | **Call RouteGuard, PermissionResolver** (LLD-EPIC-PLT-01) for control A01; do not rebuild it.<br>`redeem`: Roles come from PermissionResolver.resolve on every request (no copy kept), so a changed role or dealer applies to the next request and a deactivated staff member is refused. Dealer, staff and tenant from the session only. IdempotencyInterceptor on the route.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); PermissionResolver.resolve (LLD-EPIC-PLT-01, ST-PLT01-001-BE-04); IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); RedeemCouponDto (ST-RWD01-007-BE-02); CouponRedeemTransformer (ST-RWD01-007-BE-03) |
| Test first | Cases TC-RWD01-007-C12, TC-RWD01-007-P01, TC-RWD01-007-P02, TC-RWD01-007-P03, TC-RWD01-007-P04, TC-RWD01-007-S02, TC-RWD01-007-S03. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/apps/admin-api/src/controllers/rewards/coupon-redeem.controller.ts` |
| OWASP | A01, A04 · AC-SEC-RWD01-X-11; AC-SEC-RWD01-X-19 · The new rights apply and a deactivated staff member cannot redeem; It is refused |
| Identifiers in the path | Not applicable: the route has no identifier in its path (its values travel in the query or the body and are checked by the DTO). The route stays on the route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-RWD01-007-C12, TC-RWD01-007-P01, TC-RWD01-007-P02, TC-RWD01-007-P03, TC-RWD01-007-P04, TC-RWD01-007-S02, TC-RWD01-007-S03). The security test TC-RWD01-007-S02 of AC-SEC-RWD01-X-11 passes, and `@owasp A04 AC-SEC-RWD01-X-11` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-RWD01-007-S03 of AC-SEC-RWD01-X-19 passes, and `@owasp A01 AC-SEC-RWD01-X-19` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-007-BE-02 RedeemCouponDto

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `apps/admin-api/src/dtos/rewards/redeem-coupon.dto.ts` (new). Test file: `apps/admin-api/src/dtos/rewards/redeem-coupon.dto.spec.ts`. |
| Classes and methods | RedeemCouponDto: rules |
| What to do | `rules`:<br>1. code: same pattern as CheckCouponDto.<br>2. Idempotency-Key header: 16 to 64 characters, required (missing is 400).<br>3. No dealer, staff or tenant field: they come from the session. |
| Depends on | CheckCouponDto (ST-RWD01-006-BE-02) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-RWD01-007. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/apps/admin-api/src/dtos/rewards/redeem-coupon.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-007-BE-03 CouponRedeemTransformer

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `apps/admin-api/src/transformer/coupon-redeem.transformer.ts` (new). Test file: `apps/admin-api/src/transformer/coupon-redeem.transformer.spec.ts`. |
| Classes and methods | CouponRedeemTransformer: toBody |
| What to do | `toBody`:<br>1. Return result redeemed, the value to give, the redemption time and the dealer name; on a repeat with the same key return the first result unchanged.<br>2. Never return the customer's phone number or the loyalty identifier. |
| Depends on | none (can start at once) |
| Test first | Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. No case id of its own: it carries US-RWD01-007. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/apps/admin-api/src/transformer/coupon-redeem.transformer.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-007-BE-04 CouponRedemptionService

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/rewards/src/services/coupon-redemption.service.ts` (new). Test file: `libs/rewards/src/services/coupon-redemption.service.spec.ts`. |
| Classes and methods | CouponRedemptionService: redeem |
| What to do | **Call TransactionHelper, IdempotencyInterceptor** (LLD-EPIC-PLT-01) for control A04; do not rebuild it.<br>`redeem`:<br>1. Repeat the checks of CouponCheckService.check (signature, tenant, expiry, scope).<br>2. TransactionHelper.run: CouponRepository.lockById (row lock); if the state is still Valid, CouponStatePolicy.assertMove(Valid, Redeemed), CouponRepository.markRedeemed and RedemptionRepository.insert (coupon, dealer, staff member, time, where used) in the same unit; if not Valid, AlreadyUsedException (409 with the date).<br>3. RewardAuditRecorder.record in the transaction.<br>4. The Idempotency-Key makes a repeat return the first result. |
| Depends on | CouponCheckService.check (ST-RWD01-006-BE-04); CouponRepository.lockById (ST-RWD01-004-BE-04); CouponStatePolicy.assertMove (ST-RWD01-005-BE-05); RedemptionRepository.insert (ST-RWD01-007-BE-06); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); AlreadyUsedException (ST-RWD01-007-BE-07); RewardAuditRecorder.record (ST-RWD01-011-BE-01) |
| Test first | Cases TC-RWD01-007-J01, TC-RWD01-007-J02, TC-RWD01-007-J03, TC-RWD01-007-J04, TC-RWD01-007-S01. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/services/coupon-redemption.service.ts` |
| OWASP | A04 · AC-SEC-RWD01-X-08 · The coupon is locked so that only one succeeds; the loser is refused as already used |
| Rollback test | Make the second write fail and show that the first is undone (one transaction); a supporting test that carries US-RWD01-007. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-RWD01-007-J01, TC-RWD01-007-J02, TC-RWD01-007-J03, TC-RWD01-007-J04, TC-RWD01-007-S01). The security test TC-RWD01-007-S01 of AC-SEC-RWD01-X-08 passes, and `@owasp A04 AC-SEC-RWD01-X-08` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-007-BE-05 RedemptionModel

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/rewards/src/models/redemption.model.ts` (new). Test file: `libs/rewards/src/models/redemption.model.spec.ts`. |
| Classes and methods | RedemptionModel: (table redemption, extends BaseModel) |
| What to do | 1. Table redemption: id, tenant_id, coupon_id, dealer_id, staff_id, redeemed_at<br>2. Rule: Unique on coupon |
| Depends on | none (can start at once) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-RWD01-007. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/models/redemption.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-007-BE-06 RedemptionRepository

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/rewards/src/repositories/redemption/contract.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `libs/rewards/src/repositories/redemption/contract.spec.ts`. |
| Classes and methods | RedemptionRepository: insert, findByCoupon |
| What to do | `insert`:<br>1. Insert the row of table redemption in one statement; tenant_id comes from TenantContext, never from the caller; return the stored row.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, coupon_id, dealer_id, staff_id, redeemed_at<br>`findByCoupon`:<br>1. Read table redemption by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, coupon_id, dealer_id, staff_id, redeemed_at |
| Depends on | TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-RWD01-007. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/repositories/redemption/contract.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-007-BE-07 AlreadyUsedException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/rewards/src/errors/already-used.exception.ts` (new). Test file: `libs/rewards/src/errors/already-used.exception.spec.ts`. |
| Classes and methods | AlreadyUsedException: toBody |
| What to do | `toBody`:<br>1. Raised when: Coupon redeemed first by another request. What the caller gets: 409 with the date.<br>2. Carry a stable error code and a safe message; no name, number or code value in the message (the platform error filter builds the body). |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-RWD01-007. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/errors/already-used.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-007-BE-08 CreateRedemptionMigration

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `migrations/20261230_create_redemption.ts` (new). |
| Classes and methods | CreateRedemptionMigration: up, down |
| What to do | `up`: Create table redemption_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>`down`: Drop redemption_model in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-RWD01-007. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/migrations/20261230_create_redemption.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-007-BE-09 CouponRedeemRaceSpec

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `tests/api/coupon-redeem-race.spec.ts` (new). Test file: `tests/api/coupon-redeem-race.spec.spec.ts`. |
| Classes and methods | CouponRedeemRaceSpec: assertTwoAtOnceOneWins, assertRoleChangeAppliesNextRequest, assertDeactivatedStaffRefused |
| What to do | `assertTwoAtOnceOneWins`:<br>1. Start two redeem calls for the same code at the same moment from two dealers.<br>2. Expect exactly one success, one AlreadyUsedException (409 with the date) and one row in redemption.<br>`assertRoleChangeAppliesNextRequest`:<br>1. Redeem as a staff member; remove the permission; redeem again in the same session.<br>2. Expect the second call refused: the rights are read on every request.<br>`assertDeactivatedStaffRefused`:<br>1. Deactivate the staff member; call redeem with a genuine code.<br>2. Expect a refusal and the coupon still Valid. |
| Depends on | AlreadyUsedException (ST-RWD01-007-BE-07) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-RWD01-007. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/tests/api/coupon-redeem-race.spec.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-RWD01-007-BE-01 | AC-US-RWD01-007-01, AC-US-RWD01-007-02, AC-US-RWD01-007-03, AC-US-RWD01-007-04, AC-US-RWD01-007-06, AC-US-RWD01-007-07 | TC-RWD01-007-P01, TC-RWD01-007-P02, TC-RWD01-007-P03, TC-RWD01-007-P04, TC-RWD01-007-S02, TC-RWD01-007-S03, TC-RWD01-007-C12 | `apps/admin-api/src/controllers/rewards/coupon-redeem.controller.ts` | section 6, slice 7 |
| ST-RWD01-007-BE-02 | - | - | `apps/admin-api/src/dtos/rewards/redeem-coupon.dto.ts` | section 6, slice 7 |
| ST-RWD01-007-BE-03 | - | - | `apps/admin-api/src/transformer/coupon-redeem.transformer.ts` | section 6, slice 7 |
| ST-RWD01-007-BE-04 | AC-US-RWD01-007-01, AC-US-RWD01-007-02, AC-US-RWD01-007-03, AC-US-RWD01-007-04, AC-US-RWD01-007-05 | TC-RWD01-007-J01, TC-RWD01-007-J02, TC-RWD01-007-J03, TC-RWD01-007-J04, TC-RWD01-007-S01 | `libs/rewards/src/services/coupon-redemption.service.ts` | section 6, slice 7 |
| ST-RWD01-007-BE-05 | - | - | `libs/rewards/src/models/redemption.model.ts` | section 6, slice 7 |
| ST-RWD01-007-BE-06 | - | - | `libs/rewards/src/repositories/redemption/contract.ts` | section 6, slice 7 |
| ST-RWD01-007-BE-07 | - | - | `libs/rewards/src/errors/already-used.exception.ts` | section 6, slice 7 |
| ST-RWD01-007-BE-08 | - | - | `migrations/20261230_create_redemption.ts` | section 6, slice 7 |
| ST-RWD01-007-BE-09 | - | - | `tests/api/coupon-redeem-race.spec.ts` | section 6, slice 7 |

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
| TBD-RWD01-12 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md, the story and the pseudo-code. |
