# Test cases - EPIC-CNT-03 (v0.1)

Built by `build_cases.py` from `stories.json` and the tags `@tc` and `@ac` in the test files. Do not edit by hand: change the story or the test and run again.

## Summary

| Item | Count |
|---|---|
| Stories | 11 |
| Acceptance criteria | 60 |
| Criteria with an automated test case | 0 |
| Criteria without one (gap) | 60 |
| Automated test cases found for these stories | 0 |
| Proposed cases (no test yet) | 177 |

Letters (v1.1): per criterion J Jest or Vitest, P pytest, E Playwright (same IDs as the story test plan), S security, C contract; extra cases V validation, N negative or error, W workflow journey, K keyboard.

## US-CNT03-001 - Platform lists the approved answers of a tenant (phase 1)

Type BE | workflow W13 | screens TEN-31

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CNT03-001-01 | Given a signed-in Tenant Administrator or Content Owner, when the page loads (API-CNT-18 with API-SET-05 (US-TEN01-006), owned in EPIC-TEN-01), then the approved answers of that tenant only are returned, with the assistant name, picture, labels, switch, monthly limit and usage returned by API-SET-05 (US-TEN01-006). | TC-CNT03-001-J01 (proposed), TC-CNT03-001-P01 (proposed) | Proposed |
| AC-US-CNT03-001-02 | Given two tenants, when the Tenant Administrator of one lists answers (API-CNT-18), then no answer of the other tenant is in the list or can be opened by its ID. | TC-CNT03-001-J02 (proposed), TC-CNT03-001-P02 (proposed) | Proposed |
| AC-US-CNT03-001-03 | Given the answer base, when it holds hundreds of answers, then the list is paged and can be searched and sorted by the API without the page failing (target: 150 in phase 1, growing to 400). | TC-CNT03-001-J03 (proposed), TC-CNT03-001-P03 (proposed) | Proposed |
| AC-US-CNT03-001-04 | Given an answer, when a video exists for a language, then the list shows which languages have a video; an answer with no video in a language is shown as such so the Content Owner can see the gap (API-CNT-18 with API-CNT-25 (US-CNT04-001)). | TC-CNT03-001-J04 (proposed), TC-CNT03-001-P04 (proposed) | Proposed |
| AC-US-CNT03-001-05 | Given a Content Owner or Tenant Administrator of tenant A, when they call any approved-answer or assistant-settings operation with an ID of tenant B, then the record is not returned or changed. | TC-CNT03-001-S01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CNT03-001-N01 | negative or error | An id of another tenant is not in the list and cannot be opened by id. | Proposed |
| TC-CNT03-001-N02 | negative or error | A page above the maximum or a request over the rate limit is limited with the standard error. | Proposed |
| TC-CNT03-001-N03 | negative or error | A sort or filter name that is not on the list is refused. | Proposed |
| TC-CNT03-001-V01 | validation | status, topic, language: values on the list -> 422 VALIDATION_FAILED | Proposed |
| TC-CNT03-001-V02 | validation | sort: allow-list -> 422 VALIDATION_FAILED | Proposed |
| TC-CNT03-001-V03 | validation | limit: 1 to 100 -> 422 VALIDATION_FAILED | Proposed |
| TC-CNT03-001-W01 | workflow | Journey W13: the steps of the workflow that touch this story (W13 step s2) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CNT03-001-C18 | API-CNT-18 | pytest | Proposed |

## US-CNT03-002 - Platform adds, edits and publishes an approved answer (phase 1)

