# Sub-tasks · US-CNT02-003 Platform reviews, publishes and archives a question (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CNT02-003** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CNT02-003 Platform reviews, publishes and archives a question (phase 1) |
| Epic | EPIC-CNT-02 (Quiz question bank and import) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-CNT-02-quiz-bank-import-v0.1.md, slice 3; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 13 |
| Acceptance criteria | 17 (7 security) |
| Contracts | API-CNT-16, API-CNT-17 |
| Items decided later (TBD) | TBD-CNT02-02 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CNT02-003-01 | AC-CNT02-29-12 | Given a question row, when the Content Owner chooses archive from the row menu (API-CNT-17), then the question is taken out of the quiz draw, kept with its versions, and shown under the archived filter. | TC-CNT02-003-J01 | TC-CNT02-003-P01 | ST-CNT02-003-BE-01, ST-CNT02-003-BE-11 |
| AC-US-CNT02-003-02 | AC-CNT02-29-17 | Given a question that is published, when a customer quiz is drawn, then the draw uses only Published questions of the tenant for the vehicle types chosen in Programme settings (FR-048.4). | TC-CNT02-003-J02 | TC-CNT02-003-P02 | ST-CNT02-003-BE-01, ST-CNT02-003-BE-11 |
| AC-US-CNT02-003-03 | AC-CNT02-29-18 | Given a question published by tenant A, when a customer of tenant B asks for a quiz, then the question is never returned. | TC-CNT02-003-J03 | TC-CNT02-003-P03 | ST-CNT02-003-BE-01, ST-CNT02-003-BE-11 |
| AC-US-CNT02-003-04 | AC-CNT02-30-03 | Given a question to publish (API-CNT-16), when the Hindi question text or a Hindi option is empty, then the publish is refused with a message that names the field; a Draft may be saved with Hindi empty (open point P-10). | TC-CNT02-003-J04 | TC-CNT02-003-P04 | ST-CNT02-003-BE-01, ST-CNT02-003-BE-11 |
| AC-US-CNT02-003-05 | AC-CNT02-30-15 | Given a question in Draft, when it is sent for review, then its status becomes In review and the step is recorded with who and when. | TC-CNT02-003-J05 | TC-CNT02-003-P05 | ST-CNT02-003-BE-01, ST-CNT02-003-BE-11 |
| AC-US-CNT02-003-06 | AC-CNT02-30-16 | Given a question In review, when a Content Owner approves and publishes it (API-CNT-16), then its status becomes Published and it is available to the tenant's customers only. | TC-CNT02-003-J06 | TC-CNT02-003-P06 | ST-CNT02-003-BE-01, ST-CNT02-003-BE-11 |
| AC-US-CNT02-003-07 | AC-CNT02-30-17 | Given a caller who is not a content owner, when they try to approve or publish a question, then the request is refused and logged. | TC-CNT02-003-J07 | TC-CNT02-003-P07 | ST-CNT02-003-BE-01, ST-CNT02-003-BE-11 |
| AC-US-CNT02-003-08 | AC-CNT02-30-18 | Given a question that was loaded from a customer file, when it is still a Draft, then it cannot be published without a recorded review by the tenant. | TC-CNT02-003-J08 | TC-CNT02-003-P08 | ST-CNT02-003-BE-01, ST-CNT02-003-BE-11 |
| AC-US-CNT02-003-09 | AC-CNT02-30-19 | Given a tenant, when the content owner is named, then the tenant has exactly one named content owner who holds the approval right, and a tenant without one cannot publish a question. | TC-CNT02-003-J09 | TC-CNT02-003-P09 | ST-CNT02-003-BE-01, ST-CNT02-003-BE-11 |
| AC-US-CNT02-003-10 | AC-CNT02-30-24 | Given a question that is pulled back (retired) after publishing, when it is retired, then customers no longer see it from the next quiz and the version history keeps it. | TC-CNT02-003-J10 | TC-CNT02-003-P10 | ST-CNT02-003-BE-01, ST-CNT02-003-BE-11 |
| AC-US-CNT02-003-11 | AC-SEC-CNT02-29-05 | Given a status change that is not an allowed step (for example archive of an archived question, or publish of an archived question), when it is asked, then it is refused and the status stays; a repeated request has no second effect. | TC-CNT02-003-S01 (security) | - | ST-CNT02-003-BE-02 |
| AC-US-CNT02-003-12 | AC-SEC-CNT02-29-06 | Given a question archived, published or retired, when it happens, then an audit entry with who, what, when and the tenant is written and cannot be changed afterwards. | TC-CNT02-003-S02 (security) | - | ST-CNT02-003-BE-01, ST-CNT02-003-BE-04, ST-CNT02-003-BE-05, ST-CNT02-003-BE-13 |
| AC-US-CNT02-003-13 | AC-SEC-CNT02-30-01 | Given a caller without the content role, when they open, save, publish or archive a question (API-CNT-13 to API-CNT-17), then the call is refused and a security-log entry is written. | TC-CNT02-003-S03 (security) | - |  |
| AC-US-CNT02-003-14 | AC-SEC-CNT02-30-02 | Given the approval of a question, when a person who is not the named approver tries it, then it is refused and logged. | TC-CNT02-003-S04 (security) | - | ST-CNT02-003-BE-03 |
| AC-US-CNT02-003-15 | AC-SEC-CNT02-30-07 | Given a publish or a save sent twice, when the second request arrives, then it has no second effect, and a status step that is not allowed is refused. | TC-CNT02-003-S05 (security) | - | ST-CNT02-003-BE-11 |
| AC-US-CNT02-003-16 | AC-SEC-CNT02-30-09 | Given a question created, saved, sent for review, approved, published, retired or archived, when it happens, then an audit entry with who, what, when and the question number is written. | TC-CNT02-003-S06 (security) | - | ST-CNT02-003-BE-01 |
| AC-US-CNT02-003-17 | AC-SEC-CNT02-X-02 | Given the history of a question, when a past entry is changed or removed, then the change is detected. | TC-CNT02-003-S07 (security) | - |  |

