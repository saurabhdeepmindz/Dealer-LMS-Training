# LLD · EPIC-CUS-03 Learning: home, stages and lesson tips

**Version 0.1** · 30 Dec 2026 · Draft for review · Pass 1 (design only; pseudo-code comes after acceptance)  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose, scope, status

This is the Low-Level Design of **EPIC-CUS-03**. It designs the learning rules of the customer journey: the programme definition (stages, parts, order), the stage state and the unlock order, the lesson with its tips, pictures and language, the rule that a skipped tip stays not seen, the vehicle models for the Education stage, the stage-complete summary, the switch for later-phase modules, and the four customer screens that show them (home, Awareness tip, Education tip, stage complete), plus the slot for the assistant guide card. The security controls of the platform are **reused** from the LLD of EPIC-PLT-01 and are not written again.

| Item | Value |
|---|---|
| Stories | 12 (US-CUS03-001 to 012): 7 back end, 4 front end, 1 interface. Every story is in one slice. |
| Epic security criteria | 30 different AC-SEC criteria, 38 control rows in section 7a (one per story and criterion) |
| Contracts owned | API-PRG-01, API-PRG-03, API-PRG-05, API-PRG-06 |
| Screens | CUS-05 Home (3 states), CUS-06 Lesson tip Awareness (4 states), CUS-07 Lesson tip Education (3 states), CUS-08 Stage complete (3 states); the review page CUS-49 only previews the stage list (EPIC-CUS-04) |
| Phase | Back-end and customer front-end slices are phase 1. Admin screens are phase 2 and are not in this epic. |
| Sources read | The epic and its stories; the high-fidelity pages named in the front-end slices; project structure v0.6; the back-end and front-end scaffold; HLD v3; the contract files in `docs/openapi`; the finished LLD of EPIC-PLT-01 (platform security classes) |
| Status | Draft v0.1 for review |

**Documents that do not exist yet.** There is **no coding and documentation standard** and **no foundation data model** in this project (those steps were deferred). So: (1) the limits are taken from the skill: **250 lines per class and 30 lines per method**; (2) the tables this epic needs are listed in section 5, marked {blue}Suggested - to confirm{/blue}, and move into the foundation data model when it is written.

**Paths.** Back-end paths start at `source-code/backend`, front-end paths at `source-code/frontend`, documents at the repository root `docs/`.

## 2. Approach in plain words

- **Reuse first.** The back end is an empty skeleton (each library has only `index.ts` and `module.ts`). The platform classes of EPIC-PLT-01 (guards, validation, idempotency, transaction helper, audit writer, masking, error body, signed files) are cited by name; this LLD writes only what belongs to the learning rules.
- **Rules on the server, words in the data.** Stage names, tips, models and the unlock order are tenant data; no stage or tip text is written in code (rule T4). The server computes stage state and percent; the screen only shows them.
- **Thin controllers, small classes.** One controller per contract, one service call each (B4). A use-case service in `customer-api` joins the unlock check, the content read and the tip states, because `content` must not import `learning` (layer rule B3). Classes stay within 250 lines and methods within 30.
- **One owner per contract.** This epic owns API-PRG-01, -03, -05 and -06. API-PRG-02 (progress read) and API-PRG-04 (tip save) belong to EPIC-CUS-02; this epic gives them the learning rules through `LessonProgressService` and `StageProgressService` and does not write their controllers.
- **Assume, never block.** Content, settings, vehicle models, progress rows and the assessment result belong to other epics; each is reached through a named port with a stand-in (section 8). Phase 2 admin screens are not in this epic.
- **Front end by the structure.** One feature `programme`; a page in `app/(customer)` is a thin wrapper (F1); every component has its own folder (F2); server data through a hook and a service (F8); customer text in `resources/<language>/` (F20); a stage list that can grow is folded (F22).
- **Wording.** This is the secure coding baseline; nothing here claims a standard or certificate.

## 3. Reuse and change register

### 3.1 What exists in the source today

| Item | What is there | Action | Why |
|---|---|---|---|
| backend/libs/learning (`src/index.ts`, `src/module.ts`) | Empty export and empty module; the library is listed in `structure.config.json` (domain layer) | Keep, extend | Home of the stage, unlock, tip-rule, vehicle-model and module-switch classes; repositories, models, ports, policies, errors and interfaces folders are added as files arrive |
| backend/libs/content (`src/index.ts`, `src/module.ts`) | Empty export and empty module | Keep, extend | Only the read side of a published lesson is added here (`LessonContentReader`, media address, ports); the write side belongs to EPIC-CNT-01 |
| backend/libs/database, audit, observability, common, security, core, infrastructure | Empty modules, filled by EPIC-PLT-01 | Keep | Used through the platform classes; nothing is added by this epic |
| backend/apps/customer-api (`main.ts`, `module.ts`, folders `controllers dtos guards interceptors services transformer` with `.gitkeep`) | Empty app | Keep, extend | Adds `controllers/programme/`, `dtos/programme/`, transformers and one use-case service; each `.gitkeep` goes when its first file arrives (G5) |
| backend/config/ | Only `.gitkeep` | Extend | One new file `learning-limits.ts` (save rate and page limits as suggested values read through `SecurityConfig` of EPIC-PLT-01) |
| backend/migrations/ | Only `.gitkeep` | Extend | One migration for `stage_state` (section 5) |
| backend/tests/api, tests/tenancy, tests/rbac | Only `.gitkeep` | Extend | API cases for the four contracts; the programme resources are added to the tenancy probe and the access matrix of EPIC-PLT-01 |
| backend/src (generator sample app) | Sample controller, service and module | Keep, outside this epic | Not in the project structure; removed when `customer-api` is the first running app |
| frontend/src/features/programme (`components hooks schemas services types`, `index.ts`) | Empty folders; `index.ts` exports nothing | Keep, extend | Home of every screen of this epic; `utils` and `constants` are added only if a helper needs them (F6, F14) |
| frontend/src/app (`layout.tsx`, `page.tsx`, `globals.css`) | Generator sample | Keep, extend | Adds `(customer)/home`, `(customer)/learn/[stage]/[lesson]` and `(customer)/learn/[stage]/complete`; the sample root page is not touched here |
| frontend/src/constants/addressMap.ts | Empty `ROUTES` and `LEGACY_ADDRESSES` | Extend | Three addresses added (F18) |
| frontend/src/components/shared, layout, ui | Only `.gitkeep` | Extend (shared); cite (layout, ui) | `GuideCardSlot` goes to `shared`; the customer frame, header and language switch are cited from the customer shell epic (section 3.5) |
| frontend/resources/en, resources/hi | Only `.gitkeep` | Extend | Four text files per language (one per screen). The project structure document names `src/resources`; the scaffold has `resources` at the front-end root: the scaffold is followed here (point P-7) |
| frontend/src/lib, store, providers | Empty | Extend (lib, store); cite (providers) | `lib/guide-card/` and `store/guide-card.store.ts`; the API client, query client and tenant provider come from the foundation of the customer shell |
| frontend/tests (`unit`, `e2e`, `accessibility`), stories | Only `.gitkeep` | Extend | End-to-end and UX specs per screen; the structure names `tests/ux` and the scaffold `tests/accessibility` (point P-7); stories for shared blocks (F12) |
| frontend/src/proxy.ts | Stub from EPIC-PLT-01 | Keep | Not touched |

### 3.2 Platform and domain

**Platform classes reused (not written here):** RouteGuard, RequirePermission, SessionGuard, RateLimitGuard, StrictValidationPipe, SortFilterWhitelist, RequestLimitsPolicy, IdempotencyInterceptor, StatusTransitionPolicy, TransitionTable, TransactionHelper, AuditWriter, FailClosedRunner, NoStoreInterceptor, ResponseMapper, StandardErrorFilter, MaskedLogger, LogMasker, SensitiveFieldList, BaseModel, TenantContext, TenantPolicyBuilder, FileStore, ChecksumGuard, SecurityConfig, OutputEncoder (all in the register of LLD-EPIC-PLT-01). **Domain items written here:** the learning rules in `libs/learning` and the published-lesson read in `libs/content`, the customer-api controllers for the four contracts, and the customer screens. **Epic-specific controls (New in section 7a):** the stage lock rule (`StageUnlockPolicy`); it is built on `AccessDeniedException` of EPIC-PLT-01 and is not offered to the platform register because it has no meaning outside the learning stages.

### 3.3 Story hint and class name

The stories name classes in their hints. Where this LLD uses another name or folder, the table says why. Nothing else changes.

| Story hint | Class in this LLD | Reason |
|---|---|---|
| ProgrammeController (one class for four operations) | ProgrammeController, LessonController, VehicleModelController, StageCompletionController | One controller per contract keeps each file thin and gives the owner story one controller (B4, B15 folder `controllers/programme/`) |
| StageProgressService definition read (libs/learning) | ProgrammeDefinitionService (read) and StageProgressService (statesFor, refresh, assertUnlocked; implements StageStatePort of EPIC-CUS-02) | Reading a definition and working out a state are two jobs; the split keeps each class under 250 lines |
| StageProgressService completion (libs/learning) | StageCompletionService and StageSummaryBuilder | The completion has a transaction and an audit entry of its own |
| ModuleSwitch rule inside StageProgressService | ModuleSwitchPolicy | A rule used by the programme read and by the state calculation is a policy (folder `policies`) |
| LessonContentReader (libs/content) | Same name and folder; it does not check the stage lock | `content` is a lower library than `learning` and cannot import it; the lock is checked by `LessonOpenService` in `customer-api` before the read |
| VehicleModelCatalogue (libs/learning) | Same name and folder; models come through `VehicleModelSourcePort` | The vehicle-model tables are owned by EPIC-CNT-03 |
| StageStatePort (statesFor, refresh) and LessonReaderPort (find), defined by EPIC-CUS-02 | Implemented by StageProgressService and ContentLessonReader of this epic | The owner of the progress save defined the ports; this epic gives the implementations, so no rule is written twice |
| HomePage / HomeRoute | HomeRoute (file `app/(customer)/home/page.tsx`) renders HomePage | F1 and F3: the route file is a thin wrapper |
| LessonTipPage / LessonTipRoute; VehiclePicker; HotspotPicture | Same names; also TipPicture, TipProgressBar, TipActions, SkippedTipsNotice, GeneralTipsNotice, PointNote | Each HF block gets its own component folder (F2) |
| AssistantGuideCard adapter (components/shared) | GuideCardSlot, GuideCardContext, GuideCardStore | A slot (the card is another code base), the data passed to it, and the client-only state of the sound and expand switches (F9) |

### 3.4 Classes of this epic that other epics use (reuse register)

Names, folders and methods in this table are stable once the LLD is accepted. Columns: class, folder, methods, how another epic uses it, sub-task.

