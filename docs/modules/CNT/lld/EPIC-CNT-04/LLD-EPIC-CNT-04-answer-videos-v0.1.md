# LLD · EPIC-CNT-04 Answer videos

**Version 0.1** · 29 Dec 2026 · Draft for review · Pass 1 (design only; pseudo-code comes after acceptance)  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose, scope, status

This is the Low-Level Design of **EPIC-CNT-04**, the answer videos. It designs the list of answer videos with counts, the **registration** of an uploaded video linked to an approved answer, its edit, publish, retire and removal, the up to eight questions **shown first** in the avatar window, the **check of many video files** before anything is saved, the **preparation** of a small version for a weak network, and the **platform side of the chat** (the answer with a short-lived video address, and the storing of a language-model answer that has no video). Files are uploaded and checked by the file operations of EPIC-CNT-01; approved answers come from EPIC-CNT-03; the answer log is written through EPIC-CUS-05. The back end is phase 1; the screen CNT-48 is phase 2.

| Item | Value |
|---|---|
| Stories | 9 (8 back-end stories of phase 1, 1 screen stories of phase 2): US-CNT04-001 to US-CNT04-009 |
| Epic criteria | 14 (AC-SEC-CNT04-nn), all placed in section 7a and in a slice; codes with no control are N/A with a reason |
| Contracts owned | API-CNT-25 to 29 (list, register, edit, remove, shown first); uses API-FIL-01 to 03 (EPIC-CNT-01) |
| Screens | CNT-48 Answer videos |
| Sources read | The epic, its stories and contracts; the high-fidelity pages named in the stories; the LLD of EPIC-PLT-01 (platform security classes); the project structure v0.6; the back-end and front-end scaffold; the HLD and the API rules |
| Status | Draft v0.1 for review |

**Documents that do not exist yet.** There is **no coding and documentation standard** and **no foundation data model** in this project (those steps were deferred). So: (1) the limits of this LLD are taken from the skill, **250 lines per class and 30 lines per method**; (2) the data this epic needs is listed in section 5, marked {blue}Suggested - to confirm{/blue}, and moves into the foundation data model when that step is done.

**Paths.** Back-end paths start at `source-code/backend`, front-end paths at `source-code/frontend`, `docs/` is at the repository root. The security controls are reused from the platform security classes (LLD-EPIC-PLT-01, the table in its section 3 named *Platform security classes (reuse register)*); this LLD never redesigns them.

## 2. Approach in plain words

- **Reuse first.** Security controls come from the platform register (LLD-EPIC-PLT-01); the file operations, the signed address and the shared content rules from LLD-EPIC-CNT-01; approved answers and the change summary from LLD-EPIC-CNT-03; the answer log from LLD-EPIC-CUS-05.
- **One library, apps for the rest.** Video classes sit in `libs/content` (the stories name `libs/answer-videos`, which does not exist, point P-1). Classes that must call `libs/assistant` (the answer log) sit in `apps/customer-api` (rule B3).
- **Heavy work is a job (B16).** Reading the length and making the small version run in `apps/background-worker` through the queue and handler registration of LLD-EPIC-PLT-02; the registration returns at once.
- **Files stay in the file store (B17).** The video record holds file ids and checksums only; the bytes are read and written through `FileStore`. A video is delivered only through a short-lived signed address bound to one customer, one file and one tenant.
- **Fail closed.** When the permission or address check fails, no address is returned and the chat gets the answer text with a read-aloud mark.
- **The chat is a separate code base.** Only the platform side is written here; its contract is TBD-Future (TBD-CNT04-02), routes are {blue}suggested{/blue}.
- **Assume, never block.** The bulk check operation (TBD-CNT04-01), the chat contract, the review step for videos (TBD-CNT04-03) and the media tools are reached through ports with stand-ins.
- **Thin controllers, small classes.** A class stays within 250 lines and a method within 30; only repositories touch the database (B5).

## 3. Reuse and change register

### 3.1 What exists in the source today

| Item | What is there | Action | Why |
|---|---|---|---|
| backend/libs/content | `src/index.ts`, `src/module.ts`; CNT-01 to CNT-03 add their classes | Extend | Video records, repositories, services, policies, ports for the media tools |
| backend/libs/infrastructure | `src/index.ts`, `src/module.ts`; PLT-01 adds `SafeCommand`; CNT-01 adds the signed address adapter | Extend | `FfprobeAdapter` and `FfmpegTranscodeAdapter` over `SafeCommand` (platform request, point P-3) |
| backend/apps/admin-api | `main.ts`, `module.ts`, folders `controllers dtos guards interceptors services transformer` | Extend | Controllers in `controllers/content/` (B15) |
| backend/apps/customer-api | Same folders, empty; CNT-03 adds `controllers/chat/` | Extend | `ChatVideoController`, `ChatVideoService`, `ModelAnswerRecorder` |
| backend/apps/background-worker | `main.ts`, `module.ts`, `services/.gitkeep`; PLT-02 adds `processors/` | Extend | `VideoPreparationHandler` registered by message type `video.prepare` |
| backend/config/ | `.gitkeep`; CNT-01 adds `storage.ts` | Extend | Video kinds, size limit, length limit, small-version settings in `StorageConfig` |
| backend/migrations/ | Only `.gitkeep` | Extend | Two migrations (answer_video, shown_first) |
| frontend/src/features/content | `components hooks schemas services types`, `index.ts`; CNT-01 to CNT-03 add screens | Extend | Components, hooks and services of CNT-48 (the stories name `features/admin-videos`, point P-2) |

### 3.2 Platform and domain

Everything in this epic is **domain** except two small technical adapters in `libs/infrastructure` that read a video's length and format and make a small version. Both run an outside tool through `SafeCommand` and are named in point P-3 as a request to the platform owner (ports `VideoProbePort`, `VideoTranscodePort`).

### 3.3 Story hint and class name

The stories name classes and libraries in their hints. Where this LLD uses another name or folder, the table says why (the structure v0.6 has no library named in the hint).

| Story hint | Class or place in this LLD | Reason |
|---|---|---|
| AnswerVideoService (libs/answer-videos) | AnswerVideoService (register, save, remove), AnswerVideoQuery (list), AnswerVideoReader (published, for the chat and other libraries) in `libs/content` | `libs/answer-videos` is not in the structure; one class for each job |
| ShownFirstService (libs/answer-videos) | ShownFirstService (read, replace) in `libs/content` | Same name; the avatar window source (EPIC-CUS-04) reads it through an adapter in the assistant library |
| VideoUploadCheck (libs/files) | VideoUploadCheck in `libs/content/src/services/` with `VideoNameMatcher` and `VideoBatchReport` | `libs/files` does not exist; B14 asks for a new library only for a new FRD module |
| VideoPreparationWorker (background-worker) | `VideoPreparationHandler` (background-worker) and `VideoPreparationService` (content) | PLT-02 registers handlers by message type |
| ConversationVideoAdapter (platform side) (libs/answer-videos) | `ChatVideoController`, `ChatVideoService`, `ModelAnswerRecorder` in `apps/customer-api` | The service calls the assistant library (answer log), which content cannot import (B3) |
| SuggestedQuestionService (planned here) | Not written here: `SuggestedQuestionService` of LLD-EPIC-CUS-04 (ST-CUS04-002-BE-05) | Written once by the owner |
| AnswerVideosPage (frontend features/admin-videos) | AnswerVideosPage in `features/content` | Feature name follows the FRD module (F17) |
| answer_video and shown_first tables | Same, in `libs/content` | Owned here |

### 3.4 Classes of this epic that other epics use (reuse register)

Names, folders and methods in this table are stable once the LLD is accepted; a later epic never renames them. Columns: class, folder, methods, how another epic uses it, sub-task.

