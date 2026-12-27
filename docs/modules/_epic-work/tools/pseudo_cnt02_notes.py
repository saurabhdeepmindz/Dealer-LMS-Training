# -*- coding: utf-8 -*-
"""Text notes for the classes of EPIC-CNT-02 that the LLD steps tables do not describe.
Run:  python pseudo_cus06_notes.py   -> writes pseudo_cus06_notes.json (read by build_pseudo_cus06.py --notes).
Every line comes from the stories, the contracts and the LLD of this epic; lines that are suggestions are marked (suggested)."""
import json
from pathlib import Path

N = {}


def cls(name, plain=None, todo=None, **methods):
    d = {}
    if plain:
        d["plain"] = plain
    if todo:
        d["todo"] = todo
    if methods:
        d["methods"] = {m: {"plain": v[0], "todo": v[1]} for m, v in methods.items()}
    N[name] = d


# NOTES-START
def fe(name, plain, steps, method="render"):
    cls(name, plain, None, **{method: (plain.rstrip(".").lower(), steps)})


# ---------------------------------------------------------------- back end
cls("QuestionImportLoadHandler", "The worker handler of the import load job.",
    handle=("runs the load job for one import", [
        "Registered with JobConsumer by message type question-import.load; MessageDedupe.claim drops a repeat message.",
        "Run QuestionImportLoader.writeAll inside TenantContext.run(tenant of the message); on success QuestionImportLoader.finish with the counts.",
        "On any failure the transaction is undone, the import is set Failed with the reason and finish writes the refused result (AC-SEC-CNT02-40-09)."]))
cls("QuestionListPolicy", "The allowed names and size of the question list query.",
    assertSort=("checks the sort name", [
        "Call SortFilterWhitelist.assertSort with number, status, updatedAt; any other name is refused (AC-SEC-CNT02-29-03)."]),
    assertPage=("checks the page size", [
        "RequestLimitsPolicy.assertWithin refuses a page size above 100 with the standard error (AC-SEC-CNT02-29-07)."]))
cls("QuestionOptionRules", "The rules of the options of one question.",
    assertOptions=("checks the three options", [
        "Every option has text in English; no two options are equal in one language; the number of options is the one setting (three, point P-1).",
        "Collect all findings and throw one standard 422 that names each field."]),
    assertCorrect=("checks the correct option", [
        "The correct option is a whole number from 1 to the option count; anything else is refused with the field name correctOption (AC-SEC-CNT02-30-04)."]))
cls("QuestionTransitions", "The table of allowed question steps.",
    table=("lists the allowed steps", [
        "Return the pairs: draft to inReview, inReview to draft, inReview to published, published to draft (a new version), draft or published to archived.",
        "No row for archived to anything: restore is switched off (TBD-CNT02-02) (AC-SEC-CNT02-29-05)."]))
cls("RepeatChoicePolicy", "Decides what happens to a question number sent twice in one file.",
    apply=("applies the owner's choice for a repeated number", [
        "Take the repeat choice stored on the import: keep the first, skip the repeat, or replace with the later row.",
        "Return the rows to write and the numbers skipped, so that the report counts are the same as the load counts."]))
cls("ImportReportBuilder", "Collects the findings of the import check.",
    add=("adds one finding", [
        "Add row number, column, kind (error or warning) and a plain message that never repeats the cell text (it may hold formulas or markup) (AC-SEC-CNT02-40-03)."]),
    build=("builds the report", [
        "Return the findings in row order with the counts of rows, errors and warnings; stored as the report of the import."]))
cls("ImportTemplateService", "Builds the import template (API-CNT-33).",
    build=("builds the template file", [
        "Make the spreadsheet with the column titles, one sample row and the notes; keep it as a plain stored file; serve with Cache-Control no-store."]),
    columns=("lists the template columns", [
        "Return the column names that ImportRowReader and the template share, so that the template and the reader never differ."]))
cls("MissingQuestionWriter", "Keeps free the numbers that a file leaves out.",
    write=("records the missing numbers", [
        "For every number between the first and the last of the file that has no row, MissingQuestionRepository.insert (number, import id) inside the load transaction, so that numbers stay as sent (AC-SEC-CNT02-40-08)."]))