| Class | Folder | Methods | How another epic uses it | Sub-task |
|---|---|---|---|---|
| ProgrammeDefinitionService | `backend/libs/learning/src/services/` | read | Other epics (assessment, reports) read the stage list through read(tenant, etag); never build a stage list by hand. | ST-CUS03-001-BE-05 |
| ProgrammeDefinition | `backend/libs/learning/src/interfaces/` | (interface) | The shape of a stage and its parts; import it from the library door. | ST-CUS03-001-BE-07 |
| ProgrammeSourcePort | `backend/libs/learning/src/ports/` | readPublished | Implemented once over the published stages of EPIC-CNT-01; tests of any epic use InMemoryProgrammeSource. | ST-CUS03-001-BE-08 |
| InMemoryProgrammeSource | `backend/libs/learning/src/ports/` | readPublished, seed | Stand-in for tests until the content epic exists. | ST-CUS03-001-BE-09 |
| ProgrammeSettingsPort | `backend/libs/learning/src/ports/` | read | Read the unlock switch, the modules switched on and the models covered; implemented over `TenantSettingsReader.programme` of EPIC-TEN-01. | ST-CUS03-001-BE-11 |
| InMemoryProgrammeSettings | `backend/libs/learning/src/ports/` | read, seed | Stand-in for tests until the settings epic exists. | ST-CUS03-001-BE-12 |
| StageProgressService | `backend/libs/learning/src/services/` | statesFor, refresh, assertUnlocked | Progress save (EPIC-CUS-02) calls refresh(customer, lesson) inside its transaction and the progress read calls statesFor(customer), both through StageStatePort of LLD-EPIC-CUS-02; this class implements that port. | ST-CUS03-002-BE-01 |
| StageUnlockPolicy | `backend/libs/learning/src/policies/` | isOpen, assertOpen, openStages | Call assertOpen(customer, stageId) before serving any lesson or stage data. | ST-CUS03-002-BE-02 |
| NextStepPicker | `backend/libs/learning/src/services/` | pick | The progress read uses pick(states) for the next step. | ST-CUS03-002-BE-03 |
| LessonOpenService | `backend/apps/customer-api/src/services/` | open | Not used by another epic; it is the one place that joins the unlock check, the content read and the tip states. | ST-CUS03-003-BE-05 |
| LessonContentReader | `backend/libs/content/src/services/` | readForLanguage | Another epic that needs the published text of a lesson (for example the assistant card transcript) calls readForLanguage(lessonId, language). | ST-CUS03-003-BE-06 |
| PublishedLessonSourcePort | `backend/libs/content/src/ports/` | readPublished | Implemented over PublishedLessonReader.openPublished of EPIC-CNT-01; tests use InMemoryLessonSource. | ST-CUS03-003-BE-09 |
| MediaAddressPort | `backend/libs/content/src/ports/` | signedAddress | Implemented over FileAddressService of EPIC-CNT-01; EPIC-CUS-04 uses it for the answer video address; tests use FakeMediaAddress. | ST-CUS03-003-BE-11 |
| ContentLessonReader | `backend/libs/learning/src/services/` | find | Implements LessonReaderPort of EPIC-CUS-02: the progress save checks that a lesson belongs to the tenant through find(lessonId); also gives the stage of a lesson. | ST-CUS03-003-BE-16 |
| LessonProgressService | `backend/libs/learning/src/services/` | applyStep | The progress save of EPIC-CUS-02 (API-PRG-04) calls applyStep(customer, lesson, state, tipIndex) inside its transaction, after its own lesson-row rule and before StageStatePort.refresh; it never writes tip rules itself. {blue}Request to the CUS-02 owner: add this call to ProgressSaveService.save (point P-10).{/blue} | ST-CUS03-004-BE-01 |
| TipStateRepository | `backend/libs/learning/src/repositories/tip-state/` | find, listByLesson, listByStage, upsert | Any epic that needs the seen or skipped state of a tip reads it through listByLesson or listByStage; no other repository holds tip state. | ST-CUS03-004-BE-04 |
| VehicleModelCatalogue | `backend/libs/learning/src/services/` | list, resolve | Lesson open calls resolve(modelId); the assistant epics may call list to name a model. | ST-CUS03-005-BE-05 |
| VehicleModelSourcePort | `backend/libs/learning/src/ports/` | listPublished, find | Implemented over VehicleModelService of EPIC-CNT-03; tests use InMemoryVehicleModelSource. | ST-CUS03-005-BE-06 |
| StageCompletionService | `backend/libs/learning/src/services/` | complete, summary | Not used by another epic except the assessment epic, which {blue}suggested{/blue} calls complete for the Assessment stage when its result is saved (TBD-CUS03-06). | ST-CUS03-006-BE-04 |
| AssessmentResultPort | `backend/libs/learning/src/ports/` | resultFor | Implemented over the result operations of EPIC-CUS-06 (TBD-CUS03-06); tests use InMemoryAssessmentResult. | ST-CUS03-006-BE-06 |
| ModuleSwitchPolicy | `backend/libs/learning/src/policies/` | isOn, filterOn | The programme read and the stage state call filterOn; a later epic that adds a module asks isOn. | ST-CUS03-007-BE-01 |
| StageList | `frontend/src/features/programme/components/StageList/` | render | The review pages of EPIC-CUS-04 (slice 14) preview the stage list with it; folds finished stages when there are more than four stages (F22). | ST-CUS03-008-FE-03 |
| GuideCardSlot | `frontend/src/components/shared/GuideCardSlot/` | render, hostCard, onCardEvent | Every customer screen that shows the compact guide card places GuideCardSlot with the data of the screen. | ST-CUS03-012-FE-01 |
| GuideCardContext | `frontend/src/lib/guide-card/` | build | Build the data passed to the card: session, language, first name as plain text, tip text. | ST-CUS03-012-FE-02 |
| GuideCardStore | `frontend/src/store/` | setSound, setExpanded | Client-only state of the sound and expand switches (F9). | ST-CUS03-012-FE-03 |

### 3.5 Classes cited from other epics

These classes are **not** designed here. The owner epic writes them once; this epic cites them. Where the owner LLD is written, the class and its sub-task are named; the stand-in is kept only as a test double. Classes of EPIC-PLT-01 are cited by name in the steps tables and in section 7a.

| Class | Owner (LLD) | Used by this epic for | Stand-in until the owner exists |
|---|---|---|---|
| StageReader (listForTenant, find) | EPIC-CNT-01 (US-CNT01-001), LLD-EPIC-CNT-01 | The published stages of the tenant in order, behind `ContentProgrammeSource` | `InMemoryProgrammeSource` (slice 1) |
| PublishedLessonReader (listPublished, openPublished) | EPIC-CNT-01 (US-CNT01-004), LLD-EPIC-CNT-01 | The published lessons and the published version of one lesson with tips, pictures and alternative text, behind `ContentProgrammeSource`, `ContentLessonReader` and `PublishedLessonSourcePort` | `InMemoryProgrammeSource`, `InMemoryLessonSource` (slices 1, 3) |
| FileAddressService (forChat), FileAddressPort | EPIC-CNT-01 (US-CNT01-005), LLD-EPIC-CNT-01 (ST-CNT01-005-BE-02; methods forStaff, forChat, forTenantFile) | A short-lived address bound to one tenant and one file, behind `MediaAddressPort`. {blue}Request to the owner: confirm that `forChat` serves a customer picture, or add `forCustomer`{/blue} | `FakeMediaAddress` (slice 3) |
| VehicleModelService (listPublished) | EPIC-CNT-03 (US-CNT03-007), LLD-EPIC-CNT-03 (ST-CNT03-007-BE-05) | The published vehicle models, hotspots and notes of the tenant, behind `VehicleModelSourcePort` | `InMemoryVehicleModelSource` (slice 5) |
| TenantSettingsReader (programme, read) | EPIC-TEN-01 (US-TEN01-001, 003), LLD-EPIC-TEN-01 | Unlock-in-order switch, modules switched on, models covered, behind `ProgrammeSettingsPort` | `InMemoryProgrammeSettings` (slice 1) |
| ProgressSaveService (save), ProgressService (read), ProgressRepository, StageStatePort, LessonReaderPort, LaterWinsPolicy | EPIC-CUS-02 (US-CUS02-004, 005), LLD-EPIC-CUS-02 | Owns API-PRG-02 and API-PRG-04, the lesson progress row and the save transaction. `ProgressSaveService.save` calls `LessonProgressService.applyStep` and then `StageStatePort.refresh`; the progress read calls `StageStatePort.statesFor`. This epic implements `StageStatePort` (slice 2) and `LessonReaderPort` (slice 3) | `InMemoryStageState`, `InMemoryLessonReader` of that LLD |
| ProgressApi (read, save) and OfflineAnswerQueue (add) | EPIC-CUS-02 (US-CUS02-011), LLD-EPIC-CUS-02 | The one front-end client of the two progress contracts (folder `features/programme/services/`) and the queue that keeps a tip save that failed on the network (slices 8, 9) | none needed; the LLD exists |
| StateMessage | EPIC-CUS-02 (US-CUS02-010), LLD-EPIC-CUS-02 | The card for a failed call, offline, empty and slow states (slices 8 to 11) | none needed; the LLD exists |
| CustomerShell, LanguageSwitch, ApiClient, IdempotencyKey, UseText, AssistantGreeting, the stylesheet port | EPIC-CUS-01 (US-CUS01-007), LLD-EPIC-CUS-01 | The frame, header with the tenant logo and the EN / Hindi switch, the one HTTP client, the key per action and the text hook of every screen of this epic; the stylesheet port of the high-fidelity pages is made in the foundation rows of that LLD | none needed; the LLD exists |
| ResultPassedPage, ResultNotPassedPage (assessment result pages) | EPIC-CUS-06, LLD-EPIC-CUS-06 | The page the customer is sent to when the Assessment stage is finished (slice 11) | A link target set in `ROUTES`; not built here |
| AssistantCard (expanded guide and transcript) | EPIC-CUS-04 (US-CUS04-009), LLD-EPIC-CUS-04 | The target of the Expand event of `GuideCardSlot` | The slot only raises the event |
| ResultService (read) and the result of API-ASM-06 | EPIC-CUS-06 (US-CUS06-006), LLD-EPIC-CUS-06 | The score shown instead of the stage-complete summary for the Assessment stage, behind `AssessmentResultPort` | `InMemoryAssessmentResult` (slice 6) |

## 3a. Libraries from the HLD

Added in sprint S20.1 (HLD v3; `docs/foundation/stack-map.json`; check: `check_stack.py`). A library here is not hand-made and not swapped without the owner's decision.

| Concern | Library | How this epic uses it |
|---|---|---|
| Data access | `objection` 3 on `knex` 3, `pg` | Models extend the ORM base model; a repository keeps its contract and its `database.ts` uses Knex. No hand-written SQL interface, no Prisma |
| Request checks | `class-validator`, `class-transformer` | DTOs; unknown fields refused |
| API description | `@nestjs/swagger` | Controllers and DTOs; the contract file stays the source |
| Logging | `nestjs-pino` | JSON lines with tenant and request id; masked |
| Server data on screens | `@tanstack/react-query` 5 | Every read and save of server data |
| Client state | `zustand` 5 | Client state only; server lists are not copied into it |
| Look | `tailwindcss` 4 with design tokens | Screens built from the tokens |

**Database items.** Tables of section 5: `tip_state`, `stage_state`. For each table this epic owns: a Knex migration with a timestamp name (up and down), a row-level policy through `TenantPolicyBuilder` when the table holds tenant data, an ObjectionJS model, a repository on Knex behind its contract, wiring at run time, and an integration test on PostgreSQL run as the application role (not superuser, not table owner).

**Changed on 30 Dec 2026 (DEF-CUS-036, sprint S20.7): TanStack Query and Zustand.** Programme, progress, lesson, stage completion and vehicle models are queries, and the tip save a mutation; the language is part of the query key, and a saved tip drops the reads it made out of date. **Also (DEF-CUS-045, DEF-CUS-046):** the application wiring now gives `LessonProgressService` to `ProgressSaveService`, so a saved tip is recorded, and gives the lesson log a method the platform logger has. A local run has made-up lessons, refused outside `local`.

## 4. Architecture

### 4.1 Back-end layers and classes

```mermaid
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
```

An arrow means "may import". `learning` imports `content` only through ports and stand-ins (the real classes come from EPIC-CNT-01); `content` never imports `learning`. The lesson route is joined in `LessonOpenService` for that reason.

### 4.2 Stage life and tip life (the two lifecycles)

```mermaid
stateDiagram-v2
  [*] --> Locked: stage not reached
  Locked --> Open: previous stage done, or order switched off
  Open --> Done: every counted tip seen (StageCompletionService.complete)
  Done --> Done: review of a done stage changes nothing
```

```mermaid
stateDiagram-v2
  [*] --> NotStarted
  NotStarted --> Seen: Continue
  NotStarted --> Skipped: Skip
  Skipped --> Seen: tip viewed again
  Seen --> Seen: later save ignored (seen is final)
```

### 4.3 Front-end folders

`frontend/src/features/programme/` holds the four screens: `components/` (HomePage, StageList, StageCard, StageRow, NextStepAction, OrderNote, LessonTipPage, TipPicture, TipProgressBar, TipActions, SkippedTipsNotice, VehiclePicker, HotspotPicture, GeneralTipsNotice, PointNote, StageCompletePage, StageSummaryRow, CompletionMark), `hooks/` (useProgramme, useProgress, useLesson, useSaveTip, useVehicleModels, useStageCompletion, `programme.keys.ts`), `services/` (one client per contract), `types/`, and `index.ts` as the public door (F7). Routes: `app/(customer)/home/page.tsx`, `app/(customer)/learn/[stage]/[lesson]/page.tsx`, `app/(customer)/learn/[stage]/complete/page.tsx`. Shared: `components/shared/GuideCardSlot/`, `lib/guide-card/`, `store/guide-card.store.ts`. Text: `frontend/resources/en` and `hi`.

## 5. Data

The foundation data model does not exist yet (step deferred). {blue}Suggested - to confirm: the two tables this epic adds, to be merged into the foundation data model later. Every tenant-owned table has `tenant_id` (T1) and a row-level policy added by `TenantPolicyBuilder.apply`. The programme, stage, lesson, tip and file tables belong to EPIC-CNT-01, the vehicle-model tables to EPIC-CNT-03, the tenant settings to EPIC-TEN-01 and the customer progress rows to EPIC-CUS-02; this epic reads them only through ports.{/blue}

{blue}

