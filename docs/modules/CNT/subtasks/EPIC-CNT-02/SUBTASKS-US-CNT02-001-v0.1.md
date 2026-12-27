# Sub-tasks · US-CNT02-001 Platform lists the quiz questions with counts and combined filters (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CNT02-001** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CNT02-001 Platform lists the quiz questions with counts and combined filters (phase 1) |
| Epic | EPIC-CNT-02 (Quiz question bank and import) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-CNT-02-quiz-bank-import-v0.1.md, slice 1; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 15 |
| Acceptance criteria | 12 (5 security) |
| Contracts | API-CNT-12 |
| Items decided later (TBD) | TBD-CNT02-03 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CNT02-001-01 | AC-CNT02-29-01 | Given a Content Owner of the tenant, when the question list is requested (API-CNT-12), then the answer holds the counts (total, with a picture, numbers missing, questions missing Hindi) and the questions of that tenant only, in pages. | TC-CNT02-001-J01 | TC-CNT02-001-P01 | ST-CNT02-001-BE-08, ST-CNT02-001-BE-10 |
| AC-US-CNT02-001-02 | AC-CNT02-29-03 | Given questions of the tenant, when the filter by vehicle type is sent with several types, then questions of any of the chosen types are returned (Generic, Two-wheeler, Car and light vehicle, Goods and heavy vehicle, Bus, taxi and autorickshaw, Tractor and towing). | TC-CNT02-001-J02 | TC-CNT02-001-P02 | ST-CNT02-001-BE-08, ST-CNT02-001-BE-10 |
| AC-US-CNT02-001-03 | AC-CNT02-29-04 | Given a list request, when a search word or number, a status, a topic, a picture filter and a vehicle type are sent together, then only the questions that meet all of them are returned. | TC-CNT02-001-J03 | TC-CNT02-001-P03 | ST-CNT02-001-BE-08, ST-CNT02-001-BE-10 |
| AC-US-CNT02-001-04 | AC-CNT02-29-05 | Given a list request with the missing-numbers filter or the Missing question type switched off, when the list is built, then Missing question rows are included or left out as asked; the quiz draw never takes a Missing question row. | TC-CNT02-001-J04 | TC-CNT02-001-P04 | ST-CNT02-001-BE-08, ST-CNT02-001-BE-10 |
| {blue}AC-US-CNT02-001-05{/blue} | AC-CNT02-30-20 | {blue}Given a question that waits for review, when 48 hours have passed since it was sent, then it is marked as late in the review list and in the owner's report; the 48 hours is a target and not a block ().{/blue} | TC-CNT02-001-J05 | TC-CNT02-001-P05 | ST-CNT02-001-BE-08, ST-CNT02-001-BE-10 |
| AC-US-CNT02-001-06 | AC-CNT02-X-01 | Given the content owner named for the tenant, when a question has waited more than 48 hours in review, then the late items are listed for the tenant's staff by the list request (API-CNT-12) with a status filter. | TC-CNT02-001-J06 | TC-CNT02-001-P06 | ST-CNT02-001-BE-08, ST-CNT02-001-BE-10 |
| AC-US-CNT02-001-07 | AC-CNT02-X-02 | Given the Review Queue (item, state, action, history), when it is asked for, then the list of items that wait shows each with its state (draft, in review, approved, published) and its history of who did what and when; the screen for it is not drawn (open point P-9). | TC-CNT02-001-J07 | TC-CNT02-001-P07 | ST-CNT02-001-BE-08, ST-CNT02-001-BE-10 |
| AC-US-CNT02-001-08 | AC-SEC-CNT02-29-01 | Given a caller without the content role, when they call a question operation (API-CNT-12 to API-CNT-17), then the call is refused with the standard error and a security-log entry, even if the button is hidden. | TC-CNT02-001-S01 (security) | - | ST-CNT02-001-BE-10 |
| AC-US-CNT02-001-09 | AC-SEC-CNT02-29-02 | Given an id of a question of another tenant, when it is sent to any question operation, then nothing is returned or changed. | TC-CNT02-001-S02 (security) | - | ST-CNT02-001-BE-01, ST-CNT02-001-BE-04, ST-CNT02-001-BE-13 |
| AC-US-CNT02-001-10 | AC-SEC-CNT02-29-03 | Given a sort or filter name that is not on the list (status, topic, picture, vehicle type, language, number), when it is sent, then it is refused; search words with quotes or script are treated as plain text. | TC-CNT02-001-S03 (security) | - | ST-CNT02-001-BE-08, ST-CNT02-001-BE-09, ST-CNT02-001-BE-11 |
| AC-US-CNT02-001-11 | AC-SEC-CNT02-29-07 | Given a list request above the page size or the rate limit, when it is sent, then it is limited with the standard error. | TC-CNT02-001-S04 (security) | - | ST-CNT02-001-BE-09, ST-CNT02-001-BE-11 |
| AC-US-CNT02-001-12 | AC-SEC-CNT02-X-01 | Given a tenant that is suspended or offboarded, when its staff call a question or import operation, then the call is refused with the standard error. | TC-CNT02-001-S05 (security) | - |  |

