# Test cases - EPIC-CUS-07 (v0.1)

Built by `build_cases.py` from `stories.json` and the tags `@tc` and `@ac` in the test files. Do not edit by hand: change the story or the test and run again.

## Summary

| Item | Count |
|---|---|
| Stories | 12 |
| Acceptance criteria | 113 |
| Criteria with an automated test case | 0 |
| Criteria without one (gap) | 113 |
| Automated test cases found for these stories | 0 |
| Proposed cases (no test yet) | 261 |

Letters (v1.1): per criterion J Jest or Vitest, P pytest, E Playwright (same IDs as the story test plan), S security, C contract; extra cases V validation, N negative or error, W workflow journey, K keyboard.

## US-CUS07-001 - Platform issues the Safety Ready certificate once, with a serial number and a signed code

Type BE | workflow W8 | screens CUS-16

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS07-001-01 | Given a customer who passed the assessment, when the result is saved, then exactly one certificate is issued for that customer (API-ASM-05 (US-CUS06-005)). | TC-CUS07-001-J01 (proposed), TC-CUS07-001-P01 (proposed) | Proposed |
| AC-US-CUS07-001-02 | Given the assessment is passed and all three stages are complete, when the result is saved, then the platform issues the certificate with a serial number and a signed code in the same transaction (HLD v3). | TC-CUS07-001-J02 (proposed), TC-CUS07-001-P02 (proposed) | Proposed |
| AC-US-CUS07-001-03 | Given the assessment is passed but a stage is not complete, when the result is saved, then no certificate is issued. | TC-CUS07-001-J03 (proposed), TC-CUS07-001-P03 (proposed) | Proposed |
| AC-US-CUS07-001-04 | Given the assessment is not passed, when the result is saved, then no certificate is issued. | TC-CUS07-001-J04 (proposed), TC-CUS07-001-P04 (proposed) | Proposed |
| AC-US-CUS07-001-05 | Given a customer who already has a certificate, when they pass another attempt, then no second certificate is issued and the first one stays unchanged. | TC-CUS07-001-J05 (proposed), TC-CUS07-001-P05 (proposed) | Proposed |
| AC-US-CUS07-001-06 | Given a signed code is created, when it is checked later with no change, then the check succeeds; given any character of the code or of the data it covers was changed, then the check fails. | TC-CUS07-001-J06 (proposed), TC-CUS07-001-P06 (proposed) | Proposed |
| AC-US-CUS07-001-07 | Given a new certificate, when it is created, then its serial number is unique across the platform and cannot be changed afterwards. | TC-CUS07-001-J07 (proposed), TC-CUS07-001-P07 (proposed) | Proposed |
| AC-US-CUS07-001-08 | Given two pass results for the same customer arrive at the same moment, when both are handled, then only one certificate is created. | TC-CUS07-001-S01 (proposed) | Proposed |
| AC-US-CUS07-001-09 | Given a certificate status, when a change that is not an allowed step is requested (for example issued back to not earned), then it is refused and the status stays. | TC-CUS07-001-S02 (proposed) | Proposed |
| AC-US-CUS07-001-10 | Given the issue of a certificate fails after a step, when the failure happens, then the pass result and the certificate are either both saved or both not saved. | TC-CUS07-001-S03 (proposed) | Proposed |
| AC-US-CUS07-001-11 | Given a certificate is issued, shown for download or shared, when it happens, then an audit entry with who, what, when and result is written; the entry holds no mobile number. | TC-CUS07-001-S04 (proposed) | Proposed |
| AC-US-CUS07-001-12 | Given the signing key, when the repository, images and logs are scanned, then the key is not found; it is read only from the key service. | TC-CUS07-001-S05 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS07-001-N01 | negative or error | Two pass results for the same customer arrive at the same moment: only one certificate is created. | Proposed |
| TC-CUS07-001-N02 | negative or error | The pass is stored but a stage is not complete: no certificate (the attempt stays Passed; open point P-6 of EPIC-CUS-06). | Proposed |
| TC-CUS07-001-N03 | negative or error | A step fails after the pass was written: the pass result and the certificate are both saved or both not saved. | Proposed |
| TC-CUS07-001-N04 | negative or error | A status change that is not an allowed step (for example issued back to not earned) is refused. | Proposed |
| TC-CUS07-001-N05 | negative or error | The signed code is checked later: any changed character of the code or its data fails the check. | Proposed |
| TC-CUS07-001-V01 | validation | stage completion: all three stages complete -> no certificate issued | Proposed |
| TC-CUS07-001-V02 | validation | attempt: Passed, of this customer -> no certificate issued | Proposed |
| TC-CUS07-001-W01 | workflow | Journey W8: the steps of the workflow that touch this story (W8 steps s4, s5) | Proposed |

## US-CUS07-002 - Platform gives the customer's certificate or the not-yet-earned state

