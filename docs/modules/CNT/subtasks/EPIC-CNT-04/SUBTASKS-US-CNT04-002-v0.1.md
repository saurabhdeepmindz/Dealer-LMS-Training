# Sub-tasks · US-CNT04-002 Platform registers an uploaded video and links it to an answer (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CNT04-002** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CNT04-002 Platform registers an uploaded video and links it to an answer (phase 1) |
| Epic | EPIC-CNT-04 (Answer videos) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-CNT-04-answer-videos-v0.1.md, slice 2; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 9 |
| Acceptance criteria | 9 (5 security) |
| Contracts | API-CNT-26 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CNT04-002-01 | AC-CNT04-48-05 | Given a finished upload (API-FIL-02 (US-CNT01-005)), when the video is registered (API-CNT-26), then it needs a title, a category, a language that the tenant offers and, for the category Frequently asked questions, a linked approved answer of the same tenant; it is saved as Draft with the length that the platform read from the file. | TC-CNT04-002-J01 | TC-CNT04-002-P01 | ST-CNT04-002-BE-01, ST-CNT04-002-BE-08 |
| AC-US-CNT04-002-02 | AC-CNT04-48-06 | Given the language field, when the tenant offers English and Hindi, then a video can have one language each, and the platform keeps at most one video for each answer and language. | TC-CNT04-002-J02 | TC-CNT04-002-P02 | ST-CNT04-002-BE-01, ST-CNT04-002-BE-08 |
| {blue}AC-US-CNT04-002-03{/blue} | AC-CNT04-48-07 | {blue}Given a video length outside 36 to 60 seconds (C-D9), when it is registered, then the API refuses it or warns; the limit is to be confirmed (P-1).{/blue} | TC-CNT04-002-J03 | TC-CNT04-002-P03 | ST-CNT04-002-BE-01, ST-CNT04-002-BE-08 |
| AC-US-CNT04-002-04 | AC-CNT04-X-02 | Given the platform holds videos in the categories frequently asked questions, awareness, education and assessment, when a lesson or the quiz uses a video, then it uses a link to the same stored video and not a copy; one video can be used in more than one place. | TC-CNT04-002-J04 | TC-CNT04-002-P04 | ST-CNT04-002-BE-01, ST-CNT04-002-BE-08 |
| AC-US-CNT04-002-05 | AC-SEC-CNT04-48-01 | Given a user of tenant A, when they list, preview or change a video of tenant B by ID, then nothing is returned or changed. | TC-CNT04-002-S01 (security) | - |  |
| AC-US-CNT04-002-06 | AC-SEC-CNT04-48-02 | Given a role that is not Content Owner (and not Platform Administrator for support), when it calls API-CNT-26 to API-CNT-29, then the call is refused and logged even if the button is hidden. | TC-CNT04-002-S02 (security) | - | ST-CNT04-002-BE-08 |
| AC-US-CNT04-002-07 | AC-SEC-CNT04-48-05 | Given a title or search text with markup or script, when it is saved and shown in the table, then it is shown as plain text. | TC-CNT04-002-S03 (security) | - | ST-CNT04-002-BE-09 |
| AC-US-CNT04-002-08 | AC-SEC-CNT04-48-09 | Given a registration where the file record is saved but the video record fails, when the call fails, then the earlier write is undone. | TC-CNT04-002-S04 (security) | - | ST-CNT04-002-BE-01 |
| AC-US-CNT04-002-09 | AC-SEC-CNT04-48-11 | Given an upload, publish, retire or shown-first change, when it is done, then the audit log records who, what, when and the old and new state. | TC-CNT04-002-S05 (security) | - | ST-CNT04-002-BE-01 |

