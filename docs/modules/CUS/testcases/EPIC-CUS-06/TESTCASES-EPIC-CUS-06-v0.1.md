# Test cases - EPIC-CUS-06 (v0.1)

Built by `build_cases.py` from `stories.json` and the tags `@tc` and `@ac` in the test files. Do not edit by hand: change the story or the test and run again.

## Summary

| Item | Count |
|---|---|
| Stories | 15 |
| Acceptance criteria | 152 |
| Criteria with an automated test case | 0 |
| Criteria without one (gap) | 152 |
| Automated test cases found for these stories | 0 |
| Proposed cases (no test yet) | 370 |

Letters (v1.1): per criterion J Jest or Vitest, P pytest, E Playwright (same IDs as the story test plan), S security, C contract; extra cases V validation, N negative or error, W workflow journey, K keyboard.

## US-CUS06-001 - Platform gives the quiz introduction: status, number of questions, pass mark and tries

Type BE | workflow W8 | screens CUS-11

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS06-001-01 | Given a signed-in customer with no attempt, when the summary is read (API-ASM-01), then it returns the number of questions (from the tenant setting, sample 10), that each has three options and one right answer, and that some questions have a picture. | TC-CUS06-001-J01 (proposed), TC-CUS06-001-P01 (proposed) | Proposed |
| AC-US-CUS06-001-02 | Given the summary, when it is read, then it holds the tenant's pass mark (sample 70 percent, 7 of 10). | TC-CUS06-001-J02 (proposed), TC-CUS06-001-P02 (proposed) | Proposed |
| AC-US-CUS06-001-03 | Given a customer with saved answers in an unsubmitted attempt, when the summary is read, then the status is in progress and carries the answered and skipped counts, so the screen can offer Continue where I stopped and Start again. | TC-CUS06-001-J03 (proposed), TC-CUS06-001-P03 (proposed) | Proposed |
| AC-US-CUS06-001-04 | Given a customer who has already passed, when the summary is read, then the status is passed with the score, so the screen can show that the quiz is passed and a way to the certificate. | TC-CUS06-001-J04 (proposed), TC-CUS06-001-P04 (proposed) | Proposed |
| AC-US-CUS06-001-05 | Given the tenant has set a limit of tries and it is reached, when the summary is read, then it says no tries are left, so Start the quiz is not offered. | TC-CUS06-001-J05 (proposed), TC-CUS06-001-P05 (proposed) | Proposed |
| AC-US-CUS06-001-06 | Given a request for the summary without a valid session, when API-ASM-01 is called, then it is refused with the standard error and no quiz data is returned. | TC-CUS06-001-S01 (proposed) | Proposed |
| AC-US-CUS06-001-07 | Given the introduction data, when it is returned, then it holds counts, pass mark and attempt status only, never a question or an answer key. | TC-CUS06-001-S02 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS06-001-N01 | negative or error | The bank leaves fewer questions than the number set for the vehicle types switched on: the answer says the quiz cannot start (NOT_ENOUGH_QUESTIONS) and the problem is logged. | Proposed |
| TC-CUS06-001-N02 | negative or error | The tenant set a limit of tries and it is used up: the answer says no tries are left. | Proposed |
| TC-CUS06-001-N03 | negative or error | No valid session: the request is refused with the standard error and nothing about the quiz is returned. | Proposed |
| TC-CUS06-001-N04 | negative or error | A customer with an unsubmitted attempt older than the keeping time (suggested 7 days, open point P-9) has it treated as not started. | Proposed |
| TC-CUS06-001-V01 | validation | session: valid customer session -> 401 standard error | Proposed |
| TC-CUS06-001-W01 | workflow | Journey W8: the steps of the workflow that touch this story (W8 step s2) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CUS06-001-C01 | API-ASM-01 | pytest | Proposed |

## US-CUS06-002 - Platform draws the questions and starts an attempt

Type BE | workflow W8 | screens CUS-11, CUS-12

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS06-002-01 | Given a customer with no attempt in progress, when they start the quiz (API-ASM-02), then a new attempt starts, earlier answers of any unsubmitted attempt are cleared and the first question is returned. | TC-CUS06-002-J01 (proposed), TC-CUS06-002-P01 (proposed) | Proposed |
| AC-US-CUS06-002-02 | Given a customer with saved answers, when they tap Start again, then the old unsubmitted attempt is closed, a new draw is made and question 1 opens with no answers. | TC-CUS06-002-J02 (proposed), TC-CUS06-002-P02 (proposed) | Proposed |
| AC-US-CUS06-002-03 | Given a new attempt, when the questions are drawn, then no question appears twice in the same attempt and all come from published questions of the tenant and the vehicle types switched on. | TC-CUS06-002-J03 (proposed), TC-CUS06-002-P03 (proposed) | Proposed |
| AC-US-CUS06-002-04 | Given a retry, when the questions are drawn, then questions the customer has not seen in earlier attempts are preferred. | TC-CUS06-002-J04 (proposed), TC-CUS06-002-P04 (proposed) | Proposed |
| AC-US-CUS06-002-05 | Given tries are left, when the customer starts again after a result, then a new attempt is drawn and earlier answers are cleared. | TC-CUS06-002-J05 (proposed), TC-CUS06-002-P05 (proposed) | Proposed |
| AC-US-CUS06-002-06 | Given a customer who taps Start the quiz twice quickly, when both calls arrive with the same Idempotency-Key, then only one attempt is created. | TC-CUS06-002-S01 (proposed) | Proposed |
| AC-US-CUS06-002-07 | Given more start calls than the stated rate, when the limit is passed, then they are refused with the standard error. | TC-CUS06-002-S02 (proposed) | Proposed |
| AC-US-CUS06-002-08 | Given an attempt, when the questions are returned (API-ASM-02, API-ASM-03), then the response holds the question text, picture and options only, never the correct answer, the reason or a score, before submit. | TC-CUS06-002-S03 (proposed) | Proposed |
| AC-US-CUS06-002-09 | Given the tenant has set a limit of tries and it is reached, when the customer calls API-ASM-02 directly, then it is refused with the conflict error and no attempt is created. | TC-CUS06-002-S04 (proposed) | Proposed |
| AC-US-CUS06-002-10 | Given repeated retry calls in a short time beyond the stated rate, when the limit is passed, then they are refused with the standard error. | TC-CUS06-002-S05 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS06-002-N01 | negative or error | The same start call arrives twice with the same key: one attempt only. | Proposed |
| TC-CUS06-002-N02 | negative or error | Start calls come faster than the stated rate: they are refused with the standard error. | Proposed |
| TC-CUS06-002-N03 | negative or error | The tries limit is used up and the call is made directly: it is refused with the conflict error and no attempt is created. | Proposed |
| TC-CUS06-002-N04 | negative or error | The bank leaves too few questions: the start is refused with a clear error and the problem is logged. | Proposed |
| TC-CUS06-002-N05 | negative or error | A question in the bank has no picture or no reason: the fields are left out, never empty placeholders. | Proposed |
| TC-CUS06-002-V01 | validation | Idempotency-Key: string 16 to 64 -> 422 VALIDATION_FAILED with the field | Proposed |
| TC-CUS06-002-V02 | validation | tries used: below the tenant's limit, if set -> 409 TRIES_USED | Proposed |
| TC-CUS06-002-W01 | workflow | Journey W8: the steps of the workflow that touch this story (W8 step s2) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CUS06-002-C02 | API-ASM-02 | pytest | Proposed |

