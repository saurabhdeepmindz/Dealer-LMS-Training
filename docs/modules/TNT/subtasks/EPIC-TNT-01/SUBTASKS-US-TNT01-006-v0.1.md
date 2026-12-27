# Sub-tasks · US-TNT01-006 Platform deletes an offboarded tenant's customer data and keys on the due date (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-TNT01-006** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-TNT01-006 Platform deletes an offboarded tenant's customer data and keys on the due date (phase 1) |
| Epic | EPIC-TNT-01 (Tenant onboarding and lifecycle) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md, slice 6; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 8 |
| Acceptance criteria | 2 (1 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-TNT01-05 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| {blue}AC-US-TNT01-006-01{/blue} | AC-TNT01-44-14 | {blue}Given the deletion date reached, when the offboarding-delete job runs, then customer data and keys of the tenant are removed, the offboarding record and history are kept for the agreed period (90 days assumed, Q-020), and a second run changes nothing.{/blue} | TC-TNT01-006-J01 | TC-TNT01-006-P01 | ST-TNT01-006-BE-01 |
| AC-US-TNT01-006-02 | AC-SEC-TNT01-44-06 | Given an offboarded tenant, when its customer data is deleted, then keys are deleted too, and no personal data of customers remains in backups beyond the stated period. | TC-TNT01-006-S01 (security) | - | ST-TNT01-006-BE-02, ST-TNT01-006-IN-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AuditWriter | ST-PLT01-012-BE-01 | ST-TNT01-006-BE-01, ST-TNT01-006-BE-02 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-TNT01-006-BE-07 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| OffboardingRecordRepository | ST-TNT01-005-BE-05 | ST-TNT01-006-BE-01 |

## 4. Work order (test first)

Start with card ST-TNT01-006-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-TNT01-006-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-TNT01-006-BE-07 | supporting unit test | CreateTenantDeletionStepMigration: up, down |
| 2 | ST-TNT01-006-BE-06 | supporting unit test | TenantDeletionStep: (model) |
| 3 | ST-TNT01-006-BE-03 | supporting unit test | TenantErasureStepPort: name, erase |
| 4 | ST-TNT01-006-BE-04 | supporting unit test | InMemoryErasureStep: name, erase |
| 5 | ST-TNT01-006-BE-05 | supporting unit test | TenantDeletionStepRepository: isDone, markDone |
| 6 | ST-TNT01-006-BE-01 | TC-TNT01-006-J01, TC-TNT01-006-P01 | OffboardingDeletionJob: run |
| 7 | ST-TNT01-006-BE-02 | TC-TNT01-006-S01 | TenantDataEraser: eraseStep, markDeleted |
| 8 | ST-TNT01-006-IN-01 | TC-TNT01-006-S01 | TenantOffboardingRunbook: (document: order of steps, backup expiry, how to prove deletion) |

## 5. The sub-tasks

### ST-TNT01-006-BE-01 OffboardingDeletionJob

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/scheduler-job/src/services/offboarding-deletion.service.ts` (new). Test file: `backend/apps/scheduler-job/src/services/offboarding-deletion.service.spec.ts`. |
| Classes and methods | OffboardingDeletionJob: run |
| What to do | `run`:<br>1. Select Offboarded tenants whose deletion date has passed and are not marked deleted (OffboardingRecordRepository.find).<br>2. For each registered TenantErasureStepPort: skip when TenantDeletionStepRepository.isDone, else TenantDataEraser.eraseStep; each step can be run again without harm.<br>3. When all steps are done TenantDataEraser.markDeleted (the record and the history stay) and AuditWriter.record.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | OffboardingRecordRepository.find (ST-TNT01-005-BE-05); TenantDeletionStepRepository.isDone (ST-TNT01-006-BE-05); TenantDataEraser.eraseStep (ST-TNT01-006-BE-02); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); TenantErasureStepPort (ST-TNT01-006-BE-03) |
| Test first | Cases TC-TNT01-006-J01, TC-TNT01-006-P01. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/apps/scheduler-job/src/services/offboarding-deletion.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT01-006-J01, TC-TNT01-006-P01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-006-BE-02 TenantDataEraser

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/tenants/src/services/tenant-data-eraser.service.ts` (new). Test file: `backend/libs/tenants/src/services/tenant-data-eraser.service.spec.ts`. |
| Classes and methods | TenantDataEraser: eraseStep, markDeleted |
| What to do | **New control A02, built here:** An offboarded tenant's customer data and keys are deleted on the due date; backups do not keep personal data beyond the period.<br>`eraseStep`: Delete customer data, progress, coupons and the tenant's keys (provider keys through SecretsStorePort.remove of LLD-EPIC-TNT-02); no personal data of customers stays in backups beyond the stated retention period (backup expiry is set by the platform foundation epic and walked through in the runbook).<br>`markDeleted`: Set deletedAt on the offboarding record; the record and the history stay (only the customer data goes); AuditWriter.record the result; running again changes nothing. |
| Depends on | TenantErasureStepPort.erase (ST-TNT01-006-BE-03); SecretsStorePort.remove (owner epic or framework; use the stand-in port until it exists); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01) |
| Test first | Cases TC-TNT01-006-S01. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/libs/tenants/src/services/tenant-data-eraser.service.ts` |
| OWASP | A02 · AC-SEC-TNT01-44-06 · An offboarded tenant's customer data and keys are deleted on the due date; backups do not keep personal data beyond the period |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT01-006-S01). The security test TC-TNT01-006-S01 of AC-SEC-TNT01-44-06 passes, and `@owasp A02 AC-SEC-TNT01-44-06` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-006-BE-03 TenantErasureStepPort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/tenants/src/ports/tenant-erasure-step.port.ts` (new). Test file: `backend/libs/tenants/src/ports/tenant-erasure-step.port.spec.ts`. |
| Classes and methods | TenantErasureStepPort: name, erase |
| What to do | Contract of name: input, answer and refusals as in the register of LLD section 3 (Each library that holds tenant data (customers, progress, coupons, keys) registers one step; steps must be repeatable.).<br>`name`: Contract of erase: input, answer and refusals as in the register of LLD section 3 (Each library that holds tenant data (customers, progress, coupons, keys) registers one step; steps must be repeatable.). |
| Depends on | none (can start at once) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-TNT01-006. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/libs/tenants/src/ports/tenant-erasure-step.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-006-BE-04 InMemoryErasureStep

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/tenants/src/ports/tenant-erasure-step.fakes.ts` (new). Test file: `backend/libs/tenants/src/ports/tenant-erasure-step.fakes.spec.ts`. |
| Classes and methods | InMemoryErasureStep: name, erase |
| What to do | `name`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`erase`: Behave as the real class will, from the values given to seed(); keep everything in memory. |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-TNT01-006. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/libs/tenants/src/ports/tenant-erasure-step.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-006-BE-05 TenantDeletionStepRepository

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/tenants/src/repositories/tenant-deletion-step/contract.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/tenants/src/repositories/tenant-deletion-step/contract.spec.ts`. |
| Classes and methods | TenantDeletionStepRepository: isDone, markDone |
| What to do | `isDone`:<br>1. Query table tenant_deletion_step through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: tenant_id, step, done_at<br>`markDone`:<br>1. Change table tenant_deletion_step with one conditional update (the WHERE clause holds the expected state), so that two callers at the same moment cannot both win; say how many rows changed.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: tenant_id, step, done_at |
| Depends on | TenantDeletionStep (ST-TNT01-006-BE-06) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-TNT01-006. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/libs/tenants/src/repositories/tenant-deletion-step/contract.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-006-BE-06 TenantDeletionStep

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/tenants/src/models/tenant-deletion-step.model.ts` (new). Test file: `backend/libs/tenants/src/models/tenant-deletion-step.model.spec.ts`. |
| Classes and methods | TenantDeletionStep: (model) |
| What to do | 1. LLD says: (model)<br>2. Table tenant_deletion_step: tenant_id, step, done_at<br>3. Rule: Lets the deletion job repeat safely |
| Depends on | none (can start at once) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-TNT01-006. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/libs/tenants/src/models/tenant-deletion-step.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-006-BE-07 CreateTenantDeletionStepMigration

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/migrations/YYYYMMDDHHmm_create_tenant_deletion_step.ts` (new). |
| Classes and methods | CreateTenantDeletionStepMigration: up, down |
| What to do | `up`:<br>1. Create table tenant_deletion_step with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>2. Columns of tenant_deletion_step: tenant_id, step, done_at<br>`down`: Drop tenant_deletion_step in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-TNT01-006. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_tenant_deletion_step.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-006-IN-01 TenantOffboardingRunbook

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `docs/runbooks/tenant-offboarding-runbook.md` (new). |
| Classes and methods | TenantOffboardingRunbook: (document: order of steps, backup expiry, how to prove deletion) |
| What to do | 1. Write the order of the steps: stop access, wait for the deletion date, run OffboardingDeletionJob, check every erasure step is done.<br>2. Write how long backups keep data (set by the platform foundation) and how to prove deletion: the step list, the audit entry and the record that stays.<br>3. Mark the retention days as to confirm (TBD-TNT01-05). |
| Depends on | OffboardingDeletionJob (ST-TNT01-006-BE-01) |
| Test first | Cases TC-TNT01-006-S01. Review: the reviewer signs the document once; no test code. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/docs/runbooks/tenant-offboarding-runbook.md` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT01-006-S01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-TNT01-006-BE-01 | {blue}AC-US-TNT01-006-01 | TC-TNT01-006-J01, TC-TNT01-006-P01 | `backend/apps/scheduler-job/src/services/offboarding-deletion.service.ts` | section 6, slice 6 |
| ST-TNT01-006-BE-02 | AC-US-TNT01-006-02 | TC-TNT01-006-S01 | `backend/libs/tenants/src/services/tenant-data-eraser.service.ts` | section 6, slice 6 |
| ST-TNT01-006-BE-03 | - | - | `backend/libs/tenants/src/ports/tenant-erasure-step.port.ts` | section 6, slice 6 |
| ST-TNT01-006-BE-04 | - | - | `backend/libs/tenants/src/ports/tenant-erasure-step.fakes.ts` | section 6, slice 6 |
| ST-TNT01-006-BE-05 | - | - | `backend/libs/tenants/src/repositories/tenant-deletion-step/contract.ts` | section 6, slice 6 |
| ST-TNT01-006-BE-06 | - | - | `backend/libs/tenants/src/models/tenant-deletion-step.model.ts` | section 6, slice 6 |
| ST-TNT01-006-BE-07 | - | - | `backend/migrations/YYYYMMDDHHmm_create_tenant_deletion_step.ts` | section 6, slice 6 |
| ST-TNT01-006-IN-01 | AC-US-TNT01-006-02 | TC-TNT01-006-S01 | `docs/runbooks/tenant-offboarding-runbook.md` | section 6, slice 6 |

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
| P-11 | Alignment with written LLDs: (a) LLD-EPIC-TEN-01 has no DefaultProgrammePort.create; (b) LLD-EPIC-CUS-01 has no customer count per tenant; (c) no LLD holds a TenantErasureStepPort step; (d) LLD-EPIC-INT-01 revokes one key at a time, no revokeAll; (e) LLD-EPIC-PLT-02 expects the open operation to call TenantReadiness.assertCanOpen (ST-PLT02-003-BE-02) and this epic has no such operation | {blue}(a) adapter over ProgrammeDefaults and ProgrammeSettingsService.save; (b) add countByTenant to CustomerRepository; (c) each owner adds a step row; (d) INT-01 adds revokeAllForTenant; (e) CreateTenantService calls assertCanOpen before it sets Active{/blue} | open |
| TBD-TNT01-05 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md, the story and the pseudo-code. |
