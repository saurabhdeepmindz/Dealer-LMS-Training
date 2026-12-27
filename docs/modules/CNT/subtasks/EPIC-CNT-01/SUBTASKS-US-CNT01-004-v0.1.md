# Sub-tasks · US-CNT01-004 Platform publishes, unpublishes and deletes a lesson (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CNT01-004** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CNT01-004 Platform publishes, unpublishes and deletes a lesson (phase 1) |
| Epic | EPIC-CNT-01 (Stages and lessons content) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-CNT-01-lessons-content-v0.1.md, slice 4; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 7 |
| Acceptance criteria | 10 (5 security) |
| Contracts | API-CNT-09, API-CNT-10, API-CNT-11 |
| Items decided later (TBD) | TBD-CNT01-02 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CNT01-004-01 | AC-CNT01-27-09 | Given a lesson in Draft, when the Content Owner sends it for review, then its status becomes In review; given a lesson In review or Draft, when the Content Owner publishes it (API-CNT-10), then its status becomes Published and customers of that tenant see it on the next refresh. | TC-CNT01-004-J01 | TC-CNT01-004-P01 | ST-CNT01-004-BE-01, ST-CNT01-004-BE-06 |
| AC-US-CNT01-004-02 | AC-CNT01-27-10 | Given a Published lesson, when the Content Owner unpublishes it (API-CNT-11), then customers no longer see it, its status shows Draft, and every version is kept. | TC-CNT01-004-J02 | TC-CNT01-004-P02 | ST-CNT01-004-BE-01, ST-CNT01-004-BE-06 |
| AC-US-CNT01-004-03 | AC-CNT01-27-12 | Given a lesson, when it is deleted (API-CNT-09), then it no longer appears in the list or to customers, and its earlier versions are kept for the record (open point P-7). | TC-CNT01-004-J03 | TC-CNT01-004-P03 | ST-CNT01-004-BE-01, ST-CNT01-004-BE-06 |
| AC-US-CNT01-004-04 | AC-CNT01-28-06 | Given a lesson that is Published or is being published (API-CNT-08, API-CNT-10), when the Hindi text is empty, then the request is refused with a message that names the Hindi text field and the status is unchanged. | TC-CNT01-004-J04 | TC-CNT01-004-P04 | ST-CNT01-004-BE-01, ST-CNT01-004-BE-06 |
| AC-US-CNT01-004-05 | AC-CNT01-28-14 | Given a Published lesson with a newer saved version, when a customer opens the lesson, then the customer sees the version that was last published, not an unpublished edit. | TC-CNT01-004-J05 | TC-CNT01-004-P05 | ST-CNT01-004-BE-01, ST-CNT01-004-BE-06 |
| AC-US-CNT01-004-06 | AC-SEC-CNT01-27-03 | Given a lesson in a status, when a change that is not an allowed step is asked (for example publish of a deleted lesson, or publish of a lesson with no Hindi text), then it is refused and the status stays. | TC-CNT01-004-S01 (security) | - | ST-CNT01-004-BE-02 |
| AC-US-CNT01-004-07 | AC-SEC-CNT01-27-04 | Given a double click or a retry of publish, delete or add stage with the same idempotency key, when the second request arrives, then it has no second effect. | TC-CNT01-004-S02 (security) | - | ST-CNT01-004-BE-06 |
| AC-US-CNT01-004-08 | AC-SEC-CNT01-27-07 | Given a stage added, renamed, moved or deleted, or a lesson created, changed, ordered, published, unpublished or deleted, when it happens, then an audit entry with who, what, when and the tenant is written and cannot be changed afterwards. | TC-CNT01-004-S03 (security) | - |  |
| AC-US-CNT01-004-09 | AC-SEC-CNT01-28-06 | Given a status change to Published or Unpublished, when it is asked by a role that may not do it or as a step that is not allowed, then it is refused and the status stays. | TC-CNT01-004-S04 (security) | - | ST-CNT01-004-BE-03, ST-CNT01-004-BE-06, ST-CNT01-004-BE-07 |
| AC-US-CNT01-004-10 | AC-SEC-CNT01-28-08 | Given a lesson saved, published, unpublished or deleted, when it happens, then an audit entry with who, what, when, the tenant and the lesson id is written. | TC-CNT01-004-S05 (security) | - | ST-CNT01-004-BE-01 |

