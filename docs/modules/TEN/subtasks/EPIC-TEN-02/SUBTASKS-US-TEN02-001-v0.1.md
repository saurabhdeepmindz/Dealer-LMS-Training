# Sub-tasks · US-TEN02-001 Platform lists and filters the dealers of one tenant (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-TEN02-001** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-TEN02-001 Platform lists and filters the dealers of one tenant (phase 1) |
| Epic | EPIC-TEN-02 (Dealers, QR codes and access channels) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-TEN-02-dealers-qr-channels-v0.1.md, slice 1; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 15 |
| Acceptance criteria | 12 (7 security) |
| Contracts | API-NET-01 |
| Items decided later (TBD) | TBD-TEN02-01 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-TEN02-001-01 | AC-TEN02-35-01 | Given a signed-in Tenant Administrator, when the dealer list is requested (API-NET-01), then the answer lists only dealers of the own tenant, each with name, city, dealer code, group, number of customers registered and status Active or Inactive. | TC-TEN02-001-J01 | TC-TEN02-001-P01 | ST-TEN02-001-BE-09, ST-TEN02-001-BE-13 |
| AC-US-TEN02-001-02 | AC-TEN02-35-02 | Given dealers of two tenants, when a Tenant Administrator of one tenant asks for the list or for any one dealer by id (API-NET-01, API-NET-03, API-NET-06), then no dealer of the other tenant is returned and an id of the other tenant answers as not found. | TC-TEN02-001-J02 | TC-TEN02-001-P02 | ST-TEN02-001-BE-09, ST-TEN02-001-BE-13 |
| AC-US-TEN02-001-03 | AC-TEN02-35-03 | Given a request with search text, city, group or status (API-NET-01), when it is sent, then only dealers whose name, city or code match the text and that fit the chosen city, group and statusare returned. | TC-TEN02-001-J03 | TC-TEN02-001-P03 | ST-TEN02-001-BE-09, ST-TEN02-001-BE-13 |
| AC-US-TEN02-001-04 | AC-TEN02-35-04 | Given the pilot has 25 dealers in groups large, small and control, when the list is filtered by group (API-NET-01), then each group returns its own dealers so that reports can compare pilot and control groups. | TC-TEN02-001-J04 | TC-TEN02-001-P04 | ST-TEN02-001-BE-09, ST-TEN02-001-BE-13 |
| AC-US-TEN02-001-05 | AC-TEN02-35-05 | Given a search that matches no dealer, when the list is requested, then the answer is an empty list with a total of zero and no error. | TC-TEN02-001-J05 | TC-TEN02-001-P05 | ST-TEN02-001-BE-09, ST-TEN02-001-BE-13 |
| AC-US-TEN02-001-06 | AC-SEC-TEN02-35-01 | Given a caller who is not a Tenant Administrator of the tenant (for example a Content Owner, a customer or no token), when any dealer operation API-NET-01 to API-NET-07 is called directly, then it is refused with the standard error and a security-log entry is written. | TC-TEN02-001-S01 (security) | - | ST-TEN02-001-BE-13 |
| AC-US-TEN02-001-07 | AC-SEC-TEN02-35-02 | Given a dealer id or a dealer code of another tenant, when it is used in API-NET-03 to API-NET-06, then the dealer is neither returned nor changed. | TC-TEN02-001-S02 (security) | - | ST-TEN02-001-BE-04 |
| AC-US-TEN02-001-08 | AC-SEC-TEN02-35-03 | Given the tenant comes from the signed token, when a request body or address carries a different tenant id, then it is ignored. | TC-TEN02-001-S03 (security) | - | ST-TEN02-001-BE-09 |
| AC-US-TEN02-001-09 | AC-SEC-TEN02-35-04 | Given a dealer name, city, code, search text or group with quote, comment or markup characters, when it is saved or searched, then it is treated as plain text, no query changes, and the page shows it as text. | TC-TEN02-001-S04 (security) | - | ST-TEN02-001-BE-10 |
| AC-US-TEN02-001-10 | AC-SEC-TEN02-35-05 | Given a sort or filter name that is not on the list (city, group, status), when the list is requested, then it is refused. | TC-TEN02-001-S05 (security) | - | ST-TEN02-001-BE-07 |
| AC-US-TEN02-001-11 | AC-SEC-TEN02-35-06 | Given a request above the page size or the rate limit, when the list is asked for, then it is refused or limited with the standard error. | TC-TEN02-001-S06 (security) | - | ST-TEN02-001-BE-09 |
| AC-US-TEN02-001-12 | AC-SEC-TEN02-35-12 | Given the customer count and city shown in the list, when the response is read, then it holds no customer name or mobile number. | TC-TEN02-001-S07 (security) | - | ST-TEN02-001-BE-12 |

