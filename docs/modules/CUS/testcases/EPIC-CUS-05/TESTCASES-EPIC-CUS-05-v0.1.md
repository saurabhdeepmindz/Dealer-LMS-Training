# Test cases - EPIC-CUS-05 (v0.1)

Built by `build_cases.py` from `stories.json` and the tags `@tc` and `@ac` in the test files. Do not edit by hand: change the story or the test and run again.

## Summary

| Item | Count |
|---|---|
| Stories | 9 |
| Acceptance criteria | 41 |
| Criteria with an automated test case | 0 |
| Criteria without one (gap) | 41 |
| Automated test cases found for these stories | 0 |
| Proposed cases (no test yet) | 113 |

Letters (v1.1): per criterion J Jest or Vitest, P pytest, E Playwright (same IDs as the story test plan), S security, C contract; extra cases V validation, N negative or error, W workflow journey, K keyboard.

## US-CUS05-001 - Platform gives the chat the tenant's assistant settings and wording

Type BE | workflow W7 | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS05-001-01 | Given a tenant's language list, when a language is added later, then the assistant offers it for that tenant after its wording and speech mapping are set, with no change for other tenants. | TC-CUS05-001-J01 (proposed), TC-CUS05-001-P01 (proposed) | Proposed |
| AC-US-CUS05-001-02 | Given the tenant's voice conversation length (5 minutes by default), when the customer has used the microphone for that time, then the platform stops accepting speech and typing still works; the length is a tenant setting. | TC-CUS05-001-J02 (proposed), TC-CUS05-001-P02 (proposed) | Proposed |
| AC-US-CUS05-001-03 | Given a fallback answer is shown, when the customer reads it, then it carries the tenant's label (Agent response by default, tenant can change it) and the assistant itself stays labelled AI assistant by default. | TC-CUS05-001-J03 (proposed), TC-CUS05-001-P03 (proposed) | Proposed |
| AC-US-CUS05-001-04 | Given the first tenant has not recorded that it accepts the fallback with its guardrails (OI-009, Q-024), when the tenant is set up, then the fallback stays off for that tenant. | TC-CUS05-001-J04 (proposed), TC-CUS05-001-P04 (proposed) | Proposed |
| AC-US-CUS05-001-05 | Given a signed-in user of one tenant, when they change an id to another tenant's question record or answer, then it is not returned; unanswered questions and the answer log are visible only inside the tenant. | TC-CUS05-001-S01 (proposed) | Proposed |
| AC-US-CUS05-001-06 | Given an answer, a fallback review or a setting change (switch, limit, label), when it happens, then an entry with who, what, when and result is written to the audit log. | TC-CUS05-001-S02 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS05-001-N01 | negative or error | No settings are found for the tenant: the fallback is treated as off and the assistant answers from approved answers only. | Proposed |
| TC-CUS05-001-N02 | negative or error | A setting value is out of range (for example a negative voice length): the change is refused with the standard error and the old value stays. | Proposed |
| TC-CUS05-001-N03 | negative or error | The label is empty: the default Agent response is used. | Proposed |
| TC-CUS05-001-V01 | validation | fallback limit: whole number, 0 or more -> 422 VALIDATION_FAILED with the field | Proposed |
| TC-CUS05-001-V02 | validation | voice length (seconds): whole number from 30 to 1800 (suggested range) -> 422 VALIDATION_FAILED with the field | Proposed |
| TC-CUS05-001-V03 | validation | label: plain text, up to 40 characters (suggested) -> 422 VALIDATION_FAILED with the field | Proposed |
| TC-CUS05-001-W01 | workflow | Journey W7: the steps of the workflow that touch this story (W7 steps s6, s7) | Proposed |

## US-CUS05-002 - Platform decides whether the fallback answer may be used and counts its use per tenant

