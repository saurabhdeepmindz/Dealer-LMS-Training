# Sub-tasks · US-TNT02-004 Platform counts every use per tenant and month (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-TNT02-004** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-TNT02-004 Platform counts every use per tenant and month (phase 1) |
| Epic | EPIC-TNT-02 (Models, limits and metering) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-TNT-02-models-limits-metering-v0.1.md, slice 4; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 10 |
| Acceptance criteria | 4 (1 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-TNT02-02 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-TNT02-004-01 | AC-TNT02-45-11 | Given an answer engine, speech service or fallback model is used for a tenant, when the use ends, then one count is added to that tenant, month and engine. | TC-TNT02-004-J01 | TC-TNT02-004-P01 | ST-TNT02-004-BE-01 |
| {blue}AC-US-TNT02-004-02{/blue} | AC-TNT02-46-02 | {blue}Given the platform counts per tenant and month, then it counts active customers, sessions, assistant questions, speech minutes and messages sent, and the counts of one tenant never include another tenant's use.{/blue} | TC-TNT02-004-J02 | TC-TNT02-004-P02 | ST-TNT02-004-BE-01 |
| AC-US-TNT02-004-03 | AC-TNT02-X-02 | Given the usage roll-up has run, then its counts equal the counts rebuilt from the use records of the same month, and a rerun does not double count. | TC-TNT02-004-J03 | TC-TNT02-004-P03 | ST-TNT02-004-BE-01 |
| AC-US-TNT02-004-04 | AC-SEC-TNT02-X-02 | Given a count or a limit of one tenant, when logs or reports are written, then no customer name, mobile number or provider key is in them. | TC-TNT02-004-S01 (security) | - | ST-TNT02-004-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| MaskedLogger | ST-PLT01-011-BE-03 | ST-TNT02-004-BE-01 |
| TenantContext | ST-PLT01-001-BE-09 | ST-TNT02-004-BE-04 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-TNT02-004-BE-09, ST-TNT02-004-BE-10 |
| TransactionHelper | ST-PLT01-006-BE-01 | ST-TNT02-004-BE-01, ST-TNT02-004-BE-02 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| WarningRaiser | ST-TNT02-005-BE-02 | ST-TNT02-004-BE-08 |
| UsageWarningNotifier | ST-TNT02-010-BE-01 | ST-TNT02-004-BE-08 |

## 4. Work order (test first)

Start with card ST-TNT02-004-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-TNT02-004-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-TNT02-004-BE-09 | supporting unit test | CreateUsageRecordMigration: up, down |
| 2 | ST-TNT02-004-BE-10 | supporting unit test | CreateMonthlyCountMigration: up, down |
| 3 | ST-TNT02-004-BE-06 | supporting unit test | UsageRecord: (model) |
| 4 | ST-TNT02-004-BE-07 | supporting unit test | MonthlyCount: (model) |
| 5 | ST-TNT02-004-BE-04 | supporting unit test | UsageRecordRepository: insertOnce, sumByMonth |
| 6 | ST-TNT02-004-BE-05 | supporting unit test | MonthlyCountRepository: upsert, forTenant, listForMonth |
| 7 | ST-TNT02-004-BE-01 | TC-TNT02-004-J01, TC-TNT02-004-P01, TC-TNT02-004-J02, TC-TNT02-004-P02, TC-TNT02-004-J03, TC-TNT02-004-P03, TC-TNT02-004-S01 | UsageMeter: record, liveCount |
| 8 | ST-TNT02-004-BE-02 | supporting unit test | LiveCounter: increment, read, rebuild |
| 9 | ST-TNT02-004-BE-03 | supporting unit test | Capability: (enum: assistant questions, model calls, speech minutes) |
| 10 | ST-TNT02-004-BE-08 | supporting unit test | UsageRollupJob: run |

## 5. The sub-tasks

### ST-TNT02-004-BE-01 UsageMeter

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/tenants/src/services/usage-meter.service.ts` (new). Test file: `backend/libs/tenants/src/services/usage-meter.service.spec.ts`. |
| Classes and methods | UsageMeter: record, liveCount |
| What to do | **Call LogMasker, SensitiveFieldList, MaskedLogger** (LLD-EPIC-PLT-01) for control A02; do not rebuild it.<br>`record`:<br>1. UsageRecordRepository.insertOnce(useId): a use id already seen is ignored.<br>2. In TransactionHelper.run write the record; register LiveCounter.increment with TransactionHelper.afterCommit so a rollback never raises the counter.<br>3. The record holds tenant, capability, engine, amount and time only: no customer name, number or provider key reaches a record, a log line (MaskedLogger) or a report.<br>`liveCount`: Return LiveCounter.read for tenant, capability and the current month.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | UsageRecordRepository.insertOnce (ST-TNT02-004-BE-04); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); LiveCounter.increment (ST-TNT02-004-BE-02); MaskedLogger.log (LLD-EPIC-PLT-01, ST-PLT01-011-BE-03) |
| Test first | Cases TC-TNT02-004-J01, TC-TNT02-004-J02, TC-TNT02-004-J03, TC-TNT02-004-P01, TC-TNT02-004-P02, TC-TNT02-004-P03, TC-TNT02-004-S01. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/services/usage-meter.service.ts` |
| OWASP | A02 · AC-SEC-TNT02-X-02 · No customer name, mobile number or provider key is in a count, log or report |
| Rollback test | Make the second write fail and show that the first is undone (one transaction); a supporting test that carries US-TNT02-004. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT02-004-J01, TC-TNT02-004-J02, TC-TNT02-004-J03, TC-TNT02-004-P01, TC-TNT02-004-P02, TC-TNT02-004-P03, TC-TNT02-004-S01). The security test TC-TNT02-004-S01 of AC-SEC-TNT02-X-02 passes, and `@owasp A02 AC-SEC-TNT02-X-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-004-BE-02 LiveCounter

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/tenants/src/services/live-counter.service.ts` (new). Test file: `backend/libs/tenants/src/services/live-counter.service.spec.ts`. |
| Classes and methods | LiveCounter: increment, read, rebuild |
| What to do | `increment`: Add the amount to the cache counter of tenant, capability and month; called only after the commit (TransactionHelper.afterCommit).<br>`read`: Return the cache value; when the entry is missing call rebuild once and return the result.<br>`rebuild`: Sum the usage records of the month (UsageRecordRepository.sumByMonth) and set the counter; running again gives the same number. |
| Depends on | TransactionHelper.afterCommit (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); UsageRecordRepository.sumByMonth (ST-TNT02-004-BE-04) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-TNT02-004. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/services/live-counter.service.ts` |
| Rollback test | Make the second write fail and show that the first is undone (one transaction); a supporting test that carries US-TNT02-004. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-004-BE-03 Capability

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/tenants/src/enums/capability.enum.ts` (new). Test file: `backend/libs/tenants/src/enums/capability.enum.spec.ts`. |
| Classes and methods | Capability: (enum: assistant questions, model calls, speech minutes) |
| What to do | 1. LLD says: (enum: assistant questions, model calls, speech minutes)<br>2. Per the LLD slice 4: (enum: assistant questions, model calls, speech minutes) |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-TNT02-004. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/enums/capability.enum.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-004-BE-04 UsageRecordRepository

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/tenants/src/repositories/usage-record/contract.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/tenants/src/repositories/usage-record/contract.spec.ts`. |
| Classes and methods | UsageRecordRepository: insertOnce, sumByMonth |
| What to do | `insertOnce`:<br>1. Insert the row(s) for table usage_record; tenant_id comes from TenantContext, never from the caller; return the stored row.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: use_id (unique), tenant_id, capability, engine, amount, used_at<br>`sumByMonth`:<br>1. Query table usage_record through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: use_id (unique), tenant_id, capability, engine, amount, used_at |
| Depends on | TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); UsageRecord (ST-TNT02-004-BE-06) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-TNT02-004. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/repositories/usage-record/contract.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-004-BE-05 MonthlyCountRepository

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/tenants/src/repositories/monthly-count/contract.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/tenants/src/repositories/monthly-count/contract.spec.ts`. |
| Classes and methods | MonthlyCountRepository: upsert, forTenant, listForMonth |
| What to do | `upsert`:<br>1. Query table monthly_count through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: tenant_id, month, capability, amount, updated_at<br>`forTenant`:<br>1. Query table monthly_count through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: tenant_id, month, capability, amount, updated_at<br>`listForMonth`:<br>1. Query table monthly_count through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: tenant_id, month, capability, amount, updated_at |
| Depends on | MonthlyCount (ST-TNT02-004-BE-07) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-TNT02-004. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/repositories/monthly-count/contract.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-004-BE-06 UsageRecord

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/tenants/src/models/usage-record.model.ts` (new). Test file: `backend/libs/tenants/src/models/usage-record.model.spec.ts`. |
| Classes and methods | UsageRecord: (model) |
| What to do | 1. LLD says: (model)<br>2. Table usage_record: use_id (unique), tenant_id, capability, engine, amount, used_at<br>3. Rule: No customer name, number or key (criterion X-02) |
| Depends on | none (can start at once) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-TNT02-004. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/models/usage-record.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-004-BE-07 MonthlyCount

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/tenants/src/models/monthly-count.model.ts` (new). Test file: `backend/libs/tenants/src/models/monthly-count.model.spec.ts`. |
| Classes and methods | MonthlyCount: (model) |
| What to do | 1. LLD says: (model)<br>2. Table monthly_count: tenant_id, month, capability, amount, updated_at<br>3. Rule: Rebuilt by the roll-up; running twice gives the same numbers |
| Depends on | none (can start at once) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-TNT02-004. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/models/monthly-count.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-004-BE-08 UsageRollupJob

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/scheduler-job/src/services/usage-rollup.service.ts` (new). Test file: `backend/apps/scheduler-job/src/services/usage-rollup.service.spec.ts`. |
| Classes and methods | UsageRollupJob: run |
| What to do | `run`:<br>1. Hourly, for each tenant and capability sum the records of the month (UsageRecordRepository.sumByMonth) and MonthlyCountRepository.upsert; running again gives the same numbers.<br>2. At the first moment of a new month the live counters start at zero (LiveCounter.rebuild from the new month's records).<br>3. Call WarningRaiser.raiseDue (slice 5) and UsageWarningNotifier.deliver (slice 10). |
| Depends on | UsageRecordRepository.sumByMonth (ST-TNT02-004-BE-04); MonthlyCountRepository.upsert (ST-TNT02-004-BE-05); LiveCounter.rebuild (ST-TNT02-004-BE-02); WarningRaiser.raiseDue (ST-TNT02-005-BE-02); UsageWarningNotifier.deliver (ST-TNT02-010-BE-01) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-TNT02-004. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/apps/scheduler-job/src/services/usage-rollup.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-004-BE-09 CreateUsageRecordMigration

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/migrations/YYYYMMDDHHmm_create_usage_record.ts` (new). |
| Classes and methods | CreateUsageRecordMigration: up, down |
| What to do | `up`:<br>1. Create table usage_record with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>2. Columns of usage_record: use_id (unique), tenant_id, capability, engine, amount, used_at<br>3. Create table monthly_count with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>4. Columns of monthly_count: tenant_id, month, capability, amount, updated_at<br>`down`: Drop usage_record, monthly_count in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-TNT02-004. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_usage_record.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-004-BE-10 CreateMonthlyCountMigration

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/migrations/YYYYMMDDHHmm_create_monthly_count.ts` (new). |
| Classes and methods | CreateMonthlyCountMigration: up, down |
| What to do | `up`:<br>1. Create table usage_record with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>2. Columns of usage_record: use_id (unique), tenant_id, capability, engine, amount, used_at<br>3. Create table monthly_count with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>4. Columns of monthly_count: tenant_id, month, capability, amount, updated_at<br>`down`: Drop usage_record, monthly_count in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-TNT02-004. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_monthly_count.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-TNT02-004-BE-01 | AC-US-TNT02-004-01, {blue}AC-US-TNT02-004-02, AC-US-TNT02-004-03, AC-US-TNT02-004-04 | TC-TNT02-004-J01, TC-TNT02-004-P01, TC-TNT02-004-J02, TC-TNT02-004-P02, TC-TNT02-004-J03, TC-TNT02-004-P03, TC-TNT02-004-S01 | `backend/libs/tenants/src/services/usage-meter.service.ts` | section 6, slice 4 |
| ST-TNT02-004-BE-02 | - | - | `backend/libs/tenants/src/services/live-counter.service.ts` | section 6, slice 4 |
| ST-TNT02-004-BE-03 | - | - | `backend/libs/tenants/src/enums/capability.enum.ts` | section 6, slice 4 |
| ST-TNT02-004-BE-04 | - | - | `backend/libs/tenants/src/repositories/usage-record/contract.ts` | section 6, slice 4 |
| ST-TNT02-004-BE-05 | - | - | `backend/libs/tenants/src/repositories/monthly-count/contract.ts` | section 6, slice 4 |
| ST-TNT02-004-BE-06 | - | - | `backend/libs/tenants/src/models/usage-record.model.ts` | section 6, slice 4 |
| ST-TNT02-004-BE-07 | - | - | `backend/libs/tenants/src/models/monthly-count.model.ts` | section 6, slice 4 |
| ST-TNT02-004-BE-08 | - | - | `backend/apps/scheduler-job/src/services/usage-rollup.service.ts` | section 6, slice 4 |
| ST-TNT02-004-BE-09 | - | - | `backend/migrations/YYYYMMDDHHmm_create_usage_record.ts` | section 6, slice 4 |
| ST-TNT02-004-BE-10 | - | - | `backend/migrations/YYYYMMDDHHmm_create_monthly_count.ts` | section 6, slice 4 |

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
