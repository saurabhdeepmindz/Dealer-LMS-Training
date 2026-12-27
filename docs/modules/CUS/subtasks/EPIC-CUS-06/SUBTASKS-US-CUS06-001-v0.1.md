# Sub-tasks · US-CUS06-001 Platform gives the quiz introduction: status, number of questions, pass mark and tries

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS06-001** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS06-001 Platform gives the quiz introduction: status, number of questions, pass mark and tries |
| Epic | EPIC-CUS-06 (Assessment: quiz, hazard check, scoring and awareness check) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-CUS-06-assessment-v0.1.md, slice 1; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 5 |
| Acceptance criteria | 7 (2 security) |
| Contracts | API-ASM-01 |
| Items decided later (TBD) | TBD-CUS06-02 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS06-001-01 | AC-CUS-11-01 | Given a signed-in customer with no attempt, when the summary is read (API-ASM-01), then it returns the number of questions (from the tenant setting, sample 10), that each has three options and one right answer, and that some questions have a picture. | TC-CUS06-001-J01 | TC-CUS06-001-P01 | ST-CUS06-001-BE-01, ST-CUS06-001-BE-03 |
| {blue}AC-US-CUS06-001-02{/blue} | AC-CUS-11-03 | {blue}Given the summary, when it is read, then it holds the tenant's pass mark (sample 70 percent, 7 of 10).{/blue} | TC-CUS06-001-J02 | TC-CUS06-001-P02 | ST-CUS06-001-BE-01, ST-CUS06-001-BE-03 |
| AC-US-CUS06-001-03 | AC-CUS-11-05 | Given a customer with saved answers in an unsubmitted attempt, when the summary is read, then the status is in progress and carries the answered and skipped counts, so the screen can offer Continue where I stopped and Start again. | TC-CUS06-001-J03 | TC-CUS06-001-P03 | ST-CUS06-001-BE-01, ST-CUS06-001-BE-03 |
| {blue}AC-US-CUS06-001-04{/blue} | AC-CUS-11-08 | {blue}Given a customer who has already passed, when the summary is read, then the status is passed with the score, so the screen can show that the quiz is passed and a way to the certificate.{/blue} | TC-CUS06-001-J04 | TC-CUS06-001-P04 | ST-CUS06-001-BE-01, ST-CUS06-001-BE-03 |
| AC-US-CUS06-001-05 | AC-CUS-11-09 | Given the tenant has set a limit of tries and it is reached, when the summary is read, then it says no tries are left, so Start the quiz is not offered. | TC-CUS06-001-J05 | TC-CUS06-001-P05 | ST-CUS06-001-BE-01, ST-CUS06-001-BE-03 |
| AC-US-CUS06-001-06 | AC-SEC-CUS-11-01 | Given a request for the summary without a valid session, when API-ASM-01 is called, then it is refused with the standard error and no quiz data is returned. | TC-CUS06-001-S01 (security) | - | ST-CUS06-001-BE-01 |
| AC-US-CUS06-001-07 | AC-SEC-CUS-11-02 | Given the introduction data, when it is returned, then it holds counts, pass mark and attempt status only, never a question or an answer key. | TC-CUS06-001-S02 (security) | - | ST-CUS06-001-BE-02 |

| Contract | Contract check | Card |
|---|---|---|
| API-ASM-01 | TC-CUS06-001-C01 | ST-CUS06-001-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| NoStoreInterceptor | ST-PLT01-011-BE-05 | ST-CUS06-001-BE-01 |
| RateLimitGuard | ST-PLT01-007-BE-02 | ST-CUS06-001-BE-01 |
| ResponseMapper | ST-PLT01-011-BE-04 | ST-CUS06-001-BE-02 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-CUS06-001-BE-01 |
| SecurityEventEmitter | ST-PLT01-013-BE-01 | ST-CUS06-001-BE-03 |
| SessionGuard | ST-PLT01-010-BE-08 | ST-CUS06-001-BE-01 |
| StandardErrorFilter | ST-PLT01-011-BE-06 | ST-CUS06-001-BE-01 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| QuestionReaderPort | ST-CUS06-005-BE-06 | ST-CUS06-001-BE-03, ST-CUS06-001-BE-05 |
| PublishedQuestionAdapter | ST-CUS06-005-BE-07 | ST-CUS06-001-BE-05 |
| CertificateIssuerPort | ST-CUS06-005-BE-10 | ST-CUS06-001-BE-05 |
| AssessmentPortStandIns | ST-CUS06-005-BE-11 | ST-CUS06-001-BE-05 |
| ResultTransformer | ST-CUS06-006-BE-02 | ST-CUS06-001-BE-01 |
| ResultService | ST-CUS06-006-BE-03 | ST-CUS06-001-BE-01 |
| QuizAttemptRepository | ST-CUS06-007-BE-07 | ST-CUS06-001-BE-03 |
| AssessmentSettingsReader | ST-CUS06-007-BE-13 | ST-CUS06-001-BE-03 |
| RetryPolicy | ST-CUS06-007-BE-15 | ST-CUS06-001-BE-03 |
| AssessmentModule | ST-CUS06-007-BE-17 | ST-CUS06-001-BE-05 |

