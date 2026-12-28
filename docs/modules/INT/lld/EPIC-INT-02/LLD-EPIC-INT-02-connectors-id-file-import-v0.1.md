# LLD · EPIC-INT-02 Connector framework and customer ID file import

**Version 0.1** · 29 Dec 2026 · Draft for review · Pass 1 (design only; pseudo-code comes after acceptance)  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose, scope, status

This is the Low-Level Design of **EPIC-INT-02**. It designs (1) the **connector framework**: one standard connector per kind (text message, speech and answer; WhatsApp and loyalty later), the tenant's choice of provider, its settings and secrets, the connection test, and the failure handling that keeps the programme running; and (2) the **customer ID file import** (later phase): file layouts, the upload that starts a job, the job that adds or updates customers row by row and never touches progress, the daily file by schedule, the result and history, and the MVP switch that keeps the import off. Controls that exist in the platform security LLD (guards, validation, audit, outside-call client, file checks, outbox) are **reused by name** and never redesigned. The conversation chat is a separate code base; this epic gives it nothing except the platform-side ports and adapters.

| Item | Value |
|---|---|
| Stories | 12 (US-INT02-001 to 012); all back end; 001 to 006 are the connector framework (the text message and the speech and answer connectors are MVP), 007 to 011 are the customer file import (later phase), 012 keeps the import off in the MVP |
| Epic criteria | 28 security criteria (AC-SEC-INT02-X-01 to 28), all placed in section 7a and in a slice; 2 catalogue codes (A05, A06) have no criterion in this epic and are shown as N/A with their reason |
| Contracts | 9 assumed interfaces, all TBD-Future (none is in the contract files yet); owned here, see section 7 |
| Screens | None. This epic is back end only; there is no front-end slice |
| Sources read | The epic and its 12 stories; the platform security LLD (reuse register and section 7a); the project structure document v0.6 (rules B2 to B19, T1 to T6); the back-end starter (libs, apps, config, migrations); the HLD (section 13 outside services, I04 customer file); the contract register (API-SET-07, API-SET-08, API-NET-07, API-FIL-01 to 03 as patterns) |
| Status | Draft v0.1 for review |

**Documents that do not exist yet.** There is **no coding and documentation standard** and **no foundation data model** in this project (those pipeline steps were deferred). So: (1) the limits of this LLD are taken from the skill, **250 lines per class and 30 lines per method**; (2) the trace tags and class block rules are those of the skill; (3) the data this epic needs is listed in the short table of section 5, marked {blue}Suggested - to confirm{/blue}, and moves into the foundation data model when that step is done.

**Paths.** Back-end paths start at `source-code/backend`, front-end paths at `source-code/frontend` (not used here), documents at `docs/` of the repository root. Path words in tables are written from `backend/` (for example `libs/integrations/src/...`).

## 2. Approach in plain words

- **Reuse first.** Every guard, the validation pipe, idempotency, audit, outside-call client, file checks, transaction helper and outbox come from the platform security LLD (section 3.4). This epic writes only what is specific to connectors and the customer file.
- **One new library, `integrations`.** The structure document plans a domain library `integrations` for module M010 and says a new FRD module gets a new library (rule B14). The stories name `libs/connectors`, `libs/customer-import`, `libs/files` and `libs/platform`; all of it goes in `libs/integrations` (point L-1).
- **Ports and adapters (T3).** The standard port of each kind sits in the technical library of that kind (`messaging`, `speech`, `language-model`); the provider adapters sit there too. The domain library holds the registry, the factory that reads the tenant's choice, the settings and the secrets.
- **Thin controllers, small classes.** One controller per operation group in `apps/admin-api/src/controllers/integrations/` (rule B15); a service does the work; a repository is the only code that touches the database (B5).
- **Secrets never travel.** A secret goes from the save call to the secrets store and nowhere else; the database keeps a reference; every answer, log line, failure record and audit entry is masked (slice 2 and 4).
- **The import never touches progress.** The import writes through `CustomerDirectoryPort`, which has no method that can change progress, results, certificate, consent or language. The rule is in the shape of the port, not only in a check.
- **Slow work is a job (B16).** A customer file is checked at upload, stored encrypted with a checksum and queued; the worker reads, validates, matches and writes in one transaction.
- **Assume, never block.** Owners are reached through a named port with a stand-in used as a test double (section 3.6 names the owner LLD and sub-task); only the answer-engine port and the import switch have no owner yet (TBD-Future).
- **Wording.** This is the secure coding baseline; nothing here claims a standard or certificate.

## 3. Reuse and change register

### 3.1 What exists in the source today

| Item | What is there | Action | Why |
|---|---|---|---|
| backend/libs/messaging, libs/speech, libs/language-model | Each has only `src/index.ts` and `src/module.ts` (empty) | Keep, extend | Adapters of the providers are added in `adapters/`; the ports are cited from the epics that own them (section 3.6) |
| backend/libs/infrastructure | Empty module in the technical layer; the LLD of the limits epic adds `SecretsStorePort` and its stand-in | Extend | One adapter of that port on the key service and the method `read` (request R-1, section 3.7) |
| backend/libs/integrations | Does not exist (the structure document plans it: part 3.3, rule B14) | Add (new library) | Business knowledge of module M010: connectors, settings, secrets, customer file import. Listed in `structure.config.json`, domain layer (point L-1) |
| backend/structure.config.json | Layers list the nine domain libraries; no `integrations` | Extend | Add `integrations` to the domain layer (sub-task ST-INT02-001-IN-01) |
| backend/apps/admin-api | `main.ts`, `module.ts`, folders with `.gitkeep` | Keep, extend | New `controllers/integrations/`, `dtos/integrations/`, `transformer/` files, one guard (`ImportSwitchGuard`) |
| backend/apps/background-worker | `main.ts`, `module.ts`, `services/.gitkeep` | Keep, extend | New `processors/` and `messages/` folders (rule B11): connector send job, customer import job |
| backend/apps/scheduler-job | `main.ts`, `module.ts`, `services/.gitkeep` | Keep, extend | Expiry of stored customer files; pick-up of the daily file (later) |
| backend/config/ | Only `.gitkeep` | Extend | New `connectors.ts` (provider list and the call limits) and `customer-import.ts` (size, rows, retention); both read through `ConfigService` (B12) |
| backend/migrations/ | Only `.gitkeep` | Extend | Six migrations of this epic (section 5) |
| backend/resources/ | Only `.gitkeep` | Extend | `customer-import/default-layout.csv`, the default template |
| backend/tests/api, tests/tenancy | Only `.gitkeep` | Extend | API tests, the tenancy probe entries, the secret scan |
| docs/foundation/threat-notes/ | Folder named by the platform LLD (template) | Extend | One short threat note for the connector and import flows (criterion 18) |
| frontend/ | Starter shell | Keep, untouched | No screen in this epic; admin screens are phase 2 |
| backend/src (sample Nest app), backend/services/ | Generator sample; folder for another code base | Keep, outside this epic | The conversation chat is a separate code base (B18); this epic adds only platform-side adapters |

### 3.2 Platform and domain

**Platform** (needed by every tenant and by other epics): the connector registry and factory, the provider adapters, the secrets store port, the failure log, the audit recorder. **Domain, specific to the programme**: the customer file layouts, the import service and job, the match rule and the refused-row report. No business rule of the customer or administrator modules is written here; the customer record itself is owned by the registration epic and is reached through a port.

### 3.3 Story hint and class name

The stories name classes in their hints. Where this LLD uses another name or folder, the table says why. Nothing else changes.

| Story hint | Class in this LLD | Reason |
|---|---|---|
| ConnectorRegistry and ConnectorFactory (libs/connectors) | Same names in `libs/integrations` | One library for module M010 (rule B14, structure part 3); `libs/connectors` is not a structure library (point L-1) |
| TenantConnectorSettings (libs/connectors) | TenantConnectorSettingsReader (slice 2) and TenantConnectorSettingsWriter (slice 3) | One class would read and write; the stories split read and save, and each class stays small |
| ConnectorSecretStore (libs/connectors) | ConnectorSecretStore in `libs/integrations`; it calls SecretsStorePort of LLD-EPIC-TNT-02 (not redesigned here) | The port is owned by the limits epic LLD, which was written first (request R-1 adds `read`) |
| ConnectorTestService, ConnectorFailureLog (libs/connectors) | Same names | No change |
| TextMessageAdapter and SpeechAnswerAdapters (libs/messaging, libs/speech, libs/language-model) | TextMessageProviderAdapter and TextMessageStubAdapter; SpeechProviderAdapter and SpeechStubAdapter; AnswerProviderAdapter and AnswerStubAdapter | One adapter per provider (T3); the provider names are awaited (Q-003, Q-026) so the stub adapters are real classes, not placeholders |
| CustomerFileLayouts, CustomerFileCheck, CustomerImportReport (libs/customer-import) | Same names in `libs/integrations` | Same library decision |
| CustomerFileCheck (libs/customer-import, libs/files) | CustomerFileCheck (checks) and CustomerFileStore (storage) | Rule B17: storage plumbing is `libs/infrastructure` (FileStore, platform); the epic adds only the tenant file rules on top |
| CustomerImportJob (apps/background-worker) | CustomerImportProcessor (the job runner) with CustomerImportApplier, CustomerMatchService, CustomerRowValidator in `libs/integrations` | Rule B11: runners of jobs are processors; the rules stay in the library |
| CustomerImportJob for the daily file (apps/background-worker) | ScheduledFilePickup (apps/scheduler-job), which starts the same import | A timed job belongs to the scheduler app (B11) |
| CustomerFileCheck as the import switch (US-INT02-012) | ImportSwitchGuard (admin-api) and ImportSwitch (library) | A switch is a guard on the route, not a file check |
| libs/platform (tenant limits) | No class here; TenantLimitPort is not needed by this epic | Tenant limits are used by the keys epic only |

### 3.4 Platform classes reused (from LLD-EPIC-PLT-01)

Nothing below is redesigned. Names, folders and methods are those of the section 3 register of the platform security LLD; this epic only calls them or configures them.

