# -*- coding: utf-8 -*-
"""Data of the EPIC-CUS-03 LLD (learning: home, stages, lesson tips). Read by build_lld_cus03.py through lld_cus_lib.py."""

EPIC_ID = "EPIC-CUS-03"
EPIC_SHORT = "CUS03"
TITLE = "Learning: home, stages and lesson tips"
VERSION = "0.1"
DATE = "30 Dec 2026"
STORIES_PATH = "docs/modules/CUS/stories/EPIC-CUS-03-learning-stages/stories.json"
OUT = "docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md"

BE = "backend/"
FE = "frontend/src/"
API = BE + "apps/customer-api/src/"
LRN = BE + "libs/learning/src/"
CNT = BE + "libs/content/src/"


def R(path, cls, meths, kind="BE", use="", ext=False, contract="none"):
    return (path, cls, meths, kind, use, ext, contract)


SCREENS_TEXT = "CUS-05 Home (3 states), CUS-06 Lesson tip Awareness (4 states), CUS-07 Lesson tip Education (3 states), CUS-08 Stage complete (3 states); the review page CUS-49 only previews the stage list (EPIC-CUS-04)"

PURPOSE = ("This is the Low-Level Design of **EPIC-CUS-03**. It designs the learning rules of the customer journey: the programme definition (stages, parts, order), "
           "the stage state and the unlock order, the lesson with its tips, pictures and language, the rule that a skipped tip stays not seen, the vehicle models for the Education stage, "
           "the stage-complete summary, the switch for later-phase modules, and the four customer screens that show them (home, Awareness tip, Education tip, stage complete), "
           "plus the slot for the assistant guide card. The security controls of the platform are **reused** from the LLD of EPIC-PLT-01 and are not written again.")

APPROACH = [
    "**Reuse first.** The back end is an empty skeleton (each library has only `index.ts` and `module.ts`). The platform classes of EPIC-PLT-01 (guards, validation, idempotency, transaction helper, audit writer, masking, error body, signed files) are cited by name; this LLD writes only what belongs to the learning rules.",
    "**Rules on the server, words in the data.** Stage names, tips, models and the unlock order are tenant data; no stage or tip text is written in code (rule T4). The server computes stage state and percent; the screen only shows them.",
    "**Thin controllers, small classes.** One controller per contract, one service call each (B4). A use-case service in `customer-api` joins the unlock check, the content read and the tip states, because `content` must not import `learning` (layer rule B3). Classes stay within 250 lines and methods within 30.",
    "**One owner per contract.** This epic owns API-PRG-01, -03, -05 and -06. API-PRG-02 (progress read) and API-PRG-04 (tip save) belong to EPIC-CUS-02; this epic gives them the learning rules through `LessonProgressService` and `StageProgressService` and does not write their controllers.",
    "**Assume, never block.** Content, settings, vehicle models, progress rows and the assessment result belong to other epics; each is reached through a named port with a stand-in (section 8). Phase 2 admin screens are not in this epic.",
    "**Front end by the structure.** One feature `programme`; a page in `app/(customer)` is a thin wrapper (F1); every component has its own folder (F2); server data through a hook and a service (F8); customer text in `resources/<language>/` (F20); a stage list that can grow is folded (F22).",
    "**Wording.** This is the secure coding baseline; nothing here claims a standard or certificate.",
]

REG_SRC = [
    ("backend/libs/learning (`src/index.ts`, `src/module.ts`)", "Empty export and empty module; the library is listed in `structure.config.json` (domain layer)", "Keep, extend", "Home of the stage, unlock, tip-rule, vehicle-model and module-switch classes; repositories, models, ports, policies, errors and interfaces folders are added as files arrive"),
    ("backend/libs/content (`src/index.ts`, `src/module.ts`)", "Empty export and empty module", "Keep, extend", "Only the read side of a published lesson is added here (`LessonContentReader`, media address, ports); the write side belongs to EPIC-CNT-01"),
    ("backend/libs/database, audit, observability, common, security, core, infrastructure", "Empty modules, filled by EPIC-PLT-01", "Keep", "Used through the platform classes; nothing is added by this epic"),
    ("backend/apps/customer-api (`main.ts`, `module.ts`, folders `controllers dtos guards interceptors services transformer` with `.gitkeep`)", "Empty app", "Keep, extend", "Adds `controllers/programme/`, `dtos/programme/`, transformers and one use-case service; each `.gitkeep` goes when its first file arrives (G5)"),
    ("backend/config/", "Only `.gitkeep`", "Extend", "One new file `learning-limits.ts` (save rate and page limits as suggested values read through `SecurityConfig` of EPIC-PLT-01)"),
    ("backend/migrations/", "Only `.gitkeep`", "Extend", "One migration for `stage_state` (section 5)"),
    ("backend/tests/api, tests/tenancy, tests/rbac", "Only `.gitkeep`", "Extend", "API cases for the four contracts; the programme resources are added to the tenancy probe and the access matrix of EPIC-PLT-01"),
    ("backend/src (generator sample app)", "Sample controller, service and module", "Keep, outside this epic", "Not in the project structure; removed when `customer-api` is the first running app"),
    ("frontend/src/features/programme (`components hooks schemas services types`, `index.ts`)", "Empty folders; `index.ts` exports nothing", "Keep, extend", "Home of every screen of this epic; `utils` and `constants` are added only if a helper needs them (F6, F14)"),
    ("frontend/src/app (`layout.tsx`, `page.tsx`, `globals.css`)", "Generator sample", "Keep, extend", "Adds `(customer)/home`, `(customer)/learn/[stage]/[lesson]` and `(customer)/learn/[stage]/complete`; the sample root page is not touched here"),
    ("frontend/src/constants/addressMap.ts", "Empty `ROUTES` and `LEGACY_ADDRESSES`", "Extend", "Three addresses added (F18)"),
    ("frontend/src/components/shared, layout, ui", "Only `.gitkeep`", "Extend (shared); cite (layout, ui)", "`GuideCardSlot` goes to `shared`; the customer frame, header and language switch are cited from the customer shell epic (section 3.5)"),
    ("frontend/resources/en, resources/hi", "Only `.gitkeep`", "Extend", "Four text files per language (one per screen). The project structure document names `src/resources`; the scaffold has `resources` at the front-end root: the scaffold is followed here (point P-7)"),
    ("frontend/src/lib, store, providers", "Empty", "Extend (lib, store); cite (providers)", "`lib/guide-card/` and `store/guide-card.store.ts`; the API client, query client and tenant provider come from the foundation of the customer shell"),
    ("frontend/tests (`unit`, `e2e`, `accessibility`), stories", "Only `.gitkeep`", "Extend", "End-to-end and UX specs per screen; the structure names `tests/ux` and the scaffold `tests/accessibility` (point P-7); stories for shared blocks (F12)"),
    ("frontend/src/proxy.ts", "Stub from EPIC-PLT-01", "Keep", "Not touched"),
]

PLATFORM_DOMAIN = ("**Platform classes reused (not written here):** RouteGuard, RequirePermission, SessionGuard, RateLimitGuard, StrictValidationPipe, SortFilterWhitelist, RequestLimitsPolicy, IdempotencyInterceptor, StatusTransitionPolicy, TransitionTable, TransactionHelper, AuditWriter, FailClosedRunner, "
                   "NoStoreInterceptor, ResponseMapper, StandardErrorFilter, MaskedLogger, LogMasker, SensitiveFieldList, BaseModel, TenantContext, TenantPolicyBuilder, FileStore, ChecksumGuard, SecurityConfig, OutputEncoder (all in the register of LLD-EPIC-PLT-01). "
                   "**Domain items written here:** the learning rules in `libs/learning` and the published-lesson read in `libs/content`, the customer-api controllers for the four contracts, and the customer screens. **Epic-specific controls (New in section 7a):** the stage lock rule (`StageUnlockPolicy`); it is built on `AccessDeniedException` of EPIC-PLT-01 and is not offered to the platform register because it has no meaning outside the learning stages.")

HINTS = [
    ("ProgrammeController (one class for four operations)", "ProgrammeController, LessonController, VehicleModelController, StageCompletionController", "One controller per contract keeps each file thin and gives the owner story one controller (B4, B15 folder `controllers/programme/`)"),
    ("StageProgressService definition read (libs/learning)", "ProgrammeDefinitionService (read) and StageProgressService (statesFor, refresh, assertUnlocked; implements StageStatePort of EPIC-CUS-02)", "Reading a definition and working out a state are two jobs; the split keeps each class under 250 lines"),
    ("StageProgressService completion (libs/learning)", "StageCompletionService and StageSummaryBuilder", "The completion has a transaction and an audit entry of its own"),
    ("ModuleSwitch rule inside StageProgressService", "ModuleSwitchPolicy", "A rule used by the programme read and by the state calculation is a policy (folder `policies`)"),
    ("LessonContentReader (libs/content)", "Same name and folder; it does not check the stage lock", "`content` is a lower library than `learning` and cannot import it; the lock is checked by `LessonOpenService` in `customer-api` before the read"),
    ("VehicleModelCatalogue (libs/learning)", "Same name and folder; models come through `VehicleModelSourcePort`", "The vehicle-model tables are owned by EPIC-CNT-03"),
    ("StageStatePort (statesFor, refresh) and LessonReaderPort (find), defined by EPIC-CUS-02", "Implemented by StageProgressService and ContentLessonReader of this epic", "The owner of the progress save defined the ports; this epic gives the implementations, so no rule is written twice"),
    ("HomePage / HomeRoute", "HomeRoute (file `app/(customer)/home/page.tsx`) renders HomePage", "F1 and F3: the route file is a thin wrapper"),
    ("LessonTipPage / LessonTipRoute; VehiclePicker; HotspotPicture", "Same names; also TipPicture, TipProgressBar, TipActions, SkippedTipsNotice, GeneralTipsNotice, PointNote", "Each HF block gets its own component folder (F2)"),
    ("AssistantGuideCard adapter (components/shared)", "GuideCardSlot, GuideCardContext, GuideCardStore", "A slot (the card is another code base), the data passed to it, and the client-only state of the sound and expand switches (F9)"),
]

