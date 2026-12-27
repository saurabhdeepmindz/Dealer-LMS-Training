# Test cases - EPIC-TEN-02 (v0.1)

Built by `build_cases.py` from `stories.json` and the tags `@tc` and `@ac` in the test files. Do not edit by hand: change the story or the test and run again.

## Summary

| Item | Count |
|---|---|
| Stories | 12 |
| Acceptance criteria | 60 |
| Criteria with an automated test case | 0 |
| Criteria without one (gap) | 60 |
| Automated test cases found for these stories | 0 |
| Proposed cases (no test yet) | 171 |

Letters (v1.1): per criterion J Jest or Vitest, P pytest, E Playwright (same IDs as the story test plan), S security, C contract; extra cases V validation, N negative or error, W workflow journey, K keyboard.

## US-TEN02-001 - Platform lists and filters the dealers of one tenant (phase 1)

Type BE | workflow W4 | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-TEN02-001-01 | Given a signed-in Tenant Administrator, when the dealer list is requested (API-NET-01), then the answer lists only dealers of the own tenant, each with name, city, dealer code, group, number of customers registered and status Active or Inactive. | TC-TEN02-001-J01 (proposed), TC-TEN02-001-P01 (proposed) | Proposed |
| AC-US-TEN02-001-02 | Given dealers of two tenants, when a Tenant Administrator of one tenant asks for the list or for any one dealer by id (API-NET-01, API-NET-03, API-NET-06), then no dealer of the other tenant is returned and an id of the other tenant answers as not found. | TC-TEN02-001-J02 (proposed), TC-TEN02-001-P02 (proposed) | Proposed |
| AC-US-TEN02-001-03 | Given a request with search text, city, group or status (API-NET-01), when it is sent, then only dealers whose name, city or code match the text and that fit the chosen city, group and statusare returned. | TC-TEN02-001-J03 (proposed), TC-TEN02-001-P03 (proposed) | Proposed |
| AC-US-TEN02-001-04 | Given the pilot has 25 dealers in groups large, small and control, when the list is filtered by group (API-NET-01), then each group returns its own dealers so that reports can compare pilot and control groups. | TC-TEN02-001-J04 (proposed), TC-TEN02-001-P04 (proposed) | Proposed |
| AC-US-TEN02-001-05 | Given a search that matches no dealer, when the list is requested, then the answer is an empty list with a total of zero and no error. | TC-TEN02-001-J05 (proposed), TC-TEN02-001-P05 (proposed) | Proposed |
| AC-US-TEN02-001-06 | Given a caller who is not a Tenant Administrator of the tenant (for example a Content Owner, a customer or no token), when any dealer operation API-NET-01 to API-NET-07 is called directly, then it is refused with the standard error and a security-log entry is written. | TC-TEN02-001-S01 (proposed) | Proposed |
| AC-US-TEN02-001-07 | Given a dealer id or a dealer code of another tenant, when it is used in API-NET-03 to API-NET-06, then the dealer is neither returned nor changed. | TC-TEN02-001-S02 (proposed) | Proposed |
| AC-US-TEN02-001-08 | Given the tenant comes from the signed token, when a request body or address carries a different tenant id, then it is ignored. | TC-TEN02-001-S03 (proposed) | Proposed |
| AC-US-TEN02-001-09 | Given a dealer name, city, code, search text or group with quote, comment or markup characters, when it is saved or searched, then it is treated as plain text, no query changes, and the page shows it as text. | TC-TEN02-001-S04 (proposed) | Proposed |
| AC-US-TEN02-001-10 | Given a sort or filter name that is not on the list (city, group, status), when the list is requested, then it is refused. | TC-TEN02-001-S05 (proposed) | Proposed |
| AC-US-TEN02-001-11 | Given a request above the page size or the rate limit, when the list is asked for, then it is refused or limited with the standard error. | TC-TEN02-001-S06 (proposed) | Proposed |
| AC-US-TEN02-001-12 | Given the customer count and city shown in the list, when the response is read, then it holds no customer name or mobile number. | TC-TEN02-001-S07 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-TEN02-001-N01 | negative or error | A sort or filter name that is not on the list is refused. | Proposed |
| TC-TEN02-001-N02 | negative or error | A page size above the maximum, or too many calls in a short time, is refused or limited with the standard error. | Proposed |
| TC-TEN02-001-N03 | negative or error | The customer count is a number only; the list never carries a customer name or mobile number (open point P-9). | Proposed |
| TC-TEN02-001-V01 | validation | search: up to 80 characters, plain text -> 422 VALIDATION_FAILED with the field | Proposed |
| TC-TEN02-001-V02 | validation | city, group, status: from the allowed lists -> 422 VALIDATION_FAILED with the field | Proposed |
| TC-TEN02-001-V03 | validation | limit: 1 to the maximum -> 422 or the limit applied, standard error | Proposed |
| TC-TEN02-001-W01 | workflow | Journey W4: the steps of the workflow that touch this story (W4 step s2) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-TEN02-001-C01 | API-NET-01 | pytest | Proposed |

