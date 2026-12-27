# Test cases - EPIC-CUS-04 (v0.1)

Built by `build_cases.py` from `stories.json` and the tags `@tc` and `@ac` in the test files. Do not edit by hand: change the story or the test and run again.

## Summary

| Item | Count |
|---|---|
| Stories | 16 |
| Acceptance criteria | 134 |
| Criteria with an automated test case | 0 |
| Criteria without one (gap) | 134 |
| Automated test cases found for these stories | 0 |
| Proposed cases (no test yet) | 338 |

Letters (v1.1): per criterion J Jest or Vitest, P pytest, E Playwright (same IDs as the story test plan), S security, C contract; extra cases V validation, N negative or error, W workflow journey, K keyboard.

## US-CUS04-001 - Platform opens the conversation window with the assistant's face, welcome and suggested questions

Type BE | workflow W7 | screens CUS-10

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS04-001-01 | Given a signed-in customer taps the Ask button, when the window is opened (API-AST-01), then the answer holds the assistant's name, picture and label, the welcome message in the customer's language, the suggested questions and the limits. | TC-CUS04-001-J01 (proposed), TC-CUS04-001-P01 (proposed) | Proposed |
| AC-US-CUS04-001-02 | Given the window is open, when it shows, then the avatar frame shows the tenant's assistant name, picture and the label 'AI assistant'; when the tenant has supplied no picture, the default friendly character (Mitra) is shown. | TC-CUS04-001-J02 (proposed), TC-CUS04-001-P02 (proposed) | Proposed |
| AC-US-CUS04-001-03 | Given a tenant has chosen a look and voice from the catalogue, when the window opens, then that avatar is shown; Phase 1 uses an illustrated character. | TC-CUS04-001-J03 (proposed), TC-CUS04-001-P03 (proposed) | Proposed |
| AC-US-CUS04-001-04 | Given the tenant setting for the number of suggested questions (3 to 8, default 6), when the window is opened, then the answer carries only that many buttons and tells how many more there are. | TC-CUS04-001-J04 (proposed), TC-CUS04-001-P04 (proposed) | Proposed |
| AC-US-CUS04-001-05 | Given the avatar was swapped, when the window opens, then it works the same way and the content, scores and records are not changed (see also the platform criterion on swapping). | TC-CUS04-001-J05 (proposed), TC-CUS04-001-P05 (proposed) | Proposed |
| AC-US-CUS04-001-06 | Given a tenant changes its avatar (look or voice) in the catalogue, when customers use the window, then the content, scores and records are unchanged. | TC-CUS04-001-J06 (proposed), TC-CUS04-001-P06 (proposed) | Proposed |
| AC-US-CUS04-001-07 | Given a caller without a signed-in customer session, when they call any assistant operation (API-AST-01 to API-AST-06), then the server refuses with the standard error and writes a security-log entry. | TC-CUS04-001-S01 (proposed) | Proposed |
| AC-US-CUS04-001-08 | Given a signed-in customer of one tenant, when they change an id in an assistant request (suggested question, answer id for the video address), then another tenant's question or video address is not returned. | TC-CUS04-001-S02 (proposed) | Proposed |
| AC-US-CUS04-001-09 | Given any failure of an assistant operation, when the server answers, then the body is the standard failure body without stack, provider name or path. | TC-CUS04-001-S03 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS04-001-N01 | negative or error | No signed-in session: the standard 401 and a security-log entry; nothing is returned. | Proposed |
| TC-CUS04-001-N02 | negative or error | An id of another tenant in the request is ignored: only the signed-in tenant's settings are returned. | Proposed |
| TC-CUS04-001-N03 | negative or error | The tenant has fewer suggested questions than the setting: only those are returned and no More questions button is counted. | Proposed |
| TC-CUS04-001-N04 | negative or error | A session already ended: refused and the transcript on the screen is cleared (US-CUS04-008). | Proposed |
| TC-CUS04-001-V01 | validation | Idempotency-Key: 16 to 64 characters -> 422 | Proposed |
| TC-CUS04-001-V02 | validation | language: en or hi -> 422 | Proposed |
| TC-CUS04-001-W01 | workflow | Journey W7: the steps of the workflow that touch this story (W7 step s1) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CUS04-001-C01 | API-AST-01 | pytest | Proposed |

## US-CUS04-002 - Platform lists more questions and matching questions a few at a time

Type BE | workflow W7 | screens CUS-10

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS04-002-01 | Given more questions are published than the buttons show, when the list is requested (API-AST-02), then a page of the other published questions that have an answer video is returned with search and topics, a few at a time, for 30 or 400 questions. | TC-CUS04-002-J01 (proposed), TC-CUS04-002-P01 (proposed) | Proposed |
| AC-US-CUS04-002-02 | Given the customer types or an answer ends, when matching or related questions are requested, then at most three matching and two related questions of the same topic are returned. | TC-CUS04-002-J02 (proposed), TC-CUS04-002-P02 (proposed) | Proposed |
| AC-US-CUS04-002-03 | Given a signed-in customer of one tenant, when they change an id in an assistant request (suggested question, answer id for the video address), then another tenant's question or video address is not returned. | TC-CUS04-002-S01 (proposed) | Proposed |
| AC-US-CUS04-002-04 | Given any failure of an assistant operation, when the server answers, then the body is the standard failure body without stack, provider name or path. | TC-CUS04-002-S02 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS04-002-N01 | negative or error | A page size above the allowed value or a bad cursor: refused. | Proposed |
| TC-CUS04-002-N02 | negative or error | Hundreds of questions (30 or 400): still a few at a time. | Proposed |
| TC-CUS04-002-N03 | negative or error | An id of another tenant in the request: not returned. | Proposed |
| TC-CUS04-002-N04 | negative or error | No match: an empty list, not an error. | Proposed |
| TC-CUS04-002-V01 | validation | limit: 1 to 100 -> 422 | Proposed |
| TC-CUS04-002-V02 | validation | search: up to 50 characters -> 422 | Proposed |
| TC-CUS04-002-W01 | workflow | Journey W7: the steps of the workflow that touch this story (W7 step s2) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CUS04-002-C02 | API-AST-02 | pytest | Proposed |

## US-CUS04-003 - Platform takes a typed question, checks it and passes it to the chat component