Type BE | workflow W8 | screens CUS-16, CUS-19

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS07-002-01 | Given a customer who has passed all three stages, when the certificate is read (API-CRT-01), then it holds the tenant's logo and the programme name (default Safety Ready certificate) from tenant settings. | TC-CUS07-002-J01 (proposed), TC-CUS07-002-P01 (proposed) | Proposed |
| AC-US-CUS07-002-02 | Given the certificate is read, when the data is returned, then it holds the name given at registration, the date issued and the dealer. | TC-CUS07-002-J02 (proposed), TC-CUS07-002-P02 (proposed) | Proposed |
| AC-US-CUS07-002-03 | Given the certificate is read, when the data is returned, then it holds a unique serial number and the link that the QR code opens on the public check page. | TC-CUS07-002-J03 (proposed), TC-CUS07-002-P03 (proposed) | Proposed |
| AC-US-CUS07-002-04 | Given a customer who has not completed all three stages or has not passed, when the certificate is read, then no certificate is returned and the not-yet-earned state is returned. | TC-CUS07-002-J04 (proposed), TC-CUS07-002-P04 (proposed) | Proposed |
| AC-US-CUS07-002-05 | Given a customer who has not earned the certificate, when the certificate is read, then the not-yet-earned state is returned with what is missing. | TC-CUS07-002-J05 (proposed), TC-CUS07-002-P05 (proposed) | Proposed |
| AC-US-CUS07-002-06 | Given the not-yet-earned state, when it is returned, then the three stages (Awareness, Education, Assessment) are listed, each with its real state from the customer's progress (API-PRG-02 (US-CUS02-004)). | TC-CUS07-002-J06 (proposed), TC-CUS07-002-P06 (proposed) | Proposed |
| AC-US-CUS07-002-07 | Given the QR code on the certificate, when it is scanned, then it opens the public check page of the same tenant for that serial number. | TC-CUS07-002-J07 (proposed), TC-CUS07-002-P07 (proposed) | Proposed |
| AC-US-CUS07-002-08 | Given the tenant changes the certificate name, wording, logo or design in settings, when a certificate is shown or made later, then the new values are used and an already issued serial number and signed code are unchanged. | TC-CUS07-002-J08 (proposed), TC-CUS07-002-P08 (proposed) | Proposed |
| AC-US-CUS07-002-09 | Given a tenant has not set a certificate name, when a certificate is shown, then the name is Safety Ready certificate. | TC-CUS07-002-J09 (proposed), TC-CUS07-002-P09 (proposed) | Proposed |
| AC-US-CUS07-002-10 | Given a signed-in customer, when they change the certificate ID in the request to the ID of another customer's certificate (API-CRT-01 uses the signed session, API-CRT-02 and API-CRT-03 take an ID), then no certificate data is returned and the standard not-found error is shown. | TC-CUS07-002-S01 (proposed) | Proposed |
| AC-US-CUS07-002-11 | Given no valid session, when the certificate data (API-CRT-01) is requested, then the server refuses with the standard sign-in error and writes a security-log entry. | TC-CUS07-002-S02 (proposed) | Proposed |
| AC-US-CUS07-002-12 | Given the certificate response, when it is read, then it holds the customer's name and certificate data but never the mobile number, and it is sent with the no-store setting. | TC-CUS07-002-S03 (proposed) | Proposed |
| AC-US-CUS07-002-13 | Given a customer who has not earned the certificate, when they call any certificate route with a guessed or made-up certificate ID, then no certificate is returned and none is created. | TC-CUS07-002-S04 (proposed) | Proposed |
| AC-US-CUS07-002-14 | Given a customer sees the not-yet-earned state, when they change the progress or result values in the request, then the server ignores them and uses the stored progress and result. | TC-CUS07-002-S05 (proposed) | Proposed |
| AC-US-CUS07-002-15 | Given a certificate of tenant A, when a signed-in customer of tenant B asks for its ID or serial number on a customer route, then nothing is returned. | TC-CUS07-002-S06 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS07-002-N01 | negative or error | Another customer's certificate id or a made-up id on any certificate route: the standard not-found error; nothing returned and nothing created. | Proposed |
| TC-CUS07-002-N02 | negative or error | No valid session: refused with the standard sign-in error and a security-log entry. | Proposed |
| TC-CUS07-002-N03 | negative or error | The tenant has not set a certificate name: Safety Ready certificate is used. | Proposed |
| TC-CUS07-002-N04 | negative or error | A certificate that was withdrawn (revoked in the admin area): no screen is drawn; until then it shows as not found (open point P-6, TBD-CUS07-05). | Proposed |
| TC-CUS07-002-V01 | validation | session: valid customer session -> 401 standard sign-in error | Proposed |
| TC-CUS07-002-W01 | workflow | Journey W8: the steps of the workflow that touch this story (W8 steps s6, s9) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CUS07-002-C01 | API-CRT-01 | pytest | Proposed |

## US-CUS07-003 - Platform gives a signed, time-limited address of the certificate PDF

