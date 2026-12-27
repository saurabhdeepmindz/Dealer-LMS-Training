# Test cases - EPIC-CUS-01 (v0.1)

Built by `build_cases.py` from `stories.json` and the tags `@tc` and `@ac` in the test files. Do not edit by hand: change the story or the test and run again.

## Summary

| Item | Count |
|---|---|
| Stories | 11 |
| Acceptance criteria | 105 |
| Criteria with an automated test case | 0 |
| Criteria without one (gap) | 105 |
| Automated test cases found for these stories | 0 |
| Proposed cases (no test yet) | 255 |

Letters (v1.1): per criterion J Jest or Vitest, P pytest, E Playwright (same IDs as the story test plan), S security, C contract; extra cases V validation, N negative or error, W workflow journey, K keyboard.

## US-CUS01-001 - Platform opens the welcome entry from a dealer QR code

Type BE | workflow W5 | screens CUS-01

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS01-001-01 | Given a valid QR link, when API-AUTH-09 is called, then it returns the tenant logo, programme name, assistant name and label, the languages and the dealer name. | TC-CUS01-001-J01 (proposed), TC-CUS01-001-P01 (proposed) | Proposed |
| AC-US-CUS01-001-02 | Given a kiosk call with a QR code of an active dealer, when the entry is resolved, then the dealer name is returned and the kiosk is registered against that dealer. | TC-CUS01-001-J02 (proposed), TC-CUS01-001-P02 (proposed) | Proposed |
| AC-US-CUS01-001-03 | Given a token that is missing, altered or of a deactivated dealer, when the entry is called, then the answer is 404 or the state DEALER_INACTIVE and no registration can start. | TC-CUS01-001-J03 (proposed), TC-CUS01-001-P03 (proposed) | Proposed |
| AC-US-CUS01-001-04 | Given the entry is requested without any session, when API-AUTH-09 is called, then it is served because it is on the written public-route list, and no other customer route opens without a valid token. | TC-CUS01-001-S01 (proposed) | Proposed |
| AC-US-CUS01-001-05 | Given a dealer token that was changed by hand, when the entry is requested, then no tenant or dealer data is returned and the answer is the standard error. | TC-CUS01-001-S02 (proposed) | Proposed |
| AC-US-CUS01-001-06 | Given a dealer token or language value with script text or line breaks, when the entry is requested, then it is treated as plain text and nothing runs or is added to a header. | TC-CUS01-001-S03 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS01-001-N01 | negative or error | A token that is missing, altered or of an unknown dealer gives the standard 404 with no tenant or dealer data. | Proposed |
| TC-CUS01-001-N02 | negative or error | A token or language with script text or line breaks is refused or treated as plain text and never reaches a header or a log line as it came. | Proposed |
| TC-CUS01-001-N03 | negative or error | A repeat call from the same kiosk registers it once only. | Proposed |
| TC-CUS01-001-V01 | validation | dealerToken: required, signed, plain characters only -> 422 VALIDATION_FAILED with the field | Proposed |
| TC-CUS01-001-V02 | validation | language: en or hi -> 422 VALIDATION_FAILED with the field | Proposed |
| TC-CUS01-001-W01 | workflow | Journey W5: the steps of the workflow that touch this story (W5 step s1) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CUS01-001-C09 | API-AUTH-09 | pytest | Proposed |

## US-CUS01-002 - Platform serves the consent notice and keeps the withdrawal of a choice