| Class | Folder | Methods | How another epic uses it | Sub-task |
|---|---|---|---|---|
| AnswerVideoRepository | `backend/libs/content/src/repositories/answer-video/` | listPage, countByState, findForTenant, insert, update, setState, findPublished, existsFor | Not called by another epic; use AnswerVideoReader. | ST-CNT04-001-BE-02 |
| AnswerVideoTransitions | `backend/libs/content/src/policies/` | table | Table of allowed steps for videos (draft, inReview, published, retired, removed). | ST-CNT04-001-BE-05 |
| VideoProbePort | `backend/libs/content/src/ports/` | probe | Implemented by `FfprobeAdapter` (platform request, point P-3); only `AnswerVideoService.register` and `VideoPreparationService` call it. | ST-CNT04-002-BE-02 |
| AnswerVideoFlagReader | `backend/libs/content/src/services/` | flagsFor | Bind to `VideoFlagReaderPort` of EPIC-CNT-03: for each answer id, which languages have a published video. | ST-CNT04-003-BE-01 |
| AnswerVideoReader | `backend/libs/content/src/services/` | find, publishedFor | The only reader of published videos for the chat and for other libraries (the assistant window binds its `AnswerVideoSourcePort` over `find`); returns published, linked videos of the tenant only. | ST-CNT04-003-BE-02 |
| VideoLanguageCountSource | `backend/libs/content/src/services/` | countMissing | Registered with `PublishedContentCounter` (CNT-01): approved answers with no published video in a language. | ST-CNT04-003-BE-03 |
| ShownFirstService | `backend/libs/content/src/services/` | read, replace, dropVideo | The avatar window source (EPIC-CUS-04) reads the ordered list through `read`; its adapter sits in the assistant library. | ST-CNT04-004-BE-03 |
| VideoBatchController | `backend/apps/admin-api/src/controllers/content/` | check | {blue}Route TBD-Future (TBD-CNT04-01); no contract yet.{/blue} | ST-CNT04-005-BE-04 |
| VideoTranscodePort | `backend/libs/content/src/ports/` | makeSmall | Implemented by `FfmpegTranscodeAdapter` (platform request, point P-3); only `VideoPreparationService` calls it. | ST-CNT04-006-BE-02 |

### 3.5 Platform classes this epic reuses (from LLD-EPIC-PLT-01)

| Platform class | Folder | Used in slices | Criteria served here |
|---|---|---|---|
| RouteGuard | `backend/libs/security/src/guards/` | 1, 2, 3, 4, 5 | 1 |
| RequirePermission | `backend/libs/security/src/decorators/` | - | 1 |
| TenantContext | `backend/libs/database/src/` | 3, 6, 7 | 0 |
| BaseModel | `backend/libs/database/src/models/` | - | 1 |
| TenancyProbe | `backend/tests/tenancy/` | - | 1 |
| StrictValidationPipe | `backend/libs/core/src/pipes/` | 2, 4, 5 | 0 |
| SortFilterWhitelist | `backend/libs/core/src/services/` | 1 | 1 |
| SearchTerm | `backend/libs/database/src/utils/` | 1 | 1 |
| SafeCommand | `backend/libs/common/src/services/` | 2, 6 | 0 |
| OutputEncoder | `frontend/src/components/shared/OutputEncoder/` | 9 | 1 |
| FileChecker | `backend/libs/infrastructure/src/services/` | - | 1 |
| FileStore | `backend/libs/infrastructure/src/services/` | 6, 7 | 1 |
| ChecksumGuard | `backend/libs/infrastructure/src/services/` | 6, 7 | 1 |
| HmacSigner | `backend/libs/common/src/services/` | 7 | 1 |
| StatusTransitionPolicy | `backend/libs/core/src/policies/` | 3 | 1 |
| IdempotencyInterceptor | `backend/libs/core/src/interceptors/` | 2, 3 | 1 |
| TransactionHelper | `backend/libs/database/src/services/` | 2, 3, 4 | 1 |
| OutboxWriter | `backend/libs/database/src/services/` | 2 | 0 |
| RateLimitGuard | `backend/libs/security/src/guards/` | 1, 5 | 1 |
| RequestLimitsPolicy | `backend/libs/security/src/policies/` | 1 | 1 |
| FailClosedRunner | `backend/libs/security/src/services/` | 7 | 1 |
| ResponseMapper | `backend/libs/core/src/services/` | 1 | 1 |
| AuditWriter | `backend/libs/audit/src/services/` | 2, 3, 4 | 1 |
| ReplayGuard | `backend/libs/security/src/services/` | 7, 8 | 1 |
| SignatureGuard | `backend/libs/security/src/guards/` | 7, 8 | 1 |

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

**Database items.** Tables of section 5: `answer_video`, `shown_first`, `stored_file`, `answer_log`, `audit_entry`. For each table this epic owns: a Knex migration with a timestamp name (up and down), a row-level policy through `TenantPolicyBuilder` when the table holds tenant data, an ObjectionJS model, a repository on Knex behind its contract, wiring at run time, and an integration test on PostgreSQL run as the application role (not superuser, not table owner).

## 4. Architecture

### 4.1 Back-end classes and layers

```mermaid
flowchart TB
  subgraph APPS["apps"]
    ADM["admin-api: AnswerVideoController, AnswerVideoWriteController, AnswerVideoStatusController, ShownFirstController, VideoBatchController"]
    CUA["customer-api: ChatVideoController, ChatVideoService, ModelAnswerRecorder"]
    WRK["background-worker: VideoPreparationHandler"]
  end
  subgraph DOM["domain: libs/content"]
    AVS["AnswerVideoService, AnswerVideoQuery, AnswerVideoReader, AnswerVideoFlagReader, AnswerVideoTransitions"]
    SFS["ShownFirstService"]
    VUC["VideoUploadCheck, VideoNameMatcher, VideoBatchReport"]
    VPS["VideoPreparationService, VideoAddressService, VideoLengthPolicy"]
    PRT["ports: VideoProbePort, VideoTranscodePort"]
    C13["from CNT-01 and CNT-03: ContentFileService, FileAddressService, StoredFileLinkChecker, ApprovedAnswerReader, AnswerChangeSummary"]
  end
  subgraph TECH["libs/infrastructure"]
    ADP["FfprobeAdapter, FfmpegTranscodeAdapter (over SafeCommand)"]
    PLT["FileStore, ChecksumGuard, HmacSigner (PLT-01)"]
  end
  subgraph AST["libs/assistant (EPIC-CUS-05)"]
    LOG["AssistantAnswerLog"]
  end
  ADM --> AVS
  ADM --> SFS
  ADM --> VUC
  CUA --> AVS
  CUA --> VPS
  CUA --> LOG
  WRK --> VPS
  AVS --> C13
  VPS --> PRT
  PRT --> ADP
  VPS --> PLT
```

An arrow means "calls". `ChatVideoService` is in an app because it calls the answer log of `libs/assistant`, which sits above content (rule B3). The platform guards, pipe, filter and interceptors are applied globally (LLD-EPIC-PLT-01) and `TenantOpenGuard` refuses a suspended tenant (LLD-EPIC-PLT-02); they are not shown again. The assistant window and the learning libraries read videos through ports that they define; their adapters sit there (point P-4).

### 4.2 Status life

```mermaid
stateDiagram-v2
  [*] --> Draft: AnswerVideoService.register
  Draft --> InReview: save with status inReview
  InReview --> Draft: returned
  InReview --> Published: publish (linked to an approved answer)
  Draft --> Published: publish when no review step is used (TBD-CNT04-03)
  Published --> Retired: retire (customers stop at once)
  Retired --> Draft: save (relink)
  Draft --> Removed: AnswerVideoService.remove
  Retired --> Removed: remove
  Removed --> [*]
```

```mermaid
stateDiagram-v2
  [*] --> Waiting: message video.prepare sent after register
  Waiting --> Preparing: VideoPreparationHandler
  Preparing --> Done: length, format, small version and checksums stored
  Preparing --> Failed: tool failed or video unreadable
  Failed --> Waiting: retry (limited)
  Done --> [*]
```

### 4.3 Front-end folders

Only the `content` feature is touched. `frontend/src/features/content/` gets `components/` (`AnswerVideosPage`, `VideoCountTiles`, `VideoFilterBar`, `VideoTable`, `VideoThumb`, `ShownFirstCard`, `UploadOneDialog`, `UploadManyDialog`, `UploadProgressCard`), `hooks/`, `services/` (`AnswerVideoApi`), `schemas/`, `types/` and the `index.ts` door (F6, F7). `useFileUpload`, `FileUploadService` and `useIdempotentAction` come from EPIC-CNT-01; the shared console set (`ConsoleShell`, `ConfirmDialog`, `StateMessage`, `Pill`) is cited. The page in `src/app/(console)/content/videos/` is a thin wrapper (F1); the address is in `src/constants/addressMap.ts` (F18): `/content/videos`. Titles are data, not interface text.

