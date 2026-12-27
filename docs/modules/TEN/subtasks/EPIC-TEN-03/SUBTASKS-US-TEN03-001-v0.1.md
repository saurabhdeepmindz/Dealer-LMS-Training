# Sub-tasks · US-TEN03-001 Platform calculates the dashboard figures for one tenant (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-TEN03-001** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-TEN03-001 Platform calculates the dashboard figures for one tenant (phase 1) |
| Epic | EPIC-TEN-03 (Results: dashboard, customers, certificates, exports and reports) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-TEN-03-results-v0.1.md, slice 1; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 14 |
| Acceptance criteria | 14 (5 security) |
| Contracts | API-RES-01 |
| Items decided later (TBD) | TBD-TEN03-01 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-TEN03-001-01 | AC-TEN03-26-01 | Given a signed-in Tenant Administrator, when the dashboard is requested for a period (API-RES-01), then it returns for the own tenant only the five figures: Registered, Learning now (started, not yet passed), Completed, Certificates issued and Pass rate with the average score out of 10. | TC-TEN03-001-J01 | TC-TEN03-001-P01 | ST-TEN03-001-BE-07, ST-TEN03-001-BE-11 |
| AC-US-TEN03-001-02 | AC-TEN03-26-02 | Given the period is changed, when the dashboard is requested again, then every figure and the progress table are recalculated for that period; the default period is 'Programme to date'. | TC-TEN03-001-J02 | TC-TEN03-001-P02 | ST-TEN03-001-BE-07, ST-TEN03-001-BE-11 |
| AC-US-TEN03-001-03 | AC-TEN03-26-03 | Given the tenant has dealers, when the dashboard is requested, then Progress by dealer lists each dealer with its registrations, customers who passed the quiz and certificates, ranking all dealers of the tenant and sortable by each column. | TC-TEN03-001-J03 | TC-TEN03-001-P03 | ST-TEN03-001-BE-07, ST-TEN03-001-BE-11 |
| {blue}AC-US-TEN03-001-04{/blue} | AC-TEN03-26-04 | {blue}Given a dealer group, a city and a period, when the dashboard is requested, then the figures cover only the dealers of that group and city.{/blue} | TC-TEN03-001-J04 | TC-TEN03-001-P04 | ST-TEN03-001-BE-07, ST-TEN03-001-BE-11 |
| {blue}AC-US-TEN03-001-05{/blue} | AC-TEN03-26-05 | {blue}Given a dealer in the progress table, when the administrator opens it, then the figures and customers of that dealer are shown.{/blue} | TC-TEN03-001-J05 | TC-TEN03-001-P05 | ST-TEN03-001-BE-07, ST-TEN03-001-BE-11 |
| AC-US-TEN03-001-06 | AC-TEN03-26-06 | Given the tenant has pilot and control dealers, when the dashboard or the group comparison is requested, then the figures of the pilot group and the control group are returned side by side with their difference. | TC-TEN03-001-J06 | TC-TEN03-001-P06 | ST-TEN03-001-BE-07, ST-TEN03-001-BE-11 |
| AC-US-TEN03-001-07 | AC-TEN03-26-07 | Given two tenants, when a Tenant Administrator of one asks for the dashboard, then the figures never include customers, dealers or certificates of the other tenant. | TC-TEN03-001-J07 | TC-TEN03-001-P07 | ST-TEN03-001-BE-07, ST-TEN03-001-BE-11 |
| AC-US-TEN03-001-08 | AC-TEN03-26-11 | Given no customer has registered, when the dashboard is requested, then the figures are 0 and the pass rate is empty, and the answer is not an error. | TC-TEN03-001-J08 | TC-TEN03-001-P08 | ST-TEN03-001-BE-07, ST-TEN03-001-BE-11 |
| AC-US-TEN03-001-09 | AC-TEN03-26-14 | Given a dashboard answer, when it is returned, then it carries only counts and dealer names, with no customer name or mobile number. | TC-TEN03-001-J09 | TC-TEN03-001-P09 | ST-TEN03-001-BE-07, ST-TEN03-001-BE-11 |
| AC-US-TEN03-001-10 | AC-SEC-TEN03-26-01 | Given a caller who is not a Tenant Administrator of the tenant, when API-RES-01 is called directly, then it is refused with the standard error and a security-log entry is written. | TC-TEN03-001-S01 (security) | - | ST-TEN03-001-BE-11 |
| AC-US-TEN03-001-11 | AC-SEC-TEN03-26-02 | Given a period, dealer, group or city value that is wrong or not on the allowed list, when it is sent, then it is refused with the standard error and nothing is calculated. | TC-TEN03-001-S02 (security) | - | ST-TEN03-001-BE-02 |
| AC-US-TEN03-001-12 | AC-SEC-TEN03-26-03 | Given a tenant id, dealer id or group id of another tenant in the request, when the dashboard is asked for, then it is ignored or refused and the answer holds none of that tenant's data. | TC-TEN03-001-S03 (security) | - | ST-TEN03-001-BE-07 |
| AC-US-TEN03-001-13 | AC-SEC-TEN03-26-04 | Given the dashboard figures, when the response and the log are read, then no mobile number or other personal field is present. | TC-TEN03-001-S04 (security) | - | ST-TEN03-001-BE-10 |
| AC-US-TEN03-001-14 | AC-SEC-TEN03-26-05 | Given many dashboard requests in a short time, when the limit is passed, then they are limited with the standard error. | TC-TEN03-001-S05 (security) | - | ST-TEN03-001-BE-11 |