## US-TEN02-002 - Platform adds and edits a dealer (phase 1)

Type BE | workflow W4 | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-TEN02-002-01 | Given a name, city and a new dealer code, when the Tenant Administrator adds a dealer (API-NET-02), then the dealer is saved under the own tenant as Active, an audit entry is written, and the answer returns the dealer so the QR code can be shown at once. | TC-TEN02-002-J01 (proposed), TC-TEN02-002-P01 (proposed) | Proposed |
| AC-US-TEN02-002-02 | Given a dealer code that already exists in the same tenant, when a dealer is added (API-NET-02), then the call is refused with a conflict error naming the dealer code field and nothing is saved. | TC-TEN02-002-J02 (proposed), TC-TEN02-002-P02 (proposed) | Proposed |
| AC-US-TEN02-002-03 | Given a dealer code that does not follow the code format, or a missing name, city or code, when a dealer is added (API-NET-02), then the call is refused with an error naming each wrong field and nothing is saved. | TC-TEN02-002-J03 (proposed), TC-TEN02-002-P03 (proposed) | Proposed |
| AC-US-TEN02-002-04 | Given the same add request is sent twice (double click or retry), when the second arrives, then no second dealer is created. | TC-TEN02-002-J04 (proposed), TC-TEN02-002-P04 (proposed) | Proposed |
| AC-US-TEN02-002-05 | Given an existing dealer, when its name, city or group is changed (API-NET-03), then the change is saved, the dealer code and the dealer's customers are unchanged, and an audit entry shows who changed what. | TC-TEN02-002-J05 (proposed), TC-TEN02-002-P05 (proposed) | Proposed |
| AC-US-TEN02-002-06 | Given a caller who is not a Tenant Administrator of the tenant (for example a Content Owner, a customer or no token), when any dealer operation API-NET-01 to API-NET-07 is called directly, then it is refused with the standard error and a security-log entry is written. | TC-TEN02-002-S01 (proposed) | Proposed |
| AC-US-TEN02-002-07 | Given a dealer id or a dealer code of another tenant, when it is used in API-NET-03 to API-NET-06, then the dealer is neither returned nor changed. | TC-TEN02-002-S02 (proposed) | Proposed |
| AC-US-TEN02-002-08 | Given the tenant comes from the signed token, when a request body or address carries a different tenant id, then it is ignored. | TC-TEN02-002-S03 (proposed) | Proposed |
| AC-US-TEN02-002-09 | Given a dealer name, city, code, search text or group with quote, comment or markup characters, when it is saved or searched, then it is treated as plain text, no query changes, and the page shows it as text. | TC-TEN02-002-S04 (proposed) | Proposed |
| AC-US-TEN02-002-10 | Given activate, deactivate or create is sent twice, when the second arrives, then it has no second effect. | TC-TEN02-002-S05 (proposed) | Proposed |
| AC-US-TEN02-002-11 | Given a dealer is created, edited, activated, deactivated, or a QR code is read, when it happens, then an audit entry with who, what, when and result is written. | TC-TEN02-002-S06 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-TEN02-002-N01 | negative or error | The dealer code exists in the same tenant: refused as a conflict naming the code field, nothing saved. The same code in another tenant is allowed. | Proposed |
| TC-TEN02-002-N02 | negative or error | A missing name, city or code, or a code that does not follow the format: refused with each wrong field named. | Proposed |
| TC-TEN02-002-N03 | negative or error | The same add is sent twice (double click, retry): one dealer only. | Proposed |
| TC-TEN02-002-N04 | negative or error | A dealer id of another tenant in the change: answered as not found and nothing changed. | Proposed |
| TC-TEN02-002-N05 | negative or error | Type and dealer manager (FR-003.1 and the HF-less field reference) are not on the HF add panel; stored when sent, screen later (open points P-1, P-8). | Proposed |
| TC-TEN02-002-V01 | validation | name, city: 2 to 80 / 2 to 60 characters, plain text -> 422 with the field | Proposed |
| TC-TEN02-002-V02 | validation | code: tenant's format, new in the tenant -> 422 with the field, or 409 CONFLICT for a repeat | Proposed |
| TC-TEN02-002-V03 | validation | Idempotency-Key: 16 to 64 characters -> the first answer is returned for a repeat | Proposed |
| TC-TEN02-002-W01 | workflow | Journey W4: the steps of the workflow that touch this story (W4 steps s2, s3) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-TEN02-002-C02 | API-NET-02 | pytest | Proposed |
| TC-TEN02-002-C03 | API-NET-03 | pytest | Proposed |

