# Sub-tasks · US-PLT02-005 Operations deploy each release through the pipeline and put the previous release back if it fails

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-PLT02-005** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-PLT02-005 Operations deploy each release through the pipeline and put the previous release back if it fails |
| Epic | EPIC-PLT-02 (Platform foundation, rollout and monitoring) |
| Layer | Integration (back-end classes) |
| Story size | High |
| Built from | LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md, slice 5; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 9 |
| Acceptance criteria | 5 (2 security) |
| Contracts | API-HLT-02 |
| Items decided later (TBD) | TBD-PLT02-05 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-PLT02-005-01 | AC-PLT02-X-12 | Given a request for a feature of phase 2 (games, NCR rollout) or phase 3 (riding simulator), when the phase 1 release is built, then no operation, job or setting for it exists in the release; they are not part of this document. | - | TC-PLT02-005-P01 | ST-PLT02-005-IN-01 |
| AC-US-PLT02-005-02 | AC-PLT02-X-18 | Given a planned release, when it is deployed, then it is rolled out task by task so that at least two tasks of the customer API stay in service; a release that needs a stop of service is announced to the tenant first (to confirm, P-4). | - | TC-PLT02-005-P02 | ST-PLT02-005-IN-01 |
| AC-US-PLT02-005-03 | AC-PLT02-X-19 | Given a failed deployment, when its health checks fail (API-HLT-02 answers 503), then the previous release is put back automatically and an alarm is raised. | - | TC-PLT02-005-P03 | ST-PLT02-005-IN-01 |
| AC-US-PLT02-005-04 | AC-SEC-PLT02-X-01 | Given a person who is not a platform operator, when they try to change an environment, deploy a release or read production logs, then the access is refused and the attempt is logged. | TC-PLT02-005-S01 (security) | - | ST-PLT02-005-IN-06 |
| AC-US-PLT02-005-05 | AC-SEC-PLT02-X-06 | Given a release, when the pipeline runs, then the change was reviewed, known critical and high findings with a fix stop the build, the image is built by the pipeline only, and the production deployment needs the manual approval of the customer's release approver. | TC-PLT02-005-S02 (security) | - | ST-PLT02-005-IN-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| RouteInventory | ST-PLT01-001-BE-16 | ST-PLT02-005-BE-02 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| RecordPlatformActionCommand | ST-PLT02-003-BE-11 | ST-PLT02-005-IN-03 |
| PlanCheck | ST-PLT02-004-IN-09 | ST-PLT02-005-IN-01 |
| PlatformAlarmRules | ST-PLT02-011-IN-01 | ST-PLT02-005-IN-03 |

## 4. Work order (test first)

Start with card ST-PLT02-005-IN-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-PLT02-005-IN-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-PLT02-005-IN-06 | TC-PLT02-005-S01 | OperatorAccess: restrict |
| 2 | ST-PLT02-005-BE-01 | supporting unit test | PlatformPermissions: (constants: platform.operate, tenant.setup, assistant.quality.read) |
| 3 | ST-PLT02-005-BE-02 | supporting unit test | PhaseOneScopeSpec: assertOnlyPhaseOneRoutes |
| 4 | ST-PLT02-005-BE-03 | supporting unit test | PhaseOneScope: routes, jobs, settings |
| 5 | ST-PLT02-005-IN-01 | TC-PLT02-005-E01, TC-PLT02-005-P01, TC-PLT02-005-E02, TC-PLT02-005-P02, TC-PLT02-005-E03, TC-PLT02-005-P03, TC-PLT02-005-S02 | ReleasePipeline: build, test, deploy, gate |
| 6 | ST-PLT02-005-IN-02 | supporting unit test | RollingDeploy: deployTaskByTask |
| 7 | ST-PLT02-005-IN-03 | supporting unit test | HealthWatch: watchReadiness, rollBack |
| 8 | ST-PLT02-005-IN-04 | supporting unit test | ReleaseApproval: requireApprover |
| 9 | ST-PLT02-005-IN-05 | supporting unit test | PlannedStopNotice: announce |

## 5. The sub-tasks