| Platform class | Folder | Methods | Called by (this epic) |
|---|---|---|---|
| AddressAllowList | `backend/libs/messaging/src/policies/` | assertAllowed | ConnectorAddressRules |
| AuditChainVerifier | `backend/libs/audit/src/services/` | verify, verifyOnRead | IntegrationAuditRecorder |
| AuditContextBuilder | `backend/libs/audit/src/services/` | fromRequest | IntegrationAuditRecorder |
| AuditWriter | `backend/libs/audit/src/services/` | record, recordRefusal | CustomerFileExpiry, CustomerImportApplier, IntegrationAuditRecorder |
| BaseException | `backend/libs/common/src/errors/` | toBody | ConnectorNotAvailableException, ConnectorNotSetUpException, ImportOffException, ProviderNotAllowedException |
| BaseModel | `backend/libs/database/src/models/` | forTenant, $beforeInsert | ConnectorFailure, CustomerFileLayout, CustomerImport, CustomerImportReport, RefusedRow, TenantConnectorSetting, TenantConnectorSettingsReader |
| ChecksumGuard | `backend/libs/infrastructure/src/services/` | compute, verify | CustomerFileReader, CustomerFileStore |
| CircuitBreaker | `backend/libs/messaging/src/services/` | allow, recordSuccess, recordFailure | ConnectorCallService |
| ConcurrencyCap | `backend/libs/messaging/src/services/` | acquire, release | ConnectorCallService |
| FailClosedRunner | `backend/libs/security/src/services/` | run | ConnectorFactory, ImportSwitchGuard, ScheduledFilePickup |
| FileChecker | `backend/libs/infrastructure/src/services/` | check | CustomerFileCheck |
| FileRefusedException | `backend/libs/infrastructure/src/errors/` | (422 or 409) | CustomerFileCheck |
| FileStoragePort | `backend/libs/infrastructure/src/ports/` | put, get, remove | CustomerFileStore |
| FileStore | `backend/libs/infrastructure/src/services/` | put, get | CustomerFileReader, CustomerFileStore |
| HolderPolicy | `backend/libs/security/src/policies/` | assertHolder | CustomerImportReportController |
| IdempotencyInterceptor | `backend/libs/core/src/interceptors/` | intercept | ConnectorSettingsSaveController, ConnectorTestController, CustomerImportController, CustomerImportLayoutController |
| IdempotencyRecordRepository | `backend/libs/core/src/repositories/idempotency-record/` | find, save, purgeOlderThan | CustomerImportService |
| IllegalTransitionException | `backend/libs/core/src/errors/` | (409) | CustomerImportStatePolicy |
| KeyServicePort | `backend/libs/infrastructure/src/ports/` | getKey, currentKeyId | CustomerFileStore, KeyServiceSecretsStoreAdapter |
| LogMasker | `backend/libs/common/src/services/` | mask, maskLine | CustomerImportReport, RefusedRowMasker, SecretMasker |
| MaskedLogger | `backend/libs/observability/src/services/` | log, warn, error | ConnectorCallService, ConnectorFailureLog, ConnectorSecretScan, CustomerImportProcessor |
| NoStoreInterceptor | `backend/libs/security/src/interceptors/` | intercept | ConnectorSettingsReadController |
| OutboxWriter | `backend/libs/database/src/services/` | add | ConnectorSendPublisher, CustomerImportService |
| OutsideAddresses | `backend/config/` | (constant) | ConnectorAddressRules, ConnectorCatalogConfig |
| OutsideCallClient | `backend/libs/messaging/src/services/` | call | AnswerProviderAdapter, ConnectorCallService, ConnectorTestService, SpeechProviderAdapter, TextMessageProviderAdapter |
| OutsideCallFailedException | `backend/libs/messaging/src/errors/` | (standard error) | ConnectorCallService |
| PermissionResolver | `backend/libs/security/src/services/` | resolve, has | ConnectorSettingsReadController |
| PipelineGates | `(named in section 7a of the platform LLD)` | branchRules | ConnectorSecretScan |
| PlainDataReader | `backend/libs/core/src/services/` | parse | ConnectorSendMessage, CustomerFileCheck, CustomerImportMessage, CustomerImportProcessor |
| RateLimitGuard | `backend/libs/security/src/guards/` | canActivate | ConnectorTestController, CustomerImportController |
| RateLimiter | `backend/libs/security/src/services/` | hit, peek | ConnectorTestLimit |
| RequestLimitsPolicy | `backend/libs/security/src/policies/` | assertWithin | CustomerImportController, CustomerImportLimits |
| RequirePermission | `backend/libs/security/src/decorators/` | forRoute | ConnectorSettingsReadController, ConnectorSettingsSaveController, ConnectorTestController, CustomerImportController, CustomerImportLayoutController, CustomerImportReportController |
| ResponseMapper | `backend/libs/core/src/services/` | map | ConnectorSettingsTransformer, CustomerImportTransformer |
| RetryPolicy | `backend/libs/messaging/src/policies/` | nextDelay, canRetry | ConnectorCallService |
| RouteGuard | `backend/libs/security/src/guards/` | canActivate, readCaller | ConnectorSettingsReadController, ConnectorSettingsSaveController, ConnectorTestController, CustomerImportController, CustomerImportLayoutController, CustomerImportReportController |
| SafeHeaderValue | `backend/libs/common/src/services/` | clean | CellTextPolicy, ConnectorSettingsSchema |
| SearchTerm | `backend/libs/database/src/utils/` | toLikePattern | CustomerRowValidator |
| SecurityConfig | `backend/config/` | lockout, session, cookie, limits, retry | ConnectorCatalogConfig, CustomerImportLimits |
| SecurityEventEmitter | `backend/libs/observability/src/services/` | emit | ConnectorFailureLog, ConnectorSendProcessor, IntegrationAuditRecorder, ScheduledFilePickup |
| SensitiveFieldList | `backend/libs/common/src/constants/` | (constant) | RefusedRowMasker, SecretMasker |
| SortFilterWhitelist | `backend/libs/core/src/services/` | assertSort, assertFilter | CustomerImportReportController, ImportHistoryFields |
| StatusTransitionPolicy | `backend/libs/core/src/policies/` | assertAllowed | CustomerImportStatePolicy |
| StrictValidationPipe | `backend/libs/core/src/pipes/` | transform | ConnectorSettingsSaveController, ImportHistoryQueryDto, SaveConnectorSettingsDto, SaveLayoutDto, StartCustomerImportDto, TestConnectorDto |
| TenancyProbe | `backend/tests/tenancy/` | crossTenantRead, crossTenantWrite | ConnectorsTenancyProbe |
| TenantContext | `backend/libs/database/src/` | run, current, requireTenant | ConnectorFactory, ConnectorSecretStore, CustomerFileLayouts, CustomerImportReport, ImportSwitch, TenantConnectorSettingsReader, TenantConnectorSettingsWriter, TenantSecretPath |
| TenantPolicyBuilder | `backend/libs/database/src/utils/` | apply | CreateConnectorFailureMigration, CreateCustomerFileLayoutMigration, CreateCustomerImportMigration, CreateRefusedRowMigration, CreateTenantConnectorSettingMigration |
| ThreatNoteTemplate | `docs/foundation/threat-notes/` | (document) | ConnectorImportThreatNote |
| TransactionHelper | `backend/libs/database/src/services/` | run, afterCommit | ConnectorSendPublisher, ConnectorTestService, CustomerImportApplier, CustomerImportService, TenantConnectorSettingsWriter |
| TransitionTable | `backend/libs/core/src/interfaces/` | (interface) | CustomerImportStatePolicy |
| ValidationFailedException | `backend/libs/core/src/errors/` | (422, fields) | ConnectorSettingsSchema, LayoutSchemaPolicy, SaveConnectorSettingsDto |

### 3.5 Classes of this epic that other epics call (reuse register of this epic)

| Class | Folder | Methods | How an epic uses it | Action | Sub-task |
|---|---|---|---|---|---|
| ConnectorCatalogConfig | `config/` | list, limits | Add a provider by adding a line (key, label, kind, address, own allowed); a provider added here is chosen by a setting, with no release. | epic-specific | ST-INT02-001-BE-02 |
| ProviderAdapter | `libs/integrations/src/interfaces/` | check | Every provider adapter implements check(); it returns pass or fail with a safe reason. | epic-specific | ST-INT02-001-BE-04 |
| ConnectorRegistry | `libs/integrations/src/services/` | kinds, providersFor, isAvailable | Ask which kinds and providers exist; WhatsApp and loyalty answer available false in the MVP. | epic-specific | ST-INT02-001-BE-05 |
| ConnectorFactory | `libs/integrations/src/services/` | forTenant, notSetUp | Call forTenant(kind) each time a service is needed; it returns the adapter behind the standard port or throws ConnectorNotSetUpException. Never keep the adapter beyond the call. | epic-specific | ST-INT02-001-BE-06 |
| TenantConnectorSettingRepository | `libs/integrations/src/repositories/tenant-connector-setting/` | findByTenant, findByKind, upsert | Not used by an epic; the factory and the services call it. | epic-specific | ST-INT02-002-BE-03 |
| IntegrationPermissions | `libs/integrations/src/constants/` | names | The permission names (`connectors.manage`, `imports.manage`) the staff epic seeds for the Tenant Administrator (request R-4). | epic-specific | ST-INT02-002-BE-04 |
| SecretMasker | `libs/integrations/src/services/` | maskAll, maskOne | Pass any connector value through maskOne before it reaches an answer, log, failure record or audit entry. | epic-specific | ST-INT02-002-BE-06 |
| ConnectorAddressRules | `libs/integrations/src/policies/` | assertAllowed | Call assertAllowed(address) for any address that comes from a tenant setting before it is saved or called. | epic-specific | ST-INT02-003-BE-04 |
| IntegrationAuditRecorder | `libs/integrations/src/services/` | record | Call record(kind, what, result) for a change, a test, an import start or end, a refused call; the secret and any personal value are removed first (request R-2). | epic-specific | ST-INT02-003-BE-06 |
| KeyServiceSecretsStoreAdapter | `libs/infrastructure/src/adapters/` | put, has, read, remove | Adapter of SecretsStorePort on the key service (request R-1); an epic never calls it, it is bound in the module. | add to platform | ST-INT02-004-BE-01 |
| ConnectorSecretStore | `libs/integrations/src/services/` | put, read, referenceFor, remove | Call put when a secret is saved and read only inside an adapter call; never return what read gives. | epic-specific | ST-INT02-004-BE-03 |
| TextMessageStubAdapter | `libs/messaging/src/adapters/` | send, isConfigured, check | Stand-in provider for tests and development; always answers pass. | epic-specific | ST-INT02-006-BE-02 |
| ConnectorCallService | `libs/integrations/src/services/` | call | Call call(kind, operation, payload) for any use of a provider; failure is neutral; breaker, cap and retries are those of the platform client. | epic-specific | ST-INT02-006-BE-07 |
| ConnectorTextMessage | `libs/integrations/src/services/` | isConfigured, send | Bound to TextMessagePort in the module: the send job of the code sign-in (LLD-EPIC-CUS-01) sends through it without knowing the provider. | epic-specific | ST-INT02-006-BE-08 |
| ConnectorSendPublisher | `libs/integrations/src/services/` | enqueue | Call enqueue(kind, payload) to send any other message as a job (notices, certificate message); written in the caller's transaction. | epic-specific | ST-INT02-006-BE-09 |
| ImportSwitchGuard | `apps/admin-api/src/guards/` | canActivate | Put on every import route; refuses with ImportOffException when the tenant's switch is off (slice 12). | epic-specific | ST-INT02-008-BE-03 |
| CustomerImportLimits | `config/` | limits | Size 5 MB, 50,000 rows, history page size, retention days: change here, not in code. | epic-specific | ST-INT02-008-BE-04 |
| CustomerImportService | `libs/integrations/src/services/` | start, markFinished, markFailed | Call start(file, layout, sender) to begin an import; the upload and the daily file use the same method. | epic-specific | ST-INT02-008-BE-08 |
| CellTextPolicy | `libs/integrations/src/policies/` | asText, stripLineBreaks | Run any cell of a file through asText before it is stored, shown or exported; a leading = + - @ stays text. | epic-specific | ST-INT02-009-BE-03 |
| CustomerDirectoryPort | `libs/integrations/src/ports/` | findByCustomerId, findByPhone, addContact, updateContact | The only way the import reaches a customer; it has no method for progress, results, certificate, consent or language. | epic-specific | ST-INT02-009-BE-07 |
| InMemoryCustomerDirectory | `libs/integrations/src/ports/` | findByCustomerId, findByPhone, addContact, updateContact, seed | Stand-in until the registration epic gives the adapter. | epic-specific | ST-INT02-009-BE-08 |
| CustomerDirectoryAdapter | `apps/background-worker/src/services/` | findByCustomerId, findByPhone, addContact, updateContact | TBD-Future wiring: implements the port over CustomerRepository (request R-5); only wiring, no rule. | epic-specific | ST-INT02-009-BE-11 |
| ReferenceLookupAdapter | `apps/background-worker/src/services/` | dealerExists, modelExists | TBD-Future wiring: dealerExists over DealerRepository.findByCode (LLD-EPIC-TEN-02), modelExists over VehicleModelCatalogue.resolve (LLD-EPIC-CUS-03). | epic-specific | ST-INT02-009-BE-12 |
| TenantDropPlacePort | `libs/integrations/src/ports/` | authenticateSender, listArrived, readFile, markPicked | Implemented by the file-transfer adapter when the tenant asks (TBD-Future). | epic-specific | ST-INT02-010-BE-01 |
| ImportSwitchReaderPort | `libs/integrations/src/ports/` | isOn | Implemented by the tenant settings; LLD-EPIC-TNT-01 (written) has no import switch, so the wiring stays TBD-Future (see section 3.6). | epic-specific | ST-INT02-012-BE-01 |
| InMemoryImportSwitch | `libs/integrations/src/ports/` | isOn, set | Stand-in; off by default. | epic-specific | ST-INT02-012-BE-02 |
| ImportSwitch | `libs/integrations/src/services/` | assertOn | Called by ImportSwitchGuard (slice 8); an epic never calls it. | epic-specific | ST-INT02-012-BE-03 |

### 3.6 Classes cited from other epics (not designed here)

