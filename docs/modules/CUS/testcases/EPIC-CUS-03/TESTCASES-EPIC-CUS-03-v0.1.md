# Test cases - EPIC-CUS-03 (v0.1)

Built by `build_cases.py` from `stories.json` and the tags `@tc` and `@ac` in the test files. Do not edit by hand: change the story or the test and run again.

## Summary

| Item | Count |
|---|---|
| Stories | 12 |
| Acceptance criteria | 173 |
| Criteria with an automated test case | 0 |
| Criteria without one (gap) | 173 |
| Automated test cases found for these stories | 0 |
| Proposed cases (no test yet) | 397 |

Letters (v1.1): per criterion J Jest or Vitest, P pytest, E Playwright (same IDs as the story test plan), S security, C contract; extra cases V validation, N negative or error, W workflow journey, K keyboard.

## US-CUS03-001 - Platform serves the programme: stages, parts and order, the same for every customer

Type BE | workflow W6 | screens CUS-05

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS03-001-01 | Given the tenant's stages, when the programme is read, then each stage carries its name, its parts and its time, and the state (done, open, locked) is added by the progress read of US-CUS02-004. | TC-CUS03-001-J01 (proposed), TC-CUS03-001-P01 (proposed) | Proposed |
| AC-US-CUS03-001-02 | Given a tenant that renamed, added or reordered stages, when CUS-05 opens, then the cards follow the tenant's names and order without a change to the platform, and no stage name is fixed in the screen's code. | TC-CUS03-001-J02 (proposed), TC-CUS03-001-P02 (proposed) | Proposed |
| AC-US-CUS03-001-03 | Given the tenant adds a stage, renames one or changes the order, when the customer next opens the home screen, then the new stage list shows without a platform change; a stage with lessons can be hidden but not deleted. | TC-CUS03-001-J03 (proposed), TC-CUS03-001-P03 (proposed) | Proposed |
| AC-US-CUS03-001-04 | Given a request for the programme or the progress without a valid session, when it reaches the server, then it is refused with the standard error and a security-log entry is written; no stage or progress is returned. | TC-CUS03-001-S01 (proposed) | Proposed |
| AC-US-CUS03-001-05 | Given a signed-in customer, when they change an identifier in a request to read another customer's progress or another tenant's programme, then nothing of the other record is returned. | TC-CUS03-001-S02 (proposed) | Proposed |
| AC-US-CUS03-001-06 | Given the permission or tenant-setting lookup fails inside the server, when the home screen data is requested, then the request is refused and no stage is shown as open by default. | TC-CUS03-001-S03 (proposed) | Proposed |
| AC-US-CUS03-001-07 | Given a stage or lesson list that grows, when the list is requested, then page size and sort are limited to the contract's allowed values. | TC-CUS03-001-S04 (proposed) | Proposed |
| AC-US-CUS03-001-08 | Given a failure on any programme call, when the server answers, then the body is the standard failure body without stack, query or library names. | TC-CUS03-001-S05 (proposed) | Proposed |
| AC-US-CUS03-001-09 | Given the programme definition is the same for every customer of a tenant, when it is cached by version and ETag, then no customer state is inside it. | TC-CUS03-001-S06 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS03-001-N01 | negative or error | No valid session: the standard 401 and a security-log entry; nothing returned. | Proposed |
| TC-CUS03-001-N02 | negative or error | A tenant or customer identifier in the request is ignored: only the signed-in tenant's programme is returned. | Proposed |
| TC-CUS03-001-N03 | negative or error | The tenant lookup fails: the request is refused, never answered with a default programme. | Proposed |
| TC-CUS03-001-N04 | negative or error | A page size or sort outside the contract's allowed values is refused. | Proposed |
| TC-CUS03-001-V01 | validation | If-None-Match: an ETag or none -> ignore if unknown | Proposed |
| TC-CUS03-001-V02 | validation | page size, sort: contract values -> 422 | Proposed |
| TC-CUS03-001-W01 | workflow | Journey W6: the steps of the workflow that touch this story (W6 step s2) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CUS03-001-C01 | API-PRG-01 | pytest | Proposed |

## US-CUS03-002 - Platform works out each stage's state, the next step and the unlock order

Type BE | workflow W6 | screens CUS-05, CUS-08

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS03-002-01 | Given Awareness is open and Education and Assessment are locked, when the home screen opens, then the Awareness card is highlighted and the other two cards show a lock. | TC-CUS03-002-J01 (proposed), TC-CUS03-002-P01 (proposed) | Proposed |
| AC-US-CUS03-002-02 | Given the tenant keeps the default unlock order, when the customer taps a locked stage card, then the stage does not open and the customer stays on CUS-05. | TC-CUS03-002-J02 (proposed), TC-CUS03-002-P02 (proposed) | Proposed |
| AC-US-CUS03-002-03 | Given the tenant has turned unlock order off, when CUS-05 opens, then no stage shows a lock and every stage card can be opened. | TC-CUS03-002-J03 (proposed), TC-CUS03-002-P03 (proposed) | Proposed |
| AC-US-CUS03-002-04 | Given the customer has progress, when CUS-05 opens, then the primary button at the bottom names the next step (for example 'Continue: Safety tips') and opens the next lesson. | TC-CUS03-002-J04 (proposed), TC-CUS03-002-P04 (proposed) | Proposed |
| AC-US-CUS03-002-05 | Given a stage with skipped tips, when the customer looks at its card, then the stage is not shown as done. | TC-CUS03-002-J05 (proposed), TC-CUS03-002-P05 (proposed) | Proposed |
| AC-US-CUS03-002-06 | Given a customer with no progress, when the progress is read, then only the first stage is open and the next step is 'Start' followed by the first lesson's name taken from the tenant data. | TC-CUS03-002-J06 (proposed), TC-CUS03-002-P06 (proposed) | Proposed |
| AC-US-CUS03-002-07 | Given every stage is done and the quiz is passed, when the progress is read, then every stage is done and the next step is the certificate. | TC-CUS03-002-J07 (proposed), TC-CUS03-002-P07 (proposed) | Proposed |
| AC-US-CUS03-002-08 | Given all stages are done, when the next step is read, then it is the certificate, and 'take the quiz again' is offered as a second action (retakes unlimited by default, K-D21). | TC-CUS03-002-J08 (proposed), TC-CUS03-002-P08 (proposed) | Proposed |
| AC-US-CUS03-002-09 | Given a finished stage, when it is opened for review, then its progress does not change. | TC-CUS03-002-J09 (proposed), TC-CUS03-002-P09 (proposed) | Proposed |
| AC-US-CUS03-002-10 | Given a customer's progress, when it is saved from one device, then it is shown the same on another device (API-PRG-04 (US-CUS02-005), API-PRG-02 (US-CUS02-004)). | TC-CUS03-002-J10 (proposed), TC-CUS03-002-P10 (proposed) | Proposed |
| AC-US-CUS03-002-11 | Given a lesson changes (a tip is seen or skipped), when it is saved, then the stage status and percent are recalculated on the server, not typed in content. | TC-CUS03-002-J11 (proposed), TC-CUS03-002-P11 (proposed) | Proposed |
| AC-US-CUS03-002-12 | Given the stage list in Education includes a module that is not switched on for the tenant, when completion is worked out, then that module is not counted and does not hold the stage open. | TC-CUS03-002-J12 (proposed), TC-CUS03-002-P12 (proposed) | Proposed |
| AC-US-CUS03-002-13 | Given a stage that is locked for this customer, when the customer's app calls the stage or its lessons directly on the API, then the server refuses it, because the lock is not only a screen rule. | TC-CUS03-002-S01 (proposed) | Proposed |
| AC-US-CUS03-002-14 | Given the progress response, when it is read, then it carries no mobile number and no other personal field, and the response tells browsers and proxies not to store it. | TC-CUS03-002-S02 (proposed) | Proposed |
| AC-US-CUS03-002-15 | Given the permission or tenant-setting lookup fails inside the server, when the home screen data is requested, then the request is refused and no stage is shown as open by default. | TC-CUS03-002-S03 (proposed) | Proposed |
| AC-US-CUS03-002-16 | Given a customer idle for 90 seconds, when the 20-second notice passes, then the session ends and the next request is refused. | TC-CUS03-002-S04 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS03-002-N01 | negative or error | The tenant switched a module off (hazard, reaction time): it is not counted and does not hold the stage open. | Proposed |
| TC-CUS03-002-N02 | negative or error | The permission or setting lookup fails: the request is refused and no stage is shown as open by default. | Proposed |
| TC-CUS03-002-N03 | negative or error | A customer idle past the limit: the next request is refused (US-CUS02-003). | Proposed |
| TC-CUS03-002-N04 | negative or error | Two devices: the later saved tip wins and the stage state is recalculated from the stored tips. | Proposed |
| TC-CUS03-002-V01 | validation | stageId, lessonId: of the tenant and unlocked for the customer -> refuse with the standard error | Proposed |
| TC-CUS03-002-W01 | workflow | Journey W6: the steps of the workflow that touch this story (W6 steps s4, s5) | Proposed |

