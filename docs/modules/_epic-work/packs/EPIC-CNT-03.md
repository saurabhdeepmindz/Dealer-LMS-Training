# Source pack - EPIC-CNT-03 Assistant knowledge: approved answers, vehicle information and review of unanswered questions (interface epic)

## FRD features and requirements (id | kind: black = stated, blue = suggested | text)

### FR-046 Approved Answer Base (module M009)
Overview: Note: Release - After 10 January. Until then content is loaded into the database.
Overview: The set of answers the assistant may give (about 150 in Phase 1), each approved by the tenant's safety team.
Plain words: [{"lead": "", "explanation": "The assistant may only say what the manufacturer's safety team has approved. This feature is that list of approved answers, each with a question, the answer and the languages it is available in. The safety team writes or edits them and signs each one off. When the assistant is asked something, it finds the closest approved answer; unanswered questions from riders guide what to write next.", "example": "The safety team sees a list of 150 answers. A rider question about carrying luggage keeps coming up with no answer. They write one, a colleague checks it, the conte
- FR-046.1 | black | The content owner shall manage a base of about 150 approved answers in Phase 1, each with a question, a short answer, languages and a state.
- FR-046.2 | black | Only approved answers shall be used by the assistant, and the answer base shall be per tenant.
- FR-046.3 | black | The unanswered-questions list shall be available here to guide new answers (FR-026).
- FR-046.4 | black | All lessons, quiz questions, approved answers and vehicle data are configurable per tenant and come from the customer or its agency; Deepmindz provides the loading template and loads only sample content for the MVP.
- FR-046.5 | blue | An approved answer may have a video for each language, and may be marked as a suggested question of the avatar window; the content owner shall see which answers have no video in a language.
- FR-046.6 | black | Each approved answer shall have a topic chosen from a list the tenant keeps (for example Helmets, Tyres and brakes), which groups the questions under "More questions"; the answer base shall support hundreds of answers and the tenant can add more at any time.
Table: Screen Field Reference - Answer Base
Field | Control Type | Description
Question and answer | Text | Short and plain.
Languages | Multi-select | English, Hindi.
State | Badge | Draft, in review, approved, retired.
Approved by and date | Text | For audit.

### FR-047 Vehicle Safety Information (module M009)
Overview: Note: Release - After 10 January.
Overview: Vehicle data for the models the tenant covers, with pictures and the safety points shown in My Vehicle's Safety. Six models in Phase 1.
Plain words: [{"lead": "", "explanation": "The vehicle module is only as good as the data behind it. This feature holds, for each model, the picture, the safety points and what each one does. The manufacturer supplies it for its top models, six at the start, and can add more later. A customer's model is matched to this data so the module can show their own vehicle.", "example": "For each of six models, Hero's team adds a picture and marks eight safety points such as hazard lamps, side-stand cut-off and brakes. When Anil, who bought one of those models, opens the module he sees his own bike with its own poi
- FR-047.1 | black | The content owner shall manage vehicle models, each with picture, hotspots and explanation text, per language.
- FR-047.2 | black | Phase 1 shall cover six models, supplied by the tenant.
- FR-047.3 | blue | A model shall be matched to the customer through the tenant's Customer ID file (FR-053, later), or chosen by the customer.
Table: Screen Field Reference - Vehicle Models
Field | Control Type | Description
Model name | Text | As used by the tenant.
Picture | Image | Main view.
Hotspots | List | Position and text.
State | Badge | Draft or published.

## Screens (wireframe notes; high-fidelity pages exist for every state)

### TEN-31 Assistant settings (wireframe WF-31) - Name, labels, standard answers and the language-model switch.
States (id: label): main: Main view; switch-off: Switch off; limit-reached: Limit reached; no-approved-answers-yet: No approved answers yet; add-answer: Add approved answer (dialog)
- item 1 Assistant name and picture [FR-005] (Text field and picture placeholder): The name and picture customers see on every assistant message. A live preview is beside the form.
- item 2 Labels [FR-023] (Two text fields): The label on approved answers ("AI assistant") and on language-model answers ("Agent response"). They must differ.
- item 3 Approved answers [FR-046] (Table with a side panel to add and edit): The assistant answers from this list first. Each answer has English and Hindi text and a status.
- item 4 Language-model switch [FR-026] (Switch with a confirm dialog): On or off for the tenant. The guardrail note explains that the model answers only road safety and vehicle questions, from approved content, and labels each answer.
- item 5 Monthly usage limit [FR-006] (Number field and usage bar): A whole number from 100 to 100,000, checked on save. Greyed out when the switch is off.
- item 6 Waiting messages [FR-056] (Four rows of time and message): What the avatar says when an answer is slow, and after how many seconds. The times must go up. Defaults 3, 8, 15 and 30 seconds. The picture above is the default character until the tenant uploads its own.
- not drawn / open: {"states": ["Switch off", "Limit reached", "No approved answers yet"], "detail": ["Picture upload and crop", "Import answers from a file"], "most": "Which topics count as road safety and vehicle topics is not drawn as a setting."}

### CNT-32 Unanswered and language-model answers review (wireframe WF-32) - Questions the assistant could not answer, and answers the language model gave.
States (id: label): main: Main view; nothing-waiting: Nothing waiting; hindi-answer-missing: Hindi answer missing; filter-returns-nothing: Filter returns nothing
- item 1 Unanswered tab [FR-026] (Tab with count): Questions the assistant could not answer from the approved answers: the question, how many times it was asked, the last date and the dealer.
- item 2 Language-model answers tab [FR-026] (Tab with count): Answers the language model gave when no approved answer matched. Customers see them labelled "Agent response".
- item 3 Add as approved answer [FR-048] (Button, opens a side panel): Opens a panel with the answer text in English and Hindi. It is saved as a draft and goes live only after review. "Not relevant" removes the question from the list.
- item 4 Actions on a language-model answer [FR-026] (Buttons): Turn a good answer into an approved answer, mark it not relevant, or flag it for the safety team.
- item 5 Flag for the safety team [FR-026] (Status label and button): A flagged answer is marked in red and sent to the safety team. Who the safety team is and how it is told is not defined.
- item 6 Approval of added answers [FR-048] (Rule): The FRD says answers are published only after approval by named people. Who approves answers that come from this list is not agreed.
- flow: Assistant settings link -> WF-31 
- flow: Menu: Dashboard -> WF-26 Through the left menu
- not drawn / open: {"states": ["Nothing waiting", "Hindi answer missing", "Filter returns nothing"], "detail": ["Sorting by times asked", "Reviewer name and date on a draft"], "most": "The review step that publishes a draft is on the content screens, not here."}

## Admin API operations (all areas; take those of your screens) (docs/openapi/CONTRACT-REGISTER.md; cite the ID)

| API-ACC-01 | listUsers | Access | GET | /api/admin/v1/users | draft |  |  |
| API-ACC-02 | inviteUser | Access | POST | /api/admin/v1/users/invitations | draft |  |  |
| API-ACC-03 | resendInvitation | Access | POST | /api/admin/v1/users/{userId}/invitation/resend | draft |  |  |
| API-ACC-04 | changeUserRole | Access | PATCH | /api/admin/v1/users/{userId}/role | draft |  |  |
| API-ACC-05 | deactivateUser | Access | POST | /api/admin/v1/users/{userId}/deactivate | draft |  |  |
| API-ACC-06 | reactivateUser | Access | POST | /api/admin/v1/users/{userId}/reactivate | draft |  |  |
| API-ACC-07 | listRoles | Access | GET | /api/admin/v1/users/roles | draft |  |  |
| API-CNT-01 | listStages | Content | GET | /api/admin/v1/content/stages | draft |  |  |
| API-CNT-02 | createStage | Content | POST | /api/admin/v1/content/stages | draft |  |  |
| API-CNT-03 | updateStage | Content | PATCH | /api/admin/v1/content/stages/{stageId} | draft |  |  |
| API-CNT-04 | deleteStage | Content | DELETE | /api/admin/v1/content/stages/{stageId} | draft |  |  |
| API-CNT-05 | listLessons | Content | GET | /api/admin/v1/content/lessons | draft |  |  |
| API-CNT-06 | createLesson | Content | POST | /api/admin/v1/content/lessons | draft |  |  |
| API-CNT-07 | getLessonForEdit | Content | GET | /api/admin/v1/content/lessons/{lessonId} | draft |  |  |
| API-CNT-08 | updateLesson | Content | PATCH | /api/admin/v1/content/lessons/{lessonId} | draft |  |  |
| API-CNT-09 | deleteLesson | Content | DELETE | /api/admin/v1/content/lessons/{lessonId} | draft |  |  |
| API-CNT-10 | publishLesson | Content | POST | /api/admin/v1/content/lessons/{lessonId}/publish | draft |  |  |
| API-CNT-11 | unpublishLesson | Content | POST | /api/admin/v1/content/lessons/{lessonId}/unpublish | draft |  |  |
| API-CNT-12 | listQuestions | Content | GET | /api/admin/v1/content/questions | draft |  |  |
| API-CNT-13 | createQuestion | Content | POST | /api/admin/v1/content/questions | draft |  |  |
| API-CNT-14 | getQuestion | Content | GET | /api/admin/v1/content/questions/{questionId} | draft |  |  |
| API-CNT-15 | updateQuestion | Content | PATCH | /api/admin/v1/content/questions/{questionId} | draft |  |  |
| API-CNT-16 | publishQuestion | Content | POST | /api/admin/v1/content/questions/{questionId}/publish | draft |  |  |
| API-CNT-17 | archiveQuestion | Content | POST | /api/admin/v1/content/questions/{questionId}/archive | draft |  |  |
| API-CNT-18 | listApprovedAnswers | Content | GET | /api/admin/v1/content/answers | draft |  |  |
| API-CNT-19 | createApprovedAnswer | Content | POST | /api/admin/v1/content/answers | draft |  |  |
| API-CNT-20 | updateApprovedAnswer | Content | PATCH | /api/admin/v1/content/answers/{answerId} | draft |  |  |
| API-CNT-21 | deleteApprovedAnswer | Content | DELETE | /api/admin/v1/content/answers/{answerId} | draft |  |  |
| API-CNT-22 | listUnanswered | Content | GET | /api/admin/v1/content/unanswered | draft |  |  |
| API-CNT-23 | resolveUnanswered | Content | POST | /api/admin/v1/content/unanswered/{itemId}/resolve | draft |  |  |
| API-CNT-24 | flagForSafetyReview | Content | POST | /api/admin/v1/content/unanswered/{itemId}/flag | draft |  |  |
| API-CNT-25 | listAnswerVideos | Content | GET | /api/admin/v1/content/videos | draft |  |  |
| API-CNT-26 | registerAnswerVideo | Content | POST | /api/admin/v1/content/videos | draft |  |  |
| API-CNT-27 | updateAnswerVideo | Content | PATCH | /api/admin/v1/content/videos/{videoId} | draft |  |  |
| API-CNT-28 | deleteAnswerVideo | Content | DELETE | /api/admin/v1/content/videos/{videoId} | draft |  |  |
| API-CNT-29 | setVideosShownFirst | Content | PUT | /api/admin/v1/content/videos/shown-first | draft |  |  |
| API-CNT-30 | startImportCheck | Content | POST | /api/admin/v1/content/imports | draft |  |  |
| API-CNT-31 | getImportReport | Content | GET | /api/admin/v1/content/imports/{importId} | draft |  |  |
| API-CNT-32 | loadImport | Content | POST | /api/admin/v1/content/imports/{importId}/load | draft |  |  |
| API-CNT-33 | getImportTemplate | Content | GET | /api/admin/v1/content/import-template | draft |  |  |
| API-FIL-01 | createUpload | Files | POST | /api/admin/v1/files/uploads | draft |  |  |
| API-FIL-02 | completeUpload | Files | POST | /api/admin/v1/files/uploads/{uploadId}/complete | draft |  |  |
| API-FIL-03 | getFileAddress | Files | GET | /api/admin/v1/files/{fileId}/address | draft |  |  |
| API-NET-01 | listDealers | Network | GET | /api/admin/v1/dealers | draft |  |  |
| API-NET-02 | createDealer | Network | POST | /api/admin/v1/dealers | draft |  |  |
| API-NET-03 | updateDealer | Network | PATCH | /api/admin/v1/dealers/{dealerId} | draft |  |  |
| API-NET-04 | deactivateDealer | Network | POST | /api/admin/v1/dealers/{dealerId}/deactivate | draft |  |  |
| API-NET-05 | activateDealer | Network | POST | /api/admin/v1/dealers/{dealerId}/activate | draft |  |  |
| API-NET-06 | getDealerQrCode | Network | GET | /api/admin/v1/dealers/{dealerId}/qr-code | draft |  |  |
| API-NET-07 | importDealers | Network | POST | /api/admin/v1/dealers/imports | draft |  |  |
| API-PLT-01 | listTenants | Platform | GET | /api/admin/v1/platform/tenants | draft |  |  |
| API-PLT-02 | createTenant | Platform | POST | /api/admin/v1/platform/tenants | draft |  |  |
| API-PLT-03 | getTenant | Platform | GET | /api/admin/v1/platform/tenants/{tenantId} | draft |  |  |
| API-PLT-04 | suspendTenant | Platform | POST | /api/admin/v1/platform/tenants/{tenantId}/suspend | draft |  |  |
| API-PLT-05 | reactivateTenant | Platform | POST | /api/admin/v1/platform/tenants/{tenantId}/reactivate | draft |  |  |
| API-PLT-06 | offboardTenant | Platform | POST | /api/admin/v1/platform/tenants/{tenantId}/offboard | draft |  |  |
| API-PLT-07 | getModelCatalogue | Platform | GET | /api/admin/v1/platform/models | draft |  |  |
| API-PLT-08 | saveDefaultModels | Platform | PUT | /api/admin/v1/platform/models/default | draft |  |  |
| API-PLT-09 | saveTenantModels | Platform | PUT | /api/admin/v1/platform/tenants/{tenantId}/models | draft |  |  |
| API-PLT-10 | listLimitsAndUsage | Platform | GET | /api/admin/v1/platform/limits | draft |  |  |
| API-PLT-11 | saveTenantLimits | Platform | PUT | /api/admin/v1/platform/tenants/{tenantId}/limits | draft |  |  |
| API-RES-01 | getDashboard | Results | GET | /api/admin/v1/reports/dashboard | draft |  |  |
| API-RES-02 | listCustomersReport | Results | GET | /api/admin/v1/reports/customers | draft |  |  |
| API-RES-03 | getCustomerRecord | Results | GET | /api/admin/v1/reports/customers/{customerId} | draft |  |  |
| API-RES-04 | listCertificates | Results | GET | /api/admin/v1/reports/certificates | draft |  |  |
| API-RES-05 | revokeCertificate | Results | POST | /api/admin/v1/reports/certificates/{certificateId}/revoke | draft |  |  |
| API-RES-06 | getUsage | Results | GET | /api/admin/v1/reports/usage | draft |  |  |
| API-RES-07 | startExport | Results | POST | /api/admin/v1/reports/exports | draft |  |  |
| API-RES-08 | getExport | Results | GET | /api/admin/v1/reports/exports/{exportId} | draft |  |  |
| API-SET-01 | getBranding | Settings | GET | /api/admin/v1/settings/branding | draft |  |  |
| API-SET-02 | saveBranding | Settings | PUT | /api/admin/v1/settings/branding | draft |  |  |
| API-SET-03 | getProgrammeSettings | Settings | GET | /api/admin/v1/settings/programme | draft |  |  |
| API-SET-04 | saveProgrammeSettings | Settings | PUT | /api/admin/v1/settings/programme | draft |  |  |
| API-SET-05 | getAssistantSettings | Settings | GET | /api/admin/v1/settings/assistant | draft |  |  |
| API-SET-06 | saveAssistantSettings | Settings | PUT | /api/admin/v1/settings/assistant | draft |  |  |
| API-SET-07 | getMessageSettings | Settings | GET | /api/admin/v1/settings/messages | draft |  |  |
| API-SET-08 | saveMessageSettings | Settings | PUT | /api/admin/v1/settings/messages | draft |  |  |
| API-SET-09 | requestLimitChange | Settings | POST | /api/admin/v1/settings/limit-change-requests | draft |  |  |
| API-STA-01 | staffSignIn | Staff sign-in | POST | /api/admin/v1/auth/sign-in | detailed |  |  |
| API-STA-02 | staffSecondStep | Staff sign-in | POST | /api/admin/v1/auth/second-step | draft |  |  |
| API-STA-03 | staffRefreshToken | Staff sign-in | POST | /api/admin/v1/auth/token/refresh | draft |  |  |
| API-STA-04 | staffSignOut | Staff sign-in | POST | /api/admin/v1/auth/sign-out | draft |  |  |
| API-STA-05 | forgotPassword | Staff sign-in | POST | /api/admin/v1/auth/password/forgot | draft |  |  |
| API-STA-06 | resetPassword | Staff sign-in | POST | /api/admin/v1/auth/password/reset | draft |  |  |
| API-STA-07 | acceptInvitation | Staff sign-in | POST | /api/admin/v1/auth/invitations/accept | draft |  |  |
| API-STA-08 | getMe | Staff sign-in | GET | /api/admin/v1/auth/me | draft |  |  |