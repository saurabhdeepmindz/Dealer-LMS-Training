# Test cases - EPIC-TEN-03 (v0.1)

Built by `build_cases.py` from `stories.json` and the tags `@tc` and `@ac` in the test files. Do not edit by hand: change the story or the test and run again.

## Summary

| Item | Count |
|---|---|
| Stories | 10 |
| Acceptance criteria | 84 |
| Criteria with an automated test case | 0 |
| Criteria without one (gap) | 84 |
| Automated test cases found for these stories | 0 |
| Proposed cases (no test yet) | 221 |

Letters (v1.1): per criterion J Jest or Vitest, P pytest, E Playwright (same IDs as the story test plan), S security, C contract; extra cases V validation, N negative or error, W workflow journey, K keyboard.

## US-TEN03-001 - Platform calculates the dashboard figures for one tenant (phase 1)

Type BE | workflow W12 | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-TEN03-001-01 | Given a signed-in Tenant Administrator, when the dashboard is requested for a period (API-RES-01), then it returns for the own tenant only the five figures: Registered, Learning now (started, not yet passed), Completed, Certificates issued and Pass rate with the average score out of 10. | TC-TEN03-001-J01 (proposed), TC-TEN03-001-P01 (proposed) | Proposed |
| AC-US-TEN03-001-02 | Given the period is changed, when the dashboard is requested again, then every figure and the progress table are recalculated for that period; the default period is 'Programme to date'. | TC-TEN03-001-J02 (proposed), TC-TEN03-001-P02 (proposed) | Proposed |
| AC-US-TEN03-001-03 | Given the tenant has dealers, when the dashboard is requested, then Progress by dealer lists each dealer with its registrations, customers who passed the quiz and certificates, ranking all dealers of the tenant and sortable by each column. | TC-TEN03-001-J03 (proposed), TC-TEN03-001-P03 (proposed) | Proposed |
| AC-US-TEN03-001-04 | Given a dealer group, a city and a period, when the dashboard is requested, then the figures cover only the dealers of that group and city. | TC-TEN03-001-J04 (proposed), TC-TEN03-001-P04 (proposed) | Proposed |
| AC-US-TEN03-001-05 | Given a dealer in the progress table, when the administrator opens it, then the figures and customers of that dealer are shown. | TC-TEN03-001-J05 (proposed), TC-TEN03-001-P05 (proposed) | Proposed |
| AC-US-TEN03-001-06 | Given the tenant has pilot and control dealers, when the dashboard or the group comparison is requested, then the figures of the pilot group and the control group are returned side by side with their difference. | TC-TEN03-001-J06 (proposed), TC-TEN03-001-P06 (proposed) | Proposed |
| AC-US-TEN03-001-07 | Given two tenants, when a Tenant Administrator of one asks for the dashboard, then the figures never include customers, dealers or certificates of the other tenant. | TC-TEN03-001-J07 (proposed), TC-TEN03-001-P07 (proposed) | Proposed |
| AC-US-TEN03-001-08 | Given no customer has registered, when the dashboard is requested, then the figures are 0 and the pass rate is empty, and the answer is not an error. | TC-TEN03-001-J08 (proposed), TC-TEN03-001-P08 (proposed) | Proposed |
| AC-US-TEN03-001-09 | Given a dashboard answer, when it is returned, then it carries only counts and dealer names, with no customer name or mobile number. | TC-TEN03-001-J09 (proposed), TC-TEN03-001-P09 (proposed) | Proposed |
| AC-US-TEN03-001-10 | Given a caller who is not a Tenant Administrator of the tenant, when API-RES-01 is called directly, then it is refused with the standard error and a security-log entry is written. | TC-TEN03-001-S01 (proposed) | Proposed |
| AC-US-TEN03-001-11 | Given a period, dealer, group or city value that is wrong or not on the allowed list, when it is sent, then it is refused with the standard error and nothing is calculated. | TC-TEN03-001-S02 (proposed) | Proposed |
| AC-US-TEN03-001-12 | Given a tenant id, dealer id or group id of another tenant in the request, when the dashboard is asked for, then it is ignored or refused and the answer holds none of that tenant's data. | TC-TEN03-001-S03 (proposed) | Proposed |
| AC-US-TEN03-001-13 | Given the dashboard figures, when the response and the log are read, then no mobile number or other personal field is present. | TC-TEN03-001-S04 (proposed) | Proposed |
| AC-US-TEN03-001-14 | Given many dashboard requests in a short time, when the limit is passed, then they are limited with the standard error. | TC-TEN03-001-S05 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-TEN03-001-N01 | negative or error | No customer has registered: every figure is 0, the pass rate is empty and the answer is not an error. | Proposed |
| TC-TEN03-001-N02 | negative or error | A period, dealer, group or city not on the allowed list is refused and nothing is calculated. | Proposed |
| TC-TEN03-001-N03 | negative or error | A tenant, dealer or group id of another tenant is ignored or refused. | Proposed |
| TC-TEN03-001-N04 | negative or error | A dealer that was deactivated stays in the figures with its customers and past results. | Proposed |
| TC-TEN03-001-N05 | negative or error | Meaning of Completed is open (open point P-6): the HF page says passed the quiz, the epic suggests all three stages done and the quiz passed; one definition is used on all three screens. | Proposed |
| TC-TEN03-001-N06 | negative or error | The three assistant shares (approved, language model, not answered) are not in the draft contract; they are returned here or read from the assistant records (open point P-11). | Proposed |
| TC-TEN03-001-V01 | validation | period: one of the four periods -> 422 VALIDATION_FAILED with the field | Proposed |
| TC-TEN03-001-V02 | validation | group, city, dealer: values of the tenant's lists -> 422 or not found | Proposed |
| TC-TEN03-001-W01 | workflow | Journey W12: the steps of the workflow that touch this story (W12 step s2) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-TEN03-001-C01 | API-RES-01 | pytest | Proposed |

