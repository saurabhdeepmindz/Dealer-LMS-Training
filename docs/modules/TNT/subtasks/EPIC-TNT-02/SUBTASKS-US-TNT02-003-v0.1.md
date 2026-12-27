# Sub-tasks · US-TNT02-003 Platform administrator sets limits, switches and voice length for a tenant (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-TNT02-003** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-TNT02-003 Platform administrator sets limits, switches and voice length for a tenant (phase 1) |
| Epic | EPIC-TNT-02 (Models, limits and metering) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-TNT-02-models-limits-metering-v0.1.md, slice 3; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 9 |
| Acceptance criteria | 12 (5 security) |
| Contracts | API-PLT-11 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-TNT02-003-01 | AC-TNT02-46-03 | Given the Platform Administrator calls API-PLT-11 for one tenant with a monthly limit for assistant questions, language-model calls and speech minutes, then each limit is saved as a whole number from 0 up and applies from the saved moment. | TC-TNT02-003-J01 | TC-TNT02-003-P01 | ST-TNT02-003-BE-01, ST-TNT02-003-BE-03 |
| AC-US-TNT02-003-02 | AC-TNT02-46-04 | Given API-PLT-11 with switches for the language-model fallback, WhatsApp sharing and public API access, then each switch is saved on or off for that tenant only; a capability that is off is refused to that tenant at once. | TC-TNT02-003-J02 | TC-TNT02-003-P02 | ST-TNT02-003-BE-01, ST-TNT02-003-BE-03 |
| AC-US-TNT02-003-03 | AC-TNT02-46-05 | Given API-PLT-11 with a voice conversation length from 30 to 1800 seconds, then it is saved for that tenant and used from its next session; a value outside the range is refused with 'From 30 to 1800'. | TC-TNT02-003-J03 | TC-TNT02-003-P03 | ST-TNT02-003-BE-01, ST-TNT02-003-BE-03 |
| AC-US-TNT02-003-04 | AC-TNT02-46-06 | Given API-PLT-11 with a negative number, text or a decimal in a limit, then it is refused with a field error and no limit of that tenant changes. | TC-TNT02-003-J04 | TC-TNT02-003-P04 | ST-TNT02-003-BE-01, ST-TNT02-003-BE-03 |
| AC-US-TNT02-003-05 | AC-TNT02-46-10 | Given the language-model fallback has its own monthly limit per tenant, when API-PLT-11 is saved, then that limit is stored separately from the assistant-question limit. | TC-TNT02-003-J05 | TC-TNT02-003-P05 | ST-TNT02-003-BE-01, ST-TNT02-003-BE-03 |
| {blue}AC-US-TNT02-003-06{/blue} | AC-TNT02-46-11 | {blue}Given a tenant with no limit set for a capability, when it is saved empty, then the capability is stored as 'no limit set', its use is counted, and it is never refused or warned.{/blue} | TC-TNT02-003-J06 | TC-TNT02-003-P06 | ST-TNT02-003-BE-01, ST-TNT02-003-BE-03 |
| AC-US-TNT02-003-07 | AC-TNT02-X-01 | Given the limits are stored per tenant, when API-PLT-11 runs, then the tenant is taken from the tenant id in the path for the Platform Administrator and never from the request body. | TC-TNT02-003-J07 | TC-TNT02-003-P07 | ST-TNT02-003-BE-01, ST-TNT02-003-BE-03 |
| AC-US-TNT02-003-08 | AC-SEC-TNT02-46-01 | Given a caller who is not a Platform Administrator, when they call API-PLT-11, then the call is refused with the standard error and a security-log entry. | TC-TNT02-003-S01 (security) | - | ST-TNT02-003-BE-01 |
| AC-US-TNT02-003-09 | AC-SEC-TNT02-46-02 | Given a Tenant Administrator, when they call API-PLT-11, then they get the refusal; the tenant can only ask for a change (US-TNT02-008). | TC-TNT02-003-S02 (security) | - | ST-TNT02-003-BE-01 |
| AC-US-TNT02-003-10 | AC-SEC-TNT02-46-03 | Given a limit, switch or length is saved for a tenant, when it is saved, then the audit log shows who, which tenant, which fields, old and new values, and when. | TC-TNT02-003-S03 (security) | - | ST-TNT02-003-BE-03 |
| AC-US-TNT02-003-11 | AC-SEC-TNT02-46-04 | Given a limit value that is out of range, not a whole number or a text, when it is sent, then it is refused with a field error. | TC-TNT02-003-S04 (security) | - | ST-TNT02-003-BE-01, ST-TNT02-003-BE-02, ST-TNT02-003-BE-04 |
| AC-US-TNT02-003-12 | AC-SEC-TNT02-46-05 | Given two saves for the same tenant at the same moment, when the second arrives with an old version, then it is refused as a conflict and nothing is overwritten. | TC-TNT02-003-S05 (security) | - | ST-TNT02-003-BE-03, ST-TNT02-003-BE-05, ST-TNT02-003-BE-06 |

