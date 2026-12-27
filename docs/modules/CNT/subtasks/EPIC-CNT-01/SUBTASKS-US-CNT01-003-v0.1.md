# Sub-tasks · US-CNT01-003 Platform creates and saves a lesson and keeps every version (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CNT01-003** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CNT01-003 Platform creates and saves a lesson and keeps every version (phase 1) |
| Epic | EPIC-CNT-01 (Stages and lessons content) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-CNT-01-lessons-content-v0.1.md, slice 3; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 12 |
| Acceptance criteria | 16 (7 security) |
| Contracts | API-CNT-06, API-CNT-08 |
| Items decided later (TBD) | TBD-CNT01-01 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CNT01-003-01 | AC-CNT01-27-06 | Given a lesson, when it is created or saved, then it belongs to exactly one stage of the tenant's list; a stage that is not in the tenant's list is refused. | TC-CNT01-003-J01 | TC-CNT01-003-P01 | ST-CNT01-003-BE-01, ST-CNT01-003-BE-10 |
| AC-US-CNT01-003-02 | AC-CNT01-27-07 | Given a lesson in a stage, when the Content Owner moves it up or down with the arrow buttons, then the new position inside the stage is stored and the list and the customer app show that order (open point P-6 for the operation). | TC-CNT01-003-J02 | TC-CNT01-003-P02 | ST-CNT01-003-BE-01, ST-CNT01-003-BE-10 |
| {blue}AC-US-CNT01-003-03{/blue} | AC-CNT01-28-03 | {blue}Given a lesson to save (API-CNT-06, API-CNT-08), when the title is empty or longer than 60 characters, then the save is refused and the message names the Title field.{/blue} | TC-CNT01-003-J03 | TC-CNT01-003-P03 | ST-CNT01-003-BE-01, ST-CNT01-003-BE-10 |
| AC-US-CNT01-003-04 | AC-CNT01-28-04 | Given a lesson to save, when the English text is empty, then the save is refused and the message names the English text field, whatever the status. | TC-CNT01-003-J04 | TC-CNT01-003-P04 | ST-CNT01-003-BE-01, ST-CNT01-003-BE-10 |
| AC-US-CNT01-003-05 | AC-CNT01-28-05 | Given a lesson whose status is Draft or In review, when it is saved with the Hindi text empty, then the save succeeds. | TC-CNT01-003-J05 | TC-CNT01-003-P05 | ST-CNT01-003-BE-01, ST-CNT01-003-BE-10 |
| AC-US-CNT01-003-06 | AC-CNT01-28-06 | Given a lesson that is Published or is being published (API-CNT-08, API-CNT-10), when the Hindi text is empty, then the request is refused with a message that names the Hindi text field and the status is unchanged. | TC-CNT01-003-J06 | TC-CNT01-003-P06 | ST-CNT01-003-BE-01, ST-CNT01-003-BE-10 |
| AC-US-CNT01-003-07 | AC-CNT01-28-08 | Given a lesson, when it is saved, then each language is stored with its language code (English, Hindi) so the customer app shows the text in the language the customer chose. | TC-CNT01-003-J07 | TC-CNT01-003-P07 | ST-CNT01-003-BE-01, ST-CNT01-003-BE-10 |
| AC-US-CNT01-003-08 | AC-CNT01-28-13 | Given a lesson that is saved a second time, when the text, picture, stage or status changes (API-CNT-08), then a new version is stored with who and when, and the earlier version is kept and is never removed. | TC-CNT01-003-J08 | TC-CNT01-003-P08 | ST-CNT01-003-BE-01, ST-CNT01-003-BE-10 |
| AC-US-CNT01-003-09 | AC-CNT01-28-17 | Given two saves of the same lesson from two windows, when the second one is based on an older version, then it is refused with a conflict message and the first save stays. | TC-CNT01-003-J09 | TC-CNT01-003-P09 | ST-CNT01-003-BE-01, ST-CNT01-003-BE-10 |
| AC-US-CNT01-003-10 | AC-SEC-CNT01-28-01 | Given a caller without the content role, when they open or save a lesson (API-CNT-06 to API-CNT-08) or ask for a picture upload, then the call is refused with the standard error and a security-log entry. | TC-CNT01-003-S01 (security) | - | ST-CNT01-003-BE-10 |
| AC-US-CNT01-003-11 | AC-SEC-CNT01-28-02 | Given the id of a lesson or a stored picture of another tenant, when it is sent to the lesson or file operations, then nothing is returned or changed. | TC-CNT01-003-S02 (security) | - |  |
| AC-US-CNT01-003-12 | AC-SEC-CNT01-28-03 | Given a title or text with script or markup, when it is saved and later shown in the editor, the list or the customer app, then it is shown as text and does not run. | TC-CNT01-003-S03 (security) | - |  |
| AC-US-CNT01-003-13 | AC-SEC-CNT01-28-04 | Given a field that is too long, of the wrong type or outside the allowed range, when it is sent, then the server refuses it and the message names the field. | TC-CNT01-003-S04 (security) | - | ST-CNT01-003-BE-10, ST-CNT01-003-BE-11, ST-CNT01-003-BE-12 |
| AC-US-CNT01-003-14 | AC-SEC-CNT01-28-07 | Given a save that writes the lesson, a version and an audit entry, when one write fails, then none of them stays. | TC-CNT01-003-S05 (security) | - | ST-CNT01-003-BE-01, ST-CNT01-003-BE-04 |
| AC-US-CNT01-003-15 | AC-SEC-CNT01-28-08 | Given a lesson saved, published, unpublished or deleted, when it happens, then an audit entry with who, what, when, the tenant and the lesson id is written. | TC-CNT01-003-S06 (security) | - | ST-CNT01-003-BE-01 |
| AC-US-CNT01-003-16 | AC-SEC-CNT01-28-09 | Given the editor after a failure, when the server answers, then the body is the standard failure body without stack, path or library names. | TC-CNT01-003-S07 (security) | - | ST-CNT01-003-BE-10 |

