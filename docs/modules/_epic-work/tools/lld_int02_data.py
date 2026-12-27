# -*- coding: utf-8 -*-
"""Data of the EPIC-INT-02 LLD (connectors and customer file import). Read by build_lld_int02.py via lld_int_build.py."""
EPIC = "INT02"
EPIC_ID = "EPIC-INT-02"
TITLE = "Connector framework and customer ID file import"
VERSION = "0.1"
STORIES = "docs/modules/INT/stories/EPIC-INT-02-connectors-id-file-import/stories.json"
OUT = "docs/modules/INT/lld/EPIC-INT-02/LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md"
STORY_RANGE = "US-INT02-001 to 012"
STORY_PHASES = "all back end; 001 to 006 are the connector framework (the text message and the speech and answer connectors are MVP), 007 to 011 are the customer file import (later phase), 012 keeps the import off in the MVP"
NA_NOTE = "2 catalogue codes (A05, A06) have no criterion in this epic and are shown as N/A with their reason"
SOURCES = ("The epic and its 12 stories; the platform security LLD (reuse register and section 7a); the project structure document v0.6 (rules B2 to B19, T1 to T6); "
           "the back-end starter (libs, apps, config, migrations); the HLD (section 13 outside services, I04 customer file); the contract register (API-SET-07, API-SET-08, API-NET-07, API-FIL-01 to 03 as patterns)")

PURPOSE = ("This is the Low-Level Design of **EPIC-INT-02**. It designs (1) the **connector framework**: one standard connector per kind (text message, speech and answer; WhatsApp and loyalty later), the tenant's choice of provider, "
           "its settings and secrets, the connection test, and the failure handling that keeps the programme running; and (2) the **customer ID file import** (later phase): file layouts, the upload that starts a job, the job that adds or updates customers row by row "
           "and never touches progress, the daily file by schedule, the result and history, and the MVP switch that keeps the import off. "
           "Controls that exist in the platform security LLD (guards, validation, audit, outside-call client, file checks, outbox) are **reused by name** and never redesigned. "
           "The conversation chat is a separate code base; this epic gives it nothing except the platform-side ports and adapters.")

APPROACH = [
    "**Reuse first.** Every guard, the validation pipe, idempotency, audit, outside-call client, file checks, transaction helper and outbox come from the platform security LLD (section 3.4). This epic writes only what is specific to connectors and the customer file.",
    "**One new library, `integrations`.** The structure document plans a domain library `integrations` for module M010 and says a new FRD module gets a new library (rule B14). The stories name `libs/connectors`, `libs/customer-import`, `libs/files` and `libs/platform`; all of it goes in `libs/integrations` (point L-1).",
    "**Ports and adapters (T3).** The standard port of each kind sits in the technical library of that kind (`messaging`, `speech`, `language-model`); the provider adapters sit there too. The domain library holds the registry, the factory that reads the tenant's choice, the settings and the secrets.",
    "**Thin controllers, small classes.** One controller per operation group in `apps/admin-api/src/controllers/integrations/` (rule B15); a service does the work; a repository is the only code that touches the database (B5).",
    "**Secrets never travel.** A secret goes from the save call to the secrets store and nowhere else; the database keeps a reference; every answer, log line, failure record and audit entry is masked (slice 2 and 4).",
    "**The import never touches progress.** The import writes through `CustomerDirectoryPort`, which has no method that can change progress, results, certificate, consent or language. The rule is in the shape of the port, not only in a check.",
    "**Slow work is a job (B16).** A customer file is checked at upload, stored encrypted with a checksum and queued; the worker reads, validates, matches and writes in one transaction.",
    "**Assume, never block.** Owners that do not exist yet (customer record, dealers and models, tenant settings, speech and text-message ports, queue names, tenant limits) are reached through a named port with a stand-in (section 3.6, marked TBD-Future).",
    "**Wording.** This is the secure coding baseline; nothing here claims a standard or certificate.",
]

SCAFFOLD = [
    ("backend/libs/messaging, libs/speech, libs/language-model", "Each has only `src/index.ts` and `src/module.ts` (empty)", "Keep, extend", "Adapters of the providers are added in `adapters/`; the ports are cited from the epics that own them (section 3.6)"),
    ("backend/libs/infrastructure", "Empty module in the technical layer; the LLD of the limits epic adds `SecretsStorePort` and its stand-in", "Extend", "One adapter of that port on the key service and the method `read` (request R-1, section 3.7)"),
    ("backend/libs/integrations", "Does not exist (the structure document plans it: part 3.3, rule B14)", "Add (new library)", "Business knowledge of module M010: connectors, settings, secrets, customer file import. Listed in `structure.config.json`, domain layer (point L-1)"),
    ("backend/structure.config.json", "Layers list the nine domain libraries; no `integrations`", "Extend", "Add `integrations` to the domain layer (sub-task ST-INT02-001-IN-01)"),
    ("backend/apps/admin-api", "`main.ts`, `module.ts`, folders with `.gitkeep`", "Keep, extend", "New `controllers/integrations/`, `dtos/integrations/`, `transformer/` files, one guard (`ImportSwitchGuard`)"),
    ("backend/apps/background-worker", "`main.ts`, `module.ts`, `services/.gitkeep`", "Keep, extend", "New `processors/` and `messages/` folders (rule B11): connector send job, customer import job"),
    ("backend/apps/scheduler-job", "`main.ts`, `module.ts`, `services/.gitkeep`", "Keep, extend", "Expiry of stored customer files; pick-up of the daily file (later)"),
    ("backend/config/", "Only `.gitkeep`", "Extend", "New `connectors.ts` (provider list and the call limits) and `customer-import.ts` (size, rows, retention); both read through `ConfigService` (B12)"),
    ("backend/migrations/", "Only `.gitkeep`", "Extend", "Six migrations of this epic (section 5)"),
    ("backend/resources/", "Only `.gitkeep`", "Extend", "`customer-import/default-layout.csv`, the default template"),
    ("backend/tests/api, tests/tenancy", "Only `.gitkeep`", "Extend", "API tests, the tenancy probe entries, the secret scan"),
    ("docs/foundation/threat-notes/", "Folder named by the platform LLD (template)", "Extend", "One short threat note for the connector and import flows (criterion 18)"),
    ("frontend/", "Starter shell", "Keep, untouched", "No screen in this epic; admin screens are phase 2"),
    ("backend/src (sample Nest app), backend/services/", "Generator sample; folder for another code base", "Keep, outside this epic", "The conversation chat is a separate code base (B18); this epic adds only platform-side adapters"),
]

PLATFORM_DOMAIN = ("**Platform** (needed by every tenant and by other epics): the connector registry and factory, the provider adapters, the secrets store port, the failure log, the audit recorder. "
                   "**Domain, specific to the programme**: the customer file layouts, the import service and job, the match rule and the refused-row report. "
                   "No business rule of the customer or administrator modules is written here; the customer record itself is owned by the registration epic and is reached through a port.")

HINTS = [
    ("ConnectorRegistry and ConnectorFactory (libs/connectors)", "Same names in `libs/integrations`", "One library for module M010 (rule B14, structure part 3); `libs/connectors` is not a structure library (point L-1)"),
    ("TenantConnectorSettings (libs/connectors)", "TenantConnectorSettingsReader (slice 2) and TenantConnectorSettingsWriter (slice 3)", "One class would read and write; the stories split read and save, and each class stays small"),
    ("ConnectorSecretStore (libs/connectors)", "ConnectorSecretStore in `libs/integrations`; it calls SecretsStorePort of LLD-EPIC-TNT-02 (not redesigned here)", "The port is owned by the limits epic LLD, which was written first (request R-1 adds `read`)"),
    ("ConnectorTestService, ConnectorFailureLog (libs/connectors)", "Same names", "No change"),
    ("TextMessageAdapter and SpeechAnswerAdapters (libs/messaging, libs/speech, libs/language-model)", "TextMessageProviderAdapter and TextMessageStubAdapter; SpeechProviderAdapter and SpeechStubAdapter; AnswerProviderAdapter and AnswerStubAdapter", "One adapter per provider (T3); the provider names are awaited (Q-003, Q-026) so the stub adapters are real classes, not placeholders"),
    ("CustomerFileLayouts, CustomerFileCheck, CustomerImportReport (libs/customer-import)", "Same names in `libs/integrations`", "Same library decision"),
    ("CustomerFileCheck (libs/customer-import, libs/files)", "CustomerFileCheck (checks) and CustomerFileStore (storage)", "Rule B17: storage plumbing is `libs/infrastructure` (FileStore, platform); the epic adds only the tenant file rules on top"),
    ("CustomerImportJob (apps/background-worker)", "CustomerImportProcessor (the job runner) with CustomerImportApplier, CustomerMatchService, CustomerRowValidator in `libs/integrations`", "Rule B11: runners of jobs are processors; the rules stay in the library"),
    ("CustomerImportJob for the daily file (apps/background-worker)", "ScheduledFilePickup (apps/scheduler-job), which starts the same import", "A timed job belongs to the scheduler app (B11)"),
    ("CustomerFileCheck as the import switch (US-INT02-012)", "ImportSwitchGuard (admin-api) and ImportSwitch (library)", "A switch is a guard on the route, not a file check"),
    ("libs/platform (tenant limits)", "No class here; TenantLimitPort is not needed by this epic", "Tenant limits are used by the keys epic only"),
]

