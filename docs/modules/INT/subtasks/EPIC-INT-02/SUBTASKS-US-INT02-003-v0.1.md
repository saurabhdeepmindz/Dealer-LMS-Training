# Sub-tasks · US-INT02-003 Tenant Administrator chooses a provider and saves the settings of a connector

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-INT02-003** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-INT02-003 Tenant Administrator chooses a provider and saves the settings of a connector |
| Epic | EPIC-INT-02 (Connector framework and customer ID file import) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md, slice 3; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 6 |
| Acceptance criteria | 13 (6 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-INT02-C03 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-INT02-003-01 | AC-INT02-X-03 | Given a Tenant Administrator of tenant A, when they choose a provider for a kind from the platform list and save valid settings, then tenant A uses that provider for that kind, the choice is stored for tenant A only and an audit entry records who, what and when (no operation in the contract: P-1). | TC-INT02-003-J01 | TC-INT02-003-P01 | ST-INT02-003-BE-01, ST-INT02-003-BE-05 |
| AC-US-INT02-003-02 | AC-INT02-X-04 | Given a Tenant Administrator, when they choose their own text message or WhatsApp provider and give its settings, then the platform accepts it for that tenant only, and other tenants are not affected. | TC-INT02-003-J02 | TC-INT02-003-P02 | ST-INT02-003-BE-01, ST-INT02-003-BE-05 |
| AC-US-INT02-003-03 | AC-INT02-X-05 | Given a tenant that changes its provider for a kind, when the change is saved, then the next call uses the new provider, the old provider's secret is no longer used, and no programme data (customers, progress, results) changes. | TC-INT02-003-J03 | TC-INT02-003-P03 | ST-INT02-003-BE-01, ST-INT02-003-BE-05 |
| AC-US-INT02-003-04 | AC-INT02-X-06 | Given a provider that is not on the platform list and not allowed as the tenant's own for that kind, when it is chosen, then it is refused with the standard error and nothing is saved. | TC-INT02-003-J04 | TC-INT02-003-P04 | ST-INT02-003-BE-01, ST-INT02-003-BE-05 |
| AC-US-INT02-003-05 | AC-INT02-X-07 | Given a required setting is missing or has a wrong format (for example an empty key or a malformed address), when the settings are saved, then the request is refused with the standard error naming the field and nothing is saved. | TC-INT02-003-J05 | TC-INT02-003-P05 | ST-INT02-003-BE-01, ST-INT02-003-BE-05 |
| AC-US-INT02-003-06 | AC-INT02-X-10 | Given a tenant that chooses WhatsApp or loyalty before those connectors are built, when the choice is saved, then it is refused with the message that the connector is not yet available, and the tenant keeps its other connectors. | TC-INT02-003-J06 | TC-INT02-003-P06 | ST-INT02-003-BE-01, ST-INT02-003-BE-05 |
| AC-US-INT02-003-07 | AC-INT02-X-13 | Given a Tenant Administrator edits connector settings, when they leave a secret field empty, then the stored secret is kept; when they send a new value, then it replaces the old one and the old one is no longer used. | TC-INT02-003-J07 | TC-INT02-003-P07 | ST-INT02-003-BE-01, ST-INT02-003-BE-05 |
| AC-US-INT02-003-08 | AC-SEC-INT02-X-10 | Given a request that sends connector settings or a file layout with a wrong type, length, format or range in a field, when it is sent, then it is refused with the standard error naming the field and nothing is saved. | TC-INT02-003-S01 (security) | - | ST-INT02-003-BE-02 |
| AC-US-INT02-003-09 | AC-SEC-INT02-X-16 | Given a file sent twice or a Test or save pressed twice, when the second arrives with the same key, then it has no second effect. | TC-INT02-003-S02 (security) | - | ST-INT02-003-BE-01 |
| AC-US-INT02-003-10 | AC-SEC-INT02-X-19 | Given an import has several writes, when a step fails, then every earlier write of that import is undone and the caller gets the standard error; the connector settings save and its secret write are also one action, and if the secret cannot be stored the setting is not saved. | TC-INT02-003-S03 (security) | - | ST-INT02-003-BE-01 |
| AC-US-INT02-003-11 | AC-SEC-INT02-X-21 | Given a setting that holds an address (for example a provider address or a file transfer address), when the platform would call it, then only addresses on the platform's own provider list or configured allow list are called, and an address of an internal service or a private network is refused. | TC-INT02-003-S04 (security) | - | ST-INT02-003-BE-04 |
| AC-US-INT02-003-12 | AC-SEC-INT02-X-26 | Given a connector change, a secret change, a Test, an import start, an import end or a refused call, when it happens, then an audit entry is written with who, what, tenant, when and result, and it contains no secret and no customer value. | TC-INT02-003-S05 (security) | - | ST-INT02-003-BE-06 |
| AC-US-INT02-003-13 | AC-SEC-INT02-X-27 | Given an entry of the audit log, when a past entry is changed or removed, then the change is detected. | TC-INT02-003-S06 (security) | - | ST-INT02-003-BE-06 |

| Contract | Contract check | Card |
|---|---|---|
| TBD-INT02-C03 | TC-INT02-003-C03 | ST-INT02-003-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AddressAllowList | ST-PLT01-016-BE-02 | ST-INT02-003-BE-04 |
| AuditChainVerifier | ST-PLT01-012-BE-05 | ST-INT02-003-BE-06 |
| AuditWriter | ST-PLT01-012-BE-01 | ST-INT02-003-BE-06 |
| IdempotencyInterceptor | ST-PLT01-005-BE-03 | ST-INT02-003-BE-01 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-INT02-003-BE-01 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-INT02-003-BE-02 |
| TransactionHelper | ST-PLT01-006-BE-01 | ST-INT02-003-BE-05 |
| ValidationFailedException | ST-PLT01-002-BE-07 | ST-INT02-003-BE-03 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| ProviderNotAllowedException | ST-INT02-001-BE-08 | ST-INT02-003-BE-05 |
| ConnectorNotAvailableException | ST-INT02-001-BE-09 | ST-INT02-003-BE-05 |
| TenantConnectorSettingRepository | ST-INT02-002-BE-03 | ST-INT02-003-BE-05 |
| SecretMasker | ST-INT02-002-BE-06 | ST-INT02-003-BE-06 |
| ConnectorSettingsTransformer | ST-INT02-002-BE-08 | ST-INT02-003-BE-01 |
| ConnectorSecretStore | ST-INT02-004-BE-03 | ST-INT02-003-BE-05 |

## 4. Work order (test first)

Start with card ST-INT02-003-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-INT02-003-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-INT02-003-BE-03 | supporting unit test | ConnectorSettingsSchema: validate, stripLineBreaks |
| 2 | ST-INT02-003-BE-04 | TC-INT02-003-S04 | ConnectorAddressRules: assertAllowed |
| 3 | ST-INT02-003-BE-05 | TC-INT02-003-J01, TC-INT02-003-J02, TC-INT02-003-J03, TC-INT02-003-J04, TC-INT02-003-J05, TC-INT02-003-J06, TC-INT02-003-J07 | TenantConnectorSettingsWriter: save, assertProviderAllowed |
| 4 | ST-INT02-003-BE-06 | TC-INT02-003-S05, TC-INT02-003-S06 | IntegrationAuditRecorder: record |
| 5 | ST-INT02-003-BE-02 | TC-INT02-003-S01 | SaveConnectorSettingsDto: schema |
| 6 | ST-INT02-003-BE-01 | TC-INT02-003-P01, TC-INT02-003-P02, TC-INT02-003-P03, TC-INT02-003-P04, TC-INT02-003-P05, TC-INT02-003-P06, TC-INT02-003-P07, TC-INT02-003-S02, TC-INT02-003-S03, TC-INT02-003-C03 | ConnectorSettingsSaveController: save |

## 5. The sub-tasks

### ST-INT02-003-BE-01 ConnectorSettingsSaveController

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `apps/admin-api/src/controllers/integrations/connector-settings-save.controller.ts` (RouteGuard, RequirePermission, IdempotencyInterceptor, StrictValidationPipe). Test file: `apps/admin-api/src/controllers/integrations/connector-settings-save.controller.spec.ts`. |
| Classes and methods | ConnectorSettingsSaveController: save |
| What to do | `save`:<br>1. Refuse without the permission (RouteGuard).<br>2. A repeat with the same Idempotency-Key returns the first result with no second effect (IdempotencyInterceptor); a repeat with another body is 409.<br>3. Validate the body with SaveConnectorSettingsDto.<br>4. Call TenantConnectorSettingsWriter.save.<br>5. Return the settings through ConnectorSettingsTransformer.toView (secrets masked).<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); TenantConnectorSettingsWriter.save (ST-INT02-003-BE-05); SaveConnectorSettingsDto (ST-INT02-003-BE-02); ConnectorSettingsTransformer.toView (ST-INT02-002-BE-08) |
| Test first | Cases TC-INT02-003-C03, TC-INT02-003-P01, TC-INT02-003-P02, TC-INT02-003-P03, TC-INT02-003-P04, TC-INT02-003-P05, TC-INT02-003-P06, TC-INT02-003-P07, TC-INT02-003-S02, TC-INT02-003-S03. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/apps/admin-api/src/controllers/integrations/connector-settings-save.controller.ts` |
| OWASP | A04 · AC-SEC-INT02-X-16; AC-SEC-INT02-X-19 · A file, Test or save sent twice with the same key has no second effect; All writes of an import (and the settings save with its secret write) are one action; a failure undoes all |
| Identifiers in the path | Not applicable: the route has no identifier in its path (its values travel in the query or the body and are checked by the DTO). The route stays on the route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT02-003-C03, TC-INT02-003-P01, TC-INT02-003-P02, TC-INT02-003-P03, TC-INT02-003-P04, TC-INT02-003-P05, TC-INT02-003-P06, TC-INT02-003-P07, TC-INT02-003-S02, TC-INT02-003-S03). The security test TC-INT02-003-S02 of AC-SEC-INT02-X-16 passes, and `@owasp A04 AC-SEC-INT02-X-16` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-INT02-003-S03 of AC-SEC-INT02-X-19 passes, and `@owasp A04 AC-SEC-INT02-X-19` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-003-BE-02 SaveConnectorSettingsDto

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `apps/admin-api/src/dtos/integrations/save-connector-settings.dto.ts` (StrictValidationPipe, ValidationFailedException). Test file: `apps/admin-api/src/dtos/integrations/save-connector-settings.dto.spec.ts`. |
| Classes and methods | SaveConnectorSettingsDto: schema |
| What to do | **Call StrictValidationPipe.transform** (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) for control A03; do not rebuild it.<br>`schema`:<br>1. kind: one of the four stored words; providerKey: text of at most 60 characters from letters, digits and hyphens.<br>2. settings: an object whose fields are the ones the provider lists; each by type, length and format (ConnectorSettingsSchema checks the provider-specific part).<br>3. secrets: an object of secret field name to new value; an empty value means keep the stored secret.<br>4. Unknown fields are refused by StrictValidationPipe; no tenant id is accepted. |
| Depends on | ConnectorSettingsSchema (ST-INT02-003-BE-03); StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Cases TC-INT02-003-S01. Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/apps/admin-api/src/dtos/integrations/save-connector-settings.dto.ts` |
| OWASP | A03 · AC-SEC-INT02-X-10 · Settings and layouts with a wrong type, length, format or range are refused naming the field |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT02-003-S01). The security test TC-INT02-003-S01 of AC-SEC-INT02-X-10 passes, and `@owasp A03 AC-SEC-INT02-X-10` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-003-BE-03 ConnectorSettingsSchema

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/integrations/src/policies/connector-settings-schema.policy.ts` (SafeHeaderValue, ValidationFailedException). Test file: `libs/integrations/src/policies/connector-settings-schema.policy.spec.ts`. |
| Classes and methods | ConnectorSettingsSchema: validate, stripLineBreaks |
| What to do | `validate`:<br>1. Read the field list of the provider from the catalogue: name, type, required, maximum length, format.<br>2. Check each value present: required fields not empty, type, length and format (an address is a valid https address; a sender id is letters and digits).<br>3. Return the list of failed fields with the reason; the caller throws ValidationFailedException with it, so that every wrong field is named at once.<br>`stripLineBreaks`: Remove carriage returns and line feeds from every text value before it is stored or logged, so that a value cannot forge a log line. |
| Depends on | ValidationFailedException (LLD-EPIC-PLT-01, ST-PLT01-002-BE-07) |
| Test first | Unit test: each rule at its limit, one below and one above. No case id of its own: it carries US-INT02-003. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/policies/connector-settings-schema.policy.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-003-BE-04 ConnectorAddressRules

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/integrations/src/policies/connector-address-rules.policy.ts` (AddressAllowList, OutsideAddresses). Test file: `libs/integrations/src/policies/connector-address-rules.policy.spec.ts`. |
| Classes and methods | ConnectorAddressRules: assertAllowed |
| What to do | **Call AddressAllowList.assertAllowed** (LLD-EPIC-PLT-01, ST-PLT01-016-BE-02) for control A10; do not rebuild it.<br>`assertAllowed`:<br>1. Take every setting that holds an address (provider address, file transfer address).<br>2. Accept it only when it is on the platform's provider list or on the configured allow list (AddressAllowList.assertAllowed) and it is a public https address.<br>3. Refuse an address of an internal service or a private network (TenantAddressPolicy-style check) with 422 naming the field. |
| Depends on | AddressAllowList.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-016-BE-02) |
| Test first | Cases TC-INT02-003-S04. Unit test: each rule at its limit, one below and one above. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/policies/connector-address-rules.policy.ts` |
| OWASP | A10 · AC-SEC-INT02-X-21 · Only addresses on the provider list or the configured allow list are called |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT02-003-S04). The security test TC-INT02-003-S04 of AC-SEC-INT02-X-21 passes, and `@owasp A10 AC-SEC-INT02-X-21` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-003-BE-05 TenantConnectorSettingsWriter

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `libs/integrations/src/services/tenant-connector-settings-writer.service.ts` (TransactionHelper, TenantContext). Test file: `libs/integrations/src/services/tenant-connector-settings-writer.service.spec.ts`. |
| Classes and methods | TenantConnectorSettingsWriter: save, assertProviderAllowed |
| What to do | `save`:<br>1. assertProviderAllowed: the provider key is on the platform list or an allowed own provider for the kind; WhatsApp and loyalty are refused in the MVP (ConnectorNotAvailableException).<br>2. ConnectorSettingsSchema.validate each setting (presence, type, length, format; line breaks removed).<br>3. ConnectorAddressRules.assertAllowed for any address in the settings (internal and private addresses refused).<br>4. TransactionHelper.run: ConnectorSecretStore.put for each secret, then upsert of the choice, the non-secret values and the references. If the secret write fails the whole action is undone and the old setting stays.<br>5. IntegrationAuditRecorder.record (no secret).<br>6. Return the saved view.<br>`assertProviderAllowed`:<br>1. Take kind and providerKey; refuse a kind that is later phase (WhatsApp, loyalty) with ConnectorNotAvailableException (409, 'not yet available').<br>2. Accept the provider when it is on the platform list for the kind, or an allowed own provider type of the tenant (text message or WhatsApp own provider); otherwise throw ProviderNotAllowedException (422). |
| Depends on | ConnectorSettingsSchema.validate (ST-INT02-003-BE-03); ConnectorAddressRules.assertAllowed (ST-INT02-003-BE-04); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); ConnectorSecretStore.put (ST-INT02-004-BE-03); TenantConnectorSettingRepository.upsert (ST-INT02-002-BE-03); IntegrationAuditRecorder.record (ST-INT02-003-BE-06); ConnectorNotAvailableException (ST-INT02-001-BE-09); ProviderNotAllowedException (ST-INT02-001-BE-08) |
| Test first | Cases TC-INT02-003-J01, TC-INT02-003-J02, TC-INT02-003-J03, TC-INT02-003-J04, TC-INT02-003-J05, TC-INT02-003-J06, TC-INT02-003-J07. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/services/tenant-connector-settings-writer.service.ts` |
| Rollback test | Make the second write fail and show that the first is undone (one transaction); a supporting test that carries US-INT02-003. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT02-003-J01, TC-INT02-003-J02, TC-INT02-003-J03, TC-INT02-003-J04, TC-INT02-003-J05, TC-INT02-003-J06, TC-INT02-003-J07). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-003-BE-06 IntegrationAuditRecorder

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/integrations/src/services/integration-audit-recorder.service.ts` (AuditWriter, AuditChainVerifier, AuditContextBuilder, SecurityEventEmitter). Test file: `libs/integrations/src/services/integration-audit-recorder.service.spec.ts`. |
| Classes and methods | IntegrationAuditRecorder: record |
| What to do | **Call AuditWriter.record** (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01) for control A09; do not rebuild it.<br>**Call AuditChainVerifier.verify** (LLD-EPIC-PLT-01, ST-PLT01-012-BE-05) for control A09; do not rebuild it.<br>`record`:<br>1. SecretMasker.maskAll over the change.<br>2. AuditWriter.record (who, what, tenant, when, result) in the same transaction as the change.<br>3. A later change or removal of an entry is found by AuditChainVerifier.verify. |
| Depends on | SecretMasker.maskAll (ST-INT02-002-BE-06); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); AuditChainVerifier.verify (LLD-EPIC-PLT-01, ST-PLT01-012-BE-05) |
| Test first | Cases TC-INT02-003-S05, TC-INT02-003-S06. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/services/integration-audit-recorder.service.ts` |
| OWASP | A09 · AC-SEC-INT02-X-26; AC-SEC-INT02-X-27 · Audit entry for a connector or secret change, Test, import start or end, refused call; no secret, no customer data; A change or removal of a past audit entry is detected |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT02-003-S05, TC-INT02-003-S06). The security test TC-INT02-003-S05 of AC-SEC-INT02-X-26 passes, and `@owasp A09 AC-SEC-INT02-X-26` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-INT02-003-S06 of AC-SEC-INT02-X-27 passes, and `@owasp A09 AC-SEC-INT02-X-27` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-INT02-003-BE-01 | AC-US-INT02-003-01, AC-US-INT02-003-02, AC-US-INT02-003-03, AC-US-INT02-003-04, AC-US-INT02-003-05, AC-US-INT02-003-06, AC-US-INT02-003-07, AC-US-INT02-003-09, AC-US-INT02-003-10 | TC-INT02-003-P01, TC-INT02-003-P02, TC-INT02-003-P03, TC-INT02-003-P04, TC-INT02-003-P05, TC-INT02-003-P06, TC-INT02-003-P07, TC-INT02-003-S02, TC-INT02-003-S03, TC-INT02-003-C03 | `apps/admin-api/src/controllers/integrations/connector-settings-save.controller.ts` | section 6, slice 3 |
| ST-INT02-003-BE-02 | AC-US-INT02-003-08 | TC-INT02-003-S01 | `apps/admin-api/src/dtos/integrations/save-connector-settings.dto.ts` | section 6, slice 3 |
| ST-INT02-003-BE-03 | - | - | `libs/integrations/src/policies/connector-settings-schema.policy.ts` | section 6, slice 3 |
| ST-INT02-003-BE-04 | AC-US-INT02-003-11 | TC-INT02-003-S04 | `libs/integrations/src/policies/connector-address-rules.policy.ts` | section 6, slice 3 |
| ST-INT02-003-BE-05 | AC-US-INT02-003-01, AC-US-INT02-003-02, AC-US-INT02-003-03, AC-US-INT02-003-04, AC-US-INT02-003-05, AC-US-INT02-003-06, AC-US-INT02-003-07 | TC-INT02-003-J01, TC-INT02-003-J02, TC-INT02-003-J03, TC-INT02-003-J04, TC-INT02-003-J05, TC-INT02-003-J06, TC-INT02-003-J07 | `libs/integrations/src/services/tenant-connector-settings-writer.service.ts` | section 6, slice 3 |
| ST-INT02-003-BE-06 | AC-US-INT02-003-12, AC-US-INT02-003-13 | TC-INT02-003-S05, TC-INT02-003-S06 | `libs/integrations/src/services/integration-audit-recorder.service.ts` | section 6, slice 3 |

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
| TBD-INT02-C03 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md, the story and the pseudo-code. |
