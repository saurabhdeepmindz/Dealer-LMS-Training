# -*- coding: utf-8 -*-
"""Data of the EPIC-CNT-02 LLD (quiz question bank, import). Read by build_lld_cnt02.py."""
C = "backend/libs/content/src/"
A = "backend/apps/admin-api/src/"
W = "backend/apps/background-worker/src/"
F = "frontend/src/features/content/"


def R(path, cls, meths, crits="", kind=None, use="", ext=False):
    if kind is None or (kind == "BE" and path.startswith("frontend/")):
        kind = "FE" if path.startswith("frontend/") else "BE"
    return (path, cls, meths, crits, kind, use, ext)


OTHER_LLD = {"TenantOpenGuard", "ContentCrossCheck", "ContentVersionService", "StoredFileLinkChecker", "HindiRulePolicy", "PublishPolicy", "ContentFileService", "PublishedContentCounter"}

PURPOSE = ("This is the Low-Level Design of **EPIC-CNT-02**, the quiz question bank and its import. It designs the question list with counts and combined filters, adding, opening and saving a question with its options and correct answer, the review, publish and archive steps with the named approver, the question-bank **template**, the **check** of a spreadsheet (and an optional zip of pictures) before anything is saved, and the **load** of a checked file as drafts. "
           "The question reader that the customer quiz needs (published questions and their right options) is a read service written here. The back end is phase 1; the three screens (CNT-29 question bank, CNT-30 question editor, CNT-40 import) are phase 2.")

CONTRACTS_LINE = "API-CNT-12 to 17 (questions) and API-CNT-30 to 33 (import check, report, load, template); uses API-FIL-01 to 03 of EPIC-CNT-01"

APPROACH = [
    "**Reuse first.** Security controls come from the platform register (LLD-EPIC-PLT-01); the shared content rules (versions, Hindi rule, publish right, file links, template loader, language counter) come from LLD-EPIC-CNT-01. This LLD writes only what is specific to questions and imports.",
    "**One library.** All classes sit in `libs/content` with the other content epics. The slow work (check and load of a file) is a **job** (rule B16) run through the queue and job-status classes of LLD-EPIC-PLT-02, not an own outbox processor.",
    "**Thin controllers, small classes.** A controller has a route, a permission, a DTO and one service call. A class stays within 250 lines and a method within 30. Only repositories touch the database (B5).",
    "**Versions are never overwritten (T5).** Saving a question writes a new version row with its options; publishing marks one version as published. Archive retires the question and keeps every version.",
    "**Nothing half-loaded.** The check writes only a report. The load writes every question as Draft in one transaction (`TransactionHelper.run`); one failed write undoes all of them.",
    "**The server decides.** The right option of a question is returned to the editor only; the customer-side reader (`PublishedQuestionReader.keysFor`) is called by the scoring service alone (LLD-EPIC-CUS-06).",
    "**Ports of other epics are implemented, not redefined.** The adapter that gives `QuestionReaderPort` of the assessment library belongs in the assessment library (rule B3, point P-4); this epic gives the read service it calls.",
    "**Assume, never block.** The Hindi-required setting, the restore of an archived question, the Hindi-missing filter and the picture-and-zip intake are reached through ports or fields with stand-ins (TBD-CNT02-01 to 04).",
]

SOURCE = [
    ("backend/libs/content", "`src/index.ts` and `src/module.ts`; LLD-EPIC-CNT-01 adds stage, lesson, file and rule classes", "Extend", "Models, repositories, services, policies, ports, errors of questions and imports"),
    ("backend/apps/admin-api", "`main.ts`, `module.ts`, folders `controllers dtos guards interceptors services transformer`", "Extend", "`controllers/content/` for question and import controllers (B15)"),
    ("backend/apps/background-worker", "`main.ts`, `module.ts`, `services/.gitkeep`; LLD-EPIC-PLT-02 adds `processors/` and `JobConsumer`", "Extend", "Two handlers registered by message type: import check and import load"),
    ("backend/migrations/", "Only `.gitkeep`", "Extend", "Five migrations (question, question_version, question_option, review_step, question_import, missing_question)"),
    ("backend/tests/api", "Only `.gitkeep`", "Extend", "Scenarios of questions and imports added to the content cross-check of EPIC-CNT-01"),
    ("frontend/src/features/content", "`components hooks schemas services types` and `index.ts`; EPIC-CNT-01 adds the lesson screens", "Extend", "Components, hooks and services of CNT-29, CNT-30, CNT-40 (the stories name `features/admin-content`, point P-2)"),
    ("frontend/src/components/shared", "Empty; `PictureField` is added by EPIC-CNT-01", "Use", "`PictureField` (CNT-01) for the question picture; shared set `ConsoleShell`, `ConfirmDialog`, `StateMessage`, `Pill` cited, not designed here"),
]

PLATFORM_DOMAIN = ("Everything in this epic is **domain** (content library). No platform security class is changed. One platform class is missing: a **safe archive reader** (limits on entry count, size, nesting and paths of a zip file), needed by the picture zip; it is written here as `PictureZipReader` and named in point P-3 for the platform owner to adopt.")

RENAMES = [
    ("QuestionService (stories: owns create, open, save, publish, archive)", "QuestionService (create, open, save) and QuestionLifecycleService (send for review, publish, archive)", "Keeps each class under 250 lines; `ReviewStepRecorder` keeps its story name"),
    ("QuestionFilterQuery (story)", "QuestionFilterQuery in `libs/content/src/services/`", "Same name, plus `QuestionListPolicy` for the allowed names and the page size"),
    ("Question reader for the customer quiz (EPIC-CUS-06 says content implements `QuestionReaderPort`)", "`PublishedQuestionReader` (count, drawable, byVersions, keysFor) in `libs/content`; adapter written in the assessment library", "Rule B3: content cannot import the assessment library (point P-4)"),
    ("Spreadsheet and zip limits (stories: platform)", "`PlainDataReader` (platform) for the spreadsheet; `PictureZipReader` (new, point P-3) for the zip", "No platform class exists for archives"),
    ("Outbox and worker (stories)", "Queue, message envelope and job status of LLD-EPIC-PLT-02, with handlers `QuestionImportCheckHandler` and `QuestionImportLoadHandler`", "PLT-02 owns the queue; this epic registers two handlers"),
    ("QuestionBankPage, QuestionEditorPage, ImportPage (frontend features/admin-content)", "Same page names in `features/content`", "Feature name follows the FRD module (F17)"),
    ("Question, option and review records", "`question`, `question_version`, `question_option`, `review_step`, `question_import`, `missing_question` tables", "Options are rows of their own so that the options of every version are kept (T5)"),
]

ARCH = """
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
"""

ARCH_NOTE = ("An arrow means \"calls\". The platform guards, pipe, filter and interceptors are applied globally (LLD-EPIC-PLT-01) and `TenantOpenGuard` refuses a suspended tenant before any controller (LLD-EPIC-PLT-02); neither is shown again. "
             "`PublishedQuestionReader` has no caller inside content: the assessment library calls it through its own adapter (point P-4).")

STATE = ["""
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
""", """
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
"""]

