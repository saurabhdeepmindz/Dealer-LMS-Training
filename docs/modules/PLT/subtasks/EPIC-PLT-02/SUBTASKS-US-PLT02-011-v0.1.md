# Sub-tasks · US-PLT02-011 Operations are alarmed to problems before customers feel them

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-PLT02-011** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-PLT02-011 Operations are alarmed to problems before customers feel them |
| Epic | EPIC-PLT-02 (Platform foundation, rollout and monitoring) |
| Layer | Integration (back-end classes) |
| Story size | Medium |
| Built from | LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md, slice 11; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 3 |
| Acceptance criteria | 2 (1 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-PLT02-07 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-PLT02-011-01 | AC-PLT02-X-30 | Given one of these conditions: a high rate of server errors, slow responses at the 95th percentile, repeated restarts of a task, a message in a dead-letter queue, database load or storage near its limit, failed certificate jobs, failed code sends, or errors from the language model or the delivery network, when it occurs, then an alarm is sent to Deepmindz operations by e-mail and the messaging channel. | - | TC-PLT02-011-P01 | ST-PLT02-011-IN-01 |
| AC-US-PLT02-011-02 | AC-SEC-PLT02-X-09 | Given repeated failures or a message in a dead-letter queue, when the threshold is passed, then an alert goes to the named owner in operations. | TC-PLT02-011-S01 (security) | - | ST-PLT02-011-IN-02 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AlertChannels | ST-PLT01-013-IN-03 | ST-PLT02-011-IN-02 |
| SecurityEventEmitter | ST-PLT01-013-BE-01 | ST-PLT02-011-IN-02 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| MetricsPublisher | ST-PLT02-010-BE-02 | ST-PLT02-011-IN-01 |

## 4. Work order (test first)

Start with card ST-PLT02-011-IN-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-PLT02-011-IN-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-PLT02-011-BE-01 | supporting unit test | AlarmConditionList: names |
| 2 | ST-PLT02-011-IN-01 | TC-PLT02-011-E01, TC-PLT02-011-P01 | PlatformAlarmRules: alarmOnThreshold |
| 3 | ST-PLT02-011-IN-02 | TC-PLT02-011-S01 | AlertRouting: route, escalate |

## 5. The sub-tasks

### ST-PLT02-011-IN-01 PlatformAlarmRules

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `infra/terraform/modules/alarms/main.tf` (new). |
| Classes and methods | PlatformAlarmRules: alarmOnThreshold |
| What to do | One alarm per named condition: high rate of server errors, slow 95th percentile, repeated task restarts, a message in a dead-letter queue, database load or storage near its limit, failed certificate jobs, failed code sends, language-model errors, delivery-network errors. Each has a threshold and a metric name from AlarmConditionList.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | AlarmConditionList.names (ST-PLT02-011-BE-01); MetricsPublisher.count (ST-PLT02-010-BE-02) |
| Test first | Cases TC-PLT02-011-E01, TC-PLT02-011-P01. Plan check and a test fire of the alarm in the test environment. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/infra/terraform/modules/alarms/main.tf` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-PLT02-011-E01, TC-PLT02-011-P01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-011-IN-02 AlertRouting

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `infra/terraform/modules/alerts/main.tf` (new). |
| Classes and methods | AlertRouting: route, escalate |
| What to do | **Call SecurityEventEmitter** (LLD-EPIC-PLT-01, ST-PLT01-013-BE-01) for control A09; do not rebuild it.<br>On a threshold passed or a dead-letter message, send to the named owner in operations (e-mail and messaging channel); repeated failures escalate to the next owner; if one channel fails the second is used. Uses AlertChannels of PLT-01 slice 13. |
| Depends on | PLT-01 slice 13 AlertChannels (owner epic or framework; use the stand-in port until it exists); SecurityEventEmitter.emit (LLD-EPIC-PLT-01, ST-PLT01-013-BE-01); AlertChannels (LLD-EPIC-PLT-01, ST-PLT01-013-IN-03) |
| Test first | Cases TC-PLT02-011-S01. Plan check and a test fire of the alarm in the test environment. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/infra/terraform/modules/alerts/main.tf` |
| OWASP | A09 · AC-SEC-PLT02-X-09 · An alert goes to the named owner in operations |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-PLT02-011-S01). The security test TC-PLT02-011-S01 of AC-SEC-PLT02-X-09 passes, and `@owasp A09 AC-SEC-PLT02-X-09` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-011-BE-01 AlarmConditionList

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/observability/src/policies/alarm-condition-list.policy.ts` (new). Test file: `libs/observability/src/policies/alarm-condition-list.policy.spec.ts`. |
| Classes and methods | AlarmConditionList: names |
| What to do | Per the LLD slice 11: names |
| Depends on | none (can start at once) |
| Test first | Unit test: each rule at its limit, one below and one above. No case id of its own: it carries US-PLT02-011. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/observability/src/policies/alarm-condition-list.policy.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-PLT02-011-IN-01 | AC-US-PLT02-011-01 | TC-PLT02-011-E01, TC-PLT02-011-P01 | `infra/terraform/modules/alarms/main.tf` | section 6, slice 11 |
| ST-PLT02-011-IN-02 | AC-US-PLT02-011-02 | TC-PLT02-011-S01 | `infra/terraform/modules/alerts/main.tf` | section 6, slice 11 |
| ST-PLT02-011-BE-01 | - | - | `libs/observability/src/policies/alarm-condition-list.policy.ts` | section 6, slice 11 |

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
| TBD-PLT02-07 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md, the story and the pseudo-code. |
