# Sub-tasks · US-INT01-010 Tenant Administrator registers web addresses and chooses events (Later phase)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-INT01-010** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-INT01-010 Tenant Administrator registers web addresses and chooses events (Later phase) |
| Epic | EPIC-INT-01 (Public API, API keys and webhooks) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md, slice 10; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 9 |
| Acceptance criteria | 8 (5 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-INT01-C06, TBD-INT01-C07, TBD-INT01-C08 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-INT01-010-01 | AC-INT01-X-31 | Given a Tenant Administrator, when they register a web address and choose events (later phase; no contract operation yet, see P-2), then the registration is saved for their tenant, shows in the list, and an audit entry is written. | TC-INT01-010-J01 | TC-INT01-010-P01 | ST-INT01-010-BE-06, ST-INT01-010-BE-07 |
| AC-US-INT01-010-02 | AC-INT01-X-32 | Given the registration, when the address is empty, is not a secure address (https), is not a valid address, points to an internal or private network, or no event is chosen, then it is refused with the fields that failed and nothing is saved. | TC-INT01-010-J02 | TC-INT01-010-P02 | ST-INT01-010-BE-06, ST-INT01-010-BE-07 |
| AC-US-INT01-010-03 | AC-INT01-X-34 | Given the list of events, when the Tenant Administrator reads it, then it shows only events that the platform really sends (for example module completed, stage completed, coupon redeemed); the final list is to be agreed (P-5). | TC-INT01-010-J03 | TC-INT01-010-P03 | ST-INT01-010-BE-06, ST-INT01-010-BE-07 |
| AC-US-INT01-010-04 | AC-SEC-INT01-X-03 | Given a role that is not Tenant Administrator, when it calls key or webhook operations directly (even if a button is hidden), then the call is refused and logged. | TC-INT01-010-S01 (security) | - | ST-INT01-010-BE-07 |
| AC-US-INT01-010-05 | AC-SEC-INT01-X-06 | Given the stored form of a key, when it is read, then it is a one-way hash; the signing secret of a webhook is held in the secrets store and shown once only. | TC-INT01-010-S02 (security) | - | ST-INT01-010-BE-07 |
| AC-US-INT01-010-06 | AC-SEC-INT01-X-08 | Given a key name, an address, an event name or any field, when it has a wrong type, length or format or hostile text, then it is refused with the standard error and treated as plain text. | TC-INT01-010-S03 (security) | - | ST-INT01-010-BE-07 |
| AC-US-INT01-010-07 | AC-SEC-INT01-X-21 | Given key creation, key revoke, a change of allowed actions, and a webhook registration or removal, when they happen, then an entry with who, what, when and from where is written and cannot be changed afterwards. | TC-INT01-010-S04 (security) | - | ST-INT01-010-BE-07 |
| AC-US-INT01-010-08 | AC-SEC-INT01-X-23 | Given a web address supplied by a Tenant Administrator, when the server would send a message to it, then it is refused unless it is a secure public address; internal and private network addresses are refused at registration and at sending, and the platform follows no redirect to such an address. | TC-INT01-010-S05 (security) | - | ST-INT01-010-BE-05 |

| Contract | Contract check | Card |
|---|---|---|
| TBD-INT01-C06 | TC-INT01-010-C06 | ST-INT01-010-BE-07 |
| TBD-INT01-C07 | TC-INT01-010-C07 | ST-INT01-010-BE-07 |
| TBD-INT01-C08 | TC-INT01-010-C08 | ST-INT01-010-BE-07 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| BaseModel | ST-PLT01-001-BE-10 | ST-INT01-010-BE-03 |
| IdempotencyInterceptor | ST-PLT01-005-BE-03 | ST-INT01-010-BE-07 |
| OutsideAddresses | ST-PLT01-016-BE-03 | ST-INT01-010-BE-05 |
| RequirePermission | ST-PLT01-001-BE-06 | ST-INT01-010-BE-07 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-INT01-010-BE-07 |
| TenantContext | ST-PLT01-001-BE-09 | ST-INT01-010-BE-03 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-INT01-010-BE-01 |
| TransactionHelper | ST-PLT01-006-BE-01 | ST-INT01-010-BE-06 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| WebhookSecretService | ST-INT01-007-BE-02 | ST-INT01-010-BE-06 |

## 4. Work order (test first)

Start with card ST-INT01-010-BE-07: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-INT01-010-BE-07 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-INT01-010-BE-01 | supporting unit test | CreateWebhookSubscriptionMigration: up, down |
| 2 | ST-INT01-010-BE-02 | supporting unit test | WebhookSubscription: (model) |
| 3 | ST-INT01-010-BE-05 | TC-INT01-010-S05 | TenantAddressPolicy: assertPublicHttps, resolvePublic |
| 4 | ST-INT01-010-BE-03 | supporting unit test | WebhookSubscriptionRepository: insert, listForTenant, findById, remove, forEvent |
| 5 | ST-INT01-010-BE-04 | supporting unit test | WebhookEventList: names, isKnown |
| 6 | ST-INT01-010-BE-06 | TC-INT01-010-J01, TC-INT01-010-J02, TC-INT01-010-J03 | WebhookSubscriptionService: register, list, remove |
| 7 | ST-INT01-010-BE-08 | supporting unit test | RegisterWebhookDto: schema |
| 8 | ST-INT01-010-BE-09 | supporting unit test | WebhookTransformer: toListItem, toRegistered |
| 9 | ST-INT01-010-BE-07 | TC-INT01-010-P01, TC-INT01-010-P02, TC-INT01-010-P03, TC-INT01-010-S01, TC-INT01-010-S02, TC-INT01-010-S03, TC-INT01-010-S04, TC-INT01-010-C06, TC-INT01-010-C07, TC-INT01-010-C08 | WebhookController: register, list, remove |

## 5. The sub-tasks

### ST-INT01-010-BE-01 CreateWebhookSubscriptionMigration

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `migrations/YYYYMMDDHHmm_create_webhook_subscription.ts` (TenantPolicyBuilder). |
| Classes and methods | CreateWebhookSubscriptionMigration: up, down |
| What to do | `up`:<br>1. Create table webhook_subscription with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>2. Columns of webhook_subscription: id, tenant_id, address, events (json), secret_ref, created_by, created_at, removed_at<br>`down`: Drop webhook_subscription in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-INT01-010. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/migrations/YYYYMMDDHHmm_create_webhook_subscription.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT01-010-BE-02 WebhookSubscription

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/integrations/src/models/webhook-subscription.model.ts` (BaseModel). Test file: `libs/integrations/src/models/webhook-subscription.model.spec.ts`. |
| Classes and methods | WebhookSubscription: (model) |
| What to do | 1. Table webhook_subscription: id, tenant_id, address, events (json), secret_ref, created_by, created_at, removed_at<br>2. Rule: The signing secret is not here, only its path in the secrets store |
| Depends on | none (can start at once) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-INT01-010. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/integrations/src/models/webhook-subscription.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT01-010-BE-03 WebhookSubscriptionRepository

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `libs/integrations/src/repositories/webhook-subscription/contract.ts` (-) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `libs/integrations/src/repositories/webhook-subscription/contract.spec.ts`. |
| Classes and methods | WebhookSubscriptionRepository: insert, listForTenant, findById, remove, forEvent |
| What to do | `insert`:<br>1. Insert the row of table webhook_subscription in one statement; tenant_id comes from TenantContext, never from the caller; return the stored row.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, address, events (json), secret_ref, created_by, created_at, removed_at<br>`listForTenant`:<br>1. List rows of table webhook_subscription for the tenant (and the dealer where the caller is a dealer); sort and filter names are checked against the whitelist before they reach the query; return one page and the total.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, address, events (json), secret_ref, created_by, created_at, removed_at<br>`findById`:<br>1. Read table webhook_subscription by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, address, events (json), secret_ref, created_by, created_at, removed_at<br>`remove`:<br>1. Change table webhook_subscription with one conditional update (the WHERE clause holds the expected state), so that two callers at the same moment cannot both win; say how many rows changed.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, address, events (json), secret_ref, created_by, created_at, removed_at<br>`forEvent`:<br>1. List rows of table webhook_subscription for the tenant (and the dealer where the caller is a dealer); sort and filter names are checked against the whitelist before they reach the query; return one page and the total.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, address, events (json), secret_ref, created_by, created_at, removed_at |
| Depends on | TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); WebhookSubscription (ST-INT01-010-BE-02) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-INT01-010. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/integrations/src/repositories/webhook-subscription/contract.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT01-010-BE-04 WebhookEventList

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/integrations/src/constants/webhook-event-list.constant.ts` (-). Test file: `libs/integrations/src/constants/webhook-event-list.constant.spec.ts`. |
| Classes and methods | WebhookEventList: names, isKnown |
| What to do | `names`: Return stage.completed and certificate.issued (the first two events of the story); other events are added when their source epics exist and the tenant confirms (P-5).<br>`isKnown`: Return true when the name is on names(). |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-INT01-010. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/integrations/src/constants/webhook-event-list.constant.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT01-010-BE-05 TenantAddressPolicy

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `libs/messaging/src/policies/tenant-address.policy.ts` (OutsideAddresses). Test file: `libs/messaging/src/policies/tenant-address.policy.spec.ts`. |
| Classes and methods | TenantAddressPolicy: assertPublicHttps, resolvePublic |
| What to do | **New control A10, built here:** A tenant-given address is refused unless it is a secure public address, at registration and at sending.<br>`assertPublicHttps`:<br>1. Parse the address; scheme must be https.<br>2. Resolve the host and check every resolved address is public (not loopback, private, link-local, metadata or internal ranges).<br>3. Throw the standard 422 with the field name when it fails; the check is run again at sending because a name can change its target.<br>`resolvePublic`:<br>1. Resolve the host name of the address to its IP addresses with a time limit (suggested 2 seconds).<br>2. Return the list only when every address is public; a loopback, private, link-local, metadata or internal address makes the whole answer a refusal.<br>3. Return the first public address so that the send step connects to the checked address and not to a second lookup. |
| Depends on | OutsideAddresses.list (LLD-EPIC-PLT-01, ST-PLT01-016-BE-03) |
| Test first | Cases TC-INT01-010-S05. Unit test: each rule at its limit, one below and one above. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/messaging/src/policies/tenant-address.policy.ts` |
| OWASP | A10 · AC-SEC-INT01-X-23 · A tenant-given address is refused unless it is a secure public address, at registration and at sending |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT01-010-S05). The security test TC-INT01-010-S05 of AC-SEC-INT01-X-23 passes, and `@owasp A10 AC-SEC-INT01-X-23` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT01-010-BE-06 WebhookSubscriptionService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `libs/integrations/src/services/webhook-subscription.service.ts` (TransactionHelper, AuditWriter). Test file: `libs/integrations/src/services/webhook-subscription.service.spec.ts`. |
| Classes and methods | WebhookSubscriptionService: register, list, remove |
| What to do | `register`:<br>1. WebhookEventList.isKnown for each event: at least one, each on the list the platform really sends.<br>2. TenantAddressPolicy.assertPublicHttps: https, a valid public host (at most 2000 characters); an internal or private target is refused at registration.<br>3. WebhookSecretService.create (slice 7).<br>4. TransactionHelper.run: insert the subscription with the secret path and IntegrationAuditRecorder.record in one step.<br>5. Return the secret once.<br>`list`:<br>1. Read the tenant's addresses with WebhookSubscriptionRepository.listForTenant (not removed).<br>2. Add the list of events that can be chosen (WebhookEventList.names) to the answer; never the secret path.<br>`remove`:<br>1. Find the subscription of the tenant; not found answers 404 as for a missing one.<br>2. TransactionHelper.run: mark it removed, delete its secret with WebhookSecretService.remove and write the audit entry; messages still queued for it are marked failed 'address removed'. |
| Depends on | WebhookEventList.isKnown (ST-INT01-010-BE-04); TenantAddressPolicy.assertPublicHttps (ST-INT01-010-BE-05); WebhookSecretService.create (ST-INT01-007-BE-02); WebhookSubscriptionRepository.insert (ST-INT01-010-BE-03); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01) |
| Test first | Cases TC-INT01-010-J01, TC-INT01-010-J02, TC-INT01-010-J03. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/integrations/src/services/webhook-subscription.service.ts` |
| Rollback test | Make the second write fail and show that the first is undone (one transaction); a supporting test that carries US-INT01-010. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT01-010-J01, TC-INT01-010-J02, TC-INT01-010-J03). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT01-010-BE-07 WebhookController

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `apps/admin-api/src/controllers/integrations/webhook.controller.ts` (RouteGuard, RequirePermission, IdempotencyInterceptor, NoStoreInterceptor). Test file: `apps/admin-api/src/controllers/integrations/webhook.controller.spec.ts`. |
| Classes and methods | WebhookController: register, list, remove |
| What to do | `register`:<br>1. Refuse without the permission webhooks.manage (RouteGuard).<br>2. Idempotency-Key.<br>3. Validate the body (RegisterWebhookDto).<br>4. Call WebhookSubscriptionService.register.<br>5. The answer with the signing secret is marked not cacheable.<br>`list`:<br>1. Route needs integrations.webhooks.read (RequirePermission); only the Tenant Administrator passes.<br>2. Call WebhookSubscriptionService.list; return through WebhookTransformer.toListItem.<br>`remove`:<br>1. Route needs integrations.webhooks.manage; take the id from the path (UUID) and the Idempotency-Key.<br>2. Call WebhookSubscriptionService.remove; an id of another tenant answers 404; a repeat answers success.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); WebhookSubscriptionService.register (ST-INT01-010-BE-06); RegisterWebhookDto (ST-INT01-010-BE-08); RequirePermission (LLD-EPIC-PLT-01, ST-PLT01-001-BE-06); WebhookTransformer.toListItem (ST-INT01-010-BE-09) |
| Test first | Cases TC-INT01-010-C06, TC-INT01-010-C07, TC-INT01-010-C08, TC-INT01-010-P01, TC-INT01-010-P02, TC-INT01-010-P03, TC-INT01-010-S01, TC-INT01-010-S02, TC-INT01-010-S03, TC-INT01-010-S04. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/apps/admin-api/src/controllers/integrations/webhook.controller.ts` |
| OWASP | A01, A02, A03, A09 · AC-SEC-INT01-X-03; AC-SEC-INT01-X-06; AC-SEC-INT01-X-08; AC-SEC-INT01-X-21 · Only a Tenant Administrator may call key or webhook operations; refusal logged even when a button is hidden; Key stored as a one-way hash; webhook signing secret in the secrets store, shown once; Wrong type, length, format or hostile text in a name, address, event or field is refused; Key create, revoke, change and webhook register or remove write an entry that cannot be changed afterwards |
| Identifiers in the path | Not applicable: the route has no identifier in its path (its values travel in the query or the body and are checked by the DTO). The route stays on the route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT01-010-C06, TC-INT01-010-C07, TC-INT01-010-C08, TC-INT01-010-P01, TC-INT01-010-P02, TC-INT01-010-P03, TC-INT01-010-S01, TC-INT01-010-S02, TC-INT01-010-S03, TC-INT01-010-S04). The security test TC-INT01-010-S01 of AC-SEC-INT01-X-03 passes, and `@owasp A01 AC-SEC-INT01-X-03` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-INT01-010-S02 of AC-SEC-INT01-X-06 passes, and `@owasp A02 AC-SEC-INT01-X-06` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-INT01-010-S03 of AC-SEC-INT01-X-08 passes, and `@owasp A03 AC-SEC-INT01-X-08` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-INT01-010-S04 of AC-SEC-INT01-X-21 passes, and `@owasp A09 AC-SEC-INT01-X-21` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT01-010-BE-08 RegisterWebhookDto

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `apps/admin-api/src/dtos/integrations/register-webhook.dto.ts` (StrictValidationPipe, ValidationFailedException). Test file: `apps/admin-api/src/dtos/integrations/register-webhook.dto.spec.ts`. |
| Classes and methods | RegisterWebhookDto: schema |
| What to do | `schema`:<br>1. address: required text of at most 2000 characters; must be an https address (TenantAddressPolicy checks the host).<br>2. events: a list of at least one name, each on WebhookEventList.<br>3. Unknown fields are refused; no tenant id and no secret field is accepted. |
| Depends on | TenantAddressPolicy (ST-INT01-010-BE-05); WebhookEventList (ST-INT01-010-BE-04) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-INT01-010. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/apps/admin-api/src/dtos/integrations/register-webhook.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT01-010-BE-09 WebhookTransformer

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `apps/admin-api/src/transformer/webhook.transformer.ts` (ResponseMapper). Test file: `apps/admin-api/src/transformer/webhook.transformer.spec.ts`. |
| Classes and methods | WebhookTransformer: toListItem, toRegistered |
| What to do | `toListItem`: Return id, address, events, createdAt and the events that can be chosen; never the secret or its path.<br>`toRegistered`: Return the same fields plus the signing secret, once; the controller adds the no-store headers. |
| Depends on | none (can start at once) |
| Test first | Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. No case id of its own: it carries US-INT01-010. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/apps/admin-api/src/transformer/webhook.transformer.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-INT01-010-BE-01 | - | - | `migrations/YYYYMMDDHHmm_create_webhook_subscription.ts` | section 6, slice 10 |
| ST-INT01-010-BE-02 | - | - | `libs/integrations/src/models/webhook-subscription.model.ts` | section 6, slice 10 |
| ST-INT01-010-BE-03 | - | - | `libs/integrations/src/repositories/webhook-subscription/contract.ts` | section 6, slice 10 |
| ST-INT01-010-BE-04 | - | - | `libs/integrations/src/constants/webhook-event-list.constant.ts` | section 6, slice 10 |
| ST-INT01-010-BE-05 | AC-US-INT01-010-08 | TC-INT01-010-S05 | `libs/messaging/src/policies/tenant-address.policy.ts` | section 6, slice 10 |
| ST-INT01-010-BE-06 | AC-US-INT01-010-01, AC-US-INT01-010-02, AC-US-INT01-010-03 | TC-INT01-010-J01, TC-INT01-010-J02, TC-INT01-010-J03 | `libs/integrations/src/services/webhook-subscription.service.ts` | section 6, slice 10 |
| ST-INT01-010-BE-07 | AC-US-INT01-010-01, AC-US-INT01-010-02, AC-US-INT01-010-03, AC-US-INT01-010-04, AC-US-INT01-010-05, AC-US-INT01-010-06, AC-US-INT01-010-07 | TC-INT01-010-P01, TC-INT01-010-P02, TC-INT01-010-P03, TC-INT01-010-S01, TC-INT01-010-S02, TC-INT01-010-S03, TC-INT01-010-S04, TC-INT01-010-C06, TC-INT01-010-C07, TC-INT01-010-C08 | `apps/admin-api/src/controllers/integrations/webhook.controller.ts` | section 6, slice 10 |
| ST-INT01-010-BE-08 | - | - | `apps/admin-api/src/dtos/integrations/register-webhook.dto.ts` | section 6, slice 10 |
| ST-INT01-010-BE-09 | - | - | `apps/admin-api/src/transformer/webhook.transformer.ts` | section 6, slice 10 |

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
| TBD-INT01-C06/TBD-INT01-C07/TBD-INT01-C08 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md, the story and the pseudo-code. |