| Table | Library (owner) | Main columns | Rule | Criteria |
|---|---|---|---|---|
| tip_state | learning (this epic) | id, tenant_id, customer_id, lesson_id, tip_index, state (seen, skipped), updated_at | One row per customer, lesson and tip (unique); written in the same transaction as the lesson row of EPIC-CUS-02; no name or number; encrypted at rest at storage level | AC-SEC-CUS-06-05, 06-06 |
| stage_state | learning (this epic) | id, tenant_id, customer_id, stage_id, state (locked, open, done), done_at, updated_at | One row per customer and stage; written in the same transaction as the tip save and the completion; no personal field | AC-SEC-CUS-05-03, 05-05, 08-03 |

{/blue}

Read and write per story (tables of other epics are read only):

| Story | Reads | Writes |
|---|---|---|
| 001 | programme, stage, lesson (through `ProgrammeSourcePort`); tenant settings (unlock switch, through `ProgrammeSettingsPort`) | none |
| 002 | tip_state (slice 4); tenant settings; stage_state | stage_state |
| 003 | lesson version and tips, file record and checksum (through ports); stage_state; tip_state | none |
| 004 | tip_state | tip_state, stage_state (through `StageProgressService.refresh`), inside the transaction of API-PRG-04; the lesson row is written by `ProgressSaveService` of EPIC-CUS-02 |
| 005 | vehicle model, tenant settings (models covered) | none |
| 006 | stage_state, tip_state | stage_state (done, next opened), audit_entry |
| 007 | tenant settings (modules switched on), lesson and module later-phase flag | none |
| 008 to 012 | none directly: the screens read through the four contracts and API-PRG-02, API-PRG-04, API-AUTH-10 | none |

## 6. Slices

12 slices (one per story), 120 files (sub-tasks), 119 classes. Sub-task kinds: **BE** back-end code (64), **FE** front-end code (42), **IN** document, test or story items (14). A migration is listed as a class named `<Name>Migration` so that it has an ID. A repository is one row for its folder (`contract.ts`, `database.ts`, `index.ts` are made together). Each class is planned within 250 lines and each method within 30 lines. Back-end slices and customer screens are phase 1; there is no admin screen in this epic.

### 6.0 Foundation shared by the slices

- **Stylesheet port and frame.** The high-fidelity pages use `assets/hf-tokens.css`, `hf-ui.css`, `customer-b.css` and `customer.css` (class prefix `cx-`). The port of these styles into Tailwind tokens (`tokens/`, `src/styles/tokens.css`, rule F11) and the customer frame (`CustomerShell`, `CustomerHeader`, `LanguageSwitch`, the Ask button place) are made once for the whole customer interface by LLD-EPIC-CUS-01 (foundation rows of its slice 7); this epic cites them (section 3.5) and writes no stylesheet of its own.
- **API client.** `ApiClient` and `IdempotencyKey` of LLD-EPIC-CUS-01 (the session cookie, the `Idempotency-Key` header on a POST, PUT or PATCH, the language) are the only way to call the server; the progress contracts are called through `ProgressApi` of LLD-EPIC-CUS-02. Each service of this epic calls it; no component imports it (F8).
- **Text.** Customer-facing text is read through one `useText()` hook from `frontend/resources/<language>/`; stage names, tip text and the assistant's words come from the server (F19, F20).
- **Tenant look.** Logo, name and brand colour come from the tenant provider at run time; no tenant name appears in a component, story or test fixture (F19, T4).
- **Touch targets** are 48 px on a phone and 72 px on a kiosk; colour is never the only signal (labels on states).
- **Errors in plain words.** A refusal of a locked stage is shown as the home screen, never as a message that reveals the stage or lesson (see slices 8 to 10).

### Slice 1: Programme definition: stages, parts and order (US-CUS03-001)

Story: Platform serves the programme: stages, parts and order, the same for every customer. Type: BE. Size: Medium. Contracts owned: API-PRG-01. Screens: CUS-05. Layer and phase: back end, phase 1.

The programme is one answer for the tenant, cached by version and ETag. `minutes` per stage is a field the contract lacks (TBD-CUS03-01): {blue}the class carries it as optional and the screen shows it only when present{/blue}. Stage and part names are tenant data.

| Sub-task | File | Class: methods | Story | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS03-001-BE-01 | `backend/apps/customer-api/src/controllers/programme/programme.controller.ts` | ProgrammeController: getProgramme | US-CUS03-001 | API-PRG-01 | new |
| ST-CUS03-001-BE-02 | `backend/apps/customer-api/src/dtos/programme/programme-request.dto.ts` | ProgrammeRequestDto: (dto: If-None-Match header) | US-CUS03-001 | API-PRG-01 | new |
| ST-CUS03-001-BE-03 | `backend/apps/customer-api/src/dtos/programme/programme-response.dto.ts` | ProgrammeResponseDto: (dto: version, unlockInOrder, stages, parts) | US-CUS03-001 | API-PRG-01 | new |
| ST-CUS03-001-BE-04 | `backend/apps/customer-api/src/transformer/programme.transformer.ts` | ProgrammeTransformer: toResponse | US-CUS03-001 | API-PRG-01 | new |
| ST-CUS03-001-BE-05 | `backend/libs/learning/src/services/programme-definition.service.ts` | ProgrammeDefinitionService: read | US-CUS03-001 | none | new |
| ST-CUS03-001-BE-06 | `backend/libs/learning/src/services/programme-etag.service.ts` | ProgrammeEtag: forVersion, matches | US-CUS03-001 | none | new |
| ST-CUS03-001-BE-07 | `backend/libs/learning/src/interfaces/programme-definition.interface.ts` | ProgrammeDefinition: (interface) | US-CUS03-001 | none | new |
| ST-CUS03-001-BE-08 | `backend/libs/learning/src/ports/programme-source.port.ts` | ProgrammeSourcePort: readPublished | US-CUS03-001 | none | new |
| ST-CUS03-001-BE-09 | `backend/libs/learning/src/ports/programme-source.fakes.ts` | InMemoryProgrammeSource: readPublished, seed | US-CUS03-001 | none | new |
| ST-CUS03-001-BE-10 | `backend/libs/learning/src/services/content-programme-source.service.ts` | ContentProgrammeSource: readPublished | US-CUS03-001 | none | new |
| ST-CUS03-001-BE-11 | `backend/libs/learning/src/ports/programme-settings.port.ts` | ProgrammeSettingsPort: read | US-CUS03-001 | none | new |
| ST-CUS03-001-BE-12 | `backend/libs/learning/src/ports/programme-settings.fakes.ts` | InMemoryProgrammeSettings: read, seed | US-CUS03-001 | none | new |
| ST-CUS03-001-BE-13 | `backend/libs/learning/src/errors/programme-not-found.exception.ts` | ProgrammeNotFoundException: (404 standard error) | US-CUS03-001 | none | new |
| ST-CUS03-001-IN-01 | `backend/tests/tenancy/programme.tenancy.ts` | ProgrammeTenancyCases: register | US-CUS03-001 | API-PRG-01, -03, -05, -06 | new |
| ST-CUS03-001-IN-02 | `backend/tests/api/programme-definition.api.spec.ts` | ProgrammeDefinitionApiSpec: run | US-CUS03-001 | API-PRG-01 | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| ProgrammeController.getProgramme | 1 Guards run first (RouteGuard needs the Customer permission; SessionGuard needs a valid session; refusal writes the security-log entry). 2 Take If-None-Match from the request DTO. 3 One call to ProgrammeDefinitionService.read. 4 Answer 304 with no body when the ETag matches, otherwise 200 with ETag and cache headers. **5 Any failure goes to StandardErrorFilter: the standard body, no stack, query or library name.** | ProgrammeDefinitionService.read, ProgrammeTransformer.toResponse, RouteGuard.canActivate, StandardErrorFilter.catch |
| ProgrammeDefinitionService.read | 1 **Take the tenant from TenantContext.requireTenant, never from the request.** 2 Read the programme through FailClosedRunner.run: ProgrammeSourcePort.readPublished and ProgrammeSettingsPort.read. **3 When either lookup fails refuse (fail closed); no stage is returned as open.** 4 Apply ModuleSwitchPolicy.filterOn (slice 7). 5 Build the stage list in the tenant's order (hidden stages left out). 6 Ask ProgrammeEtag.forVersion for the ETag of the published version. 7 Return the definition with no customer data in it. | ProgrammeSourcePort.readPublished, ProgrammeSettingsPort.read, ModuleSwitchPolicy.filterOn, ProgrammeEtag.forVersion, FailClosedRunner.run, TenantContext.requireTenant |
| ProgrammeTransformer.toResponse | **Map the definition to the response with ResponseMapper.map so that only stage id, name, order, minutes, hidden flag and parts leave the server; the programme is the same for every customer and holds no customer state.** | ResponseMapper.map |

### Slice 2: Stage state, next step and unlock order (US-CUS03-002)

Story: Platform works out each stage's state, the next step and the unlock order. Type: BE. Size: High. Contracts owned: none. Screens: CUS-05, CUS-08. Layer and phase: back end, phase 1.

Default order is Awareness, then Education, then Assessment; the tenant may rename, add or reorder stages, so no stage name is in code. A review of a done stage changes nothing. Idle end (AC-SEC-CUS-05-07) is the session rule of EPIC-PLT-01 and EPIC-CUS-02; this slice only has its API case.

| Sub-task | File | Class: methods | Story | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS03-002-BE-01 | `backend/libs/learning/src/services/stage-progress.service.ts` | StageProgressService: statesFor, refresh, assertUnlocked | US-CUS03-002 | none | new |
| ST-CUS03-002-BE-02 | `backend/libs/learning/src/policies/stage-unlock.policy.ts` | StageUnlockPolicy: isOpen, assertOpen, openStages | US-CUS03-002 | none | new |
| ST-CUS03-002-BE-03 | `backend/libs/learning/src/services/next-step-picker.service.ts` | NextStepPicker: pick | US-CUS03-002 | none | new |
| ST-CUS03-002-BE-04 | `backend/libs/learning/src/policies/stage-transition.table.ts` | StageTransitionTable: (table: locked to open, open to done) | US-CUS03-002 | none | new |
| ST-CUS03-002-BE-05 | `backend/libs/learning/src/models/stage-state.model.ts` | StageState: (model) | US-CUS03-002 | none | new |
| ST-CUS03-002-BE-06 | `backend/libs/learning/src/repositories/stage-state/contract.ts` | StageStateRepository: find, listByCustomer, upsert | US-CUS03-002 | none | new |
| ST-CUS03-002-BE-07 | `backend/libs/learning/src/errors/stage-locked.exception.ts` | StageLockedException: (403 standard error) | US-CUS03-002 | none | new |
| ST-CUS03-002-BE-08 | `backend/libs/learning/src/errors/policy-lookup.exception.ts` | PolicyLookupException: (refusal, fail closed) | US-CUS03-002 | none | new |
| ST-CUS03-002-BE-09 | `backend/migrations/YYYYMMDDHHmm_create_stage_state.ts` | CreateStageStateMigration: up, down | US-CUS03-002 | none | new |
| ST-CUS03-002-IN-01 | `backend/tests/api/stage-lock.api.spec.ts` | StageLockApiSpec: run | US-CUS03-002 | API-PRG-03, -06 | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| StageProgressService.statesFor | 1 Read the tenant's visible stages through ProgrammeSourcePort. 2 Read the customer's tip states through TipStateRepository.listByStage (slice 4). 3 For each visible stage count the counted tips seen; a stage with a skipped tip is not done. 4 Apply StageUnlockPolicy.openStages. 5 Return stage ids and states only (no mobile number, no name). **6 The route that returns it carries NoStoreInterceptor so that browsers and proxies keep nothing.** | ProgrammeSourcePort.readPublished, TipStateRepository.listByStage, StageUnlockPolicy.openStages, NoStoreInterceptor.intercept |
| StageUnlockPolicy.isOpen | 1 Read the unlock switch (ProgrammeSettingsPort.read). 2 When the order is off every visible stage is open. 3 Otherwise a stage is open when the one before it is done. **4 Run inside FailClosedRunner.run: when the setting or the stage lookup fails the answer is closed and PolicyLookupException is raised.** | ProgrammeSettingsPort.read, StageStateRepository.listByCustomer, FailClosedRunner.run |
| StageUnlockPolicy.assertOpen | **1 Call isOpen. 2 When closed, throw StageLockedException (a 403 built on AccessDeniedException) and write AuditWriter.recordRefusal; the answer does not say whether the stage exists.** The lock is a server rule, not only a screen rule. | StageUnlockPolicy.isOpen, AuditWriter.recordRefusal, AccessDeniedException |
| StageProgressService.refresh | 1 Read the tip states of the stage. 2 Count seen tips; skipped never counts. 3 Move the stage state by StageTransitionTable through StatusTransitionPolicy.assertAllowed (locked to open, open to done). 4 Write stage_state through StageStateRepository.upsert inside the caller's transaction (TransactionHelper of the save). | TipStateRepository.listByLesson, StatusTransitionPolicy.assertAllowed, StageStateRepository.upsert |
| NextStepPicker.pick | Take the first open stage, then its first lesson that has an unseen or skipped tip; when all stages are done return none. | none |