CITES = [
    ("SecretsStorePort (put, has, remove), InMemorySecretsStore", "LLD-EPIC-TNT-02 (ST-TNT02-002-BE-10, -11)", "ConnectorSecretStore, KeyServiceSecretsStoreAdapter", "InMemorySecretsStore (theirs). The port has no `read`: request R-1"),
    ("TextMessagePort (isConfigured, send) and InMemoryTextMessage", "LLD-EPIC-CUS-01 (ST-CUS01-011-BE-02)", "TextMessageProviderAdapter, TextMessageStubAdapter, ConnectorTextMessage (they implement it)", "InMemoryTextMessage (theirs)"),
    ("CustomerRepository (findByMobileHash, insert, findById, setLanguage) of the customer record", "LLD-EPIC-CUS-01 (ST-CUS01-003-BE-12)", "CustomerDirectoryAdapter (wiring only)", "InMemoryCustomerDirectory (ours, slice 9). The repository has no update of contact fields and no find by Customer ID: request R-5"),
    ("DealerRepository (findByCode) of the dealers library", "LLD-EPIC-TEN-02 (ST-TEN02-001-BE-04)", "ReferenceLookupAdapter (wiring only)", "InMemoryReferenceLookup (ours, slice 9)"),
    ("VehicleModelCatalogue (resolve)", "LLD-EPIC-CUS-03 (ST-CUS03-005-BE-05)", "ReferenceLookupAdapter (wiring only)", "InMemoryReferenceLookup"),
    ("JobConsumer (handler registered by message type), MessageEnvelope, MessageDedupe.claim, QueuePort.moveToDeadLetter, JobStatusService", "LLD-EPIC-PLT-02 (ST-PLT02-008-BE-01 to 14)", "ConnectorSendProcessor, CustomerImportProcessor, CustomerImportService", "The platform outbox and the in-memory queue adapter of that LLD"),
    ("SpeechPort and its provider adapter", "LLD-EPIC-CUS-04 (to come)", "SpeechProviderAdapter, SpeechStubAdapter (they implement it)", "Stub adapter; method list taken from the owner when it exists"),
    ("LanguageModelPort (answer engine and fallback)", "LLD-EPIC-CUS-05 (to come)", "AnswerProviderAdapter, AnswerStubAdapter (they implement it)", "Stub adapter"),
    ("RoleCatalogue and StaffRolePermissionReader (permissions of the Tenant Administrator as data)", "LLD-EPIC-STF-01 (ST-STF01-009-BE-01)", "all controllers (through RouteGuard)", "InMemoryRolePermissionReader (platform). Request R-4: the permission names are seeded there"),
    ("Tenant setting that holds the import switch", "LLD-EPIC-TNT-01 (to come); the settings reader of LLD-EPIC-TEN-01 has no import switch", "ImportSwitch (through ImportSwitchReaderPort)", "InMemoryImportSwitch, off by default (slice 12)"),
    ("Callers of the connectors: code sign-in (CUS-01), the assistant window (CUS-04, CUS-05)", "LLD-EPIC-CUS-01, LLD-EPIC-CUS-04, LLD-EPIC-CUS-05", "ConnectorTextMessage, ConnectorFactory (they call these)", "Tests call the factory directly"),
]

REQUESTS = [
    ("R-1 SecretsStorePort.read(path) and an adapter of the port on the key service", "LLD-EPIC-TNT-02 defines put, has and remove and says the key is never read back; a provider call must read the secret inside the adapter (criteria 05, 06). Also the adapter itself is asked for there but has no class", "Owner of LLD-EPIC-TNT-02 adds `read`; the adapter `KeyServiceSecretsStoreAdapter` is written in slice 4 of this LLD and moves to the platform if accepted", "Slice 4 (the adapter row); the port is cited, not copied"),
    ("R-2 IntegrationAuditRecorder (record) as a thin wrapper of AuditWriter.record", "Every connector and import change needs the same audit shape with the secret and the personal value removed first", "Stays in `libs/integrations` (epic-specific); promote only if another epic needs the wrapper", "IntegrationAuditRecorder in slice 3"),
    ("R-3 Threat note for the connector and import flows", "ThreatNoteTemplate is in the platform register; the note itself is a document", "`docs/foundation/threat-notes/`", "ConnectorImportThreatNote in slice 5 (kind IN)"),
    ("R-4 Permission names `connectors.manage` and `imports.manage` in the role rows", "RouteGuard reads a permission name; the roles are data in `staff_role` (LLD-EPIC-STF-01), changed by a migration", "Seed rows of LLD-EPIC-STF-01", "`IntegrationPermissions` constant in slice 2"),
    ("R-5 CustomerRepository: `findByCustomerId` and `updateContact` (name, phone, vehicle model, dealer only)", "The import must find a customer by the tenant's Customer ID and change contact fields; the repository has neither and must never offer a way to change progress through the same method", "LLD-EPIC-CUS-01 (the owner), or a second small repository on the same table", "`CustomerDirectoryPort` (ours) hides the choice; adapter in slice 9"),
    ("R-6 Home of the import switch", "The story says tenant settings of EPIC-TNT-01; the settings reader of EPIC-TEN-01 has no such value", "Owner decision (TNT-01 or TEN-01)", "`ImportSwitchReaderPort` with a stand-in, off by default (slice 12)"),
]

ARCH = r"""
flowchart TB
  subgraph APPS["apps"]
    ADM["admin-api: controllers/integrations (7 controllers), ImportSwitchGuard"]
    BGW["background-worker: ConnectorSendProcessor, CustomerImportProcessor, CustomerDirectoryAdapter, ReferenceLookupAdapter"]
    SCH["scheduler-job: CustomerFileExpiry, ScheduledFilePickup (later)"]
  end
  subgraph CORE["application core (platform, reused): RouteGuard, RateLimiter, StrictValidationPipe, IdempotencyInterceptor, StandardErrorFilter, FailClosedRunner, StatusTransitionPolicy"]
    PLAT["platform classes called by name (section 3.4)"]
  end
  subgraph DOM["domain: libs/integrations"]
    CON["ConnectorRegistry, ConnectorFactory, TenantConnectorSettingsReader and Writer, ConnectorSecretStore, ConnectorTestService, ConnectorCallService, ConnectorSendPublisher, ConnectorFailureLog, ConnectorAddressRules, SecretMasker, IntegrationAuditRecorder"]
    IMP["CustomerFileLayouts, CustomerFileCheck, CustomerFileStore, CustomerImportService, CustomerFileReader, CustomerRowValidator, CustomerMatchService, CustomerImportApplier, CustomerImportReport, ImportSwitch"]
    PRT["ports: CustomerDirectoryPort, ReferenceLookupPort, ImportSwitchReaderPort, TenantDropPlacePort"]
  end
  subgraph TECH["technical"]
    MSG["libs/messaging: TextMessageProviderAdapter, TextMessageStubAdapter, OutsideCallClient (platform)"]
    SPE["libs/speech and libs/language-model: provider and stub adapters"]
    INF["libs/infrastructure: SecretsStorePort (limits epic), KeyServiceSecretsStoreAdapter, FileChecker, FileStore (platform)"]
  end
  subgraph BASE["base: libs/common"]
    CMN["LogMasker, SafeHeaderValue, BaseException (platform)"]
  end
  ADM --> CORE
  ADM --> DOM
  BGW --> DOM
  SCH --> DOM
  CORE --> DOM
  DOM --> TECH
  TECH --> BASE
  DOM --> BASE
"""
ARCH_NOTE = ("An arrow means \"may import\". `integrations` sits in the domain layer, so it may use the technical libraries and `common`, never `core` or `security` (rule B3); "
             "the rate limit, role check and idempotency are guards and interceptors on the route, not calls inside the library. "
             "The provider adapters live in the technical libraries (T3), so a provider change is a new adapter file and a setting, not a release of the programme.")
STATUS_TITLE = "Import life (the one lifecycle of this epic)"
STATUS_DIAGRAM = r"""
stateDiagram-v2
  [*] --> Running: CustomerImportService.start (file accepted, job queued)
  Running --> Finished: CustomerImportApplier.apply (all rows handled, counts saved)
  Running --> Failed: any step fails, every write undone
  Finished --> [*]
  Failed --> [*]
"""

TABLES = [
    ("tenant_connector_setting", "libs/integrations", "id, tenant_id, kind, provider_key, settings (json of non-secret values), secret_refs (json: name to reference), updated_by, updated_at, last_test_result, last_test_at", "One row per tenant and kind (unique); secrets are never stored here", "03, 06"),
    ("connector_failure", "libs/integrations", "id, tenant_id, kind, occurred_at, safe_reason, attempts, job_ref", "Written by the send job; reason text passes SecretMasker first; no read operation (alarms and support only)", "06, 22, 23"),
    ("customer_file_layout", "libs/integrations", "id, tenant_id, columns (json: name, header, required), format, updated_at", "One own layout per tenant; the default is the template file, not a row", "10"),
    ("customer_import", "libs/integrations", "id, tenant_id, layout_id, file_ref, file_name, checksum, job_ref (JobStatusService of LLD-EPIC-PLT-02), sender (user id or 'scheduled'), state (running, finished, failed), added, updated, refused, started_at, ended_at", "State changes only through CustomerImportStatePolicy; the stored file is deleted after 30 days {blue}(P-10 of the epic){/blue}", "08, 15, 25"),
    ("refused_row", "libs/integrations", "id, tenant_id, import_id, row_number, customer_id, field, reason, name_masked, phone_masked", "Written masked; read page by page", "08, 09"),
    ("audit_entry (platform)", "libs/audit", "see LLD-EPIC-PLT-01", "Written through AuditWriter by IntegrationAuditRecorder; append only", "26, 27"),
]
RW = [
    ("001", "ConnectorCatalogConfig (settings); tenant_connector_setting (provider and secret reference)", "none"),
    ("002", "tenant_connector_setting; the provider list", "none"),
    ("003", "tenant_connector_setting", "tenant_connector_setting, secrets store (by tenant path), audit_entry"),
    ("004", "secrets store, tenant_connector_setting (reference only)", "secrets store"),
    ("005", "tenant_connector_setting, secrets store (inside the adapter only)", "tenant_connector_setting (last test result), audit_entry"),
    ("006", "tenant_connector_setting, secrets store, outbox_entry", "connector_failure, outbox_entry"),
    ("007", "customer_file_layout, default template file", "customer_file_layout"),
    ("008", "customer_file_layout, tenant import switch, idempotency_record", "customer_import, stored file, outbox_entry, audit_entry"),
    ("009", "customer_import, stored file, customer (through the port), dealers and models (through the port)", "customer (name, phone, vehicle model, dealer only, through the port), customer_import, refused_row, audit_entry"),
    ("010", "tenant drop place (through the port)", "customer_import (sender scheduled)"),
    ("011", "customer_import, refused_row", "none"),
    ("012", "tenant setting (import switch, through the port)", "none"),
]

