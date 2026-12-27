# -*- coding: utf-8 -*-
"""Data of the EPIC-CUS-02 LLD. Read by build_lld_cus02.py with lld_cus0102_common.py.
Row = (story_no, path, class, methods, kind, contract, use, action)"""

EPIC = "CUS02"
EPIC_ID = "EPIC-CUS-02"
TITLE = "Session, menu and system states"
VERSION = "0.1"
STORIES = "docs/modules/CUS/stories/EPIC-CUS-02-session-menu-states/stories.json"
OUT = "docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md"
SCREENS = "CUS-20 Menu (Hindi, certificate earned), CUS-21 Are you still there? (red counter, Hindi), CUS-22 Session ended (kiosk, phone), CUS-23 Error, offline, empty and slow-network states (each card); 11 HF states"
SOURCES = "The epic and its stories; the HF pages of CUS-20 to CUS-23; LLD-EPIC-PLT-01 (the reuse register) and LLD-EPIC-CUS-01 (the customer sign-in classes); the project structure v0.6; the back-end and front-end scaffold; the HLD; the contract files in docs/openapi; the stories of EPIC-CUS-03 (progress states), EPIC-CUS-07 (certificate state), EPIC-TEN-01 (settings)"
PHASE_NOTE = "no administrator screen: the five front-end slices are customer screens (phase 1) and all back-end slices are phase 1"

PURPOSE = ("This is the Low-Level Design of **EPIC-CUS-02**. It designs how a signed-in customer **keeps and ends a session** (read the session, end it, renew the token, end a quiet session on the server), "
           "how **progress** is saved after every step and read on any device, how old progress is removed, and the four front-end groups: the menu, the idle notice, the session-ended screen, and the error, offline, empty and slow-network cards with the offline answer queue. "
           "It owns the progress classes (`ProgressService`, `ProgressSaveService`, `ProgressRepository`) that EPIC-CUS-03 (stages), EPIC-CUS-06 (assessment) and the reward epic cite. "
           "Sign-in and the customer session start and end are in **LLD-EPIC-CUS-01** (`CustomerSessionService`); the guards, token, session and audit controls are in **LLD-EPIC-PLT-01**. Both are cited, not repeated.")

APPROACH = [
    "**Reuse first.** The session is made, rotated and ended by the platform classes (`SessionService`, `RefreshRotation`, `SessionEnd`); `CustomerSessionService` of LLD-EPIC-CUS-01 is the customer-side caller. This epic adds only the tenant idle rule, the three session operations, and progress.",
    "**The server decides the time, the browser only shows it.** The idle and notice times come from the tenant settings (through `SessionSettingsProvider`), never from the browser. The server limit is idle time plus notice time, so a notice on the screen never meets an already ended session (rule of US-CUS02-003).",
    "**One way to end a session.** Exit, notice, counter, idle on a request, and the 15-minute sweep all call `SessionEnd.end` through `CustomerSessionService.end`. Nothing else revokes a session.",
    "**Progress saved after every step, safe to repeat.** `ProgressSaveService.save` is one transaction, idempotent, and later-save-wins except that a lesson already done never goes back. Scores and rewards are not changed here.",
    "**Assume, never block.** Stage states (EPIC-CUS-03), lessons (EPIC-CUS-03), scores (EPIC-CUS-06), rewards (reward epic), certificate state (EPIC-CUS-07) and tenant settings (EPIC-TEN-01) are reached through ports with stand-ins (section 3.4); EPIC-CUS-03 has already written the classes that implement the first two.",
    "**Nothing personal is left on the screen.** A session end clears stores, storage and caches; the only data that may stay is the offline answer queue, held encrypted and without name or number (open point P-8 of the stories, suggested answer).",
    "**Thin controllers, small classes** (250 lines per class, 30 per method). Controllers by module (`controllers/identity/`, `controllers/programme/`, rule B15).",
    "**Wording.** This is the secure coding baseline; nothing here claims a standard or certificate.",
]

SCAFFOLD = [
    ("backend/libs/identity (src/index.ts, src/module.ts)", "Empty; slices of LLD-EPIC-CUS-01 fill it", "Keep, extend", "Session read, refresh, idle policy (slices 1 and 3)"),
    ("backend/libs/learning", "Empty export and module", "Keep, extend", "Progress classes (slices 4, 5, 6); rule B14 (a new FRD module gets its own library) puts progress in `learning`, as structure v0.6 section 4.5 says"),
    ("backend/apps/customer-api", "Empty app", "Keep, extend", "`controllers/identity/` (session, end, refresh), `controllers/programme/` (progress), `guards/` (idle guard)"),
    ("backend/apps/scheduler-job", "`main.ts`, `module.ts`, `services/.gitkeep`", "Keep, extend", "Two timed jobs: idle sweep (15 minutes) and progress retention"),
    ("backend/config/", "`security.ts` from LLD-EPIC-PLT-01", "Extend", "New `customer-session.ts`"),
    ("backend/migrations/, tests/", "Only `.gitkeep`", "Extend", "One migration (progress), the session-end journey test, tenancy probe list"),
    ("frontend/src/app/(customer)", "Not yet present", "Extend", "`layout.tsx` (CustomerShell with the idle notice), `menu/page.tsx`, `ended/page.tsx`"),
    ("frontend/src/features/auth", "Filled by LLD-EPIC-CUS-01", "Extend", "Menu, idle timer, session-ended parts (the stories said `features/session`; see 3.3)"),
    ("frontend/src/components/layout, shared", "Filled by LLD-EPIC-CUS-01", "Extend", "`IdleNotice` (layout); `ConfirmDialog`, `StateMessage` (shared; both are named in structure v0.6)"),
    ("frontend/src/lib, store, resources", "Filled by LLD-EPIC-CUS-01", "Extend", "`session-expired-handler.ts`, `error-text.ts`, `connection-status.ts`, `offline/`; `resources/{en,hi}/states.ts`"),
    ("frontend/src/proxy.ts", "Extended by LLD-EPIC-PLT-01", "Keep (no change here)", "Header set is the platform's"),
]

PLATFORM_DOMAIN = ("Back end: **domain** code in `libs/identity` (session read, refresh, idle policy) and `libs/learning` (progress), and two timed jobs in `apps/scheduler-job`. "
                   "The session controls are **reused** from LLD-EPIC-PLT-01; the sign-in side is in LLD-EPIC-CUS-01. New items (section 7a): `CustomerSessionConfig` and five front-end helpers. Front end: customer screens only.")

HINTS = [
    ("ProgressService (backend libs/programme)", "ProgressService and ProgressSaveService in `libs/learning`", "Structure v0.6 has no `programme` library; progress belongs to `learning` (section 4.5)"),
    ("SessionService and SessionSettingsProvider (libs/identity)", "`CustomerSessionReader` and `SessionSettingsProvider` in `libs/identity/services`", "`SessionService` is the platform class of LLD-EPIC-PLT-01 and keeps its name; the customer reader is a new class"),
    ("SessionService end function (US-CUS02-002)", "`SessionEndController.end` calls `CustomerSessionService.end` (LLD-EPIC-CUS-01)", "The end is written once, in the sign-in LLD"),
    ("SessionService idle check and session cleanup job in `apps/background-worker` (US-CUS02-003)", "`IdleSessionPolicy`, `CustomerIdleGuard` (customer-api) and `CustomerIdleSweep` (`apps/scheduler-job`)", "Timed jobs go in `apps/scheduler-job` (B11); the check on each request is a guard"),
    ("ProgressRetentionJob in `apps/background-worker`", "`ProgressRetentionJob` in `apps/scheduler-job`", "Rule B11: timed jobs go in scheduler-job; it needs no queue"),
    ("features/session (stories US-CUS02-007 to 009)", "`features/auth` (menu, idle timer, session ended)", "Rule F17 names features by FRD module, not by screen group; structure v0.6 has no `session` feature"),
    ("features/system-states: SystemStateCards, OfflineAnswerQueue", "`components/shared/StateMessage`, `lib/error-text.ts`, `lib/offline/`", "Structure v0.6 lists `StateMessage (offline, slow, empty)` in `components/shared`; the queue is plumbing shared by lessons and quiz, so it is a lib"),
    ("IdleTimer and IdleNotice (features/session)", "`useIdleTimer` (hook in `features/auth`) and `IdleNotice` (`components/layout`)", "Structure v0.6 puts IdleNotice in the layout folder; the customer layout hosts it"),
    ("MenuScreen", "`MenuPage`", "Rule F3: a whole screen is named `<Thing>Page`"),
    ("SessionEndedScreen and DeviceDataCleaner (story US-CUS02-009)", "SessionEndedPage and DeviceDataCleaner", "Rule F3: a whole screen is named `<Thing>Page`; EPIC-CUS-04 cites the old name (point P-12)"),
    ("UnauthorizedException (stories)", "The standard 401 of LLD-EPIC-PLT-01 (`SessionExpiredException` for an idle session)", "No second class"),
]