## US-CUS03-003 - Platform serves a lesson with its tips, pictures and clips in the customer's language

Type BE | workflow W6 | screens CUS-06, CUS-07

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS03-003-01 | Given a tip whose picture was made by AI, when it is shown, then the picture carries the label 'AI-generated picture'. | TC-CUS03-003-J01 (proposed), TC-CUS03-003-P01 (proposed) | Proposed |
| AC-US-CUS03-003-02 | Given a tip whose picture was not made by AI, when it is shown, then no 'AI-generated picture' label is shown. | TC-CUS03-003-J02 (proposed), TC-CUS03-003-P02 (proposed) | Proposed |
| AC-US-CUS03-003-03 | Given every picture, when it is shown, then it has alternative text from the content version. | TC-CUS03-003-J03 (proposed), TC-CUS03-003-P03 (proposed) | Proposed |
| AC-US-CUS03-003-04 | Given a tip has text, when the customer has the tenant's inspection guide messages, then the tips shown are those of the tenant's own inspection guide and safety messages (for the first tenant: brakes, tyres, lamps and horn, mirrors, chain). | TC-CUS03-003-J04 (proposed), TC-CUS03-003-P04 (proposed) | Proposed |
| AC-US-CUS03-003-05 | Given a tip that has no Hindi text, when the customer's language is Hindi, then the tip is shown in the tenant's default language and the customer is not blocked. | TC-CUS03-003-J05 (proposed), TC-CUS03-003-P05 (proposed) | Proposed |
| AC-US-CUS03-003-06 | Given a tip has a clip that is not available, when the tip opens, then the text read aloud is used instead (API-PRG-03). | TC-CUS03-003-J06 (proposed), TC-CUS03-003-P06 (proposed) | Proposed |
| AC-US-CUS03-003-07 | Given the tips of this lesson, when they are shown in the MVP, then they are text and pictures only. | TC-CUS03-003-J07 (proposed), TC-CUS03-003-P07 (proposed) | Proposed |
| AC-US-CUS03-003-08 | Given a tenant's programme, when the content owner loads the Awareness tips, then every tip has a picture, a heading and short text in each language the tenant has switched on, and videos are not part of the MVP. | TC-CUS03-003-J08 (proposed), TC-CUS03-003-P08 (proposed) | Proposed |
| AC-US-CUS03-003-09 | Content rule (helmet tips): Given the tenant's Awareness stage, when the helmet module is loaded, then it offers myth-or-fact items, a fit and strap check guide, and a spot-the-ISI-mark item, each as text and pictures. | TC-CUS03-003-J09 (proposed), TC-CUS03-003-P09 (proposed) | Proposed |
| AC-US-CUS03-003-10 | Content rule (helmet tips): Given a myth-or-fact or ISI-mark item, when the customer chooses, then the item gives instant feedback and a short explanation. | TC-CUS03-003-J10 (proposed), TC-CUS03-003-P10 (proposed) | Proposed |
| AC-US-CUS03-003-11 | Content rule (helmet tips): Given the customer has seen or answered every helmet item, when the last is done, then the module is marked complete. | TC-CUS03-003-J11 (proposed), TC-CUS03-003-P11 (proposed) | Proposed |
| AC-US-CUS03-003-12 | Content rule (family story): Given the family story module, when the customer reads it, then each scene shows a picture and text and two or three choice buttons, and each choice leads to a result text. | TC-CUS03-003-J12 (proposed), TC-CUS03-003-P12 (proposed) | Proposed |
| AC-US-CUS03-003-13 | Content rule (family story): Given the customer makes a choice in the family story, when it is saved, then only the module progress is kept; no information about any child or any choice is collected or kept. | TC-CUS03-003-J13 (proposed), TC-CUS03-003-P13 (proposed) | Proposed |
| AC-US-CUS03-003-14 | Content rule (family story): Given the tenant supplies a child-helmet offer, when the story ends, then the offer is shown as a reward link; when the tenant supplies none, then no link is shown. | TC-CUS03-003-J14 (proposed), TC-CUS03-003-P14 (proposed) | Proposed |
| AC-US-CUS03-003-15 | Content rule (family story): Given the MVP, when the family story is shown, then it is text and pictures inside the Education stage; other formats are a later feature. | TC-CUS03-003-J15 (proposed), TC-CUS03-003-P15 (proposed) | Proposed |
| AC-US-CUS03-003-16 | Given a customer who has not unlocked this stage, when they request the lesson by its identifier (API-PRG-03), then the server refuses it and returns no tip content. | TC-CUS03-003-S01 (proposed) | Proposed |
| AC-US-CUS03-003-17 | Given a lesson identifier that belongs to another tenant, when a signed-in customer requests it, then the server returns not found and the content is not returned. | TC-CUS03-003-S02 (proposed) | Proposed |
| AC-US-CUS03-003-18 | Given a picture or clip address, when it is used after its time limit, then the file is not served; and when a stored file's checksum has changed, then the file is refused. | TC-CUS03-003-S03 (proposed) | Proposed |
| AC-US-CUS03-003-19 | Given a locked stage, when the Education lesson is requested directly, then it is refused. | TC-CUS03-003-S04 (proposed) | Proposed |
| AC-US-CUS03-003-20 | Given a customer's progress and a vehicle model, when the tenant retention rule is set (Q-009), then no new personal data field is added by this epic: only the stage and lesson state, the vehicle model and the language are kept. | TC-CUS03-003-S05 (proposed) | Proposed |
| AC-US-CUS03-003-21 | Given the family story and the reaction-time test, when they run, then no child data and no reaction time is written to any log. | TC-CUS03-003-S06 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS03-003-N01 | negative or error | A lesson of another tenant: 404, no content. A locked stage: refused, no tip. | Proposed |
| TC-CUS03-003-N02 | negative or error | A signed address used after its time limit, or a file whose checksum changed: not served. | Proposed |
| TC-CUS03-003-N03 | negative or error | A tenant who loads a tip without a picture in a language is warned that it is untranslated (open point P-11). | Proposed |
| TC-CUS03-003-N04 | negative or error | The tenant has loaded only English: the Hindi tip falls back to English. | Proposed |
| TC-CUS03-003-V01 | validation | lessonId: a lesson of the tenant -> 404 | Proposed |
| TC-CUS03-003-V02 | validation | language: en or hi -> 422 | Proposed |
| TC-CUS03-003-V03 | validation | modelId: in the tenant's list -> 422 | Proposed |
| TC-CUS03-003-W01 | workflow | Journey W6: the steps of the workflow that touch this story (W6 step s3) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CUS03-003-C03 | API-PRG-03 | pytest | Proposed |

