# Sub-tasks · US-PLT02-006 QA engineer proves the speed and capacity targets in UAT

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-PLT02-006** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-PLT02-006 QA engineer proves the speed and capacity targets in UAT |
| Epic | EPIC-PLT-02 (Platform foundation, rollout and monitoring) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md, slice 6; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 4 |
| Acceptance criteria | 3 (0 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-PLT02-06 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| {blue}AC-US-PLT02-006-01{/blue} | AC-PLT02-X-13 | {blue}Given a normal tap on a customer screen (for example opening a lesson, API-PRG-03 (US-CUS03-003)), when it is timed in UAT under the planned load, then the result is shown within about 2 seconds, measured at the 95th percentile.{/blue} | TC-PLT02-006-J01 | TC-PLT02-006-P01 | ST-PLT02-006-BE-01 |
| {blue}AC-US-PLT02-006-02{/blue} | AC-PLT02-X-14 | {blue}Given a customer question that matches an approved answer, when it is sent (API-AST-03 (US-CUS04-003)), then the first part of the answer appears within about 3 seconds, measured at the 95th percentile in UAT.{/blue} | TC-PLT02-006-J02 | TC-PLT02-006-P02 | ST-PLT02-006-BE-01 |
| {blue}AC-US-PLT02-006-03{/blue} | AC-PLT02-X-15 | {blue}Given the planned load of 300 customers at the same time, when the load test runs in UAT, then reads stay under 500 ms and writes under 800 ms at the 95th percentile (HLD v3 section 15), and any test above the target is reported as failed.{/blue} | TC-PLT02-006-J03 | TC-PLT02-006-P03 | ST-PLT02-006-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

Nothing outside this story.

## 4. Work order (test first)

Start with card ST-PLT02-006-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-PLT02-006-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-PLT02-006-BE-01 | TC-PLT02-006-J01, TC-PLT02-006-P01, TC-PLT02-006-J02, TC-PLT02-006-P02, TC-PLT02-006-J03, TC-PLT02-006-P03 | LoadTestPlan: scenarios, load |
| 2 | ST-PLT02-006-BE-02 | supporting unit test | PerformanceTargets: (constants: p95 targets) |
| 3 | ST-PLT02-006-BE-03 | supporting unit test | LoadRunner: run, percentile95 |
| 4 | ST-PLT02-006-BE-04 | supporting unit test | LoadReportWriter: compare, write |

## 5. The sub-tasks

### ST-PLT02-006-BE-01 LoadTestPlan

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `tests/performance/load-test-plan.ts` (new). Test file: `tests/performance/load-test-plan.spec.ts`. |
| Classes and methods | LoadTestPlan: scenarios, load |
| What to do | `scenarios`: scenarios of LoadTestPlan for the story (QA engineer proves the speed and capacity targets in UAT): follow the LLD slice 6; keep the method within 30 lines.<br>`load`: load of LoadTestPlan for the story (QA engineer proves the speed and capacity targets in UAT): follow the LLD slice 6; keep the method within 30 lines.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | none (can start at once) |
| Test first | Cases TC-PLT02-006-J01, TC-PLT02-006-J02, TC-PLT02-006-J03, TC-PLT02-006-P01, TC-PLT02-006-P02, TC-PLT02-006-P03. Unit test beside the file. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/tests/performance/load-test-plan.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-PLT02-006-J01, TC-PLT02-006-J02, TC-PLT02-006-J03, TC-PLT02-006-P01, TC-PLT02-006-P02, TC-PLT02-006-P03). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-006-BE-02 PerformanceTargets

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `tests/performance/performance-targets.ts` (new). Test file: `tests/performance/performance-targets.spec.ts`. |
| Classes and methods | PerformanceTargets: (constants: p95 targets) |
| What to do | 1. LLD says: (constants: p95 targets)<br>2. Per the LLD slice 6: (constants: p95 targets) |
| Depends on | none (can start at once) |
| Test first | Unit test beside the file. No case id of its own: it carries US-PLT02-006. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/tests/performance/performance-targets.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-006-BE-03 LoadRunner

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `tests/performance/load-runner.ts` (new). Test file: `tests/performance/load-runner.spec.ts`. |
| Classes and methods | LoadRunner: run, percentile95 |
| What to do | `run`:<br>1. Prepare 300 simulated customers (LoadTestPlan.load).<br>2. Run each named action (open a lesson API-PRG-03, ask a question API-AST-03, reads, writes) for the stated time.<br>3. percentile95 per action.<br>4. The answer start of API-AST-03 is measured at the edge of the platform (TBD-PLT02-06).<br>`percentile95`: percentile95 of LoadRunner for the story (QA engineer proves the speed and capacity targets in UAT): follow the LLD slice 6; keep the method within 30 lines. |
| Depends on | LoadTestPlan (ST-PLT02-006-BE-01); API-PRG-03 and API-AST-03 of other epics (owner epic or framework; use the stand-in port until it exists) |
| Test first | Unit test beside the file. No case id of its own: it carries US-PLT02-006. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/tests/performance/load-runner.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-006-BE-04 LoadReportWriter

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `tests/performance/load-report-writer.ts` (new). Test file: `tests/performance/load-report-writer.spec.ts`. |
| Classes and methods | LoadReportWriter: compare, write |
| What to do | `compare`: Compare each percentile with PerformanceTargets; any value above its target marks the test failed; write the report for the customer (docs/releases test results).<br>`write`: write of LoadReportWriter for the story (QA engineer proves the speed and capacity targets in UAT): follow the LLD slice 6; keep the method within 30 lines. |
| Depends on | PerformanceTargets (ST-PLT02-006-BE-02) |
| Test first | Unit test beside the file. No case id of its own: it carries US-PLT02-006. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/tests/performance/load-report-writer.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-PLT02-006-BE-01 | {blue}AC-US-PLT02-006-01, {blue}AC-US-PLT02-006-02, {blue}AC-US-PLT02-006-03 | TC-PLT02-006-J01, TC-PLT02-006-P01, TC-PLT02-006-J02, TC-PLT02-006-P02, TC-PLT02-006-J03, TC-PLT02-006-P03 | `tests/performance/load-test-plan.ts` | section 6, slice 6 |
| ST-PLT02-006-BE-02 | - | - | `tests/performance/performance-targets.ts` | section 6, slice 6 |
| ST-PLT02-006-BE-03 | - | - | `tests/performance/load-runner.ts` | section 6, slice 6 |
| ST-PLT02-006-BE-04 | - | - | `tests/performance/load-report-writer.ts` | section 6, slice 6 |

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
| TBD-PLT02-06 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md, the story and the pseudo-code. |