Type BE | workflow W7 | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS05-002-01 | Given the tenant has switched the fallback off, when no approved answer fits, then no question goes to the language model and the customer is answered only from approved answers. | TC-CUS05-002-J01 (proposed), TC-CUS05-002-P01 (proposed) | Proposed |
| AC-US-CUS05-002-02 | Given the tenant's fallback usage limit (FR-006) is reached, when the next question has no approved answer, then no question goes to the language model; the usage count is per tenant and not shared with other tenants. | TC-CUS05-002-J02 (proposed), TC-CUS05-002-P02 (proposed) | Proposed |
| AC-US-CUS05-002-03 | Given a tenant's fallback usage limit and a request rate beyond the stated rate, when a question is sent, then the fallback is not called past the limit and the request is limited with the standard error. | TC-CUS05-002-S01 (proposed) | Proposed |
| AC-US-CUS05-002-04 | Given an error inside the answer check or the settings lookup, when the question is handled, then the fallback is not used and the tenant's refusal message is shown, never an unchecked answer. | TC-CUS05-002-S02 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS05-002-N01 | negative or error | The settings or the count cannot be read (an error): the answer is not allowed, the tenant's refusal message is shown and no unchecked answer is given. | Proposed |
| TC-CUS05-002-N02 | negative or error | Two questions arrive at the same moment at the last unit of the limit: only one is allowed. | Proposed |
| TC-CUS05-002-N03 | negative or error | The limit is reached during a session: the next question is answered only from approved answers and the session carries on. | Proposed |
| TC-CUS05-002-V01 | validation | tenant: from the session only -> refuse the call | Proposed |
| TC-CUS05-002-W01 | workflow | Journey W7: the steps of the workflow that touch this story (W7 step s6) | Proposed |

## US-CUS05-003 - Platform turns a customer's speech into text and discards the clip

Type BE | workflow W7 | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS05-003-01 | Given the platform receives a speech clip in English, Hindi or Hinglish, when it is processed (API-AST-04 (US-CUS04-004)), then the platform returns the text and the answer is given back as text and speech in the customer's language (Hinglish handling: open point P-2). | TC-CUS05-003-J01 (proposed), TC-CUS05-003-P01 (proposed) | Proposed |
| AC-US-CUS05-003-02 | Given a speech clip has been turned into text or the call has failed, when processing ends, then no voice recording is stored anywhere. | TC-CUS05-003-J02 (proposed), TC-CUS05-003-P02 (proposed) | Proposed |
| AC-US-CUS05-003-03 | Given speech is not available (no keys, service down, or no microphone), when the customer opens the assistant, then text input works and the customer loses no progress. | TC-CUS05-003-J03 (proposed), TC-CUS05-003-P03 (proposed) | Proposed |
| AC-US-CUS05-003-04 | Given the tenant's voice conversation length (5 minutes by default), when the customer has used the microphone for that time, then the platform stops accepting speech and typing still works; the length is a tenant setting. | TC-CUS05-003-J04 (proposed), TC-CUS05-003-P04 (proposed) | Proposed |
| AC-US-CUS05-003-05 | Given a speech clip, a typed question or a stored record, when it is read from storage or from a log line, then no voice recording, name or mobile number is present and sensitive fields are masked. | TC-CUS05-003-S01 (proposed) | Proposed |
| AC-US-CUS05-003-06 | Given a speech clip that is of the wrong type, too long or too large, when it is sent, then it is refused with the standard error and nothing is kept. | TC-CUS05-003-S02 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS05-003-N01 | negative or error | The clip is empty or longer than the limit: nothing is sent as a question and the standard error is returned. | Proposed |
| TC-CUS05-003-N02 | negative or error | The clip is of the wrong type or too large: it is refused with the standard error and nothing is kept. | Proposed |
| TC-CUS05-003-N03 | negative or error | The speech service is slow or fails: the call times out and the customer is offered typing. | Proposed |
| TC-CUS05-003-N04 | negative or error | A Hinglish clip: it is sent to the speech service as Hindi or English according to the tenant's mapping; the answer language follows the screen language (open point P-2). | Proposed |
| TC-CUS05-003-V01 | validation | clip type: audio types the speech service accepts (suggested: the types the window records) -> 422 VALIDATION_FAILED, nothing kept | Proposed |
| TC-CUS05-003-V02 | validation | clip length: not longer than the tenant's spoken question length (30 s default) -> 422 VALIDATION_FAILED, nothing kept | Proposed |
| TC-CUS05-003-V03 | validation | clip size: within the size limit of the route (suggested limit to be set with the speech provider) -> 413 standard error, nothing kept | Proposed |
| TC-CUS05-003-W01 | workflow | Journey W7: the steps of the workflow that touch this story (W7 steps s2, s3) | Proposed |

