# Sub-tasks · US-TNT02-002 Platform administrator maps a tenant to the default set or its own set (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-TNT02-002** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-TNT02-002 Platform administrator maps a tenant to the default set or its own set (phase 1) |
| Epic | EPIC-TNT-02 (Models, limits and metering) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-TNT-02-models-limits-metering-v0.1.md, slice 2; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 13 |
| Acceptance criteria | 13 (5 security) |
| Contracts | API-PLT-09 |
| Items decided later (TBD) | TBD-TNT02-04 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-TNT02-002-01 | AC-TNT02-45-04 | Given the platform default set is saved, when a tenant that uses the default starts its next session, then that session uses the new set; a session already running keeps the set it started with. | TC-TNT02-002-J01 | TC-TNT02-002-P01 | ST-TNT02-002-BE-01, ST-TNT02-002-BE-03 |
| AC-US-TNT02-002-02 | AC-TNT02-45-05 | Given a tenant, when the Platform Administrator calls API-PLT-09 with mode 'platform default', then the tenant uses the default set and any own set is not used. | TC-TNT02-002-J02 | TC-TNT02-002-P02 | ST-TNT02-002-BE-01, ST-TNT02-002-BE-03 |
| AC-US-TNT02-002-03 | AC-TNT02-45-06 | Given a tenant, when the Platform Administrator calls API-PLT-09 with mode 'own set' and an answer engine, speech in, speech out and avatar from the catalogue, then the tenant uses that set from its next session, with no new release. | TC-TNT02-002-J03 | TC-TNT02-002-P03 | ST-TNT02-002-BE-01, ST-TNT02-002-BE-03 |
| AC-US-TNT02-002-04 | AC-TNT02-45-07 | Given the own set, when API-PLT-09 includes a fallback model, then the fallback model is stored per tenant and used for the language-model fallback of that tenant; when it is left out, the default set's fallback model is used. | TC-TNT02-002-J04 | TC-TNT02-002-P04 | ST-TNT02-002-BE-01, ST-TNT02-002-BE-03 |
| AC-US-TNT02-002-05 | AC-TNT02-45-09 | Given an own set that needs a tenant provider key, when API-PLT-09 is called, then the key supplied by the tenant is stored by tenant in the secrets store and the response returns only that a key exists, never the key. | TC-TNT02-002-J05 | TC-TNT02-002-P05 | ST-TNT02-002-BE-01, ST-TNT02-002-BE-03 |
| AC-US-TNT02-002-06 | AC-TNT02-45-10 | Given any set, default or own, when the assistant answers, then the same safety rules apply: answers only from the tenant's approved content, introduced as an AI, subtitles always on; the mapping has no field that can switch these off. | TC-TNT02-002-J06 | TC-TNT02-002-P06 | ST-TNT02-002-BE-01, ST-TNT02-002-BE-03 |
| {blue}AC-US-TNT02-002-07{/blue} | AC-TNT02-45-12 | {blue}Given a tenant, when the Platform Administrator reads its mapping, then the monthly use per engine of that tenant is returned beside the set (the 'Monthly cost view' of the FRD).{/blue} | TC-TNT02-002-J07 | TC-TNT02-002-P07 | ST-TNT02-002-BE-01, ST-TNT02-002-BE-03 |
| AC-US-TNT02-002-08 | AC-SEC-TNT02-45-01 | Given a caller who is not a Platform Administrator, when they call API-PLT-09, then the call is refused with the standard error and a security-log entry is written. | TC-TNT02-002-S01 (security) | - | ST-TNT02-002-BE-01 |
| AC-US-TNT02-002-09 | AC-SEC-TNT02-45-02 | Given a tenant mapping, when it is saved, then the audit log shows who, which tenant, the old set and the new set, and when. | TC-TNT02-002-S02 (security) | - | ST-TNT02-002-BE-03 |
| AC-US-TNT02-002-10 | AC-SEC-TNT02-45-03 | Given a provider key supplied for a tenant, when any response, log line or screen is produced, then the key is never shown in full (at most the last four characters). | TC-TNT02-002-S03 (security) | - | ST-TNT02-002-BE-04, ST-TNT02-002-BE-05, ST-TNT02-002-BE-07, ST-TNT02-002-BE-10 |
| AC-US-TNT02-002-11 | AC-SEC-TNT02-45-04 | Given a request with a wrong type or an unknown catalogue id, when it is sent to API-PLT-09, then it is refused with a field error and nothing is stored. | TC-TNT02-002-S04 (security) | - | ST-TNT02-002-BE-02, ST-TNT02-002-BE-03 |
| AC-US-TNT02-002-12 | AC-SEC-TNT02-45-05 | Given the same mapping save sent twice (double click or retry), when the second arrives, then the result is the same and one audit entry per real change is written. | TC-TNT02-002-S05 (security) | - | ST-TNT02-002-BE-01, ST-TNT02-002-BE-03, ST-TNT02-002-BE-06 |
| AC-US-TNT02-002-13 | AC-TNT02-X-01 | Given the mapping is stored per tenant, when API-PLT-09 runs, then the tenant is taken from the tenant id in the path for the Platform Administrator and never from the request body. | TC-TNT02-002-J08 | TC-TNT02-002-P08 | ST-TNT02-002-BE-01, ST-TNT02-002-BE-03 |