## US-CUS06-003 - Platform returns the attempt so far for continuing and for the review

Type BE | workflow W8 | screens CUS-11, CUS-12, CUS-13

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS06-003-01 | Given a customer with saved answers, when they continue where they stopped (API-ASM-03), then the quiz opens with all saved answers and skips kept. | TC-CUS06-003-J01 (proposed), TC-CUS06-003-P01 (proposed) | Proposed |
| AC-US-CUS06-003-02 | Given an attempt in progress, when the review reads it, then it lists all questions, each with the chosen answer or the mark Skipped. | TC-CUS06-003-J02 (proposed), TC-CUS06-003-P02 (proposed) | Proposed |
| AC-US-CUS06-003-03 | Given the customer's language, when a question is returned, then the question and options come in that language where the bank has it. | TC-CUS06-003-J03 (proposed), TC-CUS06-003-P03 (proposed) | Proposed |
| AC-US-CUS06-003-04 | Given an attempt, when the questions are returned (API-ASM-02, API-ASM-03), then the response holds the question text, picture and options only, never the correct answer, the reason or a score, before submit. | TC-CUS06-003-S01 (proposed) | Proposed |
| AC-US-CUS06-003-05 | Given an attempt of customer A, when customer B calls API-ASM-03 or API-ASM-04 with that attemptId, then the call is refused and nothing is returned or saved. | TC-CUS06-003-S02 (proposed) | Proposed |
| AC-US-CUS06-003-06 | Given the picture of a question, when it is requested, then it is served only to a signed-in customer through an address of the platform, not through an open address. | TC-CUS06-003-S03 (proposed) | Proposed |
| AC-US-CUS06-003-07 | Given an answer request without a valid session, when it is sent, then it is refused and the refusal is written to the security log. | TC-CUS06-003-S04 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS06-003-N01 | negative or error | Another customer's attempt id: the standard not-found error, nothing returned. | Proposed |
| TC-CUS06-003-N02 | negative or error | No valid session: refused, security-log entry. | Proposed |
| TC-CUS06-003-N03 | negative or error | The attempt is already submitted: the call returns it as closed and the screen goes to the result. | Proposed |
| TC-CUS06-003-N04 | negative or error | A picture cannot be read: the question is returned without its picture address and the screen shows a plain placeholder. | Proposed |
| TC-CUS06-003-V01 | validation | attemptId: an attempt of the signed-in customer -> 404 standard error | Proposed |
| TC-CUS06-003-W01 | workflow | Journey W8: the steps of the workflow that touch this story (W8 step s2) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CUS06-003-C03 | API-ASM-03 | pytest | Proposed |

## US-CUS06-004 - Platform saves or skips one answer as soon as it is given

Type BE | workflow W8 | screens CUS-12

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS06-004-01 | Given a customer taps an option, when it is chosen, then the answer is saved (API-ASM-04). | TC-CUS06-004-J01 (proposed), TC-CUS06-004-P01 (proposed) | Proposed |
| AC-US-CUS06-004-02 | Given an option is chosen, when the customer taps another option, then the saved answer is replaced. | TC-CUS06-004-J02 (proposed), TC-CUS06-004-P02 (proposed) | Proposed |
| AC-US-CUS06-004-03 | Given a question, when the customer skips it, then it is saved as skipped (answer empty). | TC-CUS06-004-J03 (proposed), TC-CUS06-004-P03 (proposed) | Proposed |
| AC-US-CUS06-004-04 | Given a skipped question, when it is opened again, then the customer may still choose an option before Submit. | TC-CUS06-004-J04 (proposed), TC-CUS06-004-P04 (proposed) | Proposed |
| AC-US-CUS06-004-05 | Given the correct answer is stored as the position of the option (1, 2 or 3), when a tenant later switches on shuffling of options, then the option marked right in the store is still the one scored as right. | TC-CUS06-004-J05 (proposed), TC-CUS06-004-P05 (proposed) | Proposed |
| AC-US-CUS06-004-06 | Given an attempt of customer A, when customer B calls API-ASM-03 or API-ASM-04 with that attemptId, then the call is refused and nothing is returned or saved. | TC-CUS06-004-S01 (proposed) | Proposed |
| AC-US-CUS06-004-07 | Given a signed-in customer, when they save an answer for a questionId that is not part of the attempt, then it is refused and nothing is saved. | TC-CUS06-004-S02 (proposed) | Proposed |
| AC-US-CUS06-004-08 | Given an answer with a wrong type, an option number outside 1 to 3 or a missing field, when it is sent to API-ASM-04, then the server refuses it with the standard error naming the field. | TC-CUS06-004-S03 (proposed) | Proposed |
| AC-US-CUS06-004-09 | Given an attempt that is already submitted, when an answer is saved to it, then the call is refused and the stored answers are unchanged. | TC-CUS06-004-S04 (proposed) | Proposed |
| AC-US-CUS06-004-10 | Given an answer request without a valid session, when it is sent, then it is refused and the refusal is written to the security log. | TC-CUS06-004-S05 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS06-004-N01 | negative or error | The attempt is already submitted: the call is refused with the conflict error and the stored answers are unchanged. | Proposed |
| TC-CUS06-004-N02 | negative or error | A question that is not part of the attempt, an option outside 1 to 3 or a missing field: refused with the standard error naming the field; nothing is saved. | Proposed |
| TC-CUS06-004-N03 | negative or error | Another customer's attempt id: refused, nothing saved. | Proposed |
| TC-CUS06-004-N04 | negative or error | No session: refused, security-log entry. | Proposed |
| TC-CUS06-004-V01 | validation | optionId: "1", "2", "3" or null (suggested form) -> 422 VALIDATION_FAILED with the field | Proposed |
| TC-CUS06-004-V02 | validation | questionId: a question of the attempt -> 404 standard error | Proposed |
| TC-CUS06-004-V03 | validation | attempt status: in progress -> 409 ATTEMPT_CLOSED | Proposed |
| TC-CUS06-004-W01 | workflow | Journey W8: the steps of the workflow that touch this story (W8 step s2) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CUS06-004-C04 | API-ASM-04 | pytest | Proposed |

