# Test cases - EPIC-TEN-01 (v0.1)

Built by `build_cases.py` from `stories.json` and the tags `@tc` and `@ac` in the test files. Do not edit by hand: change the story or the test and run again.

## Summary

| Item | Count |
|---|---|
| Stories | 8 |
| Acceptance criteria | 72 |
| Criteria with an automated test case | 0 |
| Criteria without one (gap) | 72 |
| Automated test cases found for these stories | 0 |
| Proposed cases (no test yet) | 197 |

Letters (v1.1): per criterion J Jest or Vitest, P pytest, E Playwright (same IDs as the story test plan), S security, C contract; extra cases V validation, N negative or error, W workflow journey, K keyboard.

## US-TEN01-001 - Platform keeps every settings save for one tenant, audited and versioned (phase 1)

Type BE | workflow W4 | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-TEN01-001-01 | Given an API-SET-02 save, then the change applies to this tenant only, the record holds who made it and when, and the earlier values are kept. | TC-TEN01-001-J01 (proposed), TC-TEN01-001-P01 (proposed) | Proposed |
| AC-US-TEN01-001-02 | Given every field is valid, when API-SET-04 is called, then all values are saved together or none are, the response shows the saved values and the time, and an audit record keeps who and the earlier values. | TC-TEN01-001-J02 (proposed), TC-TEN01-001-P02 (proposed) | Proposed |
| AC-US-TEN01-001-03 | Given a save, then the change applies to this tenant only and no other tenant's settings change. | TC-TEN01-001-J03 (proposed), TC-TEN01-001-P03 (proposed) | Proposed |
| AC-US-TEN01-001-04 | Given a branding save, when it is stored, then the audit log shows who, which fields, old and new values, and when. | TC-TEN01-001-S01 (proposed) | Proposed |
| AC-US-TEN01-001-05 | Given two saves at the same moment, when the second arrives with an old version, then it is refused as a conflict. | TC-TEN01-001-S02 (proposed) | Proposed |
| AC-US-TEN01-001-06 | Given a save, when it is stored, then the audit log shows who, which fields, old and new values, and when; earlier values are kept and cannot be edited. | TC-TEN01-001-S03 (proposed) | Proposed |
| AC-US-TEN01-001-07 | Given the same save sent twice, when the second arrives, then it gives the same result and one audit entry per real change. | TC-TEN01-001-S04 (proposed) | Proposed |
| AC-US-TEN01-001-08 | Given two saves at the same moment, when the second arrives with an old version, then it is refused as a conflict. | TC-TEN01-001-S05 (proposed) | Proposed |
| AC-US-TEN01-001-09 | Given a failure while saving several fields, when one step fails, then no field is changed. | TC-TEN01-001-S06 (proposed) | Proposed |
| AC-US-TEN01-001-10 | Given any settings operation, when the response or log is written, then it holds no customer personal data and no secret. | TC-TEN01-001-S07 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-TEN01-001-N01 | negative or error | Two administrators save at the same moment: the second is refused as a conflict. | Proposed |
| TC-TEN01-001-N02 | negative or error | A save changes nothing: no new version is made. | Proposed |
| TC-TEN01-001-N03 | negative or error | The audit and version records cannot be edited; a change to a past entry is detected. | Proposed |
| TC-TEN01-001-N04 | negative or error | No operation shows the history of changes yet (not drawn, open points P-8 and P-10): the versions are kept for a later view. | Proposed |
| TC-TEN01-001-V01 | validation | version: the newest version of the area -> 409 CONFLICT, newer values returned | Proposed |
| TC-TEN01-001-V02 | validation | Idempotency-Key: 16 to 64 characters -> first answer replayed | Proposed |
| TC-TEN01-001-W01 | workflow | Journey W4: the steps of the workflow that touch this story (W4 step s4) | Proposed |

## US-TEN01-002 - Platform reads and saves the branding of a tenant (phase 1)

