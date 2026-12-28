# LLD · EPIC-CNT-02 Quiz question bank and import

**Version 0.1** · 29 Dec 2026 · Draft for review · Pass 1 (design only; pseudo-code comes after acceptance)  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose, scope, status

This is the Low-Level Design of **EPIC-CNT-02**, the quiz question bank and its import. It designs the question list with counts and combined filters, adding, opening and saving a question with its options and correct answer, the review, publish and archive steps with the named approver, the question-bank **template**, the **check** of a spreadsheet (and an optional zip of pictures) before anything is saved, and the **load** of a checked file as drafts. The question reader that the customer quiz needs (published questions and their right options) is a read service written here. The back end is phase 1; the three screens (CNT-29 question bank, CNT-30 question editor, CNT-40 import) are phase 2.

| Item | Value |
|---|---|
| Stories | 8 (5 back-end stories of phase 1, 3 screen stories of phase 2): US-CNT02-001 to US-CNT02-008 |
| Epic criteria | 28 (AC-SEC-CNT02-nn), all placed in section 7a and in a slice; codes with no control are N/A with a reason |
| Contracts owned | API-CNT-12 to 17 (questions) and API-CNT-30 to 33 (import check, report, load, template); uses API-FIL-01 to 03 of EPIC-CNT-01 |
| Screens | CNT-29 Quiz question bank, CNT-30 Question editor, CNT-40 Import a question bank |
| Sources read | The epic, its stories and contracts; the high-fidelity pages named in the stories; the LLD of EPIC-PLT-01 (platform security classes); the project structure v0.6; the back-end and front-end scaffold; the HLD and the API rules |
| Status | Draft v0.1 for review |

**Documents that do not exist yet.** There is **no coding and documentation standard** and **no foundation data model** in this project (those steps were deferred). So: (1) the limits of this LLD are taken from the skill, **250 lines per class and 30 lines per method**; (2) the data this epic needs is listed in section 5, marked {blue}Suggested - to confirm{/blue}, and moves into the foundation data model when that step is done.

**Paths.** Back-end paths start at `source-code/backend`, front-end paths at `source-code/frontend`, `docs/` is at the repository root. The security controls are reused from the platform security classes (LLD-EPIC-PLT-01, the table in its section 3 named *Platform security classes (reuse register)*); this LLD never redesigns them.

## 2. Approach in plain words

- **Reuse first.** Security controls come from the platform register (LLD-EPIC-PLT-01); the shared content rules (versions, Hindi rule, publish right, file links, template loader, language counter) come from LLD-EPIC-CNT-01. This LLD writes only what is specific to questions and imports.
- **One library.** All classes sit in `libs/content` with the other content epics. The slow work (check and load of a file) is a **job** (rule B16) run through the queue and job-status classes of LLD-EPIC-PLT-02, not an own outbox processor.
- **Thin controllers, small classes.** A controller has a route, a permission, a DTO and one service call. A class stays within 250 lines and a method within 30. Only repositories touch the database (B5).
- **Versions are never overwritten (T5).** Saving a question writes a new version row with its options; publishing marks one version as published. Archive retires the question and keeps every version.
- **Nothing half-loaded.** The check writes only a report. The load writes every question as Draft in one transaction (`TransactionHelper.run`); one failed write undoes all of them.
- **The server decides.** The right option of a question is returned to the editor only; the customer-side reader (`PublishedQuestionReader.keysFor`) is called by the scoring service alone (LLD-EPIC-CUS-06).
- **Ports of other epics are implemented, not redefined.** The adapter that gives `QuestionReaderPort` of the assessment library belongs in the assessment library (rule B3, point P-4); this epic gives the read service it calls.
- **Assume, never block.** The Hindi-required setting, the restore of an archived question, the Hindi-missing filter and the picture-and-zip intake are reached through ports or fields with stand-ins (TBD-CNT02-01 to 04).

## 3. Reuse and change register

### 3.1 What exists in the source today

| Item | What is there | Action | Why |
|---|---|---|---|
| backend/libs/content | `src/index.ts` and `src/module.ts`; LLD-EPIC-CNT-01 adds stage, lesson, file and rule classes | Extend | Models, repositories, services, policies, ports, errors of questions and imports |
| backend/apps/admin-api | `main.ts`, `module.ts`, folders `controllers dtos guards interceptors services transformer` | Extend | `controllers/content/` for question and import controllers (B15) |
| backend/apps/background-worker | `main.ts`, `module.ts`, `services/.gitkeep`; LLD-EPIC-PLT-02 adds `processors/` and `JobConsumer` | Extend | Two handlers registered by message type: import check and import load |
| backend/migrations/ | Only `.gitkeep` | Extend | Five migrations (question, question_version, question_option, review_step, question_import, missing_question) |
| backend/tests/api | Only `.gitkeep` | Extend | Scenarios of questions and imports added to the content cross-check of EPIC-CNT-01 |
| frontend/src/features/content | `components hooks schemas services types` and `index.ts`; EPIC-CNT-01 adds the lesson screens | Extend | Components, hooks and services of CNT-29, CNT-30, CNT-40 (the stories name `features/admin-content`, point P-2) |
| frontend/src/components/shared | Empty; `PictureField` is added by EPIC-CNT-01 | Use | `PictureField` (CNT-01) for the question picture; shared set `ConsoleShell`, `ConfirmDialog`, `StateMessage`, `Pill` cited, not designed here |

### 3.2 Platform and domain

Everything in this epic is **domain** (content library). No platform security class is changed. One platform class is missing: a **safe archive reader** (limits on entry count, size, nesting and paths of a zip file), needed by the picture zip; it is written here as `PictureZipReader` and named in point P-3 for the platform owner to adopt.

### 3.3 Story hint and class name

The stories name classes and libraries in their hints. Where this LLD uses another name or folder, the table says why (the structure v0.6 has no library named in the hint).

| Story hint | Class or place in this LLD | Reason |
|---|---|---|
| QuestionService (stories: owns create, open, save, publish, archive) | QuestionService (create, open, save) and QuestionLifecycleService (send for review, publish, archive) | Keeps each class under 250 lines; `ReviewStepRecorder` keeps its story name |
| QuestionFilterQuery (story) | QuestionFilterQuery in `libs/content/src/services/` | Same name, plus `QuestionListPolicy` for the allowed names and the page size |
| Question reader for the customer quiz (EPIC-CUS-06 says content implements `QuestionReaderPort`) | `PublishedQuestionReader` (count, drawable, byVersions, keysFor) in `libs/content`; adapter written in the assessment library | Rule B3: content cannot import the assessment library (point P-4) |
| Spreadsheet and zip limits (stories: platform) | `PlainDataReader` (platform) for the spreadsheet; `PictureZipReader` (new, point P-3) for the zip | No platform class exists for archives |
| Outbox and worker (stories) | Queue, message envelope and job status of LLD-EPIC-PLT-02, with handlers `QuestionImportCheckHandler` and `QuestionImportLoadHandler` | PLT-02 owns the queue; this epic registers two handlers |
| QuestionBankPage, QuestionEditorPage, ImportPage (frontend features/admin-content) | Same page names in `features/content` | Feature name follows the FRD module (F17) |
| Question, option and review records | `question`, `question_version`, `question_option`, `review_step`, `question_import`, `missing_question` tables | Options are rows of their own so that the options of every version are kept (T5) |

### 3.4 Classes of this epic that other epics use (reuse register)

Names, folders and methods in this table are stable once the LLD is accepted; a later epic never renames them. Columns: class, folder, methods, how another epic uses it, sub-task.

| Class | Folder | Methods | How another epic uses it | Sub-task |
|---|---|---|---|---|
| QuestionRepository | `backend/libs/content/src/repositories/question/` | listPage, countByFilter, findForTenant, insert, update, setStatus, nextNumber | Not called by another epic; use PublishedQuestionReader. | ST-CNT02-001-BE-04 |
| QuestionFilterQuery | `backend/libs/content/src/services/` | list, tiles | Not called by another epic. | ST-CNT02-001-BE-08 |
| QuestionOptionRules | `backend/libs/content/src/policies/` | assertOptions, assertCorrect, assertVehicleType | Not called by another epic. | ST-CNT02-002-BE-02 |
| VehicleTypeListPort | `backend/libs/content/src/ports/` | allowed | Implemented over `VehicleModelService.types` of LLD-EPIC-CNT-03 (ST-CNT03-007-BE-05); only `QuestionOptionRules` calls it. | ST-CNT02-002-BE-04 |
| QuestionTransitions | `backend/libs/content/src/policies/` | table | Table of allowed steps for questions; the restore row is switched off (TBD-CNT02-02). | ST-CNT02-003-BE-02 |
| PublishedQuestionReader | `backend/libs/content/src/services/` | count, drawable, byVersions, keysFor | The assessment library binds its `QuestionReaderPort` and `AwarenessQuestionReaderPort` to this class in its own adapter (LLD-EPIC-CUS-06); only the scoring service reads `keysFor` (the right option). | ST-CNT02-003-BE-06 |
| QuestionLanguageCountSource | `backend/libs/content/src/services/` | countMissing | Registered with `PublishedContentCounter` (CNT-01): published questions with no Hindi text. | ST-CNT02-003-BE-07 |
| QuestionReadinessSource | `backend/libs/content/src/services/` | countPublished | EPIC-TEN-01 readiness reads counts through it (point P-8). | ST-CNT02-003-BE-08 |
| QuestionTemplatePartLoader | `backend/libs/content/src/services/` | part, load | Registered with `ContentImportLoader` (CNT-01); the starting-content load of a tenant writes its questions through it. | ST-CNT02-005-BE-06 |

### 3.5 Platform classes this epic reuses (from LLD-EPIC-PLT-01)