## US-CUS06-005 - Platform scores the attempt once on the server and issues the certificate on a pass

Type BE | workflow W8 | screens CUS-13

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS06-005-01 | Given every question answered, when the customer submits, then the attempt is submitted (API-ASM-05) without any confirmation on the server side. | TC-CUS06-005-J01 (proposed), TC-CUS06-005-P01 (proposed) | Proposed |
| AC-US-CUS06-005-02 | Given the customer confirmed the submit with skipped questions, when the server scores, then the skipped questions are scored as wrong. | TC-CUS06-005-J02 (proposed), TC-CUS06-005-P02 (proposed) | Proposed |
| AC-US-CUS06-005-03 | Given a submitted attempt with a score at or above the pass mark, when the server has scored it, then the result says passed; below the pass mark it says not passed. | TC-CUS06-005-J03 (proposed), TC-CUS06-005-P03 (proposed) | Proposed |
| AC-US-CUS06-005-04 | Given the submit call fails (no network or server error), when the failure happens, then the answers stay saved, the attempt stays In progress and the customer can submit again. | TC-CUS06-005-J04 (proposed), TC-CUS06-005-P04 (proposed) | Proposed |
| AC-US-CUS06-005-05 | Given an attempt is submitted, when the server scores it, then the score is the count of answers equal to the stored correct option; skipped and empty answers count as wrong; the score is computed and stored only on the server (API-ASM-05). | TC-CUS06-005-J05 (proposed), TC-CUS06-005-P05 (proposed) | Proposed |
| AC-US-CUS06-005-06 | Given the pass mark is a tenant setting, when the score is at or above it, then the attempt becomes Passed; below it, Not passed. | TC-CUS06-005-J06 (proposed), TC-CUS06-005-P06 (proposed) | Proposed |
| AC-US-CUS06-005-07 | Given a Passed attempt and all three stages (Awareness, Education, Assessment) complete, when the submit is stored, then the certificate is issued in the same transaction (HLD v3 W8, EPIC-CUS-07). | TC-CUS06-005-J07 (proposed), TC-CUS06-005-P07 (proposed) | Proposed |
| AC-US-CUS06-005-08 | Given the quiz result, when it is stored, then it is kept with the customer's record so that the dealer and the manufacturer can see it in their reports (FR-043). | TC-CUS06-005-J08 (proposed), TC-CUS06-005-P08 (proposed) | Proposed |
| AC-US-CUS06-005-09 | Given a submit sent twice (double tap or replay) with the same Idempotency-Key, when the second arrives, then the attempt is scored once and the second call returns the stored result. | TC-CUS06-005-S01 (proposed) | Proposed |
| AC-US-CUS06-005-10 | Given a submit sent twice at the same moment without a key, when both arrive, then the attempt row is locked and only one scoring is stored. | TC-CUS06-005-S02 (proposed) | Proposed |
| AC-US-CUS06-005-11 | Given an attempt already Submitted, when a submit with another Idempotency-Key arrives, then it is refused with the conflict error and the stored result is unchanged. | TC-CUS06-005-S03 (proposed) | Proposed |
| AC-US-CUS06-005-12 | Given a submit that lists a questionId not in the attempt, or an option outside 1 to 3, when it is sent, then it is refused and nothing is scored. | TC-CUS06-005-S04 (proposed) | Proposed |
| AC-US-CUS06-005-13 | Given a submit for an attempt of another customer, when it is sent, then it is refused and the attempt is not changed. | TC-CUS06-005-S05 (proposed) | Proposed |
| AC-US-CUS06-005-14 | Given a submit, when it is scored, then the scoring, the stored result and the audit record are written in one transaction; if a step fails, none is kept. | TC-CUS06-005-S06 (proposed) | Proposed |
| AC-US-CUS06-005-15 | Given a submit, when it is stored, then an audit entry with who, what, when and result is written. | TC-CUS06-005-S07 (proposed) | Proposed |
| AC-US-CUS06-005-16 | Given an attempt, when the status is changed, then only the moves In progress to Submitted, and Submitted to Passed or Not passed, are accepted. | TC-CUS06-005-S08 (proposed) | Proposed |
| AC-US-CUS06-005-17 | Given the stored score and result, when a request tries to change them after submit, then no route allows it; only the platform's scoring writes them. | TC-CUS06-005-S09 (proposed) | Proposed |
| AC-US-CUS06-005-18 | Given the score shown on screen, when the device or the request is changed by the customer, then the stored result and the certificate do not change, because the score was worked out on the server. | TC-CUS06-005-S10 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS06-005-N01 | negative or error | A second submit with the same key returns the stored result: scored once. | Proposed |
| TC-CUS06-005-N02 | negative or error | Two submits at the same moment without a key: the row lock lets one through; one scoring is stored. | Proposed |
| TC-CUS06-005-N03 | negative or error | A submit for an attempt already submitted with another key: refused with the conflict error, result unchanged. | Proposed |
| TC-CUS06-005-N04 | negative or error | A list that names a question not in the attempt or an option outside 1 to 3: refused, nothing scored. | Proposed |
| TC-CUS06-005-N05 | negative or error | The pass is reached but a stage is not complete: the attempt is Passed, no certificate is issued (open point P-6). | Proposed |
| TC-CUS06-005-N06 | negative or error | A step fails (for example the certificate issue): the scoring, result and certificate are all undone and the attempt stays In progress so the customer can submit again. | Proposed |
| TC-CUS06-005-V01 | validation | answers: questions of the attempt, options 1 to 3 or null -> 422 VALIDATION_FAILED with the field | Proposed |
| TC-CUS06-005-V02 | validation | attempt status: in progress -> 409 ATTEMPT_CLOSED | Proposed |
| TC-CUS06-005-W01 | workflow | Journey W8: the steps of the workflow that touch this story (W8 steps s3, s4) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CUS06-005-C05 | API-ASM-05 | pytest | Proposed |

## US-CUS06-006 - Platform returns the result and the lessons to look at again

