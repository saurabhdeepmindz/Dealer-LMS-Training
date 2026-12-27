# -*- coding: utf-8 -*-
"""Data of the EPIC-CUS-01 LLD. Read by build_lld_cus01.py with lld_cus0102_common.py.
Row = (story_no, path, class, methods, kind, contract, use, action)"""

EPIC = "CUS01"
EPIC_ID = "EPIC-CUS-01"
TITLE = "Welcome, registration, consent and code sign-in"
VERSION = "0.1"
STORIES = "docs/modules/CUS/stories/EPIC-CUS-01-registration-signin/stories.json"
OUT = "docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md"
SCREENS = "CUS-01 Welcome (Hindi, kiosk), CUS-02 Registration (already registered, text message failed), CUS-03 Consent (Hindi, full text failed), CUS-04 Enter the code (expired, too many wrong codes); 12 HF states"
SOURCES = "The epic and its stories; the HF pages of CUS-01 to CUS-04; the Security Baseline LLD (LLD-EPIC-PLT-01, the reuse register); the project structure v0.6; the back-end and front-end scaffold; the HLD; the contract files in docs/openapi; the stories of the neighbouring epics (TEN-02, INT-02, CUS-02, CUS-03, CUS-07) for contract owners"
PHASE_NOTE = "no administrator screen: all four slices of the front end are customer screens (phase 1) and all back-end slices are phase 1"

PURPOSE = ("This is the Low-Level Design of **EPIC-CUS-01**. It designs the four customer screens (welcome, registration, consent, enter the code), the seven operations behind them "
           "(entry from the dealer QR code, consent notice and withdrawal, register, request a code, check the code and start the session, save the language), and the text message send job. "
           "It also **owns the customer sign-in and session classes** that EPIC-CUS-02 and the other customer epics call. They are written once here and listed in the table "
           "**Customer sign-in classes (reuse register)** in section 3. Every security control that the platform already gives (guards, validation, idempotency, rate limit, audit, session cookie, session end, no-store, masking) is **reused** from "
           "LLD-EPIC-PLT-01 and only named here; this LLD does not redesign it.")

APPROACH = [
    "**Reuse first.** The back end and front end are empty scaffolds (each library has only `index.ts` and `module.ts`; the front end has `proxy.ts` and empty `lib` and `components/shared`). Every security class comes from LLD-EPIC-PLT-01; this epic writes only what is specific to its seven operations.",
    "**Thin controllers, small services.** One controller per operation group in `controllers/identity/`, one DTO per operation, one transformer per response (so no secret leaves the server), one service per job. The code check is split from the code request so that no class passes 250 lines.",
    "**The tenant comes from a signed value, never from the customer.** Before sign-in the tenant is fixed by the signed dealer token (entry, register) or by the signed registration handle (request code, check code). `PublicTenantResolver` does this. The three methods of the platform foundation's `TenantResolverPort` (host name, tenant code, key id; LLD-EPIC-PLT-02) do not cover these two signed values, so the platform interceptor picks the resolver from a `tenantFrom` field of `PublicRoutes` (open point P-7).",
    "**One answer for every state.** A number that is new, known or unknown gets the same answer and the same wait; the only place that says more is the screen's own state `alreadyRegistered` (open point P-2 of the stories).",
    "**Assume, never block.** The dealer QR token (TEN-02), kiosk registry (TEN-02), tenant settings (TEN-01), text message connector (INT-02) are reached through ports with stand-ins (section 3.4). Nothing here waits for them.",
    "**All numbers from configuration.** Code length, life, tries, wait and hourly limit are read from `OneTimeCodeConfig` (typed, one place); idle and notice times come from the tenant settings through `TenantSettingsPort` (read by EPIC-CUS-02).",
    "**No personal data in the clear.** Name and mobile number are encrypted; the number is found through a keyed hash; the code is stored only as a keyed hash; none of them appears in a log line, error body or audit entry (the audit entry holds the masked number).",
    "**Wording.** This is the secure coding baseline; nothing here claims a standard or certificate.",
]

SCAFFOLD = [
    ("backend/libs/identity (src/index.ts, src/module.ts)", "Empty export and empty module", "Keep, extend", "Home of every class in slices 1 to 6 (rule B2 folders: services models repositories errors ports policies enums interfaces)"),
    ("backend/libs/messaging, libs/infrastructure, libs/learning", "Same empty shape", "Keep, extend", "`messaging`: send job and text message port (slice 11); `infrastructure`: `FieldCipher` (slice 3)"),
    ("backend/apps/customer-api (main.ts, module.ts, folders with .gitkeep)", "Empty app; folders `controllers dtos guards interceptors services transformer`", "Keep, extend", "Controllers go to `controllers/identity/` (rule B15), DTOs to `dtos/identity/`, transformers to `transformer/`"),
    ("backend/apps/background-worker", "`main.ts`, `module.ts`, `services/.gitkeep`", "Keep (no change in this epic)", "`OutboxProcessor` of LLD-EPIC-PLT-01 runs the send job; this epic only registers a handler"),
    ("backend/config/", "Only `.gitkeep`; `public-routes.ts`, `security.ts`, `env.ts` come from LLD-EPIC-PLT-01", "Extend", "New `one-time-code.ts`; five lines added to `public-routes.ts`"),
    ("backend/migrations/, seeds/, tests/", "Only `.gitkeep`", "Extend", "Three migrations, one seed, the sign-in journey test, the tenancy probe list"),
    ("backend/src (sample Nest app)", "Generator sample", "Keep for now, outside this epic", "Removed when `customer-api` becomes the first running app (noted in LLD-EPIC-PLT-01)"),
    ("frontend/src/app/page.tsx", "Generator sample page", "Replace", "Becomes `app/(public)/page.tsx` (welcome), a thin route (rule F1)"),
    ("frontend/src/app/layout.tsx, globals.css", "Generator layout", "Extend", "Providers (tenant look, data loading) are added; no tenant name in the code (F19)"),
    ("frontend/src/features/auth", "Empty feature folder", "Extend", "WelcomePage, RegisterPage, ConsentPage, CodePage and their hooks, services, schemas (structure v0.6, section 4.1)"),
    ("frontend/src/components/layout, shared, ui", "Empty folders", "Extend", "`CustomerShell`, `CustomerHeader`, `LanguageSwitch` (layout); `AssistantGreeting` (shared); `FormField`, `AlertBanner`, `ActionBar` (ui)"),
    ("frontend/src/lib, store, providers, constants/addressMap.ts, resources", "Empty or stub", "Extend", "`api-client.ts`, `idempotency-key.ts`, `use-text.ts`; `language.store.ts`, `session.store.ts`; `TenantProvider`; routes; English and Hindi text"),
    ("frontend/src/proxy.ts", "Two lines (LLD-EPIC-PLT-01 extends it)", "Keep (no change here)", "Header set and origin check are not this epic's"),
]

PLATFORM_DOMAIN = ("Every back-end item of this epic is **domain** code in `libs/identity` (customers, codes, sessions, consent) with two technical parts: the send job and text message port in `libs/messaging`, and `FieldCipher` in `libs/infrastructure`. "
                   "The platform controls are **reused**, not copied. Items that the platform does not give are marked New in section 7a: `FieldCipher` (field encryption; {blue}suggested to add to the platform because staff and dealer data need it too{/blue}), `NoticeTextCleaner`, `OneTimeCodeConfig`, and four front-end helpers.")

HINTS = [
    ("EntryResolver (libs/identity; apps/customer-api auth module)", "EntryResolver in `libs/identity/src/services`; controller `EntryController` in `controllers/identity`", "Structure v0.6 groups controllers by module (B15); the app has no 'auth module' folder"),
    ("ForbiddenRecordException (story 002)", "AccessDeniedException of LLD-EPIC-PLT-01", "The platform class is made for a record-level refusal; no second class"),
    ("RateLimitedException (stories 001, 003)", "RateLimitedException of LLD-EPIC-PLT-01", "Reuse"),
    ("OneTimeCodeService and CustomerSessionService (story 005)", "`CodeVerificationService` (check) and `CustomerSessionService` (start, end); `OneTimeCodeService` keeps the request", "Split so that no class passes 250 lines; the platform `SessionService.issue` does the issue"),
    ("code-sender.port.ts in `libs/identity/ports` (structure v0.6, section 4.1)", "The outbox: `OutboxWriter.add` and `SmsSendJob`", "A port in identity implemented by messaging would make `messaging` import `identity` (layer rule B3); the outbox gives the same separation"),
    ("SmsSendJob (libs/messaging)", "SmsSendJob, TextMessagePort, SmsTemplate in `libs/messaging`", "As the story says; the port is the stand-in for the connector of EPIC-INT-02"),
    ("CustomerSessionService, profile update (story 006)", "`CustomerProfileService.saveLanguage`", "A profile change is not a session change"),
    ("features/auth `auth.service.ts` (structure v0.6)", "Five files: `entry.service.ts`, `registration.service.ts`, `consent.service.ts`, `sign-in.service.ts`, `profile.service.ts`", "One file per contract owner so that each story owns its file"),
    ("Customer sign-in tables (stories: registration, consent_record, one_time_code, customer, session)", "Same names; `session` is the table of LLD-EPIC-PLT-01", "No second session table"),
    ("dealer token check and kiosk registration (libs/network of EPIC-TEN-02)", "Ports `DealerTokenPort` and `KioskRegistrationPort` in `libs/identity/ports`", "`libs/network` is not in the structure; identity must not import a later library (B3); the owner implements the port"),
]

