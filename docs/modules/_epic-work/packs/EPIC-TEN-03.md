# Source pack - EPIC-TEN-03 Results: dashboard, customers, certificates register and summaries

## FRD features and requirements (id | kind: black = stated, blue = suggested | text)

### FR-042 Network Monitoring and Participation Analytics (module M008)
Overview: Note: Release - After 10 January.
Overview: The tenant administrator sees all its dealers on one dashboard: participation, trends and which dealers need attention.
Plain words: [{"lead": "", "explanation": "The manufacturer wants the whole picture, not one dealership at a time. This feature shows all dealers together: how many customers took part, how it changes week by week, and which dealers are far above or below the others. The manufacturer administrator can open any dealer. It is the manufacturer's main view of whether the programme is working.", "example": "Hero's administrator opens the dashboard and sees 1,900 customers took part this month across 20 dealers. Three dealers are well below average. She opens one, sees its screen is rarely used, and asks the dea
- FR-042.1 | black | The tenant dashboard shall show customer participation, trends and a ranking of all dealers of the tenant.
- FR-042.2 | blue | The administrator shall be able to filter by dealer group, city and period, and open any dealer.
- FR-042.3 | black | Figures shall be compared for pilot dealers against control dealers.
- FR-042.4 | black | The tenant administrator shall see only its own tenant's data.
Table: Screen Field Reference - Tenant Dashboard
Field | Control Type | Description
Period and filters | Controls | Dealer group, city, period.
Participation | Chart | Customers over time.
Dealer ranking | Table | Dealers by participation and score.
Pilot against control | Chart | Difference between the groups.

### FR-043 Assessment, Completion and Reward Reports (module M008)
Overview: Note: Release - After 10 January.
Overview: Reports on assessment results, completion and rewards, to help the tenant measure the programme against its targets.
Plain words: [{"lead": "", "explanation": "The manufacturer needs numbers to show that the programme works: how many finished, how well they did, how much was given away. This feature prepares reports on completion, assessment results, awareness gain and rewards given and redeemed, per dealer and per period, with comparisons to the control dealers. They can be downloaded for management meetings.", "example": "The monthly report shows that 68 percent of buyers at Drive Safe dealers finished the hazard check, the awareness score rose by 28 points, and 520 coupons were issued with 310 redeemed. The manufactur
- FR-043.1 | black | The platform shall report completion, assessment results, awareness gain (before, after and 30 days) and reward distribution per dealer and period.
- FR-043.2 | black | Reports shall compare pilot dealers with control dealers and shall be exportable.
- FR-043.3 | black | The targets in the deck are proposals to be agreed with the tenant and shown against the actual figures.
Table: Screen Field Reference - Reports
Field | Control Type | Description
Report | Dropdown | Completion, assessment, awareness, rewards.
Period and dealer | Filters | What to include.
Targets | Table | Target against actual.
Export | Button | Download.

### FR-044 Customer Progress Summaries and WhatsApp (module M008)
Overview: Note: Release - Later phase.
Overview: A short summary of each customer's progress can be sent through the tenant's WhatsApp channel, and the tenant sees the summaries it has sent.
Plain words: [{"lead": "", "explanation": "A customer who has done part of the programme may need a nudge, and one who has finished may like a summary. This feature sends a short WhatsApp message with progress and the next step, through the manufacturer's own channel, only to customers who agreed. The manufacturer sees how many were sent and how many customers came back, but the message content is theirs to set.", "example": "Two weeks after delivery, Sunita receives a message: \"You finished Awareness. One more step to earn gear discount\". She taps the link and continues on her phone. The manufacturer's 
- FR-044.1 | black | The platform shall send progress summaries and reminders through the tenant's WhatsApp channel, to customers who consented, using templates the tenant approves.
- FR-044.2 | blue | The tenant shall see messages sent, delivered and the customers who returned.
- FR-044.3 | black | The WhatsApp channel is a swappable connector (FR-052).
Table: Screen Field Reference - Summaries
Field | Control Type | Description
Template | Dropdown | Which message.
Audience | Filters | Customers by progress.
Sent and delivered | Numbers | Counts.
Returned | Number | Customers who came back.

## Screens (wireframe notes; high-fidelity pages exist for every state)

### TEN-26 Dashboard (programme progress) (wireframe WF-26) - How the programme is going across dealers.
States (id: label): main: Main view; no-data-yet: No data yet; loading: Loading
- item 1 Key figures [FR-042] (Tiles): Registered, learning, completed and certificates issued. Tiles open the lists behind them.
- item 2 Date range [FR-042] (Dropdown): Filters every figure on the page.
- item 3 Progress by dealer [FR-042] (Table): Each dealer's registrations and completions, sortable.
- item 4 Assistant answers [FR-026] (Split bar): Share answered from approved content, answered by the language model, and not answered.
- flow: Registered tile -> WF-36 
- flow: Certificates tile -> WF-37 
- flow: Unanswered link -> WF-32 
- not drawn / open: {"states": ["No data yet", "Loading"], "detail": ["Charts over time"], "most": "Trends over time are not drawn."}

### TEN-36 Customers and progress (wireframe WF-36) - Who registered, where each one is.
States (id: label): main: Main view; no-customer-matches: No customer matches; customer-who-skipped-questions: Customer who skipped questions; customer-record: Customer record (Amit Verma)
- item 1 Customer list [FR-043] (Table, search, dealer and stage filters): Name, customer ID, dealer, stage and progress. A row opens the customer record.
- item 2 Masked mobile number [FR-015] (Text): Only the last four digits show. The platform keeps only the data it needs.
- item 3 Stage [FR-022] (State label): Awareness, Education, Assessment or Completed.
- item 4 Customer record [FR-029] (Side panel): Name, masked mobile, dealer, status of each stage, quiz score out of 10 and certificate serial number.
- item 5 Privacy rule for staff [FR-015] (Rule): What staff may see and export is not yet agreed.
- flow: See in certificates register -> WF-37 
- flow: Public check page -> WF-24 
- flow: Menu: Dashboard -> WF-26 Through the left menu
- not drawn / open: {"states": ["No customer matches", "Customer who skipped questions"], "detail": ["Delete customer data on request", "Awareness check results"], "most": "Hazard check results are not part of the first release."}

### TEN-37 Certificates register (wireframe WF-37) - Every certificate issued, with its serial number.
States (id: label): main: Main view; no-certificate-yet: No certificate yet; no-match: No match; revoke: Revoke a certificate (dialog)
- item 1 Certificate list [FR-030] (Table, search and status filter): Serial number, name, dealer, date issued and status. The tiles above show how many are valid or revoked.
- item 2 Status [FR-030] (State label): Valid or Revoked. A revoked certificate shows the reason.
- item 3 Verify [FR-030] (Button): Opens the public check page that anyone can reach by scanning the certificate's QR code.
- item 4 Revoke [FR-030] (Menu item with confirmation and reason): Asks the administrator to confirm and to give a reason. The FRD does not mention revoking; this is our proposal.
- item 5 Revoke rule [FR-030] (Rule): The public page would show a revoked certificate as not valid.
- flow: Verify -> WF-24 
- flow: View customer -> WF-36 
- flow: Menu: Dashboard -> WF-26 Through the left menu
- not drawn / open: {"states": ["No certificate yet", "No match"], "detail": ["Re-issue after a name correction", "Certificate preview"], "most": "Re-issuing a certificate is not drawn."}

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