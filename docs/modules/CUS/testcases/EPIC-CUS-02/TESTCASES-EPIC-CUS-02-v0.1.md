# Test cases - EPIC-CUS-02 (v0.1)

Built by `build_cases.py` from `stories.json` and the tags `@tc` and `@ac` in the test files. Do not edit by hand: change the story or the test and run again.

## Summary

| Item | Count |
|---|---|
| Stories | 11 |
| Acceptance criteria | 85 |
| Criteria with an automated test case | 0 |
| Criteria without one (gap) | 85 |
| Automated test cases found for these stories | 0 |
| Proposed cases (no test yet) | 219 |

Letters (v1.1): per criterion J Jest or Vitest, P pytest, E Playwright (same IDs as the story test plan), S security, C contract; extra cases V validation, N negative or error, W workflow journey, K keyboard.

## US-CUS02-001 - Platform tells the screen who is signed in and the idle times

Type BE | workflow W5 | screens CUS-21

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS02-001-01 | Given the tenant has set an idle time and a notice time, when the session is read (API-AUTH-06), then the kiosk uses those values; given the tenant has set none, then it uses 90 seconds and 20 seconds. | TC-CUS02-001-J01 (proposed), TC-CUS02-001-P01 (proposed) | Proposed |
| AC-US-CUS02-001-02 | Given a customer on a phone, when the tenant has set no different time, then the same idle time and notice time as on the kiosk apply; given the tenant has set a different time for phones, then that time applies on phones only. | TC-CUS02-001-J02 (proposed), TC-CUS02-001-P02 (proposed) | Proposed |
| AC-US-CUS02-001-03 | Given the tenant changes the idle time or notice time, when a customer's next session is read (API-AUTH-06), then the new values are returned. | TC-CUS02-001-J03 (proposed), TC-CUS02-001-P03 (proposed) | Proposed |
| AC-US-CUS02-001-04 | Given the idle time and notice time, when code needs them, then they are read from typed central configuration per tenant and not from a number written in the code or sent by the browser. | TC-CUS02-001-S01 (proposed) | Proposed |
| AC-US-CUS02-001-05 | Given the session is read without a valid session, when the request is made, then it is refused with the standard error and a security-log entry is written. | TC-CUS02-001-S02 (proposed) | Proposed |
| AC-US-CUS02-001-06 | Given the session answer, when it is returned, then it carries the name but no mobile number, and it is marked as not to be stored by browsers or proxies. | TC-CUS02-001-S03 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS02-001-N01 | negative or error | No valid session: the standard 401 with a security-log entry. | Proposed |
| TC-CUS02-001-N02 | negative or error | The tenant changed the times a minute ago: the next read returns the new values. | Proposed |
| TC-CUS02-001-N03 | negative or error | A phone with no phone-specific time gets the kiosk values (same default on both, open point P-2). | Proposed |
| TC-CUS02-001-N04 | negative or error | The session has just ended on another device: 404 and the screen goes to the session-ended screen. | Proposed |
| TC-CUS02-001-V01 | validation | token: valid, access audience -> refuse with the standard 401 | Proposed |
| TC-CUS02-001-W01 | workflow | Journey W5: the steps of the workflow that touch this story (W5 step s9) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CUS02-001-C06 | API-AUTH-06 | pytest | Proposed |

## US-CUS02-002 - Platform ends the session and saves progress first

