# Test cases - EPIC-CNT-02 (v0.1)

Built by `build_cases.py` from `stories.json` and the tags `@tc` and `@ac` in the test files. Do not edit by hand: change the story or the test and run again.

## Summary

| Item | Count |
|---|---|
| Stories | 8 |
| Acceptance criteria | 97 |
| Criteria with an automated test case | 0 |
| Criteria without one (gap) | 97 |
| Automated test cases found for these stories | 0 |
| Proposed cases (no test yet) | 238 |

Letters (v1.1): per criterion J Jest or Vitest, P pytest, E Playwright (same IDs as the story test plan), S security, C contract; extra cases V validation, N negative or error, W workflow journey, K keyboard.

## US-CNT02-001 - Platform lists the quiz questions with counts and combined filters (phase 1)

Type BE | workflow W13 | screens CNT-29

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CNT02-001-01 | Given a Content Owner of the tenant, when the question list is requested (API-CNT-12), then the answer holds the counts (total, with a picture, numbers missing, questions missing Hindi) and the questions of that tenant only, in pages. | TC-CNT02-001-J01 (proposed), TC-CNT02-001-P01 (proposed) | Proposed |
| AC-US-CNT02-001-02 | Given questions of the tenant, when the filter by vehicle type is sent with several types, then questions of any of the chosen types are returned (Generic, Two-wheeler, Car and light vehicle, Goods and heavy vehicle, Bus, taxi and autorickshaw, Tractor and towing). | TC-CNT02-001-J02 (proposed), TC-CNT02-001-P02 (proposed) | Proposed |
| AC-US-CNT02-001-03 | Given a list request, when a search word or number, a status, a topic, a picture filter and a vehicle type are sent together, then only the questions that meet all of them are returned. | TC-CNT02-001-J03 (proposed), TC-CNT02-001-P03 (proposed) | Proposed |
| AC-US-CNT02-001-04 | Given a list request with the missing-numbers filter or the Missing question type switched off, when the list is built, then Missing question rows are included or left out as asked; the quiz draw never takes a Missing question row. | TC-CNT02-001-J04 (proposed), TC-CNT02-001-P04 (proposed) | Proposed |
| AC-US-CNT02-001-05 | Given a question that waits for review, when 48 hours have passed since it was sent, then it is marked as late in the review list and in the owner's report; the 48 hours is a target and not a block (). | TC-CNT02-001-J05 (proposed), TC-CNT02-001-P05 (proposed) | Proposed |
| AC-US-CNT02-001-06 | Given the content owner named for the tenant, when a question has waited more than 48 hours in review, then the late items are listed for the tenant's staff by the list request (API-CNT-12) with a status filter. | TC-CNT02-001-J06 (proposed), TC-CNT02-001-P06 (proposed) | Proposed |
| AC-US-CNT02-001-07 | Given the Review Queue (item, state, action, history), when it is asked for, then the list of items that wait shows each with its state (draft, in review, approved, published) and its history of who did what and when; the screen for it is not drawn (open point P-9). | TC-CNT02-001-J07 (proposed), TC-CNT02-001-P07 (proposed) | Proposed |
| AC-US-CNT02-001-08 | Given a caller without the content role, when they call a question operation (API-CNT-12 to API-CNT-17), then the call is refused with the standard error and a security-log entry, even if the button is hidden. | TC-CNT02-001-S01 (proposed) | Proposed |
| AC-US-CNT02-001-09 | Given an id of a question of another tenant, when it is sent to any question operation, then nothing is returned or changed. | TC-CNT02-001-S02 (proposed) | Proposed |
| AC-US-CNT02-001-10 | Given a sort or filter name that is not on the list (status, topic, picture, vehicle type, language, number), when it is sent, then it is refused; search words with quotes or script are treated as plain text. | TC-CNT02-001-S03 (proposed) | Proposed |
| AC-US-CNT02-001-11 | Given a list request above the page size or the rate limit, when it is sent, then it is limited with the standard error. | TC-CNT02-001-S04 (proposed) | Proposed |
| AC-US-CNT02-001-12 | Given a tenant that is suspended or offboarded, when its staff call a question or import operation, then the call is refused with the standard error. | TC-CNT02-001-S05 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CNT02-001-N01 | negative or error | A sort or filter name that is not on the list is refused; a search word with quotes or script is plain text. | Proposed |
| TC-CNT02-001-N02 | negative or error | A page above the maximum or over the rate limit is limited with the standard error. | Proposed |
| TC-CNT02-001-N03 | negative or error | A suspended or offboarded tenant is refused. | Proposed |
| TC-CNT02-001-N04 | negative or error | A gap in the numbers from 1 to the highest number in the file creates a Missing question row (open point P-12). | Proposed |
| TC-CNT02-001-V01 | validation | filters: names on the allow-list -> 422 VALIDATION_FAILED | Proposed |
| TC-CNT02-001-V02 | validation | vehicleType: one or more of the six types -> 422 VALIDATION_FAILED | Proposed |
| TC-CNT02-001-V03 | validation | limit: 1 to 100 -> 422 VALIDATION_FAILED | Proposed |
| TC-CNT02-001-W01 | workflow | Journey W13: the steps of the workflow that touch this story (W13 step s2) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CNT02-001-C12 | API-CNT-12 | pytest | Proposed |