Type BE | workflow W8 | screens CUS-17

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS07-003-01 | Given the PDF is ready, when the customer asks for it (API-CRT-02), then a signed address of the landscape A4 PDF in the customer's language is returned. | TC-CUS07-003-J01 (proposed), TC-CUS07-003-P01 (proposed) | Proposed |
| AC-US-CUS07-003-02 | Given the PDF is still being made by the background job, when the customer asks for it, then the answer says it is being prepared, the certificate stays valid and viewable, and the address is returned once the file is ready. | TC-CUS07-003-J02 (proposed), TC-CUS07-003-P02 (proposed) | Proposed |
| AC-US-CUS07-003-03 | Given the PDF cannot be made or read, when the customer asks for it, then a clear error is returned and the certificate is unchanged. | TC-CUS07-003-J03 (proposed), TC-CUS07-003-P03 (proposed) | Proposed |
| AC-US-CUS07-003-04 | Given a signed-in customer, when they change the certificate ID in the request to the ID of another customer's certificate, then no certificate data is returned and the standard not-found error is shown. | TC-CUS07-003-S01 (proposed) | Proposed |
| AC-US-CUS07-003-05 | Given a signed-in customer, when they request the PDF address (API-CRT-02) of a certificate that is not theirs, then no address is returned and the standard not-found error is shown. | TC-CUS07-003-S02 (proposed) | Proposed |
| AC-US-CUS07-003-06 | Given a PDF address was returned, when it is opened after 5 minutes, then it is refused; an address made for one customer does not open another customer's file. | TC-CUS07-003-S03 (proposed) | Proposed |
| AC-US-CUS07-003-07 | Given a stored certificate file whose content was changed, when it is read, then the checksum fails and the file is refused. | TC-CUS07-003-S04 (proposed) | Proposed |
| AC-US-CUS07-003-08 | Given the Download PDF button is tapped twice, when the second request arrives, then no second certificate or second file is made. | TC-CUS07-003-S05 (proposed) | Proposed |
| AC-US-CUS07-003-09 | Given a download, when it succeeds, then an audit entry with who, what and when is written. | TC-CUS07-003-S06 (proposed) | Proposed |
| AC-US-CUS07-003-10 | Given a certificate is issued, shown for download or shared, when it happens, then an audit entry with who, what, when and result is written; the entry holds no mobile number. | TC-CUS07-003-S07 (proposed) | Proposed |
| AC-US-CUS07-003-11 | Given a certificate of tenant A, when a signed-in customer of tenant B asks for its ID or serial number on a customer route, then nothing is returned. | TC-CUS07-003-S08 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS07-003-N01 | negative or error | Another customer's certificate id: the standard not-found error, no address. | Proposed |
| TC-CUS07-003-N02 | negative or error | The address is opened after its time: refused; an address made for one customer does not open another customer's file. | Proposed |
| TC-CUS07-003-N03 | negative or error | The file cannot be made or read: a clear error and the certificate unchanged. | Proposed |
| TC-CUS07-003-N04 | negative or error | Download PDF tapped twice: no second certificate or second file is made. | Proposed |
| TC-CUS07-003-V01 | validation | certificateId: a certificate of the signed-in customer -> 404 standard error | Proposed |
| TC-CUS07-003-W01 | workflow | Journey W8: the steps of the workflow that touch this story (W8 step s6) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CUS07-003-C02 | API-CRT-02 | pytest | Proposed |

## US-CUS07-004 - Platform gives the share text, picture and public check link

Type BE | workflow W8 | screens CUS-18

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS07-004-01 | Given a customer who earned the certificate, when the share data is read (API-CRT-03), then it returns the share text, the picture and the public check link. | TC-CUS07-004-J01 (proposed), TC-CUS07-004-P01 (proposed) | Proposed |
| AC-US-CUS07-004-02 | Given a signed-in customer, when they call share (API-CRT-03) with another customer's certificate ID, then nothing is returned and the standard not-found error is shown. | TC-CUS07-004-S01 (proposed) | Proposed |
| AC-US-CUS07-004-03 | Given the share text, picture and link, when they are read, then they hold only the first name and last initial, the serial number, the certificate name and the check link; no mobile number, dealer or session value is in them. | TC-CUS07-004-S02 (proposed) | Proposed |
| AC-US-CUS07-004-04 | Given the share call is sent twice with the same idempotency key, when the second arrives, then the same answer is returned and nothing new is created. | TC-CUS07-004-S03 (proposed) | Proposed |
| AC-US-CUS07-004-05 | Given a customer sends share requests faster than 30 a minute, when the limit is passed, then further calls are refused with the standard too-many-requests error. | TC-CUS07-004-S04 (proposed) | Proposed |
| AC-US-CUS07-004-06 | Given a certificate of tenant A, when a signed-in customer of tenant B asks for its ID or serial number on a customer route, then nothing is returned. | TC-CUS07-004-S05 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS07-004-N01 | negative or error | Another customer's certificate id: the standard not-found error, nothing returned. | Proposed |
| TC-CUS07-004-N02 | negative or error | More calls than the limit: refused with the standard too-many-requests error. | Proposed |
| TC-CUS07-004-N03 | negative or error | The picture is not ready: the text and link are returned and the picture is left out; the screen offers the link (TBD-CUS07-06). | Proposed |
| TC-CUS07-004-V01 | validation | certificateId: a certificate of the signed-in customer -> 404 standard error | Proposed |
| TC-CUS07-004-V02 | validation | Idempotency-Key: string 16 to 64 -> 422 VALIDATION_FAILED with the field | Proposed |
| TC-CUS07-004-W01 | workflow | Journey W8: the steps of the workflow that touch this story (W8 step s6) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CUS07-004-C03 | API-CRT-03 | pytest | Proposed |

