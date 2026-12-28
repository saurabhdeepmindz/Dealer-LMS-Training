# LLD · EPIC-INT-01 Public API, API keys and webhooks

**Version 0.1** · 29 Dec 2026 · Draft for review · Pass 1 (design only; pseudo-code comes after acceptance)  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose, scope, status

This is the Low-Level Design of **EPIC-INT-01**. It designs (1) the **contract discipline** of phase 1: every function is a contract operation with one envelope and one error body, the public path stays closed, the tenant comes from the credential, versions change only in a new version with a notice, and the contract file and reference page are built from the code and never served in production; and (2) the **later phase**: API keys for outside systems (create, list, revoke, change, use and call checks) and signed event messages (webhooks) sent from a queue with retries. Controls that exist in the platform security LLD are **reused by name** and never redesigned; signed inbound calls use `SignatureGuard` and every outside call uses `OutsideCallClient`.

| Item | Value |
|---|---|
| Stories | 12 (US-INT01-001 to 012); 001 to 004 are phase 1 (the contract, the tenant rule, versions, the contract file), 005 to 012 are later phase (API keys and webhooks) |
| Epic criteria | 24 security criteria (AC-SEC-INT01-X-01 to 24), all placed in section 7a and in a slice; 1 catalogue code (A06) has no criterion in this epic and is shown as N/A with its reason |
| Contracts | 9 assumed interfaces, all TBD-Future (none is in the contract files yet); owned here, see section 7 |
| Screens | None. This epic is back end only; there is no front-end slice |
| Sources read | The epic and its 12 stories; the platform security LLD (reuse register and section 7a); the project structure document v0.6 (rules B2 to B19, T1 to T6); the three contract files and the API rules in `docs/openapi`; the back-end starter (libs, apps, config, scripts); the HLD (section 5.5 API, section 13 outside services) |
| Status | Draft v0.1 for review |

**Documents that do not exist yet.** There is **no coding and documentation standard** and **no foundation data model** in this project (those pipeline steps were deferred). So: (1) the limits of this LLD are taken from the skill, **250 lines per class and 30 lines per method**; (2) the trace tags and class block rules are those of the skill; (3) the data this epic needs is listed in the short table of section 5, marked {blue}Suggested - to confirm{/blue}, and moves into the foundation data model when that step is done.

**Paths.** Back-end paths start at `source-code/backend`, front-end paths at `source-code/frontend` (not used here), documents at `docs/` of the repository root. Path words in tables are written from `backend/` (for example `libs/integrations/src/...`).

## 2. Approach in plain words

- **Reuse first.** Guards, the validation pipe, idempotency, audit, rate limit, outside-call client, signature check, outbox and masking come from the platform security LLD (section 3.4). This epic writes only what is specific to keys, webhooks and the contract rules.
- **Phase 1 is rules and tests, not new endpoints.** Stories 001 to 004 add build checks (contract check, breaking-change check, publisher), two small run-time guards (base path, version) and tests. No key is accepted by any operation until the later phase (story 001).
- **One library, `integrations`.** The stories name `libs/api-contract`, `libs/api-keys`, `libs/webhooks` and `libs/platform`; the structure document plans one domain library `integrations` for module M010 (rule B14). Build-time tools are scripts under `backend/scripts/contract/`, not a library (point L-1).
- **Keys are never stored, only their hash.** A key is made from the secure random source, shown once with the no-store header, and kept as a one-way hash plus a short end part. A webhook signing secret goes to the secrets store.
- **The tenant comes from the credential.** A token or a key fixes the tenant for the request; any tenant value in the body, query or address is dropped or refused (slice 2).
- **Webhooks are jobs.** The message is written in the same transaction as the change (outbox), read by the worker as plain data, signed with a time stamp, sent through the outside-call client, and retried with growing waits; a failing address never delays the others.
- **A tenant-given address is not on the platform's allow list.** The registered address is checked by a new policy (`TenantAddressPolicy`) at registration and again at sending; this is a platform class request (R-1).
- **Assume, never block.** Keys and webhooks are later phase and their contract operations do not exist; every contract is TBD-Future and every owner that does not exist yet is reached through a port with a stand-in.
- **Wording.** This is the secure coding baseline; nothing here claims a standard or certificate.

## 3. Reuse and change register

### 3.1 What exists in the source today

| Item | What is there | Action | Why |
|---|---|---|---|
| backend/libs/integrations | Does not exist (planned in the structure document, part 3.3, rule B14) | Add (new library) | Created once by LLD-EPIC-INT-02 (sub-task ST-INT02-001-IN-01); this epic adds its files to it |
| backend/libs/security | Empty module in the application core layer | Extend | Four guards and policies of this epic: `BasePathGuard`, `ApiVersionGuard`, `ApiVersionPolicy`, `ApiKeyGuard`, `TenantFromCredential` (epic-specific, request R-2) |
| backend/libs/messaging | Empty module in the technical layer | Extend | `TenantAddressPolicy` (request R-1) |
| backend/libs/infrastructure | Empty module | Keep | Uses `SecretsStorePort` of LLD-EPIC-INT-02; nothing added here |
| backend/apps/admin-api | `main.ts`, `module.ts`, folders with `.gitkeep` | Keep, extend | `controllers/integrations/` (5 controllers), `dtos/integrations/`, `transformer/` |
| backend/apps/background-worker | `main.ts`, `module.ts`, `services/.gitkeep` | Keep, extend | `processors/webhook-send.processor.ts`, `messages/webhook-send.message.ts` (rule B11) |
| backend/apps/public-api | Does not exist (planned: structure part 3.3) | Add later | Home of the inbound signed route; started when the public path opens (point L-3) |
| backend/config/ | Only `.gitkeep` | Extend | `api-versions.ts` (versions and support end dates), `webhooks.ts` (tries, waits, time limit), `api-keys.ts` (default rate, page size) |
| backend/scripts/ | `check-structure.cjs` only | Extend | `scripts/contract/*.cjs`: contract check, screen path check, breaking-change check, publisher, reference page build |
| backend/migrations/ | Only `.gitkeep` | Extend | Four migrations of this epic (section 5) |
| backend/tests/api, tests/tenancy | Only `.gitkeep` | Extend | Contract, public path, origin, error body, shown-once and log scan tests; tenancy probe entries |
| docs/openapi/ (three contract files, API rules) | `admin.v1.json`, `customer.v1.json`, `public.v1.json`, `_build`, `vendor` | Keep, extend | Support end date field per version (story 003); the nine operations of section 7 are added when the later phase starts |
| frontend/ | Starter shell | Keep, untouched | No screen in this epic; admin screens are phase 2 |
| backend/src (sample Nest app), backend/services/ | Generator sample; folder for another code base | Keep, outside this epic | The conversation chat is a separate code base (B18); this epic adds nothing to it |

### 3.2 Platform and domain

**Platform** (every tenant, every epic): the contract checks, the base path and version guards, `TenantFromCredential`, `ApiKeyGuard`, `TenantAddressPolicy`. **Domain, specific to the programme**: API keys, webhook subscriptions, the event list, the webhook dispatcher and its log. No business rule of the customer or administrator modules is written here; the events (stage completed, certificate issued) are published by the epics that own them.

### 3.3 Story hint and class name

The stories name classes in their hints. Where this LLD uses another name or folder, the table says why. Nothing else changes.

| Story hint | Class in this LLD | Reason |
|---|---|---|
| ApiVersioning and OpenApiPublisher, contract check (libs/api-contract) | Scripts in `backend/scripts/contract/` (ContractCheck, ScreenPathCheck, BreakingChangeCheck, OpenApiPublisher, ReferencePageBuilder) and run-time classes BasePathGuard, ApiVersionPolicy, ApiVersionGuard in `libs/security` | Build tools are not a library (rule B2); run-time guards belong to the application core (B3) |
| TenantFromCredential (libs/api-contract, libs/tenants) | TenantFromCredential in `libs/security` | It uses `TenantContext.run` of the platform; `tenants` is not needed |
| ApiKeyService (libs/api-keys) | ApiKeyService (create, list) and ApiKeyLifecycleService (revoke, change) in `libs/integrations` | Each class stays small; the stories split create and change |
| ApiKeyService and WebhookSubscriptionService for secrets (story 007) | KeySecretMaker and WebhookSecretService | Making and storing a secret is one small job apart from the service that uses it |
| KeyRateLimiter and UsageCounter (libs/api-keys, libs/platform) | KeyRateLimiter, UsageCounter and ApiKeyAuthService in `libs/integrations`; ApiKeyGuard in `libs/security` | `libs/platform` is not in the structure; the guard sits in the application core |
| WebhookSubscriptionService (libs/webhooks) | Same name in `libs/integrations` | One library for module M010 |
| WebhookDispatcher (libs/webhooks, apps/background-worker) | WebhookDispatcher (library) and WebhookSendProcessor (worker) | Rule B11: the runner of a job is a processor |
| WebhookLog (libs/webhooks) | WebhookLog in `libs/integrations` | No change except the library |

### 3.4 Platform classes reused (from LLD-EPIC-PLT-01)

Nothing below is redesigned. Names, folders and methods are those of the section 3 register of the platform security LLD; this epic only calls them or configures them.

