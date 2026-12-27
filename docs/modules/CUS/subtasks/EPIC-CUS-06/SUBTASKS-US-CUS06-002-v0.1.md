# Sub-tasks · US-CUS06-002 Platform draws the questions and starts an attempt

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS06-002** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS06-002 Platform draws the questions and starts an attempt |
| Epic | EPIC-CUS-06 (Assessment: quiz, hazard check, scoring and awareness check) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-CUS-06-assessment-v0.1.md, slice 2; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 5 |
| Acceptance criteria | 10 (5 security) |
| Contracts | API-ASM-02 |
| Items decided later (TBD) | TBD-CUS06-01 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS06-002-01 | AC-CUS-11-04 | Given a customer with no attempt in progress, when they start the quiz (API-ASM-02), then a new attempt starts, earlier answers of any unsubmitted attempt are cleared and the first question is returned. | TC-CUS06-002-J01 | TC-CUS06-002-P01 | ST-CUS06-002-BE-01, ST-CUS06-002-BE-02 |
| AC-US-CUS06-002-02 | AC-CUS-11-07 | Given a customer with saved answers, when they tap Start again, then the old unsubmitted attempt is closed, a new draw is made and question 1 opens with no answers. | TC-CUS06-002-J02 | TC-CUS06-002-P02 | ST-CUS06-002-BE-01, ST-CUS06-002-BE-02 |
| AC-US-CUS06-002-03 | AC-CUS-12-16 | Given a new attempt, when the questions are drawn, then no question appears twice in the same attempt and all come from published questions of the tenant and the vehicle types switched on. | TC-CUS06-002-J03 | TC-CUS06-002-P03 | ST-CUS06-002-BE-01, ST-CUS06-002-BE-02 |
| {blue}AC-US-CUS06-002-04{/blue} | AC-CUS-12-17 | {blue}Given a retry, when the questions are drawn, then questions the customer has not seen in earlier attempts are preferred.{/blue} | TC-CUS06-002-J04 | TC-CUS06-002-P04 | ST-CUS06-002-BE-01, ST-CUS06-002-BE-02 |
| AC-US-CUS06-002-05 | AC-CUS-15-05 | Given tries are left, when the customer starts again after a result, then a new attempt is drawn and earlier answers are cleared. | TC-CUS06-002-J05 | TC-CUS06-002-P05 | ST-CUS06-002-BE-01, ST-CUS06-002-BE-02 |
| AC-US-CUS06-002-06 | AC-SEC-CUS-11-03 | Given a customer who taps Start the quiz twice quickly, when both calls arrive with the same Idempotency-Key, then only one attempt is created. | TC-CUS06-002-S01 (security) | - | ST-CUS06-002-BE-01, ST-CUS06-002-BE-02 |
| AC-US-CUS06-002-07 | AC-SEC-CUS-11-04 | Given more start calls than the stated rate, when the limit is passed, then they are refused with the standard error. | TC-CUS06-002-S02 (security) | - | ST-CUS06-002-BE-01 |
| AC-US-CUS06-002-08 | AC-SEC-CUS-12-01 | Given an attempt, when the questions are returned (API-ASM-02, API-ASM-03), then the response holds the question text, picture and options only, never the correct answer, the reason or a score, before submit. | TC-CUS06-002-S03 (security) | - | ST-CUS06-002-BE-03, ST-CUS06-002-BE-04 |
| AC-US-CUS06-002-09 | AC-SEC-CUS-15-01 | Given the tenant has set a limit of tries and it is reached, when the customer calls API-ASM-02 directly, then it is refused with the conflict error and no attempt is created. | TC-CUS06-002-S04 (security) | - | ST-CUS06-002-BE-02, ST-CUS06-002-BE-05 |
| AC-US-CUS06-002-10 | AC-SEC-CUS-15-04 | Given repeated retry calls in a short time beyond the stated rate, when the limit is passed, then they are refused with the standard error. | TC-CUS06-002-S05 (security) | - | ST-CUS06-002-BE-01 |