Type BE | workflow W5 | screens CUS-20, CUS-21

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS02-002-01 | Given the customer confirmed Exit session, when the end call arrives, then the session is ended on the server in the same way as the idle time-out and the access and refresh values stop working; the screen has already saved the progress (AC-CUS-02-X-06). | TC-CUS02-002-J01 (proposed), TC-CUS02-002-P01 (proposed) | Proposed |
| AC-US-CUS02-002-02 | Given the customer tapped Exit session in the notice, when the end call arrives, then the session ends at once on the server. | TC-CUS02-002-J02 (proposed), TC-CUS02-002-P02 (proposed) | Proposed |
| AC-US-CUS02-002-03 | Given the counter reached zero with no answer, when the end call arrives, then the session ends on the server in the same way. | TC-CUS02-002-J03 (proposed), TC-CUS02-002-P03 (proposed) | Proposed |
| AC-US-CUS02-002-04 | Given the server could not be reached when the counter reached zero, when the connection works again, then the end call is made again and succeeds once; a repeat has no second effect. | TC-CUS02-002-J04 (proposed), TC-CUS02-002-P04 (proposed) | Proposed |
| AC-US-CUS02-002-05 | Given a customer exits from the menu, from the notice or by the counter, when the session closes, then the end of the session is only accepted after the screen has saved the progress; nothing saved is removed by the end. | TC-CUS02-002-J05 (proposed), TC-CUS02-002-P05 (proposed) | Proposed |
| AC-US-CUS02-002-06 | Given a customer who ends the session from the menu, when the same access token or refresh value is used afterwards, then the server refuses it with the standard error and an audit entry for the session end exists. | TC-CUS02-002-S01 (proposed) | Proposed |
| AC-US-CUS02-002-07 | Given Exit session is sent twice (double tap or retry with the same idempotency key), when the second request arrives, then it has no second effect and the customer still sees the session-ended result. | TC-CUS02-002-S02 (proposed) | Proposed |
| AC-US-CUS02-002-08 | Given a session that has ended on one device, when the revoked token is used from another device, then it is refused; signing in again issues a new session value. | TC-CUS02-002-S03 (proposed) | Proposed |
| AC-US-CUS02-002-09 | Given the end of a session is logged, when the log of the test run is scanned, then no mobile number or name appears in clear text. | TC-CUS02-002-S04 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS02-002-N01 | negative or error | A second call (double tap, retry, or a tap together with the counter) with the same key or after the end: no second effect, the answer is still a success so that the screen can show session ended. | Proposed |
| TC-CUS02-002-N02 | negative or error | The connection is lost: the screen retries the call until it works; meanwhile no personal detail is on the screen (US-CUS02-009). | Proposed |
| TC-CUS02-002-N03 | negative or error | The token used after the end is refused with the standard error (the same as an expired one). | Proposed |
| TC-CUS02-002-V01 | validation | Idempotency-Key: present, 16 to 64 characters -> 422 VALIDATION_FAILED | Proposed |
| TC-CUS02-002-W01 | workflow | Journey W5: the steps of the workflow that touch this story (W5 step s9) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CUS02-002-C05 | API-AUTH-05 | pytest | Proposed |

## US-CUS02-003 - Platform ends a quiet session on its own and renews the token

Type BE | workflow W5 | screens CUS-21

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS02-003-01 | Given the session-cleanup job runs every 15 minutes, when it finds a session beyond the idle limit, then it ends it in the same way as the idle timeout. | TC-CUS02-003-J01 (proposed), TC-CUS02-003-P01 (proposed) | Proposed |
| AC-US-CUS02-003-02 | Given a session that has been idle longer than the limit, when any request arrives with its token (even if the kiosk timer did not run), then the server refuses it with the standard error; the limit does not depend on the browser timer. | TC-CUS02-003-S01 (proposed) | Proposed |
| AC-US-CUS02-003-03 | Given a session that ends by idle time-out, when it ends, then it is revoked, removed from the customer's active sessions and an audit entry with who, what, when and result is written. | TC-CUS02-003-S02 (proposed) | Proposed |
| AC-US-CUS02-003-04 | Given the session service fails when the idle check is made, when the request is handled, then it is refused with the standard error and never allowed. | TC-CUS02-003-S03 (proposed) | Proposed |
| AC-US-CUS02-003-05 | Given a signed-in customer on a kiosk, when 90 seconds pass without touch or voice, then the server side of the notice holds: the session is still valid for the notice time and is ended when that time has passed (the notice itself is shown by US-CUS02-008). | TC-CUS02-003-J02 (proposed), TC-CUS02-003-P02 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS02-003-N01 | negative or error | The session service fails during the check: the request is refused with the standard error and never allowed. | Proposed |
| TC-CUS02-003-N02 | negative or error | The cleanup job runs while the customer taps I am still here: the later activity wins if it arrives first. | Proposed |
| TC-CUS02-003-N03 | negative or error | The browser was closed: the session ends at the limit with no notice shown. | Proposed |
| TC-CUS02-003-N04 | negative or error | An open video or an open quiz question counts as use for the browser timer only (open point P-10); the server idle limit counts requests. | Proposed |
| TC-CUS02-003-V01 | validation | refresh value: valid, not used, before the idle limit -> 401 and, if used twice, end the whole session | Proposed |
| TC-CUS02-003-W01 | workflow | Journey W5: the steps of the workflow that touch this story (W5 step s9) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CUS02-003-C04 | API-AUTH-04 | pytest | Proposed |