CITES = [
    ("DealerQrService, dealer token signing (US-TEN02-004)", "LLD-EPIC-TEN-02 (to come)", "Signs the token that EntryResolver and PublicTenantResolver verify", "Port `DealerTokenPort.verify`; stand-in `InMemoryDealerTokenVerifier`"),
    ("KioskRegistration (US-TEN02-007)", "LLD-EPIC-TEN-02 (to come)", "Entry registers a kiosk once against its dealer", "Port `KioskRegistrationPort.registerOnce`; stand-in `InMemoryKioskRegistration`"),
    ("Tenant look and languages, idle and notice times, retention (TEN-01 settings services)", "LLD-EPIC-TEN-01 (to come)", "Entry reads the look and languages; EPIC-CUS-02 reads the times", "Port `TenantSettingsPort`; stand-in `InMemoryTenantSettings`"),
    ("ConnectorFactory and TextMessageAdapter (US-INT02-001, 006)", "LLD-EPIC-INT-02 (to come)", "Chooses the tenant's text message provider and calls it through the platform outside-call client", "Port `TextMessagePort`; stand-in `InMemoryTextMessage`"),
    ("TenantResolverPort (platform foundation)", "LLD-EPIC-PLT-02 (written)", "Not used for the two signed values of this epic; used by the platform for host name, tenant code and key id on other public routes", "Not needed; `PublicTenantResolver` is called when `PublicRoutes.tenantFrom` is `dealerToken` or `registration`"),
    ("ApiClient, UseText, TenantProvider (front-end foundation)", "No owner epic yet {blue}(decision for the owner){/blue}", "Written here because this epic has the first screens; the owner may move them", "The rows are in slice 7"),
    ("Menu screen that calls the withdrawal (WF-20)", "LLD-EPIC-CUS-02", "Calls `ConsentApi.withdraw` (API-AUTH-07)", "Marked TBD-CUS01-02 in the stories"),
    ("Security classes (RouteGuard, StrictValidationPipe, IdempotencyInterceptor, RateLimiter, AuditWriter, SessionService, SessionEnd, SessionCookieWriter, AccessTokenService, OutboxWriter, OutboxDispatcher, TransactionHelper, NoStoreInterceptor, ResponseMapper, NeutralAnswerPolicy, FailClosedRunner, OutsideCallClient, KeyServicePort, SecureRandom, HmacSigner, OutputEncoder and others)", "LLD-EPIC-PLT-01", "Named in the steps and in section 7a", "None needed; the LLD exists"),
]

REGISTER_TITLE = "Customer sign-in classes (reuse register)"
REGISTER_INTRO = ("**This table is the one other epic LLDs cite for customer sign-in and session.** Class names, folders and methods are stable. Each row is built by the sub-task shown. "
                  "Classes of LLD-EPIC-PLT-01 (guards, `SessionService`, `SessionEnd` and so on) are not repeated; `CustomerSessionService` is the customer-side caller of them. "
                  "Columns: class, folder, methods, how an epic uses it, sub-task.")

ARCH = '''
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
  subgraph LATER["other epics, through ports (to come)"]
    TEN["TEN-02 dealer token and kiosk, TEN-01 settings, INT-02 text message connector"]
  end
  FE --> APP --> ID
  ID --> TECH
  ID --> PLT
  PO -.-> TEN
  MS -.-> TEN
'''
ARCH_NOTE = ("An arrow means \"may import\" (layer rule B3). `identity` does not import `security`: the rate limit and the guards are on the route, applied globally by LLD-EPIC-PLT-01. "
             "A dotted arrow is a port with a stand-in; the owner epic implements it later.")
STATE_TITLE = "One-time code life (the one lifecycle of this epic)"
STATE = '''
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
'''
STATE_NOTE = ("A registration goes `new` then `code requested` then `verified`; the customer record is made at the first successful check (slice 5). A number that is already registered gets a sign-in handle (a registration row with the customer linked) and goes straight to the code request.")
FRONT = ("Routes (thin, rule F1): `app/(public)/page.tsx` (welcome), `register/page.tsx`, `consent/page.tsx`, `code/page.tsx`; a route reads the URL and renders one feature component. "
         "Feature `features/auth` (rule F6): `components/` (WelcomePage, DealerLine, RegisterPage, AgreeCheck, ConsentPage, ConsentChoices, FullTextPanel, CodePage, OtpBoxes, ResendLink), `hooks/` (useEntry, useRegister, useRequestCode, useConsentNotice, useVerifyCode, useCountdown), `services/` (five files), `schemas/` (registerSchema.ts, codeSchema.ts), `types/`, `index.ts` (public door, F7). "
         "Frames in `components/layout` (CustomerShell, CustomerHeader, LanguageSwitch); `components/shared/AssistantGreeting`; `components/ui` (FormField, AlertBanner, ActionBar); stores in `store/` (language.store.ts, session.store.ts, registration-draft.store.ts, all client-only state, F9); customer text in `resources/en/auth.ts` and `resources/hi/auth.ts` (F20); `constants/addressMap.ts` holds the four addresses (F18).")

TABLES = [
    ("registration", "libs/identity", "id, tenant_id, handle_hash, dealer_id, device_kind (kiosk or phone), language, name_encrypted, mobile_encrypted, mobile_hash, customer_id (null until verified), status (new, code-requested, used), created_at", "Name and mobile encrypted by `FieldCipher`; `mobile_hash` is a keyed hash for lookup; unique on tenant and mobile_hash for status not used", "02-03, 04-01"),
    ("customer", "libs/identity", "id, tenant_id, customer_code (the Customer ID), dealer_id, name_encrypted, mobile_encrypted, mobile_hash, language, created_at", "One row per tenant and mobile_hash; Customer ID from `CustomerIdGenerator`; never deleted by this epic", "02-03, 04-04 (non-SEC)"),
    ("one_time_code", "libs/identity", "id, tenant_id, registration_id, code_hash, issued_at, expires_at, tries, locked_until, status (issued, used, superseded, expired, locked, unsent)", "Only the keyed hash of the code; a conditional update (`status = issued`) marks it used so one caller wins", "04-01, 04-05, 01-X-04"),
    ("consent_notice", "libs/identity", "id, tenant_id, language, version, summary, choices, never_kept_note, full_text, published_at", "Read only here; text is plain; sample wording until the tenant gives its own (TBD-CUS01-01)", "03-06"),
    ("consent_record", "libs/identity", "id, tenant_id, customer_id or registration_id, choice (learning-record, messages, improve-lessons), given (true or false), notice_version, language_shown, changed_at", "One row per choice; the learning record is always true; no field for a child, an identity document number, or a face or voice recording", "03-02, 03-03"),
    ("outbox_entry", "libs/database (LLD-EPIC-PLT-01)", "effect `sms.send-code`, payload (code record id and the code encrypted by `FieldCipher`)", "Written in the same transaction as the code record; payload cleared when the job is done {blue}(request to the platform, point P-6){/blue}", "01-X-04"),
]
RW = [
    ("001", "dealer (through `DealerTokenPort`), tenant settings (through `TenantSettingsPort`)", "kiosk (through `KioskRegistrationPort`)"),
    ("002", "consent_notice, consent_record", "consent_record, audit_entry"),
    ("003", "customer (by mobile_hash), consent_notice", "registration, consent_record, audit_entry (one transaction)"),
    ("004", "registration, one_time_code, cache counters", "one_time_code, outbox_entry, audit_entry (one transaction)"),
    ("005", "one_time_code, registration, customer", "one_time_code, customer, session, audit_entry"),
    ("006", "customer", "customer (language)"),
    ("007 to 010", "none (the screens read and write only through the contracts)", "browser memory: language, draft, session marker"),
    ("011", "outbox_entry, one_time_code", "outbox_entry (status), one_time_code (unsent)"),
]

FE_FIRST = 7
FE_FOUNDATION = ("**Front-end foundation rows.** The HF pages share one stylesheet port (`hf-tokens.css`, `hf-ui.css`, `customer.css`) and one frame (header with logo and language switch, a body, an action bar). "
                 "The foundation list of the front end does not exist yet, so the first screen of this epic (slice 7) reserves the shared pieces once: `CustomerShell`, `CustomerHeader`, `LanguageSwitch`, `AssistantGreeting`, `FormField`, `AlertBanner`, `ActionBar`, `ApiClient`, `IdempotencyKey`, `UseText`, `TenantProvider`, `AddressMap`. "
                 "Slices 8 to 10 and the other customer epics use them. {blue}Suggested - to confirm: the owner moves them into a front-end foundation epic if one is made.{/blue}")

def hf(sid, name, link=None):
    return (sid, name)

BASE = "docs/HF-Mockups/HighFidelity/05-Customer/"

SLICES = []
def sl(no, title, stories, layer, rows, steps, **kw):
    d = dict(no=no, title=title, stories=stories, layer=layer, rows=rows, steps=steps)
    d.update(kw)
    SLICES.append(d)

# ------------------------------------------------------------------ slice 1
sl(1, "Welcome entry from the dealer QR code (API-AUTH-09)", [1], "BE", [
 (1, "apps/customer-api/src/controllers/identity/entry.controller.ts", "EntryController", "resolve", "BE", "API-AUTH-09", "", "new"),
 (1, "apps/customer-api/src/dtos/identity/entry-query.dto.ts", "EntryQueryDto", "fields", "BE", "API-AUTH-09", "", "new"),
 (1, "apps/customer-api/src/transformer/entry.transformer.ts", "EntryTransformer", "toResponse", "BE", "API-AUTH-09", "", "new"),
 (1, "libs/identity/src/services/entry-resolver.service.ts", "EntryResolver", "resolve", "BE", "API-AUTH-09", "Call resolve(dealerToken, language, deviceHint) to read the dealer and the tenant look; the end-to-end test of EPIC-TEN-02 (US-TEN02-008) calls it.", "new"),
 (1, "libs/identity/src/services/public-tenant-resolver.service.ts", "PublicTenantResolver", "resolve, fromDealerToken, fromRegistrationHandle", "BE", "all public routes", "Gives tenant and dealer on a public route whose tenant comes from a signed dealer token or a registration handle. A new public route names its source in config/public-routes.ts.", "new"),
 (1, "libs/identity/src/ports/dealer-token.port.ts", "DealerTokenPort", "verify", "BE", "API-AUTH-09", "Implemented once by the dealer QR class of EPIC-TEN-02; returns tenant, dealer, kiosk id when present, or refuses.", "new"),
 (1, "libs/identity/src/ports/dealer-token.fakes.ts", "InMemoryDealerTokenVerifier", "verify, seed", "BE", "none (test)", "Stand-in for tests of every epic until the dealer QR class exists.", "new"),
 (1, "libs/identity/src/ports/kiosk-registration.port.ts", "KioskRegistrationPort", "registerOnce", "BE", "API-AUTH-09", "Implemented by KioskRegistration of EPIC-TEN-02.", "new"),
 (1, "libs/identity/src/ports/kiosk-registration.fakes.ts", "InMemoryKioskRegistration", "registerOnce, seed", "BE", "none (test)", "", "new"),
 (1, "libs/identity/src/ports/tenant-settings.port.ts", "TenantSettingsPort", "lookFor, sessionTimes, retentionDays", "BE", "API-AUTH-09, API-AUTH-06", "Read the tenant look (logo, programme name, assistant name and label, languages), the idle and notice times, the retention period. Implemented by the settings service of EPIC-TEN-01.", "new"),
 (1, "libs/identity/src/ports/tenant-settings.fakes.ts", "InMemoryTenantSettings", "lookFor, sessionTimes, retentionDays, seed", "BE", "none (test)", "Stand-in for tests of every customer epic until the settings service exists.", "new"),
 (1, "libs/identity/src/errors/entry-not-found.exception.ts", "EntryNotFoundException", "(404 standard error)", "BE", "API-AUTH-09", "", "new"),
 (1, "libs/identity/src/errors/invalid-dealer-token.exception.ts", "InvalidDealerTokenException", "(403 standard error)", "BE", "API-AUTH-01", "", "new"),
 (1, "config/public-routes.ts", "PublicRoutes", "add", "BE", "API-AUTH-01, 02, 03, 08, 09", "", "extend"),
], [
 ("EntryController.resolve", "1 Read the query through EntryQueryDto (StrictValidationPipe: dealerToken plain characters only, language en or hi). 2 The route is on the public list (PublicRoutes, lines added in this slice); RateLimitGuard applies the limit for the address. 3 Call EntryResolver.resolve. 4 Answer through EntryTransformer; the header set is added by SecurityHeadersInterceptor.", "StrictValidationPipe.transform, RateLimitGuard.canActivate, PublicRouteList.isPublic, EntryResolver.resolve"),
 ("EntryResolver.resolve", "1 **Clean** token and language with SafeHeaderValue.clean (no line break reaches a header or log). 2 DealerTokenPort.verify; **on a bad, changed or unknown token throw EntryNotFoundException (404, no tenant or dealer data)**. 3 TenantSettingsPort.lookFor for the look and languages. 4 If the dealer is deactivated return the state DEALER_INACTIVE (no registration can start from this link). 5 If the caller is a kiosk, KioskRegistrationPort.registerOnce (one record for a repeat). 6 Return look, dealer name, state.", "DealerTokenPort.verify, TenantSettingsPort.lookFor, KioskRegistrationPort.registerOnce, SafeHeaderValue.clean, HmacSigner.verify"),
 ("PublicTenantResolver.resolve", "1 Read the source named for the route in PublicRoutes. 2 fromDealerToken: DealerTokenPort.verify, return tenant and dealer. 3 fromRegistrationHandle: RegistrationHandle.open (signature check), return tenant. 4 **Anything missing or of another tenant: InvalidDealerTokenException; write AuditWriter.recordRefusal and SecurityEventEmitter.emit**. 5 The platform TenantContextInterceptor then runs the request in that tenant.", "DealerTokenPort.verify, RegistrationHandle.open, AuditWriter.recordRefusal, SecurityEventEmitter.emit, TenantContext.run"),
], contract="API-AUTH-09 (owner US-CUS01-001)")