| Contract | Contract check | Card |
|---|---|---|
| API-ASM-02 | TC-CUS06-002-C02 | ST-CUS06-002-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AuditWriter | ST-PLT01-012-BE-01 | ST-CUS06-002-BE-02 |
| IdempotencyInterceptor | ST-PLT01-005-BE-03 | ST-CUS06-002-BE-01 |
| NoStoreInterceptor | ST-PLT01-011-BE-05 | ST-CUS06-002-BE-01 |
| RateLimitGuard | ST-PLT01-007-BE-02 | ST-CUS06-002-BE-01 |
| ResponseMapper | ST-PLT01-011-BE-04 | ST-CUS06-002-BE-04 |
| SecureRandom | ST-PLT01-008-BE-01 | ST-CUS06-002-BE-03 |
| SessionGuard | ST-PLT01-010-BE-08 | ST-CUS06-002-BE-01 |
| StandardErrorFilter | ST-PLT01-011-BE-06 | ST-CUS06-002-BE-01 |
| StatusTransitionPolicy | ST-PLT01-005-BE-01 | ST-CUS06-002-BE-02 |
| TransactionHelper | ST-PLT01-006-BE-01 | ST-CUS06-002-BE-02 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| NotEnoughQuestionsException | ST-CUS06-001-BE-04 | ST-CUS06-002-BE-03 |
| QuestionReaderPort | ST-CUS06-005-BE-06 | ST-CUS06-002-BE-02 |
| ResultTransformer | ST-CUS06-006-BE-02 | ST-CUS06-002-BE-01 |
| ResultService | ST-CUS06-006-BE-03 | ST-CUS06-002-BE-01 |
| QuizAttemptRepository | ST-CUS06-007-BE-07 | ST-CUS06-002-BE-02 |
| QuizAnswerRepository | ST-CUS06-007-BE-08 | ST-CUS06-002-BE-02 |
| AttemptTransitions | ST-CUS06-007-BE-11 | ST-CUS06-002-BE-02 |
| AssessmentSettingsReader | ST-CUS06-007-BE-13 | ST-CUS06-002-BE-02 |
| RetryPolicy | ST-CUS06-007-BE-15 | ST-CUS06-002-BE-02 |

## 4. Work order (test first)

Start with card ST-CUS06-002-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS06-002-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS06-002-BE-05 | TC-CUS06-002-S04 | TriesUsedException: toBody |
| 2 | ST-CUS06-002-BE-02 | TC-CUS06-002-J01, TC-CUS06-002-J02, TC-CUS06-002-J03, TC-CUS06-002-J04, TC-CUS06-002-J05, TC-CUS06-002-S01, TC-CUS06-002-S04 | QuizDrawService: start |
| 3 | ST-CUS06-002-BE-03 | TC-CUS06-002-S03 | QuestionPicker: pick |
| 4 | ST-CUS06-002-BE-04 | TC-CUS06-002-S03 | AttemptTransformer: toStartView, toAttemptView |
| 5 | ST-CUS06-002-BE-01 | TC-CUS06-002-P01, TC-CUS06-002-P02, TC-CUS06-002-P03, TC-CUS06-002-P04, TC-CUS06-002-P05, TC-CUS06-002-S01, TC-CUS06-002-S02, TC-CUS06-002-S05, TC-CUS06-002-C02 | AssessmentController: startAttempt |

## 5. The sub-tasks

