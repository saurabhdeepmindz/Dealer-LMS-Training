# LLD · EPIC-DLR-01 Dealer dashboard and performance (dealer console)

**Version 0.1** · 29 Dec 2026 · Draft for review · Pass 1 (design only; pseudo-code comes after acceptance)  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose, scope, status

This is the Low-Level Design of **EPIC-DLR-01**. It designs the read side for a dealer: the dashboard and funnel, the coupon report and its export, the unanswered-question list with the handled and pass-on marks, the monthly safety score, the tenant's score formula, the dealer's performance report, the session-based dealer scope, the audit and limits, and the isolation test pack. The epic is **later phase and has no screen**; every contract is TBD-Future, so each class sits behind a port with a stand-in and nothing blocks. The security controls are **reused** from LLD-EPIC-PLT-01; the tenant guard and the job base come from LLD-EPIC-PLT-02; the coupon source is the rewards epic (LLD-EPIC-RWD-01).

| Item | Value |
|---|---|
| Stories | 11 (US-DLR01-001 to 011): 10 Backend (stories 9 and 10 reuse the platform controls), 1 Integration (test pack); no Frontend story |
| Epic criteria | 16 security criteria (AC-SEC-DLR01-X-01 to 16, numbered here by their last two digits), all placed in section 7a and in a slice; A05, A06, A07, A08 and A10 shown as N/A with a reason |
| Contracts | None in the contract files. Owns 13 assumed contracts TBD-DLR01-01 to 13 (12 routes under `/api/admin/v1/dealer-console` and one monthly job); the contract file is extended in the next round (P-1 of the epic) |
| Screens | None (no wireframe, no high-fidelity page); the dealer screens are phase 2 |
| Sources read | The epic and its stories; LLD-EPIC-PLT-01 (reuse register), LLD-EPIC-PLT-02 and LLD-EPIC-RWD-01; the project structure v0.6; the back-end starter; the HLD v3 |
| Status | Draft v0.1 for review |

**Documents that do not exist yet.** There is **no coding and documentation standard** and **no foundation data model** in this project (those pipeline steps were deferred). So: (1) the limits of this LLD are taken from the skill, **250 lines per class and 30 lines per method**; (2) the trace tags and class block rules are those of the skill; (3) the data this epic needs is listed in section 5, marked {blue}Suggested - to confirm{/blue}, and moves into the foundation data model when that step is done.

**Paths.** Back-end paths start at `source-code/backend`, front-end paths at `source-code/frontend`, build and infrastructure files at `source-code/` (their final place is fixed by the later step create-ci-cd), and `docs/` at the repository root.

## 2. Approach in plain words

- **Reuse first.** Role guard, tenant and dealer filter, validation, audit, rate limit, masking and the transaction helper are the classes of LLD-EPIC-PLT-01; the job base, the queue, the job status and the tenant guard are those of LLD-EPIC-PLT-02. This epic writes only the reporting rules.
- **Read side only.** Every figure is read through a port with an in-memory stand-in; the sources belong to other epics (progress, assessment, sign-in, coupons, unanswered questions, staff names, dealers). The two writes are the handled and pass-on marks (story 5) and the stored score and formula (stories 6 and 7).
- **Dealer scope from the session** (story 9): `DealerScope` is the one place that reads the dealer; every service calls it first and passes the condition to the repository. A dealer id in a request is never read.
- **Slow work is a job** (rule B16): the export is queued and read by status; the monthly score runs as a short scheduled task.
- **One unit of work** for each score run and each pass-on; repeats are harmless by a unique key.
- **Thin controllers**, one service per story, small classes (250 and 30 lines).
- **The conversation chat is a separate code base** and is not touched here; only the list, the marks and the pass-on of unanswered questions are.

## 3. Reuse and change register

### 3.1 What exists in the source today

| Item | What is there | Action | Why |
|---|---|---|---|
| backend/libs/reports | Not in the scaffold; created by LLD-EPIC-PLT-02 (the first epic that needs it) | Add (shared), extend | Home of all classes of this epic (domain layer, read-only reports; structure v0.6 lists it as a later lib). Story hint said `libs/reports`; no change |
| backend/apps/admin-api | `main.ts`, `module.ts`, empty folders with `.gitkeep` | Keep, extend | `controllers/dealer-console/`, `dtos/dealer-console/`, `transformer/` (rule B15) |
| backend/apps/background-worker, scheduler-job | `main.ts`, `module.ts`, `services/.gitkeep` | Keep, extend | `processors/dealer-export.processor.ts`, `jobs/dealer-score.job.ts`. Story hint said `apps/jobs`; no such app (rule B11) |
| backend/libs/common | Empty module in the base layer (PLT-01 fills it) | Extend | New class `CsvCellEncoder` (platform class missing) |
| backend/config/ | Only `.gitkeep` (PLT-01 and PLT-02 add files) | Extend | New: `dealer-export-settings.ts`, `dealer-console-limits.ts`, `dealer-console-routes.ts` |
| backend/migrations/ | Only `.gitkeep` | Extend | Four migrations (section 5) |
| backend/tests/api, rbac, tenancy | Only `.gitkeep` | Extend | Specs per slice, the matrix of slice 11, the dealer probe of slice 9 |
| frontend/ | Not touched | Keep | No screen (phase 2) |

### 3.2 Platform and domain

Everything is **domain** (reports) except `CsvCellEncoder`, which is a base-layer helper offered to the platform register. No platform class is changed.

### 3.3 Story hint and class name

The stories name classes and folders in their hints. Where this LLD uses another name or folder, the table says why. Nothing else changes.

| Story hint | Class in this LLD | Reason |
|---|---|---|
| DealerDashboardQuery, DealerCouponReport, DealerUnansweredQuery, ScoreFormulaSetting (libs/reports) | Same names; DealerUnansweredQuery is also used for the marks of story 5, which get their own service DealerQuestionMarkService | Story 5 names DealerUnansweredQuery for the marks; a separate class keeps both within the limits |
| DealerExportJob (apps/jobs) | DealerExportProcessor (apps/background-worker) | Rule B11: runners of jobs sit in `processors/`; there is no `apps/jobs` |
| DealerScoreJob (apps/jobs) | DealerScoreJob (apps/scheduler-job) and DealerScoreService (libs/reports) | Timed jobs sit in `apps/scheduler-job`; the rule is in the service |
| DealerScoreJob read model (libs/reports) | DealerPerformanceReport | A read model is a report class, not part of the job |
| Dealer filter and role guard (libs/security) | DealerScope (libs/reports) over the platform guard and BaseModel; no new filter or guard | Reuse, do not rebuild (story 9) |
| ForbiddenException, ValidationException | AccessDeniedException, ValidationFailedException (PLT-01) | Names in the PLT-01 register |
| RateLimitedException, AuditWriteFailedException | RateLimitedException (PLT-01); the audit failure is the rollback of the action (ActionFailedException of PLT-01) | No new class |

### 3.4 Platform classes reused from other LLDs (LLD-EPIC-PLT-01, and LLD-EPIC-PLT-02 where marked)

Every class below is in the table **Platform security classes (reuse register)** of the LLD-EPIC-PLT-01 LLD, or in section 3.5 of LLD-EPIC-PLT-02 where marked; its name, folder and methods are not changed here. The slices say where each one is called.

| Platform class | Methods used here | Called in slice |
|---|---|---|
| AuditChainVerifier | verify | 10 |
| AuditWriter | record, recordRefusal | 2, 10 |
| BaseModel | forTenant | 2, 8, 9 |
| DownloadPermissionGuard | canActivate | 3 |
| FailClosedRunner | run | 9 |
| FileStore | get, put | 3 |
| IdempotencyInterceptor | intercept | 3, 5, 7 |
| JobConsumer (LLD-EPIC-PLT-02) | consume | 3 |
| JobStatusService (LLD-EPIC-PLT-02) | complete, start | 3 |
| LogMasker | mask | 1 |
| MaskedLogger | log | 1, 4 |
| MessageEnvelope (LLD-EPIC-PLT-02) | wrap | 3 |
| OutputEncoder | render | 4 |
| PermissionResolver | has, resolve | 9 |
| QueuePort (LLD-EPIC-PLT-02) | enqueue | 3 |
| RateLimitedException | toBody | 10 |
| RateLimiter | hit | 10 |
| RbacMatrix | forEachRestrictedAction | 9, 11 |
| RequestLimitsPolicy | assertWithin | 2, 10 |
| RequirePermission | forRoute | 1, 2, 3, 4, 5, 7, 8, 9 |
| ResponseMapper | map | 1 |
| RlsSession | bind | 2, 9 |
| RouteGuard | canActivate, readCaller | 2, 7, 9 |
| RouteInventory | assertGuardedOrPublic | 11 |
| SchedulerJobs (LLD-EPIC-PLT-02) | register | 6 |
| SessionEnd | end | 9 |
| SortFilterWhitelist | assertFilter, assertSort | 2 |
| StrictValidationPipe | transform | 1, 2, 4, 7, 8 |
| TenancyProbe | crossTenantRead | 9, 11 |
| TenantContext | requireTenant, run | 6, 9 |
| TenantOpenGuard (LLD-EPIC-PLT-02) | canActivate | 9 |
| TransactionHelper | run | 5, 6 |

### 3.5 Classes of this epic that other epics use (reuse register of this epic)

Names, folders and methods are stable once this LLD is accepted. Columns: class, folder, methods, how another epic uses it, sub-task.

