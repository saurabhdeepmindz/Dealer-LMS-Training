# Sub-tasks · US-RWD01-006 Dealer staff check a coupon code and see why it is refused

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-RWD01-006** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-RWD01-006 Dealer staff check a coupon code and see why it is refused |
| Epic | EPIC-RWD-01 (Rewards, coupons and points) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md, slice 6; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 11 |
| Acceptance criteria | 14 (5 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-RWD01-11 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-RWD01-006-01 | AC-RWD01-X-25 | Given a code whose characters were changed, whose signature is missing, or that was signed for another tenant, when it is checked, then it is rejected as not genuine and nothing is marked used. | TC-RWD01-006-J01 | TC-RWD01-006-P01 | ST-RWD01-006-BE-01, ST-RWD01-006-BE-04 |
| AC-US-RWD01-006-02 | AC-RWD01-X-31 | Given dealer staff of dealer D1, when they enter or scan a code, then the platform looks it up and returns the check result, valid or the reason it is refused, and the value to give. | TC-RWD01-006-J02 | TC-RWD01-006-P02 | ST-RWD01-006-BE-01, ST-RWD01-006-BE-04 |
| AC-US-RWD01-006-03 | AC-RWD01-X-32 | Given a code that is forged or altered, when it is presented, then the answer says 'not valid' (not genuine) and nothing is changed. | TC-RWD01-006-J03 | TC-RWD01-006-P03 | ST-RWD01-006-BE-01, ST-RWD01-006-BE-04 |
| AC-US-RWD01-006-04 | AC-RWD01-X-33 | Given a coupon past its expiry, when it is presented, then the answer says expired. | TC-RWD01-006-J04 | TC-RWD01-006-P04 | ST-RWD01-006-BE-01, ST-RWD01-006-BE-04 |
| AC-US-RWD01-006-05 | AC-RWD01-X-34 | Given a coupon already redeemed, when it is presented again by any dealer, then the answer says already used, with the date. | TC-RWD01-006-J05 | TC-RWD01-006-P05 | ST-RWD01-006-BE-01, ST-RWD01-006-BE-04 |
| AC-US-RWD01-006-06 | AC-RWD01-X-35 | Given a dealer coupon of dealer D1, when staff of dealer D2 present it, then the answer says not valid at this dealer. | TC-RWD01-006-J06 | TC-RWD01-006-P06 | ST-RWD01-006-BE-01, ST-RWD01-006-BE-04 |
| AC-US-RWD01-006-07 | AC-RWD01-X-36 | Given a coupon is refused, when the answer is returned, then it names exactly one reason from: not genuine, expired, already used, not valid at this dealer; the coupon state stays unchanged. | TC-RWD01-006-J07 | TC-RWD01-006-P07 | ST-RWD01-006-BE-01, ST-RWD01-006-BE-04 |
| {blue}AC-US-RWD01-006-08{/blue} | AC-RWD01-X-40 | {blue}Given a tenant coupon, when staff of any dealer of the tenant present it, then it is redeemable at any dealer of the tenant until Q-002 is decided; a coupon of another tenant is refused as not genuine.{/blue} | TC-RWD01-006-J08 | TC-RWD01-006-P08 | ST-RWD01-006-BE-01, ST-RWD01-006-BE-04 |
| AC-US-RWD01-006-09 | AC-RWD01-X-41 | Given staff of a dealer, when they check or redeem, then the tenant, dealer and staff member come from the signed-in session and not from the request body. | TC-RWD01-006-J09 | TC-RWD01-006-P09 | ST-RWD01-006-BE-01, ST-RWD01-006-BE-04 |
| AC-US-RWD01-006-10 | AC-SEC-RWD01-X-03 | Given Dealer Staff of dealer D1, when they ask for a coupon or redemption record of dealer D2, then it is refused; staff can only check and redeem. | TC-RWD01-006-S01 (security) | - | ST-RWD01-006-BE-01 |
| AC-US-RWD01-006-11 | AC-SEC-RWD01-X-06 | Given the signature check is slow or fails inside the platform, when a code is presented, then the coupon is refused and not treated as valid (safe on error). | TC-RWD01-006-S02 (security) | - | ST-RWD01-006-BE-04 |
| {blue}AC-US-RWD01-006-12{/blue} | AC-SEC-RWD01-X-07 | {blue}Given repeated wrong codes from one staff session or one address, when the limit of 20 failed checks in 10 minutes is passed, then further checks are limited with a clear message and a security-log entry is written.{/blue} | TC-RWD01-006-S03 (security) | - | ST-RWD01-006-BE-06 |
| AC-US-RWD01-006-13 | AC-SEC-RWD01-X-17 | Given a response or log line for a coupon, redemption or credit, when it is produced, then it carries no phone number, loyalty identifier or full code beyond what the actor needs; a code in a log is masked. | TC-RWD01-006-S04 (security) | - | ST-RWD01-006-BE-08 |
| AC-US-RWD01-006-14 | AC-SEC-RWD01-X-20 | Given a suspended or offboarded tenant, when a coupon is presented or defined, then the call is refused with the standard message and nothing is changed. | TC-RWD01-006-S05 (security) | - | ST-RWD01-006-BE-04 |

| Contract | Contract check | Card |
|---|---|---|
| TBD-RWD01-11 | TC-RWD01-006-C11 | ST-RWD01-006-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| FailClosedRunner | ST-PLT01-007-BE-04 | ST-RWD01-006-BE-01, ST-RWD01-006-BE-04 |
| LogMasker | ST-PLT01-011-BE-02 | ST-RWD01-006-BE-08, ST-RWD01-006-BE-09 |
| MaskedLogger | ST-PLT01-011-BE-03 | ST-RWD01-006-BE-08 |
| RateLimitedException | ST-PLT01-007-BE-07 | ST-RWD01-006-BE-06 |
| RateLimiter | ST-PLT01-007-BE-01 | ST-RWD01-006-BE-06 |
| RequirePermission | ST-PLT01-001-BE-06 | ST-RWD01-006-BE-01 |
| ResponseMapper | ST-PLT01-011-BE-04 | ST-RWD01-006-BE-08 |
| SecurityEventEmitter | ST-PLT01-013-BE-01 | ST-RWD01-006-BE-06 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| CouponCodeSigner | ST-RWD01-004-BE-02 | ST-RWD01-006-BE-04 |
| CouponRepository | ST-RWD01-004-BE-04 | ST-RWD01-006-BE-04 |
| CouponStatePolicy | ST-RWD01-005-BE-05 | ST-RWD01-006-BE-05 |
| RewardAuditRecorder | ST-RWD01-011-BE-01 | ST-RWD01-006-BE-04 |

## 4. Work order (test first)

Start with card ST-RWD01-006-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-RWD01-006-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-RWD01-006-BE-07 | supporting unit test | CouponLimits: failedChecks |
| 2 | ST-RWD01-006-BE-10 | supporting unit test | NotGenuineException: toBody |
| 3 | ST-RWD01-006-BE-05 | supporting unit test | CouponScopePolicy: firstReason |
| 4 | ST-RWD01-006-BE-04 | TC-RWD01-006-J01, TC-RWD01-006-J02, TC-RWD01-006-J03, TC-RWD01-006-J04, TC-RWD01-006-J05, TC-RWD01-006-J06, TC-RWD01-006-J07, TC-RWD01-006-J08, TC-RWD01-006-J09, TC-RWD01-006-S02, TC-RWD01-006-S05 | CouponCheckService: check |
| 5 | ST-RWD01-006-BE-06 | TC-RWD01-006-S03 | FailedCheckLimiter: assertWithin, recordFailure |
| 6 | ST-RWD01-006-BE-08 | TC-RWD01-006-S04 | CouponCodeMasker: mask |
| 7 | ST-RWD01-006-BE-09 | supporting unit test | SensitiveFieldList: (adds couponCode, loyaltyIdentifier, phone) |
| 8 | ST-RWD01-006-BE-02 | supporting unit test | CheckCouponDto: rules |
| 9 | ST-RWD01-006-BE-03 | supporting unit test | CouponCheckTransformer: toBody |
| 10 | ST-RWD01-006-BE-01 | TC-RWD01-006-P01, TC-RWD01-006-P02, TC-RWD01-006-P03, TC-RWD01-006-P04, TC-RWD01-006-P05, TC-RWD01-006-P06, TC-RWD01-006-P07, TC-RWD01-006-P08, TC-RWD01-006-P09, TC-RWD01-006-S01, TC-RWD01-006-C11 | CouponCheckController: check |
| 11 | ST-RWD01-006-BE-11 | supporting unit test | CouponCheckSpec: assertSafeOnError, assertLimit, assertSuspendedTenantRefused, assertNoFullCodeInLog |

## 5. The sub-tasks

### ST-RWD01-006-BE-01 CouponCheckController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `apps/admin-api/src/controllers/rewards/coupon-check.controller.ts` (new). Test file: `apps/admin-api/src/controllers/rewards/coupon-check.controller.spec.ts`. |
| Classes and methods | CouponCheckController: check |
| What to do | `check`:<br>1. Route needs rewards.coupons.check (RequirePermission); TenantOpenGuard refuses a suspended or offboarded tenant with the standard refusal.<br>2. Validate the body with CheckCouponDto; tenant, dealer and staff member come from the session, never from the body.<br>3. Call CouponCheckService.check inside FailClosedRunner; return valid with the value to give, or exactly one reason, through CouponCheckTransformer.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RequirePermission (LLD-EPIC-PLT-01, ST-PLT01-001-BE-06); CheckCouponDto (ST-RWD01-006-BE-02); CouponCheckService.check (ST-RWD01-006-BE-04); FailClosedRunner (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04); CouponCheckTransformer (ST-RWD01-006-BE-03) |
| Test first | Cases TC-RWD01-006-C11, TC-RWD01-006-P01, TC-RWD01-006-P02, TC-RWD01-006-P03, TC-RWD01-006-P04, TC-RWD01-006-P05, TC-RWD01-006-P06, TC-RWD01-006-P07, TC-RWD01-006-P08, TC-RWD01-006-P09, TC-RWD01-006-S01. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/apps/admin-api/src/controllers/rewards/coupon-check.controller.ts` |
| OWASP | A01 · AC-SEC-RWD01-X-03 · It is refused; staff can only check and redeem |
| Identifiers in the path | Not applicable: the route has no identifier in its path (its values travel in the query or the body and are checked by the DTO). The route stays on the route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-RWD01-006-C11, TC-RWD01-006-P01, TC-RWD01-006-P02, TC-RWD01-006-P03, TC-RWD01-006-P04, TC-RWD01-006-P05, TC-RWD01-006-P06, TC-RWD01-006-P07, TC-RWD01-006-P08, TC-RWD01-006-P09, TC-RWD01-006-S01). The security test TC-RWD01-006-S01 of AC-SEC-RWD01-X-03 passes, and `@owasp A01 AC-SEC-RWD01-X-03` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-006-BE-02 CheckCouponDto

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `apps/admin-api/src/dtos/rewards/check-coupon.dto.ts` (new). Test file: `apps/admin-api/src/dtos/rewards/check-coupon.dto.spec.ts`. |
| Classes and methods | CheckCouponDto: rules |
| What to do | `rules`:<br>1. code: text of 16 to 64 characters, capital letters, digits and hyphens only (suggested pattern; the code format is not settled, D-19).<br>2. An empty code or one with other characters is refused 422 before any lookup; no other field is accepted. |
| Depends on | none (can start at once) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-RWD01-006. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/apps/admin-api/src/dtos/rewards/check-coupon.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-006-BE-03 CouponCheckTransformer

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `apps/admin-api/src/transformer/coupon-check.transformer.ts` (new). Test file: `apps/admin-api/src/transformer/coupon-check.transformer.spec.ts`. |
| Classes and methods | CouponCheckTransformer: toBody |
| What to do | `toBody`:<br>1. Return result (valid or one reason: not genuine, expired, already used with the date, not valid at this dealer), the value to give and the customer's first name for comparison at the counter.<br>2. Never return the full code, the phone number, the loyalty identifier or another dealer's name. |
| Depends on | none (can start at once) |
| Test first | Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. No case id of its own: it carries US-RWD01-006. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/apps/admin-api/src/transformer/coupon-check.transformer.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-006-BE-04 CouponCheckService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `libs/rewards/src/services/coupon-check.service.ts` (new). Test file: `libs/rewards/src/services/coupon-check.service.spec.ts`. |
| Classes and methods | CouponCheckService: check |
| What to do | **Call TenantOpenGuard (LLD-EPIC-PLT-02); SessionEnd** (LLD-EPIC-PLT-01) for control A01; do not rebuild it.<br>**Call FailClosedRunner** (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04) for control A04; do not rebuild it.<br>`check`:<br>1. Tenant, dealer and staff member from the session, never from the body.<br>2. FailedCheckLimiter.assertWithin (staff session and address).<br>3. Run the signature check inside FailClosedRunner.run: slow or failing means refuse (the coupon is not treated as valid).<br>4. CouponCodeSigner.verify; failure: FailedCheckLimiter.recordFailure and answer 'not genuine' (NotGenuineException, nothing changed).<br>5. CouponRepository.findByCode (tenant filter; another tenant's coupon is 'not genuine').<br>6. CouponScopePolicy.firstReason: expiry, then state, then dealer scope, in that order; return the first reason.<br>7. Valid: return the value to give and the customer's name; audit with the masked code. A suspended or offboarded tenant is refused earlier by the global TenantOpenGuard with the standard message; nothing is changed. |
| Depends on | FailedCheckLimiter (ST-RWD01-006-BE-06); CouponCodeSigner.verify (ST-RWD01-004-BE-02); FailClosedRunner.run (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04); CouponRepository.findByCode (ST-RWD01-004-BE-04); CouponScopePolicy.firstReason (ST-RWD01-006-BE-05); CouponCodeMasker.mask (ST-RWD01-006-BE-08); RewardAuditRecorder.record (ST-RWD01-011-BE-01); NotGenuineException (ST-RWD01-006-BE-10) |
| Test first | Cases TC-RWD01-006-J01, TC-RWD01-006-J02, TC-RWD01-006-J03, TC-RWD01-006-J04, TC-RWD01-006-J05, TC-RWD01-006-J06, TC-RWD01-006-J07, TC-RWD01-006-J08, TC-RWD01-006-J09, TC-RWD01-006-S02, TC-RWD01-006-S05. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/services/coupon-check.service.ts` |
| OWASP | A01, A04 · AC-SEC-RWD01-X-06; AC-SEC-RWD01-X-20 · The call is refused with the standard message and nothing is changed; The coupon is refused and not treated as valid (safe on error) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-RWD01-006-J01, TC-RWD01-006-J02, TC-RWD01-006-J03, TC-RWD01-006-J04, TC-RWD01-006-J05, TC-RWD01-006-J06, TC-RWD01-006-J07, TC-RWD01-006-J08, TC-RWD01-006-J09, TC-RWD01-006-S02, TC-RWD01-006-S05). The security test TC-RWD01-006-S02 of AC-SEC-RWD01-X-06 passes, and `@owasp A04 AC-SEC-RWD01-X-06` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-RWD01-006-S05 of AC-SEC-RWD01-X-20 passes, and `@owasp A01 AC-SEC-RWD01-X-20` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-006-BE-05 CouponScopePolicy

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/rewards/src/policies/coupon-scope.policy.ts` (new). Test file: `libs/rewards/src/policies/coupon-scope.policy.spec.ts`. |
| Classes and methods | CouponScopePolicy: firstReason |
| What to do | `firstReason`: A tenant coupon is redeemable at any dealer of the tenant until Q-002 is decided; a dealer coupon only at its dealer; reasons: valid, not genuine, expired, already used, not valid at this dealer (P-3). |
| Depends on | CouponStatePolicy.effectiveState (ST-RWD01-005-BE-05) |
| Test first | Unit test: each rule at its limit, one below and one above. No case id of its own: it carries US-RWD01-006. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/policies/coupon-scope.policy.ts` |
| Date rule | Compare dates and times only through the shared day helper; test with the clock at 23:00 local time and at the exact limit. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-006-BE-06 FailedCheckLimiter

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/rewards/src/services/failed-check-limiter.service.ts` (new). Test file: `libs/rewards/src/services/failed-check-limiter.service.spec.ts`. |
| Classes and methods | FailedCheckLimiter: assertWithin, recordFailure |
| What to do | **Call RateLimiter, SecurityEventEmitter** (LLD-EPIC-PLT-01) for control A07; do not rebuild it.<br>`assertWithin`: RateLimiter.peek(key, rule) with the rule of CouponLimits (20 failed checks in 10 minutes per staff session and per address); over the limit: RateLimitedException (429, clear message) and SecurityEventEmitter.emit('coupon check limit').<br>`recordFailure`:<br>1. Build the counter key from the session id and the caller's address.<br>2. Call RateLimiter.hit with CouponLimits.failedChecks (count and window).<br>3. When the limit is passed write a security-log entry through SecurityEventEmitter.emit. |
| Depends on | RateLimiter.peek (LLD-EPIC-PLT-01, ST-PLT01-007-BE-01); SecurityEventEmitter.emit (LLD-EPIC-PLT-01, ST-PLT01-013-BE-01); CouponLimits (ST-RWD01-006-BE-07); RateLimitedException (LLD-EPIC-PLT-01, ST-PLT01-007-BE-07) |
| Test first | Cases TC-RWD01-006-S03. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/services/failed-check-limiter.service.ts` |
| OWASP | A07 · AC-SEC-RWD01-X-07 · Further checks are limited with a clear message and a security-log entry is written |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-RWD01-006-S03). The security test TC-RWD01-006-S03 of AC-SEC-RWD01-X-07 passes, and `@owasp A07 AC-SEC-RWD01-X-07` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-006-BE-07 CouponLimits

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `config/coupon-limits.ts` (new). Test file: `config/coupon-limits.spec.ts`. |
| Classes and methods | CouponLimits: failedChecks |
| What to do | `failedChecks`: Return 20 failed checks in a window of 10 minutes (from the LLD, suggested values; not settled, D-19). |
| Depends on | none (can start at once) |
| Test first | Unit test: values are read from settings, the defaults hold, a missing or bad value stops the start-up. No case id of its own: it carries US-RWD01-006. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/config/coupon-limits.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-006-BE-08 CouponCodeMasker

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/rewards/src/services/coupon-code-masker.service.ts` (new). Test file: `libs/rewards/src/services/coupon-code-masker.service.spec.ts`. |
| Classes and methods | CouponCodeMasker: mask |
| What to do | **Call LogMasker, MaskedLogger, ResponseMapper** (LLD-EPIC-PLT-01) for control A02; do not rebuild it.<br>`mask`: Show only the last four characters of a code in a log line or an audit field; the other fields in SensitiveFieldList are masked by LogMasker.mask. The check answer carries no phone number or loyalty identifier; CouponCheckTransformer and ResponseMapper.map limit the fields. |
| Depends on | LogMasker.mask (LLD-EPIC-PLT-01, ST-PLT01-011-BE-02); MaskedLogger.log (LLD-EPIC-PLT-01, ST-PLT01-011-BE-03); ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04); SensitiveFieldList (ST-RWD01-006-BE-09); CouponCheckTransformer (ST-RWD01-006-BE-03) |
| Test first | Cases TC-RWD01-006-S04. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/services/coupon-code-masker.service.ts` |
| OWASP | A02 · AC-SEC-RWD01-X-17 · It carries no phone number, loyalty identifier or full code beyond what the actor needs; a code in a log is masked |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-RWD01-006-S04). The security test TC-RWD01-006-S04 of AC-SEC-RWD01-X-17 passes, and `@owasp A02 AC-SEC-RWD01-X-17` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-006-BE-09 SensitiveFieldList

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/common/src/constants/sensitive-field-list.ts` (extend). Test file: `libs/common/src/constants/sensitive-field-list.spec.ts`. |
| Classes and methods | SensitiveFieldList: (adds couponCode, loyaltyIdentifier, phone) |
| What to do | 1. Named in the LLD: adds couponCode, loyaltyIdentifier, phone<br>2. Add couponCode, loyaltyIdentifier and phone to the sensitive field names of libs/common (a permitted extension of the platform register).<br>3. LogMasker.mask then hides these values everywhere in logs and audit entries. |
| Depends on | LogMasker.mask (LLD-EPIC-PLT-01, ST-PLT01-011-BE-02) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-RWD01-006. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/common/src/constants/sensitive-field-list.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-006-BE-10 NotGenuineException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/rewards/src/errors/not-genuine.exception.ts` (new). Test file: `libs/rewards/src/errors/not-genuine.exception.spec.ts`. |
| Classes and methods | NotGenuineException: toBody |
| What to do | `toBody`:<br>1. Raised when: Signature fails. What the caller gets: Answer 'not valid', nothing changed.<br>2. Carry a stable error code and a safe message; no name, number or code value in the message (the platform error filter builds the body). |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-RWD01-006. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/errors/not-genuine.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-006-BE-11 CouponCheckSpec

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `tests/api/coupon-check.spec.ts` (new). Test file: `tests/api/coupon-check.spec.spec.ts`. |
| Classes and methods | CouponCheckSpec: assertSafeOnError, assertLimit, assertSuspendedTenantRefused, assertNoFullCodeInLog |
| What to do | `assertSafeOnError`:<br>1. Make the signature check throw (stand-in key service fails); call check.<br>2. Expect a refusal ('not valid'), never a valid answer.<br>`assertLimit`:<br>1. Send 21 wrong codes from one session within 10 minutes.<br>2. Expect the 21st answered 429 with the message and one security-log entry.<br>`assertSuspendedTenantRefused`:<br>1. Suspend the tenant; call check with a genuine code.<br>2. Expect the standard refusal and no change to the coupon.<br>`assertNoFullCodeInLog`:<br>1. Run a check with a known code; read the log and audit output.<br>2. Expect no occurrence of the full code, only the masked form. |
| Depends on | none (can start at once) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-RWD01-006. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/tests/api/coupon-check.spec.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-RWD01-006-BE-01 | AC-US-RWD01-006-01, AC-US-RWD01-006-02, AC-US-RWD01-006-03, AC-US-RWD01-006-04, AC-US-RWD01-006-05, AC-US-RWD01-006-06, AC-US-RWD01-006-07, {blue}AC-US-RWD01-006-08, AC-US-RWD01-006-09, AC-US-RWD01-006-10 | TC-RWD01-006-P01, TC-RWD01-006-P02, TC-RWD01-006-P03, TC-RWD01-006-P04, TC-RWD01-006-P05, TC-RWD01-006-P06, TC-RWD01-006-P07, TC-RWD01-006-P08, TC-RWD01-006-P09, TC-RWD01-006-S01, TC-RWD01-006-C11 | `apps/admin-api/src/controllers/rewards/coupon-check.controller.ts` | section 6, slice 6 |
| ST-RWD01-006-BE-02 | - | - | `apps/admin-api/src/dtos/rewards/check-coupon.dto.ts` | section 6, slice 6 |
| ST-RWD01-006-BE-03 | - | - | `apps/admin-api/src/transformer/coupon-check.transformer.ts` | section 6, slice 6 |
| ST-RWD01-006-BE-04 | AC-US-RWD01-006-01, AC-US-RWD01-006-02, AC-US-RWD01-006-03, AC-US-RWD01-006-04, AC-US-RWD01-006-05, AC-US-RWD01-006-06, AC-US-RWD01-006-07, {blue}AC-US-RWD01-006-08, AC-US-RWD01-006-09, AC-US-RWD01-006-11, AC-US-RWD01-006-14 | TC-RWD01-006-J01, TC-RWD01-006-J02, TC-RWD01-006-J03, TC-RWD01-006-J04, TC-RWD01-006-J05, TC-RWD01-006-J06, TC-RWD01-006-J07, TC-RWD01-006-J08, TC-RWD01-006-J09, TC-RWD01-006-S02, TC-RWD01-006-S05 | `libs/rewards/src/services/coupon-check.service.ts` | section 6, slice 6 |
| ST-RWD01-006-BE-05 | - | - | `libs/rewards/src/policies/coupon-scope.policy.ts` | section 6, slice 6 |
| ST-RWD01-006-BE-06 | {blue}AC-US-RWD01-006-12 | TC-RWD01-006-S03 | `libs/rewards/src/services/failed-check-limiter.service.ts` | section 6, slice 6 |
| ST-RWD01-006-BE-07 | - | - | `config/coupon-limits.ts` | section 6, slice 6 |
| ST-RWD01-006-BE-08 | AC-US-RWD01-006-13 | TC-RWD01-006-S04 | `libs/rewards/src/services/coupon-code-masker.service.ts` | section 6, slice 6 |
| ST-RWD01-006-BE-09 | - | - | `libs/common/src/constants/sensitive-field-list.ts` | section 6, slice 6 |
| ST-RWD01-006-BE-10 | - | - | `libs/rewards/src/errors/not-genuine.exception.ts` | section 6, slice 6 |
| ST-RWD01-006-BE-11 | - | - | `tests/api/coupon-check.spec.ts` | section 6, slice 6 |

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
| TBD-RWD01-11 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md, the story and the pseudo-code. |