## US-CUS02-004 - Platform returns my progress, scores and rewards on any device

Type BE | workflow W6 | screens CUS-20, CUS-22

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS02-004-01 | Given a customer's progress, scores and rewards, when they are stored, then each is held against the Customer ID inside the tenant and is not readable by another tenant. | TC-CUS02-004-J01 (proposed), TC-CUS02-004-P01 (proposed) | Proposed |
| AC-US-CUS02-004-02 | Given the customer signs in on a second device, when My progress is asked for, then the same progress, scores and rewards as on the first device are returned. | TC-CUS02-004-J02 (proposed), TC-CUS02-004-P02 (proposed) | Proposed |
| AC-US-CUS02-004-03 | Given the customer ended the session on a kiosk, when the same customer signs in on a phone, then the progress saved before the exit is returned and the next step is named. | TC-CUS02-004-J03 (proposed), TC-CUS02-004-P03 (proposed) | Proposed |
| AC-US-CUS02-004-04 | Given a request to read or save progress without a valid session, when it is made, then it is refused with the standard error and a security-log entry is written. | TC-CUS02-004-S01 (proposed) | Proposed |
| AC-US-CUS02-004-05 | Given a progress request with a customer identifier of another customer, when it is sent, then the other customer's record is neither returned nor changed. | TC-CUS02-004-S02 (proposed) | Proposed |
| AC-US-CUS02-004-06 | Given a customer who changes the customer or tenant identifier in a progress or session request, when the request is sent, then only the signed-in customer's own record is returned or changed. | TC-CUS02-004-S03 (proposed) | Proposed |
| AC-US-CUS02-004-07 | Given progress is read, when the data is stored and returned, then it is encrypted at rest and the read response marks it as not to be stored by browsers. | TC-CUS02-004-S04 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS02-004-N01 | negative or error | A request that names another customer or tenant: the other record is neither returned nor changed (the name is ignored). | Proposed |
| TC-CUS02-004-N02 | negative or error | No valid session: the standard 401 and a security-log entry. | Proposed |
| TC-CUS02-004-N03 | negative or error | Progress older than the retention period has been removed: a fresh start is returned. | Proposed |
| TC-CUS02-004-N04 | negative or error | Two devices are in use: the answer shows the later saved result (US-CUS02-005). | Proposed |
| TC-CUS02-004-V01 | validation | session: valid -> 401 | Proposed |
| TC-CUS02-004-W01 | workflow | Journey W6: the steps of the workflow that touch this story (W6 step s5) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CUS02-004-C02 | API-PRG-02 | pytest | Proposed |

## US-CUS02-005 - Platform saves progress after every step