| Platform class | Folder | Methods | Called by (this epic) |
|---|---|---|---|
| AccessDeniedException | `backend/libs/security/src/errors/` | (403 standard error) | TenantFromCredential |
| AccessTokenService | `backend/libs/core/src/services/` | issue, verify | BasePathGuard, TenantFromCredential |
| AuditWriter | `backend/libs/audit/src/services/` | record, recordRefusal | ApiKeyLifecycleService, ApiKeyService, WebhookSubscriptionService |
| BaseException | `backend/libs/common/src/errors/` | toBody | ErrorBodyContract |
| BaseModel | `backend/libs/database/src/models/` | forTenant, $beforeInsert | ApiKey, ApiKeyUsage, ApiKeyUsageReport, WebhookLog, WebhookMessage, WebhookSubscription |
| CachePort | `backend/libs/infrastructure/src/ports/` | incrementWithExpiry, setIfAbsent, get | KeyRateLimiter, UsageCounter |
| ConcurrencyCap | `backend/libs/messaging/src/services/` | acquire, release | WebhookSendProcessor |
| CorsAllowList | `backend/libs/security/src/services/` | isAllowed | OriginRefusedSpec |
| FailClosedRunner | `backend/libs/security/src/services/` | run | ApiKeyGuard, ApiVersionGuard, BasePathGuard |
| HmacSigner | `backend/libs/common/src/services/` | sign, verify | WebhookSigner |
| IdempotencyInterceptor | `backend/libs/core/src/interceptors/` | intercept | ApiKeyController, ApiKeyLifecycleController, WebhookController |
| IdempotencyRecordRepository | `backend/libs/core/src/repositories/idempotency-record/` | find, save, purgeOlderThan | ApiKeyService |
| IllegalTransitionException | `backend/libs/core/src/errors/` | (409) | KeyStatusPolicy |
| KeyServicePort | `backend/libs/infrastructure/src/ports/` | getKey, currentKeyId | WebhookSecretService |
| LogMasker | `backend/libs/common/src/services/` | mask, maskLine | SafeErrorText, SecretLogScan |
| MaskedLogger | `backend/libs/observability/src/services/` | log, warn, error | SecretLogScan, WebhookDispatcher |
| NeutralAnswerPolicy | `backend/libs/identity/src/policies/` | respond | ApiKeyAuthService |
| NoStoreInterceptor | `backend/libs/security/src/interceptors/` | intercept | ApiKeyController, ShownOnceSpec, WebhookController |
| OutboxWriter | `backend/libs/database/src/services/` | add | WebhookEventPublisher |
| OutsideAddresses | `backend/config/` | (constant) | TenantAddressPolicy |
| OutsideCallClient | `backend/libs/messaging/src/services/` | call | WebhookDispatcher |
| PermissionChangeRecorder | `backend/libs/security/src/services/` | record | ApiKeyLifecycleService |
| PipelineGates | `(named in section 7a of the platform LLD)` | branchRules | SecretLogScan |
| PlainDataReader | `backend/libs/core/src/services/` | parse | WebhookSendMessage, WebhookSendProcessor |
| PublicRoutes | `backend/config/` | (constant: list of method and path) | PublicPathClosed |
| RateLimitGuard | `backend/libs/security/src/guards/` | canActivate | ApiKeyController |
| RateLimiter | `backend/libs/security/src/services/` | hit, peek | FailedKeyWatch, KeyRateLimiter |
| ReplayGuard | `backend/libs/security/src/services/` | checkAndRemember | InboundEventController |
| RequestLimitsPolicy | `backend/libs/security/src/policies/` | assertWithin | KeyRateLimiter |
| RequirePermission | `backend/libs/security/src/decorators/` | forRoute | ApiKeyController, ApiKeyLifecycleController, ApiKeyUsageController, WebhookController, WebhookLogController |
| ResponseMapper | `backend/libs/core/src/services/` | map | ApiKeyTransformer, ShownOnceSpec, WebhookTransformer |
| RetryPolicy | `backend/libs/messaging/src/policies/` | nextDelay, canRetry | WebhookRetryPolicy |
| RouteGuard | `backend/libs/security/src/guards/` | canActivate, readCaller | ApiKeyController, ApiKeyLifecycleController, ApiKeyUsageController, WebhookController, WebhookLogController |
| RouteInventory | `backend/tests/api/` | collect, assertGuardedOrPublic | PublicPathClosed |
| SafeHeaderValue | `backend/libs/common/src/services/` | clean | SafeErrorText |
| SecureBootstrap | `backend/libs/core/src/services/` | apply | NoReferenceInProduction |
| SecureRandom | `backend/libs/common/src/services/` | bytes, token, digits | KeySecretMaker |
| SecurityConfig | `backend/config/` | lockout, session, cookie, limits, retry | ApiVersions |
| SecurityEventEmitter | `backend/libs/observability/src/services/` | emit | FailedKeyWatch, TenantFromCredential, WebhookDispatcher, WebhookSendProcessor |
| SecurityHeadersInterceptor | `backend/libs/security/src/interceptors/` | intercept | ApiKeyGuard |
| SignatureGuard | `backend/libs/security/src/guards/` | canActivate | InboundEventController |
| SignatureVerifier | `backend/libs/security/src/services/` | verify | WebhookSigner |
| SortFilterWhitelist | `backend/libs/core/src/services/` | assertSort, assertFilter | ApiKeyListFields, ApiKeyListQueryDto, WebhookLogFields, WebhookLogQueryDto |
| StandardErrorFilter | `backend/libs/core/src/filters/` | catch | ErrorBodyContract |
| StartupCheck | `backend/libs/core/src/services/` | run | NoReferenceInProduction |
| StatusTransitionPolicy | `backend/libs/core/src/policies/` | assertAllowed | KeyStatusPolicy |
| StrictValidationPipe | `backend/libs/core/src/pipes/` | transform | ApiKeyListQueryDto, ApiKeyUsageQueryDto, ChangeApiKeyDto, CreateApiKeyDto, RegisterWebhookDto, WebhookLogQueryDto |
| TenancyProbe | `backend/tests/tenancy/` | crossTenantRead, crossTenantWrite | IntegrationsTenancyProbe |
| TenantContext | `backend/libs/database/src/` | run, current, requireTenant | ApiKeyAuthService, ApiKeyUsageReport, TenantFromCredential, WebhookLog, WebhookSecretService |
| TenantPolicyBuilder | `backend/libs/database/src/utils/` | apply | CreateApiKeyMigration, CreateApiKeyUsageMigration, CreateWebhookMessageMigration, CreateWebhookSubscriptionMigration |
| TokenFactory | `backend/libs/common/src/services/` | create, hashForStore | ApiKeyAuthService, KeySecretMaker |
| TransactionHelper | `backend/libs/database/src/services/` | run, afterCommit | ApiKeyLifecycleService, ApiKeyService, WebhookEventPublisher, WebhookSubscriptionService |
| TransitionTable | `backend/libs/core/src/interfaces/` | (interface) | KeyStatusPolicy |
| ValidationFailedException | `backend/libs/core/src/errors/` | (422, fields) | AllowedActionList, CreateApiKeyDto, RegisterWebhookDto |

### 3.5 Classes of this epic that other epics call (reuse register of this epic)

| Class | Folder | Methods | How an epic uses it | Action | Sub-task |
|---|---|---|---|---|---|
| BasePathGuard | `libs/security/src/guards/` | canActivate | Registered once per app by SecureBootstrap; refuses a token of one base path used on another. | epic-specific | ST-INT01-001-BE-01 |
| TenantFromCredential | `libs/security/src/services/` | fix, refuseRequestTenant | Called by the token guard and by ApiKeyGuard after a credential is verified; sets the tenant for the request. For a signed callback route the tenant comes from TenantResolverPort.resolveFromKeyId. | epic-specific | ST-INT01-002-BE-01 |
| ApiVersions | `config/` | list | Add a line per version: path, published date, support end date (at least 6 months after the notice). | epic-specific | ST-INT01-003-BE-01 |
| ApiVersionGuard | `libs/security/src/guards/` | canActivate | Registered once per app; refuses a retired version and names the new one. | epic-specific | ST-INT01-003-BE-03 |
| IntegrationKeyPermissions | `libs/integrations/src/constants/` | names | The permission names (`api-keys.manage`, `webhooks.manage`) the staff epic seeds for the Tenant Administrator (request R-4). | epic-specific | ST-INT01-005-BE-04 |
| TenantLimitPort | `libs/integrations/src/ports/` | maxKeyRate | Implemented by the tenant limits epic (TBD-Future); a key rate is checked against it. | epic-specific | ST-INT01-006-BE-05 |
| ApiKeyGuard | `libs/security/src/guards/` | canActivate | Put on a public-path operation that accepts a key (later phase; none in phase 1). | epic-specific | ST-INT01-008-BE-01 |
| WebhookEventList | `libs/integrations/src/constants/` | names, isKnown | Add an event name when its source epic exists and the tenant confirms it (first: stage completed, certificate issued). | epic-specific | ST-INT01-010-BE-04 |
| TenantAddressPolicy | `libs/messaging/src/policies/` | assertPublicHttps, resolvePublic | Call assertPublicHttps(address) for any address a tenant gives; used at registration and again by OutsideCallClient at sending (request R-1). | add to platform | ST-INT01-010-BE-05 |
| WebhookEventPublisher | `libs/integrations/src/services/` | publish | Call publish(eventType, data) inside the transaction that makes the change; one queue message is written for each registered address that chose the event. | epic-specific | ST-INT01-011-BE-01 |
| InboundEventController | `apps/public-api/src/controllers/integrations/` | receive | TBD-Future stand-in route: shows how a signed inbound call (for example a provider report) is received; the real routes belong to the epics that need them. | epic-specific | ST-INT01-011-BE-10 |

### 3.6 Classes cited from other epics (not designed here)

| Class | Owner (LLD) | Used by | Stand-in until the owner LLD exists |
|---|---|---|---|
| SecretsStorePort (put, has, remove), InMemorySecretsStore | LLD-EPIC-TNT-02 (ST-TNT02-002-BE-10, -11); `read` and the adapter added by LLD-EPIC-INT-02 (request R-1 there) | WebhookSecretService | InMemorySecretsStore |
| IntegrationAuditRecorder (wrapper of AuditWriter.record) | LLD-EPIC-INT-02 (slice 3) | ApiKeyService, ApiKeyLifecycleService, WebhookSubscriptionService | A one-method fake in the tests |
| Tenant limit of calls per minute for a key (`TenantLimitPort.maxKeyRate`, ours) | LLD-EPIC-TNT-02 (TenantLimitService.read, LimitChecker.mayUse) carries no key-rate limit: request R-5 | KeyRateLimiter, ApiKeyLifecycleService, ApiKeyUsageReport | FixedTenantLimit (a constant), slice 6 |
| RoleCatalogue and StaffRolePermissionReader (permissions of the Tenant Administrator as data) | LLD-EPIC-STF-01 (ST-STF01-009-BE-01) | all controllers (through RouteGuard) | InMemoryRolePermissionReader (platform). Request R-4: the permission names are seeded there |
| JobConsumer (handler registered by message type), MessageEnvelope, MessageDedupe.claim, QueuePort.moveToDeadLetter | LLD-EPIC-PLT-02 (ST-PLT02-008-BE-01 to 14) | WebhookSendProcessor, WebhookEventPublisher | The platform outbox and the in-memory queue adapter of that LLD |
| TenantResolverPort.resolveFromKeyId (tenant of a signed callback route) | LLD-EPIC-PLT-02 (ST-PLT02-003-BE-07) | InboundEventController | The test sets the tenant directly |
| Event publishers: stage completed (learning stages epic), certificate issued (certificate epic) | Stage completed: `StageCompletionService.complete`, LLD-EPIC-CUS-03 (ST-CUS03-006-BE-04); certificate issued: `CertificateIssueService.issueIfEligible`, LLD-EPIC-CUS-07 (ST-CUS07-001-BE-13). Both LLDs are written; neither names a call to `WebhookEventPublisher.publish` yet (open point for their owners) | They call WebhookEventPublisher.publish inside their own transaction | Tests call publish directly |
| AccessTokenService.verify (audience of the token) | LLD-EPIC-PLT-01 (platform register) | BasePathGuard, TenantFromCredential | none needed |

### 3.7 Requests to the platform (class missing or to extend)

The owner of the platform security LLD decides once whether the register grows. Until then the epic carries the class as written below.

