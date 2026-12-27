# -*- coding: utf-8 -*-
"""Data of LLD-EPIC-CUS-06 (assessment). Read by build_lld_cus06.py through lld_cus567_lib.py."""
from lld_cus567_lib import R

EPIC = dict(id="EPIC-CUS-06", short="CUS06", folder="EPIC-CUS-06", title="Assessment: quiz, hazard check, scoring and awareness check",
            name="assessment", stories_json="docs/modules/CUS/stories/EPIC-CUS-06-assessment/stories.json",
            out_dir="docs/modules/CUS/lld/EPIC-CUS-06",
            purpose="This is the Low-Level Design of **EPIC-CUS-06**. It designs the quiz of the Assessment stage: the introduction, the draw of questions, saving each answer, the review and submit, the scoring on the server, the result with the lessons to look at again, and the tenant's quiz settings. It also holds the two later-phase features that have no screen yet (hazard check and awareness check) behind ports. This epic **owns the six assessment operations** (API-ASM-01 to 06); the certificate epic (EPIC-CUS-07) is called from the submit step through a port.")

SEC1 = [
    ("Stories", "15 (US-CUS06-001 to 015): 9 Backend, 5 Frontend, 1 Integration; stories 008, 009 and 015 are later phase and have no screen"),
    ("Epic criteria", "{blue}34 distinct security criteria (AC-SEC-CUS-...) in section 7a; all A01 to A10 present (3 N/A with reasons){/blue}"),
    ("Contracts", "Owns API-ASM-01 to API-ASM-06 (stories 001 to 006). Uses API-AUTH-03 (session), API-AUTH-10 (language), API-PRG-06 (stage completion, EPIC-CUS-03), the certificate issue of US-CUS07-001"),
    ("Screens", "CUS-11 to CUS-15 (introduction, question, review, result passed, result not passed), 14 screen states in the stories"),
    ("Sources read", "The epic and its stories; the HF pages CUS-11 to CUS-15; the project structure v0.6 (module M005); the back-end and front-end scaffold; HLD v3 (W8 quiz workflow); the customer contract file; LLD-EPIC-PLT-01 (reuse register)"),
]

APPROACH = [
    "**The server decides.** The score, the pass mark, the tries rule and the status are worked out and stored on the server only (FR-029.1). The device shows what the server says. The answer key (the right option) never leaves the server: it is read only by `ScoringService` through `QuestionReaderPort.keysFor`.",
    "**Slice 7 is the thin shared foundation.** Tables, models, repositories, the settings reader, the pass mark and tries rules, the status table and the ports sit in slice 7 (story 007: the tenant's quiz settings applied to every attempt). Slices 1 to 6 are the six operations on top of it. Build slice 7 first.",
    "**One owner per contract.** Each of API-ASM-01 to 06 has one owner story and one controller method; `AssessmentController` is one file that each story extends.",
    "**Submit is one transaction.** Lock the attempt row, score, store the result and lessons, issue the certificate through `CertificateIssuerPort` (implemented by the certificate epic) and write the audit entry together, or none of them (AC-SEC-CUS-13-06).",
    "**Later phase behind ports.** Hazard check (008), awareness check (009) and the 30-day message (015) have no screen and no operation in the contract (TBD-Future). Each is one class behind a port with a stand-in; none blocks the quiz.",
]

SCAFFOLD = [
    ("backend/libs/assessment", "`src/index.ts` and `src/module.ts` only (empty export and empty module); listed in `structure.config.json` in the domain layer", "Keep, extend", "Home of every class of this epic except the controller, DTOs and transformers"),
    ("backend/apps/customer-api", "`main.ts`, `module.ts` (empty) and folders `controllers dtos guards interceptors services transformer` with `.gitkeep`", "Keep, extend", "Controller in `controllers/assessment/` (B15), DTOs in `dtos/assessment/`, transformers in `transformer/assessment/`; delete the `.gitkeep` of a folder when its first file arrives (G5)"),
    ("backend/apps/background-worker", "`main.ts`, `module.ts`, `services/.gitkeep`", "Keep, extend", "Only the later-phase awareness message (slice 15): `processors/awareness-message.processor.ts`"),
    ("backend/apps/voice-gateway", "Planned app, empty", "Keep, not touched", "Not used by this epic"),
    ("backend/config/", "`.gitkeep` only; the PLT-01 epic adds `security.ts`, `env.ts`, `public-routes.ts`", "Extend", "New `assessment.ts` with the platform defaults of the quiz (B12)"),
    ("backend/migrations/, tests/api, tests/rbac, tests/tenancy", "`.gitkeep` only", "Extend", "Three migrations (later phase tables are listed as a suggestion, not built in phase 1), the API tests and the entries of the route inventory, direct-call matrix and tenancy probe of LLD-EPIC-PLT-01"),
    ("backend/libs/infrastructure", "Empty module; the PLT-01 epic adds `FileStoragePort`, `ChecksumGuard`, `CachePort`, `KeyServicePort`", "Extend", "New port `FileAddressPort` (section 3.6)"),
    ("frontend/src/features/assessment", "Folders `components hooks schemas services types` with `.gitkeep` and `index.ts` (empty export); no `store` folder yet", "Keep, extend", "Five screens (F6 anatomy); a `store/` folder is added for the quiz position (F9)"),
    ("frontend/src/app", "`layout.tsx`, `page.tsx`, `favicon.ico`, `globals.css`; no route group yet", "Extend", "Route files under `(customer)` (F16); each is a thin wrapper (F1)"),
    ("frontend/src/constants/addressMap.ts", "Exists (`ROUTES`)", "Extend", "Five quiz addresses (F18); {blue}Suggested - to confirm: the menu group name `quiz`{/blue}"),
    ("frontend/src/components/layout, shared; src/lib; resources", "Empty folders", "Keep, not owned here", "The customer frame, language switch, assistant card and `lib/api-client.ts` come from other epics (section 3.4); text goes to `resources/<language>/assessment.ts` (F20)"),
]

PLATFORM_DOMAIN = "Everything in `libs/assessment` is **domain** code of the customer journey. The only platform-style additions are the port `FileAddressPort` (libs/infrastructure) and the line added to the sensitive-field list of `libs/common` (section 3.6); both are small and are requests to the platform owner. The tenant's quiz values are tenant settings (rule T4): they are read, never written, here; the screens that change them are phase 2 (TBD-CUS06-02)."

HINTS = [
    ("AttemptService (summary, so far, save, submit)", "AttemptSummaryService (001), AttemptService (003, 004), SubmitAttemptService (005)", "One class per job so that none passes 250 lines"),
    ("ScoringService (also reads the result)", "ScoringService (score) and ResultService (read)", "Scoring writes; the result read is a separate small class"),
    ("QuizAttempt and QuizAnswer repositories", "QuizAttemptRepository, QuizAnswerRepository, QuizAttemptLessonRepository", "One repository folder per entity (B5); lessons to revisit are stored per attempt"),
    ("QuizNotAvailableException and NotEnoughQuestionsException", "NotEnoughQuestionsException", "Same case named twice in the stories (409 NOT_ENOUGH_QUESTIONS); one exception per file (B7)"),
    ("SessionInvalidException, RateLimitedException", "SessionGuard refusal and RateLimitedException of LLD-EPIC-PLT-01", "Platform classes; nothing new here"),
    ("ScoringFailedException", "ActionFailedException of LLD-EPIC-PLT-01", "The transaction helper already raises it; the standard error body hides the detail"),
    ("AssessmentSettingsReader (libs/assessment, libs/tenants)", "AssessmentSettingsReader in libs/assessment, reading through `TenantSettingsReader` of the tenants library", "Rule T4: one reader of tenant values; this class only types the quiz part"),
    ("AssessmentIntro, QuizQuestion, QuizReview, ResultPassed, ResultNotPassed (frontend)", "AssessmentIntroPage, QuizQuestionPage, ReviewPage, ResultPassedPage, ResultNotPassedPage", "A whole screen is `<Thing>Page` (F3), as in the project structure module M005"),
    ("AssessmentApiClient (frontend)", "`assessment.service.ts` (`assessmentService`)", "F8: a service calls the shared api client; a component never imports the HTTP client"),
    ("HazardScoringService, AwarenessCheckService (names suggested)", "Same names, libs/assessment", "Names kept; both marked TBD-Future"),
    ("AwarenessMessageJob (apps/background-worker)", "AwarenessMessageProcessor", "A runner of jobs is a `.processor.ts` in `processors/` (B9, B11)"),
]

