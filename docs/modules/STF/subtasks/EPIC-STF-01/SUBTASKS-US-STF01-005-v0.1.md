# Sub-tasks · US-STF01-005 Tenant administrator invites a user and sends an invitation again (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-STF01-005** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-STF01-005 Tenant administrator invites a user and sends an invitation again (phase 1) |
| Epic | EPIC-STF-01 (Staff sign-in, roles and permissions) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-STF-01-staff-signin-roles-v0.1.md, slice 5; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 9 |
| Acceptance criteria | 10 (5 security) |
| Contracts | API-ACC-02, API-ACC-03 |
| Items decided later (TBD) | TBD-STF01-01 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-STF01-005-01 | AC-STF01-39-05 | Given a valid name, a valid e-mail not yet used by any user and a role at the caller's level or below, when API-ACC-02 is called, then the user is created with status Invited, an e-mail with a link to set a password is sent, and the user appears in the list. | TC-STF01-005-J01 | TC-STF01-005-P01 | ST-STF01-005-BE-01, ST-STF01-005-BE-03 |
| AC-US-STF01-005-02 | AC-STF01-39-06 | Given an e-mail that is invalid or already used, when API-ACC-02 is called, then it is refused with the standard error naming the field and nothing is saved. | TC-STF01-005-J02 | TC-STF01-005-P02 | ST-STF01-005-BE-01, ST-STF01-005-BE-03 |
| AC-US-STF01-005-03 | AC-STF01-39-07 | Given a Tenant Administrator, when they invite a Platform Administrator or a role of another level, then API-ACC-02 refuses it. | TC-STF01-005-J03 | TC-STF01-005-P03 | ST-STF01-005-BE-01, ST-STF01-005-BE-03 |
| AC-US-STF01-005-04 | AC-STF01-39-09 | Given a user with status Invited, when a Tenant Administrator chooses Resend invitation (API-ACC-03), then a fresh link is sent, the old link stops working and the row stays Invited. | TC-STF01-005-J04 | TC-STF01-005-P04 | ST-STF01-005-BE-01, ST-STF01-005-BE-03 |
| AC-US-STF01-005-05 | AC-STF01-X-03 | Given a user at one level, when they invite, then the target must be at their own level or below within their own scope. | TC-STF01-005-J05 | TC-STF01-005-P05 | ST-STF01-005-BE-01, ST-STF01-005-BE-03 |
| AC-US-STF01-005-06 | AC-SEC-STF01-39-02 | Given a user id that belongs to another tenant, when a Tenant Administrator calls resend with it, then nothing is returned or changed and the answer is the standard not-found error. | TC-STF01-005-S01 (security) | - | ST-STF01-005-BE-03, ST-STF01-005-BE-04 |
| AC-US-STF01-005-07 | AC-SEC-STF01-39-04 | Given a name or e-mail with hostile strings or markup, when it is sent, then it is treated as plain text and nothing runs. | TC-STF01-005-S02 (security) | - | ST-STF01-005-BE-01, ST-STF01-005-BE-02 |
| AC-US-STF01-005-08 | AC-SEC-STF01-39-05 | Given an invitation sent twice by a double click, when the second request arrives, then no second invitation is created. | TC-STF01-005-S03 (security) | - | ST-STF01-005-BE-01 |
| AC-US-STF01-005-09 | AC-SEC-STF01-39-07 | Given an invitation link, when it is created, then it is unguessable, works once and ends at its validity time. | TC-STF01-005-S04 (security) | - | ST-STF01-005-BE-03, ST-STF01-005-BE-05, ST-STF01-005-BE-06, ST-STF01-005-BE-07 |
| AC-US-STF01-005-10 | AC-SEC-STF01-39-10 | Given an invitation or a resend, when it happens, then an audit entry with who, what, when and result is written. | TC-STF01-005-S05 (security) | - | ST-STF01-005-BE-03 |

