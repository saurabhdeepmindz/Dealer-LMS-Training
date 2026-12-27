# Sub-tasks · US-CUS06-003 Platform returns the attempt so far for continuing and for the review

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS06-003** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS06-003 Platform returns the attempt so far for continuing and for the review |
| Epic | EPIC-CUS-06 (Assessment: quiz, hazard check, scoring and awareness check) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-CUS-06-assessment-v0.1.md, slice 3; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 6 |
| Acceptance criteria | 7 (4 security) |
| Contracts | API-ASM-03 |
| Items decided later (TBD) | TBD-CUS06-03 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS06-003-01 | AC-CUS-11-06 | Given a customer with saved answers, when they continue where they stopped (API-ASM-03), then the quiz opens with all saved answers and skips kept. | TC-CUS06-003-J01 | TC-CUS06-003-P01 | ST-CUS06-003-BE-01, ST-CUS06-003-BE-03 |
| AC-US-CUS06-003-02 | AC-CUS-13-01 | Given an attempt in progress, when the review reads it, then it lists all questions, each with the chosen answer or the mark Skipped. | TC-CUS06-003-J02 | TC-CUS06-003-P02 | ST-CUS06-003-BE-01, ST-CUS06-003-BE-03 |
| {blue}AC-US-CUS06-003-03{/blue} | AC-CUS-12-20 | {blue}Given the customer's language, when a question is returned, then the question and options come in that language where the bank has it.{/blue} | TC-CUS06-003-J03 | TC-CUS06-003-P03 | ST-CUS06-003-BE-01, ST-CUS06-003-BE-03 |
| AC-US-CUS06-003-04 | AC-SEC-CUS-12-01 | Given an attempt, when the questions are returned (API-ASM-02, API-ASM-03), then the response holds the question text, picture and options only, never the correct answer, the reason or a score, before submit. | TC-CUS06-003-S01 (security) | - |  |
| AC-US-CUS06-003-05 | AC-SEC-CUS-12-02 | Given an attempt of customer A, when customer B calls API-ASM-03 or API-ASM-04 with that attemptId, then the call is refused and nothing is returned or saved. | TC-CUS06-003-S02 (security) | - | ST-CUS06-003-BE-03, ST-CUS06-003-BE-06 |
| AC-US-CUS06-003-06 | AC-SEC-CUS-12-07 | Given the picture of a question, when it is requested, then it is served only to a signed-in customer through an address of the platform, not through an open address. | TC-CUS06-003-S03 (security) | - | ST-CUS06-003-BE-04, ST-CUS06-003-BE-05 |
| AC-US-CUS06-003-07 | AC-SEC-CUS-12-08 | Given an answer request without a valid session, when it is sent, then it is refused and the refusal is written to the security log. | TC-CUS06-003-S04 (security) | - | ST-CUS06-003-BE-01 |

| Contract | Contract check | Card |
|---|---|---|
| API-ASM-03 | TC-CUS06-003-C03 | ST-CUS06-003-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| DownloadPermissionGuard | ST-PLT01-004-BE-08 | ST-CUS06-003-BE-04 |
| NoStoreInterceptor | ST-PLT01-011-BE-05 | ST-CUS06-003-BE-01 |
| RateLimitGuard | ST-PLT01-007-BE-02 | ST-CUS06-003-BE-01 |
| SessionGuard | ST-PLT01-010-BE-08 | ST-CUS06-003-BE-01 |
| StandardErrorFilter | ST-PLT01-011-BE-06 | ST-CUS06-003-BE-01 |
| StatusTransitionPolicy | ST-PLT01-005-BE-01 | ST-CUS06-003-BE-03 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-CUS06-003-BE-01, ST-CUS06-003-BE-02 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| AttemptTransformer | ST-CUS06-002-BE-04 | ST-CUS06-003-BE-01 |
| AttemptClosedException | ST-CUS06-004-BE-05 | ST-CUS06-003-BE-03 |
| QuestionNotInAttemptException | ST-CUS06-004-BE-06 | ST-CUS06-003-BE-03 |
| QuestionReaderPort | ST-CUS06-005-BE-06 | ST-CUS06-003-BE-03 |
| ResultTransformer | ST-CUS06-006-BE-02 | ST-CUS06-003-BE-01 |
| ResultService | ST-CUS06-006-BE-03 | ST-CUS06-003-BE-01 |
| QuizAttemptRepository | ST-CUS06-007-BE-07 | ST-CUS06-003-BE-03 |
| QuizAnswerRepository | ST-CUS06-007-BE-08 | ST-CUS06-003-BE-03 |

## 4. Work order (test first)