| Class | Folder | Methods | How another epic uses it | Sub-task |
|---|---|---|---|---|
| DealerParticipationReaderPort | `libs/reports/src/ports/` | counts, funnel, latestCustomerNames | Implemented on the counting rules of the tenant reports epic so that dealer figures add up to the tenant totals. | ST-DLR01-001-BE-07 |
| DealerCouponSourcePort | `libs/reports/src/ports/` | listForDealer, redemptionOf | Implemented on CouponRepository.listForDealer and RedemptionRepository.findByCoupon of the rewards epic. | ST-DLR01-002-BE-07 |
| StaffNameReaderPort | `libs/reports/src/ports/` | namesOf | Implemented by the staff library; names only. | ST-DLR01-002-BE-09 |
| CsvCellEncoder | `libs/common/src/services/` | safe | Platform class missing, added by this epic: any CSV or sheet export writes every cell through safe(value); a cell that starts with =, +, - or @ is written as text. | ST-DLR01-003-BE-06 |
| DealerExportSettings | `config/` | maxRows (50,000), addressLifeSeconds, format | {blue}CSV, Dealer Administrator only, 50,000 rows (P-8){/blue} | ST-DLR01-003-BE-08 |
| UnansweredQuestionReaderPort | `libs/reports/src/ports/` | forDealer | Implemented on the unanswered-question records of the content review. | ST-DLR01-004-BE-06 |
| ReviewItemPort | `libs/reports/src/ports/` | addDealerReference | Implemented by the content review epic: one item per question and period with a dealer reference only. | ST-DLR01-005-BE-04 |
| DealerMeasuresReaderPort | `libs/reports/src/ports/` | measuresForMonth | Implemented on the participation counts and assessment results (used, finished, assessed). | ST-DLR01-006-BE-04 |
| ActiveTenantListPort | `libs/reports/src/ports/` | list | Implemented by the tenants library. | ST-DLR01-006-BE-06 |
| DealerScope | `libs/reports/src/services/` | fromSession, requireDealer, scopeFor, rolesNow | Every service of this epic calls requireDealer first and passes scopeFor to the repository. | ST-DLR01-009-BE-01 |
| DealerConsoleAudit | `libs/reports/src/services/` | record | Every service of this epic calls record(event, fields). | ST-DLR01-010-BE-01 |
| DealerConsoleLimits | `config/` | maxPageSize, exportsPerHour | {blue}Suggested numbers{/blue} | ST-DLR01-010-BE-04 |
| TenantTotalsReaderPort | `libs/reports/src/ports/` | totalsForPeriod | Used by the sum check; implemented on the tenant results of the tenant reports epic. | ST-DLR01-011-BE-03 |

## 3a. Libraries from the HLD

Added in sprint S20.1 (HLD v3; `docs/foundation/stack-map.json`; check: `check_stack.py`). A library here is not hand-made and not swapped without the owner's decision.

| Concern | Library | How this epic uses it |
|---|---|---|
| Data access | `objection` 3 on `knex` 3, `pg` | Models extend the ORM base model; a repository keeps its contract and its `database.ts` uses Knex. No hand-written SQL interface, no Prisma |
| Request checks | `class-validator`, `class-transformer` | DTOs; unknown fields refused |
| API description | `@nestjs/swagger` | Controllers and DTOs; the contract file stays the source |

**Database items.** Tables of section 5: `export_job`, `dealer_question_mark`, `dealer_score`, `score_formula`. For each table this epic owns: a Knex migration with a timestamp name (up and down), a row-level policy through `TenantPolicyBuilder` when the table holds tenant data, an ObjectionJS model, a repository on Knex behind its contract, wiring at run time, and an integration test on PostgreSQL run as the application role (not superuser, not table owner).

## 4. Architecture

### 4.1 Back-end layers and classes

```mermaid
flowchart TB
  subgraph APPS["apps: admin-api, background-worker, scheduler-job"]
    CTL["DealerDashboardController, DealerCouponController, DealerCouponExportController, DealerUnansweredController, DealerQuestionMarkController, ScoreFormulaController, DealerScoresController, DealerPerformanceController"]
    JOB["DealerExportProcessor, DealerScoreJob"]
  end
  subgraph CORE["application core (LLD-EPIC-PLT-01 and PLT-02)"]
    SEC["RouteGuard, TenantOpenGuard, StrictValidationPipe, IdempotencyInterceptor, RateLimiter, FailClosedRunner, JobConsumer, QueuePort"]
  end
  subgraph DOM["domain: libs/reports"]
    SVC["DealerDashboardQuery, DealerCouponReport, DealerExportService, DealerUnansweredQuery, DealerQuestionMarkService, DealerScoreService, ScoreFormulaSetting, DealerPerformanceReport"]
    SCP["DealerScope, DealerConsoleAudit, DealerConsoleLimiter"]
    PRT["ports: DealerParticipationReaderPort, DealerCouponSourcePort, UnansweredQuestionReaderPort, DealerMeasuresReaderPort, ReviewItemPort, StaffNameReaderPort, ActiveTenantListPort, TenantTotalsReaderPort"]
    REP["repositories: export-job, dealer-question-mark, dealer-score, score-formula"]
  end
  subgraph TECH["technical and base"]
    PLT["TransactionHelper, AuditWriter, FileStore, BaseModel, JobStatusService, CsvCellEncoder, LogMasker"]
  end
  APPS --> CORE --> DOM --> TECH
  PRT -.->|implemented by other epics| DOM
```

An arrow means "may import". `reports` reads the data of other domain libraries only through its ports, so it never imports a sibling domain library. The ports are implemented by the owner epics; stand-ins exist for the tests.

### 4.2 Export life (the lifecycle of this epic)

```mermaid
stateDiagram-v2
  [*] --> Running: DealerExportService.start
  Running --> Ready: DealerExportProcessor stores the file
  Running --> Failed: error (run can be repeated)
  Ready --> Expired: address life passes
  Failed --> [*]
  Expired --> [*]
```

### 4.3 Score month (status of a dealer's report)

```mermaid
stateDiagram-v2
  [*] --> NotComputed
  NotComputed --> Scored: DealerScoreService.runForMonth
  NotComputed --> NoData: dealer has no customers
  Scored --> Scored: re-run only when the formula version changed
  NoData --> NoData: re-run only when the formula version changed
```

### 4.4 Front-end folders

No front-end file is added. There is no screen in this epic (the dealer screens are phase 2).

## 5. Data

The foundation data model does not exist yet (step deferred). Most data is read from other epics. {blue}Suggested - to confirm: the four tables this epic writes, to be merged into the foundation data model later. Each has `tenant_id` (T1) and a row-level policy added by `TenantPolicyBuilder.apply`; every table has `dealer_id` for the dealer filter.{/blue}

{blue}

| Table | Library (owner) | Main columns | Rule | Criteria |
|---|---|---|---|---|
| export_job | libs/reports | id, tenant_id, dealer_id, requester_id, filter, job_id, status, file_ref, expires_at | Read only by its requester (dealer and user) | 07 |
| dealer_question_mark | libs/reports | id, tenant_id, dealer_id, question_key, kind (handled, passed_on), staff_id, marked_at | Unique on tenant, dealer, question and kind | 10 |
| dealer_score | libs/reports | id, tenant_id, dealer_id, month, score, measures, formula_version, state (scored, no_data) | Unique on tenant, dealer and month | 11, 02, 03 |
| score_formula | libs/reports | id, tenant_id, version, measures, weights, created_by, created_at | A new row per change; the latest is used | 01 |

{/blue}

Read and write per story (tables of other epics are read only):

| Story | Reads | Writes |
|---|---|---|
| 001 | participation counts and funnel, customer names (through a port) | audit_entry |
| 002 | coupons and redemptions (through a port), staff names | audit_entry |
| 003 | coupons and redemptions (through a port), export_job | export_job, job_status, stored file, outbox or queue message, audit_entry |
| 004 | unanswered questions (through a port), dealer_question_mark | audit_entry |
| 005 | unanswered questions (through a port) | dealer_question_mark, review item (through a port), audit_entry |
| 006 | measures (through a port), score_formula | dealer_score |
| 007 | score_formula, dealer_score | score_formula, audit_entry |
| 008 | dealer_score | audit_entry |
| 009, 010, 011 | none of their own | audit_entry (story 10) |

## 6. Slices

This epic has no screens, so a **slice is one story** with its classes. 11 slices, 98 files (sub-tasks), 98 classes. Sub-task kinds: **BE** back-end and test code (98), **FE** front-end (0), **IN** infrastructure or document (0). A migration is listed as a class named `<Name>Migration` so that it has an ID. The back-end slices are built when the later-phase scope is released; the design is fixed now. A class is planned within 250 lines and a method within 30 lines.

### Slice 1: Dealer Administrator reads the dealer dashboard and funnel (US-DLR01-001)

Story: Dealer Administrator reads the dealer dashboard and funnel (size High). Criteria served: 06, 08 (AC-SEC-DLR01-X-nn). Phase: later phase (designed now behind ports; built when the later-phase scope is released).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-DLR01-001-BE-01 | `apps/admin-api/src/controllers/dealer-console/dealer-dashboard.controller.ts` | DealerDashboardController: get | 06, 08 | TBD-DLR01-01 (TBD-Future) | new |
| ST-DLR01-001-BE-02 | `apps/admin-api/src/dtos/dealer-console/dashboard-query.dto.ts` | DashboardQueryDto: rules (from, to, allowed period list) | 08 | TBD-DLR01-01 (TBD-Future) | new |
| ST-DLR01-001-BE-03 | `apps/admin-api/src/transformer/dealer-dashboard.transformer.ts` | DealerDashboardTransformer: toBody | 06 | TBD-DLR01-01 (TBD-Future) | new |
| ST-DLR01-001-BE-04 | `libs/reports/src/services/dealer-dashboard-query.service.ts` | DealerDashboardQuery: read | 06 | TBD-DLR01-01 (TBD-Future) | new |
| ST-DLR01-001-BE-05 | `libs/reports/src/policies/report-period.policy.ts` | ReportPeriodPolicy: parse (both days included) | 08 | TBD-DLR01-01 (TBD-Future) | new |
| ST-DLR01-001-BE-06 | `libs/reports/src/policies/funnel.policy.ts` | FunnelPolicy: steps, assertNotLarger | - | TBD-DLR01-01 (TBD-Future) | new |
| ST-DLR01-001-BE-07 | `libs/reports/src/ports/dealer-participation-reader.port.ts` | DealerParticipationReaderPort: counts, funnel, latestCustomerNames | - | TBD-DLR01-01 (TBD-Future) | new |
| ST-DLR01-001-BE-08 | `libs/reports/src/ports/dealer-participation-reader.fakes.ts` | InMemoryDealerParticipationReader: seed, counts, funnel, latestCustomerNames | - | TBD-DLR01-01 (TBD-Future) | new |
| ST-DLR01-001-BE-09 | `tests/api/dealer-dashboard.spec.ts` | DealerDashboardSpec: assertNoPersonalDataBeyondName, assertPeriodRefused, assertFunnelNeverGrows | 06, 08 | TBD-DLR01-01 (TBD-Future) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| DealerDashboardQuery.read | 1 Dealer and tenant from DealerScope.requireDealer (slice 9). 2 ReportPeriodPolicy.parse(from, to): both days included, inside the allowed list and range, else a 422 naming the field. 3 DealerParticipationReaderPort.counts and funnel for this dealer and period (customers counted for the dealer of first entry, {blue}P-2{/blue}). 4 FunnelPolicy.assertNotLarger: a step is never larger than the one before. 5 latestCustomerNames: **the name only, whatever the size of the dealer ({blue}P-3{/blue}).** 6 DealerConsoleAudit.record('dashboard read'). 7 Return the figures with the period used. | DealerScope.requireDealer, ReportPeriodPolicy.parse, DealerParticipationReaderPort, FunnelPolicy, DealerConsoleAudit.record |
| DealerDashboardTransformer.toBody | **Build the answer from a fixed list of fields: counts, funnel steps and the customer name; no phone number, e-mail, vehicle or other personal data. ResponseMapper.map applies the same list; LogMasker.mask covers log lines.** | ResponseMapper.map, LogMasker.mask |
| DashboardQueryDto.rules | **StrictValidationPipe refuses a period that is wrong in type, length or range or not on the allowed list, with the field named.** | StrictValidationPipe.transform |