Type BE | workflow W13 | screens TEN-31

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CNT03-002-01 | Given a new approved answer, when it is created (API-CNT-19), then it needs a customer question, an English answer, and at least one language; it is stored for the caller's tenant with the state Draft or In review as chosen, and the person and date are recorded. | TC-CNT03-002-J01 (proposed), TC-CNT03-002-P01 (proposed) | Proposed |
| AC-US-CNT03-002-02 | Given an answer text shorter than 10 characters, when it is saved, then the API refuses it and names the field. | TC-CNT03-002-J02 (proposed), TC-CNT03-002-P02 (proposed) | Proposed |
| AC-US-CNT03-002-03 | Given an answer with no Hindi text, when a user asks to publish it (API-CNT-20), then the API refuses with a message that the Hindi answer is missing; saving it as a draft is allowed. | TC-CNT03-002-J03 (proposed), TC-CNT03-002-P03 (proposed) | Proposed |
| AC-US-CNT03-002-04 | Given an answer in the state Draft, In review or Retired, when the chat adapter asks for answers, then that answer is not returned; only answers in the state Approved or Published of the same tenant are returned. | TC-CNT03-002-J04 (proposed), TC-CNT03-002-P04 (proposed) | Proposed |
| AC-US-CNT03-002-05 | Given an approved answer, when a topic is chosen from the tenant's topic list (API-CNT-19, API-CNT-20), then the topic is stored with the answer; a topic that is not in the tenant's list is refused; the tenant can add a topic at any time. | TC-CNT03-002-J05 (proposed), TC-CNT03-002-P05 (proposed) | Proposed |
| AC-US-CNT03-002-06 | Given an answer, when it is marked as a suggested question of the avatar window (API-CNT-29 (US-CNT04-004)), then the mark is stored; the limit of 8 and the order are kept by EPIC-CNT-04. | TC-CNT03-002-J06 (proposed), TC-CNT03-002-P06 (proposed) | Proposed |
| AC-US-CNT03-002-07 | Given a Content Owner or Tenant Administrator of tenant A, when they call any approved-answer or assistant-settings operation with an ID of tenant B, then the record is not returned or changed. | TC-CNT03-002-S01 (proposed) | Proposed |
| AC-US-CNT03-002-08 | Given a role that is not Tenant Administrator or Content Owner (or a Dealer Administrator), when it calls API-SET-06 (US-TEN01-006) or API-CNT-19, then the call is refused and logged, even if the button is hidden. | TC-CNT03-002-S02 (proposed) | Proposed |
| AC-US-CNT03-002-09 | Given a question or answer text with markup or script, when it is saved and shown in the table or the customer chat, then it is shown as plain text. | TC-CNT03-002-S03 (proposed) | Proposed |
| AC-US-CNT03-002-10 | Given a wrong type, length or range in any field (name over 20 characters, limit not a number), when it is sent, then the API refuses it with the standard error. | TC-CNT03-002-S04 (proposed) | Proposed |
| AC-US-CNT03-002-11 | Given an answer in a state, when a change that is not an allowed step is asked (for example Retired to Published without review), then it is refused and the state is unchanged. | TC-CNT03-002-S05 (proposed) | Proposed |
| AC-US-CNT03-002-12 | Given a save sent twice by a double click, when the second arrives, then it has no second effect. | TC-CNT03-002-S06 (proposed) | Proposed |
| AC-US-CNT03-002-13 | Given any change to an answer, a label, the switch, the limit or a waiting message, when it is saved, then the audit log records who, what, when and the old and new value; no secret is in the entry. | TC-CNT03-002-S07 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CNT03-002-N01 | negative or error | A state step that is not allowed (for example Retired to Approved without review) is refused and the state stays. | Proposed |
| TC-CNT03-002-N02 | negative or error | A role that is not Content Owner or Tenant Administrator is refused and logged. | Proposed |
| TC-CNT03-002-N03 | negative or error | A double click or repeat has no second effect. | Proposed |
| TC-CNT03-002-N04 | negative or error | Script or markup in the question or answer is stored and shown as plain text. | Proposed |
| TC-CNT03-002-N05 | negative or error | A person cannot approve their own draft; the Content Owner publishes and the safety team signs off through a named reviewer (open point P-2). | Proposed |
| TC-CNT03-002-V01 | validation | question.en: 3 to 300, required -> 422 names the field | Proposed |
| TC-CNT03-002-V02 | validation | text.en: 10 to 1000, required -> 422 names the field | Proposed |
| TC-CNT03-002-V03 | validation | topic: in the tenant's list -> 422 names the field | Proposed |
| TC-CNT03-002-V04 | validation | status step: allowed steps only -> 409 CONFLICT | Proposed |
| TC-CNT03-002-W01 | workflow | Journey W13: the steps of the workflow that touch this story (W13 step s3) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CNT03-002-C19 | API-CNT-19 | pytest | Proposed |
| TC-CNT03-002-C20 | API-CNT-20 | pytest | Proposed |