CITED = [
    ("TenantSettingsReader (tenant quiz settings: questions, pass mark, tries, vehicle types)", "LLD-EPIC-TEN-01 (written; API-SET-03/04 owner)", "Written", "Read by `AssessmentSettingsReader.read` (slice 7)", "`InMemoryTenantSettings` seeded with 10 questions, 70 percent, no limit"),
    ("Question bank reader (published questions and their right options)", "LLD-EPIC-CNT-02 (written; `PublishedQuestionReader`: count, drawable, byVersions, keysFor in `libs/content`)", "Written", "`PublishedQuestionAdapter` of slice 5 binds `QuestionReaderPort` to it (slices 2, 5)", "`InMemoryQuestionReader` in `AssessmentPortStandIns`"),
    ("Stage completion (API-PRG-06)", "LLD-EPIC-CUS-03 (written; US-CUS03-006, `StageCompletionService`, `StageUnlockPolicy.openStages`)", "Written", "Implements `StageCompletionReaderPort` (slice 5)", "`AssessmentPortStandIns.stageCompletion` answers all stages complete or open, set by the test"),
    ("Lesson titles", "LLD-EPIC-CUS-03 / CNT-01 (written; `libs/learning`, `libs/content`)", "Written", "Implements `LessonTitleReaderPort` (slices 5, 6)", "`AssessmentPortStandIns.lessonTitles`"),
    ("CertificateIssueService (certificate issue, US-CUS07-001)", "LLD-EPIC-CUS-07 (written with this one)", "Written", "Implements `CertificateIssuerPort` (slice 5)", "`AssessmentPortStandIns.certificateIssuer` (returns no certificate)"),
    ("File address and file delivery (API-FIL-02/03)", "LLD-EPIC-CNT-01 (written; US-CNT01-005 `FileAddressService`, `SignedFileAddressAdapter`)", "Written", "Implements `FileAddressPort` for question pictures (slice 3)", "`AssessmentPortStandIns.fileAddress` returns a fixed local address"),
    ("ConsentReaderPort (messages choice, US-CUS01-002)", "LLD-EPIC-CUS-01 (written; `ConsentService.isGiven`)", "Written", "Read by `AwarenessMessageProcessor` (slice 15)", "Stand-in that answers no consent"),
    ("MessageConnectorPort (the tenant's text or WhatsApp channel, FR-052)", "LLD-EPIC-INT-02 (written)", "Written", "Called by `AwarenessMessageProcessor` through `OutsideCallClient`", "Stand-in that raises ConnectorNotConfiguredException"),
    ("Customer frame, language switch, assistant card, Ask button, `lib/api-client.ts`, `useText`, `TenantProvider`", "LLD-EPIC-CUS-02 and CUS-04 (written)", "Written", "Used by the five screens (section 6.0)", "Plain stand-ins in the screen tests"),
    ("StatusTransitionPolicy, IdempotencyInterceptor, TransactionHelper, AuditWriter and others", "LLD-EPIC-PLT-01", "Written", "Section 3.5", "None needed"),
]

PLT_USED = [
    ("RouteGuard", "Global guard; routes carry `@RequirePermission('assessment.take')`"),
    ("RequirePermission", "On every method of `AssessmentController`"),
    ("SessionGuard", "Refuses a call without a valid session and writes the refusal"),
    ("BaseModel", "The three models extend it; every read goes through `forTenant`"),
    ("TenantContext", "`requireTenant` gives the tenant to the repositories"),
    ("TenantPolicyBuilder", "Called in each migration that adds a tenant-owned table"),
    ("StrictValidationPipe", "Checks `SaveAnswerDto` and `SubmitAnswersDto`: unknown field refused, option only 1, 2, 3 or null"),
    ("IdempotencyInterceptor", "On API-ASM-02, 04 and 05"),
    ("RateLimitGuard", "Rule on API-ASM-02 and on the other routes"),
    ("StatusTransitionPolicy", "`assertAllowed(AttemptTransitions.table, from, to)` before each status change"),
    ("TransactionHelper", "Wraps start (close old attempt, store new) and submit"),
    ("AuditWriter", "`record` in start and submit, in the same transaction"),
    ("ResponseMapper", "Every transformer calls `map(entity, shape)` so only named fields leave"),
    ("NoStoreInterceptor", "On the result route"),
    ("StandardErrorFilter", "Standard failure body for every error; no stack, query or path"),
    ("SecureRandom", "The only source of random numbers in the draw"),
    ("LogMasker", "Masks the answer key if it is ever logged"),
    ("SensitiveFieldList", "Gets the names `correctOption` and `answerKey`"),
    ("OutputEncoder", "Front-end: question text and option text shown as text"),
    ("DownloadPermissionGuard", "On the question picture route of the file services"),
    ("OutsideCallClient", "Later phase: the awareness message call"),
    ("TenancyProbe", "Entries for attempts, answers and results"),
    ("RbacMatrix", "Entries for the six routes"),
    ("RouteInventory", "Keeps the six routes on the guarded list"),
]

MISSING = [
    ("`FileAddressPort` (libs/infrastructure): a time-limited address for a stored file, bound to one customer", "The PLT-01 register has `FileStore` and `HmacSigner` but no class that makes or checks a signed address; question pictures (this epic), the certificate PDF (EPIC-CUS-07) and answer videos (EPIC-CUS-04) all need one", "Port in `libs/infrastructure/src/ports/file-address.port.ts` with methods `addressFor(fileRef, customerId, seconds)` and `verify(address, customerId)`; implementation by the files epic (EPIC-CNT-01) on top of `HmacSigner` and `KeyServicePort`"),
    ("Add `correctOption` and `answerKey` to `SensitiveFieldList` (libs/common)", "Criterion AC-SEC-CUS-06-X-04: the answer key never appears in a log line", "One line in the existing constant; no new class"),
]

ARCH = """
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
"""
ARCH_NOTE = "An arrow means \"may import\"; a dotted arrow means \"implemented by another epic behind a port\". `libs/assessment` never imports `libs/certificates` (certificates is above it in the domain order, B3): the certificate epic implements `CertificateIssuerPort`, and the app module wires it."

LIFE = [
    ("Attempt life (the one lifecycle of this epic)", """
stateDiagram-v2
  [*] --> InProgress: QuizDrawService.start
  InProgress --> Closed: a new attempt starts (earlier unsubmitted attempt closed)
  InProgress --> Submitted: SubmitAttemptService.submit (answers read, row locked)
  Submitted --> Passed: ScoringService.score at or above the pass mark
  Submitted --> NotPassed: ScoringService.score below the pass mark
  Passed --> [*]
  NotPassed --> [*]
  Closed --> [*]
"""),
]

FE_FOLDERS = "Only `frontend/src/features/assessment/` and its route files are touched: `components/` (a folder per component with `Name.tsx`, `index.ts`, test: `AssessmentIntroPage`, `FactCard`, `IntroActions`, `QuizQuestionPage`, `QuestionPicture`, `OptionList`, `QuestionProgress`, `ReviewPage`, `ReviewAnswerRow`, `SubmitConfirmDialog`, `ResultPassedPage`, `ResultNotPassedPage`, `ScoreRing`, `ResultBreakdown`, `LessonsToRevisitList`), `hooks/` (`useAssessmentSummary`, `useStartAttempt`, `useAttempt`, `useSaveAnswer`, `useSubmitAttempt`, `useResult`, `assessment.keys.ts`), `services/assessment.service.ts`, `schemas/answerSchema.ts`, `store/quiz.store.ts`, `types/assessment.types.ts`. Routes under `src/app/(customer)/quiz/`. Texts in `resources/en/assessment.ts` and `resources/hi/assessment.ts`."

FE_FOUNDATION = "Every screen slice below uses these pieces, which belong to other epics and are only cited here: the customer frame (header with tenant logo and programme name, EN / हिं switch, menu button) from LLD-EPIC-CUS-02, the assistant line and the Ask Mitra button from LLD-EPIC-CUS-04 (`AssistantCard`, `AskButton`), the shared api client `lib/api-client.ts`, `useText()` and `TenantProvider`, and `OutputEncoder` (LLD-EPIC-PLT-01). The ported stylesheet and tokens of the high-fidelity design are those of the foundation list of the customer shell; this epic adds no style file. The marks K-D18 to K-D27 on the HF pages are review tags and are not drawn."

