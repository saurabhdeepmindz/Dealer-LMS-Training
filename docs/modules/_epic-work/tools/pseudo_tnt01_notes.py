# -*- coding: utf-8 -*-
"""Text notes for the classes of EPIC-TNT-01 that the LLD steps tables do not describe.
Run:  python pseudo_tnt01_notes.py   -> writes pseudo_tnt01_notes.json (read by build_pseudo_tnt01.py --notes).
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
cls("TenantTransitions", "The one table of allowed tenant state changes, given to StatusTransitionPolicy as data.",
    table=("lists the allowed changes", [
        "Active to Suspended (suspend), Suspended to Active (reactivate), Active to Offboarded and Suspended to Offboarded (offboard, to confirm); every other pair is not allowed.",
        "Offboarded is final: no change leaves it (AC-SEC-TNT01-44-02). The table is data; no state name is written in a service."]))
cls("ReasonTextPolicy", "Cleans the reason typed for a suspend or an offboard.",
    clean=("returns the reason as plain text", [
        "Trim, refuse empty text and text longer than the reason length of TenantsConfig; keep markup as text (it is encoded on output).",
        "Remove line breaks from the version written to log lines (SafeHeaderValue.clean and LogMasker); the stored reason keeps its text (AC-SEC-TNT01-44-05)."]))
cls("RetentionPolicy", "Works out the date the customer data of an offboarded tenant is deleted.",
    deletionDate=("returns the deletion date", [
        "Add the retention days of TenantsConfig (90 assumed until the owner decides Q-020, TBD-TNT01-05) to the offboarding date; return the date only."]))
cls("ShortCodePolicy", "Rules of the tenant short code.",
    assertFormat=("refuses a short code of the wrong shape", [
        "Letters only, length from TenantsConfig (3 to 6); a wrong code throws ValidationFailedException naming the field short code; nothing is saved (AC-SEC-TNT01-43-02)."]),
    assertFree=("refuses a short code that is taken", [
        "Look up the code ignoring case (TenantRepository.findByShortCode); when found throw ShortCodeTakenException (SHORT_CODE_TAKEN) with the name of the owner tenant."]),
    matches=("compares a typed code with the real code", [
        "Compare the typed text with the stored code ignoring case and surrounding spaces; return true or false; used by offboarding as the typed confirmation."]))
cls("TenantDataEraser", "Deletes the customer data and keys of an offboarded tenant, step by step.", None,
    markDeleted=("marks the tenant as deleted", [
        "Set deletedAt on the offboarding record; the record and the history stay (only the customer data goes); AuditWriter.record the result; running again changes nothing."]))
cls("TenantQueryService", "Reads the tenant list and the summary tiles.", None,
    tiles=("returns the counts for the summary tiles", [
        "TenantRepository.countByState for Active, Suspended, Offboarded and TenantFootprintPort.countsFor the customers across tenants; numbers only (TBD-TNT01-02: the tiles come from the list answer)."]))
cls("TenantRegistrationService", "Creates the tenant row and its first state.", None,
    register=("writes the tenant record", [
        "Inside the caller's transaction: ShortCodePolicy.assertFormat and assertFree; TenantRepository.insert with state Active, region and language; return the tenant id.",
        "No write outside the transaction; the caller adds history, programme and first administrator."]))
cls("TenantStateReader", "Reads the state of a tenant for other libraries (cached briefly).",
    stateOf=("returns the state of a tenant", [
        "Read the state through the short cache (suggested 30 seconds, to confirm); an unknown tenant or an error returns 'not open' (fail closed, AC-SEC-TNT01-X-01).",
        "The cache entry is cleared on every state change."]),
    exists=("tells whether a tenant exists", ["Return true when the tenant row exists; used by TNT-02 before a mapping or a limit."]),
    listPage=("returns one page of tenants for other libraries", ["Return tenant id, name and state for the page asked, with the platform page limits; no customer data."]))
cls("TenantRbacMatrix", "Entries of the tenant routes for the permission matrix test.",
    register=("adds the tenant routes to the permission matrix", [
        "Add API-PLT-01 to 06 with permission platform.tenants.*: allowed for Platform Administrator only; every other role and no session are refused with the standard error and a security-log entry (AC-SEC-TNT01-42-02)."]))
cls("TenantOffboardingRunbook", "Runbook for the deletion of an offboarded tenant's data.", [
    "Write the order of the steps: stop access, wait for the deletion date, run OffboardingDeletionJob, check every erasure step is done.",
    "Write how long backups keep data (set by the platform foundation) and how to prove deletion: the step list, the audit entry and the record that stays.",
    "Mark the retention days as to confirm (TBD-TNT01-05)."])

# ---------------------------------------------------------------- front end (phase 2)
cls("TenantsListRoute", "Route file of the tenants list (PLT-42, phase 2); a thin wrapper.", ["Return TenantsListPage only; no logic here (F1)."])
cls("CreateTenantRoute", "Route file of the create-tenant wizard (PLT-43, phase 2); a thin wrapper.", ["Return CreateTenantWizard only; no logic here (F1)."])
cls("TenantDetailRoute", "Route file of the tenant details (PLT-44, phase 2); a thin wrapper.", [
    "Read tenantId from the path and pass it to TenantDetailPage; an unknown id is shown as not found by the server answer (no logic here, F1)."])
fe("TenantsListPage", "Tenants list page (PLT-42, phase 2): states main, no tenants yet, loading, suspend dialog.", [
    "Draw the page head with Create a tenant, TenantSummaryTiles, the toolbar (search and state filter, sent to the server) and TenantsTable.",
    "Data from useTenants; skeleton rows while loading; empty block when no tenant."])
fe("TenantSummaryTiles", "Summary tiles: Active, Suspended, Offboarded and customers across tenants.", [
    "Show the four numbers from the list answer as text; no calculation in the page."])
cls("SuspendDialog", "Modal 'Suspend' shared by the list and the details page (phase 2).", None,
    render=("draws the suspend dialog", ["Show the tenant name (OutputEncoder), the reason field and the two buttons; the reason length comes from the server answer."]))
fe("CompanyStep", "Step 1 of the wizard: company fields and short code.", [
    "Draw company name, short code, region and language; show the error text under the field from createTenantSchema or the server answer; the short code is shown in capitals only for display."])
fe("ProgrammeStep", "Step 2 of the wizard: programme name and default models choice.", [
    "Draw the programme name and the choice 'platform default models'; an own set is picked later (EPIC-TNT-02)."])
fe("FirstAdminStep", "Step 3 of the wizard: first administrator.", [
    "Draw the administrator name and work e-mail; the e-mail is shown only here and on the review."])
fe("ReviewStep", "Step 4 of the wizard: review and create.", [
    "Show all entered values as text through OutputEncoder with a Create button; the button is disabled while sending."])
fe("CreateResultNotice", "Alert after create: created, invitation e-mail failed, duplicate short code.", [
    "Choose the text from the result or the error code (SHORT_CODE_TAKEN shows the owner's name as text); the failed-e-mail state shows a Resend button that calls useCreateTenant.resendInvitation."])
cls("CreateTenantWizard", "Four-step wizard to create a tenant (PLT-43, phase 2): states main, invitation e-mail could not be sent, duplicate short code, tenant created.", None,
    render=("draws the step navigation and the current step", [
        "Draw the step navigation (Company, Programme, First administrator, Review) and the current step component; step state is local (F9)."]),
    next=("moves to the next step", [
        "Validate the current step with createTenantSchema; when valid go to the next step, else show the field errors; Back keeps the entered values."]))
fe("HistoryTable", "History table of one tenant (PLT-44, phase 2).", [
    "Show date, who, change and reason for each history row; reasons and names as text through OutputEncoder."])
fe("TenantDetailsCard", "Details card of one tenant (PLT-44, phase 2).", [
    "Show company, short code, programme, counts, models and usage as text; links open PLT-45 and PLT-46 (EPIC-TNT-02)."])
cls("OffboardDialog", "Modal to offboard a tenant in two steps (PLT-44, phase 2).", None,
    render=("draws the two steps", [
        "Step 1: warning text, the deletion date from the server (TBD-TNT01-05) and the reason field; step 2: type the short code to confirm."]),
    confirmStep1=("moves from step 1 to step 2", [
        "Validate the reason with offboardSchema; when valid show step 2; nothing is sent yet."]))
cls("useCreateTenant", "Creates a tenant and resends the first invitation (phase 2).", None,
    create=("creates a tenant", ["Call TenantsApi.create with a new Idempotency-Key; return created or the standard error code (SHORT_CODE_TAKEN); on success refresh useTenants."]),
    resendInvitation=("sends the invitation again", ["Call the resend operation API-ACC-03 of EPIC-STF-01 (UsersApi.resend of LLD-EPIC-STF-01) with a new Idempotency-Key."]))
cls("useOffboardTenant", "Offboards a tenant (phase 2).", ["Call TenantsApi.offboard with the reason, the typed short code and a new Idempotency-Key; on success refresh useTenant and useTenants; return the error code on failure."])
cls("useReactivateTenant", "Reactivates a tenant (phase 2).", ["Call TenantsApi.reactivate with a new Idempotency-Key; on success refresh useTenants and useTenant."])
cls("useSuspendTenant", "Suspends a tenant (phase 2).", ["Call TenantsApi.suspend with the reason and a new Idempotency-Key; on success refresh useTenants and useTenant."])
cls("useTenant", "Reads one tenant with its history (phase 2).", ["Call TenantsApi.read with the tenant id through the shared query client; return loading, error, data."])
cls("useTenants", "Reads the tenants list (phase 2).", ["Call TenantsApi.list with page, search, state filter and sort through the shared query client; server paged; return rows, tiles, loading, error."])
cls("createTenantSchema", "Checks the create-tenant form per step.", None,
    parse=("checks the fields of one step", [
        "Company name required; short code letters only, 3 to 6; region and language from the lists; programme name required; administrator name and e-mail shape; return field errors; the server checks again."]))
cls("offboardSchema", "Checks the offboard form.", None,
    parse=("checks the reason and the typed code", ["Reason required and within the length; typed short code required (compared with the real code by the server, ignoring case)."]))
cls("TenantsApi", "The calls of the tenant screens (phase 2).", None,
    list=("calls API-PLT-01", ["GET tenants with page, search, state filter and sort."]),
    create=("calls API-PLT-02", ["POST the tenant with an Idempotency-Key; the answer says whether the invitation e-mail was sent."]),
    read=("calls API-PLT-03", ["GET one tenant with its history."]),
    suspend=("calls API-PLT-04", ["POST suspend with the reason and an Idempotency-Key."]),
    reactivate=("calls API-PLT-05", ["POST reactivate with an Idempotency-Key."]),
    offboard=("calls API-PLT-06", ["POST offboard with the reason, the typed short code and an Idempotency-Key."]))

# NOTES-END

Path(__file__).with_name("pseudo_tnt01_notes.json").write_text(json.dumps(N, indent=1, ensure_ascii=False), encoding="utf-8")
print("notes for", len(N), "classes")
