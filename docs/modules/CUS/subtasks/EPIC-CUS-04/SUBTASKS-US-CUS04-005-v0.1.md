# Sub-tasks · US-CUS04-005 Platform gives a signed, time-limited address for an answer video

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS04-005** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS04-005 Platform gives a signed, time-limited address for an answer video |
| Epic | EPIC-CUS-04 (Avatar card and conversation window) |
| Layer | Back end |
| Story size | Low |
| Built from | LLD-EPIC-CUS-04-avatar-card-window-v0.1.md, slice 5; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 8 |
| Acceptance criteria | 5 (3 security) |
| Contracts | API-AST-05 |
| Items decided later (TBD) | TBD-CUS04-02 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS04-005-01 | AC-CUS-10-22 | Given the chat component returns an approved answer with a video id, when the screen asks for the address (API-AST-05), then a signed, time-limited address is returned. | TC-CUS04-005-J01 | TC-CUS04-005-P01 | ST-CUS04-005-BE-01, ST-CUS04-005-BE-04 |
| AC-US-CUS04-005-02 | AC-CUS-10-42 | Given an answer video is missing or cannot be loaded, when the screen asks for it, then the answer is 404 and the answer text is still returned by the question call. | TC-CUS04-005-J02 | TC-CUS04-005-P02 | ST-CUS04-005-BE-01, ST-CUS04-005-BE-04 |
| AC-US-CUS04-005-03 | AC-SEC-CUS-10-01 | Given a caller without a signed-in customer session, when they call any assistant operation (API-AST-01 to API-AST-06), then the server refuses with the standard error and writes a security-log entry. | TC-CUS04-005-S01 (security) | - | ST-CUS04-005-BE-01 |
| AC-US-CUS04-005-04 | AC-SEC-CUS-10-02 | Given a signed-in customer of one tenant, when they change an id in an assistant request (suggested question, answer id for the video address), then another tenant's question or video address is not returned. | TC-CUS04-005-S02 (security) | - | ST-CUS04-005-BE-04 |
| AC-US-CUS04-005-05 | AC-SEC-CUS-10-10 | Given an answer video address, when it is requested for an answer of the customer's own tenant, then it is signed and time-limited; after it expires, the video is not served. | TC-CUS04-005-S03 (security) | - | ST-CUS04-005-BE-04 |

| Contract | Contract check | Card |
|---|---|---|
| API-AST-05 | TC-CUS04-005-C05 | ST-CUS04-005-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| FileStore | ST-PLT01-004-BE-04 | ST-CUS04-005-BE-04 |
| HmacSigner | ST-PLT01-004-BE-06 | ST-CUS04-005-BE-04 |
| ResponseMapper | ST-PLT01-011-BE-04 | ST-CUS04-005-BE-03 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-CUS04-005-BE-01 |
| SessionGuard | ST-PLT01-010-BE-08 | ST-CUS04-005-BE-01 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-CUS04-005-BE-01, ST-CUS04-005-BE-02 |
| TenantContext | ST-PLT01-001-BE-09 | ST-CUS04-005-BE-04 |

## 4. Work order (test first)

Start with card ST-CUS04-005-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS04-005-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS04-005-BE-07 | supporting unit test | VideoNotFoundException: (404 standard error) |
| 2 | ST-CUS04-005-BE-05 | supporting unit test | AnswerVideoSourcePort: find |
| 3 | ST-CUS04-005-BE-06 | supporting unit test | InMemoryAnswerVideos: find, seed |
| 4 | ST-CUS04-005-BE-04 | TC-CUS04-005-J01, TC-CUS04-005-J02, TC-CUS04-005-S02, TC-CUS04-005-S03 | AnswerVideoSigner: sign |
| 5 | ST-CUS04-005-BE-02 | supporting unit test | AnswerVideoResponseDto: (dto: address, expires at) |
| 6 | ST-CUS04-005-BE-03 | supporting unit test | AnswerVideoTransformer: toResponse |
| 7 | ST-CUS04-005-BE-01 | TC-CUS04-005-P01, TC-CUS04-005-P02, TC-CUS04-005-S01, TC-CUS04-005-C05 | AnswerVideoController: getAddress |
| 8 | ST-CUS04-005-IN-01 | supporting unit test | AnswerVideoApiSpec: run |

## 5. The sub-tasks