TABLES = [
    ("quiz_attempt", "libs/assessment", "id, tenant_id, customer_id, status (in_progress, submitted, passed, not_passed, closed), question_count, pass_mark_pct, language, started_at, submitted_at, correct_count, wrong_count, skipped_count, passed", "One in-progress attempt per customer (partial unique index); result columns written once by the scoring step; unsubmitted attempts older than the keeping time are treated as not started", "06-X-02, 06-X-05, 13-02"),
    ("quiz_answer", "libs/assessment", "id, tenant_id, attempt_id, question_id, question_version, number, option_chosen (1 to 3 or null), skipped, answered_at", "Unique on attempt and question; rows are created empty at the draw; the right option is not stored here", "12-03, 12-04"),
    ("quiz_attempt_lesson", "libs/assessment", "id, tenant_id, attempt_id, lesson_id, question_count", "Written at submit: lessons of the wrong and skipped questions", "15-03"),
    ("hazard_attempt, hazard_tap (later phase, TBD-CUS06-07)", "libs/assessment", "hazard_attempt: id, tenant_id, customer_id, clip_scores, total; hazard_tap: attempt_id, clip_id, tapped_at_ms", "Not created in phase 1; listed so that the class has a place", "none"),
    ("awareness_answer (later phase, TBD-CUS06-08)", "libs/assessment", "id, tenant_id, customer_id, moment (before, after, thirty_days), question_id, answer", "Not created in phase 1", "06-X-06"),
    ("idempotency_record, audit_entry", "libs/core, libs/audit (LLD-EPIC-PLT-01)", "as in the platform LLD", "Reused", "13-01, 13-07"),
]

RW = [
    ("001", "tenant quiz settings (port), quiz_attempt, question bank count (port)", "none"),
    ("002", "tenant quiz settings, quiz_attempt, quiz_answer (seen questions), question bank (port)", "quiz_attempt, quiz_answer, idempotency_record, audit_entry"),
    ("003", "quiz_attempt, quiz_answer, question bank versions (port), file address (port)", "none"),
    ("004", "quiz_attempt, quiz_answer", "quiz_answer, idempotency_record"),
    ("005", "quiz_attempt (locked), quiz_answer, answer key (port), stage completion (port)", "quiz_attempt, quiz_attempt_lesson, certificate (through port), idempotency_record, audit_entry"),
    ("006", "quiz_attempt, quiz_attempt_lesson, lesson titles (port), certificate id and serial (port)", "none"),
    ("007", "tenant quiz settings (port), quiz_attempt", "quiz_attempt (pass mark and question count copied at start)"),
    ("008, 009, 015", "later phase tables, consent (port)", "later phase tables, outbox_entry"),
    ("010 to 014", "none (the screens use the contracts)", "none"),
]

# ------------------------------------------------------------------ slices
CTLP = "apps/customer-api/src/controllers/assessment/assessment.controller.ts"
SVC = "libs/assessment/src/services/"
SLICES = {}

SLICES[1] = dict(story=1, title="Quiz introduction: status, counts, pass mark, tries", rows=[
    R(CTLP, "AssessmentController", "getSummary", 1, "BE", "11-01, 06-X-01, 06-X-07", "API-ASM-01"),
    R("apps/customer-api/src/transformer/assessment/attempt-summary.transformer.ts", "AttemptSummaryTransformer", "toView", 1, "BE", "11-02"),
    R(SVC + "attempt-summary.service.ts", "AttemptSummaryService", "summarise", 1, "BE", "", "", "new", "Other epics read the quiz status of a customer (for example the certificate screen) through summarise."),
    R("libs/assessment/src/errors/not-enough-questions.exception.ts", "NotEnoughQuestionsException", "toBody", 1, "BE", ""),
    R("apps/customer-api/src/module.ts", "CustomerApiModule", "imports", 1, "BE", "", "", "extend"),
], steps=[
    ("AssessmentController.getSummary", "1 Route carries RequirePermission('assessment.take') and the rate rule; RouteGuard and SessionGuard run first (**control**: no valid session, no data). 2 Call AttemptSummaryService.summarise with no argument: customer and tenant come from the session. 3 Return AttemptSummaryTransformer.toView; the platform header set is added by the global interceptor.", "RouteGuard, SessionGuard, RateLimitGuard, AttemptSummaryService.summarise"),
    ("AttemptSummaryService.summarise", "1 AssessmentSettingsReader.read. 2 QuestionReaderPort.count of published questions of the allowed vehicle types; when below the number set, throw NotEnoughQuestionsException (409) and log the problem with SecurityEventEmitter. 3 QuizAttemptRepository.latestByCustomer and countUsed. 4 Status: PASSED when any attempt passed, IN_PROGRESS with answered and skipped counts when an unsubmitted attempt exists and is not older than the keeping time, else NOT_STARTED. 5 RetryPolicy.triesLeft.", "AssessmentSettingsReader.read, QuestionReaderPort.count, QuizAttemptRepository.latestByCustomer, RetryPolicy.triesLeft"),
    ("AttemptSummaryTransformer.toView", "**control** Call ResponseMapper.map with the named shape (status, counts, pass mark, tries left, attempt id, score): no question, picture address or answer key can be added by accident.", "ResponseMapper.map"),
], seq=None)

SLICES[2] = dict(story=2, title="Draw the questions and start an attempt", rows=[
    R(CTLP, "AssessmentController", "startAttempt", 2, "BE", "11-03, 11-04, 15-04", "API-ASM-02", "extend"),
    R(SVC + "quiz-draw.service.ts", "QuizDrawService", "start", 2, "BE", "11-03, 15-01", "", "new", "Not called by another epic."),
    R(SVC + "question-picker.service.ts", "QuestionPicker", "pick", 2, "BE", "12-01"),
    R("apps/customer-api/src/transformer/assessment/attempt.transformer.ts", "AttemptTransformer", "toStartView, toAttemptView", 2, "BE", "12-01"),
    R("libs/assessment/src/errors/tries-used.exception.ts", "TriesUsedException", "toBody", 2, "BE", "15-01"),
], steps=[
    ("AssessmentController.startAttempt", "1 Route has IdempotencyInterceptor (**control**: same key, one attempt) and RateLimitGuard with the start rule (**control**: faster than the stated rate is refused with the standard error). 2 Call QuizDrawService.start. 3 Return 201 with AttemptTransformer.toStartView.", "IdempotencyInterceptor, RateLimitGuard, QuizDrawService.start"),
    ("QuizDrawService.start", "1 AssessmentSettingsReader.read. 2 RetryPolicy.assertTriesLeft with QuizAttemptRepository.countUsed (**control**: limit reached means TriesUsedException 409 and no attempt is created, even when the call is made directly). 3 QuestionReaderPort.drawable for the tenant, vehicle types and the customer's language. 4 QuestionPicker.pick with the questions seen in earlier attempts (QuizAnswerRepository.seenQuestionIds) so unseen ones come first. 5 Inside TransactionHelper.run: QuizAttemptRepository.close of any unsubmitted attempt (StatusTransitionPolicy.assertAllowed with AttemptTransitions.table), QuizAnswerRepository.clearForAttempt, QuizAttemptRepository.insert with pass mark and question count copied from the settings, QuizAnswerRepository.insertDrawn with the question versions, AuditWriter.record. 6 Return the questions.", "AssessmentSettingsReader.read, RetryPolicy.assertTriesLeft, QuestionReaderPort.drawable, QuestionPicker.pick, TransactionHelper.run, StatusTransitionPolicy.assertAllowed, AuditWriter.record"),
    ("QuestionPicker.pick", "Shuffle the unseen candidates with SecureRandom, then the seen ones; take the number set; no question twice. When fewer candidates than the number set remain, throw NotEnoughQuestionsException.", "SecureRandom.bytes"),
    ("AttemptTransformer.toStartView / toAttemptView", "**control** Build each question as text, picture address and options with their position only; the shape has no field for the right option, the reason or a score (ResponseMapper.map).", "ResponseMapper.map"),
], seq="""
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
""", seq_title="Sequence of starting an attempt:")

