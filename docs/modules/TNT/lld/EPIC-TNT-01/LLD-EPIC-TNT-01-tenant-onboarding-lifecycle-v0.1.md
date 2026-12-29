# LLD · EPIC-TNT-01 Tenant onboarding and lifecycle

**Version 0.1** · 29 Dec 2026 · Draft for review · Pass 1 (design only; pseudo-code comes after acceptance)  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose, scope, status

This is the Low-Level Design of **EPIC-TNT-01**. It designs the **tenant record and its lifecycle**: list, create (with the default programme and the invitation of the first administrator), read with history, suspend, reactivate, offboard, the deletion of an offboarded tenant's customer data on the due date, and the checks that keep one tenant apart from another. Back-end slices are phase 1; the three platform screens (PLT-42, PLT-43, PLT-44) are phase 2. Security controls are **reused** from LLD-EPIC-PLT-01; the first administrator's invitation is the one of LLD-EPIC-STF-01.

| Item | Value |
|---|---|
| Stories | 11 (US-TNT01-001 to 011): 8 back end or integration (phase 1), 3 front end (phase 2) |
| Epic criteria | 27 (AC-SEC-TNT01-nn), all placed in section 7a |
| Contracts | 6 owned: API-PLT-01 to API-PLT-06; used from EPIC-STF-01: API-ACC-03 (resend invitation, from the creation screen) |
| Screens | PLT-42 (tenants), PLT-43 (create a tenant), PLT-44 (tenant details and lifecycle); 15 screen states; screens are phase 2 |
| Sources read | The epic and its stories; the platform security LLD (LLD-EPIC-PLT-01, the reuse register); the project structure v0.6; the back-end and front-end scaffold; the HLD; the contract files under `docs/openapi`; the high-fidelity pages named in the stories |
| Status | Draft v0.1 for review |

**Documents that do not exist yet.** There is **no coding and documentation standard** and **no foundation data model** in this project (those pipeline steps were deferred). So: (1) the limits of this LLD are those of the skill, **250 lines per class and 30 lines per method**; (2) the tables of section 5 are {blue}Suggested - to confirm{/blue} and move into the foundation data model when that step is done.

**Paths.** Back-end paths start at `source-code/backend`, front-end paths at `source-code/frontend`. A file-table row is one file, or one small folder unit named in the row (a repository folder holds `contract.ts`, `database.ts` and `index.ts`; a DTO row holds the request and the result class of one operation): one reserved ID per row, and the sub-task step may split it without changing the ID {blue}(point P-1){/blue}.

## 2. Approach in plain words

- **Reuse first.** Every security control is taken from the platform security classes of LLD-EPIC-PLT-01 (section 3, "Platform security classes (reuse register)"); this LLD never redesigns them. It writes only what is specific to its own operations and screens.
- **Thin controllers, small classes.** A controller has a route, a permission, a DTO and one service call (B4). One class, one file; 250 lines and 30 lines per method at most. Repositories are the only code that touches the database (B5).
- **One owner per contract.** The story that owns a contract owns its controller and service; other epics call the service, never copy it.
- **Assume, never block.** Work owned by a later or parallel epic is reached through a named port with a stand-in and marked TBD-Future (section 8).
- **Wording.** This is the secure coding baseline; nothing here claims a standard or certificate.
- **Use cases in the app, rules in the library.** A lifecycle action touches several libraries (tenants, staff, sessions, audit). The use cases `CreateTenantService`, `TenantLifecycleService` and `TenantOffboardingService` sit in `apps/admin-api/src/services` (structure: use-case services that join domain services); `libs/tenants` holds only the tenant rules (state table, history, short code) and imports no higher layer.
- **One state table.** Active, Suspended and Offboarded are the only states; `StatusTransitionPolicy` (platform) is given the table as data. A change writes the new state and one history row in the same transaction.
- **Sessions and effects after commit.** Sessions end through the platform `SessionEnd` and the mail goes out only after the data is committed (rollback leaves nothing behind).

## 3. Reuse and change register

### 3.1 What exists in the source today

| Item | What is there | Action | Why |
|---|---|---|---|
| backend/libs/tenants | `src/index.ts` and `src/module.ts` only (empty); LLD-EPIC-TNT-02 adds models, limits and usage | Keep, extend | Tenant record, state table, history, short code, retention, erasure steps |
| backend/libs/security | Empty module; PLT-01, PLT-02 and STF-01 fill it | Reuse | The suspended-tenant gate is `TenantOpenGuard` of LLD-EPIC-PLT-02; nothing is added here |
| backend/libs/staff | Empty module; filled by LLD-EPIC-STF-01 | Reuse | `InvitationService.inviteFirstAdministrator` and `StaffMailSender.sendInvitation` are called |
| backend/apps/admin-api | `main.ts`, `module.ts`, empty folders with `.gitkeep` | Keep, extend | Controllers in `controllers/tenants/`, DTOs, transformers; use-case services in `services/` |
| backend/apps/scheduler-job | `main.ts`, `module.ts`, `services/.gitkeep` | Keep, extend | `OffboardingDeletionJob` |
| backend/apps/control-panel | `main.ts`, `module.ts`; structure names a create-tenant command | Keep for now | Until the console is released the command tool may call `CreateTenantService` (decision P-6); not designed here |
| backend/config/ | Only `.gitkeep` | Extend | New `tenants.ts` (short code length 3 to 6, retention days, suspend reason length) |
| backend/migrations/, seeds/, scripts/ | Only `.gitkeep`; `scripts/` holds the structure checker | Extend | Four migrations; two small check scripts |
| backend/tests/tenancy, rbac, api | Only `.gitkeep` | Extend | Tenant isolation suite, role matrix entries, API tests |
| frontend/src/features/platform | Not in the scaffold (LLD-EPIC-TNT-02 also adds it) | New | Tenant list, create and details screens |
| frontend/src/app/(platform) | Not in the scaffold; rule F16 says later | New | Routes `platform/tenants`, `platform/tenants/new`, `platform/tenants/[tenantId]` (point P-3) |

### 3.2 Platform and domain

**Domain** (the tenant itself) except the two check scripts, which are **platform** protection added to the epic's register with the action "epic-specific". Nothing here is specific to one manufacturer (T4). Platform classes called are in section 3.4.

### 3.3 Story hint and class name

The stories name classes and libraries in their hints. Where this LLD uses another name, folder or library, the table says why. Nothing else changes.

| Story hint | In this LLD | Reason |
|---|---|---|
| libs/tenancy | libs/tenants | Structure v0.6 has `libs/tenants`; there is no `tenancy` lib |
| TenantService (libs/tenancy) | TenantQueryService (list, read), TenantRegistrationService (create rules), TenantStateService (state change), TenantStateReader (state for other libs); use cases in apps/admin-api/services | Read, create and state change are different jobs; B3 forbids `tenants` from importing `staff` and `core`, so the create and lifecycle flows are use cases in the app |
| TenantLifecycleService and TenantSuspensionGuard (libs/tenancy, libs/security) | TenantLifecycleService and TenantOffboardingService (apps/admin-api/services); the guard is `TenantOpenGuard` of LLD-EPIC-PLT-02, not written again | The service ends sessions (`SessionEnd` is in `core`, above `tenants`); LLD-EPIC-PLT-02 already designs the gate for suspended and offboarded tenants |
| OffboardingDeletionJob (apps/jobs) | OffboardingDeletionJob (apps/scheduler-job) | Structure v0.6 has no `apps/jobs`; timed jobs go in `scheduler-job` (B11) |
| TenantFilter and tenant-ready data model (libs/tenancy, libs/security) | PLT-01 classes TenantContext, BaseModel, RlsSession, TenantPolicyBuilder; here only TenantIsolationSuite, TenantTableCheck, TenantSpecificsCheck | The filter is the platform's; this epic proves it for its tables and adds the state gate |
| InvitationService hand-off (libs/identity) | FirstAdministratorHandoff (apps/admin-api/services), calling InvitationService and StaffMailSender of LLD-EPIC-STF-01 | Staff classes live in `libs/staff` |
| TenantsListPage, CreateTenantWizard, TenantDetailPage (features/platform-tenants) | Same classes in features/platform | Structure 2.2 names `platform` as the later feature; one feature for the platform console (also used by EPIC-TNT-02) |

### 3.4 Platform security classes this epic reuses (from LLD-EPIC-PLT-01)

Names, folders and methods are those of the register in section 3 of LLD-EPIC-PLT-01. Nothing is added to the platform except what the open points ask for. The second column says where this epic calls or configures the class.

| Platform class | Slices that call or configure it |
|---|---|
| AccessDeniedException | 1 |
| AuditWriter | 2, 3, 4, 5, 6 |
| BaseModel | 7 |
| ConfirmDialog | 9, 11 |
| FailClosedRunner | 4, 7 |
| HmacSigner | 2, 3 |
| IdempotencyInterceptor | 2, 4, 5 |
| LogMasker | 2, 4 |
| OutboxWriter | 2 |
| OutputEncoder | 2, 9, 10, 11 |
| OutsideCallClient | 8 |
| RbacMatrix | 4 |
| RequestLimitsPolicy | 1 |
| RequirePermission | 1, 2, 3, 4, 5 |
| ResponseMapper | 2, 3 |
| RetryPolicy | 8 |
| RlsSession | 7 |
| RouteGuard | 1, 2, 3, 4, 5 |
| SafeHeaderValue | 2, 4 |
| SearchTerm | 1 |
| SecretsStorePort | 6 |
| SecurityEventEmitter | 3 |
| SessionEnd | 4, 5 |
| SessionGuard | 7 |
| SortFilterWhitelist | 1 |
| StatusTransitionPolicy | 4, 5 |
| StrictValidationPipe | 2, 4, 5 |
| TenancyProbe | 7 |
| TenantContext | 7 |
| TenantContextInterceptor | 7 |
| TenantPolicyBuilder | 7 |
| TokenFactory | 2 |
| TransactionHelper | 2, 4, 5, 6 |
| TransitionTable | 4 |
| ValidationFailedException | 2 |

