# Test cases - EPIC-CNT-04 (v0.1)

Built by `build_cases.py` from `stories.json` and the tags `@tc` and `@ac` in the test files. Do not edit by hand: change the story or the test and run again.

## Summary

| Item | Count |
|---|---|
| Stories | 9 |
| Acceptance criteria | 51 |
| Criteria with an automated test case | 0 |
| Criteria without one (gap) | 51 |
| Automated test cases found for these stories | 0 |
| Proposed cases (no test yet) | 139 |

Letters (v1.1): per criterion J Jest or Vitest, P pytest, E Playwright (same IDs as the story test plan), S security, C contract; extra cases V validation, N negative or error, W workflow journey, K keyboard.

## US-CNT04-001 - Platform lists the answer videos with counts and filters (phase 1)

Type BE | workflow W13 | screens CNT-48

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CNT04-001-01 | Given a Content Owner, when the page loads (API-CNT-25), then the cards show Videos, Published, Shown first and FAQ videos not linked, and the table lists each video of the tenant with title, linked answer, category, topic, language, length and status. | TC-CNT04-001-J01 (proposed), TC-CNT04-001-P01 (proposed) | Proposed |
| AC-US-CNT04-001-02 | Given the video table, when a category (Frequently asked questions, Awareness, Education, Assessment), a topic, a language, a status or 'No linked answer' is chosen, or a search word is typed, then only matching videos are returned; the list can be sorted and paged so that hundreds of videos work. | TC-CNT04-001-J02 (proposed), TC-CNT04-001-P02 (proposed) | Proposed |
| AC-US-CNT04-001-03 | Given a published video that is not in the shown-first list, when a customer opens More questions, then its question stays available there grouped by its topic (EPIC-CNT-03). | TC-CNT04-001-J03 (proposed), TC-CNT04-001-P03 (proposed) | Proposed |
| AC-US-CNT04-001-04 | Given a user of tenant A, when they list, preview or change a video of tenant B by ID, then nothing is returned or changed. | TC-CNT04-001-S01 (proposed) | Proposed |
| AC-US-CNT04-001-05 | Given a title or search text with markup or script, when it is saved and shown in the table, then it is shown as plain text. | TC-CNT04-001-S02 (proposed) | Proposed |
| AC-US-CNT04-001-06 | Given a sort or filter name that is not on the allowed list, when it is sent, then it is refused. | TC-CNT04-001-S03 (proposed) | Proposed |
| AC-US-CNT04-001-07 | Given a request beyond the stated file size, page size or rate, when it is sent, then it is refused or limited with the standard error. | TC-CNT04-001-S04 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CNT04-001-N01 | negative or error | A user of another tenant gets nothing; a role that may not see videos is refused. | Proposed |
| TC-CNT04-001-N02 | negative or error | A title or search text with markup or script is returned as plain text. | Proposed |
| TC-CNT04-001-N03 | negative or error | A sort or filter name that is not on the list is refused; a page above the maximum or over the rate limit is limited. | Proposed |
| TC-CNT04-001-V01 | validation | filters: names on the allow-list -> 422 VALIDATION_FAILED | Proposed |
| TC-CNT04-001-V02 | validation | limit: 1 to 100 -> 422 VALIDATION_FAILED | Proposed |
| TC-CNT04-001-W01 | workflow | Journey W13: the steps of the workflow that touch this story (W13 step s2) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CNT04-001-C25 | API-CNT-25 | pytest | Proposed |

## US-CNT04-002 - Platform registers an uploaded video and links it to an answer (phase 1)