CITED = [
    ("StageReader (listForTenant, find)", "EPIC-CNT-01 (US-CNT01-001), LLD-EPIC-CNT-01", "The published stages of the tenant in order, behind `ContentProgrammeSource`", "`InMemoryProgrammeSource` (slice 1)"),
    ("PublishedLessonReader (listPublished, openPublished)", "EPIC-CNT-01 (US-CNT01-004), LLD-EPIC-CNT-01", "The published lessons and the published version of one lesson with tips, pictures and alternative text, behind `ContentProgrammeSource`, `ContentLessonReader` and `PublishedLessonSourcePort`", "`InMemoryProgrammeSource`, `InMemoryLessonSource` (slices 1, 3)"),
    ("FileAddressService (forChat), FileAddressPort", "EPIC-CNT-01 (US-CNT01-005), LLD-EPIC-CNT-01", "A short-lived address bound to one tenant and one file, behind `MediaAddressPort`. {blue}Request to the owner: confirm that `forChat` serves a customer picture, or add `forCustomer`{/blue}", "`FakeMediaAddress` (slice 3)"),
    ("VehicleModelService (listPublished)", "EPIC-CNT-03 (US-CNT03-007), LLD-EPIC-CNT-03 (to come)", "The published vehicle models, hotspots and notes of the tenant, behind `VehicleModelSourcePort`", "`InMemoryVehicleModelSource` (slice 5)"),
    ("TenantSettingsReader (programme, read)", "EPIC-TEN-01 (US-TEN01-001, 003), LLD-EPIC-TEN-01", "Unlock-in-order switch, modules switched on, models covered, behind `ProgrammeSettingsPort`", "`InMemoryProgrammeSettings` (slice 1)"),
    ("ProgressSaveService (save), ProgressService (read), ProgressRepository, StageStatePort, LessonReaderPort, LaterWinsPolicy", "EPIC-CUS-02 (US-CUS02-004, 005), LLD-EPIC-CUS-02", "Owns API-PRG-02 and API-PRG-04, the lesson progress row and the save transaction. `ProgressSaveService.save` calls `LessonProgressService.applyStep` and then `StageStatePort.refresh`; the progress read calls `StageStatePort.statesFor`. This epic implements `StageStatePort` (slice 2) and `LessonReaderPort` (slice 3)", "`InMemoryStageState`, `InMemoryLessonReader` of that LLD"),
    ("ProgressApi (read, save) and OfflineAnswerQueue (add)", "EPIC-CUS-02 (US-CUS02-011), LLD-EPIC-CUS-02", "The one front-end client of the two progress contracts (folder `features/programme/services/`) and the queue that keeps a tip save that failed on the network (slices 8, 9)", "none needed; the LLD exists"),
    ("StateMessage", "EPIC-CUS-02 (US-CUS02-010), LLD-EPIC-CUS-02", "The card for a failed call, offline, empty and slow states (slices 8 to 11)", "none needed; the LLD exists"),
    ("CustomerShell, LanguageSwitch, ApiClient, IdempotencyKey, UseText, AssistantGreeting, the stylesheet port", "EPIC-CUS-01 (US-CUS01-007), LLD-EPIC-CUS-01", "The frame, header with the tenant logo and the EN / Hindi switch, the one HTTP client, the key per action and the text hook of every screen of this epic; the stylesheet port of the high-fidelity pages is made in the foundation rows of that LLD", "none needed; the LLD exists"),
    ("ResultPassedPage, ResultNotPassedPage (assessment result pages)", "EPIC-CUS-06, LLD-EPIC-CUS-06", "The page the customer is sent to when the Assessment stage is finished (slice 11)", "A link target set in `ROUTES`; not built here"),
    ("AssistantCard (expanded guide and transcript)", "EPIC-CUS-04 (US-CUS04-009), LLD-EPIC-CUS-04", "The target of the Expand event of `GuideCardSlot`", "The slot only raises the event"),
    ("ResultService (read) and the result of API-ASM-06", "EPIC-CUS-06 (US-CUS06-006), LLD-EPIC-CUS-06", "The score shown instead of the stage-complete summary for the Assessment stage, behind `AssessmentResultPort`", "`InMemoryAssessmentResult` (slice 6)"),
]

ARCH = [
    "### 4.1 Back-end layers and classes",
    """```mermaid
flowchart TB
  subgraph APPS["apps: customer-api"]
    CTL["ProgrammeController, LessonController, VehicleModelController, StageCompletionController"]
    UC["LessonOpenService (joins unlock, content, tip states)"]
    TR["Transformers and DTOs"]
  end
  subgraph CORE["application core: reused from EPIC-PLT-01"]
    SEC["RouteGuard, SessionGuard, RateLimitGuard, StrictValidationPipe, IdempotencyInterceptor, StandardErrorFilter, NoStoreInterceptor"]
  end
  subgraph LRN["domain: learning"]
    PD["ProgrammeDefinitionService, ProgrammeEtag"]
    SP["StageProgressService, StageUnlockPolicy, NextStepPicker, StageCompletionService, StageSummaryBuilder"]
    LP["LessonProgressService, TipStepPolicy"]
    VM["VehicleModelCatalogue, ModuleSwitchPolicy"]
    PT["Ports: ProgrammeSourcePort, ProgrammeSettingsPort, VehicleModelSourcePort, AssessmentResultPort"]
  end
  subgraph CNT["domain: content (read side)"]
    LC["LessonContentReader, LessonMediaAddressResolver, TipLanguagePicker"]
    CP["Ports: PublishedLessonSourcePort, MediaAddressPort"]
  end
  subgraph TECH["technical: reused"]
    DB["TransactionHelper, BaseModel, TenantContext"]
    AU["AuditWriter"]
    FS["FileStore, ChecksumGuard"]
  end
  CTL --> SEC
  CTL --> UC
  CTL --> SP
  CTL --> PD
  CTL --> VM
  UC --> SP
  UC --> LC
  SP --> PT
  PD --> PT
  VM --> PT
  LC --> CP
  SP --> DB
  SP --> AU
  LC --> FS
```""",
    "An arrow means \"may import\". `learning` imports `content` only through ports and stand-ins (the real classes come from EPIC-CNT-01); `content` never imports `learning`. The lesson route is joined in `LessonOpenService` for that reason.",
    "### 4.2 Stage life and tip life (the two lifecycles)",
    """```mermaid
stateDiagram-v2
  [*] --> Locked: stage not reached
  Locked --> Open: previous stage done, or order switched off
  Open --> Done: every counted tip seen (StageCompletionService.complete)
  Done --> Done: review of a done stage changes nothing
```""",
    """```mermaid
stateDiagram-v2
  [*] --> NotStarted
  NotStarted --> Seen: Continue
  NotStarted --> Skipped: Skip
  Skipped --> Seen: tip viewed again
  Seen --> Seen: later save ignored (seen is final)
```""",
    "### 4.3 Front-end folders",
    "`frontend/src/features/programme/` holds the four screens: `components/` (HomePage, StageList, StageCard, StageRow, NextStepAction, OrderNote, LessonTipPage, TipPicture, TipProgressBar, TipActions, SkippedTipsNotice, VehiclePicker, HotspotPicture, GeneralTipsNotice, PointNote, StageCompletePage, StageSummaryRow, CompletionMark), `hooks/` (useProgramme, useProgress, useLesson, useSaveTip, useVehicleModels, useStageCompletion, `programme.keys.ts`), `services/` (one client per contract), `types/`, and `index.ts` as the public door (F7). Routes: `app/(customer)/home/page.tsx`, `app/(customer)/learn/[stage]/[lesson]/page.tsx`, `app/(customer)/learn/[stage]/complete/page.tsx`. Shared: `components/shared/GuideCardSlot/`, `lib/guide-card/`, `store/guide-card.store.ts`. Text: `frontend/resources/en` and `hi`.",
]

DATA_INTRO = ("The foundation data model does not exist yet (step deferred). {blue}Suggested - to confirm: the two tables this epic adds, to be merged into the foundation data model later. Every tenant-owned table has `tenant_id` (T1) and a row-level policy added by `TenantPolicyBuilder.apply`. "
              "The programme, stage, lesson, tip and file tables belong to EPIC-CNT-01, the vehicle-model tables to EPIC-CNT-03, the tenant settings to EPIC-TEN-01 and the customer progress rows to EPIC-CUS-02; this epic reads them only through ports.{/blue}")

TABLES = [
    ("tip_state", "learning (this epic)", "id, tenant_id, customer_id, lesson_id, tip_index, state (seen, skipped), updated_at", "One row per customer, lesson and tip (unique); written in the same transaction as the lesson row of EPIC-CUS-02; no name or number; encrypted at rest at storage level", "AC-SEC-CUS-06-05, 06-06"),
    ("stage_state", "learning (this epic)", "id, tenant_id, customer_id, stage_id, state (locked, open, done), done_at, updated_at", "One row per customer and stage; written in the same transaction as the tip save and the completion; no personal field", "AC-SEC-CUS-05-03, 05-05, 08-03"),
]

RW = [
    ("001", "programme, stage, lesson (through `ProgrammeSourcePort`); tenant settings (unlock switch, through `ProgrammeSettingsPort`)", "none"),
    ("002", "tip_state (slice 4); tenant settings; stage_state", "stage_state"),
    ("003", "lesson version and tips, file record and checksum (through ports); stage_state; tip_state", "none"),
    ("004", "tip_state", "tip_state, stage_state (through `StageProgressService.refresh`), inside the transaction of API-PRG-04; the lesson row is written by `ProgressSaveService` of EPIC-CUS-02"),
    ("005", "vehicle model, tenant settings (models covered)", "none"),
    ("006", "stage_state, tip_state", "stage_state (done, next opened), audit_entry"),
    ("007", "tenant settings (modules switched on), lesson and module later-phase flag", "none"),
    ("008 to 012", "none directly: the screens read through the four contracts and API-PRG-02, API-PRG-04, API-AUTH-10", "none"),
]

