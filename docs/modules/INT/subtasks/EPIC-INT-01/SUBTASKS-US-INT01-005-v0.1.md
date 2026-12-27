# Sub-tasks · US-INT01-005 Tenant Administrator creates and lists API keys (Later phase)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-INT01-005** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-INT01-005 Tenant Administrator creates and lists API keys (Later phase) |
| Epic | EPIC-INT-01 (Public API, API keys and webhooks) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md, slice 5; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 11 |
| Acceptance criteria | 9 (5 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-INT01-C01, TBD-INT01-C02 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-INT01-005-01 | AC-INT01-X-19 | Given a Tenant Administrator, when they create an API key (later phase; no contract operation yet, see P-2) with a name and one or more allowed actions, then the key is made, the list shows its name, allowed actions, created time and last used time, and an audit entry is written. | TC-INT01-005-J01 | TC-INT01-005-P01 | ST-INT01-005-BE-07, ST-INT01-005-BE-08 |
| AC-US-INT01-005-02 | AC-INT01-X-20 | Given the key creation form, when the name is empty, when no action is chosen, or when an action is chosen that is not on the list of allowed actions, then the request is refused with the fields that failed and no key is made. | TC-INT01-005-J02 | TC-INT01-005-P02 | ST-INT01-005-BE-07, ST-INT01-005-BE-08 |
| AC-US-INT01-005-03 | AC-INT01-X-21 | Given a Tenant Administrator of tenant A, when they list keys, then only keys of tenant A are shown; a Content Owner, a Dealer Administrator and a Customer cannot create, list or revoke keys. | TC-INT01-005-J03 | TC-INT01-005-P03 | ST-INT01-005-BE-07, ST-INT01-005-BE-08 |
| AC-US-INT01-005-04 | AC-INT01-X-24 | Given a key is created, when the creation answer is sent, then the full key is shown once; when the list or any later read is made, then the full key is never returned, only a short end part for recognition. | TC-INT01-005-J04 | TC-INT01-005-P04 | ST-INT01-005-BE-07, ST-INT01-005-BE-08 |
| AC-US-INT01-005-05 | AC-SEC-INT01-X-03 | Given a role that is not Tenant Administrator, when it calls key or webhook operations directly (even if a button is hidden), then the call is refused and logged. | TC-INT01-005-S01 (security) | - | ST-INT01-005-BE-08 |
| AC-US-INT01-005-06 | AC-SEC-INT01-X-08 | Given a key name, an address, an event name or any field, when it has a wrong type, length or format or hostile text, then it is refused with the standard error and treated as plain text. | TC-INT01-005-S02 (security) | - | ST-INT01-005-BE-09 |
| AC-US-INT01-005-07 | AC-SEC-INT01-X-09 | Given a sort or filter name on the key list or the event log that is not on the list, when it is sent, then it is refused. | TC-INT01-005-S03 (security) | - | ST-INT01-005-BE-06 |
| AC-US-INT01-005-08 | AC-SEC-INT01-X-10 | Given a key creation or revoke sent twice (double click, retry), when the second arrives, then it has no second effect and no second key is made. | TC-INT01-005-S04 (security) | - | ST-INT01-005-BE-07 |
| AC-US-INT01-005-09 | AC-SEC-INT01-X-21 | Given key creation, key revoke, a change of allowed actions, and a webhook registration or removal, when they happen, then an entry with who, what, when and from where is written and cannot be changed afterwards. | TC-INT01-005-S05 (security) | - | ST-INT01-005-BE-07 |

| Contract | Contract check | Card |
|---|---|---|
| TBD-INT01-C01 | TC-INT01-005-C01 | ST-INT01-005-BE-08 |
| TBD-INT01-C02 | TC-INT01-005-C02 | ST-INT01-005-BE-08 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| BaseModel | ST-PLT01-001-BE-10 | ST-INT01-005-BE-03 |
| IdempotencyInterceptor | ST-PLT01-005-BE-03 | ST-INT01-005-BE-08 |
| NoStoreInterceptor | ST-PLT01-011-BE-05 | ST-INT01-005-BE-08 |
| RequirePermission | ST-PLT01-001-BE-06 | ST-INT01-005-BE-08 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-INT01-005-BE-08 |
| SortFilterWhitelist | ST-PLT01-002-BE-02 | ST-INT01-005-BE-06, ST-INT01-005-BE-07 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-INT01-005-BE-09 |
| TenantContext | ST-PLT01-001-BE-09 | ST-INT01-005-BE-03 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-INT01-005-BE-01 |
| TransactionHelper | ST-PLT01-006-BE-01 | ST-INT01-005-BE-07 |
| ValidationFailedException | ST-PLT01-002-BE-07 | ST-INT01-005-BE-05 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| KeySecretMaker | ST-INT01-007-BE-01 | ST-INT01-005-BE-07 |

## 4. Work order (test first)

Start with card ST-INT01-005-BE-08: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-INT01-005-BE-08 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-INT01-005-BE-01 | supporting unit test | CreateApiKeyMigration: up, down |
| 2 | ST-INT01-005-BE-02 | supporting unit test | ApiKey: (model) |
| 3 | ST-INT01-005-BE-03 | supporting unit test | ApiKeyRepository: insert, findByHash, findById, listForTenant, markRevoked, updateRights, touchLastUsed |
| 4 | ST-INT01-005-BE-04 | supporting unit test | IntegrationKeyPermissions: names |
| 5 | ST-INT01-005-BE-05 | supporting unit test | AllowedActionList: names, assertAllValid |
| 6 | ST-INT01-005-BE-06 | TC-INT01-005-S03 | ApiKeyListFields: names |
| 7 | ST-INT01-005-BE-07 | TC-INT01-005-J01, TC-INT01-005-J02, TC-INT01-005-J03, TC-INT01-005-J04, TC-INT01-005-S04, TC-INT01-005-S05 | ApiKeyService: create, list |
| 8 | ST-INT01-005-BE-09 | TC-INT01-005-S02 | CreateApiKeyDto: schema |
| 9 | ST-INT01-005-BE-10 | supporting unit test | ApiKeyListQueryDto: schema |
| 10 | ST-INT01-005-BE-11 | supporting unit test | ApiKeyTransformer: toListItem, toCreated |
| 11 | ST-INT01-005-BE-08 | TC-INT01-005-P01, TC-INT01-005-P02, TC-INT01-005-P03, TC-INT01-005-P04, TC-INT01-005-S01, TC-INT01-005-C01, TC-INT01-005-C02 | ApiKeyController: create, list |

## 5. The sub-tasks

### ST-INT01-005-BE-01 CreateApiKeyMigration

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `migrations/YYYYMMDDHHmm_create_api_key.ts` (TenantPolicyBuilder). |
| Classes and methods | CreateApiKeyMigration: up, down |
| What to do | `up`:<br>1. Create table api_key with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>2. Columns of api_key: id, tenant_id, name, key_hash, key_end, allowed_actions (json), rate_per_minute, status (active, revoked), created_by, created_at, revoked_at, last_used_at<br>`down`: Drop api_key in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-INT01-005. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/migrations/YYYYMMDDHHmm_create_api_key.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT01-005-BE-02 ApiKey

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/integrations/src/models/api-key.model.ts` (BaseModel). Test file: `libs/integrations/src/models/api-key.model.spec.ts`. |
| Classes and methods | ApiKey: (model) |
| What to do | 1. Table api_key: id, tenant_id, name, key_hash, key_end, allowed_actions (json), rate_per_minute, status (active, revoked), created_by, created_at, revoked_at, last_used_at<br>2. Rule: Unique on key_hash; the key itself is never stored; a revoked key never goes back to active |
| Depends on | none (can start at once) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-INT01-005. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/integrations/src/models/api-key.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT01-005-BE-03 ApiKeyRepository

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `libs/integrations/src/repositories/api-key/contract.ts` (-) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `libs/integrations/src/repositories/api-key/contract.spec.ts`. |
| Classes and methods | ApiKeyRepository: insert, findByHash, findById, listForTenant, markRevoked, updateRights, touchLastUsed |
| What to do | `insert`:<br>1. Insert the row of table api_key in one statement; tenant_id comes from TenantContext, never from the caller; return the stored row.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, name, key_hash, key_end, allowed_actions (json), rate_per_minute, status (active, revoked), created_by, created_at, revoked_at, last_used_at<br>`findByHash`:<br>1. Read table api_key by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, name, key_hash, key_end, allowed_actions (json), rate_per_minute, status (active, revoked), created_by, created_at, revoked_at, last_used_at<br>`findById`:<br>1. Read table api_key by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, name, key_hash, key_end, allowed_actions (json), rate_per_minute, status (active, revoked), created_by, created_at, revoked_at, last_used_at<br>`listForTenant`:<br>1. List rows of table api_key for the tenant (and the dealer where the caller is a dealer); sort and filter names are checked against the whitelist before they reach the query; return one page and the total.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, name, key_hash, key_end, allowed_actions (json), rate_per_minute, status (active, revoked), created_by, created_at, revoked_at, last_used_at<br>`markRevoked`:<br>1. Change table api_key with one conditional update (the WHERE clause holds the expected state), so that two callers at the same moment cannot both win; say how many rows changed.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, name, key_hash, key_end, allowed_actions (json), rate_per_minute, status (active, revoked), created_by, created_at, revoked_at, last_used_at<br>`updateRights`:<br>1. Change table api_key with one conditional update (the WHERE clause holds the expected state), so that two callers at the same moment cannot both win; say how many rows changed.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, name, key_hash, key_end, allowed_actions (json), rate_per_minute, status (active, revoked), created_by, created_at, revoked_at, last_used_at<br>`touchLastUsed`:<br>1. Change table api_key with one conditional update (the WHERE clause holds the expected state), so that two callers at the same moment cannot both win; say how many rows changed.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, name, key_hash, key_end, allowed_actions (json), rate_per_minute, status (active, revoked), created_by, created_at, revoked_at, last_used_at |
| Depends on | TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); ApiKey (ST-INT01-005-BE-02) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-INT01-005. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/integrations/src/repositories/api-key/contract.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT01-005-BE-04 IntegrationKeyPermissions

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/integrations/src/constants/integration-key-permissions.constant.ts` (-). Test file: `libs/integrations/src/constants/integration-key-permissions.constant.spec.ts`. |
| Classes and methods | IntegrationKeyPermissions: names |
| What to do | 1. Declare integrations.keys.manage, integrations.keys.read, integrations.webhooks.manage and integrations.webhooks.read.<br>2. Only the Tenant Administrator role holds them; no role name is written in a route. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-INT01-005. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/integrations/src/constants/integration-key-permissions.constant.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT01-005-BE-05 AllowedActionList

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/integrations/src/constants/allowed-action-list.constant.ts` (ValidationFailedException). Test file: `libs/integrations/src/constants/allowed-action-list.constant.spec.ts`. |
| Classes and methods | AllowedActionList: names, assertAllValid |
| What to do | `names`: Return the list of operation ids a tenant may open to a key. The list is not decided (open point P-1): start with the empty list plus the read operations that the tenant confirms (suggested).<br>`assertAllValid`:<br>1. Check that the list sent is not empty and every entry is on names(); each entry at most once.<br>2. Throw ValidationFailedException naming allowedActions and the entry that is not on the list. |
| Depends on | ValidationFailedException (LLD-EPIC-PLT-01, ST-PLT01-002-BE-07) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-INT01-005. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/integrations/src/constants/allowed-action-list.constant.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT01-005-BE-06 ApiKeyListFields

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/integrations/src/constants/api-key-list-fields.constant.ts` (SortFilterWhitelist). Test file: `libs/integrations/src/constants/api-key-list-fields.constant.spec.ts`. |
| Classes and methods | ApiKeyListFields: names |
| What to do | **Call SortFilterWhitelist.assertSort** (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02) for control A03; do not rebuild it.<br>1. Sort names: name, createdAt, lastUsedAt; filter names: status (active, revoked) (suggested list).<br>2. Used by SortFilterWhitelist.assertSort and assertFilter. |
| Depends on | SortFilterWhitelist.assertSort (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02) |
| Test first | Cases TC-INT01-005-S03. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/integrations/src/constants/api-key-list-fields.constant.ts` |
| OWASP | A03 · AC-SEC-INT01-X-09 · A sort or filter name not on the list is refused |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT01-005-S03). The security test TC-INT01-005-S03 of AC-SEC-INT01-X-09 passes, and `@owasp A03 AC-SEC-INT01-X-09` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT01-005-BE-07 ApiKeyService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `libs/integrations/src/services/api-key.service.ts` (TransactionHelper, IdempotencyRecordRepository, AuditWriter). Test file: `libs/integrations/src/services/api-key.service.spec.ts`. |
| Classes and methods | ApiKeyService: create, list |
| What to do | **Call IdempotencyInterceptor.intercept** (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03) for control A04; do not rebuild it.<br>**Call AuditWriter.record** (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01) for control A09; do not rebuild it.<br>`create`:<br>1. AllowedActionList.assertAllValid.<br>2. KeySecretMaker.makeKey (slice 7) gives the key; keep only hashKey and endPart.<br>3. TransactionHelper.run: insert the api_key row and IntegrationAuditRecorder.record (who, what, tenant, when) in the same transaction (the recorder is cited from LLD-EPIC-INT-02).<br>4. Return the key once.<br>`list`:<br>1. Sort and filter names are checked against ApiKeyListFields (SortFilterWhitelist.assertSort); page size at most 100.<br>2. Read the tenant's keys with the tenant filter.<br>3. Return name, allowed actions, created, last used and the end part only. |
| Depends on | AllowedActionList.assertAllValid (ST-INT01-005-BE-05); KeySecretMaker.makeKey (ST-INT01-007-BE-01); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); ApiKeyRepository.insert (ST-INT01-005-BE-03); SortFilterWhitelist.assertSort (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02); ApiKeyListFields (ST-INT01-005-BE-06) |
| Test first | Cases TC-INT01-005-J01, TC-INT01-005-J02, TC-INT01-005-J03, TC-INT01-005-J04, TC-INT01-005-S04, TC-INT01-005-S05. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/integrations/src/services/api-key.service.ts` |
| OWASP | A04, A09 · AC-SEC-INT01-X-10; AC-SEC-INT01-X-21 · A key creation or revoke sent twice has no second effect; Key create, revoke, change and webhook register or remove write an entry that cannot be changed afterwards |
| Rollback test | Make the second write fail and show that the first is undone (one transaction); a supporting test that carries US-INT01-005. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT01-005-J01, TC-INT01-005-J02, TC-INT01-005-J03, TC-INT01-005-J04, TC-INT01-005-S04, TC-INT01-005-S05). The security test TC-INT01-005-S04 of AC-SEC-INT01-X-10 passes, and `@owasp A04 AC-SEC-INT01-X-10` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-INT01-005-S05 of AC-SEC-INT01-X-21 passes, and `@owasp A09 AC-SEC-INT01-X-21` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT01-005-BE-08 ApiKeyController

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `apps/admin-api/src/controllers/integrations/api-key.controller.ts` (RouteGuard, RequirePermission, IdempotencyInterceptor, NoStoreInterceptor, RateLimitGuard). Test file: `apps/admin-api/src/controllers/integrations/api-key.controller.spec.ts`. |
| Classes and methods | ApiKeyController: create, list |
| What to do | **Call RouteGuard.canActivate** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01) for control A01; do not rebuild it.<br>`create`:<br>1. Refuse when the caller is not a Tenant Administrator of the tenant (RouteGuard with api-keys.manage; the hidden button protects nothing).<br>2. Idempotency-Key: a repeat returns the first result; no second key is made.<br>3. Validate the body (CreateApiKeyDto: name 1 to 80 as plain text, at least one allowed action, all on the list, rate within the tenant limit).<br>4. Call ApiKeyService.create.<br>5. The answer carries the no-store header (NoStoreInterceptor).<br>`list`:<br>1. Route needs integrations.keys.read (RequirePermission); RouteGuard refuses any caller who is not a Tenant Administrator and logs the refusal.<br>2. Validate the query with ApiKeyListQueryDto; call ApiKeyService.list for the tenant of the session.<br>3. Return the page through ApiKeyTransformer.toListItem; no key, hash or secret in any field.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); ApiKeyService.create (ST-INT01-005-BE-07); NoStoreInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-011-BE-05); CreateApiKeyDto (ST-INT01-005-BE-09); RequirePermission (LLD-EPIC-PLT-01, ST-PLT01-001-BE-06); ApiKeyListQueryDto (ST-INT01-005-BE-10); ApiKeyTransformer.toListItem (ST-INT01-005-BE-11) |
| Test first | Cases TC-INT01-005-C01, TC-INT01-005-C02, TC-INT01-005-P01, TC-INT01-005-P02, TC-INT01-005-P03, TC-INT01-005-P04, TC-INT01-005-S01. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/apps/admin-api/src/controllers/integrations/api-key.controller.ts` |
| OWASP | A01 · AC-SEC-INT01-X-03 · Only a Tenant Administrator may call key or webhook operations; refusal logged even when a button is hidden |
| Identifiers in the path | Not applicable: the route has no identifier in its path (its values travel in the query or the body and are checked by the DTO). The route stays on the route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT01-005-C01, TC-INT01-005-C02, TC-INT01-005-P01, TC-INT01-005-P02, TC-INT01-005-P03, TC-INT01-005-P04, TC-INT01-005-S01). The security test TC-INT01-005-S01 of AC-SEC-INT01-X-03 passes, and `@owasp A01 AC-SEC-INT01-X-03` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT01-005-BE-09 CreateApiKeyDto

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `apps/admin-api/src/dtos/integrations/create-api-key.dto.ts` (StrictValidationPipe, ValidationFailedException). Test file: `apps/admin-api/src/dtos/integrations/create-api-key.dto.spec.ts`. |
| Classes and methods | CreateApiKeyDto: schema |
| What to do | **Call StrictValidationPipe.transform** (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) for control A03; do not rebuild it.<br>`schema`:<br>1. name: required plain text of 1 to 80 characters; refuse markup.<br>2. allowedActions: a list of at least one operation id; each on AllowedActionList (checked again by the service).<br>3. ratePerMinute: whole number of 1 or more, at most the tenant limit (the service compares); when missing the default of 60 is used (suggested default).<br>4. Unknown fields are refused by StrictValidationPipe; no tenant id is accepted. |
| Depends on | AllowedActionList (ST-INT01-005-BE-05); StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Cases TC-INT01-005-S02. Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/apps/admin-api/src/dtos/integrations/create-api-key.dto.ts` |
| OWASP | A03 · AC-SEC-INT01-X-08 · Wrong type, length, format or hostile text in a name, address, event or field is refused |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT01-005-S02). The security test TC-INT01-005-S02 of AC-SEC-INT01-X-08 passes, and `@owasp A03 AC-SEC-INT01-X-08` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT01-005-BE-10 ApiKeyListQueryDto

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `apps/admin-api/src/dtos/integrations/api-key-list-query.dto.ts` (StrictValidationPipe, SortFilterWhitelist). Test file: `apps/admin-api/src/dtos/integrations/api-key-list-query.dto.spec.ts`. |
| Classes and methods | ApiKeyListQueryDto: schema |
| What to do | `schema`:<br>1. sort and filter names must be on ApiKeyListFields; any other name is refused 422.<br>2. page: whole number 1 or more; pageSize: whole number 1 to 100 (the maximum of the story); larger is refused. |
| Depends on | ApiKeyListFields (ST-INT01-005-BE-06) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-INT01-005. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/apps/admin-api/src/dtos/integrations/api-key-list-query.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT01-005-BE-11 ApiKeyTransformer

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `apps/admin-api/src/transformer/api-key.transformer.ts` (ResponseMapper). Test file: `apps/admin-api/src/transformer/api-key.transformer.spec.ts`. |
| Classes and methods | ApiKeyTransformer: toListItem, toCreated |
| What to do | `toListItem`:<br>1. Return id, name, allowedActions, ratePerMinute, status, createdAt, lastUsedAt and keyEnd (the short end part).<br>2. Never return the hash, the full key or tenant_id.<br>`toCreated`:<br>1. Return the same fields as the list item plus the full key, once, in the field key.<br>2. The controller adds the headers Cache-Control: no-store and Pragma: no-cache; no later answer can contain the key. |
| Depends on | none (can start at once) |
| Test first | Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. No case id of its own: it carries US-INT01-005. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/apps/admin-api/src/transformer/api-key.transformer.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-INT01-005-BE-01 | - | - | `migrations/YYYYMMDDHHmm_create_api_key.ts` | section 6, slice 5 |
| ST-INT01-005-BE-02 | - | - | `libs/integrations/src/models/api-key.model.ts` | section 6, slice 5 |
| ST-INT01-005-BE-03 | - | - | `libs/integrations/src/repositories/api-key/contract.ts` | section 6, slice 5 |
| ST-INT01-005-BE-04 | - | - | `libs/integrations/src/constants/integration-key-permissions.constant.ts` | section 6, slice 5 |
| ST-INT01-005-BE-05 | - | - | `libs/integrations/src/constants/allowed-action-list.constant.ts` | section 6, slice 5 |
| ST-INT01-005-BE-06 | AC-US-INT01-005-07 | TC-INT01-005-S03 | `libs/integrations/src/constants/api-key-list-fields.constant.ts` | section 6, slice 5 |
| ST-INT01-005-BE-07 | AC-US-INT01-005-01, AC-US-INT01-005-02, AC-US-INT01-005-03, AC-US-INT01-005-04, AC-US-INT01-005-08, AC-US-INT01-005-09 | TC-INT01-005-J01, TC-INT01-005-J02, TC-INT01-005-J03, TC-INT01-005-J04, TC-INT01-005-S04, TC-INT01-005-S05 | `libs/integrations/src/services/api-key.service.ts` | section 6, slice 5 |
| ST-INT01-005-BE-08 | AC-US-INT01-005-01, AC-US-INT01-005-02, AC-US-INT01-005-03, AC-US-INT01-005-04, AC-US-INT01-005-05 | TC-INT01-005-P01, TC-INT01-005-P02, TC-INT01-005-P03, TC-INT01-005-P04, TC-INT01-005-S01, TC-INT01-005-C01, TC-INT01-005-C02 | `apps/admin-api/src/controllers/integrations/api-key.controller.ts` | section 6, slice 5 |
| ST-INT01-005-BE-09 | AC-US-INT01-005-06 | TC-INT01-005-S02 | `apps/admin-api/src/dtos/integrations/create-api-key.dto.ts` | section 6, slice 5 |
| ST-INT01-005-BE-10 | - | - | `apps/admin-api/src/dtos/integrations/api-key-list-query.dto.ts` | section 6, slice 5 |
| ST-INT01-005-BE-11 | - | - | `apps/admin-api/src/transformer/api-key.transformer.ts` | section 6, slice 5 |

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
| TBD-INT01-C01/TBD-INT01-C02 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md, the story and the pseudo-code. |
