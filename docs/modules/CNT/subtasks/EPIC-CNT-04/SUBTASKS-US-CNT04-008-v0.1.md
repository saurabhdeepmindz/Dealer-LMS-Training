# Sub-tasks · US-CNT04-008 Platform stores a language-model answer with no video (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CNT04-008** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CNT04-008 Platform stores a language-model answer with no video (phase 1) |
| Epic | EPIC-CNT-04 (Answer videos) |
| Layer | Back end |
| Story size | Low |
| Built from | LLD-EPIC-CNT-04-answer-videos-v0.1.md, slice 8; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 1 |
| Acceptance criteria | 2 (1 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-CNT04-02 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CNT04-008-01 | AC-CNT04-X-09 | Given an answer written by the language model, when the chat sends it to the platform, then it is stored with the tenant's 'Agent response' label, no video id, the flag 'read aloud' and the flag 'not lip-synced animation'; the platform never links a video to it. | TC-CNT04-008-J01 | TC-CNT04-008-P01 | ST-CNT04-008-BE-01 |
| AC-US-CNT04-008-02 | AC-SEC-CNT04-X-02 | Given a call from the chat to the platform adapter, when it has no valid session or signature, or it is an old or repeated call, then it is refused. | TC-CNT04-008-S01 (security) | - |  |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

Nothing outside this story.

## 4. Work order (test first)

Start with card ST-CNT04-008-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CNT04-008-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CNT04-008-BE-01 | TC-CNT04-008-J01, TC-CNT04-008-P01 | ModelAnswerRecorder: record |

## 5. The sub-tasks

### ST-CNT04-008-BE-01 ModelAnswerRecorder

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/apps/customer-api/src/services/model-answer.recorder.ts` (new). Test file: `backend/apps/customer-api/src/services/model-answer.recorder.spec.ts`. |
| Classes and methods | ModelAnswerRecorder: record |
| What to do | `record`: AssistantAnswerLog.append (EPIC-CUS-05) stores the text with the label language-model answer and the flags (no video, to be read aloud); the review list (CNT-32) reads it; no table is written here (P-9).<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | AssistantAnswerLog.append (owner epic or framework; use the stand-in port until it exists) |
| Test first | Cases TC-CNT04-008-J01, TC-CNT04-008-P01. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/apps/customer-api/src/services/model-answer.recorder.ts` |
| OWASP | A08 · AC-SEC-CNT04-X-02 · Also proved here, built in another card: AC-SEC-CNT04-X-02 A call from the chat without a valid session or signature, or an old or repeated call, is refused (built in ST-CNT04-007-BE-02, Reuse SignatureGuard.canActivate, ReplayGuard.checkAndRemember (LLD-EPIC-PLT-01)) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT04-008-J01, TC-CNT04-008-P01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CNT04-008-BE-01 | AC-US-CNT04-008-01 | TC-CNT04-008-J01, TC-CNT04-008-P01 | `backend/apps/customer-api/src/services/model-answer.recorder.ts` | section 6, slice 8 |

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
| TBD-CNT04-02 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CNT-04-answer-videos-v0.1.md, the story and the pseudo-code. |
