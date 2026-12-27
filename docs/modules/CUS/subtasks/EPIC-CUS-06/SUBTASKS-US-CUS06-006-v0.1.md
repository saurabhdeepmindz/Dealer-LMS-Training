# Sub-tasks · US-CUS06-006 Platform returns the result and the lessons to look at again

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS06-006** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS06-006 Platform returns the result and the lessons to look at again |
| Epic | EPIC-CUS-06 (Assessment: quiz, hazard check, scoring and awareness check) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-CUS-06-assessment-v0.1.md, slice 6; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 4 |
| Acceptance criteria | 16 (7 security) |
| Contracts | API-ASM-06 |
| Items decided later (TBD) | TBD-CUS06-06 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS06-006-01 | AC-CUS-14-01 | Given a submitted attempt at or above the pass mark, when the result is read (API-ASM-06), then it returns the number correct out of the total, from which the screen shows the score as a percentage in a ring. | TC-CUS06-006-J01 | TC-CUS06-006-P01 | ST-CUS06-006-BE-01, ST-CUS06-006-BE-03 |
| AC-US-CUS06-006-02 | AC-CUS-14-02 | Given the result, when it is read, then it returns the pass mark that was used for this attempt (sample 70 percent). | TC-CUS06-006-J02 | TC-CUS06-006-P02 | ST-CUS06-006-BE-01, ST-CUS06-006-BE-03 |
| AC-US-CUS06-006-03 | AC-CUS-14-03 | Given the result, when it is read, then it returns the breakdown of correct, wrong and skipped, and skipped counts as wrong. | TC-CUS06-006-J03 | TC-CUS06-006-P03 | ST-CUS06-006-BE-01, ST-CUS06-006-BE-03 |
| AC-US-CUS06-006-04 | AC-CUS-14-09 | Given the stored score is below the pass mark, when the result is read, then the passed flag is false, so the screen opens the not-passed result. | TC-CUS06-006-J04 | TC-CUS06-006-P04 | ST-CUS06-006-BE-01, ST-CUS06-006-BE-03 |
| AC-US-CUS06-006-05 | AC-CUS-15-01 | Given a submitted attempt below the pass mark, when the result is read, then it returns the number correct out of the total for the percentage in kind words. | TC-CUS06-006-J05 | TC-CUS06-006-P05 | ST-CUS06-006-BE-01, ST-CUS06-006-BE-03 |
| AC-US-CUS06-006-06 | AC-CUS-15-02 | Given the not-passed result, when it is read, then it holds the pass mark needed (sample 70 percent) and the passed flag false. | TC-CUS06-006-J06 | TC-CUS06-006-P06 | ST-CUS06-006-BE-01, ST-CUS06-006-BE-03 |
| AC-US-CUS06-006-07 | AC-CUS-15-03 | Given wrong or skipped questions, when the result is read, then the list of lessons to look at again holds the topic of those questions with a count for each. | TC-CUS06-006-J07 | TC-CUS06-006-P07 | ST-CUS06-006-BE-01, ST-CUS06-006-BE-03 |
| AC-US-CUS06-006-08 | AC-CUS-15-10 | Given the stored score is at or above the pass mark, when the not-passed page would open, then the passed flag is true and the passed page opens instead. | TC-CUS06-006-J08 | TC-CUS06-006-P08 | ST-CUS06-006-BE-01, ST-CUS06-006-BE-03 |
| AC-US-CUS06-006-09 | AC-CUS-14-07 | Given the result texts, when they are made, then no wording presents the score as a licence or a test of riding skill. | TC-CUS06-006-J09 | TC-CUS06-006-P09 | ST-CUS06-006-BE-01, ST-CUS06-006-BE-03 |
| AC-US-CUS06-006-10 | AC-SEC-CUS-14-01 | Given a result, when API-ASM-06 is called by a customer other than the owner of the attempt, then it is refused and nothing is returned. | TC-CUS06-006-S01 (security) | - | ST-CUS06-006-BE-03 |
| AC-US-CUS06-006-11 | AC-SEC-CUS-14-02 | Given the result response, when it is read, then it holds counts, pass mark, passed flag and lessons to revisit only, never the answer key. | TC-CUS06-006-S02 (security) | - | ST-CUS06-006-BE-02 |
| AC-US-CUS06-006-12 | AC-SEC-CUS-14-03 | Given a result, when it is returned, then it tells browsers and proxies not to store it. | TC-CUS06-006-S03 (security) | - | ST-CUS06-006-BE-01 |
| AC-US-CUS06-006-13 | AC-SEC-CUS-15-02 | Given a result of another customer's attempt, when it is requested, then it is refused and nothing is returned. | TC-CUS06-006-S04 (security) | - | ST-CUS06-006-BE-03 |
| AC-US-CUS06-006-14 | AC-SEC-CUS-15-03 | Given the lessons to look at again, when they are returned, then only lesson ids and titles are given, never the right answers of the questions. | TC-CUS06-006-S05 (security) | - | ST-CUS06-006-BE-02 |
| AC-US-CUS06-006-15 | AC-SEC-CUS-06-X-04 | Given the stored answer key of the questions, when any customer-facing response, log line or error is produced, then it never contains the correct option. | TC-CUS06-006-S06 (security) | - | ST-CUS06-006-BE-04 |
| AC-US-CUS06-006-16 | AC-SEC-CUS-06-X-07 | Given any failure in an assessment call, when the server answers, then the body is the standard failure body without stack, query, path or library names. | TC-CUS06-006-S07 (security) | - | ST-CUS06-006-BE-01 |

