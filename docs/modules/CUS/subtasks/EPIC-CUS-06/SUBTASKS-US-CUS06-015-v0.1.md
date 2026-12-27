# Sub-tasks · US-CUS06-015 Platform sends the 30-day awareness check by message, only with consent (later phase)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS06-015** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS06-015 Platform sends the 30-day awareness check by message, only with consent (later phase) |
| Epic | EPIC-CUS-06 (Assessment: quiz, hazard check, scoring and awareness check) |
| Layer | Integration (back-end classes) |
| Story size | Low |
| Built from | LLD-EPIC-CUS-06-assessment-v0.1.md, slice 15; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 2 |
| Acceptance criteria | 2 (1 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-CUS06-14 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| {blue}AC-US-CUS06-015-01{/blue} | AC-CUS-06-X-14 | {blue}Given the 30-day awareness check is due, when the customer has given consent, then a message is sent with a link that opens on the phone; without consent no message is sent.{/blue} | - | TC-CUS06-015-P01 | ST-CUS06-015-BE-01 |
| AC-US-CUS06-015-02 | AC-SEC-CUS-06-X-06 | Given the later awareness message, when it is sent, then it is sent only after consent and carries no score or personal data in the message text. | TC-CUS06-015-S01 (security) | - | ST-CUS06-015-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| OutboxDispatcher | ST-PLT01-006-BE-05 | ST-CUS06-015-BE-01 |
| OutboxWriter | ST-PLT01-006-BE-02 | ST-CUS06-015-BE-01 |
| OutsideCallClient | ST-PLT01-016-BE-01 | ST-CUS06-015-BE-01 |
| SecurityEventEmitter | ST-PLT01-013-BE-01 | ST-CUS06-015-BE-01 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| AwarenessCheckService | ST-CUS06-009-BE-01 | ST-CUS06-015-BE-01 |

## 4. Work order (test first)

Start with card ST-CUS06-015-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS06-015-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS06-015-BE-01 | TC-CUS06-015-E01, TC-CUS06-015-P01, TC-CUS06-015-S01 | AwarenessMessageProcessor: handle |
| 2 | ST-CUS06-015-BE-02 | supporting unit test | AwarenessMessage: (message shape) |

## 5. The sub-tasks

### ST-CUS06-015-BE-01 AwarenessMessageProcessor

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/background-worker/src/processors/awareness-message.processor.ts` (new). Test file: `backend/apps/background-worker/src/processors/awareness-message.processor.spec.ts`. |
| Classes and methods | AwarenessMessageProcessor: handle |
| What to do | **New control A02, built here:** The later awareness message - when it is sent : it is sent only after consent and carries no score or personal data in the message text..<br>`handle`:<br>1. AwarenessCheckService.dueMoment lists customers whose 30-day check is due.<br>2. ConsentReaderPort: skip those without a messages choice (control: only after consent).<br>3. Write one message job per customer through OutboxWriter.add with a link and no score or personal data.<br>4. OutboxDispatcher sends through TextMessagePort with OutsideCallClient (time limit, back-off, breaker).<br>5. After the stated number of failures the job goes to the dead-letter state and a security-event line is emitted.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | AwarenessCheckService.dueMoment (ST-CUS06-009-BE-01); OutboxWriter.add (LLD-EPIC-PLT-01, ST-PLT01-006-BE-02); OutsideCallClient.call (LLD-EPIC-PLT-01, ST-PLT01-016-BE-01); SecurityEventEmitter.emit (LLD-EPIC-PLT-01, ST-PLT01-013-BE-01); OutboxDispatcher (LLD-EPIC-PLT-01, ST-PLT01-006-BE-05) |
| Test first | Cases TC-CUS06-015-E01, TC-CUS06-015-P01, TC-CUS06-015-S01. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/apps/background-worker/src/processors/awareness-message.processor.ts` |
| OWASP | A02 · AC-SEC-CUS-06-X-06 · The later awareness message - when it is sent : it is sent only after consent and carries no score or personal data in the message text. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS06-015-E01, TC-CUS06-015-P01, TC-CUS06-015-S01). The security test TC-CUS06-015-S01 of AC-SEC-CUS-06-X-06 passes, and `@owasp A02 AC-SEC-CUS-06-X-06` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS06-015-BE-02 AwarenessMessage

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/apps/background-worker/src/messages/awareness-message.message.ts` (new). Test file: `backend/apps/background-worker/src/messages/awareness-message.message.spec.ts`. |
| Classes and methods | AwarenessMessage: (message shape) |
| What to do | 1. LLD says: (message shape)<br>2. Per the LLD slice 15: (message shape) |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS06-015. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/apps/background-worker/src/messages/awareness-message.message.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS06-015-BE-01 | {blue}AC-US-CUS06-015-01, AC-US-CUS06-015-02 | TC-CUS06-015-E01, TC-CUS06-015-P01, TC-CUS06-015-S01 | `backend/apps/background-worker/src/processors/awareness-message.processor.ts` | section 6, slice 15 |
| ST-CUS06-015-BE-02 | - | - | `backend/apps/background-worker/src/messages/awareness-message.message.ts` | section 6, slice 15 |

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
| TBD-CUS06-14 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-06-assessment-v0.1.md, the story and the pseudo-code. |