## US-CNT03-003 - Platform retires an approved answer and keeps its history (phase 1)

Type BE | workflow W13 | screens TEN-31

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CNT03-003-01 | Given a user deletes an answer (API-CNT-21), when it was used before, then it is retired so that the history of answers given stays readable; it is no longer returned to the chat (to confirm, P-4). | TC-CNT03-003-J01 (proposed), TC-CNT03-003-P01 (proposed) | Proposed |
| AC-US-CNT03-003-02 | Given a Content Owner or Tenant Administrator of tenant A, when they call any approved-answer or assistant-settings operation with an ID of tenant B, then the record is not returned or changed. | TC-CNT03-003-S01 (proposed) | Proposed |
| AC-US-CNT03-003-03 | Given any change to an answer, a label, the switch, the limit or a waiting message, when it is saved, then the audit log records who, what, when and the old and new value; no secret is in the entry. | TC-CNT03-003-S02 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CNT03-003-N01 | negative or error | An answer of another tenant gets the same answer as an unknown id. | Proposed |
| TC-CNT03-003-N02 | negative or error | A role that may not change answers is refused and logged. | Proposed |
| TC-CNT03-003-V01 | validation | answerId: an answer of the tenant -> 404 standard error | Proposed |
| TC-CNT03-003-W01 | workflow | Journey W13: the steps of the workflow that touch this story (W13 step s4) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CNT03-003-C21 | API-CNT-21 | pytest | Proposed |

## US-CNT03-004 - Platform lists the questions the assistant could not answer (phase 1)

Type BE | workflow W7 | screens CNT-32

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CNT03-004-01 | Given a Content Owner, when the page loads (API-CNT-22), then the Unanswered tab lists, for the tenant only, each question that had no approved answer with how many times it was asked, the last date and the dealer, and shows the count on the tab. | TC-CNT03-004-J01 (proposed), TC-CNT03-004-P01 (proposed) | Proposed |
| AC-US-CNT03-004-02 | Given the dealer and period filters, when a dealer or period is chosen, then only records of that dealer and period are returned (API-CNT-22); the default is all dealers and the last 30 days. | TC-CNT03-004-J02 (proposed), TC-CNT03-004-P02 (proposed) | Proposed |
| AC-US-CNT03-004-03 | Given a user from another tenant, when they list or act on unanswered items (API-CNT-22 to API-CNT-24), then they get nothing from this tenant. | TC-CNT03-004-S01 (proposed) | Proposed |
| AC-US-CNT03-004-04 | Given a rider question that contains a phone number or name, when it is stored and shown in the list or the log, then the personal value is masked and no customer name is shown. | TC-CNT03-004-S02 (proposed) | Proposed |
| AC-US-CNT03-004-05 | Given question text with markup or script, when it is listed on the page, then it is shown as plain text. | TC-CNT03-004-S03 (proposed) | Proposed |
| AC-US-CNT03-004-06 | Given a sort or filter name that is not on the allowed list, when it is sent, then it is refused. | TC-CNT03-004-S04 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CNT03-004-N01 | negative or error | A question that contains a phone number or a name is masked and no customer name is shown. | Proposed |
| TC-CNT03-004-N02 | negative or error | Script or markup in a question is returned as plain text. | Proposed |
| TC-CNT03-004-N03 | negative or error | A sort or filter name that is not on the list is refused. | Proposed |
| TC-CNT03-004-N04 | negative or error | A user of another tenant gets nothing. | Proposed |
| TC-CNT03-004-V01 | validation | tab: unanswered or modelAnswers -> 422 names the field | Proposed |
| TC-CNT03-004-V02 | validation | days: 1, 7 or 30 -> 422 names the field | Proposed |
| TC-CNT03-004-V03 | validation | sort: allow-list -> 422 VALIDATION_FAILED | Proposed |
| TC-CNT03-004-W01 | workflow | Journey W7: the steps of the workflow that touch this story (W7 step s8) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CNT03-004-C22 | API-CNT-22 | pytest | Proposed |