| Contract | Contract check | Card |
|---|---|---|
| API-ASM-06 | TC-CUS06-006-C06 | ST-CUS06-006-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| LogMasker | ST-PLT01-011-BE-02 | ST-CUS06-006-BE-04 |
| NoStoreInterceptor | ST-PLT01-011-BE-05 | ST-CUS06-006-BE-01, ST-CUS06-006-BE-02 |
| RateLimitGuard | ST-PLT01-007-BE-02 | ST-CUS06-006-BE-01 |
| ResponseMapper | ST-PLT01-011-BE-04 | ST-CUS06-006-BE-02 |
| SensitiveFieldList | ST-PLT01-011-BE-01 | ST-CUS06-006-BE-04 |
| SessionGuard | ST-PLT01-010-BE-08 | ST-CUS06-006-BE-01 |
| StandardErrorFilter | ST-PLT01-011-BE-06 | ST-CUS06-006-BE-01 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| LessonTitleReaderPort | ST-CUS06-005-BE-09 | ST-CUS06-006-BE-03 |
| CertificateIssuerPort | ST-CUS06-005-BE-10 | ST-CUS06-006-BE-03 |
| QuizAttemptRepository | ST-CUS06-007-BE-07 | ST-CUS06-006-BE-03 |
| QuizAttemptLessonRepository | ST-CUS06-007-BE-09 | ST-CUS06-006-BE-03 |

## 4. Work order (test first)

Start with card ST-CUS06-006-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS06-006-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS06-006-BE-03 | TC-CUS06-006-J01, TC-CUS06-006-J02, TC-CUS06-006-J03, TC-CUS06-006-J04, TC-CUS06-006-J05, TC-CUS06-006-J06, TC-CUS06-006-J07, TC-CUS06-006-J08, TC-CUS06-006-J09, TC-CUS06-006-S01, TC-CUS06-006-S04 | ResultService: read |
| 2 | ST-CUS06-006-BE-02 | TC-CUS06-006-S02, TC-CUS06-006-S05 | ResultTransformer: toView |
| 3 | ST-CUS06-006-BE-01 | TC-CUS06-006-P01, TC-CUS06-006-P02, TC-CUS06-006-P03, TC-CUS06-006-P04, TC-CUS06-006-P05, TC-CUS06-006-P06, TC-CUS06-006-P07, TC-CUS06-006-P08, TC-CUS06-006-P09, TC-CUS06-006-S03, TC-CUS06-006-S07, TC-CUS06-006-C06 | AssessmentController: getResult |
| 4 | ST-CUS06-006-BE-04 | TC-CUS06-006-S06 | AnswerKeyLeakTest: assertNoKey |

## 5. The sub-tasks

