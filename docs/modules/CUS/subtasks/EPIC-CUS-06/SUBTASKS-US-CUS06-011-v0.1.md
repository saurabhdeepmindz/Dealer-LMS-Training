# Sub-tasks · US-CUS06-011 Customer answers or skips one question at a time

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS06-011** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS06-011 Customer answers or skips one question at a time |
| Epic | EPIC-CUS-06 (Assessment: quiz, hazard check, scoring and awareness check) |
| Layer | Front end |
| Story size | High |
| Built from | LLD-EPIC-CUS-06-assessment-v0.1.md, slice 11; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 10 |
| Acceptance criteria | 18 (1 security) |
| Contracts | API-ASM-03, API-ASM-04 |
| Items decided later (TBD) | TBD-CUS06-04, TBD-CUS06-10, TBD-CUS06-11 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an end-to-end test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS06-011-01 | AC-CUS-12-01 | Given an attempt in progress, when a question opens, then the heading shows "Question 1 of 10" and one marker per question, dark when answered and light when open. | TC-CUS06-011-J01 | TC-CUS06-011-E01 | ST-CUS06-011-FE-02 |
| AC-US-CUS06-011-02 | AC-CUS-12-02 | Given a question, when it is shown, then it has exactly three options and one can be chosen at a time. | TC-CUS06-011-J02 | TC-CUS06-011-E02 | ST-CUS06-011-FE-02 |
| AC-US-CUS06-011-03 | AC-CUS-12-03 | Given a question with a picture, when it is shown, then the picture sits above the options and is large enough to read on a phone. | TC-CUS06-011-J03 | TC-CUS06-011-E03 | ST-CUS06-011-FE-02 |
| AC-US-CUS06-011-04 | AC-CUS-12-04 | Given a question without a picture, when it is shown, then no empty picture area is left above the options. | TC-CUS06-011-J04 | TC-CUS06-011-E04 | ST-CUS06-011-FE-02 |
| AC-US-CUS06-011-05 | AC-CUS-12-05 | Given the screen, when it opens, then the note "No timer. Take your time." is shown and no countdown runs. | TC-CUS06-011-J05 | TC-CUS06-011-E05 | ST-CUS06-011-FE-02 |
| AC-US-CUS06-011-06 | AC-CUS-12-06 | Given no option is chosen, when the question is shown, then Next is switched off and Skip this question is available. | TC-CUS06-011-J06 | TC-CUS06-011-E06 | ST-CUS06-011-FE-02 |
| AC-US-CUS06-011-07 | AC-CUS-12-07 | Given a customer taps an option, when it is chosen, then it is shown in dark grey, not green or red, and the answer is saved. | TC-CUS06-011-J07 | TC-CUS06-011-E07 | ST-CUS06-011-FE-02 |
| AC-US-CUS06-011-08 | AC-CUS-12-08 | Given an option is chosen and the tenant has not switched on the right-answer display, when the customer moves on, then no right or wrong message and no correct answer is shown. | TC-CUS06-011-J08 | TC-CUS06-011-E08 | ST-CUS06-011-FE-02 |
| {blue}AC-US-CUS06-011-09{/blue} | AC-CUS-12-09 | {blue}Given the tenant has switched on the right-answer display, when the customer checks an answer, then the screen shows whether it was right, the correct answer and, where the bank has one, a short reason; until it is checked the chosen option stays neutral.{/blue} | TC-CUS06-011-J09 | TC-CUS06-011-E09 | ST-CUS06-011-FE-02 |
| AC-US-CUS06-011-10 | AC-CUS-12-10 | Given an option is chosen, when the customer taps another option, then the first is cleared and the new one is selected. | TC-CUS06-011-J10 | TC-CUS06-011-E10 | ST-CUS06-011-FE-02 |
| AC-US-CUS06-011-11 | AC-CUS-12-11 | Given an option is chosen, when the customer taps Next, then the next question opens; on the last question the button reads Review my answers and opens CUS-13. | TC-CUS06-011-J11 | TC-CUS06-011-E11 | ST-CUS06-011-FE-02 |
| AC-US-CUS06-011-12 | AC-CUS-12-12 | Given a question, when the customer taps Skip this question, then it is skipped, its marker stays light and the next question opens; on the last question CUS-13 opens. | TC-CUS06-011-J12 | TC-CUS06-011-E12 | ST-CUS06-011-FE-02 |
| AC-US-CUS06-011-13 | AC-CUS-12-13 | Given a skipped question, when it is opened again, then the customer may still choose an option before Submit and sees "Question 1 was skipped. You can answer it before you submit." | TC-CUS06-011-J13 | TC-CUS06-011-E13 | ST-CUS06-011-FE-02 |
| AC-US-CUS06-011-14 | AC-CUS-12-14 | Given the customer opened this question from the review, when they change or choose an answer, then the answer is saved and the button Back to my answers returns to CUS-13 with the row updated. | TC-CUS06-011-J14 | TC-CUS06-011-E14 | ST-CUS06-011-FE-02 |
| {blue}AC-US-CUS06-011-15{/blue} | AC-CUS-12-15 | {blue}Given the first question, when the customer taps Back, then CUS-11 opens and the saved answers are kept.{/blue} | TC-CUS06-011-J15 | TC-CUS06-011-E15 | ST-CUS06-011-FE-02 |
| {blue}AC-US-CUS06-011-16{/blue} | AC-CUS-12-20 | {blue}Given the customer's language, when a question is shown, then the question and options appear in that language where the bank has it.{/blue} | TC-CUS06-011-J16 | TC-CUS06-011-E16 | ST-CUS06-011-FE-02 |
| {blue}AC-US-CUS06-011-17{/blue} | AC-CUS-12-21 | {blue}Given the tenant sets a number of questions other than 10, when the quiz starts, then the progress shows that number.{/blue} | TC-CUS06-011-J17 | TC-CUS06-011-E17 | ST-CUS06-011-FE-02 |
| AC-US-CUS06-011-18 | AC-SEC-CUS-12-05 | Given a question text that carries markup or script, when it is shown, then it is shown as plain text and does not run. | TC-CUS06-011-S01 (security) | - | ST-CUS06-011-FE-02, ST-CUS06-011-FE-04 |

