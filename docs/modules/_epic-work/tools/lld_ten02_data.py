# -*- coding: utf-8 -*-
"""Data of the EPIC-TEN-02 LLD (dealers, QR codes, access channels). Read by build_lld_ten02.py through lld_ten_lib."""
EPIC = "EPIC-TEN-02"
SHORT = "TEN02"
EPIC_DIR = "EPIC-TEN-02-dealers-qr-channels"
SLUG = "dealers-qr-channels"
TITLE = "Dealers, QR codes and access channels"
SCREENS = "1 page (TEN-35, five states: main list, add dealer, QR code, no dealer found, inactive dealer scanned by a customer), phase 2"
CONTRACTS_OWNED = "7 (API-NET-01 to API-NET-07) of the administration contract file"

PURPOSE = ("This is the Low-Level Design of **EPIC-TEN-02**. It designs the **dealer list, add and edit, switch on or off, the signed QR code and web address, the bulk load, the dealer-only filter rule and the kiosk record** (phase 1, back end), and the **one console page TEN-35 and the customer-side inactive notice and kiosk layout** (phase 2, front end). "
           "The platform security classes are **reused** from LLD-EPIC-PLT-01 and are not designed again; section 3.4 lists the ones this epic calls.")

APPROACH = [
    "**Reuse first.** Every guard, validation rule, audit entry, idempotency check, status table, file check and signature comes from the platform register of LLD-EPIC-PLT-01. This epic adds only what is specific to a dealer.",
    "**One library, one owner.** All dealer rules sit in `libs/dealers` (the structure names it for dealers, groups and QR codes). The controllers sit in `apps/admin-api/src/controllers/dealers/`, are thin (rule B4) and one per story so that no file passes 250 lines.",
    "**The dealer token is made here, checked elsewhere.** `DealerTokenService.issue` makes the signed value in the QR address (API-NET-06); `DealerTokenService.verify` is called by the welcome entry of the customer epic (API-AUTH-09, EPIC-CUS-01). The format is written once, here.",
    "**Slow work is a job.** The bulk load runs in `apps/background-worker` through the outbox (rule B16); the request answers 202.",
    "**Assume, never block.** The customer count, the kiosk registration call and the tenant web address are reached through ports with stand-ins (section 8). The bulk-load status read and the CSV template are TBD-Future and sit behind a port.",
    "**Plain text only.** A name, city, code or group is stored and shown as plain text; the page shows it through `OutputEncoder`.",
    "**Admin screen is phase 2.** The front-end slices carry the mark (phase 2); back-end slices are phase 1.",
]

SRC = [
    ("backend/libs/dealers", "`src/index.ts` and `src/module.ts` only (empty)", "Keep, extend", "Home of the dealer model, repositories, services, policies, ports and exceptions of this epic"),
    ("backend/libs/queues", "Empty module", "Extend", "One message contract for the bulk load (rule B11)"),
    ("backend/apps/admin-api", "`main.ts`, `module.ts` empty; folders `controllers dtos guards interceptors services transformer` with `.gitkeep`", "Keep, extend", "New folder `controllers/dealers/`, files in `dtos/dealers/` and `transformer/`"),
    ("backend/apps/background-worker", "`main.ts`, `module.ts`, `services/.gitkeep`", "Keep, extend", "New `processors/dealer-import.processor.ts`"),
    ("backend/migrations", "Only `.gitkeep`", "Extend", "Three migrations: dealer, dealer import, kiosk"),
    ("backend/tests/api, rbac, tenancy, e2e", "Only `.gitkeep` (the platform epic adds the route inventory, direct-call matrix and tenancy probe)", "Extend", "This epic adds its entries to the lists; no new test harness"),
    ("backend/libs/database/src/utils", "Empty in the scaffold; `TenantContext`, `BaseModel`, `SearchTerm` come from EPIC-PLT-01", "Extend (small)", "One new utility `DealerScopeFilter` (story 006) next to the tenant filter; request to the platform owner in point P-3"),
    ("frontend/src/features/dealers", "`components hooks schemas services types` folders and `index.ts` (empty)", "Keep, extend", "All dealer page parts"),
    ("frontend/src/features/auth", "Same empty anatomy", "Keep, extend", "Holds the customer welcome parts; the inactive notice is added here (the story hint said a `welcome` feature that the structure does not have)"),
    ("frontend/src/constants/addressMap.ts", "Exists", "Extend", "One line: the dealers page address `/network/dealers` (rule F18)"),
    ("frontend/src/app", "Only the generator root page and layout", "Extend", "New route file `(console)/network/dealers/page.tsx` (route only, rule F1)"),
    ("frontend/src/components/layout, shared, ui", "Only `.gitkeep`", "Extend", "`KioskFrame` (story 012); the shell, `ConfirmDialog` and `Pill` are planned by the shared component set and are used, not designed here"),
    ("frontend/src/resources", "Exists (folder)", "Extend", "Two small text files for the inactive notice, English and Hindi (rule F20)"),
]

PLATFORM_DOMAIN = ("**Domain** (this epic): the dealer and its rules, the QR token and address, the bulk load, the kiosk record. **Platform** (reused, not written here): access guard, tenant filter, validation, audit, idempotency, status table, file checks, signing, outbox, output encoding. "
                   "The one item that is neither: `DealerScopeFilter` (story 006) is a small platform-style utility that every customer, coupon and figure read must use. It is placed in `libs/database` and is listed as an addition to the platform (point P-3).")

HINTS = [
    ("libs/network (DealerService, DealerGroupRule, DealerQrService, KioskRegistration)", "libs/dealers", "The structure v0.6 has `dealers` for dealers, groups and QR codes; there is no `network` library"),
    ("DealerService (stories 002 and 003)", "DealerCommandService (create, update) and DealerStatusService (activate, deactivate)", "Keeps each class small and each controller one story"),
    ("DealerGroupRule", "DealerGroupPolicy in `policies/`", "File suffix `.policy.ts` (rule B9)"),
    ("DealerImportJob (apps/background-worker)", "DealerImportProcessor (`processors/dealer-import.processor.ts`)", "A job runner is a `.processor.ts` (rule B11)"),
    ("Access guard dealer filter (libs/security)", "DealerScopeFilter in `libs/database/src/utils/`", "Repositories in lower libraries must use it; `libs/security` is above them (rule B3)"),
    ("KioskRegistration (libs/network)", "KioskRegistrationService in `libs/dealers`, implementing `KioskRegistrationPort.registerOnce` of LLD-EPIC-CUS-01", "TBD-Future operation; the port is already written in the customer epic"),
    ("EntryResolver check (end-to-end test, no new class)", "DealerQrScanJourney test file", "Gives the test an ID and a place"),
    ("DealersPage, AddDealerPanel, QrPanel (features/dealers)", "Same names, each in its own folder (rule F2)", "Plus DealersTable, DealersSearchBar, DealersFooter, DealerStatusPill and QrPrintSheet for the HF blocks"),
    ("DealerInactiveNotice (features/welcome)", "DealerInactiveNotice in `features/auth/components/`", "The structure has no `welcome` feature; the welcome entry belongs to `auth` (M002)"),
    ("Responsive layout and kiosk layout (shared components)", "KioskFrame in `components/layout/` and ViewportClass in `lib/`", "Names the parts so they have IDs"),
]

