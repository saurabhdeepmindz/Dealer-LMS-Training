# Sub-tasks · US-RWD01-004 Platform issues one signed coupon per earned tier

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-RWD01-004** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-RWD01-004 Platform issues one signed coupon per earned tier |
| Epic | EPIC-RWD-01 (Rewards, coupons and points) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md, slice 4; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 10 |
| Acceptance criteria | 8 (1 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-RWD01-08 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-RWD01-004-01 | AC-RWD01-X-14 | Given a coupon limit of N, when N coupons of that definition have been issued, then the next customer who earns it gets no coupon of that definition and the shortfall is recorded; what the customer sees is open (P-5). | TC-RWD01-004-J01 | TC-RWD01-004-P01 | ST-RWD01-004-BE-01 |
| AC-US-RWD01-004-02 | AC-RWD01-X-21 | Given a customer earns a tier that has a coupon, when the platform issues it, then exactly one coupon is created for that customer and that tier, in the same transaction as the tier grant. | TC-RWD01-004-J02 | TC-RWD01-004-P02 | ST-RWD01-004-BE-01 |
| AC-US-RWD01-004-03 | AC-RWD01-X-22 | Given the issue is requested twice (retry, double event, two devices), when the second arrives, then no second coupon is created and the first is returned. | TC-RWD01-004-J03 | TC-RWD01-004-P03 | ST-RWD01-004-BE-01 |
| AC-US-RWD01-004-04 | AC-RWD01-X-23 | Given a caller who is a customer, dealer, tenant administrator or the chat, when they try to create a coupon directly, then it is refused; only the platform issues coupons, on the earning of a tier. | TC-RWD01-004-J04 | TC-RWD01-004-P04 | ST-RWD01-004-BE-01 |
| AC-US-RWD01-004-05 | AC-RWD01-X-24 | Given two coupons issued, when their codes are compared, then each code is unique across the platform and carries the platform's signature. | TC-RWD01-004-J05 | TC-RWD01-004-P05 | ST-RWD01-004-BE-01 |
| {blue}AC-US-RWD01-004-06{/blue} | AC-RWD01-X-26 | {blue}Given a coupon issued with the tenant's validity (default 90 days), when the issue is stored, then the expiry date is the issue time plus the validity of the tenant setting at that time.{/blue} | TC-RWD01-004-J06 | TC-RWD01-004-P06 | ST-RWD01-004-BE-01 |
| AC-US-RWD01-004-07 | AC-RWD01-X-29 | Given a coupon defined by the tenant, when it is issued, then it belongs to the tenant as a whole; given a coupon defined by a dealer, then it belongs to that dealer only. | TC-RWD01-004-J07 | TC-RWD01-004-P07 | ST-RWD01-004-BE-01 |
| AC-US-RWD01-004-08 | AC-SEC-RWD01-X-05 | Given a coupon code, when it is built, then it cannot be guessed or forged: a code with a changed character, a changed value or another tenant's signature fails the signature check. | TC-RWD01-004-S01 (security) | - | ST-RWD01-004-BE-02 |

| Contract | Contract check | Card |
|---|---|---|
| TBD-RWD01-08 | TC-RWD01-004-C08 | ST-RWD01-004-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| BaseModel | ST-PLT01-001-BE-10 | ST-RWD01-004-BE-04 |
| FailClosedRunner | ST-PLT01-007-BE-04 | ST-RWD01-004-BE-02 |
| HmacSigner | ST-PLT01-004-BE-06 | ST-RWD01-004-BE-02 |
| KeyServicePort | ST-PLT01-008-BE-04 | ST-RWD01-004-BE-02 |
| RouteInventory | ST-PLT01-001-BE-16 | ST-RWD01-004-BE-10 |
| SecureRandom | ST-PLT01-008-BE-01 | ST-RWD01-004-BE-02 |
| TenantContext | ST-PLT01-001-BE-09 | ST-RWD01-004-BE-04, ST-RWD01-004-BE-05 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-RWD01-004-BE-08, ST-RWD01-004-BE-09 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| CouponDefinitionRepository | ST-RWD01-003-BE-13 | ST-RWD01-004-BE-01 |
| RewardAuditRecorder | ST-RWD01-011-BE-01 | ST-RWD01-004-BE-01 |

## 4. Work order (test first)

Start with card ST-RWD01-004-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-RWD01-004-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-RWD01-004-BE-08 | supporting unit test | CreateCouponMigration: up, down |
| 2 | ST-RWD01-004-BE-09 | supporting unit test | CreateShortfallMigration: up, down |
| 3 | ST-RWD01-004-BE-03 | supporting unit test | CouponModel: (table coupon, extends BaseModel) |
| 4 | ST-RWD01-004-BE-06 | supporting unit test | CouponLimitReachedException: toBody |
| 5 | ST-RWD01-004-BE-07 | supporting unit test | DuplicateIssueException: toBody |
| 6 | ST-RWD01-004-BE-04 | supporting unit test | CouponRepository: findByCustomerTier, findByCode, insert, lockById, markRedeemed, listForCustomer, listForDealer |
| 7 | ST-RWD01-004-BE-05 | supporting unit test | ShortfallRepository: record, listOpen |
| 8 | ST-RWD01-004-BE-01 | TC-RWD01-004-J01, TC-RWD01-004-P01, TC-RWD01-004-J02, TC-RWD01-004-P02, TC-RWD01-004-J03, TC-RWD01-004-P03, TC-RWD01-004-J04, TC-RWD01-004-P04, TC-RWD01-004-J05, TC-RWD01-004-P05, TC-RWD01-004-J06, TC-RWD01-004-P06, TC-RWD01-004-J07, TC-RWD01-004-P07, TC-RWD01-004-C08 | CouponIssueService: issue |
| 9 | ST-RWD01-004-BE-02 | TC-RWD01-004-S01 | CouponCodeSigner: create, verify |
| 10 | ST-RWD01-004-BE-10 | supporting unit test | CouponForgerySpec: assertChangedCharacterFails, assertChangedValueFails, assertOtherTenantFails, assertNoCreateRoute |

## 5. The sub-tasks

### ST-RWD01-004-BE-01 CouponIssueService

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/rewards/src/services/coupon-issue.service.ts` (new). Test file: `libs/rewards/src/services/coupon-issue.service.spec.ts`. |
| Classes and methods | CouponIssueService: issue |
| What to do | `issue`:<br>1. CouponRepository.findByCustomerTier: found, return it (DuplicateIssueException maps to the first coupon).<br>2. CouponDefinitionRepository.findForUpdate (row lock); compare issued count with the limit: reached, record a shortfall (ShortfallRepository.record), notice to the Tenant Administrator, no coupon. The grant is kept in that case (a business outcome, not a failure): decision for the owner, point P-6.<br>3. expiry = now + validity, fixed now; a later settings change does not move it.<br>4. CouponCodeSigner.create, insert the coupon (state Valid), CouponDefinitionRepository.incrementIssued, audit. Runs inside the grant transaction. No route creates a coupon.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | CouponRepository (ST-RWD01-004-BE-04); CouponDefinitionRepository.findForUpdate (ST-RWD01-003-BE-13); CouponCodeSigner.create (ST-RWD01-004-BE-02); RewardAuditRecorder.record (ST-RWD01-011-BE-01); DuplicateIssueException (ST-RWD01-004-BE-07); ShortfallRepository.record (ST-RWD01-004-BE-05) |
| Test first | Cases TC-RWD01-004-C08, TC-RWD01-004-J01, TC-RWD01-004-J02, TC-RWD01-004-J03, TC-RWD01-004-J04, TC-RWD01-004-J05, TC-RWD01-004-J06, TC-RWD01-004-J07, TC-RWD01-004-P01, TC-RWD01-004-P02, TC-RWD01-004-P03, TC-RWD01-004-P04, TC-RWD01-004-P05, TC-RWD01-004-P06, TC-RWD01-004-P07. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/services/coupon-issue.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-RWD01-004-C08, TC-RWD01-004-J01, TC-RWD01-004-J02, TC-RWD01-004-J03, TC-RWD01-004-J04, TC-RWD01-004-J05, TC-RWD01-004-J06, TC-RWD01-004-J07, TC-RWD01-004-P01, TC-RWD01-004-P02, TC-RWD01-004-P03, TC-RWD01-004-P04, TC-RWD01-004-P05, TC-RWD01-004-P06, TC-RWD01-004-P07). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-004-BE-02 CouponCodeSigner

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `libs/rewards/src/services/coupon-code-signer.service.ts` (new). Test file: `libs/rewards/src/services/coupon-code-signer.service.spec.ts`. |
| Classes and methods | CouponCodeSigner: create, verify |
| What to do | **Call HmacSigner, SecureRandom, KeyServicePort** (LLD-EPIC-PLT-01) for control A08; do not rebuild it.<br>`create`:<br>1. Random part: SecureRandom.token (never a running number, never from a clock).<br>2. Signing input: tenant id, definition id, expiry and the random part.<br>3. HmacSigner.sign with the key named coupon-signing from KeyServicePort.getKey.<br>4. The code is the random part, a dash and the shortened signature, in a letter set without look-alike characters so that it can be typed.<br>`verify`: HmacSigner.verify on the same input: a changed character, a changed value or another tenant's signature fails. Runs inside FailClosedRunner.run in the check (slice 6). |
| Depends on | SecureRandom.token (LLD-EPIC-PLT-01, ST-PLT01-008-BE-01); HmacSigner.sign (LLD-EPIC-PLT-01, ST-PLT01-004-BE-06); KeyServicePort.getKey (LLD-EPIC-PLT-01, ST-PLT01-008-BE-04); FailClosedRunner.run (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04) |
| Test first | Cases TC-RWD01-004-S01. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/services/coupon-code-signer.service.ts` |
| OWASP | A08 · AC-SEC-RWD01-X-05 · It cannot be guessed or forged: a code with a changed character, a changed value or another tenant's signature fails the signature check |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-RWD01-004-S01). The security test TC-RWD01-004-S01 of AC-SEC-RWD01-X-05 passes, and `@owasp A08 AC-SEC-RWD01-X-05` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-004-BE-03 CouponModel

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/rewards/src/models/coupon.model.ts` (new). Test file: `libs/rewards/src/models/coupon.model.spec.ts`. |
| Classes and methods | CouponModel: (table coupon, extends BaseModel) |
| What to do | 1. Table coupon: id, tenant_id, customer_id, tier, definition_id, dealer_id (owner), code (unique), issued_at, expires_at, state<br>2. Rule: Unique on tenant, customer and tier; code unique across the platform |
| Depends on | none (can start at once) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-RWD01-004. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/models/coupon.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-004-BE-04 CouponRepository

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `libs/rewards/src/repositories/coupon/contract.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `libs/rewards/src/repositories/coupon/contract.spec.ts`. |
| Classes and methods | CouponRepository: findByCustomerTier, findByCode, insert, lockById, markRedeemed, listForCustomer, listForDealer |
| What to do | `findByCustomerTier`:<br>1. Read table coupon by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, customer_id, tier, definition_id, dealer_id (owner), code (unique), issued_at, expires_at, state<br>`findByCode`:<br>1. Read the coupon by its code inside the tenant (unique key tenant and code); the tenant filter stays on, so a code of another tenant is simply not found.<br>2. Return the coupon with its state, expiry, owner (tenant or dealer) and customer id; nothing else.<br>`insert`:<br>1. Insert the row of table coupon in one statement; tenant_id comes from TenantContext, never from the caller; return the stored row.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, customer_id, tier, definition_id, dealer_id (owner), code (unique), issued_at, expires_at, state<br>`lockById`:<br>1. Read the row of table coupon by id with a row lock (SELECT ... FOR UPDATE) inside the caller's transaction, so that a second caller waits; the tenant filter stays on; return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, customer_id, tier, definition_id, dealer_id (owner), code (unique), issued_at, expires_at, state<br>`markRedeemed`:<br>1. Change table coupon with one conditional update (the WHERE clause holds the expected state), so that two callers at the same moment cannot both win; say how many rows changed.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, customer_id, tier, definition_id, dealer_id (owner), code (unique), issued_at, expires_at, state<br>`listForCustomer`:<br>1. List rows of table coupon for the tenant (and the dealer where the caller is a dealer); sort and filter names are checked against the whitelist before they reach the query; return one page and the total.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, customer_id, tier, definition_id, dealer_id (owner), code (unique), issued_at, expires_at, state<br>`listForDealer`: List the coupons whose owner is the dealer of the session, with optional state and date filters, one page at a time; used by the dealer console through its own port. |
| Depends on | BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-RWD01-004. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/repositories/coupon/contract.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-004-BE-05 ShortfallRepository

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/rewards/src/repositories/shortfall/contract.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `libs/rewards/src/repositories/shortfall/contract.spec.ts`. |
| Classes and methods | ShortfallRepository: record, listOpen |
| What to do | `record`:<br>1. Insert the row of table shortfall in one statement; tenant_id comes from TenantContext, never from the caller; return the stored row.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, definition_id, customer_id, tier, noted_at, told_at<br>`listOpen`:<br>1. List rows of table shortfall for the tenant (and the dealer where the caller is a dealer); sort and filter names are checked against the whitelist before they reach the query; return one page and the total.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, definition_id, customer_id, tier, noted_at, told_at |
| Depends on | TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-RWD01-004. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/repositories/shortfall/contract.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-004-BE-06 CouponLimitReachedException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/rewards/src/errors/coupon-limit-reached.exception.ts` (new). Test file: `libs/rewards/src/errors/coupon-limit-reached.exception.spec.ts`. |
| Classes and methods | CouponLimitReachedException: toBody |
| What to do | `toBody`:<br>1. Raised when: Limit used up. What the caller gets: No coupon, shortfall recorded, administrator told.<br>2. Carry a stable error code and a safe message; no name, number or code value in the message (the platform error filter builds the body). |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-RWD01-004. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/errors/coupon-limit-reached.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-004-BE-07 DuplicateIssueException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/rewards/src/errors/duplicate-issue.exception.ts` (new). Test file: `libs/rewards/src/errors/duplicate-issue.exception.spec.ts`. |
| Classes and methods | DuplicateIssueException: toBody |
| What to do | `toBody`:<br>1. Raised when: Coupon already exists for customer and tier. What the caller gets: Return the first coupon.<br>2. Carry a stable error code and a safe message; no name, number or code value in the message (the platform error filter builds the body). |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-RWD01-004. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/errors/duplicate-issue.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-004-BE-08 CreateCouponMigration

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `migrations/20261230_create_coupon.ts` (new). |
| Classes and methods | CreateCouponMigration: up, down |
| What to do | `up`: Create table coupon_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>`down`: Drop coupon_model in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-RWD01-004. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/migrations/20261230_create_coupon.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-004-BE-09 CreateShortfallMigration

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `migrations/20261230_create_shortfall.ts` (new). |
| Classes and methods | CreateShortfallMigration: up, down |
| What to do | `up`: Create table coupon_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>`down`: Drop coupon_model in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-RWD01-004. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/migrations/20261230_create_shortfall.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-004-BE-10 CouponForgerySpec

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `tests/api/coupon-forgery.spec.ts` (new). Test file: `tests/api/coupon-forgery.spec.spec.ts`. |
| Classes and methods | CouponForgerySpec: assertChangedCharacterFails, assertChangedValueFails, assertOtherTenantFails, assertNoCreateRoute |
| What to do | `assertChangedCharacterFails`:<br>1. Issue a coupon; change one character of its code; call CouponCodeSigner.verify.<br>2. Expect not genuine for every position of the code that is changed.<br>`assertChangedValueFails`:<br>1. Issue a coupon; build a code with the same random part and a different value or tier.<br>2. Expect the signature check to fail.<br>`assertOtherTenantFails`:<br>1. Issue a coupon for tenant A; verify it as tenant B.<br>2. Expect not genuine: the key of the tenant is part of the signature.<br>`assertNoCreateRoute`:<br>1. Collect all routes with RouteInventory.collect.<br>2. Expect no route that creates a coupon; call each coupon route with POST and a body that looks like a coupon and expect 404 or 405. |
| Depends on | CouponCodeSigner.verify (ST-RWD01-004-BE-02); RouteInventory.collect (LLD-EPIC-PLT-01, ST-PLT01-001-BE-16) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-RWD01-004. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/tests/api/coupon-forgery.spec.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-RWD01-004-BE-01 | AC-US-RWD01-004-01, AC-US-RWD01-004-02, AC-US-RWD01-004-03, AC-US-RWD01-004-04, AC-US-RWD01-004-05, {blue}AC-US-RWD01-004-06, AC-US-RWD01-004-07 | TC-RWD01-004-J01, TC-RWD01-004-P01, TC-RWD01-004-J02, TC-RWD01-004-P02, TC-RWD01-004-J03, TC-RWD01-004-P03, TC-RWD01-004-J04, TC-RWD01-004-P04, TC-RWD01-004-J05, TC-RWD01-004-P05, TC-RWD01-004-J06, TC-RWD01-004-P06, TC-RWD01-004-J07, TC-RWD01-004-P07, TC-RWD01-004-C08 | `libs/rewards/src/services/coupon-issue.service.ts` | section 6, slice 4 |
| ST-RWD01-004-BE-02 | AC-US-RWD01-004-08 | TC-RWD01-004-S01 | `libs/rewards/src/services/coupon-code-signer.service.ts` | section 6, slice 4 |
| ST-RWD01-004-BE-03 | - | - | `libs/rewards/src/models/coupon.model.ts` | section 6, slice 4 |
| ST-RWD01-004-BE-04 | - | - | `libs/rewards/src/repositories/coupon/contract.ts` | section 6, slice 4 |
| ST-RWD01-004-BE-05 | - | - | `libs/rewards/src/repositories/shortfall/contract.ts` | section 6, slice 4 |
| ST-RWD01-004-BE-06 | - | - | `libs/rewards/src/errors/coupon-limit-reached.exception.ts` | section 6, slice 4 |
| ST-RWD01-004-BE-07 | - | - | `libs/rewards/src/errors/duplicate-issue.exception.ts` | section 6, slice 4 |
| ST-RWD01-004-BE-08 | - | - | `migrations/20261230_create_coupon.ts` | section 6, slice 4 |
| ST-RWD01-004-BE-09 | - | - | `migrations/20261230_create_shortfall.ts` | section 6, slice 4 |
| ST-RWD01-004-BE-10 | - | - | `tests/api/coupon-forgery.spec.ts` | section 6, slice 4 |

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
| P-5 | Dealer coupon report needs a read method on CouponRepository | {blue}Add listForDealer; DLR-01 uses it through its own port{/blue} | open |
| TBD-RWD01-08 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md, the story and the pseudo-code. |
