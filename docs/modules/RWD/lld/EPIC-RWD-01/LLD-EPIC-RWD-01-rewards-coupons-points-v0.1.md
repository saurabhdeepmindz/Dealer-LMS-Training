# LLD · EPIC-RWD-01 Rewards, coupons and points

**Version 0.1** · 29 Dec 2026 · Draft for review · Pass 1 (design only; pseudo-code comes after acceptance)  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose, scope, status

This is the Low-Level Design of **EPIC-RWD-01**. It designs the three reward tiers set by the tenant, the grant of a tier once when a stage is completed, the coupon definitions, the signed coupon, the customer's own view, the check and the single redemption at the dealer, the points credit with its retry and the loyalty connector, the audit events and the isolation test pack. The epic is **later phase and has no screen**; every contract is TBD-Future, so each class sits behind a port with a stand-in and nothing blocks. The security controls are **reused** from LLD-EPIC-PLT-01; the tenant guard, the resolver and the job base come from LLD-EPIC-PLT-02.

| Item | Value |
|---|---|
| Stories | 12 (US-RWD01-001 to 012): 10 Backend, 2 Integration (loyalty connector, test pack); no Frontend story |
| Epic criteria | 20 security criteria (AC-SEC-RWD01-X-01 to 20, numbered here by their last two digits), all placed in section 7a and in a slice; A05 and A06 shown as N/A with a reason |
| Contracts | None in the contract files. Owns 16 assumed contracts TBD-RWD01-01 to 16 (admin routes, customer routes, one public signed callback, three internal hand-offs and one job); the contract file is extended in the next round (P-1 of the epic) |
| Screens | None (no wireframe, no high-fidelity page) |
| Sources read | The epic and its stories; LLD-EPIC-PLT-01 (reuse register) and LLD-EPIC-PLT-02 (tenant guard, resolver, queue and job base); the project structure v0.6; the back-end starter; the HLD v3 |
| Status | Draft v0.1 for review |

**Documents that do not exist yet.** There is **no coding and documentation standard** and **no foundation data model** in this project (those pipeline steps were deferred). So: (1) the limits of this LLD are taken from the skill, **250 lines per class and 30 lines per method**; (2) the trace tags and class block rules are those of the skill; (3) the data this epic needs is listed in section 5, marked {blue}Suggested - to confirm{/blue}, and moves into the foundation data model when that step is done.

**Paths.** Back-end paths start at `source-code/backend`, front-end paths at `source-code/frontend`, build and infrastructure files at `source-code/` (their final place is fixed by the later step create-ci-cd), and `docs/` at the repository root.

## 2. Approach in plain words

- **Reuse first.** Role guard, tenant filter, validation, audit, signing, rate limit, masking, outside-call rules and the transaction helper are the classes of LLD-EPIC-PLT-01; this epic calls them (section 3.4) and writes only the rewards rules.
- **One owner per contract.** The story that owns a contract owns its controller and service: tiers (story 1), grant (2), definitions (3), issue (4), customer read (5), check (6), redeem (7), credit (8), retry job (9), connector and callback (10).
- **Ports for what others own.** Stage progress, programme settings and connector settings are reached through ports with in-memory stand-ins (TBD-Future). The loyalty programme is behind `LoyaltyPort` (rule T3).
- **One unit of work.** Grant, coupon and credit request are written in one transaction; a repeat is recognised by a stored key, not by timing.
- **Nothing tenant-specific in code** (rule T4): reward values, validity, limits and funding notes are tenant data; the sample values are a seed marked as the tenant's proposal.
- **Thin controllers**, one service per story, small classes (250 and 30 lines).
- **The conversation chat is a separate code base** and is not touched here.

## 3. Reuse and change register

### 3.1 What exists in the source today

| Item | What is there | Action | Why |
|---|---|---|---|
| backend/libs/rewards | Not in the scaffold (planned as a later lib in structure v0.6, section 3.3) | Add | Home of all rewards rules (domain layer, above certificates) |
| backend/libs/loyalty | Not in the scaffold (planned, port and adapter per rule T3) | Add | Technical lib: `LoyaltyPort`, adapter, factory. The layer list of rule B3 does not name it (point P-2) |
| backend/apps/admin-api, customer-api | `main.ts`, `module.ts`, empty folders with `.gitkeep` | Keep, extend | `controllers/rewards/` in both (rule B15), `dtos/rewards/`, `transformer/` |
| backend/apps/public-api | Not in the scaffold (later app) | Add (owner: integrations epic) | Only the signed callback route is placed here; stand-in: a test module |
| backend/apps/background-worker | `main.ts`, `module.ts`, `services/.gitkeep` | Keep, extend | `processors/stage-completed.processor.ts`, `jobs/points-credit.job.ts` |
| backend/config/ | Only `.gitkeep` (PLT-01 and PLT-02 add files) | Extend | New: `reward-defaults.ts`, `coupon-limits.ts`, `loyalty-settings.ts`; lines in `public-routes.ts` and `outside-addresses.ts` |
| backend/migrations/, seeds/ | Only `.gitkeep` | Extend | Eight migrations and one seed (section 5) |
| backend/libs/common sensitive field list | Created by PLT-01 slice 11 | Extend | Three field names added (a permitted extension in the PLT-01 register) |
| backend/tests/api, rbac | Only `.gitkeep` | Extend | Specs per slice; the matrix of slice 12 |
| frontend/ | Not touched | Keep | No screen |

### 3.2 Platform and domain

Everything is **domain** (rewards, loyalty) except `LoyaltyPort` and its adapters, which are technical (rule T3). No platform class is added or changed. Two small extensions of platform constants (sensitive field names, public route lines) use the extension points that the PLT-01 register names.

### 3.3 Story hint and class name

The stories name classes and folders in their hints. Where this LLD uses another name or folder, the table says why. Nothing else changes.

| Story hint | Class in this LLD | Reason |
|---|---|---|
| RewardTierService (stories 1 and 2) | RewardTierService (config) and RewardTierGrantService (grant) | Two jobs, two classes, each within the limits |
| CouponCodeSigner (libs/rewards, libs/security) | CouponCodeSigner in libs/rewards; signing by HmacSigner of libs/common | Layer rule B3; `libs/security` is the top layer and rewards sits below it |
| CouponRedemptionService (check part and redeem) | CouponCheckService (story 6) and CouponRedemptionService (story 7) | Split by contract owner |
| Signing function the certificate uses | HmacSigner (short code with a key), not DocumentSigner | DocumentSigner signs documents; a coupon is a short code |
| PointsCreditJob (apps/worker) | PointsCreditJob in apps/background-worker/jobs | There is no `apps/worker`; rule B11 |
| LoyaltyPort and the first adapter (libs/loyalty) | LoyaltyPort, HttpLoyaltyAdapter, LoyaltyAdapterFactory | {blue}Adapter named by its way of reaching the programme (service); a file adapter is added only if the programme gives files (Q-005){/blue} |
| SignatureCheckFailedException, NotFoundException, InvalidTransitionException | FailClosedRunner (refuse), TierNotFoundException, IllegalTransitionException (PLT-01) | Reuse the platform error classes; no new exception for these cases |
| ForbiddenException, ValidationException | AccessDeniedException, ValidationFailedException (PLT-01) | Names in the PLT-01 register |

### 3.4 Platform classes reused from other LLDs (LLD-EPIC-PLT-01, and LLD-EPIC-PLT-02 where marked)

Every class below is in the table **Platform security classes (reuse register)** of the LLD-EPIC-PLT-01 LLD, or in section 3.5 of LLD-EPIC-PLT-02 where marked; its name, folder and methods are not changed here. The slices say where each one is called.

| Platform class | Methods used here | Called in slice |
|---|---|---|
| ActionFailedException | toBody | 2 |
| AddressAllowList | assertAllowed | 10 |
| AuditChainVerifier | verify | 11 |
| AuditContextBuilder | fromRequest | 11 |
| AuditWriter | record, recordRefusal | 1, 6, 11 |
| BaseModel | forTenant | 1, 3, 5 |
| CircuitBreaker | allow | 9 |
| FailClosedRunner | run | 6 |
| HmacSigner | sign, verify | 4, 8 |
| IdempotencyInterceptor | intercept | 2, 3, 7 |
| KeyServicePort | getKey | 4, 10 |
| LogMasker | mask | 6, 8 |
| MaskedLogger | log | 6, 10 |
| OutboxDispatcher | dispatch | 2 |
| OutboxWriter | add | 2 |
| OutsideCallClient | call | 9, 10 |
| PermissionResolver | resolve | 7 |
| RateLimiter | hit, peek | 6 |
| RbacMatrix | forEachRestrictedAction | 12 |
| ReplayGuard | checkAndRemember | 10 |
| RequestLimitsPolicy | assertWithin | 5 |
| RequirePermission | forRoute | 1, 3, 5, 6, 7, 8 |
| ResponseMapper | map | 6 |
| RetryPolicy | canRetry, nextDelay | 9 |
| RouteGuard | canActivate, readCaller | 1, 3, 5, 6, 7 |
| RouteInventory | assertGuardedOrPublic, collect | 4, 12 |
| SchedulerJobs (LLD-EPIC-PLT-02) | register | 9 |
| SecureRandom | token | 4 |
| SecurityEventEmitter | emit | 6 |
| SessionEnd | end | 6 |
| SignatureGuard | canActivate | 10 |
| SignatureVerifier | verify | 10 |
| SortFilterWhitelist | assertFilter, assertSort | 3, 5, 8 |
| StatusTransitionPolicy | assertAllowed | 5, 7 |
| StrictValidationPipe | transform | 1, 3, 5 |
| TenancyProbe | crossTenantRead, crossTenantWrite | 12 |
| TenantContext | requireTenant, run | 1, 2 |
| TenantOpenGuard (LLD-EPIC-PLT-02) | canActivate | 6, 7 |
| TenantResolverPort (LLD-EPIC-PLT-02) | resolveFromKeyId | 10 |
| TransactionHelper | run | 2, 4, 7, 8, 9 |
| TransitionTable | (interface) | 5 |

### 3.5 Classes of this epic that other epics use (reuse register of this epic)

Names, folders and methods are stable once this LLD is accepted. Columns: class, folder, methods, how another epic uses it, sub-task.

