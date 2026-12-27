# Sub-tasks · US-CUS04-004 Platform takes a spoken question, turns it into text and checks it like a typed one

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS04-004** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS04-004 Platform takes a spoken question, turns it into text and checks it like a typed one |
| Epic | EPIC-CUS-04 (Avatar card and conversation window) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-CUS-04-avatar-card-window-v0.1.md, slice 4; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 8 |
| Acceptance criteria | 6 (2 security) |
| Contracts | API-AST-04 |
| Items decided later (TBD) | TBD-CUS04-06 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS04-004-01 | AC-CUS-10-15 | Given the customer sends a speech clip, when it is turned into text, then the text is returned as the customer's question before the answer, and the clip is discarded. | TC-CUS04-004-J01 | TC-CUS04-004-P01 | ST-CUS04-004-BE-01, ST-CUS04-004-BE-05 |
| AC-US-CUS04-004-02 | AC-CUS-10-30 | Given the question was spoken and is outside the guardrails, when the speech has been turned into text, then the text is shown in the transcript as the customer's question and the same refusal message is shown; the question never reaches the language model. | TC-CUS04-004-J02 | TC-CUS04-004-P02 | ST-CUS04-004-BE-01, ST-CUS04-004-BE-05 |
| AC-US-CUS04-004-03 | AC-CUS-10-33 | Given the speech is empty or unclear, when it is turned into text, then no question is made and the answer kind asks the customer to repeat or type. | TC-CUS04-004-J03 | TC-CUS04-004-P03 | ST-CUS04-004-BE-01, ST-CUS04-004-BE-05 |
| AC-US-CUS04-004-04 | AC-CUS-10-37 | Given a clip longer than the tenant's time limit (30 seconds by default), when it is received, then it is refused, nothing is passed on and the message asks for a shorter question. | TC-CUS04-004-J04 | TC-CUS04-004-P04 | ST-CUS04-004-BE-01, ST-CUS04-004-BE-05 |
| AC-US-CUS04-004-05 | AC-SEC-CUS-10-05 | Given a speech clip that is of the wrong type (by content), longer than 30 seconds or too large, when it is sent to API-AST-04, then it is refused with the standard error (413 for size) and is not kept. | TC-CUS04-004-S01 (security) | - | ST-CUS04-004-BE-06 |
| AC-US-CUS04-004-06 | AC-SEC-CUS-04-X-03 | Given a voice clip is received, when the text has been produced or the call has failed, then the clip is deleted and no voice recording exists in storage, logs or backups (FR-025.3). | TC-CUS04-004-S02 (security) | - | ST-CUS04-004-BE-05 |

| Contract | Contract check | Card |
|---|---|---|
| API-AST-04 | TC-CUS04-004-C04 | ST-CUS04-004-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| FileChecker | ST-PLT01-004-BE-01 | ST-CUS04-004-BE-05, ST-CUS04-004-BE-06 |
| IdempotencyInterceptor | ST-PLT01-005-BE-03 | ST-CUS04-004-BE-01 |
| RequestLimitsPolicy | ST-PLT01-007-BE-03 | ST-CUS04-004-BE-01 |
| ResponseMapper | ST-PLT01-011-BE-04 | ST-CUS04-004-BE-04 |
| StandardErrorFilter | ST-PLT01-011-BE-06 | ST-CUS04-004-BE-01 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-CUS04-004-BE-02, ST-CUS04-004-BE-03 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| QuestionIntakeService | ST-CUS04-003-BE-05 | ST-CUS04-004-BE-05 |
| SpeechCallRunner | ST-CUS04-016-BE-01 | ST-CUS04-004-BE-05 |
| ClipDisposer | ST-CUS04-016-BE-02 | ST-CUS04-004-BE-05 |

## 4. Work order (test first)

