# Sub-tasks · US-CNT03-001 Platform lists the approved answers of a tenant (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CNT03-001** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CNT03-001 Platform lists the approved answers of a tenant (phase 1) |
| Epic | EPIC-CNT-03 (Assistant knowledge) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-CNT-03-assistant-knowledge-v0.1.md, slice 1; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 13 |
| Acceptance criteria | 5 (1 security) |
| Contracts | API-CNT-18 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CNT03-001-01 | AC-CNT03-31-01 | Given a signed-in Tenant Administrator or Content Owner, when the page loads (API-CNT-18 with API-SET-05 (US-TEN01-006), owned in EPIC-TEN-01), then the approved answers of that tenant only are returned, with the assistant name, picture, labels, switch, monthly limit and usage returned by API-SET-05 (US-TEN01-006). | TC-CNT03-001-J01 | TC-CNT03-001-P01 | ST-CNT03-001-BE-07, ST-CNT03-001-BE-09 |
| AC-US-CNT03-001-02 | AC-CNT03-31-08 | Given two tenants, when the Tenant Administrator of one lists answers (API-CNT-18), then no answer of the other tenant is in the list or can be opened by its ID. | TC-CNT03-001-J02 | TC-CNT03-001-P02 | ST-CNT03-001-BE-07, ST-CNT03-001-BE-09 |
| AC-US-CNT03-001-03 | AC-CNT03-31-10 | Given the answer base, when it holds hundreds of answers, then the list is paged and can be searched and sorted by the API without the page failing (target: 150 in phase 1, growing to 400). | TC-CNT03-001-J03 | TC-CNT03-001-P03 | ST-CNT03-001-BE-07, ST-CNT03-001-BE-09 |
| AC-US-CNT03-001-04 | AC-CNT03-31-11 | Given an answer, when a video exists for a language, then the list shows which languages have a video; an answer with no video in a language is shown as such so the Content Owner can see the gap (API-CNT-18 with API-CNT-25 (US-CNT04-001)). | TC-CNT03-001-J04 | TC-CNT03-001-P04 | ST-CNT03-001-BE-07, ST-CNT03-001-BE-09 |
| AC-US-CNT03-001-05 | AC-SEC-CNT03-31-01 | Given a Content Owner or Tenant Administrator of tenant A, when they call any approved-answer or assistant-settings operation with an ID of tenant B, then the record is not returned or changed. | TC-CNT03-001-S01 (security) | - | ST-CNT03-001-BE-01, ST-CNT03-001-BE-03, ST-CNT03-001-BE-07, ST-CNT03-001-BE-08, ST-CNT03-001-BE-09, ST-CNT03-001-BE-10, ST-CNT03-001-BE-12 |

| Contract | Contract check | Card |
|---|---|---|
| API-CNT-18 | TC-CNT03-001-C18 | ST-CNT03-001-BE-09 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| BaseModel | ST-PLT01-001-BE-10 | ST-CNT03-001-BE-01, ST-CNT03-001-BE-02, ST-CNT03-001-BE-03, ST-CNT03-001-BE-04 |
| RequestLimitsPolicy | ST-PLT01-007-BE-03 | ST-CNT03-001-BE-07, ST-CNT03-001-BE-08 |
| ResponseMapper | ST-PLT01-011-BE-04 | ST-CNT03-001-BE-09, ST-CNT03-001-BE-11 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-CNT03-001-BE-09 |
| SearchTerm | ST-PLT01-002-BE-05 | ST-CNT03-001-BE-07 |
| SortFilterWhitelist | ST-PLT01-002-BE-02 | ST-CNT03-001-BE-07, ST-CNT03-001-BE-08 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-CNT03-001-BE-10 |
| TenantContext | ST-PLT01-001-BE-09 | ST-CNT03-001-BE-03, ST-CNT03-001-BE-04 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-CNT03-001-BE-12, ST-CNT03-001-BE-13 |

