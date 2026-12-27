# Sub-tasks · US-CUS06-014 Customer sees a not-passed result, the lessons to look at again and tries again

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS06-014** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS06-014 Customer sees a not-passed result, the lessons to look at again and tries again |
| Epic | EPIC-CUS-06 (Assessment: quiz, hazard check, scoring and awareness check) |
| Layer | Front end |
| Story size | Medium |
| Built from | LLD-EPIC-CUS-06-assessment-v0.1.md, slice 14; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 2 |
| Acceptance criteria | 12 (1 security) |
| Contracts | API-ASM-02, API-ASM-06 |
| Items decided later (TBD) | TBD-CUS06-10, TBD-CUS06-13 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an end-to-end test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS06-014-01 | AC-CUS-15-01 | Given a submitted attempt below the pass mark, when the screen opens, then it shows "Not passed yet" with the score as a percentage and the number correct out of the total, in kind words and not as a failure message. | TC-CUS06-014-J01 | TC-CUS06-014-E01 | ST-CUS06-014-FE-01 |
| AC-US-CUS06-014-02 | AC-CUS-15-02 | Given the screen, when it opens, then it shows the pass mark needed ("You need 7 out of 10 (70%) to pass.") and the badge says not passed. | TC-CUS06-014-J02 | TC-CUS06-014-E02 | ST-CUS06-014-FE-01 |
| AC-US-CUS06-014-03 | AC-CUS-15-03 | Given wrong or skipped questions, when the screen opens, then the list Lessons to look at again shows the topic of those questions with a count for each. | TC-CUS06-014-J03 | TC-CUS06-014-E03 | ST-CUS06-014-FE-01 |
| AC-US-CUS06-014-04 | AC-CUS-15-04 | Given a topic in the list, when the customer taps it, then the lesson opens (Awareness lesson or Education lesson, WF-06 or WF-07). | TC-CUS06-014-J04 | TC-CUS06-014-E04 | ST-CUS06-014-FE-01 |
| AC-US-CUS06-014-05 | AC-CUS-15-05 | Given tries are left, when the customer taps Try the quiz again, then a new attempt is drawn, earlier answers are cleared and question 1 of CUS-12 opens. | TC-CUS06-014-J05 | TC-CUS06-014-E05 | ST-CUS06-014-FE-01 |
| {blue}AC-US-CUS06-014-06{/blue} | AC-CUS-15-06 | {blue}Given the tenant has not set a limit (retakes are unlimited by default, K-D21), when the customer fails again, then Try the quiz again is offered every time.{/blue} | TC-CUS06-014-J06 | TC-CUS06-014-E06 | ST-CUS06-014-FE-01 |
| AC-US-CUS06-014-07 | AC-CUS-15-07 | Given the screen, when it opens, then no wording presents the score as a licence or a test of riding skill. | TC-CUS06-014-J07 | TC-CUS06-014-E07 | ST-CUS06-014-FE-01 |
| AC-US-CUS06-014-08 | AC-CUS-15-08 | Given a customer who opens the result without a quiz (the sample state), when the screen opens, then it shows a sample result of 50 percent as a sample and no score is stored. | TC-CUS06-014-J08 | TC-CUS06-014-E08 | ST-CUS06-014-FE-01 |
| {blue}AC-US-CUS06-014-09{/blue} | AC-CUS-15-09 | {blue}Given the tenant has set a limit of tries and it is reached, when the screen opens, then Try the quiz again is not offered and a message says no tries are left.{/blue} | TC-CUS06-014-J09 | TC-CUS06-014-E09 | ST-CUS06-014-FE-01 |
| AC-US-CUS06-014-10 | AC-CUS-15-10 | Given the stored score is at or above the pass mark, when the screen would open, then CUS-14 opens instead. | TC-CUS06-014-J10 | TC-CUS06-014-E10 | ST-CUS06-014-FE-01 |
| AC-US-CUS06-014-11 | AC-CUS-15-11 | Given the customer taps Back to home, when the screen closes, then the programme home opens. | TC-CUS06-014-J11 | TC-CUS06-014-E11 | ST-CUS06-014-FE-01 |
| AC-US-CUS06-014-12 | AC-SEC-CUS-15-01 | Given the tenant has set a limit of tries and it is reached, when the customer calls API-ASM-02 directly, then it is refused with the conflict error and no attempt is created; the screen shows the retry-limit message. | TC-CUS06-014-S01 (security) | - | ST-CUS06-014-FE-01 |