Type BE | workflow W6 | screens CUS-23

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS02-005-01 | Given the customer is signed in, when each step is completed (tip seen, skipped or done, answer saved), then the platform stores it at once (API-PRG-04) so that closing the screen loses nothing. | TC-CUS02-005-J01 (proposed), TC-CUS02-005-P01 (proposed) | Proposed |
| AC-US-CUS02-005-02 | Given two screens use the same Customer ID at the same time, when both save, then the later saved result is kept, and a lesson already done is not set back (open point P-7). | TC-CUS02-005-J02 (proposed), TC-CUS02-005-P02 (proposed) | Proposed |
| AC-US-CUS02-005-03 | Given answers made offline are sent when the connection returns, when the platform receives them, then each is saved once and progress is the same on every device. | TC-CUS02-005-J03 (proposed), TC-CUS02-005-P03 (proposed) | Proposed |
| AC-US-CUS02-005-04 | Given a save failed earlier, when it is sent again with the same key, then the step is saved once and no step is lost. | TC-CUS02-005-J04 (proposed), TC-CUS02-005-P04 (proposed) | Proposed |
| AC-US-CUS02-005-05 | Given a request to read or save progress without a valid session, when it is made, then it is refused with the standard error and a security-log entry is written. | TC-CUS02-005-S01 (proposed) | Proposed |
| AC-US-CUS02-005-06 | Given a progress request with a customer identifier of another customer, when it is sent, then the other customer's record is neither returned nor changed. | TC-CUS02-005-S02 (proposed) | Proposed |
| AC-US-CUS02-005-07 | Given a progress save with a wrong type, length or value (for example a state other than seen, skipped or done), when it is sent, then it is refused naming the field and nothing is saved. | TC-CUS02-005-S03 (proposed) | Proposed |
| AC-US-CUS02-005-08 | Given a progress save sent twice, when the second arrives with the same idempotency key, then it has no second effect. | TC-CUS02-005-S04 (proposed) | Proposed |
| AC-US-CUS02-005-09 | Given progress is saved by the customer, when the data is stored, then it is encrypted at rest and a read response marks it as not to be stored by browsers. | TC-CUS02-005-S05 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS02-005-N01 | negative or error | A state other than seen, skipped or done, or a wrong type or length: 422 naming the field, nothing saved. | Proposed |
| TC-CUS02-005-N02 | negative or error | The same key sent twice: no second effect. | Proposed |
| TC-CUS02-005-N03 | negative or error | A lesson of another tenant: 404. | Proposed |
| TC-CUS02-005-N04 | negative or error | Two screens save at the same time: the later saved result is kept. | Proposed |
| TC-CUS02-005-N05 | negative or error | A save fails part-way: nothing is half saved. | Proposed |
| TC-CUS02-005-V01 | validation | state: seen, skipped or done -> 422 naming the field | Proposed |
| TC-CUS02-005-V02 | validation | tipIndex: integer 0 or more -> 422 naming the field | Proposed |
| TC-CUS02-005-V03 | validation | lessonId: a lesson of the tenant -> 404 | Proposed |
| TC-CUS02-005-W01 | workflow | Journey W6: the steps of the workflow that touch this story (W6 step s4) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CUS02-005-C04 | API-PRG-04 | pytest | Proposed |

## US-CUS02-006 - Platform removes progress after the tenant's retention period

Type BE | workflow W6 | screens CUS-22

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS02-006-01 | Given progress older than the tenant's retention period, when the retention job runs, then that progress is removed and a customer signing in sees a fresh start. | TC-CUS02-006-J01 (proposed), TC-CUS02-006-P01 (proposed) | Proposed |
| AC-US-CUS02-006-02 | Given the tenant's retention rule, when it is set or changed, then it controls how long progress is kept for that tenant only. | TC-CUS02-006-J02 (proposed), TC-CUS02-006-P02 (proposed) | Proposed |
| AC-US-CUS02-006-03 | Given retention removal of progress, when it runs, then an audit entry with what, when and result is written. | TC-CUS02-006-S01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS02-006-N01 | negative or error | The tenant has set no period (open point P-6, question Q-009 has no answer): the job removes nothing. | Proposed |
| TC-CUS02-006-N02 | negative or error | The job fails part-way: the removal is made again and no row is half removed. | Proposed |
| TC-CUS02-006-N03 | negative or error | A tenant that changes the period affects only its own rows. | Proposed |
| TC-CUS02-006-V01 | validation | retention period: set for the tenant -> remove nothing | Proposed |
| TC-CUS02-006-W01 | workflow | Journey W6: the steps of the workflow that touch this story (none) | Proposed |

## US-CUS02-007 - Customer opens the menu and chooses language, progress, certificate or exit