### Slice 3: Lesson with tips, pictures and clips in the customer's language (US-CUS03-003)

Story: Platform serves a lesson with its tips, pictures and clips in the customer's language. Type: BE. Size: High. Contracts owned: API-PRG-03. Screens: CUS-06, CUS-07. Layer and phase: back end, phase 1.

In the first release tips are text and pictures only; video and other formats are a later feature. A picture made by AI carries the label 'AI-generated picture'. The helmet items and the family story are tips of a lesson, so no separate screen is built (open point P-6 of the story file). Nothing about any child is collected or kept.

| Sub-task | File | Class: methods | Story | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS03-003-BE-01 | `backend/apps/customer-api/src/controllers/programme/lesson.controller.ts` | LessonController: getLesson | US-CUS03-003 | API-PRG-03 | new |
| ST-CUS03-003-BE-02 | `backend/apps/customer-api/src/dtos/programme/lesson-query.dto.ts` | LessonQueryDto: (dto: lessonId, language, modelId) | US-CUS03-003 | API-PRG-03 | new |
| ST-CUS03-003-BE-03 | `backend/apps/customer-api/src/dtos/programme/lesson-response.dto.ts` | LessonResponseDto: (dto: lesson, tips, pictures, tip states) | US-CUS03-003 | API-PRG-03 | new |
| ST-CUS03-003-BE-04 | `backend/apps/customer-api/src/transformer/lesson.transformer.ts` | LessonTransformer: toResponse | US-CUS03-003 | API-PRG-03 | new |
| ST-CUS03-003-BE-05 | `backend/apps/customer-api/src/services/lesson-open.service.ts` | LessonOpenService: open | US-CUS03-003 | none | new |
| ST-CUS03-003-BE-06 | `backend/libs/content/src/services/lesson-content-reader.service.ts` | LessonContentReader: readForLanguage | US-CUS03-003 | none | new |
| ST-CUS03-003-BE-07 | `backend/libs/content/src/services/lesson-media-address.service.ts` | LessonMediaAddressResolver: resolve | US-CUS03-003 | none | new |
| ST-CUS03-003-BE-08 | `backend/libs/content/src/services/tip-language-picker.service.ts` | TipLanguagePicker: pick | US-CUS03-003 | none | new |
| ST-CUS03-003-BE-09 | `backend/libs/content/src/ports/lesson-source.port.ts` | PublishedLessonSourcePort: readPublished | US-CUS03-003 | none | new |
| ST-CUS03-003-BE-10 | `backend/libs/content/src/ports/lesson-source.fakes.ts` | InMemoryLessonSource: readPublished, seed | US-CUS03-003 | none | new |
| ST-CUS03-003-BE-11 | `backend/libs/content/src/ports/media-address.port.ts` | MediaAddressPort: signedAddress | US-CUS03-003 | none | new |
| ST-CUS03-003-BE-12 | `backend/libs/content/src/ports/media-address.fakes.ts` | FakeMediaAddress: signedAddress | US-CUS03-003 | none | new |
| ST-CUS03-003-BE-13 | `backend/libs/content/src/errors/lesson-not-found.exception.ts` | LessonNotFoundException: (404 standard error) | US-CUS03-003 | none | new |
| ST-CUS03-003-BE-14 | `backend/libs/content/src/errors/file-checksum.exception.ts` | FileChecksumException: (file refused) | US-CUS03-003 | none | new |
| ST-CUS03-003-BE-15 | `backend/libs/learning/src/errors/lesson-locked.exception.ts` | LessonLockedException: (403 standard error) | US-CUS03-003 | none | new |
| ST-CUS03-003-BE-16 | `backend/libs/learning/src/services/content-lesson-reader.service.ts` | ContentLessonReader: find | US-CUS03-003 | none | new |
| ST-CUS03-003-IN-01 | `backend/tests/api/lesson-open.api.spec.ts` | LessonOpenApiSpec: run | US-CUS03-003 | API-PRG-03 | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| LessonController.getLesson | 1 Guards run first (RouteGuard, SessionGuard); StrictValidationPipe checks lessonId, language (en or hi) and modelId against the DTO (422 naming the field). 2 One call to LessonOpenService.open. 3 Answer through LessonTransformer. 4 NoStoreInterceptor is set because the answer holds tip states. | LessonOpenService.open, StrictValidationPipe.transform, NoStoreInterceptor.intercept |
| LessonOpenService.open | 1 **Take the tenant from TenantContext; find the lesson inside the tenant only: another tenant's lesson id answers LessonNotFoundException (404) and returns no content.** 2 Find the stage of the lesson and call StageUnlockPolicy.assertOpen; **a locked stage raises LessonLockedException (403) before any tip is read.** 3 Read the published lesson and tips through LessonContentReader.readForLanguage. 4 When modelId is given, VehicleModelCatalogue.resolve checks it (slice 5). 5 Add the tip states from TipStateRepository.listByLesson. 6 Return. **7 Log nothing personal and no child or reaction-time data: a log line goes through MaskedLogger.** | StageUnlockPolicy.assertOpen, LessonContentReader.readForLanguage, VehicleModelCatalogue.resolve, TipStateRepository.listByLesson, MaskedLogger.log, TenantContext.requireTenant |
| LessonContentReader.readForLanguage | 1 Read the published version through PublishedLessonSourcePort (by tenant). 2 TipLanguagePicker.pick chooses the text per tip in the language, falling back to the default language. 3 LessonMediaAddressResolver.resolve adds signed addresses for pictures and clips. 4 Keep the AI-generated flag and the alternative text of each picture. 5 Add no new personal field; only stage, lesson state, vehicle model and language are kept by this epic. | PublishedLessonSourcePort.readPublished, TipLanguagePicker.pick, LessonMediaAddressResolver.resolve |
| LessonMediaAddressResolver.resolve | 1 For each picture or clip ask MediaAddressPort.signedAddress for an address with a short life. **2 Before signing, ChecksumGuard.verify compares the stored checksum with the file; a changed file raises FileChecksumException and the file is refused. 3 An address used after its time limit is not served by the file service of EPIC-PLT-01 (FileStore.get).** | MediaAddressPort.signedAddress, ChecksumGuard.verify, FileStore.get |

Sequence of opening a lesson:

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
```

### Slice 4: Skipped stays not seen; learning rules of the tip save (US-CUS03-004)

Story: Platform keeps a skipped tip 'not seen' and completes a stage only when every tip is seen. Type: BE. Size: High. Contracts owned: none. Screens: CUS-06, CUS-07. Layer and phase: back end, phase 1.

This story adds learning rules to the save owned by US-CUS02-005 and does not own the contract. A skipped tip never counts as seen; seen is never changed back by a later skip. Stage state and percent are recalculated on the server after each save.

| Sub-task | File | Class: methods | Story | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS03-004-BE-01 | `backend/libs/learning/src/services/lesson-progress.service.ts` | LessonProgressService: applyStep | US-CUS03-004 | none | new |
| ST-CUS03-004-BE-02 | `backend/libs/learning/src/policies/tip-transition.table.ts` | TipTransitionTable: (table: not started to seen or skipped; skipped to seen; seen final) | US-CUS03-004 | none | new |
| ST-CUS03-004-BE-03 | `backend/libs/learning/src/policies/tip-step.policy.ts` | TipStepPolicy: assertStep | US-CUS03-004 | none | new |
| ST-CUS03-004-BE-04 | `backend/libs/learning/src/repositories/tip-state/contract.ts` | TipStateRepository: find, listByLesson, listByStage, upsert | US-CUS03-004 | none | new |
| ST-CUS03-004-BE-05 | `backend/libs/learning/src/models/tip-state.model.ts` | TipState: (model) | US-CUS03-004 | none | new |
| ST-CUS03-004-BE-06 | `backend/migrations/YYYYMMDDHHmm_create_tip_state.ts` | CreateTipStateMigration: up, down | US-CUS03-004 | none | new |
| ST-CUS03-004-BE-07 | `backend/config/learning-limits.ts` | LearningLimits: saveRule, listLimits | US-CUS03-004 | none | new |
| ST-CUS03-004-IN-01 | `backend/tests/api/progress-rules.api.spec.ts` | ProgressRulesApiSpec: run | US-CUS03-004 | API-PRG-04 (owned by US-CUS02-005) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| LessonProgressService.applyStep | 1 TipStepPolicy.assertStep checks the state (seen, skipped or done) and the tip number against the lesson (422 naming the field, nothing saved). 2 **The idempotency key was already handled by IdempotencyInterceptor on the save route of EPIC-CUS-02: a repeated key returns the first result and has no second effect, so the customer moves one tip only.** 3 Read the current tip state through TipStateRepository.find. 4 **Look up (from, to) in TipTransitionTable through StatusTransitionPolicy.assertAllowed: skipped to seen is allowed, seen stays seen, seen to skipped is refused and the state is unchanged (IllegalTransitionException).** 5 TipStateRepository.upsert writes the tip state inside the transaction of ProgressSaveService.save (TransactionHelper.run), after LaterWinsPolicy.resolve has chosen the lesson row and before StageStatePort.refresh (StageProgressService.refresh) recalculates the lesson, module and stage state. | TipStepPolicy.assertStep, TipStateRepository.find, TipStateRepository.upsert, StatusTransitionPolicy.assertAllowed, StageProgressService.refresh, TransactionHelper.run |
| TipStepPolicy.assertStep | Reject a state outside seen, skipped, done and a tip index outside the lesson with ValidationFailedException naming the field. | ValidationFailedException, StrictValidationPipe.transform |
| LearningLimits.saveRule | Give the rate rule for the save route as a suggested number per minute read through SecurityConfig; the route of EPIC-CUS-02 puts @RateLimit with this rule. {blue}Suggested: 30 saves a minute per customer.{/blue} | SecurityConfig.limits, RateLimitGuard.canActivate |

### Slice 5: Vehicle models and general tips for a model not covered (US-CUS03-005)

Story: Platform lists the vehicle models and gives general tips for a model not covered. Type: BE. Size: Medium. Contracts owned: API-PRG-05. Screens: CUS-07. Layer and phase: back end, phase 1.

Phase 1 covers six models; the tenant supplies the vehicle data and pictures; the demo uses five (open point P-4 of the story file). In phase 1 the customer chooses the model; the tenant's customer file is phase 2 (TBD-CUS03-05). Only the model is kept; no new personal data.

| Sub-task | File | Class: methods | Story | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS03-005-BE-01 | `backend/apps/customer-api/src/controllers/programme/vehicle-model.controller.ts` | VehicleModelController: list | US-CUS03-005 | API-PRG-05 | new |
| ST-CUS03-005-BE-02 | `backend/apps/customer-api/src/dtos/programme/vehicle-model-query.dto.ts` | VehicleModelQueryDto: (dto: limit, cursor, search) | US-CUS03-005 | API-PRG-05 | new |
| ST-CUS03-005-BE-03 | `backend/apps/customer-api/src/dtos/programme/vehicle-model-response.dto.ts` | VehicleModelResponseDto: (dto: models, covered flag, next cursor) | US-CUS03-005 | API-PRG-05 | new |
| ST-CUS03-005-BE-04 | `backend/apps/customer-api/src/transformer/vehicle-model.transformer.ts` | VehicleModelTransformer: toResponse | US-CUS03-005 | API-PRG-05 | new |
| ST-CUS03-005-BE-05 | `backend/libs/learning/src/services/vehicle-model-catalogue.service.ts` | VehicleModelCatalogue: list, resolve | US-CUS03-005 | none | new |
| ST-CUS03-005-BE-06 | `backend/libs/learning/src/ports/vehicle-model-source.port.ts` | VehicleModelSourcePort: listPublished, find | US-CUS03-005 | none | new |
| ST-CUS03-005-BE-07 | `backend/libs/learning/src/ports/vehicle-model-source.fakes.ts` | InMemoryVehicleModelSource: listPublished, find, seed | US-CUS03-005 | none | new |
| ST-CUS03-005-BE-08 | `backend/libs/learning/src/errors/model-not-covered.exception.ts` | ModelNotCoveredException: (signal for general tips, not an error body) | US-CUS03-005 | none | new |
| ST-CUS03-005-IN-01 | `backend/tests/api/vehicle-model.api.spec.ts` | VehicleModelApiSpec: run | US-CUS03-005 | API-PRG-05 | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| VehicleModelController.list | 1 Guards run first. **2 SortFilterWhitelist.assertFilter and RequestLimitsPolicy.assertWithin refuse a page size above 100, a search above 50 characters or a filter that is not allowed (422).** 3 One call to VehicleModelCatalogue.list. 4 Answer through VehicleModelTransformer. | VehicleModelCatalogue.list, SortFilterWhitelist.assertFilter, RequestLimitsPolicy.assertWithin |
| VehicleModelCatalogue.resolve | 1 **Look the model up in the tenant's published list through VehicleModelSourcePort.find; an identifier not in the list is refused with ValidationFailedException (422) and nothing is saved.** 2 A customer with no model, or a model that is not covered, gets ModelNotCoveredException, which the lesson open turns into general tips (always available). | VehicleModelSourcePort.find, ValidationFailedException, StrictValidationPipe.transform |
| VehicleModelTransformer.toResponse | **Return model id, name, points, notes and the covered flag only; add no other personal field to the response or to a log line (LogMasker.mask).** | ResponseMapper.map, LogMasker.mask |

### Slice 6: Stage complete: what it means and opening the next stage (US-CUS03-006)

Story: Platform tells what a finished stage means and opens the next one. Type: BE. Size: High. Contracts owned: API-PRG-06. Screens: CUS-08. Layer and phase: back end, phase 1.

A stage is complete only when every counted tip is seen; skipped tips keep it open. Reward tiers (FR-033) and reports (FR-042) are later; the completion data is kept so that they can read it (TBD-CUS03-07).

| Sub-task | File | Class: methods | Story | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS03-006-BE-01 | `backend/apps/customer-api/src/controllers/programme/stage-completion.controller.ts` | StageCompletionController: getCompletion | US-CUS03-006 | API-PRG-06 | new |
| ST-CUS03-006-BE-02 | `backend/apps/customer-api/src/dtos/programme/stage-completion-response.dto.ts` | StageCompletionResponseDto: (dto: counts, three stage states, next step) | US-CUS03-006 | API-PRG-06 | new |
| ST-CUS03-006-BE-03 | `backend/apps/customer-api/src/transformer/stage-completion.transformer.ts` | StageCompletionTransformer: toResponse | US-CUS03-006 | API-PRG-06 | new |
| ST-CUS03-006-BE-04 | `backend/libs/learning/src/services/stage-completion.service.ts` | StageCompletionService: complete, summary | US-CUS03-006 | none | new |
| ST-CUS03-006-BE-05 | `backend/libs/learning/src/services/stage-summary-builder.service.ts` | StageSummaryBuilder: build | US-CUS03-006 | none | new |
| ST-CUS03-006-BE-06 | `backend/libs/learning/src/ports/assessment-result.port.ts` | AssessmentResultPort: resultFor | US-CUS03-006 | none | new |
| ST-CUS03-006-BE-07 | `backend/libs/learning/src/ports/assessment-result.fakes.ts` | InMemoryAssessmentResult: resultFor, seed | US-CUS03-006 | none | new |
| ST-CUS03-006-BE-08 | `backend/libs/learning/src/errors/stage-not-complete.exception.ts` | StageNotCompleteException: (409 standard error) | US-CUS03-006 | none | new |
| ST-CUS03-006-IN-01 | `backend/tests/api/stage-completion.api.spec.ts` | StageCompletionApiSpec: run | US-CUS03-006 | API-PRG-06 | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| StageCompletionController.getCompletion | 1 Guards run first; the stage id of the path is checked by StrictValidationPipe. 2 One call to StageCompletionService.summary (read) or complete (when the last tip was just seen, called by the save, not by this route). **3 The customer id comes from the session: another customer's progress or another tenant's stage returns nothing.** | StageCompletionService.summary, RouteGuard.canActivate, BaseModel.forTenant |
| StageCompletionService.complete | 1 Count the tips seen of the stage. **2 When the stage is not complete throw StageNotCompleteException (409): no completion is returned and no next stage is opened.** 3 **TransactionHelper.run: save the completion (stage_state done), open the next stage by StageUnlockPolicy and write the AuditWriter.record entry (who, what, when, result) in the same transaction; when any step fails nothing is saved and the standard error is returned.** 4 Return the summary through StageSummaryBuilder. | StageProgressService.statesFor, StageUnlockPolicy.openStages, StageStateRepository.upsert, TransactionHelper.run, AuditWriter.record, StatusTransitionPolicy.assertAllowed |
| StageSummaryBuilder.build | 1 Build the three stage states and the next step. 2 For the Assessment stage ask AssessmentResultPort.resultFor and return the result instead of the summary. **3 The customer's first name is returned only for the assistant message and masked in logs (LogMasker.mask).** | AssessmentResultPort.resultFor, LogMasker.mask |

Sequence of the stage completion (the last tip is saved, then the summary is read):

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
```