## US-CUS05-004 - Tenant's own speech service delivers speech to text and text to speech

Type INT | workflow W7 | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS05-004-01 | Given the tenant has its own speech keys, when speech is used, then the platform uses that tenant's keys and its own speech mapping, and another tenant's keys are never used. | TC-CUS05-004-P01 (proposed), TC-CUS05-004-E01 (proposed) | Proposed |
| AC-US-CUS05-004-02 | Given the tenant's speech keys and language-model keys, when the repository, build images and logs are scanned, then no key is found; keys are read per tenant from the secrets store. | TC-CUS05-004-S01 (proposed) | Proposed |
| AC-US-CUS05-004-03 | Given a slow or failing speech service, language model or chat component, when the platform calls it, then the call times out, retries back off and stop, a breaker holds further calls, and no provider detail reaches the customer. | TC-CUS05-004-S02 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS05-004-N01 | negative or error | The tenant has no speech keys: the adapter answers speech-not-available and no call is made. | Proposed |
| TC-CUS05-004-N02 | negative or error | The tenant switches to another speech service: calls go through it with no change to any screen. | Proposed |
| TC-CUS05-004-N03 | negative or error | The service is slow: the call times out and the customer is offered typing. | Proposed |
| TC-CUS05-004-N04 | negative or error | A language is added for a tenant: only that tenant's mapping changes. | Proposed |
| TC-CUS05-004-V01 | validation | tenant keys: present for the tenant -> answer speech-not-available, no call made | Proposed |
| TC-CUS05-004-W01 | workflow | Journey W7: the steps of the workflow that touch this story (W7 step s3) | Proposed |

## US-CUS05-005 - Platform hands the question to the chat component and takes back the answer

Type INT | workflow W7 | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS05-005-01 | Given an approved answer exists for the question, when the chat component answers, then it returns the approved answer and its video id and never a model answer. | TC-CUS05-005-P01 (proposed), TC-CUS05-005-E01 (proposed) | Proposed |
| AC-US-CUS05-005-02 | Given no approved answer exists and the tenant has switched the fallback on, when the chat component answers, then a language model may answer; it never guesses or invents safety advice, and when it cannot answer it says plainly that it cannot help. | TC-CUS05-005-P02 (proposed), TC-CUS05-005-E02 (proposed) | Proposed |
| AC-US-CUS05-005-03 | Given the chat component answers by language model, when the question is outside road safety and the vehicle, then the chat component returns a refusal and the platform shows the tenant's polite message; the model's answer uses only the tenant's approved content as its source, not its general knowledge. | TC-CUS05-005-P03 (proposed), TC-CUS05-005-E03 (proposed) | Proposed |
| AC-US-CUS05-005-04 | Given a caller without a signed-in session, when they call an assistant operation or read unanswered questions, then the server refuses with the standard error and writes a security-log entry. | TC-CUS05-005-S01 (proposed) | Proposed |
| AC-US-CUS05-005-05 | Given a slow or failing speech service, language model or chat component, when the platform calls it, then the call times out, retries back off and stop, a breaker holds further calls, and no provider detail reaches the customer. | TC-CUS05-005-S02 (proposed) | Proposed |
| AC-US-CUS05-005-06 | Given a failure, when the server answers, then the body is the standard failure body without stack, provider name or key. | TC-CUS05-005-S03 (proposed) | Proposed |
| AC-US-CUS05-005-07 | Given the assistant interface, when the design is reviewed, then a threat note for the assistant exists (gap G8). | TC-CUS05-005-S04 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS05-005-N01 | negative or error | The chat component is slow or fails: the call times out, a breaker holds further calls and the customer sees the tenant's refusal message, never an unchecked answer. | Proposed |
| TC-CUS05-005-N02 | negative or error | The chat returns something the platform cannot read: it is treated as an error, not shown. | Proposed |
| TC-CUS05-005-N03 | negative or error | The caller has no signed-in session: the operation is refused with the standard error and a security-log entry. | Proposed |
| TC-CUS05-005-N04 | negative or error | Two sends of the same question with the same Idempotency-Key: one answer log entry and one count increase. | Proposed |
| TC-CUS05-005-V01 | validation | question text: plain text, up to 300 characters (as API-AST-03 (US-CUS04-003)) -> 422 VALIDATION_FAILED with the field | Proposed |
| TC-CUS05-005-V02 | validation | language: en or hi -> 422 VALIDATION_FAILED with the field | Proposed |
| TC-CUS05-005-W01 | workflow | Journey W7: the steps of the workflow that touch this story (W7 steps s4, s5, s6, s7) | Proposed |