| Class | Owner (LLD) | Used by | Stand-in until the owner LLD exists |
|---|---|---|---|
| SecretsStorePort (put, has, remove), InMemorySecretsStore | LLD-EPIC-TNT-02 (ST-TNT02-002-BE-10, -11) | ConnectorSecretStore, KeyServiceSecretsStoreAdapter | InMemorySecretsStore (theirs). The port has no `read`: request R-1 |
| TextMessagePort (isConfigured, send) and InMemoryTextMessage | LLD-EPIC-CUS-01 (ST-CUS01-011-BE-02) | TextMessageProviderAdapter, TextMessageStubAdapter, ConnectorTextMessage (they implement it) | InMemoryTextMessage (theirs) |
| CustomerRepository (findByMobileHash, insert, findById, setLanguage) of the customer record | LLD-EPIC-CUS-01 (ST-CUS01-003-BE-12) | CustomerDirectoryAdapter (wiring only) | InMemoryCustomerDirectory (ours, slice 9). The repository has no update of contact fields and no find by Customer ID: request R-5 |
| DealerRepository (findByCode) of the dealers library | LLD-EPIC-TEN-02 (ST-TEN02-001-BE-04) | ReferenceLookupAdapter (wiring only) | InMemoryReferenceLookup (ours, slice 9) |
| VehicleModelCatalogue (resolve) | LLD-EPIC-CUS-03 (ST-CUS03-005-BE-05) | ReferenceLookupAdapter (wiring only) | InMemoryReferenceLookup |
| JobConsumer (handler registered by message type), MessageEnvelope, MessageDedupe.claim, QueuePort.moveToDeadLetter, JobStatusService | LLD-EPIC-PLT-02 (ST-PLT02-008-BE-01 to 14) | ConnectorSendProcessor, CustomerImportProcessor, CustomerImportService | The platform outbox and the in-memory queue adapter of that LLD |
| SpeechPort (toText, toSpeech) and SpeechAdapter | LLD-EPIC-CUS-05 (ST-CUS05-003-BE-01, ST-CUS05-003-BE-02); the outside call is made by SpeechCallRunner of LLD-EPIC-CUS-04 | SpeechProviderAdapter, SpeechStubAdapter (they implement it) | Stub adapter (test double); the adapter methods of this epic must map to toText and toSpeech |
| LanguageModelPort (answer engine and fallback) | LLD-EPIC-CUS-05 (written) has no LanguageModelPort: its door is `ConversationPort.ask` (ST-CUS05-005-BE-01) and the answer engine is the separate chat code base; the port stays TBD-Future | AnswerProviderAdapter, AnswerStubAdapter (they implement it) | Stub adapter |
| RoleCatalogue and StaffRolePermissionReader (permissions of the Tenant Administrator as data) | LLD-EPIC-STF-01 (ST-STF01-009-BE-01) | all controllers (through RouteGuard) | InMemoryRolePermissionReader (platform). Request R-4: the permission names are seeded there |
| Tenant setting that holds the import switch | Not in LLD-EPIC-TNT-01 (written) nor in the settings reader of LLD-EPIC-TEN-01 (TenantSettingsReader, ST-TEN01-001-BE-07); no owner yet, TBD-Future | ImportSwitch (through ImportSwitchReaderPort) | InMemoryImportSwitch, off by default (slice 12) |
| Callers of the connectors: code sign-in (CUS-01), the assistant window (CUS-04, CUS-05) | LLD-EPIC-CUS-01, LLD-EPIC-CUS-04, LLD-EPIC-CUS-05 | ConnectorTextMessage, ConnectorFactory (they call these) | Tests call the factory directly |

### 3.7 Requests to the platform (class missing or to extend)

The owner of the platform security LLD decides once whether the register grows. Until then the epic carries the class as written below.

| Request | Why | Suggested home | Written here as |
|---|---|---|---|
| R-1 SecretsStorePort.read(path) and an adapter of the port on the key service | LLD-EPIC-TNT-02 defines put, has and remove and says the key is never read back; a provider call must read the secret inside the adapter (criteria 05, 06). Also the adapter itself is asked for there but has no class | Owner of LLD-EPIC-TNT-02 adds `read`; the adapter `KeyServiceSecretsStoreAdapter` is written in slice 4 of this LLD and moves to the platform if accepted | Slice 4 (the adapter row); the port is cited, not copied |
| R-2 IntegrationAuditRecorder (record) as a thin wrapper of AuditWriter.record | Every connector and import change needs the same audit shape with the secret and the personal value removed first | Stays in `libs/integrations` (epic-specific); promote only if another epic needs the wrapper | IntegrationAuditRecorder in slice 3 |
| R-3 Threat note for the connector and import flows | ThreatNoteTemplate is in the platform register; the note itself is a document | `docs/foundation/threat-notes/` | ConnectorImportThreatNote in slice 5 (kind IN) |
| R-4 Permission names `connectors.manage` and `imports.manage` in the role rows | RouteGuard reads a permission name; the roles are data in `staff_role` (LLD-EPIC-STF-01), changed by a migration | Seed rows of LLD-EPIC-STF-01 | `IntegrationPermissions` constant in slice 2 |
| R-5 CustomerRepository: `findByCustomerId` and `updateContact` (name, phone, vehicle model, dealer only) | The import must find a customer by the tenant's Customer ID and change contact fields; the repository has neither and must never offer a way to change progress through the same method | LLD-EPIC-CUS-01 (the owner), or a second small repository on the same table | `CustomerDirectoryPort` (ours) hides the choice; adapter in slice 9 |
| R-6 Home of the import switch | The story says tenant settings of EPIC-TNT-01; the settings reader of EPIC-TEN-01 has no such value | Owner decision (TNT-01 or TEN-01) | `ImportSwitchReaderPort` with a stand-in, off by default (slice 12) |

## 3a. Libraries from the HLD

Added in sprint S20.1 (HLD v3; `docs/foundation/stack-map.json`; check: `check_stack.py`). A library here is not hand-made and not swapped without the owner's decision.

| Concern | Library | How this epic uses it |
|---|---|---|
| Data access | `objection` 3 on `knex` 3, `pg` | Models extend the ORM base model; a repository keeps its contract and its `database.ts` uses Knex. No hand-written SQL interface, no Prisma |
| Request checks | `class-validator`, `class-transformer` | DTOs; unknown fields refused |
| API description | `@nestjs/swagger` | Controllers and DTOs; the contract file stays the source |

**Database items.** Tables of section 5: `tenant_connector_setting`, `connector_failure`, `customer_file_layout`, `customer_import`, `refused_row`. For each table this epic owns: a Knex migration with a timestamp name (up and down), a row-level policy through `TenantPolicyBuilder` when the table holds tenant data, an ObjectionJS model, a repository on Knex behind its contract, wiring at run time, and an integration test on PostgreSQL run as the application role (not superuser, not table owner).

## 4. Architecture

### 4.1 Back-end layers and classes

```mermaid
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
```

An arrow means "may import". `integrations` sits in the domain layer, so it may use the technical libraries and `common`, never `core` or `security` (rule B3); the rate limit, role check and idempotency are guards and interceptors on the route, not calls inside the library. The provider adapters live in the technical libraries (T3), so a provider change is a new adapter file and a setting, not a release of the programme.

### 4.2 Import life (the one lifecycle of this epic)

```mermaid
stateDiagram-v2
  [*] --> Running: CustomerImportService.start (file accepted, job queued)
  Running --> Finished: CustomerImportApplier.apply (all rows handled, counts saved)
  Running --> Failed: any step fails, every write undone
  Finished --> [*]
  Failed --> [*]
```

### 4.3 Front-end folders

None. The epic has no screen. Admin screens for these operations are phase 2 and will get their own slices in a later version of this LLD (they will call the operations of section 7 through the front-end service layer).

## 5. Data

The foundation data model does not exist yet (step deferred). {blue}Suggested - to confirm: the tables this epic needs, to be merged into the foundation data model later. Every tenant-owned table has `tenant_id` (T1) and a row-level policy added by `TenantPolicyBuilder.apply`.{/blue}

{blue}

| Table | Library (owner) | Main columns | Rule | Criteria |
|---|---|---|---|---|
| tenant_connector_setting | libs/integrations | id, tenant_id, kind, provider_key, settings (json of non-secret values), secret_refs (json: name to reference), updated_by, updated_at, last_test_result, last_test_at | One row per tenant and kind (unique); secrets are never stored here | 03, 06 |
| connector_failure | libs/integrations | id, tenant_id, kind, occurred_at, safe_reason, attempts, job_ref | Written by the send job; reason text passes SecretMasker first; no read operation (alarms and support only) | 06, 22, 23 |
| customer_file_layout | libs/integrations | id, tenant_id, columns (json: name, header, required), format, updated_at | One own layout per tenant; the default is the template file, not a row | 10 |
| customer_import | libs/integrations | id, tenant_id, layout_id, file_ref, file_name, checksum, job_ref (JobStatusService of LLD-EPIC-PLT-02), sender (user id or 'scheduled'), state (running, finished, failed), added, updated, refused, started_at, ended_at | State changes only through CustomerImportStatePolicy; the stored file is deleted after 30 days {blue}(P-10 of the epic){/blue} | 08, 15, 25 |
| refused_row | libs/integrations | id, tenant_id, import_id, row_number, customer_id, field, reason, name_masked, phone_masked | Written masked; read page by page | 08, 09 |
| audit_entry (platform) | libs/audit | see LLD-EPIC-PLT-01 | Written through AuditWriter by IntegrationAuditRecorder; append only | 26, 27 |

{/blue}

Read and write per story (tables of other epics are read only):

| Story | Reads | Writes |
|---|---|---|
| 001 | ConnectorCatalogConfig (settings); tenant_connector_setting (provider and secret reference) | none |
| 002 | tenant_connector_setting; the provider list | none |
| 003 | tenant_connector_setting | tenant_connector_setting, secrets store (by tenant path), audit_entry |
| 004 | secrets store, tenant_connector_setting (reference only) | secrets store |
| 005 | tenant_connector_setting, secrets store (inside the adapter only) | tenant_connector_setting (last test result), audit_entry |
| 006 | tenant_connector_setting, secrets store, outbox_entry | connector_failure, outbox_entry |
| 007 | customer_file_layout, default template file | customer_file_layout |
| 008 | customer_file_layout, tenant import switch, idempotency_record | customer_import, stored file, outbox_entry, audit_entry |
| 009 | customer_import, stored file, customer (through the port), dealers and models (through the port) | customer (name, phone, vehicle model, dealer only, through the port), customer_import, refused_row, audit_entry |
| 010 | tenant drop place (through the port) | customer_import (sender scheduled) |
| 011 | customer_import, refused_row | none |
| 012 | tenant setting (import switch, through the port) | none |

## 6. Slices

This epic has no screens, so a **slice is one story** with its classes. 12 slices, 99 files (sub-tasks), 99 classes. Sub-task kinds: **BE** back-end code (97), **IN** infrastructure, pipeline, rule and document items (2; {blue}Suggested - to confirm: as in the platform LLD, IN is also used for items that are not application code{/blue}). A migration file is listed as a class named `<Name>Migration` so that it has an ID. Each class is planned within 250 lines and each method within 30 lines. Phases follow the story titles.

### Slice 1: Connector registry and factory: one standard connector per kind, the tenant's choice at call time (US-INT02-001)

Story: Platform defines one standard connector per kind and uses the tenant's chosen one (MVP: text message, speech and answer). Size: High. Security criteria of the story: 20 (AC-SEC-INT02-X-nn). Controls placed in this slice (section 7a rows): 20. The other criteria of the story are served by the class of the slice named in section 7a.

Phase: MVP (text message, speech and answer). The adapters themselves are slice 6; the settings are slices 2 and 3.

| Sub-task | File | Class: methods | Criteria | Contract | Calls (platform classes) | Action |
|---|---|---|---|---|---|---|
| ST-INT02-001-IN-01 | `structure.config.json` | StructureConfigEntry: addLibrary | - | - | - | extend |
| ST-INT02-001-BE-01 | `libs/integrations/src/module.ts` | IntegrationsModule: register | - | - | - | new |
| ST-INT02-001-BE-02 | `config/connectors.ts` | ConnectorCatalogConfig: list, limits | - | - | OutsideAddresses, SecurityConfig | new |
| ST-INT02-001-BE-03 | `libs/integrations/src/enums/connector-kind.enum.ts` | ConnectorKind: (enum: text message, speech and answer, whatsapp, loyalty) | - | - | - | new |
| ST-INT02-001-BE-04 | `libs/integrations/src/interfaces/provider-adapter.interface.ts` | ProviderAdapter: check | - | - | - | new |
| ST-INT02-001-BE-05 | `libs/integrations/src/services/connector-registry.service.ts` | ConnectorRegistry: kinds, providersFor, isAvailable | - | - | - | new |
| ST-INT02-001-BE-06 | `libs/integrations/src/services/connector-factory.service.ts` | ConnectorFactory: forTenant, notSetUp | 20 | - | FailClosedRunner, TenantContext | new |
| ST-INT02-001-BE-07 | `libs/integrations/src/errors/connector-not-set-up.exception.ts` | ConnectorNotSetUpException: (409 CONNECTOR_NOT_SET_UP) | - | - | BaseException | new |
| ST-INT02-001-BE-08 | `libs/integrations/src/errors/provider-not-allowed.exception.ts` | ProviderNotAllowedException: (422 PROVIDER_NOT_ALLOWED) | - | - | BaseException | new |
| ST-INT02-001-BE-09 | `libs/integrations/src/errors/connector-not-available.exception.ts` | ConnectorNotAvailableException: (422 CONNECTOR_NOT_AVAILABLE, later-phase kind) | - | - | BaseException | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| ConnectorFactory.forTenant | 1 Read the tenant with TenantContext.requireTenant. 2 Read the tenant's setting for the kind (TenantConnectorSettingRepository.findByKind). 3 When none: throw ConnectorNotSetUpException so the feature says 'not set up' and the programme keeps working. 4 When the kind is later phase (WhatsApp, loyalty): throw ConnectorNotAvailableException. 5 Ask ConnectorRegistry.find for the adapter of the provider key. 6 **Every step runs inside FailClosedRunner.run: if the lookup or the check cannot decide, the answer is refuse, never allow.** | TenantContext.requireTenant, FailClosedRunner.run, TenantConnectorSettingRepository.findByKind, ConnectorRegistry.providersFor |
| ConnectorRegistry.providersFor | Read the provider list of ConnectorCatalogConfig for the kind; mark available false for WhatsApp and loyalty in the MVP. | ConnectorCatalogConfig.list |

