# Sub-tasks · US-PLT02-010 Every service writes structured logs and metrics and an availability report is made

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-PLT02-010** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-PLT02-010 Every service writes structured logs and metrics and an availability report is made |
| Epic | EPIC-PLT-02 (Platform foundation, rollout and monitoring) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md, slice 10; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 13 |
| Acceptance criteria | 4 (1 security) |
| Contracts | none (internal story) |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| {blue}AC-US-PLT02-010-01{/blue} | AC-PLT02-X-17 | {blue}Given a month of production use, when the availability report is made from the monitoring of the customer API and the web application, then it shows the share of time the service was usable and compares it with 99.5 percent (about 3 hours 40 minutes of downtime allowed in a 30-day month).{/blue} | TC-PLT02-010-J01 | TC-PLT02-010-P01 | ST-PLT02-010-BE-01 |
| AC-US-PLT02-010-02 | AC-PLT02-X-29 | Given any service, when it handles a request or a job, then it writes a structured log line with the tenant id and request id, and publishes metrics and traces, and no secret or personal value is in the line. | TC-PLT02-010-J02 | TC-PLT02-010-P02 | ST-PLT02-010-BE-01 |
| AC-US-PLT02-010-03 | AC-PLT02-X-31 | Given the contract, when operations ask for a monitoring or log view through an operation, then none exists: logs, metrics and alarms are read in the cloud's monitoring tool, not through the platform API (see P-3). | TC-PLT02-010-J03 | TC-PLT02-010-P03 | ST-PLT02-010-BE-01 |
| {blue}AC-US-PLT02-010-04{/blue} | AC-SEC-PLT02-X-08 | {blue}Given the logs of every service, when their settings are read, then they go to one store, cannot be changed by the services that write them, and are kept for the stated time (90 days).{/blue} | TC-PLT02-010-S01 (security) | - | ST-PLT02-010-IN-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| LogStoreConfig | ST-PLT01-013-IN-01 | ST-PLT02-010-IN-01 |
| MaskedLogger | ST-PLT01-011-BE-03 | ST-PLT02-010-BE-01 |
| SecurityEventEmitter | ST-PLT01-013-BE-01 | ST-PLT02-010-BE-02 |
| TenantContext | ST-PLT01-001-BE-09 | ST-PLT02-010-BE-01 |

## 4. Work order (test first)

Start with card ST-PLT02-010-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-PLT02-010-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-PLT02-010-BE-06 | supporting unit test | LogWriteFailedException: toBody |
| 2 | ST-PLT02-010-BE-03 | supporting unit test | MetricsSinkPort: publish |
| 3 | ST-PLT02-010-BE-08 | supporting unit test | AvailabilitySourcePort: usableShare |
| 4 | ST-PLT02-010-IN-01 | TC-PLT02-010-S01 | EnvironmentLogStore: configure |
| 5 | ST-PLT02-010-BE-01 | TC-PLT02-010-J01, TC-PLT02-010-P01, TC-PLT02-010-J02, TC-PLT02-010-P02, TC-PLT02-010-J03, TC-PLT02-010-P03 | LogContextEnricher: enrich |
| 6 | ST-PLT02-010-BE-02 | supporting unit test | MetricsPublisher: count, timing, gauge |
| 7 | ST-PLT02-010-BE-04 | supporting unit test | CloudWatchMetricsAdapter: publish |
| 8 | ST-PLT02-010-BE-05 | supporting unit test | TracingSetup: init |
| 9 | ST-PLT02-010-BE-07 | supporting unit test | RequestMetricsInterceptor: intercept |
| 10 | ST-PLT02-010-BE-09 | supporting unit test | CloudWatchAvailabilityAdapter: usableShare |
| 11 | ST-PLT02-010-BE-10 | supporting unit test | AvailabilityReport: monthly |
| 12 | ST-PLT02-010-BE-11 | supporting unit test | MonthlyAvailabilityJob: run |
| 13 | ST-PLT02-010-BE-12 | supporting unit test | MonitoringSurfaceSpec: assertNoMonitoringRoute |