| Contract | Contract check | Card |
|---|---|---|
| API-ACC-02 | TC-STF01-005-C02 | ST-STF01-005-BE-01 |
| API-ACC-03 | TC-STF01-005-C03 | ST-STF01-005-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AuditWriter | ST-PLT01-012-BE-01 | ST-STF01-005-BE-03 |
| BaseModel | ST-PLT01-001-BE-10 | ST-STF01-005-BE-05, ST-STF01-005-BE-06 |
| IdempotencyInterceptor | ST-PLT01-005-BE-03 | ST-STF01-005-BE-03 |
| OutboxWriter | ST-PLT01-006-BE-02 | ST-STF01-005-BE-03 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-STF01-005-BE-02 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-STF01-005-BE-07 |
| TokenFactory | ST-PLT01-008-BE-03 | ST-STF01-005-BE-03, ST-STF01-005-BE-06 |
| TransactionHelper | ST-PLT01-006-BE-01 | ST-STF01-005-BE-03 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| StaffAuthConfig | ST-STF01-001-BE-10 | ST-STF01-005-BE-03 |
| StaffUserRepository | ST-STF01-001-BE-11 | ST-STF01-005-BE-03 |
| RoleCatalogue | ST-STF01-009-BE-01 | ST-STF01-005-BE-04 |
| StaffMailSender | ST-STF01-010-BE-01 | ST-STF01-005-BE-03 |

## 4. Work order (test first)

Start with card ST-STF01-005-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-STF01-005-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-STF01-005-BE-07 | TC-STF01-005-S04 | CreateStaffInvitationMigration: up, down |
| 2 | ST-STF01-005-BE-06 | TC-STF01-005-S04 | StaffInvitation: (model, extends BaseModel) |
| 3 | ST-STF01-005-BE-08 | supporting unit test | EmailAlreadyUsedException: (409 EMAIL_TAKEN) |
| 4 | ST-STF01-005-BE-04 | TC-STF01-005-S01 | RoleLevelPolicy: assertMayGrant |
| 5 | ST-STF01-005-BE-05 | TC-STF01-005-S04 | InvitationRepository: save, findByHash, invalidateFor, markUsed |
| 6 | ST-STF01-005-BE-03 | TC-STF01-005-J01, TC-STF01-005-J02, TC-STF01-005-J03, TC-STF01-005-J04, TC-STF01-005-J05, TC-STF01-005-S01, TC-STF01-005-S04, TC-STF01-005-S05 | InvitationService: invite, resend, inviteFirstAdministrator |
| 7 | ST-STF01-005-BE-09 | supporting unit test | InvitationTicket: (interface: user id, link value in memory only) |
| 8 | ST-STF01-005-BE-02 | TC-STF01-005-S02 | InviteUserRequestDto: (request and result classes) |
| 9 | ST-STF01-005-BE-01 | TC-STF01-005-P01, TC-STF01-005-P02, TC-STF01-005-P03, TC-STF01-005-P04, TC-STF01-005-P05, TC-STF01-005-S02, TC-STF01-005-S03, TC-STF01-005-C02, TC-STF01-005-C03 | UserInvitationController: invite, resend |

## 5. The sub-tasks

