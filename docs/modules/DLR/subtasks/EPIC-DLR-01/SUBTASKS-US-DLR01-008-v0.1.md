# Sub-tasks · US-DLR01-008 Dealer Administrator reads the dealer's performance report

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-DLR01-008** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-DLR01-008 Dealer Administrator reads the dealer's performance report |
| Epic | EPIC-DLR-01 (Dealer dashboard and performance (dealer console)) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md, slice 8; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 6 |
| Acceptance criteria | 5 (2 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-DLR01-13 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-DLR01-008-01 | AC-DLR01-X-32 | Given a Dealer Administrator, when they read the performance report for a month, then they get their dealer's score, the measures behind it, the scores of earlier months as a trend and the tenant average of the same month. | TC-DLR01-008-J01 | TC-DLR01-008-P01 | ST-DLR01-008-BE-01, ST-DLR01-008-BE-04 |
| AC-US-DLR01-008-02 | AC-DLR01-X-33 | Given a month that is not closed or has no score, when the report is read, then it says the score is not yet available and gives no number. | TC-DLR01-008-J02 | TC-DLR01-008-P02 | ST-DLR01-008-BE-01, ST-DLR01-008-BE-04 |
| AC-US-DLR01-008-03 | AC-DLR01-X-34 | Given the tenant average, when it is shown to a dealer, then it is the average of all scored dealers of the tenant and no other dealer's name or score is given. | TC-DLR01-008-J03 | TC-DLR01-008-P03 | ST-DLR01-008-BE-01, ST-DLR01-008-BE-04 |
| AC-US-DLR01-008-04 | AC-SEC-DLR01-X-02 | Given a signed-in dealer user of dealer D1 in tenant A, when they send an id of dealer D2 or of tenant B, then the record is not returned or changed. | TC-DLR01-008-S01 (security) | - | ST-DLR01-008-BE-01 |
| AC-US-DLR01-008-05 | AC-SEC-DLR01-X-03 | Given a Dealer Administrator, when they ask for a figure, then the dealer filter is applied in the data layer on every query, including the tenant average; a direct call without the filter returns nothing. | TC-DLR01-008-S02 (security) | - | ST-DLR01-008-BE-01 |

| Contract | Contract check | Card |
|---|---|---|
| TBD-DLR01-13 | TC-DLR01-008-C13 | ST-DLR01-008-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| RequirePermission | ST-PLT01-001-BE-06 | ST-DLR01-008-BE-01 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| DealerScoreRepository | ST-DLR01-006-BE-09 | ST-DLR01-008-BE-04 |
| DealerScope | ST-DLR01-009-BE-01 | ST-DLR01-008-BE-04 |
| DealerConsoleAudit | ST-DLR01-010-BE-01 | ST-DLR01-008-BE-04 |

## 4. Work order (test first)

Start with card ST-DLR01-008-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-DLR01-008-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-DLR01-008-BE-05 | supporting unit test | ScoreStatusPolicy: statusOf |
| 2 | ST-DLR01-008-BE-04 | TC-DLR01-008-J01, TC-DLR01-008-J02, TC-DLR01-008-J03 | DealerPerformanceReport: read |
| 3 | ST-DLR01-008-BE-02 | supporting unit test | PerformanceQueryDto: rules |
| 4 | ST-DLR01-008-BE-03 | supporting unit test | DealerPerformanceTransformer: toBody |
| 5 | ST-DLR01-008-BE-01 | TC-DLR01-008-P01, TC-DLR01-008-P02, TC-DLR01-008-P03, TC-DLR01-008-S01, TC-DLR01-008-S02, TC-DLR01-008-C13 | DealerPerformanceController: get |
| 6 | ST-DLR01-008-BE-06 | supporting unit test | DealerPerformanceSpec: assertOwnDealerOnly, assertAverageHasNoNames, assertStatusWhenNotClosed |

## 5. The sub-tasks

### ST-DLR01-008-BE-01 DealerPerformanceController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `apps/admin-api/src/controllers/dealer-console/dealer-performance.controller.ts` (new). Test file: `apps/admin-api/src/controllers/dealer-console/dealer-performance.controller.spec.ts`. |
| Classes and methods | DealerPerformanceController: get |
| What to do | `get`:<br>1. Route needs dealer.console.performance (RequirePermission); only a Dealer Administrator passes.<br>2. Validate the query with PerformanceQueryDto; call DealerPerformanceReport.read with the dealer from the session.<br>3. Return the report through DealerPerformanceTransformer.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RequirePermission (LLD-EPIC-PLT-01, ST-PLT01-001-BE-06); PerformanceQueryDto (ST-DLR01-008-BE-02); DealerPerformanceReport.read (ST-DLR01-008-BE-04); DealerPerformanceTransformer (ST-DLR01-008-BE-03) |
| Test first | Cases TC-DLR01-008-C13, TC-DLR01-008-P01, TC-DLR01-008-P02, TC-DLR01-008-P03, TC-DLR01-008-S01, TC-DLR01-008-S02. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/apps/admin-api/src/controllers/dealer-console/dealer-performance.controller.ts` |
| OWASP | A01 · AC-SEC-DLR01-X-02; AC-SEC-DLR01-X-03 · The record is not returned or changed; The dealer filter is applied in the data layer on every query, including counts and totals; a direct call without the filter returns nothing |
| Identifiers in the path | Not applicable: the route has no identifier in its path (its values travel in the query or the body and are checked by the DTO). The route stays on the route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-DLR01-008-C13, TC-DLR01-008-P01, TC-DLR01-008-P02, TC-DLR01-008-P03, TC-DLR01-008-S01, TC-DLR01-008-S02). The security test TC-DLR01-008-S01 of AC-SEC-DLR01-X-02 passes, and `@owasp A01 AC-SEC-DLR01-X-02` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-DLR01-008-S02 of AC-SEC-DLR01-X-03 passes, and `@owasp A01 AC-SEC-DLR01-X-03` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-008-BE-02 PerformanceQueryDto

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `apps/admin-api/src/dtos/dealer-console/performance-query.dto.ts` (new). Test file: `apps/admin-api/src/dtos/dealer-console/performance-query.dto.spec.ts`. |
| Classes and methods | PerformanceQueryDto: rules |
| What to do | `rules`:<br>1. month: YYYY-MM, not in the future; when missing the last closed month is used.<br>2. No dealer id field. |
| Depends on | none (can start at once) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-DLR01-008. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/apps/admin-api/src/dtos/dealer-console/performance-query.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-008-BE-03 DealerPerformanceTransformer

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `apps/admin-api/src/transformer/dealer-performance.transformer.ts` (new). Test file: `apps/admin-api/src/transformer/dealer-performance.transformer.spec.ts`. |
| Classes and methods | DealerPerformanceTransformer: toBody |
| What to do | `toBody`:<br>1. Return month, status, score (only when available), the three measures, the trend of earlier months and the tenant average of the same month.<br>2. The average is one number; no other dealer's name, id or score is in the answer. |
| Depends on | none (can start at once) |
| Test first | Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. No case id of its own: it carries US-DLR01-008. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/apps/admin-api/src/transformer/dealer-performance.transformer.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-008-BE-04 DealerPerformanceReport

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/reports/src/services/dealer-performance-report.service.ts` (new). Test file: `libs/reports/src/services/dealer-performance-report.service.spec.ts`. |
| Classes and methods | DealerPerformanceReport: read |
| What to do | `read`:<br>1. DealerScope.requireDealer; month defaults to the last closed month (suggested).<br>2. DealerScoreRepository.findForDealer, history (trend) and averageForMonth: only the dealer's own rows and the tenant average, which carries no names.<br>3. ScoreStatusPolicy.statusOf: a month not closed or not scored returns the status and no number.<br>4. DealerConsoleAudit.record('score read'). |
| Depends on | DealerScope.requireDealer (ST-DLR01-009-BE-01); DealerScoreRepository (ST-DLR01-006-BE-09); ScoreStatusPolicy.statusOf (ST-DLR01-008-BE-05); DealerConsoleAudit.record (ST-DLR01-010-BE-01) |
| Test first | Cases TC-DLR01-008-J01, TC-DLR01-008-J02, TC-DLR01-008-J03. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/services/dealer-performance-report.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-DLR01-008-J01, TC-DLR01-008-J02, TC-DLR01-008-J03). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-008-BE-05 ScoreStatusPolicy

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/reports/src/policies/score-status.policy.ts` (new). Test file: `libs/reports/src/policies/score-status.policy.spec.ts`. |
| Classes and methods | ScoreStatusPolicy: statusOf |
| What to do | `statusOf`:<br>1. No formula set for the tenant: return not set.<br>2. Month not closed yet: return in progress (no number, not ranked).<br>3. Month closed with a state no_data or no stored score: return not available.<br>4. Otherwise return available. |
| Depends on | none (can start at once) |
| Test first | Unit test: each rule at its limit, one below and one above. No case id of its own: it carries US-DLR01-008. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/policies/score-status.policy.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-008-BE-06 DealerPerformanceSpec

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `tests/api/dealer-performance.spec.ts` (new). Test file: `tests/api/dealer-performance.spec.spec.ts`. |
| Classes and methods | DealerPerformanceSpec: assertOwnDealerOnly, assertAverageHasNoNames, assertStatusWhenNotClosed |
| What to do | `assertOwnDealerOnly`:<br>1. Seed scores for D1 and D2; read as D1 with D2's id in the query.<br>2. Expect D1's score only.<br>`assertAverageHasNoNames`:<br>1. Read the report.<br>2. Expect the average as one number and no dealer name or score of another dealer anywhere in the answer.<br>`assertStatusWhenNotClosed`:<br>1. Read the current month and a month with no formula.<br>2. Expect in progress and not set, with no number in either. |
| Depends on | none (can start at once) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-DLR01-008. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/tests/api/dealer-performance.spec.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-DLR01-008-BE-01 | AC-US-DLR01-008-01, AC-US-DLR01-008-02, AC-US-DLR01-008-03, AC-US-DLR01-008-04, AC-US-DLR01-008-05 | TC-DLR01-008-P01, TC-DLR01-008-P02, TC-DLR01-008-P03, TC-DLR01-008-S01, TC-DLR01-008-S02, TC-DLR01-008-C13 | `apps/admin-api/src/controllers/dealer-console/dealer-performance.controller.ts` | section 6, slice 8 |
| ST-DLR01-008-BE-02 | - | - | `apps/admin-api/src/dtos/dealer-console/performance-query.dto.ts` | section 6, slice 8 |
| ST-DLR01-008-BE-03 | - | - | `apps/admin-api/src/transformer/dealer-performance.transformer.ts` | section 6, slice 8 |
| ST-DLR01-008-BE-04 | AC-US-DLR01-008-01, AC-US-DLR01-008-02, AC-US-DLR01-008-03 | TC-DLR01-008-J01, TC-DLR01-008-J02, TC-DLR01-008-J03 | `libs/reports/src/services/dealer-performance-report.service.ts` | section 6, slice 8 |
| ST-DLR01-008-BE-05 | - | - | `libs/reports/src/policies/score-status.policy.ts` | section 6, slice 8 |
| ST-DLR01-008-BE-06 | - | - | `tests/api/dealer-performance.spec.ts` | section 6, slice 8 |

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
| TBD-DLR01-13 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md, the story and the pseudo-code. |