## 5. Data

The foundation data model does not exist yet. {blue}Suggested - to confirm: the tables this epic needs, to be merged into the foundation data model later. Every tenant-owned table has `tenant_id` and a row-level policy added by `TenantPolicyBuilder.apply` (LLD-EPIC-PLT-01) in the migration that creates it.{/blue}

{blue}

| Table | Library (owner) | Main columns | Rule | Criteria |
|---|---|---|---|---|
| answer_video | libs/content | id, tenant_id, approved_answer_id, language (en, hi), title, category, state (draft, inReview, published, retired, removed), file_id, small_file_id, length_seconds, format, checksum, small_checksum, preparation (waiting, preparing, done, failed), created_at | Unique on tenant, answer and language while not removed (one video for each answer and language) | 48-01, 48-09 |
| shown_first | libs/content | id, tenant_id, answer_video_id, position | At most 8 rows for a tenant; replaced as a whole | 48-02 |
| stored_file | libs/infrastructure (PLT-01) | see LLD-EPIC-PLT-01 section 5 | Video and small version are read and written through `FileStore` only | 48-04 |
| answer_log | libs/assistant (EPIC-CUS-05) | see LLD-EPIC-CUS-05 section 5 | Written through `AssistantAnswerLog.append`; not created here | X-02 |
| audit_entry | libs/audit (PLT-01) | see LLD-EPIC-PLT-01 section 5 | Every upload, publish, retire and shown-first change with old and new state | 48-11 |

{/blue}

Read and write per story (tables of other epics are read only):

| Story | Reads | Writes |
|---|---|---|
| 001 | answer_video, approved_answer, shown_first | none |
| 002 | answer_video, approved_answer, stored_file | answer_video, audit_entry, outbox |
| 003 | answer_video, approved_answer | answer_video, audit_entry |
| 004 | answer_video, shown_first | shown_first, audit_entry |
| 005 | stored_file, approved_answer | answer_video (drafts), audit_entry |
| 006 | answer_video, stored_file | answer_video, stored_file |
| 007 | approved_answer, answer_video, stored_file | answer_log (through EPIC-CUS-05) |
| 008 | none | answer_log, review list (through EPIC-CUS-05) |
| 009 | none (screen uses the contracts only) | none |

## 6. Slices

A **slice** is one story with its classes (back end) or one screen with its states (front end, phase 2). 9 slices, 62 files (sub-tasks), 62 classes. Sub-task kinds: **BE** back-end code (45), **FE** front-end code (17), **IN** infrastructure, rule and document items (0). A migration is listed as a class named `<Name>Migration` so that it has an ID. Each class is planned within 250 lines and each method within 30 lines. Admin screens are phase 2; the back-end slices are phase 1.

### Slice 1: Answer videos: list with counts, search and sort (US-CNT04-001)

