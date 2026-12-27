# Sub-tasks · US-INT01-011 Platform sends signed event messages from a queue and retries them (Later phase)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-INT01-011** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-INT01-011 Platform sends signed event messages from a queue and retries them (Later phase) |
| Epic | EPIC-INT-01 (Public API, API keys and webhooks) |
| Layer | Integration (back-end classes) |
| Story size | High |
| Built from | LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md, slice 11; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 10 |
| Acceptance criteria | 10 (4 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-INT01-C07 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-INT01-011-01 | AC-INT01-X-33 | Given an event that the tenant did not choose, when it occurs, then no message is sent; given an event that the tenant chose, when it occurs, then one message is sent to each registered address that chose it. | - | TC-INT01-011-P01 | ST-INT01-011-BE-01, ST-INT01-011-BE-10 |
| AC-US-INT01-011-02 | AC-INT01-X-35 | Given an event occurs, when the message is sent, then it carries a stable event id, the event type, the time and the tenant, and a signature with a time stamp so that the receiver can check that it is genuine and not old. | - | TC-INT01-011-P02 | ST-INT01-011-BE-01, ST-INT01-011-BE-10 |
| {blue}AC-US-INT01-011-03{/blue} | AC-INT01-X-36 | {blue}Given a receiver that answers with an error or does not answer within the time limit, when the message was sent, then it is retried with a longer wait each time up to a stated number of tries (5 tries over about 24 hours), then marked failed and an alarm is raised.{/blue} | - | TC-INT01-011-P03 | ST-INT01-011-BE-01, ST-INT01-011-BE-10 |
| AC-US-INT01-011-04 | AC-INT01-X-37 | Given an event occurs in a request (for example a stage is completed), when the customer's own request finishes, then it is not slowed or failed by the sending; the message is put on a queue in the same step as the change and sent by the background worker. | - | TC-INT01-011-P04 | ST-INT01-011-BE-01, ST-INT01-011-BE-10 |
| AC-US-INT01-011-05 | AC-INT01-X-38 | Given a message is retried, when the receiver gets it again, then it has the same event id, so a receiver can ignore the second copy. | - | TC-INT01-011-P05 | ST-INT01-011-BE-01, ST-INT01-011-BE-10 |
| AC-US-INT01-011-06 | AC-INT01-X-39 | Given a tenant has several addresses, when one is failing, then messages to the other addresses are not delayed. | - | TC-INT01-011-P06 | ST-INT01-011-BE-01, ST-INT01-011-BE-10 |
| AC-US-INT01-011-07 | AC-SEC-INT01-X-18 | Given an event message, when it is made, then it is signed with a time stamp, and the platform's own check of incoming signed calls (for example from a provider) refuses a wrong, changed or old signature. | TC-INT01-011-S01 (security) | - | ST-INT01-011-BE-05 |
| AC-US-INT01-011-08 | AC-SEC-INT01-X-19 | Given a queue message for a webhook, when it is read by the worker, then only plain data is accepted and the message of one tenant is never sent to an address of another tenant. | TC-INT01-011-S02 (security) | - | ST-INT01-011-BE-03 |
| AC-US-INT01-011-09 | AC-SEC-INT01-X-23 | Given a web address supplied by a Tenant Administrator, when the server would send a message to it, then it is refused unless it is a secure public address; internal and private network addresses are refused at registration and at sending, and the platform follows no redirect to such an address. | TC-INT01-011-S03 (security) | - | ST-INT01-011-BE-10 |
| AC-US-INT01-011-10 | AC-SEC-INT01-X-24 | Given a slow or failing receiver, when the platform calls it, then the call times out, retries wait longer each time and stop after a stated number, and no internal detail is put in the log shown to the tenant. | TC-INT01-011-S04 (security) | - | ST-INT01-011-BE-04 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| BaseModel | ST-PLT01-001-BE-10 | ST-INT01-011-BE-08 |
| ConcurrencyCap | ST-PLT01-016-BE-06 | ST-INT01-011-BE-03 |
| HmacSigner | ST-PLT01-004-BE-06 | ST-INT01-011-BE-05 |
| OutboxDispatcher | ST-PLT01-006-BE-05 | ST-INT01-011-BE-01 |
| OutboxWriter | ST-PLT01-006-BE-02 | ST-INT01-011-BE-01 |
| OutsideCallClient | ST-PLT01-016-BE-01 | ST-INT01-011-BE-04 |
| PlainDataReader | ST-PLT01-002-BE-04 | ST-INT01-011-BE-03 |
| ReplayGuard | ST-PLT01-017-BE-02 | ST-INT01-011-BE-10 |
| SecurityEventEmitter | ST-PLT01-013-BE-01 | ST-INT01-011-BE-04 |
| SignatureGuard | ST-PLT01-017-BE-03 | ST-INT01-011-BE-10 |
| SignatureVerifier | ST-PLT01-017-BE-01 | ST-INT01-011-BE-10 |
| TenantContext | ST-PLT01-001-BE-09 | ST-INT01-011-BE-08 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-INT01-011-BE-09 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| WebhookSecretService | ST-INT01-007-BE-02 | ST-INT01-011-BE-05 |
| WebhookSubscriptionRepository | ST-INT01-010-BE-03 | ST-INT01-011-BE-01 |
| WebhookEventList | ST-INT01-010-BE-04 | ST-INT01-011-BE-10 |
| TenantAddressPolicy | ST-INT01-010-BE-05 | ST-INT01-011-BE-04 |

## 4. Work order (test first)

Start with card ST-INT01-011-BE-10: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-INT01-011-BE-10 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-INT01-011-BE-09 | supporting unit test | CreateWebhookMessageMigration: up, down |
| 2 | ST-INT01-011-BE-07 | supporting unit test | WebhookMessage: (model) |
| 3 | ST-INT01-011-BE-06 | supporting unit test | WebhookRetryPolicy: delayFor, maxTries |
| 4 | ST-INT01-011-BE-08 | supporting unit test | WebhookMessageRepository: insert, findById, markSent, markRetry, markFailed, listForTenant |
| 5 | ST-INT01-011-BE-01 | supporting unit test | WebhookEventPublisher: publish |
| 6 | ST-INT01-011-BE-02 | supporting unit test | WebhookSendMessage: (schema: tenant, subscription id, event id, event type, data ref) |
| 7 | ST-INT01-011-BE-03 | TC-INT01-011-S02 | WebhookSendProcessor: handle |
| 8 | ST-INT01-011-BE-04 | TC-INT01-011-S04 | WebhookDispatcher: send, buildBody, assertSameTenant |
| 9 | ST-INT01-011-BE-05 | TC-INT01-011-S01 | WebhookSigner: sign |
| 10 | ST-INT01-011-BE-10 | TC-INT01-011-E01, TC-INT01-011-P01, TC-INT01-011-E02, TC-INT01-011-P02, TC-INT01-011-E03, TC-INT01-011-P03, TC-INT01-011-E04, TC-INT01-011-P04, TC-INT01-011-E05, TC-INT01-011-P05, TC-INT01-011-E06, TC-INT01-011-P06, TC-INT01-011-S03 | InboundEventController: receive |

## 5. The sub-tasks

### ST-INT01-011-BE-01 WebhookEventPublisher

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/integrations/src/services/webhook-event-publisher.service.ts` (OutboxWriter, TransactionHelper). Test file: `libs/integrations/src/services/webhook-event-publisher.service.spec.ts`. |
| Classes and methods | WebhookEventPublisher: publish |
| What to do | `publish`:<br>1. Read the subscriptions of the tenant that chose the event (WebhookSubscriptionRepository.forEvent). The outbox entry becomes a queue message through OutboxDispatcher and MessageEnvelope.wrap (LLD-EPIC-PLT-02).<br>2. OutboxWriter.add one message for each, in the same transaction as the change; nothing is written for an event not chosen.<br>3. Insert the webhook_message row in state queued. |
| Depends on | WebhookSubscriptionRepository.forEvent (ST-INT01-010-BE-03); OutboxWriter.add (LLD-EPIC-PLT-01, ST-PLT01-006-BE-02); WebhookMessageRepository.insert (ST-INT01-011-BE-08); OutboxDispatcher (LLD-EPIC-PLT-01, ST-PLT01-006-BE-05) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-INT01-011. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/integrations/src/services/webhook-event-publisher.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT01-011-BE-02 WebhookSendMessage

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `apps/background-worker/src/messages/webhook-send.message.ts` (PlainDataReader). Test file: `apps/background-worker/src/messages/webhook-send.message.spec.ts`. |
| Classes and methods | WebhookSendMessage: (schema: tenant, subscription id, event id, event type, data ref) |
| What to do | 1. Named in the LLD: schema: tenant, subscription id, event id, event type, data ref<br>2. Declare tenantId, subscriptionId, eventId, eventType and dataRef (a reference to plain event data, not the data); the schema is checked when it is read.<br>3. A message that does not fit the schema goes to the dead letter queue. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-INT01-011. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/apps/background-worker/src/messages/webhook-send.message.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT01-011-BE-03 WebhookSendProcessor

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `apps/background-worker/src/processors/webhook-send.processor.ts` (PlainDataReader, ConcurrencyCap, SecurityEventEmitter). Test file: `apps/background-worker/src/processors/webhook-send.processor.spec.ts`. |
| Classes and methods | WebhookSendProcessor: handle |
| What to do | **Call PlainDataReader.parse** (LLD-EPIC-PLT-01, ST-PLT01-002-BE-04) for control A08; do not rebuild it.<br>`handle`: Registered with JobConsumer (LLD-EPIC-PLT-02) for the message type webhook.send; the consumer opens the envelope and claims the key (MessageDedupe.claim). 1 PlainDataReader.parse: only plain data with the schema; anything else is refused and goes to the dead letter. 2 WebhookDispatcher.assertSameTenant: the message and the address are of the same tenant; the message of one tenant is never sent to an address of another. 3 ConcurrencyCap.acquire with the address as key: one queue limit per address so a failing address does not delay the others. 4 WebhookDispatcher.send. 5 Record each try without secret values. |
| Depends on | PlainDataReader.parse (LLD-EPIC-PLT-01, ST-PLT01-002-BE-04); WebhookDispatcher.assertSameTenant (ST-INT01-011-BE-04); ConcurrencyCap.acquire (LLD-EPIC-PLT-01, ST-PLT01-016-BE-06); MessageDedupe.claim (LLD-EPIC-PLT-02) (owner epic or framework; use the stand-in port until it exists) |
| Test first | Cases TC-INT01-011-S02. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/apps/background-worker/src/processors/webhook-send.processor.ts` |
| OWASP | A08 · AC-SEC-INT01-X-19 · Only plain data is read from the queue; a message of one tenant never goes to an address of another |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT01-011-S02). The security test TC-INT01-011-S02 of AC-SEC-INT01-X-19 passes, and `@owasp A08 AC-SEC-INT01-X-19` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT01-011-BE-04 WebhookDispatcher

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `libs/integrations/src/services/webhook-dispatcher.service.ts` (OutsideCallClient, SecurityEventEmitter, MaskedLogger). Test file: `libs/integrations/src/services/webhook-dispatcher.service.spec.ts`. |
| Classes and methods | WebhookDispatcher: send, buildBody, assertSameTenant |
| What to do | **Call OutsideCallClient.call** (LLD-EPIC-PLT-01, ST-PLT01-016-BE-01) for control A10; do not rebuild it.<br>`send`:<br>1. buildBody: the stable event id, the event type, the time and the tenant.<br>2. WebhookSigner.sign.<br>3. OutsideCallClient.call with the time limit, the TenantAddressPolicy check again at sending and no redirect to a private target.<br>4. On failure WebhookRetryPolicy.delayFor: longer waits, up to the stated number of tries, then markFailed and SecurityEventEmitter.emit raises the alarm.<br>5. The try is logged with the answer code and a safe error text, no internal detail and no secret.<br>`buildBody`:<br>1. Take the event type and the data the event carries from dataRef (plain data only).<br>2. Build the body with eventId (stable, the same on every retry), eventType, occurredAt and tenantId.<br>3. Put no key, no secret and no personal value other than what the event carries.<br>`assertSameTenant`:<br>1. Compare the tenant of the message with the tenant of the subscription row.<br>2. When they differ throw CrossTenantMessageException, log it and send nothing. |
| Depends on | WebhookSigner.sign (ST-INT01-011-BE-05); TenantAddressPolicy.assertPublicHttps (ST-INT01-010-BE-05); OutsideCallClient.call (LLD-EPIC-PLT-01, ST-PLT01-016-BE-01); WebhookRetryPolicy.delayFor (ST-INT01-011-BE-06); WebhookMessageRepository.markRetry (ST-INT01-011-BE-08); SecurityEventEmitter.emit (LLD-EPIC-PLT-01, ST-PLT01-013-BE-01) |
| Test first | Cases TC-INT01-011-S04. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/integrations/src/services/webhook-dispatcher.service.ts` |
| OWASP | A10 · AC-SEC-INT01-X-24 · Slow or failing receiver: time limit, longer waits, stop after a stated number, no internal detail in the tenant's log |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT01-011-S04). The security test TC-INT01-011-S04 of AC-SEC-INT01-X-24 passes, and `@owasp A10 AC-SEC-INT01-X-24` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT01-011-BE-05 WebhookSigner

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/integrations/src/services/webhook-signer.service.ts` (HmacSigner, SignatureVerifier). Test file: `libs/integrations/src/services/webhook-signer.service.spec.ts`. |
| Classes and methods | WebhookSigner: sign |
| What to do | **Call HmacSigner.sign** (LLD-EPIC-PLT-01, ST-PLT01-004-BE-06) for control A08; do not rebuild it.<br>`sign`:<br>1. Read the signing secret (WebhookSecretService.read).<br>2. HmacSigner.sign over the time stamp and the body; the headers carry the time stamp and the signature, so the receiver can check both and refuse an old copy. |
| Depends on | WebhookSecretService.read (ST-INT01-007-BE-02); HmacSigner.sign (LLD-EPIC-PLT-01, ST-PLT01-004-BE-06) |
| Test first | Cases TC-INT01-011-S01. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/integrations/src/services/webhook-signer.service.ts` |
| OWASP | A08 · AC-SEC-INT01-X-18 · Event messages signed with a time stamp; inbound signed calls with a wrong, changed or old signature are refused |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT01-011-S01). The security test TC-INT01-011-S01 of AC-SEC-INT01-X-18 passes, and `@owasp A08 AC-SEC-INT01-X-18` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT01-011-BE-06 WebhookRetryPolicy

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/integrations/src/policies/webhook-retry.policy.ts` (RetryPolicy). Test file: `libs/integrations/src/policies/webhook-retry.policy.spec.ts`. |
| Classes and methods | WebhookRetryPolicy: delayFor, maxTries |
| What to do | `delayFor`:<br>1. Return the wait before try n: 1 minute, 10 minutes, 1 hour, 6 hours, 17 hours (suggested; 5 tries over about 24 hours).<br>2. A try number above maxTries returns nothing: the caller marks the message failed.<br>`maxTries`: Return 5 (from the story, not settled, D-20). |
| Depends on | none (can start at once) |
| Test first | Unit test: each rule at its limit, one below and one above. No case id of its own: it carries US-INT01-011. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/integrations/src/policies/webhook-retry.policy.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT01-011-BE-07 WebhookMessage

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/integrations/src/models/webhook-message.model.ts` (BaseModel). Test file: `libs/integrations/src/models/webhook-message.model.spec.ts`. |
| Classes and methods | WebhookMessage: (model) |
| What to do | 1. Table webhook_message: id, tenant_id, subscription_id, event_id, event_type, state (queued, sent, retried, failed), tries, next_try_at, answer_code, safe_last_error, created_at<br>2. Rule: Same tenant as the subscription (checked at send); the event id is stable so a receiver can ignore a second copy |
| Depends on | none (can start at once) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-INT01-011. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/integrations/src/models/webhook-message.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT01-011-BE-08 WebhookMessageRepository

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `libs/integrations/src/repositories/webhook-message/contract.ts` (-) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `libs/integrations/src/repositories/webhook-message/contract.spec.ts`. |
| Classes and methods | WebhookMessageRepository: insert, findById, markSent, markRetry, markFailed, listForTenant |
| What to do | `insert`:<br>1. Insert the row of table webhook_message in one statement; tenant_id comes from TenantContext, never from the caller; return the stored row.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, subscription_id, event_id, event_type, state (queued, sent, retried, failed), tries, next_try_at, answer_code, safe_last_error, created_at<br>`findById`:<br>1. Read table webhook_message by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, subscription_id, event_id, event_type, state (queued, sent, retried, failed), tries, next_try_at, answer_code, safe_last_error, created_at<br>`markSent`:<br>1. Change table webhook_message with one conditional update (the WHERE clause holds the expected state), so that two callers at the same moment cannot both win; say how many rows changed.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, subscription_id, event_id, event_type, state (queued, sent, retried, failed), tries, next_try_at, answer_code, safe_last_error, created_at<br>`markRetry`:<br>1. Change table webhook_message with one conditional update (the WHERE clause holds the expected state), so that two callers at the same moment cannot both win; say how many rows changed.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, subscription_id, event_id, event_type, state (queued, sent, retried, failed), tries, next_try_at, answer_code, safe_last_error, created_at<br>`markFailed`:<br>1. Change table webhook_message with one conditional update (the WHERE clause holds the expected state), so that two callers at the same moment cannot both win; say how many rows changed.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, subscription_id, event_id, event_type, state (queued, sent, retried, failed), tries, next_try_at, answer_code, safe_last_error, created_at<br>`listForTenant`:<br>1. List rows of table webhook_message for the tenant (and the dealer where the caller is a dealer); sort and filter names are checked against the whitelist before they reach the query; return one page and the total.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, subscription_id, event_id, event_type, state (queued, sent, retried, failed), tries, next_try_at, answer_code, safe_last_error, created_at |
| Depends on | TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); WebhookMessage (ST-INT01-011-BE-07) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-INT01-011. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/integrations/src/repositories/webhook-message/contract.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT01-011-BE-09 CreateWebhookMessageMigration

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `migrations/YYYYMMDDHHmm_create_webhook_message.ts` (TenantPolicyBuilder). |
| Classes and methods | CreateWebhookMessageMigration: up, down |
| What to do | `up`:<br>1. Create table webhook_message with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>2. Columns of webhook_message: id, tenant_id, subscription_id, event_id, event_type, state (queued, sent, retried, failed), tries, next_try_at, answer_code, safe_last_error, created_at<br>`down`: Drop webhook_message in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-INT01-011. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/migrations/YYYYMMDDHHmm_create_webhook_message.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT01-011-BE-10 InboundEventController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `apps/public-api/src/controllers/integrations/inbound-event.controller.ts` (SignatureGuard, ReplayGuard). Test file: `apps/public-api/src/controllers/integrations/inbound-event.controller.spec.ts`. |
| Classes and methods | InboundEventController: receive |
| What to do | `receive`:<br>1. Accept only an internal caller (service identity); a customer, admin or key caller is refused.<br>2. Validate the event with its schema (type on WebhookEventList, tenantId, data reference).<br>3. Call WebhookEventPublisher.publish in the same transaction as the change that raised the event.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | SignatureGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-017-BE-03); SignatureVerifier.verify (LLD-EPIC-PLT-01, ST-PLT01-017-BE-01); ReplayGuard.checkAndRemember (LLD-EPIC-PLT-01, ST-PLT01-017-BE-02); WebhookEventList (ST-INT01-010-BE-04); WebhookEventPublisher.publish (ST-INT01-011-BE-01) |
| Test first | Cases TC-INT01-011-E01, TC-INT01-011-E02, TC-INT01-011-E03, TC-INT01-011-E04, TC-INT01-011-E05, TC-INT01-011-E06, TC-INT01-011-P01, TC-INT01-011-P02, TC-INT01-011-P03, TC-INT01-011-P04, TC-INT01-011-P05, TC-INT01-011-P06, TC-INT01-011-S03. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/apps/public-api/src/controllers/integrations/inbound-event.controller.ts` |
| OWASP | A10 · AC-SEC-INT01-X-23 · A tenant-given address is refused unless it is a secure public address, at registration and at sending |
| Identifiers in the path | Not applicable: the route has no identifier in its path (its values travel in the query or the body and are checked by the DTO). The route stays on the route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT01-011-E01, TC-INT01-011-E02, TC-INT01-011-E03, TC-INT01-011-E04, TC-INT01-011-E05, TC-INT01-011-E06, TC-INT01-011-P01, TC-INT01-011-P02, TC-INT01-011-P03, TC-INT01-011-P04, TC-INT01-011-P05, TC-INT01-011-P06, TC-INT01-011-S03). The security test TC-INT01-011-S03 of AC-SEC-INT01-X-23 passes, and `@owasp A10 AC-SEC-INT01-X-23` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-INT01-011-BE-01 | AC-US-INT01-011-01, AC-US-INT01-011-02, {blue}AC-US-INT01-011-03, AC-US-INT01-011-04, AC-US-INT01-011-05, AC-US-INT01-011-06 | - | `libs/integrations/src/services/webhook-event-publisher.service.ts` | section 6, slice 11 |
| ST-INT01-011-BE-02 | - | - | `apps/background-worker/src/messages/webhook-send.message.ts` | section 6, slice 11 |
| ST-INT01-011-BE-03 | AC-US-INT01-011-08 | TC-INT01-011-S02 | `apps/background-worker/src/processors/webhook-send.processor.ts` | section 6, slice 11 |
| ST-INT01-011-BE-04 | AC-US-INT01-011-10 | TC-INT01-011-S04 | `libs/integrations/src/services/webhook-dispatcher.service.ts` | section 6, slice 11 |
| ST-INT01-011-BE-05 | AC-US-INT01-011-07 | TC-INT01-011-S01 | `libs/integrations/src/services/webhook-signer.service.ts` | section 6, slice 11 |
| ST-INT01-011-BE-06 | - | - | `libs/integrations/src/policies/webhook-retry.policy.ts` | section 6, slice 11 |
| ST-INT01-011-BE-07 | - | - | `libs/integrations/src/models/webhook-message.model.ts` | section 6, slice 11 |
| ST-INT01-011-BE-08 | - | - | `libs/integrations/src/repositories/webhook-message/contract.ts` | section 6, slice 11 |
| ST-INT01-011-BE-09 | - | - | `migrations/YYYYMMDDHHmm_create_webhook_message.ts` | section 6, slice 11 |
| ST-INT01-011-BE-10 | AC-US-INT01-011-01, AC-US-INT01-011-02, {blue}AC-US-INT01-011-03, AC-US-INT01-011-04, AC-US-INT01-011-05, AC-US-INT01-011-06, AC-US-INT01-011-09 | TC-INT01-011-E01, TC-INT01-011-P01, TC-INT01-011-E02, TC-INT01-011-P02, TC-INT01-011-E03, TC-INT01-011-P03, TC-INT01-011-E04, TC-INT01-011-P04, TC-INT01-011-E05, TC-INT01-011-P05, TC-INT01-011-E06, TC-INT01-011-P06, TC-INT01-011-S03 | `apps/public-api/src/controllers/integrations/inbound-event.controller.ts` | section 6, slice 11 |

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
| TBD-INT01-C07 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md, the story and the pseudo-code. |
