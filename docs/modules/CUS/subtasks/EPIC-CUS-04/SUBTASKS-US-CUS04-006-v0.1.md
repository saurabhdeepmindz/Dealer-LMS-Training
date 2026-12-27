# Sub-tasks · US-CUS04-006 Platform gives the tenant's waiting, refusal and error messages in each language

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS04-006** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS04-006 Platform gives the tenant's waiting, refusal and error messages in each language |
| Epic | EPIC-CUS-04 (Avatar card and conversation window) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-CUS-04-avatar-card-window-v0.1.md, slice 6; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 9 |
| Acceptance criteria | 6 (1 security) |
| Contracts | API-AST-06 |
| Items decided later (TBD) | TBD-CUS04-07 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| {blue}AC-US-CUS04-006-01{/blue} | AC-CUS-10-18 | {blue}Given the tenant has set the waiting wording and times, when the messages are read, then the message for about 3 seconds is "Let me think about that" by default and the wording and the time are tenant settings in each language.{/blue} | TC-CUS04-006-J01 | TC-CUS04-006-P01 | ST-CUS04-006-BE-01, ST-CUS04-006-BE-04 |
| {blue}AC-US-CUS04-006-02{/blue} | AC-CUS-10-28 | {blue}Given the tenant has switched the fallback off or its limit is reached, when the messages are read, then there is a message that the assistant can answer only from approved answers now.{/blue} | TC-CUS04-006-J02 | TC-CUS04-006-P02 | ST-CUS04-006-BE-01, ST-CUS04-006-BE-04 |
| {blue}AC-US-CUS04-006-03{/blue} | AC-CUS-10-41 | {blue}Given a complaint, payment, refund or certificate problem, when the messages are read, then the person-needed message carries the contact the tenant has set.{/blue} | TC-CUS04-006-J03 | TC-CUS04-006-P03 | ST-CUS04-006-BE-01, ST-CUS04-006-BE-04 |
| AC-US-CUS04-006-04 | AC-CUS-10-44 | Given any waiting, refusal or error case, when the avatar says a message, then it comes from the tenant's message set in the customer's language, never from the chat component's own wording. | TC-CUS04-006-J04 | TC-CUS04-006-P04 | ST-CUS04-006-BE-01, ST-CUS04-006-BE-04 |
| AC-US-CUS04-006-05 | AC-CUS-04-X-05 | Given the platform shows a waiting, refusal or error message, when the tenant has changed its wording or times, then the new wording applies in each language the tenant offers, an empty message is not allowed, and the message is never sent to the language model. | TC-CUS04-006-J05 | TC-CUS04-006-P05 | ST-CUS04-006-BE-01, ST-CUS04-006-BE-04 |
| AC-US-CUS04-006-06 | AC-SEC-CUS-10-01 | Given a caller without a signed-in customer session, when they call any assistant operation (API-AST-01 to API-AST-06), then the server refuses with the standard error and writes a security-log entry. | TC-CUS04-006-S01 (security) | - | ST-CUS04-006-BE-01 |

| Contract | Contract check | Card |
|---|---|---|
| API-AST-06 | TC-CUS04-006-C06 | ST-CUS04-006-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| ResponseMapper | ST-PLT01-011-BE-04 | ST-CUS04-006-BE-03 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-CUS04-006-BE-01 |
| SessionGuard | ST-PLT01-010-BE-08 | ST-CUS04-006-BE-01 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-CUS04-006-BE-02 |
| TenantContext | ST-PLT01-001-BE-09 | ST-CUS04-006-BE-04 |

## 4. Work order (test first)

Start with card ST-CUS04-006-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS04-006-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS04-006-BE-08 | supporting unit test | MessageSetMissingException: (signal: standard wording used) |
| 2 | ST-CUS04-006-BE-06 | supporting unit test | TenantMessagesPort: read |
| 3 | ST-CUS04-006-BE-07 | supporting unit test | InMemoryTenantMessages: read, seed |
| 4 | ST-CUS04-006-BE-04 | TC-CUS04-006-J01, TC-CUS04-006-J02, TC-CUS04-006-J03, TC-CUS04-006-J04, TC-CUS04-006-J05 | AssistantMessagesService: read |
| 5 | ST-CUS04-006-BE-05 | supporting unit test | StandardWording: (constant: default wording en, hi and times 3, 8, 15, 30 seconds) |
| 6 | ST-CUS04-006-BE-02 | supporting unit test | AssistantMessagesResponseDto: (dto: messages per language, times) |
| 7 | ST-CUS04-006-BE-03 | supporting unit test | AssistantMessagesTransformer: toResponse |
| 8 | ST-CUS04-006-BE-01 | TC-CUS04-006-P01, TC-CUS04-006-P02, TC-CUS04-006-P03, TC-CUS04-006-P04, TC-CUS04-006-P05, TC-CUS04-006-S01, TC-CUS04-006-C06 | AssistantMessagesController: list |
| 9 | ST-CUS04-006-IN-01 | supporting unit test | AssistantMessagesApiSpec: run |

