# Sub-tasks · US-CUS06-010 Customer reads the quiz introduction and starts, continues or restarts the quiz

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS06-010** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS06-010 Customer reads the quiz introduction and starts, continues or restarts the quiz |
| Epic | EPIC-CUS-06 (Assessment: quiz, hazard check, scoring and awareness check) |
| Layer | Front end |
| Story size | Medium |
| Built from | LLD-EPIC-CUS-06-assessment-v0.1.md, slice 10; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 12 |
| Acceptance criteria | 10 (1 security) |
| Contracts | API-ASM-01, API-ASM-02, API-ASM-03 |
| Items decided later (TBD) | TBD-CUS06-01, TBD-CUS06-09, TBD-CUS06-10 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an end-to-end test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS06-010-01 | AC-CUS-11-01 | Given a signed-in customer with no attempt, when the screen opens, then it shows the number of questions (from the tenant setting, sample 10), that each has three options and one right answer, and that some questions have a picture. | TC-CUS06-010-J01 | TC-CUS06-010-E01 | ST-CUS06-010-FE-02 |
| AC-US-CUS06-010-02 | AC-CUS-11-02 | Given the screen, when it opens, then it states "No timer" with "Take as long as you need." and "You can skip" with "Skip a question and come back to it before you submit." | TC-CUS06-010-J02 | TC-CUS06-010-E02 | ST-CUS06-010-FE-02 |
| {blue}AC-US-CUS06-010-03{/blue} | AC-CUS-11-03 | {blue}Given the screen, when it opens, then it shows the tenant's pass mark: "Pass mark 7 of 10" with "Pass to get your Safety Ready certificate."{/blue} | TC-CUS06-010-J03 | TC-CUS06-010-E03 | ST-CUS06-010-FE-02 |
| AC-US-CUS06-010-04 | AC-CUS-11-04 | Given a customer with no attempt in progress, when they tap Start the quiz, then a new attempt starts, earlier answers of any unsubmitted attempt are cleared and question 1 of CUS-12 opens. | TC-CUS06-010-J04 | TC-CUS06-010-E04 | ST-CUS06-010-FE-02 |
| AC-US-CUS06-010-05 | AC-CUS-11-05 | Given a customer with saved answers in an unsubmitted attempt, when the screen opens, then it says "You have a quiz in progress.", the button Continue where I stopped is shown and the button Start the quiz reads Start again. | TC-CUS06-010-J05 | TC-CUS06-010-E05 | ST-CUS06-010-FE-02 |
| AC-US-CUS06-010-06 | AC-CUS-11-06 | Given a customer with saved answers, when they tap Continue where I stopped, then the quiz opens with all saved answers and skips kept. | TC-CUS06-010-J06 | TC-CUS06-010-E06 | ST-CUS06-010-FE-02 |
| AC-US-CUS06-010-07 | AC-CUS-11-07 | Given a customer with saved answers, when they tap Start again, then the old unsubmitted attempt is closed, a new draw is made and question 1 opens with no answers. | TC-CUS06-010-J07 | TC-CUS06-010-E07 | ST-CUS06-010-FE-02 |
| {blue}AC-US-CUS06-010-08{/blue} | AC-CUS-11-08 | {blue}Given a customer who has already passed, when the screen opens, then it shows "You already passed this quiz" with the score and the buttons See my certificate and Take the quiz again.{/blue} | TC-CUS06-010-J08 | TC-CUS06-010-E08 | ST-CUS06-010-FE-02 |
| AC-US-CUS06-010-09 | AC-CUS-11-09 | Given the tenant has set a limit of tries and it is reached, when the screen opens, then Start the quiz is not offered and the screen says so. | TC-CUS06-010-J09 | TC-CUS06-010-E09 | ST-CUS06-010-FE-02 |
| AC-US-CUS06-010-10 | AC-SEC-CUS-11-03 | Given a customer who taps Start the quiz twice quickly, when both calls arrive with the same Idempotency-Key, then only one attempt is created. | TC-CUS06-010-S01 (security) | - | ST-CUS06-010-FE-02, ST-CUS06-010-FE-04, ST-CUS06-010-FE-06 |

| Contract | Contract check | Card |
|---|---|---|
| API-ASM-01 | TC-CUS06-010-C01 | ST-CUS06-010-FE-02 |
| API-ASM-02 | TC-CUS06-010-C02 | ST-CUS06-010-FE-02 |
| API-ASM-03 | TC-CUS06-010-C03 | ST-CUS06-010-FE-02 |