### ST-PLT02-005-IN-01 ReleasePipeline

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `Jenkinsfile` (new). Test file: `Jenkinsfile.spec.ts`. |
| Classes and methods | ReleasePipeline: build, test, deploy, gate |
| What to do | **New control A06, built here:** The change was reviewed, known critical and high findings with a fix stop the build, the image is built by the pipeline only, and the production deployment needs the manual approval of the customer's release approver.<br>`build`: Install, lint and build once; tag the image with the commit id; the same image goes to every environment.<br>`test`: Run unit, integration and the platform security checks; any failure stops the pipeline.<br>`deploy`: Call PlanCheck.run, then RollingDeploy for dev; UAT and production wait for ReleaseApproval.requireApprover.<br>`gate`: Refuse to deploy a commit that has no reviewed merge request (branch rule of LLD-EPIC-PLT-01 slice 15) or whose tests did not all pass.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | PLT-01 slice 15 gates (owner epic or framework; use the stand-in port until it exists); ReleaseApproval.requireApprover (ST-PLT02-005-IN-04); PlanCheck.run (ST-PLT02-004-IN-09); RollingDeploy (ST-PLT02-005-IN-02) |
| Test first | Cases TC-PLT02-005-E01, TC-PLT02-005-E02, TC-PLT02-005-E03, TC-PLT02-005-P01, TC-PLT02-005-P02, TC-PLT02-005-P03, TC-PLT02-005-S02. Unit test beside the file. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/Jenkinsfile` |
| OWASP | A06 · AC-SEC-PLT02-X-06 · The change was reviewed, known critical and high findings with a fix stop the build, the image is built by the pipeline only, and the production deployment needs the manual approval of the customer's release approver |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-PLT02-005-E01, TC-PLT02-005-E02, TC-PLT02-005-E03, TC-PLT02-005-P01, TC-PLT02-005-P02, TC-PLT02-005-P03, TC-PLT02-005-S02). The security test TC-PLT02-005-S02 of AC-SEC-PLT02-X-06 passes, and `@owasp A06 AC-SEC-PLT02-X-06` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-005-IN-02 RollingDeploy

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `infra/jenkins/stages/rolling-deploy.groovy` (new). Test file: `infra/jenkins/stages/rolling-deploy.spec.ts`. |
| Classes and methods | RollingDeploy: deployTaskByTask |
| What to do | `deployTaskByTask`:<br>1. For each task: start the new task, wait until it is ready, then stop one old task; never drop below two customer-api tasks in service.<br>2. After each task call HealthWatch.watchReadiness; stop the loop at the first failure and call HealthWatch.rollBack. |
| Depends on | HealthWatch.watchReadiness (ST-PLT02-005-IN-03) |
| Test first | Unit test beside the file. No case id of its own: it carries US-PLT02-005. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/infra/jenkins/stages/rolling-deploy.groovy` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-005-IN-03 HealthWatch

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `infra/jenkins/stages/health-watch.groovy` (new). Test file: `infra/jenkins/stages/health-watch.spec.ts`. |
| Classes and methods | HealthWatch: watchReadiness, rollBack |
| What to do | `watchReadiness`:<br>1. After each task is replaced, call the readiness route (API-HLT-02) every few seconds for the time stated in the settings.<br>2. Any 503 or no answer counts as a failure; return failed to the caller.<br>`rollBack`:<br>1. Put the previous image back, stop the release and raise the alarm through PlatformAlarmRules (slice 11).<br>2. Write the reason and the release id in the pipeline log. |
| Depends on | RollingDeploy (ST-PLT02-005-IN-02); RecordPlatformActionCommand.run (ST-PLT02-003-BE-11); PlatformAlarmRules (ST-PLT02-011-IN-01) |
| Test first | Unit test beside the file. No case id of its own: it carries US-PLT02-005. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/infra/jenkins/stages/health-watch.groovy` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-005-IN-04 ReleaseApproval

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `infra/jenkins/stages/release-approval.groovy` (new). Test file: `infra/jenkins/stages/release-approval.spec.ts`. |
| Classes and methods | ReleaseApproval: requireApprover |
| What to do | `requireApprover`:<br>1. Pause before UAT and production; only a named approver (TBD-PLT02-05) can continue; record who approved and when.<br>2. An approval by the person who started the release alone is refused (OperatorAccess). |
| Depends on | OperatorAccess (ST-PLT02-005-IN-06) |
| Test first | Unit test beside the file. No case id of its own: it carries US-PLT02-005. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/infra/jenkins/stages/release-approval.groovy` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-005-IN-05 PlannedStopNotice

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `infra/jenkins/stages/planned-stop-notice.groovy` (new). Test file: `infra/jenkins/stages/planned-stop-notice.spec.ts`. |
| Classes and methods | PlannedStopNotice: announce |
| What to do | `announce`:<br>1. Before a release that needs a stop, post the notice through the shared notice channel with the date and length of the stop (3 days ahead, open point P-4).<br>2. If the notice is not sent the stage fails and the release waits. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the file. No case id of its own: it carries US-PLT02-005. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/infra/jenkins/stages/planned-stop-notice.groovy` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-005-IN-06 OperatorAccess

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `infra/terraform/modules/operator-access/main.tf` (new). |
| Classes and methods | OperatorAccess: restrict |
| What to do | **New control A01, built here:** Only platform operators change an environment, deploy or read production logs; other attempts are refused and logged.<br>Only the platform operator group may change an environment, deploy or read production logs; every other attempt is refused by the cloud access rules and logged by the cloud's access trail. |
| Depends on | PlatformPermissions (API side) (owner epic or framework; use the stand-in port until it exists) |
| Test first | Cases TC-PLT02-005-S01. Plan check and a test fire of the alarm in the test environment. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/infra/terraform/modules/operator-access/main.tf` |
| OWASP | A01 · AC-SEC-PLT02-X-01 · Only platform operators change an environment, deploy or read production logs; other attempts are refused and logged |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-PLT02-005-S01). The security test TC-PLT02-005-S01 of AC-SEC-PLT02-X-01 passes, and `@owasp A01 AC-SEC-PLT02-X-01` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-005-BE-01 PlatformPermissions

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/security/src/constants/platform-permissions.ts` (new). Test file: `libs/security/src/constants/platform-permissions.spec.ts`. |
| Classes and methods | PlatformPermissions: (constants: platform.operate, tenant.setup, assistant.quality.read) |
| What to do | 1. LLD says: (constants: platform.operate, tenant.setup, assistant.quality.read)<br>2. Per the LLD slice 5: (constants: platform.operate, tenant.setup, assistant.quality.read) |
| Depends on | none (can start at once) |
| Test first | Unit test beside the file. No case id of its own: it carries US-PLT02-005. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/security/src/constants/platform-permissions.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-005-BE-02 PhaseOneScopeSpec

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `tests/api/phase-one-scope.spec.ts` (new). Test file: `tests/api/phase-one-scope.spec.spec.ts`. |
| Classes and methods | PhaseOneScopeSpec: assertOnlyPhaseOneRoutes |
| What to do | `assertOnlyPhaseOneRoutes`: Collect every route, job and setting of the build (RouteInventory.collect); fail when one is not in PhaseOneScope (no games, NCR roll-out, riding simulator). |
| Depends on | RouteInventory.collect (LLD-EPIC-PLT-01, ST-PLT01-001-BE-16); PhaseOneScope (ST-PLT02-005-BE-03) |
| Test first | Unit test beside the file. No case id of its own: it carries US-PLT02-005. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/tests/api/phase-one-scope.spec.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-005-BE-03 PhaseOneScope

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `config/phase-one-scope.ts` (new). Test file: `config/phase-one-scope.spec.ts`. |
| Classes and methods | PhaseOneScope: routes, jobs, settings |
| What to do | `routes`: routes of PhaseOneScope for the story (operations deploy each release through the pipeline and put the previous release back if it fails): follow the LLD slice 5; keep the method within 30 lines.<br>`jobs`: jobs of PhaseOneScope for the story (operations deploy each release through the pipeline and put the previous release back if it fails): follow the LLD slice 5; keep the method within 30 lines.<br>`settings`: settings of PhaseOneScope for the story (operations deploy each release through the pipeline and put the previous release back if it fails): follow the LLD slice 5; keep the method within 30 lines. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the file. No case id of its own: it carries US-PLT02-005. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/config/phase-one-scope.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-PLT02-005-IN-01 | AC-US-PLT02-005-01, AC-US-PLT02-005-02, AC-US-PLT02-005-03, AC-US-PLT02-005-05 | TC-PLT02-005-E01, TC-PLT02-005-P01, TC-PLT02-005-E02, TC-PLT02-005-P02, TC-PLT02-005-E03, TC-PLT02-005-P03, TC-PLT02-005-S02 | `Jenkinsfile` | section 6, slice 5 |
| ST-PLT02-005-IN-02 | - | - | `infra/jenkins/stages/rolling-deploy.groovy` | section 6, slice 5 |
| ST-PLT02-005-IN-03 | - | - | `infra/jenkins/stages/health-watch.groovy` | section 6, slice 5 |
| ST-PLT02-005-IN-04 | - | - | `infra/jenkins/stages/release-approval.groovy` | section 6, slice 5 |
| ST-PLT02-005-IN-05 | - | - | `infra/jenkins/stages/planned-stop-notice.groovy` | section 6, slice 5 |
| ST-PLT02-005-IN-06 | AC-US-PLT02-005-04 | TC-PLT02-005-S01 | `infra/terraform/modules/operator-access/main.tf` | section 6, slice 5 |
| ST-PLT02-005-BE-01 | - | - | `libs/security/src/constants/platform-permissions.ts` | section 6, slice 5 |
| ST-PLT02-005-BE-02 | - | - | `tests/api/phase-one-scope.spec.ts` | section 6, slice 5 |
| ST-PLT02-005-BE-03 | - | - | `config/phase-one-scope.ts` | section 6, slice 5 |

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
| TBD-PLT02-05 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md, the story and the pseudo-code. |