Type BE | workflow W4 | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-TEN01-002-01 | Given a Tenant Administrator calls API-SET-01, then the tenant name, programme name, logo, primary colour, certificate title and wording, language shown first and the switch between English and Hindi are returned for their own tenant. | TC-TEN01-002-J01 (proposed), TC-TEN01-002-P01 (proposed) | Proposed |
| AC-US-TEN01-002-02 | Given API-SET-02 with a tenant name and a programme name, then both are saved and the customer app header and the certificate show them. | TC-TEN01-002-J02 (proposed), TC-TEN01-002-P02 (proposed) | Proposed |
| AC-US-TEN01-002-03 | Given API-SET-02 with an empty tenant name or programme name, then it is refused with a field error and nothing is saved. | TC-TEN01-002-J03 (proposed), TC-TEN01-002-P03 (proposed) | Proposed |
| AC-US-TEN01-002-04 | Given a primary colour with a valid code that gives at least 4.5 to 1 contrast with white text, when API-SET-02 is called, then it is saved and used for the app header, the main button and the certificate. | TC-TEN01-002-J04 (proposed), TC-TEN01-002-P04 (proposed) | Proposed |
| AC-US-TEN01-002-05 | Given a colour code that is not a valid six-digit hex code, when API-SET-02 is called, then it is refused with the field error on the colour code and the old colour stays. | TC-TEN01-002-J05 (proposed), TC-TEN01-002-P05 (proposed) | Proposed |
| AC-US-TEN01-002-06 | Given a valid colour whose contrast with white text is below 4.5 to 1, when API-SET-02 is called, then it is refused, the message gives the measured ratio and says at least 4.5 to 1 is needed, and the old colour stays. | TC-TEN01-002-J06 (proposed), TC-TEN01-002-P06 (proposed) | Proposed |
| AC-US-TEN01-002-07 | Given a logo uploaded through API-FIL-01 (US-CNT01-005) and API-FIL-02 (US-CNT01-005), when API-SET-02 refers to it, then the logo is saved and shown in the customer header. | TC-TEN01-002-J07 (proposed), TC-TEN01-002-P07 (proposed) | Proposed |
| AC-US-TEN01-002-08 | Given API-SET-02 with the logo removed, then the logo is cleared and the customer header shows the programme name without a logo. | TC-TEN01-002-J08 (proposed), TC-TEN01-002-P08 (proposed) | Proposed |
| AC-US-TEN01-002-09 | Given certificate wording that holds {name}, {programme} and {tenant}, when API-SET-02 is called, then it is saved and each certificate fills the three in; a placeholder that is not one of the three is refused. | TC-TEN01-002-J09 (proposed), TC-TEN01-002-P09 (proposed) | Proposed |
| AC-US-TEN01-002-10 | Given an empty certificate title or empty wording, then API-SET-02 refuses it with a field error. | TC-TEN01-002-J10 (proposed), TC-TEN01-002-P10 (proposed) | Proposed |
| AC-US-TEN01-002-11 | Given a language shown first and the switch 'customers can switch between English and Hindi', when API-SET-02 is called, then they are saved; a first language that is not switched on is refused. | TC-TEN01-002-J11 (proposed), TC-TEN01-002-P11 (proposed) | Proposed |
| AC-US-TEN01-002-12 | Given the welcome text, then it is saved per tenant and language and shown on the customer welcome screen. | TC-TEN01-002-J12 (proposed), TC-TEN01-002-P12 (proposed) | Proposed |
| AC-US-TEN01-002-13 | Given a caller who is not a Tenant Administrator (or the role allowed to edit branding) of this tenant, when they call API-SET-02, then it is refused with the standard error and a security-log entry. | TC-TEN01-002-S01 (proposed) | Proposed |
| AC-US-TEN01-002-14 | Given a Tenant Administrator changes a tenant id in the request, when API-SET-01 or API-SET-02 is called, then only their own tenant's branding is read or saved. | TC-TEN01-002-S02 (proposed) | Proposed |
| AC-US-TEN01-002-15 | Given a name, wording or colour of the wrong type, length or format, when it is sent, then it is refused with a field error. | TC-TEN01-002-S03 (proposed) | Proposed |
| AC-US-TEN01-002-16 | Given a name or certificate wording that holds markup or script, when it is shown on any customer screen, the preview or the certificate, then it is shown as plain text. | TC-TEN01-002-S04 (proposed) | Proposed |
| AC-US-TEN01-002-17 | Given a logo file of a wrong type (by content), too large, with an unsafe name or damaged, when it is uploaded, then it is refused and not stored. A script inside an SVG logo is removed or the file is refused. | TC-TEN01-002-S05 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-TEN01-002-N01 | negative or error | Empty tenant name, programme name, certificate title or wording: refused with a field error, nothing saved. | Proposed |
| TC-TEN01-002-N02 | negative or error | An opening language that is not switched on is refused. | Proposed |
| TC-TEN01-002-N03 | negative or error | A placeholder that is not one of the three is refused. | Proposed |
| TC-TEN01-002-N04 | negative or error | A logo of the wrong type (by content), too large, with an unsafe name, damaged, or an SVG with a script: refused and not stored, or the script is removed. | Proposed |
| TC-TEN01-002-N05 | negative or error | A certificate Hindi title and wording field is needed (not drawn, open point P-9). | Proposed |
| TC-TEN01-002-N06 | negative or error | The welcome text is a field per tenant and language (open point P-1). | Proposed |
| TC-TEN01-002-V01 | validation | tenantName, programmeName: 2 to 80 characters, required, plain text -> 422 with the field | Proposed |
| TC-TEN01-002-V02 | validation | primaryColour: # and six hex digits; contrast at least 4.5 to 1 -> 422 on the colour field; the message gives the ratio | Proposed |
| TC-TEN01-002-V03 | validation | certificateWording: only {name}, {programme}, {tenant} -> 422 on the field | Proposed |
| TC-TEN01-002-V04 | validation | logoFileId: a checked file of the tenant, or null -> 422; unchecked file refused | Proposed |
| TC-TEN01-002-V05 | validation | languageFirst: a language that is on -> 422 on the field | Proposed |
| TC-TEN01-002-W01 | workflow | Journey W4: the steps of the workflow that touch this story (W4 step s4) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-TEN01-002-C01 | API-SET-01 | pytest | Proposed |
| TC-TEN01-002-C02 | API-SET-02 | pytest | Proposed |

