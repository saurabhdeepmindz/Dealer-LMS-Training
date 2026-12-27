# Sub-tasks · US-PLT02-001 Load balancer and monitoring ask whether the program is running and ready

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-PLT02-001** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-PLT02-001 Load balancer and monitoring ask whether the program is running and ready |
| Epic | EPIC-PLT-02 (Platform foundation, rollout and monitoring) |
| Layer | Back end |
| Story size | Low |
| Built from | LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md, slice 1; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 10 |
| Acceptance criteria | 4 (2 security) |
| Contracts | API-HLT-01, API-HLT-02 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-PLT02-001-01 | AC-PLT02-X-20 | Given the service is running, when the load balancer calls the liveness probe (API-HLT-01), then it answers 200 and returns no data about the system; given the program has stopped, then no 200 is returned. | TC-PLT02-001-J01 | TC-PLT02-001-P01 | ST-PLT02-001-BE-01 |
| AC-US-PLT02-001-02 | AC-PLT02-X-21 | Given the database or the queue cannot be reached, when the readiness probe is called (API-HLT-02), then it answers 503 and the load balancer takes the task out of service; given both can be reached, it answers 200 with no data in the body. | TC-PLT02-001-J02 | TC-PLT02-001-P02 | ST-PLT02-001-BE-01 |
| AC-US-PLT02-001-03 | AC-SEC-PLT02-X-04 | Given a probe (API-HLT-01 or API-HLT-02) or any failure, when the answer is sent, then it carries no stack, path, version or setting name and no tenant data. | TC-PLT02-001-S01 (security) | - | ST-PLT02-001-BE-07 |
| AC-US-PLT02-001-04 | AC-SEC-PLT02-X-12 | Given an error inside a check such as the permission lookup or the database, when the request is handled, then it is refused (fail closed) and the readiness probe shows the problem. | TC-PLT02-001-S02 (security) | - | ST-PLT02-001-BE-03 |

| Contract | Contract check | Card |
|---|---|---|
| API-HLT-01 | TC-PLT02-001-C01 | ST-PLT02-001-BE-01 |
| API-HLT-02 | TC-PLT02-001-C02 | ST-PLT02-001-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| FailClosedRunner | ST-PLT01-007-BE-04 | ST-PLT02-001-BE-03 |
| MaskedLogger | ST-PLT01-011-BE-03 | ST-PLT02-001-BE-03 |
| StandardErrorFilter | ST-PLT01-011-BE-06 | ST-PLT02-001-BE-01 |

## 4. Work order (test first)

Start with card ST-PLT02-001-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-PLT02-001-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-PLT02-001-BE-07 | TC-PLT02-001-S01 | NotReadyException: toBody |
| 2 | ST-PLT02-001-BE-01 | TC-PLT02-001-J01, TC-PLT02-001-P01, TC-PLT02-001-J02, TC-PLT02-001-P02, TC-PLT02-001-C01, TC-PLT02-001-C02 | CustomerHealthController: live, ready |
| 3 | ST-PLT02-001-BE-02 | supporting unit test | AdminHealthController: live, ready |
| 4 | ST-PLT02-001-BE-03 | TC-PLT02-001-S02 | ReadinessProbe: check, register |
| 5 | ST-PLT02-001-BE-04 | supporting unit test | DependencyCheck: (interface: name, ping) |
| 6 | ST-PLT02-001-BE-05 | supporting unit test | DatabasePing: ping |
| 7 | ST-PLT02-001-BE-06 | supporting unit test | QueuePing: ping |
| 8 | ST-PLT02-001-BE-08 | supporting unit test | ProbeSettings: timeoutMs |
| 9 | ST-PLT02-001-BE-09 | supporting unit test | PublicRoutes: (two lines added: /health/live, /health/ready, with the reason) |
| 10 | ST-PLT02-001-BE-10 | supporting unit test | HealthProbeSpec: assertNoDetail, assertFailClosed, assertNoData |

## 5. The sub-tasks