| Contract | Contract check | Card |
|---|---|---|
| API-CNT-09 | TC-CNT01-004-C09 | ST-CNT01-004-BE-06 |
| API-CNT-10 | TC-CNT01-004-C10 | ST-CNT01-004-BE-06 |
| API-CNT-11 | TC-CNT01-004-C11 | ST-CNT01-004-BE-06 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AccessDeniedException | ST-PLT01-001-BE-15 | ST-CNT01-004-BE-03 |
| AuditWriter | ST-PLT01-012-BE-01 | ST-CNT01-004-BE-01, ST-CNT01-004-BE-03 |
| IdempotencyInterceptor | ST-PLT01-005-BE-03 | ST-CNT01-004-BE-06 |
| PermissionResolver | ST-PLT01-001-BE-04 | ST-CNT01-004-BE-03 |
| RequirePermission | ST-PLT01-001-BE-06 | ST-CNT01-004-BE-06 |
| StatusTransitionPolicy | ST-PLT01-005-BE-01 | ST-CNT01-004-BE-01, ST-CNT01-004-BE-02 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-CNT01-004-BE-07 |
| TenantContext | ST-PLT01-001-BE-09 | ST-CNT01-004-BE-04 |
| TransactionHelper | ST-PLT01-006-BE-01 | ST-CNT01-004-BE-01 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| LessonRepository | ST-CNT01-002-BE-04 | ST-CNT01-004-BE-01, ST-CNT01-004-BE-04 |
| LessonVersionStore | ST-CNT01-003-BE-02 | ST-CNT01-004-BE-01, ST-CNT01-004-BE-04 |
| HindiRulePolicy | ST-CNT01-003-BE-05 | ST-CNT01-004-BE-01 |

## 4. Work order (test first)

Start with card ST-CNT01-004-BE-06: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CNT01-004-BE-06 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CNT01-004-BE-02 | TC-CNT01-004-S01 | LessonTransitions: table |
| 2 | ST-CNT01-004-BE-03 | TC-CNT01-004-S04 | PublishPolicy: assertMayPublish |
| 3 | ST-CNT01-004-BE-01 | TC-CNT01-004-J01, TC-CNT01-004-J02, TC-CNT01-004-J03, TC-CNT01-004-J04, TC-CNT01-004-J05, TC-CNT01-004-S05 | LessonPublishService: publish, unpublish, remove |
| 4 | ST-CNT01-004-BE-04 | supporting unit test | PublishedLessonReader: listPublished, openPublished |
| 5 | ST-CNT01-004-BE-05 | supporting unit test | PublishedLessonSourceAdapter: readPublished |
| 6 | ST-CNT01-004-BE-07 | TC-CNT01-004-S04 | PublishLessonDto: (baseVersion) |
| 7 | ST-CNT01-004-BE-06 | TC-CNT01-004-P01, TC-CNT01-004-P02, TC-CNT01-004-P03, TC-CNT01-004-P04, TC-CNT01-004-P05, TC-CNT01-004-S02, TC-CNT01-004-S04, TC-CNT01-004-C09, TC-CNT01-004-C10, TC-CNT01-004-C11 | LessonStatusController: publish, unpublish, remove |

## 5. The sub-tasks

