# Sub-tasks · US-CUS01-011 Text message provider delivers the one-time code

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS01-011** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS01-011 Text message provider delivers the one-time code |
| Epic | EPIC-CUS-01 (Welcome, registration, consent and code sign-in) |
| Layer | Integration (back-end classes) |
| Story size | Medium |
| Built from | LLD-EPIC-CUS-01-registration-signin-v0.1.md, slice 11; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 7 |
| Acceptance criteria | 6 (3 security) |
| Contracts | API-AUTH-02 |
| Items decided later (TBD) | TBD-CUS01-05 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS01-011-01 | AC-CUS-02-11 | Given the text message provider fails, when the send job fails three times, then the job goes to the dead-letter queue and an alarm is raised for the one-time code send failures. | - | TC-CUS01-011-P01 | ST-CUS01-011-BE-01 |
| AC-US-CUS01-011-02 | AC-CUS-02-12 | Given the tenant has chosen another text message connector, when a code is requested, then it is sent through that connector with no change to the screens. | - | TC-CUS01-011-P02 | ST-CUS01-011-BE-01 |
| AC-US-CUS01-011-03 | AC-CUS-01-X-01 | Given the tenant has not provided a text message connector, when a code is requested, then the request is refused with a clear error and an alarm is raised for the tenant set-up. | - | TC-CUS01-011-P03 | ST-CUS01-011-BE-01 |
| AC-US-CUS01-011-04 | AC-SEC-CUS-02-06 | Given the text message provider is called, when it is slow or fails, then the call times out, is retried within the stated limit and the failure does not expose provider details to the customer. | TC-CUS01-011-S01 (security) | - | ST-CUS01-011-BE-01 |
| AC-US-CUS01-011-05 | AC-SEC-CUS-01-X-01 | Given the connector settings and keys, when they are read, then they are held in the secret service and never appear in the repository, logs or responses. | TC-CUS01-011-S02 (security) | - | ST-CUS01-011-BE-01 |
| AC-US-CUS01-011-06 | AC-SEC-CUS-01-X-04 | Given the send job, when a step fails after the code record was written, then the writes are undone or the job is retried so that no code exists that was never sent. | TC-CUS01-011-S03 (security) | - | ST-CUS01-011-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| KeyServicePort | ST-PLT01-008-BE-04 | ST-CUS01-011-BE-01 |
| MaskedLogger | ST-PLT01-011-BE-03 | ST-CUS01-011-BE-01 |
| OutboxDispatcher | ST-PLT01-006-BE-05 | ST-CUS01-011-BE-01 |
| OutboxEntryRepository | ST-PLT01-006-BE-04 | ST-CUS01-011-BE-01 |
| OutsideCallClient | ST-PLT01-016-BE-01 | ST-CUS01-011-BE-01 |
| RetryPolicy | ST-PLT01-016-BE-04 | ST-CUS01-011-BE-01 |
| SecurityEventEmitter | ST-PLT01-013-BE-01 | ST-CUS01-011-BE-01 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| FieldCipher | ST-CUS01-003-BE-08 | ST-CUS01-011-BE-01 |
| OneTimeCodeRepository | ST-CUS01-004-BE-09 | ST-CUS01-011-BE-01 |

## 4. Work order (test first)

Start with card ST-CUS01-011-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS01-011-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS01-011-BE-05 | supporting unit test | ConnectorNotConfiguredException: (503) |
| 2 | ST-CUS01-011-BE-06 | supporting unit test | ProviderFailedException: (neutral failure) |
| 3 | ST-CUS01-011-BE-02 | supporting unit test | TextMessagePort: isConfigured, send |
| 4 | ST-CUS01-011-BE-03 | supporting unit test | InMemoryTextMessage: isConfigured, send, seed, failNext |
| 5 | ST-CUS01-011-BE-01 | TC-CUS01-011-E01, TC-CUS01-011-P01, TC-CUS01-011-E02, TC-CUS01-011-P02, TC-CUS01-011-E03, TC-CUS01-011-P03, TC-CUS01-011-S01, TC-CUS01-011-S02, TC-CUS01-011-S03 | SmsSendJob: handle, onDeadLetter |
| 6 | ST-CUS01-011-BE-04 | supporting unit test | SmsTemplate: render |
| 7 | ST-CUS01-011-IN-01 | supporting unit test | SmsDeadLetterAlarm: alarmOnThreshold |

## 5. The sub-tasks