### ST-PLT02-001-BE-01 CustomerHealthController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `apps/customer-api/src/controllers/health/health.controller.ts` (new). Test file: `apps/customer-api/src/controllers/health/health.controller.spec.ts`. |
| Classes and methods | CustomerHealthController: live, ready |
| What to do | `live`: Answer 200 with an empty data body as soon as the program can answer. Public route (no session, no tenant); the route sits outside the /api prefix.<br>`ready`: Call ReadinessProbe.check; on success answer 200 with an empty data body. The 503 body is built by NotReadyException.toBody and StandardErrorFilter.catch: no stack, path, version, setting name or tenant data.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | PublicRoutes (config) (owner epic or framework; use the stand-in port until it exists); ReadinessProbe.check (ST-PLT02-001-BE-03); NotReadyException.toBody (ST-PLT02-001-BE-07); StandardErrorFilter.catch (LLD-EPIC-PLT-01, ST-PLT01-011-BE-06) |
| Test first | Cases TC-PLT02-001-C01, TC-PLT02-001-C02, TC-PLT02-001-J01, TC-PLT02-001-J02, TC-PLT02-001-P01, TC-PLT02-001-P02. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/apps/customer-api/src/controllers/health/health.controller.ts` |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-PLT02-001-C01, TC-PLT02-001-C02, TC-PLT02-001-J01, TC-PLT02-001-J02, TC-PLT02-001-P01, TC-PLT02-001-P02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-001-BE-02 AdminHealthController

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `apps/admin-api/src/controllers/health/health.controller.ts` (new). Test file: `apps/admin-api/src/controllers/health/health.controller.spec.ts`. |
| Classes and methods | AdminHealthController: live, ready |
| What to do | `live`:<br>1. Route: GET /health/live (contract API-HLT-01).<br>2. Refusals the contract names: 503 SERVICE_UNAVAILABLE; 500 INTERNAL_ERROR.<br>3. Call the service of the story; do no work here.<br>`ready`:<br>1. Route: GET /health/live (contract API-HLT-01).<br>2. Refusals the contract names: 503 SERVICE_UNAVAILABLE; 500 INTERNAL_ERROR.<br>3. Call the service of the story; do no work here. |
| Depends on | none (can start at once) |
| Test first | API test (P cases): the route answers as the contract says for a good call and for each refusal it names. No case id of its own: it carries US-PLT02-001. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/apps/admin-api/src/controllers/health/health.controller.ts` |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-001-BE-03 ReadinessProbe

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `libs/core/src/services/readiness-probe.service.ts` (new). Test file: `libs/core/src/services/readiness-probe.service.spec.ts`. |
| Classes and methods | ReadinessProbe: check, register |
| What to do | **Call FailClosedRunner** (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04) for control A04; do not rebuild it.<br>`check`:<br>1. Run every registered DependencyCheck (DatabasePing.ping, QueuePing.ping) in parallel, each with the time limit of ProbeSettings.timeoutMs.<br>2. Run each check inside FailClosedRunner.run, so an error or a time-out counts as not ready.<br>3. If any check failed, throw NotReadyException (503, empty body).<br>4. Write the cause to the log through MaskedLogger (never into the answer).<br>`register`: register of ReadinessProbe for the story (load balancer and monitoring ask whether the program is running and ready): follow the LLD slice 1; keep the method within 30 lines. |
| Depends on | DatabasePing.ping (ST-PLT02-001-BE-05); QueuePing.ping (ST-PLT02-001-BE-06); ProbeSettings (ST-PLT02-001-BE-08); FailClosedRunner.run (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04); MaskedLogger.error (LLD-EPIC-PLT-01, ST-PLT01-011-BE-03); DependencyCheck (ST-PLT02-001-BE-04); NotReadyException (ST-PLT02-001-BE-07) |
| Test first | Cases TC-PLT02-001-S02. Unit test beside the file. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/core/src/services/readiness-probe.service.ts` |
| OWASP | A04 · AC-SEC-PLT02-X-12 · It is refused (fail closed) and the readiness probe shows the problem |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-PLT02-001-S02). The security test TC-PLT02-001-S02 of AC-SEC-PLT02-X-12 passes, and `@owasp A04 AC-SEC-PLT02-X-12` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-001-BE-04 DependencyCheck

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/core/src/interfaces/dependency-check.interface.ts` (new). Test file: `libs/core/src/interfaces/dependency-check.interface.spec.ts`. |
| Classes and methods | DependencyCheck: (interface: name, ping) |
| What to do | 1. LLD says: (interface: name, ping)<br>2. Per the LLD slice 1: (interface: name, ping) |
| Depends on | none (can start at once) |
| Test first | Unit test beside the file. No case id of its own: it carries US-PLT02-001. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/core/src/interfaces/dependency-check.interface.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-001-BE-05 DatabasePing

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/database/src/services/database-ping.service.ts` (new). Test file: `libs/database/src/services/database-ping.service.spec.ts`. |
| Classes and methods | DatabasePing: ping |
| What to do | `ping`: ping of DatabasePing for the story (load balancer and monitoring ask whether the program is running and ready): follow the LLD slice 1; keep the method within 30 lines. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the file. No case id of its own: it carries US-PLT02-001. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/database/src/services/database-ping.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-001-BE-06 QueuePing

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/queues/src/services/queue-ping.service.ts` (new). Test file: `libs/queues/src/services/queue-ping.service.spec.ts`. |
| Classes and methods | QueuePing: ping |
| What to do | `ping`: ping of QueuePing for the story (load balancer and monitoring ask whether the program is running and ready): follow the LLD slice 1; keep the method within 30 lines. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the file. No case id of its own: it carries US-PLT02-001. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/queues/src/services/queue-ping.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-001-BE-07 NotReadyException

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/core/src/errors/not-ready.exception.ts` (new). Test file: `libs/core/src/errors/not-ready.exception.spec.ts`. |
| Classes and methods | NotReadyException: toBody |
| What to do | **Call StandardErrorFilter, BaseException** (LLD-EPIC-PLT-01) for control A05; do not rebuild it.<br>`toBody`: Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Cases TC-PLT02-001-S01. Unit test: the error body holds the standard code and message and no personal data. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/core/src/errors/not-ready.exception.ts` |
| OWASP | A05 · AC-SEC-PLT02-X-04 · It carries no stack, path, version or setting name and no tenant data |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-PLT02-001-S01). The security test TC-PLT02-001-S01 of AC-SEC-PLT02-X-04 passes, and `@owasp A05 AC-SEC-PLT02-X-04` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-001-BE-08 ProbeSettings

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `config/probe-settings.ts` (new). Test file: `config/probe-settings.spec.ts`. |
| Classes and methods | ProbeSettings: timeoutMs |
| What to do | `timeoutMs`: timeoutMs of ProbeSettings for the story (load balancer and monitoring ask whether the program is running and ready): follow the LLD slice 1; keep the method within 30 lines. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the file. No case id of its own: it carries US-PLT02-001. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/config/probe-settings.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-001-BE-09 PublicRoutes

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `config/public-routes.ts` (extend). Test file: `config/public-routes.spec.ts`. |
| Classes and methods | PublicRoutes: (two lines added: /health/live, /health/ready, with the reason) |
| What to do | 1. LLD says: (two lines added: /health/live, /health/ready, with the reason)<br>2. Per the LLD slice 1: (two lines added: /health/live, /health/ready, with the reason) |
| Depends on | none (can start at once) |
| Test first | Unit test beside the file. No case id of its own: it carries US-PLT02-001. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/config/public-routes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-001-BE-10 HealthProbeSpec

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `tests/api/health-probe.spec.ts` (new). Test file: `tests/api/health-probe.spec.spec.ts`. |
| Classes and methods | HealthProbeSpec: assertNoDetail, assertFailClosed, assertNoData |
| What to do | `assertNoDetail`: assertNoDetail of HealthProbeSpec for the story (load balancer and monitoring ask whether the program is running and ready): follow the LLD slice 1; keep the method within 30 lines.<br>`assertFailClosed`: assertFailClosed of HealthProbeSpec for the story (load balancer and monitoring ask whether the program is running and ready): follow the LLD slice 1; keep the method within 30 lines.<br>`assertNoData`: assertNoData of HealthProbeSpec for the story (load balancer and monitoring ask whether the program is running and ready): follow the LLD slice 1; keep the method within 30 lines. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the file. No case id of its own: it carries US-PLT02-001. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/tests/api/health-probe.spec.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-PLT02-001-BE-01 | AC-US-PLT02-001-01, AC-US-PLT02-001-02 | TC-PLT02-001-J01, TC-PLT02-001-P01, TC-PLT02-001-J02, TC-PLT02-001-P02, TC-PLT02-001-C01, TC-PLT02-001-C02 | `apps/customer-api/src/controllers/health/health.controller.ts` | section 6, slice 1 |
| ST-PLT02-001-BE-02 | - | - | `apps/admin-api/src/controllers/health/health.controller.ts` | section 6, slice 1 |
| ST-PLT02-001-BE-03 | AC-US-PLT02-001-04 | TC-PLT02-001-S02 | `libs/core/src/services/readiness-probe.service.ts` | section 6, slice 1 |
| ST-PLT02-001-BE-04 | - | - | `libs/core/src/interfaces/dependency-check.interface.ts` | section 6, slice 1 |
| ST-PLT02-001-BE-05 | - | - | `libs/database/src/services/database-ping.service.ts` | section 6, slice 1 |
| ST-PLT02-001-BE-06 | - | - | `libs/queues/src/services/queue-ping.service.ts` | section 6, slice 1 |
| ST-PLT02-001-BE-07 | AC-US-PLT02-001-03 | TC-PLT02-001-S01 | `libs/core/src/errors/not-ready.exception.ts` | section 6, slice 1 |
| ST-PLT02-001-BE-08 | - | - | `config/probe-settings.ts` | section 6, slice 1 |
| ST-PLT02-001-BE-09 | - | - | `config/public-routes.ts` | section 6, slice 1 |
| ST-PLT02-001-BE-10 | - | - | `tests/api/health-probe.spec.ts` | section 6, slice 1 |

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
| P-1 | No libs/platform in structure v0.6; where do the go-live check, readiness and reports go? | {blue}libs/reports (domain layer, read-only), created now; ReadinessProbe in libs/core. Add to structure v0.7{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md, the story and the pseudo-code. |