| Class | Folder | Methods | How another epic uses it | Sub-task |
|---|---|---|---|---|
| RewardTierService | `libs/rewards/src/services/` | list, save, rewardOf | The grant service reads the reward of a tier with rewardOf(tier) at the moment of earning. | ST-RWD01-001-BE-04 |
| RewardDefaults | `config/` | validityDays, tierCount | Platform default (90 days) used only when a tenant types no validity | ST-RWD01-001-BE-09 |
| StageProgressReaderPort | `libs/rewards/src/ports/` | stagesCompleted, assessmentPassed | Implemented by the learning and assessment libraries. | ST-RWD01-002-BE-03 |
| StageCompletedEvent | `libs/rewards/src/interfaces/` | (interface: tenantId, customerId, stage, completedAt, eventKey) | The programme epic writes it to the outbox when a stage is completed. | ST-RWD01-002-BE-05 |
| ProgrammeSettingsReaderPort | `libs/rewards/src/ports/` | dealersMayDefineCoupons | Implemented by the tenant settings library. | ST-RWD01-003-BE-10 |
| CouponRepository | `libs/rewards/src/repositories/coupon/` | findByCustomerTier, findByCode, insert, lockById, markRedeemed, listForCustomer, listForDealer | The dealer console epic reads coupons of its dealer through listForDealer (its own port DealerCouponSourcePort is implemented on it). | ST-RWD01-004-BE-04 |
| CouponLimits | `config/` | failedChecks (20 in 10 minutes) | {blue}Suggested numbers{/blue} | ST-RWD01-006-BE-07 |
| ConnectorSettingsReaderPort | `libs/rewards/src/ports/` | read | Implemented on TenantConnectorSettingsReader.read of LLD-EPIC-INT-02 (address, key name, adapter). | ST-RWD01-008-BE-05 |
| LoyaltySettings | `config/` | maxTries (5), callTimeout | {blue}5 tries with growing waits{/blue} | ST-RWD01-009-BE-03 |
| LoyaltyPort | `libs/loyalty/src/ports/` | credit, statusOf | The rewards epic calls credit(request) and nothing else; another loyalty programme is a new adapter. | ST-RWD01-010-BE-01 |
| InMemoryLoyalty | `libs/loyalty/src/ports/` | credit, statusOf, failNext, answerLate | Stand-in for tests and while access to the programme is awaited (Q-005). | ST-RWD01-010-BE-05 |
| RewardAuditRecorder | `libs/rewards/src/services/` | record | Used by every service of this epic. | ST-RWD01-011-BE-01 |

## 3a. Libraries from the HLD

Added in sprint S20.1 (HLD v3; `docs/foundation/stack-map.json`; check: `check_stack.py`). A library here is not hand-made and not swapped without the owner's decision.

| Concern | Library | How this epic uses it |
|---|---|---|
| Data access | `objection` 3 on `knex` 3, `pg` | Models extend the ORM base model; a repository keeps its contract and its `database.ts` uses Knex. No hand-written SQL interface, no Prisma |
| Request checks | `class-validator`, `class-transformer` | DTOs; unknown fields refused |
| API description | `@nestjs/swagger` | Controllers and DTOs; the contract file stays the source |

**Database items.** Tables of section 5: `reward_tier`, `tier_grant`, `coupon_definition`, `coupon`, `shortfall`, `redemption`, `points_credit`. For each table this epic owns: a Knex migration with a timestamp name (up and down), a row-level policy through `TenantPolicyBuilder` when the table holds tenant data, an ObjectionJS model, a repository on Knex behind its contract, wiring at run time, and an integration test on PostgreSQL run as the application role (not superuser, not table owner).

## 4. Architecture

### 4.1 Back-end layers and classes

```mermaid
flowchart TB
  subgraph APPS["apps: admin-api, customer-api, public-api (callback), background-worker"]
    CTL["RewardTierController, CouponDefinitionController, CouponCheckController, CouponRedeemController, CreditStatusController, CustomerRewardsController, CreditCallbackController"]
    JOB["StageCompletedProcessor, PointsCreditJob"]
  end
  subgraph CORE["application core: libs/core and libs/security (LLD-EPIC-PLT-01, PLT-02)"]
    SEC["RouteGuard, TenantOpenGuard, StrictValidationPipe, IdempotencyInterceptor, SignatureGuard, RateLimiter, FailClosedRunner"]
  end
  subgraph DOM["domain: libs/rewards"]
    SVC["RewardTierService, RewardTierGrantService, CouponDefinitionService, CouponIssueService, CouponCodeSigner, CouponQueryService, CouponCheckService, CouponRedemptionService, LoyaltyCreditService, PointsCreditRetryService, CreditCallbackService, RewardAuditRecorder"]
    REP["repositories: reward-tier, tier-grant, coupon-definition, coupon, shortfall, redemption, points-credit"]
    PRT["ports: StageProgressReaderPort, ProgrammeSettingsReaderPort, ConnectorSettingsReaderPort"]
  end
  subgraph TECH["technical: libs/loyalty, database, audit, messaging, infrastructure, common"]
    LOY["LoyaltyPort, HttpLoyaltyAdapter, LoyaltyAdapterFactory, LoyaltyTargetResolver"]
    PLT["TransactionHelper, OutboxWriter, AuditWriter, OutsideCallClient, HmacSigner, KeyServicePort"]
  end
  APPS --> CORE --> DOM --> TECH
  APPS --> DOM
  PRT -.->|implemented by other epics| DOM
```

An arrow means "may import". `rewards` imports `loyalty` and the technical libraries, never the other way (B3). The three ports at the left are implemented by other epics; stand-ins exist for the tests.

### 4.2 Coupon life (the lifecycle of this epic)

```mermaid
stateDiagram-v2
  [*] --> Valid: CouponIssueService.issue
  Valid --> Redeemed: CouponRedemptionService.redeem
  Valid --> Expired: expiry date passes (worked out on every read)
  Redeemed --> [*]
  Expired --> [*]
```

### 4.3 Points credit life

```mermaid
stateDiagram-v2
  [*] --> Pending: LoyaltyCreditService.queueCredit
  Pending --> Pending: retry with the same key, growing wait
  Pending --> Done: applied or callback accepted
  Pending --> Failed: tries used up
  Done --> [*]
  Failed --> [*]
```

### 4.4 Front-end folders

No front-end file is added. There is no screen in this epic.

## 5. Data

The foundation data model does not exist yet (step deferred). {blue}Suggested - to confirm: the tables this epic needs, to be merged into the foundation data model later. Each table has `tenant_id` (T1) and a row-level policy added by `TenantPolicyBuilder.apply` in its migration. Tables with a dealer carry `dealer_id`.{/blue}

{blue}

| Table | Library (owner) | Main columns | Rule | Criteria |
|---|---|---|---|---|
| reward_tier | libs/rewards | id, tenant_id, tier (1 to 3), reward_type, value, validity_days, funding_note, description (type other), updated_at | Unique on tenant and tier; exactly three tiers | 01, 02, 12 |
| tier_grant | libs/rewards | id, tenant_id, customer_id, tier, earned_at, reward_type, value, validity_days (copied at earning) | Unique on tenant, customer and tier; never updated | 10 |
| coupon_definition | libs/rewards | id, tenant_id, dealer_id (empty for the tenant), name, type, value, validity_days, issue_limit, issued_count, tier, active | Dealer column makes the dealer filter apply | 01, 02, 03, 12, 13 |
| coupon | libs/rewards | id, tenant_id, customer_id, tier, definition_id, dealer_id (owner), code (unique), issued_at, expires_at, state | Unique on tenant, customer and tier; code unique across the platform | 04, 05, 11 |
| shortfall | libs/rewards | id, tenant_id, definition_id, customer_id, tier, noted_at, told_at | One per missed coupon | - |
| redemption | libs/rewards | id, tenant_id, coupon_id, dealer_id, staff_id, redeemed_at | Unique on coupon | 08, 19 |
| points_credit | libs/rewards | id, tenant_id, customer_id, tier, points, credit_key (unique), status (pending, done, failed), tries, next_try_at, last_try_at | Unique on credit key; the status has no personal data | 09, 10, 17 |

{/blue}

Read and write per story (tables of other epics are read only):

| Story | Reads | Writes |
|---|---|---|
| 001 | reward_tier | reward_tier, audit_entry |
| 002 | reward_tier, stage progress (through a port) | tier_grant, coupon, points_credit, audit_entry |
| 003 | coupon_definition, programme settings (through a port) | coupon_definition, audit_entry |
| 004 | coupon_definition | coupon, coupon_definition (issued_count), shortfall, audit_entry |
| 005 | coupon, tier_grant, points_credit (status only) | none |
| 006 | coupon, redemption | failed-check counters (cache), audit_entry |
| 007 | coupon | coupon (state), redemption, audit_entry |
| 008 | connector settings (through a port) | points_credit, outbox_entry |
| 009 | points_credit | points_credit, audit_entry |
| 010 | connector settings, points_credit | points_credit, replay records (cache) |
| 011 | none | audit_entry |
| 012 | none (reads and writes only through the routes) | none |

## 6. Slices

This epic has no screens, so a **slice is one story** with its classes. 12 slices, 109 files (sub-tasks), 109 classes. Sub-task kinds: **BE** back-end and test code (109), **FE** front-end (0), **IN** infrastructure or document (0). A migration is listed as a class named `<Name>Migration` so that it has an ID. The back-end slices are built when the later-phase scope is released; the design is fixed now. A class is planned within 250 lines and a method within 30 lines.

### Slice 1: Tenant Administrator sets the three reward tiers (US-RWD01-001)

Story: Tenant Administrator sets the three reward tiers (size Medium). Criteria served: 01, 02, 12 (AC-SEC-RWD01-X-nn). Phase: later phase (designed now behind ports; built when the later-phase scope is released).

The platform provider's staff reach these routes through the same guards (a platform operator is a caller like any other); `PlatformNeutralitySpec` proves that the platform creates, pays and funds no offer.

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-RWD01-001-BE-01 | `apps/admin-api/src/controllers/rewards/reward-tier.controller.ts` | RewardTierController: list, save | 01, 02, 12 | TBD-RWD01-01, TBD-RWD01-02 (TBD-Future) | new |
| ST-RWD01-001-BE-02 | `apps/admin-api/src/dtos/rewards/save-reward-tier.dto.ts` | SaveRewardTierDto: rules (type, value, validity days, funding note) | 12 | TBD-RWD01-02 (TBD-Future) | new |
| ST-RWD01-001-BE-03 | `apps/admin-api/src/transformer/reward-tier.transformer.ts` | RewardTierTransformer: toBody | - | TBD-RWD01-01, TBD-RWD01-02 (TBD-Future) | new |
| ST-RWD01-001-BE-04 | `libs/rewards/src/services/reward-tier.service.ts` | RewardTierService: list, save, rewardOf | 01, 02 | TBD-RWD01-01, TBD-RWD01-02 (TBD-Future) | new |
| ST-RWD01-001-BE-05 | `libs/rewards/src/models/reward-tier.model.ts` | RewardTierModel: (table reward_tier, extends BaseModel) | 02 | TBD-RWD01-01, TBD-RWD01-02 (TBD-Future) | new |
| ST-RWD01-001-BE-06 | `libs/rewards/src/repositories/reward-tier/` | RewardTierRepository: list, find, upsert | 02 | TBD-RWD01-01, TBD-RWD01-02 (TBD-Future) | new |
| ST-RWD01-001-BE-07 | `libs/rewards/src/enums/reward-type.enum.ts` | RewardType: (points, discount, free service, other) | - | TBD-RWD01-02 (TBD-Future) | new |
| ST-RWD01-001-BE-08 | `libs/rewards/src/errors/tier-not-found.exception.ts` | TierNotFoundException: toBody | 02 | TBD-RWD01-02 (TBD-Future) | new |
| ST-RWD01-001-BE-09 | `config/reward-defaults.ts` | RewardDefaults: validityDays, tierCount | - | TBD-RWD01-02 (TBD-Future) | new |
| ST-RWD01-001-BE-10 | `seeds/tenant-sample-rewards.ts` | TenantSampleRewardsSeed: apply | - | TBD-RWD01-02 (TBD-Future) | new |
| ST-RWD01-001-BE-11 | `migrations/20261230_create_reward_tier.ts` | CreateRewardTierMigration: up, down | - | TBD-RWD01-01, TBD-RWD01-02 (TBD-Future) | new |
| ST-RWD01-001-BE-12 | `tests/api/platform-neutrality.spec.ts` | PlatformNeutralitySpec: assertNoDefaultOffer, assertNoPlatformFunding | - | none | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| RewardTierController.save | 1 Route needs the permission rewards.tiers.manage (RequirePermission; **RouteGuard refuses any caller without the role Tenant Administrator and writes the refusal**). 2 The tier comes from the path and is checked 1 to 3 (StrictValidationPipe with SaveRewardTierDto). 3 Call RewardTierService.save. 4 Return through RewardTierTransformer. | RewardTierService.save, RouteGuard.canActivate |
| RewardTierService.save | 1 Tenant from TenantContext.requireTenant (never from the request). 2 RewardTierRepository.find(tier): a tier id of another tenant is not found (TierNotFoundException, 404). 3 Validate type, value (a number at or above 0 for points and discount; none for other), validity (whole number above 0; RewardDefaults.validityDays when empty). 4 Upsert; a change affects only customers who earn later (the grant copies the values). 5 RewardAuditRecorder.record(tier created or changed). {blue}Type other stores a tenant-written description and no automatic value (P-9).{/blue} | RewardTierRepository.upsert, RewardAuditRecorder.record (slice 11) |
| RewardTierService.list | Read the tenant's three tiers; a tier never set is returned as not set. A fourth tier or a changed stage condition cannot be created: the condition is fixed in TierConditionPolicy (slice 2). | RewardTierRepository.list |
| TenantSampleRewardsSeed.apply | Load the tenant's own sample values (points, discount, free service) as tenant configuration marked as the tenant's proposal; never as platform defaults. | RewardTierRepository.upsert |