## US-CUS07-005 - Anyone can check a certificate on a public page and learn only the minimum

Type BE | workflow W8 | screens CUS-24

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS07-005-01 | Given a serial number of an issued certificate with a correct signed code, when it is checked, then the answer says the certificate is genuine and holds the tenant, the holder as first name and last initial, the issue date and the serial number. | TC-CUS07-005-J01 (proposed), TC-CUS07-005-P01 (proposed) | Proposed |
| AC-US-CUS07-005-02 | Given a serial number that does not exist, when it is checked, then the answer says Not found. | TC-CUS07-005-J02 (proposed), TC-CUS07-005-P02 (proposed) | Proposed |
| AC-US-CUS07-005-03 | Given a certificate whose signed code was altered or forged, when it is checked, then the answer is the same Not found as for an unknown serial number. | TC-CUS07-005-J03 (proposed), TC-CUS07-005-P03 (proposed) | Proposed |
| AC-US-CUS07-005-04 | Given a result is returned, when anyone reads it, then the customer's mobile number and the dealer are never in it. | TC-CUS07-005-J04 (proposed), TC-CUS07-005-P04 (proposed) | Proposed |
| AC-US-CUS07-005-05 | Given a signed code is created, when it is checked later with no change, then the check succeeds; given any character of the code or of the data it covers was changed, then the check fails. | TC-CUS07-005-J05 (proposed), TC-CUS07-005-P05 (proposed) | Proposed |
| AC-US-CUS07-005-06 | Given the QR code on the certificate, when it is scanned, then it opens the public check page of the same tenant for that serial number. | TC-CUS07-005-J06 (proposed), TC-CUS07-005-P06 (proposed) | Proposed |
| AC-US-CUS07-005-07 | Given a caller with no session, when the public check (API-PUB-01) is called, then it answers; and given the same caller with no session, when any other certificate route is called, then it is refused. Only the check is on the written public-route list. | TC-CUS07-005-S01 (proposed) | Proposed |
| AC-US-CUS07-005-08 | Given a genuine certificate, when the public check answers, then the body holds only valid, first name and last initial, issue date, issuer and programme; no mobile number, dealer, full name, customer ID or internal certificate ID. | TC-CUS07-005-S02 (proposed) | Proposed |
| AC-US-CUS07-005-09 | Given a serial number whose signed code was changed after signing, when it is checked, then the signature check fails and the page says Not found. | TC-CUS07-005-S03 (proposed) | Proposed |
| AC-US-CUS07-005-10 | Given an unknown serial number and a changed signed code, when each is checked, then the answer text and the response size are the same, so the caller cannot tell which case it was. | TC-CUS07-005-S04 (proposed) | Proposed |
| AC-US-CUS07-005-11 | Given more than 30 checks a minute from one address, when the next check is sent, then it is refused with the standard too-many-requests error. | TC-CUS07-005-S05 (proposed) | Proposed |
| AC-US-CUS07-005-12 | Given a serial field that holds hostile strings, spaces, small letters or a very long text, when it is sent, then it is refused or treated as plain text, no query changes, and the answer is the same Not found or a format message with nothing saved. | TC-CUS07-005-S06 (proposed) | Proposed |
| AC-US-CUS07-005-13 | Given a failure inside the check (database or signature service), when the request is handled, then the answer is never Genuine; it is the standard failure body and no internal detail. | TC-CUS07-005-S07 (proposed) | Proposed |
| AC-US-CUS07-005-14 | Given serial numbers are issued in order, when someone tries serial numbers one after another, then the rate limit stops them and no response shows more than the minimum data. | TC-CUS07-005-S08 (proposed) | Proposed |
| AC-US-CUS07-005-15 | Given many failed or limited checks, when the stated threshold is passed, then an alert is raised and the checks are in the log without personal data. | TC-CUS07-005-S09 (proposed) | Proposed |
| AC-US-CUS07-005-16 | Given the public page, when any response is read, then the security header set is present and the page is not allowed to be shown inside another site's frame. | TC-CUS07-005-S10 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS07-005-N01 | negative or error | More than 30 checks a minute from one address: refused with the standard too-many-requests error; serial numbers tried one after another are stopped by the limit. | Proposed |
| TC-CUS07-005-N02 | negative or error | A failure inside the check (database or signature service): the answer is never genuine; it is the standard failure body with no internal detail. | Proposed |
| TC-CUS07-005-N03 | negative or error | A serial field with hostile strings, spaces, small letters or a very long text: refused or treated as plain text; no query changes. | Proposed |
| TC-CUS07-005-N04 | negative or error | A withdrawn certificate shows as not found until a third result is added (open point P-6, TBD-CUS07-05). | Proposed |
| TC-CUS07-005-N05 | negative or error | A typed serial alone shows only valid or not found; the signed code is carried in the QR link (open point P-2, TBD-CUS07-02). | Proposed |
| TC-CUS07-005-V01 | validation | serial: form fixed with the serial format; plain characters only -> 404 same answer as unknown, nothing saved | Proposed |
| TC-CUS07-005-V02 | validation | signed code (if carried): valid signature -> 404 same answer as unknown | Proposed |
| TC-CUS07-005-W01 | workflow | Journey W8: the steps of the workflow that touch this story (W8 step s6) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CUS07-005-C01 | API-PUB-01 | pytest | Proposed |