SLICES[3] = dict(story=3, title="The attempt so far, for continuing and for the review", rows=[
    R(CTLP, "AssessmentController", "getAttempt", 3, "BE", "12-08", "API-ASM-03", "extend"),
    R("apps/customer-api/src/dtos/assessment/attempt-params.dto.ts", "AttemptParamsDto", "schema", 3, "BE", ""),
    R(SVC + "attempt.service.ts", "AttemptService", "getForCustomer", 3, "BE", "12-02", "", "new", "Not called by another epic."),
    R(SVC + "question-picture-linker.service.ts", "QuestionPictureLinker", "addressFor", 3, "BE", "12-07", "", "new", "None."),
    R("libs/infrastructure/src/ports/file-address.port.ts", "FileAddressPort", "addressFor, verify", 3, "BE", "12-07", "", "new", "Time-limited address of a stored file for one customer; used for pictures, the certificate PDF and answer videos."),
    R("libs/assessment/src/errors/attempt-not-found.exception.ts", "AttemptNotFoundException", "toBody", 3, "BE", "12-02"),
], steps=[
    ("AssessmentController.getAttempt", "1 SessionGuard refuses a call with no valid session and writes the refusal to the security log (**control**). 2 AttemptParamsDto checks the id form. 3 Call AttemptService.getForCustomer. 4 Return AttemptTransformer.toAttemptView.", "SessionGuard, StrictValidationPipe, AttemptService.getForCustomer, AttemptTransformer.toAttemptView"),
    ("AttemptService.getForCustomer", "1 QuizAttemptRepository.findOwned reads through BaseModel.forTenant and the session's customer id (**control**: another customer's id gives AttemptNotFoundException 404, the same answer as an unknown id). 2 QuizAnswerRepository.listForAttempt. 3 QuestionReaderPort.byVersions for text and options of the versions taken at the start. 4 QuestionPictureLinker.addressFor for each question with a picture. 5 Build the list in order with chosen option or skip mark; no right option is read.", "QuizAttemptRepository.findOwned, QuizAnswerRepository.listForAttempt, QuestionReaderPort.byVersions, QuestionPictureLinker.addressFor"),
    ("QuestionPictureLinker.addressFor", "**control** Ask FileAddressPort.addressFor(fileRef, customerId, seconds) so that the picture is served only to the signed-in customer through a platform address; the file route is guarded by DownloadPermissionGuard.", "FileAddressPort.addressFor, DownloadPermissionGuard.canActivate"),
])

SLICES[4] = dict(story=4, title="Save or skip one answer as soon as it is given", rows=[
    R(CTLP, "AssessmentController", "saveAnswer", 4, "BE", "12-08", "API-ASM-04", "extend"),
    R("apps/customer-api/src/dtos/assessment/save-answer.dto.ts", "SaveAnswerDto", "schema", 4, "BE", "12-04"),
    R("apps/customer-api/src/transformer/assessment/answer.transformer.ts", "AnswerTransformer", "toView", 4, "BE", ""),
    R(SVC + "attempt.service.ts", "AttemptService", "saveAnswer", 4, "BE", "12-02, 12-03, 12-06", "", "extend"),
    R("libs/assessment/src/errors/attempt-closed.exception.ts", "AttemptClosedException", "toBody", 4, "BE", "12-06"),
    R("libs/assessment/src/errors/question-not-in-attempt.exception.ts", "QuestionNotInAttemptException", "toBody", 4, "BE", "12-03"),
], steps=[
    ("AssessmentController.saveAnswer", "1 IdempotencyInterceptor and RateLimitGuard on the route; SessionGuard first (**control**: no session, refusal logged). 2 SaveAnswerDto.schema through StrictValidationPipe (**control**: option only '1', '2', '3' or null, wrong type or missing field gives 422 with the field named, nothing saved). 3 AttemptService.saveAnswer. 4 AnswerTransformer.toView.", "SessionGuard, StrictValidationPipe, IdempotencyInterceptor, RateLimitGuard, AttemptService.saveAnswer"),
    ("AttemptService.saveAnswer", "1 QuizAttemptRepository.findOwned (another customer's attempt gives 404, **control**). 2 StatusTransitionPolicy.assertAllowed is not used for a move here, but the attempt must be IN_PROGRESS: otherwise AttemptClosedException 409 and the stored answers stay unchanged (**control**). 3 QuizAnswerRepository.upsert; a question that is not a row of this attempt gives QuestionNotInAttemptException 404 (**control**). 4 Return the saved state; no right or wrong message.", "QuizAttemptRepository.findOwned, QuizAnswerRepository.upsert, AttemptTransitions.table"),
])

SLICES[5] = dict(story=5, title="Score once on the server and issue the certificate on a pass", rows=[
    R(CTLP, "AssessmentController", "submitAttempt", 5, "BE", "13-01", "API-ASM-05", "extend"),
    R("apps/customer-api/src/dtos/assessment/submit-answers.dto.ts", "SubmitAnswersDto", "schema", 5, "BE", "13-04"),
    R(SVC + "submit-attempt.service.ts", "SubmitAttemptService", "submit", 5, "BE", "13-03, 13-05, 13-06, 13-07", "", "new", "Not called by another epic."),
    R(SVC + "scoring.service.ts", "ScoringService", "score", 5, "BE", "14-04, 06-X-05", "", "new", "None; the certificate and reports read the stored result, they do not score."),
    R(SVC + "lesson-revisit-builder.service.ts", "LessonRevisitBuilder", "build", 5, "BE", "15-03"),
    R("libs/assessment/src/ports/question-reader.port.ts", "QuestionReaderPort", "count, drawable, byVersions, keysFor", 5, "BE", "06-X-04", "", "new", "Bound by PublishedQuestionAdapter over PublishedQuestionReader of EPIC-CNT-02; only ScoringService calls keysFor."),
    R("libs/assessment/src/adapters/published-question.adapter.ts", "PublishedQuestionAdapter", "count, drawable, byVersions, keysFor", 5, "BE", "06-X-04", "", "new", "Implements QuestionReaderPort and AwarenessQuestionReaderPort over PublishedQuestionReader of EPIC-CNT-02 (rule B3: the assessment library may import content); only ScoringService calls keysFor."),
    R("libs/assessment/src/ports/stage-completion-reader.port.ts", "StageCompletionReaderPort", "openStages", 5, "BE", "", "", "new", "Implemented by the programme epic (API-PRG-06); the certificate epic reads it too."),
    R("libs/assessment/src/ports/lesson-title-reader.port.ts", "LessonTitleReaderPort", "titles", 5, "BE", ""),
    R("libs/assessment/src/ports/certificate-issuer.port.ts", "CertificateIssuerPort", "issueIfEligible, currentFor", 5, "BE", "", "", "new", "Implemented by CertificateIssueService of the certificate epic; called inside the submit transaction."),
    R("libs/assessment/src/ports/assessment-ports.fakes.ts", "AssessmentPortStandIns", "questionReader, stageCompletion, lessonTitles, certificateIssuer, fileAddress", 5, "BE", ""),
    R("libs/assessment/src/errors/attempt-submitted.exception.ts", "AttemptSubmittedException", "toBody", 5, "BE", "13-03"),
], steps=[
    ("AssessmentController.submitAttempt", "1 IdempotencyInterceptor (**control**: same key returns the stored result, scored once) and RateLimitGuard. 2 SubmitAnswersDto.schema through StrictValidationPipe: a list of questionId and optionId or null; option outside 1 to 3 gives 422 (**control**). 3 Call SubmitAttemptService.submit. 4 Return 200 with ResultTransformer.toView.", "IdempotencyInterceptor, RateLimitGuard, StrictValidationPipe, SubmitAttemptService.submit"),
    ("SubmitAttemptService.submit", "1 TransactionHelper.run. 2 QuizAttemptRepository.lockOwned (row lock; **control**: two submits at the same moment without a key give one scoring, another customer's attempt gives 404). 3 Refuse unless the status is IN_PROGRESS: StatusTransitionPolicy.assertAllowed(AttemptTransitions.table, IN_PROGRESS, SUBMITTED) gives 409 for an already submitted attempt with another key (**control**). 4 Compare the body with the stored answers: a question not in the attempt is refused (**control**); the stored answers decide the score. 5 ScoringService.score. 6 PassMarkPolicy.isPassed with the pass mark copied at the start; set PASSED or NOT_PASSED (**control**: only allowed moves). 7 LessonRevisitBuilder.build and QuizAttemptLessonRepository.insertMany. 8 When passed and StageCompletionReaderPort.openStages is empty, call CertificateIssuerPort.issueIfEligible(attempt, trx). 9 AuditWriter.record with who, what, when, result (**control**). 10 Commit; any failure rolls everything back (ActionFailedException, **control**).", "TransactionHelper.run, QuizAttemptRepository.lockOwned, StatusTransitionPolicy.assertAllowed, ScoringService.score, PassMarkPolicy.isPassed, LessonRevisitBuilder.build, StageCompletionReaderPort.openStages, CertificateIssuerPort.issueIfEligible, AuditWriter.record"),
    ("ScoringService.score", "1 QuestionReaderPort.keysFor(question versions of the attempt): the only place the right option is read. 2 Count answers equal to the key; skipped and empty count as wrong. 3 Return correct, wrong, skipped, total. The result is written once by QuizAttemptRepository.markSubmitted (update only where status is SUBMITTED, **control**: no other route writes the score).", "QuestionReaderPort.keysFor, QuizAttemptRepository.markSubmitted"),
    ("LessonRevisitBuilder.build", "**control** Group the wrong and skipped questions by lesson id and count them; keep lesson ids and counts only, never the right answers.", "QuestionReaderPort.byVersions"),
], seq="""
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
""", seq_title="Sequence of submit (the key flow of this epic):")

