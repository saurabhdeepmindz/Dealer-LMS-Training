# Sub-tasks · US-PLT01-013 · Operations receive alerts on repeated failures, keep logs in one safe store, and hold a written incident plan

**Version 0.1** · 27 Dec 2026 · Draft for review · Built from the LLD v0.1, the story and the pseudo-code  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document lists the work of one story as small cards. Each card names the file, the class and method, what to do, what it needs, the test to write first and when it is done. The LLD reserved the IDs; this document adds the detail and does not change an ID.

| Item | Value |
|---|---|
| Story | US-PLT01-013 · Operations receive alerts on repeated failures, keep logs in one safe store, and hold a written incident plan |
| Epic | EPIC-PLT-01 |
| Built from | LLD LLD-EPIC-PLT-01-security-baseline-v0.1.md (v0.1), slice 13; section 7a for the controls; pseudo-code folder `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code` |
| Sub-tasks | 6 cards (1 BE, 5 IN) |
| Criteria | 3 (3 security) |
| Test closer | ST-PLT01-013-IN-05 (see section 8) |
| Version | 0.1 |

## 2. Acceptance criteria and tests

A security criterion has one security test (`S01`, `S02`, ...). Other criteria have two tests, as the story test plan names them. Results are saved under `docs/releases/R&lt;n&gt;/sprints/S&lt;nn&gt;/test-results/security/` for security tests.

| Criterion | Epic criterion | Meaning (Given / When / Then) | Unit or API test | End-to-end or security test | Cards that make it pass |
|---|---|---|---|---|---|
| AC-US-PLT01-013-01 | AC-SEC-PLT-57 | Given repeated failures, when the stated threshold is passed, then an alert is raised to the named owner. | - | `TC-PLT01-013-S01` (S01) | ST-PLT01-013-BE-01, ST-PLT01-013-IN-02, ST-PLT01-013-IN-03 |
| AC-US-PLT01-013-02 | AC-SEC-PLT-58 | Given the logs of every service, when the settings are read, then they go to one store, cannot be changed by the services that write them, and are kept for the stated number of days. | - | `TC-PLT01-013-S02` (S02) | ST-PLT01-013-IN-01 |
| AC-US-PLT01-013-03 | AC-SEC-PLT-59 | Given a suspected security event, when the team needs to act, then a short written plan names the owner, the steps, the contacts and the evidence to keep; it was walked through at least once. | - | `TC-PLT01-013-S03` (S03) | ST-PLT01-013-IN-04, ST-PLT01-013-IN-05 |

## 3. What must exist first

There is no foundation sub-task (story number 000) in this epic. The folders, libraries and apps of the scaffold exist; the cards fill them.

| Sub-task of another story | Class | Needed by cards |
|---|---|---|
| ST-PLT01-011-BE-03 | MaskedLogger | ST-PLT01-013-BE-01 |

## 4. Work order (test first)

Step 0: **ST-PLT01-013-IN-05** writes the placeholder for each security test of this story (TC-PLT01-013-S01, TC-PLT01-013-S02, TC-PLT01-013-S03) from the Given / When / Then of the criterion. Then the cards below, each starting with its own tests.

| Order | Sub-task | Tests to write first | Then the code |
|---|---|---|---|
| 1 | ST-PLT01-013-BE-01 | TC-PLT01-013-S01 · `security-event-emitter.service.spec.ts` | `security-event-emitter.service.ts`: SecurityEventEmitter |
| 2 | ST-PLT01-013-IN-01 | TC-PLT01-013-S02 | `log-store.tf`: LogStoreConfig |
| 3 | ST-PLT01-013-IN-02 | TC-PLT01-013-S01 | `alarms.tf`: AlarmRules |
| 4 | ST-PLT01-013-IN-03 | TC-PLT01-013-S01 | `alert-channels.tf`: AlertChannels |
| 5 | ST-PLT01-013-IN-04 | TC-PLT01-013-S03 | `INCIDENT-PLAN-v0.1.md`: IncidentPlan |
| 6 | ST-PLT01-013-IN-05 | TC-PLT01-013-S03 | `INCIDENT-WALKTHROUGH-v0.1.md`: IncidentWalkthrough |

