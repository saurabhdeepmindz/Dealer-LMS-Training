# Sub-tasks · US-CUS06-013 Customer sees a passed result and the way to the certificate

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS06-013** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS06-013 Customer sees a passed result and the way to the certificate |
| Epic | EPIC-CUS-06 (Assessment: quiz, hazard check, scoring and awareness check) |
| Layer | Front end |
| Story size | Medium |
| Built from | LLD-EPIC-CUS-06-assessment-v0.1.md, slice 13; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 7 |
| Acceptance criteria | 11 (1 security) |
| Contracts | API-ASM-06 |
| Items decided later (TBD) | TBD-CUS06-06, TBD-CUS06-10, TBD-CUS06-12 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an end-to-end test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS06-013-01 | AC-CUS-14-01 | Given a submitted attempt at or above the pass mark, when the screen opens, then it shows the score as a percentage in a ring and the number correct out of the total. | TC-CUS06-013-J01 | TC-CUS06-013-E01 | ST-CUS06-013-FE-02 |
| AC-US-CUS06-013-02 | AC-CUS-14-02 | Given the screen, when it opens, then it shows the tenant's pass mark that was used for this attempt (sample "Pass mark: 7 of 10 (70%)"). | TC-CUS06-013-J02 | TC-CUS06-013-E02 | ST-CUS06-013-FE-02 |
| AC-US-CUS06-013-03 | AC-CUS-14-03 | Given the screen, when it opens, then the breakdown lists Correct, Wrong and "Skipped (counted as wrong)", and states that skipped counts as wrong. | TC-CUS06-013-J03 | TC-CUS06-013-E03 | ST-CUS06-013-FE-02 |
| AC-US-CUS06-013-04 | AC-CUS-14-04 | Given the screen, when it opens, then the badge says "You passed". | TC-CUS06-013-J04 | TC-CUS06-013-E04 | ST-CUS06-013-FE-02 |
| AC-US-CUS06-013-05 | AC-CUS-14-05 | Given a pass with all stages complete, when the customer taps Get my certificate, then the Safety Ready certificate opens (EPIC-CUS-07, FR-030). | TC-CUS06-013-J05 | TC-CUS06-013-E05 | ST-CUS06-013-FE-02 |
| AC-US-CUS06-013-06 | AC-CUS-14-06 | Given the screen, when it opens, then the note "The right answers are not shown after submitting." is shown and no question or right answer is listed. | TC-CUS06-013-J06 | TC-CUS06-013-E06 | ST-CUS06-013-FE-02 |
| AC-US-CUS06-013-07 | AC-CUS-14-07 | Given the screen, when it opens, then no wording presents the score as a licence or a test of riding skill. | TC-CUS06-013-J07 | TC-CUS06-013-E07 | ST-CUS06-013-FE-02 |
| AC-US-CUS06-013-08 | AC-CUS-14-08 | Given a customer who opens the result without a quiz (the sample state), when the screen opens, then it shows a sample result of 80 percent, clearly as a sample, and no score is stored. | TC-CUS06-013-J08 | TC-CUS06-013-E08 | ST-CUS06-013-FE-02 |
| AC-US-CUS06-013-09 | AC-CUS-14-09 | Given the screen is open, when the stored score is below the pass mark, then CUS-15 opens instead. | TC-CUS06-013-J09 | TC-CUS06-013-E09 | ST-CUS06-013-FE-02 |
| AC-US-CUS06-013-10 | AC-CUS-14-10 | Given the customer taps Back to home, when the screen closes, then the programme home opens. | TC-CUS06-013-J10 | TC-CUS06-013-E10 | ST-CUS06-013-FE-02 |
| AC-US-CUS06-013-11 | AC-SEC-CUS-14-04 | Given the score shown on screen, when the device or the request is changed by the customer, then the stored result and the certificate do not change, because the score was worked out on the server. | TC-CUS06-013-S01 (security) | - | ST-CUS06-013-FE-02 |

| Contract | Contract check | Card |
|---|---|---|
| API-ASM-06 | TC-CUS06-013-C06 | ST-CUS06-013-FE-02 |

The UX cases (one per state of the screen, at 390 px and 1440 px, English and Hindi) are owned by card ST-CUS06-013-FE-02:

