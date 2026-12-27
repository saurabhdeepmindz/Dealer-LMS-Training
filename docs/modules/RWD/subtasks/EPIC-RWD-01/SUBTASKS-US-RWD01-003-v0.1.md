# Sub-tasks · US-RWD01-003 Tenant and dealer administrators define coupons

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-RWD01-003** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-RWD01-003 Tenant and dealer administrators define coupons |
| Epic | EPIC-RWD-01 (Rewards, coupons and points) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md, slice 3; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 15 |
| Acceptance criteria | 12 (5 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-RWD01-04 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-RWD01-003-01 | AC-RWD01-X-12 | Given a Tenant Administrator, when they create a coupon with name, type (percent off, amount off, free service), value, validity in days, limit and the tier that grants it, then it is stored for their tenant and valid at all dealers. | TC-RWD01-003-J01 | TC-RWD01-003-P01 | ST-RWD01-003-BE-01, ST-RWD01-003-BE-06 |
| AC-US-RWD01-003-02 | AC-RWD01-X-13 | Given a coupon with a missing name, a percent above 100, a negative value, validity or limit that is not a whole number, or a tier other than 1, 2 or 3, when it is sent, then it is refused with the field named. | TC-RWD01-003-J02 | TC-RWD01-003-P02 | ST-RWD01-003-BE-01, ST-RWD01-003-BE-06 |
| AC-US-RWD01-003-03 | AC-RWD01-X-15 | Given a tenant that allows dealer coupons, when a Dealer Administrator creates a coupon, then it is stored with their dealer as owner and is valid only at that dealer, whatever 'valid at' value is sent. | TC-RWD01-003-J03 | TC-RWD01-003-P03 | ST-RWD01-003-BE-01, ST-RWD01-003-BE-06 |
| AC-US-RWD01-003-04 | AC-RWD01-X-16 | Given a Dealer Administrator of dealer D1, when they list or change coupon definitions, then they see and change only coupons of D1 and ids of another dealer or of the tenant's own coupons return refused or not found. | TC-RWD01-003-J04 | TC-RWD01-003-P04 | ST-RWD01-003-BE-01, ST-RWD01-003-BE-06 |
| {blue}AC-US-RWD01-003-05{/blue} | AC-RWD01-X-17 | {blue}Given a Dealer Administrator, when they create a coupon not linked to a tier or linked to a tier the tenant does not allow dealers to use, then it is refused.{/blue} | TC-RWD01-003-J05 | TC-RWD01-003-P05 | ST-RWD01-003-BE-01, ST-RWD01-003-BE-06 |
| AC-US-RWD01-003-06 | AC-RWD01-X-18 | Given the tenant setting 'dealers may define coupons' is off, when a Dealer Administrator creates a coupon, then it is refused and the refusal says dealer coupons are not allowed. | TC-RWD01-003-J06 | TC-RWD01-003-P06 | ST-RWD01-003-BE-01, ST-RWD01-003-BE-06 |
| AC-US-RWD01-003-07 | AC-RWD01-X-19 | Given the setting is turned off after dealer coupons exist, when customers hold those coupons, then they stay valid until they expire and no new dealer coupon can be defined. | TC-RWD01-003-J07 | TC-RWD01-003-P07 | ST-RWD01-003-BE-01, ST-RWD01-003-BE-06 |
| AC-US-RWD01-003-08 | AC-SEC-RWD01-X-01 | Given a Dealer Administrator, when they define a tenant coupon, or the tenant does not allow it, then it is refused and a security-log entry is written; a Dealer Administrator may define only dealer coupons, and only when the tenant allows it. | TC-RWD01-003-S01 (security) | - | ST-RWD01-003-BE-01 |
| AC-US-RWD01-003-09 | AC-SEC-RWD01-X-02 | Given a signed-in user of tenant A, when they send a coupon definition id of tenant B, then the record is not returned or changed. | TC-RWD01-003-S02 (security) | - | ST-RWD01-003-BE-01 |
| AC-US-RWD01-003-10 | AC-SEC-RWD01-X-03 | Given Dealer Staff of dealer D1, when they call a coupon definition route or ask for a record of dealer D2, then it is refused; staff can only check and redeem. | TC-RWD01-003-S03 (security) | - | ST-RWD01-003-BE-06 |
| AC-US-RWD01-003-11 | AC-SEC-RWD01-X-12 | Given any field of a coupon (name, value, code; wrong type, length, range, hostile text), when it is sent, then it is refused or stored as plain text; a coupon name shown to customers cannot carry script. | TC-RWD01-003-S04 (security) | - | ST-RWD01-003-BE-01 |
| AC-US-RWD01-003-12 | AC-SEC-RWD01-X-13 | Given a list with a sort or filter name that is not on the allowed list, when it is sent, then it is refused. | TC-RWD01-003-S05 (security) | - | ST-RWD01-003-BE-09 |

| Contract | Contract check | Card |
|---|---|---|
| TBD-RWD01-04 | TC-RWD01-003-C04 | ST-RWD01-003-BE-01 |
| TBD-RWD01-05 | TC-RWD01-003-C05 | ST-RWD01-003-BE-01 |
| TBD-RWD01-06 | TC-RWD01-003-C06 | ST-RWD01-003-BE-01 |
| TBD-RWD01-07 | TC-RWD01-003-C07 | ST-RWD01-003-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| BaseModel | ST-PLT01-001-BE-10 | ST-RWD01-003-BE-13 |
| IdempotencyInterceptor | ST-PLT01-005-BE-03 | ST-RWD01-003-BE-01 |
| RequirePermission | ST-PLT01-001-BE-06 | ST-RWD01-003-BE-01 |
| ResponseMapper | ST-PLT01-011-BE-04 | ST-RWD01-003-BE-05 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-RWD01-003-BE-01, ST-RWD01-003-BE-06 |
| SortFilterWhitelist | ST-PLT01-002-BE-02 | ST-RWD01-003-BE-04, ST-RWD01-003-BE-06, ST-RWD01-003-BE-09 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-RWD01-003-BE-02, ST-RWD01-003-BE-03 |
| TenantContext | ST-PLT01-001-BE-09 | ST-RWD01-003-BE-06, ST-RWD01-003-BE-13 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-RWD01-003-BE-15 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| RewardAuditRecorder | ST-RWD01-011-BE-01 | ST-RWD01-003-BE-06 |

## 4. Work order (test first)

Start with card ST-RWD01-003-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-RWD01-003-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-RWD01-003-BE-15 | supporting unit test | CreateCouponDefinitionMigration: up, down |
| 2 | ST-RWD01-003-BE-12 | supporting unit test | CouponDefinitionModel: (table coupon_definition, extends BaseModel) |
| 3 | ST-RWD01-003-BE-14 | supporting unit test | DealerCouponsOffException: toBody |
| 4 | ST-RWD01-003-BE-10 | supporting unit test | ProgrammeSettingsReaderPort: dealersMayDefineCoupons |
| 5 | ST-RWD01-003-BE-11 | supporting unit test | InMemoryProgrammeSettingsReader: seed, dealersMayDefineCoupons |
| 6 | ST-RWD01-003-BE-07 | supporting unit test | DealerCouponSettingPolicy: assertAllowed |
| 7 | ST-RWD01-003-BE-08 | supporting unit test | DefinitionChangePolicy: assertSafeChange |
| 8 | ST-RWD01-003-BE-13 | supporting unit test | CouponDefinitionRepository: list, find, insert, update, findForUpdate, incrementIssued |
| 9 | ST-RWD01-003-BE-06 | TC-RWD01-003-J01, TC-RWD01-003-J02, TC-RWD01-003-J03, TC-RWD01-003-J04, TC-RWD01-003-J05, TC-RWD01-003-J06, TC-RWD01-003-J07, TC-RWD01-003-S03 | CouponDefinitionService: list, create, change, deactivate |
| 10 | ST-RWD01-003-BE-09 | TC-RWD01-003-S05 | CouponDefinitionLists: names |
| 11 | ST-RWD01-003-BE-02 | supporting unit test | CreateCouponDefinitionDto: rules |
| 12 | ST-RWD01-003-BE-03 | supporting unit test | ChangeCouponDefinitionDto: rules |
| 13 | ST-RWD01-003-BE-04 | supporting unit test | CouponDefinitionQueryDto: rules |
| 14 | ST-RWD01-003-BE-05 | supporting unit test | CouponDefinitionTransformer: toBody |
| 15 | ST-RWD01-003-BE-01 | TC-RWD01-003-P01, TC-RWD01-003-P02, TC-RWD01-003-P03, TC-RWD01-003-P04, TC-RWD01-003-P05, TC-RWD01-003-P06, TC-RWD01-003-P07, TC-RWD01-003-S01, TC-RWD01-003-S02, TC-RWD01-003-S04, TC-RWD01-003-C04, TC-RWD01-003-C05, TC-RWD01-003-C06, TC-RWD01-003-C07 | CouponDefinitionController: list, create, change, deactivate |

## 5. The sub-tasks

### ST-RWD01-003-BE-01 CouponDefinitionController

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `apps/admin-api/src/controllers/rewards/coupon-definition.controller.ts` (new). Test file: `apps/admin-api/src/controllers/rewards/coupon-definition.controller.spec.ts`. |
| Classes and methods | CouponDefinitionController: list, create, change, deactivate |
| What to do | `list`:<br>1. Route needs rewards.coupons.manage (RequirePermission); RouteGuard accepts a Tenant Administrator or a Dealer Administrator and refuses every other caller with a security-log entry.<br>2. Validate the query with CouponDefinitionQueryDto (sort and filter names come from CouponDefinitionLists).<br>3. Call CouponDefinitionService.list; the tenant and, for a dealer user, the dealer come from the session; return through CouponDefinitionTransformer.<br>`create`:<br>1. Same permission and guard as list; for a Dealer Administrator the service reads the tenant setting before anything is stored.<br>2. Validate the body with CreateCouponDefinitionDto; a 'valid at' value sent by a dealer user is not a field and is refused.<br>3. Repeat of the same Idempotency-Key returns the first result (IdempotencyInterceptor); call CouponDefinitionService.create and return the definition through the transformer.<br>`change`:<br>1. Take the definition id from the path (UUID); validate the body with ChangeCouponDefinitionDto.<br>2. Call CouponDefinitionService.change; an id of another tenant, or of another dealer for a dealer user, answers 404 as if it did not exist.<br>3. Return the changed definition through the transformer.<br>`deactivate`:<br>1. Take the definition id from the path; call CouponDefinitionService.deactivate with the Idempotency-Key.<br>2. A repeat on a definition already off returns the same answer; coupons already issued are not touched.<br>3. Return the definition with active false through the transformer.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RequirePermission (LLD-EPIC-PLT-01, ST-PLT01-001-BE-06); RouteGuard (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); CouponDefinitionQueryDto (ST-RWD01-003-BE-04); CouponDefinitionLists (ST-RWD01-003-BE-09); CouponDefinitionService.list (ST-RWD01-003-BE-06); CouponDefinitionTransformer (ST-RWD01-003-BE-05); CreateCouponDefinitionDto (ST-RWD01-003-BE-02); IdempotencyInterceptor (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); ChangeCouponDefinitionDto (ST-RWD01-003-BE-03) |
| Test first | Cases TC-RWD01-003-C04, TC-RWD01-003-C05, TC-RWD01-003-C06, TC-RWD01-003-C07, TC-RWD01-003-P01, TC-RWD01-003-P02, TC-RWD01-003-P03, TC-RWD01-003-P04, TC-RWD01-003-P05, TC-RWD01-003-P06, TC-RWD01-003-P07, TC-RWD01-003-S01, TC-RWD01-003-S02, TC-RWD01-003-S04. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/apps/admin-api/src/controllers/rewards/coupon-definition.controller.ts` |
| OWASP | A01, A03 · AC-SEC-RWD01-X-01; AC-SEC-RWD01-X-02; AC-SEC-RWD01-X-12 · It is refused and a security-log entry is written; The record is not returned or changed; It is refused or stored as plain text |
| Identifiers in the path | Not applicable: the route has no identifier in its path (its values travel in the query or the body and are checked by the DTO). The route stays on the route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-RWD01-003-C04, TC-RWD01-003-C05, TC-RWD01-003-C06, TC-RWD01-003-C07, TC-RWD01-003-P01, TC-RWD01-003-P02, TC-RWD01-003-P03, TC-RWD01-003-P04, TC-RWD01-003-P05, TC-RWD01-003-P06, TC-RWD01-003-P07, TC-RWD01-003-S01, TC-RWD01-003-S02, TC-RWD01-003-S04). The security test TC-RWD01-003-S01 of AC-SEC-RWD01-X-01 passes, and `@owasp A01 AC-SEC-RWD01-X-01` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-RWD01-003-S02 of AC-SEC-RWD01-X-02 passes, and `@owasp A01 AC-SEC-RWD01-X-02` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-RWD01-003-S04 of AC-SEC-RWD01-X-12 passes, and `@owasp A03 AC-SEC-RWD01-X-12` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-003-BE-02 CreateCouponDefinitionDto

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `apps/admin-api/src/dtos/rewards/create-coupon-definition.dto.ts` (new). Test file: `apps/admin-api/src/dtos/rewards/create-coupon-definition.dto.spec.ts`. |
| Classes and methods | CreateCouponDefinitionDto: rules |
| What to do | `rules`:<br>1. name: plain text of 2 to 80 characters (suggested limits from the story); refuse markup.<br>2. type: percent_off, amount_off or free_service; value: percent 1 to 100, amount 1 or more, none for free service.<br>3. validityDays and limit: whole numbers of 1 or more; tier: 1, 2 or 3.<br>4. No dealer id, tenant id or 'valid at' field: owner and scope come from the session; StrictValidationPipe refuses unknown fields. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-RWD01-003. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/apps/admin-api/src/dtos/rewards/create-coupon-definition.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-003-BE-03 ChangeCouponDefinitionDto

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `apps/admin-api/src/dtos/rewards/change-coupon-definition.dto.ts` (new). Test file: `apps/admin-api/src/dtos/rewards/change-coupon-definition.dto.spec.ts`. |
| Classes and methods | ChangeCouponDefinitionDto: rules |
| What to do | `rules`:<br>1. Declare name, value, validityDays, limit and active with the same rules as CreateCouponDefinitionDto; every field is optional but at least one must be present.<br>2. Declare no type, tier or owner field: those cannot change after coupons exist (DefinitionChangePolicy gives the reason).<br>3. Unknown fields are refused by StrictValidationPipe. |
| Depends on | CreateCouponDefinitionDto (ST-RWD01-003-BE-02); DefinitionChangePolicy (ST-RWD01-003-BE-08); StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-RWD01-003. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/apps/admin-api/src/dtos/rewards/change-coupon-definition.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-003-BE-04 CouponDefinitionQueryDto

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `apps/admin-api/src/dtos/rewards/coupon-definition-query.dto.ts` (new). Test file: `apps/admin-api/src/dtos/rewards/coupon-definition-query.dto.spec.ts`. |
| Classes and methods | CouponDefinitionQueryDto: rules |
| What to do | `rules`:<br>1. sort and filter names must be on the list in CouponDefinitionLists (SortFilterWhitelist); any other name is refused 422.<br>2. page: whole number 1 or more; pageSize: whole number 1 to 50 (suggested maximum); larger values are refused, not cut. |
| Depends on | CouponDefinitionLists (ST-RWD01-003-BE-09); SortFilterWhitelist (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-RWD01-003. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/apps/admin-api/src/dtos/rewards/coupon-definition-query.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-003-BE-05 CouponDefinitionTransformer

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `apps/admin-api/src/transformer/coupon-definition.transformer.ts` (new). Test file: `apps/admin-api/src/transformer/coupon-definition.transformer.spec.ts`. |
| Classes and methods | CouponDefinitionTransformer: toBody |
| What to do | `toBody`:<br>1. Return id, name, type, value, validityDays, limit, issuedCount, tier, active and owner (tenant, or the dealer's name).<br>2. Leave out tenant_id and any internal column; pass through ResponseMapper.map. |
| Depends on | ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) |
| Test first | Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. No case id of its own: it carries US-RWD01-003. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/apps/admin-api/src/transformer/coupon-definition.transformer.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-003-BE-06 CouponDefinitionService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `libs/rewards/src/services/coupon-definition.service.ts` (new). Test file: `libs/rewards/src/services/coupon-definition.service.spec.ts`. |
| Classes and methods | CouponDefinitionService: list, create, change, deactivate |
| What to do | **Call RequirePermission, BaseModel, RouteGuard** (LLD-EPIC-PLT-01) for control A01; do not rebuild it.<br>`list`: CouponDefinitionLists.names gives the allowed sort and filter names; SortFilterWhitelist.assertSort and assertFilter refuse any other. Tenant Administrator: all definitions of the tenant; Dealer Administrator: only the own dealer's.<br>`create`:<br>1. Tenant and dealer from the caller (TenantContext, RouteGuard.readCaller), never from the body.<br>2. A Dealer Administrator: DealerCouponSettingPolicy.assertAllowed reads the setting through ProgrammeSettingsReaderPort; off (or missing: read as off) refuses with DealerCouponsOffException (409).<br>3. Validate the fields; a dealer may link a coupon to any tier the tenant allows (P-5).<br>4. Insert with the owner (tenant, or the dealer).<br>5. RewardAuditRecorder.record.<br>`change`:<br>1. The caller must hold the permission rewards.coupons.define (Dealer Staff do not).<br>2. Find the definition through the repository: the tenant filter and, for a dealer caller, the dealer condition apply, so a definition of dealer D2 or tenant B is not found.<br>3. DefinitionChangePolicy.assertSafeChange: value, validity and tier cannot be changed after coupons are issued (the change would alter issued coupons); name, limit upward and active may change.<br>4. Update, audit.<br>`deactivate`: Set active to false; coupons already issued stay valid. A repeat has no second effect (idempotency key on the route). |
| Depends on | DealerCouponSettingPolicy.assertAllowed (ST-RWD01-003-BE-07); CouponDefinitionRepository.insert (ST-RWD01-003-BE-13); RewardAuditRecorder.record (ST-RWD01-011-BE-01); DefinitionChangePolicy.assertSafeChange (ST-RWD01-003-BE-08); CouponDefinitionLists (ST-RWD01-003-BE-09); SortFilterWhitelist (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02); TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); RouteGuard.readCaller (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); ProgrammeSettingsReaderPort (ST-RWD01-003-BE-10); DealerCouponsOffException (ST-RWD01-003-BE-14) |
| Test first | Cases TC-RWD01-003-J01, TC-RWD01-003-J02, TC-RWD01-003-J03, TC-RWD01-003-J04, TC-RWD01-003-J05, TC-RWD01-003-J06, TC-RWD01-003-J07, TC-RWD01-003-S03. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/services/coupon-definition.service.ts` |
| OWASP | A01 · AC-SEC-RWD01-X-03 · It is refused; staff can only check and redeem |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-RWD01-003-J01, TC-RWD01-003-J02, TC-RWD01-003-J03, TC-RWD01-003-J04, TC-RWD01-003-J05, TC-RWD01-003-J06, TC-RWD01-003-J07, TC-RWD01-003-S03). The security test TC-RWD01-003-S03 of AC-SEC-RWD01-X-03 passes, and `@owasp A01 AC-SEC-RWD01-X-03` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-003-BE-07 DealerCouponSettingPolicy

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/rewards/src/policies/dealer-coupon-setting.policy.ts` (new). Test file: `libs/rewards/src/policies/dealer-coupon-setting.policy.spec.ts`. |
| Classes and methods | DealerCouponSettingPolicy: assertAllowed |
| What to do | `assertAllowed`:<br>1. When the caller is a Dealer Administrator read ProgrammeSettingsReaderPort.dealersMayDefineCoupons for the tenant.<br>2. When the answer is off, or the setting is not yet in the programme settings (P-2), throw DealerCouponsOffException (409 with the reason).<br>3. A Tenant Administrator passes without the check. |
| Depends on | ProgrammeSettingsReaderPort.dealersMayDefineCoupons (ST-RWD01-003-BE-10); DealerCouponsOffException (ST-RWD01-003-BE-14) |
| Test first | Unit test: each rule at its limit, one below and one above. No case id of its own: it carries US-RWD01-003. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/policies/dealer-coupon-setting.policy.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-003-BE-08 DefinitionChangePolicy

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/rewards/src/policies/definition-change.policy.ts` (new). Test file: `libs/rewards/src/policies/definition-change.policy.spec.ts`. |
| Classes and methods | DefinitionChangePolicy: assertSafeChange |
| What to do | `assertSafeChange`:<br>1. Read issuedCount of the definition.<br>2. When issuedCount is above 0, accept a change of name, limit (not below issuedCount) and active only; refuse a change of type, value, validityDays or tier with 422 naming the field.<br>3. When nothing has been issued every field of ChangeCouponDefinitionDto may change. |
| Depends on | ChangeCouponDefinitionDto (ST-RWD01-003-BE-03) |
| Test first | Unit test: each rule at its limit, one below and one above. No case id of its own: it carries US-RWD01-003. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/policies/definition-change.policy.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-003-BE-09 CouponDefinitionLists

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/rewards/src/constants/coupon-definition-lists.ts` (new). Test file: `libs/rewards/src/constants/coupon-definition-lists.spec.ts`. |
| Classes and methods | CouponDefinitionLists: names |
| What to do | **Call SortFilterWhitelist** (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02) for control A03; do not rebuild it.<br>`names`:<br>1. Sort names: name, type, tier, createdAt; filter names: type, tier, active, owner (suggested list).<br>2. Export them as the arrays SortFilterWhitelist.assertSort and assertFilter check against. |
| Depends on | SortFilterWhitelist.assertSort (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02) |
| Test first | Cases TC-RWD01-003-S05. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/constants/coupon-definition-lists.ts` |
| OWASP | A03 · AC-SEC-RWD01-X-13 · It is refused |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-RWD01-003-S05). The security test TC-RWD01-003-S05 of AC-SEC-RWD01-X-13 passes, and `@owasp A03 AC-SEC-RWD01-X-13` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-003-BE-10 ProgrammeSettingsReaderPort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/rewards/src/ports/programme-settings-reader.port.ts` (new). Test file: `libs/rewards/src/ports/programme-settings-reader.port.spec.ts`. |
| Classes and methods | ProgrammeSettingsReaderPort: dealersMayDefineCoupons |
| What to do | 1. Input: tenantId. Answer: true or false for the setting 'dealers may define coupons'.<br>2. Until the setting exists in the programme settings (P-2) the answer is false. |
| Depends on | none (can start at once) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-RWD01-003. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/ports/programme-settings-reader.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-003-BE-11 InMemoryProgrammeSettingsReader

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/rewards/src/ports/programme-settings-reader.fakes.ts` (new). Test file: `libs/rewards/src/ports/programme-settings-reader.fakes.spec.ts`. |
| Classes and methods | InMemoryProgrammeSettingsReader: seed, dealersMayDefineCoupons |
| What to do | `seed`: Fill the stand-in with the values a test wants (tenant, dealer, customer ...).<br>`dealersMayDefineCoupons`:<br>1. Keep everything in memory: answer from the values given to seed(); a call for something never seeded gets the same 'nothing found' answer as the real class, not an error.<br>2. Never read or write a file, a table or the network; failNext, where the class has it, makes the next call fail once. |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-RWD01-003. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/ports/programme-settings-reader.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-003-BE-12 CouponDefinitionModel

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/rewards/src/models/coupon-definition.model.ts` (new). Test file: `libs/rewards/src/models/coupon-definition.model.spec.ts`. |
| Classes and methods | CouponDefinitionModel: (table coupon_definition, extends BaseModel) |
| What to do | 1. Table coupon_definition: id, tenant_id, dealer_id (empty for the tenant), name, type, value, validity_days, issue_limit, issued_count, tier, active<br>2. Rule: Dealer column makes the dealer filter apply |
| Depends on | none (can start at once) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-RWD01-003. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/models/coupon-definition.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-003-BE-13 CouponDefinitionRepository

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `libs/rewards/src/repositories/coupon-definition/contract.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `libs/rewards/src/repositories/coupon-definition/contract.spec.ts`. |
| Classes and methods | CouponDefinitionRepository: list, find, insert, update, findForUpdate, incrementIssued |
| What to do | `list`:<br>1. List rows of table coupon_definition for the tenant (and the dealer where the caller is a dealer); sort and filter names are checked against the whitelist before they reach the query; return one page and the total.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, dealer_id (empty for the tenant), name, type, value, validity_days, issue_limit, issued_count, tier, active<br>`find`:<br>1. Read table coupon_definition by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, dealer_id (empty for the tenant), name, type, value, validity_days, issue_limit, issued_count, tier, active<br>`insert`:<br>1. Insert the row of table coupon_definition in one statement; tenant_id comes from TenantContext, never from the caller; return the stored row.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, dealer_id (empty for the tenant), name, type, value, validity_days, issue_limit, issued_count, tier, active<br>`update`:<br>1. Change table coupon_definition with one conditional update (the WHERE clause holds the expected state), so that two callers at the same moment cannot both win; say how many rows changed.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, dealer_id (empty for the tenant), name, type, value, validity_days, issue_limit, issued_count, tier, active<br>`findForUpdate`:<br>1. Read the row of table coupon_definition by id with a row lock (SELECT ... FOR UPDATE) inside the caller's transaction, so that a second caller waits; the tenant filter stays on; return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, dealer_id (empty for the tenant), name, type, value, validity_days, issue_limit, issued_count, tier, active<br>`incrementIssued`:<br>1. Raise the counter of table coupon_definition by one with one conditional update (the WHERE clause holds the limit not yet reached), so that two callers at the same moment cannot pass the limit.<br>2. Say how many rows changed; 0 means the limit was used up.<br>3. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, dealer_id (empty for the tenant), name, type, value, validity_days, issue_limit, issued_count, tier, active |
| Depends on | BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-RWD01-003. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/repositories/coupon-definition/contract.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-003-BE-14 DealerCouponsOffException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/rewards/src/errors/dealer-coupons-off.exception.ts` (new). Test file: `libs/rewards/src/errors/dealer-coupons-off.exception.spec.ts`. |
| Classes and methods | DealerCouponsOffException: toBody |
| What to do | `toBody`:<br>1. Raised when: Setting is off. What the caller gets: 409 with the reason.<br>2. Carry a stable error code and a safe message; no name, number or code value in the message (the platform error filter builds the body). |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-RWD01-003. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/errors/dealer-coupons-off.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-003-BE-15 CreateCouponDefinitionMigration

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `migrations/20261230_create_coupon_definition.ts` (new). |
| Classes and methods | CreateCouponDefinitionMigration: up, down |
| What to do | `up`: Create table coupon_definition_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>`down`: Drop coupon_definition_model in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-RWD01-003. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/migrations/20261230_create_coupon_definition.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-RWD01-003-BE-01 | AC-US-RWD01-003-01, AC-US-RWD01-003-02, AC-US-RWD01-003-03, AC-US-RWD01-003-04, {blue}AC-US-RWD01-003-05, AC-US-RWD01-003-06, AC-US-RWD01-003-07, AC-US-RWD01-003-08, AC-US-RWD01-003-09, AC-US-RWD01-003-11 | TC-RWD01-003-P01, TC-RWD01-003-P02, TC-RWD01-003-P03, TC-RWD01-003-P04, TC-RWD01-003-P05, TC-RWD01-003-P06, TC-RWD01-003-P07, TC-RWD01-003-S01, TC-RWD01-003-S02, TC-RWD01-003-S04, TC-RWD01-003-C04, TC-RWD01-003-C05, TC-RWD01-003-C06, TC-RWD01-003-C07 | `apps/admin-api/src/controllers/rewards/coupon-definition.controller.ts` | section 6, slice 3 |
| ST-RWD01-003-BE-02 | - | - | `apps/admin-api/src/dtos/rewards/create-coupon-definition.dto.ts` | section 6, slice 3 |
| ST-RWD01-003-BE-03 | - | - | `apps/admin-api/src/dtos/rewards/change-coupon-definition.dto.ts` | section 6, slice 3 |
| ST-RWD01-003-BE-04 | - | - | `apps/admin-api/src/dtos/rewards/coupon-definition-query.dto.ts` | section 6, slice 3 |
| ST-RWD01-003-BE-05 | - | - | `apps/admin-api/src/transformer/coupon-definition.transformer.ts` | section 6, slice 3 |
| ST-RWD01-003-BE-06 | AC-US-RWD01-003-01, AC-US-RWD01-003-02, AC-US-RWD01-003-03, AC-US-RWD01-003-04, {blue}AC-US-RWD01-003-05, AC-US-RWD01-003-06, AC-US-RWD01-003-07, AC-US-RWD01-003-10 | TC-RWD01-003-J01, TC-RWD01-003-J02, TC-RWD01-003-J03, TC-RWD01-003-J04, TC-RWD01-003-J05, TC-RWD01-003-J06, TC-RWD01-003-J07, TC-RWD01-003-S03 | `libs/rewards/src/services/coupon-definition.service.ts` | section 6, slice 3 |
| ST-RWD01-003-BE-07 | - | - | `libs/rewards/src/policies/dealer-coupon-setting.policy.ts` | section 6, slice 3 |
| ST-RWD01-003-BE-08 | - | - | `libs/rewards/src/policies/definition-change.policy.ts` | section 6, slice 3 |
| ST-RWD01-003-BE-09 | AC-US-RWD01-003-12 | TC-RWD01-003-S05 | `libs/rewards/src/constants/coupon-definition-lists.ts` | section 6, slice 3 |
| ST-RWD01-003-BE-10 | - | - | `libs/rewards/src/ports/programme-settings-reader.port.ts` | section 6, slice 3 |
| ST-RWD01-003-BE-11 | - | - | `libs/rewards/src/ports/programme-settings-reader.fakes.ts` | section 6, slice 3 |
| ST-RWD01-003-BE-12 | - | - | `libs/rewards/src/models/coupon-definition.model.ts` | section 6, slice 3 |
| ST-RWD01-003-BE-13 | - | - | `libs/rewards/src/repositories/coupon-definition/contract.ts` | section 6, slice 3 |
| ST-RWD01-003-BE-14 | - | - | `libs/rewards/src/errors/dealer-coupons-off.exception.ts` | section 6, slice 3 |
| ST-RWD01-003-BE-15 | - | - | `migrations/20261230_create_coupon_definition.ts` | section 6, slice 3 |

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
| TBD-RWD01-04 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md, the story and the pseudo-code. |
