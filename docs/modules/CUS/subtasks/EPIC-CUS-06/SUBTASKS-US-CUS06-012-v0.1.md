# Sub-tasks · US-CUS06-012 Customer checks all answers and submits

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS06-012** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS06-012 Customer checks all answers and submits |
| Epic | EPIC-CUS-06 (Assessment: quiz, hazard check, scoring and awareness check) |
| Layer | Front end |
| Story size | Medium |
| Built from | LLD-EPIC-CUS-06-assessment-v0.1.md, slice 12; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 6 |
| Acceptance criteria | 14 (1 security) |
| Contracts | API-ASM-03, API-ASM-05 |
| Items decided later (TBD) | TBD-CUS06-10 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an end-to-end test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS06-012-01 | AC-CUS-13-01 | Given an attempt in progress, when the screen opens, then it lists all questions as rows, each with the question and either "Your answer: ..." or the word Skipped. | TC-CUS06-012-J01 | TC-CUS06-012-E01 | ST-CUS06-012-FE-02 |
| AC-US-CUS06-012-02 | AC-CUS-13-02 | Given every question has an answer, when the screen opens, then no Skipped row is shown and the button Answer the skipped ones is not shown. | TC-CUS06-012-J02 | TC-CUS06-012-E02 | ST-CUS06-012-FE-02 |
| AC-US-CUS06-012-03 | AC-CUS-13-03 | Given some questions are skipped, when the screen opens, then those rows show Skipped, the button Answer the skipped ones is shown and the note says skipped questions count as wrong. | TC-CUS06-012-J03 | TC-CUS06-012-E03 | ST-CUS06-012-FE-02 |
| AC-US-CUS06-012-04 | AC-CUS-13-04 | Given a row, when the customer taps it, then that question opens on CUS-12 to answer or change. | TC-CUS06-012-J04 | TC-CUS06-012-E04 | ST-CUS06-012-FE-02 |
| AC-US-CUS06-012-05 | AC-CUS-13-05 | Given skipped questions, when the customer taps Answer the skipped ones, then the first skipped question opens on CUS-12. | TC-CUS06-012-J05 | TC-CUS06-012-E05 | ST-CUS06-012-FE-02 |
| AC-US-CUS06-012-06 | AC-CUS-13-06 | Given every question answered, when the customer taps Submit my answers, then the attempt is submitted without a confirm dialog. | TC-CUS06-012-J06 | TC-CUS06-012-E06 | ST-CUS06-012-FE-02 |
| AC-US-CUS06-012-07 | AC-CUS-13-07 | Given some questions are skipped, when the customer taps Submit my answers, then the dialog "Submit with 2 skipped?" asks whether to submit with skipped questions that count as wrong. | TC-CUS06-012-J07 | TC-CUS06-012-E07 | ST-CUS06-012-FE-02 |
| AC-US-CUS06-012-08 | AC-CUS-13-08 | Given the confirm dialog, when the customer taps Go back, then the dialog closes, nothing is submitted and the review stays open. | TC-CUS06-012-J08 | TC-CUS06-012-E08 | ST-CUS06-012-FE-02 |
| AC-US-CUS06-012-09 | AC-CUS-13-09 | Given the confirm dialog, when the customer taps Submit anyway, then the attempt is submitted and the skipped questions are scored as wrong. | TC-CUS06-012-J09 | TC-CUS06-012-E09 | ST-CUS06-012-FE-02 |
| AC-US-CUS06-012-10 | AC-CUS-13-10 | Given a submitted attempt with a score at or above the pass mark, when the server has scored it, then CUS-14 opens; below the pass mark, CUS-15 opens. | TC-CUS06-012-J10 | TC-CUS06-012-E10 | ST-CUS06-012-FE-02 |
| {blue}AC-US-CUS06-012-11{/blue} | AC-CUS-13-11 | {blue}Given the customer taps Back, when the screen closes, then CUS-12 opens at the last question and the answers are kept.{/blue} | TC-CUS06-012-J11 | TC-CUS06-012-E11 | ST-CUS06-012-FE-02 |
| AC-US-CUS06-012-12 | AC-CUS-13-12 | Given the submit call fails (no network or server error), when the customer sees the error, then the answers stay saved, the attempt stays In progress and the customer can submit again. | TC-CUS06-012-J12 | TC-CUS06-012-E12 | ST-CUS06-012-FE-02 |
| AC-US-CUS06-012-13 | AC-CUS-06-X-01 | Given an attempt is submitted, when the result comes back, then the screen shows only what the server worked out and never computes a score itself (API-ASM-05). | TC-CUS06-012-J13 | TC-CUS06-012-E13 | ST-CUS06-012-FE-02 |
| AC-US-CUS06-012-14 | AC-SEC-CUS-13-01 | Given a submit sent twice (double tap or replay) with the same Idempotency-Key, when the second arrives, then the attempt is scored once and the second call returns the stored result. | TC-CUS06-012-S01 (security) | - | ST-CUS06-012-FE-02, ST-CUS06-012-FE-05 |

