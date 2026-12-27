# Sub-tasks · US-TNT02-005 Platform warns at 80 percent and stops a capability at its limit (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-TNT02-005** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-TNT02-005 Platform warns at 80 percent and stops a capability at its limit (phase 1) |
| Epic | EPIC-TNT-02 (Models, limits and metering) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-TNT-02-models-limits-metering-v0.1.md, slice 5; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 5 |
| Acceptance criteria | 7 (1 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-TNT02-02 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| {blue}AC-US-TNT02-005-01{/blue} | AC-TNT02-46-07 | {blue}Given a tenant has used 80 percent or more of a limit, when the usage roll-up runs, then a warning is raised once for that tenant, capability and month, and goes to the tenant's administrators and the platform administrator.{/blue} | TC-TNT02-005-J01 | TC-TNT02-005-P01 | ST-TNT02-005-BE-01 |
| AC-US-TNT02-005-02 | AC-TNT02-46-08 | Given a tenant has reached 100 percent of a limit, when a customer or the assistant uses that capability, then the use is refused with a clear message that names the capability and when it resets. | TC-TNT02-005-J02 | TC-TNT02-005-P02 | ST-TNT02-005-BE-01 |
| AC-US-TNT02-005-03 | AC-TNT02-46-09 | Given the language-model fallback limit of a tenant is reached, when a question has no approved answer, then the assistant answers only from the standard answers and tells the customer so; the fallback model is not called. | TC-TNT02-005-J03 | TC-TNT02-005-P03 | ST-TNT02-005-BE-01 |
| AC-US-TNT02-005-04 | AC-TNT02-46-11 | Given a tenant with no limit set for a capability, when its use is checked, then the capability is allowed, counted and never refused or warned. | TC-TNT02-005-J04 | TC-TNT02-005-P04 | ST-TNT02-005-BE-01 |
| AC-US-TNT02-005-05 | AC-TNT02-38-02 | Given the figure of a capability is 80 percent or more of its limit, then the state is 'near limit'; at 100 percent it is 'limit reached'. | TC-TNT02-005-J05 | TC-TNT02-005-P05 | ST-TNT02-005-BE-01 |
| {blue}AC-US-TNT02-005-06{/blue} | AC-TNT02-38-03 | {blue}Given a capability has reached its limit, when a customer of this tenant uses it, then the use is refused with a clear message, and the assistant answers from approved content only.{/blue} | TC-TNT02-005-J06 | TC-TNT02-005-P06 | ST-TNT02-005-BE-01 |
| AC-US-TNT02-005-07 | AC-SEC-TNT02-X-01 | Given the usage roll-up or the limit check fails inside the platform, when the chat asks whether a capability may be used, then the answer is 'not allowed' for the paid capabilities (fail closed), and the assistant answers from approved content only. | TC-TNT02-005-S01 (security) | - | ST-TNT02-005-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| FailClosedRunner | ST-PLT01-007-BE-04 | ST-TNT02-005-BE-01 |
| TenantContext | ST-PLT01-001-BE-09 | ST-TNT02-005-BE-03 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-TNT02-005-BE-05 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| LimitSnapshotCache | ST-TNT02-003-BE-05 | ST-TNT02-005-BE-01 |
| LiveCounter | ST-TNT02-004-BE-02 | ST-TNT02-005-BE-01 |
| UsageStateCalculator | ST-TNT02-006-BE-05 | ST-TNT02-005-BE-01, ST-TNT02-005-BE-02 |

## 4. Work order (test first)

Start with card ST-TNT02-005-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-TNT02-005-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-TNT02-005-BE-05 | supporting unit test | CreateUsageWarningMigration: up, down |
| 2 | ST-TNT02-005-BE-04 | supporting unit test | UsageWarning: (model) |
| 3 | ST-TNT02-005-BE-03 | supporting unit test | UsageWarningRepository: existsFor, insert, listUnsent, markSent |
| 4 | ST-TNT02-005-BE-01 | TC-TNT02-005-J01, TC-TNT02-005-P01, TC-TNT02-005-J02, TC-TNT02-005-P02, TC-TNT02-005-J03, TC-TNT02-005-P03, TC-TNT02-005-J04, TC-TNT02-005-P04, TC-TNT02-005-J05, TC-TNT02-005-P05, TC-TNT02-005-J06, TC-TNT02-005-P06, TC-TNT02-005-S01 | LimitChecker: mayUse |
| 5 | ST-TNT02-005-BE-02 | supporting unit test | WarningRaiser: raiseDue |

## 5. The sub-tasks

### ST-TNT02-005-BE-01 LimitChecker

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/tenants/src/services/limit-checker.service.ts` (new). Test file: `backend/libs/tenants/src/services/limit-checker.service.spec.ts`. |
| Classes and methods | LimitChecker: mayUse |
| What to do | **Call FailClosedRunner** (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04) for control A04; do not rebuild it.<br>`mayUse`:<br>1. Run inside FailClosedRunner.run: any error means 'not allowed' for the paid capabilities (the assistant keeps answering from approved content only).<br>2. Read the tenant's snapshot (LimitSnapshotCache.get): a switch that is off refuses.<br>3. No limit set: allow and count.<br>4. Compare LiveCounter.read with the limit: at or above 100 percent refuse with the capability and the reset date; otherwise allow.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | FailClosedRunner.run (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04); LimitSnapshotCache.get (ST-TNT02-003-BE-05); LiveCounter.read (ST-TNT02-004-BE-02); UsageStateCalculator.stateOf (ST-TNT02-006-BE-05) |
| Test first | Cases TC-TNT02-005-J01, TC-TNT02-005-J02, TC-TNT02-005-J03, TC-TNT02-005-J04, TC-TNT02-005-J05, TC-TNT02-005-J06, TC-TNT02-005-P01, TC-TNT02-005-P02, TC-TNT02-005-P03, TC-TNT02-005-P04, TC-TNT02-005-P05, TC-TNT02-005-P06, TC-TNT02-005-S01. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/services/limit-checker.service.ts` |
| OWASP | A04 · AC-SEC-TNT02-X-01 · If the check or the roll-up fails, paid capabilities are 'not allowed' (fail closed); the assistant keeps answering from approved content |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT02-005-J01, TC-TNT02-005-J02, TC-TNT02-005-J03, TC-TNT02-005-J04, TC-TNT02-005-J05, TC-TNT02-005-J06, TC-TNT02-005-P01, TC-TNT02-005-P02, TC-TNT02-005-P03, TC-TNT02-005-P04, TC-TNT02-005-P05, TC-TNT02-005-P06, TC-TNT02-005-S01). The security test TC-TNT02-005-S01 of AC-SEC-TNT02-X-01 passes, and `@owasp A04 AC-SEC-TNT02-X-01` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-005-BE-02 WarningRaiser

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/tenants/src/services/warning-raiser.service.ts` (new). Test file: `backend/libs/tenants/src/services/warning-raiser.service.spec.ts`. |
| Classes and methods | WarningRaiser: raiseDue |
| What to do | `raiseDue`: For each tenant and capability at 80 percent or more with no warning this month: UsageWarningRepository.insert (one row per tenant, capability and month). Called by the roll-up. |
| Depends on | UsageWarningRepository.existsFor (ST-TNT02-005-BE-03); UsageStateCalculator.stateOf (ST-TNT02-006-BE-05) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-TNT02-005. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/services/warning-raiser.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-005-BE-03 UsageWarningRepository

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/tenants/src/repositories/usage-warning/contract.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/tenants/src/repositories/usage-warning/contract.spec.ts`. |
| Classes and methods | UsageWarningRepository: existsFor, insert, listUnsent, markSent |
| What to do | `existsFor`:<br>1. Query table usage_warning through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: tenant_id, capability, month, raised_at, sent_at<br>`insert`:<br>1. Insert the row(s) for table usage_warning; tenant_id comes from TenantContext, never from the caller; return the stored row.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: tenant_id, capability, month, raised_at, sent_at<br>`listUnsent`:<br>1. Query table usage_warning through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: tenant_id, capability, month, raised_at, sent_at<br>`markSent`:<br>1. Change table usage_warning with one conditional update (the WHERE clause holds the expected state), so that two callers at the same moment cannot both win; say how many rows changed.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: tenant_id, capability, month, raised_at, sent_at |
| Depends on | TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); UsageWarning (ST-TNT02-005-BE-04) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-TNT02-005. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/repositories/usage-warning/contract.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-005-BE-04 UsageWarning

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/tenants/src/models/usage-warning.model.ts` (new). Test file: `backend/libs/tenants/src/models/usage-warning.model.spec.ts`. |
| Classes and methods | UsageWarning: (model) |
| What to do | 1. LLD says: (model)<br>2. Table usage_warning: tenant_id, capability, month, raised_at, sent_at<br>3. Rule: One per tenant, capability and month |
| Depends on | none (can start at once) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-TNT02-005. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/models/usage-warning.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-005-BE-05 CreateUsageWarningMigration

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/migrations/YYYYMMDDHHmm_create_usage_warning.ts` (new). |
| Classes and methods | CreateUsageWarningMigration: up, down |
| What to do | `up`:<br>1. Create table usage_warning with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>2. Columns of usage_warning: tenant_id, capability, month, raised_at, sent_at<br>`down`: Drop usage_warning in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-TNT02-005. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_usage_warning.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-TNT02-005-BE-01 | {blue}AC-US-TNT02-005-01, AC-US-TNT02-005-02, AC-US-TNT02-005-03, AC-US-TNT02-005-04, AC-US-TNT02-005-05, {blue}AC-US-TNT02-005-06, AC-US-TNT02-005-07 | TC-TNT02-005-J01, TC-TNT02-005-P01, TC-TNT02-005-J02, TC-TNT02-005-P02, TC-TNT02-005-J03, TC-TNT02-005-P03, TC-TNT02-005-J04, TC-TNT02-005-P04, TC-TNT02-005-J05, TC-TNT02-005-P05, TC-TNT02-005-J06, TC-TNT02-005-P06, TC-TNT02-005-S01 | `backend/libs/tenants/src/services/limit-checker.service.ts` | section 6, slice 5 |
| ST-TNT02-005-BE-02 | - | - | `backend/libs/tenants/src/services/warning-raiser.service.ts` | section 6, slice 5 |
| ST-TNT02-005-BE-03 | - | - | `backend/libs/tenants/src/repositories/usage-warning/contract.ts` | section 6, slice 5 |
| ST-TNT02-005-BE-04 | - | - | `backend/libs/tenants/src/models/usage-warning.model.ts` | section 6, slice 5 |
| ST-TNT02-005-BE-05 | - | - | `backend/migrations/YYYYMMDDHHmm_create_usage_warning.ts` | section 6, slice 5 |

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
| TBD-TNT02-02 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-TNT-02-models-limits-metering-v0.1.md, the story and the pseudo-code. |
