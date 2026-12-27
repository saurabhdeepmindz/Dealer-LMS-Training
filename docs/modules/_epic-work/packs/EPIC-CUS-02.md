# Source pack - EPIC-CUS-02 Session, idle logout, menu and system states

## FRD features and requirements (id | kind: black = stated, blue = suggested | text)

### FR-012 Kiosk Session and Idle Logout (module M002)
Overview: Note: Release - MVP.
Overview: A kiosk is a shared screen in a public room. After 90 seconds without use it shows an "Are you still there?" notice for 20 seconds; if the customer does not answer, it closes the session and returns to the welcome screen so the next person cannot see the earlier customer's details. The customer can also end the session at once from the menu.
Plain words: [{"lead": "", "explanation": "A screen in a showroom is used by one person after another. When someone walks away without logging out, the next person must not see their name or results. This feature makes the kiosk close the session by itself after a short quiet time, warns before it does so, and goes back to the welcome screen where the avatar greets whoever comes next. The same idea protects phones, with a longer wait.", "example": "Ravi finishes the helmet module and takes a phone call. The screen shows a countdown, then returns to the welcome screen. When Ravi's wife steps up a minute lat
- FR-012.1 | black | The kiosk shall show an "Are you still there?" notice after 90 seconds of no touch or voice, for 20 seconds, with the choices "I'm here" and "End session"; if there is no answer it shall sign the customer out.
- FR-012.2 | blue | On sign-out the kiosk shall clear all personal details from the screen and from the device, and shall save the progress first.
- FR-012.3 | black | The idle time and the length of the notice shall be tenant settings (90 and 20 seconds by default) and apply in the same way on the phone unless the tenant sets a different time (FR-004).
- FR-012.4 | black | The menu shall offer "Exit session", which ends the session at once in the same way as the idle timeout.

### FR-013 Cross-device Progress (module M002)
Overview: Note: Release - MVP.
Overview: Progress belongs to the Customer ID, not to a device. It follows the customer between the kiosk and the phone.
Plain words: [{"lead": "", "explanation": "A customer may start in the showroom and carry on at home. So that nothing is lost, the programme keeps each customer's progress against their Customer ID on the platform, not on the screen. The moment they sign in on any screen, it shows what they have already done and offers the next step. If two screens are used at once, the later saved result wins.", "example": "Meena finishes the awareness modules on the kiosk. At home she opens the programme on her phone, signs in with her Customer ID and a code, and is offered the education modules. Her score from the kiosk
- FR-013.1 | black | The platform shall store each customer's progress, scores and rewards against their Customer ID within the tenant.
- FR-013.2 | blue | Signing in on any device shall show the same progress; saving shall happen after each step so that closing a screen loses nothing.
- FR-013.3 | blue | Progress shall be kept only as long as the tenant's retention rule says (Q-009).

## Screens (wireframe notes; high-fidelity pages exist for every state)

### CUS-20 Menu (wireframe WF-20) - Language, profile, my progress and exit.
States (id: label): main: Main view; hindi-labels: Hindi labels; certificate-earned: Certificate earned
- item 1 Language [FR-025] (English / Hindi switch): Changes the language of the whole app. The same switch is in the header.
- item 2 My progress [FR-022] (List row): Shows how far the customer is and opens the home screen with the three stages.
- item 3 My certificate [FR-030] (List row): Opens the certificate once earned; before that, the screen that says what is left to do.
- item 4 Exit session [FR-012] (List row with confirmation): Asks "Exit session?" and then ends the session. Progress stays saved.
- flow: Back or My progress -> WF-05 
- flow: My certificate (earned) -> WF-16 
- flow: My certificate (not yet) -> WF-19 
- flow: Exit session (after confirming) -> WF-22 
- flow: Ask button (assistant) -> WF-10 Stays in view on this screen; Close returns here
- not drawn / open: {"states": ["Hindi labels", "Certificate earned"], "detail": ["Profile and consent withdrawal"], "most": "Whether the customer can see or withdraw their consent here is not decided."}

### CUS-21 Are you still there? (wireframe WF-21) - The notice 20 seconds before the session ends.
States (id: label): main: Main view; counter-in-the-last-5-seconds-red: Counter in the last 5 seconds (red); hindi-text: Hindi text
- item 1 Notice over a dimmed screen [FR-012] (Modal): Appears after 90 seconds without a touch and sits over the current screen.
- item 2 Countdown [FR-012] (20 second counter): Counts down in front of the customer. At zero the session ends.
- item 3 I'm still here [FR-012] (Primary button): Closes the notice and returns to the home screen in this mock-up.
- item 4 Exit session [FR-012] (Secondary button): Ends the session straight away.
- flow: I'm still here -> WF-05 
- flow: Exit session, or the counter reaching zero -> WF-22 
- flow: Ask button (assistant) -> WF-10 Stays in view on this screen; Close returns here
- not drawn / open: {"states": ["Counter in the last 5 seconds (red)", "Hindi text"], "detail": ["Screen reader announcement"], "most": "In the real app the notice closes on the screen the customer was on, not the home screen."}

### CUS-22 Session ended (wireframe WF-22) - Shown after the session closes.
States (id: label): main: Main view; kiosk-with-automatic-return: Kiosk with automatic return; phone-with-a-come-back-any-time-line: Phone with a &quot;come back any time&quot; line
- item 1 Session ended message [FR-012] (Heading and text): Tells the customer the session is closed and progress is saved.
- item 2 Details cleared [FR-015] (Text): Personal details are no longer on screen. Starting again clears the name and number held in this mock-up.
- item 3 Start again [FR-012] (Primary button): Returns to the welcome screen.
- item 4 Automatic return on a kiosk [FR-012] (Note): On a kiosk the screen returns to the start by itself after a short wait.
- flow: Start again -> WF-01 
- not drawn / open: {"states": ["Kiosk with automatic return", "Phone with a \"come back any time\" line"], "detail": ["Hindi text"], "most": "The wait before the kiosk returns to the start is not drawn."}

### CUS-23 Error, offline, empty and slow-network states (wireframe WF-23) - One page of every message the customer can meet.
States (id: label): main: Main view; each-card-is-a-state-of-a-real-screen: Each card is a state of a real screen
- item 1 One card per situation [FR-007] (Cards): Every message the customer can meet on a phone, a tablet or the kiosk, shown together for review.
- item 2 Wording [FR-007] (Note): Sample wording, to be replaced by Hero's.
- item 3 Offline [FR-013] (Card with Try again): Answers are kept and sent when the connection returns, so progress is not lost across devices.
- item 4 Slow network [FR-007] (Card with progress bar): Says it is still trying and offers Keep waiting.
- item 5 Code not sent [FR-011] (Card): The text message could not be sent; the customer goes back to check the number.
- item 6 Microphone or camera blocked [FR-025] (Card): Tells the customer to allow it, or to type the question instead.
- flow: Go to the lessons -> WF-05 
- flow: Check my number -> WF-02 
- flow: Type instead -> WF-10 
- flow: Back -> WF-05 
- not drawn / open: {"states": ["Each card is a state of a real screen"], "detail": ["Hindi wording", "Illustrations"], "most": "The real app shows one card at a time on the screen where it happens, not all together."}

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