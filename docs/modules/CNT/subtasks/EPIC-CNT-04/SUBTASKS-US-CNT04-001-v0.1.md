# Sub-tasks · US-CNT04-001 Platform lists the answer videos with counts and filters (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CNT04-001** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CNT04-001 Platform lists the answer videos with counts and filters (phase 1) |
| Epic | EPIC-CNT-04 (Answer videos) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-CNT-04-answer-videos-v0.1.md, slice 1; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 9 |
| Acceptance criteria | 7 (4 security) |
| Contracts | API-CNT-25 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CNT04-001-01 | AC-CNT04-48-01 | Given a Content Owner, when the page loads (API-CNT-25), then the cards show Videos, Published, Shown first and FAQ videos not linked, and the table lists each video of the tenant with title, linked answer, category, topic, language, length and status. | TC-CNT04-001-J01 | TC-CNT04-001-P01 | ST-CNT04-001-BE-03, ST-CNT04-001-BE-06 |
| AC-US-CNT04-001-02 | AC-CNT04-48-02 | Given the video table, when a category (Frequently asked questions, Awareness, Education, Assessment), a topic, a language, a status or 'No linked answer' is chosen, or a search word is typed, then only matching videos are returned; the list can be sorted and paged so that hundreds of videos work. | TC-CNT04-001-J02 | TC-CNT04-001-P02 | ST-CNT04-001-BE-03, ST-CNT04-001-BE-06 |
| AC-US-CNT04-001-03 | AC-CNT04-48-17 | Given a published video that is not in the shown-first list, when a customer opens More questions, then its question stays available there grouped by its topic (EPIC-CNT-03). | TC-CNT04-001-J03 | TC-CNT04-001-P03 | ST-CNT04-001-BE-03, ST-CNT04-001-BE-06 |
| AC-US-CNT04-001-04 | AC-SEC-CNT04-48-01 | Given a user of tenant A, when they list, preview or change a video of tenant B by ID, then nothing is returned or changed. | TC-CNT04-001-S01 (security) | - | ST-CNT04-001-BE-01, ST-CNT04-001-BE-02, ST-CNT04-001-BE-03, ST-CNT04-001-BE-06, ST-CNT04-001-BE-09 |
| AC-US-CNT04-001-05 | AC-SEC-CNT04-48-05 | Given a title or search text with markup or script, when it is saved and shown in the table, then it is shown as plain text. | TC-CNT04-001-S02 (security) | - | ST-CNT04-001-BE-08 |
| AC-US-CNT04-001-06 | AC-SEC-CNT04-48-06 | Given a sort or filter name that is not on the allowed list, when it is sent, then it is refused. | TC-CNT04-001-S03 (security) | - | ST-CNT04-001-BE-04, ST-CNT04-001-BE-07 |
| AC-US-CNT04-001-07 | AC-SEC-CNT04-48-10 | Given a request beyond the stated file size, page size or rate, when it is sent, then it is refused or limited with the standard error. | TC-CNT04-001-S04 (security) | - | ST-CNT04-001-BE-04, ST-CNT04-001-BE-07 |

| Contract | Contract check | Card |
|---|---|---|
| API-CNT-25 | TC-CNT04-001-C25 | ST-CNT04-001-BE-06 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| BaseModel | ST-PLT01-001-BE-10 | ST-CNT04-001-BE-01, ST-CNT04-001-BE-02 |
| RateLimitGuard | ST-PLT01-007-BE-02 | ST-CNT04-001-BE-04 |
| RequestLimitsPolicy | ST-PLT01-007-BE-03 | ST-CNT04-001-BE-04 |
| ResponseMapper | ST-PLT01-011-BE-04 | ST-CNT04-001-BE-06, ST-CNT04-001-BE-08 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-CNT04-001-BE-06 |
| SearchTerm | ST-PLT01-002-BE-05 | ST-CNT04-001-BE-03 |
| SortFilterWhitelist | ST-PLT01-002-BE-02 | ST-CNT04-001-BE-04 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-CNT04-001-BE-07 |
| TenantContext | ST-PLT01-001-BE-09 | ST-CNT04-001-BE-02 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-CNT04-001-BE-09 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| ShownFirstService | ST-CNT04-004-BE-03 | ST-CNT04-001-BE-03 |

## 4. Work order (test first)

