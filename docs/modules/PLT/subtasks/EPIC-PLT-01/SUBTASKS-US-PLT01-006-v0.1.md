# Sub-tasks · US-PLT01-006 · Platform keeps a multi-step action all-or-nothing and releases side effects only after commit

**Version 0.1** · 27 Dec 2026 · Draft for review · Built from the LLD v0.1, the story and the pseudo-code  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document lists the work of one story as small cards. Each card names the file, the class and method, what to do, what it needs, the test to write first and when it is done. The LLD reserved the IDs; this document adds the detail and does not change an ID.

| Item | Value |
|---|---|
| Story | US-PLT01-006 · Platform keeps a multi-step action all-or-nothing and releases side effects only after commit |
| Epic | EPIC-PLT-01 |
| Built from | LLD LLD-EPIC-PLT-01-security-baseline-v0.1.md (v0.1), slice 6; section 7a for the controls; pseudo-code folder `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code` |
| Sub-tasks | 8 cards (8 BE) |
| Criteria | 2 (2 security) |
| Test closer | ST-PLT01-006-BE-08 (see section 8) |
| Version | 0.1 |

## 2. Acceptance criteria and tests

A security criterion has one security test (`S01`, `S02`, ...). Other criteria have two tests, as the story test plan names them. Results are saved under `docs/releases/R&lt;n&gt;/sprints/S&lt;nn&gt;/test-results/security/` for security tests.

| Criterion | Epic criterion | Meaning (Given / When / Then) | Unit or API test | End-to-end or security test | Cards that make it pass |
|---|---|---|---|---|---|
| AC-US-PLT01-006-01 | AC-SEC-PLT-25 | Given an action with several writes (import, approval, role change), when a step fails, then every earlier write of that action is undone and the caller gets the standard error. | - | `TC-PLT01-006-S01` (S01) | ST-PLT01-006-BE-01, ST-PLT01-006-BE-07 |
| AC-US-PLT01-006-02 | AC-SEC-PLT-26 | Given an action that also clears a cache, revokes a session or sends mail, when its database step is rolled back, then none of those effects has happened; and when it commits, they follow, through an outbox where delivery must not be lost. A read between the write and the commit cannot refill the cache with the old value. | - | `TC-PLT01-006-S02` (S02) | ST-PLT01-006-BE-01, ST-PLT01-006-BE-02, ST-PLT01-006-BE-03, ST-PLT01-006-BE-04, ST-PLT01-006-BE-05, ST-PLT01-006-BE-06, ST-PLT01-006-BE-08 |

## 3. What must exist first

There is no foundation sub-task (story number 000) in this epic. The folders, libraries and apps of the scaffold exist; the cards fill them.

| Sub-task of another story | Class | Needed by cards |
|---|---|---|
| ST-PLT01-001-BE-11 | RlsSession | ST-PLT01-006-BE-01 |
| ST-PLT01-001-BE-12 | TenantPolicyBuilder | ST-PLT01-006-BE-08 |
| ST-PLT01-016-BE-04 | RetryPolicy | ST-PLT01-006-BE-06 |

## 4. Work order (test first)

Step 0: **ST-PLT01-006-BE-08** writes the placeholder for each security test of this story (TC-PLT01-006-S01, TC-PLT01-006-S02) from the Given / When / Then of the criterion. Then the cards below, each starting with its own tests.