# ------------------------------------------------------------------ slice 2
sl(2, "Consent notice and withdrawal of a choice (API-AUTH-08, API-AUTH-07)", [2], "BE", [
 (2, "apps/customer-api/src/controllers/identity/consent.controller.ts", "ConsentController", "notice, withdraw", "BE", "API-AUTH-08, API-AUTH-07", "", "new"),
 (2, "apps/customer-api/src/dtos/identity/consent-notice-query.dto.ts", "ConsentNoticeQueryDto", "fields", "BE", "API-AUTH-08", "", "new"),
 (2, "apps/customer-api/src/dtos/identity/consent-withdraw.dto.ts", "ConsentWithdrawDto", "fields", "BE", "API-AUTH-07", "", "new"),
 (2, "apps/customer-api/src/transformer/consent-notice.transformer.ts", "ConsentNoticeTransformer", "toResponse", "BE", "API-AUTH-08", "", "new"),
 (2, "apps/customer-api/src/transformer/consent-choices.transformer.ts", "ConsentChoicesTransformer", "toResponse", "BE", "API-AUTH-07", "", "new"),
 (2, "libs/identity/src/services/consent.service.ts", "ConsentService", "notice, record, withdraw, isGiven", "BE", "API-AUTH-08, API-AUTH-07, API-AUTH-01", "Message senders call isGiven(customerId, 'messages') before any message; the lesson-improvement job calls isGiven(customerId, 'improve-lessons'); registration calls record.", "new"),
 (2, "libs/identity/src/services/notice-text-cleaner.service.ts", "NoticeTextCleaner", "clean", "BE", "API-AUTH-08", "Wrap any tenant-written text that is returned by an API (markup and script become plain text).", "new"),
 (2, "libs/identity/src/policies/consent-choice.policy.ts", "ConsentChoicePolicy", "assertWithdrawable", "BE", "API-AUTH-07", "", "new"),
 (2, "libs/identity/src/models/consent-notice.model.ts", "ConsentNotice", "(model)", "BE", "API-AUTH-08", "", "new"),
 (2, "libs/identity/src/models/consent-record.model.ts", "ConsentRecord", "(model)", "BE", "API-AUTH-07", "", "new"),
 (2, "libs/identity/src/repositories/consent-notice/contract.ts", "ConsentNoticeRepository", "findCurrent", "BE", "API-AUTH-08", "", "new"),
 (2, "libs/identity/src/repositories/consent-record/contract.ts", "ConsentRecordRepository", "insertChoices, findByOwner, switchOff", "BE", "API-AUTH-07", "", "new"),
 (2, "libs/identity/src/errors/notice-not-found.exception.ts", "NoticeNotFoundException", "(404 standard error)", "BE", "API-AUTH-08", "", "new"),
 (2, "migrations/YYYYMMDDHHmm_create_consent_tables.ts", "CreateConsentTablesMigration", "up, down", "BE", "none", "", "new"),
 (2, "seeds/consent-notice.sample.ts", "ConsentNoticeSeed", "seed", "BE", "TBD-CUS01-01", "", "new"),
], [
 ("ConsentController.notice", "1 Public route (PublicRoutes). 2 ConsentNoticeQueryDto: language en or hi. 3 ConsentService.notice. 4 ConsentNoticeTransformer returns summary, three choices (learning record marked needed), never-kept note, full text, version.", "StrictValidationPipe.transform, ConsentService.notice"),
 ("ConsentService.notice", "1 ConsentNoticeRepository.findCurrent for the tenant and language (tenant from the platform context, never from the request). 2 **NoticeTextCleaner.clean on every text field** (markup or script shown as plain text). 3 Return with the notice version; NoticeNotFoundException if none.", "ConsentNoticeRepository.findCurrent, NoticeTextCleaner.clean, TenantContext.requireTenant"),
 ("ConsentController.withdraw", "1 **Valid customer session required** (SessionGuard and RouteGuard, global); a call without one is refused. 2 ConsentWithdrawDto: two booleans only. 3 IdempotencyInterceptor: a repeat returns the first answer. 4 ConsentService.withdraw.", "SessionGuard.canActivate, RouteGuard.canActivate, StrictValidationPipe.transform, IdempotencyInterceptor.intercept"),
 ("ConsentService.withdraw", "1 **Take the customer from the verified token, never from the body** (a record of another customer cannot be named; any mismatch is AccessDeniedException). 2 ConsentChoicePolicy.assertWithdrawable (the learning record cannot be withdrawn). 3 In one TransactionHelper.run: ConsentRecordRepository.switchOff for the choices named (a choice already off is ignored) and **AuditWriter.record who, what, when, result**. 4 Return the choices now in force through ConsentChoicesTransformer (masked or left out by ResponseMapper).", "ConsentChoicePolicy.assertWithdrawable, ConsentRecordRepository.switchOff, TransactionHelper.run, AuditWriter.record, ResponseMapper.map, BaseModel.forTenant"),
 ("ConsentService.record", "Called by RegistrationService inside its transaction: ConsentRecordRepository.insertChoices with the notice version and language shown; the learning record must be true.", "ConsentRecordRepository.insertChoices, ConsentNoticeRepository.findCurrent"),
], contract="API-AUTH-08, API-AUTH-07 (owner US-CUS01-002)")

# ------------------------------------------------------------------ slice 3
sl(3, "Register with name, number and consent (API-AUTH-01)", [3], "BE", [
 (3, "apps/customer-api/src/controllers/identity/registration.controller.ts", "RegistrationController", "register", "BE", "API-AUTH-01", "", "new"),
 (3, "apps/customer-api/src/dtos/identity/register.dto.ts", "RegisterDto", "fields", "BE", "API-AUTH-01", "", "new"),
 (3, "apps/customer-api/src/transformer/registration.transformer.ts", "RegistrationTransformer", "toResponse", "BE", "API-AUTH-01", "", "new"),
 (3, "libs/identity/src/services/registration.service.ts", "RegistrationService", "register", "BE", "API-AUTH-01", "", "new"),
 (3, "libs/identity/src/services/registration-handle.service.ts", "RegistrationHandle", "issue, open", "BE", "API-AUTH-01, 02, 03", "Opaque signed value for registrationId; carries the tenant so that a public route can find it. Epics never make one.", "new"),
 (3, "libs/identity/src/policies/mobile-number.policy.ts", "MobileNumberPolicy", "normalize", "BE", "API-AUTH-01", "Call normalize(text) to get the ten digits (a leading +91 is removed) before any lookup.", "new"),
 (3, "libs/identity/src/services/mobile-lookup-hasher.service.ts", "MobileLookupHasher", "hash", "BE", "API-AUTH-01, 03", "Keyed hash of the normalised number for lookup; the only way to find a customer by number.", "new"),
 (3, "libs/infrastructure/src/services/field-cipher.service.ts", "FieldCipher", "encrypt, decrypt", "BE", "API-AUTH-01", "Encrypt or decrypt a personal field with a key from KeyServicePort. {blue}Platform class missing: suggested to add to LLD-EPIC-PLT-01.{/blue}", "new"),
 (3, "libs/identity/src/models/registration.model.ts", "Registration", "(model)", "BE", "API-AUTH-01", "", "new"),
 (3, "libs/identity/src/models/customer.model.ts", "Customer", "(model)", "BE", "API-AUTH-01, 03", "", "new"),
 (3, "libs/identity/src/repositories/registration/contract.ts", "RegistrationRepository", "insert, findByHandleHash, markUsed", "BE", "API-AUTH-01", "", "new"),
 (3, "libs/identity/src/repositories/customer/contract.ts", "CustomerRepository", "findByMobileHash, insert, findById, setLanguage", "BE", "API-AUTH-01, 03, 10", "Read a customer by id or number; EPIC-CUS-02 reads the name and language through it.", "new"),
 (3, "libs/common/src/constants/sensitive-field-list.ts", "SensitiveFieldList", "names", "BE", "API-AUTH-01", "", "extend"),
 (3, "migrations/YYYYMMDDHHmm_create_registration_and_customer_tables.ts", "CreateRegistrationTablesMigration", "up, down", "BE", "none", "", "new"),
 (3, "tests/tenancy/tenancy-probe.ts", "TenancyProbe", "crossTenantRead, crossTenantWrite", "BE", "API-AUTH-01", "", "extend"),
], [
 ("RegistrationController.register", "1 Public route. 2 **IdempotencyInterceptor** (Idempotency-Key header): a double tap or retry returns the first answer, no second registration. 3 RegisterDto through StrictValidationPipe: name 2 to 80, mobile pattern, learningRecord must be true, language en or hi. 4 RegistrationService.register. 5 RegistrationTransformer returns registrationId and alreadyRegistered only.", "IdempotencyInterceptor.intercept, StrictValidationPipe.transform, RateLimitGuard.canActivate, RegistrationService.register"),
 ("RegistrationService.register", "1 **Dealer and tenant come from PublicTenantResolver (signed dealer token); if absent or of another tenant refuse with InvalidDealerTokenException, AuditWriter.recordRefusal.** 2 MobileNumberPolicy.normalize, MobileLookupHasher.hash, CustomerRepository.findByMobileHash. 3 Known number: store nothing new; RegistrationRepository.insert a sign-in handle row with the customer linked; return alreadyRegistered true. 4 New number: in one TransactionHelper.run: FieldCipher.encrypt name and number, RegistrationRepository.insert, ConsentService.record, **AuditWriter.record with the masked number, the choices and the result**. 5 Return RegistrationHandle.issue.", "PublicTenantResolver.resolve, MobileNumberPolicy.normalize, MobileLookupHasher.hash, CustomerRepository.findByMobileHash, FieldCipher.encrypt, ConsentService.record, TransactionHelper.run, AuditWriter.record, AuditWriter.recordRefusal, HmacSigner.sign"),
 ("RegistrationHandle.issue / open", "issue: TokenFactory.create for the random part, then HmacSigner.sign over tenant and random part with the handle key (KeyServicePort.getKey); only the hash of the random part is stored (TokenFactory.hashForStore). open: HmacSigner.verify, return tenant and hash; a changed value gives InvalidDealerTokenException.", "TokenFactory.create, TokenFactory.hashForStore, HmacSigner.sign, HmacSigner.verify, KeyServicePort.getKey"),
], contract="API-AUTH-01 (owner US-CUS01-003)")

