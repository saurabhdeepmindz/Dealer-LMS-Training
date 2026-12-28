# LLD · EPIC-CNT-03 Assistant knowledge

**Version 0.1** · 29 Dec 2026 · Draft for review · Pass 1 (design only; pseudo-code comes after acceptance)  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose, scope, status

This is the Low-Level Design of **EPIC-CNT-03**, the assistant knowledge. It designs the **approved answers** of a tenant (list, add, edit, approve, retire), the review of the **questions the assistant could not answer** and of the **language-model answers** (list, turn into a draft answer, mark not relevant, flag for safety review), the **platform side of the chat** (what the chat is given and what it sends back), the **vehicle models** with hotspots, the loading of the answers and vehicle models from the starting-content template, and the checks that the assistant settings page needs. The unanswered-question records, the answer log, the review queue and the settings provider are written by EPIC-CUS-05; the settings operations API-SET-05 and 06 by EPIC-TEN-01; this epic **uses** them and writes only what is left. The back end is phase 1; the two screens (TEN-31 assistant settings with approved answers, CNT-32 review) are phase 2.

| Item | Value |
|---|---|
| Stories | 11 (9 back-end stories of phase 1, 2 screen stories of phase 2): US-CNT03-001 to US-CNT03-011 |
| Epic criteria | 17 (AC-SEC-CNT03-nn), all placed in section 7a and in a slice; codes with no control are N/A with a reason |
| Contracts owned | API-CNT-18 to 24 (approved answers, unanswered and model answers); uses API-SET-05 and 06 (EPIC-TEN-01) and API-FIL-01 to 03 (EPIC-CNT-01) |
| Screens | TEN-31 Assistant settings, CNT-32 Unanswered and language-model answers review |
| Sources read | The epic, its stories and contracts; the high-fidelity pages named in the stories; the LLD of EPIC-PLT-01 (platform security classes); the project structure v0.6; the back-end and front-end scaffold; the HLD and the API rules |
| Status | Draft v0.1 for review |

**Documents that do not exist yet.** There is **no coding and documentation standard** and **no foundation data model** in this project (those steps were deferred). So: (1) the limits of this LLD are taken from the skill, **250 lines per class and 30 lines per method**; (2) the data this epic needs is listed in section 5, marked {blue}Suggested - to confirm{/blue}, and moves into the foundation data model when that step is done.

**Paths.** Back-end paths start at `source-code/backend`, front-end paths at `source-code/frontend`, `docs/` is at the repository root. The security controls are reused from the platform security classes (LLD-EPIC-PLT-01, the table in its section 3 named *Platform security classes (reuse register)*); this LLD never redesigns them.

## 2. Approach in plain words

- **Reuse first.** Security controls come from the platform register (LLD-EPIC-PLT-01); shared content rules (versions, Hindi rule, publish right, file links, template loader, language counter) from LLD-EPIC-CNT-01; the unanswered records, the answer log, the review queue and the settings provider from LLD-EPIC-CUS-05; the assistant settings operations from LLD-EPIC-TEN-01. No class of those is written again.
- **Layers decide where a class sits (rule B3).** Approved answers and vehicle models are in `libs/content`. Anything that must read the unanswered records or the answer log (both in `libs/assistant`, which sits above content) is written in `libs/assistant` or in an app, never in `libs/content`.
- **The chat is a separate code base.** This epic writes only the platform side: a signed, tenant-bound read of approved answers and settings, and a write-back of unanswered questions and answer-log entries (both through the classes of EPIC-CUS-05). The chat contract is TBD-Future (TBD-CNT03-01); routes are {blue}suggested{/blue}.
- **Only approved answers reach the assistant.** A draft, an answer in review or a retired answer is never returned to the chat or to the customer window; the one reader is `ApprovedAnswerReader`.
- **Versions are never overwritten (T5).** Saving an answer writes a new version row; retiring keeps every version and the history of answers given stays readable.
- **Thin controllers, small classes.** A controller has a route, a permission, a DTO and one service call; a class stays within 250 lines and a method within 30.
- **Assume, never block.** The chat contract, the vehicle-model operations, the answer template, the customer-ID file, the safety notification and the settings limit rules are reached through ports with stand-ins (TBD-CNT03-01 to 06).

## 3. Reuse and change register

### 3.1 What exists in the source today

| Item | What is there | Action | Why |
|---|---|---|---|
| backend/libs/content | `src/index.ts`, `src/module.ts`; LLD-EPIC-CNT-01 and CNT-02 add their classes | Extend | Approved answers, vehicle models, hotspots, the readers for the chat and for other libraries |
| backend/libs/assistant | `src/index.ts`, `src/module.ts`; LLD-EPIC-CUS-05 adds `UnansweredQuestionRepository`, `FallbackReviewQueue`, `AnswerLogRepository`, `AssistantSettingsProvider` | Extend | `UnansweredReviewService` and its list policy (they read the records of EPIC-CUS-05 and call content, which assistant may do) |
| backend/apps/admin-api | `main.ts`, `module.ts`, folders `controllers dtos guards interceptors services transformer` | Extend | Controllers in `controllers/content/` (B15) |
| backend/apps/customer-api | Same folders, empty | Extend | `controllers/chat/` for the platform side of the chat; `services/` for the chat content service |
| backend/apps/background-worker | `main.ts`, `module.ts`, `services/.gitkeep`; LLD-EPIC-PLT-02 adds `processors/` | Extend | One handler for the assistant-settings-changed message |
| backend/migrations/ | Only `.gitkeep` | Extend | Four migrations (approved_answer, approved_answer_version, vehicle_model, hotspot) |
| frontend/src/features/content | `components hooks schemas services types`, `index.ts`; CNT-01 and CNT-02 add screens | Extend | `ApprovedAnswersPanel` and the review page (the stories name `features/admin-assistant` and `features/admin-content-review`, point P-2) |
| frontend/src/features/tenant-settings | `components hooks schemas services types`, `index.ts` (empty); EPIC-TEN-01 adds its pages | Extend | `AssistantSettingsPage` (TEN-31) that hosts the panel and uses API-SET-05 and 06 |

### 3.2 Platform and domain

Everything in this epic is **domain**. No platform class is changed. One platform request of EPIC-CUS-05 is used: `FreeTextMasker` in `libs/common`. {blue}One method is requested from EPIC-CUS-05: `AnswerLogRepository.listModelAnswers` (point P-5).{/blue}

### 3.3 Story hint and class name

The stories name classes and libraries in their hints. Where this LLD uses another name or folder, the table says why (the structure v0.6 has no library named in the hint).

| Story hint | Class or place in this LLD | Reason |
|---|---|---|
| ApprovedAnswerService (libs/assistant-knowledge) | ApprovedAnswerService (create, save, approve, retire), ApprovedAnswerQuery (list), ApprovedAnswerReader (published, for the chat and other libraries) in `libs/content` | `libs/assistant-knowledge` is not in the structure; one class for each job |
| UnansweredQuestionService (libs/assistant-knowledge) | `UnansweredReviewService` in `libs/assistant` (list, resolve, flag) | The unanswered records live in `libs/assistant` (EPIC-CUS-05); content cannot import above itself (B3) |
| unanswered_item, model_answer, answer_log tables | Not created here: `unanswered_question` and the answer log of LLD-EPIC-CUS-05 | Written once, by the owner of the data |
| ConversationAdapter (platform side) (stories) | `ChatContentController` and `ChatContentService` in `apps/customer-api` | The chat gateway adapter (platform to chat) is `ConversationServiceAdapter` of EPIC-CUS-05; this one is the chat to platform side |
| RiderQuestionMasker (planned) | `FreeTextMasker.mask` of EPIC-CUS-05 (libs/common) | Already requested and written there |
| AssistantSettingsService (libs/settings, story 9) | Not written here: `AssistantSettingsService` of LLD-EPIC-TEN-01 (ST-TEN01-006-BE-06; API-SET-05 and 06); this epic adds `AssistantSettingsChangedHandler` and `AssistantPictureRules` | Decision of 28 Dec 2026: TEN-01 owns the operations |
| AssistantSettingsPage and ApprovedAnswersPanel (features/admin-assistant) | `AssistantSettingsPage` in `features/tenant-settings`, `ApprovedAnswersPanel` in `features/content` | Feature names follow the FRD module (F17) |
| UnansweredReviewPage (features/admin-content-review) | `UnansweredReviewPage` in `features/content` | Same |

### 3.4 Classes of this epic that other epics use (reuse register)

Names, folders and methods in this table are stable once the LLD is accepted; a later epic never renames them. Columns: class, folder, methods, how another epic uses it, sub-task.