Type BE | workflow W8 | screens CUS-14, CUS-15

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS06-006-01 | Given a submitted attempt at or above the pass mark, when the result is read (API-ASM-06), then it returns the number correct out of the total, from which the screen shows the score as a percentage in a ring. | TC-CUS06-006-J01 (proposed), TC-CUS06-006-P01 (proposed) | Proposed |
| AC-US-CUS06-006-02 | Given the result, when it is read, then it returns the pass mark that was used for this attempt (sample 70 percent). | TC-CUS06-006-J02 (proposed), TC-CUS06-006-P02 (proposed) | Proposed |
| AC-US-CUS06-006-03 | Given the result, when it is read, then it returns the breakdown of correct, wrong and skipped, and skipped counts as wrong. | TC-CUS06-006-J03 (proposed), TC-CUS06-006-P03 (proposed) | Proposed |
| AC-US-CUS06-006-04 | Given the stored score is below the pass mark, when the result is read, then the passed flag is false, so the screen opens the not-passed result. | TC-CUS06-006-J04 (proposed), TC-CUS06-006-P04 (proposed) | Proposed |
| AC-US-CUS06-006-05 | Given a submitted attempt below the pass mark, when the result is read, then it returns the number correct out of the total for the percentage in kind words. | TC-CUS06-006-J05 (proposed), TC-CUS06-006-P05 (proposed) | Proposed |
| AC-US-CUS06-006-06 | Given the not-passed result, when it is read, then it holds the pass mark needed (sample 70 percent) and the passed flag false. | TC-CUS06-006-J06 (proposed), TC-CUS06-006-P06 (proposed) | Proposed |
| AC-US-CUS06-006-07 | Given wrong or skipped questions, when the result is read, then the list of lessons to look at again holds the topic of those questions with a count for each. | TC-CUS06-006-J07 (proposed), TC-CUS06-006-P07 (proposed) | Proposed |
| AC-US-CUS06-006-08 | Given the stored score is at or above the pass mark, when the not-passed page would open, then the passed flag is true and the passed page opens instead. | TC-CUS06-006-J08 (proposed), TC-CUS06-006-P08 (proposed) | Proposed |
| AC-US-CUS06-006-09 | Given the result texts, when they are made, then no wording presents the score as a licence or a test of riding skill. | TC-CUS06-006-J09 (proposed), TC-CUS06-006-P09 (proposed) | Proposed |
| AC-US-CUS06-006-10 | Given a result, when API-ASM-06 is called by a customer other than the owner of the attempt, then it is refused and nothing is returned. | TC-CUS06-006-S01 (proposed) | Proposed |
| AC-US-CUS06-006-11 | Given the result response, when it is read, then it holds counts, pass mark, passed flag and lessons to revisit only, never the answer key. | TC-CUS06-006-S02 (proposed) | Proposed |
| AC-US-CUS06-006-12 | Given a result, when it is returned, then it tells browsers and proxies not to store it. | TC-CUS06-006-S03 (proposed) | Proposed |
| AC-US-CUS06-006-13 | Given a result of another customer's attempt, when it is requested, then it is refused and nothing is returned. | TC-CUS06-006-S04 (proposed) | Proposed |
| AC-US-CUS06-006-14 | Given the lessons to look at again, when they are returned, then only lesson ids and titles are given, never the right answers of the questions. | TC-CUS06-006-S05 (proposed) | Proposed |
| AC-US-CUS06-006-15 | Given the stored answer key of the questions, when any customer-facing response, log line or error is produced, then it never contains the correct option. | TC-CUS06-006-S06 (proposed) | Proposed |
| AC-US-CUS06-006-16 | Given any failure in an assessment call, when the server answers, then the body is the standard failure body without stack, query, path or library names. | TC-CUS06-006-S07 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS06-006-N01 | negative or error | Another customer's attempt id, or an attempt not yet submitted: the standard not-found error, nothing returned. | Proposed |
| TC-CUS06-006-N02 | negative or error | The stored score is at or above the pass mark: the passed result; below it, the not-passed result; the screen opens the matching page. | Proposed |
| TC-CUS06-006-N03 | negative or error | The customer opens the result without a quiz: the screen shows its sample state; nothing is read here and nothing is stored. | Proposed |
| TC-CUS06-006-N04 | negative or error | No valid session: refused with the standard error. | Proposed |
| TC-CUS06-006-V01 | validation | attemptId: a submitted attempt of the signed-in customer -> 404 standard error | Proposed |
| TC-CUS06-006-W01 | workflow | Journey W8: the steps of the workflow that touch this story (W8 steps s3, s8) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CUS06-006-C06 | API-ASM-06 | pytest | Proposed |

## US-CUS06-007 - Platform applies the tenant's quiz settings, tries rule and question bank to every attempt

Type BE | workflow W8 | screens CUS-11, CUS-12, CUS-15

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS06-007-01 | Given the tenant has set the vehicle types (suggestion: Generic and Two-wheeler, 361 of 431 questions), when a draw is made, then only questions of those types are used. | TC-CUS06-007-J01 (proposed), TC-CUS06-007-P01 (proposed) | Proposed |
| AC-US-CUS06-007-02 | Given the tenant sets a number of questions other than 10, when an attempt starts, then that number is drawn and returned as the total. | TC-CUS06-007-J02 (proposed), TC-CUS06-007-P02 (proposed) | Proposed |
| AC-US-CUS06-007-03 | Given an attempt starts, when it is stored, then it keeps the question versions taken and the pass mark at that time, so that a later change of the bank or of the pass mark does not change an old result. | TC-CUS06-007-J03 (proposed), TC-CUS06-007-P03 (proposed) | Proposed |
| AC-US-CUS06-007-04 | Given the bank leaves fewer than the set number of questions for the vehicle types switched on, when an attempt is started, then the start is refused with a clear error and the tenant is warned on the settings screen (phase 2). | TC-CUS06-007-J04 (proposed), TC-CUS06-007-P04 (proposed) | Proposed |
| AC-US-CUS06-007-05 | Given the tenant has set a number of tries, when the customer has used them all, then no new attempt starts. | TC-CUS06-007-J05 (proposed), TC-CUS06-007-P05 (proposed) | Proposed |
| AC-US-CUS06-007-06 | Given the tenant has not set a limit (retakes are unlimited by default, K-D21), when the customer fails again, then a new attempt is allowed every time. | TC-CUS06-007-J06 (proposed), TC-CUS06-007-P06 (proposed) | Proposed |
| AC-US-CUS06-007-07 | Given the tenant has set a limit of tries and it is reached, when the result is read, then it says no tries are left and no new attempt can start. | TC-CUS06-007-J07 (proposed), TC-CUS06-007-P07 (proposed) | Proposed |
| AC-US-CUS06-007-08 | Given any assessment route, when it is called without the permission of the Customer role, then it is refused with the standard error and a security-log entry is written; no route is open unless on the written list. | TC-CUS06-007-S01 (proposed) | Proposed |
| AC-US-CUS06-007-09 | Given every read and write of attempts and answers, when it runs, then it is limited to the signed-in customer's own tenant and own records. | TC-CUS06-007-S02 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS06-007-N01 | negative or error | The tenant sets a number of questions other than 10: that number is drawn and shown in the progress. | Proposed |
| TC-CUS06-007-N02 | negative or error | The tenant has not set a limit of tries: the retry is offered every time. | Proposed |
| TC-CUS06-007-N03 | negative or error | The tenant switches on the right-answer display: the platform keeps the switch as a setting; the display itself is not built here (TBD-CUS06-04 of story 004). | Proposed |
| TC-CUS06-007-N04 | negative or error | A setting is missing: the sample default is used and the gap is logged. | Proposed |
| TC-CUS06-007-V01 | validation | number of questions: whole number from 1 to the bank size -> settings refused (phase 2 screens) | Proposed |
| TC-CUS06-007-V02 | validation | pass mark: whole number, 1 to the number of questions -> settings refused (phase 2 screens) | Proposed |
| TC-CUS06-007-W01 | workflow | Journey W8: the steps of the workflow that touch this story (W8 steps s2, s8) | Proposed |