# ------------------------------------------------------------------ slice 4
sl(4, "Send the one-time code (API-AUTH-02)", [4], "BE", [
 (4, "apps/customer-api/src/controllers/identity/one-time-code.controller.ts", "OneTimeCodeController", "request", "BE", "API-AUTH-02", "", "new"),
 (4, "apps/customer-api/src/dtos/identity/code-request.dto.ts", "CodeRequestDto", "fields", "BE", "API-AUTH-02", "", "new"),
 (4, "apps/customer-api/src/transformer/code-request.transformer.ts", "CodeRequestTransformer", "toResponse", "BE", "API-AUTH-02", "", "new"),
 (4, "libs/identity/src/services/one-time-code.service.ts", "OneTimeCodeService", "request", "BE", "API-AUTH-02", "The code request of any later sign-in path calls request(handle); the staff epic does not (staff use passwords).", "new"),
 (4, "libs/identity/src/services/one-time-code-hasher.service.ts", "OneTimeCodeHasher", "hash, matches", "BE", "API-AUTH-02, 03", "", "new"),
 (4, "libs/identity/src/policies/code-attempts.policy.ts", "CodeAttemptsPolicy", "assertCanRequest, recordWrong, isLocked", "BE", "API-AUTH-02, 03", "", "new"),
 (4, "libs/identity/src/services/mobile-masker.service.ts", "MobileMasker", "forDisplay", "BE", "API-AUTH-02", "Show a number as +91 98XXXX4821; every response or audit entry that names a number uses it.", "new"),
 (4, "libs/identity/src/models/one-time-code.model.ts", "OneTimeCode", "(model)", "BE", "API-AUTH-02", "", "new"),
 (4, "libs/identity/src/repositories/one-time-code/contract.ts", "OneTimeCodeRepository", "insert, supersedeOlder, latestFor, addTry, markUsedIfOpen, markUnsent", "BE", "API-AUTH-02, 03", "", "new"),
 (4, "libs/identity/src/errors/code-rate-limited.exception.ts", "CodeRateLimitedException", "(429 with the wait left)", "BE", "API-AUTH-02", "", "new"),
 (4, "config/one-time-code.ts", "OneTimeCodeConfig", "values", "BE", "API-AUTH-02, 03", "Read code length, life, tries, resend wait and requests per hour from it; never write the number.", "new"),
 (4, "migrations/YYYYMMDDHHmm_create_one_time_code_table.ts", "CreateOneTimeCodeMigration", "up, down", "BE", "none", "", "new"),
 (4, "docs/foundation/threat-notes/customer-sign-in.md", "CustomerSignInThreatNote", "walkThrough", "IN", "none", "", "new"),
], [
 ("OneTimeCodeController.request", "1 Public route; tenant from the registration handle (PublicTenantResolver). 2 IdempotencyInterceptor: a double tap sends one text message only. 3 CodeRequestDto: registrationId, Idempotency-Key 16 to 64 characters. 4 OneTimeCodeService.request. 5 Answer: resendAfterSeconds and the masked number.", "IdempotencyInterceptor.intercept, StrictValidationPipe.transform, OneTimeCodeService.request"),
 ("OneTimeCodeService.request", "1 RegistrationHandle.open and RegistrationRepository.findByHandleHash; an unknown or used-up one gives 409. 2 TextMessagePort.isConfigured for the tenant; if not, **ConnectorNotConfiguredException (503) and SecurityEventEmitter.emit (alarm)**. 3 CodeAttemptsPolicy.assertCanRequest: 30 seconds since the last request and 5 an hour for the number (RateLimiter.hit on the number hash, CachePort.setIfAbsent for the wait); over the limit throw CodeRateLimitedException with the wait left and **the same body whether or not the number has an account** (NeutralAnswerPolicy.respond). 4 SecureRandom.digits for the code; OneTimeCodeHasher.hash. 5 In one TransactionHelper.run: OneTimeCodeRepository.supersedeOlder and insert, FieldCipher.encrypt the code for the job, OutboxWriter.add('sms.send-code'), AuditWriter.record (masked number, result). 6 Return the wait and MobileMasker.forDisplay.", "RegistrationHandle.open, TextMessagePort.isConfigured, CodeAttemptsPolicy.assertCanRequest, RateLimiter.hit, CachePort.setIfAbsent, NeutralAnswerPolicy.respond, SecureRandom.digits, OneTimeCodeHasher.hash, TransactionHelper.run, OutboxWriter.add, AuditWriter.record, SecurityEventEmitter.emit"),
 ("OneTimeCodeHasher.hash", "Keyed hash (HmacSigner.sign, key from KeyServicePort) over the code and the code record id; matches compares in constant time (HmacSigner.verify). The code itself is never kept.", "HmacSigner.sign, HmacSigner.verify"),
 ("CustomerSignInThreatNote.walkThrough", "Copy the platform threat note template and fill the three abuse cases: code guessing (5 tries, lock, 5 minute life), number harvesting (neutral answer, same time), text message pumping (30 second wait, 5 an hour, address limit). Reviewer signs once.", "ThreatNoteTemplate.copyFor"),
], contract="API-AUTH-02 (owner US-CUS01-004)")

# ------------------------------------------------------------------ slice 5
SEQ5 = '''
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
'''
sl(5, "Check the code and start the customer session (API-AUTH-03)", [5], "BE", [
 (5, "apps/customer-api/src/controllers/identity/sign-in.controller.ts", "SignInController", "verify", "BE", "API-AUTH-03", "", "new"),
 (5, "apps/customer-api/src/dtos/identity/code-verify.dto.ts", "CodeVerifyDto", "fields", "BE", "API-AUTH-03", "", "new"),
 (5, "apps/customer-api/src/transformer/customer-session.transformer.ts", "CustomerSessionTransformer", "toResponse", "BE", "API-AUTH-03", "", "new"),
 (5, "libs/identity/src/services/code-verification.service.ts", "CodeVerificationService", "verify", "BE", "API-AUTH-03", "", "new"),
 (5, "libs/identity/src/services/customer-session.service.ts", "CustomerSessionService", "start, end", "BE", "API-AUTH-03, API-AUTH-05", "start(customer, deviceKind) after a proof is accepted (customer audience); end(sessionRef, reason) for exit, idle, administrator; EPIC-CUS-02 calls end.", "new"),
 (5, "libs/identity/src/services/customer-provisioner.service.ts", "CustomerProvisioner", "findOrCreate", "BE", "API-AUTH-03", "", "new"),
 (5, "libs/identity/src/services/customer-id-generator.service.ts", "CustomerIdGenerator", "next", "BE", "API-AUTH-03", "", "new"),
 (5, "libs/identity/src/errors/code-wrong.exception.ts", "CodeWrongException", "(CODE_WRONG with tries left)", "BE", "API-AUTH-03", "", "new"),
 (5, "libs/identity/src/errors/code-expired.exception.ts", "CodeExpiredException", "(CODE_EXPIRED)", "BE", "API-AUTH-03", "", "new"),
 (5, "libs/identity/src/errors/code-locked.exception.ts", "CodeLockedException", "(CODE_LOCKED with lockedUntil)", "BE", "API-AUTH-03", "", "new"),
 (5, "tests/e2e/customer-sign-in.e2e.ts", "CustomerSignInJourney", "walkThrough", "BE", "WF-02 to WF-04", "", "new"),
], [
 ("SignInController.verify", "1 Public route; tenant from the registration handle. 2 IdempotencyInterceptor. 3 CodeVerifyDto: **exactly six digits or refused naming the field, nothing checked**. 4 CodeVerificationService.verify inside FailClosedRunner.run (any error means refuse). 5 SessionCookieWriter sets the cookies; **NoStoreInterceptor marks the answer not cacheable**. 6 CustomerSessionTransformer returns customerId, name, language, idleSeconds, noticeSeconds, returning.", "IdempotencyInterceptor.intercept, StrictValidationPipe.transform, FailClosedRunner.run, NoStoreInterceptor.intercept, SessionCookieWriter.write"),
 ("CodeVerificationService.verify", "1 RegistrationHandle.open, OneTimeCodeRepository.latestFor. 2 Refuse by state: used (as a wrong code), expired, locked (CodeLockedException with lockedUntil); **the text names no correct code and no account state beyond the screen's states**. 3 OneTimeCodeHasher.matches; on a miss CodeAttemptsPolicy.recordWrong (lock at the limit) and CodeWrongException with the tries left. 4 On a match **mark used with a conditional write (OneTimeCodeRepository.markUsedIfOpen): of two calls at the same moment only one wins**. 5 In one TransactionHelper.run: CustomerProvisioner.findOrCreate (Customer ID for a first time), link the consent record, then CustomerSessionService.start. 6 **AuditWriter.record every success, failure and lock-out with the masked number; failures past the threshold raise SecurityEventEmitter.emit**.", "RegistrationHandle.open, OneTimeCodeRepository.latestFor, OneTimeCodeHasher.matches, CodeAttemptsPolicy.recordWrong, OneTimeCodeRepository.markUsedIfOpen, CustomerProvisioner.findOrCreate, CustomerSessionService.start, TransactionHelper.run, AuditWriter.record, SecurityEventEmitter.emit, NeutralAnswerPolicy.respond"),
 ("CustomerSessionService.start", "1 SessionService.issue with owner = customer, **audience customer-api** (AccessTokenService.issue: a staff token never opens a customer route and the reverse), device kind from the registration. 2 A **new session value** every time (the old one no longer works). 3 SessionCookieWriter.write: http-only, secure, same-site flags from SecurityConfig. 4 Return the idle and notice seconds from SessionSettingsProvider (EPIC-CUS-02).", "SessionService.issue, AccessTokenService.issue, SessionCookieWriter.write, SecurityConfig.cookie"),
 ("CustomerSessionService.end", "1 SessionEnd.end(target, reason) revokes the session, removes it from the active list and writes the audit entry in one transaction (reasons: exit, idle, longest time, administrator). 2 SessionCookieWriter.clear on the answer. 3 The log line holds no name or number (LogMasker).", "SessionEnd.end, SessionCookieWriter.clear, LogMasker.mask"),
], contract="API-AUTH-03 (owner US-CUS01-005)", diagram=SEQ5, diagram_title="Sequence of the sign-in (slices 3, 4, 5 and 11):")

