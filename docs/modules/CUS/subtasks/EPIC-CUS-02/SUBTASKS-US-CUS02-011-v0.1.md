# Sub-tasks · US-CUS02-011 Customer's answers are kept when offline and sent when the connection returns

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS02-011** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS02-011 Customer's answers are kept when offline and sent when the connection returns |
| Epic | EPIC-CUS-02 (Session, menu and system states) |
| Layer | Front end |
| Story size | High |
| Built from | LLD-EPIC-CUS-02-session-menu-states-v0.1.md, slice 11; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 4 |
| Acceptance criteria | 4 (1 security) |
| Contracts | API-PRG-02, API-PRG-04 |
| Items decided later (TBD) | TBD-CUS02-10 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an end-to-end test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS02-011-01 | AC-CUS-23-02 | Given the customer is offline, when a step is finished, then the answer is kept on the device and the card says that answers are kept and will be sent when the customer is back online, with Try again. | TC-CUS02-011-J01 | TC-CUS02-011-E01 | ST-CUS02-011-FE-01 |
| AC-US-CUS02-011-02 | AC-CUS-23-03 | Given answers were made offline, when the connection returns, then they are sent to the platform and progress is the same on every device. | TC-CUS02-011-J02 | TC-CUS02-011-E02 | ST-CUS02-011-FE-01 |
| AC-US-CUS02-011-03 | AC-CUS-23-10 | Given progress saving fails after a step, when the connection is available again, then the step is saved without the customer repeating it and no step is lost. | TC-CUS02-011-J03 | TC-CUS02-011-E03 | ST-CUS02-011-FE-01 |
| AC-US-CUS02-011-04 | AC-SEC-CUS-23-03 | Given answers are kept while offline, when the session ends, then no personal detail stays in the device store after sign-out other than what the exit rule in open point P-8 allows. | TC-CUS02-011-S01 (security) | - | ST-CUS02-011-FE-01 |

| Contract | Contract check | Card |
|---|---|---|
| API-PRG-04 | TC-CUS02-011-C04 | ST-CUS02-011-FE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| DeviceDataCleaner | ST-CUS02-009-FE-03 | ST-CUS02-011-FE-01 |
| StateMessage | ST-CUS02-010-FE-02 | ST-CUS02-011-FE-01 |

## 4. Work order (test first)

Start with card ST-CUS02-011-FE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS02-011-FE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS02-011-FE-01 | TC-CUS02-011-E01, TC-CUS02-011-J01, TC-CUS02-011-E02, TC-CUS02-011-J02, TC-CUS02-011-E03, TC-CUS02-011-J03, TC-CUS02-011-S01, TC-CUS02-011-C04 | OfflineAnswerQueue: add, flush, clearOnExit |
| 2 | ST-CUS02-011-FE-02 | supporting unit test | EncryptedQueueStore: put, takeAll, wipe |
| 3 | ST-CUS02-011-FE-03 | supporting unit test | ConnectionStatus: online, onChange |
| 4 | ST-CUS02-011-FE-04 | supporting unit test | ProgressApi: read, save |

## 5. The sub-tasks

