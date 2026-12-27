# Sub-tasks · US-CNT01-001 Platform keeps the stages of a tenant (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CNT01-001** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CNT01-001 Platform keeps the stages of a tenant (phase 1) |
| Epic | EPIC-CNT-01 (Stages and lessons content) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-CNT-01-lessons-content-v0.1.md, slice 1; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 12 |
| Acceptance criteria | 8 (4 security) |
| Contracts | API-CNT-01, API-CNT-02, API-CNT-03, API-CNT-04 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CNT01-001-01 | AC-CNT01-27-01 | Given a Content Owner of the tenant, when the stage list is requested (API-CNT-01), then the answer holds every stage of the tenant in order, each with its lessons in the order customers see them, and each lesson with its status Draft, In review or Published. | TC-CNT01-001-J01 | TC-CNT01-001-P01 | ST-CNT01-001-BE-03, ST-CNT01-001-BE-08 |
| AC-US-CNT01-001-02 | AC-CNT01-27-03 | Given a Content Owner adds a stage with a name (API-CNT-02), when the name is valid, then the stage is added at the end of the tenant's list and the list shows it; no fixed number of stages applies. | TC-CNT01-001-J02 | TC-CNT01-001-P02 | ST-CNT01-001-BE-03, ST-CNT01-001-BE-08 |
| AC-US-CNT01-001-03 | AC-CNT01-27-04 | Given a stage, when the Content Owner renames it or moves it up or down (API-CNT-03), then the new name or order is stored and the customer app shows the new order; the stage keeps its lessons. | TC-CNT01-001-J03 | TC-CNT01-001-P03 | ST-CNT01-001-BE-03, ST-CNT01-001-BE-08 |
| AC-US-CNT01-001-04 | AC-CNT01-27-05 | Given a stage that still has lessons, when its deletion is requested (API-CNT-04), then the request is refused with the standard error and the stage and its lessons stay; given a stage with no lessons, the request removes it. | TC-CNT01-001-J04 | TC-CNT01-001-P04 | ST-CNT01-001-BE-03, ST-CNT01-001-BE-08 |
| AC-US-CNT01-001-05 | AC-SEC-CNT01-27-01 | Given a caller whose role is not Content Owner or Tenant Administrator (for example a Customer or a role of another area), when they call any stage or lesson operation (API-CNT-01 to API-CNT-11), then the call is refused with the standard error and a security-log entry is written, even if the button is hidden. | TC-CNT01-001-S01 (security) | - | ST-CNT01-001-BE-08 |
| AC-US-CNT01-001-06 | AC-SEC-CNT01-27-02 | Given a Content Owner of tenant A, when they send the id of a stage or lesson of tenant B to any operation, then nothing of tenant B is returned or changed and the answer is the same as for an id that does not exist. | TC-CNT01-001-S02 (security) | - | ST-CNT01-001-BE-01, ST-CNT01-001-BE-02, ST-CNT01-001-BE-12 |
| AC-US-CNT01-001-07 | AC-SEC-CNT01-27-05 | Given a stage name or a search word with quote marks or script, when it is sent, then it is stored and searched as plain text, and shown on CNT-27 as text that does not run. | TC-CNT01-001-S03 (security) | - | ST-CNT01-001-BE-03, ST-CNT01-001-BE-09, ST-CNT01-001-BE-10 |
| AC-US-CNT01-001-08 | AC-SEC-CNT01-27-07 | Given a stage added, renamed, moved or deleted, or a lesson created, changed, ordered, published, unpublished or deleted, when it happens, then an audit entry with who, what, when and the tenant is written and cannot be changed afterwards. | TC-CNT01-001-S04 (security) | - | ST-CNT01-001-BE-03 |

