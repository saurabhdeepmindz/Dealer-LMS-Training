# Sub-tasks · US-TEN03-006 Platform builds the programme reports and shows each figure against its target (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-TEN03-006** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-TEN03-006 Platform builds the programme reports and shows each figure against its target (phase 1) |
| Epic | EPIC-TEN-03 (Results: dashboard, customers, certificates, exports and reports) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-TEN-03-results-v0.1.md, slice 6; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 6 |
| Acceptance criteria | 4 (0 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-TEN03-02, TBD-TEN03-03 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-TEN03-006-01 | AC-TEN03-X-01 | Given a Tenant Administrator, when a report on completion, assessment results, awareness gain (before, after and 30 days) or reward distribution is requested for a dealer and a period, then the figures are returned for the own tenant only. The contract has no operation for these yet; see open point P-3. | TC-TEN03-006-J01 | TC-TEN03-006-P01 | ST-TEN03-006-BE-01 |
| AC-US-TEN03-006-02 | AC-TEN03-X-02 | Given the programme has pilot and control dealers, when a report is requested, then pilot figures are shown against control figures. | TC-TEN03-006-J02 | TC-TEN03-006-P02 | ST-TEN03-006-BE-01 |
| AC-US-TEN03-006-03 | AC-TEN03-X-03 | Given a report, when the administrator exports it, then a file is made and given by signed address when ready. The contract exports customers and certificates only; see open point P-3. | TC-TEN03-006-J03 | TC-TEN03-006-P03 | ST-TEN03-006-BE-01 |
| {blue}AC-US-TEN03-006-04{/blue} | AC-TEN03-X-04 | {blue}Given targets agreed with the tenant, when a report is shown, then each figure is shown against its target; the targets in the deck are proposals until the tenant agrees them.{/blue} | TC-TEN03-006-J04 | TC-TEN03-006-P04 | ST-TEN03-006-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| DashboardPeriodPolicy | ST-TEN03-001-BE-02 | ST-TEN03-006-BE-06 |
| GroupComparison | ST-TEN03-001-BE-06 | ST-TEN03-006-BE-06 |

## 4. Work order (test first)

Start with card ST-TEN03-006-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-TEN03-006-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-TEN03-006-BE-01 | TC-TEN03-006-J01, TC-TEN03-006-P01, TC-TEN03-006-J02, TC-TEN03-006-P02, TC-TEN03-006-J03, TC-TEN03-006-P03, TC-TEN03-006-J04, TC-TEN03-006-P04 | AwarenessFiguresPort: figures |
| 2 | ST-TEN03-006-BE-02 | supporting unit test | RewardDistributionPort: countByTier |
| 3 | ST-TEN03-006-BE-03 | supporting unit test | TargetReaderPort: targetsFor |
| 4 | ST-TEN03-006-BE-04 | supporting unit test | InMemoryReportSources: figures, countByTier, targetsFor, seed |
| 5 | ST-TEN03-006-BE-05 | supporting unit test | ProgrammeReportRepository: completion, assessmentResults |
| 6 | ST-TEN03-006-BE-06 | supporting unit test | ProgrammeReportBuilder: build |

## 5. The sub-tasks

### ST-TEN03-006-BE-01 AwarenessFiguresPort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/reports/src/ports/awareness-figures.port.ts` (new). Test file: `backend/libs/reports/src/ports/awareness-figures.port.spec.ts`. |
| Classes and methods | AwarenessFiguresPort: figures |
| What to do | Contract of figures: input, answer and refusals as in the register of LLD section 3 (TBD-Future (TBD-TEN03-02). Implemented over AwarenessCheckService.figures of LLD-EPIC-CUS-06.).<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | none (can start at once) |
| Test first | Cases TC-TEN03-006-J01, TC-TEN03-006-J02, TC-TEN03-006-J03, TC-TEN03-006-J04, TC-TEN03-006-P01, TC-TEN03-006-P02, TC-TEN03-006-P03, TC-TEN03-006-P04. Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/libs/reports/src/ports/awareness-figures.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN03-006-J01, TC-TEN03-006-J02, TC-TEN03-006-J03, TC-TEN03-006-J04, TC-TEN03-006-P01, TC-TEN03-006-P02, TC-TEN03-006-P03, TC-TEN03-006-P04). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-006-BE-02 RewardDistributionPort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/reports/src/ports/reward-distribution.port.ts` (new). Test file: `backend/libs/reports/src/ports/reward-distribution.port.spec.ts`. |
| Classes and methods | RewardDistributionPort: countByTier |
| What to do | Contract of countByTier: input, answer and refusals as in the register of LLD section 3 (TBD-Future. Implemented over the coupon read side of LLD-EPIC-RWD-01 (a grouped count is requested there, point P-9).). |
| Depends on | none (can start at once) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-TEN03-006. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/libs/reports/src/ports/reward-distribution.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-006-BE-03 TargetReaderPort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/reports/src/ports/target-reader.port.ts` (new). Test file: `backend/libs/reports/src/ports/target-reader.port.spec.ts`. |
| Classes and methods | TargetReaderPort: targetsFor |
| What to do | Contract of targetsFor: input, answer and refusals as in the register of LLD section 3 (TBD-Future (TBD-TEN03-03). Reads the agreed targets from the tenant settings once agreed.). |
| Depends on | none (can start at once) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-TEN03-006. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/libs/reports/src/ports/target-reader.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-006-BE-04 InMemoryReportSources

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/reports/src/ports/in-memory-report-sources.fakes.ts` (new). Test file: `backend/libs/reports/src/ports/in-memory-report-sources.fakes.spec.ts`. |
| Classes and methods | InMemoryReportSources: figures, countByTier, targetsFor, seed |
| What to do | `figures`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`countByTier`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`targetsFor`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`seed`: Fill the stand-in with the values a test wants (tenant, dealer, look ...). |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-TEN03-006. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/libs/reports/src/ports/in-memory-report-sources.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-006-BE-05 ProgrammeReportRepository

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/reports/src/repositories/programme-report/` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/reports/src/repositories/programme-report/.spec.ts`. |
| Classes and methods | ProgrammeReportRepository: completion, assessmentResults |
| What to do | `completion`:<br>1. Query table programme_report through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5.<br>`assessmentResults`:<br>1. Query table programme_report through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5. |
| Depends on | none (can start at once) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-TEN03-006. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/libs/reports/src/repositories/programme-report/` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-006-BE-06 ProgrammeReportBuilder

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/reports/src/services/programme-report-builder.service.ts` (new). Test file: `backend/libs/reports/src/services/programme-report-builder.service.spec.ts`. |
| Classes and methods | ProgrammeReportBuilder: build |
| What to do | `build`:<br>1. Read the source figures for the tenant, dealer and period (ProgrammeReportRepository.completion, assessmentResults, AwarenessFiguresPort.figures, RewardDistributionPort.countByTier).<br>2. Group by pilot and control (GroupComparison.compare).<br>3. Join the agreed target of each figure (TargetReaderPort.targetsFor; none until agreed).<br>4. Return the figures, each against its target; figures are of the own tenant only (tenant filter) and carry no mobile number.<br>5. An export of a report uses the export job of slice 5 with the extra report type (TBD-TEN03-02) |
| Depends on | ProgrammeReportRepository.completion (ST-TEN03-006-BE-05); AwarenessFiguresPort.figures (ST-TEN03-006-BE-01); RewardDistributionPort.countByTier (ST-TEN03-006-BE-02); GroupComparison.compare (ST-TEN03-001-BE-06); TargetReaderPort.targetsFor (ST-TEN03-006-BE-03); DashboardPeriodPolicy.resolve (ST-TEN03-001-BE-02) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-TEN03-006. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/libs/reports/src/services/programme-report-builder.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-TEN03-006-BE-01 | AC-US-TEN03-006-01, AC-US-TEN03-006-02, AC-US-TEN03-006-03, {blue}AC-US-TEN03-006-04 | TC-TEN03-006-J01, TC-TEN03-006-P01, TC-TEN03-006-J02, TC-TEN03-006-P02, TC-TEN03-006-J03, TC-TEN03-006-P03, TC-TEN03-006-J04, TC-TEN03-006-P04 | `backend/libs/reports/src/ports/awareness-figures.port.ts` | section 6, slice 6 |
| ST-TEN03-006-BE-02 | - | - | `backend/libs/reports/src/ports/reward-distribution.port.ts` | section 6, slice 6 |
| ST-TEN03-006-BE-03 | - | - | `backend/libs/reports/src/ports/target-reader.port.ts` | section 6, slice 6 |
| ST-TEN03-006-BE-04 | - | - | `backend/libs/reports/src/ports/in-memory-report-sources.fakes.ts` | section 6, slice 6 |
| ST-TEN03-006-BE-05 | - | - | `backend/libs/reports/src/repositories/programme-report/` | section 6, slice 6 |
| ST-TEN03-006-BE-06 | - | - | `backend/libs/reports/src/services/programme-report-builder.service.ts` | section 6, slice 6 |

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
| P-3 | No operation exists for the programme reports (TBD-TEN03-02) | {blue}Add operations to the contract file after the first release; ProgrammeReportBuilder is ready behind its service{/blue} | open |
| TBD-TEN03-02/TBD-TEN03-03 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-TEN-03-results-v0.1.md, the story and the pseudo-code. |
