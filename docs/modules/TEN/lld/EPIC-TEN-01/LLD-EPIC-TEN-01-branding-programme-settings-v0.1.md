# LLD · EPIC-TEN-01 Branding and programme settings

**Version 0.1** · 29 Dec 2026 · Draft for review · Pass 1 (design only; pseudo-code comes after acceptance)  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose, scope, status

This is the Low-Level Design of **EPIC-TEN-01**. It designs the **shared, versioned and audited save of a tenant's settings**, the **branding**, the **programme settings**, the **fourteen avatar messages**, the **template load**, and the **assistant settings** operations (phase 1, back end), and the **two console pages TEN-33 and TEN-34** (phase 2, front end). The platform security classes are **reused** from LLD-EPIC-PLT-01 and are not designed again; section 3.4 lists the ones this epic calls.

| Item | Value |
|---|---|
| Stories | 8 (TEN-01 stories 001 to 008): 6 back end or integration (phase 1), 2 front end (phase 2) |
| Epic criteria | 20 (security acceptance criteria AC-SEC-TEN01-...), all placed in section 7a and in a slice |
| Contracts owned | 8 (API-SET-01 to API-SET-08; API-SET-05 and API-SET-06, the assistant settings, through US-TEN01-006 by the decision of 28 Dec 2026) |
| Screens | 2 pages (TEN-33 branding, four states; TEN-34 programme settings, four states), phase 2. The assistant settings page TEN-31 belongs to EPIC-CNT-03 |
| Sources read | The epic and its stories; the platform security LLD (EPIC-PLT-01, the reuse register); the project structure v0.6; the back-end and front-end scaffold; the HLD; the contract file; the high-fidelity pages named in the stories |
| Status | Draft v0.1 for review |

**Documents that do not exist yet.** There is **no coding and documentation standard** and **no foundation data model** in this project (those steps were deferred). So: (1) the limits of this LLD are taken from the skill, **250 lines per class and 30 lines per method**; (2) trace tags and class blocks follow the skill; (3) the data this epic needs is listed in section 5, marked {blue}Suggested - to confirm{/blue}, and moves into the foundation data model when that step is done.

**Paths.** Back-end paths start at `source-code/backend`, front-end paths at `source-code/frontend`; `docs/` is at the repository root. In the tables the first part is left out only where the column says so.

## 2. Approach in plain words

- **Reuse first.** Guards, validation, audit, idempotency, transaction, file checks and output encoding come from the platform register (LLD-EPIC-PLT-01). This epic writes only what a setting needs.
- **One save path for every area.** Branding, programme settings and messages are saved by one class, `SettingsSaveService`, that checks the version, writes the version row and the audit entry and switches the active values in one transaction. The area services only validate and hand over the values (story 001).
- **One reader for the tenant look and values.** `TenantSettingsReader` is the only reader of settings (rule T4: cached, one reader). The customer and conversation epics read through it. A save drops the cached copy after commit.
- **Earlier values are kept.** The version table is append only: the repository has no update or delete method.
- **Settings live in `libs/tenants`.** The structure v0.6 places per-tenant settings and branding there (the stories said `tenant-settings`, `policy` and `audit`); see section 3.3.
- **Assume, never block.** Counts of question types, the approved answers with a video, the tenant limit and the logo file are reached through ports with stand-ins (section 8). The template load and the history view have no operation yet (TBD-Future).
- **Admin screens are phase 2.** Front-end slices carry the mark (phase 2); back-end slices are phase 1.

## 3. Reuse and change register

### 3.1 What exists in the source today

| Item | What is there | Action | Why |
|---|---|---|---|
| backend/libs/tenants | `src/index.ts` and `src/module.ts` only (empty) | Keep, extend | Home of the settings models, repositories, services, policies and ports of this epic |
| backend/apps/admin-api | `main.ts`, `module.ts` empty; folders with `.gitkeep` | Keep, extend | New `controllers/settings/`, files in `dtos/settings/` and `transformer/` |
| backend/apps/control-panel | `main.ts`, `module.ts`; `LoadContentCommand` comes from LLD-EPIC-CNT-01 | Keep, extend | One new class `services/settings-template-part.service.ts` that plugs into the content loader of CNT-01 (no second command) |
| backend/config | Only `.gitkeep` (the platform epic adds files) | Extend | New `programme-defaults.ts` (platform defaults of the programme settings, rule B12) |
| backend/resources | Only `.gitkeep` | Extend | `avatar-standard-messages.json` (the fourteen standard wordings, English and Hindi) |
| backend/migrations | Only `.gitkeep` | Extend | Five migrations (section 5) |
| backend/tests/api, rbac, tenancy, e2e | Only `.gitkeep` | Extend | Entries for this epic's routes and tables; one rule journey |
| frontend/src/features/tenant-settings | `components` folder only (empty) | Keep, extend | Both console pages; add `hooks services schemas types constants` and `index.ts` (the anatomy of rule F6) |
| frontend/src/constants/addressMap.ts | Exists | Extend | Two lines: `/settings/branding`, `/settings/programme` (rule F18) |
| frontend/src/app | Only the generator root page and layout | Extend | Two route files under `(console)/settings/` |

### 3.2 Platform and domain

**Domain** (this epic): the setting values, their rules (colour contrast, certificate placeholders, programme limits, message wording), the version store and the template load. **Platform** (reused): guards, tenant filter, validation, audit, idempotency, transaction, file checks, output encoding. `SettingsSaveService` and `TenantSettingsReader` are domain classes written once here and used by the other epics; they are listed in section 3.5.

### 3.3 Story hint and class name

The stories name classes and libraries in their hints. Where this LLD uses another name or folder, the table says why. Nothing else changes.

| Story hint | Class or folder in this LLD | Reason |
|---|---|---|
| libs/tenant-settings (BrandingService, ProgrammeSettingsService, AvatarMessageService) | libs/tenants | The structure v0.6 has no `tenant-settings` library; per-tenant settings and branding belong to `tenants` (the front-end feature is `tenant-settings`) |
| SettingsVersionStore (libs/audit) | SettingsVersionRepository and SettingsSaveService in libs/tenants | `audit` is a technical library below `tenants`; the version table is a domain table of settings. The audit entry itself is written by the platform `AuditWriter` |
| ContrastPolicy (libs/policy) | ContrastPolicy in `libs/tenants/src/policies/` | There is no `policy` library |
| AssistantSettingsService (libs/settings, stories of EPIC-CNT-03) | AssistantSettingsService in `libs/tenants` | The contract API-SET-05 and 06 is owned here (decision 28 Dec 2026); the class is written once, here (point P-3) |
| US-TEN01-006 'no new class' | Assistant-settings classes of slice 6 and the rule journey | A contract owner also owns its controller and service |
| BrandingPage, ProgrammeSettingsPage (features/tenant-admin) | Same names in `features/tenant-settings` | The structure names the feature `tenant-settings` |
| SettingsTemplateLoader (libs/tenant-settings) | SettingsTemplatePartLoader in `apps/control-panel/src/services/` (a TemplatePartLoader of LLD-EPIC-CNT-01) and SettingsTemplateRowPolicy in `libs/tenants` | One load for settings, branding and content: the content loader of CNT-01 runs every part in one transaction. A lib cannot import the content interface (layer rule B3), so the part sits in the app |
| Template load operation (assumed) | The command `LoadContentCommand` of LLD-EPIC-CNT-01 | No operation exists in the contract (TBD-TEN01-04); the control panel is the structure's tool for loads |
| TenantSettingsPort (customer epic port, LLD-EPIC-CUS-01) | TenantSettingsReader implements `lookFor`, `sessionTimes`, `retentionDays` | The customer epic wrote the port; this epic gives the implementation |

### 3.4 Platform classes this epic reuses (not redesigned)

All of these are built by EPIC-PLT-01 (LLD-EPIC-PLT-01, section 3 register). Names and methods are those of the register.