| Request | Why | Suggested home | Written here as |
|---|---|---|---|
| R-1 TenantAddressPolicy (assertPublicHttps) and an `addressPolicy` option of OutsideCallClient.call | AddressAllowList holds a configured list; a webhook address is given by the tenant, so it must be checked as a secure public address (https, public host, no private or internal range, no redirect to one) at registration and at sending. `OutsideCallClient.call` needs to accept this policy instead of the configured list for these calls | `libs/messaging/src/policies/` (beside AddressAllowList) | TenantAddressPolicy in slice 10 (New, add to platform); WebhookDispatcher passes it to the client in slice 11 |
| R-2 Run-time classes of the contract rules: BasePathGuard, ApiVersionGuard, ApiVersionPolicy, ApiKeyGuard, TenantFromCredential | The platform LLD registers guards in `libs/security` and says an epic adds attributes, not checks; these five are checks that every app registers | `libs/security` (guards, policies, services) as written here; registered through `SecureBootstrap.apply` | Slices 1, 2, 3, 8 (epic-specific; promote to the platform register when accepted) |
| R-3 SecretsStorePort.read(path) | LLD-EPIC-TNT-02 defines put, has and remove; the dispatcher must read the signing secret to sign (criterion 18). Requested in LLD-EPIC-INT-02 (R-1 there) | Owner of LLD-EPIC-TNT-02 | Cited, not written here |
| R-4 Permission names `api-keys.manage` and `webhooks.manage` in the role rows | RouteGuard reads a permission name; the roles are data in `staff_role` (LLD-EPIC-STF-01), changed by a migration | Seed rows of LLD-EPIC-STF-01 | `IntegrationKeyPermissions` constant in slice 5 |
| R-5 A key-rate limit per tenant in the limits epic | A key rate must stay within the tenant limit (story 009); the limits epic has capability limits but no call-rate limit | LLD-EPIC-TNT-02 (`TenantLimitService.read` carries one more value) | `TenantLimitPort` with a constant stand-in (slice 6) |

## 3a. Libraries from the HLD

Added in sprint S20.1 (HLD v3; `docs/foundation/stack-map.json`; check: `check_stack.py`). A library here is not hand-made and not swapped without the owner's decision.

| Concern | Library | How this epic uses it |
|---|---|---|
| Data access | `objection` 3 on `knex` 3, `pg` | Models extend the ORM base model; a repository keeps its contract and its `database.ts` uses Knex. No hand-written SQL interface, no Prisma |
| Request checks | `class-validator`, `class-transformer` | DTOs; unknown fields refused |
| API description | `@nestjs/swagger` | Controllers and DTOs; the contract file stays the source |
| Tokens | `@nestjs/jwt` | Access and refresh tokens; keys from the secrets store |

**Database items.** Tables of section 5: `api_key`, `api_key_usage`, `webhook_subscription`, `webhook_message`. For each table this epic owns: a Knex migration with a timestamp name (up and down), a row-level policy through `TenantPolicyBuilder` when the table holds tenant data, an ObjectionJS model, a repository on Knex behind its contract, wiring at run time, and an integration test on PostgreSQL run as the application role (not superuser, not table owner).

## 4. Architecture

### 4.1 Back-end layers and classes

```mermaid
flowchart TB
  subgraph APPS["apps"]
    ADM["admin-api: controllers/integrations (5 controllers)"]
    PUB["public-api (later): inbound signed route, key-checked operations"]
    BGW["background-worker: WebhookSendProcessor"]
  end
  subgraph CORE["application core: libs/security (platform and this epic)"]
    PLAT["RouteGuard, RateLimitGuard, SignatureGuard, StrictValidationPipe, IdempotencyInterceptor, StandardErrorFilter (platform, reused)"]
    NEWC["BasePathGuard, ApiVersionGuard, ApiVersionPolicy, ApiKeyGuard, TenantFromCredential (this epic)"]
  end
  subgraph DOM["domain: libs/integrations"]
    KEY["ApiKeyService, ApiKeyLifecycleService, ApiKeyAuthService, KeyRateLimiter, UsageCounter, FailedKeyWatch, KeySecretMaker, ApiKeyUsageReport"]
    WH["WebhookSubscriptionService, WebhookSecretService, WebhookEventPublisher, WebhookDispatcher, WebhookSigner, WebhookRetryPolicy, WebhookLog"]
  end
  subgraph TECH["technical"]
    MSG["libs/messaging: TenantAddressPolicy (new), OutsideCallClient (platform)"]
    DBL["libs/database: TransactionHelper, OutboxWriter (platform)"]
    AUD["libs/audit and libs/observability (platform)"]
  end
  subgraph BASE["base: libs/common"]
    CMN["SecureRandom, TokenFactory, HmacSigner, LogMasker (platform)"]
  end
  subgraph BUILD["build time: backend/scripts/contract"]
    SCR["ContractCheck, ScreenPathCheck, BreakingChangeCheck, OpenApiPublisher, ReferencePageBuilder"]
  end
  ADM --> CORE
  PUB --> CORE
  ADM --> DOM
  BGW --> DOM
  PUB --> DOM
  CORE --> DOM
  DOM --> TECH
  TECH --> BASE
  DOM --> BASE
  SCR -.reads.-> OPENAPI["docs/openapi contract files"]
```

An arrow means "may import". `integrations` is a domain library and may use the technical libraries and `common`, never `core` or `security` (rule B3); the guards that check a key or a version therefore sit in `libs/security` and call the domain services. The build scripts are outside the layers: they read the contract files and fail the build, they do not run in production.

### 4.2 Life of an API key (the one lifecycle of this epic)

```mermaid
stateDiagram-v2
  [*] --> Active: ApiKeyService.create
  Active --> Active: ApiKeyLifecycleService.changeRights
  Active --> Revoked: ApiKeyLifecycleService.revoke
  Revoked --> Revoked: revoke repeated (success, no change)
  Revoked --> [*]
```

### 4.3 Front-end folders

None. The epic has no screen. Admin screens for these operations are phase 2 and will get their own slices in a later version of this LLD (they will call the operations of section 7 through the front-end service layer).

## 5. Data

The foundation data model does not exist yet (step deferred). {blue}Suggested - to confirm: the tables this epic needs, to be merged into the foundation data model later. Every tenant-owned table has `tenant_id` (T1) and a row-level policy added by `TenantPolicyBuilder.apply`.{/blue}

{blue}

| Table | Library (owner) | Main columns | Rule | Criteria |
|---|---|---|---|---|
| api_key | libs/integrations | id, tenant_id, name, key_hash, key_end, allowed_actions (json), rate_per_minute, status (active, revoked), created_by, created_at, revoked_at, last_used_at | Unique on key_hash; the key itself is never stored; a revoked key never goes back to active | 03, 06, 10, 12 |
| api_key_usage | libs/integrations | key_id, tenant_id, day, calls, refused | One row per key and day; counters raised on every call | 11 |
| webhook_subscription | libs/integrations | id, tenant_id, address, events (json), secret_ref, created_by, created_at, removed_at | The signing secret is not here, only its path in the secrets store | 06, 23 |
| webhook_message | libs/integrations | id, tenant_id, subscription_id, event_id, event_type, state (queued, sent, retried, failed), tries, next_try_at, answer_code, safe_last_error, created_at | Same tenant as the subscription (checked at send); the event id is stable so a receiver can ignore a second copy | 19, 22, 24 |
| audit_entry (platform) | libs/audit | see LLD-EPIC-PLT-01 | Written through AuditWriter (via IntegrationAuditRecorder); append only | 21 |

{/blue}

Read and write per story (tables of other epics are read only):

| Story | Reads | Writes |
|---|---|---|
| 001 | contract files (build time) | none |
| 002 | tenant column of every tenant-owned record (through the platform filter) | none |
| 003 | contract files and the last published file (build time) | none |
| 004 | contract files (build time) | built files (OpenAPI file, offline reference page) |
| 005 | api_key, idempotency_record | api_key, audit_entry, idempotency_record |
| 006 | api_key | api_key (status, rights), audit_entry |
| 007 | none | api_key (hash and end part), secrets store (webhook signing secret) |
| 008 | api_key, api_key_usage, cache counters | api_key (last used), api_key_usage, security log |
| 009 | api_key, api_key_usage, tenant limit (through the port) | api_key (rate) |
| 010 | webhook_subscription | webhook_subscription, secrets store, audit_entry |
| 011 | webhook_subscription, webhook_message, secrets store | webhook_message, outbox_entry |
| 012 | webhook_message | none |

## 6. Slices

This epic has no screens, so a **slice is one story** with its classes. 12 slices, 72 files (sub-tasks), 72 classes. Sub-task kinds: **BE** back-end code (66), **IN** infrastructure, pipeline, rule and document items (6; {blue}Suggested - to confirm: as in the platform LLD, IN is also used for items that are not application code{/blue}). A migration file is listed as a class named `<Name>Migration` so that it has an ID. Each class is planned within 250 lines and each method within 30 lines. Phases follow the story titles.

### Slice 1: Every screen function is a contract operation with one envelope and error body; the public path stays closed (US-INT01-001)

Story: Every screen function is a contract operation with one envelope and error body, and the public path stays closed (Phase 1). Size: Medium. Security criteria of the story: 15 (AC-SEC-INT01-X-nn). Controls placed in this slice (section 7a rows): 15. The other criteria of the story are served by the class of the slice named in section 7a.

Phase 1. TBD-INT01-C01 is named by the story only as the assumed interface of the later phase; this slice owns no operation.

| Sub-task | File | Class: methods | Criteria | Contract | Calls (platform classes) | Action |
|---|---|---|---|---|---|---|
| ST-INT01-001-IN-01 | `scripts/contract/contract-check.cjs` | ContractCheck: run, collectMisses | - | - | - | new |
| ST-INT01-001-IN-02 | `scripts/contract/screen-path-check.cjs` | ScreenPathCheck: run | - | - | - | new |
| ST-INT01-001-BE-01 | `libs/security/src/guards/base-path.guard.ts` | BasePathGuard: canActivate | - | - | FailClosedRunner, AccessTokenService | new |
| ST-INT01-001-BE-02 | `tests/api/error-body-contract.spec.ts` | ErrorBodyContract: assertShape, assertNoInternalDetail | 15 | - | StandardErrorFilter, BaseException | new |
| ST-INT01-001-BE-03 | `tests/api/public-path-closed.spec.ts` | PublicPathClosed: assertOnlyKnownOperations, assertNoKeyAccepted | - | - | RouteInventory, PublicRoutes | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| ContractCheck.run | 1 Read the three contract files. 2 For each operation check id, method, path, roles, errors and example; collect the misses. 3 **Stop the build if anything is missing or unknown.** 4 ScreenPathCheck.run compares the paths used by the screens (front-end service layer) with the contract paths and stops the build on a path that is not in the contract. | ScreenPathCheck.run |
| BasePathGuard.canActivate | 1 Read the base path of the request (customer, admin, public) and the audience of the verified token (AccessTokenService.verify). 2 **Refuse with the standard error when they do not match (a customer token on the admin path).** 3 The check runs inside FailClosedRunner.run: if it cannot decide, refuse. | AccessTokenService.verify, FailClosedRunner.run |
| ErrorBodyContract.assertNoInternalDetail | 1 For each app provoke a failure of every kind (validation, refusal, unknown error). 2 **Assert the body is the standard error (code, message, requestId, fields) and holds no stack, query text or library name** (StandardErrorFilter.catch). | StandardErrorFilter.catch |
| PublicPathClosed.assertNoKeyAccepted | 1 List the operations of the public contract: only the certificate check (API-PUB-01) and the health probes (API-HLT-01, API-HLT-02). 2 Send a request with an API key header to every operation. 3 Assert it is refused: no key is accepted in phase 1. | RouteInventory.collect |

### Slice 2: The tenant of every call comes from the token or key, never from the request (US-INT01-002)

