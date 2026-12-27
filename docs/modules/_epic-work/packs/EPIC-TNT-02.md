# Source pack - EPIC-TNT-02 Models, avatar mapping, limits and usage metering

## FRD features and requirements (id | kind: black = stated, blue = suggested | text)

### FR-005 AI Model and Avatar Mapping per Tenant (module M001)
Overview: Note: Release - MVP.
Overview: The assistant's language model, speech service and avatar differ in cost and quality. The platform has a default set, and a tenant can instead be given its own set, depending on the quality and cost it wants.
Plain words: [{"lead": "", "explanation": "Some manufacturers want a very lifelike speaking character and will pay for it; others are happy with a simpler voice and a drawn character at a lower cost. This feature lets the platform owner choose, manufacturer by manufacturer, which \"engine\" speaks and answers. By default a manufacturer gets the platform's standard choice. For a manufacturer that wants better quality, or a cheaper option, a different choice is switched on without touching anything else.", "example": "Hero starts with the platform's standard answer engine and an illustrated character. Later 
- FR-005.1 | black | The platform shall hold a catalogue of answer engines, speech services and avatars, each with a quality and cost tier, and a platform default set.
- FR-005.2 | black | The platform administrator shall be able to map a tenant either to the platform default set or to a set chosen for that tenant (answer engine, speech in, speech out, avatar), and to change it without a new release.
- FR-005.3 | black | The MVP is built on one chosen answer engine and speech service (the MVP scope names OpenAI or Gemini, and Azure speech); both stay replaceable. The customer (tenant) pays for the providers and supplies their keys.
- FR-005.4 | black | Whichever set is used, the assistant shall obey the same safety rules (FR-026): answers only from the tenant's approved content, introduced as an AI, subtitles always on.
- FR-005.5 | blue | The use of each engine shall be counted per tenant so that its cost can be tracked (FR-006).
- FR-005.6 | blue | The mapping shall also cover the model used for the language-model fallback (FR-026), so that its cost and quality can differ per tenant.
- FR-005.7 | black | The platform default for the length of one voice conversation shall be 300 seconds (5 minutes); a tenant can set its own length (FR-004, FR-054.10).
Table: Screen Field Reference - Model and Avatar Mapping
Field | Control Type | Description
Tenant | Dropdown | The tenant being set.
Mode | Radio | Platform default, or set for this tenant.
Answer engine, speech in, speech out | Dropdowns | Chosen from the catalogue with their tier.
Avatar | Dropdown | Illustrated, or licensed persona.
Monthly cost view | Read-only | Usage per engine for the tenant.

### FR-006 Usage Limits, Feature Switches and Metering (module M001)
Overview: Note: Release - MVP. MVP: the usage limit on the assistant; the rest of the metering follows after 10 January.
Overview: The platform counts what each tenant uses (customers, sessions, assistant questions, speech minutes, messages sent) and lets the platform administrator set limits and switch optional capabilities per tenant.
Plain words: [{"lead": "", "explanation": "A platform shared by many manufacturers needs a meter and a fuse box. The meter counts how much each manufacturer uses, so the platform owner can work out what to charge and what it costs. The fuse box lets the platform owner set a ceiling or switch a capability off for one manufacturer, so one busy manufacturer cannot slow down the others. Billing itself is done elsewhere.", "example": "In December Hero's programme answers 41,000 assistant questions and sends 9,000 WhatsApp certificates. The usage report shows these per dealer group. When the assistant reaches 90
- FR-006.1 | blue | The platform shall count, per tenant and per month, active customers, sessions, assistant questions, speech minutes and messages sent.
- FR-006.2 | blue | The platform administrator shall be able to set limits per tenant and to switch optional capabilities (for example the avatar tier, WhatsApp sharing, public API access) on or off.
- FR-006.3 | blue | When a limit is reached the platform shall refuse further use of that capability with a clear message and shall warn the administrators at 80 percent.
- FR-006.4 | blue | Usage shall be viewable and exportable per tenant and period; invoicing is outside the platform.
- FR-006.5 | black | The use of the language-model fallback shall have a usage limit per tenant; when it is reached the assistant shall answer only from the standard answers and say so.
Table: Screen Field Reference - Tenant Limits and Usage
Field | Control Type | Description
Limit | Number | Per month, per capability.
Capability switches | Toggles | Optional features on or off.
Usage this month | Table | Counts against each limit.
Export | Button | Download for a period.

## Screens (wireframe notes; high-fidelity pages exist for every state)

### PLT-45 Models and avatar (wireframe WF-45) - The platform default set and each tenant's mapping.
States (id: label): main: Main view; unsaved-changes: Unsaved changes; voice-length-out-of-range: Voice length out of range; mapping: Mapping drawer
- item 1 Platform default set [FR-005] (Four pick lists): Answer engine, speech to text, text to speech and avatar, chosen from the catalogue. The catalogue and its costs are still to be fixed (OI-002).
- item 2 Voice conversation length [FR-025] (Number, seconds): The default length of one live voice conversation: 300 seconds (5 minutes). Each tenant can set its own on the limits page.
- item 3 Save defaults [FR-005] (Primary button): Applies from each tenant's next session. Checks the voice length is 30 to 1800 seconds.
- item 4 Tenant mapping [FR-005] (Table with Change button): Each tenant uses the default set or its own, without a new release.
- item 5 Own set [FR-005] (Side panel): The pick list for a tenant's own engines and its keys is not drawn.
- flow: Limits and usage (menu) -> WF-46 
- flow: Tenants (menu) -> WF-42 
- not drawn / open: {"states": ["Unsaved changes", "Voice length out of range"], "detail": ["Catalogue of engines and costs", "Own-set pick list"], "most": "The catalogue is not drawn because it is not yet agreed."}

### PLT-46 Limits and usage (all tenants) (wireframe WF-46) - Usage against limits for every tenant; set limits and switches.
States (id: label): main: Main view; over-100: Over 100%25; no-limit-set: No limit set; loading: Loading; limits-drawer: Set limits drawer
- item 1 Usage table [FR-006] (Table with bars): Per tenant: assistant questions, language-model calls and speech minutes against the limit. Bars turn amber at 80% and red at 100%.
- item 2 80% warning [FR-006] (Note): Names the tenants that passed 80% of a limit. Their administrators are warned too.
- item 3 Set limits [FR-006] (Side panel): Monthly limits, the tenant's voice conversation length, and switches for the language-model fallback, WhatsApp sharing and public API access.
- item 4 Month and Export [FR-006] (Dropdown and button): Switches the period and exports the figures. Invoicing is outside the platform.
- item 5 At the limit [FR-006] (Rule): The capability stops with a clear message; the assistant keeps answering from approved content only.
- flow: Tenants (menu) -> WF-42 
- flow: Models and avatar (menu) -> WF-45 
- not drawn / open: {"states": ["Over 100%", "No limit set", "Loading"], "detail": ["Trend over several months"], "most": "Usage over time is not drawn."}

### TEN-38 Usage and limits (wireframe WF-38) - Assistant and speech usage against the tenant limits.
States (id: label): main: Main view; limit-reached: Limit reached; no-usage-yet: No usage yet; request-change: Request a change (dialog)
- item 1 Usage against the limit [FR-006] (Cards with progress bars): Assistant questions, language-model calls and speech minutes used, against the limits set for the tenant, with what is left.
- item 2 Warning at 80% [FR-006] (Warning message and state label): A message and an amber label show once a figure passes 80% of its limit.
- item 3 Request a change [FR-006] (Button, opens a side panel): Limits are set by the platform owner. The tenant sends a request with the new number and the reason.
- item 4 Period [FR-006] (Dropdown): This month or last month.
- item 5 What happens at the limit [FR-006] (Rule): Our proposal is that at 100% the assistant answers from approved content only.
- flow: Menu: Dashboard -> WF-26 Through the left menu
- flow: Menu: Assistant settings -> WF-31 Through the left menu
- not drawn / open: {"states": ["Limit reached", "No usage yet"], "detail": ["Daily chart", "Cost view"], "most": "The customer pays for cloud and providers, so a cost view may be wanted later."}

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