| Contract | Contract check | Card |
|---|---|---|
| API-RES-01 | TC-TEN03-001-C01 | ST-TEN03-001-BE-11 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| MaskedLogger | ST-PLT01-011-BE-03 | ST-TEN03-001-BE-07 |
| RateLimitGuard | ST-PLT01-007-BE-02 | ST-TEN03-001-BE-11 |
| RbacMatrix | ST-PLT01-001-BE-17 | ST-TEN03-001-IN-01 |
| RequirePermission | ST-PLT01-001-BE-06 | ST-TEN03-001-BE-11 |
| ResponseMapper | ST-PLT01-011-BE-04 | ST-TEN03-001-BE-10 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-TEN03-001-BE-11 |
| RouteInventory | ST-PLT01-001-BE-16 | ST-TEN03-001-IN-03 |
| SecurityEventEmitter | ST-PLT01-013-BE-01 | ST-TEN03-001-BE-07 |
| SortFilterWhitelist | ST-PLT01-002-BE-02 | ST-TEN03-001-BE-02 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-TEN03-001-BE-08, ST-TEN03-001-BE-09, ST-TEN03-001-BE-11 |
| TenancyProbe | ST-PLT01-001-BE-18 | ST-TEN03-001-IN-02 |
| TenantContext | ST-PLT01-001-BE-09 | ST-TEN03-001-BE-07 |
| ValidationFailedException | ST-PLT01-002-BE-07 | ST-TEN03-001-BE-02 |

## 4. Work order (test first)

