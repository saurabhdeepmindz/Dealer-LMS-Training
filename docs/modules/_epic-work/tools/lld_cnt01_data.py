# -*- coding: utf-8 -*-
"""Data of the EPIC-CNT-01 LLD (stages, lessons, files, starting content, library rules). Read by build_lld_cnt01.py."""
C = "backend/libs/content/src/"
A = "backend/apps/admin-api/src/"
FS = "backend/apps/file-services/src/"
F = "frontend/src/features/content/"


def R(path, cls, meths, crits="", kind=None, use="", ext=False):
    if kind is None or (kind == "BE" and path.startswith("frontend/")):
        kind = "FE" if path.startswith("frontend/") else "BE"
    return (path, cls, meths, crits, kind, use, ext)


OTHER_LLD = {"TenantOpenGuard"}

PURPOSE = ("This is the Low-Level Design of **EPIC-CNT-01**, stages and lessons content. It designs the stage list, the lessons with their English and Hindi text, picture and every saved version, publish and unpublish, the shared **file operations** (API-FIL-01 to 03) that three other content epics use, the loading of the starting content of a tenant, and the **shared rules of the content library** (tenant status, versions, language). "
           "It is the first of the four content epics (CNT-01 to CNT-04), so the classes that the others reuse (versioning, the Hindi rule, the publish right, file links, the template loader) are written **once here** and cited there. The back end is phase 1; the two screens (CNT-27 stages and lessons list, CNT-28 lesson editor) are phase 2.")

CONTRACTS_LINE = "API-CNT-01 to 11 (stages and lessons) and API-FIL-01 to 03 (upload, completion and signed address of a file, used by CNT-02, CNT-03 and CNT-04)"

APPROACH = [
    "**Reuse first.** The back end is an empty skeleton (every library has only `index.ts` and `module.ts`). Every security control is taken from the platform security classes (LLD-EPIC-PLT-01); this LLD names the class and writes only what is specific to stages, lessons and files.",
    "**One library for the content.** All content classes sit in `libs/content` (structure v0.6, section 4.4). The stories name `libs/files`, which does not exist; file records and the upload flow sit in `libs/content` too and use `FileStore`, `FileChecker` and `ChecksumGuard` of `libs/infrastructure` (rule B17).",
    "**Thin controllers, small classes.** A controller has a route, a permission, a DTO and one service call. A service does one job and stays within 250 lines and 30 lines per method. Only repositories touch the database (B5).",
    "**Versions are never overwritten (T5).** Saving a lesson writes a new version row; the published version is what customers see. Delete retires the lesson and keeps its versions.",
    "**All-or-nothing.** A save writes the lesson, the version and the audit entry in one transaction (`TransactionHelper.run`); a failed write leaves none of them.",
    "**Written once for the four content epics.** `ContentVersionService`, `HindiRulePolicy`, `PublishPolicy`, `StoredFileLinkChecker`, `ContentLibraryRules`, `PublishedContentCounter` and the template loader are defined in this LLD; CNT-02, CNT-03 and CNT-04 cite them.",
    "**Ports of other epics are implemented, not redefined.** Where another LLD already names a port that this epic must implement (`PublishedLessonSourcePort`, `MediaAddressPort`, `FileAddressPort`, `LogoFilePort`, `ContentTemplatePort`), this LLD writes only the adapter (section 8.2).",
    "**Assume, never block.** Work owned by later or parallel epics (tenant status, content settings, the review queue screen, the lesson and answer template) is reached through a named port with a stand-in (section 8).",
]

SOURCE = [
    ("backend/libs/content", "`src/index.ts` and `src/module.ts`, both empty", "Keep, extend", "Home of models, repositories, services, policies, ports, errors, enums of the content library"),
    ("backend/libs/infrastructure", "`src/index.ts` and `src/module.ts`, both empty; PLT-01 adds `FileChecker`, `FileStore`, `ChecksumGuard`, ports; EPIC-CUS-06 names the port `FileAddressPort`", "Extend", "Adds `SignedFileAddressAdapter` (implements `FileAddressPort` of LLD-EPIC-CUS-06), `ObjectAddressPort` and `CdnObjectAddressAdapter` (point P-3)"),
    ("backend/apps/admin-api", "`main.ts`, `module.ts`, folders `controllers dtos guards interceptors services transformer` with `.gitkeep`", "Keep, extend", "Controllers in `controllers/content/` (rule B15), DTOs in `dtos/content/`, transformers, `ContentTenantGuard`"),
    ("backend/apps/file-services", "Same folders as admin-api, empty (PLT-01 adds `DownloadPermissionGuard`)", "Keep, extend", "`controllers/files/` for API-FIL-01 to 03 and the delivery route (rule B17, B11)"),
    ("backend/apps/scheduler-job", "`main.ts`, `module.ts`, `services/.gitkeep`", "Keep, extend", "`UploadExpiryJob` registered with `SchedulerJobs` (LLD-EPIC-PLT-02)"),
    ("backend/apps/control-panel", "`main.ts`, `module.ts`, `services/.gitkeep`", "Keep, extend", "New folder `commands/` with `load-content.command.ts` (structure section 2.3)"),
    ("backend/config/", "Only `.gitkeep` (PLT-01 adds `security.ts`, `env.ts`)", "Extend", "New `storage.ts`: purposes, allowed kinds, sizes, address lifetimes (B12, B17)"),
    ("backend/migrations/", "Only `.gitkeep`", "Extend", "Four migrations of this epic (stage, lesson, lesson_version, upload)"),
    ("backend/tests/api, tenancy", "Only `.gitkeep`", "Extend", "Cross-check suite and tenancy probe entries of the content library"),
    ("frontend/src/features/content", "`components hooks schemas services types` folders and `index.ts` (empty)", "Keep, extend", "Components, hooks, services of CNT-27 and CNT-28; the stories name `features/admin-content`, which is not in the structure (point P-2)"),
    ("frontend/src/app", "`layout.tsx`, `page.tsx`, `globals.css`; no route groups yet", "Extend", "Route group `(console)` with `content/lessons` pages (rule F16); thin wrappers only (F1)"),
    ("frontend/src/constants/addressMap.ts", "Empty `ROUTES` and `LEGACY_ADDRESSES`", "Extend", "Adds the lesson addresses (rule F18)"),
    ("frontend/src/components/shared, ui", "Empty folders", "Extend", "`PictureField` (shared, new here). `ConsoleShell`, `ConfirmDialog`, `StateMessage`, `Pill` are the shared component set that LLD-EPIC-STF-01, TEN-01 and TEN-02 also use (owner epic to come); local minimal versions until it exists (point P-6)"),
]

PLATFORM_DOMAIN = ("Everything in this epic is **domain** (content library) except the signed-address classes in `libs/infrastructure`, which are platform plumbing that this epic needs first. No platform security class is changed; the epic names them and writes only its own APIs. "
                   "{blue}Suggested - to confirm: `ContentLibraryRules.assertTenantActive` is needed by every tenant-owned operation, so the platform may adopt it later as a global guard (point P-4).{/blue}")

RENAMES = [
    ("StageService, LessonService, LessonVersionStore (libs/content)", "StageService (write side) and StageReader (read side that LLD-EPIC-CUS-03 calls), LessonQuery (read), LessonService (create, save), LessonPublishService (publish, unpublish, remove), LessonVersionStore (service) over LessonVersionRepository", "One class for each job keeps every class under 250 lines; the names CUS-03 cites are kept"),
    ("EPIC-CUS-03 expects `ContentFileService.signedAddress`", "`MediaAddressAdapter.signedAddress` (implements `MediaAddressPort` of CUS-03) over `FileAddressService`", "Address making is one class; the port of the consumer stays as it is"),
    ("EPIC-CUS-06 asks for `FileAddressPort` (addressFor, verify)", "`SignedFileAddressAdapter` in `libs/infrastructure` implements it", "The port is defined in LLD-EPIC-CUS-06; this epic gives the implementation"),
    ("ContentFileService (libs/files)", "ContentFileService in `libs/content/src/services/`", "`libs/files` is not in the structure; B14 asks for a new library only for a new FRD module"),
    ("StageList and LessonList structure names (structure section 4.5: `libs/learning` stage model)", "Stage and lesson tables and classes in `libs/content`; `StageReader.listForTenant` and `PublishedLessonSourceAdapter` give the customer learning library a read door", "The content owner edits the stages; B3 says learning reads published content only through content (point P-1)"),
    ("FileUploadService (front end, cited by EPIC-TEN-01)", "`FileUploadService` in `features/content/services/file.service.ts`", "Same name as the one TEN-01 calls"),
    ("StagesLessonsPage (frontend features/admin-content)", "StagesLessonsPage in `features/content`", "HF CNT-27 is one screen; the structure lists `LessonListPage` and `StageListPage`, which this page replaces"),
    ("LessonEditorPage (frontend features/admin-content)", "LessonEditorPage in `features/content`, with `LessonEditorRoute` that reads the URL (rule F3)", "Feature name follows the FRD module (F17)"),
    ("ContentImportLoader, ContentLibraryRules, cross-check tests", "Same names in `libs/content`; cross-check in `backend/tests/api/content-cross-check.spec.ts`", "Tests live in `tests/api` (B13)"),
    ("Stage and lesson service class names in the front end", "`StageApi`, `LessonApi` in `stage.service.ts`, `lesson.service.ts`", "Avoids the same class name in the back end and the front end"),
]