| UX case | Screen and state | HF page |
|---|---|---|
| UX-CUS-14-main | CUS-14 main view | HF-CUS-14-quiz-result-passed.html |
| UX-CUS-14-opened-without-a-quiz-sample-result-80-percent | CUS-14 Opened without a quiz: sample result 80 percent | HF-CUS-14-quiz-result-passed.html#opened-without-a-quiz-sample-result-80-percent |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| OutputEncoder | ST-PLT01-003-FE-01 | ST-CUS06-013-FE-05 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| ResultNotPassedPage | ST-CUS06-014-FE-01 | ST-CUS06-013-FE-01 |

## 4. Work order (test first)

Start with card ST-CUS06-013-FE-02: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS06-013-FE-02 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS06-013-FE-07 | supporting unit test | assessmentService: getResult |
| 2 | ST-CUS06-013-FE-06 | supporting unit test | useResult: query |
| 3 | ST-CUS06-013-FE-02 | TC-CUS06-013-E01, TC-CUS06-013-J01, TC-CUS06-013-E02, TC-CUS06-013-J02, TC-CUS06-013-E03, TC-CUS06-013-J03, TC-CUS06-013-E04, TC-CUS06-013-J04, TC-CUS06-013-E05, TC-CUS06-013-J05, TC-CUS06-013-E06, TC-CUS06-013-J06, TC-CUS06-013-E07, TC-CUS06-013-J07, TC-CUS06-013-E08, TC-CUS06-013-J08, TC-CUS06-013-E09, TC-CUS06-013-J09, TC-CUS06-013-E10, TC-CUS06-013-J10, TC-CUS06-013-S01, TC-CUS06-013-C06 | ResultPassedPage: render |
| 4 | ST-CUS06-013-FE-03 | supporting unit test | ScoreRing: render |
| 5 | ST-CUS06-013-FE-04 | supporting unit test | ResultBreakdown: render |
| 6 | ST-CUS06-013-FE-05 | supporting unit test | LessonsToRevisitList: render |
| 7 | ST-CUS06-013-FE-01 | supporting unit test | ResultRoute: render |

## 5. The sub-tasks