CITES = [
    ("CustomerSessionService.end, CustomerRepository, SessionStore, ApiClient, CustomerShell, LanguageSwitch, ProfileApi, useCountdown, AssistantGreeting, ActionBar, AlertBanner, UseText, IdempotencyKey", "LLD-EPIC-CUS-01", "Called as written there; the end of a session is `CustomerSessionService.end`", "None needed; the LLD exists"),
    ("TenantSettingsPort (sessionTimes, retentionDays) and InMemoryTenantSettings", "LLD-EPIC-CUS-01 (port), implemented by LLD-EPIC-TEN-01 (to come)", "Idle and notice seconds per tenant and device kind; retention days", "The stand-in with the defaults 90 and 20 seconds, retention none"),
    ("StageProgressService (statesFor, refresh, assertUnlocked), NextStepPicker.pick (US-CUS03-002)", "LLD-EPIC-CUS-03 (written)", "Implements `StageStatePort` written here: the read calls `statesFor` (stage states and next step); the save calls `refresh` inside its own transaction", "Port `StageStatePort`; stand-in `InMemoryStageState`"),
    ("LessonProgressService.applyStep, TipStateRepository (US-CUS03-004)", "LLD-EPIC-CUS-03 (written)", "The save calls `applyStep(customer, lesson, state, tipIndex)` for the tip rules, after its own lesson-row rule and before `StageStatePort.refresh` (request of CUS-03 P-10, accepted)", "None needed (the LLD exists); tests use its fakes"),
    ("Scores of the assessment: AttemptSummaryService.summarise (US-CUS06-001)", "LLD-EPIC-CUS-06 (written)", "The read shows the scores held against the Customer ID; `summarise` takes the customer from the session", "Port `ResultsPort.scoresFor` implemented over it; stand-in `InMemoryResults` {blue}(method to confirm, P-9){/blue}"),
    ("Rewards: tier_grant read (CustomerRewardsController, CouponQueryService.ownCoupons)", "LLD-EPIC-RWD-01 (written)", "The read shows the rewards held against the Customer ID", "Port `ResultsPort.rewardsFor` implemented over the reward read; stand-in `InMemoryResults` {blue}(method to confirm, P-9){/blue}"),
    ("CertificateService (API-CRT-01, US-CUS07-002)", "LLD-EPIC-CUS-07 (to come)", "The read gives `certificateEarned`; the menu opens the certificate or the not-yet-earned screen", "Port `CertificateStatePort.isEarned`; stand-in `InMemoryCertificateState`"),
    ("ContentLessonReader.find, LessonNotFoundException (US-CUS03-003)", "LLD-EPIC-CUS-03 (written)", "Implements `LessonReaderPort` written here: the save checks that the lesson belongs to the tenant (another tenant's lesson is a 404)", "Port `LessonReaderPort`; stand-in `InMemoryLessonReader`"),
    ("HomePage, useProgress, useSaveTip (US-CUS03-008, 009)", "LLD-EPIC-CUS-03 (written)", "They call `ProgressApi.read` and `ProgressApi.save` and `OfflineAnswerQueue.add`; the menu opens the home screen", "None needed (they are callers)"),
    ("AskButton on the menu (TBD-CUS02-06)", "LLD-EPIC-CUS-04 (to come)", "The menu shows the button when the assistant epic provides it", "Not drawn here; the slot is left in `MenuPage`"),
    ("Security classes of the platform (SessionGuard, SessionService, SessionEnd, RefreshRotation, SessionCookieWriter, AccessTokenService, IdempotencyInterceptor, NoStoreInterceptor, ResponseMapper, BaseModel, TenantContext, TransactionHelper, AuditWriter, LogMasker, FailClosedRunner, SecurityConfig, StrictValidationPipe, StandardErrorFilter, OutputEncoder, NeutralAnswerPolicy and others)", "LLD-EPIC-PLT-01", "Named in the steps and in section 7a", "None needed"),
]

REGISTER_TITLE = "Customer session and progress classes (reuse register)"
REGISTER_INTRO = ("**This table is the one other epic LLDs cite for the session read, the idle rule and progress.** Names, folders and methods are stable. The sign-in and session start and end are in the register of LLD-EPIC-CUS-01; the platform session classes are in LLD-EPIC-PLT-01. "
                  "Columns: class, folder, methods, how an epic uses it, sub-task.")

ARCH = '''
flowchart TB
  subgraph FE["frontend: (customer) routes and features/auth"]
    PG["MenuPage, IdleNotice, SessionEndedPage, StateMessage"]
    CL["SessionApi, ProgressApi, OfflineAnswerQueue, DeviceDataCleaner, SessionExpiredHandler"]
  end
  subgraph APP["apps/customer-api"]
    CT["SessionController, SessionEndController, TokenRefreshController, ProgressController, ProgressSaveController, CustomerIdleGuard"]
  end
  subgraph JOB["apps/scheduler-job"]
    JB["CustomerIdleSweep, ProgressRetentionJob"]
  end
  subgraph ID["libs/identity"]
    IS["CustomerSessionReader, SessionSettingsProvider, CustomerTokenRefresher, IdleSessionPolicy"]
  end
  subgraph LN["libs/learning"]
    LS["ProgressService, ProgressSaveService, LaterWinsPolicy, RetentionPolicy, ProgressRepository"]
    LP["ports: StageStatePort, ResultsPort, CertificateStatePort, LessonReaderPort"]
  end
  subgraph PLT["reused: LLD-EPIC-PLT-01 and LLD-EPIC-CUS-01"]
    PL["SessionGuard, SessionService, RefreshRotation, SessionEnd, CustomerSessionService, IdempotencyInterceptor, TransactionHelper, AuditWriter"]
  end
  subgraph LATER["other epics through ports (to come)"]
    OT["CUS-03 stage rules and lesson reader, CUS-06 scores, RWD-01 rewards, CUS-07 certificate, TEN-01 settings"]
  end
  FE --> APP --> ID
  APP --> LN
  JOB --> ID
  JOB --> LN
  ID --> PLT
  LN --> PLT
  LP -.-> OT
'''
ARCH_NOTE = ("An arrow means \"may import\" (layer rule B3). `learning` and `identity` are both in the domain layer and do not import each other: the progress classes need no identity class (the customer id comes from the verified token). A dotted arrow is a port with a stand-in.")
STATE_TITLE = "Lesson progress state (the one lifecycle of this epic)"
STATE = '''
stateDiagram-v2
  [*] --> Seen: save state seen
  [*] --> Skipped: save state skipped
  Seen --> Done: save state done
  Skipped --> Seen: later save wins
  Skipped --> Done: save state done
  Seen --> Seen: later save of the tip wins
  Done --> Done: any later save is kept as done
  Done --> [*]: retention removes it
'''
STATE_NOTE = ("The rule is `LaterWinsPolicy.resolve`: of two saves of the same lesson the later saved one is kept, but a lesson already `done` never goes back (suggested, open point P-7 of the stories). The session life is the diagram in LLD-EPIC-PLT-01 section 4.2; this epic adds only the tenant idle limit to it.")
FRONT = ("Routes (thin, F1): `app/(customer)/layout.tsx` (CustomerShell with IdleNotice), `menu/page.tsx`, `ended/page.tsx`; `app/review/states/page.tsx` for the review build only. "
         "Feature `features/auth` (F6): `components/` (MenuPage, MenuRow, SessionEndedPage), `hooks/` (useSession, useIdleTimer, useExitSession, useKioskReturn), `services/session.service.ts`, `utils/device-data-cleaner.ts`. "
         "Shared: `components/layout/IdleNotice`, `components/shared/ConfirmDialog`, `components/shared/StateMessage`, `lib/session-expired-handler.ts`, `lib/error-text.ts`, `lib/connection-status.ts`, `lib/offline/` (queue and encrypted store), `features/programme/services/progress.service.ts` (the progress client, written here because this epic owns the contract), `resources/{en,hi}/states.ts`. No tenant name in any file (F19).")