## US-TEN01-003 - Platform reads and saves the programme settings of a tenant (phase 1)

Type BE | workflow W4 | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-TEN01-003-01 | Given a Tenant Administrator calls API-SET-03, then the pass mark, quiz length, right-answer switch, idle time, notice, languages, modules, unlock order, certificate switch, quiz vehicle types, avatar window values and question limits of their own tenant are returned. | TC-TEN01-003-J01 (proposed), TC-TEN01-003-P01 (proposed) | Proposed |
| AC-US-TEN01-003-02 | Given API-SET-04 with a pass mark from 1 to 10, then it is saved; a value below 1, above 10 or not a whole number is refused with a field error. | TC-TEN01-003-J02 (proposed), TC-TEN01-003-P02 (proposed) | Proposed |
| AC-US-TEN01-003-03 | Given the quiz length, then the default is 10 questions; a tenant's own number is saved only if the chosen question types hold at least that many questions. | TC-TEN01-003-J03 (proposed), TC-TEN01-003-P03 (proposed) | Proposed |
| AC-US-TEN01-003-04 | Given the switch 'right answer after each question', then it is saved and is off by default. | TC-TEN01-003-J04 (proposed), TC-TEN01-003-P04 (proposed) | Proposed |
| AC-US-TEN01-003-05 | Given the idle time and the notice in seconds, then the defaults are 90 and 20; a value that is empty, not a whole number or below 1 is refused with a field error. | TC-TEN01-003-J05 (proposed), TC-TEN01-003-P05 (proposed) | Proposed |
| AC-US-TEN01-003-06 | Given the unlock order, then 'in sequence' is the default; 'all open' is saved only when chosen. | TC-TEN01-003-J06 (proposed), TC-TEN01-003-P06 (proposed) | Proposed |
| AC-US-TEN01-003-07 | Given the switch 'Issue the Safety Ready certificate' is turned off, when API-SET-04 is saved, then no new certificate is issued for the tenant from the next session. | TC-TEN01-003-J07 (proposed), TC-TEN01-003-P07 (proposed) | Proposed |
| AC-US-TEN01-003-08 | Given the question types switched on hold fewer than ten questions in total, when API-SET-04 is called, then it is refused with a message that says how many questions the chosen types hold. | TC-TEN01-003-J08 (proposed), TC-TEN01-003-P08 (proposed) | Proposed |
| AC-US-TEN01-003-09 | Given API-SET-04 with languages, then English and Hindi can each be on or off, at least one must stay on, and a language is accepted only if its lessons and questions are translated and approved. | TC-TEN01-003-J09 (proposed), TC-TEN01-003-P09 (proposed) | Proposed |
| AC-US-TEN01-003-10 | Given API-SET-04 with the modules switched on, then the nine modules are saved on or off and the customer app shows only those on. | TC-TEN01-003-J10 (proposed), TC-TEN01-003-P10 (proposed) | Proposed |
| AC-US-TEN01-003-11 | Given suggested questions shown first, then a whole number from 3 to 8 is saved; a value outside the range is refused. | TC-TEN01-003-J11 (proposed), TC-TEN01-003-P11 (proposed) | Proposed |
| AC-US-TEN01-003-12 | Given the voice conversation length, then a whole number from 30 to 1800 seconds is saved (default 300); a value outside the range is refused with 'From 30 to 1800'. | TC-TEN01-003-J12 (proposed), TC-TEN01-003-P12 (proposed) | Proposed |
| AC-US-TEN01-003-13 | Given the longest typed question, the longest spoken question, the outside questions in a row before examples and the rude messages before the reset message, then they default to 300 characters, 30 seconds, 2 and 3 and are saved as whole numbers above zero; an invalid value is refused with a field error. | TC-TEN01-003-J13 (proposed), TC-TEN01-003-P13 (proposed) | Proposed |
| AC-US-TEN01-003-14 | Given a caller who is not a Tenant Administrator (or the role allowed to edit settings) of this tenant, when they call API-SET-04 or API-SET-08, then it is refused with the standard error and a security-log entry. | TC-TEN01-003-S01 (proposed) | Proposed |
| AC-US-TEN01-003-15 | Given a Tenant Administrator changes a tenant id in the request to API-SET-03, API-SET-04, API-SET-07 or API-SET-08, then only their own tenant's values are read or saved. | TC-TEN01-003-S02 (proposed) | Proposed |
| AC-US-TEN01-003-16 | Given any value of the wrong type, length, format or range, when it is sent, then it is refused with a field error and nothing is saved. | TC-TEN01-003-S03 (proposed) | Proposed |
| AC-US-TEN01-003-17 | Given a role changed to one that cannot edit settings, when the user makes the next save, then it is refused. | TC-TEN01-003-S04 (proposed) | Proposed |
| AC-US-TEN01-003-18 | Given any settings operation, when the response or log is written, then it holds no customer personal data and no secret. | TC-TEN01-003-S05 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-TEN01-003-N01 | negative or error | Pass mark below 1, above 10 or not whole: refused. | Proposed |
| TC-TEN01-003-N02 | negative or error | Idle time or notice empty, not whole or below 1: refused; the HF page asks for 30 to 600 seconds and a notice shorter than the idle time (gap). | Proposed |
| TC-TEN01-003-N03 | negative or error | Suggested questions shown first outside 3 to 8, voice length outside 30 to 1800 seconds, or a limit that is not a whole number above zero: refused with a field error. | Proposed |
| TC-TEN01-003-N04 | negative or error | 'All open' for the unlock order is saved only when chosen; 'in sequence' is the default. | Proposed |
| TC-TEN01-003-N05 | negative or error | Safety Ready certificate switched off: no new certificate is issued from the next session. | Proposed |
| TC-TEN01-003-N06 | negative or error | Quiz length stays 10 for the first release and the retake count is unlimited by default (open points P-2 and P-3). | Proposed |
| TC-TEN01-003-V01 | validation | passMark: whole number 1 to 10 -> 422 with the field | Proposed |
| TC-TEN01-003-V02 | validation | idleSeconds, noticeSeconds: whole numbers above 0 (HF: 30 to 600; notice shorter than idle) -> 422 with the field | Proposed |
| TC-TEN01-003-V03 | validation | suggestedShown: 3 to 8 -> 422 with the field | Proposed |
| TC-TEN01-003-V04 | validation | voiceSeconds: 30 to 1800 -> 422 with the field | Proposed |
| TC-TEN01-003-V05 | validation | limits: whole numbers above 0 -> 422 with the field | Proposed |
| TC-TEN01-003-V06 | validation | quizTypes: hold at least the quiz length -> 422 with the number held | Proposed |
| TC-TEN01-003-V07 | validation | languages: one on at least; translated and approved -> 422 with the field | Proposed |
| TC-TEN01-003-W01 | workflow | Journey W4: the steps of the workflow that touch this story (W4 step s4) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-TEN01-003-C03 | API-SET-03 | pytest | Proposed |
| TC-TEN01-003-C04 | API-SET-04 | pytest | Proposed |