Type BE | workflow W5 | screens CUS-03

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS01-002-01 | Given the consent screen opens, when API-AUTH-08 is called, then it returns the short summary, the three choices, the never-kept note and the full text link in the customer's language. | TC-CUS01-002-J01 (proposed), TC-CUS01-002-P01 (proposed) | Proposed |
| AC-US-CUS01-002-02 | Given the choices, when the notice is returned, then the learning record is marked needed and cannot be switched off. | TC-CUS01-002-J02 (proposed), TC-CUS01-002-P02 (proposed) | Proposed |
| AC-US-CUS01-002-03 | Given the notice, when it is returned, then it says nothing is kept about children, no Aadhaar number and no face or voice recordings. | TC-CUS01-002-J03 (proposed), TC-CUS01-002-P03 (proposed) | Proposed |
| AC-US-CUS01-002-04 | Given a customer who ticked messages, when they withdraw that choice (API-AUTH-07), then no message is sent to them afterwards; when they withdraw improving the lessons, their answers are no longer used for it. | TC-CUS01-002-J04 (proposed), TC-CUS01-002-P04 (proposed) | Proposed |
| AC-US-CUS01-002-05 | Given the consent record is stored, when it is read, then it shows the choice per item, the notice version and language shown, and the time it was made. | TC-CUS01-002-J05 (proposed), TC-CUS01-002-P05 (proposed) | Proposed |
| AC-US-CUS01-002-06 | Given the consent text is requested before any sign-in, when API-AUTH-08 is called, then it is served because it is on the public-route list; a withdrawal (API-AUTH-07) without a valid session is refused. | TC-CUS01-002-S01 (proposed) | Proposed |
| AC-US-CUS01-002-07 | Given a withdrawal sent for another customer's record, when it is called, then it is refused and no record changes. | TC-CUS01-002-S02 (proposed) | Proposed |
| AC-US-CUS01-002-08 | Given a consent choice or its withdrawal, when it is made, then an audit entry records who, what, when and result and the entry cannot be changed afterwards. | TC-CUS01-002-S03 (proposed) | Proposed |
| AC-US-CUS01-002-09 | Given consent records, when a response or log line is produced, then the consent record is masked or left out unless the owner of the record asks for it. | TC-CUS01-002-S04 (proposed) | Proposed |
| AC-US-CUS01-002-10 | Given the withdrawal is sent twice, when the second call arrives, then it has no second effect and no error is shown to the customer. | TC-CUS01-002-S05 (proposed) | Proposed |
| AC-US-CUS01-002-11 | Given consent text from the tenant that contains markup or script, when it is returned, then it is plain text. | TC-CUS01-002-S06 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS01-002-N01 | negative or error | The notice text of the tenant is returned as plain text; markup or script in it is shown as text. | Proposed |
| TC-CUS01-002-N02 | negative or error | A withdrawal sent for another customer's record is refused and nothing changes. | Proposed |
| TC-CUS01-002-N03 | negative or error | A withdrawal without a valid session is refused. | Proposed |
| TC-CUS01-002-N04 | negative or error | The learning record cannot be withdrawn: it is needed for the programme. | Proposed |
| TC-CUS01-002-V01 | validation | language: en or hi -> 422 VALIDATION_FAILED with the field | Proposed |
| TC-CUS01-002-V02 | validation | messages, improveLessons: boolean -> 422 VALIDATION_FAILED with the field | Proposed |
| TC-CUS01-002-W01 | workflow | Journey W5: the steps of the workflow that touch this story (W5 step s2) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CUS01-002-C08 | API-AUTH-08 | pytest | Proposed |
| TC-CUS01-002-C07 | API-AUTH-07 | pytest | Proposed |

## US-CUS01-003 - Platform registers a customer with name, number and consent

Type BE | workflow W5 | screens CUS-02, CUS-03

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS01-003-01 | Given no name, when API-AUTH-01 is called, then it answers 422 VALIDATION_FAILED naming the name field and nothing is saved. | TC-CUS01-003-J01 (proposed), TC-CUS01-003-P01 (proposed) | Proposed |
| AC-US-CUS01-003-02 | Given a number that is not ten digits (a leading +91 is allowed), when it is called, then it answers 422 naming the mobile field and nothing is saved. | TC-CUS01-003-J02 (proposed), TC-CUS01-003-P02 (proposed) | Proposed |
| AC-US-CUS01-003-03 | Given the learning record choice is not true, when it is called, then the call is refused and nothing is saved. | TC-CUS01-003-J03 (proposed), TC-CUS01-003-P03 (proposed) | Proposed |
| AC-US-CUS01-003-04 | Given valid fields, when it is called, then the consent choices are recorded with the registration and a registrationId is returned before any code is sent. | TC-CUS01-003-J04 (proposed), TC-CUS01-003-P04 (proposed) | Proposed |
| AC-US-CUS01-003-05 | Given a signed dealer token, when the registration is stored, then the customer is linked to that dealer and the body cannot name another dealer. | TC-CUS01-003-J05 (proposed), TC-CUS01-003-P05 (proposed) | Proposed |
| AC-US-CUS01-003-06 | Given the mobile number is already registered, when it is called, then the answer is `alreadyRegistered: true` and no second Customer ID or registration is made. | TC-CUS01-003-J06 (proposed), TC-CUS01-003-P06 (proposed) | Proposed |
| AC-US-CUS01-003-07 | Given the optional choices, when the customer sends them ticked or unticked, then both are stored as sent and the customer may continue with either or both unticked. | TC-CUS01-003-J07 (proposed), TC-CUS01-003-P07 (proposed) | Proposed |
| AC-US-CUS01-003-08 | Given the registration is completed, when the data is read, then it holds no field for a child, an Aadhaar or other identity document number, or a face or voice recording. | TC-CUS01-003-J08 (proposed), TC-CUS01-003-P08 (proposed) | Proposed |
| AC-US-CUS01-003-09 | Given a name or number with hostile strings, when it is called, then the value is refused or treated as plain text, nothing is stored as code and no query changes. | TC-CUS01-003-S01 (proposed) | Proposed |
| AC-US-CUS01-003-10 | Given a registration stored, when the data store is read, then name and mobile number are encrypted with a keyed hash for lookup, and they do not appear in logs or error bodies. | TC-CUS01-003-S02 (proposed) | Proposed |
| AC-US-CUS01-003-11 | Given the register call is sent twice (double tap, retry), when the second arrives, then no second registration is made. | TC-CUS01-003-S03 (proposed) | Proposed |
| AC-US-CUS01-003-12 | Given valid fields, when it is sent without the signed dealer token or with a token of another tenant, then it is refused and the refusal is written to the security log. | TC-CUS01-003-S04 (proposed) | Proposed |
| AC-US-CUS01-003-13 | Given a registration, when it is made, then an audit entry records who (masked number), what (registration, consent choices), when and result. | TC-CUS01-003-S05 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS01-003-N01 | negative or error | A repeat with the same Idempotency-Key returns the first answer with no second registration. | Proposed |
| TC-CUS01-003-N02 | negative or error | A token of another tenant, or none, is refused and written to the security log. | Proposed |
| TC-CUS01-003-N03 | negative or error | Hostile strings in the name or number are refused or stored as plain text; no query changes. | Proposed |
| TC-CUS01-003-N04 | negative or error | If the second step of the Send code tap (API-AUTH-02) fails, the registration stays and the customer can try again with the same registrationId (open point P-7). | Proposed |
| TC-CUS01-003-V01 | validation | name: 2 to 80 characters -> 422 with the field | Proposed |
| TC-CUS01-003-V02 | validation | mobile: 10 digits, optional +91 -> 422 with the field | Proposed |
| TC-CUS01-003-V03 | validation | consent.learningRecord: must be true -> 422 with the field | Proposed |
| TC-CUS01-003-V04 | validation | dealerToken: signed, of this tenant -> 403, security log | Proposed |
| TC-CUS01-003-W01 | workflow | Journey W5: the steps of the workflow that touch this story (W5 steps s2, s6) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CUS01-003-C01 | API-AUTH-01 | pytest | Proposed |