# ------------------------------------------------------------------ slice 6
sl(6, "Save the customer's language (API-AUTH-10)", [6], "BE", [
 (6, "apps/customer-api/src/controllers/identity/profile.controller.ts", "ProfileController", "saveLanguage", "BE", "API-AUTH-10", "", "new"),
 (6, "apps/customer-api/src/dtos/identity/profile-language.dto.ts", "ProfileLanguageDto", "fields", "BE", "API-AUTH-10", "", "new"),
 (6, "apps/customer-api/src/transformer/profile-language.transformer.ts", "ProfileLanguageTransformer", "toResponse", "BE", "API-AUTH-10", "", "new"),
 (6, "libs/identity/src/services/customer-profile.service.ts", "CustomerProfileService", "saveLanguage", "BE", "API-AUTH-10", "", "new"),
 (6, "libs/identity/src/errors/profile-not-found.exception.ts", "ProfileNotFoundException", "(404 standard error)", "BE", "API-AUTH-10", "", "new"),
], [
 ("ProfileController.saveLanguage", "1 Signed-in route (RouteGuard, global); IdempotencyInterceptor. 2 ProfileLanguageDto: en or hi. 3 CustomerProfileService.saveLanguage. 4 Return the language saved.", "RouteGuard.canActivate, IdempotencyInterceptor.intercept, StrictValidationPipe.transform"),
 ("CustomerProfileService.saveLanguage", "1 Customer from the verified token (TenantContext.requireTenant, never a body field). 2 CustomerRepository.setLanguage; ProfileNotFoundException if none. 3 The next sign-in returns it (slice 5).", "CustomerRepository.setLanguage, TenantContext.requireTenant"),
], contract="API-AUTH-10 (owner US-CUS01-006)",
   note="This story has no security criterion of its own; the platform guards, validation and idempotency apply to the route as to every signed-in route.")

# ------------------------------------------------------------------ FE slices
sl(7, "Welcome screen and the shared front-end frame (CUS-01)", [7], "FE", [
 (7, "frontend/src/app/(public)/page.tsx", "WelcomeRoute", "render", "FE", "none", "", "replace"),
 (7, "frontend/src/features/auth/components/WelcomePage/WelcomePage.tsx", "WelcomePage", "render", "FE", "API-AUTH-09", "", "new"),
 (7, "frontend/src/features/auth/components/DealerLine/DealerLine.tsx", "DealerLine", "render", "FE", "API-AUTH-09", "Shows the dealer name as read-only text (welcome, registration, consent).", "new"),
 (7, "frontend/src/features/auth/hooks/useEntry.ts", "useEntry", "query", "FE", "API-AUTH-09", "", "new"),
 (7, "frontend/src/features/auth/services/entry.service.ts", "EntryApi", "resolve", "FE", "API-AUTH-09", "", "new"),
 (7, "frontend/src/features/auth/services/profile.service.ts", "ProfileApi", "saveLanguage", "FE", "API-AUTH-10", "The menu (EPIC-CUS-02) calls saveLanguage when the customer switches language.", "new"),
 (7, "frontend/src/features/auth/types/auth.types.ts", "AuthTypes", "define", "FE", "none", "", "new"),
 (7, "frontend/src/features/auth/index.ts", "AuthFeatureDoor", "export", "FE", "none", "Other features import auth only from here (F7).", "extend"),
 (7, "frontend/src/resources/en/auth.ts", "AuthTextEn", "strings", "FE", "none", "", "new"),
 (7, "frontend/src/resources/hi/auth.ts", "AuthTextHi", "strings", "FE", "none", "", "new"),
 (7, "frontend/src/lib/use-text.ts", "UseText", "useText", "FE", "none", "Read any customer text through useText('area.key'); never type text in a component (F20).", "new"),
 (7, "frontend/src/lib/api-client.ts", "ApiClient", "get, post, put, patch", "FE", "none", "The only HTTP client; adds the Idempotency-Key, renews the token (API-AUTH-04) and hands a 401 to the session-ended handler (EPIC-CUS-02).", "new"),
 (7, "frontend/src/lib/idempotency-key.ts", "IdempotencyKey", "create", "FE", "none", "Make one key per user action; keep it while the action is open so that a double tap repeats the same key.", "new"),
 (7, "frontend/src/providers/tenant.provider.tsx", "TenantProvider", "setLook, look", "FE", "API-AUTH-09", "Holds the tenant look (logo, programme name, assistant name, languages) as CSS variables (F19).", "new"),
 (7, "frontend/src/components/layout/CustomerShell/CustomerShell.tsx", "CustomerShell", "render", "FE", "none", "The frame of every customer screen; EPIC-CUS-02 adds the idle notice slot.", "new"),
 (7, "frontend/src/components/layout/CustomerHeader/CustomerHeader.tsx", "CustomerHeader", "render", "FE", "none", "", "new"),
 (7, "frontend/src/components/layout/LanguageSwitch/LanguageSwitch.tsx", "LanguageSwitch", "render", "FE", "API-AUTH-10", "", "new"),
 (7, "frontend/src/components/shared/AssistantGreeting/AssistantGreeting.tsx", "AssistantGreeting", "render", "FE", "none", "The greeting card with the assistant name; the conversation itself is a separate code base (TBD-CUS01-04).", "new"),
 (7, "frontend/src/components/ui/ActionBar/ActionBar.tsx", "ActionBar", "render", "FE", "none", "", "new"),
 (7, "frontend/src/components/ui/AlertBanner/AlertBanner.tsx", "AlertBanner", "render", "FE", "none", "", "new"),
 (7, "frontend/src/store/language.store.ts", "LanguageStore", "set, current", "FE", "none", "", "new"),
 (7, "frontend/src/constants/addressMap.ts", "AddressMap", "routes", "FE", "none", "Add one address per screen (welcome, register, consent, code, home, menu, ended).", "extend"),
], [
 ("WelcomeRoute.render", "Read dealerToken and lang from the URL (never from storage), render WelcomePage inside CustomerShell. A route holds no logic (F1).", "WelcomePage.render"),
 ("WelcomePage.render", "1 useEntry calls EntryApi.resolve (ApiClient). 2 On a resolved dealer show logo, programme name, assistant greeting, dealer name (DealerLine), Get started and I already registered (ActionBar). 3 On 404 or DEALER_INACTIVE show AlertBanner and **do not offer Get started**. 4 **Every server or URL value is shown through OutputEncoder.render (plain text)**. 5 Hindi: LanguageSwitch sets LanguageStore; all text from UseText.", "EntryApi.resolve, TenantProvider.setLook, OutputEncoder.render, UseText.useText"),
 ("ApiClient.post", "Add the Idempotency-Key (IdempotencyKey.create, kept per action), send cookies, map the standard error body to an ApiError; on 401 call the session-ended handler (EPIC-CUS-02).", "IdempotencyKey.create"),
], hf=[
 ("CUS-01 Welcome (main)", "logo, programme name, assistant greeting, Get started, I already registered, EN and HI switch", BASE + "HF-CUS-01-welcome.html"),
 ("CUS-01 Hindi text", "all text in Hindi", BASE + "HF-CUS-01-welcome.html#hindi-text"),
 ("CUS-01 Kiosk with a dealer name from the QR", "dealer name shown, kiosk registered", BASE + "HF-CUS-01-welcome.html#kiosk-with-a-dealer-name-from-the-qr"),
], blocks=[
 ("cx-head (logo, language, menu button)", "CustomerHeader, LanguageSwitch inside CustomerShell", "components/layout/CustomerHeader, LanguageSwitch, CustomerShell"),
 ("cx-center, cx-avatar xl, cx-title, cx-sub", "WelcomePage (body)", "features/auth/components/WelcomePage"),
 ("cx-asst (assistant name and text)", "AssistantGreeting", "components/shared/AssistantGreeting"),
 ("cx-chips, cx-pill (dealer line)", "DealerLine", "features/auth/components/DealerLine"),
 ("cx-note", "WelcomePage (note text from UseText)", "features/auth/components/WelcomePage"),
 ("cx-action, cx-btn, cx-btn sec", "ActionBar", "components/ui/ActionBar"),
 ("cx-alert info", "AlertBanner (inactive dealer, entry error)", "components/ui/AlertBanner"),
], contract="API-AUTH-09, API-AUTH-10 (clients)")

