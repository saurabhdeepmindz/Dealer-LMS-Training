# Sub-tasks · US-CUS04-003 Platform takes a typed question, checks it and passes it to the chat component

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS04-003** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS04-003 Platform takes a typed question, checks it and passes it to the chat component |
| Epic | EPIC-CUS-04 (Avatar card and conversation window) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-CUS-04-avatar-card-window-v0.1.md, slice 3; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 9 |
| Acceptance criteria | 13 (5 security) |
| Contracts | API-AST-03 |
| Items decided later (TBD) | TBD-CUS04-01, TBD-CUS04-02, TBD-CUS04-04, TBD-CUS04-05 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| {blue}AC-US-CUS04-003-01{/blue} | AC-CUS-10-16 | {blue}Given the customer asks by text in English, Hindi or Hinglish, when the question is received, then it is accepted and passed on with the language of the screen; the chat component returns the answer in the customer's language.{/blue} | TC-CUS04-003-J01 | TC-CUS04-003-P01 | ST-CUS04-003-BE-01, ST-CUS04-003-BE-05 |
| AC-US-CUS04-003-02 | AC-CUS-10-17 | Given a question has been sent, when a second question arrives in the same session before the first is answered, then it is refused (conflict) and the first stays in progress. | TC-CUS04-003-J02 | TC-CUS04-003-P02 | ST-CUS04-003-BE-01, ST-CUS04-003-BE-05 |
| AC-US-CUS04-003-03 | AC-CUS-10-34 | Given the customer sends an empty text box, when the question is received, then nothing is passed on as a question and the answer kind is empty. | TC-CUS04-003-J03 | TC-CUS04-003-P03 | ST-CUS04-003-BE-01, ST-CUS04-003-BE-05 |
| AC-US-CUS04-003-04 | AC-CUS-10-35 | Given the words are in a language the programme does not offer or are not words, when the question is checked, then the answer kind is wrong-language or unreadable and the message names English and Hindi. | TC-CUS04-003-J04 | TC-CUS04-003-P04 | ST-CUS04-003-BE-01, ST-CUS04-003-BE-05 |
| AC-US-CUS04-003-05 | AC-CUS-10-36 | Given a typed question longer than the tenant's character limit, when it is received, then it is refused naming the field and nothing is answered. | TC-CUS04-003-J05 | TC-CUS04-003-P05 | ST-CUS04-003-BE-01, ST-CUS04-003-BE-05 |
| AC-US-CUS04-003-06 | AC-CUS-10-39 | Given rude or unsafe wording, when it is checked, then the answer is a calm reply that does not repeat the words; after the tenant's number of such messages in the session the answer is the going-back-to-road-safety message with the suggested questions. | TC-CUS04-003-J06 | TC-CUS04-003-P06 | ST-CUS04-003-BE-01, ST-CUS04-003-BE-05 |
| AC-US-CUS04-003-07 | AC-CUS-10-40 | Given outside questions in a row at the tenant's number, when the next refusal would come, then the answer gives examples of what the assistant can help with, as questions the customer can tap. | TC-CUS04-003-J07 | TC-CUS04-003-P07 | ST-CUS04-003-BE-01, ST-CUS04-003-BE-05 |
| AC-US-CUS04-003-08 | AC-CUS-04-X-08 | Given a question is typed or spoken, when it is checked, then the same rules apply to both. | TC-CUS04-003-J08 | TC-CUS04-003-P08 | ST-CUS04-003-BE-01, ST-CUS04-003-BE-05 |
| AC-US-CUS04-003-09 | AC-SEC-CUS-10-03 | Given a typed question that is empty, longer than the tenant's limit (300 by default) or has a wrong language value, when it is sent to API-AST-03, then the server refuses it with the standard error naming the field and nothing is answered. | TC-CUS04-003-S01 (security) | - | ST-CUS04-003-BE-07 |
| AC-US-CUS04-003-10 | AC-SEC-CUS-10-06 | Given the same question sent twice (double tap, retry), when the second arrives with the same idempotency key, then it has no second effect and no second answer is logged. | TC-CUS04-003-S02 (security) | - | ST-CUS04-003-BE-05 |
| AC-US-CUS04-003-11 | AC-SEC-CUS-10-07 | Given more questions in a minute than the stated rate for one session, when another is sent, then it is limited with the standard error and the window shows the 'try again' message. | TC-CUS04-003-S03 (security) | - | ST-CUS04-003-BE-01 |
| AC-US-CUS04-003-12 | AC-SEC-CUS-10-08 | Given the chat component or a check inside it fails or does not answer, when the platform handles the question, then the question is not answered from the model and the tenant's 'try again' message is shown; nothing unchecked is shown. | TC-CUS04-003-S04 (security) | - | ST-CUS04-003-BE-05 |
| AC-US-CUS04-003-13 | AC-SEC-CUS-10-14 | Given any failure of an assistant operation, when the server answers, then the body is the standard failure body without stack, provider name or path. | TC-CUS04-003-S05 (security) | - | ST-CUS04-003-BE-01 |

