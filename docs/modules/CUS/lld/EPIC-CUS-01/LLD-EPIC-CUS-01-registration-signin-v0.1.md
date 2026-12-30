# LLD · EPIC-CUS-01 Welcome, registration, consent and code sign-in

**Version 0.1** · 29 Dec 2026 · Draft for review · Pass 1 (design only; pseudo-code comes after acceptance)  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose, scope, status

This is the Low-Level Design of **EPIC-CUS-01**. It designs the four customer screens (welcome, registration, consent, enter the code), the seven operations behind them (entry from the dealer QR code, consent notice and withdrawal, register, request a code, check the code and start the session, save the language), and the text message send job. It also **owns the customer sign-in and session classes** that EPIC-CUS-02 and the other customer epics call. They are written once here and listed in the table **Customer sign-in classes (reuse register)** in section 3. Every security control that the platform already gives (guards, validation, idempotency, rate limit, audit, session cookie, session end, no-store, masking) is **reused** from LLD-EPIC-PLT-01 and only named here; this LLD does not redesign it.

| Item | Value |
|---|---|
| Stories | 11 (US-CUS01-001 to 011): 6 back end, 4 front end, 1 integration |
| Epic criteria | 31 security criteria (AC-SEC-CUS-...), all placed in section 7a and in a slice |
| Contracts owned | API-AUTH-01 (POST); API-AUTH-02 (POST); API-AUTH-03 (POST); API-AUTH-07 (POST); API-AUTH-08 (GET); API-AUTH-09 (GET); API-AUTH-10 (PATCH) |
| Screens | CUS-01 Welcome (Hindi, kiosk), CUS-02 Registration (already registered, text message failed), CUS-03 Consent (Hindi, full text failed), CUS-04 Enter the code (expired, too many wrong codes); 12 HF states |
| Sources read | The epic and its stories; the HF pages of CUS-01 to CUS-04; the Security Baseline LLD (LLD-EPIC-PLT-01, the reuse register); the project structure v0.6; the back-end and front-end scaffold; the HLD; the contract files in docs/openapi; the stories of the neighbouring epics (TEN-02, INT-02, CUS-02, CUS-03, CUS-07) for contract owners |
| Status | Draft v0.1 for review |

**Documents that do not exist yet.** There is **no coding and documentation standard** and **no foundation data model** in this project (those pipeline steps were deferred). So: (1) the limits are taken from the skill, **250 lines per class and 30 lines per method**; (2) the trace tags and class block rules are those of the skill; (3) the tables this epic needs are listed in section 5, marked {blue}Suggested - to confirm{/blue}, and move into the foundation data model when that step is done.

**Paths.** Back-end paths start at `source-code/backend`, front-end paths at `source-code/frontend`, build and infrastructure files at `source-code/` (their final place is fixed by the later step create-ci-cd), and `docs/` at the repository root. A repository is listed by its `contract.ts`; its `database.ts` and `index.ts` (rule B5) come with the same sub-task. A migration is listed as a class named `<Name>Migration` so that it has an ID.

## 2. Approach in plain words

- **Reuse first.** The back end and front end are empty scaffolds (each library has only `index.ts` and `module.ts`; the front end has `proxy.ts` and empty `lib` and `components/shared`). Every security class comes from LLD-EPIC-PLT-01; this epic writes only what is specific to its seven operations.
- **Thin controllers, small services.** One controller per operation group in `controllers/identity/`, one DTO per operation, one transformer per response (so no secret leaves the server), one service per job. The code check is split from the code request so that no class passes 250 lines.
- **The tenant comes from a signed value, never from the customer.** Before sign-in the tenant is fixed by the signed dealer token (entry, register) or by the signed registration handle (request code, check code). `PublicTenantResolver` does this. The three methods of the platform foundation's `TenantResolverPort` (host name, tenant code, key id; LLD-EPIC-PLT-02) do not cover these two signed values, so the platform interceptor picks the resolver from a `tenantFrom` field of `PublicRoutes` (open point P-7).
- **One answer for every state.** A number that is new, known or unknown gets the same answer and the same wait; the only place that says more is the screen's own state `alreadyRegistered` (open point P-2 of the stories).
- **Assume, never block.** The dealer QR token (TEN-02), kiosk registry (TEN-02), tenant settings (TEN-01), text message connector (INT-02) are reached through ports with stand-ins (section 3.4). Nothing here waits for them.
- **All numbers from configuration.** Code length, life, tries, wait and hourly limit are read from `OneTimeCodeConfig` (typed, one place); idle and notice times come from the tenant settings through `TenantSettingsPort` (read by EPIC-CUS-02).
- **No personal data in the clear.** Name and mobile number are encrypted; the number is found through a keyed hash; the code is stored only as a keyed hash; none of them appears in a log line, error body or audit entry (the audit entry holds the masked number).
- **Wording.** This is the secure coding baseline; nothing here claims a standard or certificate.

## 3. Reuse and change register

### 3.1 What exists in the source today

| Item | What is there | Action | Why |
|---|---|---|---|
| backend/libs/identity (src/index.ts, src/module.ts) | Empty export and empty module | Keep, extend | Home of every class in slices 1 to 6 (rule B2 folders: services models repositories errors ports policies enums interfaces) |
| backend/libs/messaging, libs/infrastructure, libs/learning | Same empty shape | Keep, extend | `messaging`: send job and text message port (slice 11); `infrastructure`: `FieldCipher` (slice 3) |
| backend/apps/customer-api (main.ts, module.ts, folders with .gitkeep) | Empty app; folders `controllers dtos guards interceptors services transformer` | Keep, extend | Controllers go to `controllers/identity/` (rule B15), DTOs to `dtos/identity/`, transformers to `transformer/` |
| backend/apps/background-worker | `main.ts`, `module.ts`, `services/.gitkeep` | Keep (no change in this epic) | `OutboxProcessor` of LLD-EPIC-PLT-01 runs the send job; this epic only registers a handler |
| backend/config/ | Only `.gitkeep`; `public-routes.ts`, `security.ts`, `env.ts` come from LLD-EPIC-PLT-01 | Extend | New `one-time-code.ts`; five lines added to `public-routes.ts` |
| backend/migrations/, seeds/, tests/ | Only `.gitkeep` | Extend | Three migrations, one seed, the sign-in journey test, the tenancy probe list |
| backend/src (sample Nest app) | Generator sample | Keep for now, outside this epic | Removed when `customer-api` becomes the first running app (noted in LLD-EPIC-PLT-01) |
| frontend/src/app/page.tsx | Generator sample page | Replace | Becomes `app/(public)/page.tsx` (welcome), a thin route (rule F1) |
| frontend/src/app/layout.tsx, globals.css | Generator layout | Extend | Providers (tenant look, data loading) are added; no tenant name in the code (F19) |
| frontend/src/features/auth | Empty feature folder | Extend | WelcomePage, RegisterPage, ConsentPage, CodePage and their hooks, services, schemas (structure v0.6, section 4.1) |
| frontend/src/components/layout, shared, ui | Empty folders | Extend | `CustomerShell`, `CustomerHeader`, `LanguageSwitch` (layout); `AssistantGreeting` (shared); `FormField`, `AlertBanner`, `ActionBar` (ui) |
| frontend/src/lib, store, providers, constants/addressMap.ts, resources | Empty or stub | Extend | `api-client.ts`, `idempotency-key.ts`, `use-text.ts`; `language.store.ts`, `session.store.ts`; `TenantProvider`; routes; English and Hindi text |
| frontend/src/proxy.ts | Two lines (LLD-EPIC-PLT-01 extends it) | Keep (no change here) | Header set and origin check are not this epic's |

### 3.2 Platform and domain

Every back-end item of this epic is **domain** code in `libs/identity` (customers, codes, sessions, consent) with two technical parts: the send job and text message port in `libs/messaging`, and `FieldCipher` in `libs/infrastructure`. The platform controls are **reused**, not copied. Items that the platform does not give are marked New in section 7a: `FieldCipher` (field encryption; {blue}suggested to add to the platform because staff and dealer data need it too{/blue}), `NoticeTextCleaner`, `OneTimeCodeConfig`, and four front-end helpers.

### 3.3 Story hint and class name

The stories name classes and folders in their hints. Where this LLD uses another name or place, the table says why. Nothing else changes.

| Story hint | Class in this LLD | Reason |
|---|---|---|
| EntryResolver (libs/identity; apps/customer-api auth module) | EntryResolver in `libs/identity/src/services`; controller `EntryController` in `controllers/identity` | Structure v0.6 groups controllers by module (B15); the app has no 'auth module' folder |
| ForbiddenRecordException (story 002) | AccessDeniedException of LLD-EPIC-PLT-01 | The platform class is made for a record-level refusal; no second class |
| RateLimitedException (stories 001, 003) | RateLimitedException of LLD-EPIC-PLT-01 | Reuse |
| OneTimeCodeService and CustomerSessionService (story 005) | `CodeVerificationService` (check) and `CustomerSessionService` (start, end); `OneTimeCodeService` keeps the request | Split so that no class passes 250 lines; the platform `SessionService.issue` does the issue |
| code-sender.port.ts in `libs/identity/ports` (structure v0.6, section 4.1) | The outbox: `OutboxWriter.add` and `SmsSendJob` | A port in identity implemented by messaging would make `messaging` import `identity` (layer rule B3); the outbox gives the same separation |
| SmsSendJob (libs/messaging) | SmsSendJob, TextMessagePort, SmsTemplate in `libs/messaging` | As the story says; the port is the stand-in for the connector of EPIC-INT-02 |
| CustomerSessionService, profile update (story 006) | `CustomerProfileService.saveLanguage` | A profile change is not a session change |
| features/auth `auth.service.ts` (structure v0.6) | Five files: `entry.service.ts`, `registration.service.ts`, `consent.service.ts`, `sign-in.service.ts`, `profile.service.ts` | One file per contract owner so that each story owns its file |
| Customer sign-in tables (stories: registration, consent_record, one_time_code, customer, session) | Same names; `session` is the table of LLD-EPIC-PLT-01 | No second session table |
| dealer token check and kiosk registration (libs/network of EPIC-TEN-02) | Ports `DealerTokenPort` and `KioskRegistrationPort` in `libs/identity/ports` | `libs/network` is not in the structure; identity must not import a later library (B3); the owner implements the port |

### 3.4 Classes cited from other epics

Each row is written once, in the owner epic's LLD. This epic only calls it, through the stand-in port named in the last column. {blue}All owner LLDs are now written; the owner rows below are cited by LLD and sub-task id. Where a stand-in is named it is kept only as a test double.{/blue}

| Class or contract | Owner LLD | How this epic uses it | Port and stand-in until it exists |
|---|---|---|---|
| DealerTokenService.verify, dealer token signing (US-TEN02-004) | LLD-EPIC-TEN-02 (ST-TEN02-004-BE-01; BadDealerTokenException, ST-TEN02-004-BE-02) | Signs the token that EntryResolver and PublicTenantResolver verify | Port `DealerTokenPort.verify`; stand-in `InMemoryDealerTokenVerifier` |
| KioskRegistrationService.registerOnce (US-TEN02-007) | LLD-EPIC-TEN-02 (ST-TEN02-007-BE-04) | Entry registers a kiosk once against its dealer | Port `KioskRegistrationPort.registerOnce`; stand-in `InMemoryKioskRegistration` |
| Tenant look and languages, idle and notice times, retention (TEN-01 settings services) | LLD-EPIC-TEN-01 (TenantSettingsReader.lookFor, sessionTimes, retentionDays, ST-TEN01-001-BE-07) | Entry reads the look and languages; EPIC-CUS-02 reads the times | Port `TenantSettingsPort`; stand-in `InMemoryTenantSettings` |
| ConnectorFactory and ConnectorTextMessage (US-INT02-001, 006) | LLD-EPIC-INT-02 (ConnectorFactory, ST-INT02-001-BE-06; ConnectorTextMessage, ST-INT02-006-BE-08) | Chooses the tenant's text message provider and calls it through the platform outside-call client | Port `TextMessagePort`; stand-in `InMemoryTextMessage` |
| TenantResolverPort (platform foundation) | LLD-EPIC-PLT-02 (written) | Not used for the two signed values of this epic; used by the platform for host name, tenant code and key id on other public routes | Not needed; `PublicTenantResolver` is called when `PublicRoutes.tenantFrom` is `dealerToken` or `registration` |
| ApiClient, UseText, TenantProvider (front-end foundation) | No owner epic yet {blue}(decision for the owner){/blue} | Written here because this epic has the first screens; the owner may move them | The rows are in slice 7 |
| Menu screen that calls the withdrawal (WF-20) | LLD-EPIC-CUS-02 | Calls `ConsentApi.withdraw` (API-AUTH-07) | Marked TBD-CUS01-02 in the stories |
| Security classes (RouteGuard, StrictValidationPipe, IdempotencyInterceptor, RateLimiter, AuditWriter, SessionService, SessionEnd, SessionCookieWriter, AccessTokenService, OutboxWriter, OutboxDispatcher, TransactionHelper, NoStoreInterceptor, ResponseMapper, NeutralAnswerPolicy, FailClosedRunner, OutsideCallClient, KeyServicePort, SecureRandom, HmacSigner, OutputEncoder and others) | LLD-EPIC-PLT-01 | Named in the steps and in section 7a | None needed; the LLD exists |

### Customer sign-in classes (reuse register)

**This table is the one other epic LLDs cite for customer sign-in and session.** Class names, folders and methods are stable. Each row is built by the sub-task shown. Classes of LLD-EPIC-PLT-01 (guards, `SessionService`, `SessionEnd` and so on) are not repeated; `CustomerSessionService` is the customer-side caller of them. Columns: class, folder, methods, how an epic uses it, sub-task.

