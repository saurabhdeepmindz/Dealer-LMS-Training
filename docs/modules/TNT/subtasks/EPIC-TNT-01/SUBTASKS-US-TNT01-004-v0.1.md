# Sub-tasks · US-TNT01-004 Platform administrator suspends and reactivates a tenant (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-TNT01-004** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-TNT01-004 Platform administrator suspends and reactivates a tenant (phase 1) |
| Epic | EPIC-TNT-01 (Tenant onboarding and lifecycle) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md, slice 4; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 11 |
| Acceptance criteria | 18 (11 security) |
| Contracts | API-PLT-04, API-PLT-05 |
| Items decided later (TBD) | TBD-TNT01-03, TBD-TNT01-04 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-TNT01-004-01 | AC-TNT01-42-08 | Given an Active tenant and a reason, when API-PLT-04 is called, then the state becomes Suspended, the tenant's sessions end, sign-in and API calls of that tenant are refused with a clear message, no data is deleted, and a history row records who, when and why. | TC-TNT01-004-J01 | TC-TNT01-004-P01 | ST-TNT01-004-BE-01, ST-TNT01-004-BE-03 |
| AC-US-TNT01-004-02 | AC-TNT01-42-09 | Given a Suspend call without a reason, when API-PLT-04 is called, then it is refused with the standard error naming the field Reason and the state is unchanged. | TC-TNT01-004-J02 | TC-TNT01-004-P02 | ST-TNT01-004-BE-01, ST-TNT01-004-BE-03 |
| AC-US-TNT01-004-03 | AC-TNT01-42-10 | Given a Suspended tenant, when API-PLT-05 is called, then the state becomes Active, sign-in and API access work again, and a history row is written. | TC-TNT01-004-J03 | TC-TNT01-004-P03 | ST-TNT01-004-BE-01, ST-TNT01-004-BE-03 |
| AC-US-TNT01-004-04 | AC-TNT01-42-11 | Given a tenant in a state that does not allow the change (for example Reactivate on Active), when the call is made, then it is refused and the state stays unchanged. | TC-TNT01-004-J04 | TC-TNT01-004-P04 | ST-TNT01-004-BE-01, ST-TNT01-004-BE-03 |
| AC-US-TNT01-004-05 | AC-TNT01-44-07 | Given an Active tenant and a reason, when API-PLT-04 is called, then the tenant becomes Suspended, nothing is deleted, sign-in and API access stop, and the history shows who, when and why. | TC-TNT01-004-J05 | TC-TNT01-004-P05 | ST-TNT01-004-BE-01, ST-TNT01-004-BE-03 |
| AC-US-TNT01-004-06 | AC-TNT01-44-08 | Given a Suspended tenant, when API-PLT-05 is called, then the tenant becomes Active and service is restored with the same data. | TC-TNT01-004-J06 | TC-TNT01-004-P06 | ST-TNT01-004-BE-01, ST-TNT01-004-BE-03 |
| AC-US-TNT01-004-07 | AC-TNT01-X-01 | Given a suspended tenant, when staff or customers of that tenant reach sign-in or any API, then the answer is a clear 'programme paused' message and nothing is deleted. | TC-TNT01-004-J07 | TC-TNT01-004-P07 | ST-TNT01-004-BE-01, ST-TNT01-004-BE-03 |
| AC-US-TNT01-004-08 | AC-SEC-TNT01-42-01 | Given a Tenant Administrator, Content Owner or customer token, when API-PLT-04 or API-PLT-05 is called, then each is refused and a security-log entry is written. | TC-TNT01-004-S01 (security) | - | ST-TNT01-004-BE-01 |
| AC-US-TNT01-004-09 | AC-SEC-TNT01-42-02 | Given a button hidden for a role, when Suspend is called directly on the API as that role, then it is refused. | TC-TNT01-004-S02 (security) | - | ST-TNT01-004-BE-01, ST-TNT01-004-BE-11 |
| AC-US-TNT01-004-10 | AC-SEC-TNT01-42-05 | Given a Suspend or Reactivate sent twice, when the second arrives, then it has no second effect and writes no second history row. | TC-TNT01-004-S03 (security) | - | ST-TNT01-004-BE-01 |
| AC-US-TNT01-004-11 | AC-SEC-TNT01-42-06 | Given a state change, when it happens, then an audit entry with who, what, when, reason and result is written. | TC-TNT01-004-S04 (security) | - | ST-TNT01-004-BE-03 |
| AC-US-TNT01-004-12 | AC-SEC-TNT01-42-07 | Given a suspension, when it is saved, then the sessions of the tenant are revoked through the shared session-end function and none is left active. | TC-TNT01-004-S05 (security) | - | ST-TNT01-004-BE-03 |
| AC-US-TNT01-004-13 | AC-SEC-TNT01-44-01 | Given a caller who is not a Platform Administrator, when suspend or reactivate is called, then it is refused and logged. | TC-TNT01-004-S06 (security) | - | ST-TNT01-004-BE-01 |
| AC-US-TNT01-004-14 | AC-SEC-TNT01-44-02 | Given a tenant that is not allowed the change, when a state change is requested, then it is refused and the state is unchanged. | TC-TNT01-004-S07 (security) | - | ST-TNT01-004-BE-04, ST-TNT01-004-BE-06 |
| AC-US-TNT01-004-15 | AC-SEC-TNT01-44-03 | Given a double click or a retry on Suspend or Reactivate, when the second call arrives, then it has no second effect. | TC-TNT01-004-S08 (security) | - | ST-TNT01-004-BE-01 |
| AC-US-TNT01-004-16 | AC-SEC-TNT01-44-05 | Given a reason with markup or line breaks, when it is stored and shown in History or logs, then it is shown as text and line breaks are removed from log lines. | TC-TNT01-004-S09 (security) | - | ST-TNT01-004-BE-02, ST-TNT01-004-BE-08 |
| AC-US-TNT01-004-17 | AC-SEC-TNT01-44-07 | Given a suspension, when it is saved, then the tenant's sessions are revoked through the shared session-end function. | TC-TNT01-004-S10 (security) | - | ST-TNT01-004-BE-03 |
| AC-US-TNT01-004-18 | AC-SEC-TNT01-44-09 | Given a suspend or reactivate, when it happens, then an audit entry with who, what, when, reason and result is written. | TC-TNT01-004-S11 (security) | - | ST-TNT01-004-BE-03 |

