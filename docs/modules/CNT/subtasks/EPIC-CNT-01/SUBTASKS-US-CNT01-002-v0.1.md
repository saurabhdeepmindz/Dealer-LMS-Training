# Sub-tasks · US-CNT01-002 Platform lists and opens the lessons of a tenant (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CNT01-002** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CNT01-002 Platform lists and opens the lessons of a tenant (phase 1) |
| Epic | EPIC-CNT-01 (Stages and lessons content) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-CNT-01-lessons-content-v0.1.md, slice 2; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 12 |
| Acceptance criteria | 5 (3 security) |
| Contracts | API-CNT-05, API-CNT-07 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CNT01-002-01 | AC-CNT01-27-13 | Given the lesson list request (API-CNT-05), when a search word, a stage or a status is sent, then only matching lessons of the tenant are returned, in pages. | TC-CNT01-002-J01 | TC-CNT01-002-P01 | ST-CNT01-002-BE-06, ST-CNT01-002-BE-08 |
| AC-US-CNT01-002-02 | AC-CNT01-27-17 | Given the stage list is long, when many stages, lessons, videos or items exist (for example 200 lessons), then the list is returned in pages and with search and filter and stays under the time limit in the non-functional requirements. | TC-CNT01-002-J02 | TC-CNT01-002-P02 | ST-CNT01-002-BE-06, ST-CNT01-002-BE-08 |
| AC-US-CNT01-002-03 | AC-SEC-CNT01-27-05 | Given a stage name or a search word with quote marks or script, when it is sent, then it is stored and searched as plain text, and shown on CNT-27 as text that does not run. | TC-CNT01-002-S01 (security) | - | ST-CNT01-002-BE-06 |
| AC-US-CNT01-002-04 | AC-SEC-CNT01-27-06 | Given a sort or filter name that is not on the list for API-CNT-05, when it is sent, then it is refused. | TC-CNT01-002-S02 (security) | - | ST-CNT01-002-BE-06, ST-CNT01-002-BE-07, ST-CNT01-002-BE-09 |
| AC-US-CNT01-002-05 | AC-SEC-CNT01-27-08 | Given a request over the page size or the rate limit, when it is sent, then it is limited with the standard error. | TC-CNT01-002-S03 (security) | - | ST-CNT01-002-BE-07, ST-CNT01-002-BE-09 |

| Contract | Contract check | Card |
|---|---|---|
| API-CNT-05 | TC-CNT01-002-C05 | ST-CNT01-002-BE-08 |
| API-CNT-07 | TC-CNT01-002-C07 | ST-CNT01-002-BE-08 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| BaseModel | ST-PLT01-001-BE-10 | ST-CNT01-002-BE-02, ST-CNT01-002-BE-03, ST-CNT01-002-BE-04, ST-CNT01-002-BE-05 |
| RateLimitGuard | ST-PLT01-007-BE-02 | ST-CNT01-002-BE-08 |
| RequestLimitsPolicy | ST-PLT01-007-BE-03 | ST-CNT01-002-BE-07 |
| ResponseMapper | ST-PLT01-011-BE-04 | ST-CNT01-002-BE-10 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-CNT01-002-BE-08 |
| SearchTerm | ST-PLT01-002-BE-05 | ST-CNT01-002-BE-06 |
| SortFilterWhitelist | ST-PLT01-002-BE-02 | ST-CNT01-002-BE-06, ST-CNT01-002-BE-07 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-CNT01-002-BE-09 |
| TenantContext | ST-PLT01-001-BE-09 | ST-CNT01-002-BE-04, ST-CNT01-002-BE-05 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-CNT01-002-BE-11, ST-CNT01-002-BE-12 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| ContentNotFoundException | ST-CNT01-001-BE-07 | ST-CNT01-002-BE-06 |

## 4. Work order (test first)