| Contract | Contract check | Card |
|---|---|---|
| API-ASM-03 | TC-CUS06-011-C03 | ST-CUS06-011-FE-02 |
| API-ASM-04 | TC-CUS06-011-C04 | ST-CUS06-011-FE-02 |

The UX cases (one per state of the screen, at 390 px and 1440 px, English and Hindi) are owned by card ST-CUS06-011-FE-02:

| UX case | Screen and state | HF page |
|---|---|---|
| UX-CUS-12-main | CUS-12 main view | HF-CUS-12-quiz-question.html |
| UX-CUS-12-answer-chosen | CUS-12 Answer chosen | HF-CUS-12-quiz-question.html#answer-chosen |
| UX-CUS-12-question-skipped | CUS-12 Question skipped | HF-CUS-12-quiz-question.html#question-skipped |
| UX-CUS-12-opened-from-the-review | CUS-12 Opened from the review | HF-CUS-12-quiz-question.html#opened-from-the-review |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| OutputEncoder | ST-PLT01-003-FE-01 | ST-CUS06-011-FE-02, ST-CUS06-011-FE-04 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| assessmentService | ST-CUS06-010-FE-08 | ST-CUS06-011-FE-07 |

## 4. Work order (test first)

Start with card ST-CUS06-011-FE-02: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS06-011-FE-02 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS06-011-FE-09 | supporting unit test | QuizStore: setCurrent, setPending |
| 2 | ST-CUS06-011-FE-08 | supporting unit test | answerSchema: parse |
| 3 | ST-CUS06-011-FE-10 | supporting unit test | assessmentService: getAttempt, saveAnswer |
| 4 | ST-CUS06-011-FE-06 | supporting unit test | useAttempt: query |
| 5 | ST-CUS06-011-FE-07 | supporting unit test | useSaveAnswer: mutate |
| 6 | ST-CUS06-011-FE-02 | TC-CUS06-011-E01, TC-CUS06-011-J01, TC-CUS06-011-E02, TC-CUS06-011-J02, TC-CUS06-011-E03, TC-CUS06-011-J03, TC-CUS06-011-E04, TC-CUS06-011-J04, TC-CUS06-011-E05, TC-CUS06-011-J05, TC-CUS06-011-E06, TC-CUS06-011-J06, TC-CUS06-011-E07, TC-CUS06-011-J07, TC-CUS06-011-E08, TC-CUS06-011-J08, TC-CUS06-011-E09, TC-CUS06-011-J09, TC-CUS06-011-E10, TC-CUS06-011-J10, TC-CUS06-011-E11, TC-CUS06-011-J11, TC-CUS06-011-E12, TC-CUS06-011-J12, TC-CUS06-011-E13, TC-CUS06-011-J13, TC-CUS06-011-E14, TC-CUS06-011-J14, TC-CUS06-011-E15, TC-CUS06-011-J15, TC-CUS06-011-E16, TC-CUS06-011-J16, TC-CUS06-011-E17, TC-CUS06-011-J17, TC-CUS06-011-S01, TC-CUS06-011-C03, TC-CUS06-011-C04 | QuizQuestionPage: render |
| 7 | ST-CUS06-011-FE-03 | supporting unit test | QuestionPicture: render |
| 8 | ST-CUS06-011-FE-04 | TC-CUS06-011-S01 | OptionList: render |
| 9 | ST-CUS06-011-FE-05 | supporting unit test | QuestionProgress: render |
| 10 | ST-CUS06-011-FE-01 | supporting unit test | QuizQuestionRoute: render |