## US-TEN03-002 - Platform lists customers and shows one customer record with the mobile number masked (phase 1)

Type BE | workflow W12 | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-TEN03-002-01 | Given a Tenant Administrator, when the customers list is requested (API-RES-02), then it returns only customers of the own tenant with Name, Customer ID, masked mobile, Dealer, Stage, Progress percent and Registered date, in pages. | TC-TEN03-002-J01 (proposed), TC-TEN03-002-P01 (proposed) | Proposed |
| AC-US-TEN03-002-02 | Given a customer with the mobile number +91 98765 44821, when any list, record or export returns it to staff, then only the last four digits show, as +91 ******4821, and the full number is never returned. | TC-TEN03-002-J02 (proposed), TC-TEN03-002-P02 (proposed) | Proposed |
| AC-US-TEN03-002-03 | Given a search by name or Customer ID, a dealer and a stage, when the list is requested, then only matching customers are returned; the stage is Awareness, Education, Assessment or Completed. | TC-TEN03-002-J03 (proposed), TC-TEN03-002-P03 (proposed) | Proposed |
| AC-US-TEN03-002-04 | Given a customer in the list, when the customer record is requested (API-RES-03), then it returns the name, masked mobile, dealer, registered date, the status of each stage (Done, In progress, Not started), the quiz score out of 10 and the certificate serial number or 'Not issued'. | TC-TEN03-002-J04 (proposed), TC-TEN03-002-P04 (proposed) | Proposed |
| AC-US-TEN03-002-05 | Given a customer id of another tenant, when the record is requested, then it answers as not found. | TC-TEN03-002-J05 (proposed), TC-TEN03-002-P05 (proposed) | Proposed |
| AC-US-TEN03-002-06 | Given a customer who skipped questions, when the record is returned, then it states the number of skipped questions, that a skipped question counts as not correct, the resulting score out of 10, the pass mark, and that the customer can take the quiz again. | TC-TEN03-002-J06 (proposed), TC-TEN03-002-P06 (proposed) | Proposed |
| AC-US-TEN03-002-07 | Given a search or filter that matches no customer, when the list is requested, then the answer is an empty list with a total of 0 and no error. | TC-TEN03-002-J07 (proposed), TC-TEN03-002-P07 (proposed) | Proposed |
| AC-US-TEN03-002-08 | Given a caller who is not a Tenant Administrator of the tenant, when API-RES-02, API-RES-03 or API-RES-07 is called directly, then it is refused and a security-log entry is written. | TC-TEN03-002-S01 (proposed) | Proposed |
| AC-US-TEN03-002-09 | Given a customer id of another tenant, when the record or export is asked for, then nothing is returned. | TC-TEN03-002-S02 (proposed) | Proposed |
| AC-US-TEN03-002-10 | Given the mobile number, when a response, a log line or an export is produced, then it is masked or left out. | TC-TEN03-002-S03 (proposed) | Proposed |
| AC-US-TEN03-002-11 | Given the customer list and record responses, when they are returned, then they carry the no-store header. | TC-TEN03-002-S04 (proposed) | Proposed |
| AC-US-TEN03-002-12 | Given a search text with quote, comment or markup characters, when the list is searched, then it is plain text and no query changes; a sort or filter name not on the list is refused. | TC-TEN03-002-S05 (proposed) | Proposed |
| AC-US-TEN03-002-13 | Given a record is opened or an export is started, when it happens, then an audit entry with who, what, when and result is written. | TC-TEN03-002-S06 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-TEN03-002-N01 | negative or error | A customer id of another tenant answers as not found. | Proposed |
| TC-TEN03-002-N02 | negative or error | A search with quote, comment or markup characters is plain text; a sort or filter name that is not on the list is refused. | Proposed |
| TC-TEN03-002-N03 | negative or error | A customer who asked for deletion must no longer be listed; no operation, state or rule exists for it (open point P-9). | Proposed |
| TC-TEN03-002-N04 | negative or error | What staff may see and export is not agreed (open point P-5): full name, Customer ID and masked mobile are returned; the export has no mobile number. | Proposed |
| TC-TEN03-002-V01 | validation | search: up to 80 characters, plain text -> 422 with the field | Proposed |
| TC-TEN03-002-V02 | validation | dealer, stage: from the allowed lists -> 422 with the field | Proposed |
| TC-TEN03-002-V03 | validation | customerId: a customer of the signed-in tenant -> 404 as if it did not exist | Proposed |
| TC-TEN03-002-W01 | workflow | Journey W12: the steps of the workflow that touch this story (W12 step s2) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-TEN03-002-C02 | API-RES-02 | pytest | Proposed |
| TC-TEN03-002-C03 | API-RES-03 | pytest | Proposed |