TABLES = [
    ("progress", "libs/learning", "id, tenant_id, customer_id, lesson_id, state (seen, skipped, done), tip_index, saved_at", "One row per tenant, customer and lesson (unique); written in one transaction with the stage state; personal data, encrypted at rest (storage level, `EncryptionBaseline`); removed by the retention job", "02-X-02, 02-X-05, 02-X-06"),
    ("session (one column added)", "libs/identity (table of LLD-EPIC-PLT-01)", "device_kind (kiosk or phone)", "Set at sign-in by `CustomerSessionService.start`; read by `SessionSettingsProvider` and returned as `deviceKind` {blue}(point P-1: change to the PLT-01 migration){/blue}", "21-03"),
    ("idempotency_record", "libs/core (LLD-EPIC-PLT-01)", "used by the end, refresh and save routes", "No change", "20-03, 02-X-04"),
    ("audit_entry", "libs/audit (LLD-EPIC-PLT-01)", "session-end and retention entries", "No change", "20-01, 21-02, 02-X-06"),
]
RW = [
    ("001", "session, customer (through `CustomerRepository`), tenant settings (through `TenantSettingsPort`)", "session (last activity), audit_entry on refusal"),
    ("002", "session", "session (revoked), audit_entry, idempotency_record"),
    ("003", "session (last activity, refresh value), tenant settings", "session (new refresh value, or ended), audit_entry"),
    ("004", "progress, stage states (through `StageStatePort`), scores, rewards, certificate state (through ports)", "none"),
    ("005", "lesson (through `LessonReaderPort`), progress", "progress, idempotency_record (one transaction)"),
    ("006", "progress, tenant settings (retention)", "progress (delete), audit_entry"),
    ("007 to 011", "none (the screens use the contracts); browser memory and the device queue", "browser memory cleared at session end; the offline queue (device only)"),
]

FE_FIRST = "7 of LLD-EPIC-CUS-01"
FE_FOUNDATION = ("**Front-end foundation.** The shared frame, `ApiClient`, `UseText`, `TenantProvider`, `FormField`, `AlertBanner` and `ActionBar` are written once in slice 7 of LLD-EPIC-CUS-01; this epic uses them and adds only the pieces named in its own slices.")

BASE = "docs/HF-Mockups/HighFidelity/05-Customer/"

SLICES = []
def sl(no, title, stories, layer, rows, steps, **kw):
    d = dict(no=no, title=title, stories=stories, layer=layer, rows=rows, steps=steps)
    d.update(kw)
    SLICES.append(d)

# ------------------------------------------------------------------ 1
sl(1, "Read the session: who is signed in and the idle times (API-AUTH-06)", [1], "BE", [
 (1, "apps/customer-api/src/controllers/identity/session.controller.ts", "SessionController", "read", "BE", "API-AUTH-06", "", "new"),
 (1, "apps/customer-api/src/transformer/session-read.transformer.ts", "SessionReadTransformer", "toResponse", "BE", "API-AUTH-06", "", "new"),
 (1, "libs/identity/src/services/customer-session-reader.service.ts", "CustomerSessionReader", "read", "BE", "API-AUTH-06", "The first values are also given when the code is checked (LLD-EPIC-CUS-01 slice 5); both call read.", "new"),
 (1, "libs/identity/src/services/session-settings-provider.service.ts", "SessionSettingsProvider", "forTenant", "BE", "API-AUTH-06", "Gives idle, notice and device-kind seconds for a tenant; the idle policy, the sweep and the sign-in answer call it.", "new"),
 (1, "config/customer-session.ts", "CustomerSessionConfig", "values", "BE", "API-AUTH-06", "Defaults 90 and 20 seconds, longest session 8 hours, sweep every 15 minutes; used when the tenant sets nothing.", "new"),
 (1, "libs/identity/src/errors/session-not-found.exception.ts", "SessionNotFoundException", "(404 standard error)", "BE", "API-AUTH-06", "", "new"),
], [
 ("SessionController.read", "1 Signed-in route: SessionGuard and RouteGuard (global) refuse a call without a valid session with the standard error and a security-log entry. 2 CustomerIdleGuard (slice 3). 3 CustomerSessionReader.read. 4 SessionReadTransformer; NoStoreInterceptor marks the answer not cacheable.", "SessionGuard.canActivate, RouteGuard.canActivate, NoStoreInterceptor.intercept, CustomerSessionReader.read"),
 ("CustomerSessionReader.read", "1 **Session and tenant from the verified token only** (TenantContext.requireTenant); nothing from the request. 2 SessionService.validate; a session ended on another device gives SessionNotFoundException (404). 3 SessionSettingsProvider.forTenant(tenant, deviceKind). 4 CustomerRepository.findById for name and language. 5 Return customerId, name, language, idleSeconds, noticeSeconds, expiresAt, deviceKind; **no mobile number**.", "SessionService.validate, TenantContext.requireTenant, SessionSettingsProvider.forTenant, CustomerRepository.findById"),
 ("SessionSettingsProvider.forTenant", "1 TenantSettingsPort.sessionTimes(tenantId, deviceKind) read on each call (a change shows at the next read). 2 A phone with no phone time gets the kiosk values. 3 Missing values fall back to CustomerSessionConfig.values. 4 **Never a number written in the code and never a value sent by the browser.**", "TenantSettingsPort.sessionTimes, CustomerSessionConfig.values"),
], contract="API-AUTH-06 (owner US-CUS02-001)")

# ------------------------------------------------------------------ 2
sl(2, "End the session (API-AUTH-05)", [2], "BE", [
 (2, "apps/customer-api/src/controllers/identity/session-end.controller.ts", "SessionEndController", "end", "BE", "API-AUTH-05", "", "new"),
 (2, "tests/e2e/session-end.e2e.ts", "SessionEndJourney", "walkThrough, scanLogs", "BE", "WF-20, WF-21, WF-22", "", "new"),
], [
 ("SessionEndController.end", "1 Signed-in route (SessionGuard, RouteGuard). 2 **IdempotencyInterceptor: a double tap or retry with the same key has no second effect and the customer still sees the ended result.** 3 CustomerSessionService.end(session, reason exit) of LLD-EPIC-CUS-01: SessionEnd.end revokes the session and its family, removes it from the active list and writes the audit entry in one transaction. 4 SessionCookieWriter.clear on the answer; 204 no body. 5 **The end never touches a progress row**: progress was saved by the screen before the call. 6 **A later call with the old access or refresh value is refused** (SessionGuard), also from another device.", "SessionGuard.canActivate, IdempotencyInterceptor.intercept, CustomerSessionService.end, SessionEnd.end, SessionCookieWriter.clear"),
 ("SessionEndJourney.scanLogs", "Run the exit, notice and counter journeys, then scan the test-run log: **no mobile number or name in the clear**.", "LogMasker.mask"),
], contract="API-AUTH-05 (owner US-CUS02-002)",
   note="This slice has one controller because the end logic is `CustomerSessionService.end`, written once in LLD-EPIC-CUS-01 (slice 5).")