| Contract | Contract check | Card |
|---|---|---|
| API-CNT-16 | TC-CNT02-003-C16 | ST-CNT02-003-BE-11 |
| API-CNT-17 | TC-CNT02-003-C17 | ST-CNT02-003-BE-11 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AccessDeniedException | ST-PLT01-001-BE-15 | ST-CNT02-003-BE-03 |
| AuditWriter | ST-PLT01-012-BE-01 | ST-CNT02-003-BE-01, ST-CNT02-003-BE-03 |
| BaseModel | ST-PLT01-001-BE-10 | ST-CNT02-003-BE-04, ST-CNT02-003-BE-05 |
| HolderPolicy | ST-PLT01-001-BE-05 | ST-CNT02-003-BE-03 |
| IdempotencyInterceptor | ST-PLT01-005-BE-03 | ST-CNT02-003-BE-11 |
| RequirePermission | ST-PLT01-001-BE-06 | ST-CNT02-003-BE-11 |
| StatusTransitionPolicy | ST-PLT01-005-BE-01 | ST-CNT02-003-BE-01 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-CNT02-003-BE-12 |
| TenantContext | ST-PLT01-001-BE-09 | ST-CNT02-003-BE-05, ST-CNT02-003-BE-06 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-CNT02-003-BE-13 |
| TransactionHelper | ST-PLT01-006-BE-01 | ST-CNT02-003-BE-01 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| QuestionRepository | ST-CNT02-001-BE-04 | ST-CNT02-003-BE-01, ST-CNT02-003-BE-06 |
| QuestionVersionRepository | ST-CNT02-001-BE-05 | ST-CNT02-003-BE-01, ST-CNT02-003-BE-06 |
| QuestionFilterQuery | ST-CNT02-001-BE-08 | ST-CNT02-003-BE-03 |

## 4. Work order (test first)