## US-TEN03-003 - Platform lists the certificates of a tenant (phase 1)

Type BE | workflow W12 | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-TEN03-003-01 | Given a Tenant Administrator, when the register is requested (API-RES-04), then it returns only certificates of the own tenant with Serial number, Name, Dealer, Date issued and Status Valid or Revoked, in pages. | TC-TEN03-003-J01 (proposed), TC-TEN03-003-P01 (proposed) | Proposed |
| AC-US-TEN03-003-02 | Given the register, when it is requested, then it also returns the counts Issued, Valid and Revoked. | TC-TEN03-003-J02 (proposed), TC-TEN03-003-P02 (proposed) | Proposed |
| AC-US-TEN03-003-03 | Given a search by serial number or name and a status, when the register is requested, then only matching certificates are returned. | TC-TEN03-003-J03 (proposed), TC-TEN03-003-P03 (proposed) | Proposed |
| AC-US-TEN03-003-04 | Given a revoked certificate, when the register is returned, then it carries the written reason. | TC-TEN03-003-J04 (proposed), TC-TEN03-003-P04 (proposed) | Proposed |
| AC-US-TEN03-003-05 | Given no certificate has been issued, when the register is requested, then the counts are 0 and the list is empty, with no error. | TC-TEN03-003-J05 (proposed), TC-TEN03-003-P05 (proposed) | Proposed |
| AC-US-TEN03-003-06 | Given a search that matches no certificate, when the register is requested, then the answer is an empty list with no error. | TC-TEN03-003-J06 (proposed), TC-TEN03-003-P06 (proposed) | Proposed |
| AC-US-TEN03-003-07 | Given a caller who is not a Tenant Administrator of the tenant, when API-RES-04, API-RES-05 or API-RES-07 is called directly, then it is refused and a security-log entry is written; a Content Owner cannot revoke. | TC-TEN03-003-S01 (proposed) | Proposed |
| AC-US-TEN03-003-08 | Given a certificate id of another tenant, when it is read or revoked, then it is not found and not changed. | TC-TEN03-003-S02 (proposed) | Proposed |
| AC-US-TEN03-003-09 | Given the register response, when it is read, then it holds no mobile number. | TC-TEN03-003-S03 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-TEN03-003-N01 | negative or error | A certificate id of another tenant answers as not found. | Proposed |
| TC-TEN03-003-N02 | negative or error | The response holds no mobile number. | Proposed |
| TC-TEN03-003-N03 | negative or error | The serial number format is the one of the sample data, SR-year-number, everywhere (open point P-8). | Proposed |
| TC-TEN03-003-V01 | validation | search: up to 80 characters, plain text -> 422 with the field | Proposed |
| TC-TEN03-003-V02 | validation | status, dealer: from the allowed lists -> 422 with the field | Proposed |
| TC-TEN03-003-W01 | workflow | Journey W12: the steps of the workflow that touch this story (W12 step s3) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-TEN03-003-C04 | API-RES-04 | pytest | Proposed |

