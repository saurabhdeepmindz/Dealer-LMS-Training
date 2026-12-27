# Test cases - EPIC-CNT-01 (v0.1)

Built by `build_cases.py` from `stories.json` and the tags `@tc` and `@ac` in the test files. Do not edit by hand: change the story or the test and run again.

## Summary

| Item | Count |
|---|---|
| Stories | 9 |
| Acceptance criteria | 72 |
| Criteria with an automated test case | 0 |
| Criteria without one (gap) | 72 |
| Automated test cases found for these stories | 0 |
| Proposed cases (no test yet) | 211 |

Letters (v1.1): per criterion J Jest or Vitest, P pytest, E Playwright (same IDs as the story test plan), S security, C contract; extra cases V validation, N negative or error, W workflow journey, K keyboard.

## US-CNT01-001 - Platform keeps the stages of a tenant (phase 1)

Type BE | workflow W13 | screens CNT-27

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CNT01-001-01 | Given a Content Owner of the tenant, when the stage list is requested (API-CNT-01), then the answer holds every stage of the tenant in order, each with its lessons in the order customers see them, and each lesson with its status Draft, In review or Published. | TC-CNT01-001-J01 (proposed), TC-CNT01-001-P01 (proposed) | Proposed |
| AC-US-CNT01-001-02 | Given a Content Owner adds a stage with a name (API-CNT-02), when the name is valid, then the stage is added at the end of the tenant's list and the list shows it; no fixed number of stages applies. | TC-CNT01-001-J02 (proposed), TC-CNT01-001-P02 (proposed) | Proposed |
| AC-US-CNT01-001-03 | Given a stage, when the Content Owner renames it or moves it up or down (API-CNT-03), then the new name or order is stored and the customer app shows the new order; the stage keeps its lessons. | TC-CNT01-001-J03 (proposed), TC-CNT01-001-P03 (proposed) | Proposed |
| AC-US-CNT01-001-04 | Given a stage that still has lessons, when its deletion is requested (API-CNT-04), then the request is refused with the standard error and the stage and its lessons stay; given a stage with no lessons, the request removes it. | TC-CNT01-001-J04 (proposed), TC-CNT01-001-P04 (proposed) | Proposed |
| AC-US-CNT01-001-05 | Given a caller whose role is not Content Owner or Tenant Administrator (for example a Customer or a role of another area), when they call any stage or lesson operation (API-CNT-01 to API-CNT-11), then the call is refused with the standard error and a security-log entry is written, even if the button is hidden. | TC-CNT01-001-S01 (proposed) | Proposed |
| AC-US-CNT01-001-06 | Given a Content Owner of tenant A, when they send the id of a stage or lesson of tenant B to any operation, then nothing of tenant B is returned or changed and the answer is the same as for an id that does not exist. | TC-CNT01-001-S02 (proposed) | Proposed |
| AC-US-CNT01-001-07 | Given a stage name or a search word with quote marks or script, when it is sent, then it is stored and searched as plain text, and shown on CNT-27 as text that does not run. | TC-CNT01-001-S03 (proposed) | Proposed |
| AC-US-CNT01-001-08 | Given a stage added, renamed, moved or deleted, or a lesson created, changed, ordered, published, unpublished or deleted, when it happens, then an audit entry with who, what, when and the tenant is written and cannot be changed afterwards. | TC-CNT01-001-S04 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CNT01-001-N01 | negative or error | A stage id of another tenant gets the same answer as an id that does not exist. | Proposed |
| TC-CNT01-001-N02 | negative or error | A caller whose role is not Content Owner or Tenant Administrator is refused and a security-log entry is written, even if the button is hidden. | Proposed |
| TC-CNT01-001-N03 | negative or error | A stage name with quote marks or script is stored and returned as plain text. | Proposed |
| TC-CNT01-001-N04 | negative or error | A name already used in the tenant's list is refused with a conflict (suggested). | Proposed |
| TC-CNT01-001-N05 | negative or error | A request over the rate limit is limited with the standard error. | Proposed |
| TC-CNT01-001-V01 | validation | name: text 2 to 40, plain characters -> 422 VALIDATION_FAILED with the field | Proposed |
| TC-CNT01-001-V02 | validation | move: up or down -> 422 VALIDATION_FAILED with the field | Proposed |
| TC-CNT01-001-V03 | validation | stageId: a stage of the tenant -> 404 standard error | Proposed |
| TC-CNT01-001-W01 | workflow | Journey W13: the steps of the workflow that touch this story (W13 step s1) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CNT01-001-C01 | API-CNT-01 | pytest | Proposed |
| TC-CNT01-001-C02 | API-CNT-02 | pytest | Proposed |
| TC-CNT01-001-C03 | API-CNT-03 | pytest | Proposed |
| TC-CNT01-001-C04 | API-CNT-04 | pytest | Proposed |

