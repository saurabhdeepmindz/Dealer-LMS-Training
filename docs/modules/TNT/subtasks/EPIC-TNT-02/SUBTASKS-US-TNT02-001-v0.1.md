# Sub-tasks · US-TNT02-001 Platform administrator keeps the catalogue and the platform default set (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-TNT02-001** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-TNT02-001 Platform administrator keeps the catalogue and the platform default set (phase 1) |
| Epic | EPIC-TNT-02 (Models, limits and metering) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-TNT-02-models-limits-metering-v0.1.md, slice 1; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 13 |
| Acceptance criteria | 11 (4 security) |
| Contracts | API-PLT-07, API-PLT-08 |
| Items decided later (TBD) | TBD-TNT02-06 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-TNT02-001-01 | AC-TNT02-45-01 | Given a signed-in Platform Administrator, when they call API-PLT-07, then the catalogue lists every answer engine, speech-to-text service, text-to-speech service and avatar with its quality tier and cost tier, and marks which items form the platform default set. | TC-TNT02-001-J01 | TC-TNT02-001-P01 | ST-TNT02-001-BE-01, ST-TNT02-001-BE-04 |
| AC-US-TNT02-001-02 | AC-TNT02-45-02 | Given a Platform Administrator, when they call API-PLT-08 with one answer engine, one speech-to-text, one text-to-speech and one avatar that are in the catalogue, then the platform default set is saved and the response shows it. | TC-TNT02-001-J02 | TC-TNT02-001-P02 | ST-TNT02-001-BE-01, ST-TNT02-001-BE-04 |
| AC-US-TNT02-001-03 | AC-TNT02-45-03 | Given a call to API-PLT-08 with an item that is not in the catalogue or a set that leaves one of the four parts empty, then it is refused with a field error naming the part, and the old default set stays. | TC-TNT02-001-J03 | TC-TNT02-001-P03 | ST-TNT02-001-BE-01, ST-TNT02-001-BE-04 |
| AC-US-TNT02-001-04 | AC-TNT02-45-08 | Given the catalogue, when the platform changes an engine or speech service, then only the catalogue entry and the mappings change and no tenant content, setting or code is touched. | TC-TNT02-001-J04 | TC-TNT02-001-P04 | ST-TNT02-001-BE-01, ST-TNT02-001-BE-04 |
| AC-US-TNT02-001-05 | AC-TNT02-45-13 | Given no tenant sets its own length, when a voice conversation starts, then it lasts 300 seconds (5 minutes), the platform default. | TC-TNT02-001-J05 | TC-TNT02-001-P05 | ST-TNT02-001-BE-01, ST-TNT02-001-BE-04 |
| AC-US-TNT02-001-06 | AC-TNT02-45-14 | Given API-PLT-08 with a voice conversation length from 30 to 1800 seconds, then it is saved as the platform default and applies from each tenant's next session. | TC-TNT02-001-J06 | TC-TNT02-001-P06 | ST-TNT02-001-BE-01, ST-TNT02-001-BE-04 |
| AC-US-TNT02-001-07 | AC-TNT02-45-15 | Given API-PLT-08 with a voice conversation length below 30 or above 1800 seconds, or not a whole number, then it is refused with the field error 'From 30 to 1800' and nothing is saved. | TC-TNT02-001-J07 | TC-TNT02-001-P07 | ST-TNT02-001-BE-01, ST-TNT02-001-BE-04 |
| AC-US-TNT02-001-08 | AC-SEC-TNT02-45-01 | Given a caller who is not a Platform Administrator (a Tenant Administrator, Content Owner or a customer), when they call API-PLT-07 or API-PLT-08, then the call is refused with the standard error and a security-log entry is written. | TC-TNT02-001-S01 (security) | - | ST-TNT02-001-BE-01 |
| AC-US-TNT02-001-09 | AC-SEC-TNT02-45-02 | Given a saved default set, when it is saved, then the audit log shows who, the old set and the new set, and when. | TC-TNT02-001-S02 (security) | - | ST-TNT02-001-BE-04 |
| AC-US-TNT02-001-10 | AC-SEC-TNT02-45-04 | Given a request with a wrong type, an unknown catalogue id or a voice length out of range, when it is sent to API-PLT-08, then it is refused with a field error and nothing is stored. | TC-TNT02-001-S03 (security) | - | ST-TNT02-001-BE-02, ST-TNT02-001-BE-05, ST-TNT02-001-BE-06 |
| AC-US-TNT02-001-11 | AC-SEC-TNT02-45-05 | Given the same save sent twice (double click or retry), when the second arrives, then the result is the same and one audit entry per real change is written. | TC-TNT02-001-S04 (security) | - | ST-TNT02-001-BE-01, ST-TNT02-001-BE-04, ST-TNT02-001-BE-07 |