## US-CUS07-006 - Customer sees the Safety Ready certificate on the phone

Type FE | workflow W8 | screens CUS-16

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS07-006-01 | Given a customer who has passed all three stages, when they open CUS-16, then the certificate card shows the tenant's logo and the programme name (default Safety Ready certificate) from tenant settings. | TC-CUS07-006-J01 (proposed), TC-CUS07-006-E01 (proposed) | Proposed |
| AC-US-CUS07-006-02 | Given the certificate is shown, when the customer reads the card, then it shows the name given at registration, the date issued and the issuer; the dealer is shown only if the owner confirms it. | TC-CUS07-006-J02 (proposed), TC-CUS07-006-E02 (proposed) | Proposed |
| AC-US-CUS07-006-03 | Given the certificate is shown, when the customer reads the card, then it shows a unique serial number and a QR code that opens the public check page. | TC-CUS07-006-J03 (proposed), TC-CUS07-006-E03 (proposed) | Proposed |
| AC-US-CUS07-006-04 | Given the certificate is shown, when the customer taps View full certificate, then CUS-17 opens. | TC-CUS07-006-J04 (proposed), TC-CUS07-006-E04 (proposed) | Proposed |
| AC-US-CUS07-006-05 | Given the certificate is shown, when the customer taps Share, then CUS-18 opens. | TC-CUS07-006-J05 (proposed), TC-CUS07-006-E05 (proposed) | Proposed |
| AC-US-CUS07-006-06 | Given a customer who passed the assessment, when the result was saved, then opening CUS-16 shows the one certificate issued for that customer. | TC-CUS07-006-J06 (proposed), TC-CUS07-006-E06 (proposed) | Proposed |
| AC-US-CUS07-006-07 | Given a customer who has not completed all three stages or has not passed, when they open CUS-16, then no certificate is shown and CUS-19 opens. | TC-CUS07-006-J07 (proposed), TC-CUS07-006-E07 (proposed) | Proposed |
| AC-US-CUS07-006-08 | Given the customer's language is Hindi, when CUS-16 opens, then the labels and the certificate wording show in Hindi. | TC-CUS07-006-J08 (proposed), TC-CUS07-006-E08 (proposed) | Proposed |
| AC-US-CUS07-006-09 | Given the customer's name is very long, when CUS-16 opens, then the full name is shown (wrapped, not cut) and the date, serial number and QR code stay fully visible. | TC-CUS07-006-J09 (proposed), TC-CUS07-006-E09 (proposed) | Proposed |
| AC-US-CUS07-006-10 | Given the customer taps Back to home, when the tap is made, then the home screen opens. | TC-CUS07-006-J10 (proposed), TC-CUS07-006-E10 (proposed) | Proposed |
| AC-US-CUS07-006-11 | Given a name that contains markup or script, when CUS-16 shows it, then it is shown as text and does not run. | TC-CUS07-006-S01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS07-006-N01 | negative or error | The certificate cannot be read: a retry message; nothing breaks. | Proposed |
| TC-CUS07-006-N02 | negative or error | No valid session: the customer is taken to sign in. | Proposed |
| TC-CUS07-006-N03 | negative or error | The customer's name holds markup or script: it is shown as plain text. | Proposed |
| TC-CUS07-006-W01 | workflow | Journey W8: the steps of the workflow that touch this story (W8 step s6) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CUS07-006-C01 | API-CRT-01 | Playwright | Proposed |

## US-CUS07-007 - Customer views the full certificate and downloads the PDF