## US-CUS05-006 - Platform records a question with no approved answer, without personal details

Type BE | workflow W7 | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS05-006-01 | Given a question has no approved answer, when the answer is given (or refused), then the platform stores one record with the question text, the dealer and the date and no personal details, and the content owner sees it with its count and the action Create approved answer (FR-046); the dealer console follows later (FR-040). | TC-CUS05-006-J01 (proposed), TC-CUS05-006-P01 (proposed) | Proposed |
| AC-US-CUS05-006-02 | Given the same question text is asked again, when the record is stored, then the count of that record increases and no second record is made. (How questions are grouped: open point P-5.) | TC-CUS05-006-J02 (proposed), TC-CUS05-006-P02 (proposed) | Proposed |
| AC-US-CUS05-006-03 | Given a caller without a signed-in session, when they call an assistant operation or read unanswered questions, then the server refuses with the standard error and writes a security-log entry. | TC-CUS05-006-S01 (proposed) | Proposed |
| AC-US-CUS05-006-04 | Given a signed-in user of one tenant, when they change an id to another tenant's question record or answer, then it is not returned; unanswered questions and the answer log are visible only inside the tenant. | TC-CUS05-006-S02 (proposed) | Proposed |
| AC-US-CUS05-006-05 | Given a speech clip, a typed question or a stored record, when it is read from storage or from a log line, then no voice recording, name or mobile number is present and sensitive fields are masked. | TC-CUS05-006-S03 (proposed) | Proposed |
| AC-US-CUS05-006-06 | Given a question or label that contains hostile strings or markup, when it is stored, shown to the content owner or shown to the customer, then it is plain text and no query or script runs. | TC-CUS05-006-S04 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS05-006-N01 | negative or error | The question holds a name or a mobile number: the stored record has none. | Proposed |
| TC-CUS05-006-N02 | negative or error | The same question is asked many times: the one record counts it; no second record. | Proposed |
| TC-CUS05-006-N03 | negative or error | The question text carries markup or hostile strings: it is stored as plain text and nothing runs when it is shown. | Proposed |
| TC-CUS05-006-N04 | negative or error | The caller has no session: the read is refused and a security-log entry is written. | Proposed |
| TC-CUS05-006-V01 | validation | question text: plain text, up to 300 characters -> 422 VALIDATION_FAILED, nothing stored | Proposed |
| TC-CUS05-006-W01 | workflow | Journey W7: the steps of the workflow that touch this story (W7 step s8) | Proposed |

## US-CUS05-007 - Platform logs every answer with its source for audit