FRONT = ("Only the `content` feature is touched. `frontend/src/features/content/` gets `components/` (`QuestionBankPage`, `QuestionCountTiles`, `QuestionFilterBar`, `QuestionTable`, `ArchiveQuestionDialog`, `QuestionEditorRoute`, `QuestionEditorPage`, `QuestionTextCard`, `AnswerOptionsCard`, `ImportPage`, `ImportFileStep`, `ImportReportStep`, `RepeatChoiceCard`, `ImportLoadStep`), `hooks/`, `services/`, `schemas/`, `types/` and the `index.ts` door (F6, F7). "
         "`PictureField`, `useFileUpload`, `FileUploadService`, `useIdempotentAction` come from EPIC-CNT-01; the shared console set (`ConsoleShell`, `ConfirmDialog`, `StateMessage`, `Pill`) is cited. Pages in `src/app/(console)/content/questions/` are thin wrappers (F1); addresses are written once in `src/constants/addressMap.ts` (F18): `/content/questions`, `/content/questions/new`, `/content/questions/[questionId]`, `/content/import`. Question text is data, not interface text.")

TABLES = [
    ("question", "libs/content", "id, tenant_id, number, status (draft, inReview, published, archived), current_version, published_version, approver_id, source (typed, imported), created_at", "Unique on tenant and number; archived keeps every version", "30-03, 30-08"),
    ("question_version", "libs/content", "id, tenant_id, question_id, version, text_en, text_hi, topic, vehicle_type, picture_file_id, reason_en, reason_hi, reading_note, correct_option, saved_by, saved_at", "Append only (T5); correct_option is 1 to 3", "30-04, 30-05"),
    ("question_option", "libs/content", "id, tenant_id, question_version_id, position, text_en, text_hi", "Three options per version; unique on version and position", "30-04"),
    ("review_step", "libs/content", "id, tenant_id, question_id, step (sent, returned, approved, published, archived), actor_id, at", "Append only; the late mark reads it (48 hours in review)", "29-06, 30-02"),
    ("question_import", "libs/content", "id, tenant_id, spreadsheet_file_id, zip_file_id, state (received, checking, checked, loading, loaded, failed), report, counts, repeat_choice, created_by", "One row per import; state changes by `JobStatusService`", "40-02, 40-09"),
    ("missing_question", "libs/content", "id, tenant_id, number, import_id", "A number kept free by the file so the numbers stay as sent (story 5)", "40-08"),
    ("stored_file / audit_entry", "libs/infrastructure, libs/audit (PLT-01)", "see LLD-EPIC-PLT-01 section 5", "Files read through `FileStore`; every step written by `AuditWriter.record`", "30-06, 30-09"),
]

RW = [
    ("001", "question, question_version, question_option, review_step", "none"),
    ("002", "question, question_version, question_option, stored_file", "question, question_version, question_option, audit_entry"),
    ("003", "question, question_version, review_step", "question, review_step, audit_entry"),
    ("004", "question_import, stored_file", "question_import, audit_entry"),
    ("005", "question_import", "question, question_version, question_option, missing_question, question_import, audit_entry"),
    ("006, 007, 008", "none (screens use the contracts only)", "none"),
]

BUILT_BY = {
    "API-CNT-12": "QuestionController.list > QuestionFilterQuery.list", "API-CNT-13": "QuestionWriteController.create > QuestionService.create",
    "API-CNT-14": "QuestionWriteController.open > QuestionService.open", "API-CNT-15": "QuestionWriteController.save > QuestionService.save",
    "API-CNT-16": "QuestionStatusController.publish > QuestionLifecycleService.publish", "API-CNT-17": "QuestionStatusController.archive > QuestionLifecycleService.archive",
    "API-CNT-30": "QuestionImportController.startCheck > QuestionImportService.startCheck", "API-CNT-31": "QuestionImportController.report > QuestionImportService.report",
    "API-CNT-32": "QuestionImportLoadController.load > QuestionImportLoader.load", "API-CNT-33": "QuestionImportController.template > ImportTemplateService.build",
}
CONTRACT_NOTES = [
    "Used from EPIC-CNT-01: API-FIL-01 to 03 (the spreadsheet, the picture zip and the question picture are files uploaded and checked there). Contract tables are not repeated.",
    "Used from other epics: the staff session and role (EPIC-STF-01), the tenant status (`TenantOpenGuard`, LLD-EPIC-PLT-02), the job status and queue (LLD-EPIC-PLT-02).",
    "{blue}HF CNT-30 draws four answer options; the contract and the criteria say the correct option is 1 to 3 (three options). Built for three; point P-1 asks the owner.{/blue}",
]

NA = {
    "A02": ("Protection of sensitive data and secrets", "Not applicable: questions, options and imports hold no personal data, password or key; encryption and the key service are platform settings (LLD-EPIC-PLT-01)"),
    "A05": ("Secure configuration", "Not applicable: this epic adds no setting of its own; file kinds, sizes and the zip limits are read from the storage settings of EPIC-CNT-01 (`StorageConfig`)"),
    "A06": ("Libraries and their versions", "Not applicable: no library of its own is added; the spreadsheet reader is the platform `PlainDataReader`; dependency audit is a build gate of LLD-EPIC-PLT-01"),
    "A07": ("Sign-in, session, passwords", "Not applicable: no sign-in, session or password code; the epic receives the signed-in staff session (EPIC-STF-01)"),
    "A10": ("Calls to other addresses made on a user's behalf", "Not applicable: no operation fetches an address given by a user; the spreadsheet and the zip come from the file store by file id"),
}

SEC_NOTE = "Every criterion is built by a platform class (`Reuse`) and applied in a class of this epic; one control is new (the zip reader, point P-3). The `@owasp` tags go into the pseudo-code of the class named in the row (pass 2)."