Start with card ST-CNT01-002-BE-08: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CNT01-002-BE-08 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CNT01-002-BE-11 | supporting unit test | CreateLessonMigration: up, down |
| 2 | ST-CNT01-002-BE-12 | supporting unit test | CreateLessonVersionMigration: up, down |
| 3 | ST-CNT01-002-BE-02 | supporting unit test | LessonModel: tableName, relationMappings |
| 4 | ST-CNT01-002-BE-03 | supporting unit test | LessonVersionModel: tableName, relationMappings |
| 5 | ST-CNT01-002-BE-07 | TC-CNT01-002-S02, TC-CNT01-002-S03 | LessonListPolicy: assertSort, assertFilter, assertPage |
| 6 | ST-CNT01-002-BE-04 | supporting unit test | LessonRepository: listPage, findForTenant, treeRows, insert, update, setStatus, retire, countMissingHindi |
| 7 | ST-CNT01-002-BE-05 | supporting unit test | LessonVersionRepository: insert, listFor, find, markPublished, titlesFor |
| 8 | ST-CNT01-002-BE-01 | supporting unit test | LessonStatus: (enum: draft, inReview, published, deleted) |
| 9 | ST-CNT01-002-BE-06 | TC-CNT01-002-J01, TC-CNT01-002-J02, TC-CNT01-002-S01, TC-CNT01-002-S02 | LessonQuery: list, open |
| 10 | ST-CNT01-002-BE-09 | TC-CNT01-002-S02, TC-CNT01-002-S03 | ListLessonsQueryDto: (limit, cursor, search, stage, status, sort) |
| 11 | ST-CNT01-002-BE-10 | supporting unit test | LessonTransformer: toListItem, toDetail |
| 12 | ST-CNT01-002-BE-08 | TC-CNT01-002-P01, TC-CNT01-002-P02, TC-CNT01-002-C05, TC-CNT01-002-C07 | LessonController: list, open |

## 5. The sub-tasks

