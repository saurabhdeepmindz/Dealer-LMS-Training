# Sub-tasks · US-CUS03-004 Platform keeps a skipped tip 'not seen' and completes a stage only when every tip is seen

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS03-004** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS03-004 Platform keeps a skipped tip 'not seen' and completes a stage only when every tip is seen |
| Epic | EPIC-CUS-03 (Learning: home, stages and lesson tips) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-CUS-03-learning-stages-v0.1.md, slice 4; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 8 |
| Acceptance criteria | 14 (4 security) |
| Contracts | API-PRG-04 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS03-004-01 | AC-CUS-06-05 | Given a tip, when it is saved as seen (API-PRG-04 (US-CUS02-005)), then the tip is stored as seen and the stage is recalculated. | TC-CUS03-004-J01 | TC-CUS03-004-P01 | ST-CUS03-004-BE-01 |
| AC-US-CUS03-004-02 | AC-CUS-06-06 | Given a tip, when it is saved as skipped, then it is stored as skipped and the stage stays open. | TC-CUS03-004-J02 | TC-CUS03-004-P02 | ST-CUS03-004-BE-01 |
| AC-US-CUS03-004-03 | AC-CUS-06-07 | Given a skipped tip, when the customer has not gone back to it, then it stays 'not seen' and is not counted as seen in the summary. | TC-CUS03-004-J03 | TC-CUS03-004-P03 | ST-CUS03-004-BE-01 |
| AC-US-CUS03-004-04 | AC-CUS-06-15 | Given the customer finishes the last tip with every tip seen, when it is saved, then the module is marked complete for this customer. | TC-CUS03-004-J04 | TC-CUS03-004-P04 | ST-CUS03-004-BE-01 |
| AC-US-CUS03-004-05 | AC-CUS-06-24 | Given the customer chose Not now on the skipped-tips notice, when the stage is read, then it stays open and not done. | TC-CUS03-004-J05 | TC-CUS03-004-P05 | ST-CUS03-004-BE-01 |
| AC-US-CUS03-004-06 | AC-CUS-06-25 | Given the customer goes back to a skipped tip and taps Continue, when it is saved, then the tip changes from skipped to seen and the segment turns pink. | TC-CUS03-004-J06 | TC-CUS03-004-P06 | ST-CUS03-004-BE-01 |
| AC-US-CUS03-004-07 | AC-CUS-06-26 | Given every skipped tip is now seen, when the customer finishes the last one, then the stage is marked complete and CUS-08 opens. | TC-CUS03-004-J07 | TC-CUS03-004-P07 | ST-CUS03-004-BE-01 |
| AC-US-CUS03-004-08 | AC-CUS-07-07 | Given a tip on the Education lesson, when it is saved as seen it counts, and when it is saved as skipped it is offered again before the stage is finished. | TC-CUS03-004-J08 | TC-CUS03-004-P08 | ST-CUS03-004-BE-01 |
| AC-US-CUS03-004-09 | AC-CUS-08-11 | Given Awareness still has skipped tips, when the customer reaches CUS-08, then it is not shown and Awareness is offered to be completed first. | TC-CUS03-004-J09 | TC-CUS03-004-P09 | ST-CUS03-004-BE-01 |
| AC-US-CUS03-004-10 | AC-CUS-03-X-02 | Given the Awareness stage, when the tips are read, then the Safety Tips module is complete for a customer only when all its tips are seen; a skipped tip does not count as seen. | TC-CUS03-004-J10 | TC-CUS03-004-P10 | ST-CUS03-004-BE-01 |
| AC-US-CUS03-004-11 | AC-SEC-CUS-06-03 | Given a progress save with a wrong state or a tip number outside the lesson (API-PRG-04 (US-CUS02-005)), when it is sent, then the server refuses it with the standard error naming the field and nothing is saved. | TC-CUS03-004-S01 (security) | - | ST-CUS03-004-BE-03 |
| AC-US-CUS03-004-12 | AC-SEC-CUS-06-05 | Given a progress save sent twice (double tap or retry), when the second arrives, then it has no second effect and the customer moves one tip only. | TC-CUS03-004-S02 (security) | - | ST-CUS03-004-BE-01 |
| AC-US-CUS03-004-13 | AC-SEC-CUS-06-06 | Given a tip already seen, when a save tries to change it to an invalid state, then it is refused and the state is unchanged. | TC-CUS03-004-S03 (security) | - | ST-CUS03-004-BE-01 |
| AC-US-CUS03-004-14 | AC-SEC-CUS-06-08 | Given repeated progress saves beyond the stated rate from one customer, when the limit is passed, then they are limited with the standard error. | TC-CUS03-004-S04 (security) | - | ST-CUS03-004-BE-07 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| BaseModel | ST-PLT01-001-BE-10 | ST-CUS03-004-BE-04 |
| IdempotencyInterceptor | ST-PLT01-005-BE-03 | ST-CUS03-004-BE-01 |
| IllegalTransitionException | ST-PLT01-005-BE-06 | ST-CUS03-004-BE-01 |
| RateLimitGuard | ST-PLT01-007-BE-02 | ST-CUS03-004-BE-07 |
| RequestLimitsPolicy | ST-PLT01-007-BE-03 | ST-CUS03-004-BE-07 |
| SecurityConfig | ST-PLT01-014-BE-01 | ST-CUS03-004-BE-07 |
| SortFilterWhitelist | ST-PLT01-002-BE-02 | ST-CUS03-004-BE-07 |
| StatusTransitionPolicy | ST-PLT01-005-BE-01 | ST-CUS03-004-BE-01 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-CUS03-004-BE-03 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-CUS03-004-BE-06 |
| TransactionHelper | ST-PLT01-006-BE-01 | ST-CUS03-004-BE-01 |
| ValidationFailedException | ST-PLT01-002-BE-07 | ST-CUS03-004-BE-03 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| StageProgressService | ST-CUS03-002-BE-01 | ST-CUS03-004-BE-01 |