## US-CUS06-008 - Platform scores the hazard perception check by how early the hazard is noticed (later phase)

Type BE | workflow W8 | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS06-008-01 | Given FR-028 is released in a later phase, when the hazard perception check is built, then it plays several clips and the customer taps when a hazard begins; an earlier tap scores more. | TC-CUS06-008-J01 (proposed), TC-CUS06-008-P01 (proposed) | Proposed |
| AC-US-CUS06-008-02 | Given a hazard clip, when the customer taps before any hazard has begun, then that tap scores nothing. | TC-CUS06-008-J02 (proposed), TC-CUS06-008-P02 (proposed) | Proposed |
| AC-US-CUS06-008-03 | Given the hazard check, when it scores, then the score depends on how early the hazard was noticed and never on the speed of riding. | TC-CUS06-008-J03 (proposed), TC-CUS06-008-P03 (proposed) | Proposed |
| AC-US-CUS06-008-04 | Given the tenant sets a hazard-check pass mark, when the customer has not reached it, then the Safety Ready certificate is not issued. Later phase. | TC-CUS06-008-J04 (proposed), TC-CUS06-008-P04 (proposed) | Proposed |
| AC-US-CUS06-008-05 | Given the hazard check is built, when the customer finishes a clip, then the score for that clip is shown after each clip and computed on the server. Later phase. | TC-CUS06-008-J05 (proposed), TC-CUS06-008-P05 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS06-008-N01 | negative or error | A clip is played twice: only the first play counts (suggested). | Proposed |
| TC-CUS06-008-N02 | negative or error | The tap arrives with a time that cannot be true: it is refused and scores nothing. | Proposed |
| TC-CUS06-008-N03 | negative or error | The check is not released for the tenant: nothing is asked and the certificate depends on the quiz only (open point P-4). | Proposed |
| TC-CUS06-008-V01 | validation | tap time: within the clip length -> tap scores nothing, refused | Proposed |
| TC-CUS06-008-W01 | workflow | Journey W8: the steps of the workflow that touch this story (W8 steps s2, s3, s4) | Proposed |

## US-CUS06-009 - Platform keeps the five awareness questions asked before, after and 30 days after (later phase)

Type BE | workflow W8 | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS06-009-01 | Given FR-032 is released in a later phase, when the customer starts the programme, after it, and 30 days after it, then the same five awareness questions are asked at each moment and the answers are kept for reports. Later phase, no drawn screen. | TC-CUS06-009-J01 (proposed), TC-CUS06-009-P01 (proposed) | Proposed |
| AC-US-CUS06-009-02 | Given the awareness answers are stored, when the manufacturer reads the report, then results are given per dealer and, for comparison, against the control dealers (FR-043). | TC-CUS06-009-J02 (proposed), TC-CUS06-009-P02 (proposed) | Proposed |
| AC-US-CUS06-009-03 | Given FR-032 is not in the team's feature list, when scope is confirmed, then the analyst's addition is accepted or removed by the customer. | TC-CUS06-009-J03 (proposed), TC-CUS06-009-P03 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS06-009-N01 | negative or error | A customer who does not answer the 30-day check: no answers are kept for that moment. | Proposed |
| TC-CUS06-009-N02 | negative or error | The check is not confirmed in the contract: nothing is built until the customer accepts it (open point P-3). | Proposed |
| TC-CUS06-009-V01 | validation | moment: before, after or 30 days -> answer refused | Proposed |
| TC-CUS06-009-W01 | workflow | Journey W8: the steps of the workflow that touch this story (W8 steps s2, s3) | Proposed |

## US-CUS06-010 - Customer reads the quiz introduction and starts, continues or restarts the quiz

Type FE | workflow W8 | screens CUS-11

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS06-010-01 | Given a signed-in customer with no attempt, when the screen opens, then it shows the number of questions (from the tenant setting, sample 10), that each has three options and one right answer, and that some questions have a picture. | TC-CUS06-010-J01 (proposed), TC-CUS06-010-E01 (proposed) | Proposed |
| AC-US-CUS06-010-02 | Given the screen, when it opens, then it states "No timer" with "Take as long as you need." and "You can skip" with "Skip a question and come back to it before you submit." | TC-CUS06-010-J02 (proposed), TC-CUS06-010-E02 (proposed) | Proposed |
| AC-US-CUS06-010-03 | Given the screen, when it opens, then it shows the tenant's pass mark: "Pass mark 7 of 10" with "Pass to get your Safety Ready certificate." | TC-CUS06-010-J03 (proposed), TC-CUS06-010-E03 (proposed) | Proposed |
| AC-US-CUS06-010-04 | Given a customer with no attempt in progress, when they tap Start the quiz, then a new attempt starts, earlier answers of any unsubmitted attempt are cleared and question 1 of CUS-12 opens. | TC-CUS06-010-J04 (proposed), TC-CUS06-010-E04 (proposed) | Proposed |
| AC-US-CUS06-010-05 | Given a customer with saved answers in an unsubmitted attempt, when the screen opens, then it says "You have a quiz in progress.", the button Continue where I stopped is shown and the button Start the quiz reads Start again. | TC-CUS06-010-J05 (proposed), TC-CUS06-010-E05 (proposed) | Proposed |
| AC-US-CUS06-010-06 | Given a customer with saved answers, when they tap Continue where I stopped, then the quiz opens with all saved answers and skips kept. | TC-CUS06-010-J06 (proposed), TC-CUS06-010-E06 (proposed) | Proposed |
| AC-US-CUS06-010-07 | Given a customer with saved answers, when they tap Start again, then the old unsubmitted attempt is closed, a new draw is made and question 1 opens with no answers. | TC-CUS06-010-J07 (proposed), TC-CUS06-010-E07 (proposed) | Proposed |
| AC-US-CUS06-010-08 | Given a customer who has already passed, when the screen opens, then it shows "You already passed this quiz" with the score and the buttons See my certificate and Take the quiz again. | TC-CUS06-010-J08 (proposed), TC-CUS06-010-E08 (proposed) | Proposed |
| AC-US-CUS06-010-09 | Given the tenant has set a limit of tries and it is reached, when the screen opens, then Start the quiz is not offered and the screen says so. | TC-CUS06-010-J09 (proposed), TC-CUS06-010-E09 (proposed) | Proposed |
| AC-US-CUS06-010-10 | Given a customer who taps Start the quiz twice quickly, when both calls arrive with the same Idempotency-Key, then only one attempt is created. | TC-CUS06-010-S01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS06-010-N01 | negative or error | The summary cannot be read: a retry message; nothing breaks. | Proposed |
| TC-CUS06-010-N02 | negative or error | The tenant's limit of tries is used up: Start the quiz is not offered and the screen says so (wording not drawn, TBD-CUS06-09). | Proposed |
| TC-CUS06-010-N03 | negative or error | The bank is too small (NOT_ENOUGH_QUESTIONS): a polite message and no Start button. | Proposed |
| TC-CUS06-010-N04 | negative or error | A double tap on a start button: the same Idempotency-Key is sent, one attempt is made. | Proposed |
| TC-CUS06-010-N05 | negative or error | Take the quiz again on the passed page is offered only if the tenant allows more tries (open point P-5). | Proposed |
| TC-CUS06-010-W01 | workflow | Journey W8: the steps of the workflow that touch this story (W8 step s2) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CUS06-010-C01 | API-ASM-01 | Playwright | Proposed |
| TC-CUS06-010-C02 | API-ASM-02 | Playwright | Proposed |
| TC-CUS06-010-C03 | API-ASM-03 | Playwright | Proposed |