sl(8, "Registration screen (CUS-02)", [8], "FE", [
 (8, "frontend/src/app/(public)/register/page.tsx", "RegisterRoute", "render", "FE", "none", "", "new"),
 (8, "frontend/src/features/auth/components/RegisterPage/RegisterPage.tsx", "RegisterPage", "render, submit", "FE", "API-AUTH-01, API-AUTH-02", "", "new"),
 (8, "frontend/src/features/auth/components/AgreeCheck/AgreeCheck.tsx", "AgreeCheck", "render", "FE", "none", "", "new"),
 (8, "frontend/src/components/ui/FormField/FormField.tsx", "FormField", "render", "FE", "none", "Label, input with optional prefix, hint and error text; used by every form.", "new"),
 (8, "frontend/src/features/auth/hooks/useRegister.ts", "useRegister", "submit", "FE", "API-AUTH-01", "", "new"),
 (8, "frontend/src/features/auth/hooks/useRequestCode.ts", "useRequestCode", "send", "FE", "API-AUTH-02", "Used by the registration screen (Send code) and the code screen (Resend code).", "new"),
 (8, "frontend/src/features/auth/services/registration.service.ts", "RegistrationApi", "register", "FE", "API-AUTH-01", "", "new"),
 (8, "frontend/src/features/auth/services/code-request.service.ts", "CodeRequestApi", "request", "FE", "API-AUTH-02", "", "new"),
 (8, "frontend/src/features/auth/schemas/registerSchema.ts", "RegisterSchema", "parse", "FE", "API-AUTH-01", "", "new"),
 (8, "frontend/src/store/registration-draft.store.ts", "RegistrationDraftStore", "save, read, clear", "FE", "none", "Keeps name, number and choices while the customer reads the consent screen; cleared at sign-in and at session end.", "new"),
], [
 ("RegisterPage.submit", "1 RegisterSchema.parse (name 2 to 80, ten digits with optional +91, box ticked) shows the field messages and sends nothing when wrong. 2 **Disable the button on the first tap and reuse the same Idempotency-Key until the answer arrives** (no second registration or text message). 3 RegistrationApi.register then CodeRequestApi.request with the registrationId. 4 alreadyRegistered true: show the registered message and Send me a code to sign in. 5 503 or a failed hand-off: show the text-message-failed alert with Try again and Change number. 6 **Name and number come back only as plain text through OutputEncoder.render.**", "RegisterSchema.parse, IdempotencyKey.create, RegistrationApi.register, CodeRequestApi.request, OutputEncoder.render"),
 ("RegisterPage.render", "Dealer line read-only (DealerLine), Name, Mobile number with +91 prefix, AgreeCheck with the link Read what you agree to (opens the consent route; the draft is saved first), ActionBar. Hindi labels from UseText. Usable at 390 px and on the kiosk touch screen (F21).", "FormField.render, AgreeCheck.render, DealerLine.render, RegistrationDraftStore.save"),
], hf=[
 ("CUS-02 Registration (main)", "dealer line, name, mobile, agree box, Send code", BASE + "HF-CUS-02-registration-name-and-mobile-number.html"),
 ("CUS-02 Mobile number already registered", "alert and Send me a code to sign in", BASE + "HF-CUS-02-registration-name-and-mobile-number.html#mobile-number-already-registered"),
 ("CUS-02 Text message could not be sent", "alert, Try again, Change number", BASE + "HF-CUS-02-registration-name-and-mobile-number.html#text-message-could-not-be-sent"),
], blocks=[
 ("cx-head with cx-back", "CustomerHeader (back arrow)", "components/layout/CustomerHeader"),
 ("cx-asst compact", "AssistantGreeting (compact)", "components/shared/AssistantGreeting"),
 ("cx-field, cx-label, cx-input-wrap, cx-prefix, cx-err", "FormField", "components/ui/FormField"),
 ("cx-check, cx-link (Read what you agree to)", "AgreeCheck", "features/auth/components/AgreeCheck"),
 ("cx-alert warn, err", "AlertBanner", "components/ui/AlertBanner"),
 ("cx-action, cx-btn", "ActionBar", "components/ui/ActionBar"),
], contract="API-AUTH-01, API-AUTH-02 (clients)")

sl(9, "Consent screen (CUS-03)", [9], "FE", [
 (9, "frontend/src/app/(public)/consent/page.tsx", "ConsentRoute", "render", "FE", "none", "", "new"),
 (9, "frontend/src/features/auth/components/ConsentPage/ConsentPage.tsx", "ConsentPage", "render", "FE", "API-AUTH-08", "", "new"),
 (9, "frontend/src/features/auth/components/ConsentChoices/ConsentChoices.tsx", "ConsentChoices", "render, toggle", "FE", "none", "", "new"),
 (9, "frontend/src/features/auth/components/FullTextPanel/FullTextPanel.tsx", "FullTextPanel", "render", "FE", "API-AUTH-08", "", "new"),
 (9, "frontend/src/features/auth/hooks/useConsentNotice.ts", "useConsentNotice", "query", "FE", "API-AUTH-08", "", "new"),
 (9, "frontend/src/features/auth/services/consent.service.ts", "ConsentApi", "notice, withdraw", "FE", "API-AUTH-08, API-AUTH-07", "The menu (EPIC-CUS-02, TBD-CUS01-02) calls withdraw(choices).", "new"),
], [
 ("ConsentPage.render", "1 useConsentNotice calls ConsentApi.notice in the chosen language. 2 Show summary, three choices (the learning record ticked, marked needed and locked), the never-kept note (nothing about children, no identity document number, no face or voice recording), the note on changing choices later, and Read the full text. 3 **All text from the server is shown as plain text through OutputEncoder.render.** 4 Back to registration or the back arrow saves the choices in RegistrationDraftStore.", "ConsentApi.notice, OutputEncoder.render, ConsentChoices.render, RegistrationDraftStore.save"),
 ("FullTextPanel.render", "Load the full text on tap; if it cannot be loaded show the message with Try again and Back to registration (state CUS-03 full text failed to load).", "ConsentApi.notice, AlertBanner.render"),
], hf=[
 ("CUS-03 Consent (main)", "summary, three choices, never-kept note, Read the full text, Back to registration", BASE + "HF-CUS-03-consent.html"),
 ("CUS-03 Hindi text", "all text in Hindi", BASE + "HF-CUS-03-consent.html#hindi-text"),
 ("CUS-03 Full text failed to load", "message, Try again", BASE + "HF-CUS-03-consent.html#full-text-failed-to-load"),
], blocks=[
 ("cx-card (the three choices)", "ConsentChoices", "features/auth/components/ConsentChoices"),
 ("cx-note, cx-link ft (full text)", "FullTextPanel", "features/auth/components/FullTextPanel"),
 ("cx-alert err (load failed)", "AlertBanner", "components/ui/AlertBanner"),
 ("cx-asst compact, cx-title", "AssistantGreeting, ConsentPage", "components/shared/AssistantGreeting"),
 ("cx-action, cx-btn sec", "ActionBar", "components/ui/ActionBar"),
], contract="API-AUTH-08 (client)")

sl(10, "Enter the code screen (CUS-04)", [10], "FE", [
 (10, "frontend/src/app/(public)/code/page.tsx", "CodeRoute", "render", "FE", "none", "", "new"),
 (10, "frontend/src/features/auth/components/CodePage/CodePage.tsx", "CodePage", "render, submit", "FE", "API-AUTH-03", "", "new"),
 (10, "frontend/src/features/auth/components/OtpBoxes/OtpBoxes.tsx", "OtpBoxes", "render, onPaste", "FE", "none", "", "new"),
 (10, "frontend/src/features/auth/components/ResendLink/ResendLink.tsx", "ResendLink", "render", "FE", "API-AUTH-02", "", "new"),
 (10, "frontend/src/features/auth/hooks/useVerifyCode.ts", "useVerifyCode", "submit", "FE", "API-AUTH-03", "", "new"),
 (10, "frontend/src/features/auth/hooks/useCountdown.ts", "useCountdown", "tick", "FE", "none", "Used for the resend wait, the locked wait, and by EPIC-CUS-02 for the idle notice counter.", "new"),
 (10, "frontend/src/features/auth/services/sign-in.service.ts", "SignInApi", "verify", "FE", "API-AUTH-03", "", "new"),
 (10, "frontend/src/features/auth/schemas/codeSchema.ts", "CodeSchema", "parse", "FE", "API-AUTH-03", "", "new"),
 (10, "frontend/src/store/session.store.ts", "SessionStore", "set, clear", "FE", "none", "Client-only marker (customer name, language, device kind, idle times); cleared by the session-ended handler of EPIC-CUS-02. No token is kept here (cookies are http-only).", "new"),
], [
 ("CodePage.submit", "1 CodeSchema.parse: **only six digits are sent** (anything else typed or pasted is dropped). 2 SignInApi.verify with the registrationId from the registration draft. 3 On success SessionStore.set and open the home screen. 4 CODE_WRONG: message That code is not right, boxes cleared, tries left. 5 CODE_EXPIRED: This code has expired and Send a new code. 6 CODE_LOCKED: Too many wrong codes with a countdown, boxes and Verify disabled. 7 **Each message is the fixed text for its state; it never shows the code or says whether an account exists.**", "CodeSchema.parse, SignInApi.verify, SessionStore.set, UseText.useText"),
 ("ResendLink.render", "Countdown from resendAfterSeconds (useCountdown); not tappable until zero; at the hourly limit show the wait message; Resend uses useRequestCode (slice 8). Change number returns to registration with the name kept.", "useCountdown.tick, useRequestCode.send"),
 ("OtpBoxes.render", "Six single-digit boxes, focus moves on, a pasted six-digit code fills all boxes, backspace goes back.", "none"),
], hf=[
 ("CUS-04 Enter the code (main)", "six boxes, Resend code with countdown, Verify, Change number", BASE + "HF-CUS-04-enter-the-code.html"),
 ("CUS-04 Code expired", "expired message, Send a new code", BASE + "HF-CUS-04-enter-the-code.html#code-expired"),
 ("CUS-04 Too many wrong codes", "locked message, countdown, boxes disabled", BASE + "HF-CUS-04-enter-the-code.html#too-many-wrong-codes"),
], blocks=[
 ("cx-otp, cx-otp-box (bad, dis)", "OtpBoxes", "features/auth/components/OtpBoxes"),
 ("cx-link (Resend with countdown)", "ResendLink", "features/auth/components/ResendLink"),
 ("cx-err, cx-alert warn", "AlertBanner, FormField error", "components/ui/AlertBanner"),
 ("cx-asst compact, cx-sub", "AssistantGreeting, CodePage", "components/shared/AssistantGreeting"),
 ("cx-action, cx-btn (Verify)", "ActionBar", "components/ui/ActionBar"),
], contract="API-AUTH-02, API-AUTH-03 (clients)")

