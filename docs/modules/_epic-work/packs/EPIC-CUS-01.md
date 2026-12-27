# Source pack - EPIC-CUS-01 Welcome, registration, consent and code sign-in

## FRD features and requirements (id | kind: black = stated, blue = suggested | text)

### FR-011 Customer Registration, Sign-in and OTP (module M002)
Overview: Note: Release - MVP.
Overview: A customer registers once with a mobile number and name, agrees to the consent notice, and proves the number with a one-time code (OTP) sent by text message. The platform then creates the customer's Customer ID. The customer arrives through the dealer's QR code, which links them to that dealer. The text message provider is supplied by the tenant and can be swapped.
Plain words: [{"lead": "", "explanation": "Customers should not need a password, an app or an ID that the dealer must look up. The customer scans the dealer's code, types a mobile number and name, agrees to a short notice and enters a code sent to the phone. That proves the number, creates the customer's own record and a Customer ID, and ties the customer to the dealer whose code was scanned. Next time the same number and a new code bring the customer back to the same progress. The text message service is a plug-in the manufacturer provides.", "example": "Sunita scans the poster at a dealer, enters her num
- FR-011.1 | black | A customer shall register with a mobile number and name, accept the consent notice, and verify the number with a one-time code sent by text message; the platform shall then generate the Customer ID. Registration and sign-in shall work on the kiosk and on the phone.
- FR-011.2 | blue | Codes shall expire after a short time, be single-use, and be limited in number of tries and of requests; the screen shall show a wrong code, an expired code and a wait before sending again.
- FR-011.3 | black | The text message provider shall be a connector chosen by the tenant (FR-052); the tenant provides it and pays for it.
- FR-011.4 | black | The platform shall generate and keep the Customer ID; the tenant's daily Customer ID file is not needed in the MVP (FR-053 is a later feature).
- FR-011.5 | blue | A returning customer shall sign in with the same mobile number and a new code and shall be recognised as the same person on any device.
- FR-011.6 | black | The customer shall be linked to the dealer whose QR code was scanned; the kiosk shall be registered against its dealer.
Table: Screen Field Reference - Registration and Sign-in
Field | Control Type | Description
Mobile number | Text | Ten digits.
Name | Text | As the customer wants to be addressed.
Consent notice | Checkbox and text | Short notice with a link to the full text.
Send code | Button | Sends the one-time code by text message.
Code | Six boxes | Six digits, with a clear message when wrong or expired.
Send again | Button | Available after a short wait.

### FR-015 Customer Consent and Minimum Data (module M002)
Overview: Note: Release - MVP.
Overview: The platform keeps only what the programme needs and asks for consent where data is used beyond the learning itself.
Plain words: [{"lead": "", "explanation": "A rider is trusting the programme with a phone number and some results. This feature says what is kept and why: the Customer ID, progress, scores and rewards. It asks for the customer's agreement before sending messages or using their answers to improve the programme, and it lets them see and withdraw it. Nothing is kept about children who join in, and no identity document numbers are held.", "example": "At registration Sunita sees a short note in Hindi saying what is kept and that she can have a certificate sent by WhatsApp. She agrees to the certificate but not 
- FR-015.1 | black | At registration the platform shall show a short consent notice in the customer's language and record the choices made (learning record, messages, insight use) before the one-time code is sent.
- FR-015.2 | black | The platform shall keep nothing about children and no Aadhaar number, and shall store no face or voice recordings.
- FR-015.3 | blue | A customer shall be able to withdraw a consent; the platform shall then stop the matching use.
- FR-015.4 | blue | Who holds the consent record, the tenant or the platform, is open (Q-009).

## Screens (wireframe notes; high-fidelity pages exist for every state)

### CUS-01 Welcome (wireframe WF-01) - The first screen: the assistant greets the customer and invites them to start.
States (id: label): main: Main view; hindi-text: Hindi text; kiosk-with-a-dealer-name-from-the-qr: Kiosk with a dealer name from the QR
- item 1 Tenant logo and programme name [FR-004] (Header): The manufacturer's logo and the programme name. Both are set by the tenant.
- item 2 Assistant greeting [FR-023] (Assistant card): The assistant says hello. Its name and picture are tenant settings; the label "AI assistant" is also a setting.
- item 3 Language [FR-016] (English / Hindi switch): One switch for the whole app.
- item 4 Get started [FR-011] (Primary button): New customers register. Returning customers use "I already registered".
- flow: Get started -> WF-02 
- flow: I already registered -> WF-04 
- flow: Menu -> WF-20 Missing screen, drawn later
- not drawn / open: {"states": ["Hindi text", "Kiosk with a dealer name from the QR"], "detail": ["Real logo", "Final wording"], "most": "The wording is from the sample screens and will be replaced by the content agency."}

### CUS-02 Registration (name and mobile number) (wireframe WF-02) - The customer gives a name and mobile number and agrees to the terms.
States (id: label): main: Main view; mobile-number-already-registered: Mobile number already registered; text-message-could-not-be-sent: Text message could not be sent
- item 1 Dealer line [FR-011] (Read-only text): The dealer is known from the QR code the customer scanned; the customer does not choose it.
- item 2 Name [FR-011] (Text field, required): Shown on the home screen and the certificate.
- item 3 Mobile number [FR-011] (Number field, 10 digits): The code is sent here.
- item 4 Consent [FR-015] (Tick box with link): The customer must agree before the code is sent. The wording comes from Hero.
- item 5 Send code [FR-011] (Primary button): Checks the fields, then sends the code.
- flow: Read what you agree to -> WF-03 Missing details, drawn later
- flow: Send code -> WF-04 
- flow: Back -> WF-01 
- not drawn / open: {"states": ["Mobile number already registered", "Text message could not be sent"], "detail": ["Child or guardian rule"], "most": "What happens when the number is already registered is not drawn."}

### CUS-03 Consent (wireframe WF-03) - What the customer agrees to, in short and in full.
States (id: label): main: Main view; hindi-text: Hindi text; full-text-failed-to-load: Full text failed to load
- item 1 Short summary [FR-015] (Heading and three choices): What the programme keeps, in a few lines, in the customer's language.
- item 2 Consent choices [FR-015] (Tick boxes): Learning record (needed), messages and improving the lessons (optional). The choices are recorded before the code is sent.
- item 3 What is never kept [FR-015] (Note): Nothing about children, no Aadhaar number, no face or voice recordings.
- item 4 Full text [FR-015] (Expandable text): The complete notice, scrollable. The wording is sample content until the tenant supplies it.
- item 5 Changing the choices later [FR-015] (Note): A customer can withdraw a choice, and the matching use then stops. The place to do it (menu) is proposed.
- item 6 Back to registration [FR-011] (Primary button): Saves the choices and returns to registration, where the customer ticks the agreement box.
- flow: Back to registration or Back arrow -> WF-02 
- flow: Menu -> WF-20 Proposed screen
- not drawn / open: {"states": ["Hindi text", "Full text failed to load"], "detail": ["Withdraw a choice later (screen not drawn)", "Who holds the consent record (open in the FRD)"], "most": "Where a customer withdraws consent is not drawn."}

### CUS-04 Enter the code (wireframe WF-04) - The customer types the 6-digit code sent to their phone.
States (id: label): main: Main view; code-expired: Code expired; too-many-wrong-codes: Too many wrong codes
- item 1 Code boxes [FR-011] (6 single-digit boxes): Typing moves to the next box. Any code except 000000 works in this mock-up; 000000 shows the wrong-code message.
- item 2 Resend [FR-011] (Link with countdown): Resend becomes available after 30 seconds.
- item 3 Verify [FR-011] (Primary button): On success the customer ID is created and the home screen opens.
- flow: Verify -> WF-05 
- flow: Change number -> WF-02 
- not drawn / open: {"states": ["Code expired", "Too many wrong codes"], "detail": [], "most": "The lock-out after too many wrong codes is not drawn."}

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