CTRL = {
    "29-01": ("Callers who are not Content Owner or Tenant Administrator are refused on every question operation; refusal logged", "QuestionController.list", "Reuse RouteGuard.canActivate with RequirePermission.forRoute (LLD-EPIC-PLT-01)"),
    "29-02": ("A question id of another tenant returns and changes nothing", "QuestionRepository.listPage", "Reuse BaseModel.forTenant, TenancyProbe.crossTenantRead (LLD-EPIC-PLT-01)"),
    "29-03": ("A sort or filter name not on the list is refused; search words are plain text", "QuestionListPolicy.assertSort", "Reuse SortFilterWhitelist.assertSort, SearchTerm.toLikePattern (LLD-EPIC-PLT-01)"),
    "29-04": ("Question text with markup or script is shown as text in the list and the quiz", "QuestionTransformer.toListItem", "Reuse ResponseMapper.map, OutputEncoder.render (LLD-EPIC-PLT-01)"),
    "29-05": ("A status step that is not allowed (archive of archived, publish of archived) is refused", "QuestionTransitions.table", "Reuse StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01)"),
    "29-06": ("Archive, publish and retire write an audit entry that cannot be changed afterwards", "QuestionLifecycleService.archive", "Reuse AuditWriter.record (LLD-EPIC-PLT-01)"),
    "29-07": ("A list request over the page size or the rate limit is limited with the standard error", "QuestionListPolicy.assertPage", "Reuse RequestLimitsPolicy.assertWithin, RateLimitGuard.canActivate (LLD-EPIC-PLT-01)"),
    "30-01": ("Open, save, publish and archive are refused for a caller without the content role; refusal logged", "QuestionWriteController.create", "Reuse RouteGuard.canActivate with RequirePermission.forRoute (LLD-EPIC-PLT-01)"),
    "30-02": ("Approval by a person who is not the named approver is refused and logged", "ReviewStepRecorder.assertNamedApprover", "Reuse HolderPolicy.assertHolder, AuditWriter.recordRefusal (LLD-EPIC-PLT-01)"),
    "30-03": ("A question of another tenant is never opened or saved", "QuestionRepository.findForTenant", "Reuse BaseModel.forTenant (LLD-EPIC-PLT-01)"),
    "30-04": ("A wrong type, too long or out of range field (correct option outside 1 to 3, vehicle type not on the list) is refused naming the field", "QuestionOptionRules.assertOptions", "Reuse StrictValidationPipe.transform (LLD-EPIC-PLT-01)"),
    "30-05": ("Question and option text with script or markup shows as text in the editor and the quiz", "QuestionTransformer.toDetail", "Reuse ResponseMapper.map, OutputEncoder.render (LLD-EPIC-PLT-01)"),
    "30-06": ("A picture with the wrong type by content, too large, unsafe name or damaged is refused", "QuestionService.save", "Reuse FileChecker.check (LLD-EPIC-PLT-01) through StoredFileLinkChecker.assertOwnedAccepted (LLD-EPIC-CNT-01)"),
    "30-07": ("A publish or save sent twice has no second effect; a step not allowed is refused", "QuestionStatusController.publish", "Reuse IdempotencyInterceptor.intercept, StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01)"),
    "30-08": ("A save of question, version and audit entry is all-or-nothing", "QuestionService.save", "Reuse TransactionHelper.run (LLD-EPIC-PLT-01)"),
    "30-09": ("Create, save, send for review, approve, publish, retire and archive write an audit entry with the question number", "QuestionLifecycleService.publish", "Reuse AuditWriter.record (LLD-EPIC-PLT-01)"),
    "40-01": ("Start, read, load and template are refused for a caller without the content role; refusal logged", "QuestionImportController.startCheck", "Reuse RouteGuard.canActivate with RequirePermission.forRoute (LLD-EPIC-PLT-01)"),
    "40-02": ("An import of another tenant is never read or loaded", "QuestionImportRepository.findForTenant", "Reuse BaseModel.forTenant (LLD-EPIC-PLT-01)"),
    "40-03": ("A file that is not a spreadsheet by content, too large, unsafe name or damaged is refused and nothing is saved", "QuestionImportService.startCheck", "Reuse FileChecker.check (LLD-EPIC-PLT-01) through StoredFileLinkChecker.assertOwnedAccepted (LLD-EPIC-CNT-01)"),
    "40-04": ("A cell that starts with a formula sign or holds script is kept as plain text; nothing runs when exported or shown", "ImportRowReader.rows", "Reuse PlainDataReader.parse, OutputEncoder.render (LLD-EPIC-PLT-01)"),
    "40-05": ("A zip entry with a path outside the intake area, too many or too large files and nested zips are refused", "PictureZipReader.assertSafe", "New: no platform class reads archives (point P-3); limits come from storage settings of EPIC-CNT-01"),
    "40-06": ("The stored spreadsheet and pictures are checked against their checksum when read again; a changed file is refused", "QuestionImportChecker.check", "Reuse ChecksumGuard.verify, FileStore.get (LLD-EPIC-PLT-01)"),
    "40-07": ("A check or load sent twice has no second effect", "QuestionImportLoadController.load", "Reuse IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01)"),
    "40-08": ("When one write of a load fails, every earlier write of that load is undone", "QuestionImportLoader.load", "Reuse TransactionHelper.run (LLD-EPIC-PLT-01)"),
    "40-09": ("An import started, loaded or refused writes an audit entry with who, when, file name, counts and result", "QuestionImportLoader.finish", "Reuse AuditWriter.record (LLD-EPIC-PLT-01)"),
    "40-10": ("A file over the limit or many files sent quickly are limited with the standard error", "QuestionImportService.startCheck", "Reuse RequestLimitsPolicy.assertWithin, RateLimitGuard.canActivate (LLD-EPIC-PLT-01)"),
    "X-01": ("A suspended or offboarded tenant's staff are refused on every question and import operation", "QuestionCrossCheckScenarios.register", "Reuse TenantOpenGuard.canActivate (LLD-EPIC-PLT-02) and ContentCrossCheck.forEachOwnerOperation (LLD-EPIC-CNT-01)"),
    "X-02": ("A past audit entry of a question that is changed or removed is detected", "QuestionService.open", "Reuse AuditChainVerifier.verifyOnRead (LLD-EPIC-PLT-01)"),
}

NEEDS = [
    ("Staff session, role and permissions (`content.manage`, `content.publish`)", "Confirmed, EPIC-STF-01 (LLD written)", "Every controller", "`RouteGuard` with the role catalogue", "`InMemoryRolePermissionReader` seeded in tests"),
    ("Suspended or offboarded tenant refused", "Confirmed, `TenantOpenGuard` of LLD-EPIC-PLT-02", "Every route", "Global guard; nothing written here", "Test sets the tenant state"),
    ("Queue, job status and handler registration", "Confirmed, LLD-EPIC-PLT-02 (`QueuePort`, `JobStatusService`, `JobConsumer`)", "Slices 4 and 5", "Same classes", "`InMemoryQueue` of PLT-02"),
    ("File upload, check and address", "Confirmed, EPIC-CNT-01 (API-FIL-01 to 03)", "Slices 2, 4, 7, 8", "`ContentFileService`, `StoredFileLinkChecker`, `FileUploadService`", "Local file store"),
    ("Tenant setting Hindi required before publish", "TBD-Future, TBD-CNT02-01", "Slices 2, 3", "`ContentSettingsReaderPort` of EPIC-CNT-01", "`DefaultContentSettingsReader` (Hindi required: yes)"),
    ("Restore of an archived question", "TBD-Future, TBD-CNT02-02 (no operation in the contract)", "Slice 6", "Status step Archived to Draft behind `QuestionTransitions` (table row switched off)", "Button hidden; transition table has the row disabled"),
    ("Hindi-missing filter and review queue screen", "TBD-Future, TBD-CNT02-03", "Slice 1", "Filter name `language=hindiMissing` of API-CNT-12 (suggested)", "Filter is on the allowed list; the review queue screen does not exist"),
    ("Picture and zip intake with a one-file operation", "TBD-Future, TBD-CNT02-04", "Slice 4", "`zipFileId` next to `fileId` in API-CNT-30 (suggested)", "Zip is optional; the check runs without it"),
    ("List of vehicle types", "TBD-Future, EPIC-CNT-03 (`VehicleModelService`)", "Slice 2: `QuestionOptionRules`", "Port `VehicleTypeListPort`", "`DefaultVehicleTypeList` (a fixed list in tests)"),
    ("Spreadsheet reader and file store", "Confirmed, LLD-EPIC-PLT-01 (`PlainDataReader`, `FileStore`)", "Slice 4", "Same classes", "-"),
]

