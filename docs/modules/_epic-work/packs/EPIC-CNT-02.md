# Source pack - EPIC-CNT-02 Quiz question bank and import

## FRD features and requirements (id | kind: black = stated, blue = suggested | text)

### FR-048 Review, Approval and Publishing (module M009)
Overview: Note: Release - After 10 January.
Overview: Content and answers are published only after review and approval by named people. The deck asks for one named owner and a 48-hour review.
Plain words: [{"lead": "", "explanation": "What reaches the customer must have been checked. This feature is the workflow: someone prepares content, a reviewer checks it, the content owner approves, and only then is it published to the customers of that manufacturer. Each step is recorded, and a published item can be pulled back at once. It is how the manufacturer keeps control of what its programme says.", "example": "A new hazard clip is uploaded as Draft. The reviewer marks it Checked within a day. Priya approves it and it goes live for all customers on the next refresh. A month later a flaw is found an
- FR-048.1 | black | Content shall move through Draft, In review, Approved and Published, and can be Retired; only a content owner can approve and publish. Every question loaded from a customer file shall be reviewed by the tenant before it is published; the answers are taken as supplied by the customer.
- FR-048.2 | black | Each tenant shall name a content owner, and a review of 48 hours is the target.
- FR-048.3 | blue | Every step shall be recorded with who and when, and the previous published version shall be kept.
- FR-048.4 | black | Publishing shall make the item available to the tenant's customers only.
Table: Screen Field Reference - Review Queue
Field | Control Type | Description
Item | Table row | What is waiting.
State | Badge | Draft, in review, approved, published.
Action | Buttons | Review, approve, publish, retire.
History | Log | Who did what and when.

## Screens (wireframe notes; high-fidelity pages exist for every state)

### CNT-29 Quiz question bank (wireframe WF-29) - All quiz questions with status.
States (id: label): main: Main view; no-questions-yet: No questions yet; no-match-for-the-filters: No match for the filters; archived-questions: Archived questions
- item 1 Question counts [FR-027] (Tiles): Total (431), with a picture (95), numbers missing from Hero's file (5) and questions still missing Hindi.
- item 2 Publishing rule [FR-048] (Note): A question reaches customers only after review and publishing. Everything loaded from Hero's file is a draft first (FR-045.6).
- item 3 Search and filters [FR-045.9] (Search box; Status, Topic and Picture dropdowns): Narrow the list by words, number, status, topic or picture. The filters combine. An empty result says so.
- item 4 Add question [FR-027] (Primary button): Opens the question editor with an empty form. Each row opens the same editor; the row menu offers archive.
- item 5 Import question bank [FR-045.6] (Secondary button): Opens the import screen, which checks a spreadsheet before loading it.
- item 6 Show types [FR-045.9] (Switch buttons, several on at once): Generic, Two-wheeler, Car and light vehicle, Goods and heavy vehicle, Bus, taxi and autorickshaw, Tractor and towing, and Missing question. Switch some off to skip them; "In quiz" shows which types the quiz draws from (set in Programme settings).
- item 7 Missing question and gaps [FR-045.10] (Rows and labels): The five numbers missing from Hero's file (278, 400, 423, 425, 433) are listed as "Missing question" and skipped by the filters. Question 343 carries "Picture missing".
- flow: Add question -> WF-30 
- flow: Click a row or Edit -> WF-30 
- flow: Import question bank -> WF-40 
- not drawn / open: {"states": ["No questions yet", "No match for the filters", "Archived questions"], "detail": ["Bulk publish", "Hindi missing filter"], "most": "Which stage a question belongs to when it is used in the final quiz is not drawn."}

### CNT-30 Question editor (wireframe WF-30) - Edit a question, its options and the right answer.
States (id: label): main: Main view; new-question-empty-form: New question (empty form); no-correct-answer-chosen: No correct answer chosen; duplicate-options: Duplicate options
- item 1 Question text [FR-027] (Two text areas): English is required. Hindi is required before the question is published (Hero's file has English only).
- item 2 Three options [FR-027] (Text fields in two languages): Three options, each in English and Hindi, as in Hero's bank. None may be empty and no two may be the same.
- item 3 Correct answer [FR-029] (Round button beside each option): Exactly one option is marked correct (kept as 1, 2 or 3 as in Hero's file). Saving without one shows an error. The result is scored from this.
- item 4 Status [FR-048] (Dropdown): Draft, In review or Published. Only Published questions appear in the customer quiz.
- item 5 Save question [FR-048] (Primary button): Checks all of the above, then returns to the question bank with the row highlighted.
- item 6 Picture [FR-027.6] (Preview with Add, Replace and Remove): An optional picture shown above the options. A note reminds the content owner to use at least 400 pixels.
- item 7 Gap note [FR-045.10] (Warning note): Shown for a number missing from Hero's file, or a question whose picture is missing. The answer key in Hero's file is followed as supplied; a note records where our reading differs.
- flow: Save question -> WF-29 
- flow: Back to questions -> WF-29 Asks first if there are unsaved changes
- not drawn / open: {"states": ["New question (empty form)", "No correct answer chosen", "Duplicate options"], "detail": ["Preview as the customer sees it"], "most": "The reason shown after an answer is optional and only used when the tenant switches it on."}

### CNT-40 Import a question bank (wireframe WF-40) - Load questions from a spreadsheet; the file is checked before anything is saved.
States (id: label): main: Main view; file-with-errors-answer-4-empty-option: File with errors (answer 4, empty option); same-question-twice: Same question twice; pictures-in-a-separate-zip-file: Pictures in a separate zip file
- item 1 Choose the file [FR-045.6] (Button): A spreadsheet with one row per question: number, question, three options, the correct option (1, 2 or 3) and the picture file name.
- item 2 Template [FR-045.6] (Button): Downloads the layout Deepmindz provides, so Hero or its agency can fill it in.
- item 3 What the check found [FR-045.6] (Counts and a list): Errors stop the load; warnings do not. Shown for Hero's file: no errors; five numbers missing, question 343 without its picture, all pictures under 150 pixels wide.
- item 4 Load as drafts [FR-048] (Primary button with a confirmation): Loads every question as a Draft with Hero's numbers kept. Nothing reaches customers until each question is reviewed and published.
- flow: Load as drafts -> WF-29 
- flow: Back to questions -> WF-29 
- not drawn / open: {"states": ["File with errors (answer 4, empty option)", "Same question twice", "Pictures in a separate zip file"], "detail": ["Choose how to treat questions that already exist"], "most": "How pictures are supplied together with the spreadsheet (a folder or a zip file) is not drawn."}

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