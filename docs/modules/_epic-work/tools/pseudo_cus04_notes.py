# -*- coding: utf-8 -*-
"""Text notes for the classes of EPIC-CUS-04 that the LLD steps tables do not describe.
Run:  python pseudo_cus04_notes.py   -> writes pseudo_cus04_notes.json (read by build_pseudo_cus04.py --notes).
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


def spec(name, what, steps, method="run"):
    cls(name, "A test that " + what, **{method: ("runs the cases of the story", steps)})


# ---------------------------------------------------------------- back end
cls("AssistantWindowService", None, None,
    limitsFor=("gives the screen the limits it must use", [
        "Read the tenant limits through AssistantSettingsPort.read: question length (300 by default), rude messages (3), outside questions (2), listening seconds, waiting times.",
        "Fill every missing value from the defaults; the screen never types these numbers itself.",
        "Return one AssistantLimits value; it holds no personal field."]))
cls("DefaultCharacter", "The illustrated default character used in phase 1 when the tenant has set none (FR-023.3, FR-023.5).",
    forTenant=("gives the default look when the tenant has no setting", [
        "Return the default name, picture and the label 'AI assistant'; the label is always present.",
        "The avatar stays a swappable part kept apart from content and records; no tenant name is written here."]))
cls("SuggestedQuestionService", None, None,
    relatedFor=("lists related questions by topic after an answer", [
        "Take the answered question's topic; read other published questions with an answer video of the same topic for this tenant only (ApprovedQuestionSourcePort.page).",
        "Leave out the question just answered; return a short list (limit at most 100) with no personal field."]))
cls("QuestionIntakeService", None, None,
    askTyped=("takes a typed question from the controller", [
        "Take the tenant from TenantContext.requireTenant and the session's customer; never from the request body.",
        "Hand the text and the language to handleText; return its answer unchanged.",
        "A repeated Idempotency-Key returns the first result with no second effect (IdempotencyInterceptor)."]))
cls("QuestionStateStore", "Keeps the small per-session question state in the cache: the question in progress and the rude and outside counts. No table, no personal field, removed with the session (LLD section 5).",
    begin=("marks one question as in progress", [
        "Set the in-progress flag in CachePort only if it is absent (set if absent); when it is already set, throw QuestionInProgressException (409).",
        "The key is built from the session id and holds no question text."]),
    finish=("clears the in-progress mark", [
        "Delete the in-progress flag for the session, also when the answer failed (call it in a finally step)."]),
    countOutside=("counts one question outside the guardrails", [
        "Add one to the session's outside count; when it reaches the tenant limit (2 by default) return that the person-needed message is due.",
        "The count lives only as long as the session."]),
    countRude=("counts one rude message", [
        "Add one to the session's rude count; when it reaches the tenant limit (3 by default) return that the person-needed message is due.",
        "The count lives only as long as the session."]))
cls("QuestionLimitsPolicy", "Holds the rules for the typed text: how long it may be and which language it may be in.",
    assertLength=("refuses an empty or too long text", [
        "Refuse an empty text and a text above the tenant limit (300 characters by default, read from AssistantLimits) with a 422 naming the field.",
        "Nothing is answered and nothing is stored when the text is refused."]),
    assertLanguage=("refuses a language other than English or Hindi", [
        "Accept 'en' or 'hi' only (Hinglish typed text is understood under English or Hindi: TBD-CUS04-05); refuse anything else with a 422 naming the field."]))
cls("SpeechClipPolicy", "Holds the rules for the spoken clip: type, length and size.",
    assertClip=("refuses a clip that is the wrong type, too long or too large", [
        "FileChecker.check reads the real type from the first bytes; a wrong type is refused with a 422.",
        "Length at most the tenant's listening limit (30 seconds by default) and size at most the size limit; a too large clip is refused with a 413.",
        "A refused clip is not kept anywhere."]))
cls("AssistantOutsideCalls", None, None,
    speechRule=("gives the rule for the speech call", [
        "Give the target name, the time limit and the number of tries for the speech call; SpeechCallRunner calls OutsideCallClient.call with a name from OutsideAddresses, never an address typed in code.",
        "Timeout, back-off (RetryPolicy) and breaker (CircuitBreaker) as for the chat rule; no provider detail reaches the customer."]))
spec("AssistantWindowApiSpec", "walks API-AST-01 from end to end (story US-CUS04-001).", [
    "A signed-in customer gets the name, picture, label 'AI assistant', welcome, first suggested questions with a video and the limits.",
    "No session: refused with the standard error and a security-log entry. A repeated Idempotency-Key gives the first result.",
    "Missing tenant settings: the default character is used and the alarm is raised. Another tenant's question or video is never returned."])
spec("SuggestedQuestionApiSpec", "walks API-AST-02 from end to end (story US-CUS04-002).", [
    "A page of published questions with a video; the next cursor, the total and the topics come back; the first buttons of API-AST-01 are left out.",
    "A page size above 100 or a search above 50 characters is refused with a 422; another tenant's questions are never listed.",
    "A list of 4, 100 and 400 questions comes back a page at a time."])
spec("AskTextApiSpec", "walks API-AST-03 with a stand-in chat (story US-CUS04-003).", [
    "An approved answer, a model answer, an outside question, a rude message, an empty text, a text above the limit and a language other than en or hi each give the tenant's own wording; the refusals name the field.",
    "A second question while one is in progress gives 409; a repeated key gives the first result and one log entry.",
    "A failing or late chat gives 503 with the tenant's try-again message and nothing unchecked; a flood gives 429."])
spec("AskSpeechApiSpec", "walks API-AST-04 with a stand-in speech provider (story US-CUS04-004).", [
    "A good clip gives the recognised text and the answer as for a typed question; the clip is deleted after the call.",
    "A wrong type, a clip over the length limit and a clip over the size limit are refused (422, 413) and not kept; a provider failure gives the try-again message.",
    "After each case no clip is found in storage, logs or backups."])
spec("AnswerVideoApiSpec", "walks API-AST-05 (story US-CUS04-005).", [
    "An answer with a video gives a signed address that expires; after the expiry the video is not served.",
    "An answer id of another tenant gives 404 and no address; no session is refused and logged; an answer with no video is a normal case, read as text."])
spec("AssistantMessagesApiSpec", "walks API-AST-06 (story US-CUS04-006).", [
    "The tenant's waiting, refusal and error messages come back in both languages with the times.",
    "A missing or blank message is filled from the standard wording; no session is refused and logged."])
spec("AnswerRecordingApiSpec", "walks the recording after an answer (story US-CUS04-007, internal call, no route).", [
    "A question with no approved match is recorded masked (no name, number or recording); every answer writes one audit entry.",
    "When a write fails the alarm is raised and the answer is still shown."])
spec("ChatHandoffApiSpec", "walks the hand-off to a stand-in chat component (story US-CUS04-015).", [
    "A complete ChatAnswer is mapped to the tenant's wording and the counters move; an incomplete one is refused and the try-again message is returned.",
    "A slow or failing chat times out, retries stop at the stated number and the breaker holds; no provider detail reaches the customer; the key is never in a log."])
spec("SpeechCallApiSpec", "walks the speech call with a stand-in provider (story US-CUS04-016).", [
    "The key is read from the key service only; the clip is disposed of when the text is back and when the call fails.",
    "A provider timeout or error raises the standard error with the try-again message; no log line holds a clip, name or number."])

# ---------------------------------------------------------------- front end: routes, services, hooks, store
cls("AssistantRoute", None, None, default=("opens the avatar window", [
    "Render ConversationWindow inside CustomerShell. No logic here (F1)."]))
cls("AssistantGuideRoute", None, None, default=("opens the expanded assistant card", [
    "Render AssistantCard inside CustomerShell. No logic here (F1)."]))
cls("WindowStatesRoute", None, None, default=("opens the review page of every window state", [
    "Render WindowStateCards. The route exists in the review build only (suggested: a build flag keeps it out of the customer build)."]))
cls("GrowthRoute", None, None, default=("opens the review page of how the lists grow", [
    "Render GrowthPreview. The route exists in the review build only; sample content only."]))
cls("assistantKeys", "The one list of cache keys of the assistant screens (F8).",
    all=("the root key", ["Return ['assistant']; the other keys start with it."]),
    window=("the key of the window answer", ["Return the root key plus 'window' and the language."]),
    questions=("the key of a question list", ["Return the root key plus 'questions', the search text, the topic and the cursor."]),
    messages=("the key of the tenant messages", ["Return the root key plus 'messages' and the language."]))
cls("AssistantWindowClient", "Client of API-AST-01.", openWindow=("opens the window", [
    "POST through ApiClient with the language and one Idempotency-Key per action; return name, picture, label, welcome, suggested questions and limits.",
    "Map a 401 to the session-ended handler of EPIC-CUS-02; map the standard error body to an ApiError."]))
cls("useAssistantWindow", "Opens the window and exposes it to the screens.", useAssistantWindow=("loads the window answer", [
    "Call AssistantWindowClient.openWindow once for the action; expose loading, ready and failed states.",
    "Keep the limits from the answer for askSchema and the microphone; none are typed in the screen."]))
cls("FaqClient", "Client of API-AST-02.", listQuestions=("lists questions a page at a time", [
    "GET through ApiClient with limit (at most 100), cursor, search (at most 50 characters) and topic; return the page, the next cursor, the total and the topics."]))
cls("useFaqSearch", "Searches and pages the More questions list.", useFaqSearch=("searches and pages", [
    "Call FaqClient.listQuestions; keep the search text of at most 50 characters; ask for the next page with the cursor.",
    "Wait a short time after typing before asking (suggested); expose loading, ready and failed states."]))
cls("AskClient", None, None,
    askText=("sends a typed question", ["POST through ApiClient to API-AST-03 with the text, the language and one Idempotency-Key per action; map 422, 429 and 503 to the avatar's message."]),
    askSpeech=("sends a spoken question", ["POST the clip once through ApiClient to API-AST-04 with the language and one Idempotency-Key; map 413, 422, 429 and 503 to the avatar's message."]))
cls("useAsk", "Sends a typed or spoken question.", useAsk=("sends one question", [
    "Use AskClient.askText or askSpeech with one Idempotency-Key for the action; keep the key until the answer arrives.",
    "Disable sending until the answer arrives so that a double tap sends once; move WindowStateMachine to thinking, then to the answer or refusal."]))
cls("useVoiceCapture", None, None,
    start=("starts listening", [
        "Ask the browser for the microphone; when it is blocked or missing return the state microphone-blocked or no-microphone (typing stays available).",
        "Start the timer; stop at the tenant's listening limit."]),
    stop=("stops listening and hands over the clip", [
        "Stop the recorder and send the clip once to AskClient.askSpeech; keep nothing of the clip afterwards."]))
cls("AnswerClient", None, None,
    getVideoAddress=("asks for the signed video address", ["GET API-AST-05 through ApiClient with the answer id; return the address and its expiry; a 404 means no video (a normal case)."]),
    getMessages=("reads the tenant's messages", ["GET API-AST-06 through ApiClient; return the waiting, refusal and error wording in both languages and the times."]))
cls("useAnswerVideo", "Loads the video of an answer.", useAnswerVideo=("loads the signed address", [
    "Call AnswerClient.getVideoAddress when the answer has a video id; expose loading, ready, no-video and failed states.",
    "Ask again when the address has expired."]))
cls("useWaitingMessages", "Shows the right waiting message while the answer is awaited.", useWaitingMessages=("picks the waiting message by time", [
    "Read the messages and times from AnswerClient.getMessages (about 3, 8, 15 and 30 seconds, tenant settings).",
    "At each time switch the message and the state line; at the last time show the tenant's too-slow message."]))
cls("TranscriptStore", "Client-only memory of the window: the questions and answers of this session (Zustand, F9).",
    add=("adds a question or an answer", ["Append the line (kind, text, time) to the window memory; the text is always shown through OutputEncoder.render."]),
    listToday=("lists the day's questions", ["Return only this customer's questions and answers from the window memory; nothing is read from the server."]),
    setAvatarState=("sets the avatar state", ["Store the state name given by WindowStateMachine; it never holds a server list."]))
cls("WindowStateMachine", "Holds which of the 25 window states is shown and the label of each.",
    next=("moves to the next state", [
        "Take the current state and an event (open, listening, sent, waiting after 3, 8, 15 or 30 seconds, answered, refused, failed, closed) and return the next state.",
        "An event that is not allowed from the current state leaves the state as it is."]),
    stateLabel=("gives the label of a state", [
        "Return the text key of the state line for a state; the window and the review page WindowStateCards read the same list."]))
# ---------------------------------------------------------------- front end: components
cls("AskButton", None, None, render=("draws the Ask button", [
    "Round button with the assistant's picture and 'Ask <name>' (text from UseText); 48 px touch target on a phone, 72 px on a kiosk.",
    "Hidden on the consent, code and error screens and inside the window (visible flag from the shell route)."]))
cls("SoundSwitch", None, None,
    render=("draws the sound switch", ["Show 'Read aloud' and 'Sound on' or off; the label and the state are text, colour is never the only signal."]),
    onToggle=("changes the sound", ["Flip the sound flag in the window state; the choice is kept only for the open window."]))
cls("UnavailableNotice", "The notice 'Speech is not available on this device' shown when reading aloud is not possible.", render=("draws the notice", [
    "Show the text from UseText; the transcript lines stay visible so that the customer can read."]))
cls("ConversationWindow", None, None,
    onClose=("closes the window", ["TranscriptStore.clear and release the microphone (useVoiceCapture.release); go back to the screen the customer came from."]),
    onNewChat=("starts a new chat", ["TranscriptStore.clear, release the microphone and return the window to its first view."]))
cls("AvatarStage", "The one frame that holds the idle animation and the answer video in the same place so that nothing moves when they swap.", render=("draws the stage", [
    "Show the face with the animation of the current state (idle, listening, thinking, speaking) or the answer video when AnswerVideo plays.",
    "The label 'AI assistant' is always shown; subtitles are always on."]))
cls("StateLine", "The short line that says what the avatar is doing.", render=("draws the state line", [
    "Show the text for the current state through WindowStateMachine.stateLabel and UseText; the timer shows while listening."]))
cls("WindowControls", "The buttons of the window: Ask again, New chat, Close.", render=("draws the controls", [
    "Show Ask again after an answer, New chat and Close with text from UseText; each is a large touch target."]))
cls("Transcript", "The list of questions and answers of the open window.", render=("draws the transcript", [
    "Show every line from TranscriptStore through OutputEncoder.render as text only, never markup; keep the newest line in view."]))
cls("FaqPicker", None, None,
    onPick=("asks a suggested question", ["Send the picked question through useAsk as typed text; close the list."]),
    onSearch=("searches the More questions list", ["Pass the typed text (at most 50 characters) to useFaqSearch; show the matching questions under the box and a paged list in More questions."]))
cls("RelatedQuestions", "Related questions by topic shown after an answer.", render=("draws the related questions", [
    "Show the questions from the answer's topic as buttons through OutputEncoder.render; picking one asks it."]))
cls("AskBox", None, None, render=("draws the question box", [
    "A text box with the limit from the window answer, a Send button and the MicrophoneButton; the label and the messages come from UseText."]))
cls("MicrophoneButton", None, None,
    render=("draws the microphone button", ["Show Start, Stop and the countdown while listening (useVoiceCapture); blocked and missing microphone show the avatar's message and typing stays available."]),
    onPress=("starts or stops listening", ["Start listening with useVoiceCapture.start; a second press or the tenant's listening limit stops it and sends the clip once."]))
cls("WaitingBubble", "The bubble with the tenant's waiting message.", render=("draws the waiting bubble", [
    "Show the message that useWaitingMessages gives for the time passed, through OutputEncoder.render."]))
cls("AnswerVideo", None, None,
    render=("draws the answer video", ["Show the video in the stage frame with the signed address; a 404 (no video) shows the text read aloud with a note."]),
    onBlocked=("handles a browser that blocks sound", ["Show the sound-blocked notice with a Tap to play button; the text stays visible."]))
cls("GrowthPreview", "The review page area that shows the lists with 4, 10, 30, 100 and 400 questions and 3, 6, 10 and 15 stages on a phone and a kiosk.",
    render=("draws the growth preview", ["Draw FaqPicker and StageList (EPIC-CUS-03) with fixed sample content and no customer data; the list never scrolls sideways and never shows everything at once."]))
# ---------------------------------------------------------------- UX specs
def uxspec(name, what, steps):
    cls(name, "A test (Playwright and axe) that " + what, run=("runs the UX cases of the screen", steps + [
        "One case per state drawn on the HF page (UX-CUS-nn-state ids of the sub-task document), at 390 px and 1440 px, in English and Hindi, with an axe check and no overlap of boxes."]))


uxspec("AskButtonUxSpec", "checks the Ask button on every signed-in screen.", [
    "The button shows on the home and lesson screens and is hidden on consent, code, error screens and inside the window; tapping it opens the window and Close returns to the same place."])
uxspec("AssistantCardUxSpec", "checks the expanded assistant card.", [
    "Main, speech not available, no questions yet and Hindi transcript; the lines are text only and the day's questions come from the window memory."])
uxspec("AvatarWindowUxSpec", "checks the avatar window frame.", [
    "First view and answer finished; the frame holds the idle animation and the answer video in the same place so nothing moves when they swap."])
uxspec("FaqPickerUxSpec", "checks the suggested and matching questions.", [
    "Suggested buttons, the More questions list, matching under the box and related after an answer; 4 to 400 questions never scroll sideways."])
uxspec("AskInputUxSpec", "checks asking by typing or speaking.", [
    "Listening, blocked or missing microphone, empty and too long text, another language and voice time almost over; typing always stays available."])
uxspec("AnswerStatesUxSpec", "checks every way an answer can show.", [
    "Thinking at 3, 8, 15 and 30 seconds, video playing, finished and sound blocked, model answer, refusals, video cannot be loaded, offline and too slow."])
uxspec("ReviewPagesUxSpec", "checks the two review pages.", [
    "The window-states page shows 25 cards, each state once; the growth page shows 4 to 400 questions and 3 to 15 stages; both show sample content only."])

Path(__file__).with_name("pseudo_cus04_notes.json").write_text(json.dumps(N, indent=1, ensure_ascii=False), encoding="utf-8")
print("notes for", len(N), "classes")