Type FE | workflow W5 | screens CUS-20

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS02-007-01 | Given a signed-in customer, when they open the menu, then it lists Language, My progress, My certificate and Exit session, in that order. | TC-CUS02-007-J01 (proposed), TC-CUS02-007-E01 (proposed) | Proposed |
| AC-US-CUS02-007-02 | Given the menu is open, when the customer switches Language between English and Hindi, then the whole app changes language at once and the choice is saved to the profile (API-AUTH-10 (US-CUS01-006)). | TC-CUS02-007-J02 (proposed), TC-CUS02-007-E02 (proposed) | Proposed |
| AC-US-CUS02-007-03 | Given the menu is open, when the customer taps My progress, then the home screen with the three stages Awareness, Education and Assessment opens showing how far the customer is (API-PRG-02). | TC-CUS02-007-J03 (proposed), TC-CUS02-007-E03 (proposed) | Proposed |
| AC-US-CUS02-007-04 | Given the customer has not yet earned a certificate, when they tap My certificate, then the screen that says what is left to do opens. | TC-CUS02-007-J04 (proposed), TC-CUS02-007-E04 (proposed) | Proposed |
| AC-US-CUS02-007-05 | Given the customer taps Exit session, when the screen asks "Exit session?" with Stay here and Exit session, then nothing ends until the customer confirms; Stay here returns to the menu with the session unchanged. | TC-CUS02-007-J05 (proposed), TC-CUS02-007-E05 (proposed) | Proposed |
| AC-US-CUS02-007-06 | Given the customer confirms Exit session, when the confirmation is accepted, then progress is saved, the session ends on the server in the same way as the idle timeout (API-AUTH-05) and the Session ended screen opens. | TC-CUS02-007-J06 (proposed), TC-CUS02-007-E06 (proposed) | Proposed |
| AC-US-CUS02-007-07 | Given the customer's language is Hindi, when the menu opens, then every label, the confirmation text and the Language switch show in Hindi. | TC-CUS02-007-J07 (proposed), TC-CUS02-007-E07 (proposed) | Proposed |
| AC-US-CUS02-007-08 | Given the customer has earned the certificate, when they tap My certificate, then the certificate screen opens (API-CRT-01 (US-CUS07-002)). | TC-CUS02-007-J08 (proposed), TC-CUS02-007-E08 (proposed) | Proposed |
| AC-US-CUS02-007-09 | Given the customer signs in on a second device, when they open the menu and My progress, then they see the same progress, scores and rewards as on the first device. | TC-CUS02-007-J09 (proposed), TC-CUS02-007-E09 (proposed) | Proposed |
| AC-US-CUS02-007-10 | Given the customer ended the session from the menu, when the browser Back button or a stale screen asks for data, then the server's refusal is handled by showing the session-ended screen and no earlier detail. | TC-CUS02-007-S01 (proposed) | Proposed |
| AC-US-CUS02-007-11 | Given the customer double taps Exit session, when the second tap arrives, then only one end call is sent and the customer sees the session-ended result. | TC-CUS02-007-S02 (proposed) | Proposed |
| AC-US-CUS02-007-12 | Given the menu shows the customer's name, when it is displayed, then the mobile number is not shown at all and the name is shown as text. | TC-CUS02-007-S03 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS02-007-N01 | negative or error | A double tap on Exit session ends the session once. | Proposed |
| TC-CUS02-007-N02 | negative or error | The progress or certificate call fails: the row shows the system message of CUS-23 and the other rows still work. | Proposed |
| TC-CUS02-007-N03 | negative or error | A customer with no progress yet opens My progress or My certificate: the screen says what is left to do, not an empty page. | Proposed |
| TC-CUS02-007-N04 | negative or error | Consent withdrawal and profile editing are not in the menu (open point P-5); the contract API-AUTH-07 (US-CUS01-002) is not used here (TBD-CUS02-05). | Proposed |
| TC-CUS02-007-N05 | negative or error | The name in the assistant line is a personal detail on a shared kiosk; it is cleared with the screen when the session ends. | Proposed |
| TC-CUS02-007-W01 | workflow | Journey W5: the steps of the workflow that touch this story (W5 step s9) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CUS02-007-C05 | API-AUTH-05 | Playwright | Proposed |
| TC-CUS02-007-C02 | API-PRG-02 | Playwright | Proposed |

## US-CUS02-008 - Customer is asked "Are you still there?" before the session ends