I = "libs/integrations/src"
AA = "apps/admin-api/src"
BW = "apps/background-worker/src"
S = {}
def sl(no, title, rows, steps, note="", seq="", seq_title=""):
    S[no] = dict(title=title, rows=rows, steps=steps, note=note, seq=seq, seq_title=seq_title)

# row = (path, class, methods, criteria, kind, extend, calls, register_use)
sl(1, "Connector registry and factory: one standard connector per kind, the tenant's choice at call time", [
 ("structure.config.json", "StructureConfigEntry", "addLibrary", "", "IN", True, "", ""),
 (f"{I}/module.ts", "IntegrationsModule", "register", "", "BE", False, "", ""),
 ("config/connectors.ts", "ConnectorCatalogConfig", "list, limits", "", "BE", False, "OutsideAddresses, SecurityConfig", "Add a provider by adding a line (key, label, kind, address, own allowed); a provider added here is chosen by a setting, with no release."),
 (f"{I}/enums/connector-kind.enum.ts", "ConnectorKind", "(enum: text message, speech and answer, whatsapp, loyalty)", "", "BE", False, "", ""),
 (f"{I}/interfaces/provider-adapter.interface.ts", "ProviderAdapter", "check", "", "BE", False, "", "Every provider adapter implements check(); it returns pass or fail with a safe reason."),
 (f"{I}/services/connector-registry.service.ts", "ConnectorRegistry", "kinds, providersFor, isAvailable", "", "BE", False, "", "Ask which kinds and providers exist; WhatsApp and loyalty answer available false in the MVP."),
 (f"{I}/services/connector-factory.service.ts", "ConnectorFactory", "forTenant, notSetUp", "20", "BE", False, "FailClosedRunner, TenantContext", "Call forTenant(kind) each time a service is needed; it returns the adapter behind the standard port or throws ConnectorNotSetUpException. Never keep the adapter beyond the call."),
 (f"{I}/errors/connector-not-set-up.exception.ts", "ConnectorNotSetUpException", "(409 CONNECTOR_NOT_SET_UP)", "", "BE", False, "BaseException", ""),
 (f"{I}/errors/provider-not-allowed.exception.ts", "ProviderNotAllowedException", "(422 PROVIDER_NOT_ALLOWED)", "", "BE", False, "BaseException", ""),
 (f"{I}/errors/connector-not-available.exception.ts", "ConnectorNotAvailableException", "(422 CONNECTOR_NOT_AVAILABLE, later-phase kind)", "", "BE", False, "BaseException", ""),
], [
 ("ConnectorFactory.forTenant", "1 Read the tenant with TenantContext.requireTenant. 2 Read the tenant's setting for the kind (TenantConnectorSettingRepository.findByKind). 3 When none: throw ConnectorNotSetUpException so the feature says 'not set up' and the programme keeps working. 4 When the kind is later phase (WhatsApp, loyalty): throw ConnectorNotAvailableException. 5 Ask ConnectorRegistry.find for the adapter of the provider key. 6 **Every step runs inside FailClosedRunner.run: if the lookup or the check cannot decide, the answer is refuse, never allow.**", "TenantContext.requireTenant, FailClosedRunner.run, TenantConnectorSettingRepository.findByKind, ConnectorRegistry.providersFor"),
 ("ConnectorRegistry.providersFor", "Read the provider list of ConnectorCatalogConfig for the kind; mark available false for WhatsApp and loyalty in the MVP.", "ConnectorCatalogConfig.list"),
], note="Phase: MVP (text message, speech and answer). The adapters themselves are slice 6; the settings are slices 2 and 3.")

sl(2, "Tenant Administrator reads the providers and the settings; secrets come back masked", [
 ("migrations/YYYYMMDDHHmm_create_tenant_connector_setting.ts", "CreateTenantConnectorSettingMigration", "up, down", "", "BE", False, "TenantPolicyBuilder", ""),
 (f"{I}/models/tenant-connector-setting.model.ts", "TenantConnectorSetting", "(model)", "", "BE", False, "BaseModel", ""),
 (f"{I}/repositories/tenant-connector-setting/contract.ts", "TenantConnectorSettingRepository", "findByTenant, findByKind, upsert", "02", "BE", False, "", "Not used by an epic; the factory and the services call it."),
 (f"{I}/constants/integration-permissions.constant.ts", "IntegrationPermissions", "names", "01", "BE", False, "", "The permission names (`connectors.manage`, `imports.manage`) the staff epic seeds for the Tenant Administrator (request R-4)."),
 (f"{I}/services/tenant-connector-settings-reader.service.ts", "TenantConnectorSettingsReader", "read, readOne", "02", "BE", False, "BaseModel, TenantContext", ""),
 (f"{I}/services/secret-masker.service.ts", "SecretMasker", "maskAll, maskOne", "06", "BE", False, "SensitiveFieldList, LogMasker", "Pass any connector value through maskOne before it reaches an answer, log, failure record or audit entry."),
 (f"{AA}/controllers/integrations/connector-settings-read.controller.ts", "ConnectorSettingsReadController", "listProviders, read", "01, 04", "BE", False, "RouteGuard, RequirePermission, PermissionResolver, NoStoreInterceptor", ""),
 (f"{AA}/transformer/connector-settings.transformer.ts", "ConnectorSettingsTransformer", "toView, toProviderList", "06", "BE", False, "ResponseMapper", ""),
 ("tests/tenancy/connectors-tenancy.spec.ts", "ConnectorsTenancyProbe", "crossTenantRead, crossTenantWrite", "02", "BE", False, "TenancyProbe", ""),
], [
 ("ConnectorSettingsReadController.read", "1 **Refuse when the caller does not hold the permission `connectors.manage` (RouteGuard through the decorator; written audit refusal).** 2 Call TenantConnectorSettingsReader.read. 3 Shape the answer with ConnectorSettingsTransformer.toView. 4 **The answer carries the no-store header.**", "RouteGuard.canActivate, TenantConnectorSettingsReader.read, ConnectorSettingsTransformer.toView, NoStoreInterceptor.intercept"),
 ("ConnectorSettingsReadController.listProviders", "1 **The permission is read from the store on every request (PermissionResolver.resolve), so a changed role applies on the next request.** 2 Return ConnectorRegistry kinds with their providers (WhatsApp and loyalty available false).", "PermissionResolver.resolve, ConnectorRegistry.providersFor"),
 ("SecretMasker.maskOne", "1 Take the value and its field name. 2 **Return 'set' or the last 4 characters only; never the value.** 3 For a name on SensitiveFieldList the value is dropped.", "SensitiveFieldList, LogMasker.mask"),
 ("TenantConnectorSettingsReader.read", "1 **Read through the repository, which uses BaseModel.forTenant so another tenant's setting is never returned.** 2 Replace each secret reference by SecretMasker.maskOne before the object leaves the service. 3 **A scan over the built answer fails when any value matches a secret pattern.**", "TenantConnectorSettingRepository.findByTenant, SecretMasker.maskAll"),
], note="Phase: MVP. Contracts TBD-INT02-C01 and C02.")

sl(3, "Tenant Administrator chooses a provider and saves the settings (secret and choice in one action)", [
 (f"{AA}/controllers/integrations/connector-settings-save.controller.ts", "ConnectorSettingsSaveController", "save", "16", "BE", False, "RouteGuard, RequirePermission, IdempotencyInterceptor, StrictValidationPipe", ""),
 (f"{AA}/dtos/integrations/save-connector-settings.dto.ts", "SaveConnectorSettingsDto", "schema", "10", "BE", False, "StrictValidationPipe, ValidationFailedException", ""),
 (f"{I}/policies/connector-settings-schema.policy.ts", "ConnectorSettingsSchema", "validate, stripLineBreaks", "10, 14", "BE", False, "SafeHeaderValue, ValidationFailedException", ""),
 (f"{I}/policies/connector-address-rules.policy.ts", "ConnectorAddressRules", "assertAllowed", "21", "BE", False, "AddressAllowList, OutsideAddresses", "Call assertAllowed(address) for any address that comes from a tenant setting before it is saved or called."),
 (f"{I}/services/tenant-connector-settings-writer.service.ts", "TenantConnectorSettingsWriter", "save, assertProviderAllowed", "19", "BE", False, "TransactionHelper, TenantContext", ""),
 (f"{I}/services/integration-audit-recorder.service.ts", "IntegrationAuditRecorder", "record", "26, 27", "BE", False, "AuditWriter, AuditChainVerifier, AuditContextBuilder, SecurityEventEmitter", "Call record(kind, what, result) for a change, a test, an import start or end, a refused call; the secret and any personal value are removed first (request R-2)."),
], [
 ("ConnectorSettingsSaveController.save", "1 **Refuse without the permission (RouteGuard).** 2 **A repeat with the same Idempotency-Key returns the first result with no second effect (IdempotencyInterceptor); a repeat with another body is 409.** 3 Validate the body with SaveConnectorSettingsDto. 4 Call TenantConnectorSettingsWriter.save. 5 Return the settings through ConnectorSettingsTransformer.toView (secrets masked).", "RouteGuard.canActivate, IdempotencyInterceptor.intercept, TenantConnectorSettingsWriter.save"),
 ("TenantConnectorSettingsWriter.save", "1 assertProviderAllowed: the provider key is on the platform list or an allowed own provider for the kind; WhatsApp and loyalty are refused in the MVP (ConnectorNotAvailableException). 2 ConnectorSettingsSchema.validate each setting (presence, type, length, format; line breaks removed). 3 **ConnectorAddressRules.assertAllowed for any address in the settings (internal and private addresses refused).** 4 **TransactionHelper.run: ConnectorSecretStore.put for each secret, then upsert of the choice, the non-secret values and the references. If the secret write fails the whole action is undone and the old setting stays.** 5 IntegrationAuditRecorder.record (no secret). 6 Return the saved view.", "ConnectorSettingsSchema.validate, ConnectorAddressRules.assertAllowed, TransactionHelper.run, ConnectorSecretStore.put, TenantConnectorSettingRepository.upsert, IntegrationAuditRecorder.record"),
 ("IntegrationAuditRecorder.record", "1 SecretMasker.maskAll over the change. 2 **AuditWriter.record (who, what, tenant, when, result) in the same transaction as the change.** 3 A later change or removal of an entry is found by AuditChainVerifier.verify.", "SecretMasker.maskAll, AuditWriter.record, AuditChainVerifier.verify"),
], note="Phase: MVP. Contract TBD-INT02-C03. The change of provider is immediate; waiting jobs use the connector chosen when they run.",
   seq_title="Sequence of the save (secret first, one action):", seq=r"""
sequenceDiagram
  participant TA as Tenant Administrator
  participant C as ConnectorSettingsSaveController
  participant W as TenantConnectorSettingsWriter
  participant X as TransactionHelper
  participant SS as ConnectorSecretStore
  participant R as TenantConnectorSettingRepository
  participant A as IntegrationAuditRecorder
  TA->>C: PUT settings with Idempotency-Key
  C->>W: save (permission, key, body already checked)
  W->>W: provider allowed, settings valid, address allowed
  W->>X: run
  X->>SS: put each secret (tenant path)
  X->>R: upsert choice and references
  X->>A: record (masked)
  X-->>W: commit
  W-->>C: saved view
  C-->>TA: 200 with secrets masked
""")