| Order | Sub-task | Tests to write first | Then the code |
|---|---|---|---|
| 1 | ST-PLT01-006-BE-01 | TC-PLT01-006-S01, TC-PLT01-006-S02 · `transaction-helper.service.spec.ts` | `transaction-helper.service.ts`: TransactionHelper |
| 2 | ST-PLT01-006-BE-02 | TC-PLT01-006-S02 · `outbox-writer.service.spec.ts` | `outbox-writer.service.ts`: OutboxWriter |
| 3 | ST-PLT01-006-BE-03 | TC-PLT01-006-S02 · `outbox-entry.model.spec.ts` | `outbox-entry.model.ts`: OutboxEntry |
| 4 | ST-PLT01-006-BE-04 | TC-PLT01-006-S02 · `contract.spec.ts` | `contract.ts`: OutboxEntryRepository |
| 5 | ST-PLT01-006-BE-05 | TC-PLT01-006-S02 · `outbox-dispatcher.service.spec.ts` | `outbox-dispatcher.service.ts`: OutboxDispatcher |
| 6 | ST-PLT01-006-BE-06 | TC-PLT01-006-S02 · `outbox.processor.spec.ts` | `outbox.processor.ts`: OutboxProcessor |
| 7 | ST-PLT01-006-BE-07 | TC-PLT01-006-S01 · `action-failed.exception.spec.ts` | `action-failed.exception.ts`: ActionFailedException |
| 8 | ST-PLT01-006-BE-08 | TC-PLT01-006-S02 · `YYYYMMDDHHmm_create_outbox_entry.spec.ts` | `YYYYMMDDHHmm_create_outbox_entry.ts`: CreateOutboxEntryMigration |

## 5. The sub-tasks

### ST-PLT01-006-BE-01 · TransactionHelper

