# Sub-tasks · US-TNT02-006 Platform administrator reads usage against limits for all tenants (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-TNT02-006** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-TNT02-006 Platform administrator reads usage against limits for all tenants (phase 1) |
| Epic | EPIC-TNT-02 (Models, limits and metering) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-TNT-02-models-limits-metering-v0.1.md, slice 6; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 7 |
| Acceptance criteria | 8 (4 security) |
| Contracts | API-PLT-10 |
| Items decided later (TBD) | TBD-TNT02-01 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-TNT02-006-01 | AC-TNT02-46-01 | Given a Platform Administrator, when they call API-PLT-10 for a month, then each tenant is returned with its usage (assistant questions, language-model calls, speech minutes), its limit for each, the percent used and its switches. | TC-TNT02-006-J01 | TC-TNT02-006-P01 | ST-TNT02-006-BE-01, ST-TNT02-006-BE-04 |
| AC-US-TNT02-006-02 | AC-TNT02-46-12 | Given the Platform Administrator selects another month, when API-PLT-10 is called for that month, then the counts and limits shown are those of that month. | TC-TNT02-006-J02 | TC-TNT02-006-P02 | ST-TNT02-006-BE-01, ST-TNT02-006-BE-04 |
| {blue}AC-US-TNT02-006-03{/blue} | AC-TNT02-46-13 | {blue}Given the Platform Administrator exports a period, then a file with each tenant's usage and limits for that period is produced; invoicing is not done by the platform (the contract has no platform export operation: TBD-Future TBD-TNT02-01).{/blue} | TC-TNT02-006-J03 | TC-TNT02-006-P03 | ST-TNT02-006-BE-01, ST-TNT02-006-BE-04 |
| AC-US-TNT02-006-04 | AC-TNT02-46-11 | Given a tenant with no limit set for a capability, when usage is read, then the capability is returned as 'no limit set'. | TC-TNT02-006-J04 | TC-TNT02-006-P04 | ST-TNT02-006-BE-01, ST-TNT02-006-BE-04 |
| AC-US-TNT02-006-05 | AC-SEC-TNT02-46-01 | Given a caller who is not a Platform Administrator, when they call API-PLT-10, then the call is refused with the standard error and a security-log entry. | TC-TNT02-006-S01 (security) | - | ST-TNT02-006-BE-01 |
| AC-US-TNT02-006-06 | AC-SEC-TNT02-46-02 | Given a Tenant Administrator, when they call API-PLT-10, then they get the refusal, not their own row; their own figures come only from API-RES-06 for their tenant. | TC-TNT02-006-S02 (security) | - | ST-TNT02-006-BE-01, ST-TNT02-006-BE-04 |
| AC-US-TNT02-006-07 | AC-SEC-TNT02-46-06 | Given the usage list asks for many tenants, when a page size above the maximum or an unknown sort name is sent, then it is refused. | TC-TNT02-006-S03 (security) | - | ST-TNT02-006-BE-02, ST-TNT02-006-BE-04 |
| {blue}AC-US-TNT02-006-08{/blue} | AC-SEC-TNT02-46-07 | {blue}Given the exported file is requested, when it is downloaded, then it is reached only through a short-lived address for the requesting Platform Administrator.{/blue} | TC-TNT02-006-S04 (security) | - | ST-TNT02-006-BE-06 |

| Contract | Contract check | Card |
|---|---|---|
| API-PLT-10 | TC-TNT02-006-C10 | ST-TNT02-006-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AccessDeniedException | ST-PLT01-001-BE-15 | ST-TNT02-006-BE-01 |
| DownloadPermissionGuard | ST-PLT01-004-BE-08 | ST-TNT02-006-BE-06 |
| FileStore | ST-PLT01-004-BE-04 | ST-TNT02-006-BE-06 |
| RequestLimitsPolicy | ST-PLT01-007-BE-03 | ST-TNT02-006-BE-04 |
| ResponseMapper | ST-PLT01-011-BE-04 | ST-TNT02-006-BE-03 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-TNT02-006-BE-01 |
| SortFilterWhitelist | ST-PLT01-002-BE-02 | ST-TNT02-006-BE-04 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-TNT02-006-BE-02 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| TenantLimitService | ST-TNT02-003-BE-03 | ST-TNT02-006-BE-04 |
| TenantLimitRepository | ST-TNT02-003-BE-06 | ST-TNT02-006-BE-04 |
| MonthlyCountRepository | ST-TNT02-004-BE-05 | ST-TNT02-006-BE-04 |

