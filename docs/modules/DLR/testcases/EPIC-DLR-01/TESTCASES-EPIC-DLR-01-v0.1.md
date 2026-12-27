# Test cases - EPIC-DLR-01 (v0.1)

Built by `build_cases.py` from `stories.json` and the tags `@tc` and `@ac` in the test files. Do not edit by hand: change the story or the test and run again.

## Summary

| Item | Count |
|---|---|
| Stories | 11 |
| Acceptance criteria | 65 |
| Criteria with an automated test case | 0 |
| Criteria without one (gap) | 65 |
| Automated test cases found for these stories | 0 |
| Proposed cases (no test yet) | 186 |

Letters (v1.1): per criterion J Jest or Vitest, P pytest, E Playwright (same IDs as the story test plan), S security, C contract; extra cases V validation, N negative or error, W workflow journey, K keyboard.

## US-DLR01-001 - Dealer Administrator reads the dealer dashboard and funnel

Type BE | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-DLR01-001-01 | Given a Dealer Administrator, when they request the dashboard for a period, then the platform returns the number of sign-ins, modules started, modules completed and the funnel counts Signed in, Awareness, Education, Assessment, counting only customers of their own dealer. | TC-DLR01-001-J01 (proposed), TC-DLR01-001-P01 (proposed) | Proposed |
| AC-US-DLR01-001-02 | Given sample figures of a dealer (120 signed in, 70 finished Awareness, 40 finished Education, 25 passed the assessment), when the funnel is read, then each step is a count of customers who reached it and no step is larger than the one before. | TC-DLR01-001-J02 (proposed), TC-DLR01-001-P02 (proposed) | Proposed |
| AC-US-DLR01-001-03 | Given the dashboard, when recent activity is requested, then it lists the latest customers with name only, and no phone number, e-mail, vehicle or other personal detail. | TC-DLR01-001-J03 (proposed), TC-DLR01-001-P03 (proposed) | Proposed |
| AC-US-DLR01-001-04 | Given a dealer with no customers in the period, when the dashboard is requested, then every count is zero and the funnel is empty with a normal answer. | TC-DLR01-001-J04 (proposed), TC-DLR01-001-P04 (proposed) | Proposed |
| AC-US-DLR01-001-05 | Given a period of this month, last month or a custom start and end date, when it is sent, then only events inside the period are counted; the start day and the end day are included. | TC-DLR01-001-J05 (proposed), TC-DLR01-001-P05 (proposed) | Proposed |
| AC-US-DLR01-001-06 | Given a custom period whose start is after its end, or longer than 366 days, or a date that is not a date, when it is sent, then it is refused with the field named and nothing is counted. | TC-DLR01-001-J06 (proposed), TC-DLR01-001-P06 (proposed) | Proposed |
| AC-US-DLR01-001-07 | Given no period is sent, when the dashboard is requested, then this month is used and the answer states the period it used. | TC-DLR01-001-J07 (proposed), TC-DLR01-001-P07 (proposed) | Proposed |
| AC-US-DLR01-001-08 | Given the sum of all dealers' figures of a tenant, when the dealer dashboards of two dealers are read, then each customer is counted for one dealer only (the dealer of entry). | TC-DLR01-001-J08 (proposed), TC-DLR01-001-P08 (proposed) | Proposed |
| AC-US-DLR01-001-09 | Given a recent-activity list, when it is returned, then it carries no phone number, e-mail, vehicle or other personal data beyond the customer name; the same holds in logs. | TC-DLR01-001-S01 (proposed) | Proposed |
| AC-US-DLR01-001-10 | Given a period that is wrong in type, length or range or not on the allowed list, when it is sent, then it is refused with the field named. | TC-DLR01-001-S02 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-DLR01-001-N01 | negative or error | A dealer with no customers in the period: every count is zero and the funnel is empty, a normal answer. | Proposed |
| TC-DLR01-001-N02 | negative or error | A custom period whose start is after its end, longer than 366 days, or not a date: refused with the field named, nothing counted. | Proposed |
| TC-DLR01-001-N03 | negative or error | A dealer id of another dealer or tenant in the request: refused or not found, ignored if only different from the session's. | Proposed |
| TC-DLR01-001-N04 | negative or error | A customer who entered through two dealers is counted for the dealer of first entry only. | Proposed |
| TC-DLR01-001-V01 | validation | period: this_month, last_month or custom -> else 422 | Proposed |
| TC-DLR01-001-V02 | validation | from, to: dates, start not after end, at most 366 days -> else 422 with the field | Proposed |
| TC-DLR01-001-V03 | validation | dealer: from the session only -> ignore or refuse a sent id | Proposed |
| TC-DLR01-001-W01 | workflow | Journey none: the steps of the workflow that touch this story (none) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-DLR01-001-C01 | TBD-DLR01-01 | pytest | Proposed |