Platform classes called by this slice (calls, not redesigned):

| Platform class | Methods | Used for criteria |
|---|---|---|
| AuditWriter | recordRefusal | 01; security-log entry on refusal |
| BaseModel | forTenant | 02 |
| RequirePermission | forRoute | 01; rewards.tiers.manage |
| RouteGuard | canActivate | 01 |
| StrictValidationPipe | transform | 12; tier and fields |
| TenantContext | requireTenant | 02; tenant from the verified caller |

### Slice 2: A tier is granted once when a stage is completed (US-RWD01-002)

Story: Platform grants a tier once when a stage is completed (size High). Criteria served: 10 (AC-SEC-RWD01-X-nn). Phase: later phase (designed now behind ports; built when the later-phase scope is released).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-RWD01-002-BE-01 | `libs/rewards/src/services/reward-tier-grant.service.ts` | RewardTierGrantService: grant, grantFor | 10 | TBD-RWD01-03 (TBD-Future) | new |
| ST-RWD01-002-BE-02 | `libs/rewards/src/policies/tier-condition.policy.ts` | TierConditionPolicy: conditionOf, isMet | - | TBD-RWD01-03 (TBD-Future) | new |
| ST-RWD01-002-BE-03 | `libs/rewards/src/ports/stage-progress-reader.port.ts` | StageProgressReaderPort: stagesCompleted, assessmentPassed | - | TBD-RWD01-03 (TBD-Future) | new |
| ST-RWD01-002-BE-04 | `libs/rewards/src/ports/stage-progress-reader.fakes.ts` | InMemoryStageProgressReader: seed, stagesCompleted, assessmentPassed | - | TBD-RWD01-03 (TBD-Future) | new |
| ST-RWD01-002-BE-05 | `libs/rewards/src/interfaces/stage-completed-event.interface.ts` | StageCompletedEvent: (interface: tenantId, customerId, stage, completedAt, eventKey) | - | TBD-RWD01-03 (TBD-Future) | new |
| ST-RWD01-002-BE-06 | `apps/background-worker/src/processors/stage-completed.processor.ts` | StageCompletedProcessor: handle | 10 | TBD-RWD01-03 (TBD-Future) | new |
| ST-RWD01-002-BE-07 | `libs/rewards/src/models/tier-grant.model.ts` | TierGrantModel: (table tier_grant, extends BaseModel) | 10 | TBD-RWD01-03 (TBD-Future) | new |
| ST-RWD01-002-BE-08 | `libs/rewards/src/repositories/tier-grant/` | TierGrantRepository: find, insert | 10 | TBD-RWD01-03 (TBD-Future) | new |
| ST-RWD01-002-BE-09 | `libs/rewards/src/errors/tier-not-earned.exception.ts` | TierNotEarnedException: toBody | - | TBD-RWD01-03 (TBD-Future) | new |
| ST-RWD01-002-BE-10 | `libs/rewards/src/errors/grant-failed.exception.ts` | GrantFailedException: toBody | 10 | TBD-RWD01-03 (TBD-Future) | new |
| ST-RWD01-002-BE-11 | `migrations/20261230_create_tier_grant.ts` | CreateTierGrantMigration: up, down | 10 | TBD-RWD01-03 (TBD-Future) | new |
| ST-RWD01-002-BE-12 | `tests/api/tier-grant-atomic.spec.ts` | TierGrantAtomicSpec: assertAllOrNothing, assertRepeatNoSecondEffect, assertNotEarnedNothingCreated | 10 | TBD-RWD01-03 (TBD-Future) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| StageCompletedProcessor.handle | Called by OutboxDispatcher for the effect name stage.completed. Sets TenantContext.run(event.tenantId), calls RewardTierGrantService.grant for each tier the stage can earn. An error leaves the outbox entry to be retried. | OutboxDispatcher.dispatch, TenantContext.run, RewardTierGrantService.grant |
| RewardTierGrantService.grant | 1 TierConditionPolicy.isMet(tier, StageProgressReaderPort): Tier 1 Awareness completed; Tier 2 Awareness and Education; Tier 3 all three with the assessment passed. Not met: write the entry and stop (TierNotEarnedException, nothing created). 2 TierGrantRepository.find(customer, tier): found, return it unchanged. **3 TransactionHelper.run: insert the grant (value and validity copied from RewardTierService.rewardOf), then CouponIssueService.issue (reward type discount or free service) or LoyaltyCreditService.queueCredit (points), then RewardAuditRecorder.record; if any step fails nothing is kept (GrantFailedException).** 4 The unique key (customer, tier) makes a repeated event harmless. | TierConditionPolicy.isMet, TierGrantRepository.find, TierGrantRepository.insert, CouponIssueService.issue (slice 4), LoyaltyCreditService.queueCredit (slice 8), TransactionHelper.run |

Platform classes called by this slice (calls, not redesigned):

| Platform class | Methods | Used for criteria |
|---|---|---|
| ActionFailedException | toBody | rollback signal from run |
| IdempotencyInterceptor | intercept | 10 |
| OutboxDispatcher | dispatch | delivers stage.completed after the programme transaction commits |
| OutboxWriter | add | used by the programme epic to write the event |
| TenantContext | run | tenant of the event |
| TransactionHelper | run | 10; grant, coupon and credit request in one unit |

Classes of other epics that this slice calls (cited, not written here):

| Class | Owner | Stand-in until it exists | Why |
|---|---|---|---|
| Stage completion data (libs/learning): StageProgressService.statesFor (ST-CUS03-002-BE-01) and StageCompletionService.complete (ST-CUS03-006-BE-04); the stage.completed event writer is not in that LLD (event not designed there; to agree with its owner) | LLD-EPIC-CUS-03 (written) | InMemoryStageProgressReader (test double); tests write the event directly | Raises the event; API-PRG-06 only reads completion |
| Assessment pass result (libs/assessment): ResultService.read (ST-CUS06-006-BE-03) and PassMarkPolicy.isPassed (ST-CUS06-007-BE-14) | LLD-EPIC-CUS-06 (written) | InMemoryStageProgressReader (test double) | Tier 3 needs the assessment passed |

Sequence of the main flow:

```mermaid
sequenceDiagram
  participant PR as Programme epic
  participant OB as OutboxDispatcher
  participant SP as StageCompletedProcessor
  participant GS as RewardTierGrantService
  participant TX as TransactionHelper
  participant CI as CouponIssueService
  participant LC as LoyaltyCreditService
  PR->>OB: outbox entry stage.completed (same transaction as the stage)
  OB->>SP: handle(event)
  SP->>GS: grant(customer, tier)
  GS->>GS: find existing grant (return it if present)
  GS->>TX: run
  TX->>GS: insert grant
  alt reward is a coupon
    GS->>CI: issue(grant)
  else reward is points
    GS->>LC: queueCredit(grant)
  end
  TX-->>GS: commit (or roll back everything)
```

### Slice 3: Tenant and dealer administrators define coupons (US-RWD01-003)

Story: Tenant and dealer administrators define coupons (size High). Criteria served: 01, 02, 03, 12, 13 (AC-SEC-RWD01-X-nn). Phase: later phase (designed now behind ports; built when the later-phase scope is released).