## US-CNT01-002 - Platform lists and opens the lessons of a tenant (phase 1)

Type BE | workflow W13 | screens CNT-27, CNT-28

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CNT01-002-01 | Given the lesson list request (API-CNT-05), when a search word, a stage or a status is sent, then only matching lessons of the tenant are returned, in pages. | TC-CNT01-002-J01 (proposed), TC-CNT01-002-P01 (proposed) | Proposed |
| AC-US-CNT01-002-02 | Given the stage list is long, when many stages, lessons, videos or items exist (for example 200 lessons), then the list is returned in pages and with search and filter and stays under the time limit in the non-functional requirements. | TC-CNT01-002-J02 (proposed), TC-CNT01-002-P02 (proposed) | Proposed |
| AC-US-CNT01-002-03 | Given a stage name or a search word with quote marks or script, when it is sent, then it is stored and searched as plain text, and shown on CNT-27 as text that does not run. | TC-CNT01-002-S01 (proposed) | Proposed |
| AC-US-CNT01-002-04 | Given a sort or filter name that is not on the list for API-CNT-05, when it is sent, then it is refused. | TC-CNT01-002-S02 (proposed) | Proposed |
| AC-US-CNT01-002-05 | Given a request over the page size or the rate limit, when it is sent, then it is limited with the standard error. | TC-CNT01-002-S03 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CNT01-002-N01 | negative or error | A sort or filter name that is not on the list is refused. | Proposed |
| TC-CNT01-002-N02 | negative or error | A search word with quote marks or script is searched as plain text and never changes the query. | Proposed |
| TC-CNT01-002-N03 | negative or error | A page size above the maximum or a request over the rate limit is limited with the standard error. | Proposed |
| TC-CNT01-002-N04 | negative or error | An id of another tenant gets the same answer as an unknown id. | Proposed |
| TC-CNT01-002-V01 | validation | search: text up to 100, plain -> 422 VALIDATION_FAILED with the field | Proposed |
| TC-CNT01-002-V02 | validation | sort: allow-list: position, title, updatedAt -> 422 VALIDATION_FAILED | Proposed |
| TC-CNT01-002-V03 | validation | status: draft, inReview or published -> 422 VALIDATION_FAILED | Proposed |
| TC-CNT01-002-V04 | validation | limit: 1 to 100 -> 422 VALIDATION_FAILED | Proposed |
| TC-CNT01-002-W01 | workflow | Journey W13: the steps of the workflow that touch this story (W13 step s2) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CNT01-002-C05 | API-CNT-05 | pytest | Proposed |
| TC-CNT01-002-C07 | API-CNT-07 | pytest | Proposed |

## US-CNT01-003 - Platform creates and saves a lesson and keeps every version (phase 1)