## US-DLR01-002 - Dealer Administrator tracks the dealer's coupons

Type BE | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-DLR01-002-01 | Given a Dealer Administrator, when they list the dealer's coupons, then each row shows coupon name, customer, value and state Issued, Redeemed, Valid or Expired, and the answer carries the totals count and value per state. | TC-DLR01-002-J01 (proposed), TC-DLR01-002-P01 (proposed) | Proposed |
| AC-US-DLR01-002-02 | Given 38 coupons issued, 14 redeemed, 20 waiting and 4 expired (sample), when the totals are read, then they add up to the number of rows listed and each row is in exactly one state. | TC-DLR01-002-J02 (proposed), TC-DLR01-002-P02 (proposed) | Proposed |
| AC-US-DLR01-002-03 | Given a coupon past its expiry date that was not redeemed, when the list is read, then its state is Expired and it is not counted as Valid. | TC-DLR01-002-J03 (proposed), TC-DLR01-002-P03 (proposed) | Proposed |
| AC-US-DLR01-002-04 | Given the tenant owns some coupons and dealer D1 owns others, when D1 lists coupons, then it sees the coupons held by its own customers and redemptions made at D1, and not coupons or redemptions of other dealers. | TC-DLR01-002-J04 (proposed), TC-DLR01-002-P04 (proposed) | Proposed |
| AC-US-DLR01-002-05 | Given a filter by state or period, when it is sent, then only matching rows and totals are returned; a filter or sort name not on the allowed list is refused. | TC-DLR01-002-J05 (proposed), TC-DLR01-002-P05 (proposed) | Proposed |
| AC-US-DLR01-002-06 | Given a Redeemed coupon, when its row is read, then it shows the redemption date and the name of the staff member who made it. | TC-DLR01-002-J06 (proposed), TC-DLR01-002-P06 (proposed) | Proposed |
| AC-US-DLR01-002-07 | Given a Valid or Expired coupon, when its row is read, then the redemption date and staff member are empty. | TC-DLR01-002-J07 (proposed), TC-DLR01-002-P07 (proposed) | Proposed |
| AC-US-DLR01-002-08 | Given a caller without a Dealer Administrator or Dealer Staff role, when they call a dealer-console route, then it is refused and a security-log entry is written; Dealer Staff cannot read the coupon list, score or formula. | TC-DLR01-002-S01 (proposed) | Proposed |
| AC-US-DLR01-002-09 | Given a Dealer Administrator, when they ask for a list or total, then the dealer filter is applied in the data layer on every query, including counts and totals; a direct call without the filter returns nothing. | TC-DLR01-002-S02 (proposed) | Proposed |
| AC-US-DLR01-002-10 | Given a request for more rows than the page limit, when it is sent, then it is refused or limited with a clear message. | TC-DLR01-002-S03 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-DLR01-002-N01 | negative or error | A coupon past its expiry date that was not redeemed is Expired, never Valid. | Proposed |
| TC-DLR01-002-N02 | negative or error | A filter or sort name not on the allowed list: refused. | Proposed |
| TC-DLR01-002-N03 | negative or error | A valid or expired coupon: the redemption date and the staff member are empty. | Proposed |
| TC-DLR01-002-N04 | negative or error | A tenant coupon redeemed at another dealer: shown as 'Redeemed elsewhere' without that dealer's name (open point P-5, with Q-002). | Proposed |
| TC-DLR01-002-V01 | validation | state, period, sort: from the allowed list -> else 422 | Proposed |
| TC-DLR01-002-V02 | validation | page size: up to the limit -> else limited | Proposed |
| TC-DLR01-002-W01 | workflow | Journey none: the steps of the workflow that touch this story (none) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-DLR01-002-C02 | TBD-DLR01-02 | pytest | Proposed |