## 4. Work order (test first)

Start with card ST-TNT02-006-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-TNT02-006-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-TNT02-006-BE-06 | TC-TNT02-006-S04 | UsageExportPort: start |
| 2 | ST-TNT02-006-BE-07 | supporting unit test | InMemoryUsageExport: start |
| 3 | ST-TNT02-006-BE-04 | TC-TNT02-006-J01, TC-TNT02-006-J02, TC-TNT02-006-J03, TC-TNT02-006-J04, TC-TNT02-006-S02, TC-TNT02-006-S03 | UsageReportService: listAll, forTenant |
| 4 | ST-TNT02-006-BE-05 | supporting unit test | UsageStateCalculator: stateOf, percent |
| 5 | ST-TNT02-006-BE-02 | TC-TNT02-006-S03 | LimitsQueryDto: (query class: page, sort, filter, month; result class) |
| 6 | ST-TNT02-006-BE-03 | supporting unit test | UsageLimitsTransformer: toPage |
| 7 | ST-TNT02-006-BE-01 | TC-TNT02-006-P01, TC-TNT02-006-P02, TC-TNT02-006-P03, TC-TNT02-006-P04, TC-TNT02-006-S01, TC-TNT02-006-S02, TC-TNT02-006-C10 | PlatformLimitsController: list |

## 5. The sub-tasks