| Contract | Contract check | Card |
|---|---|---|
| API-CNT-12 | TC-CNT02-001-C12 | ST-CNT02-001-BE-10 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| BaseModel | ST-PLT01-001-BE-10 | ST-CNT02-001-BE-01, ST-CNT02-001-BE-02, ST-CNT02-001-BE-03, ST-CNT02-001-BE-04, ST-CNT02-001-BE-05 |
| RateLimitGuard | ST-PLT01-007-BE-02 | ST-CNT02-001-BE-10 |
| RequestLimitsPolicy | ST-PLT01-007-BE-03 | ST-CNT02-001-BE-09 |
| RequirePermission | ST-PLT01-001-BE-06 | ST-CNT02-001-BE-10 |
| ResponseMapper | ST-PLT01-011-BE-04 | ST-CNT02-001-BE-10, ST-CNT02-001-BE-12 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-CNT02-001-BE-10 |
| SearchTerm | ST-PLT01-002-BE-05 | ST-CNT02-001-BE-08 |
| SortFilterWhitelist | ST-PLT01-002-BE-02 | ST-CNT02-001-BE-09 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-CNT02-001-BE-11 |
| TenantContext | ST-PLT01-001-BE-09 | ST-CNT02-001-BE-04, ST-CNT02-001-BE-05, ST-CNT02-001-BE-06 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-CNT02-001-BE-13, ST-CNT02-001-BE-14, ST-CNT02-001-BE-15 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| ReviewStepRecorder | ST-CNT02-003-BE-03 | ST-CNT02-001-BE-08 |

## 4. Work order (test first)

Start with card ST-CNT02-001-BE-10: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CNT02-001-BE-10 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CNT02-001-BE-13 | TC-CNT02-001-S02 | CreateQuestionMigration: up, down |
| 2 | ST-CNT02-001-BE-14 | supporting unit test | CreateQuestionVersionMigration: up, down |
| 3 | ST-CNT02-001-BE-15 | supporting unit test | CreateQuestionOptionMigration: up, down |
| 4 | ST-CNT02-001-BE-01 | TC-CNT02-001-S02 | QuestionModel: tableName, relationMappings |
| 5 | ST-CNT02-001-BE-02 | supporting unit test | QuestionVersionModel: tableName, relationMappings |
| 6 | ST-CNT02-001-BE-03 | supporting unit test | QuestionOptionModel: tableName, relationMappings |
| 7 | ST-CNT02-001-BE-09 | TC-CNT02-001-S03, TC-CNT02-001-S04 | QuestionListPolicy: assertSort, assertFilter, assertPage |
| 8 | ST-CNT02-001-BE-04 | TC-CNT02-001-S02 | QuestionRepository: listPage, countByFilter, findForTenant, insert, update, setStatus, nextNumber |
| 9 | ST-CNT02-001-BE-05 | supporting unit test | QuestionVersionRepository: insert, listFor, find, markPublished, countMissingHindi |
| 10 | ST-CNT02-001-BE-06 | supporting unit test | QuestionOptionRepository: insertAll, listFor |
| 11 | ST-CNT02-001-BE-07 | supporting unit test | TopicRepository: listForTenant |
| 12 | ST-CNT02-001-BE-08 | TC-CNT02-001-J01, TC-CNT02-001-J02, TC-CNT02-001-J03, TC-CNT02-001-J04, TC-CNT02-001-J05, TC-CNT02-001-J06, TC-CNT02-001-J07, TC-CNT02-001-S03 | QuestionFilterQuery: list, tiles |
| 13 | ST-CNT02-001-BE-11 | TC-CNT02-001-S03, TC-CNT02-001-S04 | ListQuestionsQueryDto: (limit, cursor, search, status, topic, picture, vehicleType, language, sort) |
| 14 | ST-CNT02-001-BE-12 | supporting unit test | QuestionTransformer: toListItem, toDetail, toTiles |
| 15 | ST-CNT02-001-BE-10 | TC-CNT02-001-P01, TC-CNT02-001-P02, TC-CNT02-001-P03, TC-CNT02-001-P04, TC-CNT02-001-P05, TC-CNT02-001-P06, TC-CNT02-001-P07, TC-CNT02-001-S01, TC-CNT02-001-C12 | QuestionController: list |