| Contract | Contract check | Card |
|---|---|---|
| API-CNT-06 | TC-CNT01-003-C06 | ST-CNT01-003-BE-10 |
| API-CNT-08 | TC-CNT01-003-C08 | ST-CNT01-003-BE-10 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AuditWriter | ST-PLT01-012-BE-01 | ST-CNT01-003-BE-01 |
| IdempotencyInterceptor | ST-PLT01-005-BE-03 | ST-CNT01-003-BE-10 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-CNT01-003-BE-10 |
| StandardErrorFilter | ST-PLT01-011-BE-06 | ST-CNT01-003-BE-10 |
| StatusTransitionPolicy | ST-PLT01-005-BE-01 | ST-CNT01-003-BE-01 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-CNT01-003-BE-10, ST-CNT01-003-BE-11, ST-CNT01-003-BE-12 |
| TransactionHelper | ST-PLT01-006-BE-01 | ST-CNT01-003-BE-01 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| StageService | ST-CNT01-001-BE-03 | ST-CNT01-003-BE-01 |
| ContentNotFoundException | ST-CNT01-001-BE-07 | ST-CNT01-003-BE-01 |
| LessonRepository | ST-CNT01-002-BE-04 | ST-CNT01-003-BE-01, ST-CNT01-003-BE-03 |
| LessonVersionRepository | ST-CNT01-002-BE-05 | ST-CNT01-003-BE-02 |
| LessonTransformer | ST-CNT01-002-BE-10 | ST-CNT01-003-BE-01 |
| StoredFileLinkChecker | ST-CNT01-005-BE-05 | ST-CNT01-003-BE-01 |

## 4. Work order (test first)