## US-CUS01-004 - Platform sends a one-time code to a registered number

Type BE | workflow W5 | screens CUS-02, CUS-04

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS01-004-01 | Given the mobile number is already registered, when a code is requested for sign-in, then a code is sent and the sign-in path continues. | TC-CUS01-004-J01 (proposed), TC-CUS01-004-P01 (proposed) | Proposed |
| AC-US-CUS01-004-02 | Given the hand-off to the text message provider fails, when API-AUTH-02 answers, then it returns a clear error and keeps the registration so the customer can try again. | TC-CUS01-004-J02 (proposed), TC-CUS01-004-P02 (proposed) | Proposed |
| AC-US-CUS01-004-03 | Given a code was sent less than 30 seconds ago, when another is requested, then it is refused with the wait left; after that time a new code is sent and the old one stops working. | TC-CUS01-004-J03 (proposed), TC-CUS01-004-P03 (proposed) | Proposed |
| AC-US-CUS01-004-04 | Given 5 code requests in an hour for one number, when a sixth is made, then it is refused with a wait message. | TC-CUS01-004-J04 (proposed), TC-CUS01-004-P04 (proposed) | Proposed |
| AC-US-CUS01-004-05 | Given a number of any state, when a code is requested, then the answer to a third party does not reveal more than the screen's own states and repeated requests are limited. | TC-CUS01-004-S01 (proposed) | Proposed |
| AC-US-CUS01-004-06 | Given a one-time code, when it is stored, then only a keyed hash is in the data store; it is made from the secure random source and is never in a response, a log line or an error body. | TC-CUS01-004-S02 (proposed) | Proposed |
| AC-US-CUS01-004-07 | Given repeated code requests over the limit, when another arrives, then it is limited with the standard error and the answer does not say whether the number has an account. | TC-CUS01-004-S03 (proposed) | Proposed |
| AC-US-CUS01-004-08 | Given the code numbers (life, tries, wait, requests per hour), when code needs them, then they are read from typed central configuration and not written in the code. | TC-CUS01-004-S04 (proposed) | Proposed |
| AC-US-CUS01-004-09 | Given the sign-in flow, when the design is reviewed, then a short threat note exists with abuse cases (code guessing, number harvesting, text message pumping) and the controls that answer them. | TC-CUS01-004-S05 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS01-004-N01 | negative or error | A request less than 30 seconds after the last one is refused with the wait left. | Proposed |
| TC-CUS01-004-N02 | negative or error | A sixth request in one hour for a number is refused with a wait message. | Proposed |
| TC-CUS01-004-N03 | negative or error | A registered number gets a code for sign-in, with the same answer as a new number. | Proposed |
| TC-CUS01-004-N04 | negative or error | A double tap with the same Idempotency-Key sends one text message only. | Proposed |
| TC-CUS01-004-N05 | negative or error | If no text message connector is set up for the tenant the request is refused with a clear error and an alarm is raised (US-CUS01-011). | Proposed |
| TC-CUS01-004-N06 | negative or error | If the hand-off fails the answer is a clear message and the registration stays so the customer can try again. | Proposed |
| TC-CUS01-004-V01 | validation | registrationId: known, not used up -> 409 CONFLICT | Proposed |
| TC-CUS01-004-V02 | validation | Idempotency-Key: 16 to 64 characters -> 422 with the field | Proposed |
| TC-CUS01-004-W01 | workflow | Journey W5: the steps of the workflow that touch this story (W5 steps s3, s8) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CUS01-004-C02 | API-AUTH-02 | pytest | Proposed |