## US-TEN03-004 - Platform revokes a certificate with a written reason (phase 1)

Type BE | workflow W12 | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-TEN03-004-01 | Given a Valid certificate and a written reason of at least 5 characters, when the Tenant Administrator revokes it (API-RES-05), then its status becomes Revoked, the reason and the time are stored, and an audit entry is written. | TC-TEN03-004-J01 (proposed), TC-TEN03-004-P01 (proposed) | Proposed |
| AC-US-TEN03-004-02 | Given a revoke without a reason or with fewer than 5 characters, when it is sent, then it is refused naming the reason field and the status stays Valid. | TC-TEN03-004-J02 (proposed), TC-TEN03-004-P02 (proposed) | Proposed |
| AC-US-TEN03-004-03 | Given a certificate that is already Revoked, when a revoke is sent again, then it is refused with a conflict and nothing changes. | TC-TEN03-004-J03 (proposed), TC-TEN03-004-P03 (proposed) | Proposed |
| AC-US-TEN03-004-04 | Given a certificate that was revoked, when anyone opens its public check page, then the page says the certificate is not valid. | TC-TEN03-004-J04 (proposed), TC-TEN03-004-P04 (proposed) | Proposed |
| AC-US-TEN03-004-05 | Given a caller who is not a Tenant Administrator of the tenant, when API-RES-04, API-RES-05 or API-RES-07 is called directly, then it is refused and a security-log entry is written; a Content Owner cannot revoke. | TC-TEN03-004-S01 (proposed) | Proposed |
| AC-US-TEN03-004-06 | Given a certificate id of another tenant, when it is read or revoked, then it is not found and not changed. | TC-TEN03-004-S02 (proposed) | Proposed |
| AC-US-TEN03-004-07 | Given a certificate that is Revoked, when a change back to Valid is asked for through the same operation, then it is refused as not an allowed transition. | TC-TEN03-004-S03 (proposed) | Proposed |
| AC-US-TEN03-004-08 | Given the revoke is sent twice (double click or retry), when the second arrives, then it has no second effect. | TC-TEN03-004-S04 (proposed) | Proposed |
| AC-US-TEN03-004-09 | Given a reason with quote, comment or markup characters or line breaks, when it is saved and shown, then it is stored and shown as plain text. | TC-TEN03-004-S05 (proposed) | Proposed |
| AC-US-TEN03-004-10 | Given a revoke, when it happens, then an audit entry names who revoked which serial number, with the reason, when and the result. | TC-TEN03-004-S06 (proposed) | Proposed |
| AC-US-TEN03-004-11 | Given the certificate was signed, when its public check is made after a revoke, then the signature still verifies but the status shows not valid. | TC-TEN03-004-S07 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-TEN03-004-N01 | negative or error | No reason, or fewer than 5 characters: refused naming the reason field; the status stays Valid. | Proposed |
| TC-TEN03-004-N02 | negative or error | A certificate already Revoked: refused as a conflict; nothing changes. | Proposed |
| TC-TEN03-004-N03 | negative or error | A change back to Valid through this operation is refused as not an allowed transition. | Proposed |
| TC-TEN03-004-N04 | negative or error | The same revoke sent twice has no second effect. | Proposed |
| TC-TEN03-004-N05 | negative or error | A reason with quote, comment, markup or line breaks is stored and shown as plain text. | Proposed |
| TC-TEN03-004-N06 | negative or error | A Content Owner cannot revoke. | Proposed |
| TC-TEN03-004-V01 | validation | reason: at least 5 characters, plain text, no line breaks -> 422 on the reason field | Proposed |
| TC-TEN03-004-V02 | validation | certificateId: a certificate of the signed-in tenant -> 404 as if it did not exist | Proposed |
| TC-TEN03-004-V03 | validation | Idempotency-Key: 16 to 64 characters -> first answer replayed | Proposed |
| TC-TEN03-004-W01 | workflow | Journey W12: the steps of the workflow that touch this story (W12 step s3) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-TEN03-004-C05 | API-RES-05 | pytest | Proposed |