| Contract | Contract check | Card |
|---|---|---|
| API-PLT-04 | TC-TNT01-004-C04 | ST-TNT01-004-BE-01 |
| API-PLT-05 | TC-TNT01-004-C05 | ST-TNT01-004-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AuditWriter | ST-PLT01-012-BE-01 | ST-TNT01-004-BE-03 |
| IdempotencyInterceptor | ST-PLT01-005-BE-03 | ST-TNT01-004-BE-03 |
| LogMasker | ST-PLT01-011-BE-02 | ST-TNT01-004-BE-08 |
| SafeHeaderValue | ST-PLT01-002-BE-03 | ST-TNT01-004-BE-08 |
| SessionEnd | ST-PLT01-010-BE-06 | ST-TNT01-004-BE-03 |
| StatusTransitionPolicy | ST-PLT01-005-BE-01 | ST-TNT01-004-BE-03, ST-TNT01-004-BE-04 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-TNT01-004-BE-02 |
| TransactionHelper | ST-PLT01-006-BE-01 | ST-TNT01-004-BE-03 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| TenantRepository | ST-TNT01-001-BE-07 | ST-TNT01-004-BE-04 |
| TenantHistoryWriter | ST-TNT01-002-BE-09 | ST-TNT01-004-BE-04 |
| TenantsConfig | ST-TNT01-002-BE-13 | ST-TNT01-004-BE-08 |

## 4. Work order (test first)