### ST-CUS06-006-BE-01 AssessmentController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/customer-api/src/controllers/assessment/assessment.controller.ts` (extend). Test file: `backend/apps/customer-api/src/controllers/assessment/assessment.controller.spec.ts`. |
| Classes and methods | AssessmentController: getResult |
| What to do | **Call NoStoreInterceptor** (LLD-EPIC-PLT-01, ST-PLT01-011-BE-05) for control A02; do not rebuild it.<br>**Call StandardErrorFilter** (LLD-EPIC-PLT-01, ST-PLT01-011-BE-06) for control A05; do not rebuild it.<br>`getResult`:<br>1. SessionGuard and RateLimitGuard; the route carries NoStoreInterceptor (control: result is not stored by browsers or proxies).<br>2. ResultService.read.<br>3. ResultTransformer.toView.<br>4. Any failure goes through StandardErrorFilter (control: standard body, no stack, query or path).<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | NoStoreInterceptor (LLD-EPIC-PLT-01, ST-PLT01-011-BE-05); StandardErrorFilter (LLD-EPIC-PLT-01, ST-PLT01-011-BE-06); ResultService.read (ST-CUS06-006-BE-03); SessionGuard (LLD-EPIC-PLT-01, ST-PLT01-010-BE-08); RateLimitGuard (LLD-EPIC-PLT-01, ST-PLT01-007-BE-02); ResultTransformer.toView (ST-CUS06-006-BE-02) |
| Test first | Cases TC-CUS06-006-C06, TC-CUS06-006-P01, TC-CUS06-006-P02, TC-CUS06-006-P03, TC-CUS06-006-P04, TC-CUS06-006-P05, TC-CUS06-006-P06, TC-CUS06-006-P07, TC-CUS06-006-P08, TC-CUS06-006-P09, TC-CUS06-006-S03, TC-CUS06-006-S07. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/apps/customer-api/src/controllers/assessment/assessment.controller.ts` |
| OWASP | A01, A02, A05 · AC-SEC-CUS-06-X-07; AC-SEC-CUS-14-03; AC-SEC-CUS-15-03 · A result - when it is returned : it tells browsers and proxies not to store it.; Any failure in an assessment call - when the server answers : the body is the standard failure body without stack, query, path or library names.; Also proved here, built in another card: AC-SEC-CUS-15-03 The lessons to look at again - when they are returned : only lesson ids and titles are given, never the right answers of the questions. (built in ST-CUS06-005-BE-05, New) |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS06-006-C06, TC-CUS06-006-P01, TC-CUS06-006-P02, TC-CUS06-006-P03, TC-CUS06-006-P04, TC-CUS06-006-P05, TC-CUS06-006-P06, TC-CUS06-006-P07, TC-CUS06-006-P08, TC-CUS06-006-P09, TC-CUS06-006-S03, TC-CUS06-006-S07). The security test TC-CUS06-006-S03 of AC-SEC-CUS-14-03 passes, and `@owasp A02 AC-SEC-CUS-14-03` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS06-006-S07 of AC-SEC-CUS-06-X-07 passes, and `@owasp A05 AC-SEC-CUS-06-X-07` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-006-BE-02 ResultTransformer

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/customer-api/src/transformer/assessment/result.transformer.ts` (new). Test file: `backend/apps/customer-api/src/transformer/assessment/result.transformer.spec.ts`. |
| Classes and methods | ResultTransformer: toView |
| What to do | **Call ResponseMapper** (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) for control A01; do not rebuild it.<br>`toView`:<br>1. Call ResponseMapper.map with the shape: correct, wrong, skipped, questionCount, percent (worked out from the stored counts), passMark, passed.<br>2. Add lessons to revisit as id, title and question count; add the certificate id and serial when issued.<br>3. No answer key and no per-question right or wrong; the route sets the no-store header (NoStoreInterceptor). |
| Depends on | ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04); NoStoreInterceptor (LLD-EPIC-PLT-01, ST-PLT01-011-BE-05) |
| Test first | Cases TC-CUS06-006-S02, TC-CUS06-006-S05. Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/apps/customer-api/src/transformer/assessment/result.transformer.ts` |
| OWASP | A01 · AC-SEC-CUS-14-02 · The result response - when it is read : it holds counts, pass mark, passed flag and lessons to revisit only, never the answer key. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS06-006-S02, TC-CUS06-006-S05). The security test TC-CUS06-006-S02 of AC-SEC-CUS-14-02 passes, and `@owasp A01 AC-SEC-CUS-14-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-006-BE-03 ResultService

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/assessment/src/services/result.service.ts` (new). Test file: `backend/libs/assessment/src/services/result.service.spec.ts`. |
| Classes and methods | ResultService: read |
| What to do | **Call BaseModel** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) for control A01; do not rebuild it.<br>**Call BaseModel** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) for control A01; do not rebuild it.<br>`read`:<br>1. QuizAttemptRepository.findOwned for a submitted attempt (control: another customer's attempt gives 404 and nothing is returned).<br>2. Read counts, pass mark and passed flag from the stored row.<br>3. QuizAttemptLessonRepository.listForAttempt and LessonTitleReaderPort.titles in the customer's language (lesson id and title only, control).<br>4. Certificate id and serial when issued (read through CertificateIssuerPort.currentFor, see slice 5 stand-in). |
| Depends on | QuizAttemptRepository.findOwned (ST-CUS06-007-BE-07); QuizAttemptLessonRepository.listForAttempt (ST-CUS06-007-BE-09); LessonTitleReaderPort.titles (ST-CUS06-005-BE-09); CertificateIssuerPort.currentFor (ST-CUS06-005-BE-10) |
| Test first | Cases TC-CUS06-006-J01, TC-CUS06-006-J02, TC-CUS06-006-J03, TC-CUS06-006-J04, TC-CUS06-006-J05, TC-CUS06-006-J06, TC-CUS06-006-J07, TC-CUS06-006-J08, TC-CUS06-006-J09, TC-CUS06-006-S01, TC-CUS06-006-S04. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/services/result.service.ts` |
| OWASP | A01 · AC-SEC-CUS-14-01; AC-SEC-CUS-15-02 · A result - when API-ASM-06 is called by a customer other than the owner of the attempt : it is refused and nothing is returned.; A result of another customer's attempt - when it is requested : it is refused and nothing is returned. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS06-006-J01, TC-CUS06-006-J02, TC-CUS06-006-J03, TC-CUS06-006-J04, TC-CUS06-006-J05, TC-CUS06-006-J06, TC-CUS06-006-J07, TC-CUS06-006-J08, TC-CUS06-006-J09, TC-CUS06-006-S01, TC-CUS06-006-S04). The security test TC-CUS06-006-S01 of AC-SEC-CUS-14-01 passes, and `@owasp A01 AC-SEC-CUS-14-01` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS06-006-S04 of AC-SEC-CUS-15-02 passes, and `@owasp A01 AC-SEC-CUS-15-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-006-BE-04 AnswerKeyLeakTest

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/tests/api/assessment/answer-key-leak.spec.ts` (new). Test file: `backend/tests/api/assessment/answer-key-leak.spec.spec.ts`. |
| Classes and methods | AnswerKeyLeakTest: assertNoKey |
| What to do | **Call LogMasker** (LLD-EPIC-PLT-01, ST-PLT01-011-BE-02) for control A02; do not rebuild it.<br>`assertNoKey`: control Run every route of the epic and a forced failure; assert that no body, log line or error holds correctOption, answerKey or the right option of a drawn question. |
| Depends on | LogMasker.mask (LLD-EPIC-PLT-01, ST-PLT01-011-BE-02); SensitiveFieldList (LLD-EPIC-PLT-01, ST-PLT01-011-BE-01) |
| Test first | Cases TC-CUS06-006-S06. This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/tests/api/assessment/answer-key-leak.spec.ts` |
| OWASP | A02 · AC-SEC-CUS-06-X-04 · The stored answer key of the questions - when any customer-facing response, log line or error is produced : it never contains the correct option. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS06-006-S06). The security test TC-CUS06-006-S06 of AC-SEC-CUS-06-X-04 passes, and `@owasp A02 AC-SEC-CUS-06-X-04` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS06-006-BE-01 | AC-US-CUS06-006-01, AC-US-CUS06-006-02, AC-US-CUS06-006-03, AC-US-CUS06-006-04, AC-US-CUS06-006-05, AC-US-CUS06-006-06, AC-US-CUS06-006-07, AC-US-CUS06-006-08, AC-US-CUS06-006-09, AC-US-CUS06-006-12, AC-US-CUS06-006-16 | TC-CUS06-006-P01, TC-CUS06-006-P02, TC-CUS06-006-P03, TC-CUS06-006-P04, TC-CUS06-006-P05, TC-CUS06-006-P06, TC-CUS06-006-P07, TC-CUS06-006-P08, TC-CUS06-006-P09, TC-CUS06-006-S03, TC-CUS06-006-S07, TC-CUS06-006-C06 | `backend/apps/customer-api/src/controllers/assessment/assessment.controller.ts` | section 6, slice 6 |
| ST-CUS06-006-BE-02 | AC-US-CUS06-006-11, AC-US-CUS06-006-14 | TC-CUS06-006-S02, TC-CUS06-006-S05 | `backend/apps/customer-api/src/transformer/assessment/result.transformer.ts` | section 6, slice 6 |
| ST-CUS06-006-BE-03 | AC-US-CUS06-006-01, AC-US-CUS06-006-02, AC-US-CUS06-006-03, AC-US-CUS06-006-04, AC-US-CUS06-006-05, AC-US-CUS06-006-06, AC-US-CUS06-006-07, AC-US-CUS06-006-08, AC-US-CUS06-006-09, AC-US-CUS06-006-10, AC-US-CUS06-006-13 | TC-CUS06-006-J01, TC-CUS06-006-J02, TC-CUS06-006-J03, TC-CUS06-006-J04, TC-CUS06-006-J05, TC-CUS06-006-J06, TC-CUS06-006-J07, TC-CUS06-006-J08, TC-CUS06-006-J09, TC-CUS06-006-S01, TC-CUS06-006-S04 | `backend/libs/assessment/src/services/result.service.ts` | section 6, slice 6 |
| ST-CUS06-006-BE-04 | AC-US-CUS06-006-15 | TC-CUS06-006-S06 | `backend/tests/api/assessment/answer-key-leak.spec.ts` | section 6, slice 6 |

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
| TBD-CUS06-06 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-06-assessment-v0.1.md, the story and the pseudo-code. |