Type BE | workflow W13 | screens CNT-27, CNT-28

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CNT01-003-01 | Given a lesson, when it is created or saved, then it belongs to exactly one stage of the tenant's list; a stage that is not in the tenant's list is refused. | TC-CNT01-003-J01 (proposed), TC-CNT01-003-P01 (proposed) | Proposed |
| AC-US-CNT01-003-02 | Given a lesson in a stage, when the Content Owner moves it up or down with the arrow buttons, then the new position inside the stage is stored and the list and the customer app show that order (open point P-6 for the operation). | TC-CNT01-003-J02 (proposed), TC-CNT01-003-P02 (proposed) | Proposed |
| AC-US-CNT01-003-03 | Given a lesson to save (API-CNT-06, API-CNT-08), when the title is empty or longer than 60 characters, then the save is refused and the message names the Title field. | TC-CNT01-003-J03 (proposed), TC-CNT01-003-P03 (proposed) | Proposed |
| AC-US-CNT01-003-04 | Given a lesson to save, when the English text is empty, then the save is refused and the message names the English text field, whatever the status. | TC-CNT01-003-J04 (proposed), TC-CNT01-003-P04 (proposed) | Proposed |
| AC-US-CNT01-003-05 | Given a lesson whose status is Draft or In review, when it is saved with the Hindi text empty, then the save succeeds. | TC-CNT01-003-J05 (proposed), TC-CNT01-003-P05 (proposed) | Proposed |
| AC-US-CNT01-003-06 | Given a lesson that is Published or is being published (API-CNT-08, API-CNT-10), when the Hindi text is empty, then the request is refused with a message that names the Hindi text field and the status is unchanged. | TC-CNT01-003-J06 (proposed), TC-CNT01-003-P06 (proposed) | Proposed |
| AC-US-CNT01-003-07 | Given a lesson, when it is saved, then each language is stored with its language code (English, Hindi) so the customer app shows the text in the language the customer chose. | TC-CNT01-003-J07 (proposed), TC-CNT01-003-P07 (proposed) | Proposed |
| AC-US-CNT01-003-08 | Given a lesson that is saved a second time, when the text, picture, stage or status changes (API-CNT-08), then a new version is stored with who and when, and the earlier version is kept and is never removed. | TC-CNT01-003-J08 (proposed), TC-CNT01-003-P08 (proposed) | Proposed |
| AC-US-CNT01-003-09 | Given two saves of the same lesson from two windows, when the second one is based on an older version, then it is refused with a conflict message and the first save stays. | TC-CNT01-003-J09 (proposed), TC-CNT01-003-P09 (proposed) | Proposed |
| AC-US-CNT01-003-10 | Given a caller without the content role, when they open or save a lesson (API-CNT-06 to API-CNT-08) or ask for a picture upload, then the call is refused with the standard error and a security-log entry. | TC-CNT01-003-S01 (proposed) | Proposed |
| AC-US-CNT01-003-11 | Given the id of a lesson or a stored picture of another tenant, when it is sent to the lesson or file operations, then nothing is returned or changed. | TC-CNT01-003-S02 (proposed) | Proposed |
| AC-US-CNT01-003-12 | Given a title or text with script or markup, when it is saved and later shown in the editor, the list or the customer app, then it is shown as text and does not run. | TC-CNT01-003-S03 (proposed) | Proposed |
| AC-US-CNT01-003-13 | Given a field that is too long, of the wrong type or outside the allowed range, when it is sent, then the server refuses it and the message names the field. | TC-CNT01-003-S04 (proposed) | Proposed |
| AC-US-CNT01-003-14 | Given a save that writes the lesson, a version and an audit entry, when one write fails, then none of them stays. | TC-CNT01-003-S05 (proposed) | Proposed |
| AC-US-CNT01-003-15 | Given a lesson saved, published, unpublished or deleted, when it happens, then an audit entry with who, what, when, the tenant and the lesson id is written. | TC-CNT01-003-S06 (proposed) | Proposed |
| AC-US-CNT01-003-16 | Given the editor after a failure, when the server answers, then the body is the standard failure body without stack, path or library names. | TC-CNT01-003-S07 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CNT01-003-N01 | negative or error | Title empty or over 60 characters: refused, the message names the Title field. | Proposed |
| TC-CNT01-003-N02 | negative or error | English text empty: refused whatever the status. | Proposed |
| TC-CNT01-003-N03 | negative or error | A lesson Published or being published with the Hindi text empty: refused, the message names the Hindi text field and the status stays. | Proposed |
| TC-CNT01-003-N04 | negative or error | A stage that is not in the tenant's list is refused; so is a stage removed while the editor was open. | Proposed |
| TC-CNT01-003-N05 | negative or error | Script or markup in the title or text is kept as text and never runs. | Proposed |
| TC-CNT01-003-N06 | negative or error | A save from a role without the content right is refused and logged. | Proposed |
| TC-CNT01-003-V01 | validation | title: 1 to 60 characters per language, English required -> 422 VALIDATION_FAILED names the Title field | Proposed |
| TC-CNT01-003-V02 | validation | text: English required, up to 5,000 characters per language -> 422 VALIDATION_FAILED names the field | Proposed |
| TC-CNT01-003-V03 | validation | stageId: a stage of the tenant -> 422 VALIDATION_FAILED | Proposed |
| TC-CNT01-003-V04 | validation | baseVersion: integer equal to the stored version -> 409 CONFLICT | Proposed |
| TC-CNT01-003-V05 | validation | pictureFileId: a finished upload of the tenant -> 422 VALIDATION_FAILED | Proposed |
| TC-CNT01-003-W01 | workflow | Journey W13: the steps of the workflow that touch this story (W13 step s2) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CNT01-003-C06 | API-CNT-06 | pytest | Proposed |
| TC-CNT01-003-C08 | API-CNT-08 | pytest | Proposed |