| Contract | Contract check | Card |
|---|---|---|
| API-PLT-07 | TC-TNT02-001-C07 | ST-TNT02-001-BE-01 |
| API-PLT-08 | TC-TNT02-001-C08 | ST-TNT02-001-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AuditWriter | ST-PLT01-012-BE-01 | ST-TNT02-001-BE-04 |
| BaseModel | ST-PLT01-001-BE-10 | ST-TNT02-001-BE-07 |
| IdempotencyInterceptor | ST-PLT01-005-BE-03 | ST-TNT02-001-BE-04 |
| ResponseMapper | ST-PLT01-011-BE-04 | ST-TNT02-001-BE-03 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-TNT02-001-BE-01 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-TNT02-001-BE-02 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-TNT02-001-BE-11, ST-TNT02-001-BE-12 |
| TransactionHelper | ST-PLT01-006-BE-01 | ST-TNT02-001-BE-04 |
| ValidationFailedException | ST-PLT01-002-BE-07 | ST-TNT02-001-BE-04, ST-TNT02-001-BE-05 |

## 4. Work order (test first)

Start with card ST-TNT02-001-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-TNT02-001-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-TNT02-001-BE-11 | supporting unit test | CreateCatalogueItemMigration: up, down |
| 2 | ST-TNT02-001-BE-12 | supporting unit test | CreatePlatformDefaultMigration: up, down |
| 3 | ST-TNT02-001-BE-08 | supporting unit test | CatalogueItem: (model) |
| 4 | ST-TNT02-001-BE-09 | supporting unit test | PlatformDefault: (model) |
| 5 | ST-TNT02-001-BE-10 | supporting unit test | VersionConflictException: (409 CONFLICT) |
| 6 | ST-TNT02-001-BE-05 | TC-TNT02-001-S03 | ModelSetPolicy: assertValid |
| 7 | ST-TNT02-001-BE-06 | TC-TNT02-001-S03 | CatalogueItemRepository: listActive, byIds |
| 8 | ST-TNT02-001-BE-07 | TC-TNT02-001-S04 | PlatformDefaultRepository: find, saveIfVersion |
| 9 | ST-TNT02-001-BE-04 | TC-TNT02-001-J01, TC-TNT02-001-J02, TC-TNT02-001-J03, TC-TNT02-001-J04, TC-TNT02-001-J05, TC-TNT02-001-J06, TC-TNT02-001-J07, TC-TNT02-001-S02, TC-TNT02-001-S04 | ModelCatalogueService: readCatalogue, readDefault, saveDefault |
| 10 | ST-TNT02-001-BE-02 | TC-TNT02-001-S03 | ModelDefaultDto: (request and result classes) |
| 11 | ST-TNT02-001-BE-03 | supporting unit test | ModelCatalogueTransformer: toCatalogue |
| 12 | ST-TNT02-001-BE-01 | TC-TNT02-001-P01, TC-TNT02-001-P02, TC-TNT02-001-P03, TC-TNT02-001-P04, TC-TNT02-001-P05, TC-TNT02-001-P06, TC-TNT02-001-P07, TC-TNT02-001-S01, TC-TNT02-001-S04, TC-TNT02-001-C07, TC-TNT02-001-C08 | ModelCatalogueController: read, saveDefault |
| 13 | ST-TNT02-001-BE-13 | supporting unit test | ModelCatalogueSeed: run |

## 5. The sub-tasks