sl(4, "Connector secrets live in the secrets store and nowhere else", [
 ("libs/infrastructure/src/adapters/key-service-secrets-store.adapter.ts", "KeyServiceSecretsStoreAdapter", "put, has, read, remove", "05", "BE", False, "KeyServicePort", "{platform}Adapter of SecretsStorePort on the key service (request R-1); an epic never calls it, it is bound in the module."),
 (f"{I}/services/tenant-secret-path.service.ts", "TenantSecretPath", "forTenant", "05", "BE", False, "TenantContext", ""),
 (f"{I}/services/connector-secret-store.service.ts", "ConnectorSecretStore", "put, read, referenceFor, remove", "05, 06", "BE", False, "TenantContext", "Call put when a secret is saved and read only inside an adapter call; never return what read gives."),
 ("tests/api/connector-secret-scan.spec.ts", "ConnectorSecretScan", "run", "07", "BE", False, "PipelineGates, MaskedLogger", ""),
], [
 ("ConnectorSecretStore.put", "1 TenantSecretPath.forTenant(kind, name) builds `<tenant>/connectors/<kind>/<name>`; the tenant comes from TenantContext, never from the request. 2 **SecretsStorePort.put (cited from LLD-EPIC-TNT-02) writes the value, encrypted with the key from KeyServicePort; a role of another tenant cannot read the path.** 3 Return the reference (the path), never the value.", "TenantSecretPath.forTenant, SecretsStorePort.put (LLD-EPIC-TNT-02), KeyServicePort.getKey"),
 ("ConnectorSecretStore.read", "1 Allowed only from a provider adapter call inside ConnectorCallService or ConnectorTestService (the caller passes a token the class checks). 2 Return the value to the adapter; nothing is logged.", "SecretsStorePort.read (request R-1)"),
 ("ConnectorSecretScan.run", "1 Walk the repository files, build images' file lists, test data and the log files of a test run. 2 **Fail when a string matches a provider key, token or password pattern; tests use fake values** (the same scan step as PipelineGates.secretScan, run here with the connector patterns added).", "PipelineGates.secretScan, MaskedLogger.log"),
], note="Phase: MVP. The port and its stand-in are cited from LLD-EPIC-TNT-02. The production secrets service is not chosen ({blue}suggested: the cloud secrets store behind KeyServiceSecretsStoreAdapter, decided at dependency review{/blue}); until then InMemorySecretsStore in tests and a key-encrypted file store in development. TBD-Future.")

sl(5, "Tenant Administrator tests a connection without exposing a secret", [
 (f"{AA}/controllers/integrations/connector-test.controller.ts", "ConnectorTestController", "test", "17", "BE", False, "RouteGuard, RequirePermission, IdempotencyInterceptor, RateLimitGuard", ""),
 (f"{AA}/dtos/integrations/test-connector.dto.ts", "TestConnectorDto", "schema", "10", "BE", False, "StrictValidationPipe", ""),
 (f"{I}/services/connector-test.service.ts", "ConnectorTestService", "run, mapOutcome", "26", "BE", False, "OutsideCallClient, TransactionHelper", ""),
 (f"{I}/services/connector-test-limit.service.ts", "ConnectorTestLimit", "hit", "17", "BE", False, "RateLimiter", ""),
 (f"{I}/constants/safe-reasons.constant.ts", "SafeReasons", "forOutcome", "", "BE", False, "", ""),
 ("docs/foundation/threat-notes/connector-and-import-flows.md", "ConnectorImportThreatNote", "write", "18", "IN", False, "ThreatNoteTemplate", ""),
], [
 ("ConnectorTestController.test", "1 **Refuse without the permission.** 2 **Idempotency-Key: a second press with the same key has no second effect (no second call to the provider).** 3 **ConnectorTestLimit.hit: more than the stated number of tests a minute per tenant is refused with the standard 429, so Test cannot be used to flood a provider.** 4 Call ConnectorTestService.run. 5 Return pass or fail with the safe reason.", "RouteGuard.canActivate, IdempotencyInterceptor.intercept, ConnectorTestLimit.hit, ConnectorTestService.run"),
 ("ConnectorTestService.run", "1 Read the saved setting for the kind (reader); refuse when none. 2 ConnectorFactory.forTenant(kind) returns the adapter; the secret is read only inside the adapter (ConnectorSecretStore.read). 3 adapter.check() is called through OutsideCallClient.call with the time limit of the platform. 4 mapOutcome turns any outcome into pass or fail and a reason from SafeReasons (never the provider text). 5 Save the last result on the setting; **IntegrationAuditRecorder.record (who, tenant, result, no secret)**.", "TenantConnectorSettingsReader.readOne, ConnectorFactory.forTenant, OutsideCallClient.call, IntegrationAuditRecorder.record"),
 ("ConnectorImportThreatNote.write", "Copy the platform template and fill three abuse cases: a file with hostile rows, a secret leaking, Test used to flood a provider; for each name the control and the class (slices 2, 3, 5, 8, 9).", "ThreatNoteTemplate.copyFor"),
], note="Phase: MVP. Contract TBD-INT02-C04. What Test sends for the text message connector is the epic's point P-5 ({blue}suggested: check login and sender with the provider; where the provider cannot do that, one message to a number the administrator gives{/blue}).")

