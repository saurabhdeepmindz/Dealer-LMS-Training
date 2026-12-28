# PRD · Sprint S17 · Release R9

**Version 0.1** · 28 Dec 2026 · Draft for sprint planning · Dates: to be set at sprint planning  
Made by `/prd` (prd-from-lld) from the stories, the LLD and the sub-task documents. Colours: {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Overview

Sprint S17 is the first sprint of release R9 (release plan `docs/releases/RELEASE-PLAN-v0.2.md`, phase 1, customer epics). It builds the back end of the quiz of EPIC-CUS-06 (Assessment): the platform gives the quiz introduction with the status, the number of questions, the pass mark and the tries left (US-CUS06-001, API-ASM-01), draws the questions and starts an attempt (US-CUS06-002, API-ASM-02), scores the attempt once on the server and issues the certificate on a pass (US-CUS06-005, API-ASM-05), returns the result and the lessons to look at again (US-CUS06-006, API-ASM-06), and applies the tenant's quiz settings, the tries rule and the question bank rules (US-CUS06-007, the foundation of the epic: three tables, three repositories, the status table, the pass mark and tries rules, the settings reader). The five stories call each other and cannot be split, so the sprint is oversize (46 cards; release plan decision D2 accepts it). The save of one answer and the attempt read (US-CUS06-003, US-CUS06-004, API-ASM-03 and API-ASM-04) are built later (S26). S17 has no screen and no front-end card; the chat is a separate code base and is not built here.

| Item | Value |
|---|---|
| Release | R9 (S17 and S18); S17 is the first sprint and does not close the release |
| Epic | EPIC-CUS-06 Assessment: quiz, hazard check, scoring and awareness check |
| Stories | US-CUS06-001, US-CUS06-002, US-CUS06-005, US-CUS06-006, US-CUS06-007 (all back end) |
| Cards | 46: US-CUS06-001: 5, US-CUS06-002: 5, US-CUS06-005: 12, US-CUS06-006: 4, US-CUS06-007: 20 |
| Contracts | API-ASM-01, API-ASM-02, API-ASM-05 and API-ASM-06 (built here); API-ASM-03 and API-ASM-04 (later) |
| Screens | none (back end only) |
| Dates | to be set at sprint planning |

## 2. Goals (acceptance criteria)

The cards named in the last column are the cards of the sub-task documents (`docs/modules/CUS/subtasks/EPIC-CUS-06/SUBTASKS-US-CUS06-001`, `002`, `005`, `006` and `007`). {blue}Which card makes a plain criterion pass is a suggestion of those documents; the test pack that a document gives to one card is written here inside the task of the card that owns each behaviour (see the DECISIONS-LOG).{/blue}

### US-CUS06-001 - Platform gives the quiz introduction: status, number of questions, pass mark and tries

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

### US-CUS06-002 - Platform draws the questions and starts an attempt

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS06-002-01 | AC-CUS-11-04 | Given a customer with no attempt in progress, when they start the quiz (API-ASM-02), then a new attempt starts, earlier answers of any unsubmitted attempt are cleared and the first question is returned. | TC-CUS06-002-J01 | TC-CUS06-002-P01 | ST-CUS06-002-BE-01, ST-CUS06-002-BE-02 |
| AC-US-CUS06-002-02 | AC-CUS-11-07 | Given a customer with saved answers, when they tap Start again, then the old unsubmitted attempt is closed, a new draw is made and question 1 opens with no answers. | TC-CUS06-002-J02 | TC-CUS06-002-P02 | ST-CUS06-002-BE-01, ST-CUS06-002-BE-02 |
| AC-US-CUS06-002-03 | AC-CUS-12-16 | Given a new attempt, when the questions are drawn, then no question appears twice in the same attempt and all come from published questions of the tenant and the vehicle types switched on. | TC-CUS06-002-J03 | TC-CUS06-002-P03 | ST-CUS06-002-BE-01, ST-CUS06-002-BE-02 |
| {blue}AC-US-CUS06-002-04{/blue} | AC-CUS-12-17 | {blue}Given a retry, when the questions are drawn, then questions the customer has not seen in earlier attempts are preferred.{/blue} | TC-CUS06-002-J04 | TC-CUS06-002-P04 | ST-CUS06-002-BE-01, ST-CUS06-002-BE-02 |
| AC-US-CUS06-002-05 | AC-CUS-15-05 | Given tries are left, when the customer starts again after a result, then a new attempt is drawn and earlier answers are cleared. | TC-CUS06-002-J05 | TC-CUS06-002-P05 | ST-CUS06-002-BE-01, ST-CUS06-002-BE-02 |
| AC-US-CUS06-002-06 | AC-SEC-CUS-11-03 | Given a customer who taps Start the quiz twice quickly, when both calls arrive with the same Idempotency-Key, then only one attempt is created. | TC-CUS06-002-S01 (security) | - | ST-CUS06-002-BE-01, ST-CUS06-002-BE-02 |
| AC-US-CUS06-002-07 | AC-SEC-CUS-11-04 | Given more start calls than the stated rate, when the limit is passed, then they are refused with the standard error. | TC-CUS06-002-S02 (security) | - | ST-CUS06-002-BE-01 |
| AC-US-CUS06-002-08 | AC-SEC-CUS-12-01 | Given an attempt, when the questions are returned (API-ASM-02, API-ASM-03), then the response holds the question text, picture and options only, never the correct answer, the reason or a score, before submit. | TC-CUS06-002-S03 (security) | - | ST-CUS06-002-BE-03, ST-CUS06-002-BE-04 |
| AC-US-CUS06-002-09 | AC-SEC-CUS-15-01 | Given the tenant has set a limit of tries and it is reached, when the customer calls API-ASM-02 directly, then it is refused with the conflict error and no attempt is created. | TC-CUS06-002-S04 (security) | - | ST-CUS06-002-BE-02, ST-CUS06-002-BE-05 |
| AC-US-CUS06-002-10 | AC-SEC-CUS-15-04 | Given repeated retry calls in a short time beyond the stated rate, when the limit is passed, then they are refused with the standard error. | TC-CUS06-002-S05 (security) | - | ST-CUS06-002-BE-01 |

| Contract | Contract check | Card |
|---|---|---|
| API-ASM-02 | TC-CUS06-002-C02 | ST-CUS06-002-BE-01 |

### US-CUS06-005 - Platform scores the attempt once on the server and issues the certificate on a pass

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS06-005-01 | AC-CUS-13-06 | Given every question answered, when the customer submits, then the attempt is submitted (API-ASM-05) without any confirmation on the server side. | TC-CUS06-005-J01 | TC-CUS06-005-P01 | ST-CUS06-005-BE-01, ST-CUS06-005-BE-03 |
| AC-US-CUS06-005-02 | AC-CUS-13-09 | Given the customer confirmed the submit with skipped questions, when the server scores, then the skipped questions are scored as wrong. | TC-CUS06-005-J02 | TC-CUS06-005-P02 | ST-CUS06-005-BE-01, ST-CUS06-005-BE-03 |
| AC-US-CUS06-005-03 | AC-CUS-13-10 | Given a submitted attempt with a score at or above the pass mark, when the server has scored it, then the result says passed; below the pass mark it says not passed. | TC-CUS06-005-J03 | TC-CUS06-005-P03 | ST-CUS06-005-BE-01, ST-CUS06-005-BE-03 |
| AC-US-CUS06-005-04 | AC-CUS-13-12 | Given the submit call fails (no network or server error), when the failure happens, then the answers stay saved, the attempt stays In progress and the customer can submit again. | TC-CUS06-005-J04 | TC-CUS06-005-P04 | ST-CUS06-005-BE-01, ST-CUS06-005-BE-03 |
| AC-US-CUS06-005-05 | AC-CUS-06-X-01 | Given an attempt is submitted, when the server scores it, then the score is the count of answers equal to the stored correct option; skipped and empty answers count as wrong; the score is computed and stored only on the server (API-ASM-05). | TC-CUS06-005-J05 | TC-CUS06-005-P05 | ST-CUS06-005-BE-01, ST-CUS06-005-BE-03 |
| AC-US-CUS06-005-06 | AC-CUS-06-X-03 | Given the pass mark is a tenant setting, when the score is at or above it, then the attempt becomes Passed; below it, Not passed. | TC-CUS06-005-J06 | TC-CUS06-005-P06 | ST-CUS06-005-BE-01, ST-CUS06-005-BE-03 |
| AC-US-CUS06-005-07 | AC-CUS-06-X-05 | Given a Passed attempt and all three stages (Awareness, Education, Assessment) complete, when the submit is stored, then the certificate is issued in the same transaction (HLD v3 W8, EPIC-CUS-07). | TC-CUS06-005-J07 | TC-CUS06-005-P07 | ST-CUS06-005-BE-01, ST-CUS06-005-BE-03 |
| AC-US-CUS06-005-08 | AC-CUS-06-X-07 | Given the quiz result, when it is stored, then it is kept with the customer's record so that the dealer and the manufacturer can see it in their reports (FR-043). | TC-CUS06-005-J08 | TC-CUS06-005-P08 | ST-CUS06-005-BE-01, ST-CUS06-005-BE-03 |
| AC-US-CUS06-005-09 | AC-SEC-CUS-13-01 | Given a submit sent twice (double tap or replay) with the same Idempotency-Key, when the second arrives, then the attempt is scored once and the second call returns the stored result. | TC-CUS06-005-S01 (security) | - | ST-CUS06-005-BE-01 |
| AC-US-CUS06-005-10 | AC-SEC-CUS-13-02 | Given a submit sent twice at the same moment without a key, when both arrive, then the attempt row is locked and only one scoring is stored. | TC-CUS06-005-S02 (security) | - |  |
| AC-US-CUS06-005-11 | AC-SEC-CUS-13-03 | Given an attempt already Submitted, when a submit with another Idempotency-Key arrives, then it is refused with the conflict error and the stored result is unchanged. | TC-CUS06-005-S03 (security) | - | ST-CUS06-005-BE-03, ST-CUS06-005-BE-12 |
| AC-US-CUS06-005-12 | AC-SEC-CUS-13-04 | Given a submit that lists a questionId not in the attempt, or an option outside 1 to 3, when it is sent, then it is refused and nothing is scored. | TC-CUS06-005-S04 (security) | - | ST-CUS06-005-BE-02 |
| AC-US-CUS06-005-13 | AC-SEC-CUS-13-05 | Given a submit for an attempt of another customer, when it is sent, then it is refused and the attempt is not changed. | TC-CUS06-005-S05 (security) | - | ST-CUS06-005-BE-03 |
| AC-US-CUS06-005-14 | AC-SEC-CUS-13-06 | Given a submit, when it is scored, then the scoring, the stored result and the audit record are written in one transaction; if a step fails, none is kept. | TC-CUS06-005-S06 (security) | - | ST-CUS06-005-BE-03 |
| AC-US-CUS06-005-15 | AC-SEC-CUS-13-07 | Given a submit, when it is stored, then an audit entry with who, what, when and result is written. | TC-CUS06-005-S07 (security) | - | ST-CUS06-005-BE-03 |
| AC-US-CUS06-005-16 | AC-SEC-CUS-06-X-03 | Given an attempt, when the status is changed, then only the moves In progress to Submitted, and Submitted to Passed or Not passed, are accepted. | TC-CUS06-005-S08 (security) | - |  |
| AC-US-CUS06-005-17 | AC-SEC-CUS-06-X-05 | Given the stored score and result, when a request tries to change them after submit, then no route allows it; only the platform's scoring writes them. | TC-CUS06-005-S09 (security) | - | ST-CUS06-005-BE-04 |
| AC-US-CUS06-005-18 | AC-SEC-CUS-14-04 | Given the score shown on screen, when the device or the request is changed by the customer, then the stored result and the certificate do not change, because the score was worked out on the server. | TC-CUS06-005-S10 (security) | - | ST-CUS06-005-BE-04 |

| Contract | Contract check | Card |
|---|---|---|
| API-ASM-05 | TC-CUS06-005-C05 | ST-CUS06-005-BE-01 |

### US-CUS06-006 - Platform returns the result and the lessons to look at again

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

### US-CUS06-007 - Platform applies the tenant's quiz settings, tries rule and question bank rules

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| {blue}AC-US-CUS06-007-01{/blue} | AC-CUS-12-18 | {blue}Given the tenant has set the vehicle types (suggestion: Generic and Two-wheeler, 361 of 431 questions), when a draw is made, then only questions of those types are used.{/blue} | TC-CUS06-007-J01 | TC-CUS06-007-P01 | ST-CUS06-007-BE-01 |
| {blue}AC-US-CUS06-007-02{/blue} | AC-CUS-12-21 | {blue}Given the tenant sets a number of questions other than 10, when an attempt starts, then that number is drawn and returned as the total.{/blue} | TC-CUS06-007-J02 | TC-CUS06-007-P02 | ST-CUS06-007-BE-01 |
| AC-US-CUS06-007-03 | AC-CUS-06-X-02 | Given an attempt starts, when it is stored, then it keeps the question versions taken and the pass mark at that time, so that a later change of the bank or of the pass mark does not change an old result. | TC-CUS06-007-J03 | TC-CUS06-007-P03 | ST-CUS06-007-BE-01 |
| AC-US-CUS06-007-04 | AC-CUS-06-X-04 | Given the bank leaves fewer than the set number of questions for the vehicle types switched on, when an attempt is started, then the start is refused with a clear error and the tenant is warned on the settings screen (phase 2). | TC-CUS06-007-J04 | TC-CUS06-007-P04 | ST-CUS06-007-BE-01 |
| {blue}AC-US-CUS06-007-05{/blue} | AC-CUS-06-X-06 | {blue}Given the tenant has set a number of tries, when the customer has used them all, then no new attempt starts.{/blue} | TC-CUS06-007-J05 | TC-CUS06-007-P05 | ST-CUS06-007-BE-01 |
| {blue}AC-US-CUS06-007-06{/blue} | AC-CUS-15-06 | {blue}Given the tenant has not set a limit (retakes are unlimited by default, K-D21), when the customer fails again, then a new attempt is allowed every time.{/blue} | TC-CUS06-007-J06 | TC-CUS06-007-P06 | ST-CUS06-007-BE-01 |
| {blue}AC-US-CUS06-007-07{/blue} | AC-CUS-15-09 | {blue}Given the tenant has set a limit of tries and it is reached, when the result is read, then it says no tries are left and no new attempt can start.{/blue} | TC-CUS06-007-J07 | TC-CUS06-007-P07 | ST-CUS06-007-BE-01 |
| AC-US-CUS06-007-08 | AC-SEC-CUS-06-X-01 | Given any assessment route, when it is called without the permission of the Customer role, then it is refused with the standard error and a security-log entry is written; no route is open unless on the written list. | TC-CUS06-007-S01 (security) | - | ST-CUS06-007-BE-19 |
| AC-US-CUS06-007-09 | AC-SEC-CUS-06-X-02 | Given every read and write of attempts and answers, when it runs, then it is limited to the signed-in customer's own tenant and own records. | TC-CUS06-007-S02 (security) | - | ST-CUS06-007-BE-01, ST-CUS06-007-BE-02, ST-CUS06-007-BE-03, ST-CUS06-007-BE-04, ST-CUS06-007-BE-05, ST-CUS06-007-BE-07, ST-CUS06-007-BE-20 |

## 3. Architecture

The designs are in the LLD, not redrawn here: `docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md` (slices 1, 2, 5, 6 and 7; the attempt life is in section 4.2, the data in section 5, the security controls in section 7a). The sub-task documents are `SUBTASKS-US-CUS06-001-v0.1.md`, `-002-`, `-005-`, `-006-` and `-007-`. Contracts: API-ASM-01, 02, 05 and 06 of `docs/openapi/customer.v1.json`.

Pseudo-code copied into the source folder by this `/prd` run (`copy_pseudo.py --target source-code --only backend/`, once per story; copy log `source-code/docs/pseudo-copy-log.csv`; `check_pseudo.py` printed PASS for the 61 back-end pseudo-code files of EPIC-CUS-06; `check_owasp.py --require` printed PASS):

| Story | Files copied by `copy_pseudo.py` | Copied by hand | Not overwritten |
|---|---|---|---|
| US-CUS06-001 | 3 | none | `apps/customer-api/src/module.ts` (extended in Task 43) |
| US-CUS06-002 | 4 | none | none |
| US-CUS06-005 | 11 | none | none |
| US-CUS06-006 | 4 | none | none |
| US-CUS06-007 | 18 | the `database.ts` and `index.ts` skeletons of the three repository folders (rule B5, so that the structure check passes) | `libs/assessment/src/index.ts` and `module.ts` (extended in Tasks 34 and 33) |
| Total | 40 files by the script (+ 6 skeletons by hand) for 46 cards (the controller file serves four cards and four existing files serve three) | 6 | 3 existing files |

Flow of the stories, in one line each: a customer opens the introduction (API-ASM-01): the settings of the tenant are read (the number of questions, the pass mark, the tries limit, the vehicle types), the published questions are counted through a port (fewer than the number set gives a 409 and a security-log entry), the latest attempt gives the status (not started, in progress with the answered and skipped counts, or passed) and the tries left. A start (API-ASM-02, with an Idempotency-Key and a rate limit) checks the tries (a limit reached gives 409 and no attempt), draws the questions with a secure random choice (unseen questions first), and in one transaction closes the old unsubmitted attempt, clears its answers, stores the new attempt with the pass mark and the question count copied from the settings and the question versions drawn, and writes an audit entry; the answer holds the question text, picture and options only, never the right option. A submit (API-ASM-05) locks the attempt row of the caller, accepts only the move In progress to Submitted, compares the body with the stored answers, scores on the server from the key read through a port (skipped counts as wrong), decides passed or not passed with the pass mark copied at the start, stores the lessons to look at again (ids and counts only), issues the certificate in the same transaction when the customer passed and no stage is open, writes the audit entry, and rolls everything back on any failure. The result (API-ASM-06) is read for the owner only, holds counts, pass mark, passed flag, the lessons to revisit and the certificate id and serial when issued, is never stored by browsers and never holds the answer key.

Design of the code (as in S09 to S14): thin controllers, services, policies and ports in `libs/assessment`, with in-memory stand-ins for every system that belongs to another epic (the published question bank of EPIC-CNT-02, the stage completion of EPIC-CUS-03, the lesson titles, the certificate issue of EPIC-CUS-07, the tenant settings, the signed file address). The platform classes it needs are used through the small shapes they satisfy where the layer rule of `lint:structure` forbids the import.

## 4. Out of scope

- Every other story of the release plan; in particular the attempt read and the save of one answer (US-CUS06-003, US-CUS06-004, API-ASM-03 and API-ASM-04), the hazard check and the awareness check (US-CUS06-008, 009, 015, later phase), the quiz screens (US-CUS06-010 to 014, CUS-11 to CUS-15) and the stage completion screen (US-CUS03-011, S18).
- The epics whose classes the ports stand in for: the question bank (EPIC-CNT-02), the stage completion route, the lesson titles, the certificate issue (EPIC-CUS-07, already built in an earlier release but bound by the app root) and the tenant settings.
- The chat: a separate code base.
- Wiring: the Nest module of the customer API and the real database; the permission name of the routes (`assessment.take`) is taken from the card; see the DECISIONS-LOG.
- Real outside systems: no real database, cache, key service, file store or browser. Semgrep is not run (decision L-38); hand checks are noted in each gate note.

## 5. Dependencies

| Dependency | Status | Handling |
|---|---|---|
| Foundation sub-tasks of EPIC-CUS-06 (story number 000) | none exist | none needed |
| Platform back-end classes: RouteGuard, SessionGuard, RequirePermission, RateLimitGuard, StrictValidationPipe, ResponseMapper, StatusTransitionPolicy, FailClosedRunner, TransactionHelper, TenantContext, NoStoreInterceptor, IdempotencyInterceptor, StandardErrorFilter, MaskedLogger, LogMasker, AuditWriter, SecureRandom, SecurityEventEmitter, BaseModel, TenantPolicyBuilder, BaseException | built (S01 to S05) | reused as built |
| Earlier cards: CertificateIssueService (EPIC-CUS-07), the assessment result door of EPIC-CUS-03 (AssessmentResultPort) | built | the certificate issue is reached through CertificateIssuerPort (the app root binds it, rule: libs/assessment never imports libs/certificates) |
| Published question bank (EPIC-CNT-02), stage completion route reader, lesson titles, tenant settings | TBD-Future or owner epic not wired | ports with in-memory stand-ins |
| Real database, cache, key service, file store, browser, Semgrep | no servers here | ports with in-memory fakes; hand checks |
| No new npm package | rule | none needed |

## 6. Tests carried forward

All 3317 backend tests of S01 to S16 (433 files), the 1 e2e test and the 1292 front-end tests (117 files) must stay green (baseline of S17, Task 0); 192 of them are `S` tests (169 back end, 23 front end). Sources: `docs/releases/R8/sprints/S16/test-results/summary.md` (closing run `regression/2026-12-28_closing/`, `test-names.txt` and `test-names-frontend.txt` for the by-name comparison).

| Earlier sprint | Stories | Test files | Tests | Where they run |
|---|---|---|---|---|
| S01 to S14 (R1 to R7), back end | the platform security classes, the staff and tenant stories, the customer stories of EPIC-CUS-01, EPIC-CUS-02, EPIC-CUS-03 (back end) and EPIC-CUS-07 | 433 | 3317 (169 `S`) | `source-code/backend`, `npm test` |
| S04, S08, S10, S12, S15, S16, front end | US-PLT01-003 (front end part), US-CUS01-007 to 010, US-CUS02-007 to 011, US-CUS03-008 to 010, 012 | 117 | 1292 (23 `S`) | `source-code/frontend`, `npm run test:unit` |
| All | **Total** plus the e2e test (`npm run test:e2e`, 1 test) | **433 + 117** | **3317 + 1292** (+1 e2e) | |

The release plan's "773 test cases carried forward" counts story-level test case ids; the figure that must stay green is the real test count above, compared by name against the baseline run. The 98 new test case ids of S17 are 34 J, 34 P, 26 S and 4 C. The files copied by `/prd` that are the pseudo-code of test cards (`tests/api/assessment/answer-key-leak.spec.ts`, `tests/rbac/assessment.rbac.ts`, `tests/tenancy/assessment.tenancy.ts`) hold no test yet, so the runner may report "No test suite found" for the one `.spec.ts` among them at the baseline; Task 44 fills it. Note from S09 to S16: a whole-tree scan spec failed once because of a test string that looked like an address with a password, and a test that matched random characters failed once; every test string of S17 is written so that it does not look like an address with a password, no test looks for short words or digit runs inside random or encrypted text, and the full back-end suite is run twice at the close.

## 7. Test results folders

`docs/releases/R9/sprints/S17/test-results/` with `jest/` (the Vitest results: a red and a green run for each task), `security/` (the gate note of every task and the run of the 26 `S` tests) and `regression/` (baseline and closing). There is no `e2e/` folder (no browser, no screen in this sprint). S17 does not close R9, so there is no release gate in this sprint; S18 closes R9.

## 8. Tasks

See `TASKS.md` in this folder: 48 tasks (Task 0 baseline, 46 card tasks, closing regression and close).
