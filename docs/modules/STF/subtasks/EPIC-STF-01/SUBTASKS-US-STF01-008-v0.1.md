# Sub-tasks · US-STF01-008 Tenant administrator changes a role, removes and reactivates a user (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-STF01-008** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-STF01-008 Tenant administrator changes a role, removes and reactivates a user (phase 1) |
| Epic | EPIC-STF-01 (Staff sign-in, roles and permissions) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-STF-01-staff-signin-roles-v0.1.md, slice 8; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 6 |
| Acceptance criteria | 12 (6 security) |
| Contracts | API-ACC-04, API-ACC-05, API-ACC-06 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-STF01-008-01 | AC-STF01-39-10 | Given a user, when a Tenant Administrator changes the role (API-ACC-04), then the new role applies at that user's next request and the change is audited with who, what and when. | TC-STF01-008-J01 | TC-STF01-008-P01 | ST-STF01-008-BE-01, ST-STF01-008-BE-03 |
| AC-US-STF01-008-02 | AC-STF01-39-11 | Given a Tenant Administrator, when they deactivate a user (API-ACC-05), then the user's sessions end at once, the status is Deactivated and the user cannot sign in. | TC-STF01-008-J02 | TC-STF01-008-P02 | ST-STF01-008-BE-01, ST-STF01-008-BE-03 |
| AC-US-STF01-008-03 | AC-STF01-39-12 | Given a deactivated user, when a Tenant Administrator reactivates them (API-ACC-06), then the user can sign in again with the same role. | TC-STF01-008-J03 | TC-STF01-008-P03 | ST-STF01-008-BE-01, ST-STF01-008-BE-03 |
| AC-US-STF01-008-04 | AC-STF01-39-13 | Given a Tenant Administrator, when they try to remove themselves, then the API refuses it. | TC-STF01-008-J04 | TC-STF01-008-P04 | ST-STF01-008-BE-01, ST-STF01-008-BE-03 |
| AC-US-STF01-008-05 | AC-STF01-39-14 | Given only one active Tenant Administrator in the tenant, when anyone tries to deactivate that person or change that person's role, then the API refuses it with the standard error. | TC-STF01-008-J05 | TC-STF01-008-P05 | ST-STF01-008-BE-01, ST-STF01-008-BE-03 |
| AC-US-STF01-008-06 | AC-STF01-X-03 | Given a user at one level, when they deactivate or re-role, then the target must be at their own level or below within their own scope. | TC-STF01-008-J06 | TC-STF01-008-P06 | ST-STF01-008-BE-01, ST-STF01-008-BE-03 |
| AC-US-STF01-008-07 | AC-SEC-STF01-39-01 | Given a button hidden for a role, when change role, remove or reactivate is called directly on the API as that role, then it is refused. | TC-STF01-008-S01 (security) | - | ST-STF01-008-BE-01 |
| AC-US-STF01-008-08 | AC-SEC-STF01-39-02 | Given a user id that belongs to another tenant, when a Tenant Administrator calls role change or deactivate with it, then nothing is returned or changed and the answer is the standard not-found error. | TC-STF01-008-S02 (security) | - | ST-STF01-008-BE-03 |
| AC-US-STF01-008-09 | AC-SEC-STF01-39-03 | Given a role change, when the person makes the next request, then the new rights apply, and the audit entry shows who changed what and when. | TC-STF01-008-S03 (security) | - | ST-STF01-008-BE-03 |
| AC-US-STF01-008-10 | AC-SEC-STF01-39-06 | Given two administrators who deactivate each other at the same moment, when both calls arrive, then at least one tenant administrator remains and the other call is refused. | TC-STF01-008-S04 (security) | - | ST-STF01-008-BE-04, ST-STF01-008-BE-05 |
| AC-US-STF01-008-11 | AC-SEC-STF01-39-08 | Given a deactivation or role removal, when it happens, then the person's sessions are revoked and removed from the active list. | TC-STF01-008-S05 (security) | - | ST-STF01-008-BE-03 |
| AC-US-STF01-008-12 | AC-SEC-STF01-39-10 | Given a role change, a deactivation or a reactivation, when it happens, then an audit entry with who, what, when and result is written. | TC-STF01-008-S06 (security) | - | ST-STF01-008-BE-03 |