## US-TEN03-005 - Platform exports customers or certificates without a mobile number (phase 1)

Type BE | workflow W12 | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-TEN03-005-01 | Given the Export button, when it is pressed, then an export of customers is started (API-RES-07, report 'customers'), it runs in the background, and when it is ready a signed address of the file is given (API-RES-08). | TC-TEN03-005-J01 (proposed), TC-TEN03-005-P01 (proposed) | Proposed |
| AC-US-TEN03-005-02 | Given a customers export, when the file is read, then it holds no mobile number, and holds only the fields staff may see. | TC-TEN03-005-J02 (proposed), TC-TEN03-005-P02 (proposed) | Proposed |
| AC-US-TEN03-005-03 | Given the Export button, when it is pressed, then an export of certificates is started (API-RES-07, report 'certificates') and given by signed address when ready (API-RES-08), without any mobile number. | TC-TEN03-005-J03 (proposed), TC-TEN03-005-P03 (proposed) | Proposed |
| AC-US-TEN03-005-04 | Given a caller who is not a Tenant Administrator of the tenant, when API-RES-02, API-RES-03 or API-RES-07 is called directly, then it is refused and a security-log entry is written. | TC-TEN03-005-S01 (proposed) | Proposed |
| AC-US-TEN03-005-05 | Given a spreadsheet export opened by staff, when a name begins with = + - or @, then it is written as plain text so that no formula runs. | TC-TEN03-005-S02 (proposed) | Proposed |
| AC-US-TEN03-005-06 | Given an export address, when it is used after it has expired, or by a user of another tenant, then it is refused. | TC-TEN03-005-S03 (proposed) | Proposed |
| AC-US-TEN03-005-07 | Given a record is opened or an export is started, when it happens, then an audit entry with who, what, when and result is written. | TC-TEN03-005-S04 (proposed) | Proposed |
| AC-US-TEN03-005-08 | Given the same export request is sent twice, when the second arrives, then no second export is started. | TC-TEN03-005-S05 (proposed) | Proposed |
| AC-US-TEN03-005-09 | Given a caller who is not a Tenant Administrator of the tenant, when API-RES-04, API-RES-05 or API-RES-07 is called directly, then it is refused and a security-log entry is written; a Content Owner cannot revoke. | TC-TEN03-005-S06 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-TEN03-005-N01 | negative or error | The address used after it has expired, or by a user of another tenant, is refused. | Proposed |
| TC-TEN03-005-N02 | negative or error | The same export sent twice starts one export. | Proposed |
| TC-TEN03-005-N03 | negative or error | An export of the same type is already running: refused as a conflict, one per type at a time (open point P-10). | Proposed |
| TC-TEN03-005-N04 | negative or error | Reports other than customers and certificates (completion, assessment, awareness gain, rewards) cannot be exported yet (US-TEN03-006). | Proposed |
| TC-TEN03-005-V01 | validation | report: customers or certificates -> 422 on the field | Proposed |
| TC-TEN03-005-V02 | validation | Idempotency-Key: 16 to 64 characters -> first answer replayed | Proposed |
| TC-TEN03-005-V03 | validation | exportId: an export of the signed-in tenant -> 404 | Proposed |
| TC-TEN03-005-W01 | workflow | Journey W12: the steps of the workflow that touch this story (W12 step s3) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-TEN03-005-C07 | API-RES-07 | pytest | Proposed |
| TC-TEN03-005-C08 | API-RES-08 | pytest | Proposed |

## US-TEN03-006 - Platform builds the programme reports and shows each figure against its target (phase 1)