## US-CNT03-005 - Platform turns an unanswered question into a draft answer or flags a model answer (phase 1)

Type BE | workflow W7 | screens CNT-32

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CNT03-005-01 | Given Add as approved answer, when the Content Owner saves English text of at least 10 characters (API-CNT-23), then a draft approved answer is created, linked to the question, and it is not returned to the chat until it is reviewed and published. | TC-CNT03-005-J01 (proposed), TC-CNT03-005-P01 (proposed) | Proposed |
| AC-US-CNT03-005-02 | Given a draft with no Hindi text, when a user tries to publish it, then the API refuses it; Hindi riders do not receive the answer. | TC-CNT03-005-J02 (proposed), TC-CNT03-005-P02 (proposed) | Proposed |
| AC-US-CNT03-005-03 | Given Not relevant, when it is chosen for a question (API-CNT-23), then the record leaves the Unanswered list and stays stored with who and when. | TC-CNT03-005-J03 (proposed), TC-CNT03-005-P03 (proposed) | Proposed |
| AC-US-CNT03-005-04 | Given Flag for safety review on a language-model answer (API-CNT-24), when it is saved, then the answer is marked Flagged (shown in red), stays in the list and a Remove flag action is shown; no e-mail is sent in the first release (C-D7, to confirm, P-6). | TC-CNT03-005-J04 (proposed), TC-CNT03-005-P04 (proposed) | Proposed |
| AC-US-CNT03-005-05 | Given a language-model answer, when Add as approved answer is used, then the same draft is created as for an unanswered question. | TC-CNT03-005-J05 (proposed), TC-CNT03-005-P05 (proposed) | Proposed |
| AC-US-CNT03-005-06 | Given a user from another tenant, when they list or act on unanswered items (API-CNT-22 to API-CNT-24), then they get nothing from this tenant. | TC-CNT03-005-S01 (proposed) | Proposed |
| AC-US-CNT03-005-07 | Given a role that is not Content Owner, Tenant Administrator or Platform Administrator, when it calls API-CNT-23 or API-CNT-24, then the call is refused and logged. | TC-CNT03-005-S02 (proposed) | Proposed |
| AC-US-CNT03-005-08 | Given an item already resolved or flagged, when the same action is sent again, then it has no second effect and the status does not change. | TC-CNT03-005-S03 (proposed) | Proposed |
| AC-US-CNT03-005-09 | Given add as answer, not relevant, flag or remove flag, when it is done, then the audit log records who, what and when. | TC-CNT03-005-S04 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CNT03-005-N01 | negative or error | The same action sent again on an item already resolved or flagged has no second effect and the status does not change. | Proposed |
| TC-CNT03-005-N02 | negative or error | A role that is not Content Owner, Tenant Administrator or Platform Administrator is refused and logged. | Proposed |
| TC-CNT03-005-N03 | negative or error | A flag sent twice by a double click stores one flag. | Proposed |
| TC-CNT03-005-V01 | validation | action: addAsAnswer or notRelevant -> 422 names the field | Proposed |
| TC-CNT03-005-V02 | validation | text.en: 10 to 1000 when addAsAnswer -> 422 names the field | Proposed |
| TC-CNT03-005-V03 | validation | flagged: boolean -> 422 names the field | Proposed |
| TC-CNT03-005-W01 | workflow | Journey W7: the steps of the workflow that touch this story (W7 step s8) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CNT03-005-C23 | API-CNT-23 | pytest | Proposed |
| TC-CNT03-005-C24 | API-CNT-24 | pytest | Proposed |

## US-CNT03-006 - Platform gives the chat its content and takes back unanswered questions (phase 1)

