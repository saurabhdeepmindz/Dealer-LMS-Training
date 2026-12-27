# Source pack - EPIC-RWD-01 Rewards, coupons and loyalty points

## FRD features and requirements (id | kind: black = stated, blue = suggested | text)

### FR-033 Reward Tiers (module M006)
Overview: Note: Release - Later phase. No rewards, points or coupons in the MVP.
Overview: Customers earn rewards as they finish stages of the programme. The platform offers three tiers; what each tier gives is defined by the tenant and is configurable.
Plain words: [{"lead": "", "explanation": "A small reward keeps people going. The programme has three stages: finish Awareness, then Awareness and Education, then all three pillars with the assessment passed. At each stage the manufacturer can offer something. What it offers, and its value, is the manufacturer's choice and can be changed at any time. For Hero the proposal is bonus points, a gear discount and the certificate with a child-helmet offer.", "example": "Hero configures Tier 1 as 100 loyalty points, Tier 2 as 10 percent off riding gear or a discount on membership, and Tier 3 as the certificate pl
- FR-033.1 | black | The platform shall provide three reward tiers tied to stage completion: Tier 1 Awareness, Tier 2 Awareness and Education, Tier 3 all three pillars with assessment passed.
- FR-033.2 | black | What each tier gives, its value, validity and funding shall be defined by the tenant, not fixed in the platform.
- FR-033.3 | black | The values in the deck (100 points; 10 percent off or 100 off membership; 500 off a child helmet) are Hero's starting proposal, to be set by Hero.
- FR-033.4 | black | A tier shall be granted by the platform only when earned, and only once per customer.
Table: Screen Field Reference - Reward Tiers
Field | Control Type | Description
Tier | Label | One, two or three.
Reward type | Dropdown | Points, discount, free service, other.
Value | Number | Set by the tenant.
Validity (days) | Number | Default 90.
Funding note | Text | Who pays.

### FR-034 Coupon Definition by Tenant and Dealer (module M006)
Overview: Note: Release - Later phase.
Overview: Coupons are defined by the tenant, and where the tenant allows it by each dealer. Deepmindz provides the platform and the features; it does not decide the offers.
Plain words: [{"lead": "", "explanation": "The platform is a tool, not a shop. The manufacturer decides what coupons exist and what they give. A manufacturer may let each dealer add its own offers, for example a free tyre check, on top of the manufacturer's. This feature is the place where those coupons are defined, given a value, a validity and a limit, and linked to a reward tier.", "example": "Hero defines a \"10 percent off riding gear\" coupon for Tier 2. One dealership also adds a \"free helmet strap check\" coupon that only its own customers can use. Both appear to the right customers when they reac
- FR-034.1 | black | A tenant administrator shall be able to define coupons with name, type, value, validity, limit and the reward tier that grants it.
- FR-034.2 | black | Where the tenant allows it, a dealer administrator shall be able to define additional coupons valid at its own dealership only.
- FR-034.3 | black | Whether coupons are defined by the tenant only, or also by dealers, shall be a tenant setting.
- FR-034.4 | black | Deepmindz shall not set or fund any offer.
Table: Screen Field Reference - Coupon Definition
Field | Control Type | Description
Coupon name | Text | Shown to the customer.
Type and value | Dropdown and number | Percent off, amount off, free service.
Granted by tier | Dropdown | Tier 1, 2 or 3.
Valid at | Dropdown | All dealers, or a dealer.
Validity and limit | Numbers | Days and number available.

### FR-035 Coupon Issue and Signed Codes (module M006)
Overview: Note: Release - Later phase.
Overview: When a customer earns a tier, the platform issues the coupon with a unique signed code, valid for a set time (default 90 days).
Plain words: [{"lead": "", "explanation": "A coupon is only useful if it cannot be copied or forged. This feature issues each coupon from the platform when it is earned, once, and puts a signed code on it. The signature lets the dealer's console check at once that the code is genuine and unchanged. A forged or altered code is rejected. The coupon is valid for a period set by the manufacturer.", "example": "Meena reaches Tier 2 and receives a coupon with a code and a QR. A friend who types a similar code gets \"not valid\". After 90 days Meena's unused coupon shows as expired."}]
- FR-035.1 | black | Coupons shall be issued by the platform only, on the earning of a tier, once per customer per tier.
- FR-035.2 | black | Each coupon shall carry a unique code signed by the platform so that a forged or altered code is rejected.
- FR-035.3 | black | A coupon shall be valid for the period set by the tenant (default 90 days) and shall then show as expired.
- FR-035.4 | black | Whether a coupon belongs to the tenant as a whole or to one dealer is decided by who defined it (FR-034).

### FR-036 Coupon Redemption at the Dealer (module M006)
Overview: Note: Release - Later phase.
Overview: The dealer redeems a coupon in the dealer console, usually at billing. A coupon can be redeemed only once.
Plain words: [{"lead": "", "explanation": "A coupon has value only when it is used once. At billing, the dealer staff member types or scans the code in the dealer console. The platform checks that the code is genuine, belongs to a valid customer, has not expired, has not been used, and is valid at this dealership. If all is well it marks the coupon used and shows the value to give. A second attempt is refused.", "example": "Sunita presents her gear coupon at the counter. Dinesh scans it and the console says \"valid, 10 percent off gear\". He applies it at billing. When she tries again the next day, the con
- FR-036.1 | black | Dealer staff shall be able to redeem a coupon by entering or scanning its code in the dealer console.
- FR-036.2 | black | The platform shall refuse a coupon that is forged, expired, not valid at this dealer or already used, and shall say which.
- FR-036.3 | black | Redemption shall be recorded with the dealer, staff member and time, and shall be usable once only even if two dealers try at the same moment.
- FR-036.4 | black | Whether coupons are redeemable at any dealer of the tenant or only at the dealer chosen is open and is Q-002.
Table: Screen Field Reference - Redeem Coupon
Field | Control Type | Description
Code | Text or scan | The coupon code.
Check result | Message | Valid, expired, used, or not valid here.
Value to give | Text | What the dealer applies.
Redeem | Button | Marks the coupon used.

### FR-037 Loyalty Points Credit (module M006)
Overview: Note: Release - Later phase.
Overview: Points rewards are credited to the tenant's loyalty programme (for Hero, Hero GoodLife) through a connector that can be swapped.
Plain words: [{"lead": "", "explanation": "Some rewards are points in the manufacturer's own loyalty programme, which never expire and are used at the dealer. This feature credits those points when a tier is earned. It does so through a plug-in for the manufacturer's loyalty system, so each manufacturer can connect its own and the platform does not change. If the loyalty system cannot be reached, the credit is retried later and the customer is told it is on its way.", "example": "When Meena finishes Awareness, 100 bonus points are credited to her Hero GoodLife account. The screen says so, and a minute late
- FR-037.1 | black | When a points reward is earned the platform shall credit the customer's account in the tenant's loyalty programme through a connector (FR-052).
- FR-037.2 | black | Hero GoodLife is the first loyalty connector; others shall be addable without changing the platform.
- FR-037.3 | blue | A failed credit shall be retried and shall never be applied twice.
- FR-037.4 | blue | How the platform reaches GoodLife (service or file) is open (Q-005).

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