## US-TEN02-003 - Platform switches a dealer on or off (phase 1)

Type BE | workflow W4 | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-TEN02-003-01 | Given an active dealer, when the Tenant Administrator deactivates it (API-NET-04), then its status becomes Inactive, its customers and records stay, and an audit entry is written. | TC-TEN02-003-J01 (proposed), TC-TEN02-003-P01 (proposed) | Proposed |
| AC-US-TEN02-003-02 | Given an inactive dealer, when the Tenant Administrator activates it (API-NET-05), then its status becomes Active and its QR code works again. | TC-TEN02-003-J02 (proposed), TC-TEN02-003-P02 (proposed) | Proposed |
| AC-US-TEN02-003-03 | Given a dealer already in the asked state, when the same deactivate or activate is requested, then the state does not change and the caller gets a clear conflict answer. | TC-TEN02-003-J03 (proposed), TC-TEN02-003-P03 (proposed) | Proposed |
| AC-US-TEN02-003-04 | Given a caller who is not a Tenant Administrator of the tenant (for example a Content Owner, a customer or no token), when any dealer operation API-NET-01 to API-NET-07 is called directly, then it is refused with the standard error and a security-log entry is written. | TC-TEN02-003-S01 (proposed) | Proposed |
| AC-US-TEN02-003-05 | Given a dealer id or a dealer code of another tenant, when it is used in API-NET-03 to API-NET-06, then the dealer is neither returned nor changed. | TC-TEN02-003-S02 (proposed) | Proposed |
| AC-US-TEN02-003-06 | Given activate, deactivate or create is sent twice, when the second arrives, then it has no second effect. | TC-TEN02-003-S03 (proposed) | Proposed |
| AC-US-TEN02-003-07 | Given a dealer is created, edited, activated, deactivated, or a QR code is read, when it happens, then an audit entry with who, what, when and result is written. | TC-TEN02-003-S04 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-TEN02-003-N01 | negative or error | A dealer already in the asked state: the state does not change and the caller gets a clear conflict answer. | Proposed |
| TC-TEN02-003-N02 | negative or error | A dealer id of another tenant: not found, nothing changed. | Proposed |
| TC-TEN02-003-N03 | negative or error | Deactivated while customers are signed in: records stay and open sessions are not cut; only new scans see the inactive message. | Proposed |
| TC-TEN02-003-N04 | negative or error | The same request sent twice has no second effect. | Proposed |
| TC-TEN02-003-V01 | validation | dealerId: a dealer of the signed-in tenant -> 404 as if it did not exist | Proposed |
| TC-TEN02-003-V02 | validation | Idempotency-Key: 16 to 64 characters -> first answer replayed | Proposed |
| TC-TEN02-003-W01 | workflow | Journey W4: the steps of the workflow that touch this story (W4 step s2) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-TEN02-003-C04 | API-NET-04 | pytest | Proposed |
| TC-TEN02-003-C05 | API-NET-05 | pytest | Proposed |