Start with card ST-TEN03-001-BE-11: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-TEN03-001-BE-11 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-TEN03-001-BE-04 | supporting unit test | AssistantAnswerSharePort: shares |
| 2 | ST-TEN03-001-BE-05 | supporting unit test | InMemoryAssistantAnswerShare: shares, seed |
| 3 | ST-TEN03-001-BE-02 | TC-TEN03-001-S02 | DashboardPeriodPolicy: resolve, assertFilters |
| 4 | ST-TEN03-001-BE-03 | supporting unit test | DashboardRepository: counts, byDealer, byGroup |
| 5 | ST-TEN03-001-BE-01 | supporting unit test | DashboardFields: periods, groups, cities |
| 6 | ST-TEN03-001-BE-06 | supporting unit test | GroupComparison: compare |
| 7 | ST-TEN03-001-BE-07 | TC-TEN03-001-J01, TC-TEN03-001-J02, TC-TEN03-001-J03, TC-TEN03-001-J04, TC-TEN03-001-J05, TC-TEN03-001-J06, TC-TEN03-001-J07, TC-TEN03-001-J08, TC-TEN03-001-J09, TC-TEN03-001-S03 | DashboardQuery: forPeriod |
| 8 | ST-TEN03-001-BE-08 | supporting unit test | TenantDashboardQueryDto: schema |
| 9 | ST-TEN03-001-BE-09 | supporting unit test | DashboardResponseDto: (response shape) |
| 10 | ST-TEN03-001-BE-10 | TC-TEN03-001-S04 | DashboardTransformer: toDashboard |
| 11 | ST-TEN03-001-BE-11 | TC-TEN03-001-P01, TC-TEN03-001-P02, TC-TEN03-001-P03, TC-TEN03-001-P04, TC-TEN03-001-P05, TC-TEN03-001-P06, TC-TEN03-001-P07, TC-TEN03-001-P08, TC-TEN03-001-P09, TC-TEN03-001-S01, TC-TEN03-001-S05, TC-TEN03-001-C01 | DashboardController: read |
| 12 | ST-TEN03-001-IN-01 | supporting unit test | ReportsRbacEntries: register |
| 13 | ST-TEN03-001-IN-02 | supporting unit test | ReportsProbeEntries: register |
| 14 | ST-TEN03-001-IN-03 | supporting unit test | ReportsRouteEntries: register |

## 5. The sub-tasks