| Class | Folder | Methods | How another epic uses it | Sub-task |
|---|---|---|---|---|
| ApprovedAnswerRepository | `backend/libs/content/src/repositories/approved-answer/` | listPage, findForTenant, findByCode, insert, update, setStatus, nextCode, listPublished | Not called by another epic; use ApprovedAnswerReader. | ST-CNT03-001-BE-03 |
| VideoFlagReaderPort | `backend/libs/content/src/ports/` | flagsFor | Implemented by the answer-video epic (EPIC-CNT-04, `AnswerVideoFlagReader`); only `ApprovedAnswerQuery` calls it. | ST-CNT03-001-BE-05 |
| ApprovedAnswerReader | `backend/libs/content/src/services/` | publishedFor, publishedPage, find | The only reader of approved answers for the chat and for other libraries (the assistant window source binds over `publishedPage`); returns status approved only. | ST-CNT03-002-BE-02 |
| ApprovedAnswerReaderAdapter | `backend/libs/content/src/adapters/` | withVideo | Bind to `ApprovedAnswerReaderPort` of EPIC-TEN-01: which of these answer ids are approved and have a video. | ST-CNT03-002-BE-03 |
| ApprovedAnswerTransitions | `backend/libs/content/src/policies/` | table | Table of allowed steps for answers (draft, inReview, approved, retired). | ST-CNT03-002-BE-04 |
| AnswerChangeSummary | `backend/libs/content/src/services/` | between | Call between(old, new) to get the old and new value that the audit entry holds. | ST-CNT03-002-BE-05 |
| UnansweredReviewService | `backend/libs/assistant/src/services/` | list, resolve, flag | Not called by another epic; the dealer view uses its own port (EPIC-DLR-01). | ST-CNT03-004-BE-01 |
| SafetyNotifierPort | `backend/libs/assistant/src/ports/` | flagged | Implemented later by the safety notification (TBD-CNT03-05); only `UnansweredReviewService.flag` calls it. | ST-CNT03-005-BE-01 |
| VehicleModelService | `backend/libs/content/src/services/` | list, find, create, save, publish, listPublished, types | EPIC-CUS-03 binds its `VehicleModelSourcePort` over `listPublished` and `find` (adapter in the learning library); EPIC-CNT-02 binds its `VehicleTypeListPort` over `types`. | ST-CNT03-007-BE-05 |
| VehicleTypeListAdapter | `backend/libs/content/src/adapters/` | allowed | Bind to `VehicleTypeListPort` of EPIC-CNT-02. | ST-CNT03-007-BE-08 |
| VehicleModelController | `backend/apps/admin-api/src/controllers/content/` | list, open, create, save, publish | {blue}Routes TBD-Future (TBD-CNT03-02); no contract yet.{/blue} | ST-CNT03-007-BE-09 |
| AnswerLanguageCountSource | `backend/libs/content/src/services/` | countMissing | Registered with `PublishedContentCounter` (CNT-01): approved answers with no Hindi text. | ST-CNT03-008-BE-03 |
| AssistantPictureRules | `backend/libs/content/src/policies/` | assertAccepted | The settings save calls it for the assistant picture id, over `StoredFileLinkChecker` with purpose `assistantPicture` (point P-7). | ST-CNT03-009-BE-01 |

### 3.5 Platform classes this epic reuses (from LLD-EPIC-PLT-01)

| Platform class | Folder | Used in slices | Criteria served here |
|---|---|---|---|
| RouteGuard | `backend/libs/security/src/guards/` | 1, 2, 3, 4, 5 | 2 |
| RequirePermission | `backend/libs/security/src/decorators/` | - | 2 |
| TenantContext | `backend/libs/database/src/` | 2, 6, 7, 9 | 0 |
| BaseModel | `backend/libs/database/src/models/` | 1 | 2 |
| TenancyProbe | `backend/tests/tenancy/` | - | 1 |
| StrictValidationPipe | `backend/libs/core/src/pipes/` | 2, 5 | 1 |
| SortFilterWhitelist | `backend/libs/core/src/services/` | 1 | 1 |
| SearchTerm | `backend/libs/database/src/utils/` | 1 | 0 |
| OutputEncoder | `frontend/src/components/shared/OutputEncoder/` | 10, 11 | 2 |
| FileChecker | `backend/libs/infrastructure/src/services/` | - | 2 |
| StatusTransitionPolicy | `backend/libs/core/src/policies/` | 2, 5 | 2 |
| IdempotencyInterceptor | `backend/libs/core/src/interceptors/` | 2, 5 | 2 |
| TransactionHelper | `backend/libs/database/src/services/` | 2, 3, 5, 7 | 0 |
| RequestLimitsPolicy | `backend/libs/security/src/policies/` | 1 | 0 |
| MaskedLogger | `backend/libs/observability/src/services/` | 4 | 1 |
| ResponseMapper | `backend/libs/core/src/services/` | 1 | 2 |
| StandardErrorFilter | `backend/libs/core/src/filters/` | 2 | 0 |
| AuditWriter | `backend/libs/audit/src/services/` | 2, 3, 5, 7, 9 | 2 |
| ReplayGuard | `backend/libs/security/src/services/` | 6 | 1 |
| SignatureGuard | `backend/libs/security/src/guards/` | 6 | 1 |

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

**Database items.** Tables of section 5: `approved_answer`, `approved_answer_version`, `vehicle_model`, `hotspot`, `audit_entry`. For each table this epic owns: a Knex migration with a timestamp name (up and down), a row-level policy through `TenantPolicyBuilder` when the table holds tenant data, an ObjectionJS model, a repository on Knex behind its contract, wiring at run time, and an integration test on PostgreSQL run as the application role (not superuser, not table owner).

## 4. Architecture

### 4.1 Back-end classes and layers

```mermaid
flowchart TB
  subgraph APPS["apps"]
    ADM["admin-api: ApprovedAnswerController, ApprovedAnswerWriteController, ApprovedAnswerStatusController, UnansweredController, UnansweredActionController"]
    CUA["customer-api: ChatContentController, ChatContentService"]
    WRK["background-worker: AssistantSettingsChangedHandler"]
  end
  subgraph AST["domain: libs/assistant"]
    URS["UnansweredReviewService, UnansweredListPolicy"]
    C5["from EPIC-CUS-05: UnansweredQuestionRepository, UnansweredQuestionRecorder, AssistantAnswerLog, FallbackReviewQueue, AssistantSettingsProvider"]
  end
  subgraph DOM["domain: libs/content"]
    AAS["ApprovedAnswerService, ApprovedAnswerQuery, ApprovedAnswerReader, ApprovedAnswerTransitions, AnswerChangeSummary"]
    VMS["VehicleModelService, HotspotRules, VehiclePictureRules, AssistantPictureRules"]
    LDR["AnswerTemplatePartLoader, VehicleModelPartLoader"]
    C1["from EPIC-CNT-01: ContentVersionService, HindiRulePolicy, PublishPolicy, StoredFileLinkChecker, TemplatePartLoader"]
  end
  subgraph TEN["libs/tenants (lower)"]
    TS["TenantSettingsReader, AssistantSettingsService (TEN-01)"]
  end
  ADM --> AAS
  ADM --> URS
  CUA --> AAS
  CUA --> C5
  CUA --> TS
  URS --> C5
  URS --> AAS
  WRK --> C5
  AAS --> C1
  VMS --> C1
  LDR --> AAS
  LDR --> VMS
```

An arrow means "calls". `libs/assistant` sits above `libs/content`, so `UnansweredReviewService` may call `ApprovedAnswerService`; the other way is not allowed (rule B3). The platform guards, pipe, filter and interceptors are applied globally (LLD-EPIC-PLT-01) and `TenantOpenGuard` refuses a suspended tenant (LLD-EPIC-PLT-02); they are not shown again. The ports defined in higher libraries (`ApprovedQuestionSourcePort` of EPIC-CUS-04, `VehicleModelSourcePort` of EPIC-CUS-03) are implemented there over the read services of this epic (point P-4).

### 4.2 Status life

```mermaid
stateDiagram-v2
  [*] --> Draft: ApprovedAnswerService.create
  Draft --> Draft: save (new version)
  Draft --> InReview: save with status inReview
  InReview --> Draft: returned
  InReview --> Approved: approve (Hindi text present)
  Approved --> Draft: save (new version, approved one stays until re-approved)
  Draft --> Retired: ApprovedAnswerService.retire
  InReview --> Retired: retire
  Approved --> Retired: retire (assistant stops at once)
  Retired --> [*]
```

```mermaid
stateDiagram-v2
  [*] --> ToReview: recorded by the chat (EPIC-CUS-05)
  ToReview --> AddedAsDraft: resolve addAsAnswer
  ToReview --> NotRelevant: resolve notRelevant
  ToReview --> Flagged: flag (model answer)
  Flagged --> ToReview: flag cleared
  AddedAsDraft --> [*]
  NotRelevant --> [*]
```

### 4.3 Front-end folders

Two features are touched. `features/content/` gets `ApprovedAnswersPanel`, `ApprovedAnswerTable`, `ApprovedAnswerDialog`, `DeleteAnswerDialog`, `UnansweredReviewPage`, `ReviewTabs`, `UnansweredTable`, `ModelAnswerTable`, `AddAsAnswerDialog`, their hooks, services (`ApprovedAnswerApi`, `UnansweredApi`), schemas and types. `features/tenant-settings/` gets `AssistantSettingsPage` that holds the settings cards (API-SET-05 and 06, EPIC-TEN-01) and the panel. The shared console set (`ConsoleShell`, `ConfirmDialog`, `StateMessage`, `Pill`) and `PictureField`, `useFileUpload`, `useIdempotentAction` are cited. Pages in `src/app/(console)/` are thin wrappers (F1); addresses are in `src/constants/addressMap.ts` (F18): `/settings/assistant`, `/content/review`. Answer texts are data, not interface text.

## 5. Data

The foundation data model does not exist yet. {blue}Suggested - to confirm: the tables this epic needs, to be merged into the foundation data model later. Every tenant-owned table has `tenant_id` and a row-level policy added by `TenantPolicyBuilder.apply` (LLD-EPIC-PLT-01) in the migration that creates it.{/blue}

{blue}