## US-TEN02-004 - Platform gives each dealer its own QR code and web address (phase 1)

Type BE | workflow W4 | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-TEN02-004-01 | Given an existing dealer, when its QR code is asked for (API-NET-06), then the answer gives the dealer's own printable QR code and web address, and the address carries a signed dealer token that fixes the tenant and the dealer. | TC-TEN02-004-J01 (proposed), TC-TEN02-004-P01 (proposed) | Proposed |
| AC-US-TEN02-004-02 | Given a caller who is not a Tenant Administrator of the tenant (for example a Content Owner, a customer or no token), when any dealer operation API-NET-01 to API-NET-07 is called directly, then it is refused with the standard error and a security-log entry is written. | TC-TEN02-004-S01 (proposed) | Proposed |
| AC-US-TEN02-004-03 | Given a dealer id or a dealer code of another tenant, when it is used in API-NET-03 to API-NET-06, then the dealer is neither returned nor changed. | TC-TEN02-004-S02 (proposed) | Proposed |
| AC-US-TEN02-004-04 | Given the QR address, when its token is changed by even one character, or made for another dealer, then the welcome screen refuses it and shows no dealer. | TC-TEN02-004-S03 (proposed) | Proposed |
| AC-US-TEN02-004-05 | Given a dealer is created, edited, activated, deactivated, or a QR code is read, when it happens, then an audit entry with who, what, when and result is written. | TC-TEN02-004-S04 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-TEN02-004-N01 | negative or error | A dealer id of another tenant: not found, no token made. | Proposed |
| TC-TEN02-004-N02 | negative or error | A token changed by one character, or made for another dealer, is refused by the welcome entry and shows no dealer (checked in US-TEN02-008). | Proposed |
| TC-TEN02-004-N03 | negative or error | Dealer deactivated: the QR code can still be read by staff; the scan then shows the inactive message. | Proposed |
| TC-TEN02-004-N04 | negative or error | Print and download formats (picture type, size) are not stated; PNG and a one-page print sheet are suggested (open point P-7). | Proposed |
| TC-TEN02-004-V01 | validation | dealerId: a dealer of the signed-in tenant -> 404 as if it did not exist | Proposed |
| TC-TEN02-004-W01 | workflow | Journey W4: the steps of the workflow that touch this story (W4 step s3) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-TEN02-004-C06 | API-NET-06 | pytest | Proposed |

## US-TEN02-005 - Platform loads many dealers from one file (phase 1)

Type BE | workflow W4 | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-TEN02-005-01 | Given a spreadsheet of dealers, when it is sent (API-NET-07), then the job is accepted at once, each row is checked with the rules of API-NET-02, and the report lists accepted rows and refused rows with the reason for each. | TC-TEN02-005-J01 (proposed), TC-TEN02-005-P01 (proposed) | Proposed |
| AC-US-TEN02-005-02 | Given a bulk sheet with a wrong type, too large, damaged or a formula or macro in a cell, when it is sent, then it is refused or the row is treated as plain text, and only plain data with a schema is read. | TC-TEN02-005-S01 (proposed) | Proposed |
| AC-US-TEN02-005-03 | Given a bulk load in which one step fails, when the job ends, then no half-loaded batch remains and the standard error is given. | TC-TEN02-005-S02 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-TEN02-005-N01 | negative or error | Wrong type, too large, damaged, or a formula or macro in a cell: the file is refused, or the cell is taken as plain text. | Proposed |
| TC-TEN02-005-N02 | negative or error | Some rows good, some bad: each refused row is named with its reason; no half-loaded batch remains if a step fails. | Proposed |
| TC-TEN02-005-N03 | negative or error | Another load of the tenant still running: refused as a conflict. | Proposed |
| TC-TEN02-005-N04 | negative or error | The HF page draws Bulk upload as a placeholder not in the first release; the API is built in phase 1 for the data team (open point P-4). | Proposed |
| TC-TEN02-005-V01 | validation | file: CSV, size within the limit, plain data only -> 413 or 422, nothing stored | Proposed |
| TC-TEN02-005-V02 | validation | each row: rules of API-NET-02 -> listed as refused with the reason | Proposed |
| TC-TEN02-005-W01 | workflow | Journey W4: the steps of the workflow that touch this story (W4 step s2) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-TEN02-005-C07 | API-NET-07 | pytest | Proposed |