### ST-CUS01-011-BE-01 SmsSendJob

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/messaging/src/services/sms-send-job.service.ts` (new). Test file: `backend/libs/messaging/src/services/sms-send-job.service.spec.ts`. |
| Classes and methods | SmsSendJob: handle, onDeadLetter |
| What to do | **Call OutboxDispatcher.dispatch** (LLD-EPIC-PLT-01, ST-PLT01-006-BE-05) for control A04; do not rebuild it.<br>**Call KeyServicePort.getKey** (LLD-EPIC-PLT-01, ST-PLT01-008-BE-04) for control A05; do not rebuild it.<br>**Call OutsideCallClient.call** (LLD-EPIC-PLT-01, ST-PLT01-016-BE-01) for control A10; do not rebuild it.<br>`handle`:<br>1. Read the outbox entry; decrypt the code with FieldCipher.decrypt.<br>2. SmsTemplate.render in the customer's language (wording suggested: programme name, the six digits, the life in minutes).<br>3. TextMessagePort.send; the adapter reads the tenant's connector settings and keys from the secret service (KeyServicePort.getKey), never from the repository, log or response and calls the provider through OutsideCallClient.call (time limit, retry with growing waits, breaker).<br>4. On success mark done and clear the stored code.<br>5. On failure map to ProviderFailedException with no provider detail; the dispatcher retries up to three times.<br>6. No code or provider text goes to a log (MaskedLogger).<br>`onDeadLetter`: After the third failure: OneTimeCodeRepository.markUnsent (so that no usable code exists that was never sent), SecurityEventEmitter.emit raises the alarm, the entry stays visible with the attempts.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | FieldCipher.decrypt (ST-CUS01-003-BE-08); SmsTemplate.render (ST-CUS01-011-BE-04); TextMessagePort.send (ST-CUS01-011-BE-02); KeyServicePort.getKey (LLD-EPIC-PLT-01, ST-PLT01-008-BE-04); OutsideCallClient.call (LLD-EPIC-PLT-01, ST-PLT01-016-BE-01); OutboxDispatcher.dispatch (LLD-EPIC-PLT-01, ST-PLT01-006-BE-05); MaskedLogger.error (LLD-EPIC-PLT-01, ST-PLT01-011-BE-03); OneTimeCodeRepository.markUnsent (ST-CUS01-004-BE-09); SecurityEventEmitter.emit (LLD-EPIC-PLT-01, ST-PLT01-013-BE-01); OutboxEntryRepository.markFailed (LLD-EPIC-PLT-01, ST-PLT01-006-BE-04); RetryPolicy.canRetry (LLD-EPIC-PLT-01, ST-PLT01-016-BE-04); ProviderFailedException (ST-CUS01-011-BE-06) |
| Test first | Cases TC-CUS01-011-E01, TC-CUS01-011-E02, TC-CUS01-011-E03, TC-CUS01-011-P01, TC-CUS01-011-P02, TC-CUS01-011-P03, TC-CUS01-011-S01, TC-CUS01-011-S02, TC-CUS01-011-S03. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/messaging/src/services/sms-send-job.service.ts` |
| OWASP | A04, A05, A10 · AC-SEC-CUS-01-X-01; AC-SEC-CUS-01-X-04; AC-SEC-CUS-02-06 · If a step fails after the code record is written, the writes are undone or the job is retried so that no code exists that was never sent; Connector settings and keys are held in the secret service and never in the repository, logs or responses; The provider call times out, is retried within the limit and shows no provider detail to the customer |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS01-011-E01, TC-CUS01-011-E02, TC-CUS01-011-E03, TC-CUS01-011-P01, TC-CUS01-011-P02, TC-CUS01-011-P03, TC-CUS01-011-S01, TC-CUS01-011-S02, TC-CUS01-011-S03). The security test TC-CUS01-011-S01 of AC-SEC-CUS-02-06 passes, and `@owasp A10 AC-SEC-CUS-02-06` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS01-011-S02 of AC-SEC-CUS-01-X-01 passes, and `@owasp A05 AC-SEC-CUS-01-X-01` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS01-011-S03 of AC-SEC-CUS-01-X-04 passes, and `@owasp A04 AC-SEC-CUS-01-X-04` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-011-BE-02 TextMessagePort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/messaging/src/ports/text-message.port.ts` (new). Test file: `backend/libs/messaging/src/ports/text-message.port.spec.ts`. |
| Classes and methods | TextMessagePort: isConfigured, send |
| What to do | Contract of isConfigured: input, answer and refusals as in the register of LLD section 3 (Implemented by the connector adapter of EPIC-INT-02; every text message of the platform goes through it.).<br>`isConfigured`: Contract of send: input, answer and refusals as in the register of LLD section 3 (Implemented by the connector adapter of EPIC-INT-02; every text message of the platform goes through it.). |
| Depends on | none (can start at once) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-CUS01-011. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/messaging/src/ports/text-message.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-011-BE-03 InMemoryTextMessage

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/messaging/src/ports/text-message.fakes.ts` (new). Test file: `backend/libs/messaging/src/ports/text-message.fakes.spec.ts`. |
| Classes and methods | InMemoryTextMessage: isConfigured, send, seed, failNext |
| What to do | `isConfigured`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`send`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`seed`: Fill the stand-in with the values a test wants (tenant, dealer, look ...).<br>`failNext`: Make the next call fail once, so that the retry and dead-letter tests can run. |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-CUS01-011. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/messaging/src/ports/text-message.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-011-BE-04 SmsTemplate

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/messaging/src/services/sms-template.service.ts` (new). Test file: `backend/libs/messaging/src/services/sms-template.service.spec.ts`. |
| Classes and methods | SmsTemplate: render |
| What to do | `render`:<br>1. Choose the text for the language (en or hi) from data; fill the programme name, the six digits and the life in minutes (wording suggested, point P-10).<br>2. Return the plain text; the code is not logged. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS01-011. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/messaging/src/services/sms-template.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-011-BE-05 ConnectorNotConfiguredException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/messaging/src/errors/connector-not-configured.exception.ts` (new). Test file: `backend/libs/messaging/src/errors/connector-not-configured.exception.spec.ts`. |
| Classes and methods | ConnectorNotConfiguredException: (503) |
| What to do | 1. LLD says: (503)<br>2. Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CUS01-011. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/messaging/src/errors/connector-not-configured.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-011-BE-06 ProviderFailedException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/messaging/src/errors/provider-failed.exception.ts` (new). Test file: `backend/libs/messaging/src/errors/provider-failed.exception.spec.ts`. |
| Classes and methods | ProviderFailedException: (neutral failure) |
| What to do | 1. LLD says: (neutral failure)<br>2. Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CUS01-011. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/messaging/src/errors/provider-failed.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-011-IN-01 SmsDeadLetterAlarm

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `infra/monitoring/sms-dead-letter-alarm.tf` (new). |
| Classes and methods | SmsDeadLetterAlarm: alarmOnThreshold |
| What to do | 1. Alarm when one or more entries of effect sms.send-code are in the dead-letter state (threshold suggested: 1 in 5 minutes).<br>2. The alarm names the tenant and the count only; no number and no code. |
| Depends on | none (can start at once) |
| Test first | Plan check and a test fire of the alarm in the test environment. No case id of its own: it carries US-CUS01-011. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/infra/monitoring/sms-dead-letter-alarm.tf` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS01-011-BE-01 | AC-US-CUS01-011-01, AC-US-CUS01-011-02, AC-US-CUS01-011-03, AC-US-CUS01-011-04, AC-US-CUS01-011-05, AC-US-CUS01-011-06 | TC-CUS01-011-E01, TC-CUS01-011-P01, TC-CUS01-011-E02, TC-CUS01-011-P02, TC-CUS01-011-E03, TC-CUS01-011-P03, TC-CUS01-011-S01, TC-CUS01-011-S02, TC-CUS01-011-S03 | `backend/libs/messaging/src/services/sms-send-job.service.ts` | section 6, slice 11 |
| ST-CUS01-011-BE-02 | - | - | `backend/libs/messaging/src/ports/text-message.port.ts` | section 6, slice 11 |
| ST-CUS01-011-BE-03 | - | - | `backend/libs/messaging/src/ports/text-message.fakes.ts` | section 6, slice 11 |
| ST-CUS01-011-BE-04 | - | - | `backend/libs/messaging/src/services/sms-template.service.ts` | section 6, slice 11 |
| ST-CUS01-011-BE-05 | - | - | `backend/libs/messaging/src/errors/connector-not-configured.exception.ts` | section 6, slice 11 |
| ST-CUS01-011-BE-06 | - | - | `backend/libs/messaging/src/errors/provider-failed.exception.ts` | section 6, slice 11 |
| ST-CUS01-011-IN-01 | - | - | `infra/monitoring/sms-dead-letter-alarm.tf` | section 6, slice 11 |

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
| P-3 | TextMessagePort, TenantSettingsPort, DealerTokenPort, KioskRegistrationPort are written here as stand-ins | {blue}Accept; the owner epics implement them and may move the port file with the same methods{/blue} | open |
| P-6 | The code is kept encrypted in the outbox payload until sent | {blue}Ask the platform for a clear-payload option on OutboxEntryRepository.markDone; until then SmsSendJob clears it{/blue} | open |
| TBD-CUS01-05 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-01-registration-signin-v0.1.md, the story and the pseudo-code. |