## 5. The sub-tasks

### ST-PLT02-010-BE-01 LogContextEnricher

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/observability/src/services/log-context-enricher.service.ts` (new). Test file: `libs/observability/src/services/log-context-enricher.service.spec.ts`. |
| Classes and methods | LogContextEnricher: enrich |
| What to do | `enrich`: Add tenant id (TenantContext.current, absent on a public route), request id, service name and time to the entry before MaskedLogger masks and writes it. MaskedLogger must accept enrichers: a change request to the owner of LLD-EPIC-PLT-01 (point P-3).<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | TenantContext.current (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); MaskedLogger.log (LLD-EPIC-PLT-01, ST-PLT01-011-BE-03) |
| Test first | Cases TC-PLT02-010-J01, TC-PLT02-010-J02, TC-PLT02-010-J03, TC-PLT02-010-P01, TC-PLT02-010-P02, TC-PLT02-010-P03. Unit test beside the file. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/observability/src/services/log-context-enricher.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-PLT02-010-J01, TC-PLT02-010-J02, TC-PLT02-010-J03, TC-PLT02-010-P01, TC-PLT02-010-P02, TC-PLT02-010-P03). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-010-BE-02 MetricsPublisher

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/observability/src/services/metrics-publisher.service.ts` (new). Test file: `libs/observability/src/services/metrics-publisher.service.spec.ts`. |
| Classes and methods | MetricsPublisher: count, timing, gauge |
| What to do | `count`: Add the standard tags (tenant group, service), hand the value to MetricsSinkPort.publish; an error in the sink is caught: the request is never failed by a metric (LogWriteFailedException is logged and an alarm raised once).<br>`timing`: timing of MetricsPublisher for the story (every service writes structured logs and metrics and an availability report is made): follow the LLD slice 10; keep the method within 30 lines.<br>`gauge`: gauge of MetricsPublisher for the story (every service writes structured logs and metrics and an availability report is made): follow the LLD slice 10; keep the method within 30 lines. |
| Depends on | MetricsSinkPort.publish (ST-PLT02-010-BE-03); SecurityEventEmitter.emit (LLD-EPIC-PLT-01, ST-PLT01-013-BE-01); LogWriteFailedException (ST-PLT02-010-BE-06) |
| Test first | Unit test beside the file. No case id of its own: it carries US-PLT02-010. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/observability/src/services/metrics-publisher.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-010-BE-03 MetricsSinkPort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/observability/src/ports/metrics-sink.port.ts` (new). Test file: `libs/observability/src/ports/metrics-sink.port.spec.ts`. |
| Classes and methods | MetricsSinkPort: publish |
| What to do | Contract of publish: input, answer and refusals as in the register of LLD section 3 (owner epic). |
| Depends on | none (can start at once) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-PLT02-010. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/observability/src/ports/metrics-sink.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-010-BE-04 CloudWatchMetricsAdapter

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/observability/src/adapters/cloudwatch-metrics.adapter.ts` (new). Test file: `libs/observability/src/adapters/cloudwatch-metrics.adapter.spec.ts`. |
| Classes and methods | CloudWatchMetricsAdapter: publish |
| What to do | `publish`: publish of CloudWatchMetricsAdapter for the story (every service writes structured logs and metrics and an availability report is made): follow the LLD slice 10; keep the method within 30 lines. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the file. No case id of its own: it carries US-PLT02-010. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/observability/src/adapters/cloudwatch-metrics.adapter.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-010-BE-05 TracingSetup

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/observability/src/services/tracing-setup.service.ts` (new). Test file: `libs/observability/src/services/tracing-setup.service.spec.ts`. |
| Classes and methods | TracingSetup: init |
| What to do | `init`: init of TracingSetup for the story (every service writes structured logs and metrics and an availability report is made): follow the LLD slice 10; keep the method within 30 lines. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the file. No case id of its own: it carries US-PLT02-010. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/observability/src/services/tracing-setup.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-010-BE-06 LogWriteFailedException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/observability/src/errors/log-write-failed.exception.ts` (new). Test file: `libs/observability/src/errors/log-write-failed.exception.spec.ts`. |
| Classes and methods | LogWriteFailedException: toBody |
| What to do | `toBody`: Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-PLT02-010. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/observability/src/errors/log-write-failed.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-010-BE-07 RequestMetricsInterceptor

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/core/src/interceptors/request-metrics.interceptor.ts` (new). Test file: `libs/core/src/interceptors/request-metrics.interceptor.spec.ts`. |
| Classes and methods | RequestMetricsInterceptor: intercept |
| What to do | `intercept`: intercept of RequestMetricsInterceptor for the story (every service writes structured logs and metrics and an availability report is made): follow the LLD slice 10; keep the method within 30 lines. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the file. No case id of its own: it carries US-PLT02-010. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/core/src/interceptors/request-metrics.interceptor.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-010-BE-08 AvailabilitySourcePort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/observability/src/ports/availability-source.port.ts` (new). Test file: `libs/observability/src/ports/availability-source.port.spec.ts`. |
| Classes and methods | AvailabilitySourcePort: usableShare |
| What to do | Contract of usableShare: input, answer and refusals as in the register of LLD section 3 (owner epic). |
| Depends on | none (can start at once) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-PLT02-010. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/observability/src/ports/availability-source.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-010-BE-09 CloudWatchAvailabilityAdapter

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/observability/src/adapters/cloudwatch-availability.adapter.ts` (new). Test file: `libs/observability/src/adapters/cloudwatch-availability.adapter.spec.ts`. |
| Classes and methods | CloudWatchAvailabilityAdapter: usableShare |
| What to do | `usableShare`: usableShare of CloudWatchAvailabilityAdapter for the story (every service writes structured logs and metrics and an availability report is made): follow the LLD slice 10; keep the method within 30 lines. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the file. No case id of its own: it carries US-PLT02-010. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/observability/src/adapters/cloudwatch-availability.adapter.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-010-BE-10 AvailabilityReport

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/reports/src/services/availability-report.service.ts` (new). Test file: `libs/reports/src/services/availability-report.service.spec.ts`. |
| Classes and methods | AvailabilityReport: monthly |
| What to do | `monthly`: Read the share of usable time of the customer API and the web application for the month from AvailabilitySourcePort; compare with the target (99.5 percent, proposal P-8); return share, minutes of downtime and met or not. |
| Depends on | AvailabilitySourcePort.usableShare (ST-PLT02-010-BE-08) |
| Test first | Unit test beside the file. No case id of its own: it carries US-PLT02-010. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/reports/src/services/availability-report.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-010-BE-11 MonthlyAvailabilityJob

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `apps/scheduler-job/src/jobs/monthly-availability.job.ts` (new). Test file: `apps/scheduler-job/src/jobs/monthly-availability.job.spec.ts`. |
| Classes and methods | MonthlyAvailabilityJob: run |
| What to do | `run`: run of MonthlyAvailabilityJob for the story (every service writes structured logs and metrics and an availability report is made): follow the LLD slice 10; keep the method within 30 lines. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the file. No case id of its own: it carries US-PLT02-010. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/apps/scheduler-job/src/jobs/monthly-availability.job.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-010-IN-01 EnvironmentLogStore

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `infra/terraform/modules/logging/main.tf` (new). |
| Classes and methods | EnvironmentLogStore: configure |
| What to do | **New control A09, built here:** They go to one store, cannot be changed by the services that write them, and are kept for the stated time (90 days).<br>All services write to one log store; the writing role can only add lines; lines are kept 90 days; a separate role reads. This applies LogStoreConfig of PLT-01 slice 13 to the environments of slice 4. |
| Depends on | PLT-01 slice 13 LogStoreConfig (owner epic or framework; use the stand-in port until it exists); LogStoreConfig (LLD-EPIC-PLT-01, ST-PLT01-013-IN-01) |
| Test first | Cases TC-PLT02-010-S01. Plan check and a test fire of the alarm in the test environment. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/infra/terraform/modules/logging/main.tf` |
| OWASP | A09 · AC-SEC-PLT02-X-08 · They go to one store, cannot be changed by the services that write them, and are kept for the stated time (90 days) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-PLT02-010-S01). The security test TC-PLT02-010-S01 of AC-SEC-PLT02-X-08 passes, and `@owasp A09 AC-SEC-PLT02-X-08` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-010-BE-12 MonitoringSurfaceSpec

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `tests/api/monitoring-surface.spec.ts` (new). Test file: `tests/api/monitoring-surface.spec.spec.ts`. |
| Classes and methods | MonitoringSurfaceSpec: assertNoMonitoringRoute |
| What to do | `assertNoMonitoringRoute`: assertNoMonitoringRoute of MonitoringSurfaceSpec for the story (every service writes structured logs and metrics and an availability report is made): follow the LLD slice 10; keep the method within 30 lines. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the file. No case id of its own: it carries US-PLT02-010. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/tests/api/monitoring-surface.spec.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-PLT02-010-BE-01 | {blue}AC-US-PLT02-010-01, AC-US-PLT02-010-02, AC-US-PLT02-010-03 | TC-PLT02-010-J01, TC-PLT02-010-P01, TC-PLT02-010-J02, TC-PLT02-010-P02, TC-PLT02-010-J03, TC-PLT02-010-P03 | `libs/observability/src/services/log-context-enricher.service.ts` | section 6, slice 10 |
| ST-PLT02-010-BE-02 | - | - | `libs/observability/src/services/metrics-publisher.service.ts` | section 6, slice 10 |
| ST-PLT02-010-BE-03 | - | - | `libs/observability/src/ports/metrics-sink.port.ts` | section 6, slice 10 |
| ST-PLT02-010-BE-04 | - | - | `libs/observability/src/adapters/cloudwatch-metrics.adapter.ts` | section 6, slice 10 |
| ST-PLT02-010-BE-05 | - | - | `libs/observability/src/services/tracing-setup.service.ts` | section 6, slice 10 |
| ST-PLT02-010-BE-06 | - | - | `libs/observability/src/errors/log-write-failed.exception.ts` | section 6, slice 10 |
| ST-PLT02-010-BE-07 | - | - | `libs/core/src/interceptors/request-metrics.interceptor.ts` | section 6, slice 10 |
| ST-PLT02-010-BE-08 | - | - | `libs/observability/src/ports/availability-source.port.ts` | section 6, slice 10 |
| ST-PLT02-010-BE-09 | - | - | `libs/observability/src/adapters/cloudwatch-availability.adapter.ts` | section 6, slice 10 |
| ST-PLT02-010-BE-10 | - | - | `libs/reports/src/services/availability-report.service.ts` | section 6, slice 10 |
| ST-PLT02-010-BE-11 | - | - | `apps/scheduler-job/src/jobs/monthly-availability.job.ts` | section 6, slice 10 |
| ST-PLT02-010-IN-01 | {blue}AC-US-PLT02-010-04 | TC-PLT02-010-S01 | `infra/terraform/modules/logging/main.tf` | section 6, slice 10 |
| ST-PLT02-010-BE-12 | - | - | `tests/api/monitoring-surface.spec.ts` | section 6, slice 10 |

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
| P-3 | MaskedLogger needs a hook for the tenant id and the request id | {blue}Owner of PLT-01 lets MaskedLogger take LogContextEnricher (a method is added; ask before){/blue} | open |
| P-8 | Performance and availability numbers (2 s, 3 s, 500 ms, 800 ms, 99.5 percent, 98 percent) | {blue}Kept in PerformanceTargets, AvailabilityReport settings and AnswerQualitySettings; validated in UAT{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md, the story and the pseudo-code. |