## US-CNT02-002 - Platform adds, opens and saves a question with its options (phase 1)

Type BE | workflow W13 | screens CNT-30

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CNT02-002-01 | Given a question, when it is stored, then its customer number is kept as given in the file, shown in the list and searchable. | TC-CNT02-002-J01 (proposed), TC-CNT02-002-P01 (proposed) | Proposed |
| AC-US-CNT02-002-02 | Given a question to save (API-CNT-13, API-CNT-15), when the English question text is empty, then the save is refused and the message names the English text. | TC-CNT02-002-J02 (proposed), TC-CNT02-002-P02 (proposed) | Proposed |
| AC-US-CNT02-002-03 | Given a question to save, when any of the three options is empty in English, then the save is refused and the message names the option. | TC-CNT02-002-J03 (proposed), TC-CNT02-002-P03 (proposed) | Proposed |
| AC-US-CNT02-002-04 | Given a question to save, when two options are the same in a language, then the save is refused and the message says that no two options may be the same. | TC-CNT02-002-J04 (proposed), TC-CNT02-002-P04 (proposed) | Proposed |
| AC-US-CNT02-002-05 | Given a question to save, when no correct option is chosen, then the save is refused; when a correct option is outside 1 to 3, it is refused; the correct option is kept as 1, 2 or 3 as in the customer's file (open point P-1). | TC-CNT02-002-J05 (proposed), TC-CNT02-002-P05 (proposed) | Proposed |
| AC-US-CNT02-002-06 | Given a question, when it is stored, then it has a language, an optional picture, a vehicle type, an optional topic and an optional reason (shown after an answer only when the tenant switches it on) (open point P-8). | TC-CNT02-002-J06 (proposed), TC-CNT02-002-P06 (proposed) | Proposed |
| AC-US-CNT02-002-07 | Given a question that is scored, when a customer answers, then the result is scored from the stored correct option. | TC-CNT02-002-J07 (proposed), TC-CNT02-002-P07 (proposed) | Proposed |
| AC-US-CNT02-002-08 | Given a question saved or published again, when the change is stored, then a new version is made and the earlier published version is kept; each step has who and when. | TC-CNT02-002-J08 (proposed), TC-CNT02-002-P08 (proposed) | Proposed |
| AC-US-CNT02-002-09 | Given a question text with markup or script, when it is shown in the list or the customer quiz, then it is shown as text and does not run. | TC-CNT02-002-S01 (proposed) | Proposed |
| AC-US-CNT02-002-10 | Given a caller without the content role, when they open, save, publish or archive a question (API-CNT-13 to API-CNT-17), then the call is refused and a security-log entry is written. | TC-CNT02-002-S02 (proposed) | Proposed |
| AC-US-CNT02-002-11 | Given a question id of another tenant, when it is opened or saved, then nothing is returned or changed. | TC-CNT02-002-S03 (proposed) | Proposed |
| AC-US-CNT02-002-12 | Given a field of the wrong type, too long or out of range (correct option outside 1 to 3, a vehicle type not on the list), when it is sent, then the server refuses it and names the field. | TC-CNT02-002-S04 (proposed) | Proposed |
| AC-US-CNT02-002-13 | Given question or option text with script or markup, when it is saved and shown in the editor or in the customer quiz, then it shows as text and does not run. | TC-CNT02-002-S05 (proposed) | Proposed |
| AC-US-CNT02-002-14 | Given a picture with the wrong type by its content, too large, with an unsafe name or damaged, when it is uploaded, then it is refused. | TC-CNT02-002-S06 (proposed) | Proposed |
| AC-US-CNT02-002-15 | Given a save that writes the question, a version and an audit entry, when one write fails, then none of them stays. | TC-CNT02-002-S07 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CNT02-002-N01 | negative or error | English text empty: refused naming the field. | Proposed |
| TC-CNT02-002-N02 | negative or error | An option empty in English, or two equal options in a language: refused naming the option. | Proposed |
| TC-CNT02-002-N03 | negative or error | No correct option, or one outside 1 to 3: refused. | Proposed |
| TC-CNT02-002-N04 | negative or error | A vehicle type not on the list, a field too long: refused naming the field. | Proposed |
| TC-CNT02-002-N05 | negative or error | Script or markup in the text is stored as text and shown as text in the list and the quiz. | Proposed |
| TC-CNT02-002-N06 | negative or error | A picture of the wrong type by content, too large or damaged is refused (API-FIL-02, owner US-CNT01-005). | Proposed |
| TC-CNT02-002-N07 | negative or error | A save based on an older version is refused with a conflict. | Proposed |
| TC-CNT02-002-V01 | validation | text.en: 1 to 500, required -> 422 names the English text | Proposed |
| TC-CNT02-002-V02 | validation | options: three, English not empty, no two equal per language -> 422 names the option | Proposed |
| TC-CNT02-002-V03 | validation | correct: 1, 2 or 3 -> 422 names the field | Proposed |
| TC-CNT02-002-V04 | validation | vehicleType: one of the six -> 422 names the field | Proposed |
| TC-CNT02-002-V05 | validation | baseVersion: equals the stored version -> 409 CONFLICT | Proposed |
| TC-CNT02-002-W01 | workflow | Journey W13: the steps of the workflow that touch this story (W13 step s2) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CNT02-002-C13 | API-CNT-13 | pytest | Proposed |
| TC-CNT02-002-C14 | API-CNT-14 | pytest | Proposed |
| TC-CNT02-002-C15 | API-CNT-15 | pytest | Proposed |

