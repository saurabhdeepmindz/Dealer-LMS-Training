# Sub-tasks · US-PLT01-001 · Platform refuses callers without the right, and keeps every tenant's records apart

**Version 0.1** · 27 Dec 2026 · Draft for review · Built from the LLD v0.1, the story and the pseudo-code  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document lists the work of one story as small cards. Each card names the file, the class and method, what to do, what it needs, the test to write first and when it is done. The LLD reserved the IDs; this document adds the detail and does not change an ID.

| Item | Value |
|---|---|
| Story | US-PLT01-001 · Platform refuses callers without the right, and keeps every tenant's records apart |
| Epic | EPIC-PLT-01 |
| Built from | LLD LLD-EPIC-PLT-01-security-baseline-v0.1.md (v0.1), slice 1; section 7a for the controls; pseudo-code folder `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code` |
| Sub-tasks | 18 cards (18 BE) |
| Criteria | 5 (5 security) |
| Test closer | ST-PLT01-001-BE-18 (see section 8) |
| Version | 0.1 |

## 2. Acceptance criteria and tests

A security criterion has one security test (`S01`, `S02`, ...). Other criteria have two tests, as the story test plan names them. Results are saved under `docs/releases/R&lt;n&gt;/sprints/S&lt;nn&gt;/test-results/security/` for security tests.

| Criterion | Epic criterion | Meaning (Given / When / Then) | Unit or API test | End-to-end or security test | Cards that make it pass |
|---|---|---|---|---|---|
| AC-US-PLT01-001-01 | AC-SEC-PLT-01 | Given a caller without the permission, when they call any protected route, then the server refuses with the standard error and writes a security-log entry. No route is open unless it is on the written public list. | - | `TC-PLT01-001-S01` (S01) | ST-PLT01-001-BE-01, ST-PLT01-001-BE-02, ST-PLT01-001-BE-03, ST-PLT01-001-BE-15, ST-PLT01-001-BE-16 |
| AC-US-PLT01-001-02 | AC-SEC-PLT-02 | Given a signed-in user, when they change an ID in the request to another user's or another unit's record, then the record is not returned or changed. | - | `TC-PLT01-001-S02` (S02) | ST-PLT01-001-BE-08, ST-PLT01-001-BE-09, ST-PLT01-001-BE-10, ST-PLT01-001-BE-11, ST-PLT01-001-BE-12, ST-PLT01-001-BE-18 |
| AC-US-PLT01-001-03 | AC-SEC-PLT-03 | Given a button hidden for a role, when the same action is called directly on the API as that role, then it is refused. | - | `TC-PLT01-001-S03` (S03) | ST-PLT01-001-BE-01, ST-PLT01-001-BE-04, ST-PLT01-001-BE-06, ST-PLT01-001-BE-13, ST-PLT01-001-BE-14, ST-PLT01-001-BE-17 |
| AC-US-PLT01-001-04 | AC-SEC-PLT-04 | Given an item that waits for a named holder, when someone else tries to act on it, then it is refused and logged. | - | `TC-PLT01-001-S04` (S04) | ST-PLT01-001-BE-05 |
| AC-US-PLT01-001-05 | AC-SEC-PLT-05 | Given a role or permission change, when the user makes their next request, then the new rights apply, and the change is in the audit log with who, what and when. | - | `TC-PLT01-001-S05` (S05) | ST-PLT01-001-BE-04, ST-PLT01-001-BE-07 |

## 3. What must exist first

There is no foundation sub-task (story number 000) in this epic. The folders, libraries and apps of the scaffold exist; the cards fill them.

| Sub-task of another story | Class | Needed by cards |
|---|---|---|
| ST-PLT01-005-BE-01 | StatusTransitionPolicy | ST-PLT01-001-BE-05 |
| ST-PLT01-007-BE-04 | FailClosedRunner | ST-PLT01-001-BE-01 |
| ST-PLT01-010-BE-01 | AccessTokenService | ST-PLT01-001-BE-01 |
| ST-PLT01-012-BE-01 | AuditWriter | ST-PLT01-001-BE-01, ST-PLT01-001-BE-05 |

## 4. Work order (test first)

