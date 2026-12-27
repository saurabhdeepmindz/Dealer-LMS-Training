# Sub-tasks · US-CUS04-016 Platform turns speech into text with the tenant's speech service and keeps no recording

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS04-016** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS04-016 Platform turns speech into text with the tenant's speech service and keeps no recording |
| Epic | EPIC-CUS-04 (Avatar card and conversation window) |
| Layer | Integration (back-end classes) |
| Story size | Medium |
| Built from | LLD-EPIC-CUS-04-avatar-card-window-v0.1.md, slice 16; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 4 |
| Acceptance criteria | 4 (3 security) |
| Contracts | API-AST-04 |
| Items decided later (TBD) | TBD-CUS04-06 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS04-016-01 | AC-SEC-CUS-04-X-02 | Given the platform calls the speech service, when it needs a key, then the key is read from the secret service and no key appears in the repository, logs or responses. | TC-CUS04-016-S01 (security) | - | ST-CUS04-016-BE-01 |
| AC-US-CUS04-016-02 | AC-SEC-CUS-04-X-03 | Given a voice clip is received, when the text has been produced or the call has failed, then the clip is deleted and no voice recording exists in storage, logs or backups (FR-025.3). | TC-CUS04-016-S02 (security) | - | ST-CUS04-016-BE-02 |
| AC-US-CUS04-016-03 | AC-SEC-CUS-10-12 | Given a speech clip that contains personal details, when the platform writes logs and records, then no voice recording, name or mobile number is stored and the log lines are masked. | TC-CUS04-016-S03 (security) | - | ST-CUS04-016-BE-01 |
| AC-US-CUS04-016-04 | AC-CUS-10-31 | Given the device or the tenant has no usable speech service, when the customer taps the microphone, then the answer of the platform lets the avatar say how to allow it or invites the customer to type. | - | TC-CUS04-016-P01 | ST-CUS04-016-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| KeyServicePort | ST-PLT01-008-BE-04 | ST-CUS04-016-BE-01 |
| LogMasker | ST-PLT01-011-BE-02 | ST-CUS04-016-BE-01 |
| MaskedLogger | ST-PLT01-011-BE-03 | ST-CUS04-016-BE-01 |
| OutsideCallClient | ST-PLT01-016-BE-01 | ST-CUS04-016-BE-01 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| AssistantOutsideCalls | ST-CUS04-015-BE-06 | ST-CUS04-016-BE-01 |

## 4. Work order (test first)

Start with card ST-CUS04-016-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS04-016-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS04-016-BE-03 | supporting unit test | ProviderFailedException: (standard error and the try-again message) |
| 2 | ST-CUS04-016-BE-01 | TC-CUS04-016-S01, TC-CUS04-016-S03, TC-CUS04-016-E01, TC-CUS04-016-P01 | SpeechCallRunner: run |
| 3 | ST-CUS04-016-BE-02 | TC-CUS04-016-S02 | ClipDisposer: dispose |
| 4 | ST-CUS04-016-IN-01 | supporting unit test | SpeechCallApiSpec: run |

## 5. The sub-tasks