### ST-CNT01-004-BE-01 LessonPublishService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/content/src/services/lesson-publish.service.ts` (new). Test file: `backend/libs/content/src/services/lesson-publish.service.spec.ts`. |
| Classes and methods | LessonPublishService: publish, unpublish, remove |
| What to do | `publish`:<br>1. Read the lesson (LessonRepository.findForTenant).<br>2. PublishPolicy.assertMayPublish (role may publish).<br>3. StatusTransitionPolicy.assertAllowed(LessonTransitions.table, from, to) (only allowed steps).<br>4. HindiRulePolicy.assertReadyToPublish (422 names the Hindi field).<br>5. In TransactionHelper.run: set status published, LessonVersionStore.markPublished, AuditWriter.record.<br>`unpublish`:<br>1. Same checks, step published to draft.<br>2. The published version stays in the history; customers no longer see the lesson at once.<br>3. Audit entry.<br>`remove`:<br>1. A published lesson is unpublished first, then retired, in one transaction (point P-5).<br>2. LessonRepository.retire sets status deleted; no version is removed.<br>3. Audit entry. Answer 204. |
| Depends on | PublishPolicy.assertMayPublish (ST-CNT01-004-BE-03); StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01); HindiRulePolicy.assertReadyToPublish (ST-CNT01-003-BE-05); LessonVersionStore.markPublished (ST-CNT01-003-BE-02); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); LessonRepository.retire (ST-CNT01-002-BE-04); LessonTransitions.table (ST-CNT01-004-BE-02) |
| Test first | Cases TC-CNT01-004-J01, TC-CNT01-004-J02, TC-CNT01-004-J03, TC-CNT01-004-J04, TC-CNT01-004-J05, TC-CNT01-004-S05. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/services/lesson-publish.service.ts` |
| Rollback test | Make the second write fail and show that the first is undone (one transaction); a supporting test that carries US-CNT01-004. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT01-004-J01, TC-CNT01-004-J02, TC-CNT01-004-J03, TC-CNT01-004-J04, TC-CNT01-004-J05, TC-CNT01-004-S05). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-004-BE-02 LessonTransitions

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/content/src/policies/lesson-transitions.policy.ts` (new). Test file: `backend/libs/content/src/policies/lesson-transitions.policy.spec.ts`. |
| Classes and methods | LessonTransitions: table |
| What to do | **Call StatusTransitionPolicy.assertAllowed** (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01) for control A04; do not rebuild it.<br>`table`:<br>1. Return the pairs from the status diagram: draft to inReview, inReview to draft, draft or inReview to published, published to draft, draft or inReview or published to deleted.<br>2. StatusTransitionPolicy.assertAllowed reads this table; deleted has no way out (AC-SEC-CNT01-27-03). |
| Depends on | StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01) |
| Test first | Cases TC-CNT01-004-S01. Unit test: each rule at its limit, one below and one above. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/policies/lesson-transitions.policy.ts` |
| OWASP | A04 · AC-SEC-CNT01-27-03 · Lesson status changes only by an allowed step (no publish of a deleted lesson, none without Hindi text) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT01-004-S01). The security test TC-CNT01-004-S01 of AC-SEC-CNT01-27-03 passes, and `@owasp A04 AC-SEC-CNT01-27-03` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-004-BE-03 PublishPolicy

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/content/src/policies/publish.policy.ts` (new). Test file: `backend/libs/content/src/policies/publish.policy.spec.ts`. |
| Classes and methods | PublishPolicy: assertMayPublish |
| What to do | **Call PermissionResolver.has, StatusTransitionPolicy.assertAllowed** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-04) for control A04; do not rebuild it.<br>`assertMayPublish`:<br>1. PermissionResolver.has(caller, 'content.publish') so the API gives the same answer as the screen (a hidden button does not protect).<br>2. On refusal AuditWriter.recordRefusal and AccessDeniedException; the status stays. |
| Depends on | PermissionResolver.has (LLD-EPIC-PLT-01, ST-PLT01-001-BE-04); AuditWriter.recordRefusal (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); AccessDeniedException (LLD-EPIC-PLT-01, ST-PLT01-001-BE-15) |
| Test first | Cases TC-CNT01-004-S04. Unit test: each rule at its limit, one below and one above. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/policies/publish.policy.ts` |
| OWASP | A04 · AC-SEC-CNT01-28-06 · Publish and unpublish are refused for a role that may not do it or for a step that is not allowed |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT01-004-S04). The security test TC-CNT01-004-S04 of AC-SEC-CNT01-28-06 passes, and `@owasp A04 AC-SEC-CNT01-28-06` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-004-BE-04 PublishedLessonReader

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/content/src/services/published-lesson-reader.service.ts` (new). Test file: `backend/libs/content/src/services/published-lesson-reader.service.spec.ts`. |
| Classes and methods | PublishedLessonReader: listPublished, openPublished |
| What to do | `listPublished`: Read the published lessons of the stage in customer order for the tenant of TenantContext; return id, title and picture reference, never a draft.<br>`openPublished`: Call LessonVersionStore.readPublished for the tenant of the customer session (TenantContext.requireTenant); a lesson that is draft, inReview or deleted is never returned. listPublished gives the published lessons of one stage in order. |
| Depends on | LessonVersionStore.readPublished (ST-CNT01-003-BE-02); LessonRepository.treeRows (ST-CNT01-002-BE-04); TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CNT01-004. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/services/published-lesson-reader.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-004-BE-05 PublishedLessonSourceAdapter

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/adapters/published-lesson-source.adapter.ts` (new). Test file: `backend/libs/content/src/adapters/published-lesson-source.adapter.spec.ts`. |
| Classes and methods | PublishedLessonSourceAdapter: readPublished |
| What to do | `readPublished`: Call PublishedLessonReader.openPublished and map the result to the shape of PublishedLessonSourcePort. |
| Depends on | PublishedLessonReader.openPublished (ST-CNT01-004-BE-04) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CNT01-004. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/adapters/published-lesson-source.adapter.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-004-BE-06 LessonStatusController

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/controllers/content/lesson-status.controller.ts` (new). Test file: `backend/apps/admin-api/src/controllers/content/lesson-status.controller.spec.ts`. |
| Classes and methods | LessonStatusController: publish, unpublish, remove |
| What to do | **Call IdempotencyInterceptor.intercept** (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03) for control A04; do not rebuild it.<br>`publish`:<br>1. Route carries RequirePermission('content.publish') (role check) and IdempotencyInterceptor (a repeat has no second effect).<br>2. Call LessonPublishService.publish.<br>`unpublish`:<br>1. Route: DELETE /api/admin/v1/content/lessons/{lessonId} (contract API-CNT-09).<br>2. Refusals the contract names: 400 BAD_REQUEST; 401 UNAUTHORIZED; 403 FORBIDDEN; 404 NOT_FOUND; 409 CONFLICT; 422 VALIDATION_FAILED; 429 RATE_LIMITED.<br>3. Call the service of the story; do no work here.<br>`remove`:<br>1. Route: DELETE /api/admin/v1/content/lessons/{lessonId} (contract API-CNT-09).<br>2. Refusals the contract names: 400 BAD_REQUEST; 401 UNAUTHORIZED; 403 FORBIDDEN; 404 NOT_FOUND; 409 CONFLICT; 422 VALIDATION_FAILED; 429 RATE_LIMITED.<br>3. Call the service of the story; do no work here.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RequirePermission.forRoute (LLD-EPIC-PLT-01, ST-PLT01-001-BE-06); IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); LessonPublishService.publish (ST-CNT01-004-BE-01); PublishLessonDto (ST-CNT01-004-BE-07) |
| Test first | Cases TC-CNT01-004-C09, TC-CNT01-004-C10, TC-CNT01-004-C11, TC-CNT01-004-P01, TC-CNT01-004-P02, TC-CNT01-004-P03, TC-CNT01-004-P04, TC-CNT01-004-P05, TC-CNT01-004-S02, TC-CNT01-004-S04. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/apps/admin-api/src/controllers/content/lesson-status.controller.ts` |
| OWASP | A04, A09 · AC-SEC-CNT01-27-04; AC-SEC-CNT01-27-07; AC-SEC-CNT01-28-08 · A repeated publish, delete or add stage has no second effect; Also proved here, built in another card: AC-SEC-CNT01-27-07 Every stage and lesson change writes an audit entry (who, what, when, tenant) (built in ST-CNT01-001-BE-03, Reuse AuditWriter.record (LLD-EPIC-PLT-01)); AC-SEC-CNT01-28-08 Save, publish, unpublish and delete of a lesson write an audit entry with the lesson id (built in ST-CNT01-003-BE-01, Reuse AuditWriter.record (LLD-EPIC-PLT-01)) |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT01-004-C09, TC-CNT01-004-C10, TC-CNT01-004-C11, TC-CNT01-004-P01, TC-CNT01-004-P02, TC-CNT01-004-P03, TC-CNT01-004-P04, TC-CNT01-004-P05, TC-CNT01-004-S02, TC-CNT01-004-S04). The security test TC-CNT01-004-S02 of AC-SEC-CNT01-27-04 passes, and `@owasp A04 AC-SEC-CNT01-27-04` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-004-BE-07 PublishLessonDto

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/admin-api/src/dtos/content/publish-lesson.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/content/publish-lesson.dto.spec.ts`. |
| Classes and methods | PublishLessonDto: (baseVersion) |
| What to do | 1. LLD says: (baseVersion)<br>2. The fields of API-CNT-09 (name, type, required, rule):<br>3. field lessonId (path) : string : required yes : A lesson of the tenant<br>4. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Cases TC-CNT01-004-S04. Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/apps/admin-api/src/dtos/content/publish-lesson.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT01-004-S04). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CNT01-004-BE-01 | AC-US-CNT01-004-01, AC-US-CNT01-004-02, AC-US-CNT01-004-03, AC-US-CNT01-004-04, AC-US-CNT01-004-05, AC-US-CNT01-004-10 | TC-CNT01-004-J01, TC-CNT01-004-J02, TC-CNT01-004-J03, TC-CNT01-004-J04, TC-CNT01-004-J05, TC-CNT01-004-S05 | `backend/libs/content/src/services/lesson-publish.service.ts` | section 6, slice 4 |
| ST-CNT01-004-BE-02 | AC-US-CNT01-004-06 | TC-CNT01-004-S01 | `backend/libs/content/src/policies/lesson-transitions.policy.ts` | section 6, slice 4 |
| ST-CNT01-004-BE-03 | AC-US-CNT01-004-09 | TC-CNT01-004-S04 | `backend/libs/content/src/policies/publish.policy.ts` | section 6, slice 4 |
| ST-CNT01-004-BE-04 | - | - | `backend/libs/content/src/services/published-lesson-reader.service.ts` | section 6, slice 4 |
| ST-CNT01-004-BE-05 | - | - | `backend/libs/content/src/adapters/published-lesson-source.adapter.ts` | section 6, slice 4 |
| ST-CNT01-004-BE-06 | AC-US-CNT01-004-01, AC-US-CNT01-004-02, AC-US-CNT01-004-03, AC-US-CNT01-004-04, AC-US-CNT01-004-05, AC-US-CNT01-004-07, AC-US-CNT01-004-09 | TC-CNT01-004-P01, TC-CNT01-004-P02, TC-CNT01-004-P03, TC-CNT01-004-P04, TC-CNT01-004-P05, TC-CNT01-004-S02, TC-CNT01-004-S04, TC-CNT01-004-C09, TC-CNT01-004-C10, TC-CNT01-004-C11 | `backend/apps/admin-api/src/controllers/content/lesson-status.controller.ts` | section 6, slice 4 |
| ST-CNT01-004-BE-07 | AC-US-CNT01-004-09 | TC-CNT01-004-S04 | `backend/apps/admin-api/src/dtos/content/publish-lesson.dto.ts` | section 6, slice 4 |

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
| TBD-CNT01-02 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CNT-01-lessons-content-v0.1.md, the story and the pseudo-code. |