| Table | Library (owner) | Main columns | Rule | Criteria |
|---|---|---|---|---|
| approved_answer | libs/content | id, tenant_id, code, status (draft, inReview, approved, retired), current_version, approved_version, suggested, linked_unanswered_id, created_at | Unique on tenant and code (A-01, A-02); retired keeps every version | 31-01, 31-06 |
| approved_answer_version | libs/content | id, tenant_id, approved_answer_id, version, question_en, question_hi, text_en, text_hi, topic, saved_by, saved_at | Append only (T5) | 31-08 |
| vehicle_model | libs/content | id, tenant_id, name, vehicle_type, picture_file_id, status (draft, published), sample, created_at | One row per model; `sample` marks starting content | X-02 |
| hotspot | libs/content | id, tenant_id, vehicle_model_id, x_percent, y_percent, text_en, text_hi, position | Percent positions 0 to 100 | X-02 |
| unanswered_question, answer log | libs/assistant (EPIC-CUS-05) | see LLD-EPIC-CUS-05 section 5 | Read and changed through the classes of EPIC-CUS-05; not created here | 32-01, 32-03 |
| audit_entry | libs/audit (PLT-01) | see LLD-EPIC-PLT-01 section 5 | Every change: who, what, when, old and new value | 31-08, 32-07 |

{/blue}

Read and write per story (tables of other epics are read only):

| Story | Reads | Writes |
|---|---|---|
| 001 | approved_answer, approved_answer_version, answer_video (flags) | none |
| 002 | approved_answer, approved_answer_version, topic | approved_answer, approved_answer_version, audit_entry |
| 003 | approved_answer | approved_answer, audit_entry |
| 004 | unanswered_question, answer log (EPIC-CUS-05) | none |
| 005 | unanswered_question, approved_answer | unanswered_question, approved_answer, approved_answer_version, audit_entry |
| 006 | approved_answer, tenant settings (TEN-01) | unanswered_question, answer log (through EPIC-CUS-05) |
| 007 | vehicle_model, hotspot | vehicle_model, hotspot, audit_entry |
| 008 | template | approved_answer, vehicle_model, hotspot, audit_entry |
| 009 | assistant settings (TEN-01) | audit_entry |
| 010, 011 | none (screens use the contracts only) | none |

## 6. Slices

A **slice** is one story with its classes (back end) or one screen with its states (front end, phase 2). 11 slices, 77 files (sub-tasks), 77 classes. Sub-task kinds: **BE** back-end code (53), **FE** front-end code (24), **IN** infrastructure, rule and document items (0). A migration is listed as a class named `<Name>Migration` so that it has an ID. Each class is planned within 250 lines and each method within 30 lines. Admin screens are phase 2; the back-end slices are phase 1.

### Slice 1: Approved answers: list with search, sort and video flags (US-CNT03-001)