## 5. The sub-tasks

### ST-PLT01-013-BE-01 · SecurityEventEmitter

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `backend/libs/observability/src/services/security-event-emitter.service.ts` (new file) |
| Classes and methods | SecurityEventEmitter: emit · story US-PLT01-013 · contract none (platform) |
| What to do | emit: 1) Write one structured line (kind, tenant, route, no personal values) that the alarm filters count; call through MaskedLogger. |
| Depends on | ST-PLT01-011-BE-03 (MaskedLogger.warn) |
| Test first | `TC-PLT01-013-S01`; unit test `security-event-emitter.service.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/observability/src/services/security-event-emitter.service.ts` |
| OWASP | A09 · AC-SEC-PLT-57 · Alert when failures pass the threshold |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the security test of each criterion named in the OWASP row passes (`S` test of AC-SEC-PLT-57), and `@owasp <code> <criterion>` is in the class block of the pseudo-code. The class is not marked built before that. |

### ST-PLT01-013-IN-01 · LogStoreConfig

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `infra/terraform/log-store.tf` (new file) |
| Classes and methods | LogStoreConfig: (settings) · story US-PLT01-013 · contract none (platform) |
| What to do | applyRetention: 1) Make the control true (A09 AC-SEC-PLT-58): All logs to one store, write-only for services, kept for the stated days |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-013-S02`; evidence is the pipeline or configuration check named in the story test plan, saved as a report |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/infra/terraform/log-store.tf` |
| OWASP | A09 · AC-SEC-PLT-58 · All logs to one store, write-only for services, kept for the stated days |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | uses the shared day helper, no own date arithmetic; a test with the clock at 23:00 local time |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the security test of each criterion named in the OWASP row passes (`S` test of AC-SEC-PLT-58), and `@owasp <code> <criterion>` is in the class block of the pseudo-code. The class is not marked built before that. |

### ST-PLT01-013-IN-02 · AlarmRules

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `infra/terraform/alarms.tf` (new file) |
| Classes and methods | AlarmRules: (alarms) · story US-PLT01-013 · contract none (platform) |
| What to do | (settings,: 1) Make AC-SEC-PLT-57 true: Given repeated failures, when the stated threshold is passed, then an alert is raised to the named owner. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-013-S01`; evidence is the pipeline or configuration check named in the story test plan, saved as a report |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/infra/terraform/alarms.tf` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-013-IN-03 · AlertChannels

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `infra/terraform/alert-channels.tf` (new file) |
| Classes and methods | AlertChannels: (two channels) · story US-PLT01-013 · contract none (platform) |
| What to do | (settings,: 1) Make AC-SEC-PLT-57 true: Given repeated failures, when the stated threshold is passed, then an alert is raised to the named owner. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-013-S01`; evidence is the pipeline or configuration check named in the story test plan, saved as a report |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/infra/terraform/alert-channels.tf` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-013-IN-04 · IncidentPlan

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `docs/runbook/INCIDENT-PLAN-v0.1.md` (new file) |
| Classes and methods | IncidentPlan: (document) · story US-PLT01-013 · contract none (platform) |
| What to do | walkThrough: 1) Make the control true (A09 AC-SEC-PLT-59): Written incident plan, walked through once |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-013-S03`; evidence is the pipeline or configuration check named in the story test plan, saved as a report |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/docs/runbook/INCIDENT-PLAN-v0.1.md` |
| OWASP | A09 · AC-SEC-PLT-59 · Written incident plan, walked through once |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the security test of each criterion named in the OWASP row passes (`S` test of AC-SEC-PLT-59), and `@owasp <code> <criterion>` is in the class block of the pseudo-code. The class is not marked built before that. |