## US-CNT01-004 - Platform publishes, unpublishes and deletes a lesson (phase 1)

Type BE | workflow W13 | screens CNT-27, CNT-28

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CNT01-004-01 | Given a lesson in Draft, when the Content Owner sends it for review, then its status becomes In review; given a lesson In review or Draft, when the Content Owner publishes it (API-CNT-10), then its status becomes Published and customers of that tenant see it on the next refresh. | TC-CNT01-004-J01 (proposed), TC-CNT01-004-P01 (proposed) | Proposed |
| AC-US-CNT01-004-02 | Given a Published lesson, when the Content Owner unpublishes it (API-CNT-11), then customers no longer see it, its status shows Draft, and every version is kept. | TC-CNT01-004-J02 (proposed), TC-CNT01-004-P02 (proposed) | Proposed |
| AC-US-CNT01-004-03 | Given a lesson, when it is deleted (API-CNT-09), then it no longer appears in the list or to customers, and its earlier versions are kept for the record (open point P-7). | TC-CNT01-004-J03 (proposed), TC-CNT01-004-P03 (proposed) | Proposed |
| AC-US-CNT01-004-04 | Given a lesson that is Published or is being published (API-CNT-08, API-CNT-10), when the Hindi text is empty, then the request is refused with a message that names the Hindi text field and the status is unchanged. | TC-CNT01-004-J04 (proposed), TC-CNT01-004-P04 (proposed) | Proposed |
| AC-US-CNT01-004-05 | Given a Published lesson with a newer saved version, when a customer opens the lesson, then the customer sees the version that was last published, not an unpublished edit. | TC-CNT01-004-J05 (proposed), TC-CNT01-004-P05 (proposed) | Proposed |
| AC-US-CNT01-004-06 | Given a lesson in a status, when a change that is not an allowed step is asked (for example publish of a deleted lesson, or publish of a lesson with no Hindi text), then it is refused and the status stays. | TC-CNT01-004-S01 (proposed) | Proposed |
| AC-US-CNT01-004-07 | Given a double click or a retry of publish, delete or add stage with the same idempotency key, when the second request arrives, then it has no second effect. | TC-CNT01-004-S02 (proposed) | Proposed |
| AC-US-CNT01-004-08 | Given a stage added, renamed, moved or deleted, or a lesson created, changed, ordered, published, unpublished or deleted, when it happens, then an audit entry with who, what, when and the tenant is written and cannot be changed afterwards. | TC-CNT01-004-S03 (proposed) | Proposed |
| AC-US-CNT01-004-09 | Given a status change to Published or Unpublished, when it is asked by a role that may not do it or as a step that is not allowed, then it is refused and the status stays. | TC-CNT01-004-S04 (proposed) | Proposed |
| AC-US-CNT01-004-10 | Given a lesson saved, published, unpublished or deleted, when it happens, then an audit entry with who, what, when, the tenant and the lesson id is written. | TC-CNT01-004-S05 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CNT01-004-N01 | negative or error | Publish of a deleted lesson, publish of a lesson with no Hindi text, or any step the status does not allow is refused and the status stays. | Proposed |
| TC-CNT01-004-N02 | negative or error | A role that may not publish is refused and logged. | Proposed |
| TC-CNT01-004-N03 | negative or error | A save that arrives after the lesson was published is saved as a new unpublished version; customers keep the last published one. | Proposed |
| TC-CNT01-004-V01 | validation | lessonId: a lesson of the tenant -> 404 standard error | Proposed |
| TC-CNT01-004-V02 | validation | baseVersion: integer equal to the stored version -> 409 CONFLICT | Proposed |
| TC-CNT01-004-W01 | workflow | Journey W13: the steps of the workflow that touch this story (W13 step s4) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CNT01-004-C09 | API-CNT-09 | pytest | Proposed |
| TC-CNT01-004-C10 | API-CNT-10 | pytest | Proposed |
| TC-CNT01-004-C11 | API-CNT-11 | pytest | Proposed |