sl(6, "The platform calls the provider through the connector, records a failure and keeps the programme running", [
 ("libs/messaging/src/adapters/text-message-provider.adapter.ts", "TextMessageProviderAdapter", "send, isConfigured, check", "22", "BE", False, "OutsideCallClient", ""),
 ("libs/messaging/src/adapters/text-message-stub.adapter.ts", "TextMessageStubAdapter", "send, isConfigured, check", "", "BE", False, "", "Stand-in provider for tests and development; always answers pass."),
 ("libs/speech/src/adapters/speech-provider.adapter.ts", "SpeechProviderAdapter", "check, recognise, synthesise", "22", "BE", False, "OutsideCallClient", ""),
 ("libs/speech/src/adapters/speech-stub.adapter.ts", "SpeechStubAdapter", "check, recognise, synthesise", "", "BE", False, "", ""),
 ("libs/language-model/src/adapters/answer-provider.adapter.ts", "AnswerProviderAdapter", "check, answer", "22", "BE", False, "OutsideCallClient", ""),
 ("libs/language-model/src/adapters/answer-stub.adapter.ts", "AnswerStubAdapter", "check, answer", "", "BE", False, "", ""),
 (f"{I}/services/connector-call.service.ts", "ConnectorCallService", "call", "22, 23", "BE", False, "OutsideCallClient, OutsideCallFailedException, CircuitBreaker, ConcurrencyCap, RetryPolicy, MaskedLogger", "Call call(kind, operation, payload) for any use of a provider; failure is neutral; breaker, cap and retries are those of the platform client."),
 (f"{I}/services/connector-text-message.service.ts", "ConnectorTextMessage", "isConfigured, send", "", "BE", False, "", "Bound to TextMessagePort in the module: the send job of the code sign-in (LLD-EPIC-CUS-01) sends through it without knowing the provider."),
 (f"{I}/services/connector-send-publisher.service.ts", "ConnectorSendPublisher", "enqueue", "", "BE", False, "OutboxWriter, TransactionHelper", "Call enqueue(kind, payload) to send any other message as a job (notices, certificate message); written in the caller's transaction."),
 (f"{I}/services/connector-failure-log.service.ts", "ConnectorFailureLog", "record, countRecent", "06", "BE", False, "MaskedLogger, SecurityEventEmitter", ""),
 (f"{I}/models/connector-failure.model.ts", "ConnectorFailure", "(model)", "", "BE", False, "BaseModel", ""),
 (f"{I}/repositories/connector-failure/contract.ts", "ConnectorFailureRepository", "add, countRecent", "", "BE", False, "", ""),
 ("migrations/YYYYMMDDHHmm_create_connector_failure.ts", "CreateConnectorFailureMigration", "up, down", "", "BE", False, "TenantPolicyBuilder", ""),
 (f"{BW}/messages/connector-send.message.ts", "ConnectorSendMessage", "(schema: tenant, kind, operation, payload ref, send key)", "", "BE", False, "PlainDataReader", ""),
 (f"{BW}/processors/connector-send.processor.ts", "ConnectorSendProcessor", "handle, onDeadLetter", "", "BE", False, "SecurityEventEmitter", ""),
], [
 ("ConnectorCallService.call", "1 ConnectorFactory.forTenant(kind) gives the adapter. 2 **OutsideCallClient.call with the platform time limit (10 seconds suggested): the address is checked first (ConnectorAddressRules over AddressAllowList); inside the client CircuitBreaker.allow stops calls to a failing provider for a short time, ConcurrencyCap limits calls at once and RetryPolicy.nextDelay waits longer each time up to 3 tries. A failure becomes OutsideCallFailedException with no provider text.** 3 On failure ConnectorFailureLog.record (safe reason, attempts). 4 Return only a neutral message to the caller; customer data, progress and results are untouched.", "ConnectorFactory.forTenant, ConnectorAddressRules.assertAllowed, OutsideCallClient.call, ConnectorFailureLog.record"),
 ("ConnectorTextMessage.send", "1 isConfigured: ConnectorFactory.forTenant(text message) without a setting answers false, so the caller reports 'not set up'. 2 send passes the message and the send key to ConnectorCallService.call; the key is the provider's idempotency key, so a success is never repeated by a retry.", "ConnectorFactory.forTenant, ConnectorCallService.call"),
 ("ConnectorSendProcessor.handle", "1 Registered with JobConsumer (LLD-EPIC-PLT-02) for the message type `connector.send`; the consumer opens the envelope, claims the key (MessageDedupe.claim) and retries with the platform waits. 2 PlainDataReader.parse the body (schema only). 3 ConnectorCallService.call with the send key.", "PlainDataReader.parse, ConnectorCallService.call"),
 ("ConnectorSendProcessor.onDeadLetter", "1 After the last try the consumer calls QueuePort.moveToDeadLetter (LLD-EPIC-PLT-02). 2 This method writes the failure record and **SecurityEventEmitter.emit raises the alarm**. 3 The record shows the attempts.", "ConnectorFailureLog.record, SecurityEventEmitter.emit"),
 ("ConnectorFailureLog.record", "1 SecretMasker.maskOne over the reason. 2 Write the row (tenant, kind, time, safe reason, attempts). 3 No secret and no personal value reach the row or the log line (MaskedLogger).", "SecretMasker.maskOne, ConnectorFailureRepository.add"),
], note="Phase: MVP (text message, speech and answer). The one-time code is sent by the send job of LLD-EPIC-CUS-01 through `ConnectorTextMessage` (it has its own retries and dead letter); `ConnectorSendPublisher` and `ConnectorSendProcessor` are for every other message job. The provider names, the sender and the data region are awaited (Q-003, Q-026): the provider adapters are written against the ports and tested with the stub adapters (TBD-Future). Contract TBD-INT02-C03 (no operation of its own; the failure record has no read operation).",
   seq_title="Sequence of a message job with a failing provider:", seq=r"""
sequenceDiagram
  participant CL as Caller (notice or certificate message)
  participant P as ConnectorSendPublisher
  participant JC as JobConsumer (PLT-02)
  participant W as ConnectorSendProcessor
  participant CC as ConnectorCallService
  participant F as ConnectorFactory
  participant O as OutsideCallClient
  participant L as ConnectorFailureLog
  CL->>P: enqueue(kind, payload)
  P-->>CL: job written with the caller's change (outbox)
  JC->>W: handle(message)
  W->>CC: call(kind, operation, payload)
  CC->>F: forTenant(kind)
  F-->>CC: adapter
  CC->>O: call (address checked, breaker, cap, time limit)
  O-->>CC: failure after its tries
  CC->>L: record(safe reason)
  CC-->>W: neutral failure
  JC->>JC: retry with longer waits, up to 3 tries
  JC->>W: onDeadLetter (alarm), QueuePort.moveToDeadLetter
""")

sl(7, "Tenant Administrator gets the default file layout and may use its own", [
 (f"{AA}/controllers/integrations/customer-import-layout.controller.ts", "CustomerImportLayoutController", "read, save", "", "BE", False, "RouteGuard, RequirePermission, IdempotencyInterceptor", ""),
 (f"{AA}/dtos/integrations/save-layout.dto.ts", "SaveLayoutDto", "schema", "10", "BE", False, "StrictValidationPipe", ""),
 (f"{I}/services/customer-file-layouts.service.ts", "CustomerFileLayouts", "defaultLayout, forTenant, save", "", "BE", False, "TenantContext", ""),
 (f"{I}/policies/layout-schema.policy.ts", "LayoutSchemaPolicy", "validate", "10", "BE", False, "ValidationFailedException", ""),
 (f"{I}/models/customer-file-layout.model.ts", "CustomerFileLayout", "(model)", "", "BE", False, "BaseModel", ""),
 (f"{I}/repositories/customer-file-layout/contract.ts", "CustomerFileLayoutRepository", "findByTenant, upsert", "", "BE", False, "", ""),
 ("migrations/YYYYMMDDHHmm_create_customer_file_layout.ts", "CreateCustomerFileLayoutMigration", "up, down", "", "BE", False, "TenantPolicyBuilder", ""),
 ("resources/customer-import/default-layout.csv", "DefaultLayoutTemplate", "read", "", "BE", False, "", ""),
], [
 ("LayoutSchemaPolicy.validate", "1 Each column has a name, a header text and a required flag. 2 **The five required fields (Customer ID, name, phone number, vehicle model, dealer) are present, the types and lengths are right and no column maps to progress, result, certificate, consent or language.** 3 Collect every broken field into ValidationFailedException; save nothing.", "ValidationFailedException"),
 ("CustomerFileLayouts.forTenant", "Return the tenant's own layout (read through the repository with the tenant filter) or the default template when none.", "CustomerFileLayoutRepository.findByTenant, DefaultLayoutTemplate.read"),
], note="Phase: later (the import). Contracts TBD-INT02-C05 and C06.")

sl(8, "Tenant Administrator sends a customer file and the import starts as a job", [
 (f"{AA}/controllers/integrations/customer-import.controller.ts", "CustomerImportController", "start", "16, 17", "BE", False, "RouteGuard, RequirePermission, IdempotencyInterceptor, RequestLimitsPolicy, RateLimitGuard", ""),
 (f"{AA}/dtos/integrations/start-customer-import.dto.ts", "StartCustomerImportDto", "schema", "", "BE", False, "StrictValidationPipe", ""),
 (f"{AA}/guards/import-switch.guard.ts", "ImportSwitchGuard", "canActivate", "", "BE", False, "FailClosedRunner", "Put on every import route; refuses with ImportOffException when the tenant's switch is off (slice 12)."),
 ("config/customer-import.ts", "CustomerImportLimits", "limits", "17", "BE", False, "SecurityConfig, RequestLimitsPolicy", "Size 5 MB, 50,000 rows, history page size, retention days: change here, not in code."),
 (f"{I}/services/customer-file-check.service.ts", "CustomerFileCheck", "check, firstRowMatches, parsePlain", "13, 24", "BE", False, "FileChecker, PlainDataReader, FileRefusedException", ""),
 (f"{I}/services/customer-file-store.service.ts", "CustomerFileStore", "put, get, expire", "08", "BE", False, "FileStore, ChecksumGuard, FileStoragePort, KeyServicePort", ""),
 (f"{I}/policies/customer-import-state.policy.ts", "CustomerImportStatePolicy", "assertAllowed", "15", "BE", False, "StatusTransitionPolicy, TransitionTable, IllegalTransitionException", ""),
 (f"{I}/services/customer-import.service.ts", "CustomerImportService", "start, markFinished, markFailed", "", "BE", False, "TransactionHelper, OutboxWriter, IdempotencyRecordRepository", "Call start(file, layout, sender) to begin an import; the upload and the daily file use the same method."),
 (f"{I}/models/customer-import.model.ts", "CustomerImport", "(model)", "", "BE", False, "BaseModel", ""),
 (f"{I}/repositories/customer-import/contract.ts", "CustomerImportRepository", "insert, findById, updateState, listForTenant", "02", "BE", False, "", ""),
 ("migrations/YYYYMMDDHHmm_create_customer_import.ts", "CreateCustomerImportMigration", "up, down", "", "BE", False, "TenantPolicyBuilder", ""),
 (f"{BW}/messages/customer-import.message.ts", "CustomerImportMessage", "(schema: tenant, import id, file ref, checksum)", "24", "BE", False, "PlainDataReader", ""),
 ("apps/scheduler-job/src/services/customer-file-expiry.service.ts", "CustomerFileExpiry", "run", "08", "BE", False, "AuditWriter", ""),
 (f"{I}/errors/import-off.exception.ts", "ImportOffException", "(409 IMPORT_OFF)", "", "BE", False, "BaseException", ""),
], [
 ("CustomerImportController.start", "1 **Refuse without the permission (RouteGuard).** 2 **The tenant comes from the token; an import id or layout id of another tenant returns the same answer as a missing one (BaseModel.forTenant).** 3 **Idempotency-Key: the same file sent twice starts one import.** 4 **RequestLimitsPolicy.assertWithin (5 MB, 50,000 rows) and the rate limit of the route.** 5 CustomerFileCheck.check, firstRowMatches. 6 CustomerImportService.start. 7 Return the import id and state running at once.", "RouteGuard.canActivate, IdempotencyInterceptor.intercept, RequestLimitsPolicy.assertWithin, CustomerFileCheck.check, CustomerImportService.start"),
 ("CustomerFileCheck.check", "1 **FileChecker.check by content (not by name): type, size, safe name, damage, row count.** 2 Refuse the whole file with FileRefusedException; no customer is changed. 3 **parsePlain: PlainDataReader.parse reads rows as plain text with a schema; no code or object type comes from the input.** 4 firstRowMatches compares the first row with the layout and lists the missing columns.", "FileChecker.check, PlainDataReader.parse, CustomerFileLayouts.forTenant"),
 ("CustomerFileStore.put", "1 **FileStore.put stores the file encrypted outside the web path and ChecksumGuard.compute keeps the checksum.** 2 Return the file reference. 3 The file is read only after a permission check (the job, with the tenant of the import). 4 expire (CustomerFileExpiry, scheduled) deletes files 30 days after the import.", "FileStore.put, ChecksumGuard.compute"),
 ("CustomerImportService.start", "1 **TransactionHelper.run: insert customer_import in state running (CustomerImportStatePolicy allows none to running only), write the queue message with OutboxWriter.add in the same transaction, IntegrationAuditRecorder.record (import start).** 2 JobStatusService.start(`customer-import`) gives the job id kept as job_ref (LLD-EPIC-PLT-02). 3 Return the id. 4 **A change of state that is not an allowed step (for example finishing twice) is refused with IllegalTransitionException and the state is unchanged.**", "TransactionHelper.run, CustomerImportRepository.insert, OutboxWriter.add, CustomerImportStatePolicy.assertAllowed, IntegrationAuditRecorder.record, JobStatusService.start (LLD-EPIC-PLT-02)"),
], note="Phase: later. Contract TBD-INT02-C07 (also used by slices 9 and 10). The stored file is kept 30 days ({blue}epic point P-10{/blue}). Direct upload is assumed; the file operations API-FIL-01 to 03 (owner US-CNT01-005) are the alternative as for the quiz import, not used here.")