cls("PictureZipReader", "Safe reader of the optional picture zip (point P-3).",
    open=("opens the zip without writing to disk", [
        "Open the stored zip from FileStore.get as a stream; refuse a file that is not a zip."]),
    assertSafe=("refuses an unsafe zip", [
        "Before any entry is read refuse a path with .. or an absolute path, more entries than the limit, an entry or a total above the size limit, and an entry that is itself a zip (AC-SEC-CNT02-40-05).",
        "Limits come from StorageConfig."]),
    readEntry=("reads one picture entry", [
        "Read the named entry in memory, up to its limit; hand the bytes to FileChecker and FileStore like any other upload."]))
cls("PublishedQuestionReader", "The read door of the quiz for published questions.",
    count=("counts drawable questions", [
        "Count the published questions of the tenant for the allowed vehicle types."]),
    drawable=("lists ids that may be drawn", [
        "Return ids and versions of published questions for the vehicle types, leaving out the ids already seen; never the right option."]),
    byVersions=("reads question text and options", [
        "Return text, options and picture reference of the given versions without the correct option."]),
    keysFor=("reads the right options for scoring", [
        "Return a map question id to correct option for the given versions; only the scoring service of EPIC-CUS-06 calls this method, and the result is never logged or returned (AC-SEC-CUS-06-X-04)."]))
cls("QuestionFilterQuery", "Lists and counts questions with combined filters.",
    list=("lists one page of questions", [
        "SearchTerm.toLikePattern for the search words; QuestionRepository.listPage with bound values and the tenant condition.",
        "Mark a question late when its last sent step is older than 48 hours (ReviewStepRecorder.lateSince); return a page and the cursor."]),
    tiles=("counts the tiles", [
        "Count all, published, drafts, in review, archived, missing Hindi and late from the same filter base."]))
cls("QuestionImportService", "Starts an import check and reads its report.",
    startCheck=("starts the check of a file", [
        "StoredFileLinkChecker.assertOwnedAccepted for the spreadsheet and the optional zip; RequestLimitsPolicy.assertWithin on the size.",
        "In one transaction QuestionImportRepository.insert (Received), write the audit entry and send question-import.check through QueuePort; return the import id."]),
    report=("reads the report of an import", [
        "Read the import of the tenant (another tenant's id is not found); return the state, counts and findings with Cache-Control no-store."]))
cls("QuestionLanguageCountSource", "Counts published questions without Hindi (LanguageCountSource of CNT-01).",
    countMissing=("counts questions missing Hindi", [
        "Count published questions of the tenant whose published version has no Hindi text; registered with PublishedContentCounter."]))
cls("QuestionNumberService", "Gives and checks question numbers.",
    assignNext=("gives the next free number", [
        "QuestionRepository.nextNumber for the tenant; unique on tenant and number so two saves at once never share a number."]),
    assertFree=("checks a number typed by the owner", [
        "Refuse a number already used by a question or kept by missing_question with the standard 422."]))
cls("QuestionReadinessSource", "Counts published questions for the tenant readiness check (point P-8).",
    countPublished=("counts published questions", [
        "Return the number of published questions of the tenant, by vehicle type; read only."]))
cls("QuestionTemplatePartLoader", "Loads the questions of the starting content (TemplatePartLoader of CNT-01).",
    part=("names the part", [
        "Return the part name questions, used by ContentImportLoader.order to load questions after stages and lessons."]))
cls("ReviewStepRecorder", "Keeps the review steps of a question.",
    send=("sends a question for review", [
        "Check that an approver is named; write a sent step with the actor and time in the same transaction as the status change."]),
    record=("writes one review step", [
        "Append a step (sent, returned, approved, published or archived) with the actor and time; steps are never changed."]),
    assertNamedApprover=("allows only the named approver", [
        "HolderPolicy.assertHolder with the approver of the question; on refusal AuditWriter.recordRefusal and AccessDeniedException (AC-SEC-CNT02-30-02)."]),
    assertReviewed=("checks an imported question was reviewed", [
        "An imported question needs an approved step before publish (point P-9); otherwise refuse with the standard 422."]))