### Epic classes other epics may call (register of this epic)

Names and methods are stable once this LLD is accepted.

| Class | Folder | Methods | How another epic uses it | Sub-task |
|---|---|---|---|---|
| TenantQueryService | `backend/libs/tenants/src/services/` | list, tiles | Platform page of tenants with counts; the tiles (tenants per state, customers across tenants). | ST-TNT01-001-BE-04 |
| TenantFootprintPort | `backend/libs/tenants/src/ports/` | countsFor | Dealer and customer counts per tenant; dealer counts come from DealerRepository.countByStatus (LLD-EPIC-TEN-02, ST-TEN02-001-BE-04); no customer count exists yet in LLD-EPIC-CUS-01 (point P-11); platform-scope read. | ST-TNT01-001-BE-05 |
| TenantRepository | `backend/libs/tenants/src/repositories/tenant/` | findById, findByCodeIgnoringCase, page, countByState, insert, setState | One repository folder; no other lib reads the tenant table. | ST-TNT01-001-BE-07 |
| CreateTenantService | `backend/apps/admin-api/src/services/` | create | Use case that creates a tenant; the control-panel command may call it (point P-6). | ST-TNT01-002-BE-04 |
| ShortCodePolicy | `backend/libs/tenants/src/policies/` | assertFormat, assertFree, matches | Short code rules; `matches(typed, code)` ignores case (used by offboarding). | ST-TNT01-002-BE-06 |
| DefaultProgrammePort | `backend/libs/tenants/src/ports/` | create | Writes the tenant's default programme; written over ProgrammeDefaults (LLD-EPIC-TEN-01, ST-TEN01-003-BE-01) and ProgrammeSettingsService.save (ST-TEN01-003-BE-08); LLD-EPIC-TEN-01 has no create operation of this name (point P-11). | ST-TNT01-002-BE-07 |
| TenantsConfig | `backend/config/` | values | Short code length, retention days, reason length. | ST-TNT01-002-BE-13 |
| TenantHistoryVerifier | `backend/libs/tenants/src/services/` | verify | Recomputes the chain of one tenant; a changed or removed row is reported. | ST-TNT01-003-BE-04 |
| TenantLifecycleService | `backend/apps/admin-api/src/services/` | suspend, reactivate | Use case for state changes other than offboarding. | ST-TNT01-004-BE-03 |
| TenantStateService | `backend/libs/tenants/src/services/` | change | The one place a tenant state changes (state table, row lock, history). | ST-TNT01-004-BE-04 |
| TenantStateReader | `backend/libs/tenants/src/services/` | stateOf, exists, listPage | Read the state of a tenant (cached briefly); used by staff sign-in, the suspension guard and the usage report. | ST-TNT01-004-BE-05 |
| TenantStatus | `backend/libs/tenants/src/enums/` | (enum: Active, Suspended, Offboarded; maps Active to `open` of LLD-EPIC-PLT-02) | Owner of the tenant status values (LLD-EPIC-PLT-02 point P-4 asks this epic to confirm them). | ST-TNT01-004-BE-07 |
| TenantNoticePort | `backend/libs/tenants/src/ports/` | notifyAdministrators | TBD-TNT01-04: tells the tenant administrators of a suspension or reactivation; stand-in until the notification path exists. | ST-TNT01-004-BE-09 |
| RetentionPolicy | `backend/libs/tenants/src/policies/` | deletionDate | Deletion date from the offboarding date and the retention days (TBD-TNT01-05). | ST-TNT01-005-BE-04 |
| TenantKeyRevokerPort | `backend/libs/tenants/src/ports/` | revokeAll | Revokes the API keys of a tenant; implemented by the integrations epic (later phase); stand-in marks nothing. | ST-TNT01-005-BE-07 |
| TenantErasureStepPort | `backend/libs/tenants/src/ports/` | name, erase | Each library that holds tenant data (customers, progress, coupons, keys) registers one step; steps must be repeatable. | ST-TNT01-006-BE-03 |
| TenantIsolationSuite | `backend/tests/tenancy/` | run | Add each new tenant-owned resource of an epic to the probe list. | ST-TNT01-007-BE-01 |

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

**Database items.** Tables of section 5: `tenant`, `tenant_history`, `offboarding_record`, `tenant_deletion_step`. For each table this epic owns: a Knex migration with a timestamp name (up and down), a row-level policy through `TenantPolicyBuilder` when the table holds tenant data, an ObjectionJS model, a repository on Knex behind its contract, wiring at run time, and an integration test on PostgreSQL run as the application role (not superuser, not table owner).

## 4. Architecture

### 4.1 Back-end layers and classes

```mermaid
flowchart TB
  subgraph APPS["apps/admin-api and scheduler-job"]
    C["TenantListController, TenantCreateController, TenantDetailController, TenantLifecycleController, TenantOffboardController"]
    U["use cases: CreateTenantService, TenantLifecycleService, TenantOffboardingService, FirstAdministratorHandoff"]
    J["OffboardingDeletionJob (scheduler-job)"]
  end
  subgraph CORE["application core (cited)"]
    G["RouteGuard, SessionEnd (libs/core), TenantOpenGuard (LLD-EPIC-PLT-02)"]
  end
  subgraph STAFF["domain: libs/staff (EPIC-STF-01, cited)"]
    I["InvitationService.inviteFirstAdministrator, StaffMailSender.sendInvitation"]
  end
  subgraph TEN["domain: libs/tenants"]
    S["TenantQueryService, TenantDetailService, TenantRegistrationService, TenantStateService, TenantStateReader, TenantDataEraser"]
    P["ShortCodePolicy, ReasonTextPolicy, RetentionPolicy, TenantTransitions"]
    H["TenantHistoryWriter, TenantHistoryVerifier"]
    R["Repositories: tenant, tenant-history, offboarding-record, tenant-deletion-step"]
  end
  subgraph TECH["technical (cited)"]
    T["TransactionHelper, AuditWriter, OutboxWriter, HmacSigner"]
  end
  APPS --> CORE
  APPS --> STAFF
  APPS --> TEN
  STAFF --> TEN
  TEN --> TECH
```

An arrow means "may import" (B3). `libs/staff` may import `libs/tenants` (it reads the tenant state at sign-in); `libs/tenants` never imports `libs/staff`: the app-level use case joins them. The models and usage services of EPIC-TNT-02 (`TenantModelMappingService`, `UsageReportService`) also sit in `libs/tenants` and are called by `TenantDetailService`.

### 4.2 Tenant state (the one lifecycle of this epic)

```mermaid
stateDiagram-v2
  [*] --> Active: CreateTenantService.create
  Active --> Suspended: TenantLifecycleService.suspend (reason, sessions ended)
  Suspended --> Active: TenantLifecycleService.reactivate
  Active --> Offboarded: TenantOffboardingService.offboard (reason and typed code)
  Suspended --> Offboarded: TenantOffboardingService.offboard
  Offboarded --> Offboarded: OffboardingDeletionJob (data deleted on the due date, record kept)
  Offboarded --> [*]
```

### 4.3 Front-end folders

`frontend/src/features/platform/` (shared with LLD-EPIC-TNT-02): `components/TenantsListPage`, `TenantSummaryTiles`, `TenantsTable`, `SuspendDialog`, `CreateTenantWizard`, `CompanyStep`, `ProgrammeStep`, `FirstAdminStep`, `ReviewStep`, `CreateResultNotice`, `TenantDetailPage`, `TenantDetailsCard`, `HistoryTable`, `OffboardDialog`; `hooks/useTenants.ts`, `useSuspendTenant.ts`, `useReactivateTenant.ts`, `useCreateTenant.ts`, `useTenant.ts`, `useOffboardTenant.ts`; `services/tenants.service.ts`; `schemas/createTenantSchema.ts`, `offboardSchema.ts`; and thin routes `src/app/(platform)/platform/tenants/page.tsx`, `.../tenants/new/page.tsx`, `.../tenants/[tenantId]/page.tsx` (a `TenantDetailRoute` reads the parameter, F3). Component folders hold `Name.tsx` and `index.ts` (F2); addresses live in `src/constants/addressMap.ts` (F18); server data through TanStack Query hooks (F8).

## 5. Data

The foundation data model does not exist yet (step deferred). {blue}Suggested - to confirm: the tables this epic needs, to be merged into the foundation data model later. Tenant and its history are platform-owned (no `tenant_id`, T1); the default programme is written through a port into the table of the programme settings epic.{/blue}

{blue}

| Table | Library (owner) | Main columns | Rule | Criteria |
|---|---|---|---|---|
| tenant | libs/tenants (platform-owned) | id, name, short_code (unique ignoring case), region, default_language, programme_name, timezone (default Asia/Kolkata), state (Active, Suspended, Offboarded), created_at, created_by | No tenant_id; short code letters only, 3 to 6 | 42-03, 43-02 |
| tenant_history | libs/tenants (platform-owned) | id, tenant_id (key), change, from_state, to_state, by_user, reason, at, prev_hash, hash | Append only; every row chained to the one before with HmacSigner | 44-08 |
| offboarding_record | libs/tenants (platform-owned) | tenant_id, reason, by_user, at, deletion_due_on, data_deleted_at | Kept after the data is deleted | 44-05, 44-06 |
| tenant_deletion_step | libs/tenants (platform-owned) | tenant_id, step, done_at | Lets the deletion job repeat safely | 44-06 |
| Tables of other epics (called or read only) | staff (STF-01), programme settings (TEN-01, written), audit (PLT-01) | staff_user and staff_invitation (first administrator), default programme row, audit_entry | Written only through InvitationService, DefaultProgrammePort and AuditWriter | - |

{/blue}

Read and write per story (tables of other epics are read only):