PLT_USED = [
    ("RouteGuard.canActivate", "DealerListController, DealerWriteController, DealerStatusController, DealerQrController, DealerImportController", "Role check on every dealer operation (Tenant Administrator only)"),
    ("RequirePermission.forRoute", "All five controllers", "Permission name on each route"),
    ("PublicRouteList.isPublic", "none of this epic's routes", "No dealer operation is public; the welcome entry (customer epic) is the only public route that uses the dealer token"),
    ("TenantContext.requireTenant", "DealerListService, DealerCommandService, DealerStatusService, DealerQrService", "Tenant always from the signed token"),
    ("BaseModel.forTenant", "DealerRepository, DealerImportRepository, KioskRepository", "Tenant filter on every read"),
    ("TenantPolicyBuilder.apply", "CreateDealerMigration, CreateDealerImportMigration, CreateKioskMigration", "Row-level policy on each new table"),
    ("StrictValidationPipe.transform", "The DTOs of stories 001, 002, 005", "Unknown fields refused, plain-text rule for names"),
    ("SortFilterWhitelist.assertFilter", "DealerListService.list", "Only city, group and status filters and the listed sorts"),
    ("SearchTerm.toLikePattern", "DealerRepository.findPage", "Search text as plain text, wildcards escaped"),
    ("RequestLimitsPolicy.assertWithin", "DealerListService.list", "Page size at most 100"),
    ("RateLimitGuard.canActivate", "All admin-api routes (global default)", "Limit above which the standard 429 is returned"),
    ("ResponseMapper.map", "DealerListTransformer, DealerTransformer", "Only the fields of the contract leave the server"),
    ("MaskedLogger.log", "DealerListService, DealerImportProcessor", "No customer name or mobile number in any log line"),
    ("IdempotencyInterceptor.intercept", "DealerWriteController, DealerStatusController, DealerImportController", "A repeated key returns the first answer"),
    ("TransactionHelper.run", "DealerCommandService, DealerStatusService, DealerImportProcessor", "One transaction for the change and its audit entry; the whole batch for the bulk load"),
    ("OutboxWriter.add", "DealerImportService.start", "Queues the background job in the same transaction as the job row"),
    ("OutboxDispatcher.dispatch", "DealerImportProcessor", "Calls the handler once per entry"),
    ("AuditWriter.record", "DealerCommandService, DealerStatusService, DealerImportProcessor", "Who, what, when and result for each change"),
    ("AuditInterceptor.intercept", "DealerQrController", "Entry for reading a QR code (@Audited)"),
    ("StatusTransitionPolicy.assertAllowed", "DealerStatusService", "Active to Inactive and back, nothing else"),
    ("TransitionTable", "DealerStatusTransitions", "Declares the two allowed steps as data"),
    ("IllegalTransitionException", "DealerStatusService", "409 when the dealer is already in the asked state"),
    ("AccessDeniedException", "DealerRepository (record outside the tenant)", "Record-level refusal answered as not found"),
    ("ValidationFailedException", "DealerCodePolicy", "422 with the field named when the code format or uniqueness is wrong"),
    ("ActionFailedException", "DealerImportProcessor", "Standard error after rollback of the batch"),
    ("HmacSigner.sign", "DealerTokenService.issue", "Signs tenant and dealer with the key from the key service"),
    ("HmacSigner.verify", "DealerTokenService.verify", "Rejects a token changed by one character or made for another dealer"),
    ("KeyServicePort.getKey", "DealerTokenService", "Signing key by name, never from code"),
    ("FileChecker.check", "DealerImportService.start", "Type by content, size, name and macro check on the uploaded sheet"),
    ("FileStore.put", "DealerImportService.start", "Stores the sheet; the database holds the reference only"),
    ("FileStore.get", "DealerImportProcessor", "Reads the sheet for the job"),
    ("PlainDataReader.parse", "DealerImportRowReader", "Reads rows as plain data with a schema; no code or object type"),
    ("SecurityEventEmitter.emit", "DealerListService, DealerQrService", "Counts a refused cross-tenant attempt for the alarms"),
    ("OutputEncoder.render", "DealersTable, QrPanel, AddDealerPanel", "Dealer name, city and code shown as text"),
    ("RouteInventory.assertGuardedOrPublic", "tests/api entries of the five controllers", "Every dealer route is on the guarded list"),
    ("RbacMatrix.forEachRestrictedAction", "DealerRbacEntries", "Direct call of each action by every other role"),
    ("TenancyProbe.crossTenantRead", "DealerProbeEntries", "Tenant A reads dealer, import and kiosk of tenant B: nothing returned"),
]

CITED = [
    ("DealerTokenPort.verify, KioskRegistrationPort.registerOnce (identity ports, implemented here by DealerTokenService and KioskRegistrationService)", "LLD-EPIC-CUS-01 (written)", "Built in that LLD with stand-ins", "InMemoryDealerTokenVerifier, InMemoryKioskRegistration (CUS-01)", "DealerTokenService, KioskRegistrationService"),
    ("EntryResolver.resolve, PublicTenantResolver.fromDealerToken (the callers of the dealer token)", "LLD-EPIC-CUS-01 (written)", "Built", "Test calls verify directly", "DealerQrScanJourney (slice 8)"),
    ("CustomerRepository (customer count per dealer; the method `countByDealer` is not in its register)", "LLD-EPIC-CUS-01 (written)", "Request to the owner (point P-10)", "InMemoryCustomerCount", "DealerListService.list through CustomerCountPort"),
    ("TenantService read side (tenant web address)", "LLD-EPIC-TNT-01 (to come)", "Confirmed in the stories", "FixedTenantAddress (test and development)", "DealerQrService.read through TenantAddressPort"),
    ("CustomerShell, CustomerHeader, LanguageSwitch (frame of every customer screen), AlertBanner (components/ui)", "LLD-EPIC-CUS-01 (written)", "Built there (slice 7)", "none", "DealerInactiveNotice, KioskFrame"),
    ("ConsoleShell, SideMenu, TopBar, ConfirmDialog, Pill, StateMessage", "Shared console component set (owner epic to come; see LLD-EPIC-STF-01)", "Planned in structure v0.6", "Local minimal versions in the feature folder until it exists", "DealersPage and the panels"),
    ("TenantSettingsReader.programme (dealer group names)", "LLD-EPIC-TEN-01 (written, same helper)", "Built", "FixedGroupList", "DealerGroupPolicy.groupsOf"),
]

ARCH = [
    ("4.1 Back-end layers and classes", """```mermaid
flowchart TB
  subgraph APPS["apps"]
    ADM["admin-api: DealerListController, DealerWriteController, DealerStatusController, DealerQrController, DealerImportController, DTOs, transformers"]
    WRK["background-worker: DealerImportProcessor"]
  end
  subgraph CORE["core and security (platform, reused)"]
    GRD["RouteGuard, RateLimitGuard, StrictValidationPipe, IdempotencyInterceptor, AuditInterceptor, StandardErrorFilter"]
  end
  subgraph DOM["domain: libs/dealers"]
    SVC["DealerListService, DealerCommandService, DealerStatusService, DealerQrService, DealerTokenService, DealerImportService, DealerImportRowReader, KioskRegistrationService"]
    POL["DealerCodePolicy, DealerGroupPolicy, DealerStatusTransitions, DealerImportRowPolicy"]
    REP["DealerRepository, DealerImportRepository, KioskRepository, DealerModel"]
    PRT["CustomerCountPort, TenantAddressPort, QrImagePort"]
  end
  subgraph TECH["technical (platform, reused)"]
    TCH["database: TenantContext, BaseModel, TransactionHelper, OutboxWriter, DealerScopeFilter (new); infrastructure: FileChecker, FileStore, KeyServicePort; audit: AuditWriter; messaging: OutboxDispatcher; queues: DealerImportMessage"]
  end
  subgraph BASE["base: libs/common"]
    CMN["HmacSigner, BaseException"]
  end
  APPS --> CORE --> DOM --> TECH --> BASE
  WRK --> DOM
  DOM --> BASE
```

An arrow means "may import". `dealers` does not import `identity` (same layer): the customer count and the kiosk call go through ports."""),
    ("4.2 Dealer status life (the one lifecycle of this epic)", """```mermaid
stateDiagram-v2
  [*] --> Active: DealerCommandService.create
  Active --> Inactive: DealerStatusService.deactivate
  Inactive --> Active: DealerStatusService.activate
```

No other step is allowed (`DealerStatusTransitions`); a repeat of the same state is a 409 conflict. A dealer is never deleted in this epic."""),
    ("4.3 Front-end folders", """`frontend/src/app/(console)/network/dealers/page.tsx` (route only), `frontend/src/features/dealers/` (`components/` with one folder per component, `hooks/`, `services/`, `schemas/`, `types/`, `constants/`, `index.ts`), `frontend/src/features/auth/components/DealerInactiveNotice/`, `frontend/src/components/layout/KioskFrame/`, `frontend/src/lib/viewport.ts`, `frontend/src/resources/{en,hi}/dealer-inactive.json`, `frontend/src/constants/addressMap.ts` (one line). A server list is never copied into the browser store (rule F9)."""),
]