### Slice 7: Later-phase modules switched off in the first release (US-CUS03-007)

Story: Platform keeps later-phase modules switched off in the MVP and ready for later. Type: BE. Size: Low. Contracts owned: none. Screens: CUS-05. Layer and phase: back end, phase 1.

Assumed interface for the later phase (TBD-CUS03-08): a module record with kind, switch, clip address and answers; the reaction time is held in the browser only and sent nowhere. Hazard clips and reward tiers are later (TBD-CUS03-08, -09) and are not built.

| Sub-task | File | Class: methods | Story | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS03-007-BE-01 | `backend/libs/learning/src/policies/module-switch.policy.ts` | ModuleSwitchPolicy: isOn, filterOn | US-CUS03-007 | none | new |
| ST-CUS03-007-BE-02 | `backend/libs/learning/src/interfaces/later-module.interface.ts` | LaterModule: (interface: kind, switch, clip address, answers) {blue}assumed{/blue} | US-CUS03-007 | none | new |
| ST-CUS03-007-BE-03 | `backend/libs/learning/src/errors/module-switched-off.exception.ts` | ModuleSwitchedOffException: (404 standard error) | US-CUS03-007 | none | new |
| ST-CUS03-007-IN-01 | `backend/tests/api/module-switch.api.spec.ts` | ModuleSwitchApiSpec: run | US-CUS03-007 | API-PRG-01, API-PRG-03 | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| ModuleSwitchPolicy.filterOn | 1 Read the modules the tenant has switched on (ProgrammeSettingsPort.read); an unreadable switch is treated as off. 2 Keep and count only those; later-phase modules are left out. **3 Log only counts; no reaction time and no child data reach a log line (names added to SensitiveFieldList: reactionTime, childName).** 4 A request for a switched-off module raises ModuleSwitchedOffException (404). | ProgrammeSettingsPort.read, SensitiveFieldList, MaskedLogger.log |

### Slice 8: Home screen: the stages and the next step (US-CUS03-008)

Story: Customer sees the home screen with the stages and the next step. Type: FE. Size: High. Contracts owned: none. Screens: CUS-05. Layer and phase: front end, phase 1 (customer).

| Sub-task | File | Class: methods | Story | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS03-008-FE-01 | `frontend/src/app/(customer)/home/page.tsx` | HomeRoute: default | US-CUS03-008 | none | new |
| ST-CUS03-008-FE-02 | `frontend/src/features/programme/components/HomePage/HomePage.tsx` | HomePage: render | US-CUS03-008 | API-PRG-01, API-PRG-02, API-AUTH-10 | new |
| ST-CUS03-008-FE-03 | `frontend/src/features/programme/components/StageList/StageList.tsx` | StageList: render | US-CUS03-008 | API-PRG-01 | new |
| ST-CUS03-008-FE-04 | `frontend/src/features/programme/components/StageCard/StageCard.tsx` | StageCard: render | US-CUS03-008 | API-PRG-01 | new |
| ST-CUS03-008-FE-05 | `frontend/src/features/programme/components/StageRow/StageRow.tsx` | StageRow: render | US-CUS03-008 | none | new |
| ST-CUS03-008-FE-06 | `frontend/src/features/programme/components/NextStepAction/NextStepAction.tsx` | NextStepAction: render | US-CUS03-008 | none | new |
| ST-CUS03-008-FE-07 | `frontend/src/features/programme/components/OrderNote/OrderNote.tsx` | OrderNote: render | US-CUS03-008 | none | new |
| ST-CUS03-008-FE-08 | `frontend/src/features/programme/hooks/useProgramme.ts` | useProgramme: useProgramme | US-CUS03-008 | API-PRG-01 | new |
| ST-CUS03-008-FE-09 | `frontend/src/features/programme/hooks/useProgress.ts` | useProgress: useProgress | US-CUS03-008 | API-PRG-02 (client ProgressApi of EPIC-CUS-02) | new |
| ST-CUS03-008-FE-10 | `frontend/src/features/programme/hooks/programme.keys.ts` | programmeKeys: all, programme, progress, lesson | US-CUS03-008 | none | new |
| ST-CUS03-008-FE-11 | `frontend/src/features/programme/services/programme.service.ts` | ProgrammeClient: getProgramme | US-CUS03-008 | API-PRG-01 | new |
| ST-CUS03-008-FE-12 | `frontend/src/features/programme/types/programme.types.ts` | ProgrammeTypes: (types: Stage, Part, ProgressView) | US-CUS03-008 | none | new |
| ST-CUS03-008-FE-13 | `frontend/src/constants/addressMap.ts` | RoutesMap: (constant: home, learn lesson, learn complete) | US-CUS03-008 | none | extend |
| ST-CUS03-008-FE-14 | `frontend/resources/{en,hi}/programme-home.ts` | HomeText: (text, both languages) | US-CUS03-008 | none | new |
| ST-CUS03-008-IN-01 | `frontend/tests/ux/home.ux.spec.ts` | HomeUxSpec: run | US-CUS03-008 | none | new |

High-fidelity screens and states (page, state, what it shows and the component that draws it):

| HF page and state | What it shows | Component |
|---|---|---|
| HF-CUS-05 main | Header, greeting, assistant line, three stage cards (one open, two locked), note 'Stages open in order', Ask button, Continue button | CustomerHeader (cited), HomePage, GuideCardSlot (slice 12), StageList, StageCard, OrderNote, NextStepAction |
| HF-CUS-05 first visit | Welcome line, profile-ready alert, button 'Start' | HomePage with first-visit variant, StateMessage (cited) |
| HF-CUS-05 all stages done | Three finished stages, certificate and 'Take the quiz again' buttons | StageList (done cards), NextStepAction |
| HF-CUS-49 many stages | More than four stages: current stage, finished group, next rows | StageList fold (StageRow) |
| Hindi text | Same page in Hindi through the language switch | useText from `resources/hi` |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| HomePage.render | 1 useProgramme (API-PRG-01) and useProgress (API-PRG-02) load the stage list and the states. 2 Show the greeting through OutputEncoder.render so that markup in a name shows as plain text. 3 StageList draws one StageCard per stage; with more than four stages it folds finished stages (F22). 4 A locked card is not a link. 5 NextStepAction goes to the next lesson id taken from the server answer; the screen never builds an id. 6 A failed call shows the system message with a retry. | useProgramme, useProgress, StageList.render, NextStepAction.render, OutputEncoder.render |
| StageCard.render | **Draw state (done, open, locked) with a text label as well as colour; a locked card is not a link, and a stage id reached by a pasted link is refused by the server (StageUnlockPolicy) and the refusal is shown as this home screen with no tip content.** | RouteGuard.canActivate |

### Slice 9: Awareness tips, one at a time, with skip (US-CUS03-009)

**Changed on 28 Dec 2026 (DEF-CUS-004, S3): The bottom button bar does not stay on screen.** `app/globals.css` loses `overflow-x:hidden` on `html` and `body`; it stopped the button bar from sticking to the bottom of the window.

Story: Customer reads the Awareness tips one at a time and can skip. Type: FE. Size: High. Contracts owned: none. Screens: CUS-06. Layer and phase: front end, phase 1 (customer).