# ------------------------------------------------------------------ slice 11
sl(11, "Text message send job (the connector hand-off)", [11], "BE", [
 (11, "libs/messaging/src/services/sms-send-job.service.ts", "SmsSendJob", "handle, onDeadLetter", "BE", "none (outbox effect sms.send-code)", "A handler registered with OutboxDispatcher; other epics send their own messages through the connector, not through this class.", "new"),
 (11, "libs/messaging/src/ports/text-message.port.ts", "TextMessagePort", "isConfigured, send", "BE", "none", "Implemented by the connector adapter of EPIC-INT-02; every text message of the platform goes through it.", "new"),
 (11, "libs/messaging/src/ports/text-message.fakes.ts", "InMemoryTextMessage", "isConfigured, send, seed, failNext", "BE", "none (test)", "Stand-in for tests of every epic that sends a message.", "new"),
 (11, "libs/messaging/src/services/sms-template.service.ts", "SmsTemplate", "render", "BE", "none", "", "new"),
 (11, "libs/messaging/src/errors/connector-not-configured.exception.ts", "ConnectorNotConfiguredException", "(503)", "BE", "API-AUTH-02", "", "new"),
 (11, "libs/messaging/src/errors/provider-failed.exception.ts", "ProviderFailedException", "(neutral failure)", "BE", "none", "", "new"),
 (11, "infra/monitoring/sms-dead-letter-alarm.tf", "SmsDeadLetterAlarm", "alarmOnThreshold", "IN", "none", "", "new"),
], [
 ("SmsSendJob.handle", "1 Read the outbox entry; decrypt the code with FieldCipher.decrypt. 2 SmsTemplate.render in the customer's language ({blue}wording suggested: programme name, the six digits, the life in minutes{/blue}). 3 TextMessagePort.send; the adapter reads the tenant's connector settings and **keys from the secret service (KeyServicePort.getKey), never from the repository, log or response** and calls the provider through OutsideCallClient.call (time limit, retry with growing waits, breaker). 4 On success mark done and clear the stored code. 5 **On failure map to ProviderFailedException with no provider detail; the dispatcher retries up to three times.** 6 No code or provider text goes to a log (MaskedLogger).", "FieldCipher.decrypt, SmsTemplate.render, TextMessagePort.send, KeyServicePort.getKey, OutsideCallClient.call, OutboxDispatcher.dispatch, MaskedLogger.error"),
 ("SmsSendJob.onDeadLetter", "After the third failure: OneTimeCodeRepository.markUnsent (so that **no usable code exists that was never sent**), SecurityEventEmitter.emit raises the alarm, the entry stays visible with the attempts.", "OneTimeCodeRepository.markUnsent, SecurityEventEmitter.emit, OutboxEntryRepository.markFailed, RetryPolicy.canRetry"),
], contract="none (internal; US-CUS01-011)",
   note="This story is an integration story; its classes are back-end code (kind BE) and the alarm rule is an infrastructure item (kind IN). The provider is the tenant's choice; delivery receipts are not used (TBD-CUS01-05).")

# ------------------------------------------------------------------ 7
OWNERSHIP = [
    ("API-AUTH-09 entry (public)", "US-CUS01-001", "EntryController, EntryResolver (slice 1)"),
    ("API-AUTH-08 consent notice (public), API-AUTH-07 withdrawal (signed in)", "US-CUS01-002", "ConsentController, ConsentService (slice 2)"),
    ("API-AUTH-01 register (public)", "US-CUS01-003", "RegistrationController, RegistrationService (slice 3)"),
    ("API-AUTH-02 request code (public)", "US-CUS01-004", "OneTimeCodeController, OneTimeCodeService (slice 4)"),
    ("API-AUTH-03 verify code and start session (public)", "US-CUS01-005", "SignInController, CodeVerificationService, CustomerSessionService (slice 5)"),
    ("API-AUTH-10 save language (signed in)", "US-CUS01-006", "ProfileController, CustomerProfileService (slice 6)"),
    ("API-AUTH-04 refresh, API-AUTH-05 end, API-AUTH-06 read session", "US-CUS02-003, 002, 001", "Owned by EPIC-CUS-02; they call `CustomerSessionService.end` and the platform session classes written here and in LLD-EPIC-PLT-01"),
    ("Standard error body, session cookies, idempotency", "Contract files and LLD-EPIC-PLT-01", "Reused"),
]

CTRL_INTRO = ("One row per control, grouped under A01 to A10, for every `AC-SEC-CUS-...` criterion of the stories of this epic. Most rows say `Reuse` and name the platform class and method of LLD-EPIC-PLT-01; "
              "the Class.method and the sub-task are those of this epic's own slice that calls or configures the class. Rows marked `New` are for a control the platform does not give (also listed in section 3). "
              "A criterion used by two stories (for example a back-end story and its screen) has one row for each.")
CTRL_END = ("The platform classes are not redesigned; the proof for each row is the security test of its criterion (`S`), run in the build.")
NA = {
    "A06": ("Libraries and their versions", "Not applicable in this epic: no library is chosen here; the dependency gates of LLD-EPIC-PLT-01 (PipelineGates, RegistryPolicy) apply to every epic"),
    "A08": ("Integrity of files, updates and data in transit between parts", "Not applicable in this epic: no file upload, no signed document and no inbound call; the signed dealer token is checked as a control under A01"),
}

CRIT = {
 "01-01": [(1, "EntryController", "resolve", "The welcome entry is served without a session because it is on the written public-route list; no other customer route opens without a valid token", "Reuse PublicRouteList.isPublic (LLD-EPIC-PLT-01)")],
 "01-02": [(1, "EntryResolver", "resolve", "A dealer token changed by hand gives no tenant or dealer data and the standard error", "Reuse HmacSigner.verify (LLD-EPIC-PLT-01)")],
 "01-03": [(1, "EntryQueryDto", "fields", "Script text or line breaks in the dealer token or language are plain text and never reach a header", "Reuse StrictValidationPipe.transform and SafeHeaderValue.clean (LLD-EPIC-PLT-01)"),
           (7, "WelcomePage", "render", "Dealer token and language shown on the welcome screen are plain text and nothing runs", "Reuse OutputEncoder.render (LLD-EPIC-PLT-01)")],
 "03-01": [(2, "ConsentController", "withdraw", "The consent text is public; a withdrawal without a valid session is refused", "Reuse RouteGuard.canActivate (LLD-EPIC-PLT-01)")],
 "03-02": [(2, "ConsentService", "withdraw", "A withdrawal for another customer's record is refused and nothing changes (customer taken from the token only)", "Reuse BaseModel.forTenant (LLD-EPIC-PLT-01)")],
 "03-03": [(2, "ConsentService", "withdraw", "Every consent choice and withdrawal writes an audit entry that cannot be changed", "Reuse AuditWriter.record (LLD-EPIC-PLT-01)")],
 "03-04": [(2, "ConsentChoicesTransformer", "toResponse", "Consent records are masked or left out of responses and logs unless the owner asks", "Reuse ResponseMapper.map (LLD-EPIC-PLT-01)")],
 "03-05": [(2, "ConsentController", "withdraw", "A withdrawal sent twice has no second effect and shows no error", "Reuse IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01)")],
 "03-06": [(2, "NoticeTextCleaner", "clean", "Tenant consent text with markup or script is returned as plain text", "New (epic-specific; server side of the platform text rule)"),
           (9, "ConsentPage", "render", "Consent text shown on the screen is plain text", "Reuse OutputEncoder.render (LLD-EPIC-PLT-01)")],
 "02-01": [(3, "RegisterDto", "fields", "Name or number with hostile strings is refused or stored as plain text; no query changes", "Reuse StrictValidationPipe.transform (LLD-EPIC-PLT-01)"),
           (8, "RegisterPage", "render", "Name and number shown back are plain text", "Reuse OutputEncoder.render (LLD-EPIC-PLT-01)")],
 "02-03": [(3, "FieldCipher", "encrypt", "Name and mobile number are encrypted with a keyed hash for lookup and are not in logs or error bodies", "New (add to platform; uses KeyServicePort and SensitiveFieldList)")],
 "02-04": [(3, "RegistrationController", "register", "A register call sent twice makes no second registration", "Reuse IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01)"),
           (8, "RegisterPage", "submit", "A double tap on Send code makes no second registration or text message", "New (front end: one Idempotency-Key per action, button disabled)")],
 "02-05": [(3, "RegistrationService", "register", "A register call without the signed dealer token, or with one of another tenant, is refused and written to the security log", "Reuse AuditWriter.recordRefusal (LLD-EPIC-PLT-01)")],
 "02-07": [(3, "RegistrationService", "register", "A registration writes an audit entry with the masked number, choices, time and result", "Reuse AuditWriter.record (LLD-EPIC-PLT-01)")],
 "02-02": [(4, "OneTimeCodeService", "request", "A code request reveals no more than the screen's own states and repeated requests are limited", "Reuse NeutralAnswerPolicy.respond (LLD-EPIC-PLT-01)")],
 "04-01": [(4, "OneTimeCodeHasher", "hash", "The code is made from the secure random source, stored only as a keyed hash and never in a response, log line or error body", "Reuse SecureRandom.digits (LLD-EPIC-PLT-01)")],
 "04-02": [(4, "CodeAttemptsPolicy", "assertCanRequest", "Code requests over the limit are refused with the standard error that does not say whether the number has an account", "Reuse RateLimiter.hit (LLD-EPIC-PLT-01)")],
 "01-X-02": [(4, "OneTimeCodeConfig", "values", "Code life, tries, wait and requests per hour come from typed central configuration", "New (epic-specific; follows the SecurityConfig pattern)")],
 "01-X-03": [(4, "CustomerSignInThreatNote", "walkThrough", "A threat note lists code guessing, number harvesting and text message pumping with the control for each", "Reuse ThreatNoteTemplate.copyFor (LLD-EPIC-PLT-01)")],
 "04-03": [(5, "CodeVerificationService", "verify", "A wrong, expired, used or locked code message reveals neither the correct code nor the account state", "Reuse NeutralAnswerPolicy.respond (LLD-EPIC-PLT-01)"),
           (10, "CodePage", "submit", "The screen shows only the fixed text of each code state", "New (front end: fixed text per state)")],
 "04-04": [(5, "CustomerSessionService", "start", "Cookies are http-only, secure and same-site and a new session value is issued; an old one no longer works", "Reuse SessionCookieWriter.write (LLD-EPIC-PLT-01)")],
 "04-05": [(5, "CodeVerificationService", "verify", "Two verify calls with the same code at the same moment: only one succeeds and one session is issued", "Reuse TransactionHelper.run (LLD-EPIC-PLT-01)")],
 "04-06": [(5, "CustomerSessionService", "end", "An ended session (idle, longest time, exit) is revoked, removed from the active list and audited", "Reuse SessionEnd.end (LLD-EPIC-PLT-01)")],
 "04-07": [(5, "SignInController", "verify", "The verify response tells browsers and proxies not to store it", "Reuse NoStoreInterceptor.intercept (LLD-EPIC-PLT-01)")],
 "04-08": [(5, "CodeVerifyDto", "fields", "A code that is not six digits is refused naming the field and nothing is checked", "Reuse StrictValidationPipe.transform (LLD-EPIC-PLT-01)"),
           (10, "CodeSchema", "parse", "Anything but digits is dropped and only six digits are sent", "New (front end schema)")],
 "04-09": [(5, "CodeVerificationService", "verify", "Every sign-in success, failure and lock-out is audited with the masked number; repeated failures raise an alert", "Reuse AuditWriter.record (LLD-EPIC-PLT-01)")],
 "04-10": [(5, "CodeVerificationService", "verify", "If the permission or token check fails inside the server the request is refused, never allowed", "Reuse FailClosedRunner.run (LLD-EPIC-PLT-01)")],
 "04-11": [(5, "CustomerSessionService", "start", "A staff access token sent to a customer route is refused because the audiences differ", "Reuse AccessTokenService.issue (LLD-EPIC-PLT-01)")],
 "02-06": [(11, "SmsSendJob", "handle", "The provider call times out, is retried within the limit and shows no provider detail to the customer", "Reuse OutsideCallClient.call (LLD-EPIC-PLT-01)")],
 "01-X-01": [(11, "SmsSendJob", "handle", "Connector settings and keys are held in the secret service and never in the repository, logs or responses", "Reuse KeyServicePort.getKey (LLD-EPIC-PLT-01)")],
 "01-X-04": [(11, "SmsSendJob", "onDeadLetter", "If a step fails after the code record is written, the writes are undone or the job is retried so that no code exists that was never sent", "Reuse OutboxDispatcher.dispatch (LLD-EPIC-PLT-01)")],
}