SLICES[6] = dict(story=6, title="The result and the lessons to look at again", rows=[
    R(CTLP, "AssessmentController", "getResult", 6, "BE", "14-03", "API-ASM-06", "extend"),
    R("apps/customer-api/src/transformer/assessment/result.transformer.ts", "ResultTransformer", "toView", 6, "BE", "14-02, 15-03"),
    R(SVC + "result.service.ts", "ResultService", "read", 6, "BE", "14-01, 15-02"),
    R("tests/api/assessment/answer-key-leak.spec.ts", "AnswerKeyLeakTest", "assertNoKey", 6, "BE", "06-X-04"),
], steps=[
    ("AssessmentController.getResult", "1 SessionGuard and RateLimitGuard; the route carries NoStoreInterceptor (**control**: result is not stored by browsers or proxies). 2 ResultService.read. 3 ResultTransformer.toView. 4 Any failure goes through StandardErrorFilter (**control**: standard body, no stack, query or path).", "NoStoreInterceptor, StandardErrorFilter, ResultService.read"),
    ("ResultService.read", "1 QuizAttemptRepository.findOwned for a submitted attempt (**control**: another customer's attempt gives 404 and nothing is returned). 2 Read counts, pass mark and passed flag from the stored row. 3 QuizAttemptLessonRepository.listForAttempt and LessonTitleReaderPort.titles in the customer's language (lesson id and title only, **control**). 4 Certificate id and serial when issued (read through CertificateIssuerPort.currentFor, see slice 5 stand-in).", "QuizAttemptRepository.findOwned, QuizAttemptLessonRepository.listForAttempt, LessonTitleReaderPort.titles"),
    ("AnswerKeyLeakTest.assertNoKey", "**control** Run every route of the epic and a forced failure; assert that no body, log line or error holds `correctOption`, `answerKey` or the right option of a drawn question.", "LogMasker.mask, SensitiveFieldList"),
])

SLICES[7] = dict(story=7, title="Foundation: tenant quiz settings, tries rule, status table, tables and ports", rows=[
    R("migrations/YYYYMMDDHHmm_create_quiz_attempt.ts", "CreateQuizAttemptMigration", "up, down", 7, "BE", "06-X-02"),
    R("migrations/YYYYMMDDHHmm_create_quiz_answer.ts", "CreateQuizAnswerMigration", "up, down", 7, "BE", "06-X-02"),
    R("migrations/YYYYMMDDHHmm_create_quiz_attempt_lesson.ts", "CreateQuizAttemptLessonMigration", "up, down", 7, "BE", "06-X-02"),
    R("libs/assessment/src/models/quiz-attempt.model.ts", "QuizAttemptModel", "(model, extends BaseModel)", 7, "BE", "06-X-02"),
    R("libs/assessment/src/models/quiz-answer.model.ts", "QuizAnswerModel", "(model, extends BaseModel)", 7, "BE", "06-X-02"),
    R("libs/assessment/src/models/quiz-attempt-lesson.model.ts", "QuizAttemptLessonModel", "(model, extends BaseModel)", 7, "BE", ""),
    R("libs/assessment/src/repositories/quiz-attempt/contract.ts", "QuizAttemptRepository", "latestByCustomer, countUsed, findOwned, lockOwned, insert, close, markSubmitted", 7, "BE", "06-X-02, 06-X-05, 13-02"),
    R("libs/assessment/src/repositories/quiz-answer/contract.ts", "QuizAnswerRepository", "insertDrawn, upsert, listForAttempt, seenQuestionIds, clearForAttempt", 7, "BE", "12-03"),
    R("libs/assessment/src/repositories/quiz-attempt-lesson/contract.ts", "QuizAttemptLessonRepository", "insertMany, listForAttempt", 7, "BE", ""),
    R("libs/assessment/src/enums/attempt-status.enum.ts", "AttemptStatus", "(enum)", 7, "BE", ""),
    R("libs/assessment/src/policies/attempt-transitions.policy.ts", "AttemptTransitions", "table", 7, "BE", "06-X-03, 12-06"),
    R("libs/assessment/src/interfaces/assessment-settings.interface.ts", "AssessmentSettings", "(interface)", 7, "BE", ""),
    R("libs/assessment/src/services/assessment-settings-reader.service.ts", "AssessmentSettingsReader", "read", 7, "BE", "", "", "new", "Other epics read quiz settings through the tenant settings reader, not this class."),
    R("libs/assessment/src/policies/pass-mark.policy.ts", "PassMarkPolicy", "isPassed, percentOf", 7, "BE", "06-X-03"),
    R("libs/assessment/src/policies/retry.policy.ts", "RetryPolicy", "triesLeft, assertTriesLeft", 7, "BE", "15-01"),
    R("config/assessment.ts", "AssessmentConfig", "defaults", 7, "BE", "", "", "new"),
    R("libs/assessment/src/module.ts", "AssessmentModule", "providers", 7, "BE", "", "", "extend"),
    R("libs/assessment/src/index.ts", "AssessmentIndex", "exports", 7, "BE", "", "", "extend"),
    R("tests/rbac/assessment.rbac.ts", "AssessmentRbacEntries", "register", 7, "BE", "06-X-01"),
    R("tests/tenancy/assessment.tenancy.ts", "AssessmentTenancyEntries", "register", 7, "BE", "06-X-02"),
], steps=[
    ("AssessmentSettingsReader.read", "1 TenantSettingsReader.read through the tenant filter (never from the request). 2 Fill any empty value from AssessmentConfig.defaults (10 questions, pass mark 70 percent, no tries limit, no timer) {blue}to confirm{/blue}. 3 Return the typed AssessmentSettings: question count, pass mark, tries limit, vehicle types, right-answer display switch. A stored result is never changed when a setting changes.", "TenantSettingsReader.read, AssessmentConfig.defaults"),
    ("RetryPolicy.assertTriesLeft", "Throw TriesUsedException when a limit is set and the attempts used reach it; no limit means unlimited retakes (K-D21, {blue}a limit is a tenant setting, off for the first tenant{/blue}).", "none"),
    ("QuizAttemptRepository.findOwned / lockOwned", "Every query is built from QuizAttemptModel through BaseModel.forTenant and adds the customer id of the session; lockOwned adds a row lock (select for update).", "BaseModel.forTenant, TenantContext.requireTenant"),
    ("AttemptTransitions.table", "Allowed steps: IN_PROGRESS to SUBMITTED, IN_PROGRESS to CLOSED, SUBMITTED to PASSED, SUBMITTED to NOT_PASSED. Nothing else.", "StatusTransitionPolicy.assertAllowed"),
])

