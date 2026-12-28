# LLD · EPIC-TNT-02 Models, limits and metering

**Version 0.1** · 29 Dec 2026 · Draft for review · Pass 1 (design only; pseudo-code comes after acceptance)  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose, scope, status

This is the Low-Level Design of **EPIC-TNT-02**. It designs the **catalogue of answer engines, speech services and avatars**, the platform default set and each tenant's mapping to it, the **monthly limits and switches** per tenant, the **metering** of every use, the check that stops a capability at its limit (and warns at 80 percent), and the platform-side adapter the separate conversation chat calls. Back-end slices are phase 1; the three screens (PLT-45, PLT-46, TEN-38) are phase 2. Security controls are **reused** from LLD-EPIC-PLT-01.

| Item | Value |
|---|---|
| Stories | 13 (US-TNT02-001 to 013): 10 back end or integration (phase 1), 3 front end (phase 2) |
| Epic criteria | 22 (AC-SEC-TNT02-nn), all placed in section 7a |
| Contracts | 7 owned: API-PLT-07 to API-PLT-11, API-RES-06, API-SET-09; used from other epics: none (the usage export operations API-RES-07 and API-RES-08 belong to EPIC-TEN-03) |
| Screens | PLT-45 (models and avatar), PLT-46 (limits and usage, all tenants), TEN-38 (usage and limits); 13 screen states; screens are phase 2 |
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
- **Counting is separate from checking.** `UsageMeter` records a use once per use id; `UsageRollupJob` makes the monthly counts (repeatable); `LimitChecker` answers 'may this tenant use this capability now' from a fast live counter. A failure in the check means **not allowed** for the paid capabilities (fail closed); approved answers always work.
- **The conversation chat is a separate code base** (B18). This epic gives it platform-side classes only: `ChatPolicyService` (the set, length and switches of a tenant, the 'may use' answer, the use report); the transport is TBD-Future.
- **Platform tables.** The catalogue, the default, the mappings, the limits, the counts and the warnings are managed by the platform administrator across tenants; they are platform-owned tables that carry `tenant_id` as a key, not as the isolation filter (point P-2).

## 3. Reuse and change register

### 3.1 What exists in the source today

| Item | What is there | Action | Why |
|---|---|---|---|
| backend/libs/tenants | `src/index.ts` and `src/module.ts` only (empty); LLD-EPIC-TNT-01 adds the tenant record | Keep, extend | Home of the catalogue, mapping, limits, usage and the chat-policy service (structure: tenants hold limits and usage counts) |
| backend/libs/infrastructure | Empty module; PLT-01 adds CachePort and KeyServicePort | Extend | Adds `SecretsStorePort` for provider keys (point P-3) |
| backend/libs/security, core, audit, database, observability, messaging | Empty modules; filled by LLD-EPIC-PLT-01 | Reuse | Called only |
| backend/apps/admin-api | `main.ts`, `module.ts`, empty folders with `.gitkeep` | Keep, extend | Controllers in `controllers/tenants/`, `controllers/reports/`, `controllers/settings/`; DTOs; transformers |
| backend/apps/scheduler-job | `main.ts`, `module.ts`, `services/.gitkeep` | Keep, extend | `UsageRollupJob` (hourly) and its warning step |
| backend/apps/voice-gateway | `main.ts`, `module.ts`, empty folders | Keep, extend | Route of the chat-policy adapter (TBD-TNT02-02, transport not fixed) |
| backend/config/ | Only `.gitkeep`; PLT-01 adds `security.ts` | Extend | New `limits.ts` (warning percent, default limits, voice length range 30 to 1800, default 300) |
| backend/migrations/, seeds/ | Only `.gitkeep` | Extend | Nine migrations and one seed (sample catalogue, TBD-TNT02-06) |
| backend/services/conversation-service | Another code base (B18); not part of our structure | Keep outside | Only the contract of what it asks from the platform is read; no code imported |
| frontend/src/features/tenant-settings | Empty feature folder | Keep, extend | `TenantUsagePage` (TEN-38) |
| frontend/src/features/platform | Not in the scaffold; the structure names `platform` as a later feature | New | PLT-45 and PLT-46 (and the screens of EPIC-TNT-01) |
| frontend/src/app/(platform) | Not in the scaffold; rule F16 says later | New | Routes `platform/models` and `platform/limits` (point P-4); the console route `results/usage` |

### 3.2 Platform and domain