## US-CUS06-011 - Customer answers or skips one question at a time

Type FE | workflow W8 | screens CUS-12

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS06-011-01 | Given an attempt in progress, when a question opens, then the heading shows "Question 1 of 10" and one marker per question, dark when answered and light when open. | TC-CUS06-011-J01 (proposed), TC-CUS06-011-E01 (proposed) | Proposed |
| AC-US-CUS06-011-02 | Given a question, when it is shown, then it has exactly three options and one can be chosen at a time. | TC-CUS06-011-J02 (proposed), TC-CUS06-011-E02 (proposed) | Proposed |
| AC-US-CUS06-011-03 | Given a question with a picture, when it is shown, then the picture sits above the options and is large enough to read on a phone. | TC-CUS06-011-J03 (proposed), TC-CUS06-011-E03 (proposed) | Proposed |
| AC-US-CUS06-011-04 | Given a question without a picture, when it is shown, then no empty picture area is left above the options. | TC-CUS06-011-J04 (proposed), TC-CUS06-011-E04 (proposed) | Proposed |
| AC-US-CUS06-011-05 | Given the screen, when it opens, then the note "No timer. Take your time." is shown and no countdown runs. | TC-CUS06-011-J05 (proposed), TC-CUS06-011-E05 (proposed) | Proposed |
| AC-US-CUS06-011-06 | Given no option is chosen, when the question is shown, then Next is switched off and Skip this question is available. | TC-CUS06-011-J06 (proposed), TC-CUS06-011-E06 (proposed) | Proposed |
| AC-US-CUS06-011-07 | Given a customer taps an option, when it is chosen, then it is shown in dark grey, not green or red, and the answer is saved. | TC-CUS06-011-J07 (proposed), TC-CUS06-011-E07 (proposed) | Proposed |
| AC-US-CUS06-011-08 | Given an option is chosen and the tenant has not switched on the right-answer display, when the customer moves on, then no right or wrong message and no correct answer is shown. | TC-CUS06-011-J08 (proposed), TC-CUS06-011-E08 (proposed) | Proposed |
| AC-US-CUS06-011-09 | Given the tenant has switched on the right-answer display, when the customer checks an answer, then the screen shows whether it was right, the correct answer and, where the bank has one, a short reason; until it is checked the chosen option stays neutral. | TC-CUS06-011-J09 (proposed), TC-CUS06-011-E09 (proposed) | Proposed |
| AC-US-CUS06-011-10 | Given an option is chosen, when the customer taps another option, then the first is cleared and the new one is selected. | TC-CUS06-011-J10 (proposed), TC-CUS06-011-E10 (proposed) | Proposed |
| AC-US-CUS06-011-11 | Given an option is chosen, when the customer taps Next, then the next question opens; on the last question the button reads Review my answers and opens CUS-13. | TC-CUS06-011-J11 (proposed), TC-CUS06-011-E11 (proposed) | Proposed |
| AC-US-CUS06-011-12 | Given a question, when the customer taps Skip this question, then it is skipped, its marker stays light and the next question opens; on the last question CUS-13 opens. | TC-CUS06-011-J12 (proposed), TC-CUS06-011-E12 (proposed) | Proposed |
| AC-US-CUS06-011-13 | Given a skipped question, when it is opened again, then the customer may still choose an option before Submit and sees "Question 1 was skipped. You can answer it before you submit." | TC-CUS06-011-J13 (proposed), TC-CUS06-011-E13 (proposed) | Proposed |
| AC-US-CUS06-011-14 | Given the customer opened this question from the review, when they change or choose an answer, then the answer is saved and the button Back to my answers returns to CUS-13 with the row updated. | TC-CUS06-011-J14 (proposed), TC-CUS06-011-E14 (proposed) | Proposed |
| AC-US-CUS06-011-15 | Given the first question, when the customer taps Back, then CUS-11 opens and the saved answers are kept. | TC-CUS06-011-J15 (proposed), TC-CUS06-011-E15 (proposed) | Proposed |
| AC-US-CUS06-011-16 | Given the customer's language, when a question is shown, then the question and options appear in that language where the bank has it. | TC-CUS06-011-J16 (proposed), TC-CUS06-011-E16 (proposed) | Proposed |
| AC-US-CUS06-011-17 | Given the tenant sets a number of questions other than 10, when the quiz starts, then the progress shows that number. | TC-CUS06-011-J17 (proposed), TC-CUS06-011-E17 (proposed) | Proposed |
| AC-US-CUS06-011-18 | Given a question text that carries markup or script, when it is shown, then it is shown as plain text and does not run. | TC-CUS06-011-S01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS06-011-N01 | negative or error | The save fails (no network): the choice stays on the screen with a retry message, and the next save sends it again. | Proposed |
| TC-CUS06-011-N02 | negative or error | A picture fails to load or is only about 100 pixels wide: the text and options stay usable and a plain placeholder shows. | Proposed |
| TC-CUS06-011-N03 | negative or error | The attempt was already submitted (conflict): the screen goes to the result. | Proposed |
| TC-CUS06-011-N04 | negative or error | Clear my answer returns the question to open and saves it as skipped (the epic does not describe this link, TBD-CUS06-11). | Proposed |
| TC-CUS06-011-N05 | negative or error | The tenant switched on showing right or wrong after each answer: the screen would show whether the answer was right, the correct answer and a short reason, with the chosen option neutral until it is checked; this is not drawn and the contract has no operation for it (TBD-CUS06-04). | Proposed |
| TC-CUS06-011-W01 | workflow | Journey W8: the steps of the workflow that touch this story (W8 step s2) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CUS06-011-C03 | API-ASM-03 | Playwright | Proposed |
| TC-CUS06-011-C04 | API-ASM-04 | Playwright | Proposed |