Story: The tenant of every call comes from the token or key, never from the request (Phase 1). Size: Medium. Security criteria of the story: 01, 02 (AC-SEC-INT01-X-nn). Controls placed in this slice (section 7a rows): 01, 02. The other criteria of the story are served by the class of the slice named in section 7a.

Phase 1. The story tests the behaviour; the filter itself is the platform's (BaseModel, RlsSession).

| Sub-task | File | Class: methods | Criteria | Contract | Calls (platform classes) | Action |
|---|---|---|---|---|---|---|
| ST-INT01-002-BE-01 | `libs/security/src/services/tenant-from-credential.service.ts` | TenantFromCredential: fix, refuseRequestTenant | 01, 02 | - | TenantContext, AccessTokenService, SecurityEventEmitter, AccessDeniedException | new |
| ST-INT01-002-BE-02 | `tests/tenancy/integrations-tenancy.spec.ts` | IntegrationsTenancyProbe: crossTenantRead, crossTenantWrite | 02 | - | TenancyProbe | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| TenantFromCredential.fix | 1 Take the tenant from the verified token or key (never from the request). 2 **When no valid credential exists: refuse with the standard error and write the security entry (SecurityEventEmitter.emit).** 3 Fix the tenant for the rest of the request with TenantContext.run. 4 Call refuseRequestTenant. | AccessTokenService.verify, TenantContext.run, SecurityEventEmitter.emit |
| TenantFromCredential.refuseRequestTenant | 1 Look for a tenant id in the body, query and address. 2 **Drop it, or refuse the call with the standard error when it differs from the credential's tenant.** 3 Every read, search and count already carries the tenant filter (BaseModel.forTenant); a foreign record gives the same answer as a missing one. | BaseModel.forTenant, AccessDeniedException |
| IntegrationsTenancyProbe.crossTenantRead | Add each tenant-owned resource of this epic (api_key, api_key_usage, webhook_subscription, webhook_message) to the platform tenancy probe: a caller or key of tenant A asks for the id of a record of tenant B and gets nothing. | TenancyProbe.crossTenantRead |

### Slice 3: Breaking changes only in a new version, with a support time and a notice (US-INT01-003)

Story: Breaking changes only in a new version, with a support time and a notice (Phase 1). Size: Medium. Security criteria of the story: 20 (AC-SEC-INT01-X-nn). Controls placed in this slice (section 7a rows): 20. The other criteria of the story are served by the class of the slice named in section 7a.

Phase 1. The support end date needs a place in the contract file (field `SupportEndField`, {blue}suggested: an extension property per version in each contract file{/blue}); until the contract adds it the field is assumed (TBD-INT01-C01). {blue}12 months of support and a notice of 6 months{/blue} are the epic's suggested values (P-3).

| Sub-task | File | Class: methods | Criteria | Contract | Calls (platform classes) | Action |
|---|---|---|---|---|---|---|
| ST-INT01-003-IN-01 | `scripts/contract/breaking-change-check.cjs` | BreakingChangeCheck: run, diffFields, checkEndDate | 20 | - | - | new |
| ST-INT01-003-BE-01 | `config/api-versions.ts` | ApiVersions: list | - | - | SecurityConfig | new |
| ST-INT01-003-BE-02 | `libs/security/src/policies/api-version.policy.ts` | ApiVersionPolicy: assertSupported, endDateOf | 12 | - | - | new |
| ST-INT01-003-BE-03 | `libs/security/src/guards/api-version.guard.ts` | ApiVersionGuard: canActivate | 12 | - | FailClosedRunner | new |
| ST-INT01-003-IN-02 | `docs/openapi/support-end-field` | SupportEndField: declare | - | - | - | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| BreakingChangeCheck.run | 1 Load the last published contract file and the new one. 2 diffFields lists removed, renamed or newly required fields and changed rules. 3 **If any is found inside the same version, stop the build.** 4 checkEndDate: for a new version the end date of the old one is stated and at least 6 months ahead. | ApiVersions.list |
| ApiVersionGuard.canActivate | 1 Read the version of the path. 2 ApiVersionPolicy.assertSupported(basePath, version). 3 **A retired version is refused with the standard error that names the new version; the check runs inside FailClosedRunner.run.** | ApiVersionPolicy.assertSupported, FailClosedRunner.run |

### Slice 4: Contract file and reference page are built from the code and are not served by production (US-INT01-004)

Story: Contract file and reference page are built from the code and are not served by production (Phase 1). Size: Medium. Security criteria of the story: 13, 14, 15 (AC-SEC-INT01-X-nn). Controls placed in this slice (section 7a rows): 13, 14. The other criteria of the story are served by the class of the slice named in section 7a.

Phase 1. The place of a hosted page for developers is not decided (epic P-4); {blue}suggested: the offline page with the contract; a hosted page only from a separate test address with test keys{/blue}. Criterion 15 (failure body) is also served here by the contract file's error schema, tested in slice 1.

| Sub-task | File | Class: methods | Criteria | Contract | Calls (platform classes) | Action |
|---|---|---|---|---|---|---|
| ST-INT01-004-IN-01 | `scripts/contract/openapi-publish.cjs` | OpenApiPublisher: build, compareWithRunning | 13 | - | - | new |
| ST-INT01-004-IN-02 | `scripts/contract/reference-page-build.cjs` | ReferencePageBuilder: build | 13 | - | - | new |
| ST-INT01-004-BE-01 | `tests/api/no-reference-in-production.spec.ts` | NoReferenceInProduction: assertNoPage, assertNoDebugRoute | 13 | - | StartupCheck, SecureBootstrap | new |
| ST-INT01-004-BE-02 | `tests/api/origin-refused.spec.ts` | OriginRefusedSpec: assertRefused | 14 | - | CorsAllowList | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| OpenApiPublisher.build | 1 Build the OpenAPI file of each base path from the code annotations. 2 compareWithRunning: **stop the build if the file and the running code differ.** 3 ReferencePageBuilder.build makes the offline page from the file and packages it with the contract. | ContractCheck.run |
| NoReferenceInProduction.assertNoPage | 1 Start the app with the production settings (StartupCheck.run). 2 **Assert that no route serves the reference page, the OpenAPI file or a debug endpoint; the contract file is the only description given.** | StartupCheck.run, SecureBootstrap.apply |
| OriginRefusedSpec.assertRefused | 1 Call from a browser origin that is not on the list. 2 **Assert the call is refused (CorsAllowList.isAllowed).** | CorsAllowList.isAllowed |

### Slice 5: Tenant Administrator creates and lists API keys (US-INT01-005)

Story: Tenant Administrator creates and lists API keys (Later phase). Size: High. Security criteria of the story: 03, 08, 09, 10, 21 (AC-SEC-INT01-X-nn). Controls placed in this slice (section 7a rows): 03, 08, 09, 10, 21. The other criteria of the story are served by the class of the slice named in section 7a.

Later phase. Contracts TBD-INT01-C01 and C02. The list of allowed actions is not defined yet (epic P-1); `AllowedActionList` holds the assumed list ({blue}the operations the tenant chooses to open{/blue}).

| Sub-task | File | Class: methods | Criteria | Contract | Calls (platform classes) | Action |
|---|---|---|---|---|---|---|
| ST-INT01-005-BE-01 | `migrations/YYYYMMDDHHmm_create_api_key.ts` | CreateApiKeyMigration: up, down | - | - | TenantPolicyBuilder | new |
| ST-INT01-005-BE-02 | `libs/integrations/src/models/api-key.model.ts` | ApiKey: (model) | - | - | BaseModel | new |
| ST-INT01-005-BE-03 | `libs/integrations/src/repositories/api-key/contract.ts` | ApiKeyRepository: insert, findByHash, findById, listForTenant, markRevoked, updateRights, touchLastUsed | - | - | - | new |
| ST-INT01-005-BE-04 | `libs/integrations/src/constants/integration-key-permissions.constant.ts` | IntegrationKeyPermissions: names | 03 | - | - | new |
| ST-INT01-005-BE-05 | `libs/integrations/src/constants/allowed-action-list.constant.ts` | AllowedActionList: names, assertAllValid | 08 | - | ValidationFailedException | new |
| ST-INT01-005-BE-06 | `libs/integrations/src/constants/api-key-list-fields.constant.ts` | ApiKeyListFields: names | 09 | - | SortFilterWhitelist | new |
| ST-INT01-005-BE-07 | `libs/integrations/src/services/api-key.service.ts` | ApiKeyService: create, list | 10, 21 | - | TransactionHelper, IdempotencyRecordRepository, AuditWriter | new |
| ST-INT01-005-BE-08 | `apps/admin-api/src/controllers/integrations/api-key.controller.ts` | ApiKeyController: create, list | 03, 07 | TBD-INT01-C01, TBD-INT01-C02 | RouteGuard, RequirePermission, IdempotencyInterceptor, NoStoreInterceptor, RateLimitGuard | new |
| ST-INT01-005-BE-09 | `apps/admin-api/src/dtos/integrations/create-api-key.dto.ts` | CreateApiKeyDto: schema | 08 | - | StrictValidationPipe, ValidationFailedException | new |
| ST-INT01-005-BE-10 | `apps/admin-api/src/dtos/integrations/api-key-list-query.dto.ts` | ApiKeyListQueryDto: schema | 09 | - | StrictValidationPipe, SortFilterWhitelist | new |
| ST-INT01-005-BE-11 | `apps/admin-api/src/transformer/api-key.transformer.ts` | ApiKeyTransformer: toListItem, toCreated | - | - | ResponseMapper | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| ApiKeyController.create | 1 **Refuse when the caller is not a Tenant Administrator of the tenant (RouteGuard with `api-keys.manage`; the hidden button protects nothing).** 2 **Idempotency-Key: a repeat returns the first result; no second key is made.** 3 Validate the body (CreateApiKeyDto: name 1 to 80 as plain text, at least one allowed action, all on the list, rate within the tenant limit). 4 Call ApiKeyService.create. 5 **The answer carries the no-store header (NoStoreInterceptor).** | RouteGuard.canActivate, IdempotencyInterceptor.intercept, ApiKeyService.create, NoStoreInterceptor.intercept |
| ApiKeyService.create | 1 AllowedActionList.assertAllValid. 2 KeySecretMaker.makeKey (slice 7) gives the key; keep only hashKey and endPart. 3 **TransactionHelper.run: insert the api_key row and IntegrationAuditRecorder.record (who, what, tenant, when) in the same transaction (the recorder is cited from LLD-EPIC-INT-02).** 4 Return the key once. | AllowedActionList.assertAllValid, KeySecretMaker.makeKey, TransactionHelper.run, ApiKeyRepository.insert |
| ApiKeyService.list | 1 **Sort and filter names are checked against ApiKeyListFields (SortFilterWhitelist.assertSort); page size at most 100.** 2 Read the tenant's keys with the tenant filter. 3 Return name, allowed actions, created, last used and the end part only. | SortFilterWhitelist.assertSort, ApiKeyRepository.listForTenant |

Sequence of key creation:

