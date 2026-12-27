# -*- coding: utf-8 -*-
"""Text notes for classes of EPIC-CUS-03 that the LLD steps tables do not describe. Run: python pseudo_cus03_notes.py"""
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



# ---- EPIC-CUS-03 back end
cls("LearningLimits", None, None, listLimits=("lists the limits of the learning routes", [
    "Return the page-size and search-length limits read through SecurityConfig (page size 100, search 50 characters).",
    "Used by RequestLimitsPolicy and SortFilterWhitelist; no limit is written in a controller."]))
cls("TipLanguagePicker", None, None, pick=("chooses the text of a tip in the customer's language", [
    "Take the tip texts by language and the customer language.",
    "Return the text in that language; when it is missing fall back to the tenant default language.",
    "Never return an empty text when any language has one."]))
cls("ModuleSwitchPolicy", None, None, isOn=("tells whether a module is on for the tenant", [
    "Read the module switches of the tenant through ProgrammeSettingsPort.read.",
    "Return true only when the switch is on; a missing switch is off (fail closed)."]))
cls("StageUnlockPolicy", None, None, openStages=("works out which stages are open", [
    "Take the visible stages in the tenant order and the stage states.",
    "The first stage is open; a later stage is open only when the one before it is done.",
    "Return the open stage ids; a stage with a skipped tip is not done."]))
cls("ContentLessonReader", None, None, find=("finds a lesson of the tenant for the progress save", [
    "Read the published lesson through ContentProgrammeSource by tenant and lesson id.",
    "Return the lesson and its stage; a lesson of another tenant or not published returns none."]))
cls("ContentProgrammeSource", None, None, readPublished=("reads the published programme of the tenant", [
    "Read the published stages (StageReader.listForTenant) and the published lessons (PublishedLessonReader.listPublished) of EPIC-CNT-01 for the tenant.",
    "Return stages in order with their lesson ids and the published version number; nothing else."]))
cls("ProgrammeEtag", None, None,
    forVersion=("makes the entity tag of a programme version", ["Hash the tenant id, the published version and the module switches into a strong tag."]),
    matches=("compares a tag from the request", ["Compare the If-None-Match value with the current tag; equal means answer 304 with no body."]))
cls("StageCompletionService", None, None, summary=("builds the summary of a completed stage", [
    "Read the tip states of the stage; refuse with 409 when the stage is not complete.",
    "Return the count of tips seen (skipped tips are not counted), the three stage states and the next stage id.",
    "No mobile number or name is returned."]))
cls("StageProgressService", None, None, assertUnlocked=("refuses a stage that is still locked", [
    "Take the customer and the stage id; read the states with statesFor.",
    "If StageUnlockPolicy.isOpen is false throw a 403 refusal without naming the reason; otherwise return."]))
cls("VehicleModelCatalogue", None, None, list=("lists the vehicle models of the tenant", [
    "Read the models through VehicleModelSourcePort for the tenant (EPIC-CNT-03), covered models first.",
    "Apply the page size and search the controller passed; return id, name and covered flag only."]))
for nm, api in (("LessonOpenApiSpec","API-PRG-03"),("ModuleSwitchApiSpec","API-PRG-01 and API-PRG-03"),("ProgrammeDefinitionApiSpec","API-PRG-01"),
                ("ProgressRulesApiSpec","API-PRG-04"),("StageCompletionApiSpec","API-PRG-06"),("StageLockApiSpec","API-PRG-03 and API-PRG-06"),("VehicleModelApiSpec","API-PRG-05")):
    cls(nm, None, None, run=("runs the contract cases of " + api, [
        "Send the happy case of %s and check status, body shape and headers against the contract." % api,
        "Send each refusal case of the criteria (no token 401, other tenant 404, bad input 422, locked 403 or not complete 409) and check the standard error body.",
        "Check no mobile number, name or internal id appears in any answer."]))
cls("ProgrammeTenancyCases", None, None, register=("adds the programme routes to the shared tenancy probe", [
    "Register API-PRG-01, -03, -05 and -06 with a sample id of another tenant.",
    "The shared probe calls each as a customer of a second tenant and expects 404 and no data."]))
# ---- EPIC-CUS-03 front end
cls("HomeRoute", None, None, default=("shows the home page", ["Thin route (F1): render HomePage; data comes from useProgramme and useProgress."]))
cls("StageCompleteRoute", None, None, default=("shows the stage complete page", ["Thin route (F1): read the stage id from the address and render StageCompletePage."]))
cls("GuideCardSlot", None, None,
    render=("hosts the assistant guide card", ["Render the slot with the message and context passed in; the card itself is another code base.", "Pass the sound and expand state from GuideCardStore; show nothing when the card is off."]),
    onCardEvent=("receives events from the guide card", ["Accept only the events sound-changed and expanded-changed; store them in GuideCardStore; ignore any other event."]))
cls("CompletionMark", None, None, render=("draws the stage complete heading and tip count", ["Show 'Stage N complete' and 'You have seen X of Y tips' (seen tips only)."]))
cls("GeneralTipsNotice", None, None, render=("tells the customer there are no tips for the model yet", ["Show 'We do not have tips for your model yet' and the 'General tips' label; text from the language files."]))
cls("HotspotPicture", None, None,
    render=("draws the picture with red points", ["Draw the picture with its alternative text and one button per point; a generic picture has no points."]),
    onPoint=("shows the note of a tapped point", ["Set the chosen point; PointNote shows its text; tapping again closes it."]))