Type BE | workflow W7 | screens TEN-31, CNT-32

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CNT03-006-01 | Given a record sent by the chat for a question with no approved answer, when the same question (after matching) arrives again, then the count of times asked goes up by one and the last date is updated; no second row is made. | TC-CNT03-006-J01 (proposed), TC-CNT03-006-P01 (proposed) | Proposed |
| AC-US-CNT03-006-02 | Given the chat adapter asks for the signed-in session's content, when it is called, then it gets the session language, the assistant name and labels, the switch and limit state, and only approved answers of the session's tenant; and it can send back the answer text, the answer video id, the fallback flag and the unanswered-question record. | TC-CNT03-006-J02 (proposed), TC-CNT03-006-P02 (proposed) | Proposed |
| AC-US-CNT03-006-03 | Given a call from the chat to the platform adapter, when it has no valid signature or session of a tenant, then it is refused; an old or repeated call is refused. | TC-CNT03-006-S01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CNT03-006-N01 | negative or error | A call for another tenant's content is refused. | Proposed |
| TC-CNT03-006-N02 | negative or error | A question with a phone number or a name is masked when stored. | Proposed |
| TC-CNT03-006-N03 | negative or error | The chat's own behaviour (matching, language model, window) is not built here. | Proposed |
| TC-CNT03-006-V01 | validation | signature and time: valid and not repeated -> call refused | Proposed |
| TC-CNT03-006-V02 | validation | session: a valid session of a tenant -> call refused | Proposed |
| TC-CNT03-006-W01 | workflow | Journey W7: the steps of the workflow that touch this story (W7 step s4) | Proposed |

## US-CNT03-007 - Platform keeps the vehicle models of a tenant (phase 1)

Type BE | workflow W13 | screens TEN-31

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CNT03-007-01 | Given a vehicle model is created (contract operation to be added, P-5), when it is saved, then it holds the model name, a main picture, hotspots (position and text) and explanation text in each language of the tenant, and the state Draft or Published. | TC-CNT03-007-J01 (proposed), TC-CNT03-007-P01 (proposed) | Proposed |
| AC-US-CNT03-007-02 | Given a model in the state Draft, when the customer module asks for models, then only Published models of the tenant are returned. | TC-CNT03-007-J02 (proposed), TC-CNT03-007-P02 (proposed) | Proposed |
| AC-US-CNT03-007-03 | Given a customer, when the module matches their model, then the match uses the tenant's Customer ID file (FR-053, later) or the model the customer chooses; until the file exists only the customer's choice is used. | TC-CNT03-007-J03 (proposed), TC-CNT03-007-P03 (proposed) | Proposed |
| AC-US-CNT03-007-04 | Given a picture file for a vehicle model, when it is uploaded, then type is checked by content, size is limited and an unsafe file is refused. | TC-CNT03-007-S01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CNT03-007-N01 | negative or error | A model of another tenant is never returned. | Proposed |
| TC-CNT03-007-N02 | negative or error | A picture of the wrong type or damaged is refused. | Proposed |
| TC-CNT03-007-V01 | validation | picture: type by content, size within the limit -> refused with the reason | Proposed |
| TC-CNT03-007-V02 | validation | state: Draft or Published -> refused | Proposed |
| TC-CNT03-007-W01 | workflow | Journey W13: the steps of the workflow that touch this story (W13 step s2) | Proposed |

## US-CNT03-008 - Platform loads the answers and vehicle data of a tenant from the template (phase 1)

Type BE | workflow W13 | screens TEN-31

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CNT03-008-01 | Given FR-046.4, when a tenant is set up, then all approved answers and vehicle data are per tenant, come from the customer or its agency through the loading template (API-CNT-33 (US-CNT02-004) for the question bank; the answer template is to be agreed, P-7) and the platform provider loads only sample content for the MVP. | TC-CNT03-008-J01 (proposed), TC-CNT03-008-P01 (proposed) | Proposed |
| AC-US-CNT03-008-02 | Given a tenant in phase 1, when the vehicle models are loaded, then six models supplied by the tenant are kept; further models can be added later. | TC-CNT03-008-J02 (proposed), TC-CNT03-008-P02 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CNT03-008-N01 | negative or error | A wrong row or file undoes the whole load. | Proposed |
| TC-CNT03-008-N02 | negative or error | Content of one tenant is never visible to another. | Proposed |
| TC-CNT03-008-V01 | validation | template rows: agreed columns, readable -> the whole load is refused with the row | Proposed |
| TC-CNT03-008-W01 | workflow | Journey W13: the steps of the workflow that touch this story (W13 step s1) | Proposed |