Step 0: **ST-PLT01-001-BE-18** writes the placeholder for each security test of this story (TC-PLT01-001-S01, TC-PLT01-001-S02, TC-PLT01-001-S03, TC-PLT01-001-S04, TC-PLT01-001-S05) from the Given / When / Then of the criterion. Then the cards below, each starting with its own tests.

| Order | Sub-task | Tests to write first | Then the code |
|---|---|---|---|
| 1 | ST-PLT01-001-BE-02 | TC-PLT01-001-S01 · `public-route-list.service.spec.ts` | `public-route-list.service.ts`: PublicRouteList |
| 2 | ST-PLT01-001-BE-03 | TC-PLT01-001-S01 · `public-routes.spec.ts` | `public-routes.ts`: PublicRoutes |
| 3 | ST-PLT01-001-BE-04 | TC-PLT01-001-S03, TC-PLT01-001-S05 · `permission-resolver.service.spec.ts` | `permission-resolver.service.ts`: PermissionResolver |
| 4 | ST-PLT01-001-BE-01 | TC-PLT01-001-S01, TC-PLT01-001-S03 · `route.guard.spec.ts` | `route.guard.ts`: RouteGuard |
| 5 | ST-PLT01-001-BE-05 | TC-PLT01-001-S04 · `holder.policy.spec.ts` | `holder.policy.ts`: HolderPolicy |
| 6 | ST-PLT01-001-BE-06 | TC-PLT01-001-S03 · `require-permission.decorator.spec.ts` | `require-permission.decorator.ts`: RequirePermission |
| 7 | ST-PLT01-001-BE-07 | TC-PLT01-001-S05 · `permission-change-recorder.service.spec.ts` | `permission-change-recorder.service.ts`: PermissionChangeRecorder |
| 8 | ST-PLT01-001-BE-08 | TC-PLT01-001-S02 · `tenant-context.interceptor.spec.ts` | `tenant-context.interceptor.ts`: TenantContextInterceptor |
| 9 | ST-PLT01-001-BE-09 | TC-PLT01-001-S02 · `tenant-context.spec.ts` | `tenant-context.ts`: TenantContext |
| 10 | ST-PLT01-001-BE-10 | TC-PLT01-001-S02 · `base.model.spec.ts` | `base.model.ts`: BaseModel |
| 11 | ST-PLT01-001-BE-11 | TC-PLT01-001-S02 · `rls-session.service.spec.ts` | `rls-session.service.ts`: RlsSession |
| 12 | ST-PLT01-001-BE-12 | TC-PLT01-001-S02 · `tenant-policy.util.spec.ts` | `tenant-policy.util.ts`: TenantPolicyBuilder |
| 13 | ST-PLT01-001-BE-13 | TC-PLT01-001-S03 · `role-permission-reader.port.spec.ts` | `role-permission-reader.port.ts`: RolePermissionReaderPort |
| 14 | ST-PLT01-001-BE-14 | TC-PLT01-001-S03 | `role-permission-reader.fakes.ts`: InMemoryRolePermissionReader |
| 15 | ST-PLT01-001-BE-15 | TC-PLT01-001-S01 · `access-denied.exception.spec.ts` | `access-denied.exception.ts`: AccessDeniedException |
| 16 | ST-PLT01-001-BE-16 | TC-PLT01-001-S01 | `route-inventory.spec.ts`: RouteInventory |
| 17 | ST-PLT01-001-BE-17 | TC-PLT01-001-S03 · `rbac-matrix.spec.ts` | `rbac-matrix.ts`: RbacMatrix |
| 18 | ST-PLT01-001-BE-18 | TC-PLT01-001-S02 · `tenancy-probe.spec.ts` | `tenancy-probe.ts`: TenancyProbe |

## 5. The sub-tasks

### ST-PLT01-001-BE-01 · RouteGuard