### Slice 2: Tenant Administrator reads the providers and the settings; secrets come back masked (US-INT02-002)

Story: Tenant Administrator reads the providers and the connector settings, secrets masked. Size: Medium. Security criteria of the story: 01, 02, 04, 06 (AC-SEC-INT02-X-nn). Controls placed in this slice (section 7a rows): 01, 02, 04, 06. The other criteria of the story are served by the class of the slice named in section 7a.

Phase: MVP. Contracts TBD-INT02-C01 and C02.

| Sub-task | File | Class: methods | Criteria | Contract | Calls (platform classes) | Action |
|---|---|---|---|---|---|---|
| ST-INT02-002-BE-01 | `migrations/YYYYMMDDHHmm_create_tenant_connector_setting.ts` | CreateTenantConnectorSettingMigration: up, down | - | - | TenantPolicyBuilder | new |
| ST-INT02-002-BE-02 | `libs/integrations/src/models/tenant-connector-setting.model.ts` | TenantConnectorSetting: (model) | - | - | BaseModel | new |
| ST-INT02-002-BE-03 | `libs/integrations/src/repositories/tenant-connector-setting/contract.ts` | TenantConnectorSettingRepository: findByTenant, findByKind, upsert | 02 | - | - | new |
| ST-INT02-002-BE-04 | `libs/integrations/src/constants/integration-permissions.constant.ts` | IntegrationPermissions: names | 01 | - | - | new |
| ST-INT02-002-BE-05 | `libs/integrations/src/services/tenant-connector-settings-reader.service.ts` | TenantConnectorSettingsReader: read, readOne | 02 | - | BaseModel, TenantContext | new |
| ST-INT02-002-BE-06 | `libs/integrations/src/services/secret-masker.service.ts` | SecretMasker: maskAll, maskOne | 06 | - | SensitiveFieldList, LogMasker | new |
| ST-INT02-002-BE-07 | `apps/admin-api/src/controllers/integrations/connector-settings-read.controller.ts` | ConnectorSettingsReadController: listProviders, read | 01, 04 | TBD-INT02-C01, TBD-INT02-C02 | RouteGuard, RequirePermission, PermissionResolver, NoStoreInterceptor | new |
| ST-INT02-002-BE-08 | `apps/admin-api/src/transformer/connector-settings.transformer.ts` | ConnectorSettingsTransformer: toView, toProviderList | 06 | - | ResponseMapper | new |
| ST-INT02-002-BE-09 | `tests/tenancy/connectors-tenancy.spec.ts` | ConnectorsTenancyProbe: crossTenantRead, crossTenantWrite | 02 | - | TenancyProbe | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| ConnectorSettingsReadController.read | 1 **Refuse when the caller does not hold the permission `connectors.manage` (RouteGuard through the decorator; written audit refusal).** 2 Call TenantConnectorSettingsReader.read. 3 Shape the answer with ConnectorSettingsTransformer.toView. 4 **The answer carries the no-store header.** | RouteGuard.canActivate, TenantConnectorSettingsReader.read, ConnectorSettingsTransformer.toView, NoStoreInterceptor.intercept |
| ConnectorSettingsReadController.listProviders | 1 **The permission is read from the store on every request (PermissionResolver.resolve), so a changed role applies on the next request.** 2 Return ConnectorRegistry kinds with their providers (WhatsApp and loyalty available false). | PermissionResolver.resolve, ConnectorRegistry.providersFor |
| SecretMasker.maskOne | 1 Take the value and its field name. 2 **Return 'set' or the last 4 characters only; never the value.** 3 For a name on SensitiveFieldList the value is dropped. | SensitiveFieldList, LogMasker.mask |
| TenantConnectorSettingsReader.read | 1 **Read through the repository, which uses BaseModel.forTenant so another tenant's setting is never returned.** 2 Replace each secret reference by SecretMasker.maskOne before the object leaves the service. 3 **A scan over the built answer fails when any value matches a secret pattern.** | TenantConnectorSettingRepository.findByTenant, SecretMasker.maskAll |

### Slice 3: Tenant Administrator chooses a provider and saves the settings (secret and choice in one action) (US-INT02-003)

Story: Tenant Administrator chooses a provider and saves the settings of a connector. Size: High. Security criteria of the story: 10, 16, 19, 21, 26, 27 (AC-SEC-INT02-X-nn). Controls placed in this slice (section 7a rows): 10, 21, 26, 27. The other criteria of the story are served by the class of the slice named in section 7a.

Phase: MVP. Contract TBD-INT02-C03. The change of provider is immediate; waiting jobs use the connector chosen when they run.

| Sub-task | File | Class: methods | Criteria | Contract | Calls (platform classes) | Action |
|---|---|---|---|---|---|---|
| ST-INT02-003-BE-01 | `apps/admin-api/src/controllers/integrations/connector-settings-save.controller.ts` | ConnectorSettingsSaveController: save | 16 | TBD-INT02-C03 | RouteGuard, RequirePermission, IdempotencyInterceptor, StrictValidationPipe | new |
| ST-INT02-003-BE-02 | `apps/admin-api/src/dtos/integrations/save-connector-settings.dto.ts` | SaveConnectorSettingsDto: schema | 10 | - | StrictValidationPipe, ValidationFailedException | new |
| ST-INT02-003-BE-03 | `libs/integrations/src/policies/connector-settings-schema.policy.ts` | ConnectorSettingsSchema: validate, stripLineBreaks | 10, 14 | - | SafeHeaderValue, ValidationFailedException | new |
| ST-INT02-003-BE-04 | `libs/integrations/src/policies/connector-address-rules.policy.ts` | ConnectorAddressRules: assertAllowed | 21 | - | AddressAllowList, OutsideAddresses | new |
| ST-INT02-003-BE-05 | `libs/integrations/src/services/tenant-connector-settings-writer.service.ts` | TenantConnectorSettingsWriter: save, assertProviderAllowed | 19 | - | TransactionHelper, TenantContext | new |
| ST-INT02-003-BE-06 | `libs/integrations/src/services/integration-audit-recorder.service.ts` | IntegrationAuditRecorder: record | 26, 27 | - | AuditWriter, AuditChainVerifier, AuditContextBuilder, SecurityEventEmitter | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| ConnectorSettingsSaveController.save | 1 **Refuse without the permission (RouteGuard).** 2 **A repeat with the same Idempotency-Key returns the first result with no second effect (IdempotencyInterceptor); a repeat with another body is 409.** 3 Validate the body with SaveConnectorSettingsDto. 4 Call TenantConnectorSettingsWriter.save. 5 Return the settings through ConnectorSettingsTransformer.toView (secrets masked). | RouteGuard.canActivate, IdempotencyInterceptor.intercept, TenantConnectorSettingsWriter.save |
| TenantConnectorSettingsWriter.save | 1 assertProviderAllowed: the provider key is on the platform list or an allowed own provider for the kind; WhatsApp and loyalty are refused in the MVP (ConnectorNotAvailableException). 2 ConnectorSettingsSchema.validate each setting (presence, type, length, format; line breaks removed). 3 **ConnectorAddressRules.assertAllowed for any address in the settings (internal and private addresses refused).** 4 **TransactionHelper.run: ConnectorSecretStore.put for each secret, then upsert of the choice, the non-secret values and the references. If the secret write fails the whole action is undone and the old setting stays.** 5 IntegrationAuditRecorder.record (no secret). 6 Return the saved view. | ConnectorSettingsSchema.validate, ConnectorAddressRules.assertAllowed, TransactionHelper.run, ConnectorSecretStore.put, TenantConnectorSettingRepository.upsert, IntegrationAuditRecorder.record |
| IntegrationAuditRecorder.record | 1 SecretMasker.maskAll over the change. 2 **AuditWriter.record (who, what, tenant, when, result) in the same transaction as the change.** 3 A later change or removal of an entry is found by AuditChainVerifier.verify. | SecretMasker.maskAll, AuditWriter.record, AuditChainVerifier.verify |

Sequence of the save (secret first, one action):

```mermaid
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
```

### Slice 4: Connector secrets live in the secrets store and nowhere else (US-INT02-004)

Story: Connector secrets live in the secrets store and never appear anywhere else. Size: Medium. Security criteria of the story: 05, 06, 07 (AC-SEC-INT02-X-nn). Controls placed in this slice (section 7a rows): 05, 07. The other criteria of the story are served by the class of the slice named in section 7a.

Phase: MVP. The port and its stand-in are cited from LLD-EPIC-TNT-02. The production secrets service is not chosen ({blue}suggested: the cloud secrets store behind KeyServiceSecretsStoreAdapter, decided at dependency review{/blue}); until then InMemorySecretsStore in tests and a key-encrypted file store in development. TBD-Future.

| Sub-task | File | Class: methods | Criteria | Contract | Calls (platform classes) | Action |
|---|---|---|---|---|---|---|
| ST-INT02-004-BE-01 | `libs/infrastructure/src/adapters/key-service-secrets-store.adapter.ts` | KeyServiceSecretsStoreAdapter: put, has, read, remove | 05 | - | KeyServicePort | new |
| ST-INT02-004-BE-02 | `libs/integrations/src/services/tenant-secret-path.service.ts` | TenantSecretPath: forTenant | 05 | - | TenantContext | new |
| ST-INT02-004-BE-03 | `libs/integrations/src/services/connector-secret-store.service.ts` | ConnectorSecretStore: put, read, referenceFor, remove | 05, 06 | - | TenantContext | new |
| ST-INT02-004-BE-04 | `tests/api/connector-secret-scan.spec.ts` | ConnectorSecretScan: run | 07 | - | PipelineGates, MaskedLogger | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| ConnectorSecretStore.put | 1 TenantSecretPath.forTenant(kind, name) builds `<tenant>/connectors/<kind>/<name>`; the tenant comes from TenantContext, never from the request. 2 **SecretsStorePort.put (cited from LLD-EPIC-TNT-02) writes the value, encrypted with the key from KeyServicePort; a role of another tenant cannot read the path.** 3 Return the reference (the path), never the value. | TenantSecretPath.forTenant, SecretsStorePort.put (LLD-EPIC-TNT-02), KeyServicePort.getKey |
| ConnectorSecretStore.read | 1 Allowed only from a provider adapter call inside ConnectorCallService or ConnectorTestService (the caller passes a token the class checks). 2 Return the value to the adapter; nothing is logged. | SecretsStorePort.read (request R-1) |
| ConnectorSecretScan.run | 1 Walk the repository files, build images' file lists, test data and the log files of a test run. 2 **Fail when a string matches a provider key, token or password pattern; tests use fake values** (the same scan step as PipelineGates.secretScan, run here with the connector patterns added). | PipelineGates.secretScan, MaskedLogger.log |

### Slice 5: Tenant Administrator tests a connection without exposing a secret (US-INT02-005)

Story: Tenant Administrator tests a connection without exposing a secret. Size: Medium. Security criteria of the story: 01, 16, 17, 18, 26 (AC-SEC-INT02-X-nn). Controls placed in this slice (section 7a rows): 18. The other criteria of the story are served by the class of the slice named in section 7a.

Phase: MVP. Contract TBD-INT02-C04. What Test sends for the text message connector is the epic's point P-5 ({blue}suggested: check login and sender with the provider; where the provider cannot do that, one message to a number the administrator gives{/blue}).