### ST-CUS06-002-BE-01 AssessmentController

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/customer-api/src/controllers/assessment/assessment.controller.ts` (extend). Test file: `backend/apps/customer-api/src/controllers/assessment/assessment.controller.spec.ts`. |
| Classes and methods | AssessmentController: startAttempt |
| What to do | **Call IdempotencyInterceptor** (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03) for control A04; do not rebuild it.<br>**Call RateLimitGuard** (LLD-EPIC-PLT-01, ST-PLT01-007-BE-02) for control A04; do not rebuild it.<br>**Call RateLimitGuard** (LLD-EPIC-PLT-01, ST-PLT01-007-BE-02) for control A04; do not rebuild it.<br>`getResult`:<br>1. SessionGuard and RateLimitGuard; the route carries NoStoreInterceptor (control: result is not stored by browsers or proxies).<br>2. ResultService.read.<br>3. ResultTransformer.toView.<br>4. Any failure goes through StandardErrorFilter (control: standard body, no stack, query or path).<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | IdempotencyInterceptor (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); RateLimitGuard (LLD-EPIC-PLT-01, ST-PLT01-007-BE-02); QuizDrawService.start (ST-CUS06-002-BE-02); SessionGuard (LLD-EPIC-PLT-01, ST-PLT01-010-BE-08); NoStoreInterceptor (LLD-EPIC-PLT-01, ST-PLT01-011-BE-05); ResultService.read (ST-CUS06-006-BE-03); ResultTransformer.toView (ST-CUS06-006-BE-02); StandardErrorFilter (LLD-EPIC-PLT-01, ST-PLT01-011-BE-06); AttemptTransformer (ST-CUS06-002-BE-04) |
| Test first | Cases TC-CUS06-002-C02, TC-CUS06-002-P01, TC-CUS06-002-P02, TC-CUS06-002-P03, TC-CUS06-002-P04, TC-CUS06-002-P05, TC-CUS06-002-S01, TC-CUS06-002-S02, TC-CUS06-002-S05. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/apps/customer-api/src/controllers/assessment/assessment.controller.ts` |
| OWASP | A04 · AC-SEC-CUS-11-03; AC-SEC-CUS-11-04; AC-SEC-CUS-15-04 · A customer who taps Start the quiz twice quickly - when both calls arrive with the same Idempotency-Key : only one attempt is created.; More start calls than the stated rate - when the limit is passed : they are refused with the standard error.; Repeated retry calls in a short time beyond the stated rate - when the limit is passed : they are refused with the standard error. |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS06-002-C02, TC-CUS06-002-P01, TC-CUS06-002-P02, TC-CUS06-002-P03, TC-CUS06-002-P04, TC-CUS06-002-P05, TC-CUS06-002-S01, TC-CUS06-002-S02, TC-CUS06-002-S05). The security test TC-CUS06-002-S01 of AC-SEC-CUS-11-03 passes, and `@owasp A04 AC-SEC-CUS-11-03` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS06-002-S02 of AC-SEC-CUS-11-04 passes, and `@owasp A04 AC-SEC-CUS-11-04` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS06-002-S05 of AC-SEC-CUS-15-04 passes, and `@owasp A04 AC-SEC-CUS-15-04` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-002-BE-02 QuizDrawService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/assessment/src/services/quiz-draw.service.ts` (new). Test file: `backend/libs/assessment/src/services/quiz-draw.service.spec.ts`. |
| Classes and methods | QuizDrawService: start |
| What to do | **New control A04, built here:** The tenant has set a limit of tries and it is reached - when the customer calls API-ASM-02 directly : it is refused with the conflict error and no attempt is created..<br>`start`:<br>1. AssessmentSettingsReader.read.<br>2. RetryPolicy.assertTriesLeft with QuizAttemptRepository.countUsed (control: limit reached means TriesUsedException 409 and no attempt is created, even when the call is made directly).<br>3. QuestionReaderPort.drawable for the tenant, vehicle types and the customer's language.<br>4. QuestionPicker.pick with the questions seen in earlier attempts (QuizAnswerRepository.seenQuestionIds) so unseen ones come first.<br>5. Inside TransactionHelper.run: QuizAttemptRepository.close of any unsubmitted attempt (StatusTransitionPolicy.assertAllowed with AttemptTransitions.table), QuizAnswerRepository.clearForAttempt, QuizAttemptRepository.insert with pass mark and question count copied from the settings, QuizAnswerRepository.insertDrawn with the question versions, AuditWriter.record.<br>6. Return the questions. |
| Depends on | AssessmentSettingsReader.read (ST-CUS06-007-BE-13); RetryPolicy.assertTriesLeft (ST-CUS06-007-BE-15); QuestionReaderPort.drawable (ST-CUS06-005-BE-06); QuestionPicker.pick (ST-CUS06-002-BE-03); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); QuizAttemptRepository.countUsed (ST-CUS06-007-BE-07); TriesUsedException (ST-CUS06-002-BE-05); QuizAnswerRepository.seenQuestionIds (ST-CUS06-007-BE-08); AttemptTransitions.table (ST-CUS06-007-BE-11) |
| Test first | Cases TC-CUS06-002-J01, TC-CUS06-002-J02, TC-CUS06-002-J03, TC-CUS06-002-J04, TC-CUS06-002-J05, TC-CUS06-002-S01, TC-CUS06-002-S04. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/services/quiz-draw.service.ts` |
| OWASP | A04 · AC-SEC-CUS-15-01 · The tenant has set a limit of tries and it is reached - when the customer calls API-ASM-02 directly : it is refused with the conflict error and no attempt is created. |
| Rollback test | Make the second write fail and show that the first is undone (one transaction); a supporting test that carries US-CUS06-002. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS06-002-J01, TC-CUS06-002-J02, TC-CUS06-002-J03, TC-CUS06-002-J04, TC-CUS06-002-J05, TC-CUS06-002-S01, TC-CUS06-002-S04). The security test TC-CUS06-002-S04 of AC-SEC-CUS-15-01 passes, and `@owasp A04 AC-SEC-CUS-15-01` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-002-BE-03 QuestionPicker

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/assessment/src/services/question-picker.service.ts` (new). Test file: `backend/libs/assessment/src/services/question-picker.service.spec.ts`. |
| Classes and methods | QuestionPicker: pick |
| What to do | `pick`: Shuffle the unseen candidates with SecureRandom, then the seen ones; take the number set; no question twice. When fewer candidates than the number set remain, throw NotEnoughQuestionsException. |
| Depends on | SecureRandom.bytes (LLD-EPIC-PLT-01, ST-PLT01-008-BE-01); NotEnoughQuestionsException (ST-CUS06-001-BE-04) |
| Test first | Cases TC-CUS06-002-S03. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/services/question-picker.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS06-002-S03). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-002-BE-04 AttemptTransformer

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/customer-api/src/transformer/assessment/attempt.transformer.ts` (new). Test file: `backend/apps/customer-api/src/transformer/assessment/attempt.transformer.spec.ts`. |
| Classes and methods | AttemptTransformer: toStartView, toAttemptView |
| What to do | **Call ResponseMapper** (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) for control A01; do not rebuild it.<br>`toStartView`: control Build each question as text, picture address and options with their position only; the shape has no field for the right option, the reason or a score (ResponseMapper.map).<br>`toAttemptView`: control Build each question as text, picture address and options with their position only; the shape has no field for the right option, the reason or a score (ResponseMapper.map). |
| Depends on | ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) |
| Test first | Cases TC-CUS06-002-S03. Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/apps/customer-api/src/transformer/assessment/attempt.transformer.ts` |
| OWASP | A01 · AC-SEC-CUS-12-01 · An attempt - when the questions are returned (API-ASM-02, API-ASM-03) : the response holds the question text, picture and options only, never the correct answer, the reason or a score, before submit. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS06-002-S03). The security test TC-CUS06-002-S03 of AC-SEC-CUS-12-01 passes, and `@owasp A01 AC-SEC-CUS-12-01` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-002-BE-05 TriesUsedException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/assessment/src/errors/tries-used.exception.ts` (new). Test file: `backend/libs/assessment/src/errors/tries-used.exception.spec.ts`. |
| Classes and methods | TriesUsedException: toBody |
| What to do | `toBody`: Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Cases TC-CUS06-002-S04. Unit test: the error body holds the standard code and message and no personal data. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/errors/tries-used.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS06-002-S04). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS06-002-BE-01 | AC-US-CUS06-002-01, AC-US-CUS06-002-02, AC-US-CUS06-002-03, {blue}AC-US-CUS06-002-04, AC-US-CUS06-002-05, AC-US-CUS06-002-06, AC-US-CUS06-002-07, AC-US-CUS06-002-10 | TC-CUS06-002-P01, TC-CUS06-002-P02, TC-CUS06-002-P03, TC-CUS06-002-P04, TC-CUS06-002-P05, TC-CUS06-002-S01, TC-CUS06-002-S02, TC-CUS06-002-S05, TC-CUS06-002-C02 | `backend/apps/customer-api/src/controllers/assessment/assessment.controller.ts` | section 6, slice 2 |
| ST-CUS06-002-BE-02 | AC-US-CUS06-002-01, AC-US-CUS06-002-02, AC-US-CUS06-002-03, {blue}AC-US-CUS06-002-04, AC-US-CUS06-002-05, AC-US-CUS06-002-06, AC-US-CUS06-002-09 | TC-CUS06-002-J01, TC-CUS06-002-J02, TC-CUS06-002-J03, TC-CUS06-002-J04, TC-CUS06-002-J05, TC-CUS06-002-S01, TC-CUS06-002-S04 | `backend/libs/assessment/src/services/quiz-draw.service.ts` | section 6, slice 2 |
| ST-CUS06-002-BE-03 | AC-US-CUS06-002-08 | TC-CUS06-002-S03 | `backend/libs/assessment/src/services/question-picker.service.ts` | section 6, slice 2 |
| ST-CUS06-002-BE-04 | AC-US-CUS06-002-08 | TC-CUS06-002-S03 | `backend/apps/customer-api/src/transformer/assessment/attempt.transformer.ts` | section 6, slice 2 |
| ST-CUS06-002-BE-05 | AC-US-CUS06-002-09 | TC-CUS06-002-S04 | `backend/libs/assessment/src/errors/tries-used.exception.ts` | section 6, slice 2 |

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
| TBD-CUS06-01 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-06-assessment-v0.1.md, the story and the pseudo-code. |