| Row | Content |
|---|---|
| Relative size | Large |
| Files | `backend/libs/security/src/guards/route.guard.ts` (new file) |
| Classes and methods | RouteGuard: canActivate, readCaller · story US-PLT01-001 · contract none (platform) |
| What to do | canActivate: 1) Skip when PublicRouteList.isPublic is true. 2) Read caller from the verified token (AccessTokenService.verify, slice 10). 3) Read the permission set with PermissionResolver.resolve (every request, no copy kept longer than the request). 4) Refuse when the permission is missing, or the tenant or unit is missing in the token claims. 5) On refusal write AuditWriter.recordRefusal and throw AccessDeniedException. 6) Any error in steps 2 to 4 goes through FailClosedRunner.run (slice 7).<br>readCaller: 1) Helper of RouteGuard.canActivate: do the part of the work its name says, as the steps of those methods need it (LLD slice 1). |
| Depends on | ST-PLT01-010-BE-01 (AccessTokenService.verify); ST-PLT01-001-BE-04 (PermissionResolver.resolve); ST-PLT01-007-BE-04 (FailClosedRunner.run); ST-PLT01-012-BE-01 (AuditWriter.recordRefusal); ST-PLT01-001-BE-02 (PublicRouteList.isPublic) |
| Test first | `TC-PLT01-001-S01`, `TC-PLT01-001-S03`; unit test `route.guard.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/guards/route.guard.ts` |
| OWASP | A01 · AC-SEC-PLT-01 · Refuse any protected route when the caller lacks the right; written public list; refusal logged<br>A01 · AC-SEC-PLT-03 · Same permission check on the API as on the screen; hidden button does not protect |
| Branch table | answer classes 401 (no valid session), 403 (no right), 500 (a check fails: refuse, fail closed), network (no outside call here: not applicable unless the card calls one), late call (arrives after the end of the session or limit); one case each inside TC-PLT01-001-S01, TC-PLT01-001-S03 |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the security test of each criterion named in the OWASP row passes (`S` test of AC-SEC-PLT-01; `S` test of AC-SEC-PLT-03), and `@owasp <code> <criterion>` is in the class block of the pseudo-code. The class is not marked built before that. |

### ST-PLT01-001-BE-02 · PublicRouteList

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `backend/libs/security/src/services/public-route-list.service.ts` (new file) |
| Classes and methods | PublicRouteList: isPublic · story US-PLT01-001 · contract none (platform) |
| What to do | isPublic: 1) Make AC-SEC-PLT-01 true: Given a caller without the permission, when they call any protected route, then the server refuses with the standard error and writes a security-log entry. No route is open unless it is on the written public list. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-001-S01`; unit test `public-route-list.service.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/services/public-route-list.service.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-001-BE-03 · PublicRoutes

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `backend/config/public-routes.ts` (new file) |
| Classes and methods | PublicRoutes: (constant: list of method and path) · story US-PLT01-001 · contract none (platform) |
| What to do | 1) Make AC-SEC-PLT-01 true: Given a caller without the permission, when they call any protected route, then the server refuses with the standard error and writes a security-log entry. No route is open unless it is on the written public list. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-001-S01`; unit test `public-routes.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/config/public-routes.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-001-BE-04 · PermissionResolver

| Row | Content |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/security/src/services/permission-resolver.service.ts` (new file) |
| Classes and methods | PermissionResolver: resolve, has · story US-PLT01-001 · contract none (platform) |
| What to do | resolve: 1) Make the control true (A01 AC-SEC-PLT-05): New rights apply on the next request; change written to the audit log<br>has: 1) Make AC-SEC-PLT-03 true: Given a button hidden for a role, when the same action is called directly on the API as that role, then it is refused. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-001-S03`, `TC-PLT01-001-S05`; unit test `permission-resolver.service.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/services/permission-resolver.service.ts` |
| OWASP | A01 · AC-SEC-PLT-05 · New rights apply on the next request; change written to the audit log |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the security test of each criterion named in the OWASP row passes (`S` test of AC-SEC-PLT-05), and `@owasp <code> <criterion>` is in the class block of the pseudo-code. The class is not marked built before that. |

