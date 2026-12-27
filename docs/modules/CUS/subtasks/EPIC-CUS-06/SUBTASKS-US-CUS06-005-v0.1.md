# Sub-tasks · US-CUS06-005 Platform scores the attempt once on the server and issues the certificate on a pass

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS06-005** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS06-005 Platform scores the attempt once on the server and issues the certificate on a pass |
| Epic | EPIC-CUS-06 (Assessment: quiz, hazard check, scoring and awareness check) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-CUS-06-assessment-v0.1.md, slice 5; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 12 |
| Acceptance criteria | 18 (10 security) |
| Contracts | API-ASM-05 |
| Items decided later (TBD) | TBD-CUS06-05 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS06-005-01 | AC-CUS-13-06 | Given every question answered, when the customer submits, then the attempt is submitted (API-ASM-05) without any confirmation on the server side. | TC-CUS06-005-J01 | TC-CUS06-005-P01 | ST-CUS06-005-BE-01, ST-CUS06-005-BE-03 |
| AC-US-CUS06-005-02 | AC-CUS-13-09 | Given the customer confirmed the submit with skipped questions, when the server scores, then the skipped questions are scored as wrong. | TC-CUS06-005-J02 | TC-CUS06-005-P02 | ST-CUS06-005-BE-01, ST-CUS06-005-BE-03 |
| AC-US-CUS06-005-03 | AC-CUS-13-10 | Given a submitted attempt with a score at or above the pass mark, when the server has scored it, then the result says passed; below the pass mark it says not passed. | TC-CUS06-005-J03 | TC-CUS06-005-P03 | ST-CUS06-005-BE-01, ST-CUS06-005-BE-03 |
| AC-US-CUS06-005-04 | AC-CUS-13-12 | Given the submit call fails (no network or server error), when the failure happens, then the answers stay saved, the attempt stays In progress and the customer can submit again. | TC-CUS06-005-J04 | TC-CUS06-005-P04 | ST-CUS06-005-BE-01, ST-CUS06-005-BE-03 |
| AC-US-CUS06-005-05 | AC-CUS-06-X-01 | Given an attempt is submitted, when the server scores it, then the score is the count of answers equal to the stored correct option; skipped and empty answers count as wrong; the score is computed and stored only on the server (API-ASM-05). | TC-CUS06-005-J05 | TC-CUS06-005-P05 | ST-CUS06-005-BE-01, ST-CUS06-005-BE-03 |
| AC-US-CUS06-005-06 | AC-CUS-06-X-03 | Given the pass mark is a tenant setting, when the score is at or above it, then the attempt becomes Passed; below it, Not passed. | TC-CUS06-005-J06 | TC-CUS06-005-P06 | ST-CUS06-005-BE-01, ST-CUS06-005-BE-03 |
| AC-US-CUS06-005-07 | AC-CUS-06-X-05 | Given a Passed attempt and all three stages (Awareness, Education, Assessment) complete, when the submit is stored, then the certificate is issued in the same transaction (HLD v3 W8, EPIC-CUS-07). | TC-CUS06-005-J07 | TC-CUS06-005-P07 | ST-CUS06-005-BE-01, ST-CUS06-005-BE-03 |
| AC-US-CUS06-005-08 | AC-CUS-06-X-07 | Given the quiz result, when it is stored, then it is kept with the customer's record so that the dealer and the manufacturer can see it in their reports (FR-043). | TC-CUS06-005-J08 | TC-CUS06-005-P08 | ST-CUS06-005-BE-01, ST-CUS06-005-BE-03 |
| AC-US-CUS06-005-09 | AC-SEC-CUS-13-01 | Given a submit sent twice (double tap or replay) with the same Idempotency-Key, when the second arrives, then the attempt is scored once and the second call returns the stored result. | TC-CUS06-005-S01 (security) | - | ST-CUS06-005-BE-01 |
| AC-US-CUS06-005-10 | AC-SEC-CUS-13-02 | Given a submit sent twice at the same moment without a key, when both arrive, then the attempt row is locked and only one scoring is stored. | TC-CUS06-005-S02 (security) | - |  |
| AC-US-CUS06-005-11 | AC-SEC-CUS-13-03 | Given an attempt already Submitted, when a submit with another Idempotency-Key arrives, then it is refused with the conflict error and the stored result is unchanged. | TC-CUS06-005-S03 (security) | - | ST-CUS06-005-BE-03, ST-CUS06-005-BE-12 |
| AC-US-CUS06-005-12 | AC-SEC-CUS-13-04 | Given a submit that lists a questionId not in the attempt, or an option outside 1 to 3, when it is sent, then it is refused and nothing is scored. | TC-CUS06-005-S04 (security) | - | ST-CUS06-005-BE-02 |
| AC-US-CUS06-005-13 | AC-SEC-CUS-13-05 | Given a submit for an attempt of another customer, when it is sent, then it is refused and the attempt is not changed. | TC-CUS06-005-S05 (security) | - | ST-CUS06-005-BE-03 |
| AC-US-CUS06-005-14 | AC-SEC-CUS-13-06 | Given a submit, when it is scored, then the scoring, the stored result and the audit record are written in one transaction; if a step fails, none is kept. | TC-CUS06-005-S06 (security) | - | ST-CUS06-005-BE-03 |
| AC-US-CUS06-005-15 | AC-SEC-CUS-13-07 | Given a submit, when it is stored, then an audit entry with who, what, when and result is written. | TC-CUS06-005-S07 (security) | - | ST-CUS06-005-BE-03 |
| AC-US-CUS06-005-16 | AC-SEC-CUS-06-X-03 | Given an attempt, when the status is changed, then only the moves In progress to Submitted, and Submitted to Passed or Not passed, are accepted. | TC-CUS06-005-S08 (security) | - |  |
| AC-US-CUS06-005-17 | AC-SEC-CUS-06-X-05 | Given the stored score and result, when a request tries to change them after submit, then no route allows it; only the platform's scoring writes them. | TC-CUS06-005-S09 (security) | - | ST-CUS06-005-BE-04 |
| AC-US-CUS06-005-18 | AC-SEC-CUS-14-04 | Given the score shown on screen, when the device or the request is changed by the customer, then the stored result and the certificate do not change, because the score was worked out on the server. | TC-CUS06-005-S10 (security) | - | ST-CUS06-005-BE-04 |