Type BE | workflow W13 | screens CNT-48

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CNT04-002-01 | Given a finished upload (API-FIL-02 (US-CNT01-005)), when the video is registered (API-CNT-26), then it needs a title, a category, a language that the tenant offers and, for the category Frequently asked questions, a linked approved answer of the same tenant; it is saved as Draft with the length that the platform read from the file. | TC-CNT04-002-J01 (proposed), TC-CNT04-002-P01 (proposed) | Proposed |
| AC-US-CNT04-002-02 | Given the language field, when the tenant offers English and Hindi, then a video can have one language each, and the platform keeps at most one video for each answer and language. | TC-CNT04-002-J02 (proposed), TC-CNT04-002-P02 (proposed) | Proposed |
| AC-US-CNT04-002-03 | Given a video length outside 36 to 60 seconds (C-D9), when it is registered, then the API refuses it or warns; the limit is to be confirmed (P-1). | TC-CNT04-002-J03 (proposed), TC-CNT04-002-P03 (proposed) | Proposed |
| AC-US-CNT04-002-04 | Given the platform holds videos in the categories frequently asked questions, awareness, education and assessment, when a lesson or the quiz uses a video, then it uses a link to the same stored video and not a copy; one video can be used in more than one place. | TC-CNT04-002-J04 (proposed), TC-CNT04-002-P04 (proposed) | Proposed |
| AC-US-CNT04-002-05 | Given a user of tenant A, when they list, preview or change a video of tenant B by ID, then nothing is returned or changed. | TC-CNT04-002-S01 (proposed) | Proposed |
| AC-US-CNT04-002-06 | Given a role that is not Content Owner (and not Platform Administrator for support), when it calls API-CNT-26 to API-CNT-29, then the call is refused and logged even if the button is hidden. | TC-CNT04-002-S02 (proposed) | Proposed |
| AC-US-CNT04-002-07 | Given a title or search text with markup or script, when it is saved and shown in the table, then it is shown as plain text. | TC-CNT04-002-S03 (proposed) | Proposed |
| AC-US-CNT04-002-08 | Given a registration where the file record is saved but the video record fails, when the call fails, then the earlier write is undone. | TC-CNT04-002-S04 (proposed) | Proposed |
| AC-US-CNT04-002-09 | Given an upload, publish, retire or shown-first change, when it is done, then the audit log records who, what, when and the old and new state. | TC-CNT04-002-S05 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CNT04-002-N01 | negative or error | A role that is not the Content Owner (or the Platform Administrator for support) is refused and logged. | Proposed |
| TC-CNT04-002-N02 | negative or error | A video or answer of another tenant is never read or linked. | Proposed |
| TC-CNT04-002-N03 | negative or error | A registration where the file record is saved but the video record fails is undone. | Proposed |
| TC-CNT04-002-N04 | negative or error | A repeat upload of the same file makes one video record only (open point P-5). | Proposed |
| TC-CNT04-002-V01 | validation | title: 2 to 120, plain text -> 422 names the field | Proposed |
| TC-CNT04-002-V02 | validation | language: a language the tenant offers -> 422 names the field | Proposed |
| TC-CNT04-002-V03 | validation | answerId: an approved answer of the tenant when category is faq -> 422 names the field | Proposed |
| TC-CNT04-002-W01 | workflow | Journey W13: the steps of the workflow that touch this story (W13 step s2) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CNT04-002-C26 | API-CNT-26 | pytest | Proposed |

## US-CNT04-003 - Platform edits, publishes, retires and removes a video (phase 1)

Type BE | workflow W13 | screens CNT-48

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CNT04-003-01 | Given a video in the state Draft or In review, when the Content Owner publishes it (API-CNT-27), then it is published only if it is linked to an approved answer; otherwise the call is refused with the message 'Link before publishing'. | TC-CNT04-003-J01 (proposed), TC-CNT04-003-P01 (proposed) | Proposed |
| AC-US-CNT04-003-02 | Given Retire or delete on a published video (API-CNT-27, API-CNT-28), when it is done, then the video is no longer given to the chat and the answer falls back to text read aloud. | TC-CNT04-003-J02 (proposed), TC-CNT04-003-P02 (proposed) | Proposed |
| AC-US-CNT04-003-03 | Given a user of tenant A, when they list, preview or change a video of tenant B by ID, then nothing is returned or changed. | TC-CNT04-003-S01 (proposed) | Proposed |
| AC-US-CNT04-003-04 | Given a role that is not Content Owner (and not Platform Administrator for support), when it calls API-CNT-26 to API-CNT-29, then the call is refused and logged even if the button is hidden. | TC-CNT04-003-S02 (proposed) | Proposed |
| AC-US-CNT04-003-05 | Given a video state, when a change that is not allowed is asked (for example Retired to Published without review), then it is refused and the state stays. | TC-CNT04-003-S03 (proposed) | Proposed |
| AC-US-CNT04-003-06 | Given a publish or retire sent twice, when the second arrives, then it has no second effect. | TC-CNT04-003-S04 (proposed) | Proposed |
| AC-US-CNT04-003-07 | Given an upload, publish, retire or shown-first change, when it is done, then the audit log records who, what, when and the old and new state. | TC-CNT04-003-S05 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CNT04-003-N01 | negative or error | A change that is not allowed (for example Retired to Published without review) is refused and the state stays. | Proposed |
| TC-CNT04-003-N02 | negative or error | A repeated publish or retire has no second effect. | Proposed |
| TC-CNT04-003-N03 | negative or error | A role without the content right is refused and logged. | Proposed |
| TC-CNT04-003-V01 | validation | status step: allowed steps only -> 409 CONFLICT, state stays | Proposed |
| TC-CNT04-003-V02 | validation | answerId: an approved answer of the tenant -> 422 'Link before publishing' for publish | Proposed |
| TC-CNT04-003-W01 | workflow | Journey W13: the steps of the workflow that touch this story (W13 step s4) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CNT04-003-C27 | API-CNT-27 | pytest | Proposed |
| TC-CNT04-003-C28 | API-CNT-28 | pytest | Proposed |