## 5. The sub-tasks

### ST-CUS06-011-FE-01 QuizQuestionRoute

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/app/(customer)/quiz/[number]/page.tsx` (new). |
| Classes and methods | QuizQuestionRoute: render |
| What to do | `render`: Read the number from the path and pass it to QuizQuestionPage; an unknown number is not found (no logic here, F1). |
| Depends on | QuizQuestionPage (ST-CUS06-011-FE-02) |
| Test first | Component test: the route renders its feature component inside the shell and holds no logic. No case id of its own: it carries US-CUS06-011. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/frontend/src/app/(customer)/quiz/[number]/page.tsx` |
| HF reference | HF-CUS-12-quiz-question.html; states main, answer-chosen, question-skipped, opened-from-the-review; blocks the whole screen; UX cases UX-CUS-12-main, UX-CUS-12-answer-chosen, UX-CUS-12-question-skipped, UX-CUS-12-opened-from-the-review |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-011-FE-02 QuizQuestionPage

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/assessment/components/QuizQuestionPage/QuizQuestionPage.tsx` (new). Test file: `frontend/src/features/assessment/components/QuizQuestionPage/QuizQuestionPage.test.tsx`. |
| Classes and methods | QuizQuestionPage: render |
| What to do | **Call OutputEncoder** (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) for control A03; do not rebuild it.<br>`render`:<br>1. Read the attempt with useAttempt and the number from the route; draw QuestionProgress, the question text (OutputEncoder), QuestionPicture and OptionList.<br>2. Next stays off until an option is chosen; Skip this question is always on; Clear my answer removes the choice (saves a skip).<br>3. On choose or skip, validate with answerSchema, call assessmentService.saveAnswer and keep the position in QuizStore; the page shows no right or wrong.<br>4. Back on the first question goes to the introduction (to confirm, TBD-CUS06-11); the last Next opens the review.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | QuestionProgress (ST-CUS06-011-FE-05); OutputEncoder (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01); QuestionPicture (ST-CUS06-011-FE-03); OptionList (ST-CUS06-011-FE-04); QuizStore (ST-CUS06-011-FE-09) |
| Test first | Cases TC-CUS06-011-C03, TC-CUS06-011-C04, TC-CUS06-011-E01, TC-CUS06-011-E02, TC-CUS06-011-E03, TC-CUS06-011-E04, TC-CUS06-011-E05, TC-CUS06-011-E06, TC-CUS06-011-E07, TC-CUS06-011-E08, TC-CUS06-011-E09, TC-CUS06-011-E10, TC-CUS06-011-E11, TC-CUS06-011-E12, TC-CUS06-011-E13, TC-CUS06-011-E14, TC-CUS06-011-E15, TC-CUS06-011-E16, TC-CUS06-011-E17, TC-CUS06-011-J01, TC-CUS06-011-J02, TC-CUS06-011-J03, TC-CUS06-011-J04, TC-CUS06-011-J05, TC-CUS06-011-J06, TC-CUS06-011-J07, TC-CUS06-011-J08, TC-CUS06-011-J09, TC-CUS06-011-J10, TC-CUS06-011-J11, TC-CUS06-011-J12, TC-CUS06-011-J13, TC-CUS06-011-J14, TC-CUS06-011-J15, TC-CUS06-011-J16, TC-CUS06-011-J17, TC-CUS06-011-S01. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/frontend/src/features/assessment/components/QuizQuestionPage/QuizQuestionPage.tsx` |
| OWASP | A03 · AC-SEC-CUS-12-05 · A question text that carries markup or script - when it is shown : it is shown as plain text and does not run. |
| HF reference | HF-CUS-12-quiz-question.html; states main, answer-chosen, question-skipped, opened-from-the-review; blocks Question text; Clear my answer, Next, Skip this question, Back on the first question; UX cases UX-CUS-12-main, UX-CUS-12-answer-chosen, UX-CUS-12-question-skipped, UX-CUS-12-opened-from-the-review |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS06-011-C03, TC-CUS06-011-C04, TC-CUS06-011-E01, TC-CUS06-011-E02, TC-CUS06-011-E03, TC-CUS06-011-E04, TC-CUS06-011-E05, TC-CUS06-011-E06, TC-CUS06-011-E07, TC-CUS06-011-E08, TC-CUS06-011-E09, TC-CUS06-011-E10, TC-CUS06-011-E11, TC-CUS06-011-E12, TC-CUS06-011-E13, TC-CUS06-011-E14, TC-CUS06-011-E15, TC-CUS06-011-E16, TC-CUS06-011-E17, TC-CUS06-011-J01, TC-CUS06-011-J02, TC-CUS06-011-J03, TC-CUS06-011-J04, TC-CUS06-011-J05, TC-CUS06-011-J06, TC-CUS06-011-J07, TC-CUS06-011-J08, TC-CUS06-011-J09, TC-CUS06-011-J10, TC-CUS06-011-J11, TC-CUS06-011-J12, TC-CUS06-011-J13, TC-CUS06-011-J14, TC-CUS06-011-J15, TC-CUS06-011-J16, TC-CUS06-011-J17, TC-CUS06-011-S01). The security test TC-CUS06-011-S01 of AC-SEC-CUS-12-05 passes, and `@owasp A03 AC-SEC-CUS-12-05` is in the class block of the pseudo-code; the class is not marked built before. The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-011-FE-03 QuestionPicture

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/assessment/components/QuestionPicture/QuestionPicture.tsx` (new). Test file: `frontend/src/features/assessment/components/QuestionPicture/QuestionPicture.test.tsx`. |
| Classes and methods | QuestionPicture: render |
| What to do | `render`:<br>1. When the attempt gives a picture address, show it large above the options with a text alternative; when it gives none, draw nothing and leave no empty space.<br>2. The address is the signed, time-limited one from the API; the component never builds an address itself. |
| Depends on | none (can start at once) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CUS06-011. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/frontend/src/features/assessment/components/QuestionPicture/QuestionPicture.tsx` |
| HF reference | HF-CUS-12-quiz-question.html; states main, answer-chosen, question-skipped, opened-from-the-review; blocks Question picture (sign); UX cases UX-CUS-12-main, UX-CUS-12-answer-chosen, UX-CUS-12-question-skipped, UX-CUS-12-opened-from-the-review |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-011-FE-04 OptionList

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/assessment/components/OptionList/OptionList.tsx` (new). Test file: `frontend/src/features/assessment/components/OptionList/OptionList.test.tsx`. |
| Classes and methods | OptionList: render |
| What to do | `render`:<br>1. Show three options as plain text (OutputEncoder); selected option in dark grey, never green or red.<br>2. Report a tap to the parent with the option number 1, 2 or 3; a second tap on the same option keeps it. |
| Depends on | OutputEncoder (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) |
| Test first | Cases TC-CUS06-011-S01. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/frontend/src/features/assessment/components/OptionList/OptionList.tsx` |
| HF reference | HF-CUS-12-quiz-question.html; states main, answer-chosen, question-skipped, opened-from-the-review; blocks Three options; UX cases UX-CUS-12-main, UX-CUS-12-answer-chosen, UX-CUS-12-question-skipped, UX-CUS-12-opened-from-the-review |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS06-011-S01). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-011-FE-05 QuestionProgress

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/assessment/components/QuestionProgress/QuestionProgress.tsx` (new). Test file: `frontend/src/features/assessment/components/QuestionProgress/QuestionProgress.test.tsx`. |
| Classes and methods | QuestionProgress: render |
| What to do | `render`:<br>1. Show the heading Question n of N from the attempt and one marker per question: dark when answered, light when open.<br>2. Numbers come from the attempt, not from the device. |
| Depends on | none (can start at once) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CUS06-011. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/frontend/src/features/assessment/components/QuestionProgress/QuestionProgress.tsx` |
| HF reference | HF-CUS-12-quiz-question.html; states main, answer-chosen, question-skipped, opened-from-the-review; blocks Progress bar Question 1 of 10; UX cases UX-CUS-12-main, UX-CUS-12-answer-chosen, UX-CUS-12-question-skipped, UX-CUS-12-opened-from-the-review |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-011-FE-06 useAttempt

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/assessment/hooks/useAttempt.ts` (new). Test file: `frontend/src/features/assessment/hooks/useAttempt.test.ts`. |
| Classes and methods | useAttempt: query |
| What to do | `query`: Call assessmentService.getAttempt with key assessmentKeys.attempt; the data holds no answer key. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-CUS06-011. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/frontend/src/features/assessment/hooks/useAttempt.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-12-quiz-question.html; UX-CUS-12-main, UX-CUS-12-answer-chosen, UX-CUS-12-question-skipped, UX-CUS-12-opened-from-the-review) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-011-FE-07 useSaveAnswer

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/assessment/hooks/useSaveAnswer.ts` (new). Test file: `frontend/src/features/assessment/hooks/useSaveAnswer.test.ts`. |
| Classes and methods | useSaveAnswer: mutate |
| What to do | `mutate`: On Next or Skip call assessmentService.saveAnswer(attemptId, questionId, option or null) with a new Idempotency-Key; validate with answerSchema first; on failure keep the choice on screen and show the save error (offline handling is the offline queue of EPIC-CUS-02). |
| Depends on | answerSchema.parse (ST-CUS06-011-FE-08); assessmentService.saveAnswer (ST-CUS06-010-FE-08) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-CUS06-011. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/frontend/src/features/assessment/hooks/useSaveAnswer.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-12-quiz-question.html; UX-CUS-12-main, UX-CUS-12-answer-chosen, UX-CUS-12-question-skipped, UX-CUS-12-opened-from-the-review) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-011-FE-08 answerSchema

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/assessment/schemas/answerSchema.ts` (new). Test file: `frontend/src/features/assessment/schemas/answerSchema.test.ts`. |
| Classes and methods | answerSchema: parse |
| What to do | `parse`: Accept option 1, 2, 3 or null (skipped) and a question id; refuse anything else with a field error; the server checks again. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): good and bad values with the exact field messages. No case id of its own: it carries US-CUS06-011. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/frontend/src/features/assessment/schemas/answerSchema.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-12-quiz-question.html; UX-CUS-12-main, UX-CUS-12-answer-chosen, UX-CUS-12-question-skipped, UX-CUS-12-opened-from-the-review) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-011-FE-09 QuizStore

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/assessment/store/quiz.store.ts` (new). Test file: `frontend/src/features/assessment/store/quiz.store.test.ts`. |
| Classes and methods | QuizStore: setCurrent, setPending |
| What to do | `setCurrent`: Store the number only; the answers stay on the server (F9). Clear it on submit and on a new attempt.<br>`setPending`: Store the question and option while the save call runs so that the screen can show the saving state; clear it when the call ends. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): set, read, clear; nothing is kept after clear. No case id of its own: it carries US-CUS06-011. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/frontend/src/features/assessment/store/quiz.store.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-12-quiz-question.html; UX-CUS-12-main, UX-CUS-12-answer-chosen, UX-CUS-12-question-skipped, UX-CUS-12-opened-from-the-review) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-011-FE-10 assessmentService

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/assessment/services/assessment.service.ts` (extend). Test file: `frontend/src/features/assessment/services/assessment.service.test.ts`. |
| Classes and methods | assessmentService: getAttempt, saveAnswer |
| What to do | `getResult`: GET the result route (API-ASM-06) through the shared api client with the attempt id; return the typed result; never add an answer key. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the call goes through ApiClient with the right method, address and body; answers map to the contract. No case id of its own: it carries US-CUS06-011. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/frontend/src/features/assessment/services/assessment.service.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-12-quiz-question.html; UX-CUS-12-main, UX-CUS-12-answer-chosen, UX-CUS-12-question-skipped, UX-CUS-12-opened-from-the-review) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS06-011-FE-01 | - | - | `frontend/src/app/(customer)/quiz/[number]/page.tsx` | section 6, slice 11 |
| ST-CUS06-011-FE-02 | AC-US-CUS06-011-01, AC-US-CUS06-011-02, AC-US-CUS06-011-03, AC-US-CUS06-011-04, AC-US-CUS06-011-05, AC-US-CUS06-011-06, AC-US-CUS06-011-07, AC-US-CUS06-011-08, {blue}AC-US-CUS06-011-09, AC-US-CUS06-011-10, AC-US-CUS06-011-11, AC-US-CUS06-011-12, AC-US-CUS06-011-13, AC-US-CUS06-011-14, {blue}AC-US-CUS06-011-15, {blue}AC-US-CUS06-011-16, {blue}AC-US-CUS06-011-17, AC-US-CUS06-011-18 | TC-CUS06-011-E01, TC-CUS06-011-J01, TC-CUS06-011-E02, TC-CUS06-011-J02, TC-CUS06-011-E03, TC-CUS06-011-J03, TC-CUS06-011-E04, TC-CUS06-011-J04, TC-CUS06-011-E05, TC-CUS06-011-J05, TC-CUS06-011-E06, TC-CUS06-011-J06, TC-CUS06-011-E07, TC-CUS06-011-J07, TC-CUS06-011-E08, TC-CUS06-011-J08, TC-CUS06-011-E09, TC-CUS06-011-J09, TC-CUS06-011-E10, TC-CUS06-011-J10, TC-CUS06-011-E11, TC-CUS06-011-J11, TC-CUS06-011-E12, TC-CUS06-011-J12, TC-CUS06-011-E13, TC-CUS06-011-J13, TC-CUS06-011-E14, TC-CUS06-011-J14, TC-CUS06-011-E15, TC-CUS06-011-J15, TC-CUS06-011-E16, TC-CUS06-011-J16, TC-CUS06-011-E17, TC-CUS06-011-J17, TC-CUS06-011-S01, TC-CUS06-011-C03, TC-CUS06-011-C04 | `frontend/src/features/assessment/components/QuizQuestionPage/QuizQuestionPage.tsx` | section 6, slice 11 |
| ST-CUS06-011-FE-03 | - | - | `frontend/src/features/assessment/components/QuestionPicture/QuestionPicture.tsx` | section 6, slice 11 |
| ST-CUS06-011-FE-04 | AC-US-CUS06-011-18 | TC-CUS06-011-S01 | `frontend/src/features/assessment/components/OptionList/OptionList.tsx` | section 6, slice 11 |
| ST-CUS06-011-FE-05 | - | - | `frontend/src/features/assessment/components/QuestionProgress/QuestionProgress.tsx` | section 6, slice 11 |
| ST-CUS06-011-FE-06 | - | - | `frontend/src/features/assessment/hooks/useAttempt.ts` | section 6, slice 11 |
| ST-CUS06-011-FE-07 | - | - | `frontend/src/features/assessment/hooks/useSaveAnswer.ts` | section 6, slice 11 |
| ST-CUS06-011-FE-08 | - | - | `frontend/src/features/assessment/schemas/answerSchema.ts` | section 6, slice 11 |
| ST-CUS06-011-FE-09 | - | - | `frontend/src/features/assessment/store/quiz.store.ts` | section 6, slice 11 |
| ST-CUS06-011-FE-10 | - | - | `frontend/src/features/assessment/services/assessment.service.ts` | section 6, slice 11 |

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
| TBD-CUS06-04/TBD-CUS06-10/TBD-CUS06-11 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-06-assessment-v0.1.md, the story and the pseudo-code. |