Type BE | workflow W7 | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS05-007-01 | Given any answer is given, when it is shown, then the answer log holds the question, the version of the approved answer or the model used, and the time. | TC-CUS05-007-J01 (proposed), TC-CUS05-007-P01 (proposed) | Proposed |
| AC-US-CUS05-007-02 | Given a signed-in user of one tenant, when they change an id to another tenant's question record or answer, then it is not returned; unanswered questions and the answer log are visible only inside the tenant. | TC-CUS05-007-S01 (proposed) | Proposed |
| AC-US-CUS05-007-03 | Given a speech clip, a typed question or a stored record, when it is read from storage or from a log line, then no voice recording, name or mobile number is present and sensitive fields are masked. | TC-CUS05-007-S02 (proposed) | Proposed |
| AC-US-CUS05-007-04 | Given the same question sent twice, when the second arrives, then it has no second effect: one answer log entry and one count increase. | TC-CUS05-007-S03 (proposed) | Proposed |
| AC-US-CUS05-007-05 | Given an answer, a fallback review or a setting change (switch, limit, label), when it happens, then an entry with who, what, when and result is written to the audit log. | TC-CUS05-007-S04 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS05-007-N01 | negative or error | The log cannot be written: the failure is raised for the operators; the customer still gets the answer (suggested) and the gap is logged. | Proposed |
| TC-CUS05-007-N02 | negative or error | The question holds personal details: they are masked in the entry. | Proposed |
| TC-CUS05-007-N03 | negative or error | A repeat of the same question and key: one entry only. | Proposed |
| TC-CUS05-007-V01 | validation | answer kind: approved, fallback or refusal -> entry refused, failure logged | Proposed |
| TC-CUS05-007-W01 | workflow | Journey W7: the steps of the workflow that touch this story (W7 steps s5, s7) | Proposed |

## US-CUS05-008 - Safety team reviews fallback answers and marks them unsafe or approves them

Type BE | workflow W7 | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS05-008-01 | Given a fallback answer has been shown, when the safety team looks, then it is flagged for review with its question; a reviewed answer can be marked unsafe or made an approved answer (admin screens: phase 2). | TC-CUS05-008-J01 (proposed), TC-CUS05-008-P01 (proposed) | Proposed |
| AC-US-CUS05-008-02 | Given a content owner or safety reviewer action (mark unsafe, make approved answer), when someone without that role tries it, then it is refused and logged. | TC-CUS05-008-S01 (proposed) | Proposed |
| AC-US-CUS05-008-03 | Given a fallback answer waiting for review, when a person who is not the named reviewer tries to act on it, then it is refused and logged. | TC-CUS05-008-S02 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS05-008-N01 | negative or error | A person without the role tries to mark an answer: it is refused and logged. | Proposed |
| TC-CUS05-008-N02 | negative or error | A person who is not the named reviewer tries to act on it: it is refused and logged. | Proposed |
| TC-CUS05-008-N03 | negative or error | The answer was already reviewed: a second decision with another key is refused with the conflict error. | Proposed |
| TC-CUS05-008-N04 | negative or error | A question that has no named reviewer yet: it waits in the queue as unassigned. | Proposed |
| TC-CUS05-008-V01 | validation | decision: unsafe or approved-answer -> 422 VALIDATION_FAILED with the field | Proposed |
| TC-CUS05-008-W01 | workflow | Journey W7: the steps of the workflow that touch this story (W7 step s7) | Proposed |

## US-CUS05-009 - Content owner and safety team audit the answers before launch

Type INT | workflow W7 | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS05-009-01 | Given the answer audit before launch, when answers are sampled, including fallback answers, then at least 98 percent are correct and none is unsafe; the sample and the result are kept. | TC-CUS05-009-P01 (proposed), TC-CUS05-009-E01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS05-009-N01 | negative or error | Not enough answers exist in the log yet: the audit uses test questions through the stand-in chat. | Proposed |
| TC-CUS05-009-N02 | negative or error | A sampled answer holds personal details: it is masked before the sheet is made. | Proposed |
| TC-CUS05-009-W01 | workflow | Journey W7: the steps of the workflow that touch this story (W7 steps s5, s7) | Proposed |