sl(9, "Import job adds or updates customers row by row and never touches progress", [
 (f"{BW}/processors/customer-import.processor.ts", "CustomerImportProcessor", "handle", "", "BE", False, "PlainDataReader, MaskedLogger", ""),
 (f"{I}/services/customer-file-reader.service.ts", "CustomerFileReader", "read, verifyChecksum", "25", "BE", False, "ChecksumGuard, FileStore", ""),
 (f"{I}/policies/cell-text.policy.ts", "CellTextPolicy", "asText, stripLineBreaks", "12, 14", "BE", False, "SafeHeaderValue", "Run any cell of a file through asText before it is stored, shown or exported; a leading = + - @ stays text."),
 (f"{I}/services/customer-row-validator.service.ts", "CustomerRowValidator", "validate", "11", "BE", False, "SearchTerm", ""),
 (f"{I}/services/customer-match.service.ts", "CustomerMatchService", "matchRow", "", "BE", False, "", ""),
 (f"{I}/services/customer-import-applier.service.ts", "CustomerImportApplier", "apply, undoAll", "19", "BE", False, "TransactionHelper, AuditWriter", ""),
 (f"{I}/ports/customer-directory.port.ts", "CustomerDirectoryPort", "findByCustomerId, findByPhone, addContact, updateContact", "", "BE", False, "", "The only way the import reaches a customer; it has no method for progress, results, certificate, consent or language."),
 (f"{I}/ports/customer-directory.fakes.ts", "InMemoryCustomerDirectory", "findByCustomerId, findByPhone, addContact, updateContact, seed", "", "BE", False, "", "Stand-in until the registration epic gives the adapter."),
 (f"{I}/ports/reference-lookup.port.ts", "ReferenceLookupPort", "dealerExists, modelExists", "", "BE", False, "", ""),
 (f"{I}/ports/reference-lookup.fakes.ts", "InMemoryReferenceLookup", "dealerExists, modelExists, seed", "", "BE", False, "", ""),
 (f"{BW}/services/customer-directory.adapter.ts", "CustomerDirectoryAdapter", "findByCustomerId, findByPhone, addContact, updateContact", "", "BE", False, "", "TBD-Future wiring: implements the port over CustomerRepository (request R-5); only wiring, no rule."),
 (f"{BW}/services/reference-lookup.adapter.ts", "ReferenceLookupAdapter", "dealerExists, modelExists", "", "BE", False, "", "TBD-Future wiring: dealerExists over DealerRepository.findByCode (LLD-EPIC-TEN-02), modelExists over VehicleModelCatalogue.resolve (LLD-EPIC-CUS-03)."),
 (f"{I}/services/refused-row-masker.service.ts", "RefusedRowMasker", "mask", "09", "BE", False, "LogMasker, SensitiveFieldList", ""),
 (f"{I}/models/refused-row.model.ts", "RefusedRow", "(model)", "", "BE", False, "BaseModel", ""),
 (f"{I}/repositories/refused-row/contract.ts", "RefusedRowRepository", "addMany, pageForImport", "", "BE", False, "", ""),
 ("migrations/YYYYMMDDHHmm_create_refused_row.ts", "CreateRefusedRowMigration", "up, down", "", "BE", False, "TenantPolicyBuilder", ""),
], [
 ("CustomerImportProcessor.handle", "1 Registered with JobConsumer (LLD-EPIC-PLT-02) for the message type `customer.import`; the consumer claims the key so a message handled twice has one effect. PlainDataReader.parse the message. 2 CustomerFileReader.read (checksum first; a changed file fails the import). 3 For each row: CellTextPolicy.asText, CustomerRowValidator.validate, CustomerMatchService.matchRow; collect counts and refused rows. 4 CustomerImportApplier.apply once, with all good rows. 5 Save counts, state and the audit entry (import end). 6 **On any failure: every write is undone and the import is marked failed (CustomerImportStatePolicy).**", "CustomerFileReader.read, CellTextPolicy.asText, CustomerRowValidator.validate, CustomerMatchService.matchRow, CustomerImportApplier.apply, CustomerImportService.markFinished, CustomerImportService.markFailed"),
 ("CustomerFileReader.verifyChecksum", "1 ChecksumGuard.compute over the stored bytes. 2 **Compare with the checksum kept at upload; refuse a changed file.**", "ChecksumGuard.verify"),
 ("CustomerRowValidator.validate", "1 Phone number valid Indian mobile; Customer ID and name present and within length. 2 **Dealer and vehicle model exist and are active for the tenant (ReferenceLookupPort); never created from the file.** 3 **Values are never joined into a query text: lookups use the repository parameters only; hostile strings stay plain text.** 4 Return the row or a refusal with row number, field and reason.", "ReferenceLookupPort.dealerExists, ReferenceLookupPort.modelExists"),
 ("CustomerMatchService.matchRow", "1 Match by the tenant's Customer ID. 2 When none, match by phone number and attach the Customer ID (customer registered by phone only). 3 **Refuse a row that would join two different customers.**", "CustomerDirectoryPort.findByCustomerId, CustomerDirectoryPort.findByPhone"),
 ("CustomerImportApplier.apply", "1 **TransactionHelper.run: add the new customers and update name, phone, vehicle model and dealer of the known ones through CustomerDirectoryPort (it cannot touch progress, results, certificate, consent or language).** 2 **If any write fails the transaction is rolled back; nothing of this import remains.** 3 RefusedRowRepository.addMany (names and phones masked by RefusedRowMasker). 4 Return the counts added, updated, refused.", "TransactionHelper.run, CustomerDirectoryPort.addContact, CustomerDirectoryPort.updateContact, RefusedRowMasker.mask, RefusedRowRepository.addMany"),
 ("CellTextPolicy.asText", "Treat every cell as text: keep a leading = + - or @ as a character (no formula is made), keep markup and script as text; the value is stored and shown as text and escaped again in any later export.", "OutputEncoder (front end, when a screen shows it)"),
], note="Phase: later. A repeated file is allowed ({blue}epic point P-6: known rows count as updated with no change; no duplicate customers{/blue}). The match rule and the unknown dealer and model rule are epic points P-8 and P-9 (suggested answers used here). TBD-Future: the adapter of `CustomerDirectoryPort` (registration epic), `ReferenceLookupPort` (dealers and models).",
   seq_title="Sequence of the import job:", seq=r"""
sequenceDiagram
  participant W as CustomerImportProcessor
  participant R as CustomerFileReader
  participant V as CustomerRowValidator
  participant M as CustomerMatchService
  participant A as CustomerImportApplier
  participant D as CustomerDirectoryPort
  participant X as TransactionHelper
  W->>R: read (checksum first)
  R-->>W: rows as plain text
  loop each row
    W->>V: validate (fields, dealer, model)
    V-->>W: row or refusal
    W->>M: matchRow (Customer ID, then phone)
    M-->>W: add, update or refuse
  end
  W->>A: apply(good rows)
  A->>X: run
  X->>D: addContact or updateContact (contact fields only)
  X-->>A: commit, or roll back everything on any failure
  A-->>W: counts and refused rows
  W->>W: save counts, state, audit entry
""")

sl(10, "Daily customer file arrives by schedule and is handled like an upload", [
 (f"{I}/ports/tenant-drop-place.port.ts", "TenantDropPlacePort", "authenticateSender, listArrived, readFile, markPicked", "28", "BE", False, "", "Implemented by the file-transfer adapter when the tenant asks (TBD-Future)."),
 (f"{I}/ports/tenant-drop-place.fakes.ts", "InMemoryDropPlace", "authenticateSender, listArrived, readFile, markPicked, seed", "", "BE", False, "", ""),
 ("apps/scheduler-job/src/services/scheduled-file-pickup.service.ts", "ScheduledFilePickup", "run", "28", "BE", False, "FailClosedRunner, SecurityEventEmitter", ""),
], [
 ("ScheduledFilePickup.run", "1 For each tenant with the switch on: TenantDropPlacePort.listArrived (only the tenant's own place). 2 **authenticateSender: the sender proves who it is with a key or credential of the tenant; a place accepts writes from its own tenant's sender only.** 3 CustomerFileCheck.check, then CustomerImportService.start with the sender 'scheduled' (same checks and job as an upload). 4 markPicked. 5 **Any failure of the check refuses the file (FailClosedRunner).**", "TenantDropPlacePort.authenticateSender, TenantDropPlacePort.listArrived, CustomerFileCheck.check, CustomerImportService.start"),
], note="Phase: later, lowest priority. How the file arrives (upload or file transfer) is the epic's point P-4; {blue}suggested: start with the upload and add the drop place when the tenant asks{/blue}. The class is designed behind a port with a stand-in (TBD-Future); no contract of its own (it uses TBD-INT02-C07).")