Start with card ST-CUS04-004-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS04-004-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS04-004-BE-07 | supporting unit test | SpeechFailedException: (standard error with the try-again message) |
| 2 | ST-CUS04-004-BE-06 | TC-CUS04-004-S01 | SpeechClipPolicy: assertClip |
| 3 | ST-CUS04-004-BE-05 | TC-CUS04-004-J01, TC-CUS04-004-J02, TC-CUS04-004-J03, TC-CUS04-004-J04, TC-CUS04-004-S02 | SpeechIntakeService: ask |
| 4 | ST-CUS04-004-BE-02 | supporting unit test | AskSpeechRequestDto: (dto: clip, language, Idempotency-Key header) |
| 5 | ST-CUS04-004-BE-03 | supporting unit test | AskSpeechResponseDto: (dto: recognised text, answer) |
| 6 | ST-CUS04-004-BE-04 | supporting unit test | AskSpeechTransformer: toResponse |
| 7 | ST-CUS04-004-BE-01 | TC-CUS04-004-P01, TC-CUS04-004-P02, TC-CUS04-004-P03, TC-CUS04-004-P04, TC-CUS04-004-C04 | AskSpeechController: ask |
| 8 | ST-CUS04-004-IN-01 | supporting unit test | AskSpeechApiSpec: run |

## 5. The sub-tasks

