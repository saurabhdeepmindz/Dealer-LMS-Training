# LLD · EPIC-CUS-06 Assessment: quiz, hazard check, scoring and awareness check

**Version 0.1** · 27 Dec 2026 · Draft for review · Pass 1 (design only; pseudo-code comes after acceptance)  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose, scope, status

This is the Low-Level Design of **EPIC-CUS-06**. It designs the quiz of the Assessment stage: the introduction, the draw of questions, saving each answer, the review and submit, the scoring on the server, the result with the lessons to look at again, and the tenant's quiz settings. It also holds the two later-phase features that have no screen yet (hazard check and awareness check) behind ports. This epic **owns the six assessment operations** (API-ASM-01 to 06); the certificate epic (EPIC-CUS-07) is called from the submit step through a port.

| Item | Value |
|---|---|
| Stories | 15 (US-CUS06-001 to 015): 9 Backend, 5 Frontend, 1 Integration; stories 008, 009 and 015 are later phase and have no screen |
| Epic criteria | {blue}34 distinct security criteria (AC-SEC-CUS-...) in section 7a; all A01 to A10 present (3 N/A with reasons){/blue} |
| Contracts | Owns API-ASM-01 to API-ASM-06 (stories 001 to 006). Uses API-AUTH-03 (session), API-AUTH-10 (language), API-PRG-06 (stage completion, EPIC-CUS-03), the certificate issue of US-CUS07-001 |
| Screens | CUS-11 to CUS-15 (introduction, question, review, result passed, result not passed), 14 screen states in the stories |
| Sources read | The epic and its stories; the HF pages CUS-11 to CUS-15; the project structure v0.6 (module M005); the back-end and front-end scaffold; HLD v3 (W8 quiz workflow); the customer contract file; LLD-EPIC-PLT-01 (reuse register) |
| Status | Draft v0.1 for review |

**Documents that do not exist yet.** There is **no coding and documentation standard** and **no foundation data model** in this project (those pipeline steps were deferred). So: (1) the limits of this LLD are taken from the skill, **250 lines per class and 30 lines per method**; (2) the trace tags and class block rules are those of the skill; (3) the data this epic needs is listed in the short table of section 5, marked {blue}Suggested - to confirm{/blue}, and moves into the foundation data model when that step is done.

**Paths.** Back-end paths start at `source-code/backend`, front-end paths at `source-code/frontend`, and `docs/` at the repository root. Admin screens are phase 2; back-end slices are phase 1. The platform security classes are those of the reuse register of LLD-EPIC-PLT-01; this LLD names them and does not redesign them.

## 2. Approach in plain words