| Contract | Contract check | Card |
|---|---|---|
| API-ASM-05 | TC-CUS06-005-C05 | ST-CUS06-005-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| ActionFailedException | ST-PLT01-006-BE-07 | ST-CUS06-005-BE-03 |
| AuditWriter | ST-PLT01-012-BE-01 | ST-CUS06-005-BE-03 |
| IdempotencyInterceptor | ST-PLT01-005-BE-03 | ST-CUS06-005-BE-01, ST-CUS06-005-BE-02 |
| NoStoreInterceptor | ST-PLT01-011-BE-05 | ST-CUS06-005-BE-01 |
| RateLimitGuard | ST-PLT01-007-BE-02 | ST-CUS06-005-BE-01 |
| SessionGuard | ST-PLT01-010-BE-08 | ST-CUS06-005-BE-01 |
| StandardErrorFilter | ST-PLT01-011-BE-06 | ST-CUS06-005-BE-01 |
| StatusTransitionPolicy | ST-PLT01-005-BE-01 | ST-CUS06-005-BE-03 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-CUS06-005-BE-01 |
| TransactionHelper | ST-PLT01-006-BE-01 | ST-CUS06-005-BE-03 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| ResultTransformer | ST-CUS06-006-BE-02 | ST-CUS06-005-BE-01 |
| ResultService | ST-CUS06-006-BE-03 | ST-CUS06-005-BE-01 |
| QuizAttemptRepository | ST-CUS06-007-BE-07 | ST-CUS06-005-BE-03, ST-CUS06-005-BE-04 |
| QuizAttemptLessonRepository | ST-CUS06-007-BE-09 | ST-CUS06-005-BE-03 |
| AttemptTransitions | ST-CUS06-007-BE-11 | ST-CUS06-005-BE-03 |
| PassMarkPolicy | ST-CUS06-007-BE-14 | ST-CUS06-005-BE-03 |