| Contract | Contract check | Card |
|---|---|---|
| API-PLT-11 | TC-TNT02-003-C11 | ST-TNT02-003-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AuditWriter | ST-PLT01-012-BE-01 | ST-TNT02-003-BE-03 |
| BaseModel | ST-PLT01-001-BE-10 | ST-TNT02-003-BE-06 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-TNT02-003-BE-02 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-TNT02-003-BE-09 |
| ValidationFailedException | ST-PLT01-002-BE-07 | ST-TNT02-003-BE-04 |

## 4. Work order (test first)

Start with card ST-TNT02-003-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-TNT02-003-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-TNT02-003-BE-08 | supporting unit test | LimitsConfig: values |
| 2 | ST-TNT02-003-BE-09 | supporting unit test | CreateTenantLimitMigration: up, down |
| 3 | ST-TNT02-003-BE-07 | supporting unit test | TenantLimit: (model) |
| 4 | ST-TNT02-003-BE-04 | TC-TNT02-003-S04 | LimitValuePolicy: assertValid |
| 5 | ST-TNT02-003-BE-06 | TC-TNT02-003-S05 | TenantLimitRepository: find, listForTenants, saveIfVersion |
| 6 | ST-TNT02-003-BE-03 | TC-TNT02-003-J01, TC-TNT02-003-J02, TC-TNT02-003-J03, TC-TNT02-003-J04, TC-TNT02-003-J05, TC-TNT02-003-J06, TC-TNT02-003-J07, TC-TNT02-003-S03, TC-TNT02-003-S05 | TenantLimitService: set, read |
| 7 | ST-TNT02-003-BE-05 | TC-TNT02-003-S05 | LimitSnapshotCache: get, invalidate |
| 8 | ST-TNT02-003-BE-02 | TC-TNT02-003-S04 | TenantLimitsDto: (request and result classes) |
| 9 | ST-TNT02-003-BE-01 | TC-TNT02-003-P01, TC-TNT02-003-P02, TC-TNT02-003-P03, TC-TNT02-003-P04, TC-TNT02-003-P05, TC-TNT02-003-P06, TC-TNT02-003-P07, TC-TNT02-003-S01, TC-TNT02-003-S02, TC-TNT02-003-S04, TC-TNT02-003-C11 | TenantLimitController: set |

## 5. The sub-tasks