## US-CUS06-012 - Customer checks all answers and submits

Type FE | workflow W8 | screens CUS-13

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS06-012-01 | Given an attempt in progress, when the screen opens, then it lists all questions as rows, each with the question and either "Your answer: ..." or the word Skipped. | TC-CUS06-012-J01 (proposed), TC-CUS06-012-E01 (proposed) | Proposed |
| AC-US-CUS06-012-02 | Given every question has an answer, when the screen opens, then no Skipped row is shown and the button Answer the skipped ones is not shown. | TC-CUS06-012-J02 (proposed), TC-CUS06-012-E02 (proposed) | Proposed |
| AC-US-CUS06-012-03 | Given some questions are skipped, when the screen opens, then those rows show Skipped, the button Answer the skipped ones is shown and the note says skipped questions count as wrong. | TC-CUS06-012-J03 (proposed), TC-CUS06-012-E03 (proposed) | Proposed |
| AC-US-CUS06-012-04 | Given a row, when the customer taps it, then that question opens on CUS-12 to answer or change. | TC-CUS06-012-J04 (proposed), TC-CUS06-012-E04 (proposed) | Proposed |
| AC-US-CUS06-012-05 | Given skipped questions, when the customer taps Answer the skipped ones, then the first skipped question opens on CUS-12. | TC-CUS06-012-J05 (proposed), TC-CUS06-012-E05 (proposed) | Proposed |
| AC-US-CUS06-012-06 | Given every question answered, when the customer taps Submit my answers, then the attempt is submitted without a confirm dialog. | TC-CUS06-012-J06 (proposed), TC-CUS06-012-E06 (proposed) | Proposed |
| AC-US-CUS06-012-07 | Given some questions are skipped, when the customer taps Submit my answers, then the dialog "Submit with 2 skipped?" asks whether to submit with skipped questions that count as wrong. | TC-CUS06-012-J07 (proposed), TC-CUS06-012-E07 (proposed) | Proposed |
| AC-US-CUS06-012-08 | Given the confirm dialog, when the customer taps Go back, then the dialog closes, nothing is submitted and the review stays open. | TC-CUS06-012-J08 (proposed), TC-CUS06-012-E08 (proposed) | Proposed |
| AC-US-CUS06-012-09 | Given the confirm dialog, when the customer taps Submit anyway, then the attempt is submitted and the skipped questions are scored as wrong. | TC-CUS06-012-J09 (proposed), TC-CUS06-012-E09 (proposed) | Proposed |
| AC-US-CUS06-012-10 | Given a submitted attempt with a score at or above the pass mark, when the server has scored it, then CUS-14 opens; below the pass mark, CUS-15 opens. | TC-CUS06-012-J10 (proposed), TC-CUS06-012-E10 (proposed) | Proposed |
| AC-US-CUS06-012-11 | Given the customer taps Back, when the screen closes, then CUS-12 opens at the last question and the answers are kept. | TC-CUS06-012-J11 (proposed), TC-CUS06-012-E11 (proposed) | Proposed |
| AC-US-CUS06-012-12 | Given the submit call fails (no network or server error), when the customer sees the error, then the answers stay saved, the attempt stays In progress and the customer can submit again. | TC-CUS06-012-J12 (proposed), TC-CUS06-012-E12 (proposed) | Proposed |
| AC-US-CUS06-012-13 | Given an attempt is submitted, when the result comes back, then the screen shows only what the server worked out and never computes a score itself (API-ASM-05). | TC-CUS06-012-J13 (proposed), TC-CUS06-012-E13 (proposed) | Proposed |
| AC-US-CUS06-012-14 | Given a submit sent twice (double tap or replay) with the same Idempotency-Key, when the second arrives, then the attempt is scored once and the second call returns the stored result. | TC-CUS06-012-S01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS06-012-N01 | negative or error | The submit fails (no network or server error): the answers stay saved, the attempt stays In progress, an error message shows and the customer can submit again. | Proposed |
| TC-CUS06-012-N02 | negative or error | A double tap: the same Idempotency-Key is sent; the attempt is scored once. | Proposed |
| TC-CUS06-012-N03 | negative or error | The attempt was already submitted (conflict): the screen opens the stored result. | Proposed |
| TC-CUS06-012-N04 | negative or error | The counters in the dialog show the real number of skipped questions. | Proposed |
| TC-CUS06-012-W01 | workflow | Journey W8: the steps of the workflow that touch this story (W8 step s2, s3) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CUS06-012-C03 | API-ASM-03 | Playwright | Proposed |
| TC-CUS06-012-C05 | API-ASM-05 | Playwright | Proposed |

## US-CUS06-013 - Customer sees a passed result and the way to the certificate

Type FE | workflow W8 | screens CUS-14

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS06-013-01 | Given a submitted attempt at or above the pass mark, when the screen opens, then it shows the score as a percentage in a ring and the number correct out of the total. | TC-CUS06-013-J01 (proposed), TC-CUS06-013-E01 (proposed) | Proposed |
| AC-US-CUS06-013-02 | Given the screen, when it opens, then it shows the tenant's pass mark that was used for this attempt (sample "Pass mark: 7 of 10 (70%)"). | TC-CUS06-013-J02 (proposed), TC-CUS06-013-E02 (proposed) | Proposed |
| AC-US-CUS06-013-03 | Given the screen, when it opens, then the breakdown lists Correct, Wrong and "Skipped (counted as wrong)", and states that skipped counts as wrong. | TC-CUS06-013-J03 (proposed), TC-CUS06-013-E03 (proposed) | Proposed |
| AC-US-CUS06-013-04 | Given the screen, when it opens, then the badge says "You passed". | TC-CUS06-013-J04 (proposed), TC-CUS06-013-E04 (proposed) | Proposed |
| AC-US-CUS06-013-05 | Given a pass with all stages complete, when the customer taps Get my certificate, then the Safety Ready certificate opens (EPIC-CUS-07, FR-030). | TC-CUS06-013-J05 (proposed), TC-CUS06-013-E05 (proposed) | Proposed |
| AC-US-CUS06-013-06 | Given the screen, when it opens, then the note "The right answers are not shown after submitting." is shown and no question or right answer is listed. | TC-CUS06-013-J06 (proposed), TC-CUS06-013-E06 (proposed) | Proposed |
| AC-US-CUS06-013-07 | Given the screen, when it opens, then no wording presents the score as a licence or a test of riding skill. | TC-CUS06-013-J07 (proposed), TC-CUS06-013-E07 (proposed) | Proposed |
| AC-US-CUS06-013-08 | Given a customer who opens the result without a quiz (the sample state), when the screen opens, then it shows a sample result of 80 percent, clearly as a sample, and no score is stored. | TC-CUS06-013-J08 (proposed), TC-CUS06-013-E08 (proposed) | Proposed |
| AC-US-CUS06-013-09 | Given the screen is open, when the stored score is below the pass mark, then CUS-15 opens instead. | TC-CUS06-013-J09 (proposed), TC-CUS06-013-E09 (proposed) | Proposed |
| AC-US-CUS06-013-10 | Given the customer taps Back to home, when the screen closes, then the programme home opens. | TC-CUS06-013-J10 (proposed), TC-CUS06-013-E10 (proposed) | Proposed |
| AC-US-CUS06-013-11 | Given the score shown on screen, when the device or the request is changed by the customer, then the stored result and the certificate do not change, because the score was worked out on the server. | TC-CUS06-013-S01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS06-013-N01 | negative or error | The stored score is below the pass mark: the not-passed screen (CUS-15) opens instead. | Proposed |
| TC-CUS06-013-N02 | negative or error | A stage is not complete although the quiz is passed: the screen shows the stage still to finish in place of Get my certificate (open point P-6, TBD-CUS06-12). | Proposed |
| TC-CUS06-013-N03 | negative or error | The result cannot be read: a retry message. | Proposed |
| TC-CUS06-013-N04 | negative or error | Another customer's attempt id in the address: the not-found message, nothing shown. | Proposed |
| TC-CUS06-013-W01 | workflow | Journey W8: the steps of the workflow that touch this story (W8 steps s3, s4) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CUS06-013-C06 | API-ASM-06 | Playwright | Proposed |