## US-CNT02-003 - Platform reviews, publishes and archives a question (phase 1)

Type BE | workflow W13 | screens CNT-29, CNT-30

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CNT02-003-01 | Given a question row, when the Content Owner chooses archive from the row menu (API-CNT-17), then the question is taken out of the quiz draw, kept with its versions, and shown under the archived filter. | TC-CNT02-003-J01 (proposed), TC-CNT02-003-P01 (proposed) | Proposed |
| AC-US-CNT02-003-02 | Given a question that is published, when a customer quiz is drawn, then the draw uses only Published questions of the tenant for the vehicle types chosen in Programme settings (FR-048.4). | TC-CNT02-003-J02 (proposed), TC-CNT02-003-P02 (proposed) | Proposed |
| AC-US-CNT02-003-03 | Given a question published by tenant A, when a customer of tenant B asks for a quiz, then the question is never returned. | TC-CNT02-003-J03 (proposed), TC-CNT02-003-P03 (proposed) | Proposed |
| AC-US-CNT02-003-04 | Given a question to publish (API-CNT-16), when the Hindi question text or a Hindi option is empty, then the publish is refused with a message that names the field; a Draft may be saved with Hindi empty (open point P-10). | TC-CNT02-003-J04 (proposed), TC-CNT02-003-P04 (proposed) | Proposed |
| AC-US-CNT02-003-05 | Given a question in Draft, when it is sent for review, then its status becomes In review and the step is recorded with who and when. | TC-CNT02-003-J05 (proposed), TC-CNT02-003-P05 (proposed) | Proposed |
| AC-US-CNT02-003-06 | Given a question In review, when a Content Owner approves and publishes it (API-CNT-16), then its status becomes Published and it is available to the tenant's customers only. | TC-CNT02-003-J06 (proposed), TC-CNT02-003-P06 (proposed) | Proposed |
| AC-US-CNT02-003-07 | Given a caller who is not a content owner, when they try to approve or publish a question, then the request is refused and logged. | TC-CNT02-003-J07 (proposed), TC-CNT02-003-P07 (proposed) | Proposed |
| AC-US-CNT02-003-08 | Given a question that was loaded from a customer file, when it is still a Draft, then it cannot be published without a recorded review by the tenant. | TC-CNT02-003-J08 (proposed), TC-CNT02-003-P08 (proposed) | Proposed |
| AC-US-CNT02-003-09 | Given a tenant, when the content owner is named, then the tenant has exactly one named content owner who holds the approval right, and a tenant without one cannot publish a question. | TC-CNT02-003-J09 (proposed), TC-CNT02-003-P09 (proposed) | Proposed |
| AC-US-CNT02-003-10 | Given a question that is pulled back (retired) after publishing, when it is retired, then customers no longer see it from the next quiz and the version history keeps it. | TC-CNT02-003-J10 (proposed), TC-CNT02-003-P10 (proposed) | Proposed |
| AC-US-CNT02-003-11 | Given a status change that is not an allowed step (for example archive of an archived question, or publish of an archived question), when it is asked, then it is refused and the status stays; a repeated request has no second effect. | TC-CNT02-003-S01 (proposed) | Proposed |
| AC-US-CNT02-003-12 | Given a question archived, published or retired, when it happens, then an audit entry with who, what, when and the tenant is written and cannot be changed afterwards. | TC-CNT02-003-S02 (proposed) | Proposed |
| AC-US-CNT02-003-13 | Given a caller without the content role, when they open, save, publish or archive a question (API-CNT-13 to API-CNT-17), then the call is refused and a security-log entry is written. | TC-CNT02-003-S03 (proposed) | Proposed |
| AC-US-CNT02-003-14 | Given the approval of a question, when a person who is not the named approver tries it, then it is refused and logged. | TC-CNT02-003-S04 (proposed) | Proposed |
| AC-US-CNT02-003-15 | Given a publish or a save sent twice, when the second request arrives, then it has no second effect, and a status step that is not allowed is refused. | TC-CNT02-003-S05 (proposed) | Proposed |
| AC-US-CNT02-003-16 | Given a question created, saved, sent for review, approved, published, retired or archived, when it happens, then an audit entry with who, what, when and the question number is written. | TC-CNT02-003-S06 (proposed) | Proposed |
| AC-US-CNT02-003-17 | Given the history of a question, when a past entry is changed or removed, then the change is detected. | TC-CNT02-003-S07 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CNT02-003-N01 | negative or error | Archive of an archived question or publish of an archived question is refused and the status stays. | Proposed |
| TC-CNT02-003-N02 | negative or error | A role that is not the named approver is refused and logged. | Proposed |
| TC-CNT02-003-N03 | negative or error | A repeated publish or archive has no second effect. | Proposed |
| TC-CNT02-003-N04 | negative or error | A question of another tenant is never returned to a customer of this tenant. | Proposed |
| TC-CNT02-003-V01 | validation | baseVersion: equals the stored version -> 409 CONFLICT | Proposed |
| TC-CNT02-003-V02 | validation | status step: only the allowed steps -> 409 CONFLICT, status stays | Proposed |
| TC-CNT02-003-W01 | workflow | Journey W13: the steps of the workflow that touch this story (W13 step s3) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CNT02-003-C16 | API-CNT-16 | pytest | Proposed |
| TC-CNT02-003-C17 | API-CNT-17 | pytest | Proposed |