| Contract | Contract check | Card |
|---|---|---|
| API-ASM-03 | TC-CUS06-012-C03 | ST-CUS06-012-FE-02 |
| API-ASM-05 | TC-CUS06-012-C05 | ST-CUS06-012-FE-02 |

The UX cases (one per state of the screen, at 390 px and 1440 px, English and Hindi) are owned by card ST-CUS06-012-FE-02:

| UX case | Screen and state | HF page |
|---|---|---|
| UX-CUS-13-main | CUS-13 main view | HF-CUS-13-review-before-submit.html |
| UX-CUS-13-all-answered | CUS-13 All answered | HF-CUS-13-review-before-submit.html#all-answered |
| UX-CUS-13-some-skipped | CUS-13 Some skipped | HF-CUS-13-review-before-submit.html#some-skipped |
| UX-CUS-13-confirm-dialog | CUS-13 Confirm dialog | HF-CUS-13-review-before-submit.html#confirm-dialog |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| OutputEncoder | ST-PLT01-003-FE-01 | ST-CUS06-012-FE-03 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| assessmentService | ST-CUS06-010-FE-08 | ST-CUS06-012-FE-05 |

## 4. Work order (test first)

Start with card ST-CUS06-012-FE-02: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS06-012-FE-02 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS06-012-FE-06 | supporting unit test | assessmentService: submit |
| 2 | ST-CUS06-012-FE-05 | TC-CUS06-012-S01 | useSubmitAttempt: mutate |
| 3 | ST-CUS06-012-FE-02 | TC-CUS06-012-E01, TC-CUS06-012-J01, TC-CUS06-012-E02, TC-CUS06-012-J02, TC-CUS06-012-E03, TC-CUS06-012-J03, TC-CUS06-012-E04, TC-CUS06-012-J04, TC-CUS06-012-E05, TC-CUS06-012-J05, TC-CUS06-012-E06, TC-CUS06-012-J06, TC-CUS06-012-E07, TC-CUS06-012-J07, TC-CUS06-012-E08, TC-CUS06-012-J08, TC-CUS06-012-E09, TC-CUS06-012-J09, TC-CUS06-012-E10, TC-CUS06-012-J10, TC-CUS06-012-E11, TC-CUS06-012-J11, TC-CUS06-012-E12, TC-CUS06-012-J12, TC-CUS06-012-E13, TC-CUS06-012-J13, TC-CUS06-012-S01, TC-CUS06-012-C03, TC-CUS06-012-C05 | ReviewPage: render |
| 4 | ST-CUS06-012-FE-03 | supporting unit test | ReviewAnswerRow: render |
| 5 | ST-CUS06-012-FE-04 | supporting unit test | SubmitConfirmDialog: render |
| 6 | ST-CUS06-012-FE-01 | supporting unit test | ReviewRoute: render |

## 5. The sub-tasks