### ST-PLT01-001-BE-05 · HolderPolicy

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `backend/libs/security/src/policies/holder.policy.ts` (new file) |
| Classes and methods | HolderPolicy: assertHolder · story US-PLT01-001 · contract none (platform) |
| What to do | assertHolder: 1) Compare the caller with the holder of the item and the status with the allowed status; refuse and write the refusal entry otherwise. The answer does not say whether the item exists. |
| Depends on | ST-PLT01-012-BE-01 (AuditWriter.recordRefusal); ST-PLT01-005-BE-01 (StatusTransitionPolicy.assertAllowed) |
| Test first | `TC-PLT01-001-S04`; unit test `holder.policy.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/policies/holder.policy.ts` |
| OWASP | A01 · AC-SEC-PLT-04 · Item waiting for a named holder: others refused and logged |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the security test of each criterion named in the OWASP row passes (`S` test of AC-SEC-PLT-04), and `@owasp <code> <criterion>` is in the class block of the pseudo-code. The class is not marked built before that. |

### ST-PLT01-001-BE-06 · RequirePermission

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `backend/libs/security/src/decorators/require-permission.decorator.ts` (new file) |
| Classes and methods | RequirePermission: forRoute · story US-PLT01-001 · contract none (platform) |
| What to do | forRoute: 1) Make AC-SEC-PLT-03 true: Given a button hidden for a role, when the same action is called directly on the API as that role, then it is refused. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-001-S03`; unit test `require-permission.decorator.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/decorators/require-permission.decorator.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-001-BE-07 · PermissionChangeRecorder

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `backend/libs/security/src/services/permission-change-recorder.service.ts` (new file) |
| Classes and methods | PermissionChangeRecorder: record · story US-PLT01-001 · contract none (platform) |
| What to do | record: 1) Make AC-SEC-PLT-05 true: Given a role or permission change, when the user makes their next request, then the new rights apply, and the change is in the audit log with who, what and when. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-001-S05`; unit test `permission-change-recorder.service.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/services/permission-change-recorder.service.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-001-BE-08 · TenantContextInterceptor

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `backend/libs/security/src/interceptors/tenant-context.interceptor.ts` (new file) |
| Classes and methods | TenantContextInterceptor: intercept · story US-PLT01-001 · contract none (platform) |
| What to do | intercept: 1) Make AC-SEC-PLT-02 true: Given a signed-in user, when they change an ID in the request to another user's or another unit's record, then the record is not returned or changed. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-001-S02`; unit test `tenant-context.interceptor.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/interceptors/tenant-context.interceptor.ts` |
| Branch table | answer classes 401 (no valid session), 403 (no right), 500 (a check fails: refuse, fail closed), network (no outside call here: not applicable unless the card calls one), late call (arrives after the end of the session or limit); one case each inside TC-PLT01-001-S02 |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-001-BE-09 · TenantContext

| Row | Content |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/database/src/tenant-context.ts` (new file) |
| Classes and methods | TenantContext: run, current, requireTenant · story US-PLT01-001 · contract none (platform) |
| What to do | run: 1) Make AC-SEC-PLT-02 true: Given a signed-in user, when they change an ID in the request to another user's or another unit's record, then the record is not returned or changed.<br>current: 1) Helper of TenantContext.run, TenantContext.requireTenant: do the part of the work its name says, as the steps of those methods need it (LLD slice 1).<br>requireTenant: 1) Helper of TenantContext.run, TenantContext.current: do the part of the work its name says, as the steps of those methods need it (LLD slice 1). |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-001-S02`; unit test `tenant-context.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/database/src/tenant-context.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-001-BE-10 · BaseModel

