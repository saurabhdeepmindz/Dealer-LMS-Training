# Sub-tasks · US-PLT02-012 Content owner and platform administrator are told how correct and safe the assistant's answers are

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-PLT02-012** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-PLT02-012 Content owner and platform administrator are told how correct and safe the assistant's answers are |
| Epic | EPIC-PLT-02 (Platform foundation, rollout and monitoring) |
| Layer | Integration (back-end classes) |
| Story size | Medium |
| Built from | LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md, slice 12; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 8 |
| Acceptance criteria | 2 (0 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-PLT02-03, TBD-PLT02-06 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| {blue}AC-US-PLT02-012-01{/blue} | AC-PLT02-X-32 | {blue}Given a set of audited assistant answers before launch, when the audit is done, then at least 98 percent are correct and none is unsafe; if the share is below 98 percent or one answer is unsafe, the launch of the assistant is not approved until the cause is fixed and a new audit is run.{/blue} | - | TC-PLT02-012-P01 | ST-PLT02-012-BE-01 |
| AC-US-PLT02-012-02 | AC-PLT02-X-33 | Given the assistant is live, when answers are sampled each month, then the share of correct and safe answers is reported and a result below 98 percent or any unsafe answer is sent to the Content Owner and the platform administrator (the audit method itself is described in EPIC-CNT-03 and EPIC-CNT-04). | - | TC-PLT02-012-P02 | ST-PLT02-012-BE-01 |

| Contract | Contract check | Card |
|---|---|---|
| TBD-PLT02-03 | TC-PLT02-012-C03 | ST-PLT02-012-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| BaseModel | ST-PLT01-001-BE-10 | ST-PLT02-012-BE-06 |
| OutboxDispatcher | ST-PLT01-006-BE-05 | ST-PLT02-012-BE-08 |
| OutboxWriter | ST-PLT01-006-BE-02 | ST-PLT02-012-BE-08 |
| TenantContext | ST-PLT01-001-BE-09 | ST-PLT02-012-BE-06 |

## 4. Work order (test first)

Start with card ST-PLT02-012-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-PLT02-012-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-PLT02-012-BE-03 | supporting unit test | AuditedVerdictReaderPort: read |
| 2 | ST-PLT02-012-BE-04 | supporting unit test | InMemoryAuditedVerdictReader: seed, read |
| 3 | ST-PLT02-012-BE-06 | supporting unit test | AnswerQualityResultRepository: save, findByMonth, latest |
| 4 | ST-PLT02-012-BE-01 | TC-PLT02-012-E01, TC-PLT02-012-P01, TC-PLT02-012-E02, TC-PLT02-012-P02, TC-PLT02-012-C03 | AnswerQualityController: get |
| 5 | ST-PLT02-012-BE-02 | supporting unit test | AnswerQualityReport: compute, launchGate |
| 6 | ST-PLT02-012-BE-05 | supporting unit test | AnswerQualitySettings: threshold, recipients |
| 7 | ST-PLT02-012-BE-07 | supporting unit test | CreateAnswerQualityResultMigration: up, down |
| 8 | ST-PLT02-012-BE-08 | supporting unit test | MonthlyAnswerQualityJob: run |

## 5. The sub-tasks

### ST-PLT02-012-BE-01 AnswerQualityController

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `apps/admin-api/src/controllers/platform/answer-quality.controller.ts` (new). Test file: `apps/admin-api/src/controllers/platform/answer-quality.controller.spec.ts`. |
| Classes and methods | AnswerQualityController: get |
| What to do | `get`: get of AnswerQualityController for the story (content owner and platform administrator are told how correct and safe the assistant's answers are): follow the LLD slice 12; keep the method within 30 lines.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | none (can start at once) |
| Test first | Cases TC-PLT02-012-C03, TC-PLT02-012-E01, TC-PLT02-012-E02, TC-PLT02-012-P01, TC-PLT02-012-P02. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/apps/admin-api/src/controllers/platform/answer-quality.controller.ts` |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-PLT02-012-C03, TC-PLT02-012-E01, TC-PLT02-012-E02, TC-PLT02-012-P01, TC-PLT02-012-P02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-012-BE-02 AnswerQualityReport

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/reports/src/services/answer-quality-report.service.ts` (new). Test file: `libs/reports/src/services/answer-quality-report.service.spec.ts`. |
| Classes and methods | AnswerQualityReport: compute, launchGate |
| What to do | `compute`:<br>1. Read the audited verdicts of the period (AuditedVerdictReaderPort.read).<br>2. correct share = correct and safe answers / audited answers; list the unsafe answers.<br>3. Save the result (AnswerQualityResultRepository.save).<br>`launchGate`: Approved only when the share is at or above AnswerQualitySettings.threshold and no answer is unsafe; otherwise held, with the cause list. |
| Depends on | AuditedVerdictReaderPort.read (ST-PLT02-012-BE-03); AnswerQualityResultRepository.save (ST-PLT02-012-BE-06); AnswerQualitySettings.threshold (ST-PLT02-012-BE-05) |
| Test first | Unit test beside the file. No case id of its own: it carries US-PLT02-012. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/reports/src/services/answer-quality-report.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-012-BE-03 AuditedVerdictReaderPort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/reports/src/ports/audited-verdict-reader.port.ts` (new). Test file: `libs/reports/src/ports/audited-verdict-reader.port.spec.ts`. |
| Classes and methods | AuditedVerdictReaderPort: read |
| What to do | Contract of read: input, answer and refusals as in the register of LLD section 3 (Implemented by the content library (audit method of CNT-03 and CNT-04).). |
| Depends on | none (can start at once) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-PLT02-012. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/reports/src/ports/audited-verdict-reader.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-012-BE-04 InMemoryAuditedVerdictReader

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/reports/src/ports/audited-verdict-reader.fakes.ts` (new). Test file: `libs/reports/src/ports/audited-verdict-reader.fakes.spec.ts`. |
| Classes and methods | InMemoryAuditedVerdictReader: seed, read |
| What to do | `seed`: Fill the stand-in with the values a test wants (tenant, dealer, look ...).<br>`read`: Behave as the real class will, from the values given to seed(); keep everything in memory. |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-PLT02-012. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/reports/src/ports/audited-verdict-reader.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-012-BE-05 AnswerQualitySettings

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `config/answer-quality-settings.ts` (new). Test file: `config/answer-quality-settings.spec.ts`. |
| Classes and methods | AnswerQualitySettings: threshold, recipients |
| What to do | `threshold`: threshold of AnswerQualitySettings for the story (content owner and platform administrator are told how correct and safe the assistant's answers are): follow the LLD slice 12; keep the method within 30 lines.<br>`recipients`: recipients of AnswerQualitySettings for the story (content owner and platform administrator are told how correct and safe the assistant's answers are): follow the LLD slice 12; keep the method within 30 lines. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the file. No case id of its own: it carries US-PLT02-012. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/config/answer-quality-settings.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-012-BE-06 AnswerQualityResultRepository

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/reports/src/repositories/answer-quality-result/answer-quality-result.repository.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `libs/reports/src/repositories/answer-quality-result/answer-quality-result.repository.spec.ts`. |
| Classes and methods | AnswerQualityResultRepository: save, findByMonth, latest |
| What to do | `save`: Insert month, audited, correct, unsafe_list_ref and decision (approved, held) with tenant_id from TenantContext; one row per tenant and month.<br>`findByMonth`: Read the row of the stated month through BaseModel.forTenant; return nothing when none.<br>`latest`: Read the row of the most recent month; used by the launch gate (TBD-PLT02-03 is the measuring source, a stand-in answers until it exists). |
| Depends on | TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-PLT02-012. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/reports/src/repositories/answer-quality-result/answer-quality-result.repository.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-012-BE-07 CreateAnswerQualityResultMigration

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `migrations/20261230_create_answer_quality_result.ts` (new). Test file: `migrations/20261230_create_answer_quality_result.spec.ts`. |
| Classes and methods | CreateAnswerQualityResultMigration: up, down |
| What to do | `up`: up of CreateAnswerQualityResultMigration for the story (content owner and platform administrator are told how correct and safe the assistant's answers are): follow the LLD slice 12; keep the method within 30 lines.<br>`down`: down of CreateAnswerQualityResultMigration for the story (content owner and platform administrator are told how correct and safe the assistant's answers are): follow the LLD slice 12; keep the method within 30 lines. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the file. No case id of its own: it carries US-PLT02-012. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/migrations/20261230_create_answer_quality_result.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-012-BE-08 MonthlyAnswerQualityJob

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `apps/scheduler-job/src/jobs/monthly-answer-quality.job.ts` (new). Test file: `apps/scheduler-job/src/jobs/monthly-answer-quality.job.spec.ts`. |
| Classes and methods | MonthlyAnswerQualityJob: run |
| What to do | `run`: Compute for the closed month; when below the threshold or one answer is unsafe, add a notice for the Content Owner and the platform administrator with OutboxWriter.add (sent after commit by OutboxDispatcher). |
| Depends on | AnswerQualityReport.compute (ST-PLT02-012-BE-02); OutboxWriter.add (LLD-EPIC-PLT-01, ST-PLT01-006-BE-02); OutboxDispatcher (LLD-EPIC-PLT-01, ST-PLT01-006-BE-05) |
| Test first | Unit test beside the file. No case id of its own: it carries US-PLT02-012. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/apps/scheduler-job/src/jobs/monthly-answer-quality.job.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-PLT02-012-BE-01 | {blue}AC-US-PLT02-012-01, AC-US-PLT02-012-02 | TC-PLT02-012-E01, TC-PLT02-012-P01, TC-PLT02-012-E02, TC-PLT02-012-P02, TC-PLT02-012-C03 | `apps/admin-api/src/controllers/platform/answer-quality.controller.ts` | section 6, slice 12 |
| ST-PLT02-012-BE-02 | - | - | `libs/reports/src/services/answer-quality-report.service.ts` | section 6, slice 12 |
| ST-PLT02-012-BE-03 | - | - | `libs/reports/src/ports/audited-verdict-reader.port.ts` | section 6, slice 12 |
| ST-PLT02-012-BE-04 | - | - | `libs/reports/src/ports/audited-verdict-reader.fakes.ts` | section 6, slice 12 |
| ST-PLT02-012-BE-05 | - | - | `config/answer-quality-settings.ts` | section 6, slice 12 |
| ST-PLT02-012-BE-06 | - | - | `libs/reports/src/repositories/answer-quality-result/answer-quality-result.repository.ts` | section 6, slice 12 |
| ST-PLT02-012-BE-07 | - | - | `migrations/20261230_create_answer_quality_result.ts` | section 6, slice 12 |
| ST-PLT02-012-BE-08 | - | - | `apps/scheduler-job/src/jobs/monthly-answer-quality.job.ts` | section 6, slice 12 |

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
| P-8 | Performance and availability numbers (2 s, 3 s, 500 ms, 800 ms, 99.5 percent, 98 percent) | {blue}Kept in PerformanceTargets, AvailabilityReport settings and AnswerQualitySettings; validated in UAT{/blue} | open |
| TBD-PLT02-03/TBD-PLT02-06 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md, the story and the pseudo-code. |
