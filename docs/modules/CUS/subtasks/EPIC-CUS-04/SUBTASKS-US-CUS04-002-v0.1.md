# Sub-tasks · US-CUS04-002 Platform lists more questions and matching questions a few at a time

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS04-002** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS04-002 Platform lists more questions and matching questions a few at a time |
| Epic | EPIC-CUS-04 (Avatar card and conversation window) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-CUS-04-avatar-card-window-v0.1.md, slice 2; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 6 |
| Acceptance criteria | 4 (2 security) |
| Contracts | API-AST-02 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS04-002-01 | AC-CUS-10-10 | Given more questions are published than the buttons show, when the list is requested (API-AST-02), then a page of the other published questions that have an answer video is returned with search and topics, a few at a time, for 30 or 400 questions. | TC-CUS04-002-J01 | TC-CUS04-002-P01 | ST-CUS04-002-BE-01, ST-CUS04-002-BE-05 |
| {blue}AC-US-CUS04-002-02{/blue} | AC-CUS-10-11 | {blue}Given the customer types or an answer ends, when matching or related questions are requested, then at most three matching and two related questions of the same topic are returned.{/blue} | TC-CUS04-002-J02 | TC-CUS04-002-P02 | ST-CUS04-002-BE-01, ST-CUS04-002-BE-05 |
| AC-US-CUS04-002-03 | AC-SEC-CUS-10-02 | Given a signed-in customer of one tenant, when they change an id in an assistant request (suggested question, answer id for the video address), then another tenant's question or video address is not returned. | TC-CUS04-002-S01 (security) | - | ST-CUS04-002-BE-05 |
| AC-US-CUS04-002-04 | AC-SEC-CUS-10-14 | Given any failure of an assistant operation, when the server answers, then the body is the standard failure body without stack, provider name or path. | TC-CUS04-002-S02 (security) | - | ST-CUS04-002-BE-01 |

| Contract | Contract check | Card |
|---|---|---|
| API-AST-02 | TC-CUS04-002-C02 | ST-CUS04-002-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| RequestLimitsPolicy | ST-PLT01-007-BE-03 | ST-CUS04-002-BE-01 |
| ResponseMapper | ST-PLT01-011-BE-04 | ST-CUS04-002-BE-04 |
| SortFilterWhitelist | ST-PLT01-002-BE-02 | ST-CUS04-002-BE-01 |
| StandardErrorFilter | ST-PLT01-011-BE-06 | ST-CUS04-002-BE-01 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-CUS04-002-BE-02, ST-CUS04-002-BE-03 |
| TenantContext | ST-PLT01-001-BE-09 | ST-CUS04-002-BE-05 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| ApprovedQuestionSourcePort | ST-CUS04-001-BE-10 | ST-CUS04-002-BE-05 |

## 4. Work order (test first)

Start with card ST-CUS04-002-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS04-002-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS04-002-BE-05 | TC-CUS04-002-J01, TC-CUS04-002-J02, TC-CUS04-002-S01 | SuggestedQuestionService: page, relatedFor |
| 2 | ST-CUS04-002-BE-02 | supporting unit test | SuggestedQuestionQueryDto: (dto: limit, cursor, search, topic) |
| 3 | ST-CUS04-002-BE-03 | supporting unit test | SuggestedQuestionResponseDto: (dto: questions, topics, next cursor, total) |
| 4 | ST-CUS04-002-BE-04 | supporting unit test | SuggestedQuestionTransformer: toResponse |
| 5 | ST-CUS04-002-BE-01 | TC-CUS04-002-P01, TC-CUS04-002-P02, TC-CUS04-002-S02, TC-CUS04-002-C02 | SuggestedQuestionController: list |
| 6 | ST-CUS04-002-IN-01 | supporting unit test | SuggestedQuestionApiSpec: run |

## 5. The sub-tasks

