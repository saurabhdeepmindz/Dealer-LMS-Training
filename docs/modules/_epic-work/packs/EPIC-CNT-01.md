# Source pack - EPIC-CNT-01 Stages and lessons content

## FRD features and requirements (id | kind: black = stated, blue = suggested | text)

### FR-045 Learning Content Library (module M009)
Overview: Note: Release - After 10 January. Until then content is loaded into the database from a template Deepmindz provides.
Overview: The tenant's videos, story cards, hazard scenarios, quiz questions and awareness questions are kept and managed in a content library.
Plain words: [{"lead": "", "explanation": "All the programme's teaching material is content, and it belongs to the manufacturer. This feature is the library where it is kept: short videos, picture stories, hazard clips, quiz questions and the awareness check. The manufacturer's content owner adds and changes items, in each language. Content is kept separate for each manufacturer, so one never sees another's.", "example": "Priya, the content owner, uploads a new 60-second helmet video with Hindi subtitles and links it to the helmet module. The old version is kept, and the new one waits for approval before c
- FR-045.1 | black | The content owner shall be able to add, edit, retire and version videos, story cards, scenarios and question banks, with a language for each item.
- FR-045.2 | black | Content shall be tenant-owned and isolated; the tenant supplies its learning content and Deepmindz supplies none.
- FR-045.3 | black | Videos and images shall be stored in cloud storage and delivered through a content delivery network.
- FR-045.4 | blue | Old versions shall be kept and shall not be removed.
- FR-045.5 | black | All lessons, quiz questions, approved answers and vehicle data are configurable per tenant and come from the customer or its agency; Deepmindz provides the loading template. For the MVP Deepmindz loads Hero's 431-question bank from its file and sample lessons; the other content is sample until Hero sends it.
- FR-045.6 | black | The content owner shall be able to load a question bank from a spreadsheet (number, question, three options, the correct option and the name of a picture); the platform shall report missing numbers, answers other than 1 to 3, missing pictures and repeated questions before anything is saved, and loaded questions start as drafts (FR-048).
- FR-045.7 | blue | Each question shall have a language, an optional picture, a vehicle type (Generic, Two-wheeler, Car and light vehicle, Goods and heavy vehicle, Bus, taxi and autorickshaw, Tractor and towing), an optional topic and an optional reason; Hero's bank is English only, the types and topics in it are suggested by Deepmindz for Hero to confirm, and the Hindi version is to come (Q-030).
- FR-045.8 | blue | The bank shall keep Hero's question numbers, so that a later correction from Hero can be matched to the question.
- FR-045.9 | blue | The content owner shall be able to filter the question list by vehicle type (several at once), topic, picture, status and missing numbers, and to combine these filters.
- FR-045.10 | black | A number missing from a customer's file shall be kept as a "Missing question" row, so that the gap is visible; filters can skip these rows and the quiz never draws them.
- FR-045.11 | black | The content owner shall be able to upload answer videos and other documents one by one or many at a time (bulk), each file being checked (type, size, language, name) before anything is saved, with a report of the files accepted and refused; the store shall hold as many videos and documents as the tenant needs.
- FR-045.12 | blue | Each video shall be linked to an approved answer (FR-046) or to a lesson, and shall have a language, a category (frequently asked question, awareness, education, assessment), a length and a status (draft, in review, published, retired); a video without a linked answer shall not be used by the avatar.
- FR-045.13 | blue | Each lesson shall belong to one stage of the tenant's list, and the content library shall stay usable with many stages, lessons, videos and questions (search, filters, sorting and folded groups).
Table: Screen Field Reference - Content Library
Field | Control Type | Description
Item and type | Table row | Video, story card, scenario, question.
Language | Dropdown | English or Hindi.
Module link | Dropdown | Which module uses it.
Version and state | Badge | Draft, in review, published.
Upload | Button | Add new content.

## Screens (wireframe notes; high-fidelity pages exist for every state)

### CNT-27 Stages and lessons list (wireframe WF-27) - The three stages and their lessons, with status.
States (id: label): main: Main view; no-lessons-in-a-stage: No lessons in a stage; filter-with-no-match: Filter with no match
- item 1 Three stages [FR-022] (Expandable panels): Awareness, Education and Assessment, each opens to show its lessons in the order the customer sees them.
- item 2 Status [FR-048] (Status label): Draft, In review or Published. A lesson goes live only when published.
- item 3 Reorder and row menu [FR-045] (Arrow buttons and menu): Move a lesson up or down within its stage. The menu edits, sends for review, publishes, unpublishes or deletes (asks first).
- item 4 Add lesson [FR-045] (Primary button): Opens the lesson editor for a new lesson in the chosen stage.
- item 5 Status flow [FR-048] (Note): The Draft, In review, Published flow is our proposal.
- item 6 Add and order stages [FR-004] (Button, side panel, up and down): The tenant adds a stage by name, moves stages up or down, and removes a stage that has no lessons. There is no fixed number of stages. A lesson belongs to one stage.
- flow: Add lesson -> WF-28 
- flow: Lesson title or Edit -> WF-28 
- flow: Question bank link -> WF-29 
- not drawn / open: {"states": ["No lessons in a stage", "Filter with no match"], "detail": ["Dragging to reorder", "Preview as the customer"], "most": "Previewing a lesson as the customer sees it is not drawn."}

### CNT-28 Lesson editor (text, image, English and Hindi) (wireframe WF-28) - Edit one lesson in two languages.
States (id: label): main: Main view; new-lesson-empty-form: New lesson (empty form); hindi-missing-on-a-published-lesson: Hindi missing on a Published lesson; unsaved-changes-warning: Unsaved changes warning
- item 1 Title [FR-045] (Text field, required, 60 characters): The lesson title shown to customers. English is required.
- item 2 Text in English and Hindi [FR-045] (Two text areas (tabs on a phone)): English and Hindi are edited side by side. Hindi may be empty while the lesson is a draft, but it is required to publish.
- item 3 Picture [FR-045] (Upload placeholder): One picture per lesson. Choose, replace or remove. Real upload is not part of the mock-up.
- item 4 Stage and status [FR-048] (Two dropdowns): Stage is Awareness, Education or Assessment. Status is Draft, In review or Published; customers see only Published lessons.
- item 5 Save lesson [FR-048] (Primary button): Checks the title, the English text and, for Published, the Hindi text. Then returns to the lessons list with the row highlighted.
- flow: Save lesson -> WF-27 
- flow: Back to lessons -> WF-27 Asks first if there are unsaved changes
- not drawn / open: {"states": ["New lesson (empty form)", "Hindi missing on a Published lesson", "Unsaved changes warning"], "detail": ["Rich text, bold and lists", "Picture crop and alternative text"], "most": "Version history and who approved the lesson are not drawn."}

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