DATA_INTRO = ("The foundation data model does not exist yet (step deferred). {blue}Suggested - to confirm: the tables this epic needs, to be merged into the foundation data model later. Every table has `tenant_id` (rule T1) and a row-level policy added by `TenantPolicyBuilder.apply`.{/blue}")

TABLES = [
    ("dealer", "dealers", "id, tenant_id, name, city, code, group, type, manager_name, manager_email, status (active or inactive), created and updated times", "Unique (tenant_id, code); status from `DealerStatus`; never deleted", "35-01 to 35-04, 35-07, 35-12"),
    ("dealer_import", "dealers", "id, tenant_id, file reference, state (queued, running, done, failed), accepted count, refused rows (row number, reason), started and ended times", "One row per upload; the refused list holds no customer data", "35-09, 35-10"),
    ("kiosk", "dealers", "id, tenant_id, dealer_id, kiosk key, first seen time", "Unique (tenant_id, kiosk key); {blue}TBD-Future operation{/blue}", "none (story 007 has no security criterion)"),
]

RW = [
    ("001", "dealer; customer count through CustomerCountPort", "none"),
    ("002", "dealer (code check)", "dealer, audit entry, idempotency record"),
    ("003", "dealer", "dealer (status), audit entry, idempotency record"),
    ("004", "dealer; tenant address through TenantAddressPort; signing key through KeyServicePort", "audit entry"),
    ("005", "stored file; dealer (code check)", "dealer_import, stored file, outbox entry, then dealer and audit entry in the job"),
    ("006", "dealer, customer, coupon (filter only)", "none"),
    ("007", "kiosk", "kiosk"),
    ("008", "dealer (through the welcome entry of the customer epic)", "none (test only)"),
    ("009 to 012", "none (front end; reads and writes only through API-NET-01 to API-NET-07)", "none"),
]

# ---------------------------------------------------------------- slices
# Row = (story, path, class, methods, criteria, kind, use, extend)
B = "backend/"
S = {}


def sl(no, title, stories, rows, steps, note="", hf=None, seq=None, seq_title=""):
    S[no] = dict(title=title, stories=stories, rows=rows, steps=steps, note=note, hf=hf, seq=seq, seq_title=seq_title)


sl(1, "Dealer list with search and filters", [1], [
    (1, B + "migrations/YYYYMMDDHHmm_create_dealer.ts", "CreateDealerMigration", "up, down", "", "BE", "", False),
    (1, B + "libs/dealers/src/models/dealer.model.ts", "DealerModel", "(table model)", "", "BE", "", False),
    (1, B + "libs/dealers/src/enums/dealer-status.enum.ts", "DealerStatus", "(enum: active, inactive)", "", "BE", "", False),
    (1, B + "libs/dealers/src/repositories/dealer/", "DealerRepository", "findPage, findById, findByCode, insert, update, setStatus, countByStatus", "35-02=findById", "BE", "Read a dealer of the tenant: findById(id), findPage(filters). Never reads another tenant (answers not found).", False),
    (1, B + "libs/dealers/src/ports/customer-count.port.ts", "CustomerCountPort", "countByDealer", "", "BE", "Implemented by the customer library: countByDealer(dealerIds) returns a number per dealer, nothing else.", False),
    (1, B + "libs/dealers/src/ports/in-memory-customer-count.fakes.ts", "InMemoryCustomerCount", "countByDealer, seed", "", "BE", "", False),
    (1, B + "libs/dealers/src/constants/dealer-list-fields.ts", "DealerListFields", "sortNames, filterNames", "35-05=filterNames", "BE", "", False),
    (1, B + "libs/dealers/src/policies/dealer-group.policy.ts", "DealerGroupPolicy", "assertGroup, groupsOf", "", "BE", "The reports epic calls groupsOf() for the pilot and control comparison.", False),
    (1, B + "libs/dealers/src/services/dealer-list.service.ts", "DealerListService", "list", "35-03=list, 35-06=list", "BE", "", False),
    (1, B + "apps/admin-api/src/dtos/dealers/dealer-list-query.dto.ts", "DealerListQueryDto", "schema", "35-04=schema", "BE", "", False),
    (1, B + "apps/admin-api/src/dtos/dealers/dealer-list-item.dto.ts", "DealerListItemDto", "(response shape)", "", "BE", "", False),
    (1, B + "apps/admin-api/src/transformer/dealer-list.transformer.ts", "DealerListTransformer", "toItem, toPage", "35-12=toItem", "BE", "", False),
    (1, B + "apps/admin-api/src/controllers/dealers/dealer-list.controller.ts", "DealerListController", "list", "35-01=list", "BE", "", False),
    (1, B + "tests/rbac/dealer-rbac-entries.ts", "DealerRbacEntries", "register", "", "IN", "", False),
    (1, B + "tests/tenancy/dealer-probe-entries.ts", "DealerProbeEntries", "register", "", "IN", "", False),
], [
    ("DealerListController.list", "**Role check** by `RouteGuard` and `@RequirePermission`; read the tenant from the token (`TenantContext.requireTenant`); validate the query (`StrictValidationPipe`); call one service method; return through `DealerListTransformer`", "RouteGuard.canActivate, StrictValidationPipe.transform, DealerListService.list"),
    ("DealerListService.list", "**Refuse a sort or filter name not on the list** (`SortFilterWhitelist.assertFilter` with `DealerListFields`); **refuse a page size above 100** (`RequestLimitsPolicy.assertWithin`); search text goes through `SearchTerm.toLikePattern`; read the page with `DealerRepository.findPage` (tenant filter by `BaseModel.forTenant`); read the customer count per listed dealer in one grouped call (`CustomerCountPort.countByDealer`); count active and inactive for the footer; an empty result is a normal answer; **no customer name or mobile number is read, returned or logged** (`MaskedLogger.log`); a refused cross-tenant id is counted (`SecurityEventEmitter.emit`)", "SortFilterWhitelist.assertFilter, RequestLimitsPolicy.assertWithin, SearchTerm.toLikePattern, DealerRepository.findPage, CustomerCountPort.countByDealer, DealerGroupPolicy.assertGroup"),
    ("DealerRepository.findById", "Read through the tenant filter; **a record of another tenant gives not found, never forbidden** (`AccessDeniedException` is mapped to 404 at record level); one query, no join to customers", "BaseModel.forTenant, AccessDeniedException"),
    ("DealerListTransformer.toItem", "Return `dealerId, name, city, code, group, customers, status` only; **the customer count is a number; names and mobile numbers are never in the answer** (`ResponseMapper.map`)", "ResponseMapper.map"),
    ("DealerRbacEntries.register / DealerProbeEntries.register", "List the restricted actions once for the direct-call matrix and the resources once for the cross-tenant probe", "RbacMatrix.forEachRestrictedAction, TenancyProbe.crossTenantRead, RouteInventory.assertGuardedOrPublic"),
])