sl(11, "Tenant Administrator reads the import result and the history", [
 (f"{AA}/controllers/integrations/customer-import-report.controller.ts", "CustomerImportReportController", "readOne, history", "03", "BE", False, "RouteGuard, RequirePermission, HolderPolicy, SortFilterWhitelist", ""),
 (f"{AA}/dtos/integrations/import-history-query.dto.ts", "ImportHistoryQueryDto", "schema", "", "BE", False, "StrictValidationPipe", ""),
 (f"{AA}/transformer/customer-import.transformer.ts", "CustomerImportTransformer", "toResult, toHistoryItem", "08", "BE", False, "ResponseMapper", ""),
 (f"{I}/constants/import-history-fields.constant.ts", "ImportHistoryFields", "names", "", "BE", False, "SortFilterWhitelist", ""),
 (f"{I}/services/customer-import-report.service.ts", "CustomerImportReport", "forImport, history", "08, 09", "BE", False, "BaseModel, TenantContext, LogMasker", ""),
], [
 ("CustomerImportReportController.readOne", "1 **Refuse when the caller is not a Tenant Administrator of the tenant (RouteGuard); an import of another tenant is the same answer as a missing one.** 2 **There is no operation to cancel or repeat an import in this epic, so none can be called; any such route would need the same permission and HolderPolicy.assertHolder.** 3 CustomerImportReport.forImport. 4 Shape through the transformer.", "RouteGuard.canActivate, HolderPolicy.assertHolder, CustomerImportReport.forImport"),
 ("CustomerImportReport.forImport", "1 Read the import (tenant filter). 2 Read the refused rows page by page (RefusedRowRepository.pageForImport). 3 **Names and phone numbers are masked by the platform rule for roles that may not see them in full; the counts and reasons are shown as stored.**", "CustomerImportRepository.findById, RefusedRowRepository.pageForImport, LogMasker.mask"),
 ("CustomerImportReport.history", "1 **Sort and filter names are checked against ImportHistoryFields (SortFilterWhitelist.assertSort); page size at most 100.** 2 Return the tenant's imports newest first, one page at a time, with the total.", "SortFilterWhitelist.assertSort, CustomerImportRepository.listForTenant"),
], note="Phase: later. Contracts TBD-INT02-C08 and C09. History kept 12 months ({blue}epic point P-10{/blue}).")

sl(12, "File import is off in the MVP and no live link to the dealer system exists", [
 (f"{I}/ports/import-switch-reader.port.ts", "ImportSwitchReaderPort", "isOn", "", "BE", False, "", "Implemented by the tenant settings of LLD-EPIC-TNT-01 (to come)."),
 (f"{I}/ports/import-switch-reader.fakes.ts", "InMemoryImportSwitch", "isOn, set", "", "BE", False, "", "Stand-in; off by default."),
 (f"{I}/services/import-switch.service.ts", "ImportSwitch", "assertOn", "", "BE", False, "TenantContext", "Called by ImportSwitchGuard (slice 8); an epic never calls it."),
], [
 ("ImportSwitch.assertOn", "1 Read the tenant's switch through ImportSwitchReaderPort (the tenant from TenantContext). 2 When off, or when the read fails (FailClosedRunner in the guard), throw ImportOffException (409). 3 No operation for a live link to the dealer system exists; none is designed.", "ImportSwitchReaderPort.isOn, ImportOffException"),
], note="Phase: MVP (import off). The story has no security criterion of its own; the guard is placed in slice 8 so that every import route carries it.")

# --- section 7a
CTRL = {
 1: ("Only the Tenant Administrator of the tenant may read or change connectors; refusal logged", 2, "ConnectorSettingsReadController", "read", ("R", "RouteGuard", "canActivate")),
 2: ("A setting, import, layout or customer of another tenant is never returned or changed", 2, "ConnectorsTenancyProbe", "crossTenantRead", ("R", "TenancyProbe", "crossTenantRead")),
 3: ("An import is read, cancelled or repeated only by a Tenant Administrator of its tenant; refusal logged", 11, "CustomerImportReportController", "readOne", ("R", "HolderPolicy", "assertHolder")),
 4: ("New rights of the administrator apply on the next request", 2, "ConnectorSettingsReadController", "listProviders", ("R", "PermissionResolver", "resolve")),
 5: ("Secrets stored encrypted with the key service, each tenant under its own path", 4, "ConnectorSecretStore", "put", ("X", "Reuse SecretsStorePort.put (LLD-EPIC-TNT-02; request R-1 adds read); key from KeyServicePort.getKey (LLD-EPIC-PLT-01)")),
 6: ("Secrets come back masked only; none in a response, log, failure record, test result or audit entry", 2, "SecretMasker", "maskOne", ("R", "ResponseMapper", "map")),
 7: ("No real provider key in the repository, images, test data or logs", 4, "ConnectorSecretScan", "run", ("R", "PipelineGates", "secretScan")),
 8: ("Customer file stored encrypted, kept 30 days; names and phone numbers masked in the report", 8, "CustomerFileStore", "put", ("R", "FileStore", "put")),
 9: ("No full phone number, name or secret in the logs of an import or connector call", 9, "RefusedRowMasker", "mask", ("R", "LogMasker", "mask")),
 10: ("Settings and layouts with a wrong type, length, format or range are refused naming the field", 3, "SaveConnectorSettingsDto", "schema", ("R", "StrictValidationPipe", "transform")),
 11: ("Hostile strings in a setting, cell or search stay plain text; no query is changed", 9, "CustomerRowValidator", "validate", ("R", "SemgrepInputRules", "noBuiltQuery")),
 12: ("A cell that starts with = + - @ or holds markup is stored and shown as text; nothing runs", 9, "CellTextPolicy", "asText", ("X", "New (epic-specific: file cells are specific to this epic)")),
 13: ("File of wrong type by content, too large, unsafe name or damaged is refused; accepted file stored outside the web path", 8, "CustomerFileCheck", "check", ("R", "FileChecker", "check")),
 14: ("Line breaks removed or encoded before a value reaches a log line or header", 9, "CellTextPolicy", "stripLineBreaks", ("R", "SafeHeaderValue", "clean")),
 15: ("An import changes state only by an allowed step", 8, "CustomerImportStatePolicy", "assertAllowed", ("R", "StatusTransitionPolicy", "assertAllowed")),
 16: ("A file, Test or save sent twice with the same key has no second effect", 8, "CustomerImportController", "start", ("R", "IdempotencyInterceptor", "intercept")),
 17: ("Size, row, page and rate limits refuse with the standard error", 8, "CustomerImportController", "start", ("R", "RequestLimitsPolicy", "assertWithin")),
 18: ("A short threat note exists with the abuse cases and their controls", 5, "ConnectorImportThreatNote", "write", ("R", "ThreatNoteTemplate", "copyFor")),
 19: ("All writes of an import (and the settings save with its secret write) are one action; a failure undoes all", 9, "CustomerImportApplier", "apply", ("R", "TransactionHelper", "run")),
 20: ("A failed check inside a connector or import guard means refuse", 1, "ConnectorFactory", "forTenant", ("R", "FailClosedRunner", "run")),
 21: ("Only addresses on the provider list or the configured allow list are called", 3, "ConnectorAddressRules", "assertAllowed", ("R", "AddressAllowList", "assertAllowed")),
 22: ("Slow or failing provider: time limit, failure handled, no provider detail returned", 6, "ConnectorCallService", "call", ("R", "OutsideCallClient", "call")),
 23: ("Retries wait longer and stop; breaker stops calls for a time; calls at once capped", 6, "ConnectorCallService", "call", ("R", "CircuitBreaker", "allow")),
 24: ("Only plain data formats with a schema are read; no code or object type from input", 8, "CustomerFileCheck", "parsePlain", ("R", "PlainDataReader", "parse")),
 25: ("Checksum of the stored file checked before import; a changed file is refused", 9, "CustomerFileReader", "verifyChecksum", ("R", "ChecksumGuard", "verify")),
 26: ("Audit entry for a connector or secret change, Test, import start or end, refused call; no secret, no customer data", 3, "IntegrationAuditRecorder", "record", ("R", "AuditWriter", "record")),
 27: ("A change or removal of a past audit entry is detected", 3, "IntegrationAuditRecorder", "record", ("R", "AuditChainVerifier", "verify")),
 28: ("A sender of the daily file proves who it is and writes only to its own tenant's place", 10, "TenantDropPlacePort", "authenticateSender", ("X", "New (TBD-Future: file transfer not decided, epic point P-4); stand-in InMemoryDropPlace")),
}
NA = {"A05": ("Settings and defaults", "Not applicable here: the epic has no security criterion on headers, error detail or debug of its own; the header set, the standard error body and the production start-up check come from the platform for every route (LLD-EPIC-PLT-01 slices 3, 11, 14), and this epic reads its limits from `config/`."),
      "A06": ("Libraries and versions", "Not applicable here: this epic has no criterion of its own for libraries; the dependency audit, the locked versions and the component list are the platform gates of LLD-EPIC-PLT-01 (slice 15). A new provider kit is added only after that review.")}
CTRL_INTRO = ("One row per control, grouped under A01 to A10. All 28 criteria of the epic are here; A05 and A06 are N/A with their reasons. The controls are mostly **reused** from the platform security LLD: the Class.method and sub-task columns are those of this epic's own class that calls or configures the platform class, and the last column names the platform class and method from the register. `New` is used for the two controls the platform does not give (12, 28); row 05 reuses the secrets store port written in LLD-EPIC-TNT-02.")
CTRL_TAIL = "The platform classes named in the last column are not redesigned here; section 3.4 lists them with their folders. The two `New` rows are in the register of section 3.5 or the requests of section 3.7."

