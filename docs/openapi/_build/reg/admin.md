# Contract register

Generated from `admin.v1.json` (version 1.0.0) by `check_contract.py`. Owner and consumer columns are kept by hand.

| ID | Operation | Group | Method | Path | Status | Owner story | Consumer stories |
|---|---|---|---|---|---|---|---|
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

Operations: 86.