## US-CUS03-004 - Platform keeps a skipped tip 'not seen' and completes a stage only when every tip is seen

Type BE | workflow W6 | screens CUS-06, CUS-07

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS03-004-01 | Given a tip, when it is saved as seen (API-PRG-04 (US-CUS02-005)), then the tip is stored as seen and the stage is recalculated. | TC-CUS03-004-J01 (proposed), TC-CUS03-004-P01 (proposed) | Proposed |
| AC-US-CUS03-004-02 | Given a tip, when it is saved as skipped, then it is stored as skipped and the stage stays open. | TC-CUS03-004-J02 (proposed), TC-CUS03-004-P02 (proposed) | Proposed |
| AC-US-CUS03-004-03 | Given a skipped tip, when the customer has not gone back to it, then it stays 'not seen' and is not counted as seen in the summary. | TC-CUS03-004-J03 (proposed), TC-CUS03-004-P03 (proposed) | Proposed |
| AC-US-CUS03-004-04 | Given the customer finishes the last tip with every tip seen, when it is saved, then the module is marked complete for this customer. | TC-CUS03-004-J04 (proposed), TC-CUS03-004-P04 (proposed) | Proposed |
| AC-US-CUS03-004-05 | Given the customer chose Not now on the skipped-tips notice, when the stage is read, then it stays open and not done. | TC-CUS03-004-J05 (proposed), TC-CUS03-004-P05 (proposed) | Proposed |
| AC-US-CUS03-004-06 | Given the customer goes back to a skipped tip and taps Continue, when it is saved, then the tip changes from skipped to seen and the segment turns pink. | TC-CUS03-004-J06 (proposed), TC-CUS03-004-P06 (proposed) | Proposed |
| AC-US-CUS03-004-07 | Given every skipped tip is now seen, when the customer finishes the last one, then the stage is marked complete and CUS-08 opens. | TC-CUS03-004-J07 (proposed), TC-CUS03-004-P07 (proposed) | Proposed |
| AC-US-CUS03-004-08 | Given a tip on the Education lesson, when it is saved as seen it counts, and when it is saved as skipped it is offered again before the stage is finished. | TC-CUS03-004-J08 (proposed), TC-CUS03-004-P08 (proposed) | Proposed |
| AC-US-CUS03-004-09 | Given Awareness still has skipped tips, when the customer reaches CUS-08, then it is not shown and Awareness is offered to be completed first. | TC-CUS03-004-J09 (proposed), TC-CUS03-004-P09 (proposed) | Proposed |
| AC-US-CUS03-004-10 | Given the Awareness stage, when the tips are read, then the Safety Tips module is complete for a customer only when all its tips are seen; a skipped tip does not count as seen. | TC-CUS03-004-J10 (proposed), TC-CUS03-004-P10 (proposed) | Proposed |
| AC-US-CUS03-004-11 | Given a progress save with a wrong state or a tip number outside the lesson (API-PRG-04 (US-CUS02-005)), when it is sent, then the server refuses it with the standard error naming the field and nothing is saved. | TC-CUS03-004-S01 (proposed) | Proposed |
| AC-US-CUS03-004-12 | Given a progress save sent twice (double tap or retry), when the second arrives, then it has no second effect and the customer moves one tip only. | TC-CUS03-004-S02 (proposed) | Proposed |
| AC-US-CUS03-004-13 | Given a tip already seen, when a save tries to change it to an invalid state, then it is refused and the state is unchanged. | TC-CUS03-004-S03 (proposed) | Proposed |
| AC-US-CUS03-004-14 | Given repeated progress saves beyond the stated rate from one customer, when the limit is passed, then they are limited with the standard error. | TC-CUS03-004-S04 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS03-004-N01 | negative or error | A wrong state or a tip number outside the lesson: the standard error naming the field and nothing is saved. | Proposed |
| TC-CUS03-004-N02 | negative or error | The customer leaves with skipped tips: the stage stays open and the skipped tips are offered again. | Proposed |
| TC-CUS03-004-N03 | negative or error | Not now on the skipped-tips notice: the stage stays open, not done. | Proposed |
| TC-CUS03-004-N04 | negative or error | Two quick taps on Continue: one tip is saved. | Proposed |
| TC-CUS03-004-V01 | validation | state: seen, skipped or done -> 422 naming the field | Proposed |
| TC-CUS03-004-V02 | validation | tipIndex: inside the lesson -> 422 naming the field | Proposed |
| TC-CUS03-004-W01 | workflow | Journey W6: the steps of the workflow that touch this story (W6 step s4) | Proposed |

## US-CUS03-005 - Platform lists the vehicle models and gives general tips for a model not covered

Type BE | workflow W6 | screens CUS-07

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS03-005-01 | Given the tenant has a vehicle model for this customer, when the lesson is read, then that model is selected; in phase 1 the tenant has none and the customer chooses. | TC-CUS03-005-J01 (proposed), TC-CUS03-005-P01 (proposed) | Proposed |
| AC-US-CUS03-005-02 | Given no model is known for this customer, when CUS-07 opens, then the model chooser lists the covered models (API-PRG-05) and the customer picks one. | TC-CUS03-005-J02 (proposed), TC-CUS03-005-P02 (proposed) | Proposed |
| AC-US-CUS03-005-03 | Given the customer's model is not one of the models the tenant covers, when CUS-07 opens, then a notice says 'We do not have tips for your model yet' and general vehicle safety tips are shown. | TC-CUS03-005-J03 (proposed), TC-CUS03-005-P03 (proposed) | Proposed |
| AC-US-CUS03-005-04 | Given the notice shows, when the customer opens the picker, then the covered models are listed and the notice asks them to pick another model if they ride one of them. | TC-CUS03-005-J04 (proposed), TC-CUS03-005-P04 (proposed) | Proposed |
| AC-US-CUS03-005-05 | Given general tips are shown, when the customer taps Continue through them, then the lesson can be completed and counts towards the stage. | TC-CUS03-005-J05 (proposed), TC-CUS03-005-P05 (proposed) | Proposed |
| AC-US-CUS03-005-06 | Content rule (vehicle): Given the tenant supplies vehicle data and pictures for six models, when the vehicle module is loaded, then each model has a picture, points and a note for each point. | TC-CUS03-005-J06 (proposed), TC-CUS03-005-P06 (proposed) | Proposed |
| AC-US-CUS03-005-07 | Given a model identifier that is not in the tenant's list, when it is sent with a save or a picker choice, then the server refuses it with the standard error and nothing is saved. | TC-CUS03-005-S01 (proposed) | Proposed |
| AC-US-CUS03-005-08 | Given the vehicle model of a customer, when the response or a log line is produced, then it holds the model only and no other personal field. | TC-CUS03-005-S02 (proposed) | Proposed |
| AC-US-CUS03-005-09 | Given the vehicle-model list is requested with a page size or filter that is not allowed (API-PRG-05), when it is sent, then it is refused. | TC-CUS03-005-S03 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS03-005-N01 | negative or error | A page size or filter that is not allowed: refused. | Proposed |
| TC-CUS03-005-N02 | negative or error | The tenant has covered fewer than six models in phase 1 (the demo uses five): the list is simply shorter. | Proposed |
| TC-CUS03-005-N03 | negative or error | The customer's own model cannot be read or saved with the present contract; phase 1 keeps the choice on the device (TBD-CUS03-03). | Proposed |
| TC-CUS03-005-N04 | negative or error | Another tenant's models are never returned. | Proposed |
| TC-CUS03-005-V01 | validation | limit: 1 to 100 -> 422 | Proposed |
| TC-CUS03-005-V02 | validation | search: up to 50 characters -> 422 | Proposed |
| TC-CUS03-005-V03 | validation | modelId: in the tenant's list -> 422 | Proposed |
| TC-CUS03-005-W01 | workflow | Journey W6: the steps of the workflow that touch this story (W6 step s3) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CUS03-005-C05 | API-PRG-05 | pytest | Proposed |

