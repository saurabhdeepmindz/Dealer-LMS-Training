# Sub-tasks · US-PLT02-008 Slow work and timed jobs run in the background and are safe to repeat

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-PLT02-008** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-PLT02-008 Slow work and timed jobs run in the background and are safe to repeat |
| Epic | EPIC-PLT-02 (Platform foundation, rollout and monitoring) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md, slice 8; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 18 |
| Acceptance criteria | 5 (1 security) |
| Contracts | none (internal story) |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-PLT02-008-01 | AC-PLT02-X-25 | Given an action that needs slow work (send a message, make a certificate file, import, export, check a video), when the request arrives, then the screen call returns at once (a job id for imports, exports and bulk uploads) and the work runs on a queue in the background worker. | TC-PLT02-008-J01 | TC-PLT02-008-P01 | ST-PLT02-008-BE-01 |
| {blue}AC-US-PLT02-008-02{/blue} | AC-PLT02-X-26 | {blue}Given a queue message that fails, when it has been retried the stated number of times with a longer wait each time (for example 3 retries, HLD v3 section 8), then it is moved to the dead-letter queue and an alarm is raised; the customer's record and progress are not lost.{/blue} | TC-PLT02-008-J02 | TC-PLT02-008-P02 | ST-PLT02-008-BE-01 |
| AC-US-PLT02-008-03 | AC-PLT02-X-27 | Given the same queue message is delivered twice, when it is handled, then its effect happens only once (the platform treats delivery as at-least-once). | TC-PLT02-008-J03 | TC-PLT02-008-P03 | ST-PLT02-008-BE-01 |
| AC-US-PLT02-008-04 | AC-PLT02-X-28 | Given a timed job (usage counts, clean-up, daily reconciliation), when its time comes, then it starts as a short task, finishes and stops; a failed run raises an alarm and can be run again without harm. | TC-PLT02-008-J04 | TC-PLT02-008-P04 | ST-PLT02-008-BE-01 |
| AC-US-PLT02-008-05 | AC-SEC-PLT02-X-10 | Given a queue message or a job input, when it is read, then only plain data is accepted, an old or foreign message is refused, and a message of tenant A never changes data of tenant B. | TC-PLT02-008-S01 (security) | - | ST-PLT02-008-BE-05 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| BaseModel | ST-PLT01-001-BE-10 | ST-PLT02-008-BE-12 |
| HmacSigner | ST-PLT01-004-BE-06 | ST-PLT02-008-BE-05 |
| PlainDataReader | ST-PLT01-002-BE-04 | ST-PLT02-008-BE-05 |
| RetryPolicy | ST-PLT01-016-BE-04 | ST-PLT02-008-BE-14 |
| SecurityEventEmitter | ST-PLT01-013-BE-01 | ST-PLT02-008-BE-14, ST-PLT02-008-BE-17 |
| TenantContext | ST-PLT01-001-BE-09 | ST-PLT02-008-BE-05, ST-PLT02-008-BE-09, ST-PLT02-008-BE-12 |
| TransactionHelper | ST-PLT01-006-BE-01 | ST-PLT02-008-BE-14 |

## 4. Work order (test first)