| Contract | Contract check | Card |
|---|---|---|
| API-ASM-02 | TC-CUS06-014-C02 | ST-CUS06-014-FE-01 |
| API-ASM-06 | TC-CUS06-014-C06 | ST-CUS06-014-FE-01 |

The UX cases (one per state of the screen, at 390 px and 1440 px, English and Hindi) are owned by card ST-CUS06-014-FE-01:

| UX case | Screen and state | HF page |
|---|---|---|
| UX-CUS-15-main | CUS-15 main view | HF-CUS-15-quiz-result-not-passed.html |
| UX-CUS-15-opened-without-a-quiz-sample-result-50-percent | CUS-15 Opened without a quiz: sample result 50 percent | HF-CUS-15-quiz-result-not-passed.html#opened-without-a-quiz-sample-result-50-percent |
| UX-CUS-15-retry-limit-reached | CUS-15 Retry limit reached | HF-CUS-15-quiz-result-not-passed.html#retry-limit-reached |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| QuizStore | ST-CUS06-011-FE-09 | ST-CUS06-014-FE-01 |
| ResultPassedPage | ST-CUS06-013-FE-02 | ST-CUS06-014-FE-02 |
| LessonsToRevisitList | ST-CUS06-013-FE-05 | ST-CUS06-014-FE-01 |

## 4. Work order (test first)

Start with card ST-CUS06-014-FE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS06-014-FE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS06-014-FE-01 | TC-CUS06-014-E01, TC-CUS06-014-J01, TC-CUS06-014-E02, TC-CUS06-014-J02, TC-CUS06-014-E03, TC-CUS06-014-J03, TC-CUS06-014-E04, TC-CUS06-014-J04, TC-CUS06-014-E05, TC-CUS06-014-J05, TC-CUS06-014-E06, TC-CUS06-014-J06, TC-CUS06-014-E07, TC-CUS06-014-J07, TC-CUS06-014-E08, TC-CUS06-014-J08, TC-CUS06-014-E09, TC-CUS06-014-J09, TC-CUS06-014-E10, TC-CUS06-014-J10, TC-CUS06-014-E11, TC-CUS06-014-J11, TC-CUS06-014-S01, TC-CUS06-014-C02, TC-CUS06-014-C06 | ResultNotPassedPage: render |
| 2 | ST-CUS06-014-FE-02 | supporting unit test | ResultRoute: render |

## 5. The sub-tasks

