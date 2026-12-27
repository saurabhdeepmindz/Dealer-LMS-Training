# Sub-tasks · US-CNT02-002 Platform adds, opens and saves a question with its options (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CNT02-002** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CNT02-002 Platform adds, opens and saves a question with its options (phase 1) |
| Epic | EPIC-CNT-02 (Quiz question bank and import) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-CNT-02-quiz-bank-import-v0.1.md, slice 2; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 11 |
| Acceptance criteria | 15 (7 security) |
| Contracts | API-CNT-13, API-CNT-14, API-CNT-15 |
| Items decided later (TBD) | TBD-CNT02-01 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CNT02-002-01 | AC-CNT02-29-10 | Given a question, when it is stored, then its customer number is kept as given in the file, shown in the list and searchable. | TC-CNT02-002-J01 | TC-CNT02-002-P01 | ST-CNT02-002-BE-01, ST-CNT02-002-BE-09 |
| AC-US-CNT02-002-02 | AC-CNT02-30-02 | Given a question to save (API-CNT-13, API-CNT-15), when the English question text is empty, then the save is refused and the message names the English text. | TC-CNT02-002-J02 | TC-CNT02-002-P02 | ST-CNT02-002-BE-01, ST-CNT02-002-BE-09 |
| AC-US-CNT02-002-03 | AC-CNT02-30-04 | Given a question to save, when any of the three options is empty in English, then the save is refused and the message names the option. | TC-CNT02-002-J03 | TC-CNT02-002-P03 | ST-CNT02-002-BE-01, ST-CNT02-002-BE-09 |
| AC-US-CNT02-002-04 | AC-CNT02-30-05 | Given a question to save, when two options are the same in a language, then the save is refused and the message says that no two options may be the same. | TC-CNT02-002-J04 | TC-CNT02-002-P04 | ST-CNT02-002-BE-01, ST-CNT02-002-BE-09 |
| AC-US-CNT02-002-05 | AC-CNT02-30-07 | Given a question to save, when no correct option is chosen, then the save is refused; when a correct option is outside 1 to 3, it is refused; the correct option is kept as 1, 2 or 3 as in the customer's file (open point P-1). | TC-CNT02-002-J05 | TC-CNT02-002-P05 | ST-CNT02-002-BE-01, ST-CNT02-002-BE-09 |
| AC-US-CNT02-002-06 | AC-CNT02-30-10 | Given a question, when it is stored, then it has a language, an optional picture, a vehicle type, an optional topic and an optional reason (shown after an answer only when the tenant switches it on) (open point P-8). | TC-CNT02-002-J06 | TC-CNT02-002-P06 | ST-CNT02-002-BE-01, ST-CNT02-002-BE-09 |
| AC-US-CNT02-002-07 | AC-CNT02-30-11 | Given a question that is scored, when a customer answers, then the result is scored from the stored correct option. | TC-CNT02-002-J07 | TC-CNT02-002-P07 | ST-CNT02-002-BE-01, ST-CNT02-002-BE-09 |
| AC-US-CNT02-002-08 | AC-CNT02-30-21 | Given a question saved or published again, when the change is stored, then a new version is made and the earlier published version is kept; each step has who and when. | TC-CNT02-002-J08 | TC-CNT02-002-P08 | ST-CNT02-002-BE-01, ST-CNT02-002-BE-09 |
| AC-US-CNT02-002-09 | AC-SEC-CNT02-29-04 | Given a question text with markup or script, when it is shown in the list or the customer quiz, then it is shown as text and does not run. | TC-CNT02-002-S01 (security) | - |  |
| AC-US-CNT02-002-10 | AC-SEC-CNT02-30-01 | Given a caller without the content role, when they open, save, publish or archive a question (API-CNT-13 to API-CNT-17), then the call is refused and a security-log entry is written. | TC-CNT02-002-S02 (security) | - | ST-CNT02-002-BE-09 |
| AC-US-CNT02-002-11 | AC-SEC-CNT02-30-03 | Given a question id of another tenant, when it is opened or saved, then nothing is returned or changed. | TC-CNT02-002-S03 (security) | - |  |
| AC-US-CNT02-002-12 | AC-SEC-CNT02-30-04 | Given a field of the wrong type, too long or out of range (correct option outside 1 to 3, a vehicle type not on the list), when it is sent, then the server refuses it and names the field. | TC-CNT02-002-S04 (security) | - | ST-CNT02-002-BE-02, ST-CNT02-002-BE-10, ST-CNT02-002-BE-11 |
| AC-US-CNT02-002-13 | AC-SEC-CNT02-30-05 | Given question or option text with script or markup, when it is saved and shown in the editor or in the customer quiz, then it shows as text and does not run. | TC-CNT02-002-S05 (security) | - |  |
| AC-US-CNT02-002-14 | AC-SEC-CNT02-30-06 | Given a picture with the wrong type by its content, too large, with an unsafe name or damaged, when it is uploaded, then it is refused. | TC-CNT02-002-S06 (security) | - | ST-CNT02-002-BE-01 |
| AC-US-CNT02-002-15 | AC-SEC-CNT02-30-08 | Given a save that writes the question, a version and an audit entry, when one write fails, then none of them stays. | TC-CNT02-002-S07 (security) | - | ST-CNT02-002-BE-01 |