# ---------------------------------------------------------------- front end
fe("ArchiveQuestionDialog", "The Archive this question? dialog (CNT-29).", [
    "Built on ConfirmDialog: show the question number and the line that every version is kept; buttons Archive and Cancel.",
    "Archive calls QuestionApi.archive through useIdempotentAction and closes on success; a failure shows the message in the dialog."])
fe("ImportFileStep", "The step where the spreadsheet and the optional zip are chosen (CNT-40).", [
    "Show Download the template, a spreadsheet picker and an optional picture zip picker; each uses useFileUpload.",
    "Check starts QuestionImportService through ImportApi.startCheck and moves to the report step; a refused file shows its reason."])
fe("ImportLoadStep", "The step that loads a checked file (CNT-40).", [
    "Show the counts of the checked file and the button Load as drafts; disabled while the report has errors.",
    "Load calls ImportApi.load with a new Idempotency-Key and shows progress from the job state; success shows the loaded count."])
fe("ImportReportStep", "The step that shows the check report (CNT-40: states file with errors, same question twice).", [
    "Show counts of rows, errors and warnings and a table of findings (row, column, message) through OutputEncoder.",
    "Show RepeatChoiceCard when a number is sent twice; with errors show Choose another file."])
fe("QuestionCountTiles", "The tiles with the question totals (CNT-29).", [
    "Show all, published, drafts, in review, archived, missing Hindi and late with the numbers given by the list answer; a tile click sets the matching filter."])
fe("QuestionEditorRoute", "Route wrapper of the question editor (CNT-30).", [
    "Read the question id from the address and render QuestionEditorPage; a wrong id shows the not-found state (404 from the server); no logic here (F1, F3)."])
fe("QuestionFilterBar", "The search and filter bar of the question bank (CNT-29).", [
    "Show search, status, topic, picture, vehicle type and language selects and Clear filters; changes call the parent with the new values (server side, B19).",
    "Values are checked by QuestionFilterSchema before the call."])
fe("QuestionTextCard", "The card with the question text, topic, vehicle type and reason (CNT-30).", [
    "Show English and Hindi text fields, topic, vehicle type (from the allowed list) and reason; show field messages from QuestionSchema and from the server (422).",
    "Plain text only; OutputEncoder for any echo."])
fe("RepeatChoiceCard", "The card where the owner chooses what happens to a repeated number (CNT-40).", [
    "Show three radios: keep the first, skip the repeat, replace with the later row; the choice is sent with the load (stored on the import).",
    "No default is picked silently: the Load button stays disabled until a choice is made (suggested), to confirm."])
cls("ImportSchema", "Checks the import form before the call.", None,
    parse=("checks the chosen files and the repeat choice", [
        "A spreadsheet is chosen; the zip is optional; the repeat choice is one of the three values; return the field messages; the server checks again."]))
cls("QuestionFilterSchema", "Checks the question bank filter before the call.", None,
    parse=("checks the filter values", [
        "Only the allowed filter names and values (status, topic, picture, vehicle type, language, late) and a page size up to 100; the server checks again."]))
cls("QuestionSchema", "Checks the question form before the call (mirror of the server rules).", None,
    parse=("checks the question form", [
        "Text present; every option present; no two options equal in one language; one correct option chosen; a vehicle type chosen; return field messages (states no correct answer, duplicate options)."]))
cls("ImportApi", "The calls of the import screen.", None,
    template=("downloads the template", ["GET API-CNT-33 through the shared api client and give the file to the browser."]),
    startCheck=("starts the check", ["POST API-CNT-30 with the spreadsheet and zip file ids; return the import id."]),
    report=("reads the report", ["GET API-CNT-31 for the import id until the state is checked or failed."]),
    load=("loads the file", ["POST API-CNT-32 with the import id, the repeat choice and a new Idempotency-Key."]))
cls("QuestionApi", "The calls of the question screens.", None,
    list=("lists questions", ["GET API-CNT-12 with the filter and page; return the page and the tile counts."]),
    open=("opens one question", ["GET API-CNT-14 with the question id; return both languages, options, correct option, picture and versions."]),
    create=("creates a question", ["POST API-CNT-13 with a new Idempotency-Key."]),
    save=("saves a question", ["PATCH API-CNT-15 with the base version and an Idempotency-Key; a 409 shows a reload message."]),
    publish=("publishes a question", ["POST API-CNT-16 with an Idempotency-Key; a refusal for a wrong approver is passed on."]),
    archive=("archives a question", ["POST API-CNT-17 with an Idempotency-Key."]))