## US-TEN02-006 - Platform shows a dealer only its own customers and figures (phase 1)

Type BE | workflow W4 | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-TEN02-006-01 | Given a Dealer Administrator (a later role), when they ask for customers, coupons or figures, then only those of their own dealer are returned. | TC-TEN02-006-J01 (proposed), TC-TEN02-006-P01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-TEN02-006-N01 | negative or error | The role does not exist in phase 1 (baseline: later); the rule is built into the filter so that adding the role needs no change of the queries. | Proposed |
| TC-TEN02-006-N02 | negative or error | A tenant administrator sees all dealers of the tenant; no tenant sees another tenant's dealers. | Proposed |
| TC-TEN02-006-V01 | validation | dealer in the token: present for a dealer-level role -> no dealer data returned without it | Proposed |
| TC-TEN02-006-W01 | workflow | Journey W4: the steps of the workflow that touch this story (W4 step s2) | Proposed |

## US-TEN02-007 - Platform registers a kiosk against its dealer (phase 1)

Type BE | workflow W4 | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-TEN02-007-01 | Given a kiosk is set up for a dealer, when it is registered against that dealer, then the dealer's customers and figures are linked to it. The contract has no operation for this yet; see open point P-3. | TC-TEN02-007-J01 (proposed), TC-TEN02-007-P01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-TEN02-007-N01 | negative or error | A kiosk registered twice stays one record. | Proposed |
| TC-TEN02-007-N02 | negative or error | A kiosk of a deactivated dealer shows the dealer-inactive message like any scan. | Proposed |
| TC-TEN02-007-V01 | validation | dealer token: signed, of the tenant -> refused, no kiosk record | Proposed |
| TC-TEN02-007-W01 | workflow | Journey W4: the steps of the workflow that touch this story (W4 step s3) | Proposed |

## US-TEN02-008 - Customer scan of a dealer QR code lands on the right dealer or on the inactive message (phase 1)

Type INT | workflow W4 | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-TEN02-008-01 | Given the QR code of dealer A, when it is scanned, then the customer lands in the programme with dealer A already chosen and tenant look, and no other dealer is chosen. | TC-TEN02-008-P01 (proposed), TC-TEN02-008-E01 (proposed) | Proposed |
| AC-US-TEN02-008-02 | Given a dealer that is Inactive, when a customer scans its QR code, then the welcome screen answers with the dealer-inactive state, nothing is registered, and existing records of the dealer stay. | TC-TEN02-008-P02 (proposed), TC-TEN02-008-E02 (proposed) | Proposed |
| AC-US-TEN02-008-03 | Given the programme is opened by scanning a dealer's QR code on a phone, tablet or computer, when the page loads, then the responsive web application opens in the browser with no app to install and with the dealer chosen. | TC-TEN02-008-P03 (proposed), TC-TEN02-008-E03 (proposed) | Proposed |
| AC-US-TEN02-008-04 | Given a customer signs in on the kiosk and later on a phone with the same account, when progress is read, then the same progress is shown on both. | TC-TEN02-008-P04 (proposed), TC-TEN02-008-E04 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-TEN02-008-N01 | negative or error | A token changed by one character, or made for another dealer, shows no dealer and registers nothing. | Proposed |
| TC-TEN02-008-N02 | negative or error | The code of dealer A never selects dealer B. | Proposed |
| TC-TEN02-008-N03 | negative or error | A phone signs in on the kiosk's account: the same progress shows on both (checked end to end here, built in the customer epics). | Proposed |
| TC-TEN02-008-W01 | workflow | Journey W4: the steps of the workflow that touch this story (W4 step s3) | Proposed |