| Contract | Contract check | Card |
|---|---|---|
| API-AST-03 | TC-CUS04-003-C03 | ST-CUS04-003-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| CachePort | ST-PLT01-007-BE-05 | ST-CUS04-003-BE-06 |
| FailClosedRunner | ST-PLT01-007-BE-04 | ST-CUS04-003-BE-05 |
| IdempotencyInterceptor | ST-PLT01-005-BE-03 | ST-CUS04-003-BE-01, ST-CUS04-003-BE-05 |
| MaskedLogger | ST-PLT01-011-BE-03 | ST-CUS04-003-BE-05 |
| RateLimitGuard | ST-PLT01-007-BE-02 | ST-CUS04-003-BE-01 |
| ResponseMapper | ST-PLT01-011-BE-04 | ST-CUS04-003-BE-04 |
| StandardErrorFilter | ST-PLT01-011-BE-06 | ST-CUS04-003-BE-01 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-CUS04-003-BE-01, ST-CUS04-003-BE-02, ST-CUS04-003-BE-03 |
| TenantContext | ST-PLT01-001-BE-09 | ST-CUS04-003-BE-05 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| AssistantLimits | ST-CUS04-001-BE-07 | ST-CUS04-003-BE-07 |
| AnswerRecordingService | ST-CUS04-007-BE-01 | ST-CUS04-003-BE-05 |
| ChatResultValidator | ST-CUS04-015-BE-02 | ST-CUS04-003-BE-05 |
| ChatAnswerMapper | ST-CUS04-015-BE-03 | ST-CUS04-003-BE-05 |

## 4. Work order (test first)

Start with card ST-CUS04-003-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS04-003-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS04-003-BE-08 | supporting unit test | QuestionInProgressException: (409 standard error) |
| 2 | ST-CUS04-003-BE-07 | TC-CUS04-003-S01 | QuestionLimitsPolicy: assertLength, assertLanguage |
| 3 | ST-CUS04-003-BE-05 | TC-CUS04-003-J01, TC-CUS04-003-J02, TC-CUS04-003-J03, TC-CUS04-003-J04, TC-CUS04-003-J05, TC-CUS04-003-J06, TC-CUS04-003-J07, TC-CUS04-003-J08, TC-CUS04-003-S02, TC-CUS04-003-S04 | QuestionIntakeService: askTyped, handleText |
| 4 | ST-CUS04-003-BE-06 | supporting unit test | QuestionStateStore: begin, finish, countOutside, countRude |
| 5 | ST-CUS04-003-BE-02 | supporting unit test | AskTextRequestDto: (dto: text, language, Idempotency-Key header) |
| 6 | ST-CUS04-003-BE-03 | supporting unit test | AskTextResponseDto: (dto: answer kind, text, video id, label, message) |
| 7 | ST-CUS04-003-BE-04 | supporting unit test | AskTextTransformer: toResponse |
| 8 | ST-CUS04-003-BE-01 | TC-CUS04-003-P01, TC-CUS04-003-P02, TC-CUS04-003-P03, TC-CUS04-003-P04, TC-CUS04-003-P05, TC-CUS04-003-P06, TC-CUS04-003-P07, TC-CUS04-003-P08, TC-CUS04-003-S03, TC-CUS04-003-S05, TC-CUS04-003-C03 | AskTextController: ask |
| 9 | ST-CUS04-003-IN-01 | supporting unit test | AskTextApiSpec: run |