### ST-CUS06-012-FE-01 ReviewRoute

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/app/(customer)/quiz/review/page.tsx` (new). |
| Classes and methods | ReviewRoute: render |
| What to do | `render`: Return ReviewPage only (F1). |
| Depends on | ReviewPage (ST-CUS06-012-FE-02) |
| Test first | Component test: the route renders its feature component inside the shell and holds no logic. No case id of its own: it carries US-CUS06-012. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/frontend/src/app/(customer)/quiz/review/page.tsx` |
| HF reference | HF-CUS-13-review-before-submit.html; states main, all-answered, some-skipped, confirm-dialog; blocks the whole screen; UX cases UX-CUS-13-main, UX-CUS-13-all-answered, UX-CUS-13-some-skipped, UX-CUS-13-confirm-dialog |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-012-FE-02 ReviewPage

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/assessment/components/ReviewPage/ReviewPage.tsx` (new). Test file: `frontend/src/features/assessment/components/ReviewPage/ReviewPage.test.tsx`. |
| Classes and methods | ReviewPage: render |
| What to do | `render`:<br>1. Read the attempt with useAttempt; show Answered and Skipped counts and the note that skipped questions count as wrong.<br>2. List ReviewAnswerRow for the questions; a tap opens that question (state opened from the review).<br>3. All answered: Submit my answers sends the submit at once; some skipped: also show Answer the skipped ones and open SubmitConfirmDialog first.<br>4. Submit calls assessmentService.submit with a new Idempotency-Key; on success open the result; on failure show the failed notice and stay on the review.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | ReviewAnswerRow (ST-CUS06-012-FE-03); SubmitConfirmDialog (ST-CUS06-012-FE-04) |
| Test first | Cases TC-CUS06-012-C03, TC-CUS06-012-C05, TC-CUS06-012-E01, TC-CUS06-012-E02, TC-CUS06-012-E03, TC-CUS06-012-E04, TC-CUS06-012-E05, TC-CUS06-012-E06, TC-CUS06-012-E07, TC-CUS06-012-E08, TC-CUS06-012-E09, TC-CUS06-012-E10, TC-CUS06-012-E11, TC-CUS06-012-E12, TC-CUS06-012-E13, TC-CUS06-012-J01, TC-CUS06-012-J02, TC-CUS06-012-J03, TC-CUS06-012-J04, TC-CUS06-012-J05, TC-CUS06-012-J06, TC-CUS06-012-J07, TC-CUS06-012-J08, TC-CUS06-012-J09, TC-CUS06-012-J10, TC-CUS06-012-J11, TC-CUS06-012-J12, TC-CUS06-012-J13, TC-CUS06-012-S01. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/frontend/src/features/assessment/components/ReviewPage/ReviewPage.tsx` |
| OWASP | A04 · AC-SEC-CUS-13-01 · Also proved here, built in another card: AC-SEC-CUS-13-01 A submit sent twice (double tap or replay) with the same Idempotency-Key - when the second arrives : the attempt is scored once and the second call returns the stored result. (built in ST-CUS06-005-BE-01, Reuse IdempotencyInterceptor (LLD-EPIC-PLT-01)) |
| HF reference | HF-CUS-13-review-before-submit.html; states main, all-answered, some-skipped, confirm-dialog; blocks Counts 8 Answered, 2 Skipped and the rule Skipped questions count as wrong; UX cases UX-CUS-13-main, UX-CUS-13-all-answered, UX-CUS-13-some-skipped, UX-CUS-13-confirm-dialog |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS06-012-C03, TC-CUS06-012-C05, TC-CUS06-012-E01, TC-CUS06-012-E02, TC-CUS06-012-E03, TC-CUS06-012-E04, TC-CUS06-012-E05, TC-CUS06-012-E06, TC-CUS06-012-E07, TC-CUS06-012-E08, TC-CUS06-012-E09, TC-CUS06-012-E10, TC-CUS06-012-E11, TC-CUS06-012-E12, TC-CUS06-012-E13, TC-CUS06-012-J01, TC-CUS06-012-J02, TC-CUS06-012-J03, TC-CUS06-012-J04, TC-CUS06-012-J05, TC-CUS06-012-J06, TC-CUS06-012-J07, TC-CUS06-012-J08, TC-CUS06-012-J09, TC-CUS06-012-J10, TC-CUS06-012-J11, TC-CUS06-012-J12, TC-CUS06-012-J13, TC-CUS06-012-S01). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-012-FE-03 ReviewAnswerRow

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/assessment/components/ReviewAnswerRow/ReviewAnswerRow.tsx` (new). Test file: `frontend/src/features/assessment/components/ReviewAnswerRow/ReviewAnswerRow.test.tsx`. |
| Classes and methods | ReviewAnswerRow: render |
| What to do | `render`:<br>1. Show the number, the question text (OutputEncoder) and Your answer: <option text> or Skipped.<br>2. A tap opens that question on CUS-12. |
| Depends on | OutputEncoder (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CUS06-012. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/frontend/src/features/assessment/components/ReviewAnswerRow/ReviewAnswerRow.tsx` |
| HF reference | HF-CUS-13-review-before-submit.html; states main, all-answered, some-skipped, confirm-dialog; blocks List of questions with the chosen option or Skipped; UX cases UX-CUS-13-main, UX-CUS-13-all-answered, UX-CUS-13-some-skipped, UX-CUS-13-confirm-dialog |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-012-FE-04 SubmitConfirmDialog

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/assessment/components/SubmitConfirmDialog/SubmitConfirmDialog.tsx` (new). Test file: `frontend/src/features/assessment/components/SubmitConfirmDialog/SubmitConfirmDialog.test.tsx`. |
| Classes and methods | SubmitConfirmDialog: render |
| What to do | `render`:<br>1. Show Submit with n skipped? and the line that skipped questions count as wrong; two buttons: confirm submit and go back to the review.<br>2. Close on Escape and keep the focus on the first button (accessibility). |
| Depends on | none (can start at once) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CUS06-012. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/frontend/src/features/assessment/components/SubmitConfirmDialog/SubmitConfirmDialog.tsx` |
| HF reference | HF-CUS-13-review-before-submit.html; states main, all-answered, some-skipped, confirm-dialog; blocks Submit button and confirm dialog (Submit anyway, Go back); UX cases UX-CUS-13-main, UX-CUS-13-all-answered, UX-CUS-13-some-skipped, UX-CUS-13-confirm-dialog |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-012-FE-05 useSubmitAttempt

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/assessment/hooks/useSubmitAttempt.ts` (new). Test file: `frontend/src/features/assessment/hooks/useSubmitAttempt.test.ts`. |
| Classes and methods | useSubmitAttempt: mutate |
| What to do | `mutate`: Keep one Idempotency-Key for the whole submit action and send it again unchanged after a network failure (control: the server scores once); the attempt stays IN_PROGRESS after a failure so the customer can submit again; on 409 ATTEMPT_CLOSED open the result. |
| Depends on | assessmentService.submit (ST-CUS06-010-FE-08) |
| Test first | Cases TC-CUS06-012-S01. Unit test (Vitest): loading, success and each error state. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/frontend/src/features/assessment/hooks/useSubmitAttempt.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-13-review-before-submit.html; UX-CUS-13-main, UX-CUS-13-all-answered, UX-CUS-13-some-skipped, UX-CUS-13-confirm-dialog) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS06-012-S01). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-012-FE-06 assessmentService

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/assessment/services/assessment.service.ts` (extend). Test file: `frontend/src/features/assessment/services/assessment.service.test.ts`. |
| Classes and methods | assessmentService: submit |
| What to do | `getResult`: GET the result route (API-ASM-06) through the shared api client with the attempt id; return the typed result; never add an answer key. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the call goes through ApiClient with the right method, address and body; answers map to the contract. No case id of its own: it carries US-CUS06-012. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/frontend/src/features/assessment/services/assessment.service.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-13-review-before-submit.html; UX-CUS-13-main, UX-CUS-13-all-answered, UX-CUS-13-some-skipped, UX-CUS-13-confirm-dialog) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS06-012-FE-01 | - | - | `frontend/src/app/(customer)/quiz/review/page.tsx` | section 6, slice 12 |
| ST-CUS06-012-FE-02 | AC-US-CUS06-012-01, AC-US-CUS06-012-02, AC-US-CUS06-012-03, AC-US-CUS06-012-04, AC-US-CUS06-012-05, AC-US-CUS06-012-06, AC-US-CUS06-012-07, AC-US-CUS06-012-08, AC-US-CUS06-012-09, AC-US-CUS06-012-10, {blue}AC-US-CUS06-012-11, AC-US-CUS06-012-12, AC-US-CUS06-012-13, AC-US-CUS06-012-14 | TC-CUS06-012-E01, TC-CUS06-012-J01, TC-CUS06-012-E02, TC-CUS06-012-J02, TC-CUS06-012-E03, TC-CUS06-012-J03, TC-CUS06-012-E04, TC-CUS06-012-J04, TC-CUS06-012-E05, TC-CUS06-012-J05, TC-CUS06-012-E06, TC-CUS06-012-J06, TC-CUS06-012-E07, TC-CUS06-012-J07, TC-CUS06-012-E08, TC-CUS06-012-J08, TC-CUS06-012-E09, TC-CUS06-012-J09, TC-CUS06-012-E10, TC-CUS06-012-J10, TC-CUS06-012-E11, TC-CUS06-012-J11, TC-CUS06-012-E12, TC-CUS06-012-J12, TC-CUS06-012-E13, TC-CUS06-012-J13, TC-CUS06-012-S01, TC-CUS06-012-C03, TC-CUS06-012-C05 | `frontend/src/features/assessment/components/ReviewPage/ReviewPage.tsx` | section 6, slice 12 |
| ST-CUS06-012-FE-03 | - | - | `frontend/src/features/assessment/components/ReviewAnswerRow/ReviewAnswerRow.tsx` | section 6, slice 12 |
| ST-CUS06-012-FE-04 | - | - | `frontend/src/features/assessment/components/SubmitConfirmDialog/SubmitConfirmDialog.tsx` | section 6, slice 12 |
| ST-CUS06-012-FE-05 | AC-US-CUS06-012-14 | TC-CUS06-012-S01 | `frontend/src/features/assessment/hooks/useSubmitAttempt.ts` | section 6, slice 12 |
| ST-CUS06-012-FE-06 | - | - | `frontend/src/features/assessment/services/assessment.service.ts` | section 6, slice 12 |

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
| TBD-CUS06-10 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-06-assessment-v0.1.md, the story and the pseudo-code. |