## US-CUS01-005 - Platform checks the code and starts the customer session

Type BE | workflow W5 | screens CUS-04

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS01-005-01 | Given a correct code within its life, when API-AUTH-03 is called, then the session starts and the customer data is returned. | TC-CUS01-005-J01 (proposed), TC-CUS01-005-P01 (proposed) | Proposed |
| AC-US-CUS01-005-02 | Given a first successful verify for this number, when the session starts, then the platform generates the Customer ID and keeps it; the customer is not asked for any ID. | TC-CUS01-005-J02 (proposed), TC-CUS01-005-P02 (proposed) | Proposed |
| AC-US-CUS01-005-03 | Given a returning customer, when they verify a new code for the same mobile number on another device or on the kiosk, then they get the same Customer ID and progress. | TC-CUS01-005-J03 (proposed), TC-CUS01-005-P03 (proposed) | Proposed |
| AC-US-CUS01-005-04 | Given a wrong code, when it is verified, then the answer is CODE_WRONG with the tries left and the count goes down. | TC-CUS01-005-J04 (proposed), TC-CUS01-005-P04 (proposed) | Proposed |
| AC-US-CUS01-005-05 | Given the code was used once, when the same code is sent again, then it is refused as a wrong code. | TC-CUS01-005-J05 (proposed), TC-CUS01-005-P05 (proposed) | Proposed |
| AC-US-CUS01-005-06 | Given a code older than 5 minutes, when it is verified, then the answer is CODE_EXPIRED and the code is refused. | TC-CUS01-005-J06 (proposed), TC-CUS01-005-P06 (proposed) | Proposed |
| AC-US-CUS01-005-07 | Given 5 wrong tries for one code, when another is tried, then the answer is CODE_LOCKED with `lockedUntil` and nothing is checked. | TC-CUS01-005-J07 (proposed), TC-CUS01-005-P07 (proposed) | Proposed |
| AC-US-CUS01-005-08 | Given the customer is signed in on the kiosk or the phone, when the session is used, then it follows the idle and longest-session rule set by the tenant (90 seconds with a 20-second notice; 8 hours). | TC-CUS01-005-J08 (proposed), TC-CUS01-005-P08 (proposed) | Proposed |
| AC-US-CUS01-005-09 | Given the pilot start, when customers sign in, then no daily Customer ID file from the tenant is needed. | TC-CUS01-005-J09 (proposed), TC-CUS01-005-P09 (proposed) | Proposed |
| AC-US-CUS01-005-10 | Given a code that is wrong, expired, used or locked, when the customer is told, then the text does not reveal the correct code or the account state beyond the screen's own states. | TC-CUS01-005-S01 (proposed) | Proposed |
| AC-US-CUS01-005-11 | Given a successful verify, when the cookies are set, then the access and refresh values are http-only, secure and not sent on cross-site requests, and a new session value is issued; an old session value no longer works. | TC-CUS01-005-S02 (proposed) | Proposed |
| AC-US-CUS01-005-12 | Given two verify calls with the same code arrive at the same moment, when both are handled, then only one succeeds and one session is issued. | TC-CUS01-005-S03 (proposed) | Proposed |
| AC-US-CUS01-005-13 | Given the customer session ends (idle, longest time, exit), when it ends, then it is revoked, removed from the list of active sessions and an audit entry is written. | TC-CUS01-005-S04 (proposed) | Proposed |
| AC-US-CUS01-005-14 | Given the verify response, when it is returned, then it tells browsers and proxies not to store it. | TC-CUS01-005-S05 (proposed) | Proposed |
| AC-US-CUS01-005-15 | Given a code that is not six digits, when it is sent, then the server refuses it naming the field and nothing is checked. | TC-CUS01-005-S06 (proposed) | Proposed |
| AC-US-CUS01-005-16 | Given any sign-in success, failure or lock-out, when it happens, then an audit entry with who (masked number), what, when and result is written; repeated failures past the threshold raise an alert. | TC-CUS01-005-S07 (proposed) | Proposed |
| AC-US-CUS01-005-17 | Given the permission or token check fails inside the server, when a request is handled, then it is refused, never allowed. | TC-CUS01-005-S08 (proposed) | Proposed |
| AC-US-CUS01-005-18 | Given a staff access token, when it is sent to a customer route, then it is refused because the customer and staff tokens have different audiences. | TC-CUS01-005-S09 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS01-005-N01 | negative or error | A wrong code counts a try and returns the tries left; a used code is answered as wrong. | Proposed |
| TC-CUS01-005-N02 | negative or error | A code older than 5 minutes answers CODE_EXPIRED and offers a new code. | Proposed |
| TC-CUS01-005-N03 | negative or error | 5 wrong tries lock the code for 15 minutes with `lockedUntil` (open point P-1). | Proposed |
| TC-CUS01-005-N04 | negative or error | A permission or token check that fails inside the server refuses the request, never allows it. | Proposed |
| TC-CUS01-005-N05 | negative or error | A staff access token sent to a customer route is refused: customer and staff tokens have different audiences. | Proposed |
| TC-CUS01-005-N06 | negative or error | A new session value is issued on sign-in; an old one no longer works. | Proposed |
| TC-CUS01-005-V01 | validation | code: exactly 6 digits -> 422 VALIDATION_FAILED with the field | Proposed |
| TC-CUS01-005-V02 | validation | registrationId: known -> 409 CONFLICT | Proposed |
| TC-CUS01-005-W01 | workflow | Journey W5: the steps of the workflow that touch this story (W5 steps s5, s6, s7, s9) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CUS01-005-C03 | API-AUTH-03 | pytest | Proposed |