### ST-TNT02-006-BE-01 PlatformLimitsController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/admin-api/src/controllers/tenants/platform-limits.controller.ts` (new). Test file: `backend/apps/admin-api/src/controllers/tenants/platform-limits.controller.spec.ts`. |
| Classes and methods | PlatformLimitsController: list |
| What to do | **Call RouteGuard, RbacMatrix** (LLD-EPIC-PLT-01) for control A01; do not rebuild it.<br>`list`: Permission platform.limits.read: a Tenant Administrator gets the refusal (403 and a security-log entry), never their own row; their figures come only from API-RES-06.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); AccessDeniedException (LLD-EPIC-PLT-01, ST-PLT01-001-BE-15); LimitsQueryDto (ST-TNT02-006-BE-02); UsageLimitsTransformer (ST-TNT02-006-BE-03) |
| Test first | Cases TC-TNT02-006-C10, TC-TNT02-006-P01, TC-TNT02-006-P02, TC-TNT02-006-P03, TC-TNT02-006-P04, TC-TNT02-006-S01, TC-TNT02-006-S02. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/apps/admin-api/src/controllers/tenants/platform-limits.controller.ts` |
| OWASP | A01 · AC-SEC-TNT02-46-01; AC-SEC-TNT02-46-02 · A Tenant Administrator calling the all-tenants usage gets the refusal; own figures only from API-RES-06; Also proved here, built in another card: AC-SEC-TNT02-46-01 Only a Platform Administrator may read all tenants' usage or set limits (built in ST-TNT02-003-BE-01, Reuse RouteGuard, RequirePermission (LLD-EPIC-PLT-01)) |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT02-006-C10, TC-TNT02-006-P01, TC-TNT02-006-P02, TC-TNT02-006-P03, TC-TNT02-006-P04, TC-TNT02-006-S01, TC-TNT02-006-S02). The security test TC-TNT02-006-S02 of AC-SEC-TNT02-46-02 passes, and `@owasp A01 AC-SEC-TNT02-46-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-006-BE-02 LimitsQueryDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/dtos/tenants/limits-query.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/tenants/limits-query.dto.spec.ts`. |
| Classes and methods | LimitsQueryDto: (query class: page, sort, filter, month; result class) |
| What to do | 1. LLD says: (query class: page, sort, filter, month; result class)<br>2. The fields of API-PLT-10 (name, type, required, rule):<br>3. field period (query) : YYYY-MM : required no : Default: this month; the HF page offers this month and last month<br>4. field limit (query) : integer 1 to 100 : required no : Default 20<br>5. field cursor (query) : string : required no :<br>6. field search (query) : string up to 80 : required no : Tenant name or code, plain text<br>7. field sort (query) : name / code / percentUsed : required no : On the allowed list only<br>8. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Cases TC-TNT02-006-S03. Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/apps/admin-api/src/dtos/tenants/limits-query.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT02-006-S03). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-006-BE-03 UsageLimitsTransformer

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/apps/admin-api/src/transformer/usage-limits.transformer.ts` (new). Test file: `backend/apps/admin-api/src/transformer/usage-limits.transformer.spec.ts`. |
| Classes and methods | UsageLimitsTransformer: toPage |
| What to do | `toPage`:<br>1. Return only what the contract answers: 200 {data:[{tenantId, name, code, state, usage:{assistantQuestions, languageModelCalls, speechMinutes}, limits:{...}, percentUsed:{...}, over80, over100, noLimitSet:[capability], switches:{languageModelFallback, whatsappSharing, publicApiAccess}, voiceLengthSeconds, version}], meta:{nextCursor, total, over80Tenants}} (suggested shape)<br>2. Leave out every secret and every personal field (ResponseMapper rules); no stored value is copied as it is. |
| Depends on | ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) |
| Test first | Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. No case id of its own: it carries US-TNT02-006. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/apps/admin-api/src/transformer/usage-limits.transformer.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-006-BE-04 UsageReportService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/tenants/src/services/usage-report.service.ts` (new). Test file: `backend/libs/tenants/src/services/usage-report.service.spec.ts`. |
| Classes and methods | UsageReportService: listAll, forTenant |
| What to do | **Call SortFilterWhitelist, RequestLimitsPolicy** (LLD-EPIC-PLT-01) for control A04; do not rebuild it.<br>`listAll`:<br>1. SortFilterWhitelist.assertSort and assertFilter; RequestLimitsPolicy.assertWithin(pageSize): an unknown sort or a page above the maximum is refused.<br>2. Read the tenants of the page (TenantStateReader.listPage) with their counts and limits.<br>3. UsageStateCalculator gives percent, over-80, over-100 and 'no limit set'; count the tenants over 80 percent.<br>4. Return the page with the cursor.<br>`forTenant`: Read the month's counts (MonthlyCountRepository) and the limits (TenantLimitService.read) for the tenant from the session or the caller; add percent and state from UsageStateCalculator. |
| Depends on | SortFilterWhitelist.assertSort (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02); RequestLimitsPolicy.assertWithin (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03); TenantStateReader.listPage (owner epic or framework; use the stand-in port until it exists); MonthlyCountRepository.listForMonth (ST-TNT02-004-BE-05); TenantLimitRepository.listForTenants (ST-TNT02-003-BE-06); UsageStateCalculator.percent (ST-TNT02-006-BE-05); TenantLimitService.read (ST-TNT02-003-BE-03) |
| Test first | Cases TC-TNT02-006-J01, TC-TNT02-006-J02, TC-TNT02-006-J03, TC-TNT02-006-J04, TC-TNT02-006-S02, TC-TNT02-006-S03. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/services/usage-report.service.ts` |
| OWASP | A04 · AC-SEC-TNT02-46-06 · A page size above the maximum or an unknown sort name is refused |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT02-006-J01, TC-TNT02-006-J02, TC-TNT02-006-J03, TC-TNT02-006-J04, TC-TNT02-006-S02, TC-TNT02-006-S03). The security test TC-TNT02-006-S03 of AC-SEC-TNT02-46-06 passes, and `@owasp A04 AC-SEC-TNT02-46-06` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-006-BE-05 UsageStateCalculator

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/tenants/src/services/usage-state-calculator.service.ts` (new). Test file: `backend/libs/tenants/src/services/usage-state-calculator.service.spec.ts`. |
| Classes and methods | UsageStateCalculator: stateOf, percent |
| What to do | `stateOf`: No limit gives 'no limit set'; percent below 80 gives within; 80 up to below 100 gives over 80; 100 or more gives reached.<br>`percent`: Count divided by limit times 100, rounded down to a whole number; a limit of 0 counts as reached when the count is 0 or more (to confirm). |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-TNT02-006. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/services/usage-state-calculator.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-006-BE-06 UsageExportPort

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/tenants/src/ports/usage-export.port.ts` (new). Test file: `backend/libs/tenants/src/ports/usage-export.port.spec.ts`. |
| Classes and methods | UsageExportPort: start |
| What to do | **Call DownloadPermissionGuard, FileStore** (LLD-EPIC-PLT-01) for control A01; do not rebuild it.<br>TBD-Future: starts the export as a background job (B16) and returns a short-lived address for the requesting Platform Administrator only (FileStore and DownloadPermissionGuard of the platform). |
| Depends on | FileStore.put (LLD-EPIC-PLT-01, ST-PLT01-004-BE-04); DownloadPermissionGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-004-BE-08) |
| Test first | Cases TC-TNT02-006-S04. Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/ports/usage-export.port.ts` |
| OWASP | A01 · AC-SEC-TNT02-46-07 · The exported file is reached only through a short-lived address for the requesting Platform Administrator |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT02-006-S04). The security test TC-TNT02-006-S04 of AC-SEC-TNT02-46-07 passes, and `@owasp A01 AC-SEC-TNT02-46-07` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-006-BE-07 InMemoryUsageExport

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/tenants/src/ports/usage-export.fakes.ts` (new). Test file: `backend/libs/tenants/src/ports/usage-export.fakes.spec.ts`. |
| Classes and methods | InMemoryUsageExport: start |
| What to do | `start`: Behave as the real class will, from the values given to seed(); keep everything in memory. |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-TNT02-006. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/ports/usage-export.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-TNT02-006-BE-01 | AC-US-TNT02-006-01, AC-US-TNT02-006-02, {blue}AC-US-TNT02-006-03, AC-US-TNT02-006-04, AC-US-TNT02-006-05, AC-US-TNT02-006-06 | TC-TNT02-006-P01, TC-TNT02-006-P02, TC-TNT02-006-P03, TC-TNT02-006-P04, TC-TNT02-006-S01, TC-TNT02-006-S02, TC-TNT02-006-C10 | `backend/apps/admin-api/src/controllers/tenants/platform-limits.controller.ts` | section 6, slice 6 |
| ST-TNT02-006-BE-02 | AC-US-TNT02-006-07 | TC-TNT02-006-S03 | `backend/apps/admin-api/src/dtos/tenants/limits-query.dto.ts` | section 6, slice 6 |
| ST-TNT02-006-BE-03 | - | - | `backend/apps/admin-api/src/transformer/usage-limits.transformer.ts` | section 6, slice 6 |
| ST-TNT02-006-BE-04 | AC-US-TNT02-006-01, AC-US-TNT02-006-02, {blue}AC-US-TNT02-006-03, AC-US-TNT02-006-04, AC-US-TNT02-006-06, AC-US-TNT02-006-07 | TC-TNT02-006-J01, TC-TNT02-006-J02, TC-TNT02-006-J03, TC-TNT02-006-J04, TC-TNT02-006-S02, TC-TNT02-006-S03 | `backend/libs/tenants/src/services/usage-report.service.ts` | section 6, slice 6 |
| ST-TNT02-006-BE-05 | - | - | `backend/libs/tenants/src/services/usage-state-calculator.service.ts` | section 6, slice 6 |
| ST-TNT02-006-BE-06 | {blue}AC-US-TNT02-006-08 | TC-TNT02-006-S04 | `backend/libs/tenants/src/ports/usage-export.port.ts` | section 6, slice 6 |
| ST-TNT02-006-BE-07 | - | - | `backend/libs/tenants/src/ports/usage-export.fakes.ts` | section 6, slice 6 |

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
| TBD-TNT02-01 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-TNT-02-models-limits-metering-v0.1.md, the story and the pseudo-code. |