FOUNDATION = (
    "- **Stylesheet port and frame.** The high-fidelity pages use `assets/hf-tokens.css`, `hf-ui.css`, `customer-b.css` and `customer.css` (class prefix `cx-`). The port of these styles into Tailwind tokens (`tokens/`, `src/styles/tokens.css`, rule F11) and the customer frame (`CustomerShell`, `CustomerHeader`, `LanguageSwitch`, the Ask button place) are made once for the whole customer interface by LLD-EPIC-CUS-01 (foundation rows of its slice 7); this epic cites them (section 3.5) and writes no stylesheet of its own.\n"
    "- **API client.** `ApiClient` and `IdempotencyKey` of LLD-EPIC-CUS-01 (the session cookie, the `Idempotency-Key` header on a POST, PUT or PATCH, the language) are the only way to call the server; the progress contracts are called through `ProgressApi` of LLD-EPIC-CUS-02. Each service of this epic calls it; no component imports it (F8).\n"
    "- **Text.** Customer-facing text is read through one `useText()` hook from `frontend/resources/<language>/`; stage names, tip text and the assistant's words come from the server (F19, F20).\n"
    "- **Tenant look.** Logo, name and brand colour come from the tenant provider at run time; no tenant name appears in a component, story or test fixture (F19, T4).\n"
    "- **Touch targets** are 48 px on a phone and 72 px on a kiosk; colour is never the only signal (labels on states).\n"
    "- **Errors in plain words.** A refusal of a locked stage is shown as the home screen, never as a message that reveals the stage or lesson (see slices 8 to 10)."
)

# ---------------------------------------------------------------- slices
SLICES = {}


def sl(no, title, phase, rows, steps=None, note="", hf=None, diagram=""):
    SLICES[no] = dict(title=title, phase=phase, rows=rows, steps=steps or [], note=note, hf=hf or [], diagram=diagram)


# ---- 1
sl(1, "Programme definition: stages, parts and order", "back end, phase 1", [
    R(API + "controllers/programme/programme.controller.ts", "ProgrammeController", "getProgramme", contract="API-PRG-01"),
    R(API + "dtos/programme/programme-request.dto.ts", "ProgrammeRequestDto", "(dto: If-None-Match header)", contract="API-PRG-01"),
    R(API + "dtos/programme/programme-response.dto.ts", "ProgrammeResponseDto", "(dto: version, unlockInOrder, stages, parts)", contract="API-PRG-01"),
    R(API + "transformer/programme.transformer.ts", "ProgrammeTransformer", "toResponse", contract="API-PRG-01"),
    R(LRN + "services/programme-definition.service.ts", "ProgrammeDefinitionService", "read", use="Other epics (assessment, reports) read the stage list through read(tenant, etag); never build a stage list by hand."),
    R(LRN + "services/programme-etag.service.ts", "ProgrammeEtag", "forVersion, matches"),
    R(LRN + "interfaces/programme-definition.interface.ts", "ProgrammeDefinition", "(interface)", use="The shape of a stage and its parts; import it from the library door."),
    R(LRN + "ports/programme-source.port.ts", "ProgrammeSourcePort", "readPublished", use="Implemented once over the published stages of EPIC-CNT-01; tests of any epic use InMemoryProgrammeSource."),
    R(LRN + "ports/programme-source.fakes.ts", "InMemoryProgrammeSource", "readPublished, seed", use="Stand-in for tests until the content epic exists."),
    R(LRN + "services/content-programme-source.service.ts", "ContentProgrammeSource", "readPublished"),
    R(LRN + "ports/programme-settings.port.ts", "ProgrammeSettingsPort", "read", use="Read the unlock switch, the modules switched on and the models covered; implemented over `TenantSettingsReader.programme` of EPIC-TEN-01."),
    R(LRN + "ports/programme-settings.fakes.ts", "InMemoryProgrammeSettings", "read, seed", use="Stand-in for tests until the settings epic exists."),
    R(LRN + "errors/programme-not-found.exception.ts", "ProgrammeNotFoundException", "(404 standard error)"),
    R(BE + "tests/tenancy/programme.tenancy.ts", "ProgrammeTenancyCases", "register", "IN", contract="API-PRG-01, -03, -05, -06"),
    R(BE + "tests/api/programme-definition.api.spec.ts", "ProgrammeDefinitionApiSpec", "run", "IN", contract="API-PRG-01"),
], steps=[
    ("ProgrammeController.getProgramme", "1 Guards run first (RouteGuard needs the Customer permission; SessionGuard needs a valid session; refusal writes the security-log entry). 2 Take If-None-Match from the request DTO. 3 One call to ProgrammeDefinitionService.read. 4 Answer 304 with no body when the ETag matches, otherwise 200 with ETag and cache headers. **5 Any failure goes to StandardErrorFilter: the standard body, no stack, query or library name.**", "ProgrammeDefinitionService.read, ProgrammeTransformer.toResponse, RouteGuard.canActivate, StandardErrorFilter.catch"),
    ("ProgrammeDefinitionService.read", "1 **Take the tenant from TenantContext.requireTenant, never from the request.** 2 Read the programme through FailClosedRunner.run: ProgrammeSourcePort.readPublished and ProgrammeSettingsPort.read. **3 When either lookup fails refuse (fail closed); no stage is returned as open.** 4 Apply ModuleSwitchPolicy.filterOn (slice 7). 5 Build the stage list in the tenant's order (hidden stages left out). 6 Ask ProgrammeEtag.forVersion for the ETag of the published version. 7 Return the definition with no customer data in it.", "ProgrammeSourcePort.readPublished, ProgrammeSettingsPort.read, ModuleSwitchPolicy.filterOn, ProgrammeEtag.forVersion, FailClosedRunner.run, TenantContext.requireTenant"),
    ("ProgrammeTransformer.toResponse", "**Map the definition to the response with ResponseMapper.map so that only stage id, name, order, minutes, hidden flag and parts leave the server; the programme is the same for every customer and holds no customer state.**", "ResponseMapper.map"),
], note="The programme is one answer for the tenant, cached by version and ETag. `minutes` per stage is a field the contract lacks (TBD-CUS03-01): {blue}the class carries it as optional and the screen shows it only when present{/blue}. Stage and part names are tenant data.",
   )

# ---- 2
sl(2, "Stage state, next step and unlock order", "back end, phase 1", [
    R(LRN + "services/stage-progress.service.ts", "StageProgressService", "statesFor, refresh, assertUnlocked", use="Progress save (EPIC-CUS-02) calls refresh(customer, lesson) inside its transaction and the progress read calls statesFor(customer), both through StageStatePort of LLD-EPIC-CUS-02; this class implements that port."),
    R(LRN + "policies/stage-unlock.policy.ts", "StageUnlockPolicy", "isOpen, assertOpen, openStages", use="Call assertOpen(customer, stageId) before serving any lesson or stage data."),
    R(LRN + "services/next-step-picker.service.ts", "NextStepPicker", "pick", use="The progress read uses pick(states) for the next step."),
    R(LRN + "policies/stage-transition.table.ts", "StageTransitionTable", "(table: locked to open, open to done)"),
    R(LRN + "models/stage-state.model.ts", "StageState", "(model)"),
    R(LRN + "repositories/stage-state/contract.ts", "StageStateRepository", "find, listByCustomer, upsert"),
    R(LRN + "errors/stage-locked.exception.ts", "StageLockedException", "(403 standard error)"),
    R(LRN + "errors/policy-lookup.exception.ts", "PolicyLookupException", "(refusal, fail closed)"),
    R(BE + "migrations/YYYYMMDDHHmm_create_stage_state.ts", "CreateStageStateMigration", "up, down"),
    R(BE + "tests/api/stage-lock.api.spec.ts", "StageLockApiSpec", "run", "IN", contract="API-PRG-03, -06"),
], steps=[
    ("StageProgressService.statesFor", "1 Read the tenant's visible stages through ProgrammeSourcePort. 2 Read the customer's tip states through TipStateRepository.listByStage (slice 4). 3 For each visible stage count the counted tips seen; a stage with a skipped tip is not done. 4 Apply StageUnlockPolicy.openStages. 5 Return stage ids and states only (no mobile number, no name). **6 The route that returns it carries NoStoreInterceptor so that browsers and proxies keep nothing.**", "ProgrammeSourcePort.readPublished, TipStateRepository.listByStage, StageUnlockPolicy.openStages, NoStoreInterceptor.intercept"),
    ("StageUnlockPolicy.isOpen", "1 Read the unlock switch (ProgrammeSettingsPort.read). 2 When the order is off every visible stage is open. 3 Otherwise a stage is open when the one before it is done. **4 Run inside FailClosedRunner.run: when the setting or the stage lookup fails the answer is closed and PolicyLookupException is raised.**", "ProgrammeSettingsPort.read, StageStateRepository.listByCustomer, FailClosedRunner.run"),
    ("StageUnlockPolicy.assertOpen", "**1 Call isOpen. 2 When closed, throw StageLockedException (a 403 built on AccessDeniedException) and write AuditWriter.recordRefusal; the answer does not say whether the stage exists.** The lock is a server rule, not only a screen rule.", "StageUnlockPolicy.isOpen, AuditWriter.recordRefusal, AccessDeniedException"),
    ("StageProgressService.refresh", "1 Read the tip states of the stage. 2 Count seen tips; skipped never counts. 3 Move the stage state by StageTransitionTable through StatusTransitionPolicy.assertAllowed (locked to open, open to done). 4 Write stage_state through StageStateRepository.upsert inside the caller's transaction (TransactionHelper of the save).", "TipStateRepository.listByLesson, StatusTransitionPolicy.assertAllowed, StageStateRepository.upsert"),
    ("NextStepPicker.pick", "Take the first open stage, then its first lesson that has an unseen or skipped tip; when all stages are done return none.", "none"),
], note="Default order is Awareness, then Education, then Assessment; the tenant may rename, add or reorder stages, so no stage name is in code. A review of a done stage changes nothing. Idle end (AC-SEC-CUS-05-07) is the session rule of EPIC-PLT-01 and EPIC-CUS-02; this slice only has its API case.")

