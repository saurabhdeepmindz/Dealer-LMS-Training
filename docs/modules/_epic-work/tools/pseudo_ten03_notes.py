# -*- coding: utf-8 -*-
"""Text notes for the classes of EPIC-TEN-03 that the LLD steps tables do not describe.
Run:  python pseudo_ten03_notes.py   -> writes pseudo_ten03_notes.json (read by build_pseudo_ten03.py --notes).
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
cls("CertificateListFields", "Names of the sort and filter fields of the certificate register (API-RES-04).", None,
    sortNames=("lists the fields the register may be sorted by", [
        "Return the fixed list: serial, name, dealer, date, status (suggested; the HF table columns).",
        "SortFilterWhitelist.assertFilter refuses any other name."]),
    filterNames=("lists the fields the register may be filtered by", [
        "Return the fixed list: search text, status (valid or revoked), dealer (API-RES-04)."]))
cls("CertificateStatusTransitions", "Allowed steps of a certificate.", None,
    table=("returns the table of allowed steps", [
        "Return one step only: Valid to Revoked. A change back to Valid, or a repeat of Revoked, is refused by StatusTransitionPolicy.assertAllowed with IllegalTransitionException (409); there is no undo in the first release (point P-7)."]))
cls("CustomerListFields", "Names of the sort and filter fields of the customer list (API-RES-02).", None,
    sortNames=("lists the fields the list may be sorted by", [
        "Return the fixed list: name, dealer, stage, progress, registered date (suggested; the HF table columns)."]),
    filterNames=("lists the fields the list may be filtered by", [
        "Return the fixed list: search text, dealer, stage; stage values are Awareness, Education, Assessment and Completed (point P-4)."]))
cls("DashboardFields", "Allowed values of the dashboard filters (API-RES-01).", None,
    periods=("lists the periods", [
        "Return: today, last 7 days, last 30 days, programme to date (the default)."]),
    groups=("lists the groups", [
        "Return the groups through DealerGroupPolicy.groupsOf of LLD-EPIC-TEN-02 (point P-1)."]),
    cities=("lists the cities", [
        "Return the cities of the dealers of the tenant, read through the dealer table with the tenant filter (point P-1)."]))
cls("DashboardPeriodPolicy", None, None,
    resolve=("turns a period name into dates", [
        "Map the name to a start and an end date in the programme time zone; programme to date starts at the first registration of the tenant.",
        "An unknown name is refused before this point by assertFilters; the end date is never later than now."]))
cls("ExportFileBuilder", "Builds the export file without a mobile number (AC-SEC-TEN03-36-07).", None,
    build=("writes the CSV file", [
        "Write the header row, then each row; the mobile number column does not exist in the layout.",
        "Pass every text cell through CsvCellPolicy.neutralise (and CsvCellEncoder.safe of LLD-EPIC-DLR-01): a cell that begins with = + - or @ is written as plain text so that no formula runs.",
        "Return the bytes to the processor; storing the file is done by the processor (FileStore.put)."]))
cls("GroupComparison", "Pilot against control figures.", None,
    compare=("groups the figures by pilot and control", [
        "Take the figures per dealer and the group of each dealer (DealerGroupPolicy.groupsOf); add up registered, completed and pass rate per group.",
        "A group with no dealer is returned with zeros, not left out."]))
cls("ReportsRouteEntries", "Reports routes for the route inventory (platform RouteInventory).", None,
    register=("lists every reports route once", [
        "Register API-RES-01 to 05, 07 and 08 as guarded routes with RouteInventory.assertGuardedOrPublic."]))
cls("ReportsRbacEntries", "Restricted reports actions for the direct-call matrix (platform RbacMatrix).", None,
    register=("lists the restricted actions once", [
        "Register the dashboard, customer list and record, certificate register, revoke and export actions with RbacMatrix.forEachRestrictedAction; every other role must be refused (AC-SEC-TEN03-26-01, 36-01, 37-01)."]))
cls("ReportsProbeEntries", "Reports resources for the cross-tenant probe (platform TenancyProbe).", None,
    register=("lists the resources once", [
        "Register the customer record, the certificate, the revoke action and the export by id with TenancyProbe.crossTenantRead; an id of another tenant must answer not found (AC-SEC-TEN03-36-02, 37-02, 36-08)."]))

# ---------------------------------------------------------------- front end (phase 2)
cls("DashboardRoute", "Route of the dashboard (phase 2).", None,
    render=("shows the page inside the console", ["Return DashboardPage; no logic and no data call here. The console shell is owned by nobody yet (LLD open point L-06): use the local copy named in the LLD."]))
cls("CustomersRoute", "Route of the customers page (phase 2).", None,
    render=("shows the page inside the console", ["Return CustomersPage; no logic and no data call here."]))
cls("CertificatesRoute", "Route of the certificates page (phase 2).", None,
    render=("shows the page inside the console", ["Return CertificatesPage; no logic and no data call here."]))
cls("AddressMap", "Console addresses (phase 2).", None,
    results=("gives the address of the dashboard", ["Return /results; every link to the page is built from this value."]),
    resultsCustomers=("gives the address of the customers page", ["Return /results/customers."]),
    resultsCertificates=("gives the address of the certificates page", ["Return /results/certificates."]))
cls("AssistantAnswersCard", "Assistant answers card of the dashboard.", None,
    render=("shows the shares of assistant answers", [
        "Show approved, language model and not answered shares as sent by the server; calculate nothing here.",
        "Link to the unanswered questions page of EPIC-CNT-03 using its address from AddressMap."]))
cls("FigureCards", "The six opening figures.", None,
    render=("shows registered, learning now, completed, certificates, pass rate, average score", [
        "Show each figure as sent; a tenant with no data shows zeros and a hint (state: no data yet); while loading show skeleton cards."]))
cls("GroupComparisonCard", "Pilot against control card.", None,
    render=("shows the two groups side by side", [
        "Show the figures of each group from the server answer; no figure is calculated on the page."]))
cls("PeriodSelect", "Period filter of the dashboard.", None,
    render=("shows the period choice", [
        "Offer the four periods of DashboardFields.periods; a change updates the address and so calls the dashboard again.",
        "The default is programme to date."]))
cls("useDashboard", "Query for the dashboard figures (API-RES-01).", None,
    query=("reads the figures for a period", [
        "Call DashboardService.read with the period and filters from the address; key = dashboard plus the filters; return figures, dealer rows, group comparison and assistant shares."]))
cls("DashboardService", "Call of the dashboard screen (API-RES-01).", None,
    read=("reads the dashboard", ["GET the dashboard route (API-RES-01) with the period through the shared api client; return typed figures."]))
cls("CustomersSearchBar", "Search and filters of the customer list.", None,
    render=("shows search, dealer and stage", [
        "Fields: search text, dealer, stage (Awareness, Education, Assessment, Completed); each change updates the address and is parsed by customerFilterSchema."]))
cls("SkippedQuestionsNote", "Note of skipped questions in a customer record.", None,
    render=("shows how many questions were skipped", [
        "Show the count sent by the server with the fixed rule that skipping counts as not correct (state: record with skipped questions); shown only when the count is above zero."]))
cls("useCertificates", "Query for the certificate register (API-RES-04).", None,
    query=("reads the register page", ["Call ReportsService.certificates with the filters from the address; return rows and counts (issued, valid, revoked)."]))
cls("useCustomerRecord", "Query for one customer record (API-RES-03).", None,
    query=("reads one record", ["Call ReportsService.customer with the customer id; keep the answer only while the panel is open; never write it to local storage."]))
cls("useCustomers", "Query for the customer list (API-RES-02).", None,
    query=("reads the page of customers", ["Call ReportsService.customers with the filters and the cursor from the address; return rows and the count."]))
cls("useExport", "Start and follow an export (API-RES-07, API-RES-08).", None,
    mutate=("starts the export", [
        "Call ReportsService.startExport with the report type, the filters of the page and an Idempotency-Key; show the 409 that names a running job."]),
    poll=("follows the export until it is ready", [
        "Call ReportsService.exportState every few seconds (suggested) until ready or failed; stop when the page closes.",
        "When ready, offer the short-lived address once; the file is never built on the page."]))
cls("useRevokeCertificate", "Mutation that revokes a certificate (API-RES-05).", None,
    mutate=("sends the revoke", [
        "Call ReportsService.revoke with the certificate id, the reason and an Idempotency-Key; on success refresh the register key.",
        "Return the conflict (already revoked) or the field error; the row changes only after the server answers."]))
cls("customerFilterSchema", "Checks the filters of the customer list.", None,
    parse=("reads search, dealer, stage from the address", [
        "Accept plain text up to the length limit and a stage from the fixed list; an unknown value is dropped; the server checks again."]))
cls("revokeSchema", "Checks the revoke reason.", None,
    parse=("checks the reason", [
        "At least 5 characters of plain text; the message names the minimum; the server checks again (RevokeReasonPolicy.assertReason)."]))
cls("ReportsService", "Calls of the results screens (API-RES-02 to 05, 07, 08).", None,
    customers=("reads the customer list", ["GET the customers route (API-RES-02) with filters and cursor through the shared api client."]),
    customer=("reads one customer record", ["GET the record route (API-RES-03) with the customer id; the answer carries the masked mobile number only."]),
    certificates=("reads the certificate register", ["GET the certificates route (API-RES-04) with filters and cursor."]),
    revoke=("revokes a certificate", ["POST the revoke route (API-RES-05) with the id, the reason and an Idempotency-Key."]),
    startExport=("starts an export", ["POST the exports route (API-RES-07) with the type, the filters and an Idempotency-Key; return the job id and the status path."]),
    exportState=("reads the export state", ["GET the export state route (API-RES-08); return the state and, when ready, the short-lived address."]))

# NOTES-END

Path(__file__).with_name("pseudo_ten03_notes.json").write_text(json.dumps(N, indent=1, ensure_ascii=False), encoding="utf-8")
print("notes for", len(N), "classes")
