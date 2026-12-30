# LLD · EPIC-PLT-01 Security Baseline (platform security classes)

**Version 0.1** · 29 Dec 2026 · Draft for review · Pass 1 (design only; pseudo-code comes after acceptance)  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose, scope, status

This is the Low-Level Design of **EPIC-PLT-01**. It designs the **platform security classes** (guards, validation, session, audit, headers, error body, limits, outside-call client and the build gates) once. Every other epic LLD **reuses** them and writes only what is specific to its screens and APIs. The class list that other LLDs cite is the table **Platform security classes (reuse register)** in section 3.

| Item | Value |
|---|---|
| Stories | 17 (US-PLT01-001 to 017), all Backend or platform; no Frontend story. Front-end classes appear only where the story names the shell (headers, text output, hashes). |
| Epic criteria | 62 (AC-SEC-PLT-01 to 62), all placed in section 7a and in a slice; 1 catalogue control not applicable (single sign-on) |
| Contracts | None owned. The epic has no operation of its own; it builds the controls every operation of the three contract files uses. It **uses** API-AUTH-04 to 06 and API-FIL-01 to 03 (owned by other epics) |
| Screens | None |
| Sources read | The epic and its stories; the secure coding baseline of the project (control table and shared components); the project structure document v0.6; the back-end starter (libs, apps, config); the HLD (security and data sections); the API rules and the three contract files (standard error body) |
| Status | Draft v0.1 for review |

**Documents that do not exist yet.** There is **no coding and documentation standard** and **no foundation data model** in this project (those pipeline steps were deferred). So: (1) the limits of this LLD are taken from the skill, **250 lines per class and 30 lines per method**; (2) the trace tags and class block rules are those of the skill; (3) the data this epic needs is listed in the short table of section 5, marked {blue}Suggested - to confirm{/blue}, and moves into the foundation data model when that step is done.

**Paths.** Back-end paths start at `source-code/backend`, front-end paths at `source-code/frontend`, build and infrastructure files at `source-code/` (their final place is fixed by the later step create-ci-cd, point P-5), and `docs/` at the repository root.

## 2. Approach in plain words

- **Reuse first.** The back end is an empty skeleton (every library has only `index.ts` and `module.ts`). The Nest first-party packages for throttling, resilience, idempotency, outbox, locks and configuration are listed in the starter's guidance; each class below is a thin, named wrapper so that its methods stay the same whichever way it is built (point P-2).
- **Written once, applied everywhere.** The guards, pipe, filter and interceptors are registered **globally** at start-up (`SecureBootstrap.apply`), in a fixed order. An epic adds an attribute or a line in a list; it does not write a check.
- **Fail closed.** Every security check runs inside `FailClosedRunner`; an error means refuse.
- **Small classes.** One class, one file, one job; 250 lines and 30 lines per method at most. Thin controllers; repositories are the only code that touches the database (B5).
- **One owner per rule.** Crypto and masking are placed in the lowest layer that needs them (`libs/common`) so that lower libraries can use them without breaking the layer rule (B3).
- **Assume, never block.** Work owned by other epics is reached through a named port with a stand-in (section 8).
- **Wording.** This is the secure coding baseline; nothing here claims a standard or certificate.

## 3. Reuse and change register

### 3.1 What exists in the source today