The UX cases (one per state of the screen, at 390 px and 1440 px, English and Hindi) are owned by card ST-CUS06-010-FE-02:

| UX case | Screen and state | HF page |
|---|---|---|
| UX-CUS-11-main | CUS-11 main view | HF-CUS-11-assessment-introduction.html |
| UX-CUS-11-quiz-in-progress | CUS-11 Quiz in progress | HF-CUS-11-assessment-introduction.html#quiz-in-progress |
| UX-CUS-11-quiz-already-passed | CUS-11 Quiz already passed | HF-CUS-11-assessment-introduction.html#quiz-already-passed |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| OutputEncoder | ST-PLT01-003-FE-01 | ST-CUS06-010-FE-02, ST-CUS06-010-FE-03 |
| SecureRandom | ST-PLT01-008-BE-01 | ST-CUS06-010-FE-06 |

## 4. Work order (test first)

Start with card ST-CUS06-010-FE-02: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS06-010-FE-02 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS06-010-FE-09 | supporting unit test | AssessmentTypes: (types) |
| 2 | ST-CUS06-010-FE-12 | supporting unit test | AddressMap: routes |
| 3 | ST-CUS06-010-FE-10 | supporting unit test | AssessmentTextEn: (texts) |
| 4 | ST-CUS06-010-FE-11 | supporting unit test | AssessmentTextHi: (texts) |
| 5 | ST-CUS06-010-FE-08 | supporting unit test | assessmentService: getSummary, startAttempt |
| 6 | ST-CUS06-010-FE-05 | supporting unit test | useAssessmentSummary: query |
| 7 | ST-CUS06-010-FE-06 | TC-CUS06-010-S01 | useStartAttempt: mutate |
| 8 | ST-CUS06-010-FE-07 | supporting unit test | assessmentKeys: all, summary, attempt, result |
| 9 | ST-CUS06-010-FE-02 | TC-CUS06-010-E01, TC-CUS06-010-J01, TC-CUS06-010-E02, TC-CUS06-010-J02, TC-CUS06-010-E03, TC-CUS06-010-J03, TC-CUS06-010-E04, TC-CUS06-010-J04, TC-CUS06-010-E05, TC-CUS06-010-J05, TC-CUS06-010-E06, TC-CUS06-010-J06, TC-CUS06-010-E07, TC-CUS06-010-J07, TC-CUS06-010-E08, TC-CUS06-010-J08, TC-CUS06-010-E09, TC-CUS06-010-J09, TC-CUS06-010-S01, TC-CUS06-010-C01, TC-CUS06-010-C02, TC-CUS06-010-C03 | AssessmentIntroPage: render |
| 10 | ST-CUS06-010-FE-03 | supporting unit test | FactCard: render |
| 11 | ST-CUS06-010-FE-04 | TC-CUS06-010-S01 | IntroActions: render |
| 12 | ST-CUS06-010-FE-01 | supporting unit test | QuizIntroRoute: render |

## 5. The sub-tasks