Type BE | workflow W12 | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-TEN03-006-01 | Given a Tenant Administrator, when a report on completion, assessment results, awareness gain (before, after and 30 days) or reward distribution is requested for a dealer and a period, then the figures are returned for the own tenant only. The contract has no operation for these yet; see open point P-3. | TC-TEN03-006-J01 (proposed), TC-TEN03-006-P01 (proposed) | Proposed |
| AC-US-TEN03-006-02 | Given the programme has pilot and control dealers, when a report is requested, then pilot figures are shown against control figures. | TC-TEN03-006-J02 (proposed), TC-TEN03-006-P02 (proposed) | Proposed |
| AC-US-TEN03-006-03 | Given a report, when the administrator exports it, then a file is made and given by signed address when ready. The contract exports customers and certificates only; see open point P-3. | TC-TEN03-006-J03 (proposed), TC-TEN03-006-P03 (proposed) | Proposed |
| AC-US-TEN03-006-04 | Given targets agreed with the tenant, when a report is shown, then each figure is shown against its target; the targets in the deck are proposals until the tenant agrees them. | TC-TEN03-006-J04 (proposed), TC-TEN03-006-P04 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-TEN03-006-N01 | negative or error | The contract has no operation for these reports and its export takes customers or certificates only (open point P-3): none is invented here; the assumed interface is described. | Proposed |
| TC-TEN03-006-N02 | negative or error | A dealer with no data is shown as empty. | Proposed |
| TC-TEN03-006-N03 | negative or error | The report list and the targets are agreed with the tenant before the release after 10 January. | Proposed |
| TC-TEN03-006-V01 | validation | tenant, dealer, period: of the signed-in tenant; allowed list -> refused with the standard error | Proposed |
| TC-TEN03-006-W01 | workflow | Journey W12: the steps of the workflow that touch this story (W12 step s3) | Proposed |

## US-TEN03-007 - Platform sends progress summaries by WhatsApp to customers who agreed (later phase) (phase 1)

Type INT | workflow W12 | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-TEN03-007-01 | Later phase. Given a customer who agreed to messages, when a progress summary or reminder is due, then it is sent through the tenant's WhatsApp channel using a template the tenant has approved, and to no customer who has not agreed. | TC-TEN03-007-P01 (proposed), TC-TEN03-007-E01 (proposed) | Proposed |
| AC-US-TEN03-007-02 | Later phase.  Given messages were sent, when the Tenant Administrator opens the summaries view, then it shows the numbers sent and delivered and the customers who returned. | TC-TEN03-007-P02 (proposed), TC-TEN03-007-E02 (proposed) | Proposed |
| AC-US-TEN03-007-03 | Later phase. Given the WhatsApp channel, when the tenant changes the provider, then only the connector changes and the rest of the platform is unchanged (swappable connector, FR-052). | TC-TEN03-007-P03 (proposed), TC-TEN03-007-E03 (proposed) | Proposed |
| AC-US-TEN03-007-04 | Later phase. Given a customer who has not agreed or has withdrawn consent, when a summary is due, then nothing is sent and the skipped send is logged. | TC-TEN03-007-S01 (proposed) | Proposed |
| AC-US-TEN03-007-05 | Later phase. Given a message template that was not approved by the tenant, when a send is tried, then it is refused. | TC-TEN03-007-S02 (proposed) | Proposed |
| AC-US-TEN03-007-06 | Later phase. Given the outside messaging service fails or is slow, when a message is sent, then the call times out and retries stop after a stated number, with no internal detail returned. | TC-TEN03-007-S03 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-TEN03-007-N01 | negative or error | The outside messaging service is slow or fails: the call times out and retries stop after a stated number, with no internal detail returned. | Proposed |
| TC-TEN03-007-N02 | negative or error | The consent holder (Q-009) is open: consent is read from the platform's consent record until decided (open point P-4). | Proposed |
| TC-TEN03-007-N03 | negative or error | Phase: FR-044 is a later phase; nothing in this story is built in the first release. | Proposed |
| TC-TEN03-007-V01 | validation | customer consent: messages choice given and not withdrawn -> no send; skipped send logged | Proposed |
| TC-TEN03-007-V02 | validation | template: approved by the tenant -> refused | Proposed |
| TC-TEN03-007-W01 | workflow | Journey W12: the steps of the workflow that touch this story (W12 step s4) | Proposed |

## US-TEN03-008 - Tenant administrator sees how the programme is going (phase 2)