## US-CNT02-004 - Platform gives the import template and checks a question file (phase 1)

Type BE | workflow W13 | screens CNT-40

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CNT02-004-01 | Given the Template button, when it is chosen (API-CNT-33), then an address for the empty spreadsheet template is returned and it downloads. | TC-CNT02-004-J01 (proposed), TC-CNT02-004-P01 (proposed) | Proposed |
| AC-US-CNT02-004-02 | Given a spreadsheet is sent (API-CNT-30), when it is accepted, then the check starts, nothing is saved to the question bank, and an import id is returned; the check runs in the background and its report is read with API-CNT-31. | TC-CNT02-004-J02 (proposed), TC-CNT02-004-P02 (proposed) | Proposed |
| AC-US-CNT02-004-03 | Given a checked file, when the report is read (API-CNT-31), then it gives rows found, errors, warnings and the picture names found, and the report does not change the question bank. | TC-CNT02-004-J03 (proposed), TC-CNT02-004-P03 (proposed) | Proposed |
| AC-US-CNT02-004-04 | Given a file with a question number missing from the sequence, when it is checked, then the report lists the missing numbers (for the tenant 278, 400, 423, 425, 433) as warnings (open point P-5). | TC-CNT02-004-J04 (proposed), TC-CNT02-004-P04 (proposed) | Proposed |
| AC-US-CNT02-004-05 | Given a row whose correct option is not 1, 2 or 3 (for example 4), or whose option is empty, when it is checked, then the report gives an error for that row naming the row, the field and the reason. | TC-CNT02-004-J05 (proposed), TC-CNT02-004-P05 (proposed) | Proposed |
| AC-US-CNT02-004-06 | Given a row that names a picture that is not in the files sent, when it is checked, then the report gives a warning for that row (for the tenant question 343), and the question loads with a Picture missing note. | TC-CNT02-004-J06 (proposed), TC-CNT02-004-P06 (proposed) | Proposed |
| AC-US-CNT02-004-07 | Given a file that has the same question twice, when it is checked, then the report names both rows and the state shows Same question twice. | TC-CNT02-004-J07 (proposed), TC-CNT02-004-P07 (proposed) | Proposed |
| AC-US-CNT02-004-08 | Given a caller without the content role, when they start, read or load an import or ask for the template (API-CNT-30 to API-CNT-33), then the call is refused and logged. | TC-CNT02-004-S01 (proposed) | Proposed |
| AC-US-CNT02-004-09 | Given the import id of another tenant, when it is read or loaded, then nothing is returned or changed. | TC-CNT02-004-S02 (proposed) | Proposed |
| AC-US-CNT02-004-10 | Given a file that is not a spreadsheet by its content, too large, has an unsafe name or is damaged, when it is sent, then it is refused with the standard error and nothing is stored. | TC-CNT02-004-S03 (proposed) | Proposed |
| AC-US-CNT02-004-11 | Given a cell that starts with a formula sign or holds a script, when it is read and later exported or shown, then it is kept as plain text and no formula or script runs. | TC-CNT02-004-S04 (proposed) | Proposed |
| AC-US-CNT02-004-12 | Given a zip file with pictures, when it is read, then paths that point outside the intake area, files that are too many or too large and nested zip files are refused. | TC-CNT02-004-S05 (proposed) | Proposed |
| AC-US-CNT02-004-13 | Given the stored spreadsheet and pictures, when they are read again, then their checksum is checked and a changed file is refused. | TC-CNT02-004-S06 (proposed) | Proposed |
| AC-US-CNT02-004-14 | Given a load sent twice or a check sent twice, when the second arrives, then it has no second effect. | TC-CNT02-004-S07 (proposed) | Proposed |
| AC-US-CNT02-004-15 | Given a file that is bigger than the limit or many files sent quickly, when they arrive, then they are limited with the standard error. | TC-CNT02-004-S08 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CNT02-004-N01 | negative or error | A file that is not a spreadsheet by its content, too large, with an unsafe name or damaged is refused and nothing is stored. | Proposed |
| TC-CNT02-004-N02 | negative or error | A cell that starts with a formula sign or holds script is kept as plain text and no formula runs. | Proposed |
| TC-CNT02-004-N03 | negative or error | A zip with paths outside the intake area, too many or too large files or nested zip files is refused. | Proposed |
| TC-CNT02-004-N04 | negative or error | A stored file whose checksum changed is refused when read. | Proposed |
| TC-CNT02-004-N05 | negative or error | A file sent twice has no second effect; many files sent quickly are limited. | Proposed |
| TC-CNT02-004-V01 | validation | spreadsheetFileId: an accepted upload of the tenant -> 422 VALIDATION_FAILED | Proposed |
| TC-CNT02-004-V02 | validation | file content: a spreadsheet by its content -> 422 with the reason | Proposed |
| TC-CNT02-004-V03 | validation | zip: inside the limits, no nested zip -> 422 with the reason | Proposed |
| TC-CNT02-004-W01 | workflow | Journey W13: the steps of the workflow that touch this story (W13 step s2) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CNT02-004-C30 | API-CNT-30 | pytest | Proposed |
| TC-CNT02-004-C31 | API-CNT-31 | pytest | Proposed |
| TC-CNT02-004-C33 | API-CNT-33 | pytest | Proposed |