CONTRACT_NOTE = ("No operation of this epic is in `docs/openapi` yet. The nine operations below are assumed interfaces (TBD-Future) under `/api/admin/v1`, marked internal, for the Tenant Administrator. "
                 "A story that owns a contract owns its controller and service, so the controller is written once, here. Every POST, PUT and PATCH carries an Idempotency-Key. The tenant always comes from the signed token.")
CONTRACT_MAP = {
 "TBD-INT02-C01": "ConnectorSettingsReadController.listProviders",
 "TBD-INT02-C02": "ConnectorSettingsReadController.read",
 "TBD-INT02-C03": "ConnectorSettingsSaveController.save",
 "TBD-INT02-C04": "ConnectorTestController.test",
 "TBD-INT02-C05": "CustomerImportLayoutController.read",
 "TBD-INT02-C06": "CustomerImportLayoutController.save",
 "TBD-INT02-C07": "CustomerImportController.start",
 "TBD-INT02-C08": "CustomerImportReportController.readOne",
 "TBD-INT02-C09": "CustomerImportReportController.history",
}
CONTRACT_OTHERS = [
 ("API-SET-07, API-SET-08 (message settings)", "draft, other epic", "TEN-01 / STF (message settings)", "not used", "Pattern only; not reused, not changed"),
 ("API-NET-07 (dealer import)", "draft, other epic", "dealers epic", "not used", "Pattern only for the check, report, load shape"),
 ("API-FIL-01 to API-FIL-03 (file operations)", "draft", "US-CNT01-005", "not used", "The alternative to a direct upload; platform FileStore is used underneath"),
]

NEEDS = [
 ("Customer record (find by Customer ID, update contact fields)", "Exists in LLD-EPIC-CUS-01 (CustomerRepository); two methods missing (request R-5)", "Slice 9", "Port `CustomerDirectoryPort`, adapter `CustomerDirectoryAdapter`", "InMemoryCustomerDirectory"),
 ("Dealers and vehicle models of the tenant", "Exist in LLD-EPIC-TEN-02 (DealerRepository.findByCode) and LLD-EPIC-CUS-03 (VehicleModelCatalogue.resolve)", "Slice 9", "Port `ReferenceLookupPort`, adapter `ReferenceLookupAdapter`", "InMemoryReferenceLookup"),
 ("Tenant setting for the import switch", "TBD-Future (EPIC-TNT-01; request R-6)", "Slices 8, 12", "Port `ImportSwitchReaderPort`", "InMemoryImportSwitch (off)"),
 ("Queue service, consumer, dead letter, job status", "Exist in LLD-EPIC-PLT-02 (QueuePort, JobConsumer, MessageDedupe, JobStatusService)", "Slices 6, 8, 9", "Handlers registered by message type; producers write through OutboxWriter", "Platform in-memory queue adapter"),
 ("Role to permission mapping for the Tenant Administrator", "Exists in LLD-EPIC-STF-01 (RoleCatalogue, StaffRolePermissionReader); permission names to seed (request R-4)", "All controllers", "RolePermissionReaderPort (platform)", "InMemoryRolePermissionReader"),
 ("Secrets store port", "Exists in LLD-EPIC-TNT-02; `read` missing (request R-1)", "Slice 4", "SecretsStorePort, KeyServiceSecretsStoreAdapter", "InMemorySecretsStore"),
 ("Text message port", "Exists in LLD-EPIC-CUS-01 (TextMessagePort)", "Slice 6", "ConnectorTextMessage bound to the port", "InMemoryTextMessage"),
 ("Text message provider, sender and template registration", "External, awaited (Q-003, D-09)", "Slice 6", "TextMessageProviderAdapter", "TextMessageStubAdapter"),
 ("Speech and answer ports; provider pair and data region", "Ports TBD-Future (LLD-EPIC-CUS-04, CUS-05); provider awaited (Q-026)", "Slice 6", "SpeechProviderAdapter, AnswerProviderAdapter", "Stub adapters"),
 ("Secrets service of the cloud", "External, not chosen {blue}(suggested at dependency review){/blue}", "Slice 4", "KeyServiceSecretsStoreAdapter", "InMemorySecretsStore; key-encrypted file in development"),
 ("File transfer drop place for the daily file", "Open (epic point P-4)", "Slice 10", "TenantDropPlacePort", "InMemoryDropPlace"),
 ("WhatsApp channel and loyalty connector", "TBD-Future, later phase (own channel and loyalty system are the first)", "Slice 1", "ConnectorKind lists them; choosing them is refused", "None needed"),
]
OTHERS_NEED = ("The code sign-in epic (EPIC-CUS-01) sends through `ConnectorTextMessage` (its `TextMessagePort`, slice 6); the assistant epics (EPIC-CUS-04, EPIC-CUS-05) call `ConnectorFactory.forTenant` (slice 1); any message job calls `ConnectorSendPublisher.enqueue` (slice 6). "
               "The keys and webhooks epic (EPIC-INT-01) cites `IntegrationAuditRecorder` (slice 3) and the adapter of the secrets store (slice 4). "
               "The tenant settings epic (EPIC-TNT-01) supplies the import switch. The registration epic supplies the adapter of `CustomerDirectoryPort`. "
               "Order: this epic before the keys and webhooks epic; slices 1 to 6 before the code sign-in is tested against a real provider.")
RISKS = [
 ("Provider names, sender and data region are not decided (Q-003, Q-026)", "The adapters cannot be tested with real services", "Adapters are written against the port and tested with the stub adapters; the real adapter is a new file when the provider is known"),
 ("A secret leaks through a log or an error message", "A tenant's provider account is misused", "SecretMasker in every path; ConnectorSecretScan; the masked-answer tests of slice 2"),
 ("A bad file overwrites customer data", "Wrong names or phones", "Row checks, the port that cannot touch progress, one transaction with rollback, the checksum"),
 ("The customer record owner (registration epic) names its methods differently", "Adapter work moves", "`CustomerDirectoryPort` is ours and small (four methods); the owner writes the adapter"),
 ("Retries without a stored key send a message twice", "A customer gets two codes", "The send key is the provider's idempotency key; success is marked done in the outbox entry"),
]
BUILD = [
 ("1", "Library, enums, registry, factory, exceptions, config", "1", "platform guards and outbox (PLT-01 slices 1, 5, 6)"),
 ("2", "Secrets store port, stand-in, path, connector secret store, masker, audit recorder", "4, 2 (masker), 3 (audit)", "step 1"),
 ("3", "Settings: migration, repository, reader, writer, controllers, DTOs", "2, 3", "step 2"),
 ("4", "Provider adapters and stubs, call service, failure log, send publisher and processor", "6", "steps 1 to 3"),
 ("5", "Test of a connection and the threat note", "5", "steps 3 and 4"),
 ("6", "Layouts, then upload, state policy, file store, import service", "7, 8, 12", "step 3"),
 ("7", "Import job, match, applier, ports, refused rows", "9", "step 6"),
 ("8", "Result and history", "11", "step 7"),
 ("9", "Daily file by schedule", "10", "step 6; the tenant's choice (later)"),
]
BUILD_NOTE = "The tenancy probe entries (slice 2) and the secret scan (slice 4) are written at step 3 and run in every later build. Slices 7 to 11 are later phase and wait; slices 1 to 6 and 12 are the MVP."
STATIC_COUNT = "3 (secret scan with the connector patterns, threat note, the structure check for the new library)"
E2E = "0 here; the code sign-in journey of EPIC-CUS-01 exercises the connector through its own test"
JOURNEYS = "none counted here; the sign-in journey (one-time code through the connector) and the customer registration journey take part"
TEST_NOTE = "The dedicated OWASP (O), negative-case (N) and performance (F) suites are listed by name once their skills exist: {blue}O: the 28 criteria; N: one per refusal row of the steps tables (file refused, provider not allowed, import off, repeated key); F: the 50,000-row file within 15 minutes{/blue}."

POINTS = [
 ("L-1", "The stories name five libraries (`connectors`, `customer-import`, `files`, `platform`, `api-contract`); the structure document has none of them and plans `integrations` for module M010", "One library `integrations` in the domain layer; add it to `structure.config.json` (sub-task ST-INT02-001-IN-01)"),
 ("L-2", "The secrets store port is written in LLD-EPIC-TNT-02 with put, has and remove only", "Add `read` (request R-1); the adapter on the key service is slice 4 here"),
 ("L-3", "The speech, answer and text-message ports belong to the epics that use them, not to this epic", "Cited from LLD-EPIC-CUS-01 (written), CUS-04 and CUS-05 (to come); the adapters here follow their method lists"),
 ("L-4", "The one-time code is sent by the send job of LLD-EPIC-CUS-01; the generic connector job here must not duplicate it", "`ConnectorTextMessage` serves that job; `ConnectorSendProcessor` serves other message jobs only"),
 ("L-5", "Limits and numbers (10 seconds, 3 tries, 5 MB, 50,000 rows, 30 days, 12 months)", "Read from `config/connectors.ts` and `config/customer-import.ts`; values are the suggested ones of the epic"),
 ("L-6", "Two kinds of work in one epic (connectors MVP, import later phase)", "Slices 1 to 6 and 12 are built first; slices 7 to 11 wait; the build order of section 9 keeps them apart"),
 ("L-7", "Who may set up connectors: the Tenant Administrator only, or also the Platform Administrator (epic point P-3)", "Tenant Administrator in this LLD; adding the Platform Administrator is a permission change, not a code change"),
 ("L-8", "Admin screens for these operations", "Phase 2: front-end slices are added in a later version of this LLD; none exist now"),
]