# ------------------------------------------------------------------ 3
sl(3, "End a quiet session on the server and renew the token (API-AUTH-04)", [3], "BE", [
 (3, "apps/customer-api/src/controllers/identity/token-refresh.controller.ts", "TokenRefreshController", "refresh", "BE", "API-AUTH-04", "", "new"),
 (3, "apps/customer-api/src/guards/customer-idle.guard.ts", "CustomerIdleGuard", "canActivate", "BE", "all signed-in routes", "Registered once after SessionGuard on customer-api; an epic adds nothing.", "new"),
 (3, "libs/identity/src/services/customer-token-refresher.service.ts", "CustomerTokenRefresher", "refresh", "BE", "API-AUTH-04", "", "new"),
 (3, "libs/identity/src/policies/idle-session.policy.ts", "IdleSessionPolicy", "limitFor, assertActive", "BE", "API-AUTH-04, API-AUTH-06", "Idle limit of a session = idle seconds + notice seconds of its tenant and device kind, never above the longest session.", "new"),
 (3, "libs/identity/src/repositories/session/contract.ts", "SessionRepository", "listIdleBefore", "BE", "API-AUTH-04", "", "extend"),
 (3, "apps/scheduler-job/src/services/customer-idle-sweep.service.ts", "CustomerIdleSweep", "run", "BE", "none (timed job, every 15 minutes)", "", "new"),
], [
 ("CustomerIdleGuard.canActivate", "1 Runs inside FailClosedRunner.run: **if the session service or the settings cannot answer, the request is refused, never allowed**. 2 IdleSessionPolicy.assertActive(session): the last activity is compared with the limit on every request, so the limit does not depend on the browser timer. 3 Past the limit: CustomerSessionService.end(reason idle) and SessionExpiredException (401). 4 Otherwise SessionService.touch records the request as use.", "FailClosedRunner.run, IdleSessionPolicy.assertActive, CustomerSessionService.end, SessionService.touch, SessionService.validate"),
 ("IdleSessionPolicy.limitFor", "1 SessionSettingsProvider.forTenant for tenant and device kind. 2 Add idle and notice seconds. 3 Cap by the longest session in SecurityConfig.session. 4 A refresh after the limit is refused.", "SessionSettingsProvider.forTenant, SecurityConfig.session"),
 ("CustomerTokenRefresher.refresh", "1 IdempotencyInterceptor. 2 IdleSessionPolicy.assertActive. 3 RefreshRotation.rotate with the refresh cookie: **a value used twice ends the whole session (RefreshReuseException)**. 4 SessionCookieWriter.write the new pair; 204; NoStoreInterceptor. 5 The shared request layer of the front end calls it; no screen does.", "IdleSessionPolicy.assertActive, RefreshRotation.rotate, SessionCookieWriter.write, NoStoreInterceptor.intercept, AccessTokenService.issue"),
 ("CustomerIdleSweep.run", "Every 15 minutes: 1 for each tenant IdleSessionPolicy.limitFor. 2 SessionRepository.listIdleBefore(cutoff). 3 For each, inside one transaction re-read the last activity (**a later request wins over the sweep**) and end it with SessionEnd.end (reason idle): revoked, removed from the active list, audit entry written. 4 One failure never stops the others.", "IdleSessionPolicy.limitFor, SessionRepository.listIdleBefore, SessionEnd.end, TransactionHelper.run"),
], contract="API-AUTH-04 (owner US-CUS02-003)",
   note="{blue}The refresh route is called with the refresh cookie when the access token has run out, so it is listed in `PublicRoutes` with the source `refresh cookie` (point P-3).{/blue}")

# ------------------------------------------------------------------ 4
sl(4, "Read my progress, scores and rewards (API-PRG-02)", [4], "BE", [
 (4, "apps/customer-api/src/controllers/programme/progress.controller.ts", "ProgressController", "read", "BE", "API-PRG-02", "", "new"),
 (4, "apps/customer-api/src/transformer/progress.transformer.ts", "ProgressTransformer", "toResponse", "BE", "API-PRG-02", "", "new"),
 (4, "libs/learning/src/services/progress.service.ts", "ProgressService", "read", "BE", "API-PRG-02", "The home screen and the stage-complete screen of EPIC-CUS-03 call read for percent, stage states and the next step.", "new"),
 (4, "libs/learning/src/models/progress.model.ts", "Progress", "(model)", "BE", "API-PRG-02, API-PRG-04", "", "new"),
 (4, "libs/learning/src/repositories/progress/contract.ts", "ProgressRepository", "listByCustomer, findForUpdate, upsertStep, deleteOlderThan", "BE", "API-PRG-02, API-PRG-04", "No other table or repository holds lesson progress; any epic that reads a lesson state for a customer goes through listByCustomer (tip states are in TipStateRepository of EPIC-CUS-03).", "new"),
 (4, "libs/learning/src/ports/stage-state.port.ts", "StageStatePort", "statesFor, refresh", "BE", "API-PRG-02, API-PRG-04", "Implemented by StageProgressService of EPIC-CUS-03 (written); the read calls statesFor, the save calls refresh.", "new"),
 (4, "libs/learning/src/ports/stage-state.fakes.ts", "InMemoryStageState", "statesFor, refresh, seed", "BE", "none (test)", "Stand-in for tests until the stage service is built.", "new"),
 (4, "libs/learning/src/ports/results.port.ts", "ResultsPort", "scoresFor, rewardsFor", "BE", "API-PRG-02", "Implemented by the assessment epic (scores) and the reward epic (rewards).", "new"),
 (4, "libs/learning/src/ports/results.fakes.ts", "InMemoryResults", "scoresFor, rewardsFor, seed", "BE", "none (test)", "", "new"),
 (4, "libs/learning/src/ports/certificate-state.port.ts", "CertificateStatePort", "isEarned", "BE", "API-PRG-02", "Implemented by the certificate epic (API-CRT-01).", "new"),
 (4, "libs/learning/src/ports/certificate-state.fakes.ts", "InMemoryCertificateState", "isEarned, seed", "BE", "none (test)", "", "new"),
 (4, "migrations/YYYYMMDDHHmm_create_progress_table.ts", "CreateProgressMigration", "up, down", "BE", "none", "", "new"),
 (4, "tests/tenancy/tenancy-probe.ts", "TenancyProbe", "crossTenantRead, crossTenantWrite", "BE", "API-PRG-02, API-PRG-04", "", "extend"),
], [
 ("ProgressController.read", "1 Signed-in route (SessionGuard, RouteGuard, CustomerIdleGuard). 2 No customer id in the path or query: the customer is the caller. 3 ProgressService.read. 4 ProgressTransformer: NoStoreInterceptor marks it not cacheable.", "SessionGuard.canActivate, NoStoreInterceptor.intercept, ProgressService.read"),
 ("ProgressService.read", "1 **Customer and tenant from the verified session only** (TenantContext.requireTenant); a customer or tenant id sent by the caller is ignored. 2 ProgressRepository.listByCustomer (tenant filter by BaseModel.forTenant). 3 StageStatePort.statesFor for stage states, percent and next step (implemented by StageProgressService and NextStepPicker of EPIC-CUS-03; the stage rules are theirs). 4 ResultsPort.scoresFor and rewardsFor. 5 CertificateStatePort.isEarned. 6 Compose percent, stagesStarted, stagesTotal, lessonsDone, lessonsTotal, stages, next, scores, rewards, certificateEarned.", "TenantContext.requireTenant, BaseModel.forTenant, ProgressRepository.listByCustomer, StageStatePort.statesFor, ResultsPort.scoresFor, CertificateStatePort.isEarned"),
], contract="API-PRG-02 (owner US-CUS02-004)")

# ------------------------------------------------------------------ 5
sl(5, "Save progress after every step (API-PRG-04)", [5], "BE", [
 (5, "apps/customer-api/src/controllers/programme/progress-save.controller.ts", "ProgressSaveController", "save", "BE", "API-PRG-04", "", "new"),
 (5, "apps/customer-api/src/dtos/programme/progress-save.dto.ts", "ProgressSaveDto", "fields", "BE", "API-PRG-04", "", "new"),
 (5, "apps/customer-api/src/transformer/progress-save.transformer.ts", "ProgressSaveTransformer", "toResponse", "BE", "API-PRG-04", "", "new"),
 (5, "libs/learning/src/services/progress-save.service.ts", "ProgressSaveService", "save", "BE", "API-PRG-04", "The lesson screens of EPIC-CUS-03 and the quiz of EPIC-CUS-06 save a step through the contract (their TipSaveClient and the quiz save); no other code writes a lesson state.", "new"),
 (5, "libs/learning/src/policies/later-wins.policy.ts", "LaterWinsPolicy", "resolve", "BE", "API-PRG-04", "", "new"),
 (5, "libs/learning/src/ports/lesson-reader.port.ts", "LessonReaderPort", "find", "BE", "API-PRG-04", "Implemented by ContentLessonReader of EPIC-CUS-03 (written).", "new"),
 (5, "libs/learning/src/ports/lesson-reader.fakes.ts", "InMemoryLessonReader", "find, seed", "BE", "none (test)", "", "new"),
], [
 ("ProgressSaveController.save", "1 Signed-in route; **IdempotencyInterceptor (Idempotency-Key header): the same key sent twice has no second effect.** 2 ProgressSaveDto through StrictValidationPipe: lessonId path, state seen, skipped or done, tipIndex integer 0 or more; **a wrong type, length or value is refused naming the field and nothing is saved**. 3 @RateLimit with LearningLimits.saveRule of LLD-EPIC-CUS-03. 4 ProgressSaveService.save. 5 ProgressSaveTransformer returns lessonId, state, tipIndex, savedAt, stageState.", "SessionGuard.canActivate, IdempotencyInterceptor.intercept, RateLimitGuard.canActivate, StrictValidationPipe.transform, ProgressSaveService.save"),
 ("ProgressSaveService.save", "1 LessonReaderPort.find inside the tenant; a lesson of another tenant or unknown gives LessonNotFoundException (404, LLD-EPIC-CUS-03). 2 In one TransactionHelper.run: ProgressRepository.findForUpdate (row lock); the state chosen by LaterWinsPolicy.resolve (the later saved result wins, **a lesson already done never goes back**); LessonProgressService.applyStep for the tip rules (a wrong state or tip number is refused naming the field); ProgressRepository.upsertStep; then StageStatePort.refresh so that the stage state is written with the step. **Nothing is half saved.** 3 The row is held against the customer id inside the tenant and is encrypted at rest (storage level). 4 Return the saved state with the stage state.", "LessonReaderPort.find, TransactionHelper.run, ProgressRepository.findForUpdate, LaterWinsPolicy.resolve, LessonProgressService.applyStep, ProgressRepository.upsertStep, StageStatePort.refresh, BaseModel.forTenant, EncryptionBaseline.encryptAtRest"),
], contract="API-PRG-04 (owner US-CUS02-005)")