| Sub-task | File | Class: methods | Story | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS03-009-FE-01 | `frontend/src/app/(customer)/learn/[stage]/[lesson]/page.tsx` | LessonTipRoute: default | US-CUS03-009 | none | new |
| ST-CUS03-009-FE-02 | `frontend/src/features/programme/components/LessonTipPage/LessonTipPage.tsx` | LessonTipPage: render | US-CUS03-009 | API-PRG-03, API-PRG-04 | new |
| ST-CUS03-009-FE-03 | `frontend/src/features/programme/components/TipPicture/TipPicture.tsx` | TipPicture: render | US-CUS03-009 | none | new |
| ST-CUS03-009-FE-04 | `frontend/src/features/programme/components/TipProgressBar/TipProgressBar.tsx` | TipProgressBar: render | US-CUS03-009 | none | new |
| ST-CUS03-009-FE-05 | `frontend/src/features/programme/components/TipActions/TipActions.tsx` | TipActions: onContinue, onSkip | US-CUS03-009 | API-PRG-04 | new |
| ST-CUS03-009-FE-06 | `frontend/src/features/programme/components/SkippedTipsNotice/SkippedTipsNotice.tsx` | SkippedTipsNotice: render | US-CUS03-009 | none | new |
| ST-CUS03-009-FE-07 | `frontend/src/features/programme/hooks/useLesson.ts` | useLesson: useLesson | US-CUS03-009 | API-PRG-03 | new |
| ST-CUS03-009-FE-08 | `frontend/src/features/programme/hooks/useSaveTip.ts` | useSaveTip: useSaveTip | US-CUS03-009 | API-PRG-04 (client ProgressApi of EPIC-CUS-02) | new |
| ST-CUS03-009-FE-09 | `frontend/src/features/programme/services/lesson.service.ts` | LessonClient: getLesson | US-CUS03-009 | API-PRG-03 | new |
| ST-CUS03-009-FE-10 | `frontend/resources/{en,hi}/programme-lesson.ts` | LessonText: (text, both languages) | US-CUS03-009 | none | new |
| ST-CUS03-009-IN-01 | `frontend/tests/ux/lesson-tip.ux.spec.ts` | LessonTipUxSpec: run | US-CUS03-009 | none | new |

High-fidelity screens and states (page, state, what it shows and the component that draws it):

| HF page and state | What it shows | Component |
|---|---|---|
| HF-CUS-06 main | Back arrow, stage name, guide card line, segmented bar 'Tip 1 of 5', picture with 'AI-generated picture' label, heading and text, Continue and Skip | LessonTipPage, TipProgressBar, TipPicture, GuideCardSlot (slice 12), TipActions |
| HF-CUS-06 Hindi text | Same page in Hindi | useText from `resources/hi` |
| HF-CUS-06 picture slow to load | Skeleton picture and a note; the tip and the audio are ready | TipPicture (loading variant), StateMessage (cited) |
| HF-CUS-06 skipped tips offered again | Alert 'You skipped 2 tips: 2, 4', buttons 'Go back to skipped tips' and 'Not now' | SkippedTipsNotice |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| LessonTipRoute.default | **1 Read stage and lesson from the address; both ids come from the programme list. 2 When the server answers 403 or 404 for the lesson show the home screen with no tip text (the refusal is not explained).** | useLesson, RouteGuard.canActivate |
| LessonTipPage.render | 1 Show heading and text through OutputEncoder.render (text, never markup). 2 TipPicture shows the picture with its alternative text and the AI label from the content version. 3 TipProgressBar shows a text label for each colour. | OutputEncoder.render, TipPicture.render, TipProgressBar.render |
| TipActions.onContinue | **1 Disable the button after the first tap until the answer arrives; useSaveTip makes one Idempotency-Key for this action and reuses it on retry, so a double tap saves one tip and the screen moves one tip only.** 2 On network failure the save goes to OfflineAnswerQueue (cited). | useSaveTip, TipSaveClient.saveTip, OfflineAnswerQueue, IdempotencyInterceptor.intercept |

### Slice 10: Education tips: pick your bike and tap the points (US-CUS03-010)

Story: Customer reads the Education tips about their own bike and taps points on it. Type: FE. Size: High. Contracts owned: none. Screens: CUS-07. Layer and phase: front end, phase 1 (customer).

| Sub-task | File | Class: methods | Story | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS03-010-FE-01 | `frontend/src/features/programme/components/LessonTipPage/LessonTipPage.tsx` | LessonTipPage: showRefusal, hostPicker | US-CUS03-010 | API-PRG-03 | extend |
| ST-CUS03-010-FE-02 | `frontend/src/features/programme/components/VehiclePicker/VehiclePicker.tsx` | VehiclePicker: render, onPick | US-CUS03-010 | API-PRG-05 | new |
| ST-CUS03-010-FE-03 | `frontend/src/features/programme/components/HotspotPicture/HotspotPicture.tsx` | HotspotPicture: render, onPoint | US-CUS03-010 | none | new |
| ST-CUS03-010-FE-04 | `frontend/src/features/programme/components/PointNote/PointNote.tsx` | PointNote: render | US-CUS03-010 | none | new |
| ST-CUS03-010-FE-05 | `frontend/src/features/programme/components/GeneralTipsNotice/GeneralTipsNotice.tsx` | GeneralTipsNotice: render | US-CUS03-010 | none | new |
| ST-CUS03-010-FE-06 | `frontend/src/features/programme/hooks/useVehicleModels.ts` | useVehicleModels: useVehicleModels | US-CUS03-010 | API-PRG-05 | new |
| ST-CUS03-010-FE-07 | `frontend/src/features/programme/services/vehicle-model.service.ts` | VehicleModelClient: listModels | US-CUS03-010 | API-PRG-05 | new |
| ST-CUS03-010-FE-08 | `frontend/resources/{en,hi}/programme-vehicle.ts` | VehicleText: (text, both languages) | US-CUS03-010 | none | new |
| ST-CUS03-010-IN-01 | `frontend/tests/ux/education-tip.ux.spec.ts` | EducationTipUxSpec: run | US-CUS03-010 | none | new |

High-fidelity screens and states (page, state, what it shows and the component that draws it):

| HF page and state | What it shows | Component |
|---|---|---|
| HF-CUS-07 main | Picker 'Which vehicle do you ride?' (covered models first, 'Another model' last), picture with red points, point note, Continue and Skip | VehiclePicker, HotspotPicture, PointNote, TipActions |
| HF-CUS-07 model not covered, general tips | Message 'We do not have tips for your model yet', general tips, 'General tips' label | GeneralTipsNotice, HotspotPicture (generic picture) |
| HF-CUS-07 Hindi text | Same page in Hindi | useText from `resources/hi` |
| HF-CUS-07 point note open | A red point tapped by touch or key shows its note | HotspotPicture.onPoint, PointNote |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| VehiclePicker.onPick | **1 Send the chosen model id with the lesson read (API-PRG-03). 2 When the server refuses the id (422) keep the earlier choice, show the standard message and save nothing.** 3 The list comes from useVehicleModels; the screen never builds an id. | useVehicleModels, LessonClient.getLesson, StrictValidationPipe.transform |
| HotspotPicture.render | **Point notes and tip text are shown through OutputEncoder.render as text; a note that holds markup does not run.** Red points are buttons reachable by touch and by keyboard. | OutputEncoder.render |
| LessonTipPage.showRefusal | **A locked Education lesson reached by a link: the server refuses (StageUnlockPolicy) and the refusal is shown as the home screen; no tip is shown.** | RouteGuard.canActivate |

### Slice 11: Stage complete and the move to the next stage (US-CUS03-011)

Story: Customer sees the stage complete and moves to the next stage. Type: FE. Size: Medium. Contracts owned: none. Screens: CUS-08. Layer and phase: front end, phase 1 (customer).

| Sub-task | File | Class: methods | Story | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS03-011-FE-01 | `frontend/src/app/(customer)/learn/[stage]/complete/page.tsx` | StageCompleteRoute: default | US-CUS03-011 | none | new |
| ST-CUS03-011-FE-02 | `frontend/src/features/programme/components/StageCompletePage/StageCompletePage.tsx` | StageCompletePage: render | US-CUS03-011 | API-PRG-06 | new |
| ST-CUS03-011-FE-03 | `frontend/src/features/programme/components/StageSummaryRow/StageSummaryRow.tsx` | StageSummaryRow: render | US-CUS03-011 | none | new |
| ST-CUS03-011-FE-04 | `frontend/src/features/programme/components/CompletionMark/CompletionMark.tsx` | CompletionMark: render | US-CUS03-011 | none | new |
| ST-CUS03-011-FE-05 | `frontend/src/features/programme/hooks/useStageCompletion.ts` | useStageCompletion: useStageCompletion | US-CUS03-011 | API-PRG-06 | new |
| ST-CUS03-011-FE-06 | `frontend/src/features/programme/services/stage-completion.service.ts` | StageCompletionClient: getCompletion | US-CUS03-011 | API-PRG-06 | new |
| ST-CUS03-011-FE-07 | `frontend/resources/{en,hi}/programme-stage.ts` | StageText: (text, both languages) | US-CUS03-011 | none | new |
| ST-CUS03-011-IN-01 | `frontend/tests/ux/stage-complete.ux.spec.ts` | StageCompleteUxSpec: run | US-CUS03-011 | none | new |

High-fidelity screens and states (page, state, what it shows and the component that draws it):

| HF page and state | What it shows | Component |
|---|---|---|
| HF-CUS-08 Awareness | 'Stage 1 complete', guide message, 'You have seen all 5 of 5 tips', three stage rows (Done, Open now, Locked), buttons 'Next: Education' and 'Back to home' | StageCompletePage, CompletionMark, StageSummaryRow, GuideCardSlot (slice 12), NextStepAction |
| HF-CUS-08 Education | Same with Education done and Assessment open | StageCompletePage, StageSummaryRow |
| HF-CUS-08 Assessment | The result page takes over (no stage-complete screen) | StageCompletePage redirects to the result page of EPIC-CUS-06 (cited) |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| StageCompletePage.render | 1 useStageCompletion reads API-PRG-06 for the stage id of the route. 2 Show the count of tips seen only (skipped tips are not counted as seen). 3 **The customer's name appears only in the guide message passed to GuideCardSlot and is shown as text through OutputEncoder.render.** 4 A 409 (stage not complete) sends the customer to the home screen; a failed call shows the system message. | useStageCompletion, StageCompletionClient.getCompletion, OutputEncoder.render, GuideCardSlot.render |

### Slice 12: Slot for the assistant guide card (platform side only) (US-CUS03-012)

Story: Platform gives the assistant guide card its session, language and tip text. Type: INT. Size: Medium. Contracts owned: none. Screens: CUS-05, CUS-06, CUS-07, CUS-08. Layer and phase: front end adapter, phase 1 (customer).

The chat itself is not developed here; only the slot, what the platform passes and what it receives (the adapter). The text of the greeting messages is the chat's. Open: the first-name source is the session of EPIC-CUS-01 (TBD-CUS03-02).

| Sub-task | File | Class: methods | Story | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS03-012-FE-01 | `frontend/src/components/shared/GuideCardSlot/GuideCardSlot.tsx` | GuideCardSlot: render, hostCard, onCardEvent | US-CUS03-012 | none (platform adapter) | new |
| ST-CUS03-012-FE-02 | `frontend/src/lib/guide-card/guide-card-context.ts` | GuideCardContext: build | US-CUS03-012 | none | new |
| ST-CUS03-012-FE-03 | `frontend/src/store/guide-card.store.ts` | GuideCardStore: setSound, setExpanded | US-CUS03-012 | none | new |
| ST-CUS03-012-IN-01 | `frontend/stories/shared/GuideCardSlot.stories.tsx` | GuideCardSlotStories: (story: empty, hosted, expanded, muted) | US-CUS03-012 | none | new |
| ST-CUS03-012-IN-02 | `frontend/tests/ux/guide-card-slot.ux.spec.ts` | GuideCardSlotUxSpec: run | US-CUS03-012 | none | new |

High-fidelity screens and states (page, state, what it shows and the component that draws it):

| HF page and state | What it shows | Component |
|---|---|---|
| HF-CUS-05, 06, 07, 08 guide card line | The compact card with the assistant's face and message, sound switch, Expand and Ask | GuideCardSlot (slot only; the card itself is another code base) |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| GuideCardSlot.hostCard | 1 Build the slot data with GuideCardContext.build (session, language, first name, tip text). 2 Pass it to the chat card when it is loaded. 3 Receive the sound, expand and Ask events: act on sound and expand through GuideCardStore; the Ask event opens the window of EPIC-CUS-04. 4 When the card is not loaded leave the slot empty; the screen works without it. | GuideCardContext.build, GuideCardStore.setSound, GuideCardStore.setExpanded |
| GuideCardContext.build | Pass the first name as plain text; the card shows it as text. Subtitles are always on. | OutputEncoder.render |

## 7. Contract ownership

| Contract | Owner story | Use in this epic |
|---|---|---|
| API-PRG-01 GET /programme | US-CUS03-001 | ProgrammeController, ProgrammeDefinitionService (slice 1); used by US-CUS03-008. |
| API-PRG-03 GET /programme/lessons/{lessonId} | US-CUS03-003 | LessonController, LessonOpenService (slice 3); used by US-CUS03-009 and 010. |
| API-PRG-05 GET /programme/vehicle-models | US-CUS03-005 | VehicleModelController (slice 5); used by US-CUS03-010. |
| API-PRG-06 GET /programme/stages/{stageId}/completion | US-CUS03-006 | StageCompletionController (slice 6); used by US-CUS03-011. |
| API-PRG-02 GET /programme/progress | US-CUS02-004 (EPIC-CUS-02) | Used, not owned: `StageProgressService.statesFor` and `NextStepPicker.pick` give the progress service its stage states and next step through `StageStatePort` (slice 2); the screen client is `ProgressApi.read` of EPIC-CUS-02 (used in slice 8). |
| API-PRG-04 POST /programme/lessons/{lessonId}/progress | US-CUS02-005 (EPIC-CUS-02) | Used, not owned: `LessonProgressService.applyStep` (slice 4) holds the learning rules and `StageProgressService.refresh` refreshes the stage; the screen client is `ProgressApi.save` of EPIC-CUS-02 (used in slice 9). |
| API-AUTH-10 language save | US-CUS01-006 (EPIC-CUS-01) | Used by the home screen for the language switch. |
| API-ASM-01, API-ASM-06, API-CRT-01 | EPIC-CUS-06, EPIC-CUS-07 | Behind `AssessmentResultPort` and the certificate button; not built here. |

