# -*- coding: utf-8 -*-
"""Text notes for the classes of EPIC-CUS-05 that the LLD steps tables do not describe.
Run:  python pseudo_cus05_notes.py   -> writes pseudo_cus05_notes.json (read by build_pseudo_cus05.py --notes).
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


cls("AssistantConfig", "The typed defaults of the assistant, read from one place; no number is written in a service.",
    defaults=("gives the default values", [
        "Voice conversation 300 seconds, spoken question 30 seconds, fallback label 'Agent response', assistant label 'AI assistant' (slice 1 of the LLD).",
        "Every empty tenant value is filled from here by AssistantSettingsProvider.read."]),
    engine=("names the engine used for conversation", [
        "Name which ConversationPort adapter is used: the chat gateway in service, the in-memory one in tests (read from the environment settings and checked at start-up)."]),
    clipKinds=("lists the clip types that are accepted", [
        "List the sound file types accepted for a spoken question (the real type is read from the first bytes by FileChecker); the list is data, not a check in the adapter."]))
cls("AssistantModule", "Registers the classes of the assistant library with the framework.",
    providers=("lists the providers", [
        "Add AssistantSettingsProvider, FallbackLimitPolicy, VoiceBudgetPolicy, FallbackReviewQueue, QuestionNormaliser, AssistantAnswerLog, UnansweredQuestionRecorder, AnswerAuditSample and the repositories.",
        "Bind ConversationPort to ConversationFactory.pick and the ports of the tenant epics to their real classes (in-memory ones only in tests)."]))
cls("AssistantIndex", "The one public door of the assistant library (F7).",
    exports=("exports the public classes", [
        "Export the ports (ConversationPort, ChatPolicyPort), the services and the exceptions that other libraries use; export no repository."]))
cls("AssistantTenancyEntries", "Adds the assistant tables to the tenancy probe list.",
    register=("registers the tables with the probe", [
        "Add unanswered_question, answer_log, fallback_review and answer_audit to the TenancyProbe list.",
        "As tenant B read and write rows made by tenant A: expect no row and no error text that names the other tenant (05-X-02)."]))
cls("SpeechAdapter", None, None,
    toSpeech=("turns text into speech with the tenant's provider", [
        "VoiceBudgetPolicy.assertWithinBudget; read the key only through KeyServicePort.getKey; call the provider through OutsideCallClient with the rule of AssistantOutsideCalls.speechRule.",
        "Return the audio for the answer; nothing is stored. On failure throw SpeechUnavailableException (no provider detail, no key)."]))
cls("VoiceBudgetPolicy", "Holds the tenant's voice conversation length so that speech stops when it is used up.",
    assertWithinBudget=("refuses speech when the voice time is used up", [
        "Read the tenant's voice conversation length from AssistantSettingsProvider.read (300 seconds by default).",
        "When the time used in this session reaches it, throw SpeechUnavailableException; typing and approved answers keep working.",
        "The time used is kept per session only, with no clip and no personal field."]))
cls("OutsideAddresses", "The written list of outside addresses that the platform may call (the allow list).",
    list=("lists the allowed outside addresses", [
        "Hold the name and address of the chat component and of the tenant's speech service; callers use the name, never an address typed in code.",
        "AddressAllowList.assertAllowed refuses every other address. The speech provider entry is added when it is chosen (OI-002)."]))
cls("InMemoryConversation", "A stand-in chat used in tests and while the chat component is not ready.",
    ask=("answers from a prepared list", [
        "Return the ChatAnswer that was seeded for the question; no seed gives an outside-the-guardrails answer.",
        "Never call the network."]),
    seed=("prepares an answer", ["Store a question and the ChatAnswer to return for it."]))
cls("ConversationFactory", "Chooses the conversation adapter.",
    pick=("picks the adapter", [
        "Return ChatGatewayAdapter in service and InMemoryConversation when AssistantConfig.engine says so (tests); fail at start-up when the name is unknown."]))
cls("FreeTextMasker", "Removes numbers and names from free text before it is stored or logged.",
    mask=("masks a free text", [
        "Remove mobile numbers, other long digit runs and names found in the text; replace each with a fixed mark.",
        "When masking cannot be done throw MaskingFailedException; the caller stores nothing.",
        "Return the masked text; the original is never returned or logged."]))
cls("QuestionNormaliser", "Makes the form of a question used to count the same question again.",
    normalise=("normalises a question", [
        "Trim, lower-case and join the spaces; exact match after that ({blue}to confirm: TBD of the stories{/blue}).",
        "Return the normalised text; it is used only to find the record, never shown."]))
cls("ReviewTransitions", "The table of allowed steps of a fallback review.",
    table=("gives the allowed steps", [
        "FLAGGED may go to APPROVED or UNSAFE; APPROVED and UNSAFE are final (a closed review gives the illegal-step error through StatusTransitionPolicy)."]))
cls("FallbackReviewQueue", None, None,
    nextForReviewer=("gives the next answer a reviewer must look at", [
        "PermissionResolver.has(caller, 'assistant.review'); read the oldest FLAGGED review that is named for this reviewer inside the tenant (FallbackReviewRepository.findForReviewer).",
        "Return the masked question and answer only; nothing else of the customer."]),
    isBlocked=("says whether an answer is marked unsafe", [
        "Read the answer log entry for the question; true when it is marked unsafe, so that the answer is not shown or promoted again for that question."]))
cls("AssistantRbacEntries", "Adds the assistant roles to the permission test list.",
    register=("registers the assistant permission", [
        "Add 'assistant.review' for the safety team to the permission test list; a caller without it is refused and logged (05-X-03).",
        "A person who is not the named reviewer is refused and logged (05-X-04)."]))
cls("AnswerAuditCommand", "The command of the control panel that starts the audit of the answers before launch.",
    run=("starts and closes the audit", [
        "Call AnswerAuditSample.draw for the agreed number of answers, wait for the marks, then AnswerAuditSample.close; print the share of correct answers and the number of unsafe ones only.",
        "A failed audit prints that the launch waits (AuditNotPassedException); no question text is printed."]))
cls("AnswerAuditSheet", "The document where the team writes down the audit: the sample, the marks, the result, the signer and the date.",
    record=("records the audit", [
        "One row for each answer in the sample (answer id, correct, wrong or unsafe), then the share of correct answers, the number of unsafe ones, the signer and the date.",
        "Kept after the run and never changed; a new run makes a new sheet."]))

Path(__file__).with_name("pseudo_cus05_notes.json").write_text(json.dumps(N, indent=1, ensure_ascii=False), encoding="utf-8")
print("notes for", len(N), "classes")