sl(2, "Add and edit a dealer", [2], [
    (2, B + "libs/dealers/src/policies/dealer-code.policy.ts", "DealerCodePolicy", "assertFormat, assertUnique", "", "BE", "Call assertFormat(code) before using a dealer code typed by a person (the report and import epics).", False),
    (2, B + "libs/dealers/src/errors/dealer-code-taken.exception.ts", "DealerCodeTakenException", "(409 DEALER_CODE_TAKEN)", "", "BE", "", False),
    (2, B + "libs/dealers/src/errors/dealer-not-found.exception.ts", "DealerNotFoundException", "(404 NOT_FOUND)", "", "BE", "", False),
    (2, B + "libs/dealers/src/services/dealer-command.service.ts", "DealerCommandService", "create, update", "35-11=create", "BE", "", False),
    (2, B + "apps/admin-api/src/dtos/dealers/create-dealer.dto.ts", "CreateDealerDto", "schema", "35-04", "BE", "", False),
    (2, B + "apps/admin-api/src/dtos/dealers/update-dealer.dto.ts", "UpdateDealerDto", "schema", "35-04", "BE", "", False),
    (2, B + "apps/admin-api/src/dtos/dealers/dealer.dto.ts", "DealerDto", "(response shape)", "", "BE", "", False),
    (2, B + "apps/admin-api/src/transformer/dealer.transformer.ts", "DealerTransformer", "toDealer", "", "BE", "", False),
    (2, B + "apps/admin-api/src/controllers/dealers/dealer-write.controller.ts", "DealerWriteController", "create, update", "35-01, 35-02, 35-03, 35-07=create", "BE", "", False),
], [
    ("DealerWriteController.create", "**Role check**; tenant from the token (**a tenant id in the body is ignored**: the DTO has no such field and the pipe refuses unknown fields); **replay the first answer for a repeated key** (`IdempotencyInterceptor`); one call to the service", "RouteGuard.canActivate, StrictValidationPipe.transform, IdempotencyInterceptor.intercept, DealerCommandService.create"),
    ("DealerCommandService.create", "Validate code format (`DealerCodePolicy.assertFormat`); in one transaction (`TransactionHelper.run`) check the code is new in the tenant (`assertUnique`), insert the dealer as Active (`DealerRepository.insert`), **write the audit entry with who, what, when and result** (`AuditWriter.record`); on any failure the transaction is undone and the standard error is returned (`ActionFailedException`)", "DealerCodePolicy, DealerRepository.insert, TransactionHelper.run, AuditWriter.record"),
    ("DealerCommandService.update", "Read the dealer of the tenant (not found for another tenant); change name, city or group only (the code is never edited); check group on the tenant list (`DealerGroupPolicy.assertGroup`); write and audit in one transaction", "DealerRepository.findById, DealerRepository.update, DealerGroupPolicy.assertGroup, AuditWriter.record"),
    ("CreateDealerDto.schema", "**Name, city, code and group are plain text** within length limits; unknown fields refused; `type` and `manager` stored only ({blue}point P-4{/blue})", "StrictValidationPipe.transform"),
], seq_title="Sequence of adding a dealer:", seq="""
sequenceDiagram
  participant A as Administrator page
  participant C as DealerWriteController
  participant I as IdempotencyInterceptor
  participant S as DealerCommandService
  participant T as TransactionHelper
  participant R as DealerRepository
  participant U as AuditWriter
  A->>C: POST dealers with Idempotency-Key
  C->>I: first time for this key
  I->>S: create(dealer)
  S->>T: run(fn)
  T->>R: insert (code unique in tenant)
  T->>U: record (same transaction)
  T-->>S: commit
  S-->>A: 201 dealer, then API-NET-06 for the QR panel
""")

sl(3, "Switch a dealer on or off", [3], [
    (3, B + "libs/dealers/src/policies/dealer-status-transitions.ts", "DealerStatusTransitions", "table", "", "BE", "", False),
    (3, B + "libs/dealers/src/services/dealer-status.service.ts", "DealerStatusService", "activate, deactivate", "", "BE", "The customer welcome entry reads the status through DealerRepository.findById; it never calls this service.", False),
    (3, B + "apps/admin-api/src/controllers/dealers/dealer-status.controller.ts", "DealerStatusController", "deactivate, activate", "", "BE", "", False),
], [
    ("DealerStatusController.deactivate / activate", "**Role check**; **repeat key gives the first answer**; the dealer id in the path is looked up inside the tenant only", "RouteGuard.canActivate, IdempotencyInterceptor.intercept, DealerStatusService"),
    ("DealerStatusService.deactivate", "Read the dealer of the tenant; **check the step against the table** (`StatusTransitionPolicy.assertAllowed(DealerStatusTransitions.table, from, to)`; a repeat of the same state is `IllegalTransitionException`, 409); in one transaction set the status and **write the audit entry with from and to** (`AuditWriter.record`); return the dealer. The QR code keeps working: the welcome entry now shows the inactive state; no customer record is touched", "DealerRepository.setStatus, StatusTransitionPolicy.assertAllowed, TransactionHelper.run, AuditWriter.record"),
])

sl(4, "QR code and web address of a dealer", [4], [
    (4, B + "libs/dealers/src/services/dealer-token.service.ts", "DealerTokenService", "issue, verify", "35-08=verify", "BE", "Implements `DealerTokenPort.verify` of LLD-EPIC-CUS-01 (the customer-api module binds it): returns tenant id, dealer id and the kiosk id when present, or throws BadDealerTokenException. The token format is written only here.", False),
    (4, B + "libs/dealers/src/errors/bad-dealer-token.exception.ts", "BadDealerTokenException", "(400 DEALER_LINK_INVALID)", "", "BE", "", False),
    (4, B + "libs/dealers/src/ports/tenant-address.port.ts", "TenantAddressPort", "baseAddress", "", "BE", "", False),
    (4, B + "libs/dealers/src/ports/fixed-tenant-address.fakes.ts", "FixedTenantAddress", "baseAddress", "", "BE", "", False),
    (4, B + "libs/dealers/src/ports/qr-image.port.ts", "QrImagePort", "render", "", "BE", "", False),
    (4, B + "libs/dealers/src/adapters/qr-image.adapter.ts", "QrImageAdapter", "render", "", "BE", "", False),
    (4, B + "libs/dealers/src/services/dealer-qr.service.ts", "DealerQrService", "read", "", "BE", "", False),
    (4, B + "apps/admin-api/src/dtos/dealers/dealer-qr.dto.ts", "DealerQrDto", "(response shape)", "", "BE", "", False),
    (4, B + "apps/admin-api/src/controllers/dealers/dealer-qr.controller.ts", "DealerQrController", "read", "", "BE", "", False),
], [
    ("DealerQrController.read", "**Role check**; **audit mark `@Audited('dealer.qr.read')`**; the dealer id is looked up inside the tenant only; one call to the service", "RouteGuard.canActivate, AuditInterceptor.intercept, DealerQrService.read"),
    ("DealerQrService.read", "Read the dealer of the tenant (`DealerRepository.findById`); make the signed token (`DealerTokenService.issue`); build the web address from the tenant base address and the token; draw the picture (`QrImagePort.render`); return name, city, code, address and picture. {blue}Picture type PNG, size set at the dependency review (point P-5){/blue}", "DealerRepository.findById, DealerTokenService.issue, TenantAddressPort.baseAddress, QrImagePort.render"),
    ("DealerTokenService.issue", "Value is tenant id, dealer id and an expiry-free version marker, signed with the named key (`HmacSigner.sign`, key by `KeyServicePort.getKey`); only the signature, not the key, travels", "HmacSigner.sign, KeyServicePort.getKey"),
    ("DealerTokenService.verify", "**Check the signature with `HmacSigner.verify`; a token changed by one character, or signed for another dealer or tenant, throws `BadDealerTokenException`**; the answer for the customer shows no dealer and no detail", "HmacSigner.verify, KeyServicePort.getKey"),
], seq_title="Sequence of a scan (the check is in the customer epic, the token is made here):", seq="""
sequenceDiagram
  participant K as Customer phone or kiosk
  participant W as WelcomeEntryService (customer epic)
  participant T as DealerTokenService
  participant H as HmacSigner
  participant D as DealerRepository
  K->>W: open address with token
  W->>T: verify(token)
  T->>H: verify(signature)
  alt token changed or for another dealer
    T-->>W: BadDealerTokenException
    W-->>K: welcome screen, no dealer
  else valid
    T-->>W: tenant id and dealer id
    W->>D: findById
    D-->>W: dealer with status
    W-->>K: dealer chosen, or inactive state
  end
""")