| Contract | Contract check | Card |
|---|---|---|
| API-NET-01 | TC-TEN02-001-C01 | ST-TEN02-001-BE-13 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AccessDeniedException | ST-PLT01-001-BE-15 | ST-TEN02-001-BE-04 |
| BaseModel | ST-PLT01-001-BE-10 | ST-TEN02-001-BE-02, ST-TEN02-001-BE-04, ST-TEN02-001-BE-09 |
| MaskedLogger | ST-PLT01-011-BE-03 | ST-TEN02-001-BE-09 |
| RbacMatrix | ST-PLT01-001-BE-17 | ST-TEN02-001-IN-01 |
| RequestLimitsPolicy | ST-PLT01-007-BE-03 | ST-TEN02-001-BE-09 |
| RequirePermission | ST-PLT01-001-BE-06 | ST-TEN02-001-BE-13 |
| ResponseMapper | ST-PLT01-011-BE-04 | ST-TEN02-001-BE-12 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-TEN02-001-BE-13 |
| RouteInventory | ST-PLT01-001-BE-16 | ST-TEN02-001-IN-01 |
| SearchTerm | ST-PLT01-002-BE-05 | ST-TEN02-001-BE-09 |
| SecurityEventEmitter | ST-PLT01-013-BE-01 | ST-TEN02-001-BE-09 |
| SortFilterWhitelist | ST-PLT01-002-BE-02 | ST-TEN02-001-BE-07, ST-TEN02-001-BE-09 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-TEN02-001-BE-10, ST-TEN02-001-BE-11, ST-TEN02-001-BE-13 |
| TenancyProbe | ST-PLT01-001-BE-18 | ST-TEN02-001-IN-01, ST-TEN02-001-IN-02 |
| TenantContext | ST-PLT01-001-BE-09 | ST-TEN02-001-BE-04, ST-TEN02-001-BE-13 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-TEN02-001-BE-01 |

## 4. Work order (test first)

Start with card ST-TEN02-001-BE-13: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-TEN02-001-BE-13 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-TEN02-001-BE-01 | supporting unit test | CreateDealerMigration: up, down |
| 2 | ST-TEN02-001-BE-02 | supporting unit test | DealerModel: (table model) |
| 3 | ST-TEN02-001-BE-05 | supporting unit test | CustomerCountPort: countByDealer |
| 4 | ST-TEN02-001-BE-06 | supporting unit test | InMemoryCustomerCount: countByDealer, seed |
| 5 | ST-TEN02-001-BE-08 | supporting unit test | DealerGroupPolicy: assertGroup, groupsOf |
| 6 | ST-TEN02-001-BE-04 | TC-TEN02-001-S02 | DealerRepository: findPage, findById, findByCode, insert, update, setStatus, countByStatus |
| 7 | ST-TEN02-001-BE-03 | supporting unit test | DealerStatus: (enum: active, inactive) |
| 8 | ST-TEN02-001-BE-07 | TC-TEN02-001-S05 | DealerListFields: sortNames, filterNames |
| 9 | ST-TEN02-001-BE-09 | TC-TEN02-001-J01, TC-TEN02-001-J02, TC-TEN02-001-J03, TC-TEN02-001-J04, TC-TEN02-001-J05, TC-TEN02-001-S03, TC-TEN02-001-S06 | DealerListService: list |
| 10 | ST-TEN02-001-BE-10 | TC-TEN02-001-S04 | DealerListQueryDto: schema |
| 11 | ST-TEN02-001-BE-11 | supporting unit test | DealerListItemDto: (response shape) |
| 12 | ST-TEN02-001-BE-12 | TC-TEN02-001-S07 | DealerListTransformer: toItem, toPage |
| 13 | ST-TEN02-001-BE-13 | TC-TEN02-001-P01, TC-TEN02-001-P02, TC-TEN02-001-P03, TC-TEN02-001-P04, TC-TEN02-001-P05, TC-TEN02-001-S01, TC-TEN02-001-C01 | DealerListController: list |
| 14 | ST-TEN02-001-IN-01 | supporting unit test | DealerRbacEntries: register |
| 15 | ST-TEN02-001-IN-02 | supporting unit test | DealerProbeEntries: register |