Platform classes called by this slice (calls, not redesigned):

| Platform class | Methods | Used for criteria |
|---|---|---|
| LogMasker | mask | 06 |
| MaskedLogger | log | 06; no personal value in a line |
| RequirePermission | forRoute | dealer.console.read |
| ResponseMapper | map | 06 |
| StrictValidationPipe | transform | 08; period fields |

Classes of other epics that this slice calls (cited, not written here):

| Class | Owner | Stand-in until it exists | Why |
|---|---|---|---|
| Counting rules of the tenant reports (EPIC-TEN-03) and participation data from progress, assessment and sign-in records | LLD-EPIC-TEN-03 (DashboardRepository.counts, byDealer, ST-TEN03-001-BE-03; DashboardPeriodPolicy.resolve, ST-TEN03-001-BE-02); data from LLD-EPIC-CUS-03 (StageProgressService.statesFor, ST-CUS03-002-BE-01) and LLD-EPIC-CUS-06 (ResultService.read, ST-CUS06-006-BE-03) | InMemoryDealerParticipationReader | Same rules so that dealer figures add up to tenant totals |
| Dealer of first entry of a customer | LLD-EPIC-TEN-02 (DealerTokenService.verify, ST-TEN02-004-BE-01, through DealerTokenPort of LLD-EPIC-CUS-01) | InMemoryDealerParticipationReader | Link set from the QR entry |

### Slice 2: Dealer Administrator tracks the dealer's coupons (US-DLR01-002)