### ST-TNT02-001-BE-01 ModelCatalogueController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/admin-api/src/controllers/tenants/model-catalogue.controller.ts` (new). Test file: `backend/apps/admin-api/src/controllers/tenants/model-catalogue.controller.spec.ts`. |
| Classes and methods | ModelCatalogueController: read, saveDefault |
| What to do | **Call IdempotencyInterceptor** (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03) for control A04; do not rebuild it.<br>`read`: Permission platform.models.read (RouteGuard); one call to readCatalogue and readDefault; the transformer shapes names and tiers (text only).<br>`saveDefault`:<br>1. Route: GET /api/admin/v1/platform/models (contract API-PLT-07).<br>2. Refusals the contract names: 403 FORBIDDEN; 401 UNAUTHORIZED; 422 VALIDATION_FAILED; 429 RATE_LIMITED.<br>3. Call the service of the story; do no work here.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | ModelCatalogueService.readCatalogue (ST-TNT02-001-BE-04); RouteGuard (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); ModelDefaultDto (ST-TNT02-001-BE-02); ModelCatalogueTransformer (ST-TNT02-001-BE-03) |
| Test first | Cases TC-TNT02-001-C07, TC-TNT02-001-C08, TC-TNT02-001-P01, TC-TNT02-001-P02, TC-TNT02-001-P03, TC-TNT02-001-P04, TC-TNT02-001-P05, TC-TNT02-001-P06, TC-TNT02-001-P07, TC-TNT02-001-S01, TC-TNT02-001-S04. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/apps/admin-api/src/controllers/tenants/model-catalogue.controller.ts` |
| OWASP | A01, A04, A09 · AC-SEC-TNT02-45-01; AC-SEC-TNT02-45-02; AC-SEC-TNT02-45-05 · The same save sent twice gives the same result and one audit entry per real change; Also proved here, built in another card: AC-SEC-TNT02-45-01 Only a Platform Administrator may map a tenant or save the default set; others get the standard refusal and a security-log entry (built in ST-TNT02-002-BE-01, Reuse RouteGuard, RequirePermission (LLD-EPIC-PLT-01)); AC-SEC-TNT02-45-02 Every default or mapping save is audited with who, tenant, old set, new set and when (built in ST-TNT02-002-BE-03, Reuse AuditWriter (LLD-EPIC-PLT-01)) |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT02-001-C07, TC-TNT02-001-C08, TC-TNT02-001-P01, TC-TNT02-001-P02, TC-TNT02-001-P03, TC-TNT02-001-P04, TC-TNT02-001-P05, TC-TNT02-001-P06, TC-TNT02-001-P07, TC-TNT02-001-S01, TC-TNT02-001-S04). The security test TC-TNT02-001-S04 of AC-SEC-TNT02-45-05 passes, and `@owasp A04 AC-SEC-TNT02-45-05` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-001-BE-02 ModelDefaultDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/dtos/tenants/model-default.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/tenants/model-default.dto.spec.ts`. |
| Classes and methods | ModelDefaultDto: (request and result classes) |
| What to do | 1. LLD says: (request and result classes)<br>2. The fields of API-PLT-08 (name, type, required, rule):<br>3. field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for each action; a repeat returns the first result with no second effect<br>4. field answerEngine : catalogue id : required yes : In the catalogue; none of the four parts may be empty<br>5. field speechIn : catalogue id : required yes : Speech to text<br>6. field speechOut : catalogue id : required yes : Text to speech<br>7. field avatar : catalogue id : required yes : In the catalogue<br>8. field fallbackModel : catalogue id : required no : The language-model fallback model (FR-005.6)<br>9. field voiceLengthSeconds : integer 30 to 1800 : required yes : Default 300; a whole number<br>10. field version : integer : required yes : The version read with API-PLT-07; a stale value is refused<br>11. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Cases TC-TNT02-001-S03. Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/apps/admin-api/src/dtos/tenants/model-default.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT02-001-S03). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-001-BE-03 ModelCatalogueTransformer

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/apps/admin-api/src/transformer/model-catalogue.transformer.ts` (new). Test file: `backend/apps/admin-api/src/transformer/model-catalogue.transformer.spec.ts`. |
| Classes and methods | ModelCatalogueTransformer: toCatalogue |
| What to do | `toCatalogue`:<br>1. Return only what the contract answers: 200 {data:{answerEngines:[item], speechToText:[item], textToSpeech:[item], avatars:[item], defaultSet:{answerEngine, speechIn, speechOut, avatar, fallbackModel}, voiceLengthSeconds, version}}; an item is {id, name, qualityTier, costTier, inDefaultSet} (suggested shape)<br>2. Leave out every secret and every personal field (ResponseMapper rules); no stored value is copied as it is. |
| Depends on | ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) |
| Test first | Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. No case id of its own: it carries US-TNT02-001. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/apps/admin-api/src/transformer/model-catalogue.transformer.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-001-BE-04 ModelCatalogueService

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/tenants/src/services/model-catalogue.service.ts` (new). Test file: `backend/libs/tenants/src/services/model-catalogue.service.spec.ts`. |
| Classes and methods | ModelCatalogueService: readCatalogue, readDefault, saveDefault |
| What to do | `readCatalogue`: Read the active catalogue items (name, part, tier) from the catalogue repository; text only.<br>`readDefault`: Read the default set and its version; the version is returned so a save can be compared.<br>`saveDefault`:<br>1. ModelSetPolicy.assertValid: all four parts present and in the catalogue, length a whole number 30 to 1800 (ValidationFailedException with the field names).<br>2. In one transaction (TransactionHelper.run): PlatformDefaultRepository.saveIfVersion (version compared, a stale save is refused), AuditWriter.record with old and new values.<br>3. Answer with the saved set. A repeat with the same Idempotency-Key returns the first answer (IdempotencyInterceptor), so one real change writes one audit entry. |
| Depends on | ModelSetPolicy.assertValid (ST-TNT02-001-BE-05); PlatformDefaultRepository.saveIfVersion (ST-TNT02-001-BE-07); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); ValidationFailedException (LLD-EPIC-PLT-01, ST-PLT01-002-BE-07); IdempotencyInterceptor (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03) |
| Test first | Cases TC-TNT02-001-J01, TC-TNT02-001-J02, TC-TNT02-001-J03, TC-TNT02-001-J04, TC-TNT02-001-J05, TC-TNT02-001-J06, TC-TNT02-001-J07, TC-TNT02-001-S02, TC-TNT02-001-S04. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/services/model-catalogue.service.ts` |
| Rollback test | Make the second write fail and show that the first is undone (one transaction); a supporting test that carries US-TNT02-001. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT02-001-J01, TC-TNT02-001-J02, TC-TNT02-001-J03, TC-TNT02-001-J04, TC-TNT02-001-J05, TC-TNT02-001-J06, TC-TNT02-001-J07, TC-TNT02-001-S02, TC-TNT02-001-S04). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-001-BE-05 ModelSetPolicy

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/tenants/src/policies/model-set.policy.ts` (new). Test file: `backend/libs/tenants/src/policies/model-set.policy.spec.ts`. |
| Classes and methods | ModelSetPolicy: assertValid |
| What to do | **Call StrictValidationPipe, ValidationFailedException** (LLD-EPIC-PLT-01) for control A03; do not rebuild it.<br>`assertValid`:<br>1. All four parts (speech to text, language model, text to speech, avatar) must exist in the active catalogue; the voice length is a whole number from 30 to 1800.<br>2. Throw ValidationFailedException with the field names; a key from the body never decides the catalogue (AC-SEC-TNT02-45-01). |
| Depends on | ValidationFailedException (LLD-EPIC-PLT-01, ST-PLT01-002-BE-07) |
| Test first | Cases TC-TNT02-001-S03. Unit test: each rule at its limit, one below and one above. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/policies/model-set.policy.ts` |
| OWASP | A03 · AC-SEC-TNT02-45-04 · A wrong type or an unknown catalogue id is refused with a field error and nothing is stored |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT02-001-S03). The security test TC-TNT02-001-S03 of AC-SEC-TNT02-45-04 passes, and `@owasp A03 AC-SEC-TNT02-45-04` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-001-BE-06 CatalogueItemRepository

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/tenants/src/repositories/catalogue-item/contract.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/tenants/src/repositories/catalogue-item/contract.spec.ts`. |
| Classes and methods | CatalogueItemRepository: listActive, byIds |
| What to do | `listActive`:<br>1. Query table catalogue_item through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, kind (answer engine, speech to text, text to speech, avatar), name, quality_tier, cost_tier, status<br>`byIds`:<br>1. Query table catalogue_item through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, kind (answer engine, speech to text, text to speech, avatar), name, quality_tier, cost_tier, status |
| Depends on | CatalogueItem (ST-TNT02-001-BE-08) |
| Test first | Cases TC-TNT02-001-S03. Integration test on the test database: each method with two tenants; the other tenant's rows never appear. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/repositories/catalogue-item/contract.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT02-001-S03). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-001-BE-07 PlatformDefaultRepository

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/tenants/src/repositories/platform-default/contract.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/tenants/src/repositories/platform-default/contract.spec.ts`. |
| Classes and methods | PlatformDefaultRepository: find, saveIfVersion |
| What to do | `find`:<br>1. Read table platform_default by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, answer_engine_id, stt_id, tts_id, avatar_id, fallback_model_id, voice_length_seconds, version<br>`saveIfVersion`:<br>1. Query table platform_default through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, answer_engine_id, stt_id, tts_id, avatar_id, fallback_model_id, voice_length_seconds, version |
| Depends on | BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); PlatformDefault (ST-TNT02-001-BE-09) |
| Test first | Cases TC-TNT02-001-S04. Integration test on the test database: each method with two tenants; the other tenant's rows never appear. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/repositories/platform-default/contract.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT02-001-S04). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-001-BE-08 CatalogueItem

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/tenants/src/models/catalogue-item.model.ts` (new). Test file: `backend/libs/tenants/src/models/catalogue-item.model.spec.ts`. |
| Classes and methods | CatalogueItem: (model) |
| What to do | 1. LLD says: (model)<br>2. Table catalogue_item: id, kind (answer engine, speech to text, text to speech, avatar), name, quality_tier, cost_tier, status<br>3. Rule: Seeded and edited by the platform; names shown as text |
| Depends on | none (can start at once) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-TNT02-001. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/models/catalogue-item.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-001-BE-09 PlatformDefault

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/tenants/src/models/platform-default.model.ts` (new). Test file: `backend/libs/tenants/src/models/platform-default.model.spec.ts`. |
| Classes and methods | PlatformDefault: (model) |
| What to do | 1. LLD says: (model)<br>2. Table platform_default: id, answer_engine_id, stt_id, tts_id, avatar_id, fallback_model_id, voice_length_seconds, version<br>3. Rule: One row; version for conflicts |
| Depends on | none (can start at once) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-TNT02-001. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/models/platform-default.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-001-BE-10 VersionConflictException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/tenants/src/errors/version-conflict.exception.ts` (new). Test file: `backend/libs/tenants/src/errors/version-conflict.exception.spec.ts`. |
| Classes and methods | VersionConflictException: (409 CONFLICT) |
| What to do | 1. LLD says: (409 CONFLICT)<br>2. Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-TNT02-001. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/errors/version-conflict.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-001-BE-11 CreateCatalogueItemMigration

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/migrations/YYYYMMDDHHmm_create_catalogue_item.ts` (new). |
| Classes and methods | CreateCatalogueItemMigration: up, down |
| What to do | `up`:<br>1. Create table catalogue_item with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>2. Columns of catalogue_item: id, kind (answer engine, speech to text, text to speech, avatar), name, quality_tier, cost_tier, status<br>3. Create table platform_default with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>4. Columns of platform_default: id, answer_engine_id, stt_id, tts_id, avatar_id, fallback_model_id, voice_length_seconds, version<br>`down`: Drop catalogue_item, platform_default in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-TNT02-001. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_catalogue_item.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-001-BE-12 CreatePlatformDefaultMigration

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/migrations/YYYYMMDDHHmm_create_platform_default.ts` (new). |
| Classes and methods | CreatePlatformDefaultMigration: up, down |
| What to do | `up`:<br>1. Create table catalogue_item with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>2. Columns of catalogue_item: id, kind (answer engine, speech to text, text to speech, avatar), name, quality_tier, cost_tier, status<br>3. Create table platform_default with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>4. Columns of platform_default: id, answer_engine_id, stt_id, tts_id, avatar_id, fallback_model_id, voice_length_seconds, version<br>`down`: Drop catalogue_item, platform_default in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-TNT02-001. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_platform_default.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-001-BE-13 ModelCatalogueSeed

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/seeds/model-catalogue.ts` (new). |
| Classes and methods | ModelCatalogueSeed: run |
| What to do | `run`: Insert catalogue items for the four parts (names to confirm) and one platform default set; running twice changes nothing; no provider key is seeded. |
| Depends on | none (can start at once) |
| Test first | Unit test: the sample rows load once and twice with the same result. No case id of its own: it carries US-TNT02-001. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/seeds/model-catalogue.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-TNT02-001-BE-01 | AC-US-TNT02-001-01, AC-US-TNT02-001-02, AC-US-TNT02-001-03, AC-US-TNT02-001-04, AC-US-TNT02-001-05, AC-US-TNT02-001-06, AC-US-TNT02-001-07, AC-US-TNT02-001-08, AC-US-TNT02-001-11 | TC-TNT02-001-P01, TC-TNT02-001-P02, TC-TNT02-001-P03, TC-TNT02-001-P04, TC-TNT02-001-P05, TC-TNT02-001-P06, TC-TNT02-001-P07, TC-TNT02-001-S01, TC-TNT02-001-S04, TC-TNT02-001-C07, TC-TNT02-001-C08 | `backend/apps/admin-api/src/controllers/tenants/model-catalogue.controller.ts` | section 6, slice 1 |
| ST-TNT02-001-BE-02 | AC-US-TNT02-001-10 | TC-TNT02-001-S03 | `backend/apps/admin-api/src/dtos/tenants/model-default.dto.ts` | section 6, slice 1 |
| ST-TNT02-001-BE-03 | - | - | `backend/apps/admin-api/src/transformer/model-catalogue.transformer.ts` | section 6, slice 1 |
| ST-TNT02-001-BE-04 | AC-US-TNT02-001-01, AC-US-TNT02-001-02, AC-US-TNT02-001-03, AC-US-TNT02-001-04, AC-US-TNT02-001-05, AC-US-TNT02-001-06, AC-US-TNT02-001-07, AC-US-TNT02-001-09, AC-US-TNT02-001-11 | TC-TNT02-001-J01, TC-TNT02-001-J02, TC-TNT02-001-J03, TC-TNT02-001-J04, TC-TNT02-001-J05, TC-TNT02-001-J06, TC-TNT02-001-J07, TC-TNT02-001-S02, TC-TNT02-001-S04 | `backend/libs/tenants/src/services/model-catalogue.service.ts` | section 6, slice 1 |
| ST-TNT02-001-BE-05 | AC-US-TNT02-001-10 | TC-TNT02-001-S03 | `backend/libs/tenants/src/policies/model-set.policy.ts` | section 6, slice 1 |
| ST-TNT02-001-BE-06 | AC-US-TNT02-001-10 | TC-TNT02-001-S03 | `backend/libs/tenants/src/repositories/catalogue-item/contract.ts` | section 6, slice 1 |
| ST-TNT02-001-BE-07 | AC-US-TNT02-001-11 | TC-TNT02-001-S04 | `backend/libs/tenants/src/repositories/platform-default/contract.ts` | section 6, slice 1 |
| ST-TNT02-001-BE-08 | - | - | `backend/libs/tenants/src/models/catalogue-item.model.ts` | section 6, slice 1 |
| ST-TNT02-001-BE-09 | - | - | `backend/libs/tenants/src/models/platform-default.model.ts` | section 6, slice 1 |
| ST-TNT02-001-BE-10 | - | - | `backend/libs/tenants/src/errors/version-conflict.exception.ts` | section 6, slice 1 |
| ST-TNT02-001-BE-11 | - | - | `backend/migrations/YYYYMMDDHHmm_create_catalogue_item.ts` | section 6, slice 1 |
| ST-TNT02-001-BE-12 | - | - | `backend/migrations/YYYYMMDDHHmm_create_platform_default.ts` | section 6, slice 1 |
| ST-TNT02-001-BE-13 | - | - | `backend/seeds/model-catalogue.ts` | section 6, slice 1 |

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
| P-5 | Optimistic version check on save is written here (New) | {blue}If another epic needs it, move saveIfVersion and VersionConflictException to the platform{/blue} | open |
| TBD-TNT02-06 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-TNT-02-models-limits-metering-v0.1.md, the story and the pseudo-code. |