cls("LessonTipPage", None, None, hostPicker=("hosts the vehicle picker for the Education stage", ["Show VehiclePicker only for a lesson that needs a model; the chosen model id goes with the lesson read."]))
cls("NextStepAction", None, None, render=("draws the Continue button for the next lesson", ["Link to the next lesson id from the server answer; all stages done shows the certificate and 'Take the quiz again' buttons."]))
cls("OrderNote", None, None, render=("draws the note that stages open in order", ["Show 'Stages open in order' text from the language files."]))
cls("PointNote", None, None, render=("draws the note of a point", ["Show the text of the chosen point as plain text (OutputEncoder.render); nothing when none is chosen."]))
cls("SkippedTipsNotice", None, None, render=("offers the skipped tips again", ["Show 'You skipped N tips: ...' with the buttons 'Go back to skipped tips' and 'Not now'."]))
cls("StageList", None, None, render=("draws the stage cards", ["One StageRow per stage in the order given; a locked card is not a link; with more than four stages fold the finished ones (F22)."]))
cls("StageRow", None, None, render=("draws one stage card", ["Show name and state (Done, Open now, Locked); an open card links to its first lesson."]))
cls("StageSummaryRow", None, None, render=("draws one row of the stage summary", ["Show the stage name and its state (Done, Open now, Locked)."]))
cls("TipActions", None, None, onSkip=("skips the tip", ["Disable the buttons; save the tip as skipped through useSaveTip with its Idempotency-Key; move to the next tip once."]))
cls("TipPicture", None, None, render=("draws the tip picture", ["Show the picture with its alternative text and the 'AI-generated picture' label when the flag is set."]))
cls("TipProgressBar", None, None, render=("draws the tip progress bar", ["Show a segmented bar and the text 'Tip N of M' for the current tip."]))
cls("VehiclePicker", None, None, render=("draws the vehicle choice", ["Show 'Which vehicle do you ride?' with covered models first and 'Another model' last."]))
cls("programmeKeys", None, None,
    all=("root key", ["Return the root query key for the programme feature."]),
    programme=("key of the programme read", ["Return the root key plus 'programme'."]),
    progress=("key of the progress read", ["Return the root key plus 'progress'."]),
    lesson=("key of one lesson", ["Return the root key plus 'lesson', the lesson id and the model id."]))
for nm, cl_, what in (("useLesson","LessonClient.getLesson","the lesson with its tips"),("useProgramme","ProgrammeClient.getProgramme","the stage list"),
        ("useProgress","ProgressApi.read","the stage and tip states"),("useStageCompletion","StageCompletionClient.getCompletion","the stage summary"),
        ("useVehicleModels","VehicleModelClient.listModels","the vehicle model list")):
    cls(nm, None, None, **{nm: ("reads " + what, ["Query %s with the key from programmeKeys." % cl_, "Return data, loading and error; a 401 goes to SessionExpiredHandler; no data is kept after exit."])})
cls("useSaveTip", None, None, useSaveTip=("saves a tip as seen or skipped", [
    "Make one Idempotency-Key for the action and reuse it on retry, so a double tap saves one tip.",
    "Send through ProgressApi.save; on network failure OfflineAnswerQueue.add keeps it.",
    "After success refetch the progress keys."]))
cls("LessonClient", None, None, getLesson=("reads one lesson", ["GET API-PRG-03 with the lesson id and the model id; return tips, pictures, alternative texts."]))
cls("ProgrammeClient", None, None, getProgramme=("reads the stage list", ["GET API-PRG-01 with the entity tag; a 304 keeps the cached list."]))
cls("StageCompletionClient", None, None, getCompletion=("reads the stage summary", ["GET API-PRG-06 for the stage id; a 409 is returned as 'not complete'."]))
cls("VehicleModelClient", None, None, listModels=("lists the vehicle models", ["GET API-PRG-05 with page size and search; return id, name, covered."]))
cls("GuideCardStore", None, None,
    setSound=("sets the guide card sound", ["Set the sound flag in the client store; it is kept for this session only."]),
    setExpanded=("sets the guide card expanded", ["Set the expanded flag in the client store; it is kept for this session only."]))
for nm, scr in (("EducationTipUxSpec","HF-CUS-07 (Education tip with the vehicle picker)"),("GuideCardSlotUxSpec","the guide card slot on HF-CUS-05, -06 and -08"),
                ("HomeUxSpec","HF-CUS-05 (home, three stages)"),("LessonTipUxSpec","HF-CUS-06 (Awareness tip)"),("StageCompleteUxSpec","HF-CUS-08 (stage complete)")):
    cls(nm, None, None, run=("runs the UX cases of " + scr, [
        "Open the screen in each state of the UX ids of the story; compare with the HF page (texts, order, colours, buttons).",
        "Check the language switch to Hindi, the narrow phone width and keyboard use; check locked items are not links."]))

Path(__file__).with_name("pseudo_cus03_notes.json").write_text(json.dumps(N, indent=1, ensure_ascii=False), encoding="utf-8")