| Sub-task | File | Class: methods | Criteria | Contract | Calls (platform classes) | Action |
|---|---|---|---|---|---|---|
| ST-INT02-005-BE-01 | `apps/admin-api/src/controllers/integrations/connector-test.controller.ts` | ConnectorTestController: test | 17 | TBD-INT02-C04 | RouteGuard, RequirePermission, IdempotencyInterceptor, RateLimitGuard | new |
| ST-INT02-005-BE-02 | `apps/admin-api/src/dtos/integrations/test-connector.dto.ts` | TestConnectorDto: schema | 10 | - | StrictValidationPipe | new |
| ST-INT02-005-BE-03 | `libs/integrations/src/services/connector-test.service.ts` | ConnectorTestService: run, mapOutcome | 26 | - | OutsideCallClient, TransactionHelper | new |
| ST-INT02-005-BE-04 | `libs/integrations/src/services/connector-test-limit.service.ts` | ConnectorTestLimit: hit | 17 | - | RateLimiter | new |
| ST-INT02-005-BE-05 | `libs/integrations/src/constants/safe-reasons.constant.ts` | SafeReasons: forOutcome | - | - | - | new |
| ST-INT02-005-IN-01 | `docs/foundation/threat-notes/connector-and-import-flows.md` | ConnectorImportThreatNote: write | 18 | - | ThreatNoteTemplate | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| ConnectorTestController.test | 1 **Refuse without the permission.** 2 **Idempotency-Key: a second press with the same key has no second effect (no second call to the provider).** 3 **ConnectorTestLimit.hit: more than the stated number of tests a minute per tenant is refused with the standard 429, so Test cannot be used to flood a provider.** 4 Call ConnectorTestService.run. 5 Return pass or fail with the safe reason. | RouteGuard.canActivate, IdempotencyInterceptor.intercept, ConnectorTestLimit.hit, ConnectorTestService.run |
| ConnectorTestService.run | 1 Read the saved setting for the kind (reader); refuse when none. 2 ConnectorFactory.forTenant(kind) returns the adapter; the secret is read only inside the adapter (ConnectorSecretStore.read). 3 adapter.check() is called through OutsideCallClient.call with the time limit of the platform. 4 mapOutcome turns any outcome into pass or fail and a reason from SafeReasons (never the provider text). 5 Save the last result on the setting; **IntegrationAuditRecorder.record (who, tenant, result, no secret)**. | TenantConnectorSettingsReader.readOne, ConnectorFactory.forTenant, OutsideCallClient.call, IntegrationAuditRecorder.record |
| ConnectorImportThreatNote.write | Copy the platform template and fill three abuse cases: a file with hostile rows, a secret leaking, Test used to flood a provider; for each name the control and the class (slices 2, 3, 5, 8, 9). | ThreatNoteTemplate.copyFor |

### Slice 6: The platform calls the provider through the connector, records a failure and keeps the programme running (US-INT02-006)

Story: Platform calls the provider through the connector, records a failure and keeps the programme running. Size: High. Security criteria of the story: 21, 22, 23 (AC-SEC-INT02-X-nn). Controls placed in this slice (section 7a rows): 22, 23. The other criteria of the story are served by the class of the slice named in section 7a.

Phase: MVP (text message, speech and answer). The one-time code is sent by the send job of LLD-EPIC-CUS-01 through `ConnectorTextMessage` (it has its own retries and dead letter); `ConnectorSendPublisher` and `ConnectorSendProcessor` are for every other message job. The provider names, the sender and the data region are awaited (Q-003, Q-026): the provider adapters are written against the ports and tested with the stub adapters (TBD-Future). Contract TBD-INT02-C03 (no operation of its own; the failure record has no read operation).

| Sub-task | File | Class: methods | Criteria | Contract | Calls (platform classes) | Action |
|---|---|---|---|---|---|---|
| ST-INT02-006-BE-01 | `libs/messaging/src/adapters/text-message-provider.adapter.ts` | TextMessageProviderAdapter: send, isConfigured, check | 22 | - | OutsideCallClient | new |
| ST-INT02-006-BE-02 | `libs/messaging/src/adapters/text-message-stub.adapter.ts` | TextMessageStubAdapter: send, isConfigured, check | - | - | - | new |
| ST-INT02-006-BE-03 | `libs/speech/src/adapters/speech-provider.adapter.ts` | SpeechProviderAdapter: check, recognise, synthesise | 22 | - | OutsideCallClient | new |
| ST-INT02-006-BE-04 | `libs/speech/src/adapters/speech-stub.adapter.ts` | SpeechStubAdapter: check, recognise, synthesise | - | - | - | new |
| ST-INT02-006-BE-05 | `libs/language-model/src/adapters/answer-provider.adapter.ts` | AnswerProviderAdapter: check, answer | 22 | - | OutsideCallClient | new |
| ST-INT02-006-BE-06 | `libs/language-model/src/adapters/answer-stub.adapter.ts` | AnswerStubAdapter: check, answer | - | - | - | new |
| ST-INT02-006-BE-07 | `libs/integrations/src/services/connector-call.service.ts` | ConnectorCallService: call | 22, 23 | - | OutsideCallClient, OutsideCallFailedException, CircuitBreaker, ConcurrencyCap, RetryPolicy, MaskedLogger | new |
| ST-INT02-006-BE-08 | `libs/integrations/src/services/connector-text-message.service.ts` | ConnectorTextMessage: isConfigured, send | - | - | - | new |
| ST-INT02-006-BE-09 | `libs/integrations/src/services/connector-send-publisher.service.ts` | ConnectorSendPublisher: enqueue | - | - | OutboxWriter, TransactionHelper | new |
| ST-INT02-006-BE-10 | `libs/integrations/src/services/connector-failure-log.service.ts` | ConnectorFailureLog: record, countRecent | 06 | - | MaskedLogger, SecurityEventEmitter | new |
| ST-INT02-006-BE-11 | `libs/integrations/src/models/connector-failure.model.ts` | ConnectorFailure: (model) | - | - | BaseModel | new |
| ST-INT02-006-BE-12 | `libs/integrations/src/repositories/connector-failure/contract.ts` | ConnectorFailureRepository: add, countRecent | - | - | - | new |
| ST-INT02-006-BE-13 | `migrations/YYYYMMDDHHmm_create_connector_failure.ts` | CreateConnectorFailureMigration: up, down | - | - | TenantPolicyBuilder | new |
| ST-INT02-006-BE-14 | `apps/background-worker/src/messages/connector-send.message.ts` | ConnectorSendMessage: (schema: tenant, kind, operation, payload ref, send key) | - | - | PlainDataReader | new |
| ST-INT02-006-BE-15 | `apps/background-worker/src/processors/connector-send.processor.ts` | ConnectorSendProcessor: handle, onDeadLetter | - | - | SecurityEventEmitter | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| ConnectorCallService.call | 1 ConnectorFactory.forTenant(kind) gives the adapter. 2 **OutsideCallClient.call with the platform time limit (10 seconds suggested): the address is checked first (ConnectorAddressRules over AddressAllowList); inside the client CircuitBreaker.allow stops calls to a failing provider for a short time, ConcurrencyCap limits calls at once and RetryPolicy.nextDelay waits longer each time up to 3 tries. A failure becomes OutsideCallFailedException with no provider text.** 3 On failure ConnectorFailureLog.record (safe reason, attempts). 4 Return only a neutral message to the caller; customer data, progress and results are untouched. | ConnectorFactory.forTenant, ConnectorAddressRules.assertAllowed, OutsideCallClient.call, ConnectorFailureLog.record |
| ConnectorTextMessage.send | 1 isConfigured: ConnectorFactory.forTenant(text message) without a setting answers false, so the caller reports 'not set up'. 2 send passes the message and the send key to ConnectorCallService.call; the key is the provider's idempotency key, so a success is never repeated by a retry. | ConnectorFactory.forTenant, ConnectorCallService.call |
| ConnectorSendProcessor.handle | 1 Registered with JobConsumer (LLD-EPIC-PLT-02) for the message type `connector.send`; the consumer opens the envelope, claims the key (MessageDedupe.claim) and retries with the platform waits. 2 PlainDataReader.parse the body (schema only). 3 ConnectorCallService.call with the send key. | PlainDataReader.parse, ConnectorCallService.call |
| ConnectorSendProcessor.onDeadLetter | 1 After the last try the consumer calls QueuePort.moveToDeadLetter (LLD-EPIC-PLT-02). 2 This method writes the failure record and **SecurityEventEmitter.emit raises the alarm**. 3 The record shows the attempts. | ConnectorFailureLog.record, SecurityEventEmitter.emit |
| ConnectorFailureLog.record | 1 SecretMasker.maskOne over the reason. 2 Write the row (tenant, kind, time, safe reason, attempts). 3 No secret and no personal value reach the row or the log line (MaskedLogger). | SecretMasker.maskOne, ConnectorFailureRepository.add |

Sequence of a message job with a failing provider:

```mermaid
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
```

### Slice 7: Tenant Administrator gets the default file layout and may use its own (US-INT02-007)

Story: Tenant Administrator gets the default file layout and may use its own (Later phase). Size: Medium. Security criteria of the story: 10 (AC-SEC-INT02-X-nn). Controls placed in this slice (section 7a rows): none. The other criteria of the story are served by the class of the slice named in section 7a.

Phase: later (the import). Contracts TBD-INT02-C05 and C06.

| Sub-task | File | Class: methods | Criteria | Contract | Calls (platform classes) | Action |
|---|---|---|---|---|---|---|
| ST-INT02-007-BE-01 | `apps/admin-api/src/controllers/integrations/customer-import-layout.controller.ts` | CustomerImportLayoutController: read, save | - | TBD-INT02-C05, TBD-INT02-C06 | RouteGuard, RequirePermission, IdempotencyInterceptor | new |
| ST-INT02-007-BE-02 | `apps/admin-api/src/dtos/integrations/save-layout.dto.ts` | SaveLayoutDto: schema | 10 | - | StrictValidationPipe | new |
| ST-INT02-007-BE-03 | `libs/integrations/src/services/customer-file-layouts.service.ts` | CustomerFileLayouts: defaultLayout, forTenant, save | - | - | TenantContext | new |
| ST-INT02-007-BE-04 | `libs/integrations/src/policies/layout-schema.policy.ts` | LayoutSchemaPolicy: validate | 10 | - | ValidationFailedException | new |
| ST-INT02-007-BE-05 | `libs/integrations/src/models/customer-file-layout.model.ts` | CustomerFileLayout: (model) | - | - | BaseModel | new |
| ST-INT02-007-BE-06 | `libs/integrations/src/repositories/customer-file-layout/contract.ts` | CustomerFileLayoutRepository: findByTenant, upsert | - | - | - | new |
| ST-INT02-007-BE-07 | `migrations/YYYYMMDDHHmm_create_customer_file_layout.ts` | CreateCustomerFileLayoutMigration: up, down | - | - | TenantPolicyBuilder | new |
| ST-INT02-007-BE-08 | `resources/customer-import/default-layout.csv` | DefaultLayoutTemplate: read | - | - | - | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| LayoutSchemaPolicy.validate | 1 Each column has a name, a header text and a required flag. 2 **The five required fields (Customer ID, name, phone number, vehicle model, dealer) are present, the types and lengths are right and no column maps to progress, result, certificate, consent or language.** 3 Collect every broken field into ValidationFailedException; save nothing. | ValidationFailedException |
| CustomerFileLayouts.forTenant | Return the tenant's own layout (read through the repository with the tenant filter) or the default template when none. | CustomerFileLayoutRepository.findByTenant, DefaultLayoutTemplate.read |

### Slice 8: Tenant Administrator sends a customer file and the import starts as a job (US-INT02-008)

Story: Tenant Administrator sends a customer file and the import starts as a job (Later phase). Size: High. Security criteria of the story: 01, 02, 08, 13, 15, 16, 17, 18, 20, 24, 26 (AC-SEC-INT02-X-nn). Controls placed in this slice (section 7a rows): 08, 13, 15, 16, 17, 24. The other criteria of the story are served by the class of the slice named in section 7a.

Phase: later. Contract TBD-INT02-C07 (also used by slices 9 and 10). The stored file is kept 30 days ({blue}epic point P-10{/blue}). Direct upload is assumed; the file operations API-FIL-01 to 03 (owner US-CNT01-005) are the alternative as for the quiz import, not used here.

