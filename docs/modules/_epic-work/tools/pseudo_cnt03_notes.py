# -*- coding: utf-8 -*-
"""Text notes for the classes of EPIC-CNT-03 that the LLD steps tables do not describe.
Run:  python pseudo_cnt03_notes.py   -> writes pseudo_cnt03_notes.json (read by build_pseudo_cnt03.py --notes).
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
cls("VehicleModelController", "Thin door for the vehicle models of a tenant (internal; routes TBD-CNT03-02).", None,
    list=("lists the models", ["RouteGuard.canActivate with the content permission (role check); call VehicleModelService.list; answer through the transformer (suggested)."]),
    open=("opens one model with its hotspots", ["Role check; call VehicleModelService.find with the id from the path; another tenant's id gives not found (suggested)."]),
    create=("adds a model as Draft", ["Role check; StrictValidationPipe; IdempotencyInterceptor (a double click has no second effect); call VehicleModelService.create."]),
    save=("saves a model and its hotspots", ["Role check; StrictValidationPipe; IdempotencyInterceptor; call VehicleModelService.save (picture and hotspot rules run inside)."]),
    publish=("publishes a model", ["Role check; IdempotencyInterceptor; call VehicleModelService.publish; PublishPolicy decides whether this role may publish."]))
cls("ChatContentTransformer", "Builds the one body the chat reads and reads the body the chat sends back.", None,
    toContent=("builds the content body", ["Take the approved answers (question, text, code, topic in the language of the session) and the assistant settings (name, labels, switch, limit, waiting messages) and build one body.", "Leave out every field that is not in the contract; never include a draft, in-review or retired answer."]),
    fromReturned=("reads what the chat sends back", ["Read the session reference, the question, the answer and the flags; refuse a missing field; hand the masked question to UnansweredQuestionRecorder through ChatContentService.record."]))
cls("UnansweredListPolicy", "Checks the list query of the review page (API-CNT-22).", None,
    assertSort=("checks the sort name", ["SortFilterWhitelist.assertSort with the allowed names of the tab (count, last date, status); anything else is refused (list of allowed names)."]),
    assertFilter=("checks status and period", ["SortFilterWhitelist.assertFilter for status and period; refuse an unknown value."]),
    assertPage=("checks the page size", ["RequestLimitsPolicy.assertWithin refuses a page size over the limit; RateLimitGuard stays on the route."]))
cls("UnansweredTransitions", "Allowed moves of an unanswered question.", None,
    table=("gives the move table", ["ToReview to AddedAsDraft (resolve addAsAnswer), ToReview to NotRelevant (resolve notRelevant), ToReview to Flagged and Flagged to ToReview (flag); AddedAsDraft and NotRelevant are final, so a repeat is refused without change."]))
cls("UnansweredReviewService", "Lists, resolves and flags the questions the assistant could not answer.", None,
    resolve=("turns an item into a draft answer or marks it not relevant", ["Read the item of the tenant (another tenant: not found).", "StatusTransitionPolicy.assertAllowed with UnansweredTransitions.table; an item already resolved is refused without change.", "addAsAnswer: ApprovedAnswerService.create linked to the item (Draft). notRelevant: mark resolved with who and when.", "One TransactionHelper.run with AuditWriter.record (who, what, when)."]),
    flag=("sets or clears the safety flag on a model answer", ["Read the model answer of the tenant.", "FallbackReviewQueue.flag (EPIC-CUS-05) sets or clears the flag.", "SafetyNotifierPort.flagged on set (TBD-CNT03-05; stand-in does nothing).", "AuditWriter.record in the same transaction."]))
cls("VehicleTypeListAdapter", "Gives the question editor the vehicle types of the tenant (suggested).", None,
    allowed=("returns the allowed vehicle types", ["Return VehicleModelService.types for the tenant; the editor refuses a type not in the list (suggested)."]))
cls("ApprovedAnswerListPolicy", "Checks the list query of approved answers (API-CNT-18).", None,
    assertSort=("checks the sort name", ["SortFilterWhitelist.assertSort with the allowed names (code, topic, status, date); refuse any other."]),
    assertFilter=("checks status and topic", ["SortFilterWhitelist.assertFilter for status and topic; refuse an unknown value."]),
    assertPage=("checks the page size", ["RequestLimitsPolicy.assertWithin refuses a page size over the limit."]))
cls("ApprovedAnswerTransitions", "Allowed moves of an approved answer (section 4.2).", None,
    table=("gives the move table", ["Draft to InReview, InReview to Draft (returned), InReview to Approved, Approved to Draft (new version), and Draft, InReview or Approved to Retired; Retired is final."]))
cls("HotspotRules", "Checks the hotspots of a vehicle model.", None,
    assertHotspots=("checks positions, texts and count", ["Each x and y is between 0 and 100 percent.", "Each hotspot has text in both languages.", "The number of hotspots is within the limit (suggested)."]))
cls("AnswerChangeSummary", "Describes what changed between two versions of an answer for the audit entry.", None,
    between=("builds the old and new value", ["Compare question, text in each language, topic and status of the two versions; return the changed fields with old and new value, no more."]))
cls("AnswerLanguageCountSource", "Counts the answers that miss one language (for the language counter of CNT-01).", None,
    countMissing=("counts answers with a missing language", ["Count the approved or draft answers of the tenant whose English or Hindi text is empty; tenant from TenantContext.requireTenant."]))
cls("AnswerTemplatePartLoader", "Template part that loads the starting answers.", None,
    part=("names the part", ["Return the part name for the template loader of EPIC-CNT-01 (TBD-CNT03-03: template columns)."]))
cls("ApprovedAnswerQuery", "Reads approved answers for the list and the detail view.", None,
    open=("opens one answer with its versions", ["ApprovedAnswerRepository.findForTenant (another tenant: not found).", "ApprovedAnswerVersionRepository.listFor adds the versions; return the current and approved version."]))
cls("ApprovedAnswerReader", "The one reader of approved answers for the assistant and the customer window.", None,
    publishedPage=("returns one page of approved answers", ["Tenant from TenantContext.requireTenant, never a parameter.", "ApprovedAnswerRepository.listPublished with cursor and limit; status approved only; return the approved version text."]),
    find=("returns one approved answer", ["Read the answer of the tenant; return the approved version only when status is approved, else none."]))
cls("ApprovedAnswerService", "Creates, saves and retires approved answers.", None,
    retire=("retires an answer from any state", ["Read the answer of the tenant.", "In one transaction set Retired, keep every version, AuditWriter.record.", "The assistant stops using it at once because ApprovedAnswerReader returns approved answers only."]))
cls("VehicleModelPartLoader", "Template part that loads the starting vehicle models.", None,
    part=("names the part", ["Return the part name for the template loader of EPIC-CNT-01."]))
cls("VehicleModelService", "Keeps vehicle models and hotspots of a tenant.", None,
    list=("lists the models", ["VehicleModelRepository.listForTenant with the tenant condition; return name, type, status, picture and hotspot count."]),
    find=("reads one model with hotspots", ["VehicleModelRepository.findForTenant (another tenant: not found); HotspotRepository.listFor adds the hotspots."]),
    create=("adds a model as Draft", ["VehiclePictureRules.assertAccepted and HotspotRules.assertHotspots.", "In one transaction insert the model (Draft), HotspotRepository.replaceFor, AuditWriter.record."]),
    publish=("publishes a model", ["Read the model of the tenant; PublishPolicy.assertMayPublish.", "In one transaction set Published and AuditWriter.record with old and new status."]))
def comp(name, plain, steps):
    cls(name, plain, None, render=("draws it", steps))
comp("AddAsAnswerDialog", "Dialog that turns an unanswered question into a draft answer (CNT-32).", ["Show the question, text fields in English and Hindi and the topic; send through UnansweredApi.resolve with an idempotency key; show the saving, error and done states."])
comp("ApprovedAnswerDialog", "Dialog to add or edit an approved answer (TEN-31).", ["Show question, text in both languages, topic and status; check with ApprovedAnswerSchema; save through ApprovedAnswerApi with an idempotency key; keep the base version to meet a stale save."])
comp("ApprovedAnswerTable", "Table of approved answers (TEN-31).", ["Show code, question, topic, status and the video flags for each language; sort and search through ApprovedAnswerApi.list; show the empty state when there are none."])
comp("DeleteAnswerDialog", "Confirmation before an answer is retired (TEN-31).", ["Use ConfirmDialog (shared console set, open point L-06) to ask; on yes call ApprovedAnswerApi.remove; show the result."])
comp("ModelAnswerTable", "Table of language-model answers to review (CNT-32).", ["Show the masked text, language, date and flag; allow flag and clear through UnansweredApi.flag; show the empty state."])
comp("ReviewTabs", "Two tabs: unanswered questions and language-model answers (CNT-32).", ["Keep the active tab in the page state; switch between UnansweredTable and ModelAnswerTable."])
comp("UnansweredTable", "Table of unanswered questions (CNT-32).", ["Show masked question, count, last date, dealer and status; actions add as answer and not relevant call UnansweredApi.resolve; show the empty state."])
cls("ApprovedAnswerSchema", "Checks an approved answer before it is sent (TEN-31).", None,
    parse=("checks one answer form", ["Require question and text in the lengths of the contract and a topic from the list; refuse anything else with a field error; the server checks again."]))
cls("UnansweredSchema", "Checks the resolve form before it is sent (CNT-32).", None,
    parse=("checks the resolve form", ["Accept addAsAnswer with text and topic, or notRelevant; refuse anything else with a field error; the server checks again."]))
cls("ApprovedAnswerApi", "The calls of the approved answers panel (API-CNT-18 to 21).", None,
    list=("reads a page", ["GET the list route with search, sort and cursor through the shared api client; return typed rows."]),
    create=("adds an answer", ["POST the create route (API-CNT-19) with an Idempotency-Key; return the Draft."]),
    save=("saves an answer", ["PUT the update route (API-CNT-20) with the base version and an Idempotency-Key."]),
    remove=("retires an answer", ["DELETE the route (API-CNT-21); expect 204."]))
cls("UnansweredApi", "The calls of the review page (API-CNT-22 to 24).", None,
    list=("reads a tab", ["GET the list route (API-CNT-22) with tab, sort, filter and cursor."]),
    resolve=("resolves an item", ["POST the resolve route (API-CNT-23) with the action and an Idempotency-Key."]),
    flag=("flags a model answer", ["POST the flag route (API-CNT-24) with flagged true or false and an Idempotency-Key."]))
cls("AssistantSettingsApi", "The calls of the assistant settings page (API-SET-05 and 06, EPIC-TEN-01).", None,
    read=("reads the settings", ["GET the settings route (API-SET-05) through the shared api client."]),
    save=("saves the settings", ["PUT the settings route (API-SET-06) with an Idempotency-Key; field checks are on the server."]))

# NOTES-END

Path(__file__).with_name("pseudo_cnt03_notes.json").write_text(json.dumps(N, indent=1, ensure_ascii=False), encoding="utf-8")
print("notes for", len(N), "classes")
