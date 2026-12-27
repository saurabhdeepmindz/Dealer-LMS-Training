# -*- coding: utf-8 -*-
"""Text notes for the classes of EPIC-CNT-01 that the LLD steps tables do not describe.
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
cls("StorageConfig", "Typed storage settings read from one place (B12, B17).",
    purposes=("lists each file purpose with its allowed kinds and size limit", [
        "One entry per purpose: lesson picture, question picture, vehicle picture, assistant picture, spreadsheet, picture zip, answer video; each with allowed kinds and the largest size (values (suggested), to confirm).",
        "FilePurposePolicy.rulesFor reads this list; no number is written anywhere else (AC-SEC-CNT01-28-05)."]),
    addressLifetimes=("lists how long each kind of file address lives", [
        "Seconds for a staff address, a customer chat address, a tenant file address and an upload address; short by default (values (suggested), to confirm).",
        "FileAddressService and the adapters read these; nothing else sets a lifetime."]),
    videoLength=("holds the longest answer video", [
        "One value for the longest answer video, used by FilePurposePolicy for the answer video purpose (value (suggested), to confirm)."]))
cls("JsonStartingContentAdapter", "Reads the starting content template (TBD-CNT01-03 stand-in).",
    read=("reads the template into rows", [
        "Implement StartingContentSourcePort.read: read the template file with PlainDataReader.parse and return stage, lesson, question, answer and model rows in file order.",
        "Never write: the loader checks and writes. The real template reader is built by the owner of the template (TBD-CNT01-03); this class is the stand-in behind the port."]))
cls("LogoFileAdapter", "Gives the tenant settings epic its own stored logo (LogoFilePort of LLD-EPIC-TEN-01).",
    readOwn=("reads the logo file of the tenant", [
        "Read the stored file of the logo through FileStore.get for the tenant in TenantContext; a file of another tenant is not found.",
        "Return the file reference and kind only."]),
    shortAddress=("makes a short address for the logo", [
        "Call FileAddressService.forTenantFile for the logo and return the short-lived address (lifetime from StorageConfig)."]))
cls("MediaAddressAdapter", "Gives the customer learning library a short address for a lesson picture (MediaAddressPort of LLD-EPIC-CUS-03).",
    signedAddress=("makes a signed address for one picture", [
        "Call FileAddressService.forChat for the customer of the session (an address bound to one customer and one file) and return it with its expiry.",
        "A file that is not an accepted lesson picture of the tenant gives ContentNotFoundException; no address is made."]))
cls("FilePurposePolicy", "One place that says what each kind of file may be.",
    rulesFor=("returns the allowed kinds and size limit of a purpose", [
        "Take the purpose and read its allowed kinds and largest size from StorageConfig.purposes; an unknown purpose throws a standard 422 (AC-SEC-CNT01-28-05).",
        "Return the rules only; the checking of the bytes is done by FileChecker."]))
cls("HindiRulePolicy", "The Hindi-before-publish rule written once for every content type.",
    assertReadyToPublish=("refuses a publish when the Hindi text is missing", [
        "Ask ContentSettingsReaderPort.hindiRequiredBeforePublish for the tenant; when false, return.",
        "When true, check every required Hindi field of the item (lessons: title and text); the first missing one throws HindiMissingException that names the field (HTTP 422).",
        "The default setting stand-in is DefaultContentSettingsReader (TBD-CNT02-01)."]))
cls("LessonListPolicy", "The allowed names and size of the lesson list query.",
    assertSort=("checks the sort name", [
        "Call SortFilterWhitelist.assertSort with the names of API-CNT-05: position, title, updatedAt; any other name is refused (AC-SEC-CNT01-27-06)."]),
    assertFilter=("checks the filter names", [
        "Call SortFilterWhitelist.assertFilter with the names stage and status; any other name, and a status that is not draft, inReview or published, is refused (AC-SEC-CNT01-27-08)."]))
cls("LessonTransitions", "The table of allowed lesson steps (the model for other content types).",
    table=("lists the allowed steps", [
        "Return the pairs from the status diagram: draft to inReview, inReview to draft, draft or inReview to published, published to draft, draft or inReview or published to deleted.",
        "StatusTransitionPolicy.assertAllowed reads this table; deleted has no way out (AC-SEC-CNT01-27-03)."]))
cls("ContentFileService", "Starts, completes and expires one upload.",
    startUpload=("starts an upload and gives a signed address", [
        "Call FilePurposePolicy.rulesFor(purpose); refuse a declared type or size outside the rules before anything is stored.",
        "UploadRepository.insert (state started, expiry from StorageConfig), then ObjectAddressPort.issueUpload for a quarantine address bound to the upload id, size and type.",
        "Return the upload id and the signed address; the route is rate limited."]),
    expireStale=("expires old uploads", [
        "UploadRepository.expireOlderThan(now) marks the uploads whose lifetime ended as expired; remove their quarantine bytes with FileStoragePort.remove.",
        "Called by UploadExpiryJob.run; a failed removal is logged and retried at the next run."]))
cls("ContentImportLoader", "Loads the starting content of a tenant, all or nothing.",
    load=("checks and writes the starting content in one transaction", [
        "Read the rows through StartingContentSourcePort.read; ContentTemplateChecker.check every row and file; any failure stops here and nothing is written (AC-SEC-CNT01-X-02).",
        "In TransactionHelper.run call each TemplatePartLoader.load in the order of order(); write the audit entry once; any failure rolls back all of it.",
        "Return the counts per kind."]),
    order=("puts the parts in loading order", [
        "Return the registered parts in this order: stages and lessons first, then questions, then answers and vehicle models, then videos, so that a row never points to a missing one."]))
cls("ContentTemplateChecker", "Checks every row and file of the template before anything is written.",
    check=("collects every wrong row and file", [
        "For each row check the required fields, the language tags, the lengths and that every named picture file exists in the template; keep each finding with its row.",
        "Return the list; an empty list means the template may be loaded (AC-SEC-CNT01-X-02)."]))
cls("ContentVersionService", "The one version rule of every content type (T5).",
    assertBase=("refuses a save made on an older version", [
        "Compare the stored current version with the base version of the request; when the stored one is newer throw ContentVersionConflictException (HTTP 409)."]),
    nextNumber=("gives the number of the new version", [
        "Return the stored current version plus one; a version row is never updated or removed (AC-SEC-CNT01-28-07)."]))
cls("FileAddressService", "Makes short-lived addresses of stored files.",
    forStaff=("makes an address for a signed-in staff member", [
        "Read the file of the tenant with FileStore.get (the checksum is checked); DownloadPermissionGuard has already checked the permission.",
        "Call FileAddressPort.addressFor with the staff id and the short lifetime from StorageConfig; set CacheHeaderPolicy.forPrivateFile."]),
    forTenantFile=("makes an address for a file of the tenant", [
        "Read the file of the tenant with FileStore.get; make the address bound to the tenant and the file, with the lifetime from StorageConfig.",
        "Used for the logo of the tenant settings epic through LogoFileAdapter."]))
cls("LessonOrderService", "Keeps the customer order of the lessons of a stage.",
    moveTo=("moves a lesson to a position in its stage", [
        "Read the lessons of the stage; swap the lesson with the neighbour at the asked position (the position rule is TBD-CNT01-01).",
        "Call renumber so that positions stay 1, 2, 3 without gaps."]),
    renumber=("closes gaps in the positions", [
        "Write positions 1 to n in the current order with LessonRepository.update, inside the transaction of the caller."]))
cls("LessonVersionStore", "Keeps every saved version of a lesson (T5).",
    append=("adds a new version row", [
        "Insert a version with the number from ContentVersionService.nextNumber, both languages, picture file id and who saved it; no earlier row is changed."]),
    readPublished=("reads the published version", [
        "Read the version marked published for the lesson of the tenant with both languages and the picture; draft and unpublished versions are never returned."]),
    markPublished=("marks one version as the published one", [
        "Set the published version of the lesson to the given number; the earlier published version stays in the history."]),
    history=("lists all versions of a lesson", [
        "Return version number, saved at, saved by and status for every version, newest first."]),
    titlesFor=("gives the titles of lessons in one language", [
        "Take the tenant, the lesson ids and the language; return a map lesson id to the title of the published version in that language (used by EPIC-CUS-06)."]))
cls("PublishedContentCounter", "Counts published content missing in a language.",
    register=("adds one count source", [
        "Keep the LanguageCountSource in a list by its kind; a second source of the same kind replaces the first."]))
cls("PublishedLessonReader", "The read door of the customer learning library for lessons.",
    listPublished=("lists the published lessons of a stage", [
        "Read the published lessons of the stage in customer order for the tenant of TenantContext; return id, title and picture reference, never a draft."]))
cls("StageOrderService", "Keeps the order of the stages.",
    swapWithNeighbour=("swaps a stage with the one above or below", [
        "Read the stage and its neighbour; swap the two positions with StageRepository.swapPositions inside the caller's transaction.",
        "At the first or last position the move is refused with the standard 422."]),
    renumber=("closes gaps in the stage positions", [
        "Write positions 1 to n in the current order after a remove."]))
cls("StageReader", "The read door of the customer learning library for stages.",
    listForTenant=("lists stages with their published lessons", [
        "Read the stages of the tenant in order; for each add the published lessons with LessonRepository.treeRows (published only); a stage with no published lesson has an empty list.",
        "The tenant comes from TenantContext.requireTenant, never from a parameter."]),
    find=("reads one stage", [
        "Read one stage of the tenant; another tenant's id throws ContentNotFoundException."]))
cls("StageService", "The stage operations (write side).",
    list=("lists the stages with their lessons", [
        "Read the stages of the tenant in order and the lessons of those stages with LessonRepository.treeRows; return the tree."]),
    find=("reads one stage", [
        "StageRepository.findForTenant; another tenant's id throws ContentNotFoundException."]),
    create=("adds a stage at the end", [
        "In TransactionHelper.run add the stage at the end of the tenant's list with StageRepository.insert and write the audit entry; a repeat with the same Idempotency-Key returns the first result."]),
    rename=("renames a stage", [
        "Find the stage of the tenant; in one transaction StageRepository.rename (2 to 40 plain characters) and the audit entry."]))
cls("CdnObjectAddressAdapter", "The network storage side of ObjectAddressPort (point P-3).",
    issueUpload=("makes a signed upload address", [
        "Make a time-limited address for one object key in the quarantine place, bound to the size and the type; the key is made by the server, never by the client."]),
    signDownload=("makes a signed download address", [
        "Make a network address for the stored object that lives for a very short time; the object key never reaches the screen."]))
cls("SignedFileAddressAdapter", "Implements FileAddressPort of LLD-EPIC-CUS-06.",
    addressFor=("signs a file address for one subject", [
        "Sign the file id, the subject id and the expiry time with HmacSigner using the key of KeyServicePort; return the address."]),
    verify=("checks a file address", [
        "Check the signature, the expiry time and the subject; a wrong, changed or expired address is refused with the standard error and no file detail."]))
cls("ContentCrossCheck", "The suite that proves the shared rules on every content operation.",
    forEachOwnerOperation=("runs the three scenarios on each operation", [
        "For each operation registered by CNT-01 to CNT-04: call as a suspended tenant (expect the standard refusal), call with another tenant's id (expect nothing), save twice (expect a new version).",
        "Report each scenario with the owner story; the bulk video check is listed as not testable (TBD-CNT01-04)."]),
    assertRules=("checks one result against the rule", [
        "Compare the answer with the expected refusal or new version and fail the test with the operation name when it differs."]))
cls("ContentTenancyProbe", "Adds the content tables to the platform tenant probe.",
    register=("adds one content resource", [
        "Add the resource (lesson, question, answer, video) once; crossTenantRead then runs TenancyProbe for it."]))

# ---------------------------------------------------------------- front end
fe("PictureField", "The shared picture input (choose, upload with progress, replace).", [
    "Show the current picture, a Choose button and a Replace button; the choice calls useFileUpload and shows progress.",
    "A refused file shows the reason of the 422 in a StateMessage; the field returns the fileId to the form only after the upload is accepted.",
    "Alternative text for the picture is a plain text field (OutputEncoder for any echo)."])
fe("LeaveWithoutSavingDialog", "The Leave without saving? dialog (CNT-28 state unsaved changes).", [
    "Show the title and the line that changes are not saved; two buttons: Keep editing and Leave.",
    "Close on Escape and keep the focus on the first button."])
fe("LessonFilterBar", "The search and status filter bar of the list (CNT-27).", [
    "Show a search box, a status select and Clear filters; changes call the parent with the new values (server-side filter, B19).",
    "Clear filters resets both fields; the values are checked by the allowed names of the list route."])
fe("LessonLanguageCard", "One card with the title and text of a lesson in one language (CNT-28).", [
    "Show the title field (up to 60 characters) and the text field (20 to 5000 characters) of the language of the card; English is required, Hindi is optional until publish.",
    "Show the field messages sent by the server (422); the Hindi-missing warning is shown by the page above the card."])
fe("StageGroup", "One stage block with its lessons (CNT-27).", [
    "Show Stage n: name with move up and move down; move calls StageApi.move through useIdempotentAction.",
    "List a LessonRow for each lesson; a stage with no lesson shows the empty state (StateMessage)."])
fe("StageStatusCard", "The stage and status choice of a lesson (CNT-28).", [
    "Show a stage select filled from StageApi.list and a status select (Draft, In review, Published).",
    "Choosing Published shows nothing extra here; the server decides whether the lesson may be published."])
cls("LessonSchema", "Checks the lesson form before the call (mirror of the server rules).", None,
    parse=("checks the lesson form", [
        "Title 1 to 60 characters, text 20 to 5000 characters, a stage chosen, a known status; return the field messages; the server checks again."]))
cls("StageSchema", "Checks the stage name before the call.", None,
    parse=("checks the stage name", [
        "Name 2 to 40 plain characters; return the field message; the server checks again."]))
cls("FileUploadService", "The only front-end code that talks to API-FIL-01 to 03.", None,
    createUpload=("asks for an upload", [
        "POST API-FIL-01 with purpose, file name, type and size through the shared api client; return the upload id and signed address."]),
    send=("sends the bytes to the signed address", [
        "PUT the file to the signed address and report progress to the caller; no session token is sent to the storage address."]),
    complete=("tells the server the bytes are sent", [
        "POST API-FIL-02 with the upload id; return the file id or the refusal reason of the 422."]),
    address=("asks for a short address of a file", [
        "GET API-FIL-03 for a file id; return the address and its expiry; never keep it after it expires."]))
cls("LessonApi", "The calls of the lesson screens.", None,
    list=("lists lessons", ["GET API-CNT-05 through the shared api client with search, status and page; return the typed page."]),
    open=("opens one lesson", ["GET API-CNT-07 with the lesson id; return both languages, picture, status and versions."]),
    create=("creates a lesson", ["POST API-CNT-06 with a new Idempotency-Key; return the lesson."]),
    save=("saves a lesson", ["PATCH API-CNT-08 with the base version and an Idempotency-Key; a 409 is passed to the page as a reload message."]),
    publish=("publishes a lesson", ["POST API-CNT-10 with an Idempotency-Key; a 422 for missing Hindi is passed on with its field name."]),
    unpublish=("unpublishes a lesson", ["POST API-CNT-11 with an Idempotency-Key."]),
    remove=("deletes a lesson", ["DELETE API-CNT-09 with an Idempotency-Key."]))
cls("StageApi", "The calls of the stage screens.", None,
    list=("lists stages", ["GET API-CNT-01 and return the stage tree."]),
    create=("adds a stage", ["POST API-CNT-02 with the name and a new Idempotency-Key."]),
    rename=("renames a stage", ["PATCH API-CNT-03 with the new name."]),
    move=("moves a stage", ["PATCH API-CNT-03 with the direction (up or down)."]),
    remove=("removes a stage", ["DELETE API-CNT-04; a 409 (stage not empty) is passed to the page as a message."]))


# NOTES-END

Path(__file__).with_name("pseudo_cnt01_notes.json").write_text(json.dumps(N, indent=1, ensure_ascii=False), encoding="utf-8")
print("notes for", len(N), "classes")