| Contract | Contract check | Card |
|---|---|---|
| API-CNT-13 | TC-CNT02-002-C13 | ST-CNT02-002-BE-09 |
| API-CNT-14 | TC-CNT02-002-C14 | ST-CNT02-002-BE-09 |
| API-CNT-15 | TC-CNT02-002-C15 | ST-CNT02-002-BE-09 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AuditChainVerifier | ST-PLT01-012-BE-05 | ST-CNT02-002-BE-01 |
| AuditWriter | ST-PLT01-012-BE-01 | ST-CNT02-002-BE-01 |
| IdempotencyInterceptor | ST-PLT01-005-BE-03 | ST-CNT02-002-BE-09 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-CNT02-002-BE-09 |
| StandardErrorFilter | ST-PLT01-011-BE-06 | ST-CNT02-002-BE-09 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-CNT02-002-BE-09, ST-CNT02-002-BE-10, ST-CNT02-002-BE-11 |
| TransactionHelper | ST-PLT01-006-BE-01 | ST-CNT02-002-BE-01 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| QuestionRepository | ST-CNT02-001-BE-04 | ST-CNT02-002-BE-01, ST-CNT02-002-BE-03 |
| QuestionVersionRepository | ST-CNT02-001-BE-05 | ST-CNT02-002-BE-01 |
| QuestionOptionRepository | ST-CNT02-001-BE-06 | ST-CNT02-002-BE-01 |
| QuestionLifecycleService | ST-CNT02-003-BE-01 | ST-CNT02-002-BE-01 |
| ReviewStepRecorder | ST-CNT02-003-BE-03 | ST-CNT02-002-BE-01 |

## 4. Work order (test first)

Start with card ST-CNT02-002-BE-09: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CNT02-002-BE-09 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CNT02-002-BE-06 | supporting unit test | DuplicateQuestionNumberException: (409) |
| 2 | ST-CNT02-002-BE-07 | supporting unit test | AnswerOutOfRangeException: (422, names the field) |
| 3 | ST-CNT02-002-BE-08 | supporting unit test | DuplicateOptionException: (422, names the language) |
| 4 | ST-CNT02-002-BE-04 | supporting unit test | VehicleTypeListPort: allowed |
| 5 | ST-CNT02-002-BE-05 | supporting unit test | DefaultVehicleTypeList: allowed |
| 6 | ST-CNT02-002-BE-02 | TC-CNT02-002-S04 | QuestionOptionRules: assertOptions, assertCorrect, assertVehicleType |
| 7 | ST-CNT02-002-BE-01 | TC-CNT02-002-J01, TC-CNT02-002-J02, TC-CNT02-002-J03, TC-CNT02-002-J04, TC-CNT02-002-J05, TC-CNT02-002-J06, TC-CNT02-002-J07, TC-CNT02-002-J08, TC-CNT02-002-S06, TC-CNT02-002-S07 | QuestionService: create, open, save |
| 8 | ST-CNT02-002-BE-03 | supporting unit test | QuestionNumberService: assignNext, assertFree |
| 9 | ST-CNT02-002-BE-10 | TC-CNT02-002-S04 | CreateQuestionDto: (text, options, correctOption, topic, vehicleType, picture, reason, note) |
| 10 | ST-CNT02-002-BE-11 | TC-CNT02-002-S04 | UpdateQuestionDto: (baseVersion, fields, status, approverId) |
| 11 | ST-CNT02-002-BE-09 | TC-CNT02-002-P01, TC-CNT02-002-P02, TC-CNT02-002-P03, TC-CNT02-002-P04, TC-CNT02-002-P05, TC-CNT02-002-P06, TC-CNT02-002-P07, TC-CNT02-002-P08, TC-CNT02-002-S02, TC-CNT02-002-C13, TC-CNT02-002-C14, TC-CNT02-002-C15 | QuestionWriteController: create, open, save |

