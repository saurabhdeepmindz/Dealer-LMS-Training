# Sub-tasks · US-CUS04-015 Platform passes the question to the chat component and shows what it returns

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS04-015** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS04-015 Platform passes the question to the chat component and shows what it returns |
| Epic | EPIC-CUS-04 (Avatar card and conversation window) |
| Layer | Integration (back-end classes) |
| Story size | High |
| Built from | LLD-EPIC-CUS-04-avatar-card-window-v0.1.md, slice 15; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 8 |
| Acceptance criteria | 11 (4 security) |
| Contracts | API-AST-03 |
| Items decided later (TBD) | TBD-CUS04-01, TBD-CUS04-02, TBD-CUS04-11 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS04-015-01 | AC-CUS-04-X-02 | Given the platform opens the window or sends a question, when it calls the chat component, then it passes the signed-in session's customer reference, tenant, language, the tenant's limits (character limit, speech time limit, voice conversation length, fallback on or off and usage limit, label) and the approved content to answer from; the chat component does not read the platform database directly. | - | TC-CUS04-015-P01 | ST-CUS04-015-BE-01 |
| AC-US-CUS04-015-02 | AC-CUS-04-X-03 | Given the chat component answers, when it returns, then it returns the answer text, the answer video id (or none), whether the answer is a fallback answer, the label, and an unanswered-question record when no approved answer fitted; the platform shows nothing if this is missing. (The format is open point P-2.) | - | TC-CUS04-015-P02 | ST-CUS04-015-BE-01 |
| AC-US-CUS04-015-03 | AC-CUS-04-X-08 | Given the guardrails are applied, when a question is typed or spoken, then the same rules apply to both; the spoken question is first turned into text, shown as the customer's question and then checked. | - | TC-CUS04-015-P03 | ST-CUS04-015-BE-01 |
| AC-US-CUS04-015-04 | AC-CUS-10-26 | Given the chat component returns no approved answer and the tenant fallback is on, its limit is not used up and the question is inside the guardrails, when the answer arrives, then the platform shows it as text with the tenant label and no video. | - | TC-CUS04-015-P04 | ST-CUS04-015-BE-01 |
| {blue}AC-US-CUS04-015-05{/blue} | AC-CUS-10-27 | {blue}{blue}Given the chat component builds a language-model answer from the tenant's approved content, when the answer is returned, then the chat component returns it only after checking it against the guardrails; an answer that fails the check is replaced by the polite refusal (only the chat code base can meet this: open point P-11).{/blue} | - | TC-CUS04-015-P05 | ST-CUS04-015-BE-01 |
| {blue}AC-US-CUS04-015-06{/blue} | AC-CUS-10-29 | {blue}{blue}Given a question is outside road safety and the vehicle, or asks for medical, legal or competitor advice, or for personal details, when the chat component returns a refusal, then the window shows the tenant's polite refusal in the customer's language, typed or spoken alike; a price, finance or buying question is referred to a salesperson and safety is never tied to a sale.{/blue} | - | TC-CUS04-015-P06 | ST-CUS04-015-BE-01 |
| {blue}AC-US-CUS04-015-07{/blue} | AC-CUS-10-41 | {blue}Given a complaint, payment, refund or certificate problem, when the chat component returns the person-needed kind, then the platform shows the tenant's message and the question is not sent to the language model.{/blue} | - | TC-CUS04-015-P07 | ST-CUS04-015-BE-01 |
| AC-US-CUS04-015-08 | AC-SEC-CUS-10-08 | Given the chat component or a check inside it fails or does not answer, when the platform handles the question, then the question is not answered from the model and the tenant's 'try again' message is shown; nothing unchecked is shown. | TC-CUS04-015-S01 (security) | - | ST-CUS04-015-BE-02 |
| AC-US-CUS04-015-09 | AC-SEC-CUS-10-09 | Given the chat component is slow or failing, when the platform calls it, then the call times out, no provider or internal detail reaches the customer, and repeated calls back off and stop after a stated number. | TC-CUS04-015-S02 (security) | - | ST-CUS04-015-BE-06 |
| AC-US-CUS04-015-10 | AC-SEC-CUS-04-X-01 | Given a new assistant interface, when the design is reviewed, then a short threat note exists for the assistant (abuse cases: prompt injection, flooding, personal data in questions) and the controls that answer them (gap G8). | TC-CUS04-015-S03 (security) | - | ST-CUS04-015-IN-01 |
| AC-US-CUS04-015-11 | AC-SEC-CUS-04-X-02 | Given the platform calls the speech service or the chat component, when it needs a key, then the key is read from the secrets store and no key appears in the repository, logs or responses. | TC-CUS04-015-S04 (security) | - | ST-CUS04-015-BE-06 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AddressAllowList | ST-PLT01-016-BE-02 | ST-CUS04-015-BE-06 |
| CircuitBreaker | ST-PLT01-016-BE-05 | ST-CUS04-015-BE-06 |
| EnvSchema | ST-PLT01-014-BE-02 | ST-CUS04-015-BE-06 |
| FailClosedRunner | ST-PLT01-007-BE-04 | ST-CUS04-015-BE-02 |
| KeyServicePort | ST-PLT01-008-BE-04 | ST-CUS04-015-BE-06 |
| OutsideAddresses | ST-PLT01-016-BE-03 | ST-CUS04-015-BE-06 |
| OutsideCallClient | ST-PLT01-016-BE-01 | ST-CUS04-015-BE-06 |
| RetryPolicy | ST-PLT01-016-BE-04 | ST-CUS04-015-BE-06 |
| ThreatNoteTemplate | ST-PLT01-005-IN-01 | ST-CUS04-015-IN-01 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| QuestionStateStore | ST-CUS04-003-BE-06 | ST-CUS04-015-BE-03 |
| AssistantMessagesService | ST-CUS04-006-BE-04 | ST-CUS04-015-BE-03 |
| AnswerRecordingService | ST-CUS04-007-BE-01 | ST-CUS04-015-BE-03 |
| SpeechCallRunner | ST-CUS04-016-BE-01 | ST-CUS04-015-BE-06 |