sl(5, "Load many dealers from one file", [5], [
    (5, B + "migrations/YYYYMMDDHHmm_create_dealer_import.ts", "CreateDealerImportMigration", "up, down", "", "BE", "", False),
    (5, B + "libs/dealers/src/models/dealer-import.model.ts", "DealerImportModel", "(table model)", "", "BE", "", False),
    (5, B + "libs/dealers/src/repositories/dealer-import/", "DealerImportRepository", "insert, find, finish", "", "BE", "", False),
    (5, B + "libs/queues/src/interfaces/dealer-import.message.ts", "DealerImportMessage", "(message shape)", "", "BE", "The queue contract of the job: job id, tenant id. Nothing else travels.", False),
    (5, B + "libs/dealers/src/services/dealer-import-row-reader.service.ts", "DealerImportRowReader", "read", "", "BE", "", False),
    (5, B + "libs/dealers/src/policies/dealer-import-row.policy.ts", "DealerImportRowPolicy", "check", "", "BE", "", False),
    (5, B + "libs/dealers/src/services/dealer-import.service.ts", "DealerImportService", "start", "35-09=start", "BE", "", False),
    (5, B + "libs/dealers/src/services/dealer-import-report.service.ts", "DealerImportReportService", "read", "", "BE", "{blue}TBD-Future (TBD-TEN02-04): the status operation does not exist yet; the class waits behind the service, no route.{/blue}", False),
    (5, B + "apps/background-worker/src/processors/dealer-import.processor.ts", "DealerImportProcessor", "run", "35-10=run", "BE", "", False),
    (5, B + "apps/admin-api/src/controllers/dealers/dealer-import.controller.ts", "DealerImportController", "start", "", "BE", "", False),
    (5, "backend/resources/dealer-import-template.csv", "DealerImportTemplate", "download", "", "IN", "{blue}TBD-Future (TBD-TEN02-04): the file the HF page offers; no operation serves it yet.{/blue}", False),
], [
    ("DealerImportController.start", "**Role check**; **repeat key gives the first answer**; accept one multipart file; call the service; answer 202 with job id and status path", "RouteGuard.canActivate, IdempotencyInterceptor.intercept, DealerImportService.start"),
    ("DealerImportService.start", "**Check the file** by content, size, name and macro (`FileChecker.check`; wrong type, too large or damaged is refused); store it (`FileStore.put`); in one transaction insert the job row and queue the message (`OutboxWriter.add`); return the job", "FileChecker.check, FileStore.put, DealerImportRepository.insert, OutboxWriter.add, TransactionHelper.run"),
    ("DealerImportRowReader.read", "Read the sheet as **plain data with a schema** (`PlainDataReader.parse`); **a cell that starts with = + - or @ is stored as text and the row is marked** so that no formula can run later; no code or object type is read", "PlainDataReader.parse"),
    ("DealerImportProcessor.run", "Read the file (`FileStore.get`); for each row apply the add rules (`DealerImportRowPolicy.check`, which uses `DealerCodePolicy`); collect accepted and refused rows; **in one transaction write all accepted dealers and one audit entry; on any failure undo the whole batch and mark the job failed** (`TransactionHelper.run`, `ActionFailedException`); log counts only", "FileStore.get, DealerImportRowReader.read, DealerImportRowPolicy.check, DealerRepository.insert, TransactionHelper.run, AuditWriter.record, MaskedLogger.log"),
], seq_title="Sequence of the bulk load:", seq="""
sequenceDiagram
  participant A as Administrator
  participant C as DealerImportController
  participant S as DealerImportService
  participant O as OutboxWriter
  participant P as DealerImportProcessor
  participant T as TransactionHelper
  A->>C: POST dealers/imports with the file
  C->>S: start(file)
  S->>S: FileChecker.check and FileStore.put
  S->>O: add(dealer-import) with the job row
  S-->>A: 202 job id and status path
  O->>P: dispatch (OutboxDispatcher)
  P->>T: run(all accepted rows, audit entry)
  alt one step fails
    T-->>P: rollback, nothing saved
    P->>P: job marked failed
  else all good
    T-->>P: commit, report of refused rows kept
  end
""")

sl(6, "A dealer sees only its own customers and figures", [6], [
    (6, B + "libs/database/src/utils/dealer-scope-filter.util.ts", "DealerScopeFilter", "apply", "", "BE", "Add apply(query, callerDealerId) to every read of customers, coupons and figures that a dealer-level user may call; a record outside the dealer is not found. Does nothing when the caller has no dealer (tenant staff).", False),
], [
    ("DealerScopeFilter.apply", "Read the dealer id from the verified caller (`RouteGuard.readCaller`), never from the request; add `dealer_id = :id` next to the tenant filter (`BaseModel.forTenant`); a record outside it is returned as not found; {blue}no controller or contract: the rule is used by the reads of other epics (TBD-TEN02-05 for the dealer role){/blue}", "RouteGuard.readCaller, BaseModel.forTenant"),
])

sl(7, "Register a kiosk against its dealer", [7], [
    (7, B + "migrations/YYYYMMDDHHmm_create_kiosk.ts", "CreateKioskMigration", "up, down", "", "BE", "", False),
    (7, B + "libs/dealers/src/models/kiosk.model.ts", "KioskModel", "(table model)", "", "BE", "", False),
    (7, B + "libs/dealers/src/repositories/kiosk/", "KioskRepository", "findByKey, insertIfNew", "", "BE", "", False),
    (7, B + "libs/dealers/src/services/kiosk-registration.service.ts", "KioskRegistrationService", "registerOnce", "", "BE", "Implements `KioskRegistrationPort.registerOnce` of LLD-EPIC-CUS-01 (the customer-api module binds it); the welcome entry calls it when the token carries a kiosk id. {blue}TBD-Future operation (TBD-TEN02-06).{/blue}", False),
], [
    ("KioskRegistrationService.registerOnce", "Take the dealer from the verified token (never from a field); create the kiosk row if the key is new, do nothing if it exists (idempotent by the unique key); no audit entry (no security criterion; {blue}point P-6: the overlap with the kiosk step of API-AUTH-09 is for the owner{/blue})", "KioskRepository.findByKey, KioskRepository.insertIfNew, TenantContext.requireTenant"),
])