## 4. Work order (test first)

Start with card ST-CNT03-001-BE-09: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CNT03-001-BE-09 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CNT03-001-BE-12 | TC-CNT03-001-S01 | CreateApprovedAnswerMigration: up, down |
| 2 | ST-CNT03-001-BE-13 | supporting unit test | CreateApprovedAnswerVersionMigration: up, down |
| 3 | ST-CNT03-001-BE-01 | TC-CNT03-001-S01 | ApprovedAnswerModel: tableName, relationMappings |
| 4 | ST-CNT03-001-BE-02 | supporting unit test | ApprovedAnswerVersionModel: tableName, relationMappings |
| 5 | ST-CNT03-001-BE-05 | supporting unit test | VideoFlagReaderPort: flagsFor |
| 6 | ST-CNT03-001-BE-06 | supporting unit test | InMemoryVideoFlags: flagsFor, seed |
| 7 | ST-CNT03-001-BE-08 | TC-CNT03-001-S01 | ApprovedAnswerListPolicy: assertSort, assertFilter, assertPage |
| 8 | ST-CNT03-001-BE-03 | TC-CNT03-001-S01 | ApprovedAnswerRepository: listPage, findForTenant, findByCode, insert, update, setStatus, nextCode, listPublished |
| 9 | ST-CNT03-001-BE-04 | supporting unit test | ApprovedAnswerVersionRepository: insert, listFor, find, markApproved |
| 10 | ST-CNT03-001-BE-07 | TC-CNT03-001-J01, TC-CNT03-001-J02, TC-CNT03-001-J03, TC-CNT03-001-J04, TC-CNT03-001-S01 | ApprovedAnswerQuery: list, open |
| 11 | ST-CNT03-001-BE-10 | TC-CNT03-001-S01 | ListAnswersQueryDto: (limit, cursor, search, sort, status, topic) |
| 12 | ST-CNT03-001-BE-11 | supporting unit test | ApprovedAnswerTransformer: toListItem, toDetail |
| 13 | ST-CNT03-001-BE-09 | TC-CNT03-001-P01, TC-CNT03-001-P02, TC-CNT03-001-P03, TC-CNT03-001-P04, TC-CNT03-001-S01, TC-CNT03-001-C18 | ApprovedAnswerController: list |

## 5. The sub-tasks