SLICES[8] = dict(story=8, title="Hazard perception check (later phase, TBD-Future)", rows=[
    R(SVC + "hazard-scoring.service.ts", "HazardScoringService", "scoreTap, scoreClip, total", 8, "BE", "", "TBD-CUS06-07", "new", "Called by the later hazard check route."),
    R("libs/assessment/src/policies/hazard-score.policy.ts", "HazardScorePolicy", "pointsFor", 8, "BE", ""),
    R("libs/assessment/src/ports/hazard-clip-reader.port.ts", "HazardClipReaderPort", "hazardStartMs", 8, "BE", ""),
    R("libs/assessment/src/errors/tap-invalid.exception.ts", "TapInvalidException", "toBody", 8, "BE", ""),
], steps=[
    ("HazardScoringService.scoreTap", "1 HazardClipReaderPort.hazardStartMs(clipId). 2 HazardScorePolicy.pointsFor(tapMs, hazardStartMs): zero before the hazard start, higher the earlier the tap {blue}Suggested - to confirm: linear from full points at the start to zero at the end of a window{/blue}. 3 Refuse a negative or non-numeric time (TapInvalidException). Scores are computed and stored by the platform (FR-029.1).", "HazardClipReaderPort.hazardStartMs, HazardScorePolicy.pointsFor"),
], note="No screen is drawn and no operation exists in the contract. The class is designed behind a port and a stand-in clip reader so that the rules are not lost; the tables are not created in phase 1. The hazard pass is not a condition of the certificate in the MVP.")

SLICES[9] = dict(story=9, title="Awareness check: five questions before, after and 30 days after (later phase, TBD-Future)", rows=[
    R(SVC + "awareness-check.service.ts", "AwarenessCheckService", "dueMoment, questions, record, figures", 9, "BE", "", "TBD-CUS06-08", "new", "The reports epic reads figures per dealer and against control dealers."),
    R("libs/assessment/src/ports/awareness-question-reader.port.ts", "AwarenessQuestionReaderPort", "five", 9, "BE", ""),
    R("libs/assessment/src/errors/awareness-moment-invalid.exception.ts", "AwarenessMomentInvalidException", "toBody", 9, "BE", ""),
], steps=[
    ("AwarenessCheckService.dueMoment / record", "1 Work out the due moment (before the programme, after it, 30 days after) from the customer's dates. 2 AwarenessQuestionReaderPort.five. 3 Store the answers with the moment (AwarenessMomentInvalidException for a moment that is not due). 4 figures: counts per moment for the reports epic. {blue}FR-032 is not in the team's feature list; the customer must accept or remove it{/blue}.", "AwarenessQuestionReaderPort.five"),
], note="No screen and no operation exist yet. Reports per dealer belong to the reports epic (FR-043).")

SLICES[10] = dict(story=10, title="Introduction screen (CUS-11)", rows=[
    R("frontend/src/app/(customer)/quiz/page.tsx", "QuizIntroRoute", "render", 10, "FE", ""),
    R("src/features/assessment/components/AssessmentIntroPage/AssessmentIntroPage.tsx", "AssessmentIntroPage", "render", 10, "FE", "11-03"),
    R("src/features/assessment/components/FactCard/FactCard.tsx", "FactCard", "render", 10, "FE", ""),
    R("src/features/assessment/components/IntroActions/IntroActions.tsx", "IntroActions", "render", 10, "FE", "11-03"),
    R("src/features/assessment/hooks/useAssessmentSummary.ts", "useAssessmentSummary", "query", 10, "FE", ""),
    R("src/features/assessment/hooks/useStartAttempt.ts", "useStartAttempt", "mutate", 10, "FE", "11-03"),
    R("src/features/assessment/hooks/assessment.keys.ts", "assessmentKeys", "all, summary, attempt, result", 10, "FE", ""),
    R("src/features/assessment/services/assessment.service.ts", "assessmentService", "getSummary, startAttempt", 10, "FE", ""),
    R("src/features/assessment/types/assessment.types.ts", "AssessmentTypes", "(types)", 10, "FE", ""),
    R("frontend/resources/en/assessment.ts", "AssessmentTextEn", "(texts)", 10, "FE", ""),
    R("frontend/resources/hi/assessment.ts", "AssessmentTextHi", "(texts)", 10, "FE", ""),
    R("src/constants/addressMap.ts", "AddressMap", "routes", 10, "FE", "", "", "extend"),
], hf=dict(states="CUS-11 main view; Quiz in progress; Quiz already passed (3 states).", blocks=[
    ("Header: tenant logo, programme name, EN / हिं switch, menu", "CustomerFrame (LLD-EPIC-CUS-02)", "cited, not drawn here"),
    ("Title and assistant line (Mitra, AI assistant)", "AssistantCard (LLD-EPIC-CUS-04) inside AssessmentIntroPage", "text from useText()"),
    ("Four fact cards: 10 questions, three answers, no timer, you can skip, pass mark 7 of 10", "FactCard (one per fact)", "numbers come from the summary, never typed in the component (F19)"),
    ("Source line (question bank)", "AssessmentIntroPage", "{blue}the HF page says 40 questions, the epic says 431: the number is not shown from the page text{/blue}"),
    ("Three button sets: Start the quiz | Continue where I stopped and Start again | Passed: View result", "IntroActions", "chosen by `status`; Start is hidden when no tries are left"),
    ("Ask Mitra button", "AskButton (LLD-EPIC-CUS-04)", "cited"),
]), steps=[
    ("useStartAttempt.mutate", "Create one Idempotency-Key per tap (SecureRandom of the browser), disable the button while the call runs (**control**: a double tap sends the same key), call assessmentService.startAttempt and open the first question.", "assessmentService.startAttempt"),
])

SLICES[11] = dict(story=11, title="One question at a time (CUS-12)", rows=[
    R("frontend/src/app/(customer)/quiz/[number]/page.tsx", "QuizQuestionRoute", "render", 11, "FE", ""),
    R("src/features/assessment/components/QuizQuestionPage/QuizQuestionPage.tsx", "QuizQuestionPage", "render", 11, "FE", "12-05"),
    R("src/features/assessment/components/QuestionPicture/QuestionPicture.tsx", "QuestionPicture", "render", 11, "FE", ""),
    R("src/features/assessment/components/OptionList/OptionList.tsx", "OptionList", "render", 11, "FE", "12-05"),
    R("src/features/assessment/components/QuestionProgress/QuestionProgress.tsx", "QuestionProgress", "render", 11, "FE", ""),
    R("src/features/assessment/hooks/useAttempt.ts", "useAttempt", "query", 11, "FE", ""),
    R("src/features/assessment/hooks/useSaveAnswer.ts", "useSaveAnswer", "mutate", 11, "FE", ""),
    R("src/features/assessment/schemas/answerSchema.ts", "answerSchema", "parse", 11, "FE", ""),
    R("src/features/assessment/store/quiz.store.ts", "QuizStore", "setCurrent, setPending", 11, "FE", ""),
    R("src/features/assessment/services/assessment.service.ts", "assessmentService", "getAttempt, saveAnswer", 11, "FE", "", "", "extend"),
], hf=dict(states="CUS-12 main view; Answer chosen; Question skipped; Opened from the review (4 states).", blocks=[
    ("Header and assistant line", "CustomerFrame, AssistantCard (cited)", "back arrow goes to the previous question"),
    ("Progress bar `Question 1 of 10`", "QuestionProgress", "from the attempt, not the device"),
    ("Question text", "QuizQuestionPage through OutputEncoder", "markup in a question is shown as text (AC-SEC-CUS-12-05)"),
    ("Question picture (sign)", "QuestionPicture", "address from the attempt; {blue}HF pictures are about 100 px wide, larger ones are asked from the tenant{/blue}"),
    ("Three options", "OptionList (one radio per option, position 1 to 3)", "chosen option marked; skipped marker stays light until answered"),
    ("Clear my answer, Next, Skip this question, Back on the first question", "QuizQuestionPage actions", "{blue}Clear my answer and Back are on the HF page or the epic but not both: shown as text buttons, to confirm (TBD-CUS06-11){/blue}"),
    ("Ask Mitra button", "AskButton (cited)", "cited"),
]), steps=[
    ("useSaveAnswer.mutate", "On Next or Skip call assessmentService.saveAnswer(attemptId, questionId, option or null) with a new Idempotency-Key; validate with answerSchema first; on failure keep the choice on screen and show the save error (offline handling is the offline queue of EPIC-CUS-02).", "answerSchema.parse, assessmentService.saveAnswer"),
])