| Row | Content |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/database/src/models/base.model.ts` (new file) |
| Classes and methods | BaseModel: forTenant, $beforeInsert · story US-PLT01-001 · contract none (platform) |
| What to do | forTenant: 1) Add the tenant condition (and the unit condition when the table has one) to every query built from the model; inserts take tenant_id from TenantContext.requireTenant.<br>$beforeInsert: 1) Helper of BaseModel.forTenant: do the part of the work its name says, as the steps of those methods need it (LLD slice 1). |
| Depends on | ST-PLT01-001-BE-09 (TenantContext.requireTenant) |
| Test first | `TC-PLT01-001-S02`; unit test `base.model.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/database/src/models/base.model.ts` |
| OWASP | A01 · AC-SEC-PLT-02 · Another user's or unit's record is never returned or changed (tenant and unit filter plus row-level security) |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the security test of each criterion named in the OWASP row passes (`S` test of AC-SEC-PLT-02), and `@owasp <code> <criterion>` is in the class block of the pseudo-code. The class is not marked built before that. |

### ST-PLT01-001-BE-11 · RlsSession

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `backend/libs/database/src/services/rls-session.service.ts` (new file) |
| Classes and methods | RlsSession: bind · story US-PLT01-001 · contract none (platform) |
| What to do | bind: 1) At the start of each transaction set the tenant (and unit) in the database session so the row-level policy applies even to a query that forgot forTenant. |
| Depends on | ST-PLT01-001-BE-09 (TenantContext.current) |
| Test first | `TC-PLT01-001-S02`; unit test `rls-session.service.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/database/src/services/rls-session.service.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-001-BE-12 · TenantPolicyBuilder

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `backend/libs/database/src/utils/tenant-policy.util.ts` (new file) |
| Classes and methods | TenantPolicyBuilder: apply · story US-PLT01-001 · contract none (platform) |
| What to do | apply: 1) Make AC-SEC-PLT-02 true: Given a signed-in user, when they change an ID in the request to another user's or another unit's record, then the record is not returned or changed. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-001-S02`; unit test `tenant-policy.util.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/database/src/utils/tenant-policy.util.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-001-BE-13 · RolePermissionReaderPort

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `backend/libs/security/src/ports/role-permission-reader.port.ts` (new file) |
| Classes and methods | RolePermissionReaderPort: read · story US-PLT01-001 · contract none (platform) |
| What to do | read: 1) Make AC-SEC-PLT-03 true: Given a button hidden for a role, when the same action is called directly on the API as that role, then it is refused. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-001-S03`; unit test `role-permission-reader.port.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/ports/role-permission-reader.port.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-001-BE-14 · InMemoryRolePermissionReader

| Row | Content |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/security/src/ports/role-permission-reader.fakes.ts` (new file) |
| Classes and methods | InMemoryRolePermissionReader: read, seed · story US-PLT01-001 · contract none (platform) |
| What to do | read: 1) Make AC-SEC-PLT-03 true: Given a button hidden for a role, when the same action is called directly on the API as that role, then it is refused.<br>seed: 1) Helper of InMemoryRolePermissionReader.read: do the part of the work its name says, as the steps of those methods need it (LLD slice 1). |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-001-S03`; evidence is the pipeline or configuration check named in the story test plan, saved as a report |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/ports/role-permission-reader.fakes.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-001-BE-15 · AccessDeniedException

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `backend/libs/security/src/errors/access-denied.exception.ts` (new file) |
| Classes and methods | AccessDeniedException: (403 standard error) · story US-PLT01-001 · contract none (platform) |
| What to do | 1) Make AC-SEC-PLT-01 true: Given a caller without the permission, when they call any protected route, then the server refuses with the standard error and writes a security-log entry. No route is open unless it is on the written public list. 2) Build the standard error body (code, message, requestId, fields) without internal detail; the status code is the one named in the LLD. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-001-S01`; unit test `access-denied.exception.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/errors/access-denied.exception.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-001-BE-16 · RouteInventory

| Row | Content |
|---|---|
| Relative size | Medium |
| Files | `backend/tests/api/route-inventory.spec.ts` (new file) |
| Classes and methods | RouteInventory: collect, assertGuardedOrPublic · story US-PLT01-001 · contract none (platform) |
| What to do | collect: 1) Make AC-SEC-PLT-01 true: Given a caller without the permission, when they call any protected route, then the server refuses with the standard error and writes a security-log entry. No route is open unless it is on the written public list.<br>assertGuardedOrPublic: 1) Helper of RouteInventory.collect: do the part of the work its name says, as the steps of those methods need it (LLD slice 1). |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-001-S01`; evidence is the pipeline or configuration check named in the story test plan, saved as a report |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/tests/api/route-inventory.spec.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-001-BE-17 · RbacMatrix

| Row | Content |
|---|---|
| Relative size | Small |
| Files | `backend/tests/rbac/rbac-matrix.ts` (new file) |
| Classes and methods | RbacMatrix: forEachRestrictedAction · story US-PLT01-001 · contract none (platform) |
| What to do | forEachRestrictedAction: 1) Make AC-SEC-PLT-03 true: Given a button hidden for a role, when the same action is called directly on the API as that role, then it is refused. |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-001-S03`; unit test `rbac-matrix.spec.ts` beside the class |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/tests/rbac/rbac-matrix.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. |