## US-CUS06-014 - Customer sees a not-passed result, the lessons to look at again and tries again

Type FE | workflow W8 | screens CUS-15

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS06-014-01 | Given a submitted attempt below the pass mark, when the screen opens, then it shows "Not passed yet" with the score as a percentage and the number correct out of the total, in kind words and not as a failure message. | TC-CUS06-014-J01 (proposed), TC-CUS06-014-E01 (proposed) | Proposed |
| AC-US-CUS06-014-02 | Given the screen, when it opens, then it shows the pass mark needed ("You need 7 out of 10 (70%) to pass.") and the badge says not passed. | TC-CUS06-014-J02 (proposed), TC-CUS06-014-E02 (proposed) | Proposed |
| AC-US-CUS06-014-03 | Given wrong or skipped questions, when the screen opens, then the list Lessons to look at again shows the topic of those questions with a count for each. | TC-CUS06-014-J03 (proposed), TC-CUS06-014-E03 (proposed) | Proposed |
| AC-US-CUS06-014-04 | Given a topic in the list, when the customer taps it, then the lesson opens (Awareness lesson or Education lesson, WF-06 or WF-07). | TC-CUS06-014-J04 (proposed), TC-CUS06-014-E04 (proposed) | Proposed |
| AC-US-CUS06-014-05 | Given tries are left, when the customer taps Try the quiz again, then a new attempt is drawn, earlier answers are cleared and question 1 of CUS-12 opens. | TC-CUS06-014-J05 (proposed), TC-CUS06-014-E05 (proposed) | Proposed |
| AC-US-CUS06-014-06 | Given the tenant has not set a limit (retakes are unlimited by default, K-D21), when the customer fails again, then Try the quiz again is offered every time. | TC-CUS06-014-J06 (proposed), TC-CUS06-014-E06 (proposed) | Proposed |
| AC-US-CUS06-014-07 | Given the screen, when it opens, then no wording presents the score as a licence or a test of riding skill. | TC-CUS06-014-J07 (proposed), TC-CUS06-014-E07 (proposed) | Proposed |
| AC-US-CUS06-014-08 | Given a customer who opens the result without a quiz (the sample state), when the screen opens, then it shows a sample result of 50 percent as a sample and no score is stored. | TC-CUS06-014-J08 (proposed), TC-CUS06-014-E08 (proposed) | Proposed |
| AC-US-CUS06-014-09 | Given the tenant has set a limit of tries and it is reached, when the screen opens, then Try the quiz again is not offered and a message says no tries are left. | TC-CUS06-014-J09 (proposed), TC-CUS06-014-E09 (proposed) | Proposed |
| AC-US-CUS06-014-10 | Given the stored score is at or above the pass mark, when the screen would open, then CUS-14 opens instead. | TC-CUS06-014-J10 (proposed), TC-CUS06-014-E10 (proposed) | Proposed |
| AC-US-CUS06-014-11 | Given the customer taps Back to home, when the screen closes, then the programme home opens. | TC-CUS06-014-J11 (proposed), TC-CUS06-014-E11 (proposed) | Proposed |
| AC-US-CUS06-014-12 | Given the tenant has set a limit of tries and it is reached, when the customer calls API-ASM-02 directly, then it is refused with the conflict error and no attempt is created; the screen shows the retry-limit message. | TC-CUS06-014-S01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS06-014-N01 | negative or error | The stored score is at or above the pass mark: the passed screen (CUS-14) opens instead. | Proposed |
| TC-CUS06-014-N02 | negative or error | A direct start call after the limit is reached is refused (conflict); the screen shows the retry-limit message. | Proposed |
| TC-CUS06-014-N03 | negative or error | A double tap on Try the quiz again: one attempt only (same Idempotency-Key). | Proposed |
| TC-CUS06-014-N04 | negative or error | The result cannot be read: a retry message. | Proposed |
| TC-CUS06-014-W01 | workflow | Journey W8: the steps of the workflow that touch this story (W8 steps s3, s8) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CUS06-014-C06 | API-ASM-06 | Playwright | Proposed |
| TC-CUS06-014-C02 | API-ASM-02 | Playwright | Proposed |

## US-CUS06-015 - Platform sends the 30-day awareness check by message, only with consent (later phase)

Type INT | workflow W8 | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS06-015-01 | Given the 30-day awareness check is due, when the customer has given consent, then a message is sent with a link that opens on the phone; without consent no message is sent. | TC-CUS06-015-P01 (proposed), TC-CUS06-015-E01 (proposed) | Proposed |
| AC-US-CUS06-015-02 | Given the later awareness message, when it is sent, then it is sent only after consent and carries no score or personal data in the message text. | TC-CUS06-015-S01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS06-015-N01 | negative or error | The connector is not set up or fails: the job retries, then goes to the dead-letter queue and an alarm is raised. | Proposed |
| TC-CUS06-015-N02 | negative or error | The customer withdrew the messages consent after the link was due: nothing is sent. | Proposed |
| TC-CUS06-015-N03 | negative or error | The channel and the consent wording are not agreed (open point P-13). | Proposed |
| TC-CUS06-015-V01 | validation | consent: messages choice given and not withdrawn -> nothing is sent | Proposed |
| TC-CUS06-015-W01 | workflow | Journey W8: the steps of the workflow that touch this story (W8 step s3) | Proposed |

