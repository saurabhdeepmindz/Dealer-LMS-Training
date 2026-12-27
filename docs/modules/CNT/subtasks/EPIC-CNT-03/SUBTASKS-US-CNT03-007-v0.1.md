# Sub-tasks · US-CNT03-007 Platform keeps the vehicle models of a tenant (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CNT03-007** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CNT03-007 Platform keeps the vehicle models of a tenant (phase 1) |
| Epic | EPIC-CNT-03 (Assistant knowledge) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-CNT-03-assistant-knowledge-v0.1.md, slice 7; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 11 |
| Acceptance criteria | 4 (1 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-CNT03-02, TBD-CNT03-04 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CNT03-007-01 | AC-CNT03-X-02 | Given a vehicle model is created (contract operation to be added, P-5), when it is saved, then it holds the model name, a main picture, hotspots (position and text) and explanation text in each language of the tenant, and the state Draft or Published. | TC-CNT03-007-J01 | TC-CNT03-007-P01 | ST-CNT03-007-BE-05, ST-CNT03-007-BE-09 |
| AC-US-CNT03-007-02 | AC-CNT03-X-04 | Given a model in the state Draft, when the customer module asks for models, then only Published models of the tenant are returned. | TC-CNT03-007-J02 | TC-CNT03-007-P02 | ST-CNT03-007-BE-05, ST-CNT03-007-BE-09 |
| {blue}AC-US-CNT03-007-03{/blue} | AC-CNT03-X-05 | {blue}Given a customer, when the module matches their model, then the match uses the tenant's Customer ID file (FR-053, later) or the model the customer chooses; until the file exists only the customer's choice is used.{/blue} | TC-CNT03-007-J03 | TC-CNT03-007-P03 | ST-CNT03-007-BE-05, ST-CNT03-007-BE-09 |
| AC-US-CNT03-007-04 | AC-SEC-CNT03-X-02 | Given a picture file for a vehicle model, when it is uploaded, then type is checked by content, size is limited and an unsafe file is refused. | TC-CNT03-007-S01 (security) | - | ST-CNT03-007-BE-07 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AuditWriter | ST-PLT01-012-BE-01 | ST-CNT03-007-BE-05 |
| BaseModel | ST-PLT01-001-BE-10 | ST-CNT03-007-BE-01, ST-CNT03-007-BE-02, ST-CNT03-007-BE-03 |
| IdempotencyInterceptor | ST-PLT01-005-BE-03 | ST-CNT03-007-BE-09 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-CNT03-007-BE-09 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-CNT03-007-BE-09 |
| TenantContext | ST-PLT01-001-BE-09 | ST-CNT03-007-BE-03, ST-CNT03-007-BE-05 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-CNT03-007-BE-10, ST-CNT03-007-BE-11 |
| TransactionHelper | ST-PLT01-006-BE-01 | ST-CNT03-007-BE-05 |

## 4. Work order (test first)

Start with card ST-CNT03-007-BE-09: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CNT03-007-BE-09 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CNT03-007-BE-10 | supporting unit test | CreateVehicleModelMigration: up, down |
| 2 | ST-CNT03-007-BE-11 | supporting unit test | CreateHotspotMigration: up, down |
| 3 | ST-CNT03-007-BE-01 | supporting unit test | VehicleModelModel: tableName, relationMappings |
| 4 | ST-CNT03-007-BE-02 | supporting unit test | HotspotModel: tableName |
| 5 | ST-CNT03-007-BE-06 | supporting unit test | HotspotRules: assertHotspots |
| 6 | ST-CNT03-007-BE-07 | TC-CNT03-007-S01 | VehiclePictureRules: assertAccepted |
| 7 | ST-CNT03-007-BE-03 | supporting unit test | VehicleModelRepository: listForTenant, findForTenant, insert, update, setStatus, types |
| 8 | ST-CNT03-007-BE-04 | supporting unit test | HotspotRepository: replaceFor, listFor |
| 9 | ST-CNT03-007-BE-05 | TC-CNT03-007-J01, TC-CNT03-007-J02, TC-CNT03-007-J03 | VehicleModelService: list, find, create, save, publish, listPublished, types |
| 10 | ST-CNT03-007-BE-08 | supporting unit test | VehicleTypeListAdapter: allowed |
| 11 | ST-CNT03-007-BE-09 | TC-CNT03-007-P01, TC-CNT03-007-P02, TC-CNT03-007-P03 | VehicleModelController: list, open, create, save, publish |

## 5. The sub-tasks

### ST-CNT03-007-BE-01 VehicleModelModel

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/models/vehicle-model.model.ts` (new). Test file: `backend/libs/content/src/models/vehicle-model.model.spec.ts`. |
| Classes and methods | VehicleModelModel: tableName, relationMappings |
| What to do | `tableName`: Describe the record of this class; extend BaseModel so that every read goes through forTenant.<br>`relationMappings`: Describe the record of this class; extend BaseModel so that every read goes through forTenant. |
| Depends on | BaseModel (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-CNT03-007. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/libs/content/src/models/vehicle-model.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-007-BE-02 HotspotModel

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/models/hotspot.model.ts` (new). Test file: `backend/libs/content/src/models/hotspot.model.spec.ts`. |
| Classes and methods | HotspotModel: tableName |
| What to do | `tableName`: Describe the record of this class; extend BaseModel so that every read goes through forTenant. |
| Depends on | BaseModel (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-CNT03-007. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/libs/content/src/models/hotspot.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-007-BE-03 VehicleModelRepository

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/content/src/repositories/vehicle-model/{contract,database,index}.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/content/src/repositories/vehicle-model/{contract,database,index}.spec.ts`. |
| Classes and methods | VehicleModelRepository: listForTenant, findForTenant, insert, update, setStatus, types |
| What to do | `listForTenant`:<br>1. Query table vehicle_model through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, name, vehicle_type, picture_file_id, status (draft, published), sample, created_at<br>`findForTenant`:<br>1. Read table vehicle_model by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, name, vehicle_type, picture_file_id, status (draft, published), sample, created_at<br>`insert`:<br>1. Insert the row(s) for table vehicle_model; tenant_id comes from TenantContext, never from the caller; return the stored row.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, name, vehicle_type, picture_file_id, status (draft, published), sample, created_at<br>`update`:<br>1. Query table vehicle_model through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, name, vehicle_type, picture_file_id, status (draft, published), sample, created_at<br>`setStatus`:<br>1. Change table vehicle_model with one conditional update (the WHERE clause holds the expected state), so that two callers at the same moment cannot both win; say how many rows changed.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, name, vehicle_type, picture_file_id, status (draft, published), sample, created_at<br>`types`:<br>1. Query table vehicle_model through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, name, vehicle_type, picture_file_id, status (draft, published), sample, created_at |
| Depends on | BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-CNT03-007. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/libs/content/src/repositories/vehicle-model/{contract,database,index}.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-007-BE-04 HotspotRepository

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/content/src/repositories/hotspot/{contract,database,index}.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/content/src/repositories/hotspot/{contract,database,index}.spec.ts`. |
| Classes and methods | HotspotRepository: replaceFor, listFor |
| What to do | `replaceFor`:<br>1. Query table hotspot through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, vehicle_model_id, x_percent, y_percent, text_en, text_hi, position<br>`listFor`:<br>1. Query table hotspot through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, vehicle_model_id, x_percent, y_percent, text_en, text_hi, position |
| Depends on | none (can start at once) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-CNT03-007. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/libs/content/src/repositories/hotspot/{contract,database,index}.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-007-BE-05 VehicleModelService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/content/src/services/vehicle-model.service.ts` (new). Test file: `backend/libs/content/src/services/vehicle-model.service.spec.ts`. |
| Classes and methods | VehicleModelService: list, find, create, save, publish, listPublished, types |
| What to do | `list`: VehicleModelRepository.listForTenant with the tenant condition; return name, type, status, picture and hotspot count.<br>`find`: VehicleModelRepository.findForTenant (another tenant: not found); HotspotRepository.listFor adds the hotspots.<br>`create`:<br>1. VehiclePictureRules.assertAccepted and HotspotRules.assertHotspots.<br>2. In one transaction insert the model (Draft), HotspotRepository.replaceFor, AuditWriter.record.<br>`save`:<br>1. Role check at the controller.<br>2. VehiclePictureRules.assertAccepted for the picture.<br>3. HotspotRules.assertHotspots: positions 0 to 100 percent, text in both languages, a count limit.<br>4. In one transaction VehicleModelRepository.update, HotspotRepository.replaceFor, AuditWriter.record.<br>`publish`:<br>1. Read the model of the tenant; PublishPolicy.assertMayPublish.<br>2. In one transaction set Published and AuditWriter.record with old and new status.<br>`listPublished`: Return the Published models of the tenant with picture file id, hotspots and text in both languages; a Draft model is never returned. Tenant from TenantContext.requireTenant.<br>`types`: Distinct vehicle types of the tenant's models for the question editor's list. |
| Depends on | VehiclePictureRules.assertAccepted (ST-CNT03-007-BE-07); HotspotRules.assertHotspots (ST-CNT03-007-BE-06); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); VehicleModelRepository.listForTenant (ST-CNT03-007-BE-03); TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); HotspotRepository.listFor (ST-CNT03-007-BE-04) |
| Test first | Cases TC-CNT03-007-J01, TC-CNT03-007-J02, TC-CNT03-007-J03. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/libs/content/src/services/vehicle-model.service.ts` |
| Rollback test | Make the second write fail and show that the first is undone (one transaction); a supporting test that carries US-CNT03-007. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT03-007-J01, TC-CNT03-007-J02, TC-CNT03-007-J03). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-007-BE-06 HotspotRules

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/content/src/policies/hotspot-rules.policy.ts` (new). Test file: `backend/libs/content/src/policies/hotspot-rules.policy.spec.ts`. |
| Classes and methods | HotspotRules: assertHotspots |
| What to do | `assertHotspots`:<br>1. Each x and y is between 0 and 100 percent.<br>2. Each hotspot has text in both languages.<br>3. The number of hotspots is within the limit (suggested). |
| Depends on | none (can start at once) |
| Test first | Unit test: each rule at its limit, one below and one above. No case id of its own: it carries US-CNT03-007. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/libs/content/src/policies/hotspot-rules.policy.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-007-BE-07 VehiclePictureRules

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/content/src/policies/vehicle-picture-rules.policy.ts` (new). Test file: `backend/libs/content/src/policies/vehicle-picture-rules.policy.spec.ts`. |
| Classes and methods | VehiclePictureRules: assertAccepted |
| What to do | **Call FileChecker.check** (LLD-EPIC-PLT-01, ST-PLT01-004-BE-01) for control A03; do not rebuild it.<br>`assertAccepted`: StoredFileLinkChecker.assertOwnedAccepted with purpose vehiclePicture: the file belongs to the tenant, was accepted by ContentFileService.completeUpload (type by content, size limit, damage check), and is a picture (an unsafe file is refused). |
| Depends on | StoredFileLinkChecker.assertOwnedAccepted (owner epic or framework; use the stand-in port until it exists) |
| Test first | Cases TC-CNT03-007-S01. Unit test: each rule at its limit, one below and one above. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/libs/content/src/policies/vehicle-picture-rules.policy.ts` |
| OWASP | A03 · AC-SEC-CNT03-X-02 · A vehicle-model picture is checked by content, size is limited and an unsafe file is refused |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT03-007-S01). The security test TC-CNT03-007-S01 of AC-SEC-CNT03-X-02 passes, and `@owasp A03 AC-SEC-CNT03-X-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-007-BE-08 VehicleTypeListAdapter

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/content/src/adapters/vehicle-type-list.adapter.ts` (new). Test file: `backend/libs/content/src/adapters/vehicle-type-list.adapter.spec.ts`. |
| Classes and methods | VehicleTypeListAdapter: allowed |
| What to do | `allowed`: Return VehicleModelService.types for the tenant; the editor refuses a type not in the list (suggested). |
| Depends on | VehicleModelService.types (ST-CNT03-007-BE-05) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CNT03-007. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/libs/content/src/adapters/vehicle-type-list.adapter.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-007-BE-09 VehicleModelController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/admin-api/src/controllers/content/vehicle-model.controller.ts` (new). Test file: `backend/apps/admin-api/src/controllers/content/vehicle-model.controller.spec.ts`. |
| Classes and methods | VehicleModelController: list, open, create, save, publish |
| What to do | `list`: RouteGuard.canActivate with the content permission (role check); call VehicleModelService.list; answer through the transformer (suggested).<br>`open`: Role check; call VehicleModelService.find with the id from the path; another tenant's id gives not found (suggested).<br>`create`: Role check; StrictValidationPipe; IdempotencyInterceptor (a double click has no second effect); call VehicleModelService.create.<br>`save`: Role check; StrictValidationPipe; IdempotencyInterceptor; call VehicleModelService.save (picture and hotspot rules run inside).<br>`publish`: Role check; IdempotencyInterceptor; call VehicleModelService.publish; PublishPolicy decides whether this role may publish.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); VehicleModelService.list (ST-CNT03-007-BE-05); StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01); IdempotencyInterceptor (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03) |
| Test first | Cases TC-CNT03-007-P01, TC-CNT03-007-P02, TC-CNT03-007-P03. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/apps/admin-api/src/controllers/content/vehicle-model.controller.ts` |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CNT03-007-P01, TC-CNT03-007-P02, TC-CNT03-007-P03). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-007-BE-10 CreateVehicleModelMigration

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/migrations/YYYYMMDDHHmm_create_vehicle_model.ts` (new). |
| Classes and methods | CreateVehicleModelMigration: up, down |
| What to do | `up`:<br>1. Create table vehicle_model_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>2. Create table hotspot_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>`down`: Drop vehicle_model_model, hotspot_model in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-CNT03-007. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_vehicle_model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CNT03-007-BE-11 CreateHotspotMigration

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/migrations/YYYYMMDDHHmm_create_hotspot.ts` (new). |
| Classes and methods | CreateHotspotMigration: up, down |
| What to do | `up`:<br>1. Create table vehicle_model_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>2. Create table hotspot_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>`down`: Drop vehicle_model_model, hotspot_model in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-CNT03-007. |
| Pseudo-code | `docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_hotspot.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CNT03-007-BE-01 | - | - | `backend/libs/content/src/models/vehicle-model.model.ts` | section 6, slice 7 |
| ST-CNT03-007-BE-02 | - | - | `backend/libs/content/src/models/hotspot.model.ts` | section 6, slice 7 |
| ST-CNT03-007-BE-03 | - | - | `backend/libs/content/src/repositories/vehicle-model/{contract,database,index}.ts` | section 6, slice 7 |
| ST-CNT03-007-BE-04 | - | - | `backend/libs/content/src/repositories/hotspot/{contract,database,index}.ts` | section 6, slice 7 |
| ST-CNT03-007-BE-05 | AC-US-CNT03-007-01, AC-US-CNT03-007-02, {blue}AC-US-CNT03-007-03 | TC-CNT03-007-J01, TC-CNT03-007-J02, TC-CNT03-007-J03 | `backend/libs/content/src/services/vehicle-model.service.ts` | section 6, slice 7 |
| ST-CNT03-007-BE-06 | - | - | `backend/libs/content/src/policies/hotspot-rules.policy.ts` | section 6, slice 7 |
| ST-CNT03-007-BE-07 | AC-US-CNT03-007-04 | TC-CNT03-007-S01 | `backend/libs/content/src/policies/vehicle-picture-rules.policy.ts` | section 6, slice 7 |
| ST-CNT03-007-BE-08 | - | - | `backend/libs/content/src/adapters/vehicle-type-list.adapter.ts` | section 6, slice 7 |
| ST-CNT03-007-BE-09 | AC-US-CNT03-007-01, AC-US-CNT03-007-02, {blue}AC-US-CNT03-007-03 | TC-CNT03-007-P01, TC-CNT03-007-P02, TC-CNT03-007-P03 | `backend/apps/admin-api/src/controllers/content/vehicle-model.controller.ts` | section 6, slice 7 |
| ST-CNT03-007-BE-10 | - | - | `backend/migrations/YYYYMMDDHHmm_create_vehicle_model.ts` | section 6, slice 7 |
| ST-CNT03-007-BE-11 | - | - | `backend/migrations/YYYYMMDDHHmm_create_hotspot.ts` | section 6, slice 7 |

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
| P-4 | Ports defined in higher libraries are said to be 'implemented by content' (ApprovedQuestionSourcePort, VehicleModelSourcePort) | {blue}Content gives ApprovedAnswerReader and VehicleModelService; the adapters sit in libs/assistant and libs/learning (B3). The two owners confirm{/blue} | open |
| P-9 | Vehicle-model operations (TBD-CNT03-02) are not in the contract files | {blue}Suggested: five operations under /api/admin/v1/content/vehicle-models; built behind VehicleModelService{/blue} | open |
| TBD-CNT03-02/TBD-CNT03-04 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CNT-03-assistant-knowledge-v0.1.md, the story and the pseudo-code. |