## US-TEN01-004 - Platform keeps the fourteen avatar messages and restores the standard wording (phase 1)

Type BE | workflow W4 | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-TEN01-004-01 | Given API-SET-07 and API-SET-08, then the tenant reads and saves the avatar messages per language; an empty message is refused with a field error. | TC-TEN01-004-J01 (proposed), TC-TEN01-004-P01 (proposed) | Proposed |
| AC-US-TEN01-004-02 | Given a changed message, when Restore is requested, then the standard wording of that message and language is put back. | TC-TEN01-004-J02 (proposed), TC-TEN01-004-P02 (proposed) | Proposed |
| AC-US-TEN01-004-03 | Given a caller who is not a Tenant Administrator (or the role allowed to edit settings) of this tenant, when they call API-SET-04 or API-SET-08, then it is refused with the standard error and a security-log entry. | TC-TEN01-004-S01 (proposed) | Proposed |
| AC-US-TEN01-004-04 | Given a Tenant Administrator changes a tenant id in the request to API-SET-03, API-SET-04, API-SET-07 or API-SET-08, then only their own tenant's values are read or saved. | TC-TEN01-004-S02 (proposed) | Proposed |
| AC-US-TEN01-004-05 | Given a message that holds markup or script, when it is shown or spoken, then it is shown as plain text and is never sent to the language model. | TC-TEN01-004-S03 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-TEN01-004-N01 | negative or error | A message left empty is refused with a field error. | Proposed |
| TC-TEN01-004-N02 | negative or error | A message with markup or script is stored and shown as plain text. | Proposed |
| TC-TEN01-004-N03 | negative or error | The Content Owner may edit message wording and suggested questions only; the Tenant Administrator edits all (open point P-11). | Proposed |
| TC-TEN01-004-N04 | negative or error | The page draws four of the fourteen messages; the API holds all fourteen (open point P-5). | Proposed |
| TC-TEN01-004-V01 | validation | messages[].en, hi: not empty, plain text, short -> 422 with the field | Proposed |
| TC-TEN01-004-V02 | validation | restore: keys that exist -> 422 with the field | Proposed |
| TC-TEN01-004-W01 | workflow | Journey W4: the steps of the workflow that touch this story (W4 step s4) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-TEN01-004-C07 | API-SET-07 | pytest | Proposed |
| TC-TEN01-004-C08 | API-SET-08 | pytest | Proposed |