| Story | Reads | Writes |
|---|---|---|
| 001 | tenant, dealer and customer counts (TenantFootprintPort) | none |
| 002 | tenant (short code check) | tenant, tenant_history, programme row (port), staff_user and staff_invitation (STF-01), audit_entry, staff_mail_record (STF-01) |
| 003 | tenant, tenant_history, model summary and usage summary (EPIC-TNT-02), offboarding_record | none |
| 004 | tenant (locked row) | tenant, tenant_history, session (ended), audit_entry |
| 005 | tenant (locked row) | tenant, offboarding_record, tenant_history, key revocation (port), session (ended), audit_entry |
| 006 | tenant, offboarding_record, tenant_deletion_step | tenant-owned data of the tenant (through erasure steps), tenant_deletion_step, offboarding_record, audit_entry |
| 007 | every tenant-owned table | none |
| 008 | none | staff_mail_record (STF-01) |
| 009 to 011 | none (screens use the operations above) | none |

## 5a. Schema corrections from the HLD data dictionary check (29 Dec 2026)

The migrations stay the authority. Existing migrations are not edited: a built table is changed by a new migration. Where this section and section 5 differ, this section applies. To be planned in a sprint; not built yet.

| Table | Change | Files | Sub-task |
|---|---|---|---|
| `tenant` | `timezone`, default Asia/Kolkata | tenant migration | existing |

## 6. Slices

A **slice is one story** (back-end slices are phase 1; front-end slices carry **(phase 2)** and list their screens, states and components). 11 slices, 85 files (sub-tasks), 85 classes. Sub-task kinds: **BE** back-end code (56), **FE** front-end code (26), **IN** infrastructure, pipeline and document items (3). A migration is listed as a class named `<Name>Migration` so that it has an ID. Each class is planned within 250 lines and each method within 30 lines.

### Slice 1: List every tenant with its state (US-TNT01-001)

Story: Platform administrator lists all tenants with their state (phase 1). Size: Medium. Contracts owned: API-PLT-01. Criteria served: 42-01, 42-03, 42-04 (AC-SEC-TNT01-nn).

TBD-TNT01-02: the summary tiles come in the list answer; chips are not drawn.

Platform classes called by this slice (LLD-EPIC-PLT-01): RouteGuard, RequirePermission, SortFilterWhitelist, RequestLimitsPolicy, SearchTerm, AccessDeniedException.

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-TNT01-001-BE-01 | `backend/apps/admin-api/src/controllers/tenants/tenant-list.controller.ts` | TenantListController: list | 42-01 | API-PLT-01 | new |
| ST-TNT01-001-BE-02 | `backend/apps/admin-api/src/dtos/tenants/tenant-list-query.dto.ts` | TenantListQueryDto: (query class: page, sort, filter, search; result class) | 42-03, 42-04 | API-PLT-01 | new |
| ST-TNT01-001-BE-03 | `backend/apps/admin-api/src/transformer/tenant-list.transformer.ts` | TenantListTransformer: toPage |  | API-PLT-01 | new |
| ST-TNT01-001-BE-04 | `backend/libs/tenants/src/services/tenant-query.service.ts` | TenantQueryService: list, tiles | 42-03, 42-04 | none | new |
| ST-TNT01-001-BE-05 | `backend/libs/tenants/src/ports/tenant-footprint.port.ts` | TenantFootprintPort: countsFor |  | none | new |
| ST-TNT01-001-BE-06 | `backend/libs/tenants/src/ports/tenant-footprint.fakes.ts` | InMemoryTenantFootprint: countsFor, seed |  | none | new |
| ST-TNT01-001-BE-07 | `backend/libs/tenants/src/repositories/tenant/contract.ts` | TenantRepository: findById, findByCodeIgnoringCase, page, countByState, insert, setState | 42-03 | none | new |
| ST-TNT01-001-BE-08 | `backend/libs/tenants/src/models/tenant.model.ts` | Tenant: (model, platform-owned) |  | none | new |
| ST-TNT01-001-BE-09 | `backend/migrations/YYYYMMDDHHmm_create_tenant.ts` | CreateTenantMigration: up, down |  | none | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| TenantQueryService.list | 1 **SortFilterWhitelist.assertSort and assertFilter; RequestLimitsPolicy.assertWithin(pageSize): an unknown name is refused, a page beyond the limit is limited.** 2 **The search text goes through SearchTerm.toLikePattern so hostile text is plain text.** 3 TenantRepository.page with the state filter and sort. 4 TenantFootprintPort.countsFor the page; TenantRepository.countByState for the tiles. 5 Return the page with the cursor. | SortFilterWhitelist.assertSort, SearchTerm.toLikePattern, RequestLimitsPolicy.assertWithin, TenantRepository.page, TenantFootprintPort.countsFor |
| TenantListController.list | Permission `platform.tenants.read`: **only a Platform Administrator passes RouteGuard; a Tenant Administrator, Content Owner or customer token is refused and logged.** One call to the service. | RouteGuard.canActivate |

### Slice 2: Create a tenant and invite its first administrator (US-TNT01-002)

Story: Platform administrator creates a tenant and invites its first administrator (phase 1). Size: High. Contracts owned: API-PLT-02. Criteria served: 43-01, 43-02, 43-03, 43-04, 43-05, 43-06, 43-07, 43-09, 44-08 (AC-SEC-TNT01-nn).

TBD-TNT01-01: the e-mail provider is chosen in the HLD; the hand-off uses the staff mail sender of LLD-EPIC-STF-01. The control-panel command is not designed here.

Platform classes called by this slice (LLD-EPIC-PLT-01): RouteGuard, RequirePermission, IdempotencyInterceptor, StrictValidationPipe, ValidationFailedException, TransactionHelper, AuditWriter, SafeHeaderValue, ResponseMapper, LogMasker, HmacSigner, TokenFactory.

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-TNT01-002-BE-01 | `backend/apps/admin-api/src/controllers/tenants/tenant-create.controller.ts` | TenantCreateController: create | 43-01, 43-04 | API-PLT-02 | new |
| ST-TNT01-002-BE-02 | `backend/apps/admin-api/src/dtos/tenants/create-tenant.dto.ts` | CreateTenantDto: (request and result classes) | 43-02, 43-03 | API-PLT-02 | new |
| ST-TNT01-002-BE-03 | `backend/apps/admin-api/src/transformer/tenant-create.transformer.ts` | TenantCreateTransformer: toResult | 43-06 | API-PLT-02 | new |
| ST-TNT01-002-BE-04 | `backend/apps/admin-api/src/services/create-tenant.service.ts` | CreateTenantService: create | 43-03, 43-05, 43-07, 43-09 | none | new |
| ST-TNT01-002-BE-05 | `backend/libs/tenants/src/services/tenant-registration.service.ts` | TenantRegistrationService: register | 43-02 | none | new |
| ST-TNT01-002-BE-06 | `backend/libs/tenants/src/policies/short-code.policy.ts` | ShortCodePolicy: assertFormat, assertFree, matches | 43-02 | none | new |
| ST-TNT01-002-BE-07 | `backend/libs/tenants/src/ports/default-programme.port.ts` | DefaultProgrammePort: create |  | none | new |
| ST-TNT01-002-BE-08 | `backend/libs/tenants/src/ports/default-programme.fakes.ts` | InMemoryDefaultProgramme: create |  | none | new |
| ST-TNT01-002-BE-09 | `backend/libs/tenants/src/services/tenant-history-writer.service.ts` | TenantHistoryWriter: append | 44-08 | none | new |
| ST-TNT01-002-BE-10 | `backend/libs/tenants/src/repositories/tenant-history/contract.ts` | TenantHistoryRepository: append, lastHash, listNewestFirst | 44-08 | none | new |
| ST-TNT01-002-BE-11 | `backend/libs/tenants/src/models/tenant-history.model.ts` | TenantHistory: (model, platform-owned, append only) |  | none | new |
| ST-TNT01-002-BE-12 | `backend/libs/tenants/src/errors/short-code-taken.exception.ts` | ShortCodeTakenException: (409 SHORT_CODE_TAKEN, names the owner) |  | none | new |
| ST-TNT01-002-BE-13 | `backend/config/tenants.ts` | TenantsConfig: values |  | none | new |
| ST-TNT01-002-BE-14 | `backend/migrations/YYYYMMDDHHmm_create_tenant_history.ts` | CreateTenantHistoryMigration: up, down |  | none | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| CreateTenantService.create | 1 **Role check by the route; fields checked by the DTO (type, length, format, range) and ShortCodePolicy.assertFormat (letters only, 3 to 6): a wrong field is refused with its name and nothing is saved.** 2 ShortCodePolicy.assertFree (ignores case; the answer names the owner). 3 **In one transaction (TransactionHelper.run): TenantRegistrationService.register, TenantHistoryWriter.append, DefaultProgrammePort.create, InvitationService.inviteFirstAdministrator, AuditWriter.record: a failing step undoes all of them.** 4 After the commit FirstAdministratorHandoff.send(ticket) (slice 8). 5 **Names go through SafeHeaderValue.clean before any e-mail; screens show them through OutputEncoder.** 6 A repeat with the same Idempotency-Key returns the first answer: one tenant, one invitation. | ShortCodePolicy.assertFormat, ShortCodePolicy.assertFree, TransactionHelper.run, TenantRegistrationService.register, TenantHistoryWriter.append, DefaultProgrammePort.create, InvitationService.inviteFirstAdministrator, AuditWriter.record, FirstAdministratorHandoff.send |
| TenantCreateTransformer.toResult | Return only id, short code, name and `invitationSent`; **the administrator's e-mail is not repeated, is masked in logs (LogMasker) and shown only to platform administrators and that tenant's administrators.** | ResponseMapper.map, LogMasker.mask |
| TenantHistoryWriter.append | Write one row per change (change, who, when, why) chained to the previous row: the hash covers the previous hash and the row, signed with HmacSigner.sign. Append only. | TenantHistoryRepository.lastHash, HmacSigner.sign |