## US-CNT03-009 - Platform applies the assistant settings rules that the settings page needs (phase 1)

Type BE | workflow W13 | screens TEN-31

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CNT03-009-01 | Given the language-model switch is turned off (API-SET-06 (US-TEN01-006)), when it is saved, then the switch state is stored, the monthly limit is kept but not applied, and the chat adapter reports the fallback as off; the page shows the limit field and usage bar greyed out. | TC-CNT03-009-J01 (proposed), TC-CNT03-009-P01 (proposed) | Proposed |
| AC-US-CNT03-009-02 | Given the switch is on and the monthly usage equals the limit, when the page loads, then it shows 'Monthly limit reached' with the reset date and the chat adapter reports that the fallback is not available until the reset. | TC-CNT03-009-J02 (proposed), TC-CNT03-009-P02 (proposed) | Proposed |
| AC-US-CNT03-009-03 | Given the two labels (approved answers and language-model answers), when they are the same text, then the save is refused with the message that the two labels must be different. | TC-CNT03-009-J03 (proposed), TC-CNT03-009-P03 (proposed) | Proposed |
| AC-US-CNT03-009-04 | Given the monthly usage limit field, when a value outside 100 to 100,000 or not a whole number is saved, then the API refuses it; the limit may not go above the limit that the Platform Administrator set for the tenant (API-PLT-11 (US-TNT02-003)). | TC-CNT03-009-J04 (proposed), TC-CNT03-009-P04 (proposed) | Proposed |
| AC-US-CNT03-009-05 | Given a wrong type, length or range in any field (name over 20 characters, limit not a number), when it is sent, then the API refuses it with the standard error. | TC-CNT03-009-S01 (proposed) | Proposed |
| AC-US-CNT03-009-06 | Given a picture that is the wrong type by content, too large or damaged, when it is uploaded for the assistant, then it is refused (API-FIL-01 (US-CNT01-005), API-FIL-02 (US-CNT01-005)). | TC-CNT03-009-S02 (proposed) | Proposed |
| AC-US-CNT03-009-07 | Given a save sent twice by a double click, when the second arrives, then it has no second effect. | TC-CNT03-009-S03 (proposed) | Proposed |
| AC-US-CNT03-009-08 | Given any change to an answer, a label, the switch, the limit or a waiting message, when it is saved, then the audit log records who, what, when and the old and new value; no secret is in the entry. | TC-CNT03-009-S04 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CNT03-009-N01 | negative or error | A role other than Tenant Administrator or Content Owner is refused and logged. | Proposed |
| TC-CNT03-009-N02 | negative or error | A limit above the ceiling needs a limit-change request (API-SET-09 (US-TNT02-008)). | Proposed |
| TC-CNT03-009-V01 | validation | label A and B: different -> 422 VALIDATION_FAILED | Proposed |
| TC-CNT03-009-V02 | validation | monthly limit: whole number 100 to 100,000 and within the ceiling -> 422 VALIDATION_FAILED | Proposed |
| TC-CNT03-009-V03 | validation | assistant name: up to 20 characters -> 422 VALIDATION_FAILED | Proposed |
| TC-CNT03-009-V04 | validation | picture: square, at least 256 pixels, type by content -> 422 with the reason | Proposed |
| TC-CNT03-009-W01 | workflow | Journey W13: the steps of the workflow that touch this story (W13 step s2) | Proposed |

## US-CNT03-010 - Tenant Administrator keeps the approved answers on the assistant settings page (phase 2)