# ---- 3
sl(3, "Lesson with tips, pictures and clips in the customer's language", "back end, phase 1", [
    R(API + "controllers/programme/lesson.controller.ts", "LessonController", "getLesson", contract="API-PRG-03"),
    R(API + "dtos/programme/lesson-query.dto.ts", "LessonQueryDto", "(dto: lessonId, language, modelId)", contract="API-PRG-03"),
    R(API + "dtos/programme/lesson-response.dto.ts", "LessonResponseDto", "(dto: lesson, tips, pictures, tip states)", contract="API-PRG-03"),
    R(API + "transformer/lesson.transformer.ts", "LessonTransformer", "toResponse", contract="API-PRG-03"),
    R(API + "services/lesson-open.service.ts", "LessonOpenService", "open", use="Not used by another epic; it is the one place that joins the unlock check, the content read and the tip states."),
    R(CNT + "services/lesson-content-reader.service.ts", "LessonContentReader", "readForLanguage", use="Another epic that needs the published text of a lesson (for example the assistant card transcript) calls readForLanguage(lessonId, language)."),
    R(CNT + "services/lesson-media-address.service.ts", "LessonMediaAddressResolver", "resolve"),
    R(CNT + "services/tip-language-picker.service.ts", "TipLanguagePicker", "pick"),
    R(CNT + "ports/lesson-source.port.ts", "PublishedLessonSourcePort", "readPublished", use="Implemented over PublishedLessonReader.openPublished of EPIC-CNT-01; tests use InMemoryLessonSource."),
    R(CNT + "ports/lesson-source.fakes.ts", "InMemoryLessonSource", "readPublished, seed"),
    R(CNT + "ports/media-address.port.ts", "MediaAddressPort", "signedAddress", use="Implemented over FileAddressService of EPIC-CNT-01; EPIC-CUS-04 uses it for the answer video address; tests use FakeMediaAddress."),
    R(CNT + "ports/media-address.fakes.ts", "FakeMediaAddress", "signedAddress"),
    R(CNT + "errors/lesson-not-found.exception.ts", "LessonNotFoundException", "(404 standard error)"),
    R(CNT + "errors/file-checksum.exception.ts", "FileChecksumException", "(file refused)"),
    R(LRN + "errors/lesson-locked.exception.ts", "LessonLockedException", "(403 standard error)"),
    R(LRN + "services/content-lesson-reader.service.ts", "ContentLessonReader", "find", use="Implements LessonReaderPort of EPIC-CUS-02: the progress save checks that a lesson belongs to the tenant through find(lessonId); also gives the stage of a lesson."),
    R(BE + "tests/api/lesson-open.api.spec.ts", "LessonOpenApiSpec", "run", "IN", contract="API-PRG-03"),
], steps=[
    ("LessonController.getLesson", "1 Guards run first (RouteGuard, SessionGuard); StrictValidationPipe checks lessonId, language (en or hi) and modelId against the DTO (422 naming the field). 2 One call to LessonOpenService.open. 3 Answer through LessonTransformer. 4 NoStoreInterceptor is set because the answer holds tip states.", "LessonOpenService.open, StrictValidationPipe.transform, NoStoreInterceptor.intercept"),
    ("LessonOpenService.open", "1 **Take the tenant from TenantContext; find the lesson inside the tenant only: another tenant's lesson id answers LessonNotFoundException (404) and returns no content.** 2 Find the stage of the lesson and call StageUnlockPolicy.assertOpen; **a locked stage raises LessonLockedException (403) before any tip is read.** 3 Read the published lesson and tips through LessonContentReader.readForLanguage. 4 When modelId is given, VehicleModelCatalogue.resolve checks it (slice 5). 5 Add the tip states from TipStateRepository.listByLesson. 6 Return. **7 Log nothing personal and no child or reaction-time data: a log line goes through MaskedLogger.**", "StageUnlockPolicy.assertOpen, LessonContentReader.readForLanguage, VehicleModelCatalogue.resolve, TipStateRepository.listByLesson, MaskedLogger.log, TenantContext.requireTenant"),
    ("LessonContentReader.readForLanguage", "1 Read the published version through PublishedLessonSourcePort (by tenant). 2 TipLanguagePicker.pick chooses the text per tip in the language, falling back to the default language. 3 LessonMediaAddressResolver.resolve adds signed addresses for pictures and clips. 4 Keep the AI-generated flag and the alternative text of each picture. 5 Add no new personal field; only stage, lesson state, vehicle model and language are kept by this epic.", "PublishedLessonSourcePort.readPublished, TipLanguagePicker.pick, LessonMediaAddressResolver.resolve"),
    ("LessonMediaAddressResolver.resolve", "1 For each picture or clip ask MediaAddressPort.signedAddress for an address with a short life. **2 Before signing, ChecksumGuard.verify compares the stored checksum with the file; a changed file raises FileChecksumException and the file is refused. 3 An address used after its time limit is not served by the file service of EPIC-PLT-01 (FileStore.get).**", "MediaAddressPort.signedAddress, ChecksumGuard.verify, FileStore.get"),
], note="In the first release tips are text and pictures only; video and other formats are a later feature. A picture made by AI carries the label 'AI-generated picture'. The helmet items and the family story are tips of a lesson, so no separate screen is built (open point P-6 of the story file). Nothing about any child is collected or kept.",
   diagram="""Sequence of opening a lesson:

```mermaid
sequenceDiagram
  participant B as Customer app
  participant G as Guards (EPIC-PLT-01)
  participant C as LessonController
  participant U as LessonOpenService
  participant K as StageUnlockPolicy
  participant R as LessonContentReader
  participant M as LessonMediaAddressResolver
  B->>G: GET lesson by id
  G->>C: session valid, permission held
  C->>U: open(lessonId, language, modelId)
  U->>K: assertOpen(customer, stageId)
  alt stage locked
    K-->>B: 403 standard error (no tip content)
  else open
    U->>R: readForLanguage(lessonId, language)
    R->>M: resolve(tips)
    M-->>R: signed short-lived addresses, checksum checked
    R-->>U: tips and pictures
    U-->>B: lesson with tip states (no-store)
  end
```""")

# ---- 4
sl(4, "Skipped stays not seen; learning rules of the tip save", "back end, phase 1", [
    R(LRN + "services/lesson-progress.service.ts", "LessonProgressService", "applyStep", use="The progress save of EPIC-CUS-02 (API-PRG-04) calls applyStep(customer, lesson, state, tipIndex) inside its transaction, after its own lesson-row rule and before StageStatePort.refresh; it never writes tip rules itself. {blue}Request to the CUS-02 owner: add this call to ProgressSaveService.save (point P-10).{/blue}"),
    R(LRN + "policies/tip-transition.table.ts", "TipTransitionTable", "(table: not started to seen or skipped; skipped to seen; seen final)"),
    R(LRN + "policies/tip-step.policy.ts", "TipStepPolicy", "assertStep"),
    R(LRN + "repositories/tip-state/contract.ts", "TipStateRepository", "find, listByLesson, listByStage, upsert", use="Any epic that needs the seen or skipped state of a tip reads it through listByLesson or listByStage; no other repository holds tip state."),
    R(LRN + "models/tip-state.model.ts", "TipState", "(model)"),
    R(BE + "migrations/YYYYMMDDHHmm_create_tip_state.ts", "CreateTipStateMigration", "up, down"),
    R(BE + "config/learning-limits.ts", "LearningLimits", "saveRule, listLimits"),
    R(BE + "tests/api/progress-rules.api.spec.ts", "ProgressRulesApiSpec", "run", "IN", contract="API-PRG-04 (owned by US-CUS02-005)"),
], steps=[
    ("LessonProgressService.applyStep", "1 TipStepPolicy.assertStep checks the state (seen, skipped or done) and the tip number against the lesson (422 naming the field, nothing saved). 2 **The idempotency key was already handled by IdempotencyInterceptor on the save route of EPIC-CUS-02: a repeated key returns the first result and has no second effect, so the customer moves one tip only.** 3 Read the current tip state through TipStateRepository.find. 4 **Look up (from, to) in TipTransitionTable through StatusTransitionPolicy.assertAllowed: skipped to seen is allowed, seen stays seen, seen to skipped is refused and the state is unchanged (IllegalTransitionException).** 5 TipStateRepository.upsert writes the tip state inside the transaction of ProgressSaveService.save (TransactionHelper.run), after LaterWinsPolicy.resolve has chosen the lesson row and before StageStatePort.refresh (StageProgressService.refresh) recalculates the lesson, module and stage state.", "TipStepPolicy.assertStep, TipStateRepository.find, TipStateRepository.upsert, StatusTransitionPolicy.assertAllowed, StageProgressService.refresh, TransactionHelper.run"),
    ("TipStepPolicy.assertStep", "Reject a state outside seen, skipped, done and a tip index outside the lesson with ValidationFailedException naming the field.", "ValidationFailedException, StrictValidationPipe.transform"),
    ("LearningLimits.saveRule", "Give the rate rule for the save route as a suggested number per minute read through SecurityConfig; the route of EPIC-CUS-02 puts @RateLimit with this rule. {blue}Suggested: 30 saves a minute per customer.{/blue}", "SecurityConfig.limits, RateLimitGuard.canActivate"),
], note="This story adds learning rules to the save owned by US-CUS02-005 and does not own the contract. A skipped tip never counts as seen; seen is never changed back by a later skip. Stage state and percent are recalculated on the server after each save.")

# ---- 5
sl(5, "Vehicle models and general tips for a model not covered", "back end, phase 1", [
    R(API + "controllers/programme/vehicle-model.controller.ts", "VehicleModelController", "list", contract="API-PRG-05"),
    R(API + "dtos/programme/vehicle-model-query.dto.ts", "VehicleModelQueryDto", "(dto: limit, cursor, search)", contract="API-PRG-05"),
    R(API + "dtos/programme/vehicle-model-response.dto.ts", "VehicleModelResponseDto", "(dto: models, covered flag, next cursor)", contract="API-PRG-05"),
    R(API + "transformer/vehicle-model.transformer.ts", "VehicleModelTransformer", "toResponse", contract="API-PRG-05"),
    R(LRN + "services/vehicle-model-catalogue.service.ts", "VehicleModelCatalogue", "list, resolve", use="Lesson open calls resolve(modelId); the assistant epics may call list to name a model."),
    R(LRN + "ports/vehicle-model-source.port.ts", "VehicleModelSourcePort", "listPublished, find", use="Implemented over VehicleModelService of EPIC-CNT-03; tests use InMemoryVehicleModelSource."),
    R(LRN + "ports/vehicle-model-source.fakes.ts", "InMemoryVehicleModelSource", "listPublished, find, seed"),
    R(LRN + "errors/model-not-covered.exception.ts", "ModelNotCoveredException", "(signal for general tips, not an error body)"),
    R(BE + "tests/api/vehicle-model.api.spec.ts", "VehicleModelApiSpec", "run", "IN", contract="API-PRG-05"),
], steps=[
    ("VehicleModelController.list", "1 Guards run first. **2 SortFilterWhitelist.assertFilter and RequestLimitsPolicy.assertWithin refuse a page size above 100, a search above 50 characters or a filter that is not allowed (422).** 3 One call to VehicleModelCatalogue.list. 4 Answer through VehicleModelTransformer.", "VehicleModelCatalogue.list, SortFilterWhitelist.assertFilter, RequestLimitsPolicy.assertWithin"),
    ("VehicleModelCatalogue.resolve", "1 **Look the model up in the tenant's published list through VehicleModelSourcePort.find; an identifier not in the list is refused with ValidationFailedException (422) and nothing is saved.** 2 A customer with no model, or a model that is not covered, gets ModelNotCoveredException, which the lesson open turns into general tips (always available).", "VehicleModelSourcePort.find, ValidationFailedException, StrictValidationPipe.transform"),
    ("VehicleModelTransformer.toResponse", "**Return model id, name, points, notes and the covered flag only; add no other personal field to the response or to a log line (LogMasker.mask).**", "ResponseMapper.map, LogMasker.mask"),
], note="Phase 1 covers six models; the tenant supplies the vehicle data and pictures; the demo uses five (open point P-4 of the story file). In phase 1 the customer chooses the model; the tenant's customer file is phase 2 (TBD-CUS03-05). Only the model is kept; no new personal data.")