sl(8, "Scan of a dealer QR code (end-to-end check)", [8], [
    (8, B + "tests/e2e/dealer-qr-scan.journey.ts", "DealerQrScanJourney", "run", "", "IN", "", False),
], [
    ("DealerQrScanJourney.run", "Make a dealer and read its QR code (API-NET-02, API-NET-06); open the address at phone width and kiosk width and check the dealer name and the tenant look; switch the dealer off (API-NET-04) and open the address again: inactive state, no record written; sign in on one device and open on another with the same account (progress across devices, TBD-TEN02-07); change one character of the token: the welcome screen refuses it", "DealerCommandService.create, DealerQrService.read, DealerStatusService.deactivate, DealerTokenService.verify"),
], note="No new class: the story is an end-to-end check of rules built by other stories and by the customer epic (EPIC-CUS-01). The file below gives the check an ID and a place.")

_hf35 = [
    ("TEN-35", "Dealers and QR codes (main list)", "main, loading, error"),
    ("TEN-35-none", "No dealer found", "no dealer found (search or filter has no match)"),
    ("TEN-35-add", "Add dealer", "add-dealer panel open"),
    ("TEN-35-qr", "QR code of a dealer", "QR panel open"),
    ("TEN-35-inactive", "Inactive dealer scanned by a customer (explanation block of the page; the customer side is slice 11)", "inactive row highlighted"),
]
sl(9, "Dealer list page and switch on or off", [9], [
    (9, "frontend/src/app/(console)/network/dealers/page.tsx", "DealersRoute", "render", "", "FE", "", False),
    (9, "frontend/src/constants/addressMap.ts", "AddressMap", "dealers", "", "FE", "", True),
    (9, "frontend/src/features/dealers/components/DealersPage/", "DealersPage", "render", "", "FE", "", False),
    (9, "frontend/src/features/dealers/components/DealersSearchBar/", "DealersSearchBar", "render", "", "FE", "", False),
    (9, "frontend/src/features/dealers/components/DealersTable/", "DealersTable", "render", "35-13=render", "FE", "", False),
    (9, "frontend/src/features/dealers/components/DealerStatusPill/", "DealerStatusPill", "render", "", "FE", "", False),
    (9, "frontend/src/features/dealers/components/DealersFooter/", "DealersFooter", "render", "", "FE", "", False),
    (9, "frontend/src/features/dealers/components/DeactivateDealerDialog/", "DeactivateDealerDialog", "render", "", "FE", "", False),
    (9, "frontend/src/features/dealers/hooks/useDealers.ts", "useDealers", "query", "", "FE", "", False),
    (9, "frontend/src/features/dealers/hooks/useDealerStatus.ts", "useDealerStatus", "mutate", "", "FE", "", False),
    (9, "frontend/src/features/dealers/services/dealers.service.ts", "DealersService", "list, activate, deactivate, add, readQr", "", "FE", "", False),
    (9, "frontend/src/features/dealers/schemas/dealerFilterSchema.ts", "dealerFilterSchema", "parse", "", "FE", "", False),
    (9, "frontend/src/features/dealers/types/dealer.types.ts", "DealerTypes", "(types)", "", "FE", "", False),
], [
    ("DealersPage.render", "Read page, search and filters from the address; call `useDealers`; show the table, the footer (`Showing x to y of n dealers (a active, b inactive)`) and the empty state; **no figure is calculated on the page**; the page number is a screen matter, the contract pages by cursor ({blue}point P-2{/blue})", "useDealers, DealersTable, DealersFooter, DealersService.list"),
    ("DealersTable.render", "**Show name, city, code and group through `OutputEncoder.render`** (text, never markup); a row has QR code and Deactivate or Activate; an inactive row is highlighted", "OutputEncoder.render, DealerStatusPill.render"),
    ("DeactivateDealerDialog.render", "Say what happens to a scanning customer; on confirm call `useDealerStatus`; show the conflict or refusal errors of API-NET-04 and API-NET-05; the status changes on screen only after the server answers", "useDealerStatus, DealersService.deactivate"),
], hf=dict(page="`HF-TEN-35-dealers-and-qr-codes.html`, in the tenant administrator set", screens=_hf35, blocks=[
    ("Side menu and top bar", "ConsoleShell, SideMenu, TopBar", "Existing plan (shared set); not designed here"),
    ("Page title and the two buttons (Bulk upload, Add dealer)", "DealersPage header", "New (in DealersPage)"),
    ("Search box and filters", "DealersSearchBar", "New"),
    ("Dealers table (name, city, code, group, customers, status, QR code)", "DealersTable", "New"),
    ("Status badge", "DealerStatusPill (uses the shared Pill when it exists)", "New"),
    ("Footer counts", "DealersFooter", "New"),
    ("Deactivate this dealer? dialog", "DeactivateDealerDialog (uses shared ConfirmDialog when it exists)", "New"),
    ("No dealer found block", "StateMessage (shared) inside DealersTable", "Existing plan"),
]))

sl(10, "Add a dealer and print its QR code", [10], [
    (10, "frontend/src/features/dealers/components/AddDealerPanel/", "AddDealerPanel", "render", "35-13=render", "FE", "", False),
    (10, "frontend/src/features/dealers/components/QrPanel/", "QrPanel", "render", "35-13", "FE", "", False),
    (10, "frontend/src/features/dealers/components/QrPrintSheet/", "QrPrintSheet", "render, print", "", "FE", "", False),
    (10, "frontend/src/features/dealers/components/BulkUploadPanel/", "BulkUploadPanel", "render", "", "FE", "{blue}The HF page draws it as 'not part of the first release': built later, with TBD-TEN02-04.{/blue}", False),
    (10, "frontend/src/features/dealers/hooks/useAddDealer.ts", "useAddDealer", "mutate", "", "FE", "", False),
    (10, "frontend/src/features/dealers/hooks/useDealerQr.ts", "useDealerQr", "query", "", "FE", "", False),
    (10, "frontend/src/features/dealers/schemas/dealerSchema.ts", "dealerSchema", "parse", "", "FE", "", False),
    (10, "frontend/src/features/dealers/constants/dealers.constants.ts", "DealersConstants", "(constants)", "", "FE", "", False),
], [
    ("AddDealerPanel.render", "Form with react-hook-form and `dealerSchema` (name, city, code, group); on Save call `useAddDealer` (API-NET-02) and then `useDealerQr` (API-NET-06) in one tap; **on any failure the panel stays open with the typed values** and shows each field error", "useAddDealer, useDealerQr, dealerSchema.parse"),
    ("QrPanel.render", "Show dealer name, city, address and picture; **the name and address are shown as text through `OutputEncoder.render`**; Print opens `QrPrintSheet`; Download saves the picture", "OutputEncoder.render, QrPrintSheet.print"),
], hf=dict(page="`HF-TEN-35-dealers-and-qr-codes.html` (add-dealer and QR-code panels)", pfound=1, screens=[
    ("TEN-35-add", "Dealers and QR codes, add dealer", "empty form, field error, saving, failure with values kept"),
    ("TEN-35-qr", "Dealers and QR codes, QR code of a dealer", "QR panel, print sheet"),
], blocks=[
    ("Add dealer drawer (name, city, code, group)", "AddDealerPanel", "New"),
    ("QR code drawer (name, link, Print, Download)", "QrPanel, QrPrintSheet", "New"),
    ("Bulk upload drawer", "BulkUploadPanel", "New, later release"),
]))