Type BE | workflow W7 | screens CUS-10

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS04-003-01 | Given the customer asks by text in English, Hindi or Hinglish, when the question is received, then it is accepted and passed on with the language of the screen; the chat component returns the answer in the customer's language. | TC-CUS04-003-J01 (proposed), TC-CUS04-003-P01 (proposed) | Proposed |
| AC-US-CUS04-003-02 | Given a question has been sent, when a second question arrives in the same session before the first is answered, then it is refused (conflict) and the first stays in progress. | TC-CUS04-003-J02 (proposed), TC-CUS04-003-P02 (proposed) | Proposed |
| AC-US-CUS04-003-03 | Given the customer sends an empty text box, when the question is received, then nothing is passed on as a question and the answer kind is empty. | TC-CUS04-003-J03 (proposed), TC-CUS04-003-P03 (proposed) | Proposed |
| AC-US-CUS04-003-04 | Given the words are in a language the programme does not offer or are not words, when the question is checked, then the answer kind is wrong-language or unreadable and the message names English and Hindi. | TC-CUS04-003-J04 (proposed), TC-CUS04-003-P04 (proposed) | Proposed |
| AC-US-CUS04-003-05 | Given a typed question longer than the tenant's character limit, when it is received, then it is refused naming the field and nothing is answered. | TC-CUS04-003-J05 (proposed), TC-CUS04-003-P05 (proposed) | Proposed |
| AC-US-CUS04-003-06 | Given rude or unsafe wording, when it is checked, then the answer is a calm reply that does not repeat the words; after the tenant's number of such messages in the session the answer is the going-back-to-road-safety message with the suggested questions. | TC-CUS04-003-J06 (proposed), TC-CUS04-003-P06 (proposed) | Proposed |
| AC-US-CUS04-003-07 | Given outside questions in a row at the tenant's number, when the next refusal would come, then the answer gives examples of what the assistant can help with, as questions the customer can tap. | TC-CUS04-003-J07 (proposed), TC-CUS04-003-P07 (proposed) | Proposed |
| AC-US-CUS04-003-08 | Given a question is typed or spoken, when it is checked, then the same rules apply to both. | TC-CUS04-003-J08 (proposed), TC-CUS04-003-P08 (proposed) | Proposed |
| AC-US-CUS04-003-09 | Given a typed question that is empty, longer than the tenant's limit (300 by default) or has a wrong language value, when it is sent to API-AST-03, then the server refuses it with the standard error naming the field and nothing is answered. | TC-CUS04-003-S01 (proposed) | Proposed |
| AC-US-CUS04-003-10 | Given the same question sent twice (double tap, retry), when the second arrives with the same idempotency key, then it has no second effect and no second answer is logged. | TC-CUS04-003-S02 (proposed) | Proposed |
| AC-US-CUS04-003-11 | Given more questions in a minute than the stated rate for one session, when another is sent, then it is limited with the standard error and the window shows the 'try again' message. | TC-CUS04-003-S03 (proposed) | Proposed |
| AC-US-CUS04-003-12 | Given the chat component or a check inside it fails or does not answer, when the platform handles the question, then the question is not answered from the model and the tenant's 'try again' message is shown; nothing unchecked is shown. | TC-CUS04-003-S04 (proposed) | Proposed |
| AC-US-CUS04-003-13 | Given any failure of an assistant operation, when the server answers, then the body is the standard failure body without stack, provider name or path. | TC-CUS04-003-S05 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS04-003-N01 | negative or error | Double tap or retry with the same key: no second effect and no second answer logged. | Proposed |
| TC-CUS04-003-N02 | negative or error | More questions in a minute than the stated rate: limited with the standard error and the try-again message. | Proposed |
| TC-CUS04-003-N03 | negative or error | The chat component fails or times out: the question is not answered from the model and the tenant's try-again message is returned; nothing unchecked is shown. | Proposed |
| TC-CUS04-003-N04 | negative or error | The counters of rude and outside questions are kept by the platform per session (TBD-CUS04-04, open point P-4 leaves guardrails to the chat component). | Proposed |
| TC-CUS04-003-N05 | negative or error | An answer holds markup: it is returned as text only. | Proposed |
| TC-CUS04-003-V01 | validation | text: 1 to the tenant limit -> 422 naming the field | Proposed |
| TC-CUS04-003-V02 | validation | language: en or hi -> 422 | Proposed |
| TC-CUS04-003-V03 | validation | Idempotency-Key: 16 to 64 characters -> 422 | Proposed |
| TC-CUS04-003-W01 | workflow | Journey W7: the steps of the workflow that touch this story (W7 steps s2, s3) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CUS04-003-C03 | API-AST-03 | pytest | Proposed |

## US-CUS04-004 - Platform takes a spoken question, turns it into text and checks it like a typed one

Type BE | workflow W7 | screens CUS-10

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS04-004-01 | Given the customer sends a speech clip, when it is turned into text, then the text is returned as the customer's question before the answer, and the clip is discarded. | TC-CUS04-004-J01 (proposed), TC-CUS04-004-P01 (proposed) | Proposed |
| AC-US-CUS04-004-02 | Given the question was spoken and is outside the guardrails, when the speech has been turned into text, then the text is shown in the transcript as the customer's question and the same refusal message is shown; the question never reaches the language model. | TC-CUS04-004-J02 (proposed), TC-CUS04-004-P02 (proposed) | Proposed |
| AC-US-CUS04-004-03 | Given the speech is empty or unclear, when it is turned into text, then no question is made and the answer kind asks the customer to repeat or type. | TC-CUS04-004-J03 (proposed), TC-CUS04-004-P03 (proposed) | Proposed |
| AC-US-CUS04-004-04 | Given a clip longer than the tenant's time limit (30 seconds by default), when it is received, then it is refused, nothing is passed on and the message asks for a shorter question. | TC-CUS04-004-J04 (proposed), TC-CUS04-004-P04 (proposed) | Proposed |
| AC-US-CUS04-004-05 | Given a speech clip that is of the wrong type (by content), longer than 30 seconds or too large, when it is sent to API-AST-04, then it is refused with the standard error (413 for size) and is not kept. | TC-CUS04-004-S01 (proposed) | Proposed |
| AC-US-CUS04-004-06 | Given a voice clip is received, when the text has been produced or the call has failed, then the clip is deleted and no voice recording exists in storage, logs or backups (FR-025.3). | TC-CUS04-004-S02 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS04-004-N01 | negative or error | A clip of the wrong type, longer than the limit or too large: refused with the standard error (413 for size) and not kept. | Proposed |
| TC-CUS04-004-N02 | negative or error | Silence or unclear speech: the kind is empty or unreadable and the message asks the customer to repeat or type. | Proposed |
| TC-CUS04-004-N03 | negative or error | The speech service fails: the standard error and the tenant's try-again message. | Proposed |
| TC-CUS04-004-N04 | negative or error | No voice recording is kept in storage, logs or backups. | Proposed |
| TC-CUS04-004-V01 | validation | file: audio by content, within time and size limits -> 422 or 413 | Proposed |
| TC-CUS04-004-W01 | workflow | Journey W7: the steps of the workflow that touch this story (W7 steps s2, s3) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CUS04-004-C04 | API-AST-04 | pytest | Proposed |

