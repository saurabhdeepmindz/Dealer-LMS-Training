# Sub-tasks · US-INT02-001 Platform defines one standard connector per kind and uses the tenant's chosen one (MVP: text message, speech and answer)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-INT02-001** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-INT02-001 Platform defines one standard connector per kind and uses the tenant's chosen one (MVP: text message, speech and answer) |
| Epic | EPIC-INT-02 (Connector framework and customer ID file import) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md, slice 1; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 10 |
| Acceptance criteria | 7 (1 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-INT02-C03 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-INT02-001-01 | AC-INT02-X-01 | Given the platform, when a connector kind is listed, then there is one standard connector for each of text message, WhatsApp, loyalty points and speech and answer engine, and a service is always called through that connector and never directly (no operation for this in the contract: see P-1). | TC-INT02-001-J01 | TC-INT02-001-P01 | ST-INT02-001-IN-01 |
| AC-US-INT02-001-02 | AC-INT02-X-02 | Given a provider that the platform offers for a kind, when it is added to the list, then a tenant can choose it for that kind without any change to the programme itself. | TC-INT02-001-J02 | TC-INT02-001-P02 | ST-INT02-001-IN-01 |
| AC-US-INT02-001-03 | AC-INT02-X-05 | Given a tenant that changes its provider for a kind, when the change is saved, then the next call uses the new provider, the old provider's secret is no longer used, and no programme data (customers, progress, results) changes. | TC-INT02-001-J03 | TC-INT02-001-P03 | ST-INT02-001-IN-01 |
| AC-US-INT02-001-04 | AC-INT02-X-08 | Given a tenant that has chosen no connector for a kind, when a feature needs that kind, then the feature reports that the service is not set up and the rest of the programme keeps working. | TC-INT02-001-J04 | TC-INT02-001-P04 | ST-INT02-001-IN-01 |
| AC-US-INT02-001-05 | AC-INT02-X-09 | Given a tenant that has chosen the tenant's WhatsApp channel or the tenant's loyalty system, when the connector is later built, then it fits the standard connector of its kind without a change to the standard (the two are the first WhatsApp and loyalty connectors). | TC-INT02-001-J05 | TC-INT02-001-P05 | ST-INT02-001-IN-01 |
| AC-US-INT02-001-06 | AC-INT02-X-23 | Given the MVP, when the platform is released, then the text message connector for one-time codes and the speech and answer connectors work for a tenant, and the WhatsApp and loyalty connectors are not offered. | TC-INT02-001-J06 | TC-INT02-001-P06 | ST-INT02-001-IN-01 |
| AC-US-INT02-001-07 | AC-SEC-INT02-X-20 | Given a check inside a connector or import guard fails (permission lookup or token check), when the request is handled, then it is refused and never allowed. | TC-INT02-001-S01 (security) | - | ST-INT02-001-BE-06 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| FailClosedRunner | ST-PLT01-007-BE-04 | ST-INT02-001-BE-06 |
| TenantContext | ST-PLT01-001-BE-09 | ST-INT02-001-BE-06 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| TenantConnectorSettingRepository | ST-INT02-002-BE-03 | ST-INT02-001-BE-06 |
| TenantConnectorSettingsReader | ST-INT02-002-BE-05 | ST-INT02-001-BE-01 |

## 4. Work order (test first)

Start with card ST-INT02-001-IN-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-INT02-001-IN-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-INT02-001-BE-02 | supporting unit test | ConnectorCatalogConfig: list, limits |
| 2 | ST-INT02-001-BE-07 | supporting unit test | ConnectorNotSetUpException: (409 CONNECTOR_NOT_SET_UP) |
| 3 | ST-INT02-001-BE-08 | supporting unit test | ProviderNotAllowedException: (422 PROVIDER_NOT_ALLOWED) |
| 4 | ST-INT02-001-BE-09 | supporting unit test | ConnectorNotAvailableException: (422 CONNECTOR_NOT_AVAILABLE, later-phase kind) |
| 5 | ST-INT02-001-BE-01 | supporting unit test | IntegrationsModule: register |
| 6 | ST-INT02-001-BE-03 | supporting unit test | ConnectorKind: (enum: text message, speech and answer, whatsapp, loyalty) |
| 7 | ST-INT02-001-BE-04 | supporting unit test | ProviderAdapter: check |
| 8 | ST-INT02-001-BE-05 | supporting unit test | ConnectorRegistry: kinds, providersFor, isAvailable |
| 9 | ST-INT02-001-BE-06 | TC-INT02-001-S01 | ConnectorFactory: forTenant, notSetUp |
| 10 | ST-INT02-001-IN-01 | TC-INT02-001-J01, TC-INT02-001-P01, TC-INT02-001-J02, TC-INT02-001-P02, TC-INT02-001-J03, TC-INT02-001-P03, TC-INT02-001-J04, TC-INT02-001-P04, TC-INT02-001-J05, TC-INT02-001-P05, TC-INT02-001-J06, TC-INT02-001-P06 | StructureConfigEntry: addLibrary |

## 5. The sub-tasks

### ST-INT02-001-IN-01 StructureConfigEntry

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `structure.config.json` (-). Test file: `structure.config.spec.ts`. |
| Classes and methods | StructureConfigEntry: addLibrary |
| What to do | `addLibrary`:<br>1. Add libs/integrations to structure.config.json as a technical library that may import common, security, database, audit, messaging and infrastructure and may not import the domain libraries.<br>2. Run the structure check; it must pass before any class of this epic is added.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | none (can start at once) |
| Test first | Cases TC-INT02-001-J01, TC-INT02-001-J02, TC-INT02-001-J03, TC-INT02-001-J04, TC-INT02-001-J05, TC-INT02-001-J06, TC-INT02-001-P01, TC-INT02-001-P02, TC-INT02-001-P03, TC-INT02-001-P04, TC-INT02-001-P05, TC-INT02-001-P06. Unit test beside the file. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/structure.config.json` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT02-001-J01, TC-INT02-001-J02, TC-INT02-001-J03, TC-INT02-001-J04, TC-INT02-001-J05, TC-INT02-001-J06, TC-INT02-001-P01, TC-INT02-001-P02, TC-INT02-001-P03, TC-INT02-001-P04, TC-INT02-001-P05, TC-INT02-001-P06). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-001-BE-01 IntegrationsModule

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/integrations/src/module.ts` (-). Test file: `libs/integrations/src/module.spec.ts`. |
| Classes and methods | IntegrationsModule: register |
| What to do | `register`:<br>1. Provide ConnectorRegistry, ConnectorFactory, TenantConnectorSettingsReader and the adapters of the library; export the registry and the factory only.<br>2. Bind the stand-in adapters in test mode and the real adapters elsewhere; the choice is by environment setting, never by an if on a tenant name. |
| Depends on | ConnectorRegistry (ST-INT02-001-BE-05); ConnectorFactory (ST-INT02-001-BE-06); TenantConnectorSettingsReader (ST-INT02-002-BE-05) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-INT02-001. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/module.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-001-BE-02 ConnectorCatalogConfig

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `config/connectors.ts` (OutsideAddresses, SecurityConfig). Test file: `config/connectors.spec.ts`. |
| Classes and methods | ConnectorCatalogConfig: list, limits |
| What to do | `list`:<br>1. Return the kinds: text message, speech and answer (both available in the MVP), WhatsApp and loyalty points (listed, not available until the later phase).<br>2. For each kind list its providers: the platform's own ones and the kinds of own provider a tenant may add.<br>`limits`: Return the time limit of one provider call (10 seconds), the number of retries (3), the test limit (5 a minute for each tenant and kind) and the breaker values: open after 5 failures in 1 minute, stay open 30 seconds (the last two suggested). |
| Depends on | none (can start at once) |
| Test first | Unit test: values are read from settings, the defaults hold, a missing or bad value stops the start-up. No case id of its own: it carries US-INT02-001. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/config/connectors.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-001-BE-03 ConnectorKind

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/integrations/src/enums/connector-kind.enum.ts` (-). Test file: `libs/integrations/src/enums/connector-kind.enum.spec.ts`. |
| Classes and methods | ConnectorKind: (enum: text message, speech and answer, whatsapp, loyalty) |
| What to do | 1. Named in the LLD: enum: text message, speech and answer, whatsapp, loyalty<br>2. Declare text_message, speech_answer, whatsapp and loyalty as the stored words; the language-model connector is part of speech_answer (P-12).<br>3. Add isLaterPhase(kind): true for whatsapp and loyalty. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-INT02-001. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/enums/connector-kind.enum.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-001-BE-04 ProviderAdapter

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/integrations/src/interfaces/provider-adapter.interface.ts` (-). Test file: `libs/integrations/src/interfaces/provider-adapter.interface.spec.ts`. |
| Classes and methods | ProviderAdapter: check |
| What to do | `check`:<br>1. Input: the tenant's saved settings and a time limit. Answer: pass, or fail with a safe reason such as 'login refused' or 'no answer'.<br>2. Never sends a customer message and never returns a secret or a provider text as it is. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-INT02-001. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/interfaces/provider-adapter.interface.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-001-BE-05 ConnectorRegistry

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/integrations/src/services/connector-registry.service.ts` (-). Test file: `libs/integrations/src/services/connector-registry.service.spec.ts`. |
| Classes and methods | ConnectorRegistry: kinds, providersFor, isAvailable |
| What to do | `kinds`: Return the four kinds from ConnectorCatalogConfig.list with their state: available or not yet available.<br>`providersFor`: Read the provider list of ConnectorCatalogConfig for the kind; mark available false for WhatsApp and loyalty in the MVP.<br>`isAvailable`:<br>1. Return true for a kind that is available in the MVP (text message, speech and answer); false for WhatsApp and loyalty.<br>2. An unknown kind is false, never an error. |
| Depends on | ConnectorCatalogConfig.list (ST-INT02-001-BE-02) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-INT02-001. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/services/connector-registry.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-001-BE-06 ConnectorFactory

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `libs/integrations/src/services/connector-factory.service.ts` (FailClosedRunner, TenantContext). Test file: `libs/integrations/src/services/connector-factory.service.spec.ts`. |
| Classes and methods | ConnectorFactory: forTenant, notSetUp |
| What to do | **Call FailClosedRunner.run** (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04) for control A04; do not rebuild it.<br>`forTenant`:<br>1. Read the tenant with TenantContext.requireTenant.<br>2. Read the tenant's setting for the kind (TenantConnectorSettingRepository.findByKind).<br>3. When none: throw ConnectorNotSetUpException so the feature says 'not set up' and the programme keeps working.<br>4. When the kind is later phase (WhatsApp, loyalty): throw ConnectorNotAvailableException.<br>5. Ask ConnectorRegistry.find for the adapter of the provider key.<br>6. Every step runs inside FailClosedRunner.run: if the lookup or the check cannot decide, the answer is refuse, never allow.<br>`notSetUp`:<br>1. Build the answer 'service not set up' for a kind the tenant has not chosen: kind and a safe message.<br>2. The calling feature shows its own wording; the rest of the programme goes on. |
| Depends on | TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); FailClosedRunner.run (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04); TenantConnectorSettingRepository.findByKind (ST-INT02-002-BE-03); ConnectorRegistry.providersFor (ST-INT02-001-BE-05); ConnectorNotSetUpException (ST-INT02-001-BE-07); ConnectorNotAvailableException (ST-INT02-001-BE-09) |
| Test first | Cases TC-INT02-001-S01. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/services/connector-factory.service.ts` |
| OWASP | A04 · AC-SEC-INT02-X-20 · A failed check inside a connector or import guard means refuse |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT02-001-S01). The security test TC-INT02-001-S01 of AC-SEC-INT02-X-20 passes, and `@owasp A04 AC-SEC-INT02-X-20` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-001-BE-07 ConnectorNotSetUpException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/integrations/src/errors/connector-not-set-up.exception.ts` (BaseException). Test file: `libs/integrations/src/errors/connector-not-set-up.exception.spec.ts`. |
| Classes and methods | ConnectorNotSetUpException: (409 CONNECTOR_NOT_SET_UP) |
| What to do | 1. Named in the LLD: 409 CONNECTOR_NOT_SET_UP<br>2. Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-INT02-001. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/errors/connector-not-set-up.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-001-BE-08 ProviderNotAllowedException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/integrations/src/errors/provider-not-allowed.exception.ts` (BaseException). Test file: `libs/integrations/src/errors/provider-not-allowed.exception.spec.ts`. |
| Classes and methods | ProviderNotAllowedException: (422 PROVIDER_NOT_ALLOWED) |
| What to do | 1. Named in the LLD: 422 PROVIDER_NOT_ALLOWED<br>2. Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-INT02-001. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/errors/provider-not-allowed.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-001-BE-09 ConnectorNotAvailableException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/integrations/src/errors/connector-not-available.exception.ts` (BaseException). Test file: `libs/integrations/src/errors/connector-not-available.exception.spec.ts`. |
| Classes and methods | ConnectorNotAvailableException: (422 CONNECTOR_NOT_AVAILABLE, later-phase kind) |
| What to do | 1. Named in the LLD: 422 CONNECTOR_NOT_AVAILABLE, later-phase kind<br>2. Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-INT02-001. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/errors/connector-not-available.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-INT02-001-IN-01 | AC-US-INT02-001-01, AC-US-INT02-001-02, AC-US-INT02-001-03, AC-US-INT02-001-04, AC-US-INT02-001-05, AC-US-INT02-001-06 | TC-INT02-001-J01, TC-INT02-001-P01, TC-INT02-001-J02, TC-INT02-001-P02, TC-INT02-001-J03, TC-INT02-001-P03, TC-INT02-001-J04, TC-INT02-001-P04, TC-INT02-001-J05, TC-INT02-001-P05, TC-INT02-001-J06, TC-INT02-001-P06 | `structure.config.json` | section 6, slice 1 |
| ST-INT02-001-BE-01 | - | - | `libs/integrations/src/module.ts` | section 6, slice 1 |
| ST-INT02-001-BE-02 | - | - | `config/connectors.ts` | section 6, slice 1 |
| ST-INT02-001-BE-03 | - | - | `libs/integrations/src/enums/connector-kind.enum.ts` | section 6, slice 1 |
| ST-INT02-001-BE-04 | - | - | `libs/integrations/src/interfaces/provider-adapter.interface.ts` | section 6, slice 1 |
| ST-INT02-001-BE-05 | - | - | `libs/integrations/src/services/connector-registry.service.ts` | section 6, slice 1 |
| ST-INT02-001-BE-06 | AC-US-INT02-001-07 | TC-INT02-001-S01 | `libs/integrations/src/services/connector-factory.service.ts` | section 6, slice 1 |
| ST-INT02-001-BE-07 | - | - | `libs/integrations/src/errors/connector-not-set-up.exception.ts` | section 6, slice 1 |
| ST-INT02-001-BE-08 | - | - | `libs/integrations/src/errors/provider-not-allowed.exception.ts` | section 6, slice 1 |
| ST-INT02-001-BE-09 | - | - | `libs/integrations/src/errors/connector-not-available.exception.ts` | section 6, slice 1 |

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