Type FE | workflow W5 | screens CUS-21

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS02-008-01 | Given a signed-in customer on a kiosk, when 90 seconds pass without touch or voice, then the Are you still there? notice appears over a dimmed copy of the current screen. | TC-CUS02-008-J01 (proposed), TC-CUS02-008-E01 (proposed) | Proposed |
| AC-US-CUS02-008-02 | Given the notice is showing, when it appears, then it offers the choices I'm still here and Exit session and a counter that counts down from 20 seconds. | TC-CUS02-008-J02 (proposed), TC-CUS02-008-E02 (proposed) | Proposed |
| AC-US-CUS02-008-03 | Given the notice is showing, when the customer taps I'm still here, then the notice closes, the quiet-time count restarts and the customer is on the same screen they were on. | TC-CUS02-008-J03 (proposed), TC-CUS02-008-E03 (proposed) | Proposed |
| AC-US-CUS02-008-04 | Given the notice is showing, when the customer taps Exit session, then the session ends at once, progress is saved first and the Session ended screen opens. | TC-CUS02-008-J04 (proposed), TC-CUS02-008-E04 (proposed) | Proposed |
| AC-US-CUS02-008-05 | Given the notice is showing, when the counter reaches zero with no answer, then the customer is signed out, progress is saved first, personal details are cleared from the screen and from the device and the Session ended screen opens. | TC-CUS02-008-J05 (proposed), TC-CUS02-008-E05 (proposed) | Proposed |
| AC-US-CUS02-008-06 | Given the notice is showing, when 5 seconds or fewer remain, then the counter is shown in red. | TC-CUS02-008-J06 (proposed), TC-CUS02-008-E06 (proposed) | Proposed |
| AC-US-CUS02-008-07 | Given the tenant has set an idle time and a notice time, when the session is read (API-AUTH-06), then the kiosk uses those values; given the tenant has set none, then it uses 90 seconds and 20 seconds. | TC-CUS02-008-J07 (proposed), TC-CUS02-008-E07 (proposed) | Proposed |
| AC-US-CUS02-008-08 | Given a customer on a phone, when the tenant has set no different time, then the same idle time and notice time as on the kiosk apply; given the tenant has set a different time for phones, then that time applies on phones only. | TC-CUS02-008-J08 (proposed), TC-CUS02-008-E08 (proposed) | Proposed |
| AC-US-CUS02-008-09 | Given the customer's language is Hindi, when the notice appears, then the heading, the choices and the counter text show in Hindi. | TC-CUS02-008-J09 (proposed), TC-CUS02-008-E09 (proposed) | Proposed |
| AC-US-CUS02-008-10 | Given the connection is lost while the notice is showing, when the counter reaches zero, then personal details are cleared from the screen and the Session ended screen opens, and the server ending of the session is retried until it succeeds. | TC-CUS02-008-J10 (proposed), TC-CUS02-008-E10 (proposed) | Proposed |
| AC-US-CUS02-008-11 | Given a customer exits from the menu, from the notice or by the counter, when the session closes, then progress is saved before the session ends. | TC-CUS02-008-J11 (proposed), TC-CUS02-008-E11 (proposed) | Proposed |
| AC-US-CUS02-008-12 | Given the server has ended the session although the timer did not run, when the kiosk's next call is refused, then the screen shows no personal details and opens Session ended. | TC-CUS02-008-S01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS02-008-N01 | negative or error | The customer taps I am still here with one second left: the notice closes and the session goes on. | Proposed |
| TC-CUS02-008-N02 | negative or error | The connection is lost while the notice shows or at zero: personal details are cleared, Session ended opens and the end call is retried until it works. | Proposed |
| TC-CUS02-008-N03 | negative or error | Tap and counter arrive together: the session ends once. | Proposed |
| TC-CUS02-008-N04 | negative or error | The HF note says "After 90 seconds without a touch" but the requirement counts touch and voice: both count (FR-012.1). | Proposed |
| TC-CUS02-008-N05 | negative or error | Video playback and an open quiz question count as use (open point P-10). | Proposed |
| TC-CUS02-008-N06 | negative or error | The Ask button is hidden while the notice shows (open point P-9); the notice is read out to screen readers at 10 and 5 seconds (open point P-11). | Proposed |
| TC-CUS02-008-N07 | negative or error | A phone uses the same default times unless the tenant sets others (AC-CUS-21-08). | Proposed |
| TC-CUS02-008-W01 | workflow | Journey W5: the steps of the workflow that touch this story (W5 step s9) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CUS02-008-C06 | API-AUTH-06 | Playwright | Proposed |
| TC-CUS02-008-C05 | API-AUTH-05 | Playwright | Proposed |

## US-CUS02-009 - Customer sees that the session has ended and nothing is left on the screen