# ------------------------------------------------------------------ 6
sl(6, "Remove progress after the tenant's retention period", [6], "BE", [
 (6, "apps/scheduler-job/src/services/progress-retention.service.ts", "ProgressRetentionJob", "run", "BE", "none (timed job)", "", "new"),
 (6, "libs/learning/src/policies/retention.policy.ts", "RetentionPolicy", "cutoffFor", "BE", "none", "", "new"),
 (6, "libs/learning/src/errors/retention-failed.exception.ts", "RetentionFailedException", "(job failure, logged)", "BE", "none", "", "new"),
], [
 ("ProgressRetentionJob.run", "1 For each tenant RetentionPolicy.cutoffFor (TenantSettingsPort.retentionDays); **if none is set do nothing**. 2 Inside the tenant, in batches and one transaction per batch, ProgressRepository.deleteOlderThan(cutoff). 3 **AuditWriter.record one entry per run and tenant: what, when, result.** 4 A failed batch is logged (masked) and raises RetentionFailedException for that tenant only. 5 A customer signing in afterwards sees a fresh start.", "RetentionPolicy.cutoffFor, TenantSettingsPort.retentionDays, ProgressRepository.deleteOlderThan, TransactionHelper.run, AuditWriter.record"),
], contract="none (timed job)",
   note="{blue}The retention value awaits question Q-009 (TBD-CUS02-04); until then no tenant has one and the job removes nothing.{/blue}")

# ------------------------------------------------------------------ FE 7
sl(7, "Menu screen (CUS-20)", [7], "FE", [
 (7, "frontend/src/app/(customer)/menu/page.tsx", "MenuRoute", "render", "FE", "none", "", "new"),
 (7, "frontend/src/features/auth/components/MenuPage/MenuPage.tsx", "MenuPage", "render, confirmExit", "FE", "API-AUTH-05, API-PRG-02", "", "new"),
 (7, "frontend/src/features/auth/components/MenuRow/MenuRow.tsx", "MenuRow", "render", "FE", "none", "", "new"),
 (7, "frontend/src/components/shared/ConfirmDialog/ConfirmDialog.tsx", "ConfirmDialog", "render", "FE", "none", "Ask a yes or no question with two buttons (Stay here, Exit session); used by any screen.", "new"),
 (7, "frontend/src/features/auth/hooks/useExitSession.ts", "useExitSession", "exit", "FE", "API-AUTH-05", "Exit from the menu, the notice or the counter: save, end, clear, show Session ended.", "new"),
 (7, "frontend/src/features/auth/services/session.service.ts", "SessionApi", "read, end", "FE", "API-AUTH-06, API-AUTH-05", "", "new"),
 (7, "frontend/src/lib/session-expired-handler.ts", "SessionExpiredHandler", "handle", "FE", "none", "Called by ApiClient on a 401: clears the screen and opens Session ended; a stale screen shows no earlier detail.", "new"),
], [
 ("MenuPage.render", "1 Rows in order: Language, My progress, My certificate, Exit session (MenuRow). 2 Language: LanguageSwitch (LLD-EPIC-CUS-01) changes the whole app at once and ProfileApi.saveLanguage keeps it. 3 My progress opens the home screen; My certificate opens the certificate screen or, if not earned, what is left to do (API-CRT-01 of EPIC-CUS-07). 4 **The name is shown as text through OutputEncoder.render and the mobile number is not on the screen at all.** 5 The Ask button slot is left for EPIC-CUS-04.", "LanguageSwitch.render, ProfileApi.saveLanguage, OutputEncoder.render, UseText.useText"),
 ("MenuPage.confirmExit", "1 Exit session opens ConfirmDialog (Stay here, Exit session); nothing ends until the customer confirms. 2 useExitSession.exit: **only one end call is sent whatever the number of taps** (the button is disabled and the same Idempotency-Key is kept). 3 Flush the offline queue once, save progress, SessionApi.end, DeviceDataCleaner.clear, open Session ended. 4 A failed end call is retried until it works; the screen clears its data whatever the answer.", "ConfirmDialog.render, useExitSession.exit, OfflineAnswerQueue.flush, SessionApi.end, DeviceDataCleaner.clear, IdempotencyKey.create"),
 ("SessionExpiredHandler.handle", "On a 401 or 404 of the session: SessionStore.clear, DeviceDataCleaner.clear, route to Session ended with no earlier detail (also after the browser Back button).", "SessionStore.clear, DeviceDataCleaner.clear"),
], hf=[
 ("CUS-20 Menu (main)", "Language, My progress, My certificate, Exit session, confirm dialog", BASE + "HF-CUS-20-menu.html"),
 ("CUS-20 Hindi labels", "all labels, the confirmation text and the Language switch in Hindi", BASE + "HF-CUS-20-menu.html#hindi-labels"),
 ("CUS-20 Certificate earned", "My certificate shows the earned state", BASE + "HF-CUS-20-menu.html#certificate-earned"),
], blocks=[
 ("cx-head with cx-back", "CustomerHeader (LLD-EPIC-CUS-01)", "components/layout/CustomerHeader"),
 ("cb-menu-lang (language row)", "LanguageSwitch menu variant (LLD-EPIC-CUS-01)", "components/layout/LanguageSwitch"),
 ("cx-row, cx-row g pct, cx-row danger", "MenuRow", "features/auth/components/MenuRow"),
 ("cx-ask (Ask button)", "AskButton slot (EPIC-CUS-04)", "features/auth/components/MenuPage"),
 ("scrim, modal, modal-head, modal-foot, btn-primary, btn-secondary", "ConfirmDialog", "components/shared/ConfirmDialog"),
 ("cx-asst compact, cx-note", "AssistantGreeting (LLD-EPIC-CUS-01), MenuPage", "components/shared/AssistantGreeting"),
], contract="API-AUTH-05, API-AUTH-06, API-PRG-02 (clients)")

# ------------------------------------------------------------------ FE 8
sl(8, "Are you still there? notice (CUS-21)", [8], "FE", [
 (8, "frontend/src/app/(customer)/layout.tsx", "CustomerLayout", "render", "FE", "none", "Wraps every signed-in route in CustomerShell with the idle notice.", "new"),
 (8, "frontend/src/components/layout/IdleNotice/IdleNotice.tsx", "IdleNotice", "render", "FE", "API-AUTH-05", "", "new"),
 (8, "frontend/src/features/auth/hooks/useIdleTimer.ts", "useIdleTimer", "start, reset, onServerEnd", "FE", "API-AUTH-06", "", "new"),
 (8, "frontend/src/features/auth/hooks/useSession.ts", "useSession", "query", "FE", "API-AUTH-06", "Gives the customer name, language, idle and notice seconds; any screen that needs the session reads it here.", "new"),
], [
 ("useIdleTimer.start", "1 idleSeconds and noticeSeconds come from useSession (SessionApi.read), never from a constant. 2 After the idle seconds without touch or voice (a playing video or an open quiz question counts as use for the timer, open point P-10) show IdleNotice over a dimmed copy of the screen. 3 Counter counts down from the notice seconds, red in the last 5 seconds. 4 I'm still here: close the notice, restart the count and make a request (useSession refetch) so that the server records the use. 5 Exit session or the counter at zero: useExitSession.exit (progress saved first), then Session ended. 6 No connection at zero: clear personal details from the screen and retry the end call when the connection returns.", "SessionApi.read, useExitSession.exit, DeviceDataCleaner.clear, ConnectionStatus.onChange, useCountdown.tick"),
 ("useIdleTimer.onServerEnd", "**If the server has ended the session although the timer did not run, the next call is refused (401): show no personal details and open Session ended** through SessionExpiredHandler.handle.", "SessionExpiredHandler.handle"),
], hf=[
 ("CUS-21 Are you still there? (main)", "notice over a dimmed screen, I'm still here, Exit session, counter", BASE + "HF-CUS-21-are-you-still-there.html"),
 ("CUS-21 Counter in the last 5 seconds (red)", "counter in red", BASE + "HF-CUS-21-are-you-still-there.html#counter-in-the-last-5-seconds-red"),
 ("CUS-21 Hindi text", "heading, choices, counter text in Hindi", BASE + "HF-CUS-21-are-you-still-there.html#hindi-text"),
], blocks=[
 ("cb-over, cb-ghost (dimmed copy of the screen)", "IdleNotice (overlay)", "components/layout/IdleNotice"),
 ("cb-scrim, cb-dlg (dialog)", "IdleNotice (dialog)", "components/layout/IdleNotice"),
 ("cb-count-n, cdn, red", "IdleNotice (counter, uses useCountdown)", "components/layout/IdleNotice"),
 ("cx-btn, cx-btn sec", "ActionBar (LLD-EPIC-CUS-01)", "components/ui/ActionBar"),
], contract="API-AUTH-06, API-AUTH-05 (clients)")

