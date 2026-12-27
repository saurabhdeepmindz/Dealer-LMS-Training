# Sub-tasks · US-TNT01-001 Platform administrator lists all tenants with their state (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-TNT01-001** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-TNT01-001 Platform administrator lists all tenants with their state (phase 1) |
| Epic | EPIC-TNT-01 (Tenant onboarding and lifecycle) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md, slice 1; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 9 |
| Acceptance criteria | 5 (3 security) |
| Contracts | API-PLT-01 |
| Items decided later (TBD) | TBD-TNT01-02 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-TNT01-001-01 | AC-TNT01-42-01 | Given a Platform Administrator, when they call API-PLT-01, then it returns every tenant with name, short code, programme, number of dealers, number of customers and state (Active, Suspended or Offboarded). | TC-TNT01-001-J01 | TC-TNT01-001-P01 | ST-TNT01-001-BE-01, ST-TNT01-001-BE-04 |
| AC-US-TNT01-001-02 | AC-TNT01-42-03 | Given a search text or a state filter, when it is sent to API-PLT-01, then only matching tenants are returned, sorted by a name on the allowed list. | TC-TNT01-001-J02 | TC-TNT01-001-P02 | ST-TNT01-001-BE-01, ST-TNT01-001-BE-04 |
| AC-US-TNT01-001-03 | AC-SEC-TNT01-42-01 | Given a Tenant Administrator, Content Owner or customer token, when API-PLT-01 is called, then it is refused and a security-log entry is written. | TC-TNT01-001-S01 (security) | - | ST-TNT01-001-BE-01 |
| AC-US-TNT01-001-04 | AC-SEC-TNT01-42-03 | Given a sort or filter name that is not on the list, when it is sent to API-PLT-01, then it is refused; and given a page size beyond the limit, it is limited. | TC-TNT01-001-S02 (security) | - | ST-TNT01-001-BE-02, ST-TNT01-001-BE-04, ST-TNT01-001-BE-07 |
| AC-US-TNT01-001-05 | AC-SEC-TNT01-42-04 | Given hostile strings in the search box, when they are sent, then they are treated as plain text. | TC-TNT01-001-S03 (security) | - | ST-TNT01-001-BE-02, ST-TNT01-001-BE-04 |

| Contract | Contract check | Card |
|---|---|---|
| API-PLT-01 | TC-TNT01-001-C01 | ST-TNT01-001-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| BaseModel | ST-PLT01-001-BE-10 | ST-TNT01-001-BE-07 |
| RequestLimitsPolicy | ST-PLT01-007-BE-03 | ST-TNT01-001-BE-04 |
| ResponseMapper | ST-PLT01-011-BE-04 | ST-TNT01-001-BE-03 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-TNT01-001-BE-01 |
| SearchTerm | ST-PLT01-002-BE-05 | ST-TNT01-001-BE-04 |
| SortFilterWhitelist | ST-PLT01-002-BE-02 | ST-TNT01-001-BE-04 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-TNT01-001-BE-02 |
| TenantContext | ST-PLT01-001-BE-09 | ST-TNT01-001-BE-07 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-TNT01-001-BE-09 |

## 4. Work order (test first)

Start with card ST-TNT01-001-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-TNT01-001-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-TNT01-001-BE-09 | supporting unit test | CreateTenantMigration: up, down |
| 2 | ST-TNT01-001-BE-08 | supporting unit test | Tenant: (model, platform-owned) |
| 3 | ST-TNT01-001-BE-05 | supporting unit test | TenantFootprintPort: countsFor |
| 4 | ST-TNT01-001-BE-06 | supporting unit test | InMemoryTenantFootprint: countsFor, seed |
| 5 | ST-TNT01-001-BE-07 | TC-TNT01-001-S02 | TenantRepository: findById, findByCodeIgnoringCase, page, countByState, insert, setState |
| 6 | ST-TNT01-001-BE-04 | TC-TNT01-001-J01, TC-TNT01-001-J02, TC-TNT01-001-S02, TC-TNT01-001-S03 | TenantQueryService: list, tiles |
| 7 | ST-TNT01-001-BE-02 | TC-TNT01-001-S02, TC-TNT01-001-S03 | TenantListQueryDto: (query class: page, sort, filter, search; result class) |
| 8 | ST-TNT01-001-BE-03 | supporting unit test | TenantListTransformer: toPage |
| 9 | ST-TNT01-001-BE-01 | TC-TNT01-001-P01, TC-TNT01-001-P02, TC-TNT01-001-S01, TC-TNT01-001-C01 | TenantListController: list |