### ST-TEN03-001-BE-01 DashboardFields

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/reports/src/constants/dashboard-fields.ts` (new). Test file: `backend/libs/reports/src/constants/dashboard-fields.spec.ts`. |
| Classes and methods | DashboardFields: periods, groups, cities |
| What to do | `periods`: Return: today, last 7 days, last 30 days, programme to date (the default).<br>`groups`: Return the groups through DealerGroupPolicy.groupsOf of LLD-EPIC-TEN-02 (point P-1).<br>`cities`: Return the cities of the dealers of the tenant, read through the dealer table with the tenant filter (point P-1). |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-TEN03-001. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/libs/reports/src/constants/dashboard-fields.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-001-BE-02 DashboardPeriodPolicy

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/reports/src/policies/dashboard-period.policy.ts` (new). Test file: `backend/libs/reports/src/policies/dashboard-period.policy.spec.ts`. |
| Classes and methods | DashboardPeriodPolicy: resolve, assertFilters |
| What to do | **Call SortFilterWhitelist.assertFilter** (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02) for control A03; do not rebuild it.<br>`resolve`:<br>1. Map the name to a start and an end date in the programme time zone; programme to date starts at the first registration of the tenant.<br>2. An unknown name is refused before this point by assertFilters; the end date is never later than now.<br>`assertFilters`: Refuse a period, group, city or dealer value that is not on the allowed list (SortFilterWhitelist.assertFilter; the periods are today, last 7 days, last 30 days, programme to date; groups from DealerGroupPolicy.groupsOf; cities and dealers of the tenant) with the standard error |
| Depends on | SortFilterWhitelist.assertFilter (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02); DealerGroupPolicy.groupsOf (owner epic or framework; use the stand-in port until it exists); ValidationFailedException (LLD-EPIC-PLT-01, ST-PLT01-002-BE-07) |
| Test first | Cases TC-TEN03-001-S02. Unit test: each rule at its limit, one below and one above. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/libs/reports/src/policies/dashboard-period.policy.ts` |
| OWASP | A03 · AC-SEC-TEN03-26-02 · A period, dealer, group or city value that is wrong or not on the allowed list is refused with the standard error |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN03-001-S02). The security test TC-TEN03-001-S02 of AC-SEC-TEN03-26-02 passes, and `@owasp A03 AC-SEC-TEN03-26-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-001-BE-03 DashboardRepository

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/reports/src/repositories/dashboard/` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/reports/src/repositories/dashboard/.spec.ts`. |
| Classes and methods | DashboardRepository: counts, byDealer, byGroup |
| What to do | `counts`:<br>1. Query table dashboard through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5.<br>`byDealer`:<br>1. Query table dashboard through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5.<br>`byGroup`:<br>1. Query table dashboard through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5. |
| Depends on | none (can start at once) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-TEN03-001. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/libs/reports/src/repositories/dashboard/` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-001-BE-04 AssistantAnswerSharePort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/reports/src/ports/assistant-answer-share.port.ts` (new). Test file: `backend/libs/reports/src/ports/assistant-answer-share.port.spec.ts`. |
| Classes and methods | AssistantAnswerSharePort: shares |
| What to do | Contract of shares: input, answer and refusals as in the register of LLD section 3 (Suggested shape. Implemented by the assistant knowledge library: counts of approved, language-model and not-answered answers for a period.). |
| Depends on | none (can start at once) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-TEN03-001. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/libs/reports/src/ports/assistant-answer-share.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-001-BE-05 InMemoryAssistantAnswerShare

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/reports/src/ports/in-memory-assistant-answer-share.fakes.ts` (new). Test file: `backend/libs/reports/src/ports/in-memory-assistant-answer-share.fakes.spec.ts`. |
| Classes and methods | InMemoryAssistantAnswerShare: shares, seed |
| What to do | `shares`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`seed`: Fill the stand-in with the values a test wants (tenant, dealer, look ...). |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-TEN03-001. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/libs/reports/src/ports/in-memory-assistant-answer-share.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-001-BE-06 GroupComparison

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/reports/src/services/group-comparison.service.ts` (new). Test file: `backend/libs/reports/src/services/group-comparison.service.spec.ts`. |
| Classes and methods | GroupComparison: compare |
| What to do | `compare`:<br>1. Take the figures per dealer and the group of each dealer (DealerGroupPolicy.groupsOf); add up registered, completed and pass rate per group.<br>2. A group with no dealer is returned with zeros, not left out. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-TEN03-001. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/libs/reports/src/services/group-comparison.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-001-BE-07 DashboardQuery

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/reports/src/services/dashboard-query.service.ts` (new). Test file: `backend/libs/reports/src/services/dashboard-query.service.spec.ts`. |
| Classes and methods | DashboardQuery: forPeriod |
| What to do | **Call TenantContext.requireTenant** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09) for control A01; do not rebuild it.<br>`forPeriod`:<br>1. Read the tenant from the context (TenantContext.requireTenant); a tenant, dealer or group id of another tenant is ignored or refused and counted (SecurityEventEmitter.emit).<br>2. Resolve the period (DashboardPeriodPolicy.resolve).<br>3. Read the pass mark and question count from the programme settings (TenantSettingsReader.programme, never fixed numbers).<br>4. Count the figures (registered, learning now, completed, certificates, pass rate, average score) with one grouped query per figure (DashboardRepository.counts).<br>5. Group by dealer for the progress table and by group (DashboardRepository.byDealer, byGroup; GroupComparison.compare for pilot against control).<br>6. Read the assistant answer shares (AssistantAnswerSharePort.shares).<br>7. An empty tenant gives zeros. Counts and dealer names only; no customer name or mobile number is read or logged (MaskedLogger.log) |
| Depends on | DashboardPeriodPolicy.resolve (ST-TEN03-001-BE-02); TenantSettingsReader.programme (owner epic or framework; use the stand-in port until it exists); DashboardRepository.counts (ST-TEN03-001-BE-03); GroupComparison.compare (ST-TEN03-001-BE-06); AssistantAnswerSharePort.shares (ST-TEN03-001-BE-04); TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); SecurityEventEmitter.emit (LLD-EPIC-PLT-01, ST-PLT01-013-BE-01); MaskedLogger.log (LLD-EPIC-PLT-01, ST-PLT01-011-BE-03) |
| Test first | Cases TC-TEN03-001-J01, TC-TEN03-001-J02, TC-TEN03-001-J03, TC-TEN03-001-J04, TC-TEN03-001-J05, TC-TEN03-001-J06, TC-TEN03-001-J07, TC-TEN03-001-J08, TC-TEN03-001-J09, TC-TEN03-001-S03. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/libs/reports/src/services/dashboard-query.service.ts` |
| OWASP | A01 · AC-SEC-TEN03-26-03 · A tenant, dealer or group id of another tenant is ignored or refused and the answer is of the signed-in tenant |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN03-001-J01, TC-TEN03-001-J02, TC-TEN03-001-J03, TC-TEN03-001-J04, TC-TEN03-001-J05, TC-TEN03-001-J06, TC-TEN03-001-J07, TC-TEN03-001-J08, TC-TEN03-001-J09, TC-TEN03-001-S03). The security test TC-TEN03-001-S03 of AC-SEC-TEN03-26-03 passes, and `@owasp A01 AC-SEC-TEN03-26-03` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-001-BE-08 TenantDashboardQueryDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/dtos/reports/tenant-dashboard-query.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/reports/tenant-dashboard-query.dto.spec.ts`. |
| Classes and methods | TenantDashboardQueryDto: schema |
| What to do | `schema`:<br>1. The fields of API-RES-01 (name, type, required, rule):<br>2. field period (query) : today / last-7-days / last-30-days / programme-to-date (default) : required no : The four periods of the HF page; any other value is refused<br>3. field group (query) : string : required no : A dealer group (open point P-1)<br>4. field city (query) : string : required no : A city of the tenant's dealers (open point P-1)<br>5. field dealer (query) : string : required no : Opens one dealer (FR-042.2)<br>6. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-TEN03-001. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/apps/admin-api/src/dtos/reports/tenant-dashboard-query.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-001-BE-09 DashboardResponseDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/dtos/reports/dashboard-response.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/reports/dashboard-response.dto.spec.ts`. |
| Classes and methods | DashboardResponseDto: (response shape) |
| What to do | 1. LLD says: (response shape)<br>2. The fields of API-RES-01 (name, type, required, rule):<br>3. field period (query) : today / last-7-days / last-30-days / programme-to-date (default) : required no : The four periods of the HF page; any other value is refused<br>4. field group (query) : string : required no : A dealer group (open point P-1)<br>5. field city (query) : string : required no : A city of the tenant's dealers (open point P-1)<br>6. field dealer (query) : string : required no : Opens one dealer (FR-042.2)<br>7. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-TEN03-001. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/apps/admin-api/src/dtos/reports/dashboard-response.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-001-BE-10 DashboardTransformer

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/admin-api/src/transformer/dashboard.transformer.ts` (new). Test file: `backend/apps/admin-api/src/transformer/dashboard.transformer.spec.ts`. |
| Classes and methods | DashboardTransformer: toDashboard |
| What to do | **Call ResponseMapper.map** (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) for control A02; do not rebuild it.<br>`toDashboard`: Return the contract fields only; no mobile number or other personal field is in the answer (ResponseMapper.map) |
| Depends on | ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) |
| Test first | Cases TC-TEN03-001-S04. Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/apps/admin-api/src/transformer/dashboard.transformer.ts` |
| OWASP | A02 · AC-SEC-TEN03-26-04 · The dashboard response and log hold no mobile number or other personal field |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN03-001-S04). The security test TC-TEN03-001-S04 of AC-SEC-TEN03-26-04 passes, and `@owasp A02 AC-SEC-TEN03-26-04` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-001-BE-11 DashboardController

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/controllers/reports/dashboard.controller.ts` (new). Test file: `backend/apps/admin-api/src/controllers/reports/dashboard.controller.spec.ts`. |
| Classes and methods | DashboardController: read |
| What to do | **Call RouteGuard.canActivate** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01) for control A01; do not rebuild it.<br>**Call RateLimitGuard.canActivate** (LLD-EPIC-PLT-01, ST-PLT01-007-BE-02) for control A04; do not rebuild it.<br>`read`: Role check by RouteGuard and @RequirePermission; @RateLimit so that many requests in a short time are limited with the standard error (RateLimitGuard); tenant from the token; validate the query (StrictValidationPipe); one call to DashboardQuery.forPeriod; answer through DashboardTransformer<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); RateLimitGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-007-BE-02); StrictValidationPipe.transform (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01); DashboardQuery.forPeriod (ST-TEN03-001-BE-07); RequirePermission (LLD-EPIC-PLT-01, ST-PLT01-001-BE-06); DashboardTransformer (ST-TEN03-001-BE-10); TenantDashboardQueryDto (ST-TEN03-001-BE-08); DashboardResponseDto (ST-TEN03-001-BE-09) |
| Test first | Cases TC-TEN03-001-C01, TC-TEN03-001-P01, TC-TEN03-001-P02, TC-TEN03-001-P03, TC-TEN03-001-P04, TC-TEN03-001-P05, TC-TEN03-001-P06, TC-TEN03-001-P07, TC-TEN03-001-P08, TC-TEN03-001-P09, TC-TEN03-001-S01, TC-TEN03-001-S05. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/apps/admin-api/src/controllers/reports/dashboard.controller.ts` |
| OWASP | A01, A04 · AC-SEC-TEN03-26-01; AC-SEC-TEN03-26-05 · Only a Tenant Administrator of the tenant may call the dashboard; any other caller is refused with the standard error and a security log entry; Many dashboard requests in a short time are limited with the standard error |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN03-001-C01, TC-TEN03-001-P01, TC-TEN03-001-P02, TC-TEN03-001-P03, TC-TEN03-001-P04, TC-TEN03-001-P05, TC-TEN03-001-P06, TC-TEN03-001-P07, TC-TEN03-001-P08, TC-TEN03-001-P09, TC-TEN03-001-S01, TC-TEN03-001-S05). The security test TC-TEN03-001-S01 of AC-SEC-TEN03-26-01 passes, and `@owasp A01 AC-SEC-TEN03-26-01` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-TEN03-001-S05 of AC-SEC-TEN03-26-05 passes, and `@owasp A04 AC-SEC-TEN03-26-05` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-001-IN-01 ReportsRbacEntries

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/tests/rbac/reports-rbac-entries.ts` (new). Test file: `backend/tests/rbac/reports-rbac-entries.spec.ts`. |
| Classes and methods | ReportsRbacEntries: register |
| What to do | `register`: Register the dashboard, customer list and record, certificate register, revoke and export actions with RbacMatrix.forEachRestrictedAction; every other role must be refused (AC-SEC-TEN03-26-01, 36-01, 37-01). |
| Depends on | RbacMatrix.forEachRestrictedAction (LLD-EPIC-PLT-01, ST-PLT01-001-BE-17) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-TEN03-001. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/tests/rbac/reports-rbac-entries.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-001-IN-02 ReportsProbeEntries

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/tests/tenancy/reports-probe-entries.ts` (new). Test file: `backend/tests/tenancy/reports-probe-entries.spec.ts`. |
| Classes and methods | ReportsProbeEntries: register |
| What to do | `register`: Register the customer record, the certificate, the revoke action and the export by id with TenancyProbe.crossTenantRead; an id of another tenant must answer not found (AC-SEC-TEN03-36-02, 37-02, 36-08). |
| Depends on | TenancyProbe.crossTenantRead (LLD-EPIC-PLT-01, ST-PLT01-001-BE-18) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-TEN03-001. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/tests/tenancy/reports-probe-entries.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-001-IN-03 ReportsRouteEntries

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/tests/api/reports-route-entries.ts` (new). Test file: `backend/tests/api/reports-route-entries.spec.ts`. |
| Classes and methods | ReportsRouteEntries: register |
| What to do | `register`: Register API-RES-01 to 05, 07 and 08 as guarded routes with RouteInventory.assertGuardedOrPublic. |
| Depends on | RouteInventory.assertGuardedOrPublic (LLD-EPIC-PLT-01, ST-PLT01-001-BE-16) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-TEN03-001. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/tests/api/reports-route-entries.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-TEN03-001-BE-01 | - | - | `backend/libs/reports/src/constants/dashboard-fields.ts` | section 6, slice 1 |
| ST-TEN03-001-BE-02 | AC-US-TEN03-001-11 | TC-TEN03-001-S02 | `backend/libs/reports/src/policies/dashboard-period.policy.ts` | section 6, slice 1 |
| ST-TEN03-001-BE-03 | - | - | `backend/libs/reports/src/repositories/dashboard/` | section 6, slice 1 |
| ST-TEN03-001-BE-04 | - | - | `backend/libs/reports/src/ports/assistant-answer-share.port.ts` | section 6, slice 1 |
| ST-TEN03-001-BE-05 | - | - | `backend/libs/reports/src/ports/in-memory-assistant-answer-share.fakes.ts` | section 6, slice 1 |
| ST-TEN03-001-BE-06 | - | - | `backend/libs/reports/src/services/group-comparison.service.ts` | section 6, slice 1 |
| ST-TEN03-001-BE-07 | AC-US-TEN03-001-01, AC-US-TEN03-001-02, AC-US-TEN03-001-03, {blue}AC-US-TEN03-001-04, {blue}AC-US-TEN03-001-05, AC-US-TEN03-001-06, AC-US-TEN03-001-07, AC-US-TEN03-001-08, AC-US-TEN03-001-09, AC-US-TEN03-001-12 | TC-TEN03-001-J01, TC-TEN03-001-J02, TC-TEN03-001-J03, TC-TEN03-001-J04, TC-TEN03-001-J05, TC-TEN03-001-J06, TC-TEN03-001-J07, TC-TEN03-001-J08, TC-TEN03-001-J09, TC-TEN03-001-S03 | `backend/libs/reports/src/services/dashboard-query.service.ts` | section 6, slice 1 |
| ST-TEN03-001-BE-08 | - | - | `backend/apps/admin-api/src/dtos/reports/tenant-dashboard-query.dto.ts` | section 6, slice 1 |
| ST-TEN03-001-BE-09 | - | - | `backend/apps/admin-api/src/dtos/reports/dashboard-response.dto.ts` | section 6, slice 1 |
| ST-TEN03-001-BE-10 | AC-US-TEN03-001-13 | TC-TEN03-001-S04 | `backend/apps/admin-api/src/transformer/dashboard.transformer.ts` | section 6, slice 1 |
| ST-TEN03-001-BE-11 | AC-US-TEN03-001-01, AC-US-TEN03-001-02, AC-US-TEN03-001-03, {blue}AC-US-TEN03-001-04, {blue}AC-US-TEN03-001-05, AC-US-TEN03-001-06, AC-US-TEN03-001-07, AC-US-TEN03-001-08, AC-US-TEN03-001-09, AC-US-TEN03-001-10, AC-US-TEN03-001-14 | TC-TEN03-001-P01, TC-TEN03-001-P02, TC-TEN03-001-P03, TC-TEN03-001-P04, TC-TEN03-001-P05, TC-TEN03-001-P06, TC-TEN03-001-P07, TC-TEN03-001-P08, TC-TEN03-001-P09, TC-TEN03-001-S01, TC-TEN03-001-S05, TC-TEN03-001-C01 | `backend/apps/admin-api/src/controllers/reports/dashboard.controller.ts` | section 6, slice 1 |
| ST-TEN03-001-IN-01 | - | - | `backend/tests/rbac/reports-rbac-entries.ts` | section 6, slice 1 |
| ST-TEN03-001-IN-02 | - | - | `backend/tests/tenancy/reports-probe-entries.ts` | section 6, slice 1 |
| ST-TEN03-001-IN-03 | - | - | `backend/tests/api/reports-route-entries.ts` | section 6, slice 1 |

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
| TBD-TEN03-01 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-TEN-03-results-v0.1.md, the story and the pseudo-code. |
