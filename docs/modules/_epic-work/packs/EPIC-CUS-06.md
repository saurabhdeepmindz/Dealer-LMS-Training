# Source pack - EPIC-CUS-06 Assessment: quiz, hazard check, scoring and awareness check

## FRD features and requirements (id | kind: black = stated, blue = suggested | text)

### FR-027 Road-safety Quiz (module M005)
Overview: Note: Release - MVP.
Overview: An Assessment stage: a quiz of 10 questions in the style of the learner's test, from the tenant's own question bank. There is no timer in the MVP.
Plain words: [{"lead": "", "explanation": "The quiz checks what the customer has taken in. It has ten questions with three choices each, like the written driving test, drawn at random from the manufacturer's question bank. Hero has sent its bank of 431 questions, 95 of them with a picture such as a road sign, so two customers rarely get the same ten. The bank is a general driving-test bank, so the manufacturer chooses which kinds of question are used, for example only the general ones and those about two-wheelers. The pass mark is set by the manufacturer. A customer may skip a question and come back to it 
- FR-027.1 | black | The quiz shall have 10 questions in learner's-test style, each with three options and one correct answer, drawn at random from the tenant's question bank; the questions and answers are configurable per tenant. Hero's first bank has 431 questions (received 26 Dec 2026).
- FR-027.2 | black | The number of questions and the pass mark shall be tenant settings (FR-004); there is no timer in the MVP.
- FR-027.3 | black | If the tenant switches it on, the customer shall see after each question whether the answer was right, with the correct answer and, where the bank has one, a short reason; this is off by default. The selected answer is shown in a neutral colour until it is checked.
- FR-027.4 | blue | A customer who does not pass shall be able to try again; the number of tries is a tenant setting.
- FR-027.5 | black | A customer may skip any question; a skipped question counts as wrong, can be answered before Submit, and a review screen shall show the skipped ones.
- FR-027.6 | black | A question may carry a picture (a road sign, a road marking, a dashboard symbol or a traffic scene) shown above the options and large enough to read on a phone; 95 of Hero's 431 questions have one.
- FR-027.7 | blue | Each attempt shall draw its questions at random from the bank, never the same question twice in one attempt; on a retry the draw shall prefer questions the customer has not seen.
- FR-027.8 | blue | The correct answer shall be kept as the position of the option (1, 2 or 3) as in Hero's file; if a tenant later switches on shuffling of options, the platform shall keep the right option marked.
- FR-027.9 | blue | The tenant shall choose which vehicle types the quiz draws from, several at once; for Hero the suggestion is Generic and Two-wheeler (361 of the 431 questions). The ten questions are drawn only from the types switched on, and the settings screen shall warn if they leave fewer than ten questions.
Table: Screen Field Reference - Quiz
Field | Control Type | Description
Question | Text, an optional picture and three options | Multiple choice, one correct answer; the picture sits above the options.
Progress | Bar | Question number of total.
Skip and Next | Buttons | Skip is allowed; the last question shows Submit.
Review | List | Skipped questions before Submit.

### FR-028 Hazard Perception Check (module M005)
Overview: Note: Release - Later phase.
Overview: A timed check where the customer taps as hazards develop in a clip; tapping earlier scores more.
Plain words: [{"lead": "", "explanation": "Good riders notice danger early. This check plays road clips and asks the customer to tap the moment they see something that could become a hazard, such as a car edging out of a side road. The earlier they notice, the higher the score. It measures awareness, not speed of riding. A pass is needed for the final certificate.", "example": "A clip shows a quiet lane. A scooter begins to pull out from the left; Meena taps at once and scores high. A second clip shows a ball rolling out; she taps late and sees a lower score and a note about what to look for."}]
- FR-028.1 | black | The check shall play several clips; the customer shall tap when a hazard begins, and earlier taps shall score more.
- FR-028.2 | blue | Taps that come before any hazard begins shall score nothing.
- FR-028.3 | black | The check shall reward noticing early, never speed of riding.
- FR-028.4 | black | A pass mark set by the tenant shall be needed for the Safety Ready certificate.
Table: Screen Field Reference - Hazard Perception Check
Field | Control Type | Description
Clip | Video | Hazard develops.
Tap area | Button | Whole screen.
Score | Number | Shown after each clip.

### FR-029 Scoring and Results (module M005)
Overview: Note: Release - MVP.
Overview: Scores of the quiz and the hazard check are worked out by the platform and kept with the customer's record.
Plain words: [{"lead": "", "explanation": "A score means nothing unless it is worked out fairly and kept safely. This feature works out the results on the server, not on the screen, so they cannot be altered. It combines the quiz and the hazard check, says whether the customer passed, and keeps the result so the dealer and the manufacturer can see how riders are doing. Scores guide the rider; only the transport office tests and licenses.", "example": "Anil scores 9 of 10 on the quiz and 80 percent on the hazard check. The results screen says \"You passed\" and shows where to improve. The score is saved aga
- FR-029.1 | black | Scores shall be calculated and stored by the platform, not on the device.
- FR-029.2 | black | The results screen shall show the score out of the total, "Passed" or not passed, and offer "View certificate" or "Try again"; areas to improve are a later feature.
- FR-029.3 | black | The platform shall not present a score as a licence or a test of riding skill.
Table: Screen Field Reference - Results
Field | Control Type | Description
Quiz score | Number | Right answers of total.
Hazard score | Percent | Result of the check.
Pass or not | Badge | Based on the tenant's pass marks.
Areas to improve | List | Linked to modules.

### FR-032 Awareness Check Before, After and at 30 Days (module M005)
Overview: Note: Release - Later phase.
Overview: A five-question awareness check before the programme, after it and 30 days later, so that the gain can be measured.
Plain words: [{"lead": "", "explanation": "To know whether the programme works, the manufacturer wants to see what people knew before, what they knew after, and what they still remember a month later. This feature asks the same five short questions at those three moments and keeps the answers for the reports. The follow-up after 30 days is sent as a message the customer can open on their phone.", "example": "Anil answers five questions when he starts and gets three right. After finishing he gets four right. Thirty days later a message asks the five again; he gets four right. The manufacturer's report shows
- FR-032.1 | black | The platform shall ask five awareness questions before, after and 30 days after the programme.
- FR-032.2 | blue | The 30-day check shall be sent by message with the customer's consent and opened on the phone.
- FR-032.3 | black | Results shall be reported per dealer and, for comparison, against control dealers (FR-043).
- FR-032.4 | blue | This feature is in the customer deck but not in the team feature list; it is added by the analyst and needs confirmation.

## Screens (wireframe notes; high-fidelity pages exist for every state)

### CUS-11 Assessment introduction (wireframe WF-11) - What the quiz is, how many questions, no timer.
States (id: label): main: Main view; quiz-in-progress: Quiz in progress; quiz-already-passed: Quiz already passed
- item 1 Number of questions [FR-027] (Fact card): Tells the customer how many questions there are before they start. Three options, one right answer; some questions have a picture.
- item 2 No timer, skip allowed [FR-027] (Fact cards): Decision: there is no timer, and a question can be skipped and answered later.
- item 3 Pass mark [FR-029] (Fact card): Shows the tenant's pass mark (sample 70 percent).
- item 4 Start the quiz [FR-027] (Primary button): Clears earlier answers and opens question 1. Becomes "Start again" when a quiz is in progress.
- item 5 Continue where I stopped [FR-027] (Primary button, only if answers exist): Returns to the quiz with the answers kept.
- flow: Start the quiz -> WF-12 
- flow: Continue where I stopped -> WF-12 
- flow: Back -> WF-05 
- flow: Menu -> WF-20 Proposed screen
- flow: Ask button (assistant) -> WF-10 Stays in view on this screen; Close returns here
- not drawn / open: {"states": ["Quiz in progress", "Quiz already passed"], "detail": ["Hindi text"], "most": "What the customer sees when the quiz is already passed is not drawn; it should lead to the certificate."}

### CUS-12 Quiz question (wireframe WF-12) - One question at a time; skip allowed.
States (id: label): main: Main view; answer-chosen: Answer chosen; question-skipped: Question skipped; opened-from-the-review: Opened from the review
- item 1 Progress [FR-027] (Heading and 10 markers): Question number and one marker per question: dark when answered, light when open. The ten questions are drawn at random from Hero's bank of 431 (FR-027.1).
- item 2 Answer options [FR-027] (Single choice, 3 options): A tap selects. The selected answer is dark grey, not green or red, so the customer is not told whether it is right. Hero's bank has three options per question.
- item 3 No timer [FR-027] (Note): Decision: no timer. The note reassures the customer.
- item 4 Next [FR-027] (Primary button): Moves on; switched on once an answer is chosen. On the last question it reads "Review my answers".
- item 5 Skip this question [FR-027] (Secondary button): Moves on without an answer. The question can be answered later from the review.
- item 6 Picture [FR-027] (Image above the options): 95 of the 431 questions carry a picture (road signs, markings, dashboard symbols). Hero's pictures are only about 100 pixels wide, so they may look soft on a phone or kiosk.
- flow: Next (last question) -> WF-13 
- flow: Skip (last question) -> WF-13 
- flow: Back (first question) -> WF-11 
- flow: Back to my answers (opened from the review) -> WF-13 
- flow: Ask button (assistant) -> WF-10 Stays in view on this screen; Close returns here
- not drawn / open: {"states": ["Answer chosen", "Question skipped", "Opened from the review"], "detail": ["Hindi text"], "most": "The hazard perception check (FR-028) is a later feature and is not drawn."}

### CUS-13 Review before submit (wireframe WF-13) - Answered and skipped questions, before submitting.
States (id: label): main: Main view; all-answered: All answered; some-skipped: Some skipped; confirm-dialog: Confirm dialog
- item 1 Question list [FR-027] (List of 10 rows): Each row shows the question and either the chosen answer or "Skipped". A tap opens that question to answer or change it.
- item 2 Skipped rule [FR-029] (Note): Skipped questions count as wrong.
- item 3 Answer the skipped ones [FR-027] (Secondary button, only if some are skipped): Opens the first skipped question.
- item 4 Submit my answers [FR-029] (Primary button): If questions are skipped, asks the customer to confirm. The score is worked out and the customer goes to the passed or not-passed result.
- flow: A question row -> WF-12 
- flow: Answer the skipped ones -> WF-12 
- flow: Submit (score at or above the pass mark) -> WF-14 
- flow: Submit (score below the pass mark) -> WF-15 
- flow: Back -> WF-12 
- flow: Ask button (assistant) -> WF-10 Stays in view on this screen; Close returns here
- not drawn / open: {"states": ["All answered", "Some skipped", "Confirm dialog"], "detail": ["Hindi text"], "most": "Saving progress if the customer leaves before submitting is not drawn."}

### CUS-14 Quiz result: passed (wireframe WF-14) - The score and the way to the certificate.
States (id: label): main: Main view; opened-without-a-quiz-sample-result-80-percent: Opened without a quiz： sample result 80 percent
- item 1 Score [FR-029] (Ring with percentage): The percentage worked out from the saved answers and the number correct out of 10.
- item 2 Pass mark [FR-029] (Text): The tenant's pass mark, sample 70 percent.
- item 3 Breakdown [FR-029] (List): Correct, wrong and skipped. Skipped counts as wrong.
- item 4 Get my certificate [FR-030] (Primary button): Opens the Safety Ready certificate.
- item 5 Right answers not shown [FR-029] (Note): The result does not show the answer key.
- flow: Get my certificate -> WF-16 
- flow: Back to home -> WF-05 
- flow: Score below the pass mark -> WF-15 Opens automatically
- flow: Ask button (assistant) -> WF-10 Stays in view on this screen; Close returns here
- not drawn / open: {"states": ["Opened without a quiz: sample result 80 percent"], "detail": ["Hindi text"], "most": "A celebration animation is not drawn."}

### CUS-15 Quiz result: not passed (wireframe WF-15) - The score, what to revisit and a retry.
States (id: label): main: Main view; opened-without-a-quiz-sample-result-50-percent: Opened without a quiz: sample result 50 percent; retry-limit-reached: Retry limit reached
- item 1 Score [FR-029] (Ring with percentage): The percentage and the number correct. The wording is kind, not a failure message.
- item 2 Lessons to look at again [FR-029] (List of lessons with counts): Topics of the wrong and skipped questions, each opening the lesson.
- item 3 Try the quiz again [FR-027] (Primary button): Clears the answers and opens question 1.
- item 4 Pass mark [FR-029] (Text): Tells the customer the mark needed, sample 70 percent.
- flow: A lesson in the list -> WF-06 
- flow: A lesson in the list (Education) -> WF-07 
- flow: Try the quiz again -> WF-12 
- flow: Back to home -> WF-05 
- flow: Score at or above the pass mark -> WF-14 Opens automatically
- flow: Ask button (assistant) -> WF-10 Stays in view on this screen; Close returns here
- not drawn / open: {"states": ["Opened without a quiz: sample result 50 percent", "Retry limit reached"], "detail": ["Hindi text"], "most": "A waiting time before a retry is not drawn until Hero answers."}

## Customer and public API operations (docs/openapi/CONTRACT-REGISTER.md; cite the ID)

| API-ASM-01 | getAssessmentSummary | Assessment | GET | /api/customer/v1/assessment/summary | draft |  |  |
| API-ASM-02 | startAttempt | Assessment | POST | /api/customer/v1/assessment/attempts | draft |  |  |
| API-ASM-03 | getAttempt | Assessment | GET | /api/customer/v1/assessment/attempts/{attemptId} | draft |  |  |
| API-ASM-04 | saveAnswer | Assessment | PUT | /api/customer/v1/assessment/attempts/{attemptId}/answers/{questionId} | draft |  |  |
| API-ASM-05 | submitAttempt | Assessment | POST | /api/customer/v1/assessment/attempts/{attemptId}/submit | detailed |  |  |
| API-ASM-06 | getAttemptResult | Assessment | GET | /api/customer/v1/assessment/attempts/{attemptId}/result | draft |  |  |
| API-AST-01 | startAssistantWindow | Assistant | POST | /api/customer/v1/assistant/window | draft |  |  |
| API-AST-02 | listSuggestedQuestions | Assistant | GET | /api/customer/v1/assistant/questions | draft |  |  |
| API-AST-03 | askByText | Assistant | POST | /api/customer/v1/assistant/ask/text | detailed |  |  |
| API-AST-04 | askBySpeech | Assistant | POST | /api/customer/v1/assistant/ask/speech | draft |  |  |
| API-AST-05 | getAnswerVideo | Assistant | GET | /api/customer/v1/assistant/answers/{answerId}/video | draft |  |  |
| API-AST-06 | getAssistantMessages | Assistant | GET | /api/customer/v1/assistant/messages | draft |  |  |
| API-AUTH-01 | registerCustomer | Identity | POST | /api/customer/v1/auth/register | detailed |  |  |
| API-AUTH-02 | requestCode | Identity | POST | /api/customer/v1/auth/code/request | detailed |  |  |
| API-AUTH-03 | verifyCode | Identity | POST | /api/customer/v1/auth/code/verify | detailed |  |  |
| API-AUTH-04 | refreshToken | Identity | POST | /api/customer/v1/auth/token/refresh | draft |  |  |
| API-AUTH-05 | endSession | Identity | POST | /api/customer/v1/auth/session/end | draft |  |  |
| API-AUTH-06 | getSession | Identity | GET | /api/customer/v1/auth/session | draft |  |  |
| API-AUTH-07 | withdrawConsent | Identity | POST | /api/customer/v1/auth/consent/withdraw | draft |  |  |
| API-AUTH-08 | getConsentNotice | Identity | GET | /api/customer/v1/auth/consent-notice | draft |  |  |
| API-AUTH-09 | getEntry | Identity | GET | /api/customer/v1/auth/entry | draft |  |  |
| API-AUTH-10 | setLanguage | Identity | PATCH | /api/customer/v1/auth/profile/language | draft |  |  |
| API-CRT-01 | getMyCertificate | Certificate | GET | /api/customer/v1/certificates/current | draft |  |  |
| API-CRT-02 | getCertificatePdf | Certificate | GET | /api/customer/v1/certificates/{certificateId}/pdf | draft |  |  |
| API-CRT-03 | shareCertificate | Certificate | POST | /api/customer/v1/certificates/{certificateId}/share | draft |  |  |
| API-PRG-01 | getProgramme | Programme | GET | /api/customer/v1/programme | draft |  |  |
| API-PRG-02 | getProgress | Programme | GET | /api/customer/v1/programme/progress | draft |  |  |
| API-PRG-03 | getLesson | Programme | GET | /api/customer/v1/programme/lessons/{lessonId} | draft |  |  |
| API-PRG-04 | saveLessonProgress | Programme | PUT | /api/customer/v1/programme/lessons/{lessonId}/progress | draft |  |  |
| API-PRG-05 | listVehicleModels | Programme | GET | /api/customer/v1/programme/vehicle-models | draft |  |  |
| API-PRG-06 | getStageCompletion | Programme | GET | /api/customer/v1/programme/stages/{stageId}/completion | draft |  |  |
| API-HLT-01 | getLiveness | Health | GET | /health/live | draft |  |  |
| API-HLT-02 | getReadiness | Health | GET | /health/ready | draft |  |  |
| API-PUB-01 | checkCertificate | Public check | GET | /api/public/v1/certificates/{serial} | detailed |  |  |