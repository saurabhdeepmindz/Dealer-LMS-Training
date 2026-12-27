# Sub-tasks · US-INT02-002 Tenant Administrator reads the providers and the connector settings, secrets masked

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-INT02-002** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-INT02-002 Tenant Administrator reads the providers and the connector settings, secrets masked |
| Epic | EPIC-INT-02 (Connector framework and customer ID file import) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md, slice 2; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 9 |
| Acceptance criteria | 5 (4 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-INT02-C01, TBD-INT02-C02 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-INT02-002-01 | AC-INT02-X-12 | Given settings have been saved, when a Tenant Administrator or any other role reads the connector settings, then each secret field comes back masked (for example only the last characters, or 'set') and never in full; a secret cannot be read back by any call. | TC-INT02-002-J01 | TC-INT02-002-P01 | ST-INT02-002-BE-05, ST-INT02-002-BE-07 |
| AC-US-INT02-002-02 | AC-SEC-INT02-X-01 | Given a caller who is not a Tenant Administrator (or Platform Administrator where agreed) of the tenant, when they call any operation to read or change connectors, test a connection, send a customer file, or read an import result or history, then the call is refused with the standard error and a security-log entry is written. | TC-INT02-002-S01 (security) | - | ST-INT02-002-BE-07 |
| AC-US-INT02-002-03 | AC-SEC-INT02-X-02 | Given a Tenant Administrator of tenant A, when they change an ID in the request to a connector setting, an import, a layout or a customer of tenant B, then nothing of tenant B is returned or changed, and the import writes customers only to tenant A. | TC-INT02-002-S02 (security) | - | ST-INT02-002-BE-09 |
| AC-US-INT02-002-04 | AC-SEC-INT02-X-04 | Given the role or permission of a Tenant Administrator is changed, when they make their next request to connectors or imports, then the new rights apply at once. | TC-INT02-002-S03 (security) | - | ST-INT02-002-BE-07 |
| AC-US-INT02-002-05 | AC-SEC-INT02-X-06 | Given a response, a log line, a failure record, a test result or an audit entry of a connector, when it is produced, then no provider key, token, password or one-time code appears in it, and the settings call returns each secret only in masked form. | TC-INT02-002-S04 (security) | - | ST-INT02-002-BE-06 |

| Contract | Contract check | Card |
|---|---|---|
| TBD-INT02-C01 | TC-INT02-002-C01 | ST-INT02-002-BE-07 |
| TBD-INT02-C02 | TC-INT02-002-C02 | ST-INT02-002-BE-07 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| BaseModel | ST-PLT01-001-BE-10 | ST-INT02-002-BE-03, ST-INT02-002-BE-05 |
| LogMasker | ST-PLT01-011-BE-02 | ST-INT02-002-BE-06 |
| NoStoreInterceptor | ST-PLT01-011-BE-05 | ST-INT02-002-BE-07 |
| PermissionResolver | ST-PLT01-001-BE-04 | ST-INT02-002-BE-07 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-INT02-002-BE-07 |
| SensitiveFieldList | ST-PLT01-011-BE-01 | ST-INT02-002-BE-06 |
| TenantContext | ST-PLT01-001-BE-09 | ST-INT02-002-BE-03 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-INT02-002-BE-01 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| ConnectorRegistry | ST-INT02-001-BE-05 | ST-INT02-002-BE-07 |

## 4. Work order (test first)

Start with card ST-INT02-002-BE-07: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-INT02-002-BE-07 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-INT02-002-BE-01 | supporting unit test | CreateTenantConnectorSettingMigration: up, down |
| 2 | ST-INT02-002-BE-02 | supporting unit test | TenantConnectorSetting: (model) |
| 3 | ST-INT02-002-BE-03 | supporting unit test | TenantConnectorSettingRepository: findByTenant, findByKind, upsert |
| 4 | ST-INT02-002-BE-04 | supporting unit test | IntegrationPermissions: names |
| 5 | ST-INT02-002-BE-05 | TC-INT02-002-J01 | TenantConnectorSettingsReader: read, readOne |
| 6 | ST-INT02-002-BE-06 | TC-INT02-002-S04 | SecretMasker: maskAll, maskOne |
| 7 | ST-INT02-002-BE-08 | supporting unit test | ConnectorSettingsTransformer: toView, toProviderList |
| 8 | ST-INT02-002-BE-07 | TC-INT02-002-P01, TC-INT02-002-S01, TC-INT02-002-S03, TC-INT02-002-C01, TC-INT02-002-C02 | ConnectorSettingsReadController: listProviders, read |
| 9 | ST-INT02-002-BE-09 | TC-INT02-002-S02 | ConnectorsTenancyProbe: crossTenantRead, crossTenantWrite |

## 5. The sub-tasks

### ST-INT02-002-BE-01 CreateTenantConnectorSettingMigration

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `migrations/YYYYMMDDHHmm_create_tenant_connector_setting.ts` (TenantPolicyBuilder). |
| Classes and methods | CreateTenantConnectorSettingMigration: up, down |
| What to do | `up`:<br>1. Create table tenant_connector_setting with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>2. Columns of tenant_connector_setting: id, tenant_id, kind, provider_key, settings (json of non-secret values), secret_refs (json: name to reference), updated_by, updated_at, last_test_result, last_test_at<br>`down`: Drop tenant_connector_setting in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-INT02-002. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/migrations/YYYYMMDDHHmm_create_tenant_connector_setting.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-002-BE-02 TenantConnectorSetting

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/integrations/src/models/tenant-connector-setting.model.ts` (BaseModel). Test file: `libs/integrations/src/models/tenant-connector-setting.model.spec.ts`. |
| Classes and methods | TenantConnectorSetting: (model) |
| What to do | 1. Table tenant_connector_setting: id, tenant_id, kind, provider_key, settings (json of non-secret values), secret_refs (json: name to reference), updated_by, updated_at, last_test_result, last_test_at<br>2. Rule: One row per tenant and kind (unique); secrets are never stored here |
| Depends on | none (can start at once) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-INT02-002. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/models/tenant-connector-setting.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-002-BE-03 TenantConnectorSettingRepository

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `libs/integrations/src/repositories/tenant-connector-setting/contract.ts` (-) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `libs/integrations/src/repositories/tenant-connector-setting/contract.spec.ts`. |
| Classes and methods | TenantConnectorSettingRepository: findByTenant, findByKind, upsert |
| What to do | `findByTenant`:<br>1. Read table tenant_connector_setting by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, kind, provider_key, settings (json of non-secret values), secret_refs (json: name to reference), updated_by, updated_at, last_test_result, last_test_at<br>`findByKind`:<br>1. Read table tenant_connector_setting by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, kind, provider_key, settings (json of non-secret values), secret_refs (json: name to reference), updated_by, updated_at, last_test_result, last_test_at<br>`upsert`:<br>1. Insert or update the row of table tenant_connector_setting by its unique key in one statement; tenant_id comes from TenantContext; return the stored row.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, kind, provider_key, settings (json of non-secret values), secret_refs (json: name to reference), updated_by, updated_at, last_test_result, last_test_at |
| Depends on | BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); TenantConnectorSetting (ST-INT02-002-BE-02) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-INT02-002. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/repositories/tenant-connector-setting/contract.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-002-BE-04 IntegrationPermissions

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/integrations/src/constants/integration-permissions.constant.ts` (-). Test file: `libs/integrations/src/constants/integration-permissions.constant.spec.ts`. |
| Classes and methods | IntegrationPermissions: names |
| What to do | 1. Declare integrations.connectors.read, integrations.connectors.manage and integrations.connectors.test.<br>2. Only the Tenant Administrator holds them (the Platform Administrator may help on request, with an audit entry, P-3). |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-INT02-002. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/constants/integration-permissions.constant.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-002-BE-05 TenantConnectorSettingsReader

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/integrations/src/services/tenant-connector-settings-reader.service.ts` (BaseModel, TenantContext). Test file: `libs/integrations/src/services/tenant-connector-settings-reader.service.spec.ts`. |
| Classes and methods | TenantConnectorSettingsReader: read, readOne |
| What to do | `read`:<br>1. Read through the repository, which uses BaseModel.forTenant so another tenant's setting is never returned.<br>2. Replace each secret reference by SecretMasker.maskOne before the object leaves the service.<br>3. A scan over the built answer fails when any value matches a secret pattern.<br>`readOne`:<br>1. Read the row of the tenant and the kind with TenantConnectorSettingRepository.findByKind; none: return nothing (not set up).<br>2. Return provider key, the non-secret settings and the secret reference names; the reference is never resolved here. |
| Depends on | TenantConnectorSettingRepository.findByTenant (ST-INT02-002-BE-03); SecretMasker.maskAll (ST-INT02-002-BE-06); BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) |
| Test first | Cases TC-INT02-002-J01. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/services/tenant-connector-settings-reader.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT02-002-J01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-002-BE-06 SecretMasker

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `libs/integrations/src/services/secret-masker.service.ts` (SensitiveFieldList, LogMasker). Test file: `libs/integrations/src/services/secret-masker.service.spec.ts`. |
| Classes and methods | SecretMasker: maskAll, maskOne |
| What to do | **Call ResponseMapper.map** (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) for control A02; do not rebuild it.<br>`maskAll`:<br>1. Walk a settings object; for each field the provider list marks as secret replace the value by 'set' or by the last 4 characters (suggested) and leave other fields as they are.<br>2. Walk nested values too, and also mask any text that looks like a key or token (long random strings).<br>`maskOne`:<br>1. Take the value and its field name.<br>2. Return 'set' or the last 4 characters only; never the value.<br>3. For a name on SensitiveFieldList the value is dropped. |
| Depends on | SensitiveFieldList (LLD-EPIC-PLT-01, ST-PLT01-011-BE-01); LogMasker.mask (LLD-EPIC-PLT-01, ST-PLT01-011-BE-02) |
| Test first | Cases TC-INT02-002-S04. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/services/secret-masker.service.ts` |
| OWASP | A02 · AC-SEC-INT02-X-06 · Secrets come back masked only; none in a response, log, failure record, test result or audit entry |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT02-002-S04). The security test TC-INT02-002-S04 of AC-SEC-INT02-X-06 passes, and `@owasp A02 AC-SEC-INT02-X-06` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-002-BE-07 ConnectorSettingsReadController

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `apps/admin-api/src/controllers/integrations/connector-settings-read.controller.ts` (RouteGuard, RequirePermission, PermissionResolver, NoStoreInterceptor). Test file: `apps/admin-api/src/controllers/integrations/connector-settings-read.controller.spec.ts`. |
| Classes and methods | ConnectorSettingsReadController: listProviders, read |
| What to do | **Call RouteGuard.canActivate** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01) for control A01; do not rebuild it.<br>**Call PermissionResolver.resolve** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-04) for control A01; do not rebuild it.<br>`listProviders`:<br>1. The permission is read from the store on every request (PermissionResolver.resolve), so a changed role applies on the next request.<br>2. Return ConnectorRegistry kinds with their providers (WhatsApp and loyalty available false).<br>`read`:<br>1. Refuse when the caller does not hold the permission connectors.manage (RouteGuard through the decorator; written audit refusal).<br>2. Call TenantConnectorSettingsReader.read.<br>3. Shape the answer with ConnectorSettingsTransformer.toView.<br>4. The answer carries the no-store header.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); TenantConnectorSettingsReader.read (ST-INT02-002-BE-05); ConnectorSettingsTransformer.toView (ST-INT02-002-BE-08); NoStoreInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-011-BE-05); PermissionResolver.resolve (LLD-EPIC-PLT-01, ST-PLT01-001-BE-04); ConnectorRegistry.providersFor (ST-INT02-001-BE-05) |
| Test first | Cases TC-INT02-002-C01, TC-INT02-002-C02, TC-INT02-002-P01, TC-INT02-002-S01, TC-INT02-002-S03. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/apps/admin-api/src/controllers/integrations/connector-settings-read.controller.ts` |
| OWASP | A01 · AC-SEC-INT02-X-01; AC-SEC-INT02-X-04 · Only the Tenant Administrator of the tenant may read or change connectors; refusal logged; New rights of the administrator apply on the next request |
| Identifiers in the path | Not applicable: the route has no identifier in its path (its values travel in the query or the body and are checked by the DTO). The route stays on the route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT02-002-C01, TC-INT02-002-C02, TC-INT02-002-P01, TC-INT02-002-S01, TC-INT02-002-S03). The security test TC-INT02-002-S01 of AC-SEC-INT02-X-01 passes, and `@owasp A01 AC-SEC-INT02-X-01` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-INT02-002-S03 of AC-SEC-INT02-X-04 passes, and `@owasp A01 AC-SEC-INT02-X-04` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-002-BE-08 ConnectorSettingsTransformer

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `apps/admin-api/src/transformer/connector-settings.transformer.ts` (ResponseMapper). Test file: `apps/admin-api/src/transformer/connector-settings.transformer.spec.ts`. |
| Classes and methods | ConnectorSettingsTransformer: toView, toProviderList |
| What to do | `toView`:<br>1. Return for each kind: kind, provider, the non-secret settings, the secret fields as 'set' or 'not set', last test result and time.<br>2. Pass the object through SecretMasker.maskAll as the last step, so that nothing can leave unmasked.<br>`toProviderList`: Return each kind with available (true or false), and its providers: key, name and the settings fields they need with their types; a secret field is marked secret. |
| Depends on | SecretMasker.maskAll (ST-INT02-002-BE-06) |
| Test first | Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. No case id of its own: it carries US-INT02-002. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/apps/admin-api/src/transformer/connector-settings.transformer.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-002-BE-09 ConnectorsTenancyProbe

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `tests/tenancy/connectors-tenancy.spec.ts` (TenancyProbe). Test file: `tests/tenancy/connectors-tenancy.spec.spec.ts`. |
| Classes and methods | ConnectorsTenancyProbe: crossTenantRead, crossTenantWrite |
| What to do | **Call TenancyProbe.crossTenantRead** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-18) for control A01; do not rebuild it.<br>`crossTenantRead`:<br>1. As the Tenant Administrator of tenant A read the settings, naming the kind of tenant B's row.<br>2. Expect nothing of B (A's own row or not set), never B's values.<br>`crossTenantWrite`:<br>1. As tenant A save and test a connector while naming tenant B in the body, the query and a header.<br>2. Expect the tenant to be A's, and no change in B's row. |
| Depends on | none (can start at once) |
| Test first | Cases TC-INT02-002-S02. This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/tests/tenancy/connectors-tenancy.spec.ts` |
| OWASP | A01 · AC-SEC-INT02-X-02 · A setting, import, layout or customer of another tenant is never returned or changed |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT02-002-S02). The security test TC-INT02-002-S02 of AC-SEC-INT02-X-02 passes, and `@owasp A01 AC-SEC-INT02-X-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-INT02-002-BE-01 | - | - | `migrations/YYYYMMDDHHmm_create_tenant_connector_setting.ts` | section 6, slice 2 |
| ST-INT02-002-BE-02 | - | - | `libs/integrations/src/models/tenant-connector-setting.model.ts` | section 6, slice 2 |
| ST-INT02-002-BE-03 | - | - | `libs/integrations/src/repositories/tenant-connector-setting/contract.ts` | section 6, slice 2 |
| ST-INT02-002-BE-04 | - | - | `libs/integrations/src/constants/integration-permissions.constant.ts` | section 6, slice 2 |
| ST-INT02-002-BE-05 | AC-US-INT02-002-01 | TC-INT02-002-J01 | `libs/integrations/src/services/tenant-connector-settings-reader.service.ts` | section 6, slice 2 |
| ST-INT02-002-BE-06 | AC-US-INT02-002-05 | TC-INT02-002-S04 | `libs/integrations/src/services/secret-masker.service.ts` | section 6, slice 2 |
| ST-INT02-002-BE-07 | AC-US-INT02-002-01, AC-US-INT02-002-02, AC-US-INT02-002-04 | TC-INT02-002-P01, TC-INT02-002-S01, TC-INT02-002-S03, TC-INT02-002-C01, TC-INT02-002-C02 | `apps/admin-api/src/controllers/integrations/connector-settings-read.controller.ts` | section 6, slice 2 |
| ST-INT02-002-BE-08 | - | - | `apps/admin-api/src/transformer/connector-settings.transformer.ts` | section 6, slice 2 |
| ST-INT02-002-BE-09 | AC-US-INT02-002-03 | TC-INT02-002-S02 | `tests/tenancy/connectors-tenancy.spec.ts` | section 6, slice 2 |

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
| TBD-INT02-C01/TBD-INT02-C02 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md, the story and the pseudo-code. |