Interpretation to confirm: the PLT-01 `unit` is the dealer for a dealer user, so `BaseModel.forTenant` adds the dealer condition to a table that has a dealer column (point P-4).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-RWD01-003-BE-01 | `apps/admin-api/src/controllers/rewards/coupon-definition.controller.ts` | CouponDefinitionController: list, create, change, deactivate | 01, 02, 03, 12, 13 | TBD-RWD01-04, TBD-RWD01-05, TBD-RWD01-06, TBD-RWD01-07 (TBD-Future) | new |
| ST-RWD01-003-BE-02 | `apps/admin-api/src/dtos/rewards/create-coupon-definition.dto.ts` | CreateCouponDefinitionDto: rules (name, type, value, validity, limit, tier) | 12 | TBD-RWD01-05 (TBD-Future) | new |
| ST-RWD01-003-BE-03 | `apps/admin-api/src/dtos/rewards/change-coupon-definition.dto.ts` | ChangeCouponDefinitionDto: rules | 12 | TBD-RWD01-06 (TBD-Future) | new |
| ST-RWD01-003-BE-04 | `apps/admin-api/src/dtos/rewards/coupon-definition-query.dto.ts` | CouponDefinitionQueryDto: rules (sort, filter, page) | 13 | TBD-RWD01-04 (TBD-Future) | new |
| ST-RWD01-003-BE-05 | `apps/admin-api/src/transformer/coupon-definition.transformer.ts` | CouponDefinitionTransformer: toBody | - | TBD-RWD01-04, TBD-RWD01-05, TBD-RWD01-06, TBD-RWD01-07 (TBD-Future) | new |
| ST-RWD01-003-BE-06 | `libs/rewards/src/services/coupon-definition.service.ts` | CouponDefinitionService: list, create, change, deactivate | 02, 03 | TBD-RWD01-04, TBD-RWD01-05, TBD-RWD01-06, TBD-RWD01-07 (TBD-Future) | new |
| ST-RWD01-003-BE-07 | `libs/rewards/src/policies/dealer-coupon-setting.policy.ts` | DealerCouponSettingPolicy: assertAllowed | 03 | TBD-RWD01-05 (TBD-Future) | new |
| ST-RWD01-003-BE-08 | `libs/rewards/src/policies/definition-change.policy.ts` | DefinitionChangePolicy: assertSafeChange | - | TBD-RWD01-06 (TBD-Future) | new |
| ST-RWD01-003-BE-09 | `libs/rewards/src/constants/coupon-definition-lists.ts` | CouponDefinitionLists: names (sort and filter) | 13 | TBD-RWD01-04 (TBD-Future) | new |
| ST-RWD01-003-BE-10 | `libs/rewards/src/ports/programme-settings-reader.port.ts` | ProgrammeSettingsReaderPort: dealersMayDefineCoupons | - | TBD-RWD01-04 (TBD-Future) | new |
| ST-RWD01-003-BE-11 | `libs/rewards/src/ports/programme-settings-reader.fakes.ts` | InMemoryProgrammeSettingsReader: seed, dealersMayDefineCoupons | - | TBD-RWD01-04 (TBD-Future) | new |
| ST-RWD01-003-BE-12 | `libs/rewards/src/models/coupon-definition.model.ts` | CouponDefinitionModel: (table coupon_definition, extends BaseModel) | 02, 03 | TBD-RWD01-04, TBD-RWD01-05, TBD-RWD01-06, TBD-RWD01-07 (TBD-Future) | new |
| ST-RWD01-003-BE-13 | `libs/rewards/src/repositories/coupon-definition/` | CouponDefinitionRepository: list, find, insert, update, findForUpdate, incrementIssued | 02, 03 | TBD-RWD01-04, TBD-RWD01-05, TBD-RWD01-06, TBD-RWD01-07 (TBD-Future) | new |
| ST-RWD01-003-BE-14 | `libs/rewards/src/errors/dealer-coupons-off.exception.ts` | DealerCouponsOffException: toBody | - | TBD-RWD01-05 (TBD-Future) | new |
| ST-RWD01-003-BE-15 | `migrations/20261230_create_coupon_definition.ts` | CreateCouponDefinitionMigration: up, down | - | TBD-RWD01-04, TBD-RWD01-05, TBD-RWD01-06, TBD-RWD01-07 (TBD-Future) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| CouponDefinitionService.create | 1 Tenant and dealer from the caller (TenantContext, RouteGuard.readCaller), never from the body. 2 A Dealer Administrator: DealerCouponSettingPolicy.assertAllowed reads the setting through ProgrammeSettingsReaderPort; off (or missing: read as off) refuses with DealerCouponsOffException (409). 3 Validate the fields; a dealer may link a coupon to any tier the tenant allows ({blue}P-5{/blue}). 4 Insert with the owner (tenant, or the dealer). 5 RewardAuditRecorder.record. | DealerCouponSettingPolicy.assertAllowed, CouponDefinitionRepository.insert, RewardAuditRecorder.record |
| CouponDefinitionService.change | 1 **The caller must hold the permission rewards.coupons.define (Dealer Staff do not).** 2 Find the definition through the repository: the tenant filter and, for a dealer caller, the dealer condition apply, so a definition of dealer D2 or tenant B is not found. 3 DefinitionChangePolicy.assertSafeChange: value, validity and tier cannot be changed after coupons are issued (the change would alter issued coupons); name, limit upward and active may change. 4 Update, audit. | CouponDefinitionRepository.find, DefinitionChangePolicy.assertSafeChange |
| CouponDefinitionService.list | **CouponDefinitionLists.names gives the allowed sort and filter names; SortFilterWhitelist.assertSort and assertFilter refuse any other.** Tenant Administrator: all definitions of the tenant; Dealer Administrator: only the own dealer's. | CouponDefinitionLists, SortFilterWhitelist |
| CouponDefinitionService.deactivate | Set active to false; coupons already issued stay valid. A repeat has no second effect (idempotency key on the route). | CouponDefinitionRepository.update |

Platform classes called by this slice (calls, not redesigned):

| Platform class | Methods | Used for criteria |
|---|---|---|
| BaseModel | forTenant | 03 |
| IdempotencyInterceptor | intercept | POST routes carry Idempotency-Key |
| RequirePermission | forRoute | 03; rewards.coupons.define |
| RouteGuard | canActivate, readCaller | 03; role, tenant, dealer from the session |
| SortFilterWhitelist | assertFilter, assertSort | 13 |
| StrictValidationPipe | transform | fields of the DTOs |

Classes of other epics that this slice calls (cited, not written here):

| Class | Owner | Stand-in until it exists | Why |
|---|---|---|---|
| Programme settings API-SET-03 and API-SET-04, field 'dealers may define coupons': ProgrammeSettingsService.read (ST-TEN01-003-BE-08) and TenantSettingsReader.programme (ST-TEN01-001-BE-07) | LLD-EPIC-TEN-01 (written) | InMemoryProgrammeSettingsReader | The field is not in the settings yet (P-2); read as off until it is |

### Slice 4: One signed coupon per earned tier (US-RWD01-004)

Story: Platform issues one signed coupon per earned tier (size High). Criteria served: 05 (AC-SEC-RWD01-X-nn). Phase: later phase (designed now behind ports; built when the later-phase scope is released).

The signing function is `HmacSigner` (short code with a key). `DocumentSigner` of the certificate library signs documents; it is not used for a short code (decision recorded in 3.3).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-RWD01-004-BE-01 | `libs/rewards/src/services/coupon-issue.service.ts` | CouponIssueService: issue | - | TBD-RWD01-08 (TBD-Future) | new |
| ST-RWD01-004-BE-02 | `libs/rewards/src/services/coupon-code-signer.service.ts` | CouponCodeSigner: create, verify | 05 | TBD-RWD01-08 (TBD-Future) | new |
| ST-RWD01-004-BE-03 | `libs/rewards/src/models/coupon.model.ts` | CouponModel: (table coupon, extends BaseModel) | 05 | TBD-RWD01-08 (TBD-Future) | new |
| ST-RWD01-004-BE-04 | `libs/rewards/src/repositories/coupon/` | CouponRepository: findByCustomerTier, findByCode, insert, lockById, markRedeemed, listForCustomer, listForDealer | - | TBD-RWD01-08 (TBD-Future) | new |
| ST-RWD01-004-BE-05 | `libs/rewards/src/repositories/shortfall/` | ShortfallRepository: record, listOpen | - | TBD-RWD01-08 (TBD-Future) | new |
| ST-RWD01-004-BE-06 | `libs/rewards/src/errors/coupon-limit-reached.exception.ts` | CouponLimitReachedException: toBody | - | TBD-RWD01-08 (TBD-Future) | new |
| ST-RWD01-004-BE-07 | `libs/rewards/src/errors/duplicate-issue.exception.ts` | DuplicateIssueException: toBody | - | TBD-RWD01-08 (TBD-Future) | new |
| ST-RWD01-004-BE-08 | `migrations/20261230_create_coupon.ts` | CreateCouponMigration: up, down | - | TBD-RWD01-08 (TBD-Future) | new |
| ST-RWD01-004-BE-09 | `migrations/20261230_create_shortfall.ts` | CreateShortfallMigration: up, down | - | TBD-RWD01-08 (TBD-Future) | new |
| ST-RWD01-004-BE-10 | `tests/api/coupon-forgery.spec.ts` | CouponForgerySpec: assertChangedCharacterFails, assertChangedValueFails, assertOtherTenantFails, assertNoCreateRoute | 05 | TBD-RWD01-08 (TBD-Future) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| CouponCodeSigner.create | 1 Random part: SecureRandom.token (never a running number, never from a clock). 2 Signing input: tenant id, definition id, expiry and the random part. 3 HmacSigner.sign with the key named coupon-signing from KeyServicePort.getKey. 4 The code is the random part, a dash and the shortened signature, in a letter set without look-alike characters so that it can be typed. | SecureRandom.token, HmacSigner.sign, KeyServicePort.getKey |
| CouponCodeSigner.verify | **HmacSigner.verify on the same input: a changed character, a changed value or another tenant's signature fails.** Runs inside FailClosedRunner.run in the check (slice 6). | HmacSigner.verify |
| CouponIssueService.issue | 1 CouponRepository.findByCustomerTier: found, return it (DuplicateIssueException maps to the first coupon). 2 CouponDefinitionRepository.findForUpdate (row lock); compare issued count with the limit: reached, record a shortfall (ShortfallRepository.record), notice to the Tenant Administrator, no coupon. {blue}The grant is kept in that case (a business outcome, not a failure): decision for the owner, point P-6.{/blue} 3 expiry = now + validity, fixed now; a later settings change does not move it. 4 CouponCodeSigner.create, insert the coupon (state Valid), CouponDefinitionRepository.incrementIssued, audit. Runs inside the grant transaction. **No route creates a coupon.** | CouponRepository, CouponDefinitionRepository.findForUpdate, CouponCodeSigner.create, RewardAuditRecorder.record |

Platform classes called by this slice (calls, not redesigned):

| Platform class | Methods | Used for criteria |
|---|---|---|
| HmacSigner | sign, verify | 05; short code with a key from the key service |
| KeyServicePort | getKey | 05; coupon-signing key per tenant |
| RouteInventory | collect | proves no route creates a coupon |
| SecureRandom | token | 05; unguessable random part |
| TransactionHelper | run | runs inside the grant transaction |

### Slice 5: Customer reads own tier, coupons and credit status (US-RWD01-005)

Story: Customer reads own tier, coupons and credit status (size Medium). Criteria served: 04, 11, 13 (AC-SEC-RWD01-X-nn). Phase: later phase (designed now behind ports; built when the later-phase scope is released).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-RWD01-005-BE-01 | `apps/customer-api/src/controllers/rewards/customer-rewards.controller.ts` | CustomerRewardsController: get, listCoupons | 04, 11, 13 | TBD-RWD01-09, TBD-RWD01-10 (TBD-Future) | new |
| ST-RWD01-005-BE-02 | `apps/customer-api/src/dtos/rewards/coupon-list-query.dto.ts` | CouponListQueryDto: rules (state filter, sort, page) | 13 | TBD-RWD01-10 (TBD-Future) | new |
| ST-RWD01-005-BE-03 | `apps/customer-api/src/transformer/customer-coupon.transformer.ts` | CustomerCouponTransformer: toBody | 04 | TBD-RWD01-09, TBD-RWD01-10 (TBD-Future) | new |
| ST-RWD01-005-BE-04 | `libs/rewards/src/services/coupon-query.service.ts` | CouponQueryService: ownRewards, ownCoupons | 04 | TBD-RWD01-09, TBD-RWD01-10 (TBD-Future) | new |
| ST-RWD01-005-BE-05 | `libs/rewards/src/policies/coupon-state.policy.ts` | CouponStatePolicy: effectiveState, assertMove | 11 | TBD-RWD01-09, TBD-RWD01-10 (TBD-Future) | new |
| ST-RWD01-005-BE-06 | `libs/rewards/src/constants/coupon-transitions.ts` | CouponTransitions: (table: Valid to Redeemed or Expired; both final) | 11 | TBD-RWD01-09, TBD-RWD01-10 (TBD-Future) | new |
| ST-RWD01-005-BE-07 | `tests/api/customer-coupon-isolation.spec.ts` | CustomerCouponIsolationSpec: assertOtherCustomerNotFound, assertExpiredNeverValid | 04, 11 | TBD-RWD01-09, TBD-RWD01-10 (TBD-Future) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| CouponQueryService.ownCoupons | 1 Customer id from RouteGuard.readCaller (the session); **no customer or coupon id is accepted from the request, so another customer's coupon is a 404**. 2 Read own coupons through the tenant-filtered repository. 3 CouponStatePolicy.effectiveState(coupon, now): Expired from the date on every read. 4 Show the code of own coupons only; CustomerCouponTransformer drops every other field. | RouteGuard.readCaller, CouponRepository.listForCustomer, CouponStatePolicy.effectiveState |
| CouponStatePolicy.assertMove | **StatusTransitionPolicy.assertAllowed(CouponTransitions, from, to)**: only Valid to Redeemed or Valid to Expired; Redeemed and Expired are final; any other move is refused and the state stays. | StatusTransitionPolicy.assertAllowed |
| CouponQueryService.ownRewards | Return the tier grant of the customer and the credit status read through PointsCreditRepository.statusFor(customer): none, on its way, done, or failed (contact the dealer). {blue}Wording and any notice by message are open (P-7).{/blue} | TierGrantRepository.find, PointsCreditRepository.statusFor (slice 8) |