```mermaid
sequenceDiagram
  participant B as Platform console
  participant C as TenantCreateController
  participant U as CreateTenantService
  participant TX as TransactionHelper
  participant RG as TenantRegistrationService
  participant H as TenantHistoryWriter
  participant PG as DefaultProgrammePort
  participant IV as InvitationService (STF-01)
  participant AU as AuditWriter
  participant HO as FirstAdministratorHandoff
  B->>C: POST create tenant (Idempotency-Key)
  C->>U: create(request)
  U->>TX: run(fn)
  TX->>RG: register (short code free, tenant row)
  RG->>H: append (created)
  TX->>PG: create default programme
  TX->>IV: inviteFirstAdministrator (user, invitation, ticket)
  TX->>AU: record
  TX-->>U: commit
  U->>HO: send(ticket) after commit
  HO-->>U: invitationSent or failed
  U-->>B: 201 tenant, invitationSent
```

### Slice 3: Read one tenant with its history (US-TNT01-003)

Story: Platform administrator reads one tenant with its history (phase 1). Size: Medium. Contracts owned: API-PLT-03. Criteria served: 44-01, 44-08, 44-09 (AC-SEC-TNT01-nn).

TBD-TNT01-05: `deletionDueOn` comes from the retention period (90 days assumed until the owner decides Q-020).

Platform classes called by this slice (LLD-EPIC-PLT-01): RouteGuard, RequirePermission, HmacSigner, SecurityEventEmitter, AuditWriter, ResponseMapper.

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-TNT01-003-BE-01 | `backend/apps/admin-api/src/controllers/tenants/tenant-detail.controller.ts` | TenantDetailController: read | 44-01 | API-PLT-03 | new |
| ST-TNT01-003-BE-02 | `backend/apps/admin-api/src/transformer/tenant-detail.transformer.ts` | TenantDetailTransformer: toResult |  | API-PLT-03 | new |
| ST-TNT01-003-BE-03 | `backend/libs/tenants/src/services/tenant-detail.service.ts` | TenantDetailService: read | 44-09 | none | new |
| ST-TNT01-003-BE-04 | `backend/libs/tenants/src/services/tenant-history-verifier.service.ts` | TenantHistoryVerifier: verify | 44-08 | none | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| TenantDetailService.read | 1 TenantRepository.findById (standard not-found otherwise). 2 TenantFootprintPort.countsFor for dealers and customers. 3 TenantModelMappingService.read and UsageReportService.forTenant (EPIC-TNT-02, same library) for the model summary and the usage summary. 4 OffboardingRecordRepository.find for `deletionDueOn`. 5 TenantHistoryRepository.listNewestFirst, then TenantHistoryVerifier.verify; on a broken chain the answer carries `historyIntact: false` and a security event is emitted. | TenantRepository.findById, TenantFootprintPort.countsFor, TenantModelMappingService.read, UsageReportService.forTenant, OffboardingRecordRepository.find, TenantHistoryVerifier.verify, SecurityEventEmitter.emit |
| TenantHistoryVerifier.verify | Walk the chain from the first row: **recompute each hash with HmacSigner.verify over the previous hash and the row; the first mismatch is a changed or removed entry.** | HmacSigner.verify, TenantHistoryRepository.listNewestFirst |

### Slice 4: Suspend and reactivate a tenant (US-TNT01-004)

Story: Platform administrator suspends and reactivates a tenant (phase 1). Size: High. Contracts owned: API-PLT-04, API-PLT-05. Criteria served: 42-01, 42-02, 42-05, 42-06, 42-07, 44-01, 44-02, 44-03, 44-05, 44-07, 44-09, X-01 (AC-SEC-TNT01-nn).

TBD-TNT01-03: the 'programme paused' message for customers is a customer-app page; the guard answers `TENANT_SUSPENDED` and the page is the customer epic's.

Platform classes called by this slice (LLD-EPIC-PLT-01): RouteGuard, RequirePermission, IdempotencyInterceptor, StrictValidationPipe, StatusTransitionPolicy, TransitionTable, TransactionHelper, AuditWriter, SessionEnd, SafeHeaderValue, RbacMatrix.

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-TNT01-004-BE-01 | `backend/apps/admin-api/src/controllers/tenants/tenant-lifecycle.controller.ts` | TenantLifecycleController: suspend, reactivate | 42-01, 42-02, 42-05, 44-01, 44-03 | API-PLT-04, API-PLT-05 | new |
| ST-TNT01-004-BE-02 | `backend/apps/admin-api/src/dtos/tenants/suspend-tenant.dto.ts` | SuspendTenantDto: (request class: reason) | 44-05 | API-PLT-04 | new |
| ST-TNT01-004-BE-03 | `backend/apps/admin-api/src/services/tenant-lifecycle.service.ts` | TenantLifecycleService: suspend, reactivate | 42-06, 42-07, 44-07, 44-09 | API-PLT-04, API-PLT-05 | new |
| ST-TNT01-004-BE-04 | `backend/libs/tenants/src/services/tenant-state.service.ts` | TenantStateService: change | 44-02 | none | new |
| ST-TNT01-004-BE-05 | `backend/libs/tenants/src/services/tenant-state-reader.service.ts` | TenantStateReader: stateOf, exists, listPage | X-01 | none | new |
| ST-TNT01-004-BE-06 | `backend/libs/tenants/src/constants/tenant-transitions.constants.ts` | TenantTransitions: table | 44-02 | none | new |
| ST-TNT01-004-BE-07 | `backend/libs/tenants/src/enums/tenant-status.enum.ts` | TenantStatus: (enum: Active, Suspended, Offboarded; maps Active to `open` of LLD-EPIC-PLT-02) |  | none | new |
| ST-TNT01-004-BE-08 | `backend/libs/tenants/src/policies/reason-text.policy.ts` | ReasonTextPolicy: clean | 44-05 | none | new |
| ST-TNT01-004-BE-09 | `backend/libs/tenants/src/ports/tenant-notice.port.ts` | TenantNoticePort: notifyAdministrators |  | none | new |
| ST-TNT01-004-BE-10 | `backend/libs/tenants/src/ports/tenant-notice.fakes.ts` | InMemoryTenantNotice: notifyAdministrators |  | none | new |
| ST-TNT01-004-BE-11 | `backend/tests/rbac/tenant-rbac.ts` | TenantRbacMatrix: register | 42-02 | none | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| TenantLifecycleService.suspend | 1 TenantStateService.change(tenant, Suspended, reason) in one transaction (TransactionHelper.run): **row lock, StatusTransitionPolicy.assertAllowed with TenantTransitions, new state, one history row** (a repeat finds the state already set: no second row; IdempotencyInterceptor returns the first answer). 2 AuditWriter.record with who, what, when, reason and result. 3 After the commit **SessionEnd.end(tenant, 'tenant suspended') ends every session of the tenant** and TenantStateReader's cache is cleared. 4 TenantNoticePort.notifyAdministrators. | TenantStateService.change, TransactionHelper.run, AuditWriter.record, SessionEnd.end, TenantNoticePort.notifyAdministrators |
| TenantStateService.change | 1 TenantRepository.findById with lock. 2 **StatusTransitionPolicy.assertAllowed(TenantTransitions.table, from, to): a change not allowed is refused and the state is unchanged.** 3 **ReasonTextPolicy.clean (plain text, line breaks removed from log lines).** 4 TenantRepository.setState; TenantHistoryWriter.append. | StatusTransitionPolicy.assertAllowed, ReasonTextPolicy.clean, TenantRepository.setState, TenantHistoryWriter.append |
| TenantLifecycleService.reactivate | Same steps for Suspended to Active; no session is restored (people sign in again); audit entry; notice to the tenant administrators. | TenantStateService.change, AuditWriter.record |

### Slice 5: Offboard a tenant (US-TNT01-005)

Story: Platform administrator offboards a tenant (phase 1). Size: High. Contracts owned: API-PLT-06. Criteria served: 42-01, 44-01, 44-02, 44-03, 44-04, 44-05, 44-07, 44-09 (AC-SEC-TNT01-nn).

TBD-TNT01-05: retention 90 days is assumed until the owner decides Q-020. Offboarding removes nothing at once; the deletion is slice 6.

Platform classes called by this slice (LLD-EPIC-PLT-01): RouteGuard, RequirePermission, IdempotencyInterceptor, StrictValidationPipe, StatusTransitionPolicy, TransactionHelper, AuditWriter, SessionEnd.

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-TNT01-005-BE-01 | `backend/apps/admin-api/src/controllers/tenants/tenant-offboard.controller.ts` | TenantOffboardController: offboard | 42-01, 44-01, 44-03 | API-PLT-06 | new |
| ST-TNT01-005-BE-02 | `backend/apps/admin-api/src/dtos/tenants/offboard-tenant.dto.ts` | OffboardTenantDto: (request class: reason, typed code) | 44-05 | API-PLT-06 | new |
| ST-TNT01-005-BE-03 | `backend/apps/admin-api/src/services/tenant-offboarding.service.ts` | TenantOffboardingService: offboard | 44-04, 44-07, 44-09, 44-02 | API-PLT-06 | new |
| ST-TNT01-005-BE-04 | `backend/libs/tenants/src/policies/retention.policy.ts` | RetentionPolicy: deletionDate |  | none | new |
| ST-TNT01-005-BE-05 | `backend/libs/tenants/src/repositories/offboarding-record/contract.ts` | OffboardingRecordRepository: save, find, markDeleted |  | none | new |
| ST-TNT01-005-BE-06 | `backend/libs/tenants/src/models/offboarding-record.model.ts` | OffboardingRecord: (model, platform-owned) |  | none | new |
| ST-TNT01-005-BE-07 | `backend/libs/tenants/src/ports/tenant-key-revoker.port.ts` | TenantKeyRevokerPort: revokeAll |  | none | new |
| ST-TNT01-005-BE-08 | `backend/libs/tenants/src/ports/tenant-key-revoker.fakes.ts` | InMemoryTenantKeyRevoker: revokeAll |  | none | new |
| ST-TNT01-005-BE-09 | `backend/migrations/YYYYMMDDHHmm_create_offboarding_record.ts` | CreateOffboardingRecordMigration: up, down |  | none | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| TenantOffboardingService.offboard | 1 Role by the route; **ReasonTextPolicy.clean on the reason; ShortCodePolicy.matches(typedCode, shortCode) ignoring case.** 2 In one transaction (TransactionHelper.run): TenantStateService.change(Offboarded) (**not allowed from this state: refused, state unchanged**), OffboardingRecordRepository.save with RetentionPolicy.deletionDate, history row, TenantKeyRevokerPort.revokeAll, AuditWriter.record: **if any step fails every earlier write is undone and the caller gets the standard error.** 3 After the commit SessionEnd.end(tenant, 'tenant offboarded'). 4 Answer with the deletion date. **A double click or retry (same Idempotency-Key) has no second effect.** | ReasonTextPolicy.clean, ShortCodePolicy.matches, TransactionHelper.run, TenantStateService.change, OffboardingRecordRepository.save, RetentionPolicy.deletionDate, TenantKeyRevokerPort.revokeAll, AuditWriter.record, SessionEnd.end |