Story: Platform lists the answer videos with counts and filters. Size: Medium. phase 1. Criteria served: 48-01, 48-05, 48-06, 48-07, 48-10 (AC-SEC-CNT04-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CNT04-001-BE-01 | `backend/libs/content/src/models/answer-video.model.ts` | AnswerVideoModel: tableName, relationMappings | 48-01 | none (internal) | new |
| ST-CNT04-001-BE-02 | `backend/libs/content/src/repositories/answer-video/{contract,database,index}.ts` | AnswerVideoRepository: listPage, countByState, findForTenant, insert, update, setState, findPublished, existsFor | 48-01 | none (internal) | new |
| ST-CNT04-001-BE-03 | `backend/libs/content/src/services/answer-video-query.service.ts` | AnswerVideoQuery: list, tiles | 48-01 | none (internal) | new |
| ST-CNT04-001-BE-04 | `backend/libs/content/src/policies/answer-video-list.policy.ts` | AnswerVideoListPolicy: assertSort, assertFilter, assertPage | 48-06, 48-10 | none (internal) | new |
| ST-CNT04-001-BE-05 | `backend/libs/content/src/policies/answer-video-transitions.policy.ts` | AnswerVideoTransitions: table | 48-07 | none (internal) | new |
| ST-CNT04-001-BE-06 | `backend/apps/admin-api/src/controllers/content/answer-video.controller.ts` | AnswerVideoController: list | 48-01 | API-CNT-25 | new |
| ST-CNT04-001-BE-07 | `backend/apps/admin-api/src/dtos/content/list-videos-query.dto.ts` | ListVideosQueryDto: (limit, cursor, search, sort, category, language, status) | 48-06, 48-10 | API-CNT-25 | new |
| ST-CNT04-001-BE-08 | `backend/apps/admin-api/src/transformer/answer-video.transformer.ts` | AnswerVideoTransformer: toListItem, toTiles | 48-05 | API-CNT-25 | new |
| ST-CNT04-001-BE-09 | `backend/migrations/YYYYMMDDHHmm_create_answer_video.ts` | CreateAnswerVideoMigration: up, down | 48-01 | none (internal) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| AnswerVideoController.list | 1 `RouteGuard.canActivate` refuses roles other than Content Owner and Tenant Administrator and logs (**role check**). 2 AnswerVideoListPolicy checks the query. 3 AnswerVideoQuery.list. 4 Answer with AnswerVideoTransformer.toListItem. | RouteGuard.canActivate, AnswerVideoListPolicy.assertPage, AnswerVideoQuery.list, ResponseMapper.map |
| AnswerVideoListPolicy.assertSort / assertPage | SortFilterWhitelist checks sort (title, language, length, state) and filters (category, language, status) (**list of allowed names**); RequestLimitsPolicy.assertWithin refuses a page size over 100 (**limit**); RateLimitGuard on the route. | SortFilterWhitelist.assertSort, SortFilterWhitelist.assertFilter, RequestLimitsPolicy.assertWithin |
| AnswerVideoQuery.list | 1 SearchTerm.toLikePattern (**plain text**). 2 AnswerVideoRepository.countByState gives the cards for the tenant. 3 AnswerVideoRepository.listPage with bound values and the tenant condition joins the answer code and topic. 4 ShownFirstService.read gives the shown-first list for the same page. 5 Return the answer. | SearchTerm.toLikePattern, AnswerVideoRepository.countByState, AnswerVideoRepository.listPage, ShownFirstService.read |

### Slice 2: Register an uploaded video as a draft linked to an approved answer (US-CNT04-002)

Story: Platform registers an uploaded video and links it to an answer. Size: High. phase 1. Criteria served: 48-02, 48-05, 48-09, 48-11 (AC-SEC-CNT04-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CNT04-002-BE-01 | `backend/libs/content/src/services/answer-video.service.ts` | AnswerVideoService: register, save, remove | 48-09, 48-11 | none (internal) | new |
| ST-CNT04-002-BE-02 | `backend/libs/content/src/ports/video-probe.port.ts` | VideoProbePort: probe | - | none (internal) | new |
| ST-CNT04-002-BE-03 | `backend/libs/content/src/ports/video-probe.fakes.ts` | InMemoryVideoProbe: probe, seed | - | none (internal) | new |
| ST-CNT04-002-BE-04 | `backend/libs/infrastructure/src/adapters/ffprobe.adapter.ts` | FfprobeAdapter: probe | - | none (internal) | new |
| ST-CNT04-002-BE-05 | `backend/libs/content/src/policies/video-length.policy.ts` | VideoLengthPolicy: assertWithin | - | none (internal) | new |
| ST-CNT04-002-BE-06 | `backend/libs/content/src/policies/video-link.policy.ts` | VideoLinkPolicy: assertOneFor, assertAnswerApproved | - | none (internal) | new |
| ST-CNT04-002-BE-07 | `backend/libs/content/src/errors/video-already-linked.exception.ts` | VideoAlreadyLinkedException: (409) | - | none (internal) | new |
| ST-CNT04-002-BE-08 | `backend/apps/admin-api/src/controllers/content/answer-video-write.controller.ts` | AnswerVideoWriteController: register | 48-02 | API-CNT-26 | new |
| ST-CNT04-002-BE-09 | `backend/apps/admin-api/src/dtos/content/register-video.dto.ts` | RegisterVideoDto: (fileId, approvedAnswerId, language, title, category) | 48-05 | API-CNT-26 | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| AnswerVideoWriteController.register | 1 Role check (**role check**; Platform Administrator allowed for support). 2 StrictValidationPipe on the DTO. 3 Idempotency-Key required. 4 AnswerVideoService.register. | RouteGuard.canActivate, StrictValidationPipe.transform, IdempotencyInterceptor.intercept, AnswerVideoService.register |
| AnswerVideoService.register | 1 StoredFileLinkChecker.assertOwnedAccepted for the file (purpose answer video; **tenant filter**). 2 VideoProbePort.probe reads the length and format; VideoLengthPolicy.assertWithin. 3 VideoLinkPolicy.assertAnswerApproved (ApprovedAnswerReader.find, CNT-03) and assertOneFor the answer and language. 4 In one TransactionHelper.run: AnswerVideoRepository.insert (Draft), OutboxWriter.add message `video.prepare`, AuditWriter.record (**all or nothing**). 5 Return the Draft video; the small version is made later (slice 6). | StoredFileLinkChecker.assertOwnedAccepted, VideoProbePort.probe, VideoLengthPolicy.assertWithin, VideoLinkPolicy.assertAnswerApproved, TransactionHelper.run, OutboxWriter.add, AuditWriter.record |
| FfprobeAdapter.probe | {blue}Point P-3.{/blue} Run the probe tool through SafeCommand.run with a fixed argument list and a time limit; read the length and format from the output; never build the command from a file name. | SafeCommand.run |

### Slice 3: Edit, publish, retire and remove a video (US-CNT04-003)

Story: Platform edits, publishes, retires and removes a video. Size: Medium. phase 1. Criteria served: 48-02, 48-05, 48-08 (AC-SEC-CNT04-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CNT04-003-BE-01 | `backend/libs/content/src/services/answer-video-flag-reader.service.ts` | AnswerVideoFlagReader: flagsFor | - | none (internal) | new |
| ST-CNT04-003-BE-02 | `backend/libs/content/src/services/answer-video-reader.service.ts` | AnswerVideoReader: find, publishedFor | - | none (internal) | new |
| ST-CNT04-003-BE-03 | `backend/libs/content/src/services/video-language-count.service.ts` | VideoLanguageCountSource: countMissing | - | none (internal) | new |
| ST-CNT04-003-BE-04 | `backend/apps/admin-api/src/controllers/content/answer-video-status.controller.ts` | AnswerVideoStatusController: update, remove | 48-02, 48-08 | API-CNT-27, API-CNT-28 | new |
| ST-CNT04-003-BE-05 | `backend/apps/admin-api/src/dtos/content/update-video.dto.ts` | UpdateVideoDto: (title, category, state, approvedAnswerId) | 48-05 | API-CNT-27, API-CNT-28 | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| AnswerVideoStatusController.update / remove | 1 Role check (**role check**). 2 IdempotencyInterceptor (**a publish or retire sent twice has no second effect**). 3 AnswerVideoService.save or remove. | RouteGuard.canActivate, IdempotencyInterceptor.intercept, AnswerVideoService.save |
| AnswerVideoService.save | 1 AnswerVideoRepository.findForTenant (**other tenant: not found**). 2 StatusTransitionPolicy.assertAllowed(AnswerVideoTransitions.table). 3 For published: PublishPolicy.assertMayPublish (CNT-01), VideoLinkPolicy.assertAnswerApproved (the video must be linked to an approved answer) and the preparation state is done or the file is playable. 4 In one transaction: update, AuditWriter.record with AnswerChangeSummary.between(old, new) (**who, what, when, old and new state**). 5 Retire takes effect for the chat at once. | AnswerVideoRepository.findForTenant, StatusTransitionPolicy.assertAllowed, PublishPolicy.assertMayPublish, VideoLinkPolicy.assertAnswerApproved, AnswerChangeSummary.between, TransactionHelper.run, AuditWriter.record |
| AnswerVideoService.remove | Set state Removed, drop it from the shown-first list (ShownFirstService.dropVideo), keep the file and the audit entries; one transaction; answer 204. | AnswerVideoRepository.setState, ShownFirstService.dropVideo, TransactionHelper.run, AuditWriter.record |
| AnswerVideoReader.publishedFor | Return the published video of the answer and language for the tenant from TenantContext.requireTenant, with file ids and checksums; none when the answer is not approved or the video is not linked. | AnswerVideoRepository.findPublished, ApprovedAnswerReader.find, TenantContext.requireTenant |

### Slice 4: Questions shown first in the avatar window (up to 8) (US-CNT04-004)

Story: Platform keeps the questions shown first in the avatar window. Size: Low. phase 1. Criteria served: 48-02, 48-11 (AC-SEC-CNT04-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CNT04-004-BE-01 | `backend/libs/content/src/models/shown-first.model.ts` | ShownFirstModel: tableName | 48-02 | none (internal) | new |
| ST-CNT04-004-BE-02 | `backend/libs/content/src/repositories/shown-first/{contract,database,index}.ts` | ShownFirstRepository: listFor, replaceAll, dropVideo | - | none (internal) | new |
| ST-CNT04-004-BE-03 | `backend/libs/content/src/services/shown-first.service.ts` | ShownFirstService: read, replace, dropVideo | 48-11 | none (internal) | new |
| ST-CNT04-004-BE-04 | `backend/apps/admin-api/src/controllers/content/shown-first.controller.ts` | ShownFirstController: replace | 48-02 | API-CNT-29 | new |
| ST-CNT04-004-BE-05 | `backend/apps/admin-api/src/dtos/content/shown-first.dto.ts` | ShownFirstDto: (videoIds, at most 8) | - | API-CNT-29 | new |
| ST-CNT04-004-BE-06 | `backend/migrations/YYYYMMDDHHmm_create_shown_first.ts` | CreateShownFirstMigration: up, down | 48-02 | none (internal) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| ShownFirstController.replace | 1 Role check (**role check**). 2 StrictValidationPipe: at most 8 ids, no repeat. 3 ShownFirstService.replace. | RouteGuard.canActivate, StrictValidationPipe.transform, ShownFirstService.replace |
| ShownFirstService.replace | 1 AnswerVideoRepository.findPublished for each id: published, linked, of the tenant (else refuse). 2 Count is 8 or less. 3 In one TransactionHelper.run: ShownFirstRepository.replaceAll (the list is replaced as a whole) and AuditWriter.record with the old and new list (**old and new state**). | AnswerVideoRepository.findPublished, ShownFirstRepository.replaceAll, TransactionHelper.run, AuditWriter.record |

### Slice 5: Bulk check of many video files before anything is saved (US-CNT04-005)

Story: Platform checks many video files before anything is saved. Size: High. phase 1. Criteria served: 48-02, 48-03, 48-10 (AC-SEC-CNT04-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CNT04-005-BE-01 | `backend/libs/content/src/services/video-upload-check.service.ts` | VideoUploadCheck: check, saveAccepted | 48-03 | none (internal) | new |
| ST-CNT04-005-BE-02 | `backend/libs/content/src/services/video-name-matcher.service.ts` | VideoNameMatcher: match | - | none (internal) | new |
| ST-CNT04-005-BE-03 | `backend/libs/content/src/services/video-batch-report.builder.ts` | VideoBatchReport: add, build | - | none (internal) | new |
| ST-CNT04-005-BE-04 | `backend/apps/admin-api/src/controllers/content/video-batch.controller.ts` | VideoBatchController: check | 48-02 | none (internal) | new |
| ST-CNT04-005-BE-05 | `backend/apps/admin-api/src/dtos/content/video-batch.dto.ts` | VideoBatchDto: (fileIds, at most 50) | 48-10 | none (internal) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| VideoBatchController.check | {blue}TBD-CNT04-01: route suggested.{/blue} 1 Role check; RateLimitGuard; StrictValidationPipe (at most 50 ids, **limit**). 2 VideoUploadCheck.check. | RouteGuard.canActivate, RateLimitGuard.canActivate, StrictValidationPipe.transform, VideoUploadCheck.check |
| VideoUploadCheck.check | 1 For each file id StoredFileLinkChecker.assertOwnedAccepted: each file was taken through API-FIL-01 and 02, so its type was read **by content**, size and name were checked and a damaged or unsafe file was refused there (**one bad file does not stop the others**). 2 VideoNameMatcher.match reads the answer code and language from the name ({blue}P-7{/blue}). 3 VideoBatchReport.build lists ready, link later and refused with the reason. 4 Nothing is saved. | StoredFileLinkChecker.assertOwnedAccepted, VideoNameMatcher.match, VideoBatchReport.build |
| VideoUploadCheck.saveAccepted | On confirmation call AnswerVideoService.register for each file in the ready list; each is its own transaction so that one failure leaves the others saved as drafts; files marked link later are saved with no answer only when {blue}the owner allows (point P-6){/blue}. | AnswerVideoService.register |

### Slice 6: Prepare each uploaded video for a weak network (background) (US-CNT04-006)

Story: Platform prepares each uploaded video for a weak network. Size: Medium. phase 1. Criteria served: none (no security criterion on the story) (AC-SEC-CNT04-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CNT04-006-BE-01 | `backend/libs/content/src/services/video-preparation.service.ts` | VideoPreparationService: prepare, markFailed | - | none (internal) | new |
| ST-CNT04-006-BE-02 | `backend/libs/content/src/ports/video-transcode.port.ts` | VideoTranscodePort: makeSmall | - | none (internal) | new |
| ST-CNT04-006-BE-03 | `backend/libs/content/src/ports/video-transcode.fakes.ts` | InMemoryTranscoder: makeSmall | - | none (internal) | new |
| ST-CNT04-006-BE-04 | `backend/libs/infrastructure/src/adapters/ffmpeg-transcode.adapter.ts` | FfmpegTranscodeAdapter: makeSmall | - | none (internal) | new |
| ST-CNT04-006-BE-05 | `backend/apps/background-worker/src/processors/video-preparation.handler.ts` | VideoPreparationHandler: handle | - | none (internal) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| VideoPreparationHandler.handle | Registered with JobConsumer for message `video.prepare` (PLT-02); MessageDedupe.claim drops a repeat; run inside TenantContext.run(tenant of the message); call VideoPreparationService.prepare; JobStatusService marks done or failed. | MessageDedupe.claim, TenantContext.run, VideoPreparationService.prepare, JobStatusService.start |
| VideoPreparationService.prepare | 1 Read the video through FileStore.get; ChecksumGuard.verify. 2 VideoProbePort.probe for length and format. 3 VideoTranscodePort.makeSmall writes the small version to a work place. 4 FileStore.put stores it; ChecksumGuard.compute for both files. 5 AnswerVideoRepository.update sets the small file id, the checksums and preparation done. On a failure markFailed; the handler retries a limited number of times. | FileStore.get, ChecksumGuard.verify, VideoProbePort.probe, VideoTranscodePort.makeSmall, FileStore.put, ChecksumGuard.compute, AnswerVideoRepository.update |
| FfmpegTranscodeAdapter.makeSmall | {blue}Point P-3.{/blue} SafeCommand.run with a fixed argument list, a time limit and a size limit for the output; the input and output are paths of the work place, never from user text. | SafeCommand.run |

### Slice 7: The chat: the answer with its video or the text to be read aloud (US-CNT04-007)

Story: Platform gives the chat the answer text and a safe video address. Size: High. phase 1. Criteria served: 48-04, X-01, X-02, X-03 (AC-SEC-CNT04-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CNT04-007-BE-01 | `backend/libs/content/src/services/video-address.service.ts` | VideoAddressService: addressFor, forChat | 48-04, X-01, X-03 | none (internal) | new |
| ST-CNT04-007-BE-02 | `backend/apps/customer-api/src/controllers/chat/chat-video.controller.ts` | ChatVideoController: answer, modelAnswer | X-02 | none (internal) | new |
| ST-CNT04-007-BE-03 | `backend/apps/customer-api/src/services/chat-video.service.ts` | ChatVideoService: lookup | - | none (internal) | new |
| ST-CNT04-007-BE-04 | `backend/apps/customer-api/src/transformer/chat-video.transformer.ts` | ChatVideoTransformer: toAnswer | - | none (internal) | new |
| ST-CNT04-007-BE-05 | `backend/apps/customer-api/src/dtos/chat-model-answer.dto.ts` | ChatModelAnswerDto: (sessionRef, text, language) | - | none (internal) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| ChatVideoController.answer | {blue}TBD-CNT04-02: routes suggested.{/blue} 1 SignatureGuard.canActivate verifies signature and time (**no valid signature or session: refused**); ReplayGuard.checkAndRemember refuses an old or repeated call. 2 Tenant, language and customer come from the verified session, never from the body. 3 ChatVideoService.lookup. | SignatureGuard.canActivate, ReplayGuard.checkAndRemember, TenantContext.requireTenant, ChatVideoService.lookup |
| ChatVideoService.lookup | 1 ApprovedAnswerReader.find (CNT-03): the approved answer of the tenant. 2 AnswerVideoReader.publishedFor for the language: published, linked, of this tenant. 3 VideoAddressService.forChat gives addresses for the file and the small version; on any failure return the text with the read-aloud mark. 4 AssistantAnswerLog.append writes the answer, its version and the language. 5 ChatVideoTransformer.toAnswer. | ApprovedAnswerReader.find, AnswerVideoReader.publishedFor, VideoAddressService.forChat, AssistantAnswerLog.append, ChatVideoTransformer.toAnswer |
| VideoAddressService.forChat | 1 FailClosedRunner.run wraps the permission and address steps: any error means refused, no address (**fail closed**). 2 addressFor reads the stored file of the tenant and ChecksumGuard.verify (**a changed file is refused**). 3 FileAddressService.forChat (CNT-01) signs a short-lived address bound to the customer of the session and this one file; it is not valid for another file or tenant. | FailClosedRunner.run, FileStore.get, ChecksumGuard.verify, FileAddressService.forChat, HmacSigner.sign |

```mermaid
sequenceDiagram
  participant CH as Chat (separate code base)
  participant C as ChatVideoController
  participant S as ChatVideoService
  participant R as AnswerVideoReader and ApprovedAnswerReader
  participant V as VideoAddressService
  participant L as AssistantAnswerLog
  CH->>C: GET answer (signed call)
  C->>C: SignatureGuard and ReplayGuard
  C->>S: lookup(answerId, language)
  S->>R: approved answer, published linked video
  S->>V: forChat (fail closed)
  alt video and address ok
    V-->>S: short-lived addresses
  else any failure
    V-->>S: none
  end
  S->>L: record
  S-->>CH: text, video address or read-aloud mark
```

### Slice 8: The chat: store a language-model answer that has no video (US-CNT04-008)

Story: Platform stores a language-model answer with no video. Size: Low. phase 1. Criteria served: none (no security criterion on the story) (AC-SEC-CNT04-nn).

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CNT04-008-BE-01 | `backend/apps/customer-api/src/services/model-answer.recorder.ts` | ModelAnswerRecorder: record | - | none (internal) | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| ChatVideoController.modelAnswer | {blue}TBD-CNT04-02.{/blue} Same signature, replay and session checks as `answer` (**refused without them**), then ModelAnswerRecorder.record. | SignatureGuard.canActivate, ReplayGuard.checkAndRemember, ModelAnswerRecorder.record |
| ModelAnswerRecorder.record | AssistantAnswerLog.append (EPIC-CUS-05) stores the text with the label `language-model answer` and the flags (no video, to be read aloud); the review list (CNT-32) reads it; no table is written here ({blue}P-9{/blue}). | AssistantAnswerLog.append |

### Slice 9: Answer videos screen (CNT-48) (phase 2) (US-CNT04-009)

Story: Content Owner uploads, checks and orders the answer videos. Size: High. phase 2. Criteria served: none (no security criterion on the story) (AC-SEC-CNT04-nn).

Screens and states: CNT-48 main; CNT-48 no videos yet; CNT-48 upload in progress; CNT-48 file refused.

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-CNT04-009-FE-01 | `frontend/src/app/(console)/content/videos/page.tsx` | route /content/videos: (renders AnswerVideosPage) | - | none (internal) | new |
| ST-CNT04-009-FE-02 | `frontend/src/features/content/components/AnswerVideosPage/AnswerVideosPage.tsx` | AnswerVideosPage: render | - | none (internal) | new |
| ST-CNT04-009-FE-03 | `frontend/src/features/content/components/VideoCountTiles/VideoCountTiles.tsx` | VideoCountTiles: render | - | none (internal) | new |
| ST-CNT04-009-FE-04 | `frontend/src/features/content/components/VideoFilterBar/VideoFilterBar.tsx` | VideoFilterBar: render | - | none (internal) | new |
| ST-CNT04-009-FE-05 | `frontend/src/features/content/components/VideoTable/VideoTable.tsx` | VideoTable: render | - | none (internal) | new |
| ST-CNT04-009-FE-06 | `frontend/src/features/content/components/VideoThumb/VideoThumb.tsx` | VideoThumb: render | - | none (internal) | new |
| ST-CNT04-009-FE-07 | `frontend/src/features/content/components/ShownFirstCard/ShownFirstCard.tsx` | ShownFirstCard: render | - | none (internal) | new |
| ST-CNT04-009-FE-08 | `frontend/src/features/content/components/UploadOneDialog/UploadOneDialog.tsx` | UploadOneDialog: render | - | none (internal) | new |
| ST-CNT04-009-FE-09 | `frontend/src/features/content/components/UploadManyDialog/UploadManyDialog.tsx` | UploadManyDialog: render | - | none (internal) | new |
| ST-CNT04-009-FE-10 | `frontend/src/features/content/components/UploadProgressCard/UploadProgressCard.tsx` | UploadProgressCard: render | - | none (internal) | new |
| ST-CNT04-009-FE-11 | `frontend/src/features/content/hooks/useVideoList.ts` | useVideoList: (hook) | - | none (internal) | new |
| ST-CNT04-009-FE-12 | `frontend/src/features/content/hooks/useVideoActions.ts` | useVideoActions: (hook) | - | none (internal) | new |
| ST-CNT04-009-FE-13 | `frontend/src/features/content/hooks/useShownFirst.ts` | useShownFirst: (hook) | - | none (internal) | new |
| ST-CNT04-009-FE-14 | `frontend/src/features/content/services/answer-video.service.ts` | AnswerVideoApi: list, register, save, remove, replaceShownFirst, check | - | none (internal) | new |
| ST-CNT04-009-FE-15 | `frontend/src/features/content/schemas/answerVideoSchema.ts` | AnswerVideoSchema: parse | - | none (internal) | new |
| ST-CNT04-009-FE-16 | `frontend/src/features/content/types/answer-video.types.ts` | AnswerVideoTypes: (types) | - | none (internal) | new |
| ST-CNT04-009-FE-17 | `frontend/src/constants/addressMap.ts` | AddressMap (videos): (ROUTES: videos) | - | none (internal) | extend |

High-fidelity blocks and the component that draws each (skill v1.1; the ported stylesheet and the console frame come from the foundation, section 8):

| HF block | Component | States |
|---|---|---|
| Page head and Upload actions | AnswerVideosPage inside ConsoleShell (shared set) | all |
| Tile grid | VideoCountTiles | main |
| Toolbar | VideoFilterBar | main |
| Card Videos (`cnt-vt`, `cnt-thumb`) | VideoTable, VideoThumb | main |
| Card Shown first in the avatar window (up to 8) (`cnt-seq`) | ShownFirstCard | main |
| Card Upload in progress (`cnt-bar`) | UploadProgressCard | progress |
| Alert info | StateMessage (shared set) | all |
| Modal Upload one video | UploadOneDialog | main, refused |
| Modal Upload many files | UploadManyDialog | main |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| AnswerVideosPage.render | 1 useVideoList reads API-CNT-25 (server side, B19) with the filters; VideoCountTiles shows the counts. 2 VideoTable shows thumb, title, answer, category, language, length, status Pill and actions Edit, Publish, Retire, Delete (ConfirmDialog). 3 ShownFirstCard shows up to 8 questions in order (`cnt-seq`) with Move, Remove and Save (API-CNT-29). 4 Empty state when no videos; every text goes through OutputEncoder.render (**shown as text**). 5 State-changing calls use useIdempotentAction. | useVideoList, VideoCountTiles, VideoTable, ShownFirstCard, StateMessage, Pill, ConfirmDialog, OutputEncoder.render |
| UploadOneDialog.render | Choose the file and the approved answer, language, title and category; useFileUpload sends the file through the file operations of CNT-01 and shows UploadProgressCard (`cnt-bar`); on success AnswerVideoApi.register; a refused file shows the reason of the 422 in a StateMessage. | useFileUpload, UploadProgressCard, AnswerVideoApi.register, StateMessage |
| UploadManyDialog.render | {blue}TBD-CNT04-01.{/blue} Choose many files; each goes through useFileUpload; AnswerVideoApi.check shows ready, link later and refused; Save drafts calls register for the ready ones. | useFileUpload, AnswerVideoApi.check, AnswerVideoApi.register |

## 7. Contract ownership

| Contract | Operation | Owner story | Built by |
|---|---|---|---|
| API-CNT-25 | GET `/api/admin/v1/content/videos` | US-CNT04-001 | AnswerVideoController.list > AnswerVideoQuery.list |
| API-CNT-26 | POST `/api/admin/v1/content/videos` | US-CNT04-002 | AnswerVideoWriteController.register > AnswerVideoService.register |
| API-CNT-27 | PATCH `/api/admin/v1/content/videos/{videoId}` | US-CNT04-003 | AnswerVideoStatusController.update > AnswerVideoService.save |
| API-CNT-28 | DELETE `/api/admin/v1/content/videos/{videoId}` | US-CNT04-003 | AnswerVideoStatusController.remove > AnswerVideoService.remove |
| API-CNT-29 | PUT `/api/admin/v1/content/videos/shown-first` | US-CNT04-004 | ShownFirstController.replace > ShownFirstService.replace |

Used from EPIC-CNT-01: API-FIL-01 to 03 (the video file is uploaded, checked and stored there; the video is registered with its file id). Used from EPIC-CNT-03: approved answers.
{blue}The bulk check of many files (TBD-CNT04-01) and the chat operations (TBD-CNT04-02) have no contract. Routes are suggested as `POST /api/admin/v1/content/videos/check` and `GET /api/chat/v1/answers/{answerId}`, `POST /api/chat/v1/model-answers`; each needs an entry in `docs/openapi`.{/blue}
Used from other epics: staff session and roles (EPIC-STF-01), tenant status (`TenantOpenGuard`), queue and job registration (LLD-EPIC-PLT-02).

## 7a. Security controls (OWASP control table)

One row per control, grouped under A01 to A10. All 14 criteria of the epic are here. Each control is built by a platform class of LLD-EPIC-PLT-01 (last column says `Reuse`) and applied by the class of this epic named in the Class.method column; `New` marks a control the platform does not give. A code with no criterion is N/A with its reason.

| Code | Control (plain words) | Story or contract | Class.method | Sub-task | Epic criterion | Reuse or new |
|---|---|---|---|---|---|---|
| A01 | A user of tenant A cannot list, preview or change a video of tenant B by id | US-CNT04-001, US-CNT04-002, US-CNT04-003 | AnswerVideoRepository.findForTenant | ST-CNT04-001-BE-02 | AC-SEC-CNT04-48-01 | Reuse BaseModel.forTenant, TenancyProbe.crossTenantRead (LLD-EPIC-PLT-01) |
| A01 | A role that is not Content Owner (nor Platform Administrator for support) is refused on API-CNT-26 to 29 and logged | US-CNT04-002, US-CNT04-003, US-CNT04-004 | AnswerVideoWriteController.register | ST-CNT04-002-BE-08 | AC-SEC-CNT04-48-02 | Reuse RouteGuard.canActivate with RequirePermission.forRoute (LLD-EPIC-PLT-01) |
| A01 | A video address made for the chat works only for that tenant's video, expires soon and is not valid for another file | US-CNT04-007 | VideoAddressService.forChat | ST-CNT04-007-BE-01 | AC-SEC-CNT04-X-01 | Reuse HmacSigner.sign through FileAddressService.forChat (LLD-EPIC-CNT-01) |
| A02 | Protection of sensitive data and secrets | none | N/A | none | none | Not applicable: video records hold no personal data, password or key; the answer log text is masked by EPIC-CUS-05 and the transport and key rules are platform settings |
| A03 | A file that is not a video by content, too large, unsafe name or damaged is refused on upload and in a bulk check | US-CNT04-005 | VideoUploadCheck.check | ST-CNT04-005-BE-01 | AC-SEC-CNT04-48-03 | Reuse FileChecker.check (LLD-EPIC-PLT-01) through ContentFileService.completeUpload (LLD-EPIC-CNT-01) |
| A03 | A title or search text with markup or script is shown as plain text | US-CNT04-001, US-CNT04-002 | AnswerVideoTransformer.toListItem | ST-CNT04-001-BE-08 | AC-SEC-CNT04-48-05 | Reuse ResponseMapper.map, OutputEncoder.render (LLD-EPIC-PLT-01) |
| A03 | A sort or filter name not on the allowed list is refused | US-CNT04-001 | AnswerVideoListPolicy.assertSort | ST-CNT04-001-BE-04 | AC-SEC-CNT04-48-06 | Reuse SortFilterWhitelist.assertSort, SearchTerm.toLikePattern (LLD-EPIC-PLT-01) |
| A04 | A video status change that is not allowed (retired to published without review) is refused and the state stays | US-CNT04-003 | AnswerVideoTransitions.table | ST-CNT04-001-BE-05 | AC-SEC-CNT04-48-07 | Reuse StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01) |
| A04 | A publish or retire sent twice has no second effect | US-CNT04-003 | AnswerVideoStatusController.update | ST-CNT04-003-BE-04 | AC-SEC-CNT04-48-08 | Reuse IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01) |
| A04 | When the file record is saved but the video record fails, the earlier write is undone | US-CNT04-002 | AnswerVideoService.register | ST-CNT04-002-BE-01 | AC-SEC-CNT04-48-09 | Reuse TransactionHelper.run (LLD-EPIC-PLT-01) |
| A04 | A request beyond the file size, page size or rate is refused or limited with the standard error | US-CNT04-001, US-CNT04-005 | AnswerVideoListPolicy.assertPage | ST-CNT04-001-BE-04 | AC-SEC-CNT04-48-10 | Reuse RequestLimitsPolicy.assertWithin, RateLimitGuard.canActivate (LLD-EPIC-PLT-01) |
| A04 | An error in the permission or address check refuses the request and returns no address | US-CNT04-007 | VideoAddressService.forChat | ST-CNT04-007-BE-01 | AC-SEC-CNT04-X-03 | Reuse FailClosedRunner.run (LLD-EPIC-PLT-01) |
| A05 | Secure configuration | none | N/A | none | none | Not applicable: this epic adds no setting of its own; video kinds, size and length limits are read from `StorageConfig` of EPIC-CNT-01 |
| A06 | Libraries and their versions | none | N/A | none | none | Not applicable: no library is added; the media tools are outside programs run through `SafeCommand`, and the dependency audit is a build gate of LLD-EPIC-PLT-01 |
| A07 | Sign-in, session, passwords | none | N/A | none | none | Not applicable: no sign-in, session or password code; the epic receives the staff session (EPIC-STF-01) and a signed chat call (A08) |
| A08 | A stored video is checked against its checksum when read for delivery; a changed file is refused | US-CNT04-006 | VideoAddressService.addressFor | ST-CNT04-007-BE-01 | AC-SEC-CNT04-48-04 | Reuse ChecksumGuard.verify, FileStore.get (LLD-EPIC-PLT-01) |
| A08 | A call from the chat without a valid session or signature, or an old or repeated call, is refused | US-CNT04-007, US-CNT04-008 | ChatVideoController.answer | ST-CNT04-007-BE-02 | AC-SEC-CNT04-X-02 | Reuse SignatureGuard.canActivate, ReplayGuard.checkAndRemember (LLD-EPIC-PLT-01) |
| A09 | Upload, publish, retire and shown-first changes are audited with who, what, when and the old and new state | US-CNT04-002, US-CNT04-003, US-CNT04-004 | AnswerVideoService.save | ST-CNT04-002-BE-01 | AC-SEC-CNT04-48-11 | Reuse AuditWriter.record (LLD-EPIC-PLT-01) with AnswerChangeSummary.between (LLD-EPIC-CNT-03) |
| A10 | Calls to other addresses made on a user's behalf | none | N/A | none | none | Not applicable: no outgoing call to an address given by a user; the media tools read files from the file store only |

Every criterion is built by a platform class or a class of another LLD (`Reuse`) and applied in a class of this epic. No control is new. The `@owasp` tags go into the pseudo-code of the class named in the row (pass 2).

## 8. Integration and Dependencies

### 8.1 What this epic needs from others

| Need | Status | Where used | How reached | Stand-in until it exists |
|---|---|---|---|---|
| Staff session, role and permissions (`content.manage`, `content.publish`) | Confirmed, EPIC-STF-01 (LLD written) | Every admin controller | `RouteGuard` with the role catalogue | `InMemoryRolePermissionReader` |
| Suspended or offboarded tenant refused | Confirmed, `TenantOpenGuard` of LLD-EPIC-PLT-02 | Every route | Global guard | Test sets the tenant state |
| File upload, check and signed address | Confirmed, EPIC-CNT-01 (API-FIL-01 to 03, `FileAddressService`) | Slices 2, 5, 7 | `ContentFileService`, `StoredFileLinkChecker`, `FileAddressService.forChat` | Local file store |
| Approved answers | Confirmed, EPIC-CNT-03 (LLD written) | Slices 1 to 3, 7 | `ApprovedAnswerReader`, `AnswerChangeSummary` | In-memory answer reader |
| Answer log and review list | Confirmed, EPIC-CUS-05 (LLD written) | Slices 7, 8 | `AssistantAnswerLog.append` | In-memory log |
| Queue, handler registration, job status | Confirmed, LLD-EPIC-PLT-02 | Slice 6 | `QueuePort`, `JobConsumer`, `JobStatusService` | `InMemoryQueue` |
| Bulk upload check operation | TBD-Future, TBD-CNT04-01 | Slice 5 | `VideoUploadCheck` behind a route {blue}suggested{/blue} | Service called directly in tests |
| Chat component and contract (separate code base) | TBD-Future, TBD-CNT04-02 | Slices 7, 8 | `ChatVideoController`, `ChatVideoService` | A test client signs calls with `HmacSigner` |
| Review step for videos | TBD-Future, TBD-CNT04-03 | Slice 3 | Status `inReview` kept in `AnswerVideoTransitions`; no recorded review step | Publish allowed from Draft when the tenant uses no review |
| Video reading and small-version tools | Platform request (point P-3) | Slices 2, 6 | `VideoProbePort`, `VideoTranscodePort` | `InMemoryVideoProbe` (fixed length), `InMemoryTranscoder` (copy) |

### 8.2 Classes cited from other LLDs

A class that another epic owns is cited, never written again here. Every owner LLD in this table is written; a stand-in is a test double only.

| Class | Owner LLD | How it is used here | Slice |
|---|---|---|---|
| StoredFileLinkChecker, ContentFileService | LLD-EPIC-CNT-01 | Link check; the upload is API-FIL-01 to 03 | 2 |
| ApprovedAnswerReader (ST-CNT03-002-BE-02) | LLD-EPIC-CNT-03 | The answer must be approved | 2 |
| SafeCommand, OutboxWriter | LLD-EPIC-PLT-01 | Outside tool and message after commit | 2 |
| PublishPolicy, ContentVersionService | LLD-EPIC-CNT-01 | Publish right | 3 |
| AnswerChangeSummary (ST-CNT03-002-BE-05), ApprovedAnswerReader | LLD-EPIC-CNT-03 | Old and new value for the audit; approved answers | 3 |
| StoredFileLinkChecker, ContentFileService | LLD-EPIC-CNT-01 | Each file goes through the file operations | 5 |
| FileChecker | LLD-EPIC-PLT-01 | Type by content, size, name, damage | 5 |
| QueuePort, MessageDedupe, JobConsumer, JobStatusService | LLD-EPIC-PLT-02 | Job registration and status | 6 |
| FileStore, ChecksumGuard, SafeCommand | LLD-EPIC-PLT-01 | Store, checksum and tool run | 6 |
| FileAddressService (ST-CNT01-005-BE-02) | LLD-EPIC-CNT-01 | Short-lived signed address | 7 |
| ApprovedAnswerReader (ST-CNT03-002-BE-02) | LLD-EPIC-CNT-03 | Approved answer text | 7 |
| AssistantAnswerLog.append (ST-CUS05-007-BE-04) | LLD-EPIC-CUS-05 | Answer log entry | 7 |
| SignatureGuard, ReplayGuard, FailClosedRunner, ChecksumGuard, HmacSigner | LLD-EPIC-PLT-01 | As named in the steps | 7 |
| AssistantAnswerLog.append (ST-CUS05-007-BE-04) | LLD-EPIC-CUS-05 | Stores the answer, label and flags | 8 |

### 8.3 What other epics need from this one

EPIC-CNT-03 uses `AnswerVideoFlagReader` as its `VideoFlagReaderPort`. EPIC-TEN-01 reads which answers have a video through `ApprovedAnswerReaderAdapter` (EPIC-CNT-03) over it. EPIC-CUS-04 binds `AnswerVideoSourcePort` and `ApprovedQuestionSourcePort` in the assistant library over `AnswerVideoReader` and `ShownFirstService.read`. EPIC-PLT-02 reads `PublishedContentCounter.missingByLanguage`, which includes `VideoLanguageCountSource`. EPIC-CUS-05 and EPIC-CUS-04 receive the chat's answers through `ChatVideoController` (platform side).

### 8.4 Risks

| Risk | Effect | Answer |
|---|---|---|
| Large video files | Slow upload and delivery on a weak network | Upload through the signed address of CNT-01 straight to the store; a small version is made by a job; the size limit is in settings |
| A video link of one customer is shared | Another person watches a tenant's video | Address is short-lived and bound to one customer, one file and one tenant; the delivery checks the checksum |
| The media tools hang or crash | Videos never get ready | Tools run through `SafeCommand` with a time limit; a failed preparation is retried a limited number of times and marked failed; the text answer is used meanwhile |
| An unlinked or retired video reaches the chat | The avatar plays a withdrawn video | `AnswerVideoReader.publishedFor` returns published and linked videos only; every state change writes an audit entry |
| Two videos for one answer and language | Wrong video played | Unique on tenant, answer and language; registration refuses a second one |

## 9. Build order

By dependency, not by story number (sprint allocation comes at sprint planning).

| Step | What | Slices | Needs |
|---|---|---|---|
| 1 | Model, repository, migration, transitions, list policy, query, controller, transformer | 1 | EPIC-CNT-01 steps 1 to 3 |
| 2 | Media ports and adapters, length policy, register service, write controller | 2 | step 1; EPIC-CNT-01 file operations |
| 3 | Save, publish, retire, remove, status controller, flag reader | 3 | step 2; EPIC-CNT-03 approved answers |
| 4 | Shown-first repository, service, controller | 4 | step 3 |
| 5 | Name matcher, batch report, bulk check service and controller | 5 | step 2 |
| 6 | Preparation service and handler | 6 | step 2; PLT-02 queue |
| 7 | Video address service, reader, chat controller and service, model answer recorder | 7, 8 | steps 3 and 6; EPIC-CUS-05 answer log |
| 8 | Front-end screen CNT-48 (phase 2) | 9 | steps 1 to 5; `useFileUpload` of CNT-01 |

## 10. Test plan summary

Counted from the stories: 9 stories, 51 acceptance criteria, of which 14 are security criteria (AC-SEC). The security tests (S) come one per criterion from section 7a. The unit tests are one file per class with logic (49 files).

| Type | Tool | Count | Where the result goes |
|---|---|---|---|
| Unit (J) | Vitest, `*.spec.ts` beside the class; Vitest and Testing Library for components | 49 files | test results folder of the module |
| API (P) | Vitest with supertest, `backend/tests/api` | 5 operations (one suite each: allowed, refused, wrong input, repeat) | same |
| Contract (C) | contract test of the API rules against `docs/openapi` | 5 | same |
| Security (S) | the tests of section 7a, `backend/tests/rbac`, `backend/tests/tenancy` | 14 (one per criterion) | same |
| End-to-end (E) | Playwright, `frontend/tests/e2e` | 3 (register, publish and show a video; bulk check; chat gets the answer with a video address) journeys | same |
| UX | `frontend/tests/ux`: one case per screen and state | 4 | same |
| Workflow (WF-) and integration (IT-) | owning journeys that use this epic | WF-48 steps (answer videos); the chat journey with the video is in EPIC-CUS-04 | - |

{blue}O (OWASP suite): the criteria of section 7a; N (negative cases): one per refusal row of the steps tables; F (performance): the list endpoints at the stated sizes. These suites are named here and written once their skills exist.{/blue}

## 11. Open points

{blue}Each point has a suggested answer; none is confirmed.{/blue}

| # | Point | Suggested answer |
|---|---|---|
| P-1 | The stories name `libs/answer-videos`, `libs/files` and `backend worker`; the structure has none of them | All video classes in `libs/content`; the chat-side classes in `apps/customer-api`; the handler in `apps/background-worker` |
| P-2 | The stories name `features/admin-videos`; the structure has `features/content` | Use `features/content` (F17) |
| P-3 | No platform class reads the length of a video or makes a small version | {blue}Suggested: platform adds `VideoProbePort` and `VideoTranscodePort` with adapters over `SafeCommand` in `libs/infrastructure`; until then they are written here{/blue} |
| P-4 | Ports defined in higher libraries (`AnswerVideoSourcePort`, `ApprovedQuestionSourcePort` of EPIC-CUS-04) are said to be implemented by content | Content gives `AnswerVideoReader` and `ShownFirstService.read`; the adapters sit in `libs/assistant` (B3). The CUS-04 owner confirms |
| P-5 | PLT-02's `AuditedVerdictReaderPort` is said to be implemented by 'the content library (audit method of CNT-03 and CNT-04)', but no story of CNT-03 or CNT-04 holds an audit verdict | No class written here; the verdicts are marks on the answer log (`AnswerLogRepository.sample`, `markUnsafe` of EPIC-CUS-05); the adapter belongs in the reports library or an app. PLT-02 owner confirms |
| P-6 | The bulk check (TBD-CNT04-01) has no contract and accepts file ids already uploaded | {blue}Suggested: `POST /api/admin/v1/content/videos/check` with a list of file ids returns the report; saving the accepted drafts uses API-CNT-26 for each{/blue} |
| P-7 | How a file name is matched to an answer and a language is not stated | {blue}Suggested: `A-03_hi.mp4` (answer code, language code); anything else is 'link later'{/blue} |
| P-8 | The review step for videos (TBD-CNT04-03) | The status `inReview` stays in the table; publish needs the publish right; no review step is recorded until the owner decides |
| P-9 | A language-model answer stored for review (story 8) overlaps with the flag list of EPIC-CNT-03 | Stored through `AssistantAnswerLog.append` of EPIC-CUS-05 with a label; the review list reads it (`listModelAnswers`, EPIC-CNT-03 point P-5); no table here |
| P-10 | Video kinds, size, length and the small version settings are not stated | {blue}Suggested: MP4, up to 100 MB, up to 120 seconds, small version 480p; set in `config/storage.ts`{/blue} |

## 12. Version history

| Version | Date | Change |
|---|---|---|
| 0.1 | 29 Dec 2026 | First draft (pass 1) |
| 0.1 rev. S20.1 | 29 Dec 2026 | Section 3a "Libraries from the HLD" and database items added |