## 4. Work order (test first)

Start with card ST-CUS03-004-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS03-004-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS03-004-BE-07 | TC-CUS03-004-S04 | LearningLimits: saveRule, listLimits |
| 2 | ST-CUS03-004-BE-06 | supporting unit test | CreateTipStateMigration: up, down |
| 3 | ST-CUS03-004-BE-05 | supporting unit test | TipState: (model) |
| 4 | ST-CUS03-004-BE-02 | supporting unit test | TipTransitionTable: (table: not started to seen or skipped; skipped to seen; seen final) |
| 5 | ST-CUS03-004-BE-03 | TC-CUS03-004-S01 | TipStepPolicy: assertStep |
| 6 | ST-CUS03-004-BE-04 | supporting unit test | TipStateRepository: find, listByLesson, listByStage, upsert |
| 7 | ST-CUS03-004-BE-01 | TC-CUS03-004-J01, TC-CUS03-004-P01, TC-CUS03-004-J02, TC-CUS03-004-P02, TC-CUS03-004-J03, TC-CUS03-004-P03, TC-CUS03-004-J04, TC-CUS03-004-P04, TC-CUS03-004-J05, TC-CUS03-004-P05, TC-CUS03-004-J06, TC-CUS03-004-P06, TC-CUS03-004-J07, TC-CUS03-004-P07, TC-CUS03-004-J08, TC-CUS03-004-P08, TC-CUS03-004-J09, TC-CUS03-004-P09, TC-CUS03-004-J10, TC-CUS03-004-P10, TC-CUS03-004-S02, TC-CUS03-004-S03 | LessonProgressService: applyStep |
| 8 | ST-CUS03-004-IN-01 | supporting unit test | ProgressRulesApiSpec: run |

## 5. The sub-tasks