ARCH = """
flowchart TB
  subgraph APPS["apps"]
    ADM["admin-api: StageController, LessonController, LessonWriteController, LessonStatusController"]
    FSV["file-services: FileController, FileDeliveryController"]
    CTL["control-panel: LoadContentCommand"]
    SCH["scheduler-job: UploadExpiryJob"]
  end
  subgraph DOM["domain: libs/content"]
    SVC["StageService, StageReader, StageOrderService, PublishedLessonReader, LessonQuery, LessonService, LessonOrderService, LessonPublishService, LessonVersionStore"]
    RULE["ContentVersionService, HindiRulePolicy, PublishPolicy, LessonTransitions, ContentLibraryRules, FilePurposePolicy, PublishedContentCounter"]
    FIL["ContentFileService, FileAddressService, FileDeliveryService, StoredFileLinkChecker"]
    ADP["adapters: PublishedLessonSourceAdapter, MediaAddressAdapter, LogoFileAdapter, ContentTemplateAdapter, GoLiveContentSource"]
    LOAD["ContentImportLoader, TemplatePartLoader, StageLessonPartLoader, ContentTemplateChecker"]
    REPO["StageRepository, LessonRepository, LessonVersionRepository, UploadRepository"]
  end
  subgraph TECH["technical"]
    INF["libs/infrastructure: FileChecker, FileStore, ChecksumGuard (PLT-01); SignedFileAddressAdapter, ObjectAddressPort, CdnObjectAddressAdapter"]
    DB["libs/database: BaseModel, TransactionHelper (PLT-01)"]
    AUD["libs/audit: AuditWriter (PLT-01)"]
  end
  subgraph CORE["core and security (PLT-01, PLT-02)"]
    GRD["RouteGuard, TenantOpenGuard, StrictValidationPipe, IdempotencyInterceptor, StatusTransitionPolicy, StandardErrorFilter"]
  end
  ADM --> SVC
  FSV --> FIL
  CTL --> LOAD
  SCH --> FIL
  SVC --> RULE
  SVC --> REPO
  ADP --> SVC
  FIL --> INF
  SVC --> DB
  SVC --> AUD
  ADM --> GRD
"""

ARCH_NOTE = ("An arrow means \"calls\". The domain library calls technical libraries and never the other way (rule B3). Controllers hold no business rule (B4). The platform guards, pipe, filter and interceptors are applied globally by `SecureBootstrap.apply` (LLD-EPIC-PLT-01); `TenantOpenGuard` (LLD-EPIC-PLT-02) refuses a suspended or offboarded tenant before any controller. Neither is shown again. "
             "The adapters implement ports that other LLDs define in libraries that sit **lower** than content (`libs/tenants`) or in `libs/content` itself. Ports that other LLDs define in a **higher** library (`libs/learning`, `libs/assessment`, `libs/reports`) are implemented there: this epic gives the read service they call (point P-7).")

STATE = ["""
stateDiagram-v2
  [*] --> Draft: LessonService.create
  Draft --> Draft: LessonService.save (new version)
  Draft --> InReview: save with status inReview
  InReview --> Draft: save with status draft
  InReview --> Published: LessonPublishService.publish
  Draft --> Published: LessonPublishService.publish
  Published --> Draft: LessonPublishService.unpublish
  Draft --> Deleted: LessonPublishService.remove
  InReview --> Deleted: LessonPublishService.remove
  Published --> Deleted: remove (unpublishes first)
  Deleted --> [*]
""", """
stateDiagram-v2
  [*] --> Started: ContentFileService.startUpload
  Started --> Sent: client sends the bytes to the signed address
  Sent --> Accepted: completeUpload (type, size, damage checked)
  Sent --> Refused: completeUpload refuses, file deleted
  Started --> Expired: UploadExpiryJob after the lifetime
  Accepted --> [*]
  Refused --> [*]
  Expired --> [*]
"""]

FRONT = ("Only the `content` feature is touched. `frontend/src/features/content/` gets `components/` (`StagesLessonsPage`, `StageGroup`, `LessonRow`, `LessonFilterBar`, `AddStageDialog`, `LessonEditorRoute`, `LessonEditorPage`, `LessonLanguageCard`, `StageStatusCard`, `LeaveWithoutSavingDialog`), `hooks/`, `services/`, `schemas/`, `types/` and the `index.ts` door (F6, F7). "
         "Used by two or more features: `src/components/shared/PictureField`. The shared component set (`ConsoleShell`, `ConfirmDialog`, `StateMessage`, `Pill`) is cited, not designed here. Pages in `src/app/(console)/content/lessons/` are thin wrappers (F1). Addresses are written once in `src/constants/addressMap.ts` (F18): `/content/lessons`, `/content/lessons/new`, `/content/lessons/[lessonId]`. The lesson text is data, not interface text.")

TABLES = [
    ("stage", "libs/content", "id, tenant_id, name, position, created_at, updated_at", "Unique on tenant and position; name 2 to 40 characters; no fixed number of stages (T4)", "27-02, 27-05"),
    ("lesson", "libs/content", "id, tenant_id, stage_id, position, status (draft, inReview, published, deleted), current_version, published_version, created_at, updated_at", "Soft retire: status deleted keeps the row and every version", "27-02, 27-03"),
    ("lesson_version", "libs/content", "id, tenant_id, lesson_id, version, title_en, title_hi, text_en, text_hi, picture_file_id, saved_by, saved_at", "Append only; never updated or removed (T5)", "28-07"),
    ("upload", "libs/content", "id, tenant_id, purpose, file_name, declared_type, declared_size, state (started, sent, checked, refused, expired), file_id, expires_at, result_reason, created_by", "One row per upload; the `stored_file` row of PLT-01 is made on acceptance", "28-02, 28-05"),
    ("stored_file", "libs/infrastructure (PLT-01)", "id, tenant_id, storage_key, kind, size, checksum", "Read and written through `FileStore` only", "28-05"),
    ("audit_entry", "libs/audit (PLT-01)", "see LLD-EPIC-PLT-01 section 5", "Written through `AuditWriter.record` in the action's transaction", "27-07, 28-08"),
]

RW = [
    ("001", "stage, lesson (to count and build the tree)", "stage, audit_entry"),
    ("002", "lesson, lesson_version, stage", "none"),
    ("003", "lesson, lesson_version, stage, stored_file", "lesson, lesson_version, audit_entry"),
    ("004", "lesson, lesson_version", "lesson, lesson_version (published mark only), audit_entry"),
    ("005", "upload, stored_file", "upload, stored_file, audit_entry"),
    ("006", "template (spreadsheet or plain data file)", "stage, lesson, lesson_version, question, approved_answer, audit_entry"),
    ("007", "lesson, question, approved_answer, answer_video (counts per language)", "none"),
    ("008, 009", "none (screens use the contracts only)", "none"),
]

BUILT_BY = {
    "API-CNT-01": "StageController.list > StageService.list", "API-CNT-02": "StageController.create > StageService.create",
    "API-CNT-03": "StageController.update > StageService.rename, move", "API-CNT-04": "StageController.remove > StageService.remove",
    "API-CNT-05": "LessonController.list > LessonQuery.list", "API-CNT-06": "LessonWriteController.create > LessonService.create",
    "API-CNT-07": "LessonController.open > LessonQuery.open", "API-CNT-08": "LessonWriteController.save > LessonService.save",
    "API-CNT-09": "LessonStatusController.remove > LessonPublishService.remove", "API-CNT-10": "LessonStatusController.publish > LessonPublishService.publish",
    "API-CNT-11": "LessonStatusController.unpublish > LessonPublishService.unpublish",
    "API-FIL-01": "FileController.createUpload > ContentFileService.startUpload", "API-FIL-02": "FileController.completeUpload > ContentFileService.completeUpload",
    "API-FIL-03": "FileController.address > FileAddressService.forStaff",
}
CONTRACT_NOTES = [
    "The API-FIL operations are owned here and are **used** by EPIC-CNT-02 (spreadsheet and picture zip), EPIC-CNT-03 (vehicle and assistant pictures), EPIC-CNT-04 (video files), EPIC-TEN-01 (tenant logo, through `LogoFilePort`) and EPIC-CUS-06 (question pictures, through `FileAddressPort`). Contract tables are not repeated here.",
    "Used from other epics: the signed-in staff session and the role (EPIC-STF-01), the tenant status (`TenantOpenGuard`, LLD-EPIC-PLT-02).",
    "{blue}The delivery route that the signed address points to (`GET` on the file service, checked by `FileAddressPort.verify`) is not an operation of the contract files; suggested as a route of `file-services` outside `/api/admin/v1` (point P-8).{/blue}",
]