| Sub-task | File | Class: methods | Criteria | Contract | Calls (platform classes) | Action |
|---|---|---|---|---|---|---|
| ST-INT02-008-BE-01 | `apps/admin-api/src/controllers/integrations/customer-import.controller.ts` | CustomerImportController: start | 16, 17 | TBD-INT02-C07 | RouteGuard, RequirePermission, IdempotencyInterceptor, RequestLimitsPolicy, RateLimitGuard | new |
| ST-INT02-008-BE-02 | `apps/admin-api/src/dtos/integrations/start-customer-import.dto.ts` | StartCustomerImportDto: schema | - | - | StrictValidationPipe | new |
| ST-INT02-008-BE-03 | `apps/admin-api/src/guards/import-switch.guard.ts` | ImportSwitchGuard: canActivate | - | - | FailClosedRunner | new |
| ST-INT02-008-BE-04 | `config/customer-import.ts` | CustomerImportLimits: limits | 17 | - | SecurityConfig, RequestLimitsPolicy | new |
| ST-INT02-008-BE-05 | `libs/integrations/src/services/customer-file-check.service.ts` | CustomerFileCheck: check, firstRowMatches, parsePlain | 13, 24 | - | FileChecker, PlainDataReader, FileRefusedException | new |
| ST-INT02-008-BE-06 | `libs/integrations/src/services/customer-file-store.service.ts` | CustomerFileStore: put, get, expire | 08 | - | FileStore, ChecksumGuard, FileStoragePort, KeyServicePort | new |
| ST-INT02-008-BE-07 | `libs/integrations/src/policies/customer-import-state.policy.ts` | CustomerImportStatePolicy: assertAllowed | 15 | - | StatusTransitionPolicy, TransitionTable, IllegalTransitionException | new |
| ST-INT02-008-BE-08 | `libs/integrations/src/services/customer-import.service.ts` | CustomerImportService: start, markFinished, markFailed | - | - | TransactionHelper, OutboxWriter, IdempotencyRecordRepository | new |
| ST-INT02-008-BE-09 | `libs/integrations/src/models/customer-import.model.ts` | CustomerImport: (model) | - | - | BaseModel | new |
| ST-INT02-008-BE-10 | `libs/integrations/src/repositories/customer-import/contract.ts` | CustomerImportRepository: insert, findById, updateState, listForTenant | 02 | - | - | new |
| ST-INT02-008-BE-11 | `migrations/YYYYMMDDHHmm_create_customer_import.ts` | CreateCustomerImportMigration: up, down | - | - | TenantPolicyBuilder | new |
| ST-INT02-008-BE-12 | `apps/background-worker/src/messages/customer-import.message.ts` | CustomerImportMessage: (schema: tenant, import id, file ref, checksum) | 24 | - | PlainDataReader | new |
| ST-INT02-008-BE-13 | `apps/scheduler-job/src/services/customer-file-expiry.service.ts` | CustomerFileExpiry: run | 08 | - | AuditWriter | new |
| ST-INT02-008-BE-14 | `libs/integrations/src/errors/import-off.exception.ts` | ImportOffException: (409 IMPORT_OFF) | - | - | BaseException | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| CustomerImportController.start | 1 **Refuse without the permission (RouteGuard).** 2 **The tenant comes from the token; an import id or layout id of another tenant returns the same answer as a missing one (BaseModel.forTenant).** 3 **Idempotency-Key: the same file sent twice starts one import.** 4 **RequestLimitsPolicy.assertWithin (5 MB, 50,000 rows) and the rate limit of the route.** 5 CustomerFileCheck.check, firstRowMatches. 6 CustomerImportService.start. 7 Return the import id and state running at once. | RouteGuard.canActivate, IdempotencyInterceptor.intercept, RequestLimitsPolicy.assertWithin, CustomerFileCheck.check, CustomerImportService.start |
| CustomerFileCheck.check | 1 **FileChecker.check by content (not by name): type, size, safe name, damage, row count.** 2 Refuse the whole file with FileRefusedException; no customer is changed. 3 **parsePlain: PlainDataReader.parse reads rows as plain text with a schema; no code or object type comes from the input.** 4 firstRowMatches compares the first row with the layout and lists the missing columns. | FileChecker.check, PlainDataReader.parse, CustomerFileLayouts.forTenant |
| CustomerFileStore.put | 1 **FileStore.put stores the file encrypted outside the web path and ChecksumGuard.compute keeps the checksum.** 2 Return the file reference. 3 The file is read only after a permission check (the job, with the tenant of the import). 4 expire (CustomerFileExpiry, scheduled) deletes files 30 days after the import. | FileStore.put, ChecksumGuard.compute |
| CustomerImportService.start | 1 **TransactionHelper.run: insert customer_import in state running (CustomerImportStatePolicy allows none to running only), write the queue message with OutboxWriter.add in the same transaction, IntegrationAuditRecorder.record (import start).** 2 JobStatusService.start(`customer-import`) gives the job id kept as job_ref (LLD-EPIC-PLT-02). 3 Return the id. 4 **A change of state that is not an allowed step (for example finishing twice) is refused with IllegalTransitionException and the state is unchanged.** | TransactionHelper.run, CustomerImportRepository.insert, OutboxWriter.add, CustomerImportStatePolicy.assertAllowed, IntegrationAuditRecorder.record, JobStatusService.start (LLD-EPIC-PLT-02) |

### Slice 9: Import job adds or updates customers row by row and never touches progress (US-INT02-009)

Story: Import job adds or updates customers row by row and never touches progress (Later phase). Size: High. Security criteria of the story: 09, 11, 12, 14, 19, 25, 26 (AC-SEC-INT02-X-nn). Controls placed in this slice (section 7a rows): 09, 11, 12, 14, 19, 25. The other criteria of the story are served by the class of the slice named in section 7a.

Phase: later. A repeated file is allowed ({blue}epic point P-6: known rows count as updated with no change; no duplicate customers{/blue}). The match rule and the unknown dealer and model rule are epic points P-8 and P-9 (suggested answers used here). TBD-Future: the adapter of `CustomerDirectoryPort` (registration epic), `ReferenceLookupPort` (dealers and models).

| Sub-task | File | Class: methods | Criteria | Contract | Calls (platform classes) | Action |
|---|---|---|---|---|---|---|
| ST-INT02-009-BE-01 | `apps/background-worker/src/processors/customer-import.processor.ts` | CustomerImportProcessor: handle | - | - | PlainDataReader, MaskedLogger | new |
| ST-INT02-009-BE-02 | `libs/integrations/src/services/customer-file-reader.service.ts` | CustomerFileReader: read, verifyChecksum | 25 | - | ChecksumGuard, FileStore | new |
| ST-INT02-009-BE-03 | `libs/integrations/src/policies/cell-text.policy.ts` | CellTextPolicy: asText, stripLineBreaks | 12, 14 | - | SafeHeaderValue | new |
| ST-INT02-009-BE-04 | `libs/integrations/src/services/customer-row-validator.service.ts` | CustomerRowValidator: validate | 11 | - | SearchTerm | new |
| ST-INT02-009-BE-05 | `libs/integrations/src/services/customer-match.service.ts` | CustomerMatchService: matchRow | - | - | - | new |
| ST-INT02-009-BE-06 | `libs/integrations/src/services/customer-import-applier.service.ts` | CustomerImportApplier: apply, undoAll | 19 | - | TransactionHelper, AuditWriter | new |
| ST-INT02-009-BE-07 | `libs/integrations/src/ports/customer-directory.port.ts` | CustomerDirectoryPort: findByCustomerId, findByPhone, addContact, updateContact | - | - | - | new |
| ST-INT02-009-BE-08 | `libs/integrations/src/ports/customer-directory.fakes.ts` | InMemoryCustomerDirectory: findByCustomerId, findByPhone, addContact, updateContact, seed | - | - | - | new |
| ST-INT02-009-BE-09 | `libs/integrations/src/ports/reference-lookup.port.ts` | ReferenceLookupPort: dealerExists, modelExists | - | - | - | new |
| ST-INT02-009-BE-10 | `libs/integrations/src/ports/reference-lookup.fakes.ts` | InMemoryReferenceLookup: dealerExists, modelExists, seed | - | - | - | new |
| ST-INT02-009-BE-11 | `apps/background-worker/src/services/customer-directory.adapter.ts` | CustomerDirectoryAdapter: findByCustomerId, findByPhone, addContact, updateContact | - | - | - | new |
| ST-INT02-009-BE-12 | `apps/background-worker/src/services/reference-lookup.adapter.ts` | ReferenceLookupAdapter: dealerExists, modelExists | - | - | - | new |
| ST-INT02-009-BE-13 | `libs/integrations/src/services/refused-row-masker.service.ts` | RefusedRowMasker: mask | 09 | - | LogMasker, SensitiveFieldList | new |
| ST-INT02-009-BE-14 | `libs/integrations/src/models/refused-row.model.ts` | RefusedRow: (model) | - | - | BaseModel | new |
| ST-INT02-009-BE-15 | `libs/integrations/src/repositories/refused-row/contract.ts` | RefusedRowRepository: addMany, pageForImport | - | - | - | new |
| ST-INT02-009-BE-16 | `migrations/YYYYMMDDHHmm_create_refused_row.ts` | CreateRefusedRowMigration: up, down | - | - | TenantPolicyBuilder | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| CustomerImportProcessor.handle | 1 Registered with JobConsumer (LLD-EPIC-PLT-02) for the message type `customer.import`; the consumer claims the key so a message handled twice has one effect. PlainDataReader.parse the message. 2 CustomerFileReader.read (checksum first; a changed file fails the import). 3 For each row: CellTextPolicy.asText, CustomerRowValidator.validate, CustomerMatchService.matchRow; collect counts and refused rows. 4 CustomerImportApplier.apply once, with all good rows. 5 Save counts, state and the audit entry (import end). 6 **On any failure: every write is undone and the import is marked failed (CustomerImportStatePolicy).** | CustomerFileReader.read, CellTextPolicy.asText, CustomerRowValidator.validate, CustomerMatchService.matchRow, CustomerImportApplier.apply, CustomerImportService.markFinished, CustomerImportService.markFailed |
| CustomerFileReader.verifyChecksum | 1 ChecksumGuard.compute over the stored bytes. 2 **Compare with the checksum kept at upload; refuse a changed file.** | ChecksumGuard.verify |
| CustomerRowValidator.validate | 1 Phone number valid Indian mobile; Customer ID and name present and within length. 2 **Dealer and vehicle model exist and are active for the tenant (ReferenceLookupPort); never created from the file.** 3 **Values are never joined into a query text: lookups use the repository parameters only; hostile strings stay plain text.** 4 Return the row or a refusal with row number, field and reason. | ReferenceLookupPort.dealerExists, ReferenceLookupPort.modelExists |
| CustomerMatchService.matchRow | 1 Match by the tenant's Customer ID. 2 When none, match by phone number and attach the Customer ID (customer registered by phone only). 3 **Refuse a row that would join two different customers.** | CustomerDirectoryPort.findByCustomerId, CustomerDirectoryPort.findByPhone |
| CustomerImportApplier.apply | 1 **TransactionHelper.run: add the new customers and update name, phone, vehicle model and dealer of the known ones through CustomerDirectoryPort (it cannot touch progress, results, certificate, consent or language).** 2 **If any write fails the transaction is rolled back; nothing of this import remains.** 3 RefusedRowRepository.addMany (names and phones masked by RefusedRowMasker). 4 Return the counts added, updated, refused. | TransactionHelper.run, CustomerDirectoryPort.addContact, CustomerDirectoryPort.updateContact, RefusedRowMasker.mask, RefusedRowRepository.addMany |
| CellTextPolicy.asText | Treat every cell as text: keep a leading = + - or @ as a character (no formula is made), keep markup and script as text; the value is stored and shown as text and escaped again in any later export. | OutputEncoder (front end, when a screen shows it) |

Sequence of the import job:

```mermaid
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
```

### Slice 10: Daily customer file arrives by schedule and is handled like an upload (US-INT02-010)

Story: Daily customer file arrives by schedule and is handled like an upload (Later phase). Size: Low. Security criteria of the story: 28 (AC-SEC-INT02-X-nn). Controls placed in this slice (section 7a rows): 28. The other criteria of the story are served by the class of the slice named in section 7a.

Phase: later, lowest priority. How the file arrives (upload or file transfer) is the epic's point P-4; {blue}suggested: start with the upload and add the drop place when the tenant asks{/blue}. The class is designed behind a port with a stand-in (TBD-Future); no contract of its own (it uses TBD-INT02-C07).