| Item | What is there | Action | Why |
|---|---|---|---|
| backend/libs/* (20 libraries) | Each has only `src/index.ts` (empty export) and `src/module.ts` (empty module); all are listed in `structure.config.json` by layer | Keep, extend | Fill `security`, `core`, `common`, `database`, `audit`, `observability`, `messaging`, `infrastructure`, `identity`, `certificates`; the other libraries are not touched by this epic |
| backend/libs/security, libs/core | Empty modules in the top layer | Extend | Home of the guards, pipe, filter, interceptors and policies |
| backend/libs/common | Empty module in the base layer | Extend | New: crypto helpers, log masking, safe header value, base exception. Placed here, not in `security`, because `identity`, `audit` and `observability` (lower layers) need them (B3); the story hint said `libs/security` (point P-3) |
| backend/apps/customer-api, admin-api, file-services | `main.ts` and `module.ts` (empty), folders `controllers dtos guards interceptors services transformer` with `.gitkeep` | Keep, extend | Each app registers the global pieces; `file-services/guards` gets one guard |
| backend/apps/background-worker, scheduler-job, control-panel | `main.ts`, `module.ts`, `services/.gitkeep` | Keep, extend | Outbox processor; session clean-up and audit-chain check; the command tools call `StartupCheck` |
| backend/src (sample Nest app: `app.controller.ts`, `app.service.ts`, `main.ts`, `app.module.ts`) | Generator sample with the observability module | Keep for now, outside this epic | Not in the project structure; removed when `customer-api` becomes the first running app (noted for project set-up) |
| backend/config/ | Only `.gitkeep` | Replace the placeholder with files | New: `security.ts`, `env.ts`, `database.ts`, `public-routes.ts`, `outside-addresses.ts` (B12) |
| backend/migrations/, seeds/ | Only `.gitkeep` | Extend | Six migrations of this epic (section 5) |
| backend/tests/api, rbac, tenancy, e2e | Only `.gitkeep` | Extend | Route inventory, direct-call matrix, tenancy probe live here (B13) |
| backend/scripts/check-structure.cjs, structure.config.json | Structure checker; suffix rule for `controllers dtos guards interceptors transformer errors` | Keep, extend | Suffixes for the new folders `pipes filters decorators` are added (point P-1) |
| backend/AGENTS.md first-party package list | Lists throttler, resilience, idempotency, outbox, locks, config, webhooks | Reference | Decision per class in point P-2 |
| frontend/src/proxy.ts | Two lines, empty export | Extend | Header set and origin check (slice 3) |
| frontend/eslint.config.mjs | Exists | Extend | Rule that bans raw HTML insertion |
| frontend/src/components/shared, src/lib | Empty folders | Extend | `OutputEncoder`, `lib/security/*` |
| scripts/check.sh and Makefile (`make check`) | Runs structure, lint, tests; the secret scan runs only if `.gitleaks.toml` exists | Keep, extend | Adds the security gates of slice 15 |
| backend/resources/ | Only `.gitkeep` | Extend | `common-passwords.txt` |

### 3.2 Platform and domain

Every item of this epic is **platform**: no business rule of the customer or administrator modules is written here. The classes placed in `identity` (sessions, lock-out, reset links) and `certificates` (document signing) are domain libraries but hold only platform rules; their owners (the sign-in and certificate epics) call them.

### 3.3 Story hint and class name

The stories name classes in their hints. Where this LLD uses another name or folder, the table says why. Nothing else changes.

| Story hint | Class in this LLD | Reason |
|---|---|---|
| ForbiddenException | AccessDeniedException | Avoids a clash with the framework class of the same name |
| ValidationPipe | StrictValidationPipe | Avoids a clash with the framework class; refuses unknown fields and builds the `fields` list |
| FailClosedFilter | FailClosedRunner | It wraps a check, it does not filter exceptions |
| NoStoreHeader | NoStoreInterceptor | An interceptor is how Nest adds a header to a route |
| OutboxWorker | OutboxProcessor (apps/background-worker) and OutboxDispatcher (libs/messaging) | Runners of jobs sit in `apps/background-worker/processors` (B11) |
| SecureRandom, PasswordHasher, TokenFactory in libs/security | Same names in libs/common | Layer rule B3 (point P-3) |
| SafeHeaderValue, LogMasker in libs/core | Same names in libs/common | Used by `observability` and `messaging`, which sit below `core` (point P-3) |
| ErrorFilter | StandardErrorFilter | Name says what it returns |
| OutputEncoder, SecurityHeaderSet, CorsAllowList (frontend shell) | OutputEncoder, SecurityHeaderSet, ShellProxy, SriHashes in the front end; CorsAllowList in libs/security | The browser rule lives in the shell; the API needs the same list |
| FileChecker, FileStore, ChecksumGuard in apps/file-services | Same names in libs/infrastructure | Rule B17 puts storage plumbing in `infrastructure`; `file-services` and the command tools both need them |
| LockoutPolicy, PasswordPolicy, ResetLinkService, SecondStepCheck in libs/identity | Same names and folder; their tables are owned by `identity` | Avoids a dependency on the staff library before it exists (point P-4) |

### Platform security classes (reuse register)

**This table is the one other epic LLDs cite.** Class names, folders and methods are stable: a later epic never renames them. Each row is built by the sub-task shown; an epic LLD writes `Reuse <class> (LLD-EPIC-PLT-01)` in its section 7a. Columns: class, folder (project structure), methods, how an epic uses it, sub-task.

| Class | Folder | Methods | How an epic uses it | Sub-task |
|---|---|---|---|---|
| RouteGuard | `backend/libs/security/src/guards/` | canActivate, readCaller | Add @RequirePermission('x') on the route; the guard is global, nothing else to write. | ST-PLT01-001-BE-01 |
| PublicRouteList | `backend/libs/security/src/services/` | isPublic | Never called by an epic; an epic adds its public routes to config/public-routes.ts. | ST-PLT01-001-BE-02 |
| PublicRoutes | `backend/config/` | (constant: list of method and path) | Add one line per public route of the epic, with the reason. | ST-PLT01-001-BE-03 |
| PermissionResolver | `backend/libs/security/src/services/` | resolve, has | Call has(caller, permission) in a service when a rule depends on the right (not only on the route). | ST-PLT01-001-BE-04 |
| HolderPolicy | `backend/libs/security/src/policies/` | assertHolder | Call assertHolder(item, caller) before acting on an item that waits for a named holder. | ST-PLT01-001-BE-05 |
| RequirePermission | `backend/libs/security/src/decorators/` | forRoute | Put it on every controller method that is not public. | ST-PLT01-001-BE-06 |
| PermissionChangeRecorder | `backend/libs/security/src/services/` | record | Call record(change) in the role or permission change service of the epic. | ST-PLT01-001-BE-07 |
| TenantContextInterceptor | `backend/libs/security/src/interceptors/` | intercept | Registered once per app (APP_INTERCEPTOR); epics never set the tenant. | ST-PLT01-001-BE-08 |
| TenantContext | `backend/libs/database/src/` | run, current, requireTenant | Read the tenant with requireTenant(); never take it from a body or URL. | ST-PLT01-001-BE-09 |
| BaseModel | `backend/libs/database/src/models/` | forTenant, $beforeInsert | Every entity model of the epic extends BaseModel; reads go through forTenant. | ST-PLT01-001-BE-10 |
| RlsSession | `backend/libs/database/src/services/` | bind | Used inside TransactionHelper; epics do not call it. | ST-PLT01-001-BE-11 |
| TenantPolicyBuilder | `backend/libs/database/src/utils/` | apply | Call apply(knex, 'table') in the migration that adds a tenant-owned table. | ST-PLT01-001-BE-12 |
| RolePermissionReaderPort | `backend/libs/security/src/ports/` | read | Implemented once by the staff and access epic; epics never call it. | ST-PLT01-001-BE-13 |
| InMemoryRolePermissionReader | `backend/libs/security/src/ports/` | read, seed | Stand-in for tests of every epic until the staff and access tables exist. | ST-PLT01-001-BE-14 |
| AccessDeniedException | `backend/libs/security/src/errors/` | (403 standard error) | Thrown by the guards; an epic throws it for a record-level refusal. | ST-PLT01-001-BE-15 |
| RouteInventory | `backend/tests/api/` | collect, assertGuardedOrPublic | Runs for every app in the build; an epic does nothing except keep its routes on the rules. | ST-PLT01-001-BE-16 |
| RbacMatrix | `backend/tests/rbac/` | forEachRestrictedAction | List each restricted action of the epic once; the matrix calls it directly as every other role. | ST-PLT01-001-BE-17 |
| TenancyProbe | `backend/tests/tenancy/` | crossTenantRead, crossTenantWrite | Add each new tenant-owned resource to the probe list. | ST-PLT01-001-BE-18 |
| StrictValidationPipe | `backend/libs/core/src/pipes/` | transform | Used globally; an epic only declares the schema of its DTO (field rules from the contract). | ST-PLT01-002-BE-01 |
| SortFilterWhitelist | `backend/libs/core/src/services/` | assertSort, assertFilter | Give each list endpoint its allowed sort and filter names; call assert before the repository. | ST-PLT01-002-BE-02 |
| SafeHeaderValue | `backend/libs/common/src/services/` | clean | Wrap any value written to a response header, log line or e-mail header. | ST-PLT01-002-BE-03 |
| PlainDataReader | `backend/libs/core/src/services/` | parse | Use to read a file, message or queue job body: a schema and plain data only. | ST-PLT01-002-BE-04 |
| SearchTerm | `backend/libs/database/src/utils/` | toLikePattern | Wrap a user search text before it goes to a repository filter. | ST-PLT01-002-BE-05 |
| SafeCommand | `backend/libs/common/src/services/` | run | Only way to start a program; the program and its arguments are on a fixed list. | ST-PLT01-002-BE-06 |
| ValidationFailedException | `backend/libs/core/src/errors/` | (422, fields) | Thrown by the pipe; an epic throws it for a rule broken between fields. | ST-PLT01-002-BE-07 |
| OutputEncoder | `frontend/src/components/shared/OutputEncoder/` | render | Show any server or user text through OutputEncoder; raw HTML is never set. | ST-PLT01-003-FE-01 |
| SecurityHeaderSet | `frontend/src/lib/security/` | build | Not called by an epic; a new outside source is added to the list in this file. | ST-PLT01-003-FE-03 |
| ShellProxy | `frontend/src/` | applyHeaders, checkOrigin | Not called by an epic. | ST-PLT01-003-FE-04 |
| SriHashes | `frontend/src/lib/security/` | forUrl | Add the hash when a layout loads a script or style from another origin. | ST-PLT01-003-FE-05 |
| CorsAllowList | `backend/libs/security/src/services/` | isAllowed | Used once in each app's start-up; origins come from config. | ST-PLT01-003-BE-01 |
| SecurityHeadersInterceptor | `backend/libs/security/src/interceptors/` | intercept | Registered once per app; every API response carries the set. | ST-PLT01-003-BE-02 |
| FileChecker | `backend/libs/infrastructure/src/services/` | check | Call check(bytes, name, size, allowedKinds) before any file is stored. | ST-PLT01-004-BE-01 |
| FileStoragePort | `backend/libs/infrastructure/src/ports/` | put, get, remove | Never imported by a domain lib except through FileStore. | ST-PLT01-004-BE-02 |
| FileStore | `backend/libs/infrastructure/src/services/` | put, get | Store and read every upload through FileStore (the database holds the reference only). | ST-PLT01-004-BE-04 |
| ChecksumGuard | `backend/libs/infrastructure/src/services/` | compute, verify | Used by FileStore; call directly to protect any other stored value. | ST-PLT01-004-BE-05 |
| HmacSigner | `backend/libs/common/src/services/` | sign, verify | Sign and check any short code or message with a key from the key service. | ST-PLT01-004-BE-06 |
| DocumentSigner | `backend/libs/certificates/src/services/` | sign, verify | The certificate epic calls sign when issuing and verify on the public check. | ST-PLT01-004-BE-07 |
| DownloadPermissionGuard | `backend/apps/file-services/src/guards/` | canActivate | Put on the download route of the files epic. | ST-PLT01-004-BE-08 |
| FileRefusedException | `backend/libs/infrastructure/src/errors/` | (422 or 409) | Thrown by FileChecker and FileStore. | ST-PLT01-004-BE-09 |
| StatusTransitionPolicy | `backend/libs/core/src/policies/` | assertAllowed | Give the table of allowed steps of the entity; call assertAllowed(table, from, to) in the service. | ST-PLT01-005-BE-01 |
| TransitionTable | `backend/libs/core/src/interfaces/` | (interface) | Declare the table as data next to the entity. | ST-PLT01-005-BE-02 |
| IdempotencyInterceptor | `backend/libs/core/src/interceptors/` | intercept | Put on every state-changing route that has the Idempotency-Key header in the contract. | ST-PLT01-005-BE-03 |
| IdempotencyRecordRepository | `backend/libs/core/src/repositories/idempotency-record/` | find, save, purgeOlderThan | Not used by an epic. | ST-PLT01-005-BE-04 |
| IllegalTransitionException | `backend/libs/core/src/errors/` | (409) | Thrown by the policy. | ST-PLT01-005-BE-06 |
| ThreatNoteTemplate | `docs/foundation/threat-notes/` | (document) | Copy for each sensitive flow of the epic: sign-in, signing, money, reassignment, upload, public check. | ST-PLT01-005-IN-01 |
| TransactionHelper | `backend/libs/database/src/services/` | run, afterCommit | Wrap the multi-step action in run(fn); register cache fills with afterCommit(fn). | ST-PLT01-006-BE-01 |
| OutboxWriter | `backend/libs/database/src/services/` | add | Call add(effect, payload) inside run(fn) for mail, session revoke or any side effect that must not run on rollback. | ST-PLT01-006-BE-02 |
| OutboxEntryRepository | `backend/libs/database/src/repositories/outbox-entry/` | add, claimBatch, markDone, markFailed | Not used by an epic. | ST-PLT01-006-BE-04 |
| OutboxDispatcher | `backend/libs/messaging/src/services/` | dispatch | An epic registers a handler for its effect name; dispatch calls it once per entry. | ST-PLT01-006-BE-05 |
| OutboxProcessor | `backend/apps/background-worker/src/processors/` | run | Not used by an epic. | ST-PLT01-006-BE-06 |
| ActionFailedException | `backend/libs/database/src/errors/` | (standard error) | Thrown by run(fn) after rollback. | ST-PLT01-006-BE-07 |
| RateLimiter | `backend/libs/security/src/services/` | hit, peek | Call hit(key, rule) for a limit that depends on a business key (for example a mobile number). | ST-PLT01-007-BE-01 |
| RateLimitGuard | `backend/libs/security/src/guards/` | canActivate | Put @RateLimit(rule) on a route; global default rule applies to all others. | ST-PLT01-007-BE-02 |
| RequestLimitsPolicy | `backend/libs/security/src/policies/` | assertWithin | List endpoints call assertWithin(pageSize); body size is set in the app start-up. | ST-PLT01-007-BE-03 |
| FailClosedRunner | `backend/libs/security/src/services/` | run | Wrap any new security check in run(check) so an error means refuse. | ST-PLT01-007-BE-04 |
| CachePort | `backend/libs/infrastructure/src/ports/` | incrementWithExpiry, setIfAbsent, get | Counters, replay records and breaker state use it; never import the cache software. | ST-PLT01-007-BE-05 |
| RateLimitedException | `backend/libs/security/src/errors/` | (429) | Thrown by the guard. | ST-PLT01-007-BE-07 |
| CheckFailedException | `backend/libs/security/src/errors/` | (refusal) | Thrown by FailClosedRunner. | ST-PLT01-007-BE-08 |
| SecureRandom | `backend/libs/common/src/services/` | bytes, token, digits | Only source of random values; a non-secure random call fails the build. | ST-PLT01-008-BE-01 |
| PasswordHasher | `backend/libs/common/src/services/` | hash, verify, needsRehash, verifyDummy | Hash any password-like secret; never store the original. | ST-PLT01-008-BE-02 |
| TokenFactory | `backend/libs/common/src/services/` | create, hashForStore | Make every session value, reset link, key or one-time value with create; store only hashForStore. | ST-PLT01-008-BE-03 |
| KeyServicePort | `backend/libs/infrastructure/src/ports/` | getKey, currentKeyId | Get a signing or encryption key by name; never read a key from code. | ST-PLT01-008-BE-04 |
| CredentialRepository | `backend/libs/identity/src/repositories/credential/` | save, findByOwner | Identity epics store a password or token hash through it. | ST-PLT01-008-BE-07 |
| LockoutPolicy | `backend/libs/identity/src/policies/` | recordFailure, isLocked, unlock | Sign-in service of the staff epic calls isLocked before checking the password and recordFailure after a miss. | ST-PLT01-009-BE-01 |
| SignInAttemptStateRepository | `backend/libs/identity/src/repositories/sign-in-attempt-state/` | find, increment, reset | Not used by an epic. | ST-PLT01-009-BE-02 |
| PasswordPolicy | `backend/libs/identity/src/services/` | check | Call check(newPassword, accountId) on set and change. | ST-PLT01-009-BE-04 |
| BreachedPasswordList | `backend/libs/identity/src/services/` | contains | Used by PasswordPolicy. | ST-PLT01-009-BE-05 |
| PasswordHistoryRepository | `backend/libs/identity/src/repositories/password-history/` | recent, add | Used by PasswordPolicy. | ST-PLT01-009-BE-06 |
| ResetLinkService | `backend/libs/identity/src/services/` | create, redeem | The reset operation calls create (mail the link) and redeem (set the password). | ST-PLT01-009-BE-07 |
| ResetLinkRepository | `backend/libs/identity/src/repositories/reset-link/` | save, findByHash, markUsed | Used by ResetLinkService. | ST-PLT01-009-BE-08 |
| SecondStepCheck | `backend/libs/identity/src/services/` | isRequired, verify | Sign-in service asks isRequired(role) and verify(account, code) before issuing a session. | ST-PLT01-009-BE-09 |
| SecondStepSecretRepository | `backend/libs/identity/src/repositories/second-step-secret/` | find | Used by SecondStepCheck. | ST-PLT01-009-BE-10 |
| NeutralAnswerPolicy | `backend/libs/identity/src/policies/` | respond | Return the same answer and time for a known and an unknown account on sign-in and reset requests. | ST-PLT01-009-BE-11 |
| AccountLockedException | `backend/libs/identity/src/errors/` | (423) | Thrown by the sign-in service when isLocked. | ST-PLT01-009-BE-12 |
| AccessTokenService | `backend/libs/core/src/services/` | issue, verify | Not called by an epic; the guards use verify. Audience differs for customer-api and admin-api (a token of one never opens the other). | ST-PLT01-010-BE-01 |
| SessionService | `backend/libs/identity/src/services/` | issue, validate, touch, listActive | The sign-in operation of an epic calls issue after the proof is accepted. | ST-PLT01-010-BE-02 |
| RefreshRotation | `backend/libs/identity/src/services/` | rotate | The refresh operation calls rotate and returns the new pair. | ST-PLT01-010-BE-03 |
| SessionRepository | `backend/libs/identity/src/repositories/session/` | insert, lockByRefreshHash, markUsed, revokeFamily, listActive | Not used by an epic. | ST-PLT01-010-BE-04 |
| SessionEnd | `backend/libs/core/src/services/` | end | Call end(target, reason) for sign-out, role removal, account lock, administrator action; never revoke a session another way. | ST-PLT01-010-BE-06 |
| SessionCookieWriter | `backend/libs/security/src/services/` | write, clear | Sign-in and sign-out operations use it; flags come from SecurityConfig. | ST-PLT01-010-BE-07 |
| SessionGuard | `backend/libs/security/src/guards/` | canActivate | Global; runs before RouteGuard. | ST-PLT01-010-BE-08 |
| SessionCleanup | `backend/apps/scheduler-job/src/services/` | run | Not used by an epic. | ST-PLT01-010-BE-09 |
| SensitiveFieldList | `backend/libs/common/src/constants/` | (constant) | Add a field name when an epic introduces a sensitive field. | ST-PLT01-011-BE-01 |
| LogMasker | `backend/libs/common/src/services/` | mask, maskLine | Used by the logger; call mask(object) before any manual log of a record. | ST-PLT01-011-BE-02 |
| MaskedLogger | `backend/libs/observability/src/services/` | log, warn, error | The only logger an epic uses. | ST-PLT01-011-BE-03 |
| ResponseMapper | `backend/libs/core/src/services/` | map | Every transformer of an app calls map(entity, shape). | ST-PLT01-011-BE-04 |
| NoStoreInterceptor | `backend/libs/security/src/interceptors/` | intercept | Put @NoStore() on a route that returns tokens, personal data or documents. | ST-PLT01-011-BE-05 |
| StandardErrorFilter | `backend/libs/core/src/filters/` | catch | Registered once per app; an epic throws its own exception and the filter makes the body. | ST-PLT01-011-BE-06 |
| BaseException | `backend/libs/common/src/errors/` | toBody | Every exception of every lib extends it. | ST-PLT01-011-BE-07 |
| AuditWriter | `backend/libs/audit/src/services/` | record, recordRefusal | Call record(event) in the action's transaction for any administrator action or privilege change. | ST-PLT01-012-BE-01 |
| AuditContextBuilder | `backend/libs/audit/src/services/` | fromRequest | Used by AuditWriter and AuditInterceptor. | ST-PLT01-012-BE-02 |
| AuditInterceptor | `backend/libs/audit/src/interceptors/` | intercept | Put @Audited('action') on an administrator route; the entry is written for you. | ST-PLT01-012-BE-03 |
| AuditChainHasher | `backend/libs/audit/src/services/` | link | Not used by an epic. | ST-PLT01-012-BE-04 |
| AuditChainVerifier | `backend/libs/audit/src/services/` | verify, verifyOnRead | The audit read operation calls verifyOnRead. | ST-PLT01-012-BE-05 |
| AuditEntryRepository | `backend/libs/audit/src/repositories/audit-entry/` | append, lastHash, range | Not used by an epic. | ST-PLT01-012-BE-07 |
| SecurityEventEmitter | `backend/libs/observability/src/services/` | emit | Call emit(kind, detail) for a failure the alarms should count (a refusal, a breaker opening). | ST-PLT01-013-BE-01 |
| SecurityConfig | `backend/config/` | lockout, session, cookie, limits, retry | Read every duration, threshold and cookie flag from it; never write a number in code. | ST-PLT01-014-BE-01 |
| EnvSchema | `backend/config/` | parse | Add a setting here (and in .env.example) for each new environment value. | ST-PLT01-014-BE-02 |
| StartupCheck | `backend/libs/core/src/services/` | run | Called by main.ts of every app and of every command tool. | ST-PLT01-014-BE-04 |
| SecureBootstrap | `backend/libs/core/src/services/` | apply | Called by main.ts of every app. | ST-PLT01-014-BE-05 |
| OutsideCallClient | `backend/libs/messaging/src/services/` | call | Every call to a provider goes through call(target, request); target is a name from config, never an address. | ST-PLT01-016-BE-01 |
| AddressAllowList | `backend/libs/messaging/src/policies/` | assertAllowed | Used by the client. | ST-PLT01-016-BE-02 |
| OutsideAddresses | `backend/config/` | (constant) | Add the provider's address here when a new provider is added. | ST-PLT01-016-BE-03 |
| RetryPolicy | `backend/libs/messaging/src/policies/` | nextDelay, canRetry | Used by the client and by the outbox worker. | ST-PLT01-016-BE-04 |
| CircuitBreaker | `backend/libs/messaging/src/services/` | allow, recordSuccess, recordFailure | Used by the client; state is kept per target. | ST-PLT01-016-BE-05 |
| ConcurrencyCap | `backend/libs/messaging/src/services/` | acquire, release | Used by the client. | ST-PLT01-016-BE-06 |
| OutsideCallFailedException | `backend/libs/messaging/src/errors/` | (standard error) | Thrown by the client. | ST-PLT01-016-BE-07 |
| SignatureVerifier | `backend/libs/security/src/services/` | verify | The inbound endpoint of the integrations epic puts SignatureGuard on its route. | ST-PLT01-017-BE-01 |
| ReplayGuard | `backend/libs/security/src/services/` | checkAndRemember | Used by SignatureGuard. | ST-PLT01-017-BE-02 |
| SignatureGuard | `backend/libs/security/src/guards/` | canActivate | Put on every route that outside systems call. | ST-PLT01-017-BE-03 |
| BadSignatureException | `backend/libs/security/src/errors/` | (401) | Thrown by the guard. | ST-PLT01-017-BE-04 |

Classes and files for infrastructure, pipeline and document items (kind IN) are in the slices, not in this register: nothing in the code of another epic calls them.

## 3a. Libraries from the HLD

Added in sprint S20.1 (HLD v3; `docs/foundation/stack-map.json`; check: `check_stack.py`). A library here is not hand-made and not swapped without the owner's decision.

| Concern | Library | How this epic uses it |
|---|---|---|
| Data access | `objection` 3 on `knex` 3, `pg` | Models extend the ORM base model; a repository keeps its contract and its `database.ts` uses Knex. No hand-written SQL interface, no Prisma |
| Passwords | `argon2` | argon2id |
| Tokens | `@nestjs/jwt` | Access tokens (refresh values are random and stored as keyed hashes); keys from the secrets store |
| Logging | `nestjs-pino` | JSON lines with tenant and request id; masked |
| Look | `tailwindcss` 4 with design tokens | Screens built from the tokens |

**Database items.** Tables of section 5: `audit_entry`, `idempotency_record`, `outbox_entry`, `credential`, `sign_in_attempt_state`, `password_history`, `reset_link`, `second_step_secret`, `session`, `stored_file`. For each table this epic owns: a Knex migration with a timestamp name (up and down), a row-level policy through `TenantPolicyBuilder` when the table holds tenant data, an ObjectionJS model, a repository on Knex behind its contract, wiring at run time, and an integration test on PostgreSQL run as the application role (not superuser, not table owner).

## 3b. Database connection, migrations and repositories (DEF-PLT-002)

The database library opens the connection (`createDatabase`, node-postgres through Knex 3). `DatabaseSettings` (config) gives each role its connection: `dealer_app` for the application, `dealer_owner` for migrations, `dealer_jobs` for the two cross-tenant jobs; no role is a superuser or can bypass row-level security. The app registers `DatabaseModule` with those settings. `KnexTransactionRunner` gives `TransactionHelper` real transactions; `RlsSession` sets the tenant for that transaction only. Migrations have timestamp names, are listed in `migrations/index.ts` and run with `npm run db:migrate` as the owner. `dealer_jobs` has its own policies on `outbox_entry` (UPDATE of `status`, `attempts`, `next_attempt_at` only) and `idempotency_record` (SELECT and DELETE). `certificate_file` refers to `certificate` by `(tenant_id, certificate_id)`, so the database refuses another tenant's certificate. 

**Repositories (proposal C).** Every `database.ts` repository is an ObjectionJS model on Knex, with its contract unchanged. Each call goes through `TenantDatabase.run`: it joins the open transaction, or opens a short one and binds the tenant; with no tenant in context it raises `CONTEXT_MISSING` and does not return an empty result. The idempotency purge and the outbox claim and mark calls use the `dealer_jobs` connection. `columnsOf` drops the undefined fields of a model before a write or a row check.

**Who sets the tenant.** A guard or job that already knows the tenant runs its repository calls inside `TenantContext.run`, with the unit where it has one: the session, route, tenant-open, download-permission and customer-idle guards, the certificate render processor, the progress retention job, the dead-letter handler of the text message job and the platform action command (which also refuses a `--tenant` that is neither a UUID nor the word `platform`). `AuditWriter` takes a transaction runner so that concurrent writes make one chain; wiring must pass `TransactionHelper`.

The outbox repository and public sign-in routes are in section 3d.

**The reserved platform id (DEF-PLT-006).** `PLATFORM_TENANT_ID` (database library) holds the audit entries of actions that belong to no dealer. `RecordPlatformActionCommand` stores it for `--tenant=platform`. No real tenant can use it: the tenant resolver never gives it out, and migration `202612291000_create_platform_tenant_guard` makes every tenant table except `audit_entry` refuse it; a later tenant table adds the same check, and an integration test fails if it does not. The code that creates tenants (not built yet) takes a generated version 4 id. The tenant list of the audit chain check includes this id.

## 3c. Gates (DEF-CUS-034, DEF-PLT-002)

`scripts/check.sh` and the pipeline stage "Tests and structure" run: back-end lint over all product code, the type check of both sides, `check_lint_gate.py` (today's front-end lint errors are a committed count per file and rule in `lint-baseline.json`, counted with inline comments ignored; it may only fall), `check_stack_gate.py` the front-end unit tests (`test:unit`; the gate fails if they cannot run, DEF-PLT-012) and the integration suite on PostgreSQL. In the pipeline the database is made for the run and removed after it.

The local gate runs gitleaks over the whole history, from the PATH or from its pinned image with no network; if neither can run it fails with NOT CHECKED. `.gitleaksignore` holds single judged findings, never a folder or a rule. The pipeline's secret scan reads the same rules file (DEF-PLT-007). The pipeline has no server yet: NOT RUN.

## 3d. Start-up, wiring and tenant context (DEF-PLT-001, 005, 007, 009, 010)

As built and merged in S20.2 (29 Dec 2026).

**Start-up (DEF-PLT-001).** Each application under `backend/apps` has a `main.ts` that checks its settings (`startSettings`: `EnvSchema`, `SecurityConfig`, `DatabaseSettings`), opens the database and the cache (`openResources`), and serves through `serveApplication`: `SecureBootstrap`, then the two health routes of `public.v1.json` as plain server routes (no guard, no tenant data). `local` listens on 127.0.0.1 only. `tsc` builds `apps`, `libs` and `config`; a resolve hook maps `@libs/<name>` to the built library.

**Wiring.** `customer-api`, `background-worker` and `scheduler-job` each build their parts in one typed file, `apps/<app>/src/wiring/compose.ts`, on the `Database*` repositories of section 3b. A library that keeps its repositories private hands out ready-wired storage (`assessmentStorage`).

**Stand-ins.** A part another epic builds is in `libs/local-stand-ins`, made only by `localStandIn(appEnv, name)`, which refuses every environment but `local`. No application file imports a fake; a test holds this.

**Tenant context (DEF-PLT-005).** `TenantContextInterceptor` is registered by `SecureBootstrap` before the idempotency interceptor and lets the written public routes through. A public sign-in route takes its tenant from the signed dealer token or the registration handle; `GET auth/consent-notice` takes the query parameter `dealerToken` (`ConsentNoticeTenantInterceptor`). The worker and each job run one tenant's work inside `TenantContext.run`; the audit chain check includes `PLATFORM_TENANT_ID`. `TenantOpenGuard` is registered when the tenant register exists (EPIC-TNT-01).

**Cookie sign-in (DEF-PLT-010).**

| Rule | Design |
|---|---|
| Access token | read from the `Authorization` header, or else from the `access_token` cookie; two cookies of the name count as none |
| Refresh | `POST auth/token/refresh` is a public route checked by its `refresh_token` cookie, with no permission. The value starts with the tenant id, which is untrusted until a session row is found; the stored hash is of the whole value; a reused value ends the session family |
| Origin | a request that is not GET, HEAD or OPTIONS and carries a sign-in cookie must name an allowed origin exactly, else 403; a missing `Origin` is refused. Another subdomain is another origin. Whatever forwards requests to the API must pass `Origin` unchanged |

**Customer session guard.** `customer-api` runs the idle check (`CustomerIdleGuard`) and then `SessionGuard`, which puts the session on the request, as one guard.

**Pipeline and outbox.** The secret scan reads `source-code/.gitleaks.toml` (DEF-PLT-007). `OutboxEntryRepository.add` takes the open transaction (`UnitOfWork`) and writes through ObjectionJS (DEF-PLT-009).

Proposals, with what was tried: `docs/defects/fixes/DEF-PLT-001/`, `DEF-PLT-005/`, `DEF-PLT-007/`, `DEF-PLT-009/`.
**The screen's address (DEF-PLT-011, S20.3).** In a local run `npm run dev:local` serves the front end over HTTPS on 127.0.0.1 only, with a certificate made on the machine, and the development server forwards `/api/*` to `API_ORIGIN`, which must be an address of that machine. The browser's `Origin` header passes unchanged, so the front end's and the API's origin checks both apply. A production build forwards nothing: the load balancer routes `/api` by path (HLD).

## 3e. Libraries of the HLD, as built (DEF-PLT-003, S20.6)

| Class | As built | Unchanged |
|---|---|---|
| `StrictValidationPipe` (slice 2) | Value checks are `class-validator` decorators (`Field` rule); DTOs are decorated classes; `class-transformer` is given only scalar values | Constructor, messages, unknown-field and plain-object checks on the raw input, length count, the three format patterns, query and path coercion, depth limit; the rule-object form |
| `PasswordHasher` (slice 8) | `argon2` (argon2id, 19456 KiB, 2 passes, 1 lane); `hash`, `verify`, `verifyDummy` return promises. The lint rules `no-floating-promises` and `no-misused-promises` are errors | PHC format, `needsRehash`, dummy check |
| `PasswordPolicy`, `ResetLinkService` (slice 9) | Await the hasher; history is checked one by one | Rules and refusals |
| `AccessTokenService` (slice 10) | `@nestjs/jwt` signs and checks the signature (HS256 only) | Exact header, length limit, claims, audience, issued-at not in the future, key of 32 bytes or more |
| `MaskedLogger` (slice 11) | Writes through `pino`; masks context and the finished line. The framework's messages go through `nestjs-pino` classes (its module is not registered, so no headers or cookies are logged) and are JSON, masked. The request id is set at the start-up gate | Interface and line shape, `LogMasker` |
| `serveApplication` (slice 14) | Swagger page at `/api-docs` over the committed contract, only when `APP_ENV` is `local` and `DOCS_ENABLED` is true (customer and admin APIs) | Production refuses `DOCS_ENABLED=true` |

Open: the HLD says the OpenAPI file is generated from code; it is still kept by hand. The full product image was not built with `argon2` (not checked).

**Changed on 30 Dec 2026 (S20.10, DEF-PLT-017, approved by the owner).** Every page of the front end is rendered for its request: `cacheComponents` and `partialPrefetching` are off and the root layout waits for the request, so that Next.js writes the nonce of the answer on its scripts. The security policy and `ShellProxy` are unchanged. The page for an unknown address is our own `app/not-found.tsx`, because the built-in one styles itself inline, which the policy refuses. Every sprint closes with `npm run test:production` (part of `scripts/check.sh`): each built screen on a production build in Edge, with no refusal by the policy, the expected policy, a new nonce for each answer and no caching of pages.

## 4. Architecture

### 4.1 Back-end layers and classes

```mermaid
flowchart TB
  subgraph APPS["apps: customer-api, admin-api, file-services, background-worker, scheduler-job, control-panel"]
    BOOT["SecureBootstrap.apply registers the global pieces"]
  end
  subgraph CORE["application core: libs/core and libs/security"]
    SEC["RateLimitGuard, SessionGuard, RouteGuard, SignatureGuard, SecurityHeadersInterceptor, NoStoreInterceptor, TenantContextInterceptor, PermissionResolver, HolderPolicy, FailClosedRunner, CorsAllowList, SessionCookieWriter"]
    COR["StrictValidationPipe, IdempotencyInterceptor, StandardErrorFilter, ResponseMapper, StatusTransitionPolicy, SessionEnd, AccessTokenService, StartupCheck"]
  end
  subgraph DOM["domain: identity, certificates"]
    IDN["SessionService, RefreshRotation, LockoutPolicy, PasswordPolicy, ResetLinkService, SecondStepCheck"]
    CER["DocumentSigner"]
  end
  subgraph TECH["technical: database, audit, infrastructure, messaging, observability"]
    DB["TenantContext, BaseModel, TransactionHelper, OutboxWriter"]
    AUD["AuditWriter, AuditChainVerifier"]
    INF["FileChecker, FileStore, CachePort, KeyServicePort"]
    MSG["OutsideCallClient, OutboxDispatcher"]
    OBS["MaskedLogger, SecurityEventEmitter"]
  end
  subgraph BASE["base: libs/common"]
    CMN["SecureRandom, PasswordHasher, TokenFactory, HmacSigner, LogMasker, SafeHeaderValue, BaseException"]
  end
  APPS --> CORE --> DOM --> TECH --> BASE
  CORE --> TECH
  DOM --> BASE
```

An arrow means "may import". A lower layer never imports a higher one (B3); `identity` does not import `security`, so the rate limit on sign-in is a guard on the route, not a call inside `identity`.

### 4.2 Session life (the one lifecycle of this epic)

```mermaid
stateDiagram-v2
  [*] --> Active: SessionService.issue
  Active --> Used: RefreshRotation.rotate (refresh value taken)
  Used --> Active: new value issued
  Active --> Revoked: SessionEnd.end (sign-out, idle or absolute limit, lock, role removed, administrator)
  Used --> Revoked: refresh value presented again (reuse ends the family)
  Revoked --> [*]
```

### 4.3 Front-end folders

Only the shell is touched: `frontend/src/proxy.ts` (extended), `frontend/src/lib/security/` (`security-header-set.ts`, `sri-hashes.ts`), `frontend/src/components/shared/OutputEncoder/` (folder with `OutputEncoder.tsx`, `index.ts`, test; rule F2), `frontend/scripts/check-sri.cjs`, and the lint rule in `frontend/eslint.config.mjs`. No page, feature or route is added.

## 5. Data

The foundation data model does not exist yet (step deferred). {blue}Suggested - to confirm: the tables this epic needs, to be merged into the foundation data model later. Every tenant-owned table has `tenant_id` (T1) and a row-level policy added by `TenantPolicyBuilder.apply`; the audit table is append only.{/blue}

{blue}

| Table | Library (owner) | Main columns | Rule | Criteria |
|---|---|---|---|---|
| audit_entry | libs/audit | id, tenant_id, unit_id, kind (action, refusal, sign-in, session-end, privilege), actor_id, what, result, occurred_at, prev_hash, hash | One per event; append only (the application user may insert, not update or delete); chain per tenant | 50, 55, 05, 47 |
| idempotency_record | libs/core | id, tenant_id, key, route, caller_id, result_status, result_body_ref, created_at | Unique on tenant, caller, route, key; purged after 24 hours | 21 |
| outbox_entry | libs/database | id, tenant_id, effect, payload, status (new, done, failed), attempts, next_attempt_at, created_at | Written in the action's transaction; claimed by the worker with skip locked | 26 |
| credential | libs/identity | id, tenant_id, owner_id, kind, hash, algorithm, created_at | Password and token hashes only; never the original | 08 |
| sign_in_attempt_state | libs/identity | account_id, tenant_id, failed_count, last_failed_at, locked_until | One row per account; read before every sign-in check | 39 |
| password_history | libs/identity | id, account_id, hash, created_at | Last N hashes (N from configuration) | 40 |
| reset_link | libs/identity | id, account_id, value_hash, expires_at, used_at | Single use; valid 24 hours (suggested) | 40 |
| second_step_secret | libs/identity | account_id, secret_encrypted, enrolled_at | Written by the staff epic at enrolment; read here | 45 |
| session | libs/identity | id, tenant_id, owner_id, family_id, refresh_hash, status (active, used, revoked), issued_at, last_seen_at, absolute_expires_at, ended_reason | One row per refresh value; the family is the sign-in | 41, 43, 46, 47 |
| stored_file | libs/infrastructure | id, tenant_id, storage_key, kind, size, checksum, created_at | The database holds the reference, never the bytes (B17) | 16, 49 |
| rate counters, replay records, breaker state | cache (CachePort) | key, count, expires_at | Kept in the cache with an expiry, not in the database | 22, 54, 62 |

{/blue}

Read and write per story (tables of other epics are read only):

| Story | Reads | Writes |
|---|---|---|
| 001 | role and permission tables (staff and access epic) through `RolePermissionReaderPort`; every tenant-owned table through `BaseModel.forTenant` | audit_entry (refusals) |
| 002, 003 | none | none |
| 004 | stored_file | stored_file, audit_entry |
| 005 | idempotency_record | idempotency_record |
| 006 | outbox_entry | outbox_entry |
| 007 | cache counters | cache counters |
| 008 | key service | credential |
| 009 | sign_in_attempt_state, password_history, reset_link, second_step_secret | the same, audit_entry |
| 010 | session | session, audit_entry |
| 011 | none | none |
| 012 | audit_entry | audit_entry |
| 013, 014, 015 | none (settings, infrastructure and build files) | none |
| 016 | none | cache (breaker state) |
| 017 | cache (replay records) | cache |

## 5a. Schema corrections from the HLD data dictionary check (29 Dec 2026)

The migrations stay the authority. Existing migrations are not edited: a built table is changed by a new migration. Where this section and section 5 differ, this section applies. Built in sprint S20.8 (30 Dec 2026).

| Table | Change | Files | Sub-task |
|---|---|---|---|
| `changeable tables` | `created_at`, `updated_at` (set by a trigger) | `backend/migrations/202612300901_add_record_timestamps.ts` | ST-PLT01-001-BE-19 |
| `built tables that point at another` | foreign keys on `(tenant_id, id)` | `backend/migrations/202612300902_add_tenant_foreign_keys.ts` | ST-PLT01-001-BE-20 |
| `idempotency_record` | `request_hash`; same key with another request is refused (409) | `backend/migrations/202612300903_add_request_hash.ts`, `IdempotencyInterceptor`, model | ST-PLT01-005-BE-08 |
| `outbox_entry` | `last_error` | `backend/migrations/202612300904_add_outbox_last_error.ts`, outbox processor, repository | ST-PLT01-006-BE-09 |
| `session` | `ended_at`; deleted 30 days after it ends | `backend/migrations/202612300905_add_session_ended_at.ts`, session repository, `SessionCleanup` | ST-PLT01-010-BE-13 |

As built:

- A time the application gives for `updated_at` (stage and tip states) is kept; otherwise a trigger sets it. Rows written before the upgrade hold the time of the upgrade as `created_at` and `updated_at`.
- The foreign-key migration and the backfills lift the forced row-level security for their own transaction (`migrations/owner-sight.ts`), because it binds the table owner too.
- The request hash is SHA-256 of the query and the key-sorted body; a multipart upload is not compared (owner's decision, 30 Dec 2026). It is not keyed: before a staff password operation is protected this way, key it or leave that body out.
- The reason of a failed try is masked by `libs/database/src/repositories/outbox-entry/reason.ts` and passed by the background worker's outbox processor.
- `ended_at` is set by the session repository (`markUsed`, `revokeFamily`). `SessionCleanup` removes through a second repository on the jobs connection, so the scheduler now needs `DB_JOBS_PASSWORD`. The jobs role may read only `tenant_id` and `ended_at`, and delete.

## 6. Slices

This epic has no screens, so a **slice is one story** with its classes. 17 slices, 164 files (sub-tasks), 164 classes. Sub-task kinds: **BE** back-end code (131), **FE** front-end code (6), **IN** infrastructure, pipeline, rule and document items (27; {blue}Suggested - to confirm: the skill defines IN as integration, this LLD also uses it for items that are not application code{/blue}). A migration file is listed as a class named `<Name>Migration` so that it has an ID. Each class is planned within 250 lines and each method within 30 lines.

### Slice 1: Guarded request: who may do what, and one tenant never sees another (US-PLT01-001)

Story: Platform refuses callers without the right, and keeps every tenant's records apart. Size: High. Criteria served: 01, 02, 03, 04, 05 (AC-SEC-PLT-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-PLT01-001-BE-01 | `backend/libs/security/src/guards/route.guard.ts` | RouteGuard: canActivate, readCaller | 01, 03 | none (platform) | new |
| ST-PLT01-001-BE-02 | `backend/libs/security/src/services/public-route-list.service.ts` | PublicRouteList: isPublic | 01 | none (platform) | new |
| ST-PLT01-001-BE-03 | `backend/config/public-routes.ts` | PublicRoutes: (constant: list of method and path) | 01 | none (platform) | new |
| ST-PLT01-001-BE-04 | `backend/libs/security/src/services/permission-resolver.service.ts` | PermissionResolver: resolve, has | 03, 05 | none (platform) | new |
| ST-PLT01-001-BE-05 | `backend/libs/security/src/policies/holder.policy.ts` | HolderPolicy: assertHolder | 04 | none (platform) | new |
| ST-PLT01-001-BE-06 | `backend/libs/security/src/decorators/require-permission.decorator.ts` | RequirePermission: forRoute | 03 | none (platform) | new |
| ST-PLT01-001-BE-07 | `backend/libs/security/src/services/permission-change-recorder.service.ts` | PermissionChangeRecorder: record | 05 | none (platform) | new |
| ST-PLT01-001-BE-08 | `backend/libs/security/src/interceptors/tenant-context.interceptor.ts` | TenantContextInterceptor: intercept | 02 | none (platform) | new |
| ST-PLT01-001-BE-09 | `backend/libs/database/src/tenant-context.ts` | TenantContext: run, current, requireTenant | 02 | none (platform) | new |
| ST-PLT01-001-BE-10 | `backend/libs/database/src/models/base.model.ts` | BaseModel: forTenant, $beforeInsert | 02 | none (platform) | new |
| ST-PLT01-001-BE-11 | `backend/libs/database/src/services/rls-session.service.ts` | RlsSession: bind | 02 | none (platform) | new |
| ST-PLT01-001-BE-12 | `backend/libs/database/src/utils/tenant-policy.util.ts` | TenantPolicyBuilder: apply | 02 | none (platform) | new |
| ST-PLT01-001-BE-13 | `backend/libs/security/src/ports/role-permission-reader.port.ts` | RolePermissionReaderPort: read | 03 | none (platform) | new |
| ST-PLT01-001-BE-14 | `backend/libs/security/src/ports/role-permission-reader.fakes.ts` | InMemoryRolePermissionReader: read, seed | 03 | none (platform) | new |
| ST-PLT01-001-BE-15 | `backend/libs/security/src/errors/access-denied.exception.ts` | AccessDeniedException: (403 standard error) | 01 | none (platform) | new |
| ST-PLT01-001-BE-16 | `backend/tests/api/route-inventory.spec.ts` | RouteInventory: collect, assertGuardedOrPublic | 01 | none (platform) | new |
| ST-PLT01-001-BE-17 | `backend/tests/rbac/rbac-matrix.ts` | RbacMatrix: forEachRestrictedAction | 03 | none (platform) | new |
| ST-PLT01-001-BE-18 | `backend/tests/tenancy/tenancy-probe.ts` | TenancyProbe: crossTenantRead, crossTenantWrite | 02 | none (platform) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| RouteGuard.canActivate | 1 Skip when PublicRouteList.isPublic is true. 2 Read caller from the verified token (AccessTokenService.verify, slice 10). 3 Read the permission set with PermissionResolver.resolve (every request, no copy kept longer than the request). 4 Refuse when the permission is missing, or the tenant or unit is missing in the token claims. 5 On refusal write AuditWriter.recordRefusal and throw AccessDeniedException. 6 Any error in steps 2 to 4 goes through FailClosedRunner.run (slice 7). | AccessTokenService.verify, PermissionResolver.resolve, FailClosedRunner.run, AuditWriter.recordRefusal |
| BaseModel.forTenant | Add the tenant condition (and the unit condition when the table has one) to every query built from the model; inserts take tenant_id from TenantContext.requireTenant. | TenantContext.requireTenant |
| RlsSession.bind | At the start of each transaction set the tenant (and unit) in the database session so the row-level policy applies even to a query that forgot forTenant. | TenantContext.current |
| HolderPolicy.assertHolder | Compare the caller with the holder of the item and the status with the allowed status; refuse and write the refusal entry otherwise. The answer does not say whether the item exists. | AuditWriter.recordRefusal, StatusTransitionPolicy.assertAllowed |

Sequence of a guarded request (the order is the order of `SecureBootstrap.apply`):

```mermaid
sequenceDiagram
  participant B as Browser or client
  participant H as SecurityHeadersInterceptor
  participant RL as RateLimitGuard
  participant SG as SessionGuard
  participant RG as RouteGuard
  participant PR as PermissionResolver
  participant VP as StrictValidationPipe
  participant IK as IdempotencyInterceptor
  participant SV as Service (epic)
  participant TX as TransactionHelper
  participant AU as AuditWriter
  participant EF as StandardErrorFilter
  B->>RL: request
  RL->>SG: within limit
  SG->>RG: session valid (AccessTokenService.verify)
  RG->>PR: resolve(caller)
  PR-->>RG: permissions
  alt permission missing or any check fails
    RG->>AU: recordRefusal
    RG-->>EF: AccessDeniedException
    EF-->>B: standard error body (403, requestId)
  else allowed
    RG->>VP: validate body, query, path
    VP->>IK: valid
    IK->>SV: first time for this key
    SV->>TX: run(fn) with TenantContext
    TX->>AU: record (same transaction)
    TX-->>SV: commit then afterCommit hooks
    SV-->>B: response through ResponseMapper, headers added by H
  end
```

### Slice 2: Input: only well-formed data, hostile text stays text (US-PLT01-002)

Story: Platform accepts only well-formed input and treats hostile text as plain text. Size: High. Criteria served: 13, 14, 17, 18, 19, 53 (AC-SEC-PLT-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-PLT01-002-BE-01 | `backend/libs/core/src/pipes/strict-validation.pipe.ts` | StrictValidationPipe: transform | 13 | none (platform) | new |
| ST-PLT01-002-BE-02 | `backend/libs/core/src/services/sort-filter-whitelist.service.ts` | SortFilterWhitelist: assertSort, assertFilter | 17 | none (platform) | new |
| ST-PLT01-002-BE-03 | `backend/libs/common/src/services/safe-header-value.service.ts` | SafeHeaderValue: clean | 18 | none (platform) | new |
| ST-PLT01-002-BE-04 | `backend/libs/core/src/services/plain-data-reader.service.ts` | PlainDataReader: parse | 53 | none (platform) | new |
| ST-PLT01-002-BE-05 | `backend/libs/database/src/utils/search-term.util.ts` | SearchTerm: toLikePattern | 14 | none (platform) | new |
| ST-PLT01-002-BE-06 | `backend/libs/common/src/services/safe-command.service.ts` | SafeCommand: run | 19 | none (platform) | new |
| ST-PLT01-002-BE-07 | `backend/libs/core/src/errors/validation-failed.exception.ts` | ValidationFailedException: (422, fields) | 13 | none (platform) | new |
| ST-PLT01-002-IN-01 | `infra/semgrep/input-rules.yml` | SemgrepInputRules: noBuiltQuery, noShellCall, noUnsafeParse | 14, 19 | none (platform) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| StrictValidationPipe.transform | 1 Parse the body, query and path as plain data against the DTO schema. 2 Refuse unknown fields and wrong type, length, format or range. 3 Collect every broken field into ValidationFailedException with the field names; save nothing. | SafeHeaderValue.clean |
| PlainDataReader.parse | 1 Accept only the plain formats (JSON, comma-separated, spreadsheet cells as text). 2 Refuse keys that name a type or code (for example prototype keys). 3 Check against the schema. | none |

### Slice 3: Browser protections: text as text, the header set, allowed origins, changed files (US-PLT01-003)

Story: Platform shows text as text and sends the project's browser protections with every response. Size: Medium. Criteria served: 15, 27, 28, 52 (AC-SEC-PLT-nn).

Front-end files live in the front-end project (folder rules F2, F5, F13 of the project structure); the back-end classes are in the back end.

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-PLT01-003-FE-01 | `frontend/src/components/shared/OutputEncoder/OutputEncoder.tsx` | OutputEncoder: render | 15 | none (platform) | new |
| ST-PLT01-003-FE-02 | `frontend/eslint.config.mjs` | NoRawHtmlRule: configure | 15 | none (platform) | extend |
| ST-PLT01-003-FE-03 | `frontend/src/lib/security/security-header-set.ts` | SecurityHeaderSet: build | 27 | none (platform) | new |
| ST-PLT01-003-FE-04 | `frontend/src/proxy.ts` | ShellProxy: applyHeaders, checkOrigin | 27, 28 | none (platform) | extend |
| ST-PLT01-003-FE-05 | `frontend/src/lib/security/sri-hashes.ts` | SriHashes: forUrl | 52 | none (platform) | new |
| ST-PLT01-003-FE-06 | `frontend/scripts/check-sri.cjs` | SriCheck: run | 52 | none (platform) | new |
| ST-PLT01-003-BE-01 | `backend/libs/security/src/services/cors-allow-list.service.ts` | CorsAllowList: isAllowed | 28 | none (platform) | new |
| ST-PLT01-003-BE-02 | `backend/libs/security/src/interceptors/security-headers.interceptor.ts` | SecurityHeadersInterceptor: intercept | 27 | none (platform) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| ShellProxy.applyHeaders | 1 Make a nonce per response. 2 Build the header set with SecurityHeaderSet.build. 3 Add it to the response. | SecurityHeaderSet.build |
| ShellProxy.checkOrigin | Compare the Origin header of every state-changing request with CorsAllowList (same list as the API, from configuration); refuse with the standard error when it is not listed. | none |

### Slice 4: Files: checked by content, kept safe, changes detected (US-PLT01-004)

Story: Platform checks every uploaded file, keeps it safe and detects a changed file or a changed signature. Size: High. Criteria served: 16, 49, 51 (AC-SEC-PLT-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-PLT01-004-BE-01 | `backend/libs/infrastructure/src/services/file-checker.service.ts` | FileChecker: check | 16 | none (platform) | new |
| ST-PLT01-004-BE-02 | `backend/libs/infrastructure/src/ports/file-storage.port.ts` | FileStoragePort: put, get, remove | 16 | none (platform) | new |
| ST-PLT01-004-BE-03 | `backend/libs/infrastructure/src/adapters/s3-file-storage.adapter.ts` | S3FileStorageAdapter: put, get, remove | 16 | none (platform) | new |
| ST-PLT01-004-BE-04 | `backend/libs/infrastructure/src/services/file-store.service.ts` | FileStore: put, get | 16, 49 | none (platform) | new |
| ST-PLT01-004-BE-05 | `backend/libs/infrastructure/src/services/checksum-guard.service.ts` | ChecksumGuard: compute, verify | 49 | none (platform) | new |
| ST-PLT01-004-BE-06 | `backend/libs/common/src/services/hmac-signer.service.ts` | HmacSigner: sign, verify | 51 | none (platform) | new |
| ST-PLT01-004-BE-07 | `backend/libs/certificates/src/services/document-signer.service.ts` | DocumentSigner: sign, verify | 51 | none (platform) | new |
| ST-PLT01-004-BE-08 | `backend/apps/file-services/src/guards/download-permission.guard.ts` | DownloadPermissionGuard: canActivate | 16 | none (platform) | new |
| ST-PLT01-004-BE-09 | `backend/libs/infrastructure/src/errors/file-refused.exception.ts` | FileRefusedException: (422 or 409) | 16 | none (platform) | new |
| ST-PLT01-004-BE-10 | `backend/migrations/YYYYMMDDHHmm_create_stored_file.ts` | CreateStoredFileMigration: up, down | 49 | none (platform) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| FileChecker.check | 1 Read the real type from the first bytes. 2 Compare with the allowed kinds. 3 Check size, name (no path parts, no control characters) and structure (spreadsheet or image opens). 4 Refuse with FileRefusedException naming the reason. | none |
| FileStore.put / FileStore.get | put: 1 FileChecker.check. 2 ChecksumGuard.compute. 3 FileStoragePort.put (outside the web path). 4 Save the reference row with checksum and tenant. get: 1 Permission check (caller owns it). 2 FileStoragePort.get. 3 ChecksumGuard.verify; refuse when it differs (409). | FileChecker.check, ChecksumGuard.compute, ChecksumGuard.verify, AuditWriter.record |

### Slice 5: Status steps, repeated actions and threat notes (US-PLT01-005)

Story: Platform lets an item change status only by an allowed step, once, and keeps a threat note for each sensitive flow. Size: Medium. Criteria served: 20, 21, 23 (AC-SEC-PLT-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-PLT01-005-BE-01 | `backend/libs/core/src/policies/status-transition.policy.ts` | StatusTransitionPolicy: assertAllowed | 20 | none (platform) | new |
| ST-PLT01-005-BE-02 | `backend/libs/core/src/interfaces/transition-table.interface.ts` | TransitionTable: (interface) | 20 | none (platform) | new |
| ST-PLT01-005-BE-03 | `backend/libs/core/src/interceptors/idempotency.interceptor.ts` | IdempotencyInterceptor: intercept | 21 | none (platform) | new |
| ST-PLT01-005-BE-04 | `backend/libs/core/src/repositories/idempotency-record/contract.ts` | IdempotencyRecordRepository: find, save, purgeOlderThan | 21 | none (platform) | new |
| ST-PLT01-005-BE-05 | `backend/libs/core/src/models/idempotency-record.model.ts` | IdempotencyRecord: (model) | 21 | none (platform) | new |
| ST-PLT01-005-BE-06 | `backend/libs/core/src/errors/illegal-transition.exception.ts` | IllegalTransitionException: (409) | 20 | none (platform) | new |
| ST-PLT01-005-BE-07 | `backend/migrations/YYYYMMDDHHmm_create_idempotency_record.ts` | CreateIdempotencyRecordMigration: up, down | 21 | none (platform) | new |
| ST-PLT01-005-IN-01 | `docs/foundation/threat-notes/THREAT-NOTE-TEMPLATE.md` | ThreatNoteTemplate: (document) | 23 | none (platform) | new |
| ST-PLT01-005-IN-02 | `scripts/security-gates/check-threat-notes.cjs` | ThreatNoteCheck: run | 23 | none (platform) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| IdempotencyInterceptor.intercept | 1 Read the key header (and the route and caller). 2 When a record exists return its stored first result. 3 Otherwise run the action. 4 Save the result under the key (kept 24 hours, suggested). 5 A second request that arrives while the first runs waits or gets 409. | IdempotencyRecordRepository.find, IdempotencyRecordRepository.save |
| StatusTransitionPolicy.assertAllowed | Look up (from, to) in the table; throw IllegalTransitionException when absent; the status is not changed. | none |

### Slice 6: All-or-nothing actions and effects after commit (US-PLT01-006)

Story: Platform keeps a multi-step action all-or-nothing and releases side effects only after commit. Size: High. Criteria served: 25, 26 (AC-SEC-PLT-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-PLT01-006-BE-01 | `backend/libs/database/src/services/transaction-helper.service.ts` | TransactionHelper: run, afterCommit | 25, 26 | none (platform) | new |
| ST-PLT01-006-BE-02 | `backend/libs/database/src/services/outbox-writer.service.ts` | OutboxWriter: add | 26 | none (platform) | new |
| ST-PLT01-006-BE-03 | `backend/libs/database/src/models/outbox-entry.model.ts` | OutboxEntry: (model) | 26 | none (platform) | new |
| ST-PLT01-006-BE-04 | `backend/libs/database/src/repositories/outbox-entry/contract.ts` | OutboxEntryRepository: add, claimBatch, markDone, markFailed | 26 | none (platform) | new |
| ST-PLT01-006-BE-05 | `backend/libs/messaging/src/services/outbox-dispatcher.service.ts` | OutboxDispatcher: dispatch | 26 | none (platform) | new |
| ST-PLT01-006-BE-06 | `backend/apps/background-worker/src/processors/outbox.processor.ts` | OutboxProcessor: run | 26 | none (platform) | new |
| ST-PLT01-006-BE-07 | `backend/libs/database/src/errors/action-failed.exception.ts` | ActionFailedException: (standard error) | 25 | none (platform) | new |
| ST-PLT01-006-BE-08 | `backend/migrations/YYYYMMDDHHmm_create_outbox_entry.ts` | CreateOutboxEntryMigration: up, down | 26 | none (platform) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| TransactionHelper.run | 1 Open the transaction. 2 RlsSession.bind. 3 Run fn(trx). 4 On any error roll back, drop the afterCommit hooks and throw ActionFailedException. 5 On success commit, then run the afterCommit hooks. | RlsSession.bind |
| OutboxProcessor.run | 1 Claim a batch (row lock, skip locked). 2 For each entry call OutboxDispatcher.dispatch. 3 Mark done, or schedule the retry with growing wait. 4 Stop retrying after the stated number and raise a security-event line. | OutboxEntryRepository.claimBatch, OutboxDispatcher.dispatch, RetryPolicy.nextDelay |

### Slice 7: Limits and fail-closed checks (US-PLT01-007)

Story: Platform limits oversized and too frequent requests and refuses when a security check fails. Size: Medium. Criteria served: 22, 24 (AC-SEC-PLT-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-PLT01-007-BE-01 | `backend/libs/security/src/services/rate-limiter.service.ts` | RateLimiter: hit, peek | 22 | none (platform) | new |
| ST-PLT01-007-BE-02 | `backend/libs/security/src/guards/rate-limit.guard.ts` | RateLimitGuard: canActivate | 22 | none (platform) | new |
| ST-PLT01-007-BE-03 | `backend/libs/security/src/policies/request-limits.policy.ts` | RequestLimitsPolicy: assertWithin | 22 | none (platform) | new |
| ST-PLT01-007-BE-04 | `backend/libs/security/src/services/fail-closed-runner.service.ts` | FailClosedRunner: run | 24 | none (platform) | new |
| ST-PLT01-007-BE-05 | `backend/libs/infrastructure/src/ports/cache.port.ts` | CachePort: incrementWithExpiry, setIfAbsent, get | 22 | none (platform) | new |
| ST-PLT01-007-BE-06 | `backend/libs/infrastructure/src/adapters/redis-cache.adapter.ts` | RedisCacheAdapter: incrementWithExpiry, setIfAbsent, get | 22 | none (platform) | new |
| ST-PLT01-007-BE-07 | `backend/libs/security/src/errors/rate-limited.exception.ts` | RateLimitedException: (429) | 22 | none (platform) | new |
| ST-PLT01-007-BE-08 | `backend/libs/security/src/errors/check-failed.exception.ts` | CheckFailedException: (refusal) | 24 | none (platform) | new |
| ST-PLT01-007-IN-01 | `infra/terraform/waf-rules.tf` | WafRules: (edge rate rules) | 22 | none (platform) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| RateLimiter.hit | 1 Build the key (rule name and caller key). 2 CachePort.incrementWithExpiry. 3 When the count passes the limit throw RateLimitedException with the limit headers. 4 The answer is the same for known and unknown accounts. | CachePort.incrementWithExpiry |
| FailClosedRunner.run | 1 Run the check. 2 On any thrown error, timeout or empty result return refuse. 3 Write the security-event line (no detail to the caller). | SecurityEventEmitter.emit |

### Slice 8: Secrets: salted hashes and secure random (US-PLT01-008)

Story: Platform stores secrets as salted hashes and makes every token from a secure random source. Size: Medium. Criteria served: 08, 12 (AC-SEC-PLT-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-PLT01-008-BE-01 | `backend/libs/common/src/services/secure-random.service.ts` | SecureRandom: bytes, token, digits | 12 | none (platform) | new |
| ST-PLT01-008-BE-02 | `backend/libs/common/src/services/password-hasher.service.ts` | PasswordHasher: hash, verify, needsRehash, verifyDummy | 08 | none (platform) | new |
| ST-PLT01-008-BE-03 | `backend/libs/common/src/services/token-factory.service.ts` | TokenFactory: create, hashForStore | 08, 12 | none (platform) | new |
| ST-PLT01-008-BE-04 | `backend/libs/infrastructure/src/ports/key-service.port.ts` | KeyServicePort: getKey, currentKeyId | 08 | none (platform) | new |
| ST-PLT01-008-BE-05 | `backend/libs/infrastructure/src/adapters/kms-key-service.adapter.ts` | KmsKeyServiceAdapter: getKey, currentKeyId | 08 | none (platform) | new |
| ST-PLT01-008-BE-06 | `backend/libs/identity/src/models/credential.model.ts` | Credential: (model) | 08 | none (platform) | new |
| ST-PLT01-008-BE-07 | `backend/libs/identity/src/repositories/credential/contract.ts` | CredentialRepository: save, findByOwner | 08 | none (platform) | new |
| ST-PLT01-008-BE-08 | `backend/libs/common/src/errors/hashing-failed.exception.ts` | HashingFailedException: (refusal) | 08 | none (platform) | new |
| ST-PLT01-008-BE-09 | `backend/migrations/YYYYMMDDHHmm_create_credential.ts` | CreateCredentialMigration: up, down | 08 | none (platform) | new |
| ST-PLT01-008-IN-01 | `infra/semgrep/random-rules.yml` | SemgrepRandomRules: noWeakRandom | 12 | none (platform) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| PasswordHasher.hash | 1 Make a salt with SecureRandom.bytes. 2 Hash with argon2id and the stated cost. 3 Return the encoded hash with the algorithm name. verifyDummy spends the same time for an unknown account. | SecureRandom.bytes |
| TokenFactory.create | 1 SecureRandom.token with at least 32 bytes. 2 Return the value to the caller once. 3 hashForStore gives the stored form (fast keyed hash, because the value is already random). | SecureRandom.token, KeyServicePort.getKey |

### Slice 9: Staff sign-in strength: lock-out, passwords, reset link, second step (US-PLT01-009)

Story: Platform locks an account after repeated failures and keeps staff passwords and the second step strong. Size: High. Criteria served: 39, 40, 42, 44, 45 (AC-SEC-PLT-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-PLT01-009-BE-01 | `backend/libs/identity/src/policies/lockout.policy.ts` | LockoutPolicy: recordFailure, isLocked, unlock | 39 | none (platform) | new |
| ST-PLT01-009-BE-02 | `backend/libs/identity/src/repositories/sign-in-attempt-state/contract.ts` | SignInAttemptStateRepository: find, increment, reset | 39 | none (platform) | new |
| ST-PLT01-009-BE-03 | `backend/libs/identity/src/models/sign-in-attempt-state.model.ts` | SignInAttemptState: (model) | 39 | none (platform) | new |
| ST-PLT01-009-BE-04 | `backend/libs/identity/src/services/password-policy.service.ts` | PasswordPolicy: check | 40, 44 | none (platform) | new |
| ST-PLT01-009-BE-05 | `backend/libs/identity/src/services/breached-password-list.service.ts` | BreachedPasswordList: contains | 44 | none (platform) | new |
| ST-PLT01-009-BE-06 | `backend/libs/identity/src/repositories/password-history/contract.ts` | PasswordHistoryRepository: recent, add | 40 | none (platform) | new |
| ST-PLT01-009-BE-07 | `backend/libs/identity/src/services/reset-link.service.ts` | ResetLinkService: create, redeem | 40 | none (platform) | new |
| ST-PLT01-009-BE-08 | `backend/libs/identity/src/repositories/reset-link/contract.ts` | ResetLinkRepository: save, findByHash, markUsed | 40 | none (platform) | new |
| ST-PLT01-009-BE-09 | `backend/libs/identity/src/services/second-step-check.service.ts` | SecondStepCheck: isRequired, verify | 45 | none (platform) | new |
| ST-PLT01-009-BE-10 | `backend/libs/identity/src/repositories/second-step-secret/contract.ts` | SecondStepSecretRepository: find | 45 | none (platform) | new |
| ST-PLT01-009-BE-11 | `backend/libs/identity/src/policies/neutral-answer.policy.ts` | NeutralAnswerPolicy: respond | 42 | none (platform) | new |
| ST-PLT01-009-BE-12 | `backend/libs/identity/src/errors/account-locked.exception.ts` | AccountLockedException: (423) | 39 | none (platform) | new |
| ST-PLT01-009-BE-13 | `backend/migrations/YYYYMMDDHHmm_create_staff_sign_in_tables.ts` | CreateStaffSignInTablesMigration: up, down | 39, 40, 45 | none (platform) | new |
| ST-PLT01-009-BE-14 | `backend/resources/common-passwords.txt` | CommonPasswordFile: (resource) | 44 | none (platform) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| LockoutPolicy.recordFailure | 1 Increment the failed count (reset the count when the last failure is older than the window). 2 When the count reaches the limit set locked_until (limit and time from SecurityConfig). 3 Write AuditWriter.record. unlock clears both and is called by an administrator action or when the time passes. | SignInAttemptStateRepository.increment, SecurityConfig.lockout, AuditWriter.record |
| PasswordPolicy.check | 1 Length at least the configured minimum. 2 Not on BreachedPasswordList. 3 Not equal to any of the recent hashes (PasswordHasher.verify against PasswordHistoryRepository.recent). 4 Return the rule broken in words for the user. | PasswordHasher.verify, BreachedPasswordList.contains |
| ResetLinkService.redeem | 1 Hash the presented value (TokenFactory.hashForStore). 2 Find an unused, unexpired record. 3 Mark used in the same transaction as the password change. 4 Session end for the account (SessionEnd.end, slice 10). | TokenFactory.hashForStore, ResetLinkRepository.markUsed, SessionEnd.end |

### Slice 10: Sessions: token, expiry, rotation, one way to end (US-PLT01-010)

Story: Platform ends sessions on time, rotates refresh values and ends every session in one shared way. Size: High. Criteria served: 41, 43, 46, 47 (AC-SEC-PLT-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-PLT01-010-BE-01 | `backend/libs/core/src/services/access-token.service.ts` | AccessTokenService: issue, verify | 41 | none (platform) | new |
| ST-PLT01-010-BE-02 | `backend/libs/identity/src/services/session.service.ts` | SessionService: issue, validate, touch, listActive | 41, 43 | none (platform) | new |
| ST-PLT01-010-BE-03 | `backend/libs/identity/src/services/refresh-rotation.service.ts` | RefreshRotation: rotate | 46 | none (platform) | new |
| ST-PLT01-010-BE-04 | `backend/libs/identity/src/repositories/session/contract.ts` | SessionRepository: insert, lockByRefreshHash, markUsed, revokeFamily, listActive | 46, 47 | none (platform) | new |
| ST-PLT01-010-BE-05 | `backend/libs/identity/src/models/session.model.ts` | Session: (model) | 41 | none (platform) | new |
| ST-PLT01-010-BE-06 | `backend/libs/core/src/services/session-end.service.ts` | SessionEnd: end | 47 | none (platform) | new |
| ST-PLT01-010-BE-07 | `backend/libs/security/src/services/session-cookie.service.ts` | SessionCookieWriter: write, clear | 43 | none (platform) | new |
| ST-PLT01-010-BE-08 | `backend/libs/security/src/guards/session.guard.ts` | SessionGuard: canActivate | 41 | none (platform) | new |
| ST-PLT01-010-BE-09 | `backend/apps/scheduler-job/src/services/session-cleanup.service.ts` | SessionCleanup: run | 41, 47 | none (platform) | new |
| ST-PLT01-010-BE-10 | `backend/libs/identity/src/errors/session-expired.exception.ts` | SessionExpiredException: (401) | 41 | none (platform) | new |
| ST-PLT01-010-BE-11 | `backend/libs/identity/src/errors/refresh-reuse.exception.ts` | RefreshReuseException: (401) | 46 | none (platform) | new |
| ST-PLT01-010-BE-12 | `backend/migrations/YYYYMMDDHHmm_create_session.ts` | CreateSessionMigration: up, down | 41, 46 | none (platform) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| RefreshRotation.rotate | 1 Hash the presented refresh value. 2 In one transaction lock the row (SessionRepository.lockByRefreshHash). 3 If it is already used, end the whole family (SessionEnd.end, reason reuse) and throw RefreshReuseException. 4 Otherwise mark it used, create the next value and a new access token. Two requests with the same value: the second waits on the lock, then sees used and is refused. | SessionRepository.lockByRefreshHash, TokenFactory.create, AccessTokenService.issue, SessionEnd.end |
| SessionEnd.end | 1 Revoke the session or family. 2 Remove it from the user's list. 3 Write the audit entry with the reason. 4 Clear the cookie on the next response. All three steps in one transaction through TransactionHelper.run. | SessionRepository.revokeFamily, AuditWriter.record, TransactionHelper.run |
| SessionService.validate | Refuse when the idle time or the absolute time has passed (limits from SecurityConfig); otherwise touch the last-seen time. | SecurityConfig.session |

### Slice 11: Nothing sensitive in answers and logs, no failure detail (US-PLT01-011)

Story: Platform keeps sensitive values out of responses and logs and never leaks failure detail. Size: Medium. Criteria served: 10, 11, 30, 56 (AC-SEC-PLT-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-PLT01-011-BE-01 | `backend/libs/common/src/constants/sensitive-fields.constant.ts` | SensitiveFieldList: (constant) | 10 | none (platform) | new |
| ST-PLT01-011-BE-02 | `backend/libs/common/src/services/log-masker.service.ts` | LogMasker: mask, maskLine | 10, 56 | none (platform) | new |
| ST-PLT01-011-BE-03 | `backend/libs/observability/src/services/masked-logger.service.ts` | MaskedLogger: log, warn, error | 10, 56 | none (platform) | new |
| ST-PLT01-011-BE-04 | `backend/libs/core/src/services/response-mapper.service.ts` | ResponseMapper: map | 10 | none (platform) | new |
| ST-PLT01-011-BE-05 | `backend/libs/security/src/interceptors/no-store.interceptor.ts` | NoStoreInterceptor: intercept | 11 | none (platform) | new |
| ST-PLT01-011-BE-06 | `backend/libs/core/src/filters/standard-error.filter.ts` | StandardErrorFilter: catch | 30 | none (platform) | new |
| ST-PLT01-011-BE-07 | `backend/libs/common/src/errors/base.exception.ts` | BaseException: toBody | 30 | none (platform) | new |
| ST-PLT01-011-BE-08 | `backend/libs/core/src/errors/internal-error.exception.ts` | InternalErrorException: (500) | 30 | none (platform) | new |
| ST-PLT01-011-IN-01 | `scripts/security-gates/scan-test-logs.cjs` | LogScan: run | 56 | none (platform) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| StandardErrorFilter.catch | 1 Map the exception to its fixed code and status (BaseException.toBody). 2 Unknown error: log the detail with the request id through MaskedLogger and answer the standard 500 body without detail. 3 Always include requestId. | BaseException.toBody, MaskedLogger.error |
| LogMasker.mask | Walk the object; replace values of SensitiveFieldList names with the masked form (last four digits for a mobile number) or drop them. | SensitiveFieldList |

### Slice 12: Audit: tamper-evident entries (US-PLT01-012)

Story: Platform writes a tamper-evident audit entry for each sign-in, refusal, administrator action and privilege change. Size: Medium. Criteria served: 50, 55 (AC-SEC-PLT-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-PLT01-012-BE-01 | `backend/libs/audit/src/services/audit-writer.service.ts` | AuditWriter: record, recordRefusal | 55 | none (platform) | new |
| ST-PLT01-012-BE-02 | `backend/libs/audit/src/services/audit-context-builder.service.ts` | AuditContextBuilder: fromRequest | 55 | none (platform) | new |
| ST-PLT01-012-BE-03 | `backend/libs/audit/src/interceptors/audit.interceptor.ts` | AuditInterceptor: intercept | 55 | none (platform) | new |
| ST-PLT01-012-BE-04 | `backend/libs/audit/src/services/audit-chain-hasher.service.ts` | AuditChainHasher: link | 50 | none (platform) | new |
| ST-PLT01-012-BE-05 | `backend/libs/audit/src/services/audit-chain-verifier.service.ts` | AuditChainVerifier: verify, verifyOnRead | 50 | none (platform) | new |
| ST-PLT01-012-BE-06 | `backend/libs/audit/src/models/audit-entry.model.ts` | AuditEntry: (model) | 55 | none (platform) | new |
| ST-PLT01-012-BE-07 | `backend/libs/audit/src/repositories/audit-entry/contract.ts` | AuditEntryRepository: append, lastHash, range | 50, 55 | none (platform) | new |
| ST-PLT01-012-BE-08 | `backend/libs/audit/src/errors/audit-write-failed.exception.ts` | AuditWriteFailedException: (refusal) | 55 | none (platform) | new |
| ST-PLT01-012-BE-09 | `backend/apps/scheduler-job/src/services/audit-chain-check.service.ts` | AuditChainCheck: run | 50 | none (platform) | new |
| ST-PLT01-012-BE-10 | `backend/migrations/YYYYMMDDHHmm_create_audit_entry.ts` | CreateAuditEntryMigration: up, down | 50, 55 | none (platform) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| AuditWriter.record | 1 Build the entry (who, what, when, result, tenant) with AuditContextBuilder.fromRequest. 2 Read the last hash of the tenant with a row lock. 3 AuditChainHasher.link. 4 Append in the current transaction (so the entry and the action commit or roll back together). 5 On a write error throw AuditWriteFailedException: the action is refused. | AuditContextBuilder.fromRequest, AuditChainHasher.link, AuditEntryRepository.append, LogMasker.mask |
| AuditChainVerifier.verify | Recompute the hash of each entry from the previous one over a range; report the first entry that differs. Runs on a schedule (AuditChainCheck.run) and on read. | AuditEntryRepository.range, AuditChainHasher.link |

### Slice 13: Alerts, one log store, incident plan (US-PLT01-013)

Story: Operations receive alerts on repeated failures, keep logs in one safe store, and hold a written incident plan. Size: Medium. Criteria served: 57, 58, 59 (AC-SEC-PLT-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-PLT01-013-BE-01 | `backend/libs/observability/src/services/security-event-emitter.service.ts` | SecurityEventEmitter: emit | 57 | none (platform) | new |
| ST-PLT01-013-IN-01 | `infra/terraform/log-store.tf` | LogStoreConfig: (settings) | 58 | none (platform) | new |
| ST-PLT01-013-IN-02 | `infra/terraform/alarms.tf` | AlarmRules: (alarms) | 57 | none (platform) | new |
| ST-PLT01-013-IN-03 | `infra/terraform/alert-channels.tf` | AlertChannels: (two channels) | 57 | none (platform) | new |
| ST-PLT01-013-IN-04 | `docs/runbook/INCIDENT-PLAN-v0.1.md` | IncidentPlan: (document) | 59 | none (platform) | new |
| ST-PLT01-013-IN-05 | `docs/runbook/INCIDENT-WALKTHROUGH-v0.1.md` | IncidentWalkthrough: (record) | 59 | none (platform) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| SecurityEventEmitter.emit | Write one structured line (kind, tenant, route, no personal values) that the alarm filters count; call through MaskedLogger. | MaskedLogger.warn |

### Slice 14: Secure settings, transport, encryption, least rights (US-PLT01-014)

Story: Platform starts only with valid secure settings and runs with encryption and least rights. Size: High. Criteria served: 06, 07, 29, 31, 32, 33 (AC-SEC-PLT-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-PLT01-014-BE-01 | `backend/config/security.ts` | SecurityConfig: lockout, session, cookie, limits, retry | 33 | none (platform) | new |
| ST-PLT01-014-BE-02 | `backend/config/env.ts` | EnvSchema: parse | 31, 33 | none (platform) | new |
| ST-PLT01-014-BE-03 | `backend/config/database.ts` | DatabaseTlsConfig: options | 06 | none (platform) | new |
| ST-PLT01-014-BE-04 | `backend/libs/core/src/services/startup-check.service.ts` | StartupCheck: run | 33, 29 | none (platform) | new |
| ST-PLT01-014-BE-05 | `backend/libs/core/src/services/secure-bootstrap.service.ts` | SecureBootstrap: apply | 06, 29 | none (platform) | new |
| ST-PLT01-014-BE-06 | `backend/libs/core/src/errors/config-invalid.exception.ts` | ConfigInvalidException: (start refused) | 33 | none (platform) | new |
| ST-PLT01-014-IN-01 | `infra/terraform/edge-tls.tf` | TlsBaseline: (TLS 1.2 or higher, redirect) | 06 | none (platform) | new |
| ST-PLT01-014-IN-02 | `infra/terraform/encryption.tf` | EncryptionBaseline: (keys, storage settings) | 07 | none (platform) | new |
| ST-PLT01-014-IN-03 | `infra/terraform/task-roles.tf` | LeastPrivilegeRoles: (task roles, no wildcard) | 32 | none (platform) | new |
| ST-PLT01-014-IN-04 | `docker/Dockerfile.base` | ContainerBaseline: (non-root user) | 32 | none (platform) | new |
| ST-PLT01-014-IN-05 | `scripts/security-gates/check-environment.cjs` | EnvironmentChecklist: run | 29, 31 | none (platform) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| StartupCheck.run | 1 Load typed configuration (EnvSchema.parse). 2 Check each required value and each security duration, threshold and cookie flag. 3 In production check: no default credential, documentation and debug off, secure transport on. 4 On the first failure stop the start with a message that names the setting (not its value). | EnvSchema.parse, SecurityConfig |
| SecureBootstrap.apply | Redirect or refuse plain HTTP, set body limits, register the global guards, interceptors, pipe and filter of this LLD in the fixed order (SecurityHeadersInterceptor, RateLimitGuard, SessionGuard, RouteGuard, StrictValidationPipe, IdempotencyInterceptor, StandardErrorFilter), switch off the Swagger and OpenAPI file in production. | SecurityConfig |

### Slice 15: Pipeline gates (US-PLT01-015)

Story: The build pipeline stops insecure code, vulnerable dependencies and unreviewed releases. Size: High. Criteria served: 09, 34, 35, 36, 37, 38, 48 (AC-SEC-PLT-nn).

Files outside source-code/backend and source-code/frontend are placed by the later step create-ci-cd (project structure 1.3a); the paths here are {blue}Suggested - to confirm{/blue}.

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-PLT01-015-IN-01 | `Jenkinsfile` | PipelineGates: secretScan, dependencyAudit, branchRules | 09, 34, 48 | none (platform) | new |
| ST-PLT01-015-IN-02 | `.gitleaks.toml` | SecretScanRules: (rules) | 09 | none (platform) | new |
| ST-PLT01-015-IN-03 | `.dockerignore` | ImageIgnoreRules: (rules) | 09 | none (platform) | new |
| ST-PLT01-015-IN-04 | `scripts/security-gates/dependency-audit.cjs` | DependencyAudit: run | 34 | none (platform) | new |
| ST-PLT01-015-IN-05 | `scripts/security-gates/accepted-findings.json` | AcceptedFindings: (list with reason) | 34 | none (platform) | new |
| ST-PLT01-015-IN-06 | `.npmrc` | RegistryPolicy: (approved registry, lock file) | 35, 37 | none (platform) | new |
| ST-PLT01-015-IN-07 | `scripts/security-gates/verify-lock-hashes.cjs` | LockHashCheck: run | 37 | none (platform) | new |
| ST-PLT01-015-IN-08 | `scripts/security-gates/sbom.cjs` | SbomWriter: write | 36 | none (platform) | new |
| ST-PLT01-015-IN-09 | `scripts/security-gates/verify-branch-rules.cjs` | BranchRulesCheck: run | 38, 48 | none (platform) | new |
| ST-PLT01-015-IN-10 | `scripts/security-gates/update-schedule.md` | UpdateSchedule: (schedule) | 35 | none (platform) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| PipelineGates.dependencyAudit | 1 Install from the lock file and the approved registry only (npm ci). 2 Run the audit. 3 Fail on critical or high with a fix; write the others with a reason to AcceptedFindings. 4 Fail when a hash or signature differs. | DependencyAudit.run, LockHashCheck.run |
| PipelineGates.branchRules | Read the repository settings and fail when the main line is not protected, a change has no second reviewer, or the release image was not built by the pipeline. | BranchRulesCheck.run |

### Slice 16: Outside calls: allowed addresses, time-outs, retries, breaker (US-PLT01-016)

Story: Platform calls outside systems only at configured addresses and fails safely when they are slow. Size: Medium. Criteria served: 60, 61, 62 (AC-SEC-PLT-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-PLT01-016-BE-01 | `backend/libs/messaging/src/services/outside-call-client.service.ts` | OutsideCallClient: call | 61, 62 | none (platform) | new |
| ST-PLT01-016-BE-02 | `backend/libs/messaging/src/policies/address-allow-list.policy.ts` | AddressAllowList: assertAllowed | 60 | none (platform) | new |
| ST-PLT01-016-BE-03 | `backend/config/outside-addresses.ts` | OutsideAddresses: (constant) | 60 | none (platform) | new |
| ST-PLT01-016-BE-04 | `backend/libs/messaging/src/policies/retry.policy.ts` | RetryPolicy: nextDelay, canRetry | 62 | none (platform) | new |
| ST-PLT01-016-BE-05 | `backend/libs/messaging/src/services/circuit-breaker.service.ts` | CircuitBreaker: allow, recordSuccess, recordFailure | 62 | none (platform) | new |
| ST-PLT01-016-BE-06 | `backend/libs/messaging/src/services/concurrency-cap.service.ts` | ConcurrencyCap: acquire, release | 62 | none (platform) | new |
| ST-PLT01-016-BE-07 | `backend/libs/messaging/src/errors/outside-call-failed.exception.ts` | OutsideCallFailedException: (standard error) | 61 | none (platform) | new |
| ST-PLT01-016-IN-01 | `infra/semgrep/outside-call-rules.yml` | SemgrepOutsideCallRules: noUserUrlFetch | 60 | none (platform) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| OutsideCallClient.call | 1 AddressAllowList.assertAllowed(target). 2 CircuitBreaker.allow; if open refuse at once. 3 ConcurrencyCap.acquire. 4 Call with the configured time-out. 5 On failure RetryPolicy.nextDelay and retry up to the limit, then CircuitBreaker.recordFailure and throw OutsideCallFailedException without provider detail. 6 Release the cap. | AddressAllowList.assertAllowed, CircuitBreaker.allow, ConcurrencyCap.acquire, RetryPolicy.nextDelay |

### Slice 17: Signed calls from outside systems (US-PLT01-017)

Story: Platform accepts calls from outside systems only when their signature is valid and fresh. Size: Low. Criteria served: 54 (AC-SEC-PLT-nn).

Phase: later (outside systems, FR-050). Built with the same pattern so the guard exists when the integrations epic starts; the inbound endpoint is TBD-Future (TBD-PLT01-06).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-PLT01-017-BE-01 | `backend/libs/security/src/services/signature-verifier.service.ts` | SignatureVerifier: verify | 54 | none (platform) | new |
| ST-PLT01-017-BE-02 | `backend/libs/security/src/services/replay-guard.service.ts` | ReplayGuard: checkAndRemember | 54 | none (platform) | new |
| ST-PLT01-017-BE-03 | `backend/libs/security/src/guards/signature.guard.ts` | SignatureGuard: canActivate | 54 | none (platform) | new |
| ST-PLT01-017-BE-04 | `backend/libs/security/src/errors/bad-signature.exception.ts` | BadSignatureException: (401) | 54 | none (platform) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| SignatureVerifier.verify | 1 Read the timestamp and signature headers. 2 Recompute with HmacSigner.sign over timestamp and body. 3 Compare in constant time. 4 Refuse when the age is above the limit (config). 5 ReplayGuard.checkAndRemember(callId) refuses a repeat. | HmacSigner.sign, ReplayGuard.checkAndRemember |

## 7. Contract ownership

| Contract | Owner story | Use in this epic |
|---|---|---|
| none owned | - | The epic builds controls, not operations. |
| Standard error body (`Error` schema in each contract file: code, message, requestId, fields) | Contract files (API rules v1) | `StandardErrorFilter`, `BaseException.toBody` produce it; a contract test per app checks the shape. |
| API-AUTH-04 to 06 (customer session operations) | US-CUS02-001 to 003 | Use `SessionService`, `RefreshRotation`, `SessionEnd` (slice 10). |
| API-FIL-01 to 03 (upload and address operations) | US-CNT01-005 | Call `FileChecker`, `FileStore`, `DownloadPermissionGuard` (slice 4). |
| Staff sign-in, reset, second-step and session operations | Staff sign-in epic, TBD-PLT01-01 | Use `LockoutPolicy`, `PasswordPolicy`, `ResetLinkService`, `SecondStepCheck`, `SessionService`. |

## 7a. Security controls (OWASP control table)

One row per control, grouped under A01 to A10. All 62 criteria of the epic are here, and the one catalogue control that does not apply is shown as N/A with its reason. This epic is the owner of the platform controls, so the last column says New. Later epics write `Reuse <class>` here.

| Code | Control (plain words) | Story or contract | Class.method | Sub-task | Epic criterion | Reuse or new |
|---|---|---|---|---|---|---|
| A01 | Refuse any protected route when the caller lacks the right; written public list; refusal logged | US-PLT01-001 | RouteGuard.canActivate | ST-PLT01-001-BE-01 | AC-SEC-PLT-01 | New |
| A01 | Another user's or unit's record is never returned or changed (tenant and unit filter plus row-level security) | US-PLT01-001 | BaseModel.forTenant | ST-PLT01-001-BE-10 | AC-SEC-PLT-02 | New |
| A01 | Same permission check on the API as on the screen; hidden button does not protect | US-PLT01-001 | RouteGuard.canActivate | ST-PLT01-001-BE-01 | AC-SEC-PLT-03 | New |
| A01 | Item waiting for a named holder: others refused and logged | US-PLT01-001 | HolderPolicy.assertHolder | ST-PLT01-001-BE-05 | AC-SEC-PLT-04 | New |
| A01 | New rights apply on the next request; change written to the audit log | US-PLT01-001 | PermissionResolver.resolve | ST-PLT01-001-BE-04 | AC-SEC-PLT-05 | New |
| A02 | Plain HTTP refused or redirected; secure transport to database, cache and outside calls | US-PLT01-014 | SecureBootstrap.apply | ST-PLT01-014-BE-05 | AC-SEC-PLT-06 | New |
| A02 | Encryption at rest on storage and backups; keys in the key service | US-PLT01-014 | EncryptionBaseline.encryptAtRest | ST-PLT01-014-IN-02 | AC-SEC-PLT-07 | New |
| A02 | Passwords and tokens stored only as salted hashes | US-PLT01-008 | PasswordHasher.hash | ST-PLT01-008-BE-02 | AC-SEC-PLT-08 | New |
| A02 | Secret scan of repository, images, fixtures and logs in the build | US-PLT01-015 | PipelineGates.secretScan | ST-PLT01-015-IN-01 | AC-SEC-PLT-09 | New |
| A02 | Sensitive fields masked or left out of responses and logs | US-PLT01-011 | ResponseMapper.map | ST-PLT01-011-BE-04 | AC-SEC-PLT-10 | New |
| A02 | No-store header on responses that carry tokens, personal data or documents | US-PLT01-011 | NoStoreInterceptor.intercept | ST-PLT01-011-BE-05 | AC-SEC-PLT-11 | New |
| A02 | All tokens from the secure random source; weak random fails the build | US-PLT01-008 | TokenFactory.create | ST-PLT01-008-BE-03 | AC-SEC-PLT-12 | New |
| A03 | Wrong type, length, format or range refused naming the field; nothing saved | US-PLT01-002 | StrictValidationPipe.transform | ST-PLT01-002-BE-01 | AC-SEC-PLT-13 | New |
| A03 | Hostile strings stay plain text; bound values, no built queries | US-PLT01-002 | SemgrepInputRules.noBuiltQuery | ST-PLT01-002-IN-01 | AC-SEC-PLT-14 | New |
| A03 | Markup or script shown as text | US-PLT01-003 | OutputEncoder.render | ST-PLT01-003-FE-01 | AC-SEC-PLT-15 | New |
| A03 | Upload checked by content, size, name; stored outside the web path; served after permission check | US-PLT01-004 | FileChecker.check | ST-PLT01-004-BE-01 | AC-SEC-PLT-16 | New |
| A03 | Sort or filter name not on the list is refused | US-PLT01-002 | SortFilterWhitelist.assertSort | ST-PLT01-002-BE-02 | AC-SEC-PLT-17 | New |
| A03 | Line breaks removed from values going to headers, logs and e-mail headers | US-PLT01-002 | SafeHeaderValue.clean | ST-PLT01-002-BE-03 | AC-SEC-PLT-18 | New |
| A03 | No operating-system command from input; fixed or listed arguments only | US-PLT01-002 | SemgrepInputRules.noShellCall | ST-PLT01-002-IN-01 | AC-SEC-PLT-19 | New |
| A04 | Status changes only by an allowed step | US-PLT01-005 | StatusTransitionPolicy.assertAllowed | ST-PLT01-005-BE-01 | AC-SEC-PLT-20 | New |
| A04 | Repeated action has no second effect | US-PLT01-005 | IdempotencyInterceptor.intercept | ST-PLT01-005-BE-03 | AC-SEC-PLT-21 | New |
| A04 | Size, page-size and rate limits with the standard error | US-PLT01-007 | RateLimiter.hit | ST-PLT01-007-BE-01 | AC-SEC-PLT-22 | New |
| A04 | Threat note exists for each sensitive flow | US-PLT01-005 | ThreatNoteTemplate.copyFor | ST-PLT01-005-IN-01 | AC-SEC-PLT-23 | New |
| A04 | Error inside a security check means refuse | US-PLT01-007 | FailClosedRunner.run | ST-PLT01-007-BE-04 | AC-SEC-PLT-24 | New |
| A04 | Multi-step action all-or-nothing | US-PLT01-006 | TransactionHelper.run | ST-PLT01-006-BE-01 | AC-SEC-PLT-25 | New |
| A04 | Side effects only after commit, through the outbox | US-PLT01-006 | TransactionHelper.afterCommit | ST-PLT01-006-BE-01 | AC-SEC-PLT-26 | New |
| A05 | Header set on every response | US-PLT01-003 | SecurityHeaderSet.build | ST-PLT01-003-FE-03 | AC-SEC-PLT-27 | New |
| A05 | Origin not on the list is refused | US-PLT01-003 | ShellProxy.applyHeaders | ST-PLT01-003-FE-04 | AC-SEC-PLT-28 | New |
| A05 | No default credential, no debug or documentation endpoint in production | US-PLT01-014 | StartupCheck.run | ST-PLT01-014-BE-04 | AC-SEC-PLT-29 | New |
| A05 | Failure answer is the standard body without detail | US-PLT01-011 | StandardErrorFilter.catch | ST-PLT01-011-BE-06 | AC-SEC-PLT-30 | New |
| A05 | No production value in the repository; each environment reads its own settings | US-PLT01-014 | EnvSchema.parse | ST-PLT01-014-BE-02 | AC-SEC-PLT-31 | New |
| A05 | Services do not run as administrator; cloud rights limited, no wildcard | US-PLT01-014 | LeastPrivilegeRoles.limitRights | ST-PLT01-014-IN-03 | AC-SEC-PLT-32 | New |
| A05 | Start refused when a setting is missing or invalid; durations and flags from one place | US-PLT01-014 | SecurityConfig.session | ST-PLT01-014-BE-01 | AC-SEC-PLT-33 | New |
| A06 | Dependency audit stops the build on critical and high with a fix | US-PLT01-015 | PipelineGates.dependencyAudit | ST-PLT01-015-IN-01 | AC-SEC-PLT-34 | New |
| A06 | Versions locked; updates on a schedule | US-PLT01-015 | RegistryPolicy.installFrom | ST-PLT01-015-IN-06 | AC-SEC-PLT-35 | New |
| A06 | Component list available for each release | US-PLT01-015 | SbomWriter.write | ST-PLT01-015-IN-08 | AC-SEC-PLT-36 | New |
| A06 | Install only from the approved registry and lock file; hash mismatch stops the build | US-PLT01-015 | RegistryPolicy.installFrom | ST-PLT01-015-IN-06 | AC-SEC-PLT-37 | New |
| A06 | Protected main line, second reviewer, isolated runners, secrets in the secret service | US-PLT01-015 | BranchRulesCheck.run | ST-PLT01-015-IN-09 | AC-SEC-PLT-38 | New |
| A07 | Account locked after the stated failures; way to unlock | US-PLT01-009 | LockoutPolicy.recordFailure | ST-PLT01-009-BE-01 | AC-SEC-PLT-39 | New |
| A07 | Policy-breaking or recent password refused; reset link once and expiring | US-PLT01-009 | ResetLinkService.redeem | ST-PLT01-009-BE-07 | AC-SEC-PLT-40 | New |
| A07 | Idle and absolute limits; sign-out ends the session on the server; refresh rotated | US-PLT01-010 | AccessTokenService.issue | ST-PLT01-010-BE-01 | AC-SEC-PLT-41 | New |
| A07 | Sign-in and reset requests limited; answer never says whether the account exists | US-PLT01-009 | NeutralAnswerPolicy.respond | ST-PLT01-009-BE-11 | AC-SEC-PLT-42 | New |
| A07 | Cookie flags (http-only, secure, same-site); new session value at sign-in | US-PLT01-010 | SessionService.issue | ST-PLT01-010-BE-02 | AC-SEC-PLT-43 | New |
| A07 | Common or breached password refused with the rule stated | US-PLT01-009 | PasswordPolicy.check | ST-PLT01-009-BE-04 | AC-SEC-PLT-44 | New |
| A07 | Second proof for the most privileged roles | US-PLT01-009 | SecondStepCheck.isRequired | ST-PLT01-009-BE-09 | AC-SEC-PLT-45 | New |
| A07 | Same refresh value used twice: one wins, the other treated as reuse | US-PLT01-010 | RefreshRotation.rotate | ST-PLT01-010-BE-03 | AC-SEC-PLT-46 | New |
| A07 | Every session end is revoked, listed out and audited through one function | US-PLT01-010 | SessionEnd.end | ST-PLT01-010-BE-06 | AC-SEC-PLT-47 | New |
| A07 | Single sign-on (catalogue control SC-A07-05) | none | N/A | none | none | Not applicable: this project has local sign-in only and no single sign-on (decision HQ-05); revisit if the customer asks |
| A08 | Reviewed change; release image built by the pipeline | US-PLT01-015 | PipelineGates.branchRules | ST-PLT01-015-IN-01 | AC-SEC-PLT-48 | New |
| A08 | Stored file checksum checked on read | US-PLT01-004 | FileStore.put | ST-PLT01-004-BE-04 | AC-SEC-PLT-49 | New |
| A08 | Change or removal of an audit entry is detected | US-PLT01-012 | AuditChainVerifier.verify | ST-PLT01-012-BE-05 | AC-SEC-PLT-50 | New |
| A08 | Signed document changed after signing fails the check | US-PLT01-004 | HmacSigner.sign | ST-PLT01-004-BE-06 | AC-SEC-PLT-51 | New |
| A08 | Cross-origin script and style carry a hash | US-PLT01-003 | SriHashes.forUrl | ST-PLT01-003-FE-05 | AC-SEC-PLT-52 | New |
| A08 | Only plain data formats with a schema read back into objects | US-PLT01-002 | PlainDataReader.parse | ST-PLT01-002-BE-04 | AC-SEC-PLT-53 | New |
| A08 | Signature and age of inbound calls checked; repeat refused | US-PLT01-017 | SignatureVerifier.verify | ST-PLT01-017-BE-01 | AC-SEC-PLT-54 | New |
| A09 | Entry written for sign-in, refusal, administrator action, privilege change | US-PLT01-012 | AuditWriter.record | ST-PLT01-012-BE-01 | AC-SEC-PLT-55 | New |
| A09 | Test-run logs scanned for secrets and unmasked values | US-PLT01-011 | LogMasker.mask | ST-PLT01-011-BE-02 | AC-SEC-PLT-56 | New |
| A09 | Alert when failures pass the threshold | US-PLT01-013 | SecurityEventEmitter.emit | ST-PLT01-013-BE-01 | AC-SEC-PLT-57 | New |
| A09 | All logs to one store, write-only for services, kept for the stated days | US-PLT01-013 | LogStoreConfig.applyRetention | ST-PLT01-013-IN-01 | AC-SEC-PLT-58 | New |
| A09 | Written incident plan, walked through once | US-PLT01-013 | IncidentPlan.walkThrough | ST-PLT01-013-IN-04 | AC-SEC-PLT-59 | New |
| A10 | Server fetches only addresses in its configuration | US-PLT01-016 | SemgrepOutsideCallRules.noUserUrlFetch | ST-PLT01-016-IN-01 | AC-SEC-PLT-60 | New |
| A10 | Outside call times out and fails without internal detail | US-PLT01-016 | OutsideCallClient.call | ST-PLT01-016-BE-01 | AC-SEC-PLT-61 | New |
| A10 | Retries wait longer and stop; breaker; cap on calls at once | US-PLT01-016 | CircuitBreaker.allow | ST-PLT01-016-BE-05 | AC-SEC-PLT-62 | New |

The classes of the rows above are reused by every other epic; section 3 holds the register. Criteria written as New here become `Reuse` in the tables of the other 22 LLDs.

## 8. Integration and Dependencies

### 8.1 What this epic needs from others

| Need | Status | Where used | How reached | Stand-in until it exists |
|---|---|---|---|---|
| Role and permission tables, role-change operations | TBD-Future (staff and access epic; {blue}no TBD id yet, suggested TBD-PLT01-07{/blue}) | Slice 1: `PermissionResolver` | Port `RolePermissionReaderPort` | `InMemoryRolePermissionReader` (seeded in tests) |
| Staff sign-in, reset, second-step and session operations | TBD-Future, TBD-PLT01-01 | Slices 9 and 10 | Controllers of that epic call `LockoutPolicy`, `PasswordPolicy`, `ResetLinkService`, `SecondStepCheck`, `SessionService` | Unit and API tests call the classes directly |
| Audit read operation for the tenant administrator | TBD-Future, TBD-PLT01-05 | Slice 12: `AuditChainVerifier.verifyOnRead` | Controller of the admin epic | `AuditEntryRepository.range` used by tests |
| Alert contact | TBD-Future, TBD-PLT01-03 | Slice 13 | `AlertChannels` setting | Delivery team operations e-mail |
| Tool choice for the scanners | TBD-Future, TBD-PLT01-04 | Slices 2, 8, 15 | Files `.gitleaks.toml`, `infra/semgrep/*.yml`, `Jenkinsfile` | The suggested tools of the baseline |
| Inbound signed endpoint | TBD-Future, TBD-PLT01-06 (integrations epic) | Slice 17 | Route of that epic with `SignatureGuard` | Test route in the test module |
| Tenant on a public route (before sign-in) | Open, {blue}suggested: platform foundation epic provides a `TenantResolverPort`{/blue} (point P-9) | Slice 1: `TenantContext.run` | Port | The test sets the tenant directly |
| Key service, cache, log store, WAF, container platform | External, confirmed (HLD) | Slices 7, 8, 13, 14 | `KeyServicePort`, `CachePort`, Terraform | Local file keys and in-memory cache in development only |

### 8.2 What other epics need from this one

All 22 other epic LLDs take the classes of the register in section 3. The ones that cannot start without a platform class: sign-in and session epics (slices 8, 9, 10), files epics (slice 4), the certificate epic (`DocumentSigner`), every epic with a list (slice 2), every epic with an administrator action (slice 12).

### 8.3 Risks

| Risk | Effect | Answer |
|---|---|---|
| The guards are global but an epic adds a route without a permission | Route inventory test fails the build | Intended; the public list is the only way out |
| Audit chain per tenant needs a row lock on the last hash | A burst of writes in one tenant is serial | {blue}Suggested: measure in the first sprint; if needed, one chain per tenant per day{/blue} |
| Guards in `libs` are outside the folder list of rule B2 | Structure check may flag them | Point P-1 |
| First-party Nest packages are new | Version and fit unknown | Point P-2; dependency review under criteria 34 to 37 |

## 9. Build order

By dependency, not by story number (sprint allocation comes at sprint planning).

| Step | What | Slices | Needs |
|---|---|---|---|
| 1 | Settings and start-up check, base exception, crypto, masking, safe header value | 14, 8, 11 (common parts) | nothing |
| 2 | Database context, base model, transaction, outbox writer, migrations helper | 1 (database part), 6 | step 1 |
| 3 | Audit writer and chain; cache and key ports | 12, 7 (ports), 8 (ports) | step 2 |
| 4 | Token, sessions, refresh, session end, cookie | 10 | steps 1 to 3 |
| 5 | Guards, permission resolver, holder policy, rate limit, fail-closed, headers | 1, 7, 3 (back end) | steps 3 and 4 |
| 6 | Pipe, whitelist, plain-data reader, idempotency, status policy, error filter, response mapper | 2, 5, 11 | step 5 |
| 7 | Sign-in strength classes | 9 | steps 1, 3, 4 |
| 8 | Files, signing, outside-call client, signature guard | 4, 16, 17 | steps 3, 6 |
| 9 | Front-end shell pieces | 3 (front end) | none (parallel) |
| 10 | Pipeline gates, infrastructure files, logging, alarms, incident plan | 15, 13, 14 (IN items), 2 and 8 rule files | none (start in week 1, parallel to all) |

The route inventory test and the tenancy probe are written at step 5 and run in every later build.

## 10. Test plan summary

Counted from the stories: 17 stories, 62 acceptance criteria (all security criteria, 62 AC-SEC rows). The security tests (S) come one per criterion from the table of section 7a; the kind of evidence for each criterion is the one in the baseline control table: API 39, Browser 2, Config 8, Process 3, Static 10.

| Type | Tool | Count | Where the result goes |
|---|---|---|---|
| Unit (J) | Vitest, `*.spec.ts` beside the class | 103 files (one per class with logic) | test results folder of the module |
| API (P) | Vitest with supertest, `backend/tests/api` | 39 (criteria whose evidence is an API test) | same |
| Contract (C) | contract test of the API rules | 3 (the standard error body for each contract file) | same |
| Security (S) | the tests of section 7a, `backend/tests/rbac`, `backend/tests/tenancy`, header and cookie tests | 62 (one per criterion) | same |
| Static and configuration (S) | secret scan, rule files, environment checklist, Terraform check | 23 criteria with this evidence (Browser 2, Config 8, Process 3, Static 10) | pipeline reports |
| End-to-end (E) | Playwright, `backend/tests/e2e` | 0 here; the sign-in and upload journeys of other epics exercise these classes | - |
| UX | none | 0 (no screen) | - |
| Workflow (WF-) and integration (IT-) journeys | the owning epics | none counted here; sign-in, refresh, upload and certificate check journeys take part | - |

The dedicated OWASP (O), negative-case (N) and performance (F) suites are listed by name once their skills exist: {blue}O: the 62 criteria; N: one per refusal row of the steps tables; F: rate-limit and audit-chain throughput{/blue}.

## 11. Open points

{blue}Each point has a suggested answer; none is confirmed.{/blue}

| # | Point | Suggested answer |
|---|---|---|
| P-1 | Rule B2 lists the lib folders `services models repositories errors ports policies enums interfaces`; shared guards, pipes, filters, interceptors and decorators of the platform need `guards pipes filters interceptors decorators` in `libs/core` and `libs/security`, and suffixes `.pipe.ts`, `.filter.ts`, `.decorator.ts` | Add them in structure v0.7 and in `structure.config.json`; keep the platform pieces in the libs, not copied into each app |
| P-2 | Build or wrap the first-party Nest packages (throttler, resilience, idempotency, outbox, locks, config)? | Wrap them behind the class names of this LLD if the dependency review accepts them (criteria 34 to 37); otherwise write the small classes. Methods do not change |
| P-3 | Crypto, log masking and safe header value are in `libs/common`, not `libs/security` or `libs/core` | Accept (layer rule B3) |
| P-4 | `identity` owns the sign-in tables (lock-out, history, reset link, second-step secret) instead of the staff library | Accept; the staff epic only calls the classes |
| P-5 | Place of infrastructure, pipeline and rule files (`infra/`, `Jenkinsfile`, `docker/`, `scripts/security-gates/`) | Fixed by create-ci-cd (S42); the sub-tasks keep the IDs |
| P-6 | Sub-task kind IN for non-code items | Accept for this epic; the skill text to say it |
| P-7 | Session limits, lock-out numbers, retention days and similar numbers | Read from `SecurityConfig`; values are the suggested ones of the baseline (section 7 there) |
| P-8 | TOTP library and enrolment screen | Library chosen at dependency review; enrolment belongs to the staff epic |
| P-9 | Who gives the tenant on a public route (registration, code request) | Platform foundation epic, `TenantResolverPort`; test stand-in until then |
| P-10 | One audit chain per tenant may be a throughput limit | Measure first (risk in 8.3) |

## 12. Version history

| Version | Date | Change |
|---|---|---|
| 0.1 | 29 Dec 2026 | First draft (pass 1), pilot of the epic LLD step for the platform security classes |
| 0.1 rev. S20 | 29 Dec 2026 | SessionGuard and RouteGuard write a security-log line for every 401 |
| 0.1 rev. S20.1 | 29 Dec 2026 | Section 3a "Libraries from the HLD" and database items added |
| 0.1 rev. DEF-PLT-002 | 29 Dec 2026 | Section 3b: connection, roles and migrations (accepted proposals A and B) |

**Changed on 29 Dec 2026 (S20, DEF-CUS-035, accepted by the owner).** `SessionGuard` and `RouteGuard` emit the security event `access_unauthenticated` through `SecurityEventEmitter` for every request refused with 401. The line holds the method and path without its query, and the tenant only when the token itself was good; never the token. No audit entry is written for a 401, because nobody is known to write one for. Each guard builds its own emitter unless one is passed in, so wiring cannot leave the logging out.

**Changed on 29 Dec 2026 (S20, US-CUS04-003).** `CachePort` has a fourth method, `delete(key)`: an absent key is not an error. `RedisCacheAdapter.delete` calls `DEL`; a client without it raises an error.
| 0.1 rev. S20.2 | 29 Dec 2026 | Section 3d added: start-up, wiring, tenant context and cookie sign-in, as built |
| 0.1 rev. S20.3 | 29 Dec 2026 | Section 3d: how the screen reaches the API in a local run, as built |
| 0.1 rev. DB-1 | 29 Dec 2026 | Section 5a: schema corrections after the HLD data dictionary check |
| 0.1 rev. S20.6 | 29 Dec 2026 | Section 3e: the libraries of the HLD, as built (DEF-PLT-003); tokens row of section 3a |
| 0.1 rev. S20.10 | 30 Dec 2026 | Note above section 4: pages rendered per request; production check in the gate (DEF-PLT-017) |