| Contract | Contract check | Card |
|---|---|---|
| API-CNT-01 | TC-CNT01-001-C01 | ST-CNT01-001-BE-08 |
| API-CNT-02 | TC-CNT01-001-C02 | ST-CNT01-001-BE-08 |
| API-CNT-03 | TC-CNT01-001-C03 | ST-CNT01-001-BE-08 |
| API-CNT-04 | TC-CNT01-001-C04 | ST-CNT01-001-BE-08 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AuditWriter | ST-PLT01-012-BE-01 | ST-CNT01-001-BE-03 |
| BaseModel | ST-PLT01-001-BE-10 | ST-CNT01-001-BE-01, ST-CNT01-001-BE-02, ST-CNT01-001-BE-03 |
| IdempotencyInterceptor | ST-PLT01-005-BE-03 | ST-CNT01-001-BE-03 |
| RequirePermission | ST-PLT01-001-BE-06 | ST-CNT01-001-BE-08 |
| ResponseMapper | ST-PLT01-011-BE-04 | ST-CNT01-001-BE-08, ST-CNT01-001-BE-11 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-CNT01-001-BE-08 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-CNT01-001-BE-03, ST-CNT01-001-BE-09, ST-CNT01-001-BE-10 |
| TenantContext | ST-PLT01-001-BE-09 | ST-CNT01-001-BE-02, ST-CNT01-001-BE-04 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-CNT01-001-BE-12 |
| TransactionHelper | ST-PLT01-006-BE-01 | ST-CNT01-001-BE-03 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| LessonRepository | ST-CNT01-002-BE-04 | ST-CNT01-001-BE-03, ST-CNT01-001-BE-04 |

## 4. Work order (test first)

Start with card ST-CNT01-001-BE-08: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CNT01-001-BE-08 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CNT01-001-BE-12 | TC-CNT01-001-S02 | CreateStageMigration: up, down |
| 2 | ST-CNT01-001-BE-01 | TC-CNT01-001-S02 | StageModel: tableName, relationMappings |
| 3 | ST-CNT01-001-BE-06 | supporting unit test | StageNotEmptyException: (409) |
| 4 | ST-CNT01-001-BE-07 | supporting unit test | ContentNotFoundException: (404) |
| 5 | ST-CNT01-001-BE-02 | TC-CNT01-001-S02 | StageRepository: listForTenant, findForTenant, insert, rename, swapPositions, countLessons, remove |
| 6 | ST-CNT01-001-BE-03 | TC-CNT01-001-J01, TC-CNT01-001-J02, TC-CNT01-001-J03, TC-CNT01-001-J04, TC-CNT01-001-S03, TC-CNT01-001-S04 | StageService: list, find, create, rename, move, remove |
| 7 | ST-CNT01-001-BE-04 | supporting unit test | StageReader: listForTenant, find |
| 8 | ST-CNT01-001-BE-05 | supporting unit test | StageOrderService: swapWithNeighbour, renumber |
| 9 | ST-CNT01-001-BE-09 | TC-CNT01-001-S03 | CreateStageDto: (name 2 to 40) |
| 10 | ST-CNT01-001-BE-10 | TC-CNT01-001-S03 | UpdateStageDto: (name or move, not both) |
| 11 | ST-CNT01-001-BE-11 | supporting unit test | StageTransformer: toTree, toItem |
| 12 | ST-CNT01-001-BE-08 | TC-CNT01-001-P01, TC-CNT01-001-P02, TC-CNT01-001-P03, TC-CNT01-001-P04, TC-CNT01-001-S01, TC-CNT01-001-C01, TC-CNT01-001-C02, TC-CNT01-001-C03, TC-CNT01-001-C04 | StageController: list, create, update, remove |

## 5. The sub-tasks

