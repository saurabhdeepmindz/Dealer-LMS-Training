# Sub-tasks · US-INT02-006 Platform calls the provider through the connector, records a failure and keeps the programme running

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-INT02-006** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-INT02-006 Platform calls the provider through the connector, records a failure and keeps the programme running |
| Epic | EPIC-INT-02 (Connector framework and customer ID file import) |
| Layer | Integration (back-end classes) |
| Story size | High |
| Built from | LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md, slice 6; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 15 |
| Acceptance criteria | 9 (3 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-INT02-C03 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-INT02-006-01 | AC-INT02-X-14 | Given a connector call fails (provider error, timeout or refusal), when the failure happens, then a failure record is written with tenant, kind, time and a safe reason, and no secret or personal value is in it. | - | TC-INT02-006-P01 | ST-INT02-006-BE-01 |
| AC-US-INT02-006-02 | AC-INT02-X-15 | Given the text message connector fails while a customer asks for a one-time code, when the call fails, then the customer is told to try again, the failure is recorded, and customer data, progress and results are untouched (HLD v3 13.4). | - | TC-INT02-006-P02 | ST-INT02-006-BE-01 |
| AC-US-INT02-006-03 | AC-INT02-X-16 | Given one connector of a tenant keeps failing, when calls fail repeatedly, then calls to it stop for a short time (circuit breaker) while all other parts of the programme and the other connectors of the tenant still work. | - | TC-INT02-006-P03 | ST-INT02-006-BE-01 |
| {blue}AC-US-INT02-006-04{/blue} | AC-INT02-X-17 | {blue}Given a failed message job, when it has been tried again the stated number of times with waits between tries, then it goes to the dead letter queue, an alarm is raised and the failure record shows the attempts; the number of tries is 3 with back-off (HLD v3 13.4, to confirm).{/blue} | - | TC-INT02-006-P04 | ST-INT02-006-BE-01 |
| AC-US-INT02-006-05 | AC-INT02-X-18 | Given a retry of a message or a points credit that already succeeded, when the same request arrives again, then no second message or credit is made (a stored key with the result). | - | TC-INT02-006-P05 | ST-INT02-006-BE-01 |
| AC-US-INT02-006-06 | AC-INT02-X-24 | Given the speech and answer connector fails or is not set up, when a customer types a question, then typed questions and approved answers still work and the failure is recorded. | - | TC-INT02-006-P06 | ST-INT02-006-BE-01 |
| AC-US-INT02-006-07 | AC-SEC-INT02-X-21 | Given a setting that holds an address (for example a provider address or a file transfer address), when the platform would call it, then only addresses on the platform's own provider list or configured allow list are called, and an address of an internal service or a private network is refused. | TC-INT02-006-S01 (security) | - | ST-INT02-006-BE-01 |
| AC-US-INT02-006-08 | AC-SEC-INT02-X-22 | Given a provider that is slow or fails, when the platform calls it through a connector, then the call times out, the failure is handled, and no provider detail or internal detail is returned to the caller. | TC-INT02-006-S02 (security) | - | ST-INT02-006-BE-07 |
| AC-US-INT02-006-09 | AC-SEC-INT02-X-23 | Given a provider that keeps failing, when the platform calls it again and again, then retries wait longer each time and stop after a stated number, a breaker stops calls for a stated time, and the number of calls at once is capped. | TC-INT02-006-S03 (security) | - | ST-INT02-006-BE-07 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AddressAllowList | ST-PLT01-016-BE-02 | ST-INT02-006-BE-01, ST-INT02-006-BE-07 |
| CircuitBreaker | ST-PLT01-016-BE-05 | ST-INT02-006-BE-07 |
| ConcurrencyCap | ST-PLT01-016-BE-06 | ST-INT02-006-BE-07 |
| MaskedLogger | ST-PLT01-011-BE-03 | ST-INT02-006-BE-10 |
| OutboxWriter | ST-PLT01-006-BE-02 | ST-INT02-006-BE-09 |
| OutsideCallClient | ST-PLT01-016-BE-01 | ST-INT02-006-BE-01, ST-INT02-006-BE-07 |
| OutsideCallFailedException | ST-PLT01-016-BE-07 | ST-INT02-006-BE-07 |
| PlainDataReader | ST-PLT01-002-BE-04 | ST-INT02-006-BE-15 |
| RetryPolicy | ST-PLT01-016-BE-04 | ST-INT02-006-BE-07 |
| SecurityEventEmitter | ST-PLT01-013-BE-01 | ST-INT02-006-BE-15 |
| TenantContext | ST-PLT01-001-BE-09 | ST-INT02-006-BE-12 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-INT02-006-BE-13 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| ConnectorFactory | ST-INT02-001-BE-06 | ST-INT02-006-BE-07, ST-INT02-006-BE-08 |
| SecretMasker | ST-INT02-002-BE-06 | ST-INT02-006-BE-10, ST-INT02-006-BE-11 |
| ConnectorAddressRules | ST-INT02-003-BE-04 | ST-INT02-006-BE-07 |
| ConnectorSecretStore | ST-INT02-004-BE-03 | ST-INT02-006-BE-01 |

## 4. Work order (test first)

Start with card ST-INT02-006-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-INT02-006-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-INT02-006-BE-13 | supporting unit test | CreateConnectorFailureMigration: up, down |
| 2 | ST-INT02-006-BE-11 | supporting unit test | ConnectorFailure: (model) |
| 3 | ST-INT02-006-BE-12 | supporting unit test | ConnectorFailureRepository: add, countRecent |
| 4 | ST-INT02-006-BE-01 | TC-INT02-006-E01, TC-INT02-006-P01, TC-INT02-006-E02, TC-INT02-006-P02, TC-INT02-006-E03, TC-INT02-006-P03, TC-INT02-006-E04, TC-INT02-006-P04, TC-INT02-006-E05, TC-INT02-006-P05, TC-INT02-006-E06, TC-INT02-006-P06, TC-INT02-006-S01 | TextMessageProviderAdapter: send, isConfigured, check |
| 5 | ST-INT02-006-BE-02 | supporting unit test | TextMessageStubAdapter: send, isConfigured, check |
| 6 | ST-INT02-006-BE-03 | supporting unit test | SpeechProviderAdapter: check, recognise, synthesise |
| 7 | ST-INT02-006-BE-04 | supporting unit test | SpeechStubAdapter: check, recognise, synthesise |
| 8 | ST-INT02-006-BE-05 | supporting unit test | AnswerProviderAdapter: check, answer |
| 9 | ST-INT02-006-BE-06 | supporting unit test | AnswerStubAdapter: check, answer |
| 10 | ST-INT02-006-BE-07 | TC-INT02-006-S02, TC-INT02-006-S03 | ConnectorCallService: call |
| 11 | ST-INT02-006-BE-08 | supporting unit test | ConnectorTextMessage: isConfigured, send |
| 12 | ST-INT02-006-BE-09 | supporting unit test | ConnectorSendPublisher: enqueue |
| 13 | ST-INT02-006-BE-10 | supporting unit test | ConnectorFailureLog: record, countRecent |
| 14 | ST-INT02-006-BE-14 | supporting unit test | ConnectorSendMessage: (schema: tenant, kind, operation, payload ref, send key) |
| 15 | ST-INT02-006-BE-15 | supporting unit test | ConnectorSendProcessor: handle, onDeadLetter |

## 5. The sub-tasks

### ST-INT02-006-BE-01 TextMessageProviderAdapter

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `libs/messaging/src/adapters/text-message-provider.adapter.ts` (OutsideCallClient). Test file: `libs/messaging/src/adapters/text-message-provider.adapter.spec.ts`. |
| Classes and methods | TextMessageProviderAdapter: send, isConfigured, check |
| What to do | `send`:<br>1. Read the provider settings and its secret by reference (ConnectorSecretStore.read); check the address with AddressAllowList.<br>2. Build the provider request with the number and the text; call OutsideCallClient.call with the 10 second limit and the breaker.<br>3. Return sent or failed with a safe reason; never log the number, the text or the secret.<br>`isConfigured`: Return true when the settings and the secret reference of the kind are present and complete.<br>`check`: Do a login and sender check with the provider and no message (the suggested test of P-5); return pass or fail with a safe reason.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | ConnectorSecretStore.read (ST-INT02-004-BE-03); AddressAllowList (LLD-EPIC-PLT-01, ST-PLT01-016-BE-02); OutsideCallClient.call (LLD-EPIC-PLT-01, ST-PLT01-016-BE-01) |
| Test first | Cases TC-INT02-006-E01, TC-INT02-006-E02, TC-INT02-006-E03, TC-INT02-006-E04, TC-INT02-006-E05, TC-INT02-006-E06, TC-INT02-006-P01, TC-INT02-006-P02, TC-INT02-006-P03, TC-INT02-006-P04, TC-INT02-006-P05, TC-INT02-006-P06, TC-INT02-006-S01. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/messaging/src/adapters/text-message-provider.adapter.ts` |
| OWASP | A10 · AC-SEC-INT02-X-21 · Only addresses on the provider list or the configured allow list are called |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT02-006-E01, TC-INT02-006-E02, TC-INT02-006-E03, TC-INT02-006-E04, TC-INT02-006-E05, TC-INT02-006-E06, TC-INT02-006-P01, TC-INT02-006-P02, TC-INT02-006-P03, TC-INT02-006-P04, TC-INT02-006-P05, TC-INT02-006-P06, TC-INT02-006-S01). The security test TC-INT02-006-S01 of AC-SEC-INT02-X-21 passes, and `@owasp A10 AC-SEC-INT02-X-21` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-006-BE-02 TextMessageStubAdapter

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/messaging/src/adapters/text-message-stub.adapter.ts` (-). Test file: `libs/messaging/src/adapters/text-message-stub.adapter.spec.ts`. |
| Classes and methods | TextMessageStubAdapter: send, isConfigured, check |
| What to do | `send`: Record the number and text in memory and return sent; a test reads what was recorded.<br>`isConfigured`: Return true.<br>`check`: Return pass. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-INT02-006. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/messaging/src/adapters/text-message-stub.adapter.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-006-BE-03 SpeechProviderAdapter

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/speech/src/adapters/speech-provider.adapter.ts` (OutsideCallClient). Test file: `libs/speech/src/adapters/speech-provider.adapter.spec.ts`. |
| Classes and methods | SpeechProviderAdapter: check, recognise, synthesise |
| What to do | `check`: Do a light call to the provider (a status or empty request); return pass or fail with a safe reason.<br>`recognise`:<br>1. Send the audio of the customer's question with the language; return the recognised text or a failure with a safe reason.<br>2. Time limit 10 seconds; no audio or text is logged.<br>`synthesise`: Send the answer text with the language; return the audio address or bytes or a failure with a safe reason. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-INT02-006. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/speech/src/adapters/speech-provider.adapter.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-006-BE-04 SpeechStubAdapter

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/speech/src/adapters/speech-stub.adapter.ts` (-). Test file: `libs/speech/src/adapters/speech-stub.adapter.spec.ts`. |
| Classes and methods | SpeechStubAdapter: check, recognise, synthesise |
| What to do | `check`: Return pass.<br>`recognise`: Return the text given to seed() for this audio, or an empty text.<br>`synthesise`: Return a fixed short audio marker. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-INT02-006. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/speech/src/adapters/speech-stub.adapter.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-006-BE-05 AnswerProviderAdapter

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/language-model/src/adapters/answer-provider.adapter.ts` (OutsideCallClient). Test file: `libs/language-model/src/adapters/answer-provider.adapter.spec.ts`. |
| Classes and methods | AnswerProviderAdapter: check, answer |
| What to do | `check`: Do a light call to the provider; return pass or fail with a safe reason.<br>`answer`:<br>1. Send the question and the allowed context; return the answer text or a failure with a safe reason.<br>2. Time limit 10 seconds; the question and answer are not logged. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-INT02-006. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/language-model/src/adapters/answer-provider.adapter.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-006-BE-06 AnswerStubAdapter

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/language-model/src/adapters/answer-stub.adapter.ts` (-). Test file: `libs/language-model/src/adapters/answer-stub.adapter.spec.ts`. |
| Classes and methods | AnswerStubAdapter: check, answer |
| What to do | `check`: Return pass.<br>`answer`: Return the answer given to seed() for this question, or a fixed 'no answer' text. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-INT02-006. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/language-model/src/adapters/answer-stub.adapter.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-006-BE-07 ConnectorCallService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `libs/integrations/src/services/connector-call.service.ts` (OutsideCallClient, OutsideCallFailedException, CircuitBreaker, ConcurrencyCap, RetryPolicy, MaskedLogger). Test file: `libs/integrations/src/services/connector-call.service.spec.ts`. |
| Classes and methods | ConnectorCallService: call |
| What to do | **Call OutsideCallClient.call** (LLD-EPIC-PLT-01, ST-PLT01-016-BE-01) for control A10; do not rebuild it.<br>**Call CircuitBreaker.allow** (LLD-EPIC-PLT-01, ST-PLT01-016-BE-05) for control A10; do not rebuild it.<br>`call`:<br>1. ConnectorFactory.forTenant(kind) gives the adapter.<br>2. OutsideCallClient.call with the platform time limit (10 seconds suggested): the address is checked first (ConnectorAddressRules over AddressAllowList); inside the client CircuitBreaker.allow stops calls to a failing provider for a short time, ConcurrencyCap limits calls at once and RetryPolicy.nextDelay waits longer each time up to 3 tries. A failure becomes OutsideCallFailedException with no provider text.<br>3. On failure ConnectorFailureLog.record (safe reason, attempts).<br>4. Return only a neutral message to the caller; customer data, progress and results are untouched. |
| Depends on | ConnectorFactory.forTenant (ST-INT02-001-BE-06); ConnectorAddressRules.assertAllowed (ST-INT02-003-BE-04); OutsideCallClient.call (LLD-EPIC-PLT-01, ST-PLT01-016-BE-01); ConnectorFailureLog.record (ST-INT02-006-BE-10); AddressAllowList (LLD-EPIC-PLT-01, ST-PLT01-016-BE-02); CircuitBreaker.allow (LLD-EPIC-PLT-01, ST-PLT01-016-BE-05); ConcurrencyCap (LLD-EPIC-PLT-01, ST-PLT01-016-BE-06); RetryPolicy.nextDelay (LLD-EPIC-PLT-01, ST-PLT01-016-BE-04); OutsideCallFailedException (LLD-EPIC-PLT-01, ST-PLT01-016-BE-07) |
| Test first | Cases TC-INT02-006-S02, TC-INT02-006-S03. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/services/connector-call.service.ts` |
| OWASP | A10 · AC-SEC-INT02-X-22; AC-SEC-INT02-X-23 · Slow or failing provider: time limit, failure handled, no provider detail returned; Retries wait longer and stop; breaker stops calls for a time; calls at once capped |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT02-006-S02, TC-INT02-006-S03). The security test TC-INT02-006-S02 of AC-SEC-INT02-X-22 passes, and `@owasp A10 AC-SEC-INT02-X-22` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-INT02-006-S03 of AC-SEC-INT02-X-23 passes, and `@owasp A10 AC-SEC-INT02-X-23` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-006-BE-08 ConnectorTextMessage

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/integrations/src/services/connector-text-message.service.ts` (-). Test file: `libs/integrations/src/services/connector-text-message.service.spec.ts`. |
| Classes and methods | ConnectorTextMessage: isConfigured, send |
| What to do | `isConfigured`:<br>1. Ask ConnectorFactory.forTenant for the text message adapter; false when the tenant has none (not set up).<br>2. Return adapter.isConfigured() otherwise.<br>`send`:<br>1. isConfigured: ConnectorFactory.forTenant(text message) without a setting answers false, so the caller reports 'not set up'.<br>2. send passes the message and the send key to ConnectorCallService.call; the key is the provider's idempotency key, so a success is never repeated by a retry. |
| Depends on | ConnectorFactory.forTenant (ST-INT02-001-BE-06); ConnectorCallService.call (ST-INT02-006-BE-07) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-INT02-006. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/services/connector-text-message.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-006-BE-09 ConnectorSendPublisher

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/integrations/src/services/connector-send-publisher.service.ts` (OutboxWriter, TransactionHelper). Test file: `libs/integrations/src/services/connector-send-publisher.service.spec.ts`. |
| Classes and methods | ConnectorSendPublisher: enqueue |
| What to do | `enqueue`:<br>1. Build a ConnectorSendMessage with tenant, kind, operation, payload reference and a send key (a hash of tenant, kind, operation and payload id).<br>2. Write it to the outbox in the caller's transaction (OutboxWriter.add) so that a rolled-back action sends nothing. |
| Depends on | ConnectorSendMessage (ST-INT02-006-BE-14); OutboxWriter.add (LLD-EPIC-PLT-01, ST-PLT01-006-BE-02) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-INT02-006. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/services/connector-send-publisher.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-006-BE-10 ConnectorFailureLog

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/integrations/src/services/connector-failure-log.service.ts` (MaskedLogger, SecurityEventEmitter). Test file: `libs/integrations/src/services/connector-failure-log.service.spec.ts`. |
| Classes and methods | ConnectorFailureLog: record, countRecent |
| What to do | `record`:<br>1. SecretMasker.maskOne over the reason.<br>2. Write the row (tenant, kind, time, safe reason, attempts).<br>3. No secret and no personal value reach the row or the log line (MaskedLogger).<br>`countRecent`:<br>1. Count the connector_failure rows of the tenant and kind in the last minute (the breaker window, suggested).<br>2. Return the number; the breaker opens when it reaches the limit. |
| Depends on | SecretMasker.maskOne (ST-INT02-002-BE-06); ConnectorFailureRepository.add (ST-INT02-006-BE-12); MaskedLogger (LLD-EPIC-PLT-01, ST-PLT01-011-BE-03) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-INT02-006. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/services/connector-failure-log.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-006-BE-11 ConnectorFailure

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/integrations/src/models/connector-failure.model.ts` (BaseModel). Test file: `libs/integrations/src/models/connector-failure.model.spec.ts`. |
| Classes and methods | ConnectorFailure: (model) |
| What to do | 1. Table connector_failure: id, tenant_id, kind, occurred_at, safe_reason, attempts, job_ref<br>2. Rule: Written by the send job; reason text passes SecretMasker first; no read operation (alarms and support only) |
| Depends on | SecretMasker (ST-INT02-002-BE-06) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-INT02-006. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/models/connector-failure.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-006-BE-12 ConnectorFailureRepository

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/integrations/src/repositories/connector-failure/contract.ts` (-) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `libs/integrations/src/repositories/connector-failure/contract.spec.ts`. |
| Classes and methods | ConnectorFailureRepository: add, countRecent |
| What to do | `add`:<br>1. Insert the row of table connector_failure in one statement; tenant_id comes from TenantContext, never from the caller; return the stored row.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, kind, occurred_at, safe_reason, attempts, job_ref<br>`countRecent`:<br>1. Count or total the rows of table connector_failure for the tenant in one aggregate query; the filter values are bound; return numbers only, no row.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, kind, occurred_at, safe_reason, attempts, job_ref |
| Depends on | TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); ConnectorFailure (ST-INT02-006-BE-11) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-INT02-006. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/repositories/connector-failure/contract.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-006-BE-13 CreateConnectorFailureMigration

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `migrations/YYYYMMDDHHmm_create_connector_failure.ts` (TenantPolicyBuilder). |
| Classes and methods | CreateConnectorFailureMigration: up, down |
| What to do | `up`:<br>1. Create table connector_failure with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>2. Columns of connector_failure: id, tenant_id, kind, occurred_at, safe_reason, attempts, job_ref<br>`down`: Drop connector_failure in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-INT02-006. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/migrations/YYYYMMDDHHmm_create_connector_failure.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-006-BE-14 ConnectorSendMessage

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `apps/background-worker/src/messages/connector-send.message.ts` (PlainDataReader). Test file: `apps/background-worker/src/messages/connector-send.message.spec.ts`. |
| Classes and methods | ConnectorSendMessage: (schema: tenant, kind, operation, payload ref, send key) |
| What to do | 1. Named in the LLD: schema: tenant, kind, operation, payload ref, send key<br>2. Declare tenantId, kind, operation, payloadRef and sendKey (the same on every retry); the schema is checked when the worker reads it.<br>3. A message that does not fit goes to the dead letter queue. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-INT02-006. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/apps/background-worker/src/messages/connector-send.message.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-006-BE-15 ConnectorSendProcessor

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `apps/background-worker/src/processors/connector-send.processor.ts` (SecurityEventEmitter). Test file: `apps/background-worker/src/processors/connector-send.processor.spec.ts`. |
| Classes and methods | ConnectorSendProcessor: handle, onDeadLetter |
| What to do | `handle`:<br>1. Registered with JobConsumer (LLD-EPIC-PLT-02) for the message type connector.send; the consumer opens the envelope, claims the key (MessageDedupe.claim) and retries with the platform waits.<br>2. PlainDataReader.parse the body (schema only).<br>3. ConnectorCallService.call with the send key.<br>`onDeadLetter`:<br>1. After the last try the consumer calls QueuePort.moveToDeadLetter (LLD-EPIC-PLT-02).<br>2. This method writes the failure record and SecurityEventEmitter.emit raises the alarm.<br>3. The record shows the attempts. |
| Depends on | PlainDataReader.parse (LLD-EPIC-PLT-01, ST-PLT01-002-BE-04); ConnectorCallService.call (ST-INT02-006-BE-07); ConnectorFailureLog.record (ST-INT02-006-BE-10); SecurityEventEmitter.emit (LLD-EPIC-PLT-01, ST-PLT01-013-BE-01) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-INT02-006. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/apps/background-worker/src/processors/connector-send.processor.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-INT02-006-BE-01 | AC-US-INT02-006-01, AC-US-INT02-006-02, AC-US-INT02-006-03, {blue}AC-US-INT02-006-04, AC-US-INT02-006-05, AC-US-INT02-006-06, AC-US-INT02-006-07 | TC-INT02-006-E01, TC-INT02-006-P01, TC-INT02-006-E02, TC-INT02-006-P02, TC-INT02-006-E03, TC-INT02-006-P03, TC-INT02-006-E04, TC-INT02-006-P04, TC-INT02-006-E05, TC-INT02-006-P05, TC-INT02-006-E06, TC-INT02-006-P06, TC-INT02-006-S01 | `libs/messaging/src/adapters/text-message-provider.adapter.ts` | section 6, slice 6 |
| ST-INT02-006-BE-02 | - | - | `libs/messaging/src/adapters/text-message-stub.adapter.ts` | section 6, slice 6 |
| ST-INT02-006-BE-03 | - | - | `libs/speech/src/adapters/speech-provider.adapter.ts` | section 6, slice 6 |
| ST-INT02-006-BE-04 | - | - | `libs/speech/src/adapters/speech-stub.adapter.ts` | section 6, slice 6 |
| ST-INT02-006-BE-05 | - | - | `libs/language-model/src/adapters/answer-provider.adapter.ts` | section 6, slice 6 |
| ST-INT02-006-BE-06 | - | - | `libs/language-model/src/adapters/answer-stub.adapter.ts` | section 6, slice 6 |
| ST-INT02-006-BE-07 | AC-US-INT02-006-08, AC-US-INT02-006-09 | TC-INT02-006-S02, TC-INT02-006-S03 | `libs/integrations/src/services/connector-call.service.ts` | section 6, slice 6 |
| ST-INT02-006-BE-08 | - | - | `libs/integrations/src/services/connector-text-message.service.ts` | section 6, slice 6 |
| ST-INT02-006-BE-09 | - | - | `libs/integrations/src/services/connector-send-publisher.service.ts` | section 6, slice 6 |
| ST-INT02-006-BE-10 | - | - | `libs/integrations/src/services/connector-failure-log.service.ts` | section 6, slice 6 |
| ST-INT02-006-BE-11 | - | - | `libs/integrations/src/models/connector-failure.model.ts` | section 6, slice 6 |
| ST-INT02-006-BE-12 | - | - | `libs/integrations/src/repositories/connector-failure/contract.ts` | section 6, slice 6 |
| ST-INT02-006-BE-13 | - | - | `migrations/YYYYMMDDHHmm_create_connector_failure.ts` | section 6, slice 6 |
| ST-INT02-006-BE-14 | - | - | `apps/background-worker/src/messages/connector-send.message.ts` | section 6, slice 6 |
| ST-INT02-006-BE-15 | - | - | `apps/background-worker/src/processors/connector-send.processor.ts` | section 6, slice 6 |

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
| TBD-INT02-C03 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md, the story and the pseudo-code. |
