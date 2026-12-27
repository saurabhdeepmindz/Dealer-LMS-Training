# Sub-tasks · US-CUS04-001 Platform opens the conversation window with the assistant's face, welcome and suggested questions

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS04-001** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS04-001 Platform opens the conversation window with the assistant's face, welcome and suggested questions |
| Epic | EPIC-CUS-04 (Avatar card and conversation window) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-CUS-04-avatar-card-window-v0.1.md, slice 1; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 13 |
| Acceptance criteria | 9 (3 security) |
| Contracts | API-AST-01 |
| Items decided later (TBD) | TBD-CUS04-03 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS04-001-01 | AC-CUS-10-02 | Given a signed-in customer taps the Ask button, when the window is opened (API-AST-01), then the answer holds the assistant's name, picture and label, the welcome message in the customer's language, the suggested questions and the limits. | TC-CUS04-001-J01 | TC-CUS04-001-P01 | ST-CUS04-001-BE-01, ST-CUS04-001-BE-05 |
| AC-US-CUS04-001-02 | AC-CUS-10-04 | Given the window is open, when it shows, then the avatar frame shows the tenant's assistant name, picture and the label 'AI assistant'; when the tenant has supplied no picture, the default friendly character (Mitra) is shown. | TC-CUS04-001-J02 | TC-CUS04-001-P02 | ST-CUS04-001-BE-01, ST-CUS04-001-BE-05 |
| AC-US-CUS04-001-03 | AC-CUS-10-05 | Given a tenant has chosen a look and voice from the catalogue, when the window opens, then that avatar is shown; Phase 1 uses an illustrated character. | TC-CUS04-001-J03 | TC-CUS04-001-P03 | ST-CUS04-001-BE-01, ST-CUS04-001-BE-05 |
| AC-US-CUS04-001-04 | AC-CUS-10-09 | Given the tenant setting for the number of suggested questions (3 to 8, default 6), when the window is opened, then the answer carries only that many buttons and tells how many more there are. | TC-CUS04-001-J04 | TC-CUS04-001-P04 | ST-CUS04-001-BE-01, ST-CUS04-001-BE-05 |
| AC-US-CUS04-001-05 | AC-CUS-10-14 | Given the avatar was swapped, when the window opens, then it works the same way and the content, scores and records are not changed (see also the platform criterion on swapping). | TC-CUS04-001-J05 | TC-CUS04-001-P05 | ST-CUS04-001-BE-01, ST-CUS04-001-BE-05 |
| AC-US-CUS04-001-06 | AC-CUS-04-X-01 | Given a tenant changes its avatar (look or voice) in the catalogue, when customers use the window, then the content, scores and records are unchanged. | TC-CUS04-001-J06 | TC-CUS04-001-P06 | ST-CUS04-001-BE-01, ST-CUS04-001-BE-05 |
| AC-US-CUS04-001-07 | AC-SEC-CUS-10-01 | Given a caller without a signed-in customer session, when they call any assistant operation (API-AST-01 to API-AST-06), then the server refuses with the standard error and writes a security-log entry. | TC-CUS04-001-S01 (security) | - | ST-CUS04-001-BE-01 |
| AC-US-CUS04-001-08 | AC-SEC-CUS-10-02 | Given a signed-in customer of one tenant, when they change an id in an assistant request (suggested question, answer id for the video address), then another tenant's question or video address is not returned. | TC-CUS04-001-S02 (security) | - | ST-CUS04-001-BE-05 |
| AC-US-CUS04-001-09 | AC-SEC-CUS-10-14 | Given any failure of an assistant operation, when the server answers, then the body is the standard failure body without stack, provider name or path. | TC-CUS04-001-S03 (security) | - | ST-CUS04-001-BE-01 |

| Contract | Contract check | Card |
|---|---|---|
| API-AST-01 | TC-CUS04-001-C01 | ST-CUS04-001-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| IdempotencyInterceptor | ST-PLT01-005-BE-03 | ST-CUS04-001-BE-01 |
| ResponseMapper | ST-PLT01-011-BE-04 | ST-CUS04-001-BE-04 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-CUS04-001-BE-01 |
| SecurityEventEmitter | ST-PLT01-013-BE-01 | ST-CUS04-001-BE-05 |
| SessionGuard | ST-PLT01-010-BE-08 | ST-CUS04-001-BE-01 |
| StandardErrorFilter | ST-PLT01-011-BE-06 | ST-CUS04-001-BE-01 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-CUS04-001-BE-01, ST-CUS04-001-BE-02, ST-CUS04-001-BE-03 |
| TenantContext | ST-PLT01-001-BE-09 | ST-CUS04-001-BE-05 |