## US-TEN02-009 - Tenant administrator sees the dealer list and switches dealers on or off (phase 2)

Type FE | workflow W4 | screens TEN-35

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-TEN02-009-01 | Given a search that matches no dealer, when the page shows the result, then it shows 'No dealer found', the text 'No dealer matches' with the searched word, a Clear the search button and an Add this dealer button. | TC-TEN02-009-J01 (proposed), TC-TEN02-009-E01 (proposed) | Proposed |
| AC-US-TEN02-009-02 | Given the list is shown, when the page loads, then each row shows Dealer, City, Dealer code, Group, Customers, Status, a QR code button and Deactivate (or Activate for an inactive dealer); the footer reads, for example, 'Showing 1 to 8 of 25 dealers (24 active, 1 inactive)'. | TC-TEN02-009-J02 (proposed), TC-TEN02-009-E02 (proposed) | Proposed |
| AC-US-TEN02-009-03 | Given a Tenant Administrator opens the page for an inactive dealer, when the table shows it, then the row shows status Inactive and an Activate action, and the page explains that customers who scan it see a message instead of the programme. | TC-TEN02-009-J03 (proposed), TC-TEN02-009-E03 (proposed) | Proposed |
| AC-US-TEN02-009-04 | Given the first release, when the Bulk upload button is shown, then it is a placeholder (bulk upload comes later, T-D9) and the dealers of the pilot are loaded into the database until it works. | TC-TEN02-009-J04 (proposed), TC-TEN02-009-E04 (proposed) | Proposed |
| AC-US-TEN02-009-05 | Given a dealer name that holds a script string, when the list or the QR panel shows it, then it is shown as text and does not run. | TC-TEN02-009-S01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-TEN02-009-N01 | negative or error | No dealer found: 'No dealer matches "<text>". Check the spelling, or clear the search.' with Clear the search and Add this dealer. | Proposed |
| TC-TEN02-009-N02 | negative or error | Inactive dealer: the row shows Inactive and Activate, and the page explains that customers who scan the code see a message instead of the programme. | Proposed |
| TC-TEN02-009-N03 | negative or error | The list does not load: a retry message and the table stays empty (not drawn: suggested). | Proposed |
| TC-TEN02-009-N04 | negative or error | Page numbers: the contract pages by cursor, so 'Page 1 of 4' needs the total from the answer and a page size of 8 (see the gap list). | Proposed |
| TC-TEN02-009-W01 | workflow | Journey W4: the steps of the workflow that touch this story (W4 step s2) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-TEN02-009-C01 | API-NET-01 | Playwright | Proposed |
| TC-TEN02-009-C04 | API-NET-04 | Playwright | Proposed |
| TC-TEN02-009-C05 | API-NET-05 | Playwright | Proposed |

## US-TEN02-010 - Tenant administrator adds a dealer and prints its QR code (phase 2)

Type FE | workflow W4 | screens TEN-35

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-TEN02-010-01 | Given the add panel is open, when it is shown, then it asks for Dealer name, City, Dealer code (with the sample format) and Group, marks name, city and code as required, and offers Cancel and Save and show QR code. | TC-TEN02-010-J01 (proposed), TC-TEN02-010-E01 (proposed) | Proposed |
| AC-US-TEN02-010-02 | Given the add panel is saved successfully, when the dealer exists, then the QR code panel of that dealer opens at once. | TC-TEN02-010-J02 (proposed), TC-TEN02-010-E02 (proposed) | Proposed |
| AC-US-TEN02-010-03 | Given the QR code panel, when it is shown, then it shows the dealer name, city and code, the QR picture, the web address, and the buttons Print and Download. | TC-TEN02-010-J03 (proposed), TC-TEN02-010-E03 (proposed) | Proposed |
| AC-US-TEN02-010-04 | Given a dealer name that holds a script string, when the list or the QR panel shows it, then it is shown as text and does not run. | TC-TEN02-010-S01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-TEN02-010-N01 | negative or error | A code that exists: the Dealer code field shows the reason from the answer and the panel stays open. | Proposed |
| TC-TEN02-010-N02 | negative or error | A missing field: the field is marked and nothing is sent. | Proposed |
| TC-TEN02-010-N03 | negative or error | Double click on Save and show QR code sends one request. | Proposed |
| TC-TEN02-010-N04 | negative or error | A Group field is added to the add panel (the epic names it, the HF page does not draw it; open points P-1, P-2). | Proposed |
| TC-TEN02-010-W01 | workflow | Journey W4: the steps of the workflow that touch this story (W4 steps s2, s3) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-TEN02-010-C02 | API-NET-02 | Playwright | Proposed |
| TC-TEN02-010-C06 | API-NET-06 | Playwright | Proposed |