### ST-CUS04-005-BE-01 AnswerVideoController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/customer-api/src/controllers/assistant/answer-video.controller.ts` (new). Test file: `backend/apps/customer-api/src/controllers/assistant/answer-video.controller.spec.ts`. |
| Classes and methods | AnswerVideoController: getAddress |
| What to do | **Call RouteGuard, SessionGuard** (LLD-EPIC-PLT-01) for control A01; do not rebuild it.<br>`getAddress`:<br>1. Guards run first: no session is refused with the standard error and a security-log entry.<br>2. StrictValidationPipe checks answerId.<br>3. One call to AnswerVideoSigner.sign.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | AnswerVideoSigner.sign (ST-CUS04-005-BE-04); RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); SessionGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-010-BE-08); StrictValidationPipe.transform (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01); AnswerVideoResponseDto (ST-CUS04-005-BE-02); AnswerVideoTransformer (ST-CUS04-005-BE-03) |
| Test first | Cases TC-CUS04-005-C05, TC-CUS04-005-P01, TC-CUS04-005-P02, TC-CUS04-005-S01. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/controllers/assistant/answer-video.controller.ts` |
| OWASP | A01 · AC-SEC-CUS-10-01 · A video address is refused without a customer session |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS04-005-C05, TC-CUS04-005-P01, TC-CUS04-005-P02, TC-CUS04-005-S01). The security test TC-CUS04-005-S01 of AC-SEC-CUS-10-01 passes, and `@owasp A01 AC-SEC-CUS-10-01` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-005-BE-02 AnswerVideoResponseDto

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/customer-api/src/dtos/assistant/answer-video-response.dto.ts` (new). Test file: `backend/apps/customer-api/src/dtos/assistant/answer-video-response.dto.spec.ts`. |
| Classes and methods | AnswerVideoResponseDto: (dto: address, expires at) |
| What to do | 1. LLD says: (dto: address, expires at)<br>2. The fields of API-AST-05 (name, type, required, rule):<br>3. field answerId (path) : string : required yes : From the answer of API-AST-03 or API-AST-04 (the contract answer has no such id yet, TBD-CUS04-02)<br>4. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-CUS04-005. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/dtos/assistant/answer-video-response.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-005-BE-03 AnswerVideoTransformer

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/apps/customer-api/src/transformer/answer-video.transformer.ts` (new). Test file: `backend/apps/customer-api/src/transformer/answer-video.transformer.spec.ts`. |
| Classes and methods | AnswerVideoTransformer: toResponse |
| What to do | `toResponse`:<br>1. Return only what the contract answers: 200 {data:{videoAddress, expiresAt, subtitlesAddress}} (suggested shape); the address is signed and short-lived<br>2. Leave out every secret and every personal field (ResponseMapper rules); no stored value is copied as it is. |
| Depends on | ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) |
| Test first | Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. No case id of its own: it carries US-CUS04-005. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/transformer/answer-video.transformer.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-005-BE-04 AnswerVideoSigner

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/assistant/src/services/answer-video-signer.service.ts` (new). Test file: `backend/libs/assistant/src/services/answer-video-signer.service.spec.ts`. |
| Classes and methods | AnswerVideoSigner: sign |
| What to do | **Call TenantContext, BaseModel** (LLD-EPIC-PLT-01) for control A01; do not rebuild it.<br>**Call HmacSigner, FileStore** (LLD-EPIC-PLT-01) for control A01; do not rebuild it.<br>`sign`:<br>1. Find the answer's video inside the tenant (AnswerVideoSourcePort.find); an answer id of another tenant answers VideoNotFoundException (404) and returns no address.<br>2. Ask MediaAddressPort.signedAddress (LLD-EPIC-CUS-03) for an address with a short life; after it expires the video is not served (FileStore.get of EPIC-PLT-01).<br>3. Return the address and its expiry. No video is a normal case, not a failure: the window reads the answer as text. |
| Depends on | AnswerVideoSourcePort.find (ST-CUS04-005-BE-05); MediaAddressPort.signedAddress (owner epic or framework; use the stand-in port until it exists); HmacSigner.sign (LLD-EPIC-PLT-01, ST-PLT01-004-BE-06); TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); VideoNotFoundException (ST-CUS04-005-BE-07); FileStore.get (LLD-EPIC-PLT-01, ST-PLT01-004-BE-04) |
| Test first | Cases TC-CUS04-005-J01, TC-CUS04-005-J02, TC-CUS04-005-S02, TC-CUS04-005-S03. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/services/answer-video-signer.service.ts` |
| OWASP | A01 · AC-SEC-CUS-10-02; AC-SEC-CUS-10-10 · An answer id of another tenant returns no address; The video address is signed and time-limited; after expiry the video is not served |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS04-005-J01, TC-CUS04-005-J02, TC-CUS04-005-S02, TC-CUS04-005-S03). The security test TC-CUS04-005-S02 of AC-SEC-CUS-10-02 passes, and `@owasp A01 AC-SEC-CUS-10-02` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS04-005-S03 of AC-SEC-CUS-10-10 passes, and `@owasp A01 AC-SEC-CUS-10-10` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-005-BE-05 AnswerVideoSourcePort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/assistant/src/ports/answer-video-source.port.ts` (new). Test file: `backend/libs/assistant/src/ports/answer-video-source.port.spec.ts`. |
| Classes and methods | AnswerVideoSourcePort: find |
| What to do | Contract of find: input, answer and refusals as in the register of LLD section 3 (Implemented over the answer video record of EPIC-CNT-04; tests use InMemoryAnswerVideos.). |
| Depends on | InMemoryAnswerVideos (ST-CUS04-005-BE-06) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-CUS04-005. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/ports/answer-video-source.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-005-BE-06 InMemoryAnswerVideos

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/assistant/src/ports/answer-video-source.fakes.ts` (new). Test file: `backend/libs/assistant/src/ports/answer-video-source.fakes.spec.ts`. |
| Classes and methods | InMemoryAnswerVideos: find, seed |
| What to do | `find`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`seed`: Fill the stand-in with the values a test wants (tenant, dealer, look ...). |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-CUS04-005. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/ports/answer-video-source.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-005-BE-07 VideoNotFoundException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/assistant/src/errors/video-not-found.exception.ts` (new). Test file: `backend/libs/assistant/src/errors/video-not-found.exception.spec.ts`. |
| Classes and methods | VideoNotFoundException: (404 standard error) |
| What to do | 1. LLD says: (404 standard error)<br>2. Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CUS04-005. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/errors/video-not-found.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-005-IN-01 AnswerVideoApiSpec

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/tests/api/answer-video.api.spec.ts` (new). Test file: `backend/tests/api/answer-video.api.spec.spec.ts`. |
| Classes and methods | AnswerVideoApiSpec: run |
| What to do | `run`:<br>1. An answer with a video gives a signed address that expires; after the expiry the video is not served.<br>2. An answer id of another tenant gives 404 and no address; no session is refused and logged; an answer with no video is a normal case, read as text. |
| Depends on | none (can start at once) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-CUS04-005. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/tests/api/answer-video.api.spec.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS04-005-BE-01 | AC-US-CUS04-005-01, AC-US-CUS04-005-02, AC-US-CUS04-005-03 | TC-CUS04-005-P01, TC-CUS04-005-P02, TC-CUS04-005-S01, TC-CUS04-005-C05 | `backend/apps/customer-api/src/controllers/assistant/answer-video.controller.ts` | section 6, slice 5 |
| ST-CUS04-005-BE-02 | - | - | `backend/apps/customer-api/src/dtos/assistant/answer-video-response.dto.ts` | section 6, slice 5 |
| ST-CUS04-005-BE-03 | - | - | `backend/apps/customer-api/src/transformer/answer-video.transformer.ts` | section 6, slice 5 |
| ST-CUS04-005-BE-04 | AC-US-CUS04-005-01, AC-US-CUS04-005-02, AC-US-CUS04-005-04, AC-US-CUS04-005-05 | TC-CUS04-005-J01, TC-CUS04-005-J02, TC-CUS04-005-S02, TC-CUS04-005-S03 | `backend/libs/assistant/src/services/answer-video-signer.service.ts` | section 6, slice 5 |
| ST-CUS04-005-BE-05 | - | - | `backend/libs/assistant/src/ports/answer-video-source.port.ts` | section 6, slice 5 |
| ST-CUS04-005-BE-06 | - | - | `backend/libs/assistant/src/ports/answer-video-source.fakes.ts` | section 6, slice 5 |
| ST-CUS04-005-BE-07 | - | - | `backend/libs/assistant/src/errors/video-not-found.exception.ts` | section 6, slice 5 |
| ST-CUS04-005-IN-01 | - | - | `backend/tests/api/answer-video.api.spec.ts` | section 6, slice 5 |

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
| TBD-CUS04-02 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-04-avatar-card-window-v0.1.md, the story and the pseudo-code. |