## US-CUS04-005 - Platform gives a signed, time-limited address for an answer video

Type BE | workflow W7 | screens CUS-10

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS04-005-01 | Given the chat component returns an approved answer with a video id, when the screen asks for the address (API-AST-05), then a signed, time-limited address is returned. | TC-CUS04-005-J01 (proposed), TC-CUS04-005-P01 (proposed) | Proposed |
| AC-US-CUS04-005-02 | Given an answer video is missing or cannot be loaded, when the screen asks for it, then the answer is 404 and the answer text is still returned by the question call. | TC-CUS04-005-J02 (proposed), TC-CUS04-005-P02 (proposed) | Proposed |
| AC-US-CUS04-005-03 | Given a caller without a signed-in customer session, when they call any assistant operation (API-AST-01 to API-AST-06), then the server refuses with the standard error and writes a security-log entry. | TC-CUS04-005-S01 (proposed) | Proposed |
| AC-US-CUS04-005-04 | Given a signed-in customer of one tenant, when they change an id in an assistant request (suggested question, answer id for the video address), then another tenant's question or video address is not returned. | TC-CUS04-005-S02 (proposed) | Proposed |
| AC-US-CUS04-005-05 | Given an answer video address, when it is requested for an answer of the customer's own tenant, then it is signed and time-limited; after it expires, the video is not served. | TC-CUS04-005-S03 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS04-005-N01 | negative or error | An answer id of another tenant: 404, nothing returned. | Proposed |
| TC-CUS04-005-N02 | negative or error | The signed address is used after it expired: refused. | Proposed |
| TC-CUS04-005-N03 | negative or error | The answer of API-AST-03 has no answer id yet (TBD-CUS04-02); until then the video address inside the answer is used. | Proposed |
| TC-CUS04-005-V01 | validation | answerId: an answer of the tenant -> 404 | Proposed |
| TC-CUS04-005-W01 | workflow | Journey W7: the steps of the workflow that touch this story (W7 step s5) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CUS04-005-C05 | API-AST-05 | pytest | Proposed |

## US-CUS04-006 - Platform gives the tenant's waiting, refusal and error messages in each language

Type BE | workflow W7 | screens CUS-10

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS04-006-01 | Given the tenant has set the waiting wording and times, when the messages are read, then the message for about 3 seconds is "Let me think about that" by default and the wording and the time are tenant settings in each language. | TC-CUS04-006-J01 (proposed), TC-CUS04-006-P01 (proposed) | Proposed |
| AC-US-CUS04-006-02 | Given the tenant has switched the fallback off or its limit is reached, when the messages are read, then there is a message that the assistant can answer only from approved answers now. | TC-CUS04-006-J02 (proposed), TC-CUS04-006-P02 (proposed) | Proposed |
| AC-US-CUS04-006-03 | Given a complaint, payment, refund or certificate problem, when the messages are read, then the person-needed message carries the contact the tenant has set. | TC-CUS04-006-J03 (proposed), TC-CUS04-006-P03 (proposed) | Proposed |
| AC-US-CUS04-006-04 | Given any waiting, refusal or error case, when the avatar says a message, then it comes from the tenant's message set in the customer's language, never from the chat component's own wording. | TC-CUS04-006-J04 (proposed), TC-CUS04-006-P04 (proposed) | Proposed |
| AC-US-CUS04-006-05 | Given the platform shows a waiting, refusal or error message, when the tenant has changed its wording or times, then the new wording applies in each language the tenant offers, an empty message is not allowed, and the message is never sent to the language model. | TC-CUS04-006-J05 (proposed), TC-CUS04-006-P05 (proposed) | Proposed |
| AC-US-CUS04-006-06 | Given a caller without a signed-in customer session, when they call any assistant operation (API-AST-01 to API-AST-06), then the server refuses with the standard error and writes a security-log entry. | TC-CUS04-006-S01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS04-006-N01 | negative or error | The tenant has set no message for a case: the standard wording of the platform is used. | Proposed |
| TC-CUS04-006-N02 | negative or error | The fallback-off and the 15-second language-model wait have no drawn state (open point P-6); their messages are in the set and TBD-CUS04-07 asks for the states. | Proposed |
| TC-CUS04-006-N03 | negative or error | A message in a language the tenant does not offer is not returned. | Proposed |
| TC-CUS04-006-V01 | validation | message wording: not empty -> keep the standard wording | Proposed |
| TC-CUS04-006-W01 | workflow | Journey W7: the steps of the workflow that touch this story (W7 step s5) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CUS04-006-C06 | API-AST-06 | pytest | Proposed |

## US-CUS04-007 - Platform records unanswered questions and keeps an audit trail of answers

Type BE | workflow W7 | screens CUS-10

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS04-007-01 | Given a question has no approved answer, whether or not the fallback answered it, when the chat component returns, then the platform stores one unanswered-question record with the question text, the dealer and the date, without personal details, and shows it to the content owner (FR-046). | TC-CUS04-007-J01 (proposed), TC-CUS04-007-P01 (proposed) | Proposed |
| AC-US-CUS04-007-02 | Given a language-model answer is returned, when the platform handles it, then it carries the tenant's label and is recorded for review, and the question is listed as unanswered. | TC-CUS04-007-J02 (proposed), TC-CUS04-007-P02 (proposed) | Proposed |
| AC-US-CUS04-007-03 | Given a speech clip or typed question that contains personal details, when the platform writes logs and records, then no voice recording, name or mobile number is stored with the unanswered question and the log lines are masked. | TC-CUS04-007-S01 (proposed) | Proposed |
| AC-US-CUS04-007-04 | Given an answer is given, when it is shown, then an audit entry with the question, the answer version or model, the time and the result is written (FR-026.4). | TC-CUS04-007-S02 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS04-007-N01 | negative or error | The record cannot be written: the answer is still shown and an alarm is raised (the customer is not blocked). | Proposed |
| TC-CUS04-007-N02 | negative or error | Personal details in the question text: masked in the record. | Proposed |
| TC-CUS04-007-N03 | negative or error | The contract answer has no unanswered-question record (open point P-2); until it has, the platform builds the record from the question and the answer kind (TBD-CUS04-02). | Proposed |
| TC-CUS04-007-V01 | validation | question text: masked of personal details -> mask | Proposed |
| TC-CUS04-007-W01 | workflow | Journey W7: the steps of the workflow that touch this story (W7 steps s5, s8) | Proposed |

## US-CUS04-008 - Customer taps the Ask button on any signed-in screen and comes back to the same place

