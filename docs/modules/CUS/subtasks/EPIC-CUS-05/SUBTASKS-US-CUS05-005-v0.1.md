# Sub-tasks · US-CUS05-005 Platform hands the question to the chat component and takes back the answer

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS05-005** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS05-005 Platform hands the question to the chat component and takes back the answer |
| Epic | EPIC-CUS-05 (Assistant engine: speech, languages, answer safety rules and fallback (interface epic)) |
| Layer | Integration (back-end classes) |
| Story size | High |
| Built from | LLD-EPIC-CUS-05-assistant-engine-v0.1.md, slice 5; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 6 |
| Acceptance criteria | 7 (4 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-CUS05-01, TBD-CUS05-02 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS05-005-01 | AC-CUS-05-X-07 | Given an approved answer exists for the question, when the chat component answers, then it returns the approved answer and its video id and never a model answer. | - | TC-CUS05-005-P01 | ST-CUS05-005-BE-01 |
| AC-US-CUS05-005-02 | AC-CUS-05-X-08 | Given no approved answer exists and the tenant has switched the fallback on, when the chat component answers, then a language model may answer; it never guesses or invents safety advice, and when it cannot answer it says plainly that it cannot help. | - | TC-CUS05-005-P02 | ST-CUS05-005-BE-01 |
| AC-US-CUS05-005-03 | AC-CUS-05-X-13 | Given the chat component answers by language model, when the question is outside road safety and the vehicle, then the chat component returns a refusal and the platform shows the tenant's polite message; the model's answer uses only the tenant's approved content as its source, not its general knowledge. | - | TC-CUS05-005-P03 | ST-CUS05-005-BE-01 |
| AC-US-CUS05-005-04 | AC-SEC-CUS-05-X-01 | Given a caller without a signed-in session, when they call an assistant operation or read unanswered questions, then the server refuses with the standard error and writes a security-log entry. | TC-CUS05-005-S01 (security) | - | ST-CUS05-005-BE-02 |
| AC-US-CUS05-005-05 | AC-SEC-CUS-05-X-12 | Given a slow or failing speech service, language model or chat component, when the platform calls it, then the call times out, retries back off and stop, a breaker holds further calls, and no provider detail reaches the customer. | TC-CUS05-005-S02 (security) | - | ST-CUS05-005-BE-02 |
| AC-US-CUS05-005-06 | AC-SEC-CUS-05-X-13 | Given a failure, when the server answers, then the body is the standard failure body without stack, provider name or key. | TC-CUS05-005-S03 (security) | - | ST-CUS05-005-BE-02 |
| AC-US-CUS05-005-07 | AC-SEC-CUS-05-X-15 | Given the assistant interface, when the design is reviewed, then a threat note for the assistant exists (gap G8). | TC-CUS05-005-S04 (security) | - | ST-CUS05-005-IN-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AccessDeniedException | ST-PLT01-001-BE-15 | ST-CUS05-005-BE-02 |
| AddressAllowList | ST-PLT01-016-BE-02 | ST-CUS05-005-BE-02, ST-CUS05-005-BE-05 |
| OutsideCallClient | ST-PLT01-016-BE-01 | ST-CUS05-005-BE-02 |
| PlainDataReader | ST-PLT01-002-BE-04 | ST-CUS05-005-BE-02 |
| ThreatNoteTemplate | ST-PLT01-005-IN-01 | ST-CUS05-005-IN-01 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| AssistantSettingsProvider | ST-CUS05-001-BE-02 | ST-CUS05-005-BE-02 |
| AssistantConfig | ST-CUS05-001-BE-04 | ST-CUS05-005-BE-04 |
| FallbackLimitPolicy | ST-CUS05-002-BE-01 | ST-CUS05-005-BE-02 |
| UnansweredQuestionRecorder | ST-CUS05-006-BE-06 | ST-CUS05-005-BE-02 |
| AssistantAnswerLog | ST-CUS05-007-BE-04 | ST-CUS05-005-BE-02 |
| FallbackReviewQueue | ST-CUS05-008-BE-05 | ST-CUS05-005-BE-02 |

## 4. Work order (test first)

Start with card ST-CUS05-005-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS05-005-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS05-005-BE-05 | supporting unit test | OutsideAddresses: list |
| 2 | ST-CUS05-005-BE-01 | TC-CUS05-005-E01, TC-CUS05-005-P01, TC-CUS05-005-E02, TC-CUS05-005-P02, TC-CUS05-005-E03, TC-CUS05-005-P03 | ConversationPort: ask |
| 3 | ST-CUS05-005-BE-02 | TC-CUS05-005-S01, TC-CUS05-005-S02, TC-CUS05-005-S03 | ChatGatewayAdapter: ask |
| 4 | ST-CUS05-005-BE-03 | supporting unit test | InMemoryConversation: ask, seed |
| 5 | ST-CUS05-005-BE-04 | supporting unit test | ConversationFactory: pick |
| 6 | ST-CUS05-005-IN-01 | TC-CUS05-005-S04 | AssistantThreatNote: copyFor |

## 5. The sub-tasks

### ST-CUS05-005-BE-01 ConversationPort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/assistant/src/ports/conversation.port.ts` (new). Test file: `backend/libs/assistant/src/ports/conversation.port.spec.ts`. |
| Classes and methods | ConversationPort: ask |
| What to do | Contract of ask: input, answer and refusals as in the register of LLD section 3 (The one door to the conversation engine (B18); QuestionIntakeService of EPIC-CUS-04 calls ask.).<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | none (can start at once) |
| Test first | Cases TC-CUS05-005-E01, TC-CUS05-005-E02, TC-CUS05-005-E03, TC-CUS05-005-P01, TC-CUS05-005-P02, TC-CUS05-005-P03. Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/libs/assistant/src/ports/conversation.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS05-005-E01, TC-CUS05-005-E02, TC-CUS05-005-E03, TC-CUS05-005-P01, TC-CUS05-005-P02, TC-CUS05-005-P03). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS05-005-BE-02 ChatGatewayAdapter

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/assistant/src/adapters/chat-gateway.adapter.ts` (new). Test file: `backend/libs/assistant/src/adapters/chat-gateway.adapter.spec.ts`. |
| Classes and methods | ChatGatewayAdapter: ask |
| What to do | **Call RouteGuard** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01) for control A01; do not rebuild it.<br>**Call SessionGuard** (LLD-EPIC-PLT-01, ST-PLT01-010-BE-08) for control A01; do not rebuild it.<br>**Call StandardErrorFilter** (LLD-EPIC-PLT-01, ST-PLT01-011-BE-06) for control A05; do not rebuild it.<br>**Call OutsideCallClient** (LLD-EPIC-PLT-01, ST-PLT01-016-BE-01) for control A10; do not rebuild it.<br>**Call AddressAllowList** (LLD-EPIC-PLT-01, ST-PLT01-016-BE-02) for control A10; do not rebuild it.<br>`ask`:<br>1. Refuse when the caller context holds no signed-in customer (AccessDeniedException; control, on top of the route guards of EPIC-CUS-04).<br>2. AssistantSettingsProvider.read, then FallbackLimitPolicy.isAllowed gives the fallback flag to the chat.<br>3. OutsideCallClient.call to the chat address on the allowed list, with the time limit, tries and key name of AssistantOutsideCalls.chatRule (EPIC-CUS-04) (control: a slow or failing chat becomes ChatUnavailableException, the tenant's try-again message, typing and approved answers still work; the call uses the breaker).<br>4. The tenant goes in a header, never in the body (T2).<br>5. PlainDataReader.parse reads the answer under the shape of ChatAnswer (EPIC-CUS-04); ChatResultValidator of EPIC-CUS-04 checks it, and a failed check is treated as a failure.<br>6. On a fallback answer FallbackLimitPolicy.recordUse and FallbackReviewQueue.flag.<br>7. Return the ChatAnswer. Any failure maps to ChatUnavailableException with the standard failure body without stack, provider name or key (control). The record of the answer is made by AnswerRecordingService of EPIC-CUS-04, which calls UnansweredQuestionRecorder.record and AssistantAnswerLog.append. |
| Depends on | AssistantSettingsProvider.read (ST-CUS05-001-BE-02); FallbackLimitPolicy.isAllowed (ST-CUS05-002-BE-01); OutsideCallClient.call (LLD-EPIC-PLT-01, ST-PLT01-016-BE-01); AddressAllowList.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-016-BE-02); PlainDataReader.parse (LLD-EPIC-PLT-01, ST-PLT01-002-BE-04); ChatResultValidator.validate (owner epic or framework; use the stand-in port until it exists); FallbackReviewQueue.flag (ST-CUS05-008-BE-05); AccessDeniedException (LLD-EPIC-PLT-01, ST-PLT01-001-BE-15); UnansweredQuestionRecorder.record (ST-CUS05-006-BE-06); AssistantAnswerLog.append (ST-CUS05-007-BE-04) |
| Test first | Cases TC-CUS05-005-S01, TC-CUS05-005-S02, TC-CUS05-005-S03. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/libs/assistant/src/adapters/chat-gateway.adapter.ts` |
| OWASP | A01, A05, A10 · AC-SEC-CUS-05-X-01; AC-SEC-CUS-05-X-12; AC-SEC-CUS-05-X-13 · A caller without a signed-in session - when they call an assistant operation or read unanswered questions : the server refuses with the standard error and writes a security-log entry.; A failure - when the server answers : the body is the standard failure body without stack, provider name or key.; A slow or failing speech service, language model or chat component - when the platform calls it : the call times out, retries back off and stop, a breaker holds further calls, and no provider detail reaches the customer. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS05-005-S01, TC-CUS05-005-S02, TC-CUS05-005-S03). The security test TC-CUS05-005-S01 of AC-SEC-CUS-05-X-01 passes, and `@owasp A01 AC-SEC-CUS-05-X-01` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS05-005-S02 of AC-SEC-CUS-05-X-12 passes, and `@owasp A10 AC-SEC-CUS-05-X-12` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS05-005-S03 of AC-SEC-CUS-05-X-13 passes, and `@owasp A05 AC-SEC-CUS-05-X-13` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS05-005-BE-03 InMemoryConversation

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/assistant/src/adapters/in-memory-conversation.adapter.ts` (new). Test file: `backend/libs/assistant/src/adapters/in-memory-conversation.adapter.spec.ts`. |
| Classes and methods | InMemoryConversation: ask, seed |
| What to do | `ask`:<br>1. Return the ChatAnswer that was seeded for the question; no seed gives an outside-the-guardrails answer.<br>2. Never call the network.<br>`seed`: Store a question and the ChatAnswer to return for it. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS05-005. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/libs/assistant/src/adapters/in-memory-conversation.adapter.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS05-005-BE-04 ConversationFactory

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/assistant/src/factory/conversation.factory.ts` (new). Test file: `backend/libs/assistant/src/factory/conversation.factory.spec.ts`. |
| Classes and methods | ConversationFactory: pick |
| What to do | `pick`: Return ChatGatewayAdapter in service and InMemoryConversation when AssistantConfig.engine says so (tests); fail at start-up when the name is unknown. |
| Depends on | ChatGatewayAdapter (ST-CUS05-005-BE-02); InMemoryConversation (ST-CUS05-005-BE-03); AssistantConfig.engine (ST-CUS05-001-BE-04) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS05-005. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/libs/assistant/src/factory/conversation.factory.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS05-005-BE-05 OutsideAddresses

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/config/outside-addresses.ts` (extend). Test file: `backend/config/outside-addresses.spec.ts`. |
| Classes and methods | OutsideAddresses: list |
| What to do | `list`:<br>1. Hold the name and address of the chat component and of the tenant's speech service; callers use the name, never an address typed in code.<br>2. AddressAllowList.assertAllowed refuses every other address. The speech provider entry is added when it is chosen (OI-002). |
| Depends on | AddressAllowList.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-016-BE-02) |
| Test first | Unit test: values are read from settings, the defaults hold, a missing or bad value stops the start-up. No case id of its own: it carries US-CUS05-005. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/config/outside-addresses.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS05-005-IN-01 AssistantThreatNote

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `docs/foundation/threat-notes/ASSISTANT-INTERFACE-THREAT-NOTE.md` (new). |
| Classes and methods | AssistantThreatNote: copyFor |
| What to do | **Call ThreatNoteTemplate** (LLD-EPIC-PLT-01, ST-PLT01-005-IN-01) for control A04; do not rebuild it.<br>control Copy ThreatNoteTemplate for the assistant interface (gap G8): what crosses the boundary, who can send what, what is checked on each side; reviewed before launch. |
| Depends on | ThreatNoteTemplate.copyFor (LLD-EPIC-PLT-01, ST-PLT01-005-IN-01) |
| Test first | Cases TC-CUS05-005-S04. Review: the reviewer signs the document once; no test code. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/docs/foundation/threat-notes/ASSISTANT-INTERFACE-THREAT-NOTE.md` |
| OWASP | A04 · AC-SEC-CUS-05-X-15 · The assistant interface - when the design is reviewed : a threat note for the assistant exists (gap G8). |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS05-005-S04). The security test TC-CUS05-005-S04 of AC-SEC-CUS-05-X-15 passes, and `@owasp A04 AC-SEC-CUS-05-X-15` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS05-005-BE-01 | AC-US-CUS05-005-01, AC-US-CUS05-005-02, AC-US-CUS05-005-03 | TC-CUS05-005-E01, TC-CUS05-005-P01, TC-CUS05-005-E02, TC-CUS05-005-P02, TC-CUS05-005-E03, TC-CUS05-005-P03 | `backend/libs/assistant/src/ports/conversation.port.ts` | section 6, slice 5 |
| ST-CUS05-005-BE-02 | AC-US-CUS05-005-04, AC-US-CUS05-005-05, AC-US-CUS05-005-06 | TC-CUS05-005-S01, TC-CUS05-005-S02, TC-CUS05-005-S03 | `backend/libs/assistant/src/adapters/chat-gateway.adapter.ts` | section 6, slice 5 |
| ST-CUS05-005-BE-03 | - | - | `backend/libs/assistant/src/adapters/in-memory-conversation.adapter.ts` | section 6, slice 5 |
| ST-CUS05-005-BE-04 | - | - | `backend/libs/assistant/src/factory/conversation.factory.ts` | section 6, slice 5 |
| ST-CUS05-005-BE-05 | - | - | `backend/config/outside-addresses.ts` | section 6, slice 5 |
| ST-CUS05-005-IN-01 | AC-US-CUS05-005-07 | TC-CUS05-005-S04 | `docs/foundation/threat-notes/ASSISTANT-INTERFACE-THREAT-NOTE.md` | section 6, slice 5 |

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
| P-1 | EPIC-CUS-04 stories 007, 015, 016 name UnansweredQuestionRecorder, AssistantAnswerLog, ChatGatewayAdapter and the speech adapter as this epic's stories 003 to 007 do | {blue}This LLD owns the four classes; the LLD of EPIC-CUS-04 already cites them and writes QuestionIntakeService, SpeechIntakeService, AnswerRecordingService, SpeechCallRunner. The owner confirms{/blue} | open |
| P-8 | Built-in answer path and prompt-injection checks | {blue}Out of scope (chat code base, gap G9); ConversationFactory has only the chat adapter and the stand-in{/blue} | open |
| TBD-CUS05-01/TBD-CUS05-02 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-05-assistant-engine-v0.1.md, the story and the pseudo-code. |