## US-CNT02-005 - Platform loads a checked question file as drafts (phase 1)

Type BE | workflow W13 | screens CNT-40

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CNT02-005-01 | Given a confirmed load (API-CNT-32) of a file that passed the check, when it is done, then every question is stored as Draft, with the customer's number, the vehicle type, the picture and the language of the file, and the Content Owner returns to CNT-29. | TC-CNT02-005-J01 (proposed), TC-CNT02-005-P01 (proposed) | Proposed |
| AC-US-CNT02-005-02 | Given a file with errors, when a load of that import is requested, then it is refused and nothing is saved. | TC-CNT02-005-J02 (proposed), TC-CNT02-005-P02 (proposed) | Proposed |
| AC-US-CNT02-005-03 | Given the load option for repeated questions (skip or load-both in API-CNT-32), when skip is chosen, then the repeat is not loaded and the report says so; when load-both is chosen, both are loaded as Draft. | TC-CNT02-005-J03 (proposed), TC-CNT02-005-P03 (proposed) | Proposed |
| AC-US-CNT02-005-04 | Given a customer's file with a number missing, when it is loaded, then a Missing question row is kept for that number and is never drawn in a quiz. | TC-CNT02-005-J04 (proposed), TC-CNT02-005-P04 (proposed) | Proposed |
| AC-US-CNT02-005-05 | Given a question loaded from the customer's file, when it is published, then the correct option is the one the file gave, as supplied; a note field records any difference in our reading. | TC-CNT02-005-J05 (proposed), TC-CNT02-005-P05 (proposed) | Proposed |
| AC-US-CNT02-005-06 | Given a load that is sent again with the same idempotency key, when it arrives, then no question is stored twice. | TC-CNT02-005-J06 (proposed), TC-CNT02-005-P06 (proposed) | Proposed |
| AC-US-CNT02-005-07 | Given a load that fails part way, when the failure happens, then all questions of that load are undone and the import shows the failure. | TC-CNT02-005-J07 (proposed), TC-CNT02-005-P07 (proposed) | Proposed |
| AC-US-CNT02-005-08 | Given questions of a loaded bank, when they are Draft, then no customer sees them, and only the tenant's own customers see them after publishing. | TC-CNT02-005-J08 (proposed), TC-CNT02-005-P08 (proposed) | Proposed |
| AC-US-CNT02-005-09 | Given a caller without the content role, when they start, read or load an import or ask for the template (API-CNT-30 to API-CNT-33), then the call is refused and logged. | TC-CNT02-005-S01 (proposed) | Proposed |
| AC-US-CNT02-005-10 | Given a load sent twice or a check sent twice, when the second arrives, then it has no second effect. | TC-CNT02-005-S02 (proposed) | Proposed |
| AC-US-CNT02-005-11 | Given a load of many rows, when one write fails, then every earlier write of that load is undone. | TC-CNT02-005-S03 (proposed) | Proposed |
| AC-US-CNT02-005-12 | Given an import started, loaded or refused, when it happens, then an audit entry with who, when, the file name, the counts and the result is written. | TC-CNT02-005-S04 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CNT02-005-N01 | negative or error | Draft questions are visible to no customer; only the tenant's own customers see questions after publishing. | Proposed |
| TC-CNT02-005-N02 | negative or error | An import id of another tenant gets nothing. | Proposed |
| TC-CNT02-005-N03 | negative or error | A role without the content right is refused and logged. | Proposed |
| TC-CNT02-005-V01 | validation | importId: a checked import of the tenant -> 404 or 409 CONFLICT | Proposed |
| TC-CNT02-005-V02 | validation | repeats: skip or loadBoth -> 422 names the field | Proposed |
| TC-CNT02-005-W01 | workflow | Journey W13: the steps of the workflow that touch this story (W13 step s2) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CNT02-005-C32 | API-CNT-32 | pytest | Proposed |

