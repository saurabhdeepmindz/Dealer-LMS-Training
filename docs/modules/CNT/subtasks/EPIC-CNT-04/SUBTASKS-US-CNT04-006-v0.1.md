# Sub-tasks · US-CNT04-006 Platform prepares each uploaded video for a weak network (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CNT04-006** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CNT04-006 Platform prepares each uploaded video for a weak network (phase 1) |
| Epic | EPIC-CNT-04 (Answer videos) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-CNT-04-answer-videos-v0.1.md, slice 6; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 5 |
| Acceptance criteria | 2 (1 security) |
| Contracts | none (internal story) |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| {blue}AC-US-CNT04-006-01{/blue} | AC-CNT04-X-10 | {blue}Given a video is uploaded, when the upload is complete, then the background step reads its length and format and makes a small rendition for weak networks; delivery is through the delivery network from cloud storage so that more videos and customers need no platform change.{/blue} | TC-CNT04-006-J01 | TC-CNT04-006-P01 | ST-CNT04-006-BE-01 |
| AC-US-CNT04-006-02 | AC-SEC-CNT04-48-04 | Given a stored video, when it is read for delivery, then its stored checksum is checked and a changed file is refused. | TC-CNT04-006-S01 (security) | - |  |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| ChecksumGuard | ST-PLT01-004-BE-05 | ST-CNT04-006-BE-01 |
| FileStore | ST-PLT01-004-BE-04 | ST-CNT04-006-BE-01 |
| SafeCommand | ST-PLT01-002-BE-06 | ST-CNT04-006-BE-04 |
| TenantContext | ST-PLT01-001-BE-09 | ST-CNT04-006-BE-05 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| AnswerVideoRepository | ST-CNT04-001-BE-02 | ST-CNT04-006-BE-01 |
| VideoProbePort | ST-CNT04-002-BE-02 | ST-CNT04-006-BE-01 |

## 4. Work order (test first)

Start with card ST-CNT04-006-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CNT04-006-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CNT04-006-BE-02 | supporting unit test | VideoTranscodePort: makeSmall |
| 2 | ST-CNT04-006-BE-03 | supporting unit test | InMemoryTranscoder: makeSmall |
| 3 | ST-CNT04-006-BE-01 | TC-CNT04-006-J01, TC-CNT04-006-P01 | VideoPreparationService: prepare, markFailed |
| 4 | ST-CNT04-006-BE-04 | supporting unit test | FfmpegTranscodeAdapter: makeSmall |
| 5 | ST-CNT04-006-BE-05 | supporting unit test | VideoPreparationHandler: handle |

## 5. The sub-tasks