Start with card ST-CNT04-001-BE-06: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CNT04-001-BE-06 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CNT04-001-BE-09 | TC-CNT04-001-S01 | CreateAnswerVideoMigration: up, down |
| 2 | ST-CNT04-001-BE-01 | TC-CNT04-001-S01 | AnswerVideoModel: tableName, relationMappings |
| 3 | ST-CNT04-001-BE-04 | TC-CNT04-001-S03, TC-CNT04-001-S04 | AnswerVideoListPolicy: assertSort, assertFilter, assertPage |
| 4 | ST-CNT04-001-BE-05 | supporting unit test | AnswerVideoTransitions: table |
| 5 | ST-CNT04-001-BE-02 | TC-CNT04-001-S01 | AnswerVideoRepository: listPage, countByState, findForTenant, insert, update, setState, findPublished, existsFor |
| 6 | ST-CNT04-001-BE-03 | TC-CNT04-001-J01, TC-CNT04-001-J02, TC-CNT04-001-J03, TC-CNT04-001-S01 | AnswerVideoQuery: list, tiles |
| 7 | ST-CNT04-001-BE-07 | TC-CNT04-001-S03, TC-CNT04-001-S04 | ListVideosQueryDto: (limit, cursor, search, sort, category, language, status) |
| 8 | ST-CNT04-001-BE-08 | TC-CNT04-001-S02 | AnswerVideoTransformer: toListItem, toTiles |
| 9 | ST-CNT04-001-BE-06 | TC-CNT04-001-P01, TC-CNT04-001-P02, TC-CNT04-001-P03, TC-CNT04-001-S01, TC-CNT04-001-C25 | AnswerVideoController: list |

## 5. The sub-tasks