Type FE | workflow W8 | screens CUS-17

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS07-007-01 | Given a customer who earned the certificate, when CUS-17 opens, then the full certificate is shown as a large card. | TC-CUS07-007-J01 (proposed), TC-CUS07-007-E01 (proposed) | Proposed |
| AC-US-CUS07-007-02 | Given CUS-17 is open, when the customer reads the note, then it says the serial number and QR code let anyone check the certificate. | TC-CUS07-007-J02 (proposed), TC-CUS07-007-E02 (proposed) | Proposed |
| AC-US-CUS07-007-03 | Given the PDF is ready, when the customer taps Download PDF, then a landscape A4 PDF in the customer's language is saved to the phone. | TC-CUS07-007-J03 (proposed), TC-CUS07-007-E03 (proposed) | Proposed |
| AC-US-CUS07-007-04 | Given CUS-17 is open, when the customer taps Share, then CUS-18 opens. | TC-CUS07-007-J04 (proposed), TC-CUS07-007-E04 (proposed) | Proposed |
| AC-US-CUS07-007-05 | Given the PDF is still being made, when the customer taps Download PDF, then "Preparing your PDF." is shown, the certificate stays valid and viewable, and the download works once the file is ready. | TC-CUS07-007-J05 (proposed), TC-CUS07-007-E05 (proposed) | Proposed |
| AC-US-CUS07-007-06 | Given the PDF cannot be made or saved, when the customer taps Download PDF, then "The PDF could not be downloaded." is shown with the button Try again, and the certificate is unchanged. | TC-CUS07-007-J06 (proposed), TC-CUS07-007-E06 (proposed) | Proposed |
| AC-US-CUS07-007-07 | Given the customer taps Back, when the tap is made, then CUS-16 opens. | TC-CUS07-007-J07 (proposed), TC-CUS07-007-E07 (proposed) | Proposed |
| AC-US-CUS07-007-08 | Given the Download PDF button is tapped twice, when the second request arrives, then no second certificate or second file is made. | TC-CUS07-007-S01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS07-007-N01 | negative or error | The button is tapped twice: one request is sent and the button stays off while it runs, so no second file is made. | Proposed |
| TC-CUS07-007-N02 | negative or error | The failure wording follows the shared error states (WF-23, open point P-5). | Proposed |
| TC-CUS07-007-N03 | negative or error | The address has expired when the download starts: the screen asks again for a new address. | Proposed |
| TC-CUS07-007-W01 | workflow | Journey W8: the steps of the workflow that touch this story (W8 step s6) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CUS07-007-C01 | API-CRT-01 | Playwright | Proposed |
| TC-CUS07-007-C02 | API-CRT-02 | Playwright | Proposed |

## US-CUS07-008 - Customer shares the certificate through the phone's share options

Type FE | workflow W8 | screens CUS-18

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS07-008-01 | Given a customer who earned the certificate, when CUS-18 opens, then a preview of what will be shared is shown (API-CRT-03 returns share text, picture and check link). | TC-CUS07-008-J01 (proposed), TC-CUS07-008-E01 (proposed) | Proposed |
| AC-US-CUS07-008-02 | Given CUS-18 is open, when the customer chooses a share option, then the phone's own share sheet opens with the share text, the picture and the public check link. | TC-CUS07-008-J02 (proposed), TC-CUS07-008-E02 (proposed) | Proposed |
| AC-US-CUS07-008-03 | Given the certificate is shown on screen, when the customer shows the QR code to another person, then scanning it opens the public check page (CUS-24). | TC-CUS07-008-J03 (proposed), TC-CUS07-008-E03 (proposed) | Proposed |
| AC-US-CUS07-008-04 | Given the shared link, when anyone opens it, then the public check page opens and shows whether the certificate is genuine (link Open the check page). | TC-CUS07-008-J04 (proposed), TC-CUS07-008-E04 (proposed) | Proposed |
| AC-US-CUS07-008-05 | Given the customer taps Close or Back, when the tap is made, then CUS-16 opens. | TC-CUS07-008-J05 (proposed), TC-CUS07-008-E05 (proposed) | Proposed |
| AC-US-CUS07-008-06 | Given the customer closes the phone's share sheet without choosing, when the sheet closes, then "Sharing cancelled." is shown and the customer can share again or close. | TC-CUS07-008-J06 (proposed), TC-CUS07-008-E06 (proposed) | Proposed |
| AC-US-CUS07-008-07 | Given the phone has no app to share with, when the customer taps a share option, then "No app to share with." is shown and a download of the PDF is offered instead. | TC-CUS07-008-J07 (proposed), TC-CUS07-008-E07 (proposed) | Proposed |
| AC-US-CUS07-008-08 | Given a share attempt fails for any other reason, when the failure is shown, then the customer is offered a download of the PDF instead. | TC-CUS07-008-J08 (proposed), TC-CUS07-008-E08 (proposed) | Proposed |
| AC-US-CUS07-008-09 | Given the customer's WhatsApp consent is not given or the tenant's channel is not connected, when CUS-18 opens, then no option to send through the tenant's WhatsApp channel is shown. Sending through that channel is later (FR-031.2) and needs consent (FR-015). | TC-CUS07-008-J09 (proposed), TC-CUS07-008-E09 (proposed) | Proposed |
| AC-US-CUS07-008-10 | Given the share call is sent twice with the same idempotency key, when the second arrives, then the same answer is returned and nothing new is created. | TC-CUS07-008-S01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS07-008-N01 | negative or error | The share data cannot be read: a retry message and the link only. | Proposed |
| TC-CUS07-008-N02 | negative or error | The share button is tapped twice quickly: one request, with the same Idempotency-Key. | Proposed |
| TC-CUS07-008-N03 | negative or error | The HF stand-in sheet lists WhatsApp as a phone app; this is the phone's own app, not the tenant's channel, which is later (story 012). | Proposed |
| TC-CUS07-008-W01 | workflow | Journey W8: the steps of the workflow that touch this story (W8 step s6) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CUS07-008-C01 | API-CRT-01 | Playwright | Proposed |
| TC-CUS07-008-C02 | API-CRT-02 | Playwright | Proposed |
| TC-CUS07-008-C03 | API-CRT-03 | Playwright | Proposed |

