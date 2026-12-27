# Source pack - EPIC-CUS-07 Safety Ready certificate, sharing and public check page

## FRD features and requirements (id | kind: black = stated, blue = suggested | text)

### FR-030 Safety Ready Certificate (module M005)
Overview: Note: Release - MVP.
Overview: A certificate earned on passing all three stages. It carries a signed code, a serial number and a QR code that opens a public check page. By default it is called the Safety Ready certificate; the tenant can change the name.
Plain words: [{"lead": "", "explanation": "The certificate is the proof that a rider has gone through the programme. It is made by the platform only when the customer has earned it, once per customer, and carries a signed code so nobody can print a fake. It shows the programme name, the customer's name and date. It can be saved and shared. For the first manufacturer it is the Safety Ready certificate.", "example": "When Meena passes the last check, a certificate appears with her name, the date and a short code. A person scanning the code at the dealer sees it is genuine. A copy typed by someone else shows 
- FR-030.1 | black | The platform shall issue the certificate only when the customer has completed all three stages and passed the assessment, once per customer.
- FR-030.2 | black | Each certificate shall carry a signed code, a serial number and a QR code that opens a public page saying whether it is valid; a forged or altered code is rejected.
- FR-030.3 | black | The name (default "Safety Ready certificate"), wording, logo and design shall come from the tenant's settings; it shall show the learner's name, the completion date and the dealer.
- FR-030.4 | black | The customer shall be able to view the certificate, download it as a PDF and, if not yet earned, see what is still to do.
Table: Screen Field Reference - Certificate
Field | Control Type | Description
Customer name and date | Text | From the record.
Programme name | Text | From tenant settings.
Signed code | Code and QR | For checking.
Save and share | Buttons | Download or send by WhatsApp.

### FR-031 Certificate Sharing (module M005)
Overview: Note: Release - MVP. Sharing through the phone's own options and a QR code; the WhatsApp channel is later.
Overview: The customer can share the certificate through the phone's own sharing options or by showing its QR code. Delivery through the tenant's WhatsApp channel is a later feature.
Plain words: [{"lead": "", "explanation": "A certificate is more useful when it can be shared with family. In the MVP the customer taps Share and chooses any app on the phone, or shows the QR code on the certificate. Sending through the manufacturer's own WhatsApp business channel comes later, because it needs the manufacturer's channel details and the customer's agreement.", "example": "After passing, Sunita taps \"Share certificate\", picks her family chat and sends it. Later, when the manufacturer's WhatsApp channel is connected, the same button can also send it from the manufacturer's channel."}]
- FR-031.1 | black | The customer shall be able to share the certificate through the phone's sharing options and by its QR code.
- FR-031.2 | black | Later, messages shall go through the tenant's WhatsApp channel as a connector (FR-052) and only with the customer's consent (FR-015).
- FR-031.3 | blue | If the message fails the customer shall be offered a download instead.

## Screens (wireframe notes; high-fidelity pages exist for every state)

### CUS-16 Certificate (phone view) (wireframe WF-16) - The Safety Ready certificate on the phone.
States (id: label): main: Main view; hindi-text: Hindi text; long-name: Long name
- item 1 Certificate card [FR-030] (Card): The "Safety Ready" certificate with the tenant's logo and programme name.
- item 2 Name and date [FR-030] (Text): The name given at registration and the date issued.
- item 3 Serial number and QR code [FR-030] (Text and QR placeholder): A unique serial number and a QR code that opens the public check page.
- item 4 View full certificate [FR-030] (Primary button): Opens the large view with the PDF download.
- item 5 Share [FR-031] (Secondary button): Opens the share sheet.
- flow: View full certificate -> WF-17 
- flow: Share -> WF-18 
- flow: Back to home -> WF-05 
- flow: Quiz not passed -> WF-19 Opens automatically
- flow: Ask button (assistant) -> WF-10 Stays in view on this screen; Close returns here
- not drawn / open: {"states": ["Hindi text", "Long name"], "detail": ["Real wording and layout"], "most": "The certificate design is a placeholder until Hero approves it."}

### CUS-17 Certificate full view (wireframe WF-17) - The certificate full screen, with download.
States (id: label): main: Main view; preparing-the-pdf: Preparing the PDF; download-failed: Download failed
- item 1 Certificate [FR-030] (Large card): The full certificate.
- item 2 Genuine-check note [FR-030] (Note): The serial number and QR code let anyone check the certificate.
- item 3 Download PDF [FR-030] (Primary button): Prepares the PDF and saves it to the phone. Here it shows a sample message.
- item 4 Share [FR-031] (Secondary button): Opens the share sheet.
- item 5 PDF layout [FR-030] (Note): The PDF is a landscape A4 page, in the customer's language.
- flow: Download PDF -> WF-17 Stays here; shows a message
- flow: Share -> WF-18 
- flow: Back -> WF-16 
- flow: Ask button (assistant) -> WF-10 Stays in view on this screen; Close returns here
- not drawn / open: {"states": ["Preparing the PDF", "Download failed"], "detail": ["Hindi text"], "most": "The failed-download message is not drawn; it belongs with the error states (WF-23)."}

### CUS-18 Share the certificate (wireframe WF-18) - The phone's own share options.
States (id: label): main: Main view; sharing-cancelled: Sharing cancelled; no-app-to-share-with: No app to share with
- item 1 Certificate preview [FR-031] (Card): What will be shared.
- item 2 Share options [FR-031] (Grid of options): The phone's own share sheet: messaging apps, email, save image, copy link. Drawn here only as a stand-in.
- item 3 Public check link [FR-030] (Link): The shared link opens the public check page, where anyone can see the certificate is genuine.
- item 4 Close [FR-031] (Secondary button): Returns to the certificate.
- flow: Open the check page -> WF-24 Proposed screen
- flow: Close or Back -> WF-16 
- flow: Ask button (assistant) -> WF-10 Stays in view on this screen; Close returns here
- not drawn / open: {"states": ["Sharing cancelled", "No app to share with"], "detail": ["Real share sheet is the phone's own"], "most": "Delivery by the tenant's WhatsApp channel is a later feature and is not drawn."}

### CUS-19 Certificate not yet earned (wireframe WF-19) - What is left to do before the certificate.
States (id: label): main: Main view; quiz-not-taken: Quiz not taken; quiz-not-passed: Quiz not passed
- item 1 Locked state [FR-030] (Icon and heading): Says plainly that the certificate is not earned yet.
- item 2 What is left [FR-022] (Step list): The three stages with their state, so the customer sees what remains.
- item 3 Go to the quiz [FR-027] (Primary button): Opens the assessment introduction.
- item 4 Sample progress [FR-022] (Note): The steps here are sample values; in the product they follow the customer's progress.
- flow: Go to the quiz -> WF-11 
- flow: Back to home -> WF-05 
- flow: Ask button (assistant) -> WF-10 Stays in view on this screen; Close returns here
- not drawn / open: {"states": ["Quiz not taken", "Quiz not passed"], "detail": ["Hindi text"], "most": "The link to a specific unfinished lesson is not drawn."}

### CUS-24 Certificate check page (public) (wireframe WF-24) - Anyone scans the code and sees whether the certificate is genuine.
States (id: label): main: Main view; genuine: Genuine; not-found: Not found; hindi-text: Hindi text
- item 1 Serial number [FR-030] (Text field and Check): The page opens from the QR code on the certificate. The serial can also be typed. Sample serial SM-2026-004217 is genuine; anything else is not found.
- item 2 Result [FR-030] (Result card): A genuine certificate shows the tenant, name, date and serial number. Anything else says it was not found.
- item 3 No personal contact data [FR-015] (Rule): The mobile number and dealer are never shown on the public page.
- item 4 Switch example [FR-030] (Secondary button): Review aid: switches between the genuine and not-found results. It is not part of the real page.
- flow: Check -> WF-24 Same screen
- not drawn / open: {"states": ["Genuine", "Not found", "Hindi text"], "detail": ["Revoked certificate"], "most": "A certificate that was withdrawn is not drawn."}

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