## US-CUS01-006 - Platform saves the customer's language

Type BE | workflow W5 | screens CUS-01

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS01-006-01 | Given a signed-in customer, when the language is changed, then API-AUTH-10 saves it to the profile and the next sign-in returns it. | TC-CUS01-006-J01 (proposed), TC-CUS01-006-P01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS01-006-N01 | negative or error | A repeat of the same value has no second effect. | Proposed |
| TC-CUS01-006-N02 | negative or error | Without a session the call is refused. | Proposed |
| TC-CUS01-006-V01 | validation | language: en or hi -> 422 VALIDATION_FAILED with the field | Proposed |
| TC-CUS01-006-W01 | workflow | Journey W5: the steps of the workflow that touch this story (W5 step s7) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CUS01-006-C10 | API-AUTH-10 | pytest | Proposed |

## US-CUS01-007 - Customer sees the welcome screen and chooses how to start

Type FE | workflow W5 | screens CUS-01

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS01-007-01 | Given a valid QR link, when the welcome screen opens, then it shows the tenant logo, the programme name, the assistant greeting with its name and the label set by the tenant, the English / Hindi switch and the Get started button. | TC-CUS01-007-J01 (proposed), TC-CUS01-007-E01 (proposed) | Proposed |
| AC-US-CUS01-007-02 | Given the welcome screen, when the customer taps Get started, then the registration screen (CUS-02) opens. | TC-CUS01-007-J02 (proposed), TC-CUS01-007-E02 (proposed) | Proposed |
| AC-US-CUS01-007-03 | Given the welcome screen, when a returning customer taps I already registered, then the code screen (CUS-04) opens for sign-in with the same mobile number. | TC-CUS01-007-J03 (proposed), TC-CUS01-007-E03 (proposed) | Proposed |
| AC-US-CUS01-007-04 | Given the welcome screen in English, when the customer taps Hindi, then all text changes to Hindi at once, the choice is kept for the next screens and saved to the profile after sign-in. | TC-CUS01-007-J04 (proposed), TC-CUS01-007-E04 (proposed) | Proposed |
| AC-US-CUS01-007-05 | Given a QR code of a dealer, when the welcome screen opens on the kiosk, then the dealer name from the QR code is shown. | TC-CUS01-007-J05 (proposed), TC-CUS01-007-E05 (proposed) | Proposed |
| AC-US-CUS01-007-06 | Given a QR link that is missing, altered or of a deactivated dealer, when the welcome screen opens, then Get started is not offered and the customer sees a message to ask the dealer for a new code. | TC-CUS01-007-J06 (proposed), TC-CUS01-007-E06 (proposed) | Proposed |
| AC-US-CUS01-007-07 | Given a dealer token or language value with script text, when the welcome screen shows them, then they are shown as plain text and nothing runs. | TC-CUS01-007-S01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS01-007-N01 | negative or error | Missing, altered or deactivated-dealer link: Get started is not offered; the screen says to ask the dealer for a new code. | Proposed |
| TC-CUS01-007-N02 | negative or error | The entry call fails or is slow: the logo and name areas show a retry and nothing breaks. | Proposed |
| TC-CUS01-007-N03 | negative or error | A returning customer has no registration held on this device: the code screen first asks for the mobile number (open point, TBD-CUS01-03). | Proposed |
| TC-CUS01-007-W01 | workflow | Journey W5: the steps of the workflow that touch this story (W5 step s1) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CUS01-007-C09 | API-AUTH-09 | Playwright | Proposed |
| TC-CUS01-007-C10 | API-AUTH-10 | Playwright | Proposed |