### ST-STF01-005-BE-01 UserInvitationController

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/controllers/staff/user-invitation.controller.ts` (new). Test file: `backend/apps/admin-api/src/controllers/staff/user-invitation.controller.spec.ts`. |
| Classes and methods | UserInvitationController: invite, resend |
| What to do | **Call IdempotencyInterceptor** (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03) for control A04; do not rebuild it.<br>`invite`:<br>1. Route: POST /api/admin/v1/users/invitations (contract API-ACC-02).<br>2. Refusals the contract names: 409 CONFLICT; 403 FORBIDDEN; 400 BAD_REQUEST; 422 VALIDATION_FAILED; 429 RATE_LIMITED.<br>3. Call the service of the story; do no work here.<br>`resend`:<br>1. Route: POST /api/admin/v1/users/invitations (contract API-ACC-02).<br>2. Refusals the contract names: 409 CONFLICT; 403 FORBIDDEN; 400 BAD_REQUEST; 422 VALIDATION_FAILED; 429 RATE_LIMITED.<br>3. Call the service of the story; do no work here.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | InviteUserRequestDto (ST-STF01-005-BE-02) |
| Test first | Cases TC-STF01-005-C02, TC-STF01-005-C03, TC-STF01-005-P01, TC-STF01-005-P02, TC-STF01-005-P03, TC-STF01-005-P04, TC-STF01-005-P05, TC-STF01-005-S02, TC-STF01-005-S03. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/apps/admin-api/src/controllers/staff/user-invitation.controller.ts` |
| OWASP | A01, A03, A04, A09 · AC-SEC-STF01-39-02; AC-SEC-STF01-39-04; AC-SEC-STF01-39-05; AC-SEC-STF01-39-10 · A double click on Invite makes one invitation; Also proved here, built in another card: AC-SEC-STF01-39-02 A user id of another tenant gives the standard not-found and changes nothing (built in ST-STF01-008-BE-03, Reuse BaseModel.forTenant (LLD-EPIC-PLT-01)); AC-SEC-STF01-39-04 Names and e-mails with markup are plain text in the table and in the invitation (built in ST-STF01-014-FE-02, Reuse OutputEncoder (LLD-EPIC-PLT-01)); AC-SEC-STF01-39-10 Invite, resend, role change, removal and reactivation are audited (built in ST-STF01-008-BE-03, Reuse AuditWriter (LLD-EPIC-PLT-01)) |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-STF01-005-C02, TC-STF01-005-C03, TC-STF01-005-P01, TC-STF01-005-P02, TC-STF01-005-P03, TC-STF01-005-P04, TC-STF01-005-P05, TC-STF01-005-S02, TC-STF01-005-S03). The security test TC-STF01-005-S03 of AC-SEC-STF01-39-05 passes, and `@owasp A04 AC-SEC-STF01-39-05` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-005-BE-02 InviteUserRequestDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/dtos/staff/invite-user.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/staff/invite-user.dto.spec.ts`. |
| Classes and methods | InviteUserRequestDto: (request and result classes) |
| What to do | 1. LLD says: (request and result classes)<br>2. The fields of API-ACC-02 (name, type, required, rule):<br>3. field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for each action; a repeat returns the first result with no second effect<br>4. field name : string 2 to 80 : required yes : Not in the contract file; the HF page asks for 'Full name' (see the notes)<br>5. field email : string, e-mail format : required yes : New: not used by any user<br>6. field role : tenant_administrator / content_owner : required yes : At the caller's level or below<br>7. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Cases TC-STF01-005-S02. Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/apps/admin-api/src/dtos/staff/invite-user.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-STF01-005-S02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-005-BE-03 InvitationService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/staff/src/services/invitation.service.ts` (new). Test file: `backend/libs/staff/src/services/invitation.service.spec.ts`. |
| Classes and methods | InvitationService: invite, resend, inviteFirstAdministrator |
| What to do | **Call TokenFactory** (LLD-EPIC-PLT-01, ST-PLT01-008-BE-03) for control A07; do not rebuild it.<br>`invite`:<br>1. RoleLevelPolicy.assertMayGrant(callerRole, roleAsked).<br>2. Lower-case the e-mail; refuse a used e-mail.<br>3. In one transaction (TransactionHelper.run): StaffUserRepository.insert (Invited), TokenFactory.create and store only the hash with the expiry from StaffAuthConfig, AuditWriter.record, OutboxWriter.add (mail effect).<br>4. IdempotencyInterceptor returns the first answer for a repeat, so a double click makes one invitation.<br>`resend`:<br>1. Find the Invited user through the tenant-filtered repository; another tenant's id gives the standard not-found.<br>2. InvitationRepository.invalidateFor(user).<br>3. Create and send as in invite.<br>4. Audit entry.<br>`inviteFirstAdministrator`: Same steps as invite for the role Tenant Administrator, without the level check and with the tenant given by the caller (platform use case). It runs inside the caller's open transaction (TransactionHelper.run joins it) so that the tenant and its first administrator are undone together. It returns an InvitationTicket (user id, link value held in memory only) and does not send: the tenant-creation use case of EPIC-TNT-01 calls StaffMailSender.sendInvitation(ticket) after the commit, so that it can show sent or failed. |
| Depends on | RoleLevelPolicy.assertMayGrant (ST-STF01-005-BE-04); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); TokenFactory.create (LLD-EPIC-PLT-01, ST-PLT01-008-BE-03); OutboxWriter.add (LLD-EPIC-PLT-01, ST-PLT01-006-BE-02); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); StaffUserRepository.findById (ST-STF01-001-BE-11); InvitationRepository.invalidateFor (ST-STF01-005-BE-05); StaffAuthConfig (ST-STF01-001-BE-10); IdempotencyInterceptor (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); InvitationTicket (ST-STF01-005-BE-09); StaffMailSender.sendInvitation (ST-STF01-010-BE-01) |
| Test first | Cases TC-STF01-005-J01, TC-STF01-005-J02, TC-STF01-005-J03, TC-STF01-005-J04, TC-STF01-005-J05, TC-STF01-005-S01, TC-STF01-005-S04, TC-STF01-005-S05. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/libs/staff/src/services/invitation.service.ts` |
| OWASP | A07 · AC-SEC-STF01-39-07 · An invitation link is unguessable, works once and ends at its time |
| Rollback test | Make the second write fail and show that the first is undone (one transaction); a supporting test that carries US-STF01-005. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-STF01-005-J01, TC-STF01-005-J02, TC-STF01-005-J03, TC-STF01-005-J04, TC-STF01-005-J05, TC-STF01-005-S01, TC-STF01-005-S04, TC-STF01-005-S05). The security test TC-STF01-005-S04 of AC-SEC-STF01-39-07 passes, and `@owasp A07 AC-SEC-STF01-39-07` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-005-BE-04 RoleLevelPolicy

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/staff/src/policies/role-level.policy.ts` (new). Test file: `backend/libs/staff/src/policies/role-level.policy.spec.ts`. |
| Classes and methods | RoleLevelPolicy: assertMayGrant |
| What to do | `assertMayGrant`:<br>1. Read the level of the caller's role and of the role asked from RoleCatalogue; throw RoleNotAllowedException (403) when the role asked is higher.<br>2. Used by invite, change role and the guard; the role comes from the verified token, never from the body (AC-SEC-STF01-39-02). |
| Depends on | RoleCatalogue (ST-STF01-009-BE-01) |
| Test first | Cases TC-STF01-005-S01. Unit test: each rule at its limit, one below and one above. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/libs/staff/src/policies/role-level.policy.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-STF01-005-S01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-005-BE-05 InvitationRepository

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/staff/src/repositories/invitation/contract.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/staff/src/repositories/invitation/contract.spec.ts`. |
| Classes and methods | InvitationRepository: save, findByHash, invalidateFor, markUsed |
| What to do | `save`:<br>1. Query table invitation through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5.<br>`findByHash`:<br>1. Read table invitation by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5.<br>`invalidateFor`:<br>1. Query table invitation through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5.<br>`markUsed`:<br>1. Change table invitation with one conditional update (the WHERE clause holds the expected state), so that two callers at the same moment cannot both win; say how many rows changed.<br>2. No raw SQL text is built from input. Columns are in LLD section 5. |
| Depends on | BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) |
| Test first | Cases TC-STF01-005-S04. Integration test on the test database: each method with two tenants; the other tenant's rows never appear. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/libs/staff/src/repositories/invitation/contract.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-STF01-005-S04). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-005-BE-06 StaffInvitation

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/staff/src/models/staff-invitation.model.ts` (new). Test file: `backend/libs/staff/src/models/staff-invitation.model.spec.ts`. |
| Classes and methods | StaffInvitation: (model, extends BaseModel) |
| What to do | 1. LLD says: (model, extends BaseModel)<br>2. Table staff_invitation: id, tenant_id, user_id, value_hash, expires_at, used_at, invalidated_at, sent_by<br>3. Rule: Hash only (TokenFactory.hashForStore); one open invitation per user |
| Depends on | BaseModel (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); TokenFactory.hashForStore (LLD-EPIC-PLT-01, ST-PLT01-008-BE-03) |
| Test first | Cases TC-STF01-005-S04. Unit test: the record keeps its columns and every read is tenant-scoped. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/libs/staff/src/models/staff-invitation.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-STF01-005-S04). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-005-BE-07 CreateStaffInvitationMigration

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/migrations/YYYYMMDDHHmm_create_staff_invitation.ts` (new). |
| Classes and methods | CreateStaffInvitationMigration: up, down |
| What to do | `up`:<br>1. Create table staff_invitation with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>2. Columns of staff_invitation: id, tenant_id, user_id, value_hash, expires_at, used_at, invalidated_at, sent_by<br>`down`: Drop staff_invitation in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Cases TC-STF01-005-S04. Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_staff_invitation.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-STF01-005-S04). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-005-BE-08 EmailAlreadyUsedException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/staff/src/errors/email-already-used.exception.ts` (new). Test file: `backend/libs/staff/src/errors/email-already-used.exception.spec.ts`. |
| Classes and methods | EmailAlreadyUsedException: (409 EMAIL_TAKEN) |
| What to do | 1. LLD says: (409 EMAIL_TAKEN)<br>2. Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-STF01-005. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/libs/staff/src/errors/email-already-used.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-005-BE-09 InvitationTicket

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/staff/src/interfaces/invitation-ticket.interface.ts` (new). Test file: `backend/libs/staff/src/interfaces/invitation-ticket.interface.spec.ts`. |
| Classes and methods | InvitationTicket: (interface: user id, link value in memory only) |
| What to do | 1. LLD says: (interface: user id, link value in memory only)<br>2. Per the LLD slice 5: (interface: user id, link value in memory only) |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-STF01-005. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/libs/staff/src/interfaces/invitation-ticket.interface.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-STF01-005-BE-01 | AC-US-STF01-005-01, AC-US-STF01-005-02, AC-US-STF01-005-03, AC-US-STF01-005-04, AC-US-STF01-005-05, AC-US-STF01-005-07, AC-US-STF01-005-08 | TC-STF01-005-P01, TC-STF01-005-P02, TC-STF01-005-P03, TC-STF01-005-P04, TC-STF01-005-P05, TC-STF01-005-S02, TC-STF01-005-S03, TC-STF01-005-C02, TC-STF01-005-C03 | `backend/apps/admin-api/src/controllers/staff/user-invitation.controller.ts` | section 6, slice 5 |
| ST-STF01-005-BE-02 | AC-US-STF01-005-07 | TC-STF01-005-S02 | `backend/apps/admin-api/src/dtos/staff/invite-user.dto.ts` | section 6, slice 5 |
| ST-STF01-005-BE-03 | AC-US-STF01-005-01, AC-US-STF01-005-02, AC-US-STF01-005-03, AC-US-STF01-005-04, AC-US-STF01-005-05, AC-US-STF01-005-06, AC-US-STF01-005-09, AC-US-STF01-005-10 | TC-STF01-005-J01, TC-STF01-005-J02, TC-STF01-005-J03, TC-STF01-005-J04, TC-STF01-005-J05, TC-STF01-005-S01, TC-STF01-005-S04, TC-STF01-005-S05 | `backend/libs/staff/src/services/invitation.service.ts` | section 6, slice 5 |
| ST-STF01-005-BE-04 | AC-US-STF01-005-06 | TC-STF01-005-S01 | `backend/libs/staff/src/policies/role-level.policy.ts` | section 6, slice 5 |
| ST-STF01-005-BE-05 | AC-US-STF01-005-09 | TC-STF01-005-S04 | `backend/libs/staff/src/repositories/invitation/contract.ts` | section 6, slice 5 |
| ST-STF01-005-BE-06 | AC-US-STF01-005-09 | TC-STF01-005-S04 | `backend/libs/staff/src/models/staff-invitation.model.ts` | section 6, slice 5 |
| ST-STF01-005-BE-07 | AC-US-STF01-005-09 | TC-STF01-005-S04 | `backend/migrations/YYYYMMDDHHmm_create_staff_invitation.ts` | section 6, slice 5 |
| ST-STF01-005-BE-08 | - | - | `backend/libs/staff/src/errors/email-already-used.exception.ts` | section 6, slice 5 |
| ST-STF01-005-BE-09 | - | - | `backend/libs/staff/src/interfaces/invitation-ticket.interface.ts` | section 6, slice 5 |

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
| TBD-STF01-01 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-STF-01-staff-signin-roles-v0.1.md, the story and the pseudo-code. |