### ST-CUS04-002-BE-01 SuggestedQuestionController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/customer-api/src/controllers/assistant/suggested-question.controller.ts` (new). Test file: `backend/apps/customer-api/src/controllers/assistant/suggested-question.controller.spec.ts`. |
| Classes and methods | SuggestedQuestionController: list |
| What to do | **Call StandardErrorFilter** (LLD-EPIC-PLT-01, ST-PLT01-011-BE-06) for control A05; do not rebuild it.<br>`list`:<br>1. Guards run first.<br>2. SortFilterWhitelist.assertFilter and RequestLimitsPolicy.assertWithin refuse a page size above 100 or a search above 50 characters (422).<br>3. One call to SuggestedQuestionService.page.<br>4. Failures go to StandardErrorFilter.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | SuggestedQuestionService.page (ST-CUS04-002-BE-05); SortFilterWhitelist.assertFilter (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02); RequestLimitsPolicy.assertWithin (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03); StandardErrorFilter.catch (LLD-EPIC-PLT-01, ST-PLT01-011-BE-06); SuggestedQuestionQueryDto (ST-CUS04-002-BE-02); SuggestedQuestionResponseDto (ST-CUS04-002-BE-03); SuggestedQuestionTransformer (ST-CUS04-002-BE-04) |
| Test first | Cases TC-CUS04-002-C02, TC-CUS04-002-P01, TC-CUS04-002-P02, TC-CUS04-002-S02. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/controllers/assistant/suggested-question.controller.ts` |
| OWASP | A05 · AC-SEC-CUS-10-14 · A failure answers with the standard body |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS04-002-C02, TC-CUS04-002-P01, TC-CUS04-002-P02, TC-CUS04-002-S02). The security test TC-CUS04-002-S02 of AC-SEC-CUS-10-14 passes, and `@owasp A05 AC-SEC-CUS-10-14` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-002-BE-02 SuggestedQuestionQueryDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/customer-api/src/dtos/assistant/suggested-question-query.dto.ts` (new). Test file: `backend/apps/customer-api/src/dtos/assistant/suggested-question-query.dto.spec.ts`. |
| Classes and methods | SuggestedQuestionQueryDto: (dto: limit, cursor, search, topic) |
| What to do | 1. LLD says: (dto: limit, cursor, search, topic)<br>2. The fields of API-AST-02 (name, type, required, rule):<br>3. field limit : integer 1 to 100, default 20 : required no : Page size; the screen asks for 8 at a time<br>4. field cursor : string : required no : From the last answer<br>5. field search : string up to 50 : required no : Part of a question; used for the matching questions under the text box<br>6. field topic : string : required no : A topic of the tenant; also used for the related questions after an answer<br>7. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-CUS04-002. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/dtos/assistant/suggested-question-query.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-002-BE-03 SuggestedQuestionResponseDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/customer-api/src/dtos/assistant/suggested-question-response.dto.ts` (new). Test file: `backend/apps/customer-api/src/dtos/assistant/suggested-question-response.dto.spec.ts`. |
| Classes and methods | SuggestedQuestionResponseDto: (dto: questions, topics, next cursor, total) |
| What to do | 1. LLD says: (dto: questions, topics, next cursor, total)<br>2. The fields of API-AST-02 (name, type, required, rule):<br>3. field limit : integer 1 to 100, default 20 : required no : Page size; the screen asks for 8 at a time<br>4. field cursor : string : required no : From the last answer<br>5. field search : string up to 50 : required no : Part of a question; used for the matching questions under the text box<br>6. field topic : string : required no : A topic of the tenant; also used for the related questions after an answer<br>7. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-CUS04-002. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/dtos/assistant/suggested-question-response.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-002-BE-04 SuggestedQuestionTransformer

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/apps/customer-api/src/transformer/suggested-question.transformer.ts` (new). Test file: `backend/apps/customer-api/src/transformer/suggested-question.transformer.spec.ts`. |
| Classes and methods | SuggestedQuestionTransformer: toResponse |
| What to do | `toResponse`:<br>1. Return only what the contract answers: 200 {data:[{chipId, text, topic}], meta:{nextCursor, total, topics:[...]}} (suggested shape); only published questions that have an answer video are listed<br>2. Leave out every secret and every personal field (ResponseMapper rules); no stored value is copied as it is. |
| Depends on | ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) |
| Test first | Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. No case id of its own: it carries US-CUS04-002. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/transformer/suggested-question.transformer.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-002-BE-05 SuggestedQuestionService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/assistant/src/services/suggested-question.service.ts` (new). Test file: `backend/libs/assistant/src/services/suggested-question.service.spec.ts`. |
| Classes and methods | SuggestedQuestionService: page, relatedFor |
| What to do | **Call TenantContext, BaseModel** (LLD-EPIC-PLT-01) for control A01; do not rebuild it.<br>`page`:<br>1. Read the page of published questions that have an answer video for the tenant only (ApprovedQuestionSourcePort.page, by search text or topic).<br>2. Leave out the first buttons already given by API-AST-01.<br>3. Return the page with the next cursor, the total and the topics.<br>`relatedFor`:<br>1. Take the answered question's topic; read other published questions with an answer video of the same topic for this tenant only (ApprovedQuestionSourcePort.page).<br>2. Leave out the question just answered; return a short list (limit at most 100) with no personal field. |
| Depends on | ApprovedQuestionSourcePort.page (ST-CUS04-001-BE-10); TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09) |
| Test first | Cases TC-CUS04-002-J01, TC-CUS04-002-J02, TC-CUS04-002-S01. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/services/suggested-question.service.ts` |
| OWASP | A01 · AC-SEC-CUS-10-02 · The question list is read inside the caller's tenant only |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS04-002-J01, TC-CUS04-002-J02, TC-CUS04-002-S01). The security test TC-CUS04-002-S01 of AC-SEC-CUS-10-02 passes, and `@owasp A01 AC-SEC-CUS-10-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-002-IN-01 SuggestedQuestionApiSpec

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/tests/api/suggested-question.api.spec.ts` (new). Test file: `backend/tests/api/suggested-question.api.spec.spec.ts`. |
| Classes and methods | SuggestedQuestionApiSpec: run |
| What to do | `run`:<br>1. A page of published questions with a video; the next cursor, the total and the topics come back; the first buttons of API-AST-01 are left out.<br>2. A page size above 100 or a search above 50 characters is refused with a 422; another tenant's questions are never listed.<br>3. A list of 4, 100 and 400 questions comes back a page at a time. |
| Depends on | none (can start at once) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-CUS04-002. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/tests/api/suggested-question.api.spec.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS04-002-BE-01 | AC-US-CUS04-002-01, {blue}AC-US-CUS04-002-02, AC-US-CUS04-002-04 | TC-CUS04-002-P01, TC-CUS04-002-P02, TC-CUS04-002-S02, TC-CUS04-002-C02 | `backend/apps/customer-api/src/controllers/assistant/suggested-question.controller.ts` | section 6, slice 2 |
| ST-CUS04-002-BE-02 | - | - | `backend/apps/customer-api/src/dtos/assistant/suggested-question-query.dto.ts` | section 6, slice 2 |
| ST-CUS04-002-BE-03 | - | - | `backend/apps/customer-api/src/dtos/assistant/suggested-question-response.dto.ts` | section 6, slice 2 |
| ST-CUS04-002-BE-04 | - | - | `backend/apps/customer-api/src/transformer/suggested-question.transformer.ts` | section 6, slice 2 |
| ST-CUS04-002-BE-05 | AC-US-CUS04-002-01, {blue}AC-US-CUS04-002-02, AC-US-CUS04-002-03 | TC-CUS04-002-J01, TC-CUS04-002-J02, TC-CUS04-002-S01 | `backend/libs/assistant/src/services/suggested-question.service.ts` | section 6, slice 2 |
| ST-CUS04-002-IN-01 | - | - | `backend/tests/api/suggested-question.api.spec.ts` | section 6, slice 2 |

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
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-04-avatar-card-window-v0.1.md, the story and the pseudo-code. |