## US-TEN01-005 - Platform administrator loads settings, branding and content from a template (phase 1)

Type BE | workflow W4 | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-TEN01-005-01 | Given a new tenant before the screens exist, when the settings template supplied by the platform team is loaded, then the settings, branding and content are written to that tenant's data with the same checks as the screens, and a row with an error is reported and not loaded. | TC-TEN01-005-J01 (proposed), TC-TEN01-005-P01 (proposed) | Proposed |
| AC-US-TEN01-005-02 | Given the template load, when a file or row has a wrong type, size or content, then it is refused or reported and no partial load is saved. | TC-TEN01-005-S01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-TEN01-005-N01 | negative or error | A file of a wrong type or size, or with a formula or macro: refused, nothing loaded. | Proposed |
| TC-TEN01-005-N02 | negative or error | A row for another tenant is refused: the tenant is the one the load is run for. | Proposed |
| TC-TEN01-005-N03 | negative or error | The load is run again after a fix: only the corrected rows change, each as a new version. | Proposed |
| TC-TEN01-005-V01 | validation | template file: plain data with a schema, within the size limit -> refused, nothing loaded | Proposed |
| TC-TEN01-005-V02 | validation | each row: the rules of the screens -> reported as refused with the reason | Proposed |
| TC-TEN01-005-W01 | workflow | Journey W4: the steps of the workflow that touch this story (W4 step s4) | Proposed |

## US-TEN01-006 - Tenant settings that live on the assistant and content operations work for the tenant (phase 1)