## US-CNT01-005 - Platform stores pictures and files and delivers them from the network (phase 1)

Type BE | workflow W13 | screens CNT-28

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CNT01-005-01 | Given a picture file, when it is sent (API-FIL-01, API-FIL-02), then its type, size and name are checked before it is saved; a refused file gives a message and the lesson keeps its old picture (limits are open point P-11). | TC-CNT01-005-J01 (proposed), TC-CNT01-005-P01 (proposed) | Proposed |
| AC-US-CNT01-005-02 | Given a stored picture, when a customer lesson uses it, then it is delivered from the content delivery network through a signed address (API-FIL-03) and not from the database. | TC-CNT01-005-J02 (proposed), TC-CNT01-005-P02 (proposed) | Proposed |
| AC-US-CNT01-005-03 | Given the id of a lesson or a stored picture of another tenant, when it is sent to the lesson or file operations, then nothing is returned or changed. | TC-CNT01-005-S01 (proposed) | Proposed |
| AC-US-CNT01-005-04 | Given a picture with the wrong type by its content (not by its name), too large, with an unsafe name or damaged, when it is uploaded, then it is refused; an accepted picture is stored with a checksum and a changed file is refused when read. | TC-CNT01-005-S02 (proposed) | Proposed |
| AC-US-CNT01-005-05 | Given a bulk file upload, when files are sent in one batch, then each file is checked on its own by its content and a harmful or damaged file is refused without stopping the others. | TC-CNT01-005-S03 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CNT01-005-N01 | negative or error | Wrong type by content, too large, unsafe name or damaged file: refused. | Proposed |
| TC-CNT01-005-N02 | negative or error | A file or upload id of another tenant is not returned or changed. | Proposed |
| TC-CNT01-005-N03 | negative or error | An error in the permission check returns no address. | Proposed |
| TC-CNT01-005-N04 | negative or error | JPEG or PNG up to 5 MB and at least 400 pixels wide for a lesson picture (open point P-11); the HF page says up to 2 MB. | Proposed |
| TC-CNT01-005-V01 | validation | purpose: one of the listed purposes -> 422 VALIDATION_FAILED | Proposed |
| TC-CNT01-005-V02 | validation | fileName: plain characters, up to 120 -> 422 VALIDATION_FAILED | Proposed |
| TC-CNT01-005-V03 | validation | sizeBytes: within the limit of the purpose -> 413 PAYLOAD_TOO_LARGE | Proposed |
| TC-CNT01-005-V04 | validation | content: type read from the content -> 422 with the reason | Proposed |
| TC-CNT01-005-W01 | workflow | Journey W13: the steps of the workflow that touch this story (W13 step s2) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CNT01-005-C01 | API-FIL-01 | pytest | Proposed |
| TC-CNT01-005-C02 | API-FIL-02 | pytest | Proposed |
| TC-CNT01-005-C03 | API-FIL-03 | pytest | Proposed |

## US-CNT01-006 - Platform loads the starting content of a tenant from the template (phase 1)