## US-CUS01-008 - Customer registers with name, number and agreement

Type FE | workflow W5 | screens CUS-02

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS01-008-01 | Given the registration screen, when it opens, then it shows the dealer line as read-only text, the Name field, the Mobile number field with +91, the agreement box with Read what you agree to, and the Send code button. | TC-CUS01-008-J01 (proposed), TC-CUS01-008-E01 (proposed) | Proposed |
| AC-US-CUS01-008-02 | Given no name is entered, when the customer taps Send code, then the Name field shows Please enter your name. and no code is sent. | TC-CUS01-008-J02 (proposed), TC-CUS01-008-E02 (proposed) | Proposed |
| AC-US-CUS01-008-03 | Given a number that is not ten digits (a leading +91 is allowed), when the customer taps Send code, then the Mobile number field shows Enter a 10-digit mobile number. and no code is sent. | TC-CUS01-008-J03 (proposed), TC-CUS01-008-E03 (proposed) | Proposed |
| AC-US-CUS01-008-04 | Given the box is not ticked, when the customer taps Send code, then the screen shows Please agree to continue. and no code is sent. | TC-CUS01-008-J04 (proposed), TC-CUS01-008-E04 (proposed) | Proposed |
| AC-US-CUS01-008-05 | Given valid fields and the box ticked, when the customer taps Send code, then the consent choices are recorded (API-AUTH-01), the code is requested (API-AUTH-02) and the code screen (CUS-04) opens. | TC-CUS01-008-J05 (proposed), TC-CUS01-008-E05 (proposed) | Proposed |
| AC-US-CUS01-008-06 | Given the customer taps Read what you agree to, when the consent screen opens and the customer returns with Back to registration, then name, number and chosen consent items are still filled in. | TC-CUS01-008-J06 (proposed), TC-CUS01-008-E06 (proposed) | Proposed |
| AC-US-CUS01-008-07 | Given the customer arrived through a dealer's QR code, when registering, then the dealer cannot be changed on this screen. | TC-CUS01-008-J07 (proposed), TC-CUS01-008-E07 (proposed) | Proposed |
| AC-US-CUS01-008-08 | Given the number is already registered, when the customer taps Send code, then the screen shows 'This mobile number is already registered. Sign in with a code instead. Your progress is saved.', the button reads Send me a code to sign in, Use another number is shown and no second Customer ID is created. | TC-CUS01-008-J08 (proposed), TC-CUS01-008-E08 (proposed) | Proposed |
| AC-US-CUS01-008-09 | Given the number is already registered, when the customer taps Send me a code to sign in, then a code is sent and the code screen opens for sign-in. | TC-CUS01-008-J09 (proposed), TC-CUS01-008-E09 (proposed) | Proposed |
| AC-US-CUS01-008-10 | Given the text message could not be sent, when the screen answers, then it shows We could not send the text message. with Try again and Change the number, keeps the fields filled in, and nothing is lost. | TC-CUS01-008-J10 (proposed), TC-CUS01-008-E10 (proposed) | Proposed |
| AC-US-CUS01-008-11 | Given the registration screen is opened in Hindi, when the customer reads it, then labels, hints and error messages are in Hindi. | TC-CUS01-008-J11 (proposed), TC-CUS01-008-E11 (proposed) | Proposed |
| AC-US-CUS01-008-12 | Given the kiosk touch screen and a 390 pixel wide phone, when the customer registers, then every field and button is usable on both. | TC-CUS01-008-J12 (proposed), TC-CUS01-008-E12 (proposed) | Proposed |
| AC-US-CUS01-008-13 | Given a name or number with hostile strings, when it is shown back or sent, then it is plain text and nothing runs. | TC-CUS01-008-S01 (proposed) | Proposed |
| AC-US-CUS01-008-14 | Given a double tap on Send code, when the second tap comes, then no second registration or second text message is made. | TC-CUS01-008-S02 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS01-008-N01 | negative or error | Already registered: the heading stays and the screen shows This mobile number is already registered. Sign in with a code instead. Your progress is saved., the button reads Send me a code to sign in and Use another number is offered; the first sends API-AUTH-02 and opens the code screen. | Proposed |
| TC-CUS01-008-N02 | negative or error | Text message not sent: the screen shows We could not send the text message. Check the number and your signal. You can try again, or ask the salesperson at the dealer for help. with Try again and Change the number; the fields stay filled in. | Proposed |
| TC-CUS01-008-N03 | negative or error | Double tap on Send code sends one registration and one code only. | Proposed |
| TC-CUS01-008-N04 | negative or error | If the second call fails after the first worked, Try again repeats the second call only (open point P-7). | Proposed |
| TC-CUS01-008-W01 | workflow | Journey W5: the steps of the workflow that touch this story (W5 steps s2, s3) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CUS01-008-C01 | API-AUTH-01 | Playwright | Proposed |
| TC-CUS01-008-C02 | API-AUTH-02 | Playwright | Proposed |