### ST-CUS04-004-BE-01 AskSpeechController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/customer-api/src/controllers/assistant/ask-speech.controller.ts` (new). Test file: `backend/apps/customer-api/src/controllers/assistant/ask-speech.controller.spec.ts`. |
| Classes and methods | AskSpeechController: ask |
| What to do | `ask`:<br>1. Guards run first; the body size limit of the app answers 413 before the clip is read into memory.<br>2. IdempotencyInterceptor handles the key.<br>3. One call to SpeechIntakeService.ask.<br>4. Failures go to StandardErrorFilter.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | SpeechIntakeService.ask (ST-CUS04-004-BE-05); RequestLimitsPolicy.assertWithin (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03); IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); StandardErrorFilter.catch (LLD-EPIC-PLT-01, ST-PLT01-011-BE-06); AskSpeechRequestDto (ST-CUS04-004-BE-02); AskSpeechResponseDto (ST-CUS04-004-BE-03); AskSpeechTransformer (ST-CUS04-004-BE-04) |
| Test first | Cases TC-CUS04-004-C04, TC-CUS04-004-P01, TC-CUS04-004-P02, TC-CUS04-004-P03, TC-CUS04-004-P04. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/controllers/assistant/ask-speech.controller.ts` |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS04-004-C04, TC-CUS04-004-P01, TC-CUS04-004-P02, TC-CUS04-004-P03, TC-CUS04-004-P04). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-004-BE-02 AskSpeechRequestDto

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/customer-api/src/dtos/assistant/ask-speech-request.dto.ts` (new). Test file: `backend/apps/customer-api/src/dtos/assistant/ask-speech-request.dto.spec.ts`. |
| Classes and methods | AskSpeechRequestDto: (dto: clip, language, Idempotency-Key header) |
| What to do | 1. LLD says: (dto: clip, language, Idempotency-Key header)<br>2. The fields of API-AST-04 (name, type, required, rule):<br>3. field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for each action; a repeat returns the first result with no second effect<br>4. field file (multipart/form-data) : audio clip, at most 30 seconds (tenant setting) and the largest size allowed : required yes : The type is checked by content; the clip is turned into text and discarded<br>5. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-CUS04-004. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/dtos/assistant/ask-speech-request.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-004-BE-03 AskSpeechResponseDto

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/customer-api/src/dtos/assistant/ask-speech-response.dto.ts` (new). Test file: `backend/apps/customer-api/src/dtos/assistant/ask-speech-response.dto.spec.ts`. |
| Classes and methods | AskSpeechResponseDto: (dto: recognised text, answer) |
| What to do | 1. LLD says: (dto: recognised text, answer)<br>2. The fields of API-AST-04 (name, type, required, rule):<br>3. field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for each action; a repeat returns the first result with no second effect<br>4. field file (multipart/form-data) : audio clip, at most 30 seconds (tenant setting) and the largest size allowed : required yes : The type is checked by content; the clip is turned into text and discarded<br>5. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-CUS04-004. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/dtos/assistant/ask-speech-response.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-004-BE-04 AskSpeechTransformer

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/apps/customer-api/src/transformer/ask-speech.transformer.ts` (new). Test file: `backend/apps/customer-api/src/transformer/ask-speech.transformer.spec.ts`. |
| Classes and methods | AskSpeechTransformer: toResponse |
| What to do | `toResponse`:<br>1. Return only what the contract answers: 200 {data:{kind, text, label, videoAddress, messageKey}} as API-AST-03, with text carrying the answer; the text of the customer's question is returned as question so the screen can show it in the transcript before the answer (suggested)<br>2. Leave out every secret and every personal field (ResponseMapper rules); no stored value is copied as it is. |
| Depends on | ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) |
| Test first | Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. No case id of its own: it carries US-CUS04-004. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/transformer/ask-speech.transformer.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-004-BE-05 SpeechIntakeService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/assistant/src/services/speech-intake.service.ts` (new). Test file: `backend/libs/assistant/src/services/speech-intake.service.spec.ts`. |
| Classes and methods | SpeechIntakeService: ask |
| What to do | **New control A02, built here:** The clip is deleted when the text is back or the call has failed.<br>`ask`:<br>1. SpeechClipPolicy.assertClip checks the type by content (FileChecker.check), the length (30 seconds by default, the tenant's listening limit again on the server) and the size; a wrong clip is refused (422, or 413 for size) and is not kept.<br>2. Send the clip to SpeechPort.toText (EPIC-CUS-05), which calls SpeechCallRunner.run (slice 16).<br>3. In a finally step ClipDisposer.dispose deletes the clip when the text is back or the call has failed, so no voice recording exists in storage, logs or backups.<br>4. Pass the text to QuestionIntakeService.handleText.<br>5. Return the text and the answer.<br>6. A provider failure raises SpeechFailedException with the try-again message. |
| Depends on | SpeechClipPolicy.assertClip (ST-CUS04-004-BE-06); SpeechPort.toText (owner epic or framework; use the stand-in port until it exists); ClipDisposer.dispose (ST-CUS04-016-BE-02); QuestionIntakeService.handleText (ST-CUS04-003-BE-05); FileChecker.check (LLD-EPIC-PLT-01, ST-PLT01-004-BE-01); SpeechCallRunner.run (ST-CUS04-016-BE-01); SpeechFailedException (ST-CUS04-004-BE-07) |
| Test first | Cases TC-CUS04-004-J01, TC-CUS04-004-J02, TC-CUS04-004-J03, TC-CUS04-004-J04, TC-CUS04-004-S02. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/services/speech-intake.service.ts` |
| OWASP | A02 · AC-SEC-CUS-04-X-03 · The clip is deleted when the text is back or the call has failed |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS04-004-J01, TC-CUS04-004-J02, TC-CUS04-004-J03, TC-CUS04-004-J04, TC-CUS04-004-S02). The security test TC-CUS04-004-S02 of AC-SEC-CUS-04-X-03 passes, and `@owasp A02 AC-SEC-CUS-04-X-03` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-004-BE-06 SpeechClipPolicy

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/assistant/src/policies/speech-clip.policy.ts` (new). Test file: `backend/libs/assistant/src/policies/speech-clip.policy.spec.ts`. |
| Classes and methods | SpeechClipPolicy: assertClip |
| What to do | **Call FileChecker, RequestLimitsPolicy** (LLD-EPIC-PLT-01) for control A03; do not rebuild it.<br>`assertClip`:<br>1. FileChecker.check reads the real type from the first bytes; a wrong type is refused with a 422.<br>2. Length at most the tenant's listening limit (30 seconds by default) and size at most the size limit; a too large clip is refused with a 413.<br>3. A refused clip is not kept anywhere. |
| Depends on | FileChecker.check (LLD-EPIC-PLT-01, ST-PLT01-004-BE-01) |
| Test first | Cases TC-CUS04-004-S01. Unit test: each rule at its limit, one below and one above. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/policies/speech-clip.policy.ts` |
| OWASP | A03 · AC-SEC-CUS-10-05 · A clip of the wrong type, too long or too large is refused and not kept |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS04-004-S01). The security test TC-CUS04-004-S01 of AC-SEC-CUS-10-05 passes, and `@owasp A03 AC-SEC-CUS-10-05` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-004-BE-07 SpeechFailedException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/assistant/src/errors/speech-failed.exception.ts` (new). Test file: `backend/libs/assistant/src/errors/speech-failed.exception.spec.ts`. |
| Classes and methods | SpeechFailedException: (standard error with the try-again message) |
| What to do | 1. LLD says: (standard error with the try-again message)<br>2. Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CUS04-004. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/errors/speech-failed.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-004-IN-01 AskSpeechApiSpec

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/tests/api/ask-speech.api.spec.ts` (new). Test file: `backend/tests/api/ask-speech.api.spec.spec.ts`. |
| Classes and methods | AskSpeechApiSpec: run |
| What to do | `run`:<br>1. A good clip gives the recognised text and the answer as for a typed question; the clip is deleted after the call.<br>2. A wrong type, a clip over the length limit and a clip over the size limit are refused (422, 413) and not kept; a provider failure gives the try-again message.<br>3. After each case no clip is found in storage, logs or backups. |
| Depends on | none (can start at once) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-CUS04-004. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/tests/api/ask-speech.api.spec.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS04-004-BE-01 | AC-US-CUS04-004-01, AC-US-CUS04-004-02, AC-US-CUS04-004-03, AC-US-CUS04-004-04 | TC-CUS04-004-P01, TC-CUS04-004-P02, TC-CUS04-004-P03, TC-CUS04-004-P04, TC-CUS04-004-C04 | `backend/apps/customer-api/src/controllers/assistant/ask-speech.controller.ts` | section 6, slice 4 |
| ST-CUS04-004-BE-02 | - | - | `backend/apps/customer-api/src/dtos/assistant/ask-speech-request.dto.ts` | section 6, slice 4 |
| ST-CUS04-004-BE-03 | - | - | `backend/apps/customer-api/src/dtos/assistant/ask-speech-response.dto.ts` | section 6, slice 4 |
| ST-CUS04-004-BE-04 | - | - | `backend/apps/customer-api/src/transformer/ask-speech.transformer.ts` | section 6, slice 4 |
| ST-CUS04-004-BE-05 | AC-US-CUS04-004-01, AC-US-CUS04-004-02, AC-US-CUS04-004-03, AC-US-CUS04-004-04, AC-US-CUS04-004-06 | TC-CUS04-004-J01, TC-CUS04-004-J02, TC-CUS04-004-J03, TC-CUS04-004-J04, TC-CUS04-004-S02 | `backend/libs/assistant/src/services/speech-intake.service.ts` | section 6, slice 4 |
| ST-CUS04-004-BE-06 | AC-US-CUS04-004-05 | TC-CUS04-004-S01 | `backend/libs/assistant/src/policies/speech-clip.policy.ts` | section 6, slice 4 |
| ST-CUS04-004-BE-07 | - | - | `backend/libs/assistant/src/errors/speech-failed.exception.ts` | section 6, slice 4 |
| ST-CUS04-004-IN-01 | - | - | `backend/tests/api/ask-speech.api.spec.ts` | section 6, slice 4 |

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
| TBD-CUS04-06 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-04-avatar-card-window-v0.1.md, the story and the pseudo-code. |