sl(11, "Customer sees that the dealer is not taking part", [11], [
    (11, "frontend/src/features/auth/components/DealerInactiveNotice/", "DealerInactiveNotice", "render", "", "FE", "The welcome page of the customer epic (LLD-EPIC-CUS-01) renders it, inside its AlertBanner, when the entry answers the state DEALER_INACTIVE.", False),
    (11, "frontend/src/resources/en/dealer-inactive.json", "DealerInactiveTextEn", "(text)", "", "FE", "", False),
    (11, "frontend/src/resources/hi/dealer-inactive.json", "DealerInactiveTextHi", "(text)", "", "FE", "", False),
], [
    ("DealerInactiveNotice.render", "Show the message from `useText()` in the chosen language inside `AlertBanner` (components/ui, LLD-EPIC-CUS-01; the welcome page already hides Get started), and ask the customer to speak to the showroom or use another dealer's code; **no record is written and no dealer detail is shown**", "useText (resources)"),
], hf=dict(page="`HF-TEN-35-dealers-and-qr-codes.html` (state: inactive dealer scanned by a customer)", pfound=1, screens=[
    ("TEN-35-inactive", "Inactive dealer scanned by a customer", "inactive notice in English, in Hindi"),
], blocks=[
    ("Notice card with the message", "DealerInactiveNotice (on AlertBanner)", "New (inside the customer welcome frame of LLD-EPIC-CUS-01)"),
]))

sl(12, "Same screens on kiosk and phone", [12], [
    (12, "frontend/src/lib/viewport.ts", "ViewportClass", "classify", "", "FE", "", False),
    (12, "frontend/src/components/layout/KioskFrame/", "KioskFrame", "render", "", "FE", "", False),
    (12, "frontend/tests/visual/kiosk-phone-parity.spec.ts", "KioskPhoneParityCheck", "run", "", "IN", "", False),
    (12, "frontend/tests/unit/text-parity.spec.ts", "TextParityCheck", "run", "", "IN", "", False),
], [
    ("ViewportClass.classify", "Phone is 390 px and one pane; tablet and kiosk are 1440 px and two panes (rule F21); the same components and tokens, no second code path", "none"),
    ("KioskFrame.render", "Two-pane frame for tablet and kiosk; `CustomerShell` (LLD-EPIC-CUS-01) renders it at kiosk width and the customer pages are placed in it; no tenant name or colour in the code (rule F19)", "ViewportClass.classify"),
    ("KioskPhoneParityCheck.run", "Open each customer screen at both widths and compare structure, text keys and tokens; **a text key present in English and missing in Hindi fails** (`TextParityCheck`)", "KioskFrame"),
], hf=dict(page="All customer high-fidelity pages (layout rule, no page of its own)", pfound=1, screens=[
    ("All screens", "Every customer screen", "phone width 390, kiosk width 1440, English, Hindi"),
], blocks=[
    ("Two-pane layout on kiosk and tablet", "KioskFrame", "New"),
    ("Language switch and shell", "CustomerShell, LanguageSwitch", "Written in LLD-EPIC-CUS-01; used, not designed here"),
]))

CONTRACT_OF = {
    "DealerListController": "API-NET-01", "DealerListService": "API-NET-01", "DealerListQueryDto": "API-NET-01", "DealerListItemDto": "API-NET-01", "DealerListTransformer": "API-NET-01",
    "DealerWriteController": "API-NET-02, API-NET-03", "DealerCommandService": "API-NET-02, API-NET-03", "CreateDealerDto": "API-NET-02", "UpdateDealerDto": "API-NET-03", "DealerDto": "API-NET-02 to 05", "DealerTransformer": "API-NET-02 to 05",
    "DealerStatusController": "API-NET-04, API-NET-05", "DealerStatusService": "API-NET-04, API-NET-05",
    "DealerQrController": "API-NET-06", "DealerQrService": "API-NET-06", "DealerQrDto": "API-NET-06", "DealerTokenService": "API-NET-06 (token), API-AUTH-09 (check)",
    "DealerImportController": "API-NET-07", "DealerImportService": "API-NET-07", "DealerImportProcessor": "API-NET-07",
    "DealersService": "API-NET-01 to 07", "DealersTable": "API-NET-01", "AddDealerPanel": "API-NET-02", "QrPanel": "API-NET-06",
}

CTRL = {
    "35-01": ("Only a Tenant Administrator of the tenant may use any dealer operation; a content owner, a customer or no token is refused with a log entry", "RouteGuard.canActivate"),
    "35-02": ("A dealer id or code of another tenant is neither returned nor changed (answered as not found)", "BaseModel.forTenant"),
    "35-03": ("The tenant comes from the signed token; a tenant id in a body or address is ignored", "TenantContext.requireTenant"),
    "35-04": ("Name, city, code, search text and group with quote, comment or markup characters are treated as plain text", "StrictValidationPipe.transform"),
    "35-05": ("A sort or filter name that is not on the list (city, group, status) is refused", "SortFilterWhitelist.assertFilter"),
    "35-06": ("A page size above the limit, or too many requests, is refused or limited with the standard error", "RequestLimitsPolicy.assertWithin"),
    "35-07": ("Create, activate or deactivate sent twice has no second effect", "IdempotencyInterceptor.intercept"),
    "35-08": ("A dealer token changed by one character, or made for another dealer, is refused by the welcome screen and shows no dealer", "HmacSigner.verify"),
    "35-09": ("A bulk sheet of wrong type, too large, damaged, or with a formula or macro in a cell is refused or the cell is treated as text", "FileChecker.check"),
    "35-10": ("A bulk load in which one step fails leaves no half-loaded batch and returns the standard error", "TransactionHelper.run"),
    "35-11": ("Create, edit, activate, deactivate and QR code read each write an audit entry with who, what, when and result", "AuditWriter.record"),
    "35-12": ("The list holds a customer count and a city only: no customer name or mobile number in the answer", "ResponseMapper.map"),
    "35-13": ("A dealer name that holds a script string is shown as text on the list and the QR panel and does not run", "OutputEncoder.render"),
}
NEW_NOTE = {}

NA = {
    "A05": ("Settings and defaults: this epic adds no setting, header or default of its own", "Not applicable: no setting or header is added; security headers, error detail and no-store come from the platform and are set once at start-up (LLD-EPIC-PLT-01)"),
    "A06": ("Libraries and versions: no criterion in this epic", "Not applicable: no epic criterion; the QR picture library is checked by the platform dependency gates when it is chosen (point P-5)"),
    "A07": ("Sign-in, session and passwords: not in this epic", "Not applicable: sign-in and sessions belong to the sign-in epics; this epic only reads the verified staff token"),
    "A10": ("Calls to other addresses on a user's behalf: none", "Not applicable: the QR address is built here and opened by the customer; the server never fetches an address a user typed"),
}

SEC_NOTE = ("The classes of the Reuse rows belong to LLD-EPIC-PLT-01 (section 3 register); the Class.method and sub-task are those of this epic's slice that calls the class. "
            "The one class that is new and is also a platform-style control is `DealerScopeFilter` (story 006, no AC-SEC criterion of its own; its test is `DealerScopeProbe` of LLD-EPIC-DLR-01).")