NA = {
    "A02": ("Protection of sensitive data and secrets", "Not applicable: stages, lessons and pictures hold no personal data, password or key; encryption in transit and at rest and the key service are platform settings (LLD-EPIC-PLT-01 slice 14) that this epic does not change"),
    "A06": ("Libraries and their versions", "Not applicable: this epic adds no library of its own; the dependency audit and the lock rules are build gates of LLD-EPIC-PLT-01 (slice 15)"),
    "A07": ("Sign-in, session, passwords", "Not applicable: this epic has no sign-in, session or password code; it only receives the signed-in staff session (EPIC-STF-01; LLD-EPIC-PLT-01 slice 10)"),
    "A10": ("Calls to other addresses made on a user's behalf", "Not applicable: no operation fetches an address given by a user; storage and the delivery network are reached through `FileStoragePort` and `ObjectAddressPort` with addresses from settings only"),
}

SEC_NOTE = ("Every criterion is built by a platform class (`Reuse`) and applied in a class of this epic. No control is new in this epic. The `@owasp` tags go into the pseudo-code of the class named in the row (pass 2).")

CTRL = {
    "27-01": ("Callers who are not Content Owner or Tenant Administrator are refused on every stage and lesson operation; refusal logged", "StageController.list", "Reuse RouteGuard.canActivate with RequirePermission.forRoute (LLD-EPIC-PLT-01)"),
    "27-02": ("A stage or lesson id of another tenant returns and changes nothing (tenant filter plus row-level security)", "StageRepository.listForTenant", "Reuse BaseModel.forTenant, TenancyProbe.crossTenantRead (LLD-EPIC-PLT-01)"),
    "27-03": ("Lesson status changes only by an allowed step (no publish of a deleted lesson, none without Hindi text)", "LessonTransitions.table", "Reuse StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01)"),
    "27-04": ("A repeated publish, delete or add stage has no second effect", "LessonStatusController.publish", "Reuse IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01)"),
    "27-05": ("Stage name and search words are stored and searched as plain text and shown as text", "StageService.create", "Reuse StrictValidationPipe.transform, SearchTerm.toLikePattern, OutputEncoder.render (LLD-EPIC-PLT-01)"),
    "27-06": ("A sort or filter name that is not on the list is refused", "LessonListPolicy.assertSort", "Reuse SortFilterWhitelist.assertSort (LLD-EPIC-PLT-01)"),
    "27-07": ("Every stage and lesson change writes an audit entry (who, what, when, tenant)", "StageService.create", "Reuse AuditWriter.record (LLD-EPIC-PLT-01)"),
    "27-08": ("A request over the page size or the rate limit is limited with the standard error", "LessonListPolicy.assertPage", "Reuse RequestLimitsPolicy.assertWithin, RateLimitGuard.canActivate (LLD-EPIC-PLT-01)"),
    "28-01": ("A caller without the content role cannot open, save a lesson or ask for a picture upload", "LessonWriteController.create", "Reuse RouteGuard.canActivate with RequirePermission.forRoute (LLD-EPIC-PLT-01)"),
    "28-02": ("A lesson or stored picture of another tenant is never returned or changed", "LessonRepository.findForTenant", "Reuse BaseModel.forTenant (LLD-EPIC-PLT-01)"),
    "28-03": ("Title and text with script or markup are shown as text and do not run", "LessonTransformer.toDetail", "Reuse ResponseMapper.map, OutputEncoder.render (LLD-EPIC-PLT-01)"),
    "28-04": ("A field that is too long, of the wrong type or out of range is refused naming the field", "LessonWriteController.create", "Reuse StrictValidationPipe.transform (LLD-EPIC-PLT-01)"),
    "28-05": ("A picture with the wrong type by content, too large, unsafe name or damaged is refused", "ContentFileService.completeUpload", "Reuse FileChecker.check, FileStore.put (LLD-EPIC-PLT-01)"),
    "28-06": ("Publish and unpublish are refused for a role that may not do it or for a step that is not allowed", "PublishPolicy.assertMayPublish", "Reuse PermissionResolver.has, StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01)"),
    "28-07": ("A save that writes lesson, version and audit entry is all-or-nothing", "LessonService.save", "Reuse TransactionHelper.run (LLD-EPIC-PLT-01)"),
    "28-08": ("Save, publish, unpublish and delete of a lesson write an audit entry with the lesson id", "LessonService.save", "Reuse AuditWriter.record (LLD-EPIC-PLT-01)"),
    "28-09": ("After a failure the editor gets the standard body without stack, path or library names", "LessonWriteController.save", "Reuse StandardErrorFilter.catch (LLD-EPIC-PLT-01)"),
    "X-01": ("A suspended or offboarded tenant's staff are refused on every content operation; proved by the cross-check", "ContentCrossCheck.forEachOwnerOperation", "Reuse TenantOpenGuard.canActivate (LLD-EPIC-PLT-02)"),
    "X-02": ("A starting-content load with one wrong row or file is undone whole", "ContentImportLoader.load", "Reuse TransactionHelper.run (LLD-EPIC-PLT-01)"),
    "X-03": ("In a batch of files each is checked on its own by content; a harmful or damaged one is refused without stopping the others", "ContentFileService.completeUpload", "Reuse FileChecker.check (LLD-EPIC-PLT-01)"),
}

NEEDS = [
    ("Staff session, role and permissions (`content.manage`, `content.publish`)", "Confirmed, EPIC-STF-01 (LLD written)", "Every controller", "`RouteGuard` with the role catalogue of EPIC-STF-01 (`RoleCatalogue`, `StaffRolePermissionReader`)", "`InMemoryRolePermissionReader` seeded in tests"),
    ("Suspended or offboarded tenant refused", "Confirmed, `TenantOpenGuard` of LLD-EPIC-PLT-02", "Every content route", "Global guard; this epic writes nothing", "Test sets the tenant state directly"),
    ("Tenant content settings (Hindi required before publish)", "TBD-Future (TBD-CNT02-01); EPIC-TEN-01 does not hold it", "Slice 3: `HindiRulePolicy`", "Port `ContentSettingsReaderPort`", "`DefaultContentSettingsReader` (Hindi required: yes)"),
    ("Move a lesson up or down inside a stage", "TBD-Future, TBD-CNT01-01", "Slice 3: `LessonOrderService.moveTo`", "The `position` field of API-CNT-08 (suggested)", "Built behind the same field; no separate operation"),
    ("Screen that lists the lessons waiting for review", "TBD-Future, TBD-CNT01-02", "Slice 4", "The status filter of API-CNT-05 (`inReview`)", "None needed: the list screen filters by status"),
    ("Template and check for lessons and answers", "TBD-Future, TBD-CNT01-03", "Slice 6: `StartingContentSourcePort`", "Port with the plain-data stand-in; the question part uses API-CNT-30 to 33 (EPIC-CNT-02)", "`JsonStartingContentAdapter`"),
    ("Bulk upload check for videos and documents", "TBD-Future, TBD-CNT01-04", "Slice 7 cross-check", "`VideoUploadCheck` (EPIC-CNT-04 slice 5)", "Cross-check lists the scenario as not yet testable"),
    ("Queue and job status for slow work", "Confirmed, LLD-EPIC-PLT-02 (`QueuePort`, `JobStatusService`, `JobConsumer`)", "Not used in this epic (no slow work); used by CNT-02 and CNT-04", "-", "-"),
    ("Console shell, shared components, API client", "Not owned yet; shared set planned (see LLD-EPIC-STF-01)", "Slices 8 and 9", "`ConsoleShell`, `ConfirmDialog`, `StateMessage`, `Pill`, `lib/api-client.ts`", "Local minimal versions in the feature until the shared set exists"),
    ("File storage and delivery network", "External, confirmed (HLD)", "Slice 5", "`FileStoragePort`, `ObjectAddressPort`", "Local folder store and an unsigned local address in development only"),
]

NEEDED_BY = ("EPIC-CNT-02, 03 and 04 cannot start without `ContentVersionService`, `HindiRulePolicy`, `PublishPolicy`, `StoredFileLinkChecker`, `ContentFileService`, `FileAddressService`, `ContentLibraryRules`, `PublishedContentCounter`, `ContentNotFoundException` and the `TemplatePartLoader` interface. "
             "EPIC-CUS-03 calls `StageReader.listForTenant`, binds `PublishedLessonSourceAdapter` to its `PublishedLessonSourcePort` (over `PublishedLessonReader`) and `MediaAddressAdapter` to its `MediaAddressPort`. EPIC-CUS-06 and EPIC-CUS-07 use `SignedFileAddressAdapter` as `FileAddressPort`, and `LessonVersionStore.titlesFor` for lesson titles. EPIC-TEN-01 uses `LogoFileAdapter` (`LogoFilePort`), `ContentTemplateAdapter` (`ContentTemplatePort`) and the stage operations. EPIC-PLT-02 reads `PublishedContentCounter.missingByLanguage`. The route inventory and tenancy probe of PLT-01 take the new routes and resources.")