| Contract | Contract check | Card |
|---|---|---|
| API-PLT-09 | TC-TNT02-002-C09 | ST-TNT02-002-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AuditWriter | ST-PLT01-012-BE-01 | ST-TNT02-002-BE-03 |
| BaseModel | ST-PLT01-001-BE-10 | ST-TNT02-002-BE-06, ST-TNT02-002-BE-07 |
| LogMasker | ST-PLT01-011-BE-02 | ST-TNT02-002-BE-05 |
| MaskedLogger | ST-PLT01-011-BE-03 | ST-TNT02-002-BE-04 |
| SensitiveFieldList | ST-PLT01-011-BE-01 | ST-TNT02-002-BE-05 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-TNT02-002-BE-02 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-TNT02-002-BE-12, ST-TNT02-002-BE-13 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| ModelCatalogueService | ST-TNT02-001-BE-04 | ST-TNT02-002-BE-03 |
| ModelSetPolicy | ST-TNT02-001-BE-05 | ST-TNT02-002-BE-03 |
| UsageReportService | ST-TNT02-006-BE-04 | ST-TNT02-002-BE-03 |

## 4. Work order (test first)

Start with card ST-TNT02-002-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-TNT02-002-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-TNT02-002-BE-12 | supporting unit test | CreateTenantModelMappingMigration: up, down |
| 2 | ST-TNT02-002-BE-13 | supporting unit test | CreateTenantProviderKeyRefMigration: up, down |
| 3 | ST-TNT02-002-BE-08 | supporting unit test | TenantModelMapping: (model) |
| 4 | ST-TNT02-002-BE-09 | supporting unit test | TenantProviderKeyRef: (model) |
| 5 | ST-TNT02-002-BE-10 | TC-TNT02-002-S03 | SecretsStorePort: put, has, remove |
| 6 | ST-TNT02-002-BE-11 | supporting unit test | InMemorySecretsStore: put, has, remove |
| 7 | ST-TNT02-002-BE-06 | TC-TNT02-002-S05 | TenantModelMappingRepository: find, saveIfVersion |
| 8 | ST-TNT02-002-BE-07 | TC-TNT02-002-S03 | TenantProviderKeyRefRepository: find, save |
| 9 | ST-TNT02-002-BE-03 | TC-TNT02-002-J01, TC-TNT02-002-J02, TC-TNT02-002-J03, TC-TNT02-002-J04, TC-TNT02-002-J05, TC-TNT02-002-J06, TC-TNT02-002-J07, TC-TNT02-002-S02, TC-TNT02-002-S04, TC-TNT02-002-S05, TC-TNT02-002-J08 | TenantModelMappingService: map, read |
| 10 | ST-TNT02-002-BE-04 | TC-TNT02-002-S03 | TenantProviderKeyStore: put, flags |
| 11 | ST-TNT02-002-BE-05 | TC-TNT02-002-S03 | ProviderKeyMask: show |
| 12 | ST-TNT02-002-BE-02 | TC-TNT02-002-S04 | TenantModelsDto: (request and result classes) |
| 13 | ST-TNT02-002-BE-01 | TC-TNT02-002-P01, TC-TNT02-002-P02, TC-TNT02-002-P03, TC-TNT02-002-P04, TC-TNT02-002-P05, TC-TNT02-002-P06, TC-TNT02-002-P07, TC-TNT02-002-S01, TC-TNT02-002-S05, TC-TNT02-002-P08, TC-TNT02-002-C09 | ModelMappingController: map |