## US-CUS03-006 - Platform tells what a finished stage means and opens the next one

Type BE | workflow W6 | screens CUS-08

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS03-006-01 | Given the customer has seen every tip in a stage, when CUS-08 opens (API-PRG-06), then a heading 'Stage n complete' with a tick shows. | TC-CUS03-006-J01 (proposed), TC-CUS03-006-P01 (proposed) | Proposed |
| AC-US-CUS03-006-02 | Given the stage is complete, when CUS-08 shows, then a summary reads how many tips were seen in the stage (for example 'all 5 of 5 tips'); skipped tips are not counted as seen. | TC-CUS03-006-J02 (proposed), TC-CUS03-006-P02 (proposed) | Proposed |
| AC-US-CUS03-006-03 | Given CUS-08 shows, when the three stages list is read, then each stage shows its state: done, open now or locked. | TC-CUS03-006-J03 (proposed), TC-CUS03-006-P03 (proposed) | Proposed |
| AC-US-CUS03-006-04 | Given the tenant keeps the unlock order, when a stage is completed, then the next stage opens and the primary button names it. | TC-CUS03-006-J04 (proposed), TC-CUS03-006-P04 (proposed) | Proposed |
| AC-US-CUS03-006-05 | Given a stage is complete, when the dealer and tenant reports are built, then the completion is available to them (FR-042 later); reward tiers are not part of the MVP (FR-033). | TC-CUS03-006-J05 (proposed), TC-CUS03-006-P05 (proposed) | Proposed |
| AC-US-CUS03-006-06 | Given the MVP, when CUS-08 shows, then no points or badges are shown. | TC-CUS03-006-J06 (proposed), TC-CUS03-006-P06 (proposed) | Proposed |
| AC-US-CUS03-006-07 | Given Education is complete, when the completion is read, then Awareness and Education are done, Assessment is open and the next step leads to the quiz. | TC-CUS03-006-J07 (proposed), TC-CUS03-006-P07 (proposed) | Proposed |
| AC-US-CUS03-006-08 | Given the Assessment stage is finished, when the completion is read, then the next step is the quiz result (score, pass mark) and the three stages show done. | TC-CUS03-006-J08 (proposed), TC-CUS03-006-P08 (proposed) | Proposed |
| AC-US-CUS03-006-09 | Given the customer has not passed the quiz, when the result is shown, then the Assessment stage is not shown as done and retakes remain open (K-D21). | TC-CUS03-006-J09 (proposed), TC-CUS03-006-P09 (proposed) | Proposed |
| AC-US-CUS03-006-10 | Given a customer's progress, when the dealer and tenant report data is read, then stage completion per customer is available (FR-042). | TC-CUS03-006-J10 (proposed), TC-CUS03-006-P10 (proposed) | Proposed |
| AC-US-CUS03-006-11 | Given a stage-complete request for a stage the customer has not completed (API-PRG-06), when it is sent, then the server returns no completion and no next stage is opened. | TC-CUS03-006-S01 (proposed) | Proposed |
| AC-US-CUS03-006-12 | Given a stage-complete request for another customer's progress or another tenant's stage, when it is sent, then nothing is returned. | TC-CUS03-006-S02 (proposed) | Proposed |
| AC-US-CUS03-006-13 | Given a stage becomes complete and the next stage opens, when a database step fails, then neither the completion nor the unlock is saved and the customer receives the standard error. | TC-CUS03-006-S03 (proposed) | Proposed |
| AC-US-CUS03-006-14 | Given a stage is completed, when the completion is saved, then an entry with who, what, when and result is written to the audit log. | TC-CUS03-006-S04 (proposed) | Proposed |
| AC-US-CUS03-006-15 | Given the customer's name on the guide message, when it is logged or sent in a response, then it appears only where the screen needs it and is masked in logs. | TC-CUS03-006-S05 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS03-006-N01 | negative or error | Another customer's progress or another tenant's stage is asked for: nothing is returned. | Proposed |
| TC-CUS03-006-N02 | negative or error | The result of the quiz is shown instead of the summary after Assessment (hand-off to the assessment epic). | Proposed |
| TC-CUS03-006-N03 | negative or error | A customer who has not passed the quiz: Assessment is not done and retakes stay open. | Proposed |
| TC-CUS03-006-N04 | negative or error | The stage had skipped tips: no completion is returned. | Proposed |
| TC-CUS03-006-V01 | validation | stageId: a stage of the tenant and of the customer's progress -> 404 or 409 | Proposed |
| TC-CUS03-006-W01 | workflow | Journey W6: the steps of the workflow that touch this story (W6 step s5) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CUS03-006-C06 | API-PRG-06 | pytest | Proposed |

## US-CUS03-007 - Platform keeps later-phase modules switched off in the MVP and ready for later

