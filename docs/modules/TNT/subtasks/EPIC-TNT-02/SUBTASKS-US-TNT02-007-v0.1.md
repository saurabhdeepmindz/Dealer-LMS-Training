# Sub-tasks · US-TNT02-007 Tenant administrator reads the tenant's own usage against its limits (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-TNT02-007** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-TNT02-007 Tenant administrator reads the tenant's own usage against its limits (phase 1) |
| Epic | EPIC-TNT-02 (Models, limits and metering) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-TNT-02-models-limits-metering-v0.1.md, slice 7; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 4 |
| Acceptance criteria | 7 (2 security) |
| Contracts | API-RES-06 |
| Items decided later (TBD) | TBD-TNT02-01 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-TNT02-007-01 | AC-TNT02-38-01 | Given a signed-in Tenant Administrator, when they call API-RES-06 for this month or last month, then the response holds, for their own tenant only, the assistant questions, language-model calls and speech minutes used, the limit of each, the percent used and what is left. | TC-TNT02-007-J01 | TC-TNT02-007-P01 | ST-TNT02-007-BE-01 |
| AC-US-TNT02-007-02 | AC-TNT02-38-02 | Given the figure of a capability is 80 percent or more of its limit, then the response marks it 'near limit'; at 100 percent it marks it 'limit reached'. | TC-TNT02-007-J02 | TC-TNT02-007-P02 | ST-TNT02-007-BE-01 |
| AC-US-TNT02-007-03 | AC-TNT02-38-04 | Given the tenant has had no use in the chosen period, then API-RES-06 returns every figure as zero with its limit and no error. | TC-TNT02-007-J03 | TC-TNT02-007-P03 | ST-TNT02-007-BE-01 |
| {blue}AC-US-TNT02-007-04{/blue} | AC-TNT02-38-05 | {blue}Given the Tenant Administrator starts an export of their usage for a period (API-RES-07 (US-TEN03-005)) and later reads it (API-RES-08 (US-TEN03-005)), then they get a file of their own tenant's usage only.{/blue} | TC-TNT02-007-J04 | TC-TNT02-007-P04 | ST-TNT02-007-BE-01 |
| AC-US-TNT02-007-05 | AC-TNT02-38-08 | Given a Tenant Administrator, when they try to change a limit or a switch through any operation of this epic, then it is refused: only the platform owner sets limits. | TC-TNT02-007-J05 | TC-TNT02-007-P05 | ST-TNT02-007-BE-01 |
| AC-US-TNT02-007-06 | AC-SEC-TNT02-38-01 | Given a Tenant Administrator, when they change a tenant id or customer id in the request to API-RES-06, API-RES-07 (US-TEN03-005) or API-RES-08 (US-TEN03-005), then only their own tenant's data is returned or changed. | TC-TNT02-007-S01 (security) | - | ST-TNT02-007-BE-01, ST-TNT02-007-BE-02 |
| AC-US-TNT02-007-07 | AC-SEC-TNT02-38-02 | Given a caller who is not a Tenant Administrator or Platform Administrator, when they call API-RES-06, then the call is refused with the standard error and a security-log entry. | TC-TNT02-007-S02 (security) | - | ST-TNT02-007-BE-01 |

| Contract | Contract check | Card |
|---|---|---|
| API-RES-06 | TC-TNT02-007-C06 | ST-TNT02-007-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| ResponseMapper | ST-PLT01-011-BE-04 | ST-TNT02-007-BE-03 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-TNT02-007-BE-01 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-TNT02-007-BE-02 |
| TenantContext | ST-PLT01-001-BE-09 | ST-TNT02-007-BE-01 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| UsageReportService | ST-TNT02-006-BE-04 | ST-TNT02-007-BE-01 |
| UsageStateCalculator | ST-TNT02-006-BE-05 | ST-TNT02-007-BE-01 |

## 4. Work order (test first)

Start with card ST-TNT02-007-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-TNT02-007-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-TNT02-007-BE-04 | supporting unit test | UsagePeriodPolicy: resolve, resetDate |
| 2 | ST-TNT02-007-BE-02 | TC-TNT02-007-S01 | UsageReportQueryDto: (query class: period; result class) |
| 3 | ST-TNT02-007-BE-03 | supporting unit test | TenantUsageTransformer: toItems |
| 4 | ST-TNT02-007-BE-01 | TC-TNT02-007-J01, TC-TNT02-007-P01, TC-TNT02-007-J02, TC-TNT02-007-P02, TC-TNT02-007-J03, TC-TNT02-007-P03, TC-TNT02-007-J04, TC-TNT02-007-P04, TC-TNT02-007-J05, TC-TNT02-007-P05, TC-TNT02-007-S01, TC-TNT02-007-S02, TC-TNT02-007-C06 | TenantUsageController: read |

## 5. The sub-tasks