## 5. The sub-tasks

### ST-CUS04-003-BE-01 AskTextController

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/customer-api/src/controllers/assistant/ask-text.controller.ts` (new). Test file: `backend/apps/customer-api/src/controllers/assistant/ask-text.controller.spec.ts`. |
| Classes and methods | AskTextController: ask |
| What to do | **Call RateLimitGuard** (LLD-EPIC-PLT-01, ST-PLT01-007-BE-02) for control A04; do not rebuild it.<br>**Call StandardErrorFilter** (LLD-EPIC-PLT-01, ST-PLT01-011-BE-06) for control A05; do not rebuild it.<br>`ask`:<br>1. Guards run first; RateLimitGuard limits the questions in a minute for one session and the window shows the try-again message of the tenant.<br>2. IdempotencyInterceptor handles the key.<br>3. StrictValidationPipe checks the DTO.<br>4. One call to QuestionIntakeService.askTyped.<br>5. Failures go to StandardErrorFilter.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | QuestionIntakeService.askTyped (ST-CUS04-003-BE-05); RateLimitGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-007-BE-02); IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); StandardErrorFilter.catch (LLD-EPIC-PLT-01, ST-PLT01-011-BE-06); StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01); AskTextRequestDto (ST-CUS04-003-BE-02); AskTextResponseDto (ST-CUS04-003-BE-03); AskTextTransformer (ST-CUS04-003-BE-04) |
| Test first | Cases TC-CUS04-003-C03, TC-CUS04-003-P01, TC-CUS04-003-P02, TC-CUS04-003-P03, TC-CUS04-003-P04, TC-CUS04-003-P05, TC-CUS04-003-P06, TC-CUS04-003-P07, TC-CUS04-003-P08, TC-CUS04-003-S03, TC-CUS04-003-S05. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/controllers/assistant/ask-text.controller.ts` |
| OWASP | A04, A05 · AC-SEC-CUS-10-07; AC-SEC-CUS-10-14 · Questions above the stated rate in a minute are limited; A failure answers with the standard body |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS04-003-C03, TC-CUS04-003-P01, TC-CUS04-003-P02, TC-CUS04-003-P03, TC-CUS04-003-P04, TC-CUS04-003-P05, TC-CUS04-003-P06, TC-CUS04-003-P07, TC-CUS04-003-P08, TC-CUS04-003-S03, TC-CUS04-003-S05). The security test TC-CUS04-003-S03 of AC-SEC-CUS-10-07 passes, and `@owasp A04 AC-SEC-CUS-10-07` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS04-003-S05 of AC-SEC-CUS-10-14 passes, and `@owasp A05 AC-SEC-CUS-10-14` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-003-BE-02 AskTextRequestDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/customer-api/src/dtos/assistant/ask-text-request.dto.ts` (new). Test file: `backend/apps/customer-api/src/dtos/assistant/ask-text-request.dto.spec.ts`. |
| Classes and methods | AskTextRequestDto: (dto: text, language, Idempotency-Key header) |
| What to do | 1. LLD says: (dto: text, language, Idempotency-Key header)<br>2. The fields of API-AST-03 (name, type, required, rule):<br>3. field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for each action; a repeat returns the first result with no second effect<br>4. field text : string, 1 to the tenant limit (300 by default) : required yes : Plain text<br>5. field language : en / hi : required yes : The language of the screen<br>6. field chipId : string or null : required no : Set when the customer tapped a suggested question<br>7. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-CUS04-003. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/dtos/assistant/ask-text-request.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-003-BE-03 AskTextResponseDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/customer-api/src/dtos/assistant/ask-text-response.dto.ts` (new). Test file: `backend/apps/customer-api/src/dtos/assistant/ask-text-response.dto.spec.ts`. |
| Classes and methods | AskTextResponseDto: (dto: answer kind, text, video id, label, message) |
| What to do | 1. LLD says: (dto: answer kind, text, video id, label, message)<br>2. The fields of API-AST-03 (name, type, required, rule):<br>3. field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for each action; a repeat returns the first result with no second effect<br>4. field text : string, 1 to the tenant limit (300 by default) : required yes : Plain text<br>5. field language : en / hi : required yes : The language of the screen<br>6. field chipId : string or null : required no : Set when the customer tapped a suggested question<br>7. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-CUS04-003. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/dtos/assistant/ask-text-response.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-003-BE-04 AskTextTransformer

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/apps/customer-api/src/transformer/ask-text.transformer.ts` (new). Test file: `backend/apps/customer-api/src/transformer/ask-text.transformer.spec.ts`. |
| Classes and methods | AskTextTransformer: toResponse |
| What to do | `toResponse`:<br>1. Return only what the contract answers: 200 {data:{kind: approved / model / outside-guardrails / empty / too-long / unreadable / rude / needs-a-person / wrong-language, text, label, videoAddress, messageKey}} (the shape of the contract file)<br>2. Leave out every secret and every personal field (ResponseMapper rules); no stored value is copied as it is. |
| Depends on | ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) |
| Test first | Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. No case id of its own: it carries US-CUS04-003. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/transformer/ask-text.transformer.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-003-BE-05 QuestionIntakeService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/assistant/src/services/question-intake.service.ts` (new). Test file: `backend/libs/assistant/src/services/question-intake.service.spec.ts`. |
| Classes and methods | QuestionIntakeService: askTyped, handleText |
| What to do | **Call IdempotencyInterceptor** (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03) for control A04; do not rebuild it.<br>**Call FailClosedRunner** (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04) for control A04; do not rebuild it.<br>`askTyped`:<br>1. Take the tenant from TenantContext.requireTenant and the session's customer; never from the request body.<br>2. Hand the text and the language to handleText; return its answer unchanged.<br>3. A repeated Idempotency-Key returns the first result with no second effect (IdempotencyInterceptor).<br>`handleText`:<br>1. QuestionLimitsPolicy.assertLength and assertLanguage refuse an empty text, a text above the tenant limit (300 by default) or a language other than en or hi, naming the field; nothing is answered.<br>2. QuestionStateStore.begin sets the in-progress flag; when it is already set throw QuestionInProgressException (409).<br>3. A repeated key returns the first result with no second effect and no second answer is logged (IdempotencyInterceptor).<br>4. Call ConversationPort.ask under FailClosedRunner.run.<br>5. ChatResultValidator.assertComplete and ChatAnswerMapper.toWindowAnswer (slice 15) map the result to the tenant's own wording and update the rude and outside counters.<br>6. AnswerRecordingService.afterAnswer (slice 7).<br>7. QuestionStateStore.finish.<br>8. When the chat or a check inside it fails or does not answer, return the tenant's try-again message (503); nothing unchecked is shown.<br>9. Log nothing personal (MaskedLogger). |
| Depends on | QuestionLimitsPolicy.assertLength (ST-CUS04-003-BE-07); QuestionStateStore.begin (ST-CUS04-003-BE-06); ConversationPort.ask (owner epic or framework; use the stand-in port until it exists); ChatResultValidator.assertComplete (ST-CUS04-015-BE-02); ChatAnswerMapper.toWindowAnswer (ST-CUS04-015-BE-03); AnswerRecordingService.afterAnswer (ST-CUS04-007-BE-01); FailClosedRunner.run (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04); MaskedLogger.log (LLD-EPIC-PLT-01, ST-PLT01-011-BE-03); TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); IdempotencyInterceptor (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); QuestionInProgressException (ST-CUS04-003-BE-08) |
| Test first | Cases TC-CUS04-003-J01, TC-CUS04-003-J02, TC-CUS04-003-J03, TC-CUS04-003-J04, TC-CUS04-003-J05, TC-CUS04-003-J06, TC-CUS04-003-J07, TC-CUS04-003-J08, TC-CUS04-003-S02, TC-CUS04-003-S04. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/services/question-intake.service.ts` |
| OWASP | A04 · AC-SEC-CUS-10-06; AC-SEC-CUS-10-08 · The same question with the same key has no second effect and no second log; When the chat fails or does not answer, nothing unchecked is shown; the try-again message is returned |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS04-003-J01, TC-CUS04-003-J02, TC-CUS04-003-J03, TC-CUS04-003-J04, TC-CUS04-003-J05, TC-CUS04-003-J06, TC-CUS04-003-J07, TC-CUS04-003-J08, TC-CUS04-003-S02, TC-CUS04-003-S04). The security test TC-CUS04-003-S02 of AC-SEC-CUS-10-06 passes, and `@owasp A04 AC-SEC-CUS-10-06` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS04-003-S04 of AC-SEC-CUS-10-08 passes, and `@owasp A04 AC-SEC-CUS-10-08` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-003-BE-06 QuestionStateStore

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/assistant/src/services/question-state.service.ts` (new). Test file: `backend/libs/assistant/src/services/question-state.service.spec.ts`. |
| Classes and methods | QuestionStateStore: begin, finish, countOutside, countRude |
| What to do | `begin`:<br>1. Set the in-progress flag in CachePort only if it is absent (set if absent); when it is already set, throw QuestionInProgressException (409).<br>2. The key is built from the session id and holds no question text.<br>`finish`: Delete the in-progress flag for the session, also when the answer failed (call it in a finally step).<br>`countOutside`:<br>1. Add one to the session's outside count; when it reaches the tenant limit (2 by default) return that the person-needed message is due.<br>2. The count lives only as long as the session.<br>`countRude`:<br>1. Add one to the session's rude count; when it reaches the tenant limit (3 by default) return that the person-needed message is due.<br>2. The count lives only as long as the session. |
| Depends on | CachePort (LLD-EPIC-PLT-01, ST-PLT01-007-BE-05); QuestionInProgressException (ST-CUS04-003-BE-08) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS04-003. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/services/question-state.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-003-BE-07 QuestionLimitsPolicy

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/assistant/src/policies/question-limits.policy.ts` (new). Test file: `backend/libs/assistant/src/policies/question-limits.policy.spec.ts`. |
| Classes and methods | QuestionLimitsPolicy: assertLength, assertLanguage |
| What to do | **Call StrictValidationPipe, ValidationFailedException** (LLD-EPIC-PLT-01) for control A03; do not rebuild it.<br>`assertLength`:<br>1. Refuse an empty text and a text above the tenant limit (300 characters by default, read from AssistantLimits) with a 422 naming the field.<br>2. Nothing is answered and nothing is stored when the text is refused.<br>`assertLanguage`: Accept 'en' or 'hi' only (Hinglish typed text is understood under English or Hindi: TBD-CUS04-05); refuse anything else with a 422 naming the field. |
| Depends on | AssistantLimits (ST-CUS04-001-BE-07) |
| Test first | Cases TC-CUS04-003-S01. Unit test: each rule at its limit, one below and one above. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/policies/question-limits.policy.ts` |
| OWASP | A03 · AC-SEC-CUS-10-03 · An empty, too long or wrong-language question is refused naming the field |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS04-003-S01). The security test TC-CUS04-003-S01 of AC-SEC-CUS-10-03 passes, and `@owasp A03 AC-SEC-CUS-10-03` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-003-BE-08 QuestionInProgressException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/assistant/src/errors/question-in-progress.exception.ts` (new). Test file: `backend/libs/assistant/src/errors/question-in-progress.exception.spec.ts`. |
| Classes and methods | QuestionInProgressException: (409 standard error) |
| What to do | 1. LLD says: (409 standard error)<br>2. Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CUS04-003. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/errors/question-in-progress.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-003-IN-01 AskTextApiSpec

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/tests/api/ask-text.api.spec.ts` (new). Test file: `backend/tests/api/ask-text.api.spec.spec.ts`. |
| Classes and methods | AskTextApiSpec: run |
| What to do | `run`:<br>1. An approved answer, a model answer, an outside question, a rude message, an empty text, a text above the limit and a language other than en or hi each give the tenant's own wording; the refusals name the field.<br>2. A second question while one is in progress gives 409; a repeated key gives the first result and one log entry.<br>3. A failing or late chat gives 503 with the tenant's try-again message and nothing unchecked; a flood gives 429. |
| Depends on | none (can start at once) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-CUS04-003. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/tests/api/ask-text.api.spec.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS04-003-BE-01 | {blue}AC-US-CUS04-003-01, AC-US-CUS04-003-02, AC-US-CUS04-003-03, AC-US-CUS04-003-04, AC-US-CUS04-003-05, AC-US-CUS04-003-06, AC-US-CUS04-003-07, AC-US-CUS04-003-08, AC-US-CUS04-003-11, AC-US-CUS04-003-13 | TC-CUS04-003-P01, TC-CUS04-003-P02, TC-CUS04-003-P03, TC-CUS04-003-P04, TC-CUS04-003-P05, TC-CUS04-003-P06, TC-CUS04-003-P07, TC-CUS04-003-P08, TC-CUS04-003-S03, TC-CUS04-003-S05, TC-CUS04-003-C03 | `backend/apps/customer-api/src/controllers/assistant/ask-text.controller.ts` | section 6, slice 3 |
| ST-CUS04-003-BE-02 | - | - | `backend/apps/customer-api/src/dtos/assistant/ask-text-request.dto.ts` | section 6, slice 3 |
| ST-CUS04-003-BE-03 | - | - | `backend/apps/customer-api/src/dtos/assistant/ask-text-response.dto.ts` | section 6, slice 3 |
| ST-CUS04-003-BE-04 | - | - | `backend/apps/customer-api/src/transformer/ask-text.transformer.ts` | section 6, slice 3 |
| ST-CUS04-003-BE-05 | {blue}AC-US-CUS04-003-01, AC-US-CUS04-003-02, AC-US-CUS04-003-03, AC-US-CUS04-003-04, AC-US-CUS04-003-05, AC-US-CUS04-003-06, AC-US-CUS04-003-07, AC-US-CUS04-003-08, AC-US-CUS04-003-10, AC-US-CUS04-003-12 | TC-CUS04-003-J01, TC-CUS04-003-J02, TC-CUS04-003-J03, TC-CUS04-003-J04, TC-CUS04-003-J05, TC-CUS04-003-J06, TC-CUS04-003-J07, TC-CUS04-003-J08, TC-CUS04-003-S02, TC-CUS04-003-S04 | `backend/libs/assistant/src/services/question-intake.service.ts` | section 6, slice 3 |
| ST-CUS04-003-BE-06 | - | - | `backend/libs/assistant/src/services/question-state.service.ts` | section 6, slice 3 |
| ST-CUS04-003-BE-07 | AC-US-CUS04-003-09 | TC-CUS04-003-S01 | `backend/libs/assistant/src/policies/question-limits.policy.ts` | section 6, slice 3 |
| ST-CUS04-003-BE-08 | - | - | `backend/libs/assistant/src/errors/question-in-progress.exception.ts` | section 6, slice 3 |
| ST-CUS04-003-IN-01 | - | - | `backend/tests/api/ask-text.api.spec.ts` | section 6, slice 3 |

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
| TBD-CUS04-01/TBD-CUS04-02/TBD-CUS04-04/TBD-CUS04-05 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-04-avatar-card-window-v0.1.md, the story and the pseudo-code. |