Platform classes called by this slice (calls, not redesigned):

| Platform class | Methods | Used for criteria |
|---|---|---|
| BaseModel | forTenant | 04 |
| RequestLimitsPolicy | assertWithin | page size |
| RequirePermission | forRoute | role Customer |
| RouteGuard | readCaller | 04 |
| SortFilterWhitelist | assertSort | state filter and sort names |
| StatusTransitionPolicy | assertAllowed | 11 |
| StrictValidationPipe | transform | list query |
| TransitionTable | (interface) | shape of CouponTransitions |

Classes of other epics that this slice calls (cited, not written here):

| Class | Owner | Stand-in until it exists | Why |
|---|---|---|---|
| Customer session (customer sign-in): CustomerSessionService.start (ST-CUS01-005-BE-05) | LLD-EPIC-CUS-01 (written) | The tests set the caller directly | Session of the code sign-in |

### Slice 6: Dealer staff check a coupon code (US-RWD01-006)

Story: Dealer staff check a coupon code and see why it is refused (size High). Criteria served: 03, 06, 07, 17, 20 (AC-SEC-RWD01-X-nn). Phase: later phase (designed now behind ports; built when the later-phase scope is released).

The check changes nothing: the coupon state stays as it was. The signature check and the lookup are separate so that a forged code never reaches the database.

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-RWD01-006-BE-01 | `apps/admin-api/src/controllers/rewards/coupon-check.controller.ts` | CouponCheckController: check | 03, 06, 07, 17, 20 | TBD-RWD01-11 (TBD-Future) | new |
| ST-RWD01-006-BE-02 | `apps/admin-api/src/dtos/rewards/check-coupon.dto.ts` | CheckCouponDto: rules (code shape and length) | 03 | TBD-RWD01-11 (TBD-Future) | new |
| ST-RWD01-006-BE-03 | `apps/admin-api/src/transformer/coupon-check.transformer.ts` | CouponCheckTransformer: toBody | 17 | TBD-RWD01-11 (TBD-Future) | new |
| ST-RWD01-006-BE-04 | `libs/rewards/src/services/coupon-check.service.ts` | CouponCheckService: check | 06, 20 | TBD-RWD01-11 (TBD-Future) | new |
| ST-RWD01-006-BE-05 | `libs/rewards/src/policies/coupon-scope.policy.ts` | CouponScopePolicy: firstReason | 03 | TBD-RWD01-11 (TBD-Future) | new |
| ST-RWD01-006-BE-06 | `libs/rewards/src/services/failed-check-limiter.service.ts` | FailedCheckLimiter: assertWithin, recordFailure | 07 | TBD-RWD01-11 (TBD-Future) | new |
| ST-RWD01-006-BE-07 | `config/coupon-limits.ts` | CouponLimits: failedChecks (20 in 10 minutes) | 07 | TBD-RWD01-11 (TBD-Future) | new |
| ST-RWD01-006-BE-08 | `libs/rewards/src/services/coupon-code-masker.service.ts` | CouponCodeMasker: mask | 17 | TBD-RWD01-11 (TBD-Future) | new |
| ST-RWD01-006-BE-09 | `libs/common/src/constants/sensitive-field-list.ts` | SensitiveFieldList: (adds couponCode, loyaltyIdentifier, phone) | 17 | none | extend |
| ST-RWD01-006-BE-10 | `libs/rewards/src/errors/not-genuine.exception.ts` | NotGenuineException: toBody | - | TBD-RWD01-11 (TBD-Future) | new |
| ST-RWD01-006-BE-11 | `tests/api/coupon-check.spec.ts` | CouponCheckSpec: assertSafeOnError, assertLimit, assertSuspendedTenantRefused, assertNoFullCodeInLog | 06, 07, 17, 20 | TBD-RWD01-11 (TBD-Future) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| CouponCheckService.check | 1 Tenant, dealer and staff member from the session, never from the body. 2 FailedCheckLimiter.assertWithin (staff session and address). **3 Run the signature check inside FailClosedRunner.run: slow or failing means refuse (the coupon is not treated as valid).** 4 CouponCodeSigner.verify; failure: FailedCheckLimiter.recordFailure and answer 'not genuine' (NotGenuineException, nothing changed). 5 CouponRepository.findByCode (tenant filter; another tenant's coupon is 'not genuine'). 6 CouponScopePolicy.firstReason: expiry, then state, then dealer scope, in that order; return the first reason. 7 Valid: return the value to give and the customer's name; audit with the masked code. **A suspended or offboarded tenant is refused earlier by the global TenantOpenGuard with the standard message; nothing is changed.** | FailedCheckLimiter, CouponCodeSigner.verify, FailClosedRunner.run, CouponRepository.findByCode, CouponScopePolicy.firstReason, CouponCodeMasker.mask, RewardAuditRecorder.record |
| FailedCheckLimiter.assertWithin | **RateLimiter.peek(key, rule) with the rule of CouponLimits (20 failed checks in 10 minutes per staff session and per address); over the limit: RateLimitedException (429, clear message) and SecurityEventEmitter.emit('coupon check limit').** | RateLimiter.peek, SecurityEventEmitter.emit, CouponLimits |
| CouponCodeMasker.mask | **Show only the last four characters of a code in a log line or an audit field; the other fields in SensitiveFieldList are masked by LogMasker.mask.** The check answer carries no phone number or loyalty identifier; CouponCheckTransformer and ResponseMapper.map limit the fields. | LogMasker.mask, MaskedLogger.log, ResponseMapper.map |
| CouponScopePolicy.firstReason | {blue}A tenant coupon is redeemable at any dealer of the tenant until Q-002 is decided; a dealer coupon only at its dealer; reasons: valid, not genuine, expired, already used, not valid at this dealer (P-3).{/blue} | CouponStatePolicy.effectiveState |

Platform classes called by this slice (calls, not redesigned):

| Platform class | Methods | Used for criteria |
|---|---|---|
| AuditWriter | recordRefusal | security-log entry |
| FailClosedRunner | run | 06 |
| LogMasker | mask | 17 |
| MaskedLogger | log | 17 |
| RateLimiter | hit, peek | 07; recordFailure counts a failure |
| RequirePermission | forRoute | rewards.coupons.check (Dealer Staff, Dealer Administrator) |
| ResponseMapper | map | 17 |
| RouteGuard | readCaller | tenant, dealer, staff from the session |
| SecurityEventEmitter | emit | 07 |
| SessionEnd | end | 20 |
| TenantOpenGuard (LLD-EPIC-PLT-02) | canActivate | 20; suspended or offboarded tenant |

### Slice 7: Dealer staff redeem a coupon exactly once (US-RWD01-007)

Story: Dealer staff redeem a coupon exactly once (size High). Criteria served: 08, 11, 19 (AC-SEC-RWD01-X-nn). Phase: later phase (designed now behind ports; built when the later-phase scope is released).

{blue}A redemption at a dealer other than the owner of a tenant coupon is allowed (P-3); the record keeps where it was used.{/blue}

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-RWD01-007-BE-01 | `apps/admin-api/src/controllers/rewards/coupon-redeem.controller.ts` | CouponRedeemController: redeem | 08, 19 | TBD-RWD01-12 (TBD-Future) | new |
| ST-RWD01-007-BE-02 | `apps/admin-api/src/dtos/rewards/redeem-coupon.dto.ts` | RedeemCouponDto: rules (code) | - | TBD-RWD01-12 (TBD-Future) | new |
| ST-RWD01-007-BE-03 | `apps/admin-api/src/transformer/coupon-redeem.transformer.ts` | CouponRedeemTransformer: toBody | - | TBD-RWD01-12 (TBD-Future) | new |
| ST-RWD01-007-BE-04 | `libs/rewards/src/services/coupon-redemption.service.ts` | CouponRedemptionService: redeem | 08, 11 | TBD-RWD01-12 (TBD-Future) | new |
| ST-RWD01-007-BE-05 | `libs/rewards/src/models/redemption.model.ts` | RedemptionModel: (table redemption, extends BaseModel) | 08 | TBD-RWD01-12 (TBD-Future) | new |
| ST-RWD01-007-BE-06 | `libs/rewards/src/repositories/redemption/` | RedemptionRepository: insert, findByCoupon | 08 | TBD-RWD01-12 (TBD-Future) | new |
| ST-RWD01-007-BE-07 | `libs/rewards/src/errors/already-used.exception.ts` | AlreadyUsedException: toBody | 08 | TBD-RWD01-12 (TBD-Future) | new |
| ST-RWD01-007-BE-08 | `migrations/20261230_create_redemption.ts` | CreateRedemptionMigration: up, down | 08 | TBD-RWD01-12 (TBD-Future) | new |
| ST-RWD01-007-BE-09 | `tests/api/coupon-redeem-race.spec.ts` | CouponRedeemRaceSpec: assertTwoAtOnceOneWins, assertRoleChangeAppliesNextRequest, assertDeactivatedStaffRefused | 08, 19 | TBD-RWD01-12 (TBD-Future) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| CouponRedemptionService.redeem | 1 Repeat the checks of CouponCheckService.check (signature, tenant, expiry, scope). **2 TransactionHelper.run: CouponRepository.lockById (row lock); if the state is still Valid, CouponStatePolicy.assertMove(Valid, Redeemed), CouponRepository.markRedeemed and RedemptionRepository.insert (coupon, dealer, staff member, time, where used) in the same unit; if not Valid, AlreadyUsedException (409 with the date).** 3 RewardAuditRecorder.record in the transaction. 4 The Idempotency-Key makes a repeat return the first result. | CouponCheckService.check, CouponRepository.lockById, CouponStatePolicy.assertMove, RedemptionRepository.insert, TransactionHelper.run |
| CouponRedeemController.redeem | **Roles come from PermissionResolver.resolve on every request (no copy kept), so a changed role or dealer applies to the next request and a deactivated staff member is refused.** Dealer, staff and tenant from the session only. IdempotencyInterceptor on the route. | RouteGuard.canActivate, PermissionResolver.resolve, IdempotencyInterceptor.intercept |

Platform classes called by this slice (calls, not redesigned):

| Platform class | Methods | Used for criteria |
|---|---|---|
| IdempotencyInterceptor | intercept | 08; Idempotency-Key |
| PermissionResolver | resolve | 19 |
| RequirePermission | forRoute | rewards.coupons.redeem |
| RouteGuard | canActivate | 19 |
| StatusTransitionPolicy | assertAllowed | Valid to Redeemed |
| TenantOpenGuard (LLD-EPIC-PLT-02) | canActivate | suspended tenant |
| TransactionHelper | run | 08 |

Sequence of the main flow:

```mermaid
sequenceDiagram
  participant S1 as Dealer staff A
  participant S2 as Dealer staff B
  participant RS as CouponRedemptionService
  participant TX as TransactionHelper
  participant CR as CouponRepository
  S1->>RS: redeem(code)
  S2->>RS: redeem(code)
  RS->>TX: run (A)
  TX->>CR: lockById (A holds the lock)
  RS->>TX: run (B waits)
  CR-->>TX: state Valid, set Redeemed, insert redemption
  TX-->>S1: commit, value to give
  TX->>CR: lockById (B gets the lock)
  CR-->>TX: state Redeemed
  TX-->>S2: AlreadyUsedException (409, date)
```

### Slice 8: Platform stores a points credit and shows its status (US-RWD01-008)

Story: Platform stores a points credit and shows its status (size Medium). Criteria served: 10, 17 (AC-SEC-RWD01-X-nn). Phase: later phase (designed now behind ports; built when the later-phase scope is released).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-RWD01-008-BE-01 | `libs/rewards/src/services/loyalty-credit.service.ts` | LoyaltyCreditService: queueCredit, statusList | 10, 17 | TBD-RWD01-13, TBD-RWD01-14 (TBD-Future) | new |
| ST-RWD01-008-BE-02 | `libs/rewards/src/services/credit-key-builder.service.ts` | CreditKeyBuilder: build | 10 | TBD-RWD01-13 (TBD-Future) | new |
| ST-RWD01-008-BE-03 | `libs/rewards/src/models/points-credit.model.ts` | PointsCreditModel: (table points_credit, extends BaseModel) | 10 | TBD-RWD01-13, TBD-RWD01-14 (TBD-Future) | new |
| ST-RWD01-008-BE-04 | `libs/rewards/src/repositories/points-credit/` | PointsCreditRepository: insertIfAbsent, findDue, markDone, markFailed, statusFor, listStatus | 10 | TBD-RWD01-13, TBD-RWD01-14 (TBD-Future) | new |
| ST-RWD01-008-BE-05 | `libs/rewards/src/ports/connector-settings-reader.port.ts` | ConnectorSettingsReaderPort: read | - | TBD-RWD01-13 (TBD-Future) | new |
| ST-RWD01-008-BE-06 | `libs/rewards/src/ports/connector-settings-reader.fakes.ts` | InMemoryConnectorSettingsReader: seed, read | - | TBD-RWD01-13 (TBD-Future) | new |
| ST-RWD01-008-BE-07 | `apps/admin-api/src/controllers/rewards/credit-status.controller.ts` | CreditStatusController: list | - | TBD-RWD01-14 (TBD-Future) | new |
| ST-RWD01-008-BE-08 | `apps/admin-api/src/dtos/rewards/credit-status-query.dto.ts` | CreditStatusQueryDto: rules (status, page) | - | TBD-RWD01-14 (TBD-Future) | new |
| ST-RWD01-008-BE-09 | `apps/admin-api/src/transformer/credit-status.transformer.ts` | CreditStatusTransformer: toBody | 17 | TBD-RWD01-14 (TBD-Future) | new |
| ST-RWD01-008-BE-10 | `libs/rewards/src/errors/duplicate-credit.exception.ts` | DuplicateCreditException: toBody | - | TBD-RWD01-13 (TBD-Future) | new |
| ST-RWD01-008-BE-11 | `migrations/20261230_create_points_credit.ts` | CreatePointsCreditMigration: up, down | 10 | TBD-RWD01-13, TBD-RWD01-14 (TBD-Future) | new |
| ST-RWD01-008-BE-12 | `tests/api/credit-queue.spec.ts` | CreditQueueSpec: assertStoredBeforeCall, assertRepeatNoSecondCredit, assertStatusHasNoPersonalData | 10, 17 | TBD-RWD01-13, TBD-RWD01-14 (TBD-Future) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| LoyaltyCreditService.queueCredit | 1 Called inside the grant transaction (slice 2). 2 CreditKeyBuilder.build(tenant, customer, tier): a fixed key per customer and tier (HmacSigner.sign over the three values). 3 PointsCreditRepository.insertIfAbsent(status pending, key): on a repeat the first credit is returned and nothing changes. 4 If the tenant has no connector (ConnectorSettingsReaderPort.read finds none) the credit stays pending and a notice for the Tenant Administrator is added with OutboxWriter.add. 5 Otherwise nothing is sent here: PointsCreditRetryService sends (slice 9). **The key is stored before any call is made.** | CreditKeyBuilder.build, PointsCreditRepository.insertIfAbsent, ConnectorSettingsReaderPort.read, OutboxWriter.add |
| LoyaltyCreditService.statusList | Return credit rows for the Tenant Administrator with status, tries and time only. **CreditStatusTransformer never carries the phone number or the full loyalty identifier; LogMasker.mask covers the log line.** | PointsCreditRepository.listStatus, LogMasker.mask |

Platform classes called by this slice (calls, not redesigned):

| Platform class | Methods | Used for criteria |
|---|---|---|
| HmacSigner | sign | credit key |
| LogMasker | mask | no personal value in a log line |
| RequirePermission | forRoute | rewards.credits.read (Tenant Administrator) |
| SortFilterWhitelist | assertFilter | status filter |
| TransactionHelper | run | queueCredit runs inside the grant transaction |

Classes of other epics that this slice calls (cited, not written here):

| Class | Owner | Stand-in until it exists | Why |
|---|---|---|---|
| Tenant connector settings (address and key name): TenantConnectorSettingsReader.read (ST-INT02-002-BE-05) | LLD-EPIC-INT-02 (written) | InMemoryConnectorSettingsReader | Settings of the loyalty connector per tenant |

### Slice 9: Pending credits are retried without crediting twice (US-RWD01-009)

Story: Platform retries a pending points credit without crediting twice (size High). Criteria served: 09, 14 (AC-SEC-RWD01-X-nn). Phase: later phase (designed now behind ports; built when the later-phase scope is released).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-RWD01-009-BE-01 | `libs/rewards/src/services/points-credit-retry.service.ts` | PointsCreditRetryService: runDue, sendOne, applyResult | 09, 14 | TBD-RWD01-15 (TBD-Future) | new |
| ST-RWD01-009-BE-02 | `apps/background-worker/src/jobs/points-credit.job.ts` | PointsCreditJob: run | 09 | TBD-RWD01-15 (TBD-Future) | new |
| ST-RWD01-009-BE-03 | `config/loyalty-settings.ts` | LoyaltySettings: maxTries (5), callTimeout | 14 | TBD-RWD01-15 (TBD-Future) | new |
| ST-RWD01-009-BE-04 | `tests/api/points-credit-repeat.spec.ts` | PointsCreditRepeatSpec: assertSentTwiceCreditedOnce, assertTimeoutKeepsPending, assertLimitMarksFailed | 09, 14 | TBD-RWD01-15 (TBD-Future) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| PointsCreditJob.run | Registered with SchedulerJobs.register (every minute) and started as a short task by the scheduler; calls PointsCreditRetryService.runDue and ends. The job holds the credit key; it never creates one. | SchedulerJobs.register (LLD-EPIC-PLT-02), PointsCreditRetryService.runDue |
| PointsCreditRetryService.runDue | 1 PointsCreditRepository.findDue(now): pending credits whose next try time has come. 2 For each, sendOne. 3 A done credit is never selected again. 4 Per credit errors are caught so one failure does not stop the run; the run can be repeated and resumed. | PointsCreditRepository.findDue, PointsCreditRetryService.sendOne |
| PointsCreditRetryService.sendOne | **1 LoyaltyPort.credit(request with the stored key) through OutsideCallClient (time limit from LoyaltySettings; growing waits by RetryPolicy.nextDelay; CircuitBreaker.allow), so a slow or down loyalty system never blocks the platform.** 2 Applied: markDone. 3 Timeout: count the try, next try time = RetryPolicy.nextDelay. 4 After LoyaltySettings.maxTries: markFailed, notice to the Tenant Administrator, RewardAuditRecorder.record. 5 **The same key on every try: the loyalty side, the stored status and the unique key make a second credit harmless.** | LoyaltyPort.credit (slice 10), RetryPolicy.canRetry, RetryPolicy.nextDelay, PointsCreditRepository, RewardAuditRecorder.record |

Platform classes called by this slice (calls, not redesigned):

| Platform class | Methods | Used for criteria |
|---|---|---|
| CircuitBreaker | allow | 14; breaker per target |
| OutsideCallClient | call | 14; every call to the loyalty system |
| RetryPolicy | canRetry, nextDelay | 09, 14; growing waits |
| SchedulerJobs (LLD-EPIC-PLT-02) | register | timed job |
| TransactionHelper | run | result and status together |

### Slice 10: Loyalty connector port with a first adapter and a signed callback (US-RWD01-010)

Story: Loyalty connector port with a first adapter and a signed callback (size High). Criteria served: 15, 16 (AC-SEC-RWD01-X-nn). Phase: later phase (designed now behind ports; built when the later-phase scope is released).

How the platform reaches the loyalty programme (service or file) is open (Q-005, P-3 of the epic); the platform side is one port. The conversation chat is not involved.

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-RWD01-010-BE-01 | `libs/loyalty/src/ports/loyalty.port.ts` | LoyaltyPort: credit, statusOf | - | TBD-RWD01-16 (TBD-Future) | new |
| ST-RWD01-010-BE-02 | `libs/loyalty/src/adapters/http-loyalty.adapter.ts` | HttpLoyaltyAdapter: credit, statusOf | 15 | TBD-RWD01-16 (TBD-Future) | new |
| ST-RWD01-010-BE-03 | `libs/loyalty/src/services/loyalty-adapter-factory.service.ts` | LoyaltyAdapterFactory: forTenant | 15 | TBD-RWD01-16 (TBD-Future) | new |
| ST-RWD01-010-BE-04 | `libs/loyalty/src/services/loyalty-target-resolver.service.ts` | LoyaltyTargetResolver: targetFor | 15 | TBD-RWD01-16 (TBD-Future) | new |
| ST-RWD01-010-BE-05 | `libs/loyalty/src/ports/loyalty.fakes.ts` | InMemoryLoyalty: credit, statusOf, failNext, answerLate | - | TBD-RWD01-16 (TBD-Future) | new |
| ST-RWD01-010-BE-06 | `libs/loyalty/src/errors/connector-not-configured.exception.ts` | ConnectorNotConfiguredException: toBody | - | TBD-RWD01-16 (TBD-Future) | new |
| ST-RWD01-010-BE-07 | `apps/public-api/src/controllers/rewards/credit-callback.controller.ts` | CreditCallbackController: receive | 16 | TBD-RWD01-16 (TBD-Future) | new |
| ST-RWD01-010-BE-08 | `apps/public-api/src/dtos/rewards/credit-callback.dto.ts` | CreditCallbackDto: rules (key, status, timestamp) | 16 | TBD-RWD01-16 (TBD-Future) | new |
| ST-RWD01-010-BE-09 | `libs/rewards/src/services/credit-callback.service.ts` | CreditCallbackService: accept | 16 | TBD-RWD01-16 (TBD-Future) | new |
| ST-RWD01-010-BE-10 | `config/public-routes.ts` | PublicRoutes: (one line added: POST /api/public/v1/rewards/credits/callback, signed) | 16 | TBD-RWD01-16 (TBD-Future) | extend |
| ST-RWD01-010-BE-11 | `config/outside-addresses.ts` | OutsideAddresses: (loyalty target name per tenant, set by the Tenant Administrator or the platform provider only) | 15 | TBD-RWD01-16 (TBD-Future) | extend |
| ST-RWD01-010-BE-12 | `tests/api/loyalty-callback.spec.ts` | LoyaltyCallbackSpec: assertUnsignedRefused, assertOldRefused, assertReplayRefused, assertUserAddressNeverFetched | 15, 16 | TBD-RWD01-16 (TBD-Future) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| LoyaltyAdapterFactory.forTenant | Choose the adapter by the tenant's connector setting (rule T3); no connector: ConnectorNotConfiguredException, the credit stays pending. {blue}The adapter follows the connector framework of the integrations epic (FR-052) once it exists; until then this factory is the registry.{/blue} | ConnectorSettingsReaderPort.read |
| LoyaltyTargetResolver.targetFor | **Return the target name for the tenant from the configured settings only; OutsideCallClient.call receives the target name, never an address typed by a user; AddressAllowList.assertAllowed checks the configured address; the key comes from KeyServicePort.getKey (per tenant, never in code, answers or logs).** | AddressAllowList.assertAllowed, KeyServicePort.getKey, OutsideCallClient.call |
| CreditCallbackController.receive | 1 Route is public but carries SignatureGuard: **signature, timestamp and replay record are checked before the body is read (SignatureGuard, ReplayGuard.checkAndRemember); unsigned, old or repeated calls are refused (BadSignatureException, 401, nothing changes).** 2 The tenant comes from the key id of the signature (TenantResolverPort.resolveFromKeyId), not from the body. 3 CreditCallbackService.accept finds the credit by key and marks it done or failed. 4 Never log the key, the identifier or the signature. | SignatureGuard.canActivate, ReplayGuard.checkAndRemember, SignatureVerifier.verify, TenantResolverPort.resolveFromKeyId (LLD-EPIC-PLT-02), CreditCallbackService.accept |

Platform classes called by this slice (calls, not redesigned):

| Platform class | Methods | Used for criteria |
|---|---|---|
| AddressAllowList | assertAllowed | 15; configured address only |
| KeyServicePort | getKey | 15; signing and call keys per tenant |
| MaskedLogger | log | no key, identifier or signature in a line |
| OutsideCallClient | call | 15; all calls to the loyalty system |
| ReplayGuard | checkAndRemember | 16 |
| SignatureGuard | canActivate | 16; on the callback route |
| SignatureVerifier | verify | 16 |
| TenantResolverPort (LLD-EPIC-PLT-02) | resolveFromKeyId | 16; tenant of a public callback |

Classes of other epics that this slice calls (cited, not written here):

| Class | Owner | Stand-in until it exists | Why |
|---|---|---|---|
| ConnectorFactory.forTenant (ST-INT02-001-BE-06), TenantConnectorSettingsReader.read (ST-INT02-002-BE-05) (libs/integrations) | LLD-EPIC-INT-02 (written, slices 1 and 2) | LoyaltyAdapterFactory used directly | Loyalty is a connector kind; the factory registers with the connector framework (FR-052) |
| apps/public-api app and its start-up | LLD-EPIC-INT-01 (written; the app is added later) | The controller is mounted in a test module | The public API app is created by the integrations epic |

### Slice 11: Reward events are written to the audit log (US-RWD01-011)

Story: Reward events are written to the audit log (size Low). Criteria served: 18 (AC-SEC-RWD01-X-nn). Phase: later phase (designed now behind ports; built when the later-phase scope is released).

Reuse, do not rebuild: this slice only adds the event names and the masking of this epic to the shared writer.

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-RWD01-011-BE-01 | `libs/rewards/src/services/reward-audit-recorder.service.ts` | RewardAuditRecorder: record | 18 | none | new |
| ST-RWD01-011-BE-02 | `libs/rewards/src/constants/reward-audit-events.ts` | RewardAuditEvents: names | 18 | none | new |
| ST-RWD01-011-BE-03 | `tests/api/reward-audit.spec.ts` | RewardAuditSpec: assertEveryEventWritten, assertCodeAndIdentifierMasked | 18 | none | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| RewardAuditRecorder.record | 1 Check the event name is in RewardAuditEvents.names (tier created or changed, tier granted, coupon defined or changed, coupon issued, redeemed or refused, points credit sent, retried, done or failed). 2 Mask the coupon code (CouponCodeMasker.mask) and the loyalty identifier (LogMasker.mask). **3 AuditWriter.record in the caller's transaction: the entry is part of the action, and a failed entry rolls the action back (AuditWriteFailedException); the chain keeps past entries from being changed unnoticed.** | AuditWriter.record, LogMasker.mask, CouponCodeMasker.mask |

Platform classes called by this slice (calls, not redesigned):

| Platform class | Methods | Used for criteria |
|---|---|---|
| AuditChainVerifier | verify | 18; past entries cannot be changed unnoticed |
| AuditContextBuilder | fromRequest | who, tenant, dealer, time |
| AuditWriter | record | 18 |

### Slice 12: Rewards access-control and isolation test pack (US-RWD01-012)

Story: Rewards access-control and isolation test pack (size -). Criteria served: 01, 02, 03, 04, 19, 20 (AC-SEC-RWD01-X-nn). Phase: later phase (designed now behind ports; built when the later-phase scope is released).

Test-pack story: no build hours. It proves the shared controls for this epic and does not test them again in general.

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-RWD01-012-BE-01 | `tests/rbac/rewards-restricted-actions.ts` | RewardsRestrictedActions: list (route, roles allowed, roles refused) | 01, 02, 03, 04, 19, 20 | none | new |
| ST-RWD01-012-BE-02 | `tests/rbac/rewards-rbac.spec.ts` | RewardsRbacSpec: runMatrix, crossTenant, crossDealer, crossCustomer, suspendedTenant | 01, 02, 03, 04, 19, 20 | none | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| RewardsRbacSpec.runMatrix | Build the matrix of routes by roles from RewardsRestrictedActions (Tenant Administrator, Dealer Administrator, Dealer Staff, Customer, platform operator, no role); RbacMatrix.forEachRestrictedAction calls each cell as every other role and expects the standard refusal. | RbacMatrix.forEachRestrictedAction |
| RewardsRbacSpec.crossTenant | TenancyProbe.crossTenantRead and crossTenantWrite for tier, definition, coupon, redemption and credit; the cross-dealer and cross-customer id cases; a suspended tenant (needs TenantOpenGuard). | TenancyProbe.crossTenantRead, TenancyProbe.crossTenantWrite |

Platform classes called by this slice (calls, not redesigned):

| Platform class | Methods | Used for criteria |
|---|---|---|
| RbacMatrix | forEachRestrictedAction | matrix of routes by roles |
| RouteInventory | assertGuardedOrPublic | every route of the epic is guarded or public |
| TenancyProbe | crossTenantRead, crossTenantWrite | cross-tenant reads |

## 7. Contract ownership

| Contract | Owner story | Use in this epic |
|---|---|---|
| TBD-RWD01-01, 02 tiers (GET, PUT) | US-RWD01-001 | RewardTierController (slice 1) |
| TBD-RWD01-03 stage.completed to grant (internal) | US-RWD01-002 | StageCompletedProcessor, RewardTierGrantService (slice 2) |
| TBD-RWD01-04 to 07 coupon definitions (GET, POST, PATCH, deactivate) | US-RWD01-003 | CouponDefinitionController (slice 3) |
| TBD-RWD01-08 tier.granted to issue (internal) | US-RWD01-004 | CouponIssueService (slice 4) |
| TBD-RWD01-09, 10 customer rewards and coupons | US-RWD01-005 | CustomerRewardsController (slice 5) |
| TBD-RWD01-11 coupon check | US-RWD01-006 | CouponCheckController (slice 6) |
| TBD-RWD01-12 coupon redeem | US-RWD01-007 | CouponRedeemController (slice 7) |
| TBD-RWD01-13 credit request (internal), 14 credit status | US-RWD01-008 | LoyaltyCreditService, CreditStatusController (slice 8) |
| TBD-RWD01-15 points credit job (internal) | US-RWD01-009 | PointsCreditJob (slice 9) |
| TBD-RWD01-16 signed credit callback (public) | US-RWD01-010 | CreditCallbackController (slice 10) |
| Standard error body, Idempotency-Key header | Contract files, LLD-EPIC-PLT-01 | Used as they are; error codes other than VALIDATION_FAILED are suggested names |

## 7a. Security controls (OWASP control table)

One row per control, grouped under A01 to A10. All 20 security criteria of the epic are here, each once (a criterion used by several stories is placed in the first story that owns it; the others serve it in their own slice). A05 and A06 do not apply and are shown as N/A with the reason. Every control is `Reuse` of the platform classes; nothing new is added to the platform.

| Code | Control (plain words) | Story or contract | Class.method | Sub-task | Epic criterion | Reuse or new |
|---|---|---|---|---|---|---|
| A01 | It is refused and a security-log entry is written | US-RWD01-001 | RewardTierController.save | ST-RWD01-001-BE-01 | AC-SEC-RWD01-X-01 | Reuse RequirePermission, RouteGuard, AuditWriter (LLD-EPIC-PLT-01) |
| A01 | The record is not returned or changed | US-RWD01-001 | RewardTierRepository.find | ST-RWD01-001-BE-06 | AC-SEC-RWD01-X-02 | Reuse BaseModel, TenantContext (LLD-EPIC-PLT-01) |
| A01 | It is refused; staff can only check and redeem | US-RWD01-003 | CouponDefinitionService.change | ST-RWD01-003-BE-06 | AC-SEC-RWD01-X-03 | Reuse RequirePermission, BaseModel, RouteGuard (LLD-EPIC-PLT-01) |
| A01 | They cannot read or present another customer's coupon | US-RWD01-005 | CouponQueryService.ownCoupons | ST-RWD01-005-BE-04 | AC-SEC-RWD01-X-04 | Reuse RouteGuard, BaseModel (LLD-EPIC-PLT-01) |
| A01 | The new rights apply and a deactivated staff member cannot redeem | US-RWD01-007 | CouponRedeemController.redeem | ST-RWD01-007-BE-01 | AC-SEC-RWD01-X-19 | Reuse RouteGuard, PermissionResolver (LLD-EPIC-PLT-01) |
| A01 | The call is refused with the standard message and nothing is changed | US-RWD01-006 | CouponCheckService.check | ST-RWD01-006-BE-04 | AC-SEC-RWD01-X-20 | Reuse TenantOpenGuard (LLD-EPIC-PLT-02); SessionEnd (LLD-EPIC-PLT-01) |
| A02 | It carries no phone number, loyalty identifier or full code beyond what the actor needs; a code in a log is masked | US-RWD01-006 | CouponCodeMasker.mask | ST-RWD01-006-BE-08 | AC-SEC-RWD01-X-17 | Reuse LogMasker, MaskedLogger, ResponseMapper (LLD-EPIC-PLT-01) |
| A03 | It is refused or stored as plain text | US-RWD01-001 | SaveRewardTierDto.rules | ST-RWD01-001-BE-02 | AC-SEC-RWD01-X-12 | Reuse StrictValidationPipe (LLD-EPIC-PLT-01) |
| A03 | It is refused | US-RWD01-003 | CouponDefinitionLists.names | ST-RWD01-003-BE-09 | AC-SEC-RWD01-X-13 | Reuse SortFilterWhitelist (LLD-EPIC-PLT-01) |
| A04 | The coupon is refused and not treated as valid (safe on error) | US-RWD01-006 | CouponCheckService.check | ST-RWD01-006-BE-04 | AC-SEC-RWD01-X-06 | Reuse FailClosedRunner (LLD-EPIC-PLT-01) |
| A04 | The coupon is locked so that only one succeeds; the loser is refused as already used | US-RWD01-007 | CouponRedemptionService.redeem | ST-RWD01-007-BE-04 | AC-SEC-RWD01-X-08 | Reuse TransactionHelper, IdempotencyInterceptor (LLD-EPIC-PLT-01) |
| A04 | No second credit is applied; the stored credit key makes the repeat harmless | US-RWD01-009 | PointsCreditRetryService.sendOne | ST-RWD01-009-BE-01 | AC-SEC-RWD01-X-09 | Reuse RetryPolicy (LLD-EPIC-PLT-01) |
| A04 | None of them is kept; a tier is never granted without its coupon or credit request | US-RWD01-002 | RewardTierGrantService.grant | ST-RWD01-002-BE-01 | AC-SEC-RWD01-X-10 | Reuse TransactionHelper, IdempotencyInterceptor (LLD-EPIC-PLT-01) |
| A04 | It is refused | US-RWD01-005 | CouponStatePolicy.assertMove | ST-RWD01-005-BE-05 | AC-SEC-RWD01-X-11 | Reuse StatusTransitionPolicy (LLD-EPIC-PLT-01) |
| A05 | Settings and defaults | none | N/A | none | none | Not applicable: no new setting, header or error detail is introduced; headers, the standard error body and the production settings come from the platform (LLD-EPIC-PLT-01 slices 3, 11 and 14) |
| A06 | Libraries and their versions | none | N/A | none | none | Not applicable: no library is added by this epic; coupon signing and random values use the platform classes and the dependency rules of LLD-EPIC-PLT-01 slice 15 |
| A07 | Further checks are limited with a clear message and a security-log entry is written | US-RWD01-006 | FailedCheckLimiter.assertWithin | ST-RWD01-006-BE-06 | AC-SEC-RWD01-X-07 | Reuse RateLimiter, SecurityEventEmitter (LLD-EPIC-PLT-01) |
| A08 | It cannot be guessed or forged: a code with a changed character, a changed value or another tenant's signature fails the signature check | US-RWD01-004 | CouponCodeSigner.verify | ST-RWD01-004-BE-02 | AC-SEC-RWD01-X-05 | Reuse HmacSigner, SecureRandom, KeyServicePort (LLD-EPIC-PLT-01) |
| A08 | It is refused | US-RWD01-010 | CreditCallbackController.receive | ST-RWD01-010-BE-07 | AC-SEC-RWD01-X-16 | Reuse SignatureGuard, ReplayGuard, SignatureVerifier (LLD-EPIC-PLT-01); TenantResolverPort (LLD-EPIC-PLT-02) |
| A09 | The audit log records it; a past entry cannot be changed or removed unnoticed | US-RWD01-011 | RewardAuditRecorder.record | ST-RWD01-011-BE-01 | AC-SEC-RWD01-X-18 | Reuse AuditWriter, AuditChainVerifier (LLD-EPIC-PLT-01) |
| A10 | It times out, retries wait longer each time, and the platform stays available | US-RWD01-009 | PointsCreditRetryService.runDue | ST-RWD01-009-BE-01 | AC-SEC-RWD01-X-14 | Reuse OutsideCallClient, RetryPolicy, CircuitBreaker (LLD-EPIC-PLT-01) |
| A10 | Only the address the Tenant Administrator or the platform provider configured is used and a user-typed address is never fetched; the keys are held outside the code and never appear in responses or logs | US-RWD01-010 | LoyaltyTargetResolver.targetFor | ST-RWD01-010-BE-04 | AC-SEC-RWD01-X-15 | Reuse OutsideCallClient, AddressAllowList, KeyServicePort (LLD-EPIC-PLT-01) |

The Class.method of a row is the class of this epic that calls the platform class; the platform classes are listed in section 3.4 and in the 'Platform classes called' table of each slice. Criteria used by more than one story: 01 and 02 (stories 1, 3, 12), 03 (3, 6, 12), 04 (5, 12), 10 (2, 8), 11 (5, 7), 12 and 13 (3 and 1 or 5), 17 (6, 8), 19 and 20 (7, 6, 12).

## 8. Integration and Dependencies

### 8.1 What this epic needs from others

| Need | Status | Where used | How reached | Stand-in until it exists |
|---|---|---|---|---|
| Stage completion and the stage.completed event | LLD-EPIC-CUS-03 written (StageCompletionService.complete, ST-CUS03-006-BE-04; it writes an audit entry, no event); the event stays TBD-Future (to agree with its owner) | Slice 2 | `StageProgressReaderPort` and an outbox entry written by the programme epic | `InMemoryStageProgressReader`; the test writes the event |
| Assessment pass result | LLD-EPIC-CUS-06 written (ResultService.read, ST-CUS06-006-BE-03; PassMarkPolicy.isPassed, ST-CUS06-007-BE-14) | Slice 2 | same port | same stand-in |
| Programme settings field 'dealers may define coupons' | LLD-EPIC-TEN-01 written (ProgrammeSettingsService.read, ST-TEN01-003-BE-08) but the field is not in it yet (P-2) | Slice 3 | `ProgrammeSettingsReaderPort` | `InMemoryProgrammeSettingsReader` (off) |
| Loyalty programme access | External, awaited (Q-005) | Slices 9, 10 | `LoyaltyPort` | `InMemoryLoyalty` |
| Connector framework and tenant connector settings (FR-052) | Written in LLD-EPIC-INT-02 | Slices 8, 10 | `ConnectorSettingsReaderPort` over `TenantConnectorSettingsReader.read`; `LoyaltyAdapterFactory` registers as a connector kind | `InMemoryConnectorSettingsReader`; factory used directly |
| Public API app | Written in LLD-EPIC-INT-01; app added later | Slice 10 | controller in `apps/public-api` | test module |
| Customer session, staff roles and dealer link | LLD-EPIC-CUS-01 (CustomerSessionService.start, ST-CUS01-005-BE-05), LLD-EPIC-STF-01 (StaffRolePermissionReader.read, ST-STF01-009-BE-02), LLD-EPIC-TEN-02 (DealerTokenService.verify, ST-TEN02-004-BE-01; DealerScopeFilter.apply, ST-TEN02-006-BE-01), all written | Slices 5, 6, 7 | RouteGuard and PermissionResolver of PLT-01 | InMemoryRolePermissionReader (PLT-01) |
| Tenant guard, tenant resolver, scheduler, outbox | Confirmed in LLD-EPIC-PLT-02 and LLD-EPIC-PLT-01 | Slices 2, 6, 7, 9, 10 | Section 3.4 | none needed |

### 8.2 What other epics need from this one

The dealer console epic (EPIC-DLR-01) reads coupons and redemptions for its dealer coupon report and export. **`CouponRepository.listForDealer` and `RedemptionRepository.findByCoupon`** are the read side; DLR-01 reaches them through its own port `DealerCouponSourcePort` (stand-in `InMemoryDealerCouponSource`). {blue}The method `listForDealer` is added to `CouponRepository` by slice 4 of this epic; decision for the owner (P-5).{/blue}

### 8.3 Risks

| Risk | Effect | Answer |
|---|---|---|
| The dealer filter of PLT-01 is described as a unit filter | Dealer coupon routes may not be filtered as intended | Point P-4: confirm unit means dealer, or add a dealer condition to `BaseModel.forTenant` |
| Limit reached with a grant already made | Customer has a tier and no coupon | Shortfall record and notice (point P-6) |
| Loyalty programme cannot call back | Status only by retry | The retry reads the status through `statusOf`; callback is optional |
| A tenant coupon is redeemable at any dealer | Business rule not decided (Q-002) | Scope policy is one class; changing it changes one file |

## 9. Build order

By dependency, not by story number (sprint allocation comes at sprint planning).

| Step | What | Slices | Needs |
|---|---|---|---|
| 1 | Migrations, models, repositories of tiers and definitions; tier and definition services and controllers | 1, 3 | PLT-01 guards, filter, pipe |
| 2 | Audit recorder, masker, sensitive field names | 11, 6 (masker) | PLT-01 slices 11, 12 |
| 3 | Coupon signer, coupon, issue | 4 | step 1; key service |
| 4 | Grant with stage port and stand-in | 2 | steps 1 and 3; PLT-01 outbox |
| 5 | Customer read, check, redeem | 5, 6, 7 | step 3 |
| 6 | Credit store and status; loyalty port, fake and adapter | 8, 10 (port) | step 4; PLT-01 outside-call client |
| 7 | Retry job; callback | 9, 10 (callback) | step 6; PLT-02 scheduler, resolver |
| 8 | Access and isolation pack | 12 | all routes exist |

## 10. Test plan summary

Counted from the stories: 12 stories, 86 acceptance criteria (20 security criteria). The security tests (S) come one per criterion from section 7a; the test pack of slice 12 is the evidence of the guard criteria.

| Type | Tool | Count | Where the result goes |
|---|---|---|---|
| Unit (J) | Vitest, `*.spec.ts` beside the class | 97 files (one per class with logic) | test results folder of the module |
| API (P) | Vitest with supertest, `backend/tests/api` | 13 routes of the 16 contracts (3 are internal hand-offs and a job, tested through the service); one spec per slice | same |
| Contract (C) | contract test of the API rules | 0 now (no contract file); 13 when the contract round adds the operations | same |
| Security (S) | tests of section 7a, `tests/rbac`, `tests/tenancy` | 20 (one per criterion) | same |
| End-to-end (E) | Playwright | 0 here (no screen); the check and redeem journey runs against the API | - |
| UX | none | 0 (no screen) | - |
| Workflow (WF-) and integration (IT-) journeys | owning epics | WF: earn a tier, receive a coupon, redeem it (slices 2, 4, 5, 7); IT: points credit with a lost answer (slices 8, 9, 10) | - |

The dedicated OWASP (O), negative-case (N) and performance (F) suites are listed by name once their skills exist: {blue}O: the 20 criteria; N: one per refusal row of the steps tables; F: two redemptions at the same moment{/blue}.

## 11. Open points

{blue}Each point has a suggested answer; none is confirmed.{/blue}

| # | Point | Suggested answer |
|---|---|---|
| P-1 | Contract file has no rewards operations | Extend `docs/openapi` in the next contract round (as the epic says); the controllers keep the TBD ids until then |
| P-2 | `libs/loyalty` is not in the layer list of rule B3; the setting 'dealers may define coupons' is not in the settings contract | Add `loyalty` to the technical layer in structure v0.7; add the setting to API-SET-03 and 04 |
| P-3 | Where a tenant coupon can be redeemed (Q-002); how the programme is reached (Q-005) | Any dealer of the tenant until decided; one port, adapters added later |
| P-4 | PLT-01 filters by tenant and unit; is the unit the dealer? | Yes for dealer users; `BaseModel` declares which column is the unit of a model (`dealer_id`). Owner of PLT-01 confirms |
| P-5 | Dealer coupon report needs a read method on `CouponRepository` | Add `listForDealer`; DLR-01 uses it through its own port |
| P-6 | Coupon limit reached when the grant is made | Keep the grant, record a shortfall, tell the administrator (as the story says); owner confirms |
| P-7 | Wording of 'on its way' and any notice by message | API returns the status only; wording belongs to the screens |
| P-8 | Name match at the counter (customer name only) | No stronger match is built |
| P-9 | Reward type other | A tenant-written description and no automatic value |

## 12. Version history

| Version | Date | Change |
|---|---|---|
| 0.1 | 29 Dec 2026 | First draft (pass 1) |
| 0.1 rev. S20.1 | 29 Dec 2026 | Section 3a "Libraries from the HLD" and database items added |