Type BE | workflow W13 | screens CNT-27

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CNT01-006-01 | Given a tenant that is set up before the release after 10 January, when the starting content is loaded from the Deepmindz template, then the stages, lessons, questions and approved answers appear in that tenant's library only, as Draft, and the load is all-or-nothing. | TC-CNT01-006-J01 (proposed), TC-CNT01-006-P01 (proposed) | Proposed |
| AC-US-CNT01-006-02 | Given the first tenant at the MVP, when its content is loaded, then the tenant's 431-question bank and sample lessons are present, and all other content is marked as sample until the tenant sends its own (details of the question load are in EPIC-CNT-02). | TC-CNT01-006-J02 (proposed), TC-CNT01-006-P02 (proposed) | Proposed |
| AC-US-CNT01-006-03 | Given the starting-content load, when a row or file is wrong, then the whole load is undone and nothing half-loaded stays. | TC-CNT01-006-S01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CNT01-006-N01 | negative or error | A wrong row or file: the whole load is undone and nothing half-loaded stays. | Proposed |
| TC-CNT01-006-N02 | negative or error | A repeat of the same load has no second effect. | Proposed |
| TC-CNT01-006-N03 | negative or error | A tenant that is suspended or offboarded cannot be loaded. | Proposed |
| TC-CNT01-006-V01 | validation | template file: readable rows with the agreed columns -> the load is refused as a whole with the row and reason | Proposed |
| TC-CNT01-006-V02 | validation | tenant: an active tenant -> the load is refused | Proposed |
| TC-CNT01-006-W01 | workflow | Journey W13: the steps of the workflow that touch this story (W13 step s1) | Proposed |

## US-CNT01-007 - Platform applies the shared rules of the content library (phase 1)

Type BE | workflow W13 | screens CNT-27

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CNT01-007-01 | Given content of any kind (lessons, videos, story cards, scenarios, questions, approved answers), when it is stored, then it carries the tenant id, and every read and write is limited to the tenant of the signed-in staff member; Deepmindz supplies no content to a tenant. | TC-CNT01-007-J01 (proposed), TC-CNT01-007-P01 (proposed) | Proposed |
| AC-US-CNT01-007-02 | Given the Content Owner adds, edits, archives or versions a question (API-CNT-13 to API-CNT-17, owned by US-CNT02-002 and US-CNT02-003), when it is stored, then it has a language and the old versions are kept. | TC-CNT01-007-J02 (proposed), TC-CNT01-007-P02 (proposed) | Proposed |
| AC-US-CNT01-007-03 | Given a spreadsheet with questions (API-CNT-30 to API-CNT-32, owned by US-CNT02-004 and US-CNT02-005), when it is checked and loaded, then missing numbers, answers other than 1 to 3, missing pictures and repeated questions are reported before anything is saved and loaded questions start as Draft. | TC-CNT01-007-J03 (proposed), TC-CNT01-007-P03 (proposed) | Proposed |
| AC-US-CNT01-007-04 | Given a question is stored (US-CNT02-002), then it has a language, an optional picture, a vehicle type from the list, an optional topic and an optional reason; the tenant confirms the types and topics. | TC-CNT01-007-J04 (proposed), TC-CNT01-007-P04 (proposed) | Proposed |
| AC-US-CNT01-007-05 | Given a question loaded with a number from the customer's file (US-CNT02-005), when it is stored, then that number is kept and can be found, so that a later correction is matched to the same question. | TC-CNT01-007-J05 (proposed), TC-CNT01-007-P05 (proposed) | Proposed |
| AC-US-CNT01-007-06 | Given the question list request (API-CNT-12, owned by US-CNT02-001), when filters by several vehicle types, topic, picture, status and missing numbers are combined, then only questions that meet all of them are returned. | TC-CNT01-007-J06 (proposed), TC-CNT01-007-P06 (proposed) | Proposed |
| AC-US-CNT01-007-07 | Given a number missing from a customer's file (US-CNT02-005), when the file is loaded, then it is kept as a Missing question row that filters can skip and the quiz never draws. | TC-CNT01-007-J07 (proposed), TC-CNT01-007-P07 (proposed) | Proposed |
| AC-US-CNT01-007-08 | Given answer videos or documents sent one by one or many at a time (API-CNT-26, API-FIL-01, API-FIL-02; owned by US-CNT04-002 and US-CNT01-005), when each file is checked for type, size, language and name, then nothing is saved for a refused file, the report lists the files accepted and refused with the reason and no fixed limit on the number of files applies. | TC-CNT01-007-J08 (proposed), TC-CNT01-007-P08 (proposed) | Proposed |
| AC-US-CNT01-007-09 | Given a video is registered or changed (API-CNT-26, API-CNT-27; owned by US-CNT04-002 and US-CNT04-003), then it has a language, a category, a length and a status and is linked to an approved answer or to a lesson. | TC-CNT01-007-J09 (proposed), TC-CNT01-007-P09 (proposed) | Proposed |
| AC-US-CNT01-007-10 | Given a video with no linked approved answer (US-CNT04-007), when the avatar asks for a video for a question, then this video is never given to it. | TC-CNT01-007-J10 (proposed), TC-CNT01-007-P10 (proposed) | Proposed |
| AC-US-CNT01-007-11 | Given a tenant that is suspended or offboarded, when its staff call a content operation, then the call is refused with the standard error. | TC-CNT01-007-S01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CNT01-007-N01 | negative or error | A rule that a later story changes is changed in its owner story; this story holds only the cross-check. | Proposed |
| TC-CNT01-007-N02 | negative or error | A video with no linked approved answer is never given to the avatar. | Proposed |
| TC-CNT01-007-V01 | validation | tenant id: present on every item -> the write is refused | Proposed |
| TC-CNT01-007-W01 | workflow | Journey W13: the steps of the workflow that touch this story (W13 step s2) | Proposed |