## US-DLR01-003 - Dealer Administrator exports the coupon list

Type BE | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-DLR01-003-01 | Given a Dealer Administrator, when they ask for an export of the coupon list, then a file with the same rows and totals as the list for the chosen filter is created for download and holds only their dealer's rows. | TC-DLR01-003-J01 (proposed), TC-DLR01-003-P01 (proposed) | Proposed |
| AC-US-DLR01-003-02 | Given an export that is not ready, expired, or asked for by another dealer's user, when the download is requested, then it is refused and no file address is given. | TC-DLR01-003-J02 (proposed), TC-DLR01-003-P02 (proposed) | Proposed |
| AC-US-DLR01-003-03 | Given a coupon export, when the file is created, then cells starting with =, +, - or @ are written as text, and the file address works only for the requesting dealer's user, expires after a short time, and is not valid for another file. | TC-DLR01-003-S01 (proposed) | Proposed |
| AC-US-DLR01-003-04 | Given many exports in a short time, when they are sent, then they are refused or limited with a clear message. | TC-DLR01-003-S02 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-DLR01-003-N01 | negative or error | An export that is not ready, expired, or asked for by another dealer's user: refused and no file address is given. | Proposed |
| TC-DLR01-003-N02 | negative or error | More rows than the limit: refused with a message to narrow the filter. | Proposed |
| TC-DLR01-003-N03 | negative or error | Many exports in a short time: limited with a clear message. | Proposed |
| TC-DLR01-003-N04 | negative or error | A cell starting with =, +, - or @ is written as text. | Proposed |
| TC-DLR01-003-V01 | validation | filter: as in the list -> else 422 | Proposed |
| TC-DLR01-003-V02 | validation | rows: at most 50,000 -> else EXPORT_TOO_LARGE | Proposed |
| TC-DLR01-003-V03 | validation | exportId: of the own dealer -> else 404 | Proposed |
| TC-DLR01-003-W01 | workflow | Journey none: the steps of the workflow that touch this story (none) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-DLR01-003-C03 | TBD-DLR01-03 | pytest | Proposed |
| TC-DLR01-003-C04 | TBD-DLR01-04 | pytest | Proposed |

## US-DLR01-004 - Dealer users read the dealer's unanswered questions

Type BE | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-DLR01-004-01 | Given a Dealer Administrator or Dealer Staff, when they list unanswered questions of their dealer, then each row shows the question as asked, the number of times asked in the period and the date, and no customer name, phone number or other personal detail. | TC-DLR01-004-J01 (proposed), TC-DLR01-004-P01 (proposed) | Proposed |
| AC-US-DLR01-004-02 | Given the same question asked three times at the dealer in the period, when the list is read, then it shows one row with times asked 3. | TC-DLR01-004-J02 (proposed), TC-DLR01-004-P02 (proposed) | Proposed |
| AC-US-DLR01-004-03 | Given a question asked at dealer D2, when D1 lists its questions, then it is not in the list and its count is not added to D1's. | TC-DLR01-004-J03 (proposed), TC-DLR01-004-P03 (proposed) | Proposed |
| AC-US-DLR01-004-04 | Given a question text that carries a phone number, e-mail address or similar personal detail, when it is shown in the dealer list, then that detail is masked. | TC-DLR01-004-J04 (proposed), TC-DLR01-004-P04 (proposed) | Proposed |
| AC-US-DLR01-004-05 | Given an unanswered list, when it is returned, then it carries no phone number, e-mail, vehicle or other personal data; the same holds in logs. | TC-DLR01-004-S01 (proposed) | Proposed |
| AC-US-DLR01-004-06 | Given a question text typed by a customer, when it is shown in the dealer list, then it is shown as plain text and any markup or script in it does not run. | TC-DLR01-004-S02 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-DLR01-004-N01 | negative or error | A question asked at another dealer is not in the list and its count is not added. | Proposed |
| TC-DLR01-004-N02 | negative or error | A question text that carries a personal detail: masked on display (and before it is stored, open point P-6). | Proposed |
| TC-DLR01-004-N03 | negative or error | Markup or script in a question: shown as plain text, nothing runs. | Proposed |
| TC-DLR01-004-N04 | negative or error | No questions in the period: an empty list. | Proposed |
| TC-DLR01-004-V01 | validation | period, handled, sort: from the allowed list -> else 422 | Proposed |
| TC-DLR01-004-W01 | workflow | Journey none: the steps of the workflow that touch this story (none) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-DLR01-004-C05 | TBD-DLR01-05 | pytest | Proposed |