### ST-TNT02-003-BE-01 TenantLimitController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/admin-api/src/controllers/tenants/tenant-limit.controller.ts` (new). Test file: `backend/apps/admin-api/src/controllers/tenants/tenant-limit.controller.spec.ts`. |
| Classes and methods | TenantLimitController: set |
| What to do | **Call RouteGuard, RequirePermission** (LLD-EPIC-PLT-01) for control A01; do not rebuild it.<br>`set`:<br>1. Route: PUT /api/admin/v1/platform/tenants/{tenantId}/limits (contract API-PLT-11).<br>2. Refusals the contract names: 404 NOT_FOUND; 409 CONFLICT; 422 VALIDATION_FAILED; 400 BAD_REQUEST; 401 UNAUTHORIZED; 403 FORBIDDEN; 429 RATE_LIMITED.<br>3. Call the service of the story; do no work here.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | TenantLimitsDto (ST-TNT02-003-BE-02) |
| Test first | Cases TC-TNT02-003-C11, TC-TNT02-003-P01, TC-TNT02-003-P02, TC-TNT02-003-P03, TC-TNT02-003-P04, TC-TNT02-003-P05, TC-TNT02-003-P06, TC-TNT02-003-P07, TC-TNT02-003-S01, TC-TNT02-003-S02, TC-TNT02-003-S04. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/apps/admin-api/src/controllers/tenants/tenant-limit.controller.ts` |
| OWASP | A01 · AC-SEC-TNT02-46-01; AC-SEC-TNT02-46-02 · Only a Platform Administrator may read all tenants' usage or set limits; Also proved here, built in another card: AC-SEC-TNT02-46-02 A Tenant Administrator calling the all-tenants usage gets the refusal; own figures only from API-RES-06 (built in ST-TNT02-006-BE-01, Reuse RouteGuard, RbacMatrix (LLD-EPIC-PLT-01)) |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT02-003-C11, TC-TNT02-003-P01, TC-TNT02-003-P02, TC-TNT02-003-P03, TC-TNT02-003-P04, TC-TNT02-003-P05, TC-TNT02-003-P06, TC-TNT02-003-P07, TC-TNT02-003-S01, TC-TNT02-003-S02, TC-TNT02-003-S04). The security test TC-TNT02-003-S01 of AC-SEC-TNT02-46-01 passes, and `@owasp A01 AC-SEC-TNT02-46-01` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-003-BE-02 TenantLimitsDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/dtos/tenants/tenant-limits.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/tenants/tenant-limits.dto.spec.ts`. |
| Classes and methods | TenantLimitsDto: (request and result classes) |
| What to do | 1. LLD says: (request and result classes)<br>2. The fields of API-PLT-11 (name, type, required, rule):<br>3. field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for each action; a repeat returns the first result with no second effect<br>4. field tenantId (path) : string : required yes : An existing tenant<br>5. field limits : {assistantQuestions, languageModelCalls, speechMinutes}: whole number from 0, or null : required no : null clears the limit ('No limit set'); 0 means the capability is not allowed (open point P-6)<br>6. field switches : {languageModelFallback, whatsappSharing, publicApiAccess}: boolean : required no : Per tenant only<br>7. field voiceLengthSeconds : integer 30 to 1800 : required no : 'From 30 to 1800'<br>8. field version : integer : required yes : Stale value refused as a conflict<br>9. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Cases TC-TNT02-003-S04. Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/apps/admin-api/src/dtos/tenants/tenant-limits.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT02-003-S04). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-003-BE-03 TenantLimitService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/tenants/src/services/tenant-limit.service.ts` (new). Test file: `backend/libs/tenants/src/services/tenant-limit.service.spec.ts`. |
| Classes and methods | TenantLimitService: set, read |
| What to do | **Call AuditWriter** (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01) for control A09; do not rebuild it.<br>`set`:<br>1. Load the tenant (TenantStateReader.exists); read the stored version.<br>2. LimitValuePolicy.assertValid: each present field a whole number in range, null clears a limit, the voice length 30 to 1800 (field error list).<br>3. In one transaction: TenantLimitRepository.saveIfVersion (a stale version is refused as a conflict and nothing is overwritten), AuditWriter.record with fields, old and new values.<br>4. LimitSnapshotCache.invalidate(tenant) so that the checker uses the new values at once.<br>`read`: Read the tenant limit row (TenantLimitRepository); no row means no limit, switches at their defaults (suggested off, to confirm); return the version. |
| Depends on | TenantStateReader.exists (owner epic or framework; use the stand-in port until it exists); LimitValuePolicy.assertValid (ST-TNT02-003-BE-04); TenantLimitRepository.saveIfVersion (ST-TNT02-003-BE-06); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); LimitSnapshotCache.invalidate (ST-TNT02-003-BE-05) |
| Test first | Cases TC-TNT02-003-J01, TC-TNT02-003-J02, TC-TNT02-003-J03, TC-TNT02-003-J04, TC-TNT02-003-J05, TC-TNT02-003-J06, TC-TNT02-003-J07, TC-TNT02-003-S03, TC-TNT02-003-S05. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/services/tenant-limit.service.ts` |
| OWASP | A09 · AC-SEC-TNT02-46-03 · Saving limits, switches or length is audited with fields, old and new values |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT02-003-J01, TC-TNT02-003-J02, TC-TNT02-003-J03, TC-TNT02-003-J04, TC-TNT02-003-J05, TC-TNT02-003-J06, TC-TNT02-003-J07, TC-TNT02-003-S03, TC-TNT02-003-S05). The security test TC-TNT02-003-S03 of AC-SEC-TNT02-46-03 passes, and `@owasp A09 AC-SEC-TNT02-46-03` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-003-BE-04 LimitValuePolicy

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/tenants/src/policies/limit-value.policy.ts` (new). Test file: `backend/libs/tenants/src/policies/limit-value.policy.spec.ts`. |
| Classes and methods | LimitValuePolicy: assertValid |
| What to do | **Call StrictValidationPipe, ValidationFailedException** (LLD-EPIC-PLT-01) for control A03; do not rebuild it.<br>`assertValid`:<br>1. Each present field (assistant questions, model calls, speech minutes) is a whole number from 0 up; null clears a limit.<br>2. The voice length is a whole number of seconds from 30 to 1800; switches are true or false; collect every wrong field into one ValidationFailedException (field error list). |
| Depends on | ValidationFailedException (LLD-EPIC-PLT-01, ST-PLT01-002-BE-07) |
| Test first | Cases TC-TNT02-003-S04. Unit test: each rule at its limit, one below and one above. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/policies/limit-value.policy.ts` |
| OWASP | A03 · AC-SEC-TNT02-46-04 · A limit that is out of range, not a whole number or a text is refused with a field error |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT02-003-S04). The security test TC-TNT02-003-S04 of AC-SEC-TNT02-46-04 passes, and `@owasp A03 AC-SEC-TNT02-46-04` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-003-BE-05 LimitSnapshotCache

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/tenants/src/services/limit-snapshot-cache.service.ts` (new). Test file: `backend/libs/tenants/src/services/limit-snapshot-cache.service.spec.ts`. |
| Classes and methods | LimitSnapshotCache: get, invalidate |
| What to do | `get`: Read the snapshot from the cache; when missing read TenantLimitService.read and store it with a short life (suggested 60 seconds, to confirm); return null limits as 'no limit'.<br>`invalidate`: Delete the cache entry of the tenant; called by TenantLimitService.set after the commit so the next check sees the new values. |
| Depends on | TenantLimitService.read (ST-TNT02-003-BE-03) |
| Test first | Cases TC-TNT02-003-S05. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/services/limit-snapshot-cache.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT02-003-S05). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-003-BE-06 TenantLimitRepository

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/tenants/src/repositories/tenant-limit/contract.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/tenants/src/repositories/tenant-limit/contract.spec.ts`. |
| Classes and methods | TenantLimitRepository: find, listForTenants, saveIfVersion |
| What to do | **New control A04, built here:** Two saves at the same moment: the one with an old version is refused as a conflict.<br>`find`:<br>1. Read table tenant_limit by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: tenant_id, assistant_questions, model_calls, speech_minutes (each may be empty), model_fallback_on, whatsapp_on, voice_length_seconds, version<br>`listForTenants`:<br>1. Query table tenant_limit through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: tenant_id, assistant_questions, model_calls, speech_minutes (each may be empty), model_fallback_on, whatsapp_on, voice_length_seconds, version<br>`saveIfVersion`:<br>1. Query table tenant_limit through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: tenant_id, assistant_questions, model_calls, speech_minutes (each may be empty), model_fallback_on, whatsapp_on, voice_length_seconds, version |
| Depends on | BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); TenantLimit (ST-TNT02-003-BE-07) |
| Test first | Cases TC-TNT02-003-S05. Integration test on the test database: each method with two tenants; the other tenant's rows never appear. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/repositories/tenant-limit/contract.ts` |
| OWASP | A04 · AC-SEC-TNT02-46-05 · Two saves at the same moment: the one with an old version is refused as a conflict |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT02-003-S05). The security test TC-TNT02-003-S05 of AC-SEC-TNT02-46-05 passes, and `@owasp A04 AC-SEC-TNT02-46-05` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-003-BE-07 TenantLimit

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/tenants/src/models/tenant-limit.model.ts` (new). Test file: `backend/libs/tenants/src/models/tenant-limit.model.spec.ts`. |
| Classes and methods | TenantLimit: (model) |
| What to do | 1. LLD says: (model)<br>2. Table tenant_limit: tenant_id, assistant_questions, model_calls, speech_minutes (each may be empty), model_fallback_on, whatsapp_on, voice_length_seconds, version<br>3. Rule: Empty means no limit; version for conflicts |
| Depends on | none (can start at once) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-TNT02-003. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/models/tenant-limit.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-003-BE-08 LimitsConfig

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/config/limits.ts` (new). Test file: `backend/config/limits.spec.ts`. |
| Classes and methods | LimitsConfig: values |
| What to do | Per the LLD slice 3: values |
| Depends on | none (can start at once) |
| Test first | Unit test: values are read from settings, the defaults hold, a missing or bad value stops the start-up. No case id of its own: it carries US-TNT02-003. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/config/limits.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-003-BE-09 CreateTenantLimitMigration

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/migrations/YYYYMMDDHHmm_create_tenant_limit.ts` (new). |
| Classes and methods | CreateTenantLimitMigration: up, down |
| What to do | `up`:<br>1. Create table tenant_limit with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>2. Columns of tenant_limit: tenant_id, assistant_questions, model_calls, speech_minutes (each may be empty), model_fallback_on, whatsapp_on, voice_length_seconds, version<br>`down`: Drop tenant_limit in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-TNT02-003. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_tenant_limit.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-TNT02-003-BE-01 | AC-US-TNT02-003-01, AC-US-TNT02-003-02, AC-US-TNT02-003-03, AC-US-TNT02-003-04, AC-US-TNT02-003-05, {blue}AC-US-TNT02-003-06, AC-US-TNT02-003-07, AC-US-TNT02-003-08, AC-US-TNT02-003-09, AC-US-TNT02-003-11 | TC-TNT02-003-P01, TC-TNT02-003-P02, TC-TNT02-003-P03, TC-TNT02-003-P04, TC-TNT02-003-P05, TC-TNT02-003-P06, TC-TNT02-003-P07, TC-TNT02-003-S01, TC-TNT02-003-S02, TC-TNT02-003-S04, TC-TNT02-003-C11 | `backend/apps/admin-api/src/controllers/tenants/tenant-limit.controller.ts` | section 6, slice 3 |
| ST-TNT02-003-BE-02 | AC-US-TNT02-003-11 | TC-TNT02-003-S04 | `backend/apps/admin-api/src/dtos/tenants/tenant-limits.dto.ts` | section 6, slice 3 |
| ST-TNT02-003-BE-03 | AC-US-TNT02-003-01, AC-US-TNT02-003-02, AC-US-TNT02-003-03, AC-US-TNT02-003-04, AC-US-TNT02-003-05, {blue}AC-US-TNT02-003-06, AC-US-TNT02-003-07, AC-US-TNT02-003-10, AC-US-TNT02-003-12 | TC-TNT02-003-J01, TC-TNT02-003-J02, TC-TNT02-003-J03, TC-TNT02-003-J04, TC-TNT02-003-J05, TC-TNT02-003-J06, TC-TNT02-003-J07, TC-TNT02-003-S03, TC-TNT02-003-S05 | `backend/libs/tenants/src/services/tenant-limit.service.ts` | section 6, slice 3 |
| ST-TNT02-003-BE-04 | AC-US-TNT02-003-11 | TC-TNT02-003-S04 | `backend/libs/tenants/src/policies/limit-value.policy.ts` | section 6, slice 3 |
| ST-TNT02-003-BE-05 | AC-US-TNT02-003-12 | TC-TNT02-003-S05 | `backend/libs/tenants/src/services/limit-snapshot-cache.service.ts` | section 6, slice 3 |
| ST-TNT02-003-BE-06 | AC-US-TNT02-003-12 | TC-TNT02-003-S05 | `backend/libs/tenants/src/repositories/tenant-limit/contract.ts` | section 6, slice 3 |
| ST-TNT02-003-BE-07 | - | - | `backend/libs/tenants/src/models/tenant-limit.model.ts` | section 6, slice 3 |
| ST-TNT02-003-BE-08 | - | - | `backend/config/limits.ts` | section 6, slice 3 |
| ST-TNT02-003-BE-09 | - | - | `backend/migrations/YYYYMMDDHHmm_create_tenant_limit.ts` | section 6, slice 3 |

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
| P-8 | Warning percent is 80 and the default limits for a new tenant | {blue}Suggested in LimitsConfig; values from the platform owner{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-TNT-02-models-limits-metering-v0.1.md, the story and the pseudo-code. |