```mermaid
sequenceDiagram
  participant TA as Tenant Administrator
  participant C as ApiKeyController
  participant S as ApiKeyService
  participant M as KeySecretMaker
  participant X as TransactionHelper
  participant R as ApiKeyRepository
  participant A as IntegrationAuditRecorder
  TA->>C: POST api-keys with Idempotency-Key
  C->>C: permission, repeat check, validation
  C->>S: create(name, actions, rate)
  S->>M: makeKey, hashKey, endPart
  S->>X: run
  X->>R: insert (hash and end part only)
  X->>A: record (no key value)
  X-->>S: commit
  S-->>C: key (shown once)
  C-->>TA: 201 with no-store header
```

### Slice 6: Tenant Administrator revokes a key and changes its allowed actions (US-INT01-006)

Story: Tenant Administrator revokes a key and changes its allowed actions (Later phase). Size: Medium. Security criteria of the story: 04, 12, 21 (AC-SEC-INT01-X-nn). Controls placed in this slice (section 7a rows): 04, 12. The other criteria of the story are served by the class of the slice named in section 7a.

Later phase. Contracts TBD-INT01-C03 (revoke) and C04 (change).

| Sub-task | File | Class: methods | Criteria | Contract | Calls (platform classes) | Action |
|---|---|---|---|---|---|---|
| ST-INT01-006-BE-01 | `libs/integrations/src/policies/key-status.policy.ts` | KeyStatusPolicy: assertUsable, assertChangeAllowed | 12 | - | StatusTransitionPolicy, TransitionTable, IllegalTransitionException | new |
| ST-INT01-006-BE-02 | `libs/integrations/src/services/api-key-lifecycle.service.ts` | ApiKeyLifecycleService: revoke, changeRights | 04, 21 | - | TransactionHelper, PermissionChangeRecorder, AuditWriter | new |
| ST-INT01-006-BE-03 | `apps/admin-api/src/controllers/integrations/api-key-lifecycle.controller.ts` | ApiKeyLifecycleController: revoke, change | - | TBD-INT01-C03, TBD-INT01-C04 | RouteGuard, RequirePermission, IdempotencyInterceptor | new |
| ST-INT01-006-BE-04 | `apps/admin-api/src/dtos/integrations/change-api-key.dto.ts` | ChangeApiKeyDto: schema | 08 | - | StrictValidationPipe | new |
| ST-INT01-006-BE-05 | `libs/integrations/src/ports/tenant-limit.port.ts` | TenantLimitPort: maxKeyRate | - | - | - | new |
| ST-INT01-006-BE-06 | `libs/integrations/src/ports/tenant-limit.fakes.ts` | FixedTenantLimit: maxKeyRate | - | - | - | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| ApiKeyLifecycleService.revoke | 1 Read the key of the tenant; 404 when missing. 2 **KeyStatusPolicy.assertChangeAllowed: active to revoked is allowed; revoked to revoked returns success with no change; revoked never returns to active.** 3 Set status and time once. 4 IntegrationAuditRecorder.record. 5 **The next key check reads the new state at once (ApiKeyAuthService reads the row on every call, no cache of the old state).** | ApiKeyRepository.findById, KeyStatusPolicy.assertChangeAllowed, ApiKeyRepository.markRevoked, StatusTransitionPolicy.assertAllowed |
| ApiKeyLifecycleService.changeRights | 1 KeyStatusPolicy.assertUsable: a revoked key cannot be changed. 2 Compare the rate with TenantLimitPort.maxKeyRate; refuse above it naming the maximum. 3 **Replace the actions and the rate, and write the change with PermissionChangeRecorder.record (who, when, old and new); new rights apply from the next call.** | KeyStatusPolicy.assertUsable, TenantLimitPort.maxKeyRate, ApiKeyRepository.updateRights, PermissionChangeRecorder.record |

### Slice 7: Keys and webhook secrets are random, stored as hash or in the secrets store, and shown once (US-INT01-007)

Story: Keys and webhook secrets are random, stored as hash or in the secrets store, and shown once (Later phase). Size: Medium. Security criteria of the story: 05, 06, 07, 22 (AC-SEC-INT01-X-nn). Controls placed in this slice (section 7a rows): 05, 06, 07. The other criteria of the story are served by the class of the slice named in section 7a.

Later phase. TBD-Future: the production secrets service is not chosen ({blue}suggested: the cloud secrets store behind the adapter written in LLD-EPIC-INT-02{/blue}).

| Sub-task | File | Class: methods | Criteria | Contract | Calls (platform classes) | Action |
|---|---|---|---|---|---|---|
| ST-INT01-007-BE-01 | `libs/integrations/src/services/key-secret-maker.service.ts` | KeySecretMaker: makeKey, hashKey, endPart, makeSigningSecret | 05 | - | SecureRandom, TokenFactory | new |
| ST-INT01-007-BE-02 | `libs/integrations/src/services/webhook-secret.service.ts` | WebhookSecretService: create, read, remove | 06 | - | TenantContext, KeyServicePort | new |
| ST-INT01-007-BE-03 | `tests/api/shown-once.spec.ts` | ShownOnceSpec: assertNoStoreHeader, assertNeverReturnedAgain | 07 | - | NoStoreInterceptor, ResponseMapper | new |
| ST-INT01-007-BE-04 | `tests/api/secret-log-scan.spec.ts` | SecretLogScan: run | - | - | LogMasker, PipelineGates, MaskedLogger | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| KeySecretMaker.makeKey | 1 **Draw the value from the platform's secure random source (TokenFactory.create over SecureRandom.token); long enough not to be guessed.** 2 hashKey keeps the one-way hash (TokenFactory.hashForStore) and endPart the last characters. 3 Never write the value to a log, a response after creation or test data. | TokenFactory.create, TokenFactory.hashForStore, SecureRandom.token |
| WebhookSecretService.create | 1 makeSigningSecret draws the signing secret from the same source. 2 **SecretsStorePort.put writes it under the tenant path `<tenant>/webhooks/<id>` (port and stand-in cited from LLD-EPIC-TNT-02); the database keeps only the path.** 3 Return the value once, marked not cacheable. | KeySecretMaker.makeSigningSecret, SecretsStorePort.put (LLD-EPIC-TNT-02) |
| ShownOnceSpec.assertNoStoreHeader | 1 Create a key and a webhook. 2 **Assert the creation answer carries the no-store headers and that a later read or list never returns the value (only the end part).** | NoStoreInterceptor.intercept |
| SecretLogScan.run | 1 Create keys and webhooks in a test run. 2 **Scan the logs, the event log and the test data: no key, secret or personal value is present.** | LogMasker.mask, PipelineGates.secretScan |

### Slice 8: A call with a key is checked for tenant, allowed action and call rate, and is counted (US-INT01-008)

Story: A call with a key is checked for tenant, allowed action and call rate, and is counted (Later phase). Size: High. Security criteria of the story: 11, 16, 17 (AC-SEC-INT01-X-nn). Controls placed in this slice (section 7a rows): 11, 16, 17. The other criteria of the story are served by the class of the slice named in section 7a.

Later phase. No operation of the public path accepts a key before the path is opened (epic P-1, story 001). Contract TBD-INT01-C01 (assumed interface only; no operation of its own). The call counters live in the cache and are written to `api_key_usage` in batches.

| Sub-task | File | Class: methods | Criteria | Contract | Calls (platform classes) | Action |
|---|---|---|---|---|---|---|
| ST-INT01-008-BE-01 | `libs/security/src/guards/api-key.guard.ts` | ApiKeyGuard: canActivate | - | - | FailClosedRunner, SecurityHeadersInterceptor | new |
| ST-INT01-008-BE-02 | `libs/integrations/src/services/api-key-auth.service.ts` | ApiKeyAuthService: authenticate, checkAction | 16 | - | TokenFactory, NeutralAnswerPolicy, TenantContext | new |
| ST-INT01-008-BE-03 | `libs/integrations/src/services/key-rate-limiter.service.ts` | KeyRateLimiter: hit, remaining | 11 | - | RateLimiter, RequestLimitsPolicy, CachePort | new |
| ST-INT01-008-BE-04 | `libs/integrations/src/services/usage-counter.service.ts` | UsageCounter: recordAccepted, recordRefused, read | - | - | CachePort | new |
| ST-INT01-008-BE-05 | `libs/integrations/src/services/failed-key-watch.service.ts` | FailedKeyWatch: recordFailure | 17 | - | RateLimiter, SecurityEventEmitter | new |
| ST-INT01-008-BE-06 | `libs/integrations/src/models/api-key-usage.model.ts` | ApiKeyUsage: (model) | - | - | BaseModel | new |
| ST-INT01-008-BE-07 | `libs/integrations/src/repositories/api-key-usage/contract.ts` | ApiKeyUsageRepository: increment, readPeriod | - | - | - | new |
| ST-INT01-008-BE-08 | `migrations/YYYYMMDDHHmm_create_api_key_usage.ts` | CreateApiKeyUsageMigration: up, down | - | - | TenantPolicyBuilder | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| ApiKeyGuard.canActivate | 1 Read the key from the header. 2 ApiKeyAuthService.authenticate. 3 TenantFromCredential.fix sets the tenant from the key. 4 checkAction for the operation. 5 KeyRateLimiter.hit. 6 **Any error inside these steps is a refusal (FailClosedRunner.run).** | ApiKeyAuthService.authenticate, TenantFromCredential.fix, KeyRateLimiter.hit, FailClosedRunner.run |
| ApiKeyAuthService.authenticate | 1 TokenFactory.hashForStore over the presented key; look up by hash (ApiKeyRepository.findByHash). 2 **Refuse an unknown, expired or revoked key with one neutral answer that does not say which (NeutralAnswerPolicy.respond).** 3 Check the tenant of the data against the key's tenant and the allowed action. 4 FailedKeyWatch.recordFailure on a miss. | TokenFactory.hashForStore, ApiKeyRepository.findByHash, NeutralAnswerPolicy.respond, FailedKeyWatch.recordFailure |
| KeyRateLimiter.hit | 1 **Window of the key's own rate per minute (RateLimiter.hit with the key id); above it the call is refused with 429 and the rate-limit headers.** 2 Page size above 100 or a body above the limit is refused (RequestLimitsPolicy.assertWithin). 3 UsageCounter.recordAccepted raises the use count and last used time; recordRefused counts a refused call separately. | RateLimiter.hit, RequestLimitsPolicy.assertWithin, UsageCounter.recordAccepted, UsageCounter.recordRefused |
| FailedKeyWatch.recordFailure | 1 **RateLimiter.hit per source address on failed keys; past the limit further calls from it are limited.** 2 SecurityEventEmitter.emit raises the alert when the number of failed keys passes the threshold. | RateLimiter.hit, SecurityEventEmitter.emit |

Sequence of a call with a key:

```mermaid
sequenceDiagram
  participant K as Outside system
  participant G as ApiKeyGuard
  participant A as ApiKeyAuthService
  participant T as TenantFromCredential
  participant L as KeyRateLimiter
  participant U as UsageCounter
  participant W as FailedKeyWatch
  K->>G: call with key
  G->>A: authenticate (hash lookup)
  alt unknown, expired or revoked
    A->>W: recordFailure
    A-->>K: one neutral refusal
  else valid
    A-->>G: key row
    G->>T: fix tenant from the key
    G->>L: hit (rate of the key)
    alt above the rate
      L->>U: recordRefused
      L-->>K: 429 with limit headers
    else within
      L->>U: recordAccepted
      G-->>K: operation runs
    end
  end
```

