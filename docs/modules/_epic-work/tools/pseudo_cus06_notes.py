# -*- coding: utf-8 -*-
"""Text notes for the classes of EPIC-CUS-06 that the LLD steps tables do not describe.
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

# ---------------------------------------------------------------- back end
cls("AttemptParamsDto", "Checks the path value of the attempt routes (API-ASM-03).",
    schema=("accepts one attempt id and nothing else", [
        "Declare attemptId as a UUID taken from the path; every other field or query value is refused by StrictValidationPipe.",
        "The id is only a lookup key: AttemptService.getForCustomer still checks that the attempt belongs to the signed-in customer (AC-SEC-CUS-12-02)."]))
cls("SaveAnswerDto", "Checks the body of the save-answer call (API-ASM-04).",
    schema=("accepts the question and one option, or a skip", [
        "Declare attemptId (path, UUID), questionId or number, and option as 1, 2, 3 or null; null means the question is skipped.",
        "An unknown field or an option outside 1, 2, 3 is refused with the standard 422 body (StrictValidationPipe).",
        "Whether the question belongs to the attempt is checked by the service (QuestionNotInAttemptException), not here."]))
cls("SubmitAnswersDto", "Checks the body of the submit call (API-ASM-05).",
    schema=("accepts the attempt id and the list of answers once", [
        "Declare attemptId (path, UUID) and the list of answers: each has questionId and option 1, 2, 3 or null; the Idempotency-Key header is read by IdempotencyInterceptor.",
        "Refuse an unknown field, a duplicate question and an option outside 1, 2, 3.",
        "The list is compared with the stored answers inside the submit transaction; this class only checks the shape (AC-SEC-CUS-13-02)."]))
cls("CustomerApiModule", "Wires the customer API for the quiz routes.",
    imports=("adds the assessment library to the customer API", [
        "Import AssessmentModule so that AssessmentController (API-ASM-01 to 06) can use the services.",
        "Bind the ports to the owner adapters: QuestionReaderPort to PublishedQuestionAdapter, CertificateIssuerPort to CertificateIssueService (LLD-EPIC-CUS-07), the others to their owner classes; in tests bind AssessmentPortStandIns."]))
cls("AnswerTransformer", "Shapes the answer of the save call so that only the saved state leaves.",
    toView=("returns the saved state of one question", [
        "Call ResponseMapper.map with the shape: questionId, number, option (or skipped), answeredCount, skippedCount.",
        "Never add a right or wrong message, the correct option or any score (FR-027.8; right-answer display is not in the contract, TBD-CUS06-04)."]))
cls("ResultTransformer", "Shapes the result so that only the named result fields leave.",
    toView=("returns counts, percent, pass mark, lessons and certificate id", [
        "Call ResponseMapper.map with the shape: correct, wrong, skipped, questionCount, percent (worked out from the stored counts), passMark, passed.",
        "Add lessons to revisit as id, title and question count; add the certificate id and serial when issued.",
        "No answer key and no per-question right or wrong; the route sets the no-store header (NoStoreInterceptor)."]))
cls("AssessmentConfig", "Holds the platform defaults of the quiz; the tenant's own values win.",
    defaults=("lists the default quiz values", [
        "questionCount 10, passMarkPct 70 (7 of 10), no timer, triesLimit none (unlimited retakes, K-D21), showRightAnswer off, keepUnsubmittedDays 7 (suggested, P-9); all marked (to confirm).",
        "AssessmentSettingsReader uses these only when the tenant has set no value; nothing here is read by a screen."]))
cls("PublishedQuestionAdapter", "Binds QuestionReaderPort to PublishedQuestionReader of LLD-EPIC-CNT-02 (ST-CNT02-003-BE-06).",
    count=("counts published questions of the allowed vehicle types", [
        "Call PublishedQuestionReader.count with the tenant and the allowed vehicle types; return the number only."]),
    drawable=("lists the ids of questions that may be drawn", [
        "Call PublishedQuestionReader.drawable with the vehicle types and the ids already seen by the customer; return ids and versions, no answer data."]),
    byVersions=("reads question text and options for the versions taken", [
        "Call PublishedQuestionReader.byVersions with the versions stored at the start of the attempt; return text, options and picture reference, never the correct option."]),
    keysFor=("reads the correct option of each question for scoring", [
        "Call PublishedQuestionReader.keysFor with the versions of the attempt; return a map questionId to correct position.",
        "Only ScoringService.score calls this method; the result is never logged or returned (AC-SEC-CUS-06-X-04)."]))
cls("AssessmentIndex", "Public exports of the assessment library.",
    exports=("exports the services, ports and exceptions other epics may use", [
        "Export services (for example AttemptSummaryService), ports and exceptions; do not export repositories or models (B3)."]))
cls("AssessmentModule", "Declares the providers of the assessment library.",
    providers=("registers services, repositories, policies and port bindings", [
        "List every class of this epic as a provider; bind each port to its adapter; in tests replace the ports with AssessmentPortStandIns.",
        "libs/assessment never imports libs/certificates: CertificateIssuerPort is bound by the app module."]))
cls("HazardScorePolicy", "Scores one tap on a hazard clip (later phase, TBD-CUS06-07).",
    pointsFor=("works out the points of one tap", [
        "Take the tap time and the hazard start and end of the clip; a time outside the clip throws TapInvalidException and scores nothing.",
        "A tap before the hazard starts scores 0; a tap after it starts scores more the earlier it is (the scale is a (suggested) five-step table, to confirm, P-3)."]))
cls("PassMarkPolicy", "The one place that decides pass or not passed.",
    isPassed=("tells whether a result reaches the pass mark", [
        "Take correctCount and the pass mark copied into the attempt at the start; passed when percentOf is at or above the pass mark.",
        "Skipped counts as wrong because it is not in correctCount (FR-029.1); a later change of the tenant setting never changes a stored result."]),
    percentOf=("works out the percent from stored counts", [
        "Return correctCount * 100 / questionCount, rounded to a whole number; never take the percent from the device (AC-SEC-CUS-14-04)."]))
cls("RetryPolicy", "Decides how many tries are left.",
    triesLeft=("works out the tries left from the tenant rule", [
        "With no limit set (default, K-D21) return unlimited; with a limit return the limit minus the attempts used, never below 0.",
        "Wait time between tries is a tenant setting that is off by default (P-1); when set, return the time left as well."]))
cls("AwarenessCheckService", None, None,
    questions=("gives the five awareness questions for the due moment", [
        "Return the same five questions for every moment (before, after, 30 days after) through AwarenessQuestionReaderPort.five.",
        "Later phase (TBD-CUS06-08): no screen and no route exist yet."]),
    figures=("makes the counts per moment for the reports epic", [
        "Count the stored answers per moment, per dealer and for control dealers; the report screens belong to the reports epic (FR-043).",
        "FR-032 is not in the team's feature list; the customer must accept or remove it (P-3)."]))
cls("HazardScoringService", "Scores the hazard perception check (later phase, TBD-CUS06-07).",
    scoreClip=("scores one clip from the taps received", [
        "Take the taps with their times; for each, HazardScorePolicy.pointsFor; keep the best tap; store the clip score on the server (FR-029.1).",
        "Return the clip score after the clip."]),
    total=("adds the clip scores and compares with the hazard pass mark", [
        "Add the stored clip scores of the attempt; compare with the hazard pass mark if one is set (separate from the quiz pass mark, P-2).",
        "The hazard score field stays hidden until the feature is released."]))
cls("AssessmentRbacEntries", "Entries of the six quiz routes for the permission matrix test.",
    register=("adds the six routes to the permission matrix", [
        "Add API-ASM-01 to 06 with permission assessment.take: allowed for the Customer role, refused for every other role and for no session.",
        "Each refusal must give the standard error and a security-log entry (AC-SEC-CUS-06-X-01)."]))
cls("AssessmentTenancyEntries", "Entries of attempts, answers and results for the tenant-separation test.",
    register=("adds the quiz data to the tenant probe", [
        "Add quiz_attempt, quiz_answer and quiz_attempt_lesson: a caller of tenant B reads nothing of tenant A; a customer reads nothing of another customer (AC-SEC-CUS-06-X-02, 12-02)."]))

# ---------------------------------------------------------------- front end
def fe(name, plain, steps, method="render"):
    cls(name, plain, None, **{method: (plain.rstrip(".").lower(), steps)})

fe("QuizIntroRoute", "Route file of the quiz introduction (CUS-11); a thin wrapper.", [
    "Return AssessmentIntroPage only; no logic here (F1). The signed-out check is done by CustomerLayout (LLD-EPIC-CUS-02)."])
fe("QuizQuestionRoute", "Route file of one question (CUS-12); a thin wrapper.", [
    "Read the number from the path and pass it to QuizQuestionPage; an unknown number is not found (no logic here, F1)."])
fe("ReviewRoute", "Route file of the review (CUS-13); a thin wrapper.", ["Return ReviewPage only (F1)."])
fe("ResultRoute", "Route file of the result (CUS-14, CUS-15); a thin wrapper.", [
    "Return the passed or the not-passed page: ResultPassedPage when the stored result is passed, ResultNotPassedPage otherwise (the choice is read from useResult, never from the address)."])
cls("AddressMap", "The one list of customer screen addresses.", None,
    routes=("adds the five quiz addresses", [
        "Add quiz, quiz/[number], quiz/review and quiz/result to ROUTES (F18) (the fifth is the result route for both outcomes); a component never writes an address as text.",
        "(suggested) menu group name quiz, to confirm."]))
fe("AssessmentIntroPage", "The quiz introduction screen (CUS-11): states main, quiz in progress, already passed.", [
    "Read the summary with useAssessmentSummary; while it loads show the loading state of the shell.",
    "Draw the title, the assistant line (AssistantCard of LLD-EPIC-CUS-04, ST-CUS04-009-FE-02) and four FactCard from the summary numbers (never typed here, F19).",
    "Choose the state from the summary status: not started, in progress (Continue and Start again), passed (View result); a 409 NOT_ENOUGH_QUESTIONS shows the cannot-start notice.",
    "All text through useText; the tenant's source line is shown as text (OutputEncoder)."])
fe("FactCard", "One fact card of the introduction (title and short line).", [
    "Show the heading and the line given by the parent; numbers (10 questions, pass mark 7 of 10) arrive as props from the summary.",
    "Text only, through OutputEncoder; no logic."])
fe("IntroActions", "The button set of the introduction.", [
    "Show Start the quiz when status is not started; Continue where I stopped and Start again when in progress; View result when passed.",
    "Start and Start again call useStartAttempt (new Idempotency-Key per tap, button off while the call runs); Continue opens the saved question number.",
    "Hide Start when no tries are left and show the tries message instead."])
fe("QuizQuestionPage", "One question at a time (CUS-12): states main, answer chosen, skipped, opened from the review.", [
    "Read the attempt with useAttempt and the number from the route; draw QuestionProgress, the question text (OutputEncoder), QuestionPicture and OptionList.",
    "Next stays off until an option is chosen; Skip this question is always on; Clear my answer removes the choice (saves a skip).",
    "On choose or skip, validate with answerSchema, call assessmentService.saveAnswer and keep the position in QuizStore; the page shows no right or wrong.",
    "Back on the first question goes to the introduction (to confirm, TBD-CUS06-11); the last Next opens the review."])
fe("OptionList", "The three answer options of a question.", [
    "Show three options as plain text (OutputEncoder); selected option in dark grey, never green or red.",
    "Report a tap to the parent with the option number 1, 2 or 3; a second tap on the same option keeps it."])
fe("QuestionPicture", "The picture of a question, shown only when the question has one.", [
    "When the attempt gives a picture address, show it large above the options with a text alternative; when it gives none, draw nothing and leave no empty space.",
    "The address is the signed, time-limited one from the API; the component never builds an address itself."])
fe("QuestionProgress", "The heading and markers of the question screen.", [
    "Show the heading Question n of N from the attempt and one marker per question: dark when answered, light when open.",
    "Numbers come from the attempt, not from the device."])
fe("ReviewPage", "The review before submit (CUS-13): states main, all answered, some skipped, confirm dialog.", [
    "Read the attempt with useAttempt; show Answered and Skipped counts and the note that skipped questions count as wrong.",
    "List ReviewAnswerRow for the questions; a tap opens that question (state opened from the review).",
    "All answered: Submit my answers sends the submit at once; some skipped: also show Answer the skipped ones and open SubmitConfirmDialog first.",
    "Submit calls assessmentService.submit with a new Idempotency-Key; on success open the result; on failure show the failed notice and stay on the review."])
fe("ReviewAnswerRow", "One row of the review.", [
    "Show the number, the question text (OutputEncoder) and Your answer: <option text> or Skipped.",
    "A tap opens that question on CUS-12."])
fe("SubmitConfirmDialog", "The dialog asking to confirm a submit with skipped questions.", [
    "Show Submit with n skipped? and the line that skipped questions count as wrong; two buttons: confirm submit and go back to the review.",
    "Close on Escape and keep the focus on the first button (accessibility)."])
fe("ResultPassedPage", "The passed result (CUS-14): states main, sample.", [
    "Read the result with useResult; show the title, the assistant line with the first name from the session, ScoreRing and ResultBreakdown, and LessonsToRevisitList.",
    "Show the note that right answers are not shown after submitting; never word the score as a licence or a riding test (FR-029.3).",
    "Get my certificate opens the certificate (EPIC-CUS-07); Back to home opens the home."])
fe("ResultNotPassedPage", "The not-passed result (CUS-15): states main, sample, retry limit reached.", [
    "Read the result with useResult; show Not passed yet, the counts and the pass mark, the kind assistant line and LessonsToRevisitList.",
    "Try the quiz again starts a new attempt (API-ASM-02) and clears earlier answers in QuizStore; with no tries left show the retry-limit notice instead (wording not final, P-1)."])
fe("ScoreRing", "The ring with the percent.", [
    "Draw the percent given by the parent (worked out on the server) and the words You passed or Not passed yet; the number is never worked out here.",
    "Give the ring a text alternative such as 8 out of 10 correct."])
fe("ResultBreakdown", "The Correct, Wrong and Skipped counts.", [
    "Show three counts; Skipped is labelled Skipped (counted as wrong) with its own number.",
    "Shared by the passed and not-passed pages; values come from the result."])
fe("LessonsToRevisitList", "The list of lessons to look at again.", [
    "Show each lesson title with a count such as 2 questions to review; a tap opens that lesson (Awareness or Education).",
    "Titles are shown as text (OutputEncoder); an empty list draws nothing."])
cls("assessmentKeys", "The query keys of the quiz data.", None,
    all=("the root key", ["Return ['assessment']; every other key starts with it so one call can drop the quiz cache."]),
    summary=("key of the summary", ["Return ['assessment', 'summary']."]),
    attempt=("key of one attempt", ["Return ['assessment', 'attempt', attemptId]."]),
    result=("key of one result", ["Return ['assessment', 'result', attemptId]."]))
cls("useAssessmentSummary", "Reads the quiz summary (API-ASM-01).", None,
    query=("reads the summary", [
        "Call assessmentService.getSummary through the shared api client with key assessmentKeys.summary; do not keep the data in local storage.",
        "Return loading, error and data; a 409 NOT_ENOUGH_QUESTIONS is returned as a named error for the cannot-start state."]))
cls("useAttempt", "Reads one attempt (API-ASM-03).", None,
    query=("reads the attempt so far", [
        "Call assessmentService.getAttempt with key assessmentKeys.attempt; the data holds no answer key."]))
cls("useResult", "Reads the result (API-ASM-06).", None,
    query=("reads the stored result", [
        "Call assessmentService.getResult with key assessmentKeys.result; mark the data as not cacheable on the device."]))
cls("answerSchema", "Checks an answer before it is sent.", None,
    parse=("checks one answer", [
        "Accept option 1, 2, 3 or null (skipped) and a question id; refuse anything else with a field error; the server checks again."]))
cls("assessmentService", "The calls of the quiz screens.", None,
    getResult=("reads the result", [
        "GET the result route (API-ASM-06) through the shared api client with the attempt id; return the typed result; never add an answer key."]))
cls("QuizStore", "Keeps the position of the quiz on the device.", None,
    setCurrent=("remembers the question number open now", [
        "Store the number only; the answers stay on the server (F9). Clear it on submit and on a new attempt."]),
    setPending=("remembers the answer being saved", [
        "Store the question and option while the save call runs so that the screen can show the saving state; clear it when the call ends."]))

# NOTES-END

Path(__file__).with_name("pseudo_cus06_notes.json").write_text(json.dumps(N, indent=1, ensure_ascii=False), encoding="utf-8")
print("notes for", len(N), "classes")