# ---- 6
sl(6, "Stage complete: what it means and opening the next stage", "back end, phase 1", [
    R(API + "controllers/programme/stage-completion.controller.ts", "StageCompletionController", "getCompletion", contract="API-PRG-06"),
    R(API + "dtos/programme/stage-completion-response.dto.ts", "StageCompletionResponseDto", "(dto: counts, three stage states, next step)", contract="API-PRG-06"),
    R(API + "transformer/stage-completion.transformer.ts", "StageCompletionTransformer", "toResponse", contract="API-PRG-06"),
    R(LRN + "services/stage-completion.service.ts", "StageCompletionService", "complete, summary", use="Not used by another epic except the assessment epic, which {blue}suggested{/blue} calls complete for the Assessment stage when its result is saved (TBD-CUS03-06)."),
    R(LRN + "services/stage-summary-builder.service.ts", "StageSummaryBuilder", "build"),
    R(LRN + "ports/assessment-result.port.ts", "AssessmentResultPort", "resultFor", use="Implemented over the result operations of EPIC-CUS-06 (TBD-CUS03-06); tests use InMemoryAssessmentResult."),
    R(LRN + "ports/assessment-result.fakes.ts", "InMemoryAssessmentResult", "resultFor, seed"),
    R(LRN + "errors/stage-not-complete.exception.ts", "StageNotCompleteException", "(409 standard error)"),
    R(BE + "tests/api/stage-completion.api.spec.ts", "StageCompletionApiSpec", "run", "IN", contract="API-PRG-06"),
], steps=[
    ("StageCompletionController.getCompletion", "1 Guards run first; the stage id of the path is checked by StrictValidationPipe. 2 One call to StageCompletionService.summary (read) or complete (when the last tip was just seen, called by the save, not by this route). **3 The customer id comes from the session: another customer's progress or another tenant's stage returns nothing.**", "StageCompletionService.summary, RouteGuard.canActivate, BaseModel.forTenant"),
    ("StageCompletionService.complete", "1 Count the tips seen of the stage. **2 When the stage is not complete throw StageNotCompleteException (409): no completion is returned and no next stage is opened.** 3 **TransactionHelper.run: save the completion (stage_state done), open the next stage by StageUnlockPolicy and write the AuditWriter.record entry (who, what, when, result) in the same transaction; when any step fails nothing is saved and the standard error is returned.** 4 Return the summary through StageSummaryBuilder.", "StageProgressService.statesFor, StageUnlockPolicy.openStages, StageStateRepository.upsert, TransactionHelper.run, AuditWriter.record, StatusTransitionPolicy.assertAllowed"),
    ("StageSummaryBuilder.build", "1 Build the three stage states and the next step. 2 For the Assessment stage ask AssessmentResultPort.resultFor and return the result instead of the summary. **3 The customer's first name is returned only for the assistant message and masked in logs (LogMasker.mask).**", "AssessmentResultPort.resultFor, LogMasker.mask"),
], note="A stage is complete only when every counted tip is seen; skipped tips keep it open. Reward tiers (FR-033) and reports (FR-042) are later; the completion data is kept so that they can read it (TBD-CUS03-07).",
   diagram="""Sequence of the stage completion (the last tip is saved, then the summary is read):

```mermaid
sequenceDiagram
  participant S as Progress save (EPIC-CUS-02)
  participant L as LessonProgressService
  participant P as StageProgressService
  participant C as StageCompletionService
  participant T as TransactionHelper
  participant A as AuditWriter
  S->>T: run(save)
  T->>L: applyStep(tip seen)
  L->>P: refresh(stage)
  P->>C: complete(stage) when every counted tip is seen
  C->>T: same transaction
  C->>A: record(stage completed)
  T-->>S: commit, then stage state returned
```""")

# ---- 7
sl(7, "Later-phase modules switched off in the first release", "back end, phase 1", [
    R(LRN + "policies/module-switch.policy.ts", "ModuleSwitchPolicy", "isOn, filterOn", use="The programme read and the stage state call filterOn; a later epic that adds a module asks isOn."),
    R(LRN + "interfaces/later-module.interface.ts", "LaterModule", "(interface: kind, switch, clip address, answers) {blue}assumed{/blue}"),
    R(LRN + "errors/module-switched-off.exception.ts", "ModuleSwitchedOffException", "(404 standard error)"),
    R(BE + "tests/api/module-switch.api.spec.ts", "ModuleSwitchApiSpec", "run", "IN", contract="API-PRG-01, API-PRG-03"),
], steps=[
    ("ModuleSwitchPolicy.filterOn", "1 Read the modules the tenant has switched on (ProgrammeSettingsPort.read); an unreadable switch is treated as off. 2 Keep and count only those; later-phase modules are left out. **3 Log only counts; no reaction time and no child data reach a log line (names added to SensitiveFieldList: reactionTime, childName).** 4 A request for a switched-off module raises ModuleSwitchedOffException (404).", "ProgrammeSettingsPort.read, SensitiveFieldList, MaskedLogger.log"),
], note="Assumed interface for the later phase (TBD-CUS03-08): a module record with kind, switch, clip address and answers; the reaction time is held in the browser only and sent nowhere. Hazard clips and reward tiers are later (TBD-CUS03-08, -09) and are not built.")

# ---- 8 FE home
sl(8, "Home screen: the stages and the next step", "front end, phase 1 (customer)", [
    R(FE + "app/(customer)/home/page.tsx", "HomeRoute", "default", "FE", contract="none"),
    R(FE + "features/programme/components/HomePage/HomePage.tsx", "HomePage", "render", "FE", contract="API-PRG-01, API-PRG-02, API-AUTH-10"),
    R(FE + "features/programme/components/StageList/StageList.tsx", "StageList", "render", "FE", use="The review pages of EPIC-CUS-04 (slice 14) preview the stage list with it; folds finished stages when there are more than four stages (F22).", contract="API-PRG-01"),
    R(FE + "features/programme/components/StageCard/StageCard.tsx", "StageCard", "render", "FE", contract="API-PRG-01"),
    R(FE + "features/programme/components/StageRow/StageRow.tsx", "StageRow", "render", "FE"),
    R(FE + "features/programme/components/NextStepAction/NextStepAction.tsx", "NextStepAction", "render", "FE"),
    R(FE + "features/programme/components/OrderNote/OrderNote.tsx", "OrderNote", "render", "FE"),
    R(FE + "features/programme/hooks/useProgramme.ts", "useProgramme", "useProgramme", "FE", contract="API-PRG-01"),
    R(FE + "features/programme/hooks/useProgress.ts", "useProgress", "useProgress", "FE", contract="API-PRG-02 (client ProgressApi of EPIC-CUS-02)"),
    R(FE + "features/programme/hooks/programme.keys.ts", "programmeKeys", "all, programme, progress, lesson", "FE"),
    R(FE + "features/programme/services/programme.service.ts", "ProgrammeClient", "getProgramme", "FE", contract="API-PRG-01"),
    R(FE + "features/programme/types/programme.types.ts", "ProgrammeTypes", "(types: Stage, Part, ProgressView)", "FE"),
    R(FE + "constants/addressMap.ts", "RoutesMap", "(constant: home, learn lesson, learn complete)", "FE", ext=True),
    R("frontend/resources/{en,hi}/programme-home.ts", "HomeText", "(text, both languages)", "FE"),
    R("frontend/tests/ux/home.ux.spec.ts", "HomeUxSpec", "run", "IN"),
], hf=[
    ("HF-CUS-05 main", "Header, greeting, assistant line, three stage cards (one open, two locked), note 'Stages open in order', Ask button, Continue button", "CustomerHeader (cited), HomePage, GuideCardSlot (slice 12), StageList, StageCard, OrderNote, NextStepAction"),
    ("HF-CUS-05 first visit", "Welcome line, profile-ready alert, button 'Start'", "HomePage with first-visit variant, StateMessage (cited)"),
    ("HF-CUS-05 all stages done", "Three finished stages, certificate and 'Take the quiz again' buttons", "StageList (done cards), NextStepAction"),
    ("HF-CUS-49 many stages", "More than four stages: current stage, finished group, next rows", "StageList fold (StageRow)"),
    ("Hindi text", "Same page in Hindi through the language switch", "useText from `resources/hi`"),
], steps=[
    ("HomePage.render", "1 useProgramme (API-PRG-01) and useProgress (API-PRG-02) load the stage list and the states. 2 Show the greeting through OutputEncoder.render so that markup in a name shows as plain text. 3 StageList draws one StageCard per stage; with more than four stages it folds finished stages (F22). 4 A locked card is not a link. 5 NextStepAction goes to the next lesson id taken from the server answer; the screen never builds an id. 6 A failed call shows the system message with a retry.", "useProgramme, useProgress, StageList.render, NextStepAction.render, OutputEncoder.render"),
    ("StageCard.render", "**Draw state (done, open, locked) with a text label as well as colour; a locked card is not a link, and a stage id reached by a pasted link is refused by the server (StageUnlockPolicy) and the refusal is shown as this home screen with no tip content.**", "RouteGuard.canActivate"),
])