### Slice 9: Tenant Administrator reads the use of a key and sets its call rate (US-INT01-009)

Story: Tenant Administrator reads the use of a key and sets its call rate (Later phase). Size: Low. Security criteria of the story: 11 (AC-SEC-INT01-X-nn). Controls placed in this slice (section 7a rows): none. The other criteria of the story are served by the class of the slice named in section 7a.

Later phase. Contract TBD-INT01-C05. The rate is saved by slice 6 (`ApiKeyLifecycleService.changeRights`, which compares it with the tenant limit and names the maximum when refused).

| Sub-task | File | Class: methods | Criteria | Contract | Calls (platform classes) | Action |
|---|---|---|---|---|---|---|
| ST-INT01-009-BE-01 | `apps/admin-api/src/controllers/integrations/api-key-usage.controller.ts` | ApiKeyUsageController: read | - | TBD-INT01-C05 | RouteGuard, RequirePermission | new |
| ST-INT01-009-BE-02 | `apps/admin-api/src/dtos/integrations/api-key-usage-query.dto.ts` | ApiKeyUsageQueryDto: schema | 11 | - | StrictValidationPipe | new |
| ST-INT01-009-BE-03 | `libs/integrations/src/services/api-key-usage-report.service.ts` | ApiKeyUsageReport: forPeriod | 11 | - | BaseModel, TenantContext | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| ApiKeyUsageController.read | 1 **Refuse without the permission; the key must belong to the tenant (another tenant's key id gives the same answer as a missing one).** 2 Validate the period (ApiKeyUsageQueryDto). 3 Call ApiKeyUsageReport.forPeriod. | RouteGuard.canActivate, ApiKeyUsageReport.forPeriod |
| ApiKeyUsageReport.forPeriod | 1 Read the counters of the key for the period (ApiKeyUsageRepository.readPeriod). 2 Return zero calls, zero refused and a null last used time for a key never used. 3 The period length is limited (RequestLimitsPolicy). | ApiKeyUsageRepository.readPeriod |

### Slice 10: Tenant Administrator registers web addresses and chooses events (US-INT01-010)

Story: Tenant Administrator registers web addresses and chooses events (Later phase). Size: High. Security criteria of the story: 03, 06, 08, 21, 23 (AC-SEC-INT01-X-nn). Controls placed in this slice (section 7a rows): 23. The other criteria of the story are served by the class of the slice named in section 7a.

Later phase. Contracts TBD-INT01-C06, C07 and C08. The event list starts with stage completed and certificate issued ({blue}epic P-5{/blue}).

| Sub-task | File | Class: methods | Criteria | Contract | Calls (platform classes) | Action |
|---|---|---|---|---|---|---|
| ST-INT01-010-BE-01 | `migrations/YYYYMMDDHHmm_create_webhook_subscription.ts` | CreateWebhookSubscriptionMigration: up, down | - | - | TenantPolicyBuilder | new |
| ST-INT01-010-BE-02 | `libs/integrations/src/models/webhook-subscription.model.ts` | WebhookSubscription: (model) | - | - | BaseModel | new |
| ST-INT01-010-BE-03 | `libs/integrations/src/repositories/webhook-subscription/contract.ts` | WebhookSubscriptionRepository: insert, listForTenant, findById, remove, forEvent | - | - | - | new |
| ST-INT01-010-BE-04 | `libs/integrations/src/constants/webhook-event-list.constant.ts` | WebhookEventList: names, isKnown | 08 | - | - | new |
| ST-INT01-010-BE-05 | `libs/messaging/src/policies/tenant-address.policy.ts` | TenantAddressPolicy: assertPublicHttps, resolvePublic | 23 | - | OutsideAddresses | new |
| ST-INT01-010-BE-06 | `libs/integrations/src/services/webhook-subscription.service.ts` | WebhookSubscriptionService: register, list, remove | 21 | - | TransactionHelper, AuditWriter | new |
| ST-INT01-010-BE-07 | `apps/admin-api/src/controllers/integrations/webhook.controller.ts` | WebhookController: register, list, remove | - | TBD-INT01-C06, TBD-INT01-C07, TBD-INT01-C08 | RouteGuard, RequirePermission, IdempotencyInterceptor, NoStoreInterceptor | new |
| ST-INT01-010-BE-08 | `apps/admin-api/src/dtos/integrations/register-webhook.dto.ts` | RegisterWebhookDto: schema | 08 | - | StrictValidationPipe, ValidationFailedException | new |
| ST-INT01-010-BE-09 | `apps/admin-api/src/transformer/webhook.transformer.ts` | WebhookTransformer: toListItem, toRegistered | - | - | ResponseMapper | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| WebhookController.register | 1 **Refuse without the permission `webhooks.manage` (RouteGuard).** 2 Idempotency-Key. 3 Validate the body (RegisterWebhookDto). 4 Call WebhookSubscriptionService.register. 5 The answer with the signing secret is marked not cacheable. | RouteGuard.canActivate, IdempotencyInterceptor.intercept, WebhookSubscriptionService.register |
| WebhookSubscriptionService.register | 1 WebhookEventList.isKnown for each event: at least one, each on the list the platform really sends. 2 **TenantAddressPolicy.assertPublicHttps: https, a valid public host (at most 2000 characters); an internal or private target is refused at registration.** 3 WebhookSecretService.create (slice 7). 4 **TransactionHelper.run: insert the subscription with the secret path and IntegrationAuditRecorder.record in one step.** 5 Return the secret once. | WebhookEventList.isKnown, TenantAddressPolicy.assertPublicHttps, WebhookSecretService.create, WebhookSubscriptionRepository.insert, TransactionHelper.run |
| TenantAddressPolicy.assertPublicHttps | 1 Parse the address; scheme must be https. 2 Resolve the host and check every resolved address is public (not loopback, private, link-local, metadata or internal ranges). 3 **Throw the standard 422 with the field name when it fails; the check is run again at sending because a name can change its target.** | OutsideAddresses.list |

### Slice 11: Platform sends signed event messages from a queue and retries them (US-INT01-011)

Story: Platform sends signed event messages from a queue and retries them (Later phase). Size: High. Security criteria of the story: 18, 19, 23, 24 (AC-SEC-INT01-X-nn). Controls placed in this slice (section 7a rows): 18, 19, 24. The other criteria of the story are served by the class of the slice named in section 7a.

Later phase. Contract TBD-INT01-C07 is named by the story (the event definitions are not in the contract). Retry value {blue}5 tries over about 24 hours with longer waits{/blue} (epic P-6), read from `config/webhooks.ts`. The receiver ignores a second copy because the event id is the same.

| Sub-task | File | Class: methods | Criteria | Contract | Calls (platform classes) | Action |
|---|---|---|---|---|---|---|
| ST-INT01-011-BE-01 | `libs/integrations/src/services/webhook-event-publisher.service.ts` | WebhookEventPublisher: publish | - | - | OutboxWriter, TransactionHelper | new |
| ST-INT01-011-BE-02 | `apps/background-worker/src/messages/webhook-send.message.ts` | WebhookSendMessage: (schema: tenant, subscription id, event id, event type, data ref) | 19 | - | PlainDataReader | new |
| ST-INT01-011-BE-03 | `apps/background-worker/src/processors/webhook-send.processor.ts` | WebhookSendProcessor: handle | 19 | - | PlainDataReader, ConcurrencyCap, SecurityEventEmitter | new |
| ST-INT01-011-BE-04 | `libs/integrations/src/services/webhook-dispatcher.service.ts` | WebhookDispatcher: send, buildBody, assertSameTenant | 24 | - | OutsideCallClient, SecurityEventEmitter, MaskedLogger | new |
| ST-INT01-011-BE-05 | `libs/integrations/src/services/webhook-signer.service.ts` | WebhookSigner: sign | 18 | - | HmacSigner, SignatureVerifier | new |
| ST-INT01-011-BE-06 | `libs/integrations/src/policies/webhook-retry.policy.ts` | WebhookRetryPolicy: delayFor, maxTries | 24 | - | RetryPolicy | new |
| ST-INT01-011-BE-07 | `libs/integrations/src/models/webhook-message.model.ts` | WebhookMessage: (model) | - | - | BaseModel | new |
| ST-INT01-011-BE-08 | `libs/integrations/src/repositories/webhook-message/contract.ts` | WebhookMessageRepository: insert, findById, markSent, markRetry, markFailed, listForTenant | - | - | - | new |
| ST-INT01-011-BE-09 | `migrations/YYYYMMDDHHmm_create_webhook_message.ts` | CreateWebhookMessageMigration: up, down | - | - | TenantPolicyBuilder | new |
| ST-INT01-011-BE-10 | `apps/public-api/src/controllers/integrations/inbound-event.controller.ts` | InboundEventController: receive | 18 | - | SignatureGuard, ReplayGuard | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| WebhookEventPublisher.publish | 1 Read the subscriptions of the tenant that chose the event (WebhookSubscriptionRepository.forEvent). The outbox entry becomes a queue message through OutboxDispatcher and MessageEnvelope.wrap (LLD-EPIC-PLT-02). 2 **OutboxWriter.add one message for each, in the same transaction as the change; nothing is written for an event not chosen.** 3 Insert the webhook_message row in state queued. | WebhookSubscriptionRepository.forEvent, OutboxWriter.add, WebhookMessageRepository.insert |
| WebhookSendProcessor.handle | 0 Registered with JobConsumer (LLD-EPIC-PLT-02) for the message type `webhook.send`; the consumer opens the envelope and claims the key (MessageDedupe.claim). 1 **PlainDataReader.parse: only plain data with the schema; anything else is refused and goes to the dead letter.** 2 **WebhookDispatcher.assertSameTenant: the message and the address are of the same tenant; the message of one tenant is never sent to an address of another.** 3 **ConcurrencyCap.acquire with the address as key: one queue limit per address so a failing address does not delay the others.** 4 WebhookDispatcher.send. 5 Record each try without secret values. | PlainDataReader.parse, WebhookDispatcher.assertSameTenant, ConcurrencyCap.acquire, WebhookDispatcher.send, MessageDedupe.claim (LLD-EPIC-PLT-02) |
| WebhookDispatcher.send | 1 buildBody: the stable event id, the event type, the time and the tenant. 2 WebhookSigner.sign. 3 **OutsideCallClient.call with the time limit, the TenantAddressPolicy check again at sending and no redirect to a private target.** 4 On failure WebhookRetryPolicy.delayFor: longer waits, up to the stated number of tries, then markFailed and SecurityEventEmitter.emit raises the alarm. 5 **The try is logged with the answer code and a safe error text, no internal detail and no secret.** | WebhookSigner.sign, TenantAddressPolicy.assertPublicHttps, OutsideCallClient.call, WebhookRetryPolicy.delayFor, WebhookMessageRepository.markRetry, WebhookMessageRepository.markFailed, SecurityEventEmitter.emit |
| WebhookSigner.sign | 1 Read the signing secret (WebhookSecretService.read). 2 **HmacSigner.sign over the time stamp and the body; the headers carry the time stamp and the signature, so the receiver can check both and refuse an old copy.** | WebhookSecretService.read, HmacSigner.sign |
| InboundEventController.receive | 1 **SignatureGuard.canActivate (SignatureVerifier.verify with ReplayGuard.checkAndRemember): a wrong, changed or old signature, or a repeat, is refused (BadSignatureException).** 1b The tenant of the route comes from TenantResolverPort.resolveFromKeyId (LLD-EPIC-PLT-02). 2 PlainDataReader.parse the body. 3 Hand it to the epic that owns the event (none in this epic). | SignatureGuard.canActivate, SignatureVerifier.verify, ReplayGuard.checkAndRemember |

Sequence of an event message with one failed try:

```mermaid
sequenceDiagram
  participant SRC as Source epic (stage completed)
  participant P as WebhookEventPublisher
  participant O as OutboxWriter
  participant W as WebhookSendProcessor
  participant D as WebhookDispatcher
  participant S as WebhookSigner
  participant C as OutsideCallClient
  participant R as Receiver
  SRC->>P: publish(event) in its own transaction
  P->>O: add (one message per chosen address)
  W->>W: read plain data, same-tenant check, one limit per address
  W->>D: send
  D->>S: sign (time stamp and body)
  D->>C: call (time limit, public address checked)
  C->>R: POST signed message
  R-->>C: error or no answer
  C-->>D: failure
  D->>D: WebhookRetryPolicy.delayFor, queue again
  Note over D: after the last try: failed and an alarm
```

### Slice 12: Tenant Administrator reads the log of the event messages sent (US-INT01-012)

Story: Tenant Administrator reads the log of the event messages sent (Later phase). Size: Medium. Security criteria of the story: 09, 22 (AC-SEC-INT01-X-nn). Controls placed in this slice (section 7a rows): 22. The other criteria of the story are served by the class of the slice named in section 7a.

Later phase. Contract TBD-INT01-C09. A message that finally failed can be sent again by the tenant ({blue}epic P-6{/blue}); that needs its own operation, which is not assumed here.

| Sub-task | File | Class: methods | Criteria | Contract | Calls (platform classes) | Action |
|---|---|---|---|---|---|---|
| ST-INT01-012-BE-01 | `apps/admin-api/src/controllers/integrations/webhook-log.controller.ts` | WebhookLogController: list | - | TBD-INT01-C09 | RouteGuard, RequirePermission | new |
| ST-INT01-012-BE-02 | `apps/admin-api/src/dtos/integrations/webhook-log-query.dto.ts` | WebhookLogQueryDto: schema | 09 | - | StrictValidationPipe, SortFilterWhitelist | new |
| ST-INT01-012-BE-03 | `libs/integrations/src/constants/webhook-log-fields.constant.ts` | WebhookLogFields: names | 09 | - | SortFilterWhitelist | new |
| ST-INT01-012-BE-04 | `libs/integrations/src/services/webhook-log.service.ts` | WebhookLog: list | 09, 22 | - | BaseModel, TenantContext | new |
| ST-INT01-012-BE-05 | `libs/integrations/src/services/safe-error-text.service.ts` | SafeErrorText: clean | 22 | - | LogMasker, SafeHeaderValue | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| WebhookLog.list | 1 Check the filters (state, from, to) and the sort name against WebhookLogFields; refuse others with the standard 422. 2 Read the tenant's messages page by page (tenant filter). 3 Return an empty list with a clear note when nothing was sent. 4 **For a failed message the last error text passes SafeErrorText.clean: no secret or personal value remains.** | WebhookLogFields.names, WebhookMessageRepository.listForTenant, SafeErrorText.clean |
| SafeErrorText.clean | 1 **LogMasker.mask removes any key, secret or personal pattern.** 2 Cut to a short length and remove line breaks (SafeHeaderValue.clean). 3 The body of a message is not shown beyond what the event carries. | LogMasker.mask, SafeHeaderValue.clean |

## 7. Contract ownership

No operation of this epic is in `docs/openapi` yet (the contract has only API-PUB-01, API-HLT-01 and API-HLT-02 on the public path; they are used to prove the path, not owned). The nine operations below are assumed interfaces (TBD-Future) under `/api/admin/v1`, marked internal, for the Tenant Administrator. A story that owns a contract owns its controller and service, so the controller is written once, here. Every POST, PUT and PATCH carries an Idempotency-Key. The tenant always comes from the signed token.

| Contract | Operation | Owner story | Controller.method (this LLD) | Sub-task |
|---|---|---|---|---|
| TBD-INT01-C01 (TBD-Future) | POST `/api/admin/v1/api-keys` | US-INT01-005 | ApiKeyController.create | ST-INT01-005-BE-08 |
| TBD-INT01-C02 (TBD-Future) | GET `/api/admin/v1/api-keys` | US-INT01-005 | ApiKeyController.list | ST-INT01-005-BE-08 |
| TBD-INT01-C03 (TBD-Future) | POST `/api/admin/v1/api-keys/{keyId}/revoke` | US-INT01-006 | ApiKeyLifecycleController.revoke | ST-INT01-006-BE-03 |
| TBD-INT01-C04 (TBD-Future) | PATCH `/api/admin/v1/api-keys/{keyId}` | US-INT01-006 | ApiKeyLifecycleController.change | ST-INT01-006-BE-03 |
| TBD-INT01-C05 (TBD-Future) | GET `/api/admin/v1/api-keys/{keyId}/usage` | US-INT01-009 | ApiKeyUsageController.read | ST-INT01-009-BE-01 |
| TBD-INT01-C06 (TBD-Future) | POST `/api/admin/v1/webhooks` | US-INT01-010 | WebhookController.register | ST-INT01-010-BE-07 |
| TBD-INT01-C07 (TBD-Future) | GET `/api/admin/v1/webhooks` | US-INT01-010 | WebhookController.list | ST-INT01-010-BE-07 |
| TBD-INT01-C08 (TBD-Future) | DELETE `/api/admin/v1/webhooks/{webhookId}` | US-INT01-010 | WebhookController.remove | ST-INT01-010-BE-07 |
| TBD-INT01-C09 (TBD-Future) | GET `/api/admin/v1/webhooks/deliveries` | US-INT01-012 | WebhookLogController.list | ST-INT01-012-BE-01 |
| API-PUB-01 (certificate check) | exists, other epic | US-CUS07-005 | BasePathGuard (path test only) | Used only to prove the public path; not owned or changed |
| API-HLT-01, API-HLT-02 (health probes) | exists, other epic | US-PLT02-001 | PublicPathClosed (path test only) | Used only to prove the public path; not owned or changed |

## 7a. Security controls (OWASP control table)

One row per control, grouped under A01 to A10. All 24 criteria of the epic are here; A06 is N/A with its reason. The controls are mostly **reused** from the platform security LLD: the Class.method and sub-task columns are those of this epic's own class that calls or configures the platform class, and the last column names the platform class and method from the register. `New` is used for the two controls the platform does not give (20, 23); row 06 reuses the secrets store port written in LLD-EPIC-TNT-02.

| Code | Control (plain words) | Story or contract | Class.method | Sub-task | Epic criterion | Reuse or new |
|---|---|---|---|---|---|---|
| A01 | Call without a valid token or key is refused with the standard error and a security entry | US-INT01-002 | TenantFromCredential.fix | ST-INT01-002-BE-01 | AC-SEC-INT01-X-01 | Reuse RouteGuard.canActivate (LLD-EPIC-PLT-01) |
| A01 | A tenant id in the request is ignored or refused; another tenant's record is never returned or changed | US-INT01-002 | IntegrationsTenancyProbe.crossTenantRead | ST-INT01-002-BE-02 | AC-SEC-INT01-X-02 | Reuse TenancyProbe.crossTenantRead (LLD-EPIC-PLT-01) |
| A01 | Only a Tenant Administrator may call key or webhook operations; refusal logged even when a button is hidden | US-INT01-005 | ApiKeyController.create | ST-INT01-005-BE-08 | AC-SEC-INT01-X-03 | Reuse RouteGuard.canActivate (LLD-EPIC-PLT-01) |
| A01 | Changed or revoked key rights apply from the next call; change in the audit log with who and when | US-INT01-006 | ApiKeyLifecycleService.changeRights | ST-INT01-006-BE-02 | AC-SEC-INT01-X-04 | Reuse PermissionChangeRecorder.record (LLD-EPIC-PLT-01) |
| A02 | Key and secret come from the secure random source and are long enough | US-INT01-007 | KeySecretMaker.makeKey | ST-INT01-007-BE-01 | AC-SEC-INT01-X-05 | Reuse TokenFactory.create (LLD-EPIC-PLT-01) |
| A02 | Key stored as a one-way hash; webhook signing secret in the secrets store, shown once | US-INT01-007 | WebhookSecretService.create | ST-INT01-007-BE-02 | AC-SEC-INT01-X-06 | Reuse SecretsStorePort.put (LLD-EPIC-TNT-02); key hash by TokenFactory.hashForStore (LLD-EPIC-PLT-01) |
| A02 | Answer that carries a new key or secret tells browsers and proxies not to store it | US-INT01-007 | ShownOnceSpec.assertNoStoreHeader | ST-INT01-007-BE-03 | AC-SEC-INT01-X-07 | Reuse NoStoreInterceptor.intercept (LLD-EPIC-PLT-01) |
| A03 | Wrong type, length, format or hostile text in a name, address, event or field is refused | US-INT01-005 | CreateApiKeyDto.schema | ST-INT01-005-BE-09 | AC-SEC-INT01-X-08 | Reuse StrictValidationPipe.transform (LLD-EPIC-PLT-01) |
| A03 | A sort or filter name not on the list is refused | US-INT01-005 | ApiKeyListFields.names | ST-INT01-005-BE-06 | AC-SEC-INT01-X-09 | Reuse SortFilterWhitelist.assertSort (LLD-EPIC-PLT-01) |
| A04 | A key creation or revoke sent twice has no second effect | US-INT01-005 | ApiKeyService.create | ST-INT01-005-BE-07 | AC-SEC-INT01-X-10 | Reuse IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01) |
| A04 | Calls above the key's rate, page size above the maximum or a request above the size limit are refused or limited | US-INT01-008 | KeyRateLimiter.hit | ST-INT01-008-BE-03 | AC-SEC-INT01-X-11 | Reuse RateLimiter.hit (LLD-EPIC-PLT-01) |
| A04 | A revoked key or a retired version is refused and its status never goes back | US-INT01-006 | KeyStatusPolicy.assertChangeAllowed | ST-INT01-006-BE-01 | AC-SEC-INT01-X-12 | Reuse StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01) |
| A05 | Production serves no reference page or debug endpoint; the contract file is the only description | US-INT01-004 | NoReferenceInProduction.assertNoPage | ST-INT01-004-BE-01 | AC-SEC-INT01-X-13 | Reuse StartupCheck.run (LLD-EPIC-PLT-01) |
| A05 | A browser call from an origin not on the allow-list is refused | US-INT01-004 | OriginRefusedSpec.assertRefused | ST-INT01-004-BE-02 | AC-SEC-INT01-X-14 | Reuse CorsAllowList.isAllowed (LLD-EPIC-PLT-01) |
| A05 | Any failure gives the standard body without stack, query or library names | US-INT01-001 | ErrorBodyContract.assertNoInternalDetail | ST-INT01-001-BE-02 | AC-SEC-INT01-X-15 | Reuse StandardErrorFilter.catch (LLD-EPIC-PLT-01) |
| A07 | An expired, revoked or unknown key gets one answer that does not say which | US-INT01-008 | ApiKeyAuthService.authenticate | ST-INT01-008-BE-02 | AC-SEC-INT01-X-16 | Reuse NeutralAnswerPolicy.respond (LLD-EPIC-PLT-01) |
| A07 | Many failed keys from one source are limited and raise an alert | US-INT01-008 | FailedKeyWatch.recordFailure | ST-INT01-008-BE-05 | AC-SEC-INT01-X-17 | Reuse SecurityEventEmitter.emit (LLD-EPIC-PLT-01) |
| A08 | Event messages signed with a time stamp; inbound signed calls with a wrong, changed or old signature are refused | US-INT01-011 | WebhookSigner.sign | ST-INT01-011-BE-05 | AC-SEC-INT01-X-18 | Reuse HmacSigner.sign (LLD-EPIC-PLT-01) |
| A08 | Only plain data is read from the queue; a message of one tenant never goes to an address of another | US-INT01-011 | WebhookSendProcessor.handle | ST-INT01-011-BE-03 | AC-SEC-INT01-X-19 | Reuse PlainDataReader.parse (LLD-EPIC-PLT-01) |
| A08 | A change that removes or renames a field of a published version stops the build | US-INT01-003 | BreakingChangeCheck.run | ST-INT01-003-IN-01 | AC-SEC-INT01-X-20 | New (epic-specific build gate; no platform class does this) |
| A09 | Key create, revoke, change and webhook register or remove write an entry that cannot be changed afterwards | US-INT01-005 | ApiKeyService.create | ST-INT01-005-BE-07 | AC-SEC-INT01-X-21 | Reuse AuditWriter.record (LLD-EPIC-PLT-01) |
| A09 | No key, secret or personal value in the logs or the event log | US-INT01-012 | SafeErrorText.clean | ST-INT01-012-BE-05 | AC-SEC-INT01-X-22 | Reuse LogMasker.mask (LLD-EPIC-PLT-01) |
| A10 | A tenant-given address is refused unless it is a secure public address, at registration and at sending | US-INT01-010 | TenantAddressPolicy.assertPublicHttps | ST-INT01-010-BE-05 | AC-SEC-INT01-X-23 | New (request R-1: add to platform beside AddressAllowList) |
| A10 | Slow or failing receiver: time limit, longer waits, stop after a stated number, no internal detail in the tenant's log | US-INT01-011 | WebhookDispatcher.send | ST-INT01-011-BE-04 | AC-SEC-INT01-X-24 | Reuse OutsideCallClient.call (LLD-EPIC-PLT-01) |
| A06 | Libraries and versions | none | N/A | none | none | Not applicable here: this epic has no criterion of its own for libraries; the dependency audit, the locked versions and the component list are the platform gates of LLD-EPIC-PLT-01 (slice 15). The only new tools are the contract scripts, which use libraries already under the same gates. |