## US-TEN02-011 - Customer sees that the dealer is not taking part (phase 2)

Type FE | workflow W4 | screens TEN-35

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-TEN02-011-01 | Given the dealer-inactive state, when the customer's screen shows it, then it reads 'This dealer is not taking part right now' with the line 'Please ask at the showroom, or scan the code of another dealer of the programme' (the HF page names the tenant), and the same in Hindi. | TC-TEN02-011-J01 (proposed), TC-TEN02-011-E01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-TEN02-011-N01 | negative or error | The language switch changes the message at once. | Proposed |
| TC-TEN02-011-N02 | negative or error | The wording is the tenant's to change (open point P-9 of the customer entry story). | Proposed |
| TC-TEN02-011-W01 | workflow | Journey W4: the steps of the workflow that touch this story (W4 step s3) | Proposed |

## US-TEN02-012 - Customer and tenant use the same screens on kiosk and phone (phase 2)

Type FE | workflow W4 | screens All screens

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-TEN02-012-01 | Given a kiosk of 1440 pixels width, when it opens the application, then it shows the same screens as the phone laid out for the large screen with larger buttons. | TC-TEN02-012-J01 (proposed), TC-TEN02-012-E01 (proposed) | Proposed |
| AC-US-TEN02-012-02 | Given a large dealer, when its kiosk starts, then the kiosk application offers big-screen layout, voice and touch. | TC-TEN02-012-J02 (proposed), TC-TEN02-012-E02 (proposed) | Proposed |
| AC-US-TEN02-012-03 | Given the language is English or Hindi, when a screen opens on the kiosk or the phone, then all labels and messages show in the chosen language. | TC-TEN02-012-J03 (proposed), TC-TEN02-012-E03 (proposed) | Proposed |
| AC-US-TEN02-012-04 | Given a certificate is finished, when the customer shares it, then the phone's own sharing options and a QR code are offered, and no WhatsApp delivery is offered in phase 1 (later, FR-031). | TC-TEN02-012-J04 (proposed), TC-TEN02-012-E04 (proposed) | Proposed |
| AC-US-TEN02-012-05 | Given any administration or customer screen, when it is built, then it follows the approved sample screens and the system design (red-and-white colours, Inter type, spacing and components). | TC-TEN02-012-J05 (proposed), TC-TEN02-012-E05 (proposed) | Proposed |
| AC-US-TEN02-012-06 | Given a phone or tablet screen, when a button or link is drawn, then its touch target is at least 48 pixels; on the kiosk at least 72 pixels; and the text is readable in English and Hindi. | TC-TEN02-012-J06 (proposed), TC-TEN02-012-E06 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-TEN02-012-N01 | negative or error | Touch targets are at least 48 pixels on phone and tablet and 72 pixels on the kiosk (FR-007.6 is suggested; confirm after the kiosk is chosen: open point P-10). | Proposed |
| TC-TEN02-012-N02 | negative or error | A kiosk whose width is not 1440 pixels falls back to the tablet layout. | Proposed |
| TC-TEN02-012-W01 | workflow | Journey W4: the steps of the workflow that touch this story (W4 step s3) | Proposed |

