# Sub-tasks · US-CNT04-003 Platform edits, publishes, retires and removes a video (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CNT04-003** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CNT04-003 Platform edits, publishes, retires and removes a video (phase 1) |
| Epic | EPIC-CNT-04 (Answer videos) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-CNT-04-answer-videos-v0.1.md, slice 3; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 5 |
| Acceptance criteria | 7 (5 security) |
| Contracts | API-CNT-27, API-CNT-28 |
| Items decided later (TBD) | TBD-CNT04-03 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CNT04-003-01 | AC-CNT04-48-08 | Given a video in the state Draft or In review, when the Content Owner publishes it (API-CNT-27), then it is published only if it is linked to an approved answer; otherwise the call is refused with the message 'Link before publishing'. | TC-CNT04-003-J01 | TC-CNT04-003-P01 | ST-CNT04-003-BE-02, ST-CNT04-003-BE-04 |
| AC-US-CNT04-003-02 | AC-CNT04-48-09 | Given Retire or delete on a published video (API-CNT-27, API-CNT-28), when it is done, then the video is no longer given to the chat and the answer falls back to text read aloud. | TC-CNT04-003-J02 | TC-CNT04-003-P02 | ST-CNT04-003-BE-02, ST-CNT04-003-BE-04 |
| AC-US-CNT04-003-03 | AC-SEC-CNT04-48-01 | Given a user of tenant A, when they list, preview or change a video of tenant B by ID, then nothing is returned or changed. | TC-CNT04-003-S01 (security) | - |  |
| AC-US-CNT04-003-04 | AC-SEC-CNT04-48-02 | Given a role that is not Content Owner (and not Platform Administrator for support), when it calls API-CNT-26 to API-CNT-29, then the call is refused and logged even if the button is hidden. | TC-CNT04-003-S02 (security) | - | ST-CNT04-003-BE-04 |
| AC-US-CNT04-003-05 | AC-SEC-CNT04-48-07 | Given a video state, when a change that is not allowed is asked (for example Retired to Published without review), then it is refused and the state stays. | TC-CNT04-003-S03 (security) | - |  |
| AC-US-CNT04-003-06 | AC-SEC-CNT04-48-08 | Given a publish or retire sent twice, when the second arrives, then it has no second effect. | TC-CNT04-003-S04 (security) | - | ST-CNT04-003-BE-04 |
| AC-US-CNT04-003-07 | AC-SEC-CNT04-48-11 | Given an upload, publish, retire or shown-first change, when it is done, then the audit log records who, what, when and the old and new state. | TC-CNT04-003-S05 (security) | - |  |

| Contract | Contract check | Card |
|---|---|---|
| API-CNT-27 | TC-CNT04-003-C27 | ST-CNT04-003-BE-04 |
| API-CNT-28 | TC-CNT04-003-C28 | ST-CNT04-003-BE-04 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| IdempotencyInterceptor | ST-PLT01-005-BE-03 | ST-CNT04-003-BE-04 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-CNT04-003-BE-04 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-CNT04-003-BE-05 |
| TenantContext | ST-PLT01-001-BE-09 | ST-CNT04-003-BE-02 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| AnswerVideoRepository | ST-CNT04-001-BE-02 | ST-CNT04-003-BE-02 |
| AnswerVideoService | ST-CNT04-002-BE-01 | ST-CNT04-003-BE-04 |

## 4. Work order (test first)

Start with card ST-CNT04-003-BE-04: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CNT04-003-BE-04 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CNT04-003-BE-01 | supporting unit test | AnswerVideoFlagReader: flagsFor |
| 2 | ST-CNT04-003-BE-02 | TC-CNT04-003-J01, TC-CNT04-003-J02 | AnswerVideoReader: find, publishedFor |
| 3 | ST-CNT04-003-BE-03 | supporting unit test | VideoLanguageCountSource: countMissing |
| 4 | ST-CNT04-003-BE-05 | supporting unit test | UpdateVideoDto: (title, category, state, approvedAnswerId) |
| 5 | ST-CNT04-003-BE-04 | TC-CNT04-003-P01, TC-CNT04-003-P02, TC-CNT04-003-S02, TC-CNT04-003-S04, TC-CNT04-003-C27, TC-CNT04-003-C28 | AnswerVideoStatusController: update, remove |