## US-DLR01-005 - Dealer staff mark a question handled or pass it to the content owner

Type BE | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-DLR01-005-01 | Given a staff member of the dealer, when they mark a question handled, then the mark, the staff member and the time are stored for that dealer's row; marking it again changes nothing and gives no error. | TC-DLR01-005-J01 (proposed), TC-DLR01-005-P01 (proposed) | Proposed |
| AC-US-DLR01-005-02 | Given a handled question, when staff clear the mark, then it is shown as not handled again and the change is recorded. | TC-DLR01-005-J02 (proposed), TC-DLR01-005-P02 (proposed) | Proposed |
| AC-US-DLR01-005-03 | Given a staff member of the dealer, when they pass a question to the content owner, then one item is added to the tenant's unanswered-question review with no dealer staff name or customer data; a second pass of the same question for the same period adds no second item. | TC-DLR01-005-J03 (proposed), TC-DLR01-005-P03 (proposed) | Proposed |
| AC-US-DLR01-005-04 | Given a question passed on, when the Content Owner resolves or flags it, then the dealer's row shows that it was passed and, where known, its outcome. | TC-DLR01-005-J04 (proposed), TC-DLR01-005-P04 (proposed) | Proposed |
| AC-US-DLR01-005-05 | Given the handled mark or the pass-on is sent twice (double click, retry), when the second arrives, then it has no second effect. | TC-DLR01-005-S01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-DLR01-005-N01 | negative or error | Marking handled twice: one change, no error. | Proposed |
| TC-DLR01-005-N02 | negative or error | Passing on the same question twice in the same period: one item reaches the content owner. | Proposed |
| TC-DLR01-005-N03 | negative or error | A question of another dealer: not found. | Proposed |
| TC-DLR01-005-N04 | negative or error | Handled marks are not shared with other dealers. | Proposed |
| TC-DLR01-005-V01 | validation | questionId: of the own dealer -> else 404 | Proposed |
| TC-DLR01-005-V02 | validation | Idempotency-Key: 16 to 64 -> else 400 | Proposed |
| TC-DLR01-005-W01 | workflow | Journey none: the steps of the workflow that touch this story (none) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-DLR01-005-C06 | TBD-DLR01-06 | pytest | Proposed |
| TC-DLR01-005-C07 | TBD-DLR01-07 | pytest | Proposed |
| TC-DLR01-005-C08 | TBD-DLR01-08 | pytest | Proposed |

## US-DLR01-006 - Platform computes the monthly safety score of each dealer