## US-CUS01-009 - Customer reads what the programme keeps and chooses

Type FE | workflow W5 | screens CUS-03

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS01-009-01 | Given the consent screen opens, when it is shown, then it displays a short summary, the three choices, the note of what is never kept, the Read the full text link and the Back to registration button, in the customer's language. | TC-CUS01-009-J01 (proposed), TC-CUS01-009-E01 (proposed) | Proposed |
| AC-US-CUS01-009-02 | Given the learning record choice, when the customer looks at it, then it is ticked, marked as needed for the programme and cannot be unticked. | TC-CUS01-009-J02 (proposed), TC-CUS01-009-E02 (proposed) | Proposed |
| AC-US-CUS01-009-03 | Given the Messages and Improve the lessons choices, when the customer ticks or unticks them, then the choice is kept and returned to registration; the customer may continue with either or both unticked. | TC-CUS01-009-J03 (proposed), TC-CUS01-009-E03 (proposed) | Proposed |
| AC-US-CUS01-009-04 | Given the note on the screen, when the customer reads it, then it says nothing is kept about children, no Aadhaar number and no face or voice recordings. | TC-CUS01-009-J04 (proposed), TC-CUS01-009-E04 (proposed) | Proposed |
| AC-US-CUS01-009-05 | Given the note on changing choices later, when the customer reads it, then it says a choice can be withdrawn and the matching use stops; the place to do it is the menu (proposed). | TC-CUS01-009-J05 (proposed), TC-CUS01-009-E05 (proposed) | Proposed |
| AC-US-CUS01-009-06 | Given the customer taps Back to registration or the back arrow, when the registration screen opens, then the choices are saved and the agreement box is available to tick. | TC-CUS01-009-J06 (proposed), TC-CUS01-009-E06 (proposed) | Proposed |
| AC-US-CUS01-009-07 | Given the language is Hindi, when the consent screen opens, then summary, choices, note and the full text link are in Hindi. | TC-CUS01-009-J07 (proposed), TC-CUS01-009-E07 (proposed) | Proposed |
| AC-US-CUS01-009-08 | Given the full text cannot be loaded, when the customer taps Read the full text, then a message says it could not be loaded, offers Try again, and the short summary and choices stay usable. | TC-CUS01-009-J08 (proposed), TC-CUS01-009-E08 (proposed) | Proposed |
| AC-US-CUS01-009-09 | Given consent text that contains markup or script, when it is shown, then it is shown as plain text. | TC-CUS01-009-S01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS01-009-N01 | negative or error | The full text does not load: the screen shows The full text did not load. Check your signal and try again. The short version above still applies. with Try again; summary and choices stay usable. | Proposed |
| TC-CUS01-009-N02 | negative or error | The customer may continue with either or both optional choices unticked. | Proposed |
| TC-CUS01-009-N03 | negative or error | The sample-content note stays until the tenant supplies the wording. | Proposed |
| TC-CUS01-009-W01 | workflow | Journey W5: the steps of the workflow that touch this story (W5 step s2) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CUS01-009-C08 | API-AUTH-08 | Playwright | Proposed |

## US-CUS01-010 - Customer enters the code and signs in

