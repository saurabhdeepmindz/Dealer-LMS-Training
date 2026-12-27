# Sub-tasks · US-TNT01-005 Platform administrator offboards a tenant (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-TNT01-005** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-TNT01-005 Platform administrator offboards a tenant (phase 1) |
| Epic | EPIC-TNT-01 (Tenant onboarding and lifecycle) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md, slice 5; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 9 |
| Acceptance criteria | 11 (8 security) |
| Contracts | API-PLT-06 |
| Items decided later (TBD) | TBD-TNT01-05 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-TNT01-005-01 | AC-TNT01-44-11 | Given a reason and the tenant code, when API-PLT-06 is called, then the tenant becomes Offboarded, its sessions and API keys end, the deletion of customer data and keys is scheduled, an offboarding record is kept, and a history row is written. | TC-TNT01-005-J01 | TC-TNT01-005-P01 | ST-TNT01-005-BE-01, ST-TNT01-005-BE-03 |
| AC-US-TNT01-005-02 | AC-TNT01-44-12 | Given a missing reason, or a tenant code that does not match, when API-PLT-06 is called, then it is refused with the standard error and nothing changes. | TC-TNT01-005-J02 | TC-TNT01-005-P02 | ST-TNT01-005-BE-01, ST-TNT01-005-BE-03 |
| AC-US-TNT01-005-03 | AC-TNT01-44-13 | Given an Offboarded tenant, when any change is called (Suspend, Reactivate, Offboard), then it is refused; Offboarded has no next state. | TC-TNT01-005-J03 | TC-TNT01-005-P03 | ST-TNT01-005-BE-01, ST-TNT01-005-BE-03 |
| AC-US-TNT01-005-04 | AC-SEC-TNT01-42-01 | Given a Tenant Administrator, Content Owner or customer token, when API-PLT-06 is called, then it is refused and a security-log entry is written. | TC-TNT01-005-S01 (security) | - | ST-TNT01-005-BE-01 |
| AC-US-TNT01-005-05 | AC-SEC-TNT01-44-01 | Given a caller who is not a Platform Administrator, when API-PLT-06 is called, then it is refused and logged. | TC-TNT01-005-S02 (security) | - | ST-TNT01-005-BE-01 |
| AC-US-TNT01-005-06 | AC-SEC-TNT01-44-02 | Given a tenant that is not allowed the change, when offboarding is requested, then it is refused and the state is unchanged. | TC-TNT01-005-S03 (security) | - | ST-TNT01-005-BE-03 |
| AC-US-TNT01-005-07 | AC-SEC-TNT01-44-03 | Given a double click or a retry on Offboard, when the second call arrives, then it has no second effect. | TC-TNT01-005-S04 (security) | - | ST-TNT01-005-BE-01 |
| AC-US-TNT01-005-08 | AC-SEC-TNT01-44-04 | Given Offboard, when a step fails (data, keys, sessions), then every earlier write of the action is undone and the caller gets the standard error. | TC-TNT01-005-S05 (security) | - | ST-TNT01-005-BE-03 |
| AC-US-TNT01-005-09 | AC-SEC-TNT01-44-05 | Given a reason with markup or line breaks, when it is stored and shown in History or logs, then it is shown as text and line breaks are removed from log lines. | TC-TNT01-005-S06 (security) | - | ST-TNT01-005-BE-02 |
| AC-US-TNT01-005-10 | AC-SEC-TNT01-44-07 | Given an offboarding, when it is saved, then the tenant's sessions are revoked through the shared session-end function. | TC-TNT01-005-S07 (security) | - | ST-TNT01-005-BE-03 |
| AC-US-TNT01-005-11 | AC-SEC-TNT01-44-09 | Given an offboard, when it happens, then an audit entry with who, what, when, reason and result is written. | TC-TNT01-005-S08 (security) | - | ST-TNT01-005-BE-03 |