### Slice 6: Delete an offboarded tenant's customer data and keys on the due date (US-TNT01-006)

Story: Platform deletes an offboarded tenant's customer data and keys on the due date (phase 1). Size: Medium. Contracts owned: none. Criteria served: 44-06 (AC-SEC-TNT01-nn).

Customer, progress and coupon data are owned by other epics; each should register its erasure step; no LLD holds an erasure step yet (TBD-Future, point P-11). The runbook is a document item (IN).

Platform classes called by this slice (LLD-EPIC-PLT-01): AuditWriter, TransactionHelper, SecretsStorePort.

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-TNT01-006-BE-01 | `backend/apps/scheduler-job/src/services/offboarding-deletion.service.ts` | OffboardingDeletionJob: run |  | none | new |
| ST-TNT01-006-BE-02 | `backend/libs/tenants/src/services/tenant-data-eraser.service.ts` | TenantDataEraser: eraseStep, markDeleted | 44-06 | none | new |
| ST-TNT01-006-BE-03 | `backend/libs/tenants/src/ports/tenant-erasure-step.port.ts` | TenantErasureStepPort: name, erase |  | none | new |
| ST-TNT01-006-BE-04 | `backend/libs/tenants/src/ports/tenant-erasure-step.fakes.ts` | InMemoryErasureStep: name, erase |  | none | new |
| ST-TNT01-006-BE-05 | `backend/libs/tenants/src/repositories/tenant-deletion-step/contract.ts` | TenantDeletionStepRepository: isDone, markDone |  | none | new |
| ST-TNT01-006-BE-06 | `backend/libs/tenants/src/models/tenant-deletion-step.model.ts` | TenantDeletionStep: (model) |  | none | new |
| ST-TNT01-006-BE-07 | `backend/migrations/YYYYMMDDHHmm_create_tenant_deletion_step.ts` | CreateTenantDeletionStepMigration: up, down |  | none | new |
| ST-TNT01-006-IN-01 | `docs/runbooks/tenant-offboarding-runbook.md` | TenantOffboardingRunbook: (document: order of steps, backup expiry, how to prove deletion) | 44-06 | none | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| OffboardingDeletionJob.run | 1 Select Offboarded tenants whose deletion date has passed and are not marked deleted (OffboardingRecordRepository.find). 2 For each registered TenantErasureStepPort: skip when TenantDeletionStepRepository.isDone, else TenantDataEraser.eraseStep; **each step can be run again without harm**. 3 When all steps are done TenantDataEraser.markDeleted (the record and the history stay) and AuditWriter.record. | OffboardingRecordRepository.find, TenantDeletionStepRepository.isDone, TenantDataEraser.eraseStep, TenantDataEraser.markDeleted, AuditWriter.record |
| TenantDataEraser.eraseStep | **Delete customer data, progress, coupons and the tenant's keys (provider keys through SecretsStorePort.remove of LLD-EPIC-TNT-02); no personal data of customers stays in backups beyond the stated retention period** (backup expiry is set by the platform foundation epic and walked through in the runbook). | TenantErasureStepPort.erase, SecretsStorePort.remove |

### Slice 7: Tenants are kept apart and tenant specifics stay data (proofs and gates) (US-TNT01-007)

Story: Platform keeps every tenant apart and holds tenant specifics only as tenant data (phase 1). Size: Medium. Contracts owned: none. Criteria served: 43-08, X-01, X-02 (AC-SEC-TNT01-nn).

TenantContext, BaseModel, RlsSession and TenantPolicyBuilder are platform classes (LLD-EPIC-PLT-01); the tenant-state gate is TenantOpenGuard (LLD-EPIC-PLT-02). This slice adds only the proofs and the build gates.

Platform classes called by this slice (LLD-EPIC-PLT-01): TenantContext, TenantContextInterceptor, BaseModel, RlsSession, TenantPolicyBuilder, TenancyProbe, FailClosedRunner, SessionGuard.

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-TNT01-007-BE-01 | `backend/tests/tenancy/tenant-isolation.spec.ts` | TenantIsolationSuite: run | 43-08, X-01 | none | new |
| ST-TNT01-007-IN-01 | `scripts/security-gates/check-tenant-tables.cjs` | TenantTableCheck: run | X-02 | none | new |
| ST-TNT01-007-IN-02 | `scripts/security-gates/check-tenant-specifics.cjs` | TenantSpecificsCheck: run |  | none | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| TenantStateReader.stateOf (slice 4) with TenantOpenGuard | The gate itself is `TenantOpenGuard.canActivate` of LLD-EPIC-PLT-02 (global, after SessionGuard, **inside FailClosedRunner.run: an error refuses**). It asks the tenant status through `TenantResolverService`, which reads it from `TenantStateReader.stateOf` of this epic; Suspended or Offboarded is refused with the standard message (customers see 'programme paused'). | TenantOpenGuard.canActivate, TenantStateReader.stateOf, FailClosedRunner.run |
| TenantIsolationSuite.run | For each tenant-owned table of the epics: **TenancyProbe.crossTenantRead and crossTenantWrite as tenant 2 on tenant 1's id: nothing is returned or changed.** | TenancyProbe.crossTenantRead, TenancyProbe.crossTenantWrite |
| TenantTableCheck.run | Build gate: every migration that adds a tenant-owned table has `tenant_id` and calls TenantPolicyBuilder.apply; **a query without the filter returns no rows of another tenant because of the row-level policy (RlsSession.bind).** Tables of the platform itself are on a short list. | TenantPolicyBuilder.apply, RlsSession.bind |
| TenantSpecificsCheck.run | Build gate (rule T4): no folder, file, class or test is named after a tenant; programme name, pass mark, question count and brand are tenant settings. | none |

### Slice 8: First administrator receives the invitation (US-TNT01-008)

Story: First administrator of a new tenant receives the invitation (phase 1). Size: Medium. Contracts owned: none. Criteria served: none (AC-SEC-TNT01-nn).

Interface story: platform-side only. The invitation rules, the accept page and the mail provider belong to EPIC-STF-01 (TBD-TNT01-01).

Platform classes called by this slice (LLD-EPIC-PLT-01): OutsideCallClient, RetryPolicy.

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-TNT01-008-BE-01 | `backend/apps/admin-api/src/services/first-administrator-handoff.service.ts` | FirstAdministratorHandoff: send |  | none | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| FirstAdministratorHandoff.send | 1 Called by CreateTenantService after the commit with the InvitationTicket. 2 StaffMailSender.sendInvitation(ticket) (time-out, retry with growing waits and breaker through OutsideCallClient, all in LLD-EPIC-STF-01 and the platform). 3 Return `invitationSent` true or false; **the invitation stays, so resend (API-ACC-03 of EPIC-STF-01) works** when the mail failed. | StaffMailSender.sendInvitation, OutsideCallClient.call, RetryPolicy.nextDelay |

### Slice 9: Tenants list and suspend (phase 2) (US-TNT01-009)

Story: Platform administrator sees all tenants and suspends or reactivates one (phase 2). Size: Medium. Contracts owned: none. Criteria served: none (AC-SEC-TNT01-nn).

Back-end contracts used: API-PLT-01, API-PLT-04, API-PLT-05.

Platform classes called by this slice (LLD-EPIC-PLT-01): OutputEncoder, ConfirmDialog.

High-fidelity screens: **HF-PLT-42 tenants**. States: main; no tenants yet; loading; suspend dialog. Stylesheet: the ported HF stylesheet of the console (`check-hf-fidelity`, foundation list); frame components `ConsoleShell` or the platform shell (point P-2).

| HF block | Component | Notes |
|---|---|---|
| Page head with Create a tenant | TenantsListPage | Link to the wizard |
| Summary tiles (Active, Suspended, Offboarded, customers across tenants) | TenantSummaryTiles | Counts from the list answer (TBD-TNT01-02) |
| Toolbar: search and state filter | TenantsListPage | Sent to the server |
| Table with row actions | TenantsTable | Skeleton rows for loading; empty block when no tenant |
| Modal 'Suspend' | SuspendDialog | Shared with slice 11 |

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-TNT01-009-FE-01 | `frontend/src/features/platform/components/TenantsListPage/TenantsListPage.tsx` | TenantsListPage: render |  | none | new |
| ST-TNT01-009-FE-02 | `frontend/src/features/platform/components/TenantSummaryTiles/TenantSummaryTiles.tsx` | TenantSummaryTiles: render |  | none | new |
| ST-TNT01-009-FE-03 | `frontend/src/features/platform/components/TenantsTable/TenantsTable.tsx` | TenantsTable: render |  | none | new |
| ST-TNT01-009-FE-04 | `frontend/src/features/platform/components/SuspendDialog/SuspendDialog.tsx` | SuspendDialog: render, confirm |  | none | new |
| ST-TNT01-009-FE-05 | `frontend/src/features/platform/hooks/useTenants.ts` | useTenants: load |  | none | new |
| ST-TNT01-009-FE-06 | `frontend/src/features/platform/hooks/useSuspendTenant.ts` | useSuspendTenant: suspend |  | none | new |
| ST-TNT01-009-FE-07 | `frontend/src/features/platform/hooks/useReactivateTenant.ts` | useReactivateTenant: reactivate |  | none | new |
| ST-TNT01-009-FE-08 | `frontend/src/features/platform/services/tenants.service.ts` | TenantsApi: list, create, read, suspend, reactivate, offboard |  | none | new |
| ST-TNT01-009-FE-09 | `frontend/src/app/(platform)/platform/tenants/page.tsx` | TenantsListRoute: default export |  | none | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| TenantsTable.render | 1 Rows come from useTenants (server paged and searched, B19, F22). 2 Names are shown through OutputEncoder. 3 Row actions: Open, Models and Limits (links to PLT-45 and PLT-46 of EPIC-TNT-02), Suspend or Reactivate by state. 4 The empty state offers 'Create a tenant'. | OutputEncoder.render, useTenants.load |
| SuspendDialog.confirm | A reason is required (length from the server answer); useSuspendTenant with a new Idempotency-Key; the button is disabled while the call runs. | useSuspendTenant.suspend |