## US-CNT02-006 - Content Owner browses and filters the question bank (phase 2)

Type FE | workflow W13 | screens CNT-29

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CNT02-006-01 | Given the tenant's bank, when CNT-29 opens, then the tiles show 431 total, 95 with a picture and 5 numbers missing, and a tile for questions still missing Hindi. | TC-CNT02-006-J01 (proposed), TC-CNT02-006-E01 (proposed) | Proposed |
| AC-US-CNT02-006-02 | Given the search box and the Status, Topic and Picture dropdowns, when the Content Owner changes them, then the list shows the matching questions and the filters stay combined. | TC-CNT02-006-J02 (proposed), TC-CNT02-006-E02 (proposed) | Proposed |
| AC-US-CNT02-006-03 | Given the type switch buttons, when several are on at once and the Content Owner switches some off, then those types are skipped in the list; the In quiz mark shows which types the quiz draws from (set in Programme settings). | TC-CNT02-006-J03 (proposed), TC-CNT02-006-E03 (proposed) | Proposed |
| AC-US-CNT02-006-04 | Given numbers missing from the customer's file (for the tenant 278, 400, 423, 425, 433), when the list shows them, then each appears as a Missing question row and is skipped by the filters. | TC-CNT02-006-J04 (proposed), TC-CNT02-006-E04 (proposed) | Proposed |
| AC-US-CNT02-006-05 | Given question 343 has no picture, when the list shows it, then the row carries a Picture missing label. | TC-CNT02-006-J05 (proposed), TC-CNT02-006-E05 (proposed) | Proposed |
| AC-US-CNT02-006-06 | Given the question list, when the Publishing rule note shows, then it says that a question reaches customers only after review and publishing and that everything loaded from the customer's file is a draft first. | TC-CNT02-006-J06 (proposed), TC-CNT02-006-E06 (proposed) | Proposed |
| AC-US-CNT02-006-07 | Given the Archived filter, when it is chosen, then CNT-29 shows the archived questions with their status Retired and no publish action. | TC-CNT02-006-J07 (proposed), TC-CNT02-006-E07 (proposed) | Proposed |
| AC-US-CNT02-006-08 | Given the tenant has no questions, when CNT-29 opens, then it says there are no questions yet and offers Add question and Import question bank. | TC-CNT02-006-J08 (proposed), TC-CNT02-006-E08 (proposed) | Proposed |
| AC-US-CNT02-006-09 | Given filters that match nothing, when the list is empty, then CNT-29 says no question matches and offers to clear the filters. | TC-CNT02-006-J09 (proposed), TC-CNT02-006-E09 (proposed) | Proposed |
| AC-US-CNT02-006-10 | Given the Add question button, a row click or Edit, and the Import question bank button, when each is chosen, then CNT-30 opens empty, CNT-30 opens with that question, and CNT-40 opens. | TC-CNT02-006-J10 (proposed), TC-CNT02-006-E10 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CNT02-006-N01 | negative or error | No questions yet: Import the customer's spreadsheet to load the first questions as drafts, or add one by hand. with Import question bank and Add question. | Proposed |
| TC-CNT02-006-N02 | negative or error | No questions match: Clear the search or the filters. with Clear filters. | Proposed |
| TC-CNT02-006-N03 | negative or error | The list fails to load: a message with Try again (suggested; not drawn). | Proposed |
| TC-CNT02-006-W01 | workflow | Journey W13: the steps of the workflow that touch this story (W13 step s2) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CNT02-006-C12 | API-CNT-12 | Playwright | Proposed |
| TC-CNT02-006-C17 | API-CNT-17 | Playwright | Proposed |