| Contract | Contract check | Card |
|---|---|---|
| API-PLT-06 | TC-TNT01-005-C06 | ST-TNT01-005-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AuditWriter | ST-PLT01-012-BE-01 | ST-TNT01-005-BE-03 |
| BaseModel | ST-PLT01-001-BE-10 | ST-TNT01-005-BE-05 |
| SessionEnd | ST-PLT01-010-BE-06 | ST-TNT01-005-BE-03 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-TNT01-005-BE-02 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-TNT01-005-BE-09 |
| TransactionHelper | ST-PLT01-006-BE-01 | ST-TNT01-005-BE-03 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| ShortCodePolicy | ST-TNT01-002-BE-06 | ST-TNT01-005-BE-03 |
| TenantsConfig | ST-TNT01-002-BE-13 | ST-TNT01-005-BE-04 |
| TenantStateService | ST-TNT01-004-BE-04 | ST-TNT01-005-BE-03 |
| ReasonTextPolicy | ST-TNT01-004-BE-08 | ST-TNT01-005-BE-03 |

## 4. Work order (test first)

Start with card ST-TNT01-005-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-TNT01-005-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-TNT01-005-BE-09 | supporting unit test | CreateOffboardingRecordMigration: up, down |
| 2 | ST-TNT01-005-BE-06 | supporting unit test | OffboardingRecord: (model, platform-owned) |
| 3 | ST-TNT01-005-BE-07 | supporting unit test | TenantKeyRevokerPort: revokeAll |
| 4 | ST-TNT01-005-BE-08 | supporting unit test | InMemoryTenantKeyRevoker: revokeAll |
| 5 | ST-TNT01-005-BE-04 | supporting unit test | RetentionPolicy: deletionDate |
| 6 | ST-TNT01-005-BE-05 | supporting unit test | OffboardingRecordRepository: save, find, markDeleted |
| 7 | ST-TNT01-005-BE-03 | TC-TNT01-005-J01, TC-TNT01-005-J02, TC-TNT01-005-J03, TC-TNT01-005-S03, TC-TNT01-005-S05, TC-TNT01-005-S07, TC-TNT01-005-S08 | TenantOffboardingService: offboard |
| 8 | ST-TNT01-005-BE-02 | TC-TNT01-005-S06 | OffboardTenantDto: (request class: reason, typed code) |
| 9 | ST-TNT01-005-BE-01 | TC-TNT01-005-P01, TC-TNT01-005-P02, TC-TNT01-005-P03, TC-TNT01-005-S01, TC-TNT01-005-S02, TC-TNT01-005-S04, TC-TNT01-005-C06 | TenantOffboardController: offboard |

## 5. The sub-tasks