Type FE | workflow W5 | screens CUS-22

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS02-009-01 | Given a session has ended by exit or by idle time-out, when the Session ended screen opens, then it says "Your session has ended", that the progress is saved and that the details are no longer shown on this screen. | TC-CUS02-009-J01 (proposed), TC-CUS02-009-E01 (proposed) | Proposed |
| AC-US-CUS02-009-02 | Given the Session ended screen is showing, when the customer taps Start again, then the welcome screen opens and no name, number or result of the earlier customer is shown anywhere. | TC-CUS02-009-J02 (proposed), TC-CUS02-009-E02 (proposed) | Proposed |
| AC-US-CUS02-009-03 | Given the session has ended, when the customer presses the browser Back button, then no earlier signed-in screen or personal detail is shown and the customer is taken to the welcome or session-ended screen. | TC-CUS02-009-J03 (proposed), TC-CUS02-009-E03 (proposed) | Proposed |
| AC-US-CUS02-009-04 | Given a kiosk, when the Session ended screen has been shown for the return wait, then the app returns to the welcome screen by itself; the screen shows a note that it will do so. | TC-CUS02-009-J04 (proposed), TC-CUS02-009-E04 (proposed) | Proposed |
| AC-US-CUS02-009-05 | Given a phone, when the Session ended screen is shown, then it does not return by itself, shows a line that the customer can come back any time, and waits for Start again. | TC-CUS02-009-J05 (proposed), TC-CUS02-009-E05 (proposed) | Proposed |
| AC-US-CUS02-009-06 | Given the customer ended the session on a kiosk, when the same customer signs in on a phone with their Customer ID and a code, then the progress saved before the exit is shown and the next step is offered. | TC-CUS02-009-J06 (proposed), TC-CUS02-009-E06 (proposed) | Proposed |
| AC-US-CUS02-009-07 | Given a session that has ended, when the screen is shown, then personal details (name, mobile number, scores) are removed from the screen, from browser storage and from the cache, and the page is marked as not to be stored. | TC-CUS02-009-S01 (proposed) | Proposed |
| AC-US-CUS02-009-08 | Given the Session ended screen, when the log of the test run is scanned, then no mobile number or name appears in clear text. | TC-CUS02-009-S02 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS02-009-N01 | negative or error | The end call could not be sent: the screen is cleared and shown anyway and the end is retried. | Proposed |
| TC-CUS02-009-N02 | negative or error | The page is marked as not to be stored, so reopening it from the cache shows nothing personal. | Proposed |
| TC-CUS02-009-N03 | negative or error | Open point P-3: the HF page says "Thank you, Amit." with the name; the requirement says personal details are cleared, so the story shows the message with no name. | Proposed |
| TC-CUS02-009-N04 | negative or error | Open point P-4: the 10 second kiosk wait is not in the FRD; it is read as a tenant setting with default 10 seconds (TBD-CUS02-07). | Proposed |
| TC-CUS02-009-N05 | negative or error | Open point P-8: unsent offline answers on exit are kept without name or number (US-CUS02-011). | Proposed |
| TC-CUS02-009-W01 | workflow | Journey W5: the steps of the workflow that touch this story (W5 step s9) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CUS02-009-C05 | API-AUTH-05 | Playwright | Proposed |

## US-CUS02-010 - Customer sees a clear message for every error, offline, empty and slow situation

