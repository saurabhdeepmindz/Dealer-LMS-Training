# Sub-tasks · US-CUS05-004 Tenant's own speech service delivers speech to text and text to speech

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS05-004** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS05-004 Tenant's own speech service delivers speech to text and text to speech |
| Epic | EPIC-CUS-05 (Assistant engine: speech, languages, answer safety rules and fallback (interface epic)) |
| Layer | Integration (back-end classes) |
| Story size | Medium |
| Built from | LLD-EPIC-CUS-05-assistant-engine-v0.1.md, slice 4; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 5 |
| Acceptance criteria | 3 (2 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-CUS05-05 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS05-004-01 | AC-CUS-05-X-02 | Given the tenant has its own speech keys, when speech is used, then the platform uses that tenant's keys and its own speech mapping, and another tenant's keys are never used. | - | TC-CUS05-004-P01 | ST-CUS05-004-BE-01 |
| AC-US-CUS05-004-02 | AC-SEC-CUS-05-X-06 | Given the tenant's speech keys and language-model keys, when the repository, build images and logs are scanned, then no key is found; keys are read per tenant from the secrets store. | TC-CUS05-004-S01 (security) | - | ST-CUS05-004-BE-01 |
| AC-US-CUS05-004-03 | AC-SEC-CUS-05-X-12 | Given a slow or failing speech service, language model or chat component, when the platform calls it, then the call times out, retries back off and stop, a breaker holds further calls, and no provider detail reaches the customer. | TC-CUS05-004-S02 (security) | - | ST-CUS05-004-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AddressAllowList | ST-PLT01-016-BE-02 | ST-CUS05-004-BE-01, ST-CUS05-004-BE-05 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| AssistantSettingsProvider | ST-CUS05-001-BE-02 | ST-CUS05-004-BE-01 |
| SpeechAdapter | ST-CUS05-003-BE-02 | ST-CUS05-004-BE-01 |

## 4. Work order (test first)

Start with card ST-CUS05-004-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS05-004-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS05-004-BE-05 | supporting unit test | OutsideAddresses: list |
| 2 | ST-CUS05-004-BE-03 | supporting unit test | SpeechNotConfiguredException: toBody |
| 3 | ST-CUS05-004-BE-04 | supporting unit test | SpeechProviderFailedException: toBody |
| 4 | ST-CUS05-004-BE-02 | supporting unit test | InMemorySpeech: toText, toSpeech |
| 5 | ST-CUS05-004-BE-01 | TC-CUS05-004-E01, TC-CUS05-004-P01, TC-CUS05-004-S01, TC-CUS05-004-S02 | SpeechFactory: forTenant |

## 5. The sub-tasks

### ST-CUS05-004-BE-01 SpeechFactory

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/speech/src/factory/speech.factory.ts` (new). Test file: `backend/libs/speech/src/factory/speech.factory.spec.ts`. |
| Classes and methods | SpeechFactory: forTenant |
| What to do | `forTenant`: Read the tenant's speech mapping (language to voice and recogniser) through AssistantSettingsProvider.read; no mapping means SpeechNotConfiguredException; return SpeechAdapter set up for the tenant's provider. The provider is not chosen yet (OI-002): one provider entry (address, call rule, key name) is added to OutsideAddresses and AssistantOutsideCalls when it is chosen. A provider failure becomes SpeechProviderFailedException without provider detail (no key, no provider message).<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | AssistantSettingsProvider.read (ST-CUS05-001-BE-02); AddressAllowList.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-016-BE-02); SpeechNotConfiguredException (ST-CUS05-004-BE-03); SpeechAdapter (ST-CUS05-003-BE-02); OutsideAddresses (ST-CUS05-004-BE-05); SpeechProviderFailedException (ST-CUS05-004-BE-04) |
| Test first | Cases TC-CUS05-004-E01, TC-CUS05-004-P01, TC-CUS05-004-S01, TC-CUS05-004-S02. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/libs/speech/src/factory/speech.factory.ts` |
| OWASP | A02, A10 · AC-SEC-CUS-05-X-06; AC-SEC-CUS-05-X-12 · The tenant's speech keys and language-model keys - when the repository, build images and logs are scanned : no key is found; keys are read per tenant from the secrets store.; A slow or failing speech service, language model or chat component - when the platform calls it : the call times out, retries back off and stop, a breaker holds further calls, and no provider detail reaches the customer. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS05-004-E01, TC-CUS05-004-P01, TC-CUS05-004-S01, TC-CUS05-004-S02). The security test TC-CUS05-004-S01 of AC-SEC-CUS-05-X-06 passes, and `@owasp A02 AC-SEC-CUS-05-X-06` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS05-004-S02 of AC-SEC-CUS-05-X-12 passes, and `@owasp A10 AC-SEC-CUS-05-X-12` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS05-004-BE-02 InMemorySpeech

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/speech/src/ports/speech.fakes.ts` (new). Test file: `backend/libs/speech/src/ports/speech.fakes.spec.ts`. |
| Classes and methods | InMemorySpeech: toText, toSpeech |
| What to do | `toText`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`toSpeech`: Behave as the real class will, from the values given to seed(); keep everything in memory. |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-CUS05-004. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/libs/speech/src/ports/speech.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS05-004-BE-03 SpeechNotConfiguredException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/speech/src/errors/speech-not-configured.exception.ts` (new). Test file: `backend/libs/speech/src/errors/speech-not-configured.exception.spec.ts`. |
| Classes and methods | SpeechNotConfiguredException: toBody |
| What to do | `toBody`: Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CUS05-004. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/libs/speech/src/errors/speech-not-configured.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS05-004-BE-04 SpeechProviderFailedException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/speech/src/errors/speech-provider-failed.exception.ts` (new). Test file: `backend/libs/speech/src/errors/speech-provider-failed.exception.spec.ts`. |
| Classes and methods | SpeechProviderFailedException: toBody |
| What to do | `toBody`: Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CUS05-004. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/libs/speech/src/errors/speech-provider-failed.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS05-004-BE-05 OutsideAddresses

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/config/outside-addresses.ts` (extend). Test file: `backend/config/outside-addresses.spec.ts`. |
| Classes and methods | OutsideAddresses: list |
| What to do | `list`:<br>1. Hold the name and address of the chat component and of the tenant's speech service; callers use the name, never an address typed in code.<br>2. AddressAllowList.assertAllowed refuses every other address. The speech provider entry is added when it is chosen (OI-002). |
| Depends on | AddressAllowList.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-016-BE-02) |
| Test first | Unit test: values are read from settings, the defaults hold, a missing or bad value stops the start-up. No case id of its own: it carries US-CUS05-004. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/config/outside-addresses.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS05-004-BE-01 | AC-US-CUS05-004-01, AC-US-CUS05-004-02, AC-US-CUS05-004-03 | TC-CUS05-004-E01, TC-CUS05-004-P01, TC-CUS05-004-S01, TC-CUS05-004-S02 | `backend/libs/speech/src/factory/speech.factory.ts` | section 6, slice 4 |
| ST-CUS05-004-BE-02 | - | - | `backend/libs/speech/src/ports/speech.fakes.ts` | section 6, slice 4 |
| ST-CUS05-004-BE-03 | - | - | `backend/libs/speech/src/errors/speech-not-configured.exception.ts` | section 6, slice 4 |
| ST-CUS05-004-BE-04 | - | - | `backend/libs/speech/src/errors/speech-provider-failed.exception.ts` | section 6, slice 4 |
| ST-CUS05-004-BE-05 | - | - | `backend/config/outside-addresses.ts` | section 6, slice 4 |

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
| TBD-CUS05-05 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-05-assistant-engine-v0.1.md, the story and the pseudo-code. |