Story: Dealer Administrator tracks the dealer's coupons (size High). Criteria served: 01, 03, 09 (AC-SEC-DLR01-X-nn). Phase: later phase (designed now behind ports; built when the later-phase scope is released).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-DLR01-002-BE-01 | `apps/admin-api/src/controllers/dealer-console/dealer-coupon.controller.ts` | DealerCouponController: list | 01, 03, 09 | TBD-DLR01-02 (TBD-Future) | new |
| ST-DLR01-002-BE-02 | `apps/admin-api/src/dtos/dealer-console/coupon-report-query.dto.ts` | CouponReportQueryDto: rules (state, dates, sort, page, page size) | 09 | TBD-DLR01-02 (TBD-Future) | new |
| ST-DLR01-002-BE-03 | `apps/admin-api/src/transformer/dealer-coupon-report.transformer.ts` | DealerCouponReportTransformer: toBody | - | TBD-DLR01-02 (TBD-Future) | new |
| ST-DLR01-002-BE-04 | `libs/reports/src/services/dealer-coupon-report.service.ts` | DealerCouponReport: list, totals | 03 | TBD-DLR01-02 (TBD-Future) | new |
| ST-DLR01-002-BE-05 | `libs/reports/src/policies/coupon-state-totals.policy.ts` | CouponStateTotals: group, issuedTotal | - | TBD-DLR01-02 (TBD-Future) | new |
| ST-DLR01-002-BE-06 | `libs/reports/src/constants/dealer-coupon-lists.ts` | DealerCouponLists: names (sort and filter) | 09 | TBD-DLR01-02 (TBD-Future) | new |
| ST-DLR01-002-BE-07 | `libs/reports/src/ports/dealer-coupon-source.port.ts` | DealerCouponSourcePort: listForDealer, redemptionOf | 03 | TBD-DLR01-02, TBD-DLR01-03 (TBD-Future) | new |
| ST-DLR01-002-BE-08 | `libs/reports/src/ports/dealer-coupon-source.fakes.ts` | InMemoryDealerCouponSource: seed, listForDealer, redemptionOf | - | TBD-DLR01-02, TBD-DLR01-03 (TBD-Future) | new |
| ST-DLR01-002-BE-09 | `libs/reports/src/ports/staff-name-reader.port.ts` | StaffNameReaderPort: namesOf | - | TBD-DLR01-02 (TBD-Future) | new |
| ST-DLR01-002-BE-10 | `libs/reports/src/ports/staff-name-reader.fakes.ts` | InMemoryStaffNameReader: seed, namesOf | - | TBD-DLR01-02 (TBD-Future) | new |
| ST-DLR01-002-BE-11 | `tests/api/dealer-coupon-report.spec.ts` | DealerCouponReportSpec: assertOwnDealerOnly, assertTotalsAddUp, assertPageLimit, assertStaffRefused | 01, 03, 09 | TBD-DLR01-02 (TBD-Future) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| DealerCouponReport.list | 1 DealerScope.scopeFor gives the dealer condition; DealerConsoleLimiter.assertPage(page size) refuses more rows than the page limit. 2 DealerCouponSourcePort.listForDealer(dealer, filters): the dealer filter is applied in the data layer on every query, **including counts and totals (BaseModel.forTenant with the unit condition; RlsSession.bind is the second lock, so a direct call without the filter returns nothing)**. 3 Expired is worked out from the date on every read (as the rewards epic does). 4 CouponStateTotals.group: each row is in exactly one state; Issued is shown as the total of Valid, Redeemed and Expired ({blue}the epic's sample adds to 38; P-1{/blue}). 5 For redeemed rows add the date and the staff member's name (StaffNameReaderPort.namesOf). 6 DealerConsoleAudit.record('coupon list read'). | DealerScope.scopeFor, DealerCouponSourcePort.listForDealer, CouponStateTotals.group, StaffNameReaderPort.namesOf, DealerConsoleAudit.record |
| DealerCouponController.list | **RouteGuard refuses a caller who is not a Dealer Administrator (Dealer Staff cannot read the coupon list, the score or the formula) and writes the security-log entry.** Validate CouponReportQueryDto; call DealerCouponReport.list; shape through DealerCouponReportTransformer. | RouteGuard.canActivate, RequirePermission.forRoute, DealerCouponReport.list |

Platform classes called by this slice (calls, not redesigned):

| Platform class | Methods | Used for criteria |
|---|---|---|
| AuditWriter | recordRefusal | 01 |
| BaseModel | forTenant | 03 |
| RequestLimitsPolicy | assertWithin | page size |
| RequirePermission | forRoute | 01 |
| RlsSession | bind | 03 |
| RouteGuard | canActivate | 01 |
| SortFilterWhitelist | assertFilter, assertSort | names from DealerCouponLists |
| StrictValidationPipe | transform | filters |

Classes of other epics that this slice calls (cited, not written here):

| Class | Owner | Stand-in until it exists | Why |
|---|---|---|---|
| CouponRepository.listForDealer, RedemptionRepository.findByCoupon (libs/rewards) | LLD-EPIC-RWD-01 (slice 4 and 7) | InMemoryDealerCouponSource | Source of coupons and redemptions; read only |
| Staff names (libs/staff) | LLD-EPIC-STF-01 (StaffUserRepository.findById, ST-STF01-001-BE-11) | InMemoryStaffNameReader (test double) | Redeemer name only |

### Slice 3: Dealer Administrator exports the coupon list (US-DLR01-003)

Story: Dealer Administrator exports the coupon list (size Medium). Criteria served: 07, 09 (AC-SEC-DLR01-X-nn). Phase: later phase (designed now behind ports; built when the later-phase scope is released).

Platform class missing: PLT-01 gives no text-safe spreadsheet cell writer. `CsvCellEncoder` is designed here (libs/common) and offered to the platform register.

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-DLR01-003-BE-01 | `apps/admin-api/src/controllers/dealer-console/dealer-coupon-export.controller.ts` | DealerCouponExportController: start, status | 07, 09 | TBD-DLR01-03, TBD-DLR01-04 (TBD-Future) | new |
| ST-DLR01-003-BE-02 | `apps/admin-api/src/dtos/dealer-console/start-export.dto.ts` | StartExportDto: rules (filters of the coupon list) | 09 | TBD-DLR01-03 (TBD-Future) | new |
| ST-DLR01-003-BE-03 | `apps/admin-api/src/transformer/dealer-export.transformer.ts` | DealerExportTransformer: toBody | 07 | TBD-DLR01-03, TBD-DLR01-04 (TBD-Future) | new |
| ST-DLR01-003-BE-04 | `libs/reports/src/services/dealer-export.service.ts` | DealerExportService: start, status | 07, 09 | TBD-DLR01-03, TBD-DLR01-04 (TBD-Future) | new |
| ST-DLR01-003-BE-05 | `libs/reports/src/services/dealer-coupon-csv-writer.service.ts` | DealerCouponCsvWriter: write | 07 | TBD-DLR01-03 (TBD-Future) | new |
| ST-DLR01-003-BE-06 | `libs/common/src/services/csv-cell-encoder.service.ts` | CsvCellEncoder: safe | 07 | none | new |
| ST-DLR01-003-BE-07 | `libs/reports/src/policies/export-limits.policy.ts` | ExportLimitsPolicy: assertWithinRows | - | TBD-DLR01-03 (TBD-Future) | new |
| ST-DLR01-003-BE-08 | `config/dealer-export-settings.ts` | DealerExportSettings: maxRows (50,000), addressLifeSeconds, format | 09 | TBD-DLR01-03 (TBD-Future) | new |
| ST-DLR01-003-BE-09 | `libs/reports/src/models/export-job.model.ts` | ExportJobModel: (table export_job, extends BaseModel) | 07 | TBD-DLR01-03, TBD-DLR01-04 (TBD-Future) | new |
| ST-DLR01-003-BE-10 | `libs/reports/src/repositories/export-job/` | ExportJobRepository: insert, findForRequester, markReady, markFailed | 07 | TBD-DLR01-03, TBD-DLR01-04 (TBD-Future) | new |
| ST-DLR01-003-BE-11 | `libs/reports/src/errors/export-too-large.exception.ts` | ExportTooLargeException: toBody | - | TBD-DLR01-03 (TBD-Future) | new |
| ST-DLR01-003-BE-12 | `libs/reports/src/errors/export-not-found.exception.ts` | ExportNotFoundException: toBody | 07 | TBD-DLR01-04 (TBD-Future) | new |
| ST-DLR01-003-BE-13 | `apps/background-worker/src/processors/dealer-export.processor.ts` | DealerExportProcessor: handle | 07 | TBD-DLR01-03 (TBD-Future) | new |
| ST-DLR01-003-BE-14 | `migrations/20261231_create_export_job.ts` | CreateExportJobMigration: up, down | 07 | TBD-DLR01-03, TBD-DLR01-04 (TBD-Future) | new |
| ST-DLR01-003-BE-15 | `tests/api/dealer-export.spec.ts` | DealerExportSpec: assertFormulaCellsAsText, assertAddressOnlyForRequester, assertAddressExpires, assertTooLarge | 07, 09 | TBD-DLR01-03, TBD-DLR01-04 (TBD-Future) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| DealerExportService.start | 1 DealerScope.requireDealer; DealerConsoleLimiter.assertExport(dealer) (rate limit before any read). 2 ExportLimitsPolicy.assertWithinRows: more rows than the limit gives ExportTooLargeException (409). 3 ExportJobRepository.insert (dealer, requester, filter, key, status running). 4 JobStatusService.start('dealer-coupon-export') and QueuePort.enqueue(MessageEnvelope.wrap(type, tenant, key, body)); return the export id (the job id). 5 DealerConsoleAudit.record('export started'). | DealerConsoleLimiter.assertExport, ExportLimitsPolicy, ExportJobRepository.insert, JobStatusService.start (LLD-EPIC-PLT-02), QueuePort.enqueue (LLD-EPIC-PLT-02), MessageEnvelope.wrap (LLD-EPIC-PLT-02) |
| DealerExportProcessor.handle | Registered with JobConsumer for the type dealer-coupon-export (the consumer has opened the envelope, set the tenant and claimed the message key, so a repeat is harmless). Build the rows as the list does (DealerCouponReport.list for the stored dealer and filter); DealerCouponCsvWriter.write; store the file through FileStore.put under the tenant prefix; ExportJobRepository.markReady(file reference, expiry); JobStatusService.complete; on error markFailed (the run can be repeated). | JobConsumer.consume (LLD-EPIC-PLT-02), DealerCouponCsvWriter.write, FileStore.put, ExportJobRepository.markReady, JobStatusService.complete (LLD-EPIC-PLT-02) |
| DealerCouponCsvWriter.write | **Every cell goes through CsvCellEncoder.safe: a cell that starts with =, +, - or @ is written as text.** The file holds only the requester's dealer rows. | CsvCellEncoder.safe |
| DealerExportService.status | **ExportJobRepository.findForRequester(exportId, requester, dealer): an export of another dealer or user, not ready or expired is ExportNotFoundException (404, no address). Only a ready, unexpired export gets a short-lived address from FileStore.get that works only for the requester and is not valid for another file; DownloadPermissionGuard checks the owner on download.** Audit 'export downloaded'. | ExportJobRepository.findForRequester, FileStore.get, DownloadPermissionGuard.canActivate, DealerConsoleAudit.record |

Platform classes called by this slice (calls, not redesigned):

| Platform class | Methods | Used for criteria |
|---|---|---|
| DownloadPermissionGuard | canActivate | owner check on download |
| FileStore | get, put | stores the file under the tenant prefix |
| IdempotencyInterceptor | intercept | POST start carries Idempotency-Key |
| JobConsumer (LLD-EPIC-PLT-02) | consume | runs the processor |
| JobStatusService (LLD-EPIC-PLT-02) | complete, start | job id and status |
| MessageEnvelope (LLD-EPIC-PLT-02) | wrap | signed message with tenant and key |
| QueuePort (LLD-EPIC-PLT-02) | enqueue | slow work is a job (rule B16) |
| RequirePermission | forRoute | dealer.console.export (Dealer Administrator only) |

Classes of other epics that this slice calls (cited, not written here):

| Class | Owner | Stand-in until it exists | Why |
|---|---|---|---|
| File address operation API-FIL-03 and the address maker | LLD-EPIC-CNT-01 (FileController.address API-FIL-03, ST-CNT01-005-BE-15; FileAddressService, ST-CNT01-005-BE-02) | FileStore.get of PLT-01 | Owns the short-lived address rules; this epic only asks for one |

### Slice 4: Dealer users read the dealer's unanswered questions (US-DLR01-004)

Story: Dealer users read the dealer's unanswered questions (size Medium). Criteria served: 06, 13 (AC-SEC-DLR01-X-nn). Phase: later phase (designed now behind ports; built when the later-phase scope is released).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-DLR01-004-BE-01 | `apps/admin-api/src/controllers/dealer-console/dealer-unanswered.controller.ts` | DealerUnansweredController: list | 06, 13 | TBD-DLR01-05 (TBD-Future) | new |
| ST-DLR01-004-BE-02 | `apps/admin-api/src/dtos/dealer-console/unanswered-query.dto.ts` | UnansweredQueryDto: rules (period, page) | 13 | TBD-DLR01-05 (TBD-Future) | new |
| ST-DLR01-004-BE-03 | `apps/admin-api/src/transformer/unanswered-question.transformer.ts` | UnansweredQuestionTransformer: toBody | 06, 13 | TBD-DLR01-05 (TBD-Future) | new |
| ST-DLR01-004-BE-04 | `libs/reports/src/services/dealer-unanswered-query.service.ts` | DealerUnansweredQuery: list | 06 | TBD-DLR01-05 (TBD-Future) | new |
| ST-DLR01-004-BE-05 | `libs/reports/src/services/question-text-masker.service.ts` | QuestionTextMasker: mask | 06 | TBD-DLR01-05 (TBD-Future) | new |
| ST-DLR01-004-BE-06 | `libs/reports/src/ports/unanswered-question-reader.port.ts` | UnansweredQuestionReaderPort: forDealer | - | TBD-DLR01-05, TBD-DLR01-08 (TBD-Future) | new |
| ST-DLR01-004-BE-07 | `libs/reports/src/ports/unanswered-question-reader.fakes.ts` | InMemoryUnansweredQuestionReader: seed, forDealer | - | TBD-DLR01-05 (TBD-Future) | new |
| ST-DLR01-004-BE-08 | `tests/api/dealer-unanswered.spec.ts` | DealerUnansweredSpec: assertNoPersonalDetail, assertMarkupStaysText, assertOwnDealerOnly | 06, 13 | TBD-DLR01-05 (TBD-Future) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| DealerUnansweredQuery.list | 1 DealerScope.requireDealer (Dealer Administrator and Dealer Staff). 2 UnansweredQuestionReaderPort.forDealer(dealer, period): the same text is grouped with times asked and dates. 3 QuestionTextMasker.mask on every text. 4 Read the handled and pass-on marks (QuestionMarkRepository, slice 5). 5 DealerConsoleAudit.record('unanswered list read'). | DealerScope.requireDealer, UnansweredQuestionReaderPort.forDealer, QuestionTextMasker.mask, QuestionMarkRepository.marksOf, DealerConsoleAudit.record |
| QuestionTextMasker.mask | **Mask phone numbers, e-mail addresses and similar personal details in the typed text (LogMasker.maskLine); nothing personal is shown or logged.** {blue}The chat sends only the question text; the platform masks before storing or showing (P-6).{/blue} | LogMasker.maskLine |
| UnansweredQuestionTransformer.toBody | **The text is returned as plain text in a JSON field; markup or script in it is never interpreted by the platform, and the screens (phase 2) show it through OutputEncoder.render.** | OutputEncoder.render (front end) |

Platform classes called by this slice (calls, not redesigned):

| Platform class | Methods | Used for criteria |
|---|---|---|
| MaskedLogger | log | no personal detail in a line |
| OutputEncoder | render | 13 |
| RequirePermission | forRoute | dealer.console.questions (Dealer Administrator, Dealer Staff) |
| StrictValidationPipe | transform | period |

Classes of other epics that this slice calls (cited, not written here):

| Class | Owner | Stand-in until it exists | Why |
|---|---|---|---|
| Unanswered-question records and content review API-CNT-22 to 24 | LLD-EPIC-CNT-03 (UnansweredReviewService.list, ST-CNT03-004-BE-01); the records are written by UnansweredQuestionRecorder of LLD-EPIC-CUS-05 (ST-CUS05-006-BE-06) | InMemoryUnansweredQuestionReader (test double) | Source of the questions; read only |
| The chat that decides a question is unanswered | separate code base | none | Only the list is here |

### Slice 5: Dealer staff mark a question handled or pass it on (US-DLR01-005)

Story: Dealer staff mark a question handled or pass it to the content owner (size High). Criteria served: 10 (AC-SEC-DLR01-X-nn). Phase: later phase (designed now behind ports; built when the later-phase scope is released).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-DLR01-005-BE-01 | `apps/admin-api/src/controllers/dealer-console/dealer-question-mark.controller.ts` | DealerQuestionMarkController: markHandled, clearHandled, passOn | 10 | TBD-DLR01-06, TBD-DLR01-07, TBD-DLR01-08 (TBD-Future) | new |
| ST-DLR01-005-BE-02 | `apps/admin-api/src/dtos/dealer-console/question-mark.dto.ts` | QuestionMarkDto: rules (question id from the path) | - | TBD-DLR01-06, TBD-DLR01-07, TBD-DLR01-08 (TBD-Future) | new |
| ST-DLR01-005-BE-03 | `libs/reports/src/services/dealer-question-mark.service.ts` | DealerQuestionMarkService: markHandled, clearHandled, passOn | 10 | TBD-DLR01-06, TBD-DLR01-07, TBD-DLR01-08 (TBD-Future) | new |
| ST-DLR01-005-BE-04 | `libs/reports/src/ports/review-item.port.ts` | ReviewItemPort: addDealerReference | - | TBD-DLR01-08 (TBD-Future) | new |
| ST-DLR01-005-BE-05 | `libs/reports/src/ports/review-item.fakes.ts` | InMemoryReviewItem: seed, addDealerReference | - | TBD-DLR01-08 (TBD-Future) | new |
| ST-DLR01-005-BE-06 | `libs/reports/src/models/dealer-question-mark.model.ts` | DealerQuestionMarkModel: (table dealer_question_mark, extends BaseModel) | 10 | TBD-DLR01-06, TBD-DLR01-07, TBD-DLR01-08 (TBD-Future) | new |
| ST-DLR01-005-BE-07 | `libs/reports/src/repositories/dealer-question-mark/` | QuestionMarkRepository: marksOf, set, clear, findPassOn | 10 | TBD-DLR01-06, TBD-DLR01-07, TBD-DLR01-08 (TBD-Future) | new |
| ST-DLR01-005-BE-08 | `libs/reports/src/errors/question-not-found.exception.ts` | QuestionNotFoundException: toBody | - | TBD-DLR01-06, TBD-DLR01-07, TBD-DLR01-08 (TBD-Future) | new |
| ST-DLR01-005-BE-09 | `migrations/20261231_create_dealer_question_mark.ts` | CreateDealerQuestionMarkMigration: up, down | 10 | TBD-DLR01-06, TBD-DLR01-07, TBD-DLR01-08 (TBD-Future) | new |
| ST-DLR01-005-BE-10 | `tests/api/question-mark-repeat.spec.ts` | QuestionMarkRepeatSpec: assertRepeatNoSecondEffect, assertOtherDealerNotFound | 10 | TBD-DLR01-06, TBD-DLR01-07, TBD-DLR01-08 (TBD-Future) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| DealerQuestionMarkService.markHandled | 1 DealerScope.requireDealer. 2 Find the question for the session's dealer through UnansweredQuestionReaderPort; not found or another dealer's: QuestionNotFoundException (404). **3 QuestionMarkRepository.set with staff member and time; a repeat finds the mark and changes nothing (unique on question, dealer and kind; the Idempotency-Key makes a repeated request return the first result).** 4 DealerConsoleAudit.record('handled mark'). | DealerScope.requireDealer, UnansweredQuestionReaderPort.forDealer, QuestionMarkRepository.set, DealerConsoleAudit.record |
| DealerQuestionMarkService.clearHandled | Same checks; remove the handled mark; a repeat has no second effect. | QuestionMarkRepository.clear |
| DealerQuestionMarkService.passOn | 1 Same checks. 2 QuestionMarkRepository.findPassOn: already passed on for this period, return the first result. **3 In one transaction (TransactionHelper.run): set the pass-on mark and ReviewItemPort.addDealerReference (the single item for this question and period gets the dealer reference only, no personal detail).** 4 Audit. The content owner sees the dealer count ({blue}P-7{/blue}). | ReviewItemPort.addDealerReference, QuestionMarkRepository.set, TransactionHelper.run |

Platform classes called by this slice (calls, not redesigned):

| Platform class | Methods | Used for criteria |
|---|---|---|
| IdempotencyInterceptor | intercept | 10; PUT, DELETE and POST carry Idempotency-Key |
| RequirePermission | forRoute | dealer.console.questions |
| TransactionHelper | run | 10; mark and review item together |

Classes of other epics that this slice calls (cited, not written here):

| Class | Owner | Stand-in until it exists | Why |
|---|---|---|---|
| Content review item and its operations API-CNT-22 to 24 | LLD-EPIC-CNT-03 (UnansweredReviewService.resolve and flag, ST-CNT03-004-BE-01; UnansweredActionController, API-CNT-23 and 24, ST-CNT03-005-BE-04) | InMemoryReviewItem (test double) | The item and the pass-on mark are the platform's own write (TBD-Future); the content owner resolves with the existing operations |

### Slice 6: Platform computes the monthly safety score of each dealer (US-DLR01-006)

Story: Platform computes the monthly safety score of each dealer (size High). Criteria served: 11 (AC-SEC-DLR01-X-nn). Phase: later phase (designed now behind ports; built when the later-phase scope is released).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-DLR01-006-BE-01 | `apps/scheduler-job/src/jobs/dealer-score.job.ts` | DealerScoreJob: run | 11 | TBD-DLR01-09 (TBD-Future) | new |
| ST-DLR01-006-BE-02 | `libs/reports/src/services/dealer-score.service.ts` | DealerScoreService: runForTenant, runForMonth | 11 | TBD-DLR01-09 (TBD-Future) | new |
| ST-DLR01-006-BE-03 | `libs/reports/src/policies/score-calculator.policy.ts` | ScoreCalculator: compute, average | - | TBD-DLR01-09 (TBD-Future) | new |
| ST-DLR01-006-BE-04 | `libs/reports/src/ports/dealer-measures-reader.port.ts` | DealerMeasuresReaderPort: measuresForMonth | - | TBD-DLR01-09 (TBD-Future) | new |
| ST-DLR01-006-BE-05 | `libs/reports/src/ports/dealer-measures-reader.fakes.ts` | InMemoryDealerMeasuresReader: seed, measuresForMonth | - | TBD-DLR01-09 (TBD-Future) | new |
| ST-DLR01-006-BE-06 | `libs/reports/src/ports/active-tenant-list.port.ts` | ActiveTenantListPort: list | - | TBD-DLR01-09 (TBD-Future) | new |
| ST-DLR01-006-BE-07 | `libs/reports/src/ports/active-tenant-list.fakes.ts` | InMemoryActiveTenantList: seed, list | - | TBD-DLR01-09 (TBD-Future) | new |
| ST-DLR01-006-BE-08 | `libs/reports/src/models/dealer-score.model.ts` | DealerScoreModel: (table dealer_score, extends BaseModel) | 11 | TBD-DLR01-09, TBD-DLR01-12, TBD-DLR01-13 (TBD-Future) | new |
| ST-DLR01-006-BE-09 | `libs/reports/src/repositories/dealer-score/` | DealerScoreRepository: upsertMonth, findForDealer, listForMonth, averageForMonth, history | 11 | TBD-DLR01-09, TBD-DLR01-12, TBD-DLR01-13 (TBD-Future) | new |
| ST-DLR01-006-BE-10 | `libs/reports/src/errors/formula-not-set.exception.ts` | FormulaNotSetException: toBody | - | TBD-DLR01-09 (TBD-Future) | new |
| ST-DLR01-006-BE-11 | `libs/reports/src/errors/score-run-failed.exception.ts` | ScoreRunFailedException: toBody | 11 | TBD-DLR01-09 (TBD-Future) | new |
| ST-DLR01-006-BE-12 | `migrations/20261231_create_dealer_score.ts` | CreateDealerScoreMigration: up, down | 11 | TBD-DLR01-09, TBD-DLR01-12, TBD-DLR01-13 (TBD-Future) | new |
| ST-DLR01-006-BE-13 | `tests/api/dealer-score-rerun.spec.ts` | DealerScoreRerunSpec: assertRollbackOnFailure, assertNoDealerScoredTwice, assertNoDataDealer | 11 | TBD-DLR01-09 (TBD-Future) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| DealerScoreJob.run | Registered with SchedulerJobs.register (monthly, after the month closes); a short task: for each tenant of ActiveTenantListPort.list call DealerScoreService.runForTenant(month) and stop. A failed run raises the alarm and can be run again. | SchedulerJobs.register (LLD-EPIC-PLT-02), DealerScoreService.runForTenant |
| DealerScoreService.runForMonth | 1 Read the latest ScoreFormulaRepository.latest(tenant); none: FormulaNotSetException (no score; the dealer sees 'not set'). **2 In one TransactionHelper.run per tenant and month: read the measures per active dealer (DealerMeasuresReaderPort), ScoreCalculator.compute, DealerScoreRepository.upsertMonth (one row per dealer and month, unique, tagged with the formula version).** 3 Dealers with no customers are stored as no data; the average of the scored ones is computed on read. 4 A failure rolls the month back (ScoreRunFailedException); a re-run neither leaves a partial score nor scores a dealer twice; a stored month is recomputed only when the formula version changed. 5 Audit. | ScoreFormulaRepository.latest, DealerMeasuresReaderPort, ScoreCalculator.compute, DealerScoreRepository.upsertMonth, TransactionHelper.run, DealerConsoleAudit.record |

Platform classes called by this slice (calls, not redesigned):

| Platform class | Methods | Used for criteria |
|---|---|---|
| SchedulerJobs (LLD-EPIC-PLT-02) | register | monthly job |
| TenantContext | run | tenant of each loop step |
| TransactionHelper | run | 11; one unit per tenant and month |

Classes of other epics that this slice calls (cited, not written here):

| Class | Owner | Stand-in until it exists | Why |
|---|---|---|---|
| Participation counts and assessment results per dealer | LLD-EPIC-CUS-03 (StageProgressService.statesFor, ST-CUS03-002-BE-01) and LLD-EPIC-CUS-06 (ResultService.read, ST-CUS06-006-BE-03); counting rules LLD-EPIC-TEN-03 (DashboardRepository.byDealer, ST-TEN03-001-BE-03) | InMemoryDealerMeasuresReader | Measures used, finished, assessed |
| Active tenant list (libs/tenants) | LLD-EPIC-TNT-01 (TenantRepository.page, ST-TNT01-001-BE-07; it has no list-active method) | InMemoryActiveTenantList (test double) | Tenants to run for |

### Slice 7: Tenant Administrator sets the score formula and reads all scores (US-DLR01-007)

Story: Tenant Administrator sets the score formula and reads all dealers' scores (size Medium). Criteria served: 01, 04 (AC-SEC-DLR01-X-nn). Phase: later phase (designed now behind ports; built when the later-phase scope is released).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-DLR01-007-BE-01 | `apps/admin-api/src/controllers/dealer-console/score-formula.controller.ts` | ScoreFormulaController: get, save | 01 | TBD-DLR01-10, TBD-DLR01-11 (TBD-Future) | new |
| ST-DLR01-007-BE-02 | `apps/admin-api/src/controllers/dealer-console/dealer-scores.controller.ts` | DealerScoresController: list | 01 | TBD-DLR01-12 (TBD-Future) | new |
| ST-DLR01-007-BE-03 | `apps/admin-api/src/dtos/dealer-console/save-score-formula.dto.ts` | SaveScoreFormulaDto: rules (measures, weights) | - | TBD-DLR01-11 (TBD-Future) | new |
| ST-DLR01-007-BE-04 | `apps/admin-api/src/dtos/dealer-console/scores-query.dto.ts` | ScoresQueryDto: rules (month, page) | - | TBD-DLR01-12 (TBD-Future) | new |
| ST-DLR01-007-BE-05 | `apps/admin-api/src/transformer/score-formula.transformer.ts` | ScoreFormulaTransformer: toBody | - | TBD-DLR01-10, TBD-DLR01-11, TBD-DLR01-12 (TBD-Future) | new |
| ST-DLR01-007-BE-06 | `libs/reports/src/services/score-formula-setting.service.ts` | ScoreFormulaSetting: read, save, scoresOfMonth | 01 | TBD-DLR01-10, TBD-DLR01-11, TBD-DLR01-12 (TBD-Future) | new |
| ST-DLR01-007-BE-07 | `libs/reports/src/policies/score-formula.policy.ts` | ScoreFormulaPolicy: assertValid (known measures, weights add to 100) | - | TBD-DLR01-11 (TBD-Future) | new |
| ST-DLR01-007-BE-08 | `libs/reports/src/models/score-formula.model.ts` | ScoreFormulaModel: (table score_formula, extends BaseModel) | - | TBD-DLR01-10, TBD-DLR01-11 (TBD-Future) | new |
| ST-DLR01-007-BE-09 | `libs/reports/src/repositories/score-formula/` | ScoreFormulaRepository: latest, insertVersion | - | TBD-DLR01-10, TBD-DLR01-11 (TBD-Future) | new |
| ST-DLR01-007-BE-10 | `libs/reports/src/errors/weights-invalid.exception.ts` | WeightsInvalidException: toBody | - | TBD-DLR01-11 (TBD-Future) | new |
| ST-DLR01-007-BE-11 | `migrations/20261231_create_score_formula.ts` | CreateScoreFormulaMigration: up, down | - | TBD-DLR01-10, TBD-DLR01-11 (TBD-Future) | new |
| ST-DLR01-007-BE-12 | `tests/api/score-formula.spec.ts` | ScoreFormulaSpec: assertWeightsMustAddTo100, assertDealerRolesRefused, assertNewVersionUsedNextRun | 01, 04 | TBD-DLR01-10, TBD-DLR01-11, TBD-DLR01-12 (TBD-Future) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| ScoreFormulaSetting.save | 1 **Permission dealer.console.formula only for the Tenant Administrator; a Dealer Administrator or Staff member is refused (RouteGuard) and the refusal is written.** 2 ScoreFormulaPolicy.assertValid: only the three measures of the FRD (used, finished, assessed), weights that add up to 100, else WeightsInvalidException (422 with the field). 3 ScoreFormulaRepository.insertVersion (a new version; the platform provider sets no formula). 4 Audit 'formula saved'. The next job run uses it. | ScoreFormulaPolicy.assertValid, ScoreFormulaRepository.insertVersion, DealerConsoleAudit.record |
| ScoreFormulaSetting.scoresOfMonth | Read the stored scores of every dealer for the month and the tenant average (DealerScoreRepository.listForMonth, averageForMonth); no recognition is built ({blue}Q-017, P-4{/blue}). Tenant-wide reports stay on the tenant report routes. | DealerScoreRepository.listForMonth |

Platform classes called by this slice (calls, not redesigned):

| Platform class | Methods | Used for criteria |
|---|---|---|
| IdempotencyInterceptor | intercept | PUT carries Idempotency-Key |
| RequirePermission | forRoute | dealer.console.formula, dealer.console.scores.all |
| RouteGuard | canActivate | refuses other roles |
| StrictValidationPipe | transform | measures and weights |

### Slice 8: Dealer Administrator reads the dealer's performance report (US-DLR01-008)

Story: Dealer Administrator reads the dealer's performance report (size Medium). Criteria served: 02, 03 (AC-SEC-DLR01-X-nn). Phase: later phase (designed now behind ports; built when the later-phase scope is released).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-DLR01-008-BE-01 | `apps/admin-api/src/controllers/dealer-console/dealer-performance.controller.ts` | DealerPerformanceController: get | 02, 03 | TBD-DLR01-13 (TBD-Future) | new |
| ST-DLR01-008-BE-02 | `apps/admin-api/src/dtos/dealer-console/performance-query.dto.ts` | PerformanceQueryDto: rules (month) | - | TBD-DLR01-13 (TBD-Future) | new |
| ST-DLR01-008-BE-03 | `apps/admin-api/src/transformer/dealer-performance.transformer.ts` | DealerPerformanceTransformer: toBody | 03 | TBD-DLR01-13 (TBD-Future) | new |
| ST-DLR01-008-BE-04 | `libs/reports/src/services/dealer-performance-report.service.ts` | DealerPerformanceReport: read | 02, 03 | TBD-DLR01-13 (TBD-Future) | new |
| ST-DLR01-008-BE-05 | `libs/reports/src/policies/score-status.policy.ts` | ScoreStatusPolicy: statusOf (available, in progress, not available, not set) | - | TBD-DLR01-13 (TBD-Future) | new |
| ST-DLR01-008-BE-06 | `tests/api/dealer-performance.spec.ts` | DealerPerformanceSpec: assertOwnDealerOnly, assertAverageHasNoNames, assertStatusWhenNotClosed | 02, 03 | TBD-DLR01-13 (TBD-Future) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| DealerPerformanceReport.read | 1 DealerScope.requireDealer; month defaults to the last closed month ({blue}suggested{/blue}). 2 DealerScoreRepository.findForDealer, history (trend) and averageForMonth: **only the dealer's own rows and the tenant average, which carries no names**. 3 ScoreStatusPolicy.statusOf: a month not closed or not scored returns the status and no number. 4 DealerConsoleAudit.record('score read'). | DealerScope.requireDealer, DealerScoreRepository, ScoreStatusPolicy.statusOf, DealerConsoleAudit.record |

Platform classes called by this slice (calls, not redesigned):

| Platform class | Methods | Used for criteria |
|---|---|---|
| BaseModel | forTenant | own dealer rows |
| RequirePermission | forRoute | dealer.console.performance |
| StrictValidationPipe | transform | month |

### Slice 9: Dealer scope comes from the session on every dealer-console route (US-DLR01-009)

Story: Dealer scope comes from the session on every dealer-console route (size High). Criteria served: 01, 02, 03, 04, 05, 12, 15, 16 (AC-SEC-DLR01-X-nn). Phase: later phase (designed now behind ports; built when the later-phase scope is released).

Reuse, do not rebuild: no new filter or guard is written. The story only adds the dealer-console routes to the shared guard and filter and proves that they apply. Platform class missing, to confirm (point P-4): PLT-01 filters by tenant and unit; this epic needs the unit to be the dealer for dealer users.

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-DLR01-009-BE-01 | `libs/reports/src/services/dealer-scope.service.ts` | DealerScope: fromSession, requireDealer, scopeFor, rolesNow | 02, 05, 12, 15 | none | new |
| ST-DLR01-009-BE-02 | `libs/reports/src/constants/dealer-console-permissions.ts` | DealerConsolePermissions: names (dealer.console.read, export, questions, formula, scores.all, performance) | 01, 04 | none | new |
| ST-DLR01-009-BE-03 | `config/dealer-console-routes.ts` | DealerConsoleRoutes: list (route, roles allowed) | 16 | none | new |
| ST-DLR01-009-BE-04 | `tests/tenancy/dealer-scope.probe.ts` | DealerScopeProbe: crossDealerRead, crossDealerWrite, crossTenantRead | 02, 03, 12 | none | new |
| ST-DLR01-009-BE-05 | `tests/api/dealer-scope.spec.ts` | DealerScopeSpec: assertSessionOnly, assertErrorRefuses, assertSuspendedTenantRefused, assertRoleChangeNextRequest | 05, 12, 15, 16 | none | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| DealerScope.fromSession | **Read tenant, dealer and role from RouteGuard.readCaller (the verified session); a dealer id in the body, query or header is ignored and never read.** | RouteGuard.readCaller, TenantContext.requireTenant |
| DealerScope.requireDealer | **Run inside FailClosedRunner.run: an error in the permission or dealer-scope lookup refuses the request and returns no figure.** A caller without a dealer is refused (AccessDeniedException). | FailClosedRunner.run, AccessDeniedException |
| DealerScope.scopeFor | Return the dealer condition that every repository query of this epic carries, counts and totals included; BaseModel.forTenant adds the tenant and the unit condition and RlsSession.bind applies the row-level policy, so a direct call without the filter returns nothing. | BaseModel.forTenant, RlsSession.bind |
| DealerScope.rolesNow | **PermissionResolver.has(caller, permission) on every request: a changed dealer assignment or a deactivated staff member is effective on the next request.** | PermissionResolver.has |
| DealerConsoleRoutes.list | Names each route, its roles and its permission; the route inventory and the matrix read it. **Tenant Administrator and Content Owner are refused on routes for dealer users unless the list names the role; a suspended or offboarded tenant is refused by TenantOpenGuard with the standard message and the session ends.** | RouteInventory.collect, TenantOpenGuard.canActivate (LLD-EPIC-PLT-02), SessionEnd.end |

Platform classes called by this slice (calls, not redesigned):

| Platform class | Methods | Used for criteria |
|---|---|---|
| BaseModel | forTenant | 02 |
| FailClosedRunner | run | 15 |
| PermissionResolver | has, resolve | 04, 05 |
| RbacMatrix | forEachRestrictedAction | matrix of dealer-console routes |
| RequirePermission | forRoute | 04; names from DealerConsolePermissions |
| RlsSession | bind | 02 |
| RouteGuard | canActivate, readCaller | 04, 12; global; reads the permission of each route |
| SessionEnd | end | 16 |
| TenancyProbe | crossTenantRead | base of the dealer probe |
| TenantContext | requireTenant | 02, 12 |
| TenantOpenGuard (LLD-EPIC-PLT-02) | canActivate | 16 |

### Slice 10: Dealer-console reads, exports and changes are audited and limited (US-DLR01-010)

Story: Dealer-console reads, exports and changes are audited and limited (size Low). Criteria served: 09, 14 (AC-SEC-DLR01-X-nn). Phase: later phase (designed now behind ports; built when the later-phase scope is released).

Reuse, do not rebuild: the story adds the event names of this epic to the shared writer and the limits to the shared limiter.

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-DLR01-010-BE-01 | `libs/reports/src/services/dealer-console-audit.service.ts` | DealerConsoleAudit: record | 14 | none | new |
| ST-DLR01-010-BE-02 | `libs/reports/src/constants/dealer-console-audit-events.ts` | DealerConsoleAuditEvents: names | 14 | none | new |
| ST-DLR01-010-BE-03 | `libs/reports/src/services/dealer-console-limiter.service.ts` | DealerConsoleLimiter: assertPage, assertExport | 09 | none | new |
| ST-DLR01-010-BE-04 | `config/dealer-console-limits.ts` | DealerConsoleLimits: maxPageSize, exportsPerHour | 09 | none | new |
| ST-DLR01-010-BE-05 | `tests/api/dealer-console-audit.spec.ts` | DealerConsoleAuditSpec: assertEveryEventWritten, assertPageLimit, assertExportRateLimit | 09, 14 | none | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| DealerConsoleAudit.record | 1 The event name must be in DealerConsoleAuditEvents.names (dashboard read, coupon list read, export started and downloaded, unanswered list read, handled mark and clear, pass-on, formula saved, score read). 2 Mask personal fields (LogMasker.mask). **3 AuditWriter.record in the caller's transaction; a failed entry rolls a changing action back (AuditWriteFailedException) and the chain makes a past entry impossible to change or remove unnoticed (AuditChainVerifier).** | AuditWriter.record, LogMasker.mask, AuditChainVerifier.verify |
| DealerConsoleLimiter.assertPage | **RequestLimitsPolicy.assertWithin(pageSize) against DealerConsoleLimits.maxPageSize before any read: more rows than the limit is refused or limited with a clear message.** | RequestLimitsPolicy.assertWithin |
| DealerConsoleLimiter.assertExport | RateLimiter.hit(dealer key, export rule of DealerConsoleLimits); over the limit: RateLimitedException (429, clear message). | RateLimiter.hit |

Platform classes called by this slice (calls, not redesigned):

| Platform class | Methods | Used for criteria |
|---|---|---|
| AuditChainVerifier | verify | 14 |
| AuditWriter | record | 14 |
| RateLimitedException | toBody | 429 on the export |
| RateLimiter | hit | 09 |
| RequestLimitsPolicy | assertWithin | 09 |

### Slice 11: Dealer isolation test pack (US-DLR01-011)

Story: Dealer isolation test pack (size -). Criteria served: 02, 03, 04 (AC-SEC-DLR01-X-nn). Phase: later phase (designed now behind ports; built when the later-phase scope is released).

Test-pack story: no build hours. It is the proof of the shared dealer filter for this epic; the filter itself is slice 9.

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-DLR01-011-BE-01 | `tests/rbac/dealer-console-restricted-actions.ts` | DealerConsoleRestrictedActions: list (route, roles allowed, roles refused) | 02, 03, 04 | none | new |
| ST-DLR01-011-BE-02 | `tests/rbac/dealer-isolation.spec.ts` | DealerIsolationSpec: runMatrix, crossDealer, crossTenant, dealerFiguresAddUp | 02, 03, 04 | none | new |
| ST-DLR01-011-BE-03 | `libs/reports/src/ports/tenant-totals-reader.port.ts` | TenantTotalsReaderPort: totalsForPeriod | - | none | new |
| ST-DLR01-011-BE-04 | `libs/reports/src/ports/tenant-totals-reader.fakes.ts` | InMemoryTenantTotalsReader: seed, totalsForPeriod | - | none | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| DealerIsolationSpec.runMatrix | Build the matrix of routes by roles from DealerConsoleRestrictedActions and DealerConsoleRoutes; RbacMatrix.forEachRestrictedAction calls each cell and expects the standard refusal; then the cross-dealer and cross-tenant id cases (DealerScopeProbe). | RbacMatrix.forEachRestrictedAction, DealerScopeProbe |
| DealerIsolationSpec.dealerFiguresAddUp | Seed two dealers; the sum of the dealers' dashboard figures equals the tenant totals read through TenantTotalsReaderPort for the same period. | DealerDashboardQuery.read, TenantTotalsReaderPort.totalsForPeriod |

Platform classes called by this slice (calls, not redesigned):

| Platform class | Methods | Used for criteria |
|---|---|---|
| RbacMatrix | forEachRestrictedAction | matrix of routes by roles |
| RouteInventory | assertGuardedOrPublic | every route of the epic is guarded |
| TenancyProbe | crossTenantRead | cross-tenant cases |

Classes of other epics that this slice calls (cited, not written here):

| Class | Owner | Stand-in until it exists | Why |
|---|---|---|---|
| Tenant-wide results and totals | LLD-EPIC-TEN-03 (DashboardQuery.forPeriod, ST-TEN03-001-BE-07) | InMemoryTenantTotalsReader (test double) | The totals the dealer figures must add up to |

## 7. Contract ownership

| Contract | Owner story | Use in this epic |
|---|---|---|
| TBD-DLR01-01 dashboard | US-DLR01-001 | DealerDashboardController (slice 1) |
| TBD-DLR01-02 coupon list | US-DLR01-002 | DealerCouponController (slice 2) |
| TBD-DLR01-03, 04 coupon export (start, status) | US-DLR01-003 | DealerCouponExportController (slice 3) |
| TBD-DLR01-05 unanswered list | US-DLR01-004 | DealerUnansweredController (slice 4) |
| TBD-DLR01-06, 07, 08 handled mark, clear, pass-on | US-DLR01-005 | DealerQuestionMarkController (slice 5) |
| TBD-DLR01-09 monthly score job (internal) | US-DLR01-006 | DealerScoreJob (slice 6) |
| TBD-DLR01-10, 11, 12 formula (get, save), scores of all dealers | US-DLR01-007 | ScoreFormulaController, DealerScoresController (slice 7) |
| TBD-DLR01-13 dealer performance | US-DLR01-008 | DealerPerformanceController (slice 8) |
| Tenant-wide reports API-RES-01 to 08, content review API-CNT-22 to 24 | Other epics (tenant reports, content) | Not touched; used only through ports (slices 1, 4, 5) |
| Standard error body, Idempotency-Key header | Contract files, LLD-EPIC-PLT-01 | Used as they are; error codes other than VALIDATION_FAILED are suggested names |

## 7a. Security controls (OWASP control table)

One row per control, grouped under A01 to A10. All 16 security criteria of the epic are here, each once (a criterion used by several stories is placed in one slice; the others serve it in their own slice). A05, A06, A07, A08 and A10 do not apply and are shown as N/A with the reason. Every control is `Reuse` except the spreadsheet cell writer, which the platform does not give.

| Code | Control (plain words) | Story or contract | Class.method | Sub-task | Epic criterion | Reuse or new |
|---|---|---|---|---|---|---|
| A01 | It is refused and a security-log entry is written; Dealer Staff cannot read the coupon list, score or formula | US-DLR01-002 | DealerCouponController.list | ST-DLR01-002-BE-01 | AC-SEC-DLR01-X-01 | Reuse RequirePermission, RouteGuard, AuditWriter (LLD-EPIC-PLT-01) |
| A01 | The record is not returned or changed | US-DLR01-008 | DealerScope.scopeFor | ST-DLR01-009-BE-01 | AC-SEC-DLR01-X-02 | Reuse BaseModel, RlsSession, TenantContext (LLD-EPIC-PLT-01) |
| A01 | The dealer filter is applied in the data layer on every query, including counts and totals; a direct call without the filter returns nothing | US-DLR01-002 | DealerCouponReport.list | ST-DLR01-002-BE-04 | AC-SEC-DLR01-X-03 | Reuse BaseModel, RlsSession (LLD-EPIC-PLT-01) |
| A01 | They are refused unless the contract names that role for the route; tenant-wide reports stay on the tenant report routes | US-DLR01-007 | DealerConsolePermissions.names | ST-DLR01-009-BE-02 | AC-SEC-DLR01-X-04 | Reuse RequirePermission, RouteGuard, PermissionResolver (LLD-EPIC-PLT-01) |
| A01 | The new rights apply | US-DLR01-009 | DealerScope.rolesNow | ST-DLR01-009-BE-01 | AC-SEC-DLR01-X-05 | Reuse PermissionResolver (LLD-EPIC-PLT-01) |
| A01 | It comes from the signed session only; a different id in the body, query or header does not change the scope | US-DLR01-009 | DealerScope.fromSession | ST-DLR01-009-BE-01 | AC-SEC-DLR01-X-12 | Reuse RouteGuard, TenantContext (LLD-EPIC-PLT-01) |
| A01 | The call is refused with the standard message and the session ends | US-DLR01-009 | DealerConsoleRoutes.list | ST-DLR01-009-BE-03 | AC-SEC-DLR01-X-16 | Reuse TenantOpenGuard (LLD-EPIC-PLT-02); SessionEnd (LLD-EPIC-PLT-01) |
| A02 | It carries no phone number, e-mail, vehicle or other personal data beyond the customer name; the same holds in logs | US-DLR01-001 | DealerDashboardTransformer.toBody | ST-DLR01-001-BE-03 | AC-SEC-DLR01-X-06 | Reuse ResponseMapper, LogMasker, MaskedLogger (LLD-EPIC-PLT-01) |
| A03 | Cells starting with =, +, - or @ are written as text, and the file address works only for the requesting dealer's user, expires after a short time, and is not valid for another file | US-DLR01-003 | CsvCellEncoder.safe | ST-DLR01-003-BE-06 | AC-SEC-DLR01-X-07 | New: no platform class writes spreadsheet cells as text; request: add `CsvCellEncoder` to the platform register (libs/common) |
| A03 | It is refused with the field named | US-DLR01-001 | DashboardQueryDto.rules | ST-DLR01-001-BE-02 | AC-SEC-DLR01-X-08 | Reuse StrictValidationPipe (LLD-EPIC-PLT-01) |
| A03 | It is shown as plain text and any markup or script in it does not run | US-DLR01-004 | UnansweredQuestionTransformer.toBody | ST-DLR01-004-BE-03 | AC-SEC-DLR01-X-13 | Reuse OutputEncoder (LLD-EPIC-PLT-01) |
| A04 | It is refused or limited with a clear message | US-DLR01-002 | DealerConsoleLimiter.assertPage | ST-DLR01-010-BE-03 | AC-SEC-DLR01-X-09 | Reuse RequestLimitsPolicy, RateLimiter (LLD-EPIC-PLT-01) |
| A04 | It has no second effect | US-DLR01-005 | DealerQuestionMarkService.markHandled | ST-DLR01-005-BE-03 | AC-SEC-DLR01-X-10 | Reuse IdempotencyInterceptor, TransactionHelper (LLD-EPIC-PLT-01) |
| A04 | No dealer is left with a partial score and no dealer is scored twice | US-DLR01-006 | DealerScoreService.runForMonth | ST-DLR01-006-BE-02 | AC-SEC-DLR01-X-11 | Reuse TransactionHelper (LLD-EPIC-PLT-01) |
| A04 | It is refused (safe on error) and no figure is returned | US-DLR01-009 | DealerScope.requireDealer | ST-DLR01-009-BE-01 | AC-SEC-DLR01-X-15 | Reuse FailClosedRunner (LLD-EPIC-PLT-01) |
| A05 | Settings and defaults | none | N/A | none | none | Not applicable: no new setting, header or error detail is introduced; headers, the standard error body and production settings come from the platform (LLD-EPIC-PLT-01 slices 3, 11 and 14) |
| A06 | Libraries and their versions | none | N/A | none | none | Not applicable: no library is added by this epic; the platform dependency rules of LLD-EPIC-PLT-01 slice 15 apply |
| A07 | Sign-in, session, passwords | none | N/A | none | none | Not applicable: no sign-in, session or password is built here; sessions and roles are read from the platform session (LLD-EPIC-PLT-01 slice 10) |
| A08 | Integrity of files, updates and data in transit | none | N/A | none | none | Not applicable: the export file is only written and never read back as input, and no update or outside data is accepted; storage and queue integrity come from FileStore (LLD-EPIC-PLT-01) and MessageEnvelope (LLD-EPIC-PLT-02) |
| A09 | The audit log records it; an entry cannot be changed or removed unnoticed | US-DLR01-010 | DealerConsoleAudit.record | ST-DLR01-010-BE-01 | AC-SEC-DLR01-X-14 | Reuse AuditWriter, AuditChainVerifier (LLD-EPIC-PLT-01) |
| A10 | Calls to other addresses on a user's behalf | none | N/A | none | none | Not applicable: this epic makes no call to an address on a user's behalf; the dealer console only reads stored data |

The Class.method of a row is the class of this epic that calls the platform class; the platform classes are listed in section 3.4 and in the 'Platform classes called' table of each slice. Criteria used by more than one story: 01 (2, 7, 9), 02 (8, 9, 11), 03 (2, 8, 9, 11), 04 (7, 11), 06 (1, 4), 09 (2, 3, 10), 13 (4 only).

## 8. Integration and Dependencies

### 8.1 What this epic needs from others

| Need | Status | Where used | How reached | Stand-in until it exists |
|---|---|---|---|---|
| Counting rules and tenant totals of the tenant reports | LLD-EPIC-TEN-03 written (DashboardRepository ST-TEN03-001-BE-03, DashboardQuery ST-TEN03-001-BE-07); no dealer-grouped counting class shared with DLR-01 yet (TBD-Future) | Slices 1, 11 | `DealerParticipationReaderPort`, `TenantTotalsReaderPort` | `InMemoryDealerParticipationReader`, `InMemoryTenantTotalsReader` |
| Progress, assessment, sign-in records and the dealer link | LLD-EPIC-CUS-03 (ST-CUS03-002-BE-01), LLD-EPIC-CUS-06 (ST-CUS06-006-BE-03) and LLD-EPIC-TEN-02 (ST-TEN02-004-BE-01) written; no dealer-grouped read in them (TBD-Future) | Slices 1, 6 | `DealerParticipationReaderPort`, `DealerMeasuresReaderPort` | in-memory readers |
| Coupons and redemptions | Written in LLD-EPIC-RWD-01 (operations TBD-Future) | Slices 2, 3 | `DealerCouponSourcePort` over `CouponRepository.listForDealer` and `RedemptionRepository.findByCoupon` | `InMemoryDealerCouponSource` |
| Unanswered-question records and content review item | LLD-EPIC-CNT-03 written (UnansweredReviewService, ST-CNT03-004-BE-01); the pass-on mark stays TBD-Future | Slices 4, 5 | `UnansweredQuestionReaderPort`, `ReviewItemPort` | in-memory readers |
| Staff names | LLD-EPIC-STF-01 written (StaffUserRepository.findById, ST-STF01-001-BE-11) | Slice 2 | `StaffNameReaderPort` | `InMemoryStaffNameReader` |
| Active tenant list | LLD-EPIC-TNT-01 written (TenantRepository.page, ST-TNT01-001-BE-07); list-active method TBD-Future | Slice 6 | `ActiveTenantListPort` | `InMemoryActiveTenantList` |
| File address rules | LLD-EPIC-CNT-01 written (API-FIL-03, ST-CNT01-005-BE-15) | Slice 3 | `FileStore.get` of the platform | none needed |
| Queue, job status, scheduler, tenant guard | Confirmed in LLD-EPIC-PLT-02 | Slices 3, 6, 9 | Section 3.4 | none needed |
| Dealer meaning of the PLT-01 unit | Open (point P-4) | Slices 2, 8, 9 | `BaseModel.forTenant`, `RlsSession.bind` | tests set the unit directly |

### 8.2 What other epics need from this one

Nothing in the code of another epic calls this epic. The dealer screens (phase 2) call the controllers; the tenant reports epic may reuse `ReportPeriodPolicy` and `FunnelPolicy`. {blue}`DealerScope` and `DealerConsoleAudit` are written for this epic only; other dealer-scoped epics keep using the platform guard directly.{/blue}

### 8.3 Risks

| Risk | Effect | Answer |
|---|---|---|
| The coupon source (rewards) is later phase and TBD-Future | Slices 2 and 3 cannot show real data | Stand-in `InMemoryDealerCouponSource`; the port matches `CouponRepository.listForDealer` |
| Counting rules of the tenant reports are written (LLD-EPIC-TEN-03) but not yet shared with the dealer figures | Dealer figures may not add up to tenant totals | Slice 11 sum check; one shared counting class in the tenant reports epic |
| The PLT-01 filter is described by tenant and unit | Dealer isolation may rely on an assumption | Point P-4; probe in slice 9 proves it |
| Export of 50,000 rows is large for a request | Slow answer | Always a job (rule B16); row limit in `DealerExportSettings` |

## 9. Build order

By dependency, not by story number (sprint allocation comes at sprint planning).

| Step | What | Slices | Needs |
|---|---|---|---|
| 1 | Dealer scope, permissions, audit and limits | 9, 10 | PLT-01 guards and filter |
| 2 | Dashboard, coupon list with ports and stand-ins | 1, 2 | step 1 |
| 3 | Unanswered list and marks | 4, 5 | step 1 |
| 4 | Export job | 3 | step 2; PLT-02 queue and job status; `CsvCellEncoder` |
| 5 | Formula, score job, performance report | 7, 6, 8 | step 1; PLT-02 scheduler |
| 6 | Isolation pack | 11 | all routes exist |

## 10. Test plan summary

Counted from the stories: 11 stories, 65 acceptance criteria (16 security criteria). The security tests (S) come one per criterion from section 7a; the pack of slice 11 is the evidence of the dealer-isolation criteria.

| Type | Tool | Count | Where the result goes |
|---|---|---|---|
| Unit (J) | Vitest, `*.spec.ts` beside the class | 94 files (one per class with logic) | test results folder of the module |
| API (P) | Vitest with supertest, `backend/tests/api` | 12 routes of the 13 contracts (the monthly job is tested through the service); one spec per slice | same |
| Contract (C) | contract test of the API rules | 0 now (no contract file); 12 when the contract round adds the operations | same |
| Security (S) | tests of section 7a, `tests/rbac`, `tests/tenancy` | 16 (one per criterion) | same |
| End-to-end (E) | Playwright | 0 here (no screen) | - |
| UX | none | 0 (no screen; the phase 2 screens add them) | - |
| Workflow (WF-) and integration (IT-) journeys | owning epics | WF: dealer reads dashboard, exports coupons; IT: score month with a failed run (slices 1, 3, 6) | - |

The dedicated OWASP (O), negative-case (N) and performance (F) suites are listed by name once their skills exist: {blue}O: the 16 criteria; N: one per refusal row of the steps tables; F: export of 50,000 rows{/blue}.

## 11. Open points

{blue}Each point has a suggested answer; none is confirmed.{/blue}

| # | Point | Suggested answer |
|---|---|---|
| P-1 | 'Issued' is not a state; the epic's sample adds to 38 | Show Issued as the total of Valid, Redeemed and Expired (as the story says) |
| P-2 | Which dealer a customer counts for when entering through two dealers | The dealer of first entry (as the story suggests) |
| P-3 | Recent activity shows names only, whatever the dealer size | Accept; the tenant may later hide names |
| P-4 | PLT-01 filters by tenant and unit; is the unit the dealer? | Yes for dealer users; `BaseModel` declares the unit column of a model (`dealer_id`). Owner of PLT-01 confirms |
| P-5 | `CsvCellEncoder` is missing in the platform register | Add to the PLT-01 register (libs/common, method `safe`) |
| P-6 | Unanswered text masked by the platform before storing or showing | Show-time masking in `QuestionTextMasker`; storage masking is the chat side's call |
| P-7 | Pass-on adds a dealer reference to one item per question and period | As the story says; the content owner sees the dealer count |
| P-8 | Export format and size | CSV, Dealer Administrator only, 50,000 rows |
| P-9 | Score measures and weights; recognition | Three measures of the FRD with weights set by the tenant; no recognition (Q-017) |

## 12. Version history

| Version | Date | Change |
|---|---|---|
| 0.1 | 29 Dec 2026 | First draft (pass 1) |
| 0.1 rev. S20.1 | 29 Dec 2026 | Section 3a "Libraries from the HLD" and database items added |