## US-CNT01-008 - Content Owner sees and orders the stages and lessons (phase 2)

Type FE | workflow W13 | screens CNT-27

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CNT01-008-01 | Given the tenant has stages, when CNT-27 opens, then each stage shows as a panel (Awareness, Education, Assessment for Suraksha Mitra) that opens to show its lessons, each row with a status label. | TC-CNT01-008-J01 (proposed), TC-CNT01-008-E01 (proposed) | Proposed |
| AC-US-CNT01-008-02 | Given a lesson row, when the Content Owner opens the row menu, then the menu offers Edit, Send for review, Publish, Unpublish and Delete; the entries that the status does not allow are not offered. | TC-CNT01-008-J02 (proposed), TC-CNT01-008-E02 (proposed) | Proposed |
| AC-US-CNT01-008-03 | Given a lesson row, when the Content Owner chooses Delete, then the page asks first; after the confirmation the delete request is sent (API-CNT-09) and the row is removed from the list. | TC-CNT01-008-J03 (proposed), TC-CNT01-008-E03 (proposed) | Proposed |
| AC-US-CNT01-008-04 | Given the Content Owner searches or filters and nothing matches, when the result is empty, then CNT-27 shows the no-match message and a way to clear the filter. | TC-CNT01-008-J04 (proposed), TC-CNT01-008-E04 (proposed) | Proposed |
| AC-US-CNT01-008-05 | Given a stage with no lessons, when CNT-27 shows that stage, then the panel says there are no lessons and offers Add lesson for that stage. | TC-CNT01-008-J05 (proposed), TC-CNT01-008-E05 (proposed) | Proposed |
| AC-US-CNT01-008-06 | Given the Add lesson button of a stage, when it is chosen, then CNT-28 opens with an empty form and that stage already selected; the Question bank link opens CNT-29. | TC-CNT01-008-J06 (proposed), TC-CNT01-008-E06 (proposed) | Proposed |
| AC-US-CNT01-008-07 | Given the Status flow note, when the page shows it, then it says that the Draft, In review, Published flow is a proposal that the customer has to confirm (open point P-2). | TC-CNT01-008-J07 (proposed), TC-CNT01-008-E07 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CNT01-008-N01 | negative or error | A stage with no lessons shows No lessons in Assessment yet with Customers do not see a stage until it has a published lesson. Add the first lesson. and an Add lesson button. | Proposed |
| TC-CNT01-008-N02 | negative or error | A search or status filter with no match shows No lessons match this search and status. in every stage and Clear filters. | Proposed |
| TC-CNT01-008-N03 | negative or error | The list fails to load: a message with Try again (suggested; not drawn). | Proposed |
| TC-CNT01-008-W01 | workflow | Journey W13: the steps of the workflow that touch this story (W13 step s2) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CNT01-008-C01 | API-CNT-01 | Playwright | Proposed |
| TC-CNT01-008-C02 | API-CNT-02 | Playwright | Proposed |
| TC-CNT01-008-C03 | API-CNT-03 | Playwright | Proposed |
| TC-CNT01-008-C04 | API-CNT-04 | Playwright | Proposed |
| TC-CNT01-008-C05 | API-CNT-05 | Playwright | Proposed |
| TC-CNT01-008-C09 | API-CNT-09 | Playwright | Proposed |
| TC-CNT01-008-C10 | API-CNT-10 | Playwright | Proposed |
| TC-CNT01-008-C11 | API-CNT-11 | Playwright | Proposed |