Type FE | workflow W5 | screens CUS-23

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS02-010-01 | Given the review page, when it opens, then it shows one card for each situation: offline, something went wrong on our side, nothing here yet, this is taking longer than usual, we could not send the code, and microphone or camera is blocked. | TC-CUS02-010-J01 (proposed), TC-CUS02-010-E01 (proposed) | Proposed |
| AC-US-CUS02-010-02 | Given the customer is offline, when a card shows, then it says answers are kept and will be sent when the connection returns and offers Try again. | TC-CUS02-010-J02 (proposed), TC-CUS02-010-E02 (proposed) | Proposed |
| AC-US-CUS02-010-03 | Given the connection is slow, when a card shows, then it says the app is still trying, shows a progress bar and offers Keep waiting. | TC-CUS02-010-J03 (proposed), TC-CUS02-010-E03 (proposed) | Proposed |
| AC-US-CUS02-010-04 | Given the customer has no results yet, when the empty card shows, then it says what to finish first and offers Go to the lessons, which opens the home screen. | TC-CUS02-010-J04 (proposed), TC-CUS02-010-E04 (proposed) | Proposed |
| AC-US-CUS02-010-05 | Given the text message with the code could not be sent, when the card shows, then it tells the customer to check the number and offers Check my number, which returns to the number entry screen. | TC-CUS02-010-J05 (proposed), TC-CUS02-010-E05 (proposed) | Proposed |
| AC-US-CUS02-010-06 | Given the microphone or camera is blocked, when the card shows, then it tells the customer to allow it in the phone settings and offers Type instead. | TC-CUS02-010-J06 (proposed), TC-CUS02-010-E06 (proposed) | Proposed |
| AC-US-CUS02-010-07 | Given a server error, when the card shows, then it says this is not the customer's fault, offers Try again and does not show any technical detail. | TC-CUS02-010-J07 (proposed), TC-CUS02-010-E07 (proposed) | Proposed |
| AC-US-CUS02-010-08 | Given a real screen meets one of these situations, when it happens, then only the one matching card is shown on that screen, in the customer's language. | TC-CUS02-010-J08 (proposed), TC-CUS02-010-E08 (proposed) | Proposed |
| AC-US-CUS02-010-09 | Given any failure answered by the server, when the card shows, then the message contains no stack, query, path or library name, and the server body is the standard failure body. | TC-CUS02-010-S01 (proposed) | Proposed |
| AC-US-CUS02-010-10 | Given the code could not be sent, when the card shows, then the wording is the same whether or not the number is registered and does not say if an account exists. | TC-CUS02-010-S02 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS02-010-N01 | negative or error | Several situations at once: the most specific card is shown, not all. | Proposed |
| TC-CUS02-010-N02 | negative or error | The slow card appears after 5 seconds without a reply (open point P-12); the number is a suggestion. | Proposed |
| TC-CUS02-010-N03 | negative or error | The wording is sample wording until the tenant sends its own (K-D6); the Hindi wording is not drawn in the mock-up and is TBD-CUS02-08. | Proposed |
| TC-CUS02-010-N04 | negative or error | A server body with a stack, a query, a path or a library name is never shown; only the standard message is. | Proposed |
| TC-CUS02-010-W01 | workflow | Journey W5: the steps of the workflow that touch this story (none) | Proposed |

## US-CUS02-011 - Customer's answers are kept when offline and sent when the connection returns

Type FE | workflow W6 | screens CUS-23

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS02-011-01 | Given the customer is offline, when a step is finished, then the answer is kept on the device and the card says that answers are kept and will be sent when the customer is back online, with Try again. | TC-CUS02-011-J01 (proposed), TC-CUS02-011-E01 (proposed) | Proposed |
| AC-US-CUS02-011-02 | Given answers were made offline, when the connection returns, then they are sent to the platform and progress is the same on every device. | TC-CUS02-011-J02 (proposed), TC-CUS02-011-E02 (proposed) | Proposed |
| AC-US-CUS02-011-03 | Given progress saving fails after a step, when the connection is available again, then the step is saved without the customer repeating it and no step is lost. | TC-CUS02-011-J03 (proposed), TC-CUS02-011-E03 (proposed) | Proposed |
| AC-US-CUS02-011-04 | Given answers are kept while offline, when the session ends, then no personal detail stays in the device store after sign-out other than what the exit rule in open point P-8 allows. | TC-CUS02-011-S01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS02-011-N01 | negative or error | The same answer is sent twice: the platform saves it once. | Proposed |
| TC-CUS02-011-N02 | negative or error | The customer signs in on another device before the queue is sent: the later saved result wins (US-CUS02-005). | Proposed |
| TC-CUS02-011-N03 | negative or error | A queued answer is refused by the platform (for example a lesson no longer exists): it is dropped with a short message and the rest is sent. | Proposed |
| TC-CUS02-011-N04 | negative or error | Open point P-8 is a suggestion; until the customer decides, the queue is kept for the Customer ID only and removed once it has been sent. | Proposed |
| TC-CUS02-011-W01 | workflow | Journey W6: the steps of the workflow that touch this story (W6 step s4) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CUS02-011-C04 | API-PRG-04 | Playwright | Proposed |