| Sub-task | File | Class: methods | Criteria | Contract | Calls (platform classes) | Action |
|---|---|---|---|---|---|---|
| ST-INT02-010-BE-01 | `libs/integrations/src/ports/tenant-drop-place.port.ts` | TenantDropPlacePort: authenticateSender, listArrived, readFile, markPicked | 28 | - | - | new |
| ST-INT02-010-BE-02 | `libs/integrations/src/ports/tenant-drop-place.fakes.ts` | InMemoryDropPlace: authenticateSender, listArrived, readFile, markPicked, seed | - | - | - | new |
| ST-INT02-010-BE-03 | `apps/scheduler-job/src/services/scheduled-file-pickup.service.ts` | ScheduledFilePickup: run | 28 | - | FailClosedRunner, SecurityEventEmitter | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| ScheduledFilePickup.run | 1 For each tenant with the switch on: TenantDropPlacePort.listArrived (only the tenant's own place). 2 **authenticateSender: the sender proves who it is with a key or credential of the tenant; a place accepts writes from its own tenant's sender only.** 3 CustomerFileCheck.check, then CustomerImportService.start with the sender 'scheduled' (same checks and job as an upload). 4 markPicked. 5 **Any failure of the check refuses the file (FailClosedRunner).** | TenantDropPlacePort.authenticateSender, TenantDropPlacePort.listArrived, CustomerFileCheck.check, CustomerImportService.start |

### Slice 11: Tenant Administrator reads the import result and the history (US-INT02-011)

Story: Tenant Administrator reads the import result and the history (Later phase). Size: Medium. Security criteria of the story: 03, 08, 09 (AC-SEC-INT02-X-nn). Controls placed in this slice (section 7a rows): 03. The other criteria of the story are served by the class of the slice named in section 7a.

Phase: later. Contracts TBD-INT02-C08 and C09. History kept 12 months ({blue}epic point P-10{/blue}).

| Sub-task | File | Class: methods | Criteria | Contract | Calls (platform classes) | Action |
|---|---|---|---|---|---|---|
| ST-INT02-011-BE-01 | `apps/admin-api/src/controllers/integrations/customer-import-report.controller.ts` | CustomerImportReportController: readOne, history | 03 | TBD-INT02-C08, TBD-INT02-C09 | RouteGuard, RequirePermission, HolderPolicy, SortFilterWhitelist | new |
| ST-INT02-011-BE-02 | `apps/admin-api/src/dtos/integrations/import-history-query.dto.ts` | ImportHistoryQueryDto: schema | - | - | StrictValidationPipe | new |
| ST-INT02-011-BE-03 | `apps/admin-api/src/transformer/customer-import.transformer.ts` | CustomerImportTransformer: toResult, toHistoryItem | 08 | - | ResponseMapper | new |
| ST-INT02-011-BE-04 | `libs/integrations/src/constants/import-history-fields.constant.ts` | ImportHistoryFields: names | - | - | SortFilterWhitelist | new |
| ST-INT02-011-BE-05 | `libs/integrations/src/services/customer-import-report.service.ts` | CustomerImportReport: forImport, history | 08, 09 | - | BaseModel, TenantContext, LogMasker | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| CustomerImportReportController.readOne | 1 **Refuse when the caller is not a Tenant Administrator of the tenant (RouteGuard); an import of another tenant is the same answer as a missing one.** 2 **There is no operation to cancel or repeat an import in this epic, so none can be called; any such route would need the same permission and HolderPolicy.assertHolder.** 3 CustomerImportReport.forImport. 4 Shape through the transformer. | RouteGuard.canActivate, HolderPolicy.assertHolder, CustomerImportReport.forImport |
| CustomerImportReport.forImport | 1 Read the import (tenant filter). 2 Read the refused rows page by page (RefusedRowRepository.pageForImport). 3 **Names and phone numbers are masked by the platform rule for roles that may not see them in full; the counts and reasons are shown as stored.** | CustomerImportRepository.findById, RefusedRowRepository.pageForImport, LogMasker.mask |
| CustomerImportReport.history | 1 **Sort and filter names are checked against ImportHistoryFields (SortFilterWhitelist.assertSort); page size at most 100.** 2 Return the tenant's imports newest first, one page at a time, with the total. | SortFilterWhitelist.assertSort, CustomerImportRepository.listForTenant |

### Slice 12: File import is off in the MVP and no live link to the dealer system exists (US-INT02-012)

Story: File import is off in the MVP and no live link to the dealer system exists. Size: Low. Security criteria of the story: none (AC-SEC-INT02-X-nn). Controls placed in this slice (section 7a rows): none. The other criteria of the story are served by the class of the slice named in section 7a.

Phase: MVP (import off). The story has no security criterion of its own; the guard is placed in slice 8 so that every import route carries it.

| Sub-task | File | Class: methods | Criteria | Contract | Calls (platform classes) | Action |
|---|---|---|---|---|---|---|
| ST-INT02-012-BE-01 | `libs/integrations/src/ports/import-switch-reader.port.ts` | ImportSwitchReaderPort: isOn | - | - | - | new |
| ST-INT02-012-BE-02 | `libs/integrations/src/ports/import-switch-reader.fakes.ts` | InMemoryImportSwitch: isOn, set | - | - | - | new |
| ST-INT02-012-BE-03 | `libs/integrations/src/services/import-switch.service.ts` | ImportSwitch: assertOn | - | - | TenantContext | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| ImportSwitch.assertOn | 1 Read the tenant's switch through ImportSwitchReaderPort (the tenant from TenantContext). 2 When off, or when the read fails (FailClosedRunner in the guard), throw ImportOffException (409). 3 No operation for a live link to the dealer system exists; none is designed. | ImportSwitchReaderPort.isOn, ImportOffException |

## 7. Contract ownership

No operation of this epic is in `docs/openapi` yet. The nine operations below are assumed interfaces (TBD-Future) under `/api/admin/v1`, marked internal, for the Tenant Administrator. A story that owns a contract owns its controller and service, so the controller is written once, here. Every POST, PUT and PATCH carries an Idempotency-Key. The tenant always comes from the signed token.

| Contract | Operation | Owner story | Controller.method (this LLD) | Sub-task |
|---|---|---|---|---|
| TBD-INT02-C01 (TBD-Future) | GET `/api/admin/v1/settings/connectors/providers` | US-INT02-002 | ConnectorSettingsReadController.listProviders | ST-INT02-002-BE-07 |
| TBD-INT02-C02 (TBD-Future) | GET `/api/admin/v1/settings/connectors` | US-INT02-002 | ConnectorSettingsReadController.read | ST-INT02-002-BE-07 |
| TBD-INT02-C03 (TBD-Future) | PUT `/api/admin/v1/settings/connectors/{kind}` | US-INT02-003 | ConnectorSettingsSaveController.save | ST-INT02-003-BE-01 |
| TBD-INT02-C04 (TBD-Future) | POST `/api/admin/v1/settings/connectors/{kind}/test` | US-INT02-005 | ConnectorTestController.test | ST-INT02-005-BE-01 |
| TBD-INT02-C05 (TBD-Future) | GET `/api/admin/v1/customer-imports/layout` | US-INT02-007 | CustomerImportLayoutController.read | ST-INT02-007-BE-01 |
| TBD-INT02-C06 (TBD-Future) | PUT `/api/admin/v1/customer-imports/layout` | US-INT02-007 | CustomerImportLayoutController.save | ST-INT02-007-BE-01 |
| TBD-INT02-C07 (TBD-Future) | POST `/api/admin/v1/customer-imports` | US-INT02-008 | CustomerImportController.start | ST-INT02-008-BE-01 |
| TBD-INT02-C08 (TBD-Future) | GET `/api/admin/v1/customer-imports/{importId}` | US-INT02-011 | CustomerImportReportController.readOne | ST-INT02-011-BE-01 |
| TBD-INT02-C09 (TBD-Future) | GET `/api/admin/v1/customer-imports` | US-INT02-011 | CustomerImportReportController.history | ST-INT02-011-BE-01 |
| API-SET-07, API-SET-08 (message settings) | draft, other epic | TEN-01 / STF (message settings) | not used | Pattern only; not reused, not changed |
| API-NET-07 (dealer import) | draft, other epic | dealers epic | not used | Pattern only for the check, report, load shape |
| API-FIL-01 to API-FIL-03 (file operations) | draft | US-CNT01-005 | not used | The alternative to a direct upload; platform FileStore is used underneath |

## 7a. Security controls (OWASP control table)

One row per control, grouped under A01 to A10. All 28 criteria of the epic are here; A05 and A06 are N/A with their reasons. The controls are mostly **reused** from the platform security LLD: the Class.method and sub-task columns are those of this epic's own class that calls or configures the platform class, and the last column names the platform class and method from the register. `New` is used for the two controls the platform does not give (12, 28); row 05 reuses the secrets store port written in LLD-EPIC-TNT-02.

| Code | Control (plain words) | Story or contract | Class.method | Sub-task | Epic criterion | Reuse or new |
|---|---|---|---|---|---|---|
| A01 | Only the Tenant Administrator of the tenant may read or change connectors; refusal logged | US-INT02-002 | ConnectorSettingsReadController.read | ST-INT02-002-BE-07 | AC-SEC-INT02-X-01 | Reuse RouteGuard.canActivate (LLD-EPIC-PLT-01) |
| A01 | A setting, import, layout or customer of another tenant is never returned or changed | US-INT02-002 | ConnectorsTenancyProbe.crossTenantRead | ST-INT02-002-BE-09 | AC-SEC-INT02-X-02 | Reuse TenancyProbe.crossTenantRead (LLD-EPIC-PLT-01) |
| A01 | An import is read, cancelled or repeated only by a Tenant Administrator of its tenant; refusal logged | US-INT02-011 | CustomerImportReportController.readOne | ST-INT02-011-BE-01 | AC-SEC-INT02-X-03 | Reuse HolderPolicy.assertHolder (LLD-EPIC-PLT-01) |
| A01 | New rights of the administrator apply on the next request | US-INT02-002 | ConnectorSettingsReadController.listProviders | ST-INT02-002-BE-07 | AC-SEC-INT02-X-04 | Reuse PermissionResolver.resolve (LLD-EPIC-PLT-01) |
| A02 | Secrets stored encrypted with the key service, each tenant under its own path | US-INT02-004 | ConnectorSecretStore.put | ST-INT02-004-BE-03 | AC-SEC-INT02-X-05 | Reuse SecretsStorePort.put (LLD-EPIC-TNT-02; request R-1 adds read); key from KeyServicePort.getKey (LLD-EPIC-PLT-01) |
| A02 | Secrets come back masked only; none in a response, log, failure record, test result or audit entry | US-INT02-002 | SecretMasker.maskOne | ST-INT02-002-BE-06 | AC-SEC-INT02-X-06 | Reuse ResponseMapper.map (LLD-EPIC-PLT-01) |
| A02 | No real provider key in the repository, images, test data or logs | US-INT02-004 | ConnectorSecretScan.run | ST-INT02-004-BE-04 | AC-SEC-INT02-X-07 | Reuse PipelineGates.secretScan (LLD-EPIC-PLT-01) |
| A02 | Customer file stored encrypted, kept 30 days; names and phone numbers masked in the report | US-INT02-008 | CustomerFileStore.put | ST-INT02-008-BE-06 | AC-SEC-INT02-X-08 | Reuse FileStore.put (LLD-EPIC-PLT-01) |
| A03 | Settings and layouts with a wrong type, length, format or range are refused naming the field | US-INT02-003 | SaveConnectorSettingsDto.schema | ST-INT02-003-BE-02 | AC-SEC-INT02-X-10 | Reuse StrictValidationPipe.transform (LLD-EPIC-PLT-01) |
| A03 | Hostile strings in a setting, cell or search stay plain text; no query is changed | US-INT02-009 | CustomerRowValidator.validate | ST-INT02-009-BE-04 | AC-SEC-INT02-X-11 | Reuse SemgrepInputRules.noBuiltQuery (LLD-EPIC-PLT-01) |
| A03 | A cell that starts with = + - @ or holds markup is stored and shown as text; nothing runs | US-INT02-009 | CellTextPolicy.asText | ST-INT02-009-BE-03 | AC-SEC-INT02-X-12 | New (epic-specific: file cells are specific to this epic) |
| A03 | File of wrong type by content, too large, unsafe name or damaged is refused; accepted file stored outside the web path | US-INT02-008 | CustomerFileCheck.check | ST-INT02-008-BE-05 | AC-SEC-INT02-X-13 | Reuse FileChecker.check (LLD-EPIC-PLT-01) |
| A03 | Line breaks removed or encoded before a value reaches a log line or header | US-INT02-009 | CellTextPolicy.stripLineBreaks | ST-INT02-009-BE-03 | AC-SEC-INT02-X-14 | Reuse SafeHeaderValue.clean (LLD-EPIC-PLT-01) |
| A04 | An import changes state only by an allowed step | US-INT02-008 | CustomerImportStatePolicy.assertAllowed | ST-INT02-008-BE-07 | AC-SEC-INT02-X-15 | Reuse StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01) |
| A04 | A file, Test or save sent twice with the same key has no second effect | US-INT02-008 | CustomerImportController.start | ST-INT02-008-BE-01 | AC-SEC-INT02-X-16 | Reuse IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01) |
| A04 | Size, row, page and rate limits refuse with the standard error | US-INT02-008 | CustomerImportController.start | ST-INT02-008-BE-01 | AC-SEC-INT02-X-17 | Reuse RequestLimitsPolicy.assertWithin (LLD-EPIC-PLT-01) |
| A04 | A short threat note exists with the abuse cases and their controls | US-INT02-005 | ConnectorImportThreatNote.write | ST-INT02-005-IN-01 | AC-SEC-INT02-X-18 | Reuse ThreatNoteTemplate.copyFor (LLD-EPIC-PLT-01) |
| A04 | All writes of an import (and the settings save with its secret write) are one action; a failure undoes all | US-INT02-009 | CustomerImportApplier.apply | ST-INT02-009-BE-06 | AC-SEC-INT02-X-19 | Reuse TransactionHelper.run (LLD-EPIC-PLT-01) |
| A04 | A failed check inside a connector or import guard means refuse | US-INT02-001 | ConnectorFactory.forTenant | ST-INT02-001-BE-06 | AC-SEC-INT02-X-20 | Reuse FailClosedRunner.run (LLD-EPIC-PLT-01) |
| A07 | A sender of the daily file proves who it is and writes only to its own tenant's place | US-INT02-010 | TenantDropPlacePort.authenticateSender | ST-INT02-010-BE-01 | AC-SEC-INT02-X-28 | New (TBD-Future: file transfer not decided, epic point P-4); stand-in InMemoryDropPlace |
| A08 | Only plain data formats with a schema are read; no code or object type from input | US-INT02-008 | CustomerFileCheck.parsePlain | ST-INT02-008-BE-05 | AC-SEC-INT02-X-24 | Reuse PlainDataReader.parse (LLD-EPIC-PLT-01) |
| A08 | Checksum of the stored file checked before import; a changed file is refused | US-INT02-009 | CustomerFileReader.verifyChecksum | ST-INT02-009-BE-02 | AC-SEC-INT02-X-25 | Reuse ChecksumGuard.verify (LLD-EPIC-PLT-01) |
| A09 | No full phone number, name or secret in the logs of an import or connector call | US-INT02-009 | RefusedRowMasker.mask | ST-INT02-009-BE-13 | AC-SEC-INT02-X-09 | Reuse LogMasker.mask (LLD-EPIC-PLT-01) |
| A09 | Audit entry for a connector or secret change, Test, import start or end, refused call; no secret, no customer data | US-INT02-003 | IntegrationAuditRecorder.record | ST-INT02-003-BE-06 | AC-SEC-INT02-X-26 | Reuse AuditWriter.record (LLD-EPIC-PLT-01) |
| A09 | A change or removal of a past audit entry is detected | US-INT02-003 | IntegrationAuditRecorder.record | ST-INT02-003-BE-06 | AC-SEC-INT02-X-27 | Reuse AuditChainVerifier.verify (LLD-EPIC-PLT-01) |
| A10 | Only addresses on the provider list or the configured allow list are called | US-INT02-003 | ConnectorAddressRules.assertAllowed | ST-INT02-003-BE-04 | AC-SEC-INT02-X-21 | Reuse AddressAllowList.assertAllowed (LLD-EPIC-PLT-01) |
| A10 | Slow or failing provider: time limit, failure handled, no provider detail returned | US-INT02-006 | ConnectorCallService.call | ST-INT02-006-BE-07 | AC-SEC-INT02-X-22 | Reuse OutsideCallClient.call (LLD-EPIC-PLT-01) |
| A10 | Retries wait longer and stop; breaker stops calls for a time; calls at once capped | US-INT02-006 | ConnectorCallService.call | ST-INT02-006-BE-07 | AC-SEC-INT02-X-23 | Reuse CircuitBreaker.allow (LLD-EPIC-PLT-01) |
| A05 | Settings and defaults | none | N/A | none | none | Not applicable here: the epic has no security criterion on headers, error detail or debug of its own; the header set, the standard error body and the production start-up check come from the platform for every route (LLD-EPIC-PLT-01 slices 3, 11, 14), and this epic reads its limits from `config/`. |
| A06 | Libraries and versions | none | N/A | none | none | Not applicable here: this epic has no criterion of its own for libraries; the dependency audit, the locked versions and the component list are the platform gates of LLD-EPIC-PLT-01 (slice 15). A new provider kit is added only after that review. |