Type BE | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-DLR01-006-01 | Given the tenant's formula and a month, when the month closes, then the platform computes one safety score from 0 to 100 for each active dealer from the agreed measures (customers who used the programme, customers who finished it, customers who were assessed) and stores it with its measures. | TC-DLR01-006-J01 (proposed), TC-DLR01-006-P01 (proposed) | Proposed |
| AC-US-DLR01-006-02 | Given the job runs twice for the same month, when it finishes, then each dealer has one score for that month and the second run changes nothing unless the formula changed. | TC-DLR01-006-J02 (proposed), TC-DLR01-006-P02 (proposed) | Proposed |
| AC-US-DLR01-006-03 | Given a dealer with no customers in the month, when the score is computed, then it is marked 'no data' and not 0, and it is left out of the tenant average. | TC-DLR01-006-J03 (proposed), TC-DLR01-006-P03 (proposed) | Proposed |
| AC-US-DLR01-006-04 | Given the score job fails midway, when it is run again, then no dealer is left with a partial score and no dealer is scored twice. | TC-DLR01-006-S01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-DLR01-006-N01 | negative or error | The job runs twice for the same month: each dealer has one score for that month and the second run changes nothing unless the formula changed. | Proposed |
| TC-DLR01-006-N02 | negative or error | The job fails midway: no dealer is left with a partial score and none is scored twice when it is run again. | Proposed |
| TC-DLR01-006-N03 | negative or error | The month is not yet closed: it shows as in progress and is not ranked. | Proposed |
| TC-DLR01-006-N04 | negative or error | Computed after month end, ready by the 3rd day. | Proposed |
| TC-DLR01-006-V01 | validation | month: closed month -> else not computed | Proposed |
| TC-DLR01-006-V02 | validation | formula: set for the tenant -> else FORMULA_NOT_SET | Proposed |
| TC-DLR01-006-W01 | workflow | Journey none: the steps of the workflow that touch this story (none) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-DLR01-006-C09 | TBD-DLR01-09 | pytest | Proposed |

## US-DLR01-007 - Tenant Administrator sets the score formula and reads all dealers' scores

Type BE | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-DLR01-007-01 | Given a Tenant Administrator, when they save a formula with the measures and weights, then it is stored for their tenant only; weights that do not add to 100 or a measure not on the list are refused. | TC-DLR01-007-J01 (proposed), TC-DLR01-007-P01 (proposed) | Proposed |
| AC-US-DLR01-007-02 | Given recognition (for example a list of top dealers) is wanted by the tenant, when the Tenant Administrator reads dealer scores, then they see every dealer's score; how recognition works is not built until the tenant decides (Q-017, P-4). | TC-DLR01-007-J02 (proposed), TC-DLR01-007-P02 (proposed) | Proposed |
| AC-US-DLR01-007-03 | Given a caller without the Tenant Administrator role, when they call the formula or all-scores route, then it is refused and a security-log entry is written. | TC-DLR01-007-S01 (proposed) | Proposed |
| AC-US-DLR01-007-04 | Given a Tenant Administrator or Content Owner, when they call a dealer-console route meant for dealer users, then they are refused unless the contract names that role for the route; tenant-wide reports stay on the tenant report routes. | TC-DLR01-007-S02 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-DLR01-007-N01 | negative or error | Weights that do not add up to 100, or a measure not on the list: refused with the field named. | Proposed |
| TC-DLR01-007-N02 | negative or error | A Dealer Administrator, Dealer Staff or Content Owner calls these routes: refused unless the contract names that role. | Proposed |
| TC-DLR01-007-N03 | negative or error | Recognition (a list of top dealers) is not built until the tenant decides. | Proposed |
| TC-DLR01-007-V01 | validation | measures: keys from the list of three -> else 422 | Proposed |
| TC-DLR01-007-V02 | validation | weights: whole numbers adding up to 100 -> else 422 | Proposed |
| TC-DLR01-007-V03 | validation | month: YYYY-MM -> else 422 | Proposed |
| TC-DLR01-007-W01 | workflow | Journey none: the steps of the workflow that touch this story (none) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-DLR01-007-C10 | TBD-DLR01-10 | pytest | Proposed |
| TC-DLR01-007-C11 | TBD-DLR01-11 | pytest | Proposed |
| TC-DLR01-007-C12 | TBD-DLR01-12 | pytest | Proposed |

## US-DLR01-008 - Dealer Administrator reads the dealer's performance report