RISKS = [
    ("One library holds four content epics (about 150 files)", "Hard to review; slow structure check", "Folders by role stay flat (B2); split by module later if the owner asks"),
    ("Upload through quarantine copies the file once (read, check, store)", "Slow for large videos", "{blue}Suggested: platform adds `FileStore.adopt(quarantineKey)` (point P-3){/blue}"),
    ("Stage and lesson classes sit in `libs/content`, the structure lists them in `libs/learning`", "A second reader of the same table", "`StageReader.listForTenant` is the only door; accepted at review (point P-1)"),
    ("Ports defined in `libs/learning`, `libs/assessment`, `libs/reports` cannot be implemented in `libs/content` (rule B3)", "Wrong layer if the adapter is placed in content", "This epic gives the read services; the adapter sits in the higher library (point P-7)"),
    ("The review queue and lesson move have no contract", "Behaviour is guessed", "Both use existing fields (`status`, `position`); marked TBD-Future"),
]

BUILD = [
    ("1", "Models, migrations, repositories of stage, lesson, version, upload; `ContentLanguage`, `ContentNotFoundException`", "1, 2, 5 (data part), 7 (enum)", "PLT-01 `BaseModel`, `TenantPolicyBuilder`"),
    ("2", "Version, Hindi rule, publish policy, transitions, content settings port, `ContentLibraryRules`", "3, 4 (rules), 7", "step 1"),
    ("3", "Stage service and controller; lesson query and controller", "1, 2", "steps 1 and 2"),
    ("4", "Lesson save, version store, order, publish services and controllers; adapters for CUS-03", "3, 4", "steps 2 and 3"),
    ("5", "File purposes, signed address adapter, upload, address and delivery services, file controllers, expiry job; adapters for TEN-01 and CUS-03", "5", "PLT-01 `FileStore`, `FileChecker`"),
    ("6", "Template loader, part interface, command, adapter for TEN-01", "6", "steps 1, 4"),
    ("7", "Counter per language, cross-check suite and tenancy probe entries", "7", "steps 3 to 6"),
    ("8", "Front-end screens CNT-27 and CNT-28 (phase 2)", "8, 9", "steps 3 to 5; shared component set and API client (stand-ins until they exist)"),
]

N_E2E = "3 (stage list journey, write and publish a lesson, picture upload)"
WF = "WF-27 and WF-28 steps (the stage list and the lesson editor); the customer lesson view takes part from EPIC-CUS-03"

POINTS = [
    ("P-1", "Structure v0.6 lists the stage and lesson models in `libs/learning` (section 4.5); the stories and the version rule (T5) put them in `libs/content`", "Keep them in `libs/content`; learning reads through `StageReader.listForTenant` and `PublishedLessonSourceAdapter`. Update the structure to v0.7"),
    ("P-2", "The stories name `features/admin-content`; the structure has `features/content`", "Use `features/content` (F17)"),
    ("P-3", "`ObjectAddressPort`, `CdnObjectAddressAdapter`, `SignedFileAddressAdapter` and a `FileStore.adopt` method are not in the platform register", "Accept the three classes as epic-specific here (the port `FileAddressPort` itself is named in LLD-EPIC-CUS-06); ask the PLT-01 owner whether to add `FileStore.adopt` and move the three classes to the platform"),
    ("P-4", "A suspended or offboarded tenant is refused by `TenantOpenGuard` (LLD-EPIC-PLT-02), not by this epic", "Accept; the cross-check suite proves it for every content operation"),
    ("P-5", "Delete of a Published lesson: the contract says it is unpublished first (P-7 of the stories)", "Built as one transaction: unpublish, then retire; both steps audited"),
    ("P-6", "No epic owns the console shell and the shared set (`ConsoleShell`, `ConfirmDialog`, `StateMessage`, `Pill`); STF-01, TEN-01 and TEN-02 also use local minimal versions", "One owner is named for the shared set; this epic only adds `PictureField`"),
    ("P-7", "Ports defined in `libs/learning`, `libs/assessment` and `libs/reports` are said to be implemented 'by the content library'; rule B3 forbids content importing those libraries", "Content gives read services (`StageReader.listForTenant`, `LessonVersionStore.titlesFor`, `PublishedContentCounter.missingByLanguage`); the adapter that implements each port sits in the library that defines it"),
    ("P-8", "The route that a signed file address points to is not in the contract files", "{blue}Suggested: a delivery route on `file-services`; add it to `docs/openapi` as an operation{/blue}"),
    ("P-9", "HF CNT-27 draws no rename or delete of a stage; the contract has them (API-CNT-03, 04)", "{blue}Suggested: a rename link and a delete icon in the stage header, with the same dialog{/blue}"),
    ("P-10", "Permission names `content.manage` and `content.publish`; lesson picture types and size", "{blue}Suggested: PNG and JPEG up to 2 MB, set in `config/storage.ts`; names owned by the staff epic{/blue}"),
]


