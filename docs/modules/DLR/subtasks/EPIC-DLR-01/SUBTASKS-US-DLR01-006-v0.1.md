# Sub-tasks · US-DLR01-006 Platform computes the monthly safety score of each dealer

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-DLR01-006** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-DLR01-006 Platform computes the monthly safety score of each dealer |
| Epic | EPIC-DLR-01 (Dealer dashboard and performance (dealer console)) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md, slice 6; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 13 |
| Acceptance criteria | 4 (1 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-DLR01-09 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-DLR01-006-01 | AC-DLR01-X-28 | Given the tenant's formula and a month, when the month closes, then the platform computes one safety score from 0 to 100 for each active dealer from the agreed measures (customers who used the programme, customers who finished it, customers who were assessed) and stores it with its measures. | TC-DLR01-006-J01 | TC-DLR01-006-P01 | ST-DLR01-006-BE-01 |
| AC-US-DLR01-006-02 | AC-DLR01-X-29 | Given the job runs twice for the same month, when it finishes, then each dealer has one score for that month and the second run changes nothing unless the formula changed. | TC-DLR01-006-J02 | TC-DLR01-006-P02 | ST-DLR01-006-BE-01 |
| AC-US-DLR01-006-03 | AC-DLR01-X-30 | Given a dealer with no customers in the month, when the score is computed, then it is marked 'no data' and not 0, and it is left out of the tenant average. | TC-DLR01-006-J03 | TC-DLR01-006-P03 | ST-DLR01-006-BE-01 |
| AC-US-DLR01-006-04 | AC-SEC-DLR01-X-11 | Given the score job fails midway, when it is run again, then no dealer is left with a partial score and no dealer is scored twice. | TC-DLR01-006-S01 (security) | - | ST-DLR01-006-BE-02 |

| Contract | Contract check | Card |
|---|---|---|
| TBD-DLR01-09 | TC-DLR01-006-C09 | ST-DLR01-006-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| BaseModel | ST-PLT01-001-BE-10 | ST-DLR01-006-BE-09 |
| TenantContext | ST-PLT01-001-BE-09 | ST-DLR01-006-BE-09 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-DLR01-006-BE-12 |
| TransactionHelper | ST-PLT01-006-BE-01 | ST-DLR01-006-BE-02 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| ScoreFormulaRepository | ST-DLR01-007-BE-09 | ST-DLR01-006-BE-02 |
| DealerConsoleAudit | ST-DLR01-010-BE-01 | ST-DLR01-006-BE-02 |

## 4. Work order (test first)

Start with card ST-DLR01-006-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-DLR01-006-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-DLR01-006-BE-12 | supporting unit test | CreateDealerScoreMigration: up, down |
| 2 | ST-DLR01-006-BE-08 | supporting unit test | DealerScoreModel: (table dealer_score, extends BaseModel) |
| 3 | ST-DLR01-006-BE-10 | supporting unit test | FormulaNotSetException: toBody |
| 4 | ST-DLR01-006-BE-11 | supporting unit test | ScoreRunFailedException: toBody |
| 5 | ST-DLR01-006-BE-04 | supporting unit test | DealerMeasuresReaderPort: measuresForMonth |
| 6 | ST-DLR01-006-BE-06 | supporting unit test | ActiveTenantListPort: list |
| 7 | ST-DLR01-006-BE-05 | supporting unit test | InMemoryDealerMeasuresReader: seed, measuresForMonth |
| 8 | ST-DLR01-006-BE-07 | supporting unit test | InMemoryActiveTenantList: seed, list |
| 9 | ST-DLR01-006-BE-03 | supporting unit test | ScoreCalculator: compute, average |
| 10 | ST-DLR01-006-BE-09 | supporting unit test | DealerScoreRepository: upsertMonth, findForDealer, listForMonth, averageForMonth, history |
| 11 | ST-DLR01-006-BE-01 | TC-DLR01-006-J01, TC-DLR01-006-P01, TC-DLR01-006-J02, TC-DLR01-006-P02, TC-DLR01-006-J03, TC-DLR01-006-P03, TC-DLR01-006-C09 | DealerScoreJob: run |
| 12 | ST-DLR01-006-BE-02 | TC-DLR01-006-S01 | DealerScoreService: runForTenant, runForMonth |
| 13 | ST-DLR01-006-BE-13 | supporting unit test | DealerScoreRerunSpec: assertRollbackOnFailure, assertNoDealerScoredTwice, assertNoDataDealer |

## 5. The sub-tasks

### ST-DLR01-006-BE-01 DealerScoreJob

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `apps/scheduler-job/src/jobs/dealer-score.job.ts` (new). Test file: `apps/scheduler-job/src/jobs/dealer-score.job.spec.ts`. |
| Classes and methods | DealerScoreJob: run |
| What to do | `run`: Registered with SchedulerJobs.register (monthly, after the month closes); a short task: for each tenant of ActiveTenantListPort.list call DealerScoreService.runForTenant(month) and stop. A failed run raises the alarm and can be run again.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | SchedulerJobs.register (LLD-EPIC-PLT-02) (owner epic or framework; use the stand-in port until it exists); DealerScoreService.runForTenant (ST-DLR01-006-BE-02); ActiveTenantListPort.list (ST-DLR01-006-BE-06) |
| Test first | Cases TC-DLR01-006-C09, TC-DLR01-006-J01, TC-DLR01-006-J02, TC-DLR01-006-J03, TC-DLR01-006-P01, TC-DLR01-006-P02, TC-DLR01-006-P03. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/apps/scheduler-job/src/jobs/dealer-score.job.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-DLR01-006-C09, TC-DLR01-006-J01, TC-DLR01-006-J02, TC-DLR01-006-J03, TC-DLR01-006-P01, TC-DLR01-006-P02, TC-DLR01-006-P03). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-006-BE-02 DealerScoreService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `libs/reports/src/services/dealer-score.service.ts` (new). Test file: `libs/reports/src/services/dealer-score.service.spec.ts`. |
| Classes and methods | DealerScoreService: runForTenant, runForMonth |
| What to do | **Call TransactionHelper** (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01) for control A04; do not rebuild it.<br>`runForTenant`:<br>1. Read the latest formula of the tenant with ScoreFormulaRepository.latest; none: throw FormulaNotSetException and score nothing (dealers see 'not set').<br>2. Find the last closed month that has no complete run; the job never scores a month that is not closed.<br>3. Call runForMonth for that month; return how many dealers were scored and how many had no data.<br>`runForMonth`:<br>1. Read the latest ScoreFormulaRepository.latest(tenant); none: FormulaNotSetException (no score; the dealer sees 'not set').<br>2. In one TransactionHelper.run per tenant and month: read the measures per active dealer (DealerMeasuresReaderPort), ScoreCalculator.compute, DealerScoreRepository.upsertMonth (one row per dealer and month, unique, tagged with the formula version).<br>3. Dealers with no customers are stored as no data; the average of the scored ones is computed on read.<br>4. A failure rolls the month back (ScoreRunFailedException); a re-run neither leaves a partial score nor scores a dealer twice; a stored month is recomputed only when the formula version changed.<br>5. Audit. |
| Depends on | ScoreFormulaRepository.latest (ST-DLR01-007-BE-09); DealerMeasuresReaderPort (ST-DLR01-006-BE-04); ScoreCalculator.compute (ST-DLR01-006-BE-03); DealerScoreRepository.upsertMonth (ST-DLR01-006-BE-09); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); DealerConsoleAudit.record (ST-DLR01-010-BE-01); FormulaNotSetException (ST-DLR01-006-BE-10); ScoreRunFailedException (ST-DLR01-006-BE-11) |
| Test first | Cases TC-DLR01-006-S01. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/services/dealer-score.service.ts` |
| OWASP | A04 · AC-SEC-DLR01-X-11 · No dealer is left with a partial score and no dealer is scored twice |
| Rollback test | Make the second write fail and show that the first is undone (one transaction); a supporting test that carries US-DLR01-006. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-DLR01-006-S01). The security test TC-DLR01-006-S01 of AC-SEC-DLR01-X-11 passes, and `@owasp A04 AC-SEC-DLR01-X-11` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-006-BE-03 ScoreCalculator

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/reports/src/policies/score-calculator.policy.ts` (new). Test file: `libs/reports/src/policies/score-calculator.policy.spec.ts`. |
| Classes and methods | ScoreCalculator: compute, average |
| What to do | `compute`:<br>1. Take the three measures of the dealer (used, finished, assessed) as shares of the customers of the dealer in the month, each from 0 to 1.<br>2. Multiply each by its weight of the formula (weights add to 100) and add them; round to a whole number from 0 to 100.<br>3. A dealer with no customers in the month gets no number: return the state no_data.<br>`average`:<br>1. Add the scores of the dealers that have a number and divide by their count; dealers with no data are left out.<br>2. With no scored dealer return no average (not 0). |
| Depends on | none (can start at once) |
| Test first | Unit test: each rule at its limit, one below and one above. No case id of its own: it carries US-DLR01-006. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/policies/score-calculator.policy.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-006-BE-04 DealerMeasuresReaderPort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/reports/src/ports/dealer-measures-reader.port.ts` (new). Test file: `libs/reports/src/ports/dealer-measures-reader.port.spec.ts`. |
| Classes and methods | DealerMeasuresReaderPort: measuresForMonth |
| What to do | 1. Input: tenant and month. Answer: for each active dealer the customers who used the programme, who finished it and who were assessed; implemented by the reporting library of the tenant reports.<br>2. A dealer with no customers is returned with zeros, not left out. |
| Depends on | none (can start at once) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-DLR01-006. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/ports/dealer-measures-reader.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-006-BE-05 InMemoryDealerMeasuresReader

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/reports/src/ports/dealer-measures-reader.fakes.ts` (new). Test file: `libs/reports/src/ports/dealer-measures-reader.fakes.spec.ts`. |
| Classes and methods | InMemoryDealerMeasuresReader: seed, measuresForMonth |
| What to do | `seed`: Fill the stand-in with the values a test wants (tenant, dealer, customer ...).<br>`measuresForMonth`:<br>1. Keep everything in memory: answer from the values given to seed(); a call for something never seeded gets the same 'nothing found' answer as the real class, not an error.<br>2. Never read or write a file, a table or the network; failNext, where the class has it, makes the next call fail once. |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-DLR01-006. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/ports/dealer-measures-reader.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-006-BE-06 ActiveTenantListPort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/reports/src/ports/active-tenant-list.port.ts` (new). Test file: `libs/reports/src/ports/active-tenant-list.port.spec.ts`. |
| Classes and methods | ActiveTenantListPort: list |
| What to do | Answer: the ids of tenants whose state is active; a suspended or offboarded tenant is not in the list (implemented by the platform tenant library). |
| Depends on | none (can start at once) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-DLR01-006. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/ports/active-tenant-list.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-006-BE-07 InMemoryActiveTenantList

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/reports/src/ports/active-tenant-list.fakes.ts` (new). Test file: `libs/reports/src/ports/active-tenant-list.fakes.spec.ts`. |
| Classes and methods | InMemoryActiveTenantList: seed, list |
| What to do | `seed`: Fill the stand-in with the values a test wants (tenant, dealer, customer ...).<br>`list`:<br>1. Keep everything in memory: answer from the values given to seed(); a call for something never seeded gets the same 'nothing found' answer as the real class, not an error.<br>2. Never read or write a file, a table or the network; failNext, where the class has it, makes the next call fail once. |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-DLR01-006. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/ports/active-tenant-list.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-006-BE-08 DealerScoreModel

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/reports/src/models/dealer-score.model.ts` (new). Test file: `libs/reports/src/models/dealer-score.model.spec.ts`. |
| Classes and methods | DealerScoreModel: (table dealer_score, extends BaseModel) |
| What to do | 1. Table dealer_score: id, tenant_id, dealer_id, month, score, measures, formula_version, state (scored, no_data)<br>2. Rule: Unique on tenant, dealer and month |
| Depends on | none (can start at once) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-DLR01-006. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/models/dealer-score.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-006-BE-09 DealerScoreRepository

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `libs/reports/src/repositories/dealer-score/contract.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `libs/reports/src/repositories/dealer-score/contract.spec.ts`. |
| Classes and methods | DealerScoreRepository: upsertMonth, findForDealer, listForMonth, averageForMonth, history |
| What to do | `upsertMonth`:<br>1. Insert or update the row of table dealer_score by its unique key in one statement; tenant_id comes from TenantContext; return the stored row.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, dealer_id, month, score, measures, formula_version, state (scored, no_data)<br>`findForDealer`:<br>1. Read table dealer_score by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, dealer_id, month, score, measures, formula_version, state (scored, no_data)<br>`listForMonth`:<br>1. List rows of table dealer_score for the tenant (and the dealer where the caller is a dealer); sort and filter names are checked against the whitelist before they reach the query; return one page and the total.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, dealer_id, month, score, measures, formula_version, state (scored, no_data)<br>`averageForMonth`:<br>1. Count or total the rows of table dealer_score for the tenant in one aggregate query; the filter values are bound; return numbers only, no row.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, dealer_id, month, score, measures, formula_version, state (scored, no_data)<br>`history`:<br>1. List rows of table dealer_score for the tenant (and the dealer where the caller is a dealer); sort and filter names are checked against the whitelist before they reach the query; return one page and the total.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, dealer_id, month, score, measures, formula_version, state (scored, no_data) |
| Depends on | TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-DLR01-006. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/repositories/dealer-score/contract.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-006-BE-10 FormulaNotSetException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/reports/src/errors/formula-not-set.exception.ts` (new). Test file: `libs/reports/src/errors/formula-not-set.exception.spec.ts`. |
| Classes and methods | FormulaNotSetException: toBody |
| What to do | `toBody`:<br>1. Raised when: Tenant has no formula. What the caller gets: No score; the dealer sees 'not set'.<br>2. Carry a stable error code and a safe message; no name, number or code value in the message (the platform error filter builds the body). |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-DLR01-006. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/errors/formula-not-set.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-006-BE-11 ScoreRunFailedException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/reports/src/errors/score-run-failed.exception.ts` (new). Test file: `libs/reports/src/errors/score-run-failed.exception.spec.ts`. |
| Classes and methods | ScoreRunFailedException: toBody |
| What to do | `toBody`:<br>1. Raised when: Run failed midway. What the caller gets: Roll back the month, re-run safely.<br>2. Carry a stable error code and a safe message; no name, number or code value in the message (the platform error filter builds the body). |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-DLR01-006. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/errors/score-run-failed.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-006-BE-12 CreateDealerScoreMigration

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `migrations/20261231_create_dealer_score.ts` (new). |
| Classes and methods | CreateDealerScoreMigration: up, down |
| What to do | `up`: Create table dealer_score_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>`down`: Drop dealer_score_model in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-DLR01-006. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/migrations/20261231_create_dealer_score.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-006-BE-13 DealerScoreRerunSpec

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `tests/api/dealer-score-rerun.spec.ts` (new). Test file: `tests/api/dealer-score-rerun.spec.spec.ts`. |
| Classes and methods | DealerScoreRerunSpec: assertRollbackOnFailure, assertNoDealerScoredTwice, assertNoDataDealer |
| What to do | `assertRollbackOnFailure`:<br>1. Make the third dealer's measures fail; run the month.<br>2. Expect ScoreRunFailedException and no row in dealer_score for the month (the unit of work is rolled back).<br>`assertNoDealerScoredTwice`:<br>1. Run the month twice with the same formula.<br>2. Expect one row per dealer and month; with a new formula version expect the rows replaced, still one per dealer.<br>`assertNoDataDealer`:<br>1. Seed a dealer with no customers in the month.<br>2. Expect state no_data, no score and the dealer left out of the average. |
| Depends on | ScoreRunFailedException (ST-DLR01-006-BE-11) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-DLR01-006. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/tests/api/dealer-score-rerun.spec.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-DLR01-006-BE-01 | AC-US-DLR01-006-01, AC-US-DLR01-006-02, AC-US-DLR01-006-03 | TC-DLR01-006-J01, TC-DLR01-006-P01, TC-DLR01-006-J02, TC-DLR01-006-P02, TC-DLR01-006-J03, TC-DLR01-006-P03, TC-DLR01-006-C09 | `apps/scheduler-job/src/jobs/dealer-score.job.ts` | section 6, slice 6 |
| ST-DLR01-006-BE-02 | AC-US-DLR01-006-04 | TC-DLR01-006-S01 | `libs/reports/src/services/dealer-score.service.ts` | section 6, slice 6 |
| ST-DLR01-006-BE-03 | - | - | `libs/reports/src/policies/score-calculator.policy.ts` | section 6, slice 6 |
| ST-DLR01-006-BE-04 | - | - | `libs/reports/src/ports/dealer-measures-reader.port.ts` | section 6, slice 6 |
| ST-DLR01-006-BE-05 | - | - | `libs/reports/src/ports/dealer-measures-reader.fakes.ts` | section 6, slice 6 |
| ST-DLR01-006-BE-06 | - | - | `libs/reports/src/ports/active-tenant-list.port.ts` | section 6, slice 6 |
| ST-DLR01-006-BE-07 | - | - | `libs/reports/src/ports/active-tenant-list.fakes.ts` | section 6, slice 6 |
| ST-DLR01-006-BE-08 | - | - | `libs/reports/src/models/dealer-score.model.ts` | section 6, slice 6 |
| ST-DLR01-006-BE-09 | - | - | `libs/reports/src/repositories/dealer-score/contract.ts` | section 6, slice 6 |
| ST-DLR01-006-BE-10 | - | - | `libs/reports/src/errors/formula-not-set.exception.ts` | section 6, slice 6 |
| ST-DLR01-006-BE-11 | - | - | `libs/reports/src/errors/score-run-failed.exception.ts` | section 6, slice 6 |
| ST-DLR01-006-BE-12 | - | - | `migrations/20261231_create_dealer_score.ts` | section 6, slice 6 |
| ST-DLR01-006-BE-13 | - | - | `tests/api/dealer-score-rerun.spec.ts` | section 6, slice 6 |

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
| TBD-DLR01-09 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md, the story and the pseudo-code. |
