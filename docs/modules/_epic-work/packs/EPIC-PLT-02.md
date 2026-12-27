# Source pack - EPIC-PLT-02 Platform foundation, rollout and monitoring

## FRD features and requirements (id | kind: black = stated, blue = suggested | text)

### FR-008 Rollout and Deployment (module M001)
Overview: Note: Release - MVP.
Overview: The MVP goes live with Hero in Gurugram; the content and administration data are loaded before 10 January. The platform runs in the cloud, in the customer's own cloud account on serverless services, and the customer pays for the cloud environment.
Plain words: [{"lead": "", "explanation": "A good programme has to reach the showroom. This feature covers how the first manufacturer is put into service: the screens installed in five large dealerships, the posters placed in fifteen smaller ones, a trial before the launch, and the platform itself running in the cloud so nothing is installed on the dealer's computers. A new manufacturer can be added later without building anything new.", "example": "In the weeks before launch the screens are installed in five Gurugram dealerships, posters are put up in fifteen more, and staff are briefed in one short talk.
- FR-008.1 | black | Phase 1 shall cover 5 large dealers with Drive Safe screens and 15 small dealers with QR posters, all in Gurugram, live on 4 January 2027, with English and Hindi production content.
- FR-008.2 | black | The platform shall run on serverless cloud services of AWS, in the customer's own AWS account for Hero; the customer pays for the cloud environments. Later tenants share the platform with separate data unless one pays for its own environment (OI-001, OI-010).
- FR-008.3 | black | A new tenant shall be put into service by configuration and content only, with no new installation.
- FR-008.4 | black | Phase 2 (games, NCR rollout) and Phase 3 (riding simulator) are outside this document.

### FR-010 Performance, Availability and Monitoring (module M001)
Overview: Note: Release - MVP.
Overview: The targets below are proposals to be agreed with the first tenant and validated in testing.
Plain words: [{"lead": "", "explanation": "People will stand at a screen in a showroom, so it must answer quickly and not break. This feature sets the targets for speed, uptime and monitoring, and says that a failure in one part, such as the speech service, must not stop the rest of the programme from working. The numbers are starting proposals that will be checked in tests before they are treated as promises.", "example": "A customer taps a hazard clip and it starts within two seconds. If the speech service is slow, the assistant shows its answer as text first and speaks a moment later. Operations staff s
- FR-010.1 | blue | Screens shall respond within about 2 seconds for normal actions, and the assistant shall start answering within about 3 seconds (proposed, to be validated).
- FR-010.2 | blue | The platform shall aim for 99.5 percent availability in Phase 1 (proposed).
- FR-010.3 | black | Videos and static files shall be delivered through a content delivery network so that they play smoothly on kiosks and phones.
- FR-010.4 | black | Background work (sending messages, reports, scheduled jobs) shall run through the cloud's queue and scheduling services so that it never slows the screens; logs and alerts shall be available to operations (the design of queues and caching on serverless services is OI-011).
- FR-010.5 | black | At least 98 percent of audited assistant answers shall be correct and none unsafe.
Table: Targets (Non-functional Parameters)
Parameter | Meaning | Target | How measured
Screen response | Time for a normal tap to show its result | about 2 seconds | Timing in test and in use
Assistant start | Time until the first part of the answer appears | about 3 seconds | Timing in test and in use
Availability | Share of time the service is usable | 99.5 percent | Monthly monitoring
Answer accuracy | Audited answers that are correct and safe | 98 percent correct, none unsafe | Answer audit before launch

## All API operations in the contract (docs/openapi/CONTRACT-REGISTER.md; cite the ID; operations not listed do not exist yet)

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
| API-HLT-01 | getLiveness | Health | GET | /health/live | draft |  |  |
| API-HLT-02 | getReadiness | Health | GET | /health/ready | draft |  |  |
| API-PUB-01 | checkCertificate | Public check | GET | /api/public/v1/certificates/{serial} | detailed |  |  |