## 5. The sub-tasks

### ST-CNT02-001-BE-01 QuestionModel

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/models/question.model.ts` (new). Test file: `backend/libs/content/src/models/question.model.spec.ts`. |
| Classes and methods | QuestionModel: tableName, relationMappings |
| What to do | `tableName`: Describe the record of this class; extend BaseModel so that every read goes through forTenant.<br>`relationMappings`: Describe the record of this class; extend BaseModel so that every read goes through forTenant. |
| Depends on | BaseModel (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) |
| Test first | Cases TC-CNT02-001-S02. Unit test: the record keeps its columns and every read is tenant-scoped. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/libs/content/src/models/question.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT02-001-S02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-001-BE-02 QuestionVersionModel

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/models/question-version.model.ts` (new). Test file: `backend/libs/content/src/models/question-version.model.spec.ts`. |
| Classes and methods | QuestionVersionModel: tableName, relationMappings |
| What to do | `tableName`: Describe the record of this class; extend BaseModel so that every read goes through forTenant.<br>`relationMappings`: Describe the record of this class; extend BaseModel so that every read goes through forTenant. |
| Depends on | BaseModel (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-CNT02-001. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/libs/content/src/models/question-version.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-001-BE-03 QuestionOptionModel

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/models/question-option.model.ts` (new). Test file: `backend/libs/content/src/models/question-option.model.spec.ts`. |
| Classes and methods | QuestionOptionModel: tableName, relationMappings |
| What to do | `tableName`: Describe the record of this class; extend BaseModel so that every read goes through forTenant.<br>`relationMappings`: Describe the record of this class; extend BaseModel so that every read goes through forTenant. |
| Depends on | BaseModel (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-CNT02-001. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/libs/content/src/models/question-option.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-001-BE-04 QuestionRepository

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/content/src/repositories/question/{contract,database,index}.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/content/src/repositories/question/{contract,database,index}.spec.ts`. |
| Classes and methods | QuestionRepository: listPage, countByFilter, findForTenant, insert, update, setStatus, nextNumber |
| What to do | **Call BaseModel.forTenant, TenancyProbe.crossTenantRead** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) for control A01; do not rebuild it.<br>**Call BaseModel.forTenant** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) for control A01; do not rebuild it.<br>`listPage`: Every query starts from BaseModel.forTenant and the row-level security of the session (no data of another tenant).<br>`countByFilter`:<br>1. Query table question through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, number, status (draft, inReview, published, archived), current_version, published_version, approver_id, source (typed, imported), created_at<br>`findForTenant`:<br>1. Read table question by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, number, status (draft, inReview, published, archived), current_version, published_version, approver_id, source (typed, imported), created_at<br>`insert`:<br>1. Insert the row(s) for table question; tenant_id comes from TenantContext, never from the caller; return the stored row.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, number, status (draft, inReview, published, archived), current_version, published_version, approver_id, source (typed, imported), created_at<br>`update`:<br>1. Query table question through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, number, status (draft, inReview, published, archived), current_version, published_version, approver_id, source (typed, imported), created_at<br>`setStatus`:<br>1. Change table question with one conditional update (the WHERE clause holds the expected state), so that two callers at the same moment cannot both win; say how many rows changed.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, number, status (draft, inReview, published, archived), current_version, published_version, approver_id, source (typed, imported), created_at<br>`nextNumber`:<br>1. Query table question through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, number, status (draft, inReview, published, archived), current_version, published_version, approver_id, source (typed, imported), created_at |
| Depends on | BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09) |
| Test first | Cases TC-CNT02-001-S02. Integration test on the test database: each method with two tenants; the other tenant's rows never appear. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/libs/content/src/repositories/question/{contract,database,index}.ts` |
| OWASP | A01 · AC-SEC-CNT02-29-02; AC-SEC-CNT02-30-03 · A question id of another tenant returns and changes nothing; A question of another tenant is never opened or saved |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT02-001-S02). The security test TC-CNT02-001-S02 of AC-SEC-CNT02-29-02 passes, and `@owasp A01 AC-SEC-CNT02-29-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-001-BE-05 QuestionVersionRepository

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/content/src/repositories/question-version/{contract,database,index}.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/content/src/repositories/question-version/{contract,database,index}.spec.ts`. |
| Classes and methods | QuestionVersionRepository: insert, listFor, find, markPublished, countMissingHindi |
| What to do | `insert`:<br>1. Insert the row(s) for table question_version; tenant_id comes from TenantContext, never from the caller; return the stored row.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, question_id, version, text_en, text_hi, topic, vehicle_type, picture_file_id, reason_en, reason_hi, reading_note, correct_option, saved_by, saved_at<br>`listFor`:<br>1. Query table question_version through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, question_id, version, text_en, text_hi, topic, vehicle_type, picture_file_id, reason_en, reason_hi, reading_note, correct_option, saved_by, saved_at<br>`find`:<br>1. Read table question_version by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, question_id, version, text_en, text_hi, topic, vehicle_type, picture_file_id, reason_en, reason_hi, reading_note, correct_option, saved_by, saved_at<br>`markPublished`:<br>1. Change table question_version with one conditional update (the WHERE clause holds the expected state), so that two callers at the same moment cannot both win; say how many rows changed.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, question_id, version, text_en, text_hi, topic, vehicle_type, picture_file_id, reason_en, reason_hi, reading_note, correct_option, saved_by, saved_at<br>`countMissingHindi`:<br>1. Query table question_version through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, question_id, version, text_en, text_hi, topic, vehicle_type, picture_file_id, reason_en, reason_hi, reading_note, correct_option, saved_by, saved_at |
| Depends on | TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-CNT02-001. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/libs/content/src/repositories/question-version/{contract,database,index}.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-001-BE-06 QuestionOptionRepository

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/content/src/repositories/question-option/{contract,database,index}.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/content/src/repositories/question-option/{contract,database,index}.spec.ts`. |
| Classes and methods | QuestionOptionRepository: insertAll, listFor |
| What to do | `insertAll`:<br>1. Insert the row(s) for table question_option; tenant_id comes from TenantContext, never from the caller; return the stored row.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, question_version_id, position, text_en, text_hi<br>`listFor`:<br>1. Query table question_option through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, question_version_id, position, text_en, text_hi |
| Depends on | TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-CNT02-001. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/libs/content/src/repositories/question-option/{contract,database,index}.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-001-BE-07 TopicRepository

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/repositories/topic/{contract,database,index}.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/content/src/repositories/topic/{contract,database,index}.spec.ts`. |
| Classes and methods | TopicRepository: listForTenant |
| What to do | `listForTenant`:<br>1. Query table topic through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5. |
| Depends on | none (can start at once) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-CNT02-001. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/libs/content/src/repositories/topic/{contract,database,index}.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-001-BE-08 QuestionFilterQuery

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/content/src/services/question-filter.query.ts` (new). Test file: `backend/libs/content/src/services/question-filter.query.spec.ts`. |
| Classes and methods | QuestionFilterQuery: list, tiles |
| What to do | `list`:<br>1. SearchTerm.toLikePattern for the search words; QuestionRepository.listPage with bound values and the tenant condition.<br>2. Mark a question late when its last sent step is older than 48 hours (ReviewStepRecorder.lateSince); return a page and the cursor.<br>`tiles`: Count all, published, drafts, in review, archived, missing Hindi and late from the same filter base. |
| Depends on | SearchTerm.toLikePattern (LLD-EPIC-PLT-01, ST-PLT01-002-BE-05); QuestionRepository.listPage (ST-CNT02-001-BE-04); ReviewStepRecorder.lateSince (ST-CNT02-003-BE-03) |
| Test first | Cases TC-CNT02-001-J01, TC-CNT02-001-J02, TC-CNT02-001-J03, TC-CNT02-001-J04, TC-CNT02-001-J05, TC-CNT02-001-J06, TC-CNT02-001-J07, TC-CNT02-001-S03. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/libs/content/src/services/question-filter.query.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT02-001-J01, TC-CNT02-001-J02, TC-CNT02-001-J03, TC-CNT02-001-J04, TC-CNT02-001-J05, TC-CNT02-001-J06, TC-CNT02-001-J07, TC-CNT02-001-S03). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-001-BE-09 QuestionListPolicy

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/content/src/policies/question-list.policy.ts` (new). Test file: `backend/libs/content/src/policies/question-list.policy.spec.ts`. |
| Classes and methods | QuestionListPolicy: assertSort, assertFilter, assertPage |
| What to do | **Call SortFilterWhitelist.assertSort, SearchTerm.toLikePattern** (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02) for control A03; do not rebuild it.<br>**Call RequestLimitsPolicy.assertWithin, RateLimitGuard.canActivate** (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03) for control A04; do not rebuild it.<br>`assertSort`: Call SortFilterWhitelist.assertSort with number, status, updatedAt; any other name is refused (AC-SEC-CNT02-29-03).<br>`assertFilter`: SortFilterWhitelist checks the names: sort number, status, updatedAt; filter status, topic, picture, vehicleType, language, late (list of allowed names). RequestLimitsPolicy.assertWithin refuses a page size over 100 (limit). The filter language=hindiMissing is on the list (TBD-CNT02-03).<br>`assertPage`: RequestLimitsPolicy.assertWithin refuses a page size above 100 with the standard error (AC-SEC-CNT02-29-07). |
| Depends on | SortFilterWhitelist.assertSort (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02); RequestLimitsPolicy.assertWithin (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03) |
| Test first | Cases TC-CNT02-001-S03, TC-CNT02-001-S04. Unit test: each rule at its limit, one below and one above. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/libs/content/src/policies/question-list.policy.ts` |
| OWASP | A03, A04 · AC-SEC-CNT02-29-03; AC-SEC-CNT02-29-07 · A sort or filter name not on the list is refused; search words are plain text; A list request over the page size or the rate limit is limited with the standard error |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT02-001-S03, TC-CNT02-001-S04). The security test TC-CNT02-001-S03 of AC-SEC-CNT02-29-03 passes, and `@owasp A03 AC-SEC-CNT02-29-03` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CNT02-001-S04 of AC-SEC-CNT02-29-07 passes, and `@owasp A04 AC-SEC-CNT02-29-07` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-001-BE-10 QuestionController

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/controllers/content/question.controller.ts` (new). Test file: `backend/apps/admin-api/src/controllers/content/question.controller.spec.ts`. |
| Classes and methods | QuestionController: list |
| What to do | **Call RouteGuard.canActivate with RequirePermission.forRoute** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01) for control A01; do not rebuild it.<br>`list`:<br>1. Route carries RequirePermission.forRoute('content.manage'); RouteGuard.canActivate refuses any other role and logs the refusal (role check); TenantOpenGuard has refused a suspended tenant.<br>2. RateLimitGuard limits requests.<br>3. QuestionListPolicy checks the query.<br>4. QuestionFilterQuery.list.<br>5. Answer with QuestionTransformer.toListItem.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); RateLimitGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-007-BE-02); QuestionListPolicy.assertPage (ST-CNT02-001-BE-09); QuestionFilterQuery.list (ST-CNT02-001-BE-08); ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04); RequirePermission.forRoute (LLD-EPIC-PLT-01, ST-PLT01-001-BE-06); QuestionTransformer.toListItem (ST-CNT02-001-BE-12); ListQuestionsQueryDto (ST-CNT02-001-BE-11) |
| Test first | Cases TC-CNT02-001-C12, TC-CNT02-001-P01, TC-CNT02-001-P02, TC-CNT02-001-P03, TC-CNT02-001-P04, TC-CNT02-001-P05, TC-CNT02-001-P06, TC-CNT02-001-P07, TC-CNT02-001-S01. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/apps/admin-api/src/controllers/content/question.controller.ts` |
| OWASP | A01 · AC-SEC-CNT02-29-01; AC-SEC-CNT02-X-01 · Callers who are not Content Owner or Tenant Administrator are refused on every question operation; refusal logged; Also proved here, built in another card: AC-SEC-CNT02-X-01 A suspended or offboarded tenant's staff are refused on every question and import operation (built in ST-CNT02-005-BE-11, Reuse TenantOpenGuard.canActivate (LLD-EPIC-PLT-02) and ContentCrossCheck.forEachOwnerOperation (LLD-EPIC-CNT-01)) |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT02-001-C12, TC-CNT02-001-P01, TC-CNT02-001-P02, TC-CNT02-001-P03, TC-CNT02-001-P04, TC-CNT02-001-P05, TC-CNT02-001-P06, TC-CNT02-001-P07, TC-CNT02-001-S01). The security test TC-CNT02-001-S01 of AC-SEC-CNT02-29-01 passes, and `@owasp A01 AC-SEC-CNT02-29-01` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-001-BE-11 ListQuestionsQueryDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/dtos/content/list-questions-query.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/content/list-questions-query.dto.spec.ts`. |
| Classes and methods | ListQuestionsQueryDto: (limit, cursor, search, status, topic, picture, vehicleType, language, sort) |
| What to do | 1. LLD says: (limit, cursor, search, status, topic, picture, vehicleType, language, sort)<br>2. The fields of API-CNT-12 (name, type, required, rule):<br>3. field limit (query) : integer 1 to 100 : required no : Page size; default 20 (50 on the question list), maximum 100<br>4. field cursor (query) : string : required no : From the previous page<br>5. field search (query) : string up to 100 : required no : Plain text; quotes and script are treated as text<br>6. field status (query) : draft / inReview / published / archived : required no : Several can be sent; archived is the Retired state of the FRD (open point P-2)<br>7. field topic (query) : string from the tenant's topic list : required no : Only questions of this topic<br>8. field language (query) : en / hi : required no : Only questions that have text in this language<br>9. field vehicleType (query) : genericAny / twoWheeler / carLight / goodsHeavy / busTaxiAuto / tractorTowing, several allowed : required no : Questions of any chosen type (FR-045.9, open point P-8)<br>10. field picture (query) : with / without : required no : Filter by picture<br>11. field missing (query) : include / only / exclude : required no : Missing question rows (open point P-12)<br>12. field late (query) : true : required no : Only questions waiting for review more than 48 hours<br>13. field number (query) : integer : required no : The customer's question number<br>14. field sort (query) : number / status / topic / updatedAt : required no : Only names on the allow-list<br>15. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Cases TC-CNT02-001-S03, TC-CNT02-001-S04. Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/apps/admin-api/src/dtos/content/list-questions-query.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT02-001-S03, TC-CNT02-001-S04). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-001-BE-12 QuestionTransformer

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/transformer/question.transformer.ts` (new). Test file: `backend/apps/admin-api/src/transformer/question.transformer.spec.ts`. |
| Classes and methods | QuestionTransformer: toListItem, toDetail, toTiles |
| What to do | **Call ResponseMapper.map, OutputEncoder.render** (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) for control A03; do not rebuild it.<br>**Call ResponseMapper.map, OutputEncoder.render** (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) for control A03; do not rebuild it.<br>`toListItem`:<br>1. Return only what the contract answers: 200 {data:{counts:{total, withPicture, missingNumbers, missingHindi}, questions:[{questionId, number, text, topic, vehicleType, hasPicture, pictureMissing, status, late, isMissingRow}]}, meta:{nextCursor}}<br>2. Leave out every secret and every personal field (ResponseMapper rules); no stored value is copied as it is.<br>`toDetail`:<br>1. Return only what the contract answers: 200 {data:{counts:{total, withPicture, missingNumbers, missingHindi}, questions:[{questionId, number, text, topic, vehicleType, hasPicture, pictureMissing, status, late, isMissingRow}]}, meta:{nextCursor}}<br>2. Leave out every secret and every personal field (ResponseMapper rules); no stored value is copied as it is.<br>`toTiles`:<br>1. Return only what the contract answers: 200 {data:{counts:{total, withPicture, missingNumbers, missingHindi}, questions:[{questionId, number, text, topic, vehicleType, hasPicture, pictureMissing, status, late, isMissingRow}]}, meta:{nextCursor}}<br>2. Leave out every secret and every personal field (ResponseMapper rules); no stored value is copied as it is. |
| Depends on | ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) |
| Test first | Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. No case id of its own: it carries US-CNT02-001. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/apps/admin-api/src/transformer/question.transformer.ts` |
| OWASP | A03 · AC-SEC-CNT02-29-04; AC-SEC-CNT02-30-05 · Question text with markup or script is shown as text in the list and the quiz; Question and option text with script or markup shows as text in the editor and the quiz |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-001-BE-13 CreateQuestionMigration

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/migrations/YYYYMMDDHHmm_create_question.ts` (new). |
| Classes and methods | CreateQuestionMigration: up, down |
| What to do | `up`:<br>1. Create table question_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>2. Create table question_version_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>3. Create table question_option_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>`down`: Drop question_model, question_version_model, question_option_model in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Cases TC-CNT02-001-S02. Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_question.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT02-001-S02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-001-BE-14 CreateQuestionVersionMigration

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/migrations/YYYYMMDDHHmm_create_question_version.ts` (new). |
| Classes and methods | CreateQuestionVersionMigration: up, down |
| What to do | `up`:<br>1. Create table question_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>2. Create table question_version_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>3. Create table question_option_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>`down`: Drop question_model, question_version_model, question_option_model in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-CNT02-001. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_question_version.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-001-BE-15 CreateQuestionOptionMigration

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/migrations/YYYYMMDDHHmm_create_question_option.ts` (new). |
| Classes and methods | CreateQuestionOptionMigration: up, down |
| What to do | `up`:<br>1. Create table question_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>2. Create table question_version_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>3. Create table question_option_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>`down`: Drop question_model, question_version_model, question_option_model in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-CNT02-001. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_question_option.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CNT02-001-BE-01 | AC-US-CNT02-001-09 | TC-CNT02-001-S02 | `backend/libs/content/src/models/question.model.ts` | section 6, slice 1 |
| ST-CNT02-001-BE-02 | - | - | `backend/libs/content/src/models/question-version.model.ts` | section 6, slice 1 |
| ST-CNT02-001-BE-03 | - | - | `backend/libs/content/src/models/question-option.model.ts` | section 6, slice 1 |
| ST-CNT02-001-BE-04 | AC-US-CNT02-001-09 | TC-CNT02-001-S02 | `backend/libs/content/src/repositories/question/{contract,database,index}.ts` | section 6, slice 1 |
| ST-CNT02-001-BE-05 | - | - | `backend/libs/content/src/repositories/question-version/{contract,database,index}.ts` | section 6, slice 1 |
| ST-CNT02-001-BE-06 | - | - | `backend/libs/content/src/repositories/question-option/{contract,database,index}.ts` | section 6, slice 1 |
| ST-CNT02-001-BE-07 | - | - | `backend/libs/content/src/repositories/topic/{contract,database,index}.ts` | section 6, slice 1 |
| ST-CNT02-001-BE-08 | AC-US-CNT02-001-01, AC-US-CNT02-001-02, AC-US-CNT02-001-03, AC-US-CNT02-001-04, {blue}AC-US-CNT02-001-05, AC-US-CNT02-001-06, AC-US-CNT02-001-07, AC-US-CNT02-001-10 | TC-CNT02-001-J01, TC-CNT02-001-J02, TC-CNT02-001-J03, TC-CNT02-001-J04, TC-CNT02-001-J05, TC-CNT02-001-J06, TC-CNT02-001-J07, TC-CNT02-001-S03 | `backend/libs/content/src/services/question-filter.query.ts` | section 6, slice 1 |
| ST-CNT02-001-BE-09 | AC-US-CNT02-001-10, AC-US-CNT02-001-11 | TC-CNT02-001-S03, TC-CNT02-001-S04 | `backend/libs/content/src/policies/question-list.policy.ts` | section 6, slice 1 |
| ST-CNT02-001-BE-10 | AC-US-CNT02-001-01, AC-US-CNT02-001-02, AC-US-CNT02-001-03, AC-US-CNT02-001-04, {blue}AC-US-CNT02-001-05, AC-US-CNT02-001-06, AC-US-CNT02-001-07, AC-US-CNT02-001-08 | TC-CNT02-001-P01, TC-CNT02-001-P02, TC-CNT02-001-P03, TC-CNT02-001-P04, TC-CNT02-001-P05, TC-CNT02-001-P06, TC-CNT02-001-P07, TC-CNT02-001-S01, TC-CNT02-001-C12 | `backend/apps/admin-api/src/controllers/content/question.controller.ts` | section 6, slice 1 |
| ST-CNT02-001-BE-11 | AC-US-CNT02-001-10, AC-US-CNT02-001-11 | TC-CNT02-001-S03, TC-CNT02-001-S04 | `backend/apps/admin-api/src/dtos/content/list-questions-query.dto.ts` | section 6, slice 1 |
| ST-CNT02-001-BE-12 | - | - | `backend/apps/admin-api/src/transformer/question.transformer.ts` | section 6, slice 1 |
| ST-CNT02-001-BE-13 | AC-US-CNT02-001-09 | TC-CNT02-001-S02 | `backend/migrations/YYYYMMDDHHmm_create_question.ts` | section 6, slice 1 |
| ST-CNT02-001-BE-14 | - | - | `backend/migrations/YYYYMMDDHHmm_create_question_version.ts` | section 6, slice 1 |
| ST-CNT02-001-BE-15 | - | - | `backend/migrations/YYYYMMDDHHmm_create_question_option.ts` | section 6, slice 1 |

## 7. Rules for the developer

- Start from the copied pseudo-code of the card (the path is on the card). `/prd` copies it into the source folder, one story at a time; this document never copies it.
- Write the card's tests first, from the test pack. Run them and see them fail; then write the code.
- Keep each class within 250 lines and each method within 30 lines. Split before you pass the limit and add the new class to the LLD first.
- When the code differs from the LLD, update the LLD and its pseudo-code in the same piece of work and raise the version; the old version goes to `archive/`.
- Status values in the class block: `pseudo` then `elaborated` then `built`. A control class is not `built` until its security test passes.
- No secret, name, mobile number or code in a log line, error body or test output. Use the platform masking.
- Call the platform classes named on the cards. Do not write a second copy of a guard, pipe, filter, interceptor, session class or audit writer.
- Dates and times: use the shared day helper, never the machine clock directly; test at 23:00 local time.

## 8. Open points

{blue}Each point has a suggested answer; none is confirmed.{/blue}

| # | Point | Suggested answer | Decision made |
|---|---|---|---|
| TBD-CNT02-03 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CNT-02-quiz-bank-import-v0.1.md, the story and the pseudo-code. |