## 5. The sub-tasks

### ST-CNT04-003-BE-01 AnswerVideoFlagReader

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/services/answer-video-flag-reader.service.ts` (new). Test file: `backend/libs/content/src/services/answer-video-flag-reader.service.spec.ts`. |
| Classes and methods | AnswerVideoFlagReader: flagsFor |
| What to do | `flagsFor`: For the answer ids of a page, read published videos of the tenant and return a flag for English and Hindi; implements VideoFlagReaderPort of CNT-03. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CNT04-003. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/libs/content/src/services/answer-video-flag-reader.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT04-003-BE-02 AnswerVideoReader

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/content/src/services/answer-video-reader.service.ts` (new). Test file: `backend/libs/content/src/services/answer-video-reader.service.spec.ts`. |
| Classes and methods | AnswerVideoReader: find, publishedFor |
| What to do | `find`: AnswerVideoRepository.findForTenant; another tenant gives not found.<br>`publishedFor`: Return the published video of the answer and language for the tenant from TenantContext.requireTenant, with file ids and checksums; none when the answer is not approved or the video is not linked. |
| Depends on | AnswerVideoRepository.findPublished (ST-CNT04-001-BE-02); ApprovedAnswerReader.find (owner epic or framework; use the stand-in port until it exists); TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09) |
| Test first | Cases TC-CNT04-003-J01, TC-CNT04-003-J02. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/libs/content/src/services/answer-video-reader.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT04-003-J01, TC-CNT04-003-J02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT04-003-BE-03 VideoLanguageCountSource

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/services/video-language-count.service.ts` (new). Test file: `backend/libs/content/src/services/video-language-count.service.spec.ts`. |
| Classes and methods | VideoLanguageCountSource: countMissing |
| What to do | `countMissing`: Count approved answers of the tenant with no published video in English or Hindi. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CNT04-003. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/libs/content/src/services/video-language-count.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT04-003-BE-04 AnswerVideoStatusController

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/controllers/content/answer-video-status.controller.ts` (new). Test file: `backend/apps/admin-api/src/controllers/content/answer-video-status.controller.spec.ts`. |
| Classes and methods | AnswerVideoStatusController: update, remove |
| What to do | **Call IdempotencyInterceptor.intercept** (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03) for control A04; do not rebuild it.<br>`update`:<br>1. Role check (role check).<br>2. IdempotencyInterceptor (a publish or retire sent twice has no second effect).<br>3. AnswerVideoService.save or remove.<br>`remove`:<br>1. Role check (role check).<br>2. IdempotencyInterceptor (a publish or retire sent twice has no second effect).<br>3. AnswerVideoService.save or remove.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); AnswerVideoService.save (ST-CNT04-002-BE-01); UpdateVideoDto (ST-CNT04-003-BE-05) |
| Test first | Cases TC-CNT04-003-C27, TC-CNT04-003-C28, TC-CNT04-003-P01, TC-CNT04-003-P02, TC-CNT04-003-S02, TC-CNT04-003-S04. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/apps/admin-api/src/controllers/content/answer-video-status.controller.ts` |
| OWASP | A01, A04, A09 · AC-SEC-CNT04-48-01; AC-SEC-CNT04-48-02; AC-SEC-CNT04-48-07; AC-SEC-CNT04-48-08; AC-SEC-CNT04-48-11 · A publish or retire sent twice has no second effect; Also proved here, built in another card: AC-SEC-CNT04-48-01 A user of tenant A cannot list, preview or change a video of tenant B by id (built in ST-CNT04-001-BE-02, Reuse BaseModel.forTenant, TenancyProbe.crossTenantRead (LLD-EPIC-PLT-01)); AC-SEC-CNT04-48-02 A role that is not Content Owner (nor Platform Administrator for support) is refused on API-CNT-26 to 29 and logged (built in ST-CNT04-002-BE-08, Reuse RouteGuard.canActivate with RequirePermission.forRoute (LLD-EPIC-PLT-01)); AC-SEC-CNT04-48-07 A video status change that is not allowed (retired to published without review) is refused and the state stays (built in ST-CNT04-001-BE-05, Reuse StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01)); AC-SEC-CNT04-48-11 Upload, publish, retire and shown-first changes are audited with who, what, when and the old and new state (built in ST-CNT04-002-BE-01, Reuse AuditWriter.record (LLD-EPIC-PLT-01) with AnswerChangeSummary.between (LLD-EPIC-CNT-03)) |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT04-003-C27, TC-CNT04-003-C28, TC-CNT04-003-P01, TC-CNT04-003-P02, TC-CNT04-003-S02, TC-CNT04-003-S04). The security test TC-CNT04-003-S04 of AC-SEC-CNT04-48-08 passes, and `@owasp A04 AC-SEC-CNT04-48-08` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT04-003-BE-05 UpdateVideoDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/dtos/content/update-video.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/content/update-video.dto.spec.ts`. |
| Classes and methods | UpdateVideoDto: (title, category, state, approvedAnswerId) |
| What to do | 1. LLD says: (title, category, state, approvedAnswerId)<br>2. The fields of API-CNT-27 (name, type, required, rule):<br>3. field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for each action; a repeat returns the first result with no second effect<br>4. field videoId (path) : string : required yes : A video of the tenant<br>5. field baseVersion : integer : required yes : The version the page opened<br>6. field title / answerId / language : as API-CNT-26 : required no : Only what changes<br>7. field status : draft / inReview / published / retired : required no : Publish needs a linked approved answer; who reviews and who publishes is not agreed (open point P-2)<br>8. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-CNT04-003. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/apps/admin-api/src/dtos/content/update-video.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CNT04-003-BE-01 | - | - | `backend/libs/content/src/services/answer-video-flag-reader.service.ts` | section 6, slice 3 |
| ST-CNT04-003-BE-02 | AC-US-CNT04-003-01, AC-US-CNT04-003-02 | TC-CNT04-003-J01, TC-CNT04-003-J02 | `backend/libs/content/src/services/answer-video-reader.service.ts` | section 6, slice 3 |
| ST-CNT04-003-BE-03 | - | - | `backend/libs/content/src/services/video-language-count.service.ts` | section 6, slice 3 |
| ST-CNT04-003-BE-04 | AC-US-CNT04-003-01, AC-US-CNT04-003-02, AC-US-CNT04-003-04, AC-US-CNT04-003-06 | TC-CNT04-003-P01, TC-CNT04-003-P02, TC-CNT04-003-S02, TC-CNT04-003-S04, TC-CNT04-003-C27, TC-CNT04-003-C28 | `backend/apps/admin-api/src/controllers/content/answer-video-status.controller.ts` | section 6, slice 3 |
| ST-CNT04-003-BE-05 | - | - | `backend/apps/admin-api/src/dtos/content/update-video.dto.ts` | section 6, slice 3 |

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
| P-4 | Ports defined in higher libraries (AnswerVideoSourcePort, ApprovedQuestionSourcePort of EPIC-CUS-04) are said to be implemented by content | {blue}Content gives AnswerVideoReader and ShownFirstService.read; the adapters sit in libs/assistant (B3). The CUS-04 owner confirms{/blue} | open |
| TBD-CNT04-03 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CNT-04-answer-videos-v0.1.md, the story and the pseudo-code. |