# ---- 9 FE awareness tip
sl(9, "Awareness tips, one at a time, with skip", "front end, phase 1 (customer)", [
    R(FE + "app/(customer)/learn/[stage]/[lesson]/page.tsx", "LessonTipRoute", "default", "FE", contract="none"),
    R(FE + "features/programme/components/LessonTipPage/LessonTipPage.tsx", "LessonTipPage", "render", "FE", contract="API-PRG-03, API-PRG-04"),
    R(FE + "features/programme/components/TipPicture/TipPicture.tsx", "TipPicture", "render", "FE"),
    R(FE + "features/programme/components/TipProgressBar/TipProgressBar.tsx", "TipProgressBar", "render", "FE"),
    R(FE + "features/programme/components/TipActions/TipActions.tsx", "TipActions", "onContinue, onSkip", "FE", contract="API-PRG-04"),
    R(FE + "features/programme/components/SkippedTipsNotice/SkippedTipsNotice.tsx", "SkippedTipsNotice", "render", "FE"),
    R(FE + "features/programme/hooks/useLesson.ts", "useLesson", "useLesson", "FE", contract="API-PRG-03"),
    R(FE + "features/programme/hooks/useSaveTip.ts", "useSaveTip", "useSaveTip", "FE", contract="API-PRG-04 (client ProgressApi of EPIC-CUS-02)"),
    R(FE + "features/programme/services/lesson.service.ts", "LessonClient", "getLesson", "FE", contract="API-PRG-03"),
    R("frontend/resources/{en,hi}/programme-lesson.ts", "LessonText", "(text, both languages)", "FE"),
    R("frontend/tests/ux/lesson-tip.ux.spec.ts", "LessonTipUxSpec", "run", "IN"),
], hf=[
    ("HF-CUS-06 main", "Back arrow, stage name, guide card line, segmented bar 'Tip 1 of 5', picture with 'AI-generated picture' label, heading and text, Continue and Skip", "LessonTipPage, TipProgressBar, TipPicture, GuideCardSlot (slice 12), TipActions"),
    ("HF-CUS-06 Hindi text", "Same page in Hindi", "useText from `resources/hi`"),
    ("HF-CUS-06 picture slow to load", "Skeleton picture and a note; the tip and the audio are ready", "TipPicture (loading variant), StateMessage (cited)"),
    ("HF-CUS-06 skipped tips offered again", "Alert 'You skipped 2 tips: 2, 4', buttons 'Go back to skipped tips' and 'Not now'", "SkippedTipsNotice"),
], steps=[
    ("LessonTipRoute.default", "**1 Read stage and lesson from the address; both ids come from the programme list. 2 When the server answers 403 or 404 for the lesson show the home screen with no tip text (the refusal is not explained).**", "useLesson, RouteGuard.canActivate"),
    ("LessonTipPage.render", "1 Show heading and text through OutputEncoder.render (text, never markup). 2 TipPicture shows the picture with its alternative text and the AI label from the content version. 3 TipProgressBar shows a text label for each colour.", "OutputEncoder.render, TipPicture.render, TipProgressBar.render"),
    ("TipActions.onContinue", "**1 Disable the button after the first tap until the answer arrives; useSaveTip makes one Idempotency-Key for this action and reuses it on retry, so a double tap saves one tip and the screen moves one tip only.** 2 On network failure the save goes to OfflineAnswerQueue (cited).", "useSaveTip, TipSaveClient.saveTip, OfflineAnswerQueue, IdempotencyInterceptor.intercept"),
])

# ---- 10 FE education
sl(10, "Education tips: pick your bike and tap the points", "front end, phase 1 (customer)", [
    R(FE + "features/programme/components/LessonTipPage/LessonTipPage.tsx", "LessonTipPage", "showRefusal, hostPicker", "FE", ext=True, contract="API-PRG-03"),
    R(FE + "features/programme/components/VehiclePicker/VehiclePicker.tsx", "VehiclePicker", "render, onPick", "FE", contract="API-PRG-05"),
    R(FE + "features/programme/components/HotspotPicture/HotspotPicture.tsx", "HotspotPicture", "render, onPoint", "FE"),
    R(FE + "features/programme/components/PointNote/PointNote.tsx", "PointNote", "render", "FE"),
    R(FE + "features/programme/components/GeneralTipsNotice/GeneralTipsNotice.tsx", "GeneralTipsNotice", "render", "FE"),
    R(FE + "features/programme/hooks/useVehicleModels.ts", "useVehicleModels", "useVehicleModels", "FE", contract="API-PRG-05"),
    R(FE + "features/programme/services/vehicle-model.service.ts", "VehicleModelClient", "listModels", "FE", contract="API-PRG-05"),
    R("frontend/resources/{en,hi}/programme-vehicle.ts", "VehicleText", "(text, both languages)", "FE"),
    R("frontend/tests/ux/education-tip.ux.spec.ts", "EducationTipUxSpec", "run", "IN"),
], hf=[
    ("HF-CUS-07 main", "Picker 'Which vehicle do you ride?' (covered models first, 'Another model' last), picture with red points, point note, Continue and Skip", "VehiclePicker, HotspotPicture, PointNote, TipActions"),
    ("HF-CUS-07 model not covered, general tips", "Message 'We do not have tips for your model yet', general tips, 'General tips' label", "GeneralTipsNotice, HotspotPicture (generic picture)"),
    ("HF-CUS-07 Hindi text", "Same page in Hindi", "useText from `resources/hi`"),
    ("HF-CUS-07 point note open", "A red point tapped by touch or key shows its note", "HotspotPicture.onPoint, PointNote"),
], steps=[
    ("VehiclePicker.onPick", "**1 Send the chosen model id with the lesson read (API-PRG-03). 2 When the server refuses the id (422) keep the earlier choice, show the standard message and save nothing.** 3 The list comes from useVehicleModels; the screen never builds an id.", "useVehicleModels, LessonClient.getLesson, StrictValidationPipe.transform"),
    ("HotspotPicture.render", "**Point notes and tip text are shown through OutputEncoder.render as text; a note that holds markup does not run.** Red points are buttons reachable by touch and by keyboard.", "OutputEncoder.render"),
    ("LessonTipPage.showRefusal", "**A locked Education lesson reached by a link: the server refuses (StageUnlockPolicy) and the refusal is shown as the home screen; no tip is shown.**", "RouteGuard.canActivate"),
])

# ---- 11 FE stage complete
sl(11, "Stage complete and the move to the next stage", "front end, phase 1 (customer)", [
    R(FE + "app/(customer)/learn/[stage]/complete/page.tsx", "StageCompleteRoute", "default", "FE", contract="none"),
    R(FE + "features/programme/components/StageCompletePage/StageCompletePage.tsx", "StageCompletePage", "render", "FE", contract="API-PRG-06"),
    R(FE + "features/programme/components/StageSummaryRow/StageSummaryRow.tsx", "StageSummaryRow", "render", "FE"),
    R(FE + "features/programme/components/CompletionMark/CompletionMark.tsx", "CompletionMark", "render", "FE"),
    R(FE + "features/programme/hooks/useStageCompletion.ts", "useStageCompletion", "useStageCompletion", "FE", contract="API-PRG-06"),
    R(FE + "features/programme/services/stage-completion.service.ts", "StageCompletionClient", "getCompletion", "FE", contract="API-PRG-06"),
    R("frontend/resources/{en,hi}/programme-stage.ts", "StageText", "(text, both languages)", "FE"),
    R("frontend/tests/ux/stage-complete.ux.spec.ts", "StageCompleteUxSpec", "run", "IN"),
], hf=[
    ("HF-CUS-08 Awareness", "'Stage 1 complete', guide message, 'You have seen all 5 of 5 tips', three stage rows (Done, Open now, Locked), buttons 'Next: Education' and 'Back to home'", "StageCompletePage, CompletionMark, StageSummaryRow, GuideCardSlot (slice 12), NextStepAction"),
    ("HF-CUS-08 Education", "Same with Education done and Assessment open", "StageCompletePage, StageSummaryRow"),
    ("HF-CUS-08 Assessment", "The result page takes over (no stage-complete screen)", "StageCompletePage redirects to the result page of EPIC-CUS-06 (cited)"),
], steps=[
    ("StageCompletePage.render", "1 useStageCompletion reads API-PRG-06 for the stage id of the route. 2 Show the count of tips seen only (skipped tips are not counted as seen). 3 **The customer's name appears only in the guide message passed to GuideCardSlot and is shown as text through OutputEncoder.render.** 4 A 409 (stage not complete) sends the customer to the home screen; a failed call shows the system message.", "useStageCompletion, StageCompletionClient.getCompletion, OutputEncoder.render, GuideCardSlot.render"),
])

# ---- 12 INT guide card
sl(12, "Slot for the assistant guide card (platform side only)", "front end adapter, phase 1 (customer)", [
    R(FE + "components/shared/GuideCardSlot/GuideCardSlot.tsx", "GuideCardSlot", "render, hostCard, onCardEvent", "FE", use="Every customer screen that shows the compact guide card places GuideCardSlot with the data of the screen.", contract="none (platform adapter)"),
    R(FE + "lib/guide-card/guide-card-context.ts", "GuideCardContext", "build", "FE", use="Build the data passed to the card: session, language, first name as plain text, tip text."),
    R(FE + "store/guide-card.store.ts", "GuideCardStore", "setSound, setExpanded", "FE", use="Client-only state of the sound and expand switches (F9)."),
    R("frontend/stories/shared/GuideCardSlot.stories.tsx", "GuideCardSlotStories", "(story: empty, hosted, expanded, muted)", "IN"),
    R("frontend/tests/ux/guide-card-slot.ux.spec.ts", "GuideCardSlotUxSpec", "run", "IN"),
], hf=[
    ("HF-CUS-05, 06, 07, 08 guide card line", "The compact card with the assistant's face and message, sound switch, Expand and Ask", "GuideCardSlot (slot only; the card itself is another code base)"),
], steps=[
    ("GuideCardSlot.hostCard", "1 Build the slot data with GuideCardContext.build (session, language, first name, tip text). 2 Pass it to the chat card when it is loaded. 3 Receive the sound, expand and Ask events: act on sound and expand through GuideCardStore; the Ask event opens the window of EPIC-CUS-04. 4 When the card is not loaded leave the slot empty; the screen works without it.", "GuideCardContext.build, GuideCardStore.setSound, GuideCardStore.setExpanded"),
    ("GuideCardContext.build", "Pass the first name as plain text; the card shows it as text. Subtitles are always on.", "OutputEncoder.render"),
], note="The chat itself is not developed here; only the slot, what the platform passes and what it receives (the adapter). The text of the greeting messages is the chat's. Open: the first-name source is the session of EPIC-CUS-01 (TBD-CUS03-02).")