**Domain** (the tenant's models, limits and counts) except the secrets port, which is **platform** and is added to the platform register with the action "add to platform" (section 3, epic classes). No customer, content or certificate rule is written. Platform classes called are in section 3.4.

### 3.3 Story hint and class name

The stories name classes and libraries in their hints. Where this LLD uses another name, folder or library, the table says why. Nothing else changes.

| Story hint | In this LLD | Reason |
|---|---|---|
| libs/tenancy | libs/tenants | Structure v0.6 has `libs/tenants` (tenants, settings, limits, usage counts); there is no `tenancy` lib |
| libs/policy and libs/metering | libs/tenants (services `LimitChecker`, `UsageMeter`) | Structure v0.6 puts limits and usage counts in `tenants`; B14 (a new FRD module gets its own lib) is weighed in point P-1 |
| TenantLimitService (libs/policy, check and set) | TenantLimitService (set, read) and LimitChecker, WarningRaiser (check, warn) | Set and check are different jobs; each stays under 250 lines |
| UsageMeter and UsageRollupJob (libs/metering, apps/scheduler-job) | UsageMeter, LiveCounter (libs/tenants); UsageRollupJob (apps/scheduler-job) | The job runs on a clock (B11) and calls the services |
| TenantModelMappingService and TenantProviderKeyStore (libs/tenancy) | Same names in libs/tenants | Library name only |
| Chat adapter of the platform (libs/policy, libs/tenancy) | ChatPolicyService (libs/tenants) and ChatPolicyController (apps/voice-gateway) | The other code base is reached from outside; only platform-side classes are written |
| ModelsAvatarPage, LimitsUsagePage (features/platform), TenantUsagePage (features/tenant-admin) | Same names; TenantUsagePage in features/tenant-settings | Structure 2.2: no `tenant-admin` feature; the usage page belongs to the tenant settings area |

### 3.4 Platform security classes this epic reuses (from LLD-EPIC-PLT-01)

Names, folders and methods are those of the register in section 3 of LLD-EPIC-PLT-01. Nothing is added to the platform except what the open points ask for. The second column says where this epic calls or configures the class.

| Platform class | Slices that call or configure it |
|---|---|
| AccessDeniedException | 6 |
| AuditWriter | 1, 2, 3, 8 |
| BaseModel | 8 |
| CachePort | 3, 4, 5 |
| DownloadPermissionGuard | 6 |
| FailClosedRunner | 5, 9 |
| FileStore | 6 |
| IdempotencyInterceptor | 1, 2, 3, 8 |
| KeyServicePort | 2 |
| LogMasker | 2, 4 |
| MaskedLogger | 4 |
| OutboxWriter | 10 |
| OutputEncoder | 11, 12, 13 |
| OutsideCallClient | 10 |
| RbacMatrix | 1, 6, 7 |
| ReplayGuard | 9 |
| RequestLimitsPolicy | 6 |
| RequirePermission | 1, 2, 3, 6, 7, 8 |
| RetryPolicy | 10 |
| RouteGuard | 1, 2, 3, 6, 7, 8 |
| SecurityEventEmitter | 5 |
| SensitiveFieldList | 2, 4 |
| SignatureGuard | 9 |
| SignatureVerifier | 9 |
| SortFilterWhitelist | 6 |
| StrictValidationPipe | 1, 2, 3, 8 |
| TenancyProbe | 7 |
| TenantContext | 7, 8 |
| TenantPolicyBuilder | 8 |
| TransactionHelper | 1, 2, 3, 4, 8 |
| ValidationFailedException | 1, 2, 3 |

### Epic classes other epics may call (register of this epic)

Names and methods are stable once this LLD is accepted.

| Class | Folder | Methods | How another epic uses it | Sub-task |
|---|---|---|---|---|
| ModelCatalogueService | `backend/libs/tenants/src/services/` | readCatalogue, readDefault, saveDefault | Read side: the active catalogue and default; the tenant mapping and the chat adapter use readDefault. | ST-TNT02-001-BE-04 |
| ModelSetPolicy | `backend/libs/tenants/src/policies/` | assertValid | Checks that all four parts exist in the catalogue and the length is a whole number of seconds from 30 to 1800. | ST-TNT02-001-BE-05 |
| CatalogueItemRepository | `backend/libs/tenants/src/repositories/catalogue-item/` | listActive, byIds | One repository folder. | ST-TNT02-001-BE-06 |
| VersionConflictException | `backend/libs/tenants/src/errors/` | (409 CONFLICT) | Thrown when a save carries an old version (used by defaults, mappings and limits). | ST-TNT02-001-BE-10 |
| TenantModelMappingService | `backend/libs/tenants/src/services/` | map, read | `read(tenantId)` returns the active set of a tenant; the chat adapter and the tenant page use it. | ST-TNT02-002-BE-03 |
| SecretsStorePort | `backend/libs/infrastructure/src/ports/` | put, has, remove | Epic-specific, add to platform: stores a provider key by tenant path; the key is never read back by an epic. | ST-TNT02-002-BE-10 |
| InMemorySecretsStore | `backend/libs/infrastructure/src/ports/` | put, has, remove | Stand-in for tests and development. | ST-TNT02-002-BE-11 |
| TenantLimitService | `backend/libs/tenants/src/services/` | set, read | `read(tenantId)` returns limits, switches and length; the limit checker, the chat adapter and the usage pages use it. | ST-TNT02-003-BE-03 |
| LimitsConfig | `backend/config/` | values | Warning percent, default limits for a new tenant, voice length range and default. | ST-TNT02-003-BE-08 |
| UsageMeter | `backend/libs/tenants/src/services/` | record, liveCount | The only way a use is counted; the chat adapter calls `record(useId, tenant, capability, engine, amount)`. | ST-TNT02-004-BE-01 |
| LimitChecker | `backend/libs/tenants/src/services/` | mayUse | Answers 'allowed' or 'not allowed' (capability, reset date) for one tenant and capability. | ST-TNT02-005-BE-01 |
| UsageReportService | `backend/libs/tenants/src/services/` | listAll, forTenant | `forTenant(tenantId, period)` returns counts and limits of one tenant; the model mapping and the tenant details page use it. | ST-TNT02-006-BE-04 |
| UsageStateCalculator | `backend/libs/tenants/src/services/` | stateOf, percent | Percent, left and state (within, over 80, reached) for a count and a limit. | ST-TNT02-006-BE-05 |
| UsageExportPort | `backend/libs/tenants/src/ports/` | start | TBD-TNT02-01: starts the export job and returns a short-lived address; stand-in until the export story exists. | ST-TNT02-006-BE-06 |
| LimitChangeRequestService | `backend/libs/tenants/src/services/` | send | Platform-side list and answer (TBD-TNT02-03) will read the stored requests. | ST-TNT02-008-BE-03 |
| ChatPolicyService | `backend/libs/tenants/src/services/` | session, mayUse, reportUse | Platform-side surface for the conversation chat: the active set, length and switches of a tenant; the 'may use' answer; the use report. | ST-TNT02-009-BE-01 |
| ChatPolicyController | `backend/apps/voice-gateway/src/controllers/` | session, mayUse, reportUse | TBD-Future transport (TBD-TNT02-02): route of the chat's calls, signed (SignatureGuard); no contract id yet. | ST-TNT02-009-BE-02 |
| WarningNoticePort | `backend/libs/tenants/src/ports/` | send | Implemented by the notification service (e-mail and in-app bell); one notice per tenant and capability. | ST-TNT02-010-BE-02 |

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

**Database items.** Tables of section 5: `catalogue_item`, `platform_default`, `tenant_model_mapping`, `tenant_provider_key_ref`, `tenant_limit`, `usage_record`, `monthly_count`, `usage_warning`, `limit_change_request`. For each table this epic owns: a Knex migration with a timestamp name (up and down), a row-level policy through `TenantPolicyBuilder` when the table holds tenant data, an ObjectionJS model, a repository on Knex behind its contract, wiring at run time, and an integration test on PostgreSQL run as the application role (not superuser, not table owner).

## 4. Architecture

### 4.1 Back-end layers and classes

```mermaid
flowchart TB
  subgraph APPS["apps: admin-api, scheduler-job, voice-gateway"]
    A1["ModelCatalogueController, ModelMappingController, TenantLimitController, PlatformLimitsController, TenantUsageController, LimitChangeRequestController"]
    A2["UsageRollupJob"]
    A3["ChatPolicyController (TBD-Future transport)"]
  end
  subgraph TEN["domain: libs/tenants"]
    S1["ModelCatalogueService, TenantModelMappingService, TenantProviderKeyStore, ProviderKeyMask, TenantLimitService, LimitChangeRequestService"]
    S2["UsageMeter, LiveCounter, LimitChecker, WarningRaiser, UsageWarningNotifier, UsageReportService, ChatPolicyService"]
    S3["ModelSetPolicy, LimitValuePolicy, UsagePeriodPolicy, UsageStateCalculator, LimitSnapshotCache"]
    S4["Repositories: catalogue-item, platform-default, tenant-model-mapping, tenant-provider-key-ref, tenant-limit, usage-record, monthly-count, usage-warning, limit-change-request"]
  end
  subgraph TECH["technical (cited)"]
    T1["CachePort, SecretsStorePort (new), TransactionHelper, AuditWriter, OutboxWriter"]
  end
  subgraph EXT["other epics and code bases"]
    X1["TenantStateReader (TNT-01)"]
    X2["Notification service (port WarningNoticePort)"]
    X3["Conversation chat (separate code base)"]
  end
  APPS --> TEN
  TEN --> TECH
  TEN --> X1
  S2 --> X2
  X3 -. "asks and reports" .-> A3
```

An arrow means "may import" (B3); the dotted arrow is a call from another code base through the platform route. `libs/tenants` imports no higher layer: sessions and guards are handled by the app and the platform classes.

### 4.2 Use of one capability in one month (the one lifecycle of this epic)

```mermaid
stateDiagram-v2
  [*] --> Within: month starts, counter at zero
  Within --> Warned: roll-up finds 80 percent or more (one warning per month)
  Warned --> Reached: counter reaches 100 percent (LimitChecker.mayUse says not allowed)
  Within --> Reached: counter jumps over 80 percent
  Reached --> Within: new month, or the platform raises the limit
  Warned --> Within: new month, or the platform raises the limit
```

### 4.3 Front-end folders

`frontend/src/features/platform/` (`components/ModelsAvatarPage`, `DefaultSetCard`, `TenantMappingTable`, `MappingDrawer`, `LimitsUsagePage`, `UsageTable`, `LimitsDrawer`; `hooks/useModels.ts`, `useSaveDefault.ts`, `useMapTenant.ts`, `useLimits.ts`, `useSaveLimits.ts`; `services/models.service.ts`, `limits.service.ts`; `schemas/defaultSetSchema.ts`, `mappingSchema.ts`, `limitsSchema.ts`; `index.ts`), `frontend/src/features/tenant-settings/` (`components/TenantUsagePage`, `UsageCard`, `RequestChangeDialog`; `hooks/useTenantUsage.ts`, `useRequestChange.ts`; `services/usage.service.ts`; `schemas/changeRequestSchema.ts`), and thin routes `src/app/(platform)/platform/models/page.tsx`, `src/app/(platform)/platform/limits/page.tsx`, `src/app/(console)/results/usage/page.tsx` (F1). Component folders hold `Name.tsx` and `index.ts` (F2); addresses live in `src/constants/addressMap.ts` (F18); server data through TanStack Query hooks (F8).

## 5. Data

The foundation data model does not exist yet (step deferred). {blue}Suggested - to confirm: the tables this epic needs, to be merged into the foundation data model later. Platform-owned tables have no tenant filter (T1); tables that carry `tenant_id` as a key are read only through the services of this epic (point P-2).{/blue}

{blue}

| Table | Library (owner) | Main columns | Rule | Criteria |
|---|---|---|---|---|
| catalogue_item | libs/tenants (platform-owned) | id, kind (answer engine, speech to text, text to speech, avatar), name, quality_tier, cost_tier, status | Seeded and edited by the platform; names shown as text | 45-04, 45-06 |
| platform_default | libs/tenants (platform-owned) | id, answer_engine_id, stt_id, tts_id, avatar_id, fallback_model_id, voice_length_seconds, version | One row; version for conflicts | 45-02, 45-05 |
| tenant_model_mapping | libs/tenants (platform-owned, key tenant_id) | tenant_id, mode (default, own), parts, fallback_mode, version | Own parts cleared when mode is default | 45-01, 45-02, 45-05 |
| tenant_provider_key_ref | libs/tenants (platform-owned, key tenant_id) | tenant_id, provider, secret_path, last_four, set_at | The key itself is in the secrets store; only the path and the last four characters are kept | 45-03 |
| tenant_limit | libs/tenants (platform-owned, key tenant_id) | tenant_id, assistant_questions, model_calls, speech_minutes (each may be empty), model_fallback_on, whatsapp_on, voice_length_seconds, version | Empty means no limit; version for conflicts | 46-03, 46-04, 46-05 |
| usage_record | libs/tenants (platform-owned, key tenant_id) | use_id (unique), tenant_id, capability, engine, amount, used_at | No customer name, number or key (criterion X-02) | X-02 |
| monthly_count | libs/tenants (platform-owned, key tenant_id) | tenant_id, month, capability, amount, updated_at | Rebuilt by the roll-up; running twice gives the same numbers | X-02 |
| usage_warning | libs/tenants (platform-owned, key tenant_id) | tenant_id, capability, month, raised_at, sent_at | One per tenant, capability and month | X-01 |
| limit_change_request | libs/tenants (tenant-owned) | id, tenant_id, requested_by, capability, requested_amount, reason (limited length), created_at | T1 and row-level policy; reason shown as text | 38-03, 38-04, 38-05 |
| Tables of other epics (read or call only) | tenants (TNT-01), audit (PLT-01) | tenant (state), audit_entry | Read through TenantStateReader; written through AuditWriter | - |

{/blue}

Read and write per story (tables of other epics are read only):

| Story | Reads | Writes |
|---|---|---|
| 001 | catalogue_item, platform_default | platform_default, audit_entry |
| 002 | tenant (exists, Active), catalogue_item, tenant_model_mapping, monthly_count | tenant_model_mapping, tenant_provider_key_ref, secrets store, audit_entry |
| 003 | tenant_limit | tenant_limit, audit_entry, cache (snapshot cleared) |
| 004 | usage_record, monthly_count | usage_record, cache (live counter), monthly_count |
| 005 | tenant_limit, cache (live counter), usage_warning | usage_warning |
| 006 | tenant, tenant_limit, monthly_count | none |
| 007 | tenant_limit, monthly_count | none |
| 008 | none | limit_change_request, audit_entry |
| 009 | tenant_model_mapping, tenant_limit, cache | usage_record (through the meter) |
| 010 | usage_warning | usage_warning (sent), outbox_entry |
| 011 to 013 | none (screens use the operations above) | none |

## 6. Slices

A **slice is one story** (back-end slices are phase 1; front-end slices carry **(phase 2)** and list their screens, states and components). 13 slices, 98 files (sub-tasks), 98 classes. Sub-task kinds: **BE** back-end code (72), **FE** front-end code (26), **IN** infrastructure, pipeline and document items (0). A migration is listed as a class named `<Name>Migration` so that it has an ID. Each class is planned within 250 lines and each method within 30 lines.

### Slice 1: Catalogue and platform default set (US-TNT02-001)

Story: Platform administrator keeps the catalogue and the platform default set (phase 1). Size: High. Contracts owned: API-PLT-07, API-PLT-08. Criteria served: 45-01, 45-02, 45-04, 45-05, 46-05 (AC-SEC-TNT02-nn).

TBD-TNT02-06: the catalogue content (open item OI-002) is not decided; the seed holds sample entries that the platform replaces.

Platform classes called by this slice (LLD-EPIC-PLT-01): RouteGuard, RequirePermission, IdempotencyInterceptor, StrictValidationPipe, ValidationFailedException, TransactionHelper, AuditWriter, RbacMatrix.

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-TNT02-001-BE-01 | `backend/apps/admin-api/src/controllers/tenants/model-catalogue.controller.ts` | ModelCatalogueController: read, saveDefault | 45-01, 45-05 | API-PLT-07, API-PLT-08 | new |
| ST-TNT02-001-BE-02 | `backend/apps/admin-api/src/dtos/tenants/model-default.dto.ts` | ModelDefaultDto: (request and result classes) | 45-04 | API-PLT-08 | new |
| ST-TNT02-001-BE-03 | `backend/apps/admin-api/src/transformer/model-catalogue.transformer.ts` | ModelCatalogueTransformer: toCatalogue |  | API-PLT-07 | new |
| ST-TNT02-001-BE-04 | `backend/libs/tenants/src/services/model-catalogue.service.ts` | ModelCatalogueService: readCatalogue, readDefault, saveDefault | 45-02, 45-05 | none | new |
| ST-TNT02-001-BE-05 | `backend/libs/tenants/src/policies/model-set.policy.ts` | ModelSetPolicy: assertValid | 45-04 | none | new |
| ST-TNT02-001-BE-06 | `backend/libs/tenants/src/repositories/catalogue-item/contract.ts` | CatalogueItemRepository: listActive, byIds | 45-04 | none | new |
| ST-TNT02-001-BE-07 | `backend/libs/tenants/src/repositories/platform-default/contract.ts` | PlatformDefaultRepository: find, saveIfVersion | 45-05 | none | new |
| ST-TNT02-001-BE-08 | `backend/libs/tenants/src/models/catalogue-item.model.ts` | CatalogueItem: (model) |  | none | new |
| ST-TNT02-001-BE-09 | `backend/libs/tenants/src/models/platform-default.model.ts` | PlatformDefault: (model) |  | none | new |
| ST-TNT02-001-BE-10 | `backend/libs/tenants/src/errors/version-conflict.exception.ts` | VersionConflictException: (409 CONFLICT) | 46-05 | none | new |
| ST-TNT02-001-BE-11 | `backend/migrations/YYYYMMDDHHmm_create_catalogue_item.ts` | CreateCatalogueItemMigration: up, down |  | none | new |
| ST-TNT02-001-BE-12 | `backend/migrations/YYYYMMDDHHmm_create_platform_default.ts` | CreatePlatformDefaultMigration: up, down |  | none | new |
| ST-TNT02-001-BE-13 | `backend/seeds/model-catalogue.ts` | ModelCatalogueSeed: run |  | none | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| ModelCatalogueService.saveDefault | 1 **ModelSetPolicy.assertValid: all four parts present and in the catalogue, length a whole number 30 to 1800 (ValidationFailedException with the field names).** 2 In one transaction (TransactionHelper.run): PlatformDefaultRepository.saveIfVersion (**version compared, a stale save is refused**), AuditWriter.record with old and new values. 3 Answer with the saved set. **A repeat with the same Idempotency-Key returns the first answer** (IdempotencyInterceptor), so one real change writes one audit entry. | ModelSetPolicy.assertValid, PlatformDefaultRepository.saveIfVersion, TransactionHelper.run, AuditWriter.record |
| ModelCatalogueController.read | Permission `platform.models.read` (**RouteGuard**); one call to readCatalogue and readDefault; the transformer shapes names and tiers (text only). | ModelCatalogueService.readCatalogue, ModelCatalogueService.readDefault |

### Slice 2: Map a tenant to the default set or its own set (US-TNT02-002)

Story: Platform administrator maps a tenant to the default set or its own set (phase 1). Size: High. Contracts owned: API-PLT-09. Criteria served: 45-01, 45-02, 45-03, 45-04, 45-05 (AC-SEC-TNT02-nn).

TBD-TNT02-04: the picker for 'own set' and the key entry are not drawn on PLT-45; the operation accepts the shape; the screen shows the key-present flag only.

Platform classes called by this slice (LLD-EPIC-PLT-01): RouteGuard, RequirePermission, IdempotencyInterceptor, StrictValidationPipe, ValidationFailedException, TransactionHelper, AuditWriter, LogMasker, SensitiveFieldList, KeyServicePort.

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-TNT02-002-BE-01 | `backend/apps/admin-api/src/controllers/tenants/model-mapping.controller.ts` | ModelMappingController: map | 45-01, 45-05 | API-PLT-09 | new |
| ST-TNT02-002-BE-02 | `backend/apps/admin-api/src/dtos/tenants/tenant-models.dto.ts` | TenantModelsDto: (request and result classes) | 45-04 | API-PLT-09 | new |
| ST-TNT02-002-BE-03 | `backend/libs/tenants/src/services/tenant-model-mapping.service.ts` | TenantModelMappingService: map, read | 45-02, 45-04, 45-05 | none | new |
| ST-TNT02-002-BE-04 | `backend/libs/tenants/src/services/tenant-provider-key-store.service.ts` | TenantProviderKeyStore: put, flags | 45-03 | none | new |
| ST-TNT02-002-BE-05 | `backend/libs/tenants/src/services/provider-key-mask.service.ts` | ProviderKeyMask: show | 45-03 | none | new |
| ST-TNT02-002-BE-06 | `backend/libs/tenants/src/repositories/tenant-model-mapping/contract.ts` | TenantModelMappingRepository: find, saveIfVersion | 45-05 | none | new |
| ST-TNT02-002-BE-07 | `backend/libs/tenants/src/repositories/tenant-provider-key-ref/contract.ts` | TenantProviderKeyRefRepository: find, save | 45-03 | none | new |
| ST-TNT02-002-BE-08 | `backend/libs/tenants/src/models/tenant-model-mapping.model.ts` | TenantModelMapping: (model) |  | none | new |
| ST-TNT02-002-BE-09 | `backend/libs/tenants/src/models/tenant-provider-key-ref.model.ts` | TenantProviderKeyRef: (model) |  | none | new |
| ST-TNT02-002-BE-10 | `backend/libs/infrastructure/src/ports/secrets-store.port.ts` | SecretsStorePort: put, has, remove | 45-03 | none | new |
| ST-TNT02-002-BE-11 | `backend/libs/infrastructure/src/ports/secrets-store.fakes.ts` | InMemorySecretsStore: put, has, remove |  | none | new |
| ST-TNT02-002-BE-12 | `backend/migrations/YYYYMMDDHHmm_create_tenant_model_mapping.ts` | CreateTenantModelMappingMigration: up, down |  | none | new |
| ST-TNT02-002-BE-13 | `backend/migrations/YYYYMMDDHHmm_create_tenant_provider_key_ref.ts` | CreateTenantProviderKeyRefMigration: up, down |  | none | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| TenantModelMappingService.map | 1 **Load the tenant through TenantStateReader.stateOf (must exist and be Active); refuse otherwise.** 2 **For 'own set' check every part against the catalogue (ModelSetPolicy.assertValid); for 'platform default' clear the own parts.** 3 In one transaction: TenantModelMappingRepository.saveIfVersion, TenantProviderKeyStore.put for each supplied key (**secrets store by tenant path; keep only path and last four**), AuditWriter.record with tenant, old set and new set. 4 Read this month's use per engine from UsageReportService.forTenant and return it with the mapping and the key-present flags. | TenantStateReader.stateOf, ModelSetPolicy.assertValid, TenantModelMappingRepository.saveIfVersion, TenantProviderKeyStore.put, AuditWriter.record, UsageReportService.forTenant |
| ProviderKeyMask.show | Return at most the last four characters of a stored key; **never the whole key in a response, a log line or a screen** (logs also pass LogMasker and the field is on SensitiveFieldList). | LogMasker.mask, SensitiveFieldList |

### Slice 3: Limits, switches and voice length for a tenant (US-TNT02-003)

Story: Platform administrator sets limits, switches and voice length for a tenant (phase 1). Size: High. Contracts owned: API-PLT-11. Criteria served: 46-01, 46-02, 46-03, 46-04, 46-05 (AC-SEC-TNT02-nn).

The tenant's own voice length and fallback setting (programme settings, EPIC-TEN-01) are read, not written, here; `TenantSettingsReader` is cited from the settings epic (LLD-EPIC-TEN-01, ST-TEN01-001-BE-07; methods `programme` and `assistant`).

Platform classes called by this slice (LLD-EPIC-PLT-01): RouteGuard, RequirePermission, IdempotencyInterceptor, StrictValidationPipe, ValidationFailedException, TransactionHelper, AuditWriter, CachePort.

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-TNT02-003-BE-01 | `backend/apps/admin-api/src/controllers/tenants/tenant-limit.controller.ts` | TenantLimitController: set | 46-01, 46-02, 46-04 | API-PLT-11 | new |
| ST-TNT02-003-BE-02 | `backend/apps/admin-api/src/dtos/tenants/tenant-limits.dto.ts` | TenantLimitsDto: (request and result classes) | 46-04 | API-PLT-11 | new |
| ST-TNT02-003-BE-03 | `backend/libs/tenants/src/services/tenant-limit.service.ts` | TenantLimitService: set, read | 46-03, 46-05 | none | new |
| ST-TNT02-003-BE-04 | `backend/libs/tenants/src/policies/limit-value.policy.ts` | LimitValuePolicy: assertValid | 46-04 | none | new |
| ST-TNT02-003-BE-05 | `backend/libs/tenants/src/services/limit-snapshot-cache.service.ts` | LimitSnapshotCache: get, invalidate | 46-05 | none | new |
| ST-TNT02-003-BE-06 | `backend/libs/tenants/src/repositories/tenant-limit/contract.ts` | TenantLimitRepository: find, listForTenants, saveIfVersion | 46-05 | none | new |
| ST-TNT02-003-BE-07 | `backend/libs/tenants/src/models/tenant-limit.model.ts` | TenantLimit: (model) |  | none | new |
| ST-TNT02-003-BE-08 | `backend/config/limits.ts` | LimitsConfig: values |  | none | new |
| ST-TNT02-003-BE-09 | `backend/migrations/YYYYMMDDHHmm_create_tenant_limit.ts` | CreateTenantLimitMigration: up, down |  | none | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| TenantLimitService.set | 1 Load the tenant (TenantStateReader.exists); read the stored version. 2 **LimitValuePolicy.assertValid: each present field a whole number in range, null clears a limit, the voice length 30 to 1800 (field error list).** 3 In one transaction: TenantLimitRepository.saveIfVersion (**a stale version is refused as a conflict and nothing is overwritten**), AuditWriter.record with fields, old and new values. 4 LimitSnapshotCache.invalidate(tenant) so that the checker uses the new values at once. | TenantStateReader.exists, LimitValuePolicy.assertValid, TenantLimitRepository.saveIfVersion, AuditWriter.record, LimitSnapshotCache.invalidate |

### Slice 4: Count every use per tenant and month (US-TNT02-004)

Story: Platform counts every use per tenant and month (phase 1). Size: High. Contracts owned: none. Criteria served: X-02 (AC-SEC-TNT02-nn).

TBD-TNT02-02: the chat reports each use through the adapter of slice 9; until then the unit and API tests call `UsageMeter.record` directly.

Platform classes called by this slice (LLD-EPIC-PLT-01): TransactionHelper, CachePort, LogMasker, MaskedLogger, SensitiveFieldList.

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-TNT02-004-BE-01 | `backend/libs/tenants/src/services/usage-meter.service.ts` | UsageMeter: record, liveCount | X-02 | none | new |
| ST-TNT02-004-BE-02 | `backend/libs/tenants/src/services/live-counter.service.ts` | LiveCounter: increment, read, rebuild | X-02 | none | new |
| ST-TNT02-004-BE-03 | `backend/libs/tenants/src/enums/capability.enum.ts` | Capability: (enum: assistant questions, model calls, speech minutes) |  | none | new |
| ST-TNT02-004-BE-04 | `backend/libs/tenants/src/repositories/usage-record/contract.ts` | UsageRecordRepository: insertOnce, sumByMonth | X-02 | none | new |
| ST-TNT02-004-BE-05 | `backend/libs/tenants/src/repositories/monthly-count/contract.ts` | MonthlyCountRepository: upsert, forTenant, listForMonth |  | none | new |
| ST-TNT02-004-BE-06 | `backend/libs/tenants/src/models/usage-record.model.ts` | UsageRecord: (model) |  | none | new |
| ST-TNT02-004-BE-07 | `backend/libs/tenants/src/models/monthly-count.model.ts` | MonthlyCount: (model) |  | none | new |
| ST-TNT02-004-BE-08 | `backend/apps/scheduler-job/src/services/usage-rollup.service.ts` | UsageRollupJob: run |  | none | new |
| ST-TNT02-004-BE-09 | `backend/migrations/YYYYMMDDHHmm_create_usage_record.ts` | CreateUsageRecordMigration: up, down |  | none | new |
| ST-TNT02-004-BE-10 | `backend/migrations/YYYYMMDDHHmm_create_monthly_count.ts` | CreateMonthlyCountMigration: up, down |  | none | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| UsageMeter.record | 1 **UsageRecordRepository.insertOnce(useId): a use id already seen is ignored.** 2 In TransactionHelper.run write the record; register LiveCounter.increment with TransactionHelper.afterCommit so a rollback never raises the counter. 3 The record holds tenant, capability, engine, amount and time only: **no customer name, number or provider key reaches a record, a log line (MaskedLogger) or a report.** | UsageRecordRepository.insertOnce, TransactionHelper.run, TransactionHelper.afterCommit, LiveCounter.increment, MaskedLogger.log |
| UsageRollupJob.run | 1 Hourly, for each tenant and capability sum the records of the month (UsageRecordRepository.sumByMonth) and MonthlyCountRepository.upsert; **running again gives the same numbers.** 2 At the first moment of a new month the live counters start at zero (LiveCounter.rebuild from the new month's records). 3 Call WarningRaiser.raiseDue (slice 5) and UsageWarningNotifier.deliver (slice 10). | UsageRecordRepository.sumByMonth, MonthlyCountRepository.upsert, LiveCounter.rebuild, WarningRaiser.raiseDue, UsageWarningNotifier.deliver |

```mermaid
sequenceDiagram
  participant CH as Conversation chat
  participant CP as ChatPolicyService
  participant LC as LimitChecker
  participant FC as FailClosedRunner
  participant UM as UsageMeter
  participant LV as LiveCounter
  participant RJ as UsageRollupJob
  participant WR as WarningRaiser
  CH->>CP: mayUse(tenant, capability)
  CP->>FC: run(check)
  FC->>LC: mayUse
  LC->>LV: read counter, LimitSnapshotCache.get
  alt switch off, or counter at or over limit, or any error
    LC-->>CH: not allowed (capability, reset date)
  else allowed
    LC-->>CH: allowed
    CH->>CP: reportUse(useId, tenant, capability, engine, amount)
    CP->>UM: record (once per use id)
    UM->>LV: increment after commit
  end
  RJ->>RJ: hourly: sum records per tenant, capability and month
  RJ->>WR: raiseDue (80 percent or more, none this month)
```

### Slice 5: Warn at 80 percent and stop at the limit (US-TNT02-005)

Story: Platform warns at 80 percent and stops a capability at its limit (phase 1). Size: High. Contracts owned: none. Criteria served: X-01 (AC-SEC-TNT02-nn).

The meter and the roll-up are in slice 4; the delivery of the notice is slice 10.

Platform classes called by this slice (LLD-EPIC-PLT-01): FailClosedRunner, SecurityEventEmitter, CachePort.

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-TNT02-005-BE-01 | `backend/libs/tenants/src/services/limit-checker.service.ts` | LimitChecker: mayUse | X-01 | none | new |
| ST-TNT02-005-BE-02 | `backend/libs/tenants/src/services/warning-raiser.service.ts` | WarningRaiser: raiseDue | X-01 | none | new |
| ST-TNT02-005-BE-03 | `backend/libs/tenants/src/repositories/usage-warning/contract.ts` | UsageWarningRepository: existsFor, insert, listUnsent, markSent |  | none | new |
| ST-TNT02-005-BE-04 | `backend/libs/tenants/src/models/usage-warning.model.ts` | UsageWarning: (model) |  | none | new |
| ST-TNT02-005-BE-05 | `backend/migrations/YYYYMMDDHHmm_create_usage_warning.ts` | CreateUsageWarningMigration: up, down |  | none | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| LimitChecker.mayUse | 1 **Run inside FailClosedRunner.run: any error means 'not allowed' for the paid capabilities (the assistant keeps answering from approved content only).** 2 Read the tenant's snapshot (LimitSnapshotCache.get): a switch that is off refuses. 3 No limit set: allow and count. 4 Compare LiveCounter.read with the limit: at or above 100 percent refuse with the capability and the reset date; otherwise allow. | FailClosedRunner.run, LimitSnapshotCache.get, LiveCounter.read, UsageStateCalculator.stateOf |
| WarningRaiser.raiseDue | For each tenant and capability at 80 percent or more with no warning this month: UsageWarningRepository.insert (one row per tenant, capability and month). Called by the roll-up. | UsageWarningRepository.existsFor, UsageWarningRepository.insert, UsageStateCalculator.stateOf |

### Slice 6: Usage against limits for all tenants (US-TNT02-006)

Story: Platform administrator reads usage against limits for all tenants (phase 1). Size: Medium. Contracts owned: API-PLT-10. Criteria served: 46-01, 46-02, 46-06, 46-07 (AC-SEC-TNT02-nn).

TBD-TNT02-01: the export of platform usage is not an operation yet; the port and its stand-in keep the screen's Export button honest.

Platform classes called by this slice (LLD-EPIC-PLT-01): RouteGuard, RequirePermission, SortFilterWhitelist, RequestLimitsPolicy, AccessDeniedException, RbacMatrix, FileStore, DownloadPermissionGuard.

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-TNT02-006-BE-01 | `backend/apps/admin-api/src/controllers/tenants/platform-limits.controller.ts` | PlatformLimitsController: list | 46-01, 46-02 | API-PLT-10 | new |
| ST-TNT02-006-BE-02 | `backend/apps/admin-api/src/dtos/tenants/limits-query.dto.ts` | LimitsQueryDto: (query class: page, sort, filter, month; result class) | 46-06 | API-PLT-10 | new |
| ST-TNT02-006-BE-03 | `backend/apps/admin-api/src/transformer/usage-limits.transformer.ts` | UsageLimitsTransformer: toPage |  | API-PLT-10 | new |
| ST-TNT02-006-BE-04 | `backend/libs/tenants/src/services/usage-report.service.ts` | UsageReportService: listAll, forTenant | 46-06, 46-02 | none | new |
| ST-TNT02-006-BE-05 | `backend/libs/tenants/src/services/usage-state-calculator.service.ts` | UsageStateCalculator: stateOf, percent |  | none | new |
| ST-TNT02-006-BE-06 | `backend/libs/tenants/src/ports/usage-export.port.ts` | UsageExportPort: start | 46-07 | none | new |
| ST-TNT02-006-BE-07 | `backend/libs/tenants/src/ports/usage-export.fakes.ts` | InMemoryUsageExport: start |  | none | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| UsageReportService.listAll | 1 **SortFilterWhitelist.assertSort and assertFilter; RequestLimitsPolicy.assertWithin(pageSize): an unknown sort or a page above the maximum is refused.** 2 Read the tenants of the page (TenantStateReader.listPage) with their counts and limits. 3 UsageStateCalculator gives percent, over-80, over-100 and 'no limit set'; count the tenants over 80 percent. 4 Return the page with the cursor. | SortFilterWhitelist.assertSort, RequestLimitsPolicy.assertWithin, TenantStateReader.listPage, MonthlyCountRepository.listForMonth, TenantLimitRepository.listForTenants, UsageStateCalculator.percent |
| PlatformLimitsController.list | Permission `platform.limits.read`: **a Tenant Administrator gets the refusal (403 and a security-log entry), never their own row; their figures come only from API-RES-06.** | RouteGuard.canActivate, AccessDeniedException |
| UsageExportPort.start | TBD-Future: starts the export as a background job (B16) and returns a short-lived address for the requesting Platform Administrator only (FileStore and DownloadPermissionGuard of the platform). | FileStore.put, DownloadPermissionGuard.canActivate |

### Slice 7: A tenant reads its own usage (US-TNT02-007)

Story: Tenant administrator reads the tenant's own usage against its limits (phase 1). Size: Medium. Contracts owned: API-RES-06. Criteria served: 38-01, 38-02 (AC-SEC-TNT02-nn).

The export of the tenant's own usage (API-RES-07 and API-RES-08) belongs to EPIC-TEN-03 and is not designed here.

Platform classes called by this slice (LLD-EPIC-PLT-01): RouteGuard, RequirePermission, TenantContext, RbacMatrix, TenancyProbe.

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-TNT02-007-BE-01 | `backend/apps/admin-api/src/controllers/reports/tenant-usage.controller.ts` | TenantUsageController: read | 38-01, 38-02 | API-RES-06 | new |
| ST-TNT02-007-BE-02 | `backend/apps/admin-api/src/dtos/reports/usage-report.dto.ts` | UsageReportQueryDto: (query class: period; result class) | 38-01 | API-RES-06 | new |
| ST-TNT02-007-BE-03 | `backend/apps/admin-api/src/transformer/tenant-usage.transformer.ts` | TenantUsageTransformer: toItems |  | API-RES-06 | new |
| ST-TNT02-007-BE-04 | `backend/libs/tenants/src/policies/usage-period.policy.ts` | UsagePeriodPolicy: resolve, resetDate |  | none | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| TenantUsageController.read | 1 **Permission `reports.usage.read` (RouteGuard): any other role gets the standard refusal and a security-log entry.** 2 **The tenant is read from the session (TenantContext.requireTenant), never from the request**, so a changed tenant id has no effect. 3 UsagePeriodPolicy.resolve (this month or last month). 4 UsageReportService.forTenant (slice 6), then the transformer adds percent, left, state and the reset date. | RouteGuard.canActivate, TenantContext.requireTenant, UsagePeriodPolicy.resolve, UsageReportService.forTenant, UsageStateCalculator.stateOf |

### Slice 8: Ask the platform owner to change a limit (US-TNT02-008)

Story: Tenant administrator asks the platform owner to change a limit (phase 1). Size: Medium. Contracts owned: API-SET-09. Criteria served: 38-01, 38-02, 38-03, 38-04, 38-05 (AC-SEC-TNT02-nn).

TBD-TNT02-03: the platform-side list of requests and the answer are not designed; the stored rows are the hand-off.

Platform classes called by this slice (LLD-EPIC-PLT-01): RouteGuard, RequirePermission, TenantContext, IdempotencyInterceptor, StrictValidationPipe, TransactionHelper, AuditWriter, BaseModel, TenantPolicyBuilder.

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-TNT02-008-BE-01 | `backend/apps/admin-api/src/controllers/settings/limit-change-request.controller.ts` | LimitChangeRequestController: send | 38-04, 38-03 | API-SET-09 | new |
| ST-TNT02-008-BE-02 | `backend/apps/admin-api/src/dtos/settings/limit-change-request.dto.ts` | LimitChangeRequestDto: (request and result classes; reason up to a set length) | 38-03 | API-SET-09 | new |
| ST-TNT02-008-BE-03 | `backend/libs/tenants/src/services/limit-change-request.service.ts` | LimitChangeRequestService: send | 38-05, 38-01, 38-02 | none | new |
| ST-TNT02-008-BE-04 | `backend/libs/tenants/src/repositories/limit-change-request/contract.ts` | LimitChangeRequestRepository: save |  | none | new |
| ST-TNT02-008-BE-05 | `backend/libs/tenants/src/models/limit-change-request.model.ts` | LimitChangeRequest: (model, extends BaseModel) |  | none | new |
| ST-TNT02-008-BE-06 | `backend/migrations/YYYYMMDDHHmm_create_limit_change_request.ts` | CreateLimitChangeRequestMigration: up, down |  | none | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| LimitChangeRequestService.send | 1 **Tenant from TenantContext.requireTenant; role check by the route (Tenant Administrator or Platform Administrator).** 2 Fields checked by the DTO: capability from the list, a whole number, **reason limited in length and stored as plain text**. 3 In one transaction: LimitChangeRequestRepository.save and AuditWriter.record (who, which limit, new number, when). 4 **A repeat with the same Idempotency-Key returns the first answer, so one request is stored.** 5 Answer 201. | TenantContext.requireTenant, TransactionHelper.run, LimitChangeRequestRepository.save, AuditWriter.record |

### Slice 9: Platform gives the chat the set, limits and switches and receives each use (US-TNT02-009)

Story: Platform gives the conversation chat the set, limits and switches and receives each use (phase 1). Size: Medium. Contracts owned: none. Criteria served: none (AC-SEC-TNT02-nn).

The chat is a separate code base (B18); only these platform-side classes are written. The call shapes `getSession`, `mayUse`, `reportUse` are suggested and fixed with the chat team (TBD-TNT02-02).

Platform classes called by this slice (LLD-EPIC-PLT-01): SignatureGuard, SignatureVerifier, ReplayGuard, FailClosedRunner.

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-TNT02-009-BE-01 | `backend/libs/tenants/src/services/chat-policy.service.ts` | ChatPolicyService: session, mayUse, reportUse |  | none | new |
| ST-TNT02-009-BE-02 | `backend/apps/voice-gateway/src/controllers/chat-policy.controller.ts` | ChatPolicyController: session, mayUse, reportUse |  | none | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| ChatPolicyService.session | Read the tenant from the chat's session; return the active set (TenantModelMappingService.read or the default), the voice length and the switches (TenantLimitService.read). No provider key is ever returned. | TenantModelMappingService.read, ModelCatalogueService.readDefault, TenantLimitService.read |
| ChatPolicyService.mayUse | Call LimitChecker.mayUse; **on any failure return 'not allowed' for the paid capabilities.** | LimitChecker.mayUse, FailClosedRunner.run |
| ChatPolicyService.reportUse | Pass the use to UsageMeter.record once per use id. | UsageMeter.record |

### Slice 10: The 80 percent warning reaches the administrators (US-TNT02-010)

Story: Warning at 80 percent reaches the administrators (phase 1). Size: Low. Contracts owned: none. Criteria served: none (AC-SEC-TNT02-nn).

The notification service is confirmed but no epic LLD owns it: `WarningNoticePort` is the stand-in boundary.

Platform classes called by this slice (LLD-EPIC-PLT-01): OutboxWriter, RetryPolicy, OutsideCallClient.

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-TNT02-010-BE-01 | `backend/libs/tenants/src/services/usage-warning-notifier.service.ts` | UsageWarningNotifier: deliver |  | none | new |
| ST-TNT02-010-BE-02 | `backend/libs/tenants/src/ports/warning-notice.port.ts` | WarningNoticePort: send |  | none | new |
| ST-TNT02-010-BE-03 | `backend/libs/tenants/src/ports/warning-notice.fakes.ts` | InMemoryWarningNotice: send |  | none | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| UsageWarningNotifier.deliver | 1 UsageWarningRepository.listUnsent. 2 Build one notice per tenant and capability (no personal data in the body). 3 WarningNoticePort.send with a time-out (OutsideCallClient rules when the notice leaves the platform); retry later on failure. 4 UsageWarningRepository.markSent on success. | UsageWarningRepository.listUnsent, WarningNoticePort.send, UsageWarningRepository.markSent |

### Slice 11: Models and avatar (platform administrator) (phase 2) (US-TNT02-011)

Story: Platform administrator sets the default models and maps tenants (phase 2). Size: Medium. Contracts owned: none. Criteria served: 45-06 (AC-SEC-TNT02-nn).

Back-end contracts used: API-PLT-07, API-PLT-08, API-PLT-09.

Platform classes called by this slice (LLD-EPIC-PLT-01): OutputEncoder.

High-fidelity screens: **HF-PLT-45 models and avatar**. States: main; unsaved changes; voice length out of range; mapping drawer. Stylesheet: the ported HF stylesheet of the console (`check-hf-fidelity`, foundation list); frame components `ConsoleShell` or the platform shell (point P-2).

| HF block | Component | Notes |
|---|---|---|
| Card 'Platform default set' with four pickers and voice length | DefaultSetCard | Pickers fed by the catalogue |
| Unsaved-changes bar with Discard and Save defaults | ModelsAvatarPage | Local form state only (F9) |
| Table of tenants and mapping | TenantMappingTable | Names as text |
| Drawer 'change mapping' | MappingDrawer | Own pick list and key entry not drawn (TBD-TNT02-04) |

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-TNT02-011-FE-01 | `frontend/src/features/platform/components/ModelsAvatarPage/ModelsAvatarPage.tsx` | ModelsAvatarPage: render |  | none | new |
| ST-TNT02-011-FE-02 | `frontend/src/features/platform/components/DefaultSetCard/DefaultSetCard.tsx` | DefaultSetCard: render, save |  | none | new |
| ST-TNT02-011-FE-03 | `frontend/src/features/platform/components/TenantMappingTable/TenantMappingTable.tsx` | TenantMappingTable: render | 45-06 | none | new |
| ST-TNT02-011-FE-04 | `frontend/src/features/platform/components/MappingDrawer/MappingDrawer.tsx` | MappingDrawer: render, submit |  | none | new |
| ST-TNT02-011-FE-05 | `frontend/src/features/platform/hooks/useModels.ts` | useModels: load |  | none | new |
| ST-TNT02-011-FE-06 | `frontend/src/features/platform/hooks/useSaveDefault.ts` | useSaveDefault: save |  | none | new |
| ST-TNT02-011-FE-07 | `frontend/src/features/platform/hooks/useMapTenant.ts` | useMapTenant: map |  | none | new |
| ST-TNT02-011-FE-08 | `frontend/src/features/platform/services/models.service.ts` | ModelsApi: catalogue, saveDefault, mapTenant |  | none | new |
| ST-TNT02-011-FE-09 | `frontend/src/features/platform/schemas/defaultSetSchema.ts` | defaultSetSchema: parse |  | none | new |
| ST-TNT02-011-FE-10 | `frontend/src/app/(platform)/platform/models/page.tsx` | ModelsAvatarRoute: default export |  | none | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| DefaultSetCard.save | 1 defaultSetSchema (four parts chosen, length a whole number 30 to 1800: shows 'voice length out of range'). 2 useSaveDefault with a new Idempotency-Key and the version read earlier. 3 A leaving-page warning while there are unsaved changes (the 'unsaved changes' state). 4 On 409 reload and tell the person. | useSaveDefault.save |
| TenantMappingTable.render | Rows from API-PLT-07 (tenants and their mode). **Tenant and catalogue names are shown through OutputEncoder.** 'Change' opens MappingDrawer. | OutputEncoder.render, useModels.load |

### Slice 12: Limits and usage for all tenants (platform administrator) (phase 2) (US-TNT02-012)

Story: Platform administrator sees usage against limits and sets limits (phase 2). Size: Medium. Contracts owned: none. Criteria served: 46-08 (AC-SEC-TNT02-nn).

Back-end contracts used: API-PLT-10, API-PLT-11.

Platform classes called by this slice (LLD-EPIC-PLT-01): OutputEncoder.

High-fidelity screens: **HF-PLT-46 limits and usage (all tenants)**. States: main; over 100 percent; no limit set; loading; set limits drawer. Stylesheet: the ported HF stylesheet of the console (`check-hf-fidelity`, foundation list); frame components `ConsoleShell` or the platform shell (point P-2).

| HF block | Component | Notes |
|---|---|---|
| Alert 'passed 80 percent' or 'over a limit' | LimitsUsagePage | From the response flags |
| Toolbar: search, month, Export | LimitsUsagePage | Export is TBD-TNT02-01 |
| Table with usage bars and Set limits | UsageTable | Skeleton rows for the loading state |
| Drawer 'set limits' with switches | LimitsDrawer | Fields as API-PLT-11 |

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-TNT02-012-FE-01 | `frontend/src/features/platform/components/LimitsUsagePage/LimitsUsagePage.tsx` | LimitsUsagePage: render |  | none | new |
| ST-TNT02-012-FE-02 | `frontend/src/features/platform/components/UsageTable/UsageTable.tsx` | UsageTable: render | 46-08 | none | new |
| ST-TNT02-012-FE-03 | `frontend/src/features/platform/components/LimitsDrawer/LimitsDrawer.tsx` | LimitsDrawer: render, submit |  | none | new |
| ST-TNT02-012-FE-04 | `frontend/src/features/platform/hooks/useLimits.ts` | useLimits: load |  | none | new |
| ST-TNT02-012-FE-05 | `frontend/src/features/platform/hooks/useSaveLimits.ts` | useSaveLimits: save |  | none | new |
| ST-TNT02-012-FE-06 | `frontend/src/features/platform/services/limits.service.ts` | LimitsApi: list, setLimits |  | none | new |
| ST-TNT02-012-FE-07 | `frontend/src/features/platform/schemas/limitsSchema.ts` | limitsSchema: parse |  | none | new |
| ST-TNT02-012-FE-08 | `frontend/src/app/(platform)/platform/limits/page.tsx` | LimitsUsageRoute: default export |  | none | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| UsageTable.render | 1 Rows come from useLimits (server paged, B19, F22; search and month filter sent to the server). 2 Bars: normal, warning at 80 percent, over at 100 percent; the 'no limit set' row says so. 3 **Tenant names through OutputEncoder.** 4 'Set limits' opens LimitsDrawer. | OutputEncoder.render, useLimits.load |
| LimitsDrawer.submit | limitsSchema (whole numbers, empty clears a limit, length 30 to 1800); useSaveLimits with a new Idempotency-Key and the version; on 409 reload. | useSaveLimits.save |

### Slice 13: Usage and limits for the tenant administrator (phase 2) (US-TNT02-013)

Story: Tenant administrator sees usage against limits and asks for a change (phase 2). Size: Medium. Contracts owned: none. Criteria served: 38-06 (AC-SEC-TNT02-nn).

Back-end contracts used: API-RES-06, API-SET-09.

Platform classes called by this slice (LLD-EPIC-PLT-01): OutputEncoder.

High-fidelity screens: **HF-TEN-38 usage and limits**. States: main; limit reached; no usage yet; request a change dialog. Stylesheet: the ported HF stylesheet of the console (`check-hf-fidelity`, foundation list); frame components `ConsoleShell` or the platform shell (point P-2).

| HF block | Component | Notes |
|---|---|---|
| Period selector and Request a change button | TenantUsagePage | Opens the dialog |
| Alert over 80 percent or limit reached | TenantUsagePage | Reset date from the server |
| Card per capability with bar | UsageCard | Ported bar styles |
| Dialog 'Request a change' | RequestChangeDialog | Platform contact name is TBD-TNT02-03 |

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-TNT02-013-FE-01 | `frontend/src/features/tenant-settings/components/TenantUsagePage/TenantUsagePage.tsx` | TenantUsagePage: render |  | none | new |
| ST-TNT02-013-FE-02 | `frontend/src/features/tenant-settings/components/UsageCard/UsageCard.tsx` | UsageCard: render |  | none | new |
| ST-TNT02-013-FE-03 | `frontend/src/features/tenant-settings/components/RequestChangeDialog/RequestChangeDialog.tsx` | RequestChangeDialog: render, submit | 38-06 | none | new |
| ST-TNT02-013-FE-04 | `frontend/src/features/tenant-settings/hooks/useTenantUsage.ts` | useTenantUsage: load |  | none | new |
| ST-TNT02-013-FE-05 | `frontend/src/features/tenant-settings/hooks/useRequestChange.ts` | useRequestChange: send |  | none | new |
| ST-TNT02-013-FE-06 | `frontend/src/features/tenant-settings/services/usage.service.ts` | UsageApi: read, requestChange |  | none | new |
| ST-TNT02-013-FE-07 | `frontend/src/features/tenant-settings/schemas/changeRequestSchema.ts` | changeRequestSchema: parse |  | none | new |
| ST-TNT02-013-FE-08 | `frontend/src/app/(console)/results/usage/page.tsx` | TenantUsageRoute: default export |  | none | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| RequestChangeDialog.submit | changeRequestSchema (capability, whole number, reason up to the server limit); useRequestChange with a new Idempotency-Key; the button is disabled while sending. **The reason is only sent and shown back as text (OutputEncoder); the platform-side display is TBD-TNT02-03.** | useRequestChange.send, OutputEncoder.render |
| TenantUsagePage.render | Period switch (this month, last month); one UsageCard per capability with the bar, percent, left and 'Ask for more'; the alert for over 80 percent or a reached limit with the reset date; the 'no usage yet' state. | useTenantUsage.load |

## 7. Contract ownership

| Contract | Owner story | Use in this epic |
|---|---|---|
| API-PLT-07 read catalogue, API-PLT-08 save default | US-TNT02-001 | ModelCatalogueController, ModelCatalogueService (slice 1) |
| API-PLT-09 map a tenant | US-TNT02-002 | ModelMappingController, TenantModelMappingService (slice 2) |
| API-PLT-11 set limits | US-TNT02-003 | TenantLimitController, TenantLimitService (slice 3) |
| API-PLT-10 usage against limits (all tenants) | US-TNT02-006 | PlatformLimitsController, UsageReportService (slice 6) |
| API-RES-06 own usage | US-TNT02-007 | TenantUsageController (slice 7) |
| API-SET-09 change request | US-TNT02-008 | LimitChangeRequestController, LimitChangeRequestService (slice 8) |
| Chat calls (session, may use, report use) | US-TNT02-009, TBD-TNT02-02 | ChatPolicyService, ChatPolicyController (slice 9); no contract id until the chat team fixes it |
| API-RES-07 and API-RES-08 (usage export) | US-TEN03-005 (EPIC-TEN-03) | Not used here; `UsageExportPort` is the stand-in for the platform export (TBD-TNT02-01) |
| Standard error body (Error schema in `docs/openapi/admin.v1.json`) | Contract files | Produced by StandardErrorFilter (PLT-01) |

## 7a. Security controls (OWASP control table)

One row per control, grouped under A01 to A10. All 22 criteria of the epic are here; a code with no criterion in this epic is shown as N/A with its reason. Class.method and the sub-task are those of this epic's own slice that calls or configures the class; the last column names the platform class that does the work (LLD-EPIC-PLT-01) or says New.

| Code | Control (plain words) | Story or contract | Class.method | Sub-task | Epic criterion | Reuse or new |
|---|---|---|---|---|---|---|
| A01 | A changed tenant id in the request has no effect: only the caller's tenant is read or changed | US-TNT02-007 | TenantUsageController.read | ST-TNT02-007-BE-01 | AC-SEC-TNT02-38-01 | Reuse TenantContext (LLD-EPIC-PLT-01) |
| A01 | A caller who is not a Tenant Administrator or Platform Administrator is refused and logged | US-TNT02-007 | TenantUsageController.read | ST-TNT02-007-BE-01 | AC-SEC-TNT02-38-02 | Reuse RouteGuard, RbacMatrix (LLD-EPIC-PLT-01) |
| A01 | Only a Platform Administrator may map a tenant or save the default set; others get the standard refusal and a security-log entry | US-TNT02-002 | ModelMappingController.map | ST-TNT02-002-BE-01 | AC-SEC-TNT02-45-01 | Reuse RouteGuard, RequirePermission (LLD-EPIC-PLT-01) |
| A01 | Only a Platform Administrator may read all tenants' usage or set limits | US-TNT02-003 | TenantLimitController.set | ST-TNT02-003-BE-01 | AC-SEC-TNT02-46-01 | Reuse RouteGuard, RequirePermission (LLD-EPIC-PLT-01) |
| A01 | A Tenant Administrator calling the all-tenants usage gets the refusal; own figures only from API-RES-06 | US-TNT02-006 | PlatformLimitsController.list | ST-TNT02-006-BE-01 | AC-SEC-TNT02-46-02 | Reuse RouteGuard, RbacMatrix (LLD-EPIC-PLT-01) |
| A01 | The exported file is reached only through a short-lived address for the requesting Platform Administrator | US-TNT02-006 | UsageExportPort.start | ST-TNT02-006-BE-06 | AC-SEC-TNT02-46-07 | Reuse DownloadPermissionGuard, FileStore (LLD-EPIC-PLT-01) |
| A02 | A provider key is never shown in full: at most its last four characters | US-TNT02-002 | ProviderKeyMask.show | ST-TNT02-002-BE-05 | AC-SEC-TNT02-45-03 | New: epic-specific mask; logs also use LogMasker (LLD-EPIC-PLT-01) |
| A02 | No customer name, mobile number or provider key is in a count, log or report | US-TNT02-004 | UsageMeter.record | ST-TNT02-004-BE-01 | AC-SEC-TNT02-X-02 | Reuse LogMasker, SensitiveFieldList, MaskedLogger (LLD-EPIC-PLT-01) |
| A03 | The reason of a change request is limited in length and stored as plain text | US-TNT02-008 | LimitChangeRequestController.send | ST-TNT02-008-BE-01 | AC-SEC-TNT02-38-03 | Reuse StrictValidationPipe (LLD-EPIC-PLT-01) |
| A03 | The reason is shown as plain text wherever it is displayed | US-TNT02-013 | RequestChangeDialog.submit | ST-TNT02-013-FE-03 | AC-SEC-TNT02-38-06 | Reuse OutputEncoder (LLD-EPIC-PLT-01) |
| A03 | A wrong type or an unknown catalogue id is refused with a field error and nothing is stored | US-TNT02-001 | ModelSetPolicy.assertValid | ST-TNT02-001-BE-05 | AC-SEC-TNT02-45-04 | Reuse StrictValidationPipe, ValidationFailedException (LLD-EPIC-PLT-01) |
| A03 | Catalogue and tenant names with markup are shown as plain text | US-TNT02-011 | TenantMappingTable.render | ST-TNT02-011-FE-03 | AC-SEC-TNT02-45-06 | Reuse OutputEncoder (LLD-EPIC-PLT-01) |
| A03 | A limit that is out of range, not a whole number or a text is refused with a field error | US-TNT02-003 | LimitValuePolicy.assertValid | ST-TNT02-003-BE-04 | AC-SEC-TNT02-46-04 | Reuse StrictValidationPipe, ValidationFailedException (LLD-EPIC-PLT-01) |
| A03 | A tenant name with markup is shown as plain text in the table | US-TNT02-012 | UsageTable.render | ST-TNT02-012-FE-02 | AC-SEC-TNT02-46-08 | Reuse OutputEncoder (LLD-EPIC-PLT-01) |
| A04 | A double click on Send makes one request | US-TNT02-008 | LimitChangeRequestController.send | ST-TNT02-008-BE-01 | AC-SEC-TNT02-38-04 | Reuse IdempotencyInterceptor (LLD-EPIC-PLT-01) |
| A04 | The same save sent twice gives the same result and one audit entry per real change | US-TNT02-001 | ModelCatalogueController.saveDefault | ST-TNT02-001-BE-01 | AC-SEC-TNT02-45-05 | Reuse IdempotencyInterceptor (LLD-EPIC-PLT-01) |
| A04 | Two saves at the same moment: the one with an old version is refused as a conflict | US-TNT02-003 | TenantLimitRepository.saveIfVersion | ST-TNT02-003-BE-06 | AC-SEC-TNT02-46-05 | New: version column compared on save, VersionConflictException (409); epic-specific |
| A04 | A page size above the maximum or an unknown sort name is refused | US-TNT02-006 | UsageReportService.listAll | ST-TNT02-006-BE-04 | AC-SEC-TNT02-46-06 | Reuse SortFilterWhitelist, RequestLimitsPolicy (LLD-EPIC-PLT-01) |
| A04 | If the check or the roll-up fails, paid capabilities are 'not allowed' (fail closed); the assistant keeps answering from approved content | US-TNT02-005 | LimitChecker.mayUse | ST-TNT02-005-BE-01 | AC-SEC-TNT02-X-01 | Reuse FailClosedRunner (LLD-EPIC-PLT-01) |
| A05 | Settings, headers and error detail | none | N/A | none | none | Not applicable here: headers, cookies and error bodies are the platform defaults; the numbers of LimitsConfig carry no secret and come from config/ (B12) |
| A06 | Libraries and their versions | none | N/A | none | none | Not applicable here: no new library is introduced; the dependency review of LLD-EPIC-PLT-01 covers the build |
| A07 | Sign-in, session and passwords | none | N/A | none | none | Not applicable here: this epic has no sign-in or session of its own; the staff session and its rules belong to EPIC-STF-01 and the platform session classes |
| A08 | Integrity of files, updates and data in transit | none | N/A | none | none | Not applicable here: no file is read or stored by this epic; the signed route of the chat adapter (SignatureGuard) is TBD-Future and carries no criterion in the stories |
| A09 | A change request is audited with who, which limit, new number and when | US-TNT02-008 | LimitChangeRequestService.send | ST-TNT02-008-BE-03 | AC-SEC-TNT02-38-05 | Reuse AuditWriter (LLD-EPIC-PLT-01) |
| A09 | Every default or mapping save is audited with who, tenant, old set, new set and when | US-TNT02-002 | TenantModelMappingService.map | ST-TNT02-002-BE-03 | AC-SEC-TNT02-45-02 | Reuse AuditWriter (LLD-EPIC-PLT-01) |
| A09 | Saving limits, switches or length is audited with fields, old and new values | US-TNT02-003 | TenantLimitService.set | ST-TNT02-003-BE-03 | AC-SEC-TNT02-46-03 | Reuse AuditWriter (LLD-EPIC-PLT-01) |
| A10 | Calls to other addresses on a user's behalf | none | N/A | none | none | Not applicable here: no address comes from a user; the warning notice leaves through the notification port and the platform outside-call client with a fixed target |

Two controls are `New` and are epic-specific: the key mask (`ProviderKeyMask`) and the version check on save (`TenantLimitRepository.saveIfVersion` with `VersionConflictException`); both are in the register of section 3. `SecretsStorePort` is added to the platform with the action "add to platform" (request R-1 in section 11). Criteria used by two stories (for example 45-01, 38-01) are also on the rows of both slices.

## 8. Integration and Dependencies

### 8.1 What this epic needs from others

| Need | Status | Where used | How reached | Stand-in until it exists |
|---|---|---|---|---|
| Tenant record: exists, state, page of tenants | Confirmed: LLD-EPIC-TNT-01 (written; ST-TNT01-004-BE-05) | Slices 2, 3, 6 | `TenantStateReader` (exists, stateOf, listPage) | Test sets tenants directly |
| Platform classes (guards, audit, idempotency, outbox, cache, fail-closed) | Confirmed: EPIC-PLT-01 | All back-end slices | Register classes | InMemory stand-ins of that LLD |
| Secrets store for provider keys | TBD-Future (not in the platform register) | Slice 2 | `SecretsStorePort` | InMemorySecretsStore |
| Conversation chat (separate code base) | TBD-Future, TBD-TNT02-02 | Slices 4, 5, 9 | `ChatPolicyService`, `ChatPolicyController` (signed route) | Tests call the service directly |
| Notification service (e-mail and in-app bell) | Confirmed; no epic LLD owns it (not among the 23 epics), so the adapter of `WarningNoticePort` is TBD-Future | Slice 10 | `WarningNoticePort` | InMemoryWarningNotice |
| Usage export | TBD-Future, TBD-TNT02-01 | Slice 6 | `UsageExportPort` | InMemoryUsageExport |
| Platform-side list and answer of change requests | TBD-Future, TBD-TNT02-03 | Slice 8 | Stored rows | None needed |
| Own pick list and key entry on PLT-45 | TBD-Future, TBD-TNT02-04 | Slices 2, 11 | Not drawn | Screen shows flags only |
| Catalogue content (OI-002) | TBD-Future, TBD-TNT02-06 | Slice 1 | Seed | Sample entries |
| Tenant's own voice length and fallback switch (programme settings) | Confirmed: LLD-EPIC-TEN-01 (written; `TenantSettingsReader`, ST-TEN01-001-BE-07) | Slice 3, 9 | `TenantSettingsReader` | Read from tenant_limit only |

### 8.2 What other epics need from this one

EPIC-TNT-01 reads the model summary and the usage summary of one tenant (`TenantModelMappingService.read`, `UsageReportService.forTenant`). The conversation and assessment epics ask `ChatPolicyService` (through the chat) before a paid capability. EPIC-TEN-03 export stories read `UsageReportService`. The platform shell menu links to PLT-45 and PLT-46.

### 8.3 Classes cited from other epics

| Class | Owner epic and LLD | Status | Used in slice | Stand-in |
|---|---|---|---|---|
| TenantStateReader | LLD-EPIC-TNT-01, ST-TNT01-004-BE-05 | Written | 2, 3, 6 | Test sets tenants |
| TenantSettingsReader | LLD-EPIC-TEN-01, ST-TEN01-001-BE-07 (methods `programme`, `assistant`) | Written | 3, 9 | Own table only |
| WarningNoticePort implementation (notification service) | No epic LLD owns the notification service | TBD-Future (no owner LLD) | 10 | InMemoryWarningNotice |
| Export operations API-RES-07 and API-RES-08 | LLD-EPIC-TEN-03, `ExportService` ST-TEN03-005-BE-08 and `ExportController` ST-TEN03-005-BE-12 | Written; not called from this epic (usage export is the tenant's own, `UsageExportPort` is the platform one, TBD-TNT02-01) | 7 | None |
| ConsoleShell and platform shell (front end) | No epic LLD owns them (open point P-2 of LLD-EPIC-STF-01) | TBD-Future (no owner LLD) | 11, 12, 13 | Frame stubs in tests |
| ConfirmDialog, StateMessage (front end) | LLD-EPIC-CUS-02, ST-CUS02-007-FE-04 and ST-CUS02-010-FE-02 (`components/shared`) | Written | 11, 12, 13 | Frame stubs in tests |

### 8.4 Risks

| Risk | Effect | Answer |
|---|---|---|
| The live counter is lost (cache restart) | A tenant could go over its limit for up to an hour | `LiveCounter.rebuild` reads the month's records; the roll-up repairs the counter every hour |
| A very busy tenant writes many usage rows | Table growth | {blue}Suggested: one row per use now; if volume needs it, group per minute with the same use-id rule{/blue} |
| Platform tables carry `tenant_id` as a key without the tenant filter | A mistake could expose another tenant's count | Only the services of this epic read them; the tenancy probe covers API-RES-06; point P-2 |
| The chat's transport is not fixed | Adapter shape may change | Service methods stay; only the controller changes (TBD-TNT02-02) |

## 9. Build order

By dependency, not by story number (sprint allocation comes at sprint planning).

| Step | What | Slices | Needs |
|---|---|---|---|
| 1 | Config, enum, catalogue, default, mapping and limit tables, models, repositories | 1, 2 (data), 3 (data) | PLT-01 base classes, EPIC-TNT-01 tenant record |
| 2 | Secrets port, key store, mask, mapping service | 2 | step 1 |
| 3 | Limit set, snapshot cache, value policy | 3 | step 1 |
| 4 | Usage meter, live counter, roll-up | 4 | steps 1 and 3 |
| 5 | Limit checker, warning raiser, notifier | 5, 10 | steps 3 and 4 |
| 6 | Platform and tenant usage reads, change request | 6, 7, 8 | steps 3 and 4 |
| 7 | Chat adapter | 9 | steps 2 to 5 |
| 8 | Screens PLT-45, PLT-46, TEN-38 (phase 2) | 11, 12, 13 | steps 2, 3, 6 |

## 10. Test plan summary

Counted from the stories: 13 stories, 96 acceptance criteria (22 are security criteria). The security tests (S) come one per criterion from section 7a.

| Type | Tool | Count | Where the result goes |
|---|---|---|---|
| Unit (J) | Vitest, `*.spec.ts` beside the class | 72 files (one per class with logic) | test results folder of the module |
| API (P) | Vitest with supertest, `backend/tests/api` | 7 operations (success, each error code of the contract, refusal for each other role) | same |
| Contract (C) | contract test against `docs/openapi` | 7 (one per operation) | same |
| Security (S) | the tests of section 7a, `tests/rbac`, `tests/tenancy` | 22 (one per criterion) | same |
| End-to-end (E) | Playwright, `tests/e2e` | 3 journeys in phase 2 (set the default and map a tenant; set limits and see the bar change; ask for a limit change) | same |
| UX | `tests/ux` | 13 (one `UX-*` case per screen and state of the front-end slices) | same |
| Workflow (WF-) and integration (IT-) journeys | the owning epics | IT chat adapter journey (use, warn, stop) and WF tenant limit change | - |

The dedicated OWASP (O), negative-case (N) and performance (F) suites are listed by name once their skills exist: {blue}O: the 22 criteria; N: one per refusal row; F: meter ingest rate and limit-check latency{/blue}.

## 11. Open points

{blue}Each point has a suggested answer; none is confirmed.{/blue}

| # | Point | Suggested answer |
|---|---|---|
| P-1 | Limits and usage live in `libs/tenants` (as structure v0.6 says), not in new libs `policy` and `metering` (as the story hints say; B14 weighs the other way) | Accept `tenants`; split a `metering` lib later if it grows past a few thousand lines |
| P-2 | Platform administrators read and write rows of every tenant, but T2 says the tenant comes from the caller | Platform-owned tables with `tenant_id` as a key, reached only through the services of this epic after a platform permission check; platform class request R-2 asks LLD-EPIC-PLT-01 to confirm a platform scope for `TenantContext` |
| P-3 | Request R-1 to the platform register: `SecretsStorePort` (put, has, remove) and its adapter | Add to platform in `libs/infrastructure`; this epic only calls it |
| P-4 | Route group `(platform)` for PLT-45 and PLT-46 (structure rule F16 says later) | Add now, same decision as point P-2 of LLD-EPIC-STF-01 |
| P-5 | Optimistic version check on save is written here (`New`) | If another epic needs it, move `saveIfVersion` and `VersionConflictException` to the platform |
| P-6 | Idempotency-Key on the limit and mapping saves plus the version: both are used | Keep both: the key stops a double click, the version stops two people overwriting each other |
| P-7 | Chat transport (HTTP route or message) and its signing | Signed HTTP route in `apps/voice-gateway` using `SignatureGuard`; fixed with the chat team |
| P-8 | Warning percent is 80 and the default limits for a new tenant | Suggested in `LimitsConfig`; values from the platform owner |
| P-9 | Counting 'speech minutes' (rounding) | Whole seconds stored, minutes shown rounded up; owner to confirm |

## 12. Version history

| Version | Date | Change |
|---|---|---|
| 0.1 | 29 Dec 2026 | First draft (pass 1) of the epic LLD step |
| 0.1 rev. S20.1 | 29 Dec 2026 | Section 3a "Libraries from the HLD" and database items added |
