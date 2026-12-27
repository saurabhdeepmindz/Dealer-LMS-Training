# -*- coding: utf-8 -*-
"""Text notes for the classes of EPIC-TEN-01 that the LLD steps tables do not describe.
Run:  python pseudo_ten01_notes.py   -> writes pseudo_ten01_notes.json (read by build_pseudo_ten01.py --notes).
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
cls("ContrastPolicy", "Measures and checks the contrast of the brand colour with white text (AC-SEC-TEN01-33-03).", None,
    ratio=("measures the contrast of a colour with white", [
        "Read the six-digit colour code; compute the relative luminance of the colour and of white as the web accessibility rule defines it; return (1.05) divided by (luminance of the colour + 0.05) (suggested: the standard WCAG formula).",
        "Contrast is measured against white text only (point P-8)."]),
    assertReadable=("refuses a colour that is too light", [
        "First check the format of the code (six hexadecimal digits); a wrong format is a field error.",
        "Then call ratio; below 4.5 to 1 throw ValidationFailedException with a field error that carries the measured value (HF state: colour too light for white text).",
        "The server measures again whatever the page showed."]))
cls("AssistantSettingsService", None, None,
    read=("reads the assistant settings", [
        "Read the tenant from the context (TenantContext.requireTenant); read the row through AssistantSettingsRepository.read or the defaults when none is set.",
        "Return name, labels, picture id, switch, monthly limit, suggested questions and the version (API-SET-05)."]))
cls("AvatarMessageService", None, None,
    restore=("puts the standard wording back", [
        "For the key and language sent with restore, copy the wording from StandardAvatarMessages.standardFor into the row to be saved.",
        "Hand the result to SettingsSaveService.save like a normal change so that it is versioned and audited (API-SET-08)."]))
cls("TenantSettingsReader", None, None,
    read=("reads one area", [
        "Call branding, programme, messages or assistant by the area name; refuse a name not on the list.",
        "Used by the assessment settings reader (LLD-EPIC-CUS-06) and by the limits epic."]),
    hasSaved=("says whether a tenant has saved its minimum set", [
        "Read the active rows of branding and programme settings; return true when both exist.",
        "It is the read side of TenantMinimumSetReaderPort (LLD-EPIC-PLT-02)."]),
    lookFor=("gives the look of the tenant", [
        "Return name, colour, logo short address and language order from TenantSettingsReader.branding (TenantSettingsPort of LLD-EPIC-CUS-01)."]),
    sessionTimes=("gives the idle and notice seconds", [
        "Return the two values from TenantSettingsReader.programme (TenantSettingsPort of LLD-EPIC-CUS-01)."]),
    retentionDays=("gives the days personal data is kept", [
        "No field exists in the contract (point P-10): return the platform default until a setting is added (TBD for the owner)."]))
cls("StandardAvatarMessages", "The standard wording of the fourteen avatar messages in English and Hindi.", None,
    standardFor=("returns the standard wording of one message", [
        "Look up the key and language in the file; an unknown key or language is an error, never an empty text."]),
    keys=("lists the fourteen keys", [
        "Return the fourteen keys in the order of the HF page (suggested); the count is checked by a test."]))
cls("SettingsRouteEntries", "Settings routes for the route inventory (platform RouteInventory).", None,
    register=("lists every settings route once", [
        "Register API-SET-01 to API-SET-08 as guarded routes with RouteInventory.assertGuardedOrPublic; a route not on the list fails the build."]))
cls("SettingsRbacEntries", "Restricted settings actions for the direct-call matrix (platform RbacMatrix).", None,
    register=("lists the restricted actions once", [
        "Register read and save of branding, programme settings, avatar messages and assistant settings with RbacMatrix.forEachRestrictedAction; every other role must be refused (AC-SEC-TEN01-33-01, 34-01).",
        "The Content Owner is allowed on the message wording only (point P-9)."]))
cls("SettingsProbeEntries", "Settings resources for the cross-tenant probe (platform TenancyProbe).", None,
    register=("lists the settings resources once", [
        "Register read and save of each area with TenancyProbe.crossTenantRead: tenant A must not read or change the settings of tenant B."]))

# ---------------------------------------------------------------- front end (phase 2)
cls("BrandingRoute", "Route of the branding page (phase 2).", None,
    render=("shows the page inside the console", ["Return BrandingPage; no logic and no data call here. The console shell is owned by nobody yet (LLD open point L-06): use the local copy named in the LLD."]))
cls("ProgrammeSettingsRoute", "Route of the programme settings page (phase 2).", None,
    render=("shows the page inside the console", ["Return ProgrammeSettingsPage; no logic and no data call here."]))
cls("AddressMap", "Console addresses (phase 2).", None,
    settingsBranding=("gives the address of the branding page", ["Return /settings/branding; every link to the page is built from this value."]),
    settingsProgramme=("gives the address of the programme settings page", ["Return /settings/programme; every link to the page is built from this value."]))
cls("BrandingForm", "Fields of the branding page (names, wording, language).", None,
    render=("shows the branding fields", [
        "Show tenant name, programme name, certificate title and wording with its placeholders, and the language order; fields are bound to the form with brandingSchema.",
        "Every value is shown as text through OutputEncoder.render; a field error from the server is shown beside its field (state: a field is not valid)."]))
cls("DiscardChangesDialog", "Asks before changes are thrown away.", None,
    render=("shows the confirm dialog", [
        "Use the shared ConfirmDialog when it exists (owned by nobody yet, L-06); otherwise the local copy named in the LLD.",
        "Keep editing leaves the draft as it is; Discard resets the form to the values read from the server."]))
cls("AvatarWindowSection", "Avatar window block of the programme settings page.", None,
    render=("shows suggested questions shown and voice length", [
        "Fields from ProgrammeSettingsResponseDto; limits come from the server, never fixed on the page.",
        "Wrong values are shown beside the field and nothing is marked saved."]))
cls("AcceptedQuestionsSection", "The four limits of the questions the window accepts.", None,
    render=("shows the four limits", [
        "Show each limit with its allowed range as sent by the server; a value outside the range is a field error and nothing is marked saved."]))
cls("IdleSessionSection", "Idle session block.", None,
    render=("shows idle and notice seconds", [
        "Two number fields with the range of the HF page; the server checks again (ProgrammeSettingsPolicy.assertValid)."]))
cls("LanguagesSection", "Languages block.", None,
    render=("shows the languages", [
        "Show English and Hindi; the language shown first is a choice; Hinglish is saved when sent but not drawn (point P-7)."]))
cls("OrderCertificateSection", "Order of stages and certificate block.", None,
    render=("shows the unlock order and the certificate switches", [
        "The unlock order is a permutation of the three stages (Awareness, Education, Assessment); the server refuses anything else.",
        "Skipping counts as not correct: shown as a fixed rule, not a setting."]))
cls("SaveBar", "Bar with Discard changes and Save settings.", None,
    render=("shows the unsaved bar", [
        "Show the bar only while the form differs from the saved values (state: unsaved changes); Save is disabled while saving.",
        "The saved notice appears only after both calls succeeded (point P-6)."]))
cls("useAvatarMessages", "Hooks for the fourteen messages (API-SET-07, API-SET-08).", None,
    query=("reads the messages", ["Call TenantSettingsService.messages; key = messages; keep the version for the save."]),
    mutate=("saves or restores messages", [
        "Call TenantSettingsService.saveMessages with the version read and an Idempotency-Key; a restore sends the key and language only.",
        "A conflict (409) or field errors are returned to the page; nothing is marked saved."]))
cls("useBranding", "Query for the branding (API-SET-01).", None,
    query=("reads the branding", ["Call TenantSettingsService.branding; key = branding; keep the version for the save."]))
cls("useProgrammeSettings", "Query for the programme settings (API-SET-03).", None,
    query=("reads the programme settings", ["Call TenantSettingsService.programme; key = programme settings; keep the version and the question counts."]))
cls("useSaveBranding", "Mutation that saves the branding (API-SET-02).", None,
    mutate=("sends the branding", [
        "Call TenantSettingsService.saveBranding with the version read and an Idempotency-Key.",
        "On success refresh the branding key; on a conflict or field errors return them and mark nothing saved."]))
cls("useSaveProgrammeSettings", "Mutation that saves the programme settings (API-SET-04).", None,
    mutate=("sends the programme settings", [
        "Call TenantSettingsService.saveProgramme with the version read and an Idempotency-Key; the messages are sent first (point P-6).",
        "Return every wrong field of the server answer; mark nothing saved when any call fails."]))
cls("brandingSchema", "Checks the branding form.", None,
    parse=("checks names, wording and colour", [
        "Names and wording are plain text within length limits; the colour is six hexadecimal digits; the wording holds only the placeholders name, programme and tenant.",
        "The server checks again, including the contrast."]))
cls("programmeSettingsSchema", "Checks the programme settings form.", None,
    parse=("checks every value", [
        "Pass mark 1 to 10, idle and notice seconds in the range of the HF page, limits in their ranges, unlock order a permutation of the three stages; collect every wrong field, not only the first.",
        "The server checks again."]))
cls("TenantSettingsService", "Calls of the settings pages (API-SET-01 to 04, 07, 08).", None,
    branding=("reads the branding", ["GET the branding route (API-SET-01) through the shared api client; return typed values and the version."]),
    saveBranding=("saves the branding", ["PUT the branding route (API-SET-02) with the values, the version and an Idempotency-Key; return the saved values."]),
    programme=("reads the programme settings", ["GET the programme route (API-SET-03); return values, question counts, translation status and version."]),
    saveProgramme=("saves the programme settings", ["PUT the programme route (API-SET-04) with the values, the version and an Idempotency-Key."]),
    messages=("reads the fourteen messages", ["GET the messages route (API-SET-07); return the messages with the changed flag and version."]),
    saveMessages=("saves or restores messages", ["PUT the messages route (API-SET-08) with the texts or the restore request, the version and an Idempotency-Key."]))
cls("ContrastMeter", "Measures contrast on the page for comfort only.", None,
    ratio=("measures the contrast with white", [
        "Same formula as ContrastPolicy.ratio on the server; the page shows the figure and a warning below 4.5 to 1.",
        "The server measures again and decides (AC-SEC-TEN01-33-03)."]))

# NOTES-END

Path(__file__).with_name("pseudo_ten01_notes.json").write_text(json.dumps(N, indent=1, ensure_ascii=False), encoding="utf-8")
print("notes for", len(N), "classes")