The platform classes named in the last column are not redesigned here; section 3.4 lists them with their folders. The `New` rows are in the requests of section 3.7.

## 8. Integration and Dependencies

### 8.1 What this epic needs from others

| Need | Status | Where used | How reached | Stand-in until it exists |
|---|---|---|---|---|
| Secrets store port and its stand-in | Exists in LLD-EPIC-TNT-02; `read` and the adapter come from LLD-EPIC-INT-02 (slice 4) | Slice 7 | SecretsStorePort | InMemorySecretsStore |
| Audit recorder wrapper | Designed in LLD-EPIC-INT-02 (slice 3) | Slices 5, 6, 10 | IntegrationAuditRecorder | A one-method fake |
| Tenant limits (maximum key rate) | TBD-Future: LLD-EPIC-TNT-02 has capability limits but no call-rate limit (request R-5) | Slices 6, 8, 9 | TenantLimitPort | FixedTenantLimit |
| Role to permission mapping for the Tenant Administrator | Exists in LLD-EPIC-STF-01 (RoleCatalogue); permission names to seed (request R-4) | All controllers | RolePermissionReaderPort (platform) | InMemoryRolePermissionReader |
| Queue service, consumer, dead letter, job status | Exist in LLD-EPIC-PLT-02 (QueuePort, JobConsumer, MessageDedupe) | Slice 11 | Handler registered by message type; producer writes through OutboxWriter | Platform in-memory queue adapter |
| Source events: stage completed, certificate issued | TBD-Future (event shapes not in the contract; epic P-5) | Slice 11 | The source epics call WebhookEventPublisher.publish | Tests publish directly |
| Opening of the public path and the public API app | Open (epic P-1, later phase) | Slices 8, 11 | ApiKeyGuard on public operations; `apps/public-api` | Test route in the test module |
| Outside receivers | External, the tenant's own system | Slice 11 | OutsideCallClient | A local test receiver |
| Hosted reference page for developers | Open (epic P-4); not decided | Slice 4 | ReferencePageBuilder (offline page) | The offline page with the contract |

