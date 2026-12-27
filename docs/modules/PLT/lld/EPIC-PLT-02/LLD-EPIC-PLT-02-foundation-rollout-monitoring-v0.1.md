# LLD · EPIC-PLT-02 Platform foundation, rollout and monitoring

**Version 0.1** · 29 Dec 2026 · Draft for review · Pass 1 (design only; pseudo-code comes after acceptance)  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose, scope, status

This is the Low-Level Design of **EPIC-PLT-02**. It designs what the platform needs around the application: the health probes, the go-live check, the tenant that goes into service by configuration, the environments and the release pipeline, the load test, the delivery network, the queue and timed-job base, provider failure rules, logs and metrics, alarms and the assistant answer-quality report. The security controls are **reused** from the LLD of EPIC-PLT-01 (the table **Platform security classes (reuse register)**); only what is specific to this epic is written here. Stories whose contract is TBD-Future are designed behind a port with a stand-in.

| Item | Value |
|---|---|
| Stories | 12 (US-PLT02-001 to 012): 6 Backend, 6 Integration; no Frontend story, no screen |
| Epic criteria | 15 security criteria (AC-SEC-PLT02-X-01 to 15, numbered here by their last two digits), all placed in section 7a and in a slice; A03 and A07 shown as N/A with a reason |
| Contracts | Owns API-HLT-01 and API-HLT-02 (public, outside the /api prefix) and the TBD-Future TBD-PLT02-01 (go-live check), TBD-PLT02-02 (tenant readiness), TBD-PLT02-03 (assistant quality). Uses operations of other epics (API-PLT-02, API-SET-02, API-SET-04, API-NET-01, API-CNT-30 to 32, API-FIL-03, API-PRG-03, API-AST-03) |
| Screens | None |
| Sources read | The epic and its stories; the LLD of EPIC-PLT-01 and its reuse register; the project structure v0.6; the back-end starter; the HLD v3 (environments, queues, monitoring) |
| Status | Draft v0.1 for review |

**Documents that do not exist yet.** There is **no coding and documentation standard** and **no foundation data model** in this project (those pipeline steps were deferred). So: (1) the limits of this LLD are taken from the skill, **250 lines per class and 30 lines per method**; (2) the trace tags and class block rules are those of the skill; (3) the data this epic needs is listed in section 5, marked {blue}Suggested - to confirm{/blue}, and moves into the foundation data model when that step is done.

**Paths.** Back-end paths start at `source-code/backend`, front-end paths at `source-code/frontend`, build and infrastructure files at `source-code/` (their final place is fixed by the later step create-ci-cd), and `docs/` at the repository root.

## 2. Approach in plain words

- **Reuse first.** Every security control comes from the register of LLD-EPIC-PLT-01. This epic adds only classes the register does not have (probes, resolver, queue base, metrics) and infrastructure code.
- **Ports for what others own.** The dealer list, the content counts, the tenant record, the speech and text-message providers and the audited verdicts belong to other epics: each is reached through a named port with an in-memory stand-in (TBD-Future where the contract is not written yet). Nothing blocks.
- **Thin controllers.** The four controllers (two health, go-live check, readiness, answer quality: five files) call one service each; the rules are in `libs`.
- **One owner per rule.** The tenant on a public route (open point P-9 of PLT-01) is answered once, by `TenantResolverPort`. Queue envelope, job status and dedupe are written once in `libs/queues` for every epic.
- **Slow work is a job** (rule B16): a request enqueues and returns a job id; `apps/background-worker` runs the handler.
- **Infrastructure is code.** Items of kind IN are the infrastructure files, the pipeline stages and their settings; their final folder is fixed later by create-ci-cd.
- **Wording.** This is the secure coding baseline; nothing here claims a standard or certificate.

## 3. Reuse and change register

### 3.1 What exists in the source today