## 4. Work order (test first)

Start with card ST-CUS04-015-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS04-015-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS04-015-BE-06 | TC-CUS04-015-S02, TC-CUS04-015-S04 | AssistantOutsideCalls: chatRule, speechRule, keyNames |
| 2 | ST-CUS04-015-BE-04 | supporting unit test | ChatUnavailableException: (503 with the try-again message) |
| 3 | ST-CUS04-015-BE-05 | supporting unit test | ChatAnswerInvalidException: (nothing shown) |
| 4 | ST-CUS04-015-BE-01 | TC-CUS04-015-E01, TC-CUS04-015-P01, TC-CUS04-015-E02, TC-CUS04-015-P02, TC-CUS04-015-E03, TC-CUS04-015-P03, TC-CUS04-015-E04, TC-CUS04-015-P04, TC-CUS04-015-E05, TC-CUS04-015-P05, TC-CUS04-015-E06, TC-CUS04-015-P06, TC-CUS04-015-E07, TC-CUS04-015-P07 | ChatAnswer: (interface: text, video id or none, fallback flag, label, unanswered record) |
| 5 | ST-CUS04-015-BE-02 | TC-CUS04-015-S01 | ChatResultValidator: assertComplete |
| 6 | ST-CUS04-015-BE-03 | supporting unit test | ChatAnswerMapper: toWindowAnswer |
| 7 | ST-CUS04-015-IN-02 | supporting unit test | ChatHandoffApiSpec: run |
| 8 | ST-CUS04-015-IN-01 | TC-CUS04-015-S03 | AssistantThreatNote: walkThrough |

## 5. The sub-tasks