## US-CNT02-007 - Content Owner edits one question and its options (phase 2)

Type FE | workflow W13 | screens CNT-30

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CNT02-007-01 | Given a new question, when CNT-30 opens from Add question, then the form is empty, there is no correct answer chosen and the status is Draft. | TC-CNT02-007-J01 (proposed), TC-CNT02-007-E01 (proposed) | Proposed |
| AC-US-CNT02-007-02 | Given the editor shows two equal options, when the Content Owner chooses Save question, then the equal options are marked and the message says that options must differ. | TC-CNT02-007-J02 (proposed), TC-CNT02-007-E02 (proposed) | Proposed |
| AC-US-CNT02-007-03 | Given no correct answer is chosen, when the Content Owner chooses Save question, then the page shows an error beside the round buttons and keeps the typed text. | TC-CNT02-007-J03 (proposed), TC-CNT02-007-E03 (proposed) | Proposed |
| AC-US-CNT02-007-04 | Given the Correct answer control, when the Content Owner chooses one round button, then exactly one option is marked correct and the others are cleared. | TC-CNT02-007-J04 (proposed), TC-CNT02-007-E04 (proposed) | Proposed |
| AC-US-CNT02-007-05 | Given the Picture control, when the Content Owner adds, replaces or removes the picture, then the preview shows the change and the note reminds the owner to use at least 400 pixels (open point P-6). | TC-CNT02-007-J05 (proposed), TC-CNT02-007-E05 (proposed) | Proposed |
| AC-US-CNT02-007-06 | Given a question that is a Missing question row or has a missing picture, when CNT-30 opens, then the Gap note shows, and says that the answer key of the customer's file is followed as supplied and that a note records where our reading differs. | TC-CNT02-007-J06 (proposed), TC-CNT02-007-E06 (proposed) | Proposed |
| AC-US-CNT02-007-07 | Given the Status dropdown, when it is used, then it offers Draft, In review and Published (open point P-2) and only a Published question is drawn in the customer quiz. | TC-CNT02-007-J07 (proposed), TC-CNT02-007-E07 (proposed) | Proposed |
| AC-US-CNT02-007-08 | Given a valid question, when the Content Owner chooses Save question, then it is saved and CNT-29 shows again with that row highlighted. | TC-CNT02-007-J08 (proposed), TC-CNT02-007-E08 (proposed) | Proposed |
| AC-US-CNT02-007-09 | Given unsaved changes, when the Content Owner chooses Back to questions, then the page asks first with Stay and Leave without saving. | TC-CNT02-007-J09 (proposed), TC-CNT02-007-E09 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CNT02-007-N01 | negative or error | No correct answer chosen: the banner The question cannot be saved yet - No correct answer is chosen. Mark exactly one option as the correct answer. shows beside the round buttons and the typed text is kept. | Proposed |
| TC-CNT02-007-N02 | negative or error | Two equal options: the banner says Option B and option D are the same. Make each option different. and the two options are marked. | Proposed |
| TC-CNT02-007-N03 | negative or error | A question that is a Missing question row or has a missing picture shows the Gap note. | Proposed |
| TC-CNT02-007-W01 | workflow | Journey W13: the steps of the workflow that touch this story (W13 step s2) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CNT02-007-C13 | API-CNT-13 | Playwright | Proposed |
| TC-CNT02-007-C14 | API-CNT-14 | Playwright | Proposed |
| TC-CNT02-007-C15 | API-CNT-15 | Playwright | Proposed |
| TC-CNT02-007-C16 | API-CNT-16 | Playwright | Proposed |