Start with card ST-TNT01-004-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-TNT01-004-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-TNT01-004-BE-09 | supporting unit test | TenantNoticePort: notifyAdministrators |
| 2 | ST-TNT01-004-BE-10 | supporting unit test | InMemoryTenantNotice: notifyAdministrators |
| 3 | ST-TNT01-004-BE-08 | TC-TNT01-004-S09 | ReasonTextPolicy: clean |
| 4 | ST-TNT01-004-BE-03 | TC-TNT01-004-J01, TC-TNT01-004-J02, TC-TNT01-004-J03, TC-TNT01-004-J04, TC-TNT01-004-J05, TC-TNT01-004-J06, TC-TNT01-004-J07, TC-TNT01-004-S04, TC-TNT01-004-S05, TC-TNT01-004-S10, TC-TNT01-004-S11 | TenantLifecycleService: suspend, reactivate |
| 5 | ST-TNT01-004-BE-04 | TC-TNT01-004-S07 | TenantStateService: change |
| 6 | ST-TNT01-004-BE-05 | supporting unit test | TenantStateReader: stateOf, exists, listPage |
| 7 | ST-TNT01-004-BE-06 | TC-TNT01-004-S07 | TenantTransitions: table |
| 8 | ST-TNT01-004-BE-07 | supporting unit test | TenantStatus: (enum: Active, Suspended, Offboarded; maps Active to open of LLD-EPIC-PLT-02) |
| 9 | ST-TNT01-004-BE-02 | TC-TNT01-004-S09 | SuspendTenantDto: (request class: reason) |
| 10 | ST-TNT01-004-BE-01 | TC-TNT01-004-P01, TC-TNT01-004-P02, TC-TNT01-004-P03, TC-TNT01-004-P04, TC-TNT01-004-P05, TC-TNT01-004-P06, TC-TNT01-004-P07, TC-TNT01-004-S01, TC-TNT01-004-S02, TC-TNT01-004-S03, TC-TNT01-004-S06, TC-TNT01-004-S08, TC-TNT01-004-C04, TC-TNT01-004-C05 | TenantLifecycleController: suspend, reactivate |
| 11 | ST-TNT01-004-BE-11 | TC-TNT01-004-S02 | TenantRbacMatrix: register |

## 5. The sub-tasks