## 5. The sub-tasks

### ST-TNT01-001-BE-01 TenantListController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/admin-api/src/controllers/tenants/tenant-list.controller.ts` (new). Test file: `backend/apps/admin-api/src/controllers/tenants/tenant-list.controller.spec.ts`. |
| Classes and methods | TenantListController: list |
| What to do | **Call RouteGuard, RequirePermission** (LLD-EPIC-PLT-01) for control A01; do not rebuild it.<br>`list`: Permission platform.tenants.read: only a Platform Administrator passes RouteGuard; a Tenant Administrator, Content Owner or customer token is refused and logged. One call to the service.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); Tenant (ST-TNT01-001-BE-08); TenantListQueryDto (ST-TNT01-001-BE-02); TenantListTransformer (ST-TNT01-001-BE-03) |
| Test first | Cases TC-TNT01-001-C01, TC-TNT01-001-P01, TC-TNT01-001-P02, TC-TNT01-001-S01. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/apps/admin-api/src/controllers/tenants/tenant-list.controller.ts` |
| OWASP | A01 · AC-SEC-TNT01-42-01 · Only a Platform Administrator may list, suspend or offboard tenants; others are refused and logged |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT01-001-C01, TC-TNT01-001-P01, TC-TNT01-001-P02, TC-TNT01-001-S01). The security test TC-TNT01-001-S01 of AC-SEC-TNT01-42-01 passes, and `@owasp A01 AC-SEC-TNT01-42-01` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-001-BE-02 TenantListQueryDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/dtos/tenants/tenant-list-query.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/tenants/tenant-list-query.dto.spec.ts`. |
| Classes and methods | TenantListQueryDto: (query class: page, sort, filter, search; result class) |
| What to do | 1. LLD says: (query class: page, sort, filter, search; result class)<br>2. The fields of API-PLT-01 (name, type, required, rule):<br>3. field search (query) : string up to 80 : required no : Tenant name, code or programme; plain text<br>4. field state (query) : active / suspended / offboarded : required no : On the allowed list only<br>5. field sort (query) : name / code / state / dealers / customers : required no : On the allowed list only<br>6. field limit (query) : integer 1 to 100 : required no : Default 20 (suggested)<br>7. field cursor (query) : string : required no : From the last page<br>8. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | Tenant (ST-TNT01-001-BE-08); StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Cases TC-TNT01-001-S02, TC-TNT01-001-S03. Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/apps/admin-api/src/dtos/tenants/tenant-list-query.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT01-001-S02, TC-TNT01-001-S03). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-001-BE-03 TenantListTransformer

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/apps/admin-api/src/transformer/tenant-list.transformer.ts` (new). Test file: `backend/apps/admin-api/src/transformer/tenant-list.transformer.spec.ts`. |
| Classes and methods | TenantListTransformer: toPage |
| What to do | `toPage`:<br>1. Return only what the contract answers: 200 {data:[{tenantId, name, code, programmeName, dealers, customers, state}], meta:{total, nextCursor, counts:{active, suspended, offboarded, customersAcrossTenants}}} (suggested shape; the counts are open point P-9)<br>2. Leave out every secret and every personal field (ResponseMapper rules); no stored value is copied as it is. |
| Depends on | ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) |
| Test first | Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. No case id of its own: it carries US-TNT01-001. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/apps/admin-api/src/transformer/tenant-list.transformer.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-001-BE-04 TenantQueryService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/tenants/src/services/tenant-query.service.ts` (new). Test file: `backend/libs/tenants/src/services/tenant-query.service.spec.ts`. |
| Classes and methods | TenantQueryService: list, tiles |
| What to do | **Call SortFilterWhitelist, RequestLimitsPolicy** (LLD-EPIC-PLT-01) for control A03; do not rebuild it.<br>**Call SearchTerm** (LLD-EPIC-PLT-01, ST-PLT01-002-BE-05) for control A03; do not rebuild it.<br>`list`:<br>1. SortFilterWhitelist.assertSort and assertFilter; RequestLimitsPolicy.assertWithin(pageSize): an unknown name is refused, a page beyond the limit is limited.<br>2. The search text goes through SearchTerm.toLikePattern so hostile text is plain text.<br>3. TenantRepository.page with the state filter and sort.<br>4. TenantFootprintPort.countsFor the page; TenantRepository.countByState for the tiles.<br>5. Return the page with the cursor.<br>`tiles`: TenantRepository.countByState for Active, Suspended, Offboarded and TenantFootprintPort.countsFor the customers across tenants; numbers only (TBD-TNT01-02: the tiles come from the list answer). |
| Depends on | SortFilterWhitelist.assertSort (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02); SearchTerm.toLikePattern (LLD-EPIC-PLT-01, ST-PLT01-002-BE-05); RequestLimitsPolicy.assertWithin (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03); TenantRepository.page (ST-TNT01-001-BE-07); TenantFootprintPort.countsFor (ST-TNT01-001-BE-05) |
| Test first | Cases TC-TNT01-001-J01, TC-TNT01-001-J02, TC-TNT01-001-S02, TC-TNT01-001-S03. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/libs/tenants/src/services/tenant-query.service.ts` |
| OWASP | A03 · AC-SEC-TNT01-42-03; AC-SEC-TNT01-42-04 · A sort or filter name not on the list is refused; a page above the limit is limited; Hostile text in the search box is treated as plain text |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT01-001-J01, TC-TNT01-001-J02, TC-TNT01-001-S02, TC-TNT01-001-S03). The security test TC-TNT01-001-S02 of AC-SEC-TNT01-42-03 passes, and `@owasp A03 AC-SEC-TNT01-42-03` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-TNT01-001-S03 of AC-SEC-TNT01-42-04 passes, and `@owasp A03 AC-SEC-TNT01-42-04` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-001-BE-05 TenantFootprintPort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/tenants/src/ports/tenant-footprint.port.ts` (new). Test file: `backend/libs/tenants/src/ports/tenant-footprint.port.spec.ts`. |
| Classes and methods | TenantFootprintPort: countsFor |
| What to do | Contract of countsFor: input, answer and refusals as in the register of LLD section 3 (Dealer and customer counts per tenant; dealer counts come from DealerRepository.countByStatus (LLD-EPIC-TEN-02, ST-TEN02-001-BE-04); no customer count exists yet in LLD-EPIC-CUS-01 (point P-11); platform-scope read.). |
| Depends on | none (can start at once) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-TNT01-001. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/libs/tenants/src/ports/tenant-footprint.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-001-BE-06 InMemoryTenantFootprint

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/tenants/src/ports/tenant-footprint.fakes.ts` (new). Test file: `backend/libs/tenants/src/ports/tenant-footprint.fakes.spec.ts`. |
| Classes and methods | InMemoryTenantFootprint: countsFor, seed |
| What to do | `countsFor`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`seed`: Fill the stand-in with the values a test wants (tenant, dealer, look ...). |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-TNT01-001. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/libs/tenants/src/ports/tenant-footprint.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-001-BE-07 TenantRepository

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/tenants/src/repositories/tenant/contract.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/tenants/src/repositories/tenant/contract.spec.ts`. |
| Classes and methods | TenantRepository: findById, findByCodeIgnoringCase, page, countByState, insert, setState |
| What to do | `findById`:<br>1. Read table tenant by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, name, short_code (unique ignoring case), region, default_language, programme_name, state (Active, Suspended, Offboarded), created_at, created_by<br>`findByCodeIgnoringCase`:<br>1. Read table tenant by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, name, short_code (unique ignoring case), region, default_language, programme_name, state (Active, Suspended, Offboarded), created_at, created_by<br>`page`:<br>1. Query table tenant through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, name, short_code (unique ignoring case), region, default_language, programme_name, state (Active, Suspended, Offboarded), created_at, created_by<br>`countByState`:<br>1. Query table tenant through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, name, short_code (unique ignoring case), region, default_language, programme_name, state (Active, Suspended, Offboarded), created_at, created_by<br>`insert`:<br>1. Insert the row(s) for table tenant; tenant_id comes from TenantContext, never from the caller; return the stored row.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, name, short_code (unique ignoring case), region, default_language, programme_name, state (Active, Suspended, Offboarded), created_at, created_by<br>`setState`:<br>1. Change table tenant with one conditional update (the WHERE clause holds the expected state), so that two callers at the same moment cannot both win; say how many rows changed.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, name, short_code (unique ignoring case), region, default_language, programme_name, state (Active, Suspended, Offboarded), created_at, created_by |
| Depends on | BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); Tenant (ST-TNT01-001-BE-08) |
| Test first | Cases TC-TNT01-001-S02. Integration test on the test database: each method with two tenants; the other tenant's rows never appear. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/libs/tenants/src/repositories/tenant/contract.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT01-001-S02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-001-BE-08 Tenant

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/tenants/src/models/tenant.model.ts` (new). Test file: `backend/libs/tenants/src/models/tenant.model.spec.ts`. |
| Classes and methods | Tenant: (model, platform-owned) |
| What to do | 1. LLD says: (model, platform-owned)<br>2. Table tenant: id, name, short_code (unique ignoring case), region, default_language, programme_name, state (Active, Suspended, Offboarded), created_at, created_by<br>3. Rule: No tenant_id; short code letters only, 3 to 6 |
| Depends on | none (can start at once) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-TNT01-001. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/libs/tenants/src/models/tenant.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-001-BE-09 CreateTenantMigration

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/migrations/YYYYMMDDHHmm_create_tenant.ts` (new). |
| Classes and methods | CreateTenantMigration: up, down |
| What to do | `up`:<br>1. Create table tenant with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>2. Columns of tenant: id, name, short_code (unique ignoring case), region, default_language, programme_name, state (Active, Suspended, Offboarded), created_at, created_by<br>`down`: Drop tenant in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-TNT01-001. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_tenant.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-TNT01-001-BE-01 | AC-US-TNT01-001-01, AC-US-TNT01-001-02, AC-US-TNT01-001-03 | TC-TNT01-001-P01, TC-TNT01-001-P02, TC-TNT01-001-S01, TC-TNT01-001-C01 | `backend/apps/admin-api/src/controllers/tenants/tenant-list.controller.ts` | section 6, slice 1 |
| ST-TNT01-001-BE-02 | AC-US-TNT01-001-04, AC-US-TNT01-001-05 | TC-TNT01-001-S02, TC-TNT01-001-S03 | `backend/apps/admin-api/src/dtos/tenants/tenant-list-query.dto.ts` | section 6, slice 1 |
| ST-TNT01-001-BE-03 | - | - | `backend/apps/admin-api/src/transformer/tenant-list.transformer.ts` | section 6, slice 1 |
| ST-TNT01-001-BE-04 | AC-US-TNT01-001-01, AC-US-TNT01-001-02, AC-US-TNT01-001-04, AC-US-TNT01-001-05 | TC-TNT01-001-J01, TC-TNT01-001-J02, TC-TNT01-001-S02, TC-TNT01-001-S03 | `backend/libs/tenants/src/services/tenant-query.service.ts` | section 6, slice 1 |
| ST-TNT01-001-BE-05 | - | - | `backend/libs/tenants/src/ports/tenant-footprint.port.ts` | section 6, slice 1 |
| ST-TNT01-001-BE-06 | - | - | `backend/libs/tenants/src/ports/tenant-footprint.fakes.ts` | section 6, slice 1 |
| ST-TNT01-001-BE-07 | AC-US-TNT01-001-04 | TC-TNT01-001-S02 | `backend/libs/tenants/src/repositories/tenant/contract.ts` | section 6, slice 1 |
| ST-TNT01-001-BE-08 | - | - | `backend/libs/tenants/src/models/tenant.model.ts` | section 6, slice 1 |
| ST-TNT01-001-BE-09 | - | - | `backend/migrations/YYYYMMDDHHmm_create_tenant.ts` | section 6, slice 1 |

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
| TBD-TNT01-02 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md, the story and the pseudo-code. |
