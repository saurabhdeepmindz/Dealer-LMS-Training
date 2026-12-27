# Sub-tasks · US-PLT02-004 Operations build the same environments in the customer's AWS account

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-PLT02-004** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-PLT02-004 Operations build the same environments in the customer's AWS account |
| Epic | EPIC-PLT-02 (Platform foundation, rollout and monitoring) |
| Layer | Integration (back-end classes) |
| Story size | High |
| Built from | LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md, slice 4; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 10 |
| Acceptance criteria | 8 (5 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-PLT02-04 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-PLT02-004-01 | AC-PLT02-X-05 | Given the platform in production, when its services are listed, then they run on serverless cloud services of AWS in the customer's own AWS account, in the Mumbai region, with no server that a person must patch. The deployable units run as containers on AWS Fargate; see open point P-1 on the word 'serverless'. | - | TC-PLT02-004-P01 | ST-PLT02-004-IN-01 |
| AC-US-PLT02-004-02 | AC-PLT02-X-06 | Given the three environments (development, UAT, production), when their resources are listed, then each has its own set of services and its own data, all in the customer's account, and no production data is present in development. | - | TC-PLT02-004-P02 | ST-PLT02-004-IN-01 |
| AC-US-PLT02-004-03 | AC-PLT02-X-08 | Given the monthly cloud bill, when it is read, then the services of the environments are tagged so that the cost of each environment can be seen and charged to the customer. | - | TC-PLT02-004-P03 | ST-PLT02-004-IN-01 |
| AC-US-PLT02-004-04 | AC-SEC-PLT02-X-02 | Given a production setting, when the repository, the images and the logs are searched, then no production secret or key is found; each environment reads its own settings and a service with a missing or invalid required setting refuses to start and names it. | TC-PLT02-004-S01 (security) | - | ST-PLT02-004-IN-04 |
| AC-US-PLT02-004-05 | AC-SEC-PLT02-X-03 | Given a running service, when its settings are read, then it does not run as the administrator user, holds only the cloud permissions it needs, and production has no debug or documentation endpoint and no default password. | TC-PLT02-004-S02 (security) | - | ST-PLT02-004-IN-03 |
| AC-US-PLT02-004-06 | AC-SEC-PLT02-X-05 | Given a request over plain HTTP to the platform or the delivery network, when it arrives, then it is redirected or refused; storage, database and backups are encrypted at rest. | TC-PLT02-004-S03 (security) | - | ST-PLT02-004-IN-05 |
| AC-US-PLT02-004-07 | AC-SEC-PLT02-X-07 | Given the deployment role used by the pipeline, when its rights are read, then it can change only the resources of the platform in the customer's account and not other parts of the account. | TC-PLT02-004-S04 (security) | - | ST-PLT02-004-IN-06 |
| AC-US-PLT02-004-08 | AC-SEC-PLT02-X-11 | Given a request beyond the stated size, page size or rate (the rate rules of the firewall and the application), when it is sent, then it is refused or limited with the standard error and the limit headers. | TC-PLT02-004-S05 (security) | - | ST-PLT02-004-IN-07 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| EncryptionBaseline | ST-PLT01-014-IN-02 | ST-PLT02-004-IN-05 |
| EnvSchema | ST-PLT01-014-BE-02 | ST-PLT02-004-IN-04 |
| RateLimitGuard | ST-PLT01-007-BE-02 | ST-PLT02-004-IN-07 |
| RequestLimitsPolicy | ST-PLT01-007-BE-03 | ST-PLT02-004-IN-07 |
| SecureBootstrap | ST-PLT01-014-BE-05 | ST-PLT02-004-IN-03 |
| StartupCheck | ST-PLT01-014-BE-04 | ST-PLT02-004-IN-03, ST-PLT02-004-IN-04 |
| TlsBaseline | ST-PLT01-014-IN-01 | ST-PLT02-004-IN-05 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| ReleaseApproval | ST-PLT02-005-IN-04 | ST-PLT02-004-IN-09 |

## 4. Work order (test first)

Start with card ST-PLT02-004-IN-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-PLT02-004-IN-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-PLT02-004-IN-01 | TC-PLT02-004-E01, TC-PLT02-004-P01, TC-PLT02-004-E02, TC-PLT02-004-P02, TC-PLT02-004-E03, TC-PLT02-004-P03 | InfrastructureModules: provision |
| 2 | ST-PLT02-004-IN-02 | supporting unit test | EnvironmentStacks: compose |
| 3 | ST-PLT02-004-IN-03 | TC-PLT02-004-S02 | ServiceTaskSettings: runLeastRights |
| 4 | ST-PLT02-004-IN-04 | TC-PLT02-004-S01 | EnvironmentSecretsLayout: provision |
| 5 | ST-PLT02-004-IN-05 | TC-PLT02-004-S03 | TransportAndEncryption: enforce |
| 6 | ST-PLT02-004-IN-06 | TC-PLT02-004-S04 | DeploymentRole: limitRights |
| 7 | ST-PLT02-004-IN-07 | TC-PLT02-004-S05 | EdgeRateRules: limitAtEdge |
| 8 | ST-PLT02-004-IN-08 | supporting unit test | CostTags: tag |
| 9 | ST-PLT02-004-BE-01 | supporting unit test | EnvironmentSeparationSpec: assertNoProductionDataInDevelopment |
| 10 | ST-PLT02-004-IN-09 | supporting unit test | PlanCheck: run |

## 5. The sub-tasks

### ST-PLT02-004-IN-01 InfrastructureModules

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `infra/terraform/modules/main.tf` (new). |
| Classes and methods | InfrastructureModules: provision |
| What to do | 1. Declare one module per block (network, services, data, storage, queue, cache, key service); each takes the environment name and tenant group as inputs.<br>2. No block holds an environment value; the values come from EnvironmentStacks, so dev, UAT and production differ only by input.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | EnvironmentStacks (ST-PLT02-004-IN-02) |
| Test first | Cases TC-PLT02-004-E01, TC-PLT02-004-E02, TC-PLT02-004-E03, TC-PLT02-004-P01, TC-PLT02-004-P02, TC-PLT02-004-P03. Plan check and a test fire of the alarm in the test environment. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/infra/terraform/modules/main.tf` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-PLT02-004-E01, TC-PLT02-004-E02, TC-PLT02-004-E03, TC-PLT02-004-P01, TC-PLT02-004-P02, TC-PLT02-004-P03). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-004-IN-02 EnvironmentStacks

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `infra/terraform/environments/main.tf` (new). |
| Classes and methods | EnvironmentStacks: compose |
| What to do | 1. For each of dev, uat and production, call InfrastructureModules.provision with that environment's inputs; no service or database is shared between environments.<br>2. Keep one state file per environment; a change is planned with PlanCheck.run before it is applied. |
| Depends on | InfrastructureModules.provision (ST-PLT02-004-IN-01); CostTags.tag (ST-PLT02-004-IN-08); PlanCheck.run (ST-PLT02-004-IN-09) |
| Test first | Plan check and a test fire of the alarm in the test environment. No case id of its own: it carries US-PLT02-004. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/infra/terraform/environments/main.tf` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-004-IN-03 ServiceTaskSettings

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `infra/terraform/modules/service-task/main.tf` (new). |
| Classes and methods | ServiceTaskSettings: runLeastRights |
| What to do | **Call StartupCheck, SecureBootstrap** (LLD-EPIC-PLT-01) for control A05; do not rebuild it.<br>Each service runs as a non-administrator task role that holds only the cloud permissions it needs; production switches off debug and documentation routes and has no default password. The application side is checked at start by StartupCheck.run. |
| Depends on | StartupCheck.run (LLD-EPIC-PLT-01, ST-PLT01-014-BE-04); SecureBootstrap.apply (LLD-EPIC-PLT-01, ST-PLT01-014-BE-05) |
| Test first | Cases TC-PLT02-004-S02. Plan check and a test fire of the alarm in the test environment. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/infra/terraform/modules/service-task/main.tf` |
| OWASP | A05 · AC-SEC-PLT02-X-03 · It does not run as the administrator user, holds only the cloud permissions it needs, and production has no debug or documentation endpoint and no default password |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-PLT02-004-S02). The security test TC-PLT02-004-S02 of AC-SEC-PLT02-X-03 passes, and `@owasp A05 AC-SEC-PLT02-X-03` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-004-IN-04 EnvironmentSecretsLayout

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `infra/terraform/modules/secrets/main.tf` (new). |
| Classes and methods | EnvironmentSecretsLayout: provision |
| What to do | **Call EnvSchema, StartupCheck** (LLD-EPIC-PLT-01) for control A05; do not rebuild it.<br>One secrets path per environment and per tenant; services read their own settings and refuse to start on a missing or invalid one, naming it (EnvSchema.parse). The image and the repository carry no production value. |
| Depends on | EnvSchema.parse (LLD-EPIC-PLT-01, ST-PLT01-014-BE-02); StartupCheck.run (LLD-EPIC-PLT-01, ST-PLT01-014-BE-04) |
| Test first | Cases TC-PLT02-004-S01. Plan check and a test fire of the alarm in the test environment. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/infra/terraform/modules/secrets/main.tf` |
| OWASP | A05 · AC-SEC-PLT02-X-02 · No production secret or key is found; each environment reads its own settings and a service with a missing or invalid required setting refuses to start and names it |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-PLT02-004-S01). The security test TC-PLT02-004-S01 of AC-SEC-PLT02-X-02 passes, and `@owasp A05 AC-SEC-PLT02-X-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-004-IN-05 TransportAndEncryption

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `infra/terraform/modules/transport-encryption/main.tf` (new). |
| Classes and methods | TransportAndEncryption: enforce |
| What to do | **New control A02, built here:** It is redirected or refused; storage, database and backups are encrypted at rest.<br>Plain HTTP is redirected or refused at the load balancer and the delivery network; storage, database and backups are encrypted at rest with a key from the key service. Applies the baselines of PLT-01 slice 14 (TlsBaseline, EncryptionBaseline) to these resources. |
| Depends on | PLT-01 slice 14 baselines (owner epic or framework; use the stand-in port until it exists); TlsBaseline (LLD-EPIC-PLT-01, ST-PLT01-014-IN-01); EncryptionBaseline (LLD-EPIC-PLT-01, ST-PLT01-014-IN-02) |
| Test first | Cases TC-PLT02-004-S03. Plan check and a test fire of the alarm in the test environment. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/infra/terraform/modules/transport-encryption/main.tf` |
| OWASP | A02 · AC-SEC-PLT02-X-05 · It is redirected or refused; storage, database and backups are encrypted at rest |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-PLT02-004-S03). The security test TC-PLT02-004-S03 of AC-SEC-PLT02-X-05 passes, and `@owasp A02 AC-SEC-PLT02-X-05` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-004-IN-06 DeploymentRole

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `infra/terraform/modules/deployment-role/main.tf` (new). |
| Classes and methods | DeploymentRole: limitRights |
| What to do | **New control A05, built here:** It can change only the resources of the platform in the customer's account and not other parts of the account.<br>The role the pipeline assumes can change only resources tagged for this platform in the customer account, nothing else in the account. |
| Depends on | CostTags.tag (ST-PLT02-004-IN-08) |
| Test first | Cases TC-PLT02-004-S04. Plan check and a test fire of the alarm in the test environment. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/infra/terraform/modules/deployment-role/main.tf` |
| OWASP | A05 · AC-SEC-PLT02-X-07 · It can change only the resources of the platform in the customer's account and not other parts of the account |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-PLT02-004-S04). The security test TC-PLT02-004-S04 of AC-SEC-PLT02-X-07 passes, and `@owasp A05 AC-SEC-PLT02-X-07` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-004-IN-07 EdgeRateRules

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `infra/terraform/modules/edge/main.tf` (new). |
| Classes and methods | EdgeRateRules: limitAtEdge |
| What to do | **Call RateLimitGuard, RequestLimitsPolicy, StandardErrorFilter** (LLD-EPIC-PLT-01) for control A04; do not rebuild it.<br>Firewall rules limit body size, page size and request rate before the application; the application applies its own limits and answers with the standard error and limit headers. |
| Depends on | RateLimitGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-007-BE-02); RequestLimitsPolicy.assertWithin (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03) |
| Test first | Cases TC-PLT02-004-S05. Plan check and a test fire of the alarm in the test environment. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/infra/terraform/modules/edge/main.tf` |
| OWASP | A04 · AC-SEC-PLT02-X-11 · It is refused or limited with the standard error and the limit headers |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-PLT02-004-S05). The security test TC-PLT02-004-S05 of AC-SEC-PLT02-X-11 passes, and `@owasp A04 AC-SEC-PLT02-X-11` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-004-IN-08 CostTags

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `infra/terraform/modules/cost-tags/main.tf` (new). |
| Classes and methods | CostTags: tag |
| What to do | 1. Set default tags environment, tenantGroup and service at the provider level so that no resource is left untagged.<br>2. DeploymentRole limits the pipeline to resources that carry the platform tag, so these tags are also a safety rule. |
| Depends on | DeploymentRole (ST-PLT02-004-IN-06) |
| Test first | Plan check and a test fire of the alarm in the test environment. No case id of its own: it carries US-PLT02-004. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/infra/terraform/modules/cost-tags/main.tf` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-004-IN-09 PlanCheck

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `infra/terraform/checks/plan-check.sh` (new). Test file: `infra/terraform/checks/plan-check.spec.ts`. |
| Classes and methods | PlanCheck: run |
| What to do | `run`:<br>1. Run the plan for the environment and read its output; fail with a clear message if it would destroy a data store, open a public bucket or change another environment.<br>2. Print the resources to be added, changed and removed so the approver can read them (ReleaseApproval). |
| Depends on | ReleaseApproval (ST-PLT02-005-IN-04) |
| Test first | Unit test beside the file. No case id of its own: it carries US-PLT02-004. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/infra/terraform/checks/plan-check.sh` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-004-BE-01 EnvironmentSeparationSpec

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `tests/tenancy/environment-separation.spec.ts` (new). Test file: `tests/tenancy/environment-separation.spec.spec.ts`. |
| Classes and methods | EnvironmentSeparationSpec: assertNoProductionDataInDevelopment |
| What to do | `assertNoProductionDataInDevelopment`: assertNoProductionDataInDevelopment of EnvironmentSeparationSpec for the story (operations build the same environments in the customer's AWS account): follow the LLD slice 4; keep the method within 30 lines. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the file. No case id of its own: it carries US-PLT02-004. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/tests/tenancy/environment-separation.spec.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-PLT02-004-IN-01 | AC-US-PLT02-004-01, AC-US-PLT02-004-02, AC-US-PLT02-004-03 | TC-PLT02-004-E01, TC-PLT02-004-P01, TC-PLT02-004-E02, TC-PLT02-004-P02, TC-PLT02-004-E03, TC-PLT02-004-P03 | `infra/terraform/modules/main.tf` | section 6, slice 4 |
| ST-PLT02-004-IN-02 | - | - | `infra/terraform/environments/main.tf` | section 6, slice 4 |
| ST-PLT02-004-IN-03 | AC-US-PLT02-004-05 | TC-PLT02-004-S02 | `infra/terraform/modules/service-task/main.tf` | section 6, slice 4 |
| ST-PLT02-004-IN-04 | AC-US-PLT02-004-04 | TC-PLT02-004-S01 | `infra/terraform/modules/secrets/main.tf` | section 6, slice 4 |
| ST-PLT02-004-IN-05 | AC-US-PLT02-004-06 | TC-PLT02-004-S03 | `infra/terraform/modules/transport-encryption/main.tf` | section 6, slice 4 |
| ST-PLT02-004-IN-06 | AC-US-PLT02-004-07 | TC-PLT02-004-S04 | `infra/terraform/modules/deployment-role/main.tf` | section 6, slice 4 |
| ST-PLT02-004-IN-07 | AC-US-PLT02-004-08 | TC-PLT02-004-S05 | `infra/terraform/modules/edge/main.tf` | section 6, slice 4 |
| ST-PLT02-004-IN-08 | - | - | `infra/terraform/modules/cost-tags/main.tf` | section 6, slice 4 |
| ST-PLT02-004-IN-09 | - | - | `infra/terraform/checks/plan-check.sh` | section 6, slice 4 |
| ST-PLT02-004-BE-01 | - | - | `tests/tenancy/environment-separation.spec.ts` | section 6, slice 4 |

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
| TBD-PLT02-04 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md, the story and the pseudo-code. |