def fe(name, plain, steps, method="render"):
    cls(name, plain, None, **{method: (plain.rstrip(".").lower(), steps)})


# ---------------------------------------------------------------- back end
cls("QuestionImportLoadHandler", "The worker handler of the import load job.",
    handle=("runs the load job for one import", [
        "Registered with JobConsumer by message type question-import.load; MessageDedupe.claim drops a repeat message.",
        "Run QuestionImportLoader.writeAll inside TenantContext.run(tenant of the message); on success QuestionImportLoader.finish with the counts.",
        "On any failure the transaction is undone, the import is set Failed with the reason and finish writes the refused result (AC-SEC-CNT02-40-09)."]))
cls("QuestionListPolicy", "The allowed names and size of the question list query.",
    assertSort=("checks the sort name", [
        "Call SortFilterWhitelist.assertSort with number, status, updatedAt; any other name is refused (AC-SEC-CNT02-29-03)."]),
    assertPage=("checks the page size", [
        "RequestLimitsPolicy.assertWithin refuses a page size above 100 with the standard error (AC-SEC-CNT02-29-07)."]))
cls("QuestionOptionRules", "The rules of the options of one question.",
    assertOptions=("checks the three options", [
        "Every option has text in English; no two options are equal in one language; the number of options is the one setting (three, point P-1).",
        "Collect all findings and throw one standard 422 that names each field."]),
    assertCorrect=("checks the correct option", [
        "The correct option is a whole number from 1 to the option count; anything else is refused with the field name correctOption (AC-SEC-CNT02-30-04)."]))
cls("QuestionTransitions", "The table of allowed question steps.",
    table=("lists the allowed steps", [
        "Return the pairs: draft to inReview, inReview to draft, inReview to published, published to draft (a new version), draft or published to archived.",
        "No row for archived to anything: restore is switched off (TBD-CNT02-02) (AC-SEC-CNT02-29-05)."]))
cls("RepeatChoicePolicy", "Decides what happens to a question number sent twice in one file.",
    apply=("applies the owner's choice for a repeated number", [
        "Take the repeat choice stored on the import: keep the first, skip the repeat, or replace with the later row.",
        "Return the rows to write and the numbers skipped, so that the report counts are the same as the load counts."]))
cls("ImportReportBuilder", "Collects the findings of the import check.",
    add=("adds one finding", [
        "Add row number, column, kind (error or warning) and a plain message that never repeats the cell text (it may hold formulas or markup) (AC-SEC-CNT02-40-03)."]),
    build=("builds the report", [
        "Return the findings in row order with the counts of rows, errors and warnings; stored as the report of the import."]))
cls("ImportTemplateService", "Builds the import template (API-CNT-33).",
    build=("builds the template file", [
        "Make the spreadsheet with the column titles, one sample row and the notes; keep it as a plain stored file; serve with Cache-Control no-store."]),
    columns=("lists the template columns", [
        "Return the column names that ImportRowReader and the template share, so that the template and the reader never differ."]))
cls("MissingQuestionWriter", "Keeps free the numbers that a file leaves out.",
    write=("records the missing numbers", [
        "For every number between the first and the last of the file that has no row, MissingQuestionRepository.insert (number, import id) inside the load transaction, so that numbers stay as sent (AC-SEC-CNT02-40-08)."]))
cls("PictureZipReader", "Safe reader of the optional picture zip (point P-3).",
    open=("opens the zip without writing to disk", [
        "Open the stored zip from FileStore.get as a stream; refuse a file that is not a zip."]),
    assertSafe=("refuses an unsafe zip", [
        "Before any entry is read refuse a path with .. or an absolute path, more entries than the limit, an entry or a total above the size limit, and an entry that is itself a zip (AC-SEC-CNT02-40-05).",
        "Limits come from StorageConfig."]),
    readEntry=("reads one picture entry", [
        "Read the named entry in memory, up to its limit; hand the bytes to FileChecker and FileStore like any other upload."]))