## 4. Work order (test first)

Start with card ST-CUS04-001-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS04-001-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS04-001-BE-12 | supporting unit test | SettingsMissingException: (signal: defaults used, alarm raised) |
| 2 | ST-CUS04-001-BE-08 | supporting unit test | AssistantSettingsPort: read |
| 3 | ST-CUS04-001-BE-10 | supporting unit test | ApprovedQuestionSourcePort: firstChosen, page |
| 4 | ST-CUS04-001-BE-09 | supporting unit test | InMemoryAssistantSettings: read, seed |
| 5 | ST-CUS04-001-BE-11 | supporting unit test | InMemoryApprovedQuestions: firstChosen, page, seed |
| 6 | ST-CUS04-001-BE-05 | TC-CUS04-001-J01, TC-CUS04-001-J02, TC-CUS04-001-J03, TC-CUS04-001-J04, TC-CUS04-001-J05, TC-CUS04-001-J06, TC-CUS04-001-S02 | AssistantWindowService: open, limitsFor |
| 7 | ST-CUS04-001-BE-06 | supporting unit test | DefaultCharacter: forTenant |
| 8 | ST-CUS04-001-BE-07 | supporting unit test | AssistantLimits: (interface: characters, rude, outside, listening seconds, wait times) |
| 9 | ST-CUS04-001-BE-02 | supporting unit test | AssistantWindowRequestDto: (dto: language, Idempotency-Key header) |
| 10 | ST-CUS04-001-BE-03 | supporting unit test | AssistantWindowResponseDto: (dto: name, picture, label, welcome, suggested, limits) |
| 11 | ST-CUS04-001-BE-04 | supporting unit test | AssistantWindowTransformer: toResponse |
| 12 | ST-CUS04-001-BE-01 | TC-CUS04-001-P01, TC-CUS04-001-P02, TC-CUS04-001-P03, TC-CUS04-001-P04, TC-CUS04-001-P05, TC-CUS04-001-P06, TC-CUS04-001-S01, TC-CUS04-001-S03, TC-CUS04-001-C01 | AssistantWindowController: open |
| 13 | ST-CUS04-001-IN-01 | supporting unit test | AssistantWindowApiSpec: run |

## 5. The sub-tasks