SLICES[12] = dict(story=12, title="Check all answers and submit (CUS-13)", rows=[
    R("frontend/src/app/(customer)/quiz/review/page.tsx", "ReviewRoute", "render", 12, "FE", ""),
    R("src/features/assessment/components/ReviewPage/ReviewPage.tsx", "ReviewPage", "render", 12, "FE", "13-01"),
    R("src/features/assessment/components/ReviewAnswerRow/ReviewAnswerRow.tsx", "ReviewAnswerRow", "render", 12, "FE", ""),
    R("src/features/assessment/components/SubmitConfirmDialog/SubmitConfirmDialog.tsx", "SubmitConfirmDialog", "render", 12, "FE", ""),
    R("src/features/assessment/hooks/useSubmitAttempt.ts", "useSubmitAttempt", "mutate", 12, "FE", "13-01"),
    R("src/features/assessment/services/assessment.service.ts", "assessmentService", "submit", 12, "FE", "", "", "extend"),
], hf=dict(states="CUS-13 main view; All answered; Some skipped; Confirm dialog (4 states).", blocks=[
    ("Header, assistant line, Ask Mitra", "cited components", "-"),
    ("Counts `8 Answered`, `2 Skipped` and the rule `Skipped questions count as wrong`", "ReviewPage", "counts from the attempt"),
    ("List of questions with the chosen option or `Skipped`", "ReviewAnswerRow", "tap opens question n (state Opened from the review)"),
    ("Submit button and confirm dialog (Submit anyway, Go back)", "SubmitConfirmDialog", "shown only when some are skipped; {blue}HF words, not the epic's confirm and cancel{/blue}"),
]), steps=[
    ("useSubmitAttempt.mutate", "Keep one Idempotency-Key for the whole submit action and send it again unchanged after a network failure (**control**: the server scores once); the attempt stays IN_PROGRESS after a failure so the customer can submit again; on 409 ATTEMPT_CLOSED open the result.", "assessmentService.submit"),
])

SLICES[13] = dict(story=13, title="Passed result and the way to the certificate (CUS-14)", rows=[
    R("frontend/src/app/(customer)/quiz/result/page.tsx", "ResultRoute", "render", 13, "FE", ""),
    R("src/features/assessment/components/ResultPassedPage/ResultPassedPage.tsx", "ResultPassedPage", "render", 13, "FE", "14-04"),
    R("src/features/assessment/components/ScoreRing/ScoreRing.tsx", "ScoreRing", "render", 13, "FE", ""),
    R("src/features/assessment/components/ResultBreakdown/ResultBreakdown.tsx", "ResultBreakdown", "render", 13, "FE", ""),
    R("src/features/assessment/components/LessonsToRevisitList/LessonsToRevisitList.tsx", "LessonsToRevisitList", "render", 13, "FE", ""),
    R("src/features/assessment/hooks/useResult.ts", "useResult", "query", 13, "FE", ""),
    R("src/features/assessment/services/assessment.service.ts", "assessmentService", "getResult", 13, "FE", "", "", "extend"),
], hf=dict(states="CUS-14 main view; Opened without a quiz: sample result 80 percent (2 states; the sample is a review aid and is not built).", blocks=[
    ("Header and `Well done, <first name>! You passed.`", "ResultPassedPage", "first name from the session profile"),
    ("Ring `80%`, `You passed`, `8 out of 10 correct`, pass mark line", "ScoreRing, ResultBreakdown", "percent worked out from the stored counts; never from the device (AC-SEC-CUS-14-04)"),
    ("Correct, Wrong, Skipped (counted as wrong)", "ResultBreakdown", "own number for skipped"),
    ("Lessons to revisit (Helmet tips, Hazard scenarios)", "LessonsToRevisitList", "shown on the passed result too, as the HF page does {blue}(to confirm){/blue}"),
    ("Buttons: Get my certificate, Back to home", "ResultPassedPage", "Get my certificate opens the certificate screen of EPIC-CUS-07"),
]))

SLICES[14] = dict(story=14, title="Not-passed result, lessons to look at again, try again (CUS-15)", rows=[
    R("src/features/assessment/components/ResultNotPassedPage/ResultNotPassedPage.tsx", "ResultNotPassedPage", "render", 14, "FE", "15-01"),
    R("frontend/src/app/(customer)/quiz/result/page.tsx", "ResultRoute", "render", 14, "FE", "", "", "extend"),
], hf=dict(states="CUS-15 main view; Opened without a quiz: sample result 50 percent; Retry limit reached (3 states).", blocks=[
    ("Score `60%`, `Not passed yet`, `6 out of 10 correct`", "ScoreRing, ResultBreakdown (shared with slice 13)", "-"),
    ("Assistant line `Not there yet ... but you are close`", "AssistantCard (cited)", "kind wording, never a licence or a riding test (FR-029.3)"),
    ("Lessons to look at again with counts", "LessonsToRevisitList (shared)", "-"),
    ("Note `no limit and no waiting time`", "ResultNotPassedPage", "shown only while no limit is set"),
    ("Try the quiz again", "ResultNotPassedPage", "calls useStartAttempt; hidden or off in the Retry limit reached state; {blue}HF still lists it, this LLD switches it off{/blue}"),
]))

SLICES[15] = dict(story=15, title="30-day awareness message, only with consent (later phase, TBD-Future)", rows=[
    R("apps/background-worker/src/processors/awareness-message.processor.ts", "AwarenessMessageProcessor", "handle", 15, "BE", "06-X-06", "TBD-CUS06-14"),
    R("apps/background-worker/src/messages/awareness-message.message.ts", "AwarenessMessage", "(message shape)", 15, "BE", ""),
], steps=[
    ("AwarenessMessageProcessor.handle", "1 AwarenessCheckService.dueMoment lists customers whose 30-day check is due. 2 ConsentReaderPort: skip those without a messages choice (**control**: only after consent). 3 Write one message job per customer through OutboxWriter.add with a link and no score or personal data. 4 OutboxDispatcher sends through MessageConnectorPort with OutsideCallClient (time limit, back-off, breaker). 5 After the stated number of failures the job goes to the dead-letter state and a security-event line is emitted.", "AwarenessCheckService.dueMoment, OutboxWriter.add, OutsideCallClient.call, SecurityEventEmitter.emit"),
], note="Later phase: no screen and no operation exist yet. The channel and sender are not agreed; the tenant's own connector is used (FR-052).")

CONTRACTS = [
    ("API-ASM-01 Quiz introduction", "US-CUS06-001", "Controller method `getSummary`, service `AttemptSummaryService`"),
    ("API-ASM-02 Start or retake", "US-CUS06-002", "`startAttempt`, `QuizDrawService`"),
    ("API-ASM-03 Attempt so far", "US-CUS06-003", "`getAttempt`, `AttemptService.getForCustomer`"),
    ("API-ASM-04 Save or skip an answer", "US-CUS06-004", "`saveAnswer`, `AttemptService.saveAnswer`"),
    ("API-ASM-05 Submit and score", "US-CUS06-005", "`submitAttempt`, `SubmitAttemptService`"),
    ("API-ASM-06 Result", "US-CUS06-006", "`getResult`, `ResultService`"),
    ("API-AUTH-03 sign-in session, API-AUTH-10 language", "US-CUS01-005, US-CUS01-006", "Session and language come from the session; nothing is redefined"),
    ("API-PRG-06 stage completion", "US-CUS03-006", "Read through `StageCompletionReaderPort`"),
    ("Certificate issue", "US-CUS07-001", "Called through `CertificateIssuerPort` inside the submit transaction"),
    ("Hazard check and awareness check operations", "none yet (TBD-CUS06-07, TBD-CUS06-08)", "Classes designed behind ports; no controller"),
]