# ------------------------------------------------------------------ FE 9
sl(9, "Session ended and nothing left on the screen (CUS-22)", [9], "FE", [
 (9, "frontend/src/app/(customer)/ended/page.tsx", "EndedRoute", "render", "FE", "none", "", "new"),
 (9, "frontend/src/features/auth/components/SessionEndedPage/SessionEndedPage.tsx", "SessionEndedPage", "render", "FE", "none", "", "new"),
 (9, "frontend/src/features/auth/utils/device-data-cleaner.ts", "DeviceDataCleaner", "clear", "FE", "none", "Call clear() on every session end; it keeps only the offline answer queue.", "new"),
 (9, "frontend/src/features/auth/hooks/useKioskReturn.ts", "useKioskReturn", "start", "FE", "none", "", "new"),
 (9, "frontend/tests/ux/session-ended.ux.ts", "SessionEndedUxCheck", "scanLogs, checkBackButton", "FE", "none", "", "new"),
], [
 ("SessionEndedPage.render", "1 Say Your session has ended and that nothing is kept on the screen; no name, number or result. 2 Start again opens the welcome screen. 3 **Kiosk: returns to the welcome screen by itself after the return wait (tenant setting, default 10 seconds, TBD-CUS02-07) through useKioskReturn.start; phone: no automatic return and a line that the customer can come back any time.** 4 The page is marked not to be stored (no-store).", "useKioskReturn.start, DeviceDataCleaner.clear, UseText.useText, AddressMap.routes"),
 ("DeviceDataCleaner.clear", "**Remove personal details (name, number, scores) from the screen, from browser storage and from the cache**: reset every store (SessionStore, RegistrationDraftStore, LanguageStore keeps only the language), clear the TanStack query cache, local and session storage, and cache storage; keep only the encrypted offline queue. Replace the history entry so that Back shows no earlier signed-in screen.", "SessionStore.clear, RegistrationDraftStore.clear"),
 ("SessionEndedUxCheck.scanLogs", "UX test: end the session, press Back, assert no earlier screen or detail; scan the test-run log for a mobile number or a name in the clear.", "LogMasker.mask"),
], hf=[
 ("CUS-22 Session ended (main)", "message, Start again", BASE + "HF-CUS-22-session-ended.html"),
 ("CUS-22 Kiosk with automatic return", "automatic return bar", BASE + "HF-CUS-22-session-ended.html#kiosk-with-automatic-return"),
 ("CUS-22 Phone with a come back any time line", "no automatic return, line shown", BASE + "HF-CUS-22-session-ended.html#phone-with-a-come-back-any-time-line"),
], blocks=[
 ("cx-center, cb-big-i, cx-title lg, cx-sub", "SessionEndedPage (body)", "features/auth/components/SessionEndedPage"),
 ("cb-bar (automatic return)", "SessionEndedPage with useKioskReturn", "features/auth/hooks/useKioskReturn"),
 ("cx-action, cx-btn", "ActionBar (LLD-EPIC-CUS-01)", "components/ui/ActionBar"),
 ("cx-note, cx-ref", "SessionEndedPage (come back any time line)", "features/auth/components/SessionEndedPage"),
], contract="API-AUTH-05 (client)")

# ------------------------------------------------------------------ FE 10
sl(10, "Error, offline, empty and slow-network cards (CUS-23)", [10], "FE", [
 (10, "frontend/src/app/review/states/page.tsx", "StateReviewRoute", "render", "FE", "none", "Review build only: shows each card once.", "new"),
 (10, "frontend/src/components/shared/StateMessage/StateMessage.tsx", "StateMessage", "render", "FE", "none", "Show one card for offline, server error, empty, slow, text message not sent, microphone or camera blocked; a real screen asks for the one matching card.", "new"),
 (10, "frontend/src/lib/error-text.ts", "ErrorText", "forResponse, forCodeFailure", "FE", "none", "Turn a standard error body or a code failure into the customer text; the only place a failure becomes text.", "new"),
 (10, "frontend/src/resources/en/states.ts", "StatesTextEn", "strings", "FE", "none", "", "new"),
 (10, "frontend/src/resources/hi/states.ts", "StatesTextHi", "strings", "FE", "none", "", "new"),
], [
 ("StateMessage.render", "1 One card per situation: offline (answers are kept and sent when the connection returns, Try again), something went wrong on our side (not the customer's fault, Try again), nothing here yet (what to finish first, Go to the lessons), slow connection (still trying, progress bar, Keep waiting), text message not sent (check the number), microphone or camera blocked (allow it in the phone settings, Type instead). 2 **Only the one matching card is shown on a real screen, in the customer's language.** 3 Text from UseText; wording of the tenant is TBD-CUS02-08.", "ErrorText.forResponse, ErrorText.forCodeFailure, ConnectionStatus.online, UseText.useText, AlertBanner.render"),
 ("ErrorText.forResponse", "**Read only the standard error body (code) and return a fixed text; never a stack, query, path or library name**, whatever the server sent.", "StandardErrorFilter.catch"),
 ("ErrorText.forCodeFailure", "**The text message failure wording is the same whether or not the number is registered and never says if an account exists.**", "NeutralAnswerPolicy.respond"),
], hf=[
 ("CUS-23 Error, offline, empty and slow-network states (main)", "offline, server error, empty, slow, text message not sent, microphone or camera blocked", BASE + "HF-CUS-23-error-offline-empty-and-slow-network-sta.html"),
 ("CUS-23 Each card is a state of a real screen", "the cards shown inside the real screen frames", BASE + "HF-CUS-23-error-offline-empty-and-slow-network-sta.html#each-card-is-a-state-of-a-real-screen"),
], blocks=[
 ("cb-err-grid, cb-ecard, h", "StateMessage (card)", "components/shared/StateMessage"),
 ("cb-bar (slow progress bar)", "StateMessage (slow variant)", "components/shared/StateMessage"),
 ("cb-map, cx-row g (empty card links)", "StateMessage (empty variant)", "components/shared/StateMessage"),
 ("cx-btn, cx-btn sec", "ActionBar (LLD-EPIC-CUS-01)", "components/ui/ActionBar"),
], contract="none (display only)")

# ------------------------------------------------------------------ FE 11
sl(11, "Offline answer queue and the progress client", [11], "FE", [
 (11, "frontend/src/lib/offline/offline-answer-queue.ts", "OfflineAnswerQueue", "add, flush, clearOnExit", "FE", "API-PRG-04", "Call add(step) for every step or answer; it saves at once when online and keeps it when offline; flush sends each once with its key.", "new"),
 (11, "frontend/src/lib/offline/encrypted-queue-store.ts", "EncryptedQueueStore", "put, takeAll, wipe", "FE", "none", "", "new"),
 (11, "frontend/src/lib/connection-status.ts", "ConnectionStatus", "online, onChange", "FE", "none", "", "new"),
 (11, "frontend/src/features/programme/services/progress.service.ts", "ProgressApi", "read, save", "FE", "API-PRG-02, API-PRG-04", "The one client of the two progress contracts; the lesson, home and quiz screens call it.", "new"),
], [
 ("OfflineAnswerQueue.add", "1 ProgressApi.save with a new Idempotency-Key. 2 On a network error or while offline, EncryptedQueueStore.put (encrypted, the key held in memory, **no name or number in the entry**, kept for the Customer ID only). 3 StateMessage offline card says answers are kept. 4 When ConnectionStatus.onChange reports online, flush sends each entry in order with its own key; the server saves each once; progress is the same on every device. 5 A step refused by the platform is dropped with the standard message and does not block the rest.", "ProgressApi.save, EncryptedQueueStore.put, ConnectionStatus.onChange, IdempotencyKey.create"),
 ("OfflineAnswerQueue.clearOnExit", "**On session end flush once; whatever could not be sent stays encrypted without name or number, for the same Customer ID only, and is removed once sent** (suggested answer to open point P-8). Nothing else of the customer stays on the device (DeviceDataCleaner keeps only this).", "EncryptedQueueStore.wipe, DeviceDataCleaner.clear"),
], contract="API-PRG-02, API-PRG-04 (clients)")