Type FE | workflow W12 | screens TEN-26

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-TEN03-008-01 | Given the dashboard page, when it shows the Assistant answers bar, then it shows the share answered from approved content, answered by the language model and not answered, with a link to the unanswered questions and a link to Assistant settings. | TC-TEN03-008-J01 (proposed), TC-TEN03-008-E01 (proposed) | Proposed |
| AC-US-TEN03-008-02 | Given the dashboard page, when it loads, then it shows five tiles, the Period dropdown, the Progress by dealer table with an All dealers button, and the Assistant answers bar. | TC-TEN03-008-J02 (proposed), TC-TEN03-008-E02 (proposed) | Proposed |
| AC-US-TEN03-008-03 | Given the Registered tile or the Certificates issued tile is chosen, when it is pressed, then the Customers and progress list (TEN-36) or the Certificates register (TEN-37) opens. | TC-TEN03-008-J03 (proposed), TC-TEN03-008-E03 (proposed) | Proposed |
| AC-US-TEN03-008-04 | Given the no-data state, when the page shows it, then it reads 'No data yet', explains that figures appear when the first customer registers through a dealer QR code, and offers Go to Dealers and QR codes. | TC-TEN03-008-J04 (proposed), TC-TEN03-008-E04 (proposed) | Proposed |
| AC-US-TEN03-008-05 | Given the dashboard answer has not arrived, when the page waits, then it shows grey placeholders in place of the five tiles and the table, and the Period dropdown stays usable. | TC-TEN03-008-J05 (proposed), TC-TEN03-008-E05 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-TEN03-008-N01 | negative or error | No data yet: 'Figures appear when the first customer registers through a dealer QR code. Add dealers and print their codes first.' with Go to Dealers and QR codes; the tiles show 0 and the pass rate '-'. | Proposed |
| TC-TEN03-008-N02 | negative or error | Loading: 'Loading figures' with grey placeholders in place of the tiles and the table; the Period list stays usable. | Proposed |
| TC-TEN03-008-N03 | negative or error | A group and city filter and a dealer opened from the table (FR-042.2) are not drawn; the table keeps the HF columns and a column for registrations is added if the owner agrees (gap list). | Proposed |
| TC-TEN03-008-N04 | negative or error | The pilot against control comparison and the charts over time are not drawn (open point P-2). | Proposed |
| TC-TEN03-008-N05 | negative or error | The answer fails: a retry message and no figures (not drawn: suggested). | Proposed |
| TC-TEN03-008-W01 | workflow | Journey W12: the steps of the workflow that touch this story (W12 step s2) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-TEN03-008-C01 | API-RES-01 | Playwright | Proposed |

## US-TEN03-009 - Tenant administrator sees who registered and where each customer is (phase 2)

Type FE | workflow W12 | screens TEN-36

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-TEN03-009-01 | Given the list is shown, when the page loads, then the title reads 'Customers (1,240)' with the total, the page offers Search name or customer ID, All dealers and All stages, and a row opens the customer record. | TC-TEN03-009-J01 (proposed), TC-TEN03-009-E01 (proposed) | Proposed |
| AC-US-TEN03-009-02 | Given the customer record panel, when it opens, then it shows the customer name, Customer ID, a Stages block with Awareness, Education and Assessment, the quiz score, the certificate field, a Privacy note and a Close button. | TC-TEN03-009-J02 (proposed), TC-TEN03-009-E02 (proposed) | Proposed |
| AC-US-TEN03-009-03 | Given a customer who skipped 3 questions and scored 5 of 10 with a pass mark of 7, when the panel opens, then a notice reads '3 questions skipped' with the same explanation and the certificate shows 'Not issued'. | TC-TEN03-009-J03 (proposed), TC-TEN03-009-E03 (proposed) | Proposed |
| AC-US-TEN03-009-04 | Given a search that matches no customer, when the page shows it, then it reads 'No customer matches', names the searched text, shows 'Customers (0)' and offers Clear the search and filters. | TC-TEN03-009-J04 (proposed), TC-TEN03-009-E04 (proposed) | Proposed |
| AC-US-TEN03-009-05 | Given the page, when it shows the privacy note, then it reads that staff never see the full mobile number and that the export has none (T-D10). | TC-TEN03-009-J05 (proposed), TC-TEN03-009-E05 (proposed) | Proposed |
| AC-US-TEN03-009-06 | Given a customer name with a script string, when it is shown in the list or panel, then it is shown as text and does not run. | TC-TEN03-009-S01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-TEN03-009-N01 | negative or error | A customer who skipped questions: '3 questions skipped. Skipping is allowed. A skipped question counts as not correct, so the score is 5 out of 10. The pass mark is 7; the customer can take the quiz again.' and the certificate shows Not issued. | Proposed |
| TC-TEN03-009-N02 | negative or error | No customer matches: 'No customer matches "<text>" with these filters. Clear the search or the filters.', 'Customers (0)' and Clear the search and filters. | Proposed |
| TC-TEN03-009-N03 | negative or error | Export while another runs: a short message that one is already running (suggested). | Proposed |
| TC-TEN03-009-N04 | negative or error | The stage list on the HF page has Awareness, Education and Assessment but no Completed, while the epic and the API name Completed; the owner decides (gap list). A customer who asked for deletion has no screen state (open point P-9). | Proposed |
| TC-TEN03-009-W01 | workflow | Journey W12: the steps of the workflow that touch this story (W12 step s2) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-TEN03-009-C02 | API-RES-02 | Playwright | Proposed |
| TC-TEN03-009-C03 | API-RES-03 | Playwright | Proposed |
| TC-TEN03-009-C07 | API-RES-07 | Playwright | Proposed |
| TC-TEN03-009-C08 | API-RES-08 | Playwright | Proposed |

