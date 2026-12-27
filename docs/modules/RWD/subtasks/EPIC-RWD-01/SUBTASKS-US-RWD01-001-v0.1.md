# Sub-tasks · US-RWD01-001 Tenant Administrator sets the three reward tiers

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-RWD01-001** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-RWD01-001 Tenant Administrator sets the three reward tiers |
| Epic | EPIC-RWD-01 (Rewards, coupons and points) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md, slice 1; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 12 |
| Acceptance criteria | 10 (3 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-RWD01-01 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-RWD01-001-01 | AC-RWD01-X-01 | Given a tenant, when its tiers are read, then exactly three tiers exist (Tier 1 Awareness, Tier 2 Awareness and Education, Tier 3 all three pillars with the assessment passed) and a fourth tier or a changed stage condition cannot be created. | TC-RWD01-001-J01 | TC-RWD01-001-P01 | ST-RWD01-001-BE-01, ST-RWD01-001-BE-04 |
| AC-US-RWD01-001-02 | AC-RWD01-X-02 | Given a Tenant Administrator, when they save a tier with reward type (points, discount, free service, other), value, validity in days and funding note, then the values are stored for their tenant only and nothing is built into the code. | TC-RWD01-001-J02 | TC-RWD01-001-P02 | ST-RWD01-001-BE-01, ST-RWD01-001-BE-04 |
| AC-US-RWD01-001-03 | AC-RWD01-X-03 | Given a tier with no reward type, a negative or non-numeric value, or validity that is zero or not a whole number, when it is sent, then it is refused with the field named and nothing is stored. | TC-RWD01-001-J03 | TC-RWD01-001-P03 | ST-RWD01-001-BE-01, ST-RWD01-001-BE-04 |
| {blue}AC-US-RWD01-001-04{/blue} | AC-RWD01-X-04 | {blue}Given a new tier with no validity typed, when it is saved, then the validity is 90 days.{/blue} | TC-RWD01-001-J04 | TC-RWD01-001-P04 | ST-RWD01-001-BE-01, ST-RWD01-001-BE-04 |
| AC-US-RWD01-001-05 | AC-RWD01-X-06 | Given the tenant's sample values, when they are loaded, then they are loaded as tenant configuration (100 points; 10 percent off riding gear or 100 off membership; 500 off a child helmet) and shown as the tenant's proposal, not as platform defaults. | TC-RWD01-001-J05 | TC-RWD01-001-P05 | ST-RWD01-001-BE-01, ST-RWD01-001-BE-04 |
| AC-US-RWD01-001-06 | AC-RWD01-X-07 | Given a Tenant Administrator of tenant A, when they read or change tier values, then only tenant A's tiers are returned or changed and another tenant's tier id returns not found. | TC-RWD01-001-J06 | TC-RWD01-001-P06 | ST-RWD01-001-BE-01, ST-RWD01-001-BE-04 |
| AC-US-RWD01-001-07 | AC-RWD01-X-20 | Given any tier, coupon or setting call made by the platform provider's staff, when it is made, then the platform provides the tool only: no default offer, value or funding is created or paid by the platform and funding stays the tenant's note. | TC-RWD01-001-J07 | TC-RWD01-001-P07 | ST-RWD01-001-BE-01, ST-RWD01-001-BE-04 |
| AC-US-RWD01-001-08 | AC-SEC-RWD01-X-01 | Given a caller without the Tenant Administrator role, when they define a tier, then it is refused and a security-log entry is written. | TC-RWD01-001-S01 (security) | - | ST-RWD01-001-BE-01 |
| AC-US-RWD01-001-09 | AC-SEC-RWD01-X-02 | Given a signed-in user of tenant A, when they send a tier id of tenant B, then the record is not returned or changed. | TC-RWD01-001-S02 (security) | - | ST-RWD01-001-BE-06 |
| AC-US-RWD01-001-10 | AC-SEC-RWD01-X-12 | Given any field of a tier (wrong type, length, range, hostile text), when it is sent, then it is refused or stored as plain text. | TC-RWD01-001-S03 (security) | - | ST-RWD01-001-BE-02 |

| Contract | Contract check | Card |
|---|---|---|
| TBD-RWD01-01 | TC-RWD01-001-C01 | ST-RWD01-001-BE-01 |
| TBD-RWD01-02 | TC-RWD01-001-C02 | ST-RWD01-001-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| BaseModel | ST-PLT01-001-BE-10 | ST-RWD01-001-BE-06 |
| RequirePermission | ST-PLT01-001-BE-06 | ST-RWD01-001-BE-01 |
| ResponseMapper | ST-PLT01-011-BE-04 | ST-RWD01-001-BE-03 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-RWD01-001-BE-01 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-RWD01-001-BE-01, ST-RWD01-001-BE-02 |
| TenantContext | ST-PLT01-001-BE-09 | ST-RWD01-001-BE-04, ST-RWD01-001-BE-06 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-RWD01-001-BE-11 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| TierConditionPolicy | ST-RWD01-002-BE-02 | ST-RWD01-001-BE-04 |
| RewardAuditRecorder | ST-RWD01-011-BE-01 | ST-RWD01-001-BE-04 |

## 4. Work order (test first)

Start with card ST-RWD01-001-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-RWD01-001-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-RWD01-001-BE-09 | supporting unit test | RewardDefaults: validityDays, tierCount |
| 2 | ST-RWD01-001-BE-11 | supporting unit test | CreateRewardTierMigration: up, down |
| 3 | ST-RWD01-001-BE-05 | supporting unit test | RewardTierModel: (table reward_tier, extends BaseModel) |
| 4 | ST-RWD01-001-BE-08 | supporting unit test | TierNotFoundException: toBody |
| 5 | ST-RWD01-001-BE-06 | TC-RWD01-001-S02 | RewardTierRepository: list, find, upsert |
| 6 | ST-RWD01-001-BE-04 | TC-RWD01-001-J01, TC-RWD01-001-J02, TC-RWD01-001-J03, TC-RWD01-001-J04, TC-RWD01-001-J05, TC-RWD01-001-J06, TC-RWD01-001-J07 | RewardTierService: list, save, rewardOf |
| 7 | ST-RWD01-001-BE-07 | supporting unit test | RewardType: (points, discount, free service, other) |
| 8 | ST-RWD01-001-BE-02 | TC-RWD01-001-S03 | SaveRewardTierDto: rules |
| 9 | ST-RWD01-001-BE-03 | supporting unit test | RewardTierTransformer: toBody |
| 10 | ST-RWD01-001-BE-01 | TC-RWD01-001-P01, TC-RWD01-001-P02, TC-RWD01-001-P03, TC-RWD01-001-P04, TC-RWD01-001-P05, TC-RWD01-001-P06, TC-RWD01-001-P07, TC-RWD01-001-S01, TC-RWD01-001-C01, TC-RWD01-001-C02 | RewardTierController: list, save |
| 11 | ST-RWD01-001-BE-10 | supporting unit test | TenantSampleRewardsSeed: apply |
| 12 | ST-RWD01-001-BE-12 | supporting unit test | PlatformNeutralitySpec: assertNoDefaultOffer, assertNoPlatformFunding |

## 5. The sub-tasks

### ST-RWD01-001-BE-01 RewardTierController

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `apps/admin-api/src/controllers/rewards/reward-tier.controller.ts` (new). Test file: `apps/admin-api/src/controllers/rewards/reward-tier.controller.spec.ts`. |
| Classes and methods | RewardTierController: list, save |
| What to do | **Call RequirePermission, RouteGuard, AuditWriter** (LLD-EPIC-PLT-01) for control A01; do not rebuild it.<br>`list`:<br>1. Route needs the permission rewards.tiers.manage (RequirePermission); RouteGuard refuses any caller who is not a Tenant Administrator and the refusal is written to the security log.<br>2. Call RewardTierService.list; the tenant comes from the session, no tenant or dealer value is read from the request.<br>3. Return exactly three entries through RewardTierTransformer.toBody; a tier never set is returned as not set.<br>`save`:<br>1. Route needs the permission rewards.tiers.manage (RequirePermission; RouteGuard refuses any caller without the role Tenant Administrator and writes the refusal).<br>2. The tier comes from the path and is checked 1 to 3 (StrictValidationPipe with SaveRewardTierDto).<br>3. Call RewardTierService.save.<br>4. Return through RewardTierTransformer.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RewardTierService.save (ST-RWD01-001-BE-04); RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); RequirePermission (LLD-EPIC-PLT-01, ST-PLT01-001-BE-06); RewardTierTransformer.toBody (ST-RWD01-001-BE-03); StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01); SaveRewardTierDto (ST-RWD01-001-BE-02) |
| Test first | Cases TC-RWD01-001-C01, TC-RWD01-001-C02, TC-RWD01-001-P01, TC-RWD01-001-P02, TC-RWD01-001-P03, TC-RWD01-001-P04, TC-RWD01-001-P05, TC-RWD01-001-P06, TC-RWD01-001-P07, TC-RWD01-001-S01. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/apps/admin-api/src/controllers/rewards/reward-tier.controller.ts` |
| OWASP | A01 · AC-SEC-RWD01-X-01 · It is refused and a security-log entry is written |
| Identifiers in the path | Not applicable: the route has no identifier in its path (its values travel in the query or the body and are checked by the DTO). The route stays on the route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-RWD01-001-C01, TC-RWD01-001-C02, TC-RWD01-001-P01, TC-RWD01-001-P02, TC-RWD01-001-P03, TC-RWD01-001-P04, TC-RWD01-001-P05, TC-RWD01-001-P06, TC-RWD01-001-P07, TC-RWD01-001-S01). The security test TC-RWD01-001-S01 of AC-SEC-RWD01-X-01 passes, and `@owasp A01 AC-SEC-RWD01-X-01` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-001-BE-02 SaveRewardTierDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `apps/admin-api/src/dtos/rewards/save-reward-tier.dto.ts` (new). Test file: `apps/admin-api/src/dtos/rewards/save-reward-tier.dto.spec.ts`. |
| Classes and methods | SaveRewardTierDto: rules |
| What to do | **Call StrictValidationPipe** (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) for control A03; do not rebuild it.<br>`rules`:<br>1. Declare tier (whole number 1 to 3, taken from the path; any other value is answered 404 as for an unknown tier).<br>2. Declare rewardType as one of points, discount, free service, other; refuse the call when it is missing or not one of the four (422, field named).<br>3. Declare value as a number of 0 or more (required for points and discount; must be empty for other); a negative or non-numeric value is refused (422).<br>4. Declare validityDays as a whole number of 1 or more; when empty RewardTierService fills RewardDefaults.validityDays.<br>5. Declare fundingNote as plain text of at most 500 characters and description (type other only) as plain text of at most 500 characters (suggested).<br>6. Declare no field for the stage condition and no field for the number of tiers, so that neither can be changed; StrictValidationPipe refuses any unknown field. |
| Depends on | RewardTierService (ST-RWD01-001-BE-04); RewardDefaults.validityDays (ST-RWD01-001-BE-09); StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Cases TC-RWD01-001-S03. Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/apps/admin-api/src/dtos/rewards/save-reward-tier.dto.ts` |
| OWASP | A03 · AC-SEC-RWD01-X-12 · It is refused or stored as plain text |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-RWD01-001-S03). The security test TC-RWD01-001-S03 of AC-SEC-RWD01-X-12 passes, and `@owasp A03 AC-SEC-RWD01-X-12` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-001-BE-03 RewardTierTransformer

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `apps/admin-api/src/transformer/reward-tier.transformer.ts` (new). Test file: `apps/admin-api/src/transformer/reward-tier.transformer.spec.ts`. |
| Classes and methods | RewardTierTransformer: toBody |
| What to do | `toBody`:<br>1. Return for each tier: tier, rewardType, value, validityDays, fundingNote, description, status (set or not set) and updatedAt.<br>2. A tier with no row is returned as status not set with no value; never invent an offer or a sample value (the tenant's own sample values are shown as 'tenant proposal').<br>3. Leave out tenant_id and every internal column; pass the list through ResponseMapper.map. |
| Depends on | ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) |
| Test first | Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. No case id of its own: it carries US-RWD01-001. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/apps/admin-api/src/transformer/reward-tier.transformer.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-001-BE-04 RewardTierService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `libs/rewards/src/services/reward-tier.service.ts` (new). Test file: `libs/rewards/src/services/reward-tier.service.spec.ts`. |
| Classes and methods | RewardTierService: list, save, rewardOf |
| What to do | `list`: Read the tenant's three tiers; a tier never set is returned as not set. A fourth tier or a changed stage condition cannot be created: the condition is fixed in TierConditionPolicy (slice 2).<br>`save`:<br>1. Tenant from TenantContext.requireTenant (never from the request).<br>2. RewardTierRepository.find(tier): a tier id of another tenant is not found (TierNotFoundException, 404).<br>3. Validate type, value (a number at or above 0 for points and discount; none for other), validity (whole number above 0; RewardDefaults.validityDays when empty).<br>4. Upsert; a change affects only customers who earn later (the grant copies the values).<br>5. RewardAuditRecorder.record(tier created or changed). Type other stores a tenant-written description and no automatic value (P-9).<br>`rewardOf`:<br>1. Read the tier row with RewardTierRepository.find(tier) for the tenant from TenantContext.requireTenant.<br>2. Return rewardType, value and validityDays of that tier at this moment; a tier never set returns the value 'no reward' (the grant is still recorded).<br>3. Return a copy, not the row: the grant stores these values at the time of earning and a later change must not reach it. |
| Depends on | RewardTierRepository.upsert (ST-RWD01-001-BE-06); RewardAuditRecorder.record (slice 11) (ST-RWD01-011-BE-01); TierConditionPolicy (ST-RWD01-002-BE-02); TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); TierNotFoundException (ST-RWD01-001-BE-08); RewardDefaults.validityDays (ST-RWD01-001-BE-09) |
| Test first | Cases TC-RWD01-001-J01, TC-RWD01-001-J02, TC-RWD01-001-J03, TC-RWD01-001-J04, TC-RWD01-001-J05, TC-RWD01-001-J06, TC-RWD01-001-J07. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/services/reward-tier.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-RWD01-001-J01, TC-RWD01-001-J02, TC-RWD01-001-J03, TC-RWD01-001-J04, TC-RWD01-001-J05, TC-RWD01-001-J06, TC-RWD01-001-J07). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-001-BE-05 RewardTierModel

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/rewards/src/models/reward-tier.model.ts` (new). Test file: `libs/rewards/src/models/reward-tier.model.spec.ts`. |
| Classes and methods | RewardTierModel: (table reward_tier, extends BaseModel) |
| What to do | 1. Table reward_tier: id, tenant_id, tier (1 to 3), reward_type, value, validity_days, funding_note, description (type other), updated_at<br>2. Rule: Unique on tenant and tier; exactly three tiers |
| Depends on | none (can start at once) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-RWD01-001. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/models/reward-tier.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-001-BE-06 RewardTierRepository

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `libs/rewards/src/repositories/reward-tier/contract.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `libs/rewards/src/repositories/reward-tier/contract.spec.ts`. |
| Classes and methods | RewardTierRepository: list, find, upsert |
| What to do | **Call BaseModel, TenantContext** (LLD-EPIC-PLT-01) for control A01; do not rebuild it.<br>`list`:<br>1. List rows of table reward_tier for the tenant (and the dealer where the caller is a dealer); sort and filter names are checked against the whitelist before they reach the query; return one page and the total.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, tier (1 to 3), reward_type, value, validity_days, funding_note, description (type other), updated_at<br>`find`:<br>1. Read table reward_tier by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, tier (1 to 3), reward_type, value, validity_days, funding_note, description (type other), updated_at<br>`upsert`:<br>1. Insert or update the row of table reward_tier by its unique key in one statement; tenant_id comes from TenantContext; return the stored row.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, tier (1 to 3), reward_type, value, validity_days, funding_note, description (type other), updated_at |
| Depends on | BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09) |
| Test first | Cases TC-RWD01-001-S02. Integration test on the test database: each method with two tenants; the other tenant's rows never appear. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/repositories/reward-tier/contract.ts` |
| OWASP | A01 · AC-SEC-RWD01-X-02 · The record is not returned or changed |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-RWD01-001-S02). The security test TC-RWD01-001-S02 of AC-SEC-RWD01-X-02 passes, and `@owasp A01 AC-SEC-RWD01-X-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-001-BE-07 RewardType

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/rewards/src/enums/reward-type.enum.ts` (new). Test file: `libs/rewards/src/enums/reward-type.enum.spec.ts`. |
| Classes and methods | RewardType: (points, discount, free service, other) |
| What to do | 1. Named in the LLD: points, discount, free service, other<br>2. Declare the four values: points, discount, free_service, other; they are stored and returned as these exact words.<br>3. Add a helper isAutomatic(type): true for points, discount and free service; false for other (other carries only a tenant-written description, P-9). |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-RWD01-001. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/enums/reward-type.enum.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-001-BE-08 TierNotFoundException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/rewards/src/errors/tier-not-found.exception.ts` (new). Test file: `libs/rewards/src/errors/tier-not-found.exception.spec.ts`. |
| Classes and methods | TierNotFoundException: toBody |
| What to do | `toBody`:<br>1. Raised when: Tier is not 1 to 3 or is another tenant's. What the caller gets: 404, nothing changed.<br>2. Carry a stable error code and a safe message; no name, number or code value in the message (the platform error filter builds the body). |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-RWD01-001. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/errors/tier-not-found.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-001-BE-09 RewardDefaults

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `config/reward-defaults.ts` (new). Test file: `config/reward-defaults.spec.ts`. |
| Classes and methods | RewardDefaults: validityDays, tierCount |
| What to do | `validityDays`: Return 90 (suggested; the number is the default of the story, D-19 not settled). It is read only when the Tenant Administrator typed no validity; it is never an offer.<br>`tierCount`: Return 3: the number of tiers is fixed by the platform; no route can add a fourth. |
| Depends on | none (can start at once) |
| Test first | Unit test: values are read from settings, the defaults hold, a missing or bad value stops the start-up. No case id of its own: it carries US-RWD01-001. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/config/reward-defaults.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-001-BE-10 TenantSampleRewardsSeed

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `seeds/tenant-sample-rewards.ts` (new). |
| Classes and methods | TenantSampleRewardsSeed: apply |
| What to do | `apply`: Load the tenant's own sample values (points, discount, free service) as tenant configuration marked as the tenant's proposal; never as platform defaults. |
| Depends on | RewardTierRepository.upsert (ST-RWD01-001-BE-06) |
| Test first | Unit test: the sample rows load once and twice with the same result. No case id of its own: it carries US-RWD01-001. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/seeds/tenant-sample-rewards.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-001-BE-11 CreateRewardTierMigration

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `migrations/20261230_create_reward_tier.ts` (new). |
| Classes and methods | CreateRewardTierMigration: up, down |
| What to do | `up`: Create table reward_tier_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>`down`: Drop reward_tier_model in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-RWD01-001. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/migrations/20261230_create_reward_tier.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-001-BE-12 PlatformNeutralitySpec

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `tests/api/platform-neutrality.spec.ts` (new). Test file: `tests/api/platform-neutrality.spec.spec.ts`. |
| Classes and methods | PlatformNeutralitySpec: assertNoDefaultOffer, assertNoPlatformFunding |
| What to do | `assertNoDefaultOffer`:<br>1. Create a tenant with no tier set; call RewardTierController.list as its Tenant Administrator.<br>2. Expect three entries, each with status not set and no value; expect no coupon definition and no points credit to exist for the tenant.<br>`assertNoPlatformFunding`:<br>1. Save a tier as the platform provider's staff (a caller like any other) with a funding note; expect the note to be stored as the tenant's text only.<br>2. Expect no field, table row or audit entry that names the platform as payer of the reward. |
| Depends on | RewardTierController.list (ST-RWD01-001-BE-01) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-RWD01-001. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/tests/api/platform-neutrality.spec.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-RWD01-001-BE-01 | AC-US-RWD01-001-01, AC-US-RWD01-001-02, AC-US-RWD01-001-03, {blue}AC-US-RWD01-001-04, AC-US-RWD01-001-05, AC-US-RWD01-001-06, AC-US-RWD01-001-07, AC-US-RWD01-001-08 | TC-RWD01-001-P01, TC-RWD01-001-P02, TC-RWD01-001-P03, TC-RWD01-001-P04, TC-RWD01-001-P05, TC-RWD01-001-P06, TC-RWD01-001-P07, TC-RWD01-001-S01, TC-RWD01-001-C01, TC-RWD01-001-C02 | `apps/admin-api/src/controllers/rewards/reward-tier.controller.ts` | section 6, slice 1 |
| ST-RWD01-001-BE-02 | AC-US-RWD01-001-10 | TC-RWD01-001-S03 | `apps/admin-api/src/dtos/rewards/save-reward-tier.dto.ts` | section 6, slice 1 |
| ST-RWD01-001-BE-03 | - | - | `apps/admin-api/src/transformer/reward-tier.transformer.ts` | section 6, slice 1 |
| ST-RWD01-001-BE-04 | AC-US-RWD01-001-01, AC-US-RWD01-001-02, AC-US-RWD01-001-03, {blue}AC-US-RWD01-001-04, AC-US-RWD01-001-05, AC-US-RWD01-001-06, AC-US-RWD01-001-07 | TC-RWD01-001-J01, TC-RWD01-001-J02, TC-RWD01-001-J03, TC-RWD01-001-J04, TC-RWD01-001-J05, TC-RWD01-001-J06, TC-RWD01-001-J07 | `libs/rewards/src/services/reward-tier.service.ts` | section 6, slice 1 |
| ST-RWD01-001-BE-05 | - | - | `libs/rewards/src/models/reward-tier.model.ts` | section 6, slice 1 |
| ST-RWD01-001-BE-06 | AC-US-RWD01-001-09 | TC-RWD01-001-S02 | `libs/rewards/src/repositories/reward-tier/contract.ts` | section 6, slice 1 |
| ST-RWD01-001-BE-07 | - | - | `libs/rewards/src/enums/reward-type.enum.ts` | section 6, slice 1 |
| ST-RWD01-001-BE-08 | - | - | `libs/rewards/src/errors/tier-not-found.exception.ts` | section 6, slice 1 |
| ST-RWD01-001-BE-09 | - | - | `config/reward-defaults.ts` | section 6, slice 1 |
| ST-RWD01-001-BE-10 | - | - | `seeds/tenant-sample-rewards.ts` | section 6, slice 1 |
| ST-RWD01-001-BE-11 | - | - | `migrations/20261230_create_reward_tier.ts` | section 6, slice 1 |
| ST-RWD01-001-BE-12 | - | - | `tests/api/platform-neutrality.spec.ts` | section 6, slice 1 |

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
| TBD-RWD01-01 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md, the story and the pseudo-code. |