### ST-CNT03-001-BE-01 ApprovedAnswerModel

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/models/approved-answer.model.ts` (new). Test file: `backend/libs/content/src/models/approved-answer.model.spec.ts`. |
| Classes and methods | ApprovedAnswerModel: tableName, relationMappings |
| What to do | `tableName`: Describe the record of this class; extend BaseModel so that every read goes through forTenant.<br>`relationMappings`: Describe the record of this class; extend BaseModel so that every read goes through forTenant. |
| Depends on | BaseModel (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) |
| Test first | Cases TC-CNT03-001-S01. Unit test: the record keeps its columns and every read is tenant-scoped. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/libs/content/src/models/approved-answer.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT03-001-S01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-001-BE-02 ApprovedAnswerVersionModel

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/models/approved-answer-version.model.ts` (new). Test file: `backend/libs/content/src/models/approved-answer-version.model.spec.ts`. |
| Classes and methods | ApprovedAnswerVersionModel: tableName, relationMappings |
| What to do | `tableName`: Describe the record of this class; extend BaseModel so that every read goes through forTenant.<br>`relationMappings`: Describe the record of this class; extend BaseModel so that every read goes through forTenant. |
| Depends on | BaseModel (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-CNT03-001. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/libs/content/src/models/approved-answer-version.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-001-BE-03 ApprovedAnswerRepository

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/content/src/repositories/approved-answer/{contract,database,index}.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/content/src/repositories/approved-answer/{contract,database,index}.spec.ts`. |
| Classes and methods | ApprovedAnswerRepository: listPage, findForTenant, findByCode, insert, update, setStatus, nextCode, listPublished |
| What to do | **Call BaseModel.forTenant, TenancyProbe.crossTenantRead** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) for control A01; do not rebuild it.<br>`listPage`:<br>1. Query table approved_answer through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, code, status (draft, inReview, approved, retired), current_version, approved_version, suggested, linked_unanswered_id, created_at<br>`findForTenant`: BaseModel.forTenant and row-level security: an id of another tenant gives ContentNotFoundException (CNT-01).<br>`findByCode`:<br>1. Read table approved_answer by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, code, status (draft, inReview, approved, retired), current_version, approved_version, suggested, linked_unanswered_id, created_at<br>`insert`:<br>1. Insert the row(s) for table approved_answer; tenant_id comes from TenantContext, never from the caller; return the stored row.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, code, status (draft, inReview, approved, retired), current_version, approved_version, suggested, linked_unanswered_id, created_at<br>`update`:<br>1. Query table approved_answer through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, code, status (draft, inReview, approved, retired), current_version, approved_version, suggested, linked_unanswered_id, created_at<br>`setStatus`:<br>1. Change table approved_answer with one conditional update (the WHERE clause holds the expected state), so that two callers at the same moment cannot both win; say how many rows changed.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, code, status (draft, inReview, approved, retired), current_version, approved_version, suggested, linked_unanswered_id, created_at<br>`nextCode`:<br>1. Query table approved_answer through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, code, status (draft, inReview, approved, retired), current_version, approved_version, suggested, linked_unanswered_id, created_at<br>`listPublished`:<br>1. Query table approved_answer through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, code, status (draft, inReview, approved, retired), current_version, approved_version, suggested, linked_unanswered_id, created_at |
| Depends on | BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09) |
| Test first | Cases TC-CNT03-001-S01. Integration test on the test database: each method with two tenants; the other tenant's rows never appear. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/libs/content/src/repositories/approved-answer/{contract,database,index}.ts` |
| OWASP | A01 · AC-SEC-CNT03-31-01 · A record of tenant B is never returned or changed for a caller of tenant A (answers, settings) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT03-001-S01). The security test TC-CNT03-001-S01 of AC-SEC-CNT03-31-01 passes, and `@owasp A01 AC-SEC-CNT03-31-01` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-001-BE-04 ApprovedAnswerVersionRepository

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/content/src/repositories/approved-answer-version/{contract,database,index}.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/content/src/repositories/approved-answer-version/{contract,database,index}.spec.ts`. |
| Classes and methods | ApprovedAnswerVersionRepository: insert, listFor, find, markApproved |
| What to do | `insert`:<br>1. Insert the row(s) for table approved_answer_version; tenant_id comes from TenantContext, never from the caller; return the stored row.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, approved_answer_id, version, question_en, question_hi, text_en, text_hi, topic, saved_by, saved_at<br>`listFor`:<br>1. Query table approved_answer_version through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, approved_answer_id, version, question_en, question_hi, text_en, text_hi, topic, saved_by, saved_at<br>`find`:<br>1. Read table approved_answer_version by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, approved_answer_id, version, question_en, question_hi, text_en, text_hi, topic, saved_by, saved_at<br>`markApproved`:<br>1. Change table approved_answer_version with one conditional update (the WHERE clause holds the expected state), so that two callers at the same moment cannot both win; say how many rows changed.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, approved_answer_id, version, question_en, question_hi, text_en, text_hi, topic, saved_by, saved_at |
| Depends on | TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-CNT03-001. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/libs/content/src/repositories/approved-answer-version/{contract,database,index}.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-001-BE-05 VideoFlagReaderPort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/ports/video-flag-reader.port.ts` (new). Test file: `backend/libs/content/src/ports/video-flag-reader.port.spec.ts`. |
| Classes and methods | VideoFlagReaderPort: flagsFor |
| What to do | Contract of flagsFor: input, answer and refusals as in the register of LLD section 3 (Implemented by the answer-video epic (EPIC-CNT-04, AnswerVideoFlagReader); only ApprovedAnswerQuery calls it.). |
| Depends on | ApprovedAnswerQuery (ST-CNT03-001-BE-07) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-CNT03-001. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/libs/content/src/ports/video-flag-reader.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-001-BE-06 InMemoryVideoFlags

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/ports/video-flag-reader.fakes.ts` (new). Test file: `backend/libs/content/src/ports/video-flag-reader.fakes.spec.ts`. |
| Classes and methods | InMemoryVideoFlags: flagsFor, seed |
| What to do | `flagsFor`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`seed`: Fill the stand-in with the values a test wants (tenant, dealer, look ...). |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-CNT03-001. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/libs/content/src/ports/video-flag-reader.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-001-BE-07 ApprovedAnswerQuery

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/content/src/services/approved-answer-query.service.ts` (new). Test file: `backend/libs/content/src/services/approved-answer-query.service.spec.ts`. |
| Classes and methods | ApprovedAnswerQuery: list, open |
| What to do | `list`:<br>1. SortFilterWhitelist and RequestLimitsPolicy check names and page size.<br>2. SearchTerm.toLikePattern for search words.<br>3. ApprovedAnswerRepository.listPage with the tenant condition (no data of another tenant).<br>4. VideoFlagReaderPort.flagsFor(answer ids of the page) adds one flag for each language (English, Hindi).<br>5. Return the page and the cursor.<br>`open`:<br>1. ApprovedAnswerRepository.findForTenant (another tenant: not found).<br>2. ApprovedAnswerVersionRepository.listFor adds the versions; return the current and approved version. |
| Depends on | SortFilterWhitelist.assertSort (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02); RequestLimitsPolicy.assertWithin (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03); SearchTerm.toLikePattern (LLD-EPIC-PLT-01, ST-PLT01-002-BE-05); ApprovedAnswerRepository.listPage (ST-CNT03-001-BE-03); VideoFlagReaderPort.flagsFor (ST-CNT03-001-BE-05); ApprovedAnswerVersionRepository.listFor (ST-CNT03-001-BE-04) |
| Test first | Cases TC-CNT03-001-J01, TC-CNT03-001-J02, TC-CNT03-001-J03, TC-CNT03-001-J04, TC-CNT03-001-S01. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/libs/content/src/services/approved-answer-query.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT03-001-J01, TC-CNT03-001-J02, TC-CNT03-001-J03, TC-CNT03-001-J04, TC-CNT03-001-S01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-001-BE-08 ApprovedAnswerListPolicy

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/content/src/policies/approved-answer-list.policy.ts` (new). Test file: `backend/libs/content/src/policies/approved-answer-list.policy.spec.ts`. |
| Classes and methods | ApprovedAnswerListPolicy: assertSort, assertFilter, assertPage |
| What to do | `assertSort`: SortFilterWhitelist.assertSort with the allowed names (code, topic, status, date); refuse any other.<br>`assertFilter`: SortFilterWhitelist.assertFilter for status and topic; refuse an unknown value.<br>`assertPage`: RequestLimitsPolicy.assertWithin refuses a page size over the limit. |
| Depends on | SortFilterWhitelist.assertSort (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02); RequestLimitsPolicy.assertWithin (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03) |
| Test first | Cases TC-CNT03-001-S01. Unit test: each rule at its limit, one below and one above. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/libs/content/src/policies/approved-answer-list.policy.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT03-001-S01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-001-BE-09 ApprovedAnswerController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/admin-api/src/controllers/content/approved-answer.controller.ts` (new). Test file: `backend/apps/admin-api/src/controllers/content/approved-answer.controller.spec.ts`. |
| Classes and methods | ApprovedAnswerController: list |
| What to do | `list`:<br>1. RouteGuard.canActivate with the content permission refuses other roles and logs (role check).<br>2. ApprovedAnswerListPolicy checks the query.<br>3. ApprovedAnswerQuery.list.<br>4. Answer with ApprovedAnswerTransformer.toListItem.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); ApprovedAnswerListPolicy.assertPage (ST-CNT03-001-BE-08); ApprovedAnswerQuery.list (ST-CNT03-001-BE-07); ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04); ApprovedAnswerTransformer.toListItem (ST-CNT03-001-BE-11); ListAnswersQueryDto (ST-CNT03-001-BE-10) |
| Test first | Cases TC-CNT03-001-C18, TC-CNT03-001-P01, TC-CNT03-001-P02, TC-CNT03-001-P03, TC-CNT03-001-P04, TC-CNT03-001-S01. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/apps/admin-api/src/controllers/content/approved-answer.controller.ts` |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT03-001-C18, TC-CNT03-001-P01, TC-CNT03-001-P02, TC-CNT03-001-P03, TC-CNT03-001-P04, TC-CNT03-001-S01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-001-BE-10 ListAnswersQueryDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/dtos/content/list-answers-query.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/content/list-answers-query.dto.spec.ts`. |
| Classes and methods | ListAnswersQueryDto: (limit, cursor, search, sort, status, topic) |
| What to do | 1. LLD says: (limit, cursor, search, sort, status, topic)<br>2. The fields of API-CNT-18 (name, type, required, rule):<br>3. field limit (query) : integer 1 to 100 : required no : Page size; default 20 (50 on the question list), maximum 100<br>4. field cursor (query) : string : required no : From the previous page<br>5. field search (query) : string up to 100 : required no : Plain text; quotes and script are treated as text<br>6. field status (query) : draft / inReview / approved / retired : required no : API states from open point P-3; the screen shows approved as Published<br>7. field topic (query) : string from the tenant's topic list : required no : Only answers of this topic<br>8. field language (query) : en / hi : required no : Only answers that have text in this language<br>9. field sort (query) : code / question / status / updatedAt : required no : Only names on the allow-list<br>10. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Cases TC-CNT03-001-S01. Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/apps/admin-api/src/dtos/content/list-answers-query.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT03-001-S01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-001-BE-11 ApprovedAnswerTransformer

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/admin-api/src/transformer/approved-answer.transformer.ts` (new). Test file: `backend/apps/admin-api/src/transformer/approved-answer.transformer.spec.ts`. |
| Classes and methods | ApprovedAnswerTransformer: toListItem, toDetail |
| What to do | **Call ResponseMapper.map, OutputEncoder.render** (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) for control A03; do not rebuild it.<br>`toListItem`:<br>1. Return only what the contract answers: 200 {data:[{answerId, code, question:{en, hi}, text:{en, hi}, topic, status, languagesWithText:[], videos:{en, hi}, suggestedFirst, updatedAt}], meta:{nextCursor, total}}; the videos flags come from the answer videos (API-CNT-25)<br>2. Leave out every secret and every personal field (ResponseMapper rules); no stored value is copied as it is.<br>`toDetail`:<br>1. Return only what the contract answers: 200 {data:[{answerId, code, question:{en, hi}, text:{en, hi}, topic, status, languagesWithText:[], videos:{en, hi}, suggestedFirst, updatedAt}], meta:{nextCursor, total}}; the videos flags come from the answer videos (API-CNT-25)<br>2. Leave out every secret and every personal field (ResponseMapper rules); no stored value is copied as it is. |
| Depends on | ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) |
| Test first | Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. No case id of its own: it carries US-CNT03-001. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/apps/admin-api/src/transformer/approved-answer.transformer.ts` |
| OWASP | A03 · AC-SEC-CNT03-31-03 · Question and answer text with markup or script is shown as text in the table and the customer chat |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-001-BE-12 CreateApprovedAnswerMigration

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/migrations/YYYYMMDDHHmm_create_approved_answer.ts` (new). |
| Classes and methods | CreateApprovedAnswerMigration: up, down |
| What to do | `up`:<br>1. Create table approved_answer_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>2. Create table approved_answer_version_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>`down`: Drop approved_answer_model, approved_answer_version_model in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Cases TC-CNT03-001-S01. Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_approved_answer.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT03-001-S01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-001-BE-13 CreateApprovedAnswerVersionMigration

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/migrations/YYYYMMDDHHmm_create_approved_answer_version.ts` (new). |
| Classes and methods | CreateApprovedAnswerVersionMigration: up, down |
| What to do | `up`:<br>1. Create table approved_answer_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>2. Create table approved_answer_version_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>`down`: Drop approved_answer_model, approved_answer_version_model in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-CNT03-001. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_approved_answer_version.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CNT03-001-BE-01 | AC-US-CNT03-001-05 | TC-CNT03-001-S01 | `backend/libs/content/src/models/approved-answer.model.ts` | section 6, slice 1 |
| ST-CNT03-001-BE-02 | - | - | `backend/libs/content/src/models/approved-answer-version.model.ts` | section 6, slice 1 |
| ST-CNT03-001-BE-03 | AC-US-CNT03-001-05 | TC-CNT03-001-S01 | `backend/libs/content/src/repositories/approved-answer/{contract,database,index}.ts` | section 6, slice 1 |
| ST-CNT03-001-BE-04 | - | - | `backend/libs/content/src/repositories/approved-answer-version/{contract,database,index}.ts` | section 6, slice 1 |
| ST-CNT03-001-BE-05 | - | - | `backend/libs/content/src/ports/video-flag-reader.port.ts` | section 6, slice 1 |
| ST-CNT03-001-BE-06 | - | - | `backend/libs/content/src/ports/video-flag-reader.fakes.ts` | section 6, slice 1 |
| ST-CNT03-001-BE-07 | AC-US-CNT03-001-01, AC-US-CNT03-001-02, AC-US-CNT03-001-03, AC-US-CNT03-001-04, AC-US-CNT03-001-05 | TC-CNT03-001-J01, TC-CNT03-001-J02, TC-CNT03-001-J03, TC-CNT03-001-J04, TC-CNT03-001-S01 | `backend/libs/content/src/services/approved-answer-query.service.ts` | section 6, slice 1 |
| ST-CNT03-001-BE-08 | AC-US-CNT03-001-05 | TC-CNT03-001-S01 | `backend/libs/content/src/policies/approved-answer-list.policy.ts` | section 6, slice 1 |
| ST-CNT03-001-BE-09 | AC-US-CNT03-001-01, AC-US-CNT03-001-02, AC-US-CNT03-001-03, AC-US-CNT03-001-04, AC-US-CNT03-001-05 | TC-CNT03-001-P01, TC-CNT03-001-P02, TC-CNT03-001-P03, TC-CNT03-001-P04, TC-CNT03-001-S01, TC-CNT03-001-C18 | `backend/apps/admin-api/src/controllers/content/approved-answer.controller.ts` | section 6, slice 1 |
| ST-CNT03-001-BE-10 | AC-US-CNT03-001-05 | TC-CNT03-001-S01 | `backend/apps/admin-api/src/dtos/content/list-answers-query.dto.ts` | section 6, slice 1 |
| ST-CNT03-001-BE-11 | - | - | `backend/apps/admin-api/src/transformer/approved-answer.transformer.ts` | section 6, slice 1 |
| ST-CNT03-001-BE-12 | AC-US-CNT03-001-05 | TC-CNT03-001-S01 | `backend/migrations/YYYYMMDDHHmm_create_approved_answer.ts` | section 6, slice 1 |
| ST-CNT03-001-BE-13 | - | - | `backend/migrations/YYYYMMDDHHmm_create_approved_answer_version.ts` | section 6, slice 1 |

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
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CNT-03-assistant-knowledge-v0.1.md, the story and the pseudo-code. |