### ST-CNT04-006-BE-01 VideoPreparationService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/content/src/services/video-preparation.service.ts` (new). Test file: `backend/libs/content/src/services/video-preparation.service.spec.ts`. |
| Classes and methods | VideoPreparationService: prepare, markFailed |
| What to do | `prepare`:<br>1. Read the video through FileStore.get; ChecksumGuard.verify.<br>2. VideoProbePort.probe for length and format.<br>3. VideoTranscodePort.makeSmall writes the small version to a work place.<br>4. FileStore.put stores it; ChecksumGuard.compute for both files.<br>5. AnswerVideoRepository.update sets the small file id, the checksums and preparation done. On a failure markFailed; the handler retries a limited number of times.<br>`markFailed`: Set preparation to failed with a reason; the handler retries a limited number of times.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | FileStore.get (LLD-EPIC-PLT-01, ST-PLT01-004-BE-04); ChecksumGuard.verify (LLD-EPIC-PLT-01, ST-PLT01-004-BE-05); VideoProbePort.probe (ST-CNT04-002-BE-02); VideoTranscodePort.makeSmall (ST-CNT04-006-BE-02); AnswerVideoRepository.update (ST-CNT04-001-BE-02) |
| Test first | Cases TC-CNT04-006-J01, TC-CNT04-006-P01. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/libs/content/src/services/video-preparation.service.ts` |
| OWASP | A08 · AC-SEC-CNT04-48-04 · Also proved here, built in another card: AC-SEC-CNT04-48-04 A stored video is checked against its checksum when read for delivery; a changed file is refused (built in ST-CNT04-007-BE-01, Reuse ChecksumGuard.verify, FileStore.get (LLD-EPIC-PLT-01)) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT04-006-J01, TC-CNT04-006-P01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT04-006-BE-02 VideoTranscodePort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/ports/video-transcode.port.ts` (new). Test file: `backend/libs/content/src/ports/video-transcode.port.spec.ts`. |
| Classes and methods | VideoTranscodePort: makeSmall |
| What to do | Contract of makeSmall: input, answer and refusals as in the register of LLD section 3 (Implemented by FfmpegTranscodeAdapter (platform request, point P-3); only VideoPreparationService calls it.). |
| Depends on | FfmpegTranscodeAdapter (ST-CNT04-006-BE-04); VideoPreparationService (ST-CNT04-006-BE-01) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-CNT04-006. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/libs/content/src/ports/video-transcode.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT04-006-BE-03 InMemoryTranscoder

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/ports/video-transcode.fakes.ts` (new). Test file: `backend/libs/content/src/ports/video-transcode.fakes.spec.ts`. |
| Classes and methods | InMemoryTranscoder: makeSmall |
| What to do | `makeSmall`: Behave as the real class will, from the values given to seed(); keep everything in memory. |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-CNT04-006. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/libs/content/src/ports/video-transcode.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT04-006-BE-04 FfmpegTranscodeAdapter

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/infrastructure/src/adapters/ffmpeg-transcode.adapter.ts` (new). Test file: `backend/libs/infrastructure/src/adapters/ffmpeg-transcode.adapter.spec.ts`. |
| Classes and methods | FfmpegTranscodeAdapter: makeSmall |
| What to do | `makeSmall`: Point P-3. SafeCommand.run with a fixed argument list, a time limit and a size limit for the output; the input and output are paths of the work place, never from user text. |
| Depends on | SafeCommand.run (LLD-EPIC-PLT-01, ST-PLT01-002-BE-06) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CNT04-006. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/libs/infrastructure/src/adapters/ffmpeg-transcode.adapter.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT04-006-BE-05 VideoPreparationHandler

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/background-worker/src/processors/video-preparation.handler.ts` (new). Test file: `backend/apps/background-worker/src/processors/video-preparation.handler.spec.ts`. |
| Classes and methods | VideoPreparationHandler: handle |
| What to do | `handle`: Registered with JobConsumer for message video.prepare (PLT-02); MessageDedupe.claim drops a repeat; run inside TenantContext.run(tenant of the message); call VideoPreparationService.prepare; JobStatusService marks done or failed. |
| Depends on | MessageDedupe.claim (owner epic or framework; use the stand-in port until it exists); TenantContext.run (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); VideoPreparationService.prepare (ST-CNT04-006-BE-01); JobStatusService.start (owner epic or framework; use the stand-in port until it exists) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CNT04-006. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/apps/background-worker/src/processors/video-preparation.handler.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CNT04-006-BE-01 | {blue}AC-US-CNT04-006-01 | TC-CNT04-006-J01, TC-CNT04-006-P01 | `backend/libs/content/src/services/video-preparation.service.ts` | section 6, slice 6 |
| ST-CNT04-006-BE-02 | - | - | `backend/libs/content/src/ports/video-transcode.port.ts` | section 6, slice 6 |
| ST-CNT04-006-BE-03 | - | - | `backend/libs/content/src/ports/video-transcode.fakes.ts` | section 6, slice 6 |
| ST-CNT04-006-BE-04 | - | - | `backend/libs/infrastructure/src/adapters/ffmpeg-transcode.adapter.ts` | section 6, slice 6 |
| ST-CNT04-006-BE-05 | - | - | `backend/apps/background-worker/src/processors/video-preparation.handler.ts` | section 6, slice 6 |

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