| Contract | Contract check | Card |
|---|---|---|
| API-CNT-26 | TC-CNT04-002-C26 | ST-CNT04-002-BE-08 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AuditWriter | ST-PLT01-012-BE-01 | ST-CNT04-002-BE-01 |
| IdempotencyInterceptor | ST-PLT01-005-BE-03 | ST-CNT04-002-BE-08 |
| OutboxWriter | ST-PLT01-006-BE-02 | ST-CNT04-002-BE-01 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-CNT04-002-BE-08 |
| SafeCommand | ST-PLT01-002-BE-06 | ST-CNT04-002-BE-04 |
| StatusTransitionPolicy | ST-PLT01-005-BE-01 | ST-CNT04-002-BE-01 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-CNT04-002-BE-08, ST-CNT04-002-BE-09 |
| TransactionHelper | ST-PLT01-006-BE-01 | ST-CNT04-002-BE-01 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| AnswerVideoRepository | ST-CNT04-001-BE-02 | ST-CNT04-002-BE-01, ST-CNT04-002-BE-06 |
| AnswerVideoTransitions | ST-CNT04-001-BE-05 | ST-CNT04-002-BE-01 |
| ShownFirstService | ST-CNT04-004-BE-03 | ST-CNT04-002-BE-01 |
| VideoPreparationService | ST-CNT04-006-BE-01 | ST-CNT04-002-BE-02 |

## 4. Work order (test first)

Start with card ST-CNT04-002-BE-08: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CNT04-002-BE-08 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CNT04-002-BE-07 | supporting unit test | VideoAlreadyLinkedException: (409) |
| 2 | ST-CNT04-002-BE-02 | supporting unit test | VideoProbePort: probe |
| 3 | ST-CNT04-002-BE-03 | supporting unit test | InMemoryVideoProbe: probe, seed |
| 4 | ST-CNT04-002-BE-05 | supporting unit test | VideoLengthPolicy: assertWithin |
| 5 | ST-CNT04-002-BE-06 | supporting unit test | VideoLinkPolicy: assertOneFor, assertAnswerApproved |
| 6 | ST-CNT04-002-BE-01 | TC-CNT04-002-J01, TC-CNT04-002-J02, TC-CNT04-002-J03, TC-CNT04-002-J04, TC-CNT04-002-S04, TC-CNT04-002-S05 | AnswerVideoService: register, save, remove |
| 7 | ST-CNT04-002-BE-04 | supporting unit test | FfprobeAdapter: probe |
| 8 | ST-CNT04-002-BE-09 | TC-CNT04-002-S03 | RegisterVideoDto: (fileId, approvedAnswerId, language, title, category) |
| 9 | ST-CNT04-002-BE-08 | TC-CNT04-002-P01, TC-CNT04-002-P02, TC-CNT04-002-P03, TC-CNT04-002-P04, TC-CNT04-002-S02, TC-CNT04-002-C26 | AnswerVideoWriteController: register |

## 5. The sub-tasks

