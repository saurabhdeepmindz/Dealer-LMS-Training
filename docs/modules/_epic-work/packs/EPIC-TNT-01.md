# Source pack - EPIC-TNT-01 Tenant onboarding and lifecycle

## FRD features and requirements (id | kind: black = stated, blue = suggested | text)

### FR-001 Tenancy Hierarchy and Tenant Onboarding (module M001)
Overview: Note: Release - MVP. The platform is built tenant-ready and Hero is set up by Deepmindz; the create-tenant screens come later.
Overview: The platform serves many automotive manufacturers (OEMs) from one installation. Each OEM is a tenant. The levels are: the platform owner (Deepmindz), then the tenant (for example Hero MotoCorp), then the tenant's dealers, then the dealers' customers.
Overview: Note: The customer deck describes Hero only. That the product is a multi-tenant platform for many OEMs, with public APIs, was stated by the product owner on Tue, 15 Dec 2026 (Session 04).
Plain words: [{"lead": "", "explanation": "Think of a shopping mall. The mall owner (Deepmindz) lets several brands open shops. Each brand decorates its shop, stocks its own goods and keeps its own sales records, and no brand can walk into another's shop. Inside a brand, each local store (a dealer) has its own manager and numbers. This feature is the mall: it defines who sits at which level, and how a new brand is given its own shop.", "example": "Deepmindz signs a new manufacturer. The platform administrator opens the console, enters the company name, language and region, and names the first manufacturer 
- FR-001.1 | black | The platform shall serve many tenants (one per OEM) from one installation, with the levels Platform owner, Tenant, Dealer and Customer.
- FR-001.2 | blue | The platform administrator shall be able to create a tenant with its company name, short code, primary contact, region and default language, and to name its first tenant administrator, who receives an invitation to set a password.
- FR-001.3 | black | The data of every tenant (customers, progress, coupons, content, keys, logs) shall be kept apart from every other tenant, and each request shall be tied to one tenant from its sign-in or API key, never from a value in the request.
- FR-001.4 | black | Everything specific to Hero MotoCorp (programme name Suraksha Mitra, Hero GoodLife, the safety line, the six vehicle models, reward values) shall be tenant configuration or tenant content, not part of the shared platform.
Table: Screen Field Reference - Create Tenant
Field | Control Type | Description
Company name | Text | Trading name of the OEM.
Short code | Text | Unique short name used in reports and links.
Region and default language | Dropdown | Where data is kept and the starting language.
Primary contact | Text and email | Person who receives the first-administrator invitation.
Programme name | Text | Name shown to the OEM's customers (for Hero: Suraksha Mitra).

### FR-002 Tenant Lifecycle (module M001)
Overview: Note: Release - Later phase.
Overview: A tenant is Active, Suspended or Offboarded. Only the platform administrator changes the state, and every change is recorded.
Plain words: [{"lead": "", "explanation": "A manufacturer's account is not always switched on. A contract may pause, or end for good. This feature lets the platform owner switch an account off and on again, and close it properly at the end. Pausing keeps everything and is reversible; closing removes the stored customer records after a clear confirmation. Because each step is written down with who did it and why, nobody has to guess later what happened.", "example": "A trial ends before the paid contract is signed. The platform administrator suspends the manufacturer on Friday. Its kiosks and phone pages sh
- FR-002.1 | blue | The platform administrator shall be able to see all tenants with their state (Active, Suspended, Offboarded).
- FR-002.2 | blue | Suspending a tenant shall stop sign-in and API access for that tenant with a clear message and shall delete nothing; reactivating shall restore service.
- FR-002.3 | blue | Offboarding shall, after a confirmation step with a reason, remove the tenant's customer data and keys and keep a record of the offboarding for the agreed period (Q-020).
- FR-002.4 | blue | Every change of state shall be recorded with who made it, when and why.
Table: Screen Field Reference - Tenant List and Status
Field | Control Type | Description
Tenant | Table row | Name, short code and state.
State | Badge | Active, Suspended or Offboarded.
Action | Buttons | Suspend, Reactivate, Offboard, each with confirmation.
Reason | Text | Mandatory for Suspend and Offboard.

## Screens (wireframe notes; high-fidelity pages exist for every state)

### PLT-42 Tenants (wireframe WF-42) - Every manufacturer on the platform, with its state.
States (id: label): main: Main view; no-tenants-yet: No tenants yet; loading: Loading; suspend-dialog: Suspend dialog
- item 1 Tenant table [FR-002] (Table, searchable and sortable): Every tenant with its code, programme, dealers, customers and state. The name opens the tenant page.
- item 2 Create a tenant [FR-001] (Primary button): Opens the four-step onboarding.
- item 3 State and row actions [FR-002] (Badge and row menu): Suspend asks for a reason and a confirmation; Reactivate asks for a confirmation. Both are recorded in the tenant history.
- item 4 Offboarding [FR-002] (Rule): Offboarding removes customer data, so it is done only on the tenant page, after a reason and the typing of the tenant code.
- flow: Create a tenant -> WF-43 
- flow: Tenant name or Open -> WF-44 
- flow: Models and avatar -> WF-45 
- flow: Limits and usage -> WF-46 
- not drawn / open: {"states": ["No tenants yet", "Loading"], "detail": ["Pagination for many tenants"], "most": "Filters by region and by date created are not drawn."}

### PLT-43 Create a tenant (wireframe WF-43) - Four steps: company, programme, first administrator, review.
States (id: label): main: Main view; invitation-email-could-not-be-sent: Invitation email could not be sent; duplicate-short-code: Duplicate short code; created: Tenant created
- item 1 Steps [FR-001] (Step indicator): Company, Programme, First administrator, Review. Next checks the step before moving on.
- item 2 Company name [FR-001] (Text field, required): Trading name of the manufacturer.
- item 3 Short code [FR-001] (Text field, required): 3 to 6 letters, unique. Used in reports and links. HERO is already taken in this mock-up.
- item 4 Programme name [FR-001] (Text field, required): The name customers see. Logo and colours are set later by the tenant.
- item 5 First administrator [FR-001] (Name and email): This person receives the invitation to set a password.
- item 6 Review [FR-001] (Summary): Everything entered, before the tenant is created. The tenant starts Active.
- item 7 Invitation sent [FR-001] (Confirmation page): Says what happens next. The new tenant appears in the tenant list.
- flow: Cancel -> WF-42 
- flow: Open the tenant -> WF-44 
- flow: Back to tenants -> WF-42 
- not drawn / open: {"states": ["Invitation email could not be sent", "Duplicate short code"], "detail": ["Region list beyond India", "Branding upload at creation"], "most": "Region is fixed to India for now."}

### PLT-44 Tenant details and lifecycle (wireframe WF-44) - One tenant: details, suspend, reactivate, offboard and the history of changes.
States (id: label): main: Main view; active: Active; suspended: Suspended; offboarded: Offboarded; suspend-dialog: Suspend dialog; offboard-dialog: Offboard dialog, step 1; offboard-confirm: Offboard dialog, step 2
- item 1 Details [FR-001] (Key and value list): Company, code, programme, region, language, contact, dealers and customers.
- item 2 Suspend, Reactivate, Offboard [FR-002] (Buttons with confirmation): Suspend needs a reason. Offboard needs a reason and then the tenant code typed again, because it removes customer data for good.
- item 3 Models and avatar [FR-005] (Summary and link): Which set the tenant uses. Opens the mapping page.
- item 4 Limits and usage [FR-006] (Summary and link): This month's assistant questions against the limit.
- item 5 History [FR-002] (Table): Every change of state with when, who and why. Kept after offboarding.
- flow: Tenants (breadcrumb) -> WF-42 
- flow: Change mapping -> WF-45 
- flow: See limits and usage -> WF-46 
- not drawn / open: {"states": ["Active", "Suspended", "Offboarded"], "detail": ["Impersonate the tenant administrator"], "most": "How long the offboarding record is kept is not decided (see Q-020 in the FRD)."}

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