## 5. The sub-tasks

### ST-CNT02-002-BE-01 QuestionService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/content/src/services/question.service.ts` (new). Test file: `backend/libs/content/src/services/question.service.spec.ts`. |
| Classes and methods | QuestionService: create, open, save |
| What to do | **Call TransactionHelper.run** (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01) for control A04; do not rebuild it.<br>**Call FileChecker.check** (LLD-EPIC-PLT-01, ST-PLT01-004-BE-01) for control A08; do not rebuild it.<br>**Call AuditChainVerifier.verifyOnRead** (LLD-EPIC-PLT-01, ST-PLT01-012-BE-05) for control A09; do not rebuild it.<br>`create`:<br>1. QuestionOptionRules.assertOptions: no option empty, no two options equal in one language, the correct option 1 to 3.<br>2. QuestionNumberService.assignNext (or assertFree for a number the owner types).<br>3. StoredFileLinkChecker.assertOwnedAccepted for the picture (CNT-01).<br>4. In TransactionHelper.run: QuestionRepository.insert (Draft), QuestionVersionRepository.insert, QuestionOptionRepository.insertAll, AuditWriter.record.<br>`open`:<br>1. Find the question of the tenant (ContentNotFoundException for another tenant's id).<br>2. Read the current version, its options, the version list and the review steps.<br>3. AuditChainVerifier.verifyOnRead checks the history of the question (a changed past entry is detected).<br>4. The editor answer includes the correct option; the customer side never does.<br>`save`:<br>1. QuestionRepository.findForTenant (tenant filter).<br>2. ContentVersionService.assertBase refuses an older base version (409).<br>3. Same option rules as create.<br>4. When the status goes to inReview, ReviewStepRecorder.send (slice 3); when it goes to published, QuestionLifecycleService.<br>5. In one TransactionHelper.run write the question, a new version with its options and the audit entry (all or nothing). A save of a Published question writes a new Draft version and leaves the published one in place. |
| Depends on | QuestionOptionRules.assertOptions (ST-CNT02-002-BE-02); QuestionNumberService.assignNext (ST-CNT02-002-BE-03); StoredFileLinkChecker.assertOwnedAccepted (owner epic or framework; use the stand-in port until it exists); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); QuestionRepository.findForTenant (ST-CNT02-001-BE-04); ContentVersionService.assertBase (owner epic or framework; use the stand-in port until it exists); QuestionVersionRepository.listFor (ST-CNT02-001-BE-05); AuditChainVerifier.verifyOnRead (LLD-EPIC-PLT-01, ST-PLT01-012-BE-05); QuestionOptionRepository.insertAll (ST-CNT02-001-BE-06); ReviewStepRecorder.send (ST-CNT02-003-BE-03); QuestionLifecycleService (ST-CNT02-003-BE-01) |
| Test first | Cases TC-CNT02-002-J01, TC-CNT02-002-J02, TC-CNT02-002-J03, TC-CNT02-002-J04, TC-CNT02-002-J05, TC-CNT02-002-J06, TC-CNT02-002-J07, TC-CNT02-002-J08, TC-CNT02-002-S06, TC-CNT02-002-S07. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/libs/content/src/services/question.service.ts` |
| OWASP | A04, A08, A09 · AC-SEC-CNT02-30-06; AC-SEC-CNT02-30-08; AC-SEC-CNT02-X-02 · A save of question, version and audit entry is all-or-nothing; A picture with the wrong type by content, too large, unsafe name or damaged is refused; A past audit entry of a question that is changed or removed is detected |
| Rollback test | Make the second write fail and show that the first is undone (one transaction); a supporting test that carries US-CNT02-002. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT02-002-J01, TC-CNT02-002-J02, TC-CNT02-002-J03, TC-CNT02-002-J04, TC-CNT02-002-J05, TC-CNT02-002-J06, TC-CNT02-002-J07, TC-CNT02-002-J08, TC-CNT02-002-S06, TC-CNT02-002-S07). The security test TC-CNT02-002-S06 of AC-SEC-CNT02-30-06 passes, and `@owasp A08 AC-SEC-CNT02-30-06` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CNT02-002-S07 of AC-SEC-CNT02-30-08 passes, and `@owasp A04 AC-SEC-CNT02-30-08` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-002-BE-02 QuestionOptionRules

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/content/src/policies/question-option-rules.policy.ts` (new). Test file: `backend/libs/content/src/policies/question-option-rules.policy.spec.ts`. |
| Classes and methods | QuestionOptionRules: assertOptions, assertCorrect, assertVehicleType |
| What to do | **Call StrictValidationPipe.transform** (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) for control A03; do not rebuild it.<br>`assertOptions`:<br>1. Every option has text in English; no two options are equal in one language; the number of options is the one setting (three, point P-1).<br>2. Collect all findings and throw one standard 422 that names each field.<br>`assertCorrect`: The correct option is a whole number from 1 to the option count; anything else is refused with the field name correctOption (AC-SEC-CNT02-30-04).<br>`assertVehicleType`: VehicleTypeListPort.allowed(tenant) gives the list of vehicle types; any other value is refused. Option count is one setting (three), point P-1. |
| Depends on | VehicleTypeListPort.allowed (ST-CNT02-002-BE-04) |
| Test first | Cases TC-CNT02-002-S04. Unit test: each rule at its limit, one below and one above. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/libs/content/src/policies/question-option-rules.policy.ts` |
| OWASP | A03 · AC-SEC-CNT02-30-04 · A wrong type, too long or out of range field (correct option outside 1 to 3, vehicle type not on the list) is refused naming the field |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT02-002-S04). The security test TC-CNT02-002-S04 of AC-SEC-CNT02-30-04 passes, and `@owasp A03 AC-SEC-CNT02-30-04` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-002-BE-03 QuestionNumberService

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/services/question-number.service.ts` (new). Test file: `backend/libs/content/src/services/question-number.service.spec.ts`. |
| Classes and methods | QuestionNumberService: assignNext, assertFree |
| What to do | `assignNext`: QuestionRepository.nextNumber for the tenant; unique on tenant and number so two saves at once never share a number.<br>`assertFree`: Refuse a number already used by a question or kept by missing_question with the standard 422. |
| Depends on | QuestionRepository.nextNumber (ST-CNT02-001-BE-04) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CNT02-002. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/libs/content/src/services/question-number.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-002-BE-04 VehicleTypeListPort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/ports/vehicle-type-list.port.ts` (new). Test file: `backend/libs/content/src/ports/vehicle-type-list.port.spec.ts`. |
| Classes and methods | VehicleTypeListPort: allowed |
| What to do | Contract of allowed: input, answer and refusals as in the register of LLD section 3 (Implemented over VehicleModelService.types of LLD-EPIC-CNT-03 (ST-CNT03-007-BE-05); only QuestionOptionRules calls it.). |
| Depends on | QuestionOptionRules (ST-CNT02-002-BE-02) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-CNT02-002. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/libs/content/src/ports/vehicle-type-list.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-002-BE-05 DefaultVehicleTypeList

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/ports/vehicle-type-list.fakes.ts` (new). Test file: `backend/libs/content/src/ports/vehicle-type-list.fakes.spec.ts`. |
| Classes and methods | DefaultVehicleTypeList: allowed |
| What to do | `allowed`: Behave as the real class will, from the values given to seed(); keep everything in memory. |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-CNT02-002. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/libs/content/src/ports/vehicle-type-list.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-002-BE-06 DuplicateQuestionNumberException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/errors/duplicate-question-number.exception.ts` (new). Test file: `backend/libs/content/src/errors/duplicate-question-number.exception.spec.ts`. |
| Classes and methods | DuplicateQuestionNumberException: (409) |
| What to do | 1. LLD says: (409)<br>2. Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CNT02-002. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/libs/content/src/errors/duplicate-question-number.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-002-BE-07 AnswerOutOfRangeException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/errors/answer-out-of-range.exception.ts` (new). Test file: `backend/libs/content/src/errors/answer-out-of-range.exception.spec.ts`. |
| Classes and methods | AnswerOutOfRangeException: (422, names the field) |
| What to do | 1. LLD says: (422, names the field)<br>2. Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CNT02-002. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/libs/content/src/errors/answer-out-of-range.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-002-BE-08 DuplicateOptionException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/errors/duplicate-option.exception.ts` (new). Test file: `backend/libs/content/src/errors/duplicate-option.exception.spec.ts`. |
| Classes and methods | DuplicateOptionException: (422, names the language) |
| What to do | 1. LLD says: (422, names the language)<br>2. Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CNT02-002. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/libs/content/src/errors/duplicate-option.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-002-BE-09 QuestionWriteController

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/controllers/content/question-write.controller.ts` (new). Test file: `backend/apps/admin-api/src/controllers/content/question-write.controller.spec.ts`. |
| Classes and methods | QuestionWriteController: create, open, save |
| What to do | **Call RouteGuard.canActivate with RequirePermission.forRoute** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01) for control A01; do not rebuild it.<br>`create`:<br>1. Role check (role check).<br>2. StrictValidationPipe refuses a text too long, an option out of 1 to 3 for the correct one, a vehicle type not on the list (field named in the answer).<br>3. Idempotency-Key required.<br>4. Errors go to StandardErrorFilter (no stack, path or library name).<br>`open`:<br>1. Route: POST /api/admin/v1/content/questions (contract API-CNT-13).<br>2. Refusals the contract names: 400 BAD_REQUEST; 401 UNAUTHORIZED; 403 FORBIDDEN; 409 CONFLICT; 422 VALIDATION_FAILED; 429 RATE_LIMITED.<br>3. Call the service of the story; do no work here.<br>`save`:<br>1. Role check (role check).<br>2. StrictValidationPipe refuses a text too long, an option out of 1 to 3 for the correct one, a vehicle type not on the list (field named in the answer).<br>3. Idempotency-Key required.<br>4. Errors go to StandardErrorFilter (no stack, path or library name).<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); StrictValidationPipe.transform (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01); IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); StandardErrorFilter.catch (LLD-EPIC-PLT-01, ST-PLT01-011-BE-06); CreateQuestionDto (ST-CNT02-002-BE-10); UpdateQuestionDto (ST-CNT02-002-BE-11) |
| Test first | Cases TC-CNT02-002-C13, TC-CNT02-002-C14, TC-CNT02-002-C15, TC-CNT02-002-P01, TC-CNT02-002-P02, TC-CNT02-002-P03, TC-CNT02-002-P04, TC-CNT02-002-P05, TC-CNT02-002-P06, TC-CNT02-002-P07, TC-CNT02-002-P08, TC-CNT02-002-S02. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/apps/admin-api/src/controllers/content/question-write.controller.ts` |
| OWASP | A01, A03 · AC-SEC-CNT02-29-04; AC-SEC-CNT02-30-01; AC-SEC-CNT02-30-03; AC-SEC-CNT02-30-05 · Open, save, publish and archive are refused for a caller without the content role; refusal logged; Also proved here, built in another card: AC-SEC-CNT02-29-04 Question text with markup or script is shown as text in the list and the quiz (built in ST-CNT02-001-BE-12, Reuse ResponseMapper.map, OutputEncoder.render (LLD-EPIC-PLT-01)); AC-SEC-CNT02-30-03 A question of another tenant is never opened or saved (built in ST-CNT02-001-BE-04, Reuse BaseModel.forTenant (LLD-EPIC-PLT-01)); AC-SEC-CNT02-30-05 Question and option text with script or markup shows as text in the editor and the quiz (built in ST-CNT02-001-BE-12, Reuse ResponseMapper.map, OutputEncoder.render (LLD-EPIC-PLT-01)) |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT02-002-C13, TC-CNT02-002-C14, TC-CNT02-002-C15, TC-CNT02-002-P01, TC-CNT02-002-P02, TC-CNT02-002-P03, TC-CNT02-002-P04, TC-CNT02-002-P05, TC-CNT02-002-P06, TC-CNT02-002-P07, TC-CNT02-002-P08, TC-CNT02-002-S02). The security test TC-CNT02-002-S02 of AC-SEC-CNT02-30-01 passes, and `@owasp A01 AC-SEC-CNT02-30-01` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-002-BE-10 CreateQuestionDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/dtos/content/create-question.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/content/create-question.dto.spec.ts`. |
| Classes and methods | CreateQuestionDto: (text, options, correctOption, topic, vehicleType, picture, reason, note) |
| What to do | 1. LLD says: (text, options, correctOption, topic, vehicleType, picture, reason, note)<br>2. The fields of API-CNT-13 (name, type, required, rule):<br>3. field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for each action; a repeat returns the first result with no second effect<br>4. field number : integer : required no : The customer's number; kept as given; 1 to the highest number<br>5. field text : {en: string 1 to 500, hi: string 0 to 500} : required yes : English required<br>6. field options : three items, each {en, hi} : required yes : Three options (FR-045.6, CNT-30 element 2; the contract text says four, open point P-1); none empty in English, no two equal in a language<br>7. field correct : 1 / 2 / 3 : required yes : Kept as given in the customer's file<br>8. field pictureFileId : string : required no : A finished upload (API-FIL-02)<br>9. field vehicleType : one of the six types : required yes : Suggested types for the tenant to confirm<br>10. field topic : string : required no : From the tenant's list<br>11. field reason : {en, hi} : required no : Shown after an answer only when the tenant switches it on<br>12. field readingNote : string up to 500 : required no : Where our reading of the answer key differs (open point P-11)<br>13. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Cases TC-CNT02-002-S04. Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/apps/admin-api/src/dtos/content/create-question.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT02-002-S04). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT02-002-BE-11 UpdateQuestionDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/dtos/content/update-question.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/content/update-question.dto.spec.ts`. |
| Classes and methods | UpdateQuestionDto: (baseVersion, fields, status, approverId) |
| What to do | 1. LLD says: (baseVersion, fields, status, approverId)<br>2. The fields of API-CNT-13 (name, type, required, rule):<br>3. field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for each action; a repeat returns the first result with no second effect<br>4. field number : integer : required no : The customer's number; kept as given; 1 to the highest number<br>5. field text : {en: string 1 to 500, hi: string 0 to 500} : required yes : English required<br>6. field options : three items, each {en, hi} : required yes : Three options (FR-045.6, CNT-30 element 2; the contract text says four, open point P-1); none empty in English, no two equal in a language<br>7. field correct : 1 / 2 / 3 : required yes : Kept as given in the customer's file<br>8. field pictureFileId : string : required no : A finished upload (API-FIL-02)<br>9. field vehicleType : one of the six types : required yes : Suggested types for the tenant to confirm<br>10. field topic : string : required no : From the tenant's list<br>11. field reason : {en, hi} : required no : Shown after an answer only when the tenant switches it on<br>12. field readingNote : string up to 500 : required no : Where our reading of the answer key differs (open point P-11)<br>13. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Cases TC-CNT02-002-S04. Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-02/pseudo-code/backend/apps/admin-api/src/dtos/content/update-question.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT02-002-S04). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CNT02-002-BE-01 | AC-US-CNT02-002-01, AC-US-CNT02-002-02, AC-US-CNT02-002-03, AC-US-CNT02-002-04, AC-US-CNT02-002-05, AC-US-CNT02-002-06, AC-US-CNT02-002-07, AC-US-CNT02-002-08, AC-US-CNT02-002-14, AC-US-CNT02-002-15 | TC-CNT02-002-J01, TC-CNT02-002-J02, TC-CNT02-002-J03, TC-CNT02-002-J04, TC-CNT02-002-J05, TC-CNT02-002-J06, TC-CNT02-002-J07, TC-CNT02-002-J08, TC-CNT02-002-S06, TC-CNT02-002-S07 | `backend/libs/content/src/services/question.service.ts` | section 6, slice 2 |
| ST-CNT02-002-BE-02 | AC-US-CNT02-002-12 | TC-CNT02-002-S04 | `backend/libs/content/src/policies/question-option-rules.policy.ts` | section 6, slice 2 |
| ST-CNT02-002-BE-03 | - | - | `backend/libs/content/src/services/question-number.service.ts` | section 6, slice 2 |
| ST-CNT02-002-BE-04 | - | - | `backend/libs/content/src/ports/vehicle-type-list.port.ts` | section 6, slice 2 |
| ST-CNT02-002-BE-05 | - | - | `backend/libs/content/src/ports/vehicle-type-list.fakes.ts` | section 6, slice 2 |
| ST-CNT02-002-BE-06 | - | - | `backend/libs/content/src/errors/duplicate-question-number.exception.ts` | section 6, slice 2 |
| ST-CNT02-002-BE-07 | - | - | `backend/libs/content/src/errors/answer-out-of-range.exception.ts` | section 6, slice 2 |
| ST-CNT02-002-BE-08 | - | - | `backend/libs/content/src/errors/duplicate-option.exception.ts` | section 6, slice 2 |
| ST-CNT02-002-BE-09 | AC-US-CNT02-002-01, AC-US-CNT02-002-02, AC-US-CNT02-002-03, AC-US-CNT02-002-04, AC-US-CNT02-002-05, AC-US-CNT02-002-06, AC-US-CNT02-002-07, AC-US-CNT02-002-08, AC-US-CNT02-002-10 | TC-CNT02-002-P01, TC-CNT02-002-P02, TC-CNT02-002-P03, TC-CNT02-002-P04, TC-CNT02-002-P05, TC-CNT02-002-P06, TC-CNT02-002-P07, TC-CNT02-002-P08, TC-CNT02-002-S02, TC-CNT02-002-C13, TC-CNT02-002-C14, TC-CNT02-002-C15 | `backend/apps/admin-api/src/controllers/content/question-write.controller.ts` | section 6, slice 2 |
| ST-CNT02-002-BE-10 | AC-US-CNT02-002-12 | TC-CNT02-002-S04 | `backend/apps/admin-api/src/dtos/content/create-question.dto.ts` | section 6, slice 2 |
| ST-CNT02-002-BE-11 | AC-US-CNT02-002-12 | TC-CNT02-002-S04 | `backend/apps/admin-api/src/dtos/content/update-question.dto.ts` | section 6, slice 2 |

