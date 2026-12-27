# Sub-tasks · US-INT02-004 Connector secrets live in the secrets store and never appear anywhere else

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-INT02-004** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-INT02-004 Connector secrets live in the secrets store and never appear anywhere else |
| Epic | EPIC-INT-02 (Connector framework and customer ID file import) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md, slice 4; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 4 |
| Acceptance criteria | 4 (3 security) |
| Contracts | none (internal story) |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-INT02-004-01 | AC-INT02-X-11 | Given connector settings are saved, when they are stored, then the secret values (keys, tokens, passwords) go to the secrets store under the tenant's own path, and the platform database keeps only a reference and the non-secret choice. | TC-INT02-004-J01 | TC-INT02-004-P01 | ST-INT02-004-BE-01 |
| AC-US-INT02-004-02 | AC-SEC-INT02-X-05 | Given stored connector secrets, when the storage settings are read, then the secrets store is encrypted with a key service and each tenant's secrets are under its own path that another tenant's service role cannot read. | TC-INT02-004-S01 (security) | - | ST-INT02-004-BE-03 |
| AC-US-INT02-004-03 | AC-SEC-INT02-X-06 | Given a response, a log line, a failure record, a test result or an audit entry of a connector, when it is produced, then no provider key, token, password or one-time code appears in it, and the settings call returns each secret only in masked form. | TC-INT02-004-S02 (security) | - | ST-INT02-004-BE-01 |
| AC-US-INT02-004-04 | AC-SEC-INT02-X-07 | Given the repository, the build images, the test data and the logs, when they are scanned, then no real provider key, token or password is found; tests use fake values and each environment reads its own settings. | TC-INT02-004-S03 (security) | - | ST-INT02-004-BE-04 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| KeyServicePort | ST-PLT01-008-BE-04 | ST-INT02-004-BE-03 |
| MaskedLogger | ST-PLT01-011-BE-03 | ST-INT02-004-BE-04 |
| PipelineGates | ST-PLT01-015-IN-01 | ST-INT02-004-BE-04 |
| TenantContext | ST-PLT01-001-BE-09 | ST-INT02-004-BE-02, ST-INT02-004-BE-03 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| ConnectorTestService | ST-INT02-005-BE-03 | ST-INT02-004-BE-03 |
| ConnectorCallService | ST-INT02-006-BE-07 | ST-INT02-004-BE-03 |

## 4. Work order (test first)

Start with card ST-INT02-004-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-INT02-004-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-INT02-004-BE-01 | TC-INT02-004-J01, TC-INT02-004-P01, TC-INT02-004-S02 | KeyServiceSecretsStoreAdapter: put, has, read, remove |
| 2 | ST-INT02-004-BE-02 | supporting unit test | TenantSecretPath: forTenant |
| 3 | ST-INT02-004-BE-03 | TC-INT02-004-S01 | ConnectorSecretStore: put, read, referenceFor, remove |
| 4 | ST-INT02-004-BE-04 | TC-INT02-004-S03 | ConnectorSecretScan: run |

## 5. The sub-tasks