Start with card ST-CUS06-003-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS06-003-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS06-003-BE-06 | TC-CUS06-003-S02 | AttemptNotFoundException: toBody |
| 2 | ST-CUS06-003-BE-05 | TC-CUS06-003-S03 | FileAddressPort: addressFor, verify |
| 3 | ST-CUS06-003-BE-03 | TC-CUS06-003-J01, TC-CUS06-003-J02, TC-CUS06-003-J03, TC-CUS06-003-S02 | AttemptService: getForCustomer |
| 4 | ST-CUS06-003-BE-04 | TC-CUS06-003-S03 | QuestionPictureLinker: addressFor |
| 5 | ST-CUS06-003-BE-02 | supporting unit test | AttemptParamsDto: schema |
| 6 | ST-CUS06-003-BE-01 | TC-CUS06-003-P01, TC-CUS06-003-P02, TC-CUS06-003-P03, TC-CUS06-003-S04, TC-CUS06-003-C03 | AssessmentController: getAttempt |

## 5. The sub-tasks

### ST-CUS06-003-BE-01 AssessmentController

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/customer-api/src/controllers/assessment/assessment.controller.ts` (extend). Test file: `backend/apps/customer-api/src/controllers/assessment/assessment.controller.spec.ts`. |
| Classes and methods | AssessmentController: getAttempt |
| What to do | **Call SessionGuard** (LLD-EPIC-PLT-01, ST-PLT01-010-BE-08) for control A07; do not rebuild it.<br>`getResult`:<br>1. SessionGuard and RateLimitGuard; the route carries NoStoreInterceptor (control: result is not stored by browsers or proxies).<br>2. ResultService.read.<br>3. ResultTransformer.toView.<br>4. Any failure goes through StandardErrorFilter (control: standard body, no stack, query or path).<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | SessionGuard (LLD-EPIC-PLT-01, ST-PLT01-010-BE-08); StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01); AttemptService.getForCustomer (ST-CUS06-003-BE-03); AttemptTransformer.toAttemptView (ST-CUS06-002-BE-04); RateLimitGuard (LLD-EPIC-PLT-01, ST-PLT01-007-BE-02); NoStoreInterceptor (LLD-EPIC-PLT-01, ST-PLT01-011-BE-05); ResultService.read (ST-CUS06-006-BE-03); ResultTransformer.toView (ST-CUS06-006-BE-02); StandardErrorFilter (LLD-EPIC-PLT-01, ST-PLT01-011-BE-06); AttemptParamsDto (ST-CUS06-003-BE-02) |
| Test first | Cases TC-CUS06-003-C03, TC-CUS06-003-P01, TC-CUS06-003-P02, TC-CUS06-003-P03, TC-CUS06-003-S04. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/apps/customer-api/src/controllers/assessment/assessment.controller.ts` |
| OWASP | A01, A07 · AC-SEC-CUS-12-01; AC-SEC-CUS-12-08 · An answer request without a valid session - when it is sent : it is refused and the refusal is written to the security log.; Also proved here, built in another card: AC-SEC-CUS-12-01 An attempt - when the questions are returned (API-ASM-02, API-ASM-03) : the response holds the question text, picture and options only, never the correct answer, the reason or a score, before submit. (built in ST-CUS06-002-BE-04, Reuse ResponseMapper (LLD-EPIC-PLT-01)) |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS06-003-C03, TC-CUS06-003-P01, TC-CUS06-003-P02, TC-CUS06-003-P03, TC-CUS06-003-S04). The security test TC-CUS06-003-S04 of AC-SEC-CUS-12-08 passes, and `@owasp A07 AC-SEC-CUS-12-08` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-003-BE-02 AttemptParamsDto

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/apps/customer-api/src/dtos/assessment/attempt-params.dto.ts` (new). Test file: `backend/apps/customer-api/src/dtos/assessment/attempt-params.dto.spec.ts`. |
| Classes and methods | AttemptParamsDto: schema |
| What to do | `schema`:<br>1. Declare attemptId as a UUID taken from the path; every other field or query value is refused by StrictValidationPipe.<br>2. The id is only a lookup key: AttemptService.getForCustomer still checks that the attempt belongs to the signed-in customer (AC-SEC-CUS-12-02). |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01); AttemptService.getForCustomer (ST-CUS06-003-BE-03) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-CUS06-003. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/apps/customer-api/src/dtos/assessment/attempt-params.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-003-BE-03 AttemptService

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/assessment/src/services/attempt.service.ts` (new). Test file: `backend/libs/assessment/src/services/attempt.service.spec.ts`. |
| Classes and methods | AttemptService: getForCustomer |
| What to do | **Call BaseModel** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) for control A01; do not rebuild it.<br>`saveAnswer`:<br>1. QuizAttemptRepository.findOwned (another customer's attempt gives 404, control).<br>2. StatusTransitionPolicy.assertAllowed is not used for a move here, but the attempt must be IN_PROGRESS: otherwise AttemptClosedException 409 and the stored answers stay unchanged (control).<br>3. QuizAnswerRepository.upsert; a question that is not a row of this attempt gives QuestionNotInAttemptException 404 (control).<br>4. Return the saved state; no right or wrong message. |
| Depends on | QuizAttemptRepository.findOwned (ST-CUS06-007-BE-07); QuizAnswerRepository.listForAttempt (ST-CUS06-007-BE-08); QuestionReaderPort.byVersions (ST-CUS06-005-BE-06); QuestionPictureLinker.addressFor (ST-CUS06-003-BE-04); StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01); AttemptClosedException (ST-CUS06-004-BE-05); QuestionNotInAttemptException (ST-CUS06-004-BE-06) |
| Test first | Cases TC-CUS06-003-J01, TC-CUS06-003-J02, TC-CUS06-003-J03, TC-CUS06-003-S02. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/services/attempt.service.ts` |
| OWASP | A01 · AC-SEC-CUS-12-02 · An attempt of customer A - when customer B calls API-ASM-03 or API-ASM-04 with that attemptId : the call is refused and nothing is returned or saved. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS06-003-J01, TC-CUS06-003-J02, TC-CUS06-003-J03, TC-CUS06-003-S02). The security test TC-CUS06-003-S02 of AC-SEC-CUS-12-02 passes, and `@owasp A01 AC-SEC-CUS-12-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-003-BE-04 QuestionPictureLinker

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/assessment/src/services/question-picture-linker.service.ts` (new). Test file: `backend/libs/assessment/src/services/question-picture-linker.service.spec.ts`. |
| Classes and methods | QuestionPictureLinker: addressFor |
| What to do | **Call DownloadPermissionGuard** (LLD-EPIC-PLT-01, ST-PLT01-004-BE-08) for control A01; do not rebuild it.<br>`addressFor`: control Ask FileAddressPort.addressFor(fileRef, customerId, seconds) so that the picture is served only to the signed-in customer through a platform address; the file route is guarded by DownloadPermissionGuard. |
| Depends on | FileAddressPort.addressFor (ST-CUS06-003-BE-05); DownloadPermissionGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-004-BE-08) |
| Test first | Cases TC-CUS06-003-S03. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/services/question-picture-linker.service.ts` |
| OWASP | A01 · AC-SEC-CUS-12-07 · The picture of a question - when it is requested : it is served only to a signed-in customer through an address of the platform, not through an open address. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS06-003-S03). The security test TC-CUS06-003-S03 of AC-SEC-CUS-12-07 passes, and `@owasp A01 AC-SEC-CUS-12-07` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-003-BE-05 FileAddressPort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/infrastructure/src/ports/file-address.port.ts` (new). Test file: `backend/libs/infrastructure/src/ports/file-address.port.spec.ts`. |
| Classes and methods | FileAddressPort: addressFor, verify |
| What to do | Contract of addressFor: input, answer and refusals as in the register of LLD section 3 (Time-limited address of a stored file for one customer; used for pictures, the certificate PDF and answer videos.).<br>`addressFor`: Contract of verify: input, answer and refusals as in the register of LLD section 3 (Time-limited address of a stored file for one customer; used for pictures, the certificate PDF and answer videos.). |
| Depends on | none (can start at once) |
| Test first | Cases TC-CUS06-003-S03. Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/infrastructure/src/ports/file-address.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS06-003-S03). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-003-BE-06 AttemptNotFoundException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/assessment/src/errors/attempt-not-found.exception.ts` (new). Test file: `backend/libs/assessment/src/errors/attempt-not-found.exception.spec.ts`. |
| Classes and methods | AttemptNotFoundException: toBody |
| What to do | `toBody`: Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Cases TC-CUS06-003-S02. Unit test: the error body holds the standard code and message and no personal data. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/errors/attempt-not-found.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS06-003-S02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS06-003-BE-01 | AC-US-CUS06-003-01, AC-US-CUS06-003-02, {blue}AC-US-CUS06-003-03, AC-US-CUS06-003-07 | TC-CUS06-003-P01, TC-CUS06-003-P02, TC-CUS06-003-P03, TC-CUS06-003-S04, TC-CUS06-003-C03 | `backend/apps/customer-api/src/controllers/assessment/assessment.controller.ts` | section 6, slice 3 |
| ST-CUS06-003-BE-02 | - | - | `backend/apps/customer-api/src/dtos/assessment/attempt-params.dto.ts` | section 6, slice 3 |
| ST-CUS06-003-BE-03 | AC-US-CUS06-003-01, AC-US-CUS06-003-02, {blue}AC-US-CUS06-003-03, AC-US-CUS06-003-05 | TC-CUS06-003-J01, TC-CUS06-003-J02, TC-CUS06-003-J03, TC-CUS06-003-S02 | `backend/libs/assessment/src/services/attempt.service.ts` | section 6, slice 3 |
| ST-CUS06-003-BE-04 | AC-US-CUS06-003-06 | TC-CUS06-003-S03 | `backend/libs/assessment/src/services/question-picture-linker.service.ts` | section 6, slice 3 |
| ST-CUS06-003-BE-05 | AC-US-CUS06-003-06 | TC-CUS06-003-S03 | `backend/libs/infrastructure/src/ports/file-address.port.ts` | section 6, slice 3 |
| ST-CUS06-003-BE-06 | AC-US-CUS06-003-05 | TC-CUS06-003-S02 | `backend/libs/assessment/src/errors/attempt-not-found.exception.ts` | section 6, slice 3 |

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
| TBD-CUS06-03 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-06-assessment-v0.1.md, the story and the pseudo-code. |