| Platform class | Folder | Used in slices | Criteria served here |
|---|---|---|---|
| RouteGuard | `backend/libs/security/src/guards/` | 1, 2, 4, 5 | 3 |
| HolderPolicy | `backend/libs/security/src/policies/` | 3 | 1 |
| RequirePermission | `backend/libs/security/src/decorators/` | 1, 3 | 3 |
| TenantContext | `backend/libs/database/src/` | 3, 4 | 0 |
| BaseModel | `backend/libs/database/src/models/` | 1 | 3 |
| AccessDeniedException | `backend/libs/security/src/errors/` | 3 | 0 |
| TenancyProbe | `backend/tests/tenancy/` | - | 1 |
| StrictValidationPipe | `backend/libs/core/src/pipes/` | 2 | 1 |
| SortFilterWhitelist | `backend/libs/core/src/services/` | 1 | 1 |
| PlainDataReader | `backend/libs/core/src/services/` | 4 | 1 |
| SearchTerm | `backend/libs/database/src/utils/` | 1 | 1 |
| OutputEncoder | `frontend/src/components/shared/OutputEncoder/` | 6, 7 | 3 |
| FileChecker | `backend/libs/infrastructure/src/services/` | - | 2 |
| FileStore | `backend/libs/infrastructure/src/services/` | 4 | 1 |
| ChecksumGuard | `backend/libs/infrastructure/src/services/` | 4 | 1 |
| StatusTransitionPolicy | `backend/libs/core/src/policies/` | 3 | 2 |
| IdempotencyInterceptor | `backend/libs/core/src/interceptors/` | 2, 3, 5 | 2 |
| TransactionHelper | `backend/libs/database/src/services/` | 2, 3, 4, 5 | 2 |
| RateLimitGuard | `backend/libs/security/src/guards/` | 1, 4 | 2 |
| RequestLimitsPolicy | `backend/libs/security/src/policies/` | 1, 4 | 2 |
| ResponseMapper | `backend/libs/core/src/services/` | 1 | 2 |
| StandardErrorFilter | `backend/libs/core/src/filters/` | 2 | 0 |
| AuditWriter | `backend/libs/audit/src/services/` | 2, 3, 4, 5 | 4 |
| AuditChainVerifier | `backend/libs/audit/src/services/` | 2 | 1 |

## 3a. Libraries from the HLD

Added in sprint S20.1 (HLD v3; `docs/foundation/stack-map.json`; check: `check_stack.py`). A library here is not hand-made and not swapped without the owner's decision.

| Concern | Library | How this epic uses it |
|---|---|---|
| Data access | `objection` 3 on `knex` 3, `pg` | Models extend the ORM base model; a repository keeps its contract and its `database.ts` uses Knex. No hand-written SQL interface, no Prisma |
| Request checks | `class-validator`, `class-transformer` | DTOs; unknown fields refused |
| API description | `@nestjs/swagger` | Controllers and DTOs; the contract file stays the source |
| Logging | `nestjs-pino` | JSON lines with tenant and request id; masked |
| Server data on screens | `@tanstack/react-query` 5 | Every read and save of server data |
| Forms | `react-hook-form`, `zod` | Form state and its schema |
| Look | `tailwindcss` 4 with design tokens | Screens built from the tokens |

**Database items.** Tables of section 5: `question`, `question_version`, `question_option`, `review_step`, `question_import`, `missing_question`. For each table this epic owns: a Knex migration with a timestamp name (up and down), a row-level policy through `TenantPolicyBuilder` when the table holds tenant data, an ObjectionJS model, a repository on Knex behind its contract, wiring at run time, and an integration test on PostgreSQL run as the application role (not superuser, not table owner).

## 4. Architecture

### 4.1 Back-end classes and layers

```mermaid
flowchart TB
  subgraph APPS["apps"]
    ADM["admin-api: QuestionController, QuestionWriteController, QuestionStatusController, QuestionImportController, QuestionImportLoadController"]
    WRK["background-worker: QuestionImportCheckHandler, QuestionImportLoadHandler"]
  end
  subgraph DOM["domain: libs/content"]
    QS["QuestionFilterQuery, QuestionService, QuestionLifecycleService, PublishedQuestionReader"]
    RL["QuestionOptionRules, QuestionNumberService, QuestionTransitions, ReviewStepRecorder, QuestionListPolicy"]
    IM["QuestionImportService, QuestionImportChecker, ImportRowReader, PictureZipReader, ImportReportBuilder, ImportTemplateService, QuestionImportLoader, RepeatChoicePolicy, MissingQuestionWriter"]
    CNT1["from EPIC-CNT-01: ContentVersionService, HindiRulePolicy, PublishPolicy, StoredFileLinkChecker, ContentFileService, TemplatePartLoader, PublishedContentCounter"]
    RP["repositories: question, question-version, question-option, review-step, question-import, missing-question, topic"]
  end
  subgraph TECH["technical (PLT-01, PLT-02)"]
    PL["PlainDataReader, FileStore, ChecksumGuard, TransactionHelper, AuditWriter"]
    JB["QueuePort, JobStatusService, JobConsumer"]
  end
  ADM --> QS
  ADM --> IM
  WRK --> IM
  QS --> RL
  QS --> CNT1
  IM --> CNT1
  QS --> RP
  IM --> RP
  IM --> PL
  IM --> JB
  QS --> PL
```

An arrow means "calls". The platform guards, pipe, filter and interceptors are applied globally (LLD-EPIC-PLT-01) and `TenantOpenGuard` refuses a suspended tenant before any controller (LLD-EPIC-PLT-02); neither is shown again. `PublishedQuestionReader` has no caller inside content: the assessment library calls it through its own adapter (point P-4).

### 4.2 Status life

```mermaid
stateDiagram-v2
  [*] --> Draft: QuestionService.create or import load
  Draft --> Draft: QuestionService.save (new version)
  Draft --> InReview: ReviewStepRecorder.send (approver named)
  InReview --> Draft: returned for changes
  InReview --> Published: QuestionLifecycleService.publish (named approver)
  Published --> Draft: save of a published question (new version, published one stays)
  Published --> Archived: QuestionLifecycleService.archive
  Draft --> Archived: archive
  Archived --> [*]
```

```mermaid
stateDiagram-v2
  [*] --> Received: QuestionImportService.startCheck
  Received --> Checking: QuestionImportCheckHandler
  Checking --> Checked: report written (no error)
  Checking --> Failed: error rows or unreadable file
  Checked --> Loading: QuestionImportLoader.load
  Loading --> Loaded: all rows written
  Loading --> Failed: one write failed, all undone
  Loaded --> [*]
  Failed --> [*]
```

### 4.3 Front-end folders

Only the `content` feature is touched. `frontend/src/features/content/` gets `components/` (`QuestionBankPage`, `QuestionCountTiles`, `QuestionFilterBar`, `QuestionTable`, `ArchiveQuestionDialog`, `QuestionEditorRoute`, `QuestionEditorPage`, `QuestionTextCard`, `AnswerOptionsCard`, `ImportPage`, `ImportFileStep`, `ImportReportStep`, `RepeatChoiceCard`, `ImportLoadStep`), `hooks/`, `services/`, `schemas/`, `types/` and the `index.ts` door (F6, F7). `PictureField`, `useFileUpload`, `FileUploadService`, `useIdempotentAction` come from EPIC-CNT-01; the shared console set (`ConsoleShell`, `ConfirmDialog`, `StateMessage`, `Pill`) is cited. Pages in `src/app/(console)/content/questions/` are thin wrappers (F1); addresses are written once in `src/constants/addressMap.ts` (F18): `/content/questions`, `/content/questions/new`, `/content/questions/[questionId]`, `/content/import`. Question text is data, not interface text.

## 5. Data

The foundation data model does not exist yet. {blue}Suggested - to confirm: the tables this epic needs, to be merged into the foundation data model later. Every tenant-owned table has `tenant_id` and a row-level policy added by `TenantPolicyBuilder.apply` (LLD-EPIC-PLT-01) in the migration that creates it.{/blue}

{blue}

| Table | Library (owner) | Main columns | Rule | Criteria |
|---|---|---|---|---|
| question | libs/content | id, tenant_id, number, status (draft, inReview, published, archived), current_version, published_version, approver_id, source (typed, imported), created_at | Unique on tenant and number; archived keeps every version | 30-03, 30-08 |
| question_version | libs/content | id, tenant_id, question_id, version, text_en, text_hi, topic, vehicle_type, picture_file_id, reason_en, reason_hi, reading_note, correct_option, saved_by, saved_at | Append only (T5); correct_option is 1 to 3 | 30-04, 30-05 |
| question_option | libs/content | id, tenant_id, question_version_id, position, text_en, text_hi | Three options per version; unique on version and position | 30-04 |
| review_step | libs/content | id, tenant_id, question_id, step (sent, returned, approved, published, archived), actor_id, at | Append only; the late mark reads it (48 hours in review) | 29-06, 30-02 |
| question_import | libs/content | id, tenant_id, spreadsheet_file_id, zip_file_id, state (received, checking, checked, loading, loaded, failed), report, counts, repeat_choice, created_by | One row per import; state changes by `JobStatusService` | 40-02, 40-09 |
| missing_question | libs/content | id, tenant_id, number, import_id | A number kept free by the file so the numbers stay as sent (story 5) | 40-08 |
| stored_file / audit_entry | libs/infrastructure, libs/audit (PLT-01) | see LLD-EPIC-PLT-01 section 5 | Files read through `FileStore`; every step written by `AuditWriter.record` | 30-06, 30-09 |

{/blue}

Read and write per story (tables of other epics are read only):

| Story | Reads | Writes |
|---|---|---|
| 001 | question, question_version, question_option, review_step | none |
| 002 | question, question_version, question_option, stored_file | question, question_version, question_option, audit_entry |
| 003 | question, question_version, review_step | question, review_step, audit_entry |
| 004 | question_import, stored_file | question_import, audit_entry |
| 005 | question_import | question, question_version, question_option, missing_question, question_import, audit_entry |
| 006, 007, 008 | none (screens use the contracts only) | none |

## 6. Slices

A **slice** is one story with its classes (back end) or one screen with its states (front end, phase 2). 8 slices, 92 files (sub-tasks), 92 classes. Sub-task kinds: **BE** back-end code (63), **FE** front-end code (29), **IN** infrastructure, rule and document items (0). A migration is listed as a class named `<Name>Migration` so that it has an ID. Each class is planned within 250 lines and each method within 30 lines. Admin screens are phase 2; the back-end slices are phase 1.