## 7a. Security controls (OWASP control table)

One row per control, grouped under A01 to A10; one row for each story and criterion. All 30 criteria of the stories are here. The security controls of the platform are not written again: the last column names the class of EPIC-PLT-01 that gives the control, and the class and sub-task of the row are the ones of this epic that call or configure it. Codes with no control in this epic are shown as N/A with the reason.

| Code | Control (plain words) | Story or contract | Class.method | Sub-task | Epic criterion | Reuse or new |
|---|---|---|---|---|---|---|
| A01 | The cached programme holds no customer state | US-CUS03-001 | ProgrammeTransformer.toResponse | ST-CUS03-001-BE-04 | AC-SEC-CUS-03-X-03 | Reuse ResponseMapper (LLD-EPIC-PLT-01) |
| A01 | Programme read refused without a valid session; refusal is logged | US-CUS03-001 | ProgrammeController.getProgramme | ST-CUS03-001-BE-01 | AC-SEC-CUS-05-01 | Reuse RouteGuard, SessionGuard (LLD-EPIC-PLT-01) |
| A01 | Tenant and customer come from the session, never from a request value | US-CUS03-001 | ProgrammeDefinitionService.read | ST-CUS03-001-BE-05 | AC-SEC-CUS-05-02 | Reuse TenantContext, BaseModel (LLD-EPIC-PLT-01) |
| A01 | A locked stage is refused on a direct call: the lock is a server rule | US-CUS03-002 | StageUnlockPolicy.assertOpen | ST-CUS03-002-BE-02 | AC-SEC-CUS-05-03 | New (epic-specific stage lock, thrown as AccessDeniedException of LLD-EPIC-PLT-01) |
| A01 | A locked stage reached by a link shows the home screen with no tip content | US-CUS03-008 | StageCard.render | ST-CUS03-008-FE-04 | AC-SEC-CUS-05-03 | Reuse RouteGuard (LLD-EPIC-PLT-01); the refusal itself is StageUnlockPolicy of slice 2 |
| A01 | A lesson of a stage that is not unlocked is refused with no tip content | US-CUS03-003 | LessonOpenService.open | ST-CUS03-003-BE-05 | AC-SEC-CUS-06-01 | New (epic-specific stage lock, StageUnlockPolicy of slice 2) |
| A01 | A lesson of a stage not unlocked shows the home screen with no tip text | US-CUS03-009 | LessonTipRoute.default | ST-CUS03-009-FE-01 | AC-SEC-CUS-06-01 | Reuse RouteGuard (LLD-EPIC-PLT-01); the refusal itself is StageUnlockPolicy of slice 2 |
| A01 | A lesson id of another tenant answers not found | US-CUS03-003 | LessonOpenService.open | ST-CUS03-003-BE-05 | AC-SEC-CUS-06-02 | Reuse TenantContext, BaseModel (LLD-EPIC-PLT-01) |
| A01 | A locked Education lesson is refused when requested directly | US-CUS03-003 | LessonOpenService.open | ST-CUS03-003-BE-05 | AC-SEC-CUS-07-05 | New (epic-specific stage lock, StageUnlockPolicy of slice 2) |
| A01 | A locked Education lesson reached by a link shows the home screen | US-CUS03-010 | LessonTipPage.showRefusal | ST-CUS03-010-FE-01 | AC-SEC-CUS-07-05 | Reuse RouteGuard (LLD-EPIC-PLT-01); the refusal itself is StageUnlockPolicy of slice 2 |
| A01 | Another customer's progress or another tenant's stage returns nothing | US-CUS03-006 | StageCompletionController.getCompletion | ST-CUS03-006-BE-01 | AC-SEC-CUS-08-02 | Reuse RouteGuard, BaseModel (LLD-EPIC-PLT-01) |
| A02 | No new personal data field is added; only stage, lesson state, model and language are kept | US-CUS03-003 | LessonContentReader.readForLanguage | ST-CUS03-003-BE-06 | AC-SEC-CUS-03-X-04 | Reuse SensitiveFieldList, MaskedLogger (LLD-EPIC-PLT-01) |
| A02 | No child data and no reaction time in any log | US-CUS03-003 | LessonOpenService.open | ST-CUS03-003-BE-05 | AC-SEC-CUS-03-X-05 | Reuse MaskedLogger, LogMasker (LLD-EPIC-PLT-01) |
| A02 | No child data and no reaction time reach a log | US-CUS03-007 | ModuleSwitchPolicy.filterOn | ST-CUS03-007-BE-01 | AC-SEC-CUS-03-X-05 | Reuse SensitiveFieldList, MaskedLogger (LLD-EPIC-PLT-01) |
| A02 | Stage state carries no personal field; browsers store nothing | US-CUS03-002 | StageProgressService.statesFor | ST-CUS03-002-BE-01 | AC-SEC-CUS-05-05 | Reuse NoStoreInterceptor (LLD-EPIC-PLT-01) |
| A02 | Only the model is returned or logged, no other personal field | US-CUS03-005 | VehicleModelTransformer.toResponse | ST-CUS03-005-BE-04 | AC-SEC-CUS-07-02 | Reuse ResponseMapper, LogMasker (LLD-EPIC-PLT-01) |
| A02 | The customer's name is returned only where the screen needs it and masked in logs | US-CUS03-006 | StageSummaryBuilder.build | ST-CUS03-006-BE-05 | AC-SEC-CUS-08-05 | Reuse LogMasker (LLD-EPIC-PLT-01) |
| A02 | The name appears only in the assistant message and is shown as text | US-CUS03-011 | StageCompletePage.render | ST-CUS03-011-FE-02 | AC-SEC-CUS-08-05 | Reuse OutputEncoder (LLD-EPIC-PLT-01) |
| A03 | The greeting name is shown as plain text | US-CUS03-008 | HomePage.render | ST-CUS03-008-FE-02 | AC-SEC-CUS-05-04 | Reuse OutputEncoder (LLD-EPIC-PLT-01) |
| A03 | A wrong state or a tip number outside the lesson is refused naming the field | US-CUS03-004 | TipStepPolicy.assertStep | ST-CUS03-004-BE-03 | AC-SEC-CUS-06-03 | Reuse StrictValidationPipe, ValidationFailedException (LLD-EPIC-PLT-01) |
| A03 | Tip heading and text are shown as text; script does not run | US-CUS03-009 | LessonTipPage.render | ST-CUS03-009-FE-02 | AC-SEC-CUS-06-04 | Reuse OutputEncoder (LLD-EPIC-PLT-01) |
| A03 | A model id not in the tenant's list is refused and nothing is saved | US-CUS03-005 | VehicleModelCatalogue.resolve | ST-CUS03-005-BE-05 | AC-SEC-CUS-07-01 | Reuse StrictValidationPipe, ValidationFailedException (LLD-EPIC-PLT-01) |
| A03 | A refused model id keeps the earlier choice and saves nothing | US-CUS03-010 | VehiclePicker.onPick | ST-CUS03-010-FE-02 | AC-SEC-CUS-07-01 | Reuse StrictValidationPipe (LLD-EPIC-PLT-01) |
| A03 | Point notes and tip text are shown as text; script does not run | US-CUS03-010 | HotspotPicture.render | ST-CUS03-010-FE-03 | AC-SEC-CUS-07-04 | Reuse OutputEncoder (LLD-EPIC-PLT-01) |
| A04 | Page size and sort limited to the contract's values | US-CUS03-001 | ProgrammeController.getProgramme | ST-CUS03-001-BE-01 | AC-SEC-CUS-03-X-01 | Reuse RequestLimitsPolicy (LLD-EPIC-PLT-01) |
| A04 | A failed lookup refuses; no stage is open by default | US-CUS03-001 | ProgrammeDefinitionService.read | ST-CUS03-001-BE-05 | AC-SEC-CUS-05-06 | Reuse FailClosedRunner (LLD-EPIC-PLT-01) |
| A04 | A failed setting or permission lookup refuses (fail closed) | US-CUS03-002 | StageUnlockPolicy.isOpen | ST-CUS03-002-BE-02 | AC-SEC-CUS-05-06 | Reuse FailClosedRunner (LLD-EPIC-PLT-01) |
| A04 | A repeated save has no second effect | US-CUS03-004 | LessonProgressService.applyStep | ST-CUS03-004-BE-01 | AC-SEC-CUS-06-05 | Reuse IdempotencyInterceptor (LLD-EPIC-PLT-01) |
| A04 | A double tap on Continue saves one tip and moves one tip | US-CUS03-009 | TipActions.onContinue | ST-CUS03-009-FE-05 | AC-SEC-CUS-06-05 | Reuse IdempotencyInterceptor (LLD-EPIC-PLT-01) |
| A04 | A seen tip cannot be changed to an invalid state | US-CUS03-004 | LessonProgressService.applyStep | ST-CUS03-004-BE-01 | AC-SEC-CUS-06-06 | Reuse StatusTransitionPolicy (LLD-EPIC-PLT-01) |
| A04 | Saves above the stated rate are limited | US-CUS03-004 | LearningLimits.saveRule | ST-CUS03-004-BE-07 | AC-SEC-CUS-06-08 | Reuse RateLimitGuard, SecurityConfig (LLD-EPIC-PLT-01) |
| A04 | A page size or filter that is not allowed is refused | US-CUS03-005 | VehicleModelController.list | ST-CUS03-005-BE-01 | AC-SEC-CUS-07-03 | Reuse SortFilterWhitelist, RequestLimitsPolicy (LLD-EPIC-PLT-01) |
| A04 | A stage not completed returns no completion and opens no next stage | US-CUS03-006 | StageCompletionService.complete | ST-CUS03-006-BE-04 | AC-SEC-CUS-08-01 | Reuse StatusTransitionPolicy (LLD-EPIC-PLT-01) |
| A04 | Completion and unlock are saved together or not at all | US-CUS03-006 | StageCompletionService.complete | ST-CUS03-006-BE-04 | AC-SEC-CUS-08-03 | Reuse TransactionHelper (LLD-EPIC-PLT-01) |
| A05 | Failure answers with the standard body, no stack or library name | US-CUS03-001 | ProgrammeController.getProgramme | ST-CUS03-001-BE-01 | AC-SEC-CUS-03-X-02 | Reuse StandardErrorFilter (LLD-EPIC-PLT-01) |
| A07 | An idle session ends and the next programme call is refused | US-CUS03-002 | StageProgressService.statesFor | ST-CUS03-002-BE-01 | AC-SEC-CUS-05-07 | Reuse SessionGuard, SessionEnd (LLD-EPIC-PLT-01) |
| A08 | A used-up address is not served; a changed file is refused | US-CUS03-003 | LessonMediaAddressResolver.resolve | ST-CUS03-003-BE-07 | AC-SEC-CUS-06-07 | Reuse ChecksumGuard, FileStore (LLD-EPIC-PLT-01) |
| A09 | A completed stage writes an audit entry with who, what, when and result | US-CUS03-006 | StageCompletionService.complete | ST-CUS03-006-BE-04 | AC-SEC-CUS-08-04 | Reuse AuditWriter (LLD-EPIC-PLT-01) |
| A06 | Libraries and their versions | none | N/A | none | none | Not applicable here: this epic adds no new third-party package; the dependency and version gates are those of EPIC-PLT-01 (slice 15 there) |
| A10 | Calls to other addresses made on a user's behalf | none | N/A | none | none | Not applicable here: no outside call is made by this epic; pictures and clips are fetched by the browser from short-lived signed addresses of the file service, and the outside calls of the assistant are in EPIC-CUS-04 |

The classes in the last column belong to the LLD of EPIC-PLT-01 (section 3 there, the table Platform security classes). The one control written here is the stage lock (`StageUnlockPolicy`, rows New); it is epic-specific because it has no meaning outside the learning stages and is not offered to the platform register. A criterion that appears in a back-end story and again in a front-end story has one row for each, because each story proves a different place (the server refuses; the screen shows the refusal).

## 8. Integration and Dependencies

