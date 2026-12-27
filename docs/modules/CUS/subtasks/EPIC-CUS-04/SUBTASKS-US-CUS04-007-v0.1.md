# Sub-tasks · US-CUS04-007 Platform records unanswered questions and keeps an audit trail of answers

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS04-007** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS04-007 Platform records unanswered questions and keeps an audit trail of answers |
| Epic | EPIC-CUS-04 (Avatar card and conversation window) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-CUS-04-avatar-card-window-v0.1.md, slice 7; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 3 |
| Acceptance criteria | 4 (2 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-CUS04-02, TBD-CUS04-08 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS04-007-01 | AC-CUS-04-X-04 | Given a question has no approved answer, whether or not the fallback answered it, when the chat component returns, then the platform stores one unanswered-question record with the question text, the dealer and the date, without personal details, and shows it to the content owner (FR-046). | TC-CUS04-007-J01 | TC-CUS04-007-P01 | ST-CUS04-007-BE-01 |
| AC-US-CUS04-007-02 | AC-CUS-10-26 | Given a language-model answer is returned, when the platform handles it, then it carries the tenant's label and is recorded for review, and the question is listed as unanswered. | TC-CUS04-007-J02 | TC-CUS04-007-P02 | ST-CUS04-007-BE-01 |
| AC-US-CUS04-007-03 | AC-SEC-CUS-10-12 | Given a speech clip or typed question that contains personal details, when the platform writes logs and records, then no voice recording, name or mobile number is stored with the unanswered question and the log lines are masked. | TC-CUS04-007-S01 (security) | - | ST-CUS04-007-BE-01 |
| AC-US-CUS04-007-04 | AC-SEC-CUS-10-13 | Given an answer is given, when it is shown, then an audit entry with the question, the answer version or model, the time and the result is written (FR-026.4). | TC-CUS04-007-S02 (security) | - | ST-CUS04-007-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AuditWriter | ST-PLT01-012-BE-01 | ST-CUS04-007-BE-01 |
| LogMasker | ST-PLT01-011-BE-02 | ST-CUS04-007-BE-01 |
| SecurityEventEmitter | ST-PLT01-013-BE-01 | ST-CUS04-007-BE-01 |

## 4. Work order (test first)

Start with card ST-CUS04-007-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS04-007-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS04-007-BE-02 | supporting unit test | RecordWriteException: (signal: alarm, answer still shown) |
| 2 | ST-CUS04-007-BE-01 | TC-CUS04-007-J01, TC-CUS04-007-P01, TC-CUS04-007-J02, TC-CUS04-007-P02, TC-CUS04-007-S01, TC-CUS04-007-S02 | AnswerRecordingService: afterAnswer |
| 3 | ST-CUS04-007-IN-01 | supporting unit test | AnswerRecordingApiSpec: run |

## 5. The sub-tasks

### ST-CUS04-007-BE-01 AnswerRecordingService

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/assistant/src/services/answer-recording.service.ts` (new). Test file: `backend/libs/assistant/src/services/answer-recording.service.spec.ts`. |
| Classes and methods | AnswerRecordingService: afterAnswer |
| What to do | **Call LogMasker, MaskedLogger** (LLD-EPIC-PLT-01) for control A02; do not rebuild it.<br>**Call AuditWriter** (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01) for control A09; do not rebuild it.<br>`afterAnswer`:<br>1. When the answer has no approved match, call UnansweredQuestionRecorder.record (EPIC-CUS-05) with the question text; the record holds no voice recording, name or mobile number: the text is masked before it is stored and every log line goes through LogMasker.mask.<br>2. Call AssistantAnswerLog.append (EPIC-CUS-05): one audit entry for each answer with the question, the answer version or model, the time and the result (AuditWriter of EPIC-PLT-01).<br>3. When a write fails raise RecordWriteException, emit SecurityEventEmitter.emit (alarm) and let the answer still be shown.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | UnansweredQuestionRecorder.record (owner epic or framework; use the stand-in port until it exists); AssistantAnswerLog.append (owner epic or framework; use the stand-in port until it exists); LogMasker.mask (LLD-EPIC-PLT-01, ST-PLT01-011-BE-02); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); SecurityEventEmitter.emit (LLD-EPIC-PLT-01, ST-PLT01-013-BE-01); RecordWriteException (ST-CUS04-007-BE-02) |
| Test first | Cases TC-CUS04-007-J01, TC-CUS04-007-J02, TC-CUS04-007-P01, TC-CUS04-007-P02, TC-CUS04-007-S01, TC-CUS04-007-S02. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/services/answer-recording.service.ts` |
| OWASP | A02, A09 · AC-SEC-CUS-10-12; AC-SEC-CUS-10-13 · No voice, name or mobile number is stored with the unanswered question; log lines are masked; Each answer writes an audit entry with question, answer version or model, time and result |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS04-007-J01, TC-CUS04-007-J02, TC-CUS04-007-P01, TC-CUS04-007-P02, TC-CUS04-007-S01, TC-CUS04-007-S02). The security test TC-CUS04-007-S01 of AC-SEC-CUS-10-12 passes, and `@owasp A02 AC-SEC-CUS-10-12` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS04-007-S02 of AC-SEC-CUS-10-13 passes, and `@owasp A09 AC-SEC-CUS-10-13` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-007-BE-02 RecordWriteException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/assistant/src/errors/record-write.exception.ts` (new). Test file: `backend/libs/assistant/src/errors/record-write.exception.spec.ts`. |
| Classes and methods | RecordWriteException: (signal: alarm, answer still shown) |
| What to do | 1. LLD says: (signal: alarm, answer still shown)<br>2. Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CUS04-007. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/errors/record-write.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS04-007-IN-01 AnswerRecordingApiSpec

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/tests/api/answer-recording.api.spec.ts` (new). Test file: `backend/tests/api/answer-recording.api.spec.spec.ts`. |
| Classes and methods | AnswerRecordingApiSpec: run |
| What to do | `run`:<br>1. A question with no approved match is recorded masked (no name, number or recording); every answer writes one audit entry.<br>2. When a write fails the alarm is raised and the answer is still shown. |
| Depends on | none (can start at once) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-CUS04-007. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/tests/api/answer-recording.api.spec.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS04-007-BE-01 | AC-US-CUS04-007-01, AC-US-CUS04-007-02, AC-US-CUS04-007-03, AC-US-CUS04-007-04 | TC-CUS04-007-J01, TC-CUS04-007-P01, TC-CUS04-007-J02, TC-CUS04-007-P02, TC-CUS04-007-S01, TC-CUS04-007-S02 | `backend/libs/assistant/src/services/answer-recording.service.ts` | section 6, slice 7 |
| ST-CUS04-007-BE-02 | - | - | `backend/libs/assistant/src/errors/record-write.exception.ts` | section 6, slice 7 |
| ST-CUS04-007-IN-01 | - | - | `backend/tests/api/answer-recording.api.spec.ts` | section 6, slice 7 |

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
| TBD-CUS04-02/TBD-CUS04-08 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-04-avatar-card-window-v0.1.md, the story and the pseudo-code. |
