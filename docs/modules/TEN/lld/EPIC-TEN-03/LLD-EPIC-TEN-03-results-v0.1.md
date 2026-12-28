# LLD · EPIC-TEN-03 Results: dashboard, customers, certificates, exports and reports

**Version 0.1** · 29 Dec 2026 · Draft for review · Pass 1 (design only; pseudo-code comes after acceptance)  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose, scope, status

This is the Low-Level Design of **EPIC-TEN-03**. It designs the **dashboard figures**, the **customer list and record with the mobile number masked**, the **certificate register and revoke**, the **customer and certificate export**, the **programme reports against targets** and the **WhatsApp progress summaries** (later phase) (phase 1, back end), and the **three console pages TEN-26, TEN-36 and TEN-37** (phase 2, front end). The platform security classes are **reused** from LLD-EPIC-PLT-01 and are not designed again; section 3.4 lists the ones this epic calls.

| Item | Value |
|---|---|
| Stories | 10 (TEN-03 stories 001 to 010): 7 back end or integration (phase 1), 3 front end (phase 2) |
| Epic criteria | 27 (security acceptance criteria AC-SEC-TEN03-...), all placed in section 7a and in a slice |
| Contracts owned | 7 (API-RES-01 to API-RES-05, API-RES-07, API-RES-08); API-RES-06 (usage and limits) belongs to EPIC-TNT-02 |
| Screens | 3 pages (TEN-26 dashboard, three states; TEN-36 customers and progress, four states; TEN-37 certificates register, four states), phase 2 |
| Sources read | The epic and its stories; the platform security LLD (EPIC-PLT-01, the reuse register); the project structure v0.6; the back-end and front-end scaffold; the HLD; the contract file; the high-fidelity pages named in the stories |
| Status | Draft v0.1 for review |

**Documents that do not exist yet.** There is **no coding and documentation standard** and **no foundation data model** in this project (those steps were deferred). So: (1) the limits of this LLD are taken from the skill, **250 lines per class and 30 lines per method**; (2) trace tags and class blocks follow the skill; (3) the data this epic needs is listed in section 5, marked {blue}Suggested - to confirm{/blue}, and moves into the foundation data model when that step is done.

**Paths.** Back-end paths start at `source-code/backend`, front-end paths at `source-code/frontend`; `docs/` is at the repository root. In the tables the first part is left out only where the column says so.

## 2. Approach in plain words

- **Reuse first.** Guards, validation, audit, idempotency, status table, file store, signed address and output encoding come from the platform register of LLD-EPIC-PLT-01. This epic writes only the report rules.
- **A reports library that only reads.** The structure puts the tenant results in a library `reports` (read-only repositories, domain layer above certificates). Its repositories use Knex directly for grouped counts (rule B5, complex report query); they never write, except the export job row.
- **Counts and names, never a number.** The dashboard returns counts and dealer names only. A customer record carries the mobile number masked on the server (`MobileMasker.forDisplay` of LLD-EPIC-CUS-01); the full number is never returned, logged or exported.
- **Slow work is a job.** The export is built in `apps/background-worker` through the outbox (rule B16); the page asks for the state and receives a short-lived signed address.
- **The certificate keeps its signature.** Revoking changes the status and the reason only; the signed document is untouched (`DocumentSigner.verify` still passes), and the public check page of the certificate epic shows the status.
- **Assume, never block.** The certificate table, the awareness and reward figures, the agreed targets, the WhatsApp connector and the assistant answer shares are reached through ports with stand-ins (section 8). Programme reports and the WhatsApp summaries have no operation in the contract (TBD-Future) and no operation is invented.
- **Admin screens are phase 2.** Front-end slices carry the mark (phase 2); back-end slices are phase 1.

## 3. Reuse and change register

### 3.1 What exists in the source today

| Item | What is there | Action | Why |
|---|---|---|---|
| backend/libs/reports | Not in the scaffold (listed in structure v0.6 as a later library; LLD-EPIC-PLT-02 adds the folder with `new_item.py`) | Add (shared with PLT-02), extend | Home of the dashboard, customer report, export and programme report classes of this epic |
| backend/libs/certificates | `src/index.ts` and `src/module.ts` only (empty) | Keep, extend | Certificate register and revoke classes (the issue classes belong to the certificate epic) |
| backend/libs/queues | Empty module | Extend | One message contract for the export job |
| backend/apps/admin-api | `main.ts`, `module.ts` empty; folders with `.gitkeep` | Keep, extend | New `controllers/reports/`, files in `dtos/reports/` and `transformer/` |
| backend/apps/background-worker | `main.ts`, `module.ts`, `services/.gitkeep` | Keep, extend | New `processors/export-job.processor.ts` |
| backend/migrations | Only `.gitkeep` | Extend | Two migrations: export job, summary log; one change to the certificate table (owner: certificate epic) |
| backend/tests/api, rbac, tenancy, e2e | Only `.gitkeep` | Extend | Entries for this epic's routes and tables |
| frontend/src/features/dashboard | `components hooks schemas services types` folders and `index.ts` (empty) | Keep, extend | The dashboard page (TEN-26) |
| frontend/src/features/reports | Same empty anatomy | Keep, extend | Customers and certificates pages (TEN-36, TEN-37) and the export menu |
| frontend/src/constants/addressMap.ts | Exists | Extend | Three lines: `/results`, `/results/customers`, `/results/certificates` (rule F18) |
| frontend/src/app | Only the generator root page and layout | Extend | Three route files under `(console)/results/` |

### 3.2 Platform and domain

**Domain** (this epic): the figures and their rules, the customer and certificate registers, the revoke rule, the export file, the reports and the summary audience. **Platform** (reused): access guard, tenant filter, validation, audit, idempotency, status table, file store, signed address, signing check, outside-call client, output encoding. No new platform-style control is written: the spreadsheet-cell rule is `CsvCellEncoder.safe` of LLD-EPIC-DLR-01 (point P-8).

### 3.3 Story hint and class name

The stories name classes and libraries in their hints. Where this LLD uses another name or folder, the table says why. Nothing else changes.

| Story hint | Class or folder in this LLD | Reason |
|---|---|---|
| libs/reporting (DashboardQuery, GroupComparison, CustomerReportQuery, ProgrammeReportBuilder) | libs/reports | The structure v0.6 names the library `reports` (read-only repositories); there is no `reporting` library |
| CertificateRegisterService (libs/certificates), both stories 003 and 004 | CertificateRegisterService (list) and CertificateRevokeService (revoke) in `libs/certificates` | One class per job keeps each class small; the certificate library is where the certificate lives |
| ExportJob (apps/background-worker) | ExportJobProcessor (`processors/export-job.processor.ts`) | A job runner is a `.processor.ts` (rule B11) |
| SummaryMessageService (libs/messaging) | SummaryMessageService in `libs/reports` | It needs the consent record (identity) and the connector call (integrations); `messaging` is a technical library below them (rule B3) |
| ResultsPages (frontend features/results) | DashboardPage in `features/dashboard`; CustomersPage and CertificatesPage in `features/reports` | The structure has no `results` feature (rule F17: features by FRD module) |
| Dashboard of EPIC-TEN-02 `DealerService` data | DealerRepository.findPage and DealerGroupPolicy.groupsOf of LLD-EPIC-TEN-02 | Cited, not rewritten |

### 3.4 Platform classes this epic reuses (not redesigned)

All of these are built by EPIC-PLT-01 (LLD-EPIC-PLT-01, section 3 register). Names and methods are those of the register.

