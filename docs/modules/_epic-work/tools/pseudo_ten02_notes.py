# -*- coding: utf-8 -*-
"""Text notes for the classes of EPIC-TEN-02 that the LLD steps tables do not describe.
Run:  python pseudo_ten02_notes.py   -> writes pseudo_ten02_notes.json (read by build_pseudo_ten02.py --notes).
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

# ---------------------------------------------------------------- back end
cls("QrImageAdapter", "Draws the QR picture of a web address (QrImagePort).", None,
    render=("draws the QR picture", [
        "Take the web address built by DealerQrService.read; encode it with the QR library chosen at the dependency review (open point P-5); return a PNG.",
        "Add no text, tenant name or dealer detail to the picture: the address carries the signed token only.",
        "A library failure is raised as ActionFailedException so that the standard error body is returned."]))
cls("DealerListFields", "Names of the sort and filter fields the dealer list accepts (API-NET-01, AC-SEC-TEN02-35-05).", None,
    sortNames=("lists the fields the list may be sorted by", [
        "Return the fixed list: name, city, code, group, status (suggested; the HF table columns).",
        "SortFilterWhitelist.assertFilter refuses any other name before the query is built."]),
    filterNames=("lists the fields the list may be filtered by", [
        "Return the fixed list: search text, city, group, status (API-NET-01).",
        "No name is built from user text; the list is a constant."]))
cls("DealerCodePolicy", "Rules for the dealer code (API-NET-02).", None,
    assertFormat=("checks the shape of the code", [
        "Accept plain letters, digits and dashes within the length limit (limits in point P-4 of the LLD, suggested); refuse markup and spaces with a field error.",
        "The code is never edited after the dealer is created (DealerCommandService.update)."]),
    assertUnique=("checks that the code is new in the tenant", [
        "Call DealerRepository.findByCode inside the same transaction as the insert; when a dealer of the same tenant has the code, throw DealerCodeTakenException (409 DEALER_CODE_TAKEN).",
        "The tenant filter comes from BaseModel.forTenant; a code of another tenant is not visible and does not clash."]))
cls("DealerGroupPolicy", "Groups a dealer may belong to (pilot, control, region).", None,
    assertGroup=("checks that a group is on the tenant list", [
        "Read the allowed groups with groupsOf; refuse a group not on the list with a field error.",
        "One group per dealer (point P-1)."]),
    groupsOf=("returns the groups of the tenant", [
        "Read the list from the tenant programme settings through TenantSettingsReader of LLD-EPIC-TEN-01 once it exists (point P-1).",
        "Until then return the fixed default list: large, small, control (suggested; the story names these three groups)."]))
cls("DealerImportRowPolicy", "Checks one row of the dealer sheet (API-NET-07).", None,
    check=("checks one row", [
        "Apply the add rules of DealerCodePolicy (format, unique in the tenant and unique in the sheet) and DealerGroupPolicy to the row.",
        "A row that fails is refused with its row number and a reason; the reasons go to the report, not to the log.",
        "A row marked by DealerImportRowReader as starting with = + - or @ is refused (AC-SEC-TEN02-35-09)."]))
cls("DealerStatusTransitions", "Allowed steps between Active and Inactive.", None,
    table=("returns the table of allowed steps", [
        "Return: Active to Inactive and Inactive to Active; every other pair, including a repeat of the same state, is refused by StatusTransitionPolicy.assertAllowed with IllegalTransitionException (409)."]))
cls("DealerImportReportService", "Reads the report of a finished bulk load (TBD-Future TBD-TEN02-04).", None,
    read=("reads the report of one job", [
        "Behind the service only; no route exists yet (point P-9). Read DealerImportRepository.find inside the tenant and return accepted and refused counts and the refused rows.",
        "A job of another tenant answers not found."]))
cls("DealerStatusService", None, None,
    activate=("switches a dealer on", [
        "Read the dealer of the tenant; check the step Inactive to Active against DealerStatusTransitions.table (StatusTransitionPolicy.assertAllowed; a repeat is IllegalTransitionException, 409).",
        "In one transaction (TransactionHelper.run) set the status with DealerRepository.setStatus and write the audit entry with from and to (AuditWriter.record); return the dealer.",
        "No customer record is touched."]))
cls("DealerImportTemplate", "The sample file of the bulk load (TBD-Future TBD-TEN02-04).", None,
    download=("serves the sample file", [
        "The file holds the header row of the add panel fields: name, city, code, group (suggested).",
        "No route serves it yet (point P-9); the file is ready for the route when the contract adds it."]))
cls("DealerProbeEntries", "Resources of this epic for the cross-tenant probe (platform TenancyProbe).", None,
    register=("lists the dealer resources once", [
        "Register the dealer by id (API-NET-03, API-NET-06) and the dealer list (API-NET-01) with TenancyProbe.crossTenantRead; the probe expects not found for an id of another tenant (AC-SEC-TEN02-35-02)."]))

# ---------------------------------------------------------------- front end (phase 2)
cls("DealersRoute", "Route of the dealers page (phase 2).", None,
    render=("shows the page inside the console", [
        "Return DealersPage; no logic and no data call here.",
        "The console shell is owned by nobody yet (LLD open point L-06): use the local copy named in the LLD."]))
cls("AddressMap", "Console addresses (phase 2).", None,
    dealers=("gives the address of the dealers page", [
        "Return /network/dealers; every link to the page is built from this one value."]))
cls("BulkUploadPanel", "Drawer for the bulk load (later release, TBD-TEN02-04).", None,
    render=("shows the bulk upload drawer, switched off", [
        "The HF page draws it as not part of the first release: show the drawer with the sample file link and a note that it is not available yet.",
        "No call is made until the status contract exists (point P-9)."]))
cls("DealersFooter", "Counts at the foot of the dealer list (HF block Footer counts).", None,
    render=("shows the counts", [
        "Show 'Showing x to y of n dealers (a active, b inactive)' using the numbers the server sent; calculate nothing here.",
        "No page numbers are offered (point P-2)."]))
cls("DealersSearchBar", "Search box and filters of the dealer list.", None,
    render=("shows search and filters", [
        "Fields: search text, city, group, status; each change updates the address through the page and is parsed by dealerFilterSchema.",
        "Wait a short time after typing before the call (suggested); show nothing marked as saved."]))
cls("DealerStatusPill", "Status badge of a dealer.", None,
    render=("shows Active or Inactive", [
        "Use the shared Pill when it exists (owned by nobody yet, L-06); otherwise a local copy named in the LLD.",
        "The words come from UseText; colour is never the only signal (text is shown too)."]))
cls("QrPrintSheet", "Print sheet of the QR code of a dealer.", None,
    render=("draws the sheet", [
        "Show the dealer name, the address and the QR picture at print size; all text is shown through OutputEncoder.render."],),
    print=("prints the sheet", [
        "Call the browser print on the sheet only; no data is sent anywhere."]))
cls("useAddDealer", "Mutation that adds a dealer (API-NET-02).", None,
    mutate=("sends the new dealer", [
        "Call DealersService.add with a new Idempotency-Key per attempt, reused when the same attempt is retried.",
        "On success refresh the dealer list key; on failure keep the typed values and return the field errors of the standard error body."]))
cls("useDealerQr", "Query for the QR code of a dealer (API-NET-06).", None,
    query=("reads name, address and picture", [
        "Call DealersService.readQr with the dealer id; keep the answer only while the panel is open.",
        "The token is in the address; do not write it to local storage or a log."]))
cls("useDealers", "Query for the dealer list (API-NET-01).", None,
    query=("reads the page of dealers", [
        "Call DealersService.list with the filters from the address; key = dealers plus the filters.",
        "Return rows, counts and the cursor for the footer; the page does no counting."]))
cls("useDealerStatus", "Mutation that switches a dealer on or off (API-NET-04, API-NET-05).", None,
    mutate=("sends the switch", [
        "Call DealersService.activate or deactivate with an Idempotency-Key; the row changes on screen only after the server answers.",
        "Show the conflict (409) or refusal of the standard error body in the dialog."]))
cls("dealerFilterSchema", "Checks the filters of the dealer list.", None,
    parse=("reads search, city, group, status from the address", [
        "Accept plain text up to the length limit and a status of active or inactive; an unknown value is dropped and the default is used.",
        "The server checks again (StrictValidationPipe)."]))
cls("dealerSchema", "Checks the add-dealer form.", None,
    parse=("checks name, city, code, group", [
        "Name, city, code and group are plain text within the same length limits as CreateDealerDto; each wrong field gives its own message.",
        "The server checks again; its field errors are shown when they differ."]))
cls("DealersService", "Calls of the dealer screens (API-NET-01 to 07).", None,
    list=("reads the dealer list", ["GET the dealers route (API-NET-01) with the filters through the shared api client; return typed rows and counts."]),
    activate=("switches a dealer on", ["POST the activate route (API-NET-05) with the dealer id and an Idempotency-Key; return the dealer."]),
    deactivate=("switches a dealer off", ["POST the deactivate route (API-NET-04) with the dealer id and an Idempotency-Key; return the dealer."]),
    add=("adds a dealer", ["POST the dealers route (API-NET-02) with name, city, code, group and an Idempotency-Key; return the dealer."]),
    readQr=("reads the QR code", ["GET the QR route (API-NET-06) with the dealer id; return name, city, address and the picture."]))
cls("TextParityCheck", "Unit check that English and Hindi texts have the same keys.", None,
    run=("compares the two text sets", [
        "Read every key of the English resource files and of the Hindi files; a key present in one and missing in the other fails the check and names the key."]))

# NOTES-END

Path(__file__).with_name("pseudo_ten02_notes.json").write_text(json.dumps(N, indent=1, ensure_ascii=False), encoding="utf-8")
print("notes for", len(N), "classes")