### ST-INT02-004-BE-01 KeyServiceSecretsStoreAdapter

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `libs/infrastructure/src/adapters/key-service-secrets-store.adapter.ts` (KeyServicePort). Test file: `libs/infrastructure/src/adapters/key-service-secrets-store.adapter.spec.ts`. |
| Classes and methods | KeyServiceSecretsStoreAdapter: put, has, read, remove |
| What to do | `put`:<br>1. Write the value under the path given by TenantSecretPath.forTenant(tenant, name) with the encryption key of the key service.<br>2. Return the reference (the path and a version); never return or log the value.<br>`has`: Ask the store whether the path holds a value; return true or false and never read the value.<br>`read`:<br>1. Read the value by reference, only for the connector that makes a call; the caller of this method passes it to the adapter and drops it.<br>2. A service role of another tenant cannot read the path: the store refuses and the adapter throws SecretStoreFailedException.<br>`remove`: Delete the value at the path; a path already empty is not an error.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | TenantSecretPath.forTenant (ST-INT02-004-BE-02) |
| Test first | Cases TC-INT02-004-J01, TC-INT02-004-P01, TC-INT02-004-S02. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/infrastructure/src/adapters/key-service-secrets-store.adapter.ts` |
| OWASP | A02 · AC-SEC-INT02-X-06 · Secrets come back masked only; none in a response, log, failure record, test result or audit entry |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT02-004-J01, TC-INT02-004-P01, TC-INT02-004-S02). The security test TC-INT02-004-S02 of AC-SEC-INT02-X-06 passes, and `@owasp A02 AC-SEC-INT02-X-06` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-004-BE-02 TenantSecretPath

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/integrations/src/services/tenant-secret-path.service.ts` (TenantContext). Test file: `libs/integrations/src/services/tenant-secret-path.service.spec.ts`. |
| Classes and methods | TenantSecretPath: forTenant |
| What to do | `forTenant`:<br>1. Build the path <tenant>/<area>/<name> from the tenant of TenantContext and a name that has only letters, digits and hyphens.<br>2. Refuse a name with a slash, dot-dot or any other character, so that one tenant can never name another tenant's path. |
| Depends on | TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-INT02-004. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/services/tenant-secret-path.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-004-BE-03 ConnectorSecretStore

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `libs/integrations/src/services/connector-secret-store.service.ts` (TenantContext). Test file: `libs/integrations/src/services/connector-secret-store.service.spec.ts`. |
| Classes and methods | ConnectorSecretStore: put, read, referenceFor, remove |
| What to do | **Call SecretsStorePort.put (LLD-EPIC-TNT-02; request R-1 adds read); key from KeyServicePort.getKey** (LLD-EPIC-PLT-01) for control A02; do not rebuild it.<br>`put`:<br>1. TenantSecretPath.forTenant(kind, name) builds /connectors//; the tenant comes from TenantContext, never from the request.<br>2. SecretsStorePort.put (cited from LLD-EPIC-TNT-02) writes the value, encrypted with the key from KeyServicePort; a role of another tenant cannot read the path.<br>3. Return the reference (the path), never the value.<br>`read`:<br>1. Allowed only from a provider adapter call inside ConnectorCallService or ConnectorTestService (the caller passes a token the class checks).<br>2. Return the value to the adapter; nothing is logged.<br>`referenceFor`:<br>1. Build the reference text stored in tenant_connector_setting.secret_refs: the secret field name and the path from TenantSecretPath; no value.<br>2. Return it so that the database holds only the reference.<br>`remove`:<br>1. Remove every secret of the tenant for the kind through KeyServiceSecretsStoreAdapter.remove when a provider is changed or a connector is removed.<br>2. Write no value to a log; the audit entry names the kind only. |
| Depends on | TenantSecretPath.forTenant (ST-INT02-004-BE-02); SecretsStorePort.put (LLD-EPIC-TNT-02) (owner epic or framework; use the stand-in port until it exists); KeyServicePort.getKey (LLD-EPIC-PLT-01, ST-PLT01-008-BE-04); TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); ConnectorCallService (ST-INT02-006-BE-07); ConnectorTestService (ST-INT02-005-BE-03); KeyServiceSecretsStoreAdapter.remove (ST-INT02-004-BE-01) |
| Test first | Cases TC-INT02-004-S01. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/services/connector-secret-store.service.ts` |
| OWASP | A02 · AC-SEC-INT02-X-05 · Secrets stored encrypted with the key service, each tenant under its own path |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT02-004-S01). The security test TC-INT02-004-S01 of AC-SEC-INT02-X-05 passes, and `@owasp A02 AC-SEC-INT02-X-05` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-004-BE-04 ConnectorSecretScan

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `tests/api/connector-secret-scan.spec.ts` (PipelineGates, MaskedLogger). Test file: `tests/api/connector-secret-scan.spec.spec.ts`. |
| Classes and methods | ConnectorSecretScan: run |
| What to do | **Call PipelineGates.secretScan** (LLD-EPIC-PLT-01, ST-PLT01-015-IN-01) for control A02; do not rebuild it.<br>`run`:<br>1. Walk the repository files, build images' file lists, test data and the log files of a test run.<br>2. Fail when a string matches a provider key, token or password pattern; tests use fake values (the same scan step as PipelineGates.secretScan, run here with the connector patterns added). |
| Depends on | PipelineGates.secretScan (LLD-EPIC-PLT-01, ST-PLT01-015-IN-01); MaskedLogger.log (LLD-EPIC-PLT-01, ST-PLT01-011-BE-03) |
| Test first | Cases TC-INT02-004-S03. This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/tests/api/connector-secret-scan.spec.ts` |
| OWASP | A02 · AC-SEC-INT02-X-07 · No real provider key in the repository, images, test data or logs |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT02-004-S03). The security test TC-INT02-004-S03 of AC-SEC-INT02-X-07 passes, and `@owasp A02 AC-SEC-INT02-X-07` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-INT02-004-BE-01 | AC-US-INT02-004-01, AC-US-INT02-004-03 | TC-INT02-004-J01, TC-INT02-004-P01, TC-INT02-004-S02 | `libs/infrastructure/src/adapters/key-service-secrets-store.adapter.ts` | section 6, slice 4 |
| ST-INT02-004-BE-02 | - | - | `libs/integrations/src/services/tenant-secret-path.service.ts` | section 6, slice 4 |
| ST-INT02-004-BE-03 | AC-US-INT02-004-02 | TC-INT02-004-S01 | `libs/integrations/src/services/connector-secret-store.service.ts` | section 6, slice 4 |
| ST-INT02-004-BE-04 | AC-US-INT02-004-04 | TC-INT02-004-S03 | `tests/api/connector-secret-scan.spec.ts` | section 6, slice 4 |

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
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md, the story and the pseudo-code. |