cls("PublishedQuestionReader", "The read door of the quiz for published questions.",
    count=("counts drawable questions", [
        "Count the published questions of the tenant for the allowed vehicle types."]),
    drawable=("lists ids that may be drawn", [
        "Return ids and versions of published questions for the vehicle types, leaving out the ids already seen; never the right option."]),
    byVersions=("reads question text and options", [
        "Return text, options and picture reference of the given versions without the correct option."]),
    keysFor=("reads the right options for scoring", [
        "Return a map question id to correct option for the given versions; only the scoring service of EPIC-CUS-06 calls this method, and the result is never logged or returned (AC-SEC-CUS-06-X-04)."]))
cls("QuestionFilterQuery", "Lists and counts questions with combined filters.",
    list=("lists one page of questions", [
        "SearchTerm.toLikePattern for the search words; QuestionRepository.listPage with bound values and the tenant condition.",
        "Mark a question late when its last sent step is older than 48 hours (ReviewStepRecorder.lateSince); return a page and the cursor."]),
    tiles=("counts the tiles", [
        "Count all, published, drafts, in review, archived, missing Hindi and late from the same filter base."]))
cls("QuestionImportService", "Starts an import check and reads its report.",
    startCheck=("starts the check of a file", [
        "StoredFileLinkChecker.assertOwnedAccepted for the spreadsheet and the optional zip; RequestLimitsPolicy.assertWithin on the size.",
        "In one transaction QuestionImportRepository.insert (Received), write the audit entry and send question-import.check through QueuePort; return the import id."]),
    report=("reads the report of an import", [
        "Read the import of the tenant (another tenant's id is not found); return the state, counts and findings with Cache-Control no-store."]))
cls("QuestionLanguageCountSource", "Counts published questions without Hindi (LanguageCountSource of CNT-01).",
    countMissing=("counts questions missing Hindi", [
        "Count published questions of the tenant whose published version has no Hindi text; registered with PublishedContentCounter."]))
cls("QuestionNumberService", "Gives and checks question numbers.",
    assignNext=("gives the next free number", [
        "QuestionRepository.nextNumber for the tenant; unique on tenant and number so two saves at once never share a number."]),
    assertFree=("checks a number typed by the owner", [
        "Refuse a number already used by a question or kept by missing_question with the standard 422."]))
cls("QuestionReadinessSource", "Counts published questions for the tenant readiness check (point P-8).",
    countPublished=("counts published questions", [
        "Return the number of published questions of the tenant, by vehicle type; read only."]))
cls("QuestionTemplatePartLoader", "Loads the questions of the starting content (TemplatePartLoader of CNT-01).",
    part=("names the part", [
        "Return the part name questions, used by ContentImportLoader.order to load questions after stages and lessons."]))
cls("ReviewStepRecorder", "Keeps the review steps of a question.",
    send=("sends a question for review", [
        "Check that an approver is named; write a sent step with the actor and time in the same transaction as the status change."]),
    record=("writes one review step", [
        "Append a step (sent, returned, approved, published or archived) with the actor and time; steps are never changed."]),
    assertNamedApprover=("allows only the named approver", [
        "HolderPolicy.assertHolder with the approver of the question; on refusal AuditWriter.recordRefusal and AccessDeniedException (AC-SEC-CNT02-30-02)."]),
    assertReviewed=("checks an imported question was reviewed", [
        "An imported question needs an approved step before publish (point P-9); otherwise refuse with the standard 422."]))

# ---------------------------------------------------------------- front end
fe("ArchiveQuestionDialog", "The Archive this question? dialog (CNT-29).", [
    "Built on ConfirmDialog: show the question number and the line that every version is kept; buttons Archive and Cancel.",
    "Archive calls QuestionApi.archive through useIdempotentAction and closes on success; a failure shows the message in the dialog."])
fe("ImportFileStep", "The step where the spreadsheet and the optional zip are chosen (CNT-40).", [
    "Show Download the template, a spreadsheet picker and an optional picture zip picker; each uses useFileUpload.",
    "Check starts QuestionImportService through ImportApi.startCheck and moves to the report step; a refused file shows its reason."])