Type FE | workflow W13 | screens TEN-31

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CNT03-010-01 | Given the Approved answers table, when it is read, then each row shows the ID, the customer question, the answer text, the languages that have text, a status (Draft, In review, Approved or Published, Retired) and Edit and Delete actions; the status words are to be fixed (P-3). | TC-CNT03-010-J01 (proposed), TC-CNT03-010-E01 (proposed) | Proposed |
| AC-US-CNT03-010-02 | Given the Add approved answer panel, when it opens, then it shows Customer question, Answer (English), Answer (Hindi) with the note 'Needed before the answer can be Published', Status, Cancel and Save answer. | TC-CNT03-010-J02 (proposed), TC-CNT03-010-E02 (proposed) | Proposed |
| AC-US-CNT03-010-03 | Given the tenant has no approved answers, when the page loads, then the table shows the 'No approved answers yet' state with an Add answer button and the assistant answers from the language model only if the switch is on. | TC-CNT03-010-J03 (proposed), TC-CNT03-010-E03 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CNT03-010-N01 | negative or error | No approved answers yet: the table shows the message and Add the first one; the assistant answers from the language model only if the switch is on. | Proposed |
| TC-CNT03-010-N02 | negative or error | Switch off: Off: approved answers only, the limit field and the usage bar are greyed out. | Proposed |
| TC-CNT03-010-N03 | negative or error | Limit reached: Monthly limit reached with the reset date; the assistant answers from approved answers only. | Proposed |
| TC-CNT03-010-N04 | negative or error | The list fails to load: a message with Try again (suggested). | Proposed |
| TC-CNT03-010-W01 | workflow | Journey W13: the steps of the workflow that touch this story (W13 step s2) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CNT03-010-C18 | API-CNT-18 | Playwright | Proposed |
| TC-CNT03-010-C19 | API-CNT-19 | Playwright | Proposed |
| TC-CNT03-010-C20 | API-CNT-20 | Playwright | Proposed |
| TC-CNT03-010-C21 | API-CNT-21 | Playwright | Proposed |

## US-CNT03-011 - Content Owner reviews unanswered questions and model answers (phase 2)

Type FE | workflow W7 | screens CNT-32

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CNT03-011-01 | Given the page, when the Language-model answers tab is opened, then it lists the question, the answer given, the date, the dealer and a status (To review or Flagged) of language-model answers of the tenant; customers saw these answers with the label 'Agent response'. | TC-CNT03-011-J01 (proposed), TC-CNT03-011-E01 (proposed) | Proposed |
| AC-US-CNT03-011-02 | Given the filters return no record, when the page loads, then the tab shows 'Nothing waiting' with the text 'Change the dealer or the period' and the count is 0. | TC-CNT03-011-J02 (proposed), TC-CNT03-011-E02 (proposed) | Proposed |
| AC-US-CNT03-011-03 | Given there is no unanswered question and no model answer at all, when the page loads, then both tabs show 'Nothing waiting' and a count of 0. | TC-CNT03-011-J03 (proposed), TC-CNT03-011-E03 (proposed) | Proposed |
| AC-US-CNT03-011-04 | Given the side panel for a question with no Hindi text, when it opens, then it shows the warning 'Hindi answer missing' with the text that the draft can be saved but cannot go live without the Hindi answer. | TC-CNT03-011-J04 (proposed), TC-CNT03-011-E04 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CNT03-011-N01 | negative or error | Nothing waiting: Every question was answered. / No language-model answers in this period., count 0 on both tabs. | Proposed |
| TC-CNT03-011-N02 | negative or error | Filter returns nothing: No unanswered questions for this dealer and period. Change the dealer or the period. | Proposed |
| TC-CNT03-011-N03 | negative or error | Hindi answer missing: the panel shows Hindi answer missing - You can save the draft now. It cannot go live without the Hindi answer. | Proposed |
| TC-CNT03-011-W01 | workflow | Journey W7: the steps of the workflow that touch this story (W7 step s8) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CNT03-011-C22 | API-CNT-22 | Playwright | Proposed |
| TC-CNT03-011-C23 | API-CNT-23 | Playwright | Proposed |
| TC-CNT03-011-C24 | API-CNT-24 | Playwright | Proposed |