Start with card ST-CNT01-003-BE-10: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CNT01-003-BE-10 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CNT01-003-BE-08 | supporting unit test | ContentVersionConflictException: (409) |
| 2 | ST-CNT01-003-BE-09 | supporting unit test | HindiMissingException: (422, names the field) |
| 3 | ST-CNT01-003-BE-06 | supporting unit test | ContentSettingsReaderPort: hindiRequiredBeforePublish |
| 4 | ST-CNT01-003-BE-07 | supporting unit test | DefaultContentSettingsReader: hindiRequiredBeforePublish |
| 5 | ST-CNT01-003-BE-05 | supporting unit test | HindiRulePolicy: assertReadyToPublish |
| 6 | ST-CNT01-003-BE-01 | TC-CNT01-003-J01, TC-CNT01-003-J02, TC-CNT01-003-J03, TC-CNT01-003-J04, TC-CNT01-003-J05, TC-CNT01-003-J06, TC-CNT01-003-J07, TC-CNT01-003-J08, TC-CNT01-003-J09, TC-CNT01-003-S05, TC-CNT01-003-S06 | LessonService: create, save |
| 7 | ST-CNT01-003-BE-02 | supporting unit test | LessonVersionStore: append, readPublished, markPublished, history, titlesFor |
| 8 | ST-CNT01-003-BE-03 | supporting unit test | LessonOrderService: moveTo, renumber |
| 9 | ST-CNT01-003-BE-04 | TC-CNT01-003-S05 | ContentVersionService: assertBase, nextNumber |
| 10 | ST-CNT01-003-BE-11 | TC-CNT01-003-S04 | CreateLessonDto: (stageId, title, text, pictureFileId) |
| 11 | ST-CNT01-003-BE-12 | TC-CNT01-003-S04 | UpdateLessonDto: (baseVersion, fields, status, position) |
| 12 | ST-CNT01-003-BE-10 | TC-CNT01-003-P01, TC-CNT01-003-P02, TC-CNT01-003-P03, TC-CNT01-003-P04, TC-CNT01-003-P05, TC-CNT01-003-P06, TC-CNT01-003-P07, TC-CNT01-003-P08, TC-CNT01-003-P09, TC-CNT01-003-S01, TC-CNT01-003-S04, TC-CNT01-003-S07, TC-CNT01-003-C06, TC-CNT01-003-C08 | LessonWriteController: create, save |

## 5. The sub-tasks