# ---------------------------------------------------------------- 7a
CONTROLS = [
    # (story, ac, control words, class, method, reuse)
    (1, "AC-SEC-CUS-05-01", "Programme read refused without a valid session; refusal is logged", "ProgrammeController", "getProgramme", "Reuse RouteGuard, SessionGuard (LLD-EPIC-PLT-01)"),
    (1, "AC-SEC-CUS-05-02", "Tenant and customer come from the session, never from a request value", "ProgrammeDefinitionService", "read", "Reuse TenantContext, BaseModel (LLD-EPIC-PLT-01)"),
    (1, "AC-SEC-CUS-05-06", "A failed lookup refuses; no stage is open by default", "ProgrammeDefinitionService", "read", "Reuse FailClosedRunner (LLD-EPIC-PLT-01)"),
    (1, "AC-SEC-CUS-03-X-01", "Page size and sort limited to the contract's values", "ProgrammeController", "getProgramme", "Reuse RequestLimitsPolicy (LLD-EPIC-PLT-01)"),
    (1, "AC-SEC-CUS-03-X-02", "Failure answers with the standard body, no stack or library name", "ProgrammeController", "getProgramme", "Reuse StandardErrorFilter (LLD-EPIC-PLT-01)"),
    (1, "AC-SEC-CUS-03-X-03", "The cached programme holds no customer state", "ProgrammeTransformer", "toResponse", "Reuse ResponseMapper (LLD-EPIC-PLT-01)"),
    (2, "AC-SEC-CUS-05-03", "A locked stage is refused on a direct call: the lock is a server rule", "StageUnlockPolicy", "assertOpen", "New (epic-specific stage lock, thrown as AccessDeniedException of LLD-EPIC-PLT-01)"),
    (2, "AC-SEC-CUS-05-05", "Stage state carries no personal field; browsers store nothing", "StageProgressService", "statesFor", "Reuse NoStoreInterceptor (LLD-EPIC-PLT-01)"),
    (2, "AC-SEC-CUS-05-06", "A failed setting or permission lookup refuses (fail closed)", "StageUnlockPolicy", "isOpen", "Reuse FailClosedRunner (LLD-EPIC-PLT-01)"),
    (2, "AC-SEC-CUS-05-07", "An idle session ends and the next programme call is refused", "StageProgressService", "statesFor", "Reuse SessionGuard, SessionEnd (LLD-EPIC-PLT-01)"),
    (3, "AC-SEC-CUS-06-01", "A lesson of a stage that is not unlocked is refused with no tip content", "LessonOpenService", "open", "New (epic-specific stage lock, StageUnlockPolicy of slice 2)"),
    (3, "AC-SEC-CUS-06-02", "A lesson id of another tenant answers not found", "LessonOpenService", "open", "Reuse TenantContext, BaseModel (LLD-EPIC-PLT-01)"),
    (3, "AC-SEC-CUS-06-07", "A used-up address is not served; a changed file is refused", "LessonMediaAddressResolver", "resolve", "Reuse ChecksumGuard, FileStore (LLD-EPIC-PLT-01)"),
    (3, "AC-SEC-CUS-07-05", "A locked Education lesson is refused when requested directly", "LessonOpenService", "open", "New (epic-specific stage lock, StageUnlockPolicy of slice 2)"),
    (3, "AC-SEC-CUS-03-X-04", "No new personal data field is added; only stage, lesson state, model and language are kept", "LessonContentReader", "readForLanguage", "Reuse SensitiveFieldList, MaskedLogger (LLD-EPIC-PLT-01)"),
    (3, "AC-SEC-CUS-03-X-05", "No child data and no reaction time in any log", "LessonOpenService", "open", "Reuse MaskedLogger, LogMasker (LLD-EPIC-PLT-01)"),
    (4, "AC-SEC-CUS-06-03", "A wrong state or a tip number outside the lesson is refused naming the field", "TipStepPolicy", "assertStep", "Reuse StrictValidationPipe, ValidationFailedException (LLD-EPIC-PLT-01)"),
    (4, "AC-SEC-CUS-06-05", "A repeated save has no second effect", "LessonProgressService", "applyStep", "Reuse IdempotencyInterceptor (LLD-EPIC-PLT-01)"),
    (4, "AC-SEC-CUS-06-06", "A seen tip cannot be changed to an invalid state", "LessonProgressService", "applyStep", "Reuse StatusTransitionPolicy (LLD-EPIC-PLT-01)"),
    (4, "AC-SEC-CUS-06-08", "Saves above the stated rate are limited", "LearningLimits", "saveRule", "Reuse RateLimitGuard, SecurityConfig (LLD-EPIC-PLT-01)"),
    (5, "AC-SEC-CUS-07-01", "A model id not in the tenant's list is refused and nothing is saved", "VehicleModelCatalogue", "resolve", "Reuse StrictValidationPipe, ValidationFailedException (LLD-EPIC-PLT-01)"),
    (5, "AC-SEC-CUS-07-02", "Only the model is returned or logged, no other personal field", "VehicleModelTransformer", "toResponse", "Reuse ResponseMapper, LogMasker (LLD-EPIC-PLT-01)"),
    (5, "AC-SEC-CUS-07-03", "A page size or filter that is not allowed is refused", "VehicleModelController", "list", "Reuse SortFilterWhitelist, RequestLimitsPolicy (LLD-EPIC-PLT-01)"),
    (6, "AC-SEC-CUS-08-01", "A stage not completed returns no completion and opens no next stage", "StageCompletionService", "complete", "Reuse StatusTransitionPolicy (LLD-EPIC-PLT-01)"),
    (6, "AC-SEC-CUS-08-02", "Another customer's progress or another tenant's stage returns nothing", "StageCompletionController", "getCompletion", "Reuse RouteGuard, BaseModel (LLD-EPIC-PLT-01)"),
    (6, "AC-SEC-CUS-08-03", "Completion and unlock are saved together or not at all", "StageCompletionService", "complete", "Reuse TransactionHelper (LLD-EPIC-PLT-01)"),
    (6, "AC-SEC-CUS-08-04", "A completed stage writes an audit entry with who, what, when and result", "StageCompletionService", "complete", "Reuse AuditWriter (LLD-EPIC-PLT-01)"),
    (6, "AC-SEC-CUS-08-05", "The customer's name is returned only where the screen needs it and masked in logs", "StageSummaryBuilder", "build", "Reuse LogMasker (LLD-EPIC-PLT-01)"),
    (7, "AC-SEC-CUS-03-X-05", "No child data and no reaction time reach a log", "ModuleSwitchPolicy", "filterOn", "Reuse SensitiveFieldList, MaskedLogger (LLD-EPIC-PLT-01)"),
    (8, "AC-SEC-CUS-05-03", "A locked stage reached by a link shows the home screen with no tip content", "StageCard", "render", "Reuse RouteGuard (LLD-EPIC-PLT-01); the refusal itself is StageUnlockPolicy of slice 2"),
    (8, "AC-SEC-CUS-05-04", "The greeting name is shown as plain text", "HomePage", "render", "Reuse OutputEncoder (LLD-EPIC-PLT-01)"),
    (9, "AC-SEC-CUS-06-01", "A lesson of a stage not unlocked shows the home screen with no tip text", "LessonTipRoute", "default", "Reuse RouteGuard (LLD-EPIC-PLT-01); the refusal itself is StageUnlockPolicy of slice 2"),
    (9, "AC-SEC-CUS-06-04", "Tip heading and text are shown as text; script does not run", "LessonTipPage", "render", "Reuse OutputEncoder (LLD-EPIC-PLT-01)"),
    (9, "AC-SEC-CUS-06-05", "A double tap on Continue saves one tip and moves one tip", "TipActions", "onContinue", "Reuse IdempotencyInterceptor (LLD-EPIC-PLT-01)"),
    (10, "AC-SEC-CUS-07-01", "A refused model id keeps the earlier choice and saves nothing", "VehiclePicker", "onPick", "Reuse StrictValidationPipe (LLD-EPIC-PLT-01)"),
    (10, "AC-SEC-CUS-07-04", "Point notes and tip text are shown as text; script does not run", "HotspotPicture", "render", "Reuse OutputEncoder (LLD-EPIC-PLT-01)"),
    (10, "AC-SEC-CUS-07-05", "A locked Education lesson reached by a link shows the home screen", "LessonTipPage", "showRefusal", "Reuse RouteGuard (LLD-EPIC-PLT-01); the refusal itself is StageUnlockPolicy of slice 2"),
    (11, "AC-SEC-CUS-08-05", "The name appears only in the assistant message and is shown as text", "StageCompletePage", "render", "Reuse OutputEncoder (LLD-EPIC-PLT-01)"),
]

NA = {
    "A06": ("Libraries and their versions", "Not applicable here: this epic adds no new third-party package; the dependency and version gates are those of EPIC-PLT-01 (slice 15 there)"),
    "A10": ("Calls to other addresses made on a user's behalf", "Not applicable here: no outside call is made by this epic; pictures and clips are fetched by the browser from short-lived signed addresses of the file service, and the outside calls of the assistant are in EPIC-CUS-04"),
}

SEC_NOTE = ("The classes in the last column belong to the LLD of EPIC-PLT-01 (section 3 there, the table Platform security classes). The one control written here is the stage lock (`StageUnlockPolicy`, rows New); "
            "it is epic-specific because it has no meaning outside the learning stages and is not offered to the platform register. A criterion that appears in a back-end story and again in a front-end story has one row for each, because each story proves a different place (the server refuses; the screen shows the refusal).")