### 8.1 What this epic needs from others

| Need | Status | Where used | How reached | Stand-in until it exists |
|---|---|---|---|---|
| Published stages, lessons, tips, pictures and their files | Confirmed epic, LLD exists (EPIC-CNT-01) | Slices 1, 3 | `StageReader`, `PublishedLessonReader`, `FileAddressService` behind `ProgrammeSourcePort`, `PublishedLessonSourcePort`, `MediaAddressPort` | `InMemoryProgrammeSource`, `InMemoryLessonSource`, `FakeMediaAddress` |
| Tenant stage and module settings (unlock order, modules on, models covered) | Confirmed, LLD exists (EPIC-TEN-01); admin screens TBD-CUS03-04, phase 2; phase 1 loads data | Slices 1, 2, 5, 7 | `ProgrammeSettingsPort` over `TenantSettingsReader` of EPIC-TEN-01 | `InMemoryProgrammeSettings` seeded with the three stages |
| Lesson progress rows and the save transaction | Confirmed epic, LLD exists (EPIC-CUS-02) | Slices 2, 3, 4, 6 | `StageStatePort` and `LessonReaderPort` are implemented here; `ProgressSaveService.save` calls `LessonProgressService.applyStep` | `InMemoryStageState`, `InMemoryLessonReader` of that LLD |
| Vehicle models, hotspots and notes | Confirmed epic, LLD written (LLD-EPIC-CNT-03, VehicleModelService.listPublished, ST-CNT03-007-BE-05); customer file with model is TBD-CUS03-05, phase 2 | Slice 5 | `VehicleModelSourcePort` over `VehicleModelService` | `InMemoryVehicleModelSource` with five models |
| Assessment result for the Assessment stage | LLD written (LLD-EPIC-CUS-06, ResultService.read, ST-CUS06-006-BE-03; result pages ST-CUS06-013-FE-02, ST-CUS06-014-FE-01); binding to `AssessmentResultPort` still open, TBD-CUS03-06 | Slice 6, 11 | `AssessmentResultPort`; page redirect | `InMemoryAssessmentResult` |
| Dealer and tenant reports of completion | TBD-Future, TBD-CUS03-07 | Slice 6 (data kept) | Later epics read `stage_state` | none; the data is only kept |
| Later-phase modules (hazard clips, reaction time) and reward tiers | TBD-Future, TBD-CUS03-08, -09 | Slice 7 | `ModuleSwitchPolicy`, `LaterModule` | Modules switched off |
| Chat component and its card | TBD-Future, TBD-CUS03-02 (separate code base; EPIC-CUS-04 and EPIC-CUS-05) | Slice 12 | `GuideCardSlot` passes data and receives events | Empty slot; the screen works |
| Customer frame, header, language switch, stylesheet port, system state cards, offline queue | Confirmed (LLD-EPIC-CUS-01: CustomerShell ST-CUS01-007-FE-15, CustomerHeader ST-CUS01-007-FE-16, LanguageSwitch ST-CUS01-007-FE-17; LLD-EPIC-CUS-02: StateMessage ST-CUS02-010-FE-02, OfflineAnswerQueue ST-CUS02-011-FE-01) | Slices 8 to 12 | Imported from the shell rows of LLD-EPIC-CUS-01 and from `components/shared/StateMessage` and `lib/offline` of LLD-EPIC-CUS-02 | A bare wrapper and a plain message box |
| Platform security classes | Confirmed, LLD-EPIC-PLT-01 | All slices | Section 7a names each | Stand-ins of that LLD |

### 8.2 What other epics need from this one

EPIC-CUS-02 needs `StageProgressService.statesFor`, `StageProgressService.refresh`, `NextStepPicker.pick` and `LessonProgressService.applyStep` to build the progress read (API-PRG-02) and the save (API-PRG-04). EPIC-CUS-04 uses `StageList` for its review page and `LessonContentReader.readForLanguage` for the transcript of the guide card. EPIC-CUS-06 may call `StageCompletionService.complete` when the assessment result is saved and sends the customer from the stage-complete screen to its result page. Reports (EPIC-DLR-01, EPIC-TEN-03) read `stage_state`. The class names and methods of section 3.4 are fixed once this LLD is accepted.

### 8.3 Risks

| Risk | Effect | Answer |
|---|---|---|
| The owner LLDs of CNT-01, CNT-03, CUS-02 and TEN-01 are written at the same time and may name their classes differently | The ports of this epic do not match | Ports and stand-ins keep this epic buildable; the owner confirms the method names at the first dependency check |
| The progress save of EPIC-CUS-02 writes the lesson row and this epic writes the tip row and refreshes the stage in the same transaction | Two epics change one transaction | Slice 4 fixes the call order: LaterWinsPolicy, applyStep, StageStatePort.refresh; the CUS-02 owner adds the applyStep call (P-10) |
| The contract has no `minutes` field for a stage (TBD-CUS03-01) | The home screen cannot show the time of a stage | The field is optional in the DTO; the screen shows it only when present |
| A stage list that grows beyond four stages | Home screen becomes long | StageList folds finished stages (F22); the review page of EPIC-CUS-04 shows 3 to 15 stages |
| The cached programme answer could leak a customer state if a field is added | Another customer's state is shown | ProgrammeTransformer maps only named fields; a contract test checks the shape (slice 1) |

## 9. Build order

By dependency, not by story number (sprint allocation comes at sprint planning).

| Step | What | Slices | Needs |
|---|---|---|---|
| 1 | Ports, stand-ins, stage_state migration and model, repository | 1, 2 | EPIC-PLT-01 database and common classes |
| 2 | Programme definition read and ETag | 1 | step 1, `ProgrammeSettingsPort` |
| 3 | Stage state, unlock policy, next step | 2, 7 | step 1, `TipStateRepository` of slice 4 |
| 4 | Learning rules of the tip save | 4 | step 3; save of EPIC-CUS-02 |
| 5 | Lesson read, language and media addresses | 3 | steps 2, 3; EPIC-CNT-01 ports |
| 6 | Vehicle models | 5 | step 1; EPIC-CNT-03 port |
| 7 | Stage completion and audit | 6 | steps 3, 4 |
| 8 | Home screen and its clients | 8 | steps 2, 3; customer shell |
| 9 | Tip screens (Awareness, Education) | 9, 10 | steps 4, 5, 6 |
| 10 | Stage complete screen and the guide card slot | 11, 12 | step 7 |

## 10. Test plan summary

Counted from the stories: 12 stories, 173 acceptance criteria, of which 30 different ones are security criteria (AC-SEC). The security tests (S) come one per control row of section 7a (38).

| Type | Tool | Count | Where the result goes |
|---|---|---|---|
| Unit (J) | Vitest, `*.spec.ts` beside the class (back end) and `*.test.tsx` beside the component (front end) | 78 files (one per class with logic) | test results folder of the module |
| API (P) | Vitest with supertest, `backend/tests/api` | 24 (one per contract operation and one per documented error code) | same |
| Contract (C) | contract test against the files in `docs/openapi` | 4 (one per owned contract) | same |
| Security (S) | tests of section 7a, `backend/tests/rbac`, `backend/tests/tenancy`, header and text-display tests | 38 (one per control row) | same |
| End-to-end (E) | Playwright, `frontend/tests/e2e` | 5 journeys: first visit to home and first tip; Awareness with a skipped tip and the return to it; Education with a model not covered; stage complete and move to the next stage; locked stage reached by link | same |
| UX | Playwright and axe, `frontend/tests/ux`, one per HF screen and state | 13: HF-CUS-05 main; HF-CUS-05 first visit; HF-CUS-05 all stages done; HF-CUS-06 main; HF-CUS-06 Hindi; HF-CUS-06 picture slow; HF-CUS-06 skipped tips again; HF-CUS-07 main; HF-CUS-07 model not covered; HF-CUS-07 Hindi; HF-CUS-08 Awareness; HF-CUS-08 Education; HF-CUS-08 Assessment | same |
| Workflow (WF-) and integration (IT-) journeys | the owning epics | WF-05 to WF-08 (home, Awareness tip, Education tip, stage complete) and IT journeys with sign-in (EPIC-CUS-01), progress (EPIC-CUS-02) and the assessment (EPIC-CUS-06); counted by those epics | - |

{blue}The dedicated OWASP (O), negative-case (N) and performance (F) suites are listed here by name once their skills exist: O: one per security criterion; N: one per refusal row of the steps tables; F: programme read and tip save rate{/blue}

## 11. Open points

{blue}Each point has a suggested answer; none is confirmed.{/blue}

| # | Point | Suggested answer |
|---|---|---|
| P-1 | Stage `minutes` field missing from the contract (TBD-CUS03-01) | Add an optional field to API-PRG-01 with the contract owner; show it only when present |
| P-2 | Who gives the programme and lesson reads: `StageReader`, `PublishedLessonReader`, `FileAddressService` (EPIC-CNT-01), `VehicleModelService` (EPIC-CNT-03), `TenantSettingsReader` (EPIC-TEN-01), `ProgressRepository` (EPIC-CUS-02) | Ports of this LLD with stand-ins; the owner LLDs confirm method names; no class is written twice |
| P-3 | Stage lock as a record-level control: epic-specific, not added to the platform register | Accept; it is built on `AccessDeniedException` of EPIC-PLT-01 |
| P-4 | `LessonContentReader` sits in `libs/content` but the unlock check sits in `libs/learning`; `LessonOpenService` in `customer-api` joins them | Accept (layer rule B3, content must not import learning) |
| P-5 | Where the customer's chosen vehicle model is kept between visits (TBD-CUS03-03, TBD-CUS03-11) | {blue}Keep it in the session state of the browser and send it with each lesson read; the tenant's customer file (phase 2) supplies it later{/blue} |
| P-6 | Owner of the customer frame, header, language switch and stylesheet port | LLD-EPIC-CUS-01 (exists); this epic only cites it |
| P-7 | Folder of the customer text and the UX tests: the structure document says `src/resources` and `tests/ux`; the scaffold has `resources` and `tests/accessibility` | {blue}Follow the scaffold for text; keep `tests/ux` and rename the empty scaffold folder at project set-up{/blue} |
| P-8 | Unlock default: Awareness, Education, Assessment in order; tenant may reorder | Keep as data; no stage name in code |
| P-10 | `ProgressSaveService.save` of EPIC-CUS-02 must call `LessonProgressService.applyStep` before `StageStatePort.refresh`, and `LessonReaderPort.find` is implemented here by `ContentLessonReader` | {blue}Ask the CUS-02 owner to add the call; the tip rules are written once, here{/blue} |
| P-9 | Save rate: 30 a minute per customer | {blue}Suggested; read from `SecurityConfig` through `LearningLimits`{/blue} |

## 12. Version history

| Version | Date | Change |
|---|---|---|
| 0.1 | 30 Dec 2026 | First draft (pass 1) |
| 0.1 rev. S17.5 | 28 Dec 2026 | Defect fixes accepted by the owner: DEF-CUS-004 (see the notes "Changed on 28 Dec 2026") |
| 0.1 rev. S18 | 28 Dec 2026 | Added the "Coming soon" placeholder for parts a later release builds (see "Changed on 28 Dec 2026 (S18)") |
| 0.1 rev. S20.1 | 29 Dec 2026 | Section 3a "Libraries from the HLD" and database items added |
| 0.1 rev. S20.7 | 30 Dec 2026 | DEF-CUS-036, DEF-CUS-045, DEF-CUS-046 (see the note above section 4) |

**Changed on 28 Dec 2026 (DEF-CUS-028, S4): Mock-up 07 lacked the sound button that mock-up 06 and the screen have.** HF-CUS-07 shows the sound button.

**Changed on 28 Dec 2026 (DEF-CUS-029, S4): Comparison test data repeated the bike model in the picture caption.** The picture text of the test data no longer names the model.

**Changed on 28 Dec 2026 (S18): "Coming soon" placeholder.** The stage-complete screen leads to the quiz, which a later release builds. No button may lead to a missing page. Register of placeholders: `docs/modules/CUS/HF-MAP.md`. The name in the guide message is encoded by GuideCardSlot, which the page passes it to.

| File | Class: method | What it does |
|---|---|---|
| `frontend/src/components/shared/ComingSoon/ComingSoon.tsx` | ComingSoon: render | Show the name of the part only when it is in the known list (`quiz`), never the text of the address; say it is coming; one button leads to the home screen. |
| `frontend/src/app/(customer)/coming-soon/page.tsx` | ComingSoonRoute: default | Read `feature` from the address and draw ComingSoon inside the customer frame, with the back arrow to home. |
| `frontend/src/app/(customer)/assessment/page.tsx` | AssessmentRoute: default | Until the quiz screens are built, the quiz address redirects to the placeholder with `feature=quiz`. |