Start with card ST-PLT02-008-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-PLT02-008-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-PLT02-008-BE-07 | supporting unit test | MessageRefusedException: toBody |
| 2 | ST-PLT02-008-BE-01 | TC-PLT02-008-J01, TC-PLT02-008-P01, TC-PLT02-008-J02, TC-PLT02-008-P02, TC-PLT02-008-J03, TC-PLT02-008-P03, TC-PLT02-008-J04, TC-PLT02-008-P04 | QueuePort: enqueue, receive, acknowledge, moveToDeadLetter |
| 3 | ST-PLT02-008-BE-06 | supporting unit test | MessageTypeList: assertKnown, register |
| 4 | ST-PLT02-008-BE-09 | supporting unit test | ProcessedMessageRepository: insertIfAbsent, purgeOlderThan |
| 5 | ST-PLT02-008-BE-12 | supporting unit test | JobStatusRepository: insert, update, find |
| 6 | ST-PLT02-008-BE-02 | supporting unit test | SqsQueueAdapter: enqueue, receive, acknowledge, moveToDeadLetter |
| 7 | ST-PLT02-008-BE-03 | supporting unit test | InMemoryQueueAdapter: enqueue, receive, acknowledge, moveToDeadLetter |
| 8 | ST-PLT02-008-BE-04 | supporting unit test | QueueMessage: (interface: id, type, tenantId, key, attempt, issuedAt, body, signature) |
| 9 | ST-PLT02-008-BE-05 | TC-PLT02-008-S01 | MessageEnvelope: wrap, open |
| 10 | ST-PLT02-008-BE-08 | supporting unit test | MessageDedupe: claim |
| 11 | ST-PLT02-008-BE-10 | supporting unit test | CreateProcessedMessageMigration: up, down |
| 12 | ST-PLT02-008-BE-11 | supporting unit test | JobStatusService: start, complete, fail, read |
| 13 | ST-PLT02-008-BE-13 | supporting unit test | CreateJobStatusMigration: up, down |
| 14 | ST-PLT02-008-BE-14 | supporting unit test | JobConsumer: consume |
| 15 | ST-PLT02-008-BE-15 | supporting unit test | DeadLetterAlarm: raise |
| 16 | ST-PLT02-008-BE-16 | supporting unit test | SchedulerJobs: register, list |
| 17 | ST-PLT02-008-BE-17 | supporting unit test | ScheduledJobRunner: runOnce |
| 18 | ST-PLT02-008-BE-18 | supporting unit test | QueueSafetySpec: assertOldRefused, assertForeignRefused, assertTwiceOnce, assertTenantKept |

## 5. The sub-tasks

