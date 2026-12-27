# Sub-tasks · US-CNT04-007 Platform gives the chat the answer text and a safe video address (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CNT04-007** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CNT04-007 Platform gives the chat the answer text and a safe video address (phase 1) |
| Epic | EPIC-CNT-04 (Answer videos) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-CNT-04-answer-videos-v0.1.md, slice 7; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 5 |
| Acceptance criteria | 10 (3 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-CNT04-02 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CNT04-007-01 | AC-CNT04-X-01 | Given a customer question that matches an approved answer, when the chat adapter asks the platform, then the platform returns the answer text, the video id and the address of the video in the customer's language if a published video exists; no video is made, converted or lip-synced while the customer waits. | TC-CNT04-007-J01 | TC-CNT04-007-P01 | ST-CNT04-007-BE-02, ST-CNT04-007-BE-03 |
| AC-US-CNT04-007-02 | AC-CNT04-X-03 | Given the chat asks for a video, when the platform answers, then the address points to the complete file, with its length and the address of a small rendition, so the chat can load the whole video before showing it (the fade in the same frame is done by the chat). | TC-CNT04-007-J02 | TC-CNT04-007-P02 | ST-CNT04-007-BE-02, ST-CNT04-007-BE-03 |
| AC-US-CNT04-007-03 | AC-CNT04-X-04 | Given the chat needs to start the video, when the platform answers, then the answer text is always included, so that the chat can show a play button when the phone or browser blocks sound (the play button is done by the chat). | TC-CNT04-007-J03 | TC-CNT04-007-P03 | ST-CNT04-007-BE-02, ST-CNT04-007-BE-03 |
| AC-US-CNT04-007-04 | AC-CNT04-X-05 | Given subtitles are always on, replay and sound are customer controls and the answer text is kept in the transcript, when the platform answers, then it gives the answer text in the customer's language and writes the answer to the answer log with the version used (the controls are done by the chat). | TC-CNT04-007-J04 | TC-CNT04-007-P04 | ST-CNT04-007-BE-02, ST-CNT04-007-BE-03 |
| AC-US-CNT04-007-05 | AC-CNT04-X-06 | Given a video ends, when the chat returns to the idle animation, then no call to the platform is needed to keep the window open; the platform only gets the next question (behaviour of the chat, out of scope here). | TC-CNT04-007-J05 | TC-CNT04-007-P05 | ST-CNT04-007-BE-02, ST-CNT04-007-BE-03 |
| AC-US-CNT04-007-06 | AC-CNT04-X-07 | Given the customer's language has no video for the answer, when the chat asks, then the platform returns the answer text in that language, no video id and the flag 'read aloud' so the avatar speaks it and shows it in the transcript. | TC-CNT04-007-J06 | TC-CNT04-007-P06 | ST-CNT04-007-BE-02, ST-CNT04-007-BE-03 |
| AC-US-CNT04-007-07 | AC-CNT04-X-08 | Given a video record exists but the file is missing or cannot be loaded, when the chat reports it or the platform cannot sign the address, then the answer is returned as text with the flag 'read aloud' and the code 'video not available', so the chat can show a short message (FR-056). | TC-CNT04-007-J07 | TC-CNT04-007-P07 | ST-CNT04-007-BE-02, ST-CNT04-007-BE-03 |
| AC-US-CNT04-007-08 | AC-SEC-CNT04-X-01 | Given the address of a video, when it is created for the chat, then it works only for that tenant's video, expires after a short time and is not valid for another file. | TC-CNT04-007-S01 (security) | - | ST-CNT04-007-BE-01 |
| AC-US-CNT04-007-09 | AC-SEC-CNT04-X-02 | Given a call from the chat to the platform adapter, when it has no valid session or signature, or it is an old or repeated call, then it is refused. | TC-CNT04-007-S02 (security) | - | ST-CNT04-007-BE-02 |
| AC-US-CNT04-007-10 | AC-SEC-CNT04-X-03 | Given an error in the permission or address check, when the request is handled, then it is refused and no address is returned. | TC-CNT04-007-S03 (security) | - | ST-CNT04-007-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| ChecksumGuard | ST-PLT01-004-BE-05 | ST-CNT04-007-BE-01 |
| FailClosedRunner | ST-PLT01-007-BE-04 | ST-CNT04-007-BE-01 |
| FileStore | ST-PLT01-004-BE-04 | ST-CNT04-007-BE-01 |
| HmacSigner | ST-PLT01-004-BE-06 | ST-CNT04-007-BE-01 |
| ReplayGuard | ST-PLT01-017-BE-02 | ST-CNT04-007-BE-02 |
| SignatureGuard | ST-PLT01-017-BE-03 | ST-CNT04-007-BE-02 |
| TenantContext | ST-PLT01-001-BE-09 | ST-CNT04-007-BE-02 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| AnswerVideoReader | ST-CNT04-003-BE-02 | ST-CNT04-007-BE-03 |
| ModelAnswerRecorder | ST-CNT04-008-BE-01 | ST-CNT04-007-BE-02 |

## 4. Work order (test first)

Start with card ST-CNT04-007-BE-02: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CNT04-007-BE-02 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CNT04-007-BE-01 | TC-CNT04-007-S01, TC-CNT04-007-S03 | VideoAddressService: addressFor, forChat |
| 2 | ST-CNT04-007-BE-03 | TC-CNT04-007-J01, TC-CNT04-007-J02, TC-CNT04-007-J03, TC-CNT04-007-J04, TC-CNT04-007-J05, TC-CNT04-007-J06, TC-CNT04-007-J07 | ChatVideoService: lookup |
| 3 | ST-CNT04-007-BE-05 | supporting unit test | ChatModelAnswerDto: (sessionRef, text, language) |
| 4 | ST-CNT04-007-BE-04 | supporting unit test | ChatVideoTransformer: toAnswer |
| 5 | ST-CNT04-007-BE-02 | TC-CNT04-007-P01, TC-CNT04-007-P02, TC-CNT04-007-P03, TC-CNT04-007-P04, TC-CNT04-007-P05, TC-CNT04-007-P06, TC-CNT04-007-P07, TC-CNT04-007-S02 | ChatVideoController: answer, modelAnswer |

## 5. The sub-tasks

### ST-CNT04-007-BE-01 VideoAddressService

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/content/src/services/video-address.service.ts` (new). Test file: `backend/libs/content/src/services/video-address.service.spec.ts`. |
| Classes and methods | VideoAddressService: addressFor, forChat |
| What to do | **Call FailClosedRunner.run** (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04) for control A04; do not rebuild it.<br>**Call ChecksumGuard.verify, FileStore.get** (LLD-EPIC-PLT-01, ST-PLT01-004-BE-05) for control A08; do not rebuild it.<br>`addressFor`: Read the stored file of the tenant, ChecksumGuard.verify (a changed file is refused), then FileAddressService.forChat.<br>`forChat`:<br>1. FailClosedRunner.run wraps the permission and address steps: any error means refused, no address (fail closed).<br>2. addressFor reads the stored file of the tenant and ChecksumGuard.verify (a changed file is refused).<br>3. FileAddressService.forChat (CNT-01) signs a short-lived address bound to the customer of the session and this one file; it is not valid for another file or tenant. |
| Depends on | FailClosedRunner.run (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04); FileStore.get (LLD-EPIC-PLT-01, ST-PLT01-004-BE-04); ChecksumGuard.verify (LLD-EPIC-PLT-01, ST-PLT01-004-BE-05); FileAddressService.forChat (owner epic or framework; use the stand-in port until it exists); HmacSigner.sign (LLD-EPIC-PLT-01, ST-PLT01-004-BE-06) |
| Test first | Cases TC-CNT04-007-S01, TC-CNT04-007-S03. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/libs/content/src/services/video-address.service.ts` |
| OWASP | A01, A04, A08 · AC-SEC-CNT04-48-04; AC-SEC-CNT04-X-01; AC-SEC-CNT04-X-03 · A video address made for the chat works only for that tenant's video, expires soon and is not valid for another file; An error in the permission or address check refuses the request and returns no address; A stored video is checked against its checksum when read for delivery; a changed file is refused |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT04-007-S01, TC-CNT04-007-S03). The security test TC-CNT04-007-S01 of AC-SEC-CNT04-X-01 passes, and `@owasp A01 AC-SEC-CNT04-X-01` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CNT04-007-S03 of AC-SEC-CNT04-X-03 passes, and `@owasp A04 AC-SEC-CNT04-X-03` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT04-007-BE-02 ChatVideoController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/customer-api/src/controllers/chat/chat-video.controller.ts` (new). Test file: `backend/apps/customer-api/src/controllers/chat/chat-video.controller.spec.ts`. |
| Classes and methods | ChatVideoController: answer, modelAnswer |
| What to do | **Call SignatureGuard.canActivate, ReplayGuard.checkAndRemember** (LLD-EPIC-PLT-01, ST-PLT01-017-BE-03) for control A08; do not rebuild it.<br>`answer`: TBD-CNT04-02: routes suggested. 1 SignatureGuard.canActivate verifies signature and time (no valid signature or session: refused); ReplayGuard.checkAndRemember refuses an old or repeated call. 2 Tenant, language and customer come from the verified session, never from the body. 3 ChatVideoService.lookup.<br>`modelAnswer`: SignatureGuard and ReplayGuard refuse a call without a valid signature or session; tenant from the verified session; call ModelAnswerRecorder.record.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | SignatureGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-017-BE-03); ReplayGuard.checkAndRemember (LLD-EPIC-PLT-01, ST-PLT01-017-BE-02); TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); ChatVideoService.lookup (ST-CNT04-007-BE-03); ModelAnswerRecorder.record (ST-CNT04-008-BE-01); ChatVideoTransformer (ST-CNT04-007-BE-04); ChatModelAnswerDto (ST-CNT04-007-BE-05) |
| Test first | Cases TC-CNT04-007-P01, TC-CNT04-007-P02, TC-CNT04-007-P03, TC-CNT04-007-P04, TC-CNT04-007-P05, TC-CNT04-007-P06, TC-CNT04-007-P07, TC-CNT04-007-S02. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/apps/customer-api/src/controllers/chat/chat-video.controller.ts` |
| OWASP | A08 · AC-SEC-CNT04-X-02 · A call from the chat without a valid session or signature, or an old or repeated call, is refused |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT04-007-P01, TC-CNT04-007-P02, TC-CNT04-007-P03, TC-CNT04-007-P04, TC-CNT04-007-P05, TC-CNT04-007-P06, TC-CNT04-007-P07, TC-CNT04-007-S02). The security test TC-CNT04-007-S02 of AC-SEC-CNT04-X-02 passes, and `@owasp A08 AC-SEC-CNT04-X-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT04-007-BE-03 ChatVideoService

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/customer-api/src/services/chat-video.service.ts` (new). Test file: `backend/apps/customer-api/src/services/chat-video.service.spec.ts`. |
| Classes and methods | ChatVideoService: lookup |
| What to do | `lookup`:<br>1. ApprovedAnswerReader.find (CNT-03): the approved answer of the tenant.<br>2. AnswerVideoReader.publishedFor for the language: published, linked, of this tenant.<br>3. VideoAddressService.forChat gives addresses for the file and the small version; on any failure return the text with the read-aloud mark.<br>4. AssistantAnswerLog.append writes the answer, its version and the language.<br>5. ChatVideoTransformer.toAnswer. |
| Depends on | ApprovedAnswerReader.find (owner epic or framework; use the stand-in port until it exists); AnswerVideoReader.publishedFor (ST-CNT04-003-BE-02); VideoAddressService.forChat (ST-CNT04-007-BE-01); AssistantAnswerLog.append (owner epic or framework; use the stand-in port until it exists); ChatVideoTransformer.toAnswer (ST-CNT04-007-BE-04) |
| Test first | Cases TC-CNT04-007-J01, TC-CNT04-007-J02, TC-CNT04-007-J03, TC-CNT04-007-J04, TC-CNT04-007-J05, TC-CNT04-007-J06, TC-CNT04-007-J07. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/apps/customer-api/src/services/chat-video.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT04-007-J01, TC-CNT04-007-J02, TC-CNT04-007-J03, TC-CNT04-007-J04, TC-CNT04-007-J05, TC-CNT04-007-J06, TC-CNT04-007-J07). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT04-007-BE-04 ChatVideoTransformer

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/apps/customer-api/src/transformer/chat-video.transformer.ts` (new). Test file: `backend/apps/customer-api/src/transformer/chat-video.transformer.spec.ts`. |
| Classes and methods | ChatVideoTransformer: toAnswer |
| What to do | `toAnswer`: Return the answer text, the video and small-version addresses when there are any, and the read-aloud mark when there is no video or any address failed; no other field. |
| Depends on | none (can start at once) |
| Test first | Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. No case id of its own: it carries US-CNT04-007. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/apps/customer-api/src/transformer/chat-video.transformer.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT04-007-BE-05 ChatModelAnswerDto

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/apps/customer-api/src/dtos/chat-model-answer.dto.ts` (new). Test file: `backend/apps/customer-api/src/dtos/chat-model-answer.dto.spec.ts`. |
| Classes and methods | ChatModelAnswerDto: (sessionRef, text, language) |
| What to do | 1. LLD says: (sessionRef, text, language)<br>2. Per the LLD slice 7: (sessionRef, text, language) |
| Depends on | none (can start at once) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-CNT04-007. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/apps/customer-api/src/dtos/chat-model-answer.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CNT04-007-BE-01 | AC-US-CNT04-007-08, AC-US-CNT04-007-10 | TC-CNT04-007-S01, TC-CNT04-007-S03 | `backend/libs/content/src/services/video-address.service.ts` | section 6, slice 7 |
| ST-CNT04-007-BE-02 | AC-US-CNT04-007-01, AC-US-CNT04-007-02, AC-US-CNT04-007-03, AC-US-CNT04-007-04, AC-US-CNT04-007-05, AC-US-CNT04-007-06, AC-US-CNT04-007-07, AC-US-CNT04-007-09 | TC-CNT04-007-P01, TC-CNT04-007-P02, TC-CNT04-007-P03, TC-CNT04-007-P04, TC-CNT04-007-P05, TC-CNT04-007-P06, TC-CNT04-007-P07, TC-CNT04-007-S02 | `backend/apps/customer-api/src/controllers/chat/chat-video.controller.ts` | section 6, slice 7 |
| ST-CNT04-007-BE-03 | AC-US-CNT04-007-01, AC-US-CNT04-007-02, AC-US-CNT04-007-03, AC-US-CNT04-007-04, AC-US-CNT04-007-05, AC-US-CNT04-007-06, AC-US-CNT04-007-07 | TC-CNT04-007-J01, TC-CNT04-007-J02, TC-CNT04-007-J03, TC-CNT04-007-J04, TC-CNT04-007-J05, TC-CNT04-007-J06, TC-CNT04-007-J07 | `backend/apps/customer-api/src/services/chat-video.service.ts` | section 6, slice 7 |
| ST-CNT04-007-BE-04 | - | - | `backend/apps/customer-api/src/transformer/chat-video.transformer.ts` | section 6, slice 7 |
| ST-CNT04-007-BE-05 | - | - | `backend/apps/customer-api/src/dtos/chat-model-answer.dto.ts` | section 6, slice 7 |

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
| TBD-CNT04-02 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CNT-04-answer-videos-v0.1.md, the story and the pseudo-code. |