| Class | Folder | Methods | How an epic uses it | Sub-task |
|---|---|---|---|---|
| EntryResolver | `backend/libs/identity/src/services/` | resolve | Call resolve(dealerToken, language, deviceHint) to read the dealer and the tenant look; the end-to-end test of EPIC-TEN-02 (US-TEN02-008) calls it. | ST-CUS01-001-BE-04 |
| PublicTenantResolver | `backend/libs/identity/src/services/` | resolve, fromDealerToken, fromRegistrationHandle | Gives tenant and dealer on a public route whose tenant comes from a signed dealer token or a registration handle. A new public route names its source in config/public-routes.ts. | ST-CUS01-001-BE-05 |
| DealerTokenPort | `backend/libs/identity/src/ports/` | verify | Implemented once by the dealer QR class of EPIC-TEN-02; returns tenant, dealer, kiosk id when present, or refuses. | ST-CUS01-001-BE-06 |
| InMemoryDealerTokenVerifier | `backend/libs/identity/src/ports/` | verify, seed | Stand-in for tests of every epic until the dealer QR class exists. | ST-CUS01-001-BE-07 |
| KioskRegistrationPort | `backend/libs/identity/src/ports/` | registerOnce | Implemented by KioskRegistration of EPIC-TEN-02. | ST-CUS01-001-BE-08 |
| TenantSettingsPort | `backend/libs/identity/src/ports/` | lookFor, sessionTimes, retentionDays | Read the tenant look (logo, programme name, assistant name and label, languages), the idle and notice times, the retention period. Implemented by the settings service of EPIC-TEN-01. | ST-CUS01-001-BE-10 |
| InMemoryTenantSettings | `backend/libs/identity/src/ports/` | lookFor, sessionTimes, retentionDays, seed | Stand-in for tests of every customer epic until the settings service exists. | ST-CUS01-001-BE-11 |
| ConsentService | `backend/libs/identity/src/services/` | notice, record, withdraw, isGiven | Message senders call isGiven(customerId, 'messages') before any message; the lesson-improvement job calls isGiven(customerId, 'improve-lessons'); registration calls record. | ST-CUS01-002-BE-06 |
| NoticeTextCleaner | `backend/libs/identity/src/services/` | clean | Wrap any tenant-written text that is returned by an API (markup and script become plain text). | ST-CUS01-002-BE-07 |
| RegistrationHandle | `backend/libs/identity/src/services/` | issue, open | Opaque signed value for registrationId; carries the tenant so that a public route can find it. Epics never make one. | ST-CUS01-003-BE-05 |
| MobileNumberPolicy | `backend/libs/identity/src/policies/` | normalize | Call normalize(text) to get the ten digits (a leading +91 is removed) before any lookup. | ST-CUS01-003-BE-06 |
| MobileLookupHasher | `backend/libs/identity/src/services/` | hash | Keyed hash of the normalised number for lookup; the only way to find a customer by number. | ST-CUS01-003-BE-07 |
| FieldCipher | `backend/libs/infrastructure/src/services/` | encrypt, decrypt | Encrypt or decrypt a personal field with a key from KeyServicePort. {blue}Platform class missing: suggested to add to LLD-EPIC-PLT-01.{/blue} | ST-CUS01-003-BE-08 |
| CustomerRepository | `backend/libs/identity/src/repositories/customer/` | findByMobileHash, insert, findById, setLanguage | Read a customer by id or number; EPIC-CUS-02 reads the name and language through it. | ST-CUS01-003-BE-12 |
| OneTimeCodeService | `backend/libs/identity/src/services/` | request | The code request of any later sign-in path calls request(handle); the staff epic does not (staff use passwords). | ST-CUS01-004-BE-04 |
| MobileMasker | `backend/libs/identity/src/services/` | forDisplay | Show a number as +91 98XXXX4821; every response or audit entry that names a number uses it. | ST-CUS01-004-BE-07 |
| OneTimeCodeConfig | `backend/config/` | values | Read code length, life, tries, resend wait and requests per hour from it; never write the number. | ST-CUS01-004-BE-11 |
| CustomerSessionService | `backend/libs/identity/src/services/` | start, end | start(customer, deviceKind) after a proof is accepted (customer audience); end(sessionRef, reason) for exit, idle, administrator; EPIC-CUS-02 calls end. | ST-CUS01-005-BE-05 |
| DealerLine | `frontend/src/features/auth/components/DealerLine/` | render | Shows the dealer name as read-only text (welcome, registration, consent). | ST-CUS01-007-FE-03 |
| ProfileApi | `frontend/src/features/auth/services/` | saveLanguage | The menu (EPIC-CUS-02) calls saveLanguage when the customer switches language. | ST-CUS01-007-FE-06 |
| AuthFeatureDoor | `frontend/src/features/auth/` | export | Other features import auth only from here (F7). | ST-CUS01-007-FE-08 |
| UseText | `frontend/src/lib/` | useText | Read any customer text through useText('area.key'); never type text in a component (F20). | ST-CUS01-007-FE-11 |
| ApiClient | `frontend/src/lib/` | get, post, put, patch | The only HTTP client; adds the Idempotency-Key, renews the token (API-AUTH-04) and hands a 401 to the session-ended handler (EPIC-CUS-02). | ST-CUS01-007-FE-12 |
| IdempotencyKey | `frontend/src/lib/` | create | Make one key per user action; keep it while the action is open so that a double tap repeats the same key. | ST-CUS01-007-FE-13 |
| TenantProvider | `frontend/src/providers/` | setLook, look | Holds the tenant look (logo, programme name, assistant name, languages) as CSS variables (F19). | ST-CUS01-007-FE-14 |
| CustomerShell | `frontend/src/components/layout/CustomerShell/` | render | The frame of every customer screen; EPIC-CUS-02 adds the idle notice slot. | ST-CUS01-007-FE-15 |
| AssistantGreeting | `frontend/src/components/shared/AssistantGreeting/` | render | The greeting card with the assistant name; the conversation itself is a separate code base (TBD-CUS01-04). | ST-CUS01-007-FE-18 |
| AddressMap | `frontend/src/constants/` | routes | Add one address per screen (welcome, register, consent, code, home, menu, ended). | ST-CUS01-007-FE-22 |
| FormField | `frontend/src/components/ui/FormField/` | render | Label, input with optional prefix, hint and error text; used by every form. | ST-CUS01-008-FE-04 |
| useRequestCode | `frontend/src/features/auth/hooks/` | send | Used by the registration screen (Send code) and the code screen (Resend code). | ST-CUS01-008-FE-06 |
| RegistrationDraftStore | `frontend/src/store/` | save, read, clear | Keeps name, number and choices while the customer reads the consent screen; cleared at sign-in and at session end. | ST-CUS01-008-FE-10 |
| ConsentApi | `frontend/src/features/auth/services/` | notice, withdraw | The menu (EPIC-CUS-02, TBD-CUS01-02) calls withdraw(choices). | ST-CUS01-009-FE-06 |
| useCountdown | `frontend/src/features/auth/hooks/` | tick | Used for the resend wait, the locked wait, and by EPIC-CUS-02 for the idle notice counter. | ST-CUS01-010-FE-06 |
| SessionStore | `frontend/src/store/` | set, clear | Client-only marker (customer name, language, device kind, idle times); cleared by the session-ended handler of EPIC-CUS-02. No token is kept here (cookies are http-only). | ST-CUS01-010-FE-09 |
| SmsSendJob | `backend/libs/messaging/src/services/` | handle, onDeadLetter | A handler registered with OutboxDispatcher; other epics send their own messages through the connector, not through this class. | ST-CUS01-011-BE-01 |
| TextMessagePort | `backend/libs/messaging/src/ports/` | isConfigured, send | Implemented by the connector adapter of EPIC-INT-02; every text message of the platform goes through it. | ST-CUS01-011-BE-02 |
| InMemoryTextMessage | `backend/libs/messaging/src/ports/` | isConfigured, send, seed, failNext | Stand-in for tests of every epic that sends a message. | ST-CUS01-011-BE-03 |

## 3a. Libraries from the HLD

Added in sprint S20.1 (HLD v3; `docs/foundation/stack-map.json`; check: `check_stack.py`). A library here is not hand-made and not swapped without the owner's decision.

| Concern | Library | How this epic uses it |
|---|---|---|
| Data access | `objection` 3 on `knex` 3, `pg` | Models extend the ORM base model; a repository keeps its contract and its `database.ts` uses Knex. No hand-written SQL interface, no Prisma |
| Request checks | `class-validator`, `class-transformer` | DTOs; unknown fields refused |
| API description | `@nestjs/swagger` | Controllers and DTOs; the contract file stays the source |
| Passwords | `argon2` | argon2id |
| Tokens | `@nestjs/jwt` | Access and refresh tokens; keys from the secrets store |
| Logging | `nestjs-pino` | JSON lines with tenant and request id; masked |
| Server data on screens | `@tanstack/react-query` 5 | Every read and save of server data |
| Client state | `zustand` 5 | Client state only; server lists are not copied into it |
| Forms | `react-hook-form`, `zod` | Form state and its schema |
| Look | `tailwindcss` 4 with design tokens | Screens built from the tokens |

**Database items.** Tables of section 5: `registration`, `customer`, `one_time_code`, `consent_notice`, `consent_record`, `outbox_entry`. For each table this epic owns: a Knex migration with a timestamp name (up and down), a row-level policy through `TenantPolicyBuilder` when the table holds tenant data, an ObjectionJS model, a repository on Knex behind its contract, wiring at run time, and an integration test on PostgreSQL run as the application role (not superuser, not table owner).

**Changed on 30 Dec 2026 (DEF-CUS-036, sprint S20.7): TanStack Query and Zustand.** The reads and saves of the sign-in screens are queries and mutations of one data cache held in memory (`lib/query-client.ts`, `providers/query.provider.tsx`); shared state is in Zustand stores with the same storage keys and cleaning. No automatic retry or re-read. A new sign-in empties the cache first. Screens still move by full page loads (release plan R10.5, section 4a). This replaces any hand-made loader, store or subscription described here.

## 4. Architecture

### 4.1 Back-end layers and classes

```mermaid
flowchart TB
  subgraph FE["frontend: (public) routes and features/auth"]
    PG["WelcomePage, RegisterPage, ConsentPage, CodePage"]
    CL["EntryApi, RegistrationApi, CodeRequestApi, ConsentApi, SignInApi, ProfileApi, ApiClient"]
  end
  subgraph APP["apps/customer-api: controllers/identity"]
    CT["EntryController, ConsentController, RegistrationController, OneTimeCodeController, SignInController, ProfileController"]
  end
  subgraph ID["libs/identity (domain)"]
    SV["EntryResolver, PublicTenantResolver, RegistrationHandle, ConsentService, RegistrationService, OneTimeCodeService, CodeVerificationService, CustomerSessionService, CustomerProvisioner, CustomerProfileService"]
    PO["ports: DealerTokenPort, KioskRegistrationPort, TenantSettingsPort"]
    RP["repositories: registration, customer, one-time-code, consent-notice, consent-record"]
  end
  subgraph TECH["technical: messaging, infrastructure"]
    MS["SmsSendJob, TextMessagePort, SmsTemplate"]
    FC["FieldCipher"]
  end
  subgraph PLT["reused from LLD-EPIC-PLT-01"]
    PL["guards, StrictValidationPipe, IdempotencyInterceptor, RateLimiter, AuditWriter, SessionService, SessionEnd, SessionCookieWriter, OutboxWriter, TransactionHelper, SecureRandom, HmacSigner"]
  end
  subgraph LATER["other epics, through ports (written)"]
    TEN["TEN-02 dealer token and kiosk, TEN-01 settings, INT-02 text message connector"]
  end
  FE --> APP --> ID
  ID --> TECH
  ID --> PLT
  PO -.-> TEN
  MS -.-> TEN
```

An arrow means "may import" (layer rule B3). `identity` does not import `security`: the rate limit and the guards are on the route, applied globally by LLD-EPIC-PLT-01. A dotted arrow is a port with a stand-in; the owner epic implements it later.

### 4.2 One-time code life (the one lifecycle of this epic)

```mermaid
stateDiagram-v2
  [*] --> Issued: OneTimeCodeService.request
  Issued --> Superseded: a newer code for the same registration
  Issued --> Verified: CodeVerificationService.verify (match, first caller)
  Issued --> Expired: older than the life (5 minutes, suggested)
  Issued --> Locked: tries used up (5, suggested)
  Issued --> Unsent: send job in the dead-letter queue
  Verified --> [*]
  Superseded --> [*]
  Expired --> [*]
  Locked --> [*]
  Unsent --> [*]
```

A registration goes `new` then `code requested` then `verified`; the customer record is made at the first successful check (slice 5). A number that is already registered gets a sign-in handle (a registration row with the customer linked) and goes straight to the code request.

### 4.3 Front-end folders

Routes (thin, rule F1): `app/(public)/page.tsx` (welcome), `register/page.tsx`, `consent/page.tsx`, `code/page.tsx`; a route reads the URL and renders one feature component. Feature `features/auth` (rule F6): `components/` (WelcomePage, DealerLine, RegisterPage, AgreeCheck, ConsentPage, ConsentChoices, FullTextPanel, CodePage, OtpBoxes, ResendLink), `hooks/` (useEntry, useRegister, useRequestCode, useConsentNotice, useVerifyCode, useCountdown), `services/` (five files), `schemas/` (registerSchema.ts, codeSchema.ts), `types/`, `index.ts` (public door, F7). Frames in `components/layout` (CustomerShell, CustomerHeader, LanguageSwitch); `components/shared/AssistantGreeting`; `components/ui` (FormField, AlertBanner, ActionBar); stores in `store/` (language.store.ts, session.store.ts, registration-draft.store.ts, all client-only state, F9); customer text in `resources/en/auth.ts` and `resources/hi/auth.ts` (F20); `constants/addressMap.ts` holds the four addresses (F18).

## 5. Data

The foundation data model does not exist yet (step deferred). {blue}Suggested - to confirm: the tables this epic needs, to be merged into the foundation data model later. Every tenant-owned table has `tenant_id` (T1) and a row-level policy added by `TenantPolicyBuilder.apply` (LLD-EPIC-PLT-01). Tables of other epics are read through a port and are not repeated.{/blue}

{blue}