NEEDED_BY = ("EPIC-CUS-06 (assessment) needs `PublishedQuestionReader` (count, drawable, byVersions, keysFor) to bind its `QuestionReaderPort` and `AwarenessQuestionReaderPort`; the adapter sits in the assessment library (point P-4). EPIC-TEN-01 reads question counts through `QuestionReadinessSource`. The starting-content load of EPIC-CNT-01 calls `QuestionTemplatePartLoader` for the question part. EPIC-PLT-02 reads `PublishedContentCounter.missingByLanguage`, which includes `QuestionLanguageCountSource`.")

RISKS = [
    ("A spreadsheet with thousands of rows and pictures", "Slow check; memory", "Check and load are jobs; rows are read in batches of 200; the file size limit is in `StorageConfig`"),
    ("The right option leaks to the customer side", "The quiz can be gamed", "`PublishedQuestionReader.keysFor` is the only reader of `correct_option`; list and detail responses of the customer side never include it (checked by a test)"),
    ("A zip bomb or a path out of the intake area", "Disk fill or file overwrite", "`PictureZipReader` refuses before it writes; limits from settings; point P-3"),
    ("HF shows four options, the contract three", "Rework of the editor", "Decision requested (P-1); the option count is one setting in `QuestionOptionRules`"),
    ("Question numbers set by the file clash with typed ones", "Duplicate numbers", "Unique on tenant and number; the report shows the clash before the load"),
]

BUILD = [
    ("1", "Models, migrations and repositories of question, version, option, review step", "1, 2, 3", "EPIC-CNT-01 steps 1 to 3 (`ContentVersionService`, `BaseModel`)"),
    ("2", "Option rules, number service, vehicle-type port, transitions, question list policy", "1, 2, 3", "step 1"),
    ("3", "Filter query, question service, question controllers and transformer", "1, 2", "steps 1 and 2"),
    ("4", "Review step recorder, lifecycle service, status controller, published question reader, language count source", "3", "step 3; `PublishPolicy` of CNT-01"),
    ("5", "Import repository, row reader, zip reader, report builder, template service, check service, check handler, controller", "4", "EPIC-CNT-01 file operations; PLT-02 queue"),
    ("6", "Repeat-choice policy, missing-question writer, loader, load handler, load controller, template part loader", "5", "step 5"),
    ("7", "Front-end screens CNT-29, CNT-30, CNT-40 (phase 2)", "6, 7, 8", "steps 3 to 6; `PictureField` and `useFileUpload` of CNT-01"),
]

N_E2E = "3 (question journey from add to publish, import check and load, archive and filter)"
WF = "WF-29, WF-30 and WF-40 steps (question bank, question editor, import); the customer quiz reads published questions from EPIC-CUS-06"

POINTS = [
    ("P-1", "HF CNT-30 draws four answer options; contract and criteria say the correct option is 1 to 3", "Built for three options in one setting of `QuestionOptionRules`; the owner confirms whether the screen or the contract is right"),
    ("P-2", "The stories name `features/admin-content`; the structure has `features/content`", "Use `features/content` (F17)"),
    ("P-3", "No platform class reads zip archives safely (entry count, size, nesting, path)", "{blue}Suggested: add an `ArchiveReader` to the platform register; until then `PictureZipReader` is written here{/blue}"),
    ("P-4", "EPIC-CUS-06 says the question bank epic implements `QuestionReaderPort`, which is defined in `libs/assessment`; rule B3 forbids content importing assessment", "Content gives `PublishedQuestionReader`; the adapter that implements the port sits in the assessment library or an app. The assessment owner confirms"),
    ("P-5", "Restore of an archived question has no operation (TBD-CNT02-02) though CNT-29 shows it", "Transition row Archived to Draft is in the table but switched off; the button is hidden"),
    ("P-6", "How the approver is named is not in the contract (30-02 says 'the named approver')", "{blue}Suggested: `approverId` in API-CNT-15 when the status becomes inReview; only that person may publish{/blue}"),
    ("P-7", "Error or warning for each finding of the import check is an open point of the story", "{blue}Suggested: error for a wrong answer, empty option or duplicate number; warning for a missing Hindi text or missing picture{/blue}"),
    ("P-8", "`ContentReadinessPort` (EPIC-TEN-01) needs counts of lessons, questions, answers and videos", "Each content epic gives one source; this epic gives `QuestionReadinessSource`; the class that merges them is named by the TEN-01 owner"),
    ("P-9", "A loaded question needs a recorded review before publishing (story 3 algorithm)", "Built: `ReviewStepRecorder.assertReviewed` refuses publish of an imported question with no `sent` and `approved` step"),
]