## 5. The sub-tasks

### ST-TNT02-002-BE-01 ModelMappingController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/admin-api/src/controllers/tenants/model-mapping.controller.ts` (new). Test file: `backend/apps/admin-api/src/controllers/tenants/model-mapping.controller.spec.ts`. |
| Classes and methods | ModelMappingController: map |
| What to do | **Call RouteGuard, RequirePermission** (LLD-EPIC-PLT-01) for control A01; do not rebuild it.<br>`map`:<br>1. Route: PUT /api/admin/v1/platform/tenants/{tenantId}/models (contract API-PLT-09).<br>2. Refusals the contract names: 404 NOT_FOUND; 409 CONFLICT; 422 VALIDATION_FAILED; 400 BAD_REQUEST; 401 UNAUTHORIZED; 403 FORBIDDEN; 429 RATE_LIMITED.<br>3. Call the service of the story; do no work here.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | TenantModelsDto (ST-TNT02-002-BE-02) |
| Test first | Cases TC-TNT02-002-C09, TC-TNT02-002-P01, TC-TNT02-002-P02, TC-TNT02-002-P03, TC-TNT02-002-P04, TC-TNT02-002-P05, TC-TNT02-002-P06, TC-TNT02-002-P07, TC-TNT02-002-P08, TC-TNT02-002-S01, TC-TNT02-002-S05. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/apps/admin-api/src/controllers/tenants/model-mapping.controller.ts` |
| OWASP | A01, A03, A04 · AC-SEC-TNT02-45-01; AC-SEC-TNT02-45-04; AC-SEC-TNT02-45-05 · Only a Platform Administrator may map a tenant or save the default set; others get the standard refusal and a security-log entry; Also proved here, built in another card: AC-SEC-TNT02-45-04 A wrong type or an unknown catalogue id is refused with a field error and nothing is stored (built in ST-TNT02-001-BE-05, Reuse StrictValidationPipe, ValidationFailedException (LLD-EPIC-PLT-01)); AC-SEC-TNT02-45-05 The same save sent twice gives the same result and one audit entry per real change (built in ST-TNT02-001-BE-01, Reuse IdempotencyInterceptor (LLD-EPIC-PLT-01)) |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT02-002-C09, TC-TNT02-002-P01, TC-TNT02-002-P02, TC-TNT02-002-P03, TC-TNT02-002-P04, TC-TNT02-002-P05, TC-TNT02-002-P06, TC-TNT02-002-P07, TC-TNT02-002-P08, TC-TNT02-002-S01, TC-TNT02-002-S05). The security test TC-TNT02-002-S01 of AC-SEC-TNT02-45-01 passes, and `@owasp A01 AC-SEC-TNT02-45-01` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-002-BE-02 TenantModelsDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/dtos/tenants/tenant-models.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/tenants/tenant-models.dto.spec.ts`. |
| Classes and methods | TenantModelsDto: (request and result classes) |
| What to do | 1. LLD says: (request and result classes)<br>2. The fields of API-PLT-09 (name, type, required, rule):<br>3. field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for each action; a repeat returns the first result with no second effect<br>4. field tenantId (path) : string : required yes : An existing tenant; a tenant that is not Active is refused<br>5. field mode : platform_default / own_set : required yes :<br>6. field set : {answerEngine, speechIn, speechOut, avatar, fallbackModel} : required for own_set : Every part from the catalogue; fallbackModel optional (the default set's is used when left out)<br>7. field providerKeys : {answerEngine, speechIn, speechOut: string} : required no : The tenant's own keys; stored in the secrets store, never returned<br>8. field version : integer : required yes : Stale value refused<br>9. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Cases TC-TNT02-002-S04. Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/apps/admin-api/src/dtos/tenants/tenant-models.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT02-002-S04). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-002-BE-03 TenantModelMappingService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/tenants/src/services/tenant-model-mapping.service.ts` (new). Test file: `backend/libs/tenants/src/services/tenant-model-mapping.service.spec.ts`. |
| Classes and methods | TenantModelMappingService: map, read |
| What to do | **Call AuditWriter** (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01) for control A09; do not rebuild it.<br>`map`:<br>1. Load the tenant through TenantStateReader.stateOf (must exist and be Active); refuse otherwise.<br>2. For 'own set' check every part against the catalogue (ModelSetPolicy.assertValid); for 'platform default' clear the own parts.<br>3. In one transaction: TenantModelMappingRepository.saveIfVersion, TenantProviderKeyStore.put for each supplied key (secrets store by tenant path; keep only path and last four), AuditWriter.record with tenant, old set and new set.<br>4. Read this month's use per engine from UsageReportService.forTenant and return it with the mapping and the key-present flags.<br>`read`: Read the mapping row; mode 'platform default' returns the default set (ModelCatalogueService.readDefault), mode 'own set' returns the tenant's parts; never return a key, only the key-present flags. |
| Depends on | TenantStateReader.stateOf (owner epic or framework; use the stand-in port until it exists); ModelSetPolicy.assertValid (ST-TNT02-001-BE-05); TenantModelMappingRepository.saveIfVersion (ST-TNT02-002-BE-06); TenantProviderKeyStore.put (ST-TNT02-002-BE-04); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); UsageReportService.forTenant (ST-TNT02-006-BE-04); ModelCatalogueService.readDefault (ST-TNT02-001-BE-04) |
| Test first | Cases TC-TNT02-002-J01, TC-TNT02-002-J02, TC-TNT02-002-J03, TC-TNT02-002-J04, TC-TNT02-002-J05, TC-TNT02-002-J06, TC-TNT02-002-J07, TC-TNT02-002-J08, TC-TNT02-002-S02, TC-TNT02-002-S04, TC-TNT02-002-S05. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/services/tenant-model-mapping.service.ts` |
| OWASP | A09 · AC-SEC-TNT02-45-02 · Every default or mapping save is audited with who, tenant, old set, new set and when |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT02-002-J01, TC-TNT02-002-J02, TC-TNT02-002-J03, TC-TNT02-002-J04, TC-TNT02-002-J05, TC-TNT02-002-J06, TC-TNT02-002-J07, TC-TNT02-002-J08, TC-TNT02-002-S02, TC-TNT02-002-S04, TC-TNT02-002-S05). The security test TC-TNT02-002-S02 of AC-SEC-TNT02-45-02 passes, and `@owasp A09 AC-SEC-TNT02-45-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-002-BE-04 TenantProviderKeyStore

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/tenants/src/services/tenant-provider-key-store.service.ts` (new). Test file: `backend/libs/tenants/src/services/tenant-provider-key-store.service.spec.ts`. |
| Classes and methods | TenantProviderKeyStore: put, flags |
| What to do | `put`:<br>1. Write the key to the secrets store under the tenant path; save only secret_path and the last four characters in tenant_provider_key_ref.<br>2. The key never reaches a log (MaskedLogger), an audit entry or an answer.<br>`flags`: Read tenant_provider_key_ref and return provider and present true or false; never the path or the last four. |
| Depends on | MaskedLogger (LLD-EPIC-PLT-01, ST-PLT01-011-BE-03) |
| Test first | Cases TC-TNT02-002-S03. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/services/tenant-provider-key-store.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT02-002-S03). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-002-BE-05 ProviderKeyMask

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/tenants/src/services/provider-key-mask.service.ts` (new). Test file: `backend/libs/tenants/src/services/provider-key-mask.service.spec.ts`. |
| Classes and methods | ProviderKeyMask: show |
| What to do | **New control A02, built here:** A provider key is never shown in full: at most its last four characters.<br>`show`: Return at most the last four characters of a stored key; never the whole key in a response, a log line or a screen (logs also pass LogMasker and the field is on SensitiveFieldList). |
| Depends on | LogMasker.mask (LLD-EPIC-PLT-01, ST-PLT01-011-BE-02); SensitiveFieldList (LLD-EPIC-PLT-01, ST-PLT01-011-BE-01) |
| Test first | Cases TC-TNT02-002-S03. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/services/provider-key-mask.service.ts` |
| OWASP | A02 · AC-SEC-TNT02-45-03 · A provider key is never shown in full: at most its last four characters |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT02-002-S03). The security test TC-TNT02-002-S03 of AC-SEC-TNT02-45-03 passes, and `@owasp A02 AC-SEC-TNT02-45-03` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-002-BE-06 TenantModelMappingRepository

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/tenants/src/repositories/tenant-model-mapping/contract.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/tenants/src/repositories/tenant-model-mapping/contract.spec.ts`. |
| Classes and methods | TenantModelMappingRepository: find, saveIfVersion |
| What to do | `find`:<br>1. Read table tenant_model_mapping by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: tenant_id, mode (default, own), parts, fallback_mode, version<br>`saveIfVersion`:<br>1. Query table tenant_model_mapping through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: tenant_id, mode (default, own), parts, fallback_mode, version |
| Depends on | BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); TenantModelMapping (ST-TNT02-002-BE-08) |
| Test first | Cases TC-TNT02-002-S05. Integration test on the test database: each method with two tenants; the other tenant's rows never appear. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/repositories/tenant-model-mapping/contract.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT02-002-S05). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-002-BE-07 TenantProviderKeyRefRepository

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/tenants/src/repositories/tenant-provider-key-ref/contract.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/tenants/src/repositories/tenant-provider-key-ref/contract.spec.ts`. |
| Classes and methods | TenantProviderKeyRefRepository: find, save |
| What to do | `find`:<br>1. Read table tenant_provider_key_ref by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: tenant_id, provider, secret_path, last_four, set_at<br>`save`:<br>1. Query table tenant_provider_key_ref through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: tenant_id, provider, secret_path, last_four, set_at |
| Depends on | BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); TenantProviderKeyRef (ST-TNT02-002-BE-09) |
| Test first | Cases TC-TNT02-002-S03. Integration test on the test database: each method with two tenants; the other tenant's rows never appear. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/repositories/tenant-provider-key-ref/contract.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT02-002-S03). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-002-BE-08 TenantModelMapping

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/tenants/src/models/tenant-model-mapping.model.ts` (new). Test file: `backend/libs/tenants/src/models/tenant-model-mapping.model.spec.ts`. |
| Classes and methods | TenantModelMapping: (model) |
| What to do | 1. LLD says: (model)<br>2. Table tenant_model_mapping: tenant_id, mode (default, own), parts, fallback_mode, version<br>3. Rule: Own parts cleared when mode is default |
| Depends on | none (can start at once) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-TNT02-002. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/models/tenant-model-mapping.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-002-BE-09 TenantProviderKeyRef

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/tenants/src/models/tenant-provider-key-ref.model.ts` (new). Test file: `backend/libs/tenants/src/models/tenant-provider-key-ref.model.spec.ts`. |
| Classes and methods | TenantProviderKeyRef: (model) |
| What to do | 1. LLD says: (model)<br>2. Table tenant_provider_key_ref: tenant_id, provider, secret_path, last_four, set_at<br>3. Rule: The key itself is in the secrets store; only the path and the last four characters are kept |
| Depends on | none (can start at once) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-TNT02-002. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/models/tenant-provider-key-ref.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-002-BE-10 SecretsStorePort

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/infrastructure/src/ports/secrets-store.port.ts` (new). Test file: `backend/libs/infrastructure/src/ports/secrets-store.port.spec.ts`. |
| Classes and methods | SecretsStorePort: put, has, remove |
| What to do | Contract of put: input, answer and refusals as in the register of LLD section 3 (Epic-specific, add to platform: stores a provider key by tenant path; the key is never read back by an epic.).<br>`put`: Contract of has: input, answer and refusals as in the register of LLD section 3 (Epic-specific, add to platform: stores a provider key by tenant path; the key is never read back by an epic.).<br>`has`: Contract of remove: input, answer and refusals as in the register of LLD section 3 (Epic-specific, add to platform: stores a provider key by tenant path; the key is never read back by an epic.). |
| Depends on | none (can start at once) |
| Test first | Cases TC-TNT02-002-S03. Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/infrastructure/src/ports/secrets-store.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT02-002-S03). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-002-BE-11 InMemorySecretsStore

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/infrastructure/src/ports/secrets-store.fakes.ts` (new). Test file: `backend/libs/infrastructure/src/ports/secrets-store.fakes.spec.ts`. |
| Classes and methods | InMemorySecretsStore: put, has, remove |
| What to do | `put`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`has`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`remove`: Behave as the real class will, from the values given to seed(); keep everything in memory. |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-TNT02-002. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/infrastructure/src/ports/secrets-store.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-002-BE-12 CreateTenantModelMappingMigration

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/migrations/YYYYMMDDHHmm_create_tenant_model_mapping.ts` (new). |
| Classes and methods | CreateTenantModelMappingMigration: up, down |
| What to do | `up`:<br>1. Create table tenant_model_mapping with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>2. Columns of tenant_model_mapping: tenant_id, mode (default, own), parts, fallback_mode, version<br>3. Create table tenant_provider_key_ref with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>4. Columns of tenant_provider_key_ref: tenant_id, provider, secret_path, last_four, set_at<br>`down`: Drop tenant_model_mapping, tenant_provider_key_ref in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-TNT02-002. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_tenant_model_mapping.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-002-BE-13 CreateTenantProviderKeyRefMigration

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/migrations/YYYYMMDDHHmm_create_tenant_provider_key_ref.ts` (new). |
| Classes and methods | CreateTenantProviderKeyRefMigration: up, down |
| What to do | `up`:<br>1. Create table tenant_model_mapping with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>2. Columns of tenant_model_mapping: tenant_id, mode (default, own), parts, fallback_mode, version<br>3. Create table tenant_provider_key_ref with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>4. Columns of tenant_provider_key_ref: tenant_id, provider, secret_path, last_four, set_at<br>`down`: Drop tenant_model_mapping, tenant_provider_key_ref in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-TNT02-002. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_tenant_provider_key_ref.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-TNT02-002-BE-01 | AC-US-TNT02-002-01, AC-US-TNT02-002-02, AC-US-TNT02-002-03, AC-US-TNT02-002-04, AC-US-TNT02-002-05, AC-US-TNT02-002-06, {blue}AC-US-TNT02-002-07, AC-US-TNT02-002-08, AC-US-TNT02-002-12, AC-US-TNT02-002-13 | TC-TNT02-002-P01, TC-TNT02-002-P02, TC-TNT02-002-P03, TC-TNT02-002-P04, TC-TNT02-002-P05, TC-TNT02-002-P06, TC-TNT02-002-P07, TC-TNT02-002-S01, TC-TNT02-002-S05, TC-TNT02-002-P08, TC-TNT02-002-C09 | `backend/apps/admin-api/src/controllers/tenants/model-mapping.controller.ts` | section 6, slice 2 |
| ST-TNT02-002-BE-02 | AC-US-TNT02-002-11 | TC-TNT02-002-S04 | `backend/apps/admin-api/src/dtos/tenants/tenant-models.dto.ts` | section 6, slice 2 |
| ST-TNT02-002-BE-03 | AC-US-TNT02-002-01, AC-US-TNT02-002-02, AC-US-TNT02-002-03, AC-US-TNT02-002-04, AC-US-TNT02-002-05, AC-US-TNT02-002-06, {blue}AC-US-TNT02-002-07, AC-US-TNT02-002-09, AC-US-TNT02-002-11, AC-US-TNT02-002-12, AC-US-TNT02-002-13 | TC-TNT02-002-J01, TC-TNT02-002-J02, TC-TNT02-002-J03, TC-TNT02-002-J04, TC-TNT02-002-J05, TC-TNT02-002-J06, TC-TNT02-002-J07, TC-TNT02-002-S02, TC-TNT02-002-S04, TC-TNT02-002-S05, TC-TNT02-002-J08 | `backend/libs/tenants/src/services/tenant-model-mapping.service.ts` | section 6, slice 2 |
| ST-TNT02-002-BE-04 | AC-US-TNT02-002-10 | TC-TNT02-002-S03 | `backend/libs/tenants/src/services/tenant-provider-key-store.service.ts` | section 6, slice 2 |
| ST-TNT02-002-BE-05 | AC-US-TNT02-002-10 | TC-TNT02-002-S03 | `backend/libs/tenants/src/services/provider-key-mask.service.ts` | section 6, slice 2 |
| ST-TNT02-002-BE-06 | AC-US-TNT02-002-12 | TC-TNT02-002-S05 | `backend/libs/tenants/src/repositories/tenant-model-mapping/contract.ts` | section 6, slice 2 |
| ST-TNT02-002-BE-07 | AC-US-TNT02-002-10 | TC-TNT02-002-S03 | `backend/libs/tenants/src/repositories/tenant-provider-key-ref/contract.ts` | section 6, slice 2 |
| ST-TNT02-002-BE-08 | - | - | `backend/libs/tenants/src/models/tenant-model-mapping.model.ts` | section 6, slice 2 |
| ST-TNT02-002-BE-09 | - | - | `backend/libs/tenants/src/models/tenant-provider-key-ref.model.ts` | section 6, slice 2 |
| ST-TNT02-002-BE-10 | AC-US-TNT02-002-10 | TC-TNT02-002-S03 | `backend/libs/infrastructure/src/ports/secrets-store.port.ts` | section 6, slice 2 |
| ST-TNT02-002-BE-11 | - | - | `backend/libs/infrastructure/src/ports/secrets-store.fakes.ts` | section 6, slice 2 |
| ST-TNT02-002-BE-12 | - | - | `backend/migrations/YYYYMMDDHHmm_create_tenant_model_mapping.ts` | section 6, slice 2 |
| ST-TNT02-002-BE-13 | - | - | `backend/migrations/YYYYMMDDHHmm_create_tenant_provider_key_ref.ts` | section 6, slice 2 |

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
| P-3 | Request R-1 to the platform register: SecretsStorePort (put, has, remove) and its adapter | {blue}Add to platform in libs/infrastructure; this epic only calls it{/blue} | open |
| TBD-TNT02-04 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-TNT-02-models-limits-metering-v0.1.md, the story and the pseudo-code. |