### ST-CNT01-001-BE-01 StageModel

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/models/stage.model.ts` (new). Test file: `backend/libs/content/src/models/stage.model.spec.ts`. |
| Classes and methods | StageModel: tableName, relationMappings |
| What to do | `tableName`: Describe the record of this class; extend BaseModel so that every read goes through forTenant.<br>`relationMappings`: Describe the record of this class; extend BaseModel so that every read goes through forTenant. |
| Depends on | BaseModel (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) |
| Test first | Cases TC-CNT01-001-S02. Unit test: the record keeps its columns and every read is tenant-scoped. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/models/stage.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT01-001-S02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-001-BE-02 StageRepository

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/content/src/repositories/stage/{contract,database,index}.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/content/src/repositories/stage/{contract,database,index}.spec.ts`. |
| Classes and methods | StageRepository: listForTenant, findForTenant, insert, rename, swapPositions, countLessons, remove |
| What to do | **Call BaseModel.forTenant, TenancyProbe.crossTenantRead** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) for control A01; do not rebuild it.<br>`listForTenant`:<br>1. Query table stage through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, name, position, created_at, updated_at<br>`findForTenant`:<br>1. Read table stage by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, name, position, created_at, updated_at<br>`insert`:<br>1. Insert the row(s) for table stage; tenant_id comes from TenantContext, never from the caller; return the stored row.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, name, position, created_at, updated_at<br>`rename`:<br>1. Query table stage through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, name, position, created_at, updated_at<br>`swapPositions`:<br>1. Query table stage through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, name, position, created_at, updated_at<br>`countLessons`:<br>1. Query table stage through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, name, position, created_at, updated_at<br>`remove`:<br>1. Query table stage through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, name, position, created_at, updated_at |
| Depends on | BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09) |
| Test first | Cases TC-CNT01-001-S02. Integration test on the test database: each method with two tenants; the other tenant's rows never appear. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/repositories/stage/{contract,database,index}.ts` |
| OWASP | A01 · AC-SEC-CNT01-27-02 · A stage or lesson id of another tenant returns and changes nothing (tenant filter plus row-level security) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT01-001-S02). The security test TC-CNT01-001-S02 of AC-SEC-CNT01-27-02 passes, and `@owasp A01 AC-SEC-CNT01-27-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-001-BE-03 StageService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/content/src/services/stage.service.ts` (new). Test file: `backend/libs/content/src/services/stage.service.spec.ts`. |
| Classes and methods | StageService: list, find, create, rename, move, remove |
| What to do | **Call StrictValidationPipe.transform, SearchTerm.toLikePattern, OutputEncoder.render** (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) for control A03; do not rebuild it.<br>**Call AuditWriter.record** (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01) for control A09; do not rebuild it.<br>`list`: Read the stages of the tenant in order and the lessons of those stages with LessonRepository.treeRows; return the tree.<br>`find`: StageRepository.findForTenant; another tenant's id throws ContentNotFoundException.<br>`create`: In TransactionHelper.run add the stage at the end of the tenant's list with StageRepository.insert and write the audit entry; a repeat with the same Idempotency-Key returns the first result.<br>`rename`: Find the stage of the tenant; in one transaction StageRepository.rename (2 to 40 plain characters) and the audit entry.<br>`move`:<br>1. Read the stage and its neighbour.<br>2. StageOrderService.swapWithNeighbour swaps the two positions; renumber closes gaps.<br>3. One transaction with the audit entry.<br>`remove`:<br>1. StageRepository.countLessons; when above zero throw StageNotEmptyException (409, the stage and its lessons stay).<br>2. Remove and audit in one transaction. A stage of another tenant gives ContentNotFoundException. |
| Depends on | StageRepository.listForTenant (ST-CNT01-001-BE-02); LessonRepository.treeRows (ST-CNT01-002-BE-04); BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); StrictValidationPipe.transform (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); StageOrderService.swapWithNeighbour (ST-CNT01-001-BE-05); StageNotEmptyException (ST-CNT01-001-BE-06); ContentNotFoundException (ST-CNT01-001-BE-07) |
| Test first | Cases TC-CNT01-001-J01, TC-CNT01-001-J02, TC-CNT01-001-J03, TC-CNT01-001-J04, TC-CNT01-001-S03, TC-CNT01-001-S04. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/services/stage.service.ts` |
| OWASP | A03, A09 · AC-SEC-CNT01-27-05; AC-SEC-CNT01-27-07 · Stage name and search words are stored and searched as plain text and shown as text; Every stage and lesson change writes an audit entry (who, what, when, tenant) |
| Rollback test | Make the second write fail and show that the first is undone (one transaction); a supporting test that carries US-CNT01-001. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT01-001-J01, TC-CNT01-001-J02, TC-CNT01-001-J03, TC-CNT01-001-J04, TC-CNT01-001-S03, TC-CNT01-001-S04). The security test TC-CNT01-001-S03 of AC-SEC-CNT01-27-05 passes, and `@owasp A03 AC-SEC-CNT01-27-05` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CNT01-001-S04 of AC-SEC-CNT01-27-07 passes, and `@owasp A09 AC-SEC-CNT01-27-07` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-001-BE-04 StageReader

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/content/src/services/stage-reader.service.ts` (new). Test file: `backend/libs/content/src/services/stage-reader.service.spec.ts`. |
| Classes and methods | StageReader: listForTenant, find |
| What to do | `listForTenant`:<br>1. Read the stages of the tenant in order; for each add the published lessons with LessonRepository.treeRows (published only); a stage with no published lesson has an empty list.<br>2. The tenant comes from TenantContext.requireTenant, never from a parameter.<br>`find`: Read one stage of the tenant; another tenant's id throws ContentNotFoundException. |
| Depends on | StageRepository.listForTenant (ST-CNT01-001-BE-02); LessonRepository.treeRows (ST-CNT01-002-BE-04); TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); ContentNotFoundException (ST-CNT01-001-BE-07) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CNT01-001. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/services/stage-reader.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-001-BE-05 StageOrderService

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/content/src/services/stage-order.service.ts` (new). Test file: `backend/libs/content/src/services/stage-order.service.spec.ts`. |
| Classes and methods | StageOrderService: swapWithNeighbour, renumber |
| What to do | `swapWithNeighbour`:<br>1. Read the stage and its neighbour; swap the two positions with StageRepository.swapPositions inside the caller's transaction.<br>2. At the first or last position the move is refused with the standard 422.<br>`renumber`: Write positions 1 to n in the current order after a remove. |
| Depends on | StageRepository.swapPositions (ST-CNT01-001-BE-02) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CNT01-001. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/services/stage-order.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-001-BE-06 StageNotEmptyException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/errors/stage-not-empty.exception.ts` (new). Test file: `backend/libs/content/src/errors/stage-not-empty.exception.spec.ts`. |
| Classes and methods | StageNotEmptyException: (409) |
| What to do | 1. LLD says: (409)<br>2. Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CNT01-001. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/errors/stage-not-empty.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-001-BE-07 ContentNotFoundException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/errors/content-not-found.exception.ts` (new). Test file: `backend/libs/content/src/errors/content-not-found.exception.spec.ts`. |
| Classes and methods | ContentNotFoundException: (404) |
| What to do | 1. LLD says: (404)<br>2. Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CNT01-001. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/errors/content-not-found.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-001-BE-08 StageController

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/controllers/content/stage.controller.ts` (new). Test file: `backend/apps/admin-api/src/controllers/content/stage.controller.spec.ts`. |
| Classes and methods | StageController: list, create, update, remove |
| What to do | **Call RouteGuard.canActivate with RequirePermission.forRoute** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01) for control A01; do not rebuild it.<br>`list`:<br>1. Route carries RequirePermission.forRoute('content.manage'); RouteGuard.canActivate refuses any other role and writes the refusal entry (role check); TenantOpenGuard (global, LLD-EPIC-PLT-02) has already refused a suspended tenant.<br>2. Call StageService.list.<br>3. Answer with StageTransformer.toTree through ResponseMapper.map.<br>`create`:<br>1. Route: GET /api/admin/v1/content/stages (contract API-CNT-01).<br>2. Refusals the contract names: 400 BAD_REQUEST; 401 UNAUTHORIZED; 403 FORBIDDEN; 429 RATE_LIMITED.<br>3. Call the service of the story; do no work here.<br>`update`:<br>1. Route: GET /api/admin/v1/content/stages (contract API-CNT-01).<br>2. Refusals the contract names: 400 BAD_REQUEST; 401 UNAUTHORIZED; 403 FORBIDDEN; 429 RATE_LIMITED.<br>3. Call the service of the story; do no work here.<br>`remove`:<br>1. Route: GET /api/admin/v1/content/stages (contract API-CNT-01).<br>2. Refusals the contract names: 400 BAD_REQUEST; 401 UNAUTHORIZED; 403 FORBIDDEN; 429 RATE_LIMITED.<br>3. Call the service of the story; do no work here.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); RequirePermission.forRoute (LLD-EPIC-PLT-01, ST-PLT01-001-BE-06); ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04); StageService.list (ST-CNT01-001-BE-03); StageTransformer.toTree (ST-CNT01-001-BE-11); CreateStageDto (ST-CNT01-001-BE-09); UpdateStageDto (ST-CNT01-001-BE-10) |
| Test first | Cases TC-CNT01-001-C01, TC-CNT01-001-C02, TC-CNT01-001-C03, TC-CNT01-001-C04, TC-CNT01-001-P01, TC-CNT01-001-P02, TC-CNT01-001-P03, TC-CNT01-001-P04, TC-CNT01-001-S01. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/apps/admin-api/src/controllers/content/stage.controller.ts` |
| OWASP | A01 · AC-SEC-CNT01-27-01 · Callers who are not Content Owner or Tenant Administrator are refused on every stage and lesson operation; refusal logged |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT01-001-C01, TC-CNT01-001-C02, TC-CNT01-001-C03, TC-CNT01-001-C04, TC-CNT01-001-P01, TC-CNT01-001-P02, TC-CNT01-001-P03, TC-CNT01-001-P04, TC-CNT01-001-S01). The security test TC-CNT01-001-S01 of AC-SEC-CNT01-27-01 passes, and `@owasp A01 AC-SEC-CNT01-27-01` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-001-BE-09 CreateStageDto

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/admin-api/src/dtos/content/create-stage.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/content/create-stage.dto.spec.ts`. |
| Classes and methods | CreateStageDto: (name 2 to 40) |
| What to do | 1. LLD says: (name 2 to 40)<br>2. The fields of API-CNT-01 (name, type, required, rule):<br>3. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Cases TC-CNT01-001-S03. Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/apps/admin-api/src/dtos/content/create-stage.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT01-001-S03). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-001-BE-10 UpdateStageDto

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/admin-api/src/dtos/content/update-stage.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/content/update-stage.dto.spec.ts`. |
| Classes and methods | UpdateStageDto: (name or move, not both) |
| What to do | 1. LLD says: (name or move, not both)<br>2. The fields of API-CNT-01 (name, type, required, rule):<br>3. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Cases TC-CNT01-001-S03. Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/apps/admin-api/src/dtos/content/update-stage.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT01-001-S03). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-001-BE-11 StageTransformer

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/admin-api/src/transformer/stage.transformer.ts` (new). Test file: `backend/apps/admin-api/src/transformer/stage.transformer.spec.ts`. |
| Classes and methods | StageTransformer: toTree, toItem |
| What to do | `toTree`:<br>1. Return only what the contract answers: 200 {data:{stages:[{stageId, name, position, lessons:[{lessonId, title, languages:[en, hi], status, position}]}]}}; stages in order, lessons in the order customers see them<br>2. Leave out every secret and every personal field (ResponseMapper rules); no stored value is copied as it is.<br>`toItem`:<br>1. Return only what the contract answers: 200 {data:{stages:[{stageId, name, position, lessons:[{lessonId, title, languages:[en, hi], status, position}]}]}}; stages in order, lessons in the order customers see them<br>2. Leave out every secret and every personal field (ResponseMapper rules); no stored value is copied as it is. |
| Depends on | ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) |
| Test first | Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. No case id of its own: it carries US-CNT01-001. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/apps/admin-api/src/transformer/stage.transformer.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-001-BE-12 CreateStageMigration

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/migrations/YYYYMMDDHHmm_create_stage.ts` (new). |
| Classes and methods | CreateStageMigration: up, down |
| What to do | `up`: Create table stage_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>`down`: Drop stage_model in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Cases TC-CNT01-001-S02. Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_stage.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT01-001-S02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CNT01-001-BE-01 | AC-US-CNT01-001-06 | TC-CNT01-001-S02 | `backend/libs/content/src/models/stage.model.ts` | section 6, slice 1 |
| ST-CNT01-001-BE-02 | AC-US-CNT01-001-06 | TC-CNT01-001-S02 | `backend/libs/content/src/repositories/stage/{contract,database,index}.ts` | section 6, slice 1 |
| ST-CNT01-001-BE-03 | AC-US-CNT01-001-01, AC-US-CNT01-001-02, AC-US-CNT01-001-03, AC-US-CNT01-001-04, AC-US-CNT01-001-07, AC-US-CNT01-001-08 | TC-CNT01-001-J01, TC-CNT01-001-J02, TC-CNT01-001-J03, TC-CNT01-001-J04, TC-CNT01-001-S03, TC-CNT01-001-S04 | `backend/libs/content/src/services/stage.service.ts` | section 6, slice 1 |
| ST-CNT01-001-BE-04 | - | - | `backend/libs/content/src/services/stage-reader.service.ts` | section 6, slice 1 |
| ST-CNT01-001-BE-05 | - | - | `backend/libs/content/src/services/stage-order.service.ts` | section 6, slice 1 |
| ST-CNT01-001-BE-06 | - | - | `backend/libs/content/src/errors/stage-not-empty.exception.ts` | section 6, slice 1 |
| ST-CNT01-001-BE-07 | - | - | `backend/libs/content/src/errors/content-not-found.exception.ts` | section 6, slice 1 |
| ST-CNT01-001-BE-08 | AC-US-CNT01-001-01, AC-US-CNT01-001-02, AC-US-CNT01-001-03, AC-US-CNT01-001-04, AC-US-CNT01-001-05 | TC-CNT01-001-P01, TC-CNT01-001-P02, TC-CNT01-001-P03, TC-CNT01-001-P04, TC-CNT01-001-S01, TC-CNT01-001-C01, TC-CNT01-001-C02, TC-CNT01-001-C03, TC-CNT01-001-C04 | `backend/apps/admin-api/src/controllers/content/stage.controller.ts` | section 6, slice 1 |
| ST-CNT01-001-BE-09 | AC-US-CNT01-001-07 | TC-CNT01-001-S03 | `backend/apps/admin-api/src/dtos/content/create-stage.dto.ts` | section 6, slice 1 |
| ST-CNT01-001-BE-10 | AC-US-CNT01-001-07 | TC-CNT01-001-S03 | `backend/apps/admin-api/src/dtos/content/update-stage.dto.ts` | section 6, slice 1 |
| ST-CNT01-001-BE-11 | - | - | `backend/apps/admin-api/src/transformer/stage.transformer.ts` | section 6, slice 1 |
| ST-CNT01-001-BE-12 | AC-US-CNT01-001-06 | TC-CNT01-001-S02 | `backend/migrations/YYYYMMDDHHmm_create_stage.ts` | section 6, slice 1 |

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
| P-1 | Structure v0.6 lists the stage and lesson models in libs/learning (section 4.5); the stories and the version rule (T5) put them in libs/content | {blue}Keep them in libs/content; learning reads through StageReader.listForTenant and PublishedLessonSourceAdapter. Update the structure to v0.7{/blue} | open |
| P-7 | Ports defined in libs/learning, libs/assessment and libs/reports are said to be implemented 'by the content library'; rule B3 forbids content importing those libraries | {blue}Content gives read services (StageReader.listForTenant, LessonVersionStore.titlesFor, PublishedContentCounter.missingByLanguage); the adapter that implements each port sits in the library that defines it{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CNT-01-lessons-content-v0.1.md, the story and the pseudo-code. |
