# Sub-tasks · US-CNT03-006 Platform gives the chat its content and takes back unanswered questions (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CNT03-006** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CNT03-006 Platform gives the chat its content and takes back unanswered questions (phase 1) |
| Epic | EPIC-CNT-03 (Assistant knowledge) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-CNT-03-assistant-knowledge-v0.1.md, slice 6; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 4 |
| Acceptance criteria | 3 (1 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-CNT03-01 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CNT03-006-01 | AC-CNT03-32-03 | Given a record sent by the chat for a question with no approved answer, when the same question (after matching) arrives again, then the count of times asked goes up by one and the last date is updated; no second row is made. | TC-CNT03-006-J01 | TC-CNT03-006-P01 | ST-CNT03-006-BE-01, ST-CNT03-006-BE-02 |
| AC-US-CNT03-006-02 | AC-CNT03-X-06 | Given the chat adapter asks for the signed-in session's content, when it is called, then it gets the session language, the assistant name and labels, the switch and limit state, and only approved answers of the session's tenant; and it can send back the answer text, the answer video id, the fallback flag and the unanswered-question record. | TC-CNT03-006-J02 | TC-CNT03-006-P02 | ST-CNT03-006-BE-01, ST-CNT03-006-BE-02 |
| AC-US-CNT03-006-03 | AC-SEC-CNT03-X-01 | Given a call from the chat to the platform adapter, when it has no valid signature or session of a tenant, then it is refused; an old or repeated call is refused. | TC-CNT03-006-S01 (security) | - | ST-CNT03-006-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| ReplayGuard | ST-PLT01-017-BE-02 | ST-CNT03-006-BE-01 |
| SignatureGuard | ST-PLT01-017-BE-03 | ST-CNT03-006-BE-01 |
| TenantContext | ST-PLT01-001-BE-09 | ST-CNT03-006-BE-01 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| ApprovedAnswerReader | ST-CNT03-002-BE-02 | ST-CNT03-006-BE-02 |

## 4. Work order (test first)

Start with card ST-CNT03-006-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CNT03-006-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CNT03-006-BE-02 | TC-CNT03-006-J01, TC-CNT03-006-J02 | ChatContentService: read, record |
| 2 | ST-CNT03-006-BE-04 | supporting unit test | ChatReturnedDto: (sessionRef, question, answer, flags) |
| 3 | ST-CNT03-006-BE-03 | supporting unit test | ChatContentTransformer: toContent, fromReturned |
| 4 | ST-CNT03-006-BE-01 | TC-CNT03-006-P01, TC-CNT03-006-P02, TC-CNT03-006-S01 | ChatContentController: read, returned |

## 5. The sub-tasks

### ST-CNT03-006-BE-01 ChatContentController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/customer-api/src/controllers/chat/chat-content.controller.ts` (new). Test file: `backend/apps/customer-api/src/controllers/chat/chat-content.controller.spec.ts`. |
| Classes and methods | ChatContentController: read, returned |
| What to do | **Call SignatureGuard.canActivate, ReplayGuard.checkAndRemember** (LLD-EPIC-PLT-01, ST-PLT01-017-BE-03) for control A08; do not rebuild it.<br>`read`: TBD-CNT03-01: routes suggested. 1 SignatureGuard.canActivate verifies the signature and time of the call (no valid signature or tenant session: refused); ReplayGuard.checkAndRemember refuses an old or repeated call. 2 The tenant and the language come from the verified session, never from the body. 3 Call ChatContentService.<br>`returned`: TBD-CNT03-01: routes suggested. 1 SignatureGuard.canActivate verifies the signature and time of the call (no valid signature or tenant session: refused); ReplayGuard.checkAndRemember refuses an old or repeated call. 2 The tenant and the language come from the verified session, never from the body. 3 Call ChatContentService.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | SignatureGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-017-BE-03); ReplayGuard.checkAndRemember (LLD-EPIC-PLT-01, ST-PLT01-017-BE-02); TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); ChatContentService.read (ST-CNT03-006-BE-02); ChatContentTransformer (ST-CNT03-006-BE-03); ChatReturnedDto (ST-CNT03-006-BE-04) |
| Test first | Cases TC-CNT03-006-P01, TC-CNT03-006-P02, TC-CNT03-006-S01. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/apps/customer-api/src/controllers/chat/chat-content.controller.ts` |
| OWASP | A08 · AC-SEC-CNT03-X-01 · A call from the chat without a valid signature or tenant session, or an old or repeated call, is refused |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT03-006-P01, TC-CNT03-006-P02, TC-CNT03-006-S01). The security test TC-CNT03-006-S01 of AC-SEC-CNT03-X-01 passes, and `@owasp A08 AC-SEC-CNT03-X-01` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-006-BE-02 ChatContentService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/customer-api/src/services/chat-content.service.ts` (new). Test file: `backend/apps/customer-api/src/services/chat-content.service.spec.ts`. |
| Classes and methods | ChatContentService: read, record |
| What to do | `read`:<br>1. ApprovedAnswerReader.publishedFor(language): approved answers of the tenant only.<br>2. TenantSettingsReader.assistant (EPIC-TEN-01): name, labels, switch, limit, waiting messages.<br>3. ChatContentTransformer.toContent builds one body for the chat. A draft, in-review or retired answer is never in it.<br>`record`:<br>1. ChatContentTransformer.fromReturned.<br>2. UnansweredQuestionRecorder.record (EPIC-CUS-05): matches the question; counts it or creates it, masked.<br>3. AssistantAnswerLog.append writes the answer log entry. This epic writes no table of its own here. |
| Depends on | ApprovedAnswerReader.publishedFor (ST-CNT03-002-BE-02); TenantSettingsReader.assistant (owner epic or framework; use the stand-in port until it exists); ChatContentTransformer.toContent (ST-CNT03-006-BE-03); UnansweredQuestionRecorder.record (owner epic or framework; use the stand-in port until it exists); AssistantAnswerLog.append (owner epic or framework; use the stand-in port until it exists) |
| Test first | Cases TC-CNT03-006-J01, TC-CNT03-006-J02. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/apps/customer-api/src/services/chat-content.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT03-006-J01, TC-CNT03-006-J02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-006-BE-03 ChatContentTransformer

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/customer-api/src/transformer/chat-content.transformer.ts` (new). Test file: `backend/apps/customer-api/src/transformer/chat-content.transformer.spec.ts`. |
| Classes and methods | ChatContentTransformer: toContent, fromReturned |
| What to do | `toContent`:<br>1. Take the approved answers (question, text, code, topic in the language of the session) and the assistant settings (name, labels, switch, limit, waiting messages) and build one body.<br>2. Leave out every field that is not in the contract; never include a draft, in-review or retired answer.<br>`fromReturned`: Read the session reference, the question, the answer and the flags; refuse a missing field; hand the masked question to UnansweredQuestionRecorder through ChatContentService.record. |
| Depends on | ChatContentService.record (ST-CNT03-006-BE-02) |
| Test first | Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. No case id of its own: it carries US-CNT03-006. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/apps/customer-api/src/transformer/chat-content.transformer.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-006-BE-04 ChatReturnedDto

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/apps/customer-api/src/dtos/chat-returned.dto.ts` (new). Test file: `backend/apps/customer-api/src/dtos/chat-returned.dto.spec.ts`. |
| Classes and methods | ChatReturnedDto: (sessionRef, question, answer, flags) |
| What to do | 1. LLD says: (sessionRef, question, answer, flags)<br>2. Per the LLD slice 6: (sessionRef, question, answer, flags) |
| Depends on | none (can start at once) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-CNT03-006. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/apps/customer-api/src/dtos/chat-returned.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CNT03-006-BE-01 | AC-US-CNT03-006-01, AC-US-CNT03-006-02, AC-US-CNT03-006-03 | TC-CNT03-006-P01, TC-CNT03-006-P02, TC-CNT03-006-S01 | `backend/apps/customer-api/src/controllers/chat/chat-content.controller.ts` | section 6, slice 6 |
| ST-CNT03-006-BE-02 | AC-US-CNT03-006-01, AC-US-CNT03-006-02 | TC-CNT03-006-J01, TC-CNT03-006-J02 | `backend/apps/customer-api/src/services/chat-content.service.ts` | section 6, slice 6 |
| ST-CNT03-006-BE-03 | - | - | `backend/apps/customer-api/src/transformer/chat-content.transformer.ts` | section 6, slice 6 |
| ST-CNT03-006-BE-04 | - | - | `backend/apps/customer-api/src/dtos/chat-returned.dto.ts` | section 6, slice 6 |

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
| TBD-CNT03-01 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CNT-03-assistant-knowledge-v0.1.md, the story and the pseudo-code. |