## US-CNT04-004 - Platform keeps the questions shown first in the avatar window (phase 1)

Type BE | workflow W13 | screens CNT-48

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CNT04-004-01 | Given the Shown first list, when the Content Owner sets the order (API-CNT-29), then only published videos linked to an approved answer are accepted, the order is saved, and at most 8 are allowed; a ninth is refused with a message. | TC-CNT04-004-J01 (proposed), TC-CNT04-004-P01 (proposed) | Proposed |
| AC-US-CNT04-004-02 | Given a role that is not Content Owner (and not Platform Administrator for support), when it calls API-CNT-26 to API-CNT-29, then the call is refused and logged even if the button is hidden. | TC-CNT04-004-S01 (proposed) | Proposed |
| AC-US-CNT04-004-03 | Given an upload, publish, retire or shown-first change, when it is done, then the audit log records who, what, when and the old and new state. | TC-CNT04-004-S02 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CNT04-004-N01 | negative or error | A role without the content right is refused and logged. | Proposed |
| TC-CNT04-004-N02 | negative or error | A repeat of the same list has no second effect. | Proposed |
| TC-CNT04-004-V01 | validation | videoIds: up to 8, published and linked -> 422 names the item | Proposed |
| TC-CNT04-004-W01 | workflow | Journey W13: the steps of the workflow that touch this story (W13 step s4) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CNT04-004-C29 | API-CNT-29 | pytest | Proposed |

## US-CNT04-005 - Platform checks many video files before anything is saved (phase 1)

Type BE | workflow W13 | screens CNT-48

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CNT04-005-01 | Given the Upload many files panel, when files are chosen, then every file is checked for type, size, matching answer and language before anything is saved, and the report says how many are ready, how many will be linked later and how many were refused. | TC-CNT04-005-J01 (proposed), TC-CNT04-005-P01 (proposed) | Proposed |
| AC-US-CNT04-005-02 | Given a file named for an answer and language (for example helmet-which-to-buy_en.mp4), when it matches an approved answer, then the report shows 'Matched to answer A-04, English' with the length; when no answer has that name, the report shows that it is loaded as an unlinked draft that the avatar cannot use until it is linked. | TC-CNT04-005-J02 (proposed), TC-CNT04-005-P02 (proposed) | Proposed |
| AC-US-CNT04-005-03 | Given a file with a type that is not .mp4 (for example .mov), or larger than 200 MB, when it is checked, then it is refused with the reason ('File type .mov is not accepted. Use .mp4', 'The file is larger than 200 MB') and nothing is saved for it. | TC-CNT04-005-J03 (proposed), TC-CNT04-005-P03 (proposed) | Proposed |
| AC-US-CNT04-005-04 | Given the refused files in the report, when the Content Owner continues, then only the ready and the link-later files are saved as drafts; the refused files are not. | TC-CNT04-005-J04 (proposed), TC-CNT04-005-P04 (proposed) | Proposed |
| AC-US-CNT04-005-05 | Given an upload is cancelled or the connection fails, when the file did not arrive complete, then no video record is made for it; files that finished keep their drafts. | TC-CNT04-005-J05 (proposed), TC-CNT04-005-P05 (proposed) | Proposed |
| AC-US-CNT04-005-06 | Given a file whose content is not a video of the accepted type (by content, not by name), too large, with an unsafe name or damaged, when it is uploaded (API-FIL-01 (US-CNT01-005), API-FIL-02 (US-CNT01-005)), then it is refused. | TC-CNT04-005-S01 (proposed) | Proposed |
| AC-US-CNT04-005-07 | Given a request beyond the stated file size, page size or rate, when it is sent, then it is refused or limited with the standard error. | TC-CNT04-005-S02 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CNT04-005-N01 | negative or error | A harmful or damaged file is refused without stopping the others. | Proposed |
| TC-CNT04-005-N02 | negative or error | Many files sent quickly are limited with the standard error. | Proposed |
| TC-CNT04-005-N03 | negative or error | No fixed limit on the number of files applies to a tenant. | Proposed |
| TC-CNT04-005-V01 | validation | type: .mp4 by content -> refused with the reason | Proposed |
| TC-CNT04-005-V02 | validation | size: within the limit -> refused with the reason | Proposed |
| TC-CNT04-005-V03 | validation | name: answer and language, plain characters -> loaded unlinked or refused | Proposed |
| TC-CNT04-005-W01 | workflow | Journey W13: the steps of the workflow that touch this story (W13 step s2) | Proposed |