| Platform class | Method used | Used by (this LLD) | Purpose here |
|---|---|---|---|
| RouteGuard | canActivate | BrandingController, ProgrammeSettingsController, AvatarMessageController, AssistantSettingsController | Role check on every settings operation |
| RequirePermission | forRoute | The four controllers | Permission name on each route |
| PermissionResolver | resolve | ProgrammeSettingsService.save | Current role read on every save; a role changed to one that cannot edit is refused on the next save |
| PermissionResolver | has | AvatarMessageService.save | The Content Owner may edit wording only |
| TenantContext | requireTenant | BrandingService, ProgrammeSettingsService, AvatarMessageService, AssistantSettingsService, SettingsSaveService, TenantSettingsReader | Tenant always from the signed token |
| BaseModel | forTenant | All repositories of this epic | Tenant filter on every read |
| TenantPolicyBuilder | apply | The six migrations | Row-level policy on each new table |
| StrictValidationPipe | transform | BrandingDto, ProgrammeSettingsDto, AvatarMessagesDto, AssistantSettingsDto | Types, lengths, formats and ranges; unknown fields refused |
| ValidationFailedException | (422 | ProgrammeSettingsPolicy, ContrastPolicy, AvatarMessagePolicy | 422 with every wrong field named; nothing saved |
| ResponseMapper | map | BrandingTransformer, ProgrammeSettingsTransformer, AvatarMessageTransformer, AssistantSettingsTransformer | Only the contract fields leave the server |
| IdempotencyInterceptor | intercept | The four controllers (every save route) | A repeated key returns the first answer |
| TransactionHelper | run | SettingsSaveService.save, SettingsTemplatePartLoader.load (joins the one transaction opened by ContentImportLoader.load) | Version row, audit entry and active values in one transaction |
| TransactionHelper | afterCommit | SettingsSaveService.save | Drops the cached copy of the settings after commit |
| AuditWriter | record | SettingsSaveService.save | Who, which fields, old and new values, when |
| CachePort | get | TenantSettingsReader | Cached read of the active values |
| LogMasker | mask | SettingsChangeDiff.diff | No customer personal data or secret in an audit entry or log |
| MaskedLogger | log | SettingsSaveService, SettingsTemplatePartLoader | The only logger used |
| FileChecker | check | LogoFileGuard.assertOwnChecked | Type by content, size and name of the logo (checked again at save) |
| PlainDataReader | parse | SettingsTemplateRowPolicy.checkRows (rows are read as plain data by ContentTemplatePort.read of LLD-EPIC-CNT-01) | No code or object type comes from the template |
| FileStore | get | LogoFileGuard | Reads the stored logo for the check |
| DownloadPermissionGuard | canActivate | BrandingPreview (through the logo address of API-FIL-03) | Short-lived file address of the own tenant only |
| OutputEncoder | render | BrandingPreview, MessagesSection, BrandingForm | Names, wording and messages shown as text |
| AccessDeniedException | (403 standard error) | SettingsSaveService (record outside the tenant) | Record-level refusal answered as not found |
| ActionFailedException | (standard error) | SettingsSaveService.save | Standard error after rollback; no field changed |
| StandardErrorFilter | catch | VersionConflictException (409) in all four controllers | Standard error body |
| SecurityEventEmitter | emit | SettingsSaveService.save | Counts a refused version conflict or cross-tenant attempt |
| RouteInventory | assertGuardedOrPublic | SettingsRouteEntries | Every settings route is on the guarded list |
| RbacMatrix | forEachRestrictedAction | SettingsRbacEntries | Direct call of each action by every other role |
| TenancyProbe | crossTenantRead | SettingsProbeEntries | Tenant A reads and saves the settings of tenant B: nothing happens |

### 3.5 Classes of this epic that other epics call (epic register)

| Class | Folder | Methods | How another epic uses it | Action | Sub-task |
|---|---|---|---|---|---|
| SettingsSaveService | `backend/libs/tenants/src/services/` | save | Area services call save(area, values, expectedVersion, apply): checks the version, writes the version row and the audit entry, switches the active values, all in one transaction. | epic-specific | ST-TEN01-001-BE-06 |
| TenantSettingsReader | `backend/libs/tenants/src/services/` | read, branding, programme, messages, assistant, hasSaved, lookFor, sessionTimes, retentionDays | The one reader of tenant settings (rule T4). Implements `TenantSettingsPort` of LLD-EPIC-CUS-01 (`lookFor`, `sessionTimes`, `retentionDays`); `read(area)` is used by the assessment settings reader (LLD-EPIC-CUS-06) and by the limits epic; the conversation adapter and the readiness check use `assistant` and `hasSaved`. Cached, never from a request. {blue}`retentionDays` has no field in the contract: it returns the platform default until a setting exists (point P-10).{/blue} | epic-specific | ST-TEN01-001-BE-07 |
| LogoFilePort | `backend/libs/tenants/src/ports/` | assertOwnedAccepted, shortAddress | Bound in the admin-api module to `StoredFileLinkChecker.assertOwnedAccepted` and `FileAddressService.forStaff` of LLD-EPIC-CNT-01: the logo must belong to the tenant, be accepted and have the purpose tenant-logo; the address is short-lived and bound to the tenant. | epic-specific | ST-TEN01-002-BE-04 |
| ContrastPolicy | `backend/libs/tenants/src/policies/` | ratio, assertReadable | The programme and certificate pages call ratio(colour) to show the measured contrast. | epic-specific | ST-TEN01-002-BE-06 |
| CertificateWordingPolicy | `backend/libs/tenants/src/policies/` | assertPlaceholders | The certificate maker (EPIC-CUS-07) takes the wording and fills only {name}, {programme} and {tenant}; text is output-encoded. | epic-specific | ST-TEN01-002-BE-07 |
| ContentReadinessPort | `backend/libs/tenants/src/ports/` | countsPerType, translationStatus | Implemented by the content library: question counts per quiz type and the translation status per language. | epic-specific | ST-TEN01-003-BE-05 |
| StandardAvatarMessages | `backend/resources/` | standardFor, keys | The standard wording of the fourteen messages in English and Hindi; the conversation adapter reads a tenant message through TenantSettingsReader.messages, which falls back to it. | epic-specific | ST-TEN01-004-BE-01 |
| SettingsTemplatePartLoader | `backend/apps/control-panel/src/services/` | part, load | Registered with `ContentImportLoader` (LLD-EPIC-CNT-01) by the control-panel module, so one load covers settings, branding, messages and content. | epic-specific | ST-TEN01-005-BE-02 |
| ApprovedAnswerReaderPort | `backend/libs/tenants/src/ports/` | withVideo | Implemented by the assistant knowledge library: which of these answer ids are approved and have a video. | epic-specific | ST-TEN01-006-BE-04 |
| AssistantSettingsService | `backend/libs/tenants/src/services/` | read, save | The assistant settings page of EPIC-CNT-03 (TEN-31) calls API-SET-05 and 06 through this class; the conversation adapter reads the switch through TenantSettingsReader.assistant. | epic-specific | ST-TEN01-006-BE-06 |

### 3.6 Classes this epic cites from other epics

| Class | Owner epic LLD | Status | Stand-in until it exists | Used in |
|---|---|---|---|---|
| StoredFileLinkChecker.assertOwnedAccepted and FileAddressService.forStaff (implement LogoFilePort); LLD-EPIC-CNT-01 names the binding `LogoFileAdapter` (readOwn, shortAddress; ST-CNT01-005-BE-07), whose method `readOwn` differs from `assertOwnedAccepted` (conflict listed in the alignment report) | LLD-EPIC-CNT-01 (written) | Built there; purpose `tenant-logo` must be added to FilePurposePolicy (point P-11) | InMemoryLogoFile | LogoFileGuard, BrandingService |
| StageService (list, create, move, remove), StageNotEmptyException | LLD-EPIC-CNT-01 (written) | Built | Tests call it directly | TenantSettingsRulesJourney |
| ContentImportLoader.load, TemplatePartLoader (interface), ContentTemplatePort.read, ContentTemplateChecker.check, LoadContentCommand | LLD-EPIC-CNT-01 (written) | Built | Test calls the part loader directly | SettingsTemplatePartLoader |
| TenantSettingsPort (lookFor, sessionTimes, retentionDays), TenantProvider, CustomerShell | LLD-EPIC-CUS-01 (written) | Port and provider written there; this epic implements the port | InMemoryTenantSettings (CUS-01) | TenantSettingsReader |
| TenantLimitService.read (limits, switches, voice length) | LLD-EPIC-TNT-02 (written) | Built (same library `tenants`) | Test seeds the limit | AssistantSettingsService |
| ContentReadinessPort (defined here; implemented by the question bank of EPIC-CNT-02) | LLD-EPIC-CNT-02 (written): `QuestionReadinessSource.countPublished`, ST-CNT02-003-BE-08, gives the question counts; the class that merges the sources and implements this port is not named there (point P-8 of that LLD; conflict listed in the alignment report) | Confirmed (question counts per type); translation status not given by CNT-02 | InMemoryContentReadiness | ProgrammeSettingsService |
| ApprovedAnswerReaderPort (defined here; implemented by EPIC-CNT-03) | LLD-EPIC-CNT-03 (written): `ApprovedAnswerReaderAdapter.withVideo`, ST-CNT03-002-BE-03 | Confirmed (answers that have a video) | InMemoryApprovedAnswerReader | AssistantSettingsService |
| TenantResolverPort, TenantMinimumSetReaderPort | LLD-EPIC-PLT-02 (written) | Built | - | TenantSettingsReader.hasSaved is the read side the implementation of TenantMinimumSetReaderPort uses |
| ConsoleShell, SideMenu, TopBar | No epic LLD owns them (open point P-2 of LLD-EPIC-STF-01) | TBD-Future (no owner LLD); planned in structure v0.6 | Local minimal versions until an owner is named | Both pages |
| ConfirmDialog, StateMessage | LLD-EPIC-CUS-02, ST-CUS02-007-FE-04 and ST-CUS02-010-FE-02 (`components/shared`) | Written | Local minimal versions in tests | Both pages |
| Upload calls for the logo (API-FIL-01 and 02): the front-end file service | LLD-EPIC-CNT-01 (written; front-end class to confirm) | Confirmed | none (logo field disabled in tests) | LogoUploader |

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

**Database items.** Tables of section 5: `settings_version`, `branding`, `programme_settings`, `avatar_message`, `assistant_settings`. For each table this epic owns: a Knex migration with a timestamp name (up and down), a row-level policy through `TenantPolicyBuilder` when the table holds tenant data, an ObjectionJS model, a repository on Knex behind its contract, wiring at run time, and an integration test on PostgreSQL run as the application role (not superuser, not table owner).

## 4. Architecture

### 4.1 Back-end layers and classes

```mermaid
flowchart TB
  subgraph APPS["apps"]
    ADM["admin-api: BrandingController, ProgrammeSettingsController, AvatarMessageController, AssistantSettingsController, DTOs, transformers"]
    CP["control-panel: SettingsTemplatePartLoader (a part of the content load of CNT-01)"]
  end
  subgraph CORE["core and security (platform, reused)"]
    GRD["RouteGuard, StrictValidationPipe, IdempotencyInterceptor, StandardErrorFilter"]
  end
  subgraph DOM["domain: libs/tenants"]
    SAVE["SettingsSaveService, SettingsChangeDiff, TenantSettingsReader"]
    AREA["BrandingService, ProgrammeSettingsService, AvatarMessageService, AssistantSettingsService"]
    POL["ContrastPolicy, CertificateWordingPolicy, ProgrammeSettingsPolicy, AvatarMessagePolicy, SettingsTemplateRowPolicy, LogoFileGuard"]
    REP["SettingsVersionRepository, BrandingRepository, ProgrammeSettingsRepository, AvatarMessageRepository, AssistantSettingsRepository"]
    PRT["LogoFilePort, ContentReadinessPort, ApprovedAnswerReaderPort"]
  end
  subgraph TECH["technical (platform, reused)"]
    TCH["database: TenantContext, BaseModel, TransactionHelper; audit: AuditWriter; infrastructure: CachePort, FileChecker, FileStore"]
  end
  subgraph BASE["base: libs/common"]
    CMN["LogMasker, BaseException"]
  end
  APPS --> CORE --> DOM --> TECH --> BASE
  CP --> DOM
  DOM --> BASE
```

An arrow means "may import". `tenants` imports no other domain library except `TenantLimitService` of its own library; content, answers and files are reached through ports.

### 4.2 Life of a setting (versions, not a status)

```mermaid
stateDiagram-v2
  [*] --> V1: first load or first save
  V1 --> V2: SettingsSaveService.save with version 1
  V2 --> V3: save with version 2
  V2 --> V2: save with an older version is refused (VersionConflictException)
```

Each save makes a new row in `settings_version`; the active values point to the latest. Rows are never changed or removed. A history view is TBD-TEN01-01.

### 4.3 Front-end folders

`frontend/src/app/(console)/settings/branding/page.tsx` and `.../programme/page.tsx` (routes only), `frontend/src/features/tenant-settings/` (`components/` one folder per component, `hooks/`, `services/`, `schemas/`, `types/`, `utils/`, `constants/`, `index.ts`), `frontend/src/constants/addressMap.ts` (two lines). Server values are kept by TanStack Query only; the page keeps the draft in the form, not in the global store (rules F8, F9).

## 5. Data

The foundation data model does not exist yet (step deferred). {blue}Suggested - to confirm: the tables this epic needs, to be merged into the foundation data model later. Every table has `tenant_id` (rule T1) and a row-level policy added by `TenantPolicyBuilder.apply`.{/blue}

{blue}

| Table | Library (owner) | Main columns | Rule | Criteria |
|---|---|---|---|---|
| settings_version | tenants | id, tenant_id, area (branding, programme, messages, assistant), version number, values (JSON), changed fields, saved by, saved at | Append only: no update, no delete; unique (tenant_id, area, version number) | 33-06, 33-07, 34-05 to 34-08, X-02 |
| branding | tenants | tenant_id (unique), tenant name, programme name, logo file id, primary colour, certificate title and wording (English; Hindi {blue}TBD-TEN01-02{/blue}), welcome text (en, hi), language first, customers may switch, version | Active values; plain text only | 33-01 to 33-05 |
| programme_settings | tenants | tenant_id (unique), pass mark, quiz length, show right answer, idle and notice seconds, languages, modules, unlock order, certificate on, quiz types and counts, suggested shown, voice seconds, input limits, version | Defaults from `config/programme-defaults.ts`; ranges checked by `ProgrammeSettingsPolicy` | 34-01 to 34-03, 34-09 |
| avatar_message | tenants | id, tenant_id, key (14), language, text, standard flag, version | Unique (tenant_id, key, language); never sent to the language model | 34-04 |
| assistant_settings | tenants | tenant_id (unique), name, picture file id, label approved, label model, fallback on, monthly limit, suggested questions (answer id, order), version | Monthly limit not above the limit of `tenant_limit` (TNT-02) | none of its own |

{/blue}

Read and write per story (tables of other epics are read only):

| Story | Reads | Writes |
|---|---|---|
| 001 | settings_version (current); active values of the area | settings_version, active values of the area, audit entry |
| 002 | branding; logo file reference (through LogoFilePort) | branding (through slice 1), settings_version, audit entry |
| 003 | programme_settings; question counts and translation status (through ContentReadinessPort) | programme_settings (through slice 1), settings_version, audit entry |
| 004 | avatar_message; standard wording (resource file) | avatar_message (through slice 1), settings_version, audit entry |
| 005 | template rows read by the content loader of CNT-01 | branding, programme_settings, avatar_message (through SettingsSaveService), settings_version, audit entry; content rows by the other parts of the load |
| 006 | assistant_settings; approved answers with a video; tenant limit; stages (test only) | assistant_settings (through slice 1), settings_version, audit entry |
| 007, 008 | none (front end; reads and writes only through API-SET-01 to API-SET-04, API-SET-07, API-SET-08 and API-FIL-01 to 03) | none |

## 6. Slices

8 slices: 6 back-end or integration slices (phase 1) and 2 front-end slices **(phase 2)**. 84 files (sub-tasks), 84 classes. Sub-task kinds: **BE** back-end code (52), **FE** front-end code (28), **IN** integration, test, pipeline and document items (4). A migration is listed as a class named `<Name>Migration` so that it has an ID. A repository is one folder (`contract.ts`, `database.ts`, `index.ts`) with one ID. Each class is planned within 250 lines and each method within 30 lines. Platform classes named in the steps tables belong to LLD-EPIC-PLT-01.

### Slice 1: One audited, versioned save for every settings area (US-TEN01-001) (phase 1)

Story: Platform keeps every settings save for one tenant, audited and versioned (phase 1). Size: Medium. Criteria served: 33-06, 33-07, 34-05, 34-06, 34-07, 34-08, X-02 (AC-SEC-TEN01-nn).

This story owns no contract: `SettingsSaveService` is used by API-SET-02, 04, 06 and 08, which are owned by stories 002, 003, 006 and 004. The version field is a suggestion: the draft contract has none (point P-1).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-TEN01-001-BE-01 | `backend/migrations/YYYYMMDDHHmm_create_settings_version.ts` | CreateSettingsVersionMigration: up, down | - | none | new |
| ST-TEN01-001-BE-02 | `backend/libs/tenants/src/models/settings-version.model.ts` | SettingsVersionModel: (table model) | - | none | new |
| ST-TEN01-001-BE-03 | `backend/libs/tenants/src/enums/settings-area.enum.ts` | SettingsArea: (enum: branding, programme, messages, assistant) | - | none | new |
| ST-TEN01-001-BE-04 | `backend/libs/tenants/src/repositories/settings-version/` | SettingsVersionRepository: current, append, history | - | none | new |
| ST-TEN01-001-BE-05 | `backend/libs/tenants/src/services/settings-change-diff.service.ts` | SettingsChangeDiff: diff | X-02 | none | new |
| ST-TEN01-001-BE-06 | `backend/libs/tenants/src/services/settings-save.service.ts` | SettingsSaveService: save | 33-06, 33-07, 34-05, 34-06, 34-07, 34-08 | API-SET-02, 04, 06, 08 (shared) | new |
| ST-TEN01-001-BE-07 | `backend/libs/tenants/src/services/tenant-settings-reader.service.ts` | TenantSettingsReader: read, branding, programme, messages, assistant, hasSaved, lookFor, sessionTimes, retentionDays | - | none | new |
| ST-TEN01-001-IN-01 | `backend/tests/rbac/settings-rbac-entries.ts` | SettingsRbacEntries: register | - | none | new |
| ST-TEN01-001-IN-02 | `backend/tests/tenancy/settings-probe-entries.ts` | SettingsProbeEntries: register | - | none | new |
| ST-TEN01-001-IN-03 | `backend/tests/api/settings-route-entries.ts` | SettingsRouteEntries: register | - | none | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| SettingsSaveService.save | 1 Read the tenant (`TenantContext.requireTenant`) and the user from the token. 2 Open one transaction (`TransactionHelper.run`). 3 Read the current version of the area with a row lock (`SettingsVersionRepository.current`). 4 **If the version sent is older than the current one, refuse with `VersionConflictException` (409) and write nothing; count it (`SecurityEventEmitter.emit`).** 5 If the values equal the current ones, return the current answer and **write no audit entry** (a repeated save changes nothing). 6 Compute the changed fields with old and new values (`SettingsChangeDiff.diff`). 7 Append the version row (`SettingsVersionRepository.append`), run the area's `apply` callback to switch the active values, **write one audit entry with who, which fields, old and new values, when** (`AuditWriter.record`). 8 **On any failure undo every step and return the standard error** (`ActionFailedException`; no field is changed). 9 After commit drop the cached copy (`TransactionHelper.afterCommit`, `TenantSettingsReader`). 10 Return the saved values, the new version and the time | TenantContext.requireTenant, TransactionHelper.run, SettingsVersionRepository.current, SettingsChangeDiff.diff, AuditWriter.record, SecurityEventEmitter.emit |
| SettingsChangeDiff.diff | Compare old and new values field by field; **a field on the sensitive list is masked and no customer personal data or secret is placed in the entry** (`LogMasker.mask`, `SensitiveFieldList`) | LogMasker.mask |
| SettingsVersionRepository | Insert only: there is no update and no delete method, so **earlier values are kept and cannot be edited**; `history` is the read side for the later history view (TBD-TEN01-01) | BaseModel.forTenant |
| Controllers of slices 2, 3, 4 and 6 | Every save route carries `IdempotencyInterceptor` so that **the same save sent twice gives the same result** (one audit entry per real change) | IdempotencyInterceptor.intercept |
| TenantSettingsReader.branding / programme / messages / assistant | Read the tenant from the context; read the cached copy (`CachePort.get`), on a miss read the active row through the area repository and cache it; a new value is read at the next session or screen load | CachePort.get, TenantContext.requireTenant |

Sequence of a settings save:

```mermaid
sequenceDiagram
  participant A as Administrator page
  participant C as Area controller
  participant I as IdempotencyInterceptor
  participant V as Area service
  participant S as SettingsSaveService
  participant T as TransactionHelper
  participant R as SettingsVersionRepository
  participant U as AuditWriter
  A->>C: PUT settings with Idempotency-Key and version
  C->>I: first time for this key
  I->>V: save(values, version)
  V->>V: validate every field (nothing saved if one is wrong)
  V->>S: save(area, values, version, apply)
  S->>T: run(fn)
  T->>R: current (row lock)
  alt version is older
    R-->>S: VersionConflictException
    S-->>A: 409 conflict
  else same version
    T->>R: append version row
    T->>V: apply (switch active values)
    T->>U: record (same transaction)
    T-->>S: commit, then drop cached copy
    S-->>A: 200 saved values, new version
  end
```

### Slice 2: Branding of a tenant (US-TEN01-002) (phase 1)

Story: Platform reads and saves the branding of a tenant (phase 1). Size: High. Criteria served: 33-01, 33-02, 33-03, 33-04, 33-05 (AC-SEC-TEN01-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-TEN01-002-BE-01 | `backend/migrations/YYYYMMDDHHmm_create_branding.ts` | CreateBrandingMigration: up, down | - | none | new |
| ST-TEN01-002-BE-02 | `backend/libs/tenants/src/models/branding.model.ts` | BrandingModel: (table model) | - | none | new |
| ST-TEN01-002-BE-03 | `backend/libs/tenants/src/repositories/branding/` | BrandingRepository: read, replace | - | none | new |
| ST-TEN01-002-BE-04 | `backend/libs/tenants/src/ports/logo-file.port.ts` | LogoFilePort: assertOwnedAccepted, shortAddress | - | none | new |
| ST-TEN01-002-BE-05 | `backend/libs/tenants/src/ports/in-memory-logo-file.fakes.ts` | InMemoryLogoFile: assertOwnedAccepted, shortAddress, seed | - | none | new |
| ST-TEN01-002-BE-06 | `backend/libs/tenants/src/policies/contrast.policy.ts` | ContrastPolicy: ratio, assertReadable | - | none | new |
| ST-TEN01-002-BE-07 | `backend/libs/tenants/src/policies/certificate-wording.policy.ts` | CertificateWordingPolicy: assertPlaceholders | 33-04 | none | new |
| ST-TEN01-002-BE-08 | `backend/libs/tenants/src/policies/logo-file.guard.ts` | LogoFileGuard: assertOwnChecked | 33-05 | none | new |
| ST-TEN01-002-BE-09 | `backend/libs/tenants/src/services/branding.service.ts` | BrandingService: read, save | 33-02 | API-SET-01, API-SET-02 | new |
| ST-TEN01-002-BE-10 | `backend/apps/admin-api/src/dtos/settings/branding.dto.ts` | BrandingDto: schema | 33-03 | API-SET-02 | new |
| ST-TEN01-002-BE-11 | `backend/apps/admin-api/src/dtos/settings/branding-response.dto.ts` | BrandingResponseDto: (response shape) | - | API-SET-01, API-SET-02 | new |
| ST-TEN01-002-BE-12 | `backend/apps/admin-api/src/transformer/branding.transformer.ts` | BrandingTransformer: toBranding | - | API-SET-01, API-SET-02 | new |
| ST-TEN01-002-BE-13 | `backend/apps/admin-api/src/controllers/settings/branding.controller.ts` | BrandingController: read, save | 33-01 | API-SET-01, API-SET-02 | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| BrandingController.save | **Role check** (Tenant Administrator, or the role allowed to edit branding) by `RouteGuard`; tenant from the token (**a tenant id sent is ignored**); validate the body (`StrictValidationPipe`); one call to `BrandingService.save` | RouteGuard.canActivate, IdempotencyInterceptor.intercept, StrictValidationPipe.transform, BrandingService.save |
| BrandingService.read | Read the tenant from the context; read the branding row (tenant filter); add the logo's short address (`LogoFilePort.shortAddress`) and the contrast ratio (`ContrastPolicy.ratio`); return with the version | TenantContext.requireTenant, BrandingRepository.read, LogoFilePort.shortAddress, ContrastPolicy.ratio |
| BrandingService.save | 1 Validate every field (**names and wording are plain text within their limits; a wrong type, length or format is refused with a field error**). 2 **Refuse a colour whose contrast with white text is below 4.5 to 1** (`ContrastPolicy.assertReadable`; two steps: format, then contrast). 3 Check the placeholders of the certificate wording (`CertificateWordingPolicy.assertPlaceholders`). 4 If a logo id is sent, **check it belongs to the tenant and passed the file checks** (`LogoFileGuard.assertOwnChecked`; null removes the logo). 5 Hand the values to `SettingsSaveService.save` with `BrandingRepository.replace` as the apply step. 6 Return the saved values | ContrastPolicy.assertReadable, CertificateWordingPolicy.assertPlaceholders, LogoFileGuard.assertOwnChecked, SettingsSaveService.save |
| LogoFileGuard.assertOwnChecked | Call `LogoFilePort.assertOwnedAccepted` (the file belongs to the tenant, is accepted and has the purpose tenant-logo); **check the type by content, the size and the name again** (`FileChecker.check`, `FileStore.get`); a logo of another tenant, a wrong type, too large, an unsafe name or a damaged file is refused and not linked | LogoFilePort.assertOwnedAccepted, FileChecker.check, FileStore.get |
| CertificateWordingPolicy.assertPlaceholders | Allow only the placeholders `{name}`, `{programme}`, `{tenant}`; **markup or script is stored as plain text and shown as text** by the customer pages, the preview and the certificate (`OutputEncoder.render` on every screen) | OutputEncoder.render |

### Slice 3: Programme settings of a tenant (US-TEN01-003) (phase 1)

Story: Platform reads and saves the programme settings of a tenant (phase 1). Size: High. Criteria served: 34-01, 34-02, 34-03, 34-09 (AC-SEC-TEN01-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-TEN01-003-BE-01 | `backend/config/programme-defaults.ts` | ProgrammeDefaults: values | - | none | new |
| ST-TEN01-003-BE-02 | `backend/migrations/YYYYMMDDHHmm_create_programme_settings.ts` | CreateProgrammeSettingsMigration: up, down | - | none | new |
| ST-TEN01-003-BE-03 | `backend/libs/tenants/src/models/programme-settings.model.ts` | ProgrammeSettingsModel: (table model) | - | none | new |
| ST-TEN01-003-BE-04 | `backend/libs/tenants/src/repositories/programme-settings/` | ProgrammeSettingsRepository: read, replace | - | none | new |
| ST-TEN01-003-BE-05 | `backend/libs/tenants/src/ports/content-readiness.port.ts` | ContentReadinessPort: countsPerType, translationStatus | - | none | new |
| ST-TEN01-003-BE-06 | `backend/libs/tenants/src/ports/in-memory-content-readiness.fakes.ts` | InMemoryContentReadiness: countsPerType, translationStatus, seed | - | none | new |
| ST-TEN01-003-BE-07 | `backend/libs/tenants/src/policies/programme-settings.policy.ts` | ProgrammeSettingsPolicy: assertValid | 34-03 | none | new |
| ST-TEN01-003-BE-08 | `backend/libs/tenants/src/services/programme-settings.service.ts` | ProgrammeSettingsService: read, save | 34-02, 34-09 | API-SET-03, API-SET-04 | new |
| ST-TEN01-003-BE-09 | `backend/apps/admin-api/src/dtos/settings/programme-settings.dto.ts` | ProgrammeSettingsDto: schema | 34-03 | API-SET-04 | new |
| ST-TEN01-003-BE-10 | `backend/apps/admin-api/src/dtos/settings/programme-settings-response.dto.ts` | ProgrammeSettingsResponseDto: (response shape) | - | API-SET-03, API-SET-04 | new |
| ST-TEN01-003-BE-11 | `backend/apps/admin-api/src/transformer/programme-settings.transformer.ts` | ProgrammeSettingsTransformer: toSettings | - | API-SET-03, API-SET-04 | new |
| ST-TEN01-003-BE-12 | `backend/apps/admin-api/src/controllers/settings/programme-settings.controller.ts` | ProgrammeSettingsController: read, save | 34-01 | API-SET-03, API-SET-04 | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| ProgrammeSettingsController.save | **Role check** (Tenant Administrator or the role allowed to edit settings); tenant from the token (**a tenant id sent is ignored**); validate; **repeat key gives the first answer**; one call to the service | RouteGuard.canActivate, IdempotencyInterceptor.intercept, StrictValidationPipe.transform, ProgrammeSettingsService.save |
| ProgrammeSettingsService.read | Read the row or, when the tenant has none, `ProgrammeDefaults.values`; add the question counts per type and the translation status (`ContentReadinessPort`); return with the version. **No customer personal data and no secret is in the answer or the log** | ProgrammeSettingsRepository.read, ProgrammeDefaults.values, ContentReadinessPort.countsPerType, ContentReadinessPort.translationStatus |
| ProgrammeSettingsService.save | 1 **Read the current role on this call** (`PermissionResolver.resolve`): a user whose role was changed to one that cannot edit is refused on the very next save. 2 Validate every field and **collect every wrong field**; if any, refuse with the list and save nothing (`ProgrammeSettingsPolicy.assertValid`). 3 Check the question count of each chosen type and the translation status of each chosen language (`ContentReadinessPort`). 4 Hand the values to `SettingsSaveService.save` with `ProgrammeSettingsRepository.replace` as the apply step (all values are saved together or none). 5 Return the saved values and the time | PermissionResolver.resolve, ProgrammeSettingsPolicy.assertValid, ContentReadinessPort.countsPerType, SettingsSaveService.save |
| ProgrammeSettingsPolicy.assertValid | **Type, length, format and range of each value** (pass mark 1 to 10, idle and notice seconds in the range of the HF page, limits in their ranges, unlock order a permutation of the three stages); skipping counts as not correct (a fixed rule, not a setting); {blue}the nine module toggles and Hinglish are saved when sent (point P-7){/blue} | ValidationFailedException |

### Slice 4: The fourteen avatar messages (US-TEN01-004) (phase 1)

Story: Platform keeps the fourteen avatar messages and restores the standard wording (phase 1). Size: Medium. Criteria served: 34-01, 34-02, 34-04 (AC-SEC-TEN01-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-TEN01-004-BE-01 | `backend/resources/avatar-standard-messages.json` | StandardAvatarMessages: standardFor, keys | - | none | new |
| ST-TEN01-004-BE-02 | `backend/migrations/YYYYMMDDHHmm_create_avatar_message.ts` | CreateAvatarMessageMigration: up, down | - | none | new |
| ST-TEN01-004-BE-03 | `backend/libs/tenants/src/models/avatar-message.model.ts` | AvatarMessageModel: (table model) | - | none | new |
| ST-TEN01-004-BE-04 | `backend/libs/tenants/src/repositories/avatar-message/` | AvatarMessageRepository: list, replace | - | none | new |
| ST-TEN01-004-BE-05 | `backend/libs/tenants/src/policies/avatar-message.policy.ts` | AvatarMessagePolicy: assertMessage | 34-04 | none | new |
| ST-TEN01-004-BE-06 | `backend/libs/tenants/src/services/avatar-message.service.ts` | AvatarMessageService: read, save, restore | - | API-SET-07, API-SET-08 | new |
| ST-TEN01-004-BE-07 | `backend/apps/admin-api/src/dtos/settings/avatar-messages.dto.ts` | AvatarMessagesDto: schema | - | API-SET-08 | new |
| ST-TEN01-004-BE-08 | `backend/apps/admin-api/src/transformer/avatar-message.transformer.ts` | AvatarMessageTransformer: toMessages | - | API-SET-07, API-SET-08 | new |
| ST-TEN01-004-BE-09 | `backend/apps/admin-api/src/controllers/settings/avatar-message.controller.ts` | AvatarMessageController: read, save | 34-01, 34-02 | API-SET-07, API-SET-08 | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| AvatarMessageController.read / save | **Role check** (Tenant Administrator, or the Content Owner for the wording only: `PermissionResolver.has`); tenant from the token; **repeat key gives the first answer** | RouteGuard.canActivate, PermissionResolver.has, IdempotencyInterceptor.intercept |
| AvatarMessageService.read | Return all fourteen messages with their standard wording and a changed flag; a key with no tenant row shows the standard wording | AvatarMessageRepository.list, StandardAvatarMessages.standardFor |
| AvatarMessageService.save | Validate each text (`AvatarMessagePolicy.assertMessage`); apply a restore by copying the standard wording for the key and language (`restore`); hand the values to `SettingsSaveService.save` with `AvatarMessageRepository.replace`; return the messages | AvatarMessagePolicy.assertMessage, StandardAvatarMessages.standardFor, SettingsSaveService.save |
| AvatarMessagePolicy.assertMessage | **Plain text, not empty, one or two short sentences; markup or script is stored as text and shown as text** (`OutputEncoder.render` on the page); a rude word is never repeated; **the message is not an approved answer and is never sent to the language model** | OutputEncoder.render, ValidationFailedException |

### Slice 5: Load settings, branding and messages from the template (US-TEN01-005) (phase 1)

Story: Platform administrator loads settings, branding and content from a template (phase 1). Size: Medium. Criteria served: X-01 (AC-SEC-TEN01-nn).

{blue}No contract operation exists for the template load (TBD-TEN01-04, point P-4): the load is the command `LoadContentCommand` of LLD-EPIC-CNT-01 with this epic's part added, and no operation id is invented.{/blue}

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-TEN01-005-BE-01 | `backend/libs/tenants/src/policies/settings-template-row.policy.ts` | SettingsTemplateRowPolicy: checkRows | X-01 | none | new |
| ST-TEN01-005-BE-02 | `backend/apps/control-panel/src/services/settings-template-part.service.ts` | SettingsTemplatePartLoader: part, load | X-01 | none | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| SettingsTemplatePartLoader.part | Returns the part name `settings`; the content loader of CNT-01 calls `load` for every part inside its one transaction | ContentImportLoader.load (LLD-EPIC-CNT-01) |
| SettingsTemplateRowPolicy.checkRows | **A row of the wrong type, size or content is refused or reported**: apply the same field rules as the screens to every row (`ContrastPolicy.assertReadable`, `CertificateWordingPolicy.assertPlaceholders`, `ProgrammeSettingsPolicy.assertValid`, `AvatarMessagePolicy.assertMessage`); the rows arrive as plain data with a schema (`ContentTemplatePort.read` uses `PlainDataReader.parse`; the file checks and size limits are in the content loader); collect every wrong row and stop before any write | ContrastPolicy.assertReadable, CertificateWordingPolicy.assertPlaceholders, ProgrammeSettingsPolicy.assertValid, AvatarMessagePolicy.assertMessage, PlainDataReader.parse |
| SettingsTemplatePartLoader.load | 1 **Check the role** of the operator (`PermissionResolver.resolve`: platform administrator only, run by the command of CNT-01). 2 Check all settings rows (`SettingsTemplateRowPolicy.checkRows`). 3 Write the good rows as first versions of branding, programme settings and messages through `SettingsSaveService.save` (first version has no earlier version to conflict with) **inside the one transaction opened by `ContentImportLoader.load`; if any step of any part fails, everything is undone and no partial load is saved** (`TransactionHelper.run` joins the open transaction, point P-12). 4 Return counts and the refused rows; the audit entry is the one the content loader writes, plus one per area from `SettingsSaveService` | PermissionResolver.resolve, SettingsTemplateRowPolicy.checkRows, SettingsSaveService.save, TransactionHelper.run, AuditWriter.record |

### Slice 6: Assistant settings and stage rules (API-SET-05 and API-SET-06) (US-TEN01-006) (phase 1)

Story: Tenant settings that live on the assistant and content operations work for the tenant (phase 1). Size: Medium. Criteria served: none of its own (AC-SEC-TEN01-nn).

{blue}Decision of 28 Dec 2026: this epic owns API-SET-05 and API-SET-06; EPIC-CNT-03 uses them. The class is written once, here. The story text says 'no new class' and EPIC-CNT-03's stories name an `AssistantSettingsService` of their own: the owner should confirm that this is the only one (point P-3). The contract table of the stories lists the message fields under API-SET-06 by mistake; the fields of slice 6 are those of API-SET-05 (point P-2).{/blue}

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-TEN01-006-BE-01 | `backend/migrations/YYYYMMDDHHmm_create_assistant_settings.ts` | CreateAssistantSettingsMigration: up, down | - | none | new |
| ST-TEN01-006-BE-02 | `backend/libs/tenants/src/models/assistant-settings.model.ts` | AssistantSettingsModel: (table model) | - | none | new |
| ST-TEN01-006-BE-03 | `backend/libs/tenants/src/repositories/assistant-settings/` | AssistantSettingsRepository: read, replace | - | none | new |
| ST-TEN01-006-BE-04 | `backend/libs/tenants/src/ports/approved-answer-reader.port.ts` | ApprovedAnswerReaderPort: withVideo | - | none | new |
| ST-TEN01-006-BE-05 | `backend/libs/tenants/src/ports/in-memory-approved-answer-reader.fakes.ts` | InMemoryApprovedAnswerReader: withVideo, seed | - | none | new |
| ST-TEN01-006-BE-06 | `backend/libs/tenants/src/services/assistant-settings.service.ts` | AssistantSettingsService: read, save | - | API-SET-05, API-SET-06 | new |
| ST-TEN01-006-BE-07 | `backend/apps/admin-api/src/dtos/settings/assistant-settings.dto.ts` | AssistantSettingsDto: schema | - | API-SET-06 | new |
| ST-TEN01-006-BE-08 | `backend/apps/admin-api/src/transformer/assistant-settings.transformer.ts` | AssistantSettingsTransformer: toSettings | - | API-SET-05, API-SET-06 | new |
| ST-TEN01-006-BE-09 | `backend/apps/admin-api/src/controllers/settings/assistant-settings.controller.ts` | AssistantSettingsController: read, save | - | API-SET-05, API-SET-06 | new |
| ST-TEN01-006-IN-01 | `backend/tests/e2e/tenant-settings-rules.journey.ts` | TenantSettingsRulesJourney: run | - | none | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| AssistantSettingsController.read / save | **Role check**; tenant from the token; **repeat key gives the first answer**; one call to the service | RouteGuard.canActivate, IdempotencyInterceptor.intercept, AssistantSettingsService |
| AssistantSettingsService.save | Validate name, labels, picture id, switch and monthly limit; **the monthly limit may not pass the tenant's limit and the switch may be on only when the platform switch allows it** (`TenantLimitService.read` of LLD-EPIC-TNT-02, same library); **only approved answers that have a video may be suggested questions** (`ApprovedAnswerReaderPort.withVideo`); hand the values to `SettingsSaveService.save` with `AssistantSettingsRepository.replace`; defaults are read when none is set | TenantLimitService.read, ApprovedAnswerReaderPort.withVideo, SettingsSaveService.save |
| TenantSettingsRulesJourney.run | Save assistant settings with the switch on and off and read them back; save suggested questions with an answer that has a video and one that has none; save the picture and labels and read the defaults when none is set; add, rename and reorder a stage, try to remove a stage that has lessons and check the refusal; check that another tenant sees none of it | AssistantSettingsService.save, StageService (EPIC-CNT-01) |

### Slice 7: Branding page with live preview (US-TEN01-007) (phase 2)

Story: Tenant administrator edits the branding with a live preview (phase 2). Size: High. Criteria served: 33-08 (AC-SEC-TEN01-nn).

**High-fidelity screens and states** (page: `HF-TEN-33-branding.html`, in the tenant administrator set)

| Screen id | Screen | States to build |
|---|---|---|
| TEN-33 | Branding (main) | main, saving, saved |
| TEN-33-invalid | Branding, a field is not valid | field errors from the server shown |
| TEN-33-contrast | Branding, colour too light for white text | contrast warning and refusal |
| TEN-33-nologo | Branding, no logo | no logo chosen |

**Component per block of the page** (skill v1.1; stylesheet ported once in the foundation list, point P-1)

| HF block | Component | Existing or new |
|---|---|---|
| Side menu and top bar | ConsoleShell, SideMenu, TopBar | Existing plan (shared set); not designed here |
| Names and logo (tenant name, programme name, replace and remove logo) | BrandingForm, LogoUploader | New |
| Primary colour (pick, colour code) | ColourPicker, ContrastMeter | New |
| Certificate wording (title, wording with placeholders) | BrandingForm (wording fields) | New |
| Language (shown first, customers can switch) | BrandingForm (language fields) | New |
| Live preview (customer app and certificate) | BrandingPreview | New |
| Discard changes? dialog | DiscardChangesDialog (uses shared ConfirmDialog when it exists) | New |

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-TEN01-007-FE-01 | `frontend/src/app/(console)/settings/branding/page.tsx` | BrandingRoute: render | - | none | new |
| ST-TEN01-007-FE-02 | `frontend/src/features/tenant-settings/components/BrandingPage/` | BrandingPage: render | - | API-SET-01, API-SET-02 | new |
| ST-TEN01-007-FE-03 | `frontend/src/features/tenant-settings/components/BrandingForm/` | BrandingForm: render | - | none | new |
| ST-TEN01-007-FE-04 | `frontend/src/features/tenant-settings/components/LogoUploader/` | LogoUploader: render | - | none | new |
| ST-TEN01-007-FE-05 | `frontend/src/features/tenant-settings/components/ColourPicker/` | ColourPicker: render | - | none | new |
| ST-TEN01-007-FE-06 | `frontend/src/features/tenant-settings/components/BrandingPreview/` | BrandingPreview: render | 33-08 | none | new |
| ST-TEN01-007-FE-07 | `frontend/src/features/tenant-settings/components/DiscardChangesDialog/` | DiscardChangesDialog: render | - | none | new |
| ST-TEN01-007-FE-08 | `frontend/src/features/tenant-settings/hooks/useBranding.ts` | useBranding: query | - | none | new |
| ST-TEN01-007-FE-09 | `frontend/src/features/tenant-settings/hooks/useSaveBranding.ts` | useSaveBranding: mutate | - | none | new |
| ST-TEN01-007-FE-10 | `frontend/src/features/tenant-settings/services/tenant-settings.service.ts` | TenantSettingsService: branding, saveBranding, programme, saveProgramme, messages, saveMessages | - | API-SET-01 to 04, 07, 08 | new |
| ST-TEN01-007-FE-11 | `frontend/src/features/tenant-settings/schemas/brandingSchema.ts` | brandingSchema: parse | - | none | new |
| ST-TEN01-007-FE-12 | `frontend/src/features/tenant-settings/utils/contrast.util.ts` | ContrastMeter: ratio | - | none | new |
| ST-TEN01-007-FE-13 | `frontend/src/constants/addressMap.ts` | AddressMap: settingsBranding, settingsProgramme | - | none | extend |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| BrandingPage.render | Read the branding (`useBranding`), keep the draft in the form (react-hook-form with `brandingSchema`); show the form and the live preview; Save calls `useSaveBranding` with the version read; **a conflict or any server error is shown and nothing is marked saved**; Discard asks first (`DiscardChangesDialog`) | useBranding, useSaveBranding, BrandingForm, BrandingPreview |
| BrandingPreview.render | Show the customer header, welcome and certificate as they will look; **the logo is fetched only through the short-lived file address of the own tenant** (the address of API-FIL-03, guarded by `DownloadPermissionGuard`; the page never builds a file address); names and wording go through `OutputEncoder.render` | DownloadPermissionGuard.canActivate, OutputEncoder.render, LogoUploader |
| ColourPicker.render / ContrastMeter.ratio | Measure the contrast on the page for comfort; the server measures again and refuses below 4.5 to 1 | ContrastMeter.ratio |
| LogoUploader.render | Choose, replace or remove the logo through the file operations of the files epic (API-FIL-01 and 02); the page keeps only the file id | FileUploadService (EPIC-CNT-01) |

### Slice 8: Programme settings page (US-TEN01-008) (phase 2)

Story: Tenant administrator sets how the programme runs (phase 2). Size: High. Criteria served: 34-10 (AC-SEC-TEN01-nn).

**High-fidelity screens and states** (page: `HF-TEN-34-programme-settings.html`, in the tenant administrator set)

| Screen id | Screen | States to build |
|---|---|---|
| TEN-34 | Programme settings (main) | main, saving |
| TEN-34-unsaved | Programme settings, unsaved changes | unsaved bar shown |
| TEN-34-error | Programme settings, wrong values | every wrong field shown, nothing marked saved |
| TEN-34-saved | Programme settings, saved | saved notice |

**Component per block of the page** (skill v1.1; stylesheet ported once in the foundation list, point P-1)

| HF block | Component | Existing or new |
|---|---|---|
| Side menu and top bar | ConsoleShell, SideMenu, TopBar | Existing plan (shared set); not designed here |
| Assessment (pass mark, skip, quiz types) | AssessmentSection | New |
| Avatar window (suggested questions shown, voice length) | AvatarWindowSection | New |
| Questions the window accepts (four limits) | AcceptedQuestionsSection | New |
| Messages (fourteen, English and Hindi, Restore) | MessagesSection | New |
| Idle session | IdleSessionSection | New |
| Languages | LanguagesSection | New |
| Order and certificate | OrderCertificateSection | New |
| Discard changes and Save settings bar | SaveBar | New |

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-TEN01-008-FE-01 | `frontend/src/app/(console)/settings/programme/page.tsx` | ProgrammeSettingsRoute: render | - | none | new |
| ST-TEN01-008-FE-02 | `frontend/src/features/tenant-settings/components/ProgrammeSettingsPage/` | ProgrammeSettingsPage: render | - | API-SET-03, 04, 07, 08 | new |
| ST-TEN01-008-FE-03 | `frontend/src/features/tenant-settings/components/AssessmentSection/` | AssessmentSection: render | - | none | new |
| ST-TEN01-008-FE-04 | `frontend/src/features/tenant-settings/components/AvatarWindowSection/` | AvatarWindowSection: render | - | none | new |
| ST-TEN01-008-FE-05 | `frontend/src/features/tenant-settings/components/AcceptedQuestionsSection/` | AcceptedQuestionsSection: render | - | none | new |
| ST-TEN01-008-FE-06 | `frontend/src/features/tenant-settings/components/MessagesSection/` | MessagesSection: render | 34-10 | none | new |
| ST-TEN01-008-FE-07 | `frontend/src/features/tenant-settings/components/IdleSessionSection/` | IdleSessionSection: render | - | none | new |
| ST-TEN01-008-FE-08 | `frontend/src/features/tenant-settings/components/LanguagesSection/` | LanguagesSection: render | - | none | new |
| ST-TEN01-008-FE-09 | `frontend/src/features/tenant-settings/components/OrderCertificateSection/` | OrderCertificateSection: render | - | none | new |
| ST-TEN01-008-FE-10 | `frontend/src/features/tenant-settings/components/SaveBar/` | SaveBar: render | - | none | new |
| ST-TEN01-008-FE-11 | `frontend/src/features/tenant-settings/hooks/useProgrammeSettings.ts` | useProgrammeSettings: query | - | none | new |
| ST-TEN01-008-FE-12 | `frontend/src/features/tenant-settings/hooks/useSaveProgrammeSettings.ts` | useSaveProgrammeSettings: mutate | - | none | new |
| ST-TEN01-008-FE-13 | `frontend/src/features/tenant-settings/hooks/useAvatarMessages.ts` | useAvatarMessages: query, mutate | - | none | new |
| ST-TEN01-008-FE-14 | `frontend/src/features/tenant-settings/schemas/programmeSettingsSchema.ts` | programmeSettingsSchema: parse | - | none | new |
| ST-TEN01-008-FE-15 | `frontend/src/features/tenant-settings/constants/programme-settings.constants.ts` | ProgrammeSettingsConstants: (constants) | - | none | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| ProgrammeSettingsPage.render | Read both resources (`useProgrammeSettings`, `useAvatarMessages`); keep the draft in the form; on Save send API-SET-04 and then API-SET-08 with the versions read; **if either refuses, show every wrong field and mark nothing as saved**; show the saved notice only when both succeeded ({blue}point P-6: the two calls are not one transaction{/blue}) | useProgrammeSettings, useSaveProgrammeSettings, useAvatarMessages, SaveBar |
| MessagesSection.render | Show the fourteen messages in English and Hindi with Restore for each; **a message that holds markup or script is shown as plain text** (`OutputEncoder.render`) | OutputEncoder.render |
| AssessmentSection.render | Pass mark, question types and their counts read from the server at run time (never fixed numbers on the page), skip rule shown as fixed | useProgrammeSettings |

## 7. Contract ownership

| Contract | Owner story | Use in this epic |
|---|---|---|
| API-SET-01 Read branding, API-SET-02 Save branding | US-TEN01-002 | BrandingController, BrandingService |
| API-SET-03 Read programme settings, API-SET-04 Save programme settings | US-TEN01-003 | ProgrammeSettingsController, ProgrammeSettingsService |
| API-SET-07 Read avatar messages, API-SET-08 Save or restore avatar messages | US-TEN01-004 | AvatarMessageController, AvatarMessageService |
| API-SET-05 Read assistant settings, API-SET-06 Save assistant settings | US-TEN01-006 {blue}(decided 28 Dec 2026; used by EPIC-CNT-03){/blue} | AssistantSettingsController, AssistantSettingsService; the page TEN-31 of EPIC-CNT-03 calls them |
| Shared save, version and audit of every save (no contract of its own) | US-TEN01-001 | SettingsSaveService (used by API-SET-02, 04, 06, 08) |
| API-FIL-01 to 03 File operations (used, not owned) | US-CNT01-005 (EPIC-CNT-01) | `LogoFilePort`, `LogoUploader`, `BrandingPreview` |
| API-CNT-01 to 04 Stages (used, not owned) | US-CNT01-001 (EPIC-CNT-01) | Rules proved in `TenantSettingsRulesJourney` |
| Template load, settings history (no operation yet) | none {blue}(TBD-TEN01-04, TBD-TEN01-01){/blue} | Classes wait behind the control-panel command and the repository `history` method; no route is invented |
| Standard error body | Contract files (API rules v1) | Produced by the platform `StandardErrorFilter`; `VersionConflictException` (409) is written in LLD-EPIC-TNT-02 (`libs/tenants`) and cited here |

## 7a. Security controls (OWASP control table)

One row per control, grouped under A01 to A10. All 20 criteria of the epic are here; a code with no criterion shows N/A with its reason. Controls the platform already gives are written `Reuse <platform class> (LLD-EPIC-PLT-01)`; the Class.method and sub-task are those of this epic's slice that calls or configures the platform class.

| Code | Control (plain words) | Story or contract | Class.method | Sub-task | Epic criterion | Reuse or new |
|---|---|---|---|---|---|---|
| A01 | Only the Tenant Administrator (or the role allowed to edit branding) of this tenant may save branding; any other caller is refused | US-TEN01-002 | BrandingController.save | ST-TEN01-002-BE-13 | AC-SEC-TEN01-33-01 | Reuse RouteGuard.canActivate (LLD-EPIC-PLT-01) |
| A01 | Only the signed-in tenant's branding is read or saved; a tenant id changed in the request is ignored | US-TEN01-002 | BrandingService.read | ST-TEN01-002-BE-09 | AC-SEC-TEN01-33-02 | Reuse TenantContext.requireTenant (LLD-EPIC-PLT-01) |
| A01 | The preview shows the logo only through a short-lived file address of the own tenant | US-TEN01-007 | BrandingPreview.render | ST-TEN01-007-FE-06 | AC-SEC-TEN01-33-08 | Reuse DownloadPermissionGuard.canActivate (LLD-EPIC-PLT-01) |
| A01 | Only the Tenant Administrator (or the role allowed to edit settings) of this tenant may save settings or messages | US-TEN01-003/US-TEN01-004 | ProgrammeSettingsController.save | ST-TEN01-003-BE-12 | AC-SEC-TEN01-34-01 | Reuse RouteGuard.canActivate (LLD-EPIC-PLT-01) |
| A01 | Only the signed-in tenant's values are read or saved; a tenant id changed in the request is ignored | US-TEN01-003/US-TEN01-004 | ProgrammeSettingsService.read | ST-TEN01-003-BE-08 | AC-SEC-TEN01-34-02 | Reuse TenantContext.requireTenant (LLD-EPIC-PLT-01) |
| A01 | A user whose role was changed to one that cannot edit settings is refused on the next save | US-TEN01-003 | ProgrammeSettingsService.save | ST-TEN01-003-BE-08 | AC-SEC-TEN01-34-09 | Reuse PermissionResolver.resolve (LLD-EPIC-PLT-01) |
| A02 | No settings response, audit entry or log holds customer personal data or a secret | US-TEN01-001/US-TEN01-003 | SettingsChangeDiff.diff | ST-TEN01-001-BE-05 | AC-SEC-TEN01-X-02 | Reuse LogMasker.mask (LLD-EPIC-PLT-01) |
| A03 | A name, wording or colour of the wrong type, length or format is refused with a field error | US-TEN01-002 | BrandingDto.schema | ST-TEN01-002-BE-10 | AC-SEC-TEN01-33-03 | Reuse StrictValidationPipe.transform (LLD-EPIC-PLT-01) |
| A03 | A name or certificate wording with markup or script is stored and shown as plain text on every customer screen, the preview and the certificate | US-TEN01-002 | CertificateWordingPolicy.assertPlaceholders | ST-TEN01-002-BE-07 | AC-SEC-TEN01-33-04 | Reuse OutputEncoder.render (LLD-EPIC-PLT-01) |
| A03 | A logo of the wrong type (by content), too large, with an unsafe name or damaged is refused and not stored | US-TEN01-002 | LogoFileGuard.assertOwnChecked | ST-TEN01-002-BE-08 | AC-SEC-TEN01-33-05 | Reuse FileChecker.check (LLD-EPIC-PLT-01) |
| A03 | A value of the wrong type, length, format or range is refused with a field error and nothing is saved | US-TEN01-003 | ProgrammeSettingsPolicy.assertValid | ST-TEN01-003-BE-07 | AC-SEC-TEN01-34-03 | Reuse StrictValidationPipe.transform (LLD-EPIC-PLT-01) |
| A03 | A message with markup or script is shown or spoken as plain text and is never sent to the language model | US-TEN01-004 | AvatarMessagePolicy.assertMessage | ST-TEN01-004-BE-05 | AC-SEC-TEN01-34-04 | Reuse OutputEncoder.render (LLD-EPIC-PLT-01) |
| A03 | A message shown on the page is shown as plain text even if it holds markup or script | US-TEN01-008 | MessagesSection.render | ST-TEN01-008-FE-06 | AC-SEC-TEN01-34-10 | Reuse OutputEncoder.render (LLD-EPIC-PLT-01) |
| A03 | A template row of the wrong type, size or content is refused or reported and no partial load is saved (the file checks and the single transaction are those of the content load) | US-TEN01-005 | SettingsTemplateRowPolicy.checkRows | ST-TEN01-005-BE-01 | AC-SEC-TEN01-X-01 | Reuse PlainDataReader.parse (LLD-EPIC-PLT-01) |
| A04 | A save with an old version is refused as a conflict when two saves arrive together | US-TEN01-001 | SettingsSaveService.save | ST-TEN01-001-BE-06 | AC-SEC-TEN01-33-07 | New - optimistic version check in SettingsSaveService (the platform has no version class); epic-specific, owner to confirm (point P-1) |
| A04 | The same save sent twice gives the same result and one audit entry per real change | US-TEN01-001 | SettingsSaveService.save | ST-TEN01-001-BE-06 | AC-SEC-TEN01-34-06 | Reuse IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01) |
| A04 | A save with an old version is refused as a conflict | US-TEN01-001 | SettingsSaveService.save | ST-TEN01-001-BE-06 | AC-SEC-TEN01-34-07 | New - same check as 33-07, same class |
| A04 | A failure while saving several fields leaves every field unchanged | US-TEN01-001 | SettingsSaveService.save | ST-TEN01-001-BE-06 | AC-SEC-TEN01-34-08 | Reuse TransactionHelper.run (LLD-EPIC-PLT-01) |
| A05 | Settings and defaults: no security setting is added by this epic | none | N/A | none | none | Not applicable: the programme defaults are product values, not security settings; headers and error detail are the platform defaults (LLD-EPIC-PLT-01) |
| A06 | Libraries and versions: no criterion in this epic | none | N/A | none | none | Not applicable: no epic criterion and no library is added by this epic; the platform dependency gates cover the rest |
| A07 | Sign-in, session and passwords: not in this epic | none | N/A | none | none | Not applicable: sign-in and sessions belong to the staff sign-in epic; this epic reads the verified token only |
| A08 | Integrity of files, updates and data in transit: no criterion in this epic | none | N/A | none | none | Not applicable: no epic criterion; the logo and template file checks are placed under A03, and the version rows are append only (A09) |
| A09 | A branding save shows in the audit log who, which fields, old and new values and when | US-TEN01-001 | SettingsSaveService.save | ST-TEN01-001-BE-06 | AC-SEC-TEN01-33-06 | Reuse AuditWriter.record (LLD-EPIC-PLT-01) |
| A09 | Every save shows in the audit log who, which fields, old and new values and when; earlier values are kept and cannot be edited | US-TEN01-001 | SettingsSaveService.save | ST-TEN01-001-BE-06 | AC-SEC-TEN01-34-05 | Reuse AuditWriter.record (LLD-EPIC-PLT-01) |
| A10 | Calls to other addresses on a user's behalf: none | none | N/A | none | none | Not applicable: this epic makes no call to an address typed by a user; the logo is read through the platform file store |

The classes of the Reuse rows belong to LLD-EPIC-PLT-01 (section 3 register); the Class.method and sub-task are those of this epic's slice that calls the class. The two rows marked New (33-07, 34-07) are one class, `SettingsSaveService`, because the platform has no version-check class; it is in the epic register (section 3.5).

## 8. Integration and Dependencies

### 8.1 What this epic needs from others

| Need | Status | Where used | How reached | Stand-in until it exists |
|---|---|---|---|---|
| Role and permission tables | TBD-Future in PLT-01 (staff and access epic, now LLD-EPIC-STF-01) | All controllers | `RolePermissionReaderPort` (platform) | `InMemoryRolePermissionReader` |
| Logo file operations (API-FIL-01 to 03) | Written in LLD-EPIC-CNT-01 | Slices 2 and 7 | `LogoFilePort` bound to `StoredFileLinkChecker` and `FileAddressService`; the page uses the upload calls | `InMemoryLogoFile` |
| Question counts per type and translation status | Confirmed (EPIC-CNT-02) | Slice 3 | `ContentReadinessPort` | `InMemoryContentReadiness` |
| Approved answers that have a video | Confirmed (EPIC-CNT-03) | Slice 6 | `ApprovedAnswerReaderPort` | `InMemoryApprovedAnswerReader` |
| The tenant's own limit and the language-model switch | Written in LLD-EPIC-TNT-02 | Slice 6 | `TenantLimitService.read` (same library) | Test seeds the limit |
| Stage operations (API-CNT-01 to 04) | Confirmed (EPIC-CNT-01) | Slice 6 (rule journey) | Called by the test | Tests call the stage service directly |
| Content load of the template (reads the file, checks it, runs every part in one transaction) | Written in LLD-EPIC-CNT-01; the settings template layout is TBD-Future (TBD-TEN01-04) | Slice 5 | `ContentImportLoader.load` calls `SettingsTemplatePartLoader.load` | Test calls the part loader with rows |
| Conversation chat reads limits, switch and messages | TBD-Future (TBD-TEN01-03; separate code base) | Slices 3, 4, 6 (read side) | `TenantSettingsReader` through the platform-side adapter of EPIC-CNT-03 | none |
| History view of changes | TBD-Future (TBD-TEN01-01) | Slice 1 | `SettingsVersionRepository.history` | none |
| Hindi certificate title and wording | TBD-Future (TBD-TEN01-02) | Slice 2 | Nullable Hindi columns in `branding` | English only |
| Shared console components | Planned (structure v0.6) | Slices 7 and 8 | `ConsoleShell`, `ConfirmDialog` | Local minimal versions |

### 8.2 What other epics need from this one

EPIC-CUS-01 (welcome entry and customer apps): `TenantSettingsReader` as the implementation of `TenantSettingsPort` (`lookFor`, `sessionTimes`, `retentionDays`). EPIC-CUS-06 and EPIC-TNT-02: `TenantSettingsReader.read` and `.programme`. EPIC-CNT-03 (assistant knowledge and the page TEN-31): `AssistantSettingsController` and `AssistantSettingsService` (API-SET-05 and 06), `TenantSettingsReader.assistant`, and the version rule of `SettingsSaveService`. EPIC-CUS-07 (certificates): `BrandingRepository.read` and `CertificateWordingPolicy` for the title and wording. EPIC-PLT-02 (readiness): `TenantSettingsReader.hasSaved(area)` for the tenant minimum-set check. EPIC-TEN-03 (results): programme settings (pass mark, question count) through `TenantSettingsReader.programme`.

### 8.3 Risks

| Risk | Effect | Answer |
|---|---|---|
| The draft contract has no version field and no restore field | A save cannot be refused as a conflict, and a restore cannot be asked for | {blue}Suggested: add `version` to API-SET-02, 04, 06, 08 and `restore` to API-SET-08 in the contract file (point P-1){/blue} |
| Branding and programme pages save two resources one after the other | One may succeed while the other fails | {blue}Suggested: the page sends the messages first and the programme settings second, and shows the page as unsaved until both succeed; or one combined operation (point P-6){/blue} |
| The cached copy of the settings is read by the customer apps | A new value is seen late | Intended: the value applies at the next session or screen load; the cache is dropped after commit |
| Two classes of two epics may both be called AssistantSettingsService | Duplicated code | Decision recorded in section 3.3 and point P-3 |

## 9. Build order

By dependency, not by story number (sprint allocation comes at sprint planning).

| Step | What | Slices | Needs |
|---|---|---|---|
| 1 | Version table, repository, conflict exception, diff, save service, reader | 1 | platform database, audit and cache classes |
| 2 | Branding (table, policies, service, controller) | 2 | step 1; logo port |
| 3 | Programme settings and defaults | 3 | step 1; content readiness port |
| 4 | Avatar messages and standard wording | 4 | step 1 |
| 5 | Assistant settings (API-SET-05 and 06) | 6 | step 1; approved-answer and limit ports |
| 6 | Template part of the content load | 5 | steps 2 to 4; the content loader of CNT-01 |
| 7 | Branding page | 7 | steps 1 and 2 (API); shared component set; TenantProvider of CUS-01 |
| 8 | Programme settings page | 8 | steps 3 and 4 (API) |
| 9 | Rule journey on assistant settings and stages | 6 | step 5 and the stage operations |

## 10. Test plan summary

Counted from the stories: 8 stories, 72 acceptance criteria (20 security criteria). The security tests (S) come one per criterion from section 7a.

| Type | Tool | Count | Where the result goes |
|---|---|---|---|
| Unit (J) | Vitest, `*.spec.ts` beside the class | 71 files (one per class with logic) | test results folder of the module |
| API (P) | Vitest with supertest, `backend/tests/api` | 30 (one per operation and per error code of the contract) | same |
| Contract (C) | contract test against `docs/openapi/admin.v1.json` | 8 | same |
| Security (S) | tests of section 7a, `backend/tests/rbac`, `backend/tests/tenancy` | 20 (one per criterion) | same |
| End-to-end (E) | Playwright, `frontend/tests/e2e` | 4 | same |
| UX | `frontend/tests/ux` | 12 (one per HF screen state of the front-end slices) | same |
| Workflow (WF-) and integration (IT-) journeys | the owning epics | WF journeys of the tenant set-up take part (owned by other epics); IT-: the settings rule journey in slice 6 | - |

The dedicated OWASP (O), negative-case (N) and performance (F) suites are listed by name once their skills exist: {blue}O: the criteria of section 7a; N: one per refusal row of the steps tables; F: save of programme settings with a full tenant history, and the cached read{/blue}.

## 11. Open points

{blue}Each point has a suggested answer; none is confirmed.{/blue}

| # | Point | Suggested answer |
|---|---|---|
| P-1 | The draft contract has no `version` field (conflict) and no `restore` field | Add both to the contract file; `SettingsSaveService` is built for them; the New rows in section 7a are this check |
| P-2 | The contract table of the stories repeats the message fields under API-SET-06 | Correct it: API-SET-06 saves the assistant settings fields of API-SET-05; the message fields belong to API-SET-08 |
| P-3 | Who owns `AssistantSettingsService`: the stories of EPIC-CNT-03 name one in `libs/settings`; US-TEN01-006 owns API-SET-05 and 06 and says 'no new class' | One class, written here in `libs/tenants`; EPIC-CNT-03 cites LLD-EPIC-TEN-01 |
| P-4 | No operation exists for the template load and the settings history | Load by `LoadContentCommand` of CNT-01 with this epic's part now; add operations later (TBD-TEN01-04, TBD-TEN01-01) |
| P-5 | `TenantProvider` (front end, rule F19) is written in LLD-EPIC-CUS-01 slice 7 (LLD-EPIC-STF-01 expected the settings epic to write it) | Keep it in CUS-01; the console pages use it; no copy here |
| P-6 | The programme page saves API-SET-04 and API-SET-08 in two calls, not one transaction | Send the messages first, then the programme settings; show unsaved until both succeed |
| P-7 | Nine module toggles and Hinglish are saved when sent but not drawn on the page | Keep the columns; show them when the screens are drawn |
| P-8 | Contrast is measured against white text only | Accept for the first release; a second measure for dark text later |
| P-10 | `TenantSettingsPort.retentionDays` of the customer epic has no field in the settings contract | Return the platform default until a setting is added; TBD for the owner |
| P-11 | The logo purpose `tenant-logo` must be added to `FilePurposePolicy` of LLD-EPIC-CNT-01 | Add it; same checks as other pictures |
| P-12 | `SettingsTemplatePartLoader.load` runs inside the transaction opened by `ContentImportLoader.load`: `TransactionHelper.run` must join an open transaction | Ask the platform owner to confirm the join (nested call) behaviour of `TransactionHelper.run` |
| P-9 | The Content Owner may edit only the message wording | `PermissionResolver.has('settings.messages')` on API-SET-08; branding and programme keep the administrator permission |

## 12. Version history

| Version | Date | Change |
|---|---|---|
| 0.1 | 29 Dec 2026 | First draft (pass 1) of the epic LLD |
| 0.1 rev. S20.1 | 29 Dec 2026 | Section 3a "Libraries from the HLD" and database items added |