The platform classes named in the last column are not redesigned here; section 3.4 lists them with their folders. The two `New` rows are in the register of section 3.5 or the requests of section 3.7.

## 8. Integration and Dependencies

### 8.1 What this epic needs from others

| Need | Status | Where used | How reached | Stand-in until it exists |
|---|---|---|---|---|
| Customer record (find by Customer ID, update contact fields) | Exists in LLD-EPIC-CUS-01 (CustomerRepository); two methods missing (request R-5) | Slice 9 | Port `CustomerDirectoryPort`, adapter `CustomerDirectoryAdapter` | InMemoryCustomerDirectory |
| Dealers and vehicle models of the tenant | Exist in LLD-EPIC-TEN-02 (DealerRepository.findByCode) and LLD-EPIC-CUS-03 (VehicleModelCatalogue.resolve) | Slice 9 | Port `ReferenceLookupPort`, adapter `ReferenceLookupAdapter` | InMemoryReferenceLookup |
| Tenant setting for the import switch | TBD-Future (EPIC-TNT-01; request R-6) | Slices 8, 12 | Port `ImportSwitchReaderPort` | InMemoryImportSwitch (off) |
| Queue service, consumer, dead letter, job status | Exist in LLD-EPIC-PLT-02 (QueuePort, JobConsumer, MessageDedupe, JobStatusService) | Slices 6, 8, 9 | Handlers registered by message type; producers write through OutboxWriter | Platform in-memory queue adapter |
| Role to permission mapping for the Tenant Administrator | Exists in LLD-EPIC-STF-01 (RoleCatalogue, StaffRolePermissionReader); permission names to seed (request R-4) | All controllers | RolePermissionReaderPort (platform) | InMemoryRolePermissionReader |
| Secrets store port | Exists in LLD-EPIC-TNT-02; `read` missing (request R-1) | Slice 4 | SecretsStorePort, KeyServiceSecretsStoreAdapter | InMemorySecretsStore |
| Text message port | Exists in LLD-EPIC-CUS-01 (TextMessagePort) | Slice 6 | ConnectorTextMessage bound to the port | InMemoryTextMessage |
| Text message provider, sender and template registration | External, awaited (Q-003, D-09) | Slice 6 | TextMessageProviderAdapter | TextMessageStubAdapter |
| Speech and answer ports; provider pair and data region | SpeechPort written in LLD-EPIC-CUS-05 (ST-CUS05-003-BE-01); answer-engine port TBD-Future (no LanguageModelPort in CUS-05); provider awaited (Q-026) | Slice 6 | SpeechProviderAdapter, AnswerProviderAdapter | Stub adapters |
| Secrets service of the cloud | External, not chosen {blue}(suggested at dependency review){/blue} | Slice 4 | KeyServiceSecretsStoreAdapter | InMemorySecretsStore; key-encrypted file in development |
| File transfer drop place for the daily file | Open (epic point P-4) | Slice 10 | TenantDropPlacePort | InMemoryDropPlace |
| WhatsApp channel and loyalty connector | TBD-Future, later phase (own channel and loyalty system are the first) | Slice 1 | ConnectorKind lists them; choosing them is refused | None needed |

### 8.2 What other epics need from this one

The code sign-in epic (EPIC-CUS-01) sends through `ConnectorTextMessage` (its `TextMessagePort`, slice 6); the assistant epics (EPIC-CUS-04, EPIC-CUS-05) call `ConnectorFactory.forTenant` (slice 1); any message job calls `ConnectorSendPublisher.enqueue` (slice 6). The keys and webhooks epic (EPIC-INT-01) cites `IntegrationAuditRecorder` (slice 3) and the adapter of the secrets store (slice 4). The tenant settings epic (EPIC-TNT-01) supplies the import switch. The registration epic supplies the adapter of `CustomerDirectoryPort`. Order: this epic before the keys and webhooks epic; slices 1 to 6 before the code sign-in is tested against a real provider.

### 8.3 Risks

| Risk | Effect | Answer |
|---|---|---|
| Provider names, sender and data region are not decided (Q-003, Q-026) | The adapters cannot be tested with real services | Adapters are written against the port and tested with the stub adapters; the real adapter is a new file when the provider is known |
| A secret leaks through a log or an error message | A tenant's provider account is misused | SecretMasker in every path; ConnectorSecretScan; the masked-answer tests of slice 2 |
| A bad file overwrites customer data | Wrong names or phones | Row checks, the port that cannot touch progress, one transaction with rollback, the checksum |
| The customer record owner (registration epic) names its methods differently | Adapter work moves | `CustomerDirectoryPort` is ours and small (four methods); the owner writes the adapter |
| Retries without a stored key send a message twice | A customer gets two codes | The send key is the provider's idempotency key; success is marked done in the outbox entry |

## 9. Build order

By dependency, not by story number (sprint allocation comes at sprint planning).

| Step | What | Slices | Needs |
|---|---|---|---|
| 1 | Library, enums, registry, factory, exceptions, config | 1 | platform guards and outbox (PLT-01 slices 1, 5, 6) |
| 2 | Secrets store port, stand-in, path, connector secret store, masker, audit recorder | 4, 2 (masker), 3 (audit) | step 1 |
| 3 | Settings: migration, repository, reader, writer, controllers, DTOs | 2, 3 | step 2 |
| 4 | Provider adapters and stubs, call service, failure log, send publisher and processor | 6 | steps 1 to 3 |
| 5 | Test of a connection and the threat note | 5 | steps 3 and 4 |
| 6 | Layouts, then upload, state policy, file store, import service | 7, 8, 12 | step 3 |
| 7 | Import job, match, applier, ports, refused rows | 9 | step 6 |
| 8 | Result and history | 11 | step 7 |
| 9 | Daily file by schedule | 10 | step 6; the tenant's choice (later) |

The tenancy probe entries (slice 2) and the secret scan (slice 4) are written at step 3 and run in every later build. Slices 7 to 11 are later phase and wait; slices 1 to 6 and 12 are the MVP.

## 10. Test plan summary

Counted from the stories: 12 stories, 95 acceptance criteria, 45 of them security criteria (AC-SEC rows). The security tests (S) come one per criterion from the table of section 7a (28 controls plus 2 N/A). The story test plans are not in the stories file, so the counts below are planned from the slices.

| Type | Tool | Count | Where the result goes |
|---|---|---|---|
| Unit (J) | Vitest, `*.spec.ts` beside the class | 80 files (one per class with logic) | test results folder of the module |
| API (P) | Vitest with supertest, `backend/tests/api` | 9 (one per operation: success, refusal, validation) plus the files named `tests/api/...` in the slices | same |
| Contract (C) | contract test of the API rules | 9 (shape of each answer and of the standard error body) | same |
| Security (S) | the tests of section 7a, `backend/tests/rbac`, `backend/tests/tenancy` | 28 (one per control row) | same |
| Static and configuration (S) | secret scan, rule files, threat note | 3 (secret scan with the connector patterns, threat note, the structure check for the new library) | pipeline reports |
| End-to-end (E) | Playwright, `backend/tests/e2e` | 0 here; the code sign-in journey of EPIC-CUS-01 exercises the connector through its own test | same |
| UX | none | 0 (no screen) | - |
| Workflow (WF-) and integration (IT-) journeys | the owning epics | none counted here; the sign-in journey (one-time code through the connector) and the customer registration journey take part | - |

The dedicated OWASP (O), negative-case (N) and performance (F) suites are listed by name once their skills exist: {blue}O: the 28 criteria; N: one per refusal row of the steps tables (file refused, provider not allowed, import off, repeated key); F: the 50,000-row file within 15 minutes{/blue}.

## 11. Open points

{blue}Each point has a suggested answer; none is confirmed. Points are numbered L-n (this LLD); the epic's own open points keep their P-n numbers in the epic file.{/blue}

| # | Point | Suggested answer |
|---|---|---|
| L-1 | The stories name five libraries (`connectors`, `customer-import`, `files`, `platform`, `api-contract`); the structure document has none of them and plans `integrations` for module M010 | One library `integrations` in the domain layer; add it to `structure.config.json` (sub-task ST-INT02-001-IN-01) |
| L-2 | The secrets store port is written in LLD-EPIC-TNT-02 with put, has and remove only | Add `read` (request R-1); the adapter on the key service is slice 4 here |
| L-3 | The speech, answer and text-message ports belong to the epics that use them, not to this epic | Cited from LLD-EPIC-CUS-01 (written, TextMessagePort ST-CUS01-011-BE-02) and LLD-EPIC-CUS-05 (written, SpeechPort ST-CUS05-003-BE-01, ConversationPort ST-CUS05-005-BE-01); the adapters here follow their method lists |
| L-4 | The one-time code is sent by the send job of LLD-EPIC-CUS-01; the generic connector job here must not duplicate it | `ConnectorTextMessage` serves that job; `ConnectorSendProcessor` serves other message jobs only |
| L-5 | Limits and numbers (10 seconds, 3 tries, 5 MB, 50,000 rows, 30 days, 12 months) | Read from `config/connectors.ts` and `config/customer-import.ts`; values are the suggested ones of the epic |
| L-6 | Two kinds of work in one epic (connectors MVP, import later phase) | Slices 1 to 6 and 12 are built first; slices 7 to 11 wait; the build order of section 9 keeps them apart |
| L-7 | Who may set up connectors: the Tenant Administrator only, or also the Platform Administrator (epic point P-3) | Tenant Administrator in this LLD; adding the Platform Administrator is a permission change, not a code change |
| L-8 | Admin screens for these operations | Phase 2: front-end slices are added in a later version of this LLD; none exist now |

## 12. Version history

| Version | Date | Change |
|---|---|---|
| 0.1 | 29 Dec 2026 | First draft (pass 1) |
| 0.1 rev. S20.1 | 29 Dec 2026 | Section 3a "Libraries from the HLD" and database items added |
