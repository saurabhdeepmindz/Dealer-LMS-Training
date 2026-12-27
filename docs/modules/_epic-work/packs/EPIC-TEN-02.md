# Source pack - EPIC-TEN-02 Dealers, QR codes and access channels

## FRD features and requirements (id | kind: black = stated, blue = suggested | text)

### FR-003 Dealer Network Management (module M001)
Overview: Note: Release - MVP. Dealers and their QR codes are loaded into the database until the administration screens exist.
Overview: Dealers sit below the tenant. A tenant administrator keeps the list of its dealers, says whether each has a Drive Safe room (kiosk) or a QR poster only, and groups them (for example city, region, pilot or control).
Overview: Note: Phase 1 for Hero is 5 large dealers with Drive Safe rooms and 15 small QR dealers in Gurugram, plus 5 control dealers that are only measured (deck p.18).
Plain words: [{"lead": "", "explanation": "A manufacturer sells through many dealerships and wants to know how each one is doing. This feature is the dealer address book of the programme. Each dealership is listed with its type (a big screen in a room, or a poster with a QR code), its city and its manager. Dealers can be put into groups, such as pilot dealers and comparison dealers, so results can be compared fairly.", "example": "Hero's administrator uploads a sheet of 25 Gurugram dealers. Five are marked \"Drive Safe room\", fifteen \"QR poster\" and five \"comparison only\". Every dealer gets its own co
- FR-003.1 | blue | A tenant administrator shall be able to add, edit, deactivate and bulk-load dealers, each with a code, name, city, type (Drive Safe room or QR poster) and group.
- FR-003.2 | black | Dealers shall be groupable (for example city, region, pilot, control) so that reports can compare groups.
- FR-003.3 | blue | The platform shall give each dealer its own QR code and web address for the poster, and register each kiosk against its dealer.
- FR-003.4 | black | A dealer shall be shown only its own customers, coupons and figures; a tenant administrator shall see all dealers of the tenant; no tenant shall see another tenant's dealers.
Table: Screen Field Reference - Dealers
Field | Control Type | Description
Dealer code and name | Text | Unique within the tenant.
City and address | Text | Used in reports.
Type | Dropdown | Drive Safe room, QR poster, or comparison only.
Group | Dropdown | Pilot, control, region.
Dealer manager | Text and email | Person invited as dealer administrator.
Bulk load | Button | Upload a sheet of dealers; shows accepted and refused rows.

### FR-007 Access Channels: Kiosk, Phone and WhatsApp (module M001)
Overview: Note: Release - MVP.
Overview: Customers reach the programme on the Drive Safe kiosk (a large touch screen in the showroom) or on their own phone by scanning the dealer's QR code. The screens are fully responsive and work on phone, tablet, web and kiosk. WhatsApp is a later channel.
Plain words: [{"lead": "", "explanation": "The same programme must work on a large screen in a showroom and on a small phone at a poster. The kiosk is a touch screen 1440 pixels wide that shows the same screens as the phone, laid out with the guide on one side and the lesson on the other and with larger buttons. The phone version needs no app: the customer scans the dealer's code and registers. Tablets and ordinary computers are served by the same design.", "example": "Anil buys a bike at a large dealership and tries the Drive Safe screen while the papers are prepared; it shows his own bike. At home that e
- FR-007.1 | black | The platform shall provide a Drive Safe kiosk application for large dealers with big-screen layout, voice and touch.
- FR-007.2 | black | The platform shall provide a responsive web application for phones, tablets, computers and the kiosk, opened by scanning the dealer's QR code; the kiosk is a touch screen 1440 pixels wide with the same screens as the phone.
- FR-007.3 | black | The kiosk and phone application shall use the same account and progress (FR-013) and shall support English and Hindi in Phase 1.
- FR-007.4 | black | The certificate shall be shared through the phone's own sharing options and a QR code; delivery through WhatsApp is a later feature (FR-031).
- FR-007.5 | black | The look and feel shall follow the approved sample screens and the project system design (colours, Inter type, spacing and components); the same red-and-white look shall be used for the administration screens.
- FR-007.6 | blue | Touch targets shall be at least 48 pixels on phone and tablet and 72 pixels on the kiosk, and text shall be readable in English and Hindi.

## Screens (wireframe notes; high-fidelity pages exist for every state)

### TEN-35 Dealers and QR codes (wireframe WF-35) - Add dealers and print their QR codes.
States (id: label): main: Main view; no-dealer-found: No dealer found; inactive-dealer-scanned-by-a-customer: Inactive dealer scanned by a customer; add-dealer: Add dealer (dialog); qr-code: QR code (dialog)
- item 1 Dealer list [FR-003] (Table with search and city filter): Each dealer with city, dealer code, customers registered and status.
- item 2 Add dealer [FR-003] (Button, opens a side panel): Name, city and dealer code. The code must be new. On saving, the QR code shows at once.
- item 3 QR code [FR-007] (Button, opens a side panel): Shows the dealer's QR code with Download and Print. A customer who scans it lands in the programme with this dealer already chosen.
- item 4 Bulk upload [FR-003] (Button, placeholder): Upload many dealers from one file. Drawn as a placeholder; not in the first release.
- item 5 Dealer list and code format [FR-003] (Data): The dealer list and the code format come from Hero.
- flow: Customers of this dealer -> WF-36 
- flow: Menu: Dashboard -> WF-26 Through the left menu
- not drawn / open: {"states": ["No dealer found", "Inactive dealer scanned by a customer"], "detail": ["Edit dealer", "Move a dealer to another city", "Real QR picture"], "most": "The QR in this mock-up is a sample picture, not a working code."}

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