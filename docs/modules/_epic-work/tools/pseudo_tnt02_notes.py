# -*- coding: utf-8 -*-
"""Text notes for the classes of EPIC-TNT-02 that the LLD steps tables do not describe.
Run:  python pseudo_tnt02_notes.py   -> writes pseudo_tnt02_notes.json (read by build_pseudo_tnt02.py --notes).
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
cls("ChatPolicyController", "Route of the chat's three calls (TBD-Future transport, TBD-TNT02-02); signed calls only.",
    session=("returns the active set, the voice length and the switches", [
        "Check the signature with SignatureGuard (SignatureVerifier and ReplayGuard of the platform); refuse an unsigned or replayed call.",
        "Take the tenant from the verified chat session; call ChatPolicyService.session; return names and numbers only, never a provider key."]),
    mayUse=("tells whether the chat may use a capability", [
        "Check the signature as above; call ChatPolicyService.mayUse with tenant and capability from the session; any failure answers 'not allowed' for the paid capabilities (fail closed)."]),
    reportUse=("receives one use from the chat", [
        "Check the signature as above; the body carries use id, capability, engine and amount only; call ChatPolicyService.reportUse once; a use id seen before gives the first answer."]))
cls("LimitValuePolicy", "Checks the limit fields of a tenant.",
    assertValid=("refuses a limit value that is out of range", [
        "Each present field (assistant questions, model calls, speech minutes) is a whole number from 0 up; null clears a limit.",
        "The voice length is a whole number of seconds from 30 to 1800; switches are true or false; collect every wrong field into one ValidationFailedException (field error list)."]))
cls("ModelSetPolicy", "Checks that a model set is complete and valid.",
    assertValid=("refuses a set with a missing or unknown part", [
        "All four parts (speech to text, language model, text to speech, avatar) must exist in the active catalogue; the voice length is a whole number from 30 to 1800.",
        "Throw ValidationFailedException with the field names; a key from the body never decides the catalogue (AC-SEC-TNT02-45-01)."]))
cls("UsagePeriodPolicy", "Turns a period word into a month and a reset date.",
    resolve=("returns the month asked for", [
        "Accept 'this' or 'last' only (anything else is refused by the whitelist); return the first day of that month in the platform time zone (suggested UTC, to confirm)."]),
    resetDate=("returns the date the counters start again", [
        "Return the first day of the next month at 00:00 in the same time zone; the tenant page shows it with a reached limit."]))
cls("LimitSnapshotCache", "Keeps one limits snapshot per tenant for the limit checker.",
    get=("returns the limits of a tenant", [
        "Read the snapshot from the cache; when missing read TenantLimitService.read and store it with a short life (suggested 60 seconds, to confirm); return null limits as 'no limit'."]),
    invalidate=("drops the snapshot of a tenant", [
        "Delete the cache entry of the tenant; called by TenantLimitService.set after the commit so the next check sees the new values."]))
cls("LiveCounter", "Fast counter per tenant, capability and month.",
    increment=("adds one use to the counter", [
        "Add the amount to the cache counter of tenant, capability and month; called only after the commit (TransactionHelper.afterCommit)."]),
    read=("reads the counter", [
        "Return the cache value; when the entry is missing call rebuild once and return the result."]),
    rebuild=("builds the counter again from the records", [
        "Sum the usage records of the month (UsageRecordRepository.sumByMonth) and set the counter; running again gives the same number."]))
cls("ModelCatalogueService", "Reads the model catalogue and the platform default set; saves the default.",
    readCatalogue=("returns the active catalogue", ["Read the active catalogue items (name, part, tier) from the catalogue repository; text only."]),
    readDefault=("returns the platform default set", ["Read the default set and its version; the version is returned so a save can be compared."]))
cls("TenantLimitService", "Reads and sets the limits of one tenant.", None,
    read=("returns limits, switches and voice length", [
        "Read the tenant limit row (TenantLimitRepository); no row means no limit, switches at their defaults (suggested off, to confirm); return the version."]))
cls("TenantModelMappingService", "Maps a tenant to the default set or an own set.", None,
    read=("returns the active set of a tenant", [
        "Read the mapping row; mode 'platform default' returns the default set (ModelCatalogueService.readDefault), mode 'own set' returns the tenant's parts; never return a key, only the key-present flags."]))
cls("TenantProviderKeyStore", "Keeps provider keys in the secrets store; the table keeps path and last four characters.",
    put=("stores one provider key", [
        "Write the key to the secrets store under the tenant path; save only secret_path and the last four characters in tenant_provider_key_ref.",
        "The key never reaches a log (MaskedLogger), an audit entry or an answer."]),
    flags=("tells which keys are present", [
        "Read tenant_provider_key_ref and return provider and present true or false; never the path or the last four."]))
cls("UsageMeter", "The only way a use is counted.", None,
    liveCount=("returns the live count of a capability", [
        "Return LiveCounter.read for tenant, capability and the current month."]))
cls("UsageReportService", "Builds usage against limits.", None,
    forTenant=("returns counts and limits of one tenant for a month", [
        "Read the month's counts (MonthlyCountRepository) and the limits (TenantLimitService.read) for the tenant from the session or the caller; add percent and state from UsageStateCalculator."]))
cls("UsageStateCalculator", "Percent, amount left and state of a count against a limit.",
    stateOf=("returns within, over 80 or reached", [
        "No limit gives 'no limit set'; percent below 80 gives within; 80 up to below 100 gives over 80; 100 or more gives reached."]),
    percent=("returns the percent used", [
        "Count divided by limit times 100, rounded down to a whole number; a limit of 0 counts as reached when the count is 0 or more (to confirm)."]))
cls("ModelCatalogueSeed", "Inserts the first catalogue items and the platform default set.",
    run=("writes the first catalogue rows if missing", [
        "Insert catalogue items for the four parts (names to confirm) and one platform default set; running twice changes nothing; no provider key is seeded."]))

# ---------------------------------------------------------------- front end (phase 2)
cls("TenantUsageRoute", "Route file of the tenant usage page (TEN-38, phase 2); a thin wrapper.", [
    "Return TenantUsagePage only; no logic here (F1)."])
cls("LimitsUsageRoute", "Route file of the limits and usage page (PLT-46, phase 2); a thin wrapper.", [
    "Return LimitsUsagePage only; no logic here (F1)."])
cls("DefaultSetCard", "Card 'Platform default set' with four pickers and the voice length (PLT-45, phase 2).", None,
    render=("draws the pickers and the voice length", [
        "Draw four pickers fed by the catalogue (useModels) and the voice length field; names through OutputEncoder; unsaved-changes state while the form differs from the saved set."]),
    save=("saves the default set", [
        "Validate with defaultSetSchema; call useSaveDefault with a new Idempotency-Key and the version read earlier; on 409 reload and tell the person."]))
fe("ModelsAvatarPage", "Models and avatar page (PLT-45, phase 2): states main, unsaved changes, voice length out of range, mapping drawer.", [
    "Draw DefaultSetCard, the unsaved-changes bar with Discard and Save defaults, and TenantMappingTable.",
    "Data from useModels; leaving the page with unsaved changes asks first."])
cls("MappingDrawer", "Drawer to change the model mapping of one tenant (phase 2).", None,
    render=("draws the mapping choice", [
        "Show the tenant name (OutputEncoder) and the choice platform default or own set; own pick list and key entry are not drawn (TBD-TNT02-04), so show them as stand-in fields marked to confirm."]),
    submit=("sends the mapping", [
        "Call useMapTenant.map with a new Idempotency-Key and the version; a key typed here goes only to the server and is never kept in the page state after the call."]))
fe("LimitsUsagePage", "Limits and usage page for all tenants (PLT-46, phase 2): states main, over 100 percent, no limit set, loading, set limits drawer.", [
    "Draw the alert from the response flags, the toolbar (search, month; Export is TBD-TNT02-01), UsageTable and LimitsDrawer.",
    "Data from useLimits; skeleton rows while loading."])
cls("LimitsDrawer", "Drawer 'set limits' with switches (PLT-46, phase 2).", None,
    render=("draws the limit fields and switches", [
        "Draw the three limit fields, the two switches and the voice length, filled from the row; empty means no limit."]),
    submit=("sends the limits", [
        "Validate with limitsSchema; call useSaveLimits with a new Idempotency-Key and the version; on 409 reload."]))
cls("useLimits", "Reads usage against limits for all tenants (phase 2).", ["Call LimitsApi.list with page, search and month through the shared query client; server paged; return loading, error, data."])
cls("useSaveLimits", "Saves the limits of one tenant (phase 2).", ["Call LimitsApi.setLimits with a new Idempotency-Key and the version; on success refresh useLimits; return the error code on failure."])
cls("useMapTenant", "Maps a tenant to a model set (phase 2).", ["Call ModelsApi.mapTenant with a new Idempotency-Key; on success refresh useModels."])
cls("useModels", "Reads the catalogue, the default set and the tenant mappings (phase 2).", ["Call ModelsApi.catalogue through the shared query client; return catalogue, default with version, tenants with mode, loading, error."])
cls("useSaveDefault", "Saves the platform default set (phase 2).", ["Call ModelsApi.saveDefault with a new Idempotency-Key and the version; on success refresh useModels; on 409 return the conflict."])
cls("defaultSetSchema", "Checks the default set form.", None,
    parse=("checks the four parts and the length", ["Four parts chosen from the catalogue; voice length a whole number 30 to 1800 (shows 'voice length out of range'); return field errors."]))
cls("limitsSchema", "Checks the limits form.", None,
    parse=("checks the limit fields", ["Whole numbers from 0 up; empty clears a limit; voice length 30 to 1800; return field errors; the server checks again."]))
cls("LimitsApi", "The calls of the limits and usage page (phase 2).", None,
    list=("calls API-PLT-10", ["GET usage against limits with page, search and month through the shared api client."]),
    setLimits=("calls API-PLT-11", ["PUT the limits of one tenant with the version and an Idempotency-Key."]))
cls("ModelsApi", "The calls of the models page (phase 2).", None,
    catalogue=("calls API-PLT-07", ["GET the catalogue, the default set and the tenant mappings."]),
    saveDefault=("calls API-PLT-08", ["PUT the default set with the version and an Idempotency-Key."]),
    mapTenant=("calls API-PLT-09", ["PUT the mapping of one tenant with the version and an Idempotency-Key; provider keys go in the body only."]))
cls("RequestChangeDialog", "Dialog 'Request a change' (TEN-38, phase 2).", None,
    render=("draws the request form", ["Draw capability, wanted number and reason; the platform contact name is TBD-TNT02-03 (not shown)."]),
    submit=("sends the request", [
        "Validate with changeRequestSchema; call useRequestChange.send with a new Idempotency-Key; disable the button while sending; show the reason back as text through OutputEncoder."]))
fe("UsageCard", "Card of one capability with its bar (TEN-38, phase 2).", [
    "Show capability name, used, limit, percent and left from the props; bar normal below 80 percent, warning from 80, over at 100; 'Ask for more' opens RequestChangeDialog."])
cls("useRequestChange", "Sends a limit change request (phase 2).", ["Call UsageApi.requestChange with a new Idempotency-Key; return the standard error code on failure."])
cls("useTenantUsage", "Reads the tenant's own usage (phase 2).", ["Call UsageApi.read with the period; the tenant comes from the session, never from the page; return loading, error, data."])
cls("changeRequestSchema", "Checks the change request form.", None,
    parse=("checks capability, number and reason", ["Capability from the list; whole number above 0; reason not empty and up to the server limit; return field errors."]))
cls("UsageApi", "The calls of the tenant usage page (phase 2).", None,
    read=("calls API-RES-06", ["GET own usage for this month or last month; no tenant id is sent."]),
    requestChange=("calls API-SET-09", ["POST the change request with an Idempotency-Key."]))

# NOTES-END

Path(__file__).with_name("pseudo_tnt02_notes.json").write_text(json.dumps(N, indent=1, ensure_ascii=False), encoding="utf-8")
print("notes for", len(N), "classes")