Start with card ST-CNT02-003-BE-11: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CNT02-003-BE-11 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CNT02-003-BE-13 | TC-CNT02-003-S02 | CreateReviewStepMigration: up, down |
| 2 | ST-CNT02-003-BE-04 | TC-CNT02-003-S02 | ReviewStepModel: tableName |
| 3 | ST-CNT02-003-BE-09 | supporting unit test | NotNamedApproverException: (403) |
| 4 | ST-CNT02-003-BE-10 | supporting unit test | ReviewMissingException: (422) |
| 5 | ST-CNT02-003-BE-02 | TC-CNT02-003-S01 | QuestionTransitions: table |
| 6 | ST-CNT02-003-BE-05 | TC-CNT02-003-S02 | ReviewStepRepository: insert, listFor, latestFor, sentBefore |
| 7 | ST-CNT02-003-BE-01 | TC-CNT02-003-J01, TC-CNT02-003-J02, TC-CNT02-003-J03, TC-CNT02-003-J04, TC-CNT02-003-J05, TC-CNT02-003-J06, TC-CNT02-003-J07, TC-CNT02-003-J08, TC-CNT02-003-J09, TC-CNT02-003-J10, TC-CNT02-003-S02, TC-CNT02-003-S06 | QuestionLifecycleService: publish, archive |
| 8 | ST-CNT02-003-BE-03 | TC-CNT02-003-S04 | ReviewStepRecorder: send, record, assertNamedApprover, assertReviewed, lateSince |
| 9 | ST-CNT02-003-BE-06 | supporting unit test | PublishedQuestionReader: count, drawable, byVersions, keysFor |
| 10 | ST-CNT02-003-BE-07 | supporting unit test | QuestionLanguageCountSource: countMissing |
| 11 | ST-CNT02-003-BE-08 | supporting unit test | QuestionReadinessSource: countPublished |
| 12 | ST-CNT02-003-BE-12 | supporting unit test | PublishQuestionDto: (baseVersion) |
| 13 | ST-CNT02-003-BE-11 | TC-CNT02-003-P01, TC-CNT02-003-P02, TC-CNT02-003-P03, TC-CNT02-003-P04, TC-CNT02-003-P05, TC-CNT02-003-P06, TC-CNT02-003-P07, TC-CNT02-003-P08, TC-CNT02-003-P09, TC-CNT02-003-P10, TC-CNT02-003-S05, TC-CNT02-003-C16, TC-CNT02-003-C17 | QuestionStatusController: publish, archive |

## 5. The sub-tasks