# ------------------------------------------------------------------ 7
OWNERSHIP = [
    ("API-AUTH-06 read session", "US-CUS02-001", "SessionController, CustomerSessionReader (slice 1)"),
    ("API-AUTH-05 end session", "US-CUS02-002", "SessionEndController (slice 2); the end is `CustomerSessionService.end` of LLD-EPIC-CUS-01"),
    ("API-AUTH-04 refresh token", "US-CUS02-003", "TokenRefreshController, CustomerTokenRefresher (slice 3)"),
    ("API-PRG-02 my progress", "US-CUS02-004", "ProgressController, ProgressService (slice 4); the screen client is `ProgressApi` (slice 11); EPIC-CUS-03 calls it"),
    ("API-PRG-04 save a step", "US-CUS02-005", "ProgressSaveController, ProgressSaveService (slice 5); the screen client is `ProgressApi` (slice 11); EPIC-CUS-03 calls it"),
    ("API-AUTH-01 to 03, 07 to 10", "EPIC-CUS-01", "Used: `CustomerSessionService`, `CustomerRepository`, `SessionStore`, `ProfileApi`"),
    ("API-CRT-01 certificate state", "US-CUS07-002", "Read through `CertificateStatePort` and opened by the menu"),
]

CTRL_INTRO = ("One row per control, grouped under A01 to A10, for every `AC-SEC-CUS-...` criterion of the stories of this epic. Most rows say `Reuse` and name the platform class and method of LLD-EPIC-PLT-01 (or a class of LLD-EPIC-CUS-01); "
              "the Class.method and the sub-task are those of this epic's own slice that calls or configures the class. Rows marked `New` are for a control the platform does not give. "
              "A criterion used by several stories has one row for each story's class.")
CTRL_END = ("The platform classes are not redesigned; the proof for each row is the security test of its criterion (`S`), run in the build.")
NA = {
    "A06": ("Libraries and their versions", "Not applicable in this epic: no library is chosen here; the dependency gates of LLD-EPIC-PLT-01 apply to every epic"),
    "A08": ("Integrity of files, updates and data in transit between parts", "Not applicable in this epic: no file upload, signed document or inbound call"),
    "A10": ("Calls to other addresses made on a user's behalf", "Not applicable in this epic: the server makes no outside call (the text message send is in LLD-EPIC-CUS-01)"),
}

CRIT = {
 "21-03": [(1, "CustomerSessionConfig", "values", "Idle and notice times come from typed central configuration per tenant, not a number in the code or a value sent by the browser", "New (epic-specific; follows the SecurityConfig pattern, section 3)")],
 "02-X-01": [(1, "SessionController", "read", "A session read without a valid session is refused with the standard error and a security-log entry", "Reuse SessionGuard.canActivate (LLD-EPIC-PLT-01)"),
             (4, "ProgressController", "read", "Progress read without a valid session is refused and logged", "Reuse SessionGuard.canActivate (LLD-EPIC-PLT-01)"),
             (5, "ProgressSaveController", "save", "Progress save without a valid session is refused and logged", "Reuse SessionGuard.canActivate (LLD-EPIC-PLT-01)")],
 "20-04": [(1, "SessionReadTransformer", "toResponse", "The session answer carries the name but no mobile number and is not to be stored by browsers or proxies", "Reuse ResponseMapper.map and NoStoreInterceptor.intercept (LLD-EPIC-PLT-01)"),
           (7, "MenuPage", "render", "The menu shows the name as text and never the mobile number", "Reuse OutputEncoder.render (LLD-EPIC-PLT-01)")],
 "20-01": [(2, "SessionEndController", "end", "After exit the same access or refresh value is refused and an audit entry for the end exists", "Reuse SessionEnd.end (LLD-EPIC-PLT-01)"),
           (7, "SessionExpiredHandler", "handle", "A stale screen or the Back button after exit shows Session ended and no earlier detail", "New (front end: one handler for every refusal)")],
 "20-03": [(2, "SessionEndController", "end", "Exit sent twice has no second effect and the customer still sees the ended result", "Reuse IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01)"),
           (7, "useExitSession", "exit", "A double tap on Exit session sends one end call", "New (front end: button disabled, one key per action)")],
 "22-02": [(2, "SessionEndController", "end", "A revoked token used from another device is refused; signing in again issues a new session value", "Reuse SessionGuard.canActivate (LLD-EPIC-PLT-01)")],
 "22-03": [(2, "SessionEndJourney", "scanLogs", "The log of the end-of-session test run has no mobile number or name in the clear", "Reuse LogMasker.mask (LLD-EPIC-PLT-01)"),
           (9, "SessionEndedUxCheck", "scanLogs", "The log of the session-ended screen test has no mobile number or name in the clear", "Reuse LogMasker.mask (LLD-EPIC-PLT-01)")],
 "21-01": [(3, "CustomerIdleGuard", "canActivate", "A session idle past the limit is refused on any request even if the kiosk timer did not run", "Reuse SessionService.validate (LLD-EPIC-PLT-01)"),
           (8, "useIdleTimer", "onServerEnd", "When the server ended the session the screen shows no personal details and opens Session ended", "New (front end)")],
 "21-02": [(3, "CustomerIdleSweep", "run", "An idle time-out revokes the session, removes it from the active list and writes an audit entry", "Reuse SessionEnd.end (LLD-EPIC-PLT-01)")],
 "21-04": [(3, "CustomerIdleGuard", "canActivate", "If the session service fails during the idle check the request is refused, never allowed", "Reuse FailClosedRunner.run (LLD-EPIC-PLT-01)")],
 "02-X-02": [(4, "ProgressService", "read", "A progress read with another customer's identifier returns nothing of that customer (held against the Customer ID inside the tenant)", "Reuse BaseModel.forTenant (LLD-EPIC-PLT-01)"),
             (5, "ProgressSaveService", "save", "A progress save with another customer's identifier changes nothing of that customer", "Reuse BaseModel.forTenant (LLD-EPIC-PLT-01)")],
 "20-02": [(4, "ProgressService", "read", "Changing the customer or tenant identifier in a request returns only the signed-in customer's own record", "Reuse TenantContext.requireTenant (LLD-EPIC-PLT-01)")],
 "02-X-05": [(4, "ProgressTransformer", "toResponse", "A progress read response is marked not to be stored by browsers", "Reuse NoStoreInterceptor.intercept (LLD-EPIC-PLT-01)"),
             (5, "ProgressSaveService", "save", "Progress is encrypted at rest when saved", "Reuse EncryptionBaseline.encryptAtRest (LLD-EPIC-PLT-01)")],
 "02-X-03": [(5, "ProgressSaveDto", "fields", "A save with a wrong type, length or value is refused naming the field and nothing is saved", "Reuse StrictValidationPipe.transform (LLD-EPIC-PLT-01)")],
 "02-X-04": [(5, "ProgressSaveController", "save", "A progress save sent twice with the same key has no second effect", "Reuse IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01)")],
 "02-X-06": [(6, "ProgressRetentionJob", "run", "Retention removal writes an audit entry with what, when and result", "Reuse AuditWriter.record (LLD-EPIC-PLT-01)")],
 "22-01": [(9, "DeviceDataCleaner", "clear", "After a session end name, number and scores are removed from the screen, browser storage and cache and the page is not stored", "New (front end)")],
 "23-01": [(10, "ErrorText", "forResponse", "A failure card holds no stack, query, path or library name; the server body is the standard failure body", "Reuse StandardErrorFilter.catch (LLD-EPIC-PLT-01)")],
 "23-02": [(10, "ErrorText", "forCodeFailure", "The wording for a text message that could not be sent is the same for a registered and an unregistered number", "Reuse NeutralAnswerPolicy.respond (LLD-EPIC-PLT-01)")],
 "23-03": [(11, "OfflineAnswerQueue", "clearOnExit", "After sign-out no personal detail stays in the device store other than what the exit rule allows", "New (front end; rule of open point P-8)")],
}