### ST-TNT02-007-BE-01 TenantUsageController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/admin-api/src/controllers/reports/tenant-usage.controller.ts` (new). Test file: `backend/apps/admin-api/src/controllers/reports/tenant-usage.controller.spec.ts`. |
| Classes and methods | TenantUsageController: read |
| What to do | **Call TenantContext** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09) for control A01; do not rebuild it.<br>**Call RouteGuard, RbacMatrix** (LLD-EPIC-PLT-01) for control A01; do not rebuild it.<br>`read`:<br>1. Permission reports.usage.read (RouteGuard): any other role gets the standard refusal and a security-log entry.<br>2. The tenant is read from the session (TenantContext.requireTenant), never from the request, so a changed tenant id has no effect.<br>3. UsagePeriodPolicy.resolve (this month or last month).<br>4. UsageReportService.forTenant (slice 6), then the transformer adds percent, left, state and the reset date.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); UsagePeriodPolicy.resolve (ST-TNT02-007-BE-04); UsageReportService.forTenant (ST-TNT02-006-BE-04); UsageStateCalculator.stateOf (ST-TNT02-006-BE-05); UsageReportQueryDto (ST-TNT02-007-BE-02); TenantUsageTransformer (ST-TNT02-007-BE-03) |
| Test first | Cases TC-TNT02-007-C06, TC-TNT02-007-J01, TC-TNT02-007-J02, TC-TNT02-007-J03, TC-TNT02-007-J04, TC-TNT02-007-J05, TC-TNT02-007-P01, TC-TNT02-007-P02, TC-TNT02-007-P03, TC-TNT02-007-P04, TC-TNT02-007-P05, TC-TNT02-007-S01, TC-TNT02-007-S02. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/apps/admin-api/src/controllers/reports/tenant-usage.controller.ts` |
| OWASP | A01 · AC-SEC-TNT02-38-01; AC-SEC-TNT02-38-02 · A changed tenant id in the request has no effect: only the caller's tenant is read or changed; A caller who is not a Tenant Administrator or Platform Administrator is refused and logged |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT02-007-C06, TC-TNT02-007-J01, TC-TNT02-007-J02, TC-TNT02-007-J03, TC-TNT02-007-J04, TC-TNT02-007-J05, TC-TNT02-007-P01, TC-TNT02-007-P02, TC-TNT02-007-P03, TC-TNT02-007-P04, TC-TNT02-007-P05, TC-TNT02-007-S01, TC-TNT02-007-S02). The security test TC-TNT02-007-S01 of AC-SEC-TNT02-38-01 passes, and `@owasp A01 AC-SEC-TNT02-38-01` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-TNT02-007-S02 of AC-SEC-TNT02-38-02 passes, and `@owasp A01 AC-SEC-TNT02-38-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-007-BE-02 UsageReportQueryDto

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/admin-api/src/dtos/reports/usage-report.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/reports/usage-report.dto.spec.ts`. |
| Classes and methods | UsageReportQueryDto: (query class: period; result class) |
| What to do | 1. LLD says: (query class: period; result class)<br>2. The fields of API-RES-06 (name, type, required, rule):<br>3. field period (query) : this_month / last_month (or YYYY-MM) : required no : Default this month<br>4. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Cases TC-TNT02-007-S01. Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/apps/admin-api/src/dtos/reports/usage-report.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT02-007-S01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-007-BE-03 TenantUsageTransformer

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/apps/admin-api/src/transformer/tenant-usage.transformer.ts` (new). Test file: `backend/apps/admin-api/src/transformer/tenant-usage.transformer.spec.ts`. |
| Classes and methods | TenantUsageTransformer: toItems |
| What to do | `toItems`:<br>1. Return only what the contract answers: 200 {data:{period, resetsOn, items:[{capability: assistantQuestions/languageModelCalls/speechMinutes, used, limit (or null), percentUsed, left, state: within/near_limit/limit_reached/no_limit}]}} (suggested shape); the tenant is read from the session<br>2. Leave out every secret and every personal field (ResponseMapper rules); no stored value is copied as it is. |
| Depends on | ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) |
| Test first | Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. No case id of its own: it carries US-TNT02-007. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/apps/admin-api/src/transformer/tenant-usage.transformer.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-007-BE-04 UsagePeriodPolicy

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/tenants/src/policies/usage-period.policy.ts` (new). Test file: `backend/libs/tenants/src/policies/usage-period.policy.spec.ts`. |
| Classes and methods | UsagePeriodPolicy: resolve, resetDate |
| What to do | `resolve`: Accept 'this' or 'last' only (anything else is refused by the whitelist); return the first day of that month in the platform time zone (suggested UTC, to confirm).<br>`resetDate`: Return the first day of the next month at 00:00 in the same time zone; the tenant page shows it with a reached limit. |
| Depends on | none (can start at once) |
| Test first | Unit test: each rule at its limit, one below and one above. No case id of its own: it carries US-TNT02-007. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/policies/usage-period.policy.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-TNT02-007-BE-01 | AC-US-TNT02-007-01, AC-US-TNT02-007-02, AC-US-TNT02-007-03, {blue}AC-US-TNT02-007-04, AC-US-TNT02-007-05, AC-US-TNT02-007-06, AC-US-TNT02-007-07 | TC-TNT02-007-J01, TC-TNT02-007-P01, TC-TNT02-007-J02, TC-TNT02-007-P02, TC-TNT02-007-J03, TC-TNT02-007-P03, TC-TNT02-007-J04, TC-TNT02-007-P04, TC-TNT02-007-J05, TC-TNT02-007-P05, TC-TNT02-007-S01, TC-TNT02-007-S02, TC-TNT02-007-C06 | `backend/apps/admin-api/src/controllers/reports/tenant-usage.controller.ts` | section 6, slice 7 |
| ST-TNT02-007-BE-02 | AC-US-TNT02-007-06 | TC-TNT02-007-S01 | `backend/apps/admin-api/src/dtos/reports/usage-report.dto.ts` | section 6, slice 7 |
| ST-TNT02-007-BE-03 | - | - | `backend/apps/admin-api/src/transformer/tenant-usage.transformer.ts` | section 6, slice 7 |
| ST-TNT02-007-BE-04 | - | - | `backend/libs/tenants/src/policies/usage-period.policy.ts` | section 6, slice 7 |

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