| Platform class | Method used | Used by (this LLD) | Purpose here |
|---|---|---|---|
| RouteGuard | canActivate | DashboardController, CustomerReportController, CertificateRegisterController, CertificateRevokeController, ExportController | Role check on every results operation (Tenant Administrator only) |
| RequirePermission | forRoute | All five controllers | Permission name on each route |
| RateLimitGuard | canActivate | DashboardController.read (`@RateLimit`) | Limit above which the standard 429 is returned |
| TenantContext | requireTenant | DashboardQuery, CustomerReportQuery, CertificateRegisterService, ExportService, SummaryMessageService | Tenant always from the signed token |
| BaseModel | forTenant | All read-only report repositories, ReportExportJobRepository, SummaryMessageLogRepository | Tenant filter on every read |
| TenantPolicyBuilder | apply | CreateReportExportJobMigration, CreateSummaryMessageLogMigration | Row-level policy on each new table |
| StrictValidationPipe | transform | The DTOs of stories 001 to 005 | Unknown fields refused, plain-text rule for search and reason |
| SortFilterWhitelist | assertFilter | DashboardPeriodPolicy, CustomerReportQuery, CertificateRegisterService | Only the listed periods, groups, cities, stages and statuses |
| SearchTerm | toLikePattern | CustomerReportRepository, CertificateStorePort adapter | Search text as plain text, wildcards escaped |
| RequestLimitsPolicy | assertWithin | CustomerReportQuery.list, CertificateRegisterService.list | Page size at most 100 |
| ResponseMapper | map | DashboardTransformer, CustomerReportTransformer, CertificateRegisterTransformer | Only the fields of the contract leave the server |
| LogMasker | mask | CustomerReportQuery, ExportJobProcessor | No mobile number or personal field in a log line |
| MaskedLogger | log | All services of this epic | The only logger used |
| NoStoreInterceptor | intercept | CustomerReportController (`@NoStore`) | Customer list and record carry the no-store header |
| AuditInterceptor | intercept | CustomerReportController.record (`@Audited('customer.record.open')`) | Entry for opening a customer record |
| AuditWriter | record | CertificateRevokeService.revoke, ExportService.start, ExportService.read, SummaryMessageService.run | Who, what, when and result for each action |
| IdempotencyInterceptor | intercept | CertificateRevokeController, ExportController | A repeated key returns the first answer, no second revoke or export |
| StatusTransitionPolicy | assertAllowed | CertificateRevokeService.revoke | Valid to Revoked only |
| TransitionTable | (interface) | CertificateStatusTransitions | Declares the one allowed step as data |
| IllegalTransitionException | (409) | CertificateRevokeService.revoke | 409 when the certificate is already Revoked |
| DocumentSigner | verify | CertificateRevokeService.revoke (test of the unchanged signature) | The signature still verifies after a revoke |
| TransactionHelper | run | CertificateRevokeService.revoke, ExportService.start | Status, reason and audit entry in one transaction; job row and queue entry together |
| ActionFailedException | (standard error) | CertificateRevokeService.revoke | Standard error after rollback |
| OutboxWriter | add | ExportService.start | Queues the export job in the same transaction as the job row |
| OutboxDispatcher | dispatch | ExportJobProcessor | Calls the handler once per entry |
| FileStore | put | ExportJobProcessor | Stores the file outside the web path |
| FileStore | get | ExportJobProcessor, ExportService.read | Reads the stored file reference |
| DownloadPermissionGuard | canActivate | ExportService.read (through the signed address of LLD-EPIC-CNT-01) | An expired address or one of another tenant is refused |
| OutsideCallClient | call | SummaryMessageService.send (through ConnectorCallService of LLD-EPIC-INT-02) | Time limit, retries that stop, circuit breaker |
| AccessDeniedException | (403 standard error) | Report repositories (record outside the tenant) | Record-level refusal answered as not found |
| ValidationFailedException | (422 | RevokeReasonPolicy, DashboardPeriodPolicy | 422 with the field named |
| SecurityEventEmitter | emit | CustomerReportQuery, CertificateRevokeService | Counts a refused cross-tenant attempt |
| OutputEncoder | render | CustomersTable, CertificatesTable, CustomerRecordPanel, RevokeCertificateDialog | Names, serial numbers and reasons shown as text |
| RouteInventory | assertGuardedOrPublic | ReportsRouteEntries | Every results route is on the guarded list |
| RbacMatrix | forEachRestrictedAction | ReportsRbacEntries | Direct call of each action by every other role |
| TenancyProbe | crossTenantRead | ReportsProbeEntries | Tenant A reads a customer, certificate or export of tenant B: nothing returned |

### 3.5 Classes of this epic that other epics call (epic register)

| Class | Folder | Methods | How another epic uses it | Action | Sub-task |
|---|---|---|---|---|---|
| DashboardPeriodPolicy | `backend/libs/reports/src/policies/` | resolve, assertFilters | The programme reports call resolve(period) so that every report cuts the period the same way. | epic-specific | ST-TEN03-001-BE-02 |
| AssistantAnswerSharePort | `backend/libs/reports/src/ports/` | shares | {blue}Suggested shape.{/blue} Implemented by the assistant knowledge library: counts of approved, language-model and not-answered answers for a period. | epic-specific | ST-TEN03-001-BE-04 |
| GroupComparison | `backend/libs/reports/src/services/` | compare | Programme reports call compare(figures) for the pilot against control difference. | epic-specific | ST-TEN03-001-BE-06 |
| CustomerReportQuery | `backend/libs/reports/src/services/` | list, record | The export builder reads the same filtered rows through list so that the file matches the page. | epic-specific | ST-TEN03-002-BE-03 |
| CertificateStorePort | `backend/libs/certificates/src/ports/` | findPage, findOne, countByStatus, markRevoked | Implemented by `CertificateStoreAdapter` (LLD-EPIC-CUS-07, ST-CUS07-001-BE-07) over the certificate repository; the register and revoke classes use only this port. | epic-specific | ST-TEN03-003-BE-01 |
| AddCertificateRevokeColumnsMigration | `backend/migrations/` | up, down | {blue}Alters the certificate table of EPIC-CUS-07: run after it.{/blue} | epic-specific | ST-TEN03-004-BE-01 |
| CertificateRevokeService | `backend/libs/certificates/src/services/` | revoke | The public check page of the certificate epic reads the status; a revoke never changes the signed document. | epic-specific | ST-TEN03-004-BE-04 |
| ExportMessage | `backend/libs/queues/src/interfaces/` | (message shape) | The queue contract of the job: export id, tenant id. Nothing else travels. | epic-specific | ST-TEN03-005-BE-05 |
| ExportFileBuilder | `backend/libs/reports/src/services/` | build | Writes every text cell through `CsvCellEncoder.safe` (LLD-EPIC-DLR-01) | epic-specific | ST-TEN03-005-BE-06 |
| AwarenessFiguresPort | `backend/libs/reports/src/ports/` | figures | {blue}TBD-Future (TBD-TEN03-02).{/blue} Implemented over `AwarenessCheckService.figures` of LLD-EPIC-CUS-06. | epic-specific | ST-TEN03-006-BE-01 |
| RewardDistributionPort | `backend/libs/reports/src/ports/` | countByTier | {blue}TBD-Future.{/blue} Implemented over the coupon read side of LLD-EPIC-RWD-01 (a grouped count is requested there, point P-9). | epic-specific | ST-TEN03-006-BE-02 |
| TargetReaderPort | `backend/libs/reports/src/ports/` | targetsFor | {blue}TBD-Future (TBD-TEN03-03).{/blue} Reads the agreed targets from the tenant settings once agreed. | epic-specific | ST-TEN03-006-BE-03 |
| TemplateApprovalPort | `backend/libs/reports/src/ports/` | isApproved | {blue}TBD-Future (TBD-TEN03-06).{/blue} The tenant's list of approved templates; no operation exists. | epic-specific | ST-TEN03-007-BE-05 |
| ExportMenu | `frontend/src/features/reports/components/ExportMenu/` | render | Slice 10 uses it for the certificate export. | epic-specific | ST-TEN03-009-FE-07 |

### 3.6 Classes this epic cites from other epics

| Class | Owner epic LLD | Status | Stand-in until it exists | Used in |
|---|---|---|---|---|
| TenantSettingsReader.programme (pass mark, question count) | LLD-EPIC-TEN-01 (written, same helper) | Built | InMemoryProgrammeSettings | DashboardQuery, ProgrammeReportBuilder |
| DealerRepository.findPage, DealerGroupPolicy.groupsOf | LLD-EPIC-TEN-02 (written, same helper) | Built | Test seeds dealers | DashboardQuery, GroupComparison |
| MobileMasker.forDisplay, CustomerRepository, ConsentService.isGiven | LLD-EPIC-CUS-01 (written) | Built (the customer table, masking and consent) | Test calls them directly | CustomerReportQuery, SummaryAudiencePolicy |
| FieldCipher.decrypt (name of a customer) | LLD-EPIC-CUS-01 (written; listed there as a platform class missing) | Request open in CUS-01 | Test seeds plain names | CustomerReportQuery |
| StageProgressService, ProgressRepository, ProgrammeDefinitionService (stage names and progress) | LLD-EPIC-CUS-03 (written) | Built | Report repository reads `stage_state` as CUS-03 names it | CustomerReportRepository |
| QuizAttemptRepository, AwarenessCheckService.figures | LLD-EPIC-CUS-06 (written) | Built (`figures` is TBD-CUS06-08) | AwarenessFiguresPort stand-in | CustomerReportRepository, ProgrammeReportBuilder |
| CouponRepository, RewardTierService (reward distribution) | LLD-EPIC-RWD-01 (written) | Built; a grouped count method per tier and dealer is not in its register (point P-9) | RewardDistributionPort stand-in | ProgrammeReportBuilder |
| FileAddressPort.signDownload (the real methods are `addressFor` and `verify`, ST-CNT01-005-BE-11; conflict listed in the alignment report), FileAddressService (ST-CNT01-005-BE-02) | LLD-EPIC-CNT-01 (written) | Built | InMemoryFileAddress | ExportService.read |
| ConnectorSendPublisher.enqueue (ST-INT02-006-BE-09), ConnectorCallService.call (ST-INT02-006-BE-07), ConnectorRegistry (ST-INT02-001-BE-05; WhatsApp available false in the first release) | LLD-EPIC-INT-02 (written) | Built; WhatsApp is TBD-Future | ConnectorSendPublisher stand-in `InMemorySendPublisher` | SummaryMessageService |
| CertificateStorePort (defined here; implemented by the certificate repository of EPIC-CUS-07) | LLD-EPIC-CUS-07 (written): `CertificateStoreAdapter`, ST-CUS07-001-BE-07 (same four methods) over `CertificateRepository`, ST-CUS07-001-BE-06 | Written | InMemoryCertificateStore | CertificateRegisterService, CertificateRevokeService |
| Public certificate check page and DocumentSigner issue | LLD-EPIC-CUS-07 (written): `CertificateCheckService.check`, ST-CUS07-005-BE-05; issue through `DocumentSigner` (LLD-EPIC-PLT-01) | Written | Test calls DocumentSigner.verify | CertificateRevokeService (status only) |
| ConsoleShell, SideMenu, TopBar, Pill | No epic LLD owns them (open point P-2 of LLD-EPIC-STF-01) | TBD-Future (no owner LLD); planned in structure v0.6 | Local minimal versions until an owner is named | The three pages |
| ConfirmDialog, StateMessage | LLD-EPIC-CUS-02, ST-CUS02-007-FE-04 and ST-CUS02-010-FE-02 (`components/shared`) | Written | Local minimal versions | The three pages |

## 3a. Libraries from the HLD

Added in sprint S20.1 (HLD v3; `docs/foundation/stack-map.json`; check: `check_stack.py`). A library here is not hand-made and not swapped without the owner's decision.

| Concern | Library | How this epic uses it |
|---|---|---|
| Data access | `objection` 3 on `knex` 3, `pg` | Models extend the ORM base model; a repository keeps its contract and its `database.ts` uses Knex. No hand-written SQL interface, no Prisma |
| Request checks | `class-validator`, `class-transformer` | DTOs; unknown fields refused |
| API description | `@nestjs/swagger` | Controllers and DTOs; the contract file stays the source |
| Logging | `nestjs-pino` | JSON lines with tenant and request id; masked |
| Server data on screens | `@tanstack/react-query` 5 | Every read and save of server data |
| Forms | `react-hook-form`, `zod` | Form state and its schema |
| Look | `tailwindcss` 4 with design tokens | Screens built from the tokens |

**Database items.** Tables of section 5: `report_export_job`, `summary_message_log`. For each table this epic owns: a Knex migration with a timestamp name (up and down), a row-level policy through `TenantPolicyBuilder` when the table holds tenant data, an ObjectionJS model, a repository on Knex behind its contract, wiring at run time, and an integration test on PostgreSQL run as the application role (not superuser, not table owner).

## 4. Architecture

### 4.1 Back-end layers and classes

```mermaid
flowchart TB
  subgraph APPS["apps"]
    ADM["admin-api: DashboardController, CustomerReportController, CertificateRegisterController, CertificateRevokeController, ExportController, DTOs, transformers"]
    WRK["background-worker: ExportJobProcessor"]
  end
  subgraph CORE["core and security (platform, reused)"]
    GRD["RouteGuard, RateLimitGuard, StrictValidationPipe, IdempotencyInterceptor, NoStoreInterceptor, AuditInterceptor, StandardErrorFilter"]
  end
  subgraph REP["domain: libs/reports (read only)"]
    RS["DashboardQuery, GroupComparison, CustomerReportQuery, ExportService, ExportFileBuilder, ProgrammeReportBuilder, SummaryMessageService"]
    RR["DashboardRepository, CustomerReportRepository, ProgrammeReportRepository, ReportExportJobRepository, SummaryMessageLogRepository"]
    RP["AssistantAnswerSharePort, AwarenessFiguresPort, RewardDistributionPort, TargetReaderPort"]
  end
  subgraph CRT["domain: libs/certificates"]
    CS["CertificateRegisterService, CertificateRevokeService, RevokeReasonPolicy, CertificateStatusTransitions, CertificateStorePort"]
  end
  subgraph LOW["domain below: tenants, dealers, identity, learning, assessment, rewards, integrations (used through their classes and ports)"]
    LW["TenantSettingsReader, DealerRepository, MobileMasker, ConsentService, ConnectorSendPublisher"]
  end
  subgraph TECH["technical (platform, reused)"]
    TCH["database: TenantContext, BaseModel, TransactionHelper, OutboxWriter; infrastructure: FileStore, FileAddressPort; audit: AuditWriter; messaging: OutboxDispatcher, OutsideCallClient"]
  end
  APPS --> CORE --> REP --> CRT --> LOW --> TECH
  WRK --> REP
```

An arrow means "may import". `reports` sits above `certificates` (structure v0.6), so it may use every library below it; it never writes to their tables.

### 4.2 Certificate status life (the lifecycle this epic changes)

```mermaid
stateDiagram-v2
  [*] --> Valid: issued by the certificate epic
  Valid --> Revoked: CertificateRevokeService.revoke (reason of at least 5 characters)
```

No step back is allowed (`CertificateStatusTransitions`); a repeat of the revoke is a 409 conflict. A revoked certificate stays in the register and is never deleted.

### 4.3 Export job life

```mermaid
stateDiagram-v2
  [*] --> queued: ExportService.start
  queued --> running: ExportJobProcessor.run
  running --> ready: file stored
  running --> failed: error (nothing is left half written)
```


### 4.4 Front-end folders

`frontend/src/app/(console)/results/page.tsx`, `.../results/customers/page.tsx`, `.../results/certificates/page.tsx` (routes only), `frontend/src/features/dashboard/` (the dashboard page parts) and `frontend/src/features/reports/` (customers, certificates and export parts), each with `components/` (one folder per component), `hooks/`, `services/`, `schemas/`, `types/`, `constants/`, `index.ts`, and `frontend/src/constants/addressMap.ts` (three lines). Server lists are never copied into the browser store (rule F9); a list that can grow is paged on the server (rule B19, F22).

## 5. Data

The foundation data model does not exist yet (step deferred). This epic reads tables of other epics (customer, stage state, quiz attempt, certificate, coupon, dealer) and owns only the tables below. {blue}Suggested - to confirm: the tables, to be merged into the foundation data model later. Every table has `tenant_id` (rule T1) and a row-level policy added by `TenantPolicyBuilder.apply`.{/blue}

{blue}

| Table | Library (owner) | Main columns | Rule | Criteria |
|---|---|---|---|---|
| report_export_job | reports | id, tenant_id, report (customers or certificates), filters, state (queued, running, ready, failed), file reference, expires at, requested by, created and ended times | One active export per type per tenant; file reference only, never the bytes | 36-07 to 36-10 |
| summary_message_log | reports | id, tenant_id, run id, customer id, state (sent, skipped, delivered, returned), skip reason, created time | {blue}TBD-Future (later phase){/blue}; no message text and no number | X-01 to X-03 |
| certificate (change only) | certificates (owner: certificate epic) | adds revoked reason, revoked at, revoked by; status gains the value Revoked | The certificate record is never deleted; ordering: after the certificate epic's table migration | 37-03 to 37-07 |

{/blue}

Read and write per story (tables of other epics are read only):

| Story | Reads | Writes |
|---|---|---|
| 001 | customer, quiz result, certificate, dealer (counts); programme settings; assistant answer shares through a port | none |
| 002 | customer, stage state, quiz attempt, certificate | audit entry (record opened) |
| 003 | certificate (through CertificateStorePort) | none |
| 004 | certificate | certificate (status, reason, time, user), audit entry, idempotency record |
| 005 | customer, certificate | report_export_job, stored file, outbox entry, audit entries, idempotency record |
| 006 | customer, assessment result, awareness check figures, reward distribution, targets | none (reads only; extra export types are TBD-Future) |
| 007 | consent record, message template approval | summary_message_log (later phase) |
| 008 to 010 | none (front end; reads and writes only through API-RES-01 to API-RES-05, API-RES-07, API-RES-08) | none |

## 6. Slices

10 slices: 7 back-end or integration slices (phase 1) and 3 front-end slices **(phase 2)**. 92 files (sub-tasks), 92 classes. Sub-task kinds: **BE** back-end code (58), **FE** front-end code (31), **IN** integration, test, pipeline and document items (3). A migration is listed as a class named `<Name>Migration` so that it has an ID. A repository is one folder (`contract.ts`, `database.ts`, `index.ts`) with one ID. Each class is planned within 250 lines and each method within 30 lines. Platform classes named in the steps tables belong to LLD-EPIC-PLT-01.

### Slice 1: Dashboard figures for one tenant (US-TEN03-001) (phase 1)

Story: Platform calculates the dashboard figures for one tenant (phase 1). Size: High. Criteria served: 26-01, 26-02, 26-03, 26-04, 26-05 (AC-SEC-TEN03-nn).

{blue}Trends over time and the weekly series are not drawn and not in the contract (TBD-TEN03-01); nothing is built for them.{/blue}

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-TEN03-001-BE-01 | `backend/libs/reports/src/constants/dashboard-fields.ts` | DashboardFields: periods, groups, cities | - | none | new |
| ST-TEN03-001-BE-02 | `backend/libs/reports/src/policies/dashboard-period.policy.ts` | DashboardPeriodPolicy: resolve, assertFilters | 26-02 | none | new |
| ST-TEN03-001-BE-03 | `backend/libs/reports/src/repositories/dashboard/` | DashboardRepository: counts, byDealer, byGroup | - | none | new |
| ST-TEN03-001-BE-04 | `backend/libs/reports/src/ports/assistant-answer-share.port.ts` | AssistantAnswerSharePort: shares | - | none | new |
| ST-TEN03-001-BE-05 | `backend/libs/reports/src/ports/in-memory-assistant-answer-share.fakes.ts` | InMemoryAssistantAnswerShare: shares, seed | - | none | new |
| ST-TEN03-001-BE-06 | `backend/libs/reports/src/services/group-comparison.service.ts` | GroupComparison: compare | - | none | new |
| ST-TEN03-001-BE-07 | `backend/libs/reports/src/services/dashboard-query.service.ts` | DashboardQuery: forPeriod | 26-03 | API-RES-01 | new |
| ST-TEN03-001-BE-08 | `backend/apps/admin-api/src/dtos/reports/tenant-dashboard-query.dto.ts` | TenantDashboardQueryDto: schema | - | API-RES-01 | new |
| ST-TEN03-001-BE-09 | `backend/apps/admin-api/src/dtos/reports/dashboard-response.dto.ts` | DashboardResponseDto: (response shape) | - | API-RES-01 | new |
| ST-TEN03-001-BE-10 | `backend/apps/admin-api/src/transformer/dashboard.transformer.ts` | DashboardTransformer: toDashboard | 26-04 | API-RES-01 | new |
| ST-TEN03-001-BE-11 | `backend/apps/admin-api/src/controllers/reports/dashboard.controller.ts` | DashboardController: read | 26-01, 26-05 | API-RES-01 | new |
| ST-TEN03-001-IN-01 | `backend/tests/rbac/reports-rbac-entries.ts` | ReportsRbacEntries: register | - | none | new |
| ST-TEN03-001-IN-02 | `backend/tests/tenancy/reports-probe-entries.ts` | ReportsProbeEntries: register | - | none | new |
| ST-TEN03-001-IN-03 | `backend/tests/api/reports-route-entries.ts` | ReportsRouteEntries: register | - | none | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| DashboardController.read | **Role check** by `RouteGuard` and `@RequirePermission`; **`@RateLimit` so that many requests in a short time are limited with the standard error** (`RateLimitGuard`); tenant from the token; validate the query (`StrictValidationPipe`); one call to `DashboardQuery.forPeriod`; answer through `DashboardTransformer` | RouteGuard.canActivate, RateLimitGuard.canActivate, StrictValidationPipe.transform, DashboardQuery.forPeriod |
| DashboardPeriodPolicy.assertFilters | **Refuse a period, group, city or dealer value that is not on the allowed list** (`SortFilterWhitelist.assertFilter`; the periods are today, last 7 days, last 30 days, programme to date; groups from `DealerGroupPolicy.groupsOf`; cities and dealers of the tenant) with the standard error | SortFilterWhitelist.assertFilter, DealerGroupPolicy.groupsOf, ValidationFailedException |
| DashboardQuery.forPeriod | 1 Read the tenant from the context (`TenantContext.requireTenant`); **a tenant, dealer or group id of another tenant is ignored or refused and counted** (`SecurityEventEmitter.emit`). 2 Resolve the period (`DashboardPeriodPolicy.resolve`). 3 Read the pass mark and question count from the programme settings (`TenantSettingsReader.programme`, never fixed numbers). 4 Count the figures (registered, learning now, completed, certificates, pass rate, average score) with one grouped query per figure (`DashboardRepository.counts`). 5 Group by dealer for the progress table and by group (`DashboardRepository.byDealer`, `byGroup`; `GroupComparison.compare` for pilot against control). 6 Read the assistant answer shares (`AssistantAnswerSharePort.shares`). 7 An empty tenant gives zeros. **Counts and dealer names only; no customer name or mobile number is read or logged** (`MaskedLogger.log`) | DashboardPeriodPolicy.resolve, TenantSettingsReader.programme, DashboardRepository.counts, DashboardRepository.byDealer, GroupComparison.compare, AssistantAnswerSharePort.shares |
| DashboardTransformer.toDashboard | Return the contract fields only; **no mobile number or other personal field is in the answer** (`ResponseMapper.map`) | ResponseMapper.map |

### Slice 2: Customer list and customer record with the mobile number masked (US-TEN03-002) (phase 1)

Story: Platform lists customers and shows one customer record with the mobile number masked (phase 1). Size: High. Criteria served: 36-01, 36-02, 36-03, 36-04, 36-05, 36-09 (AC-SEC-TEN03-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-TEN03-002-BE-01 | `backend/libs/reports/src/constants/customer-list-fields.ts` | CustomerListFields: sortNames, filterNames | - | none | new |
| ST-TEN03-002-BE-02 | `backend/libs/reports/src/repositories/customer-report/` | CustomerReportRepository: findPage, findOne, stagesOf, quizOf | 36-02 | none | new |
| ST-TEN03-002-BE-03 | `backend/libs/reports/src/services/customer-report-query.service.ts` | CustomerReportQuery: list, record | 36-05 | API-RES-02, API-RES-03 | new |
| ST-TEN03-002-BE-04 | `backend/apps/admin-api/src/dtos/reports/customer-list-query.dto.ts` | CustomerListQueryDto: schema | 36-05 | API-RES-02 | new |
| ST-TEN03-002-BE-05 | `backend/apps/admin-api/src/dtos/reports/customer-list-item.dto.ts` | CustomerListItemDto: (response shape) | - | API-RES-02 | new |
| ST-TEN03-002-BE-06 | `backend/apps/admin-api/src/dtos/reports/customer-record.dto.ts` | CustomerRecordDto: (response shape) | - | API-RES-03 | new |
| ST-TEN03-002-BE-07 | `backend/apps/admin-api/src/transformer/customer-report.transformer.ts` | CustomerReportTransformer: toItem, toRecord | 36-03 | API-RES-02, API-RES-03 | new |
| ST-TEN03-002-BE-08 | `backend/apps/admin-api/src/controllers/reports/customer-report.controller.ts` | CustomerReportController: list, record | 36-01, 36-04, 36-09 | API-RES-02, API-RES-03 | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| CustomerReportController.list / record | **Role check**; **`@NoStore` so that the list and the record carry the no-store header** (`NoStoreInterceptor`); **`@Audited('customer.record.open')` on `record`** (`AuditInterceptor`); tenant from the token; one call to the query | RouteGuard.canActivate, NoStoreInterceptor.intercept, AuditInterceptor.intercept, CustomerReportQuery |
| CustomerReportQuery.list | Validate filters (`SortFilterWhitelist.assertFilter`: dealer, stage; stages are Awareness, Education, Assessment and Completed); **search text is plain text and no query changes** (`SearchTerm.toLikePattern`); page size at most 100 (`RequestLimitsPolicy.assertWithin`); read the page with stage and progress (`CustomerReportRepository.findPage`, tenant filter by `BaseModel.forTenant`); decrypt the name (`FieldCipher.decrypt`) | SortFilterWhitelist.assertFilter, SearchTerm.toLikePattern, RequestLimitsPolicy.assertWithin, CustomerReportRepository.findPage, FieldCipher.decrypt |
| CustomerReportQuery.record | Read one customer of the tenant (**a customer id of another tenant gives not found, nothing is returned**: `CustomerReportRepository.findOne`); read the stages (`stagesOf`) and the quiz with the skipped-question count (`quizOf`) and the certificate serial; count a refused cross-tenant id (`SecurityEventEmitter.emit`) | CustomerReportRepository.findOne, CustomerReportRepository.stagesOf, CustomerReportRepository.quizOf, AccessDeniedException |
| CustomerReportTransformer.toItem | **Mask the mobile number on the server before it is placed in the answer** (`MobileMasker.forDisplay`: last four digits only); the full number is never in a response, a log line (`LogMasker.mask`) or an export | MobileMasker.forDisplay, LogMasker.mask, ResponseMapper.map |
| CustomerReportRepository | Read-only queries built from the tables of the customer, learning and assessment epics through the tenant filter; **no write method** | BaseModel.forTenant |

### Slice 3: Certificate register (US-TEN03-003) (phase 1)

Story: Platform lists the certificates of a tenant (phase 1). Size: Medium. Criteria served: 37-01, 37-02, 37-08 (AC-SEC-TEN03-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-TEN03-003-BE-01 | `backend/libs/certificates/src/ports/certificate-store.port.ts` | CertificateStorePort: findPage, findOne, countByStatus, markRevoked | - | none | new |
| ST-TEN03-003-BE-02 | `backend/libs/certificates/src/ports/in-memory-certificate-store.fakes.ts` | InMemoryCertificateStore: findPage, findOne, countByStatus, markRevoked, seed | - | none | new |
| ST-TEN03-003-BE-03 | `backend/libs/certificates/src/constants/certificate-list-fields.ts` | CertificateListFields: sortNames, filterNames | - | none | new |
| ST-TEN03-003-BE-04 | `backend/libs/certificates/src/services/certificate-register.service.ts` | CertificateRegisterService: list | 37-02 | API-RES-04 | new |
| ST-TEN03-003-BE-05 | `backend/apps/admin-api/src/dtos/reports/certificate-list-query.dto.ts` | CertificateListQueryDto: schema | - | API-RES-04 | new |
| ST-TEN03-003-BE-06 | `backend/apps/admin-api/src/dtos/reports/certificate-list-item.dto.ts` | CertificateListItemDto: (response shape) | - | API-RES-04 | new |
| ST-TEN03-003-BE-07 | `backend/apps/admin-api/src/transformer/certificate-register.transformer.ts` | CertificateRegisterTransformer: toItem, toPage | 37-08 | API-RES-04 | new |
| ST-TEN03-003-BE-08 | `backend/apps/admin-api/src/controllers/reports/certificate-register.controller.ts` | CertificateRegisterController: list | 37-01 | API-RES-04 | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| CertificateRegisterController.list | **Role check** by `RouteGuard`; tenant from the token; validate; one call to the service | RouteGuard.canActivate, StrictValidationPipe.transform, CertificateRegisterService.list |
| CertificateRegisterService.list | Validate status and dealer filters (`SortFilterWhitelist.assertFilter`); search as plain text (`SearchTerm.toLikePattern`); page at most 100 (`RequestLimitsPolicy.assertWithin`); read the page and the counts issued, valid and revoked (`CertificateStorePort.findPage`, `countByStatus`; **a certificate of another tenant is not found**); a revoked row carries its reason | SortFilterWhitelist.assertFilter, SearchTerm.toLikePattern, RequestLimitsPolicy.assertWithin, CertificateStorePort.findPage, CertificateStorePort.countByStatus |
| CertificateRegisterTransformer.toItem | Return certificate id, serial, holder name, dealer, date, status and reason (only on a revoked row); **no mobile number anywhere** (`ResponseMapper.map`) | ResponseMapper.map |

### Slice 4: Revoke a certificate with a written reason (US-TEN03-004) (phase 1)

Story: Platform revokes a certificate with a written reason (phase 1). Size: Medium. Criteria served: 37-01, 37-02, 37-03, 37-04, 37-05, 37-06, 37-07 (AC-SEC-TEN03-nn).

{blue}Revoke rules to confirm with the tenant (TBD-TEN03-05, point P-7): the list of reasons, who may undo, whether the customer is told, whether a replacement is issued. This design has no undo, no message and no replacement.{/blue}

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-TEN03-004-BE-01 | `backend/migrations/YYYYMMDDHHmm_add_certificate_revoke_columns.ts` | AddCertificateRevokeColumnsMigration: up, down | - | none | new |
| ST-TEN03-004-BE-02 | `backend/libs/certificates/src/policies/certificate-status-transitions.ts` | CertificateStatusTransitions: table | - | none | new |
| ST-TEN03-004-BE-03 | `backend/libs/certificates/src/policies/revoke-reason.policy.ts` | RevokeReasonPolicy: assertReason | 37-05 | none | new |
| ST-TEN03-004-BE-04 | `backend/libs/certificates/src/services/certificate-revoke.service.ts` | CertificateRevokeService: revoke | 37-03, 37-06, 37-07 | API-RES-05 | new |
| ST-TEN03-004-BE-05 | `backend/apps/admin-api/src/dtos/reports/revoke-certificate.dto.ts` | RevokeCertificateDto: schema | 37-05 | API-RES-05 | new |
| ST-TEN03-004-BE-06 | `backend/apps/admin-api/src/controllers/reports/certificate-revoke.controller.ts` | CertificateRevokeController: revoke | 37-01, 37-02, 37-04 | API-RES-05 | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| CertificateRevokeController.revoke | **Role check**; **repeat key gives the first answer** so that a double click or a retry has no second effect (`IdempotencyInterceptor`); the certificate id in the path is looked up inside the tenant only | RouteGuard.canActivate, IdempotencyInterceptor.intercept, StrictValidationPipe.transform, CertificateRevokeService.revoke |
| RevokeReasonPolicy.assertReason | **Reason of at least 5 characters, plain text, quote, comment and markup characters kept as text and line breaks removed**; stored and shown as text | ValidationFailedException |
| CertificateRevokeService.revoke | 1 Read the certificate of the tenant (`CertificateStorePort.findOne`; another tenant's id gives not found). 2 **Check the step against the table** (`StatusTransitionPolicy.assertAllowed(CertificateStatusTransitions.table, from, to)`: Valid to Revoked only; a change back to Valid or a repeat is `IllegalTransitionException`, 409). 3 In one transaction set the status, store the reason, the time and the user (`CertificateStorePort.markRevoked`) and **write the audit entry naming who revoked which serial number, with the reason, when and the result** (`AuditWriter.record`, `TransactionHelper.run`). 4 **The signed document is not touched: `DocumentSigner.verify` of the same certificate still passes, only the status shows not valid** (the check page of the certificate epic reads the status). 5 Return the revoked certificate | CertificateStorePort.findOne, StatusTransitionPolicy.assertAllowed, TransactionHelper.run, CertificateStorePort.markRevoked, AuditWriter.record, DocumentSigner.verify |

### Slice 5: Export customers or certificates without a mobile number (US-TEN03-005) (phase 1)

Story: Platform exports customers or certificates without a mobile number (phase 1). Size: Medium. Criteria served: 36-01, 36-07, 36-08, 36-09, 36-10, 37-01 (AC-SEC-TEN03-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-TEN03-005-BE-01 | `backend/migrations/YYYYMMDDHHmm_create_report_export_job.ts` | CreateReportExportJobMigration: up, down | - | none | new |
| ST-TEN03-005-BE-02 | `backend/libs/reports/src/models/report-export-job.model.ts` | ReportExportJobModel: (table model) | - | none | new |
| ST-TEN03-005-BE-03 | `backend/libs/reports/src/enums/export-state.enum.ts` | ExportState: (enum: queued, running, ready, failed) | - | none | new |
| ST-TEN03-005-BE-04 | `backend/libs/reports/src/repositories/report-export-job/` | ReportExportJobRepository: insert, find, findActive, setState | - | none | new |
| ST-TEN03-005-BE-05 | `backend/libs/queues/src/interfaces/export.message.ts` | ExportMessage: (message shape) | - | none | new |
| ST-TEN03-005-BE-06 | `backend/libs/reports/src/services/export-file-builder.service.ts` | ExportFileBuilder: build | 36-07 | none | new |
| ST-TEN03-005-BE-07 | `backend/libs/reports/src/ports/file-address.fakes.ts` | InMemoryFileAddress: signDownload, seed | - | none | new |
| ST-TEN03-005-BE-08 | `backend/libs/reports/src/services/export.service.ts` | ExportService: start, read | 36-08, 36-09 | API-RES-07, API-RES-08 | new |
| ST-TEN03-005-BE-09 | `backend/apps/background-worker/src/processors/export-job.processor.ts` | ExportJobProcessor: run | - | API-RES-07 | new |
| ST-TEN03-005-BE-10 | `backend/apps/admin-api/src/dtos/reports/start-report-export.dto.ts` | StartReportExportDto: schema | - | API-RES-07 | new |
| ST-TEN03-005-BE-11 | `backend/apps/admin-api/src/dtos/reports/export-state.dto.ts` | ExportStateDto: (response shape) | - | API-RES-08 | new |
| ST-TEN03-005-BE-12 | `backend/apps/admin-api/src/controllers/reports/export.controller.ts` | ExportController: start, read | 36-01, 37-01, 36-10 | API-RES-07, API-RES-08 | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| ExportController.start / read | **Role check**; **repeat key gives the first answer so that the same export request sent twice starts one export** (`IdempotencyInterceptor`); tenant from the token; one call to the service | RouteGuard.canActivate, IdempotencyInterceptor.intercept, StrictValidationPipe.transform, ExportService |
| ExportService.start | Validate the report type (customers or certificates only) and the filters of the page; refuse a second active export of the same type (`ReportExportJobRepository.findActive`, point P-10); in one transaction insert the job row, queue the message (`OutboxWriter.add`) and **write the audit entry for the start** (`AuditWriter.record`); return 202 with the job | ReportExportJobRepository.insert, ReportExportJobRepository.findActive, OutboxWriter.add, TransactionHelper.run, AuditWriter.record |
| ExportJobProcessor.run | Called by `OutboxDispatcher.dispatch`; set running; read the rows with the same filters as the list (`CustomerReportQuery.list` or `CertificateRegisterService.list`) **leaving out the mobile number**; write every text cell through `CsvCellEncoder.safe` (LLD-EPIC-DLR-01); write the file through `ExportFileBuilder.build`, which passes **every text cell through `CsvCellPolicy.neutralise`** (a name that begins with = + - or @ is written as plain text so that no formula runs); store it outside the web path (`FileStore.put`); set ready and the expiry; on any error set failed and keep nothing; log counts only | OutboxDispatcher.dispatch, CustomerReportQuery.list, CertificateRegisterService.list, ExportFileBuilder.build, FileStore.put, ReportExportJobRepository.setState, MaskedLogger.log |
| ExportService.read | Read the export of the tenant (**an export of another tenant gives not found**); when ready, ask for a short-lived signed address bound to the tenant and the file (`FileAddressPort.signDownload` of LLD-EPIC-CNT-01); **an expired address, or one used by a user of another tenant, is refused** (`DownloadPermissionGuard` on the download route); **write the audit entry for the download** (`AuditWriter.record`) | ReportExportJobRepository.find, FileStore.get, FileAddressPort.signDownload, DownloadPermissionGuard.canActivate, AuditWriter.record |

Sequence of an export:

```mermaid
sequenceDiagram
  participant A as Administrator page
  participant C as ExportController
  participant S as ExportService
  participant O as OutboxWriter
  participant P as ExportJobProcessor
  participant F as FileStore
  A->>C: POST exports with Idempotency-Key
  C->>S: start(report, filters)
  S->>O: add(export) with the job row, audit entry
  S-->>A: 202 job id and status path
  O->>P: dispatch (OutboxDispatcher)
  P->>P: read rows without the mobile number, neutralise cells
  P->>F: put (outside the web path)
  A->>C: GET export state
  C->>S: read(exportId)
  S-->>A: ready and a short-lived signed address
```

### Slice 6: Programme reports against targets (US-TEN03-006) (phase 1)

Story: Platform builds the programme reports and shows each figure against its target (phase 1). Size: High. Criteria served: none of its own (AC-SEC-TEN03-nn).

{blue}No contract operation exists for these reports (TBD-TEN03-02, point P-3): the builder is written behind its own service and no route or operation id is invented. The release timing is after 10 January (FR-042, FR-043).{/blue}

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-TEN03-006-BE-01 | `backend/libs/reports/src/ports/awareness-figures.port.ts` | AwarenessFiguresPort: figures | - | none | new |
| ST-TEN03-006-BE-02 | `backend/libs/reports/src/ports/reward-distribution.port.ts` | RewardDistributionPort: countByTier | - | none | new |
| ST-TEN03-006-BE-03 | `backend/libs/reports/src/ports/target-reader.port.ts` | TargetReaderPort: targetsFor | - | none | new |
| ST-TEN03-006-BE-04 | `backend/libs/reports/src/ports/in-memory-report-sources.fakes.ts` | InMemoryReportSources: figures, countByTier, targetsFor, seed | - | none | new |
| ST-TEN03-006-BE-05 | `backend/libs/reports/src/repositories/programme-report/` | ProgrammeReportRepository: completion, assessmentResults | - | none | new |
| ST-TEN03-006-BE-06 | `backend/libs/reports/src/services/programme-report-builder.service.ts` | ProgrammeReportBuilder: build | - | none | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| ProgrammeReportBuilder.build | 1 Read the source figures for the tenant, dealer and period (`ProgrammeReportRepository.completion`, `assessmentResults`, `AwarenessFiguresPort.figures`, `RewardDistributionPort.countByTier`). 2 Group by pilot and control (`GroupComparison.compare`). 3 Join the agreed target of each figure (`TargetReaderPort.targetsFor`; none until agreed). 4 Return the figures, each against its target; **figures are of the own tenant only (tenant filter) and carry no mobile number**. 5 An export of a report uses the export job of slice 5 with the extra report type (TBD-TEN03-02) | ProgrammeReportRepository.completion, ProgrammeReportRepository.assessmentResults, AwarenessFiguresPort.figures, RewardDistributionPort.countByTier, GroupComparison.compare, TargetReaderPort.targetsFor, DashboardPeriodPolicy.resolve |

### Slice 7: WhatsApp progress summaries (later phase) (US-TEN03-007) (phase 1)

Story: Platform sends progress summaries by WhatsApp to customers who agreed (later phase) (phase 1). Size: Medium. Criteria served: X-01, X-02, X-03 (AC-SEC-TEN03-nn).

{blue}Later phase and TBD-Future (TBD-TEN03-06): the WhatsApp connector is not available in the first release, so everything in this slice sits behind ports with stand-ins and no route is added. No summaries view and no template operation exist in the contract.{/blue}

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-TEN03-007-BE-01 | `backend/migrations/YYYYMMDDHHmm_create_summary_message_log.ts` | CreateSummaryMessageLogMigration: up, down | - | none | new |
| ST-TEN03-007-BE-02 | `backend/libs/reports/src/repositories/summary-message-log/` | SummaryMessageLogRepository: record, countsFor | - | none | new |
| ST-TEN03-007-BE-03 | `backend/libs/reports/src/policies/summary-audience.policy.ts` | SummaryAudiencePolicy: select | X-01 | none | new |
| ST-TEN03-007-BE-04 | `backend/libs/reports/src/policies/template-approval.policy.ts` | TemplateApprovalPolicy: assertApproved | X-02 | none | new |
| ST-TEN03-007-BE-05 | `backend/libs/reports/src/ports/template-approval.port.ts` | TemplateApprovalPort: isApproved | - | none | new |
| ST-TEN03-007-BE-06 | `backend/libs/reports/src/ports/in-memory-template-approval.fakes.ts` | InMemoryTemplateApproval: isApproved, seed | - | none | new |
| ST-TEN03-007-BE-07 | `backend/libs/reports/src/services/summary-message.service.ts` | SummaryMessageService: run, send | X-03 | none | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| SummaryAudiencePolicy.select | **Select only customers whose consent record allows messages** (`ConsentService.isGiven(customerId, 'messages')` of LLD-EPIC-CUS-01); **a customer who has not agreed or has withdrawn is skipped and the skipped send is logged** (`SummaryMessageLogRepository.record`, state skipped, no number) | ConsentService.isGiven, SummaryMessageLogRepository.record |
| TemplateApprovalPolicy.assertApproved | **Refuse a message template that the tenant did not approve** (`TemplateApprovalPort.isApproved`); the check runs before any send | TemplateApprovalPort.isApproved, AccessDeniedException |
| SummaryMessageService.run | Read the tenant (`TenantContext.requireTenant`); take the approved template; select the audience; for each customer queue the message as a job (`ConnectorSendPublisher.enqueue('whatsapp', payload)` of LLD-EPIC-INT-02, written in the caller's transaction); record sent; count delivered and returned when receipts arrive (route TBD-Future) | SummaryAudiencePolicy.select, TemplateApprovalPolicy.assertApproved, ConnectorSendPublisher.enqueue, SummaryMessageLogRepository.record |
| SummaryMessageService.send | **The call to the tenant's own provider goes through `ConnectorCallService.call` and the platform `OutsideCallClient.call`: time limit, retries that stop after a stated number, circuit breaker; a slow or failing service times out and the failure is neutral** (WhatsApp is available false in the first release) | ConnectorCallService.call, OutsideCallClient.call, RetryPolicy.canRetry |

### Slice 8: Dashboard page (US-TEN03-008) (phase 2)

Story: Tenant administrator sees how the programme is going (phase 2). Size: High. Criteria served: none of its own (AC-SEC-TEN03-nn).

**High-fidelity screens and states** (page: `HF-TEN-26-dashboard-programme-progress.html`, in the tenant administrator set)

| Screen id | Screen | States to build |
|---|---|---|
| TEN-26 | Dashboard (main) | main |
| TEN-26-nodata | Dashboard, no data yet | empty tenant shows zeros and a hint |
| TEN-26-loading | Dashboard, loading | skeleton cards |

**Component per block of the page** (skill v1.1; stylesheet ported once in the foundation list, point P-1)

| HF block | Component | Existing or new |
|---|---|---|
| Side menu and top bar | ConsoleShell, SideMenu, TopBar | Existing plan (shared set); not designed here |
| Period filter | PeriodSelect | New |
| The opening figures (registered, learning now, completed, certificates, pass rate, average score) | FigureCards | New |
| Progress by dealer | DealerProgressTable | New |
| Pilot against control | GroupComparisonCard | New |
| Assistant answers (approved, language model, not answered; link to unanswered questions of EPIC-CNT-03) | AssistantAnswersCard | New |
| No data and loading blocks | StateMessage (shared) and skeleton in FigureCards | Existing plan |

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-TEN03-008-FE-01 | `frontend/src/app/(console)/results/page.tsx` | DashboardRoute: render | - | none | new |
| ST-TEN03-008-FE-02 | `frontend/src/constants/addressMap.ts` | AddressMap: results, resultsCustomers, resultsCertificates | - | none | extend |
| ST-TEN03-008-FE-03 | `frontend/src/features/dashboard/components/DashboardPage/` | DashboardPage: render | - | none | new |
| ST-TEN03-008-FE-04 | `frontend/src/features/dashboard/components/PeriodSelect/` | PeriodSelect: render | - | none | new |
| ST-TEN03-008-FE-05 | `frontend/src/features/dashboard/components/FigureCards/` | FigureCards: render | - | none | new |
| ST-TEN03-008-FE-06 | `frontend/src/features/dashboard/components/DealerProgressTable/` | DealerProgressTable: render | - | none | new |
| ST-TEN03-008-FE-07 | `frontend/src/features/dashboard/components/GroupComparisonCard/` | GroupComparisonCard: render | - | none | new |
| ST-TEN03-008-FE-08 | `frontend/src/features/dashboard/components/AssistantAnswersCard/` | AssistantAnswersCard: render | - | none | new |
| ST-TEN03-008-FE-09 | `frontend/src/features/dashboard/hooks/useDashboard.ts` | useDashboard: query | - | none | new |
| ST-TEN03-008-FE-10 | `frontend/src/features/dashboard/services/dashboard.service.ts` | DashboardService: read | - | API-RES-01 | new |
| ST-TEN03-008-FE-11 | `frontend/src/features/dashboard/constants/dashboard.constants.ts` | DashboardConstants: (constants) | - | none | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| DashboardPage.render | Read the period from the address (default programme to date); call `useDashboard`; show the cards, the dealer table and the assistant card; **no figure is calculated on the page**; show loading and no-data states; show the refusal errors of API-RES-01 (`StateMessage`) | useDashboard, FigureCards, DealerProgressTable, DashboardService.read |
| DealerProgressTable.render | Dealer names through `OutputEncoder.render`; a row opens the dealer view by changing the filter (`dealer` query) | OutputEncoder.render |

### Slice 9: Customers and progress page (US-TEN03-009) (phase 2)

Story: Tenant administrator sees who registered and where each customer is (phase 2). Size: High. Criteria served: 36-06 (AC-SEC-TEN03-nn).

**High-fidelity screens and states** (page: `HF-TEN-36-customers-and-progress.html`, in the tenant administrator set)

| Screen id | Screen | States to build |
|---|---|---|
| TEN-36 | Customers and progress (main) | main, export started, export ready |
| TEN-36-record | Customers, one customer record | record panel open |
| TEN-36-skipped | Customers, record with skipped questions | skipped-question note shown |
| TEN-36-none | Customers, no customer found | search or filter has no match |

**Component per block of the page** (skill v1.1; stylesheet ported once in the foundation list, point P-1)

| HF block | Component | Existing or new |
|---|---|---|
| Side menu and top bar | ConsoleShell, SideMenu, TopBar | Existing plan (shared set); not designed here |
| Heading with the count and the Export button | CustomersPage header, ExportMenu | New |
| Search and filters (dealer, stage) | CustomersSearchBar | New |
| Customers table (name, masked mobile, dealer, stage, progress, registered) | CustomersTable | New |
| Customer record drawer (stages, quiz, certificate) | CustomerRecordPanel | New |
| Skipped-question note | SkippedQuestionsNote | New |
| No customer found block | StateMessage (shared) | Existing plan |

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-TEN03-009-FE-01 | `frontend/src/app/(console)/results/customers/page.tsx` | CustomersRoute: render | - | none | new |
| ST-TEN03-009-FE-02 | `frontend/src/features/reports/components/CustomersPage/` | CustomersPage: render | - | none | new |
| ST-TEN03-009-FE-03 | `frontend/src/features/reports/components/CustomersSearchBar/` | CustomersSearchBar: render | - | none | new |
| ST-TEN03-009-FE-04 | `frontend/src/features/reports/components/CustomersTable/` | CustomersTable: render | 36-06 | API-RES-02 | new |
| ST-TEN03-009-FE-05 | `frontend/src/features/reports/components/CustomerRecordPanel/` | CustomerRecordPanel: render | - | none | new |
| ST-TEN03-009-FE-06 | `frontend/src/features/reports/components/SkippedQuestionsNote/` | SkippedQuestionsNote: render | - | none | new |
| ST-TEN03-009-FE-07 | `frontend/src/features/reports/components/ExportMenu/` | ExportMenu: render | - | none | new |
| ST-TEN03-009-FE-08 | `frontend/src/features/reports/hooks/useCustomers.ts` | useCustomers: query | - | none | new |
| ST-TEN03-009-FE-09 | `frontend/src/features/reports/hooks/useCustomerRecord.ts` | useCustomerRecord: query | - | none | new |
| ST-TEN03-009-FE-10 | `frontend/src/features/reports/hooks/useExport.ts` | useExport: mutate, poll | - | none | new |
| ST-TEN03-009-FE-11 | `frontend/src/features/reports/services/reports.service.ts` | ReportsService: customers, customer, certificates, revoke, startExport, exportState | - | API-RES-02 to 05, 07, 08 | new |
| ST-TEN03-009-FE-12 | `frontend/src/features/reports/schemas/customerFilterSchema.ts` | customerFilterSchema: parse | - | none | new |
| ST-TEN03-009-FE-13 | `frontend/src/features/reports/types/report.types.ts` | ReportTypes: (types) | - | none | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| CustomersPage.render | Read page, search and filters from the address; call `useCustomers`; show the table, the count in the heading and the empty state; **a mobile number is shown only as the masked value the server sent**; the list is paged by cursor and never filtered on the page (rule B19) | useCustomers, CustomersTable, CustomersSearchBar, ReportsService.customers |
| CustomersTable.render | **Show name and dealer through `OutputEncoder.render`** (a script string in a customer name is text and does not run); a row opens the record | OutputEncoder.render |
| CustomerRecordPanel.render | Open the record (`useCustomerRecord`, API-RES-03); show the stages, the quiz score and the skipped-question note, and the certificate serial with a link to the certificate register; show the errors of API-RES-03 | useCustomerRecord, SkippedQuestionsNote, OutputEncoder.render |
| ExportMenu.render | Start the export with the filters of the page (`useExport`, API-RES-07), poll the state (API-RES-08) and offer the short-lived address when ready; **the file is never built on the page**; show the errors of API-RES-07 | useExport, ReportsService.startExport, ReportsService.exportState |

### Slice 10: Certificates register page and revoke (US-TEN03-010) (phase 2)

Story: Tenant administrator sees and revokes the certificates (phase 2). Size: High. Criteria served: 37-09 (AC-SEC-TEN03-nn).

**High-fidelity screens and states** (page: `HF-TEN-37-certificates-register.html`, in the tenant administrator set)

| Screen id | Screen | States to build |
|---|---|---|
| TEN-37 | Certificates register (main) | main |
| TEN-37-none | No certificate issued yet | empty register |
| TEN-37-nomatch | No certificate matches the search | no match |
| TEN-37-revoke | Revoke certificate dialog | reason empty, reason too short, saving, conflict |

**Component per block of the page** (skill v1.1; stylesheet ported once in the foundation list, point P-1)

| HF block | Component | Existing or new |
|---|---|---|
| Side menu and top bar | ConsoleShell, SideMenu, TopBar | Existing plan (shared set); not designed here |
| Heading, counts and the Export button | CertificatesPage header, ExportMenu | New |
| Certificates table (serial, name, dealer, date, status, Verify, Revoke) | CertificatesTable | New |
| Revoke certificate dialog (reason required) | RevokeCertificateDialog (uses shared ConfirmDialog when it exists) | New |
| Empty and no-match blocks | StateMessage (shared) | Existing plan |

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-TEN03-010-FE-01 | `frontend/src/app/(console)/results/certificates/page.tsx` | CertificatesRoute: render | - | none | new |
| ST-TEN03-010-FE-02 | `frontend/src/features/reports/components/CertificatesPage/` | CertificatesPage: render | - | none | new |
| ST-TEN03-010-FE-03 | `frontend/src/features/reports/components/CertificatesTable/` | CertificatesTable: render | 37-09 | API-RES-04 | new |
| ST-TEN03-010-FE-04 | `frontend/src/features/reports/components/RevokeCertificateDialog/` | RevokeCertificateDialog: render | - | API-RES-05 | new |
| ST-TEN03-010-FE-05 | `frontend/src/features/reports/hooks/useCertificates.ts` | useCertificates: query | - | none | new |
| ST-TEN03-010-FE-06 | `frontend/src/features/reports/hooks/useRevokeCertificate.ts` | useRevokeCertificate: mutate | - | none | new |
| ST-TEN03-010-FE-07 | `frontend/src/features/reports/schemas/revokeSchema.ts` | revokeSchema: parse | - | none | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| CertificatesPage.render | Read filters from the address; call `useCertificates`; show the counts (issued, valid, revoked), the table and the empty states; Export uses `ExportMenu` of slice 9 with the type certificates | useCertificates, CertificatesTable, ExportMenu |
| CertificatesTable.render | **Serial number, name and reason are shown through `OutputEncoder.render`** (a script string is text); Verify opens the public check page of the certificate epic in a new tab; Revoke is offered only on a valid row | OutputEncoder.render |
| RevokeCertificateDialog.render | Reason required (`revokeSchema`: at least 5 characters, shown as text); on confirm call `useRevokeCertificate` (API-RES-05); **the status changes on screen only after the server answers**; show the errors of API-RES-05 (conflict when already revoked) | useRevokeCertificate, revokeSchema.parse, OutputEncoder.render |

## 7. Contract ownership

| Contract | Owner story | Use in this epic |
|---|---|---|
| API-RES-01 Dashboard figures | US-TEN03-001 | DashboardController, DashboardQuery |
| API-RES-02 Customer list, API-RES-03 Customer record | US-TEN03-002 | CustomerReportController, CustomerReportQuery |
| API-RES-04 Certificate register | US-TEN03-003 | CertificateRegisterController, CertificateRegisterService |
| API-RES-05 Revoke a certificate | US-TEN03-004 | CertificateRevokeController, CertificateRevokeService |
| API-RES-07 Start an export, API-RES-08 Export state and address | US-TEN03-005 | ExportController, ExportService, ExportJobProcessor |
| API-RES-06 Usage and limits (used, not owned) | EPIC-TNT-02 | Not designed here |
| Programme reports and their export types | none {blue}(TBD-TEN03-02){/blue} | `ProgrammeReportBuilder` waits behind its service; no route is invented |
| WhatsApp summaries view and template operations | none {blue}(TBD-TEN03-06){/blue} | `SummaryMessageService` waits behind ports; no route is invented |
| Standard error body | Contract files (API rules v1) | Produced by the platform `StandardErrorFilter` |

## 7a. Security controls (OWASP control table)

One row per control, grouped under A01 to A10. All 27 criteria of the epic are here; a code with no criterion shows N/A with its reason. Controls the platform already gives are written `Reuse <platform class> (LLD-EPIC-PLT-01)`; the Class.method and sub-task are those of this epic's slice that calls or configures the platform class.

| Code | Control (plain words) | Story or contract | Class.method | Sub-task | Epic criterion | Reuse or new |
|---|---|---|---|---|---|---|
| A01 | Only a Tenant Administrator of the tenant may call the dashboard; any other caller is refused with the standard error and a security log entry | US-TEN03-001 | DashboardController.read | ST-TEN03-001-BE-11 | AC-SEC-TEN03-26-01 | Reuse RouteGuard.canActivate (LLD-EPIC-PLT-01) |
| A01 | A tenant, dealer or group id of another tenant is ignored or refused and the answer is of the signed-in tenant | US-TEN03-001 | DashboardQuery.forPeriod | ST-TEN03-001-BE-07 | AC-SEC-TEN03-26-03 | Reuse TenantContext.requireTenant (LLD-EPIC-PLT-01) |
| A01 | Only a Tenant Administrator of the tenant may list or open customers, or start an export; any other caller is refused and a security log entry is written | US-TEN03-002/US-TEN03-005 | CustomerReportController.list | ST-TEN03-002-BE-08 | AC-SEC-TEN03-36-01 | Reuse RouteGuard.canActivate (LLD-EPIC-PLT-01) |
| A01 | A customer id of another tenant returns nothing for the record or the export | US-TEN03-002 | CustomerReportRepository.findOne | ST-TEN03-002-BE-02 | AC-SEC-TEN03-36-02 | Reuse BaseModel.forTenant (LLD-EPIC-PLT-01) |
| A01 | An export address that has expired, or is used by a user of another tenant, is refused | US-TEN03-005 | ExportService.read | ST-TEN03-005-BE-08 | AC-SEC-TEN03-36-08 | Reuse DownloadPermissionGuard.canActivate (LLD-EPIC-PLT-01) |
| A01 | Only a Tenant Administrator of the tenant may list, revoke or export certificates; any other caller is refused and a security log entry is written | US-TEN03-003/US-TEN03-004/US-TEN03-005 | CertificateRegisterController.list | ST-TEN03-003-BE-08 | AC-SEC-TEN03-37-01 | Reuse RouteGuard.canActivate (LLD-EPIC-PLT-01) |
| A01 | A certificate id of another tenant is not found and not changed | US-TEN03-003/US-TEN03-004 | CertificateRegisterService.list | ST-TEN03-003-BE-04 | AC-SEC-TEN03-37-02 | Reuse BaseModel.forTenant (LLD-EPIC-PLT-01) |
| A01 | Later phase. A message template that the tenant did not approve cannot be sent | US-TEN03-007 | TemplateApprovalPolicy.assertApproved | ST-TEN03-007-BE-04 | AC-SEC-TEN03-X-02 | New - epic-specific: the platform has no approved-template check |
| A02 | The dashboard response and log hold no mobile number or other personal field | US-TEN03-001 | DashboardTransformer.toDashboard | ST-TEN03-001-BE-10 | AC-SEC-TEN03-26-04 | Reuse ResponseMapper.map (LLD-EPIC-PLT-01) |
| A02 | The mobile number is masked or left out of every response, log line and export | US-TEN03-002 | CustomerReportTransformer.toItem | ST-TEN03-002-BE-07 | AC-SEC-TEN03-36-03 | Reuse MobileMasker.forDisplay (LLD-EPIC-CUS-01) and LogMasker.mask (LLD-EPIC-PLT-01) |
| A02 | The customer list and record responses carry the no-store header | US-TEN03-002 | CustomerReportController.list | ST-TEN03-002-BE-08 | AC-SEC-TEN03-36-04 | Reuse NoStoreInterceptor.intercept (LLD-EPIC-PLT-01) |
| A02 | The certificate register response holds no mobile number | US-TEN03-003 | CertificateRegisterTransformer.toItem | ST-TEN03-003-BE-07 | AC-SEC-TEN03-37-08 | Reuse ResponseMapper.map (LLD-EPIC-PLT-01) |
| A02 | Later phase. A customer who has not agreed or has withdrawn consent gets no summary and the skipped send is logged | US-TEN03-007 | SummaryAudiencePolicy.select | ST-TEN03-007-BE-03 | AC-SEC-TEN03-X-01 | Reuse ConsentService.isGiven (LLD-EPIC-CUS-01) |
| A03 | A period, dealer, group or city value that is wrong or not on the allowed list is refused with the standard error | US-TEN03-001 | DashboardPeriodPolicy.assertFilters | ST-TEN03-001-BE-02 | AC-SEC-TEN03-26-02 | Reuse SortFilterWhitelist.assertFilter (LLD-EPIC-PLT-01) |
| A03 | A search text with quote, comment or markup characters is plain text and changes no query; a sort or filter not on the list is refused | US-TEN03-002 | CustomerReportQuery.list | ST-TEN03-002-BE-03 | AC-SEC-TEN03-36-05 | Reuse SearchTerm.toLikePattern (LLD-EPIC-PLT-01) |
| A03 | A customer name with a script string is shown as text in the list and the panel and does not run | US-TEN03-009 | CustomersTable.render | ST-TEN03-009-FE-04 | AC-SEC-TEN03-36-06 | Reuse OutputEncoder.render (LLD-EPIC-PLT-01) |
| A03 | In a spreadsheet export, a name that begins with = + - or @ is written as plain text so that no formula runs | US-TEN03-005 | ExportFileBuilder.build | ST-TEN03-005-BE-06 | AC-SEC-TEN03-36-07 | Reuse CsvCellEncoder.safe (LLD-EPIC-DLR-01) |
| A03 | A revoke reason with quote, comment or markup characters or line breaks is stored and shown as plain text | US-TEN03-004 | RevokeReasonPolicy.assertReason | ST-TEN03-004-BE-03 | AC-SEC-TEN03-37-05 | Reuse StrictValidationPipe.transform (LLD-EPIC-PLT-01) |
| A03 | A serial number or name with a script string is shown as text and does not run | US-TEN03-010 | CertificatesTable.render | ST-TEN03-010-FE-03 | AC-SEC-TEN03-37-09 | Reuse OutputEncoder.render (LLD-EPIC-PLT-01) |
| A04 | Many dashboard requests in a short time are limited with the standard error | US-TEN03-001 | DashboardController.read | ST-TEN03-001-BE-11 | AC-SEC-TEN03-26-05 | Reuse RateLimitGuard.canActivate (LLD-EPIC-PLT-01) |
| A04 | The same export request sent twice does not start a second export | US-TEN03-005 | ExportController.start | ST-TEN03-005-BE-12 | AC-SEC-TEN03-36-10 | Reuse IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01) |
| A04 | A revoked certificate cannot be changed back to Valid through the same operation | US-TEN03-004 | CertificateRevokeService.revoke | ST-TEN03-004-BE-04 | AC-SEC-TEN03-37-03 | Reuse StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01) |
| A04 | A revoke sent twice (double click or retry) has no second effect | US-TEN03-004 | CertificateRevokeController.revoke | ST-TEN03-004-BE-06 | AC-SEC-TEN03-37-04 | Reuse IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01) |
| A05 | Settings and defaults: no security setting is added by this epic | none | N/A | none | none | Not applicable: no setting or header is added; headers, no-store default and error detail come from the platform (the no-store header on customer data is a control under A02) |
| A06 | Libraries and versions: no criterion in this epic | none | N/A | none | none | Not applicable: no epic criterion; the spreadsheet or CSV library is checked by the platform dependency gates when it is chosen |
| A07 | Sign-in, session and passwords: not in this epic | none | N/A | none | none | Not applicable: sign-in and sessions belong to the staff sign-in epic; this epic reads the verified token only |
| A08 | After a revoke the signature of the certificate still verifies but the public check shows it as not valid | US-TEN03-004 | CertificateRevokeService.revoke | ST-TEN03-004-BE-04 | AC-SEC-TEN03-37-07 | Reuse DocumentSigner.verify (LLD-EPIC-PLT-01) |
| A09 | Opening a customer record and starting or downloading an export each write an audit entry with who, what, when and result | US-TEN03-002/US-TEN03-005 | CustomerReportController.record | ST-TEN03-002-BE-08 | AC-SEC-TEN03-36-09 | Reuse AuditInterceptor.intercept (LLD-EPIC-PLT-01) |
| A09 | A revoke writes an audit entry naming who revoked which serial number, with the reason, when and the result | US-TEN03-004 | CertificateRevokeService.revoke | ST-TEN03-004-BE-04 | AC-SEC-TEN03-37-06 | Reuse AuditWriter.record (LLD-EPIC-PLT-01) |
| A10 | Later phase. When the outside messaging service fails or is slow the call times out and retries stop after a stated number | US-TEN03-007 | SummaryMessageService.send | ST-TEN03-007-BE-07 | AC-SEC-TEN03-X-03 | Reuse OutsideCallClient.call (LLD-EPIC-PLT-01) |

The classes of the Reuse rows belong to LLD-EPIC-PLT-01 (section 3 register) or, where the row says so, to LLD-EPIC-CUS-01; the Class.method and sub-task are those of this epic's slice that calls the class. The one New row is `TemplateApprovalPolicy` (epic-specific, later phase).

## 8. Integration and Dependencies

### 8.1 What this epic needs from others

| Need | Status | Where used | How reached | Stand-in until it exists |
|---|---|---|---|---|
| Customer, stage and quiz tables and the masking class | Written in LLD-EPIC-CUS-01, -03 and -06 | Slice 2 | Read-only queries in `CustomerReportRepository`; `MobileMasker.forDisplay` | Test seeds tables and calls the masker directly |
| Decrypt a customer name (`FieldCipher.decrypt`) | Platform class missing; listed as a request in LLD-EPIC-CUS-01 | Slice 2 | `FieldCipher` of `libs/infrastructure` | Test seeds plain names |
| Certificate table and the issue and check classes | LLD-EPIC-CUS-07 (written; `CertificateRepository` ST-CUS07-001-BE-06, `CertificateCheckService` ST-CUS07-005-BE-05) | Slices 3 and 4 | `CertificateStorePort` | `InMemoryCertificateStore` |
| Dealers and groups | Written in LLD-EPIC-TEN-02 | Slices 1 and 6 | `DealerRepository.findPage`, `DealerGroupPolicy.groupsOf` | Test seeds dealers |
| Pass mark and question count; agreed targets | Written in LLD-EPIC-TEN-01; targets TBD-Future (TBD-TEN03-03) | Slices 1 and 6 | `TenantSettingsReader.programme`; `TargetReaderPort` | `InMemoryProgrammeSettings`, `InMemoryReportSources` |
| Assistant answer shares (approved, model, not answered) | TBD-Future (assistant knowledge epic EPIC-CNT-03, {blue}suggested TBD-TEN03-07{/blue}) | Slice 1 | `AssistantAnswerSharePort` | `InMemoryAssistantAnswerShare` |
| Awareness figures and reward distribution | Written in LLD-EPIC-CUS-06 and LLD-EPIC-RWD-01 (a grouped count is requested in RWD-01) | Slice 6 | `AwarenessFiguresPort`, `RewardDistributionPort` | `InMemoryReportSources` |
| Signed download address | Written in LLD-EPIC-CNT-01 | Slice 5 | `FileAddressPort.signDownload` | `InMemoryFileAddress` |
| Consent record, connector send and call | Written in LLD-EPIC-CUS-01 and LLD-EPIC-INT-02; WhatsApp is TBD-Future (TBD-TEN03-06) | Slice 7 | `ConsentService.isGiven`, `ConnectorSendPublisher.enqueue`, `ConnectorCallService.call` | `InMemoryTemplateApproval`, stand-in publisher |
| Role and permission tables | TBD-Future in PLT-01 (staff and access epic, now LLD-EPIC-STF-01) | All controllers | `RolePermissionReaderPort` (platform) | `InMemoryRolePermissionReader` |
| Deletion of a customer's data on request | TBD-Future (TBD-TEN03-04) | Slice 2 | none; counts are kept and personal data removed once decided | none |

### 8.2 What other epics need from this one

EPIC-CUS-07 (certificate): `CertificateStatusTransitions`, the `Revoked` status and the revoke columns, which its public check page reads; `CertificateStorePort` is implemented by its repository. EPIC-PLT-02 (readiness and go-live): none beyond reading the same tables. Every epic that writes a spreadsheet file for staff: `CsvCellEncoder.safe` (LLD-EPIC-DLR-01). EPIC-DLR-01 (dealer console): `DashboardPeriodPolicy.resolve` and `GroupComparison.compare` if it shows dealer figures.

### 8.3 Risks

| Risk | Effect | Answer |
|---|---|---|
| Grouped counts over the customer, stage, quiz and certificate tables are heavy for a large tenant | Slow dashboard | {blue}Suggested: indexes on tenant and dealer, a short cache of the figures for the period (`CachePort`, a few minutes), measure in the first sprint{/blue} |
| The report repositories read tables whose columns belong to other epics | A column rename breaks a report | Cited column names are those of the written LLDs; a shared contract test reads each table once |
| The customer name is encrypted and must be decrypted for a page of 100 | Cost and key use | One `FieldCipher.decrypt` per name on the page only; never the whole list |
| The revoke rules are not agreed with the tenant (TBD-TEN03-05) | Rework of the transition table | The table is data (`CertificateStatusTransitions`); a change is one file |

## 9. Build order

By dependency, not by story number (sprint allocation comes at sprint planning).

| Step | What | Slices | Needs |
|---|---|---|---|
| 1 | Report constants, period policy, read-only repositories, group comparison | 1, 2 (data parts) | dealer and settings classes (TEN-01, TEN-02) |
| 2 | Dashboard (query, transformer, controller) | 1 | step 1 |
| 3 | Customer list and record, masking, no-store, audit | 2 | step 1; customer classes of CUS-01 |
| 4 | Certificate register and revoke (port, transitions, services) | 3, 4 | platform status table; certificate store stand-in |
| 5 | Export (job table, message, builder, processor, services) | 5 | steps 3 and 4; outbox, file store, signed address |
| 6 | Programme report builder | 6 | step 1; source ports |
| 7 | Console pages: dashboard, customers, certificates | 8, 9, 10 | steps 2 to 5 (APIs); shared component set |
| 8 | WhatsApp summaries (later phase) | 7 | connector call and consent record; WhatsApp connector |

## 10. Test plan summary

Counted from the stories: 10 stories, 84 acceptance criteria (27 security criteria). The security tests (S) come one per criterion from section 7a.

| Type | Tool | Count | Where the result goes |
|---|---|---|---|
| Unit (J) | Vitest, `*.spec.ts` beside the class | 79 files (one per class with logic) | test results folder of the module |
| API (P) | Vitest with supertest, `backend/tests/api` | 34 (one per operation and per error code of the contract) | same |
| Contract (C) | contract test against `docs/openapi/admin.v1.json` | 7 | same |
| Security (S) | tests of section 7a, `backend/tests/rbac`, `backend/tests/tenancy` | 27 (one per criterion) | same |
| End-to-end (E) | Playwright, `frontend/tests/e2e` | 5 | same |
| UX | `frontend/tests/ux` | 16 (one per HF screen state of the front-end slices) | same |
| Workflow (WF-) and integration (IT-) journeys | the owning epics | WF journeys of the tenant results and the certificate revoke and check take part (owned by other epics) | - |

The dedicated OWASP (O), negative-case (N) and performance (F) suites are listed by name once their skills exist: {blue}O: the criteria of section 7a; N: one per refusal row of the steps tables; F: dashboard for a tenant with the largest expected customer count, and the export of the full customer list{/blue}.

## 11. Open points

{blue}Each point has a suggested answer; none is confirmed.{/blue}

| # | Point | Suggested answer |
|---|---|---|
| P-1 | Group, city and dealer filters of the dashboard are not fully described in the contract | Use the same lists as the dealer list (LLD-EPIC-TEN-02): city and group from `DealerGroupPolicy` and the dealer table |
| P-2 | Trends over time and the weekly series (TBD-TEN03-01) | Not built; add a `series` field to API-RES-01 when drawn |
| P-3 | No operation exists for the programme reports (TBD-TEN03-02) | Add operations to the contract file after the first release; `ProgrammeReportBuilder` is ready behind its service |
| P-4 | The stage `Completed` is shown beside Awareness, Education and Assessment (open point P-6 of the stories) | Show Completed only when all three are done and the quiz is passed |
| P-5 | Deletion of a customer's data on request (TBD-TEN03-04) | Keep counts, remove personal data; decide with the consent rules of the customer epic |
| P-6 | Customer name decryption needs `FieldCipher.decrypt` in the platform register | Add `FieldCipher` to LLD-EPIC-PLT-01 as the customer epic already requests |
| P-7 | Revoke rules (TBD-TEN03-05): list of reasons, undo, message to the customer, replacement | No undo, no message, no replacement in the first release |
| P-8 | `CsvCellEncoder.safe` is written by LLD-EPIC-DLR-01 in `libs/common` and is cited here, not copied | DLR-01 asks the platform owner to add it to the register; every file for staff uses it |
| P-9 | A grouped coupon count per tier and dealer is not in the reward register | Ask LLD-EPIC-RWD-01 to add `countByTier(dealerId, period)` to its coupon repository (read only) |
| P-10 | One export per type at a time (open point of the stories) | Refuse a second active export of the same type with a 409 that names the running job |
| P-11 | The WhatsApp provider and the summaries view (TBD-TEN03-06) | Later phase; ports and stand-ins only |

## 12. Version history

| Version | Date | Change |
|---|---|---|
| 0.1 | 29 Dec 2026 | First draft (pass 1) of the epic LLD |
| 0.1 rev. S20.1 | 29 Dec 2026 | Section 3a "Libraries from the HLD" and database items added |