### Slice 10: Create a tenant in four steps (phase 2) (US-TNT01-010)

Story: Platform administrator creates a tenant in four steps (phase 2). Size: Medium. Contracts owned: none. Criteria served: none (AC-SEC-TNT01-nn).

Back-end contracts used: API-PLT-02 and API-ACC-03 (owner EPIC-STF-01).

Platform classes called by this slice (LLD-EPIC-PLT-01): OutputEncoder.

High-fidelity screens: **HF-PLT-43 create a tenant**. States: main; invitation e-mail could not be sent; duplicate short code; tenant created. Stylesheet: the ported HF stylesheet of the console (`check-hf-fidelity`, foundation list); frame components `ConsoleShell` or the platform shell (point P-2).

| HF block | Component | Notes |
|---|---|---|
| Step navigation (1 Company, 2 Programme, 3 First administrator, 4 Review) | CreateTenantWizard | Step state is local (F9) |
| Company fields and short code | CompanyStep | Error text under the field |
| Programme name and default models choice | ProgrammeStep | Own set is picked later (EPIC-TNT-02) |
| Administrator name and work e-mail | FirstAdminStep | E-mail shown only here and on the review |
| Review and Create | ReviewStep | Names through OutputEncoder |
| Alerts: created, failed e-mail, duplicate code | CreateResultNotice | Text from the error code |

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-TNT01-010-FE-01 | `frontend/src/features/platform/components/CreateTenantWizard/CreateTenantWizard.tsx` | CreateTenantWizard: render, next, submit |  | none | new |
| ST-TNT01-010-FE-02 | `frontend/src/features/platform/components/CompanyStep/CompanyStep.tsx` | CompanyStep: render |  | none | new |
| ST-TNT01-010-FE-03 | `frontend/src/features/platform/components/ProgrammeStep/ProgrammeStep.tsx` | ProgrammeStep: render |  | none | new |
| ST-TNT01-010-FE-04 | `frontend/src/features/platform/components/FirstAdminStep/FirstAdminStep.tsx` | FirstAdminStep: render |  | none | new |
| ST-TNT01-010-FE-05 | `frontend/src/features/platform/components/ReviewStep/ReviewStep.tsx` | ReviewStep: render |  | none | new |
| ST-TNT01-010-FE-06 | `frontend/src/features/platform/components/CreateResultNotice/CreateResultNotice.tsx` | CreateResultNotice: render |  | none | new |
| ST-TNT01-010-FE-07 | `frontend/src/features/platform/hooks/useCreateTenant.ts` | useCreateTenant: create, resendInvitation |  | none | new |
| ST-TNT01-010-FE-08 | `frontend/src/features/platform/schemas/createTenantSchema.ts` | createTenantSchema: parse |  | none | new |
| ST-TNT01-010-FE-09 | `frontend/src/app/(platform)/platform/tenants/new/page.tsx` | CreateTenantRoute: default export |  | none | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| CreateTenantWizard.submit | 1 createTenantSchema per step (company name, short code 3 to 6 letters, region, language, programme name, administrator name and e-mail). 2 useCreateTenant.create with a new Idempotency-Key; the button is disabled while sending (no double create). 3 On SHORT_CODE_TAKEN show the 'duplicate short code' state with the owner's name. 4 On success show CreateResultNotice: created, or created but the invitation e-mail failed with a Resend button (API-ACC-03 of EPIC-STF-01). | useCreateTenant.create, useCreateTenant.resendInvitation |

### Slice 11: Tenant details, suspend, reactivate and offboard (phase 2) (US-TNT01-011)

Story: Platform administrator reads a tenant and suspends, reactivates or offboards it (phase 2). Size: High. Contracts owned: none. Criteria served: none (AC-SEC-TNT01-nn).

Back-end contracts used: API-PLT-03, API-PLT-04, API-PLT-05, API-PLT-06. TBD-TNT01-05: the deletion date shown depends on the retention decision.

Platform classes called by this slice (LLD-EPIC-PLT-01): OutputEncoder, ConfirmDialog.

High-fidelity screens: **HF-PLT-44 tenant details and lifecycle**. States: active; suspended; offboarded; suspend dialog; offboard dialog step 1; offboard dialog step 2 (confirm). Stylesheet: the ported HF stylesheet of the console (`check-hf-fidelity`, foundation list); frame components `ConsoleShell` or the platform shell (point P-2).

| HF block | Component | Notes |
|---|---|---|
| Page head with state badge and actions | TenantDetailPage | Actions follow the state |
| Details card (company, code, programme, counts, models, usage) | TenantDetailsCard | Links open PLT-45 and PLT-46 |
| History table | HistoryTable | Reasons as text |
| Modal suspend | SuspendDialog | Shared with slice 9 |
| Modal offboard, two steps | OffboardDialog | Typed short code |

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-TNT01-011-FE-01 | `frontend/src/features/platform/components/TenantDetailPage/TenantDetailPage.tsx` | TenantDetailPage: render |  | none | new |
| ST-TNT01-011-FE-02 | `frontend/src/features/platform/components/TenantDetailsCard/TenantDetailsCard.tsx` | TenantDetailsCard: render |  | none | new |
| ST-TNT01-011-FE-03 | `frontend/src/features/platform/components/HistoryTable/HistoryTable.tsx` | HistoryTable: render |  | none | new |
| ST-TNT01-011-FE-04 | `frontend/src/features/platform/components/OffboardDialog/OffboardDialog.tsx` | OffboardDialog: render, confirmStep1, confirmStep2 |  | none | new |
| ST-TNT01-011-FE-05 | `frontend/src/features/platform/hooks/useTenant.ts` | useTenant: load |  | none | new |
| ST-TNT01-011-FE-06 | `frontend/src/features/platform/hooks/useOffboardTenant.ts` | useOffboardTenant: offboard |  | none | new |
| ST-TNT01-011-FE-07 | `frontend/src/features/platform/schemas/offboardSchema.ts` | offboardSchema: parse |  | none | new |
| ST-TNT01-011-FE-08 | `frontend/src/app/(platform)/platform/tenants/[tenantId]/page.tsx` | TenantDetailRoute: default export |  | none | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| OffboardDialog.confirmStep2 | Step 1 asks for the reason; step 2 asks the person to type the short code of the tenant (offboardSchema compares ignoring case); useOffboardTenant with a new Idempotency-Key; the answer shows the deletion date. Offboarded tenants show the deletion date and no actions. | useOffboardTenant.offboard |
| TenantDetailPage.render | State badge and buttons by state (Suspend or Reactivate, Offboard); cards for details, models and usage links (PLT-45 and PLT-46), history table newest first; **a broken history shows a warning from `historyIntact: false`; all text through OutputEncoder.** | useTenant.load, OutputEncoder.render, SuspendDialog.confirm |

## 7. Contract ownership

| Contract | Owner story | Use in this epic |
|---|---|---|
| API-PLT-01 list tenants | US-TNT01-001 | TenantListController, TenantQueryService (slice 1) |
| API-PLT-02 create a tenant | US-TNT01-002 | TenantCreateController, CreateTenantService (slice 2) |
| API-PLT-03 read one tenant | US-TNT01-003 | TenantDetailController, TenantDetailService (slice 3) |
| API-PLT-04 suspend, API-PLT-05 reactivate | US-TNT01-004 | TenantLifecycleController, TenantLifecycleService (slice 4) |
| API-PLT-06 offboard | US-TNT01-005 | TenantOffboardController, TenantOffboardingService (slice 5) |
| API-ACC-03 resend invitation (used by the create screen) | US-STF01-005 (EPIC-STF-01) | Called by the front end hook `useCreateTenant.resendInvitation`; `InvitationService.inviteFirstAdministrator` is called by `CreateTenantService` |
| Standard error body (Error schema in `docs/openapi/admin.v1.json`) | Contract files | Produced by StandardErrorFilter (PLT-01) |

## 7a. Security controls (OWASP control table)

One row per control, grouped under A01 to A10. All 27 criteria of the epic are here; a code with no criterion in this epic is shown as N/A with its reason. Class.method and the sub-task are those of this epic's own slice that calls or configures the class; the last column names the platform class that does the work (LLD-EPIC-PLT-01) or says New.