| Item | What is there | Action | Why |
|---|---|---|---|
| backend/libs/* (20 libraries) | Each has only `src/index.ts` and `src/module.ts` (empty) | Keep, extend | Fill `core`, `security`, `database`, `queues`, `observability`, `messaging`, `speech`, `infrastructure`, `tenants`; create `reports` (the first story that needs it is here) |
| backend/libs/reports | Not in the scaffold (listed in structure v0.6 as a later lib) | Add | Home of GoLiveCheck, TenantReadiness, AvailabilityReport, AnswerQualityReport (read-only, domain layer above certificates). Story hint said `libs/platform`; no such lib exists (point P-1) |
| backend/apps/customer-api, admin-api | `main.ts`, `module.ts`, empty folders | Keep, extend | `controllers/health/` in both, `controllers/platform/` in admin-api (rule B15) |
| backend/apps/background-worker, scheduler-job, control-panel | `main.ts`, `module.ts`, `services/.gitkeep` | Keep, extend | Job consumer, scheduled jobs, two command tools |
| backend/config/ | Only `.gitkeep` (PLT-01 adds files) | Extend | New: `probe-settings.ts`, `go-live-settings.ts`, `provider-timeouts.ts`, `answer-quality-settings.ts`, `phase-one-scope.ts`; two lines in `public-routes.ts` |
| backend/migrations/ | Only `.gitkeep` | Extend | Three migrations (section 5) |
| backend/tests/api, tenancy, performance | `api`, `tenancy` exist as `.gitkeep`; `performance` is new | Extend, add | `tests/performance` holds the load and video-start tests (rule B13 lists no folder for them: point P-2) |
| infra/, Jenkinsfile | Not in the scaffold | Add | Terraform modules and pipeline stages (final place by create-ci-cd) |
| frontend/ | Not touched | Keep | No screen |

### 3.2 Platform and domain

Every item is **platform**: no business rule of a customer or administrator module. `reports` is a domain-layer library that only reads other libraries through ports. `queues`, `observability`, `messaging` and `speech` are technical libraries and hold ports and adapters (rule T3).

### 3.3 Story hint and class name

The stories name classes and folders in their hints. Where this LLD uses another name or folder, the table says why. Nothing else changes.

| Story hint | Class in this LLD | Reason |
|---|---|---|
| libs/platform (HealthController shared, GoLiveCheck, TenantReadiness, StructuredLogger, MetricsPublisher, AnswerQualityReport) | libs/core (ReadinessProbe), libs/reports (GoLiveCheck, TenantReadiness, AvailabilityReport, AnswerQualityReport), libs/observability (logger and metrics) | No `platform` library in structure v0.6; rule B14 asks for a library per module and B3 puts read-only report code in the domain layer |
| HealthController (customer-api, admin-api) | CustomerHealthController and AdminHealthController | Two thin controllers, one per app, over one shared service |
| ServiceUnavailableException | NotReadyException | Avoids a clash with the framework class |
| StructuredLogger | LogContextEnricher (with MaskedLogger of PLT-01) | PLT-01 says MaskedLogger is the only logger an epic uses; this class adds the tenant id and the request id to it |
| AlarmRules | PlatformAlarmRules | PLT-01 slice 13 already has a class named AlarmRules (security alarms) |
| TenantOnboarding (libs/tenants, EPIC-TNT-01) | Not written here: cited from LLD-EPIC-TNT-01 (CreateTenantService, ST-TNT01-002-BE-04; TenantRegistrationService, ST-TNT01-002-BE-05) | The story that owns API-PLT-02 owns its service; this epic owns only the readiness check and the resolver |
| QueuePort, JobConsumer, SchedulerJobs | Same names | JobConsumer is in `apps/background-worker/processors` (B11) |
| ProviderAdapters (libs/messaging) | ProviderCallPolicy (messaging), SpeechFallbackPolicy (speech) | The adapters belong to the speech and message epics; this epic gives the limits and the fallback rule |
| TargetNotMetException, EnvironmentApplyFailed, DeploymentFailed | Result values of the test and pipeline code, not API exceptions | They are failures of a build, not an answer to a customer |

### 3.4 Platform classes reused from other LLDs (LLD-EPIC-PLT-01, and LLD-EPIC-PLT-02 where marked)

Every class below is in the table **Platform security classes (reuse register)** of the LLD-EPIC-PLT-01 LLD, or in section 3.5 of LLD-EPIC-PLT-02 where marked; its name, folder and methods are not changed here. The slices say where each one is called.

| Platform class | Methods used here | Called in slice |
|---|---|---|
| AccessDeniedException | toBody | 2 |
| AddressAllowList | assertAllowed | 9 |
| AuditInterceptor | intercept | 3 |
| AuditWriter | record, recordRefusal | 3, 12 |
| BaseException | toBody | 1 |
| BaseModel | forTenant | 3 |
| CachePort | get | 3 |
| CircuitBreaker | allow | 9 |
| EnvSchema | parse | 4 |
| FailClosedRunner | run | 1 |
| FileStore | get | 7 |
| HmacSigner | verify | 8 |
| KeyServicePort | getKey | 3 |
| LogMasker | mask | 10 |
| MaskedLogger | error, log, warn | 1, 9, 10 |
| NoStoreInterceptor | intercept | 7 |
| OutboxDispatcher | dispatch | 8 |
| OutboxWriter | add | 12 |
| OutsideCallClient | call | 9 |
| PlainDataReader | parse | 8 |
| RateLimitGuard | canActivate | 4 |
| RequestLimitsPolicy | assertWithin | 4 |
| RequirePermission | forRoute | 2, 3, 5, 12 |
| RetryPolicy | canRetry, nextDelay | 8, 9 |
| RouteGuard | canActivate | 2, 3, 12 |
| RouteInventory | assertGuardedOrPublic, collect | 1, 5 |
| SecureBootstrap | apply | 4 |
| SecurityEventEmitter | emit | 10, 11 |
| SessionEnd | end | 3 |
| StandardErrorFilter | catch | 1, 4 |
| StartupCheck | run | 4 |
| StrictValidationPipe | transform | 2, 3 |
| TenancyProbe | crossTenantRead | 3 |
| TenantContext | requireTenant, run | 3, 8 |
| TransactionHelper | run | 3, 8, 12 |

### 3.5 Classes of this epic that other epics use (reuse register of this epic)

Names, folders and methods are stable once this LLD is accepted. Columns: class, folder, methods, how another epic uses it, sub-task.

| Class | Folder | Methods | How another epic uses it | Sub-task |
|---|---|---|---|---|
| ReadinessProbe | `libs/core/src/services/` | check, register | An epic with a new needed dependency registers one DependencyCheck; nothing else to write. | ST-PLT02-001-BE-03 |
| DependencyCheck | `libs/core/src/interfaces/` | (interface: name, ping) | Implement it for a new dependency (for example the voice gateway later). | ST-PLT02-001-BE-04 |
| GoLiveCheckCommand | `apps/control-panel/src/commands/` | run | {blue}Operations script over the same service, if the owner prefers a script to an operation (open point P-6 of the epic){/blue} | ST-PLT02-002-BE-02 |
| GoLiveCheck | `libs/reports/src/services/` | run, countDealers, checkLanguages | The tenant reports epic may reuse run(tenantId) for a launch-day status line. | ST-PLT02-002-BE-03 |
| GoLiveDealerReaderPort | `libs/reports/src/ports/` | countBySizeAndStatus | Implemented by the dealers library (dealer list, API-NET-01). | ST-PLT02-002-BE-06 |
| GoLiveContentReaderPort | `libs/reports/src/ports/` | missingByLanguage | Implemented by the content library. | ST-PLT02-002-BE-07 |
| TenantReadiness | `libs/reports/src/services/` | check, assertCanOpen | The tenant open operation of the tenants epic calls assertCanOpen(tenantId) before it sets the status to open. | ST-PLT02-003-BE-02 |
| TenantMinimumSetReaderPort | `libs/reports/src/ports/` | read | Implemented by the tenants library (facts about settings, dealers, content and the first administrator). | ST-PLT02-003-BE-04 |
| TenantNotReadyException | `libs/reports/src/errors/` | toBody | Thrown by assertCanOpen (409 with the missing items). | ST-PLT02-003-BE-06 |
| TenantResolverPort | `libs/tenants/src/ports/` | resolveFromHost, resolveFromCode, resolveFromKeyId, statusOf | Answers open point P-9 of LLD-EPIC-PLT-01: TenantContextInterceptor calls resolveFromHost on a public route; a signed callback route calls resolveFromKeyId. Epics never call it directly. | ST-PLT02-003-BE-07 |
| InMemoryTenantResolver | `libs/tenants/src/ports/` | seed, resolveFromHost, resolveFromCode, resolveFromKeyId, statusOf | Stand-in for the tests of every epic that has a public route. | ST-PLT02-003-BE-09 |
| TenantOpenGuard | `libs/security/src/guards/` | canActivate | Global, after SessionGuard. An epic writes nothing; a suspended or offboarded tenant is refused here with the standard message and its sessions end. | ST-PLT02-003-BE-10 |
| RecordPlatformActionCommand | `apps/control-panel/src/commands/` | run | Pipeline stages and operators call it after an environment change or a deployment. | ST-PLT02-003-BE-11 |
| ReleaseApproval | `infra/jenkins/stages/` | requireApprover | {blue}Approver named by the customer before UAT (TBD-PLT02-05){/blue} | ST-PLT02-005-IN-04 |
| PlannedStopNotice | `infra/jenkins/stages/` | announce | {blue}3 days notice, open point P-4{/blue} | ST-PLT02-005-IN-05 |
| PlatformPermissions | `libs/security/src/constants/` | (constants: platform.operate, tenant.setup, assistant.quality.read) | Use these names in @RequirePermission on platform routes. | ST-PLT02-005-BE-01 |
| PerformanceTargets | `tests/performance/` | (constants: p95 targets) | {blue}All numbers are proposals (P-8); change them here only{/blue} | ST-PLT02-006-BE-02 |
| DeliveryNetworkSettings | `infra/terraform/modules/delivery-network/` | configure (origin, cache rules, https only) | {blue}Choice of network is a customer decision (D-03){/blue} | ST-PLT02-007-IN-01 |
| CacheHeaderPolicy | `libs/infrastructure/src/policies/` | forStaticFile, forPrivateFile | The files epic calls forPrivateFile when it makes a short-lived file address. | ST-PLT02-007-BE-01 |
| QueuePort | `libs/queues/src/ports/` | enqueue, receive, acknowledge, moveToDeadLetter | Enqueue slow work with enqueue(queue, message) and return a job id; never import the queue software. | ST-PLT02-008-BE-01 |
| InMemoryQueueAdapter | `libs/queues/src/adapters/` | enqueue, receive, acknowledge, moveToDeadLetter | Stand-in for tests and a laptop. | ST-PLT02-008-BE-03 |
| QueueMessage | `libs/queues/src/interfaces/` | (interface: id, type, tenantId, key, attempt, issuedAt, body, signature) | Every message of every epic has this envelope. | ST-PLT02-008-BE-04 |
| MessageEnvelope | `libs/queues/src/services/` | wrap, open | Producers call wrap(type, tenantId, key, body); only the consumer calls open. | ST-PLT02-008-BE-05 |
| MessageTypeList | `libs/queues/src/policies/` | assertKnown, register | An epic registers its message types with their queue and maximum age. | ST-PLT02-008-BE-06 |
| MessageDedupe | `libs/queues/src/services/` | claim | A handler runs inside claim(key): the same key never has its effect twice. | ST-PLT02-008-BE-08 |
| JobStatusService | `libs/queues/src/services/` | start, complete, fail, read | Return the job id with start(type); poll with read(jobId). Imports, exports and bulk uploads use it. | ST-PLT02-008-BE-11 |
| JobConsumer | `apps/background-worker/src/processors/` | consume | An epic adds a handler registered by message type; the consumer does the rest. | ST-PLT02-008-BE-14 |
| SchedulerJobs | `apps/scheduler-job/src/jobs/` | register, list | An epic registers a timed job with its name, time and handler. | ST-PLT02-008-BE-16 |
| ProviderCallPolicy | `libs/messaging/src/policies/` | forTarget | Providers are called as OutsideCallClient.call(target, request) with the limits that forTarget gives. | ST-PLT02-009-BE-01 |
| ProviderTimeouts | `config/` | (settings per target: speech, text message; time limit, retries) | {blue}Values suggested; one place to change{/blue} | ST-PLT02-009-BE-02 |
| SpeechFallbackPolicy | `libs/speech/src/policies/` | decide | The assistant epic asks decide(result) and shows the text when it says text only. | ST-PLT02-009-BE-03 |
| LogContextEnricher | `libs/observability/src/services/` | enrich | Not called by an epic; it adds tenant id, request id and service name to every line of MaskedLogger. | ST-PLT02-010-BE-01 |
| MetricsPublisher | `libs/observability/src/services/` | count, timing, gauge | Call count(name, tags) or timing(name, ms) for a measure an epic wants on the dashboard. | ST-PLT02-010-BE-02 |
| AlertRouting | `infra/terraform/modules/alerts/` | route, escalate | {blue}Delivery team operations e-mail first; customer contacts later (TBD-PLT02-07){/blue} | ST-PLT02-011-IN-02 |
| AlarmConditionList | `libs/observability/src/policies/` | names | An epic adds a metric name here when its failure should raise an alarm. | ST-PLT02-011-BE-01 |
| AuditedVerdictReaderPort | `libs/reports/src/ports/` | read | Implemented by the content library (audit method of CNT-03 and CNT-04). | ST-PLT02-012-BE-03 |
| AnswerQualitySettings | `config/` | threshold, recipients | {blue}98 percent from the FRD; sample size open{/blue} | ST-PLT02-012-BE-05 |

## 4. Architecture

### 4.1 Back-end layers and classes

```mermaid
flowchart TB
  subgraph APPS["apps: customer-api, admin-api, background-worker, scheduler-job, control-panel"]
    HC["CustomerHealthController, AdminHealthController, GoLiveCheckController, TenantReadinessController, AnswerQualityController"]
    JC["JobConsumer, ScheduledJobRunner, SchedulerJobs, MonthlyAvailabilityJob, MonthlyAnswerQualityJob"]
    CMD["GoLiveCheckCommand, RecordPlatformActionCommand"]
  end
  subgraph CORE["application core: libs/core and libs/security"]
    RP["ReadinessProbe, DependencyCheck, RequestMetricsInterceptor"]
    TG["TenantOpenGuard, PlatformPermissions"]
  end
  subgraph DOM["domain: reports, tenants"]
    RPT["GoLiveCheck, TenantReadiness, AvailabilityReport, AnswerQualityReport"]
    TNT["TenantResolverPort, TenantResolverService"]
  end
  subgraph TECH["technical: queues, observability, messaging, speech, infrastructure, database"]
    Q["QueuePort, MessageEnvelope, MessageDedupe, JobStatusService"]
    OBS["LogContextEnricher, MetricsPublisher, TracingSetup, AvailabilitySourcePort"]
    PRV["ProviderCallPolicy, SpeechFallbackPolicy, CacheHeaderPolicy"]
    PNG["DatabasePing, QueuePing"]
  end
  subgraph INFRA["infrastructure code (kind IN)"]
    TF["InfrastructureModules, EnvironmentStacks, ServiceTaskSettings, DeploymentRole, EdgeRateRules, DeliveryNetworkSettings, PlatformAlarmRules, AlertRouting"]
    PIPE["ReleasePipeline, RollingDeploy, HealthWatch, ReleaseApproval"]
  end
  APPS --> CORE --> DOM --> TECH
  CORE --> TECH
  PIPE --> HC
  TF -.-> APPS
```

An arrow means "may import". A lower layer never imports a higher one (B3). `reports` reads dealers, content and the tenant record only through ports that those libraries implement, so it does not import a sibling domain library.

### 4.2 Tenant life (the lifecycle of this epic)

```mermaid
stateDiagram-v2
  [*] --> Created: tenant created (tenants epic)
  Created --> Configured: settings and content loaded
  Configured --> Open: TenantReadiness.assertCanOpen passes
  Open --> Suspended: administrator action
  Suspended --> Open: administrator action
  Open --> Offboarded: end of service
  Suspended --> Offboarded: end of service
  Offboarded --> [*]
```

### 4.3 Front-end folders

No front-end file is added. There is no screen in this epic.

## 5. Data

The foundation data model does not exist yet (step deferred). The tables this epic needs are few; the tenant, dealer, content and audit tables belong to other epics. {blue}Suggested - to confirm: merge these into the foundation data model later. Each tenant-owned table has `tenant_id` (T1).{/blue}

{blue}

| Table | Library (owner) | Main columns | Rule | Criteria |
|---|---|---|---|---|
| processed_message | libs/queues | id, tenant_id, message_key, handled_at | Unique on tenant and key; purged after the retention time | 10 (non-security AC-PLT02-X-27) |
| job_status | libs/queues | id, tenant_id, type, state (queued, running, done, failed), result_ref, created_at, updated_at | Read by the requester only (tenant filter) | AC-PLT02-X-25 |
| answer_quality_result | libs/reports | id, tenant_id, month, audited, correct, unsafe_list_ref, decision (approved, held), created_at | One per tenant and month | AC-PLT02-X-32, 33 |

{/blue}

Read and write per story (tables of other epics are read only):

| Story | Reads | Writes |
|---|---|---|
| 001 | database and queue connection state only | none |
| 002 | dealer list (counts by size and status), content items per language (through ports) | none |
| 003 | tenant facts through TenantMinimumSetReaderPort; tenant record through the resolver | audit_entry (RecordPlatformActionCommand) |
| 004, 005, 007, 011 | none (infrastructure and pipeline files) | none |
| 006 | none (test reports) | none |
| 008 | processed_message, job_status | processed_message, job_status, queue messages |
| 009 | none | none |
| 010 | metrics source (monitoring tool) | none (logs and metrics go to the monitoring tool) |
| 012 | audited verdicts (through a port), answer_quality_result | answer_quality_result, outbox_entry |

## 6. Slices

This epic has no screens, so a **slice is one story** with its classes. 12 slices, 103 files (sub-tasks), 103 classes. Sub-task kinds: **BE** back-end and test code (84), **FE** front-end code (0), **IN** infrastructure, pipeline and rule items (19; {blue}Suggested - to confirm: the skill defines IN as integration, this LLD also uses it for items that are not application code, as the PLT-01 LLD does{/blue}). A migration is listed as a class named `<Name>Migration` so that it has an ID. A class is planned within 250 lines and a method within 30 lines.

### Slice 1: Liveness and readiness probes (US-PLT02-001)

Story: Load balancer and monitoring ask whether the program is running and ready (size Low). Criteria served: 04, 12 (AC-SEC-PLT02-X-nn). Phase: phase 1 (go-live 4 January 2027).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-PLT02-001-BE-01 | `apps/customer-api/src/controllers/health/health.controller.ts` | CustomerHealthController: live, ready | 04 | API-HLT-01, API-HLT-02 | new |
| ST-PLT02-001-BE-02 | `apps/admin-api/src/controllers/health/health.controller.ts` | AdminHealthController: live, ready | 04 | API-HLT-01, API-HLT-02 | new |
| ST-PLT02-001-BE-03 | `libs/core/src/services/readiness-probe.service.ts` | ReadinessProbe: check, register | 12 | API-HLT-02 | new |
| ST-PLT02-001-BE-04 | `libs/core/src/interfaces/dependency-check.interface.ts` | DependencyCheck: (interface: name, ping) | - | API-HLT-02 | new |
| ST-PLT02-001-BE-05 | `libs/database/src/services/database-ping.service.ts` | DatabasePing: ping | 12 | API-HLT-02 | new |
| ST-PLT02-001-BE-06 | `libs/queues/src/services/queue-ping.service.ts` | QueuePing: ping | 12 | API-HLT-02 | new |
| ST-PLT02-001-BE-07 | `libs/core/src/errors/not-ready.exception.ts` | NotReadyException: toBody | 04 | API-HLT-02 | new |
| ST-PLT02-001-BE-08 | `config/probe-settings.ts` | ProbeSettings: timeoutMs | - | API-HLT-02 | new |
| ST-PLT02-001-BE-09 | `config/public-routes.ts` | PublicRoutes: (two lines added: /health/live, /health/ready, with the reason) | 04 | API-HLT-01, API-HLT-02 | extend |
| ST-PLT02-001-BE-10 | `tests/api/health-probe.spec.ts` | HealthProbeSpec: assertNoDetail, assertFailClosed, assertNoData | 04, 12 | API-HLT-01, API-HLT-02 | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| ReadinessProbe.check | 1 Run every registered DependencyCheck (DatabasePing.ping, QueuePing.ping) in parallel, each with the time limit of ProbeSettings.timeoutMs. 2 **Run each check inside FailClosedRunner.run, so an error or a time-out counts as not ready.** 3 If any check failed, throw NotReadyException (503, empty body). 4 Write the cause to the log through MaskedLogger (never into the answer). | DatabasePing.ping, QueuePing.ping, ProbeSettings, FailClosedRunner.run, MaskedLogger.error |
| CustomerHealthController.live | Answer 200 with an empty data body as soon as the program can answer. Public route (no session, no tenant); the route sits outside the /api prefix. | PublicRoutes (config) |
| CustomerHealthController.ready | Call ReadinessProbe.check; on success answer 200 with an empty data body. **The 503 body is built by NotReadyException.toBody and StandardErrorFilter.catch: no stack, path, version, setting name or tenant data.** | ReadinessProbe.check, NotReadyException.toBody, StandardErrorFilter.catch |

Platform classes called by this slice (calls, not redesigned):

| Platform class | Methods | Used for criteria |
|---|---|---|
| BaseException | toBody | 04 |
| FailClosedRunner | run | 12 |
| MaskedLogger | error | the cause of a failed check goes to the log only |
| RouteInventory | assertGuardedOrPublic | the two probes are the only public routes this epic adds |
| StandardErrorFilter | catch | 04 |

Sequence of the main flow:

```mermaid
sequenceDiagram
  participant LB as Load balancer
  participant HC as HealthController
  participant RP as ReadinessProbe
  participant DB as DatabasePing
  participant Q as QueuePing
  participant EF as StandardErrorFilter
  LB->>HC: GET /health/ready
  HC->>RP: check
  par database
    RP->>DB: ping (time limit)
  and queue
    RP->>Q: ping (time limit)
  end
  alt all reachable
    RP-->>HC: ready
    HC-->>LB: 200, no data
  else any failure or time-out
    RP-->>EF: NotReadyException
    EF-->>LB: 503, standard body without detail
  end
```

### Slice 2: Go-live check of one tenant (US-PLT02-002)

Story: Operations check that the go-live scope is complete before 4 January 2027 (size Medium). Criteria served: none of the security criteria (AC-SEC-PLT02-X-nn). Phase: phase 1 (go-live 4 January 2027).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-PLT02-002-BE-01 | `apps/admin-api/src/controllers/platform/go-live-check.controller.ts` | GoLiveCheckController: get | - | TBD-PLT02-01 (TBD-Future) | new |
| ST-PLT02-002-BE-02 | `apps/control-panel/src/commands/go-live-check.command.ts` | GoLiveCheckCommand: run | - | TBD-PLT02-01 (TBD-Future) | new |
| ST-PLT02-002-BE-03 | `libs/reports/src/services/go-live-check.service.ts` | GoLiveCheck: run, countDealers, checkLanguages | - | TBD-PLT02-01 (TBD-Future) | new |
| ST-PLT02-002-BE-04 | `libs/reports/src/policies/go-live-scope.policy.ts` | GoLiveScope: expected, isReady | - | TBD-PLT02-01 (TBD-Future) | new |
| ST-PLT02-002-BE-05 | `config/go-live-settings.ts` | GoLiveSettings: scope | - | TBD-PLT02-01 (TBD-Future) | new |
| ST-PLT02-002-BE-06 | `libs/reports/src/ports/go-live-dealer-reader.port.ts` | GoLiveDealerReaderPort: countBySizeAndStatus | - | TBD-PLT02-01 (TBD-Future) | new |
| ST-PLT02-002-BE-07 | `libs/reports/src/ports/go-live-content-reader.port.ts` | GoLiveContentReaderPort: missingByLanguage | - | TBD-PLT02-01 (TBD-Future) | new |
| ST-PLT02-002-BE-08 | `libs/reports/src/ports/go-live-readers.fakes.ts` | InMemoryGoLiveReaders: seedDealers, seedContent, countBySizeAndStatus, missingByLanguage | - | TBD-PLT02-01 (TBD-Future) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| GoLiveCheck.run | 1 Read the expected scope from GoLiveScope.expected (5 large and 15 small dealers, languages English and Hindi; from GoLiveSettings, never typed in code). 2 countDealers: GoLiveDealerReaderPort.countBySizeAndStatus for the tenant (only active dealers of the dealer list count). 3 checkLanguages: GoLiveContentReaderPort.missingByLanguage per language. 4 GoLiveScope.isReady is true only if the counts match and no language has a missing item. 5 Return counts, per language {code, ready, missing[]} and the overall flag. Phase 2 and 3 items are not in the scope. | GoLiveScope, GoLiveSettings, the two reader ports |
| GoLiveCheckController.get | Validate tenantId and the optional language (StrictValidationPipe); require the permission platform.operate (RequirePermission); call GoLiveCheck.run; return the assumed shape (blue in the contract). | GoLiveCheck.run |

Platform classes called by this slice (calls, not redesigned):

| Platform class | Methods | Used for criteria |
|---|---|---|
| AccessDeniedException | toBody | 403 for a caller who is not a platform operator |
| RequirePermission | forRoute | platform.operate on the route |
| RouteGuard | canActivate | global guard refuses a caller who is not a platform operator |
| StrictValidationPipe | transform | tenantId and language |

Classes of other epics that this slice calls (cited, not written here):

| Class | Owner | Stand-in until it exists | Why |
|---|---|---|---|
| DealerListService.list and DealerRepository.countByStatus (libs/dealers) | LLD-EPIC-TEN-02 (ST-TEN02-001-BE-09; DealerRepository in its register, no size-class count, see section 11) | InMemoryGoLiveReaders (kept as the test double) | Counts come from the dealer list (API-NET-01), not from a typed number |
| PublishedContentCounter.missingByLanguage (libs/content) | LLD-EPIC-CNT-01 (ST-CNT01-007-BE-04); its sources LessonLanguageCountSource (ST-CNT01-007-BE-05), QuestionLanguageCountSource (LLD-EPIC-CNT-02, ST-CNT02-003-BE-07), AnswerLanguageCountSource (LLD-EPIC-CNT-03, ST-CNT03-008-BE-03), VideoLanguageCountSource (LLD-EPIC-CNT-04, ST-CNT04-003-BE-03) | InMemoryGoLiveReaders (kept as the test double) | Items present per language |

### Slice 3: A new tenant goes into service by configuration and content only (US-PLT02-003)

Story: Platform administrator puts a new tenant into service by configuration and content only (size High). Criteria served: 14, 15 (AC-SEC-PLT02-X-nn). Phase: phase 1 (go-live 4 January 2027).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-PLT02-003-BE-01 | `apps/admin-api/src/controllers/platform/tenant-readiness.controller.ts` | TenantReadinessController: get | - | TBD-PLT02-02 (TBD-Future) | new |
| ST-PLT02-003-BE-02 | `libs/reports/src/services/tenant-readiness.service.ts` | TenantReadiness: check, assertCanOpen | - | TBD-PLT02-02 (TBD-Future) | new |
| ST-PLT02-003-BE-03 | `libs/reports/src/policies/minimum-set.policy.ts` | MinimumSetPolicy: items | - | TBD-PLT02-02 (TBD-Future) | new |
| ST-PLT02-003-BE-04 | `libs/reports/src/ports/tenant-minimum-set-reader.port.ts` | TenantMinimumSetReaderPort: read | - | TBD-PLT02-02 (TBD-Future) | new |
| ST-PLT02-003-BE-05 | `libs/reports/src/ports/tenant-minimum-set-reader.fakes.ts` | InMemoryTenantMinimumSetReader: read, seed | - | TBD-PLT02-02 (TBD-Future) | new |
| ST-PLT02-003-BE-06 | `libs/reports/src/errors/tenant-not-ready.exception.ts` | TenantNotReadyException: toBody | - | TBD-PLT02-02 (TBD-Future) | new |
| ST-PLT02-003-BE-07 | `libs/tenants/src/ports/tenant-resolver.port.ts` | TenantResolverPort: resolveFromHost, resolveFromCode, resolveFromKeyId, statusOf | - | none (platform) | new |
| ST-PLT02-003-BE-08 | `libs/tenants/src/services/tenant-resolver.service.ts` | TenantResolverService: resolveFromHost, resolveFromCode, resolveFromKeyId, statusOf | - | none (platform) | new |
| ST-PLT02-003-BE-09 | `libs/tenants/src/ports/tenant-resolver.fakes.ts` | InMemoryTenantResolver: seed, resolveFromHost, resolveFromCode, resolveFromKeyId, statusOf | - | none (platform) | new |
| ST-PLT02-003-BE-10 | `libs/security/src/guards/tenant-open.guard.ts` | TenantOpenGuard: canActivate | 14 | none (platform) | new |
| ST-PLT02-003-BE-11 | `apps/control-panel/src/commands/record-platform-action.command.ts` | RecordPlatformActionCommand: run | 15 | none (platform) | new |
| ST-PLT02-003-BE-12 | `tests/tenancy/new-tenant-isolation.probe.ts` | NewTenantIsolationProbe: createByConfig, assertSeparateData, assertOwnFilePrefix, assertOwnSecrets, assertSameServiceCount | 14 | TBD-PLT02-02 (TBD-Future) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| TenantReadiness.check | 1 Read the facts with TenantMinimumSetReaderPort.read(tenantId). 2 For each item of MinimumSetPolicy.items (languages, branding, one published lesson, a dealer, a Tenant Administrator; {blue}suggested, point P-6{/blue}) mark present or missing. 3 Return the items and ready = all present. 4 Read only: nothing is changed. | MinimumSetPolicy.items, TenantMinimumSetReaderPort.read |
| TenantReadiness.assertCanOpen | Call check; if not ready throw TenantNotReadyException with the missing items. The status change itself belongs to the tenants epic. | TenantReadiness.check, TenantNotReadyException |
| TenantResolverService.resolveFromHost | 1 Normalise the host name. 2 Look in CachePort for the tenant id. 3 On a miss read the tenant record through the tenants library and cache it for a short time. 4 Unknown host: no tenant (the route answers the standard 404, no hint). **Never take a tenant from a body or a query value (rule T2).** | CachePort.get, tenant record reader of the tenants epic |
| TenantOpenGuard.canActivate | 1 Skip a public route (PublicRouteList.isPublic). 2 Read the tenant with TenantContext.requireTenant. 3 statusOf(tenant): open allows the call; created or configured allows only a caller with the permission tenant.setup or platform.operate; suspended or offboarded refuses every caller. **4 Run inside FailClosedRunner.run: an error is a refusal.** 5 On refusal: SessionEnd.end(caller, tenant closed), AuditWriter.recordRefusal, throw AccessDeniedException (standard message). | TenantResolverPort.statusOf, TenantContext.requireTenant, FailClosedRunner.run, SessionEnd.end, AuditWriter.recordRefusal |
| RecordPlatformActionCommand.run | 1 Read the action kind (environment change, deployment, tenant creation), the target and the operator or pipeline identity from the arguments. 2 Add the source address of the caller. **3 AuditWriter.record in one transaction (who, what, when, from where).** 4 Print the entry id. | AuditWriter.record, TransactionHelper.run |
| NewTenantIsolationProbe.assertSeparateData | Create a tenant by configuration only; write a row as tenant A; read as the new tenant (nothing returned); check the file prefix and the secrets path are the new tenant's own; count running services before and after (same). | TenancyProbe.crossTenantRead, BaseModel.forTenant, KeyServicePort.getKey |

Platform classes called by this slice (calls, not redesigned):

| Platform class | Methods | Used for criteria |
|---|---|---|
| AuditInterceptor | intercept | 15 |
| AuditWriter | record, recordRefusal | 15; refusal by TenantOpenGuard |
| BaseModel | forTenant | 14 |
| CachePort | get | short cache of the resolver |
| KeyServicePort | getKey | 14 |
| RequirePermission | forRoute | platform.operate on the readiness route |
| RouteGuard | canActivate | refuses a caller who is not a platform operator |
| SessionEnd | end | closed tenant ends the sessions |
| StrictValidationPipe | transform | tenantId path value |
| TenancyProbe | crossTenantRead | 14 |
| TenantContext | requireTenant | TenantOpenGuard and the probe |
| TransactionHelper | run | audit entry of the command |

Classes of other epics that this slice calls (cited, not written here):

| Class | Owner | Stand-in until it exists | Why |
|---|---|---|---|
| TenantOnboarding (libs/tenants), API-PLT-02 | LLD-EPIC-TNT-01 (TenantCreateController, ST-TNT01-002-BE-01; CreateTenantService, ST-TNT01-002-BE-04; TenantStatus, ST-TNT01-004-BE-07) | none needed: tests call the probe | Creates the tenant record, file prefix and secrets path; owns the status values |
| Settings operations API-SET-02, API-SET-04 | LLD-EPIC-TEN-01 (BrandingService, ST-TEN01-002-BE-09; ProgrammeSettingsService, ST-TEN01-003-BE-08; SettingsSaveService, ST-TEN01-001-BE-06) | InMemoryTenantMinimumSetReader (kept as the test double) | Applied by the operator before the readiness check |
| Import operations API-CNT-30 to 32 | LLD-EPIC-CNT-02 (QuestionImportController, ST-CNT02-004-BE-10; QuestionImportLoadController, ST-CNT02-005-BE-08) | InMemoryTenantMinimumSetReader (kept as the test double) | Content load of the new tenant |

Sequence of the main flow:

```mermaid
sequenceDiagram
  participant OP as Platform operator
  participant TN as Tenants epic (create, settings, open)
  participant RC as TenantReadinessController
  participant TR as TenantReadiness
  participant PO as MinimumSetPolicy
  participant RD as TenantMinimumSetReaderPort
  OP->>TN: create tenant, set settings, load content
  OP->>RC: GET readiness
  RC->>TR: check(tenantId)
  TR->>RD: read(tenantId)
  TR->>PO: items
  TR-->>RC: items and ready flag
  RC-->>OP: 200 (missing items listed)
  OP->>TN: open tenant
  TN->>TR: assertCanOpen(tenantId)
  alt something missing
    TR-->>TN: TenantNotReadyException (409)
  else complete
    TR-->>TN: ok, status becomes open
  end
```

### Slice 4: Development, UAT and production built from one infrastructure code (US-PLT02-004)

Story: Operations build the same environments in the customer's AWS account (size High). Criteria served: 02, 03, 05, 07, 11 (AC-SEC-PLT02-X-nn). Phase: phase 1 (go-live 4 January 2027).

Kind IN is used for infrastructure code: the files are suggestions; their final place is fixed by create-ci-cd. The AWS account of the customer is awaited (HQ-01): until then the same code runs in the delivery team's account (TBD-PLT02-04).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-PLT02-004-IN-01 | `infra/terraform/modules/` | InfrastructureModules: provision (network, services, data, storage, queue, cache, key service) | - | none (platform) | new |
| ST-PLT02-004-IN-02 | `infra/terraform/environments/` | EnvironmentStacks: compose (dev, uat, production; own services and data each) | - | none (platform) | new |
| ST-PLT02-004-IN-03 | `infra/terraform/modules/service-task/` | ServiceTaskSettings: runLeastRights | 03 | none (platform) | new |
| ST-PLT02-004-IN-04 | `infra/terraform/modules/secrets/` | EnvironmentSecretsLayout: provision | 02 | none (platform) | new |
| ST-PLT02-004-IN-05 | `infra/terraform/modules/transport-encryption/` | TransportAndEncryption: enforce | 05 | none (platform) | new |
| ST-PLT02-004-IN-06 | `infra/terraform/modules/deployment-role/` | DeploymentRole: limitRights | 07 | none (platform) | new |
| ST-PLT02-004-IN-07 | `infra/terraform/modules/edge/` | EdgeRateRules: limitAtEdge | 11 | none (platform) | new |
| ST-PLT02-004-IN-08 | `infra/terraform/modules/cost-tags/` | CostTags: tag (environment, tenant group, service) | - | none (platform) | new |
| ST-PLT02-004-IN-09 | `infra/terraform/checks/plan-check.sh` | PlanCheck: run | - | none (platform) | new |
| ST-PLT02-004-BE-01 | `tests/tenancy/environment-separation.spec.ts` | EnvironmentSeparationSpec: assertNoProductionDataInDevelopment | - | none (platform) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| EnvironmentStacks.compose | 1 Each environment (development, UAT, production) uses the same modules with its own variables, its own state and its own data stores in the customer account, Mumbai region. 2 Production data is never copied to another environment (a seed or a masked copy only). 3 Tags from CostTags.tag on every resource. | InfrastructureModules.provision, CostTags.tag |
| ServiceTaskSettings.runLeastRights | **Each service runs as a non-administrator task role that holds only the cloud permissions it needs; production switches off debug and documentation routes and has no default password.** The application side is checked at start by StartupCheck.run. | StartupCheck.run, SecureBootstrap.apply |
| EnvironmentSecretsLayout.provision | **One secrets path per environment and per tenant; services read their own settings and refuse to start on a missing or invalid one, naming it (EnvSchema.parse).** The image and the repository carry no production value. | EnvSchema.parse, StartupCheck.run |
| TransportAndEncryption.enforce | {blue}**Plain HTTP is redirected or refused at the load balancer and the delivery network; storage, database and backups are encrypted at rest with a key from the key service.** Applies the baselines of PLT-01 slice 14 (TlsBaseline, EncryptionBaseline) to these resources.{/blue} | PLT-01 slice 14 baselines |
| DeploymentRole.limitRights | **The role the pipeline assumes can change only resources tagged for this platform in the customer account, nothing else in the account.** | CostTags.tag |
| EdgeRateRules.limitAtEdge | **Firewall rules limit body size, page size and request rate before the application; the application applies its own limits and answers with the standard error and limit headers.** | RateLimitGuard.canActivate, RequestLimitsPolicy.assertWithin |

Platform classes called by this slice (calls, not redesigned):

| Platform class | Methods | Used for criteria |
|---|---|---|
| EnvSchema | parse | 02 |
| RateLimitGuard | canActivate | 11 |
| RequestLimitsPolicy | assertWithin | 11 |
| SecureBootstrap | apply | 03; no debug or documentation route in production |
| StandardErrorFilter | catch | 11 |
| StartupCheck | run | 02, 03; start-up refusal on a missing setting |

### Slice 5: One pipeline: build, test, deploy, roll back (US-PLT02-005)

Story: Operations deploy each release through the pipeline and put the previous release back if it fails (size High). Criteria served: 01, 06 (AC-SEC-PLT02-X-nn). Phase: phase 1 (go-live 4 January 2027).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-PLT02-005-IN-01 | `Jenkinsfile` | ReleasePipeline: build, test, deploy, gate | 06 | none (platform) | new |
| ST-PLT02-005-IN-02 | `infra/jenkins/stages/rolling-deploy.groovy` | RollingDeploy: deployTaskByTask (at least two customer-api tasks stay in service) | - | none (platform) | new |
| ST-PLT02-005-IN-03 | `infra/jenkins/stages/health-watch.groovy` | HealthWatch: watchReadiness, rollBack | - | API-HLT-02 | new |
| ST-PLT02-005-IN-04 | `infra/jenkins/stages/release-approval.groovy` | ReleaseApproval: requireApprover | 06 | none (platform) | new |
| ST-PLT02-005-IN-05 | `infra/jenkins/stages/planned-stop-notice.groovy` | PlannedStopNotice: announce | - | none (platform) | new |
| ST-PLT02-005-IN-06 | `infra/terraform/modules/operator-access/` | OperatorAccess: restrict | 01 | none (platform) | new |
| ST-PLT02-005-BE-01 | `libs/security/src/constants/platform-permissions.ts` | PlatformPermissions: (constants: platform.operate, tenant.setup, assistant.quality.read) | 01 | none (platform) | new |
| ST-PLT02-005-BE-02 | `tests/api/phase-one-scope.spec.ts` | PhaseOneScopeSpec: assertOnlyPhaseOneRoutes | - | none (platform) | new |
| ST-PLT02-005-BE-03 | `config/phase-one-scope.ts` | PhaseOneScope: routes, jobs, settings | - | none (platform) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| ReleasePipeline.gate | **1 The change is reviewed (branch rule of PLT-01 slice 15). 2 Known critical and high findings with a fix stop the build. 3 The image is built by the pipeline only (no push from a laptop). 4 Production waits for ReleaseApproval.requireApprover.** | PLT-01 slice 15 gates, ReleaseApproval.requireApprover |
| HealthWatch.watchReadiness | After each task is replaced, poll API-HLT-02 for a stated time. On any 503 call rollBack: put the previous image back, stop the release, raise the alarm (PlatformAlarmRules, slice 11) and call RecordPlatformActionCommand.run (slice 3). | RollingDeploy, RecordPlatformActionCommand.run |
| OperatorAccess.restrict | **Only the platform operator group may change an environment, deploy or read production logs; every other attempt is refused by the cloud access rules and logged by the cloud's access trail.** | PlatformPermissions (API side) |
| PhaseOneScopeSpec.assertOnlyPhaseOneRoutes | Collect every route, job and setting of the build (RouteInventory.collect); fail when one is not in PhaseOneScope (no games, NCR roll-out, riding simulator). | RouteInventory.collect |

Platform classes called by this slice (calls, not redesigned):

| Platform class | Methods | Used for criteria |
|---|---|---|
| RequirePermission | forRoute | names of PlatformPermissions |
| RouteInventory | collect | route list for the phase scope test |

Sequence of the main flow:

```mermaid
sequenceDiagram
  participant D as Developer
  participant J as ReleasePipeline (Jenkins)
  participant R as RollingDeploy
  participant H as HealthWatch
  participant A as ReleaseApproval
  D->>J: merge reviewed change
  J->>J: build image, test, scans (gates)
  J->>R: deploy to UAT, task by task
  R->>H: watch API-HLT-02
  alt health fails
    H->>R: roll back previous image
    H-->>J: alarm raised, entry recorded
  else healthy
    J->>A: wait for the release approver
    A-->>J: approved
    J->>R: deploy to production, task by task
    R->>H: watch API-HLT-02
  end
```

### Slice 6: Speed and capacity targets proved in UAT (US-PLT02-006)

Story: QA engineer proves the speed and capacity targets in UAT (size Medium). Criteria served: none of the security criteria (AC-SEC-PLT02-X-nn). Phase: phase 1 (go-live 4 January 2027).

No security criterion belongs to this story. The tests run in UAT only, never against production.

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-PLT02-006-BE-01 | `tests/performance/load-test-plan.ts` | LoadTestPlan: scenarios, load | - | none (platform) | new |
| ST-PLT02-006-BE-02 | `tests/performance/performance-targets.ts` | PerformanceTargets: (constants: p95 targets) | - | none (platform) | new |
| ST-PLT02-006-BE-03 | `tests/performance/load-runner.ts` | LoadRunner: run, percentile95 | - | none (platform) | new |
| ST-PLT02-006-BE-04 | `tests/performance/load-report-writer.ts` | LoadReportWriter: compare, write | - | none (platform) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| LoadRunner.run | 1 Prepare 300 simulated customers (LoadTestPlan.load). 2 Run each named action (open a lesson API-PRG-03, ask a question API-AST-03, reads, writes) for the stated time. 3 percentile95 per action. 4 The answer start of API-AST-03 is measured at the edge of the platform (TBD-PLT02-06). | LoadTestPlan, API-PRG-03 and API-AST-03 of other epics |
| LoadReportWriter.compare | Compare each percentile with PerformanceTargets; any value above its target marks the test failed; write the report for the customer (docs/releases test results). | PerformanceTargets |

Classes of other epics that this slice calls (cited, not written here):

| Class | Owner | Stand-in until it exists | Why |
|---|---|---|---|
| Customer operations API-PRG-03, API-AST-03 | LLD-EPIC-CUS-03 (LessonController, ST-CUS03-003-BE-01, API-PRG-03) and LLD-EPIC-CUS-04 (AskTextController, ST-CUS04-003-BE-01, API-AST-03) | A stub route that answers after a fixed delay | Operations to time |

### Slice 7: Videos and files come through the content delivery network (US-PLT02-007)

Story: Customers' videos and files arrive through the content delivery network (size Medium). Criteria served: none of the security criteria (AC-SEC-PLT02-X-nn). Phase: phase 1 (go-live 4 January 2027).

No security criterion of the epic belongs to this story (the private-file rule is criterion AC-PLT02-X-24, not a security criterion).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-PLT02-007-IN-01 | `infra/terraform/modules/delivery-network/` | DeliveryNetworkSettings: configure (origin, cache rules, https only) | - | none (platform) | new |
| ST-PLT02-007-BE-01 | `libs/infrastructure/src/policies/cache-header.policy.ts` | CacheHeaderPolicy: forStaticFile, forPrivateFile | - | API-FIL-03 (read) | new |
| ST-PLT02-007-BE-02 | `tests/performance/video-start.spec.ts` | VideoStartSpec: measureOnThrottledLine | - | none (platform) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| CacheHeaderPolicy.forPrivateFile | Return headers that forbid shared caching (private, no store) and an expiry equal to the address life; forStaticFile returns a long cache life for versioned files only. | NoStoreInterceptor (same rule for API answers) |

Platform classes called by this slice (calls, not redesigned):

| Platform class | Methods | Used for criteria |
|---|---|---|
| FileStore | get | private file address is made by the files epic through FileStore |
| NoStoreInterceptor | intercept | private answers are never cached for other users |

Classes of other epics that this slice calls (cited, not written here):

| Class | Owner | Stand-in until it exists | Why |
|---|---|---|---|
| File address operation API-FIL-03, FileAddressExpiredException | LLD-EPIC-CNT-01 (FileController, ST-CNT01-005-BE-15, API-FIL-03; the exception has no row there, see section 11) | none: this slice only sets headers and network rules | Owns the short-lived address |

### Slice 8: Slow work and timed jobs run in the background and are safe to repeat (US-PLT02-008)

Story: Slow work and timed jobs run in the background and are safe to repeat (size High). Criteria served: 10 (AC-SEC-PLT02-X-nn). Phase: phase 1 (go-live 4 January 2027).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-PLT02-008-BE-01 | `libs/queues/src/ports/queue.port.ts` | QueuePort: enqueue, receive, acknowledge, moveToDeadLetter | - | none (platform) | new |
| ST-PLT02-008-BE-02 | `libs/queues/src/adapters/sqs-queue.adapter.ts` | SqsQueueAdapter: enqueue, receive, acknowledge, moveToDeadLetter | - | none (platform) | new |
| ST-PLT02-008-BE-03 | `libs/queues/src/adapters/in-memory-queue.adapter.ts` | InMemoryQueueAdapter: enqueue, receive, acknowledge, moveToDeadLetter | - | none (platform) | new |
| ST-PLT02-008-BE-04 | `libs/queues/src/interfaces/queue-message.interface.ts` | QueueMessage: (interface: id, type, tenantId, key, attempt, issuedAt, body, signature) | 10 | none (platform) | new |
| ST-PLT02-008-BE-05 | `libs/queues/src/services/message-envelope.service.ts` | MessageEnvelope: wrap, open | 10 | none (platform) | new |
| ST-PLT02-008-BE-06 | `libs/queues/src/policies/message-type-list.policy.ts` | MessageTypeList: assertKnown, register | 10 | none (platform) | new |
| ST-PLT02-008-BE-07 | `libs/queues/src/errors/message-refused.exception.ts` | MessageRefusedException: toBody | 10 | none (platform) | new |
| ST-PLT02-008-BE-08 | `libs/queues/src/services/message-dedupe.service.ts` | MessageDedupe: claim | - | none (platform) | new |
| ST-PLT02-008-BE-09 | `libs/queues/src/repositories/processed-message/` | ProcessedMessageRepository: insertIfAbsent, purgeOlderThan | - | none (platform) | new |
| ST-PLT02-008-BE-10 | `migrations/20261230_create_processed_message.ts` | CreateProcessedMessageMigration: up, down | - | none (platform) | new |
| ST-PLT02-008-BE-11 | `libs/queues/src/services/job-status.service.ts` | JobStatusService: start, complete, fail, read | - | none (platform) | new |
| ST-PLT02-008-BE-12 | `libs/queues/src/repositories/job-status/` | JobStatusRepository: insert, update, find | - | none (platform) | new |
| ST-PLT02-008-BE-13 | `migrations/20261230_create_job_status.ts` | CreateJobStatusMigration: up, down | - | none (platform) | new |
| ST-PLT02-008-BE-14 | `apps/background-worker/src/processors/job-consumer.processor.ts` | JobConsumer: consume | 10 | none (platform) | new |
| ST-PLT02-008-BE-15 | `apps/background-worker/src/jobs/dead-letter-alarm.job.ts` | DeadLetterAlarm: raise | - | none (platform) | new |
| ST-PLT02-008-BE-16 | `apps/scheduler-job/src/jobs/scheduled-jobs.ts` | SchedulerJobs: register, list | - | none (platform) | new |
| ST-PLT02-008-BE-17 | `apps/scheduler-job/src/services/scheduled-job-runner.service.ts` | ScheduledJobRunner: runOnce | - | none (platform) | new |
| ST-PLT02-008-BE-18 | `tests/api/queue-safety.spec.ts` | QueueSafetySpec: assertOldRefused, assertForeignRefused, assertTwiceOnce, assertTenantKept | 10 | none (platform) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| MessageEnvelope.wrap | Build the QueueMessage (id, type, tenant from TenantContext.requireTenant, idempotency key, issue time, body as plain data) and sign the envelope with HmacSigner.sign. | TenantContext.requireTenant, HmacSigner.sign |
| MessageEnvelope.open | **1 Verify the signature (HmacSigner.verify): a foreign message is refused. 2 Refuse when the age is above the maximum for its type (an old message). 3 MessageTypeList.assertKnown(type): a wrong type is refused. 4 Read the body only as plain data (PlainDataReader.parse). 5 Return the tenant so that JobConsumer runs the handler inside TenantContext.run(tenant): a message of tenant A cannot touch tenant B.** | HmacSigner.verify, MessageTypeList.assertKnown, PlainDataReader.parse, TenantContext.run |
| JobConsumer.consume | 1 receive; 2 MessageEnvelope.open (a refused message is dropped and logged, not retried); 3 inside TransactionHelper.run: MessageDedupe.claim(key) then the handler; 4 acknowledge; 5 on an error RetryPolicy.canRetry: retry with RetryPolicy.nextDelay, else QueuePort.moveToDeadLetter and DeadLetterAlarm.raise (SecurityEventEmitter.emit). The customer record is never deleted by a failed message. | MessageEnvelope.open, MessageDedupe.claim, RetryPolicy.canRetry, RetryPolicy.nextDelay, QueuePort.moveToDeadLetter, SecurityEventEmitter.emit |
| ScheduledJobRunner.runOnce | Start the named job as a short task with a job key for the period; JobStatusService.start; run; JobStatusService.complete or fail; a failed run raises the alarm and may be run again (the key makes the second run harmless); stop the task. | JobStatusService, MessageDedupe.claim, SecurityEventEmitter.emit |

Platform classes called by this slice (calls, not redesigned):

| Platform class | Methods | Used for criteria |
|---|---|---|
| HmacSigner | verify | 10 |
| OutboxDispatcher | dispatch | outbox entries reach the queue through the dispatcher |
| PlainDataReader | parse | 10 |
| RetryPolicy | canRetry, nextDelay | number of retries (3, HLD v3 section 8) |
| TenantContext | run | 10 |
| TransactionHelper | run | handler and dedupe in one unit |

Sequence of the main flow:

```mermaid
sequenceDiagram
  participant P as Producer (request)
  participant Q as QueuePort
  participant C as JobConsumer
  participant E as MessageEnvelope
  participant D as MessageDedupe
  participant H as Handler of the epic
  participant DL as Dead-letter queue
  P->>Q: enqueue(wrap(type, tenant, key, body)), job id returned
  Q->>C: receive
  C->>E: open (signature, age, type, plain data)
  alt refused
    E-->>C: MessageRefusedException (dropped, logged)
  else accepted
    C->>D: claim(key) in a transaction
    alt key seen
      D-->>C: already done (effect once)
    else first time
      C->>H: handle under TenantContext.run(tenant)
      alt handler fails
        C->>Q: retry later (growing wait)
        C->>DL: after the limit, move and raise alarm
      else done
        C->>Q: acknowledge
      end
    end
  end
```

### Slice 9: Speech and text-message providers fail without stopping the programme (US-PLT02-009)

Story: The assistant's speech and text-message providers fail without stopping the programme (size Medium). Criteria served: 13 (AC-SEC-PLT02-X-nn). Phase: phase 1 (go-live 4 January 2027).

The conversation chat is a separate code base: this slice sets only the platform side of the call (limits and fallback rule).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-PLT02-009-BE-01 | `libs/messaging/src/policies/provider-call.policy.ts` | ProviderCallPolicy: forTarget | 13 | none (platform) | new |
| ST-PLT02-009-BE-02 | `config/provider-timeouts.ts` | ProviderTimeouts: (settings per target: speech, text message; time limit, retries) | 13 | none (platform) | new |
| ST-PLT02-009-BE-03 | `libs/speech/src/policies/speech-fallback.policy.ts` | SpeechFallbackPolicy: decide | - | none (platform) | new |
| ST-PLT02-009-BE-04 | `libs/speech/src/interfaces/speech-outcome.interface.ts` | SpeechOutcome: (interface: spoken, textOnly, reason code) | - | none (platform) | new |
| ST-PLT02-009-BE-05 | `tests/api/provider-failure.spec.ts` | ProviderFailureSpec: assertTimeoutRetriesStop, assertNoDetailInAnswer, assertProgrammeKeepsWorking | 13 | none (platform) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| ProviderCallPolicy.forTarget | **Return the time limit and the retry limit of the named target from ProviderTimeouts; the call itself is made by OutsideCallClient.call, which applies the allowed address list, RetryPolicy.nextDelay (growing waits), CircuitBreaker.allow and the stop after the stated number. The answer to the customer never carries provider detail.** | ProviderTimeouts, OutsideCallClient.call, RetryPolicy.nextDelay, CircuitBreaker.allow |
| SpeechFallbackPolicy.decide | If the speech call timed out, failed or the breaker is open: textOnly with a reason code (logged, not shown); otherwise spoken. The text answer is always returned first. | ProviderCallPolicy.forTarget |

Platform classes called by this slice (calls, not redesigned):

| Platform class | Methods | Used for criteria |
|---|---|---|
| AddressAllowList | assertAllowed | providers only at configured addresses |
| CircuitBreaker | allow | 13 |
| MaskedLogger | warn | log line on failure, no secret |
| OutsideCallClient | call | 13; every provider call |
| RetryPolicy | nextDelay | 13 |

Classes of other epics that this slice calls (cited, not written here):

| Class | Owner | Stand-in until it exists | Why |
|---|---|---|---|
| SpeechPort and SpeechAdapter (libs/speech) | LLD-EPIC-CUS-05 (ST-CUS05-003-BE-01, ST-CUS05-003-BE-02; used by SpeechIntakeService of LLD-EPIC-CUS-04) | A fake that answers late or fails | Owner of the speech and answer flow |
| TextMessagePort (libs/messaging) | LLD-EPIC-CUS-01 (ST-CUS01-011-BE-02); adapter ConnectorTextMessage in LLD-EPIC-INT-02 | A fake that answers late or fails | Sends the one-time code |

### Slice 10: Structured logs, metrics, traces and the availability report (US-PLT02-010)

Story: Every service writes structured logs and metrics and an availability report is made (size Medium). Criteria served: 08 (AC-SEC-PLT02-X-nn). Phase: phase 1 (go-live 4 January 2027).

No monitoring or log operation is added to the contract (point P-3 of the epic): logs, metrics and alarms are read in the cloud monitoring tool. MonitoringSurfaceSpec proves that no such route exists.

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-PLT02-010-BE-01 | `libs/observability/src/services/log-context-enricher.service.ts` | LogContextEnricher: enrich | - | none (platform) | new |
| ST-PLT02-010-BE-02 | `libs/observability/src/services/metrics-publisher.service.ts` | MetricsPublisher: count, timing, gauge | - | none (platform) | new |
| ST-PLT02-010-BE-03 | `libs/observability/src/ports/metrics-sink.port.ts` | MetricsSinkPort: publish | - | none (platform) | new |
| ST-PLT02-010-BE-04 | `libs/observability/src/adapters/cloudwatch-metrics.adapter.ts` | CloudWatchMetricsAdapter: publish | - | none (platform) | new |
| ST-PLT02-010-BE-05 | `libs/observability/src/services/tracing-setup.service.ts` | TracingSetup: init | - | none (platform) | new |
| ST-PLT02-010-BE-06 | `libs/observability/src/errors/log-write-failed.exception.ts` | LogWriteFailedException: toBody | - | none (platform) | new |
| ST-PLT02-010-BE-07 | `libs/core/src/interceptors/request-metrics.interceptor.ts` | RequestMetricsInterceptor: intercept | - | none (platform) | new |
| ST-PLT02-010-BE-08 | `libs/observability/src/ports/availability-source.port.ts` | AvailabilitySourcePort: usableShare | - | none (platform) | new |
| ST-PLT02-010-BE-09 | `libs/observability/src/adapters/cloudwatch-availability.adapter.ts` | CloudWatchAvailabilityAdapter: usableShare | - | none (platform) | new |
| ST-PLT02-010-BE-10 | `libs/reports/src/services/availability-report.service.ts` | AvailabilityReport: monthly | - | none (platform) | new |
| ST-PLT02-010-BE-11 | `apps/scheduler-job/src/jobs/monthly-availability.job.ts` | MonthlyAvailabilityJob: run | - | none (platform) | new |
| ST-PLT02-010-IN-01 | `infra/terraform/modules/logging/` | EnvironmentLogStore: configure | 08 | none (platform) | new |
| ST-PLT02-010-BE-12 | `tests/api/monitoring-surface.spec.ts` | MonitoringSurfaceSpec: assertNoMonitoringRoute | - | none (platform) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| LogContextEnricher.enrich | Add tenant id (TenantContext.current, absent on a public route), request id, service name and time to the entry before MaskedLogger masks and writes it. {blue}MaskedLogger must accept enrichers: a change request to the owner of LLD-EPIC-PLT-01 (point P-3).{/blue} | TenantContext.current, MaskedLogger.log |
| MetricsPublisher.count | Add the standard tags (tenant group, service), hand the value to MetricsSinkPort.publish; an error in the sink is caught: the request is never failed by a metric (LogWriteFailedException is logged and an alarm raised once). | MetricsSinkPort.publish, SecurityEventEmitter.emit |
| AvailabilityReport.monthly | Read the share of usable time of the customer API and the web application for the month from AvailabilitySourcePort; compare with the target (99.5 percent, {blue}proposal P-8{/blue}); return share, minutes of downtime and met or not. | AvailabilitySourcePort.usableShare |
| EnvironmentLogStore.configure | {blue}**All services write to one log store; the writing role can only add lines; lines are kept 90 days; a separate role reads.** This applies LogStoreConfig of PLT-01 slice 13 to the environments of slice 4.{/blue} | PLT-01 slice 13 LogStoreConfig |

Platform classes called by this slice (calls, not redesigned):

| Platform class | Methods | Used for criteria |
|---|---|---|
| LogMasker | mask | no secret or personal value in a line |
| MaskedLogger | log | all lines go through it |
| SecurityEventEmitter | emit | alarm when the log store is unreachable |

### Slice 11: Alarms before customers feel the problem (US-PLT02-011)

Story: Operations are alarmed to problems before customers feel them (size Medium). Criteria served: 09 (AC-SEC-PLT02-X-nn). Phase: phase 1 (go-live 4 January 2027).

PLT-01 slice 13 already holds the security alarms (its class AlarmRules). The platform alarms of this slice are a separate list named PlatformAlarmRules.

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-PLT02-011-IN-01 | `infra/terraform/modules/alarms/` | PlatformAlarmRules: alarmOnThreshold | - | none (platform) | new |
| ST-PLT02-011-IN-02 | `infra/terraform/modules/alerts/` | AlertRouting: route, escalate | 09 | none (platform) | new |
| ST-PLT02-011-BE-01 | `libs/observability/src/policies/alarm-condition-list.policy.ts` | AlarmConditionList: names | - | none (platform) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| PlatformAlarmRules.alarmOnThreshold | One alarm per named condition: high rate of server errors, slow 95th percentile, repeated task restarts, a message in a dead-letter queue, database load or storage near its limit, failed certificate jobs, failed code sends, language-model errors, delivery-network errors. Each has a threshold and a metric name from AlarmConditionList. | AlarmConditionList.names, MetricsPublisher.count |
| AlertRouting.route | **On a threshold passed or a dead-letter message, send to the named owner in operations (e-mail and messaging channel); repeated failures escalate to the next owner; if one channel fails the second is used.** Uses AlertChannels of PLT-01 slice 13. | PLT-01 slice 13 AlertChannels, SecurityEventEmitter.emit |

Platform classes called by this slice (calls, not redesigned):

| Platform class | Methods | Used for criteria |
|---|---|---|
| SecurityEventEmitter | emit | 09; the application-side events that the alarms count |

### Slice 12: Assistant answer quality is measured and gates the launch (US-PLT02-012)

Story: Content owner and platform administrator are told how correct and safe the assistant's answers are (size Medium). Criteria served: none of the security criteria (AC-SEC-PLT02-X-nn). Phase: phase 1 (go-live 4 January 2027).

The conversation chat is a separate code base: only the report of its answers is here (TBD-PLT02-06).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-PLT02-012-BE-01 | `apps/admin-api/src/controllers/platform/answer-quality.controller.ts` | AnswerQualityController: get | - | TBD-PLT02-03 (TBD-Future) | new |
| ST-PLT02-012-BE-02 | `libs/reports/src/services/answer-quality-report.service.ts` | AnswerQualityReport: compute, launchGate | - | TBD-PLT02-03 (TBD-Future) | new |
| ST-PLT02-012-BE-03 | `libs/reports/src/ports/audited-verdict-reader.port.ts` | AuditedVerdictReaderPort: read | - | TBD-PLT02-03 (TBD-Future) | new |
| ST-PLT02-012-BE-04 | `libs/reports/src/ports/audited-verdict-reader.fakes.ts` | InMemoryAuditedVerdictReader: seed, read | - | TBD-PLT02-03 (TBD-Future) | new |
| ST-PLT02-012-BE-05 | `config/answer-quality-settings.ts` | AnswerQualitySettings: threshold, recipients | - | TBD-PLT02-03 (TBD-Future) | new |
| ST-PLT02-012-BE-06 | `libs/reports/src/repositories/answer-quality-result/` | AnswerQualityResultRepository: save, findByMonth, latest | - | TBD-PLT02-03 (TBD-Future) | new |
| ST-PLT02-012-BE-07 | `migrations/20261230_create_answer_quality_result.ts` | CreateAnswerQualityResultMigration: up, down | - | TBD-PLT02-03 (TBD-Future) | new |
| ST-PLT02-012-BE-08 | `apps/scheduler-job/src/jobs/monthly-answer-quality.job.ts` | MonthlyAnswerQualityJob: run | - | TBD-PLT02-03 (TBD-Future) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| AnswerQualityReport.compute | 1 Read the audited verdicts of the period (AuditedVerdictReaderPort.read). 2 correct share = correct and safe answers / audited answers; list the unsafe answers. 3 Save the result (AnswerQualityResultRepository.save). | AuditedVerdictReaderPort.read, AnswerQualityResultRepository.save |
| AnswerQualityReport.launchGate | Approved only when the share is at or above AnswerQualitySettings.threshold and no answer is unsafe; otherwise held, with the cause list. | AnswerQualitySettings.threshold |
| MonthlyAnswerQualityJob.run | Compute for the closed month; when below the threshold or one answer is unsafe, add a notice for the Content Owner and the platform administrator with OutboxWriter.add (sent after commit by OutboxDispatcher). | AnswerQualityReport.compute, OutboxWriter.add |

Platform classes called by this slice (calls, not redesigned):

| Platform class | Methods | Used for criteria |
|---|---|---|
| AuditWriter | record | launch decision is an administrator action |
| OutboxWriter | add | monthly notice |
| RequirePermission | forRoute | assistant.quality.read: Content Owner or platform operator |
| RouteGuard | canActivate | 403 for any other caller |
| TransactionHelper | run | result and notice together |

Classes of other epics that this slice calls (cited, not written here):

| Class | Owner | Stand-in until it exists | Why |
|---|---|---|---|
| Audit method and verdict records | No owner row: LLD-EPIC-CNT-03 and LLD-EPIC-CNT-04 hold no audit verdict (CNT-04 point P-5, see section 11) | InMemoryAuditedVerdictReader (stays the only implementation) | The platform reports and gates only |

## 7. Contract ownership

| Contract | Owner story | Use in this epic |
|---|---|---|
| API-HLT-01, API-HLT-02 (`/health/live`, `/health/ready`, public) | US-PLT02-001 | CustomerHealthController, AdminHealthController (slice 1) |
| TBD-PLT02-01 go-live check | US-PLT02-002 | GoLiveCheckController, GoLiveCheckCommand (slice 2); TBD-Future, the owner decides operation or script |
| TBD-PLT02-02 tenant readiness | US-PLT02-003 | TenantReadinessController (slice 3); TBD-Future |
| TBD-PLT02-03 assistant quality | US-PLT02-012 | AnswerQualityController (slice 12); TBD-Future |
| API-PLT-02, API-SET-02, API-SET-04, API-CNT-30 to 32 | Other epics (TNT-01, TEN-01, CNT-02) | Used in the onboarding flow (slice 3), not owned |
| API-PRG-03, API-AST-03, API-FIL-03, API-NET-01 | Other epics (CUS-03, CUS-04, CNT-01, TEN-02) | Timed in the load test (slice 6), read by the go-live check (slice 2), file address rule (slice 7) |
| Standard error body | Contract files | `NotReadyException.toBody` follows it; no new error code except NOT_READY (suggested) |

## 7a. Security controls (OWASP control table)

One row per control, grouped under A01 to A10. All 15 security criteria of the epic are here. A03 and A07 do not apply and are shown as N/A with the reason. Controls the platform already gives are `Reuse` (the class is in the register of LLD-EPIC-PLT-01); rows marked `New` are infrastructure settings of this epic.

| Code | Control (plain words) | Story or contract | Class.method | Sub-task | Epic criterion | Reuse or new |
|---|---|---|---|---|---|---|
| A01 | Only platform operators change an environment, deploy or read production logs; other attempts are refused and logged | US-PLT02-005 | OperatorAccess.restrict | ST-PLT02-005-IN-06 | AC-SEC-PLT02-X-01 | New: access rules of the cloud account, not application code |
| A01 | The tenant filter, per-tenant file prefixes and per-tenant secrets apply from the first request | US-PLT02-003 | NewTenantIsolationProbe.assertSeparateData | ST-PLT02-003-BE-12 | AC-SEC-PLT02-X-14 | Reuse BaseModel, TenancyProbe, KeyServicePort (LLD-EPIC-PLT-01) |
| A02 | It is redirected or refused; storage, database and backups are encrypted at rest | US-PLT02-004 | TransportAndEncryption.enforce | ST-PLT02-004-IN-05 | AC-SEC-PLT02-X-05 | New: applies the PLT-01 baselines to the AWS resources of the environments |
| A03 | Untrusted input | none | N/A | none | none | Not applicable: no free text or file is read by this epic; the only values from a caller are tenantId and language, which the platform pipe validates |
| A04 | It is refused or limited with the standard error and the limit headers | US-PLT02-004 | EdgeRateRules.limitAtEdge | ST-PLT02-004-IN-07 | AC-SEC-PLT02-X-11 | Reuse RateLimitGuard, RequestLimitsPolicy, StandardErrorFilter (LLD-EPIC-PLT-01) |
| A04 | It is refused (fail closed) and the readiness probe shows the problem | US-PLT02-001 | ReadinessProbe.check | ST-PLT02-001-BE-03 | AC-SEC-PLT02-X-12 | Reuse FailClosedRunner (LLD-EPIC-PLT-01) |
| A05 | No production secret or key is found; each environment reads its own settings and a service with a missing or invalid required setting refuses to start and names it | US-PLT02-004 | EnvironmentSecretsLayout.provision | ST-PLT02-004-IN-04 | AC-SEC-PLT02-X-02 | Reuse EnvSchema, StartupCheck (LLD-EPIC-PLT-01) |
| A05 | It does not run as the administrator user, holds only the cloud permissions it needs, and production has no debug or documentation endpoint and no default password | US-PLT02-004 | ServiceTaskSettings.runLeastRights | ST-PLT02-004-IN-03 | AC-SEC-PLT02-X-03 | Reuse StartupCheck, SecureBootstrap (LLD-EPIC-PLT-01) |
| A05 | It carries no stack, path, version or setting name and no tenant data | US-PLT02-001 | NotReadyException.toBody | ST-PLT02-001-BE-07 | AC-SEC-PLT02-X-04 | Reuse StandardErrorFilter, BaseException (LLD-EPIC-PLT-01) |
| A05 | It can change only the resources of the platform in the customer's account and not other parts of the account | US-PLT02-004 | DeploymentRole.limitRights | ST-PLT02-004-IN-06 | AC-SEC-PLT02-X-07 | New: cloud access role of the pipeline |
| A06 | The change was reviewed, known critical and high findings with a fix stop the build, the image is built by the pipeline only, and the production deployment needs the manual approval of the customer's release approver | US-PLT02-005 | ReleasePipeline.gate | ST-PLT02-005-IN-01 | AC-SEC-PLT02-X-06 | New: adds the approver stage to the PLT-01 pipeline gates |
| A07 | Sign-in, session, passwords | none | N/A | none | none | Not applicable: no sign-in, session or password is built here; sign-in and sessions belong to EPIC-PLT-01 and the sign-in epics |
| A08 | Only plain data is accepted, an old or foreign message is refused, and a message of tenant A never changes data of tenant B | US-PLT02-008 | MessageEnvelope.open | ST-PLT02-008-BE-05 | AC-SEC-PLT02-X-10 | Reuse PlainDataReader, HmacSigner, TenantContext (LLD-EPIC-PLT-01) |
| A09 | They go to one store, cannot be changed by the services that write them, and are kept for the stated time (90 days) | US-PLT02-010 | EnvironmentLogStore.configure | ST-PLT02-010-IN-01 | AC-SEC-PLT02-X-08 | New: applies the PLT-01 log store rule per environment |
| A09 | An alert goes to the named owner in operations | US-PLT02-011 | AlertRouting.route | ST-PLT02-011-IN-02 | AC-SEC-PLT02-X-09 | Reuse SecurityEventEmitter (LLD-EPIC-PLT-01) |
| A09 | An audit entry records who, what, when and from where | US-PLT02-003 | RecordPlatformActionCommand.run | ST-PLT02-003-BE-11 | AC-SEC-PLT02-X-15 | Reuse AuditWriter, AuditInterceptor (LLD-EPIC-PLT-01) |
| A10 | The call times out, retries wait longer each time and stop after a stated number, and no internal detail reaches the customer | US-PLT02-009 | ProviderCallPolicy.forTarget | ST-PLT02-009-BE-01 | AC-SEC-PLT02-X-13 | Reuse OutsideCallClient, RetryPolicy, CircuitBreaker (LLD-EPIC-PLT-01) |

The Class.method of a `Reuse` row is the class of this epic that calls or configures the platform class; the platform classes are in section 3.4 and in the 'Platform classes called' table of each slice.

## 8. Integration and Dependencies

### 8.1 What this epic needs from others

| Need | Status | Where used | How reached | Stand-in until it exists |
|---|---|---|---|---|
| Dealer list (API-NET-01), dealer size class and status | LLD-EPIC-TEN-02 (DealerListService, ST-TEN02-001-BE-09); size class not held, see section 11 | Slice 2 | `GoLiveDealerReaderPort` | `InMemoryGoLiveReaders` |
| Content counts per language | Written: LLD-EPIC-CNT-01 PublishedContentCounter (ST-CNT01-007-BE-04) with sources in CNT-02, CNT-03, CNT-04 | Slice 2 | `GoLiveContentReaderPort` | `InMemoryGoLiveReaders` |
| Tenant record, status values, create and open operations (API-PLT-02) | Written: LLD-EPIC-TNT-01 (ST-TNT01-002-BE-04, ST-TNT01-004-BE-07) | Slice 3 | tenants library behind `TenantResolverService`; the open operation calls `assertCanOpen` | `InMemoryTenantResolver` |
| Facts about settings, branding, lessons, dealers and first administrator | Written: LLD-EPIC-TEN-01, CNT-01 to CNT-04, TEN-02, STF-01 | Slice 3 | `TenantMinimumSetReaderPort` | `InMemoryTenantMinimumSetReader` |
| Speech and text-message providers and their ports | Written: LLD-EPIC-CUS-05 (SpeechPort), LLD-EPIC-CUS-01 (TextMessagePort) | Slice 9 | Calls go through `OutsideCallClient` | A fake that is slow or fails |
| Audited verdicts of assistant answers | No owner row in CNT-03 or CNT-04 (TBD-Future) | Slice 12 | `AuditedVerdictReaderPort` | `InMemoryAuditedVerdictReader` |
| Conversation chat (separate code base) | TBD-Future TBD-PLT02-06 | Slices 6, 9, 12 | Measured and called at the API edge only | Stub route with a fixed delay |
| AWS account of the customer, domain | External, awaited (HQ-01); TBD-PLT02-04 | Slices 4, 5, 7, 11 | Terraform variables | The delivery team's own account |
| Release approver, alert contacts | TBD-PLT02-05, TBD-PLT02-07 | Slices 5, 11 | Named before UAT | Delivery team operations e-mail and channel |
| Platform security classes | Confirmed (LLD-EPIC-PLT-01) | All slices | Section 3.4 table | None needed |

### 8.2 What other epics need from this one

**`TenantResolverPort` and `InMemoryTenantResolver`** (rewards callback, every public route, registration), **`TenantOpenGuard`** (every tenant-owned route; suspended or offboarded tenants), **`QueuePort`, `MessageEnvelope`, `JobStatusService`, `JobConsumer`, `SchedulerJobs`** (every epic with slow work: imports, exports, certificates, rewards credits, scores), **`MetricsPublisher`** and **`AlarmConditionList`** (alarms of any epic), **`PlatformPermissions`** and **`CacheHeaderPolicy`**. The decisions for the owner of LLD-EPIC-PLT-01 are in section 11 (P-3, P-4, P-5).

### 8.3 Risks

| Risk | Effect | Answer |
|---|---|---|
| The tenant status values are owned by the tenants epic (TenantStatus, ST-TNT01-004-BE-07: Active, Suspended, Offboarded; Active is `open`) | TenantOpenGuard may use other names | LLD-EPIC-TNT-01 point P-10 maps the names; confirm in point P-4 |
| A new global guard changes the order of `SecureBootstrap.apply` | PLT-01 must list TenantOpenGuard after SessionGuard | Point P-5 |
| Infrastructure account of the customer arrives late (HQ-01) | Environments are built twice | Same Terraform code with variables (slice 4) |
| Load test run late finds a slow query | Go-live date at risk | Run the test in the first weeks of UAT (build order step 9) |
| The queue tool is not chosen in the HLD | Adapter name may change | Tool sits behind `QueuePort`; the adapter file is renamed only |

## 9. Build order

By dependency, not by story number (sprint allocation comes at sprint planning).

| Step | What | Slices | Needs |
|---|---|---|---|
| 1 | Settings files, probes, base exception, ping classes | 1 | PLT-01 settings and error filter |
| 2 | Environment code for development, pipeline stages, cost tags | 4, 5 | none (start in week 1) |
| 3 | Logging, metrics, alarms rules | 10, 11 | step 2 |
| 4 | Queue port, envelope, dedupe, job status, consumer, scheduler runner | 8 | PLT-01 slices 6, 12, 16 |
| 5 | Tenant resolver, open guard, record-action command | 3 | PLT-01 slices 1, 10, 12 |
| 6 | Provider limits and fallback, cache headers, delivery network | 9, 7 | PLT-01 slice 16, step 2 |
| 7 | Reports library: go-live check, tenant readiness, availability, answer quality | 2, 3, 10, 12 | steps 4 and 5; ports with stand-ins |
| 8 | UAT and production environments, approval, rollback test | 4, 5 | step 2 |
| 9 | Load test and video-start test in UAT | 6, 7 | step 8 |

## 10. Test plan summary

Counted from the stories: 12 stories, 48 acceptance criteria (15 security criteria). The security tests (S) come one per criterion from section 7a.

| Type | Tool | Count | Where the result goes |
|---|---|---|---|
| Unit (J) | Vitest, `*.spec.ts` beside the class | 77 files (one per class with logic) | test results folder of the module |
| API (P) | Vitest with supertest, `backend/tests/api` | 5 routes (2 probes, go-live check, readiness, answer quality), plus the queue, provider and phase-scope specs | same |
| Contract (C) | contract test of the API rules | 2 (the probe answers) now; the three TBD routes when they join the contract | same |
| Security (S) | tests of section 7a, `tests/tenancy`, header and body tests | 15 (one per criterion); the infrastructure criteria are shown by plan checks and a settings report | same |
| Performance (F) | load test in UAT, `tests/performance` | 3 targets (page, answer start, 300 customers) and the video start | UAT report to the customer |
| End-to-end (E) | Playwright | 0 here; the health and tenant journeys are counted by the deployment test of slice 5 | - |
| UX | none | 0 (no screen) | - |
| Workflow (WF-) and integration (IT-) journeys | owning epics | WF: new tenant into service (slice 3), release with rollback (slice 5); IT: queue message twice (slice 8) | - |

The dedicated OWASP (O), negative-case (N) and performance (F) suites are listed by name once their skills exist: {blue}O: the 15 criteria; N: one per refusal row of the steps tables; F: the load test of slice 6{/blue}.

## 11. Open points

{blue}Each point has a suggested answer; none is confirmed.{/blue}

| # | Point | Suggested answer |
|---|---|---|
| P-1 | No `libs/platform` in structure v0.6; where do the go-live check, readiness and reports go? | `libs/reports` (domain layer, read-only), created now; ReadinessProbe in `libs/core`. Add to structure v0.7 |
| P-2 | `tests/performance` and `infra/` are not in rule B13 or the structure | Add both to structure v0.7 |
| P-3 | MaskedLogger needs a hook for the tenant id and the request id | Owner of PLT-01 lets MaskedLogger take `LogContextEnricher` (a method is added; ask before) |
| P-4 | Tenant status values created, configured, open, suspended, offboarded; and LLD-EPIC-CNT-01 has its own TenantStatusReaderPort (statusOf) | TNT-01 confirms the names and owns the enum; TenantOpenGuard follows; CNT-01 uses `TenantResolverPort.statusOf` instead of its own port (one reader) |
| P-5 | `TenantOpenGuard` must be in the fixed order of `SecureBootstrap.apply` (after SessionGuard, before RouteGuard) | Owner of PLT-01 adds it; platform class provided by this epic |
| P-6 | Go-live check as an operation or an operations script; minimum set of a tenant | Both adapters exist over one service; the owner picks one |
| P-7 | How the resolver finds the tenant on a public route: host name, tenant code in the QR link, or key id of a signed call | All three are methods of `TenantResolverPort`; host name first |
| P-8 | Performance and availability numbers (2 s, 3 s, 500 ms, 800 ms, 99.5 percent, 98 percent) | Kept in `PerformanceTargets`, `AvailabilityReport` settings and `AnswerQualitySettings`; validated in UAT |
| P-9 | Queue tool (SQS suggested) and whether jobs run as short tasks or functions | Behind `QueuePort`; decided in the HLD review |
| P-10 | Alignment: LLD-EPIC-TEN-02 holds no dealer size class and counts only by status (`DealerRepository.countByStatus`); `GoLiveDealerReaderPort.countBySizeAndStatus` needs both | TEN-02 adds a size-class field and a count by size and status, or this port counts by status only and size is read from the dealer list |
| P-11 | Alignment: `FileAddressExpiredException` is named here but LLD-EPIC-CNT-01 has no class of that name for API-FIL-03 | CNT-01 confirms the error name, or this epic drops the name and sets headers only |
| P-12 | Alignment: `AuditedVerdictReaderPort` has no owner; no story of LLD-EPIC-CNT-03 or CNT-04 holds an audit verdict (CNT-04 point P-5) | Keep `InMemoryAuditedVerdictReader` as the only implementation until a story owns the verdicts |

## 12. Version history

| Version | Date | Change |
|---|---|---|
| 0.1 | 29 Dec 2026 | First draft (pass 1) |