Type FE | workflow W5 | screens CUS-04

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS01-010-01 | Given the code screen opens after Send code, when it is shown, then it displays six single-digit boxes, a Resend code link with a countdown, Verify, and Change number. | TC-CUS01-010-J01 (proposed), TC-CUS01-010-E01 (proposed) | Proposed |
| AC-US-CUS01-010-02 | Given the customer types digits, when each digit is typed, then the focus moves to the next box, and a pasted six-digit code fills all six boxes. | TC-CUS01-010-J02 (proposed), TC-CUS01-010-E02 (proposed) | Proposed |
| AC-US-CUS01-010-03 | Given a correct code within its life, when the customer taps Verify, then the session starts and the home screen opens. | TC-CUS01-010-J03 (proposed), TC-CUS01-010-E03 (proposed) | Proposed |
| AC-US-CUS01-010-04 | Given a wrong code, when the customer taps Verify, then a message says That code is not right. Please try again., the boxes are cleared and the tries left count goes down. | TC-CUS01-010-J04 (proposed), TC-CUS01-010-E04 (proposed) | Proposed |
| AC-US-CUS01-010-05 | Given Resend code, when less than 30 seconds have passed, then it shows the countdown and cannot be tapped; when the time has passed it can be tapped and a new code is sent. | TC-CUS01-010-J05 (proposed), TC-CUS01-010-E05 (proposed) | Proposed |
| AC-US-CUS01-010-06 | Given 5 code requests in an hour for one number, when a sixth is made, then the screen shows a wait message. | TC-CUS01-010-J06 (proposed), TC-CUS01-010-E06 (proposed) | Proposed |
| AC-US-CUS01-010-07 | Given a code older than 5 minutes, when the customer taps Verify, then the screen shows This code has expired. and offers Send a new code. | TC-CUS01-010-J07 (proposed), TC-CUS01-010-E07 (proposed) | Proposed |
| AC-US-CUS01-010-08 | Given 5 wrong tries, when another is tried, then the screen shows Too many wrong codes. with a countdown, the boxes and Verify are disabled and Back to start is offered. | TC-CUS01-010-J08 (proposed), TC-CUS01-010-E08 (proposed) | Proposed |
| AC-US-CUS01-010-09 | Given the customer taps Change number, when the registration screen opens, then the name is kept and the number can be edited and a new code is sent to the new number. | TC-CUS01-010-J09 (proposed), TC-CUS01-010-E09 (proposed) | Proposed |
| AC-US-CUS01-010-10 | Given a code that is wrong, expired, used or locked, when the customer is told, then the text does not reveal the correct code or the account state beyond the screen's own states. | TC-CUS01-010-S01 (proposed) | Proposed |
| AC-US-CUS01-010-11 | Given anything but digits is typed or pasted, when the code is sent, then only six digits are sent and a server refusal names the field. | TC-CUS01-010-S02 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS01-010-N01 | negative or error | Wrong code: the screen shows That code is not right. Please try again., clears the boxes and counts down the tries left. | Proposed |
| TC-CUS01-010-N02 | negative or error | Expired code: This code has expired. A code works for 5 minutes. Ask for a new one and type it here. with Send a new code. | Proposed |
| TC-CUS01-010-N03 | negative or error | Too many wrong codes: Too many wrong codes. After 5 wrong tries we pause for 15 minutes ... Try again in a countdown, the boxes and Verify are disabled and Back to start is offered. | Proposed |
| TC-CUS01-010-N04 | negative or error | Too many code requests: a wait message; the HF page says 3 new codes today, the contract says 5 an hour: the owner decides (open point P-4). | Proposed |
| TC-CUS01-010-W01 | workflow | Journey W5: the steps of the workflow that touch this story (W5 steps s4, s7, s8) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CUS01-010-C02 | API-AUTH-02 | Playwright | Proposed |
| TC-CUS01-010-C03 | API-AUTH-03 | Playwright | Proposed |

## US-CUS01-011 - Text message provider delivers the one-time code

Type INT | workflow W5 | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS01-011-01 | Given the text message provider fails, when the send job fails three times, then the job goes to the dead-letter queue and an alarm is raised for the one-time code send failures. | TC-CUS01-011-P01 (proposed), TC-CUS01-011-E01 (proposed) | Proposed |
| AC-US-CUS01-011-02 | Given the tenant has chosen another text message connector, when a code is requested, then it is sent through that connector with no change to the screens. | TC-CUS01-011-P02 (proposed), TC-CUS01-011-E02 (proposed) | Proposed |
| AC-US-CUS01-011-03 | Given the tenant has not provided a text message connector, when a code is requested, then the request is refused with a clear error and an alarm is raised for the tenant set-up. | TC-CUS01-011-P03 (proposed), TC-CUS01-011-E03 (proposed) | Proposed |
| AC-US-CUS01-011-04 | Given the text message provider is called, when it is slow or fails, then the call times out, is retried within the stated limit and the failure does not expose provider details to the customer. | TC-CUS01-011-S01 (proposed) | Proposed |
| AC-US-CUS01-011-05 | Given the connector settings and keys, when they are read, then they are held in the secret service and never appear in the repository, logs or responses. | TC-CUS01-011-S02 (proposed) | Proposed |
| AC-US-CUS01-011-06 | Given the send job, when a step fails after the code record was written, then the writes are undone or the job is retried so that no code exists that was never sent. | TC-CUS01-011-S03 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS01-011-N01 | negative or error | The tenant has not set up a connector: the code request is refused with a clear error and an alarm is raised for the tenant set-up. | Proposed |
| TC-CUS01-011-N02 | negative or error | The provider is slow: the call times out and nothing about the provider is shown to the customer. | Proposed |
| TC-CUS01-011-N03 | negative or error | The tenant switches to another connector: codes go through it with no change to any screen. | Proposed |
| TC-CUS01-011-N04 | negative or error | A step fails after the code record was written: the writes are undone or the job is retried so that no code exists that was never sent. | Proposed |
| TC-CUS01-011-V01 | validation | connector settings: present for the tenant -> refuse the request, raise an alarm | Proposed |
| TC-CUS01-011-W01 | workflow | Journey W5: the steps of the workflow that touch this story (W5 step s3) | Proposed |