### ST-TNT01-004-BE-01 TenantLifecycleController

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/controllers/tenants/tenant-lifecycle.controller.ts` (new). Test file: `backend/apps/admin-api/src/controllers/tenants/tenant-lifecycle.controller.spec.ts`. |
| Classes and methods | TenantLifecycleController: suspend, reactivate |
| What to do | **Call IdempotencyInterceptor** (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03) for control A04; do not rebuild it.<br>`suspend`:<br>1. Route: POST /api/admin/v1/platform/tenants/{tenantId}/suspend (contract API-PLT-04).<br>2. Refusals the contract names: 409 INVALID_STATE; 400 BAD_REQUEST; 404 NOT_FOUND; 401 UNAUTHORIZED; 403 FORBIDDEN; 422 VALIDATION_FAILED; 429 RATE_LIMITED.<br>3. Call the service of the story; do no work here.<br>`reactivate`:<br>1. Route: POST /api/admin/v1/platform/tenants/{tenantId}/suspend (contract API-PLT-04).<br>2. Refusals the contract names: 409 INVALID_STATE; 400 BAD_REQUEST; 404 NOT_FOUND; 401 UNAUTHORIZED; 403 FORBIDDEN; 422 VALIDATION_FAILED; 429 RATE_LIMITED.<br>3. Call the service of the story; do no work here.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | SuspendTenantDto (ST-TNT01-004-BE-02) |
| Test first | Cases TC-TNT01-004-C04, TC-TNT01-004-C05, TC-TNT01-004-P01, TC-TNT01-004-P02, TC-TNT01-004-P03, TC-TNT01-004-P04, TC-TNT01-004-P05, TC-TNT01-004-P06, TC-TNT01-004-P07, TC-TNT01-004-S01, TC-TNT01-004-S02, TC-TNT01-004-S03, TC-TNT01-004-S06, TC-TNT01-004-S08. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/apps/admin-api/src/controllers/tenants/tenant-lifecycle.controller.ts` |
| OWASP | A01, A04, A07, A09 · AC-SEC-TNT01-42-01; AC-SEC-TNT01-42-05; AC-SEC-TNT01-44-01; AC-SEC-TNT01-44-03; AC-SEC-TNT01-44-07; AC-SEC-TNT01-44-09 · A repeated Suspend or Reactivate has no second effect and writes no second history row; Also proved here, built in another card: AC-SEC-TNT01-42-01 Only a Platform Administrator may list, suspend or offboard tenants; others are refused and logged (built in ST-TNT01-001-BE-01, Reuse RouteGuard, RequirePermission (LLD-EPIC-PLT-01)); AC-SEC-TNT01-44-01 Only a Platform Administrator may read, suspend or offboard a tenant; others are refused and logged (built in ST-TNT01-003-BE-01, Reuse RouteGuard, RequirePermission (LLD-EPIC-PLT-01)); AC-SEC-TNT01-44-03 A double click or retry on Offboard has no second effect (built in ST-TNT01-005-BE-01, Reuse IdempotencyInterceptor (LLD-EPIC-PLT-01)); AC-SEC-TNT01-44-07 Offboarding ends every session of the tenant through the shared function (built in ST-TNT01-005-BE-03, Reuse SessionEnd (LLD-EPIC-PLT-01)); AC-SEC-TNT01-44-09 Every suspend, reactivate and offboard is audited with who, what, when, reason and result (built in ST-TNT01-005-BE-03, Reuse AuditWriter (LLD-EPIC-PLT-01)) |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT01-004-C04, TC-TNT01-004-C05, TC-TNT01-004-P01, TC-TNT01-004-P02, TC-TNT01-004-P03, TC-TNT01-004-P04, TC-TNT01-004-P05, TC-TNT01-004-P06, TC-TNT01-004-P07, TC-TNT01-004-S01, TC-TNT01-004-S02, TC-TNT01-004-S03, TC-TNT01-004-S06, TC-TNT01-004-S08). The security test TC-TNT01-004-S03 of AC-SEC-TNT01-42-05 passes, and `@owasp A04 AC-SEC-TNT01-42-05` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-004-BE-02 SuspendTenantDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/dtos/tenants/suspend-tenant.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/tenants/suspend-tenant.dto.spec.ts`. |
| Classes and methods | SuspendTenantDto: (request class: reason) |
| What to do | 1. LLD says: (request class: reason)<br>2. The fields of API-PLT-04 (name, type, required, rule):<br>3. field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for each action; a repeat returns the first result with no second effect<br>4. field tenantId (path) : string : required yes : An Active tenant<br>5. field reason : string 1 to 500 : required yes : Plain text; line breaks are removed from log lines<br>6. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Cases TC-TNT01-004-S09. Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/apps/admin-api/src/dtos/tenants/suspend-tenant.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT01-004-S09). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-004-BE-03 TenantLifecycleService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/services/tenant-lifecycle.service.ts` (new). Test file: `backend/apps/admin-api/src/services/tenant-lifecycle.service.spec.ts`. |
| Classes and methods | TenantLifecycleService: suspend, reactivate |
| What to do | **Call SessionEnd** (LLD-EPIC-PLT-01, ST-PLT01-010-BE-06) for control A07; do not rebuild it.<br>**Call AuditWriter** (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01) for control A09; do not rebuild it.<br>`suspend`:<br>1. TenantStateService.change(tenant, Suspended, reason) in one transaction (TransactionHelper.run): row lock, StatusTransitionPolicy.assertAllowed with TenantTransitions, new state, one history row (a repeat finds the state already set: no second row; IdempotencyInterceptor returns the first answer).<br>2. AuditWriter.record with who, what, when, reason and result.<br>3. After the commit SessionEnd.end(tenant, 'tenant suspended') ends every session of the tenant and TenantStateReader's cache is cleared.<br>4. TenantNoticePort.notifyAdministrators.<br>`reactivate`: Same steps for Suspended to Active; no session is restored (people sign in again); audit entry; notice to the tenant administrators. |
| Depends on | TenantStateService.change (ST-TNT01-004-BE-04); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); SessionEnd.end (LLD-EPIC-PLT-01, ST-PLT01-010-BE-06); TenantNoticePort.notifyAdministrators (ST-TNT01-004-BE-09); StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01); TenantTransitions (ST-TNT01-004-BE-06); IdempotencyInterceptor (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); TenantStateReader (ST-TNT01-004-BE-05) |
| Test first | Cases TC-TNT01-004-J01, TC-TNT01-004-J02, TC-TNT01-004-J03, TC-TNT01-004-J04, TC-TNT01-004-J05, TC-TNT01-004-J06, TC-TNT01-004-J07, TC-TNT01-004-S04, TC-TNT01-004-S05, TC-TNT01-004-S10, TC-TNT01-004-S11. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/apps/admin-api/src/services/tenant-lifecycle.service.ts` |
| OWASP | A07, A09 · AC-SEC-TNT01-42-06; AC-SEC-TNT01-42-07 · A suspension ends every session of the tenant through the shared function; Every state change is audited with who, what, when, reason and result |
| Rollback test | Make the second write fail and show that the first is undone (one transaction); a supporting test that carries US-TNT01-004. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT01-004-J01, TC-TNT01-004-J02, TC-TNT01-004-J03, TC-TNT01-004-J04, TC-TNT01-004-J05, TC-TNT01-004-J06, TC-TNT01-004-J07, TC-TNT01-004-S04, TC-TNT01-004-S05, TC-TNT01-004-S10, TC-TNT01-004-S11). The security test TC-TNT01-004-S04 of AC-SEC-TNT01-42-06 passes, and `@owasp A09 AC-SEC-TNT01-42-06` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-TNT01-004-S05 of AC-SEC-TNT01-42-07 passes, and `@owasp A07 AC-SEC-TNT01-42-07` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-004-BE-04 TenantStateService

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/tenants/src/services/tenant-state.service.ts` (new). Test file: `backend/libs/tenants/src/services/tenant-state.service.spec.ts`. |
| Classes and methods | TenantStateService: change |
| What to do | **Call StatusTransitionPolicy** (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01) for control A04; do not rebuild it.<br>`change`:<br>1. TenantRepository.findById with lock.<br>2. StatusTransitionPolicy.assertAllowed(TenantTransitions.table, from, to): a change not allowed is refused and the state is unchanged.<br>3. ReasonTextPolicy.clean (plain text, line breaks removed from log lines).<br>4. TenantRepository.setState; TenantHistoryWriter.append. |
| Depends on | StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01); ReasonTextPolicy.clean (ST-TNT01-004-BE-08); TenantRepository.setState (ST-TNT01-001-BE-07); TenantHistoryWriter.append (ST-TNT01-002-BE-09); TenantTransitions.table (ST-TNT01-004-BE-06) |
| Test first | Cases TC-TNT01-004-S07. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/libs/tenants/src/services/tenant-state.service.ts` |
| OWASP | A04 · AC-SEC-TNT01-44-02 · A change the state table does not allow is refused and the state stays |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT01-004-S07). The security test TC-TNT01-004-S07 of AC-SEC-TNT01-44-02 passes, and `@owasp A04 AC-SEC-TNT01-44-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-004-BE-05 TenantStateReader

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/tenants/src/services/tenant-state-reader.service.ts` (new). Test file: `backend/libs/tenants/src/services/tenant-state-reader.service.spec.ts`. |
| Classes and methods | TenantStateReader: stateOf, exists, listPage |
| What to do | **Call FailClosedRunner** (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04) for control A04; do not rebuild it.<br>`stateOf`:<br>1. Read the state through the short cache (suggested 30 seconds, to confirm); an unknown tenant or an error returns 'not open' (fail closed, AC-SEC-TNT01-X-01).<br>2. The cache entry is cleared on every state change.<br>`exists`: Return true when the tenant row exists; used by TNT-02 before a mapping or a limit.<br>`listPage`: Return tenant id, name and state for the page asked, with the platform page limits; no customer data. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-TNT01-004. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/libs/tenants/src/services/tenant-state-reader.service.ts` |
| OWASP | A04 · AC-SEC-TNT01-X-01 · An error inside the tenant or permission check refuses the request; it never allows |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-004-BE-06 TenantTransitions

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/tenants/src/constants/tenant-transitions.constants.ts` (new). Test file: `backend/libs/tenants/src/constants/tenant-transitions.constants.spec.ts`. |
| Classes and methods | TenantTransitions: table |
| What to do | `table`:<br>1. Active to Suspended (suspend), Suspended to Active (reactivate), Active to Offboarded and Suspended to Offboarded (offboard, to confirm); every other pair is not allowed.<br>2. Offboarded is final: no change leaves it (AC-SEC-TNT01-44-02). The table is data; no state name is written in a service. |
| Depends on | none (can start at once) |
| Test first | Cases TC-TNT01-004-S07. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/libs/tenants/src/constants/tenant-transitions.constants.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT01-004-S07). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-004-BE-07 TenantStatus

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/tenants/src/enums/tenant-status.enum.ts` (new). Test file: `backend/libs/tenants/src/enums/tenant-status.enum.spec.ts`. |
| Classes and methods | TenantStatus: (enum: Active, Suspended, Offboarded; maps Active to open of LLD-EPIC-PLT-02) |
| What to do | 1. LLD says: (enum: Active, Suspended, Offboarded; maps Active to open of LLD-EPIC-PLT-02)<br>2. Per the LLD slice 4: (enum: Active, Suspended, Offboarded; maps Active to open of LLD-EPIC-PLT-02) |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-TNT01-004. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/libs/tenants/src/enums/tenant-status.enum.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-004-BE-08 ReasonTextPolicy

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/tenants/src/policies/reason-text.policy.ts` (new). Test file: `backend/libs/tenants/src/policies/reason-text.policy.spec.ts`. |
| Classes and methods | ReasonTextPolicy: clean |
| What to do | **Call SafeHeaderValue, LogMasker** (LLD-EPIC-PLT-01) for control A03; do not rebuild it.<br>`clean`:<br>1. Trim, refuse empty text and text longer than the reason length of TenantsConfig; keep markup as text (it is encoded on output).<br>2. Remove line breaks from the version written to log lines (SafeHeaderValue.clean and LogMasker); the stored reason keeps its text (AC-SEC-TNT01-44-05). |
| Depends on | TenantsConfig (ST-TNT01-002-BE-13); SafeHeaderValue.clean (LLD-EPIC-PLT-01, ST-PLT01-002-BE-03); LogMasker (LLD-EPIC-PLT-01, ST-PLT01-011-BE-02) |
| Test first | Cases TC-TNT01-004-S09. Unit test: each rule at its limit, one below and one above. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/libs/tenants/src/policies/reason-text.policy.ts` |
| OWASP | A03 · AC-SEC-TNT01-44-05 · A reason with markup or line breaks is stored and shown as text; line breaks are removed from log lines |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT01-004-S09). The security test TC-TNT01-004-S09 of AC-SEC-TNT01-44-05 passes, and `@owasp A03 AC-SEC-TNT01-44-05` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-004-BE-09 TenantNoticePort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/tenants/src/ports/tenant-notice.port.ts` (new). Test file: `backend/libs/tenants/src/ports/tenant-notice.port.spec.ts`. |
| Classes and methods | TenantNoticePort: notifyAdministrators |
| What to do | Contract of notifyAdministrators: input, answer and refusals as in the register of LLD section 3 (TBD-TNT01-04: tells the tenant administrators of a suspension or reactivation; stand-in until the notification path exists.). |
| Depends on | none (can start at once) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-TNT01-004. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/libs/tenants/src/ports/tenant-notice.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-004-BE-10 InMemoryTenantNotice

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/tenants/src/ports/tenant-notice.fakes.ts` (new). Test file: `backend/libs/tenants/src/ports/tenant-notice.fakes.spec.ts`. |
| Classes and methods | InMemoryTenantNotice: notifyAdministrators |
| What to do | `notifyAdministrators`: Behave as the real class will, from the values given to seed(); keep everything in memory. |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-TNT01-004. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/libs/tenants/src/ports/tenant-notice.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-004-BE-11 TenantRbacMatrix

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/tests/rbac/tenant-rbac.ts` (new). Test file: `backend/tests/rbac/tenant-rbac.spec.ts`. |
| Classes and methods | TenantRbacMatrix: register |
| What to do | **Call RbacMatrix** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-17) for control A01; do not rebuild it.<br>`register`: Add API-PLT-01 to 06 with permission platform.tenants.*: allowed for Platform Administrator only; every other role and no session are refused with the standard error and a security-log entry (AC-SEC-TNT01-42-02). |
| Depends on | none (can start at once) |
| Test first | Cases TC-TNT01-004-S02. This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/tests/rbac/tenant-rbac.ts` |
| OWASP | A01 · AC-SEC-TNT01-42-02 · A hidden Suspend button is still refused when the API is called directly as that role |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT01-004-S02). The security test TC-TNT01-004-S02 of AC-SEC-TNT01-42-02 passes, and `@owasp A01 AC-SEC-TNT01-42-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-TNT01-004-BE-01 | AC-US-TNT01-004-01, AC-US-TNT01-004-02, AC-US-TNT01-004-03, AC-US-TNT01-004-04, AC-US-TNT01-004-05, AC-US-TNT01-004-06, AC-US-TNT01-004-07, AC-US-TNT01-004-08, AC-US-TNT01-004-09, AC-US-TNT01-004-10, AC-US-TNT01-004-13, AC-US-TNT01-004-15 | TC-TNT01-004-P01, TC-TNT01-004-P02, TC-TNT01-004-P03, TC-TNT01-004-P04, TC-TNT01-004-P05, TC-TNT01-004-P06, TC-TNT01-004-P07, TC-TNT01-004-S01, TC-TNT01-004-S02, TC-TNT01-004-S03, TC-TNT01-004-S06, TC-TNT01-004-S08, TC-TNT01-004-C04, TC-TNT01-004-C05 | `backend/apps/admin-api/src/controllers/tenants/tenant-lifecycle.controller.ts` | section 6, slice 4 |
| ST-TNT01-004-BE-02 | AC-US-TNT01-004-16 | TC-TNT01-004-S09 | `backend/apps/admin-api/src/dtos/tenants/suspend-tenant.dto.ts` | section 6, slice 4 |
| ST-TNT01-004-BE-03 | AC-US-TNT01-004-01, AC-US-TNT01-004-02, AC-US-TNT01-004-03, AC-US-TNT01-004-04, AC-US-TNT01-004-05, AC-US-TNT01-004-06, AC-US-TNT01-004-07, AC-US-TNT01-004-11, AC-US-TNT01-004-12, AC-US-TNT01-004-17, AC-US-TNT01-004-18 | TC-TNT01-004-J01, TC-TNT01-004-J02, TC-TNT01-004-J03, TC-TNT01-004-J04, TC-TNT01-004-J05, TC-TNT01-004-J06, TC-TNT01-004-J07, TC-TNT01-004-S04, TC-TNT01-004-S05, TC-TNT01-004-S10, TC-TNT01-004-S11 | `backend/apps/admin-api/src/services/tenant-lifecycle.service.ts` | section 6, slice 4 |
| ST-TNT01-004-BE-04 | AC-US-TNT01-004-14 | TC-TNT01-004-S07 | `backend/libs/tenants/src/services/tenant-state.service.ts` | section 6, slice 4 |
| ST-TNT01-004-BE-05 | - | - | `backend/libs/tenants/src/services/tenant-state-reader.service.ts` | section 6, slice 4 |
| ST-TNT01-004-BE-06 | AC-US-TNT01-004-14 | TC-TNT01-004-S07 | `backend/libs/tenants/src/constants/tenant-transitions.constants.ts` | section 6, slice 4 |
| ST-TNT01-004-BE-07 | - | - | `backend/libs/tenants/src/enums/tenant-status.enum.ts` | section 6, slice 4 |
| ST-TNT01-004-BE-08 | AC-US-TNT01-004-16 | TC-TNT01-004-S09 | `backend/libs/tenants/src/policies/reason-text.policy.ts` | section 6, slice 4 |
| ST-TNT01-004-BE-09 | - | - | `backend/libs/tenants/src/ports/tenant-notice.port.ts` | section 6, slice 4 |
| ST-TNT01-004-BE-10 | - | - | `backend/libs/tenants/src/ports/tenant-notice.fakes.ts` | section 6, slice 4 |
| ST-TNT01-004-BE-11 | AC-US-TNT01-004-09 | TC-TNT01-004-S02 | `backend/tests/rbac/tenant-rbac.ts` | section 6, slice 4 |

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
| P-10 | Status values: this epic and the stories use Active, Suspended, Offboarded; LLD-EPIC-PLT-02 (point P-4) uses created, configured, open, suspended, offboarded | {blue}TenantStatus keeps the three stored states of the stories; open is Active; created and configured are set-up steps owned by the foundation epic and need a decision (store as extra states or as a flag){/blue} | open |
| TBD-TNT01-03/TBD-TNT01-04 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md, the story and the pseudo-code. |
