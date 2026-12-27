# Sub-tasks · US-CUS05-008 Safety team reviews fallback answers and marks them unsafe or approves them

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS05-008** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS05-008 Safety team reviews fallback answers and marks them unsafe or approves them |
| Epic | EPIC-CUS-05 (Assistant engine: speech, languages, answer safety rules and fallback (interface epic)) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-CUS-05-assistant-engine-v0.1.md, slice 8; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 6 |
| Acceptance criteria | 3 (2 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-CUS05-03 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS05-008-01 | AC-CUS-05-X-17 | Given a fallback answer has been shown, when the safety team looks, then it is flagged for review with its question; a reviewed answer can be marked unsafe or made an approved answer (admin screens: phase 2). | TC-CUS05-008-J01 | TC-CUS05-008-P01 | ST-CUS05-008-BE-01 |
| AC-US-CUS05-008-02 | AC-SEC-CUS-05-X-03 | Given a content owner or safety reviewer action (mark unsafe, make approved answer), when someone without that role tries it, then it is refused and logged. | TC-CUS05-008-S01 (security) | - | ST-CUS05-008-BE-01, ST-CUS05-008-BE-04, ST-CUS05-008-BE-05, ST-CUS05-008-BE-06 |
| AC-US-CUS05-008-03 | AC-SEC-CUS-05-X-04 | Given a fallback answer waiting for review, when a person who is not the named reviewer tries to act on it, then it is refused and logged. | TC-CUS05-008-S02 (security) | - | ST-CUS05-008-BE-05 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AuditWriter | ST-PLT01-012-BE-01 | ST-CUS05-008-BE-05 |
| BaseModel | ST-PLT01-001-BE-10 | ST-CUS05-008-BE-02, ST-CUS05-008-BE-03 |
| HolderPolicy | ST-PLT01-001-BE-05 | ST-CUS05-008-BE-05 |
| PermissionResolver | ST-PLT01-001-BE-04 | ST-CUS05-008-BE-05 |
| StatusTransitionPolicy | ST-PLT01-005-BE-01 | ST-CUS05-008-BE-04, ST-CUS05-008-BE-05 |
| TenantContext | ST-PLT01-001-BE-09 | ST-CUS05-008-BE-03 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-CUS05-008-BE-01 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| AnswerLogRepository | ST-CUS05-007-BE-03 | ST-CUS05-008-BE-05 |

## 4. Work order (test first)

Start with card ST-CUS05-008-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS05-008-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS05-008-BE-01 | TC-CUS05-008-J01, TC-CUS05-008-P01, TC-CUS05-008-S01 | CreateFallbackReviewMigration: up, down |
| 2 | ST-CUS05-008-BE-02 | supporting unit test | FallbackReviewModel: (model, extends BaseModel) |
| 3 | ST-CUS05-008-BE-04 | TC-CUS05-008-S01 | ReviewTransitions: table |
| 4 | ST-CUS05-008-BE-03 | supporting unit test | FallbackReviewRepository: insert, findForReviewer, setDecision |
| 5 | ST-CUS05-008-BE-05 | TC-CUS05-008-S01, TC-CUS05-008-S02 | FallbackReviewQueue: flag, decide, nextForReviewer, isBlocked |
| 6 | ST-CUS05-008-BE-06 | TC-CUS05-008-S01 | AssistantRbacEntries: register |

## 5. The sub-tasks

### ST-CUS05-008-BE-01 CreateFallbackReviewMigration

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/migrations/YYYYMMDDHHmm_create_fallback_review.ts` (new). |
| Classes and methods | CreateFallbackReviewMigration: up, down |
| What to do | `up`: Create table fallback_review_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>`down`: Drop fallback_review_model in reverse order of creation (policy first, then table).<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Cases TC-CUS05-008-J01, TC-CUS05-008-P01, TC-CUS05-008-S01. Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_fallback_review.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS05-008-J01, TC-CUS05-008-P01, TC-CUS05-008-S01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS05-008-BE-02 FallbackReviewModel

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/assistant/src/models/fallback-review.model.ts` (new). Test file: `backend/libs/assistant/src/models/fallback-review.model.spec.ts`. |
| Classes and methods | FallbackReviewModel: (model, extends BaseModel) |
| What to do | 1. LLD says: (model, extends BaseModel)<br>2. Describe the record of this class; extend BaseModel so that every read goes through forTenant. |
| Depends on | BaseModel (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-CUS05-008. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/libs/assistant/src/models/fallback-review.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS05-008-BE-03 FallbackReviewRepository

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/assistant/src/repositories/fallback-review/contract.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/assistant/src/repositories/fallback-review/contract.spec.ts`. |
| Classes and methods | FallbackReviewRepository: insert, findForReviewer, setDecision |
| What to do | `insert`:<br>1. Insert the row(s) for table fallback_review; tenant_id comes from TenantContext, never from the caller; return the stored row.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, answer_log_id, status (flagged, approved, unsafe), reviewer_id, decided_at<br>`findForReviewer`:<br>1. Read table fallback_review by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, answer_log_id, status (flagged, approved, unsafe), reviewer_id, decided_at<br>`setDecision`:<br>1. Change table fallback_review with one conditional update (the WHERE clause holds the expected state), so that two callers at the same moment cannot both win; say how many rows changed.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, answer_log_id, status (flagged, approved, unsafe), reviewer_id, decided_at |
| Depends on | TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-CUS05-008. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/libs/assistant/src/repositories/fallback-review/contract.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS05-008-BE-04 ReviewTransitions

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/assistant/src/policies/review-transitions.policy.ts` (new). Test file: `backend/libs/assistant/src/policies/review-transitions.policy.spec.ts`. |
| Classes and methods | ReviewTransitions: table |
| What to do | `table`: FLAGGED may go to APPROVED or UNSAFE; APPROVED and UNSAFE are final (a closed review gives the illegal-step error through StatusTransitionPolicy). |
| Depends on | StatusTransitionPolicy (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01) |
| Test first | Cases TC-CUS05-008-S01. Unit test: each rule at its limit, one below and one above. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/libs/assistant/src/policies/review-transitions.policy.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS05-008-S01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS05-008-BE-05 FallbackReviewQueue

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/assistant/src/services/fallback-review-queue.service.ts` (new). Test file: `backend/libs/assistant/src/services/fallback-review-queue.service.spec.ts`. |
| Classes and methods | FallbackReviewQueue: flag, decide, nextForReviewer, isBlocked |
| What to do | **Call PermissionResolver** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-04) for control A01; do not rebuild it.<br>**Call HolderPolicy** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-05) for control A01; do not rebuild it.<br>`flag`: Insert a FLAGGED review for each fallback answer when it is given; who the named reviewer is, and how an answer is assigned, is not stated in the FRD: suggested, the safety team of the tenant, assigned in turn (TBD-CUS05-03).<br>`decide`:<br>1. PermissionResolver.has(caller, 'assistant.review') (control: a person without the role is refused and logged).<br>2. FallbackReviewRepository.findForReviewer for the tenant; HolderPolicy.assertHolder (control: only the named reviewer acts, others are refused and logged).<br>3. StatusTransitionPolicy.assertAllowed(ReviewTransitions.table, FLAGGED, decision); a closed review gives the illegal-step error.<br>4. FallbackReviewRepository.setDecision and, on unsafe, AnswerLogRepository.markUnsafe so that isBlocked stops that answer being shown or promoted for that question.<br>5. AuditWriter.record each step in the same transaction.<br>`nextForReviewer`:<br>1. PermissionResolver.has(caller, 'assistant.review'); read the oldest FLAGGED review that is named for this reviewer inside the tenant (FallbackReviewRepository.findForReviewer).<br>2. Return the masked question and answer only; nothing else of the customer.<br>`isBlocked`: Read the answer log entry for the question; true when it is marked unsafe, so that the answer is not shown or promoted again for that question. |
| Depends on | PermissionResolver.has (LLD-EPIC-PLT-01, ST-PLT01-001-BE-04); HolderPolicy.assertHolder (LLD-EPIC-PLT-01, ST-PLT01-001-BE-05); StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01); FallbackReviewRepository.setDecision (ST-CUS05-008-BE-03); AnswerLogRepository.markUnsafe (ST-CUS05-007-BE-03); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); ReviewTransitions.table (ST-CUS05-008-BE-04) |
| Test first | Cases TC-CUS05-008-S01, TC-CUS05-008-S02. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/libs/assistant/src/services/fallback-review-queue.service.ts` |
| OWASP | A01 · AC-SEC-CUS-05-X-03; AC-SEC-CUS-05-X-04 · A content owner or safety reviewer action (mark unsafe, make approved answer) - when someone without that role tries it : it is refused and logged.; A fallback answer waiting for review - when a person who is not the named reviewer tries to act on it : it is refused and logged. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS05-008-S01, TC-CUS05-008-S02). The security test TC-CUS05-008-S01 of AC-SEC-CUS-05-X-03 passes, and `@owasp A01 AC-SEC-CUS-05-X-03` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS05-008-S02 of AC-SEC-CUS-05-X-04 passes, and `@owasp A01 AC-SEC-CUS-05-X-04` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS05-008-BE-06 AssistantRbacEntries

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/tests/rbac/assistant.rbac.ts` (new). Test file: `backend/tests/rbac/assistant.rbac.spec.ts`. |
| Classes and methods | AssistantRbacEntries: register |
| What to do | `register`:<br>1. Add 'assistant.review' for the safety team to the permission test list; a caller without it is refused and logged (05-X-03).<br>2. A person who is not the named reviewer is refused and logged (05-X-04). |
| Depends on | none (can start at once) |
| Test first | Cases TC-CUS05-008-S01. This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/tests/rbac/assistant.rbac.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS05-008-S01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS05-008-BE-01 | AC-US-CUS05-008-01, AC-US-CUS05-008-02 | TC-CUS05-008-J01, TC-CUS05-008-P01, TC-CUS05-008-S01 | `backend/migrations/YYYYMMDDHHmm_create_fallback_review.ts` | section 6, slice 8 |
| ST-CUS05-008-BE-02 | - | - | `backend/libs/assistant/src/models/fallback-review.model.ts` | section 6, slice 8 |
| ST-CUS05-008-BE-03 | - | - | `backend/libs/assistant/src/repositories/fallback-review/contract.ts` | section 6, slice 8 |
| ST-CUS05-008-BE-04 | AC-US-CUS05-008-02 | TC-CUS05-008-S01 | `backend/libs/assistant/src/policies/review-transitions.policy.ts` | section 6, slice 8 |
| ST-CUS05-008-BE-05 | AC-US-CUS05-008-02, AC-US-CUS05-008-03 | TC-CUS05-008-S01, TC-CUS05-008-S02 | `backend/libs/assistant/src/services/fallback-review-queue.service.ts` | section 6, slice 8 |
| ST-CUS05-008-BE-06 | AC-US-CUS05-008-02 | TC-CUS05-008-S01 | `backend/tests/rbac/assistant.rbac.ts` | section 6, slice 8 |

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
| TBD-CUS05-03 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-05-assistant-engine-v0.1.md, the story and the pseudo-code. |