## US-CNT01-009 - Content Owner writes a lesson in English and Hindi (phase 2)

Type FE | workflow W13 | screens CNT-28

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CNT01-009-01 | Given a new lesson, when the Content Owner opens CNT-28 from Add lesson, then the form is empty, the stage is the one chosen, the status is Draft and the title, English text and Hindi text fields are empty. | TC-CNT01-009-J01 (proposed), TC-CNT01-009-E01 (proposed) | Proposed |
| AC-US-CNT01-009-02 | Given the lesson editor, when it opens an existing lesson (API-CNT-07), then it shows the title, the English and Hindi text, the picture, the stage and the status as saved. | TC-CNT01-009-J02 (proposed), TC-CNT01-009-E02 (proposed) | Proposed |
| AC-US-CNT01-009-03 | Given the Hindi text is missing on a Published lesson, when the editor shows the error, then the Hindi text area is marked, the message says Hindi is required to publish, and the typed English text is kept. | TC-CNT01-009-J03 (proposed), TC-CNT01-009-E03 (proposed) | Proposed |
| AC-US-CNT01-009-04 | Given the picture control, when the Content Owner chooses, replaces or removes the one picture of a lesson, then the editor shows a preview, and only one picture is kept per lesson. | TC-CNT01-009-J04 (proposed), TC-CNT01-009-E04 (proposed) | Proposed |
| AC-US-CNT01-009-05 | Given the stage and status dropdowns, when the editor opens, then the stage lists the tenant's stages (Awareness, Education, Assessment for Suraksha Mitra) and the status lists Draft, In review and Published. | TC-CNT01-009-J05 (proposed), TC-CNT01-009-E05 (proposed) | Proposed |
| AC-US-CNT01-009-06 | Given a valid lesson, when the Content Owner chooses Save lesson, then the lesson is saved and CNT-27 shows again with that row highlighted. | TC-CNT01-009-J06 (proposed), TC-CNT01-009-E06 (proposed) | Proposed |
| AC-US-CNT01-009-07 | Given unsaved changes, when the Content Owner chooses Back to lessons, then the page asks first with Stay and Leave without saving; Stay keeps the form, Leave returns to CNT-27 and drops the changes. | TC-CNT01-009-J07 (proposed), TC-CNT01-009-E07 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CNT01-009-N01 | negative or error | A Published lesson with the Hindi text missing: the banner This lesson is Published but the Hindi text is missing says a lesson cannot be published without Hindi and to add the Hindi title and text or set the status to Draft; the Hindi areas are marked and the typed English is kept. | Proposed |
| TC-CNT01-009-N02 | negative or error | A picture that is refused shows the reason and the lesson keeps its old picture. | Proposed |
| TC-CNT01-009-N03 | negative or error | Another person saved first: a message that the lesson was changed and nothing is lost (suggested wording). | Proposed |
| TC-CNT01-009-W01 | workflow | Journey W13: the steps of the workflow that touch this story (W13 step s2) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CNT01-009-C06 | API-CNT-06 | Playwright | Proposed |
| TC-CNT01-009-C07 | API-CNT-07 | Playwright | Proposed |
| TC-CNT01-009-C08 | API-CNT-08 | Playwright | Proposed |
| TC-CNT01-009-C01 | API-FIL-01 | Playwright | Proposed |
| TC-CNT01-009-C02 | API-FIL-02 | Playwright | Proposed |
| TC-CNT01-009-C03 | API-FIL-03 | Playwright | Proposed |

