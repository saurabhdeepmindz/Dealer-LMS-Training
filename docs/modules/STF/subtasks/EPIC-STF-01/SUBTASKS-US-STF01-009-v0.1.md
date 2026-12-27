# Sub-tasks · US-STF01-009 Platform checks role, level and tenant on every request (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-STF01-009** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-STF01-009 Platform checks role, level and tenant on every request (phase 1) |
| Epic | EPIC-STF-01 (Staff sign-in, roles and permissions) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-STF-01-staff-signin-roles-v0.1.md, slice 9; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 10 |
| Acceptance criteria | 7 (4 security) |
| Contracts | none (internal story) |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-STF01-009-01 | AC-STF01-X-02 | Given the five roles, when the permission table is read, then Platform Administrator acts at platform scope, Tenant Administrator and Content Owner in their own tenant, Dealer Administrator and Dealer Staff in their own dealer, as in the HLD v3 role table. | TC-STF01-009-J01 | TC-STF01-009-P01 | ST-STF01-009-BE-01 |
| AC-US-STF01-009-02 | AC-STF01-X-01 | Given an access token, when any request arrives, then the platform checks role and tenant from the token, never from a value in the request. | TC-STF01-009-J02 | TC-STF01-009-P02 | ST-STF01-009-BE-01 |
| AC-US-STF01-009-03 | AC-STF01-X-03 | Given a user at one level, when they invite, deactivate or re-role, then the target must be at their own level or below within their own scope. | TC-STF01-009-J03 | TC-STF01-009-P03 | ST-STF01-009-BE-01 |
| AC-US-STF01-009-04 | AC-SEC-STF01-X-01 | Given a route that is not on the written public list, when it is called without a valid token, then it is refused and a security-log entry is written. | TC-STF01-009-S01 (security) | - | ST-STF01-009-BE-08 |
| AC-US-STF01-009-05 | AC-SEC-STF01-X-02 | Given an error inside the permission or token check, when the request is handled, then it is refused, never allowed. | TC-STF01-009-S02 (security) | - | ST-STF01-009-BE-01 |
| AC-US-STF01-009-06 | AC-SEC-STF01-25-03 | Given a token from tenant A, when it is used on a record of tenant B, then the record is not returned or changed. | TC-STF01-009-S03 (security) | - | ST-STF01-009-BE-02, ST-STF01-009-BE-10 |
| AC-US-STF01-009-07 | AC-SEC-STF01-39-01 | Given a button hidden for a role, when the same action is called directly on the API as that role, then it is refused. | TC-STF01-009-S04 (security) | - | ST-STF01-009-BE-09 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| FailClosedRunner | ST-PLT01-007-BE-04 | ST-STF01-009-BE-01 |
| PermissionResolver | ST-PLT01-001-BE-04 | ST-STF01-009-BE-02 |
| PublicRouteList | ST-PLT01-001-BE-02 | ST-STF01-009-BE-08 |
| RouteInventory | ST-PLT01-001-BE-16 | ST-STF01-009-BE-08 |
| SecurityEventEmitter | ST-PLT01-013-BE-01 | ST-STF01-009-BE-01 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-STF01-009-BE-06 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| RoleLevelPolicy | ST-STF01-005-BE-04 | ST-STF01-009-BE-01 |

## 4. Work order (test first)

Start with card ST-STF01-009-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-STF01-009-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-STF01-009-BE-08 | TC-STF01-009-S01 | PublicRoutes: list |
| 2 | ST-STF01-009-BE-06 | supporting unit test | CreateStaffRoleMigration: up, down |
| 3 | ST-STF01-009-BE-03 | supporting unit test | StaffRole: (model, platform-owned) |
| 4 | ST-STF01-009-BE-04 | supporting unit test | StaffRoleRepository: all, byCode |
| 5 | ST-STF01-009-BE-01 | TC-STF01-009-J01, TC-STF01-009-P01, TC-STF01-009-J02, TC-STF01-009-P02, TC-STF01-009-J03, TC-STF01-009-P03, TC-STF01-009-S02 | RoleCatalogue: load, permissionsOf, menuFor, assignableBy, refresh |
| 6 | ST-STF01-009-BE-02 | TC-STF01-009-S03 | StaffRolePermissionReader: read |
| 7 | ST-STF01-009-BE-05 | supporting unit test | StaffRoleCode: (enum of the five roles) |
| 8 | ST-STF01-009-BE-07 | supporting unit test | StaffRolesSeed: run |
| 9 | ST-STF01-009-BE-09 | TC-STF01-009-S04 | StaffRbacMatrix: register |
| 10 | ST-STF01-009-BE-10 | TC-STF01-009-S03 | StaffTenancyProbe: register |

