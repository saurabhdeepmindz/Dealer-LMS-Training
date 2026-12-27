# Sub-tasks · US-INT01-006 Tenant Administrator revokes a key and changes its allowed actions (Later phase)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-INT01-006** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-INT01-006 Tenant Administrator revokes a key and changes its allowed actions (Later phase) |
| Epic | EPIC-INT-01 (Public API, API keys and webhooks) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md, slice 6; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 6 |
| Acceptance criteria | 4 (3 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-INT01-C03, TBD-INT01-C04 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-INT01-006-01 | AC-INT01-X-22 | Given a key, when the Tenant Administrator revokes it, then the next call with that key is refused with the standard error, the list shows it as revoked with the time, and an audit entry is written; a second revoke has no further effect. | TC-INT01-006-J01 | TC-INT01-006-P01 | ST-INT01-006-BE-02, ST-INT01-006-BE-03 |
| AC-US-INT01-006-02 | AC-SEC-INT01-X-04 | Given a key, when its actions are changed or it is revoked, then the new rights apply from the next call and the change is in the audit log with who and when. | TC-INT01-006-S01 (security) | - | ST-INT01-006-BE-02 |
| AC-US-INT01-006-03 | AC-SEC-INT01-X-12 | Given a key that is revoked or a version that is retired, when it is used, then it is refused and its status does not change back by a later request. | TC-INT01-006-S02 (security) | - | ST-INT01-006-BE-01 |
| AC-US-INT01-006-04 | AC-SEC-INT01-X-21 | Given key creation, key revoke, a change of allowed actions, and a webhook registration or removal, when they happen, then an entry with who, what, when and from where is written and cannot be changed afterwards. | TC-INT01-006-S03 (security) | - | ST-INT01-006-BE-03 |

| Contract | Contract check | Card |
|---|---|---|
| TBD-INT01-C03 | TC-INT01-006-C03 | ST-INT01-006-BE-03 |
| TBD-INT01-C04 | TC-INT01-006-C04 | ST-INT01-006-BE-03 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| PermissionChangeRecorder | ST-PLT01-001-BE-07 | ST-INT01-006-BE-02 |
| StatusTransitionPolicy | ST-PLT01-005-BE-01 | ST-INT01-006-BE-02 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| ApiKeyRepository | ST-INT01-005-BE-03 | ST-INT01-006-BE-02 |
| AllowedActionList | ST-INT01-005-BE-05 | ST-INT01-006-BE-04 |
| ApiKeyTransformer | ST-INT01-005-BE-11 | ST-INT01-006-BE-03 |
| ApiKeyAuthService | ST-INT01-008-BE-02 | ST-INT01-006-BE-02 |

## 4. Work order (test first)

Start with card ST-INT01-006-BE-03: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-INT01-006-BE-03 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-INT01-006-BE-05 | supporting unit test | TenantLimitPort: maxKeyRate |
| 2 | ST-INT01-006-BE-06 | supporting unit test | FixedTenantLimit: maxKeyRate |
| 3 | ST-INT01-006-BE-01 | TC-INT01-006-S02 | KeyStatusPolicy: assertUsable, assertChangeAllowed |
| 4 | ST-INT01-006-BE-02 | TC-INT01-006-J01, TC-INT01-006-S01 | ApiKeyLifecycleService: revoke, changeRights |
| 5 | ST-INT01-006-BE-04 | supporting unit test | ChangeApiKeyDto: schema |
| 6 | ST-INT01-006-BE-03 | TC-INT01-006-P01, TC-INT01-006-S03, TC-INT01-006-C03, TC-INT01-006-C04 | ApiKeyLifecycleController: revoke, change |

## 5. The sub-tasks

### ST-INT01-006-BE-01 KeyStatusPolicy

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/integrations/src/policies/key-status.policy.ts` (StatusTransitionPolicy, TransitionTable, IllegalTransitionException). Test file: `libs/integrations/src/policies/key-status.policy.spec.ts`. |
| Classes and methods | KeyStatusPolicy: assertUsable, assertChangeAllowed |
| What to do | **Call StatusTransitionPolicy.assertAllowed** (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01) for control A04; do not rebuild it.<br>`assertUsable`:<br>1. Allow a call only when status is active and, where an expiry is set, the expiry is in the future.<br>2. Anything else is refused with the one neutral answer used for an unknown key.<br>`assertChangeAllowed`: Allow a change of actions or rate only for an active key; for a revoked key throw KeyRevokedException (409, nothing changes). |
| Depends on | none (can start at once) |
| Test first | Cases TC-INT01-006-S02. Unit test: each rule at its limit, one below and one above. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/integrations/src/policies/key-status.policy.ts` |
| OWASP | A04 · AC-SEC-INT01-X-12 · A revoked key or a retired version is refused and its status never goes back |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT01-006-S02). The security test TC-INT01-006-S02 of AC-SEC-INT01-X-12 passes, and `@owasp A04 AC-SEC-INT01-X-12` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT01-006-BE-02 ApiKeyLifecycleService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `libs/integrations/src/services/api-key-lifecycle.service.ts` (TransactionHelper, PermissionChangeRecorder, AuditWriter). Test file: `libs/integrations/src/services/api-key-lifecycle.service.spec.ts`. |
| Classes and methods | ApiKeyLifecycleService: revoke, changeRights |
| What to do | **Call PermissionChangeRecorder.record** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-07) for control A01; do not rebuild it.<br>`revoke`:<br>1. Read the key of the tenant; 404 when missing.<br>2. KeyStatusPolicy.assertChangeAllowed: active to revoked is allowed; revoked to revoked returns success with no change; revoked never returns to active.<br>3. Set status and time once.<br>4. IntegrationAuditRecorder.record.<br>5. The next key check reads the new state at once (ApiKeyAuthService reads the row on every call, no cache of the old state).<br>`changeRights`:<br>1. KeyStatusPolicy.assertUsable: a revoked key cannot be changed.<br>2. Compare the rate with TenantLimitPort.maxKeyRate; refuse above it naming the maximum.<br>3. Replace the actions and the rate, and write the change with PermissionChangeRecorder.record (who, when, old and new); new rights apply from the next call. |
| Depends on | ApiKeyRepository.findById (ST-INT01-005-BE-03); KeyStatusPolicy.assertChangeAllowed (ST-INT01-006-BE-01); StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01); TenantLimitPort.maxKeyRate (ST-INT01-006-BE-05); PermissionChangeRecorder.record (LLD-EPIC-PLT-01, ST-PLT01-001-BE-07); ApiKeyAuthService (ST-INT01-008-BE-02) |
| Test first | Cases TC-INT01-006-J01, TC-INT01-006-S01. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/integrations/src/services/api-key-lifecycle.service.ts` |
| OWASP | A01 · AC-SEC-INT01-X-04 · Changed or revoked key rights apply from the next call; change in the audit log with who and when |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT01-006-J01, TC-INT01-006-S01). The security test TC-INT01-006-S01 of AC-SEC-INT01-X-04 passes, and `@owasp A01 AC-SEC-INT01-X-04` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT01-006-BE-03 ApiKeyLifecycleController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `apps/admin-api/src/controllers/integrations/api-key-lifecycle.controller.ts` (RouteGuard, RequirePermission, IdempotencyInterceptor). Test file: `apps/admin-api/src/controllers/integrations/api-key-lifecycle.controller.spec.ts`. |
| Classes and methods | ApiKeyLifecycleController: revoke, change |
| What to do | `revoke`:<br>1. Route needs integrations.keys.manage; take the key id from the path (UUID) and the Idempotency-Key from the header.<br>2. Call ApiKeyLifecycleService.revoke; an id of another tenant answers 404 as for a missing key; a repeat answers success with no change.<br>`change`:<br>1. Same permission and key id; validate the body with ChangeApiKeyDto.<br>2. Call ApiKeyLifecycleService.changeRights; a revoked key answers 409; return the key through ApiKeyTransformer.toListItem.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | ApiKeyLifecycleService.revoke (ST-INT01-006-BE-02); ChangeApiKeyDto (ST-INT01-006-BE-04); ApiKeyTransformer.toListItem (ST-INT01-005-BE-11) |
| Test first | Cases TC-INT01-006-C03, TC-INT01-006-C04, TC-INT01-006-P01, TC-INT01-006-S03. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/apps/admin-api/src/controllers/integrations/api-key-lifecycle.controller.ts` |
| OWASP | A09 · AC-SEC-INT01-X-21 · Key create, revoke, change and webhook register or remove write an entry that cannot be changed afterwards |
| Identifiers in the path | Not applicable: the route has no identifier in its path (its values travel in the query or the body and are checked by the DTO). The route stays on the route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT01-006-C03, TC-INT01-006-C04, TC-INT01-006-P01, TC-INT01-006-S03). The security test TC-INT01-006-S03 of AC-SEC-INT01-X-21 passes, and `@owasp A09 AC-SEC-INT01-X-21` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT01-006-BE-04 ChangeApiKeyDto

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `apps/admin-api/src/dtos/integrations/change-api-key.dto.ts` (StrictValidationPipe). Test file: `apps/admin-api/src/dtos/integrations/change-api-key.dto.spec.ts`. |
| Classes and methods | ChangeApiKeyDto: schema |
| What to do | `schema`:<br>1. allowedActions: list of at least one entry, each on AllowedActionList; ratePerMinute: whole number of 1 or more.<br>2. At least one of the two must be present; a rate above the tenant limit is refused by the service naming the maximum.<br>3. No status field: a key cannot be made active again. |
| Depends on | AllowedActionList (ST-INT01-005-BE-05) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-INT01-006. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/apps/admin-api/src/dtos/integrations/change-api-key.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT01-006-BE-05 TenantLimitPort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/integrations/src/ports/tenant-limit.port.ts` (-). Test file: `libs/integrations/src/ports/tenant-limit.port.spec.ts`. |
| Classes and methods | TenantLimitPort: maxKeyRate |
| What to do | 1. Input: tenantId. Answer: the highest calls-per-minute any one key of the tenant may have (a whole number).<br>2. The platform administrator sets it in the tenant limits (EPIC-TNT-02); the real class comes from there. |
| Depends on | none (can start at once) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-INT01-006. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/integrations/src/ports/tenant-limit.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT01-006-BE-06 FixedTenantLimit

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/integrations/src/ports/tenant-limit.fakes.ts` (-). Test file: `libs/integrations/src/ports/tenant-limit.fakes.spec.ts`. |
| Classes and methods | FixedTenantLimit: maxKeyRate |
| What to do | `maxKeyRate`: Return the number given at construction, or 600 per minute (suggested) when none is given, for every tenant. |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-INT01-006. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/integrations/src/ports/tenant-limit.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-INT01-006-BE-01 | AC-US-INT01-006-03 | TC-INT01-006-S02 | `libs/integrations/src/policies/key-status.policy.ts` | section 6, slice 6 |
| ST-INT01-006-BE-02 | AC-US-INT01-006-01, AC-US-INT01-006-02 | TC-INT01-006-J01, TC-INT01-006-S01 | `libs/integrations/src/services/api-key-lifecycle.service.ts` | section 6, slice 6 |
| ST-INT01-006-BE-03 | AC-US-INT01-006-01, AC-US-INT01-006-04 | TC-INT01-006-P01, TC-INT01-006-S03, TC-INT01-006-C03, TC-INT01-006-C04 | `apps/admin-api/src/controllers/integrations/api-key-lifecycle.controller.ts` | section 6, slice 6 |
| ST-INT01-006-BE-04 | - | - | `apps/admin-api/src/dtos/integrations/change-api-key.dto.ts` | section 6, slice 6 |
| ST-INT01-006-BE-05 | - | - | `libs/integrations/src/ports/tenant-limit.port.ts` | section 6, slice 6 |
| ST-INT01-006-BE-06 | - | - | `libs/integrations/src/ports/tenant-limit.fakes.ts` | section 6, slice 6 |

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
| TBD-INT01-C03/TBD-INT01-C04 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md, the story and the pseudo-code. |