fe("ImportLoadStep", "The step that loads a checked file (CNT-40).", [
    "Show the counts of the checked file and the button Load as drafts; disabled while the report has errors.",
    "Load calls ImportApi.load with a new Idempotency-Key and shows progress from the job state; success shows the loaded count."])
fe("ImportReportStep", "The step that shows the check report (CNT-40: states file with errors, same question twice).", [
    "Show counts of rows, errors and warnings and a table of findings (row, column, message) through OutputEncoder.",
    "Show RepeatChoiceCard when a number is sent twice; with errors show Choose another file."])
fe("QuestionCountTiles", "The tiles with the question totals (CNT-29).", [
    "Show all, published, drafts, in review, archived, missing Hindi and late with the numbers given by the list answer; a tile click sets the matching filter."])
fe("QuestionEditorRoute", "Route wrapper of the question editor (CNT-30).", [
    "Read the question id from the address and render QuestionEditorPage; a wrong id shows the not-found state (404 from the server); no logic here (F1, F3)."])
fe("QuestionFilterBar", "The search and filter bar of the question bank (CNT-29).", [
    "Show search, status, topic, picture, vehicle type and language selects and Clear filters; changes call the parent with the new values (server side, B19).",
    "Values are checked by QuestionFilterSchema before the call."])
fe("QuestionTextCard", "The card with the question text, topic, vehicle type and reason (CNT-30).", [
    "Show English and Hindi text fields, topic, vehicle type (from the allowed list) and reason; show field messages from QuestionSchema and from the server (422).",
    "Plain text only; OutputEncoder for any echo."])
fe("RepeatChoiceCard", "The card where the owner chooses what happens to a repeated number (CNT-40).", [
    "Show three radios: keep the first, skip the repeat, replace with the later row; the choice is sent with the load (stored on the import).",
    "No default is picked silently: the Load button stays disabled until a choice is made (suggested), to confirm."])
cls("ImportSchema", "Checks the import form before the call.", None,
    parse=("checks the chosen files and the repeat choice", [
        "A spreadsheet is chosen; the zip is optional; the repeat choice is one of the three values; return the field messages; the server checks again."]))
cls("QuestionFilterSchema", "Checks the question bank filter before the call.", None,
    parse=("checks the filter values", [
        "Only the allowed filter names and values (status, topic, picture, vehicle type, language, late) and a page size up to 100; the server checks again."]))
cls("QuestionSchema", "Checks the question form before the call (mirror of the server rules).", None,
    parse=("checks the question form", [
        "Text present; every option present; no two options equal in one language; one correct option chosen; a vehicle type chosen; return field messages (states no correct answer, duplicate options)."]))
cls("ImportApi", "The calls of the import screen.", None,
    template=("downloads the template", ["GET API-CNT-33 through the shared api client and give the file to the browser."]),
    startCheck=("starts the check", ["POST API-CNT-30 with the spreadsheet and zip file ids; return the import id."]),
    report=("reads the report", ["GET API-CNT-31 for the import id until the state is checked or failed."]),
    load=("loads the file", ["POST API-CNT-32 with the import id, the repeat choice and a new Idempotency-Key."]))
cls("QuestionApi", "The calls of the question screens.", None,
    list=("lists questions", ["GET API-CNT-12 with the filter and page; return the page and the tile counts."]),
    open=("opens one question", ["GET API-CNT-14 with the question id; return both languages, options, correct option, picture and versions."]),
    create=("creates a question", ["POST API-CNT-13 with a new Idempotency-Key."]),
    save=("saves a question", ["PATCH API-CNT-15 with the base version and an Idempotency-Key; a 409 shows a reload message."]),
    publish=("publishes a question", ["POST API-CNT-16 with an Idempotency-Key; a refusal for a wrong approver is passed on."]),
    archive=("archives a question", ["POST API-CNT-17 with an Idempotency-Key."]))


# NOTES-END

Path(__file__).with_name("pseudo_cnt02_notes.json").write_text(json.dumps(N, indent=1, ensure_ascii=False), encoding="utf-8")
print("notes for", len(N), "classes")