## 5. The sub-tasks

### ST-STF01-009-BE-01 RoleCatalogue

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/security/src/services/role-catalogue.service.ts` (new). Test file: `backend/libs/security/src/services/role-catalogue.service.spec.ts`. |
| Classes and methods | RoleCatalogue: load, permissionsOf, menuFor, assignableBy, refresh |
| What to do | **Call FailClosedRunner** (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04) for control A04; do not rebuild it.<br>`load`:<br>1. Read all rows of StaffRoleRepository.all once and keep them in memory; the five roles are Platform Administrator, Tenant Administrator, Content Owner, Dealer Administrator, Dealer Staff.<br>2. The two dealer roles exist as rows only; their sign-in comes in a later phase.<br>`permissionsOf`:<br>1. Run the lookup inside FailClosedRunner.run: a missing table or an unknown role code returns no permissions, and SecurityEventEmitter.emit writes a security-log entry (AC-SEC-STF01-X-02).<br>2. Return a copy so the caller cannot change the cached row.<br>`menuFor`: Return the menu items stored on the role row; the menu is only a convenience for the screen, every route is checked again on the server.<br>`assignableBy`: Take the caller's role level; return the roles at that level or below with code, plain description and the flag 'may give' (RoleLevelPolicy rule); used by API-ACC-07.<br>`refresh`: Call load again and replace the cache in one step; called by the migration, the seed or a platform action after a role row changes.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | StaffRoleRepository.all (ST-STF01-009-BE-04); FailClosedRunner.run (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04); SecurityEventEmitter.emit (LLD-EPIC-PLT-01, ST-PLT01-013-BE-01); RoleLevelPolicy (ST-STF01-005-BE-04) |
| Test first | Cases TC-STF01-009-J01, TC-STF01-009-J02, TC-STF01-009-J03, TC-STF01-009-P01, TC-STF01-009-P02, TC-STF01-009-P03, TC-STF01-009-S02. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/libs/security/src/services/role-catalogue.service.ts` |
| OWASP | A04 · AC-SEC-STF01-X-02 · An error inside the permission or token check refuses; it never allows |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-STF01-009-J01, TC-STF01-009-J02, TC-STF01-009-J03, TC-STF01-009-P01, TC-STF01-009-P02, TC-STF01-009-P03, TC-STF01-009-S02). The security test TC-STF01-009-S02 of AC-SEC-STF01-X-02 passes, and `@owasp A04 AC-SEC-STF01-X-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-009-BE-02 StaffRolePermissionReader

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/security/src/services/staff-role-permission-reader.service.ts` (new). Test file: `backend/libs/security/src/services/staff-role-permission-reader.service.spec.ts`. |
| Classes and methods | StaffRolePermissionReader: read |
| What to do | **Call TenantContext, TenancyProbe** (LLD-EPIC-PLT-01) for control A01; do not rebuild it.<br>`read`: Map the caller (role code, tenant) to the permission set from RoleCatalogue.permissionsOf; PermissionResolver (PLT-01) calls it on every request. Role and tenant come from the verified token, never from a body, path or query. |
| Depends on | RoleCatalogue.permissionsOf (ST-STF01-009-BE-01); PermissionResolver (LLD-EPIC-PLT-01, ST-PLT01-001-BE-04) |
| Test first | Cases TC-STF01-009-S03. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/libs/security/src/services/staff-role-permission-reader.service.ts` |
| OWASP | A01 · AC-SEC-STF01-25-03 · A token of one tenant never reads or changes a record of another |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-STF01-009-S03). The security test TC-STF01-009-S03 of AC-SEC-STF01-25-03 passes, and `@owasp A01 AC-SEC-STF01-25-03` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-009-BE-03 StaffRole

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/staff/src/models/staff-role.model.ts` (new). Test file: `backend/libs/staff/src/models/staff-role.model.spec.ts`. |
| Classes and methods | StaffRole: (model, platform-owned) |
| What to do | 1. LLD says: (model, platform-owned)<br>2. Table staff_role: code, scope (platform, tenant, dealer), level, permissions, menu_items, assignable_by_level, description<br>3. Rule: Five seeded rows; read once and cached; changed only by a migration or a platform action |
| Depends on | none (can start at once) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-STF01-009. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/libs/staff/src/models/staff-role.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-009-BE-04 StaffRoleRepository

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/staff/src/repositories/staff-role/contract.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/staff/src/repositories/staff-role/contract.spec.ts`. |
| Classes and methods | StaffRoleRepository: all, byCode |
| What to do | `all`:<br>1. Query table staff_role through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: code, scope (platform, tenant, dealer), level, permissions, menu_items, assignable_by_level, description<br>`byCode`:<br>1. Query table staff_role through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: code, scope (platform, tenant, dealer), level, permissions, menu_items, assignable_by_level, description |
| Depends on | StaffRole (ST-STF01-009-BE-03) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-STF01-009. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/libs/staff/src/repositories/staff-role/contract.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-009-BE-05 StaffRoleCode

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/staff/src/enums/staff-role-code.enum.ts` (new). Test file: `backend/libs/staff/src/enums/staff-role-code.enum.spec.ts`. |
| Classes and methods | StaffRoleCode: (enum of the five roles) |
| What to do | 1. LLD says: (enum of the five roles)<br>2. Per the LLD slice 9: (enum of the five roles) |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-STF01-009. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/libs/staff/src/enums/staff-role-code.enum.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-009-BE-06 CreateStaffRoleMigration

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/migrations/YYYYMMDDHHmm_create_staff_role.ts` (new). |
| Classes and methods | CreateStaffRoleMigration: up, down |
| What to do | `up`:<br>1. Create table staff_role with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>2. Columns of staff_role: code, scope (platform, tenant, dealer), level, permissions, menu_items, assignable_by_level, description<br>`down`: Drop staff_role in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-STF01-009. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_staff_role.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-009-BE-07 StaffRolesSeed

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/seeds/staff-roles.ts` (new). |
| Classes and methods | StaffRolesSeed: run |
| What to do | `run`:<br>1. For each of the five role codes insert the row (code, name, level, permissions, menu items, plain description) when it is not there; running twice changes nothing.<br>2. Call RoleCatalogue.refresh when a row is written. |
| Depends on | RoleCatalogue.refresh (ST-STF01-009-BE-01) |
| Test first | Unit test: the sample rows load once and twice with the same result. No case id of its own: it carries US-STF01-009. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/seeds/staff-roles.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-009-BE-08 PublicRoutes

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/config/public-routes.ts` (extend). Test file: `backend/config/public-routes.spec.ts`. |
| Classes and methods | PublicRoutes: list |
| What to do | **Call RouteGuard, PublicRouteList** (LLD-EPIC-PLT-01) for control A01; do not rebuild it.<br>`list`: Add the public staff routes with the reason: sign-in, second step, forgot, reset, accept. Refresh, sign-out and me are not public. Any route not on the list needs a valid token; the route inventory test fails the build otherwise. |
| Depends on | PublicRouteList.isPublic (LLD-EPIC-PLT-01, ST-PLT01-001-BE-02); RouteInventory.assertGuardedOrPublic (LLD-EPIC-PLT-01, ST-PLT01-001-BE-16) |
| Test first | Cases TC-STF01-009-S01. Unit test: values are read from settings, the defaults hold, a missing or bad value stops the start-up. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/config/public-routes.ts` |
| OWASP | A01 · AC-SEC-STF01-X-01 · A route not on the written public list needs a valid token; a refusal writes a security-log entry |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-STF01-009-S01). The security test TC-STF01-009-S01 of AC-SEC-STF01-X-01 passes, and `@owasp A01 AC-SEC-STF01-X-01` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-009-BE-09 StaffRbacMatrix

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/tests/rbac/staff-rbac.ts` (new). Test file: `backend/tests/rbac/staff-rbac.spec.ts`. |
| Classes and methods | StaffRbacMatrix: register |
| What to do | **Call RbacMatrix, RouteGuard** (LLD-EPIC-PLT-01) for control A01; do not rebuild it.<br>`register`:<br>1. Add every staff route (API-ACC-01 to 07, API-STA-03, 04, 08) with the roles that may call it; every other role and a call with no session are refused with the standard error (AC-SEC-STF01-39-01).<br>2. Each refusal gives a security-log entry. |
| Depends on | none (can start at once) |
| Test first | Cases TC-STF01-009-S04. This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/tests/rbac/staff-rbac.ts` |
| OWASP | A01 · AC-SEC-STF01-39-01 · A hidden button is still refused when the API is called directly as that role |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-STF01-009-S04). The security test TC-STF01-009-S04 of AC-SEC-STF01-39-01 passes, and `@owasp A01 AC-SEC-STF01-39-01` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-009-BE-10 StaffTenancyProbe

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/tests/tenancy/staff-tenancy-probe.ts` (new). Test file: `backend/tests/tenancy/staff-tenancy-probe.spec.ts`. |
| Classes and methods | StaffTenancyProbe: register |
| What to do | `register`: Add staff_user, staff_invitation and staff_mail_record: a caller of tenant B reads nothing of tenant A (AC-SEC-STF01-25-03). |
| Depends on | none (can start at once) |
| Test first | Cases TC-STF01-009-S03. This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/tests/tenancy/staff-tenancy-probe.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-STF01-009-S03). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-STF01-009-BE-01 | AC-US-STF01-009-01, AC-US-STF01-009-02, AC-US-STF01-009-03, AC-US-STF01-009-05 | TC-STF01-009-J01, TC-STF01-009-P01, TC-STF01-009-J02, TC-STF01-009-P02, TC-STF01-009-J03, TC-STF01-009-P03, TC-STF01-009-S02 | `backend/libs/security/src/services/role-catalogue.service.ts` | section 6, slice 9 |
| ST-STF01-009-BE-02 | AC-US-STF01-009-06 | TC-STF01-009-S03 | `backend/libs/security/src/services/staff-role-permission-reader.service.ts` | section 6, slice 9 |
| ST-STF01-009-BE-03 | - | - | `backend/libs/staff/src/models/staff-role.model.ts` | section 6, slice 9 |
| ST-STF01-009-BE-04 | - | - | `backend/libs/staff/src/repositories/staff-role/contract.ts` | section 6, slice 9 |
| ST-STF01-009-BE-05 | - | - | `backend/libs/staff/src/enums/staff-role-code.enum.ts` | section 6, slice 9 |
| ST-STF01-009-BE-06 | - | - | `backend/migrations/YYYYMMDDHHmm_create_staff_role.ts` | section 6, slice 9 |
| ST-STF01-009-BE-07 | - | - | `backend/seeds/staff-roles.ts` | section 6, slice 9 |
| ST-STF01-009-BE-08 | AC-US-STF01-009-04 | TC-STF01-009-S01 | `backend/config/public-routes.ts` | section 6, slice 9 |
| ST-STF01-009-BE-09 | AC-US-STF01-009-07 | TC-STF01-009-S04 | `backend/tests/rbac/staff-rbac.ts` | section 6, slice 9 |
| ST-STF01-009-BE-10 | AC-US-STF01-009-06 | TC-STF01-009-S03 | `backend/tests/tenancy/staff-tenancy-probe.ts` | section 6, slice 9 |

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
| P-5 | RoleCatalogue and its reader in libs/security while the role table is in libs/staff | {blue}Accept: security is above staff{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-STF-01-staff-signin-roles-v0.1.md, the story and the pseudo-code. |