## US-CNT02-008 - Content Owner imports a question bank from a spreadsheet (phase 2)

Type FE | workflow W13 | screens CNT-40

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CNT02-008-01 | Given the import page, when it opens, then it offers Choose the file, Download the template and shows the columns: number, question, option 1, option 2, option 3, the correct option (1, 2 or 3) and the picture file name. | TC-CNT02-008-J01 (proposed), TC-CNT02-008-E01 (proposed) | Proposed |
| AC-US-CNT02-008-02 | Given a checked file with errors, when the report is shown, then the counts of errors and warnings are shown, each error is listed with its row, and Load as drafts is not offered. | TC-CNT02-008-J02 (proposed), TC-CNT02-008-E02 (proposed) | Proposed |
| AC-US-CNT02-008-03 | Given the report for the tenant's file, when it is shown, then it shows no errors, five missing numbers, question 343 without its picture and a warning that all pictures are under 150 pixels wide, and Load as drafts is offered. | TC-CNT02-008-J03 (proposed), TC-CNT02-008-E03 (proposed) | Proposed |
| AC-US-CNT02-008-04 | Given a file with repeated questions, when the report is shown, then the page asks how to treat them (skip or load both) before Load as drafts can be used (open point P-4). | TC-CNT02-008-J04 (proposed), TC-CNT02-008-E04 (proposed) | Proposed |
| AC-US-CNT02-008-05 | Given the pictures come in a separate zip file, when the report is shown, then the page says that the pictures are matched by name and lists the names not found (open point P-7). | TC-CNT02-008-J05 (proposed), TC-CNT02-008-E05 (proposed) | Proposed |
| AC-US-CNT02-008-06 | Given a checked file without errors, when the Content Owner chooses Load as drafts, then the page asks for a confirmation that says nothing reaches customers until each question is reviewed and published. | TC-CNT02-008-J06 (proposed), TC-CNT02-008-E06 (proposed) | Proposed |
| AC-US-CNT02-008-07 | Given Back to questions, when it is chosen, then CNT-29 opens with no change to the question bank. | TC-CNT02-008-J07 (proposed), TC-CNT02-008-E07 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CNT02-008-N01 | negative or error | Errors: 1 error: the file cannot be loaded yet - Fix the row in the spreadsheet and choose the file again. Nothing has been saved.; Load as drafts is not offered. | Proposed |
| TC-CNT02-008-N02 | negative or error | The same question twice: Questions 9 and 26 are the same question. with the choice Load question 9 and skip question 26 (suggested) or Load both questions before the load button works. | Proposed |
| TC-CNT02-008-N03 | negative or error | Pictures in a zip file: the page lists Picture name in the file, Question and Found in the zip and the names not found. | Proposed |
| TC-CNT02-008-W01 | workflow | Journey W13: the steps of the workflow that touch this story (W13 step s2) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CNT02-008-C30 | API-CNT-30 | Playwright | Proposed |
| TC-CNT02-008-C31 | API-CNT-31 | Playwright | Proposed |
| TC-CNT02-008-C32 | API-CNT-32 | Playwright | Proposed |
| TC-CNT02-008-C33 | API-CNT-33 | Playwright | Proposed |