Story: Platform lists the approved answers of a tenant. Size: Medium. phase 1. Criteria served: 31-01, 31-03, 31-08 (AC-SEC-CNT03-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CNT03-001-BE-01 | `backend/libs/content/src/models/approved-answer.model.ts` | ApprovedAnswerModel: tableName, relationMappings | 31-01 | none (internal) | new |
| ST-CNT03-001-BE-02 | `backend/libs/content/src/models/approved-answer-version.model.ts` | ApprovedAnswerVersionModel: tableName, relationMappings | 31-08 | none (internal) | new |
| ST-CNT03-001-BE-03 | `backend/libs/content/src/repositories/approved-answer/{contract,database,index}.ts` | ApprovedAnswerRepository: listPage, findForTenant, findByCode, insert, update, setStatus, nextCode, listPublished | 31-01 | none (internal) | new |
| ST-CNT03-001-BE-04 | `backend/libs/content/src/repositories/approved-answer-version/{contract,database,index}.ts` | ApprovedAnswerVersionRepository: insert, listFor, find, markApproved | 31-08 | none (internal) | new |
| ST-CNT03-001-BE-05 | `backend/libs/content/src/ports/video-flag-reader.port.ts` | VideoFlagReaderPort: flagsFor | - | none (internal) | new |
| ST-CNT03-001-BE-06 | `backend/libs/content/src/ports/video-flag-reader.fakes.ts` | InMemoryVideoFlags: flagsFor, seed | - | none (internal) | new |
| ST-CNT03-001-BE-07 | `backend/libs/content/src/services/approved-answer-query.service.ts` | ApprovedAnswerQuery: list, open | 31-01 | none (internal) | new |
| ST-CNT03-001-BE-08 | `backend/libs/content/src/policies/approved-answer-list.policy.ts` | ApprovedAnswerListPolicy: assertSort, assertFilter, assertPage | 31-01 | none (internal) | new |
| ST-CNT03-001-BE-09 | `backend/apps/admin-api/src/controllers/content/approved-answer.controller.ts` | ApprovedAnswerController: list | 31-01 | API-CNT-18 | new |
| ST-CNT03-001-BE-10 | `backend/apps/admin-api/src/dtos/content/list-answers-query.dto.ts` | ListAnswersQueryDto: (limit, cursor, search, sort, status, topic) | 31-01 | API-CNT-18 | new |
| ST-CNT03-001-BE-11 | `backend/apps/admin-api/src/transformer/approved-answer.transformer.ts` | ApprovedAnswerTransformer: toListItem, toDetail | 31-03 | API-CNT-18 | new |
| ST-CNT03-001-BE-12 | `backend/migrations/YYYYMMDDHHmm_create_approved_answer.ts` | CreateApprovedAnswerMigration: up, down | 31-01 | none (internal) | new |
| ST-CNT03-001-BE-13 | `backend/migrations/YYYYMMDDHHmm_create_approved_answer_version.ts` | CreateApprovedAnswerVersionMigration: up, down | 31-08 | none (internal) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| ApprovedAnswerController.list | 1 `RouteGuard.canActivate` with the content permission refuses other roles and logs (**role check**). 2 ApprovedAnswerListPolicy checks the query. 3 ApprovedAnswerQuery.list. 4 Answer with ApprovedAnswerTransformer.toListItem. | RouteGuard.canActivate, ApprovedAnswerListPolicy.assertPage, ApprovedAnswerQuery.list, ResponseMapper.map |
| ApprovedAnswerQuery.list | 1 SortFilterWhitelist and RequestLimitsPolicy check names and page size. 2 SearchTerm.toLikePattern for search words. 3 ApprovedAnswerRepository.listPage with the tenant condition (**no data of another tenant**). 4 VideoFlagReaderPort.flagsFor(answer ids of the page) adds one flag for each language (English, Hindi). 5 Return the page and the cursor. | SortFilterWhitelist.assertSort, RequestLimitsPolicy.assertWithin, SearchTerm.toLikePattern, ApprovedAnswerRepository.listPage, VideoFlagReaderPort.flagsFor |
| ApprovedAnswerRepository.findForTenant | BaseModel.forTenant and row-level security: an id of another tenant gives ContentNotFoundException (CNT-01). | BaseModel.forTenant |

### Slice 2: Approved answers: add, edit, send for review and approve (US-CNT03-002)

Story: Platform adds, edits and publishes an approved answer. Size: High. phase 1. Criteria served: 31-02, 31-04, 31-06, 31-07, 31-08 (AC-SEC-CNT03-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CNT03-002-BE-01 | `backend/libs/content/src/services/approved-answer.service.ts` | ApprovedAnswerService: create, save, retire | 31-08 | none (internal) | new |
| ST-CNT03-002-BE-02 | `backend/libs/content/src/services/approved-answer-reader.service.ts` | ApprovedAnswerReader: publishedFor, publishedPage, find | - | none (internal) | new |
| ST-CNT03-002-BE-03 | `backend/libs/content/src/adapters/approved-answer-reader.adapter.ts` | ApprovedAnswerReaderAdapter: withVideo | - | none (internal) | new |
| ST-CNT03-002-BE-04 | `backend/libs/content/src/policies/approved-answer-transitions.policy.ts` | ApprovedAnswerTransitions: table | 31-06 | none (internal) | new |
| ST-CNT03-002-BE-05 | `backend/libs/content/src/services/answer-change-summary.service.ts` | AnswerChangeSummary: between | 31-08 | none (internal) | new |
| ST-CNT03-002-BE-06 | `backend/apps/admin-api/src/controllers/content/approved-answer-write.controller.ts` | ApprovedAnswerWriteController: create, update | 31-02, 31-04, 31-07 | API-CNT-19, API-CNT-20 | new |
| ST-CNT03-002-BE-07 | `backend/apps/admin-api/src/dtos/content/create-answer.dto.ts` | CreateAnswerDto: (question, text per language, topic, suggested) | 31-04 | API-CNT-19, API-CNT-20 | new |
| ST-CNT03-002-BE-08 | `backend/apps/admin-api/src/dtos/content/update-answer.dto.ts` | UpdateAnswerDto: (baseVersion, fields, status) | 31-04 | API-CNT-19, API-CNT-20 | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| ApprovedAnswerWriteController.create / update | 1 Role check (**role check**: Tenant Administrator or Content Owner only). 2 StrictValidationPipe refuses a wrong type, length or range (**field named**). 3 Idempotency-Key required (**a double click has no second effect**). 4 Errors go to StandardErrorFilter. | RouteGuard.canActivate, StrictValidationPipe.transform, IdempotencyInterceptor.intercept, StandardErrorFilter.catch |
| ApprovedAnswerService.create | 1 TopicRepository (CNT-02) checks the topic is in the tenant's list. 2 ApprovedAnswerRepository.nextCode gives A-nn. 3 In TransactionHelper.run: insert the answer (Draft) and version 1, AuditWriter.record with the new value. | TopicRepository.listForTenant, ApprovedAnswerRepository.nextCode, TransactionHelper.run, AuditWriter.record |
| ApprovedAnswerService.save | 1 Read the answer (**tenant filter**). 2 ContentVersionService.assertBase refuses an older base version. 3 StatusTransitionPolicy.assertAllowed(ApprovedAnswerTransitions.table). 4 For approved: PublishPolicy.assertMayPublish and HindiRulePolicy.assertReadyToPublish. 5 In one transaction: update, new version with ContentVersionService.nextNumber, AuditWriter.record with AnswerChangeSummary.between(old, new) (**who, what, when, old and new**). | ApprovedAnswerRepository.findForTenant, ContentVersionService.assertBase, StatusTransitionPolicy.assertAllowed, PublishPolicy.assertMayPublish, HindiRulePolicy.assertReadyToPublish, AnswerChangeSummary.between, TransactionHelper.run, AuditWriter.record |
| ApprovedAnswerReader.publishedFor | Return the approved version of each answer of the tenant in one language (question, text, code, topic); status approved only; tenant from TenantContext.requireTenant, never from a parameter. | ApprovedAnswerRepository.listPublished, TenantContext.requireTenant |
| ApprovedAnswerReaderAdapter.withVideo | Filter the given answer ids to the approved ones and keep those with a published video, using VideoFlagReaderPort.flagsFor. | ApprovedAnswerRepository.findForTenant, VideoFlagReaderPort.flagsFor |

### Slice 3: Approved answers: retire and keep the history (US-CNT03-003)

Story: Platform retires an approved answer and keeps its history. Size: Low. phase 1. Criteria served: 31-01 (AC-SEC-CNT03-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CNT03-003-BE-01 | `backend/apps/admin-api/src/controllers/content/approved-answer-status.controller.ts` | ApprovedAnswerStatusController: remove | 31-01 | API-CNT-21 | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| ApprovedAnswerStatusController.remove | 1 Role check. 2 ApprovedAnswerService.retire. 3 Answer 204. | RouteGuard.canActivate, ApprovedAnswerService.retire |
| ApprovedAnswerService.retire | 1 Read the answer of the tenant. 2 In one transaction set Retired (from any state), keep every version, AuditWriter.record. 3 The assistant stops using it at once because `ApprovedAnswerReader` returns approved answers only. | ApprovedAnswerRepository.setStatus, TransactionHelper.run, AuditWriter.record |

### Slice 4: Unanswered questions and model answers: list (US-CNT03-004)

Story: Platform lists the questions the assistant could not answer. Size: Medium. phase 1. Criteria served: 32-01, 32-03, 32-04, 32-05, 32-07 (AC-SEC-CNT03-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CNT03-004-BE-01 | `backend/libs/assistant/src/services/unanswered-review.service.ts` | UnansweredReviewService: list, resolve, flag | 32-01, 32-03, 32-07 | none (internal) | new |
| ST-CNT03-004-BE-02 | `backend/libs/assistant/src/policies/unanswered-list.policy.ts` | UnansweredListPolicy: assertSort, assertFilter, assertPage | 32-05 | none (internal) | new |
| ST-CNT03-004-BE-03 | `backend/apps/admin-api/src/controllers/content/unanswered.controller.ts` | UnansweredController: list | 32-01 | API-CNT-22 | new |
| ST-CNT03-004-BE-04 | `backend/apps/admin-api/src/dtos/content/list-unanswered-query.dto.ts` | ListUnansweredQueryDto: (tab, limit, cursor, sort, status, period) | 32-05 | API-CNT-22 | new |
| ST-CNT03-004-BE-05 | `backend/apps/admin-api/src/transformer/unanswered.transformer.ts` | UnansweredTransformer: toItem, toModelAnswer | 32-04 | API-CNT-22 | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| UnansweredController.list | 1 Role check (Content Owner, Tenant Administrator, Platform Administrator). 2 UnansweredListPolicy checks the tab (unanswered or model answers), sort, filter and page (**list of allowed names**). 3 UnansweredReviewService.list. | RouteGuard.canActivate, UnansweredListPolicy.assertSort, UnansweredReviewService.list |
| UnansweredReviewService.list | 1 Tab unanswered: UnansweredQuestionRepository.listPaged(tenant, filter) of EPIC-CUS-05 (tenant condition, paged). 2 Tab model answers: AnswerLogRepository.listModelAnswers ({blue}point P-5{/blue}). 3 Return **masked text only**, the count, last date, dealer and status; the text was masked with FreeTextMasker.mask when stored and no customer id or name is read. 4 Anything logged goes through MaskedLogger. | UnansweredQuestionRepository.listPaged, AnswerLogRepository.listModelAnswers, FreeTextMasker.mask, MaskedLogger.log |

### Slice 5: Unanswered questions: add as draft answer, mark not relevant, flag for safety review (US-CNT03-005)

Story: Platform turns an unanswered question into a draft answer or flags a model answer. Size: High. phase 1. Criteria served: 32-02, 32-06 (AC-SEC-CNT03-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CNT03-005-BE-01 | `backend/libs/assistant/src/ports/safety-notifier.port.ts` | SafetyNotifierPort: flagged | - | none (internal) | new |
| ST-CNT03-005-BE-02 | `backend/libs/assistant/src/ports/safety-notifier.fakes.ts` | NoOpSafetyNotifier: flagged | - | none (internal) | new |
| ST-CNT03-005-BE-03 | `backend/libs/assistant/src/policies/unanswered-transitions.policy.ts` | UnansweredTransitions: table | 32-06 | none (internal) | new |
| ST-CNT03-005-BE-04 | `backend/apps/admin-api/src/controllers/content/unanswered-action.controller.ts` | UnansweredActionController: resolve, flag | 32-02, 32-06 | API-CNT-23, API-CNT-24 | new |
| ST-CNT03-005-BE-05 | `backend/apps/admin-api/src/dtos/content/resolve-unanswered.dto.ts` | ResolveUnansweredDto: (action: addAsAnswer or notRelevant, text, topic) | 32-02 | API-CNT-23, API-CNT-24 | new |
| ST-CNT03-005-BE-06 | `backend/apps/admin-api/src/dtos/content/flag-unanswered.dto.ts` | FlagUnansweredDto: (flagged: true or false) | 32-02 | API-CNT-23, API-CNT-24 | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| UnansweredActionController.resolve / flag | 1 Role check (**role check**; refusal logged). 2 StrictValidationPipe on the DTO. 3 IdempotencyInterceptor (**a repeat has no second effect**). | RouteGuard.canActivate, StrictValidationPipe.transform, IdempotencyInterceptor.intercept |
| UnansweredReviewService.resolve | 1 Read the item of the tenant (not found for another tenant). 2 StatusTransitionPolicy.assertAllowed(UnansweredTransitions.table): an item already resolved is refused without change. 3 addAsAnswer: ApprovedAnswerService.create with the question text linked to the item (Draft; the owner approves later). notRelevant: mark resolved with who and when. 4 One TransactionHelper.run with AuditWriter.record (**who, what, when**). | UnansweredQuestionRepository.findForTenant, StatusTransitionPolicy.assertAllowed, ApprovedAnswerService.create, TransactionHelper.run, AuditWriter.record |
| UnansweredReviewService.flag | 1 Read the model answer. 2 FallbackReviewQueue.flag (EPIC-CUS-05) sets or clears the flag. 3 SafetyNotifierPort.flagged on set ({blue}TBD-CNT03-05{/blue}). 4 AuditWriter.record in the same transaction. | FallbackReviewQueue.flag, SafetyNotifierPort.flagged, AuditWriter.record |

### Slice 6: The chat: approved answers and settings out, unanswered questions and answer log back (US-CNT03-006)

Story: Platform gives the chat its content and takes back unanswered questions. Size: High. phase 1. Criteria served: X-01 (AC-SEC-CNT03-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CNT03-006-BE-01 | `backend/apps/customer-api/src/controllers/chat/chat-content.controller.ts` | ChatContentController: read, returned | X-01 | none (internal) | new |
| ST-CNT03-006-BE-02 | `backend/apps/customer-api/src/services/chat-content.service.ts` | ChatContentService: read, record | - | none (internal) | new |
| ST-CNT03-006-BE-03 | `backend/apps/customer-api/src/transformer/chat-content.transformer.ts` | ChatContentTransformer: toContent, fromReturned | - | none (internal) | new |
| ST-CNT03-006-BE-04 | `backend/apps/customer-api/src/dtos/chat-returned.dto.ts` | ChatReturnedDto: (sessionRef, question, answer, flags) | - | none (internal) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| ChatContentController.read / returned | {blue}TBD-CNT03-01: routes suggested.{/blue} 1 SignatureGuard.canActivate verifies the signature and time of the call (**no valid signature or tenant session: refused**); ReplayGuard.checkAndRemember refuses an old or repeated call. 2 The tenant and the language come from the verified session, never from the body. 3 Call ChatContentService. | SignatureGuard.canActivate, ReplayGuard.checkAndRemember, TenantContext.requireTenant, ChatContentService.read |
| ChatContentService.read | 1 ApprovedAnswerReader.publishedFor(language): approved answers of the tenant only. 2 TenantSettingsReader.assistant (EPIC-TEN-01): name, labels, switch, limit, waiting messages. 3 ChatContentTransformer.toContent builds one body for the chat. A draft, in-review or retired answer is never in it. | ApprovedAnswerReader.publishedFor, TenantSettingsReader.assistant, ChatContentTransformer.toContent |
| ChatContentService.record | 1 ChatContentTransformer.fromReturned. 2 UnansweredQuestionRecorder.record (EPIC-CUS-05): matches the question; counts it or creates it, masked. 3 AssistantAnswerLog.append writes the answer log entry. This epic writes no table of its own here. | UnansweredQuestionRecorder.record, AssistantAnswerLog.append |

### Slice 7: Vehicle models with hotspots and pictures (US-CNT03-007)

Story: Platform keeps the vehicle models of a tenant. Size: Medium. phase 1. Criteria served: X-02 (AC-SEC-CNT03-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CNT03-007-BE-01 | `backend/libs/content/src/models/vehicle-model.model.ts` | VehicleModelModel: tableName, relationMappings | X-02 | none (internal) | new |
| ST-CNT03-007-BE-02 | `backend/libs/content/src/models/hotspot.model.ts` | HotspotModel: tableName | X-02 | none (internal) | new |
| ST-CNT03-007-BE-03 | `backend/libs/content/src/repositories/vehicle-model/{contract,database,index}.ts` | VehicleModelRepository: listForTenant, findForTenant, insert, update, setStatus, types | X-02 | none (internal) | new |
| ST-CNT03-007-BE-04 | `backend/libs/content/src/repositories/hotspot/{contract,database,index}.ts` | HotspotRepository: replaceFor, listFor | - | none (internal) | new |
| ST-CNT03-007-BE-05 | `backend/libs/content/src/services/vehicle-model.service.ts` | VehicleModelService: list, find, create, save, publish, listPublished, types | - | none (internal) | new |
| ST-CNT03-007-BE-06 | `backend/libs/content/src/policies/hotspot-rules.policy.ts` | HotspotRules: assertHotspots | - | none (internal) | new |
| ST-CNT03-007-BE-07 | `backend/libs/content/src/policies/vehicle-picture-rules.policy.ts` | VehiclePictureRules: assertAccepted | X-02 | none (internal) | new |
| ST-CNT03-007-BE-08 | `backend/libs/content/src/adapters/vehicle-type-list.adapter.ts` | VehicleTypeListAdapter: allowed | - | none (internal) | new |
| ST-CNT03-007-BE-09 | `backend/apps/admin-api/src/controllers/content/vehicle-model.controller.ts` | VehicleModelController: list, open, create, save, publish | - | none (internal) | new |
| ST-CNT03-007-BE-10 | `backend/migrations/YYYYMMDDHHmm_create_vehicle_model.ts` | CreateVehicleModelMigration: up, down | X-02 | none (internal) | new |
| ST-CNT03-007-BE-11 | `backend/migrations/YYYYMMDDHHmm_create_hotspot.ts` | CreateHotspotMigration: up, down | X-02 | none (internal) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| VehicleModelService.save | 1 Role check at the controller. 2 VehiclePictureRules.assertAccepted for the picture. 3 HotspotRules.assertHotspots: positions 0 to 100 percent, text in both languages, a count limit. 4 In one transaction VehicleModelRepository.update, HotspotRepository.replaceFor, AuditWriter.record. | VehiclePictureRules.assertAccepted, HotspotRules.assertHotspots, TransactionHelper.run, AuditWriter.record |
| VehiclePictureRules.assertAccepted | StoredFileLinkChecker.assertOwnedAccepted with purpose `vehiclePicture`: the file belongs to the tenant, was accepted by `ContentFileService.completeUpload` (type by content, size limit, damage check), and is a picture (**an unsafe file is refused**). | StoredFileLinkChecker.assertOwnedAccepted |
| VehicleModelService.listPublished | Return the Published models of the tenant with picture file id, hotspots and text in both languages; a Draft model is never returned. Tenant from TenantContext.requireTenant. | VehicleModelRepository.listForTenant, TenantContext.requireTenant |
| VehicleModelService.types | Distinct vehicle types of the tenant's models for the question editor's list. | VehicleModelRepository.types |

### Slice 8: Starting content: answers and vehicle models loaded from the template (US-CNT03-008)

Story: Platform loads the answers and vehicle data of a tenant from the template. Size: Medium. phase 1. Criteria served: none (no security criterion on the story) (AC-SEC-CNT03-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CNT03-008-BE-01 | `backend/libs/content/src/services/answer-template-part-loader.service.ts` | AnswerTemplatePartLoader: part, load | - | none (internal) | new |
| ST-CNT03-008-BE-02 | `backend/libs/content/src/services/vehicle-model-part-loader.service.ts` | VehicleModelPartLoader: part, load | - | none (internal) | new |
| ST-CNT03-008-BE-03 | `backend/libs/content/src/services/answer-language-count.service.ts` | AnswerLanguageCountSource: countMissing | - | none (internal) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| AnswerTemplatePartLoader.load | Implements `TemplatePartLoader` of CNT-01: validate each answer row, then write the answers as Draft with the sample mark and version 1 inside the caller's transaction ({blue}TBD-CNT03-03: template columns{/blue}). | ApprovedAnswerService.create, ContentTemplateChecker.check |
| VehicleModelPartLoader.load | Write the six vehicle models and their hotspots as Draft with the sample mark; a picture file of the template is stored through the file operations of CNT-01 first. {blue}TBD-CNT03-04: the customer's own vehicle ID file is not loaded.{/blue} | VehicleModelService.create, StoredFileLinkChecker.assertOwnedAccepted |

### Slice 9: Assistant settings: what this epic adds to the settings page rules (US-CNT03-009)

Story: Platform applies the assistant settings rules that the settings page needs. Size: Medium. phase 1. Criteria served: 31-05, 31-07, 31-08 (AC-SEC-CNT03-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CNT03-009-BE-01 | `backend/libs/content/src/policies/assistant-picture-rules.policy.ts` | AssistantPictureRules: assertAccepted | 31-05 | none (internal) | new |
| ST-CNT03-009-BE-02 | `backend/apps/background-worker/src/processors/assistant-settings-changed.handler.ts` | AssistantSettingsChangedHandler: handle | 31-07, 31-08 | none (internal) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| AssistantPictureRules.assertAccepted | StoredFileLinkChecker.assertOwnedAccepted with purpose `assistantPicture`: type by content, size and damage were checked by `ContentFileService.completeUpload`; a refused file never gets a link (**refused picture**). | StoredFileLinkChecker.assertOwnedAccepted |
| AssistantSettingsChangedHandler.handle | {blue}Point P-6.{/blue} Registered with JobConsumer for message `assistant-settings.changed`; MessageDedupe.claim drops a repeat (**no second effect**); inside TenantContext.run(tenant) call AssistantSettingsProvider.applyChange (EPIC-CUS-05) with the switch and limit state; AuditWriter.record the application. The save itself, its field checks, the limit rules and its audit entry are in `AssistantSettingsService.save` of LLD-EPIC-TEN-01. | MessageDedupe.claim, TenantContext.run, AssistantSettingsProvider.applyChange, AuditWriter.record |

### Slice 10: Assistant settings page with approved answers (TEN-31) (phase 2) (US-CNT03-010)

Story: Tenant Administrator keeps the approved answers on the assistant settings page. Size: Medium. phase 2. Criteria served: none (no security criterion on the story) (AC-SEC-CNT03-nn).

Screens and states: TEN-31 main; TEN-31 switch off; TEN-31 limit reached; TEN-31 no approved answers yet; TEN-31 add approved answer (dialog).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CNT03-010-FE-01 | `frontend/src/app/(console)/settings/assistant/page.tsx` | route /settings/assistant: (renders AssistantSettingsPage) | - | none (internal) | new |
| ST-CNT03-010-FE-02 | `frontend/src/features/tenant-settings/components/AssistantSettingsPage/AssistantSettingsPage.tsx` | AssistantSettingsPage: render | - | none (internal) | new |
| ST-CNT03-010-FE-03 | `frontend/src/features/tenant-settings/hooks/useAssistantSettings.ts` | useAssistantSettings: (hook) | - | none (internal) | new |
| ST-CNT03-010-FE-04 | `frontend/src/features/tenant-settings/services/assistant-settings.service.ts` | AssistantSettingsApi: read, save | - | none (internal) | new |
| ST-CNT03-010-FE-05 | `frontend/src/features/content/components/ApprovedAnswersPanel/ApprovedAnswersPanel.tsx` | ApprovedAnswersPanel: render | - | none (internal) | new |
| ST-CNT03-010-FE-06 | `frontend/src/features/content/components/ApprovedAnswerTable/ApprovedAnswerTable.tsx` | ApprovedAnswerTable: render | - | none (internal) | new |
| ST-CNT03-010-FE-07 | `frontend/src/features/content/components/ApprovedAnswerDialog/ApprovedAnswerDialog.tsx` | ApprovedAnswerDialog: render | - | none (internal) | new |
| ST-CNT03-010-FE-08 | `frontend/src/features/content/components/DeleteAnswerDialog/DeleteAnswerDialog.tsx` | DeleteAnswerDialog: render | - | none (internal) | new |
| ST-CNT03-010-FE-09 | `frontend/src/features/content/hooks/useApprovedAnswers.ts` | useApprovedAnswers: (hook) | - | none (internal) | new |
| ST-CNT03-010-FE-10 | `frontend/src/features/content/hooks/useAnswerActions.ts` | useAnswerActions: (hook) | - | none (internal) | new |
| ST-CNT03-010-FE-11 | `frontend/src/features/content/services/approved-answer.service.ts` | ApprovedAnswerApi: list, create, save, remove | - | none (internal) | new |
| ST-CNT03-010-FE-12 | `frontend/src/features/content/schemas/approvedAnswerSchema.ts` | ApprovedAnswerSchema: parse | - | none (internal) | new |
| ST-CNT03-010-FE-13 | `frontend/src/features/content/types/approved-answer.types.ts` | ApprovedAnswerTypes: (types) | - | none (internal) | new |
| ST-CNT03-010-FE-14 | `frontend/src/constants/addressMap.ts` | AddressMap (assistant): (ROUTES: assistant settings, review) | - | none (internal) | extend |

High-fidelity blocks and the component that draws each (skill v1.1; the ported stylesheet and the console frame come from the foundation, section 8):

| HF block | Component | States |
|---|---|---|
| Page head and Save | AssistantSettingsPage inside ConsoleShell (shared set) | all |
| Card Name, picture and labels | AssistantSettingsPage (fields of EPIC-TEN-01), PictureField | main, off, limit |
| Card Language-model answers | AssistantSettingsPage | main, off, limit |
| Card Waiting messages | AssistantSettingsPage | main |
| Card Approved answers (`table-wrap`) | ApprovedAnswersPanel, ApprovedAnswerTable | main, empty |
| Modal Turn on, Turn off language-model answers? | ConfirmDialog (shared set) | off, limit |
| Modal Delete A-03? | DeleteAnswerDialog over ConfirmDialog | main |
| Modal Add approved answer | ApprovedAnswerDialog | add |
| Alert danger | StateMessage (shared set) | limit |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| AssistantSettingsPage.render | 1 useAssistantSettings reads API-SET-05. 2 Cards in order: Name, picture and labels; Language-model answers (switch with confirm dialogs for on and off; limit reached shows the limit state); Waiting messages; Approved answers (ApprovedAnswersPanel). 3 Save calls API-SET-06 with a new Idempotency-Key; 409 and 422 as TEN-01. 4 Picture through PictureField (CNT-01). The settings fields and their rules are built by EPIC-TEN-01; this page lays them out. | useAssistantSettings, AssistantSettingsApi.save, PictureField, ConfirmDialog, StateMessage |
| ApprovedAnswersPanel.render | useApprovedAnswers reads API-CNT-18 (server side, B19); ApprovedAnswerTable shows code, question, text, topic, a Pill for the status, video marks per language, Edit and Delete; no answers shows the empty state. Add and Edit open ApprovedAnswerDialog (question and text in English and Hindi, topic, suggested), Delete opens DeleteAnswerDialog. Every text goes through OutputEncoder.render (**shown as text**). | useApprovedAnswers, ApprovedAnswerTable, ApprovedAnswerDialog, DeleteAnswerDialog, StateMessage, Pill, OutputEncoder.render |

### Slice 11: Review of unanswered and language-model answers (CNT-32) (phase 2) (US-CNT03-011)

Story: Content Owner reviews unanswered questions and model answers. Size: Medium. phase 2. Criteria served: none (no security criterion on the story) (AC-SEC-CNT03-nn).

Screens and states: CNT-32 main; CNT-32 nothing waiting; CNT-32 Hindi answer missing; CNT-32 filter returns nothing.

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CNT03-011-FE-01 | `frontend/src/app/(console)/content/review/page.tsx` | route /content/review: (renders UnansweredReviewPage) | - | none (internal) | new |
| ST-CNT03-011-FE-02 | `frontend/src/features/content/components/UnansweredReviewPage/UnansweredReviewPage.tsx` | UnansweredReviewPage: render | - | none (internal) | new |
| ST-CNT03-011-FE-03 | `frontend/src/features/content/components/ReviewTabs/ReviewTabs.tsx` | ReviewTabs: render | - | none (internal) | new |
| ST-CNT03-011-FE-04 | `frontend/src/features/content/components/UnansweredTable/UnansweredTable.tsx` | UnansweredTable: render | - | none (internal) | new |
| ST-CNT03-011-FE-05 | `frontend/src/features/content/components/ModelAnswerTable/ModelAnswerTable.tsx` | ModelAnswerTable: render | - | none (internal) | new |
| ST-CNT03-011-FE-06 | `frontend/src/features/content/components/AddAsAnswerDialog/AddAsAnswerDialog.tsx` | AddAsAnswerDialog: render | - | none (internal) | new |
| ST-CNT03-011-FE-07 | `frontend/src/features/content/hooks/useUnansweredList.ts` | useUnansweredList: (hook) | - | none (internal) | new |
| ST-CNT03-011-FE-08 | `frontend/src/features/content/hooks/useUnansweredActions.ts` | useUnansweredActions: (hook) | - | none (internal) | new |
| ST-CNT03-011-FE-09 | `frontend/src/features/content/services/unanswered.service.ts` | UnansweredApi: list, resolve, flag | - | none (internal) | new |
| ST-CNT03-011-FE-10 | `frontend/src/features/content/schemas/unansweredSchema.ts` | UnansweredSchema: parse | - | none (internal) | new |

High-fidelity blocks and the component that draws each (skill v1.1; the ported stylesheet and the console frame come from the foundation, section 8):

| HF block | Component | States |
|---|---|---|
| Page head | UnansweredReviewPage inside ConsoleShell | all |
| Tabs | ReviewTabs | all |
| Toolbar | UnansweredReviewPage (filters) | main, filter |
| Table | UnansweredTable, ModelAnswerTable | main, hindi |
| Alert info and warning | StateMessage (shared set) | hindi, nothing |
| Empty block `cnt-empty` | StateMessage | nothing, filter |
| Modal Add as approved answer | AddAsAnswerDialog | main |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| UnansweredReviewPage.render | 1 ReviewTabs: Unanswered questions and Language-model answers. 2 useUnansweredList reads API-CNT-22 with filters and the period (server side). 3 UnansweredTable shows the masked question, how often, last date, dealer, status; actions Add as approved answer (AddAsAnswerDialog), Not relevant. ModelAnswerTable shows the answer given and Flag for safety review. 4 Nothing waiting and filter-with-no-result states use StateMessage; Hindi answer missing shows the warning. 5 State-changing calls use useIdempotentAction (CNT-01). All text goes through OutputEncoder.render. | ReviewTabs, useUnansweredList, UnansweredTable, ModelAnswerTable, AddAsAnswerDialog, UnansweredApi.resolve, StateMessage, OutputEncoder.render |

## 7. Contract ownership

| Contract | Operation | Owner story | Built by |
|---|---|---|---|
| API-CNT-18 | GET `/api/admin/v1/content/answers` | US-CNT03-001 | ApprovedAnswerController.list > ApprovedAnswerQuery.list |
| API-CNT-19 | POST `/api/admin/v1/content/answers` | US-CNT03-002 | ApprovedAnswerWriteController.create > ApprovedAnswerService.create |
| API-CNT-20 | PATCH `/api/admin/v1/content/answers/{answerId}` | US-CNT03-002 | ApprovedAnswerWriteController.update > ApprovedAnswerService.save |
| API-CNT-21 | DELETE `/api/admin/v1/content/answers/{answerId}` | US-CNT03-003 | ApprovedAnswerStatusController.remove > ApprovedAnswerService.retire |
| API-CNT-22 | GET `/api/admin/v1/content/unanswered` | US-CNT03-004 | UnansweredController.list > UnansweredReviewService.list |
| API-CNT-23 | POST `/api/admin/v1/content/unanswered/{itemId}/resolve` | US-CNT03-005 | UnansweredActionController.resolve > UnansweredReviewService.resolve |
| API-CNT-24 | POST `/api/admin/v1/content/unanswered/{itemId}/flag` | US-CNT03-005 | UnansweredActionController.flag > UnansweredReviewService.flag |

Used from EPIC-TEN-01: API-SET-05 (read) and API-SET-06 (save) of the assistant settings, owned by `AssistantSettingsService` of LLD-EPIC-TEN-01 (decision of 28 Dec 2026). The page TEN-31 calls them; this epic writes no second service.
Used from EPIC-CNT-01: API-FIL-01 to 03 for the vehicle and assistant pictures. Used from EPIC-CUS-05: the unanswered records, the answer log and the review queue.
{blue}The operations of the chat (read content, send back unanswered records) and the vehicle-model operations have no contract (TBD-CNT03-01, 02). Routes are suggested as `GET /api/chat/v1/content`, `POST /api/chat/v1/returned` and `/api/admin/v1/content/vehicle-models`; each needs an entry in `docs/openapi`.{/blue}

## 7a. Security controls (OWASP control table)

One row per control, grouped under A01 to A10. All 17 criteria of the epic are here. Each control is built by a platform class of LLD-EPIC-PLT-01 (last column says `Reuse`) and applied by the class of this epic named in the Class.method column; `New` marks a control the platform does not give. A code with no criterion is N/A with its reason.

| Code | Control (plain words) | Story or contract | Class.method | Sub-task | Epic criterion | Reuse or new |
|---|---|---|---|---|---|---|
| A01 | A record of tenant B is never returned or changed for a caller of tenant A (answers, settings) | US-CNT03-001, US-CNT03-002, US-CNT03-003 | ApprovedAnswerRepository.findForTenant | ST-CNT03-001-BE-03 | AC-SEC-CNT03-31-01 | Reuse BaseModel.forTenant, TenancyProbe.crossTenantRead (LLD-EPIC-PLT-01) |
| A01 | A role that is not Tenant Administrator or Content Owner (or a Dealer Administrator) is refused on API-CNT-19 and the settings save | US-CNT03-002 | ApprovedAnswerWriteController.create | ST-CNT03-002-BE-06 | AC-SEC-CNT03-31-02 | Reuse RouteGuard.canActivate with RequirePermission.forRoute (LLD-EPIC-PLT-01) |
| A01 | A user of another tenant gets nothing from this tenant when listing or acting on unanswered items | US-CNT03-004, US-CNT03-005 | UnansweredReviewService.list | ST-CNT03-004-BE-01 | AC-SEC-CNT03-32-01 | Reuse BaseModel.forTenant (LLD-EPIC-PLT-01) through UnansweredQuestionRepository.listPaged (LLD-EPIC-CUS-05) |
| A01 | A role that is not Content Owner, Tenant Administrator or Platform Administrator is refused on API-CNT-23 and 24 and logged | US-CNT03-005 | UnansweredActionController.resolve | ST-CNT03-005-BE-04 | AC-SEC-CNT03-32-02 | Reuse RouteGuard.canActivate with RequirePermission.forRoute (LLD-EPIC-PLT-01) |
| A02 | A phone number or name in a rider question is masked when stored and shown; no customer name is shown | US-CNT03-004 | UnansweredReviewService.list | ST-CNT03-004-BE-01 | AC-SEC-CNT03-32-03 | Reuse FreeTextMasker.mask (LLD-EPIC-CUS-05) and MaskedLogger.log (LLD-EPIC-PLT-01) |
| A03 | Question and answer text with markup or script is shown as text in the table and the customer chat | US-CNT03-002 | ApprovedAnswerTransformer.toListItem | ST-CNT03-001-BE-11 | AC-SEC-CNT03-31-03 | Reuse ResponseMapper.map, OutputEncoder.render (LLD-EPIC-PLT-01) |
| A03 | A wrong type, length or range in any field is refused with the standard error (answers here; name and limit in the settings save of LLD-EPIC-TEN-01) | US-CNT03-002, US-CNT03-009 | ApprovedAnswerWriteController.create | ST-CNT03-002-BE-06 | AC-SEC-CNT03-31-04 | Reuse StrictValidationPipe.transform (LLD-EPIC-PLT-01); settings fields by AssistantSettingsService.save (LLD-EPIC-TEN-01) |
| A03 | An assistant picture of the wrong type by content, too large or damaged is refused | US-CNT03-009 | AssistantPictureRules.assertAccepted | ST-CNT03-009-BE-01 | AC-SEC-CNT03-31-05 | Reuse FileChecker.check (LLD-EPIC-PLT-01) through StoredFileLinkChecker.assertOwnedAccepted (LLD-EPIC-CNT-01) |
| A03 | Question text with markup or script is shown as text on the page | US-CNT03-004 | UnansweredTransformer.toItem | ST-CNT03-004-BE-05 | AC-SEC-CNT03-32-04 | Reuse ResponseMapper.map, OutputEncoder.render (LLD-EPIC-PLT-01) |
| A03 | A sort or filter name not on the allowed list is refused | US-CNT03-004 | UnansweredListPolicy.assertSort | ST-CNT03-004-BE-02 | AC-SEC-CNT03-32-05 | Reuse SortFilterWhitelist.assertSort (LLD-EPIC-PLT-01) |
| A03 | A vehicle-model picture is checked by content, size is limited and an unsafe file is refused | US-CNT03-007 | VehiclePictureRules.assertAccepted | ST-CNT03-007-BE-07 | AC-SEC-CNT03-X-02 | Reuse FileChecker.check (LLD-EPIC-PLT-01) through StoredFileLinkChecker.assertOwnedAccepted (LLD-EPIC-CNT-01) |
| A04 | A status change that is not an allowed step (retired to approved without review) is refused and the state is unchanged | US-CNT03-002 | ApprovedAnswerTransitions.table | ST-CNT03-002-BE-04 | AC-SEC-CNT03-31-06 | Reuse StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01) |
| A04 | A save sent twice by a double click has no second effect | US-CNT03-002, US-CNT03-009 | ApprovedAnswerWriteController.create | ST-CNT03-002-BE-06 | AC-SEC-CNT03-31-07 | Reuse IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01) |
| A04 | An item already resolved or flagged does not change when the same action is sent again | US-CNT03-005 | UnansweredActionController.resolve | ST-CNT03-005-BE-04 | AC-SEC-CNT03-32-06 | Reuse IdempotencyInterceptor.intercept, StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01) |
| A05 | Secure configuration | none | N/A | none | none | Not applicable: this epic adds no setting of its own; file kinds and sizes come from the storage settings of EPIC-CNT-01 (`StorageConfig`) |
| A06 | Libraries and their versions | none | N/A | none | none | Not applicable: no library of its own is added; dependency audit is a build gate of LLD-EPIC-PLT-01 |
| A07 | Sign-in, session, passwords | none | N/A | none | none | Not applicable: no sign-in, session or password code; the epic receives the signed-in staff session (EPIC-STF-01) and, for the chat, a signed call (A08) |
| A08 | A call from the chat without a valid signature or tenant session, or an old or repeated call, is refused | US-CNT03-006 | ChatContentController.read | ST-CNT03-006-BE-01 | AC-SEC-CNT03-X-01 | Reuse SignatureGuard.canActivate, ReplayGuard.checkAndRemember (LLD-EPIC-PLT-01) |
| A09 | Every change to an answer, label, switch, limit or waiting message is audited with who, what, when and the old and new value | US-CNT03-002, US-CNT03-003, US-CNT03-009 | ApprovedAnswerService.save | ST-CNT03-002-BE-01 | AC-SEC-CNT03-31-08 | Reuse AuditWriter.record (LLD-EPIC-PLT-01) |
| A09 | Add as answer, not relevant, flag and remove flag are audited with who, what and when | US-CNT03-005 | UnansweredReviewService.resolve | ST-CNT03-004-BE-01 | AC-SEC-CNT03-32-07 | Reuse AuditWriter.record (LLD-EPIC-PLT-01) |
| A10 | Calls to other addresses made on a user's behalf | none | N/A | none | none | Not applicable: this epic makes no outgoing call; the chat calls the platform, and the platform call to the chat is in EPIC-CUS-05 (`ConversationServiceAdapter`) |

Every criterion is built by a platform class or a class of another LLD (`Reuse`) and applied in a class of this epic. No control is new. The `@owasp` tags go into the pseudo-code of the class named in the row (pass 2).

## 8. Integration and Dependencies

### 8.1 What this epic needs from others

| Need | Status | Where used | How reached | Stand-in until it exists |
|---|---|---|---|---|
| Staff session, role and permissions (`content.manage`, `content.publish`) | Confirmed, EPIC-STF-01 (LLD written) | Every admin controller | `RouteGuard` with the role catalogue | `InMemoryRolePermissionReader` |
| Suspended or offboarded tenant refused | Confirmed, `TenantOpenGuard` of LLD-EPIC-PLT-02 | Every route | Global guard | Test sets the tenant state |
| Unanswered records, answer log, review queue, settings provider | Confirmed epic, LLD written (EPIC-CUS-05) | Slices 4, 5, 6, 9 | `UnansweredQuestionRepository`, `UnansweredQuestionRecorder`, `AssistantAnswerLog`, `FallbackReviewQueue`, `AssistantSettingsProvider` | In-memory versions of those classes |
| Assistant settings read and save (API-SET-05, 06) | Confirmed, EPIC-TEN-01 (LLD written) | Slices 6, 9, 10 | `AssistantSettingsService`, `TenantSettingsReader.assistant` | `InMemoryTenantSettings` |
| Chat component and its contract (separate code base) | TBD-Future, TBD-CNT03-01 | Slice 6 | `ChatContentController` and `ChatContentService`; message shapes in `ChatContentTransformer` | A test client signs calls with `HmacSigner` |
| Vehicle-model operations and customer vehicle ID file | TBD-Future, TBD-CNT03-02 and 04 | Slice 7 | `VehicleModelService` only; operations {blue}suggested{/blue} | Service called directly in tests |
| Answer template | TBD-Future, TBD-CNT03-03 | Slice 8 | `TemplatePartLoader` of EPIC-CNT-01 | Part loaders read the plain-data stand-in of CNT-01 |
| Safety notification when a model answer is flagged | TBD-Future, TBD-CNT03-05 | Slice 5 | Port `SafetyNotifierPort` | `NoOpSafetyNotifier` (writes the audit entry only) |
| Settings limit and switch rules | TBD-Future, TBD-CNT03-06 (rules are in LLD-EPIC-TEN-01, `AssistantSettingsService.save`, ST-TEN01-006-BE-06; it does not name the message `assistant-settings.changed`, conflict listed in the alignment report) | Slice 9 | Message `assistant-settings.changed` from `AssistantSettingsService` | Handler is tested with a message sent directly |
| Answer video flags per language | Confirmed, LLD-EPIC-CNT-04 written: `AnswerVideoFlagReader.flagsFor`, ST-CNT04-003-BE-01, implements the port | Slice 1 | Port `VideoFlagReaderPort` | `InMemoryVideoFlags` |

### 8.2 Classes cited from other LLDs

A class that another epic owns is cited, never written again here. Every owner LLD in this table is written; a stand-in is a test double only.

| Class | Owner LLD | How it is used here | Slice |
|---|---|---|---|
| ContentVersionService, HindiRulePolicy, PublishPolicy | LLD-EPIC-CNT-01 | Version check, Hindi rule, approve right | 2 |
| TopicRepository (no class of this name in LLD-EPIC-CNT-02; conflict listed in the alignment report) | LLD-EPIC-CNT-02 | The tenant's topic list | 2 |
| ApprovedAnswerReaderPort (interface, ST-TEN01-006-BE-04) | LLD-EPIC-TEN-01 | Implemented by ApprovedAnswerReaderAdapter | 2 |
| UnansweredQuestionRepository (ST-CUS05-006-BE-03), AnswerLogRepository (ST-CUS05-007-BE-03), FreeTextMasker (ST-CUS05-006-BE-04) | LLD-EPIC-CUS-05 | Records and masking | 4 |
| FallbackReviewQueue (ST-CUS05-008-BE-05) | LLD-EPIC-CUS-05 | Flag and decide | 5 |
| StatusTransitionPolicy | LLD-EPIC-PLT-01 | Allowed steps | 5 |
| SignatureGuard, ReplayGuard, HmacSigner | LLD-EPIC-PLT-01 | Signed, fresh calls from the chat | 6 |
| UnansweredQuestionRecorder (ST-CUS05-006-BE-06), AssistantAnswerLog (ST-CUS05-007-BE-04) | LLD-EPIC-CUS-05 | Records written back by the chat | 6 |
| TenantSettingsReader (ST-TEN01-001-BE-07) | LLD-EPIC-TEN-01 | Assistant settings of the tenant | 6 |
| TemplatePartLoader, ContentImportLoader (ST-CNT01-006-BE-01), ContentTemplateChecker (ST-CNT01-006-BE-04), PublishedContentCounter (ST-CNT01-007-BE-04) | LLD-EPIC-CNT-01 | The loader calls each part inside one transaction | 8 |
| AssistantSettingsService (ST-TEN01-006-BE-06), TenantSettingsReader | LLD-EPIC-TEN-01 | API-SET-05 and 06 are owned there; validation of name, labels, limit and picture id and the audit of each change are built there | 9 |
| AssistantSettingsProvider (ST-CUS05-001-BE-02) | LLD-EPIC-CUS-05 | Applies the switch and limit state | 9 |
| MessageEnvelope, MessageDedupe, JobConsumer | LLD-EPIC-PLT-02 | Message handling | 9 |

### 8.3 What other epics need from this one

EPIC-TEN-01 binds `ApprovedAnswerReaderAdapter` to its `ApprovedAnswerReaderPort` (answers that have a video). EPIC-CUS-04 binds its `ApprovedQuestionSourcePort` in the assistant library over `ApprovedAnswerReader.publishedPage`. EPIC-CUS-03 binds its `VehicleModelSourcePort` over `VehicleModelService.listPublished` and `find`. EPIC-CUS-05 is called back: its `FallbackReviewQueue` is used by the flag action. EPIC-DLR-01 reads the unanswered records through its own port over `UnansweredQuestionRepository` (EPIC-CUS-05). EPIC-CNT-02 uses `VehicleModelService.types` for its vehicle-type list. EPIC-PLT-02 reads `PublishedContentCounter.missingByLanguage`, which includes `AnswerLanguageCountSource`. The starting-content load of EPIC-CNT-01 calls the two part loaders of slice 8.

### 8.4 Risks

| Risk | Effect | Answer |
|---|---|---|
| Hundreds of answers in one list | Slow page | Server paging (B19), indexed sort names, video flags read for the page only |
| An unapproved answer reaches the chat | The assistant says something unchecked to a rider | `ApprovedAnswerReader` is the only reader for the chat and returns status approved only; a test lists every state |
| Personal data in rider questions | Names or numbers shown to staff | Masked by `FreeTextMasker` when stored (EPIC-CUS-05); the list shows only the masked text |
| The chat contract changes (TBD-CNT03-01) | Rework of the adapter | Message shapes are in one transformer; the controller and service are thin |
| Settings save and assistant provider disagree | A stale switch or limit | Message `assistant-settings.changed` is applied by an idempotent handler |

## 9. Build order

By dependency, not by story number (sprint allocation comes at sprint planning).

| Step | What | Slices | Needs |
|---|---|---|---|
| 1 | Models, migrations, repositories of approved answer and version; transitions; change summary | 1, 2, 3 | EPIC-CNT-01 steps 1 to 3 |
| 2 | Approved answer service, query, reader, list policy, controllers, transformer | 1, 2, 3 | step 1 |
| 3 | Unanswered review service, list policy, controllers (in `libs/assistant`) | 4, 5 | EPIC-CUS-05 repository and queue; step 2 |
| 4 | Chat content controller, service, transformer | 6 | step 2; EPIC-CUS-05 recorder; EPIC-TEN-01 reader |
| 5 | Vehicle model service, hotspot rules, picture rules, repositories | 7 | EPIC-CNT-01 file operations |
| 6 | Part loaders, assistant picture rules, settings-changed handler | 8, 9 | steps 2 and 5; EPIC-PLT-02 queue |
| 7 | Front-end screens TEN-31 and CNT-32 (phase 2) | 10, 11 | steps 2 to 4; EPIC-TEN-01 settings operations |

## 10. Test plan summary

Counted from the stories: 11 stories, 60 acceptance criteria, of which 17 are security criteria (AC-SEC). The security tests (S) come one per criterion from section 7a. The unit tests are one file per class with logic (61 files).

| Type | Tool | Count | Where the result goes |
|---|---|---|---|
| Unit (J) | Vitest, `*.spec.ts` beside the class; Vitest and Testing Library for components | 61 files | test results folder of the module |
| API (P) | Vitest with supertest, `backend/tests/api` | 7 operations (one suite each: allowed, refused, wrong input, repeat) | same |
| Contract (C) | contract test of the API rules against `docs/openapi` | 7 | same |
| Security (S) | the tests of section 7a, `backend/tests/rbac`, `backend/tests/tenancy` | 17 (one per criterion) | same |
| End-to-end (E) | Playwright, `frontend/tests/e2e` | 3 (approved answer from add to approve and retire, unanswered question to draft answer, chat reads approved answers only) journeys | same |
| UX | `frontend/tests/ux`: one case per screen and state | 9 | same |
| Workflow (WF-) and integration (IT-) | owning journeys that use this epic | WF-31 and WF-32 steps (assistant settings with approved answers, review of unanswered questions); the chat journey is in EPIC-CUS-04 and CUS-05 | - |

{blue}O (OWASP suite): the criteria of section 7a; N (negative cases): one per refusal row of the steps tables; F (performance): the list endpoints at the stated sizes. These suites are named here and written once their skills exist.{/blue}

## 11. Open points

{blue}Each point has a suggested answer; none is confirmed.{/blue}

| # | Point | Suggested answer |
|---|---|---|
| P-1 | The stories name `libs/assistant-knowledge`, which is not in the structure | Approved answers and vehicle models in `libs/content`; the unanswered review service in `libs/assistant` (B3); structure unchanged |
| P-2 | The stories name `features/admin-assistant` and `features/admin-content-review`; the structure has `features/content` and `features/tenant-settings` | Use the structure's names (F17) |
| P-3 | The structure v0.6 and the stories place the unanswered and answer-log tables in different libraries | They are `libs/assistant` tables written by EPIC-CUS-05; this epic reads them |
| P-4 | Ports defined in higher libraries are said to be 'implemented by content' (`ApprovedQuestionSourcePort`, `VehicleModelSourcePort`) | Content gives `ApprovedAnswerReader` and `VehicleModelService`; the adapters sit in `libs/assistant` and `libs/learning` (B3). The two owners confirm |
| P-5 | The list of model answers needs a method that EPIC-CUS-05 does not list | {blue}Suggested: `AnswerLogRepository.listModelAnswers(tenant, filter, cursor)` added by the EPIC-CUS-05 owner{/blue} |
| P-6 | `AssistantSettingsService` (EPIC-TEN-01) cannot call the assistant library (lower layer) to tell it of a changed switch or limit | {blue}Suggested: TEN-01 writes message `assistant-settings.changed` with `OutboxWriter.add`; `AssistantSettingsChangedHandler` here applies it with `AssistantSettingsProvider.applyChange`{/blue} |
| P-7 | Who writes the check of the assistant picture when TEN-01 saves settings | File refusal happens at API-FIL-02 (purpose `assistantPicture` added to `StorageConfig`); `AssistantPictureRules` is available to the save; TEN-01 owner confirms how it is called |
| P-8 | The chat contract is TBD-CNT03-01 | Routes and message shapes {blue}suggested{/blue}; replaced when the chat team publishes its contract |
| P-9 | Vehicle-model operations (TBD-CNT03-02) are not in the contract files | {blue}Suggested: five operations under `/api/admin/v1/content/vehicle-models`; built behind `VehicleModelService`{/blue} |
| P-10 | Flagging a model answer should tell the safety team (TBD-CNT03-05) | Port `SafetyNotifierPort` with a no-op stand-in; the audit entry is written either way |

## 12. Version history

| Version | Date | Change |
|---|---|---|
| 0.1 | 29 Dec 2026 | First draft (pass 1) |
| 0.1 rev. S20.1 | 29 Dec 2026 | Section 3a "Libraries from the HLD" and database items added |