## US-CNT04-006 - Platform prepares each uploaded video for a weak network (phase 1)

Type BE | workflow W7 | screens CNT-48

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CNT04-006-01 | Given a video is uploaded, when the upload is complete, then the background step reads its length and format and makes a small rendition for weak networks; delivery is through the delivery network from cloud storage so that more videos and customers need no platform change. | TC-CNT04-006-J01 (proposed), TC-CNT04-006-P01 (proposed) | Proposed |
| AC-US-CNT04-006-02 | Given a stored video, when it is read for delivery, then its stored checksum is checked and a changed file is refused. | TC-CNT04-006-S01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CNT04-006-N01 | negative or error | The background step fails: the video stays Draft with a note and the Content Owner is told on the page. | Proposed |
| TC-CNT04-006-N02 | negative or error | A video that cannot be read is refused at registration. | Proposed |
| TC-CNT04-006-V01 | validation | file: readable video -> video stays Draft with a note | Proposed |
| TC-CNT04-006-W01 | workflow | Journey W7: the steps of the workflow that touch this story (W7 step s5) | Proposed |

## US-CNT04-007 - Platform gives the chat the answer text and a safe video address (phase 1)

Type BE | workflow W7 | screens CNT-48

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CNT04-007-01 | Given a customer question that matches an approved answer, when the chat adapter asks the platform, then the platform returns the answer text, the video id and the address of the video in the customer's language if a published video exists; no video is made, converted or lip-synced while the customer waits. | TC-CNT04-007-J01 (proposed), TC-CNT04-007-P01 (proposed) | Proposed |
| AC-US-CNT04-007-02 | Given the chat asks for a video, when the platform answers, then the address points to the complete file, with its length and the address of a small rendition, so the chat can load the whole video before showing it (the fade in the same frame is done by the chat). | TC-CNT04-007-J02 (proposed), TC-CNT04-007-P02 (proposed) | Proposed |
| AC-US-CNT04-007-03 | Given the chat needs to start the video, when the platform answers, then the answer text is always included, so that the chat can show a play button when the phone or browser blocks sound (the play button is done by the chat). | TC-CNT04-007-J03 (proposed), TC-CNT04-007-P03 (proposed) | Proposed |
| AC-US-CNT04-007-04 | Given subtitles are always on, replay and sound are customer controls and the answer text is kept in the transcript, when the platform answers, then it gives the answer text in the customer's language and writes the answer to the answer log with the version used (the controls are done by the chat). | TC-CNT04-007-J04 (proposed), TC-CNT04-007-P04 (proposed) | Proposed |
| AC-US-CNT04-007-05 | Given a video ends, when the chat returns to the idle animation, then no call to the platform is needed to keep the window open; the platform only gets the next question (behaviour of the chat, out of scope here). | TC-CNT04-007-J05 (proposed), TC-CNT04-007-P05 (proposed) | Proposed |
| AC-US-CNT04-007-06 | Given the customer's language has no video for the answer, when the chat asks, then the platform returns the answer text in that language, no video id and the flag 'read aloud' so the avatar speaks it and shows it in the transcript. | TC-CNT04-007-J06 (proposed), TC-CNT04-007-P06 (proposed) | Proposed |
| AC-US-CNT04-007-07 | Given a video record exists but the file is missing or cannot be loaded, when the chat reports it or the platform cannot sign the address, then the answer is returned as text with the flag 'read aloud' and the code 'video not available', so the chat can show a short message (FR-056). | TC-CNT04-007-J07 (proposed), TC-CNT04-007-P07 (proposed) | Proposed |
| AC-US-CNT04-007-08 | Given the address of a video, when it is created for the chat, then it works only for that tenant's video, expires after a short time and is not valid for another file. | TC-CNT04-007-S01 (proposed) | Proposed |
| AC-US-CNT04-007-09 | Given a call from the chat to the platform adapter, when it has no valid session or signature, or it is an old or repeated call, then it is refused. | TC-CNT04-007-S02 (proposed) | Proposed |
| AC-US-CNT04-007-10 | Given an error in the permission or address check, when the request is handled, then it is refused and no address is returned. | TC-CNT04-007-S03 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CNT04-007-N01 | negative or error | An address that expired is refused and the chat asks again. | Proposed |
| TC-CNT04-007-N02 | negative or error | An error in the permission or address check returns no address. | Proposed |
| TC-CNT04-007-N03 | negative or error | An old or repeated call is refused. | Proposed |
| TC-CNT04-007-V01 | validation | signature and time: valid, not repeated -> call refused | Proposed |
| TC-CNT04-007-V02 | validation | session: a tenant's session -> call refused | Proposed |
| TC-CNT04-007-V03 | validation | language: a language of the tenant -> text in the default language | Proposed |
| TC-CNT04-007-W01 | workflow | Journey W7: the steps of the workflow that touch this story (W7 step s5) | Proposed |