Type INT | workflow W4 | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-TEN01-006-01 | Given the tenant's assistant settings (API-SET-05 and API-SET-06), then the Tenant Administrator can switch the language-model fallback on or off, and the tenant has its own usage limit for it (EPIC-TNT-02). | TC-TEN01-006-P01 (proposed), TC-TEN01-006-E01 (proposed) | Proposed |
| AC-US-TEN01-006-02 | Given API-SET-06 with suggested questions, then only approved answers that have a video are accepted, their order is saved, and the count shown first (3 to 8) is saved. | TC-TEN01-006-P02 (proposed), TC-TEN01-006-E02 (proposed) | Proposed |
| AC-US-TEN01-006-03 | Given API-SET-06 with the assistant's picture, then the picture is saved; until one is supplied, the default friendly cartoon character is shown. | TC-TEN01-006-P03 (proposed), TC-TEN01-006-E03 (proposed) | Proposed |
| AC-US-TEN01-006-04 | Given API-SET-06 with the assistant name and the labels on answers, then they are saved; the defaults are 'AI assistant' and 'Agent response'. | TC-TEN01-006-P04 (proposed), TC-TEN01-006-E04 (proposed) | Proposed |
| AC-US-TEN01-006-05 | Given API-SET-06 with the wording and timing of the waiting messages, then they are saved per language. | TC-TEN01-006-P05 (proposed), TC-TEN01-006-E05 (proposed) | Proposed |
| AC-US-TEN01-006-06 | Given the stages of a tenant (API-CNT-01 (US-CNT01-001) to API-CNT-04 (US-CNT01-001)), then a stage can be added, renamed, reordered and removed, and a stage that has lessons cannot be removed. | TC-TEN01-006-P06 (proposed), TC-TEN01-006-E06 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-TEN01-006-N01 | negative or error | A suggested question with no video, or an answer that is not approved, is refused. | Proposed |
| TC-TEN01-006-N02 | negative or error | Removing a stage that has lessons is refused. | Proposed |
| TC-TEN01-006-N03 | negative or error | The welcome text is saved through the branding save (US-TEN01-002), not through the assistant settings. | Proposed |
| TC-TEN01-006-W01 | workflow | Journey W4: the steps of the workflow that touch this story (W4 step s4) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-TEN01-006-C05 | API-SET-05 | pytest | Proposed |
| TC-TEN01-006-C06 | API-SET-06 | pytest | Proposed |

## US-TEN01-007 - Tenant administrator edits the branding with a live preview (phase 2)

Type FE | workflow W4 | screens TEN-33

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-TEN01-007-01 | Given the page opens, then it shows Tenant name and Programme name (required), Logo (file name, Replace logo, Remove), Primary colour (colour picker, code field), Certificate wording (title, text, placeholders explained), Language shown first with the switch, Discard changes and Save branding. | TC-TEN01-007-J01 (proposed), TC-TEN01-007-E01 (proposed) | Proposed |
| AC-US-TEN01-007-02 | Given the administrator changes a name, colour or wording, then the live preview updates at once to show the app header, the main button and the Safety Ready certificate with a sample name. | TC-TEN01-007-J02 (proposed), TC-TEN01-007-E02 (proposed) | Proposed |
| AC-US-TEN01-007-03 | Given an invalid colour code, then the code field is marked in error with the message 'Enter a six-digit colour code' and Save branding is blocked. | TC-TEN01-007-J03 (proposed), TC-TEN01-007-E03 (proposed) | Proposed |
| AC-US-TEN01-007-04 | Given a colour of low contrast, then a warning 'Hard to read' shows the measured ratio, says at least 4.5 to 1 is needed and that saving is blocked until a darker colour is chosen. | TC-TEN01-007-J04 (proposed), TC-TEN01-007-E04 (proposed) | Proposed |
| AC-US-TEN01-007-05 | Given no logo, then the Logo area shows an empty box with Choose logo, a note on the accepted files, and the preview shows the header without a logo. | TC-TEN01-007-J05 (proposed), TC-TEN01-007-E05 (proposed) | Proposed |
| AC-US-TEN01-007-06 | Given the preview, when it shows the logo, then the logo is fetched through a short-lived file address of the own tenant only. | TC-TEN01-007-S01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-TEN01-007-N01 | negative or error | Invalid colour code: the field is marked with 'Enter a colour like #E31B22: a hash sign and six letters or digits.' and 'Not a valid colour', and Save branding is blocked. | Proposed |
| TC-TEN01-007-N02 | negative or error | Low contrast: 'Hard to read. White text on this colour has a contrast of 1.9:1; at least 4.5:1 is needed. Choose a darker colour. Saving is blocked until then.' | Proposed |
| TC-TEN01-007-N03 | negative or error | No logo: 'No logo yet. Customers see the first letter of the tenant name in a coloured square until a logo is added.' with Choose logo; the preview shows the square. | Proposed |
| TC-TEN01-007-N04 | negative or error | A conflict (another administrator saved first): the page shows the newer values and asks to apply the changes again. Not drawn. | Proposed |
| TC-TEN01-007-N05 | negative or error | A 'Branding saved' message with the saved time (the page draws none; the settings page does). | Proposed |
| TC-TEN01-007-W01 | workflow | Journey W4: the steps of the workflow that touch this story (W4 step s4) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-TEN01-007-C01 | API-SET-01 | Playwright | Proposed |
| TC-TEN01-007-C02 | API-SET-02 | Playwright | Proposed |