### ST-CUS04-016-BE-01 SpeechCallRunner

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/speech/src/services/speech-call-runner.service.ts` (new). Test file: `backend/libs/speech/src/services/speech-call-runner.service.spec.ts`. |
| Classes and methods | SpeechCallRunner: run |
| What to do | **Call KeyServicePort** (LLD-EPIC-PLT-01, ST-PLT01-008-BE-04) for control A02; do not rebuild it.<br>**Call LogMasker, MaskedLogger** (LLD-EPIC-PLT-01) for control A02; do not rebuild it.<br>`run`:<br>1. Read the tenant's provider key from KeyServicePort.getKey; the key is never in the repository, logs or responses.<br>2. Call the provider through OutsideCallClient.call with the time limit of AssistantOutsideCalls.speechRule.<br>3. In a finally step call ClipDisposer.dispose.<br>4. Return the text; log nothing personal (MaskedLogger, LogMasker.mask).<br>5. A provider error or timeout raises ProviderFailedException.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | KeyServicePort.getKey (LLD-EPIC-PLT-01, ST-PLT01-008-BE-04); OutsideCallClient.call (LLD-EPIC-PLT-01, ST-PLT01-016-BE-01); ClipDisposer.dispose (ST-CUS04-016-BE-02); MaskedLogger.log (LLD-EPIC-PLT-01, ST-PLT01-011-BE-03); LogMasker.mask (LLD-EPIC-PLT-01, ST-PLT01-011-BE-02); AssistantOutsideCalls.speechRule (ST-CUS04-015-BE-06); ProviderFailedException (ST-CUS04-016-BE-03) |
| Test first | Cases TC-CUS04-016-E01, TC-CUS04-016-P01, TC-CUS04-016-S01, TC-CUS04-016-S03. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/speech/src/services/speech-call-runner.service.ts` |
| OWASP | A02 · AC-SEC-CUS-04-X-02; AC-SEC-CUS-10-12 · The speech key is read from the key service only; No voice recording, name or number is stored; log lines are masked |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS04-016-E01, TC-CUS04-016-P01, TC-CUS04-016-S01, TC-CUS04-016-S03). The security test TC-CUS04-016-S01 of AC-SEC-CUS-04-X-02 passes, and `@owasp A02 AC-SEC-CUS-04-X-02` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS04-016-S03 of AC-SEC-CUS-10-12 passes, and `@owasp A02 AC-SEC-CUS-10-12` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-016-BE-02 ClipDisposer

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/speech/src/services/clip-disposer.service.ts` (new). Test file: `backend/libs/speech/src/services/clip-disposer.service.spec.ts`. |
| Classes and methods | ClipDisposer: dispose |
| What to do | **New control A02, built here:** The clip is deleted after the call.<br>`dispose`: Delete the clip (memory buffer or temporary file) when the text is back or the call has failed, so no voice recording exists in storage, logs or backups; write a count only, never the content. |
| Depends on | none (can start at once) |
| Test first | Cases TC-CUS04-016-S02. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/speech/src/services/clip-disposer.service.ts` |
| OWASP | A02 · AC-SEC-CUS-04-X-03 · The clip is deleted after the call |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS04-016-S02). The security test TC-CUS04-016-S02 of AC-SEC-CUS-04-X-03 passes, and `@owasp A02 AC-SEC-CUS-04-X-03` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-016-BE-03 ProviderFailedException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/speech/src/errors/provider-failed.exception.ts` (new). Test file: `backend/libs/speech/src/errors/provider-failed.exception.spec.ts`. |
| Classes and methods | ProviderFailedException: (standard error and the try-again message) |
| What to do | 1. LLD says: (standard error and the try-again message)<br>2. Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CUS04-016. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/speech/src/errors/provider-failed.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-016-IN-01 SpeechCallApiSpec

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/tests/api/speech-call.api.spec.ts` (new). Test file: `backend/tests/api/speech-call.api.spec.spec.ts`. |
| Classes and methods | SpeechCallApiSpec: run |
| What to do | `run`:<br>1. The key is read from the key service only; the clip is disposed of when the text is back and when the call fails.<br>2. A provider timeout or error raises the standard error with the try-again message; no log line holds a clip, name or number. |
| Depends on | none (can start at once) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-CUS04-016. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/tests/api/speech-call.api.spec.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS04-016-BE-01 | AC-US-CUS04-016-01, AC-US-CUS04-016-03, AC-US-CUS04-016-04 | TC-CUS04-016-S01, TC-CUS04-016-S03, TC-CUS04-016-E01, TC-CUS04-016-P01 | `backend/libs/speech/src/services/speech-call-runner.service.ts` | section 6, slice 16 |
| ST-CUS04-016-BE-02 | AC-US-CUS04-016-02 | TC-CUS04-016-S02 | `backend/libs/speech/src/services/clip-disposer.service.ts` | section 6, slice 16 |
| ST-CUS04-016-BE-03 | - | - | `backend/libs/speech/src/errors/provider-failed.exception.ts` | section 6, slice 16 |
| ST-CUS04-016-IN-01 | - | - | `backend/tests/api/speech-call.api.spec.ts` | section 6, slice 16 |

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
| P-1 | Both EPIC-CUS-04 (US-CUS04-007, 015, 016) and EPIC-CUS-05 (US-CUS05-003 to 007) name ChatGatewayAdapter, SpeechPort/SpeechAdapter, UnansweredQuestionRecorder and AssistantAnswerLog | {blue}EPIC-CUS-05 owns these classes (it is the assistant-engine epic); this epic writes the window-side call sites, checks and call rules; SpeechAdapter delegates to SpeechCallRunner. The owner confirms{/blue} | open |
| TBD-CUS04-06 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-04-avatar-card-window-v0.1.md, the story and the pseudo-code. |