## 4. Work order (test first)

Start with card ST-CUS06-001-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS06-001-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS06-001-BE-04 | supporting unit test | NotEnoughQuestionsException: toBody |
| 2 | ST-CUS06-001-BE-03 | TC-CUS06-001-J01, TC-CUS06-001-J02, TC-CUS06-001-J03, TC-CUS06-001-J04, TC-CUS06-001-J05 | AttemptSummaryService: summarise |
| 3 | ST-CUS06-001-BE-05 | supporting unit test | CustomerApiModule: imports |
| 4 | ST-CUS06-001-BE-02 | TC-CUS06-001-S02 | AttemptSummaryTransformer: toView |
| 5 | ST-CUS06-001-BE-01 | TC-CUS06-001-P01, TC-CUS06-001-P02, TC-CUS06-001-P03, TC-CUS06-001-P04, TC-CUS06-001-P05, TC-CUS06-001-S01, TC-CUS06-001-C01 | AssessmentController: getSummary |

## 5. The sub-tasks

### ST-CUS06-001-BE-01 AssessmentController

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/customer-api/src/controllers/assessment/assessment.controller.ts` (new). Test file: `backend/apps/customer-api/src/controllers/assessment/assessment.controller.spec.ts`. |
| Classes and methods | AssessmentController: getSummary |
| What to do | **Call RouteGuard** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01) for control A01; do not rebuild it.<br>**Call RequirePermission** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-06) for control A01; do not rebuild it.<br>**Call SessionGuard** (LLD-EPIC-PLT-01, ST-PLT01-010-BE-08) for control A01; do not rebuild it.<br>`getResult`:<br>1. SessionGuard and RateLimitGuard; the route carries NoStoreInterceptor (control: result is not stored by browsers or proxies).<br>2. ResultService.read.<br>3. ResultTransformer.toView.<br>4. Any failure goes through StandardErrorFilter (control: standard body, no stack, query or path).<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RouteGuard (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); SessionGuard (LLD-EPIC-PLT-01, ST-PLT01-010-BE-08); RateLimitGuard (LLD-EPIC-PLT-01, ST-PLT01-007-BE-02); AttemptSummaryService.summarise (ST-CUS06-001-BE-03); NoStoreInterceptor (LLD-EPIC-PLT-01, ST-PLT01-011-BE-05); ResultService.read (ST-CUS06-006-BE-03); ResultTransformer.toView (ST-CUS06-006-BE-02); StandardErrorFilter (LLD-EPIC-PLT-01, ST-PLT01-011-BE-06); AttemptSummaryTransformer (ST-CUS06-001-BE-02) |
| Test first | Cases TC-CUS06-001-C01, TC-CUS06-001-P01, TC-CUS06-001-P02, TC-CUS06-001-P03, TC-CUS06-001-P04, TC-CUS06-001-P05, TC-CUS06-001-S01. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/apps/customer-api/src/controllers/assessment/assessment.controller.ts` |
| OWASP | A01 · AC-SEC-CUS-06-X-01; AC-SEC-CUS-11-01 · Any assessment route - when it is called without the permission of the Customer role : it is refused with the standard error and a security-log entry is written; no route is open unless on the written list.; A request for the summary without a valid session - when API-ASM-01 is called : it is refused with the standard error and no quiz data is returned. |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS06-001-C01, TC-CUS06-001-P01, TC-CUS06-001-P02, TC-CUS06-001-P03, TC-CUS06-001-P04, TC-CUS06-001-P05, TC-CUS06-001-S01). The security test TC-CUS06-001-S01 of AC-SEC-CUS-11-01 passes, and `@owasp A01 AC-SEC-CUS-11-01` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-001-BE-02 AttemptSummaryTransformer

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/customer-api/src/transformer/assessment/attempt-summary.transformer.ts` (new). Test file: `backend/apps/customer-api/src/transformer/assessment/attempt-summary.transformer.spec.ts`. |
| Classes and methods | AttemptSummaryTransformer: toView |
| What to do | **Call ResponseMapper** (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) for control A01; do not rebuild it.<br>`toView`: control Call ResponseMapper.map with the named shape (status, counts, pass mark, tries left, attempt id, score): no question, picture address or answer key can be added by accident. |
| Depends on | ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) |
| Test first | Cases TC-CUS06-001-S02. Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/apps/customer-api/src/transformer/assessment/attempt-summary.transformer.ts` |
| OWASP | A01 · AC-SEC-CUS-11-02 · The introduction data - when it is returned : it holds counts, pass mark and attempt status only, never a question or an answer key. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS06-001-S02). The security test TC-CUS06-001-S02 of AC-SEC-CUS-11-02 passes, and `@owasp A01 AC-SEC-CUS-11-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-001-BE-03 AttemptSummaryService

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/assessment/src/services/attempt-summary.service.ts` (new). Test file: `backend/libs/assessment/src/services/attempt-summary.service.spec.ts`. |
| Classes and methods | AttemptSummaryService: summarise |
| What to do | `summarise`:<br>1. AssessmentSettingsReader.read.<br>2. QuestionReaderPort.count of published questions of the allowed vehicle types; when below the number set, throw NotEnoughQuestionsException (409) and log the problem with SecurityEventEmitter.<br>3. QuizAttemptRepository.latestByCustomer and countUsed.<br>4. Status: PASSED when any attempt passed, IN_PROGRESS with answered and skipped counts when an unsubmitted attempt exists and is not older than the keeping time, else NOT_STARTED.<br>5. RetryPolicy.triesLeft. |
| Depends on | AssessmentSettingsReader.read (ST-CUS06-007-BE-13); QuestionReaderPort.count (ST-CUS06-005-BE-06); QuizAttemptRepository.latestByCustomer (ST-CUS06-007-BE-07); RetryPolicy.triesLeft (ST-CUS06-007-BE-15); NotEnoughQuestionsException (ST-CUS06-001-BE-04); SecurityEventEmitter (LLD-EPIC-PLT-01, ST-PLT01-013-BE-01) |
| Test first | Cases TC-CUS06-001-J01, TC-CUS06-001-J02, TC-CUS06-001-J03, TC-CUS06-001-J04, TC-CUS06-001-J05. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/services/attempt-summary.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS06-001-J01, TC-CUS06-001-J02, TC-CUS06-001-J03, TC-CUS06-001-J04, TC-CUS06-001-J05). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-001-BE-04 NotEnoughQuestionsException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/assessment/src/errors/not-enough-questions.exception.ts` (new). Test file: `backend/libs/assessment/src/errors/not-enough-questions.exception.spec.ts`. |
| Classes and methods | NotEnoughQuestionsException: toBody |
| What to do | `toBody`: Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CUS06-001. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/errors/not-enough-questions.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-001-BE-05 CustomerApiModule

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/customer-api/src/module.ts` (extend). Test file: `backend/apps/customer-api/src/module.spec.ts`. |
| Classes and methods | CustomerApiModule: imports |
| What to do | `imports`:<br>1. Import AssessmentModule so that AssessmentController (API-ASM-01 to 06) can use the services.<br>2. Bind the ports to the owner adapters: QuestionReaderPort to PublishedQuestionAdapter, CertificateIssuerPort to CertificateIssueService (LLD-EPIC-CUS-07), the others to their owner classes; in tests bind AssessmentPortStandIns. |
| Depends on | AssessmentModule (ST-CUS06-007-BE-17); AssessmentController (ST-CUS06-001-BE-01); QuestionReaderPort (ST-CUS06-005-BE-06); PublishedQuestionAdapter (ST-CUS06-005-BE-07); CertificateIssuerPort (ST-CUS06-005-BE-10); AssessmentPortStandIns (ST-CUS06-005-BE-11) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS06-001. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/apps/customer-api/src/module.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS06-001-BE-01 | AC-US-CUS06-001-01, {blue}AC-US-CUS06-001-02, AC-US-CUS06-001-03, {blue}AC-US-CUS06-001-04, AC-US-CUS06-001-05, AC-US-CUS06-001-06 | TC-CUS06-001-P01, TC-CUS06-001-P02, TC-CUS06-001-P03, TC-CUS06-001-P04, TC-CUS06-001-P05, TC-CUS06-001-S01, TC-CUS06-001-C01 | `backend/apps/customer-api/src/controllers/assessment/assessment.controller.ts` | section 6, slice 1 |
| ST-CUS06-001-BE-02 | AC-US-CUS06-001-07 | TC-CUS06-001-S02 | `backend/apps/customer-api/src/transformer/assessment/attempt-summary.transformer.ts` | section 6, slice 1 |
| ST-CUS06-001-BE-03 | AC-US-CUS06-001-01, {blue}AC-US-CUS06-001-02, AC-US-CUS06-001-03, {blue}AC-US-CUS06-001-04, AC-US-CUS06-001-05 | TC-CUS06-001-J01, TC-CUS06-001-J02, TC-CUS06-001-J03, TC-CUS06-001-J04, TC-CUS06-001-J05 | `backend/libs/assessment/src/services/attempt-summary.service.ts` | section 6, slice 1 |
| ST-CUS06-001-BE-04 | - | - | `backend/libs/assessment/src/errors/not-enough-questions.exception.ts` | section 6, slice 1 |
| ST-CUS06-001-BE-05 | - | - | `backend/apps/customer-api/src/module.ts` | section 6, slice 1 |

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
| TBD-CUS06-02 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-06-assessment-v0.1.md, the story and the pseudo-code. |