## US-TEN01-008 - Tenant administrator sets how the programme runs (phase 2)

Type FE | workflow W4 | screens TEN-34

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-TEN01-008-01 | Given the page opens, then it shows the sections Assessment (pass mark, skip rule, question types with counts), Avatar window, Questions the window accepts, Messages, Idle session, Languages, and Order and certificate, with Discard changes and Save settings at the top and bottom. | TC-TEN01-008-J01 (proposed), TC-TEN01-008-E01 (proposed) | Proposed |
| AC-US-TEN01-008-02 | Given the administrator changes a field, then the page shows the unsaved-changes state and enables Save settings and Discard changes. | TC-TEN01-008-J02 (proposed), TC-TEN01-008-E02 (proposed) | Proposed |
| AC-US-TEN01-008-03 | Given a changed message, then it shows a 'Changed' label and a Restore button; a message that is cleared shows the error 'A message cannot be empty'. | TC-TEN01-008-J03 (proposed), TC-TEN01-008-E03 (proposed) | Proposed |
| AC-US-TEN01-008-04 | Given a field is invalid when Save settings is selected, then the page marks every invalid field with its message, scrolls to the first one and saves nothing. | TC-TEN01-008-J04 (proposed), TC-TEN01-008-E04 (proposed) | Proposed |
| AC-US-TEN01-008-05 | Given a successful save, then the page shows 'Saved' with the saved time and the values stay on the screen. | TC-TEN01-008-J05 (proposed), TC-TEN01-008-E05 (proposed) | Proposed |
| AC-US-TEN01-008-06 | Given Discard changes, then the saved values are put back and nothing is sent. | TC-TEN01-008-J06 (proposed), TC-TEN01-008-E06 (proposed) | Proposed |
| AC-US-TEN01-008-07 | Given the page, then each field shows its default beside it (for example 'Platform default 300.'), and a link opens Branding. | TC-TEN01-008-J07 (proposed), TC-TEN01-008-E07 (proposed) | Proposed |
| AC-US-TEN01-008-08 | Given a message shown on the page, when it holds markup or script, then it is shown as plain text. | TC-TEN01-008-S01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-TEN01-008-N01 | negative or error | A field in error: 'Some settings need a change. See the messages in red below. Nothing is saved until every field is right.'; each wrong field shows its message ('Enter a whole number from 1 to 10.', 'Enter seconds from 30 to 600.', 'The notice must be shorter than the idle time.'), the page scrolls to the first one and saves nothing. | Proposed |
| TC-TEN01-008-N02 | negative or error | Saved: 'Programme settings saved. New sessions use them. Sessions already open keep the old settings until they end.' with the saved time; the values stay on the screen. | Proposed |
| TC-TEN01-008-N03 | negative or error | A message cleared shows 'A message cannot be empty'. | Proposed |
| TC-TEN01-008-N04 | negative or error | The chosen question types hold too few questions: the page shows the message of the server, with the number held. | Proposed |
| TC-TEN01-008-N05 | negative or error | A conflict (another administrator saved first) shows the newer values; not drawn. | Proposed |
| TC-TEN01-008-W01 | workflow | Journey W4: the steps of the workflow that touch this story (W4 step s4) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-TEN01-008-C03 | API-SET-03 | Playwright | Proposed |
| TC-TEN01-008-C04 | API-SET-04 | Playwright | Proposed |
| TC-TEN01-008-C07 | API-SET-07 | Playwright | Proposed |
| TC-TEN01-008-C08 | API-SET-08 | Playwright | Proposed |