Type BE | workflow W6 | screens CUS-05

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS03-007-01 | Later phase (hazard scenarios): Given the tenant has switched hazard scenarios on, when a clip plays, then it pauses for a choice and then shows the result with a short explanation. | TC-CUS03-007-J01 (proposed), TC-CUS03-007-P01 (proposed) | Proposed |
| AC-US-CUS03-007-02 | Later phase (hazard scenarios): Given scenario clips and answers, when they are loaded, then they are supplied or approved by the tenant (FR-045). | TC-CUS03-007-J02 (proposed), TC-CUS03-007-P02 (proposed) | Proposed |
| AC-US-CUS03-007-03 | Later phase (hazard scenarios): Given a customer completes the scenarios, when completion is recorded, then it counts towards the second reward (reward tiers later, FR-033). | TC-CUS03-007-J03 (proposed), TC-CUS03-007-P03 (proposed) | Proposed |
| AC-US-CUS03-007-04 | Given the MVP, when the stage list is shown, then hazard scenarios are not offered; they are a later feature. | TC-CUS03-007-J04 (proposed), TC-CUS03-007-P04 (proposed) | Proposed |
| AC-US-CUS03-007-05 | Later phase (reaction time): Given the customer opens the tap test, when a signal appears at a random moment and the customer taps, then the reaction time is measured and the reaction distance and stopping distance are shown at the speed chosen on the slider. | TC-CUS03-007-J05 (proposed), TC-CUS03-007-P05 (proposed) | Proposed |
| AC-US-CUS03-007-06 | Later phase (reaction time): Given the result is shown, when it is explained, then the words are plain and the result is never used to pass or fail the customer. | TC-CUS03-007-J06 (proposed), TC-CUS03-007-P06 (proposed) | Proposed |
| AC-US-CUS03-007-07 | Later phase (reaction time): Given the session ends, when the reaction time is not asked to be kept by the tenant, then it is not stored after the session. | TC-CUS03-007-J07 (proposed), TC-CUS03-007-P07 (proposed) | Proposed |
| AC-US-CUS03-007-08 | Given the MVP, when the stage list is shown, then the reaction-time module is not offered; it is a later feature. | TC-CUS03-007-J08 (proposed), TC-CUS03-007-P08 (proposed) | Proposed |
| AC-US-CUS03-007-09 | Given the family story and the reaction-time test, when they run, then no child data and no reaction time is written to any log. | TC-CUS03-007-S01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS03-007-N01 | negative or error | The tenant switches a module off after customers started it: it is no longer counted and the stage state is recalculated. | Proposed |
| TC-CUS03-007-N02 | negative or error | The reaction time has no place to be kept; open point P-9 asks for a separate question to the customer (the query Q-009 is about progress and consent). | Proposed |
| TC-CUS03-007-N03 | negative or error | No screen is drawn for these modules: nothing is built in the MVP (assumed interface TBD-CUS03-08). | Proposed |
| TC-CUS03-007-V01 | validation | module switch: set by the tenant -> treat as off | Proposed |
| TC-CUS03-007-W01 | workflow | Journey W6: the steps of the workflow that touch this story (W6 step s3) | Proposed |

## US-CUS03-008 - Customer sees the home screen with the stages and the next step