| Code | Control (plain words) | Story or contract | Class.method | Sub-task | Epic criterion | Reuse or new |
|---|---|---|---|---|---|---|
| A01 | Only a Platform Administrator may list, suspend or offboard tenants; others are refused and logged | US-TNT01-001 | TenantListController.list | ST-TNT01-001-BE-01 | AC-SEC-TNT01-42-01 | Reuse RouteGuard, RequirePermission (LLD-EPIC-PLT-01) |
| A01 | A hidden Suspend button is still refused when the API is called directly as that role | US-TNT01-004 | TenantRbacMatrix.register | ST-TNT01-004-BE-11 | AC-SEC-TNT01-42-02 | Reuse RbacMatrix (LLD-EPIC-PLT-01) |
| A01 | Only a Platform Administrator may create a tenant; others are refused and logged | US-TNT01-002 | TenantCreateController.create | ST-TNT01-002-BE-01 | AC-SEC-TNT01-43-01 | Reuse RouteGuard, RequirePermission (LLD-EPIC-PLT-01) |
| A01 | A user of tenant 2 asking for tenant 1 data by changing an id gets nothing | US-TNT01-007 | TenantIsolationSuite.run | ST-TNT01-007-BE-01 | AC-SEC-TNT01-43-08 | Reuse TenancyProbe (LLD-EPIC-PLT-01) |
| A01 | Only a Platform Administrator may read, suspend or offboard a tenant; others are refused and logged | US-TNT01-003 | TenantDetailController.read | ST-TNT01-003-BE-01 | AC-SEC-TNT01-44-01 | Reuse RouteGuard, RequirePermission (LLD-EPIC-PLT-01) |
| A01 | A query without the tenant filter returns no rows of another tenant because the database refuses | US-TNT01-007 | TenantTableCheck.run | ST-TNT01-007-IN-01 | AC-SEC-TNT01-X-02 | Reuse RlsSession, TenantPolicyBuilder (LLD-EPIC-PLT-01) |
| A02 | The administrator's e-mail is masked in logs and shown only to platform administrators and that tenant's administrators | US-TNT01-002 | TenantCreateTransformer.toResult | ST-TNT01-002-BE-03 | AC-SEC-TNT01-43-06 | Reuse ResponseMapper, LogMasker (LLD-EPIC-PLT-01) |
| A02 | An offboarded tenant's customer data and keys are deleted on the due date; backups do not keep personal data beyond the period | US-TNT01-006 | TenantDataEraser.eraseStep | ST-TNT01-006-BE-02 | AC-SEC-TNT01-44-06 | New: repeatable erasure steps per library; backup expiry is a foundation setting walked through in the runbook (epic-specific) |
| A03 | A sort or filter name not on the list is refused; a page above the limit is limited | US-TNT01-001 | TenantQueryService.list | ST-TNT01-001-BE-04 | AC-SEC-TNT01-42-03 | Reuse SortFilterWhitelist, RequestLimitsPolicy (LLD-EPIC-PLT-01) |
| A03 | Hostile text in the search box is treated as plain text | US-TNT01-001 | TenantQueryService.list | ST-TNT01-001-BE-04 | AC-SEC-TNT01-42-04 | Reuse SearchTerm (LLD-EPIC-PLT-01) |
| A03 | A wrong type, length, format or range names the field and saves nothing | US-TNT01-002 | ShortCodePolicy.assertFormat | ST-TNT01-002-BE-06 | AC-SEC-TNT01-43-02 | Reuse StrictValidationPipe, ValidationFailedException (LLD-EPIC-PLT-01) |
| A03 | Markup in the company or programme name is shown as text on any screen or e-mail | US-TNT01-002 | CreateTenantService.create | ST-TNT01-002-BE-04 | AC-SEC-TNT01-43-03 | Reuse SafeHeaderValue, OutputEncoder (LLD-EPIC-PLT-01) |
| A03 | A reason with markup or line breaks is stored and shown as text; line breaks are removed from log lines | US-TNT01-004 | ReasonTextPolicy.clean | ST-TNT01-004-BE-08 | AC-SEC-TNT01-44-05 | Reuse SafeHeaderValue, LogMasker (LLD-EPIC-PLT-01) |
| A04 | A repeated Suspend or Reactivate has no second effect and writes no second history row | US-TNT01-004 | TenantLifecycleController.suspend | ST-TNT01-004-BE-01 | AC-SEC-TNT01-42-05 | Reuse IdempotencyInterceptor (LLD-EPIC-PLT-01) |
| A04 | Create sent twice makes one tenant and one invitation | US-TNT01-002 | TenantCreateController.create | ST-TNT01-002-BE-01 | AC-SEC-TNT01-43-04 | Reuse IdempotencyInterceptor (LLD-EPIC-PLT-01) |
| A04 | A failing step undoes the tenant, the programme and the invitation; the e-mail goes only after the commit | US-TNT01-002 | CreateTenantService.create | ST-TNT01-002-BE-04 | AC-SEC-TNT01-43-05 | Reuse TransactionHelper, OutboxWriter (LLD-EPIC-PLT-01) |
| A04 | A change the state table does not allow is refused and the state stays | US-TNT01-004 | TenantStateService.change | ST-TNT01-004-BE-04 | AC-SEC-TNT01-44-02 | Reuse StatusTransitionPolicy (LLD-EPIC-PLT-01) |
| A04 | A double click or retry on Offboard has no second effect | US-TNT01-005 | TenantOffboardController.offboard | ST-TNT01-005-BE-01 | AC-SEC-TNT01-44-03 | Reuse IdempotencyInterceptor (LLD-EPIC-PLT-01) |
| A04 | A failing step of Offboard undoes every earlier write of the action | US-TNT01-005 | TenantOffboardingService.offboard | ST-TNT01-005-BE-03 | AC-SEC-TNT01-44-04 | Reuse TransactionHelper (LLD-EPIC-PLT-01) |
| A04 | An error inside the tenant or permission check refuses the request; it never allows | US-TNT01-004 | TenantStateReader.stateOf | ST-TNT01-004-BE-05 | AC-SEC-TNT01-X-01 | Reuse FailClosedRunner (LLD-EPIC-PLT-01); the gate TenantOpenGuard is of LLD-EPIC-PLT-02 |
| A05 | Settings, headers and error detail | none | N/A | none | none | Not applicable here: headers, cookie flags and error bodies are the platform defaults; the numbers of TenantsConfig carry no secret and come from config/ (B12) |
| A06 | Libraries and their versions | none | N/A | none | none | Not applicable here: no new library; the dependency review of LLD-EPIC-PLT-01 covers the build |
| A07 | A suspension ends every session of the tenant through the shared function | US-TNT01-004 | TenantLifecycleService.suspend | ST-TNT01-004-BE-03 | AC-SEC-TNT01-42-07 | Reuse SessionEnd (LLD-EPIC-PLT-01) |
| A07 | The invitation link is unguessable, single use and expires | US-TNT01-002 | CreateTenantService.create | ST-TNT01-002-BE-04 | AC-SEC-TNT01-43-07 | Reuse TokenFactory (LLD-EPIC-PLT-01) (through InvitationService of LLD-EPIC-STF-01) |
| A07 | Offboarding ends every session of the tenant through the shared function | US-TNT01-005 | TenantOffboardingService.offboard | ST-TNT01-005-BE-03 | AC-SEC-TNT01-44-07 | Reuse SessionEnd (LLD-EPIC-PLT-01) |
| A08 | A changed or removed history entry is detected | US-TNT01-003 | TenantHistoryVerifier.verify | ST-TNT01-003-BE-04 | AC-SEC-TNT01-44-08 | New: chain of the history rows signed with HmacSigner (LLD-EPIC-PLT-01); epic-specific |
| A09 | Every state change is audited with who, what, when, reason and result | US-TNT01-004 | TenantLifecycleService.suspend | ST-TNT01-004-BE-03 | AC-SEC-TNT01-42-06 | Reuse AuditWriter (LLD-EPIC-PLT-01) |
| A09 | A created tenant is audited with who, what, when and result | US-TNT01-002 | CreateTenantService.create | ST-TNT01-002-BE-04 | AC-SEC-TNT01-43-09 | Reuse AuditWriter (LLD-EPIC-PLT-01) |
| A09 | Every suspend, reactivate and offboard is audited with who, what, when, reason and result | US-TNT01-005 | TenantOffboardingService.offboard | ST-TNT01-005-BE-03 | AC-SEC-TNT01-44-09 | Reuse AuditWriter (LLD-EPIC-PLT-01) |
| A10 | Calls to other addresses on a user's behalf | none | N/A | none | none | Not applicable here: the only outgoing call is the invitation mail through the staff mail sender (fixed target `email`); no address comes from a user |

Two controls are `New` and epic-specific: the repeatable erasure (`TenantDataEraser`) and the signed history chain (`TenantHistoryVerifier`, built on `HmacSigner`). Criteria used by several stories (for example 42-01, 44-01, 44-09) are also on the rows of those stories' slices.

## 8. Integration and Dependencies

### 8.1 What this epic needs from others

| Need | Status | Where used | How reached | Stand-in until it exists |
|---|---|---|---|---|
| First administrator: invitation rules, mail sender, accept page | Confirmed: EPIC-STF-01 (LLD in this set) | Slices 2, 8 | `InvitationService.inviteFirstAdministrator`, `StaffMailSender.sendInvitation` | Tests use the staff stand-ins |
| Model summary and usage summary of one tenant | Confirmed: EPIC-TNT-02 (LLD in this set) | Slice 3 | `TenantModelMappingService.read`, `UsageReportService.forTenant` | Test data |
| Platform classes (guards, session end, audit, transaction, signing) | Confirmed: EPIC-PLT-01 | All back-end slices | Register classes | Stand-ins of that LLD |
| Platform scope of the tenant context (a platform administrator reads all tenants) | Open: request R-1 to LLD-EPIC-PLT-01 | Slices 1, 3 | Platform-owned tables, services of this epic only | Direct repository calls in tests |
| Default programme row | Written: LLD-EPIC-TEN-01 (ProgrammeDefaults, ST-TEN01-003-BE-01; ProgrammeSettingsService.save, ST-TEN01-003-BE-08); no create operation of that name (P-11) | Slice 2 | `DefaultProgrammePort` | InMemoryDefaultProgramme |
| Dealer and customer counts per tenant | Written: LLD-EPIC-TEN-02 (DealerRepository.countByStatus, ST-TEN02-001-BE-04); customer count not in LLD-EPIC-CUS-01 (P-11) | Slice 1, 3 | `TenantFootprintPort` | InMemoryTenantFootprint |
| Erasure of customer, progress, coupon data and keys | TBD-Future: no owner LLD holds an erasure step (P-11) | Slice 6 | `TenantErasureStepPort` (one step per library) | InMemoryErasureStep |
| API key revocation | LLD-EPIC-INT-01 ApiKeyLifecycleService.revoke (ST-INT01-006-BE-02) revokes one key; no revokeAll (P-11) | Slice 5 | `TenantKeyRevokerPort` | InMemoryTenantKeyRevoker |
| Notice to tenant administrators | TBD-Future, TBD-TNT01-04 | Slice 4 | `TenantNoticePort` | InMemoryTenantNotice |
| Gate for suspended and offboarded tenants, tenant on a public route | Confirmed: EPIC-PLT-02 (`TenantOpenGuard`, `TenantResolverPort`; LLD written) | Slices 4, 7 | Global guard; the resolver reads the state from `TenantStateReader` | InMemoryTenantResolver of that LLD |
| 'Programme paused' page for customers | TBD-Future, TBD-TNT01-03 (customer app) | Slice 4 | The gate answers with the standard message | None; the API answer is complete |
| Retention period and backup expiry | TBD-Future, TBD-TNT01-05 (Q-020; backups in EPIC-PLT-02) | Slices 5, 6 | `TenantsConfig.retentionDays` | 90 days |