### ST-CUS06-010-FE-01 QuizIntroRoute

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/app/(customer)/quiz/page.tsx` (new). |
| Classes and methods | QuizIntroRoute: render |
| What to do | `render`: Return AssessmentIntroPage only; no logic here (F1). The signed-out check is done by CustomerLayout (LLD-EPIC-CUS-02). |
| Depends on | AssessmentIntroPage (ST-CUS06-010-FE-02) |
| Test first | Component test: the route renders its feature component inside the shell and holds no logic. No case id of its own: it carries US-CUS06-010. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/frontend/src/app/(customer)/quiz/page.tsx` |
| HF reference | HF-CUS-11-assessment-introduction.html; states main, quiz-in-progress, quiz-already-passed; blocks the whole screen; UX cases UX-CUS-11-main, UX-CUS-11-quiz-in-progress, UX-CUS-11-quiz-already-passed |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-010-FE-02 AssessmentIntroPage

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/assessment/components/AssessmentIntroPage/AssessmentIntroPage.tsx` (new). Test file: `frontend/src/features/assessment/components/AssessmentIntroPage/AssessmentIntroPage.test.tsx`. |
| Classes and methods | AssessmentIntroPage: render |
| What to do | `render`:<br>1. Read the summary with useAssessmentSummary; while it loads show the loading state of the shell.<br>2. Draw the title, the assistant line (AssistantCard of LLD-EPIC-CUS-04, ST-CUS04-009-FE-02) and four FactCard from the summary numbers (never typed here, F19).<br>3. Choose the state from the summary status: not started, in progress (Continue and Start again), passed (View result); a 409 NOT_ENOUGH_QUESTIONS shows the cannot-start notice.<br>4. All text through useText; the tenant's source line is shown as text (OutputEncoder).<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | FactCard (ST-CUS06-010-FE-03); OutputEncoder (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) |
| Test first | Cases TC-CUS06-010-C01, TC-CUS06-010-C02, TC-CUS06-010-C03, TC-CUS06-010-E01, TC-CUS06-010-E02, TC-CUS06-010-E03, TC-CUS06-010-E04, TC-CUS06-010-E05, TC-CUS06-010-E06, TC-CUS06-010-E07, TC-CUS06-010-E08, TC-CUS06-010-E09, TC-CUS06-010-J01, TC-CUS06-010-J02, TC-CUS06-010-J03, TC-CUS06-010-J04, TC-CUS06-010-J05, TC-CUS06-010-J06, TC-CUS06-010-J07, TC-CUS06-010-J08, TC-CUS06-010-J09, TC-CUS06-010-S01. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/frontend/src/features/assessment/components/AssessmentIntroPage/AssessmentIntroPage.tsx` |
| OWASP | A04 · AC-SEC-CUS-11-03 · Also proved here, built in another card: AC-SEC-CUS-11-03 A customer who taps Start the quiz twice quickly - when both calls arrive with the same Idempotency-Key : only one attempt is created. (built in ST-CUS06-002-BE-01, Reuse IdempotencyInterceptor (LLD-EPIC-PLT-01)) |
| HF reference | HF-CUS-11-assessment-introduction.html; states main, quiz-in-progress, quiz-already-passed; blocks Title and assistant line (Mitra, AI assistant); Source line (question bank); UX cases UX-CUS-11-main, UX-CUS-11-quiz-in-progress, UX-CUS-11-quiz-already-passed |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS06-010-C01, TC-CUS06-010-C02, TC-CUS06-010-C03, TC-CUS06-010-E01, TC-CUS06-010-E02, TC-CUS06-010-E03, TC-CUS06-010-E04, TC-CUS06-010-E05, TC-CUS06-010-E06, TC-CUS06-010-E07, TC-CUS06-010-E08, TC-CUS06-010-E09, TC-CUS06-010-J01, TC-CUS06-010-J02, TC-CUS06-010-J03, TC-CUS06-010-J04, TC-CUS06-010-J05, TC-CUS06-010-J06, TC-CUS06-010-J07, TC-CUS06-010-J08, TC-CUS06-010-J09, TC-CUS06-010-S01). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-010-FE-03 FactCard

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/assessment/components/FactCard/FactCard.tsx` (new). Test file: `frontend/src/features/assessment/components/FactCard/FactCard.test.tsx`. |
| Classes and methods | FactCard: render |
| What to do | `render`:<br>1. Show the heading and the line given by the parent; numbers (10 questions, pass mark 7 of 10) arrive as props from the summary.<br>2. Text only, through OutputEncoder; no logic. |
| Depends on | OutputEncoder (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CUS06-010. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/frontend/src/features/assessment/components/FactCard/FactCard.tsx` |
| HF reference | HF-CUS-11-assessment-introduction.html; states main, quiz-in-progress, quiz-already-passed; blocks Four fact cards: 10 questions, three answers, no timer, you can skip, pass mark 7 of 10; UX cases UX-CUS-11-main, UX-CUS-11-quiz-in-progress, UX-CUS-11-quiz-already-passed |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-010-FE-04 IntroActions

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/assessment/components/IntroActions/IntroActions.tsx` (new). Test file: `frontend/src/features/assessment/components/IntroActions/IntroActions.test.tsx`. |
| Classes and methods | IntroActions: render |
| What to do | `render`:<br>1. Show Start the quiz when status is not started; Continue where I stopped and Start again when in progress; View result when passed.<br>2. Start and Start again call useStartAttempt (new Idempotency-Key per tap, button off while the call runs); Continue opens the saved question number.<br>3. Hide Start when no tries are left and show the tries message instead. |
| Depends on | none (can start at once) |
| Test first | Cases TC-CUS06-010-S01. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/frontend/src/features/assessment/components/IntroActions/IntroActions.tsx` |
| HF reference | HF-CUS-11-assessment-introduction.html; states main, quiz-in-progress, quiz-already-passed; blocks Three button sets: Start the quiz / Continue where I stopped and Start again / Passed: View result; UX cases UX-CUS-11-main, UX-CUS-11-quiz-in-progress, UX-CUS-11-quiz-already-passed |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS06-010-S01). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-010-FE-05 useAssessmentSummary

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/assessment/hooks/useAssessmentSummary.ts` (new). Test file: `frontend/src/features/assessment/hooks/useAssessmentSummary.test.ts`. |
| Classes and methods | useAssessmentSummary: query |
| What to do | `query`:<br>1. Call assessmentService.getSummary through the shared api client with key assessmentKeys.summary; do not keep the data in local storage.<br>2. Return loading, error and data; a 409 NOT_ENOUGH_QUESTIONS is returned as a named error for the cannot-start state. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-CUS06-010. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/frontend/src/features/assessment/hooks/useAssessmentSummary.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-11-assessment-introduction.html; UX-CUS-11-main, UX-CUS-11-quiz-in-progress, UX-CUS-11-quiz-already-passed) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-010-FE-06 useStartAttempt

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/assessment/hooks/useStartAttempt.ts` (new). Test file: `frontend/src/features/assessment/hooks/useStartAttempt.test.ts`. |
| Classes and methods | useStartAttempt: mutate |
| What to do | `mutate`: Create one Idempotency-Key per tap (SecureRandom of the browser), disable the button while the call runs (control: a double tap sends the same key), call assessmentService.startAttempt and open the first question. |
| Depends on | assessmentService.startAttempt (ST-CUS06-010-FE-08); SecureRandom (LLD-EPIC-PLT-01, ST-PLT01-008-BE-01) |
| Test first | Cases TC-CUS06-010-S01. Unit test (Vitest): loading, success and each error state. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/frontend/src/features/assessment/hooks/useStartAttempt.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-11-assessment-introduction.html; UX-CUS-11-main, UX-CUS-11-quiz-in-progress, UX-CUS-11-quiz-already-passed) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS06-010-S01). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-010-FE-07 assessmentKeys

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/assessment/hooks/assessment.keys.ts` (new). Test file: `frontend/src/features/assessment/hooks/assessment.keys.test.ts`. |
| Classes and methods | assessmentKeys: all, summary, attempt, result |
| What to do | `all`: Return ['assessment']; every other key starts with it so one call can drop the quiz cache.<br>`summary`: Return ['assessment', 'summary'].<br>`attempt`: Return ['assessment', 'attempt', attemptId].<br>`result`: Return ['assessment', 'result', attemptId]. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-CUS06-010. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/frontend/src/features/assessment/hooks/assessment.keys.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-11-assessment-introduction.html; UX-CUS-11-main, UX-CUS-11-quiz-in-progress, UX-CUS-11-quiz-already-passed) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-010-FE-08 assessmentService

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/assessment/services/assessment.service.ts` (new). Test file: `frontend/src/features/assessment/services/assessment.service.test.ts`. |
| Classes and methods | assessmentService: getSummary, startAttempt |
| What to do | `getResult`: GET the result route (API-ASM-06) through the shared api client with the attempt id; return the typed result; never add an answer key. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the call goes through ApiClient with the right method, address and body; answers map to the contract. No case id of its own: it carries US-CUS06-010. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/frontend/src/features/assessment/services/assessment.service.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-11-assessment-introduction.html; UX-CUS-11-main, UX-CUS-11-quiz-in-progress, UX-CUS-11-quiz-already-passed) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-010-FE-09 AssessmentTypes

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/assessment/types/assessment.types.ts` (new). Test file: `frontend/src/features/assessment/types/assessment.types.test.ts`. |
| Classes and methods | AssessmentTypes: (types) |
| What to do | 1. LLD says: (types)<br>2. Per the LLD slice 10: (types) |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the helper does what its pseudo-code says. No case id of its own: it carries US-CUS06-010. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/frontend/src/features/assessment/types/assessment.types.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-11-assessment-introduction.html; UX-CUS-11-main, UX-CUS-11-quiz-in-progress, UX-CUS-11-quiz-already-passed) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-010-FE-10 AssessmentTextEn

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/resources/en/assessment.ts` (new). |
| Classes and methods | AssessmentTextEn: (texts) |
| What to do | 1. LLD says: (texts)<br>2. Per the LLD slice 10: (texts) |
| Depends on | none (can start at once) |
| Test first | Unit test: every key exists in English and Hindi. No case id of its own: it carries US-CUS06-010. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/frontend/resources/en/assessment.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-11-assessment-introduction.html; UX-CUS-11-main, UX-CUS-11-quiz-in-progress, UX-CUS-11-quiz-already-passed) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-010-FE-11 AssessmentTextHi

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/resources/hi/assessment.ts` (new). |
| Classes and methods | AssessmentTextHi: (texts) |
| What to do | 1. LLD says: (texts)<br>2. Per the LLD slice 10: (texts) |
| Depends on | none (can start at once) |
| Test first | Unit test: every key exists in English and Hindi. No case id of its own: it carries US-CUS06-010. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/frontend/resources/hi/assessment.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-11-assessment-introduction.html; UX-CUS-11-main, UX-CUS-11-quiz-in-progress, UX-CUS-11-quiz-already-passed) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-010-FE-12 AddressMap

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/constants/addressMap.ts` (extend). Test file: `frontend/src/constants/addressMap.test.ts`. |
| Classes and methods | AddressMap: routes |
| What to do | `routes`:<br>1. Add quiz, quiz/[number], quiz/review and quiz/result to ROUTES (F18) (the fifth is the result route for both outcomes); a component never writes an address as text.<br>2. (suggested) menu group name quiz, to confirm. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the helper does what its pseudo-code says. No case id of its own: it carries US-CUS06-010. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/frontend/src/constants/addressMap.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-11-assessment-introduction.html; UX-CUS-11-main, UX-CUS-11-quiz-in-progress, UX-CUS-11-quiz-already-passed) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS06-010-FE-01 | - | - | `frontend/src/app/(customer)/quiz/page.tsx` | section 6, slice 10 |
| ST-CUS06-010-FE-02 | AC-US-CUS06-010-01, AC-US-CUS06-010-02, {blue}AC-US-CUS06-010-03, AC-US-CUS06-010-04, AC-US-CUS06-010-05, AC-US-CUS06-010-06, AC-US-CUS06-010-07, {blue}AC-US-CUS06-010-08, AC-US-CUS06-010-09, AC-US-CUS06-010-10 | TC-CUS06-010-E01, TC-CUS06-010-J01, TC-CUS06-010-E02, TC-CUS06-010-J02, TC-CUS06-010-E03, TC-CUS06-010-J03, TC-CUS06-010-E04, TC-CUS06-010-J04, TC-CUS06-010-E05, TC-CUS06-010-J05, TC-CUS06-010-E06, TC-CUS06-010-J06, TC-CUS06-010-E07, TC-CUS06-010-J07, TC-CUS06-010-E08, TC-CUS06-010-J08, TC-CUS06-010-E09, TC-CUS06-010-J09, TC-CUS06-010-S01, TC-CUS06-010-C01, TC-CUS06-010-C02, TC-CUS06-010-C03 | `frontend/src/features/assessment/components/AssessmentIntroPage/AssessmentIntroPage.tsx` | section 6, slice 10 |
| ST-CUS06-010-FE-03 | - | - | `frontend/src/features/assessment/components/FactCard/FactCard.tsx` | section 6, slice 10 |
| ST-CUS06-010-FE-04 | AC-US-CUS06-010-10 | TC-CUS06-010-S01 | `frontend/src/features/assessment/components/IntroActions/IntroActions.tsx` | section 6, slice 10 |
| ST-CUS06-010-FE-05 | - | - | `frontend/src/features/assessment/hooks/useAssessmentSummary.ts` | section 6, slice 10 |
| ST-CUS06-010-FE-06 | AC-US-CUS06-010-10 | TC-CUS06-010-S01 | `frontend/src/features/assessment/hooks/useStartAttempt.ts` | section 6, slice 10 |
| ST-CUS06-010-FE-07 | - | - | `frontend/src/features/assessment/hooks/assessment.keys.ts` | section 6, slice 10 |
| ST-CUS06-010-FE-08 | - | - | `frontend/src/features/assessment/services/assessment.service.ts` | section 6, slice 10 |
| ST-CUS06-010-FE-09 | - | - | `frontend/src/features/assessment/types/assessment.types.ts` | section 6, slice 10 |
| ST-CUS06-010-FE-10 | - | - | `frontend/resources/en/assessment.ts` | section 6, slice 10 |
| ST-CUS06-010-FE-11 | - | - | `frontend/resources/hi/assessment.ts` | section 6, slice 10 |
| ST-CUS06-010-FE-12 | - | - | `frontend/src/constants/addressMap.ts` | section 6, slice 10 |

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
| TBD-CUS06-01/TBD-CUS06-09/TBD-CUS06-10 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-06-assessment-v0.1.md, the story and the pseudo-code. |