CONTRACTS_TABLE = [
    ("API-NET-01 List the dealers", "US-TEN02-001", "DealerListController, DealerListService"),
    ("API-NET-02 Add a dealer, API-NET-03 Change a dealer", "US-TEN02-002", "DealerWriteController, DealerCommandService"),
    ("API-NET-04 Switch off, API-NET-05 Switch on", "US-TEN02-003", "DealerStatusController, DealerStatusService"),
    ("API-NET-06 QR code and web address", "US-TEN02-004", "DealerQrController, DealerQrService; the token format is `DealerTokenService`, checked by API-AUTH-09"),
    ("API-NET-07 Bulk load of dealers", "US-TEN02-005", "DealerImportController, DealerImportService, DealerImportProcessor"),
    ("API-AUTH-09 Welcome entry (used, not owned)", "US-CUS01-001 (EPIC-CUS-01)", "Calls `DealerTokenPort.verify` and `KioskRegistrationPort.registerOnce` (LLD-EPIC-CUS-01), which this epic implements"),
    ("Kiosk registration, dealer CSV template, bulk-load status", "none yet {blue}(TBD-TEN02-06, TBD-TEN02-04){/blue}", "Classes wait behind ports; no route is invented"),
    ("Standard error body", "Contract files (API rules v1)", "Produced by the platform `StandardErrorFilter`; this epic adds exceptions with stable codes"),
]

NEEDS = [
    ("Count of customers per dealer", "TBD-Future {blue}(suggested TBD-TEN02-09){/blue}; needs `CustomerRepository.countByDealer`", "Slice 1: `DealerListService.list`", "`CustomerCountPort`, bound to the customer repository by the admin-api module", "`InMemoryCustomerCount` (tests seed numbers)"),
    ("Welcome entry that checks the dealer token (API-AUTH-09)", "Written in LLD-EPIC-CUS-01", "Slices 4 and 8", "`DealerTokenPort.verify` of CUS-01, implemented by `DealerTokenService`", "`InMemoryDealerTokenVerifier` of CUS-01"),
    ("Tenant web address", "Confirmed (tenant epic EPIC-TNT-01)", "Slice 4", "`TenantAddressPort`", "`FixedTenantAddress`"),
    ("Role and permission tables", "TBD-Future in PLT-01 (staff and access epic)", "All controllers", "`RolePermissionReaderPort` (platform)", "`InMemoryRolePermissionReader`"),
    ("Kiosk registration operation", "TBD-Future (TBD-TEN02-06); the port `KioskRegistrationPort` is in LLD-EPIC-CUS-01", "Slice 7", "`KioskRegistrationService` implements the port", "`InMemoryKioskRegistration` of LLD-EPIC-CUS-01"),
    ("Dealer role and screens", "TBD-Future (TBD-TEN02-05)", "Slice 6", "`DealerScopeFilter` is ready; the role is later", "Test caller with a dealer id"),
    ("Progress across devices", "TBD-Future (TBD-TEN02-07, customer epic)", "Slice 8", "Journey step", "Step marked pending until the customer epic lands"),
    ("WhatsApp channel", "TBD-Future (TBD-TEN02-08)", "Story 012 only as a later feature", "none now", "none"),
    ("Key service, file storage, outbox worker", "Built by EPIC-PLT-01", "Slices 4 and 5", "Platform ports", "As in the platform LLD"),
]

PROVIDES = ("EPIC-CUS-01 (welcome entry): `DealerTokenService.verify` (as `DealerTokenPort`), `KioskRegistrationService.registerOnce` (as `KioskRegistrationPort`) and `DealerRepository.findById` for the status. "
            "EPIC-TEN-03 (results): `DealerRepository.findPage` and `DealerGroupPolicy.groupsOf` for the dashboard and the group comparison. "
            "Every epic that lists customers, coupons or figures for a dealer-level user: `DealerScopeFilter.apply`. "
            "The customer count port must be implemented by the customer library of the customer epics.")

RISKS = [
    ("The customer count per dealer is a grouped query across two libraries", "Slow list for a tenant with many customers", "{blue}Suggested: one grouped count per page of dealers (at most 100), with an index on dealer id; measure in the first sprint{/blue}"),
    ("The QR token has no expiry", "A printed poster stays valid for ever", "Intended: a poster must keep working. A dealer is switched off instead of rotating the token ({blue}rotation is point P-7{/blue})"),
    ("The HF page shows a plain code in the address, the epic says a signed token", "Screen and contract disagree", "The token wins (stated in the contract notes); the HF page must be corrected"),
    ("The bulk load has no status route", "The administrator cannot see the refused rows", "{blue}Suggested: add API-NET-08 for the status and report; until then the report is read in tests only{/blue}"),
]

BUILD = [
    ("1", "Migrations, model, enum, repository, group and code policies", "1, 2 (data and policies)", "platform database classes"),
    ("2", "Dealer list and add or edit (services, DTOs, controllers)", "1, 2", "step 1"),
    ("3", "Status change and its table", "3", "step 2"),
    ("4", "Token, QR image, address", "4", "step 2; key service port"),
    ("5", "Kiosk record and dealer-scope filter", "6, 7", "step 1"),
    ("6", "Bulk load (message, reader, processor)", "5", "steps 2 and 3; outbox and file checks"),
    ("7", "Console page and panels", "9, 10", "steps 2 to 4 (APIs); shared component set"),
    ("8", "Customer inactive notice and kiosk frame", "11, 12", "customer shell"),
    ("9", "End-to-end scan check", "8", "step 4 and the customer welcome entry"),
]

N_API = 24
N_CONTRACT = 7
N_E2E = 3
JOURNEYS = "WF journeys of the dealer network and the customer welcome take part (owned by other epics); IT-: the QR scan check in slice 8"
PERF = "list of 100 dealers with the grouped customer count, and a bulk load of the largest expected sheet"

POINTS = [
    ("P-1", "Does a dealer belong to one group only, and is the group list fixed (pilot, control, region) or typed by the tenant?", "One group per dealer; the list comes from the tenant settings (TEN-01 programme settings); `DealerGroupPolicy` reads it through `TenantSettingsReader` of LLD-EPIC-TEN-01 once it exists"),
    ("P-2", "The page shows 'Page 1 of 4' but the contract pages by cursor", "Show 'Showing x to y of n'; page numbers are not offered"),
    ("P-3", "Platform additions requested by this epic: `DealerScopeFilter` in `libs/database`, and note that LLD-EPIC-DLR-01 holds the test `DealerScopeProbe` and the dealer reader `DealerScope`", "Add the filter to the platform register; the rule is used by customer, coupon and figure reads"),
    ("P-4", "Dealer type (drive-safe-room, qr-poster, comparison-only) and manager name and e-mail are stored but not on the add panel", "Store them (columns exist); show them when the panel needs them"),
    ("P-5", "QR picture library, type and size", "PNG; library chosen at dependency review (platform criteria 34 to 37)"),
    ("P-6", "Kiosk registration overlaps the kiosk step of API-AUTH-09", "One registration, done by the welcome entry through `KioskRegistrationPort.registerOnce`; no separate operation"),
    ("P-7", "Token rotation if a poster is leaked", "Not now; a token version number in the signed value allows it later"),
    ("P-8", "The import sheet is a CSV; is Excel accepted?", "CSV only in the first release (plain data, no macro risk)"),
    ("P-10", "The customer count needs `CustomerRepository.countByDealer` in LLD-EPIC-CUS-01", "Add the method (read only, grouped count by dealer id); until then the stand-in is used"),
    ("P-9", "The bulk-load status and report operation and the CSV template route", "Add API-NET-08 and a template route to the contract file; classes are ready behind the service"),
]