NEEDS = [
    ("Idle and notice seconds, phone times, kiosk return wait, retention days", "TBD-Future (EPIC-TEN-01); TBD-CUS02-01, -04, -07", "Slices 1, 3, 6, 9", "`TenantSettingsPort` of LLD-EPIC-CUS-01", "`InMemoryTenantSettings`: 90 and 20 seconds, same for phone, return wait 10 seconds, retention none"),
    ("Stage state, percent, next step, tip rules, lesson check", "Confirmed (LLD-EPIC-CUS-03, written: `StageProgressService`, `NextStepPicker`, `LessonProgressService.applyStep`, `ContentLessonReader`)", "Slices 4, 5", "`StageStatePort`, `LessonReaderPort`", "`InMemoryStageState`, `InMemoryLessonReader`"),
    ("Scores and rewards held against the Customer ID", "TBD-Future (EPIC-CUS-06, EPIC-RWD-01)", "Slice 4", "`ResultsPort`", "`InMemoryResults`"),
    ("Certificate state (`certificateEarned`, API-CRT-01)", "TBD-Future (EPIC-CUS-07); TBD-CUS02-02", "Slices 4, 7", "`CertificateStatePort`", "`InMemoryCertificateState`"),
        ("Ask button of the assistant", "TBD-Future (EPIC-CUS-04); TBD-CUS02-06", "Slice 7", "Slot in `MenuPage`", "Not shown"),
    ("Wording and Hindi text of the tenant", "TBD-Future; TBD-CUS02-08", "Slice 10", "`resources/{en,hi}/states.ts`", "Sample text from the stories"),
    ("Sign-in and session start and end", "Confirmed (LLD-EPIC-CUS-01)", "Slices 1 to 3, 7 to 9", "Class and method as written there", "Not needed (the LLD exists)"),
    ("Platform security classes", "Confirmed (LLD-EPIC-PLT-01)", "Every slice", "Class and method in section 7a", "Not needed (the LLD exists)"),
]

OTHERS_NEED = ("**EPIC-CUS-03** (home, lessons, stage complete) implements `StageStatePort` and `LessonReaderPort`, is called by `ProgressSaveService` (`LessonProgressService.applyStep`), and calls `ProgressApi.read` and `ProgressApi.save`, `OfflineAnswerQueue.add`, `useSession` and `StateMessage`. "
               "**EPIC-CUS-06** (quiz) calls `ProgressApi.save`, `OfflineAnswerQueue.add`, `StateMessage` and gives the scores side of `ResultsPort`. **The reward epic** implements the rewards side. **EPIC-CUS-07** implements `CertificateStatePort`. "
               "**EPIC-CUS-04** puts its Ask button in the menu slot and uses `StateMessage` for the window states. **Every signed-in screen** is inside `CustomerLayout`, which gives it the idle notice and the session-expired handler. **EPIC-TEN-01** implements `TenantSettingsPort`. The classes are listed in the register of section 3.")

RISKS = [
    ("The idle limit must be the same on the server as the notice on the screen", "A notice that meets an ended session", "Server limit = idle + notice seconds (`IdleSessionPolicy.limitFor`); the screen reads both from the server (slice 1)"),
    ("Two screens save the same lesson at the same moment", "A step lost or a done lesson set back", "`LaterWinsPolicy.resolve` inside one transaction; a unique row per customer and lesson"),
    ("Progress is personal data kept for an unknown time (Q-009)", "Over-keeping", "Retention job per tenant; nothing is removed until the tenant sets a period; audit entry per run"),
    ("The offline queue holds answers on a shared kiosk", "Next customer could see a trace", "Encrypted, no name or number, for the same Customer ID only, removed once sent (P-8, suggested)"),
    ("Stage rules belong to EPIC-CUS-03 but the read is here", "Two places compute a state", "Only `StageStatePort` (implemented by `StageProgressService`) computes it; this epic composes the answer"),
]

BUILD = [
    ("1", "`CustomerSessionConfig`, `SessionSettingsProvider`, ports with stand-ins (`StageStatePort`, `ResultsPort`, `CertificateStatePort`, `LessonReaderPort`)", "1, 4, 5", "LLD-EPIC-CUS-01 steps 1 and 5; LLD-EPIC-PLT-01 steps 1 to 4"),
    ("2", "Session read, end and refresh; idle guard and sweep", "1, 2, 3", "step 1"),
    ("3", "Progress model, repository, migration; read and save", "4, 5", "step 1"),
    ("4", "Retention job", "6", "step 3"),
    ("5", "Front-end shared pieces: `SessionExpiredHandler`, `ConfirmDialog`, `StateMessage`, `ErrorText`, `ConnectionStatus`, queue, `ProgressApi`", "7, 10, 11", "LLD-EPIC-CUS-01 slice 7 (shell and client)"),
    ("6", "Menu, idle notice and customer layout, session-ended screen", "7, 8, 9", "steps 2 and 5"),
    ("7", "Session-end journey and UX checks", "2, 9", "step 6"),
]

TESTS = [
    ("API (P)", "Vitest with supertest, `backend/tests/api`", "5 operations x the cases of the stories (counted at sub-task step)", "same"),
    ("Contract (C)", "contract test of the API rules", "5 (API-AUTH-04, 05, 06, API-PRG-02, 04)", "same"),
    ("End-to-end (E)", "Playwright, `backend/tests/e2e` and `frontend/tests/e2e`", "3 journeys: exit from the menu, idle notice and counter, offline answers sent on return", "same"),
    ("UX", "`frontend/tests/ux`", "11 (one per HF state: 3 + 3 + 3 + 2), at 390 px and 1440 px, English and Hindi", "same"),
    ("Workflow (WF-) and integration (IT-)", "the owning epics", "WF-20, WF-21, WF-22, WF-23 take part; the sign-in journey of LLD-EPIC-CUS-01 starts the session used here", "-"),
]
TEST_NOTE = ("The dedicated OWASP (O), negative-case (N) and performance (F) suites are listed by name once their skills exist: {blue}O: the 20 criteria; N: one per refusal row of the steps tables; F: progress save and read under load{/blue}.")

OPEN = [
    ("P-1", "The session table of LLD-EPIC-PLT-01 has no `device_kind` column", "Add the column in the platform migration (slice 10 there); `CustomerSessionService.start` sets it"),
    ("P-2", "`SessionRepository.listIdleBefore` is not a method of the platform register", "Ask the owner to add it; the sweep needs it. Until then the sweep reads through `listActive`"),
    ("P-3", "The refresh route is called with only the refresh cookie", "List it in `PublicRoutes` with the source refresh cookie; `RefreshRotation.rotate` is the proof"),
    ("P-4", "Phone idle time", "Same default as the kiosk (90 and 20 seconds); a phone-specific pair is a second tenant setting, empty by default (stories P-2)"),
    ("P-5", "Kiosk return wait", "10 seconds, tenant setting (TBD-CUS02-07)"),
    ("P-6", "Progress retention period", "None until the tenant answers Q-009; the job removes nothing meanwhile"),
    ("P-7", "Shape of API-PRG-02 and API-PRG-04 answers (the contract leaves `data` open)", "As in the stories (percent, stages, next, scores, rewards, certificateEarned; lessonId, state, tipIndex, savedAt, stageState); EPIC-CUS-03 follows"),
    ("P-8", "Unsent offline answers on exit", "Kept encrypted, without name or number, for the same Customer ID only, removed once sent"),
    ("P-9", "`ResultsPort` (scoresFor, rewardsFor) and `CertificateStatePort` (isEarned) method names", "Owners of EPIC-CUS-06, RWD-01 and CUS-07 confirm; the methods are the minimum this epic needs. `StageStatePort` and `LessonReaderPort` are already implemented in LLD-EPIC-CUS-03"),
    ("P-11", "The story rule 'later save wins' and the tip transition table of EPIC-CUS-03 (seen to skipped refused) overlap", "Order in the transaction: `LaterWinsPolicy.resolve` (two saves at the same moment, under a row lock), then `LessonProgressService.applyStep` (tip rules), then `StageStatePort.refresh`; the `applyStep` call asked for in CUS-03 P-10 is accepted; owners of CUS-02 and CUS-03 confirm"),
    ("P-12", "EPIC-CUS-04 cites `SessionEndedScreen`; this LLD names the screen `SessionEndedPage` (rule F3)", "Accept `SessionEndedPage`; EPIC-CUS-04 and EPIC-CUS-06 also cite the shell and `ApiClient` under EPIC-CUS-02: they are in LLD-EPIC-CUS-01 slice 7"),
    ("P-10", "A playing video or an open quiz question counts as use for the browser timer only", "Accept (stories P-10); the server counts requests"),
]
