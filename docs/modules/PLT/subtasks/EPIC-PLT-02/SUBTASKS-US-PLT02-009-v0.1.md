# Sub-tasks · US-PLT02-009 The assistant's speech and text-message providers fail without stopping the programme

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-PLT02-009** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-PLT02-009 The assistant's speech and text-message providers fail without stopping the programme |
| Epic | EPIC-PLT-02 (Platform foundation, rollout and monitoring) |
| Layer | Integration (back-end classes) |
| Story size | Medium |
| Built from | LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md, slice 9; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 5 |
| Acceptance criteria | 2 (1 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-PLT02-06 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-PLT02-009-01 | AC-PLT02-X-16 | Given a slow or failing speech service, when a customer asks a question, then the answer is shown as text first and spoken later, and the rest of the programme (lessons, quiz, certificate) keeps working. | - | TC-PLT02-009-P01 | ST-PLT02-009-BE-01 |
| AC-US-PLT02-009-02 | AC-SEC-PLT02-X-13 | Given a request to a connected provider (speech, text message), when the provider is slow or fails, then the call times out, retries wait longer each time and stop after a stated number, and no internal detail reaches the customer. | TC-PLT02-009-S01 (security) | - | ST-PLT02-009-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| CircuitBreaker | ST-PLT01-016-BE-05 | ST-PLT02-009-BE-01 |
| OutsideCallClient | ST-PLT01-016-BE-01 | ST-PLT02-009-BE-01 |
| RetryPolicy | ST-PLT01-016-BE-04 | ST-PLT02-009-BE-01 |

## 4. Work order (test first)

Start with card ST-PLT02-009-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-PLT02-009-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-PLT02-009-BE-01 | TC-PLT02-009-E01, TC-PLT02-009-P01, TC-PLT02-009-S01 | ProviderCallPolicy: forTarget |
| 2 | ST-PLT02-009-BE-03 | supporting unit test | SpeechFallbackPolicy: decide |
| 3 | ST-PLT02-009-BE-02 | supporting unit test | ProviderTimeouts: (settings per target: speech, text message; time limit, retries) |
| 4 | ST-PLT02-009-BE-04 | supporting unit test | SpeechOutcome: (interface: spoken, textOnly, reason code) |
| 5 | ST-PLT02-009-BE-05 | supporting unit test | ProviderFailureSpec: assertTimeoutRetriesStop, assertNoDetailInAnswer, assertProgrammeKeepsWorking |

## 5. The sub-tasks

### ST-PLT02-009-BE-01 ProviderCallPolicy

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/messaging/src/policies/provider-call.policy.ts` (new). Test file: `libs/messaging/src/policies/provider-call.policy.spec.ts`. |
| Classes and methods | ProviderCallPolicy: forTarget |
| What to do | **Call OutsideCallClient, RetryPolicy, CircuitBreaker** (LLD-EPIC-PLT-01) for control A10; do not rebuild it.<br>`forTarget`: Return the time limit and the retry limit of the named target from ProviderTimeouts; the call itself is made by OutsideCallClient.call, which applies the allowed address list, RetryPolicy.nextDelay (growing waits), CircuitBreaker.allow and the stop after the stated number. The answer to the customer never carries provider detail.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | ProviderTimeouts (ST-PLT02-009-BE-02); OutsideCallClient.call (LLD-EPIC-PLT-01, ST-PLT01-016-BE-01); RetryPolicy.nextDelay (LLD-EPIC-PLT-01, ST-PLT01-016-BE-04); CircuitBreaker.allow (LLD-EPIC-PLT-01, ST-PLT01-016-BE-05) |
| Test first | Cases TC-PLT02-009-E01, TC-PLT02-009-P01, TC-PLT02-009-S01. Unit test: each rule at its limit, one below and one above. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/messaging/src/policies/provider-call.policy.ts` |
| OWASP | A10 · AC-SEC-PLT02-X-13 · The call times out, retries wait longer each time and stop after a stated number, and no internal detail reaches the customer |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-PLT02-009-E01, TC-PLT02-009-P01, TC-PLT02-009-S01). The security test TC-PLT02-009-S01 of AC-SEC-PLT02-X-13 passes, and `@owasp A10 AC-SEC-PLT02-X-13` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-009-BE-02 ProviderTimeouts

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `config/provider-timeouts.ts` (new). Test file: `config/provider-timeouts.spec.ts`. |
| Classes and methods | ProviderTimeouts: (settings per target: speech, text message; time limit, retries) |
| What to do | 1. LLD says: (settings per target: speech, text message; time limit, retries)<br>2. Per the LLD slice 9: (settings per target: speech, text message; time limit, retries) |
| Depends on | none (can start at once) |
| Test first | Unit test beside the file. No case id of its own: it carries US-PLT02-009. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/config/provider-timeouts.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-009-BE-03 SpeechFallbackPolicy

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/speech/src/policies/speech-fallback.policy.ts` (new). Test file: `libs/speech/src/policies/speech-fallback.policy.spec.ts`. |
| Classes and methods | SpeechFallbackPolicy: decide |
| What to do | `decide`: If the speech call timed out, failed or the breaker is open: textOnly with a reason code (logged, not shown); otherwise spoken. The text answer is always returned first. |
| Depends on | ProviderCallPolicy.forTarget (ST-PLT02-009-BE-01) |
| Test first | Unit test: each rule at its limit, one below and one above. No case id of its own: it carries US-PLT02-009. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/speech/src/policies/speech-fallback.policy.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-009-BE-04 SpeechOutcome

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/speech/src/interfaces/speech-outcome.interface.ts` (new). Test file: `libs/speech/src/interfaces/speech-outcome.interface.spec.ts`. |
| Classes and methods | SpeechOutcome: (interface: spoken, textOnly, reason code) |
| What to do | 1. LLD says: (interface: spoken, textOnly, reason code)<br>2. Per the LLD slice 9: (interface: spoken, textOnly, reason code) |
| Depends on | none (can start at once) |
| Test first | Unit test beside the file. No case id of its own: it carries US-PLT02-009. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/speech/src/interfaces/speech-outcome.interface.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-009-BE-05 ProviderFailureSpec

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `tests/api/provider-failure.spec.ts` (new). Test file: `tests/api/provider-failure.spec.spec.ts`. |
| Classes and methods | ProviderFailureSpec: assertTimeoutRetriesStop, assertNoDetailInAnswer, assertProgrammeKeepsWorking |
| What to do | `assertTimeoutRetriesStop`: assertTimeoutRetriesStop of ProviderFailureSpec for the story (the assistant's speech and text-message providers fail without stopping the programme): follow the LLD slice 9; keep the method within 30 lines.<br>`assertNoDetailInAnswer`: assertNoDetailInAnswer of ProviderFailureSpec for the story (the assistant's speech and text-message providers fail without stopping the programme): follow the LLD slice 9; keep the method within 30 lines.<br>`assertProgrammeKeepsWorking`: assertProgrammeKeepsWorking of ProviderFailureSpec for the story (the assistant's speech and text-message providers fail without stopping the programme): follow the LLD slice 9; keep the method within 30 lines. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the file. No case id of its own: it carries US-PLT02-009. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/tests/api/provider-failure.spec.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-PLT02-009-BE-01 | AC-US-PLT02-009-01, AC-US-PLT02-009-02 | TC-PLT02-009-E01, TC-PLT02-009-P01, TC-PLT02-009-S01 | `libs/messaging/src/policies/provider-call.policy.ts` | section 6, slice 9 |
| ST-PLT02-009-BE-02 | - | - | `config/provider-timeouts.ts` | section 6, slice 9 |
| ST-PLT02-009-BE-03 | - | - | `libs/speech/src/policies/speech-fallback.policy.ts` | section 6, slice 9 |
| ST-PLT02-009-BE-04 | - | - | `libs/speech/src/interfaces/speech-outcome.interface.ts` | section 6, slice 9 |
| ST-PLT02-009-BE-05 | - | - | `tests/api/provider-failure.spec.ts` | section 6, slice 9 |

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
| TBD-PLT02-06 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md, the story and the pseudo-code. |