### ST-CNT02-003-BE-01 QuestionLifecycleService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/content/src/services/question-lifecycle.service.ts` (new). Test file: `backend/libs/content/src/services/question-lifecycle.service.spec.ts`. |
| Classes and methods | QuestionLifecycleService: publish, archive |
| What to do | **Call AuditWriter.record** (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01) for control A09; do not rebuild it.<br>**Call AuditWriter.record** (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01) for control A09; do not rebuild it.<br>`publish`:<br>1. Read the question (QuestionRepository.findForTenant).<br>2. PublishPolicy.assertMayPublish (CNT-01).<br>3. ReviewStepRecorder.assertNamedApprover (only the named approver).<br>4. StatusTransitionPolicy.assertAllowed(QuestionTransitions.table).<br>5. HindiRulePolicy.assertReadyToPublish; for an imported question ReviewStepRecorder.assertReviewed (point P-9).<br>6. In TransactionHelper.run: set Published, QuestionVersionRepository.markPublished, ReviewStepRecorder.record, AuditWriter.record.<br>`archive`: StatusTransitionPolicy.assertAllowed (archive of an archived question is refused); set Archived, keep every version, write the review step and the audit entry in one transaction. Restore: no operation (TBD-CNT02-02). |
| Depends on | PublishPolicy.assertMayPublish (owner epic or framework; use the stand-in port until it exists); ReviewStepRecorder.assertNamedApprover (ST-CNT02-003-BE-03); StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01); HindiRulePolicy.assertReadyToPublish (owner epic or framework; use the stand-in port until it exists); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); QuestionRepository.findForTenant (ST-CNT02-001-BE-04); QuestionTransitions.table (ST-CNT02-003-BE-02); QuestionVersionRepository.markPublished (ST-CNT02-001-BE-05) |
| Test first | Cases TC-CNT02-003-J01, TC-CNT02-003-J02, TC-CNT02-003-J03, TC-CNT02-003-J04, TC-CNT02-003-J05, TC-CNT02-003-J06, TC-CNT02-003-J07, TC-CNT02-003-J08, TC-CNT02-003-J09, TC-CNT02-003-J10, TC-CNT02-003-S02, TC-CNT02-003-S06. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/libs/content/src/services/question-lifecycle.service.ts` |
| OWASP | A09 · AC-SEC-CNT02-29-06; AC-SEC-CNT02-30-09 · Archive, publish and retire write an audit entry that cannot be changed afterwards; Create, save, send for review, approve, publish, retire and archive write an audit entry with the question number |
| Rollback test | Make the second write fail and show that the first is undone (one transaction); a supporting test that carries US-CNT02-003. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT02-003-J01, TC-CNT02-003-J02, TC-CNT02-003-J03, TC-CNT02-003-J04, TC-CNT02-003-J05, TC-CNT02-003-J06, TC-CNT02-003-J07, TC-CNT02-003-J08, TC-CNT02-003-J09, TC-CNT02-003-J10, TC-CNT02-003-S02, TC-CNT02-003-S06). The security test TC-CNT02-003-S02 of AC-SEC-CNT02-29-06 passes, and `@owasp A09 AC-SEC-CNT02-29-06` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CNT02-003-S06 of AC-SEC-CNT02-30-09 passes, and `@owasp A09 AC-SEC-CNT02-30-09` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-003-BE-02 QuestionTransitions

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/content/src/policies/question-transitions.policy.ts` (new). Test file: `backend/libs/content/src/policies/question-transitions.policy.spec.ts`. |
| Classes and methods | QuestionTransitions: table |
| What to do | **Call StatusTransitionPolicy.assertAllowed** (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01) for control A04; do not rebuild it.<br>`table`:<br>1. Return the pairs: draft to inReview, inReview to draft, inReview to published, published to draft (a new version), draft or published to archived.<br>2. No row for archived to anything: restore is switched off (TBD-CNT02-02) (AC-SEC-CNT02-29-05). |
| Depends on | none (can start at once) |
| Test first | Cases TC-CNT02-003-S01. Unit test: each rule at its limit, one below and one above. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/libs/content/src/policies/question-transitions.policy.ts` |
| OWASP | A04 · AC-SEC-CNT02-29-05 · A status step that is not allowed (archive of archived, publish of archived) is refused |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT02-003-S01). The security test TC-CNT02-003-S01 of AC-SEC-CNT02-29-05 passes, and `@owasp A04 AC-SEC-CNT02-29-05` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-003-BE-03 ReviewStepRecorder

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/content/src/services/review-step-recorder.service.ts` (new). Test file: `backend/libs/content/src/services/review-step-recorder.service.spec.ts`. |
| Classes and methods | ReviewStepRecorder: send, record, assertNamedApprover, assertReviewed, lateSince |
| What to do | **Call HolderPolicy.assertHolder, AuditWriter.recordRefusal** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-05) for control A01; do not rebuild it.<br>`send`: Check that an approver is named; write a sent step with the actor and time in the same transaction as the status change.<br>`record`: Append a step (sent, returned, approved, published or archived) with the actor and time; steps are never changed.<br>`assertNamedApprover`: HolderPolicy.assertHolder with the approver of the question; on refusal AuditWriter.recordRefusal and AccessDeniedException (AC-SEC-CNT02-30-02).<br>`assertReviewed`: An imported question needs an approved step before publish (point P-9); otherwise refuse with the standard 422.<br>`lateSince`: Read the time of the last sent step; QuestionFilterQuery marks late when it is older than 48 hours (set in StorageConfig-style setting, not in code). |
| Depends on | HolderPolicy.assertHolder (LLD-EPIC-PLT-01, ST-PLT01-001-BE-05); AuditWriter.recordRefusal (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); AccessDeniedException (LLD-EPIC-PLT-01, ST-PLT01-001-BE-15); ReviewStepRepository.sentBefore (ST-CNT02-003-BE-05); QuestionFilterQuery (ST-CNT02-001-BE-08) |
| Test first | Cases TC-CNT02-003-S04. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/libs/content/src/services/review-step-recorder.service.ts` |
| OWASP | A01 · AC-SEC-CNT02-30-02 · Approval by a person who is not the named approver is refused and logged |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT02-003-S04). The security test TC-CNT02-003-S04 of AC-SEC-CNT02-30-02 passes, and `@owasp A01 AC-SEC-CNT02-30-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-003-BE-04 ReviewStepModel

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/models/review-step.model.ts` (new). Test file: `backend/libs/content/src/models/review-step.model.spec.ts`. |
| Classes and methods | ReviewStepModel: tableName |
| What to do | `tableName`: Describe the record of this class; extend BaseModel so that every read goes through forTenant. |
| Depends on | BaseModel (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) |
| Test first | Cases TC-CNT02-003-S02. Unit test: the record keeps its columns and every read is tenant-scoped. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/libs/content/src/models/review-step.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT02-003-S02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-003-BE-05 ReviewStepRepository

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/content/src/repositories/review-step/{contract,database,index}.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/content/src/repositories/review-step/{contract,database,index}.spec.ts`. |
| Classes and methods | ReviewStepRepository: insert, listFor, latestFor, sentBefore |
| What to do | `insert`:<br>1. Insert the row(s) for table review_step; tenant_id comes from TenantContext, never from the caller; return the stored row.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, question_id, step (sent, returned, approved, published, archived), actor_id, at<br>`listFor`:<br>1. Query table review_step through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, question_id, step (sent, returned, approved, published, archived), actor_id, at<br>`latestFor`:<br>1. Read table review_step by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, question_id, step (sent, returned, approved, published, archived), actor_id, at<br>`sentBefore`:<br>1. Query table review_step through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, question_id, step (sent, returned, approved, published, archived), actor_id, at |
| Depends on | TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) |
| Test first | Cases TC-CNT02-003-S02. Integration test on the test database: each method with two tenants; the other tenant's rows never appear. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/libs/content/src/repositories/review-step/{contract,database,index}.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT02-003-S02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-003-BE-06 PublishedQuestionReader

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/content/src/services/published-question-reader.service.ts` (new). Test file: `backend/libs/content/src/services/published-question-reader.service.spec.ts`. |
| Classes and methods | PublishedQuestionReader: count, drawable, byVersions, keysFor |
| What to do | `count`: Count the published questions of the tenant for the allowed vehicle types.<br>`drawable`: Return ids and versions of published questions for the vehicle types, leaving out the ids already seen; never the right option.<br>`byVersions`: Return text, options and picture reference of the given versions without the correct option.<br>`keysFor`: Return a map question id to correct option for the given versions; only the scoring service of EPIC-CUS-06 calls this method, and the result is never logged or returned (AC-SEC-CUS-06-X-04). |
| Depends on | QuestionRepository.listPage (ST-CNT02-001-BE-04); QuestionVersionRepository.find (ST-CNT02-001-BE-05); TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CNT02-003. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/libs/content/src/services/published-question-reader.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-003-BE-07 QuestionLanguageCountSource

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/services/question-language-count.service.ts` (new). Test file: `backend/libs/content/src/services/question-language-count.service.spec.ts`. |
| Classes and methods | QuestionLanguageCountSource: countMissing |
| What to do | `countMissing`: Count published questions of the tenant whose published version has no Hindi text; registered with PublishedContentCounter. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CNT02-003. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/libs/content/src/services/question-language-count.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-003-BE-08 QuestionReadinessSource

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/services/question-readiness.service.ts` (new). Test file: `backend/libs/content/src/services/question-readiness.service.spec.ts`. |
| Classes and methods | QuestionReadinessSource: countPublished |
| What to do | `countPublished`: Return the number of published questions of the tenant, by vehicle type; read only. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CNT02-003. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/libs/content/src/services/question-readiness.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-003-BE-09 NotNamedApproverException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/errors/not-named-approver.exception.ts` (new). Test file: `backend/libs/content/src/errors/not-named-approver.exception.spec.ts`. |
| Classes and methods | NotNamedApproverException: (403) |
| What to do | 1. LLD says: (403)<br>2. Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CNT02-003. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/libs/content/src/errors/not-named-approver.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-003-BE-10 ReviewMissingException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/errors/review-missing.exception.ts` (new). Test file: `backend/libs/content/src/errors/review-missing.exception.spec.ts`. |
| Classes and methods | ReviewMissingException: (422) |
| What to do | 1. LLD says: (422)<br>2. Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CNT02-003. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/libs/content/src/errors/review-missing.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-003-BE-11 QuestionStatusController

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/controllers/content/question-status.controller.ts` (new). Test file: `backend/apps/admin-api/src/controllers/content/question-status.controller.spec.ts`. |
| Classes and methods | QuestionStatusController: publish, archive |
| What to do | **Call IdempotencyInterceptor.intercept, StatusTransitionPolicy.assertAllowed** (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03) for control A04; do not rebuild it.<br>`publish`:<br>1. Role check (role check).<br>2. IdempotencyInterceptor (a repeat has no second effect).<br>3. Call QuestionLifecycleService.<br>`archive`:<br>1. Role check (role check).<br>2. IdempotencyInterceptor (a repeat has no second effect).<br>3. Call QuestionLifecycleService.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RequirePermission.forRoute (LLD-EPIC-PLT-01, ST-PLT01-001-BE-06); IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); QuestionLifecycleService.publish (ST-CNT02-003-BE-01); PublishQuestionDto (ST-CNT02-003-BE-12) |
| Test first | Cases TC-CNT02-003-C16, TC-CNT02-003-C17, TC-CNT02-003-P01, TC-CNT02-003-P02, TC-CNT02-003-P03, TC-CNT02-003-P04, TC-CNT02-003-P05, TC-CNT02-003-P06, TC-CNT02-003-P07, TC-CNT02-003-P08, TC-CNT02-003-P09, TC-CNT02-003-P10, TC-CNT02-003-S05. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/apps/admin-api/src/controllers/content/question-status.controller.ts` |
| OWASP | A01, A04, A09 · AC-SEC-CNT02-30-01; AC-SEC-CNT02-30-07; AC-SEC-CNT02-X-02 · A publish or save sent twice has no second effect; a step not allowed is refused; Also proved here, built in another card: AC-SEC-CNT02-30-01 Open, save, publish and archive are refused for a caller without the content role; refusal logged (built in ST-CNT02-002-BE-09, Reuse RouteGuard.canActivate with RequirePermission.forRoute (LLD-EPIC-PLT-01)); AC-SEC-CNT02-X-02 A past audit entry of a question that is changed or removed is detected (built in ST-CNT02-002-BE-01, Reuse AuditChainVerifier.verifyOnRead (LLD-EPIC-PLT-01)) |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT02-003-C16, TC-CNT02-003-C17, TC-CNT02-003-P01, TC-CNT02-003-P02, TC-CNT02-003-P03, TC-CNT02-003-P04, TC-CNT02-003-P05, TC-CNT02-003-P06, TC-CNT02-003-P07, TC-CNT02-003-P08, TC-CNT02-003-P09, TC-CNT02-003-P10, TC-CNT02-003-S05). The security test TC-CNT02-003-S05 of AC-SEC-CNT02-30-07 passes, and `@owasp A04 AC-SEC-CNT02-30-07` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-003-BE-12 PublishQuestionDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/dtos/content/publish-question.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/content/publish-question.dto.spec.ts`. |
| Classes and methods | PublishQuestionDto: (baseVersion) |
| What to do | 1. LLD says: (baseVersion)<br>2. The fields of API-CNT-16 (name, type, required, rule):<br>3. field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for each action; a repeat returns the first result with no second effect<br>4. field questionId (path) : string : required yes : A question of the tenant<br>5. field baseVersion : integer : required yes : The version being published<br>6. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-CNT02-003. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/apps/admin-api/src/dtos/content/publish-question.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-003-BE-13 CreateReviewStepMigration

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/migrations/YYYYMMDDHHmm_create_review_step.ts` (new). |
| Classes and methods | CreateReviewStepMigration: up, down |
| What to do | `up`: Create table review_step_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>`down`: Drop review_step_model in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Cases TC-CNT02-003-S02. Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_review_step.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT02-003-S02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CNT02-003-BE-01 | AC-US-CNT02-003-01, AC-US-CNT02-003-02, AC-US-CNT02-003-03, AC-US-CNT02-003-04, AC-US-CNT02-003-05, AC-US-CNT02-003-06, AC-US-CNT02-003-07, AC-US-CNT02-003-08, AC-US-CNT02-003-09, AC-US-CNT02-003-10, AC-US-CNT02-003-12, AC-US-CNT02-003-16 | TC-CNT02-003-J01, TC-CNT02-003-J02, TC-CNT02-003-J03, TC-CNT02-003-J04, TC-CNT02-003-J05, TC-CNT02-003-J06, TC-CNT02-003-J07, TC-CNT02-003-J08, TC-CNT02-003-J09, TC-CNT02-003-J10, TC-CNT02-003-S02, TC-CNT02-003-S06 | `backend/libs/content/src/services/question-lifecycle.service.ts` | section 6, slice 3 |
| ST-CNT02-003-BE-02 | AC-US-CNT02-003-11 | TC-CNT02-003-S01 | `backend/libs/content/src/policies/question-transitions.policy.ts` | section 6, slice 3 |
| ST-CNT02-003-BE-03 | AC-US-CNT02-003-14 | TC-CNT02-003-S04 | `backend/libs/content/src/services/review-step-recorder.service.ts` | section 6, slice 3 |
| ST-CNT02-003-BE-04 | AC-US-CNT02-003-12 | TC-CNT02-003-S02 | `backend/libs/content/src/models/review-step.model.ts` | section 6, slice 3 |
| ST-CNT02-003-BE-05 | AC-US-CNT02-003-12 | TC-CNT02-003-S02 | `backend/libs/content/src/repositories/review-step/{contract,database,index}.ts` | section 6, slice 3 |
| ST-CNT02-003-BE-06 | - | - | `backend/libs/content/src/services/published-question-reader.service.ts` | section 6, slice 3 |
| ST-CNT02-003-BE-07 | - | - | `backend/libs/content/src/services/question-language-count.service.ts` | section 6, slice 3 |
| ST-CNT02-003-BE-08 | - | - | `backend/libs/content/src/services/question-readiness.service.ts` | section 6, slice 3 |
| ST-CNT02-003-BE-09 | - | - | `backend/libs/content/src/errors/not-named-approver.exception.ts` | section 6, slice 3 |
| ST-CNT02-003-BE-10 | - | - | `backend/libs/content/src/errors/review-missing.exception.ts` | section 6, slice 3 |
| ST-CNT02-003-BE-11 | AC-US-CNT02-003-01, AC-US-CNT02-003-02, AC-US-CNT02-003-03, AC-US-CNT02-003-04, AC-US-CNT02-003-05, AC-US-CNT02-003-06, AC-US-CNT02-003-07, AC-US-CNT02-003-08, AC-US-CNT02-003-09, AC-US-CNT02-003-10, AC-US-CNT02-003-15 | TC-CNT02-003-P01, TC-CNT02-003-P02, TC-CNT02-003-P03, TC-CNT02-003-P04, TC-CNT02-003-P05, TC-CNT02-003-P06, TC-CNT02-003-P07, TC-CNT02-003-P08, TC-CNT02-003-P09, TC-CNT02-003-P10, TC-CNT02-003-S05, TC-CNT02-003-C16, TC-CNT02-003-C17 | `backend/apps/admin-api/src/controllers/content/question-status.controller.ts` | section 6, slice 3 |
| ST-CNT02-003-BE-12 | - | - | `backend/apps/admin-api/src/dtos/content/publish-question.dto.ts` | section 6, slice 3 |
| ST-CNT02-003-BE-13 | AC-US-CNT02-003-12 | TC-CNT02-003-S02 | `backend/migrations/YYYYMMDDHHmm_create_review_step.ts` | section 6, slice 3 |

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
| P-4 | EPIC-CUS-06 says the question bank epic implements QuestionReaderPort, which is defined in libs/assessment; rule B3 forbids content importing assessment | {blue}Content gives PublishedQuestionReader; the adapter that implements the port sits in the assessment library or an app. The assessment owner confirms{/blue} | open |
| P-8 | ContentReadinessPort (EPIC-TEN-01) needs counts of lessons, questions, answers and videos | {blue}Each content epic gives one source; this epic gives QuestionReadinessSource; the class that merges them is named by the TEN-01 owner{/blue} | open |
| P-9 | A loaded question needs a recorded review before publishing (story 3 algorithm) | {blue}Built: ReviewStepRecorder.assertReviewed refuses publish of an imported question with no sent and approved step{/blue} | open |
| TBD-CNT02-02 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CNT-02-quiz-bank-import-v0.1.md, the story and the pseudo-code. |