### ST-CUS03-004-BE-01 LessonProgressService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/learning/src/services/lesson-progress.service.ts` (new). Test file: `backend/libs/learning/src/services/lesson-progress.service.spec.ts`. |
| Classes and methods | LessonProgressService: applyStep |
| What to do | **Call IdempotencyInterceptor** (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03) for control A04; do not rebuild it.<br>**Call StatusTransitionPolicy** (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01) for control A04; do not rebuild it.<br>`applyStep`:<br>1. TipStepPolicy.assertStep checks the state (seen, skipped or done) and the tip number against the lesson (422 naming the field, nothing saved).<br>2. The idempotency key was already handled by IdempotencyInterceptor on the save route of EPIC-CUS-02: a repeated key returns the first result and has no second effect, so the customer moves one tip only.<br>3. Read the current tip state through TipStateRepository.find.<br>4. Look up (from, to) in TipTransitionTable through StatusTransitionPolicy.assertAllowed: skipped to seen is allowed, seen stays seen, seen to skipped is refused and the state is unchanged (IllegalTransitionException).<br>5. TipStateRepository.upsert writes the tip state inside the transaction of ProgressSaveService.save (TransactionHelper.run), after LaterWinsPolicy.resolve has chosen the lesson row and before StageStatePort.refresh (StageProgressService.refresh) recalculates the lesson, module and stage state.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | TipStepPolicy.assertStep (ST-CUS03-004-BE-03); TipStateRepository.find (ST-CUS03-004-BE-04); StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01); StageProgressService.refresh (ST-CUS03-002-BE-01); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); IdempotencyInterceptor (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); TipTransitionTable (ST-CUS03-004-BE-02); IllegalTransitionException (LLD-EPIC-PLT-01, ST-PLT01-005-BE-06) |
| Test first | Cases TC-CUS03-004-J01, TC-CUS03-004-J02, TC-CUS03-004-J03, TC-CUS03-004-J04, TC-CUS03-004-J05, TC-CUS03-004-J06, TC-CUS03-004-J07, TC-CUS03-004-J08, TC-CUS03-004-J09, TC-CUS03-004-J10, TC-CUS03-004-P01, TC-CUS03-004-P02, TC-CUS03-004-P03, TC-CUS03-004-P04, TC-CUS03-004-P05, TC-CUS03-004-P06, TC-CUS03-004-P07, TC-CUS03-004-P08, TC-CUS03-004-P09, TC-CUS03-004-P10, TC-CUS03-004-S02, TC-CUS03-004-S03. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/services/lesson-progress.service.ts` |
| OWASP | A04 · AC-SEC-CUS-06-05; AC-SEC-CUS-06-06 · A repeated save has no second effect; A seen tip cannot be changed to an invalid state |
| Rollback test | Make the second write fail and show that the first is undone (one transaction); a supporting test that carries US-CUS03-004. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS03-004-J01, TC-CUS03-004-J02, TC-CUS03-004-J03, TC-CUS03-004-J04, TC-CUS03-004-J05, TC-CUS03-004-J06, TC-CUS03-004-J07, TC-CUS03-004-J08, TC-CUS03-004-J09, TC-CUS03-004-J10, TC-CUS03-004-P01, TC-CUS03-004-P02, TC-CUS03-004-P03, TC-CUS03-004-P04, TC-CUS03-004-P05, TC-CUS03-004-P06, TC-CUS03-004-P07, TC-CUS03-004-P08, TC-CUS03-004-P09, TC-CUS03-004-P10, TC-CUS03-004-S02, TC-CUS03-004-S03). The security test TC-CUS03-004-S02 of AC-SEC-CUS-06-05 passes, and `@owasp A04 AC-SEC-CUS-06-05` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS03-004-S03 of AC-SEC-CUS-06-06 passes, and `@owasp A04 AC-SEC-CUS-06-06` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-004-BE-02 TipTransitionTable

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/learning/src/policies/tip-transition.table.ts` (new). Test file: `backend/libs/learning/src/policies/tip-transition.table.spec.ts`. |
| Classes and methods | TipTransitionTable: (table: not started to seen or skipped; skipped to seen; seen final) |
| What to do | 1. LLD says: (table: not started to seen or skipped; skipped to seen; seen final)<br>2. Per the LLD slice 4: (table: not started to seen or skipped; skipped to seen; seen final) |
| Depends on | none (can start at once) |
| Test first | Unit test: each rule at its limit, one below and one above. No case id of its own: it carries US-CUS03-004. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/policies/tip-transition.table.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-004-BE-03 TipStepPolicy

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/learning/src/policies/tip-step.policy.ts` (new). Test file: `backend/libs/learning/src/policies/tip-step.policy.spec.ts`. |
| Classes and methods | TipStepPolicy: assertStep |
| What to do | **Call StrictValidationPipe, ValidationFailedException** (LLD-EPIC-PLT-01) for control A03; do not rebuild it.<br>`assertStep`: Reject a state outside seen, skipped, done and a tip index outside the lesson with ValidationFailedException naming the field. |
| Depends on | ValidationFailedException (LLD-EPIC-PLT-01, ST-PLT01-002-BE-07); StrictValidationPipe.transform (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Cases TC-CUS03-004-S01. Unit test: each rule at its limit, one below and one above. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/policies/tip-step.policy.ts` |
| OWASP | A03 · AC-SEC-CUS-06-03 · A wrong state or a tip number outside the lesson is refused naming the field |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS03-004-S01). The security test TC-CUS03-004-S01 of AC-SEC-CUS-06-03 passes, and `@owasp A03 AC-SEC-CUS-06-03` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-004-BE-04 TipStateRepository

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/learning/src/repositories/tip-state/contract.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/learning/src/repositories/tip-state/contract.spec.ts`. |
| Classes and methods | TipStateRepository: find, listByLesson, listByStage, upsert |
| What to do | `find`:<br>1. Read table tip_state by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, customer_id, lesson_id, tip_index, state (seen, skipped), updated_at<br>`listByLesson`:<br>1. Query table tip_state through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, customer_id, lesson_id, tip_index, state (seen, skipped), updated_at<br>`listByStage`:<br>1. Query table tip_state through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, customer_id, lesson_id, tip_index, state (seen, skipped), updated_at<br>`upsert`:<br>1. Query table tip_state through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, customer_id, lesson_id, tip_index, state (seen, skipped), updated_at |
| Depends on | BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); TipState (ST-CUS03-004-BE-05) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-CUS03-004. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/repositories/tip-state/contract.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-004-BE-05 TipState

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/learning/src/models/tip-state.model.ts` (new). Test file: `backend/libs/learning/src/models/tip-state.model.spec.ts`. |
| Classes and methods | TipState: (model) |
| What to do | 1. LLD says: (model)<br>2. Table tip_state: id, tenant_id, customer_id, lesson_id, tip_index, state (seen, skipped), updated_at<br>3. Rule: One row per customer, lesson and tip (unique); written in the same transaction as the lesson row of EPIC-CUS-02; no name or number; encrypted at rest at storage level |
| Depends on | none (can start at once) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-CUS03-004. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/models/tip-state.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-004-BE-06 CreateTipStateMigration

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/migrations/YYYYMMDDHHmm_create_tip_state.ts` (new). |
| Classes and methods | CreateTipStateMigration: up, down |
| What to do | `up`:<br>1. Create table tip_state with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>2. Columns of tip_state: id, tenant_id, customer_id, lesson_id, tip_index, state (seen, skipped), updated_at<br>`down`: Drop tip_state in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-CUS03-004. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_tip_state.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-004-BE-07 LearningLimits

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/config/learning-limits.ts` (new). Test file: `backend/config/learning-limits.spec.ts`. |
| Classes and methods | LearningLimits: saveRule, listLimits |
| What to do | **Call RateLimitGuard, SecurityConfig** (LLD-EPIC-PLT-01) for control A04; do not rebuild it.<br>`saveRule`: Give the rate rule for the save route as a suggested number per minute read through SecurityConfig; the route of EPIC-CUS-02 puts @RateLimit with this rule. Suggested: 30 saves a minute per customer.<br>`listLimits`:<br>1. Return the page-size and search-length limits read through SecurityConfig (page size 100, search 50 characters).<br>2. Used by RequestLimitsPolicy and SortFilterWhitelist; no limit is written in a controller. |
| Depends on | SecurityConfig.limits (LLD-EPIC-PLT-01, ST-PLT01-014-BE-01); RateLimitGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-007-BE-02); RequestLimitsPolicy (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03); SortFilterWhitelist (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02) |
| Test first | Cases TC-CUS03-004-S04. Unit test: values are read from settings, the defaults hold, a missing or bad value stops the start-up. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/config/learning-limits.ts` |
| OWASP | A04 · AC-SEC-CUS-06-08 · Saves above the stated rate are limited |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS03-004-S04). The security test TC-CUS03-004-S04 of AC-SEC-CUS-06-08 passes, and `@owasp A04 AC-SEC-CUS-06-08` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS03-004-IN-01 ProgressRulesApiSpec

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/tests/api/progress-rules.api.spec.ts` (new). Test file: `backend/tests/api/progress-rules.api.spec.spec.ts`. |
| Classes and methods | ProgressRulesApiSpec: run |
| What to do | `run`:<br>1. Send the happy case of API-PRG-04 and check status, body shape and headers against the contract.<br>2. Send each refusal case of the criteria (no token 401, other tenant 404, bad input 422, locked 403 or not complete 409) and check the standard error body.<br>3. Check no mobile number, name or internal id appears in any answer. |
| Depends on | none (can start at once) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-CUS03-004. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/tests/api/progress-rules.api.spec.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS03-004-BE-01 | AC-US-CUS03-004-01, AC-US-CUS03-004-02, AC-US-CUS03-004-03, AC-US-CUS03-004-04, AC-US-CUS03-004-05, AC-US-CUS03-004-06, AC-US-CUS03-004-07, AC-US-CUS03-004-08, AC-US-CUS03-004-09, AC-US-CUS03-004-10, AC-US-CUS03-004-12, AC-US-CUS03-004-13 | TC-CUS03-004-J01, TC-CUS03-004-P01, TC-CUS03-004-J02, TC-CUS03-004-P02, TC-CUS03-004-J03, TC-CUS03-004-P03, TC-CUS03-004-J04, TC-CUS03-004-P04, TC-CUS03-004-J05, TC-CUS03-004-P05, TC-CUS03-004-J06, TC-CUS03-004-P06, TC-CUS03-004-J07, TC-CUS03-004-P07, TC-CUS03-004-J08, TC-CUS03-004-P08, TC-CUS03-004-J09, TC-CUS03-004-P09, TC-CUS03-004-J10, TC-CUS03-004-P10, TC-CUS03-004-S02, TC-CUS03-004-S03 | `backend/libs/learning/src/services/lesson-progress.service.ts` | section 6, slice 4 |
| ST-CUS03-004-BE-02 | - | - | `backend/libs/learning/src/policies/tip-transition.table.ts` | section 6, slice 4 |
| ST-CUS03-004-BE-03 | AC-US-CUS03-004-11 | TC-CUS03-004-S01 | `backend/libs/learning/src/policies/tip-step.policy.ts` | section 6, slice 4 |
| ST-CUS03-004-BE-04 | - | - | `backend/libs/learning/src/repositories/tip-state/contract.ts` | section 6, slice 4 |
| ST-CUS03-004-BE-05 | - | - | `backend/libs/learning/src/models/tip-state.model.ts` | section 6, slice 4 |
| ST-CUS03-004-BE-06 | - | - | `backend/migrations/YYYYMMDDHHmm_create_tip_state.ts` | section 6, slice 4 |
| ST-CUS03-004-BE-07 | AC-US-CUS03-004-14 | TC-CUS03-004-S04 | `backend/config/learning-limits.ts` | section 6, slice 4 |
| ST-CUS03-004-IN-01 | - | - | `backend/tests/api/progress-rules.api.spec.ts` | section 6, slice 4 |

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
| P-10 | ProgressSaveService.save of EPIC-CUS-02 must call LessonProgressService.applyStep before StageStatePort.refresh, and LessonReaderPort.find is implemented here by ContentLessonReader | {blue}Ask the CUS-02 owner to add the call; the tip rules are written once, here{/blue} | open |
| P-9 | Save rate: 30 a minute per customer | {blue}Suggested; read from SecurityConfig through LearningLimits{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-03-learning-stages-v0.1.md, the story and the pseudo-code. |