| Contract | Contract check | Card |
|---|---|---|
| API-ACC-04 | TC-STF01-008-C04 | ST-STF01-008-BE-01 |
| API-ACC-05 | TC-STF01-008-C05 | ST-STF01-008-BE-01 |
| API-ACC-06 | TC-STF01-008-C06 | ST-STF01-008-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AuditWriter | ST-PLT01-012-BE-01 | ST-STF01-008-BE-03 |
| PermissionChangeRecorder | ST-PLT01-001-BE-07 | ST-STF01-008-BE-03 |
| PermissionResolver | ST-PLT01-001-BE-04 | ST-STF01-008-BE-03 |
| SessionEnd | ST-PLT01-010-BE-06 | ST-STF01-008-BE-03 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-STF01-008-BE-02 |
| TransactionHelper | ST-PLT01-006-BE-01 | ST-STF01-008-BE-03, ST-STF01-008-BE-04 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| StaffUserRepository | ST-STF01-001-BE-11 | ST-STF01-008-BE-03, ST-STF01-008-BE-04 |
| RoleLevelPolicy | ST-STF01-005-BE-04 | ST-STF01-008-BE-03 |

## 4. Work order (test first)

Start with card ST-STF01-008-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-STF01-008-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-STF01-008-BE-05 | TC-STF01-008-S04 | LastAdministratorException: (409 LAST_ADMINISTRATOR) |
| 2 | ST-STF01-008-BE-06 | supporting unit test | SelfRemovalException: (409 SELF_REMOVAL) |
| 3 | ST-STF01-008-BE-04 | TC-STF01-008-S04 | AdministratorFloorPolicy: assertNotLast, assertNotSelf |
| 4 | ST-STF01-008-BE-03 | TC-STF01-008-J01, TC-STF01-008-J02, TC-STF01-008-J03, TC-STF01-008-J04, TC-STF01-008-J05, TC-STF01-008-J06, TC-STF01-008-S02, TC-STF01-008-S03, TC-STF01-008-S05, TC-STF01-008-S06 | UserAdminService: changeRole, deactivate, reactivate |
| 5 | ST-STF01-008-BE-02 | supporting unit test | ChangeRoleRequestDto: (request class; deactivate and reactivate take the path only) |
| 6 | ST-STF01-008-BE-01 | TC-STF01-008-P01, TC-STF01-008-P02, TC-STF01-008-P03, TC-STF01-008-P04, TC-STF01-008-P05, TC-STF01-008-P06, TC-STF01-008-S01, TC-STF01-008-C04, TC-STF01-008-C05, TC-STF01-008-C06 | UserChangeController: changeRole, deactivate, reactivate |

## 5. The sub-tasks