## 4. Work order (test first)

Start with card ST-CUS06-005-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS06-005-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS06-005-BE-12 | TC-CUS06-005-S03 | AttemptSubmittedException: toBody |
| 2 | ST-CUS06-005-BE-06 | supporting unit test | QuestionReaderPort: count, drawable, byVersions, keysFor |
| 3 | ST-CUS06-005-BE-08 | supporting unit test | StageCompletionReaderPort: openStages |
| 4 | ST-CUS06-005-BE-09 | supporting unit test | LessonTitleReaderPort: titles |
| 5 | ST-CUS06-005-BE-10 | supporting unit test | CertificateIssuerPort: issueIfEligible, currentFor |
| 6 | ST-CUS06-005-BE-11 | supporting unit test | AssessmentPortStandIns: questionReader, stageCompletion, lessonTitles, certificateIssuer, fileAddress |
| 7 | ST-CUS06-005-BE-03 | TC-CUS06-005-J01, TC-CUS06-005-J02, TC-CUS06-005-J03, TC-CUS06-005-J04, TC-CUS06-005-J05, TC-CUS06-005-J06, TC-CUS06-005-J07, TC-CUS06-005-J08, TC-CUS06-005-S03, TC-CUS06-005-S05, TC-CUS06-005-S06, TC-CUS06-005-S07 | SubmitAttemptService: submit |
| 8 | ST-CUS06-005-BE-04 | TC-CUS06-005-S09, TC-CUS06-005-S10 | ScoringService: score |
| 9 | ST-CUS06-005-BE-05 | supporting unit test | LessonRevisitBuilder: build |
| 10 | ST-CUS06-005-BE-07 | supporting unit test | PublishedQuestionAdapter: count, drawable, byVersions, keysFor |
| 11 | ST-CUS06-005-BE-02 | TC-CUS06-005-S04 | SubmitAnswersDto: schema |
| 12 | ST-CUS06-005-BE-01 | TC-CUS06-005-P01, TC-CUS06-005-P02, TC-CUS06-005-P03, TC-CUS06-005-P04, TC-CUS06-005-P05, TC-CUS06-005-P06, TC-CUS06-005-P07, TC-CUS06-005-P08, TC-CUS06-005-S01, TC-CUS06-005-C05 | AssessmentController: submitAttempt |

## 5. The sub-tasks