### ST-PLT02-008-BE-01 QueuePort

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/queues/src/ports/queue.port.ts` (new). Test file: `libs/queues/src/ports/queue.port.spec.ts`. |
| Classes and methods | QueuePort: enqueue, receive, acknowledge, moveToDeadLetter |
| What to do | Contract of enqueue: input, answer and refusals as in the register of LLD section 3 (Enqueue slow work with enqueue(queue, message) and return a job id; never import the queue software.).<br>`enqueue`: Contract of receive: input, answer and refusals as in the register of LLD section 3 (Enqueue slow work with enqueue(queue, message) and return a job id; never import the queue software.).<br>`receive`: Contract of acknowledge: input, answer and refusals as in the register of LLD section 3 (Enqueue slow work with enqueue(queue, message) and return a job id; never import the queue software.).<br>`acknowledge`: Contract of moveToDeadLetter: input, answer and refusals as in the register of LLD section 3 (Enqueue slow work with enqueue(queue, message) and return a job id; never import the queue software.).<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | none (can start at once) |
| Test first | Cases TC-PLT02-008-J01, TC-PLT02-008-J02, TC-PLT02-008-J03, TC-PLT02-008-J04, TC-PLT02-008-P01, TC-PLT02-008-P02, TC-PLT02-008-P03, TC-PLT02-008-P04. Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/queues/src/ports/queue.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-PLT02-008-J01, TC-PLT02-008-J02, TC-PLT02-008-J03, TC-PLT02-008-J04, TC-PLT02-008-P01, TC-PLT02-008-P02, TC-PLT02-008-P03, TC-PLT02-008-P04). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-008-BE-02 SqsQueueAdapter

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/queues/src/adapters/sqs-queue.adapter.ts` (new). Test file: `libs/queues/src/adapters/sqs-queue.adapter.spec.ts`. |
| Classes and methods | SqsQueueAdapter: enqueue, receive, acknowledge, moveToDeadLetter |
| What to do | `enqueue`: enqueue of SqsQueueAdapter for the story (slow work and timed jobs run in the background and are safe to repeat): follow the LLD slice 8; keep the method within 30 lines.<br>`receive`: receive of SqsQueueAdapter for the story (slow work and timed jobs run in the background and are safe to repeat): follow the LLD slice 8; keep the method within 30 lines.<br>`acknowledge`: acknowledge of SqsQueueAdapter for the story (slow work and timed jobs run in the background and are safe to repeat): follow the LLD slice 8; keep the method within 30 lines.<br>`moveToDeadLetter`: moveToDeadLetter of SqsQueueAdapter for the story (slow work and timed jobs run in the background and are safe to repeat): follow the LLD slice 8; keep the method within 30 lines. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the file. No case id of its own: it carries US-PLT02-008. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/queues/src/adapters/sqs-queue.adapter.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-008-BE-03 InMemoryQueueAdapter

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/queues/src/adapters/in-memory-queue.adapter.ts` (new). Test file: `libs/queues/src/adapters/in-memory-queue.adapter.spec.ts`. |
| Classes and methods | InMemoryQueueAdapter: enqueue, receive, acknowledge, moveToDeadLetter |
| What to do | `enqueue`: enqueue of InMemoryQueueAdapter for the story (slow work and timed jobs run in the background and are safe to repeat): follow the LLD slice 8; keep the method within 30 lines.<br>`receive`: receive of InMemoryQueueAdapter for the story (slow work and timed jobs run in the background and are safe to repeat): follow the LLD slice 8; keep the method within 30 lines.<br>`acknowledge`: acknowledge of InMemoryQueueAdapter for the story (slow work and timed jobs run in the background and are safe to repeat): follow the LLD slice 8; keep the method within 30 lines.<br>`moveToDeadLetter`: moveToDeadLetter of InMemoryQueueAdapter for the story (slow work and timed jobs run in the background and are safe to repeat): follow the LLD slice 8; keep the method within 30 lines. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the file. No case id of its own: it carries US-PLT02-008. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/queues/src/adapters/in-memory-queue.adapter.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-008-BE-04 QueueMessage

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/queues/src/interfaces/queue-message.interface.ts` (new). Test file: `libs/queues/src/interfaces/queue-message.interface.spec.ts`. |
| Classes and methods | QueueMessage: (interface: id, type, tenantId, key, attempt, issuedAt, body, signature) |
| What to do | 1. LLD says: (interface: id, type, tenantId, key, attempt, issuedAt, body, signature)<br>2. Per the LLD slice 8: (interface: id, type, tenantId, key, attempt, issuedAt, body, signature) |
| Depends on | none (can start at once) |
| Test first | Unit test beside the file. No case id of its own: it carries US-PLT02-008. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/queues/src/interfaces/queue-message.interface.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-008-BE-05 MessageEnvelope

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `libs/queues/src/services/message-envelope.service.ts` (new). Test file: `libs/queues/src/services/message-envelope.service.spec.ts`. |
| Classes and methods | MessageEnvelope: wrap, open |
| What to do | **Call PlainDataReader, HmacSigner, TenantContext** (LLD-EPIC-PLT-01) for control A08; do not rebuild it.<br>`wrap`: Build the QueueMessage (id, type, tenant from TenantContext.requireTenant, idempotency key, issue time, body as plain data) and sign the envelope with HmacSigner.sign.<br>`open`:<br>1. Verify the signature (HmacSigner.verify): a foreign message is refused.<br>2. Refuse when the age is above the maximum for its type (an old message).<br>3. MessageTypeList.assertKnown(type): a wrong type is refused.<br>4. Read the body only as plain data (PlainDataReader.parse).<br>5. Return the tenant so that JobConsumer runs the handler inside TenantContext.run(tenant): a message of tenant A cannot touch tenant B. |
| Depends on | TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); HmacSigner.sign (LLD-EPIC-PLT-01, ST-PLT01-004-BE-06); MessageTypeList.assertKnown (ST-PLT02-008-BE-06); PlainDataReader.parse (LLD-EPIC-PLT-01, ST-PLT01-002-BE-04); QueueMessage (ST-PLT02-008-BE-04); JobConsumer (ST-PLT02-008-BE-14) |
| Test first | Cases TC-PLT02-008-S01. Unit test beside the file. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/queues/src/services/message-envelope.service.ts` |
| OWASP | A08 · AC-SEC-PLT02-X-10 · Only plain data is accepted, an old or foreign message is refused, and a message of tenant A never changes data of tenant B |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-PLT02-008-S01). The security test TC-PLT02-008-S01 of AC-SEC-PLT02-X-10 passes, and `@owasp A08 AC-SEC-PLT02-X-10` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-008-BE-06 MessageTypeList

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/queues/src/policies/message-type-list.policy.ts` (new). Test file: `libs/queues/src/policies/message-type-list.policy.spec.ts`. |
| Classes and methods | MessageTypeList: assertKnown, register |
| What to do | `assertKnown`: assertKnown of MessageTypeList for the story (slow work and timed jobs run in the background and are safe to repeat): follow the LLD slice 8; keep the method within 30 lines.<br>`register`: register of MessageTypeList for the story (slow work and timed jobs run in the background and are safe to repeat): follow the LLD slice 8; keep the method within 30 lines. |
| Depends on | none (can start at once) |
| Test first | Unit test: each rule at its limit, one below and one above. No case id of its own: it carries US-PLT02-008. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/queues/src/policies/message-type-list.policy.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-008-BE-07 MessageRefusedException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/queues/src/errors/message-refused.exception.ts` (new). Test file: `libs/queues/src/errors/message-refused.exception.spec.ts`. |
| Classes and methods | MessageRefusedException: toBody |
| What to do | `toBody`: Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-PLT02-008. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/queues/src/errors/message-refused.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-008-BE-08 MessageDedupe

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/queues/src/services/message-dedupe.service.ts` (new). Test file: `libs/queues/src/services/message-dedupe.service.spec.ts`. |
| Classes and methods | MessageDedupe: claim |
| What to do | `claim`: claim of MessageDedupe for the story (slow work and timed jobs run in the background and are safe to repeat): follow the LLD slice 8; keep the method within 30 lines. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the file. No case id of its own: it carries US-PLT02-008. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/queues/src/services/message-dedupe.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-008-BE-09 ProcessedMessageRepository

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/queues/src/repositories/processed-message/processed-message.repository.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `libs/queues/src/repositories/processed-message/processed-message.repository.spec.ts`. |
| Classes and methods | ProcessedMessageRepository: insertIfAbsent, purgeOlderThan |
| What to do | `insertIfAbsent`:<br>1. Insert (tenant_id from TenantContext, message_key, handled_at) with a unique key on tenant_id and message_key.<br>2. Return true if the row was inserted and false if the key already existed; the caller skips the work on false (safe repeat).<br>`purgeOlderThan`: Delete rows older than the stated number of days for the tenant, in small batches; return the count; called by a timed job. |
| Depends on | TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-PLT02-008. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/queues/src/repositories/processed-message/processed-message.repository.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-008-BE-10 CreateProcessedMessageMigration

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `migrations/20261230_create_processed_message.ts` (new). Test file: `migrations/20261230_create_processed_message.spec.ts`. |
| Classes and methods | CreateProcessedMessageMigration: up, down |
| What to do | `up`: up of CreateProcessedMessageMigration for the story (slow work and timed jobs run in the background and are safe to repeat): follow the LLD slice 8; keep the method within 30 lines.<br>`down`: down of CreateProcessedMessageMigration for the story (slow work and timed jobs run in the background and are safe to repeat): follow the LLD slice 8; keep the method within 30 lines. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the file. No case id of its own: it carries US-PLT02-008. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/migrations/20261230_create_processed_message.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-008-BE-11 JobStatusService

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/queues/src/services/job-status.service.ts` (new). Test file: `libs/queues/src/services/job-status.service.spec.ts`. |
| Classes and methods | JobStatusService: start, complete, fail, read |
| What to do | `start`: start of JobStatusService for the story (slow work and timed jobs run in the background and are safe to repeat): follow the LLD slice 8; keep the method within 30 lines.<br>`complete`: complete of JobStatusService for the story (slow work and timed jobs run in the background and are safe to repeat): follow the LLD slice 8; keep the method within 30 lines.<br>`fail`: fail of JobStatusService for the story (slow work and timed jobs run in the background and are safe to repeat): follow the LLD slice 8; keep the method within 30 lines.<br>`read`: read of JobStatusService for the story (slow work and timed jobs run in the background and are safe to repeat): follow the LLD slice 8; keep the method within 30 lines. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the file. No case id of its own: it carries US-PLT02-008. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/queues/src/services/job-status.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-008-BE-12 JobStatusRepository

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/queues/src/repositories/job-status/job-status.repository.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `libs/queues/src/repositories/job-status/job-status.repository.spec.ts`. |
| Classes and methods | JobStatusRepository: insert, update, find |
| What to do | `insert`: Insert (tenant_id from TenantContext, type, state queued, created_at); return the job id.<br>`update`: Update state (queued, running, done, failed) and result_ref for the job id with the tenant filter on; refuse a move backwards from done or failed.<br>`find`: Read the row by id through BaseModel.forTenant; return nothing when the job is of another tenant or absent. |
| Depends on | TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-PLT02-008. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/queues/src/repositories/job-status/job-status.repository.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-008-BE-13 CreateJobStatusMigration

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `migrations/20261230_create_job_status.ts` (new). Test file: `migrations/20261230_create_job_status.spec.ts`. |
| Classes and methods | CreateJobStatusMigration: up, down |
| What to do | `up`: up of CreateJobStatusMigration for the story (slow work and timed jobs run in the background and are safe to repeat): follow the LLD slice 8; keep the method within 30 lines.<br>`down`: down of CreateJobStatusMigration for the story (slow work and timed jobs run in the background and are safe to repeat): follow the LLD slice 8; keep the method within 30 lines. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the file. No case id of its own: it carries US-PLT02-008. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/migrations/20261230_create_job_status.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-008-BE-14 JobConsumer

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `apps/background-worker/src/processors/job-consumer.processor.ts` (new). Test file: `apps/background-worker/src/processors/job-consumer.processor.spec.ts`. |
| Classes and methods | JobConsumer: consume |
| What to do | `consume`:<br>1. receive;<br>2. MessageEnvelope.open (a refused message is dropped and logged, not retried);<br>3. inside TransactionHelper.run: MessageDedupe.claim(key) then the handler;<br>4. acknowledge;<br>5. on an error RetryPolicy.canRetry: retry with RetryPolicy.nextDelay, else QueuePort.moveToDeadLetter and DeadLetterAlarm.raise (SecurityEventEmitter.emit). The customer record is never deleted by a failed message. |
| Depends on | MessageEnvelope.open (ST-PLT02-008-BE-05); MessageDedupe.claim (ST-PLT02-008-BE-08); RetryPolicy.canRetry (LLD-EPIC-PLT-01, ST-PLT01-016-BE-04); QueuePort.moveToDeadLetter (ST-PLT02-008-BE-01); SecurityEventEmitter.emit (LLD-EPIC-PLT-01, ST-PLT01-013-BE-01); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); DeadLetterAlarm.raise (ST-PLT02-008-BE-15) |
| Test first | Unit test beside the file. No case id of its own: it carries US-PLT02-008. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/apps/background-worker/src/processors/job-consumer.processor.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-008-BE-15 DeadLetterAlarm

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `apps/background-worker/src/jobs/dead-letter-alarm.job.ts` (new). Test file: `apps/background-worker/src/jobs/dead-letter-alarm.job.spec.ts`. |
| Classes and methods | DeadLetterAlarm: raise |
| What to do | `raise`: raise of DeadLetterAlarm for the story (slow work and timed jobs run in the background and are safe to repeat): follow the LLD slice 8; keep the method within 30 lines. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the file. No case id of its own: it carries US-PLT02-008. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/apps/background-worker/src/jobs/dead-letter-alarm.job.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-008-BE-16 SchedulerJobs

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `apps/scheduler-job/src/jobs/scheduled-jobs.ts` (new). Test file: `apps/scheduler-job/src/jobs/scheduled-jobs.spec.ts`. |
| Classes and methods | SchedulerJobs: register, list |
| What to do | `register`: register of SchedulerJobs for the story (slow work and timed jobs run in the background and are safe to repeat): follow the LLD slice 8; keep the method within 30 lines.<br>`list`: list of SchedulerJobs for the story (slow work and timed jobs run in the background and are safe to repeat): follow the LLD slice 8; keep the method within 30 lines. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the file. No case id of its own: it carries US-PLT02-008. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/apps/scheduler-job/src/jobs/scheduled-jobs.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-008-BE-17 ScheduledJobRunner

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `apps/scheduler-job/src/services/scheduled-job-runner.service.ts` (new). Test file: `apps/scheduler-job/src/services/scheduled-job-runner.service.spec.ts`. |
| Classes and methods | ScheduledJobRunner: runOnce |
| What to do | `runOnce`: Start the named job as a short task with a job key for the period; JobStatusService.start; run; JobStatusService.complete or fail; a failed run raises the alarm and may be run again (the key makes the second run harmless); stop the task. |
| Depends on | JobStatusService (ST-PLT02-008-BE-11); MessageDedupe.claim (ST-PLT02-008-BE-08); SecurityEventEmitter.emit (LLD-EPIC-PLT-01, ST-PLT01-013-BE-01) |
| Test first | Unit test beside the file. No case id of its own: it carries US-PLT02-008. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/apps/scheduler-job/src/services/scheduled-job-runner.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-008-BE-18 QueueSafetySpec

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `tests/api/queue-safety.spec.ts` (new). Test file: `tests/api/queue-safety.spec.spec.ts`. |
| Classes and methods | QueueSafetySpec: assertOldRefused, assertForeignRefused, assertTwiceOnce, assertTenantKept |
| What to do | `assertOldRefused`: assertOldRefused of QueueSafetySpec for the story (slow work and timed jobs run in the background and are safe to repeat): follow the LLD slice 8; keep the method within 30 lines.<br>`assertForeignRefused`: assertForeignRefused of QueueSafetySpec for the story (slow work and timed jobs run in the background and are safe to repeat): follow the LLD slice 8; keep the method within 30 lines.<br>`assertTwiceOnce`: assertTwiceOnce of QueueSafetySpec for the story (slow work and timed jobs run in the background and are safe to repeat): follow the LLD slice 8; keep the method within 30 lines.<br>`assertTenantKept`: assertTenantKept of QueueSafetySpec for the story (slow work and timed jobs run in the background and are safe to repeat): follow the LLD slice 8; keep the method within 30 lines. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the file. No case id of its own: it carries US-PLT02-008. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/tests/api/queue-safety.spec.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-PLT02-008-BE-01 | AC-US-PLT02-008-01, {blue}AC-US-PLT02-008-02, AC-US-PLT02-008-03, AC-US-PLT02-008-04 | TC-PLT02-008-J01, TC-PLT02-008-P01, TC-PLT02-008-J02, TC-PLT02-008-P02, TC-PLT02-008-J03, TC-PLT02-008-P03, TC-PLT02-008-J04, TC-PLT02-008-P04 | `libs/queues/src/ports/queue.port.ts` | section 6, slice 8 |
| ST-PLT02-008-BE-02 | - | - | `libs/queues/src/adapters/sqs-queue.adapter.ts` | section 6, slice 8 |
| ST-PLT02-008-BE-03 | - | - | `libs/queues/src/adapters/in-memory-queue.adapter.ts` | section 6, slice 8 |
| ST-PLT02-008-BE-04 | - | - | `libs/queues/src/interfaces/queue-message.interface.ts` | section 6, slice 8 |
| ST-PLT02-008-BE-05 | AC-US-PLT02-008-05 | TC-PLT02-008-S01 | `libs/queues/src/services/message-envelope.service.ts` | section 6, slice 8 |
| ST-PLT02-008-BE-06 | - | - | `libs/queues/src/policies/message-type-list.policy.ts` | section 6, slice 8 |
| ST-PLT02-008-BE-07 | - | - | `libs/queues/src/errors/message-refused.exception.ts` | section 6, slice 8 |
| ST-PLT02-008-BE-08 | - | - | `libs/queues/src/services/message-dedupe.service.ts` | section 6, slice 8 |
| ST-PLT02-008-BE-09 | - | - | `libs/queues/src/repositories/processed-message/processed-message.repository.ts` | section 6, slice 8 |
| ST-PLT02-008-BE-10 | - | - | `migrations/20261230_create_processed_message.ts` | section 6, slice 8 |
| ST-PLT02-008-BE-11 | - | - | `libs/queues/src/services/job-status.service.ts` | section 6, slice 8 |
| ST-PLT02-008-BE-12 | - | - | `libs/queues/src/repositories/job-status/job-status.repository.ts` | section 6, slice 8 |
| ST-PLT02-008-BE-13 | - | - | `migrations/20261230_create_job_status.ts` | section 6, slice 8 |
| ST-PLT02-008-BE-14 | - | - | `apps/background-worker/src/processors/job-consumer.processor.ts` | section 6, slice 8 |
| ST-PLT02-008-BE-15 | - | - | `apps/background-worker/src/jobs/dead-letter-alarm.job.ts` | section 6, slice 8 |
| ST-PLT02-008-BE-16 | - | - | `apps/scheduler-job/src/jobs/scheduled-jobs.ts` | section 6, slice 8 |
| ST-PLT02-008-BE-17 | - | - | `apps/scheduler-job/src/services/scheduled-job-runner.service.ts` | section 6, slice 8 |
| ST-PLT02-008-BE-18 | - | - | `tests/api/queue-safety.spec.ts` | section 6, slice 8 |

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
| P-9 | Queue tool (SQS suggested) and whether jobs run as short tasks or functions | {blue}Behind QueuePort; decided in the HLD review{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md, the story and the pseudo-code. |