## 7. Rules for the developer

- Start from the copied pseudo-code of the card (the path is on the card). `/prd` copies it into the source folder, one story at a time; this document never copies it.
- Write the card's tests first, from the test pack. Run them and see them fail; then write the code.
- Keep each class within 250 lines and each method within 30 lines. Split before you pass the limit and add the new class to the LLD first.
- When the code differs from the LLD, update the LLD and its pseudo-code in the same piece of work and raise the version; the old version goes to `archive/`.
- Status values in the class block: `pseudo` then `elaborated` then `built`. A control class is not `built` until its security test passes.
- No secret, name, mobile number or code in a log line, error body or test output. Use the platform masking.
- Call the platform classes named on the cards. Do not write a second copy of a guard, pipe, filter, interceptor, session class or audit writer.
- Dates and times: use the shared day helper, never the machine clock directly; test at 23:00 local time.

## 8. Open points

{blue}Each point has a suggested answer; none is confirmed.{/blue}

| # | Point | Suggested answer | Decision made |
|---|---|---|---|
| P-1 | HF CNT-30 draws four answer options; contract and criteria say the correct option is 1 to 3 | {blue}Built for three options in one setting of QuestionOptionRules; the owner confirms whether the screen or the contract is right{/blue} | open |
| TBD-CNT02-01 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CNT-02-quiz-bank-import-v0.1.md, the story and the pseudo-code. |