Type BE | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-DLR01-008-01 | Given a Dealer Administrator, when they read the performance report for a month, then they get their dealer's score, the measures behind it, the scores of earlier months as a trend and the tenant average of the same month. | TC-DLR01-008-J01 (proposed), TC-DLR01-008-P01 (proposed) | Proposed |
| AC-US-DLR01-008-02 | Given a month that is not closed or has no score, when the report is read, then it says the score is not yet available and gives no number. | TC-DLR01-008-J02 (proposed), TC-DLR01-008-P02 (proposed) | Proposed |
| AC-US-DLR01-008-03 | Given the tenant average, when it is shown to a dealer, then it is the average of all scored dealers of the tenant and no other dealer's name or score is given. | TC-DLR01-008-J03 (proposed), TC-DLR01-008-P03 (proposed) | Proposed |
| AC-US-DLR01-008-04 | Given a signed-in dealer user of dealer D1 in tenant A, when they send an id of dealer D2 or of tenant B, then the record is not returned or changed. | TC-DLR01-008-S01 (proposed) | Proposed |
| AC-US-DLR01-008-05 | Given a Dealer Administrator, when they ask for a figure, then the dealer filter is applied in the data layer on every query, including the tenant average; a direct call without the filter returns nothing. | TC-DLR01-008-S02 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-DLR01-008-N01 | negative or error | The tenant has not set a formula: the answer says 'not set'. | Proposed |
| TC-DLR01-008-N02 | negative or error | The tenant average is the average of all scored dealers and no other dealer's name or score is given. | Proposed |
| TC-DLR01-008-N03 | negative or error | A month in progress is not ranked. | Proposed |
| TC-DLR01-008-V01 | validation | month: YYYY-MM, not in the future -> else 422 | Proposed |
| TC-DLR01-008-W01 | workflow | Journey none: the steps of the workflow that touch this story (none) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-DLR01-008-C13 | TBD-DLR01-13 | pytest | Proposed |

## US-DLR01-009 - Dealer scope comes from the session on every dealer-console route

Type BE | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-DLR01-009-01 | Given a Dealer Administrator of dealer D1, when they send the id of dealer D2 or of another tenant in any dashboard request, then it is refused or returns not found, and no figure of D2 is returned. | TC-DLR01-009-J01 (proposed), TC-DLR01-009-P01 (proposed) | Proposed |
| AC-US-DLR01-009-02 | Given a Dealer Administrator, when they request the dashboard, then the dealer is taken from their signed-in session and not from the request body; a body or query dealer id that differs is ignored or refused. | TC-DLR01-009-J02 (proposed), TC-DLR01-009-P02 (proposed) | Proposed |
| AC-US-DLR01-009-03 | Given a caller without a Dealer Administrator or Dealer Staff role, when they call a dealer-console route, then it is refused and a security-log entry is written. | TC-DLR01-009-S01 (proposed) | Proposed |
| AC-US-DLR01-009-04 | Given a signed-in dealer user of dealer D1 in tenant A, when they send an id of dealer D2 or of tenant B (a customer, coupon, question or export id), then the record is not returned or changed. | TC-DLR01-009-S02 (proposed) | Proposed |
| AC-US-DLR01-009-05 | Given a Dealer Administrator, when they ask for a figure, list or export, then the dealer filter is applied in the data layer on every query; a direct call without the filter returns nothing. | TC-DLR01-009-S03 (proposed) | Proposed |
| AC-US-DLR01-009-06 | Given a staff member whose dealer assignment is changed or who is deactivated, when they make their next request, then the new rights apply. | TC-DLR01-009-S04 (proposed) | Proposed |
| AC-US-DLR01-009-07 | Given the dealer's id, when it is read for a request, then it comes from the signed session only; a different id in the body, query or header does not change the scope. | TC-DLR01-009-S05 (proposed) | Proposed |
| AC-US-DLR01-009-08 | Given an error inside a permission or dealer-scope lookup, when the request is handled, then it is refused (safe on error) and no figure is returned. | TC-DLR01-009-S06 (proposed) | Proposed |
| AC-US-DLR01-009-09 | Given a suspended or offboarded tenant, when a dealer user calls a dealer-console route, then the call is refused with the standard message and the session ends. | TC-DLR01-009-S07 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-DLR01-009-N01 | negative or error | A Dealer Administrator changes the dealer id in the request: refused, nothing returned. | Proposed |
| TC-DLR01-009-N02 | negative or error | A staff member whose dealer assignment changes or who is deactivated: the new rights apply on the next request. | Proposed |
| TC-DLR01-009-N03 | negative or error | A suspended or offboarded tenant: refused with the standard message and the session ends. | Proposed |
| TC-DLR01-009-V01 | validation | dealer: from the session only -> ignore or refuse any other | Proposed |
| TC-DLR01-009-W01 | workflow | Journey none: the steps of the workflow that touch this story (none) | Proposed |

