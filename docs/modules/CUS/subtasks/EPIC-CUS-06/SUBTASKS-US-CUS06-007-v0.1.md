# Sub-tasks · US-CUS06-007 Platform applies the tenant's quiz settings, tries rule and question bank to every attempt

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS06-007** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS06-007 Platform applies the tenant's quiz settings, tries rule and question bank to every attempt |
| Epic | EPIC-CUS-06 (Assessment: quiz, hazard check, scoring and awareness check) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-CUS-06-assessment-v0.1.md, slice 7; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 20 |
| Acceptance criteria | 9 (2 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-CUS06-02 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| {blue}AC-US-CUS06-007-01{/blue} | AC-CUS-12-18 | {blue}Given the tenant has set the vehicle types (suggestion: Generic and Two-wheeler, 361 of 431 questions), when a draw is made, then only questions of those types are used.{/blue} | TC-CUS06-007-J01 | TC-CUS06-007-P01 | ST-CUS06-007-BE-01 |
| {blue}AC-US-CUS06-007-02{/blue} | AC-CUS-12-21 | {blue}Given the tenant sets a number of questions other than 10, when an attempt starts, then that number is drawn and returned as the total.{/blue} | TC-CUS06-007-J02 | TC-CUS06-007-P02 | ST-CUS06-007-BE-01 |
| AC-US-CUS06-007-03 | AC-CUS-06-X-02 | Given an attempt starts, when it is stored, then it keeps the question versions taken and the pass mark at that time, so that a later change of the bank or of the pass mark does not change an old result. | TC-CUS06-007-J03 | TC-CUS06-007-P03 | ST-CUS06-007-BE-01 |
| AC-US-CUS06-007-04 | AC-CUS-06-X-04 | Given the bank leaves fewer than the set number of questions for the vehicle types switched on, when an attempt is started, then the start is refused with a clear error and the tenant is warned on the settings screen (phase 2). | TC-CUS06-007-J04 | TC-CUS06-007-P04 | ST-CUS06-007-BE-01 |
| {blue}AC-US-CUS06-007-05{/blue} | AC-CUS-06-X-06 | {blue}Given the tenant has set a number of tries, when the customer has used them all, then no new attempt starts.{/blue} | TC-CUS06-007-J05 | TC-CUS06-007-P05 | ST-CUS06-007-BE-01 |
| {blue}AC-US-CUS06-007-06{/blue} | AC-CUS-15-06 | {blue}Given the tenant has not set a limit (retakes are unlimited by default, K-D21), when the customer fails again, then a new attempt is allowed every time.{/blue} | TC-CUS06-007-J06 | TC-CUS06-007-P06 | ST-CUS06-007-BE-01 |
| {blue}AC-US-CUS06-007-07{/blue} | AC-CUS-15-09 | {blue}Given the tenant has set a limit of tries and it is reached, when the result is read, then it says no tries are left and no new attempt can start.{/blue} | TC-CUS06-007-J07 | TC-CUS06-007-P07 | ST-CUS06-007-BE-01 |
| AC-US-CUS06-007-08 | AC-SEC-CUS-06-X-01 | Given any assessment route, when it is called without the permission of the Customer role, then it is refused with the standard error and a security-log entry is written; no route is open unless on the written list. | TC-CUS06-007-S01 (security) | - | ST-CUS06-007-BE-19 |
| AC-US-CUS06-007-09 | AC-SEC-CUS-06-X-02 | Given every read and write of attempts and answers, when it runs, then it is limited to the signed-in customer's own tenant and own records. | TC-CUS06-007-S02 (security) | - | ST-CUS06-007-BE-01, ST-CUS06-007-BE-02, ST-CUS06-007-BE-03, ST-CUS06-007-BE-04, ST-CUS06-007-BE-05, ST-CUS06-007-BE-07, ST-CUS06-007-BE-20 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| BaseModel | ST-PLT01-001-BE-10 | ST-CUS06-007-BE-04, ST-CUS06-007-BE-05, ST-CUS06-007-BE-06, ST-CUS06-007-BE-07 |
| StatusTransitionPolicy | ST-PLT01-005-BE-01 | ST-CUS06-007-BE-11 |
| TenantContext | ST-PLT01-001-BE-09 | ST-CUS06-007-BE-07, ST-CUS06-007-BE-08, ST-CUS06-007-BE-09 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-CUS06-007-BE-01, ST-CUS06-007-BE-02, ST-CUS06-007-BE-03 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| AttemptSummaryService | ST-CUS06-001-BE-03 | ST-CUS06-007-BE-18 |
| TriesUsedException | ST-CUS06-002-BE-05 | ST-CUS06-007-BE-15 |
| CertificateIssuerPort | ST-CUS06-005-BE-10 | ST-CUS06-007-BE-17 |
| AssessmentPortStandIns | ST-CUS06-005-BE-11 | ST-CUS06-007-BE-17 |

## 4. Work order (test first)

Start with card ST-CUS06-007-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS06-007-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS06-007-BE-16 | supporting unit test | AssessmentConfig: defaults |
| 2 | ST-CUS06-007-BE-01 | TC-CUS06-007-J01, TC-CUS06-007-P01, TC-CUS06-007-J02, TC-CUS06-007-P02, TC-CUS06-007-J03, TC-CUS06-007-P03, TC-CUS06-007-J04, TC-CUS06-007-P04, TC-CUS06-007-J05, TC-CUS06-007-P05, TC-CUS06-007-J06, TC-CUS06-007-P06, TC-CUS06-007-J07, TC-CUS06-007-P07, TC-CUS06-007-S02 | CreateQuizAttemptMigration: up, down |
| 3 | ST-CUS06-007-BE-02 | TC-CUS06-007-S02 | CreateQuizAnswerMigration: up, down |
| 4 | ST-CUS06-007-BE-03 | TC-CUS06-007-S02 | CreateQuizAttemptLessonMigration: up, down |
| 5 | ST-CUS06-007-BE-04 | TC-CUS06-007-S02 | QuizAttemptModel: (model, extends BaseModel) |
| 6 | ST-CUS06-007-BE-05 | TC-CUS06-007-S02 | QuizAnswerModel: (model, extends BaseModel) |
| 7 | ST-CUS06-007-BE-06 | supporting unit test | QuizAttemptLessonModel: (model, extends BaseModel) |
| 8 | ST-CUS06-007-BE-11 | supporting unit test | AttemptTransitions: table |
| 9 | ST-CUS06-007-BE-14 | supporting unit test | PassMarkPolicy: isPassed, percentOf |
| 10 | ST-CUS06-007-BE-15 | supporting unit test | RetryPolicy: triesLeft, assertTriesLeft |
| 11 | ST-CUS06-007-BE-07 | TC-CUS06-007-S02 | QuizAttemptRepository: latestByCustomer, countUsed, findOwned, lockOwned, insert, close, markSubmitted |
| 12 | ST-CUS06-007-BE-08 | supporting unit test | QuizAnswerRepository: insertDrawn, upsert, listForAttempt, seenQuestionIds, clearForAttempt |
| 13 | ST-CUS06-007-BE-09 | supporting unit test | QuizAttemptLessonRepository: insertMany, listForAttempt |
| 14 | ST-CUS06-007-BE-10 | supporting unit test | AttemptStatus: (enum) |
| 15 | ST-CUS06-007-BE-12 | supporting unit test | AssessmentSettings: (interface) |
| 16 | ST-CUS06-007-BE-13 | supporting unit test | AssessmentSettingsReader: read |
| 17 | ST-CUS06-007-BE-17 | supporting unit test | AssessmentModule: providers |
| 18 | ST-CUS06-007-BE-18 | supporting unit test | AssessmentIndex: exports |
| 19 | ST-CUS06-007-BE-19 | TC-CUS06-007-S01 | AssessmentRbacEntries: register |
| 20 | ST-CUS06-007-BE-20 | TC-CUS06-007-S02 | AssessmentTenancyEntries: register |

## 5. The sub-tasks

### ST-CUS06-007-BE-01 CreateQuizAttemptMigration

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/migrations/YYYYMMDDHHmm_create_quiz_attempt.ts` (new). |
| Classes and methods | CreateQuizAttemptMigration: up, down |
| What to do | `up`:<br>1. Create table quiz_attempt_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>2. Create table quiz_answer_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>3. Create table quiz_attempt_lesson_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>`down`: Drop quiz_attempt_model, quiz_answer_model, quiz_attempt_lesson_model in reverse order of creation (policy first, then table).<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Cases TC-CUS06-007-J01, TC-CUS06-007-J02, TC-CUS06-007-J03, TC-CUS06-007-J04, TC-CUS06-007-J05, TC-CUS06-007-J06, TC-CUS06-007-J07, TC-CUS06-007-P01, TC-CUS06-007-P02, TC-CUS06-007-P03, TC-CUS06-007-P04, TC-CUS06-007-P05, TC-CUS06-007-P06, TC-CUS06-007-P07, TC-CUS06-007-S02. Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_quiz_attempt.ts` |
| OWASP | A01 · AC-SEC-CUS-06-X-01 · Also proved here, built in another card: AC-SEC-CUS-06-X-01 Any assessment route - when it is called without the permission of the Customer role : it is refused with the standard error and a security-log entry is written; no route is open unless on the written list. (built in ST-CUS06-001-BE-01, Reuse RouteGuard and RequirePermission (LLD-EPIC-PLT-01)) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS06-007-J01, TC-CUS06-007-J02, TC-CUS06-007-J03, TC-CUS06-007-J04, TC-CUS06-007-J05, TC-CUS06-007-J06, TC-CUS06-007-J07, TC-CUS06-007-P01, TC-CUS06-007-P02, TC-CUS06-007-P03, TC-CUS06-007-P04, TC-CUS06-007-P05, TC-CUS06-007-P06, TC-CUS06-007-P07, TC-CUS06-007-S02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-007-BE-02 CreateQuizAnswerMigration

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/migrations/YYYYMMDDHHmm_create_quiz_answer.ts` (new). |
| Classes and methods | CreateQuizAnswerMigration: up, down |
| What to do | `up`:<br>1. Create table quiz_attempt_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>2. Create table quiz_answer_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>3. Create table quiz_attempt_lesson_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>`down`: Drop quiz_attempt_model, quiz_answer_model, quiz_attempt_lesson_model in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Cases TC-CUS06-007-S02. Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_quiz_answer.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS06-007-S02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-007-BE-03 CreateQuizAttemptLessonMigration

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/migrations/YYYYMMDDHHmm_create_quiz_attempt_lesson.ts` (new). |
| Classes and methods | CreateQuizAttemptLessonMigration: up, down |
| What to do | `up`:<br>1. Create table quiz_attempt_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>2. Create table quiz_answer_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>3. Create table quiz_attempt_lesson_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>`down`: Drop quiz_attempt_model, quiz_answer_model, quiz_attempt_lesson_model in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Cases TC-CUS06-007-S02. Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_quiz_attempt_lesson.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS06-007-S02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-007-BE-04 QuizAttemptModel

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/assessment/src/models/quiz-attempt.model.ts` (new). Test file: `backend/libs/assessment/src/models/quiz-attempt.model.spec.ts`. |
| Classes and methods | QuizAttemptModel: (model, extends BaseModel) |
| What to do | 1. LLD says: (model, extends BaseModel)<br>2. Describe the record of this class; extend BaseModel so that every read goes through forTenant. |
| Depends on | BaseModel (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) |
| Test first | Cases TC-CUS06-007-S02. Unit test: the record keeps its columns and every read is tenant-scoped. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/models/quiz-attempt.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS06-007-S02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-007-BE-05 QuizAnswerModel

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/assessment/src/models/quiz-answer.model.ts` (new). Test file: `backend/libs/assessment/src/models/quiz-answer.model.spec.ts`. |
| Classes and methods | QuizAnswerModel: (model, extends BaseModel) |
| What to do | 1. LLD says: (model, extends BaseModel)<br>2. Describe the record of this class; extend BaseModel so that every read goes through forTenant. |
| Depends on | BaseModel (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) |
| Test first | Cases TC-CUS06-007-S02. Unit test: the record keeps its columns and every read is tenant-scoped. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/models/quiz-answer.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS06-007-S02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-007-BE-06 QuizAttemptLessonModel

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/assessment/src/models/quiz-attempt-lesson.model.ts` (new). Test file: `backend/libs/assessment/src/models/quiz-attempt-lesson.model.spec.ts`. |
| Classes and methods | QuizAttemptLessonModel: (model, extends BaseModel) |
| What to do | 1. LLD says: (model, extends BaseModel)<br>2. Describe the record of this class; extend BaseModel so that every read goes through forTenant. |
| Depends on | BaseModel (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-CUS06-007. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/models/quiz-attempt-lesson.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-007-BE-07 QuizAttemptRepository

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/assessment/src/repositories/quiz-attempt/contract.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/assessment/src/repositories/quiz-attempt/contract.spec.ts`. |
| Classes and methods | QuizAttemptRepository: latestByCustomer, countUsed, findOwned, lockOwned, insert, close, markSubmitted |
| What to do | **Call BaseModel** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) for control A01; do not rebuild it.<br>**Call TenantContext** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09) for control A01; do not rebuild it.<br>**New control A04, built here:** The stored score and result - when a request tries to change them after submit : no route allows it; only the platform's scoring writes them..<br>**New control A04, built here:** A submit sent twice at the same moment without a key - when both arrive : the attempt row is locked and only one scoring is stored..<br>`latestByCustomer`:<br>1. Read table quiz_attempt by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, customer_id, status (in_progress, submitted, passed, not_passed, closed), question_count, pass_mark_pct, language, started_at, submitted_at, correct_count, wrong_count, skipped_count, passed<br>`countUsed`:<br>1. Query table quiz_attempt through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, customer_id, status (in_progress, submitted, passed, not_passed, closed), question_count, pass_mark_pct, language, started_at, submitted_at, correct_count, wrong_count, skipped_count, passed<br>`findOwned`: Every query is built from QuizAttemptModel through BaseModel.forTenant and adds the customer id of the session; lockOwned adds a row lock (select for update).<br>`lockOwned`: Every query is built from QuizAttemptModel through BaseModel.forTenant and adds the customer id of the session; lockOwned adds a row lock (select for update).<br>`insert`:<br>1. Insert the row(s) for table quiz_attempt; tenant_id comes from TenantContext, never from the caller; return the stored row.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, customer_id, status (in_progress, submitted, passed, not_passed, closed), question_count, pass_mark_pct, language, started_at, submitted_at, correct_count, wrong_count, skipped_count, passed<br>`close`:<br>1. Query table quiz_attempt through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, customer_id, status (in_progress, submitted, passed, not_passed, closed), question_count, pass_mark_pct, language, started_at, submitted_at, correct_count, wrong_count, skipped_count, passed<br>`markSubmitted`:<br>1. Change table quiz_attempt with one conditional update (the WHERE clause holds the expected state), so that two callers at the same moment cannot both win; say how many rows changed.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, customer_id, status (in_progress, submitted, passed, not_passed, closed), question_count, pass_mark_pct, language, started_at, submitted_at, correct_count, wrong_count, skipped_count, passed |
| Depends on | BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); QuizAttemptModel (ST-CUS06-007-BE-04) |
| Test first | Cases TC-CUS06-007-S02. Integration test on the test database: each method with two tenants; the other tenant's rows never appear. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/repositories/quiz-attempt/contract.ts` |
| OWASP | A01, A04 · AC-SEC-CUS-06-X-02; AC-SEC-CUS-06-X-05; AC-SEC-CUS-13-02 · Every read and write of attempts and answers - when it runs : it is limited to the signed-in customer's own tenant and own records.; The stored score and result - when a request tries to change them after submit : no route allows it; only the platform's scoring writes them.; A submit sent twice at the same moment without a key - when both arrive : the attempt row is locked and only one scoring is stored. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS06-007-S02). The security test TC-CUS06-007-S02 of AC-SEC-CUS-06-X-02 passes, and `@owasp A01 AC-SEC-CUS-06-X-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-007-BE-08 QuizAnswerRepository

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/assessment/src/repositories/quiz-answer/contract.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/assessment/src/repositories/quiz-answer/contract.spec.ts`. |
| Classes and methods | QuizAnswerRepository: insertDrawn, upsert, listForAttempt, seenQuestionIds, clearForAttempt |
| What to do | `insertDrawn`:<br>1. Insert the row(s) for table quiz_answer; tenant_id comes from TenantContext, never from the caller; return the stored row.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, attempt_id, question_id, question_version, number, option_chosen (1 to 3 or null), skipped, answered_at<br>`upsert`:<br>1. Query table quiz_answer through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, attempt_id, question_id, question_version, number, option_chosen (1 to 3 or null), skipped, answered_at<br>`listForAttempt`:<br>1. Query table quiz_answer through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, attempt_id, question_id, question_version, number, option_chosen (1 to 3 or null), skipped, answered_at<br>`seenQuestionIds`:<br>1. Query table quiz_answer through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, attempt_id, question_id, question_version, number, option_chosen (1 to 3 or null), skipped, answered_at<br>`clearForAttempt`:<br>1. Query table quiz_answer through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, attempt_id, question_id, question_version, number, option_chosen (1 to 3 or null), skipped, answered_at |
| Depends on | TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-CUS06-007. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/repositories/quiz-answer/contract.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-007-BE-09 QuizAttemptLessonRepository

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/assessment/src/repositories/quiz-attempt-lesson/contract.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/assessment/src/repositories/quiz-attempt-lesson/contract.spec.ts`. |
| Classes and methods | QuizAttemptLessonRepository: insertMany, listForAttempt |
| What to do | `insertMany`:<br>1. Insert the row(s) for table quiz_attempt_lesson; tenant_id comes from TenantContext, never from the caller; return the stored row.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, attempt_id, lesson_id, question_count<br>`listForAttempt`:<br>1. Query table quiz_attempt_lesson through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, attempt_id, lesson_id, question_count |
| Depends on | TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-CUS06-007. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/repositories/quiz-attempt-lesson/contract.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-007-BE-10 AttemptStatus

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/assessment/src/enums/attempt-status.enum.ts` (new). Test file: `backend/libs/assessment/src/enums/attempt-status.enum.spec.ts`. |
| Classes and methods | AttemptStatus: (enum) |
| What to do | 1. LLD says: (enum)<br>2. Per the LLD slice 7: (enum) |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS06-007. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/enums/attempt-status.enum.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-007-BE-11 AttemptTransitions

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/assessment/src/policies/attempt-transitions.policy.ts` (new). Test file: `backend/libs/assessment/src/policies/attempt-transitions.policy.spec.ts`. |
| Classes and methods | AttemptTransitions: table |
| What to do | **Call StatusTransitionPolicy** (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01) for control A04; do not rebuild it.<br>**Call StatusTransitionPolicy** (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01) for control A04; do not rebuild it.<br>`table`: Allowed steps: IN_PROGRESS to SUBMITTED, IN_PROGRESS to CLOSED, SUBMITTED to PASSED, SUBMITTED to NOT_PASSED. Nothing else. |
| Depends on | StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01) |
| Test first | Unit test: each rule at its limit, one below and one above. No case id of its own: it carries US-CUS06-007. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/policies/attempt-transitions.policy.ts` |
| OWASP | A04 · AC-SEC-CUS-06-X-03; AC-SEC-CUS-12-06 · An attempt - when the status is changed : only the moves In progress to Submitted, and Submitted to Passed or Not passed, are accepted.; An attempt that is already submitted - when an answer is saved to it : the call is refused and the stored answers are unchanged. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-007-BE-12 AssessmentSettings

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/assessment/src/interfaces/assessment-settings.interface.ts` (new). Test file: `backend/libs/assessment/src/interfaces/assessment-settings.interface.spec.ts`. |
| Classes and methods | AssessmentSettings: (interface) |
| What to do | 1. LLD says: (interface)<br>2. Per the LLD slice 7: (interface) |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS06-007. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/interfaces/assessment-settings.interface.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-007-BE-13 AssessmentSettingsReader

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/assessment/src/services/assessment-settings-reader.service.ts` (new). Test file: `backend/libs/assessment/src/services/assessment-settings-reader.service.spec.ts`. |
| Classes and methods | AssessmentSettingsReader: read |
| What to do | `read`:<br>1. TenantSettingsReader.read through the tenant filter (never from the request).<br>2. Fill any empty value from AssessmentConfig.defaults (10 questions, pass mark 70 percent, no tries limit, no timer) to confirm.<br>3. Return the typed AssessmentSettings: question count, pass mark, tries limit, vehicle types, right-answer display switch. A stored result is never changed when a setting changes. |
| Depends on | TenantSettingsReader.read (owner epic or framework; use the stand-in port until it exists); AssessmentConfig.defaults (ST-CUS06-007-BE-16); AssessmentSettings (ST-CUS06-007-BE-12) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS06-007. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/services/assessment-settings-reader.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-007-BE-14 PassMarkPolicy

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/assessment/src/policies/pass-mark.policy.ts` (new). Test file: `backend/libs/assessment/src/policies/pass-mark.policy.spec.ts`. |
| Classes and methods | PassMarkPolicy: isPassed, percentOf |
| What to do | `isPassed`:<br>1. Take correctCount and the pass mark copied into the attempt at the start; passed when percentOf is at or above the pass mark.<br>2. Skipped counts as wrong because it is not in correctCount (FR-029.1); a later change of the tenant setting never changes a stored result.<br>`percentOf`: Return correctCount * 100 / questionCount, rounded to a whole number; never take the percent from the device (AC-SEC-CUS-14-04). |
| Depends on | none (can start at once) |
| Test first | Unit test: each rule at its limit, one below and one above. No case id of its own: it carries US-CUS06-007. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/policies/pass-mark.policy.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-007-BE-15 RetryPolicy

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/assessment/src/policies/retry.policy.ts` (new). Test file: `backend/libs/assessment/src/policies/retry.policy.spec.ts`. |
| Classes and methods | RetryPolicy: triesLeft, assertTriesLeft |
| What to do | `triesLeft`:<br>1. With no limit set (default, K-D21) return unlimited; with a limit return the limit minus the attempts used, never below 0.<br>2. Wait time between tries is a tenant setting that is off by default (P-1); when set, return the time left as well.<br>`assertTriesLeft`: Throw TriesUsedException when a limit is set and the attempts used reach it; no limit means unlimited retakes (K-D21, a limit is a tenant setting, off for the first tenant). |
| Depends on | TriesUsedException (ST-CUS06-002-BE-05) |
| Test first | Unit test: each rule at its limit, one below and one above. No case id of its own: it carries US-CUS06-007. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/policies/retry.policy.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-007-BE-16 AssessmentConfig

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/config/assessment.ts` (new). Test file: `backend/config/assessment.spec.ts`. |
| Classes and methods | AssessmentConfig: defaults |
| What to do | `defaults`:<br>1. questionCount 10, passMarkPct 70 (7 of 10), no timer, triesLimit none (unlimited retakes, K-D21), showRightAnswer off, keepUnsubmittedDays 7 (suggested, P-9); all marked (to confirm).<br>2. AssessmentSettingsReader uses these only when the tenant has set no value; nothing here is read by a screen. |
| Depends on | AssessmentSettingsReader (ST-CUS06-007-BE-13) |
| Test first | Unit test: values are read from settings, the defaults hold, a missing or bad value stops the start-up. No case id of its own: it carries US-CUS06-007. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/config/assessment.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-007-BE-17 AssessmentModule

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/assessment/src/module.ts` (extend). Test file: `backend/libs/assessment/src/module.spec.ts`. |
| Classes and methods | AssessmentModule: providers |
| What to do | `providers`:<br>1. List every class of this epic as a provider; bind each port to its adapter; in tests replace the ports with AssessmentPortStandIns.<br>2. libs/assessment never imports libs/certificates: CertificateIssuerPort is bound by the app module. |
| Depends on | AssessmentPortStandIns (ST-CUS06-005-BE-11); CertificateIssuerPort (ST-CUS06-005-BE-10) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS06-007. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/module.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-007-BE-18 AssessmentIndex

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/assessment/src/index.ts` (extend). Test file: `backend/libs/assessment/src/index.spec.ts`. |
| Classes and methods | AssessmentIndex: exports |
| What to do | `exports`: Export services (for example AttemptSummaryService), ports and exceptions; do not export repositories or models (B3). |
| Depends on | AttemptSummaryService (ST-CUS06-001-BE-03) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS06-007. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/index.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-007-BE-19 AssessmentRbacEntries

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/tests/rbac/assessment.rbac.ts` (new). Test file: `backend/tests/rbac/assessment.rbac.spec.ts`. |
| Classes and methods | AssessmentRbacEntries: register |
| What to do | `register`:<br>1. Add API-ASM-01 to 06 with permission assessment.take: allowed for the Customer role, refused for every other role and for no session.<br>2. Each refusal must give the standard error and a security-log entry (AC-SEC-CUS-06-X-01). |
| Depends on | none (can start at once) |
| Test first | Cases TC-CUS06-007-S01. This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/tests/rbac/assessment.rbac.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS06-007-S01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-007-BE-20 AssessmentTenancyEntries

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/tests/tenancy/assessment.tenancy.ts` (new). Test file: `backend/tests/tenancy/assessment.tenancy.spec.ts`. |
| Classes and methods | AssessmentTenancyEntries: register |
| What to do | `register`: Add quiz_attempt, quiz_answer and quiz_attempt_lesson: a caller of tenant B reads nothing of tenant A; a customer reads nothing of another customer (AC-SEC-CUS-06-X-02, 12-02). |
| Depends on | none (can start at once) |
| Test first | Cases TC-CUS06-007-S02. This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/tests/tenancy/assessment.tenancy.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS06-007-S02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS06-007-BE-01 | {blue}AC-US-CUS06-007-01, {blue}AC-US-CUS06-007-02, AC-US-CUS06-007-03, AC-US-CUS06-007-04, {blue}AC-US-CUS06-007-05, {blue}AC-US-CUS06-007-06, {blue}AC-US-CUS06-007-07, AC-US-CUS06-007-09 | TC-CUS06-007-J01, TC-CUS06-007-P01, TC-CUS06-007-J02, TC-CUS06-007-P02, TC-CUS06-007-J03, TC-CUS06-007-P03, TC-CUS06-007-J04, TC-CUS06-007-P04, TC-CUS06-007-J05, TC-CUS06-007-P05, TC-CUS06-007-J06, TC-CUS06-007-P06, TC-CUS06-007-J07, TC-CUS06-007-P07, TC-CUS06-007-S02 | `backend/migrations/YYYYMMDDHHmm_create_quiz_attempt.ts` | section 6, slice 7 |
| ST-CUS06-007-BE-02 | AC-US-CUS06-007-09 | TC-CUS06-007-S02 | `backend/migrations/YYYYMMDDHHmm_create_quiz_answer.ts` | section 6, slice 7 |
| ST-CUS06-007-BE-03 | AC-US-CUS06-007-09 | TC-CUS06-007-S02 | `backend/migrations/YYYYMMDDHHmm_create_quiz_attempt_lesson.ts` | section 6, slice 7 |
| ST-CUS06-007-BE-04 | AC-US-CUS06-007-09 | TC-CUS06-007-S02 | `backend/libs/assessment/src/models/quiz-attempt.model.ts` | section 6, slice 7 |
| ST-CUS06-007-BE-05 | AC-US-CUS06-007-09 | TC-CUS06-007-S02 | `backend/libs/assessment/src/models/quiz-answer.model.ts` | section 6, slice 7 |
| ST-CUS06-007-BE-06 | - | - | `backend/libs/assessment/src/models/quiz-attempt-lesson.model.ts` | section 6, slice 7 |
| ST-CUS06-007-BE-07 | AC-US-CUS06-007-09 | TC-CUS06-007-S02 | `backend/libs/assessment/src/repositories/quiz-attempt/contract.ts` | section 6, slice 7 |
| ST-CUS06-007-BE-08 | - | - | `backend/libs/assessment/src/repositories/quiz-answer/contract.ts` | section 6, slice 7 |
| ST-CUS06-007-BE-09 | - | - | `backend/libs/assessment/src/repositories/quiz-attempt-lesson/contract.ts` | section 6, slice 7 |
| ST-CUS06-007-BE-10 | - | - | `backend/libs/assessment/src/enums/attempt-status.enum.ts` | section 6, slice 7 |
| ST-CUS06-007-BE-11 | - | - | `backend/libs/assessment/src/policies/attempt-transitions.policy.ts` | section 6, slice 7 |
| ST-CUS06-007-BE-12 | - | - | `backend/libs/assessment/src/interfaces/assessment-settings.interface.ts` | section 6, slice 7 |
| ST-CUS06-007-BE-13 | - | - | `backend/libs/assessment/src/services/assessment-settings-reader.service.ts` | section 6, slice 7 |
| ST-CUS06-007-BE-14 | - | - | `backend/libs/assessment/src/policies/pass-mark.policy.ts` | section 6, slice 7 |
| ST-CUS06-007-BE-15 | - | - | `backend/libs/assessment/src/policies/retry.policy.ts` | section 6, slice 7 |
| ST-CUS06-007-BE-16 | - | - | `backend/config/assessment.ts` | section 6, slice 7 |
| ST-CUS06-007-BE-17 | - | - | `backend/libs/assessment/src/module.ts` | section 6, slice 7 |
| ST-CUS06-007-BE-18 | - | - | `backend/libs/assessment/src/index.ts` | section 6, slice 7 |
| ST-CUS06-007-BE-19 | AC-US-CUS06-007-08 | TC-CUS06-007-S01 | `backend/tests/rbac/assessment.rbac.ts` | section 6, slice 7 |
| ST-CUS06-007-BE-20 | AC-US-CUS06-007-09 | TC-CUS06-007-S02 | `backend/tests/tenancy/assessment.tenancy.ts` | section 6, slice 7 |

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
| P-2 | Pass mark and number of questions | {blue}10 questions, 7 of 10 (70 percent) as tenant settings, from AssessmentConfig.defaults until the settings exist{/blue} | open |
| TBD-CUS06-02 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-06-assessment-v0.1.md, the story and the pseudo-code. |