- **The server decides.** The score, the pass mark, the tries rule and the status are worked out and stored on the server only (FR-029.1). The device shows what the server says. The answer key (the right option) never leaves the server: it is read only by `ScoringService` through `QuestionReaderPort.keysFor`.
- **Slice 7 is the thin shared foundation.** Tables, models, repositories, the settings reader, the pass mark and tries rules, the status table and the ports sit in slice 7 (story 007: the tenant's quiz settings applied to every attempt). Slices 1 to 6 are the six operations on top of it. Build slice 7 first.
- **One owner per contract.** Each of API-ASM-01 to 06 has one owner story and one controller method; `AssessmentController` is one file that each story extends.
- **Submit is one transaction.** Lock the attempt row, score, store the result and lessons, issue the certificate through `CertificateIssuerPort` (implemented by the certificate epic) and write the audit entry together, or none of them (AC-SEC-CUS-13-06).
- **Later phase behind ports.** Hazard check (008), awareness check (009) and the 30-day message (015) have no screen and no operation in the contract (TBD-Future). Each is one class behind a port with a stand-in; none blocks the quiz.
- **Reuse first.** Security controls come from the platform register of LLD-EPIC-PLT-01 (guards, pipe, idempotency, transaction helper, audit, error body, headers, outside-call client, signer). Only what is specific to this epic is written here.
- **Thin controllers, small classes.** A controller has a route, a guard, a DTO and one service call (B4); a class stays within 250 lines and a method within 30.
- **One owner per class.** A class that another epic owns is cited with its LLD, and a stand-in port is kept as a test double (section 3.4, section 8). Nothing blocks.
- **Wording.** This is the secure coding baseline; nothing here claims a standard or certificate. The tenant is written "the tenant"; stage names are Awareness, Education and Assessment.

## 3. Reuse and change register

### 3.1 What exists in the source today

| Item | What is there | Action | Why |
|---|---|---|---|
| backend/libs/assessment | `src/index.ts` and `src/module.ts` only (empty export and empty module); listed in `structure.config.json` in the domain layer | Keep, extend | Home of every class of this epic except the controller, DTOs and transformers |
| backend/apps/customer-api | `main.ts`, `module.ts` (empty) and folders `controllers dtos guards interceptors services transformer` with `.gitkeep` | Keep, extend | Controller in `controllers/assessment/` (B15), DTOs in `dtos/assessment/`, transformers in `transformer/assessment/`; delete the `.gitkeep` of a folder when its first file arrives (G5) |
| backend/apps/background-worker | `main.ts`, `module.ts`, `services/.gitkeep` | Keep, extend | Only the later-phase awareness message (slice 15): `processors/awareness-message.processor.ts` |
| backend/apps/voice-gateway | Planned app, empty | Keep, not touched | Not used by this epic |
| backend/config/ | `.gitkeep` only; the PLT-01 epic adds `security.ts`, `env.ts`, `public-routes.ts` | Extend | New `assessment.ts` with the platform defaults of the quiz (B12) |
| backend/migrations/, tests/api, tests/rbac, tests/tenancy | `.gitkeep` only | Extend | Three migrations (later phase tables are listed as a suggestion, not built in phase 1), the API tests and the entries of the route inventory, direct-call matrix and tenancy probe of LLD-EPIC-PLT-01 |
| backend/libs/infrastructure | Empty module; the PLT-01 epic adds `FileStoragePort`, `ChecksumGuard`, `CachePort`, `KeyServicePort` | Extend | New port `FileAddressPort` (section 3.6) |
| frontend/src/features/assessment | Folders `components hooks schemas services types` with `.gitkeep` and `index.ts` (empty export); no `store` folder yet | Keep, extend | Five screens (F6 anatomy); a `store/` folder is added for the quiz position (F9) |
| frontend/src/app | `layout.tsx`, `page.tsx`, `favicon.ico`, `globals.css`; no route group yet | Extend | Route files under `(customer)` (F16); each is a thin wrapper (F1) |
| frontend/src/constants/addressMap.ts | Exists (`ROUTES`) | Extend | Five quiz addresses (F18); {blue}Suggested - to confirm: the menu group name `quiz`{/blue} |
| frontend/src/components/layout, shared; src/lib; resources | Empty folders | Keep, not owned here | The customer frame, language switch, assistant card and `lib/api-client.ts` come from other epics (section 3.4); text goes to `resources/<language>/assessment.ts` (F20) |

### 3.2 Platform and domain

Everything in `libs/assessment` is **domain** code of the customer journey. The only platform-style additions are the port `FileAddressPort` (libs/infrastructure) and the line added to the sensitive-field list of `libs/common` (section 3.6); both are small and are requests to the platform owner. The tenant's quiz values are tenant settings (rule T4): they are read, never written, here; the screens that change them are phase 2 (TBD-CUS06-02).

### 3.3 Story hint and class name

The stories name classes in their hints. Where this LLD uses another name, folder or owner, the table says why. Nothing else changes.

| Story hint | Class in this LLD | Reason |
|---|---|---|
| AttemptService (summary, so far, save, submit) | AttemptSummaryService (001), AttemptService (003, 004), SubmitAttemptService (005) | One class per job so that none passes 250 lines |
| ScoringService (also reads the result) | ScoringService (score) and ResultService (read) | Scoring writes; the result read is a separate small class |
| QuizAttempt and QuizAnswer repositories | QuizAttemptRepository, QuizAnswerRepository, QuizAttemptLessonRepository | One repository folder per entity (B5); lessons to revisit are stored per attempt |
| QuizNotAvailableException and NotEnoughQuestionsException | NotEnoughQuestionsException | Same case named twice in the stories (409 NOT_ENOUGH_QUESTIONS); one exception per file (B7) |
| SessionInvalidException, RateLimitedException | SessionGuard refusal and RateLimitedException of LLD-EPIC-PLT-01 | Platform classes; nothing new here |
| ScoringFailedException | ActionFailedException of LLD-EPIC-PLT-01 | The transaction helper already raises it; the standard error body hides the detail |
| AssessmentSettingsReader (libs/assessment, libs/tenants) | AssessmentSettingsReader in libs/assessment, reading through `TenantSettingsReader` of the tenants library | Rule T4: one reader of tenant values; this class only types the quiz part |
| AssessmentIntro, QuizQuestion, QuizReview, ResultPassed, ResultNotPassed (frontend) | AssessmentIntroPage, QuizQuestionPage, ReviewPage, ResultPassedPage, ResultNotPassedPage | A whole screen is `<Thing>Page` (F3), as in the project structure module M005 |
| AssessmentApiClient (frontend) | `assessment.service.ts` (`assessmentService`) | F8: a service calls the shared api client; a component never imports the HTTP client |
| HazardScoringService, AwarenessCheckService (names suggested) | Same names, libs/assessment | Names kept; both marked TBD-Future |
| AwarenessMessageJob (apps/background-worker) | AwarenessMessageProcessor | A runner of jobs is a `.processor.ts` in `processors/` (B9, B11) |

### 3.4 Classes cited from other epics

A class owned by another epic is not designed here. Every owner LLD in this table is written; a stand-in port is a test double only.

| Class | Owner LLD | Status | How this epic uses it | Stand-in until it exists |
|---|---|---|---|---|
| TenantSettingsReader (tenant quiz settings: questions, pass mark, tries, vehicle types) | LLD-EPIC-TEN-01 (written; API-SET-03/04 owner) | Written | Read by `AssessmentSettingsReader.read` (slice 7) | `InMemoryTenantSettings` seeded with 10 questions, 70 percent, no limit |
| Question bank reader (published questions and their right options) | LLD-EPIC-CNT-02 (written; `PublishedQuestionReader`: count, drawable, byVersions, keysFor in `libs/content`, ST-CNT02-003-BE-06) | Written | `PublishedQuestionAdapter` of slice 5 binds `QuestionReaderPort` to it (slices 2, 5) | `InMemoryQuestionReader` in `AssessmentPortStandIns` |
| Stage completion (API-PRG-06) | LLD-EPIC-CUS-03 (written; `StageUnlockPolicy.openStages`, ST-CUS03-002-BE-02, and `StageCompletionService`, ST-CUS03-006-BE-04; no class there is named as the binding of `StageCompletionReaderPort`, conflict listed in the alignment report) | Written | Implements `StageCompletionReaderPort` (slice 5) | `AssessmentPortStandIns.stageCompletion` answers all stages complete or open, set by the test |
| Lesson titles | LLD-EPIC-CNT-01 (written; `LessonVersionStore.titlesFor`, ST-CNT01-003-BE-02, over `LessonVersionRepository.titlesFor`, ST-CNT01-002-BE-05); no class names the binding of `LessonTitleReaderPort` | Written | Implements `LessonTitleReaderPort` (slices 5, 6) | `AssessmentPortStandIns.lessonTitles` |
| CertificateIssueService (certificate issue, US-CUS07-001) | LLD-EPIC-CUS-07 (written; `CertificateIssueService.issueIfEligible`, ST-CUS07-001-BE-13) | Written | Implements `CertificateIssuerPort` (slice 5) | `AssessmentPortStandIns.certificateIssuer` (returns no certificate) |
| File address and file delivery (API-FIL-02/03) | LLD-EPIC-CNT-01 (written; `FileAddressService`, ST-CNT01-005-BE-02, and `SignedFileAddressAdapter`, ST-CNT01-005-BE-11) | Written | Implements `FileAddressPort` for question pictures (slice 3) | `AssessmentPortStandIns.fileAddress` returns a fixed local address |
| ConsentReaderPort (messages choice, US-CUS01-002) | LLD-EPIC-CUS-01 (written; `ConsentService.isGiven`, ST-CUS01-002-BE-06) | Written | Read by `AwarenessMessageProcessor` (slice 15) | Stand-in that answers no consent |
| TextMessagePort (isConfigured, send: the tenant's text channel, FR-052; the story hint says MessageConnectorPort) | LLD-EPIC-CUS-01 (ST-CUS01-011-BE-02), implemented by `ConnectorTextMessage` of LLD-EPIC-INT-02 (ST-INT02-006-BE-08); WhatsApp is not available in the MVP (`ConnectorRegistry`, ST-INT02-001-BE-05) | Written | Called by `AwarenessMessageProcessor` through `OutsideCallClient` | Stand-in that raises ConnectorNotConfiguredException (ST-CUS01-011-BE-05) |
| Customer frame `CustomerShell` (ST-CUS01-007-FE-15), `CustomerHeader` (FE-16), `LanguageSwitch` (FE-17), `lib/api-client.ts` (FE-12), `useText` (FE-11), `TenantProvider` (FE-14): LLD-EPIC-CUS-01 slice 7; the signed-out layout and idle notice: LLD-EPIC-CUS-02 (`CustomerLayout`, ST-CUS02-008-FE-01); assistant card `AssistantCard` (ST-CUS04-009-FE-02) and Ask button `AskButton` (ST-CUS04-008-FE-01): LLD-EPIC-CUS-04 | Written | Used by the five screens (section 6.0) | Plain stand-ins in the screen tests |
| StatusTransitionPolicy, IdempotencyInterceptor, TransactionHelper, AuditWriter and others | LLD-EPIC-PLT-01 | Written | Section 3.5 | None needed |

### 3.5 Platform security classes used (from LLD-EPIC-PLT-01)

| Platform class | How this epic uses it |
|---|---|
| RouteGuard | Global guard; routes carry `@RequirePermission('assessment.take')` |
| RequirePermission | On every method of `AssessmentController` |
| SessionGuard | Refuses a call without a valid session and writes the refusal |
| BaseModel | The three models extend it; every read goes through `forTenant` |
| TenantContext | `requireTenant` gives the tenant to the repositories |
| TenantPolicyBuilder | Called in each migration that adds a tenant-owned table |
| StrictValidationPipe | Checks `SaveAnswerDto` and `SubmitAnswersDto`: unknown field refused, option only 1, 2, 3 or null |
| IdempotencyInterceptor | On API-ASM-02, 04 and 05 |
| RateLimitGuard | Rule on API-ASM-02 and on the other routes |
| StatusTransitionPolicy | `assertAllowed(AttemptTransitions.table, from, to)` before each status change |
| TransactionHelper | Wraps start (close old attempt, store new) and submit |
| AuditWriter | `record` in start and submit, in the same transaction |
| ResponseMapper | Every transformer calls `map(entity, shape)` so only named fields leave |
| NoStoreInterceptor | On the result route |
| StandardErrorFilter | Standard failure body for every error; no stack, query or path |
| SecureRandom | The only source of random numbers in the draw |
| LogMasker | Masks the answer key if it is ever logged |
| SensitiveFieldList | Gets the names `correctOption` and `answerKey` |
| OutputEncoder | Front-end: question text and option text shown as text |
| DownloadPermissionGuard | On the question picture route of the file services |
| OutsideCallClient | Later phase: the awareness message call |
| TenancyProbe | Entries for attempts, answers and results |
| RbacMatrix | Entries for the six routes |
| RouteInventory | Keeps the six routes on the guarded list |

### 3.6 Platform class missing (requests to the owner)

| Request | Why | Suggested place |
|---|---|---|
| `FileAddressPort` (libs/infrastructure): a time-limited address for a stored file, bound to one customer | The PLT-01 register has `FileStore` and `HmacSigner` but no class that makes or checks a signed address; question pictures (this epic), the certificate PDF (EPIC-CUS-07) and answer videos (EPIC-CUS-04) all need one | Port in `libs/infrastructure/src/ports/file-address.port.ts` with methods `addressFor(fileRef, customerId, seconds)` and `verify(address, customerId)`; implementation by the files epic (EPIC-CNT-01) on top of `HmacSigner` and `KeyServicePort` |
| Add `correctOption` and `answerKey` to `SensitiveFieldList` (libs/common) | Criterion AC-SEC-CUS-06-X-04: the answer key never appears in a log line | One line in the existing constant; no new class |

### 3.7 Classes of this epic that other epics use (register)

Names, folders and methods are stable. Columns: class, folder, methods, how another epic uses it, sub-task.

| Class | Folder | Methods | How another epic uses it | Sub-task |
|---|---|---|---|---|
| AttemptSummaryService | `backend/libs/assessment/src/services/` | summarise | Other epics read the quiz status of a customer (for example the certificate screen) through summarise. | ST-CUS06-001-BE-03 |
| QuizDrawService | `backend/libs/assessment/src/services/` | start | Not called by another epic. | ST-CUS06-002-BE-02 |
| AttemptService | `backend/libs/assessment/src/services/` | getForCustomer | Not called by another epic. | ST-CUS06-003-BE-03 |
| QuestionPictureLinker | `backend/libs/assessment/src/services/` | addressFor | None. | ST-CUS06-003-BE-04 |
| FileAddressPort | `backend/libs/infrastructure/src/ports/` | addressFor, verify | Time-limited address of a stored file for one customer; used for pictures, the certificate PDF and answer videos. | ST-CUS06-003-BE-05 |
| SubmitAttemptService | `backend/libs/assessment/src/services/` | submit | Not called by another epic. | ST-CUS06-005-BE-03 |
| ScoringService | `backend/libs/assessment/src/services/` | score | None; the certificate and reports read the stored result, they do not score. | ST-CUS06-005-BE-04 |
| QuestionReaderPort | `backend/libs/assessment/src/ports/` | count, drawable, byVersions, keysFor | Bound by PublishedQuestionAdapter over PublishedQuestionReader of EPIC-CNT-02; only ScoringService calls keysFor. | ST-CUS06-005-BE-06 |
| PublishedQuestionAdapter | `backend/libs/assessment/src/adapters/` | count, drawable, byVersions, keysFor | Implements QuestionReaderPort and AwarenessQuestionReaderPort over PublishedQuestionReader of EPIC-CNT-02 (rule B3: the assessment library may import content); only ScoringService calls keysFor. | ST-CUS06-005-BE-07 |
| StageCompletionReaderPort | `backend/libs/assessment/src/ports/` | openStages | Implemented by the programme epic (API-PRG-06); the certificate epic reads it too. | ST-CUS06-005-BE-08 |
| CertificateIssuerPort | `backend/libs/assessment/src/ports/` | issueIfEligible, currentFor | Implemented by CertificateIssueService of the certificate epic; called inside the submit transaction. | ST-CUS06-005-BE-10 |
| AssessmentSettingsReader | `backend/libs/assessment/src/services/` | read | Other epics read quiz settings through the tenant settings reader, not this class. | ST-CUS06-007-BE-13 |
| HazardScoringService | `backend/libs/assessment/src/services/` | scoreTap, scoreClip, total | Called by the later hazard check route. | ST-CUS06-008-BE-01 |
| AwarenessCheckService | `backend/libs/assessment/src/services/` | dueMoment, questions, record, figures | The reports epic reads figures per dealer and against control dealers. | ST-CUS06-009-BE-01 |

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
| Forms | `react-hook-form`, `zod` | Form state and its schema |
| Look | `tailwindcss` 4 with design tokens | Screens built from the tokens |

**Database items.** Tables of section 5: `quiz_attempt`, `quiz_answer`, `quiz_attempt_lesson`. For each table this epic owns: a Knex migration with a timestamp name (up and down), a row-level policy through `TenantPolicyBuilder` when the table holds tenant data, an ObjectionJS model, a repository on Knex behind its contract, wiring at run time, and an integration test on PostgreSQL run as the application role (not superuser, not table owner).

## 4. Architecture

### 4.1 Back-end layers and classes

```mermaid
flowchart TB
  subgraph APP["apps/customer-api"]
    CTL["AssessmentController: getSummary, startAttempt, getAttempt, saveAnswer, submitAttempt, getResult"]
    TRF["Transformers: AttemptSummaryTransformer, AttemptTransformer, AnswerTransformer, ResultTransformer"]
    DTO["DTOs: AttemptParamsDto, SaveAnswerDto, SubmitAnswersDto"]
  end
  subgraph WRK["apps/background-worker (later phase)"]
    AMP["AwarenessMessageProcessor"]
  end
  subgraph CORE["libs/core and libs/security (LLD-EPIC-PLT-01)"]
    PLT["RouteGuard, SessionGuard, StrictValidationPipe, IdempotencyInterceptor, RateLimitGuard, StatusTransitionPolicy, StandardErrorFilter"]
  end
  subgraph ASM["libs/assessment (domain)"]
    SVC["AttemptSummaryService, QuizDrawService, QuestionPicker, AttemptService, SubmitAttemptService, ScoringService, ResultService, LessonRevisitBuilder, QuestionPictureLinker"]
    POL["PassMarkPolicy, RetryPolicy, AttemptTransitions, AssessmentSettingsReader"]
    REP["QuizAttemptRepository, QuizAnswerRepository, QuizAttemptLessonRepository"]
    LATER["HazardScoringService, AwarenessCheckService (TBD-Future)"]
    PRT["Ports: QuestionReaderPort, StageCompletionReaderPort, LessonTitleReaderPort, CertificateIssuerPort"]
  end
  subgraph OTHER["other epics (stand-ins until built)"]
    CNT["libs/content question bank"]
    LRN["libs/learning stages and lessons"]
    CRT["libs/certificates CertificateIssueService"]
    TEN["libs/tenants TenantSettingsReader"]
  end
  subgraph TECH["technical libs"]
    DB["libs/database: BaseModel, TransactionHelper, OutboxWriter"]
    AUD["libs/audit: AuditWriter"]
    INF["libs/infrastructure: FileAddressPort"]
  end
  CTL --> SVC
  CTL --> TRF
  CTL --> DTO
  CTL -.-> PLT
  AMP --> LATER
  SVC --> POL
  SVC --> REP
  SVC --> PRT
  POL --> TEN
  PRT -.-> CNT
  PRT -.-> LRN
  PRT -.-> CRT
  SVC --> DB
  SVC --> AUD
  SVC --> INF
  REP --> DB
```

An arrow means "may import"; a dotted arrow means "implemented by another epic behind a port". `libs/assessment` never imports `libs/certificates` (certificates is above it in the domain order, B3): the certificate epic implements `CertificateIssuerPort`, and the app module wires it.

### 4.2 Attempt life (the one lifecycle of this epic)

```mermaid
stateDiagram-v2
  [*] --> InProgress: QuizDrawService.start
  InProgress --> Closed: a new attempt starts (earlier unsubmitted attempt closed)
  InProgress --> Submitted: SubmitAttemptService.submit (answers read, row locked)
  Submitted --> Passed: ScoringService.score at or above the pass mark
  Submitted --> NotPassed: ScoringService.score below the pass mark
  Passed --> [*]
  NotPassed --> [*]
  Closed --> [*]
```

### 4.3 Front-end folders

Only `frontend/src/features/assessment/` and its route files are touched: `components/` (a folder per component with `Name.tsx`, `index.ts`, test: `AssessmentIntroPage`, `FactCard`, `IntroActions`, `QuizQuestionPage`, `QuestionPicture`, `OptionList`, `QuestionProgress`, `ReviewPage`, `ReviewAnswerRow`, `SubmitConfirmDialog`, `ResultPassedPage`, `ResultNotPassedPage`, `ScoreRing`, `ResultBreakdown`, `LessonsToRevisitList`), `hooks/` (`useAssessmentSummary`, `useStartAttempt`, `useAttempt`, `useSaveAnswer`, `useSubmitAttempt`, `useResult`, `assessment.keys.ts`), `services/assessment.service.ts`, `schemas/answerSchema.ts`, `store/quiz.store.ts`, `types/assessment.types.ts`. Routes under `src/app/(customer)/quiz/`. Texts in `resources/en/assessment.ts` and `resources/hi/assessment.ts`.

## 5. Data

The foundation data model does not exist yet (step deferred). {blue}Suggested - to confirm: the tables this epic needs, to be merged into the foundation data model later. Every tenant-owned table has `tenant_id` (T1) and a row-level policy added by `TenantPolicyBuilder.apply` (LLD-EPIC-PLT-01).{/blue}

{blue}

| Table | Library (owner) | Main columns | Rule | Criteria |
|---|---|---|---|---|
| quiz_attempt | libs/assessment | id, tenant_id, customer_id, status (in_progress, submitted, passed, not_passed, closed), question_count, pass_mark_pct, language, started_at, submitted_at, correct_count, wrong_count, skipped_count, passed | One in-progress attempt per customer (partial unique index); result columns written once by the scoring step; unsubmitted attempts older than the keeping time are treated as not started | 06-X-02, 06-X-05, 13-02 |
| quiz_answer | libs/assessment | id, tenant_id, attempt_id, question_id, question_version, number, option_chosen (1 to 3 or null), skipped, answered_at | Unique on attempt and question; rows are created empty at the draw; the right option is not stored here | 12-03, 12-04 |
| quiz_attempt_lesson | libs/assessment | id, tenant_id, attempt_id, lesson_id, question_count | Written at submit: lessons of the wrong and skipped questions | 15-03 |
| hazard_attempt, hazard_tap (later phase, TBD-CUS06-07) | libs/assessment | hazard_attempt: id, tenant_id, customer_id, clip_scores, total; hazard_tap: attempt_id, clip_id, tapped_at_ms | Not created in phase 1; listed so that the class has a place | none |
| awareness_answer (later phase, TBD-CUS06-08) | libs/assessment | id, tenant_id, customer_id, moment (before, after, thirty_days), question_id, answer | Not created in phase 1 | 06-X-06 |
| idempotency_record, audit_entry | libs/core, libs/audit (LLD-EPIC-PLT-01) | as in the platform LLD | Reused | 13-01, 13-07 |

{/blue}

Read and write per story (tables of other epics are read only, through a port):

| Story | Reads | Writes |
|---|---|---|
| 001 | tenant quiz settings (port), quiz_attempt, question bank count (port) | none |
| 002 | tenant quiz settings, quiz_attempt, quiz_answer (seen questions), question bank (port) | quiz_attempt, quiz_answer, idempotency_record, audit_entry |
| 003 | quiz_attempt, quiz_answer, question bank versions (port), file address (port) | none |
| 004 | quiz_attempt, quiz_answer | quiz_answer, idempotency_record |
| 005 | quiz_attempt (locked), quiz_answer, answer key (port), stage completion (port) | quiz_attempt, quiz_attempt_lesson, certificate (through port), idempotency_record, audit_entry |
| 006 | quiz_attempt, quiz_attempt_lesson, lesson titles (port), certificate id and serial (port) | none |
| 007 | tenant quiz settings (port), quiz_attempt | quiz_attempt (pass mark and question count copied at start) |
| 008, 009, 015 | later phase tables, consent (port) | later phase tables, outbox_entry |
| 010 to 014 | none (the screens use the contracts) | none |

## 5a. Schema corrections from the HLD data dictionary check (29 Dec 2026)

The migrations stay the authority. Existing migrations are not edited: a built table is changed by a new migration. Where this section and section 5 differ, this section applies. Built in sprint S20.8 (30 Dec 2026).

| Table | Change | Files | Sub-task |
|---|---|---|---|
| `quiz_attempt` | `dealer_id` | `backend/migrations/202612300908_add_quiz_attempt_dealer.ts`, `QuizDrawService`, model and repository | ST-CUS06-007-BE-21 |
| `(port)` | reads the dealer of a customer | `ports/customer-dealer.port.ts`, its adapter and wiring | ST-CUS06-007-BE-22 |

As built:

- The port is served by `CustomerDealerLookup` (libs/identity), wired in the customer app. Attempts made before the upgrade have no dealer.

## 6. Slices

15 slices, 104 files (sub-tasks), 94 classes. A slice is one story, with its classes; front-end slices are per screen group and list the high-fidelity (HF) screens and states. Sub-task kinds: **BE** back-end code (67), **FE** front-end code (37), **IN** infrastructure, rule and document items (0). A migration is listed as a class named `<Name>Migration` so that it has an ID. A repository folder (`contract.ts`, `database.ts`, `index.ts`) has one ID. A file that several stories touch has one ID per story, the first `new`, the others `extend`. Each class is planned within 250 lines and each method within 30 lines.

### 6.0 Front-end foundation used by every screen slice

Every screen slice below uses these pieces, which belong to other epics and are only cited here: the customer frame (`CustomerShell`, `CustomerHeader`, `LanguageSwitch`: header with tenant logo and programme name, EN / हिं switch, menu button) from LLD-EPIC-CUS-01 slice 7 (ST-CUS01-007-FE-15 to 17), the assistant line and the Ask Mitra button from LLD-EPIC-CUS-04 (`AssistantCard`, ST-CUS04-009-FE-02; `AskButton`, ST-CUS04-008-FE-01), the shared api client `lib/api-client.ts` (ST-CUS01-007-FE-12), `useText()` (FE-11) and `TenantProvider` (FE-14) of LLD-EPIC-CUS-01, and `OutputEncoder` (LLD-EPIC-PLT-01). The ported stylesheet and tokens of the high-fidelity design are those of the foundation list of the customer shell; this epic adds no style file. The marks K-D18 to K-D27 on the HF pages are review tags and are not drawn.

### Slice 1: Quiz introduction: status, counts, pass mark, tries (US-CUS06-001)

Story: Platform gives the quiz introduction: status, number of questions, pass mark and tries. Type: BE. Size: Medium. Screens: CUS-11. Criteria served: 06-X-01, 06-X-07, 11-01, 11-02 (AC-SEC-CUS-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS06-001-BE-01 | `backend/apps/customer-api/src/controllers/assessment/assessment.controller.ts` | AssessmentController: getSummary | 11-01, 06-X-01, 06-X-07 | API-ASM-01 | new |
| ST-CUS06-001-BE-02 | `backend/apps/customer-api/src/transformer/assessment/attempt-summary.transformer.ts` | AttemptSummaryTransformer: toView | 11-02 | none | new |
| ST-CUS06-001-BE-03 | `backend/libs/assessment/src/services/attempt-summary.service.ts` | AttemptSummaryService: summarise | - | none | new |
| ST-CUS06-001-BE-04 | `backend/libs/assessment/src/errors/not-enough-questions.exception.ts` | NotEnoughQuestionsException: toBody | - | none | new |
| ST-CUS06-001-BE-05 | `backend/apps/customer-api/src/module.ts` | CustomerApiModule: imports | - | none | extend |

Steps of the main methods (control steps are marked **control**):

| Method | Steps | Depends on |
|---|---|---|
| AssessmentController.getSummary | 1 Route carries RequirePermission('assessment.take') and the rate rule; RouteGuard and SessionGuard run first (**control**: no valid session, no data). 2 Call AttemptSummaryService.summarise with no argument: customer and tenant come from the session. 3 Return AttemptSummaryTransformer.toView; the platform header set is added by the global interceptor. | RouteGuard, SessionGuard, RateLimitGuard, AttemptSummaryService.summarise |
| AttemptSummaryService.summarise | 1 AssessmentSettingsReader.read. 2 QuestionReaderPort.count of published questions of the allowed vehicle types; when below the number set, throw NotEnoughQuestionsException (409) and log the problem with SecurityEventEmitter. 3 QuizAttemptRepository.latestByCustomer and countUsed. 4 Status: PASSED when any attempt passed, IN_PROGRESS with answered and skipped counts when an unsubmitted attempt exists and is not older than the keeping time, else NOT_STARTED. 5 RetryPolicy.triesLeft. | AssessmentSettingsReader.read, QuestionReaderPort.count, QuizAttemptRepository.latestByCustomer, RetryPolicy.triesLeft |
| AttemptSummaryTransformer.toView | **control** Call ResponseMapper.map with the named shape (status, counts, pass mark, tries left, attempt id, score): no question, picture address or answer key can be added by accident. | ResponseMapper.map |

### Slice 2: Draw the questions and start an attempt (US-CUS06-002)

Story: Platform draws the questions and starts an attempt. Type: BE. Size: High. Screens: CUS-11, CUS-12. Criteria served: 11-03, 11-04, 12-01, 15-01, 15-04 (AC-SEC-CUS-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS06-002-BE-01 | `backend/apps/customer-api/src/controllers/assessment/assessment.controller.ts` | AssessmentController: startAttempt | 11-03, 11-04, 15-04 | API-ASM-02 | extend |
| ST-CUS06-002-BE-02 | `backend/libs/assessment/src/services/quiz-draw.service.ts` | QuizDrawService: start | 11-03, 15-01 | none | new |
| ST-CUS06-002-BE-03 | `backend/libs/assessment/src/services/question-picker.service.ts` | QuestionPicker: pick | 12-01 | none | new |
| ST-CUS06-002-BE-04 | `backend/apps/customer-api/src/transformer/assessment/attempt.transformer.ts` | AttemptTransformer: toStartView, toAttemptView | 12-01 | none | new |
| ST-CUS06-002-BE-05 | `backend/libs/assessment/src/errors/tries-used.exception.ts` | TriesUsedException: toBody | 15-01 | none | new |

Steps of the main methods (control steps are marked **control**):

| Method | Steps | Depends on |
|---|---|---|
| AssessmentController.startAttempt | 1 Route has IdempotencyInterceptor (**control**: same key, one attempt) and RateLimitGuard with the start rule (**control**: faster than the stated rate is refused with the standard error). 2 Call QuizDrawService.start. 3 Return 201 with AttemptTransformer.toStartView. | IdempotencyInterceptor, RateLimitGuard, QuizDrawService.start |
| QuizDrawService.start | 1 AssessmentSettingsReader.read. 2 RetryPolicy.assertTriesLeft with QuizAttemptRepository.countUsed (**control**: limit reached means TriesUsedException 409 and no attempt is created, even when the call is made directly). 3 QuestionReaderPort.drawable for the tenant, vehicle types and the customer's language. 4 QuestionPicker.pick with the questions seen in earlier attempts (QuizAnswerRepository.seenQuestionIds) so unseen ones come first. 5 Inside TransactionHelper.run: QuizAttemptRepository.close of any unsubmitted attempt (StatusTransitionPolicy.assertAllowed with AttemptTransitions.table), QuizAnswerRepository.clearForAttempt, QuizAttemptRepository.insert with pass mark and question count copied from the settings, QuizAnswerRepository.insertDrawn with the question versions, AuditWriter.record. 6 Return the questions. | AssessmentSettingsReader.read, RetryPolicy.assertTriesLeft, QuestionReaderPort.drawable, QuestionPicker.pick, TransactionHelper.run, StatusTransitionPolicy.assertAllowed, AuditWriter.record |
| QuestionPicker.pick | Shuffle the unseen candidates with SecureRandom, then the seen ones; take the number set; no question twice. When fewer candidates than the number set remain, throw NotEnoughQuestionsException. | SecureRandom.bytes |
| AttemptTransformer.toStartView / toAttemptView | **control** Build each question as text, picture address and options with their position only; the shape has no field for the right option, the reason or a score (ResponseMapper.map). | ResponseMapper.map |

Sequence of starting an attempt:

```mermaid
sequenceDiagram
  participant S as Customer screen CUS-11
  participant G as Global guards and idempotency
  participant C as AssessmentController
  participant Q as QuizDrawService
  participant R as RetryPolicy
  participant K as QuestionReaderPort
  participant T as TransactionHelper
  participant A as QuizAttemptRepository
  S->>G: POST attempts with Idempotency-Key
  G->>C: session valid, rate and key ok
  C->>Q: start
  Q->>R: assertTriesLeft
  R-->>Q: ok or TriesUsedException 409
  Q->>K: drawable
  K-->>Q: candidates
  Q->>T: run
  T->>A: close old attempt, insert new, insert drawn answers, audit entry
  T-->>Q: commit
  Q-->>C: questions without answer key
  C-->>S: 201
```

### Slice 3: The attempt so far, for continuing and for the review (US-CUS06-003)

Story: Platform returns the attempt so far for continuing and for the review. Type: BE. Size: Medium. Screens: CUS-11, CUS-12, CUS-13. Criteria served: 12-02, 12-07, 12-08 (AC-SEC-CUS-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS06-003-BE-01 | `backend/apps/customer-api/src/controllers/assessment/assessment.controller.ts` | AssessmentController: getAttempt | 12-08 | API-ASM-03 | extend |
| ST-CUS06-003-BE-02 | `backend/apps/customer-api/src/dtos/assessment/attempt-params.dto.ts` | AttemptParamsDto: schema | - | none | new |
| ST-CUS06-003-BE-03 | `backend/libs/assessment/src/services/attempt.service.ts` | AttemptService: getForCustomer | 12-02 | none | new |
| ST-CUS06-003-BE-04 | `backend/libs/assessment/src/services/question-picture-linker.service.ts` | QuestionPictureLinker: addressFor | 12-07 | none | new |
| ST-CUS06-003-BE-05 | `backend/libs/infrastructure/src/ports/file-address.port.ts` | FileAddressPort: addressFor, verify | 12-07 | none | new |
| ST-CUS06-003-BE-06 | `backend/libs/assessment/src/errors/attempt-not-found.exception.ts` | AttemptNotFoundException: toBody | 12-02 | none | new |

Steps of the main methods (control steps are marked **control**):

| Method | Steps | Depends on |
|---|---|---|
| AssessmentController.getAttempt | 1 SessionGuard refuses a call with no valid session and writes the refusal to the security log (**control**). 2 AttemptParamsDto checks the id form. 3 Call AttemptService.getForCustomer. 4 Return AttemptTransformer.toAttemptView. | SessionGuard, StrictValidationPipe, AttemptService.getForCustomer, AttemptTransformer.toAttemptView |
| AttemptService.getForCustomer | 1 QuizAttemptRepository.findOwned reads through BaseModel.forTenant and the session's customer id (**control**: another customer's id gives AttemptNotFoundException 404, the same answer as an unknown id). 2 QuizAnswerRepository.listForAttempt. 3 QuestionReaderPort.byVersions for text and options of the versions taken at the start. 4 QuestionPictureLinker.addressFor for each question with a picture. 5 Build the list in order with chosen option or skip mark; no right option is read. | QuizAttemptRepository.findOwned, QuizAnswerRepository.listForAttempt, QuestionReaderPort.byVersions, QuestionPictureLinker.addressFor |
| QuestionPictureLinker.addressFor | **control** Ask FileAddressPort.addressFor(fileRef, customerId, seconds) so that the picture is served only to the signed-in customer through a platform address; the file route is guarded by DownloadPermissionGuard. | FileAddressPort.addressFor, DownloadPermissionGuard.canActivate |

### Slice 4: Save or skip one answer as soon as it is given (US-CUS06-004)

Story: Platform saves or skips one answer as soon as it is given. Type: BE. Size: Medium. Screens: CUS-12. Criteria served: 12-02, 12-03, 12-04, 12-06, 12-08 (AC-SEC-CUS-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS06-004-BE-01 | `backend/apps/customer-api/src/controllers/assessment/assessment.controller.ts` | AssessmentController: saveAnswer | 12-08 | API-ASM-04 | extend |
| ST-CUS06-004-BE-02 | `backend/apps/customer-api/src/dtos/assessment/save-answer.dto.ts` | SaveAnswerDto: schema | 12-04 | none | new |
| ST-CUS06-004-BE-03 | `backend/apps/customer-api/src/transformer/assessment/answer.transformer.ts` | AnswerTransformer: toView | - | none | new |
| ST-CUS06-004-BE-04 | `backend/libs/assessment/src/services/attempt.service.ts` | AttemptService: saveAnswer | 12-02, 12-03, 12-06 | none | extend |
| ST-CUS06-004-BE-05 | `backend/libs/assessment/src/errors/attempt-closed.exception.ts` | AttemptClosedException: toBody | 12-06 | none | new |
| ST-CUS06-004-BE-06 | `backend/libs/assessment/src/errors/question-not-in-attempt.exception.ts` | QuestionNotInAttemptException: toBody | 12-03 | none | new |

Steps of the main methods (control steps are marked **control**):

| Method | Steps | Depends on |
|---|---|---|
| AssessmentController.saveAnswer | 1 IdempotencyInterceptor and RateLimitGuard on the route; SessionGuard first (**control**: no session, refusal logged). 2 SaveAnswerDto.schema through StrictValidationPipe (**control**: option only '1', '2', '3' or null, wrong type or missing field gives 422 with the field named, nothing saved). 3 AttemptService.saveAnswer. 4 AnswerTransformer.toView. | SessionGuard, StrictValidationPipe, IdempotencyInterceptor, RateLimitGuard, AttemptService.saveAnswer |
| AttemptService.saveAnswer | 1 QuizAttemptRepository.findOwned (another customer's attempt gives 404, **control**). 2 StatusTransitionPolicy.assertAllowed is not used for a move here, but the attempt must be IN_PROGRESS: otherwise AttemptClosedException 409 and the stored answers stay unchanged (**control**). 3 QuizAnswerRepository.upsert; a question that is not a row of this attempt gives QuestionNotInAttemptException 404 (**control**). 4 Return the saved state; no right or wrong message. | QuizAttemptRepository.findOwned, QuizAnswerRepository.upsert, AttemptTransitions.table |

### Slice 5: Score once on the server and issue the certificate on a pass (US-CUS06-005)

Story: Platform scores the attempt once on the server and issues the certificate on a pass. Type: BE. Size: High. Screens: CUS-13. Criteria served: 06-X-04, 06-X-05, 13-01, 13-03, 13-04, 13-05, 13-06, 13-07, 14-04, 15-03 (AC-SEC-CUS-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS06-005-BE-01 | `backend/apps/customer-api/src/controllers/assessment/assessment.controller.ts` | AssessmentController: submitAttempt | 13-01 | API-ASM-05 | extend |
| ST-CUS06-005-BE-02 | `backend/apps/customer-api/src/dtos/assessment/submit-answers.dto.ts` | SubmitAnswersDto: schema | 13-04 | none | new |
| ST-CUS06-005-BE-03 | `backend/libs/assessment/src/services/submit-attempt.service.ts` | SubmitAttemptService: submit | 13-03, 13-05, 13-06, 13-07 | none | new |
| ST-CUS06-005-BE-04 | `backend/libs/assessment/src/services/scoring.service.ts` | ScoringService: score | 14-04, 06-X-05 | none | new |
| ST-CUS06-005-BE-05 | `backend/libs/assessment/src/services/lesson-revisit-builder.service.ts` | LessonRevisitBuilder: build | 15-03 | none | new |
| ST-CUS06-005-BE-06 | `backend/libs/assessment/src/ports/question-reader.port.ts` | QuestionReaderPort: count, drawable, byVersions, keysFor | 06-X-04 | none | new |
| ST-CUS06-005-BE-07 | `backend/libs/assessment/src/adapters/published-question.adapter.ts` | PublishedQuestionAdapter: count, drawable, byVersions, keysFor | 06-X-04 | none | new |
| ST-CUS06-005-BE-08 | `backend/libs/assessment/src/ports/stage-completion-reader.port.ts` | StageCompletionReaderPort: openStages | - | none | new |
| ST-CUS06-005-BE-09 | `backend/libs/assessment/src/ports/lesson-title-reader.port.ts` | LessonTitleReaderPort: titles | - | none | new |
| ST-CUS06-005-BE-10 | `backend/libs/assessment/src/ports/certificate-issuer.port.ts` | CertificateIssuerPort: issueIfEligible, currentFor | - | none | new |
| ST-CUS06-005-BE-11 | `backend/libs/assessment/src/ports/assessment-ports.fakes.ts` | AssessmentPortStandIns: questionReader, stageCompletion, lessonTitles, certificateIssuer, fileAddress | - | none | new |
| ST-CUS06-005-BE-12 | `backend/libs/assessment/src/errors/attempt-submitted.exception.ts` | AttemptSubmittedException: toBody | 13-03 | none | new |

Steps of the main methods (control steps are marked **control**):

| Method | Steps | Depends on |
|---|---|---|
| AssessmentController.submitAttempt | 1 IdempotencyInterceptor (**control**: same key returns the stored result, scored once) and RateLimitGuard. 2 SubmitAnswersDto.schema through StrictValidationPipe: a list of questionId and optionId or null; option outside 1 to 3 gives 422 (**control**). 3 Call SubmitAttemptService.submit. 4 Return 200 with ResultTransformer.toView. | IdempotencyInterceptor, RateLimitGuard, StrictValidationPipe, SubmitAttemptService.submit |
| SubmitAttemptService.submit | 1 TransactionHelper.run. 2 QuizAttemptRepository.lockOwned (row lock; **control**: two submits at the same moment without a key give one scoring, another customer's attempt gives 404). 3 Refuse unless the status is IN_PROGRESS: StatusTransitionPolicy.assertAllowed(AttemptTransitions.table, IN_PROGRESS, SUBMITTED) gives 409 for an already submitted attempt with another key (**control**). 4 Compare the body with the stored answers: a question not in the attempt is refused (**control**); the stored answers decide the score. 5 ScoringService.score. 6 PassMarkPolicy.isPassed with the pass mark copied at the start; set PASSED or NOT_PASSED (**control**: only allowed moves). 7 LessonRevisitBuilder.build and QuizAttemptLessonRepository.insertMany. 8 When passed and StageCompletionReaderPort.openStages is empty, call CertificateIssuerPort.issueIfEligible(attempt, trx). 9 AuditWriter.record with who, what, when, result (**control**). 10 Commit; any failure rolls everything back (ActionFailedException, **control**). | TransactionHelper.run, QuizAttemptRepository.lockOwned, StatusTransitionPolicy.assertAllowed, ScoringService.score, PassMarkPolicy.isPassed, LessonRevisitBuilder.build, StageCompletionReaderPort.openStages, CertificateIssuerPort.issueIfEligible, AuditWriter.record |
| ScoringService.score | 1 QuestionReaderPort.keysFor(question versions of the attempt): the only place the right option is read. 2 Count answers equal to the key; skipped and empty count as wrong. 3 Return correct, wrong, skipped, total. The result is written once by QuizAttemptRepository.markSubmitted (update only where status is SUBMITTED, **control**: no other route writes the score). | QuestionReaderPort.keysFor, QuizAttemptRepository.markSubmitted |
| LessonRevisitBuilder.build | **control** Group the wrong and skipped questions by lesson id and count them; keep lesson ids and counts only, never the right answers. | QuestionReaderPort.byVersions |

Sequence of submit (the key flow of this epic):

```mermaid
sequenceDiagram
  participant S as Review screen CUS-13
  participant C as AssessmentController
  participant U as SubmitAttemptService
  participant T as TransactionHelper
  participant A as QuizAttemptRepository
  participant SC as ScoringService
  participant P as StageCompletionReaderPort
  participant I as CertificateIssuerPort
  participant AU as AuditWriter
  S->>C: POST submit with Idempotency-Key
  C->>U: submit
  U->>T: run
  T->>A: lockOwned
  A-->>U: attempt IN_PROGRESS
  U->>SC: score
  SC-->>U: counts
  U->>A: markSubmitted (passed or not passed)
  alt passed
    U->>P: openStages
    P-->>U: none open
    U->>I: issueIfEligible (same transaction)
    I-->>U: certificate id and serial
  end
  U->>AU: record
  T-->>U: commit, or roll back everything
  U-->>C: result
  C-->>S: 200 result
```

### Slice 6: The result and the lessons to look at again (US-CUS06-006)

Story: Platform returns the result and the lessons to look at again. Type: BE. Size: Medium. Screens: CUS-14, CUS-15. Criteria served: 06-X-04, 14-01, 14-02, 14-03, 15-02, 15-03 (AC-SEC-CUS-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS06-006-BE-01 | `backend/apps/customer-api/src/controllers/assessment/assessment.controller.ts` | AssessmentController: getResult | 14-03 | API-ASM-06 | extend |
| ST-CUS06-006-BE-02 | `backend/apps/customer-api/src/transformer/assessment/result.transformer.ts` | ResultTransformer: toView | 14-02, 15-03 | none | new |
| ST-CUS06-006-BE-03 | `backend/libs/assessment/src/services/result.service.ts` | ResultService: read | 14-01, 15-02 | none | new |
| ST-CUS06-006-BE-04 | `backend/tests/api/assessment/answer-key-leak.spec.ts` | AnswerKeyLeakTest: assertNoKey | 06-X-04 | none | new |

Steps of the main methods (control steps are marked **control**):

| Method | Steps | Depends on |
|---|---|---|
| AssessmentController.getResult | 1 SessionGuard and RateLimitGuard; the route carries NoStoreInterceptor (**control**: result is not stored by browsers or proxies). 2 ResultService.read. 3 ResultTransformer.toView. 4 Any failure goes through StandardErrorFilter (**control**: standard body, no stack, query or path). | NoStoreInterceptor, StandardErrorFilter, ResultService.read |
| ResultService.read | 1 QuizAttemptRepository.findOwned for a submitted attempt (**control**: another customer's attempt gives 404 and nothing is returned). 2 Read counts, pass mark and passed flag from the stored row. 3 QuizAttemptLessonRepository.listForAttempt and LessonTitleReaderPort.titles in the customer's language (lesson id and title only, **control**). 4 Certificate id and serial when issued (read through CertificateIssuerPort.currentFor, see slice 5 stand-in). | QuizAttemptRepository.findOwned, QuizAttemptLessonRepository.listForAttempt, LessonTitleReaderPort.titles |
| AnswerKeyLeakTest.assertNoKey | **control** Run every route of the epic and a forced failure; assert that no body, log line or error holds `correctOption`, `answerKey` or the right option of a drawn question. | LogMasker.mask, SensitiveFieldList |

### Slice 7: Foundation: tenant quiz settings, tries rule, status table, tables and ports (US-CUS06-007)

Story: Platform applies the tenant's quiz settings, tries rule and question bank to every attempt. Type: BE. Size: Medium. Screens: CUS-11, CUS-12, CUS-15. Criteria served: 06-X-01, 06-X-02, 06-X-03, 06-X-05, 12-03, 12-06, 13-02, 15-01 (AC-SEC-CUS-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS06-007-BE-01 | `backend/migrations/YYYYMMDDHHmm_create_quiz_attempt.ts` | CreateQuizAttemptMigration: up, down | 06-X-02 | none | new |
| ST-CUS06-007-BE-02 | `backend/migrations/YYYYMMDDHHmm_create_quiz_answer.ts` | CreateQuizAnswerMigration: up, down | 06-X-02 | none | new |
| ST-CUS06-007-BE-03 | `backend/migrations/YYYYMMDDHHmm_create_quiz_attempt_lesson.ts` | CreateQuizAttemptLessonMigration: up, down | 06-X-02 | none | new |
| ST-CUS06-007-BE-04 | `backend/libs/assessment/src/models/quiz-attempt.model.ts` | QuizAttemptModel: (model, extends BaseModel) | 06-X-02 | none | new |
| ST-CUS06-007-BE-05 | `backend/libs/assessment/src/models/quiz-answer.model.ts` | QuizAnswerModel: (model, extends BaseModel) | 06-X-02 | none | new |
| ST-CUS06-007-BE-06 | `backend/libs/assessment/src/models/quiz-attempt-lesson.model.ts` | QuizAttemptLessonModel: (model, extends BaseModel) | - | none | new |
| ST-CUS06-007-BE-07 | `backend/libs/assessment/src/repositories/quiz-attempt/contract.ts` | QuizAttemptRepository: latestByCustomer, countUsed, findOwned, lockOwned, insert, close, markSubmitted | 06-X-02, 06-X-05, 13-02 | none | new |
| ST-CUS06-007-BE-08 | `backend/libs/assessment/src/repositories/quiz-answer/contract.ts` | QuizAnswerRepository: insertDrawn, upsert, listForAttempt, seenQuestionIds, clearForAttempt | 12-03 | none | new |
| ST-CUS06-007-BE-09 | `backend/libs/assessment/src/repositories/quiz-attempt-lesson/contract.ts` | QuizAttemptLessonRepository: insertMany, listForAttempt | - | none | new |
| ST-CUS06-007-BE-10 | `backend/libs/assessment/src/enums/attempt-status.enum.ts` | AttemptStatus: (enum) | - | none | new |
| ST-CUS06-007-BE-11 | `backend/libs/assessment/src/policies/attempt-transitions.policy.ts` | AttemptTransitions: table | 06-X-03, 12-06 | none | new |
| ST-CUS06-007-BE-12 | `backend/libs/assessment/src/interfaces/assessment-settings.interface.ts` | AssessmentSettings: (interface) | - | none | new |
| ST-CUS06-007-BE-13 | `backend/libs/assessment/src/services/assessment-settings-reader.service.ts` | AssessmentSettingsReader: read | - | none | new |
| ST-CUS06-007-BE-14 | `backend/libs/assessment/src/policies/pass-mark.policy.ts` | PassMarkPolicy: isPassed, percentOf | 06-X-03 | none | new |
| ST-CUS06-007-BE-15 | `backend/libs/assessment/src/policies/retry.policy.ts` | RetryPolicy: triesLeft, assertTriesLeft | 15-01 | none | new |
| ST-CUS06-007-BE-16 | `backend/config/assessment.ts` | AssessmentConfig: defaults | - | none | new |
| ST-CUS06-007-BE-17 | `backend/libs/assessment/src/module.ts` | AssessmentModule: providers | - | none | extend |
| ST-CUS06-007-BE-18 | `backend/libs/assessment/src/index.ts` | AssessmentIndex: exports | - | none | extend |
| ST-CUS06-007-BE-19 | `backend/tests/rbac/assessment.rbac.ts` | AssessmentRbacEntries: register | 06-X-01 | none | new |
| ST-CUS06-007-BE-20 | `backend/tests/tenancy/assessment.tenancy.ts` | AssessmentTenancyEntries: register | 06-X-02 | none | new |

Steps of the main methods (control steps are marked **control**):

| Method | Steps | Depends on |
|---|---|---|
| AssessmentSettingsReader.read | 1 TenantSettingsReader.read through the tenant filter (never from the request). 2 Fill any empty value from AssessmentConfig.defaults (10 questions, pass mark 70 percent, no tries limit, no timer) {blue}to confirm{/blue}. 3 Return the typed AssessmentSettings: question count, pass mark, tries limit, vehicle types, right-answer display switch. A stored result is never changed when a setting changes. | TenantSettingsReader.read, AssessmentConfig.defaults |
| RetryPolicy.assertTriesLeft | Throw TriesUsedException when a limit is set and the attempts used reach it; no limit means unlimited retakes (K-D21, {blue}a limit is a tenant setting, off for the first tenant{/blue}). | none |
| QuizAttemptRepository.findOwned / lockOwned | Every query is built from QuizAttemptModel through BaseModel.forTenant and adds the customer id of the session; lockOwned adds a row lock (select for update). | BaseModel.forTenant, TenantContext.requireTenant |
| AttemptTransitions.table | Allowed steps: IN_PROGRESS to SUBMITTED, IN_PROGRESS to CLOSED, SUBMITTED to PASSED, SUBMITTED to NOT_PASSED. Nothing else. | StatusTransitionPolicy.assertAllowed |

### Slice 8: Hazard perception check (later phase, TBD-Future) (US-CUS06-008)

Story: Platform scores the hazard perception check by how early the hazard is noticed (later phase). Type: BE. Size: High. Screens: none. Criteria served: none (AC-SEC-CUS-nn).

No screen is drawn and no operation exists in the contract. The class is designed behind a port and a stand-in clip reader so that the rules are not lost; the tables are not created in phase 1. The hazard pass is not a condition of the certificate in the MVP.

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS06-008-BE-01 | `backend/libs/assessment/src/services/hazard-scoring.service.ts` | HazardScoringService: scoreTap, scoreClip, total | - | TBD-CUS06-07 | new |
| ST-CUS06-008-BE-02 | `backend/libs/assessment/src/policies/hazard-score.policy.ts` | HazardScorePolicy: pointsFor | - | none | new |
| ST-CUS06-008-BE-03 | `backend/libs/assessment/src/ports/hazard-clip-reader.port.ts` | HazardClipReaderPort: hazardStartMs | - | none | new |
| ST-CUS06-008-BE-04 | `backend/libs/assessment/src/errors/tap-invalid.exception.ts` | TapInvalidException: toBody | - | none | new |

Steps of the main methods (control steps are marked **control**):

| Method | Steps | Depends on |
|---|---|---|
| HazardScoringService.scoreTap | 1 HazardClipReaderPort.hazardStartMs(clipId). 2 HazardScorePolicy.pointsFor(tapMs, hazardStartMs): zero before the hazard start, higher the earlier the tap {blue}Suggested - to confirm: linear from full points at the start to zero at the end of a window{/blue}. 3 Refuse a negative or non-numeric time (TapInvalidException). Scores are computed and stored by the platform (FR-029.1). | HazardClipReaderPort.hazardStartMs, HazardScorePolicy.pointsFor |

### Slice 9: Awareness check: five questions before, after and 30 days after (later phase, TBD-Future) (US-CUS06-009)

Story: Platform keeps the five awareness questions asked before, after and 30 days after (later phase). Type: BE. Size: Medium. Screens: none. Criteria served: none (AC-SEC-CUS-nn).

No screen and no operation exist yet. Reports per dealer belong to the reports epic (FR-043).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS06-009-BE-01 | `backend/libs/assessment/src/services/awareness-check.service.ts` | AwarenessCheckService: dueMoment, questions, record, figures | - | TBD-CUS06-08 | new |
| ST-CUS06-009-BE-02 | `backend/libs/assessment/src/ports/awareness-question-reader.port.ts` | AwarenessQuestionReaderPort: five | - | none | new |
| ST-CUS06-009-BE-03 | `backend/libs/assessment/src/errors/awareness-moment-invalid.exception.ts` | AwarenessMomentInvalidException: toBody | - | none | new |

Steps of the main methods (control steps are marked **control**):

| Method | Steps | Depends on |
|---|---|---|
| AwarenessCheckService.dueMoment / record | 1 Work out the due moment (before the programme, after it, 30 days after) from the customer's dates. 2 AwarenessQuestionReaderPort.five. 3 Store the answers with the moment (AwarenessMomentInvalidException for a moment that is not due). 4 figures: counts per moment for the reports epic. {blue}FR-032 is not in the team's feature list; the customer must accept or remove it{/blue}. | AwarenessQuestionReaderPort.five |

### Slice 10: Introduction screen (CUS-11) (US-CUS06-010)

Story: Customer reads the quiz introduction and starts, continues or restarts the quiz. Type: FE. Size: Medium. Screens: CUS-11. Criteria served: 11-03 (AC-SEC-CUS-nn).

HF screens and states: CUS-11 main view; Quiz in progress; Quiz already passed (3 states).

| HF block | Component (feature folder) | Notes |
|---|---|---|
| Header: tenant logo, programme name, EN / हिं switch, menu | CustomerShell and CustomerHeader (LLD-EPIC-CUS-01, ST-CUS01-007-FE-15, -16) | cited, not drawn here |
| Title and assistant line (Mitra, AI assistant) | AssistantCard (LLD-EPIC-CUS-04) inside AssessmentIntroPage | text from useText() |
| Four fact cards: 10 questions, three answers, no timer, you can skip, pass mark 7 of 10 | FactCard (one per fact) | numbers come from the summary, never typed in the component (F19) |
| Source line (question bank) | AssessmentIntroPage | {blue}the HF page says 40 questions, the epic says 431: the number is not shown from the page text{/blue} |
| Three button sets: Start the quiz / Continue where I stopped and Start again / Passed: View result | IntroActions | chosen by `status`; Start is hidden when no tries are left |
| Ask Mitra button | AskButton (LLD-EPIC-CUS-04) | cited |

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS06-010-FE-01 | `frontend/src/app/(customer)/quiz/page.tsx` | QuizIntroRoute: render | - | none | new |
| ST-CUS06-010-FE-02 | `frontend/src/features/assessment/components/AssessmentIntroPage/AssessmentIntroPage.tsx` | AssessmentIntroPage: render | 11-03 | none | new |
| ST-CUS06-010-FE-03 | `frontend/src/features/assessment/components/FactCard/FactCard.tsx` | FactCard: render | - | none | new |
| ST-CUS06-010-FE-04 | `frontend/src/features/assessment/components/IntroActions/IntroActions.tsx` | IntroActions: render | 11-03 | none | new |
| ST-CUS06-010-FE-05 | `frontend/src/features/assessment/hooks/useAssessmentSummary.ts` | useAssessmentSummary: query | - | none | new |
| ST-CUS06-010-FE-06 | `frontend/src/features/assessment/hooks/useStartAttempt.ts` | useStartAttempt: mutate | 11-03 | none | new |
| ST-CUS06-010-FE-07 | `frontend/src/features/assessment/hooks/assessment.keys.ts` | assessmentKeys: all, summary, attempt, result | - | none | new |
| ST-CUS06-010-FE-08 | `frontend/src/features/assessment/services/assessment.service.ts` | assessmentService: getSummary, startAttempt | - | none | new |
| ST-CUS06-010-FE-09 | `frontend/src/features/assessment/types/assessment.types.ts` | AssessmentTypes: (types) | - | none | new |
| ST-CUS06-010-FE-10 | `frontend/resources/en/assessment.ts` | AssessmentTextEn: (texts) | - | none | new |
| ST-CUS06-010-FE-11 | `frontend/resources/hi/assessment.ts` | AssessmentTextHi: (texts) | - | none | new |
| ST-CUS06-010-FE-12 | `frontend/src/constants/addressMap.ts` | AddressMap: routes | - | none | extend |

Steps of the main methods (control steps are marked **control**):

| Method | Steps | Depends on |
|---|---|---|
| useStartAttempt.mutate | Create one Idempotency-Key per tap (SecureRandom of the browser), disable the button while the call runs (**control**: a double tap sends the same key), call assessmentService.startAttempt and open the first question. | assessmentService.startAttempt |

### Slice 11: One question at a time (CUS-12) (US-CUS06-011)

Story: Customer answers or skips one question at a time. Type: FE. Size: High. Screens: CUS-12. Criteria served: 12-05 (AC-SEC-CUS-nn).

HF screens and states: CUS-12 main view; Answer chosen; Question skipped; Opened from the review (4 states).

| HF block | Component (feature folder) | Notes |
|---|---|---|
| Header and assistant line | CustomerShell, AssistantCard (cited) | back arrow goes to the previous question |
| Progress bar `Question 1 of 10` | QuestionProgress | from the attempt, not the device |
| Question text | QuizQuestionPage through OutputEncoder | markup in a question is shown as text (AC-SEC-CUS-12-05) |
| Question picture (sign) | QuestionPicture | address from the attempt; {blue}HF pictures are about 100 px wide, larger ones are asked from the tenant{/blue} |
| Three options | OptionList (one radio per option, position 1 to 3) | chosen option marked; skipped marker stays light until answered |
| Clear my answer, Next, Skip this question, Back on the first question | QuizQuestionPage actions | {blue}Clear my answer and Back are on the HF page or the epic but not both: shown as text buttons, to confirm (TBD-CUS06-11){/blue} |
| Ask Mitra button | AskButton (cited) | cited |

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS06-011-FE-01 | `frontend/src/app/(customer)/quiz/[number]/page.tsx` | QuizQuestionRoute: render | - | none | new |
| ST-CUS06-011-FE-02 | `frontend/src/features/assessment/components/QuizQuestionPage/QuizQuestionPage.tsx` | QuizQuestionPage: render | 12-05 | none | new |
| ST-CUS06-011-FE-03 | `frontend/src/features/assessment/components/QuestionPicture/QuestionPicture.tsx` | QuestionPicture: render | - | none | new |
| ST-CUS06-011-FE-04 | `frontend/src/features/assessment/components/OptionList/OptionList.tsx` | OptionList: render | 12-05 | none | new |
| ST-CUS06-011-FE-05 | `frontend/src/features/assessment/components/QuestionProgress/QuestionProgress.tsx` | QuestionProgress: render | - | none | new |
| ST-CUS06-011-FE-06 | `frontend/src/features/assessment/hooks/useAttempt.ts` | useAttempt: query | - | none | new |
| ST-CUS06-011-FE-07 | `frontend/src/features/assessment/hooks/useSaveAnswer.ts` | useSaveAnswer: mutate | - | none | new |
| ST-CUS06-011-FE-08 | `frontend/src/features/assessment/schemas/answerSchema.ts` | answerSchema: parse | - | none | new |
| ST-CUS06-011-FE-09 | `frontend/src/features/assessment/store/quiz.store.ts` | QuizStore: setCurrent, setPending | - | none | new |
| ST-CUS06-011-FE-10 | `frontend/src/features/assessment/services/assessment.service.ts` | assessmentService: getAttempt, saveAnswer | - | none | extend |

Steps of the main methods (control steps are marked **control**):

| Method | Steps | Depends on |
|---|---|---|
| useSaveAnswer.mutate | On Next or Skip call assessmentService.saveAnswer(attemptId, questionId, option or null) with a new Idempotency-Key; validate with answerSchema first; on failure keep the choice on screen and show the save error (offline handling is the offline queue of EPIC-CUS-02). | answerSchema.parse, assessmentService.saveAnswer |

### Slice 12: Check all answers and submit (CUS-13) (US-CUS06-012)

Story: Customer checks all answers and submits. Type: FE. Size: Medium. Screens: CUS-13. Criteria served: 13-01 (AC-SEC-CUS-nn).

HF screens and states: CUS-13 main view; All answered; Some skipped; Confirm dialog (4 states).

| HF block | Component (feature folder) | Notes |
|---|---|---|
| Header, assistant line, Ask Mitra | cited components | - |
| Counts `8 Answered`, `2 Skipped` and the rule `Skipped questions count as wrong` | ReviewPage | counts from the attempt |
| List of questions with the chosen option or `Skipped` | ReviewAnswerRow | tap opens question n (state Opened from the review) |
| Submit button and confirm dialog (Submit anyway, Go back) | SubmitConfirmDialog | shown only when some are skipped; {blue}HF words, not the epic's confirm and cancel{/blue} |

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS06-012-FE-01 | `frontend/src/app/(customer)/quiz/review/page.tsx` | ReviewRoute: render | - | none | new |
| ST-CUS06-012-FE-02 | `frontend/src/features/assessment/components/ReviewPage/ReviewPage.tsx` | ReviewPage: render | 13-01 | none | new |
| ST-CUS06-012-FE-03 | `frontend/src/features/assessment/components/ReviewAnswerRow/ReviewAnswerRow.tsx` | ReviewAnswerRow: render | - | none | new |
| ST-CUS06-012-FE-04 | `frontend/src/features/assessment/components/SubmitConfirmDialog/SubmitConfirmDialog.tsx` | SubmitConfirmDialog: render | - | none | new |
| ST-CUS06-012-FE-05 | `frontend/src/features/assessment/hooks/useSubmitAttempt.ts` | useSubmitAttempt: mutate | 13-01 | none | new |
| ST-CUS06-012-FE-06 | `frontend/src/features/assessment/services/assessment.service.ts` | assessmentService: submit | - | none | extend |

Steps of the main methods (control steps are marked **control**):

| Method | Steps | Depends on |
|---|---|---|
| useSubmitAttempt.mutate | Keep one Idempotency-Key for the whole submit action and send it again unchanged after a network failure (**control**: the server scores once); the attempt stays IN_PROGRESS after a failure so the customer can submit again; on 409 ATTEMPT_CLOSED open the result. | assessmentService.submit |

### Slice 13: Passed result and the way to the certificate (CUS-14) (US-CUS06-013)

Story: Customer sees a passed result and the way to the certificate. Type: FE. Size: Medium. Screens: CUS-14. Criteria served: 14-04 (AC-SEC-CUS-nn).

HF screens and states: CUS-14 main view; Opened without a quiz: sample result 80 percent (2 states; the sample is a review aid and is not built).

| HF block | Component (feature folder) | Notes |
|---|---|---|
| Header and `Well done, <first name>! You passed.` | ResultPassedPage | first name from the session profile |
| Ring `80%`, `You passed`, `8 out of 10 correct`, pass mark line | ScoreRing, ResultBreakdown | percent worked out from the stored counts; never from the device (AC-SEC-CUS-14-04) |
| Correct, Wrong, Skipped (counted as wrong) | ResultBreakdown | own number for skipped |
| Lessons to revisit (Helmet tips, Hazard scenarios) | LessonsToRevisitList | shown on the passed result too, as the HF page does {blue}(to confirm){/blue} |
| Buttons: Get my certificate, Back to home | ResultPassedPage | Get my certificate opens the certificate screen of EPIC-CUS-07 |

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS06-013-FE-01 | `frontend/src/app/(customer)/quiz/result/page.tsx` | ResultRoute: render | - | none | new |
| ST-CUS06-013-FE-02 | `frontend/src/features/assessment/components/ResultPassedPage/ResultPassedPage.tsx` | ResultPassedPage: render | 14-04 | none | new |
| ST-CUS06-013-FE-03 | `frontend/src/features/assessment/components/ScoreRing/ScoreRing.tsx` | ScoreRing: render | - | none | new |
| ST-CUS06-013-FE-04 | `frontend/src/features/assessment/components/ResultBreakdown/ResultBreakdown.tsx` | ResultBreakdown: render | - | none | new |
| ST-CUS06-013-FE-05 | `frontend/src/features/assessment/components/LessonsToRevisitList/LessonsToRevisitList.tsx` | LessonsToRevisitList: render | - | none | new |
| ST-CUS06-013-FE-06 | `frontend/src/features/assessment/hooks/useResult.ts` | useResult: query | - | none | new |
| ST-CUS06-013-FE-07 | `frontend/src/features/assessment/services/assessment.service.ts` | assessmentService: getResult | - | none | extend |

### Slice 14: Not-passed result, lessons to look at again, try again (CUS-15) (US-CUS06-014)

Story: Customer sees a not-passed result, the lessons to look at again and tries again. Type: FE. Size: Medium. Screens: CUS-15. Criteria served: 15-01 (AC-SEC-CUS-nn).

HF screens and states: CUS-15 main view; Opened without a quiz: sample result 50 percent; Retry limit reached (3 states).

| HF block | Component (feature folder) | Notes |
|---|---|---|
| Score `60%`, `Not passed yet`, `6 out of 10 correct` | ScoreRing, ResultBreakdown (shared with slice 13) | - |
| Assistant line `Not there yet ... but you are close` | AssistantCard (cited) | kind wording, never a licence or a riding test (FR-029.3) |
| Lessons to look at again with counts | LessonsToRevisitList (shared) | - |
| Note `no limit and no waiting time` | ResultNotPassedPage | shown only while no limit is set |
| Try the quiz again | ResultNotPassedPage | calls useStartAttempt; hidden or off in the Retry limit reached state; {blue}HF still lists it, this LLD switches it off{/blue} |

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS06-014-FE-01 | `frontend/src/features/assessment/components/ResultNotPassedPage/ResultNotPassedPage.tsx` | ResultNotPassedPage: render | 15-01 | none | new |
| ST-CUS06-014-FE-02 | `frontend/src/app/(customer)/quiz/result/page.tsx` | ResultRoute: render | - | none | extend |

### Slice 15: 30-day awareness message, only with consent (later phase, TBD-Future) (US-CUS06-015)

Story: Platform sends the 30-day awareness check by message, only with consent (later phase). Type: INT. Size: Low. Screens: none. Criteria served: 06-X-06 (AC-SEC-CUS-nn).

Later phase: no screen and no operation exist yet. The channel and sender are not agreed; the tenant's own connector is used (FR-052).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CUS06-015-BE-01 | `backend/apps/background-worker/src/processors/awareness-message.processor.ts` | AwarenessMessageProcessor: handle | 06-X-06 | TBD-CUS06-14 | new |
| ST-CUS06-015-BE-02 | `backend/apps/background-worker/src/messages/awareness-message.message.ts` | AwarenessMessage: (message shape) | - | none | new |

Steps of the main methods (control steps are marked **control**):

| Method | Steps | Depends on |
|---|---|---|
| AwarenessMessageProcessor.handle | 1 AwarenessCheckService.dueMoment lists customers whose 30-day check is due. 2 ConsentReaderPort: skip those without a messages choice (**control**: only after consent). 3 Write one message job per customer through OutboxWriter.add with a link and no score or personal data. 4 OutboxDispatcher sends through TextMessagePort with OutsideCallClient (time limit, back-off, breaker). 5 After the stated number of failures the job goes to the dead-letter state and a security-event line is emitted. | AwarenessCheckService.dueMoment, OutboxWriter.add, OutsideCallClient.call, SecurityEventEmitter.emit |

## 7. Contract ownership

| Contract | Owner story | Use in this epic |
|---|---|---|
| API-ASM-01 Quiz introduction | US-CUS06-001 | Controller method `getSummary`, service `AttemptSummaryService` |
| API-ASM-02 Start or retake | US-CUS06-002 | `startAttempt`, `QuizDrawService` |
| API-ASM-03 Attempt so far | US-CUS06-003 | `getAttempt`, `AttemptService.getForCustomer` |
| API-ASM-04 Save or skip an answer | US-CUS06-004 | `saveAnswer`, `AttemptService.saveAnswer` |
| API-ASM-05 Submit and score | US-CUS06-005 | `submitAttempt`, `SubmitAttemptService` |
| API-ASM-06 Result | US-CUS06-006 | `getResult`, `ResultService` |
| API-AUTH-03 sign-in session, API-AUTH-10 language | US-CUS01-005, US-CUS01-006 | Session and language come from the session; nothing is redefined |
| API-PRG-06 stage completion | US-CUS03-006 | Read through `StageCompletionReaderPort` |
| Certificate issue | US-CUS07-001 | Called through `CertificateIssuerPort` inside the submit transaction |
| Hazard check and awareness check operations | none yet (TBD-CUS06-07, TBD-CUS06-08) | Classes designed behind ports; no controller |

## 7a. Security controls (OWASP control table)

One row per control, grouped under A01 to A10. All 34 security criteria of the epic's stories are here. A code that does not apply shows N/A with its reason. Every row says `Reuse <platform class> (LLD-EPIC-PLT-01)` or `New`; the Class.method and sub-task are those of this epic's own slice that calls or configures the platform class.

| Code | Control (plain words) | Story or contract | Class.method | Sub-task | Epic criterion | Reuse or new |
|---|---|---|---|---|---|---|
| A01 | Any assessment route - when it is called without the permission of the Customer role : it is refused with the standard error and a security-log entry is written; no route is open unless on the written list. | US-CUS06-007 | AssessmentController.getSummary | ST-CUS06-001-BE-01 | AC-SEC-CUS-06-X-01 | Reuse RouteGuard and RequirePermission (LLD-EPIC-PLT-01) |
| A01 | Every read and write of attempts and answers - when it runs : it is limited to the signed-in customer's own tenant and own records. | US-CUS06-007 | QuizAttemptRepository.findOwned | ST-CUS06-007-BE-07 | AC-SEC-CUS-06-X-02 | Reuse BaseModel and TenantContext (LLD-EPIC-PLT-01) |
| A01 | A request for the summary without a valid session - when API-ASM-01 is called : it is refused with the standard error and no quiz data is returned. | US-CUS06-001 | AssessmentController.getSummary | ST-CUS06-001-BE-01 | AC-SEC-CUS-11-01 | Reuse SessionGuard (LLD-EPIC-PLT-01) |
| A01 | The introduction data - when it is returned : it holds counts, pass mark and attempt status only, never a question or an answer key. | US-CUS06-001 | AttemptSummaryTransformer.toView | ST-CUS06-001-BE-02 | AC-SEC-CUS-11-02 | Reuse ResponseMapper (LLD-EPIC-PLT-01) |
| A01 | An attempt - when the questions are returned (API-ASM-02, API-ASM-03) : the response holds the question text, picture and options only, never the correct answer, the reason or a score, before submit. | US-CUS06-002 | AttemptTransformer.toAttemptView | ST-CUS06-002-BE-04 | AC-SEC-CUS-12-01 | Reuse ResponseMapper (LLD-EPIC-PLT-01) |
| A01 | An attempt of customer A - when customer B calls API-ASM-03 or API-ASM-04 with that attemptId : the call is refused and nothing is returned or saved. | US-CUS06-003 | AttemptService.getForCustomer | ST-CUS06-003-BE-03 | AC-SEC-CUS-12-02 | Reuse BaseModel (LLD-EPIC-PLT-01) |
| A01 | A signed-in customer - when they save an answer for a questionId that is not part of the attempt : it is refused and nothing is saved. | US-CUS06-004 | AttemptService.saveAnswer | ST-CUS06-004-BE-04 | AC-SEC-CUS-12-03 | New |
| A01 | The picture of a question - when it is requested : it is served only to a signed-in customer through an address of the platform, not through an open address. | US-CUS06-003 | QuestionPictureLinker.addressFor | ST-CUS06-003-BE-04 | AC-SEC-CUS-12-07 | Reuse DownloadPermissionGuard (LLD-EPIC-PLT-01) |
| A01 | A submit for an attempt of another customer - when it is sent : it is refused and the attempt is not changed. | US-CUS06-005 | SubmitAttemptService.submit | ST-CUS06-005-BE-03 | AC-SEC-CUS-13-05 | Reuse BaseModel (LLD-EPIC-PLT-01) |
| A01 | A result - when API-ASM-06 is called by a customer other than the owner of the attempt : it is refused and nothing is returned. | US-CUS06-006 | ResultService.read | ST-CUS06-006-BE-03 | AC-SEC-CUS-14-01 | Reuse BaseModel (LLD-EPIC-PLT-01) |
| A01 | The result response - when it is read : it holds counts, pass mark, passed flag and lessons to revisit only, never the answer key. | US-CUS06-006 | ResultTransformer.toView | ST-CUS06-006-BE-02 | AC-SEC-CUS-14-02 | Reuse ResponseMapper (LLD-EPIC-PLT-01) |
| A01 | A result of another customer's attempt - when it is requested : it is refused and nothing is returned. | US-CUS06-006 | ResultService.read | ST-CUS06-006-BE-03 | AC-SEC-CUS-15-02 | Reuse BaseModel (LLD-EPIC-PLT-01) |
| A01 | The lessons to look at again - when they are returned : only lesson ids and titles are given, never the right answers of the questions. | US-CUS06-006 | LessonRevisitBuilder.build | ST-CUS06-005-BE-05 | AC-SEC-CUS-15-03 | New |
| A02 | The stored answer key of the questions - when any customer-facing response, log line or error is produced : it never contains the correct option. | US-CUS06-006 | AnswerKeyLeakTest.assertNoKey | ST-CUS06-006-BE-04 | AC-SEC-CUS-06-X-04 | Reuse LogMasker (LLD-EPIC-PLT-01) |
| A02 | The later awareness message - when it is sent : it is sent only after consent and carries no score or personal data in the message text. | US-CUS06-015 | AwarenessMessageProcessor.handle | ST-CUS06-015-BE-01 | AC-SEC-CUS-06-X-06 | New |
| A02 | A result - when it is returned : it tells browsers and proxies not to store it. | US-CUS06-006 | AssessmentController.getResult | ST-CUS06-006-BE-01 | AC-SEC-CUS-14-03 | Reuse NoStoreInterceptor (LLD-EPIC-PLT-01) |
| A03 | An answer with a wrong type, an option number outside 1 to 3 or a missing field - when it is sent to API-ASM-04 : the server refuses it with the standard error naming the field. | US-CUS06-004 | SaveAnswerDto.schema | ST-CUS06-004-BE-02 | AC-SEC-CUS-12-04 | Reuse StrictValidationPipe (LLD-EPIC-PLT-01) |
| A03 | A question text that carries markup or script - when it is shown : it is shown as plain text and does not run. | US-CUS06-011 | QuizQuestionPage.render | ST-CUS06-011-FE-02 | AC-SEC-CUS-12-05 | Reuse OutputEncoder (LLD-EPIC-PLT-01) |
| A03 | A submit that lists a questionId not in the attempt, or an option outside 1 to 3 - when it is sent : it is refused and nothing is scored. | US-CUS06-005 | SubmitAnswersDto.schema | ST-CUS06-005-BE-02 | AC-SEC-CUS-13-04 | Reuse StrictValidationPipe (LLD-EPIC-PLT-01) |
| A04 | An attempt - when the status is changed : only the moves In progress to Submitted, and Submitted to Passed or Not passed, are accepted. | US-CUS06-005 | AttemptTransitions.table | ST-CUS06-007-BE-11 | AC-SEC-CUS-06-X-03 | Reuse StatusTransitionPolicy (LLD-EPIC-PLT-01) |
| A04 | The stored score and result - when a request tries to change them after submit : no route allows it; only the platform's scoring writes them. | US-CUS06-005 | QuizAttemptRepository.markSubmitted | ST-CUS06-007-BE-07 | AC-SEC-CUS-06-X-05 | New |
| A04 | A customer who taps Start the quiz twice quickly - when both calls arrive with the same Idempotency-Key : only one attempt is created. | US-CUS06-002 | AssessmentController.startAttempt | ST-CUS06-002-BE-01 | AC-SEC-CUS-11-03 | Reuse IdempotencyInterceptor (LLD-EPIC-PLT-01) |
| A04 | More start calls than the stated rate - when the limit is passed : they are refused with the standard error. | US-CUS06-002 | AssessmentController.startAttempt | ST-CUS06-002-BE-01 | AC-SEC-CUS-11-04 | Reuse RateLimitGuard (LLD-EPIC-PLT-01) |
| A04 | An attempt that is already submitted - when an answer is saved to it : the call is refused and the stored answers are unchanged. | US-CUS06-004 | AttemptTransitions.table | ST-CUS06-007-BE-11 | AC-SEC-CUS-12-06 | Reuse StatusTransitionPolicy (LLD-EPIC-PLT-01) |
| A04 | A submit sent twice (double tap or replay) with the same Idempotency-Key - when the second arrives : the attempt is scored once and the second call returns the stored result. | US-CUS06-005 | AssessmentController.submitAttempt | ST-CUS06-005-BE-01 | AC-SEC-CUS-13-01 | Reuse IdempotencyInterceptor (LLD-EPIC-PLT-01) |
| A04 | A submit sent twice at the same moment without a key - when both arrive : the attempt row is locked and only one scoring is stored. | US-CUS06-005 | QuizAttemptRepository.lockOwned | ST-CUS06-007-BE-07 | AC-SEC-CUS-13-02 | New |
| A04 | An attempt already Submitted - when a submit with another Idempotency-Key arrives : it is refused with the conflict error and the stored result is unchanged. | US-CUS06-005 | SubmitAttemptService.submit | ST-CUS06-005-BE-03 | AC-SEC-CUS-13-03 | Reuse StatusTransitionPolicy (LLD-EPIC-PLT-01) |
| A04 | A submit - when it is scored : the scoring, the stored result and the audit record are written in one transaction; if a step fails, none is kept. | US-CUS06-005 | SubmitAttemptService.submit | ST-CUS06-005-BE-03 | AC-SEC-CUS-13-06 | Reuse TransactionHelper (LLD-EPIC-PLT-01) |
| A04 | The score shown on screen - when the device or the request is changed by the customer : the stored result and the certificate do not change, because the score was worked out on the server. | US-CUS06-005 | ScoringService.score | ST-CUS06-005-BE-04 | AC-SEC-CUS-14-04 | New |
| A04 | The tenant has set a limit of tries and it is reached - when the customer calls API-ASM-02 directly : it is refused with the conflict error and no attempt is created. | US-CUS06-002 | QuizDrawService.start | ST-CUS06-002-BE-02 | AC-SEC-CUS-15-01 | New |
| A04 | Repeated retry calls in a short time beyond the stated rate - when the limit is passed : they are refused with the standard error. | US-CUS06-002 | AssessmentController.startAttempt | ST-CUS06-002-BE-01 | AC-SEC-CUS-15-04 | Reuse RateLimitGuard (LLD-EPIC-PLT-01) |
| A05 | Any failure in an assessment call - when the server answers : the body is the standard failure body without stack, query, path or library names. | US-CUS06-006 | AssessmentController.getResult | ST-CUS06-006-BE-01 | AC-SEC-CUS-06-X-07 | Reuse StandardErrorFilter (LLD-EPIC-PLT-01) |
| A06 | Libraries and their versions | none | N/A | none | none | Not applicable: no new library is added by this epic; the dependency checks run in the build for the whole project (LLD-EPIC-PLT-01) and no criterion of the stories names one |
| A07 | An answer request without a valid session - when it is sent : it is refused and the refusal is written to the security log. | US-CUS06-003 | AssessmentController.getAttempt | ST-CUS06-003-BE-01 | AC-SEC-CUS-12-08 | Reuse SessionGuard (LLD-EPIC-PLT-01) |
| A08 | Integrity of files, updates and data in transit | none | N/A | none | none | Not applicable: no file upload and no signed update in this epic; question pictures are delivered by the file services of the files epic |
| A09 | A submit - when it is stored : an audit entry with who, what, when and result is written. | US-CUS06-005 | SubmitAttemptService.submit | ST-CUS06-005-BE-03 | AC-SEC-CUS-13-07 | Reuse AuditWriter (LLD-EPIC-PLT-01) |
| A10 | Calls to other addresses made on a user's behalf | none | N/A | none | none | Not applicable: no call to another address on a customer's behalf in phase 1; the later awareness message uses OutsideCallClient (LLD-EPIC-PLT-01) and no criterion of the stories names it |

The classes of the rows above that read Reuse are those of the platform register (section 3.5). Rows that say New are listed in section 3.7 or in the slice that adds them.

## 8. Integration and Dependencies

### 8.1 What this epic needs from others

| Need | Status | Where used | How reached | Stand-in until it exists |
|---|---|---|---|---|
| Tenant quiz settings (number, pass mark, tries, vehicle types) | TBD-Future (settings screens phase 2, TBD-CUS06-02); the reader is written: `TenantSettingsReader`, LLD-EPIC-TEN-01 (ST-TEN01-001-BE-07) | Slice 7 | `TenantSettingsReader` | `InMemoryTenantSettings` |
| Published questions and their right options | Written: LLD-EPIC-CNT-02 (`PublishedQuestionReader`, ST-CNT02-003-BE-06) | Slices 1, 2, 3, 5 | `QuestionReaderPort` | `AssessmentPortStandIns.questionReader` |
| Stage completion (API-PRG-06) | Written: LLD-EPIC-CUS-03 (`StageUnlockPolicy.openStages`, ST-CUS03-002-BE-02); binding class not named | Slice 5 | `StageCompletionReaderPort` | `AssessmentPortStandIns.stageCompletion` |
| Lesson titles | Written: LLD-EPIC-CNT-01 (`LessonVersionStore.titlesFor`, ST-CNT01-003-BE-02); binding class not named | Slices 5, 6 | `LessonTitleReaderPort` | `AssessmentPortStandIns.lessonTitles` |
| Certificate issue (US-CUS07-001) | Written: LLD-EPIC-CUS-07 (`CertificateIssueService`, ST-CUS07-001-BE-13) | Slice 5 | `CertificateIssuerPort` | `AssessmentPortStandIns.certificateIssuer` |
| Question picture address (API-FIL-02/03) | Written: LLD-EPIC-CNT-01 (`SignedFileAddressAdapter`, ST-CNT01-005-BE-11); {blue}TBD-CUS06-03 picture operation{/blue} | Slice 3 | `FileAddressPort` | `AssessmentPortStandIns.fileAddress` |
| Session and language (API-AUTH-03, 10) | Confirmed (CUS-01) | All routes | `SessionGuard`, session claims | Test session |
| Consent and message connector | Written: LLD-EPIC-CUS-01 (`ConsentService.isGiven`, ST-CUS01-002-BE-06; `TextMessagePort`, ST-CUS01-011-BE-02) and LLD-EPIC-INT-02 (`ConnectorTextMessage`, ST-INT02-006-BE-08) | Slice 15 | ports | Stand-ins that refuse |

### 8.2 What other epics need from this one

EPIC-CUS-07 (certificate) reads the stored result through `AttemptSummaryService.summarise` and receives the submit call through `CertificateIssuerPort`. EPIC-CUS-03 and the reports epic read results and awareness figures. EPIC-CUS-02 shows scores in the progress view (API-PRG-02) from the stored result. The question bank epic (CNT-02) implements `QuestionReaderPort`.

### 8.3 Risks

| Risk | Effect | Answer |
|---|---|---|
| The question bank port is not ready when the quiz is built | Draw and score cannot be run against real questions | Stand-in with seeded questions; contract test of the port written once for both sides |
| Certificate issue fails inside the submit transaction | A pass would not be stored | By design the whole submit is rolled back and the customer submits again (AC-SEC-CUS-13-06); {blue}to confirm with the tenant{/blue} |
| A customer double-taps Submit while offline | Duplicate calls | One Idempotency-Key per action and the row lock; the server scores once |
| The HF page text and the epic text differ (question count, buttons) | Rework at review | Texts come from `resources/`; the open points of section 11 list each difference |

## 9. Build order

By dependency, not by story number (sprint allocation comes at sprint planning).

| Step | What | Slices | Needs |
|---|---|---|---|
| 1 | Tables, models, repositories, settings reader, policies, status table, ports and stand-ins | 7 | LLD-EPIC-PLT-01 classes |
| 2 | Introduction and draw (back end) | 1, 2 | step 1 |
| 3 | Attempt so far and save an answer | 3, 4 | step 2 |
| 4 | Scoring, submit and result | 5, 6 | steps 2 and 3; CertificateIssuerPort stand-in |
| 5 | Screens CUS-11 to CUS-15 | 10, 11, 12, 13, 14 | steps 2 to 4 (screens can start on the contract and a mock server) |
| 6 | Later phase: hazard check, awareness check, 30-day message | 8, 9, 15 | step 1; no deadline |

## 10. Test plan summary

Counted from the stories: 15 stories, 152 acceptance criteria of which 41 are security rows (34 distinct AC-SEC criteria). The security tests (S) come one per criterion from the table of section 7a. 92 files carry logic and get a unit test file.

| Type | Tool | Count | Where the result goes |
|---|---|---|---|
| Unit (J) | Vitest, `*.spec.ts` / `*.test.tsx` beside the class | 92 files | test results folder of the module |
| API (P) | Vitest with supertest, `backend/tests/api` | 51 (one per non-security criterion of the back-end and integration stories) | same |
| Contract (C) | contract test against `docs/openapi` | 6 (one per operation owned: request, response shape, error codes) | same |
| Security (S) | the tests of section 7a, `backend/tests/rbac`, `backend/tests/tenancy` | 34 (one per criterion) | same |
| End-to-end (E) | Playwright, `frontend/tests/e2e` | 5 journeys: pass first time, fail then retry, skip and review, tries limit reached, two-tap submit | same |
| UX | `frontend/tests/ux` | 16 (one per HF screen and state of the stories) | same |
| Workflow (WF-) and integration (IT-) journeys | the owning epics | WF-W8 (quiz and certificate) and IT-ASM-CRT (submit issues the certificate) | same |

The dedicated OWASP (O), negative-case (N) and performance (F) suites are listed by name once their skills exist: {blue}O: the criteria of section 7a; N: one per refusal row of the steps tables; F: the rate limits named in the stories{/blue}.

## 11. Open points

{blue}Each point has a suggested answer; none is confirmed.{/blue}

| # | Point | Suggested answer |
|---|---|---|
| P-1 | Tries limit and waiting time between tries (K-D21) | Unlimited retakes by default; a limit is a tenant setting, off for the first tenant until it answers |
| P-2 | Pass mark and number of questions | 10 questions, 7 of 10 (70 percent) as tenant settings, from `AssessmentConfig.defaults` until the settings exist |
| P-3 | Keeping time of an unsubmitted attempt (P-9 of the stories) | 7 days; older attempts count as not started |
| P-4 | Option id as the position 1, 2, 3 (contract types it as a string) | Accept: the position is the id; shuffling shows other positions but the stored right position is the one scored |
| P-5 | Submit body carries answers although each is saved on tap | The server scores the stored answers and refuses a body naming a question or option not in the attempt |
| P-6 | Certificate issue failing rolls the submit back | Accept; the customer submits again with the same key |
| P-7 | Where the ports are implemented (question bank, stage completion, lesson titles) | By the owner epics as listed in section 3.4; a contract test written once |
| P-8 | Address of the quiz pages (`/quiz` group) and the place of the Hindi and English texts (`frontend/resources` or `src/resources`) | Use `ROUTES` in `addressMap.ts` and `frontend/resources/<language>/assessment.ts`; the owner of the shell confirms |
| P-9 | Hazard check and awareness check have no contract and no screen | Keep the classes behind ports; do not build the tables until the customer accepts FR-028 and FR-032 |
| P-10 | Question count text (40 on the HF page, 431 in the bank) | Show the number set by the tenant, not a number typed in the page |

## 12. Version history

| Version | Date | Change |
|---|---|---|
| 0.1 | 27 Dec 2026 | First draft (pass 1) |
| 0.1 rev. S20.1 | 29 Dec 2026 | Section 3a "Libraries from the HLD" and database items added |
| 0.1 rev. DB-1 | 29 Dec 2026 | Section 5a: schema corrections after the HLD data dictionary check |