### ST-CNT01-002-BE-01 LessonStatus

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/enums/lesson-status.enum.ts` (new). Test file: `backend/libs/content/src/enums/lesson-status.enum.spec.ts`. |
| Classes and methods | LessonStatus: (enum: draft, inReview, published, deleted) |
| What to do | 1. LLD says: (enum: draft, inReview, published, deleted)<br>2. Per the LLD slice 2: (enum: draft, inReview, published, deleted) |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CNT01-002. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/enums/lesson-status.enum.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-002-BE-02 LessonModel

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/models/lesson.model.ts` (new). Test file: `backend/libs/content/src/models/lesson.model.spec.ts`. |
| Classes and methods | LessonModel: tableName, relationMappings |
| What to do | `tableName`: Describe the record of this class; extend BaseModel so that every read goes through forTenant.<br>`relationMappings`: Describe the record of this class; extend BaseModel so that every read goes through forTenant. |
| Depends on | BaseModel (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-CNT01-002. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/models/lesson.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-002-BE-03 LessonVersionModel

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/models/lesson-version.model.ts` (new). Test file: `backend/libs/content/src/models/lesson-version.model.spec.ts`. |
| Classes and methods | LessonVersionModel: tableName, relationMappings |
| What to do | `tableName`: Describe the record of this class; extend BaseModel so that every read goes through forTenant.<br>`relationMappings`: Describe the record of this class; extend BaseModel so that every read goes through forTenant. |
| Depends on | BaseModel (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-CNT01-002. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/models/lesson-version.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-002-BE-04 LessonRepository

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/content/src/repositories/lesson/{contract,database,index}.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/content/src/repositories/lesson/{contract,database,index}.spec.ts`. |
| Classes and methods | LessonRepository: listPage, findForTenant, treeRows, insert, update, setStatus, retire, countMissingHindi |
| What to do | **Call BaseModel.forTenant** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) for control A01; do not rebuild it.<br>`listPage`:<br>1. Query table lesson through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, stage_id, position, status (draft, inReview, published, deleted), current_version, published_version, created_at, updated_at<br>`findForTenant`:<br>1. Read table lesson by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, stage_id, position, status (draft, inReview, published, deleted), current_version, published_version, created_at, updated_at<br>`treeRows`:<br>1. Query table lesson through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, stage_id, position, status (draft, inReview, published, deleted), current_version, published_version, created_at, updated_at<br>`insert`:<br>1. Insert the row(s) for table lesson; tenant_id comes from TenantContext, never from the caller; return the stored row.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, stage_id, position, status (draft, inReview, published, deleted), current_version, published_version, created_at, updated_at<br>`update`:<br>1. Query table lesson through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, stage_id, position, status (draft, inReview, published, deleted), current_version, published_version, created_at, updated_at<br>`setStatus`:<br>1. Change table lesson with one conditional update (the WHERE clause holds the expected state), so that two callers at the same moment cannot both win; say how many rows changed.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, stage_id, position, status (draft, inReview, published, deleted), current_version, published_version, created_at, updated_at<br>`retire`:<br>1. Query table lesson through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, stage_id, position, status (draft, inReview, published, deleted), current_version, published_version, created_at, updated_at<br>`countMissingHindi`:<br>1. Query table lesson through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, stage_id, position, status (draft, inReview, published, deleted), current_version, published_version, created_at, updated_at |
| Depends on | BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-CNT01-002. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/repositories/lesson/{contract,database,index}.ts` |
| OWASP | A01 · AC-SEC-CNT01-28-02 · A lesson or stored picture of another tenant is never returned or changed |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-002-BE-05 LessonVersionRepository

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/content/src/repositories/lesson-version/{contract,database,index}.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/content/src/repositories/lesson-version/{contract,database,index}.spec.ts`. |
| Classes and methods | LessonVersionRepository: insert, listFor, find, markPublished, titlesFor |
| What to do | `insert`:<br>1. Insert the row(s) for table lesson_version; tenant_id comes from TenantContext, never from the caller; return the stored row.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, lesson_id, version, title_en, title_hi, text_en, text_hi, picture_file_id, saved_by, saved_at<br>`listFor`:<br>1. Query table lesson_version through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, lesson_id, version, title_en, title_hi, text_en, text_hi, picture_file_id, saved_by, saved_at<br>`find`:<br>1. Read table lesson_version by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, lesson_id, version, title_en, title_hi, text_en, text_hi, picture_file_id, saved_by, saved_at<br>`markPublished`:<br>1. Change table lesson_version with one conditional update (the WHERE clause holds the expected state), so that two callers at the same moment cannot both win; say how many rows changed.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, lesson_id, version, title_en, title_hi, text_en, text_hi, picture_file_id, saved_by, saved_at<br>`titlesFor`:<br>1. Query table lesson_version through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, lesson_id, version, title_en, title_hi, text_en, text_hi, picture_file_id, saved_by, saved_at |
| Depends on | TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-CNT01-002. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/repositories/lesson-version/{contract,database,index}.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-002-BE-06 LessonQuery

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/content/src/services/lesson-query.service.ts` (new). Test file: `backend/libs/content/src/services/lesson-query.service.spec.ts`. |
| Classes and methods | LessonQuery: list, open |
| What to do | `list`:<br>1. Wrap the search text with SearchTerm.toLikePattern (stored and searched as plain text).<br>2. LessonRepository.listPage builds one query with bound values and the tenant condition (no built query).<br>3. Return one page, the next cursor and the total.<br>`open`:<br>1. LessonRepository.findForTenant with the lesson id; a lesson of another tenant gives ContentNotFoundException (no data of another tenant).<br>2. LessonVersionRepository.listFor for the version list (version, saved at, saved by, status).<br>3. Return both languages, picture and versions. |
| Depends on | SearchTerm.toLikePattern (LLD-EPIC-PLT-01, ST-PLT01-002-BE-05); SortFilterWhitelist.assertSort (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02); LessonRepository.listPage (ST-CNT01-002-BE-04); LessonVersionRepository.listFor (ST-CNT01-002-BE-05); ContentNotFoundException (ST-CNT01-001-BE-07) |
| Test first | Cases TC-CNT01-002-J01, TC-CNT01-002-J02, TC-CNT01-002-S01, TC-CNT01-002-S02. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/services/lesson-query.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT01-002-J01, TC-CNT01-002-J02, TC-CNT01-002-S01, TC-CNT01-002-S02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-002-BE-07 LessonListPolicy

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/content/src/policies/lesson-list.policy.ts` (new). Test file: `backend/libs/content/src/policies/lesson-list.policy.spec.ts`. |
| Classes and methods | LessonListPolicy: assertSort, assertFilter, assertPage |
| What to do | **Call SortFilterWhitelist.assertSort** (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02) for control A03; do not rebuild it.<br>**Call RequestLimitsPolicy.assertWithin, RateLimitGuard.canActivate** (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03) for control A04; do not rebuild it.<br>`assertSort`: Call SortFilterWhitelist.assertSort with the names of API-CNT-05: position, title, updatedAt; any other name is refused (AC-SEC-CNT01-27-06).<br>`assertFilter`: Call SortFilterWhitelist.assertFilter with the names stage and status; any other name, and a status that is not draft, inReview or published, is refused (AC-SEC-CNT01-27-08).<br>`assertPage`:<br>1. RequestLimitsPolicy.assertWithin(pageSize) refuses a page size above 100 with the standard error (limit).<br>2. assertSort and assertFilter call SortFilterWhitelist with the names of API-CNT-05 (sort: position, title, updatedAt; filter: stage, status) and refuse any other name (list of allowed names). |
| Depends on | RequestLimitsPolicy.assertWithin (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03); SortFilterWhitelist.assertSort (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02) |
| Test first | Cases TC-CNT01-002-S02, TC-CNT01-002-S03. Unit test: each rule at its limit, one below and one above. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/policies/lesson-list.policy.ts` |
| OWASP | A03, A04 · AC-SEC-CNT01-27-06; AC-SEC-CNT01-27-08 · A sort or filter name that is not on the list is refused; A request over the page size or the rate limit is limited with the standard error |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT01-002-S02, TC-CNT01-002-S03). The security test TC-CNT01-002-S02 of AC-SEC-CNT01-27-06 passes, and `@owasp A03 AC-SEC-CNT01-27-06` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CNT01-002-S03 of AC-SEC-CNT01-27-08 passes, and `@owasp A04 AC-SEC-CNT01-27-08` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-002-BE-08 LessonController

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/controllers/content/lesson.controller.ts` (new). Test file: `backend/apps/admin-api/src/controllers/content/lesson.controller.spec.ts`. |
| Classes and methods | LessonController: list, open |
| What to do | `list`:<br>1. Role check as slice 1 (role check).<br>2. LessonListPolicy.assertPage (page size at most 100, limit), assertSort and assertFilter (list of allowed names).<br>3. LessonQuery.list.<br>4. Answer with LessonTransformer.toListItem.<br>`open`:<br>1. Route: GET /api/admin/v1/content/lessons (contract API-CNT-05).<br>2. Refusals the contract names: 400 BAD_REQUEST; 401 UNAUTHORIZED; 403 FORBIDDEN; 404 NOT_FOUND; 422 VALIDATION_FAILED; 429 RATE_LIMITED.<br>3. Call the service of the story; do no work here.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); RateLimitGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-007-BE-02); LessonListPolicy.assertPage (ST-CNT01-002-BE-07); LessonQuery.list (ST-CNT01-002-BE-06); LessonTransformer.toListItem (ST-CNT01-002-BE-10); ListLessonsQueryDto (ST-CNT01-002-BE-09) |
| Test first | Cases TC-CNT01-002-C05, TC-CNT01-002-C07, TC-CNT01-002-P01, TC-CNT01-002-P02. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/apps/admin-api/src/controllers/content/lesson.controller.ts` |
| OWASP | A03 · AC-SEC-CNT01-27-05 · Also proved here, built in another card: AC-SEC-CNT01-27-05 Stage name and search words are stored and searched as plain text and shown as text (built in ST-CNT01-001-BE-03, Reuse StrictValidationPipe.transform, SearchTerm.toLikePattern, OutputEncoder.render (LLD-EPIC-PLT-01)) |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT01-002-C05, TC-CNT01-002-C07, TC-CNT01-002-P01, TC-CNT01-002-P02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-002-BE-09 ListLessonsQueryDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/dtos/content/list-lessons-query.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/content/list-lessons-query.dto.spec.ts`. |
| Classes and methods | ListLessonsQueryDto: (limit, cursor, search, stage, status, sort) |
| What to do | 1. LLD says: (limit, cursor, search, stage, status, sort)<br>2. The fields of API-CNT-05 (name, type, required, rule):<br>3. field limit (query) : integer 1 to 100 : required no : Page size; default 20 (50 on the question list), maximum 100<br>4. field cursor (query) : string : required no : From the previous page<br>5. field search (query) : string up to 100 : required no : Plain text; quotes and script are treated as text<br>6. field stage (query) : string : required no : Only lessons of this stage<br>7. field status (query) : draft / inReview / published : required no : Only lessons with this status<br>8. field sort (query) : position / title / updatedAt : required no : Only names on the allow-list; any other name is refused<br>9. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Cases TC-CNT01-002-S02, TC-CNT01-002-S03. Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/apps/admin-api/src/dtos/content/list-lessons-query.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT01-002-S02, TC-CNT01-002-S03). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-002-BE-10 LessonTransformer

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/admin-api/src/transformer/lesson.transformer.ts` (new). Test file: `backend/apps/admin-api/src/transformer/lesson.transformer.spec.ts`. |
| Classes and methods | LessonTransformer: toListItem, toDetail |
| What to do | **Call ResponseMapper.map, OutputEncoder.render** (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) for control A03; do not rebuild it.<br>`toListItem`:<br>1. Return only what the contract answers: 200 {data:[{lessonId, stageId, title, languages, status, position, updatedAt}], meta:{nextCursor, total}}<br>2. Leave out every secret and every personal field (ResponseMapper rules); no stored value is copied as it is.<br>`toDetail`:<br>1. Return only what the contract answers: 200 {data:[{lessonId, stageId, title, languages, status, position, updatedAt}], meta:{nextCursor, total}}<br>2. Leave out every secret and every personal field (ResponseMapper rules); no stored value is copied as it is. |
| Depends on | ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) |
| Test first | Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. No case id of its own: it carries US-CNT01-002. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/apps/admin-api/src/transformer/lesson.transformer.ts` |
| OWASP | A03 · AC-SEC-CNT01-28-03 · Title and text with script or markup are shown as text and do not run |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-002-BE-11 CreateLessonMigration

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/migrations/YYYYMMDDHHmm_create_lesson.ts` (new). |
| Classes and methods | CreateLessonMigration: up, down |
| What to do | `up`:<br>1. Create table lesson_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>2. Create table lesson_version_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>`down`: Drop lesson_model, lesson_version_model in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-CNT01-002. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_lesson.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-002-BE-12 CreateLessonVersionMigration

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/migrations/YYYYMMDDHHmm_create_lesson_version.ts` (new). |
| Classes and methods | CreateLessonVersionMigration: up, down |
| What to do | `up`:<br>1. Create table lesson_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>2. Create table lesson_version_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>`down`: Drop lesson_model, lesson_version_model in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-CNT01-002. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_lesson_version.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CNT01-002-BE-01 | - | - | `backend/libs/content/src/enums/lesson-status.enum.ts` | section 6, slice 2 |
| ST-CNT01-002-BE-02 | - | - | `backend/libs/content/src/models/lesson.model.ts` | section 6, slice 2 |
| ST-CNT01-002-BE-03 | - | - | `backend/libs/content/src/models/lesson-version.model.ts` | section 6, slice 2 |
| ST-CNT01-002-BE-04 | - | - | `backend/libs/content/src/repositories/lesson/{contract,database,index}.ts` | section 6, slice 2 |
| ST-CNT01-002-BE-05 | - | - | `backend/libs/content/src/repositories/lesson-version/{contract,database,index}.ts` | section 6, slice 2 |
| ST-CNT01-002-BE-06 | AC-US-CNT01-002-01, AC-US-CNT01-002-02, AC-US-CNT01-002-03, AC-US-CNT01-002-04 | TC-CNT01-002-J01, TC-CNT01-002-J02, TC-CNT01-002-S01, TC-CNT01-002-S02 | `backend/libs/content/src/services/lesson-query.service.ts` | section 6, slice 2 |
| ST-CNT01-002-BE-07 | AC-US-CNT01-002-04, AC-US-CNT01-002-05 | TC-CNT01-002-S02, TC-CNT01-002-S03 | `backend/libs/content/src/policies/lesson-list.policy.ts` | section 6, slice 2 |
| ST-CNT01-002-BE-08 | AC-US-CNT01-002-01, AC-US-CNT01-002-02 | TC-CNT01-002-P01, TC-CNT01-002-P02, TC-CNT01-002-C05, TC-CNT01-002-C07 | `backend/apps/admin-api/src/controllers/content/lesson.controller.ts` | section 6, slice 2 |
| ST-CNT01-002-BE-09 | AC-US-CNT01-002-04, AC-US-CNT01-002-05 | TC-CNT01-002-S02, TC-CNT01-002-S03 | `backend/apps/admin-api/src/dtos/content/list-lessons-query.dto.ts` | section 6, slice 2 |
| ST-CNT01-002-BE-10 | - | - | `backend/apps/admin-api/src/transformer/lesson.transformer.ts` | section 6, slice 2 |
| ST-CNT01-002-BE-11 | - | - | `backend/migrations/YYYYMMDDHHmm_create_lesson.ts` | section 6, slice 2 |
| ST-CNT01-002-BE-12 | - | - | `backend/migrations/YYYYMMDDHHmm_create_lesson_version.ts` | section 6, slice 2 |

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
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CNT-01-lessons-content-v0.1.md, the story and the pseudo-code. |