def slices(E):
    # ---------------- slice 1
    E.sl(1, "Stages: list, add, rename, move and remove (the programme's stage list)", "BE", [
        R(C + "models/stage.model.ts", "StageModel", "tableName, relationMappings", "27-02"),
        R(C + "repositories/stage/{contract,database,index}.ts", "StageRepository", "listForTenant, findForTenant, insert, rename, swapPositions, countLessons, remove", "27-02", use="Not called by another epic; use StageService."),
        R(C + "services/stage.service.ts", "StageService", "list, find, create, rename, move, remove", "27-05, 27-07", use="The stage operations of the tenant settings (EPIC-TEN-01) call create, rename, move and remove; the customer learning library reads through StageReader, not this class."),
        R(C + "services/stage-reader.service.ts", "StageReader", "listForTenant, find", "", "BE", "The customer learning library (EPIC-CUS-03, behind its `ContentProgrammeSource`) reads the stages with published lessons in order; read only."),
        R(C + "services/stage-order.service.ts", "StageOrderService", "swapWithNeighbour, renumber"),
        R(C + "errors/stage-not-empty.exception.ts", "StageNotEmptyException", "(409)"),
        R(C + "errors/content-not-found.exception.ts", "ContentNotFoundException", "(404)", "", "BE", "Thrown by any content service when an id is not found for the tenant; the answer never says whether it exists elsewhere."),
        R(A + "controllers/content/stage.controller.ts", "StageController", "list, create, update, remove", "27-01"),
        R(A + "dtos/content/create-stage.dto.ts", "CreateStageDto", "(name 2 to 40)", "27-05"),
        R(A + "dtos/content/update-stage.dto.ts", "UpdateStageDto", "(name or move, not both)", "27-05"),
        R(A + "transformer/stage.transformer.ts", "StageTransformer", "toTree, toItem"),
        R("backend/migrations/YYYYMMDDHHmm_create_stage.ts", "CreateStageMigration", "up, down", "27-02"),
    ], [
        ("StageController.list", "1 Route carries `RequirePermission.forRoute('content.manage')`; `RouteGuard.canActivate` refuses any other role and writes the refusal entry (**role check**); `TenantOpenGuard` (global, LLD-EPIC-PLT-02) has already refused a suspended tenant. 2 Call StageService.list. 3 Answer with StageTransformer.toTree through ResponseMapper.map.", "RouteGuard.canActivate, RequirePermission.forRoute, ResponseMapper.map, StageService.list"),
        ("StageService.list", "1 Read the stages of the tenant in order with StageRepository.listForTenant (**tenant filter and row-level security**). 2 Read the lessons of those stages with LessonRepository.treeRows (slice 2). 3 Return the tree: stages in order, lessons in customer order.", "StageRepository.listForTenant, LessonRepository.treeRows, BaseModel.forTenant"),
        ("StageService.create", "1 Name already validated by StrictValidationPipe (2 to 40, plain text, **no markup run**). 2 In TransactionHelper.run: add at the end of the tenant's list with StageRepository.insert, then AuditWriter.record the add (**audit entry**). 3 IdempotencyInterceptor on the route makes a repeat return the first result.", "StrictValidationPipe.transform, TransactionHelper.run, AuditWriter.record, IdempotencyInterceptor.intercept"),
        ("StageService.move", "1 Read the stage and its neighbour. 2 StageOrderService.swapWithNeighbour swaps the two positions; renumber closes gaps. 3 One transaction with the audit entry.", "StageOrderService.swapWithNeighbour, TransactionHelper.run, AuditWriter.record"),
        ("StageService.remove", "1 StageRepository.countLessons; when above zero throw StageNotEmptyException (409, the stage and its lessons stay). 2 Remove and audit in one transaction. A stage of another tenant gives ContentNotFoundException.", "StageRepository.countLessons, StageNotEmptyException, ContentNotFoundException, AuditWriter.record"),
        ("StageReader.listForTenant", "Read the tenant's stages in order and, for each, the published lessons (LessonRepository.treeRows with status published only); a stage with no published lesson is returned with an empty list so that the customer library decides what to show. `find(stageId)` reads one stage. Tenant from TenantContext.requireTenant, never from a parameter.", "StageRepository.listForTenant, LessonRepository.treeRows, TenantContext.requireTenant"),
    ])
    # ---------------- slice 2
    E.sl(2, "Lessons: search, filter and open one with its versions", "BE", [
        R(C + "enums/lesson-status.enum.ts", "LessonStatus", "(enum: draft, inReview, published, deleted)", "", "BE", "Use the enum for every status test of a lesson."),
        R(C + "models/lesson.model.ts", "LessonModel", "tableName, relationMappings", "28-02"),
        R(C + "models/lesson-version.model.ts", "LessonVersionModel", "tableName, relationMappings", "28-07"),
        R(C + "repositories/lesson/{contract,database,index}.ts", "LessonRepository", "listPage, findForTenant, treeRows, insert, update, setStatus, retire, countMissingHindi", "28-02", use="Not called by another epic; use LessonVersionStore and StageService."),
        R(C + "repositories/lesson-version/{contract,database,index}.ts", "LessonVersionRepository", "insert, listFor, find, markPublished, titlesFor", "28-07"),
        R(C + "services/lesson-query.service.ts", "LessonQuery", "list, open", "27-05, 27-06"),
        R(C + "policies/lesson-list.policy.ts", "LessonListPolicy", "assertSort, assertFilter, assertPage", "27-06, 27-08"),
        R(A + "controllers/content/lesson.controller.ts", "LessonController", "list, open", "27-01"),
        R(A + "dtos/content/list-lessons-query.dto.ts", "ListLessonsQueryDto", "(limit, cursor, search, stage, status, sort)", "27-06, 27-08"),
        R(A + "transformer/lesson.transformer.ts", "LessonTransformer", "toListItem, toDetail", "28-03"),
        R("backend/migrations/YYYYMMDDHHmm_create_lesson.ts", "CreateLessonMigration", "up, down", "27-02"),
        R("backend/migrations/YYYYMMDDHHmm_create_lesson_version.ts", "CreateLessonVersionMigration", "up, down", "28-07"),
    ], [
        ("LessonController.list", "1 Role check as slice 1 (**role check**). 2 LessonListPolicy.assertPage (page size at most 100, **limit**), assertSort and assertFilter (**list of allowed names**). 3 LessonQuery.list. 4 Answer with LessonTransformer.toListItem.", "RouteGuard.canActivate, RateLimitGuard.canActivate, LessonListPolicy.assertPage, LessonQuery.list"),
        ("LessonListPolicy.assertPage", "1 RequestLimitsPolicy.assertWithin(pageSize) refuses a page size above 100 with the standard error (**limit**). 2 assertSort and assertFilter call SortFilterWhitelist with the names of API-CNT-05 (sort: position, title, updatedAt; filter: stage, status) and refuse any other name (**list of allowed names**).", "RequestLimitsPolicy.assertWithin, SortFilterWhitelist.assertSort, SortFilterWhitelist.assertFilter"),
        ("LessonQuery.list", "1 Wrap the search text with SearchTerm.toLikePattern (**stored and searched as plain text**). 2 LessonRepository.listPage builds one query with bound values and the tenant condition (**no built query**). 3 Return one page, the next cursor and the total.", "SearchTerm.toLikePattern, SortFilterWhitelist.assertSort, LessonRepository.listPage"),
        ("LessonQuery.open", "1 LessonRepository.findForTenant with the lesson id; a lesson of another tenant gives ContentNotFoundException (**no data of another tenant**). 2 LessonVersionRepository.listFor for the version list (version, saved at, saved by, status). 3 Return both languages, picture and versions.", "LessonRepository.findForTenant, LessonVersionRepository.listFor, ContentNotFoundException"),
    ])
    # ---------------- slice 3
    E.sl(3, "Lessons: create and save with English and Hindi, one picture, every version kept", "BE", [
        R(C + "services/lesson.service.ts", "LessonService", "create, save", "28-07, 28-08"),
        R(C + "services/lesson-version-store.service.ts", "LessonVersionStore", "append, readPublished, markPublished, history, titlesFor", "", "BE", "Used by PublishedLessonReader; titlesFor(tenant, lessonIds, language) gives lesson titles (EPIC-CUS-06 binds it in the assessment library)."),
        R(C + "services/lesson-order.service.ts", "LessonOrderService", "moveTo, renumber"),
        R(C + "services/content-version.service.ts", "ContentVersionService", "assertBase, nextNumber", "28-07", use="Call assertBase(storedVersion, baseVersion) before every save of lesson, question, answer or video and nextNumber for the new row; versions are never removed (T5)."),
        R(C + "policies/hindi-rule.policy.ts", "HindiRulePolicy", "assertReadyToPublish", "", "BE", "Call before a publish or approval; refuses with HindiMissingException that names the Hindi field."),
        R(C + "ports/content-settings-reader.port.ts", "ContentSettingsReaderPort", "hindiRequiredBeforePublish", "", "BE", "Implemented by the tenant settings epic once it holds the setting (TBD-CNT02-01); the rule classes read it, nothing else does."),
        R(C + "ports/content-settings-reader.fakes.ts", "DefaultContentSettingsReader", "hindiRequiredBeforePublish", "", "BE", "Stand-in for tests of every content epic until the setting exists."),
        R(C + "errors/content-version-conflict.exception.ts", "ContentVersionConflictException", "(409)", "", "BE", "Thrown when a save carries an older base version (same meaning as the settings epic's VersionConflictException, kept apart because the libraries differ)."),
        R(C + "errors/hindi-missing.exception.ts", "HindiMissingException", "(422, names the field)"),
        R(A + "controllers/content/lesson-write.controller.ts", "LessonWriteController", "create, save", "28-01, 28-04, 28-09"),
        R(A + "dtos/content/create-lesson.dto.ts", "CreateLessonDto", "(stageId, title, text, pictureFileId)", "28-04"),
        R(A + "dtos/content/update-lesson.dto.ts", "UpdateLessonDto", "(baseVersion, fields, status, position)", "28-04"),
    ], [
        ("LessonWriteController.create / save", "1 Role check (**role check**; picture upload is refused for the same role in slice 5). 2 StrictValidationPipe refuses a title over 60, a text under 20 or over 5000, a wrong type (**field named in the answer**). 3 Idempotency-Key required. 4 Any failure goes to StandardErrorFilter (**no stack, path or library name**).", "RouteGuard.canActivate, StrictValidationPipe.transform, IdempotencyInterceptor.intercept, StandardErrorFilter.catch"),
        ("LessonService.create", "1 Check the stage belongs to the tenant (StageService.find, ContentNotFoundException otherwise). 2 StoredFileLinkChecker.assertOwnedAccepted for the picture (slice 5). 3 In TransactionHelper.run: LessonRepository.insert (status draft), LessonVersionStore.append (version 1), AuditWriter.record.", "StageService.find, StoredFileLinkChecker.assertOwnedAccepted, TransactionHelper.run, AuditWriter.record"),
        ("LessonService.save", "1 Read the lesson with LessonRepository.findForTenant (**tenant filter**). 2 ContentVersionService.assertBase refuses an older baseVersion (409). 3 When the new status is published, StatusTransitionPolicy and HindiRulePolicy.assertReadyToPublish. 4 In one TransactionHelper.run write the lesson, a new version row (LessonVersionStore.append with ContentVersionService.nextNumber) and AuditWriter.record (**all or nothing**, **audit entry with the lesson id**). 5 Return the lesson with the new version number through LessonTransformer.toDetail.", "LessonRepository.findForTenant, ContentVersionService.assertBase, HindiRulePolicy.assertReadyToPublish, LessonVersionStore.append, TransactionHelper.run, AuditWriter.record"),
        ("LessonOrderService.moveTo", "{blue}TBD-CNT01-01{/blue} 1 When the save carries a position, swap with the neighbour inside the stage. 2 Renumber the stage's lessons; the customer order follows the position.", "LessonRepository.update"),
        ("ContentVersionService.assertBase", "1 Compare the stored current version with baseVersion; throw ContentVersionConflictException when the stored one is newer. 2 nextNumber returns stored plus one.", "none"),
        ("LessonVersionStore.readPublished", "Read the version marked published for the lesson of the tenant, with both languages, picture file id and alternative text; draft and later unpublished versions are never returned.", "LessonVersionRepository.find"),
    ], diagram="""
sequenceDiagram
  participant FE as Lesson editor (CNT-28)
  participant C as LessonWriteController
  participant S as LessonService
  participant V as ContentVersionService
  participant H as HindiRulePolicy
  participant T as TransactionHelper
  participant R as LessonRepository and LessonVersionStore
  participant A as AuditWriter
  FE->>C: PATCH lesson with baseVersion and Idempotency-Key
  C->>S: save(lessonId, changes)
  S->>R: findForTenant
  S->>V: assertBase(stored, baseVersion)
  S->>H: assertReadyToPublish (only when publishing)
  S->>T: run(write lesson, new version, audit entry)
  T->>R: update lesson, append version
  T->>A: record
  T-->>S: commit
  S-->>C: lesson with new version number
  C-->>FE: 200 standard envelope
""", cites=[("TransactionHelper, AuditWriter, StatusTransitionPolicy, StrictValidationPipe", "LLD-EPIC-PLT-01", "Used as named in the steps", 3)])
    # ---------------- slice 4
    E.sl(4, "Lessons: publish, unpublish and delete with only the allowed steps", "BE", [
        R(C + "services/lesson-publish.service.ts", "LessonPublishService", "publish, unpublish, remove", "28-08"),
        R(C + "policies/lesson-transitions.policy.ts", "LessonTransitions", "table", "27-03", use="Model of the entity table for StatusTransitionPolicy.assertAllowed; copy the pattern for another entity."),
        R(C + "policies/publish.policy.ts", "PublishPolicy", "assertMayPublish", "28-06", use="Call before publish, approve or archive of any content type; allows the Content Owner and the Tenant Administrator only."),
        R(C + "services/published-lesson-reader.service.ts", "PublishedLessonReader", "listPublished, openPublished", "", "BE", "EPIC-CUS-03 reads the published lessons of a stage and the published version of one lesson (text, pictures, alternative text) through it; read only."),
        R("backend/libs/content/src/adapters/published-lesson-source.adapter.ts", "PublishedLessonSourceAdapter", "readPublished", "", "BE", "Bind it to PublishedLessonSourcePort (LLD-EPIC-CUS-03); it calls PublishedLessonReader.openPublished."),
        R(A + "controllers/content/lesson-status.controller.ts", "LessonStatusController", "publish, unpublish, remove", "27-04, 28-06"),
        R(A + "dtos/content/publish-lesson.dto.ts", "PublishLessonDto", "(baseVersion)", "28-06"),
    ], [
        ("LessonStatusController.publish", "1 Route carries RequirePermission('content.publish') (**role check**) and IdempotencyInterceptor (**a repeat has no second effect**). 2 Call LessonPublishService.publish.", "RequirePermission.forRoute, IdempotencyInterceptor.intercept, LessonPublishService.publish"),
        ("LessonPublishService.publish", "1 Read the lesson (LessonRepository.findForTenant). 2 PublishPolicy.assertMayPublish (**role may publish**). 3 StatusTransitionPolicy.assertAllowed(LessonTransitions.table, from, to) (**only allowed steps**). 4 HindiRulePolicy.assertReadyToPublish (422 names the Hindi field). 5 In TransactionHelper.run: set status published, LessonVersionStore.markPublished, AuditWriter.record.", "PublishPolicy.assertMayPublish, StatusTransitionPolicy.assertAllowed, HindiRulePolicy.assertReadyToPublish, LessonVersionStore.markPublished, TransactionHelper.run, AuditWriter.record"),
        ("LessonPublishService.unpublish", "1 Same checks, step published to draft. 2 The published version stays in the history; customers no longer see the lesson at once. 3 Audit entry.", "StatusTransitionPolicy.assertAllowed, AuditWriter.record"),
        ("LessonPublishService.remove", "1 {blue}A published lesson is unpublished first, then retired, in one transaction (point P-5).{/blue} 2 LessonRepository.retire sets status deleted; no version is removed. 3 Audit entry. Answer 204.", "LessonRepository.retire, TransactionHelper.run, AuditWriter.record"),
        ("PublishPolicy.assertMayPublish", "1 PermissionResolver.has(caller, 'content.publish') so the API gives the same answer as the screen (**a hidden button does not protect**). 2 On refusal AuditWriter.recordRefusal and AccessDeniedException; the status stays.", "PermissionResolver.has, AuditWriter.recordRefusal, AccessDeniedException"),
        ("PublishedLessonReader.openPublished", "Call LessonVersionStore.readPublished for the tenant of the customer session (TenantContext.requireTenant); a lesson that is draft, inReview or deleted is never returned. listPublished gives the published lessons of one stage in order.", "LessonVersionStore.readPublished, LessonRepository.treeRows, TenantContext.requireTenant"),
        ("PublishedLessonSourceAdapter.readPublished", "Call PublishedLessonReader.openPublished and map the result to the shape of PublishedLessonSourcePort.", "PublishedLessonReader.openPublished"),
    ], cites=[("StatusTransitionPolicy, TransitionTable", "LLD-EPIC-PLT-01", "Table of allowed steps given as data", 4), ("PublishedLessonSourcePort (interface)", "LLD-EPIC-CUS-03", "Implemented by PublishedLessonSourceAdapter", 4)])
    # ---------------- slice 5
    E.sl(5, "Files: upload checked by content, stored, delivered from the network", "BE", [
        R(C + "services/content-file.service.ts", "ContentFileService", "startUpload, completeUpload, expireStale", "28-05, X-03", use="Not called by another epic in code; the screens call API-FIL-01 and 02. Add a purpose to FilePurposePolicy to allow a new kind of file."),
        R(C + "services/file-address.service.ts", "FileAddressService", "forStaff, forChat, forTenantFile", "", "BE", "EPIC-CNT-04 calls forChat(fileId, customerId) for the chat video address; every address is short-lived and bound to one subject and one file."),
        R(C + "services/file-delivery.service.ts", "FileDeliveryService", "deliver", "", "BE", "Not called by another epic; the delivery route calls it."),
        R(C + "policies/file-purpose.policy.ts", "FilePurposePolicy", "rulesFor", "28-05", use="Give it the purpose (lesson picture, question picture, vehicle picture, assistant picture, spreadsheet, picture zip, answer video); it returns the allowed kinds and the size limit from StorageConfig."),
        R(C + "services/stored-file-link-checker.service.ts", "StoredFileLinkChecker", "assertOwnedAccepted", "28-02", use="Call before saving a lesson, question, vehicle model or video that carries a file id: the file must belong to the tenant, be accepted and match the purpose."),
        R(C + "adapters/media-address.adapter.ts", "MediaAddressAdapter", "signedAddress", "", "BE", "Bind to MediaAddressPort (LLD-EPIC-CUS-03): a short-lived address for a lesson picture or clip."),
        R(C + "adapters/logo-file.adapter.ts", "LogoFileAdapter", "readOwn, shortAddress", "", "BE", "Bind to LogoFilePort (LLD-EPIC-TEN-01): the tenant's own stored logo and its short address."),
        R(C + "models/upload.model.ts", "UploadModel", "tableName", "28-02"),
        R(C + "repositories/upload/{contract,database,index}.ts", "UploadRepository", "insert, find, markSent, markChecked, expireOlderThan", "28-02"),
        R(C + "errors/upload-expired.exception.ts", "UploadExpiredException", "(409)"),
        R("backend/libs/infrastructure/src/adapters/signed-file-address.adapter.ts", "SignedFileAddressAdapter", "addressFor, verify", "", "BE", "Bind to FileAddressPort (LLD-EPIC-CUS-06): a time-limited platform address of a stored file bound to one subject; built on HmacSigner and KeyServicePort."),
        R("backend/libs/infrastructure/src/ports/object-address.port.ts", "ObjectAddressPort", "issueUpload, signDownload", "", "BE", "Used only by ContentFileService and FileDeliveryService; never imported by another epic."),
        R("backend/libs/infrastructure/src/adapters/cdn-object-address.adapter.ts", "CdnObjectAddressAdapter", "issueUpload, signDownload"),
        R("backend/config/storage.ts", "StorageConfig", "purposes, addressLifetimes, videoLength", "28-05", use="Read every limit, kind and lifetime from it; never write a number in code (B12)."),
        R(FS + "controllers/files/file.controller.ts", "FileController", "createUpload, completeUpload, address", "28-01"),
        R(FS + "controllers/files/file-delivery.controller.ts", "FileDeliveryController", "deliver", "", "BE", "", False),
        R(FS + "dtos/files/create-upload.dto.ts", "CreateUploadDto", "(purpose, fileName, type, size)", "28-04"),
        R(FS + "dtos/files/complete-upload.dto.ts", "CompleteUploadDto", "(uploadId)", "28-04"),
        R(FS + "transformer/file.transformer.ts", "FileTransformer", "toUpload, toAddress"),
        R("backend/apps/scheduler-job/src/jobs/upload-expiry.job.ts", "UploadExpiryJob", "run"),
        R("backend/migrations/YYYYMMDDHHmm_create_upload.ts", "CreateUploadMigration", "up, down", "28-02"),
    ], [
        ("ContentFileService.startUpload", "1 FilePurposePolicy.rulesFor(purpose): allowed kinds and size limit from StorageConfig; refuse a purpose or declared size above the limit (**size limit**). 2 UploadRepository.insert (state started, expiry). 3 ObjectAddressPort.issueUpload returns a signed address bound to the upload id, the size and the type; the bytes go to a quarantine place outside the web path. Rate limit by RateLimitGuard on the route.", "FilePurposePolicy.rulesFor, UploadRepository.insert, ObjectAddressPort.issueUpload, RateLimitGuard.canActivate"),
        ("ContentFileService.completeUpload", "1 Find the upload of the tenant (**other tenant: not found**); refuse when expired (UploadExpiredException). 2 Read the quarantine bytes (FileStoragePort.get), FileChecker.check by content, size and structure (**wrong type, too large, unsafe name or damaged: refused, quarantine file removed**). 3 FileStore.put stores the accepted file with the checksum (ChecksumGuard.compute) and the reference row. 4 UploadRepository.markChecked, AuditWriter.record. 5 **Each file is its own upload**, so a refused file never stops the others of a batch.", "FileChecker.check, FileStoragePort.get, FileStoragePort.remove, FileStore.put, ChecksumGuard.compute, AuditWriter.record"),
        ("FileAddressService.forStaff", "1 DownloadPermissionGuard on the route (**permission check**). 2 Read the stored_file row of the tenant (FileStore.get checks the checksum). 3 FileAddressPort.addressFor(fileRef, staffId, seconds) with the short lifetime from StorageConfig; headers from CacheHeaderPolicy.forPrivateFile.", "DownloadPermissionGuard.canActivate, FileStore.get, CacheHeaderPolicy.forPrivateFile"),
        ("FileAddressService.forChat", "Same as forStaff for a customer: the address is bound to the customer of the session, one file, and expires after a few minutes; used by EPIC-CNT-04 for the chat video.", "FileStore.get, CacheHeaderPolicy.forPrivateFile"),
        ("FileDeliveryService.deliver", "1 FileAddressPort.verify(address, subject): wrong, changed or expired address is refused. 2 ChecksumGuard.verify against the stored checksum; refuse a changed file (409). 3 ObjectAddressPort.signDownload gives the network address for a very short time; answer with a redirect and CacheHeaderPolicy.forPrivateFile.", "FileAddressPort.verify, ChecksumGuard.verify, ObjectAddressPort.signDownload, CacheHeaderPolicy.forPrivateFile"),
        ("StoredFileLinkChecker.assertOwnedAccepted", "1 Read the file of the tenant through FileStore (a file id of another tenant gives ContentNotFoundException). 2 State is accepted. 3 Purpose matches the field (a picture field accepts a picture file only).", "FileStore.get, ContentNotFoundException"),
        ("UploadExpiryJob.run", "Registered with SchedulerJobs.register; calls ContentFileService.expireStale: uploads older than their lifetime are marked expired and their quarantine bytes removed (FileStoragePort.remove).", "SchedulerJobs.register, ContentFileService.expireStale, FileStoragePort.remove"),
    ], diagram="""
sequenceDiagram
  participant FE as Editor
  participant FC as FileController
  participant CF as ContentFileService
  participant ST as Storage (quarantine, then store)
  participant FK as FileChecker and FileStore
  FE->>FC: POST uploads (purpose, name, type, size)
  FC->>CF: startUpload
  CF-->>FE: uploadId and signed address
  FE->>ST: send the bytes to the signed address
  FE->>FC: POST uploads/{id}/complete
  FC->>CF: completeUpload
  CF->>ST: read the quarantine bytes
  CF->>FK: check by content, size, structure
  alt accepted
    FK->>ST: store with checksum
    CF-->>FE: fileId (accepted)
  else refused
    CF->>ST: remove the quarantine file
    CF-->>FE: 422 standard error with the reason
  end
""", cites=[("FileChecker, FileStore, ChecksumGuard, FileStoragePort, DownloadPermissionGuard", "LLD-EPIC-PLT-01", "Check, store and permission-check every file", 5),
            ("FileAddressPort (interface)", "LLD-EPIC-CUS-06", "Implemented by SignedFileAddressAdapter", 5),
            ("MediaAddressPort (interface)", "LLD-EPIC-CUS-03", "Implemented by MediaAddressAdapter", 5),
            ("LogoFilePort (interface)", "LLD-EPIC-TEN-01", "Implemented by LogoFileAdapter", 5),
            ("CacheHeaderPolicy, SchedulerJobs", "LLD-EPIC-PLT-02", "Private-file headers; the expiry job is registered with SchedulerJobs", 5)])
    # ---------------- slice 6
    E.sl(6, "Starting content of a tenant loaded from the template, all or nothing", "BE", [
        R(C + "services/content-import-loader.service.ts", "ContentImportLoader", "load, order", "X-02", use="Call load(tenant, template); register another TemplatePartLoader for each kind of starting content (EPIC-CNT-02 questions, EPIC-CNT-03 answers and vehicle models)."),
        R(C + "interfaces/template-part-loader.interface.ts", "TemplatePartLoader", "(interface: part, load)", "", "BE", "Implement it for one kind of starting content; the loader calls every part inside one transaction."),
        R(C + "services/stage-lesson-part-loader.service.ts", "StageLessonPartLoader", "load"),
        R(C + "services/content-template-checker.service.ts", "ContentTemplateChecker", "check", "X-02", use="Called before any write; collects every wrong row and file so that nothing is saved when one fails."),
        R(C + "ports/starting-content-source.port.ts", "StartingContentSourcePort", "read", "", "BE", "Implemented by the template reader of the owner of the template (TBD-CNT01-03); the loader never reads a file itself."),
        R(C + "adapters/json-starting-content.adapter.ts", "JsonStartingContentAdapter", "read"),
        R(C + "adapters/content-template.adapter.ts", "ContentTemplateAdapter", "loadFirstVersions", "", "BE", "Bind to ContentTemplatePort (LLD-EPIC-TEN-01): the settings template load calls it with the content rows of the template."),
        R("backend/apps/control-panel/src/commands/load-content.command.ts", "LoadContentCommand", "run", "X-02"),
    ], [
        ("LoadContentCommand.run", "1 Call StartupCheck.run (PLT-01). 2 Read the tenant argument and run inside TenantContext.run(tenant) (the tenant is set by the command, never typed in a body). 3 Call ContentImportLoader.load and print the report.", "StartupCheck.run, TenantContext.run, ContentImportLoader.load"),
        ("ContentImportLoader.load", "1 StartingContentSourcePort.read the template (spreadsheet through PlainDataReader.parse; zip limits as slice 4 of EPIC-CNT-02). 2 ContentTemplateChecker.check every row; **if any row or file fails stop and report, nothing is written**. 3 TransactionHelper.run: each TemplatePartLoader.load in order (stages and lessons here; questions, answers and models from the other parts), all rows as draft with the sample mark. 4 AuditWriter.record once; commit. **Any failure rolls back everything.**", "StartingContentSourcePort.read, ContentTemplateChecker.check, TemplatePartLoader.load, TransactionHelper.run, PlainDataReader.parse, AuditWriter.record"),
        ("StageLessonPartLoader.load", "Write the stages first, then the lessons with version 1 as draft and the sample mark; positions follow the template order.", "StageRepository.insert, LessonRepository.insert, LessonVersionStore.append"),
        ("ContentTemplateAdapter.loadFirstVersions", "Map the content rows given by the settings template load to the parts of ContentImportLoader and call load inside the caller's transaction (TransactionHelper.run joins it); the settings epic gets the counts back.", "ContentImportLoader.load"),
    ], cites=[("QuestionImportChecker, QuestionImportLoader", "LLD-EPIC-CNT-02", "The question part of the load uses them (API-CNT-30 to 33)", 6), ("AnswerTemplateLoader", "LLD-EPIC-CNT-03", "The answer and vehicle part of the load", 6), ("ContentTemplatePort (interface)", "LLD-EPIC-TEN-01", "Implemented by ContentTemplateAdapter", 6)])
    # ---------------- slice 7
    E.sl(7, "Shared rules of the content library: one rule set, counts per language, one cross-check", "BE", [
        R(C + "policies/content-library.policy.ts", "ContentLibraryRules", "assertItemRules", "", "BE", "Call assertItemRules(item) in a service that creates a content type: tenant, language tag and version are present."),
        R(C + "enums/content-language.enum.ts", "ContentLanguage", "(enum: en, hi)", "", "BE", "Tag every item and version with it; no other language list is written."),
        R(C + "interfaces/language-count-source.interface.ts", "LanguageCountSource", "(interface: kind, countMissing)", "", "BE", "Each content epic registers one source (lessons here, questions, answers, videos in the others)."),
        R(C + "services/published-content-counter.service.ts", "PublishedContentCounter", "register, missingByLanguage", "", "BE", "The reports library calls missingByLanguage(tenant) through its GoLiveContentReaderPort adapter; the library that defines that port implements the port (point P-7)."),
        R(C + "services/lesson-language-count.service.ts", "LessonLanguageCountSource", "countMissing"),
        R("backend/tests/api/content-cross-check.spec.ts", "ContentCrossCheck", "forEachOwnerOperation, assertRules", "X-01"),
        R("backend/tests/tenancy/content-tenancy.probe.ts", "ContentTenancyProbe", "register, crossTenantRead", "27-02", use="Add each content resource (lesson, question, answer, video) once; the probe runs the cross-tenant read and write."),
    ], [
        ("ContentLibraryRules.assertItemRules", "A content item must carry the tenant (taken from TenantContext), a ContentLanguage tag and a version; a version is never updated or removed.", "TenantContext.requireTenant, ContentVersionService.nextNumber"),
        ("PublishedContentCounter.missingByLanguage", "For each registered LanguageCountSource count the items that are published in one language and have no text in the other; return counts per kind and language. Tenant from TenantContext, never from a parameter.", "LanguageCountSource.countMissing, TenantContext.requireTenant"),
        ("LessonLanguageCountSource.countMissing", "LessonRepository.countMissingHindi(tenant): published lessons whose published version has no Hindi title or text.", "LessonRepository.countMissingHindi"),
        ("ContentTenancyProbe.crossTenantRead", "Run TenancyProbe.crossTenantRead and crossTenantWrite for each registered content resource: a caller of tenant A never reads or writes tenant B.", "TenancyProbe.crossTenantRead, TenancyProbe.crossTenantWrite"),
        ("ContentCrossCheck.forEachOwnerOperation", "For each content operation owned by CNT-01 to 04: call as a suspended tenant (expect the standard refusal of `TenantOpenGuard`), call with another tenant's id (expect nothing), save twice (expect a new version, not an overwrite). Reports each scenario with the owner story. {blue}The bulk video check has no operation yet (TBD-CNT01-04): listed as not testable.{/blue}", "TenantOpenGuard.canActivate, ContentTenancyProbe.crossTenantRead"),
    ], cites=[("TenancyProbe, RbacMatrix", "LLD-EPIC-PLT-01", "The content probe registers its resources with them", 7), ("TenantOpenGuard", "LLD-EPIC-PLT-02", "Refuses a suspended or offboarded tenant; the cross-check proves it for each content operation", 7), ("GoLiveContentReaderPort (interface)", "LLD-EPIC-PLT-02", "Defined in libs/reports; its adapter calls PublishedContentCounter", 7)])
    # ---------------- slice 8 FE
    E.sl(8, "Stages and lessons list (CNT-27)", "FE", [
        R("frontend/src/app/(console)/content/lessons/page.tsx", "route /content/lessons", "(renders StagesLessonsPage)"),
        R(F + "components/StagesLessonsPage/StagesLessonsPage.tsx", "StagesLessonsPage", "render"),
        R(F + "components/StageGroup/StageGroup.tsx", "StageGroup", "render"),
        R(F + "components/LessonRow/LessonRow.tsx", "LessonRow", "render"),
        R(F + "components/LessonFilterBar/LessonFilterBar.tsx", "LessonFilterBar", "render"),
        R(F + "components/AddStageDialog/AddStageDialog.tsx", "AddStageDialog", "render"),
        R(F + "hooks/useStageTree.ts", "useStageTree", "(hook)"),
        R(F + "hooks/useLessonList.ts", "useLessonList", "(hook)"),
        R(F + "hooks/useStageActions.ts", "useStageActions", "(hook)"),
        R(F + "hooks/useLessonActions.ts", "useLessonActions", "(hook)"),
        R(F + "hooks/useIdempotentAction.ts", "useIdempotentAction", "(hook)", "", "FE", "Wrap every state-changing call: one new Idempotency-Key for each user action, reused on a retry."),
        R(F + "hooks/content.keys.ts", "ContentKeys", "(query keys)"),
        R(F + "services/stage.service.ts", "StageApi", "list, create, rename, move, remove"),
        R(F + "services/lesson.service.ts", "LessonApi", "list, open, create, save, publish, unpublish, remove"),
        R(F + "schemas/stageSchema.ts", "StageSchema", "parse"),
        R(F + "types/lesson.types.ts", "LessonTypes", "(types)"),
        R("frontend/src/constants/addressMap.ts", "AddressMap", "(ROUTES: lessons, lesson editor)", "", "FE", "", True),
    ], [
        ("StagesLessonsPage.render", "1 useStageTree reads API-CNT-01; with a search or status filter useLessonList reads API-CNT-05 (server side, rule B19). 2 One StageGroup per stage, in order. 3 A stage with no lesson shows the empty state (StateMessage); a filter with no match shows the no-match state with Clear filters. 4 Every user text goes through OutputEncoder.render (**shown as text, never as markup**).", "useStageTree, useLessonList, StageGroup, StateMessage, OutputEncoder.render"),
        ("LessonRow.render", "Code, title, language marks (English, Hindi), Pill for the status, actions that depend on the status: Send for review, Approve and publish, Unpublish, Move up and down, Delete (ConfirmDialog). Each action calls useLessonActions inside useIdempotentAction. The Hindi-missing publish refusal (422) shows in a StateMessage that names the Hindi field.", "Pill, ConfirmDialog, StateMessage, useLessonActions, useIdempotentAction"),
        ("AddStageDialog.render", "Field Stage name (2 to 40, StageSchema); Save calls StageApi.create with a new Idempotency-Key; a 422 shows the field message; success closes the dialog and refreshes useStageTree.", "StageSchema.parse, StageApi.create, useIdempotentAction"),
    ], screens=["CNT-27 main", "CNT-27 no lessons in a stage", "CNT-27 filter with no match"], hf=[
        ("Page head and Add stage action", "StagesLessonsPage inside ConsoleShell (shared set)", "all"),
        ("Info alert", "StateMessage (shared set)", "main"),
        ("Toolbar: search, status select, Clear filters", "LessonFilterBar", "main, no match"),
        ("Stage block `cnt-stage` with header (Stage n: name, move up, move down)", "StageGroup", "main, no lessons in a stage"),
        ("Lesson row `cnt-lrow` (code, title, badges, actions)", "LessonRow, Pill", "main"),
        ("Empty block `cnt-empty`", "StateMessage (empty state in StageGroup and in the page)", "no lessons in a stage, no match"),
        ("Modal Add a stage", "AddStageDialog", "main"),
        ("Modal Delete this lesson?", "ConfirmDialog (shared set)", "main"),
    ], cites=[("ConsoleShell, ConfirmDialog, StateMessage, Pill", "Shared component set (owner epic to come; see LLD-EPIC-STF-01)", "Frame, confirm step, state and status marks", 8)])
    # ---------------- slice 9 FE
    E.sl(9, "Lesson editor, English and Hindi (CNT-28)", "FE", [
        R("frontend/src/app/(console)/content/lessons/[lessonId]/page.tsx", "route /content/lessons/[lessonId]", "(renders LessonEditorRoute)"),
        R("frontend/src/app/(console)/content/lessons/new/page.tsx", "route /content/lessons/new", "(renders LessonEditorPage empty)"),
        R(F + "components/LessonEditorRoute/LessonEditorRoute.tsx", "LessonEditorRoute", "render"),
        R(F + "components/LessonEditorPage/LessonEditorPage.tsx", "LessonEditorPage", "render"),
        R(F + "components/LessonLanguageCard/LessonLanguageCard.tsx", "LessonLanguageCard", "render"),
        R(F + "components/StageStatusCard/StageStatusCard.tsx", "StageStatusCard", "render"),
        R(F + "components/LeaveWithoutSavingDialog/LeaveWithoutSavingDialog.tsx", "LeaveWithoutSavingDialog", "render"),
        R("frontend/src/components/shared/PictureField/PictureField.tsx", "PictureField", "render", "", "FE", "Use for any picture input (lesson, question, vehicle, assistant): choose, upload with progress, replace, refused-file message."),
        R(F + "hooks/useLessonEditor.ts", "useLessonEditor", "(hook)"),
        R(F + "hooks/useUnsavedChanges.ts", "useUnsavedChanges", "(hook)", "", "FE", "Use on every editor to warn before leaving with unsaved changes."),
        R(F + "hooks/useFileUpload.ts", "useFileUpload", "(hook)", "", "FE", "Use for every upload: start, send to the signed address, complete, show progress and the refusal reason."),
        R(F + "services/file.service.ts", "FileUploadService", "createUpload, send, complete, address", "", "FE", "TEN-01's logo field and every picture or file input call it; it is the only front-end code that talks to API-FIL-01 to 03."),
        R(F + "schemas/lessonSchema.ts", "LessonSchema", "parse"),
    ], [
        ("LessonEditorPage.render", "1 New lesson: empty form, status Draft. Existing: useLessonEditor reads API-CNT-07 (both languages, picture, status). 2 Two LessonLanguageCard (English required, Hindi optional until publish), PictureField, StageStatusCard (stage select from StageApi.list, status select). 3 Save calls LessonApi.create or save with baseVersion; 409 shows a reload message; 422 shows the field messages. 4 Hindi missing on a Published lesson shows the warning StateMessage. 5 All text fields are plain text (OutputEncoder.render for any echo).", "useLessonEditor, LessonLanguageCard, PictureField, StageStatusCard, LessonApi.save, StateMessage, OutputEncoder.render"),
        ("LessonEditorRoute.render", "Read lessonId from the URL and render LessonEditorPage; a wrong id shows the not-found state (404 from the server).", "LessonEditorPage"),
        ("useUnsavedChanges", "Compare the form with the loaded values; on leave with changes open LeaveWithoutSavingDialog (Keep editing, Leave).", "LeaveWithoutSavingDialog, ConfirmDialog"),
        ("useFileUpload", "FileUploadService.createUpload, send the bytes to the signed address, FileUploadService.complete; a refused file shows the reason of the 422; returns the fileId for the save.", "FileUploadService.createUpload, FileUploadService.complete"),
    ], screens=["CNT-28 main", "CNT-28 new lesson (empty form)", "CNT-28 Hindi missing on a Published lesson", "CNT-28 unsaved changes warning"], hf=[
        ("Page head: Back to lessons, title, Save lesson", "LessonEditorPage inside ConsoleShell (shared set)", "all"),
        ("Card English (title, text)", "LessonLanguageCard", "main, new"),
        ("Card Hindi (title, text)", "LessonLanguageCard", "main, new, Hindi missing"),
        ("Card Picture (preview, Choose, Replace)", "PictureField", "main, new"),
        ("Card Stage and status", "StageStatusCard", "main, new"),
        ("Alert warning (Hindi missing)", "StateMessage (shared set)", "Hindi missing"),
        ("Modal Leave without saving?", "LeaveWithoutSavingDialog", "unsaved changes"),
    ])