### ST-CUS04-001-BE-01 AssistantWindowController

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/customer-api/src/controllers/assistant/assistant-window.controller.ts` (new). Test file: `backend/apps/customer-api/src/controllers/assistant/assistant-window.controller.spec.ts`. |
| Classes and methods | AssistantWindowController: open |
| What to do | **Call RouteGuard, SessionGuard** (LLD-EPIC-PLT-01) for control A01; do not rebuild it.<br>**Call StandardErrorFilter** (LLD-EPIC-PLT-01, ST-PLT01-011-BE-06) for control A05; do not rebuild it.<br>`open`:<br>1. Guards run first: RouteGuard needs the Customer permission, SessionGuard a valid session; a caller with no session is refused with the standard error and a security-log entry (same for every assistant operation, API-AST-01 to 06).<br>2. IdempotencyInterceptor handles the key (16 to 64 characters).<br>3. StrictValidationPipe checks the language (en or hi).<br>4. One call to AssistantWindowService.open.<br>5. Any failure goes to StandardErrorFilter: the standard body with no stack, provider name or path.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | AssistantWindowService.open (ST-CUS04-001-BE-05); RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); SessionGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-010-BE-08); IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); StrictValidationPipe.transform (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01); StandardErrorFilter.catch (LLD-EPIC-PLT-01, ST-PLT01-011-BE-06); AssistantWindowRequestDto (ST-CUS04-001-BE-02); AssistantWindowResponseDto (ST-CUS04-001-BE-03); AssistantWindowTransformer (ST-CUS04-001-BE-04) |
| Test first | Cases TC-CUS04-001-C01, TC-CUS04-001-P01, TC-CUS04-001-P02, TC-CUS04-001-P03, TC-CUS04-001-P04, TC-CUS04-001-P05, TC-CUS04-001-P06, TC-CUS04-001-S01, TC-CUS04-001-S03. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/controllers/assistant/assistant-window.controller.ts` |
| OWASP | A01, A05 · AC-SEC-CUS-10-01; AC-SEC-CUS-10-14 · Every assistant operation is refused without a customer session, and the refusal is logged; A failure answers with the standard body, no stack, provider name or path |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS04-001-C01, TC-CUS04-001-P01, TC-CUS04-001-P02, TC-CUS04-001-P03, TC-CUS04-001-P04, TC-CUS04-001-P05, TC-CUS04-001-P06, TC-CUS04-001-S01, TC-CUS04-001-S03). The security test TC-CUS04-001-S01 of AC-SEC-CUS-10-01 passes, and `@owasp A01 AC-SEC-CUS-10-01` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS04-001-S03 of AC-SEC-CUS-10-14 passes, and `@owasp A05 AC-SEC-CUS-10-14` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-001-BE-02 AssistantWindowRequestDto

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/customer-api/src/dtos/assistant/assistant-window-request.dto.ts` (new). Test file: `backend/apps/customer-api/src/dtos/assistant/assistant-window-request.dto.spec.ts`. |
| Classes and methods | AssistantWindowRequestDto: (dto: language, Idempotency-Key header) |
| What to do | 1. LLD says: (dto: language, Idempotency-Key header)<br>2. The fields of API-AST-01 (name, type, required, rule):<br>3. field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for each action; a repeat returns the first result with no second effect<br>4. field language : en / hi : required no : Defaults to the customer's saved language<br>5. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-CUS04-001. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/dtos/assistant/assistant-window-request.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-001-BE-03 AssistantWindowResponseDto

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/customer-api/src/dtos/assistant/assistant-window-response.dto.ts` (new). Test file: `backend/apps/customer-api/src/dtos/assistant/assistant-window-response.dto.spec.ts`. |
| Classes and methods | AssistantWindowResponseDto: (dto: name, picture, label, welcome, suggested, limits) |
| What to do | 1. LLD says: (dto: name, picture, label, welcome, suggested, limits)<br>2. The fields of API-AST-01 (name, type, required, rule):<br>3. field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for each action; a repeat returns the first result with no second effect<br>4. field language : en / hi : required no : Defaults to the customer's saved language<br>5. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-CUS04-001. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/dtos/assistant/assistant-window-response.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-001-BE-04 AssistantWindowTransformer

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/apps/customer-api/src/transformer/assistant-window.transformer.ts` (new). Test file: `backend/apps/customer-api/src/transformer/assistant-window.transformer.spec.ts`. |
| Classes and methods | AssistantWindowTransformer: toResponse |
| What to do | `toResponse`:<br>1. Return only what the contract answers: 200 {data:{assistant:{name, pictureAddress, label, isDefaultCharacter}, welcome:{text, language}, suggested:[{chipId, text}], suggestedButtons, moreCount, limits:{maxChars, maxSpeechSeconds, voiceMinutes, fallbackOn}}} (suggested shape; the contract file leaves data open)<br>2. Leave out every secret and every personal field (ResponseMapper rules); no stored value is copied as it is. |
| Depends on | ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) |
| Test first | Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. No case id of its own: it carries US-CUS04-001. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/transformer/assistant-window.transformer.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-001-BE-05 AssistantWindowService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/assistant/src/services/assistant-window.service.ts` (new). Test file: `backend/libs/assistant/src/services/assistant-window.service.spec.ts`. |
| Classes and methods | AssistantWindowService: open, limitsFor |
| What to do | **Call TenantContext, BaseModel** (LLD-EPIC-PLT-01) for control A01; do not rebuild it.<br>`open`:<br>1. Take the tenant from TenantContext.requireTenant; a settings or question read is always inside that tenant, so another tenant's question or video is never returned.<br>2. Read the settings through AssistantSettingsPort.read; when missing use DefaultCharacter.forTenant and raise SecurityEventEmitter.emit (alarm).<br>3. Read the chosen suggested questions that have a video, cut to the setting (ApprovedQuestionSourcePort.firstChosen).<br>4. Build the welcome message and the limits.<br>5. The label "AI assistant" is always returned.<br>6. Return.<br>`limitsFor`:<br>1. Read the tenant limits through AssistantSettingsPort.read: question length (300 by default), rude messages (3), outside questions (2), listening seconds, waiting times.<br>2. Fill every missing value from the defaults; the screen never types these numbers itself.<br>3. Return one AssistantLimits value; it holds no personal field. |
| Depends on | AssistantSettingsPort.read (ST-CUS04-001-BE-08); ApprovedQuestionSourcePort.firstChosen (ST-CUS04-001-BE-10); DefaultCharacter.forTenant (ST-CUS04-001-BE-06); TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); SecurityEventEmitter.emit (LLD-EPIC-PLT-01, ST-PLT01-013-BE-01); AssistantLimits (ST-CUS04-001-BE-07) |
| Test first | Cases TC-CUS04-001-J01, TC-CUS04-001-J02, TC-CUS04-001-J03, TC-CUS04-001-J04, TC-CUS04-001-J05, TC-CUS04-001-J06, TC-CUS04-001-S02. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/services/assistant-window.service.ts` |
| OWASP | A01 · AC-SEC-CUS-10-02 · Another tenant's question or video address is never returned |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS04-001-J01, TC-CUS04-001-J02, TC-CUS04-001-J03, TC-CUS04-001-J04, TC-CUS04-001-J05, TC-CUS04-001-J06, TC-CUS04-001-S02). The security test TC-CUS04-001-S02 of AC-SEC-CUS-10-02 passes, and `@owasp A01 AC-SEC-CUS-10-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-001-BE-06 DefaultCharacter

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/assistant/src/services/default-character.service.ts` (new). Test file: `backend/libs/assistant/src/services/default-character.service.spec.ts`. |
| Classes and methods | DefaultCharacter: forTenant |
| What to do | `forTenant`:<br>1. Return the default name, picture and the label 'AI assistant'; the label is always present.<br>2. The avatar stays a swappable part kept apart from content and records; no tenant name is written here. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS04-001. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/services/default-character.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-001-BE-07 AssistantLimits

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/assistant/src/interfaces/assistant-limits.interface.ts` (new). Test file: `backend/libs/assistant/src/interfaces/assistant-limits.interface.spec.ts`. |
| Classes and methods | AssistantLimits: (interface: characters, rude, outside, listening seconds, wait times) |
| What to do | 1. LLD says: (interface: characters, rude, outside, listening seconds, wait times)<br>2. Per the LLD slice 1: (interface: characters, rude, outside, listening seconds, wait times) |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS04-001. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/interfaces/assistant-limits.interface.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-001-BE-08 AssistantSettingsPort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/assistant/src/ports/assistant-settings.port.ts` (new). Test file: `backend/libs/assistant/src/ports/assistant-settings.port.spec.ts`. |
| Classes and methods | AssistantSettingsPort: read |
| What to do | Contract of read: input, answer and refusals as in the register of LLD section 3 (Implemented over TenantSettingsReader.assistant of EPIC-TEN-01; tests use InMemoryAssistantSettings.). |
| Depends on | InMemoryAssistantSettings (ST-CUS04-001-BE-09) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-CUS04-001. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/ports/assistant-settings.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-001-BE-09 InMemoryAssistantSettings

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/assistant/src/ports/assistant-settings.fakes.ts` (new). Test file: `backend/libs/assistant/src/ports/assistant-settings.fakes.spec.ts`. |
| Classes and methods | InMemoryAssistantSettings: read, seed |
| What to do | `read`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`seed`: Fill the stand-in with the values a test wants (tenant, dealer, look ...). |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-CUS04-001. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/ports/assistant-settings.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-001-BE-10 ApprovedQuestionSourcePort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/assistant/src/ports/approved-question-source.port.ts` (new). Test file: `backend/libs/assistant/src/ports/approved-question-source.port.spec.ts`. |
| Classes and methods | ApprovedQuestionSourcePort: firstChosen, page |
| What to do | Contract of firstChosen: input, answer and refusals as in the register of LLD section 3 (Implemented over the approved answers and videos of EPIC-CNT-03 and EPIC-CNT-04; tests use InMemoryApprovedQuestions.).<br>`firstChosen`: Contract of page: input, answer and refusals as in the register of LLD section 3 (Implemented over the approved answers and videos of EPIC-CNT-03 and EPIC-CNT-04; tests use InMemoryApprovedQuestions.). |
| Depends on | InMemoryApprovedQuestions (ST-CUS04-001-BE-11) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-CUS04-001. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/ports/approved-question-source.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-001-BE-11 InMemoryApprovedQuestions

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/assistant/src/ports/approved-question-source.fakes.ts` (new). Test file: `backend/libs/assistant/src/ports/approved-question-source.fakes.spec.ts`. |
| Classes and methods | InMemoryApprovedQuestions: firstChosen, page, seed |
| What to do | `firstChosen`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`page`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`seed`: Fill the stand-in with the values a test wants (tenant, dealer, look ...). |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-CUS04-001. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/ports/approved-question-source.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-001-BE-12 SettingsMissingException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/assistant/src/errors/settings-missing.exception.ts` (new). Test file: `backend/libs/assistant/src/errors/settings-missing.exception.spec.ts`. |
| Classes and methods | SettingsMissingException: (signal: defaults used, alarm raised) |
| What to do | 1. LLD says: (signal: defaults used, alarm raised)<br>2. Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CUS04-001. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/errors/settings-missing.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-001-IN-01 AssistantWindowApiSpec

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/tests/api/assistant-window.api.spec.ts` (new). Test file: `backend/tests/api/assistant-window.api.spec.spec.ts`. |
| Classes and methods | AssistantWindowApiSpec: run |
| What to do | `run`:<br>1. A signed-in customer gets the name, picture, label 'AI assistant', welcome, first suggested questions with a video and the limits.<br>2. No session: refused with the standard error and a security-log entry. A repeated Idempotency-Key gives the first result.<br>3. Missing tenant settings: the default character is used and the alarm is raised. Another tenant's question or video is never returned. |
| Depends on | none (can start at once) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-CUS04-001. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/tests/api/assistant-window.api.spec.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS04-001-BE-01 | AC-US-CUS04-001-01, AC-US-CUS04-001-02, AC-US-CUS04-001-03, AC-US-CUS04-001-04, AC-US-CUS04-001-05, AC-US-CUS04-001-06, AC-US-CUS04-001-07, AC-US-CUS04-001-09 | TC-CUS04-001-P01, TC-CUS04-001-P02, TC-CUS04-001-P03, TC-CUS04-001-P04, TC-CUS04-001-P05, TC-CUS04-001-P06, TC-CUS04-001-S01, TC-CUS04-001-S03, TC-CUS04-001-C01 | `backend/apps/customer-api/src/controllers/assistant/assistant-window.controller.ts` | section 6, slice 1 |
| ST-CUS04-001-BE-02 | - | - | `backend/apps/customer-api/src/dtos/assistant/assistant-window-request.dto.ts` | section 6, slice 1 |
| ST-CUS04-001-BE-03 | - | - | `backend/apps/customer-api/src/dtos/assistant/assistant-window-response.dto.ts` | section 6, slice 1 |
| ST-CUS04-001-BE-04 | - | - | `backend/apps/customer-api/src/transformer/assistant-window.transformer.ts` | section 6, slice 1 |
| ST-CUS04-001-BE-05 | AC-US-CUS04-001-01, AC-US-CUS04-001-02, AC-US-CUS04-001-03, AC-US-CUS04-001-04, AC-US-CUS04-001-05, AC-US-CUS04-001-06, AC-US-CUS04-001-08 | TC-CUS04-001-J01, TC-CUS04-001-J02, TC-CUS04-001-J03, TC-CUS04-001-J04, TC-CUS04-001-J05, TC-CUS04-001-J06, TC-CUS04-001-S02 | `backend/libs/assistant/src/services/assistant-window.service.ts` | section 6, slice 1 |
| ST-CUS04-001-BE-06 | - | - | `backend/libs/assistant/src/services/default-character.service.ts` | section 6, slice 1 |
| ST-CUS04-001-BE-07 | - | - | `backend/libs/assistant/src/interfaces/assistant-limits.interface.ts` | section 6, slice 1 |
| ST-CUS04-001-BE-08 | - | - | `backend/libs/assistant/src/ports/assistant-settings.port.ts` | section 6, slice 1 |
| ST-CUS04-001-BE-09 | - | - | `backend/libs/assistant/src/ports/assistant-settings.fakes.ts` | section 6, slice 1 |
| ST-CUS04-001-BE-10 | - | - | `backend/libs/assistant/src/ports/approved-question-source.port.ts` | section 6, slice 1 |
| ST-CUS04-001-BE-11 | - | - | `backend/libs/assistant/src/ports/approved-question-source.fakes.ts` | section 6, slice 1 |
| ST-CUS04-001-BE-12 | - | - | `backend/libs/assistant/src/errors/settings-missing.exception.ts` | section 6, slice 1 |
| ST-CUS04-001-IN-01 | - | - | `backend/tests/api/assistant-window.api.spec.ts` | section 6, slice 1 |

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
| TBD-CUS04-03 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-04-avatar-card-window-v0.1.md, the story and the pseudo-code. |