### ST-TNT01-005-BE-01 TenantOffboardController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/admin-api/src/controllers/tenants/tenant-offboard.controller.ts` (new). Test file: `backend/apps/admin-api/src/controllers/tenants/tenant-offboard.controller.spec.ts`. |
| Classes and methods | TenantOffboardController: offboard |
| What to do | **Call IdempotencyInterceptor** (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03) for control A04; do not rebuild it.<br>`offboard`:<br>1. Route: POST /api/admin/v1/platform/tenants/{tenantId}/offboard (contract API-PLT-06).<br>2. Refusals the contract names: 422 CODE_MISMATCH; 409 INVALID_STATE; 404 NOT_FOUND; 400 BAD_REQUEST; 401 UNAUTHORIZED; 403 FORBIDDEN; 422 VALIDATION_FAILED; 429 RATE_LIMITED.<br>3. Call the service of the story; do no work here.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | OffboardTenantDto (ST-TNT01-005-BE-02) |
| Test first | Cases TC-TNT01-005-C06, TC-TNT01-005-P01, TC-TNT01-005-P02, TC-TNT01-005-P03, TC-TNT01-005-S01, TC-TNT01-005-S02, TC-TNT01-005-S04. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/apps/admin-api/src/controllers/tenants/tenant-offboard.controller.ts` |
| OWASP | A01, A03, A04 · AC-SEC-TNT01-42-01; AC-SEC-TNT01-44-01; AC-SEC-TNT01-44-02; AC-SEC-TNT01-44-03; AC-SEC-TNT01-44-05 · A double click or retry on Offboard has no second effect; Also proved here, built in another card: AC-SEC-TNT01-42-01 Only a Platform Administrator may list, suspend or offboard tenants; others are refused and logged (built in ST-TNT01-001-BE-01, Reuse RouteGuard, RequirePermission (LLD-EPIC-PLT-01)); AC-SEC-TNT01-44-01 Only a Platform Administrator may read, suspend or offboard a tenant; others are refused and logged (built in ST-TNT01-003-BE-01, Reuse RouteGuard, RequirePermission (LLD-EPIC-PLT-01)); AC-SEC-TNT01-44-02 A change the state table does not allow is refused and the state stays (built in ST-TNT01-004-BE-04, Reuse StatusTransitionPolicy (LLD-EPIC-PLT-01)); AC-SEC-TNT01-44-05 A reason with markup or line breaks is stored and shown as text; line breaks are removed from log lines (built in ST-TNT01-004-BE-08, Reuse SafeHeaderValue, LogMasker (LLD-EPIC-PLT-01)) |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT01-005-C06, TC-TNT01-005-P01, TC-TNT01-005-P02, TC-TNT01-005-P03, TC-TNT01-005-S01, TC-TNT01-005-S02, TC-TNT01-005-S04). The security test TC-TNT01-005-S04 of AC-SEC-TNT01-44-03 passes, and `@owasp A04 AC-SEC-TNT01-44-03` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-005-BE-02 OffboardTenantDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/dtos/tenants/offboard-tenant.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/tenants/offboard-tenant.dto.spec.ts`. |
| Classes and methods | OffboardTenantDto: (request class: reason, typed code) |
| What to do | 1. LLD says: (request class: reason, typed code)<br>2. The fields of API-PLT-06 (name, type, required, rule):<br>3. field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for each action; a repeat returns the first result with no second effect<br>4. field tenantId (path) : string : required yes : An Active or Suspended tenant<br>5. field reason : string 1 to 500 : required yes : Plain text<br>6. field tenantCode : string : required yes : Must equal the tenant's short code (compared without case)<br>7. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Cases TC-TNT01-005-S06. Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/apps/admin-api/src/dtos/tenants/offboard-tenant.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT01-005-S06). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-005-BE-03 TenantOffboardingService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/services/tenant-offboarding.service.ts` (new). Test file: `backend/apps/admin-api/src/services/tenant-offboarding.service.spec.ts`. |
| Classes and methods | TenantOffboardingService: offboard |
| What to do | **Call TransactionHelper** (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01) for control A04; do not rebuild it.<br>**Call SessionEnd** (LLD-EPIC-PLT-01, ST-PLT01-010-BE-06) for control A07; do not rebuild it.<br>**Call AuditWriter** (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01) for control A09; do not rebuild it.<br>`offboard`:<br>1. Role by the route; ReasonTextPolicy.clean on the reason; ShortCodePolicy.matches(typedCode, shortCode) ignoring case.<br>2. In one transaction (TransactionHelper.run): TenantStateService.change(Offboarded) (not allowed from this state: refused, state unchanged), OffboardingRecordRepository.save with RetentionPolicy.deletionDate, history row, TenantKeyRevokerPort.revokeAll, AuditWriter.record: if any step fails every earlier write is undone and the caller gets the standard error.<br>3. After the commit SessionEnd.end(tenant, 'tenant offboarded').<br>4. Answer with the deletion date. A double click or retry (same Idempotency-Key) has no second effect. |
| Depends on | ReasonTextPolicy.clean (ST-TNT01-004-BE-08); ShortCodePolicy.matches (ST-TNT01-002-BE-06); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); TenantStateService.change (ST-TNT01-004-BE-04); OffboardingRecordRepository.save (ST-TNT01-005-BE-05); RetentionPolicy.deletionDate (ST-TNT01-005-BE-04); TenantKeyRevokerPort.revokeAll (ST-TNT01-005-BE-07); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); SessionEnd.end (LLD-EPIC-PLT-01, ST-PLT01-010-BE-06) |
| Test first | Cases TC-TNT01-005-J01, TC-TNT01-005-J02, TC-TNT01-005-J03, TC-TNT01-005-S03, TC-TNT01-005-S05, TC-TNT01-005-S07, TC-TNT01-005-S08. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/apps/admin-api/src/services/tenant-offboarding.service.ts` |
| OWASP | A04, A07, A09 · AC-SEC-TNT01-44-04; AC-SEC-TNT01-44-07; AC-SEC-TNT01-44-09 · A failing step of Offboard undoes every earlier write of the action; Offboarding ends every session of the tenant through the shared function; Every suspend, reactivate and offboard is audited with who, what, when, reason and result |
| Rollback test | Make the second write fail and show that the first is undone (one transaction); a supporting test that carries US-TNT01-005. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT01-005-J01, TC-TNT01-005-J02, TC-TNT01-005-J03, TC-TNT01-005-S03, TC-TNT01-005-S05, TC-TNT01-005-S07, TC-TNT01-005-S08). The security test TC-TNT01-005-S05 of AC-SEC-TNT01-44-04 passes, and `@owasp A04 AC-SEC-TNT01-44-04` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-TNT01-005-S07 of AC-SEC-TNT01-44-07 passes, and `@owasp A07 AC-SEC-TNT01-44-07` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-TNT01-005-S08 of AC-SEC-TNT01-44-09 passes, and `@owasp A09 AC-SEC-TNT01-44-09` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-005-BE-04 RetentionPolicy

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/tenants/src/policies/retention.policy.ts` (new). Test file: `backend/libs/tenants/src/policies/retention.policy.spec.ts`. |
| Classes and methods | RetentionPolicy: deletionDate |
| What to do | `deletionDate`: Add the retention days of TenantsConfig (90 assumed until the owner decides Q-020, TBD-TNT01-05) to the offboarding date; return the date only. |
| Depends on | TenantsConfig (ST-TNT01-002-BE-13) |
| Test first | Unit test: each rule at its limit, one below and one above. No case id of its own: it carries US-TNT01-005. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/libs/tenants/src/policies/retention.policy.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-005-BE-05 OffboardingRecordRepository

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/tenants/src/repositories/offboarding-record/contract.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/tenants/src/repositories/offboarding-record/contract.spec.ts`. |
| Classes and methods | OffboardingRecordRepository: save, find, markDeleted |
| What to do | `save`:<br>1. Query table offboarding_record through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: tenant_id, reason, by_user, at, deletion_due_on, data_deleted_at<br>`find`:<br>1. Read table offboarding_record by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: tenant_id, reason, by_user, at, deletion_due_on, data_deleted_at<br>`markDeleted`:<br>1. Change table offboarding_record with one conditional update (the WHERE clause holds the expected state), so that two callers at the same moment cannot both win; say how many rows changed.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: tenant_id, reason, by_user, at, deletion_due_on, data_deleted_at |
| Depends on | BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); OffboardingRecord (ST-TNT01-005-BE-06) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-TNT01-005. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/libs/tenants/src/repositories/offboarding-record/contract.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-005-BE-06 OffboardingRecord

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/tenants/src/models/offboarding-record.model.ts` (new). Test file: `backend/libs/tenants/src/models/offboarding-record.model.spec.ts`. |
| Classes and methods | OffboardingRecord: (model, platform-owned) |
| What to do | 1. LLD says: (model, platform-owned)<br>2. Table offboarding_record: tenant_id, reason, by_user, at, deletion_due_on, data_deleted_at<br>3. Rule: Kept after the data is deleted |
| Depends on | none (can start at once) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-TNT01-005. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/libs/tenants/src/models/offboarding-record.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-005-BE-07 TenantKeyRevokerPort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/tenants/src/ports/tenant-key-revoker.port.ts` (new). Test file: `backend/libs/tenants/src/ports/tenant-key-revoker.port.spec.ts`. |
| Classes and methods | TenantKeyRevokerPort: revokeAll |
| What to do | Contract of revokeAll: input, answer and refusals as in the register of LLD section 3 (Revokes the API keys of a tenant; implemented by the integrations epic (later phase); stand-in marks nothing.). |
| Depends on | none (can start at once) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-TNT01-005. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/libs/tenants/src/ports/tenant-key-revoker.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-005-BE-08 InMemoryTenantKeyRevoker

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/tenants/src/ports/tenant-key-revoker.fakes.ts` (new). Test file: `backend/libs/tenants/src/ports/tenant-key-revoker.fakes.spec.ts`. |
| Classes and methods | InMemoryTenantKeyRevoker: revokeAll |
| What to do | `revokeAll`: Behave as the real class will, from the values given to seed(); keep everything in memory. |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-TNT01-005. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/libs/tenants/src/ports/tenant-key-revoker.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-005-BE-09 CreateOffboardingRecordMigration

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/migrations/YYYYMMDDHHmm_create_offboarding_record.ts` (new). |
| Classes and methods | CreateOffboardingRecordMigration: up, down |
| What to do | `up`:<br>1. Create table offboarding_record with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>2. Columns of offboarding_record: tenant_id, reason, by_user, at, deletion_due_on, data_deleted_at<br>`down`: Drop offboarding_record in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-TNT01-005. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_offboarding_record.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-TNT01-005-BE-01 | AC-US-TNT01-005-01, AC-US-TNT01-005-02, AC-US-TNT01-005-03, AC-US-TNT01-005-04, AC-US-TNT01-005-05, AC-US-TNT01-005-07 | TC-TNT01-005-P01, TC-TNT01-005-P02, TC-TNT01-005-P03, TC-TNT01-005-S01, TC-TNT01-005-S02, TC-TNT01-005-S04, TC-TNT01-005-C06 | `backend/apps/admin-api/src/controllers/tenants/tenant-offboard.controller.ts` | section 6, slice 5 |
| ST-TNT01-005-BE-02 | AC-US-TNT01-005-09 | TC-TNT01-005-S06 | `backend/apps/admin-api/src/dtos/tenants/offboard-tenant.dto.ts` | section 6, slice 5 |
| ST-TNT01-005-BE-03 | AC-US-TNT01-005-01, AC-US-TNT01-005-02, AC-US-TNT01-005-03, AC-US-TNT01-005-06, AC-US-TNT01-005-08, AC-US-TNT01-005-10, AC-US-TNT01-005-11 | TC-TNT01-005-J01, TC-TNT01-005-J02, TC-TNT01-005-J03, TC-TNT01-005-S03, TC-TNT01-005-S05, TC-TNT01-005-S07, TC-TNT01-005-S08 | `backend/apps/admin-api/src/services/tenant-offboarding.service.ts` | section 6, slice 5 |
| ST-TNT01-005-BE-04 | - | - | `backend/libs/tenants/src/policies/retention.policy.ts` | section 6, slice 5 |
| ST-TNT01-005-BE-05 | - | - | `backend/libs/tenants/src/repositories/offboarding-record/contract.ts` | section 6, slice 5 |
| ST-TNT01-005-BE-06 | - | - | `backend/libs/tenants/src/models/offboarding-record.model.ts` | section 6, slice 5 |
| ST-TNT01-005-BE-07 | - | - | `backend/libs/tenants/src/ports/tenant-key-revoker.port.ts` | section 6, slice 5 |
| ST-TNT01-005-BE-08 | - | - | `backend/libs/tenants/src/ports/tenant-key-revoker.fakes.ts` | section 6, slice 5 |
| ST-TNT01-005-BE-09 | - | - | `backend/migrations/YYYYMMDDHHmm_create_offboarding_record.ts` | section 6, slice 5 |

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
| TBD-TNT01-05 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md, the story and the pseudo-code. |
