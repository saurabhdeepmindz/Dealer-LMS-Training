# Sub-tasks · US-CUS06-004 Platform saves or skips one answer as soon as it is given

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS06-004** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS06-004 Platform saves or skips one answer as soon as it is given |
| Epic | EPIC-CUS-06 (Assessment: quiz, hazard check, scoring and awareness check) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-CUS-06-assessment-v0.1.md, slice 4; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 6 |
| Acceptance criteria | 10 (5 security) |
| Contracts | API-ASM-04 |
| Items decided later (TBD) | TBD-CUS06-04 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS06-004-01 | AC-CUS-12-07 | Given a customer taps an option, when it is chosen, then the answer is saved (API-ASM-04). | TC-CUS06-004-J01 | TC-CUS06-004-P01 | ST-CUS06-004-BE-01, ST-CUS06-004-BE-04 |
| AC-US-CUS06-004-02 | AC-CUS-12-10 | Given an option is chosen, when the customer taps another option, then the saved answer is replaced. | TC-CUS06-004-J02 | TC-CUS06-004-P02 | ST-CUS06-004-BE-01, ST-CUS06-004-BE-04 |
| AC-US-CUS06-004-03 | AC-CUS-12-12 | Given a question, when the customer skips it, then it is saved as skipped (answer empty). | TC-CUS06-004-J03 | TC-CUS06-004-P03 | ST-CUS06-004-BE-01, ST-CUS06-004-BE-04 |
| AC-US-CUS06-004-04 | AC-CUS-12-13 | Given a skipped question, when it is opened again, then the customer may still choose an option before Submit. | TC-CUS06-004-J04 | TC-CUS06-004-P04 | ST-CUS06-004-BE-01, ST-CUS06-004-BE-04 |
| {blue}AC-US-CUS06-004-05{/blue} | AC-CUS-12-19 | {blue}Given the correct answer is stored as the position of the option (1, 2 or 3), when a tenant later switches on shuffling of options, then the option marked right in the store is still the one scored as right.{/blue} | TC-CUS06-004-J05 | TC-CUS06-004-P05 | ST-CUS06-004-BE-01, ST-CUS06-004-BE-04 |
| AC-US-CUS06-004-06 | AC-SEC-CUS-12-02 | Given an attempt of customer A, when customer B calls API-ASM-03 or API-ASM-04 with that attemptId, then the call is refused and nothing is returned or saved. | TC-CUS06-004-S01 (security) | - | ST-CUS06-004-BE-04 |
| AC-US-CUS06-004-07 | AC-SEC-CUS-12-03 | Given a signed-in customer, when they save an answer for a questionId that is not part of the attempt, then it is refused and nothing is saved. | TC-CUS06-004-S02 (security) | - | ST-CUS06-004-BE-04, ST-CUS06-004-BE-06 |
| AC-US-CUS06-004-08 | AC-SEC-CUS-12-04 | Given an answer with a wrong type, an option number outside 1 to 3 or a missing field, when it is sent to API-ASM-04, then the server refuses it with the standard error naming the field. | TC-CUS06-004-S03 (security) | - | ST-CUS06-004-BE-02 |
| AC-US-CUS06-004-09 | AC-SEC-CUS-12-06 | Given an attempt that is already submitted, when an answer is saved to it, then the call is refused and the stored answers are unchanged. | TC-CUS06-004-S04 (security) | - | ST-CUS06-004-BE-04, ST-CUS06-004-BE-05 |
| AC-US-CUS06-004-10 | AC-SEC-CUS-12-08 | Given an answer request without a valid session, when it is sent, then it is refused and the refusal is written to the security log. | TC-CUS06-004-S05 (security) | - | ST-CUS06-004-BE-01 |