### ST-CUS02-011-FE-01 OfflineAnswerQueue

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `frontend/src/lib/offline/offline-answer-queue.ts` (new). Test file: `frontend/src/lib/offline/offline-answer-queue.test.ts`. |
| Classes and methods | OfflineAnswerQueue: add, flush, clearOnExit |
| What to do | **New control A02, built here:** After sign-out no personal detail stays in the device store other than what the exit rule allows.<br>`add`:<br>1. ProgressApi.save with a new Idempotency-Key.<br>2. On a network error or while offline, EncryptedQueueStore.put (encrypted, the key held in memory, no name or number in the entry, kept for the Customer ID only).<br>3. StateMessage offline card says answers are kept.<br>4. When ConnectionStatus.onChange reports online, flush sends each entry in order with its own key; the server saves each once; progress is the same on every device.<br>5. A step refused by the platform is dropped with the standard message and does not block the rest.<br>`flush`:<br>1. EncryptedQueueStore.takeAll, then send each item in order with its own key.<br>2. An item that fails is put back; stop at the first network failure; never send one twice.<br>`clearOnExit`: On session end flush once; whatever could not be sent stays encrypted without name or number, for the same Customer ID only, and is removed once sent (suggested answer to open point P-8). Nothing else of the customer stays on the device (DeviceDataCleaner keeps only this).<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | ProgressApi.save (ST-CUS02-011-FE-04); EncryptedQueueStore.put (ST-CUS02-011-FE-02); ConnectionStatus.onChange (ST-CUS02-011-FE-03); IdempotencyKey.create (owner epic or framework; use the stand-in port until it exists); DeviceDataCleaner.clear (ST-CUS02-009-FE-03); StateMessage (ST-CUS02-010-FE-02) |
| Test first | Cases TC-CUS02-011-C04, TC-CUS02-011-E01, TC-CUS02-011-E02, TC-CUS02-011-E03, TC-CUS02-011-J01, TC-CUS02-011-J02, TC-CUS02-011-J03, TC-CUS02-011-S01. Unit test (Vitest): the helper does what its pseudo-code says. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/lib/offline/offline-answer-queue.ts` |
| OWASP | A02 · AC-SEC-CUS-23-03 · After sign-out no personal detail stays in the device store other than what the exit rule allows |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (; ) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS02-011-C04, TC-CUS02-011-E01, TC-CUS02-011-E02, TC-CUS02-011-E03, TC-CUS02-011-J01, TC-CUS02-011-J02, TC-CUS02-011-J03, TC-CUS02-011-S01). The security test TC-CUS02-011-S01 of AC-SEC-CUS-23-03 passes, and `@owasp A02 AC-SEC-CUS-23-03` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS02-011-FE-02 EncryptedQueueStore

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/lib/offline/encrypted-queue-store.ts` (new). Test file: `frontend/src/lib/offline/encrypted-queue-store.test.ts`. |
| Classes and methods | EncryptedQueueStore: put, takeAll, wipe |
| What to do | `put`: Encrypt the item with the session key (Web Crypto) and store it in IndexedDB with its Idempotency-Key.<br>`takeAll`: Read all rows in order, decrypt them, remove them in one transaction, return them.<br>`wipe`: Delete the store; called on exit and when the session ends so that nothing stays on the device. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the helper does what its pseudo-code says. No case id of its own: it carries US-CUS02-011. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/lib/offline/encrypted-queue-store.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (; ) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS02-011-FE-03 ConnectionStatus

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/lib/connection-status.ts` (new). Test file: `frontend/src/lib/connection-status.test.ts`. |
| Classes and methods | ConnectionStatus: online, onChange |
| What to do | `online`: Read navigator.onLine and the last failed request; return true only when both agree.<br>`onChange`: Listen to the online and offline events; call each listener with the new state; return an unsubscribe function. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the helper does what its pseudo-code says. No case id of its own: it carries US-CUS02-011. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/lib/connection-status.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (; ) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS02-011-FE-04 ProgressApi

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/programme/services/progress.service.ts` (new). Test file: `frontend/src/features/programme/services/progress.service.test.ts`. |
| Classes and methods | ProgressApi: read, save |
| What to do | `read`: GET API-PRG-02 through the shared request layer; return stage and tip states only.<br>`save`: PUT API-PRG-04 with an Idempotency-Key made once per action and kept for a retry; offline goes to OfflineAnswerQueue. |
| Depends on | OfflineAnswerQueue (ST-CUS02-011-FE-01) |
| Test first | Unit test (Vitest): the call goes through ApiClient with the right method, address and body; answers map to the contract. No case id of its own: it carries US-CUS02-011. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/features/programme/services/progress.service.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (; ) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS02-011-FE-01 | AC-US-CUS02-011-01, AC-US-CUS02-011-02, AC-US-CUS02-011-03, AC-US-CUS02-011-04 | TC-CUS02-011-E01, TC-CUS02-011-J01, TC-CUS02-011-E02, TC-CUS02-011-J02, TC-CUS02-011-E03, TC-CUS02-011-J03, TC-CUS02-011-S01, TC-CUS02-011-C04 | `frontend/src/lib/offline/offline-answer-queue.ts` | section 6, slice 11 |
| ST-CUS02-011-FE-02 | - | - | `frontend/src/lib/offline/encrypted-queue-store.ts` | section 6, slice 11 |
| ST-CUS02-011-FE-03 | - | - | `frontend/src/lib/connection-status.ts` | section 6, slice 11 |
| ST-CUS02-011-FE-04 | - | - | `frontend/src/features/programme/services/progress.service.ts` | section 6, slice 11 |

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
| TBD-CUS02-10 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-02-session-menu-states-v0.1.md, the story and the pseudo-code. |