### ST-CUS06-014-FE-01 ResultNotPassedPage

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/assessment/components/ResultNotPassedPage/ResultNotPassedPage.tsx` (new). Test file: `frontend/src/features/assessment/components/ResultNotPassedPage/ResultNotPassedPage.test.tsx`. |
| Classes and methods | ResultNotPassedPage: render |
| What to do | `render`:<br>1. Read the result with useResult; show Not passed yet, the counts and the pass mark, the kind assistant line and LessonsToRevisitList.<br>2. Try the quiz again starts a new attempt (API-ASM-02) and clears earlier answers in QuizStore; with no tries left show the retry-limit notice instead (wording not final, P-1).<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | LessonsToRevisitList (ST-CUS06-013-FE-05); QuizStore (ST-CUS06-011-FE-09) |
| Test first | Cases TC-CUS06-014-C02, TC-CUS06-014-C06, TC-CUS06-014-E01, TC-CUS06-014-E02, TC-CUS06-014-E03, TC-CUS06-014-E04, TC-CUS06-014-E05, TC-CUS06-014-E06, TC-CUS06-014-E07, TC-CUS06-014-E08, TC-CUS06-014-E09, TC-CUS06-014-E10, TC-CUS06-014-E11, TC-CUS06-014-J01, TC-CUS06-014-J02, TC-CUS06-014-J03, TC-CUS06-014-J04, TC-CUS06-014-J05, TC-CUS06-014-J06, TC-CUS06-014-J07, TC-CUS06-014-J08, TC-CUS06-014-J09, TC-CUS06-014-J10, TC-CUS06-014-J11, TC-CUS06-014-S01. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/frontend/src/features/assessment/components/ResultNotPassedPage/ResultNotPassedPage.tsx` |
| OWASP | A04 · AC-SEC-CUS-15-01 · Also proved here, built in another card: AC-SEC-CUS-15-01 The tenant has set a limit of tries and it is reached - when the customer calls API-ASM-02 directly : it is refused with the conflict error and no attempt is created. (built in ST-CUS06-002-BE-02, New) |
| HF reference | HF-CUS-15-quiz-result-not-passed.html; states main, opened-without-a-quiz-sample-result-50-percent, retry-limit-reached; blocks Note no limit and no waiting time; Try the quiz again; UX cases UX-CUS-15-main, UX-CUS-15-opened-without-a-quiz-sample-result-50-percent, UX-CUS-15-retry-limit-reached |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS06-014-C02, TC-CUS06-014-C06, TC-CUS06-014-E01, TC-CUS06-014-E02, TC-CUS06-014-E03, TC-CUS06-014-E04, TC-CUS06-014-E05, TC-CUS06-014-E06, TC-CUS06-014-E07, TC-CUS06-014-E08, TC-CUS06-014-E09, TC-CUS06-014-E10, TC-CUS06-014-E11, TC-CUS06-014-J01, TC-CUS06-014-J02, TC-CUS06-014-J03, TC-CUS06-014-J04, TC-CUS06-014-J05, TC-CUS06-014-J06, TC-CUS06-014-J07, TC-CUS06-014-J08, TC-CUS06-014-J09, TC-CUS06-014-J10, TC-CUS06-014-J11, TC-CUS06-014-S01). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-014-FE-02 ResultRoute

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/app/(customer)/quiz/result/page.tsx` (extend). |
| Classes and methods | ResultRoute: render |
| What to do | `render`: Return the passed or the not-passed page: ResultPassedPage when the stored result is passed, ResultNotPassedPage otherwise (the choice is read from useResult, never from the address). |
| Depends on | ResultPassedPage (ST-CUS06-013-FE-02); ResultNotPassedPage (ST-CUS06-014-FE-01) |
| Test first | Component test: the route renders its feature component inside the shell and holds no logic. No case id of its own: it carries US-CUS06-014. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/frontend/src/app/(customer)/quiz/result/page.tsx` |
| HF reference | HF-CUS-15-quiz-result-not-passed.html; states main, opened-without-a-quiz-sample-result-50-percent, retry-limit-reached; blocks the whole screen; UX cases UX-CUS-15-main, UX-CUS-15-opened-without-a-quiz-sample-result-50-percent, UX-CUS-15-retry-limit-reached |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS06-014-FE-01 | AC-US-CUS06-014-01, AC-US-CUS06-014-02, AC-US-CUS06-014-03, AC-US-CUS06-014-04, AC-US-CUS06-014-05, {blue}AC-US-CUS06-014-06, AC-US-CUS06-014-07, AC-US-CUS06-014-08, {blue}AC-US-CUS06-014-09, AC-US-CUS06-014-10, AC-US-CUS06-014-11, AC-US-CUS06-014-12 | TC-CUS06-014-E01, TC-CUS06-014-J01, TC-CUS06-014-E02, TC-CUS06-014-J02, TC-CUS06-014-E03, TC-CUS06-014-J03, TC-CUS06-014-E04, TC-CUS06-014-J04, TC-CUS06-014-E05, TC-CUS06-014-J05, TC-CUS06-014-E06, TC-CUS06-014-J06, TC-CUS06-014-E07, TC-CUS06-014-J07, TC-CUS06-014-E08, TC-CUS06-014-J08, TC-CUS06-014-E09, TC-CUS06-014-J09, TC-CUS06-014-E10, TC-CUS06-014-J10, TC-CUS06-014-E11, TC-CUS06-014-J11, TC-CUS06-014-S01, TC-CUS06-014-C02, TC-CUS06-014-C06 | `frontend/src/features/assessment/components/ResultNotPassedPage/ResultNotPassedPage.tsx` | section 6, slice 14 |
| ST-CUS06-014-FE-02 | - | - | `frontend/src/app/(customer)/quiz/result/page.tsx` | section 6, slice 14 |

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
| TBD-CUS06-10/TBD-CUS06-13 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-06-assessment-v0.1.md, the story and the pseudo-code. |