| Contract | Contract check | Card |
|---|---|---|
| API-ASM-04 | TC-CUS06-004-C04 | ST-CUS06-004-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| IdempotencyInterceptor | ST-PLT01-005-BE-03 | ST-CUS06-004-BE-01 |
| NoStoreInterceptor | ST-PLT01-011-BE-05 | ST-CUS06-004-BE-01 |
| RateLimitGuard | ST-PLT01-007-BE-02 | ST-CUS06-004-BE-01 |
| ResponseMapper | ST-PLT01-011-BE-04 | ST-CUS06-004-BE-03 |
| SessionGuard | ST-PLT01-010-BE-08 | ST-CUS06-004-BE-01 |
| StandardErrorFilter | ST-PLT01-011-BE-06 | ST-CUS06-004-BE-01 |
| StatusTransitionPolicy | ST-PLT01-005-BE-01 | ST-CUS06-004-BE-04 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-CUS06-004-BE-01, ST-CUS06-004-BE-02 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| AttemptService | ST-CUS06-003-BE-03 | ST-CUS06-004-BE-01 |
| ResultTransformer | ST-CUS06-006-BE-02 | ST-CUS06-004-BE-01 |
| ResultService | ST-CUS06-006-BE-03 | ST-CUS06-004-BE-01 |
| QuizAttemptRepository | ST-CUS06-007-BE-07 | ST-CUS06-004-BE-04 |
| QuizAnswerRepository | ST-CUS06-007-BE-08 | ST-CUS06-004-BE-04 |
| AttemptTransitions | ST-CUS06-007-BE-11 | ST-CUS06-004-BE-04 |

## 4. Work order (test first)

Start with card ST-CUS06-004-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS06-004-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS06-004-BE-05 | TC-CUS06-004-S04 | AttemptClosedException: toBody |
| 2 | ST-CUS06-004-BE-06 | TC-CUS06-004-S02 | QuestionNotInAttemptException: toBody |
| 3 | ST-CUS06-004-BE-04 | TC-CUS06-004-J01, TC-CUS06-004-J02, TC-CUS06-004-J03, TC-CUS06-004-J04, TC-CUS06-004-J05, TC-CUS06-004-S01, TC-CUS06-004-S02, TC-CUS06-004-S04 | AttemptService: saveAnswer |
| 4 | ST-CUS06-004-BE-02 | TC-CUS06-004-S03 | SaveAnswerDto: schema |
| 5 | ST-CUS06-004-BE-03 | supporting unit test | AnswerTransformer: toView |
| 6 | ST-CUS06-004-BE-01 | TC-CUS06-004-P01, TC-CUS06-004-P02, TC-CUS06-004-P03, TC-CUS06-004-P04, TC-CUS06-004-P05, TC-CUS06-004-S05, TC-CUS06-004-C04 | AssessmentController: saveAnswer |

## 5. The sub-tasks