### 8.2 What other epics need from this one

EPIC-STF-01 reads `TenantStateReader.stateOf` at sign-in. EPIC-TNT-02 reads `TenantStateReader` (exists, state, page) and expects the tenant row to exist before a mapping or a limit. The gate `TenantOpenGuard` of EPIC-PLT-02 protects every customer and administration epic using the state of `TenantStateReader`. Every epic that holds tenant data registers a `TenantErasureStepPort` step. EPIC-TEN-01 implements `DefaultProgrammePort`.

### 8.3 Classes cited from other epics

| Class | Owner epic and LLD | Status | Used in slice | Stand-in |
|---|---|---|---|---|
| TenantOpenGuard, TenantResolverPort, TenantResolverService | EPIC-PLT-02, LLD-EPIC-PLT-02 | LLD written | 4, 7 | InMemoryTenantResolver |
| InvitationService, StaffMailSender, InvitationTicket | EPIC-STF-01, LLD-EPIC-STF-01 (this set) | Defined in the same set | 2, 8 | Staff stand-ins |
| TenantModelMappingService, UsageReportService, SecretsStorePort | EPIC-TNT-02, LLD-EPIC-TNT-02 (this set) | Defined in the same set | 3, 6 | Test data |
| DefaultProgrammePort implementation | EPIC-TEN-01, LLD-EPIC-TEN-01 (ST-TEN01-003-BE-01, ST-TEN01-003-BE-08) | LLD written; name differs (P-11) | 2 | InMemoryDefaultProgramme |
| TenantFootprintPort implementation (dealer and customer counts) | EPIC-TEN-02, LLD-EPIC-TEN-02 (ST-TEN02-001-BE-04); customer count: EPIC-CUS-01 | Dealer side written; customer count missing (P-11) | 1, 3 | InMemoryTenantFootprint |
| TenantErasureStepPort implementations | Each epic owning tenant data | TBD-Future: no LLD holds an erasure step (P-11) | 6 | InMemoryErasureStep |
| TenantKeyRevokerPort implementation | EPIC-INT-01, LLD-EPIC-INT-01 (ApiKeyLifecycleService.revoke, ST-INT01-006-BE-02) | LLD written; one key only (P-11) | 5 | InMemoryTenantKeyRevoker |
| ConsoleShell, platform shell, ConfirmDialog (front end) | Console and platform shell: no owner LLD (LLD-EPIC-STF-01 point P-2; LLD-EPIC-TEN-01 section 8) | TBD-Future | 9, 10, 11 | Frame stubs in tests |

### 8.4 Risks

| Risk | Effect | Answer |
|---|---|---|
| A tenant creation that spans tenants, staff, programme and audit | A half-created tenant | One transaction (TransactionHelper joins; request R-3 to the platform); mail only after the commit |
| History chain per tenant is read on every details call | Slow for a long history | Verify the last page quickly and the whole chain in the background {blue}(suggested){/blue} |
| Suspension guard reads the state on every request | Extra load | `TenantStateReader` caches briefly; the cache is cleared on a state change |
| Erasure steps of other epics are missing at go-live | Data not deleted | The job reports a tenant as 'not fully deleted' and never marks it deleted until every registered step is done; a build check lists libraries with tenant tables and no step {blue}(suggested){/blue} |

## 9. Build order

By dependency, not by story number (sprint allocation comes at sprint planning).

| Step | What | Slices | Needs |
|---|---|---|---|
| 1 | Tenant table, model, repository, query service; short code policy; config | 1, 2 (data) | PLT-01 base classes |
| 2 | State table, state service, state reader, history writer and verifier | 3, 4 | step 1 |
| 3 | Suspension guard, isolation suite, table and specifics checks | 7 | step 2, PLT-01 tenant context |
| 4 | Create tenant use case, hand-off | 2, 8 | steps 1 and 2; EPIC-STF-01 invitation and mail |
| 5 | Detail read, suspend, reactivate | 3, 4 | steps 2 and 3; EPIC-TNT-02 for the summaries |
| 6 | Offboard and the deletion job | 5, 6 | step 5 |
| 7 | List | 1 | step 1 |
| 8 | Tenants screens (phase 2) | 9, 10, 11 | steps 4 to 7 |

## 10. Test plan summary

Counted from the stories: 11 stories, 85 acceptance criteria (27 are security criteria). The security tests (S) come one per criterion from section 7a.

| Type | Tool | Count | Where the result goes |
|---|---|---|---|
| Unit (J) | Vitest, `*.spec.ts` beside the class | 68 files (one per class with logic) | test results folder of the module |
| API (P) | Vitest with supertest, `backend/tests/api` | 6 operations (success, each error code of the contract, refusal for each other role) | same |
| Contract (C) | contract test against `docs/openapi` | 6 (one per operation) | same |
| Security (S) | the tests of section 7a, `tests/rbac`, `tests/tenancy` | 27 (one per criterion) | same |
| End-to-end (E) | Playwright, `tests/e2e` | 3 journeys in phase 2 (create a tenant and see the invitation; suspend then reactivate; offboard with the typed code) | same |
| UX | `tests/ux` | 14 (one `UX-*` case per screen and state of the front-end slices) | same |
| Workflow (WF-) and integration (IT-) journeys | the owning epics | WF create-tenant (with EPIC-STF-01 invitation) and tenant lifecycle journeys; IT first-administrator mail hand-off | - |

The dedicated OWASP (O), negative-case (N) and performance (F) suites are listed by name once their skills exist: {blue}O: the 27 criteria; N: one per refusal row; F: suspension guard overhead per request{/blue}.

## 11. Open points

{blue}Each point has a suggested answer; none is confirmed.{/blue}

| # | Point | Suggested answer |
|---|---|---|
| P-1 | The tenant lifecycle use cases are in `apps/admin-api/services`, not in `libs/tenants` (the story hints say library) | Accept (layer rule B3: `tenants` cannot import `staff` and `core`) |
| P-2 | Request R-1 to LLD-EPIC-PLT-01: a platform scope for the tenant context so that platform administrator routes read rows of all tenants without breaking T2 | Platform-owned tables read by the services of this epic only; PLT-01 owner confirms or adds a scope |
| P-3 | Route group `(platform)` (rule F16 says later) and the feature name `platform` | Add now; same decision as in LLD-EPIC-STF-01 and LLD-EPIC-TNT-02 |
| P-4 | Request R-2: `SessionEnd.end` takes a tenant as target (all staff and customer sessions of one tenant) | Platform owner adds the target kind; otherwise this epic loops over the sessions listed by `SessionRepository` |
| P-5 | Request R-3: `TransactionHelper.run` joins a transaction that is already open | Same as request R-4 of LLD-EPIC-STF-01 |
| P-6 | The control-panel command `create-tenant` (structure 2.3) and the screen both create tenants | Both call `CreateTenantService`; the command is designed at the foundation epic |
| P-7 | Retention period (Q-020) and who may shorten it | 90 days in `TenantsConfig`; owner decides |
| P-8 | The history chain is `New` here; the audit chain of PLT-01 is similar | Keep apart: the history is a business record the platform administrator reads; the audit chain is for investigators |
| P-10 | Status values: this epic and the stories use Active, Suspended, Offboarded; LLD-EPIC-PLT-02 (point P-4) uses created, configured, open, suspended, offboarded | TenantStatus keeps the three stored states of the stories; `open` is Active; `created` and `configured` are set-up steps owned by the foundation epic and need a decision (store as extra states or as a flag) |
| P-9 | Who sees the first administrator's e-mail | Platform administrators and that tenant's administrators only (criterion 43-06) |
| P-11 | Alignment with written LLDs: (a) LLD-EPIC-TEN-01 has no `DefaultProgrammePort.create`; (b) LLD-EPIC-CUS-01 has no customer count per tenant; (c) no LLD holds a `TenantErasureStepPort` step; (d) LLD-EPIC-INT-01 revokes one key at a time, no `revokeAll`; (e) LLD-EPIC-PLT-02 expects the open operation to call `TenantReadiness.assertCanOpen` (ST-PLT02-003-BE-02) and this epic has no such operation | (a) adapter over ProgrammeDefaults and ProgrammeSettingsService.save; (b) add `countByTenant` to CustomerRepository; (c) each owner adds a step row; (d) INT-01 adds `revokeAllForTenant`; (e) CreateTenantService calls assertCanOpen before it sets Active |

## 12. Version history

| Version | Date | Change |
|---|---|---|
| 0.1 | 29 Dec 2026 | First draft (pass 1) of the epic LLD step |
| 0.1 rev. S20.1 | 29 Dec 2026 | Section 3a "Libraries from the HLD" and database items added |
| 0.1 rev. DB-1 | 29 Dec 2026 | Section 5a: schema corrections after the HLD data dictionary check |