## 5. The sub-tasks

### ST-TEN02-001-BE-01 CreateDealerMigration

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/migrations/YYYYMMDDHHmm_create_dealer.ts` (new). |
| Classes and methods | CreateDealerMigration: up, down |
| What to do | `up`: Create table dealer_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>`down`: Drop dealer_model in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-TEN02-001. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_dealer.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-001-BE-02 DealerModel

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/dealers/src/models/dealer.model.ts` (new). Test file: `backend/libs/dealers/src/models/dealer.model.spec.ts`. |
| Classes and methods | DealerModel: (table model) |
| What to do | 1. LLD says: (table model)<br>2. Describe the record of this class; extend BaseModel so that every read goes through forTenant. |
| Depends on | BaseModel (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-TEN02-001. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/libs/dealers/src/models/dealer.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-001-BE-03 DealerStatus

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/dealers/src/enums/dealer-status.enum.ts` (new). Test file: `backend/libs/dealers/src/enums/dealer-status.enum.spec.ts`. |
| Classes and methods | DealerStatus: (enum: active, inactive) |
| What to do | 1. LLD says: (enum: active, inactive)<br>2. Per the LLD slice 1: (enum: active, inactive) |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-TEN02-001. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/libs/dealers/src/enums/dealer-status.enum.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-001-BE-04 DealerRepository

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/dealers/src/repositories/dealer/` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/dealers/src/repositories/dealer/.spec.ts`. |
| Classes and methods | DealerRepository: findPage, findById, findByCode, insert, update, setStatus, countByStatus |
| What to do | **Call BaseModel.forTenant** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) for control A01; do not rebuild it.<br>`findPage`:<br>1. Read table dealer by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, name, city, code, group, type, manager_name, manager_email, status (active or inactive), created and updated times<br>`findById`: Read through the tenant filter; a record of another tenant gives not found, never forbidden (AccessDeniedException is mapped to 404 at record level); one query, no join to customers<br>`findByCode`:<br>1. Read table dealer by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, name, city, code, group, type, manager_name, manager_email, status (active or inactive), created and updated times<br>`insert`:<br>1. Insert the row(s) for table dealer; tenant_id comes from TenantContext, never from the caller; return the stored row.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, name, city, code, group, type, manager_name, manager_email, status (active or inactive), created and updated times<br>`update`:<br>1. Query table dealer through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, name, city, code, group, type, manager_name, manager_email, status (active or inactive), created and updated times<br>`setStatus`:<br>1. Change table dealer with one conditional update (the WHERE clause holds the expected state), so that two callers at the same moment cannot both win; say how many rows changed.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, name, city, code, group, type, manager_name, manager_email, status (active or inactive), created and updated times<br>`countByStatus`:<br>1. Query table dealer through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, name, city, code, group, type, manager_name, manager_email, status (active or inactive), created and updated times |
| Depends on | BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); AccessDeniedException (LLD-EPIC-PLT-01, ST-PLT01-001-BE-15); TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09) |
| Test first | Cases TC-TEN02-001-S02. Integration test on the test database: each method with two tenants; the other tenant's rows never appear. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/libs/dealers/src/repositories/dealer/` |
| OWASP | A01 · AC-SEC-TEN02-35-02 · A dealer id or code of another tenant is neither returned nor changed (answered as not found) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN02-001-S02). The security test TC-TEN02-001-S02 of AC-SEC-TEN02-35-02 passes, and `@owasp A01 AC-SEC-TEN02-35-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-001-BE-05 CustomerCountPort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/dealers/src/ports/customer-count.port.ts` (new). Test file: `backend/libs/dealers/src/ports/customer-count.port.spec.ts`. |
| Classes and methods | CustomerCountPort: countByDealer |
| What to do | Contract of countByDealer: input, answer and refusals as in the register of LLD section 3 (Implemented by the customer library: countByDealer(dealerIds) returns a number per dealer, nothing else.). |
| Depends on | none (can start at once) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-TEN02-001. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/libs/dealers/src/ports/customer-count.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-001-BE-06 InMemoryCustomerCount

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/dealers/src/ports/in-memory-customer-count.fakes.ts` (new). Test file: `backend/libs/dealers/src/ports/in-memory-customer-count.fakes.spec.ts`. |
| Classes and methods | InMemoryCustomerCount: countByDealer, seed |
| What to do | `countByDealer`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`seed`: Fill the stand-in with the values a test wants (tenant, dealer, look ...). |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-TEN02-001. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/libs/dealers/src/ports/in-memory-customer-count.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-001-BE-07 DealerListFields

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/dealers/src/constants/dealer-list-fields.ts` (new). Test file: `backend/libs/dealers/src/constants/dealer-list-fields.spec.ts`. |
| Classes and methods | DealerListFields: sortNames, filterNames |
| What to do | **Call SortFilterWhitelist.assertFilter** (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02) for control A03; do not rebuild it.<br>`sortNames`:<br>1. Return the fixed list: name, city, code, group, status (suggested; the HF table columns).<br>2. SortFilterWhitelist.assertFilter refuses any other name before the query is built.<br>`filterNames`:<br>1. Return the fixed list: search text, city, group, status (API-NET-01).<br>2. No name is built from user text; the list is a constant. |
| Depends on | SortFilterWhitelist.assertFilter (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02) |
| Test first | Cases TC-TEN02-001-S05. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/libs/dealers/src/constants/dealer-list-fields.ts` |
| OWASP | A03 · AC-SEC-TEN02-35-05 · A sort or filter name that is not on the list (city, group, status) is refused |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN02-001-S05). The security test TC-TEN02-001-S05 of AC-SEC-TEN02-35-05 passes, and `@owasp A03 AC-SEC-TEN02-35-05` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-001-BE-08 DealerGroupPolicy

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/dealers/src/policies/dealer-group.policy.ts` (new). Test file: `backend/libs/dealers/src/policies/dealer-group.policy.spec.ts`. |
| Classes and methods | DealerGroupPolicy: assertGroup, groupsOf |
| What to do | `assertGroup`:<br>1. Read the allowed groups with groupsOf; refuse a group not on the list with a field error.<br>2. One group per dealer (point P-1).<br>`groupsOf`:<br>1. Read the list from the tenant programme settings through TenantSettingsReader of LLD-EPIC-TEN-01 once it exists (point P-1).<br>2. Until then return the fixed default list: large, small, control (suggested; the story names these three groups). |
| Depends on | none (can start at once) |
| Test first | Unit test: each rule at its limit, one below and one above. No case id of its own: it carries US-TEN02-001. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/libs/dealers/src/policies/dealer-group.policy.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-001-BE-09 DealerListService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/dealers/src/services/dealer-list.service.ts` (new). Test file: `backend/libs/dealers/src/services/dealer-list.service.spec.ts`. |
| Classes and methods | DealerListService: list |
| What to do | **Call TenantContext.requireTenant** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09) for control A01; do not rebuild it.<br>**Call RequestLimitsPolicy.assertWithin** (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03) for control A04; do not rebuild it.<br>`list`: Refuse a sort or filter name not on the list (SortFilterWhitelist.assertFilter with DealerListFields); refuse a page size above 100 (RequestLimitsPolicy.assertWithin); search text goes through SearchTerm.toLikePattern; read the page with DealerRepository.findPage (tenant filter by BaseModel.forTenant); read the customer count per listed dealer in one grouped call (CustomerCountPort.countByDealer); count active and inactive for the footer; an empty result is a normal answer; no customer name or mobile number is read, returned or logged (MaskedLogger.log); a refused cross-tenant id is counted (SecurityEventEmitter.emit) |
| Depends on | SortFilterWhitelist.assertFilter (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02); RequestLimitsPolicy.assertWithin (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03); SearchTerm.toLikePattern (LLD-EPIC-PLT-01, ST-PLT01-002-BE-05); DealerRepository.findPage (ST-TEN02-001-BE-04); CustomerCountPort.countByDealer (ST-TEN02-001-BE-05); DealerGroupPolicy.assertGroup (ST-TEN02-001-BE-08); DealerListFields (ST-TEN02-001-BE-07); BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); MaskedLogger.log (LLD-EPIC-PLT-01, ST-PLT01-011-BE-03); SecurityEventEmitter.emit (LLD-EPIC-PLT-01, ST-PLT01-013-BE-01) |
| Test first | Cases TC-TEN02-001-J01, TC-TEN02-001-J02, TC-TEN02-001-J03, TC-TEN02-001-J04, TC-TEN02-001-J05, TC-TEN02-001-S03, TC-TEN02-001-S06. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/libs/dealers/src/services/dealer-list.service.ts` |
| OWASP | A01, A04 · AC-SEC-TEN02-35-03; AC-SEC-TEN02-35-06 · The tenant comes from the signed token; a tenant id in a body or address is ignored; A page size above the limit, or too many requests, is refused or limited with the standard error |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN02-001-J01, TC-TEN02-001-J02, TC-TEN02-001-J03, TC-TEN02-001-J04, TC-TEN02-001-J05, TC-TEN02-001-S03, TC-TEN02-001-S06). The security test TC-TEN02-001-S03 of AC-SEC-TEN02-35-03 passes, and `@owasp A01 AC-SEC-TEN02-35-03` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-TEN02-001-S06 of AC-SEC-TEN02-35-06 passes, and `@owasp A04 AC-SEC-TEN02-35-06` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-001-BE-10 DealerListQueryDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/dtos/dealers/dealer-list-query.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/dealers/dealer-list-query.dto.spec.ts`. |
| Classes and methods | DealerListQueryDto: schema |
| What to do | **Call StrictValidationPipe.transform** (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) for control A03; do not rebuild it.<br>`schema`:<br>1. The fields of API-NET-01 (name, type, required, rule):<br>2. field limit (query) : integer 1 to 100 : required no : Default 20, maximum 100 (register fact 1)<br>3. field cursor (query) : string : required no : From the last answer (meta.nextCursor)<br>4. field search (query) : string, up to 80 : required no : Matches name, city or dealer code; plain text<br>5. field city (query) : string : required no : A city that exists in the tenant's list<br>6. field group (query) : string : required no : A group from the tenant's list (pilot, control, region; large or small until P-2 is decided)<br>7. field status (query) : active / inactive : required no : Dealer status<br>8. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Cases TC-TEN02-001-S04. Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/apps/admin-api/src/dtos/dealers/dealer-list-query.dto.ts` |
| OWASP | A03 · AC-SEC-TEN02-35-04 · Name, city, code, search text and group with quote, comment or markup characters are treated as plain text |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN02-001-S04). The security test TC-TEN02-001-S04 of AC-SEC-TEN02-35-04 passes, and `@owasp A03 AC-SEC-TEN02-35-04` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-001-BE-11 DealerListItemDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/dtos/dealers/dealer-list-item.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/dealers/dealer-list-item.dto.spec.ts`. |
| Classes and methods | DealerListItemDto: (response shape) |
| What to do | 1. LLD says: (response shape)<br>2. The fields of API-NET-01 (name, type, required, rule):<br>3. field limit (query) : integer 1 to 100 : required no : Default 20, maximum 100 (register fact 1)<br>4. field cursor (query) : string : required no : From the last answer (meta.nextCursor)<br>5. field search (query) : string, up to 80 : required no : Matches name, city or dealer code; plain text<br>6. field city (query) : string : required no : A city that exists in the tenant's list<br>7. field group (query) : string : required no : A group from the tenant's list (pilot, control, region; large or small until P-2 is decided)<br>8. field status (query) : active / inactive : required no : Dealer status<br>9. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-TEN02-001. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/apps/admin-api/src/dtos/dealers/dealer-list-item.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-001-BE-12 DealerListTransformer

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/admin-api/src/transformer/dealer-list.transformer.ts` (new). Test file: `backend/apps/admin-api/src/transformer/dealer-list.transformer.spec.ts`. |
| Classes and methods | DealerListTransformer: toItem, toPage |
| What to do | **Call ResponseMapper.map** (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) for control A02; do not rebuild it.<br>`toItem`: Return dealerId, name, city, code, group, customers, status only; the customer count is a number; names and mobile numbers are never in the answer (ResponseMapper.map)<br>`toPage`:<br>1. Return only what the contract answers: 200 {data:[{dealerId, name, city, code, group, customers, status}], meta:{total, nextCursor}}; customers is a count only (open point P-9); total and the Active and Inactive counts feed the page footer<br>2. Leave out every secret and every personal field (ResponseMapper rules); no stored value is copied as it is. |
| Depends on | ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) |
| Test first | Cases TC-TEN02-001-S07. Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/apps/admin-api/src/transformer/dealer-list.transformer.ts` |
| OWASP | A02 · AC-SEC-TEN02-35-12 · The list holds a customer count and a city only: no customer name or mobile number in the answer |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN02-001-S07). The security test TC-TEN02-001-S07 of AC-SEC-TEN02-35-12 passes, and `@owasp A02 AC-SEC-TEN02-35-12` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-001-BE-13 DealerListController

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/controllers/dealers/dealer-list.controller.ts` (new). Test file: `backend/apps/admin-api/src/controllers/dealers/dealer-list.controller.spec.ts`. |
| Classes and methods | DealerListController: list |
| What to do | **Call RouteGuard.canActivate** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01) for control A01; do not rebuild it.<br>`list`: Role check by RouteGuard and @RequirePermission; read the tenant from the token (TenantContext.requireTenant); validate the query (StrictValidationPipe); call one service method; return through DealerListTransformer<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); StrictValidationPipe.transform (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01); DealerListService.list (ST-TEN02-001-BE-09); RequirePermission (LLD-EPIC-PLT-01, ST-PLT01-001-BE-06); TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); DealerListTransformer (ST-TEN02-001-BE-12); DealerListQueryDto (ST-TEN02-001-BE-10); DealerListItemDto (ST-TEN02-001-BE-11) |
| Test first | Cases TC-TEN02-001-C01, TC-TEN02-001-P01, TC-TEN02-001-P02, TC-TEN02-001-P03, TC-TEN02-001-P04, TC-TEN02-001-P05, TC-TEN02-001-S01. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/apps/admin-api/src/controllers/dealers/dealer-list.controller.ts` |
| OWASP | A01 · AC-SEC-TEN02-35-01 · Only a Tenant Administrator of the tenant may use any dealer operation; a content owner, a customer or no token is refused with a log entry |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN02-001-C01, TC-TEN02-001-P01, TC-TEN02-001-P02, TC-TEN02-001-P03, TC-TEN02-001-P04, TC-TEN02-001-P05, TC-TEN02-001-S01). The security test TC-TEN02-001-S01 of AC-SEC-TEN02-35-01 passes, and `@owasp A01 AC-SEC-TEN02-35-01` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-001-IN-01 DealerRbacEntries

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/tests/rbac/dealer-rbac-entries.ts` (new). Test file: `backend/tests/rbac/dealer-rbac-entries.spec.ts`. |
| Classes and methods | DealerRbacEntries: register |
| What to do | `register`: List the restricted actions once for the direct-call matrix and the resources once for the cross-tenant probe |
| Depends on | RbacMatrix.forEachRestrictedAction (LLD-EPIC-PLT-01, ST-PLT01-001-BE-17); TenancyProbe.crossTenantRead (LLD-EPIC-PLT-01, ST-PLT01-001-BE-18); RouteInventory.assertGuardedOrPublic (LLD-EPIC-PLT-01, ST-PLT01-001-BE-16) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-TEN02-001. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/tests/rbac/dealer-rbac-entries.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-001-IN-02 DealerProbeEntries

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/tests/tenancy/dealer-probe-entries.ts` (new). Test file: `backend/tests/tenancy/dealer-probe-entries.spec.ts`. |
| Classes and methods | DealerProbeEntries: register |
| What to do | `register`: Register the dealer by id (API-NET-03, API-NET-06) and the dealer list (API-NET-01) with TenancyProbe.crossTenantRead; the probe expects not found for an id of another tenant (AC-SEC-TEN02-35-02). |
| Depends on | TenancyProbe.crossTenantRead (LLD-EPIC-PLT-01, ST-PLT01-001-BE-18) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-TEN02-001. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/tests/tenancy/dealer-probe-entries.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-TEN02-001-BE-01 | - | - | `backend/migrations/YYYYMMDDHHmm_create_dealer.ts` | section 6, slice 1 |
| ST-TEN02-001-BE-02 | - | - | `backend/libs/dealers/src/models/dealer.model.ts` | section 6, slice 1 |
| ST-TEN02-001-BE-03 | - | - | `backend/libs/dealers/src/enums/dealer-status.enum.ts` | section 6, slice 1 |
| ST-TEN02-001-BE-04 | AC-US-TEN02-001-07 | TC-TEN02-001-S02 | `backend/libs/dealers/src/repositories/dealer/` | section 6, slice 1 |
| ST-TEN02-001-BE-05 | - | - | `backend/libs/dealers/src/ports/customer-count.port.ts` | section 6, slice 1 |
| ST-TEN02-001-BE-06 | - | - | `backend/libs/dealers/src/ports/in-memory-customer-count.fakes.ts` | section 6, slice 1 |
| ST-TEN02-001-BE-07 | AC-US-TEN02-001-10 | TC-TEN02-001-S05 | `backend/libs/dealers/src/constants/dealer-list-fields.ts` | section 6, slice 1 |
| ST-TEN02-001-BE-08 | - | - | `backend/libs/dealers/src/policies/dealer-group.policy.ts` | section 6, slice 1 |
| ST-TEN02-001-BE-09 | AC-US-TEN02-001-01, AC-US-TEN02-001-02, AC-US-TEN02-001-03, AC-US-TEN02-001-04, AC-US-TEN02-001-05, AC-US-TEN02-001-08, AC-US-TEN02-001-11 | TC-TEN02-001-J01, TC-TEN02-001-J02, TC-TEN02-001-J03, TC-TEN02-001-J04, TC-TEN02-001-J05, TC-TEN02-001-S03, TC-TEN02-001-S06 | `backend/libs/dealers/src/services/dealer-list.service.ts` | section 6, slice 1 |
| ST-TEN02-001-BE-10 | AC-US-TEN02-001-09 | TC-TEN02-001-S04 | `backend/apps/admin-api/src/dtos/dealers/dealer-list-query.dto.ts` | section 6, slice 1 |
| ST-TEN02-001-BE-11 | - | - | `backend/apps/admin-api/src/dtos/dealers/dealer-list-item.dto.ts` | section 6, slice 1 |
| ST-TEN02-001-BE-12 | AC-US-TEN02-001-12 | TC-TEN02-001-S07 | `backend/apps/admin-api/src/transformer/dealer-list.transformer.ts` | section 6, slice 1 |
| ST-TEN02-001-BE-13 | AC-US-TEN02-001-01, AC-US-TEN02-001-02, AC-US-TEN02-001-03, AC-US-TEN02-001-04, AC-US-TEN02-001-05, AC-US-TEN02-001-06 | TC-TEN02-001-P01, TC-TEN02-001-P02, TC-TEN02-001-P03, TC-TEN02-001-P04, TC-TEN02-001-P05, TC-TEN02-001-S01, TC-TEN02-001-C01 | `backend/apps/admin-api/src/controllers/dealers/dealer-list.controller.ts` | section 6, slice 1 |
| ST-TEN02-001-IN-01 | - | - | `backend/tests/rbac/dealer-rbac-entries.ts` | section 6, slice 1 |
| ST-TEN02-001-IN-02 | - | - | `backend/tests/tenancy/dealer-probe-entries.ts` | section 6, slice 1 |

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
| P-1 | Does a dealer belong to one group only, and is the group list fixed (pilot, control, region) or typed by the tenant? | {blue}One group per dealer; the list comes from the tenant settings (TEN-01 programme settings); DealerGroupPolicy reads it through TenantSettingsReader of LLD-EPIC-TEN-01 once it exists{/blue} | open |
| TBD-TEN02-01 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-TEN-02-dealers-qr-channels-v0.1.md, the story and the pseudo-code. |