Type FE | workflow W7 | screens CUS-10

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS04-008-01 | Given a signed-in customer on any customer screen except the consent screen, code screens, error screens and the window itself, when the screen shows, then an Ask button with the assistant's picture and name stays in view. | TC-CUS04-008-J01 (proposed), TC-CUS04-008-E01 (proposed) | Proposed |
| AC-US-CUS04-008-02 | Given the window is open, when the customer taps Close, then any video and any microphone capture stop, the microphone is released, and the customer returns to the screen the window was opened from with nothing lost on it. | TC-CUS04-008-J02 (proposed), TC-CUS04-008-E02 (proposed) | Proposed |
| AC-US-CUS04-008-03 | Given the session ends (FR-012), when the next screen shows, then the conversation and the transcript of that session are cleared. | TC-CUS04-008-J03 (proposed), TC-CUS04-008-E03 (proposed) | Proposed |
| AC-US-CUS04-008-04 | Given the customer taps the Ask button on a screen with an unsaved state (a quiz answer, a lesson position), when the window is closed, then the customer returns to that screen with nothing lost. | TC-CUS04-008-J04 (proposed), TC-CUS04-008-E04 (proposed) | Proposed |
| AC-US-CUS04-008-05 | Given the customer's session ends (sign-out, idle time, administrator action), when the next assistant request is refused, then the screen clears the transcript and shows the session-ended screen. | TC-CUS04-008-S01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS04-008-N01 | negative or error | The notice "Are you still there?" is showing: the button is hidden (open point P-9 of the session epic). | Proposed |
| TC-CUS04-008-N02 | negative or error | The session has ended: the next call is refused and the transcript on the screen is cleared. | Proposed |
| TC-CUS04-008-N03 | negative or error | On the menu and the system-messages page the button stays in view (the session epic's decision). | Proposed |
| TC-CUS04-008-W01 | workflow | Journey W7: the steps of the workflow that touch this story (W7 step s1) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CUS04-008-C01 | API-AST-01 | Playwright | Proposed |

## US-CUS04-009 - Customer reads the assistant card, the transcript and the day's questions

Type FE | workflow W7 | screens CUS-09

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS04-009-01 | Given a signed-in customer opens the assistant card, when the card shows, then it shows the tenant's assistant name, picture and the label 'AI assistant' (tenant settings), the transcript lines with the line being read highlighted, read-aloud and sound buttons, Ask a question and Close. | TC-CUS04-009-J01 (proposed), TC-CUS04-009-E01 (proposed) | Proposed |
| AC-US-CUS04-009-02 | Given the card is open, when the customer reads the transcript lines, then subtitles are always on, and tapping a line moves the highlight to that line. | TC-CUS04-009-J02 (proposed), TC-CUS04-009-E02 (proposed) | Proposed |
| AC-US-CUS04-009-03 | Given the card is open, when the customer turns the sound switch off, then the voice stops and the subtitles stay on. | TC-CUS04-009-J03 (proposed), TC-CUS04-009-E03 (proposed) | Proposed |
| AC-US-CUS04-009-04 | Given the card is open, when the customer taps Ask a question, then the conversation window (CUS-10) opens; when the customer taps Close or the back arrow, then the card closes and the customer returns to the screen it was opened from. | TC-CUS04-009-J04 (proposed), TC-CUS04-009-E04 (proposed) | Proposed |
| AC-US-CUS04-009-05 | Given the card lists 'Your questions today', when the session ends, then the list is cleared. | TC-CUS04-009-J05 (proposed), TC-CUS04-009-E05 (proposed) | Proposed |
| AC-US-CUS04-009-06 | Given the customer has asked nothing yet, when the card opens, then 'Your questions today' shows the empty message and the Ask a question button. | TC-CUS04-009-J06 (proposed), TC-CUS04-009-E06 (proposed) | Proposed |
| AC-US-CUS04-009-07 | Given speech is not available on the device or for the tenant, when the card opens, then the microphone and read-aloud buttons show as not available, the text box stays ready and no progress is lost. | TC-CUS04-009-J07 (proposed), TC-CUS04-009-E07 (proposed) | Proposed |
| AC-US-CUS04-009-08 | Given the customer's language is Hindi, when the card opens, then the card, the labels and the transcript lines are shown in Hindi. | TC-CUS04-009-J08 (proposed), TC-CUS04-009-E08 (proposed) | Proposed |
| AC-US-CUS04-009-09 | Given a signed-in customer, when the card lists 'Your questions today', then only the questions and answers of that customer's own session are shown. | TC-CUS04-009-S01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS04-009-N01 | negative or error | The session ends: the list of today's questions is cleared. | Proposed |
| TC-CUS04-009-N02 | negative or error | The list shows only the customer's own session; it is kept in memory of the window (US-CUS04-010). | Proposed |
| TC-CUS04-009-N03 | negative or error | P-5: this card is read as the compact view; Ask a question opens CUS-10; the list clears at session end. | Proposed |
| TC-CUS04-009-N04 | negative or error | Who builds the guide card is open: the lesson epic hands the card to the chat code base (US-CUS03-012), while the criteria of this epic list its content; the story covers what the platform shows and passes (TBD-CUS04-09). | Proposed |
| TC-CUS04-009-N05 | negative or error | A reading speed control is not drawn and no requirement asks for it (open point P-7); left out of phase 1. | Proposed |
| TC-CUS04-009-W01 | workflow | Journey W7: the steps of the workflow that touch this story (W7 step s1) | Proposed |

## US-CUS04-010 - Customer sees the avatar window with the face, the state line and the controls

Type FE | workflow W7 | screens CUS-10

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS04-010-01 | Given the customer taps the Ask button, when the window opens (API-AST-01), then it shows the avatar in its idle animation, the welcome message (spoken and written), the suggested questions, a microphone button and a text box. | TC-CUS04-010-J01 (proposed), TC-CUS04-010-E01 (proposed) | Proposed |
| AC-US-CUS04-010-02 | Given the window is open, when the customer taps Close, then any video and any microphone capture stop, the microphone is released, and the customer returns to the screen the window was opened from with nothing lost on it. | TC-CUS04-010-J02 (proposed), TC-CUS04-010-E02 (proposed) | Proposed |
| AC-US-CUS04-010-03 | Given the window is open, when it shows, then the avatar frame shows the tenant's assistant name, picture and the label 'AI assistant'; when the tenant has supplied no picture, the default friendly character (Mitra) is shown. | TC-CUS04-010-J03 (proposed), TC-CUS04-010-E03 (proposed) | Proposed |
| AC-US-CUS04-010-04 | Given a tenant has chosen a look and voice from the catalogue, when the window opens, then that avatar is shown; Phase 1 uses an illustrated character. | TC-CUS04-010-J04 (proposed), TC-CUS04-010-E04 (proposed) | Proposed |
| AC-US-CUS04-010-05 | Given the window is open, when the customer reads the window, then a short line under the avatar says which of these states it is in: first view, waiting for a question, listening, thinking, loading the video, playing the answer, answer finished, new chat. | TC-CUS04-010-J05 (proposed), TC-CUS04-010-E05 (proposed) | Proposed |
| AC-US-CUS04-010-06 | Given the window is open on a kiosk, tablet or computer, then the avatar is on the left and the conversation on the right; on a phone the avatar sits at the top in a smaller frame, the conversation is below and the microphone and text box are fixed at the bottom. | TC-CUS04-010-J06 (proposed), TC-CUS04-010-E06 (proposed) | Proposed |
| AC-US-CUS04-010-07 | Given the window shows the sound switch, replay, New chat and Close, when the customer turns sound off, then the voice stops and subtitles stay on; when the customer taps replay, then the last answer video plays again. | TC-CUS04-010-J07 (proposed), TC-CUS04-010-E07 (proposed) | Proposed |
| AC-US-CUS04-010-08 | Given the window holds a conversation, when the customer taps New chat, then any video stops, the transcript is cleared and the avatar, welcome message and suggested questions return to the first view. | TC-CUS04-010-J08 (proposed), TC-CUS04-010-E08 (proposed) | Proposed |
| AC-US-CUS04-010-09 | Given the avatar was swapped, when the window opens, then it works the same way and the content, scores and records are not changed (see also the platform criterion on swapping). | TC-CUS04-010-J09 (proposed), TC-CUS04-010-E09 (proposed) | Proposed |
| AC-US-CUS04-010-10 | Given the transcript holds questions and answers, when the window stays open, then every question and its answer text stay in the transcript in the customer's language; no voice recording is kept. | TC-CUS04-010-J10 (proposed), TC-CUS04-010-E10 (proposed) | Proposed |
| AC-US-CUS04-010-11 | Given the session ends (FR-012), when the next screen shows, then the conversation and the transcript of that session are cleared. | TC-CUS04-010-J11 (proposed), TC-CUS04-010-E11 (proposed) | Proposed |
| AC-US-CUS04-010-12 | Given the tenant's avatar is changed, when the window shows it, then the content, scores and records the customer sees are unchanged. | TC-CUS04-010-J12 (proposed), TC-CUS04-010-E12 (proposed) | Proposed |
| AC-US-CUS04-010-13 | Given a typed or spoken question or an answer that contains markup or script, when it is shown in the transcript, then it is shown as text and does not run. | TC-CUS04-010-S01 (proposed) | Proposed |
| AC-US-CUS04-010-14 | Given the customer's session ends (sign-out, idle time, administrator action), when the next assistant request arrives, then it is refused and the transcript on the screen is cleared. | TC-CUS04-010-S02 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS04-010-N01 | negative or error | The tenant swapped the avatar: the window works the same way and content, scores and records are unchanged. | Proposed |
| TC-CUS04-010-N02 | negative or error | The tenant set no picture: the default character is shown. | Proposed |
| TC-CUS04-010-N03 | negative or error | The HF page shows "Approved answer" as a label and "From: Safety tip 2" under an answer, and a link "See every state on one page (WF-47)": none is in the epic or the contract; the source line needs a source id in the answer (TBD-CUS04-02) and the link is a review aid kept out of production (open point P-8). | Proposed |
| TC-CUS04-010-N04 | negative or error | Subtitles are always on. | Proposed |
| TC-CUS04-010-N05 | negative or error | The window opens while the session has ended: refused and the transcript cleared. | Proposed |
| TC-CUS04-010-W01 | workflow | Journey W7: the steps of the workflow that touch this story (W7 steps s1, s5) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CUS04-010-C01 | API-AST-01 | Playwright | Proposed |

## US-CUS04-011 - Customer taps a suggested question, searches More questions and sees matching ones

Type FE | workflow W7 | screens CUS-10

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS04-011-01 | Given the tenant has chosen its suggested questions from approved answers that have a video, when the window opens, then those questions are shown as buttons that wrap onto new lines; when the customer taps one, then it is sent as the customer's question. | TC-CUS04-011-J01 (proposed), TC-CUS04-011-E01 (proposed) | Proposed |
| AC-US-CUS04-011-02 | Given the tenant setting for the number of suggested questions (3 to 8, default 6), when the window shows, then only that many are buttons (a phone shows the first 4) and no sideways scroll is needed to reach any question. | TC-CUS04-011-J02 (proposed), TC-CUS04-011-E02 (proposed) | Proposed |
| AC-US-CUS04-011-03 | Given more questions are published than the buttons show, when the customer taps More questions, then a list of every other published question that has an answer video opens with a search box and topics (API-AST-02), shows a few at a time, and works for 30 or 400 questions; tapping a question asks it. | TC-CUS04-011-J03 (proposed), TC-CUS04-011-E03 (proposed) | Proposed |
| AC-US-CUS04-011-04 | Given the customer types in the text box, when characters match approved questions, then up to three matching questions are offered under the box; after a video answer, up to two related questions on the same topic are offered. | TC-CUS04-011-J04 (proposed), TC-CUS04-011-E04 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS04-011-N01 | negative or error | The list call fails: the try-again message of the tenant and the buttons still work. | Proposed |
| TC-CUS04-011-N02 | negative or error | A question is being processed: the buttons do not send a second one. | Proposed |
| TC-CUS04-011-N03 | negative or error | No match for a search: a short empty note. | Proposed |
| TC-CUS04-011-W01 | workflow | Journey W7: the steps of the workflow that touch this story (W7 step s2) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CUS04-011-C02 | API-AST-02 | Playwright | Proposed |

## US-CUS04-012 - Customer asks by typing or speaking and is told clearly when the input cannot be used

Type FE | workflow W7 | screens CUS-10

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS04-012-01 | Given the customer taps the microphone, when the browser asks, then the platform asks for the microphone, captures the speech, and shows the spoken text in the transcript as the customer's question before answering it; the state line says 'Listening'. | TC-CUS04-012-J01 (proposed), TC-CUS04-012-E01 (proposed) | Proposed |
| AC-US-CUS04-012-02 | Given the customer asks by voice or by text, when the language is English, Hindi or Hinglish, then the question is accepted; the chat component returns the answer in the customer's language (Hinglish handling: open point P-3). | TC-CUS04-012-J02 (proposed), TC-CUS04-012-E02 (proposed) | Proposed |
| AC-US-CUS04-012-03 | Given the customer has sent a question, when the platform waits for the chat component, then the question stays visible in the transcript, the text box and microphone do not accept a second question, and only one answer video plays at a time. | TC-CUS04-012-J03 (proposed), TC-CUS04-012-E03 (proposed) | Proposed |
| AC-US-CUS04-012-04 | Given the browser or device refuses the microphone, when the customer taps it, then the avatar says how to allow the microphone or invites the customer to type, and the text box stays ready. | TC-CUS04-012-J04 (proposed), TC-CUS04-012-E04 (proposed) | Proposed |
| AC-US-CUS04-012-05 | Given the device has no microphone, when the window opens, then the microphone button shows as not available (a different message from a blocked microphone) and the text box stays ready. | TC-CUS04-012-J05 (proposed), TC-CUS04-012-E05 (proposed) | Proposed |
| AC-US-CUS04-012-06 | Given the speech is empty or unclear, when the speech is turned into text, then the avatar asks the customer to repeat or type and nothing is answered. | TC-CUS04-012-J06 (proposed), TC-CUS04-012-E06 (proposed) | Proposed |
| AC-US-CUS04-012-07 | Given the microphone hears nothing, or the customer sends an empty text box, when the customer sends, then nothing is sent as a question, the avatar says so and asks again, and the microphone returns to ready. | TC-CUS04-012-J07 (proposed), TC-CUS04-012-E07 (proposed) | Proposed |
| AC-US-CUS04-012-08 | Given the words are in a language the programme does not offer, or cannot be read as words, when the question is checked, then the avatar says it did not understand and names the languages it understands (English and Hindi). | TC-CUS04-012-J08 (proposed), TC-CUS04-012-E08 (proposed) | Proposed |
| AC-US-CUS04-012-09 | Given the customer types, when the text reaches the tenant's character limit (300 by default), then the text box stops, shows 'x of 300 characters' near the limit, pasted text is cut at the limit and the avatar asks the customer to keep the question short. | TC-CUS04-012-J09 (proposed), TC-CUS04-012-E09 (proposed) | Proposed |
| AC-US-CUS04-012-10 | Given the customer speaks, when the speech reaches the tenant's time limit (30 seconds by default), then listening stops, nothing is sent and the avatar asks for a shorter question. | TC-CUS04-012-J10 (proposed), TC-CUS04-012-E10 (proposed) | Proposed |
| AC-US-CUS04-012-11 | Given a voice conversation has run about 4 minutes 30 seconds of the tenant's length (5 minutes by default), when about 30 seconds remain, then the avatar says so and a counter shows the time left; at zero the microphone is switched off and typing and New chat still work. | TC-CUS04-012-J11 (proposed), TC-CUS04-012-E11 (proposed) | Proposed |
| AC-US-CUS04-012-12 | Given a typed question that is empty or longer than the limit, when the server refuses it naming the field, then the screen shows the avatar's message and nothing is answered. | TC-CUS04-012-S01 (proposed) | Proposed |
| AC-US-CUS04-012-13 | Given a typed or spoken question or an answer that contains markup or script, when it is shown in the transcript, then it is shown as text and does not run. | TC-CUS04-012-S02 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS04-012-N01 | negative or error | An empty box is sent: nothing is sent as a question, the avatar says so and the microphone returns to ready. | Proposed |
| TC-CUS04-012-N02 | negative or error | The server refuses a field (422): the screen names the problem with the tenant's message. | Proposed |
| TC-CUS04-012-N03 | negative or error | Double tap on Send: one question is sent. | Proposed |
| TC-CUS04-012-N04 | negative or error | Hinglish speech is understood under English or Hindi; the screen language stays en or hi (open point P-3). | Proposed |
| TC-CUS04-012-N05 | negative or error | The browser blocks the microphone or the device has none: typing stays ready. | Proposed |
| TC-CUS04-012-W01 | workflow | Journey W7: the steps of the workflow that touch this story (W7 step s2) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CUS04-012-C03 | API-AST-03 | Playwright | Proposed |
| TC-CUS04-012-C04 | API-AST-04 | Playwright | Proposed |

## US-CUS04-013 - Customer gets the answer: video, text, refusal or a waiting message in the avatar's words

Type FE | workflow W7 | screens CUS-10

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS04-013-01 | Given a question has been waiting about 3 seconds, when no answer has arrived, then the avatar says 'Let me think about that', spoken and written (wording and time are tenant settings). | TC-CUS04-013-J01 (proposed), TC-CUS04-013-E01 (proposed) | Proposed |
| AC-US-CUS04-013-02 | Given a question has been waiting about 8 seconds, when no answer has arrived, then the avatar says 'Still working on it, thank you for waiting'. | TC-CUS04-013-J02 (proposed), TC-CUS04-013-E02 (proposed) | Proposed |
| AC-US-CUS04-013-03 | Given the answer video has not loaded after about 15 seconds, when the video is the slow part, then the window offers a button that shows the answer as written text; when the chat component is the slow part, then the avatar says the answer is still being put together. | TC-CUS04-013-J03 (proposed), TC-CUS04-013-E03 (proposed) | Proposed |
| AC-US-CUS04-013-04 | Given nothing has arrived after about 30 seconds, when the wait ends, then the avatar apologises, the question stays in the transcript and a Try again button sends the same question again. | TC-CUS04-013-J04 (proposed), TC-CUS04-013-E04 (proposed) | Proposed |
| AC-US-CUS04-013-05 | Given the chat component returns an approved answer with a video id, when the platform gets the signed address (API-AST-05) and the video is fully loaded, then the idle animation fades into the video in the same frame (same size and place) without flicker or blank frame, with pause, replay and sound and subtitles on; the state line says the avatar is answering. | TC-CUS04-013-J05 (proposed), TC-CUS04-013-E05 (proposed) | Proposed |
| AC-US-CUS04-013-06 | Given the browser blocks sound, when the answer video plays, then the answer is still shown as text with subtitles and a short note says the browser has blocked sound. | TC-CUS04-013-J06 (proposed), TC-CUS04-013-E06 (proposed) | Proposed |
| AC-US-CUS04-013-07 | Given an answer video has finished, when it ends, then the video fades back to the idle animation, the transcript shows the question and the answer text, two related questions on the same topic may be offered, and the state line says the answer is finished. | TC-CUS04-013-J07 (proposed), TC-CUS04-013-E07 (proposed) | Proposed |
| AC-US-CUS04-013-08 | Given the chat component returns no approved answer and the tenant fallback is on, its limit is not used up and the question is inside the guardrails, when the answer arrives, then it is shown as text with the tenant label ('Agent response' by default), read aloud with a speaking animation that is not lip-synced, and without a video. | TC-CUS04-013-J08 (proposed), TC-CUS04-013-E08 (proposed) | Proposed |
| AC-US-CUS04-013-09 | Given the tenant has switched the fallback off or its usage limit is reached, when no approved answer fits, then the avatar says it can answer only from approved answers now and the suggested questions stay available (no separate state is drawn: open point P-6). | TC-CUS04-013-J09 (proposed), TC-CUS04-013-E09 (proposed) | Proposed |
| AC-US-CUS04-013-10 | Given a question is outside road safety and the vehicle, or asks for medical, legal or competitor advice, or for personal details, when the chat component returns a refusal, then the window shows the tenant's polite refusal in the customer's language, typed or spoken alike; a price, finance or buying question is referred to a salesperson and safety is never tied to a sale. | TC-CUS04-013-J10 (proposed), TC-CUS04-013-E10 (proposed) | Proposed |
| AC-US-CUS04-013-11 | Given the question was spoken and is outside the guardrails, when the speech has been turned into text, then the text is shown in the transcript as the customer's question and the same refusal message is shown; the question never reaches the language model. | TC-CUS04-013-J11 (proposed), TC-CUS04-013-E11 (proposed) | Proposed |
| AC-US-CUS04-013-12 | Given the question is rude or unsafe wording, typed or spoken, when it is checked, then the avatar gives a calm reply that does not repeat the words; after the tenant's number of such messages in one session (3 by default) the avatar says it is going back to road safety and shows the suggested questions again. | TC-CUS04-013-J12 (proposed), TC-CUS04-013-E12 (proposed) | Proposed |
| AC-US-CUS04-013-13 | Given the customer asks outside questions in a row (2 by default, tenant setting), when the next refusal would come, then the avatar stops repeating the refusal and gives examples of what it can help with, shown as questions the customer can tap. | TC-CUS04-013-J13 (proposed), TC-CUS04-013-E13 (proposed) | Proposed |
| AC-US-CUS04-013-14 | Given a complaint, payment, refund or certificate problem, when the question is checked, then the avatar says a person is needed and shows where to go (the dealer or support contact the tenant has set); the question is not sent to the language model. | TC-CUS04-013-J14 (proposed), TC-CUS04-013-E14 (proposed) | Proposed |
| AC-US-CUS04-013-15 | Given an answer video is missing or cannot be loaded, when the customer asks, then the answer is shown in writing and read aloud with a short note that the video is not available. | TC-CUS04-013-J15 (proposed), TC-CUS04-013-E15 (proposed) | Proposed |
| AC-US-CUS04-013-16 | Given the connection is lost while a question is open, when the platform cannot reach the server, then the avatar says so, the question stays in the transcript and Try again sends it again. | TC-CUS04-013-J16 (proposed), TC-CUS04-013-E16 (proposed) | Proposed |
| AC-US-CUS04-013-17 | Given any waiting, refusal or error case above, when the avatar says a message, then it is spoken and shown as text in the customer's language, from the tenant's message set (API-AST-06), never from the chat component's own wording. | TC-CUS04-013-J17 (proposed), TC-CUS04-013-E17 (proposed) | Proposed |
| AC-US-CUS04-013-18 | Given a typed or spoken question or an answer that contains markup or script, when it is shown in the transcript, then it is shown as text and does not run. | TC-CUS04-013-S01 (proposed) | Proposed |
| AC-US-CUS04-013-19 | Given more questions in a minute than the stated rate, when the server limits the next one, then the window shows the try-again message of the tenant. | TC-CUS04-013-S02 (proposed) | Proposed |
| AC-US-CUS04-013-20 | Given the chat component fails or does not answer, when the window handles it, then it shows the tenant's try-again message and nothing unchecked is shown. | TC-CUS04-013-S03 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS04-013-N01 | negative or error | The chat component fails or does not answer: the waiting messages run to the apology and the try-again button; nothing unchecked is shown. | Proposed |
| TC-CUS04-013-N02 | negative or error | The fallback is off or its limit is reached: the avatar says it can answer only from approved answers now and the suggested questions stay available (open point P-6, no drawn state). | Proposed |
| TC-CUS04-013-N03 | negative or error | The HF state 15 offers "Try again or Cancel"; the epic names only Try again; Cancel is shown as in the HF page (TBD-CUS04-10). | Proposed |
| TC-CUS04-013-N04 | negative or error | Answer text with markup is shown as text. | Proposed |
| TC-CUS04-013-N05 | negative or error | A second question is not accepted while one is processed. | Proposed |
| TC-CUS04-013-N06 | negative or error | A price or finance question is referred to a salesperson and safety is never tied to a sale (decided by the chat component, shown here). | Proposed |
| TC-CUS04-013-W01 | workflow | Journey W7: the steps of the workflow that touch this story (W7 steps s4, s5, s6, s7, s8) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CUS04-013-C05 | API-AST-05 | Playwright | Proposed |
| TC-CUS04-013-C06 | API-AST-06 | Playwright | Proposed |

## US-CUS04-014 - Reviewer opens the review pages of every window state and of how the lists grow

Type FE | workflow W7 | screens CUS-47, CUS-49

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS04-014-01 | Given the review page opens, when it shows, then it presents one card for each of the 25 states of the avatar window, with what the customer sees and hears, including nine for wrong input: nothing heard, another language, typed question too long, spoken question too long, spoken question outside the guardrails, outside questions again and again, rude wording, needs a person, and no microphone. | TC-CUS04-014-J01 (proposed), TC-CUS04-014-E01 (proposed) | Proposed |
| AC-US-CUS04-014-02 | Given the review page is open, when the reviewer opens 'Try the window' or the back arrow, then the working window (CUS-10) opens, where the same states can be reached; until a tenant supplies its own picture the default character 'Mitra' is shown. | TC-CUS04-014-J02 (proposed), TC-CUS04-014-E02 (proposed) | Proposed |
| AC-US-CUS04-014-03 | Given the review page lists the states, when the reviewer looks at one card, then each state of CUS-10 appears exactly once as its own card, one card per state. | TC-CUS04-014-J03 (proposed), TC-CUS04-014-E03 (proposed) | Proposed |
| AC-US-CUS04-014-04 | Given the review page opens, when it shows, then it states that nothing on it is a real setting and shows two live previews: the suggested questions of the window and the learning stages. | TC-CUS04-014-J04 (proposed), TC-CUS04-014-E04 (proposed) | Proposed |
| AC-US-CUS04-014-05 | Given the reviewer chooses 4, 10, 30, 100 or 400 questions and phone or kiosk, when the preview updates, then a few buttons are shown first (4 on a phone, 6 on a kiosk), the rest are under More questions with a search box, topics (a drop-down when there are many) and 'Show 8 more', and there is no sideways scroll. | TC-CUS04-014-J05 (proposed), TC-CUS04-014-E05 (proposed) | Proposed |
| AC-US-CUS04-014-06 | Given the reviewer chooses 4 questions, when the preview updates, then no More questions button is needed. | TC-CUS04-014-J06 (proposed), TC-CUS04-014-E06 (proposed) | Proposed |
| AC-US-CUS04-014-07 | Given the reviewer chooses 3, 6, 10 or 15 stages, when the preview updates, then the stage list on the home screen is shown as described for the stage feature (FR-022, EPIC-CUS-03): up to four as cards, more than four with the current stage in full, finished stages folded and the next three as short rows. This part belongs to EPIC-CUS-03 and is only previewed here; the window itself needs no sideways scroll either. | TC-CUS04-014-J07 (proposed), TC-CUS04-014-E07 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS04-014-N01 | negative or error | The pages are kept out of the production build (open point P-8). | Proposed |
| TC-CUS04-014-N02 | negative or error | The Try the window link and the state pictures are review aids, not customer screens. | Proposed |
| TC-CUS04-014-W01 | workflow | Journey W7: the steps of the workflow that touch this story (none) | Proposed |

## US-CUS04-015 - Platform passes the question to the chat component and shows what it returns

Type INT | workflow W7 | screens CUS-10

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS04-015-01 | Given the platform opens the window or sends a question, when it calls the chat component, then it passes the signed-in session's customer reference, tenant, language, the tenant's limits (character limit, speech time limit, voice conversation length, fallback on or off and usage limit, label) and the approved content to answer from; the chat component does not read the platform database directly. | TC-CUS04-015-P01 (proposed), TC-CUS04-015-E01 (proposed) | Proposed |
| AC-US-CUS04-015-02 | Given the chat component answers, when it returns, then it returns the answer text, the answer video id (or none), whether the answer is a fallback answer, the label, and an unanswered-question record when no approved answer fitted; the platform shows nothing if this is missing. (The format is open point P-2.) | TC-CUS04-015-P02 (proposed), TC-CUS04-015-E02 (proposed) | Proposed |
| AC-US-CUS04-015-03 | Given the guardrails are applied, when a question is typed or spoken, then the same rules apply to both; the spoken question is first turned into text, shown as the customer's question and then checked. | TC-CUS04-015-P03 (proposed), TC-CUS04-015-E03 (proposed) | Proposed |
| AC-US-CUS04-015-04 | Given the chat component returns no approved answer and the tenant fallback is on, its limit is not used up and the question is inside the guardrails, when the answer arrives, then the platform shows it as text with the tenant label and no video. | TC-CUS04-015-P04 (proposed), TC-CUS04-015-E04 (proposed) | Proposed |
| AC-US-CUS04-015-05 | Given the chat component builds a language-model answer from the tenant's approved content, when the answer is returned, then the chat component returns it only after checking it against the guardrails; an answer that fails the check is replaced by the polite refusal (only the chat code base can meet this: open point P-11). | TC-CUS04-015-P05 (proposed), TC-CUS04-015-E05 (proposed) | Proposed |
| AC-US-CUS04-015-06 | Given a question is outside road safety and the vehicle, or asks for medical, legal or competitor advice, or for personal details, when the chat component returns a refusal, then the window shows the tenant's polite refusal in the customer's language, typed or spoken alike; a price, finance or buying question is referred to a salesperson and safety is never tied to a sale. | TC-CUS04-015-P06 (proposed), TC-CUS04-015-E06 (proposed) | Proposed |
| AC-US-CUS04-015-07 | Given a complaint, payment, refund or certificate problem, when the chat component returns the person-needed kind, then the platform shows the tenant's message and the question is not sent to the language model. | TC-CUS04-015-P07 (proposed), TC-CUS04-015-E07 (proposed) | Proposed |
| AC-US-CUS04-015-08 | Given the chat component or a check inside it fails or does not answer, when the platform handles the question, then the question is not answered from the model and the tenant's 'try again' message is shown; nothing unchecked is shown. | TC-CUS04-015-S01 (proposed) | Proposed |
| AC-US-CUS04-015-09 | Given the chat component is slow or failing, when the platform calls it, then the call times out, no provider or internal detail reaches the customer, and repeated calls back off and stop after a stated number. | TC-CUS04-015-S02 (proposed) | Proposed |
| AC-US-CUS04-015-10 | Given a new assistant interface, when the design is reviewed, then a short threat note exists for the assistant (abuse cases: prompt injection, flooding, personal data in questions) and the controls that answer them (gap G8). | TC-CUS04-015-S03 (proposed) | Proposed |
| AC-US-CUS04-015-11 | Given the platform calls the speech service or the chat component, when it needs a key, then the key is read from the secrets store and no key appears in the repository, logs or responses. | TC-CUS04-015-S04 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS04-015-N01 | negative or error | The chat component does not answer in time or fails: the question is not answered from the model and the tenant's try-again message is shown. | Proposed |
| TC-CUS04-015-N02 | negative or error | The chat returns a model answer that was not checked or has no label: it is not shown. | Proposed |
| TC-CUS04-015-N03 | negative or error | The chat code base is delayed: the platform is built against a stub that returns the same fields (risk of the epic); the chat lists its own criteria for the guardrail rules (open point P-11). | Proposed |
| TC-CUS04-015-N04 | negative or error | The interface (fields, kinds, the id for the video) is open point P-2 and is fixed with the chat team (TBD-CUS04-02). | Proposed |
| TC-CUS04-015-V01 | validation | chat answer: all fields present -> show nothing, try-again message | Proposed |
| TC-CUS04-015-W01 | workflow | Journey W7: the steps of the workflow that touch this story (W7 steps s4, s6, s7) | Proposed |

## US-CUS04-016 - Platform turns speech into text with the tenant's speech service and keeps no recording

Type INT | workflow W7 | screens CUS-10

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS04-016-01 | Given the platform calls the speech service, when it needs a key, then the key is read from the secret service and no key appears in the repository, logs or responses. | TC-CUS04-016-S01 (proposed) | Proposed |
| AC-US-CUS04-016-02 | Given a voice clip is received, when the text has been produced or the call has failed, then the clip is deleted and no voice recording exists in storage, logs or backups (FR-025.3). | TC-CUS04-016-S02 (proposed) | Proposed |
| AC-US-CUS04-016-03 | Given a speech clip that contains personal details, when the platform writes logs and records, then no voice recording, name or mobile number is stored and the log lines are masked. | TC-CUS04-016-S03 (proposed) | Proposed |
| AC-US-CUS04-016-04 | Given the device or the tenant has no usable speech service, when the customer taps the microphone, then the answer of the platform lets the avatar say how to allow it or invites the customer to type. | TC-CUS04-016-P01 (proposed), TC-CUS04-016-E01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS04-016-N01 | negative or error | The provider is slow or fails: the call times out, no provider detail reaches the customer and the avatar asks to type. | Proposed |
| TC-CUS04-016-N02 | negative or error | The tenant has no speech provider: the microphone shows as not available and the text box stays ready. | Proposed |
| TC-CUS04-016-N03 | negative or error | The tenant changes provider: no screen changes. | Proposed |
| TC-CUS04-016-V01 | validation | clip: within the checked limits -> refuse | Proposed |
| TC-CUS04-016-W01 | workflow | Journey W7: the steps of the workflow that touch this story (W7 step s3) | Proposed |