## US-CUS07-009 - Customer sees what is left to do before the certificate

Type FE | workflow W8 | screens CUS-19

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS07-009-01 | Given a customer who has not earned the certificate, when CUS-19 opens, then it says plainly "Certificate not earned yet" (API-CRT-01 returns the not-yet-earned state with what is missing). | TC-CUS07-009-J01 (proposed), TC-CUS07-009-E01 (proposed) | Proposed |
| AC-US-CUS07-009-02 | Given CUS-19 is open, when the customer reads the step list, then the stages Awareness, Education and Assessment are shown within the steps, each with its real state from the customer's progress (API-PRG-02 (US-CUS02-004)). | TC-CUS07-009-J02 (proposed), TC-CUS07-009-E02 (proposed) | Proposed |
| AC-US-CUS07-009-03 | Given CUS-19 is open, when the customer taps Go to the quiz, then the assessment introduction opens. | TC-CUS07-009-J03 (proposed), TC-CUS07-009-E03 (proposed) | Proposed |
| AC-US-CUS07-009-04 | Given the customer has not taken the assessment, when CUS-19 opens, then the Assessment step shows "Not taken yet" and the main button leads to the assessment introduction. | TC-CUS07-009-J04 (proposed), TC-CUS07-009-E04 (proposed) | Proposed |
| AC-US-CUS07-009-05 | Given the customer took the assessment and did not pass, when CUS-19 opens, then the Assessment step shows "Not passed yet" and the customer can start again, because retakes are unlimited (K-D21). | TC-CUS07-009-J05 (proposed), TC-CUS07-009-E05 (proposed) | Proposed |
| AC-US-CUS07-009-06 | Given the customer taps Back to home, when the tap is made, then the home screen opens. | TC-CUS07-009-J06 (proposed), TC-CUS07-009-E06 (proposed) | Proposed |
| AC-US-CUS07-009-07 | Given a customer who has not completed all three stages or has not passed, when they open the certificate, then no certificate is shown and this screen opens. | TC-CUS07-009-J07 (proposed), TC-CUS07-009-E07 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS07-009-N01 | negative or error | The progress cannot be read: a retry message. | Proposed |
| TC-CUS07-009-N02 | negative or error | The customer changes progress or result values in the request: the server ignores them; the screen shows the stored state only. | Proposed |
| TC-CUS07-009-N03 | negative or error | All steps done but the certificate is not yet issued: the screen shows a short wait message and reads the certificate again (TBD-CUS07-10). | Proposed |
| TC-CUS07-009-W01 | workflow | Journey W8: the steps of the workflow that touch this story (W8 step s4) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CUS07-009-C01 | API-CRT-01 | Playwright | Proposed |

## US-CUS07-010 - Anyone checks a certificate on the public page