### 8.2 What other epics need from this one

Every epic with a screen or an operation is checked by the contract check and the screen path check (slice 1); the platform foundation epic (PLT-02) runs them in the build. The source epics of events (stage completed in the learning stages epic, certificate issued in the certificate epic) call `WebhookEventPublisher.publish` (slice 11). The tenant limits epic (TNT-02) is asked for a key-rate value behind `TenantLimitPort` (R-5). The staff epic (STF-01) seeds the permissions `api-keys.manage` and `webhooks.manage` in the role rows (R-4). Order: LLD-EPIC-INT-02 first (it owns the audit recorder and the secrets-store adapter this epic cites); slices 1 to 4 of this epic need nothing else.

### 8.3 Risks

| Risk | Effect | Answer |
|---|---|---|
| The contract has no operations for keys and webhooks yet (epic P-2) | The back-end work cannot start from the contract | Add the nine operations and the wireframes at the start of the later phase; the controllers here follow the assumed interfaces |
| A tenant address resolves to a private target after registration | The server calls an internal system | The address is checked again at sending (TenantAddressPolicy); no redirect to a private target |
| A key is logged or shown twice | A key is stolen | Hash only; no-store header; ShownOnceSpec and SecretLogScan fail the build |
| Rate counters in the cache are lost | Counts below the truth | Counters are batch-written to `api_key_usage`; a loss counts as zero extra calls, never as a blocked key |
| Event shapes and the list of events change | Receivers break | Versioned event names; the event id is stable; a breaking change is a new event type |

## 9. Build order

By dependency, not by story number (sprint allocation comes at sprint planning).

| Step | What | Slices | Needs |
|---|---|---|---|
| 1 | Contract check, screen path check, error body test, public path test, base path guard | 1 | nothing (phase 1) |
| 2 | Tenant from credential and the tenancy probe entries | 2 | platform context and interceptor |
| 3 | Versions: config, policy, guard, breaking-change check | 3 | step 1 |
| 4 | Contract file and reference page build, production and origin tests | 4 | steps 1 and 3 |
| 5 | Key migration, repository, secrets maker, create, list, revoke, change | 5, 6, 7 | LLD-EPIC-INT-02 slices 3 and 4 (audit recorder, secrets port); later phase |
| 6 | Key check on a call, counters, usage report | 8, 9 | step 5 |
| 7 | Webhook registration, address policy, secrets | 10 | steps 5 and R-1 |
| 8 | Publisher, dispatcher, signer, retry, processor, log | 11, 12 | step 7 |

Slices 1 to 4 are phase 1 and stand alone. Slices 5 to 12 are later phase and wait for the opening of the public path. The tenancy probe entries (slice 2) are written at step 2 and run in every later build.

## 10. Test plan summary

Counted from the stories: 12 stories, 76 acceptance criteria, 34 of them security criteria (AC-SEC rows). The security tests (S) come one per criterion from the table of section 7a (24 controls plus 1 N/A). The story test plans are not in the stories file, so the counts below are planned from the slices.

| Type | Tool | Count | Where the result goes |
|---|---|---|---|
| Unit (J) | Vitest, `*.spec.ts` beside the class | 57 files (one per class with logic) | test results folder of the module |
| API (P) | Vitest with supertest, `backend/tests/api` | 9 (one per operation: success, refusal, validation) plus the files named `tests/api/...` in the slices | same |
| Contract (C) | contract test of the API rules | 9 (shape of each answer and of the standard error body) | same |
| Security (S) | the tests of section 7a, `backend/tests/rbac`, `backend/tests/tenancy` | 24 (one per control row) | same |
| Static and configuration (S) | secret scan, rule files, threat note | 5 (contract check, breaking-change check, publisher against running code, secret scan, the structure check) | pipeline reports |
| End-to-end (E) | Playwright, `backend/tests/e2e` | 0 here; a key and webhook journey is planned with the public path in the later phase | same |
| UX | none | 0 (no screen) | - |
| Workflow (WF-) and integration (IT-) journeys | the owning epics | none counted here; the certificate issued and stage completed journeys of other epics trigger events | - |

The dedicated OWASP (O), negative-case (N) and performance (F) suites are listed by name once their skills exist: {blue}O: the 24 criteria; N: one per refusal row of the steps tables (unknown key, revoked key, private address, repeated key); F: the rate limiter and the webhook queue under load{/blue}.

## 11. Open points

{blue}Each point has a suggested answer; none is confirmed. Points are numbered L-n (this LLD); the epic's own open points keep their P-n numbers in the epic file.{/blue}

| # | Point | Suggested answer |
|---|---|---|
| L-1 | The stories name `libs/api-contract`, `libs/api-keys`, `libs/webhooks`, `libs/platform`; the structure document has none of them and plans `integrations` for module M010 | One library `integrations`; build-time checks are scripts in `backend/scripts/contract/` (sub-task ST-INT02-001-IN-01 of LLD-EPIC-INT-02 creates the library) |
| L-2 | Run-time guards of this epic sit in `libs/security` (BasePathGuard, ApiVersionGuard, ApiKeyGuard, TenantFromCredential) | Accept (layer rule B3: they call domain services); promote to the platform register when accepted (request R-2) |
| L-3 | `apps/public-api` is planned but not in the scaffold; phase 1 has no key-checked operation | Create the app when the public path opens; the inbound signed route is a stand-in until then |
| L-4 | Webhook addresses are given by tenants, not by configuration | `TenantAddressPolicy` and an `addressPolicy` option on `OutsideCallClient.call` (request R-1) |
| L-5 | Support time (12 months), notice (6 months), tries (5 over about 24 hours), default key rate (60 a minute), page size (20, maximum 100) | Read from `config/api-versions.ts`, `config/webhooks.ts`, `config/api-keys.ts`; values are the suggested ones of the epic |
| L-6 | A message that finally failed: send again from the log | Not designed; needs its own operation (epic P-6) |
| L-7 | Admin screens for keys, webhooks and the log | Phase 2: front-end slices are added in a later version of this LLD; none exist now |

## 12. Version history

| Version | Date | Change |
|---|---|---|
| 0.1 | 29 Dec 2026 | First draft (pass 1) |
| 0.1 rev. S20.1 | 29 Dec 2026 | Section 3a "Libraries from the HLD" and database items added |