def slices(E):
    E.sl(1, "Question bank list: counts, combined filters, late reviews", "BE", [
        R(C + "models/question.model.ts", "QuestionModel", "tableName, relationMappings", "29-02"),
        R(C + "models/question-version.model.ts", "QuestionVersionModel", "tableName, relationMappings", "30-04"),
        R(C + "models/question-option.model.ts", "QuestionOptionModel", "tableName, relationMappings", "30-04"),
        R(C + "repositories/question/{contract,database,index}.ts", "QuestionRepository", "listPage, countByFilter, findForTenant, insert, update, setStatus, nextNumber", "29-02, 30-03", use="Not called by another epic; use PublishedQuestionReader."),
        R(C + "repositories/question-version/{contract,database,index}.ts", "QuestionVersionRepository", "insert, listFor, find, markPublished, countMissingHindi", "30-04"),
        R(C + "repositories/question-option/{contract,database,index}.ts", "QuestionOptionRepository", "insertAll, listFor", "30-04"),
        R(C + "repositories/topic/{contract,database,index}.ts", "TopicRepository", "listForTenant"),
        R(C + "services/question-filter.query.ts", "QuestionFilterQuery", "list, tiles", "29-03", use="Not called by another epic."),
        R(C + "policies/question-list.policy.ts", "QuestionListPolicy", "assertSort, assertFilter, assertPage", "29-03, 29-07"),
        R(A + "controllers/content/question.controller.ts", "QuestionController", "list", "29-01"),
        R(A + "dtos/content/list-questions-query.dto.ts", "ListQuestionsQueryDto", "(limit, cursor, search, status, topic, picture, vehicleType, language, sort)", "29-03, 29-07"),
        R(A + "transformer/question.transformer.ts", "QuestionTransformer", "toListItem, toDetail, toTiles", "29-04, 30-05"),
        R("backend/migrations/YYYYMMDDHHmm_create_question.ts", "CreateQuestionMigration", "up, down", "29-02"),
        R("backend/migrations/YYYYMMDDHHmm_create_question_version.ts", "CreateQuestionVersionMigration", "up, down", "30-04"),
        R("backend/migrations/YYYYMMDDHHmm_create_question_option.ts", "CreateQuestionOptionMigration", "up, down", "30-04"),
    ], [
        ("QuestionController.list", "1 Route carries `RequirePermission.forRoute('content.manage')`; `RouteGuard.canActivate` refuses any other role and logs the refusal (**role check**); `TenantOpenGuard` has refused a suspended tenant. 2 `RateLimitGuard` limits requests. 3 QuestionListPolicy checks the query. 4 QuestionFilterQuery.list. 5 Answer with QuestionTransformer.toListItem.", "RouteGuard.canActivate, RateLimitGuard.canActivate, QuestionListPolicy.assertPage, QuestionFilterQuery.list, ResponseMapper.map"),
        ("QuestionListPolicy.assertSort / assertFilter", "SortFilterWhitelist checks the names: sort number, status, updatedAt; filter status, topic, picture, vehicleType, language, late (**list of allowed names**). RequestLimitsPolicy.assertWithin refuses a page size over 100 (**limit**). {blue}The filter `language=hindiMissing` is on the list (TBD-CNT02-03).{/blue}", "SortFilterWhitelist.assertSort, SortFilterWhitelist.assertFilter, RequestLimitsPolicy.assertWithin"),
        ("QuestionFilterQuery.list", "1 SearchTerm.toLikePattern for the search words (**plain text**). 2 QuestionRepository.listPage builds one query with bound values and the tenant condition (**no built query**). 3 QuestionFilterQuery.tiles counts the totals (all, published, drafts, in review, archived, missing Hindi, late) from the same filter base. 4 A question in review for more than 48 hours (from the review_step time, slice 3) is marked late. 5 Return one page and the cursor.", "SearchTerm.toLikePattern, QuestionRepository.listPage, QuestionRepository.countByFilter"),
        ("QuestionRepository.listPage", "Every query starts from BaseModel.forTenant and the row-level security of the session (**no data of another tenant**).", "BaseModel.forTenant"),
    ])
    E.sl(2, "Question: add, open and save with options, correct answer and picture", "BE", [
        R(C + "services/question.service.ts", "QuestionService", "create, open, save", "30-06, 30-08, X-02"),
        R(C + "policies/question-option-rules.policy.ts", "QuestionOptionRules", "assertOptions, assertCorrect, assertVehicleType", "30-04", use="Not called by another epic."),
        R(C + "services/question-number.service.ts", "QuestionNumberService", "assignNext, assertFree"),
        R(C + "ports/vehicle-type-list.port.ts", "VehicleTypeListPort", "allowed", "", "BE", "Implemented over `VehicleModelService` of EPIC-CNT-03 (to come); only `QuestionOptionRules` calls it."),
        R(C + "ports/vehicle-type-list.fakes.ts", "DefaultVehicleTypeList", "allowed"),
        R(C + "errors/duplicate-question-number.exception.ts", "DuplicateQuestionNumberException", "(409)"),
        R(C + "errors/answer-out-of-range.exception.ts", "AnswerOutOfRangeException", "(422, names the field)"),
        R(C + "errors/duplicate-option.exception.ts", "DuplicateOptionException", "(422, names the language)"),
        R(A + "controllers/content/question-write.controller.ts", "QuestionWriteController", "create, open, save", "30-01"),
        R(A + "dtos/content/create-question.dto.ts", "CreateQuestionDto", "(text, options, correctOption, topic, vehicleType, picture, reason, note)", "30-04"),
        R(A + "dtos/content/update-question.dto.ts", "UpdateQuestionDto", "(baseVersion, fields, status, approverId)", "30-04"),
    ], [
        ("QuestionWriteController.create / save", "1 Role check (**role check**). 2 StrictValidationPipe refuses a text too long, an option out of 1 to 3 for the correct one, a vehicle type not on the list (**field named in the answer**). 3 Idempotency-Key required. 4 Errors go to StandardErrorFilter (**no stack, path or library name**).", "RouteGuard.canActivate, StrictValidationPipe.transform, IdempotencyInterceptor.intercept, StandardErrorFilter.catch"),
        ("QuestionService.create", "1 QuestionOptionRules.assertOptions: no option empty, no two options equal in one language, the correct option 1 to 3. 2 QuestionNumberService.assignNext (or assertFree for a number the owner types). 3 StoredFileLinkChecker.assertOwnedAccepted for the picture (CNT-01). 4 In TransactionHelper.run: QuestionRepository.insert (Draft), QuestionVersionRepository.insert, QuestionOptionRepository.insertAll, AuditWriter.record.", "QuestionOptionRules.assertOptions, QuestionNumberService.assignNext, StoredFileLinkChecker.assertOwnedAccepted, TransactionHelper.run, AuditWriter.record"),
        ("QuestionService.save", "1 QuestionRepository.findForTenant (**tenant filter**). 2 ContentVersionService.assertBase refuses an older base version (409). 3 Same option rules as create. 4 When the status goes to inReview, ReviewStepRecorder.send (slice 3); when it goes to published, QuestionLifecycleService. 5 In one TransactionHelper.run write the question, a new version with its options and the audit entry (**all or nothing**). A save of a Published question writes a new Draft version and leaves the published one in place.", "QuestionRepository.findForTenant, ContentVersionService.assertBase, QuestionOptionRules.assertOptions, StoredFileLinkChecker.assertOwnedAccepted, TransactionHelper.run, AuditWriter.record"),
        ("QuestionService.open", "1 Find the question of the tenant (ContentNotFoundException for another tenant's id). 2 Read the current version, its options, the version list and the review steps. 3 AuditChainVerifier.verifyOnRead checks the history of the question (**a changed past entry is detected**). 4 The editor answer includes the correct option; the customer side never does.", "QuestionRepository.findForTenant, QuestionVersionRepository.listFor, AuditChainVerifier.verifyOnRead"),
        ("QuestionOptionRules.assertVehicleType", "VehicleTypeListPort.allowed(tenant) gives the list of vehicle types; any other value is refused. {blue}Option count is one setting (three), point P-1.{/blue}", "VehicleTypeListPort.allowed"),
    ], diagram="""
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
""", cites=[("ContentVersionService, StoredFileLinkChecker, HindiRulePolicy", "LLD-EPIC-CNT-01", "Version check, picture link check and the Hindi rule", 2), ("TransactionHelper, AuditWriter, StrictValidationPipe", "LLD-EPIC-PLT-01", "As named in the steps", 2)])
    E.sl(3, "Question: send for review, publish and archive with the named approver", "BE", [
        R(C + "services/question-lifecycle.service.ts", "QuestionLifecycleService", "publish, archive", "29-06, 30-09"),
        R(C + "policies/question-transitions.policy.ts", "QuestionTransitions", "table", "29-05", use="Table of allowed steps for questions; the restore row is switched off (TBD-CNT02-02)."),
        R(C + "services/review-step-recorder.service.ts", "ReviewStepRecorder", "send, record, assertNamedApprover, assertReviewed, lateSince", "30-02"),
        R(C + "models/review-step.model.ts", "ReviewStepModel", "tableName", "29-06"),
        R(C + "repositories/review-step/{contract,database,index}.ts", "ReviewStepRepository", "insert, listFor, latestFor, sentBefore", "29-06"),
        R(C + "services/published-question-reader.service.ts", "PublishedQuestionReader", "count, drawable, byVersions, keysFor", "", "BE", "The assessment library binds its `QuestionReaderPort` and `AwarenessQuestionReaderPort` to this class in its own adapter (LLD-EPIC-CUS-06); only the scoring service reads `keysFor` (the right option)."),
        R(C + "services/question-language-count.service.ts", "QuestionLanguageCountSource", "countMissing", "", "BE", "Registered with `PublishedContentCounter` (CNT-01): published questions with no Hindi text."),
        R(C + "services/question-readiness.service.ts", "QuestionReadinessSource", "countPublished", "", "BE", "EPIC-TEN-01 readiness reads counts through it (point P-8)."),
        R(C + "errors/not-named-approver.exception.ts", "NotNamedApproverException", "(403)"),
        R(C + "errors/review-missing.exception.ts", "ReviewMissingException", "(422)"),
        R(A + "controllers/content/question-status.controller.ts", "QuestionStatusController", "publish, archive", "30-07"),
        R(A + "dtos/content/publish-question.dto.ts", "PublishQuestionDto", "(baseVersion)"),
        R("backend/migrations/YYYYMMDDHHmm_create_review_step.ts", "CreateReviewStepMigration", "up, down", "29-06"),
    ], [
        ("QuestionStatusController.publish / archive", "1 Role check (**role check**). 2 IdempotencyInterceptor (**a repeat has no second effect**). 3 Call QuestionLifecycleService.", "RequirePermission.forRoute, IdempotencyInterceptor.intercept, QuestionLifecycleService.publish"),
        ("QuestionLifecycleService.publish", "1 Read the question (QuestionRepository.findForTenant). 2 PublishPolicy.assertMayPublish (CNT-01). 3 ReviewStepRecorder.assertNamedApprover (**only the named approver**). 4 StatusTransitionPolicy.assertAllowed(QuestionTransitions.table). 5 HindiRulePolicy.assertReadyToPublish; for an imported question ReviewStepRecorder.assertReviewed (point P-9). 6 In TransactionHelper.run: set Published, QuestionVersionRepository.markPublished, ReviewStepRecorder.record, AuditWriter.record.", "PublishPolicy.assertMayPublish, ReviewStepRecorder.assertNamedApprover, StatusTransitionPolicy.assertAllowed, HindiRulePolicy.assertReadyToPublish, TransactionHelper.run, AuditWriter.record"),
        ("QuestionLifecycleService.archive", "StatusTransitionPolicy.assertAllowed (archive of an archived question is refused); set Archived, keep every version, write the review step and the audit entry in one transaction. Restore: {blue}no operation (TBD-CNT02-02){/blue}.", "StatusTransitionPolicy.assertAllowed, TransactionHelper.run, AuditWriter.record"),
        ("ReviewStepRecorder.assertNamedApprover", "Compare the caller with `approver_id` of the question using HolderPolicy.assertHolder; on refusal AuditWriter.recordRefusal and AccessDeniedException.", "HolderPolicy.assertHolder, AuditWriter.recordRefusal, AccessDeniedException"),
        ("ReviewStepRecorder.lateSince", "Read the time of the last `sent` step; QuestionFilterQuery marks late when it is older than 48 hours (set in `StorageConfig`-style setting, not in code).", "ReviewStepRepository.sentBefore"),
        ("PublishedQuestionReader.drawable", "Return the ids of published questions of the tenant for the allowed vehicle types (never the right option); `keysFor(versions)` returns the right option of each version for the scoring service only; `byVersions` returns text and options without the key; `count` counts the drawable ones.", "QuestionRepository.listPage, QuestionVersionRepository.find, TenantContext.requireTenant"),
    ], cites=[("PublishPolicy, HindiRulePolicy, PublishedContentCounter", "LLD-EPIC-CNT-01", "Publish right, Hindi rule, language counter", 3), ("AuditChainVerifier, HolderPolicy, StatusTransitionPolicy", "LLD-EPIC-PLT-01", "As named in the steps", 3), ("QuestionReaderPort (interface)", "LLD-EPIC-CUS-06 (to come)", "Implemented in the assessment library over PublishedQuestionReader", 3)])
    E.sl(4, "Import: template download and check of a spreadsheet and an optional zip", "BE", [
        R(C + "services/question-import.service.ts", "QuestionImportService", "startCheck, report", "40-03, 40-10"),
        R(C + "services/question-import-checker.service.ts", "QuestionImportChecker", "check", "40-06"),
        R(C + "services/import-row-reader.service.ts", "ImportRowReader", "rows", "40-04"),
        R(C + "services/picture-zip-reader.service.ts", "PictureZipReader", "open, assertSafe, readEntry", "40-05"),
        R(C + "services/import-report.builder.ts", "ImportReportBuilder", "add, build"),
        R(C + "services/import-template.service.ts", "ImportTemplateService", "build, columns"),
        R(C + "models/question-import.model.ts", "QuestionImportModel", "tableName", "40-02"),
        R(C + "repositories/question-import/{contract,database,index}.ts", "QuestionImportRepository", "insert, findForTenant, save, setState", "40-02"),
        R(W + "processors/question-import-check.handler.ts", "QuestionImportCheckHandler", "handle"),
        R(A + "controllers/content/question-import.controller.ts", "QuestionImportController", "startCheck, report, template", "40-01"),
        R(A + "dtos/content/start-import.dto.ts", "StartImportDto", "(fileId, zipFileId)", "40-03"),
        R(A + "transformer/import-report.transformer.ts", "ImportReportTransformer", "toReport"),
        R("backend/migrations/YYYYMMDDHHmm_create_question_import.ts", "CreateQuestionImportMigration", "up, down", "40-02"),
    ], [
        ("QuestionImportController.startCheck", "1 Role check (**role check**; the same for report and template). 2 RateLimitGuard and RequestLimitsPolicy (**limit**). 3 QuestionImportService.startCheck. 4 Answer 202 with the import id.", "RouteGuard.canActivate, RateLimitGuard.canActivate, QuestionImportService.startCheck"),
        ("QuestionImportService.startCheck", "1 StoredFileLinkChecker.assertOwnedAccepted for the spreadsheet (purpose spreadsheet) and the optional zip (purpose picture zip): a file of another tenant gives ContentNotFoundException; type, size and damage were checked by `ContentFileService.completeUpload` (**refused before anything is saved**). 2 RequestLimitsPolicy.assertWithin on the file size. 3 QuestionImportRepository.insert (Received). 4 In TransactionHelper.run: AuditWriter.record the start and QueuePort send of a MessageEnvelope.wrap message `question-import.check`; JobStatusService.start. 5 A second send with the same Idempotency-Key returns the first import.", "StoredFileLinkChecker.assertOwnedAccepted, RequestLimitsPolicy.assertWithin, QuestionImportRepository.insert, TransactionHelper.run, AuditWriter.record, QueuePort.send, JobStatusService.start"),
        ("QuestionImportCheckHandler.handle", "Registered with JobConsumer by message type `question-import.check`; MessageDedupe.claim drops a repeat; set state Checking; call QuestionImportChecker.check inside TenantContext.run(tenant of the message); on an unreadable file set Failed with the reason.", "MessageDedupe.claim, TenantContext.run, QuestionImportChecker.check, QuestionImportRepository.setState"),
        ("QuestionImportChecker.check", "1 FileStore.get for the spreadsheet and the zip; ChecksumGuard.verify refuses a changed file (**checksum**). 2 PictureZipReader.open and assertSafe when a zip exists. 3 ImportRowReader.rows reads each row with every cell as text. 4 For each row: QuestionOptionRules.assertOptions, number free (QuestionNumberService.assertFree) and a picture name found in the zip; each finding goes to ImportReportBuilder.add as error or warning ({blue}point P-7{/blue}). 5 Save the report and set Checked (no error) or Failed (any error).", "FileStore.get, ChecksumGuard.verify, PictureZipReader.assertSafe, ImportRowReader.rows, QuestionOptionRules.assertOptions, ImportReportBuilder.add"),
        ("ImportRowReader.rows", "PlainDataReader.parse reads the spreadsheet; a cell that starts with `=`, `+`, `-`, `@` is kept as plain text, never evaluated; rows are read in batches of 200.", "PlainDataReader.parse"),
        ("PictureZipReader.assertSafe", "{blue}New class (point P-3).{/blue} Before reading any entry: refuse a path with `..` or an absolute path (outside the intake area), more entries than the limit, an entry larger than the limit or a total above the limit, and any entry that is itself a zip. Limits come from `StorageConfig` (CNT-01). Nothing is written to disk by the reader.", "none"),
        ("ImportTemplateService.build", "Build the template with the column titles, a sample row and the notes, as a spreadsheet file kept as a plain stored file; served through API-CNT-33 with `Cache-Control: no-store`.", "FileStore.get"),
    ], diagram="""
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
""", cites=[("StoredFileLinkChecker, ContentFileService", "LLD-EPIC-CNT-01", "File link check; the upload itself is API-FIL-01 to 03", 4), ("QueuePort, MessageEnvelope, MessageDedupe, JobStatusService, JobConsumer", "LLD-EPIC-PLT-02", "Slow check as a job", 4), ("PlainDataReader, FileStore, ChecksumGuard", "LLD-EPIC-PLT-01", "Read the file safely", 4)])
    E.sl(5, "Import: load a checked file as drafts, all or nothing", "BE", [
        R(C + "services/question-import-loader.service.ts", "QuestionImportLoader", "load, writeAll, finish", "40-08, 40-09"),
        R(C + "policies/repeat-choice.policy.ts", "RepeatChoicePolicy", "apply"),
        R(C + "services/missing-question.writer.ts", "MissingQuestionWriter", "write"),
        R(C + "models/missing-question.model.ts", "MissingQuestionModel", "tableName"),
        R(C + "repositories/missing-question/{contract,database,index}.ts", "MissingQuestionRepository", "insertAll, listFor"),
        R(C + "services/question-template-part-loader.service.ts", "QuestionTemplatePartLoader", "part, load", "", "BE", "Registered with `ContentImportLoader` (CNT-01); the starting-content load of a tenant writes its questions through it."),
        R(W + "processors/question-import-load.handler.ts", "QuestionImportLoadHandler", "handle"),
        R(A + "controllers/content/question-import-load.controller.ts", "QuestionImportLoadController", "load", "40-07"),
        R(A + "dtos/content/load-import.dto.ts", "LoadImportDto", "(repeatChoice)"),
        R("backend/migrations/YYYYMMDDHHmm_create_missing_question.ts", "CreateMissingQuestionMigration", "up, down"),
        R("backend/tests/api/question-cross-check.spec.ts", "QuestionCrossCheckScenarios", "register", "X-01"),
    ], [
        ("QuestionImportLoadController.load", "1 Role check (**role check**). 2 IdempotencyInterceptor (**a load sent twice has no second effect**). 3 QuestionImportLoader.load starts the job and answers 202.", "RouteGuard.canActivate, IdempotencyInterceptor.intercept, QuestionImportLoader.load"),
        ("QuestionImportLoader.load", "1 QuestionImportRepository.findForTenant (**other tenant: not found**). 2 State must be Checked with no error, else refuse (409). 3 Set Loading and send `question-import.load` through QueuePort; the handler calls writeAll.", "QuestionImportRepository.findForTenant, QueuePort.send, JobStatusService.start"),
        ("QuestionImportLoader.writeAll", "1 In one TransactionHelper.run: for each row QuestionRepository.insert as Draft with the number kept (source imported), a version and its options; MissingQuestionWriter.write the numbers that the file leaves free; RepeatChoicePolicy.apply handles a number sent twice (keep the first, skip, or replace as the owner chose). 2 Any failed write undoes **every** earlier write and the import is set Failed.", "TransactionHelper.run, QuestionRepository.insert, QuestionVersionRepository.insert, QuestionOptionRepository.insertAll, MissingQuestionWriter.write, RepeatChoicePolicy.apply"),
        ("QuestionImportLoader.finish", "Write the audit entry with who, when, file name, counts and result (loaded or refused) with AuditWriter.record, and set the final state with JobStatusService.", "AuditWriter.record, JobStatusService.read"),
        ("QuestionTemplatePartLoader.load", "Implements `TemplatePartLoader` of CNT-01: reads the question rows of the starting content and calls QuestionImportLoader.writeAll inside the caller's transaction.", "QuestionImportLoader.writeAll"),
        ("QuestionCrossCheckScenarios.register", "Registers the question and import operations (API-CNT-12 to 17, 30 to 33) with `ContentCrossCheck.forEachOwnerOperation`: suspended tenant refused by `TenantOpenGuard`, another tenant's id gives nothing, a second save writes a version.", "TenantOpenGuard.canActivate"),
    ], cites=[("ContentImportLoader, TemplatePartLoader, ContentCrossCheck", "LLD-EPIC-CNT-01", "Starting-content load and cross-check", 5), ("TenantOpenGuard, QueuePort, JobStatusService", "LLD-EPIC-PLT-02", "Tenant refusal and the load job", 5)])
    # FE
    E.sl(6, "Question bank screen (CNT-29)", "FE", [
        R("frontend/src/app/(console)/content/questions/page.tsx", "route /content/questions", "(renders QuestionBankPage)"),
        R(F + "components/QuestionBankPage/QuestionBankPage.tsx", "QuestionBankPage", "render"),
        R(F + "components/QuestionCountTiles/QuestionCountTiles.tsx", "QuestionCountTiles", "render"),
        R(F + "components/QuestionFilterBar/QuestionFilterBar.tsx", "QuestionFilterBar", "render"),
        R(F + "components/QuestionTable/QuestionTable.tsx", "QuestionTable", "render"),
        R(F + "components/ArchiveQuestionDialog/ArchiveQuestionDialog.tsx", "ArchiveQuestionDialog", "render"),
        R(F + "hooks/useQuestionList.ts", "useQuestionList", "(hook)"),
        R(F + "hooks/useQuestionActions.ts", "useQuestionActions", "(hook)"),
        R(F + "services/question.service.ts", "QuestionApi", "list, open, create, save, publish, archive"),
        R(F + "schemas/questionFilterSchema.ts", "QuestionFilterSchema", "parse"),
        R(F + "types/question.types.ts", "QuestionTypes", "(types)"),
        R("frontend/src/constants/addressMap.ts", "AddressMap (questions)", "(ROUTES: questions, question editor, import)", "", "FE", "", True),
    ], [
        ("QuestionBankPage.render", "1 useQuestionList reads API-CNT-12 with the filter (server side, B19). 2 QuestionCountTiles shows the totals. 3 QuestionTable lists number, text, topic, vehicle type, picture mark, status Pill, review time; late reviews carry a warning Pill. 4 Empty state (no questions yet), no-match state (Clear filters), archived tab. 5 Every text goes through OutputEncoder.render (**shown as text**).", "useQuestionList, QuestionCountTiles, QuestionTable, StateMessage, OutputEncoder.render"),
        ("QuestionTable.render", "Row actions depend on the status: Edit, Publish (confirmation), Archive (ArchiveQuestionDialog). Each state-changing call uses useIdempotentAction (CNT-01). {blue}Restore is not shown (TBD-CNT02-02).{/blue}", "ArchiveQuestionDialog, useQuestionActions, useIdempotentAction, Pill"),
    ], screens=["CNT-29 main", "CNT-29 no questions yet", "CNT-29 no match for the filters", "CNT-29 archived questions"], hf=[
        ("Page head and Add question, Import actions", "QuestionBankPage inside ConsoleShell (shared set)", "all"),
        ("Info alert", "StateMessage (shared set)", "main"),
        ("Tile grid", "QuestionCountTiles", "main"),
        ("Toolbar: search, status, topic, picture, vehicle type, language", "QuestionFilterBar", "main, no match"),
        ("Card Questions with table and `cnt-pager`", "QuestionTable", "main"),
        ("Card Archived questions", "QuestionTable (archived tab)", "archived"),
        ("Empty block `cnt-empty`", "StateMessage", "no questions yet, no match"),
        ("Modal Archive this question?", "ArchiveQuestionDialog over ConfirmDialog (shared set)", "main"),
    ])
    E.sl(7, "Question editor screen (CNT-30)", "FE", [
        R("frontend/src/app/(console)/content/questions/[questionId]/page.tsx", "route /content/questions/[questionId]", "(renders QuestionEditorRoute)"),
        R("frontend/src/app/(console)/content/questions/new/page.tsx", "route /content/questions/new", "(renders QuestionEditorPage empty)"),
        R(F + "components/QuestionEditorRoute/QuestionEditorRoute.tsx", "QuestionEditorRoute", "render"),
        R(F + "components/QuestionEditorPage/QuestionEditorPage.tsx", "QuestionEditorPage", "render"),
        R(F + "components/QuestionTextCard/QuestionTextCard.tsx", "QuestionTextCard", "render"),
        R(F + "components/AnswerOptionsCard/AnswerOptionsCard.tsx", "AnswerOptionsCard", "render"),
        R(F + "hooks/useQuestionEditor.ts", "useQuestionEditor", "(hook)"),
        R(F + "schemas/questionSchema.ts", "QuestionSchema", "parse"),
    ], [
        ("QuestionEditorPage.render", "1 New: empty form, Draft. Existing: useQuestionEditor reads API-CNT-14. 2 QuestionTextCard (English and Hindi text, topic, vehicle type, reason), AnswerOptionsCard (options and the correct one), PictureField and useFileUpload from CNT-01. 3 Save calls QuestionApi.create or save with the base version; 409 shows a reload message; 422 shows each field message. 4 No correct answer chosen and duplicate options show the danger StateMessage before the call (QuestionSchema) and again from the server answer. 5 Publish and Send for review buttons by status; the approver field appears when sending for review ({blue}P-6{/blue}).", "useQuestionEditor, QuestionTextCard, AnswerOptionsCard, PictureField, useFileUpload, QuestionApi.save, StateMessage, OutputEncoder.render"),
        ("AnswerOptionsCard.render", "One `cnt-opt` row per option (three, one setting, point P-1) with a radio for the correct one; equal options in one language are marked.", "QuestionSchema.parse"),
    ], screens=["CNT-30 main", "CNT-30 new question", "CNT-30 no correct answer chosen", "CNT-30 duplicate options"], hf=[
        ("Page head: title, Save, Publish", "QuestionEditorPage inside ConsoleShell", "all"),
        ("Card Question", "QuestionTextCard", "main, new"),
        ("Card Answer options (`cnt-opt`)", "AnswerOptionsCard", "main, new, no correct, duplicate"),
        ("Card Picture (optional) (`cnt-pic`)", "PictureField (CNT-01)", "main, new"),
        ("Alert danger", "StateMessage (shared set)", "no correct, duplicate"),
    ])
    E.sl(8, "Import screen (CNT-40)", "FE", [
        R("frontend/src/app/(console)/content/import/page.tsx", "route /content/import", "(renders ImportPage)"),
        R(F + "components/ImportPage/ImportPage.tsx", "ImportPage", "render"),
        R(F + "components/ImportFileStep/ImportFileStep.tsx", "ImportFileStep", "render"),
        R(F + "components/ImportReportStep/ImportReportStep.tsx", "ImportReportStep", "render"),
        R(F + "components/RepeatChoiceCard/RepeatChoiceCard.tsx", "RepeatChoiceCard", "render"),
        R(F + "components/ImportLoadStep/ImportLoadStep.tsx", "ImportLoadStep", "render"),
        R(F + "hooks/useImportRun.ts", "useImportRun", "(hook)"),
        R(F + "services/import.service.ts", "ImportApi", "template, startCheck, report, load"),
        R(F + "schemas/importSchema.ts", "ImportSchema", "parse"),
    ], [
        ("ImportPage.render", "Four steps in cards: 1 Choose the file (ImportFileStep: template link, spreadsheet upload through FileUploadService); 2 Pictures (optional zip); 3 What the check found (ImportReportStep: tiles, errors and warnings in a table, shown as text); repeat choice (RepeatChoiceCard) when a number is sent twice; 4 Load (ImportLoadStep), enabled only when the report has no error.", "ImportFileStep, ImportReportStep, RepeatChoiceCard, ImportLoadStep, FileUploadService"),
        ("useImportRun", "After ImportApi.startCheck, polls ImportApi.report until the state is Checked or Failed; the load calls ImportApi.load inside useIdempotentAction and polls until Loaded or Failed; a failed load shows that nothing was saved.", "ImportApi.startCheck, ImportApi.report, ImportApi.load, useIdempotentAction"),
    ], screens=["CNT-40 main", "CNT-40 file with errors", "CNT-40 same question twice", "CNT-40 pictures in a separate zip"], hf=[
        ("Card 1. Choose the file", "ImportFileStep", "main, errors, twice, zip"),
        ("Card 2. Pictures (optional)", "ImportFileStep (zip part)", "zip"),
        ("Card 3. What the check found (`cnt-rep`, tile grid)", "ImportReportStep", "errors, twice, zip"),
        ("Card What to do with the repeat", "RepeatChoiceCard", "twice"),
        ("Card 4. Load", "ImportLoadStep", "all"),
        ("Alert info and danger", "StateMessage (shared set)", "all"),
        ("Modal Load confirmation", "ConfirmDialog (shared set)", "main"),
    ])