CONTROLS = {
    "11-01": ("AssessmentController", "getSummary", 1, "SessionGuard", None),
    "06-X-01": ("AssessmentController", "getSummary", 1, "RouteGuard and RequirePermission", None),
    "11-02": ("AttemptSummaryTransformer", "toView", 1, "ResponseMapper", None),
    "11-03": ("AssessmentController", "startAttempt", 2, "IdempotencyInterceptor", None),
    "11-04": ("AssessmentController", "startAttempt", 2, "RateLimitGuard", None),
    "15-04": ("AssessmentController", "startAttempt", 2, "RateLimitGuard", None),
    "12-01": ("AttemptTransformer", "toAttemptView", 2, "ResponseMapper", None),
    "15-01": ("QuizDrawService", "start", 2, None, None),
    "12-02": ("AttemptService", "getForCustomer", 3, "BaseModel", None),
    "12-07": ("QuestionPictureLinker", "addressFor", 3, "DownloadPermissionGuard", None),
    "12-08": ("AssessmentController", "getAttempt", 3, "SessionGuard", None),
    "12-04": ("SaveAnswerDto", "schema", 4, "StrictValidationPipe", None),
    "12-03": ("AttemptService", "saveAnswer", 4, None, None),
    "12-06": ("AttemptTransitions", "table", 7, "StatusTransitionPolicy", None),
    "13-01": ("AssessmentController", "submitAttempt", 5, "IdempotencyInterceptor", None),
    "13-02": ("QuizAttemptRepository", "lockOwned", 7, None, None),
    "13-03": ("SubmitAttemptService", "submit", 5, "StatusTransitionPolicy", None),
    "13-04": ("SubmitAnswersDto", "schema", 5, "StrictValidationPipe", None),
    "13-05": ("SubmitAttemptService", "submit", 5, "BaseModel", None),
    "13-06": ("SubmitAttemptService", "submit", 5, "TransactionHelper", None),
    "13-07": ("SubmitAttemptService", "submit", 5, "AuditWriter", None),
    "06-X-03": ("AttemptTransitions", "table", 7, "StatusTransitionPolicy", None),
    "06-X-05": ("QuizAttemptRepository", "markSubmitted", 7, None, None),
    "14-04": ("ScoringService", "score", 5, None, None),
    "14-01": ("ResultService", "read", 6, "BaseModel", None),
    "15-02": ("ResultService", "read", 6, "BaseModel", None),
    "14-02": ("ResultTransformer", "toView", 6, "ResponseMapper", None),
    "14-03": ("AssessmentController", "getResult", 6, "NoStoreInterceptor", None),
    "15-03": ("LessonRevisitBuilder", "build", 5, None, None),
    "06-X-04": ("AnswerKeyLeakTest", "assertNoKey", 6, "LogMasker", None),
    "06-X-07": ("AssessmentController", "getResult", 6, "StandardErrorFilter", None),
    "06-X-02": ("QuizAttemptRepository", "findOwned", 7, "BaseModel and TenantContext", None),
    "12-05": ("QuizQuestionPage", "render", 11, "OutputEncoder", None),
    "06-X-06": ("AwarenessMessageProcessor", "handle", 15, None, None),
}

NA = {
    "A06": "no new library is added by this epic; the dependency checks run in the build for the whole project (LLD-EPIC-PLT-01) and no criterion of the stories names one",
    "A08": "no file upload and no signed update in this epic; question pictures are delivered by the file services of the files epic",
    "A10": "no call to another address on a customer's behalf in phase 1; the later awareness message uses OutsideCallClient (LLD-EPIC-PLT-01) and no criterion of the stories names it",
}

NEEDS = [
    ("Tenant quiz settings (number, pass mark, tries, vehicle types)", "TBD-Future (settings screens phase 2, TBD-CUS06-02); the tenant settings reader is in the tenant epic", "Slice 7", "`TenantSettingsReader`", "`InMemoryTenantSettings`"),
    ("Published questions and their right options", "TBD-Future (question bank epic CNT-02)", "Slices 1, 2, 3, 5", "`QuestionReaderPort`", "`AssessmentPortStandIns.questionReader`"),
    ("Stage completion (API-PRG-06)", "TBD-Future (programme epic CUS-03)", "Slice 5", "`StageCompletionReaderPort`", "`AssessmentPortStandIns.stageCompletion`"),
    ("Lesson titles", "TBD-Future (CUS-03 or CNT-01)", "Slices 5, 6", "`LessonTitleReaderPort`", "`AssessmentPortStandIns.lessonTitles`"),
    ("Certificate issue (US-CUS07-001)", "Written (EPIC-CUS-07, same set)", "Slice 5", "`CertificateIssuerPort`", "`AssessmentPortStandIns.certificateIssuer`"),
    ("Question picture address (API-FIL-02/03)", "TBD-Future (files epic CNT-01); {blue}TBD-CUS06-03 picture operation{/blue}", "Slice 3", "`FileAddressPort`", "`AssessmentPortStandIns.fileAddress`"),
    ("Session and language (API-AUTH-03, 10)", "Confirmed (CUS-01)", "All routes", "`SessionGuard`, session claims", "Test session"),
    ("Consent and message connector", "TBD-Future (CUS-01, INT-02)", "Slice 15", "ports", "Stand-ins that refuse"),
]

NEEDED_BY = "EPIC-CUS-07 (certificate) reads the stored result through `AttemptSummaryService.summarise` and receives the submit call through `CertificateIssuerPort`. EPIC-CUS-03 and the reports epic read results and awareness figures. EPIC-CUS-02 shows scores in the progress view (API-PRG-02) from the stored result. The question bank epic (CNT-02) implements `QuestionReaderPort`."

RISKS = [
    ("The question bank port is not ready when the quiz is built", "Draw and score cannot be run against real questions", "Stand-in with seeded questions; contract test of the port written once for both sides"),
    ("Certificate issue fails inside the submit transaction", "A pass would not be stored", "By design the whole submit is rolled back and the customer submits again (AC-SEC-CUS-13-06); {blue}to confirm with the tenant{/blue}"),
    ("A customer double-taps Submit while offline", "Duplicate calls", "One Idempotency-Key per action and the row lock; the server scores once"),
    ("The HF page text and the epic text differ (question count, buttons)", "Rework at review", "Texts come from `resources/`; the open points of section 11 list each difference"),
]

ORDER = [
    ("1", "Tables, models, repositories, settings reader, policies, status table, ports and stand-ins", "7", "LLD-EPIC-PLT-01 classes"),
    ("2", "Introduction and draw (back end)", "1, 2", "step 1"),
    ("3", "Attempt so far and save an answer", "3, 4", "step 2"),
    ("4", "Scoring, submit and result", "5, 6", "steps 2 and 3; CertificateIssuerPort stand-in"),
    ("5", "Screens CUS-11 to CUS-15", "10, 11, 12, 13, 14", "steps 2 to 4 (screens can start on the contract and a mock server)"),
    ("6", "Later phase: hazard check, awareness check, 30-day message", "8, 9, 15", "step 1; no deadline"),
]

TESTS_E2E = "5 journeys: pass first time, fail then retry, skip and review, tries limit reached, two-tap submit"
TESTS_WF = "WF-W8 (quiz and certificate) and IT-ASM-CRT (submit issues the certificate)"

OPEN = [
    ("P-1", "Tries limit and waiting time between tries (K-D21)", "Unlimited retakes by default; a limit is a tenant setting, off for the first tenant until it answers"),
    ("P-2", "Pass mark and number of questions", "10 questions, 7 of 10 (70 percent) as tenant settings, from `AssessmentConfig.defaults` until the settings exist"),
    ("P-3", "Keeping time of an unsubmitted attempt (P-9 of the stories)", "7 days; older attempts count as not started"),
    ("P-4", "Option id as the position 1, 2, 3 (contract types it as a string)", "Accept: the position is the id; shuffling shows other positions but the stored right position is the one scored"),
    ("P-5", "Submit body carries answers although each is saved on tap", "The server scores the stored answers and refuses a body naming a question or option not in the attempt"),
    ("P-6", "Certificate issue failing rolls the submit back", "Accept; the customer submits again with the same key"),
    ("P-7", "Where the ports are implemented (question bank, stage completion, lesson titles)", "By the owner epics as listed in section 3.4; a contract test written once"),
    ("P-8", "Address of the quiz pages (`/quiz` group) and the place of the Hindi and English texts (`frontend/resources` or `src/resources`)", "Use `ROUTES` in `addressMap.ts` and `frontend/resources/<language>/assessment.ts`; the owner of the shell confirms"),
    ("P-9", "Hazard check and awareness check have no contract and no screen", "Keep the classes behind ports; do not build the tables until the customer accepts FR-028 and FR-032"),
    ("P-10", "Question count text (40 on the HF page, 431 in the bank)", "Show the number set by the tenant, not a number typed in the page"),
]
