# Sub-tasks · US-CNT04-005 Platform checks many video files before anything is saved (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CNT04-005** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CNT04-005 Platform checks many video files before anything is saved (phase 1) |
| Epic | EPIC-CNT-04 (Answer videos) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-CNT-04-answer-videos-v0.1.md, slice 5; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 5 |
| Acceptance criteria | 7 (2 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-CNT04-01 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CNT04-005-01 | AC-CNT04-48-10 | Given the Upload many files panel, when files are chosen, then every file is checked for type, size, matching answer and language before anything is saved, and the report says how many are ready, how many will be linked later and how many were refused. | TC-CNT04-005-J01 | TC-CNT04-005-P01 | ST-CNT04-005-BE-01, ST-CNT04-005-BE-04 |
| AC-US-CNT04-005-02 | AC-CNT04-48-11 | Given a file named for an answer and language (for example helmet-which-to-buy_en.mp4), when it matches an approved answer, then the report shows 'Matched to answer A-04, English' with the length; when no answer has that name, the report shows that it is loaded as an unlinked draft that the avatar cannot use until it is linked. | TC-CNT04-005-J02 | TC-CNT04-005-P02 | ST-CNT04-005-BE-01, ST-CNT04-005-BE-04 |
| {blue}AC-US-CNT04-005-03{/blue} | AC-CNT04-48-12 | {blue}Given a file with a type that is not .mp4 (for example .mov), or larger than 200 MB, when it is checked, then it is refused with the reason ('File type .mov is not accepted. Use .mp4', 'The file is larger than 200 MB') and nothing is saved for it.{/blue} | TC-CNT04-005-J03 | TC-CNT04-005-P03 | ST-CNT04-005-BE-01, ST-CNT04-005-BE-04 |
| AC-US-CNT04-005-04 | AC-CNT04-48-13 | Given the refused files in the report, when the Content Owner continues, then only the ready and the link-later files are saved as drafts; the refused files are not. | TC-CNT04-005-J04 | TC-CNT04-005-P04 | ST-CNT04-005-BE-01, ST-CNT04-005-BE-04 |
| AC-US-CNT04-005-05 | AC-CNT04-48-15 | Given an upload is cancelled or the connection fails, when the file did not arrive complete, then no video record is made for it; files that finished keep their drafts. | TC-CNT04-005-J05 | TC-CNT04-005-P05 | ST-CNT04-005-BE-01, ST-CNT04-005-BE-04 |
| AC-US-CNT04-005-06 | AC-SEC-CNT04-48-03 | Given a file whose content is not a video of the accepted type (by content, not by name), too large, with an unsafe name or damaged, when it is uploaded (API-FIL-01 (US-CNT01-005), API-FIL-02 (US-CNT01-005)), then it is refused. | TC-CNT04-005-S01 (security) | - | ST-CNT04-005-BE-01 |
| AC-US-CNT04-005-07 | AC-SEC-CNT04-48-10 | Given a request beyond the stated file size, page size or rate, when it is sent, then it is refused or limited with the standard error. | TC-CNT04-005-S02 (security) | - | ST-CNT04-005-BE-05 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| RateLimitGuard | ST-PLT01-007-BE-02 | ST-CNT04-005-BE-04 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-CNT04-005-BE-04 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-CNT04-005-BE-04 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| AnswerVideoService | ST-CNT04-002-BE-01 | ST-CNT04-005-BE-01 |

## 4. Work order (test first)

Start with card ST-CNT04-005-BE-04: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CNT04-005-BE-04 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CNT04-005-BE-01 | TC-CNT04-005-J01, TC-CNT04-005-J02, TC-CNT04-005-J03, TC-CNT04-005-J04, TC-CNT04-005-J05, TC-CNT04-005-S01 | VideoUploadCheck: check, saveAccepted |
| 2 | ST-CNT04-005-BE-02 | supporting unit test | VideoNameMatcher: match |
| 3 | ST-CNT04-005-BE-03 | supporting unit test | VideoBatchReport: add, build |
| 4 | ST-CNT04-005-BE-05 | TC-CNT04-005-S02 | VideoBatchDto: (fileIds, at most 50) |
| 5 | ST-CNT04-005-BE-04 | TC-CNT04-005-P01, TC-CNT04-005-P02, TC-CNT04-005-P03, TC-CNT04-005-P04, TC-CNT04-005-P05 | VideoBatchController: check |

## 5. The sub-tasks

### ST-CNT04-005-BE-01 VideoUploadCheck

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/content/src/services/video-upload-check.service.ts` (new). Test file: `backend/libs/content/src/services/video-upload-check.service.spec.ts`. |
| Classes and methods | VideoUploadCheck: check, saveAccepted |
| What to do | **Call FileChecker.check** (LLD-EPIC-PLT-01, ST-PLT01-004-BE-01) for control A03; do not rebuild it.<br>`check`:<br>1. For each file id StoredFileLinkChecker.assertOwnedAccepted: each file was taken through API-FIL-01 and 02, so its type was read by content, size and name were checked and a damaged or unsafe file was refused there (one bad file does not stop the others).<br>2. VideoNameMatcher.match reads the answer code and language from the name (P-7).<br>3. VideoBatchReport.build lists ready, link later and refused with the reason.<br>4. Nothing is saved.<br>`saveAccepted`: On confirmation call AnswerVideoService.register for each file in the ready list; each is its own transaction so that one failure leaves the others saved as drafts; files marked link later are saved with no answer only when the owner allows (point P-6). |
| Depends on | StoredFileLinkChecker.assertOwnedAccepted (owner epic or framework; use the stand-in port until it exists); VideoNameMatcher.match (ST-CNT04-005-BE-02); VideoBatchReport.build (ST-CNT04-005-BE-03); AnswerVideoService.register (ST-CNT04-002-BE-01) |
| Test first | Cases TC-CNT04-005-J01, TC-CNT04-005-J02, TC-CNT04-005-J03, TC-CNT04-005-J04, TC-CNT04-005-J05, TC-CNT04-005-S01. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/libs/content/src/services/video-upload-check.service.ts` |
| OWASP | A03 · AC-SEC-CNT04-48-03 · A file that is not a video by content, too large, unsafe name or damaged is refused on upload and in a bulk check |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT04-005-J01, TC-CNT04-005-J02, TC-CNT04-005-J03, TC-CNT04-005-J04, TC-CNT04-005-J05, TC-CNT04-005-S01). The security test TC-CNT04-005-S01 of AC-SEC-CNT04-48-03 passes, and `@owasp A03 AC-SEC-CNT04-48-03` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT04-005-BE-02 VideoNameMatcher

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/services/video-name-matcher.service.ts` (new). Test file: `backend/libs/content/src/services/video-name-matcher.service.spec.ts`. |
| Classes and methods | VideoNameMatcher: match |
| What to do | `match`: Parse the file name with a fixed pattern (point P-7, to confirm); never use the name as a path; no match gives link later. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CNT04-005. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/libs/content/src/services/video-name-matcher.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT04-005-BE-03 VideoBatchReport

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/services/video-batch-report.builder.ts` (new). Test file: `backend/libs/content/src/services/video-batch-report.builder.spec.ts`. |
| Classes and methods | VideoBatchReport: add, build |
| What to do | `add`: Record the file, the matched answer and language, and a status: ready, link later or refused with the reason.<br>`build`: Return the three lists ready, link later and refused; save nothing. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CNT04-005. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/libs/content/src/services/video-batch-report.builder.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT04-005-BE-04 VideoBatchController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/admin-api/src/controllers/content/video-batch.controller.ts` (new). Test file: `backend/apps/admin-api/src/controllers/content/video-batch.controller.spec.ts`. |
| Classes and methods | VideoBatchController: check |
| What to do | `check`: TBD-CNT04-01: route suggested. 1 Role check; RateLimitGuard; StrictValidationPipe (at most 50 ids, limit). 2 VideoUploadCheck.check.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); RateLimitGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-007-BE-02); StrictValidationPipe.transform (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01); VideoUploadCheck.check (ST-CNT04-005-BE-01); VideoBatchDto (ST-CNT04-005-BE-05) |
| Test first | Cases TC-CNT04-005-P01, TC-CNT04-005-P02, TC-CNT04-005-P03, TC-CNT04-005-P04, TC-CNT04-005-P05. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/apps/admin-api/src/controllers/content/video-batch.controller.ts` |
| OWASP | A04 · AC-SEC-CNT04-48-10 · Also proved here, built in another card: AC-SEC-CNT04-48-10 A request beyond the file size, page size or rate is refused or limited with the standard error (built in ST-CNT04-001-BE-04, Reuse RequestLimitsPolicy.assertWithin, RateLimitGuard.canActivate (LLD-EPIC-PLT-01)) |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT04-005-P01, TC-CNT04-005-P02, TC-CNT04-005-P03, TC-CNT04-005-P04, TC-CNT04-005-P05). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT04-005-BE-05 VideoBatchDto

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/apps/admin-api/src/dtos/content/video-batch.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/content/video-batch.dto.spec.ts`. |
| Classes and methods | VideoBatchDto: (fileIds, at most 50) |
| What to do | 1. LLD says: (fileIds, at most 50)<br>2. Per the LLD slice 5: (fileIds, at most 50) |
| Depends on | none (can start at once) |
| Test first | Cases TC-CNT04-005-S02. Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/apps/admin-api/src/dtos/content/video-batch.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT04-005-S02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CNT04-005-BE-01 | AC-US-CNT04-005-01, AC-US-CNT04-005-02, {blue}AC-US-CNT04-005-03, AC-US-CNT04-005-04, AC-US-CNT04-005-05, AC-US-CNT04-005-06 | TC-CNT04-005-J01, TC-CNT04-005-J02, TC-CNT04-005-J03, TC-CNT04-005-J04, TC-CNT04-005-J05, TC-CNT04-005-S01 | `backend/libs/content/src/services/video-upload-check.service.ts` | section 6, slice 5 |
| ST-CNT04-005-BE-02 | - | - | `backend/libs/content/src/services/video-name-matcher.service.ts` | section 6, slice 5 |
| ST-CNT04-005-BE-03 | - | - | `backend/libs/content/src/services/video-batch-report.builder.ts` | section 6, slice 5 |
| ST-CNT04-005-BE-04 | AC-US-CNT04-005-01, AC-US-CNT04-005-02, {blue}AC-US-CNT04-005-03, AC-US-CNT04-005-04, AC-US-CNT04-005-05 | TC-CNT04-005-P01, TC-CNT04-005-P02, TC-CNT04-005-P03, TC-CNT04-005-P04, TC-CNT04-005-P05 | `backend/apps/admin-api/src/controllers/content/video-batch.controller.ts` | section 6, slice 5 |
| ST-CNT04-005-BE-05 | AC-US-CNT04-005-07 | TC-CNT04-005-S02 | `backend/apps/admin-api/src/dtos/content/video-batch.dto.ts` | section 6, slice 5 |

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
| TBD-CNT04-01 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CNT-04-answer-videos-v0.1.md, the story and the pseudo-code. |