## US-DLR01-010 - Dealer-console reads, exports and changes are audited and limited

Type BE | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-DLR01-010-01 | Given any dealer-console read, export, handled mark, pass-on or formula change, when it happens, then the audit log records who, tenant, dealer, action, object and time. | TC-DLR01-010-J01 (proposed), TC-DLR01-010-P01 (proposed) | Proposed |
| AC-US-DLR01-010-02 | Given a request for more rows than the page limit, or many exports in a short time, when it is sent, then it is refused or limited with a clear message. | TC-DLR01-010-S01 (proposed) | Proposed |
| AC-US-DLR01-010-03 | Given the dealer-console read of any export, list or score, when it happens, then the audit log records it; an entry cannot be changed or removed unnoticed. | TC-DLR01-010-S02 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-DLR01-010-N01 | negative or error | A request for more rows than the page limit: refused or limited. | Proposed |
| TC-DLR01-010-N02 | negative or error | Many exports in a short time: limited. | Proposed |
| TC-DLR01-010-N03 | negative or error | The audit writer fails: the changing action is rolled back. | Proposed |
| TC-DLR01-010-V01 | validation | page size: up to the limit -> else limited | Proposed |
| TC-DLR01-010-V02 | validation | event name: from the list of this epic -> else the call is a defect | Proposed |
| TC-DLR01-010-W01 | workflow | Journey none: the steps of the workflow that touch this story (none) | Proposed |

## US-DLR01-011 - Dealer isolation test pack

Type INT | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-DLR01-011-01 | Given the sum of all dealers' figures of a tenant, when the dealer dashboards of two dealers are read, then each customer is counted for one dealer only (the dealer of entry). | TC-DLR01-011-P01 (proposed), TC-DLR01-011-E01 (proposed) | Proposed |
| AC-US-DLR01-011-02 | Given a Dealer Administrator of dealer D1, when they send the id of dealer D2 or of another tenant in any request, then it is refused or returns not found, and no figure of D2 is returned. | TC-DLR01-011-P02 (proposed), TC-DLR01-011-E02 (proposed) | Proposed |
| AC-US-DLR01-011-03 | Given a signed-in dealer user of dealer D1 in tenant A, when they send an id of dealer D2 or of tenant B, then the record is not returned or changed. | TC-DLR01-011-S01 (proposed) | Proposed |
| AC-US-DLR01-011-04 | Given a direct call to any dealer-console query without the dealer filter, when it is made, then it returns nothing. | TC-DLR01-011-S02 (proposed) | Proposed |
| AC-US-DLR01-011-05 | Given a Tenant Administrator or Content Owner, when they call a dealer-console route, then they are refused unless the contract names that role for the route. | TC-DLR01-011-S03 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-DLR01-011-N01 | negative or error | A new dealer-console route is added: it is added to the pack in the same change. | Proposed |
| TC-DLR01-011-N02 | negative or error | A customer entered through two dealers: counted once, for the first dealer. | Proposed |
| TC-DLR01-011-V01 | validation | route by role matrix: every route against every role -> else the pack fails | Proposed |
| TC-DLR01-011-W01 | workflow | Journey none: the steps of the workflow that touch this story (none) | Proposed |