| Row | Content |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/database/src/services/transaction-helper.service.ts` (new file) |
| Classes and methods | TransactionHelper: run, afterCommit · story US-PLT01-006 · contract none (platform) |
| What to do | run: 1) Open the transaction. 2) RlsSession.bind. 3) Run fn(trx). 4) On any error roll back, drop the afterCommit hooks and throw ActionFailedException. 5) On success commit, then run the afterCommit hooks.<br>afterCommit: 1) Make the control true (A04 AC-SEC-PLT-26): Side effects only after commit, through the outbox |
| Depends on | ST-PLT01-001-BE-11 (RlsSession.bind) |
| Test first | `TC-PLT01-006-S01`, `TC-PLT01-006-S02`; unit test `transaction-helper.service.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/database/src/services/transaction-helper.service.ts` |
| OWASP | A04 · AC-SEC-PLT-25 · Multi-step action all-or-nothing<br>A04 · AC-SEC-PLT-26 · Side effects only after commit, through the outbox |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | make the second write fail and show the first is undone (TC-PLT01-006-S01, TC-PLT01-006-S02) |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the security test of each criterion named in the OWASP row passes (`S` test of AC-SEC-PLT-25; `S` test of AC-SEC-PLT-26), and `@owasp <code> <criterion>` is in the class block of the pseudo-code. The class is not marked built before that. |

### ST-PLT01-006-BE-02 · OutboxWriter

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `backend/libs/database/src/services/outbox-writer.service.ts` (new file) |
| Classes and methods | OutboxWriter: add · story US-PLT01-006 · contract none (platform) |
| What to do | add: 1) Make AC-SEC-PLT-26 true: Given an action that also clears a cache, revokes a session or sends mail, when its database step is rolled back, then none of those effects has happened; and when it commits, they follow, through an outbox where delivery must not be lost ... |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-006-S02`; unit test `outbox-writer.service.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/database/src/services/outbox-writer.service.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | make the second write fail and show the first is undone (TC-PLT01-006-S02) |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | a call still on its way after the end is refused; case inside TC-PLT01-006-S02 |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-006-BE-03 · OutboxEntry

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `backend/libs/database/src/models/outbox-entry.model.ts` (new file) |
| Classes and methods | OutboxEntry: (model) · story US-PLT01-006 · contract none (platform) |
| What to do | 1) Make AC-SEC-PLT-26 true: Given an action that also clears a cache, revokes a session or sends mail, when its database step is rolled back, then none of those effects has happened; and when it commits, they follow, through an outbox where delivery must not be lost ... |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-006-S02`; unit test `outbox-entry.model.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/database/src/models/outbox-entry.model.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | a call still on its way after the end is refused; case inside TC-PLT01-006-S02 |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-006-BE-04 · OutboxEntryRepository

| Row | Content |
|---|---|
| Relative size | Large |
| Files | `backend/libs/database/src/repositories/outbox-entry/contract.ts` (new file) |
| Classes and methods | OutboxEntryRepository: add, claimBatch, markDone, markFailed · story US-PLT01-006 · contract none (platform) |
| What to do | add: 1) Make AC-SEC-PLT-26 true: Given an action that also clears a cache, revokes a session or sends mail, when its database step is rolled back, then none of those effects has happened; and when it commits, they follow, through an outbox where delivery must not be lost ...<br>claimBatch: 1) Helper of OutboxEntryRepository.add, OutboxEntryRepository.markDone, OutboxEntryRepository.markFailed: do the part of the work its name says, as the steps of those methods need it (LLD slice 6).<br>markDone: 1) Helper of OutboxEntryRepository.add, OutboxEntryRepository.claimBatch, OutboxEntryRepository.markFailed: do the part of the work its name says, as the steps of those methods need it (LLD slice 6).<br>markFailed: 1) Helper of OutboxEntryRepository.add, OutboxEntryRepository.claimBatch, OutboxEntryRepository.markDone: do the part of the work its name says, as the steps of those methods need it (LLD slice 6). |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-006-S02`; unit test `contract.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/database/src/repositories/outbox-entry/contract.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | a call still on its way after the end is refused; case inside TC-PLT01-006-S02 |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-006-BE-05 · OutboxDispatcher

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `backend/libs/messaging/src/services/outbox-dispatcher.service.ts` (new file) |
| Classes and methods | OutboxDispatcher: dispatch · story US-PLT01-006 · contract none (platform) |
| What to do | dispatch: 1) Make AC-SEC-PLT-26 true: Given an action that also clears a cache, revokes a session or sends mail, when its database step is rolled back, then none of those effects has happened; and when it commits, they follow, through an outbox where delivery must not be lost ... |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-006-S02`; unit test `outbox-dispatcher.service.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/messaging/src/services/outbox-dispatcher.service.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | make the second write fail and show the first is undone (TC-PLT01-006-S02) |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | a call still on its way after the end is refused; case inside TC-PLT01-006-S02 |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-006-BE-06 · OutboxProcessor

| Row | Content |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/background-worker/src/processors/outbox.processor.ts` (new file) |
| Classes and methods | OutboxProcessor: run · story US-PLT01-006 · contract none (platform) |
| What to do | run: 1) Claim a batch (row lock, skip locked). 2) For each entry call OutboxDispatcher.dispatch. 3) Mark done, or schedule the retry with growing wait. 4) Stop retrying after the stated number and raise a security-event line. |
| Depends on | ST-PLT01-006-BE-04 (OutboxEntryRepository.claimBatch); ST-PLT01-006-BE-05 (OutboxDispatcher.dispatch); ST-PLT01-016-BE-04 (RetryPolicy.nextDelay) |
| Test first | `TC-PLT01-006-S02`; unit test `outbox.processor.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/apps/background-worker/src/processors/outbox.processor.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | make the second write fail and show the first is undone (TC-PLT01-006-S02) |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-006-BE-07 · ActionFailedException

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `backend/libs/database/src/errors/action-failed.exception.ts` (new file) |
| Classes and methods | ActionFailedException: (standard error) · story US-PLT01-006 · contract none (platform) |
| What to do | 1) Make AC-SEC-PLT-25 true: Given an action with several writes (import, approval, role change), when a step fails, then every earlier write of that action is undone and the caller gets the standard error. 2) Build the standard error body (code, message, requestId, fields) without internal detail; the status code is the one named in the LLD. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-006-S01`; unit test `action-failed.exception.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/database/src/errors/action-failed.exception.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-006-BE-08 · CreateOutboxEntryMigration

| Row | Content |
|---|---|
| Relative size | Medium |
| Files | `backend/migrations/YYYYMMDDHHmm_create_outbox_entry.ts` (new file) |
| Classes and methods | CreateOutboxEntryMigration: up, down · story US-PLT01-006 · contract none (platform) |
| What to do | up: 1) Create table outbox_entry (owner libs/database): id, tenant_id, effect, payload, status (new, done, failed), attempts, next_attempt_at, created_at. Rule: Written in the action's transaction; claimed by the worker with skip locked 2) Add the tenant row-level policy with TenantPolicyBuilder.apply for outbox_entry when it has a tenant column. 3) Make AC-SEC-PLT-26 true: Given an action that also clears a cache, revokes a session or sends mail, when its database step is rolled back, then none of those effects has happened; and when it commits, they follow, through an outbox where delivery must not be lost ...<br>down: 1) Drop table outbox_entry (the reverse of up, in the reverse order). |
| Depends on | ST-PLT01-001-BE-12 (TenantPolicyBuilder.apply) |
| Test first | `TC-PLT01-006-S02`; unit test `YYYYMMDDHHmm_create_outbox_entry.spec.ts` beside the class; this card also writes the placeholders of all security tests of the story first |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_outbox_entry.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | a call still on its way after the end is refused; case inside TC-PLT01-006-S02 |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. All security tests of the story (TC-PLT01-006-S01, TC-PLT01-006-S02) are real and saved under `docs/releases/R&lt;n&gt;/sprints/S&lt;nn&gt;/test-results/security/`. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-PLT01-006-BE-01 | AC-US-PLT01-006-01, AC-US-PLT01-006-02 (AC-SEC-PLT-25, AC-SEC-PLT-26) | TC-PLT01-006-S01, TC-PLT01-006-S02 | `backend/libs/database/src/services/transaction-helper.service.ts` | EPIC-PLT-01 section 6, slice 6, section 7a |
| ST-PLT01-006-BE-02 | AC-US-PLT01-006-02 (AC-SEC-PLT-26) | TC-PLT01-006-S02 | `backend/libs/database/src/services/outbox-writer.service.ts` | EPIC-PLT-01 section 6, slice 6 |
| ST-PLT01-006-BE-03 | AC-US-PLT01-006-02 (AC-SEC-PLT-26) | TC-PLT01-006-S02 | `backend/libs/database/src/models/outbox-entry.model.ts` | EPIC-PLT-01 section 6, slice 6 |
| ST-PLT01-006-BE-04 | AC-US-PLT01-006-02 (AC-SEC-PLT-26) | TC-PLT01-006-S02 | `backend/libs/database/src/repositories/outbox-entry/contract.ts` | EPIC-PLT-01 section 6, slice 6 |
| ST-PLT01-006-BE-05 | AC-US-PLT01-006-02 (AC-SEC-PLT-26) | TC-PLT01-006-S02 | `backend/libs/messaging/src/services/outbox-dispatcher.service.ts` | EPIC-PLT-01 section 6, slice 6 |
| ST-PLT01-006-BE-06 | AC-US-PLT01-006-02 (AC-SEC-PLT-26) | TC-PLT01-006-S02 | `backend/apps/background-worker/src/processors/outbox.processor.ts` | EPIC-PLT-01 section 6, slice 6 |
| ST-PLT01-006-BE-07 | AC-US-PLT01-006-01 (AC-SEC-PLT-25) | TC-PLT01-006-S01 | `backend/libs/database/src/errors/action-failed.exception.ts` | EPIC-PLT-01 section 6, slice 6 |
| ST-PLT01-006-BE-08 | AC-US-PLT01-006-02 (AC-SEC-PLT-26) | TC-PLT01-006-S02 | `backend/migrations/YYYYMMDDHHmm_create_outbox_entry.ts` | EPIC-PLT-01 section 6, slice 6 |

## 7. Rules for the developer

1. Start from the copied pseudo-code (`/prd` copies it into the source folder one story at a time; never overwrite an existing file).
2. Write the test first and see it fail for the right reason. A test not yet written is `it.todo`.
3. Keep each class within 250 lines and each method within 30 lines.
4. Update the LLD and the pseudo-code in the same piece of work as the code; raise the LLD version; the old version goes to `archive/`.
5. `@status` goes `pseudo`, then `elaborated`, then `built` (tested and merged). A control class is not `built` before its security test passes.
6. No secret, token, password or personal value in a log line, a test file or a message.
7. Call a platform class instead of writing the check again; settings come from `config/` only.

## 8. Open points

| Point | Suggested answer | Decision made |
|---|---|---|
| The LLD reserves no separate test-pack sub-task for this story | {blue}ST-PLT01-006-BE-08 closes the story tests: it writes the security test placeholders first and saves the results{/blue} | |
| Relative sizes are a first view | {blue}Check sizes at sprint planning; hours come from the estimate allowance, never from this document{/blue} | |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| 0.1 | 27 Dec 2026 | First draft from LLD v0.1 and the pseudo-code |