### ST-CNT04-001-BE-01 AnswerVideoModel

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/models/answer-video.model.ts` (new). Test file: `backend/libs/content/src/models/answer-video.model.spec.ts`. |
| Classes and methods | AnswerVideoModel: tableName, relationMappings |
| What to do | `tableName`: Describe the record of this class; extend BaseModel so that every read goes through forTenant.<br>`relationMappings`: Describe the record of this class; extend BaseModel so that every read goes through forTenant. |
| Depends on | BaseModel (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) |
| Test first | Cases TC-CNT04-001-S01. Unit test: the record keeps its columns and every read is tenant-scoped. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/libs/content/src/models/answer-video.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT04-001-S01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT04-001-BE-02 AnswerVideoRepository

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/content/src/repositories/answer-video/{contract,database,index}.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/content/src/repositories/answer-video/{contract,database,index}.spec.ts`. |
| Classes and methods | AnswerVideoRepository: listPage, countByState, findForTenant, insert, update, setState, findPublished, existsFor |
| What to do | **Call BaseModel.forTenant, TenancyProbe.crossTenantRead** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) for control A01; do not rebuild it.<br>`listPage`:<br>1. Query table answer_video through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, approved_answer_id, language (en, hi), title, category, state (draft, inReview, published, retired, removed), file_id, small_file_id, length_seconds, format, checksum, small_checksum, preparation (waiting, preparing, done, failed), created_at<br>`countByState`:<br>1. Query table answer_video through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, approved_answer_id, language (en, hi), title, category, state (draft, inReview, published, retired, removed), file_id, small_file_id, length_seconds, format, checksum, small_checksum, preparation (waiting, preparing, done, failed), created_at<br>`findForTenant`:<br>1. Read table answer_video by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, approved_answer_id, language (en, hi), title, category, state (draft, inReview, published, retired, removed), file_id, small_file_id, length_seconds, format, checksum, small_checksum, preparation (waiting, preparing, done, failed), created_at<br>`insert`:<br>1. Insert the row(s) for table answer_video; tenant_id comes from TenantContext, never from the caller; return the stored row.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, approved_answer_id, language (en, hi), title, category, state (draft, inReview, published, retired, removed), file_id, small_file_id, length_seconds, format, checksum, small_checksum, preparation (waiting, preparing, done, failed), created_at<br>`update`:<br>1. Query table answer_video through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, approved_answer_id, language (en, hi), title, category, state (draft, inReview, published, retired, removed), file_id, small_file_id, length_seconds, format, checksum, small_checksum, preparation (waiting, preparing, done, failed), created_at<br>`setState`:<br>1. Change table answer_video with one conditional update (the WHERE clause holds the expected state), so that two callers at the same moment cannot both win; say how many rows changed.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, approved_answer_id, language (en, hi), title, category, state (draft, inReview, published, retired, removed), file_id, small_file_id, length_seconds, format, checksum, small_checksum, preparation (waiting, preparing, done, failed), created_at<br>`findPublished`:<br>1. Read table answer_video by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, approved_answer_id, language (en, hi), title, category, state (draft, inReview, published, retired, removed), file_id, small_file_id, length_seconds, format, checksum, small_checksum, preparation (waiting, preparing, done, failed), created_at<br>`existsFor`:<br>1. Query table answer_video through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, approved_answer_id, language (en, hi), title, category, state (draft, inReview, published, retired, removed), file_id, small_file_id, length_seconds, format, checksum, small_checksum, preparation (waiting, preparing, done, failed), created_at |
| Depends on | BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09) |
| Test first | Cases TC-CNT04-001-S01. Integration test on the test database: each method with two tenants; the other tenant's rows never appear. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/libs/content/src/repositories/answer-video/{contract,database,index}.ts` |
| OWASP | A01 · AC-SEC-CNT04-48-01 · A user of tenant A cannot list, preview or change a video of tenant B by id |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT04-001-S01). The security test TC-CNT04-001-S01 of AC-SEC-CNT04-48-01 passes, and `@owasp A01 AC-SEC-CNT04-48-01` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT04-001-BE-03 AnswerVideoQuery

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/content/src/services/answer-video-query.service.ts` (new). Test file: `backend/libs/content/src/services/answer-video-query.service.spec.ts`. |
| Classes and methods | AnswerVideoQuery: list, tiles |
| What to do | `list`:<br>1. SearchTerm.toLikePattern (plain text).<br>2. AnswerVideoRepository.countByState gives the cards for the tenant.<br>3. AnswerVideoRepository.listPage with bound values and the tenant condition joins the answer code and topic.<br>4. ShownFirstService.read gives the shown-first list for the same page.<br>5. Return the answer.<br>`tiles`: AnswerVideoRepository.countByState with the tenant condition; return the cards. |
| Depends on | SearchTerm.toLikePattern (LLD-EPIC-PLT-01, ST-PLT01-002-BE-05); AnswerVideoRepository.countByState (ST-CNT04-001-BE-02); ShownFirstService.read (ST-CNT04-004-BE-03) |
| Test first | Cases TC-CNT04-001-J01, TC-CNT04-001-J02, TC-CNT04-001-J03, TC-CNT04-001-S01. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/libs/content/src/services/answer-video-query.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT04-001-J01, TC-CNT04-001-J02, TC-CNT04-001-J03, TC-CNT04-001-S01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT04-001-BE-04 AnswerVideoListPolicy

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/content/src/policies/answer-video-list.policy.ts` (new). Test file: `backend/libs/content/src/policies/answer-video-list.policy.spec.ts`. |
| Classes and methods | AnswerVideoListPolicy: assertSort, assertFilter, assertPage |
| What to do | **Call SortFilterWhitelist.assertSort, SearchTerm.toLikePattern** (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02) for control A03; do not rebuild it.<br>**Call RequestLimitsPolicy.assertWithin, RateLimitGuard.canActivate** (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03) for control A04; do not rebuild it.<br>`assertSort`: SortFilterWhitelist checks sort (title, language, length, state) and filters (category, language, status) (list of allowed names); RequestLimitsPolicy.assertWithin refuses a page size over 100 (limit); RateLimitGuard on the route.<br>`assertFilter`: SortFilterWhitelist.assertFilter for category, language and status; refuse an unknown value.<br>`assertPage`: SortFilterWhitelist checks sort (title, language, length, state) and filters (category, language, status) (list of allowed names); RequestLimitsPolicy.assertWithin refuses a page size over 100 (limit); RateLimitGuard on the route. |
| Depends on | SortFilterWhitelist.assertSort (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02); RequestLimitsPolicy.assertWithin (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03); RateLimitGuard (LLD-EPIC-PLT-01, ST-PLT01-007-BE-02) |
| Test first | Cases TC-CNT04-001-S03, TC-CNT04-001-S04. Unit test: each rule at its limit, one below and one above. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/libs/content/src/policies/answer-video-list.policy.ts` |
| OWASP | A03, A04 · AC-SEC-CNT04-48-06; AC-SEC-CNT04-48-10 · A sort or filter name not on the allowed list is refused; A request beyond the file size, page size or rate is refused or limited with the standard error |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT04-001-S03, TC-CNT04-001-S04). The security test TC-CNT04-001-S03 of AC-SEC-CNT04-48-06 passes, and `@owasp A03 AC-SEC-CNT04-48-06` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CNT04-001-S04 of AC-SEC-CNT04-48-10 passes, and `@owasp A04 AC-SEC-CNT04-48-10` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT04-001-BE-05 AnswerVideoTransitions

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/content/src/policies/answer-video-transitions.policy.ts` (new). Test file: `backend/libs/content/src/policies/answer-video-transitions.policy.spec.ts`. |
| Classes and methods | AnswerVideoTransitions: table |
| What to do | **Call StatusTransitionPolicy.assertAllowed** (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01) for control A04; do not rebuild it.<br>`table`: Draft to InReview, InReview to Draft, InReview or Draft to Published, Published to Retired, Retired to Draft, Draft or Retired to Removed; Removed is final. |
| Depends on | none (can start at once) |
| Test first | Unit test: each rule at its limit, one below and one above. No case id of its own: it carries US-CNT04-001. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/libs/content/src/policies/answer-video-transitions.policy.ts` |
| OWASP | A04 · AC-SEC-CNT04-48-07 · A video status change that is not allowed (retired to published without review) is refused and the state stays |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT04-001-BE-06 AnswerVideoController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/admin-api/src/controllers/content/answer-video.controller.ts` (new). Test file: `backend/apps/admin-api/src/controllers/content/answer-video.controller.spec.ts`. |
| Classes and methods | AnswerVideoController: list |
| What to do | `list`:<br>1. RouteGuard.canActivate refuses roles other than Content Owner and Tenant Administrator and logs (role check).<br>2. AnswerVideoListPolicy checks the query.<br>3. AnswerVideoQuery.list.<br>4. Answer with AnswerVideoTransformer.toListItem.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); AnswerVideoListPolicy.assertPage (ST-CNT04-001-BE-04); AnswerVideoQuery.list (ST-CNT04-001-BE-03); ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04); AnswerVideoTransformer.toListItem (ST-CNT04-001-BE-08); ListVideosQueryDto (ST-CNT04-001-BE-07) |
| Test first | Cases TC-CNT04-001-C25, TC-CNT04-001-P01, TC-CNT04-001-P02, TC-CNT04-001-P03, TC-CNT04-001-S01. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/apps/admin-api/src/controllers/content/answer-video.controller.ts` |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT04-001-C25, TC-CNT04-001-P01, TC-CNT04-001-P02, TC-CNT04-001-P03, TC-CNT04-001-S01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT04-001-BE-07 ListVideosQueryDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/dtos/content/list-videos-query.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/content/list-videos-query.dto.spec.ts`. |
| Classes and methods | ListVideosQueryDto: (limit, cursor, search, sort, category, language, status) |
| What to do | 1. LLD says: (limit, cursor, search, sort, category, language, status)<br>2. The fields of API-CNT-25 (name, type, required, rule):<br>3. field limit (query) : integer 1 to 100 : required no : Page size; default 20 (50 on the question list), maximum 100<br>4. field cursor (query) : string : required no : From the previous page<br>5. field search (query) : string up to 100 : required no : Plain text; quotes and script are treated as text<br>6. field category (query) : faq / awareness / education / assessment : required no : Frequently asked questions, awareness, education, assessment<br>7. field topic (query) : string from the tenant's list : required no : The topic of the linked answer<br>8. field language (query) : en / hi : required no : One language<br>9. field status (query) : draft / inReview / published / retired : required no : One state<br>10. field linked (query) : none : required no : Only videos with no linked answer<br>11. field sort (query) : title / category / language / length / status / updatedAt : required no : Only names on the allow-list<br>12. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Cases TC-CNT04-001-S03, TC-CNT04-001-S04. Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/apps/admin-api/src/dtos/content/list-videos-query.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT04-001-S03, TC-CNT04-001-S04). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT04-001-BE-08 AnswerVideoTransformer

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/admin-api/src/transformer/answer-video.transformer.ts` (new). Test file: `backend/apps/admin-api/src/transformer/answer-video.transformer.spec.ts`. |
| Classes and methods | AnswerVideoTransformer: toListItem, toTiles |
| What to do | **Call ResponseMapper.map, OutputEncoder.render** (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) for control A03; do not rebuild it.<br>`toListItem`:<br>1. Return only what the contract answers: 200 {data:{cards:{videos, published, shownFirst, faqNotLinked}, videos:[{videoId, title, answerId, answerCode, category, topic, language, lengthSeconds, status}], shownFirst:[{position, videoId, question}]}, meta:{nextCursor}}<br>2. Leave out every secret and every personal field (ResponseMapper rules); no stored value is copied as it is.<br>`toTiles`:<br>1. Return only what the contract answers: 200 {data:{cards:{videos, published, shownFirst, faqNotLinked}, videos:[{videoId, title, answerId, answerCode, category, topic, language, lengthSeconds, status}], shownFirst:[{position, videoId, question}]}, meta:{nextCursor}}<br>2. Leave out every secret and every personal field (ResponseMapper rules); no stored value is copied as it is. |
| Depends on | ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) |
| Test first | Cases TC-CNT04-001-S02. Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/apps/admin-api/src/transformer/answer-video.transformer.ts` |
| OWASP | A03 · AC-SEC-CNT04-48-05 · A title or search text with markup or script is shown as plain text |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT04-001-S02). The security test TC-CNT04-001-S02 of AC-SEC-CNT04-48-05 passes, and `@owasp A03 AC-SEC-CNT04-48-05` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT04-001-BE-09 CreateAnswerVideoMigration

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/migrations/YYYYMMDDHHmm_create_answer_video.ts` (new). |
| Classes and methods | CreateAnswerVideoMigration: up, down |
| What to do | `up`: Create table answer_video_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>`down`: Drop answer_video_model in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Cases TC-CNT04-001-S01. Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_answer_video.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT04-001-S01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CNT04-001-BE-01 | AC-US-CNT04-001-04 | TC-CNT04-001-S01 | `backend/libs/content/src/models/answer-video.model.ts` | section 6, slice 1 |
| ST-CNT04-001-BE-02 | AC-US-CNT04-001-04 | TC-CNT04-001-S01 | `backend/libs/content/src/repositories/answer-video/{contract,database,index}.ts` | section 6, slice 1 |
| ST-CNT04-001-BE-03 | AC-US-CNT04-001-01, AC-US-CNT04-001-02, AC-US-CNT04-001-03, AC-US-CNT04-001-04 | TC-CNT04-001-J01, TC-CNT04-001-J02, TC-CNT04-001-J03, TC-CNT04-001-S01 | `backend/libs/content/src/services/answer-video-query.service.ts` | section 6, slice 1 |
| ST-CNT04-001-BE-04 | AC-US-CNT04-001-06, AC-US-CNT04-001-07 | TC-CNT04-001-S03, TC-CNT04-001-S04 | `backend/libs/content/src/policies/answer-video-list.policy.ts` | section 6, slice 1 |
| ST-CNT04-001-BE-05 | - | - | `backend/libs/content/src/policies/answer-video-transitions.policy.ts` | section 6, slice 1 |
| ST-CNT04-001-BE-06 | AC-US-CNT04-001-01, AC-US-CNT04-001-02, AC-US-CNT04-001-03, AC-US-CNT04-001-04 | TC-CNT04-001-P01, TC-CNT04-001-P02, TC-CNT04-001-P03, TC-CNT04-001-S01, TC-CNT04-001-C25 | `backend/apps/admin-api/src/controllers/content/answer-video.controller.ts` | section 6, slice 1 |
| ST-CNT04-001-BE-07 | AC-US-CNT04-001-06, AC-US-CNT04-001-07 | TC-CNT04-001-S03, TC-CNT04-001-S04 | `backend/apps/admin-api/src/dtos/content/list-videos-query.dto.ts` | section 6, slice 1 |
| ST-CNT04-001-BE-08 | AC-US-CNT04-001-05 | TC-CNT04-001-S02 | `backend/apps/admin-api/src/transformer/answer-video.transformer.ts` | section 6, slice 1 |
| ST-CNT04-001-BE-09 | AC-US-CNT04-001-04 | TC-CNT04-001-S01 | `backend/migrations/YYYYMMDDHHmm_create_answer_video.ts` | section 6, slice 1 |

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
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CNT-04-answer-videos-v0.1.md, the story and the pseudo-code. |