NEEDS = [
    ("Signed dealer token and its public key or secret", "TBD-Future (EPIC-TEN-02, US-TEN02-004)", "Slices 1, 3", "`DealerTokenPort.verify`", "`InMemoryDealerTokenVerifier`"),
    ("Kiosk record", "TBD-Future (EPIC-TEN-02, US-TEN02-007)", "Slice 1", "`KioskRegistrationPort.registerOnce`", "`InMemoryKioskRegistration`"),
    ("Tenant look, languages, idle times, retention", "TBD-Future (EPIC-TEN-01 settings service)", "Slices 1, 5; EPIC-CUS-02", "`TenantSettingsPort`", "`InMemoryTenantSettings` with the defaults 90 and 20 seconds"),
    ("Text message connector (choice, secret, provider call)", "TBD-Future (EPIC-INT-02); provider and sender awaited (Q-003, D-09)", "Slices 4, 11", "`TextMessagePort`", "`InMemoryTextMessage`; send job tests use `failNext`"),
    ("Tenant on a public route", "Answered by LLD-EPIC-PLT-02 for host, code and key id; this epic adds `PublicTenantResolver` for the signed dealer token and registration handle {blue}(point P-7){/blue}", "Slices 1, 3, 4, 5", "`PublicRoutes.tenantFrom` read by the platform interceptor", "Tests set the tenant directly"),
    ("Consent wording of the tenant (TBD-CUS01-01)", "TBD-Future", "Slice 2", "Row in `consent_notice`", "Sample text from `ConsentNoticeSeed`"),
    ("Menu screen that calls the withdrawal (TBD-CUS01-02)", "TBD-Future (EPIC-CUS-02, WF-20)", "Slices 2, 9", "`ConsentApi.withdraw`", "The operation is ready and marked internal"),
    ("Platform security classes", "Confirmed (LLD-EPIC-PLT-01)", "Every slice", "Class and method in section 7a", "Not needed (the LLD exists)"),
]

OTHERS_NEED = ("**EPIC-CUS-02** (session read, end, refresh, progress) calls `CustomerSessionService.end`, `CustomerRepository`, `SessionStore`, `ApiClient`, `CustomerShell`, `useCountdown`, `TenantSettingsPort`. "
               "**Message epics** (certificate message job, rewards) call `ConsentService.isGiven` before any message and `TextMessagePort.send`. "
               "**Every customer epic** uses `CustomerShell`, `CustomerHeader`, `LanguageSwitch`, `AssistantGreeting`, `FormField`, `AlertBanner`, `ActionBar`, `ApiClient`, `UseText` and `IdempotencyKey`. "
               "**EPIC-TEN-02** implements `DealerTokenPort` and `KioskRegistrationPort`; **EPIC-TEN-01** implements `TenantSettingsPort`; **EPIC-INT-02** implements `TextMessagePort`. The classes are listed in the register of section 3.")

RISKS = [
    ("The tenant on a public route depends on a signed value we do not make", "A wrong or missing token resolves no tenant; no data is read", "Fail closed (`FailClosedRunner`); `PublicTenantResolver` refuses and logs; stand-ins in tests"),
    ("Text message pumping and number harvesting", "Cost and privacy", "30 second wait, 5 an hour per number, address limit, neutral answer, alarm on dead letters (threat note in slice 4)"),
    ("The code sits briefly in the outbox payload so that the job can send it", "The code is in a table for the life of the job", "Stored encrypted (`FieldCipher`); cleared when done; {blue}request to the platform: an option on the outbox repository to clear a payload when marked done (P-6){/blue}"),
    ("Two kinds of device from one number", "Customer ID must be the same on kiosk and phone", "Customer found by the keyed hash of the number inside the tenant (slice 5); the same Customer ID is returned"),
    ("Text message provider not chosen yet (Q-003)", "No real code can be sent", "Port and stand-in; the tenant sets the connector later; the request is refused with an alarm until then"),
]

BUILD = [
    ("1", "Settings and ports with stand-ins: `OneTimeCodeConfig`, `DealerTokenPort`, `KioskRegistrationPort`, `TenantSettingsPort`, `TextMessagePort`; `FieldCipher`", "1, 4, 11 (parts)", "LLD-EPIC-PLT-01 steps 1 to 3"),
    ("2", "Models, repositories and the three migrations; `RegistrationHandle`, `MobileNumberPolicy`, `MobileLookupHasher`", "2, 3, 4", "step 1"),
    ("3", "Entry, tenant resolver, consent notice", "1, 2", "step 2"),
    ("4", "Register, request code, send job", "3, 4, 11", "steps 2 and 3"),
    ("5", "Verify, customer, session start and end", "5", "step 4 and the platform session classes (LLD-EPIC-PLT-01 step 4)"),
    ("6", "Save language", "6", "step 5"),
    ("7", "Front-end foundation rows, then welcome, registration, consent, code screens", "7, 8, 9, 10", "contracts of steps 3 to 6 or their stubs (parallel from step 1)"),
    ("8", "Sign-in journey test, tenancy probe list, threat note", "4, 5, 3", "steps 5 and 7"),
]

TESTS = [
    ("API (P)", "Vitest with supertest, `backend/tests/api`", "7 operations x the cases of the stories (counted at sub-task step)", "same"),
    ("Contract (C)", "contract test of the API rules", "7 (API-AUTH-01, 02, 03, 07, 08, 09, 10)", "same"),
    ("End-to-end (E)", "Playwright, `backend/tests/e2e` and `frontend/tests/e2e`", "1 journey WF-02 to WF-04 (register, code, sign in; kiosk and phone), plus the already-registered and expired paths", "same"),
    ("UX", "`frontend/tests/ux`", "12 (one per HF state of CUS-01 to CUS-04: 3 + 3 + 3 + 3), at 390 px and 1440 px, English and Hindi", "same"),
    ("Workflow (WF-) and integration (IT-)", "the owning epics", "W5 steps s1 to s9 take part; the end-to-end test of EPIC-TEN-02 (US-TEN02-008) calls `EntryResolver`", "-"),
]
TEST_NOTE = ("The dedicated OWASP (O), negative-case (N) and performance (F) suites are listed by name once their skills exist: {blue}O: the 31 criteria; N: one per refusal row of the steps tables; F: code request and verify at the limits{/blue}.")

OPEN = [
    ("P-1", "Which service holds the device kind (kiosk or phone) at sign-in? The contract has no input for it.", "{blue}The signed dealer token of a kiosk carries a kiosk id; `DealerTokenPort.verify` returns it; the registration stores `device_kind`; the session takes it (feeds `deviceKind` of API-AUTH-06){/blue}. Owner: EPIC-TEN-02 and EPIC-CUS-02"),
    ("P-2", "`FieldCipher` (field encryption) is not in the platform register", "Add it to LLD-EPIC-PLT-01 (libs/infrastructure, methods encrypt, decrypt); here it is marked New"),
    ("P-3", "`TextMessagePort`, `TenantSettingsPort`, `DealerTokenPort`, `KioskRegistrationPort` are written here as stand-ins", "Accept; the owner epics implement them and may move the port file with the same methods"),
    ("P-4", "Front-end foundation pieces (`ApiClient`, `UseText`, `TenantProvider`, shell, `FormField`, `AlertBanner`, `ActionBar`) have no owner. The LLDs of EPIC-CUS-03, 04 and 06 cite them as 'to come' under EPIC-CUS-02 or a foundation epic; TEN-01 and TEN-02 already cite LLD-EPIC-CUS-01", "Accept slice 7 as the owner until a foundation epic exists; CUS-03, 04 and 06 cite LLD-EPIC-CUS-01 slice 7"),
    ("P-5", "Numbers for the code: 6 digits, 5 minutes, 5 tries, 30 seconds, 5 requests an hour", "Suggested in the stories; kept in `OneTimeCodeConfig`; confirm with the tenant"),
    ("P-6", "The code is kept encrypted in the outbox payload until sent", "Ask the platform for a clear-payload option on `OutboxEntryRepository.markDone`; until then `SmsSendJob` clears it"),
    ("P-7", "`PublicRoutes` (LLD-EPIC-PLT-01) needs a field `tenantFrom` (dealerToken, registration, host, code, keyId) and `TenantContextInterceptor` must call `PublicTenantResolver` for the first two and `TenantResolverPort` (LLD-EPIC-PLT-02) for the rest", "Accept; five lines added by slice 1; change to the platform interceptor for the owner to confirm"),
    ("P-8", "Registration handle is a signed opaque value, not a plain id", "Accept; keeps the tenant filter working before sign-in"),
    ("P-9", "Structure v0.6 lists `code-sender.port.ts` in identity; this LLD uses the outbox instead", "Accept; update structure v0.7 (layer rule B3)"),
    ("P-10", "The full consent wording and the text message wording are samples", "Tenant gives the final text (TBD-CUS01-01); stored as data, not code"),
]