### ST-CUS04-015-BE-01 ChatAnswer

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/assistant/src/interfaces/chat-answer.interface.ts` (new). Test file: `backend/libs/assistant/src/interfaces/chat-answer.interface.spec.ts`. |
| Classes and methods | ChatAnswer: (interface: text, video id or none, fallback flag, label, unanswered record) |
| What to do | 1. LLD says: (interface: text, video id or none, fallback flag, label, unanswered record)<br>2. Per the LLD slice 15: (interface: text, video id or none, fallback flag, label, unanswered record)<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | none (can start at once) |
| Test first | Cases TC-CUS04-015-E01, TC-CUS04-015-E02, TC-CUS04-015-E03, TC-CUS04-015-E04, TC-CUS04-015-E05, TC-CUS04-015-E06, TC-CUS04-015-E07, TC-CUS04-015-P01, TC-CUS04-015-P02, TC-CUS04-015-P03, TC-CUS04-015-P04, TC-CUS04-015-P05, TC-CUS04-015-P06, TC-CUS04-015-P07. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/interfaces/chat-answer.interface.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS04-015-E01, TC-CUS04-015-E02, TC-CUS04-015-E03, TC-CUS04-015-E04, TC-CUS04-015-E05, TC-CUS04-015-E06, TC-CUS04-015-E07, TC-CUS04-015-P01, TC-CUS04-015-P02, TC-CUS04-015-P03, TC-CUS04-015-P04, TC-CUS04-015-P05, TC-CUS04-015-P06, TC-CUS04-015-P07). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-015-BE-02 ChatResultValidator

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/assistant/src/services/chat-result-validator.service.ts` (new). Test file: `backend/libs/assistant/src/services/chat-result-validator.service.spec.ts`. |
| Classes and methods | ChatResultValidator: assertComplete |
| What to do | **Call FailClosedRunner** (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04) for control A04; do not rebuild it.<br>`assertComplete`:<br>1. Check that the answer has its text, video id or none, the fallback flag, the label and the record.<br>2. When a field is missing throw ChatAnswerInvalidException: nothing is shown and the tenant's try-again message is returned (fail closed through FailClosedRunner.run). |
| Depends on | FailClosedRunner.run (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04); ChatAnswerInvalidException (ST-CUS04-015-BE-05) |
| Test first | Cases TC-CUS04-015-S01. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/services/chat-result-validator.service.ts` |
| OWASP | A04 · AC-SEC-CUS-10-08 · An incomplete chat answer shows nothing and returns the try-again message |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS04-015-S01). The security test TC-CUS04-015-S01 of AC-SEC-CUS-10-08 passes, and `@owasp A04 AC-SEC-CUS-10-08` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-015-BE-03 ChatAnswerMapper

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/assistant/src/services/chat-answer-mapper.service.ts` (new). Test file: `backend/libs/assistant/src/services/chat-answer-mapper.service.spec.ts`. |
| Classes and methods | ChatAnswerMapper: toWindowAnswer |
| What to do | `toWindowAnswer`:<br>1. Map the kind of the answer (approved answer, model answer, outside, rude, empty, language, person) to the tenant's message key (AssistantMessagesService.read) and never to the chat's own wording.<br>2. Update the rude and outside counters (QuestionStateStore.countRude, countOutside).<br>3. Pass the unanswered record to AnswerRecordingService (slice 7). |
| Depends on | AssistantMessagesService.read (ST-CUS04-006-BE-04); QuestionStateStore.countRude (ST-CUS04-003-BE-06); AnswerRecordingService (ST-CUS04-007-BE-01) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS04-015. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/services/chat-answer-mapper.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-015-BE-04 ChatUnavailableException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/assistant/src/errors/chat-unavailable.exception.ts` (new). Test file: `backend/libs/assistant/src/errors/chat-unavailable.exception.spec.ts`. |
| Classes and methods | ChatUnavailableException: (503 with the try-again message) |
| What to do | 1. LLD says: (503 with the try-again message)<br>2. Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CUS04-015. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/errors/chat-unavailable.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-015-BE-05 ChatAnswerInvalidException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/assistant/src/errors/chat-answer-invalid.exception.ts` (new). Test file: `backend/libs/assistant/src/errors/chat-answer-invalid.exception.spec.ts`. |
| Classes and methods | ChatAnswerInvalidException: (nothing shown) |
| What to do | 1. LLD says: (nothing shown)<br>2. Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CUS04-015. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/errors/chat-answer-invalid.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-015-BE-06 AssistantOutsideCalls

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/config/assistant-outside-calls.ts` (new). Test file: `backend/config/assistant-outside-calls.spec.ts`. |
| Classes and methods | AssistantOutsideCalls: chatRule, speechRule, keyNames |
| What to do | **Call KeyServicePort, EnvSchema** (LLD-EPIC-PLT-01) for control A02; do not rebuild it.<br>**Call OutsideCallClient, AddressAllowList, RetryPolicy, CircuitBreaker** (LLD-EPIC-PLT-01) for control A10; do not rebuild it.<br>`chatRule`: Give the target name, the time limit and the number of tries for the chat call: the adapter calls OutsideCallClient.call with a name from OutsideAddresses, so the call times out, backs off (RetryPolicy, CircuitBreaker) and stops after the stated number; no provider or internal detail reaches the customer.<br>`speechRule`:<br>1. Give the target name, the time limit and the number of tries for the speech call; SpeechCallRunner calls OutsideCallClient.call with a name from OutsideAddresses, never an address typed in code.<br>2. Timeout, back-off (RetryPolicy) and breaker (CircuitBreaker) as for the chat rule; no provider detail reaches the customer.<br>`keyNames`: Name the keys of the chat and the speech service; the values are read only from the key service (KeyServicePort.getKey), never from the repository, logs or responses. |
| Depends on | OutsideCallClient.call (LLD-EPIC-PLT-01, ST-PLT01-016-BE-01); AddressAllowList.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-016-BE-02); RetryPolicy.nextDelay (LLD-EPIC-PLT-01, ST-PLT01-016-BE-04); CircuitBreaker.allow (LLD-EPIC-PLT-01, ST-PLT01-016-BE-05); KeyServicePort.getKey (LLD-EPIC-PLT-01, ST-PLT01-008-BE-04); EnvSchema.parse (LLD-EPIC-PLT-01, ST-PLT01-014-BE-02); OutsideAddresses (LLD-EPIC-PLT-01, ST-PLT01-016-BE-03); SpeechCallRunner (ST-CUS04-016-BE-01) |
| Test first | Cases TC-CUS04-015-S02, TC-CUS04-015-S04. Unit test: values are read from settings, the defaults hold, a missing or bad value stops the start-up. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/config/assistant-outside-calls.ts` |
| OWASP | A02, A10 · AC-SEC-CUS-04-X-02; AC-SEC-CUS-10-09 · Chat and speech keys are read from the key service only; The chat call times out, backs off and stops after a stated number of tries; no provider detail reaches the customer |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS04-015-S02, TC-CUS04-015-S04). The security test TC-CUS04-015-S02 of AC-SEC-CUS-10-09 passes, and `@owasp A10 AC-SEC-CUS-10-09` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS04-015-S04 of AC-SEC-CUS-04-X-02 passes, and `@owasp A02 AC-SEC-CUS-04-X-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-015-IN-01 AssistantThreatNote

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `docs/foundation/threat-notes/THREAT-NOTE-assistant.md` (new). |
| Classes and methods | AssistantThreatNote: walkThrough |
| What to do | **Call ThreatNoteTemplate** (LLD-EPIC-PLT-01, ST-PLT01-005-IN-01) for control A04; do not rebuild it.<br>One short note from ThreatNoteTemplate for the assistant: abuse cases (prompt injection, flooding, personal data in questions) and the control that answers each (guardrails on typed and spoken input, rate limit, masking, fail-closed hand-off). |
| Depends on | ThreatNoteTemplate (LLD-EPIC-PLT-01, ST-PLT01-005-IN-01) |
| Test first | Cases TC-CUS04-015-S03. Review: the reviewer signs the document once; no test code. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/docs/foundation/threat-notes/THREAT-NOTE-assistant.md` |
| OWASP | A04 · AC-SEC-CUS-04-X-01 · A threat note for the assistant exists with the control for each abuse case |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS04-015-S03). The security test TC-CUS04-015-S03 of AC-SEC-CUS-04-X-01 passes, and `@owasp A04 AC-SEC-CUS-04-X-01` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-015-IN-02 ChatHandoffApiSpec

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/tests/api/chat-handoff.api.spec.ts` (new). Test file: `backend/tests/api/chat-handoff.api.spec.spec.ts`. |
| Classes and methods | ChatHandoffApiSpec: run |
| What to do | `run`:<br>1. A complete ChatAnswer is mapped to the tenant's wording and the counters move; an incomplete one is refused and the try-again message is returned.<br>2. A slow or failing chat times out, retries stop at the stated number and the breaker holds; no provider detail reaches the customer; the key is never in a log. |
| Depends on | ChatAnswer (ST-CUS04-015-BE-01) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-CUS04-015. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/tests/api/chat-handoff.api.spec.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS04-015-BE-01 | AC-US-CUS04-015-01, AC-US-CUS04-015-02, AC-US-CUS04-015-03, AC-US-CUS04-015-04, {blue}AC-US-CUS04-015-05, {blue}AC-US-CUS04-015-06, {blue}AC-US-CUS04-015-07 | TC-CUS04-015-E01, TC-CUS04-015-P01, TC-CUS04-015-E02, TC-CUS04-015-P02, TC-CUS04-015-E03, TC-CUS04-015-P03, TC-CUS04-015-E04, TC-CUS04-015-P04, TC-CUS04-015-E05, TC-CUS04-015-P05, TC-CUS04-015-E06, TC-CUS04-015-P06, TC-CUS04-015-E07, TC-CUS04-015-P07 | `backend/libs/assistant/src/interfaces/chat-answer.interface.ts` | section 6, slice 15 |
| ST-CUS04-015-BE-02 | AC-US-CUS04-015-08 | TC-CUS04-015-S01 | `backend/libs/assistant/src/services/chat-result-validator.service.ts` | section 6, slice 15 |
| ST-CUS04-015-BE-03 | - | - | `backend/libs/assistant/src/services/chat-answer-mapper.service.ts` | section 6, slice 15 |
| ST-CUS04-015-BE-04 | - | - | `backend/libs/assistant/src/errors/chat-unavailable.exception.ts` | section 6, slice 15 |
| ST-CUS04-015-BE-05 | - | - | `backend/libs/assistant/src/errors/chat-answer-invalid.exception.ts` | section 6, slice 15 |
| ST-CUS04-015-BE-06 | AC-US-CUS04-015-09, AC-US-CUS04-015-11 | TC-CUS04-015-S02, TC-CUS04-015-S04 | `backend/config/assistant-outside-calls.ts` | section 6, slice 15 |
| ST-CUS04-015-IN-01 | AC-US-CUS04-015-10 | TC-CUS04-015-S03 | `docs/foundation/threat-notes/THREAT-NOTE-assistant.md` | section 6, slice 15 |
| ST-CUS04-015-IN-02 | - | - | `backend/tests/api/chat-handoff.api.spec.ts` | section 6, slice 15 |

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
| P-2 | ChatUnavailableException is defined here (slice 15) but thrown by the adapter of EPIC-CUS-05 | {blue}Accept; EPIC-CUS-05 cites it{/blue} | open |
| TBD-CUS04-01/TBD-CUS04-02/TBD-CUS04-11 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-04-avatar-card-window-v0.1.md, the story and the pseudo-code. |