Type FE | workflow W6 | screens CUS-05

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS03-008-01 | Given a signed-in customer, when CUS-05 Home opens, then the heading reads 'Hello' followed by the name given at registration and never 'Guest'. | TC-CUS03-008-J01 (proposed), TC-CUS03-008-E01 (proposed) | Proposed |
| AC-US-CUS03-008-02 | Given the tenant's three stages, when CUS-05 Home opens (API-PRG-01, API-PRG-02 (US-CUS02-004)), then one card per stage shows the stage name, its parts, its time and its state: a tick for done, a play sign or progress ring for open, a lock for locked. | TC-CUS03-008-J02 (proposed), TC-CUS03-008-E02 (proposed) | Proposed |
| AC-US-CUS03-008-03 | Given Awareness is open and Education and Assessment are locked, when the home screen opens, then the Awareness card is highlighted and the other two cards show a lock. | TC-CUS03-008-J03 (proposed), TC-CUS03-008-E03 (proposed) | Proposed |
| AC-US-CUS03-008-04 | Given the tenant keeps the default unlock order, when the customer taps a locked stage card, then the stage does not open and the customer stays on CUS-05. | TC-CUS03-008-J04 (proposed), TC-CUS03-008-E04 (proposed) | Proposed |
| AC-US-CUS03-008-05 | Given the tenant has turned unlock order off, when CUS-05 opens, then no stage shows a lock and every stage card can be opened. | TC-CUS03-008-J05 (proposed), TC-CUS03-008-E05 (proposed) | Proposed |
| AC-US-CUS03-008-06 | Given the customer has progress, when CUS-05 opens, then the primary button at the bottom names the next step (for example 'Continue: Safety tips') and opens the next lesson. | TC-CUS03-008-J06 (proposed), TC-CUS03-008-E06 (proposed) | Proposed |
| AC-US-CUS03-008-07 | Given a stage with skipped tips, when the customer looks at its card, then the stage is not shown as done. | TC-CUS03-008-J07 (proposed), TC-CUS03-008-E07 (proposed) | Proposed |
| AC-US-CUS03-008-08 | Given the tenant has up to four stages, when CUS-05 opens, then every stage is shown as a card. | TC-CUS03-008-J08 (proposed), TC-CUS03-008-E08 (proposed) | Proposed |
| AC-US-CUS03-008-09 | Given the tenant has more than four stages, when CUS-05 opens, then the next stage is shown in full, finished stages are folded into one line, later stages are short rows, and a control 'show all' opens the full list. | TC-CUS03-008-J09 (proposed), TC-CUS03-008-E09 (proposed) | Proposed |
| AC-US-CUS03-008-10 | Given a tenant that renamed, added or reordered stages, when CUS-05 opens, then the cards follow the tenant's names and order without a change to the platform, and no stage name is fixed in the screen's code. | TC-CUS03-008-J10 (proposed), TC-CUS03-008-E10 (proposed) | Proposed |
| AC-US-CUS03-008-11 | Given the language switch on CUS-05 shows English and Hindi, when the customer switches to Hindi (API-AUTH-10 (US-CUS01-006)), then the greeting, stage names, parts and buttons show in Hindi and progress is unchanged. | TC-CUS03-008-J11 (proposed), TC-CUS03-008-E11 (proposed) | Proposed |
| AC-US-CUS03-008-12 | Given the customer has just registered and has no progress, when CUS-05 opens, then Awareness is the only open stage, the guide card welcomes the customer by name and says the stages are short, and the primary button reads 'Start' followed by the first lesson name. | TC-CUS03-008-J12 (proposed), TC-CUS03-008-E12 (proposed) | Proposed |
| AC-US-CUS03-008-13 | Given the first visit, when the customer taps the Awareness card or the primary button, then the first Awareness tip (CUS-06) opens. | TC-CUS03-008-J13 (proposed), TC-CUS03-008-E13 (proposed) | Proposed |
| AC-US-CUS03-008-14 | Given the customer has finished every stage and passed the quiz, when CUS-05 opens, then all stage cards show a tick and the guide card says the certificate is ready. | TC-CUS03-008-J14 (proposed), TC-CUS03-008-E14 (proposed) | Proposed |
| AC-US-CUS03-008-15 | Given all stages are done, when the screen shows its next step, then the primary button opens the certificate screen and a second button lets the customer take the quiz again (retakes are unlimited by default, K-D21). | TC-CUS03-008-J15 (proposed), TC-CUS03-008-E15 (proposed) | Proposed |
| AC-US-CUS03-008-16 | Given a finished stage, when the customer taps its card, then the stage opens for review and its progress does not change. | TC-CUS03-008-J16 (proposed), TC-CUS03-008-E16 (proposed) | Proposed |
| AC-US-CUS03-008-17 | Given a stage locked for the customer, when the customer reaches it by a link or a changed identifier, then the server's refusal is shown as the home screen and no tip content is shown. | TC-CUS03-008-S01 (proposed) | Proposed |
| AC-US-CUS03-008-18 | Given the greeting name, when it contains markup or script characters, then it is shown as plain text and nothing runs. | TC-CUS03-008-S02 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS03-008-N01 | negative or error | The progress call fails: the card of the CUS-23 system messages is shown and the cards that loaded stay. | Proposed |
| TC-CUS03-008-N02 | negative or error | A locked stage opened by link or by changing the lesson id: the server refuses and the home screen is shown. | Proposed |
| TC-CUS03-008-N03 | negative or error | The name contains markup or script: it is shown as plain text. | Proposed |
| TC-CUS03-008-N04 | negative or error | The HF cards show no stage time, although FR-022.1 and AC-CUS-05-02 ask for it; the time is shown when the contract has it (TBD-CUS03-01). | Proposed |
| TC-CUS03-008-N05 | negative or error | Button labels: FR-016.5 sets Continue, Next and Finish, the HF page adds the lesson name after the word; the word is translated in the screen and the name comes from the tenant data (open point P-7). | Proposed |
| TC-CUS03-008-N06 | negative or error | Sample stage and part names (Awareness: Safety tips, Helmet tips, My vehicle's safety; Education: Family story, Hazard scenarios, Reaction and stopping distance; Assessment: Quiz, Your result, Certificate) are placeholders until the tenant sends the real ones (open points P-2 and P-3). | Proposed |
| TC-CUS03-008-W01 | workflow | Journey W6: the steps of the workflow that touch this story (W6 steps s1, s2, s5) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CUS03-008-C01 | API-PRG-01 | Playwright | Proposed |

## US-CUS03-009 - Customer reads the Awareness tips one at a time and can skip

Type FE | workflow W6 | screens CUS-06

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS03-009-01 | Given the customer opens the first Awareness tip, when CUS-06 shows, then it shows the stage name 'Awareness' with a back arrow, the guide card, a segmented progress bar with 'Tip 1 of N' (N is the number of tips the tenant has), a picture, a heading and short text, and the buttons Continue and Skip. | TC-CUS03-009-J01 (proposed), TC-CUS03-009-E01 (proposed) | Proposed |
| AC-US-CUS03-009-02 | Given the customer is on a tip, when the progress bar is read, then the current tip is red, tips seen are pink and tips skipped are amber, and each colour also has a text label so colour is not the only signal. | TC-CUS03-009-J02 (proposed), TC-CUS03-009-E02 (proposed) | Proposed |
| AC-US-CUS03-009-03 | Given the customer is within the stage and not on the last tip, when the screen shows its primary button, then it reads 'Continue'. | TC-CUS03-009-J03 (proposed), TC-CUS03-009-E03 (proposed) | Proposed |
| AC-US-CUS03-009-04 | Given the customer is on the last tip and every tip is seen, when the screen shows its primary button, then it reads 'Finish'. | TC-CUS03-009-J04 (proposed), TC-CUS03-009-E04 (proposed) | Proposed |
| AC-US-CUS03-009-05 | Given a tip, when the customer taps Continue, then the tip is saved as seen (API-PRG-04 (US-CUS02-005)) and the next tip opens. | TC-CUS03-009-J05 (proposed), TC-CUS03-009-E05 (proposed) | Proposed |
| AC-US-CUS03-009-06 | Given a tip, when the customer taps Skip, then the tip is saved as skipped, its segment turns amber and the next tip opens. | TC-CUS03-009-J06 (proposed), TC-CUS03-009-E06 (proposed) | Proposed |
| AC-US-CUS03-009-07 | Given a skipped tip, when the customer has not gone back to it, then it stays 'not seen' and is not counted as seen in the summary. | TC-CUS03-009-J07 (proposed), TC-CUS03-009-E07 (proposed) | Proposed |
| AC-US-CUS03-009-08 | Given the customer is on the first tip, when they tap the back arrow, then the home screen (CUS-05) opens. | TC-CUS03-009-J08 (proposed), TC-CUS03-009-E08 (proposed) | Proposed |
| AC-US-CUS03-009-09 | Given the customer is on a later tip, when they tap the back arrow, then the previous tip opens. | TC-CUS03-009-J09 (proposed), TC-CUS03-009-E09 (proposed) | Proposed |
| AC-US-CUS03-009-10 | Given a tip whose picture was made by AI, when it is shown, then the picture carries the label 'AI-generated picture'. | TC-CUS03-009-J10 (proposed), TC-CUS03-009-E10 (proposed) | Proposed |
| AC-US-CUS03-009-11 | Given a tip whose picture was not made by AI, when it is shown, then no 'AI-generated picture' label is shown. | TC-CUS03-009-J11 (proposed), TC-CUS03-009-E11 (proposed) | Proposed |
| AC-US-CUS03-009-12 | Given every picture, when it is shown, then it has alternative text from the content version. | TC-CUS03-009-J12 (proposed), TC-CUS03-009-E12 (proposed) | Proposed |
| AC-US-CUS03-009-13 | Given the customer finishes the last tip with every tip seen, when they tap Finish, then the module is marked complete for this customer and CUS-08 opens. | TC-CUS03-009-J13 (proposed), TC-CUS03-009-E13 (proposed) | Proposed |
| AC-US-CUS03-009-14 | Given a tip has text, when the customer has the tenant's inspection guide messages, then the tips shown are those of the tenant's own inspection guide and safety messages (for the first tenant: brakes, tyres, lamps and horn, mirrors, chain). | TC-CUS03-009-J14 (proposed), TC-CUS03-009-E14 (proposed) | Proposed |
| AC-US-CUS03-009-15 | Given the customer's language is Hindi, when a tip opens, then the heading, text, guide card text, subtitles and buttons show in Hindi, and the tip number and progress stay the same. | TC-CUS03-009-J15 (proposed), TC-CUS03-009-E15 (proposed) | Proposed |
| AC-US-CUS03-009-16 | Given a tip that has no Hindi text, when the customer's language is Hindi, then the tip is shown in the tenant's default language and the customer is not blocked. | TC-CUS03-009-J16 (proposed), TC-CUS03-009-E16 (proposed) | Proposed |
| AC-US-CUS03-009-17 | Given a slow network, when the picture has not loaded, then the picture area shows a note that the picture is loading, and the tip text and audio are already shown. | TC-CUS03-009-J17 (proposed), TC-CUS03-009-E17 (proposed) | Proposed |
| AC-US-CUS03-009-18 | Given the picture has not loaded, when the customer taps Continue or Skip, then the action works and the next tip opens. | TC-CUS03-009-J18 (proposed), TC-CUS03-009-E18 (proposed) | Proposed |
| AC-US-CUS03-009-19 | Given a tip has a clip that is not available, when the tip opens, then the text read aloud is used instead (API-PRG-03). | TC-CUS03-009-J19 (proposed), TC-CUS03-009-E19 (proposed) | Proposed |
| AC-US-CUS03-009-20 | Given the customer reaches the last tip and 2 or more tips were skipped, when the last step shows, then a notice names the skipped tips (for example 'You skipped 2 tips: 2, 4') and asks whether to go back to them. | TC-CUS03-009-J20 (proposed), TC-CUS03-009-E20 (proposed) | Proposed |
| AC-US-CUS03-009-21 | Given the skipped-tips notice, when the customer taps 'Go back to skipped tips', then the first skipped tip opens and the progress bar keeps the other tips' colours. | TC-CUS03-009-J21 (proposed), TC-CUS03-009-E21 (proposed) | Proposed |
| AC-US-CUS03-009-22 | Given the skipped-tips notice, when the customer taps 'Not now', then the home screen opens and Awareness stays open, not done. | TC-CUS03-009-J22 (proposed), TC-CUS03-009-E22 (proposed) | Proposed |
| AC-US-CUS03-009-23 | Given the customer goes back to a skipped tip and taps Continue, when it is saved, then the tip changes from skipped to seen and the segment turns pink. | TC-CUS03-009-J23 (proposed), TC-CUS03-009-E23 (proposed) | Proposed |
| AC-US-CUS03-009-24 | Given every skipped tip is now seen, when the customer finishes the last one, then the stage is marked complete and CUS-08 opens. | TC-CUS03-009-J24 (proposed), TC-CUS03-009-E24 (proposed) | Proposed |
| AC-US-CUS03-009-25 | Given a stage that is not unlocked, when the customer reaches a lesson of it, then the server's refusal is shown as the home screen and no tip text is shown. | TC-CUS03-009-S01 (proposed) | Proposed |
| AC-US-CUS03-009-26 | Given a tip heading or text that contains markup or script, when it is shown, then it is shown as text and does not run. | TC-CUS03-009-S02 (proposed) | Proposed |
| AC-US-CUS03-009-27 | Given the customer double taps Continue, when the second tap arrives, then only one tip is saved and the screen moves one tip only. | TC-CUS03-009-S03 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS03-009-N01 | negative or error | Slow network: "Picture is loading, slow network. The tip and the audio are ready." and "The picture is slow to load. You can carry on without it; it shows when the network is back."; Continue and Skip still work. | Proposed |
| TC-CUS03-009-N02 | negative or error | A clip that is not available: the text is read aloud instead. | Proposed |
| TC-CUS03-009-N03 | negative or error | A tip with no Hindi text is shown in the tenant's default language (suggested, open point P-11). | Proposed |
| TC-CUS03-009-N04 | negative or error | Double tap on Continue: one tip is saved and the customer moves one tip only. | Proposed |
| TC-CUS03-009-N05 | negative or error | A locked stage is requested by link: the server refuses and the home screen is shown. | Proposed |
| TC-CUS03-009-N06 | negative or error | The tip count is the number of tips the tenant has loaded, from the server (open point P-1: the HF page says 5, the requirement says 9). | Proposed |
| TC-CUS03-009-N07 | negative or error | The save fails because the signal is lost: the answer is kept by the offline queue (US-CUS02-011). | Proposed |
| TC-CUS03-009-W01 | workflow | Journey W6: the steps of the workflow that touch this story (W6 steps s2, s3, s4) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CUS03-009-C03 | API-PRG-03 | Playwright | Proposed |

## US-CUS03-010 - Customer reads the Education tips about their own bike and taps points on it

Type FE | workflow W6 | screens CUS-07

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS03-010-01 | Given the customer opens the Education lesson 'Know your bike' and the model is known, when CUS-07 shows, then it shows 'Education: know your bike' with a back arrow, the guide card, the customer's vehicle model in a picker, the progress bar, the vehicle picture with red points, a heading, short text, and Continue and Skip. | TC-CUS03-010-J01 (proposed), TC-CUS03-010-E01 (proposed) | Proposed |
| AC-US-CUS03-010-02 | Given the tenant has a vehicle model for this customer, when CUS-07 opens, then that model is selected (for example 'Hero Splendor+'). | TC-CUS03-010-J02 (proposed), TC-CUS03-010-E02 (proposed) | Proposed |
| AC-US-CUS03-010-03 | Given no model is known for this customer, when CUS-07 opens, then the model chooser lists the covered models (API-PRG-05) and the customer picks one. | TC-CUS03-010-J03 (proposed), TC-CUS03-010-E03 (proposed) | Proposed |
| AC-US-CUS03-010-04 | Given a covered model is selected, when the customer taps a red point on the picture, then a short note about that part of the vehicle opens (for example the side-stand engine cut-off). | TC-CUS03-010-J04 (proposed), TC-CUS03-010-E04 (proposed) | Proposed |
| AC-US-CUS03-010-05 | Given a note is open, when the customer taps elsewhere or closes it, then the note closes and the same tip stays. | TC-CUS03-010-J05 (proposed), TC-CUS03-010-E05 (proposed) | Proposed |
| AC-US-CUS03-010-06 | Given the customer picks another covered model in the picker, when the choice is made, then the picture, points and tips change to that model. | TC-CUS03-010-J06 (proposed), TC-CUS03-010-E06 (proposed) | Proposed |
| AC-US-CUS03-010-07 | Given a tip on CUS-07, when the customer taps Continue, then it is saved as seen and the next tip opens; when they tap Skip, then it is saved as skipped and offered again before the stage is finished. | TC-CUS03-010-J07 (proposed), TC-CUS03-010-E07 (proposed) | Proposed |
| AC-US-CUS03-010-08 | Given the customer is on the first tip of the lesson, when they tap the back arrow, then the stage-complete screen of the stage before (CUS-08) opens; on a later tip it opens the previous tip. | TC-CUS03-010-J08 (proposed), TC-CUS03-010-E08 (proposed) | Proposed |
| AC-US-CUS03-010-09 | Given the tips of this lesson, when they are shown in the MVP, then they are text and pictures only. | TC-CUS03-010-J09 (proposed), TC-CUS03-010-E09 (proposed) | Proposed |
| AC-US-CUS03-010-10 | Given the customer's model is not one of the models the tenant covers, when CUS-07 opens, then a notice says 'We do not have tips for your model yet' and general vehicle safety tips are shown. | TC-CUS03-010-J10 (proposed), TC-CUS03-010-E10 (proposed) | Proposed |
| AC-US-CUS03-010-11 | Given the notice shows, when the customer opens the picker, then the covered models are listed and the notice asks them to pick another model if they ride one of them. | TC-CUS03-010-J11 (proposed), TC-CUS03-010-E11 (proposed) | Proposed |
| AC-US-CUS03-010-12 | Given general tips are shown, when the customer taps Continue through them, then the lesson can be completed and counts towards the stage. | TC-CUS03-010-J12 (proposed), TC-CUS03-010-E12 (proposed) | Proposed |
| AC-US-CUS03-010-13 | Given the customer's language is Hindi, when a tip or a point note opens, then the heading, text, notes and buttons show in Hindi. | TC-CUS03-010-J13 (proposed), TC-CUS03-010-E13 (proposed) | Proposed |
| AC-US-CUS03-010-14 | Given the customer picks a model, when the server refuses an identifier that is not in the tenant's list, then the picker shows the standard message, keeps the earlier choice and nothing is saved. | TC-CUS03-010-S01 (proposed) | Proposed |
| AC-US-CUS03-010-15 | Given point notes and tip text that contain markup, when they are shown, then they are shown as text and do not run. | TC-CUS03-010-S02 (proposed) | Proposed |
| AC-US-CUS03-010-16 | Given a locked stage, when the customer reaches the Education lesson by a link, then the refusal is shown as the home screen and no tip is shown. | TC-CUS03-010-S03 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS03-010-N01 | negative or error | Back on the first tip: the epic says the stage-complete screen of the stage before opens, its screen table says the previous tip; the story follows the epic criterion (AC-CUS-07-08) and notes the difference (TBD-CUS03-11). | Proposed |
| TC-CUS03-010-N02 | negative or error | A locked stage requested by link: refused and the home screen is shown. | Proposed |
| TC-CUS03-010-N03 | negative or error | A model identifier not in the list is refused and the picker keeps the earlier choice. | Proposed |
| TC-CUS03-010-N04 | negative or error | Tip counter: the HF page shows "Tip 1 of 4" and, for general tips, a second counter "Tip 1 of 3"; one counter per lesson is shown (open point P-1). | Proposed |
| TC-CUS03-010-N05 | negative or error | The chosen model has no contract to be saved or read (TBD-CUS03-03): phase 1 keeps it on the device for the session. | Proposed |
| TC-CUS03-010-N06 | negative or error | Picture or text with markup: shown as text only. | Proposed |
| TC-CUS03-010-W01 | workflow | Journey W6: the steps of the workflow that touch this story (W6 steps s2, s3, s4) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CUS03-010-C03 | API-PRG-03 | Playwright | Proposed |
| TC-CUS03-010-C05 | API-PRG-05 | Playwright | Proposed |

## US-CUS03-011 - Customer sees the stage complete and moves to the next stage

Type FE | workflow W6 | screens CUS-08

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS03-011-01 | Given the customer has seen every tip in a stage, when CUS-08 opens (API-PRG-06), then a heading 'Stage n complete' with a tick shows. | TC-CUS03-011-J01 (proposed), TC-CUS03-011-E01 (proposed) | Proposed |
| AC-US-CUS03-011-02 | Given the stage is complete, when CUS-08 shows, then a summary reads how many tips were seen in the stage (for example 'all 5 of 5 tips'); skipped tips are not counted as seen. | TC-CUS03-011-J02 (proposed), TC-CUS03-011-E02 (proposed) | Proposed |
| AC-US-CUS03-011-03 | Given CUS-08 shows, when the three stages list is read, then each stage shows its state: done, open now or locked. | TC-CUS03-011-J03 (proposed), TC-CUS03-011-E03 (proposed) | Proposed |
| AC-US-CUS03-011-04 | Given the tenant keeps the unlock order, when a stage is completed, then the next stage opens and the primary button names it. | TC-CUS03-011-J04 (proposed), TC-CUS03-011-E04 (proposed) | Proposed |
| AC-US-CUS03-011-05 | Given CUS-08 shows, when the customer taps 'Back to home', then CUS-05 opens. | TC-CUS03-011-J05 (proposed), TC-CUS03-011-E05 (proposed) | Proposed |
| AC-US-CUS03-011-06 | Given the MVP, when CUS-08 shows, then no points or badges are shown. | TC-CUS03-011-J06 (proposed), TC-CUS03-011-E06 (proposed) | Proposed |
| AC-US-CUS03-011-07 | Given Awareness is complete, when CUS-08 shows, then it reads 'Stage 1 complete', Awareness is done, Education is open now, Assessment is locked, and the primary button reads 'Next: Education'. | TC-CUS03-011-J07 (proposed), TC-CUS03-011-E07 (proposed) | Proposed |
| AC-US-CUS03-011-08 | Given 'Next: Education' is tapped, when the button is tapped, then the first Education tip (CUS-07) opens. | TC-CUS03-011-J08 (proposed), TC-CUS03-011-E08 (proposed) | Proposed |
| AC-US-CUS03-011-09 | Given Awareness still has skipped tips, when the customer reaches CUS-08, then it is not shown and Awareness is offered to be completed first. | TC-CUS03-011-J09 (proposed), TC-CUS03-011-E09 (proposed) | Proposed |
| AC-US-CUS03-011-10 | Given Education is complete, when CUS-08 shows, then it reads 'Stage 2 complete', Awareness and Education are done, Assessment is open now, and the primary button leads to the quiz. | TC-CUS03-011-J10 (proposed), TC-CUS03-011-E10 (proposed) | Proposed |
| AC-US-CUS03-011-11 | Given the stage list in Education includes a module that is not switched on for the tenant, when completion is worked out, then that module is not counted and does not hold the stage open. | TC-CUS03-011-J11 (proposed), TC-CUS03-011-E11 (proposed) | Proposed |
| AC-US-CUS03-011-12 | Given the Assessment stage is finished, when the customer comes to the end, then the quiz result is shown straight away instead of this summary (CQ-13, K-D14), with the score, the pass mark and a 'See my result' button, and the three stages show done. | TC-CUS03-011-J12 (proposed), TC-CUS03-011-E12 (proposed) | Proposed |
| AC-US-CUS03-011-13 | Given the customer has not passed the quiz, when the result is shown, then the Assessment stage is not shown as done and retakes remain open (K-D21). | TC-CUS03-011-J13 (proposed), TC-CUS03-011-E13 (proposed) | Proposed |
| AC-US-CUS03-011-14 | Given the customer's name on the stage-complete screen, when it is shown, then it appears only in the assistant message and is shown as text. | TC-CUS03-011-S01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS03-011-N01 | negative or error | The stage still has skipped tips: this screen is not shown and the stage is offered to be completed first. | Proposed |
| TC-CUS03-011-N02 | negative or error | A stage not completed is asked for by link: no completion is shown (409) and the home screen opens. | Proposed |
| TC-CUS03-011-N03 | negative or error | The completion call fails: the system message card is shown with Try again. | Proposed |
| TC-CUS03-011-N04 | negative or error | Button words: the HF page uses "Next: Education" and "Next: Assessment"; FR-016.5 says Next; the stage name is added from the tenant data (open point P-7). | Proposed |
| TC-CUS03-011-N05 | negative or error | The result page after Assessment is owned by the assessment epic (TBD-CUS03-06); this screen only decides which screen shows after Assessment (open point P-10). | Proposed |
| TC-CUS03-011-W01 | workflow | Journey W6: the steps of the workflow that touch this story (W6 step s5) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-CUS03-011-C06 | API-PRG-06 | Playwright | Proposed |

## US-CUS03-012 - Platform gives the assistant guide card its session, language and tip text

Type INT | workflow W6 | screens CUS-05, CUS-06, CUS-07, CUS-08

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-CUS03-012-01 | Given the guide card, when the customer taps its sound switch, then the tip is read aloud or muted, and subtitles are always on. | TC-CUS03-012-P01 (proposed), TC-CUS03-012-E01 (proposed) | Proposed |
| AC-US-CUS03-012-02 | Given the customer taps the expand control on the guide card, when it is tapped, then the guide and transcript open, and closing them returns to the same tip. | TC-CUS03-012-P02 (proposed), TC-CUS03-012-E02 (proposed) | Proposed |
| AC-US-CUS03-012-03 | Given the first visit, when the home screen opens, then the guide card slot is given the customer's first name and the language so that the welcome message appears. | TC-CUS03-012-P03 (proposed), TC-CUS03-012-E03 (proposed) | Proposed |
| AC-US-CUS03-012-04 | Given every stage is done, when the home screen opens, then the guide card is given the state so that it says the certificate is ready. | TC-CUS03-012-P04 (proposed), TC-CUS03-012-E04 (proposed) | Proposed |
| AC-US-CUS03-012-05 | Given the stage is complete, when CUS-08 shows, then the guide card congratulates the customer by name and says what is next. | TC-CUS03-012-P05 (proposed), TC-CUS03-012-E05 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-CUS03-012-N01 | negative or error | The chat code base is not available: the slot is empty and the screen works without it. | Proposed |
| TC-CUS03-012-N02 | negative or error | The card fails to load: the tip text is shown and nothing blocks Continue. | Proposed |
| TC-CUS03-012-N03 | negative or error | The adapter contract (what the platform passes and what the card sends back) is assumed and is fixed with the chat team (TBD-CUS03-02). | Proposed |
| TC-CUS03-012-V01 | validation | first name: plain text -> shown as text | Proposed |
| TC-CUS03-012-W01 | workflow | Journey W6: the steps of the workflow that touch this story (W6 steps s2, s3) | Proposed |