## US-CNT04-008 - Platform stores a language-model answer with no video (phase 1)

Type BE | workflow W7 | screens CNT-48

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CNT04-008-01 | Given an answer written by the language model, when the chat sends it to the platform, then it is stored with the tenant's 'Agent response' label, no video id, the flag 'read aloud' and the flag 'not lip-synced animation'; the platform never links a video to it. | TC-CNT04-008-J01 (proposed), TC-CNT04-008-P01 (proposed) | Proposed |
| AC-US-CNT04-008-02 | Given a call from the chat to the platform adapter, when it has no valid session or signature, or it is an old or repeated call, then it is refused. | TC-CNT04-008-S01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CNT04-008-N01 | negative or error | A call without a valid signature is refused. | Proposed |
| TC-CNT04-008-N02 | negative or error | The label is shown as plain text. | Proposed |
| TC-CNT04-008-V01 | validation | flags: no video id with a model answer -> refused | Proposed |
| TC-CNT04-008-W01 | workflow | Journey W7: the steps of the workflow that touch this story (W7 step s7) | Proposed |

## US-CNT04-009 - Content Owner uploads, checks and orders the answer videos (phase 2)

Type FE | workflow W13 | screens CNT-48

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CNT04-009-01 | Given the video table, when it is shown, then a published video has the actions Preview and Retire and a draft or in-review video has Preview and Publish. | TC-CNT04-009-J01 (proposed), TC-CNT04-009-E01 (proposed) | Proposed |
| AC-US-CNT04-009-02 | Given a tenant with no video, when the page loads, then the cards show 0 and the page shows 'No videos yet' with Upload one video and Upload many files, and 'No suggested questions yet' in the shown-first list. | TC-CNT04-009-J02 (proposed), TC-CNT04-009-E02 (proposed) | Proposed |
| AC-US-CNT04-009-03 | Given uploads in progress, when the page shows them, then each file has a name, a percentage bar and a text (Waiting, Uploading with MB sent, Done checking), and a Cancel upload button stops the files that are not finished. | TC-CNT04-009-J03 (proposed), TC-CNT04-009-E03 (proposed) | Proposed |
| AC-US-CNT04-009-04 | Given the page note 'Videos are recorded outside the platform', when the page loads, then it is shown; no operation on this page makes or changes a video by speech or lip-sync. | TC-CNT04-009-J04 (proposed), TC-CNT04-009-E04 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CNT04-009-N01 | negative or error | No videos yet: the cards show 0, the page says No videos yet - Upload the first answer video, or many files at once. and No suggested questions yet - Switch one on in the table below. | Proposed |
| TC-CNT04-009-N02 | negative or error | File refused: the report says File type .mov is not accepted. Use .mp4. or The file is larger than 200 MB., and the refused files are not saved. | Proposed |
| TC-CNT04-009-N03 | negative or error | A ninth shown-first question: a message that at most 8 are allowed. | Proposed |
| TC-CNT04-009-W01 | workflow | Journey W13: the steps of the workflow that touch this story (W13 step s2) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CNT04-009-C25 | API-CNT-25 | Playwright | Proposed |
| TC-CNT04-009-C26 | API-CNT-26 | Playwright | Proposed |
| TC-CNT04-009-C27 | API-CNT-27 | Playwright | Proposed |
| TC-CNT04-009-C28 | API-CNT-28 | Playwright | Proposed |
| TC-CNT04-009-C29 | API-CNT-29 | Playwright | Proposed |