### ST-CUS06-005-BE-01 AssessmentController

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/customer-api/src/controllers/assessment/assessment.controller.ts` (extend). Test file: `backend/apps/customer-api/src/controllers/assessment/assessment.controller.spec.ts`. |
| Classes and methods | AssessmentController: submitAttempt |
| What to do | **Call IdempotencyInterceptor** (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03) for control A04; do not rebuild it.<br>`getResult`:<br>1. SessionGuard and RateLimitGuard; the route carries NoStoreInterceptor (control: result is not stored by browsers or proxies).<br>2. ResultService.read.<br>3. ResultTransformer.toView.<br>4. Any failure goes through StandardErrorFilter (control: standard body, no stack, query or path).<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | IdempotencyInterceptor (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); RateLimitGuard (LLD-EPIC-PLT-01, ST-PLT01-007-BE-02); StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01); SubmitAttemptService.submit (ST-CUS06-005-BE-03); SessionGuard (LLD-EPIC-PLT-01, ST-PLT01-010-BE-08); NoStoreInterceptor (LLD-EPIC-PLT-01, ST-PLT01-011-BE-05); ResultService.read (ST-CUS06-006-BE-03); ResultTransformer.toView (ST-CUS06-006-BE-02); StandardErrorFilter (LLD-EPIC-PLT-01, ST-PLT01-011-BE-06); SubmitAnswersDto (ST-CUS06-005-BE-02) |
| Test first | Cases TC-CUS06-005-C05, TC-CUS06-005-P01, TC-CUS06-005-P02, TC-CUS06-005-P03, TC-CUS06-005-P04, TC-CUS06-005-P05, TC-CUS06-005-P06, TC-CUS06-005-P07, TC-CUS06-005-P08, TC-CUS06-005-S01. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/apps/customer-api/src/controllers/assessment/assessment.controller.ts` |
| OWASP | A04 · AC-SEC-CUS-06-X-03; AC-SEC-CUS-06-X-05; AC-SEC-CUS-13-01; AC-SEC-CUS-13-02 · A submit sent twice (double tap or replay) with the same Idempotency-Key - when the second arrives : the attempt is scored once and the second call returns the stored result.; Also proved here, built in another card: AC-SEC-CUS-13-02 A submit sent twice at the same moment without a key - when both arrive : the attempt row is locked and only one scoring is stored. (built in ST-CUS06-007-BE-07, New); AC-SEC-CUS-06-X-03 An attempt - when the status is changed : only the moves In progress to Submitted, and Submitted to Passed or Not passed, are accepted. (built in ST-CUS06-007-BE-11, Reuse StatusTransitionPolicy (LLD-EPIC-PLT-01)); AC-SEC-CUS-06-X-05 The stored score and result - when a request tries to change them after submit : no route allows it; only the platform's scoring writes them. (built in ST-CUS06-007-BE-07, New) |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS06-005-C05, TC-CUS06-005-P01, TC-CUS06-005-P02, TC-CUS06-005-P03, TC-CUS06-005-P04, TC-CUS06-005-P05, TC-CUS06-005-P06, TC-CUS06-005-P07, TC-CUS06-005-P08, TC-CUS06-005-S01). The security test TC-CUS06-005-S01 of AC-SEC-CUS-13-01 passes, and `@owasp A04 AC-SEC-CUS-13-01` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-005-BE-02 SubmitAnswersDto

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/customer-api/src/dtos/assessment/submit-answers.dto.ts` (new). Test file: `backend/apps/customer-api/src/dtos/assessment/submit-answers.dto.spec.ts`. |
| Classes and methods | SubmitAnswersDto: schema |
| What to do | **Call StrictValidationPipe** (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) for control A03; do not rebuild it.<br>`schema`:<br>1. Declare attemptId (path, UUID) and the list of answers: each has questionId and option 1, 2, 3 or null; the Idempotency-Key header is read by IdempotencyInterceptor.<br>2. Refuse an unknown field, a duplicate question and an option outside 1, 2, 3.<br>3. The list is compared with the stored answers inside the submit transaction; this class only checks the shape (AC-SEC-CUS-13-02). |
| Depends on | IdempotencyInterceptor (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03) |
| Test first | Cases TC-CUS06-005-S04. Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/apps/customer-api/src/dtos/assessment/submit-answers.dto.ts` |
| OWASP | A03 · AC-SEC-CUS-13-04 · A submit that lists a questionId not in the attempt, or an option outside 1 to 3 - when it is sent : it is refused and nothing is scored. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS06-005-S04). The security test TC-CUS06-005-S04 of AC-SEC-CUS-13-04 passes, and `@owasp A03 AC-SEC-CUS-13-04` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-005-BE-03 SubmitAttemptService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/assessment/src/services/submit-attempt.service.ts` (new). Test file: `backend/libs/assessment/src/services/submit-attempt.service.spec.ts`. |
| Classes and methods | SubmitAttemptService: submit |
| What to do | **Call BaseModel** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) for control A01; do not rebuild it.<br>**Call StatusTransitionPolicy** (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01) for control A04; do not rebuild it.<br>**Call TransactionHelper** (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01) for control A04; do not rebuild it.<br>**Call AuditWriter** (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01) for control A09; do not rebuild it.<br>`submit`:<br>1. TransactionHelper.run.<br>2. QuizAttemptRepository.lockOwned (row lock; control: two submits at the same moment without a key give one scoring, another customer's attempt gives 404).<br>3. Refuse unless the status is IN_PROGRESS: StatusTransitionPolicy.assertAllowed(AttemptTransitions.table, IN_PROGRESS, SUBMITTED) gives 409 for an already submitted attempt with another key (control).<br>4. Compare the body with the stored answers: a question not in the attempt is refused (control); the stored answers decide the score.<br>5. ScoringService.score.<br>6. PassMarkPolicy.isPassed with the pass mark copied at the start; set PASSED or NOT_PASSED (control: only allowed moves).<br>7. LessonRevisitBuilder.build and QuizAttemptLessonRepository.insertMany.<br>8. When passed and StageCompletionReaderPort.openStages is empty, call CertificateIssuerPort.issueIfEligible(attempt, trx).<br>9. AuditWriter.record with who, what, when, result (control).<br>10. Commit; any failure rolls everything back (ActionFailedException, control). |
| Depends on | TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); QuizAttemptRepository.lockOwned (ST-CUS06-007-BE-07); StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01); ScoringService.score (ST-CUS06-005-BE-04); PassMarkPolicy.isPassed (ST-CUS06-007-BE-14); LessonRevisitBuilder.build (ST-CUS06-005-BE-05); StageCompletionReaderPort.openStages (ST-CUS06-005-BE-08); CertificateIssuerPort.issueIfEligible (ST-CUS06-005-BE-10); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); AttemptTransitions.table (ST-CUS06-007-BE-11); QuizAttemptLessonRepository.insertMany (ST-CUS06-007-BE-09); ActionFailedException (LLD-EPIC-PLT-01, ST-PLT01-006-BE-07) |
| Test first | Cases TC-CUS06-005-J01, TC-CUS06-005-J02, TC-CUS06-005-J03, TC-CUS06-005-J04, TC-CUS06-005-J05, TC-CUS06-005-J06, TC-CUS06-005-J07, TC-CUS06-005-J08, TC-CUS06-005-S03, TC-CUS06-005-S05, TC-CUS06-005-S06, TC-CUS06-005-S07. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/services/submit-attempt.service.ts` |
| OWASP | A01, A04, A09 · AC-SEC-CUS-13-03; AC-SEC-CUS-13-05; AC-SEC-CUS-13-06; AC-SEC-CUS-13-07 · A submit for an attempt of another customer - when it is sent : it is refused and the attempt is not changed.; An attempt already Submitted - when a submit with another Idempotency-Key arrives : it is refused with the conflict error and the stored result is unchanged.; A submit - when it is scored : the scoring, the stored result and the audit record are written in one transaction; if a step fails, none is kept.; A submit - when it is stored : an audit entry with who, what, when and result is written. |
| Rollback test | Make the second write fail and show that the first is undone (one transaction); a supporting test that carries US-CUS06-005. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS06-005-J01, TC-CUS06-005-J02, TC-CUS06-005-J03, TC-CUS06-005-J04, TC-CUS06-005-J05, TC-CUS06-005-J06, TC-CUS06-005-J07, TC-CUS06-005-J08, TC-CUS06-005-S03, TC-CUS06-005-S05, TC-CUS06-005-S06, TC-CUS06-005-S07). The security test TC-CUS06-005-S03 of AC-SEC-CUS-13-03 passes, and `@owasp A04 AC-SEC-CUS-13-03` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS06-005-S05 of AC-SEC-CUS-13-05 passes, and `@owasp A01 AC-SEC-CUS-13-05` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS06-005-S06 of AC-SEC-CUS-13-06 passes, and `@owasp A04 AC-SEC-CUS-13-06` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS06-005-S07 of AC-SEC-CUS-13-07 passes, and `@owasp A09 AC-SEC-CUS-13-07` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-005-BE-04 ScoringService

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/assessment/src/services/scoring.service.ts` (new). Test file: `backend/libs/assessment/src/services/scoring.service.spec.ts`. |
| Classes and methods | ScoringService: score |
| What to do | **New control A04, built here:** The score shown on screen - when the device or the request is changed by the customer : the stored result and the certificate do not change, because the score was worked out on the server..<br>`score`:<br>1. QuestionReaderPort.keysFor(question versions of the attempt): the only place the right option is read.<br>2. Count answers equal to the key; skipped and empty count as wrong.<br>3. Return correct, wrong, skipped, total. The result is written once by QuizAttemptRepository.markSubmitted (update only where status is SUBMITTED, control: no other route writes the score). |
| Depends on | QuestionReaderPort.keysFor (ST-CUS06-005-BE-06); QuizAttemptRepository.markSubmitted (ST-CUS06-007-BE-07) |
| Test first | Cases TC-CUS06-005-S09, TC-CUS06-005-S10. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/services/scoring.service.ts` |
| OWASP | A04 · AC-SEC-CUS-14-04 · The score shown on screen - when the device or the request is changed by the customer : the stored result and the certificate do not change, because the score was worked out on the server. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS06-005-S09, TC-CUS06-005-S10). The security test TC-CUS06-005-S10 of AC-SEC-CUS-14-04 passes, and `@owasp A04 AC-SEC-CUS-14-04` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-005-BE-05 LessonRevisitBuilder

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/assessment/src/services/lesson-revisit-builder.service.ts` (new). Test file: `backend/libs/assessment/src/services/lesson-revisit-builder.service.spec.ts`. |
| Classes and methods | LessonRevisitBuilder: build |
| What to do | **New control A01, built here:** The lessons to look at again - when they are returned : only lesson ids and titles are given, never the right answers of the questions..<br>`build`: control Group the wrong and skipped questions by lesson id and count them; keep lesson ids and counts only, never the right answers. |
| Depends on | QuestionReaderPort.byVersions (ST-CUS06-005-BE-06) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS06-005. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/services/lesson-revisit-builder.service.ts` |
| OWASP | A01 · AC-SEC-CUS-15-03 · The lessons to look at again - when they are returned : only lesson ids and titles are given, never the right answers of the questions. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-005-BE-06 QuestionReaderPort

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/assessment/src/ports/question-reader.port.ts` (new). Test file: `backend/libs/assessment/src/ports/question-reader.port.spec.ts`. |
| Classes and methods | QuestionReaderPort: count, drawable, byVersions, keysFor |
| What to do | Contract of count: input, answer and refusals as in the register of LLD section 3 (Bound by PublishedQuestionAdapter over PublishedQuestionReader of EPIC-CNT-02; only ScoringService calls keysFor.).<br>`count`: Contract of drawable: input, answer and refusals as in the register of LLD section 3 (Bound by PublishedQuestionAdapter over PublishedQuestionReader of EPIC-CNT-02; only ScoringService calls keysFor.).<br>`drawable`: Contract of byVersions: input, answer and refusals as in the register of LLD section 3 (Bound by PublishedQuestionAdapter over PublishedQuestionReader of EPIC-CNT-02; only ScoringService calls keysFor.).<br>`byVersions`: Contract of keysFor: input, answer and refusals as in the register of LLD section 3 (Bound by PublishedQuestionAdapter over PublishedQuestionReader of EPIC-CNT-02; only ScoringService calls keysFor.). |
| Depends on | PublishedQuestionAdapter (ST-CUS06-005-BE-07); ScoringService (ST-CUS06-005-BE-04) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-CUS06-005. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/ports/question-reader.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-005-BE-07 PublishedQuestionAdapter

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/assessment/src/adapters/published-question.adapter.ts` (new). Test file: `backend/libs/assessment/src/adapters/published-question.adapter.spec.ts`. |
| Classes and methods | PublishedQuestionAdapter: count, drawable, byVersions, keysFor |
| What to do | `count`: Call PublishedQuestionReader.count with the tenant and the allowed vehicle types; return the number only.<br>`drawable`: Call PublishedQuestionReader.drawable with the vehicle types and the ids already seen by the customer; return ids and versions, no answer data.<br>`byVersions`: Call PublishedQuestionReader.byVersions with the versions stored at the start of the attempt; return text, options and picture reference, never the correct option.<br>`keysFor`:<br>1. Call PublishedQuestionReader.keysFor with the versions of the attempt; return a map questionId to correct position.<br>2. Only ScoringService.score calls this method; the result is never logged or returned (AC-SEC-CUS-06-X-04). |
| Depends on | ScoringService.score (ST-CUS06-005-BE-04) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS06-005. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/adapters/published-question.adapter.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-005-BE-08 StageCompletionReaderPort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/assessment/src/ports/stage-completion-reader.port.ts` (new). Test file: `backend/libs/assessment/src/ports/stage-completion-reader.port.spec.ts`. |
| Classes and methods | StageCompletionReaderPort: openStages |
| What to do | Contract of openStages: input, answer and refusals as in the register of LLD section 3 (Implemented by the programme epic (API-PRG-06); the certificate epic reads it too.). |
| Depends on | none (can start at once) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-CUS06-005. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/ports/stage-completion-reader.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-005-BE-09 LessonTitleReaderPort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/assessment/src/ports/lesson-title-reader.port.ts` (new). Test file: `backend/libs/assessment/src/ports/lesson-title-reader.port.spec.ts`. |
| Classes and methods | LessonTitleReaderPort: titles |
| What to do | Contract of titles: input, answer and refusals as in the register of LLD section 3 (owner epic). |
| Depends on | none (can start at once) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-CUS06-005. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/ports/lesson-title-reader.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-005-BE-10 CertificateIssuerPort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/assessment/src/ports/certificate-issuer.port.ts` (new). Test file: `backend/libs/assessment/src/ports/certificate-issuer.port.spec.ts`. |
| Classes and methods | CertificateIssuerPort: issueIfEligible, currentFor |
| What to do | Contract of issueIfEligible: input, answer and refusals as in the register of LLD section 3 (Implemented by CertificateIssueService of the certificate epic; called inside the submit transaction.).<br>`issueIfEligible`: Contract of currentFor: input, answer and refusals as in the register of LLD section 3 (Implemented by CertificateIssueService of the certificate epic; called inside the submit transaction.). |
| Depends on | none (can start at once) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-CUS06-005. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/ports/certificate-issuer.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-005-BE-11 AssessmentPortStandIns

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/assessment/src/ports/assessment-ports.fakes.ts` (new). Test file: `backend/libs/assessment/src/ports/assessment-ports.fakes.spec.ts`. |
| Classes and methods | AssessmentPortStandIns: questionReader, stageCompletion, lessonTitles, certificateIssuer, fileAddress |
| What to do | `questionReader`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`stageCompletion`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`lessonTitles`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`certificateIssuer`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`fileAddress`: Behave as the real class will, from the values given to seed(); keep everything in memory. |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-CUS06-005. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/ports/assessment-ports.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-005-BE-12 AttemptSubmittedException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/assessment/src/errors/attempt-submitted.exception.ts` (new). Test file: `backend/libs/assessment/src/errors/attempt-submitted.exception.spec.ts`. |
| Classes and methods | AttemptSubmittedException: toBody |
| What to do | `toBody`: Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Cases TC-CUS06-005-S03. Unit test: the error body holds the standard code and message and no personal data. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/errors/attempt-submitted.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS06-005-S03). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS06-005-BE-01 | AC-US-CUS06-005-01, AC-US-CUS06-005-02, AC-US-CUS06-005-03, AC-US-CUS06-005-04, AC-US-CUS06-005-05, AC-US-CUS06-005-06, AC-US-CUS06-005-07, AC-US-CUS06-005-08, AC-US-CUS06-005-09 | TC-CUS06-005-P01, TC-CUS06-005-P02, TC-CUS06-005-P03, TC-CUS06-005-P04, TC-CUS06-005-P05, TC-CUS06-005-P06, TC-CUS06-005-P07, TC-CUS06-005-P08, TC-CUS06-005-S01, TC-CUS06-005-C05 | `backend/apps/customer-api/src/controllers/assessment/assessment.controller.ts` | section 6, slice 5 |
| ST-CUS06-005-BE-02 | AC-US-CUS06-005-12 | TC-CUS06-005-S04 | `backend/apps/customer-api/src/dtos/assessment/submit-answers.dto.ts` | section 6, slice 5 |
| ST-CUS06-005-BE-03 | AC-US-CUS06-005-01, AC-US-CUS06-005-02, AC-US-CUS06-005-03, AC-US-CUS06-005-04, AC-US-CUS06-005-05, AC-US-CUS06-005-06, AC-US-CUS06-005-07, AC-US-CUS06-005-08, AC-US-CUS06-005-11, AC-US-CUS06-005-13, AC-US-CUS06-005-14, AC-US-CUS06-005-15 | TC-CUS06-005-J01, TC-CUS06-005-J02, TC-CUS06-005-J03, TC-CUS06-005-J04, TC-CUS06-005-J05, TC-CUS06-005-J06, TC-CUS06-005-J07, TC-CUS06-005-J08, TC-CUS06-005-S03, TC-CUS06-005-S05, TC-CUS06-005-S06, TC-CUS06-005-S07 | `backend/libs/assessment/src/services/submit-attempt.service.ts` | section 6, slice 5 |
| ST-CUS06-005-BE-04 | AC-US-CUS06-005-17, AC-US-CUS06-005-18 | TC-CUS06-005-S09, TC-CUS06-005-S10 | `backend/libs/assessment/src/services/scoring.service.ts` | section 6, slice 5 |
| ST-CUS06-005-BE-05 | - | - | `backend/libs/assessment/src/services/lesson-revisit-builder.service.ts` | section 6, slice 5 |
| ST-CUS06-005-BE-06 | - | - | `backend/libs/assessment/src/ports/question-reader.port.ts` | section 6, slice 5 |
| ST-CUS06-005-BE-07 | - | - | `backend/libs/assessment/src/adapters/published-question.adapter.ts` | section 6, slice 5 |
| ST-CUS06-005-BE-08 | - | - | `backend/libs/assessment/src/ports/stage-completion-reader.port.ts` | section 6, slice 5 |
| ST-CUS06-005-BE-09 | - | - | `backend/libs/assessment/src/ports/lesson-title-reader.port.ts` | section 6, slice 5 |
| ST-CUS06-005-BE-10 | - | - | `backend/libs/assessment/src/ports/certificate-issuer.port.ts` | section 6, slice 5 |
| ST-CUS06-005-BE-11 | - | - | `backend/libs/assessment/src/ports/assessment-ports.fakes.ts` | section 6, slice 5 |
| ST-CUS06-005-BE-12 | AC-US-CUS06-005-11 | TC-CUS06-005-S03 | `backend/libs/assessment/src/errors/attempt-submitted.exception.ts` | section 6, slice 5 |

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
| TBD-CUS06-05 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-06-assessment-v0.1.md, the story and the pseudo-code. |