| Table | Library (owner) | Main columns | Rule | Criteria |
|---|---|---|---|---|
| registration | libs/identity | id, tenant_id, handle_hash, dealer_id, device_kind (kiosk or phone), language, name_encrypted, mobile_encrypted, mobile_hash, customer_id (null until verified), status (new, code-requested, used), created_at | Name and mobile encrypted by `FieldCipher`; `mobile_hash` is a keyed hash for lookup; unique on tenant and mobile_hash for status not used | 02-03, 04-01 |
| customer | libs/identity | id, tenant_id, customer_code (the Customer ID), dealer_id, name_encrypted, mobile_encrypted, mobile_hash, language, created_at | One row per tenant and mobile_hash; Customer ID from `CustomerIdGenerator`; never deleted by this epic | 02-03, 04-04 (non-SEC) |
| one_time_code | libs/identity | id, tenant_id, registration_id, code_hash, issued_at, expires_at, tries, locked_until, status (issued, used, superseded, expired, locked, unsent) | Only the keyed hash of the code; a conditional update (`status = issued`) marks it used so one caller wins | 04-01, 04-05, 01-X-04 |
| consent_notice | libs/identity | id, tenant_id, language, version, summary, choices, never_kept_note, full_text, published_at | Read only here; text is plain; sample wording until the tenant gives its own (TBD-CUS01-01) | 03-06 |
| consent_record | libs/identity | id, tenant_id, customer_id or registration_id, choice (learning-record, messages, improve-lessons), given (true or false), notice_version, language_shown, changed_at | One row per choice; the learning record is always true; no field for a child, an identity document number, or a face or voice recording | 03-02, 03-03 |
| outbox_entry | libs/database (LLD-EPIC-PLT-01) | effect `sms.send-code`, payload (code record id and the code encrypted by `FieldCipher`) | Written in the same transaction as the code record; payload cleared when the job is done {blue}(request to the platform, point P-6){/blue} | 01-X-04 |

{/blue}

Read and write per story:

| Story | Reads | Writes |
|---|---|---|
| 001 | dealer (through `DealerTokenPort`), tenant settings (through `TenantSettingsPort`) | kiosk (through `KioskRegistrationPort`) |
| 002 | consent_notice, consent_record | consent_record, audit_entry |
| 003 | customer (by mobile_hash), consent_notice | registration, consent_record, audit_entry (one transaction) |
| 004 | registration, one_time_code, cache counters | one_time_code, outbox_entry, audit_entry (one transaction) |
| 005 | one_time_code, registration, customer | one_time_code, customer, session, audit_entry |
| 006 | customer | customer (language) |
| 007 to 010 | none (the screens read and write only through the contracts) | browser memory: language, draft, session marker |
| 011 | outbox_entry, one_time_code | outbox_entry (status), one_time_code (unsent) |

## 5a. Schema corrections from the HLD data dictionary check (29 Dec 2026)

The migrations stay the authority. Existing migrations are not edited: a built table is changed by a new migration. Where this section and section 5 differ, this section applies. Built in sprint S20.8 (30 Dec 2026).

