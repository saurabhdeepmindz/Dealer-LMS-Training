# Sub-tasks · US-CUS05-003 Platform turns a customer's speech into text and discards the clip

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS05-003** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS05-003 Platform turns a customer's speech into text and discards the clip |
| Epic | EPIC-CUS-05 (Assistant engine: speech, languages, answer safety rules and fallback (interface epic)) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-CUS-05-assistant-engine-v0.1.md, slice 3; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 4 |
| Acceptance criteria | 6 (2 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-CUS05-05 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS05-003-01 | AC-CUS-05-X-01 | Given the platform receives a speech clip in English, Hindi or Hinglish, when it is processed (API-AST-04 (US-CUS04-004)), then the platform returns the text and the answer is given back as text and speech in the customer's language (Hinglish handling: open point P-2). | TC-CUS05-003-J01 | TC-CUS05-003-P01 | ST-CUS05-003-BE-01 |
| AC-US-CUS05-003-02 | AC-CUS-05-X-04 | Given a speech clip has been turned into text or the call has failed, when processing ends, then no voice recording is stored anywhere. | TC-CUS05-003-J02 | TC-CUS05-003-P02 | ST-CUS05-003-BE-01 |
| {blue}AC-US-CUS05-003-03{/blue} | AC-CUS-05-X-05 | {blue}Given speech is not available (no keys, service down, or no microphone), when the customer opens the assistant, then text input works and the customer loses no progress.{/blue} | TC-CUS05-003-J03 | TC-CUS05-003-P03 | ST-CUS05-003-BE-01 |
| AC-US-CUS05-003-04 | AC-CUS-05-X-06 | Given the tenant's voice conversation length (5 minutes by default), when the customer has used the microphone for that time, then the platform stops accepting speech and typing still works; the length is a tenant setting. | TC-CUS05-003-J04 | TC-CUS05-003-P04 | ST-CUS05-003-BE-01 |
| AC-US-CUS05-003-05 | AC-SEC-CUS-05-X-05 | Given a speech clip, a typed question or a stored record, when it is read from storage or from a log line, then no voice recording, name or mobile number is present and sensitive fields are masked. | TC-CUS05-003-S01 (security) | - | ST-CUS05-003-BE-02 |
| AC-US-CUS05-003-06 | AC-SEC-CUS-05-X-07 | Given a speech clip that is of the wrong type, too long or too large, when it is sent, then it is refused with the standard error and nothing is kept. | TC-CUS05-003-S02 (security) | - | ST-CUS05-003-BE-02 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| FileChecker | ST-PLT01-004-BE-01 | ST-CUS05-003-BE-02 |
| KeyServicePort | ST-PLT01-008-BE-04 | ST-CUS05-003-BE-02 |
| LogMasker | ST-PLT01-011-BE-02 | ST-CUS05-003-BE-02 |
| MaskedLogger | ST-PLT01-011-BE-03 | ST-CUS05-003-BE-02 |
| OutsideCallClient | ST-PLT01-016-BE-01 | ST-CUS05-003-BE-02 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| AssistantSettingsProvider | ST-CUS05-001-BE-02 | ST-CUS05-003-BE-03 |

## 4. Work order (test first)

Start with card ST-CUS05-003-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS05-003-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS05-003-BE-04 | supporting unit test | SpeechUnavailableException: toBody |
| 2 | ST-CUS05-003-BE-01 | TC-CUS05-003-J01, TC-CUS05-003-P01, TC-CUS05-003-J02, TC-CUS05-003-P02, TC-CUS05-003-J03, TC-CUS05-003-P03, TC-CUS05-003-J04, TC-CUS05-003-P04 | SpeechPort: toText, toSpeech |
| 3 | ST-CUS05-003-BE-03 | supporting unit test | VoiceBudgetPolicy: assertWithinBudget |
| 4 | ST-CUS05-003-BE-02 | TC-CUS05-003-S01, TC-CUS05-003-S02 | SpeechAdapter: toText, toSpeech |

## 5. The sub-tasks

### ST-CUS05-003-BE-01 SpeechPort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/speech/src/ports/speech.port.ts` (new). Test file: `backend/libs/speech/src/ports/speech.port.spec.ts`. |
| Classes and methods | SpeechPort: toText, toSpeech |
| What to do | Contract of toText: input, answer and refusals as in the register of LLD section 3 (Domain code and the intake service of EPIC-CUS-04 import the port only.).<br>`toText`: Contract of toSpeech: input, answer and refusals as in the register of LLD section 3 (Domain code and the intake service of EPIC-CUS-04 import the port only.).<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | none (can start at once) |
| Test first | Cases TC-CUS05-003-J01, TC-CUS05-003-J02, TC-CUS05-003-J03, TC-CUS05-003-J04, TC-CUS05-003-P01, TC-CUS05-003-P02, TC-CUS05-003-P03, TC-CUS05-003-P04. Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/libs/speech/src/ports/speech.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS05-003-J01, TC-CUS05-003-J02, TC-CUS05-003-J03, TC-CUS05-003-J04, TC-CUS05-003-P01, TC-CUS05-003-P02, TC-CUS05-003-P03, TC-CUS05-003-P04). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS05-003-BE-02 SpeechAdapter

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/speech/src/adapters/speech.adapter.ts` (new). Test file: `backend/libs/speech/src/adapters/speech.adapter.spec.ts`. |
| Classes and methods | SpeechAdapter: toText, toSpeech |
| What to do | **Call LogMasker** (LLD-EPIC-PLT-01, ST-PLT01-011-BE-02) for control A02; do not rebuild it.<br>**Call MaskedLogger** (LLD-EPIC-PLT-01, ST-PLT01-011-BE-03) for control A02; do not rebuild it.<br>**Call KeyServicePort** (LLD-EPIC-PLT-01, ST-PLT01-008-BE-04) for control A02; do not rebuild it.<br>**Call FileChecker** (LLD-EPIC-PLT-01, ST-PLT01-004-BE-01) for control A03; do not rebuild it.<br>`toText`:<br>1. FileChecker.check again on the clip (control: real type read from the first bytes, length and size against the tenant's spoken-question limit; the first check is SpeechClipPolicy of EPIC-CUS-04, this one stops a clip that reaches the adapter another way).<br>2. VoiceBudgetPolicy.assertWithinBudget against the tenant's voice conversation length; when used up speech is refused and typing works.<br>3. SpeechCallRunner.run(tenant, clip, 'toText') of EPIC-CUS-04: it reads the key through KeyServicePort.getKey (control: the key is never in code, logs or responses), calls the provider through OutsideCallClient, disposes of the clip in a finally step through ClipDisposer (control: no recording stored) and logs through MaskedLogger and LogMasker (control: no clip, name or number in any log).<br>4. Return the text; on failure SpeechUnavailableException (state speech-not-available).<br>`toSpeech`:<br>1. VoiceBudgetPolicy.assertWithinBudget; read the key only through KeyServicePort.getKey; call the provider through OutsideCallClient with the rule of AssistantOutsideCalls.speechRule.<br>2. Return the audio for the answer; nothing is stored. On failure throw SpeechUnavailableException (no provider detail, no key). |
| Depends on | FileChecker.check (LLD-EPIC-PLT-01, ST-PLT01-004-BE-01); VoiceBudgetPolicy.assertWithinBudget (ST-CUS05-003-BE-03); SpeechCallRunner.run (owner epic or framework; use the stand-in port until it exists); KeyServicePort.getKey (LLD-EPIC-PLT-01, ST-PLT01-008-BE-04); ClipDisposer.dispose (owner epic or framework; use the stand-in port until it exists); MaskedLogger.log (LLD-EPIC-PLT-01, ST-PLT01-011-BE-03); OutsideCallClient (LLD-EPIC-PLT-01, ST-PLT01-016-BE-01); LogMasker (LLD-EPIC-PLT-01, ST-PLT01-011-BE-02); SpeechUnavailableException (ST-CUS05-003-BE-04) |
| Test first | Cases TC-CUS05-003-S01, TC-CUS05-003-S02. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/libs/speech/src/adapters/speech.adapter.ts` |
| OWASP | A02, A03 · AC-SEC-CUS-05-X-05; AC-SEC-CUS-05-X-06; AC-SEC-CUS-05-X-07 · A speech clip, a typed question or a stored record - when it is read from storage or from a log line : no voice recording, name or mobile number is present and sensitive fields are masked.; The tenant's speech keys and language-model keys - when the repository, build images and logs are scanned : no key is found; keys are read per tenant from the secrets store.; A speech clip that is of the wrong type, too long or too large - when it is sent : it is refused with the standard error and nothing is kept. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS05-003-S01, TC-CUS05-003-S02). The security test TC-CUS05-003-S01 of AC-SEC-CUS-05-X-05 passes, and `@owasp A02 AC-SEC-CUS-05-X-05` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS05-003-S02 of AC-SEC-CUS-05-X-07 passes, and `@owasp A03 AC-SEC-CUS-05-X-07` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS05-003-BE-03 VoiceBudgetPolicy

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/assistant/src/policies/voice-budget.policy.ts` (new). Test file: `backend/libs/assistant/src/policies/voice-budget.policy.spec.ts`. |
| Classes and methods | VoiceBudgetPolicy: assertWithinBudget |
| What to do | `assertWithinBudget`:<br>1. Read the tenant's voice conversation length from AssistantSettingsProvider.read (300 seconds by default).<br>2. When the time used in this session reaches it, throw SpeechUnavailableException; typing and approved answers keep working.<br>3. The time used is kept per session only, with no clip and no personal field. |
| Depends on | AssistantSettingsProvider.read (ST-CUS05-001-BE-02); SpeechUnavailableException (ST-CUS05-003-BE-04) |
| Test first | Unit test: each rule at its limit, one below and one above. No case id of its own: it carries US-CUS05-003. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/libs/assistant/src/policies/voice-budget.policy.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS05-003-BE-04 SpeechUnavailableException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/speech/src/errors/speech-unavailable.exception.ts` (new). Test file: `backend/libs/speech/src/errors/speech-unavailable.exception.spec.ts`. |
| Classes and methods | SpeechUnavailableException: toBody |
| What to do | `toBody`: Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CUS05-003. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/libs/speech/src/errors/speech-unavailable.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS05-003-BE-01 | AC-US-CUS05-003-01, AC-US-CUS05-003-02, {blue}AC-US-CUS05-003-03, AC-US-CUS05-003-04 | TC-CUS05-003-J01, TC-CUS05-003-P01, TC-CUS05-003-J02, TC-CUS05-003-P02, TC-CUS05-003-J03, TC-CUS05-003-P03, TC-CUS05-003-J04, TC-CUS05-003-P04 | `backend/libs/speech/src/ports/speech.port.ts` | section 6, slice 3 |
| ST-CUS05-003-BE-02 | AC-US-CUS05-003-05, AC-US-CUS05-003-06 | TC-CUS05-003-S01, TC-CUS05-003-S02 | `backend/libs/speech/src/adapters/speech.adapter.ts` | section 6, slice 3 |
| ST-CUS05-003-BE-03 | - | - | `backend/libs/assistant/src/policies/voice-budget.policy.ts` | section 6, slice 3 |
| ST-CUS05-003-BE-04 | - | - | `backend/libs/speech/src/errors/speech-unavailable.exception.ts` | section 6, slice 3 |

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
| P-9 | Speech provider | {blue}Not chosen (OI-002); one provider entry behind SpeechPort{/blue} | open |
| TBD-CUS05-05 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-05-assistant-engine-v0.1.md, the story and the pseudo-code. |