### ST-CUS06-013-FE-01 ResultRoute

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/app/(customer)/quiz/result/page.tsx` (new). |
| Classes and methods | ResultRoute: render |
| What to do | `render`: Return the passed or the not-passed page: ResultPassedPage when the stored result is passed, ResultNotPassedPage otherwise (the choice is read from useResult, never from the address). |
| Depends on | ResultPassedPage (ST-CUS06-013-FE-02); ResultNotPassedPage (ST-CUS06-014-FE-01) |
| Test first | Component test: the route renders its feature component inside the shell and holds no logic. No case id of its own: it carries US-CUS06-013. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/frontend/src/app/(customer)/quiz/result/page.tsx` |
| HF reference | HF-CUS-14-quiz-result-passed.html; states main, opened-without-a-quiz-sample-result-80-percent; blocks the whole screen; UX cases UX-CUS-14-main, UX-CUS-14-opened-without-a-quiz-sample-result-80-percent |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-013-FE-02 ResultPassedPage

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/assessment/components/ResultPassedPage/ResultPassedPage.tsx` (new). Test file: `frontend/src/features/assessment/components/ResultPassedPage/ResultPassedPage.test.tsx`. |
| Classes and methods | ResultPassedPage: render |
| What to do | `render`:<br>1. Read the result with useResult; show the title, the assistant line with the first name from the session, ScoreRing and ResultBreakdown, and LessonsToRevisitList.<br>2. Show the note that right answers are not shown after submitting; never word the score as a licence or a riding test (FR-029.3).<br>3. Get my certificate opens the certificate (EPIC-CUS-07); Back to home opens the home.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | ScoreRing (ST-CUS06-013-FE-03); ResultBreakdown (ST-CUS06-013-FE-04); LessonsToRevisitList (ST-CUS06-013-FE-05) |
| Test first | Cases TC-CUS06-013-C06, TC-CUS06-013-E01, TC-CUS06-013-E02, TC-CUS06-013-E03, TC-CUS06-013-E04, TC-CUS06-013-E05, TC-CUS06-013-E06, TC-CUS06-013-E07, TC-CUS06-013-E08, TC-CUS06-013-E09, TC-CUS06-013-E10, TC-CUS06-013-J01, TC-CUS06-013-J02, TC-CUS06-013-J03, TC-CUS06-013-J04, TC-CUS06-013-J05, TC-CUS06-013-J06, TC-CUS06-013-J07, TC-CUS06-013-J08, TC-CUS06-013-J09, TC-CUS06-013-J10, TC-CUS06-013-S01. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/frontend/src/features/assessment/components/ResultPassedPage/ResultPassedPage.tsx` |
| OWASP | A04 · AC-SEC-CUS-14-04 · Also proved here, built in another card: AC-SEC-CUS-14-04 The score shown on screen - when the device or the request is changed by the customer : the stored result and the certificate do not change, because the score was worked out on the server. (built in ST-CUS06-005-BE-04, New) |
| HF reference | HF-CUS-14-quiz-result-passed.html; states main, opened-without-a-quiz-sample-result-80-percent; blocks Header and Well done, ! You passed.; Buttons: Get my certificate, Back to home; UX cases UX-CUS-14-main, UX-CUS-14-opened-without-a-quiz-sample-result-80-percent |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS06-013-C06, TC-CUS06-013-E01, TC-CUS06-013-E02, TC-CUS06-013-E03, TC-CUS06-013-E04, TC-CUS06-013-E05, TC-CUS06-013-E06, TC-CUS06-013-E07, TC-CUS06-013-E08, TC-CUS06-013-E09, TC-CUS06-013-E10, TC-CUS06-013-J01, TC-CUS06-013-J02, TC-CUS06-013-J03, TC-CUS06-013-J04, TC-CUS06-013-J05, TC-CUS06-013-J06, TC-CUS06-013-J07, TC-CUS06-013-J08, TC-CUS06-013-J09, TC-CUS06-013-J10, TC-CUS06-013-S01). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-013-FE-03 ScoreRing

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/assessment/components/ScoreRing/ScoreRing.tsx` (new). Test file: `frontend/src/features/assessment/components/ScoreRing/ScoreRing.test.tsx`. |
| Classes and methods | ScoreRing: render |
| What to do | `render`:<br>1. Draw the percent given by the parent (worked out on the server) and the words You passed or Not passed yet; the number is never worked out here.<br>2. Give the ring a text alternative such as 8 out of 10 correct. |
| Depends on | none (can start at once) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CUS06-013. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/frontend/src/features/assessment/components/ScoreRing/ScoreRing.tsx` |
| HF reference | HF-CUS-14-quiz-result-passed.html; states main, opened-without-a-quiz-sample-result-80-percent; blocks Ring 80%, You passed, 8 out of 10 correct, pass mark line; UX cases UX-CUS-14-main, UX-CUS-14-opened-without-a-quiz-sample-result-80-percent |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-013-FE-04 ResultBreakdown

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/assessment/components/ResultBreakdown/ResultBreakdown.tsx` (new). Test file: `frontend/src/features/assessment/components/ResultBreakdown/ResultBreakdown.test.tsx`. |
| Classes and methods | ResultBreakdown: render |
| What to do | `render`:<br>1. Show three counts; Skipped is labelled Skipped (counted as wrong) with its own number.<br>2. Shared by the passed and not-passed pages; values come from the result. |
| Depends on | none (can start at once) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CUS06-013. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/frontend/src/features/assessment/components/ResultBreakdown/ResultBreakdown.tsx` |
| HF reference | HF-CUS-14-quiz-result-passed.html; states main, opened-without-a-quiz-sample-result-80-percent; blocks Ring 80%, You passed, 8 out of 10 correct, pass mark line; Correct, Wrong, Skipped (counted as wrong); UX cases UX-CUS-14-main, UX-CUS-14-opened-without-a-quiz-sample-result-80-percent |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-013-FE-05 LessonsToRevisitList

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/assessment/components/LessonsToRevisitList/LessonsToRevisitList.tsx` (new). Test file: `frontend/src/features/assessment/components/LessonsToRevisitList/LessonsToRevisitList.test.tsx`. |
| Classes and methods | LessonsToRevisitList: render |
| What to do | `render`:<br>1. Show each lesson title with a count such as 2 questions to review; a tap opens that lesson (Awareness or Education).<br>2. Titles are shown as text (OutputEncoder); an empty list draws nothing. |
| Depends on | OutputEncoder (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CUS06-013. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/frontend/src/features/assessment/components/LessonsToRevisitList/LessonsToRevisitList.tsx` |
| HF reference | HF-CUS-14-quiz-result-passed.html; states main, opened-without-a-quiz-sample-result-80-percent; blocks Lessons to revisit (Helmet tips, Hazard scenarios); UX cases UX-CUS-14-main, UX-CUS-14-opened-without-a-quiz-sample-result-80-percent |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-013-FE-06 useResult

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/assessment/hooks/useResult.ts` (new). Test file: `frontend/src/features/assessment/hooks/useResult.test.ts`. |
| Classes and methods | useResult: query |
| What to do | `query`: Call assessmentService.getResult with key assessmentKeys.result; mark the data as not cacheable on the device. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-CUS06-013. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/frontend/src/features/assessment/hooks/useResult.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-14-quiz-result-passed.html; UX-CUS-14-main, UX-CUS-14-opened-without-a-quiz-sample-result-80-percent) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-013-FE-07 assessmentService

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/assessment/services/assessment.service.ts` (extend). Test file: `frontend/src/features/assessment/services/assessment.service.test.ts`. |
| Classes and methods | assessmentService: getResult |
| What to do | `getResult`: GET the result route (API-ASM-06) through the shared api client with the attempt id; return the typed result; never add an answer key. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the call goes through ApiClient with the right method, address and body; answers map to the contract. No case id of its own: it carries US-CUS06-013. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/frontend/src/features/assessment/services/assessment.service.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-14-quiz-result-passed.html; UX-CUS-14-main, UX-CUS-14-opened-without-a-quiz-sample-result-80-percent) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS06-013-FE-01 | - | - | `frontend/src/app/(customer)/quiz/result/page.tsx` | section 6, slice 13 |
| ST-CUS06-013-FE-02 | AC-US-CUS06-013-01, AC-US-CUS06-013-02, AC-US-CUS06-013-03, AC-US-CUS06-013-04, AC-US-CUS06-013-05, AC-US-CUS06-013-06, AC-US-CUS06-013-07, AC-US-CUS06-013-08, AC-US-CUS06-013-09, AC-US-CUS06-013-10, AC-US-CUS06-013-11 | TC-CUS06-013-E01, TC-CUS06-013-J01, TC-CUS06-013-E02, TC-CUS06-013-J02, TC-CUS06-013-E03, TC-CUS06-013-J03, TC-CUS06-013-E04, TC-CUS06-013-J04, TC-CUS06-013-E05, TC-CUS06-013-J05, TC-CUS06-013-E06, TC-CUS06-013-J06, TC-CUS06-013-E07, TC-CUS06-013-J07, TC-CUS06-013-E08, TC-CUS06-013-J08, TC-CUS06-013-E09, TC-CUS06-013-J09, TC-CUS06-013-E10, TC-CUS06-013-J10, TC-CUS06-013-S01, TC-CUS06-013-C06 | `frontend/src/features/assessment/components/ResultPassedPage/ResultPassedPage.tsx` | section 6, slice 13 |
| ST-CUS06-013-FE-03 | - | - | `frontend/src/features/assessment/components/ScoreRing/ScoreRing.tsx` | section 6, slice 13 |
| ST-CUS06-013-FE-04 | - | - | `frontend/src/features/assessment/components/ResultBreakdown/ResultBreakdown.tsx` | section 6, slice 13 |
| ST-CUS06-013-FE-05 | - | - | `frontend/src/features/assessment/components/LessonsToRevisitList/LessonsToRevisitList.tsx` | section 6, slice 13 |
| ST-CUS06-013-FE-06 | - | - | `frontend/src/features/assessment/hooks/useResult.ts` | section 6, slice 13 |
| ST-CUS06-013-FE-07 | - | - | `frontend/src/features/assessment/services/assessment.service.ts` | section 6, slice 13 |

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
| TBD-CUS06-06/TBD-CUS06-10/TBD-CUS06-12 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-06-assessment-v0.1.md, the story and the pseudo-code. |