## 5. The sub-tasks

### ST-CUS04-006-BE-01 AssistantMessagesController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/customer-api/src/controllers/assistant/assistant-messages.controller.ts` (new). Test file: `backend/apps/customer-api/src/controllers/assistant/assistant-messages.controller.spec.ts`. |
| Classes and methods | AssistantMessagesController: list |
| What to do | **Call RouteGuard, SessionGuard** (LLD-EPIC-PLT-01) for control A01; do not rebuild it.<br>`list`:<br>1. Guards run first (no session, refusal and log).<br>2. One call to AssistantMessagesService.read.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | AssistantMessagesService.read (ST-CUS04-006-BE-04); RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); SessionGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-010-BE-08); AssistantMessagesResponseDto (ST-CUS04-006-BE-02); AssistantMessagesTransformer (ST-CUS04-006-BE-03) |
| Test first | Cases TC-CUS04-006-C06, TC-CUS04-006-P01, TC-CUS04-006-P02, TC-CUS04-006-P03, TC-CUS04-006-P04, TC-CUS04-006-P05, TC-CUS04-006-S01. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/controllers/assistant/assistant-messages.controller.ts` |
| OWASP | A01 · AC-SEC-CUS-10-01 · The message set is refused without a customer session |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS04-006-C06, TC-CUS04-006-P01, TC-CUS04-006-P02, TC-CUS04-006-P03, TC-CUS04-006-P04, TC-CUS04-006-P05, TC-CUS04-006-S01). The security test TC-CUS04-006-S01 of AC-SEC-CUS-10-01 passes, and `@owasp A01 AC-SEC-CUS-10-01` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-006-BE-02 AssistantMessagesResponseDto

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/customer-api/src/dtos/assistant/assistant-messages-response.dto.ts` (new). Test file: `backend/apps/customer-api/src/dtos/assistant/assistant-messages-response.dto.spec.ts`. |
| Classes and methods | AssistantMessagesResponseDto: (dto: messages per language, times) |
| What to do | 1. LLD says: (dto: messages per language, times)<br>2. The fields of API-AST-06 (name, type, required, rule):<br>3. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-CUS04-006. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/dtos/assistant/assistant-messages-response.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-006-BE-03 AssistantMessagesTransformer

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/apps/customer-api/src/transformer/assistant-messages.transformer.ts` (new). Test file: `backend/apps/customer-api/src/transformer/assistant-messages.transformer.spec.ts`. |
| Classes and methods | AssistantMessagesTransformer: toResponse |
| What to do | `toResponse`:<br>1. Return only what the contract answers: 200 {data:{messages:[{key, en, hi}], waitSeconds:{think, still, slow, apologise}, offerWrittenAnswer, contact:{label, address}}} (suggested shape); one message for each situation, none empty<br>2. Leave out every secret and every personal field (ResponseMapper rules); no stored value is copied as it is. |
| Depends on | ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) |
| Test first | Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. No case id of its own: it carries US-CUS04-006. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/transformer/assistant-messages.transformer.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-006-BE-04 AssistantMessagesService

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/assistant/src/services/assistant-messages.service.ts` (new). Test file: `backend/libs/assistant/src/services/assistant-messages.service.spec.ts`. |
| Classes and methods | AssistantMessagesService: read |
| What to do | `read`:<br>1. Read the tenant's messages and times through TenantMessagesPort.read (tenant only).<br>2. Fill every missing case from StandardWording; messages are never empty (a blank wording keeps the standard one).<br>3. Return both languages. |
| Depends on | TenantMessagesPort.read (ST-CUS04-006-BE-06); StandardWording (ST-CUS04-006-BE-05); TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09) |
| Test first | Cases TC-CUS04-006-J01, TC-CUS04-006-J02, TC-CUS04-006-J03, TC-CUS04-006-J04, TC-CUS04-006-J05. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/services/assistant-messages.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS04-006-J01, TC-CUS04-006-J02, TC-CUS04-006-J03, TC-CUS04-006-J04, TC-CUS04-006-J05). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-006-BE-05 StandardWording

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/assistant/src/constants/standard-wording.ts` (new). Test file: `backend/libs/assistant/src/constants/standard-wording.spec.ts`. |
| Classes and methods | StandardWording: (constant: default wording en, hi and times 3, 8, 15, 30 seconds) |
| What to do | 1. LLD says: (constant: default wording en, hi and times 3, 8, 15, 30 seconds)<br>2. Per the LLD slice 6: (constant: default wording en, hi and times 3, 8, 15, 30 seconds) |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS04-006. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/constants/standard-wording.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-006-BE-06 TenantMessagesPort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/assistant/src/ports/tenant-messages.port.ts` (new). Test file: `backend/libs/assistant/src/ports/tenant-messages.port.spec.ts`. |
| Classes and methods | TenantMessagesPort: read |
| What to do | Contract of read: input, answer and refusals as in the register of LLD section 3 (Implemented over TenantSettingsReader.messages of EPIC-TEN-01; tests use InMemoryTenantMessages.). |
| Depends on | InMemoryTenantMessages (ST-CUS04-006-BE-07) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-CUS04-006. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/ports/tenant-messages.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-006-BE-07 InMemoryTenantMessages

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/assistant/src/ports/tenant-messages.fakes.ts` (new). Test file: `backend/libs/assistant/src/ports/tenant-messages.fakes.spec.ts`. |
| Classes and methods | InMemoryTenantMessages: read, seed |
| What to do | `read`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`seed`: Fill the stand-in with the values a test wants (tenant, dealer, look ...). |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-CUS04-006. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/ports/tenant-messages.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-006-BE-08 MessageSetMissingException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/assistant/src/errors/message-set-missing.exception.ts` (new). Test file: `backend/libs/assistant/src/errors/message-set-missing.exception.spec.ts`. |
| Classes and methods | MessageSetMissingException: (signal: standard wording used) |
| What to do | 1. LLD says: (signal: standard wording used)<br>2. Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CUS04-006. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/errors/message-set-missing.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-006-IN-01 AssistantMessagesApiSpec

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/tests/api/assistant-messages.api.spec.ts` (new). Test file: `backend/tests/api/assistant-messages.api.spec.spec.ts`. |
| Classes and methods | AssistantMessagesApiSpec: run |
| What to do | `run`:<br>1. The tenant's waiting, refusal and error messages come back in both languages with the times.<br>2. A missing or blank message is filled from the standard wording; no session is refused and logged. |
| Depends on | none (can start at once) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-CUS04-006. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/tests/api/assistant-messages.api.spec.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS04-006-BE-01 | {blue}AC-US-CUS04-006-01, {blue}AC-US-CUS04-006-02, {blue}AC-US-CUS04-006-03, AC-US-CUS04-006-04, AC-US-CUS04-006-05, AC-US-CUS04-006-06 | TC-CUS04-006-P01, TC-CUS04-006-P02, TC-CUS04-006-P03, TC-CUS04-006-P04, TC-CUS04-006-P05, TC-CUS04-006-S01, TC-CUS04-006-C06 | `backend/apps/customer-api/src/controllers/assistant/assistant-messages.controller.ts` | section 6, slice 6 |
| ST-CUS04-006-BE-02 | - | - | `backend/apps/customer-api/src/dtos/assistant/assistant-messages-response.dto.ts` | section 6, slice 6 |
| ST-CUS04-006-BE-03 | - | - | `backend/apps/customer-api/src/transformer/assistant-messages.transformer.ts` | section 6, slice 6 |
| ST-CUS04-006-BE-04 | {blue}AC-US-CUS04-006-01, {blue}AC-US-CUS04-006-02, {blue}AC-US-CUS04-006-03, AC-US-CUS04-006-04, AC-US-CUS04-006-05 | TC-CUS04-006-J01, TC-CUS04-006-J02, TC-CUS04-006-J03, TC-CUS04-006-J04, TC-CUS04-006-J05 | `backend/libs/assistant/src/services/assistant-messages.service.ts` | section 6, slice 6 |
| ST-CUS04-006-BE-05 | - | - | `backend/libs/assistant/src/constants/standard-wording.ts` | section 6, slice 6 |
| ST-CUS04-006-BE-06 | - | - | `backend/libs/assistant/src/ports/tenant-messages.port.ts` | section 6, slice 6 |
| ST-CUS04-006-BE-07 | - | - | `backend/libs/assistant/src/ports/tenant-messages.fakes.ts` | section 6, slice 6 |
| ST-CUS04-006-BE-08 | - | - | `backend/libs/assistant/src/errors/message-set-missing.exception.ts` | section 6, slice 6 |
| ST-CUS04-006-IN-01 | - | - | `backend/tests/api/assistant-messages.api.spec.ts` | section 6, slice 6 |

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
| TBD-CUS04-07 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-04-avatar-card-window-v0.1.md, the story and the pseudo-code. |