## US-TEN03-010 - Tenant administrator sees and revokes the certificates (phase 2)

Type FE | workflow W12 | screens TEN-37

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-TEN03-010-01 | Given the register page, when it loads, then it shows three tiles (Issued, Valid, Revoked), a search box 'Search serial number or name', a status filter, and per row Verify and Revoke (only Verify for a revoked certificate), and a revoked row shows its reason under the status. | TC-TEN03-010-J01 (proposed), TC-TEN03-010-E01 (proposed) | Proposed |
| AC-US-TEN03-010-02 | Given the Verify button, when it is pressed, then the public check page of that certificate opens, the page anyone reaches by scanning the certificate's QR code. | TC-TEN03-010-J02 (proposed), TC-TEN03-010-E02 (proposed) | Proposed |
| AC-US-TEN03-010-03 | Given a certificate row, when View customer is chosen, then the customer record of the holder (TEN-36) opens. | TC-TEN03-010-J03 (proposed), TC-TEN03-010-E03 (proposed) | Proposed |
| AC-US-TEN03-010-04 | Given the empty register, when the page shows it, then it reads 'No certificate yet', explains that a certificate is issued when a customer passes the quiz with at least 7 of 10, and offers See customers and progress. | TC-TEN03-010-J04 (proposed), TC-TEN03-010-E04 (proposed) | Proposed |
| AC-US-TEN03-010-05 | Given a search that matches no certificate, when the page shows it, then it shows a no-match message with the searched text and a way to clear the search. | TC-TEN03-010-J05 (proposed), TC-TEN03-010-E05 (proposed) | Proposed |
| AC-US-TEN03-010-06 | Given the revoke dialog, when it opens, then it reads 'Revoke certificate' with the serial number, says the public check page will say the certificate is not valid and that the customer is not notified automatically, asks for Reason (required), and offers Cancel and Revoke. | TC-TEN03-010-J06 (proposed), TC-TEN03-010-E06 (proposed) | Proposed |
| AC-US-TEN03-010-07 | Given a serial number or name with a script string, when it is shown, then it is shown as text. | TC-TEN03-010-S01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-TEN03-010-N01 | negative or error | No certificate yet: 'A certificate is issued when a customer passes the quiz with at least <pass mark> of 10. Customers are registering now; none has passed yet.' with See customers and progress. | Proposed |
| TC-TEN03-010-N02 | negative or error | No match: 'No certificate matches "<text>". Serial numbers look like SR-2027-000123. Clear the search to see all certificates.' with Clear the search. | Proposed |
| TC-TEN03-010-N03 | negative or error | Revoke without a reason or with fewer than 5 characters: the Reason field shows the message and nothing is sent. | Proposed |
| TC-TEN03-010-N04 | negative or error | Already revoked (another administrator was first): the row is refreshed to Revoked. | Proposed |
| TC-TEN03-010-N05 | negative or error | View customer on a row (the epic asks for it; the HF row shows only Verify and Revoke) opens the customer record of TEN-36; the owner confirms (gap list). | Proposed |
| TC-TEN03-010-W01 | workflow | Journey W12: the steps of the workflow that touch this story (W12 step s3) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-TEN03-010-C04 | API-RES-04 | Playwright | Proposed |
| TC-TEN03-010-C05 | API-RES-05 | Playwright | Proposed |
| TC-TEN03-010-C07 | API-RES-07 | Playwright | Proposed |
| TC-TEN03-010-C08 | API-RES-08 | Playwright | Proposed |