### ST-PLT01-001-BE-18 · TenancyProbe

| Row | Content |
|---|---|
| Relative size | Medium |
| Files | `backend/tests/tenancy/tenancy-probe.ts` (new file) |
| Classes and methods | TenancyProbe: crossTenantRead, crossTenantWrite · story US-PLT01-001 · contract none (platform) |
| What to do | crossTenantRead: 1) Make AC-SEC-PLT-02 true: Given a signed-in user, when they change an ID in the request to another user's or another unit's record, then the record is not returned or changed.<br>crossTenantWrite: 1) Helper of TenancyProbe.crossTenantRead: do the part of the work its name says, as the steps of those methods need it (LLD slice 1). |
| Depends on | none (leaf card; the framework only) |
| Test first | `TC-PLT01-001-S02`; unit test `tenancy-probe.spec.ts` beside the class; this card also writes the placeholders of all security tests of the story first |
| Pseudo-code | `docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/tests/tenancy/tenancy-probe.ts` |
| Branch table | not applicable: not a shared client, guard or interceptor |
| Rollback test | not applicable: the card does not write more than one row in one action |
| Date rule | not applicable: no date comparison in this card |
| Identifiers in the path | not applicable: no route is added by this card (the route inventory test covers every route) |
| Credential question | not applicable: no form on this card |
| Late call | not applicable: not a sign-out or an end of session |
| Done when | the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. All security tests of the story (TC-PLT01-001-S01, TC-PLT01-001-S02, TC-PLT01-001-S03, TC-PLT01-001-S04, TC-PLT01-001-S05) are real and saved under `docs/releases/R&lt;n&gt;/sprints/S&lt;nn&gt;/test-results/security/`. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-PLT01-001-BE-01 | AC-US-PLT01-001-01, AC-US-PLT01-001-03 (AC-SEC-PLT-01, AC-SEC-PLT-03) | TC-PLT01-001-S01, TC-PLT01-001-S03 | `backend/libs/security/src/guards/route.guard.ts` | EPIC-PLT-01 section 6, slice 1, section 7a |
| ST-PLT01-001-BE-02 | AC-US-PLT01-001-01 (AC-SEC-PLT-01) | TC-PLT01-001-S01 | `backend/libs/security/src/services/public-route-list.service.ts` | EPIC-PLT-01 section 6, slice 1 |
| ST-PLT01-001-BE-03 | AC-US-PLT01-001-01 (AC-SEC-PLT-01) | TC-PLT01-001-S01 | `backend/config/public-routes.ts` | EPIC-PLT-01 section 6, slice 1 |
| ST-PLT01-001-BE-04 | AC-US-PLT01-001-03, AC-US-PLT01-001-05 (AC-SEC-PLT-03, AC-SEC-PLT-05) | TC-PLT01-001-S03, TC-PLT01-001-S05 | `backend/libs/security/src/services/permission-resolver.service.ts` | EPIC-PLT-01 section 6, slice 1, section 7a |
| ST-PLT01-001-BE-05 | AC-US-PLT01-001-04 (AC-SEC-PLT-04) | TC-PLT01-001-S04 | `backend/libs/security/src/policies/holder.policy.ts` | EPIC-PLT-01 section 6, slice 1, section 7a |
| ST-PLT01-001-BE-06 | AC-US-PLT01-001-03 (AC-SEC-PLT-03) | TC-PLT01-001-S03 | `backend/libs/security/src/decorators/require-permission.decorator.ts` | EPIC-PLT-01 section 6, slice 1 |
| ST-PLT01-001-BE-07 | AC-US-PLT01-001-05 (AC-SEC-PLT-05) | TC-PLT01-001-S05 | `backend/libs/security/src/services/permission-change-recorder.service.ts` | EPIC-PLT-01 section 6, slice 1 |
| ST-PLT01-001-BE-08 | AC-US-PLT01-001-02 (AC-SEC-PLT-02) | TC-PLT01-001-S02 | `backend/libs/security/src/interceptors/tenant-context.interceptor.ts` | EPIC-PLT-01 section 6, slice 1 |
| ST-PLT01-001-BE-09 | AC-US-PLT01-001-02 (AC-SEC-PLT-02) | TC-PLT01-001-S02 | `backend/libs/database/src/tenant-context.ts` | EPIC-PLT-01 section 6, slice 1 |
| ST-PLT01-001-BE-10 | AC-US-PLT01-001-02 (AC-SEC-PLT-02) | TC-PLT01-001-S02 | `backend/libs/database/src/models/base.model.ts` | EPIC-PLT-01 section 6, slice 1, section 7a |
| ST-PLT01-001-BE-11 | AC-US-PLT01-001-02 (AC-SEC-PLT-02) | TC-PLT01-001-S02 | `backend/libs/database/src/services/rls-session.service.ts` | EPIC-PLT-01 section 6, slice 1 |
| ST-PLT01-001-BE-12 | AC-US-PLT01-001-02 (AC-SEC-PLT-02) | TC-PLT01-001-S02 | `backend/libs/database/src/utils/tenant-policy.util.ts` | EPIC-PLT-01 section 6, slice 1 |
| ST-PLT01-001-BE-13 | AC-US-PLT01-001-03 (AC-SEC-PLT-03) | TC-PLT01-001-S03 | `backend/libs/security/src/ports/role-permission-reader.port.ts` | EPIC-PLT-01 section 6, slice 1 |
| ST-PLT01-001-BE-14 | AC-US-PLT01-001-03 (AC-SEC-PLT-03) | TC-PLT01-001-S03 | `backend/libs/security/src/ports/role-permission-reader.fakes.ts` | EPIC-PLT-01 section 6, slice 1 |
| ST-PLT01-001-BE-15 | AC-US-PLT01-001-01 (AC-SEC-PLT-01) | TC-PLT01-001-S01 | `backend/libs/security/src/errors/access-denied.exception.ts` | EPIC-PLT-01 section 6, slice 1 |
| ST-PLT01-001-BE-16 | AC-US-PLT01-001-01 (AC-SEC-PLT-01) | TC-PLT01-001-S01 | `backend/tests/api/route-inventory.spec.ts` | EPIC-PLT-01 section 6, slice 1 |
| ST-PLT01-001-BE-17 | AC-US-PLT01-001-03 (AC-SEC-PLT-03) | TC-PLT01-001-S03 | `backend/tests/rbac/rbac-matrix.ts` | EPIC-PLT-01 section 6, slice 1 |
| ST-PLT01-001-BE-18 | AC-US-PLT01-001-02 (AC-SEC-PLT-02) | TC-PLT01-001-S02 | `backend/tests/tenancy/tenancy-probe.ts` | EPIC-PLT-01 section 6, slice 1 |

## 7. Rules for the developer

1. Start from the copied pseudo-code (`/prd` copies it into the source folder one story at a time; never overwrite an existing file).
2. Write the test first and see it fail for the right reason. A test not yet written is `it.todo`.
3. Keep each class within 250 lines and each method within 30 lines.
4. Update the LLD and the pseudo-code in the same piece of work as the code; raise the LLD version; the old version goes to `archive/`.
5. `@status` goes `pseudo`, then `elaborated`, then `built` (tested and merged). A control class is not `built` before its security test passes.
6. No secret, token, password or personal value in a log line, a test file or a message.
7. Call a platform class instead of writing the check again; settings come from `config/` only.

## 8. Open points

| Point | Suggested answer | Decision made |
|---|---|---|
| The LLD reserves no separate test-pack sub-task for this story | {blue}ST-PLT01-001-BE-18 closes the story tests: it writes the security test placeholders first and saves the results{/blue} | |
| Relative sizes are a first view | {blue}Check sizes at sprint planning; hours come from the estimate allowance, never from this document{/blue} | |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| 0.1 | 27 Dec 2026 | First draft from LLD v0.1 and the pseudo-code |
