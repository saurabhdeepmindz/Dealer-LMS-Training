# Source pack - EPIC-TEN-01 Branding and programme settings

## FRD features and requirements (id | kind: black = stated, blue = suggested | text)

### FR-004 Tenant Configuration and Branding (module M001)
Overview: Note: Release - MVP. Settings, branding and content are loaded into the database from a template Deepmindz provides; the settings screen follows after 10 January.
Overview: Each tenant sets how the programme looks and behaves for its customers without any change to the platform. The platform is white label: a tenant puts its own name, logo and colour on every screen and on the certificate.
Plain words: [{"lead": "", "explanation": "Two manufacturers using the same platform should not look or sound the same. This feature is the settings panel of a manufacturer. It picks its programme name, logo and main colour, the name and picture of its assistant, the wording on the certificate, the languages offered, whether stages unlock one after another, how many questions a quiz has, what score passes, how long a screen may stay idle, and whether the assistant may answer beyond the standard answers. Hero fills it with Suraksha Mitra; another maker fills it with its own identity. Until the settings scre
- FR-004.1 | black | A tenant shall be able to set its programme name, logo, main colour, welcome text, assistant name and picture, the label shown on assistant answers and the certificate wording; every screen, the certificate and the messages shall show them. A new main colour shall be checked for readability before it is saved.
- FR-004.2 | black | A tenant shall be able to choose which languages are offered (English and Hindi content; English, Hindi and Hinglish for the assistant) and which learning modules are switched on.
- FR-004.3 | black | A tenant shall be able to set the number of quiz questions, the pass mark, whether the right answer is shown after each question, whether stages unlock in order (on by default), the kiosk idle time (90 seconds by default) and the length of the "Are you still there?" notice (20 seconds by default). The tenant shall also choose which vehicle types the quiz draws from (FR-027.9).
- FR-004.4 | blue | Changes shall apply to the tenant only, shall be recorded with who made them, and the previous values shall be kept.
- FR-004.5 | black | Until the administration screens are ready (after 10 January) the settings, branding and content shall be loaded straight into the database from a template that Deepmindz provides to the tenant.
- FR-004.6 | black | A tenant shall be able to switch the language-model fallback of the assistant on or off (FR-026) and shall have its own usage limit (FR-006).
- FR-004.7 | black | A tenant shall be able to choose the suggested questions of the avatar window (from its approved answers that have a video), their order, the assistant's picture (a default friendly cartoon character is shown until the tenant supplies one), and the wording and timing of the waiting messages (FR-056.2).
- FR-004.8 | black | A tenant shall be able to add, rename, reorder and remove learning stages (a stage can be removed only when it has no lessons), and to set how many suggested questions the avatar window shows first.
- FR-004.9 | black | A tenant shall be able to set the longest typed question (default 300 characters), the longest spoken question (default 30 seconds), the number of outside questions in a row before examples are shown (default 2), the number of rude messages before the reset message (default 3), and the wording of every avatar message in each language, with a way to restore the standard wording.
Table: Screen Field Reference - Tenant Settings
Field | Control Type | Description
Programme name, logo, main colour | Text and image | What customers see on every screen and on the certificate.
Assistant name, picture and labels | Text and image | Default labels are "AI assistant" and "Agent response".
Languages offered | Multi-select | English, Hindi, and later others.
Modules switched on | Toggles | The nine modules.
Stages unlock in order | Toggle | On by default.
Quiz length and pass mark | Numbers | Defaults 10 questions; pass mark set by the tenant.
Right answer after each question | Toggle | Off by default.
Idle time and notice | Numbers of seconds | 90 and 20 by default.
Assistant fallback on or off | Toggle | The language-model fallback.

## Screens (wireframe notes; high-fidelity pages exist for every state)

### TEN-33 Branding (wireframe WF-33) - Logo, name, primary colour and certificate wording.
States (id: label): main: Main view; invalid-colour-code: Invalid colour code; low-contrast-colour: Low contrast colour; no-logo: No logo
- item 1 Tenant and programme name [FR-004] (Two text fields, required): Shown in the customer app header and on the certificate.
- item 2 Logo [FR-004] (Upload placeholder): The tenant logo for the header. Choose, replace or remove; real upload is not part of the mock-up.
- item 3 Primary colour with live preview [FR-004] (Colour picker, code field, preview card): The preview shows the app header, the main button and the certificate in the chosen colour. A colour that makes white text hard to read is refused.
- item 4 Certificate wording [FR-030] (Title and text, with {name}, {programme} and {tenant}): The words on the "Safety Ready" certificate. The preview fills in a sample name.
- item 5 Language defaults [FR-025] (Dropdown and switch): Which language the app opens in, and whether customers may switch between English and Hindi.
- not drawn / open: {"states": ["Invalid colour code", "Low contrast colour", "No logo"], "detail": ["Dark logo variant for dark headers", "Font choice"], "most": "The Hindi version of the certificate wording is not drawn."}

### TEN-34 Programme settings (wireframe WF-34) - Pass mark, idle time, languages and unlock order.
States (id: label): main: Main view; unsaved-changes: Unsaved changes; a-field-in-error: A field in error; saved: Saved
- item 1 Pass mark [FR-027] (Number field, 1 to 10): Correct answers needed out of 10 to pass the quiz. Skipping a question is allowed and counts as not correct. The sample value is 7.
- item 2 Idle time and notice [FR-012] (Two number fields): After 90 seconds without a touch, a 20 second "Are you still there?" notice shows, then the session ends. Both are tenant settings.
- item 3 Languages [FR-004] (Two switches): English and Hindi. At least one must stay on.
- item 4 Unlock order and certificate [FR-022] (Dropdown and switch): Stages open in sequence, or all are open. The "Safety Ready" certificate can be switched off.
- item 5 Save [FR-004] (Primary button): Checks every field, then saves and says so. Discard puts the saved values back.
- item 6 Question types used in the quiz [FR-027.9] (Six switches with counts): The ten questions are drawn only from the types switched on. Suggested for Hero: Generic and Two-wheeler (361 questions). Saving is refused if the chosen types hold fewer than ten questions.
- item 7 Avatar window settings [FR-004] (Two number fields): How many suggested questions are shown first (3 to 8, a phone shows 4) and the length of a voice conversation (30 to 1800 seconds, default 300 = 5 minutes).
- item 8 Limits for questions [FR-004] (Four number fields): Longest typed question (default 300 characters), longest spoken question (default 30 seconds), outside questions in a row before examples (default 2) and rude messages before the reset message (default 3).
- item 9 Messages [FR-056] (A list with one English and one Hindi box per message): Fourteen messages the avatar says when it cannot answer. A changed message shows "Changed" and a Restore button. A message cannot be empty. They are spoken and shown, and never sent to the language model.
- flow: Branding link -> WF-33 
- flow: Menu: Assistant settings -> WF-31 Through the left menu
- not drawn / open: {"states": ["Unsaved changes", "A field in error", "Saved"], "detail": ["Change history of settings"], "most": "Who changed a setting and when is not shown."}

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