| Table | Change | Files | Sub-task |
|---|---|---|---|
| `consent_event (new)` | insert-only history of every choice, with `channel`; `consent_record` keeps the choice in force | `backend/migrations/202612300900_create_consent_event.ts`, `consent-event.model.ts`, `repositories/consent-event/contract.ts` (plus its database implementation and fake), `ConsentService` | ST-CUS01-002-BE-16 |
| `one_time_code, registration` | codes deleted after 24 hours; unfinished registrations after 24 hours (owner's decision, 30 Dec 2026). Unfinished: not `used`, or `used` with no customer | `backend/migrations/202612300906_add_code_cleanup_access.ts`, `code-cleanup.service.ts` | ST-CUS01-004-BE-13 |

The new migrations of EPIC-PLT-01 (timestamps, foreign keys) run after the consent history table exists.

As built:

- The history row is written by the consent-record repository, in the same transaction as the change, so that no caller can change a choice without it. `ConsentService` only passes the channel.
- New: `RegistrationCleanupRepository` (libs/identity) and the job `code cleanup` of the scheduler; keeping times are `JOB_CODE_KEEP_SECONDS` (86400) and `JOB_SESSION_KEEP_SECONDS` (2592000). The jobs role reads only the columns the removal filters by.
- A replaced registration of a known customer is `used` and names the customer, so it is kept.
- The jobs role cannot delete a customer's consent history (owner, 30 Dec 2026): a `BEFORE DELETE` trigger on `consent_record` and `consent_event` refuses it a row that names a customer, or whose registration finished. A trigger, not a policy, so that it also holds when the role sets a tenant.

## 6. Slices

11 slices (7 back end, 4 front end), 127 files (sub-tasks), 127 classes. Sub-task kinds: **BE** back-end code (78), **FE** front-end code (47), **IN** infrastructure, pipeline, rule and document items (2; {blue}Suggested - to confirm: the skill defines IN as integration, this LLD uses it for items that are not application code, as the Security Baseline LLD does{/blue}). Each class is planned within 250 lines and each method within 30 lines. Admin screens are phase 2; this epic has no administrator screen: all four slices of the front end are customer screens (phase 1) and all back-end slices are phase 1.

**Front-end foundation rows.** The HF pages share one stylesheet port (`hf-tokens.css`, `hf-ui.css`, `customer.css`) and one frame (header with logo and language switch, a body, an action bar). The foundation list of the front end does not exist yet, so the first screen of this epic (slice 7) reserves the shared pieces once: `CustomerShell`, `CustomerHeader`, `LanguageSwitch`, `AssistantGreeting`, `FormField`, `AlertBanner`, `ActionBar`, `ApiClient`, `IdempotencyKey`, `UseText`, `TenantProvider`, `AddressMap`. Slices 8 to 10 and the other customer epics use them. {blue}Suggested - to confirm: the owner moves them into a front-end foundation epic if one is made.{/blue}

### Slice 1: Welcome entry from the dealer QR code (API-AUTH-09) (US-CUS01-001)

Story: Platform opens the welcome entry from a dealer QR code. Size: Medium. Layer: back end. Contract: API-AUTH-09 (owner US-CUS01-001). Criteria served: 01-01, 01-02, 01-03 (AC-SEC-CUS-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS01-001-BE-01 | `backend/apps/customer-api/src/controllers/identity/entry.controller.ts` | EntryController: resolve | 01-01 | API-AUTH-09 | new |
| ST-CUS01-001-BE-02 | `backend/apps/customer-api/src/dtos/identity/entry-query.dto.ts` | EntryQueryDto: fields | 01-03 | API-AUTH-09 | new |
| ST-CUS01-001-BE-03 | `backend/apps/customer-api/src/transformer/entry.transformer.ts` | EntryTransformer: toResponse | - | API-AUTH-09 | new |
| ST-CUS01-001-BE-04 | `backend/libs/identity/src/services/entry-resolver.service.ts` | EntryResolver: resolve | 01-02 | API-AUTH-09 | new |
| ST-CUS01-001-BE-05 | `backend/libs/identity/src/services/public-tenant-resolver.service.ts` | PublicTenantResolver: resolve, fromDealerToken, fromRegistrationHandle | - | all public routes | new |
| ST-CUS01-001-BE-06 | `backend/libs/identity/src/ports/dealer-token.port.ts` | DealerTokenPort: verify | - | API-AUTH-09 | new |
| ST-CUS01-001-BE-07 | `backend/libs/identity/src/ports/dealer-token.fakes.ts` | InMemoryDealerTokenVerifier: verify, seed | - | none (test) | new |
| ST-CUS01-001-BE-08 | `backend/libs/identity/src/ports/kiosk-registration.port.ts` | KioskRegistrationPort: registerOnce | - | API-AUTH-09 | new |
| ST-CUS01-001-BE-09 | `backend/libs/identity/src/ports/kiosk-registration.fakes.ts` | InMemoryKioskRegistration: registerOnce, seed | - | none (test) | new |
| ST-CUS01-001-BE-10 | `backend/libs/identity/src/ports/tenant-settings.port.ts` | TenantSettingsPort: lookFor, sessionTimes, retentionDays | - | API-AUTH-09, API-AUTH-06 | new |
| ST-CUS01-001-BE-11 | `backend/libs/identity/src/ports/tenant-settings.fakes.ts` | InMemoryTenantSettings: lookFor, sessionTimes, retentionDays, seed | - | none (test) | new |
| ST-CUS01-001-BE-12 | `backend/libs/identity/src/errors/entry-not-found.exception.ts` | EntryNotFoundException: (404 standard error) | - | API-AUTH-09 | new |
| ST-CUS01-001-BE-13 | `backend/libs/identity/src/errors/invalid-dealer-token.exception.ts` | InvalidDealerTokenException: (403 standard error) | - | API-AUTH-01 | new |
| ST-CUS01-001-BE-14 | `backend/config/public-routes.ts` | PublicRoutes: add | - | API-AUTH-01, 02, 03, 08, 09 | extend |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| EntryController.resolve | 1 Read the query through EntryQueryDto (StrictValidationPipe: dealerToken plain characters only, language en or hi). 2 The route is on the public list (PublicRoutes, lines added in this slice); RateLimitGuard applies the limit for the address. 3 Call EntryResolver.resolve. 4 Answer through EntryTransformer; the header set is added by SecurityHeadersInterceptor. | StrictValidationPipe.transform, RateLimitGuard.canActivate, PublicRouteList.isPublic, EntryResolver.resolve |
| EntryResolver.resolve | 1 **Clean** token and language with SafeHeaderValue.clean (no line break reaches a header or log). 2 DealerTokenPort.verify; **on a bad, changed or unknown token throw EntryNotFoundException (404, no tenant or dealer data)**. 3 TenantSettingsPort.lookFor for the look and languages. 4 If the dealer is deactivated return the state DEALER_INACTIVE (no registration can start from this link). 5 If the caller is a kiosk, KioskRegistrationPort.registerOnce (one record for a repeat). 6 Return look, dealer name, state. | DealerTokenPort.verify, TenantSettingsPort.lookFor, KioskRegistrationPort.registerOnce, SafeHeaderValue.clean, HmacSigner.verify |
| PublicTenantResolver.resolve | 1 Read the source named for the route in PublicRoutes. 2 fromDealerToken: DealerTokenPort.verify, return tenant and dealer. 3 fromRegistrationHandle: RegistrationHandle.open (signature check), return tenant. 4 **Anything missing or of another tenant: InvalidDealerTokenException; write AuditWriter.recordRefusal and SecurityEventEmitter.emit**. 5 The platform TenantContextInterceptor then runs the request in that tenant. | DealerTokenPort.verify, RegistrationHandle.open, AuditWriter.recordRefusal, SecurityEventEmitter.emit, TenantContext.run |

### Slice 2: Consent notice and withdrawal of a choice (API-AUTH-08, API-AUTH-07) (US-CUS01-002)

Story: Platform serves the consent notice and keeps the withdrawal of a choice. Size: Medium. Layer: back end. Contract: API-AUTH-08, API-AUTH-07 (owner US-CUS01-002). Criteria served: 03-01, 03-02, 03-03, 03-04, 03-05, 03-06 (AC-SEC-CUS-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS01-002-BE-01 | `backend/apps/customer-api/src/controllers/identity/consent.controller.ts` | ConsentController: notice, withdraw | 03-01, 03-05 | API-AUTH-08, API-AUTH-07 | new |
| ST-CUS01-002-BE-02 | `backend/apps/customer-api/src/dtos/identity/consent-notice-query.dto.ts` | ConsentNoticeQueryDto: fields | - | API-AUTH-08 | new |
| ST-CUS01-002-BE-03 | `backend/apps/customer-api/src/dtos/identity/consent-withdraw.dto.ts` | ConsentWithdrawDto: fields | - | API-AUTH-07 | new |
| ST-CUS01-002-BE-04 | `backend/apps/customer-api/src/transformer/consent-notice.transformer.ts` | ConsentNoticeTransformer: toResponse | - | API-AUTH-08 | new |
| ST-CUS01-002-BE-05 | `backend/apps/customer-api/src/transformer/consent-choices.transformer.ts` | ConsentChoicesTransformer: toResponse | 03-04 | API-AUTH-07 | new |
| ST-CUS01-002-BE-06 | `backend/libs/identity/src/services/consent.service.ts` | ConsentService: notice, record, withdraw, isGiven | 03-02, 03-03 | API-AUTH-08, API-AUTH-07, API-AUTH-01 | new |
| ST-CUS01-002-BE-07 | `backend/libs/identity/src/services/notice-text-cleaner.service.ts` | NoticeTextCleaner: clean | 03-06 | API-AUTH-08 | new |
| ST-CUS01-002-BE-08 | `backend/libs/identity/src/policies/consent-choice.policy.ts` | ConsentChoicePolicy: assertWithdrawable | - | API-AUTH-07 | new |
| ST-CUS01-002-BE-09 | `backend/libs/identity/src/models/consent-notice.model.ts` | ConsentNotice: (model) | - | API-AUTH-08 | new |
| ST-CUS01-002-BE-10 | `backend/libs/identity/src/models/consent-record.model.ts` | ConsentRecord: (model) | - | API-AUTH-07 | new |
| ST-CUS01-002-BE-11 | `backend/libs/identity/src/repositories/consent-notice/contract.ts` | ConsentNoticeRepository: findCurrent | - | API-AUTH-08 | new |
| ST-CUS01-002-BE-12 | `backend/libs/identity/src/repositories/consent-record/contract.ts` | ConsentRecordRepository: insertChoices, findByOwner, switchOff | - | API-AUTH-07 | new |
| ST-CUS01-002-BE-13 | `backend/libs/identity/src/errors/notice-not-found.exception.ts` | NoticeNotFoundException: (404 standard error) | - | API-AUTH-08 | new |
| ST-CUS01-002-BE-14 | `backend/migrations/YYYYMMDDHHmm_create_consent_tables.ts` | CreateConsentTablesMigration: up, down | - | none | new |
| ST-CUS01-002-BE-15 | `backend/seeds/consent-notice.sample.ts` | ConsentNoticeSeed: seed | - | TBD-CUS01-01 | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| ConsentController.notice | 1 Public route (PublicRoutes). 2 ConsentNoticeQueryDto: language en or hi. 3 ConsentService.notice. 4 ConsentNoticeTransformer returns summary, three choices (learning record marked needed), never-kept note, full text, version. | StrictValidationPipe.transform, ConsentService.notice |
| ConsentService.notice | 1 ConsentNoticeRepository.findCurrent for the tenant and language (tenant from the platform context, never from the request). 2 **NoticeTextCleaner.clean on every text field** (markup or script shown as plain text). 3 Return with the notice version; NoticeNotFoundException if none. | ConsentNoticeRepository.findCurrent, NoticeTextCleaner.clean, TenantContext.requireTenant |
| ConsentController.withdraw | 1 **Valid customer session required** (SessionGuard and RouteGuard, global); a call without one is refused. 2 ConsentWithdrawDto: two booleans only. 3 IdempotencyInterceptor: a repeat returns the first answer. 4 ConsentService.withdraw. | SessionGuard.canActivate, RouteGuard.canActivate, StrictValidationPipe.transform, IdempotencyInterceptor.intercept |
| ConsentService.withdraw | 1 **Take the customer from the verified token, never from the body** (a record of another customer cannot be named; any mismatch is AccessDeniedException). 2 ConsentChoicePolicy.assertWithdrawable (the learning record cannot be withdrawn). 3 In one TransactionHelper.run: ConsentRecordRepository.switchOff for the choices named (a choice already off is ignored) and **AuditWriter.record who, what, when, result**. 4 Return the choices now in force through ConsentChoicesTransformer (masked or left out by ResponseMapper). | ConsentChoicePolicy.assertWithdrawable, ConsentRecordRepository.switchOff, TransactionHelper.run, AuditWriter.record, ResponseMapper.map, BaseModel.forTenant |
| ConsentService.record | Called by RegistrationService inside its transaction: ConsentRecordRepository.insertChoices with the notice version and language shown; the learning record must be true. | ConsentRecordRepository.insertChoices, ConsentNoticeRepository.findCurrent |

### Slice 3: Register with name, number and consent (API-AUTH-01) (US-CUS01-003)

Story: Platform registers a customer with name, number and consent. Size: Medium. Layer: back end. Contract: API-AUTH-01 (owner US-CUS01-003). Criteria served: 02-01, 02-03, 02-04, 02-05, 02-07 (AC-SEC-CUS-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS01-003-BE-01 | `backend/apps/customer-api/src/controllers/identity/registration.controller.ts` | RegistrationController: register | 02-04 | API-AUTH-01 | new |
| ST-CUS01-003-BE-02 | `backend/apps/customer-api/src/dtos/identity/register.dto.ts` | RegisterDto: fields | 02-01 | API-AUTH-01 | new |
| ST-CUS01-003-BE-03 | `backend/apps/customer-api/src/transformer/registration.transformer.ts` | RegistrationTransformer: toResponse | - | API-AUTH-01 | new |
| ST-CUS01-003-BE-04 | `backend/libs/identity/src/services/registration.service.ts` | RegistrationService: register | 02-05, 02-07 | API-AUTH-01 | new |
| ST-CUS01-003-BE-05 | `backend/libs/identity/src/services/registration-handle.service.ts` | RegistrationHandle: issue, open | - | API-AUTH-01, 02, 03 | new |
| ST-CUS01-003-BE-06 | `backend/libs/identity/src/policies/mobile-number.policy.ts` | MobileNumberPolicy: normalize | - | API-AUTH-01 | new |
| ST-CUS01-003-BE-07 | `backend/libs/identity/src/services/mobile-lookup-hasher.service.ts` | MobileLookupHasher: hash | - | API-AUTH-01, 03 | new |
| ST-CUS01-003-BE-08 | `backend/libs/infrastructure/src/services/field-cipher.service.ts` | FieldCipher: encrypt, decrypt | 02-03 | API-AUTH-01 | new |
| ST-CUS01-003-BE-09 | `backend/libs/identity/src/models/registration.model.ts` | Registration: (model) | - | API-AUTH-01 | new |
| ST-CUS01-003-BE-10 | `backend/libs/identity/src/models/customer.model.ts` | Customer: (model) | - | API-AUTH-01, 03 | new |
| ST-CUS01-003-BE-11 | `backend/libs/identity/src/repositories/registration/contract.ts` | RegistrationRepository: insert, findByHandleHash, markUsed | - | API-AUTH-01 | new |
| ST-CUS01-003-BE-12 | `backend/libs/identity/src/repositories/customer/contract.ts` | CustomerRepository: findByMobileHash, insert, findById, setLanguage | - | API-AUTH-01, 03, 10 | new |
| ST-CUS01-003-BE-13 | `backend/libs/common/src/constants/sensitive-field-list.ts` | SensitiveFieldList: names | - | API-AUTH-01 | extend |
| ST-CUS01-003-BE-14 | `backend/migrations/YYYYMMDDHHmm_create_registration_and_customer_tables.ts` | CreateRegistrationTablesMigration: up, down | - | none | new |
| ST-CUS01-003-BE-15 | `backend/tests/tenancy/tenancy-probe.ts` | TenancyProbe: crossTenantRead, crossTenantWrite | - | API-AUTH-01 | extend |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| RegistrationController.register | 1 Public route. 2 **IdempotencyInterceptor** (Idempotency-Key header): a double tap or retry returns the first answer, no second registration. 3 RegisterDto through StrictValidationPipe: name 2 to 80, mobile pattern, learningRecord must be true, language en or hi. 4 RegistrationService.register. 5 RegistrationTransformer returns registrationId and alreadyRegistered only. | IdempotencyInterceptor.intercept, StrictValidationPipe.transform, RateLimitGuard.canActivate, RegistrationService.register |
| RegistrationService.register | 1 **Dealer and tenant come from PublicTenantResolver (signed dealer token); if absent or of another tenant refuse with InvalidDealerTokenException, AuditWriter.recordRefusal.** 2 MobileNumberPolicy.normalize, MobileLookupHasher.hash, CustomerRepository.findByMobileHash. 3 Known number: store nothing new; RegistrationRepository.insert a sign-in handle row with the customer linked; return alreadyRegistered true. 4 New number: in one TransactionHelper.run: FieldCipher.encrypt name and number, RegistrationRepository.insert, ConsentService.record, **AuditWriter.record with the masked number, the choices and the result**. 5 Return RegistrationHandle.issue. | PublicTenantResolver.resolve, MobileNumberPolicy.normalize, MobileLookupHasher.hash, CustomerRepository.findByMobileHash, FieldCipher.encrypt, ConsentService.record, TransactionHelper.run, AuditWriter.record, AuditWriter.recordRefusal, HmacSigner.sign |
| RegistrationHandle.issue / open | issue: TokenFactory.create for the random part, then HmacSigner.sign over tenant and random part with the handle key (KeyServicePort.getKey); only the hash of the random part is stored (TokenFactory.hashForStore). open: HmacSigner.verify, return tenant and hash; a changed value gives InvalidDealerTokenException. | TokenFactory.create, TokenFactory.hashForStore, HmacSigner.sign, HmacSigner.verify, KeyServicePort.getKey |

### Slice 4: Send the one-time code (API-AUTH-02) (US-CUS01-004)

Story: Platform sends a one-time code to a registered number. Size: High. Layer: back end. Contract: API-AUTH-02 (owner US-CUS01-004). Criteria served: 01-X-02, 01-X-03, 02-02, 04-01, 04-02 (AC-SEC-CUS-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS01-004-BE-01 | `backend/apps/customer-api/src/controllers/identity/one-time-code.controller.ts` | OneTimeCodeController: request | - | API-AUTH-02 | new |
| ST-CUS01-004-BE-02 | `backend/apps/customer-api/src/dtos/identity/code-request.dto.ts` | CodeRequestDto: fields | - | API-AUTH-02 | new |
| ST-CUS01-004-BE-03 | `backend/apps/customer-api/src/transformer/code-request.transformer.ts` | CodeRequestTransformer: toResponse | - | API-AUTH-02 | new |
| ST-CUS01-004-BE-04 | `backend/libs/identity/src/services/one-time-code.service.ts` | OneTimeCodeService: request | 02-02 | API-AUTH-02 | new |
| ST-CUS01-004-BE-05 | `backend/libs/identity/src/services/one-time-code-hasher.service.ts` | OneTimeCodeHasher: hash, matches | 04-01 | API-AUTH-02, 03 | new |
| ST-CUS01-004-BE-06 | `backend/libs/identity/src/policies/code-attempts.policy.ts` | CodeAttemptsPolicy: assertCanRequest, recordWrong, isLocked | 04-02 | API-AUTH-02, 03 | new |
| ST-CUS01-004-BE-07 | `backend/libs/identity/src/services/mobile-masker.service.ts` | MobileMasker: forDisplay | - | API-AUTH-02 | new |
| ST-CUS01-004-BE-08 | `backend/libs/identity/src/models/one-time-code.model.ts` | OneTimeCode: (model) | - | API-AUTH-02 | new |
| ST-CUS01-004-BE-09 | `backend/libs/identity/src/repositories/one-time-code/contract.ts` | OneTimeCodeRepository: insert, supersedeOlder, latestFor, addTry, markUsedIfOpen, markUnsent | - | API-AUTH-02, 03 | new |
| ST-CUS01-004-BE-10 | `backend/libs/identity/src/errors/code-rate-limited.exception.ts` | CodeRateLimitedException: (429 with the wait left) | - | API-AUTH-02 | new |
| ST-CUS01-004-BE-11 | `backend/config/one-time-code.ts` | OneTimeCodeConfig: values | 01-X-02 | API-AUTH-02, 03 | new |
| ST-CUS01-004-BE-12 | `backend/migrations/YYYYMMDDHHmm_create_one_time_code_table.ts` | CreateOneTimeCodeMigration: up, down | - | none | new |
| ST-CUS01-004-IN-01 | `docs/foundation/threat-notes/customer-sign-in.md` | CustomerSignInThreatNote: walkThrough | 01-X-03 | none | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| OneTimeCodeController.request | 1 Public route; tenant from the registration handle (PublicTenantResolver). 2 IdempotencyInterceptor: a double tap sends one text message only. 3 CodeRequestDto: registrationId, Idempotency-Key 16 to 64 characters. 4 OneTimeCodeService.request. 5 Answer: resendAfterSeconds and the masked number. | IdempotencyInterceptor.intercept, StrictValidationPipe.transform, OneTimeCodeService.request |
| OneTimeCodeService.request | 1 RegistrationHandle.open and RegistrationRepository.findByHandleHash; an unknown or used-up one gives 409. 2 TextMessagePort.isConfigured for the tenant; if not, **ConnectorNotConfiguredException (503) and SecurityEventEmitter.emit (alarm)**. 3 CodeAttemptsPolicy.assertCanRequest: 30 seconds since the last request and 5 an hour for the number (RateLimiter.hit on the number hash, CachePort.setIfAbsent for the wait); over the limit throw CodeRateLimitedException with the wait left and **the same body whether or not the number has an account** (NeutralAnswerPolicy.respond). 4 SecureRandom.digits for the code; OneTimeCodeHasher.hash. 5 In one TransactionHelper.run: OneTimeCodeRepository.supersedeOlder and insert, FieldCipher.encrypt the code for the job, OutboxWriter.add('sms.send-code'), AuditWriter.record (masked number, result). 6 Return the wait and MobileMasker.forDisplay. | RegistrationHandle.open, TextMessagePort.isConfigured, CodeAttemptsPolicy.assertCanRequest, RateLimiter.hit, CachePort.setIfAbsent, NeutralAnswerPolicy.respond, SecureRandom.digits, OneTimeCodeHasher.hash, TransactionHelper.run, OutboxWriter.add, AuditWriter.record, SecurityEventEmitter.emit |
| OneTimeCodeHasher.hash | Keyed hash (HmacSigner.sign, key from KeyServicePort) over the code and the code record id; matches compares in constant time (HmacSigner.verify). The code itself is never kept. | HmacSigner.sign, HmacSigner.verify |
| CustomerSignInThreatNote.walkThrough | Copy the platform threat note template and fill the three abuse cases: code guessing (5 tries, lock, 5 minute life), number harvesting (neutral answer, same time), text message pumping (30 second wait, 5 an hour, address limit). Reviewer signs once. | ThreatNoteTemplate.copyFor |

### Slice 5: Check the code and start the customer session (API-AUTH-03) (US-CUS01-005)

Story: Platform checks the code and starts the customer session. Size: High. Layer: back end. Contract: API-AUTH-03 (owner US-CUS01-005). Criteria served: 04-03, 04-04, 04-05, 04-06, 04-07, 04-08, 04-09, 04-10, 04-11 (AC-SEC-CUS-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS01-005-BE-01 | `backend/apps/customer-api/src/controllers/identity/sign-in.controller.ts` | SignInController: verify | 04-07 | API-AUTH-03 | new |
| ST-CUS01-005-BE-02 | `backend/apps/customer-api/src/dtos/identity/code-verify.dto.ts` | CodeVerifyDto: fields | 04-08 | API-AUTH-03 | new |
| ST-CUS01-005-BE-03 | `backend/apps/customer-api/src/transformer/customer-session.transformer.ts` | CustomerSessionTransformer: toResponse | - | API-AUTH-03 | new |
| ST-CUS01-005-BE-04 | `backend/libs/identity/src/services/code-verification.service.ts` | CodeVerificationService: verify | 04-03, 04-05, 04-09, 04-10 | API-AUTH-03 | new |
| ST-CUS01-005-BE-05 | `backend/libs/identity/src/services/customer-session.service.ts` | CustomerSessionService: start, end | 04-04, 04-06, 04-11 | API-AUTH-03, API-AUTH-05 | new |
| ST-CUS01-005-BE-06 | `backend/libs/identity/src/services/customer-provisioner.service.ts` | CustomerProvisioner: findOrCreate | - | API-AUTH-03 | new |
| ST-CUS01-005-BE-07 | `backend/libs/identity/src/services/customer-id-generator.service.ts` | CustomerIdGenerator: next | - | API-AUTH-03 | new |
| ST-CUS01-005-BE-08 | `backend/libs/identity/src/errors/code-wrong.exception.ts` | CodeWrongException: (CODE_WRONG with tries left) | - | API-AUTH-03 | new |
| ST-CUS01-005-BE-09 | `backend/libs/identity/src/errors/code-expired.exception.ts` | CodeExpiredException: (CODE_EXPIRED) | - | API-AUTH-03 | new |
| ST-CUS01-005-BE-10 | `backend/libs/identity/src/errors/code-locked.exception.ts` | CodeLockedException: (CODE_LOCKED with lockedUntil) | - | API-AUTH-03 | new |
| ST-CUS01-005-BE-11 | `backend/tests/e2e/customer-sign-in.e2e.ts` | CustomerSignInJourney: walkThrough | - | WF-02 to WF-04 | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| SignInController.verify | 1 Public route; tenant from the registration handle. 2 IdempotencyInterceptor. 3 CodeVerifyDto: **exactly six digits or refused naming the field, nothing checked**. 4 CodeVerificationService.verify inside FailClosedRunner.run (any error means refuse). 5 SessionCookieWriter sets the cookies; **NoStoreInterceptor marks the answer not cacheable**. 6 CustomerSessionTransformer returns customerId, name, language, idleSeconds, noticeSeconds, returning. | IdempotencyInterceptor.intercept, StrictValidationPipe.transform, FailClosedRunner.run, NoStoreInterceptor.intercept, SessionCookieWriter.write |
| CodeVerificationService.verify | 1 RegistrationHandle.open, OneTimeCodeRepository.latestFor. 2 Refuse by state: used (as a wrong code), expired, locked (CodeLockedException with lockedUntil); **the text names no correct code and no account state beyond the screen's states**. 3 OneTimeCodeHasher.matches; on a miss CodeAttemptsPolicy.recordWrong (lock at the limit) and CodeWrongException with the tries left. 4 On a match **mark used with a conditional write (OneTimeCodeRepository.markUsedIfOpen): of two calls at the same moment only one wins**. 5 In one TransactionHelper.run: CustomerProvisioner.findOrCreate (Customer ID for a first time), link the consent record, then CustomerSessionService.start. 6 **AuditWriter.record every success, failure and lock-out with the masked number; failures past the threshold raise SecurityEventEmitter.emit**. | RegistrationHandle.open, OneTimeCodeRepository.latestFor, OneTimeCodeHasher.matches, CodeAttemptsPolicy.recordWrong, OneTimeCodeRepository.markUsedIfOpen, CustomerProvisioner.findOrCreate, CustomerSessionService.start, TransactionHelper.run, AuditWriter.record, SecurityEventEmitter.emit, NeutralAnswerPolicy.respond |
| CustomerSessionService.start | 1 SessionService.issue with owner = customer, **audience customer-api** (AccessTokenService.issue: a staff token never opens a customer route and the reverse), device kind from the registration. 2 A **new session value** every time (the old one no longer works). 3 SessionCookieWriter.write: http-only, secure, same-site flags from SecurityConfig. 4 Return the idle and notice seconds from SessionSettingsProvider (EPIC-CUS-02). | SessionService.issue, AccessTokenService.issue, SessionCookieWriter.write, SecurityConfig.cookie |
| CustomerSessionService.end | 1 SessionEnd.end(target, reason) revokes the session, removes it from the active list and writes the audit entry in one transaction (reasons: exit, idle, longest time, administrator). 2 SessionCookieWriter.clear on the answer. 3 The log line holds no name or number (LogMasker). | SessionEnd.end, SessionCookieWriter.clear, LogMasker.mask |

Sequence of the sign-in (slices 3, 4, 5 and 11):

```mermaid
sequenceDiagram
  participant S as Screens
  participant C as customer-api
  participant R as RegistrationService
  participant O as OneTimeCodeService
  participant J as SmsSendJob
  participant V as CodeVerificationService
  participant CS as CustomerSessionService
  participant P as Platform session classes
  S->>C: register (name, number, choices, dealer token)
  C->>R: register (tenant from the dealer token)
  R-->>S: registrationId, alreadyRegistered
  S->>C: code/request (registrationId)
  C->>O: request
  O->>O: limits, make code, store hash, add send job (one transaction)
  O-->>S: wait, masked number
  J->>J: send through the tenant connector (retry, dead letter)
  S->>C: code/verify (registrationId, code)
  C->>V: verify
  V->>V: check tries, life, hash, mark used (one winner)
  V->>CS: start (find or create customer)
  CS->>P: SessionService.issue, SessionCookieWriter.write
  CS-->>S: session cookies, customer data, no-store
```

### Slice 6: Save the customer's language (API-AUTH-10) (US-CUS01-006)

Story: Platform saves the customer's language. Size: Low. Layer: back end. Contract: API-AUTH-10 (owner US-CUS01-006). Criteria served: none (AC-SEC-CUS-nn).

This story has no security criterion of its own; the platform guards, validation and idempotency apply to the route as to every signed-in route.

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS01-006-BE-01 | `backend/apps/customer-api/src/controllers/identity/profile.controller.ts` | ProfileController: saveLanguage | - | API-AUTH-10 | new |
| ST-CUS01-006-BE-02 | `backend/apps/customer-api/src/dtos/identity/profile-language.dto.ts` | ProfileLanguageDto: fields | - | API-AUTH-10 | new |
| ST-CUS01-006-BE-03 | `backend/apps/customer-api/src/transformer/profile-language.transformer.ts` | ProfileLanguageTransformer: toResponse | - | API-AUTH-10 | new |
| ST-CUS01-006-BE-04 | `backend/libs/identity/src/services/customer-profile.service.ts` | CustomerProfileService: saveLanguage | - | API-AUTH-10 | new |
| ST-CUS01-006-BE-05 | `backend/libs/identity/src/errors/profile-not-found.exception.ts` | ProfileNotFoundException: (404 standard error) | - | API-AUTH-10 | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| ProfileController.saveLanguage | 1 Signed-in route (RouteGuard, global); IdempotencyInterceptor. 2 ProfileLanguageDto: en or hi. 3 CustomerProfileService.saveLanguage. 4 Return the language saved. | RouteGuard.canActivate, IdempotencyInterceptor.intercept, StrictValidationPipe.transform |
| CustomerProfileService.saveLanguage | 1 Customer from the verified token (TenantContext.requireTenant, never a body field). 2 CustomerRepository.setLanguage; ProfileNotFoundException if none. 3 The next sign-in returns it (slice 5). | CustomerRepository.setLanguage, TenantContext.requireTenant |

### Slice 7: Welcome screen and the shared front-end frame (CUS-01) (US-CUS01-007)

**Changed on 28 Dec 2026 (DEF-CUS-014, S3): A long programme name ran under the language switch.** `styles/customer.css`: the programme name in the header wraps to a second line instead of running under the language switch.

**Changed on 28 Dec 2026 (DEF-CUS-013, S3): Icons larger than in the mock-ups.** `styles/customer.css` gains the icon rules of the mock-up style sheet `hf-ui.css` (`svg.ic` 18 px, `svg.ic.sm` 14 px).

**Changed on 28 Dec 2026 (DEF-CUS-011, S4): Browser tab title is the starter text.** `app/layout.tsx` has a title and description of the product, without a tenant name (F19).

**Changed on 28 Dec 2026 (DEF-CUS-007, S3): The welcome screen shows the kiosk dealer box on every device.** The entry answer (API-AUTH-09) says when the device is a kiosk. `EntryResolver` returns `kiosk: true` when the dealer token carries a kiosk id (the rule of slice 1, step 5); `EntryTransformer` adds `device: "kiosk"`; the field is absent on any other device. The front end draws the dealer box on the welcome screen only for a kiosk. The registration, consent and code screens keep their dealer line.

**Changed on 28 Dec 2026 (DEF-CUS-003, S2): Programme name, logo and assistant name disappear after sign-in.** `TenantLookStore` keeps the cleaned look in the session storage (`cx-look`) and reads it back, cleaned again, after a full page load. The server draws the neutral look for a restored value (`serverLook`), so there is no hydration error. The exit of the session empties the session storage and so removes it.

**Changed on 28 Dec 2026 (DEF-CUS-006, S3): The assistant name is not bold.** `styles/customer.css`: the first span inside `.cx-asst-name` is the name and takes the font and colour of the line; the grey rule stays for the label. The markup does not change, so the earlier markup tests stay as they are.

**Changed on 28 Dec 2026 (DEF-CUS-010, S4): A blank strip of 40 px below the button bar.** `styles/customer.css`: `.cx-app` has `min-height:100dvh`. The 40 px belonged to the review bar of the mock-up.

**Changed on 28 Dec 2026 (DEF-CUS-002, S2): Text is unreadable in dark mode.** `app/globals.css` loses the starter rules of the project template: the colour variables with their dark values, the body colour, background and Arial font, and `color-scheme: dark`. The design style sheet then applies in light and dark. No dark theme is designed.

Story: Customer sees the welcome screen and chooses how to start. Size: Medium. Layer: front end. Contract: API-AUTH-09, API-AUTH-10 (clients). Criteria served: 01-03 (AC-SEC-CUS-nn).

HF screens and states of this slice (the HF pages are the design; the stylesheet port and the shared frame come from the foundation rows of slice 7):

| HF screen | States drawn | Link to the HF page |
|---|---|---|
| CUS-01 Welcome (main) | logo, programme name, assistant greeting, Get started, I already registered, EN and HI switch | docs/HF-Mockups/HighFidelity/05-Customer/HF-CUS-01-welcome.html |
| CUS-01 Hindi text | all text in Hindi | docs/HF-Mockups/HighFidelity/05-Customer/HF-CUS-01-welcome.html#hindi-text |
| CUS-01 Kiosk with a dealer name from the QR | dealer name shown, kiosk registered | docs/HF-Mockups/HighFidelity/05-Customer/HF-CUS-01-welcome.html#kiosk-with-a-dealer-name-from-the-qr |

Component per HF block:

| HF block | Component | File |
|---|---|---|
| cx-head (logo, language, menu button) | CustomerHeader, LanguageSwitch inside CustomerShell | components/layout/CustomerHeader, LanguageSwitch, CustomerShell |
| cx-center, cx-avatar xl, cx-title, cx-sub | WelcomePage (body) | features/auth/components/WelcomePage |
| cx-asst (assistant name and text) | AssistantGreeting | components/shared/AssistantGreeting |
| cx-chips, cx-pill (dealer line) | DealerLine | features/auth/components/DealerLine |
| cx-note | WelcomePage (note text from UseText) | features/auth/components/WelcomePage |
| cx-action, cx-btn, cx-btn sec | ActionBar | components/ui/ActionBar |
| cx-alert info | AlertBanner (inactive dealer, entry error) | components/ui/AlertBanner |

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS01-007-FE-01 | `frontend/src/app/(public)/page.tsx` | WelcomeRoute: render | - | none | replace |
| ST-CUS01-007-FE-02 | `frontend/src/features/auth/components/WelcomePage/WelcomePage.tsx` | WelcomePage: render | 01-03 | API-AUTH-09 | new |
| ST-CUS01-007-FE-03 | `frontend/src/features/auth/components/DealerLine/DealerLine.tsx` | DealerLine: render | - | API-AUTH-09 | new |
| ST-CUS01-007-FE-04 | `frontend/src/features/auth/hooks/useEntry.ts` | useEntry: query | - | API-AUTH-09 | new |
| ST-CUS01-007-FE-05 | `frontend/src/features/auth/services/entry.service.ts` | EntryApi: resolve | - | API-AUTH-09 | new |
| ST-CUS01-007-FE-06 | `frontend/src/features/auth/services/profile.service.ts` | ProfileApi: saveLanguage | - | API-AUTH-10 | new |
| ST-CUS01-007-FE-07 | `frontend/src/features/auth/types/auth.types.ts` | AuthTypes: define | - | none | new |
| ST-CUS01-007-FE-08 | `frontend/src/features/auth/index.ts` | AuthFeatureDoor: export | - | none | extend |
| ST-CUS01-007-FE-09 | `frontend/src/resources/en/auth.ts` | AuthTextEn: strings | - | none | new |
| ST-CUS01-007-FE-10 | `frontend/src/resources/hi/auth.ts` | AuthTextHi: strings | - | none | new |
| ST-CUS01-007-FE-11 | `frontend/src/lib/use-text.ts` | UseText: useText | - | none | new |
| ST-CUS01-007-FE-12 | `frontend/src/lib/api-client.ts` | ApiClient: get, post, put, patch | - | none | new |
| ST-CUS01-007-FE-13 | `frontend/src/lib/idempotency-key.ts` | IdempotencyKey: create | - | none | new |
| ST-CUS01-007-FE-14 | `frontend/src/providers/tenant.provider.tsx` | TenantProvider: setLook, look | - | API-AUTH-09 | new |
| ST-CUS01-007-FE-15 | `frontend/src/components/layout/CustomerShell/CustomerShell.tsx` | CustomerShell: render | - | none | new |
| ST-CUS01-007-FE-16 | `frontend/src/components/layout/CustomerHeader/CustomerHeader.tsx` | CustomerHeader: render | - | none | new |
| ST-CUS01-007-FE-17 | `frontend/src/components/layout/LanguageSwitch/LanguageSwitch.tsx` | LanguageSwitch: render | - | API-AUTH-10 | new |
| ST-CUS01-007-FE-18 | `frontend/src/components/shared/AssistantGreeting/AssistantGreeting.tsx` | AssistantGreeting: render | - | none | new |
| ST-CUS01-007-FE-19 | `frontend/src/components/ui/ActionBar/ActionBar.tsx` | ActionBar: render | - | none | new |
| ST-CUS01-007-FE-20 | `frontend/src/components/ui/AlertBanner/AlertBanner.tsx` | AlertBanner: render | - | none | new |
| ST-CUS01-007-FE-21 | `frontend/src/store/language.store.ts` | LanguageStore: set, current | - | none | new |
| ST-CUS01-007-FE-22 | `frontend/src/constants/addressMap.ts` | AddressMap: routes | - | none | extend |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| WelcomeRoute.render | Read dealerToken and lang from the URL (never from storage), render WelcomePage inside CustomerShell. A route holds no logic (F1). | WelcomePage.render |
| WelcomePage.render | 1 useEntry calls EntryApi.resolve (ApiClient). 2 On a resolved dealer show logo, programme name, assistant greeting, dealer name (DealerLine), Get started and I already registered (ActionBar). 3 On 404 or DEALER_INACTIVE show AlertBanner and **do not offer Get started**. 4 **Every server or URL value is shown through OutputEncoder.render (plain text)**. 5 Hindi: LanguageSwitch sets LanguageStore; all text from UseText. | EntryApi.resolve, TenantProvider.setLook, OutputEncoder.render, UseText.useText |
| ApiClient.post | Add the Idempotency-Key (IdempotencyKey.create, kept per action), send cookies, map the standard error body to an ApiError; on 401 call the session-ended handler (EPIC-CUS-02). | IdempotencyKey.create |

### Slice 8: Registration screen (CUS-02) (US-CUS01-008)

Story: Customer registers with name, number and agreement. Size: High. Layer: front end. Contract: API-AUTH-01, API-AUTH-02 (clients). Criteria served: 02-01, 02-04 (AC-SEC-CUS-nn).

HF screens and states of this slice (the HF pages are the design; the stylesheet port and the shared frame come from the foundation rows of slice 7):

| HF screen | States drawn | Link to the HF page |
|---|---|---|
| CUS-02 Registration (main) | dealer line, name, mobile, agree box, Send code | docs/HF-Mockups/HighFidelity/05-Customer/HF-CUS-02-registration-name-and-mobile-number.html |
| CUS-02 Mobile number already registered | alert and Send me a code to sign in | docs/HF-Mockups/HighFidelity/05-Customer/HF-CUS-02-registration-name-and-mobile-number.html#mobile-number-already-registered |
| CUS-02 Text message could not be sent | alert, Try again, Change number | docs/HF-Mockups/HighFidelity/05-Customer/HF-CUS-02-registration-name-and-mobile-number.html#text-message-could-not-be-sent |

Component per HF block:

| HF block | Component | File |
|---|---|---|
| cx-head with cx-back | CustomerHeader (back arrow) | components/layout/CustomerHeader |
| cx-asst compact | AssistantGreeting (compact) | components/shared/AssistantGreeting |
| cx-field, cx-label, cx-input-wrap, cx-prefix, cx-err | FormField | components/ui/FormField |
| cx-check, cx-link (Read what you agree to) | AgreeCheck | features/auth/components/AgreeCheck |
| cx-alert warn, err | AlertBanner | components/ui/AlertBanner |
| cx-action, cx-btn | ActionBar | components/ui/ActionBar |

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS01-008-FE-01 | `frontend/src/app/(public)/register/page.tsx` | RegisterRoute: render | - | none | new |
| ST-CUS01-008-FE-02 | `frontend/src/features/auth/components/RegisterPage/RegisterPage.tsx` | RegisterPage: render, submit | 02-01, 02-04 | API-AUTH-01, API-AUTH-02 | new |
| ST-CUS01-008-FE-03 | `frontend/src/features/auth/components/AgreeCheck/AgreeCheck.tsx` | AgreeCheck: render | - | none | new |
| ST-CUS01-008-FE-04 | `frontend/src/components/ui/FormField/FormField.tsx` | FormField: render | - | none | new |
| ST-CUS01-008-FE-05 | `frontend/src/features/auth/hooks/useRegister.ts` | useRegister: submit | - | API-AUTH-01 | new |
| ST-CUS01-008-FE-06 | `frontend/src/features/auth/hooks/useRequestCode.ts` | useRequestCode: send | - | API-AUTH-02 | new |
| ST-CUS01-008-FE-07 | `frontend/src/features/auth/services/registration.service.ts` | RegistrationApi: register | - | API-AUTH-01 | new |
| ST-CUS01-008-FE-08 | `frontend/src/features/auth/services/code-request.service.ts` | CodeRequestApi: request | - | API-AUTH-02 | new |
| ST-CUS01-008-FE-09 | `frontend/src/features/auth/schemas/registerSchema.ts` | RegisterSchema: parse | - | API-AUTH-01 | new |
| ST-CUS01-008-FE-10 | `frontend/src/store/registration-draft.store.ts` | RegistrationDraftStore: save, read, clear | - | none | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| RegisterPage.submit | 1 RegisterSchema.parse (name 2 to 80, ten digits with optional +91, box ticked) shows the field messages and sends nothing when wrong. 2 **Disable the button on the first tap and reuse the same Idempotency-Key until the answer arrives** (no second registration or text message). 3 RegistrationApi.register then CodeRequestApi.request with the registrationId. 4 alreadyRegistered true: show the registered message and Send me a code to sign in. 5 503 or a failed hand-off: show the text-message-failed alert with Try again and Change number. 6 **Name and number come back only as plain text through OutputEncoder.render.** | RegisterSchema.parse, IdempotencyKey.create, RegistrationApi.register, CodeRequestApi.request, OutputEncoder.render |
| RegisterPage.render | Dealer line read-only (DealerLine), Name, Mobile number with +91 prefix, AgreeCheck with the link Read what you agree to (opens the consent route; the draft is saved first), ActionBar. Hindi labels from UseText. Usable at 390 px and on the kiosk touch screen (F21). | FormField.render, AgreeCheck.render, DealerLine.render, RegistrationDraftStore.save |

### Slice 9: Consent screen (CUS-03) (US-CUS01-009)

**Changed on 28 Dec 2026 (DEF-CUS-009, S4): Pin, shield and arrow icons differ.** `AlertBanner` takes an optional `icon`. `DealerLine` passes the pin of HF-CUS-02, `ConsentPage` the shield of HF-CUS-03, and the link Read the full text gets the down arrow of HF-CUS-03.

**Changed on 28 Dec 2026 (DEF-CUS-001, S1): The production build fails on five routes.** Every route that reads the address values of the request draws the part that reads them inside `<Suspense>` (welcome, registration, consent, code, lesson). The signed-in layout puts `IdleGuard` inside `<Suspense>`, because it reads the path, which is not known at build time on the lesson route. The fallback is the empty page column.

Story: Customer reads what the programme keeps and chooses. Size: Medium. Layer: front end. Contract: API-AUTH-08 (client). Criteria served: 03-06 (AC-SEC-CUS-nn).

HF screens and states of this slice (the HF pages are the design; the stylesheet port and the shared frame come from the foundation rows of slice 7):

| HF screen | States drawn | Link to the HF page |
|---|---|---|
| CUS-03 Consent (main) | summary, three choices, never-kept note, Read the full text, Back to registration | docs/HF-Mockups/HighFidelity/05-Customer/HF-CUS-03-consent.html |
| CUS-03 Hindi text | all text in Hindi | docs/HF-Mockups/HighFidelity/05-Customer/HF-CUS-03-consent.html#hindi-text |
| CUS-03 Full text failed to load | message, Try again | docs/HF-Mockups/HighFidelity/05-Customer/HF-CUS-03-consent.html#full-text-failed-to-load |

Component per HF block:

| HF block | Component | File |
|---|---|---|
| cx-card (the three choices) | ConsentChoices | features/auth/components/ConsentChoices |
| cx-note, cx-link ft (full text) | FullTextPanel | features/auth/components/FullTextPanel |
| cx-alert err (load failed) | AlertBanner | components/ui/AlertBanner |
| cx-asst compact, cx-title | AssistantGreeting, ConsentPage | components/shared/AssistantGreeting |
| cx-action, cx-btn sec | ActionBar | components/ui/ActionBar |

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS01-009-FE-01 | `frontend/src/app/(public)/consent/page.tsx` | ConsentRoute: render | - | none | new |
| ST-CUS01-009-FE-02 | `frontend/src/features/auth/components/ConsentPage/ConsentPage.tsx` | ConsentPage: render | 03-06 | API-AUTH-08 | new |
| ST-CUS01-009-FE-03 | `frontend/src/features/auth/components/ConsentChoices/ConsentChoices.tsx` | ConsentChoices: render, toggle | - | none | new |
| ST-CUS01-009-FE-04 | `frontend/src/features/auth/components/FullTextPanel/FullTextPanel.tsx` | FullTextPanel: render | - | API-AUTH-08 | new |
| ST-CUS01-009-FE-05 | `frontend/src/features/auth/hooks/useConsentNotice.ts` | useConsentNotice: query | - | API-AUTH-08 | new |
| ST-CUS01-009-FE-06 | `frontend/src/features/auth/services/consent.service.ts` | ConsentApi: notice, withdraw | - | API-AUTH-08, API-AUTH-07 | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| ConsentPage.render | 1 useConsentNotice calls ConsentApi.notice in the chosen language. 2 Show summary, three choices (the learning record ticked, marked needed and locked), the never-kept note (nothing about children, no identity document number, no face or voice recording), the note on changing choices later, and Read the full text. 3 **All text from the server is shown as plain text through OutputEncoder.render.** 4 Back to registration or the back arrow saves the choices in RegistrationDraftStore. | ConsentApi.notice, OutputEncoder.render, ConsentChoices.render, RegistrationDraftStore.save |
| FullTextPanel.render | Load the full text on tap; if it cannot be loaded show the message with Try again and Back to registration (state CUS-03 full text failed to load). | ConsentApi.notice, AlertBanner.render |

### Slice 10: Enter the code screen (CUS-04) (US-CUS01-010)

**Changed on 28 Dec 2026 (DEF-CUS-016, S3): The code screen did not know the device kind.** `CodePage` takes the device kind from the entry answer (`device: "kiosk"`) and stores the session as a kiosk session.

**Changed on 28 Dec 2026 (DEF-CUS-015, S3): The code screen promised three new codes.** Owner decision on open point P-4: the limit stays 5 requests an hour per number. The note under Resend code now says that the number of new codes is limited, without a figure. The line "New codes left today" of the mock-up is not built.

Story: Customer enters the code and signs in. Size: High. Layer: front end. Contract: API-AUTH-02, API-AUTH-03 (clients). Criteria served: 04-03, 04-08 (AC-SEC-CUS-nn).

HF screens and states of this slice (the HF pages are the design; the stylesheet port and the shared frame come from the foundation rows of slice 7):

| HF screen | States drawn | Link to the HF page |
|---|---|---|
| CUS-04 Enter the code (main) | six boxes, Resend code with countdown, Verify, Change number | docs/HF-Mockups/HighFidelity/05-Customer/HF-CUS-04-enter-the-code.html |
| CUS-04 Code expired | expired message, Send a new code | docs/HF-Mockups/HighFidelity/05-Customer/HF-CUS-04-enter-the-code.html#code-expired |
| CUS-04 Too many wrong codes | locked message, countdown, boxes disabled | docs/HF-Mockups/HighFidelity/05-Customer/HF-CUS-04-enter-the-code.html#too-many-wrong-codes |

Component per HF block:

| HF block | Component | File |
|---|---|---|
| cx-otp, cx-otp-box (bad, dis) | OtpBoxes | features/auth/components/OtpBoxes |
| cx-link (Resend with countdown) | ResendLink | features/auth/components/ResendLink |
| cx-err, cx-alert warn | AlertBanner, FormField error | components/ui/AlertBanner |
| cx-asst compact, cx-sub | AssistantGreeting, CodePage | components/shared/AssistantGreeting |
| cx-action, cx-btn (Verify) | ActionBar | components/ui/ActionBar |

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS01-010-FE-01 | `frontend/src/app/(public)/code/page.tsx` | CodeRoute: render | - | none | new |
| ST-CUS01-010-FE-02 | `frontend/src/features/auth/components/CodePage/CodePage.tsx` | CodePage: render, submit | 04-03 | API-AUTH-03 | new |
| ST-CUS01-010-FE-03 | `frontend/src/features/auth/components/OtpBoxes/OtpBoxes.tsx` | OtpBoxes: render, onPaste | - | none | new |
| ST-CUS01-010-FE-04 | `frontend/src/features/auth/components/ResendLink/ResendLink.tsx` | ResendLink: render | - | API-AUTH-02 | new |
| ST-CUS01-010-FE-05 | `frontend/src/features/auth/hooks/useVerifyCode.ts` | useVerifyCode: submit | - | API-AUTH-03 | new |
| ST-CUS01-010-FE-06 | `frontend/src/features/auth/hooks/useCountdown.ts` | useCountdown: tick | - | none | new |
| ST-CUS01-010-FE-07 | `frontend/src/features/auth/services/sign-in.service.ts` | SignInApi: verify | - | API-AUTH-03 | new |
| ST-CUS01-010-FE-08 | `frontend/src/features/auth/schemas/codeSchema.ts` | CodeSchema: parse | 04-08 | API-AUTH-03 | new |
| ST-CUS01-010-FE-09 | `frontend/src/store/session.store.ts` | SessionStore: set, clear | - | none | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| CodePage.submit | 1 CodeSchema.parse: **only six digits are sent** (anything else typed or pasted is dropped). 2 SignInApi.verify with the registrationId from the registration draft. 3 On success SessionStore.set and open the home screen. 4 CODE_WRONG: message That code is not right, boxes cleared, tries left. 5 CODE_EXPIRED: This code has expired and Send a new code. 6 CODE_LOCKED: Too many wrong codes with a countdown, boxes and Verify disabled. 7 **Each message is the fixed text for its state; it never shows the code or says whether an account exists.** | CodeSchema.parse, SignInApi.verify, SessionStore.set, UseText.useText |
| ResendLink.render | Countdown from resendAfterSeconds (useCountdown); not tappable until zero; at the hourly limit show the wait message; Resend uses useRequestCode (slice 8). Change number returns to registration with the name kept. | useCountdown.tick, useRequestCode.send |
| OtpBoxes.render | Six single-digit boxes, focus moves on, a pasted six-digit code fills all boxes, backspace goes back. | none |

### Slice 11: Text message send job (the connector hand-off) (US-CUS01-011)

Story: Text message provider delivers the one-time code. Size: Medium. Layer: back end. Contract: none (internal; US-CUS01-011). Criteria served: 01-X-01, 01-X-04, 02-06 (AC-SEC-CUS-nn).

This story is an integration story; its classes are back-end code (kind BE) and the alarm rule is an infrastructure item (kind IN). The provider is the tenant's choice; delivery receipts are not used (TBD-CUS01-05).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS01-011-BE-01 | `backend/libs/messaging/src/services/sms-send-job.service.ts` | SmsSendJob: handle, onDeadLetter | 01-X-01, 01-X-04, 02-06 | none (outbox effect sms.send-code) | new |
| ST-CUS01-011-BE-02 | `backend/libs/messaging/src/ports/text-message.port.ts` | TextMessagePort: isConfigured, send | - | none | new |
| ST-CUS01-011-BE-03 | `backend/libs/messaging/src/ports/text-message.fakes.ts` | InMemoryTextMessage: isConfigured, send, seed, failNext | - | none (test) | new |
| ST-CUS01-011-BE-04 | `backend/libs/messaging/src/services/sms-template.service.ts` | SmsTemplate: render | - | none | new |
| ST-CUS01-011-BE-05 | `backend/libs/messaging/src/errors/connector-not-configured.exception.ts` | ConnectorNotConfiguredException: (503) | - | API-AUTH-02 | new |
| ST-CUS01-011-BE-06 | `backend/libs/messaging/src/errors/provider-failed.exception.ts` | ProviderFailedException: (neutral failure) | - | none | new |
| ST-CUS01-011-IN-01 | `infra/monitoring/sms-dead-letter-alarm.tf` | SmsDeadLetterAlarm: alarmOnThreshold | - | none | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| SmsSendJob.handle | 1 Read the outbox entry; decrypt the code with FieldCipher.decrypt. 2 SmsTemplate.render in the customer's language ({blue}wording suggested: programme name, the six digits, the life in minutes{/blue}). 3 TextMessagePort.send; the adapter reads the tenant's connector settings and **keys from the secret service (KeyServicePort.getKey), never from the repository, log or response** and calls the provider through OutsideCallClient.call (time limit, retry with growing waits, breaker). 4 On success mark done and clear the stored code. 5 **On failure map to ProviderFailedException with no provider detail; the dispatcher retries up to three times.** 6 No code or provider text goes to a log (MaskedLogger). | FieldCipher.decrypt, SmsTemplate.render, TextMessagePort.send, KeyServicePort.getKey, OutsideCallClient.call, OutboxDispatcher.dispatch, MaskedLogger.error |
| SmsSendJob.onDeadLetter | After the third failure: OneTimeCodeRepository.markUnsent (so that **no usable code exists that was never sent**), SecurityEventEmitter.emit raises the alarm, the entry stays visible with the attempts. | OneTimeCodeRepository.markUnsent, SecurityEventEmitter.emit, OutboxEntryRepository.markFailed, RetryPolicy.canRetry |

## 7. Contract ownership

| Contract | Owner story | Use in this epic |
|---|---|---|
| API-AUTH-09 entry (public) | US-CUS01-001 | EntryController, EntryResolver (slice 1) |
| API-AUTH-08 consent notice (public), API-AUTH-07 withdrawal (signed in) | US-CUS01-002 | ConsentController, ConsentService (slice 2) |
| API-AUTH-01 register (public) | US-CUS01-003 | RegistrationController, RegistrationService (slice 3) |
| API-AUTH-02 request code (public) | US-CUS01-004 | OneTimeCodeController, OneTimeCodeService (slice 4) |
| API-AUTH-03 verify code and start session (public) | US-CUS01-005 | SignInController, CodeVerificationService, CustomerSessionService (slice 5) |
| API-AUTH-10 save language (signed in) | US-CUS01-006 | ProfileController, CustomerProfileService (slice 6) |
| API-AUTH-04 refresh, API-AUTH-05 end, API-AUTH-06 read session | US-CUS02-003, 002, 001 | Owned by EPIC-CUS-02; they call `CustomerSessionService.end` and the platform session classes written here and in LLD-EPIC-PLT-01 |
| Standard error body, session cookies, idempotency | Contract files and LLD-EPIC-PLT-01 | Reused |

## 7a. Security controls (OWASP control table)

One row per control, grouped under A01 to A10, for every `AC-SEC-CUS-...` criterion of the stories of this epic. Most rows say `Reuse` and name the platform class and method of LLD-EPIC-PLT-01; the Class.method and the sub-task are those of this epic's own slice that calls or configures the class. Rows marked `New` are for a control the platform does not give (also listed in section 3). A criterion used by two stories (for example a back-end story and its screen) has one row for each.

| Code | Control (plain words) | Story or contract | Class.method | Sub-task | Epic criterion | Reuse or new |
|---|---|---|---|---|---|---|
| A01 | The welcome entry is served without a session because it is on the written public-route list; no other customer route opens without a valid token | US-CUS01-001 | EntryController.resolve | ST-CUS01-001-BE-01 | AC-SEC-CUS-01-01 | Reuse PublicRouteList.isPublic (LLD-EPIC-PLT-01) |
| A01 | A dealer token changed by hand gives no tenant or dealer data and the standard error | US-CUS01-001 | EntryResolver.resolve | ST-CUS01-001-BE-04 | AC-SEC-CUS-01-02 | Reuse HmacSigner.verify (LLD-EPIC-PLT-01) |
| A01 | A register call without the signed dealer token, or with one of another tenant, is refused and written to the security log | US-CUS01-003 | RegistrationService.register | ST-CUS01-003-BE-04 | AC-SEC-CUS-02-05 | Reuse AuditWriter.recordRefusal (LLD-EPIC-PLT-01) |
| A01 | The consent text is public; a withdrawal without a valid session is refused | US-CUS01-002 | ConsentController.withdraw | ST-CUS01-002-BE-01 | AC-SEC-CUS-03-01 | Reuse RouteGuard.canActivate (LLD-EPIC-PLT-01) |
| A01 | A withdrawal for another customer's record is refused and nothing changes (customer taken from the token only) | US-CUS01-002 | ConsentService.withdraw | ST-CUS01-002-BE-06 | AC-SEC-CUS-03-02 | Reuse BaseModel.forTenant (LLD-EPIC-PLT-01) |
| A01 | A staff access token sent to a customer route is refused because the audiences differ | US-CUS01-005 | CustomerSessionService.start | ST-CUS01-005-BE-05 | AC-SEC-CUS-04-11 | Reuse AccessTokenService.issue (LLD-EPIC-PLT-01) |
| A02 | Name and mobile number are encrypted with a keyed hash for lookup and are not in logs or error bodies | US-CUS01-003 | FieldCipher.encrypt | ST-CUS01-003-BE-08 | AC-SEC-CUS-02-03 | New (add to platform; uses KeyServicePort and SensitiveFieldList) |
| A02 | Consent records are masked or left out of responses and logs unless the owner asks | US-CUS01-002 | ConsentChoicesTransformer.toResponse | ST-CUS01-002-BE-05 | AC-SEC-CUS-03-04 | Reuse ResponseMapper.map (LLD-EPIC-PLT-01) |
| A02 | The code is made from the secure random source, stored only as a keyed hash and never in a response, log line or error body | US-CUS01-004 | OneTimeCodeHasher.hash | ST-CUS01-004-BE-05 | AC-SEC-CUS-04-01 | Reuse SecureRandom.digits (LLD-EPIC-PLT-01) |
| A02 | The verify response tells browsers and proxies not to store it | US-CUS01-005 | SignInController.verify | ST-CUS01-005-BE-01 | AC-SEC-CUS-04-07 | Reuse NoStoreInterceptor.intercept (LLD-EPIC-PLT-01) |
| A03 | Script text or line breaks in the dealer token or language are plain text and never reach a header | US-CUS01-001 | EntryQueryDto.fields | ST-CUS01-001-BE-02 | AC-SEC-CUS-01-03 | Reuse StrictValidationPipe.transform and SafeHeaderValue.clean (LLD-EPIC-PLT-01) |
| A03 | Dealer token and language shown on the welcome screen are plain text and nothing runs | US-CUS01-007 | WelcomePage.render | ST-CUS01-007-FE-02 | AC-SEC-CUS-01-03 | Reuse OutputEncoder.render (LLD-EPIC-PLT-01) |
| A03 | Name or number with hostile strings is refused or stored as plain text; no query changes | US-CUS01-003 | RegisterDto.fields | ST-CUS01-003-BE-02 | AC-SEC-CUS-02-01 | Reuse StrictValidationPipe.transform (LLD-EPIC-PLT-01) |
| A03 | Name and number shown back are plain text | US-CUS01-008 | RegisterPage.render | ST-CUS01-008-FE-02 | AC-SEC-CUS-02-01 | Reuse OutputEncoder.render (LLD-EPIC-PLT-01) |
| A03 | Tenant consent text with markup or script is returned as plain text | US-CUS01-002 | NoticeTextCleaner.clean | ST-CUS01-002-BE-07 | AC-SEC-CUS-03-06 | New (epic-specific; server side of the platform text rule) |
| A03 | Consent text shown on the screen is plain text | US-CUS01-009 | ConsentPage.render | ST-CUS01-009-FE-02 | AC-SEC-CUS-03-06 | Reuse OutputEncoder.render (LLD-EPIC-PLT-01) |
| A03 | A code that is not six digits is refused naming the field and nothing is checked | US-CUS01-005 | CodeVerifyDto.fields | ST-CUS01-005-BE-02 | AC-SEC-CUS-04-08 | Reuse StrictValidationPipe.transform (LLD-EPIC-PLT-01) |
| A03 | Anything but digits is dropped and only six digits are sent | US-CUS01-010 | CodeSchema.parse | ST-CUS01-010-FE-08 | AC-SEC-CUS-04-08 | New (front end schema) |
| A04 | A threat note lists code guessing, number harvesting and text message pumping with the control for each | US-CUS01-004 | CustomerSignInThreatNote.walkThrough | ST-CUS01-004-IN-01 | AC-SEC-CUS-01-X-03 | Reuse ThreatNoteTemplate.copyFor (LLD-EPIC-PLT-01) |
| A04 | If a step fails after the code record is written, the writes are undone or the job is retried so that no code exists that was never sent | US-CUS01-011 | SmsSendJob.onDeadLetter | ST-CUS01-011-BE-01 | AC-SEC-CUS-01-X-04 | Reuse OutboxDispatcher.dispatch (LLD-EPIC-PLT-01) |
| A04 | A register call sent twice makes no second registration | US-CUS01-003 | RegistrationController.register | ST-CUS01-003-BE-01 | AC-SEC-CUS-02-04 | Reuse IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01) |
| A04 | A double tap on Send code makes no second registration or text message | US-CUS01-008 | RegisterPage.submit | ST-CUS01-008-FE-02 | AC-SEC-CUS-02-04 | New (front end: one Idempotency-Key per action, button disabled) |
| A04 | A withdrawal sent twice has no second effect and shows no error | US-CUS01-002 | ConsentController.withdraw | ST-CUS01-002-BE-01 | AC-SEC-CUS-03-05 | Reuse IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01) |
| A04 | Two verify calls with the same code at the same moment: only one succeeds and one session is issued | US-CUS01-005 | CodeVerificationService.verify | ST-CUS01-005-BE-04 | AC-SEC-CUS-04-05 | Reuse TransactionHelper.run (LLD-EPIC-PLT-01) |
| A04 | If the permission or token check fails inside the server the request is refused, never allowed | US-CUS01-005 | CodeVerificationService.verify | ST-CUS01-005-BE-04 | AC-SEC-CUS-04-10 | Reuse FailClosedRunner.run (LLD-EPIC-PLT-01) |
| A05 | Connector settings and keys are held in the secret service and never in the repository, logs or responses | US-CUS01-011 | SmsSendJob.handle | ST-CUS01-011-BE-01 | AC-SEC-CUS-01-X-01 | Reuse KeyServicePort.getKey (LLD-EPIC-PLT-01) |
| A05 | Code life, tries, wait and requests per hour come from typed central configuration | US-CUS01-004 | OneTimeCodeConfig.values | ST-CUS01-004-BE-11 | AC-SEC-CUS-01-X-02 | New (epic-specific; follows the SecurityConfig pattern) |
| A06 | Libraries and their versions | none | N/A | none | none | Not applicable in this epic: no library is chosen here; the dependency gates of LLD-EPIC-PLT-01 (PipelineGates, RegistryPolicy) apply to every epic |
| A07 | A code request reveals no more than the screen's own states and repeated requests are limited | US-CUS01-004 | OneTimeCodeService.request | ST-CUS01-004-BE-04 | AC-SEC-CUS-02-02 | Reuse NeutralAnswerPolicy.respond (LLD-EPIC-PLT-01) |
| A07 | Code requests over the limit are refused with the standard error that does not say whether the number has an account | US-CUS01-004 | CodeAttemptsPolicy.assertCanRequest | ST-CUS01-004-BE-06 | AC-SEC-CUS-04-02 | Reuse RateLimiter.hit (LLD-EPIC-PLT-01) |
| A07 | A wrong, expired, used or locked code message reveals neither the correct code nor the account state | US-CUS01-005 | CodeVerificationService.verify | ST-CUS01-005-BE-04 | AC-SEC-CUS-04-03 | Reuse NeutralAnswerPolicy.respond (LLD-EPIC-PLT-01) |
| A07 | The screen shows only the fixed text of each code state | US-CUS01-010 | CodePage.submit | ST-CUS01-010-FE-02 | AC-SEC-CUS-04-03 | New (front end: fixed text per state) |
| A07 | Cookies are http-only, secure and same-site and a new session value is issued; an old one no longer works | US-CUS01-005 | CustomerSessionService.start | ST-CUS01-005-BE-05 | AC-SEC-CUS-04-04 | Reuse SessionCookieWriter.write (LLD-EPIC-PLT-01) |
| A07 | An ended session (idle, longest time, exit) is revoked, removed from the active list and audited | US-CUS01-005 | CustomerSessionService.end | ST-CUS01-005-BE-05 | AC-SEC-CUS-04-06 | Reuse SessionEnd.end (LLD-EPIC-PLT-01) |
| A08 | Integrity of files, updates and data in transit between parts | none | N/A | none | none | Not applicable in this epic: no file upload, no signed document and no inbound call; the signed dealer token is checked as a control under A01 |
| A09 | A registration writes an audit entry with the masked number, choices, time and result | US-CUS01-003 | RegistrationService.register | ST-CUS01-003-BE-04 | AC-SEC-CUS-02-07 | Reuse AuditWriter.record (LLD-EPIC-PLT-01) |
| A09 | Every consent choice and withdrawal writes an audit entry that cannot be changed | US-CUS01-002 | ConsentService.withdraw | ST-CUS01-002-BE-06 | AC-SEC-CUS-03-03 | Reuse AuditWriter.record (LLD-EPIC-PLT-01) |
| A09 | Every sign-in success, failure and lock-out is audited with the masked number; repeated failures raise an alert | US-CUS01-005 | CodeVerificationService.verify | ST-CUS01-005-BE-04 | AC-SEC-CUS-04-09 | Reuse AuditWriter.record (LLD-EPIC-PLT-01) |
| A10 | The provider call times out, is retried within the limit and shows no provider detail to the customer | US-CUS01-011 | SmsSendJob.handle | ST-CUS01-011-BE-01 | AC-SEC-CUS-02-06 | Reuse OutsideCallClient.call (LLD-EPIC-PLT-01) |

31 criteria are placed in 37 control rows (a criterion used by two stories has one row for each story's class); 2 codes are N/A with a reason. The platform classes are not redesigned; the proof for each row is the security test of its criterion (`S`), run in the build.

## 8. Integration and Dependencies

### 8.1 What this epic needs from others

| Need | Status | Where used | How reached | Stand-in until it exists |
|---|---|---|---|---|
| Signed dealer token and its public key or secret | Written: LLD-EPIC-TEN-02, DealerTokenService (ST-TEN02-004-BE-01) | Slices 1, 3 | `DealerTokenPort.verify` | `InMemoryDealerTokenVerifier` |
| Kiosk record | Written: LLD-EPIC-TEN-02, KioskRegistrationService (ST-TEN02-007-BE-04); the operation is TBD-TEN02-06 there | Slice 1 | `KioskRegistrationPort.registerOnce` | `InMemoryKioskRegistration` |
| Tenant look, languages, idle times, retention | Written: LLD-EPIC-TEN-01, TenantSettingsReader (ST-TEN01-001-BE-07) | Slices 1, 5; EPIC-CUS-02 | `TenantSettingsPort` | `InMemoryTenantSettings` with the defaults 90 and 20 seconds |
| Text message connector (choice, secret, provider call) | Written: LLD-EPIC-INT-02, ConnectorTextMessage (ST-INT02-006-BE-08); provider and sender still awaited (Q-003, D-09) | Slices 4, 11 | `TextMessagePort` | `InMemoryTextMessage`; send job tests use `failNext` |
| Tenant on a public route | Answered by LLD-EPIC-PLT-02 for host, code and key id; this epic adds `PublicTenantResolver` for the signed dealer token and registration handle {blue}(point P-7){/blue} | Slices 1, 3, 4, 5 | `PublicRoutes.tenantFrom` read by the platform interceptor | Tests set the tenant directly |
| Consent wording of the tenant (TBD-CUS01-01) | TBD-Future | Slice 2 | Row in `consent_notice` | Sample text from `ConsentNoticeSeed` |
| Menu screen that calls the withdrawal (TBD-CUS01-02) | Written: LLD-EPIC-CUS-02 (menu, WF-20) | Slices 2, 9 | `ConsentApi.withdraw` | The operation is ready and marked internal |
| Platform security classes | Confirmed (LLD-EPIC-PLT-01) | Every slice | Class and method in section 7a | Not needed (the LLD exists) |

### 8.2 What other epics need from this one

**EPIC-CUS-02** (session read, end, refresh, progress) calls `CustomerSessionService.end`, `CustomerRepository`, `SessionStore`, `ApiClient`, `CustomerShell`, `useCountdown`, `TenantSettingsPort`. **Message epics** (certificate message job, rewards) call `ConsentService.isGiven` before any message and `TextMessagePort.send`. **Every customer epic** uses `CustomerShell`, `CustomerHeader`, `LanguageSwitch`, `AssistantGreeting`, `FormField`, `AlertBanner`, `ActionBar`, `ApiClient`, `UseText` and `IdempotencyKey`. **EPIC-TEN-02** implements `DealerTokenPort` and `KioskRegistrationPort`; **EPIC-TEN-01** implements `TenantSettingsPort`; **EPIC-INT-02** implements `TextMessagePort`. The classes are listed in the register of section 3.

### 8.3 Risks

| Risk | Effect | Answer |
|---|---|---|
| The tenant on a public route depends on a signed value we do not make | A wrong or missing token resolves no tenant; no data is read | Fail closed (`FailClosedRunner`); `PublicTenantResolver` refuses and logs; stand-ins in tests |
| Text message pumping and number harvesting | Cost and privacy | 30 second wait, 5 an hour per number, address limit, neutral answer, alarm on dead letters (threat note in slice 4) |
| The code sits briefly in the outbox payload so that the job can send it | The code is in a table for the life of the job | Stored encrypted (`FieldCipher`); cleared when done; {blue}request to the platform: an option on the outbox repository to clear a payload when marked done (P-6){/blue} |
| Two kinds of device from one number | Customer ID must be the same on kiosk and phone | Customer found by the keyed hash of the number inside the tenant (slice 5); the same Customer ID is returned |
| Text message provider not chosen yet (Q-003) | No real code can be sent | Port and stand-in; the tenant sets the connector later; the request is refused with an alarm until then |

## 9. Build order

By dependency, not by story number (sprint allocation comes at sprint planning).

| Step | What | Slices | Needs |
|---|---|---|---|
| 1 | Settings and ports with stand-ins: `OneTimeCodeConfig`, `DealerTokenPort`, `KioskRegistrationPort`, `TenantSettingsPort`, `TextMessagePort`; `FieldCipher` | 1, 4, 11 (parts) | LLD-EPIC-PLT-01 steps 1 to 3 |
| 2 | Models, repositories and the three migrations; `RegistrationHandle`, `MobileNumberPolicy`, `MobileLookupHasher` | 2, 3, 4 | step 1 |
| 3 | Entry, tenant resolver, consent notice | 1, 2 | step 2 |
| 4 | Register, request code, send job | 3, 4, 11 | steps 2 and 3 |
| 5 | Verify, customer, session start and end | 5 | step 4 and the platform session classes (LLD-EPIC-PLT-01 step 4) |
| 6 | Save language | 6 | step 5 |
| 7 | Front-end foundation rows, then welcome, registration, consent, code screens | 7, 8, 9, 10 | contracts of steps 3 to 6 or their stubs (parallel from step 1) |
| 8 | Sign-in journey test, tenancy probe list, threat note | 4, 5, 3 | steps 5 and 7 |

## 10. Test plan summary

Counted from the stories: 11 stories, 105 acceptance criteria (31 of them security criteria). The security tests (S) come one per control row of section 7a; the stories' own test plans give the rest.

| Type | Tool | Count | Where the result goes |
|---|---|---|---|
| Unit (J) | Vitest, `*.spec.ts` beside the class | 107 files (one per class with logic) | test results folder of the module |
| API (P) | Vitest with supertest, `backend/tests/api` | 7 operations x the cases of the stories (counted at sub-task step) | same |
| Contract (C) | contract test of the API rules | 7 (API-AUTH-01, 02, 03, 07, 08, 09, 10) | same |
| End-to-end (E) | Playwright, `backend/tests/e2e` and `frontend/tests/e2e` | 1 journey WF-02 to WF-04 (register, code, sign in; kiosk and phone), plus the already-registered and expired paths | same |
| UX | `frontend/tests/ux` | 12 (one per HF state of CUS-01 to CUS-04: 3 + 3 + 3 + 3), at 390 px and 1440 px, English and Hindi | same |
| Workflow (WF-) and integration (IT-) | the owning epics | W5 steps s1 to s9 take part; the end-to-end test of EPIC-TEN-02 (US-TEN02-008) calls `EntryResolver` | - |
| Security (S) | the tests of section 7a, `backend/tests/rbac`, `backend/tests/tenancy`, header and cookie tests | 37 (one per control row) | same |

The dedicated OWASP (O), negative-case (N) and performance (F) suites are listed by name once their skills exist: {blue}O: the 31 criteria; N: one per refusal row of the steps tables; F: code request and verify at the limits{/blue}.

## 11. Open points

{blue}Each point has a suggested answer; none is confirmed.{/blue}

| # | Point | Suggested answer |
|---|---|---|
| P-1 | Which service holds the device kind (kiosk or phone) at sign-in? The contract has no input for it. | {blue}The signed dealer token of a kiosk carries a kiosk id; `DealerTokenPort.verify` returns it; the registration stores `device_kind`; the session takes it (feeds `deviceKind` of API-AUTH-06){/blue}. Owner: EPIC-TEN-02 and EPIC-CUS-02 |
| P-2 | `FieldCipher` (field encryption) is not in the platform register | Add it to LLD-EPIC-PLT-01 (libs/infrastructure, methods encrypt, decrypt); here it is marked New |
| P-3 | `TextMessagePort`, `TenantSettingsPort`, `DealerTokenPort`, `KioskRegistrationPort` are written here as stand-ins | Accept; the owner epics implement them and may move the port file with the same methods |
| P-4 | Front-end foundation pieces (`ApiClient`, `UseText`, `TenantProvider`, shell, `FormField`, `AlertBanner`, `ActionBar`) have no owner. LLD-EPIC-CUS-02, CUS-03, CUS-04 and CUS-06 now cite them as written here (slice 7), as do TEN-01 and TEN-02 | Accept slice 7 as the owner until a foundation epic exists; CUS-03, 04 and 06 cite LLD-EPIC-CUS-01 slice 7 |
| P-5 | Numbers for the code: 6 digits, 5 minutes, 5 tries, 30 seconds, 5 requests an hour | Suggested in the stories; kept in `OneTimeCodeConfig`; confirm with the tenant |
| P-6 | The code is kept encrypted in the outbox payload until sent | Ask the platform for a clear-payload option on `OutboxEntryRepository.markDone`; until then `SmsSendJob` clears it |
| P-7 | `PublicRoutes` (LLD-EPIC-PLT-01) needs a field `tenantFrom` (dealerToken, registration, host, code, keyId) and `TenantContextInterceptor` must call `PublicTenantResolver` for the first two and `TenantResolverPort` (LLD-EPIC-PLT-02) for the rest | Accept; five lines added by slice 1; change to the platform interceptor for the owner to confirm |
| P-8 | Registration handle is a signed opaque value, not a plain id | Accept; keeps the tenant filter working before sign-in |
| P-9 | Structure v0.6 lists `code-sender.port.ts` in identity; this LLD uses the outbox instead | Accept; update structure v0.7 (layer rule B3) |
| P-10 | The full consent wording and the text message wording are samples | Tenant gives the final text (TBD-CUS01-01); stored as data, not code |

## 12. Version history

| Version | Date | Change |
|---|---|---|
| 0.1 | 29 Dec 2026 | First draft (pass 1) |
| 0.1 rev. S17.5 | 28 Dec 2026 | Defect fixes accepted by the owner: DEF-CUS-001, DEF-CUS-002, DEF-CUS-010, DEF-CUS-006, DEF-CUS-003, DEF-CUS-007, DEF-CUS-009, DEF-CUS-011, DEF-CUS-013, DEF-CUS-014, DEF-CUS-015, DEF-CUS-016 (see the notes "Changed on 28 Dec 2026") |
| 0.1 rev. S20.1 | 29 Dec 2026 | Section 3a "Libraries from the HLD" and database items added |
| 0.1 rev. DB-1 | 29 Dec 2026 | Section 5a: schema corrections after the HLD data dictionary check |
| 0.1 rev. S20.7 | 30 Dec 2026 | DEF-CUS-036 (see the note above section 4) |

**Changed on 28 Dec 2026 (DEF-CUS-020, S3): The back button draws a chevron where the mock-ups draw an arrow.** `CustomerHeader` draws the arrow of the mock-up.

**Changed on 28 Dec 2026 (DEF-CUS-022, S4): Base text is 16 px; the mock-ups use 14 px on 22 px.** `body` is 14 px on 22 px.

**Changed on 28 Dec 2026 (DEF-CUS-023, S4): The text of the consent boxes starts 7 px left of the mock-up.** The consent box keeps the side margins of the mock-up.

**Changed on 28 Dec 2026 (DEF-CUS-024, S3): Registration shows a note meant for reviewers about the consent wording.** The note is removed from `RegisterPage`, its text keys and HF-CUS-02.

**Changed on 28 Dec 2026 (DEF-CUS-025, S3): The consent sentence says 'the programme owner' instead of naming the owner.** API-AUTH-09 answers an optional `tenant.ownerName` (tenant settings port and entry transformer). `AgreeCheck` shows it, and 'the programme owner' when the tenant gives none. The legal wording is for the owner to confirm with a legal adviser.

**Changed on 28 Dec 2026 (DEF-CUS-026, S2): The consent screen says choices can be changed from the menu; the menu has no such option.** The line is removed from `ConsentPage`, its text keys and HF-CUS-03.

**Changed on 28 Dec 2026 (DEF-CUS-027, S4): Mock-up 04 did not show the new-code line as the screen says it.** HF-CUS-04 says the line as the screen does, with no decision tag.