### ST-CNT01-003-BE-01 LessonService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/content/src/services/lesson.service.ts` (new). Test file: `backend/libs/content/src/services/lesson.service.spec.ts`. |
| Classes and methods | LessonService: create, save |
| What to do | **Call TransactionHelper.run** (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01) for control A04; do not rebuild it.<br>**Call AuditWriter.record** (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01) for control A09; do not rebuild it.<br>`create`:<br>1. Check the stage belongs to the tenant (StageService.find, ContentNotFoundException otherwise).<br>2. StoredFileLinkChecker.assertOwnedAccepted for the picture (slice 5).<br>3. In TransactionHelper.run: LessonRepository.insert (status draft), LessonVersionStore.append (version 1), AuditWriter.record.<br>`save`:<br>1. Read the lesson with LessonRepository.findForTenant (tenant filter).<br>2. ContentVersionService.assertBase refuses an older baseVersion (409).<br>3. When the new status is published, StatusTransitionPolicy and HindiRulePolicy.assertReadyToPublish.<br>4. In one TransactionHelper.run write the lesson, a new version row (LessonVersionStore.append with ContentVersionService.nextNumber) and AuditWriter.record (all or nothing, audit entry with the lesson id).<br>5. Return the lesson with the new version number through LessonTransformer.toDetail. |
| Depends on | StageService.find (ST-CNT01-001-BE-03); StoredFileLinkChecker.assertOwnedAccepted (ST-CNT01-005-BE-05); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); LessonRepository.findForTenant (ST-CNT01-002-BE-04); ContentVersionService.assertBase (ST-CNT01-003-BE-04); HindiRulePolicy.assertReadyToPublish (ST-CNT01-003-BE-05); LessonVersionStore.append (ST-CNT01-003-BE-02); ContentNotFoundException (ST-CNT01-001-BE-07); StatusTransitionPolicy (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01); LessonTransformer.toDetail (ST-CNT01-002-BE-10) |
| Test first | Cases TC-CNT01-003-J01, TC-CNT01-003-J02, TC-CNT01-003-J03, TC-CNT01-003-J04, TC-CNT01-003-J05, TC-CNT01-003-J06, TC-CNT01-003-J07, TC-CNT01-003-J08, TC-CNT01-003-J09, TC-CNT01-003-S05, TC-CNT01-003-S06. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/services/lesson.service.ts` |
| OWASP | A04, A09 · AC-SEC-CNT01-28-07; AC-SEC-CNT01-28-08 · A save that writes lesson, version and audit entry is all-or-nothing; Save, publish, unpublish and delete of a lesson write an audit entry with the lesson id |
| Rollback test | Make the second write fail and show that the first is undone (one transaction); a supporting test that carries US-CNT01-003. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT01-003-J01, TC-CNT01-003-J02, TC-CNT01-003-J03, TC-CNT01-003-J04, TC-CNT01-003-J05, TC-CNT01-003-J06, TC-CNT01-003-J07, TC-CNT01-003-J08, TC-CNT01-003-J09, TC-CNT01-003-S05, TC-CNT01-003-S06). The security test TC-CNT01-003-S05 of AC-SEC-CNT01-28-07 passes, and `@owasp A04 AC-SEC-CNT01-28-07` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CNT01-003-S06 of AC-SEC-CNT01-28-08 passes, and `@owasp A09 AC-SEC-CNT01-28-08` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-003-BE-02 LessonVersionStore

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/content/src/services/lesson-version-store.service.ts` (new). Test file: `backend/libs/content/src/services/lesson-version-store.service.spec.ts`. |
| Classes and methods | LessonVersionStore: append, readPublished, markPublished, history, titlesFor |
| What to do | `append`: Insert a version with the number from ContentVersionService.nextNumber, both languages, picture file id and who saved it; no earlier row is changed.<br>`readPublished`: Read the version marked published for the lesson of the tenant with both languages and the picture; draft and unpublished versions are never returned.<br>`markPublished`: Set the published version of the lesson to the given number; the earlier published version stays in the history.<br>`history`: Return version number, saved at, saved by and status for every version, newest first.<br>`titlesFor`: Take the tenant, the lesson ids and the language; return a map lesson id to the title of the published version in that language (used by EPIC-CUS-06). |
| Depends on | LessonVersionRepository.find (ST-CNT01-002-BE-05); ContentVersionService.nextNumber (ST-CNT01-003-BE-04) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CNT01-003. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/services/lesson-version-store.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-003-BE-03 LessonOrderService

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/content/src/services/lesson-order.service.ts` (new). Test file: `backend/libs/content/src/services/lesson-order.service.spec.ts`. |
| Classes and methods | LessonOrderService: moveTo, renumber |
| What to do | `moveTo`:<br>1. Read the lessons of the stage; swap the lesson with the neighbour at the asked position (the position rule is TBD-CNT01-01).<br>2. Call renumber so that positions stay 1, 2, 3 without gaps.<br>`renumber`: Write positions 1 to n in the current order with LessonRepository.update, inside the transaction of the caller. |
| Depends on | LessonRepository.update (ST-CNT01-002-BE-04) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CNT01-003. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/services/lesson-order.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-003-BE-04 ContentVersionService

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/services/content-version.service.ts` (new). Test file: `backend/libs/content/src/services/content-version.service.spec.ts`. |
| Classes and methods | ContentVersionService: assertBase, nextNumber |
| What to do | `assertBase`: Compare the stored current version with the base version of the request; when the stored one is newer throw ContentVersionConflictException (HTTP 409).<br>`nextNumber`: Return the stored current version plus one; a version row is never updated or removed (AC-SEC-CNT01-28-07). |
| Depends on | ContentVersionConflictException (ST-CNT01-003-BE-08) |
| Test first | Cases TC-CNT01-003-S05. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/services/content-version.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT01-003-S05). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-003-BE-05 HindiRulePolicy

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/content/src/policies/hindi-rule.policy.ts` (new). Test file: `backend/libs/content/src/policies/hindi-rule.policy.spec.ts`. |
| Classes and methods | HindiRulePolicy: assertReadyToPublish |
| What to do | `assertReadyToPublish`:<br>1. Ask ContentSettingsReaderPort.hindiRequiredBeforePublish for the tenant; when false, return.<br>2. When true, check every required Hindi field of the item (lessons: title and text); the first missing one throws HindiMissingException that names the field (HTTP 422).<br>3. The default setting stand-in is DefaultContentSettingsReader (TBD-CNT02-01). |
| Depends on | ContentSettingsReaderPort.hindiRequiredBeforePublish (ST-CNT01-003-BE-06); HindiMissingException (ST-CNT01-003-BE-09); DefaultContentSettingsReader (ST-CNT01-003-BE-07) |
| Test first | Unit test: each rule at its limit, one below and one above. No case id of its own: it carries US-CNT01-003. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/policies/hindi-rule.policy.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-003-BE-06 ContentSettingsReaderPort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/ports/content-settings-reader.port.ts` (new). Test file: `backend/libs/content/src/ports/content-settings-reader.port.spec.ts`. |
| Classes and methods | ContentSettingsReaderPort: hindiRequiredBeforePublish |
| What to do | Contract of hindiRequiredBeforePublish: input, answer and refusals as in the register of LLD section 3 (Implemented by the tenant settings epic once it holds the setting (TBD-CNT02-01); the rule classes read it, nothing else does.). |
| Depends on | none (can start at once) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-CNT01-003. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/ports/content-settings-reader.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-003-BE-07 DefaultContentSettingsReader

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/ports/content-settings-reader.fakes.ts` (new). Test file: `backend/libs/content/src/ports/content-settings-reader.fakes.spec.ts`. |
| Classes and methods | DefaultContentSettingsReader: hindiRequiredBeforePublish |
| What to do | `hindiRequiredBeforePublish`: Behave as the real class will, from the values given to seed(); keep everything in memory. |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-CNT01-003. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/ports/content-settings-reader.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-003-BE-08 ContentVersionConflictException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/errors/content-version-conflict.exception.ts` (new). Test file: `backend/libs/content/src/errors/content-version-conflict.exception.spec.ts`. |
| Classes and methods | ContentVersionConflictException: (409) |
| What to do | 1. LLD says: (409)<br>2. Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CNT01-003. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/errors/content-version-conflict.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-003-BE-09 HindiMissingException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/errors/hindi-missing.exception.ts` (new). Test file: `backend/libs/content/src/errors/hindi-missing.exception.spec.ts`. |
| Classes and methods | HindiMissingException: (422, names the field) |
| What to do | 1. LLD says: (422, names the field)<br>2. Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CNT01-003. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/errors/hindi-missing.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-003-BE-10 LessonWriteController

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/controllers/content/lesson-write.controller.ts` (new). Test file: `backend/apps/admin-api/src/controllers/content/lesson-write.controller.spec.ts`. |
| Classes and methods | LessonWriteController: create, save |
| What to do | **Call RouteGuard.canActivate with RequirePermission.forRoute** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01) for control A01; do not rebuild it.<br>**Call StrictValidationPipe.transform** (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) for control A03; do not rebuild it.<br>**Call StandardErrorFilter.catch** (LLD-EPIC-PLT-01, ST-PLT01-011-BE-06) for control A05; do not rebuild it.<br>`create`:<br>1. Role check (role check; picture upload is refused for the same role in slice 5).<br>2. StrictValidationPipe refuses a title over 60, a text under 20 or over 5000, a wrong type (field named in the answer).<br>3. Idempotency-Key required.<br>4. Any failure goes to StandardErrorFilter (no stack, path or library name).<br>`save`:<br>1. Role check (role check; picture upload is refused for the same role in slice 5).<br>2. StrictValidationPipe refuses a title over 60, a text under 20 or over 5000, a wrong type (field named in the answer).<br>3. Idempotency-Key required.<br>4. Any failure goes to StandardErrorFilter (no stack, path or library name).<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); StrictValidationPipe.transform (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01); IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); StandardErrorFilter.catch (LLD-EPIC-PLT-01, ST-PLT01-011-BE-06); CreateLessonDto (ST-CNT01-003-BE-11); UpdateLessonDto (ST-CNT01-003-BE-12) |
| Test first | Cases TC-CNT01-003-C06, TC-CNT01-003-C08, TC-CNT01-003-P01, TC-CNT01-003-P02, TC-CNT01-003-P03, TC-CNT01-003-P04, TC-CNT01-003-P05, TC-CNT01-003-P06, TC-CNT01-003-P07, TC-CNT01-003-P08, TC-CNT01-003-P09, TC-CNT01-003-S01, TC-CNT01-003-S04, TC-CNT01-003-S07. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/apps/admin-api/src/controllers/content/lesson-write.controller.ts` |
| OWASP | A01, A03, A05 · AC-SEC-CNT01-28-01; AC-SEC-CNT01-28-02; AC-SEC-CNT01-28-03; AC-SEC-CNT01-28-04; AC-SEC-CNT01-28-09 · A caller without the content role cannot open, save a lesson or ask for a picture upload; A field that is too long, of the wrong type or out of range is refused naming the field; After a failure the editor gets the standard body without stack, path or library names; Also proved here, built in another card: AC-SEC-CNT01-28-02 A lesson or stored picture of another tenant is never returned or changed (built in ST-CNT01-002-BE-04, Reuse BaseModel.forTenant (LLD-EPIC-PLT-01)); AC-SEC-CNT01-28-03 Title and text with script or markup are shown as text and do not run (built in ST-CNT01-002-BE-10, Reuse ResponseMapper.map, OutputEncoder.render (LLD-EPIC-PLT-01)) |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT01-003-C06, TC-CNT01-003-C08, TC-CNT01-003-P01, TC-CNT01-003-P02, TC-CNT01-003-P03, TC-CNT01-003-P04, TC-CNT01-003-P05, TC-CNT01-003-P06, TC-CNT01-003-P07, TC-CNT01-003-P08, TC-CNT01-003-P09, TC-CNT01-003-S01, TC-CNT01-003-S04, TC-CNT01-003-S07). The security test TC-CNT01-003-S01 of AC-SEC-CNT01-28-01 passes, and `@owasp A01 AC-SEC-CNT01-28-01` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CNT01-003-S04 of AC-SEC-CNT01-28-04 passes, and `@owasp A03 AC-SEC-CNT01-28-04` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CNT01-003-S07 of AC-SEC-CNT01-28-09 passes, and `@owasp A05 AC-SEC-CNT01-28-09` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-003-BE-11 CreateLessonDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/dtos/content/create-lesson.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/content/create-lesson.dto.spec.ts`. |
| Classes and methods | CreateLessonDto: (stageId, title, text, pictureFileId) |
| What to do | 1. LLD says: (stageId, title, text, pictureFileId)<br>2. The fields of API-CNT-06 (name, type, required, rule):<br>3. field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for each action; a repeat returns the first result with no second effect<br>4. field stageId : string : required yes : A stage of the tenant's list<br>5. field title : {en: string 1 to 60, hi: string 0 to 60} : required yes : English required; the HF page has a Hindi title field, the epic one title (see notes)<br>6. field text : {en: string 20 to 5000, hi: string 0 to 5000} : required yes : English required; limits from the HF page (20) and open point P-9 (5,000)<br>7. field pictureFileId : string : required no : A finished upload (API-FIL-02)<br>8. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Cases TC-CNT01-003-S04. Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/apps/admin-api/src/dtos/content/create-lesson.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT01-003-S04). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT01-003-BE-12 UpdateLessonDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/dtos/content/update-lesson.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/content/update-lesson.dto.spec.ts`. |
| Classes and methods | UpdateLessonDto: (baseVersion, fields, status, position) |
| What to do | 1. LLD says: (baseVersion, fields, status, position)<br>2. The fields of API-CNT-06 (name, type, required, rule):<br>3. field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for each action; a repeat returns the first result with no second effect<br>4. field stageId : string : required yes : A stage of the tenant's list<br>5. field title : {en: string 1 to 60, hi: string 0 to 60} : required yes : English required; the HF page has a Hindi title field, the epic one title (see notes)<br>6. field text : {en: string 20 to 5000, hi: string 0 to 5000} : required yes : English required; limits from the HF page (20) and open point P-9 (5,000)<br>7. field pictureFileId : string : required no : A finished upload (API-FIL-02)<br>8. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Cases TC-CNT01-003-S04. Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/apps/admin-api/src/dtos/content/update-lesson.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT01-003-S04). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CNT01-003-BE-01 | AC-US-CNT01-003-01, AC-US-CNT01-003-02, {blue}AC-US-CNT01-003-03, AC-US-CNT01-003-04, AC-US-CNT01-003-05, AC-US-CNT01-003-06, AC-US-CNT01-003-07, AC-US-CNT01-003-08, AC-US-CNT01-003-09, AC-US-CNT01-003-14, AC-US-CNT01-003-15 | TC-CNT01-003-J01, TC-CNT01-003-J02, TC-CNT01-003-J03, TC-CNT01-003-J04, TC-CNT01-003-J05, TC-CNT01-003-J06, TC-CNT01-003-J07, TC-CNT01-003-J08, TC-CNT01-003-J09, TC-CNT01-003-S05, TC-CNT01-003-S06 | `backend/libs/content/src/services/lesson.service.ts` | section 6, slice 3 |
| ST-CNT01-003-BE-02 | - | - | `backend/libs/content/src/services/lesson-version-store.service.ts` | section 6, slice 3 |
| ST-CNT01-003-BE-03 | - | - | `backend/libs/content/src/services/lesson-order.service.ts` | section 6, slice 3 |
| ST-CNT01-003-BE-04 | AC-US-CNT01-003-14 | TC-CNT01-003-S05 | `backend/libs/content/src/services/content-version.service.ts` | section 6, slice 3 |
| ST-CNT01-003-BE-05 | - | - | `backend/libs/content/src/policies/hindi-rule.policy.ts` | section 6, slice 3 |
| ST-CNT01-003-BE-06 | - | - | `backend/libs/content/src/ports/content-settings-reader.port.ts` | section 6, slice 3 |
| ST-CNT01-003-BE-07 | - | - | `backend/libs/content/src/ports/content-settings-reader.fakes.ts` | section 6, slice 3 |
| ST-CNT01-003-BE-08 | - | - | `backend/libs/content/src/errors/content-version-conflict.exception.ts` | section 6, slice 3 |
| ST-CNT01-003-BE-09 | - | - | `backend/libs/content/src/errors/hindi-missing.exception.ts` | section 6, slice 3 |
| ST-CNT01-003-BE-10 | AC-US-CNT01-003-01, AC-US-CNT01-003-02, {blue}AC-US-CNT01-003-03, AC-US-CNT01-003-04, AC-US-CNT01-003-05, AC-US-CNT01-003-06, AC-US-CNT01-003-07, AC-US-CNT01-003-08, AC-US-CNT01-003-09, AC-US-CNT01-003-10, AC-US-CNT01-003-13, AC-US-CNT01-003-16 | TC-CNT01-003-P01, TC-CNT01-003-P02, TC-CNT01-003-P03, TC-CNT01-003-P04, TC-CNT01-003-P05, TC-CNT01-003-P06, TC-CNT01-003-P07, TC-CNT01-003-P08, TC-CNT01-003-P09, TC-CNT01-003-S01, TC-CNT01-003-S04, TC-CNT01-003-S07, TC-CNT01-003-C06, TC-CNT01-003-C08 | `backend/apps/admin-api/src/controllers/content/lesson-write.controller.ts` | section 6, slice 3 |
| ST-CNT01-003-BE-11 | AC-US-CNT01-003-13 | TC-CNT01-003-S04 | `backend/apps/admin-api/src/dtos/content/create-lesson.dto.ts` | section 6, slice 3 |
| ST-CNT01-003-BE-12 | AC-US-CNT01-003-13 | TC-CNT01-003-S04 | `backend/apps/admin-api/src/dtos/content/update-lesson.dto.ts` | section 6, slice 3 |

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
| P-7 | Ports defined in libs/learning, libs/assessment and libs/reports are said to be implemented 'by the content library'; rule B3 forbids content importing those libraries | {blue}Content gives read services (StageReader.listForTenant, LessonVersionStore.titlesFor, PublishedContentCounter.missingByLanguage); the adapter that implements each port sits in the library that defines it{/blue} | open |
| TBD-CNT01-01 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CNT-01-lessons-content-v0.1.md, the story and the pseudo-code. |