### ST-CNT04-002-BE-01 AnswerVideoService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/content/src/services/answer-video.service.ts` (new). Test file: `backend/libs/content/src/services/answer-video.service.spec.ts`. |
| Classes and methods | AnswerVideoService: register, save, remove |
| What to do | **Call TransactionHelper.run** (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01) for control A04; do not rebuild it.<br>**Call AuditWriter.record** (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01) for control A09; do not rebuild it.<br>`register`:<br>1. StoredFileLinkChecker.assertOwnedAccepted for the file (purpose answer video; tenant filter).<br>2. VideoProbePort.probe reads the length and format; VideoLengthPolicy.assertWithin.<br>3. VideoLinkPolicy.assertAnswerApproved (ApprovedAnswerReader.find, CNT-03) and assertOneFor the answer and language.<br>4. In one TransactionHelper.run: AnswerVideoRepository.insert (Draft), OutboxWriter.add message video.prepare, AuditWriter.record (all or nothing).<br>5. Return the Draft video; the small version is made later (slice 6).<br>`save`:<br>1. Read the video of the tenant.<br>2. StatusTransitionPolicy.assertAllowed with AnswerVideoTransitions.table.<br>3. For published: PublishPolicy.assertMayPublish, VideoLinkPolicy.assertAnswerApproved and preparation done or file playable.<br>4. One transaction: update and AuditWriter.record with AnswerChangeSummary.between.<br>`remove`: Set Removed, ShownFirstService.dropVideo, keep the file and the audit entries, one transaction. |
| Depends on | StoredFileLinkChecker.assertOwnedAccepted (owner epic or framework; use the stand-in port until it exists); VideoProbePort.probe (ST-CNT04-002-BE-02); VideoLengthPolicy.assertWithin (ST-CNT04-002-BE-05); VideoLinkPolicy.assertAnswerApproved (ST-CNT04-002-BE-06); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); OutboxWriter.add (LLD-EPIC-PLT-01, ST-PLT01-006-BE-02); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); AnswerVideoRepository.insert (ST-CNT04-001-BE-02); StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01); AnswerVideoTransitions.table (ST-CNT04-001-BE-05); ShownFirstService.dropVideo (ST-CNT04-004-BE-03) |
| Test first | Cases TC-CNT04-002-J01, TC-CNT04-002-J02, TC-CNT04-002-J03, TC-CNT04-002-J04, TC-CNT04-002-S04, TC-CNT04-002-S05. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/libs/content/src/services/answer-video.service.ts` |
| OWASP | A04, A09 · AC-SEC-CNT04-48-09; AC-SEC-CNT04-48-11 · When the file record is saved but the video record fails, the earlier write is undone; Upload, publish, retire and shown-first changes are audited with who, what, when and the old and new state |
| Rollback test | Make the second write fail and show that the first is undone (one transaction); a supporting test that carries US-CNT04-002. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT04-002-J01, TC-CNT04-002-J02, TC-CNT04-002-J03, TC-CNT04-002-J04, TC-CNT04-002-S04, TC-CNT04-002-S05). The security test TC-CNT04-002-S04 of AC-SEC-CNT04-48-09 passes, and `@owasp A04 AC-SEC-CNT04-48-09` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CNT04-002-S05 of AC-SEC-CNT04-48-11 passes, and `@owasp A09 AC-SEC-CNT04-48-11` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT04-002-BE-02 VideoProbePort

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/content/src/ports/video-probe.port.ts` (new). Test file: `backend/libs/content/src/ports/video-probe.port.spec.ts`. |
| Classes and methods | VideoProbePort: probe |
| What to do | Contract of probe: input, answer and refusals as in the register of LLD section 3 (Implemented by FfprobeAdapter (platform request, point P-3); only AnswerVideoService.register and VideoPreparationService call it.). |
| Depends on | FfprobeAdapter (ST-CNT04-002-BE-04); AnswerVideoService.register (ST-CNT04-002-BE-01); VideoPreparationService (ST-CNT04-006-BE-01) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-CNT04-002. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/libs/content/src/ports/video-probe.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT04-002-BE-03 InMemoryVideoProbe

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/ports/video-probe.fakes.ts` (new). Test file: `backend/libs/content/src/ports/video-probe.fakes.spec.ts`. |
| Classes and methods | InMemoryVideoProbe: probe, seed |
| What to do | `probe`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`seed`: Fill the stand-in with the values a test wants (tenant, dealer, look ...). |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-CNT04-002. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/libs/content/src/ports/video-probe.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT04-002-BE-04 FfprobeAdapter

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/infrastructure/src/adapters/ffprobe.adapter.ts` (new). Test file: `backend/libs/infrastructure/src/adapters/ffprobe.adapter.spec.ts`. |
| Classes and methods | FfprobeAdapter: probe |
| What to do | `probe`: Point P-3. Run the probe tool through SafeCommand.run with a fixed argument list and a time limit; read the length and format from the output; never build the command from a file name. |
| Depends on | SafeCommand.run (LLD-EPIC-PLT-01, ST-PLT01-002-BE-06) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CNT04-002. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/libs/infrastructure/src/adapters/ffprobe.adapter.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT04-002-BE-05 VideoLengthPolicy

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/policies/video-length.policy.ts` (new). Test file: `backend/libs/content/src/policies/video-length.policy.spec.ts`. |
| Classes and methods | VideoLengthPolicy: assertWithin |
| What to do | `assertWithin`: Refuse a video longer than the limit or with no readable length (limit value suggested). |
| Depends on | none (can start at once) |
| Test first | Unit test: each rule at its limit, one below and one above. No case id of its own: it carries US-CNT04-002. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/libs/content/src/policies/video-length.policy.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT04-002-BE-06 VideoLinkPolicy

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/policies/video-link.policy.ts` (new). Test file: `backend/libs/content/src/policies/video-link.policy.spec.ts`. |
| Classes and methods | VideoLinkPolicy: assertOneFor, assertAnswerApproved |
| What to do | `assertOneFor`: AnswerVideoRepository.existsFor with tenant, answer and language while not removed; if one exists throw VideoAlreadyLinkedException (409).<br>`assertAnswerApproved`: ApprovedAnswerReader.find (CNT-03); refuse when the answer is missing, of another tenant, or not approved. |
| Depends on | AnswerVideoRepository.existsFor (ST-CNT04-001-BE-02); VideoAlreadyLinkedException (ST-CNT04-002-BE-07) |
| Test first | Unit test: each rule at its limit, one below and one above. No case id of its own: it carries US-CNT04-002. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/libs/content/src/policies/video-link.policy.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT04-002-BE-07 VideoAlreadyLinkedException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/errors/video-already-linked.exception.ts` (new). Test file: `backend/libs/content/src/errors/video-already-linked.exception.spec.ts`. |
| Classes and methods | VideoAlreadyLinkedException: (409) |
| What to do | 1. LLD says: (409)<br>2. Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CNT04-002. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/libs/content/src/errors/video-already-linked.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT04-002-BE-08 AnswerVideoWriteController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/admin-api/src/controllers/content/answer-video-write.controller.ts` (new). Test file: `backend/apps/admin-api/src/controllers/content/answer-video-write.controller.spec.ts`. |
| Classes and methods | AnswerVideoWriteController: register |
| What to do | **Call RouteGuard.canActivate with RequirePermission.forRoute** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01) for control A01; do not rebuild it.<br>`register`:<br>1. Role check (role check; Platform Administrator allowed for support).<br>2. StrictValidationPipe on the DTO.<br>3. Idempotency-Key required.<br>4. AnswerVideoService.register.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); StrictValidationPipe.transform (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01); IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); AnswerVideoService.register (ST-CNT04-002-BE-01); RegisterVideoDto (ST-CNT04-002-BE-09) |
| Test first | Cases TC-CNT04-002-C26, TC-CNT04-002-P01, TC-CNT04-002-P02, TC-CNT04-002-P03, TC-CNT04-002-P04, TC-CNT04-002-S02. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/apps/admin-api/src/controllers/content/answer-video-write.controller.ts` |
| OWASP | A01, A03 · AC-SEC-CNT04-48-01; AC-SEC-CNT04-48-02; AC-SEC-CNT04-48-05 · A role that is not Content Owner (nor Platform Administrator for support) is refused on API-CNT-26 to 29 and logged; Also proved here, built in another card: AC-SEC-CNT04-48-01 A user of tenant A cannot list, preview or change a video of tenant B by id (built in ST-CNT04-001-BE-02, Reuse BaseModel.forTenant, TenancyProbe.crossTenantRead (LLD-EPIC-PLT-01)); AC-SEC-CNT04-48-05 A title or search text with markup or script is shown as plain text (built in ST-CNT04-001-BE-08, Reuse ResponseMapper.map, OutputEncoder.render (LLD-EPIC-PLT-01)) |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT04-002-C26, TC-CNT04-002-P01, TC-CNT04-002-P02, TC-CNT04-002-P03, TC-CNT04-002-P04, TC-CNT04-002-S02). The security test TC-CNT04-002-S02 of AC-SEC-CNT04-48-02 passes, and `@owasp A01 AC-SEC-CNT04-48-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT04-002-BE-09 RegisterVideoDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/dtos/content/register-video.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/content/register-video.dto.spec.ts`. |
| Classes and methods | RegisterVideoDto: (fileId, approvedAnswerId, language, title, category) |
| What to do | 1. LLD says: (fileId, approvedAnswerId, language, title, category)<br>2. The fields of API-CNT-26 (name, type, required, rule):<br>3. field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for each action; a repeat returns the first result with no second effect<br>4. field fileId : string : required yes : A finished upload of purpose answerVideo (API-FIL-02, owner US-CNT01-005)<br>5. field title : string 2 to 120 : required yes : Plain text<br>6. field category : faq / awareness / education / assessment : required yes : One of the four<br>7. field language : en / hi : required yes : A language the tenant offers<br>8. field answerId : string : required when category is faq : An approved answer of the same tenant (EPIC-CNT-03); one video for each answer and language<br>9. field lessonId : string : required no : A lesson that uses the same stored video (a link, not a copy)<br>10. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Cases TC-CNT04-002-S03. Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/apps/admin-api/src/dtos/content/register-video.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT04-002-S03). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CNT04-002-BE-01 | AC-US-CNT04-002-01, AC-US-CNT04-002-02, {blue}AC-US-CNT04-002-03, AC-US-CNT04-002-04, AC-US-CNT04-002-08, AC-US-CNT04-002-09 | TC-CNT04-002-J01, TC-CNT04-002-J02, TC-CNT04-002-J03, TC-CNT04-002-J04, TC-CNT04-002-S04, TC-CNT04-002-S05 | `backend/libs/content/src/services/answer-video.service.ts` | section 6, slice 2 |
| ST-CNT04-002-BE-02 | - | - | `backend/libs/content/src/ports/video-probe.port.ts` | section 6, slice 2 |
| ST-CNT04-002-BE-03 | - | - | `backend/libs/content/src/ports/video-probe.fakes.ts` | section 6, slice 2 |
| ST-CNT04-002-BE-04 | - | - | `backend/libs/infrastructure/src/adapters/ffprobe.adapter.ts` | section 6, slice 2 |
| ST-CNT04-002-BE-05 | - | - | `backend/libs/content/src/policies/video-length.policy.ts` | section 6, slice 2 |
| ST-CNT04-002-BE-06 | - | - | `backend/libs/content/src/policies/video-link.policy.ts` | section 6, slice 2 |
| ST-CNT04-002-BE-07 | - | - | `backend/libs/content/src/errors/video-already-linked.exception.ts` | section 6, slice 2 |
| ST-CNT04-002-BE-08 | AC-US-CNT04-002-01, AC-US-CNT04-002-02, {blue}AC-US-CNT04-002-03, AC-US-CNT04-002-04, AC-US-CNT04-002-06 | TC-CNT04-002-P01, TC-CNT04-002-P02, TC-CNT04-002-P03, TC-CNT04-002-P04, TC-CNT04-002-S02, TC-CNT04-002-C26 | `backend/apps/admin-api/src/controllers/content/answer-video-write.controller.ts` | section 6, slice 2 |
| ST-CNT04-002-BE-09 | AC-US-CNT04-002-07 | TC-CNT04-002-S03 | `backend/apps/admin-api/src/dtos/content/register-video.dto.ts` | section 6, slice 2 |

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
| P-3 | No platform class reads the length of a video or makes a small version | {blue}Suggested: platform adds VideoProbePort and VideoTranscodePort with adapters over SafeCommand in libs/infrastructure; until then they are written here{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CNT-04-answer-videos-v0.1.md, the story and the pseudo-code. |