# ---------------------------------------------------------------- 7, 8 ...
CONTRACTS = [
    ("API-PRG-01 GET /programme", "US-CUS03-001", "ProgrammeController, ProgrammeDefinitionService (slice 1); used by US-CUS03-008."),
    ("API-PRG-03 GET /programme/lessons/{lessonId}", "US-CUS03-003", "LessonController, LessonOpenService (slice 3); used by US-CUS03-009 and 010."),
    ("API-PRG-05 GET /programme/vehicle-models", "US-CUS03-005", "VehicleModelController (slice 5); used by US-CUS03-010."),
    ("API-PRG-06 GET /programme/stages/{stageId}/completion", "US-CUS03-006", "StageCompletionController (slice 6); used by US-CUS03-011."),
    ("API-PRG-02 GET /programme/progress", "US-CUS02-004 (EPIC-CUS-02)", "Used, not owned: `StageProgressService.statesFor` and `NextStepPicker.pick` give the progress service its stage states and next step through `StageStatePort` (slice 2); the screen client is `ProgressApi.read` of EPIC-CUS-02 (used in slice 8)."),
    ("API-PRG-04 POST /programme/lessons/{lessonId}/progress", "US-CUS02-005 (EPIC-CUS-02)", "Used, not owned: `LessonProgressService.applyStep` (slice 4) holds the learning rules and `StageProgressService.refresh` refreshes the stage; the screen client is `ProgressApi.save` of EPIC-CUS-02 (used in slice 9)."),
    ("API-AUTH-10 language save", "US-CUS01-006 (EPIC-CUS-01)", "Used by the home screen for the language switch."),
    ("API-ASM-01, API-ASM-06, API-CRT-01", "EPIC-CUS-06, EPIC-CUS-07", "Behind `AssessmentResultPort` and the certificate button; not built here."),
]

NEEDS = [
    ("Published stages, lessons, tips, pictures and their files", "Confirmed epic, LLD exists (EPIC-CNT-01)", "Slices 1, 3", "`StageReader`, `PublishedLessonReader`, `FileAddressService` behind `ProgrammeSourcePort`, `PublishedLessonSourcePort`, `MediaAddressPort`", "`InMemoryProgrammeSource`, `InMemoryLessonSource`, `FakeMediaAddress`"),
    ("Tenant stage and module settings (unlock order, modules on, models covered)", "Confirmed, LLD exists (EPIC-TEN-01); admin screens TBD-CUS03-04, phase 2; phase 1 loads data", "Slices 1, 2, 5, 7", "`ProgrammeSettingsPort` over `TenantSettingsReader` of EPIC-TEN-01", "`InMemoryProgrammeSettings` seeded with the three stages"),
    ("Lesson progress rows and the save transaction", "Confirmed epic, LLD exists (EPIC-CUS-02)", "Slices 2, 3, 4, 6", "`StageStatePort` and `LessonReaderPort` are implemented here; `ProgressSaveService.save` calls `LessonProgressService.applyStep`", "`InMemoryStageState`, `InMemoryLessonReader` of that LLD"),
    ("Vehicle models, hotspots and notes", "Confirmed epic, LLD to come (EPIC-CNT-03); customer file with model is TBD-CUS03-05, phase 2", "Slice 5", "`VehicleModelSourcePort` over `VehicleModelService`", "`InMemoryVehicleModelSource` with five models"),
    ("Assessment result for the Assessment stage", "TBD-Future, TBD-CUS03-06 (EPIC-CUS-06)", "Slice 6, 11", "`AssessmentResultPort`; page redirect", "`InMemoryAssessmentResult`"),
    ("Dealer and tenant reports of completion", "TBD-Future, TBD-CUS03-07", "Slice 6 (data kept)", "Later epics read `stage_state`", "none; the data is only kept"),
    ("Later-phase modules (hazard clips, reaction time) and reward tiers", "TBD-Future, TBD-CUS03-08, -09", "Slice 7", "`ModuleSwitchPolicy`, `LaterModule`", "Modules switched off"),
    ("Chat component and its card", "TBD-Future, TBD-CUS03-02 (separate code base; EPIC-CUS-04 and EPIC-CUS-05)", "Slice 12", "`GuideCardSlot` passes data and receives events", "Empty slot; the screen works"),
    ("Customer frame, header, language switch, stylesheet port, system state cards, offline queue", "Confirmed (customer shell and EPIC-CUS-02), LLDs to come", "Slices 8 to 12", "Imported from the shell and from `features/system-states`", "A bare wrapper and a plain message box"),
    ("Platform security classes", "Confirmed, LLD-EPIC-PLT-01", "All slices", "Section 7a names each", "Stand-ins of that LLD"),
]

NEEDED_BY = ("EPIC-CUS-02 needs `StageProgressService.statesFor`, `StageProgressService.refresh`, `NextStepPicker.pick` and `LessonProgressService.applyStep` to build the progress read (API-PRG-02) and the save (API-PRG-04). "
             "EPIC-CUS-04 uses `StageList` for its review page and `LessonContentReader.readForLanguage` for the transcript of the guide card. EPIC-CUS-06 may call `StageCompletionService.complete` when the assessment result is saved and sends the customer from the stage-complete screen to its result page. "
             "Reports (EPIC-DLR-01, EPIC-TEN-03) read `stage_state`. The class names and methods of section 3.4 are fixed once this LLD is accepted.")

RISKS = [
    ("The owner LLDs of CNT-01, CNT-03, CUS-02 and TEN-01 are written at the same time and may name their classes differently", "The ports of this epic do not match", "Ports and stand-ins keep this epic buildable; the owner confirms the method names at the first dependency check"),
    ("The progress save of EPIC-CUS-02 writes the lesson row and this epic writes the tip row and refreshes the stage in the same transaction", "Two epics change one transaction", "Slice 4 fixes the call order: LaterWinsPolicy, applyStep, StageStatePort.refresh; the CUS-02 owner adds the applyStep call (P-10)"),
    ("The contract has no `minutes` field for a stage (TBD-CUS03-01)", "The home screen cannot show the time of a stage", "The field is optional in the DTO; the screen shows it only when present"),
    ("A stage list that grows beyond four stages", "Home screen becomes long", "StageList folds finished stages (F22); the review page of EPIC-CUS-04 shows 3 to 15 stages"),
    ("The cached programme answer could leak a customer state if a field is added", "Another customer's state is shown", "ProgrammeTransformer maps only named fields; a contract test checks the shape (slice 1)"),
]

BUILD = [
    ("1", "Ports, stand-ins, stage_state migration and model, repository", "1, 2", "EPIC-PLT-01 database and common classes"),
    ("2", "Programme definition read and ETag", "1", "step 1, `ProgrammeSettingsPort`"),
    ("3", "Stage state, unlock policy, next step", "2, 7", "step 1, `TipStateRepository` of slice 4"),
    ("4", "Learning rules of the tip save", "4", "step 3; save of EPIC-CUS-02"),
    ("5", "Lesson read, language and media addresses", "3", "steps 2, 3; EPIC-CNT-01 ports"),
    ("6", "Vehicle models", "5", "step 1; EPIC-CNT-03 port"),
    ("7", "Stage completion and audit", "6", "steps 3, 4"),
    ("8", "Home screen and its clients", "8", "steps 2, 3; customer shell"),
    ("9", "Tip screens (Awareness, Education)", "9, 10", "steps 4, 5, 6"),
    ("10", "Stage complete screen and the guide card slot", "11, 12", "step 7"),
]

E2E = ["first visit to home and first tip", "Awareness with a skipped tip and the return to it", "Education with a model not covered", "stage complete and move to the next stage", "locked stage reached by link"]
UX = ["HF-CUS-05 main", "HF-CUS-05 first visit", "HF-CUS-05 all stages done", "HF-CUS-06 main", "HF-CUS-06 Hindi", "HF-CUS-06 picture slow", "HF-CUS-06 skipped tips again", "HF-CUS-07 main", "HF-CUS-07 model not covered", "HF-CUS-07 Hindi", "HF-CUS-08 Awareness", "HF-CUS-08 Education", "HF-CUS-08 Assessment"]
WF = "WF-05 to WF-08 (home, Awareness tip, Education tip, stage complete) and IT journeys with sign-in (EPIC-CUS-01), progress (EPIC-CUS-02) and the assessment (EPIC-CUS-06); counted by those epics"
SUITES = "O: one per security criterion; N: one per refusal row of the steps tables; F: programme read and tip save rate"

OPEN = [
    ("P-1", "Stage `minutes` field missing from the contract (TBD-CUS03-01)", "Add an optional field to API-PRG-01 with the contract owner; show it only when present"),
    ("P-2", "Who gives the programme and lesson reads: `StageReader`, `PublishedLessonReader`, `FileAddressService` (EPIC-CNT-01), `VehicleModelService` (EPIC-CNT-03), `TenantSettingsReader` (EPIC-TEN-01), `ProgressRepository` (EPIC-CUS-02)", "Ports of this LLD with stand-ins; the owner LLDs confirm method names; no class is written twice"),
    ("P-3", "Stage lock as a record-level control: epic-specific, not added to the platform register", "Accept; it is built on `AccessDeniedException` of EPIC-PLT-01"),
    ("P-4", "`LessonContentReader` sits in `libs/content` but the unlock check sits in `libs/learning`; `LessonOpenService` in `customer-api` joins them", "Accept (layer rule B3, content must not import learning)"),
    ("P-5", "Where the customer's chosen vehicle model is kept between visits (TBD-CUS03-03, TBD-CUS03-11)", "{blue}Keep it in the session state of the browser and send it with each lesson read; the tenant's customer file (phase 2) supplies it later{/blue}"),
    ("P-6", "Owner of the customer frame, header, language switch and stylesheet port", "LLD-EPIC-CUS-01 (exists); this epic only cites it"),
    ("P-7", "Folder of the customer text and the UX tests: the structure document says `src/resources` and `tests/ux`; the scaffold has `resources` and `tests/accessibility`", "{blue}Follow the scaffold for text; keep `tests/ux` and rename the empty scaffold folder at project set-up{/blue}"),
    ("P-8", "Unlock default: Awareness, Education, Assessment in order; tenant may reorder", "Keep as data; no stage name in code"),
    ("P-10", "`ProgressSaveService.save` of EPIC-CUS-02 must call `LessonProgressService.applyStep` before `StageStatePort.refresh`, and `LessonReaderPort.find` is implemented here by `ContentLessonReader`", "{blue}Ask the CUS-02 owner to add the call; the tip rules are written once, here{/blue}"),
    ("P-9", "Save rate: 30 a minute per customer", "{blue}Suggested; read from `SecurityConfig` through `LearningLimits`{/blue}"),
]