### ST-STF01-008-BE-01 UserChangeController

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/controllers/staff/user-change.controller.ts` (new). Test file: `backend/apps/admin-api/src/controllers/staff/user-change.controller.spec.ts`. |
| Classes and methods | UserChangeController: changeRole, deactivate, reactivate |
| What to do | `changeRole`:<br>1. Route: PATCH /api/admin/v1/users/{userId}/role (contract API-ACC-04).<br>2. Refusals the contract names: 404 NOT_FOUND; 409 LAST_ADMINISTRATOR; 400 BAD_REQUEST; 401 UNAUTHORIZED; 422 VALIDATION_FAILED; 429 RATE_LIMITED.<br>3. Call the service of the story; do no work here.<br>`deactivate`:<br>1. Route: PATCH /api/admin/v1/users/{userId}/role (contract API-ACC-04).<br>2. Refusals the contract names: 404 NOT_FOUND; 409 LAST_ADMINISTRATOR; 400 BAD_REQUEST; 401 UNAUTHORIZED; 422 VALIDATION_FAILED; 429 RATE_LIMITED.<br>3. Call the service of the story; do no work here.<br>`reactivate`:<br>1. Route: PATCH /api/admin/v1/users/{userId}/role (contract API-ACC-04).<br>2. Refusals the contract names: 404 NOT_FOUND; 409 LAST_ADMINISTRATOR; 400 BAD_REQUEST; 401 UNAUTHORIZED; 422 VALIDATION_FAILED; 429 RATE_LIMITED.<br>3. Call the service of the story; do no work here.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | ChangeRoleRequestDto (ST-STF01-008-BE-02) |
| Test first | Cases TC-STF01-008-C04, TC-STF01-008-C05, TC-STF01-008-C06, TC-STF01-008-P01, TC-STF01-008-P02, TC-STF01-008-P03, TC-STF01-008-P04, TC-STF01-008-P05, TC-STF01-008-P06, TC-STF01-008-S01. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/apps/admin-api/src/controllers/staff/user-change.controller.ts` |
| OWASP | A01 · AC-SEC-STF01-39-01 · Also proved here, built in another card: AC-SEC-STF01-39-01 A hidden button is still refused when the API is called directly as that role (built in ST-STF01-009-BE-09, Reuse RbacMatrix, RouteGuard (LLD-EPIC-PLT-01)) |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-STF01-008-C04, TC-STF01-008-C05, TC-STF01-008-C06, TC-STF01-008-P01, TC-STF01-008-P02, TC-STF01-008-P03, TC-STF01-008-P04, TC-STF01-008-P05, TC-STF01-008-P06, TC-STF01-008-S01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-008-BE-02 ChangeRoleRequestDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/dtos/staff/change-role.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/staff/change-role.dto.spec.ts`. |
| Classes and methods | ChangeRoleRequestDto: (request class; deactivate and reactivate take the path only) |
| What to do | 1. LLD says: (request class; deactivate and reactivate take the path only)<br>2. The fields of API-ACC-04 (name, type, required, rule):<br>3. field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for each action; a repeat returns the first result with no second effect<br>4. field userId (path) : string : required yes : A user of the caller's own tenant<br>5. field role : tenant_administrator / content_owner : required yes : At the caller's level or below<br>6. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-STF01-008. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/apps/admin-api/src/dtos/staff/change-role.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-008-BE-03 UserAdminService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/staff/src/services/user-admin.service.ts` (new). Test file: `backend/libs/staff/src/services/user-admin.service.spec.ts`. |
| Classes and methods | UserAdminService: changeRole, deactivate, reactivate |
| What to do | **Call BaseModel.forTenant** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) for control A01; do not rebuild it.<br>**Call PermissionChangeRecorder, PermissionResolver** (LLD-EPIC-PLT-01) for control A01; do not rebuild it.<br>**Call SessionEnd** (LLD-EPIC-PLT-01, ST-PLT01-010-BE-06) for control A07; do not rebuild it.<br>**Call AuditWriter** (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01) for control A09; do not rebuild it.<br>`changeRole`:<br>1. Find the target through the tenant-filtered repository (another tenant's id: standard not-found).<br>2. RoleLevelPolicy.assertMayGrant.<br>3. In one transaction (TransactionHelper.run): AdministratorFloorPolicy.assertNotLast and assertNotSelf (locks the tenant's administrator rows), StaffUserRepository.setRole, PermissionChangeRecorder.record(old, new), AuditWriter.record.<br>4. The new rights apply at the next request because PermissionResolver reads the role every request.<br>5. A role removal ends the sessions (as in deactivate).<br>`deactivate`:<br>1. Same lookup and floor checks as changeRole.<br>2. In one transaction: StaffUserRepository.setStatus(Deactivated), AuditWriter.record.<br>3. SessionEnd.end(user, 'deactivated') ends every session of the person and removes them from the active list.<br>4. A repeat with the same Idempotency-Key returns the first answer.<br>`reactivate`: Find the Deactivated user of the tenant; set Active; audit entry. The person signs in again; no session is created. |
| Depends on | StaffUserRepository.findById (ST-STF01-001-BE-11); RoleLevelPolicy.assertMayGrant (ST-STF01-005-BE-04); AdministratorFloorPolicy.assertNotLast (ST-STF01-008-BE-04); PermissionChangeRecorder.record (LLD-EPIC-PLT-01, ST-PLT01-001-BE-07); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); SessionEnd.end (LLD-EPIC-PLT-01, ST-PLT01-010-BE-06); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); PermissionResolver (LLD-EPIC-PLT-01, ST-PLT01-001-BE-04) |
| Test first | Cases TC-STF01-008-J01, TC-STF01-008-J02, TC-STF01-008-J03, TC-STF01-008-J04, TC-STF01-008-J05, TC-STF01-008-J06, TC-STF01-008-S02, TC-STF01-008-S03, TC-STF01-008-S05, TC-STF01-008-S06. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/libs/staff/src/services/user-admin.service.ts` |
| OWASP | A01, A07, A09 · AC-SEC-STF01-39-02; AC-SEC-STF01-39-03; AC-SEC-STF01-39-08; AC-SEC-STF01-39-10 · A user id of another tenant gives the standard not-found and changes nothing; A role change applies at the next request and the entry shows who changed what; Deactivation or role removal ends the person's sessions and lists them out; Invite, resend, role change, removal and reactivation are audited |
| Rollback test | Make the second write fail and show that the first is undone (one transaction); a supporting test that carries US-STF01-008. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-STF01-008-J01, TC-STF01-008-J02, TC-STF01-008-J03, TC-STF01-008-J04, TC-STF01-008-J05, TC-STF01-008-J06, TC-STF01-008-S02, TC-STF01-008-S03, TC-STF01-008-S05, TC-STF01-008-S06). The security test TC-STF01-008-S02 of AC-SEC-STF01-39-02 passes, and `@owasp A01 AC-SEC-STF01-39-02` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-STF01-008-S03 of AC-SEC-STF01-39-03 passes, and `@owasp A01 AC-SEC-STF01-39-03` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-STF01-008-S05 of AC-SEC-STF01-39-08 passes, and `@owasp A07 AC-SEC-STF01-39-08` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-STF01-008-S06 of AC-SEC-STF01-39-10 passes, and `@owasp A09 AC-SEC-STF01-39-10` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-008-BE-04 AdministratorFloorPolicy

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/staff/src/policies/administrator-floor.policy.ts` (new). Test file: `backend/libs/staff/src/policies/administrator-floor.policy.spec.ts`. |
| Classes and methods | AdministratorFloorPolicy: assertNotLast, assertNotSelf |
| What to do | **Call TransactionHelper** (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01) for control A04; do not rebuild it.<br>`assertNotLast`: Inside the transaction, StaffUserRepository.lockAdministrators(tenant) takes a row lock; count the active Tenant Administrators; refuse when the target is the last one, so two administrators removing each other at once leave one (the second waits on the lock).<br>`assertNotSelf`:<br>1. Compare the target user id with the caller id from the token; when equal throw SelfRemovalException (error code SELF_REMOVAL).<br>2. Applies to role change and deactivate; the answer is the standard error body. |
| Depends on | StaffUserRepository.lockAdministrators (ST-STF01-001-BE-11); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); SelfRemovalException (ST-STF01-008-BE-06) |
| Test first | Cases TC-STF01-008-S04. Unit test: each rule at its limit, one below and one above. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/libs/staff/src/policies/administrator-floor.policy.ts` |
| OWASP | A04 · AC-SEC-STF01-39-06 · Two administrators removing each other at once leave at least one |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-STF01-008-S04). The security test TC-STF01-008-S04 of AC-SEC-STF01-39-06 passes, and `@owasp A04 AC-SEC-STF01-39-06` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-008-BE-05 LastAdministratorException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/staff/src/errors/last-administrator.exception.ts` (new). Test file: `backend/libs/staff/src/errors/last-administrator.exception.spec.ts`. |
| Classes and methods | LastAdministratorException: (409 LAST_ADMINISTRATOR) |
| What to do | 1. LLD says: (409 LAST_ADMINISTRATOR)<br>2. Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Cases TC-STF01-008-S04. Unit test: the error body holds the standard code and message and no personal data. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/libs/staff/src/errors/last-administrator.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-STF01-008-S04). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-008-BE-06 SelfRemovalException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/staff/src/errors/self-removal.exception.ts` (new). Test file: `backend/libs/staff/src/errors/self-removal.exception.spec.ts`. |
| Classes and methods | SelfRemovalException: (409 SELF_REMOVAL) |
| What to do | 1. LLD says: (409 SELF_REMOVAL)<br>2. Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-STF01-008. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/libs/staff/src/errors/self-removal.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-STF01-008-BE-01 | AC-US-STF01-008-01, AC-US-STF01-008-02, AC-US-STF01-008-03, AC-US-STF01-008-04, AC-US-STF01-008-05, AC-US-STF01-008-06, AC-US-STF01-008-07 | TC-STF01-008-P01, TC-STF01-008-P02, TC-STF01-008-P03, TC-STF01-008-P04, TC-STF01-008-P05, TC-STF01-008-P06, TC-STF01-008-S01, TC-STF01-008-C04, TC-STF01-008-C05, TC-STF01-008-C06 | `backend/apps/admin-api/src/controllers/staff/user-change.controller.ts` | section 6, slice 8 |
| ST-STF01-008-BE-02 | - | - | `backend/apps/admin-api/src/dtos/staff/change-role.dto.ts` | section 6, slice 8 |
| ST-STF01-008-BE-03 | AC-US-STF01-008-01, AC-US-STF01-008-02, AC-US-STF01-008-03, AC-US-STF01-008-04, AC-US-STF01-008-05, AC-US-STF01-008-06, AC-US-STF01-008-08, AC-US-STF01-008-09, AC-US-STF01-008-11, AC-US-STF01-008-12 | TC-STF01-008-J01, TC-STF01-008-J02, TC-STF01-008-J03, TC-STF01-008-J04, TC-STF01-008-J05, TC-STF01-008-J06, TC-STF01-008-S02, TC-STF01-008-S03, TC-STF01-008-S05, TC-STF01-008-S06 | `backend/libs/staff/src/services/user-admin.service.ts` | section 6, slice 8 |
| ST-STF01-008-BE-04 | AC-US-STF01-008-10 | TC-STF01-008-S04 | `backend/libs/staff/src/policies/administrator-floor.policy.ts` | section 6, slice 8 |
| ST-STF01-008-BE-05 | AC-US-STF01-008-10 | TC-STF01-008-S04 | `backend/libs/staff/src/errors/last-administrator.exception.ts` | section 6, slice 8 |
| ST-STF01-008-BE-06 | - | - | `backend/libs/staff/src/errors/self-removal.exception.ts` | section 6, slice 8 |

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
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-STF-01-staff-signin-roles-v0.1.md, the story and the pseudo-code. |