### ST-PLT01-013-IN-05 · IncidentWalkthrough

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `docs/runbook/INCIDENT-WALKTHROUGH-v0.1.md` (new file) |
| Classes and methods | IncidentWalkthrough: (record) · story US-PLT01-013 · contract none (platform) |
| What to do | (document): 1) Make AC-SEC-PLT-59 true: Given a suspected security event, when the team needs to act, then a short written plan names the owner, the steps, the contacts and the evidence to keep; it was walked through at least once. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-013-S03`; evidence is the pipeline or configuration check named in the story test plan, saved as a report; this card also writes the placeholders of all security tests of the story first |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/docs/runbook/INCIDENT-WALKTHROUGH-v0.1.md` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. All security tests of the story (TC-PLT01-013-S01, TC-PLT01-013-S02, TC-PLT01-013-S03) are real and saved under `docs/releases/R&lt;n&gt;/sprints/S&lt;nn&gt;/test-results/security/`. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-PLT01-013-BE-01 | AC-US-PLT01-013-01 (AC-SEC-PLT-57) | TC-PLT01-013-S01 | `backend/libs/observability/src/services/security-event-emitter.service.ts` | EPIC-PLT-01 section 6, slice 13, section 7a |
| ST-PLT01-013-IN-01 | AC-US-PLT01-013-02 (AC-SEC-PLT-58) | TC-PLT01-013-S02 | `infra/terraform/log-store.tf` | EPIC-PLT-01 section 6, slice 13, section 7a |
| ST-PLT01-013-IN-02 | AC-US-PLT01-013-01 (AC-SEC-PLT-57) | TC-PLT01-013-S01 | `infra/terraform/alarms.tf` | EPIC-PLT-01 section 6, slice 13 |
| ST-PLT01-013-IN-03 | AC-US-PLT01-013-01 (AC-SEC-PLT-57) | TC-PLT01-013-S01 | `infra/terraform/alert-channels.tf` | EPIC-PLT-01 section 6, slice 13 |
| ST-PLT01-013-IN-04 | AC-US-PLT01-013-03 (AC-SEC-PLT-59) | TC-PLT01-013-S03 | `docs/runbook/INCIDENT-PLAN-v0.1.md` | EPIC-PLT-01 section 6, slice 13, section 7a |
| ST-PLT01-013-IN-05 | AC-US-PLT01-013-03 (AC-SEC-PLT-59) | TC-PLT01-013-S03 | `docs/runbook/INCIDENT-WALKTHROUGH-v0.1.md` | EPIC-PLT-01 section 6, slice 13 |

## 7. Rules for the developer

1. Start from the copied pseudo-code (`/prd` copies it into the source folder one story at a time; never overwrite an existing file).
2. Write the test first and see it fail for the right reason. A test not yet written is `it.todo`.
3. Keep each class within 250 lines and each method within 30 lines.
4. Update the LLD and the pseudo-code in the same piece of work as the code; raise the LLD version; the old version goes to `archive/`.
5. `@status` goes `pseudo`, then `elaborated`, then `built` (tested and merged). A control class is not `built` before its security test passes.
6. No secret, token, password or personal value in a log line, a test file or a message.
7. Call a platform class instead of writing the check again; settings come from `config/` only.

## 8. Open points

| Point | Suggested answer | Decision made |
|---|---|---|
| The LLD reserves no separate test-pack sub-task for this story | {blue}ST-PLT01-013-IN-05 closes the story tests: it writes the security test placeholders first and saves the results{/blue} | |
| Relative sizes are a first view | {blue}Check sizes at sprint planning; hours come from the estimate allowance, never from this document{/blue} | |
| Pipeline, infrastructure and rule files are placed by the later step create-ci-cd | {blue}Keep the paths of the LLD until that step confirms them{/blue} | |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| 0.1 | 27 Dec 2026 | First draft from LLD v0.1 and the pseudo-code |
