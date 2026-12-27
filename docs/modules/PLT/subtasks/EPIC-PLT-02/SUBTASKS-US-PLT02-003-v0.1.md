# Sub-tasks · US-PLT02-003 Platform administrator puts a new tenant into service by configuration and content only

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-PLT02-003** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-PLT02-003 Platform administrator puts a new tenant into service by configuration and content only |
| Epic | EPIC-PLT-02 (Platform foundation, rollout and monitoring) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md, slice 3; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 12 |
| Acceptance criteria | 6 (2 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-PLT02-02 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-PLT02-003-01 | AC-PLT02-X-07 | Given a later tenant, when it is created (API-PLT-02 (US-TNT01-002)), then it shares the platform with separate data (tenant filter and isolation of EPIC-PLT-01) unless the customer decides to pay for its own environment (OI-001, OI-010; to confirm, P-2). | TC-PLT02-003-J01 | TC-PLT02-003-P01 | ST-PLT02-003-BE-01 |
| AC-US-PLT02-003-02 | AC-PLT02-X-09 | Given the platform has no tenant, when a platform administrator creates a tenant (API-PLT-02 (US-TNT01-002)) and sets its settings (API-SET-02 (US-TEN01-002), API-SET-04 (US-TEN01-003)), then the tenant is ready by configuration and content only; no new image is built, no new service is started and no code is changed. | TC-PLT02-003-J02 | TC-PLT02-003-P02 | ST-PLT02-003-BE-01 |
| AC-US-PLT02-003-03 | AC-PLT02-X-10 | Given a new tenant has just been created, when its Tenant Administrator signs in, then the tenant has its own branding, languages and limits, sees none of the data of another tenant, and can load content with the import operations (API-CNT-30 (US-CNT02-004) to API-CNT-32 (US-CNT02-005)). | TC-PLT02-003-J03 | TC-PLT02-003-P03 | ST-PLT02-003-BE-01 |
| AC-US-PLT02-003-04 | AC-PLT02-X-11 | Given a new tenant is created by configuration, when the number of running services is compared before and after, then it is the same. | TC-PLT02-003-J04 | TC-PLT02-003-P04 | ST-PLT02-003-BE-01 |
| AC-US-PLT02-003-05 | AC-SEC-PLT02-X-14 | Given a new tenant created by configuration, when its data and files are used, then the tenant filter, per-tenant file prefixes and per-tenant secrets apply from the first request. | TC-PLT02-003-S01 (security) | - | ST-PLT02-003-BE-12 |
| AC-US-PLT02-003-06 | AC-SEC-PLT02-X-15 | Given an administrator action on an environment, a deployment or a tenant creation, when it happens, then an audit entry records who, what, when and from where. | TC-PLT02-003-S02 (security) | - | ST-PLT02-003-BE-11 |

| Contract | Contract check | Card |
|---|---|---|
| TBD-PLT02-02 | TC-PLT02-003-C02 | ST-PLT02-003-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AccessDeniedException | ST-PLT01-001-BE-15 | ST-PLT02-003-BE-10 |
| AuditWriter | ST-PLT01-012-BE-01 | ST-PLT02-003-BE-10, ST-PLT02-003-BE-11 |
| BaseModel | ST-PLT01-001-BE-10 | ST-PLT02-003-BE-12 |
| CachePort | ST-PLT01-007-BE-05 | ST-PLT02-003-BE-08 |
| FailClosedRunner | ST-PLT01-007-BE-04 | ST-PLT02-003-BE-10 |
| KeyServicePort | ST-PLT01-008-BE-04 | ST-PLT02-003-BE-12 |
| PublicRouteList | ST-PLT01-001-BE-02 | ST-PLT02-003-BE-10 |
| SessionEnd | ST-PLT01-010-BE-06 | ST-PLT02-003-BE-10 |
| TenancyProbe | ST-PLT01-001-BE-18 | ST-PLT02-003-BE-12 |
| TenantContext | ST-PLT01-001-BE-09 | ST-PLT02-003-BE-10 |
| TenantContextInterceptor | ST-PLT01-001-BE-08 | ST-PLT02-003-BE-07 |
| TransactionHelper | ST-PLT01-006-BE-01 | ST-PLT02-003-BE-11 |

## 4. Work order (test first)

Start with card ST-PLT02-003-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-PLT02-003-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-PLT02-003-BE-06 | supporting unit test | TenantNotReadyException: toBody |
| 2 | ST-PLT02-003-BE-04 | supporting unit test | TenantMinimumSetReaderPort: read |
| 3 | ST-PLT02-003-BE-07 | supporting unit test | TenantResolverPort: resolveFromHost, resolveFromCode, resolveFromKeyId, statusOf |
| 4 | ST-PLT02-003-BE-05 | supporting unit test | InMemoryTenantMinimumSetReader: read, seed |
| 5 | ST-PLT02-003-BE-09 | supporting unit test | InMemoryTenantResolver: seed, resolveFromHost, resolveFromCode, resolveFromKeyId, statusOf |
| 6 | ST-PLT02-003-BE-03 | supporting unit test | MinimumSetPolicy: items |
| 7 | ST-PLT02-003-BE-01 | TC-PLT02-003-J01, TC-PLT02-003-P01, TC-PLT02-003-J02, TC-PLT02-003-P02, TC-PLT02-003-J03, TC-PLT02-003-P03, TC-PLT02-003-J04, TC-PLT02-003-P04, TC-PLT02-003-C02 | TenantReadinessController: get |
| 8 | ST-PLT02-003-BE-02 | supporting unit test | TenantReadiness: check, assertCanOpen |
| 9 | ST-PLT02-003-BE-08 | supporting unit test | TenantResolverService: resolveFromHost, resolveFromCode, resolveFromKeyId, statusOf |
| 10 | ST-PLT02-003-BE-10 | supporting unit test | TenantOpenGuard: canActivate |
| 11 | ST-PLT02-003-BE-11 | TC-PLT02-003-S02 | RecordPlatformActionCommand: run |
| 12 | ST-PLT02-003-BE-12 | TC-PLT02-003-S01 | NewTenantIsolationProbe: createByConfig, assertSeparateData, assertOwnFilePrefix, assertOwnSecrets, assertSameServiceCount |

## 5. The sub-tasks

### ST-PLT02-003-BE-01 TenantReadinessController

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `apps/admin-api/src/controllers/platform/tenant-readiness.controller.ts` (new). Test file: `apps/admin-api/src/controllers/platform/tenant-readiness.controller.spec.ts`. |
| Classes and methods | TenantReadinessController: get |
| What to do | `get`: get of TenantReadinessController for the story (platform administrator puts a new tenant into service by configuration and content only): follow the LLD slice 3; keep the method within 30 lines.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | none (can start at once) |
| Test first | Cases TC-PLT02-003-C02, TC-PLT02-003-J01, TC-PLT02-003-J02, TC-PLT02-003-J03, TC-PLT02-003-J04, TC-PLT02-003-P01, TC-PLT02-003-P02, TC-PLT02-003-P03, TC-PLT02-003-P04. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/apps/admin-api/src/controllers/platform/tenant-readiness.controller.ts` |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-PLT02-003-C02, TC-PLT02-003-J01, TC-PLT02-003-J02, TC-PLT02-003-J03, TC-PLT02-003-J04, TC-PLT02-003-P01, TC-PLT02-003-P02, TC-PLT02-003-P03, TC-PLT02-003-P04). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-003-BE-02 TenantReadiness

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/reports/src/services/tenant-readiness.service.ts` (new). Test file: `libs/reports/src/services/tenant-readiness.service.spec.ts`. |
| Classes and methods | TenantReadiness: check, assertCanOpen |
| What to do | `check`:<br>1. Read the facts with TenantMinimumSetReaderPort.read(tenantId).<br>2. For each item of MinimumSetPolicy.items (languages, branding, one published lesson, a dealer, a Tenant Administrator; suggested, point P-6) mark present or missing.<br>3. Return the items and ready = all present.<br>4. Read only: nothing is changed.<br>`assertCanOpen`: Call check; if not ready throw TenantNotReadyException with the missing items. The status change itself belongs to the tenants epic. |
| Depends on | MinimumSetPolicy.items (ST-PLT02-003-BE-03); TenantMinimumSetReaderPort.read (ST-PLT02-003-BE-04); TenantNotReadyException (ST-PLT02-003-BE-06) |
| Test first | Unit test beside the file. No case id of its own: it carries US-PLT02-003. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/reports/src/services/tenant-readiness.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-003-BE-03 MinimumSetPolicy

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/reports/src/policies/minimum-set.policy.ts` (new). Test file: `libs/reports/src/policies/minimum-set.policy.spec.ts`. |
| Classes and methods | MinimumSetPolicy: items |
| What to do | `items`: items of MinimumSetPolicy for the story (platform administrator puts a new tenant into service by configuration and content only): follow the LLD slice 3; keep the method within 30 lines. |
| Depends on | none (can start at once) |
| Test first | Unit test: each rule at its limit, one below and one above. No case id of its own: it carries US-PLT02-003. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/reports/src/policies/minimum-set.policy.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-003-BE-04 TenantMinimumSetReaderPort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/reports/src/ports/tenant-minimum-set-reader.port.ts` (new). Test file: `libs/reports/src/ports/tenant-minimum-set-reader.port.spec.ts`. |
| Classes and methods | TenantMinimumSetReaderPort: read |
| What to do | Contract of read: input, answer and refusals as in the register of LLD section 3 (Implemented by the tenants library (facts about settings, dealers, content and the first administrator).). |
| Depends on | none (can start at once) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-PLT02-003. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/reports/src/ports/tenant-minimum-set-reader.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-003-BE-05 InMemoryTenantMinimumSetReader

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/reports/src/ports/tenant-minimum-set-reader.fakes.ts` (new). Test file: `libs/reports/src/ports/tenant-minimum-set-reader.fakes.spec.ts`. |
| Classes and methods | InMemoryTenantMinimumSetReader: read, seed |
| What to do | `read`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`seed`: Fill the stand-in with the values a test wants (tenant, dealer, look ...). |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-PLT02-003. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/reports/src/ports/tenant-minimum-set-reader.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-003-BE-06 TenantNotReadyException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/reports/src/errors/tenant-not-ready.exception.ts` (new). Test file: `libs/reports/src/errors/tenant-not-ready.exception.spec.ts`. |
| Classes and methods | TenantNotReadyException: toBody |
| What to do | `toBody`: Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-PLT02-003. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/reports/src/errors/tenant-not-ready.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-003-BE-07 TenantResolverPort

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/tenants/src/ports/tenant-resolver.port.ts` (new). Test file: `libs/tenants/src/ports/tenant-resolver.port.spec.ts`. |
| Classes and methods | TenantResolverPort: resolveFromHost, resolveFromCode, resolveFromKeyId, statusOf |
| What to do | Contract of resolveFromHost: input, answer and refusals as in the register of LLD section 3 (Answers open point P-9 of LLD-EPIC-PLT-01: TenantContextInterceptor calls resolveFromHost on a public route; a signed callback route calls resolveFromKeyId. Epics never call it directly.).<br>`resolveFromHost`: Contract of resolveFromCode: input, answer and refusals as in the register of LLD section 3 (Answers open point P-9 of LLD-EPIC-PLT-01: TenantContextInterceptor calls resolveFromHost on a public route; a signed callback route calls resolveFromKeyId. Epics never call it directly.).<br>`resolveFromCode`: Contract of resolveFromKeyId: input, answer and refusals as in the register of LLD section 3 (Answers open point P-9 of LLD-EPIC-PLT-01: TenantContextInterceptor calls resolveFromHost on a public route; a signed callback route calls resolveFromKeyId. Epics never call it directly.).<br>`resolveFromKeyId`: Contract of statusOf: input, answer and refusals as in the register of LLD section 3 (Answers open point P-9 of LLD-EPIC-PLT-01: TenantContextInterceptor calls resolveFromHost on a public route; a signed callback route calls resolveFromKeyId. Epics never call it directly.). |
| Depends on | TenantContextInterceptor (LLD-EPIC-PLT-01, ST-PLT01-001-BE-08) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-PLT02-003. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/tenants/src/ports/tenant-resolver.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-003-BE-08 TenantResolverService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `libs/tenants/src/services/tenant-resolver.service.ts` (new). Test file: `libs/tenants/src/services/tenant-resolver.service.spec.ts`. |
| Classes and methods | TenantResolverService: resolveFromHost, resolveFromCode, resolveFromKeyId, statusOf |
| What to do | `resolveFromHost`:<br>1. Normalise the host name.<br>2. Look in CachePort for the tenant id.<br>3. On a miss read the tenant record through the tenants library and cache it for a short time.<br>4. Unknown host: no tenant (the route answers the standard 404, no hint). Never take a tenant from a body or a query value (rule T2).<br>`resolveFromCode`: resolveFromCode of TenantResolverService for the story (platform administrator puts a new tenant into service by configuration and content only): follow the LLD slice 3; keep the method within 30 lines.<br>`resolveFromKeyId`: resolveFromKeyId of TenantResolverService for the story (platform administrator puts a new tenant into service by configuration and content only): follow the LLD slice 3; keep the method within 30 lines.<br>`statusOf`: statusOf of TenantResolverService for the story (platform administrator puts a new tenant into service by configuration and content only): follow the LLD slice 3; keep the method within 30 lines. |
| Depends on | CachePort.get (LLD-EPIC-PLT-01, ST-PLT01-007-BE-05); tenant record reader of the tenants epic (owner epic or framework; use the stand-in port until it exists) |
| Test first | Unit test beside the file. No case id of its own: it carries US-PLT02-003. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/tenants/src/services/tenant-resolver.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-003-BE-09 InMemoryTenantResolver

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/tenants/src/ports/tenant-resolver.fakes.ts` (new). Test file: `libs/tenants/src/ports/tenant-resolver.fakes.spec.ts`. |
| Classes and methods | InMemoryTenantResolver: seed, resolveFromHost, resolveFromCode, resolveFromKeyId, statusOf |
| What to do | `seed`: Fill the stand-in with the values a test wants (tenant, dealer, look ...).<br>`resolveFromHost`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`resolveFromCode`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`resolveFromKeyId`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`statusOf`: Behave as the real class will, from the values given to seed(); keep everything in memory. |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-PLT02-003. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/tenants/src/ports/tenant-resolver.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-003-BE-10 TenantOpenGuard

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/security/src/guards/tenant-open.guard.ts` (new). Test file: `libs/security/src/guards/tenant-open.guard.spec.ts`. |
| Classes and methods | TenantOpenGuard: canActivate |
| What to do | `canActivate`:<br>1. Skip a public route (PublicRouteList.isPublic).<br>2. Read the tenant with TenantContext.requireTenant.<br>3. statusOf(tenant): open allows the call; created or configured allows only a caller with the permission tenant.setup or platform.operate; suspended or offboarded refuses every caller.<br>4. Run inside FailClosedRunner.run: an error is a refusal.<br>5. On refusal: SessionEnd.end(caller, tenant closed), AuditWriter.recordRefusal, throw AccessDeniedException (standard message). |
| Depends on | TenantResolverPort.statusOf (ST-PLT02-003-BE-07); TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); FailClosedRunner.run (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04); SessionEnd.end (LLD-EPIC-PLT-01, ST-PLT01-010-BE-06); AuditWriter.recordRefusal (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); PublicRouteList.isPublic (LLD-EPIC-PLT-01, ST-PLT01-001-BE-02); AccessDeniedException (LLD-EPIC-PLT-01, ST-PLT01-001-BE-15) |
| Test first | Unit test beside the file. No case id of its own: it carries US-PLT02-003. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/security/src/guards/tenant-open.guard.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-003-BE-11 RecordPlatformActionCommand

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `apps/control-panel/src/commands/record-platform-action.command.ts` (new). Test file: `apps/control-panel/src/commands/record-platform-action.command.spec.ts`. |
| Classes and methods | RecordPlatformActionCommand: run |
| What to do | **Call AuditWriter, AuditInterceptor** (LLD-EPIC-PLT-01) for control A09; do not rebuild it.<br>`run`:<br>1. Read the action kind (environment change, deployment, tenant creation), the target and the operator or pipeline identity from the arguments.<br>2. Add the source address of the caller.<br>3. AuditWriter.record in one transaction (who, what, when, from where).<br>4. Print the entry id. |
| Depends on | AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01) |
| Test first | Cases TC-PLT02-003-S02. Unit test beside the file. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/apps/control-panel/src/commands/record-platform-action.command.ts` |
| OWASP | A09 · AC-SEC-PLT02-X-15 · An audit entry records who, what, when and from where |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-PLT02-003-S02). The security test TC-PLT02-003-S02 of AC-SEC-PLT02-X-15 passes, and `@owasp A09 AC-SEC-PLT02-X-15` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-PLT02-003-BE-12 NewTenantIsolationProbe

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `tests/tenancy/new-tenant-isolation.probe.ts` (new). Test file: `tests/tenancy/new-tenant-isolation.probe.spec.ts`. |
| Classes and methods | NewTenantIsolationProbe: createByConfig, assertSeparateData, assertOwnFilePrefix, assertOwnSecrets, assertSameServiceCount |
| What to do | **Call BaseModel, TenancyProbe, KeyServicePort** (LLD-EPIC-PLT-01) for control A01; do not rebuild it.<br>`createByConfig`: createByConfig of NewTenantIsolationProbe for the story (platform administrator puts a new tenant into service by configuration and content only): follow the LLD slice 3; keep the method within 30 lines.<br>`assertSeparateData`: Create a tenant by configuration only; write a row as tenant A; read as the new tenant (nothing returned); check the file prefix and the secrets path are the new tenant's own; count running services before and after (same).<br>`assertOwnFilePrefix`: assertOwnFilePrefix of NewTenantIsolationProbe for the story (platform administrator puts a new tenant into service by configuration and content only): follow the LLD slice 3; keep the method within 30 lines.<br>`assertOwnSecrets`: assertOwnSecrets of NewTenantIsolationProbe for the story (platform administrator puts a new tenant into service by configuration and content only): follow the LLD slice 3; keep the method within 30 lines.<br>`assertSameServiceCount`: assertSameServiceCount of NewTenantIsolationProbe for the story (platform administrator puts a new tenant into service by configuration and content only): follow the LLD slice 3; keep the method within 30 lines. |
| Depends on | TenancyProbe.crossTenantRead (LLD-EPIC-PLT-01, ST-PLT01-001-BE-18); BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); KeyServicePort.getKey (LLD-EPIC-PLT-01, ST-PLT01-008-BE-04) |
| Test first | Cases TC-PLT02-003-S01. Unit test beside the file. |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/tests/tenancy/new-tenant-isolation.probe.ts` |
| OWASP | A01 · AC-SEC-PLT02-X-14 · The tenant filter, per-tenant file prefixes and per-tenant secrets apply from the first request |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-PLT02-003-S01). The security test TC-PLT02-003-S01 of AC-SEC-PLT02-X-14 passes, and `@owasp A01 AC-SEC-PLT02-X-14` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-PLT02-003-BE-01 | AC-US-PLT02-003-01, AC-US-PLT02-003-02, AC-US-PLT02-003-03, AC-US-PLT02-003-04 | TC-PLT02-003-J01, TC-PLT02-003-P01, TC-PLT02-003-J02, TC-PLT02-003-P02, TC-PLT02-003-J03, TC-PLT02-003-P03, TC-PLT02-003-J04, TC-PLT02-003-P04, TC-PLT02-003-C02 | `apps/admin-api/src/controllers/platform/tenant-readiness.controller.ts` | section 6, slice 3 |
| ST-PLT02-003-BE-02 | - | - | `libs/reports/src/services/tenant-readiness.service.ts` | section 6, slice 3 |
| ST-PLT02-003-BE-03 | - | - | `libs/reports/src/policies/minimum-set.policy.ts` | section 6, slice 3 |
| ST-PLT02-003-BE-04 | - | - | `libs/reports/src/ports/tenant-minimum-set-reader.port.ts` | section 6, slice 3 |
| ST-PLT02-003-BE-05 | - | - | `libs/reports/src/ports/tenant-minimum-set-reader.fakes.ts` | section 6, slice 3 |
| ST-PLT02-003-BE-06 | - | - | `libs/reports/src/errors/tenant-not-ready.exception.ts` | section 6, slice 3 |
| ST-PLT02-003-BE-07 | - | - | `libs/tenants/src/ports/tenant-resolver.port.ts` | section 6, slice 3 |
| ST-PLT02-003-BE-08 | - | - | `libs/tenants/src/services/tenant-resolver.service.ts` | section 6, slice 3 |
| ST-PLT02-003-BE-09 | - | - | `libs/tenants/src/ports/tenant-resolver.fakes.ts` | section 6, slice 3 |
| ST-PLT02-003-BE-10 | - | - | `libs/security/src/guards/tenant-open.guard.ts` | section 6, slice 3 |
| ST-PLT02-003-BE-11 | AC-US-PLT02-003-06 | TC-PLT02-003-S02 | `apps/control-panel/src/commands/record-platform-action.command.ts` | section 6, slice 3 |
| ST-PLT02-003-BE-12 | AC-US-PLT02-003-05 | TC-PLT02-003-S01 | `tests/tenancy/new-tenant-isolation.probe.ts` | section 6, slice 3 |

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
| P-4 | Tenant status values created, configured, open, suspended, offboarded; and LLD-EPIC-CNT-01 has its own TenantStatusReaderPort (statusOf) | {blue}TNT-01 confirms the names and owns the enum; TenantOpenGuard follows; CNT-01 uses TenantResolverPort.statusOf instead of its own port (one reader){/blue} | open |
| P-5 | TenantOpenGuard must be in the fixed order of SecureBootstrap.apply (after SessionGuard, before RouteGuard) | {blue}Owner of PLT-01 adds it; platform class provided by this epic{/blue} | open |
| P-7 | How the resolver finds the tenant on a public route: host name, tenant code in the QR link, or key id of a signed call | {blue}All three are methods of TenantResolverPort; host name first{/blue} | open |
| TBD-PLT02-02 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md, the story and the pseudo-code. |