### Slice 1: Question bank list: counts, combined filters, late reviews (US-CNT02-001)

Story: Platform lists the quiz questions with counts and combined filters. Size: High. phase 1. Criteria served: 29-01, 29-02, 29-03, 29-04, 29-07, 30-03, 30-04, 30-05 (AC-SEC-CNT02-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CNT02-001-BE-01 | `backend/libs/content/src/models/question.model.ts` | QuestionModel: tableName, relationMappings | 29-02 | none (internal) | new |
| ST-CNT02-001-BE-02 | `backend/libs/content/src/models/question-version.model.ts` | QuestionVersionModel: tableName, relationMappings | 30-04 | none (internal) | new |
| ST-CNT02-001-BE-03 | `backend/libs/content/src/models/question-option.model.ts` | QuestionOptionModel: tableName, relationMappings | 30-04 | none (internal) | new |
| ST-CNT02-001-BE-04 | `backend/libs/content/src/repositories/question/{contract,database,index}.ts` | QuestionRepository: listPage, countByFilter, findForTenant, insert, update, setStatus, nextNumber | 29-02, 30-03 | none (internal) | new |
| ST-CNT02-001-BE-05 | `backend/libs/content/src/repositories/question-version/{contract,database,index}.ts` | QuestionVersionRepository: insert, listFor, find, markPublished, countMissingHindi | 30-04 | none (internal) | new |
| ST-CNT02-001-BE-06 | `backend/libs/content/src/repositories/question-option/{contract,database,index}.ts` | QuestionOptionRepository: insertAll, listFor | 30-04 | none (internal) | new |
| ST-CNT02-001-BE-07 | `backend/libs/content/src/repositories/topic/{contract,database,index}.ts` | TopicRepository: listForTenant | - | none (internal) | new |
| ST-CNT02-001-BE-08 | `backend/libs/content/src/services/question-filter.query.ts` | QuestionFilterQuery: list, tiles | 29-03 | none (internal) | new |
| ST-CNT02-001-BE-09 | `backend/libs/content/src/policies/question-list.policy.ts` | QuestionListPolicy: assertSort, assertFilter, assertPage | 29-03, 29-07 | none (internal) | new |
| ST-CNT02-001-BE-10 | `backend/apps/admin-api/src/controllers/content/question.controller.ts` | QuestionController: list | 29-01 | API-CNT-12 | new |
| ST-CNT02-001-BE-11 | `backend/apps/admin-api/src/dtos/content/list-questions-query.dto.ts` | ListQuestionsQueryDto: (limit, cursor, search, status, topic, picture, vehicleType, language, sort) | 29-03, 29-07 | API-CNT-12 | new |
| ST-CNT02-001-BE-12 | `backend/apps/admin-api/src/transformer/question.transformer.ts` | QuestionTransformer: toListItem, toDetail, toTiles | 29-04, 30-05 | API-CNT-12 | new |
| ST-CNT02-001-BE-13 | `backend/migrations/YYYYMMDDHHmm_create_question.ts` | CreateQuestionMigration: up, down | 29-02 | none (internal) | new |
| ST-CNT02-001-BE-14 | `backend/migrations/YYYYMMDDHHmm_create_question_version.ts` | CreateQuestionVersionMigration: up, down | 30-04 | none (internal) | new |
| ST-CNT02-001-BE-15 | `backend/migrations/YYYYMMDDHHmm_create_question_option.ts` | CreateQuestionOptionMigration: up, down | 30-04 | none (internal) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| QuestionController.list | 1 Route carries `RequirePermission.forRoute('content.manage')`; `RouteGuard.canActivate` refuses any other role and logs the refusal (**role check**); `TenantOpenGuard` has refused a suspended tenant. 2 `RateLimitGuard` limits requests. 3 QuestionListPolicy checks the query. 4 QuestionFilterQuery.list. 5 Answer with QuestionTransformer.toListItem. | RouteGuard.canActivate, RateLimitGuard.canActivate, QuestionListPolicy.assertPage, QuestionFilterQuery.list, ResponseMapper.map |
| QuestionListPolicy.assertSort / assertFilter | SortFilterWhitelist checks the names: sort number, status, updatedAt; filter status, topic, picture, vehicleType, language, late (**list of allowed names**). RequestLimitsPolicy.assertWithin refuses a page size over 100 (**limit**). {blue}The filter `language=hindiMissing` is on the list (TBD-CNT02-03).{/blue} | SortFilterWhitelist.assertSort, SortFilterWhitelist.assertFilter, RequestLimitsPolicy.assertWithin |
| QuestionFilterQuery.list | 1 SearchTerm.toLikePattern for the search words (**plain text**). 2 QuestionRepository.listPage builds one query with bound values and the tenant condition (**no built query**). 3 QuestionFilterQuery.tiles counts the totals (all, published, drafts, in review, archived, missing Hindi, late) from the same filter base. 4 A question in review for more than 48 hours (from the review_step time, slice 3) is marked late. 5 Return one page and the cursor. | SearchTerm.toLikePattern, QuestionRepository.listPage, QuestionRepository.countByFilter |
| QuestionRepository.listPage | Every query starts from BaseModel.forTenant and the row-level security of the session (**no data of another tenant**). | BaseModel.forTenant |

### Slice 2: Question: add, open and save with options, correct answer and picture (US-CNT02-002)

Story: Platform adds, opens and saves a question with its options. Size: High. phase 1. Criteria served: 30-01, 30-04, 30-06, 30-08, X-02 (AC-SEC-CNT02-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CNT02-002-BE-01 | `backend/libs/content/src/services/question.service.ts` | QuestionService: create, open, save | 30-06, 30-08, X-02 | none (internal) | new |
| ST-CNT02-002-BE-02 | `backend/libs/content/src/policies/question-option-rules.policy.ts` | QuestionOptionRules: assertOptions, assertCorrect, assertVehicleType | 30-04 | none (internal) | new |
| ST-CNT02-002-BE-03 | `backend/libs/content/src/services/question-number.service.ts` | QuestionNumberService: assignNext, assertFree | - | none (internal) | new |
| ST-CNT02-002-BE-04 | `backend/libs/content/src/ports/vehicle-type-list.port.ts` | VehicleTypeListPort: allowed | - | none (internal) | new |
| ST-CNT02-002-BE-05 | `backend/libs/content/src/ports/vehicle-type-list.fakes.ts` | DefaultVehicleTypeList: allowed | - | none (internal) | new |
| ST-CNT02-002-BE-06 | `backend/libs/content/src/errors/duplicate-question-number.exception.ts` | DuplicateQuestionNumberException: (409) | - | none (internal) | new |
| ST-CNT02-002-BE-07 | `backend/libs/content/src/errors/answer-out-of-range.exception.ts` | AnswerOutOfRangeException: (422, names the field) | - | none (internal) | new |
| ST-CNT02-002-BE-08 | `backend/libs/content/src/errors/duplicate-option.exception.ts` | DuplicateOptionException: (422, names the language) | - | none (internal) | new |
| ST-CNT02-002-BE-09 | `backend/apps/admin-api/src/controllers/content/question-write.controller.ts` | QuestionWriteController: create, open, save | 30-01 | API-CNT-13, API-CNT-14, API-CNT-15 | new |
| ST-CNT02-002-BE-10 | `backend/apps/admin-api/src/dtos/content/create-question.dto.ts` | CreateQuestionDto: (text, options, correctOption, topic, vehicleType, picture, reason, note) | 30-04 | API-CNT-13, API-CNT-14, API-CNT-15 | new |
| ST-CNT02-002-BE-11 | `backend/apps/admin-api/src/dtos/content/update-question.dto.ts` | UpdateQuestionDto: (baseVersion, fields, status, approverId) | 30-04 | API-CNT-13, API-CNT-14, API-CNT-15 | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| QuestionWriteController.create / save | 1 Role check (**role check**). 2 StrictValidationPipe refuses a text too long, an option out of 1 to 3 for the correct one, a vehicle type not on the list (**field named in the answer**). 3 Idempotency-Key required. 4 Errors go to StandardErrorFilter (**no stack, path or library name**). | RouteGuard.canActivate, StrictValidationPipe.transform, IdempotencyInterceptor.intercept, StandardErrorFilter.catch |
| QuestionService.create | 1 QuestionOptionRules.assertOptions: no option empty, no two options equal in one language, the correct option 1 to 3. 2 QuestionNumberService.assignNext (or assertFree for a number the owner types). 3 StoredFileLinkChecker.assertOwnedAccepted for the picture (CNT-01). 4 In TransactionHelper.run: QuestionRepository.insert (Draft), QuestionVersionRepository.insert, QuestionOptionRepository.insertAll, AuditWriter.record. | QuestionOptionRules.assertOptions, QuestionNumberService.assignNext, StoredFileLinkChecker.assertOwnedAccepted, TransactionHelper.run, AuditWriter.record |
| QuestionService.save | 1 QuestionRepository.findForTenant (**tenant filter**). 2 ContentVersionService.assertBase refuses an older base version (409). 3 Same option rules as create. 4 When the status goes to inReview, ReviewStepRecorder.send (slice 3); when it goes to published, QuestionLifecycleService. 5 In one TransactionHelper.run write the question, a new version with its options and the audit entry (**all or nothing**). A save of a Published question writes a new Draft version and leaves the published one in place. | QuestionRepository.findForTenant, ContentVersionService.assertBase, QuestionOptionRules.assertOptions, StoredFileLinkChecker.assertOwnedAccepted, TransactionHelper.run, AuditWriter.record |
| QuestionService.open | 1 Find the question of the tenant (ContentNotFoundException for another tenant's id). 2 Read the current version, its options, the version list and the review steps. 3 AuditChainVerifier.verifyOnRead checks the history of the question (**a changed past entry is detected**). 4 The editor answer includes the correct option; the customer side never does. | QuestionRepository.findForTenant, QuestionVersionRepository.listFor, AuditChainVerifier.verifyOnRead |
| QuestionOptionRules.assertVehicleType | VehicleTypeListPort.allowed(tenant) gives the list of vehicle types; any other value is refused. {blue}Option count is one setting (three), point P-1.{/blue} | VehicleTypeListPort.allowed |

```mermaid
sequenceDiagram
  participant FE as Question editor (CNT-30)
  participant C as QuestionWriteController
  participant S as QuestionService
  participant O as QuestionOptionRules
  participant V as ContentVersionService
  participant T as TransactionHelper
  participant R as Repositories
  participant A as AuditWriter
  FE->>C: PATCH question with baseVersion and Idempotency-Key
  C->>S: save(questionId, changes)
  S->>R: findForTenant
  S->>V: assertBase
  S->>O: assertOptions
  S->>T: run(write question, new version, options, audit entry)
  T->>R: update and insert
  T->>A: record
  T-->>S: commit
  S-->>C: question with new version
  C-->>FE: 200 standard envelope
```

### Slice 3: Question: send for review, publish and archive with the named approver (US-CNT02-003)

Story: Platform reviews, publishes and archives a question. Size: High. phase 1. Criteria served: 29-05, 29-06, 30-02, 30-07, 30-09 (AC-SEC-CNT02-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CNT02-003-BE-01 | `backend/libs/content/src/services/question-lifecycle.service.ts` | QuestionLifecycleService: publish, archive | 29-06, 30-09 | none (internal) | new |
| ST-CNT02-003-BE-02 | `backend/libs/content/src/policies/question-transitions.policy.ts` | QuestionTransitions: table | 29-05 | none (internal) | new |
| ST-CNT02-003-BE-03 | `backend/libs/content/src/services/review-step-recorder.service.ts` | ReviewStepRecorder: send, record, assertNamedApprover, assertReviewed, lateSince | 30-02 | none (internal) | new |
| ST-CNT02-003-BE-04 | `backend/libs/content/src/models/review-step.model.ts` | ReviewStepModel: tableName | 29-06 | none (internal) | new |
| ST-CNT02-003-BE-05 | `backend/libs/content/src/repositories/review-step/{contract,database,index}.ts` | ReviewStepRepository: insert, listFor, latestFor, sentBefore | 29-06 | none (internal) | new |
| ST-CNT02-003-BE-06 | `backend/libs/content/src/services/published-question-reader.service.ts` | PublishedQuestionReader: count, drawable, byVersions, keysFor | - | none (internal) | new |
| ST-CNT02-003-BE-07 | `backend/libs/content/src/services/question-language-count.service.ts` | QuestionLanguageCountSource: countMissing | - | none (internal) | new |
| ST-CNT02-003-BE-08 | `backend/libs/content/src/services/question-readiness.service.ts` | QuestionReadinessSource: countPublished | - | none (internal) | new |
| ST-CNT02-003-BE-09 | `backend/libs/content/src/errors/not-named-approver.exception.ts` | NotNamedApproverException: (403) | - | none (internal) | new |
| ST-CNT02-003-BE-10 | `backend/libs/content/src/errors/review-missing.exception.ts` | ReviewMissingException: (422) | - | none (internal) | new |
| ST-CNT02-003-BE-11 | `backend/apps/admin-api/src/controllers/content/question-status.controller.ts` | QuestionStatusController: publish, archive | 30-07 | API-CNT-16, API-CNT-17 | new |
| ST-CNT02-003-BE-12 | `backend/apps/admin-api/src/dtos/content/publish-question.dto.ts` | PublishQuestionDto: (baseVersion) | - | API-CNT-16, API-CNT-17 | new |
| ST-CNT02-003-BE-13 | `backend/migrations/YYYYMMDDHHmm_create_review_step.ts` | CreateReviewStepMigration: up, down | 29-06 | none (internal) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| QuestionStatusController.publish / archive | 1 Role check (**role check**). 2 IdempotencyInterceptor (**a repeat has no second effect**). 3 Call QuestionLifecycleService. | RequirePermission.forRoute, IdempotencyInterceptor.intercept, QuestionLifecycleService.publish |
| QuestionLifecycleService.publish | 1 Read the question (QuestionRepository.findForTenant). 2 PublishPolicy.assertMayPublish (CNT-01). 3 ReviewStepRecorder.assertNamedApprover (**only the named approver**). 4 StatusTransitionPolicy.assertAllowed(QuestionTransitions.table). 5 HindiRulePolicy.assertReadyToPublish; for an imported question ReviewStepRecorder.assertReviewed (point P-9). 6 In TransactionHelper.run: set Published, QuestionVersionRepository.markPublished, ReviewStepRecorder.record, AuditWriter.record. | PublishPolicy.assertMayPublish, ReviewStepRecorder.assertNamedApprover, StatusTransitionPolicy.assertAllowed, HindiRulePolicy.assertReadyToPublish, TransactionHelper.run, AuditWriter.record |
| QuestionLifecycleService.archive | StatusTransitionPolicy.assertAllowed (archive of an archived question is refused); set Archived, keep every version, write the review step and the audit entry in one transaction. Restore: {blue}no operation (TBD-CNT02-02){/blue}. | StatusTransitionPolicy.assertAllowed, TransactionHelper.run, AuditWriter.record |
| ReviewStepRecorder.assertNamedApprover | Compare the caller with `approver_id` of the question using HolderPolicy.assertHolder; on refusal AuditWriter.recordRefusal and AccessDeniedException. | HolderPolicy.assertHolder, AuditWriter.recordRefusal, AccessDeniedException |
| ReviewStepRecorder.lateSince | Read the time of the last `sent` step; QuestionFilterQuery marks late when it is older than 48 hours (set in `StorageConfig`-style setting, not in code). | ReviewStepRepository.sentBefore |
| PublishedQuestionReader.drawable | Return the ids of published questions of the tenant for the allowed vehicle types (never the right option); `keysFor(versions)` returns the right option of each version for the scoring service only; `byVersions` returns text and options without the key; `count` counts the drawable ones. | QuestionRepository.listPage, QuestionVersionRepository.find, TenantContext.requireTenant |

### Slice 4: Import: template download and check of a spreadsheet and an optional zip (US-CNT02-004)

Story: Platform gives the import template and checks a question file. Size: High. phase 1. Criteria served: 40-01, 40-02, 40-03, 40-04, 40-05, 40-06, 40-10 (AC-SEC-CNT02-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CNT02-004-BE-01 | `backend/libs/content/src/services/question-import.service.ts` | QuestionImportService: startCheck, report | 40-03, 40-10 | none (internal) | new |
| ST-CNT02-004-BE-02 | `backend/libs/content/src/services/question-import-checker.service.ts` | QuestionImportChecker: check | 40-06 | none (internal) | new |
| ST-CNT02-004-BE-03 | `backend/libs/content/src/services/import-row-reader.service.ts` | ImportRowReader: rows | 40-04 | none (internal) | new |
| ST-CNT02-004-BE-04 | `backend/libs/content/src/services/picture-zip-reader.service.ts` | PictureZipReader: open, assertSafe, readEntry | 40-05 | none (internal) | new |
| ST-CNT02-004-BE-05 | `backend/libs/content/src/services/import-report.builder.ts` | ImportReportBuilder: add, build | - | none (internal) | new |
| ST-CNT02-004-BE-06 | `backend/libs/content/src/services/import-template.service.ts` | ImportTemplateService: build, columns | - | none (internal) | new |
| ST-CNT02-004-BE-07 | `backend/libs/content/src/models/question-import.model.ts` | QuestionImportModel: tableName | 40-02 | none (internal) | new |
| ST-CNT02-004-BE-08 | `backend/libs/content/src/repositories/question-import/{contract,database,index}.ts` | QuestionImportRepository: insert, findForTenant, save, setState | 40-02 | none (internal) | new |
| ST-CNT02-004-BE-09 | `backend/apps/background-worker/src/processors/question-import-check.handler.ts` | QuestionImportCheckHandler: handle | - | none (internal) | new |
| ST-CNT02-004-BE-10 | `backend/apps/admin-api/src/controllers/content/question-import.controller.ts` | QuestionImportController: startCheck, report, template | 40-01 | API-CNT-30, API-CNT-31, API-CNT-33 | new |
| ST-CNT02-004-BE-11 | `backend/apps/admin-api/src/dtos/content/start-import.dto.ts` | StartImportDto: (fileId, zipFileId) | 40-03 | API-CNT-30, API-CNT-31, API-CNT-33 | new |
| ST-CNT02-004-BE-12 | `backend/apps/admin-api/src/transformer/import-report.transformer.ts` | ImportReportTransformer: toReport | - | API-CNT-30, API-CNT-31, API-CNT-33 | new |
| ST-CNT02-004-BE-13 | `backend/migrations/YYYYMMDDHHmm_create_question_import.ts` | CreateQuestionImportMigration: up, down | 40-02 | none (internal) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| QuestionImportController.startCheck | 1 Role check (**role check**; the same for report and template). 2 RateLimitGuard and RequestLimitsPolicy (**limit**). 3 QuestionImportService.startCheck. 4 Answer 202 with the import id. | RouteGuard.canActivate, RateLimitGuard.canActivate, QuestionImportService.startCheck |
| QuestionImportService.startCheck | 1 StoredFileLinkChecker.assertOwnedAccepted for the spreadsheet (purpose spreadsheet) and the optional zip (purpose picture zip): a file of another tenant gives ContentNotFoundException; type, size and damage were checked by `ContentFileService.completeUpload` (**refused before anything is saved**). 2 RequestLimitsPolicy.assertWithin on the file size. 3 QuestionImportRepository.insert (Received). 4 In TransactionHelper.run: AuditWriter.record the start and QueuePort send of a MessageEnvelope.wrap message `question-import.check`; JobStatusService.start. 5 A second send with the same Idempotency-Key returns the first import. | StoredFileLinkChecker.assertOwnedAccepted, RequestLimitsPolicy.assertWithin, QuestionImportRepository.insert, TransactionHelper.run, AuditWriter.record, QueuePort.send, JobStatusService.start |
| QuestionImportCheckHandler.handle | Registered with JobConsumer by message type `question-import.check`; MessageDedupe.claim drops a repeat; set state Checking; call QuestionImportChecker.check inside TenantContext.run(tenant of the message); on an unreadable file set Failed with the reason. | MessageDedupe.claim, TenantContext.run, QuestionImportChecker.check, QuestionImportRepository.setState |
| QuestionImportChecker.check | 1 FileStore.get for the spreadsheet and the zip; ChecksumGuard.verify refuses a changed file (**checksum**). 2 PictureZipReader.open and assertSafe when a zip exists. 3 ImportRowReader.rows reads each row with every cell as text. 4 For each row: QuestionOptionRules.assertOptions, number free (QuestionNumberService.assertFree) and a picture name found in the zip; each finding goes to ImportReportBuilder.add as error or warning ({blue}point P-7{/blue}). 5 Save the report and set Checked (no error) or Failed (any error). | FileStore.get, ChecksumGuard.verify, PictureZipReader.assertSafe, ImportRowReader.rows, QuestionOptionRules.assertOptions, ImportReportBuilder.add |
| ImportRowReader.rows | PlainDataReader.parse reads the spreadsheet; a cell that starts with `=`, `+`, `-`, `@` is kept as plain text, never evaluated; rows are read in batches of 200. | PlainDataReader.parse |
| PictureZipReader.assertSafe | {blue}New class (point P-3).{/blue} Before reading any entry: refuse a path with `..` or an absolute path (outside the intake area), more entries than the limit, an entry larger than the limit or a total above the limit, and any entry that is itself a zip. Limits come from `StorageConfig` (CNT-01). Nothing is written to disk by the reader. | none |
| ImportTemplateService.build | Build the template with the column titles, a sample row and the notes, as a spreadsheet file kept as a plain stored file; served through API-CNT-33 with `Cache-Control: no-store`. | FileStore.get |

```mermaid
sequenceDiagram
  participant FE as Import page (CNT-40)
  participant C as QuestionImportController
  participant S as QuestionImportService
  participant Q as QueuePort and JobStatusService
  participant H as QuestionImportCheckHandler
  participant K as QuestionImportChecker
  FE->>C: POST imports with fileId and zipFileId
  C->>S: startCheck
  S->>Q: send question-import.check, start job
  S-->>FE: 202 importId
  Q->>H: message
  H->>K: check
  K-->>H: report (errors and warnings)
  FE->>C: GET imports/{id}
  C-->>FE: state and report
```

### Slice 5: Import: load a checked file as drafts, all or nothing (US-CNT02-005)

Story: Platform loads a checked question file as drafts. Size: High. phase 1. Criteria served: 40-07, 40-08, 40-09, X-01 (AC-SEC-CNT02-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CNT02-005-BE-01 | `backend/libs/content/src/services/question-import-loader.service.ts` | QuestionImportLoader: load, writeAll, finish | 40-08, 40-09 | none (internal) | new |
| ST-CNT02-005-BE-02 | `backend/libs/content/src/policies/repeat-choice.policy.ts` | RepeatChoicePolicy: apply | - | none (internal) | new |
| ST-CNT02-005-BE-03 | `backend/libs/content/src/services/missing-question.writer.ts` | MissingQuestionWriter: write | - | none (internal) | new |
| ST-CNT02-005-BE-04 | `backend/libs/content/src/models/missing-question.model.ts` | MissingQuestionModel: tableName | - | none (internal) | new |
| ST-CNT02-005-BE-05 | `backend/libs/content/src/repositories/missing-question/{contract,database,index}.ts` | MissingQuestionRepository: insertAll, listFor | - | none (internal) | new |
| ST-CNT02-005-BE-06 | `backend/libs/content/src/services/question-template-part-loader.service.ts` | QuestionTemplatePartLoader: part, load | - | none (internal) | new |
| ST-CNT02-005-BE-07 | `backend/apps/background-worker/src/processors/question-import-load.handler.ts` | QuestionImportLoadHandler: handle | - | none (internal) | new |
| ST-CNT02-005-BE-08 | `backend/apps/admin-api/src/controllers/content/question-import-load.controller.ts` | QuestionImportLoadController: load | 40-07 | API-CNT-32 | new |
| ST-CNT02-005-BE-09 | `backend/apps/admin-api/src/dtos/content/load-import.dto.ts` | LoadImportDto: (repeatChoice) | - | API-CNT-32 | new |
| ST-CNT02-005-BE-10 | `backend/migrations/YYYYMMDDHHmm_create_missing_question.ts` | CreateMissingQuestionMigration: up, down | - | none (internal) | new |
| ST-CNT02-005-BE-11 | `backend/tests/api/question-cross-check.spec.ts` | QuestionCrossCheckScenarios: register | X-01 | none (internal) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| QuestionImportLoadController.load | 1 Role check (**role check**). 2 IdempotencyInterceptor (**a load sent twice has no second effect**). 3 QuestionImportLoader.load starts the job and answers 202. | RouteGuard.canActivate, IdempotencyInterceptor.intercept, QuestionImportLoader.load |
| QuestionImportLoader.load | 1 QuestionImportRepository.findForTenant (**other tenant: not found**). 2 State must be Checked with no error, else refuse (409). 3 Set Loading and send `question-import.load` through QueuePort; the handler calls writeAll. | QuestionImportRepository.findForTenant, QueuePort.send, JobStatusService.start |
| QuestionImportLoader.writeAll | 1 In one TransactionHelper.run: for each row QuestionRepository.insert as Draft with the number kept (source imported), a version and its options; MissingQuestionWriter.write the numbers that the file leaves free; RepeatChoicePolicy.apply handles a number sent twice (keep the first, skip, or replace as the owner chose). 2 Any failed write undoes **every** earlier write and the import is set Failed. | TransactionHelper.run, QuestionRepository.insert, QuestionVersionRepository.insert, QuestionOptionRepository.insertAll, MissingQuestionWriter.write, RepeatChoicePolicy.apply |
| QuestionImportLoader.finish | Write the audit entry with who, when, file name, counts and result (loaded or refused) with AuditWriter.record, and set the final state with JobStatusService. | AuditWriter.record, JobStatusService.read |
| QuestionTemplatePartLoader.load | Implements `TemplatePartLoader` of CNT-01: reads the question rows of the starting content and calls QuestionImportLoader.writeAll inside the caller's transaction. | QuestionImportLoader.writeAll |
| QuestionCrossCheckScenarios.register | Registers the question and import operations (API-CNT-12 to 17, 30 to 33) with `ContentCrossCheck.forEachOwnerOperation`: suspended tenant refused by `TenantOpenGuard`, another tenant's id gives nothing, a second save writes a version. | TenantOpenGuard.canActivate |

### Slice 6: Question bank screen (CNT-29) (phase 2) (US-CNT02-006)

Story: Content Owner browses and filters the question bank. Size: Medium. phase 2. Criteria served: none (no security criterion on the story) (AC-SEC-CNT02-nn).

Screens and states: CNT-29 main; CNT-29 no questions yet; CNT-29 no match for the filters; CNT-29 archived questions.

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CNT02-006-FE-01 | `frontend/src/app/(console)/content/questions/page.tsx` | route /content/questions: (renders QuestionBankPage) | - | none (internal) | new |
| ST-CNT02-006-FE-02 | `frontend/src/features/content/components/QuestionBankPage/QuestionBankPage.tsx` | QuestionBankPage: render | - | none (internal) | new |
| ST-CNT02-006-FE-03 | `frontend/src/features/content/components/QuestionCountTiles/QuestionCountTiles.tsx` | QuestionCountTiles: render | - | none (internal) | new |
| ST-CNT02-006-FE-04 | `frontend/src/features/content/components/QuestionFilterBar/QuestionFilterBar.tsx` | QuestionFilterBar: render | - | none (internal) | new |
| ST-CNT02-006-FE-05 | `frontend/src/features/content/components/QuestionTable/QuestionTable.tsx` | QuestionTable: render | - | none (internal) | new |
| ST-CNT02-006-FE-06 | `frontend/src/features/content/components/ArchiveQuestionDialog/ArchiveQuestionDialog.tsx` | ArchiveQuestionDialog: render | - | none (internal) | new |
| ST-CNT02-006-FE-07 | `frontend/src/features/content/hooks/useQuestionList.ts` | useQuestionList: (hook) | - | none (internal) | new |
| ST-CNT02-006-FE-08 | `frontend/src/features/content/hooks/useQuestionActions.ts` | useQuestionActions: (hook) | - | none (internal) | new |
| ST-CNT02-006-FE-09 | `frontend/src/features/content/services/question.service.ts` | QuestionApi: list, open, create, save, publish, archive | - | none (internal) | new |
| ST-CNT02-006-FE-10 | `frontend/src/features/content/schemas/questionFilterSchema.ts` | QuestionFilterSchema: parse | - | none (internal) | new |
| ST-CNT02-006-FE-11 | `frontend/src/features/content/types/question.types.ts` | QuestionTypes: (types) | - | none (internal) | new |
| ST-CNT02-006-FE-12 | `frontend/src/constants/addressMap.ts` | AddressMap (questions): (ROUTES: questions, question editor, import) | - | none (internal) | extend |

High-fidelity blocks and the component that draws each (skill v1.1; the ported stylesheet and the console frame come from the foundation, section 8):

| HF block | Component | States |
|---|---|---|
| Page head and Add question, Import actions | QuestionBankPage inside ConsoleShell (shared set) | all |
| Info alert | StateMessage (shared set) | main |
| Tile grid | QuestionCountTiles | main |
| Toolbar: search, status, topic, picture, vehicle type, language | QuestionFilterBar | main, no match |
| Card Questions with table and `cnt-pager` | QuestionTable | main |
| Card Archived questions | QuestionTable (archived tab) | archived |
| Empty block `cnt-empty` | StateMessage | no questions yet, no match |
| Modal Archive this question? | ArchiveQuestionDialog over ConfirmDialog (shared set) | main |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| QuestionBankPage.render | 1 useQuestionList reads API-CNT-12 with the filter (server side, B19). 2 QuestionCountTiles shows the totals. 3 QuestionTable lists number, text, topic, vehicle type, picture mark, status Pill, review time; late reviews carry a warning Pill. 4 Empty state (no questions yet), no-match state (Clear filters), archived tab. 5 Every text goes through OutputEncoder.render (**shown as text**). | useQuestionList, QuestionCountTiles, QuestionTable, StateMessage, OutputEncoder.render |
| QuestionTable.render | Row actions depend on the status: Edit, Publish (confirmation), Archive (ArchiveQuestionDialog). Each state-changing call uses useIdempotentAction (CNT-01). {blue}Restore is not shown (TBD-CNT02-02).{/blue} | ArchiveQuestionDialog, useQuestionActions, useIdempotentAction, Pill |

### Slice 7: Question editor screen (CNT-30) (phase 2) (US-CNT02-007)

Story: Content Owner edits one question and its options. Size: High. phase 2. Criteria served: none (no security criterion on the story) (AC-SEC-CNT02-nn).

Screens and states: CNT-30 main; CNT-30 new question; CNT-30 no correct answer chosen; CNT-30 duplicate options.

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CNT02-007-FE-01 | `frontend/src/app/(console)/content/questions/[questionId]/page.tsx` | route /content/questions/[questionId]: (renders QuestionEditorRoute) | - | none (internal) | new |
| ST-CNT02-007-FE-02 | `frontend/src/app/(console)/content/questions/new/page.tsx` | route /content/questions/new: (renders QuestionEditorPage empty) | - | none (internal) | new |
| ST-CNT02-007-FE-03 | `frontend/src/features/content/components/QuestionEditorRoute/QuestionEditorRoute.tsx` | QuestionEditorRoute: render | - | none (internal) | new |
| ST-CNT02-007-FE-04 | `frontend/src/features/content/components/QuestionEditorPage/QuestionEditorPage.tsx` | QuestionEditorPage: render | - | none (internal) | new |
| ST-CNT02-007-FE-05 | `frontend/src/features/content/components/QuestionTextCard/QuestionTextCard.tsx` | QuestionTextCard: render | - | none (internal) | new |
| ST-CNT02-007-FE-06 | `frontend/src/features/content/components/AnswerOptionsCard/AnswerOptionsCard.tsx` | AnswerOptionsCard: render | - | none (internal) | new |
| ST-CNT02-007-FE-07 | `frontend/src/features/content/hooks/useQuestionEditor.ts` | useQuestionEditor: (hook) | - | none (internal) | new |
| ST-CNT02-007-FE-08 | `frontend/src/features/content/schemas/questionSchema.ts` | QuestionSchema: parse | - | none (internal) | new |

High-fidelity blocks and the component that draws each (skill v1.1; the ported stylesheet and the console frame come from the foundation, section 8):

| HF block | Component | States |
|---|---|---|
| Page head: title, Save, Publish | QuestionEditorPage inside ConsoleShell | all |
| Card Question | QuestionTextCard | main, new |
| Card Answer options (`cnt-opt`) | AnswerOptionsCard | main, new, no correct, duplicate |
| Card Picture (optional) (`cnt-pic`) | PictureField (CNT-01) | main, new |
| Alert danger | StateMessage (shared set) | no correct, duplicate |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| QuestionEditorPage.render | 1 New: empty form, Draft. Existing: useQuestionEditor reads API-CNT-14. 2 QuestionTextCard (English and Hindi text, topic, vehicle type, reason), AnswerOptionsCard (options and the correct one), PictureField and useFileUpload from CNT-01. 3 Save calls QuestionApi.create or save with the base version; 409 shows a reload message; 422 shows each field message. 4 No correct answer chosen and duplicate options show the danger StateMessage before the call (QuestionSchema) and again from the server answer. 5 Publish and Send for review buttons by status; the approver field appears when sending for review ({blue}P-6{/blue}). | useQuestionEditor, QuestionTextCard, AnswerOptionsCard, PictureField, useFileUpload, QuestionApi.save, StateMessage, OutputEncoder.render |
| AnswerOptionsCard.render | One `cnt-opt` row per option (three, one setting, point P-1) with a radio for the correct one; equal options in one language are marked. | QuestionSchema.parse |

### Slice 8: Import screen (CNT-40) (phase 2) (US-CNT02-008)

Story: Content Owner imports a question bank from a spreadsheet. Size: High. phase 2. Criteria served: none (no security criterion on the story) (AC-SEC-CNT02-nn).

Screens and states: CNT-40 main; CNT-40 file with errors; CNT-40 same question twice; CNT-40 pictures in a separate zip.

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CNT02-008-FE-01 | `frontend/src/app/(console)/content/import/page.tsx` | route /content/import: (renders ImportPage) | - | none (internal) | new |
| ST-CNT02-008-FE-02 | `frontend/src/features/content/components/ImportPage/ImportPage.tsx` | ImportPage: render | - | none (internal) | new |
| ST-CNT02-008-FE-03 | `frontend/src/features/content/components/ImportFileStep/ImportFileStep.tsx` | ImportFileStep: render | - | none (internal) | new |
| ST-CNT02-008-FE-04 | `frontend/src/features/content/components/ImportReportStep/ImportReportStep.tsx` | ImportReportStep: render | - | none (internal) | new |
| ST-CNT02-008-FE-05 | `frontend/src/features/content/components/RepeatChoiceCard/RepeatChoiceCard.tsx` | RepeatChoiceCard: render | - | none (internal) | new |
| ST-CNT02-008-FE-06 | `frontend/src/features/content/components/ImportLoadStep/ImportLoadStep.tsx` | ImportLoadStep: render | - | none (internal) | new |
| ST-CNT02-008-FE-07 | `frontend/src/features/content/hooks/useImportRun.ts` | useImportRun: (hook) | - | none (internal) | new |
| ST-CNT02-008-FE-08 | `frontend/src/features/content/services/import.service.ts` | ImportApi: template, startCheck, report, load | - | none (internal) | new |
| ST-CNT02-008-FE-09 | `frontend/src/features/content/schemas/importSchema.ts` | ImportSchema: parse | - | none (internal) | new |

High-fidelity blocks and the component that draws each (skill v1.1; the ported stylesheet and the console frame come from the foundation, section 8):

| HF block | Component | States |
|---|---|---|
| Card 1. Choose the file | ImportFileStep | main, errors, twice, zip |
| Card 2. Pictures (optional) | ImportFileStep (zip part) | zip |
| Card 3. What the check found (`cnt-rep`, tile grid) | ImportReportStep | errors, twice, zip |
| Card What to do with the repeat | RepeatChoiceCard | twice |
| Card 4. Load | ImportLoadStep | all |
| Alert info and danger | StateMessage (shared set) | all |
| Modal Load confirmation | ConfirmDialog (shared set) | main |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| ImportPage.render | Four steps in cards: 1 Choose the file (ImportFileStep: template link, spreadsheet upload through FileUploadService); 2 Pictures (optional zip); 3 What the check found (ImportReportStep: tiles, errors and warnings in a table, shown as text); repeat choice (RepeatChoiceCard) when a number is sent twice; 4 Load (ImportLoadStep), enabled only when the report has no error. | ImportFileStep, ImportReportStep, RepeatChoiceCard, ImportLoadStep, FileUploadService |
| useImportRun | After ImportApi.startCheck, polls ImportApi.report until the state is Checked or Failed; the load calls ImportApi.load inside useIdempotentAction and polls until Loaded or Failed; a failed load shows that nothing was saved. | ImportApi.startCheck, ImportApi.report, ImportApi.load, useIdempotentAction |

## 7. Contract ownership

| Contract | Operation | Owner story | Built by |
|---|---|---|---|
| API-CNT-12 | GET `/api/admin/v1/content/questions` | US-CNT02-001 | QuestionController.list > QuestionFilterQuery.list |
| API-CNT-13 | POST `/api/admin/v1/content/questions` | US-CNT02-002 | QuestionWriteController.create > QuestionService.create |
| API-CNT-14 | GET `/api/admin/v1/content/questions/{questionId}` | US-CNT02-002 | QuestionWriteController.open > QuestionService.open |
| API-CNT-15 | PATCH `/api/admin/v1/content/questions/{questionId}` | US-CNT02-002 | QuestionWriteController.save > QuestionService.save |
| API-CNT-16 | POST `/api/admin/v1/content/questions/{questionId}/publish` | US-CNT02-003 | QuestionStatusController.publish > QuestionLifecycleService.publish |
| API-CNT-17 | POST `/api/admin/v1/content/questions/{questionId}/archive` | US-CNT02-003 | QuestionStatusController.archive > QuestionLifecycleService.archive |
| API-CNT-30 | POST `/api/admin/v1/content/imports` | US-CNT02-004 | QuestionImportController.startCheck > QuestionImportService.startCheck |
| API-CNT-31 | GET `/api/admin/v1/content/imports/{importId}` | US-CNT02-004 | QuestionImportController.report > QuestionImportService.report |
| API-CNT-32 | POST `/api/admin/v1/content/imports/{importId}/load` | US-CNT02-005 | QuestionImportLoadController.load > QuestionImportLoader.load |
| API-CNT-33 | GET `/api/admin/v1/content/import-template` | US-CNT02-004 | QuestionImportController.template > ImportTemplateService.build |

Used from EPIC-CNT-01: API-FIL-01 to 03 (the spreadsheet, the picture zip and the question picture are files uploaded and checked there). Contract tables are not repeated.
Used from other epics: the staff session and role (EPIC-STF-01), the tenant status (`TenantOpenGuard`, LLD-EPIC-PLT-02), the job status and queue (LLD-EPIC-PLT-02).
{blue}HF CNT-30 draws four answer options; the contract and the criteria say the correct option is 1 to 3 (three options). Built for three; point P-1 asks the owner.{/blue}

## 7a. Security controls (OWASP control table)

One row per control, grouped under A01 to A10. All 28 criteria of the epic are here. Each control is built by a platform class of LLD-EPIC-PLT-01 (last column says `Reuse`) and applied by the class of this epic named in the Class.method column; `New` marks a control the platform does not give. A code with no criterion is N/A with its reason.

| Code | Control (plain words) | Story or contract | Class.method | Sub-task | Epic criterion | Reuse or new |
|---|---|---|---|---|---|---|
| A01 | Callers who are not Content Owner or Tenant Administrator are refused on every question operation; refusal logged | US-CNT02-001 | QuestionController.list | ST-CNT02-001-BE-10 | AC-SEC-CNT02-29-01 | Reuse RouteGuard.canActivate with RequirePermission.forRoute (LLD-EPIC-PLT-01) |
| A01 | A question id of another tenant returns and changes nothing | US-CNT02-001 | QuestionRepository.listPage | ST-CNT02-001-BE-04 | AC-SEC-CNT02-29-02 | Reuse BaseModel.forTenant, TenancyProbe.crossTenantRead (LLD-EPIC-PLT-01) |
| A01 | Open, save, publish and archive are refused for a caller without the content role; refusal logged | US-CNT02-002, US-CNT02-003 | QuestionWriteController.create | ST-CNT02-002-BE-09 | AC-SEC-CNT02-30-01 | Reuse RouteGuard.canActivate with RequirePermission.forRoute (LLD-EPIC-PLT-01) |
| A01 | Approval by a person who is not the named approver is refused and logged | US-CNT02-003 | ReviewStepRecorder.assertNamedApprover | ST-CNT02-003-BE-03 | AC-SEC-CNT02-30-02 | Reuse HolderPolicy.assertHolder, AuditWriter.recordRefusal (LLD-EPIC-PLT-01) |
| A01 | A question of another tenant is never opened or saved | US-CNT02-002 | QuestionRepository.findForTenant | ST-CNT02-001-BE-04 | AC-SEC-CNT02-30-03 | Reuse BaseModel.forTenant (LLD-EPIC-PLT-01) |
| A01 | Start, read, load and template are refused for a caller without the content role; refusal logged | US-CNT02-004, US-CNT02-005 | QuestionImportController.startCheck | ST-CNT02-004-BE-10 | AC-SEC-CNT02-40-01 | Reuse RouteGuard.canActivate with RequirePermission.forRoute (LLD-EPIC-PLT-01) |
| A01 | An import of another tenant is never read or loaded | US-CNT02-004 | QuestionImportRepository.findForTenant | ST-CNT02-004-BE-08 | AC-SEC-CNT02-40-02 | Reuse BaseModel.forTenant (LLD-EPIC-PLT-01) |
| A01 | A suspended or offboarded tenant's staff are refused on every question and import operation | US-CNT02-001 | QuestionCrossCheckScenarios.register | ST-CNT02-005-BE-11 | AC-SEC-CNT02-X-01 | Reuse TenantOpenGuard.canActivate (LLD-EPIC-PLT-02) and ContentCrossCheck.forEachOwnerOperation (LLD-EPIC-CNT-01) |
| A02 | Protection of sensitive data and secrets | none | N/A | none | none | Not applicable: questions, options and imports hold no personal data, password or key; encryption and the key service are platform settings (LLD-EPIC-PLT-01) |
| A03 | A sort or filter name not on the list is refused; search words are plain text | US-CNT02-001 | QuestionListPolicy.assertSort | ST-CNT02-001-BE-09 | AC-SEC-CNT02-29-03 | Reuse SortFilterWhitelist.assertSort, SearchTerm.toLikePattern (LLD-EPIC-PLT-01) |
| A03 | Question text with markup or script is shown as text in the list and the quiz | US-CNT02-002 | QuestionTransformer.toListItem | ST-CNT02-001-BE-12 | AC-SEC-CNT02-29-04 | Reuse ResponseMapper.map, OutputEncoder.render (LLD-EPIC-PLT-01) |
| A03 | A wrong type, too long or out of range field (correct option outside 1 to 3, vehicle type not on the list) is refused naming the field | US-CNT02-002 | QuestionOptionRules.assertOptions | ST-CNT02-002-BE-02 | AC-SEC-CNT02-30-04 | Reuse StrictValidationPipe.transform (LLD-EPIC-PLT-01) |
| A03 | Question and option text with script or markup shows as text in the editor and the quiz | US-CNT02-002 | QuestionTransformer.toDetail | ST-CNT02-001-BE-12 | AC-SEC-CNT02-30-05 | Reuse ResponseMapper.map, OutputEncoder.render (LLD-EPIC-PLT-01) |
| A03 | A cell that starts with a formula sign or holds script is kept as plain text; nothing runs when exported or shown | US-CNT02-004 | ImportRowReader.rows | ST-CNT02-004-BE-03 | AC-SEC-CNT02-40-04 | Reuse PlainDataReader.parse, OutputEncoder.render (LLD-EPIC-PLT-01) |
| A04 | A status step that is not allowed (archive of archived, publish of archived) is refused | US-CNT02-003 | QuestionTransitions.table | ST-CNT02-003-BE-02 | AC-SEC-CNT02-29-05 | Reuse StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01) |
| A04 | A list request over the page size or the rate limit is limited with the standard error | US-CNT02-001 | QuestionListPolicy.assertPage | ST-CNT02-001-BE-09 | AC-SEC-CNT02-29-07 | Reuse RequestLimitsPolicy.assertWithin, RateLimitGuard.canActivate (LLD-EPIC-PLT-01) |
| A04 | A publish or save sent twice has no second effect; a step not allowed is refused | US-CNT02-003 | QuestionStatusController.publish | ST-CNT02-003-BE-11 | AC-SEC-CNT02-30-07 | Reuse IdempotencyInterceptor.intercept, StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01) |
| A04 | A save of question, version and audit entry is all-or-nothing | US-CNT02-002 | QuestionService.save | ST-CNT02-002-BE-01 | AC-SEC-CNT02-30-08 | Reuse TransactionHelper.run (LLD-EPIC-PLT-01) |
| A04 | A check or load sent twice has no second effect | US-CNT02-004, US-CNT02-005 | QuestionImportLoadController.load | ST-CNT02-005-BE-08 | AC-SEC-CNT02-40-07 | Reuse IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01) |
| A04 | When one write of a load fails, every earlier write of that load is undone | US-CNT02-005 | QuestionImportLoader.load | ST-CNT02-005-BE-01 | AC-SEC-CNT02-40-08 | Reuse TransactionHelper.run (LLD-EPIC-PLT-01) |
| A04 | A file over the limit or many files sent quickly are limited with the standard error | US-CNT02-004 | QuestionImportService.startCheck | ST-CNT02-004-BE-01 | AC-SEC-CNT02-40-10 | Reuse RequestLimitsPolicy.assertWithin, RateLimitGuard.canActivate (LLD-EPIC-PLT-01) |
| A05 | Secure configuration | none | N/A | none | none | Not applicable: this epic adds no setting of its own; file kinds, sizes and the zip limits are read from the storage settings of EPIC-CNT-01 (`StorageConfig`) |
| A06 | Libraries and their versions | none | N/A | none | none | Not applicable: no library of its own is added; the spreadsheet reader is the platform `PlainDataReader`; dependency audit is a build gate of LLD-EPIC-PLT-01 |
| A07 | Sign-in, session, passwords | none | N/A | none | none | Not applicable: no sign-in, session or password code; the epic receives the signed-in staff session (EPIC-STF-01) |
| A08 | A picture with the wrong type by content, too large, unsafe name or damaged is refused | US-CNT02-002 | QuestionService.save | ST-CNT02-002-BE-01 | AC-SEC-CNT02-30-06 | Reuse FileChecker.check (LLD-EPIC-PLT-01) through StoredFileLinkChecker.assertOwnedAccepted (LLD-EPIC-CNT-01) |
| A08 | A file that is not a spreadsheet by content, too large, unsafe name or damaged is refused and nothing is saved | US-CNT02-004 | QuestionImportService.startCheck | ST-CNT02-004-BE-01 | AC-SEC-CNT02-40-03 | Reuse FileChecker.check (LLD-EPIC-PLT-01) through StoredFileLinkChecker.assertOwnedAccepted (LLD-EPIC-CNT-01) |
| A08 | A zip entry with a path outside the intake area, too many or too large files and nested zips are refused | US-CNT02-004 | PictureZipReader.assertSafe | ST-CNT02-004-BE-04 | AC-SEC-CNT02-40-05 | New: no platform class reads archives (point P-3); limits come from storage settings of EPIC-CNT-01 |
| A08 | The stored spreadsheet and pictures are checked against their checksum when read again; a changed file is refused | US-CNT02-004 | QuestionImportChecker.check | ST-CNT02-004-BE-02 | AC-SEC-CNT02-40-06 | Reuse ChecksumGuard.verify, FileStore.get (LLD-EPIC-PLT-01) |
| A09 | Archive, publish and retire write an audit entry that cannot be changed afterwards | US-CNT02-003 | QuestionLifecycleService.archive | ST-CNT02-003-BE-01 | AC-SEC-CNT02-29-06 | Reuse AuditWriter.record (LLD-EPIC-PLT-01) |
| A09 | Create, save, send for review, approve, publish, retire and archive write an audit entry with the question number | US-CNT02-003 | QuestionLifecycleService.publish | ST-CNT02-003-BE-01 | AC-SEC-CNT02-30-09 | Reuse AuditWriter.record (LLD-EPIC-PLT-01) |
| A09 | An import started, loaded or refused writes an audit entry with who, when, file name, counts and result | US-CNT02-005 | QuestionImportLoader.finish | ST-CNT02-005-BE-01 | AC-SEC-CNT02-40-09 | Reuse AuditWriter.record (LLD-EPIC-PLT-01) |
| A09 | A past audit entry of a question that is changed or removed is detected | US-CNT02-003 | QuestionService.open | ST-CNT02-002-BE-01 | AC-SEC-CNT02-X-02 | Reuse AuditChainVerifier.verifyOnRead (LLD-EPIC-PLT-01) |
| A10 | Calls to other addresses made on a user's behalf | none | N/A | none | none | Not applicable: no operation fetches an address given by a user; the spreadsheet and the zip come from the file store by file id |

Every criterion is built by a platform class (`Reuse`) and applied in a class of this epic; one control is new (the zip reader, point P-3). The `@owasp` tags go into the pseudo-code of the class named in the row (pass 2).

## 8. Integration and Dependencies

### 8.1 What this epic needs from others

| Need | Status | Where used | How reached | Stand-in until it exists |
|---|---|---|---|---|
| Staff session, role and permissions (`content.manage`, `content.publish`) | Confirmed, EPIC-STF-01 (LLD written) | Every controller | `RouteGuard` with the role catalogue | `InMemoryRolePermissionReader` seeded in tests |
| Suspended or offboarded tenant refused | Confirmed, `TenantOpenGuard` of LLD-EPIC-PLT-02 | Every route | Global guard; nothing written here | Test sets the tenant state |
| Queue, job status and handler registration | Confirmed, LLD-EPIC-PLT-02 (`QueuePort`, `JobStatusService`, `JobConsumer`) | Slices 4 and 5 | Same classes | `InMemoryQueue` of PLT-02 |
| File upload, check and address | Confirmed, EPIC-CNT-01 (API-FIL-01 to 03) | Slices 2, 4, 7, 8 | `ContentFileService`, `StoredFileLinkChecker`, `FileUploadService` | Local file store |
| Tenant setting Hindi required before publish | TBD-Future, TBD-CNT02-01 | Slices 2, 3 | `ContentSettingsReaderPort` of EPIC-CNT-01 | `DefaultContentSettingsReader` (Hindi required: yes) |
| Restore of an archived question | TBD-Future, TBD-CNT02-02 (no operation in the contract) | Slice 6 | Status step Archived to Draft behind `QuestionTransitions` (table row switched off) | Button hidden; transition table has the row disabled |
| Hindi-missing filter and review queue screen | TBD-Future, TBD-CNT02-03 | Slice 1 | Filter name `language=hindiMissing` of API-CNT-12 (suggested) | Filter is on the allowed list; the review queue screen does not exist |
| Picture and zip intake with a one-file operation | TBD-Future, TBD-CNT02-04 | Slice 4 | `zipFileId` next to `fileId` in API-CNT-30 (suggested) | Zip is optional; the check runs without it |
| List of vehicle types | Written, LLD-EPIC-CNT-03 (`VehicleModelService.types`, ST-CNT03-007-BE-05) | Slice 2: `QuestionOptionRules` | Port `VehicleTypeListPort` | `DefaultVehicleTypeList` (a fixed list in tests) |
| Spreadsheet reader and file store | Confirmed, LLD-EPIC-PLT-01 (`PlainDataReader`, `FileStore`) | Slice 4 | Same classes | - |

### 8.2 Classes cited from other LLDs

A class that another epic owns is cited, never written again here. Every owner LLD in this table is written; a stand-in is a test double only.

| Class | Owner LLD | How it is used here | Slice |
|---|---|---|---|
| ContentVersionService, StoredFileLinkChecker, HindiRulePolicy | LLD-EPIC-CNT-01 | Version check, picture link check and the Hindi rule | 2 |
| TransactionHelper, AuditWriter, StrictValidationPipe | LLD-EPIC-PLT-01 | As named in the steps | 2 |
| PublishPolicy, HindiRulePolicy, PublishedContentCounter | LLD-EPIC-CNT-01 | Publish right, Hindi rule, language counter | 3 |
| AuditChainVerifier, HolderPolicy, StatusTransitionPolicy | LLD-EPIC-PLT-01 | As named in the steps | 3 |
| QuestionReaderPort (interface, ST-CUS06-005-BE-06) | LLD-EPIC-CUS-06 | Implemented by `PublishedQuestionAdapter` (ST-CUS06-005-BE-07) in the assessment library over PublishedQuestionReader | 3 |
| StoredFileLinkChecker, ContentFileService | LLD-EPIC-CNT-01 | File link check; the upload itself is API-FIL-01 to 03 | 4 |
| QueuePort, MessageEnvelope, MessageDedupe, JobStatusService, JobConsumer | LLD-EPIC-PLT-02 | Slow check as a job | 4 |
| PlainDataReader, FileStore, ChecksumGuard | LLD-EPIC-PLT-01 | Read the file safely | 4 |
| ContentImportLoader, TemplatePartLoader, ContentCrossCheck | LLD-EPIC-CNT-01 | Starting-content load and cross-check | 5 |
| TenantOpenGuard, QueuePort, JobStatusService | LLD-EPIC-PLT-02 | Tenant refusal and the load job | 5 |

### 8.3 What other epics need from this one

EPIC-CUS-06 (assessment) needs `PublishedQuestionReader` (count, drawable, byVersions, keysFor) to bind its `QuestionReaderPort` and `AwarenessQuestionReaderPort`; the adapter sits in the assessment library (point P-4). EPIC-TEN-01 reads question counts through `QuestionReadinessSource`. The starting-content load of EPIC-CNT-01 calls `QuestionTemplatePartLoader` for the question part. EPIC-PLT-02 reads `PublishedContentCounter.missingByLanguage`, which includes `QuestionLanguageCountSource`.

### 8.4 Risks

| Risk | Effect | Answer |
|---|---|---|
| A spreadsheet with thousands of rows and pictures | Slow check; memory | Check and load are jobs; rows are read in batches of 200; the file size limit is in `StorageConfig` |
| The right option leaks to the customer side | The quiz can be gamed | `PublishedQuestionReader.keysFor` is the only reader of `correct_option`; list and detail responses of the customer side never include it (checked by a test) |
| A zip bomb or a path out of the intake area | Disk fill or file overwrite | `PictureZipReader` refuses before it writes; limits from settings; point P-3 |
| HF shows four options, the contract three | Rework of the editor | Decision requested (P-1); the option count is one setting in `QuestionOptionRules` |
| Question numbers set by the file clash with typed ones | Duplicate numbers | Unique on tenant and number; the report shows the clash before the load |

## 9. Build order

By dependency, not by story number (sprint allocation comes at sprint planning).

| Step | What | Slices | Needs |
|---|---|---|---|
| 1 | Models, migrations and repositories of question, version, option, review step | 1, 2, 3 | EPIC-CNT-01 steps 1 to 3 (`ContentVersionService`, `BaseModel`) |
| 2 | Option rules, number service, vehicle-type port, transitions, question list policy | 1, 2, 3 | step 1 |
| 3 | Filter query, question service, question controllers and transformer | 1, 2 | steps 1 and 2 |
| 4 | Review step recorder, lifecycle service, status controller, published question reader, language count source | 3 | step 3; `PublishPolicy` of CNT-01 |
| 5 | Import repository, row reader, zip reader, report builder, template service, check service, check handler, controller | 4 | EPIC-CNT-01 file operations; PLT-02 queue |
| 6 | Repeat-choice policy, missing-question writer, loader, load handler, load controller, template part loader | 5 | step 5 |
| 7 | Front-end screens CNT-29, CNT-30, CNT-40 (phase 2) | 6, 7, 8 | steps 3 to 6; `PictureField` and `useFileUpload` of CNT-01 |

## 10. Test plan summary

Counted from the stories: 8 stories, 97 acceptance criteria, of which 28 are security criteria (AC-SEC). The security tests (S) come one per criterion from section 7a. The unit tests are one file per class with logic (71 files).

| Type | Tool | Count | Where the result goes |
|---|---|---|---|
| Unit (J) | Vitest, `*.spec.ts` beside the class; Vitest and Testing Library for components | 71 files | test results folder of the module |
| API (P) | Vitest with supertest, `backend/tests/api` | 10 operations (one suite each: allowed, refused, wrong input, repeat) | same |
| Contract (C) | contract test of the API rules against `docs/openapi` | 10 | same |
| Security (S) | the tests of section 7a, `backend/tests/rbac`, `backend/tests/tenancy` | 28 (one per criterion) | same |
| End-to-end (E) | Playwright, `frontend/tests/e2e` | 3 (question journey from add to publish, import check and load, archive and filter) journeys | same |
| UX | `frontend/tests/ux`: one case per screen and state | 12 | same |
| Workflow (WF-) and integration (IT-) | owning journeys that use this epic | WF-29, WF-30 and WF-40 steps (question bank, question editor, import); the customer quiz reads published questions from EPIC-CUS-06 | - |

{blue}O (OWASP suite): the criteria of section 7a; N (negative cases): one per refusal row of the steps tables; F (performance): the list endpoints at the stated sizes. These suites are named here and written once their skills exist.{/blue}

## 11. Open points

{blue}Each point has a suggested answer; none is confirmed.{/blue}

| # | Point | Suggested answer |
|---|---|---|
| P-1 | HF CNT-30 draws four answer options; contract and criteria say the correct option is 1 to 3 | Built for three options in one setting of `QuestionOptionRules`; the owner confirms whether the screen or the contract is right |
| P-2 | The stories name `features/admin-content`; the structure has `features/content` | Use `features/content` (F17) |
| P-3 | No platform class reads zip archives safely (entry count, size, nesting, path) | {blue}Suggested: add an `ArchiveReader` to the platform register; until then `PictureZipReader` is written here{/blue} |
| P-4 | EPIC-CUS-06 says the question bank epic implements `QuestionReaderPort`, which is defined in `libs/assessment`; rule B3 forbids content importing assessment | Content gives `PublishedQuestionReader`; the adapter that implements the port sits in the assessment library or an app. The assessment owner confirms |
| P-5 | Restore of an archived question has no operation (TBD-CNT02-02) though CNT-29 shows it | Transition row Archived to Draft is in the table but switched off; the button is hidden |
| P-6 | How the approver is named is not in the contract (30-02 says 'the named approver') | {blue}Suggested: `approverId` in API-CNT-15 when the status becomes inReview; only that person may publish{/blue} |
| P-7 | Error or warning for each finding of the import check is an open point of the story | {blue}Suggested: error for a wrong answer, empty option or duplicate number; warning for a missing Hindi text or missing picture{/blue} |
| P-8 | `ContentReadinessPort` (EPIC-TEN-01) needs counts of lessons, questions, answers and videos | Each content epic gives one source; this epic gives `QuestionReadinessSource`; the class that merges them is named by the TEN-01 owner |
| P-9 | A loaded question needs a recorded review before publishing (story 3 algorithm) | Built: `ReviewStepRecorder.assertReviewed` refuses publish of an imported question with no `sent` and `approved` step |

## 12. Version history

| Version | Date | Change |
|---|---|---|
| 0.1 | 29 Dec 2026 | First draft (pass 1) |
| 0.1 rev. S20.1 | 29 Dec 2026 | Section 3a "Libraries from the HLD" and database items added |