### ST-CUS06-004-BE-01 AssessmentController

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/customer-api/src/controllers/assessment/assessment.controller.ts` (extend). Test file: `backend/apps/customer-api/src/controllers/assessment/assessment.controller.spec.ts`. |
| Classes and methods | AssessmentController: saveAnswer |
| What to do | `getResult`:<br>1. SessionGuard and RateLimitGuard; the route carries NoStoreInterceptor (control: result is not stored by browsers or proxies).<br>2. ResultService.read.<br>3. ResultTransformer.toView.<br>4. Any failure goes through StandardErrorFilter (control: standard body, no stack, query or path).<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | SessionGuard (LLD-EPIC-PLT-01, ST-PLT01-010-BE-08); StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01); IdempotencyInterceptor (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); RateLimitGuard (LLD-EPIC-PLT-01, ST-PLT01-007-BE-02); AttemptService.saveAnswer (ST-CUS06-003-BE-03); NoStoreInterceptor (LLD-EPIC-PLT-01, ST-PLT01-011-BE-05); ResultService.read (ST-CUS06-006-BE-03); ResultTransformer.toView (ST-CUS06-006-BE-02); StandardErrorFilter (LLD-EPIC-PLT-01, ST-PLT01-011-BE-06); SaveAnswerDto (ST-CUS06-004-BE-02); AnswerTransformer (ST-CUS06-004-BE-03) |
| Test first | Cases TC-CUS06-004-C04, TC-CUS06-004-P01, TC-CUS06-004-P02, TC-CUS06-004-P03, TC-CUS06-004-P04, TC-CUS06-004-P05, TC-CUS06-004-S05. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/apps/customer-api/src/controllers/assessment/assessment.controller.ts` |
| OWASP | A04, A07 · AC-SEC-CUS-12-06; AC-SEC-CUS-12-08 · Also proved here, built in another card: AC-SEC-CUS-12-06 An attempt that is already submitted - when an answer is saved to it : the call is refused and the stored answers are unchanged. (built in ST-CUS06-007-BE-11, Reuse StatusTransitionPolicy (LLD-EPIC-PLT-01)); AC-SEC-CUS-12-08 An answer request without a valid session - when it is sent : it is refused and the refusal is written to the security log. (built in ST-CUS06-003-BE-01, Reuse SessionGuard (LLD-EPIC-PLT-01)) |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS06-004-C04, TC-CUS06-004-P01, TC-CUS06-004-P02, TC-CUS06-004-P03, TC-CUS06-004-P04, TC-CUS06-004-P05, TC-CUS06-004-S05). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-004-BE-02 SaveAnswerDto

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/customer-api/src/dtos/assessment/save-answer.dto.ts` (new). Test file: `backend/apps/customer-api/src/dtos/assessment/save-answer.dto.spec.ts`. |
| Classes and methods | SaveAnswerDto: schema |
| What to do | **Call StrictValidationPipe** (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) for control A03; do not rebuild it.<br>`schema`:<br>1. Declare attemptId (path, UUID), questionId or number, and option as 1, 2, 3 or null; null means the question is skipped.<br>2. An unknown field or an option outside 1, 2, 3 is refused with the standard 422 body (StrictValidationPipe).<br>3. Whether the question belongs to the attempt is checked by the service (QuestionNotInAttemptException), not here. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01); QuestionNotInAttemptException (ST-CUS06-004-BE-06) |
| Test first | Cases TC-CUS06-004-S03. Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/apps/customer-api/src/dtos/assessment/save-answer.dto.ts` |
| OWASP | A03 · AC-SEC-CUS-12-04 · An answer with a wrong type, an option number outside 1 to 3 or a missing field - when it is sent to API-ASM-04 : the server refuses it with the standard error naming the field. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS06-004-S03). The security test TC-CUS06-004-S03 of AC-SEC-CUS-12-04 passes, and `@owasp A03 AC-SEC-CUS-12-04` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-004-BE-03 AnswerTransformer

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/apps/customer-api/src/transformer/assessment/answer.transformer.ts` (new). Test file: `backend/apps/customer-api/src/transformer/assessment/answer.transformer.spec.ts`. |
| Classes and methods | AnswerTransformer: toView |
| What to do | `toView`:<br>1. Call ResponseMapper.map with the shape: questionId, number, option (or skipped), answeredCount, skippedCount.<br>2. Never add a right or wrong message, the correct option or any score (FR-027.8; right-answer display is not in the contract, TBD-CUS06-04). |
| Depends on | ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) |
| Test first | Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. No case id of its own: it carries US-CUS06-004. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/apps/customer-api/src/transformer/assessment/answer.transformer.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-004-BE-04 AttemptService

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/assessment/src/services/attempt.service.ts` (extend). Test file: `backend/libs/assessment/src/services/attempt.service.spec.ts`. |
| Classes and methods | AttemptService: saveAnswer |
| What to do | **New control A01, built here:** A signed-in customer - when they save an answer for a questionId that is not part of the attempt : it is refused and nothing is saved..<br>`saveAnswer`:<br>1. QuizAttemptRepository.findOwned (another customer's attempt gives 404, control).<br>2. StatusTransitionPolicy.assertAllowed is not used for a move here, but the attempt must be IN_PROGRESS: otherwise AttemptClosedException 409 and the stored answers stay unchanged (control).<br>3. QuizAnswerRepository.upsert; a question that is not a row of this attempt gives QuestionNotInAttemptException 404 (control).<br>4. Return the saved state; no right or wrong message. |
| Depends on | QuizAttemptRepository.findOwned (ST-CUS06-007-BE-07); QuizAnswerRepository.upsert (ST-CUS06-007-BE-08); AttemptTransitions.table (ST-CUS06-007-BE-11); StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01); AttemptClosedException (ST-CUS06-004-BE-05); QuestionNotInAttemptException (ST-CUS06-004-BE-06) |
| Test first | Cases TC-CUS06-004-J01, TC-CUS06-004-J02, TC-CUS06-004-J03, TC-CUS06-004-J04, TC-CUS06-004-J05, TC-CUS06-004-S01, TC-CUS06-004-S02, TC-CUS06-004-S04. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/services/attempt.service.ts` |
| OWASP | A01 · AC-SEC-CUS-12-02; AC-SEC-CUS-12-03 · A signed-in customer - when they save an answer for a questionId that is not part of the attempt : it is refused and nothing is saved.; Also proved here, built in another card: AC-SEC-CUS-12-02 An attempt of customer A - when customer B calls API-ASM-03 or API-ASM-04 with that attemptId : the call is refused and nothing is returned or saved. (built in ST-CUS06-003-BE-03, Reuse BaseModel (LLD-EPIC-PLT-01)) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS06-004-J01, TC-CUS06-004-J02, TC-CUS06-004-J03, TC-CUS06-004-J04, TC-CUS06-004-J05, TC-CUS06-004-S01, TC-CUS06-004-S02, TC-CUS06-004-S04). The security test TC-CUS06-004-S02 of AC-SEC-CUS-12-03 passes, and `@owasp A01 AC-SEC-CUS-12-03` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-004-BE-05 AttemptClosedException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/assessment/src/errors/attempt-closed.exception.ts` (new). Test file: `backend/libs/assessment/src/errors/attempt-closed.exception.spec.ts`. |
| Classes and methods | AttemptClosedException: toBody |
| What to do | `toBody`: Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Cases TC-CUS06-004-S04. Unit test: the error body holds the standard code and message and no personal data. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/errors/attempt-closed.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS06-004-S04). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-004-BE-06 QuestionNotInAttemptException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/assessment/src/errors/question-not-in-attempt.exception.ts` (new). Test file: `backend/libs/assessment/src/errors/question-not-in-attempt.exception.spec.ts`. |
| Classes and methods | QuestionNotInAttemptException: toBody |
| What to do | `toBody`: Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Cases TC-CUS06-004-S02. Unit test: the error body holds the standard code and message and no personal data. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/errors/question-not-in-attempt.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS06-004-S02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS06-004-BE-01 | AC-US-CUS06-004-01, AC-US-CUS06-004-02, AC-US-CUS06-004-03, AC-US-CUS06-004-04, {blue}AC-US-CUS06-004-05, AC-US-CUS06-004-10 | TC-CUS06-004-P01, TC-CUS06-004-P02, TC-CUS06-004-P03, TC-CUS06-004-P04, TC-CUS06-004-P05, TC-CUS06-004-S05, TC-CUS06-004-C04 | `backend/apps/customer-api/src/controllers/assessment/assessment.controller.ts` | section 6, slice 4 |
| ST-CUS06-004-BE-02 | AC-US-CUS06-004-08 | TC-CUS06-004-S03 | `backend/apps/customer-api/src/dtos/assessment/save-answer.dto.ts` | section 6, slice 4 |
| ST-CUS06-004-BE-03 | - | - | `backend/apps/customer-api/src/transformer/assessment/answer.transformer.ts` | section 6, slice 4 |
| ST-CUS06-004-BE-04 | AC-US-CUS06-004-01, AC-US-CUS06-004-02, AC-US-CUS06-004-03, AC-US-CUS06-004-04, {blue}AC-US-CUS06-004-05, AC-US-CUS06-004-06, AC-US-CUS06-004-07, AC-US-CUS06-004-09 | TC-CUS06-004-J01, TC-CUS06-004-J02, TC-CUS06-004-J03, TC-CUS06-004-J04, TC-CUS06-004-J05, TC-CUS06-004-S01, TC-CUS06-004-S02, TC-CUS06-004-S04 | `backend/libs/assessment/src/services/attempt.service.ts` | section 6, slice 4 |
| ST-CUS06-004-BE-05 | AC-US-CUS06-004-09 | TC-CUS06-004-S04 | `backend/libs/assessment/src/errors/attempt-closed.exception.ts` | section 6, slice 4 |
| ST-CUS06-004-BE-06 | AC-US-CUS06-004-07 | TC-CUS06-004-S02 | `backend/libs/assessment/src/errors/question-not-in-attempt.exception.ts` | section 6, slice 4 |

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
| TBD-CUS06-04 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-06-assessment-v0.1.md, the story and the pseudo-code. |