Type FE | workflow W8 | screens CUS-24

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS07-010-01 | Given anyone who scans the QR code, when the page opens, then "Check a certificate" shows the serial number already filled in and checks it, without any sign-in. | TC-CUS07-010-J01 (proposed), TC-CUS07-010-E01 (proposed) | Proposed |
| AC-US-CUS07-010-02 | Given anyone who opens the page without a code, when they type a serial number and tap Check, then the same check is made and the result is shown on the same page. | TC-CUS07-010-J02 (proposed), TC-CUS07-010-E02 (proposed) | Proposed |
| AC-US-CUS07-010-03 | Given a serial number of an issued certificate with a correct signed code, when it is checked, then the card says "This certificate is genuine" and shows the tenant, the holder as first name and last initial, the issue date and the serial number. | TC-CUS07-010-J03 (proposed), TC-CUS07-010-E03 (proposed) | Proposed |
| AC-US-CUS07-010-04 | Given a serial number that does not exist, when it is checked, then the card says "Certificate not found". | TC-CUS07-010-J04 (proposed), TC-CUS07-010-E04 (proposed) | Proposed |
| AC-US-CUS07-010-05 | Given a certificate whose signed code was altered or forged, when it is checked, then the card is the same "Certificate not found" as for an unknown serial number. | TC-CUS07-010-J05 (proposed), TC-CUS07-010-E05 (proposed) | Proposed |
| AC-US-CUS07-010-06 | Given a result is shown, when anyone reads the page, then the customer's mobile number and the dealer are never shown. | TC-CUS07-010-J06 (proposed), TC-CUS07-010-E06 (proposed) | Proposed |
| AC-US-CUS07-010-07 | Given the language of the page is Hindi, when CUS-24 opens, then the labels and the result texts show in Hindi. | TC-CUS07-010-J07 (proposed), TC-CUS07-010-E07 (proposed) | Proposed |
| AC-US-CUS07-010-08 | Given the review aid Switch example exists in the mock-up, when the real page is built, then no such button is shown. | TC-CUS07-010-J08 (proposed), TC-CUS07-010-E08 (proposed) | Proposed |
| AC-US-CUS07-010-09 | Given a serial field that holds hostile strings, spaces, small letters or a very long text, when it is sent, then it is refused or treated as plain text, no query changes, and the page shows the same "Certificate not found" or a format message with nothing saved. | TC-CUS07-010-S01 (proposed) | Proposed |
| AC-US-CUS07-010-10 | Given a failure inside the check (database or signature service), when the request is handled, then the page does not say genuine; it shows the standard failure and no internal detail. | TC-CUS07-010-S02 (proposed) | Proposed |
| AC-US-CUS07-010-11 | Given the public page, when any response is read, then the security header set is present and the page is not allowed to be shown inside another site's frame. | TC-CUS07-010-S03 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS07-010-N01 | negative or error | More checks than the limit from one address: the standard too-many-requests message. | Proposed |
| TC-CUS07-010-N02 | negative or error | A failure in the check: the standard failure message; the page never says genuine. | Proposed |
| TC-CUS07-010-N03 | negative or error | A serial with spaces, small letters or hostile text: shown as plain text and answered like an unknown serial, or with a format message; nothing saved. | Proposed |
| TC-CUS07-010-N04 | negative or error | The serial typed is shown back inside the not-found message as plain text only. | Proposed |
| TC-CUS07-010-W01 | workflow | Journey W8: the steps of the workflow that touch this story (W8 step s6) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CUS07-010-C01 | API-PUB-01 | Playwright | Proposed |

## US-CUS07-011 - Background job makes the certificate PDF and the share image once

Type INT | workflow W8 | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS07-011-01 | Given the downloaded PDF, when it is opened, then it shows the certificate name, wording, logo and design from tenant settings, the customer's name, the completion date, the dealer, the serial number and the QR code. | TC-CUS07-011-P01 (proposed), TC-CUS07-011-E01 (proposed) | Proposed |
| AC-US-CUS07-011-02 | Given a certificate is issued, when the background job runs, then the PDF and the share image are made once; a repeat of the same message makes nothing new; if the job fails, the certificate record stays valid and the screen shows Preparing. | TC-CUS07-011-P02 (proposed), TC-CUS07-011-E02 (proposed) | Proposed |
| AC-US-CUS07-011-03 | Given a stored certificate file whose content was changed, when it is read, then the checksum fails and the file is refused. | TC-CUS07-011-S01 (proposed) | Proposed |
| AC-US-CUS07-011-04 | Given the tenant's logo or wording, when it is put on the PDF, then markup in it is printed as text and nothing runs. | TC-CUS07-011-S02 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS07-011-N01 | negative or error | Markup or script in the tenant's logo or wording: it is printed as text and nothing runs. | Proposed |
| TC-CUS07-011-N02 | negative or error | The job runs twice for the same certificate: one file only. | Proposed |
| TC-CUS07-011-N03 | negative or error | The file store is down: the job retries with growing waits; the certificate stays valid. | Proposed |
| TC-CUS07-011-N04 | negative or error | The PDF is ready within 30 seconds of the pass result (suggested, open point P-10). | Proposed |
| TC-CUS07-011-V01 | validation | certificate: issued and not yet rendered -> message dropped, no new file | Proposed |
| TC-CUS07-011-W01 | workflow | Journey W8: the steps of the workflow that touch this story (W8 step s5) | Proposed |

## US-CUS07-012 - Certificate goes out through the tenant's WhatsApp channel, only with consent (later phase)

Type INT | workflow W16 | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS07-012-01 | Given the later WhatsApp channel is built, when a message is sent, then it goes only through the tenant's connector (FR-052) and only for a customer who gave consent (FR-015); until then no message is sent by the platform. | TC-CUS07-012-P01 (proposed), TC-CUS07-012-E01 (proposed) | Proposed |
| AC-US-CUS07-012-02 | Given a later WhatsApp message fails, when the failure is known, then the customer is offered a download instead. | TC-CUS07-012-P02 (proposed), TC-CUS07-012-E02 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS07-012-N01 | negative or error | The connector is not set up or fails: retries, then dead-letter queue and an alarm; the download is offered. | Proposed |
| TC-CUS07-012-N02 | negative or error | The consent was withdrawn: nothing is sent. | Proposed |
| TC-CUS07-012-V01 | validation | consent: given and not withdrawn -> nothing is sent | Proposed |
| TC-CUS07-012-W01 | workflow | Journey W16: the steps of the workflow that touch this story (W16 steps s2, s3, s4) | Proposed |

