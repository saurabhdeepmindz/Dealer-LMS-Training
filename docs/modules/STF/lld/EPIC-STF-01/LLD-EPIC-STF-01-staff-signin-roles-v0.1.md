# LLD · EPIC-STF-01 Staff sign-in, roles and permissions

**Version 0.1** · 29 Dec 2026 · Draft for review · Pass 1 (design only; pseudo-code comes after acceptance)  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose, scope, status

This is the Low-Level Design of **EPIC-STF-01**. It designs how **staff** (the platform administrator, tenant administrators, content owners and, later, dealer roles) sign in to the staff API (`admin-api`), keep and end a session, reset a password, accept an invitation, and how a tenant administrator lists, invites, re-roles and removes users. It also holds the **role table** and the staff side of the platform guard. The security controls themselves (guards, session, lock-out, password policy, audit, validation) are **reused** from LLD-EPIC-PLT-01.

| Item | Value |
|---|---|
| Stories | 15 (US-STF01-001 to 015): 10 back end or integration (phase 1), 5 front end (phase 2) |
| Epic criteria | 25 (AC-SEC-STF01-nn), all placed in section 7a |
| Contracts | 15 owned: API-STA-01 to API-STA-08 (staff sign-in and session) and API-ACC-01 to API-ACC-07 (users and roles); none used from other epics |
| Screens | PLT-41 (platform sign-in), TEN-25 (tenant staff sign-in, expired password), TEN-39 (users and roles); 11 screen states; screens are phase 2 |
| Sources read | The epic and its stories; the platform security LLD (LLD-EPIC-PLT-01, the reuse register); the project structure v0.6; the back-end and front-end scaffold; the HLD; the contract files under `docs/openapi`; the high-fidelity pages named in the stories |
| Status | Draft v0.1 for review |

**Documents that do not exist yet.** There is **no coding and documentation standard** and **no foundation data model** in this project (those pipeline steps were deferred). So: (1) the limits of this LLD are those of the skill, **250 lines per class and 30 lines per method**; (2) the tables of section 5 are {blue}Suggested - to confirm{/blue} and move into the foundation data model when that step is done.

**Paths.** Back-end paths start at `source-code/backend`, front-end paths at `source-code/frontend`. A file-table row is one file, or one small folder unit named in the row (a repository folder holds `contract.ts`, `database.ts` and `index.ts`; a DTO row holds the request and the result class of one operation): one reserved ID per row, and the sub-task step may split it without changing the ID {blue}(point P-1){/blue}.

## 2. Approach in plain words

- **Reuse first.** Every security control is taken from the platform security classes of LLD-EPIC-PLT-01 (section 3, "Platform security classes (reuse register)"); this LLD never redesigns them. It writes only what is specific to its own operations and screens.
- **Thin controllers, small classes.** A controller has a route, a permission, a DTO and one service call (B4). One class, one file; 250 lines and 30 lines per method at most. Repositories are the only code that touches the database (B5).
- **One owner per contract.** The story that owns a contract owns its controller and service; other epics call the service, never copy it.
- **Assume, never block.** Work owned by a later or parallel epic is reached through a named port with a stand-in and marked TBD-Future (section 8).
- **Wording.** This is the secure coding baseline; nothing here claims a standard or certificate.
- **Staff code lives in `libs/staff`** (users, roles, invitations, the sign-in use cases); the sign-in tables of the platform (lock-out, history, reset link, second-step secret, session) stay in `libs/identity` and are only called. `libs/staff` imports `identity` and `tenants`, never the other way (B3).
- **Two kinds of staff account.** Tenant staff are tenant data (`tenant_id`, T1). The platform administrator belongs to the platform, has no tenant, and is kept in its own table so that the tenant filter never needs a null case.
- **Role table is data.** The five roles and their permissions are rows read once and cached; the platform guards ask `RoleCatalogue` through the existing port, so a role change needs no code change.

## 3. Reuse and change register

### 3.1 What exists in the source today

| Item | What is there | Action | Why |
|---|---|---|---|
| backend/libs/staff | `src/index.ts` and `src/module.ts` only (empty) | Keep, extend | Home of staff users, roles, invitations and the sign-in use cases |
| backend/libs/security | `src/index.ts` and `src/module.ts` only (empty); PLT-01 fills guards and ports | Extend | Adds `RoleCatalogue` and `StaffRolePermissionReader` (implements the PLT-01 port) |
| backend/libs/identity, libs/core, libs/audit, libs/database, libs/infrastructure, libs/messaging | Empty modules; filled by LLD-EPIC-PLT-01 | Reuse | Called only; nothing is added except the requests of section 11 |
| backend/libs/tenants | Empty module; filled by LLD-EPIC-TNT-01 | Reuse | `TenantStateReader` is read at sign-in (suspended tenant) |
| backend/apps/admin-api | `main.ts`, `module.ts`, folders `controllers dtos guards interceptors services transformer` with `.gitkeep` | Keep, extend | Eight controllers in `controllers/staff/`, DTOs in `dtos/staff/`, transformers; registers the global PLT-01 pieces |
| backend/config/ | Only `.gitkeep`; PLT-01 adds `security.ts`, `public-routes.ts`, `outside-addresses.ts` | Extend | New `staff-auth.ts` (invitation days, proof seconds, password age, second-step roles); lines added to `public-routes.ts` and `outside-addresses.ts` |
| backend/migrations/, seeds/, resources/ | Only `.gitkeep` | Extend | Five migrations, one seed (the five roles), two message templates |
| backend/tests/rbac, tenancy, api | Only `.gitkeep` | Extend | Staff entries in the role matrix and the tenancy probe; API tests of the 15 operations |
| frontend/src/features/auth, features/staff | Empty feature folders (`.gitkeep`) | Keep, extend | Staff sign-in pages in `auth` (the structure puts staff sign-in there); users and roles in `staff` |
| frontend/src/app/(console) | Not in the scaffold yet | New | `(console)/signin/page.tsx` and `(console)/access/users/page.tsx` (structure 2.2); `(platform)/signin/page.tsx` is new (point P-2) |
| frontend/src/constants, lib, components/shared | Empty folders; `proxy.ts` stub (PLT-01 extends it) | Extend | `ROUTES` entries; `lib/api-client.ts` is used, not changed; `OutputEncoder` and `ConfirmDialog` are reused |

### 3.2 Platform and domain

Everything here is **domain** (staff and the access rules of a tenant) except `RoleCatalogue` and its reader, which sit in the application core because the guards need them. No rule of the customer, content or dealer modules is written. The platform classes it calls are in section 3.4.

### 3.3 Story hint and class name

The stories name classes and libraries in their hints. Where this LLD uses another name, folder or library, the table says why. Nothing else changes.

| Story hint | In this LLD | Reason |
|---|---|---|
| StaffAuthService (libs/identity) | StaffSignInService, StaffCredentialChecker, StaffSessionIssuer, FirstStepProofService, StaffSessionService (libs/staff) | Layer rule B3 and the structure: staff users belong to `staff`; `identity` keeps the platform sign-in tables and does not know staff. The one class is split to stay under 250 lines |
| SecondStepService, PasswordResetService, InvitationService (libs/identity) | Same names in libs/staff | Same reason; they call the PLT-01 classes in `identity` |
| UserAdminService (libs/identity) | UserAdminService (change, remove, reactivate) and UserListService (list, roles), libs/staff | Read and write kept apart; both well under 250 lines |
| RoleCatalogue (libs/security) | RoleCatalogue and StaffRolePermissionReader (libs/security); table and repository in libs/staff | The guards in `security` need the role data; `security` may import `staff`, not the other way |
| E-mail connector (US-STF01-010) | StaffMailSender, StaffMailEffectHandler (libs/staff), OutsideCallClient (PLT-01) | No new client: the outbox effect and the outside-call client are the platform way |
| StaffSignInPage (frontend features/auth-staff) | StaffSignInForm, PlatformSignInPage, TenantSignInPage (features/auth) | The structure puts staff sign-in in `features/auth`; the two HF pages differ (code field), so two thin pages share one form |
| UsersRolesPage, InviteUserPanel, RowMenu (features/users-roles) | Same classes in features/staff | Structure 2.2: users and roles are `features/staff` (F17: named by FRD module) |

### 3.4 Platform security classes this epic reuses (from LLD-EPIC-PLT-01)

Names, folders and methods are those of the register in section 3 of LLD-EPIC-PLT-01. Nothing is added to the platform except what the open points ask for. The second column says where this epic calls or configures the class.

| Platform class | Slices that call or configure it |
|---|---|
| AccessTokenService | 1 |
| AuditWriter | 1, 2, 4, 5, 6, 8 |
| BaseModel | 1, 5, 8 |
| CachePort | 2 |
| ConfirmDialog | 15 |
| FailClosedRunner | 9 |
| IdempotencyInterceptor | 1, 5, 8 |
| InMemoryRolePermissionReader | 9 |
| LockoutPolicy | 1, 2 |
| LogMasker | 7 |
| NeutralAnswerPolicy | 1, 4 |
| NoStoreInterceptor | 1, 3 |
| OutboxDispatcher | 10 |
| OutboxWriter | 4, 5, 10 |
| OutputEncoder | 11, 12, 13, 14 |
| OutsideAddresses | 10 |
| OutsideCallClient | 10 |
| PasswordHasher | 1, 4 |
| PasswordPolicy | 4, 6, 13 |
| PermissionChangeRecorder | 8 |
| PermissionResolver | 8, 9 |
| PublicRouteList | 9 |
| RateLimitGuard | 1, 2, 4, 6 |
| RateLimiter | 4 |
| RbacMatrix | 9 |
| RefreshRotation | 3 |
| RequestLimitsPolicy | 7 |
| RequirePermission | 5, 7, 8 |
| ResetLinkService | 4 |
| ResponseMapper | 7 |
| RetryPolicy | 10 |
| RolePermissionReaderPort | 9 |
| RouteGuard | 5, 7, 8, 9 |
| RouteInventory | 9 |
| SafeHeaderValue | 10 |
| SearchTerm | 7 |
| SecondStepCheck | 1, 2 |
| SecurityEventEmitter | 1, 9 |
| SessionCookieWriter | 1, 2, 3 |
| SessionEnd | 3, 4, 8 |
| SessionGuard | 3 |
| SessionService | 1 |
| SortFilterWhitelist | 7 |
| StrictValidationPipe | 1, 2, 4, 5, 6, 8 |
| TenancyProbe | 9 |
| TenantContext | 1, 7, 9 |
| TenantPolicyBuilder | 1, 5 |
| TokenFactory | 2, 5, 6 |
| TransactionHelper | 4, 5, 6, 8 |

### Epic classes other epics may call (register of this epic)

Names and methods are stable once this LLD is accepted.

| Class | Folder | Methods | How another epic uses it | Sub-task |
|---|---|---|---|---|
| StaffSignInService | `backend/libs/staff/src/services/` | signIn, recordOutcome | Called by the sign-in controller only; the second-step and expired-password flows reuse its outcome type. | ST-STF01-001-BE-04 |
| SignInScopeResolver | `backend/libs/staff/src/services/` | resolve | Used by sign-in, forgot-password and accept: decides platform console or tenant console and the tenant. | ST-STF01-001-BE-05 |
| StaffSessionIssuer | `backend/libs/staff/src/services/` | issue | Every staff session is started through it (sign-in, second step, invitation accept). | ST-STF01-001-BE-08 |
| StaffAuthConfig | `backend/config/` | values | Suggested numbers: invitation days, proof seconds, password age, roles that need the second step. | ST-STF01-001-BE-10 |
| StaffUserRepository | `backend/libs/staff/src/repositories/staff-user/` | findByEmail, findById, insert, setPassword, setRole, setStatus, listPage, lockAdministrators | One repository folder (contract, database, index); other epics read a staff user only through it. | ST-STF01-001-BE-11 |
| SecondStepService | `backend/libs/staff/src/services/` | verify | Called by the second-step controller only. | ST-STF01-002-BE-03 |
| SecondStepEnrolmentPort | `backend/libs/staff/src/ports/` | enrol | TBD-STF01-05 (enrolment of the authenticator app): port with a stand-in; no screen or operation yet. | ST-STF01-002-BE-04 |
| InMemorySecondStepEnrolment | `backend/libs/staff/src/ports/` | enrol, seed | Stand-in for tests: seeds a known secret. | ST-STF01-002-BE-05 |
| StaffSessionService | `backend/libs/staff/src/services/` | renew, signOut, whoAmI | Called by the session controller only; other epics use SessionEnd directly. | ST-STF01-003-BE-04 |
| PasswordResetService | `backend/libs/staff/src/services/` | requestReset, reset | Called by the password controller; the expired-password page uses StaffPasswordWriter instead. | ST-STF01-004-BE-04 |
| StaffPasswordWriter | `backend/libs/staff/src/services/` | store | The one place a staff password is set: reset, invitation accept, expired-password change. | ST-STF01-004-BE-05 |
| InvitationService | `backend/libs/staff/src/services/` | invite, resend, inviteFirstAdministrator | inviteFirstAdministrator(tenantId, name, email) is called by the tenant creation use case of EPIC-TNT-01. | ST-STF01-005-BE-03 |
| RoleLevelPolicy | `backend/libs/staff/src/policies/` | assertMayGrant | Used by invite, change role and the guard: a user may act only at their own level or below. | ST-STF01-005-BE-04 |
| InvitationTicket | `backend/libs/staff/src/interfaces/` | (interface: user id, link value in memory only) | Returned by inviteFirstAdministrator; passed to StaffMailSender.sendInvitation after the commit. | ST-STF01-005-BE-09 |
| InvitationAcceptService | `backend/libs/staff/src/services/` | accept | Called by the accept controller only. | ST-STF01-006-BE-03 |
| UserListService | `backend/libs/staff/src/services/` | list, roles | Read side of users and roles; the dashboard of EPIC-TEN-01 may call list for a count. | ST-STF01-007-BE-04 |
| UserAdminService | `backend/libs/staff/src/services/` | changeRole, deactivate, reactivate | The one place a staff role or status is changed. | ST-STF01-008-BE-03 |
| RoleCatalogue | `backend/libs/security/src/services/` | load, permissionsOf, menuFor, assignableBy, refresh | Role table reader: permissions, menu items and assignable roles of a role code. | ST-STF01-009-BE-01 |
| StaffRolePermissionReader | `backend/libs/security/src/services/` | read | Implements the PLT-01 port RolePermissionReaderPort; bound once in admin-api. | ST-STF01-009-BE-02 |
| StaffMailSender | `backend/libs/staff/src/services/` | sendInvitation, sendReset | Called through the outbox effect `staff-mail`; EPIC-TNT-01 calls sendInvitation(ticket) directly after the tenant commit and shows the result. | ST-STF01-010-BE-01 |
| StaffSignInForm | `frontend/src/features/auth/components/StaffSignInForm/` | render, submit | Shared by the two sign-in pages; the code field is shown only for the platform variant. | ST-STF01-011-FE-02 |
| passwordSchema | `frontend/src/features/auth/schemas/` | parse | Mirrors PasswordPolicy (length, common words); the server is the judge. | ST-STF01-013-FE-03 |
| ChangeRoleDialog | `frontend/src/features/staff/components/ChangeRoleDialog/` | render, submit | TBD-STF01-06: not drawn; a small panel with the two roles. | ST-STF01-015-FE-03 |

## 3a. Libraries from the HLD

Added in sprint S20.1 (HLD v3; `docs/foundation/stack-map.json`; check: `check_stack.py`). A library here is not hand-made and not swapped without the owner's decision.

| Concern | Library | How this epic uses it |
|---|---|---|
| Data access | `objection` 3 on `knex` 3, `pg` | Models extend the ORM base model; a repository keeps its contract and its `database.ts` uses Knex. No hand-written SQL interface, no Prisma |
| Request checks | `class-validator`, `class-transformer` | DTOs; unknown fields refused |
| API description | `@nestjs/swagger` | Controllers and DTOs; the contract file stays the source |
| Passwords | `argon2` | argon2id |
| Tokens | `@nestjs/jwt` | Access and refresh tokens; keys from the secrets store |
| Logging | `nestjs-pino` | JSON lines with tenant and request id; masked |
| Server data on screens | `@tanstack/react-query` 5 | Every read and save of server data |
| Forms | `react-hook-form`, `zod` | Form state and its schema |
| Look | `tailwindcss` 4 with design tokens | Screens built from the tokens |

**Database items.** Tables of section 5: `staff_user`, `platform_staff`, `staff_role`, `staff_invitation`, `staff_mail_record`. For each table this epic owns: a Knex migration with a timestamp name (up and down), a row-level policy through `TenantPolicyBuilder` when the table holds tenant data, an ObjectionJS model, a repository on Knex behind its contract, wiring at run time, and an integration test on PostgreSQL run as the application role (not superuser, not table owner).

## 4. Architecture

### 4.1 Back-end layers and classes

```mermaid
flowchart TB
  subgraph APPS["apps/admin-api: controllers/staff, dtos/staff, transformer"]
    C1["StaffSignInController, StaffSecondStepController, StaffSessionController, StaffPasswordController, InvitationAcceptController"]
    C2["UserInvitationController, UserListController, UserChangeController"]
  end
  subgraph CORE["application core: libs/security (PLT-01 guards cited)"]
    RC["RoleCatalogue, StaffRolePermissionReader"]
  end
  subgraph STAFF["domain: libs/staff"]
    SV["StaffSignInService, SecondStepService, StaffSessionService, PasswordResetService, InvitationService, InvitationAcceptService, UserListService, UserAdminService, StaffMailSender"]
    PO["SignInScopeResolver, FirstStepProofService, StaffSessionIssuer, StaffPasswordWriter, RoleLevelPolicy, AdministratorFloorPolicy, PasswordAgePolicy"]
    RP["StaffUserRepository, PlatformStaffRepository, StaffRoleRepository, InvitationRepository, StaffMailRecordRepository"]
  end
  subgraph IDN["domain: libs/identity and libs/tenants (cited)"]
    ID["SessionService, RefreshRotation, LockoutPolicy, PasswordPolicy, ResetLinkService, SecondStepCheck, TenantStateReader"]
  end
  subgraph TECH["technical: database, audit, infrastructure, messaging, observability (cited)"]
    TE["TransactionHelper, OutboxWriter, AuditWriter, CachePort, OutsideCallClient"]
  end
  subgraph BASE["base: libs/common (cited)"]
    BA["PasswordHasher, TokenFactory, SecureRandom, LogMasker"]
  end
  APPS --> STAFF
  CORE --> STAFF
  STAFF --> IDN
  STAFF --> TECH
  IDN --> TECH
  TECH --> BASE
```

An arrow means "may import". `libs/staff` does not import `libs/security`: the guards ask for roles through the PLT-01 port `RolePermissionReaderPort`, implemented by `StaffRolePermissionReader` in `libs/security`. The first administrator of a new tenant is invited by the use case `CreateTenantService` of EPIC-TNT-01 (in `apps/admin-api/services`), which calls `InvitationService.inviteFirstAdministrator`.

### 4.2 Staff user life (the one lifecycle of this epic)

```mermaid
stateDiagram-v2
  [*] --> Invited: InvitationService.invite
  Invited --> Invited: InvitationService.resend (new link, old link ends)
  Invited --> Active: InvitationAcceptService.accept (password chosen)
  Active --> Deactivated: UserAdminService.deactivate (sessions ended)
  Deactivated --> Active: UserAdminService.reactivate
  Invited --> Deactivated: UserAdminService.deactivate
```

### 4.3 Front-end folders

`frontend/src/features/auth/` (staff sign-in: `components/StaffSignInForm`, `PlatformSignInPage`, `TenantSignInPage`, `SignInAlert`, `ExpiredPasswordPage`; `hooks/useStaffSignIn.ts`, `usePasswordChange.ts`; `services/staff-auth.service.ts`; `schemas/signInSchema.ts`, `passwordSchema.ts`; `types/`; `index.ts`), `frontend/src/features/staff/` (`components/UsersRolesPage`, `UserTable`, `RoleHelpCard`, `InviteUserPanel`, `RowMenu`, `ChangeRoleDialog`, `RemoveUserDialog`; `hooks/useUsers.ts`, `useInviteUser.ts`, `useChangeRole.ts`, `useRemoveUser.ts`; `services/users.service.ts`; `schemas/inviteUserSchema.ts`), and routes `src/app/(console)/signin/page.tsx`, `src/app/(console)/access/users/page.tsx`, `src/app/(platform)/signin/page.tsx` (thin, F1). Each component has its own folder with `Name.tsx` and `index.ts` (F2). Addresses are written once in `src/constants/addressMap.ts` (F18). Server data uses TanStack Query through hooks; no component imports the HTTP client (F8).

## 5. Data

The foundation data model does not exist yet (step deferred). {blue}Suggested - to confirm: the tables this epic needs, to be merged into the foundation data model later. Every tenant-owned table has `tenant_id` (T1) and a row-level policy added by `TenantPolicyBuilder.apply`; tables of the platform have none.{/blue}

{blue}

| Table | Library (owner) | Main columns | Rule | Criteria |
|---|---|---|---|---|
| staff_user | libs/staff (tenant-owned) | id, tenant_id, name, email (lower case, unique in the tenant), role_code, status (Invited, Active, Deactivated), dealer_id (dealer roles only), version, created_by, created_at, updated_at | T1; the password is held in `credential`, never on this table; one e-mail once per tenant | 25-04, 39-02, 39-04, 39-09 |
| platform_staff | libs/staff (platform-owned) | id, name, email, password_hash, password_changed_at, status | No tenant_id (T1); only platform administrators | 41-02 |
| staff_role | libs/staff (platform-owned) | code, scope (platform, tenant, dealer), level, permissions, menu_items, assignable_by_level, description | Five seeded rows; read once and cached; changed only by a migration or a platform action | X-01, X-02 |
| staff_invitation | libs/staff (tenant-owned) | id, tenant_id, user_id, value_hash, expires_at, used_at, invalidated_at, sent_by | Hash only (TokenFactory.hashForStore); one open invitation per user | 39-07 |
| staff_mail_record | libs/staff (tenant-owned) | id, tenant_id, user_id, type, sent_at, result | No link and no body kept | none |
| Tables of other epics (read or call only) | libs/identity (PLT-01) | sign_in_attempt_state, password_history, reset_link, second_step_secret, session; libs/tenants: tenant (state); libs/audit: audit_entry | Written only through the PLT-01 classes | - |

{/blue}

Read and write per story (tables of other epics are read only):

| Story | Reads | Writes |
|---|---|---|
| 001 | staff_user or platform_staff, staff_role, tenant (state), sign_in_attempt_state, second_step_secret | sign_in_attempt_state, session, audit_entry |
| 002 | platform_staff or staff_user, second_step_secret, cache (first-step proof) | cache (proof used), session, audit_entry |
| 003 | session, staff_user, staff_role | session |
| 004 | staff_user or platform_staff, reset_link, password_history | reset_link, staff_user or platform_staff, password_history, session (ended), audit_entry, outbox_entry |
| 005 | staff_user, staff_invitation, staff_role | staff_user, staff_invitation, audit_entry, outbox_entry |
| 006 | staff_invitation, staff_user | staff_user, staff_invitation, password_history, audit_entry |
| 007 | staff_user, staff_role | none |
| 008 | staff_user, staff_role | staff_user, session (ended), audit_entry |
| 009 | staff_role | security-log entry (through SecurityEventEmitter) |
| 010 | none | staff_mail_record |
| 011 to 015 | none (screens read and write only through the operations above) | none |

## 5a. Schema corrections from the HLD data dictionary check (29 Dec 2026)

The migrations stay the authority. Existing migrations are not edited: a built table is changed by a new migration. Where this section and section 5 differ, this section applies. To be planned in a sprint; not built yet.

| Table | Change | Files | Sub-task |
|---|---|---|---|
| `staff_user` | add `dealer_id`; no password columns, the password is a `credential` row | staff-user model, repository, migration | existing |
| `platform_staff` | platform table: no `tenant_id`; keeps `password_hash` | platform-staff migration | existing |

Open point: `password_history` and `sign_in_attempt_state` are tenant tables and refuse the platform id, so password history and lock-out of platform staff still need a design.

## 6. Slices

A **slice is one story** (back-end slices are phase 1; front-end slices carry **(phase 2)** and list their screens, states and components). 15 slices, 101 files (sub-tasks), 101 classes. Sub-task kinds: **BE** back-end code (72), **FE** front-end code (27), **IN** infrastructure, pipeline and document items (2). A migration is listed as a class named `<Name>Migration` so that it has an ID. Each class is planned within 250 lines and each method within 30 lines.

### Slice 1: Sign in with user name and password (US-STF01-001)

Story: Staff sign in with user name and password (phase 1). Size: High. Contracts owned: API-STA-01. Criteria served: 25-04, 25-07, 39-02, 41-01, 41-02, 41-03, 41-04, 41-05 (AC-SEC-STF01-nn).

Platform classes called by this slice (LLD-EPIC-PLT-01): RateLimitGuard, IdempotencyInterceptor, StrictValidationPipe, NoStoreInterceptor, NeutralAnswerPolicy, LockoutPolicy, PasswordHasher, SecondStepCheck, SessionService, SessionCookieWriter, AccessTokenService, AuditWriter, SecurityEventEmitter, BaseModel, TenantPolicyBuilder, TenantContext.

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-STF01-001-BE-01 | `backend/apps/admin-api/src/controllers/staff/staff-sign-in.controller.ts` | StaffSignInController: signIn | 41-01, 41-05 | API-STA-01 | new |
| ST-STF01-001-BE-02 | `backend/apps/admin-api/src/dtos/staff/sign-in.dto.ts` | SignInRequestDto: (request and result classes SignInRequestDto, SignInResultDto) | 41-01 | API-STA-01 | new |
| ST-STF01-001-BE-03 | `backend/apps/admin-api/src/transformer/staff-sign-in-result.transformer.ts` | SignInResultTransformer: toResult | 41-05 | API-STA-01 | new |
| ST-STF01-001-BE-04 | `backend/libs/staff/src/services/staff-sign-in.service.ts` | StaffSignInService: signIn, recordOutcome | 25-07, 41-01, 41-04 | none | new |
| ST-STF01-001-BE-05 | `backend/libs/staff/src/services/sign-in-scope-resolver.service.ts` | SignInScopeResolver: resolve | 41-03 | none | new |
| ST-STF01-001-BE-06 | `backend/libs/staff/src/services/staff-credential-checker.service.ts` | StaffCredentialChecker: check | 25-04, 41-01 | none | new |
| ST-STF01-001-BE-07 | `backend/libs/staff/src/services/first-step-proof.service.ts` | FirstStepProofService: issue, consume | 41-02 | none | new |
| ST-STF01-001-BE-08 | `backend/libs/staff/src/services/staff-session-issuer.service.ts` | StaffSessionIssuer: issue | 41-03, 41-05 | none | new |
| ST-STF01-001-BE-09 | `backend/libs/staff/src/policies/password-age.policy.ts` | PasswordAgePolicy: isExpired | 25-04 | none | new |
| ST-STF01-001-BE-10 | `backend/config/staff-auth.ts` | StaffAuthConfig: values |  | none | new |
| ST-STF01-001-BE-11 | `backend/libs/staff/src/repositories/staff-user/contract.ts` | StaffUserRepository: findByEmail, findById, insert, setPassword, setRole, setStatus, listPage, lockAdministrators | 39-02 | none | new |
| ST-STF01-001-BE-12 | `backend/libs/staff/src/repositories/platform-staff/contract.ts` | PlatformStaffRepository: findByEmail, findById, setPassword | 41-02 | none | new |
| ST-STF01-001-BE-13 | `backend/libs/staff/src/models/staff-user.model.ts` | StaffUser: (model, extends BaseModel) | 39-02 | none | new |
| ST-STF01-001-BE-14 | `backend/libs/staff/src/models/platform-staff.model.ts` | PlatformStaff: (model, no tenant) | 41-02 | none | new |
| ST-STF01-001-BE-15 | `backend/migrations/YYYYMMDDHHmm_create_staff_user.ts` | CreateStaffUserMigration: up, down | 39-02 | none | new |
| ST-STF01-001-BE-16 | `backend/migrations/YYYYMMDDHHmm_create_platform_staff.ts` | CreatePlatformStaffMigration: up, down |  | none | new |
| ST-STF01-001-BE-17 | `backend/libs/staff/src/errors/credentials-invalid.exception.ts` | CredentialsInvalidException: (401 CREDENTIALS_INVALID) | 41-01 | none | new |
| ST-STF01-001-BE-18 | `backend/libs/staff/src/errors/tenant-suspended.exception.ts` | TenantSuspendedException: (403 TENANT_SUSPENDED) |  | none | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| StaffSignInController.signIn | 1 Route is public (listed in config/public-routes.ts, slice 9). 2 **Rate limit and idempotency come from the global guard and interceptor**; the controller only sets the rule name. 3 **Mark the answer no-store**. 4 One call to StaffSignInService.signIn; the transformer shapes the result. | RateLimitGuard.canActivate, IdempotencyInterceptor.intercept, NoStoreInterceptor.intercept, StaffSignInService.signIn |
| StaffSignInService.signIn | 1 SignInScopeResolver.resolve (platform or tenant, and the tenant). 2 **LockoutPolicy.isLocked first: a locked account answers 423 whatever the password.** 3 StaffCredentialChecker.check. 4 On a miss or a deactivated user: **NeutralAnswerPolicy.respond (same answer, same delay)**, LockoutPolicy.recordFailure, recordOutcome. 5 After a right password: **refuse a suspended or offboarded tenant (403)**. 6 PasswordAgePolicy.isExpired: set passwordExpired and issue no session. 7 SecondStepCheck.isRequired(role): FirstStepProofService.issue, else StaffSessionIssuer.issue. 8 LockoutPolicy.unlock (clears the count) and recordOutcome. | SignInScopeResolver.resolve, LockoutPolicy.isLocked, LockoutPolicy.recordFailure, LockoutPolicy.unlock, NeutralAnswerPolicy.respond, TenantStateReader.stateOf, SecondStepCheck.isRequired, StaffSessionIssuer.issue |
| StaffCredentialChecker.check | 1 Lower-case the e-mail and read the user from StaffUserRepository or PlatformStaffRepository. 2 **When there is none, PasswordHasher.verifyDummy so the time is equal.** 3 PasswordHasher.verify; PasswordHasher.needsRehash then rehash on success. 4 The password never reaches a log (MaskedLogger) or an audit entry. | PasswordHasher.verify, PasswordHasher.verifyDummy, PasswordHasher.needsRehash |
| StaffSessionIssuer.issue | 1 **SessionService.issue with the staff audience, the role and the tenant read from the stored user (never from the request)**. 2 SessionCookieWriter.write (secure, http-only, same-site from SecurityConfig). | SessionService.issue, SessionCookieWriter.write, AccessTokenService.issue |
| StaffSignInService.recordOutcome | Write one audit entry per outcome (success, failed, locked, expired, suspended) with who, when and result, **never the password**; failures also go to SecurityEventEmitter.emit. | AuditWriter.record, SecurityEventEmitter.emit |

```mermaid
sequenceDiagram
  participant B as Browser
  participant C as StaffSignInController
  participant SV as StaffSignInService
  participant LP as LockoutPolicy
  participant CC as StaffCredentialChecker
  participant TS as TenantStateReader
  participant SC as SecondStepCheck
  participant SI as StaffSessionIssuer
  participant AU as AuditWriter
  B->>C: POST sign-in (rate limit, idempotency, validation done by global pieces)
  C->>SV: signIn(email, password)
  SV->>LP: isLocked(account)
  alt locked
    SV-->>B: 423 ACCOUNT_LOCKED (same for a right password)
  else not locked
    SV->>CC: check(email, password)
    CC-->>SV: user or miss (dummy hash run on a miss)
    alt miss or deactivated
      SV->>LP: recordFailure
      SV->>AU: record(failed)
      SV-->>B: 401 CREDENTIALS_INVALID
    else right password
      SV->>TS: stateOf(tenant)
      SV->>SC: isRequired(role)
      alt second step needed
        SV-->>B: 200 secondStepRequired, proof cookie only
      else
        SV->>SI: issue(user)
        SV->>AU: record(success)
        SV-->>B: 200 with cookies, no-store
      end
    end
  end
```

### Slice 2: Second sign-in step for administrators (US-STF01-002)

Story: Platform and tenant administrators pass a second sign-in step (phase 1). Size: Medium. Contracts owned: API-STA-02. Criteria served: 41-02, 41-04 (AC-SEC-STF01-nn).

Platform classes called by this slice (LLD-EPIC-PLT-01): RateLimitGuard, StrictValidationPipe, SecondStepCheck, SessionCookieWriter, TokenFactory, CachePort, LockoutPolicy, AuditWriter.

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-STF01-002-BE-01 | `backend/apps/admin-api/src/controllers/staff/staff-second-step.controller.ts` | StaffSecondStepController: verify | 41-02 | API-STA-02 | new |
| ST-STF01-002-BE-02 | `backend/apps/admin-api/src/dtos/staff/second-step.dto.ts` | SecondStepRequestDto: (request class; result is SignInResultDto) | 41-02 | API-STA-02 | new |
| ST-STF01-002-BE-03 | `backend/libs/staff/src/services/second-step.service.ts` | SecondStepService: verify | 41-02, 41-04 | none | new |
| ST-STF01-002-BE-04 | `backend/libs/staff/src/ports/second-step-enrolment.port.ts` | SecondStepEnrolmentPort: enrol |  | none | new |
| ST-STF01-002-BE-05 | `backend/libs/staff/src/ports/second-step-enrolment.fakes.ts` | InMemorySecondStepEnrolment: enrol, seed |  | none | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| SecondStepService.verify | 1 FirstStepProofService.consume (single use, **refuse when absent, used or older than the proof seconds**). 2 SecondStepCheck.verify(account, code) for the time window and **the used-code check**. 3 On a miss: LockoutPolicy.recordFailure, audit entry **without the code**. 4 On success StaffSessionIssuer.issue and an audit entry. | FirstStepProofService.consume, SecondStepCheck.verify, LockoutPolicy.recordFailure, StaffSessionIssuer.issue, AuditWriter.record |
| FirstStepProofService.issue | 1 TokenFactory.create; store only TokenFactory.hashForStore in the cache with the proof seconds. 2 Write the proof as a short-lived cookie (platform request R-2: named cookie). | TokenFactory.create, TokenFactory.hashForStore, CachePort.setIfAbsent |

### Slice 3: Session upkeep: renew, sign out, who am I (US-STF01-003)

Story: Session upkeep: renew, sign out and who am I (phase 1). Size: Medium. Contracts owned: API-STA-03, API-STA-04, API-STA-08. Criteria served: 41-06 (AC-SEC-STF01-nn).

Platform classes called by this slice (LLD-EPIC-PLT-01): RefreshRotation, SessionEnd, SessionCookieWriter, SessionGuard, NoStoreInterceptor.

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-STF01-003-BE-01 | `backend/apps/admin-api/src/controllers/staff/staff-session.controller.ts` | StaffSessionController: refresh, signOut, me | 41-06 | API-STA-03, API-STA-04, API-STA-08 | new |
| ST-STF01-003-BE-02 | `backend/apps/admin-api/src/dtos/staff/me.dto.ts` | MeResultDto: (result class: user, role, menu items) |  | API-STA-08 | new |
| ST-STF01-003-BE-03 | `backend/apps/admin-api/src/transformer/me.transformer.ts` | MeTransformer: toResult |  | API-STA-08 | new |
| ST-STF01-003-BE-04 | `backend/libs/staff/src/services/staff-session.service.ts` | StaffSessionService: renew, signOut, whoAmI | 41-06 | none | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| StaffSessionService.renew | 1 RefreshRotation.rotate (row lock, **a used value ends the whole family**). 2 SessionCookieWriter.write for the new pair. 3 A staff token that fails the audience is refused by SessionGuard before this point. | RefreshRotation.rotate, SessionCookieWriter.write |
| StaffSessionService.signOut | 1 **SessionEnd.end(target, 'sign-out')**: revoke on the server, remove from the active list, audit. 2 SessionCookieWriter.clear. 3 A repeat gives the same answer. **The idle limit is checked by SessionGuard on every request (SecurityConfig.session) and ends the session with the same function.** | SessionEnd.end, SessionCookieWriter.clear, SessionGuard.canActivate |
| StaffSessionService.whoAmI | 1 Read the user from the token subject (StaffUserRepository.findById or PlatformStaffRepository.findById). 2 RoleCatalogue.menuFor(role). 3 MeTransformer.toResult. The menu is a convenience; **every route is checked again on the server**. | RoleCatalogue.menuFor |

### Slice 4: Password reset (US-STF01-004)

Story: Staff ask for a password reset and set a new password (phase 1). Size: Medium. Contracts owned: API-STA-05, API-STA-06. Criteria served: 25-01, 25-02, 25-04, 25-05, 41-01 (AC-SEC-STF01-nn).

Platform classes called by this slice (LLD-EPIC-PLT-01): RateLimitGuard, RateLimiter, NeutralAnswerPolicy, ResetLinkService, PasswordPolicy, PasswordHasher, TransactionHelper, OutboxWriter, SessionEnd, AuditWriter, StrictValidationPipe.

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-STF01-004-BE-01 | `backend/apps/admin-api/src/controllers/staff/staff-password.controller.ts` | StaffPasswordController: forgot, reset | 41-01, 25-01 | API-STA-05, API-STA-06 | new |
| ST-STF01-004-BE-02 | `backend/apps/admin-api/src/dtos/staff/forgot-password.dto.ts` | ForgotPasswordRequestDto: (request class) | 25-01 | API-STA-05 | new |
| ST-STF01-004-BE-03 | `backend/apps/admin-api/src/dtos/staff/reset-password.dto.ts` | ResetPasswordRequestDto: (request class) | 25-02 | API-STA-06 | new |
| ST-STF01-004-BE-04 | `backend/libs/staff/src/services/password-reset.service.ts` | PasswordResetService: requestReset, reset | 25-05, 25-01, 41-01 | none | new |
| ST-STF01-004-BE-05 | `backend/libs/staff/src/services/staff-password-writer.service.ts` | StaffPasswordWriter: store | 25-02, 25-04 | none | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| PasswordResetService.requestReset | 1 **Limit by address and by account (global guard plus RateLimiter.hit on the account key).** 2 SignInScopeResolver.resolve; read the user. 3 When found: ResetLinkService.create (hash only, expiry from SecurityConfig) and hand the mail to StaffMailSender through OutboxWriter.add. 4 **Always answer 202 after the same pause (NeutralAnswerPolicy.respond).** | RateLimiter.hit, ResetLinkService.create, NeutralAnswerPolicy.respond, OutboxWriter.add |
| PasswordResetService.reset | 1 In one transaction (TransactionHelper.run): **ResetLinkService.redeem (single use, 24 hours)**, StaffPasswordWriter.store. 2 SessionEnd.end for the account's other sessions. 3 Audit entry. A used or old link gives one standard error. | TransactionHelper.run, ResetLinkService.redeem, StaffPasswordWriter.store, SessionEnd.end, AuditWriter.record |
| StaffPasswordWriter.store | 1 **PasswordPolicy.check (length, common-password list, history).** 2 **PasswordHasher.hash (salted)**; only the hash is stored. 3 Set password_changed_at; PasswordHistoryRepository.add through the policy. 4 Never log the password (LogMasker). | PasswordPolicy.check, PasswordHasher.hash, StaffUserRepository.setPassword, PlatformStaffRepository.setPassword |

### Slice 5: Invite a user and send the invitation again (US-STF01-005)

Story: Tenant administrator invites a user and sends an invitation again (phase 1). Size: High. Contracts owned: API-ACC-02, API-ACC-03. Criteria served: 39-02, 39-04, 39-05, 39-07, 39-10 (AC-SEC-STF01-nn).

Platform classes called by this slice (LLD-EPIC-PLT-01): RouteGuard, RequirePermission, IdempotencyInterceptor, StrictValidationPipe, BaseModel, TokenFactory, TransactionHelper, OutboxWriter, AuditWriter, TenantPolicyBuilder.

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-STF01-005-BE-01 | `backend/apps/admin-api/src/controllers/staff/user-invitation.controller.ts` | UserInvitationController: invite, resend | 39-05, 39-04 | API-ACC-02, API-ACC-03 | new |
| ST-STF01-005-BE-02 | `backend/apps/admin-api/src/dtos/staff/invite-user.dto.ts` | InviteUserRequestDto: (request and result classes) | 39-04 | API-ACC-02 | new |
| ST-STF01-005-BE-03 | `backend/libs/staff/src/services/invitation.service.ts` | InvitationService: invite, resend, inviteFirstAdministrator | 39-07, 39-10, 39-02 | none | new |
| ST-STF01-005-BE-04 | `backend/libs/staff/src/policies/role-level.policy.ts` | RoleLevelPolicy: assertMayGrant | 39-02 | none | new |
| ST-STF01-005-BE-05 | `backend/libs/staff/src/repositories/invitation/contract.ts` | InvitationRepository: save, findByHash, invalidateFor, markUsed | 39-07 | none | new |
| ST-STF01-005-BE-06 | `backend/libs/staff/src/models/staff-invitation.model.ts` | StaffInvitation: (model, extends BaseModel) | 39-07 | none | new |
| ST-STF01-005-BE-07 | `backend/migrations/YYYYMMDDHHmm_create_staff_invitation.ts` | CreateStaffInvitationMigration: up, down | 39-07 | none | new |
| ST-STF01-005-BE-08 | `backend/libs/staff/src/errors/email-already-used.exception.ts` | EmailAlreadyUsedException: (409 EMAIL_TAKEN) |  | none | new |
| ST-STF01-005-BE-09 | `backend/libs/staff/src/interfaces/invitation-ticket.interface.ts` | InvitationTicket: (interface: user id, link value in memory only) |  | none | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| InvitationService.invite | 1 **RoleLevelPolicy.assertMayGrant(callerRole, roleAsked).** 2 Lower-case the e-mail; refuse a used e-mail. 3 In one transaction (TransactionHelper.run): StaffUserRepository.insert (Invited), **TokenFactory.create and store only the hash** with the expiry from StaffAuthConfig, AuditWriter.record, OutboxWriter.add (mail effect). 4 **IdempotencyInterceptor returns the first answer for a repeat**, so a double click makes one invitation. | RoleLevelPolicy.assertMayGrant, TransactionHelper.run, TokenFactory.create, OutboxWriter.add, AuditWriter.record |
| InvitationService.resend | 1 **Find the Invited user through the tenant-filtered repository; another tenant's id gives the standard not-found.** 2 InvitationRepository.invalidateFor(user). 3 Create and send as in invite. 4 Audit entry. | StaffUserRepository.findById, InvitationRepository.invalidateFor |
| InvitationService.inviteFirstAdministrator | Same steps as invite for the role Tenant Administrator, without the level check and with the tenant given by the caller (platform use case). It runs inside the caller's open transaction (TransactionHelper.run joins it) so that the tenant and its first administrator are undone together. It returns an InvitationTicket (user id, link value held in memory only) and does **not** send: the tenant-creation use case of EPIC-TNT-01 calls StaffMailSender.sendInvitation(ticket) after the commit, so that it can show sent or failed. | InvitationService.invite, TransactionHelper.run |

### Slice 6: Accept the invitation and choose a password (US-STF01-006)

Story: Invited staff member opens the link and chooses a password (phase 1). Size: Medium. Contracts owned: API-STA-07. Criteria served: 25-02, 39-07 (AC-SEC-STF01-nn).

Platform classes called by this slice (LLD-EPIC-PLT-01): RateLimitGuard, StrictValidationPipe, TokenFactory, PasswordPolicy, TransactionHelper, AuditWriter.

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-STF01-006-BE-01 | `backend/apps/admin-api/src/controllers/staff/invitation-accept.controller.ts` | InvitationAcceptController: accept | 25-02 | API-STA-07 | new |
| ST-STF01-006-BE-02 | `backend/apps/admin-api/src/dtos/staff/accept-invitation.dto.ts` | AcceptInvitationRequestDto: (request class) | 25-02 | API-STA-07 | new |
| ST-STF01-006-BE-03 | `backend/libs/staff/src/services/invitation-accept.service.ts` | InvitationAcceptService: accept | 39-07, 25-02 | none | new |
| ST-STF01-006-BE-04 | `backend/libs/staff/src/errors/invitation-invalid.exception.ts` | InvitationInvalidException: (410 INVITATION_INVALID) | 39-07 | none | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| InvitationAcceptService.accept | 1 Rate limit by address (global guard). 2 TokenFactory.hashForStore the presented value; InvitationRepository.findByHash. 3 **Refuse when used, old, invalidated or its user is deactivated: one error for all four.** 4 In one transaction: StaffPasswordWriter.store (policy, hash), set Active, InvitationRepository.markUsed. 5 Audit entry. The user then signs in; no session is issued here. | TokenFactory.hashForStore, InvitationRepository.findByHash, TransactionHelper.run, StaffPasswordWriter.store, InvitationRepository.markUsed, AuditWriter.record |

### Slice 7: Read the user list and the roles (US-STF01-007)

Story: Tenant administrator reads the user list and the roles (phase 1). Size: Medium. Contracts owned: API-ACC-01, API-ACC-07. Criteria served: 39-01, 39-09 (AC-SEC-STF01-nn).

Platform classes called by this slice (LLD-EPIC-PLT-01): RouteGuard, RequirePermission, SortFilterWhitelist, RequestLimitsPolicy, SearchTerm, TenantContext, ResponseMapper, LogMasker.

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-STF01-007-BE-01 | `backend/apps/admin-api/src/controllers/staff/user-list.controller.ts` | UserListController: list, roles | 39-01 | API-ACC-01, API-ACC-07 | new |
| ST-STF01-007-BE-02 | `backend/apps/admin-api/src/dtos/staff/list-users.dto.ts` | ListUsersQueryDto: (query class with page, sort, filter; result class) | 39-01 | API-ACC-01 | new |
| ST-STF01-007-BE-03 | `backend/apps/admin-api/src/transformer/user-list.transformer.ts` | UserListTransformer: toPage, toRoles | 39-09 | API-ACC-01, API-ACC-07 | new |
| ST-STF01-007-BE-04 | `backend/libs/staff/src/services/user-list.service.ts` | UserListService: list, roles | 39-09 | none | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| UserListService.list | 1 Read the tenant from TenantContext.requireTenant (never from the request). 2 **SortFilterWhitelist.assertSort and assertFilter, RequestLimitsPolicy.assertWithin(pageSize)**; search text through SearchTerm.toLikePattern. 3 StaffUserRepository.listPage (cursor, total). 4 Mark the caller's row and expired invitations (InvitationRepository). 5 Return through UserListTransformer. | TenantContext.requireTenant, SortFilterWhitelist.assertSort, RequestLimitsPolicy.assertWithin, SearchTerm.toLikePattern, StaffUserRepository.listPage |
| UserListTransformer.toPage | Shape only the fields of the contract (**no password hash, no secret**); e-mail and name go only to the tenant's own administrators (route permission) and are masked in logs (LogMasker). | ResponseMapper.map, LogMasker.mask |
| UserListService.roles | RoleCatalogue.assignableBy(callerRole) marks the roles the caller may give; the answer holds code, plain description and the flag. | RoleCatalogue.assignableBy |

### Slice 8: Change a role, remove and reactivate a user (US-STF01-008)

Story: Tenant administrator changes a role, removes and reactivates a user (phase 1). Size: High. Contracts owned: API-ACC-04, API-ACC-05, API-ACC-06. Criteria served: 39-01, 39-02, 39-03, 39-06, 39-08, 39-10 (AC-SEC-STF01-nn).

Platform classes called by this slice (LLD-EPIC-PLT-01): RouteGuard, RequirePermission, IdempotencyInterceptor, StrictValidationPipe, BaseModel, TransactionHelper, PermissionChangeRecorder, PermissionResolver, SessionEnd, AuditWriter.

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-STF01-008-BE-01 | `backend/apps/admin-api/src/controllers/staff/user-change.controller.ts` | UserChangeController: changeRole, deactivate, reactivate | 39-01 | API-ACC-04, API-ACC-05, API-ACC-06 | new |
| ST-STF01-008-BE-02 | `backend/apps/admin-api/src/dtos/staff/change-role.dto.ts` | ChangeRoleRequestDto: (request class; deactivate and reactivate take the path only) |  | API-ACC-04 | new |
| ST-STF01-008-BE-03 | `backend/libs/staff/src/services/user-admin.service.ts` | UserAdminService: changeRole, deactivate, reactivate | 39-02, 39-03, 39-08, 39-10 | none | new |
| ST-STF01-008-BE-04 | `backend/libs/staff/src/policies/administrator-floor.policy.ts` | AdministratorFloorPolicy: assertNotLast, assertNotSelf | 39-06 | none | new |
| ST-STF01-008-BE-05 | `backend/libs/staff/src/errors/last-administrator.exception.ts` | LastAdministratorException: (409 LAST_ADMINISTRATOR) | 39-06 | none | new |
| ST-STF01-008-BE-06 | `backend/libs/staff/src/errors/self-removal.exception.ts` | SelfRemovalException: (409 SELF_REMOVAL) |  | none | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| UserAdminService.changeRole | 1 **Find the target through the tenant-filtered repository (another tenant's id: standard not-found).** 2 RoleLevelPolicy.assertMayGrant. 3 In one transaction (TransactionHelper.run): AdministratorFloorPolicy.assertNotLast and assertNotSelf (**locks the tenant's administrator rows**), StaffUserRepository.setRole, **PermissionChangeRecorder.record(old, new)**, AuditWriter.record. 4 The new rights apply at the next request because PermissionResolver reads the role every request. 5 A role removal ends the sessions (as in deactivate). | StaffUserRepository.findById, RoleLevelPolicy.assertMayGrant, AdministratorFloorPolicy.assertNotLast, StaffUserRepository.setRole, PermissionChangeRecorder.record, AuditWriter.record |
| UserAdminService.deactivate | 1 Same lookup and floor checks as changeRole. 2 In one transaction: StaffUserRepository.setStatus(Deactivated), AuditWriter.record. 3 **SessionEnd.end(user, 'deactivated') ends every session of the person and removes them from the active list.** 4 A repeat with the same Idempotency-Key returns the first answer. | AdministratorFloorPolicy.assertNotLast, StaffUserRepository.setStatus, SessionEnd.end, AuditWriter.record |
| UserAdminService.reactivate | Find the Deactivated user of the tenant; set Active; audit entry. The person signs in again; no session is created. | StaffUserRepository.setStatus, AuditWriter.record |
| AdministratorFloorPolicy.assertNotLast | Inside the transaction, **StaffUserRepository.lockAdministrators(tenant)** takes a row lock; count the active Tenant Administrators; **refuse when the target is the last one**, so two administrators removing each other at once leave one (the second waits on the lock). | StaffUserRepository.lockAdministrators, TransactionHelper.run |

### Slice 9: Platform checks role, level and tenant on every request (US-STF01-009)

Story: Platform checks role, level and tenant on every request (phase 1). Size: Medium. Contracts owned: none. Criteria served: 25-03, 39-01, X-01, X-02 (AC-SEC-STF01-nn).

The guards, resolver and public-route list are built by LLD-EPIC-PLT-01. This slice supplies the role data they read.

Platform classes called by this slice (LLD-EPIC-PLT-01): RouteGuard, PublicRouteList, PermissionResolver, RolePermissionReaderPort, InMemoryRolePermissionReader, FailClosedRunner, SecurityEventEmitter, TenancyProbe, RbacMatrix, RouteInventory, TenantContext.

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-STF01-009-BE-01 | `backend/libs/security/src/services/role-catalogue.service.ts` | RoleCatalogue: load, permissionsOf, menuFor, assignableBy, refresh | X-02 | none | new |
| ST-STF01-009-BE-02 | `backend/libs/security/src/services/staff-role-permission-reader.service.ts` | StaffRolePermissionReader: read | 25-03 | none | new |
| ST-STF01-009-BE-03 | `backend/libs/staff/src/models/staff-role.model.ts` | StaffRole: (model, platform-owned) | X-01 | none | new |
| ST-STF01-009-BE-04 | `backend/libs/staff/src/repositories/staff-role/contract.ts` | StaffRoleRepository: all, byCode | X-01 | none | new |
| ST-STF01-009-BE-05 | `backend/libs/staff/src/enums/staff-role-code.enum.ts` | StaffRoleCode: (enum of the five roles) |  | none | new |
| ST-STF01-009-BE-06 | `backend/migrations/YYYYMMDDHHmm_create_staff_role.ts` | CreateStaffRoleMigration: up, down |  | none | new |
| ST-STF01-009-BE-07 | `backend/seeds/staff-roles.ts` | StaffRolesSeed: run |  | none | new |
| ST-STF01-009-BE-08 | `backend/config/public-routes.ts` | PublicRoutes: list | X-01 | none | extend |
| ST-STF01-009-BE-09 | `backend/tests/rbac/staff-rbac.ts` | StaffRbacMatrix: register | 39-01 | none | new |
| ST-STF01-009-BE-10 | `backend/tests/tenancy/staff-tenancy-probe.ts` | StaffTenancyProbe: register | 25-03 | none | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| RoleCatalogue.load and refresh | Read all rows of StaffRoleRepository once and cache them; refresh when a role row changes (the migration or platform action calls refresh). The five roles: Platform Administrator, Tenant Administrator, Content Owner, Dealer Administrator, Dealer Staff; the two dealer roles exist as rows but their sign-in comes in a later phase. | StaffRoleRepository.all |
| StaffRolePermissionReader.read | Map the caller (role code, tenant) to the permission set from RoleCatalogue.permissionsOf; PermissionResolver (PLT-01) calls it on every request. **Role and tenant come from the verified token, never from a body, path or query.** | RoleCatalogue.permissionsOf |
| RoleCatalogue.permissionsOf | **The call runs inside FailClosedRunner.run: any error (table missing, unknown role) means refuse and a security-log entry.** | FailClosedRunner.run, SecurityEventEmitter.emit |
| PublicRoutes.list | Add the public staff routes with the reason: sign-in, second step, forgot, reset, accept. Refresh, sign-out and me are not public. **Any route not on the list needs a valid token; the route inventory test fails the build otherwise.** | PublicRouteList.isPublic, RouteInventory.assertGuardedOrPublic |

### Slice 10: Invitation and reset e-mails are handed to the e-mail service (US-STF01-010)

Story: Invitation and reset e-mails are handed to the e-mail service (phase 1). Size: Low. Contracts owned: none. Criteria served: none (AC-SEC-STF01-nn).

TBD-STF01-01: the e-mail provider is chosen in the HLD; this slice sends through the target name `email` and works with any provider behind the platform client.

Platform classes called by this slice (LLD-EPIC-PLT-01): OutboxDispatcher, OutboxWriter, OutsideCallClient, OutsideAddresses, RetryPolicy, SafeHeaderValue.

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-STF01-010-BE-01 | `backend/libs/staff/src/services/staff-mail-sender.service.ts` | StaffMailSender: sendInvitation, sendReset |  | none | new |
| ST-STF01-010-BE-02 | `backend/libs/staff/src/services/staff-mail-effect.handler.ts` | StaffMailEffectHandler: handle |  | none | new |
| ST-STF01-010-BE-03 | `backend/libs/staff/src/services/mail-template-renderer.service.ts` | MailTemplateRenderer: render |  | none | new |
| ST-STF01-010-BE-04 | `backend/libs/staff/src/repositories/staff-mail-record/contract.ts` | StaffMailRecordRepository: save |  | none | new |
| ST-STF01-010-BE-05 | `backend/libs/staff/src/models/staff-mail-record.model.ts` | StaffMailRecord: (model, extends BaseModel) |  | none | new |
| ST-STF01-010-BE-06 | `backend/migrations/YYYYMMDDHHmm_create_staff_mail_record.ts` | CreateStaffMailRecordMigration: up, down |  | none | new |
| ST-STF01-010-BE-07 | `backend/config/outside-addresses.ts` | OutsideAddresses: list |  | none | extend |
| ST-STF01-010-IN-01 | `backend/resources/email/staff-invitation.txt` | StaffInvitationTemplate: (text: who invited, programme, link, 7 days, what to do if expired) |  | none | new |
| ST-STF01-010-IN-02 | `backend/resources/email/staff-reset.txt` | StaffResetTemplate: (text: link, 24 hours, ignore if not asked) |  | none | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| StaffMailEffectHandler.handle | 1 Called once per outbox entry by OutboxDispatcher. 2 MailTemplateRenderer.render (all inserted values pass SafeHeaderValue.clean). 3 OutsideCallClient.call('email', request) with time-out, retry and breaker (platform). 4 StaffMailRecordRepository.save(type, user, result); no link and no body kept. 5 On failure the user stays Invited so that a resend works. | MailTemplateRenderer.render, SafeHeaderValue.clean, OutsideCallClient.call, StaffMailRecordRepository.save |

### Slice 11: Platform administrator sign-in page (phase 2) (US-STF01-011)

Story: Platform administrator signs in with password and one-time code (phase 2). Size: Medium. Contracts owned: none. Criteria served: none (AC-SEC-STF01-nn).

Back-end contract used: API-STA-01 and API-STA-02. The forgot-password link opens the reset page of TBD-STF01-03 (not drawn).

Platform classes called by this slice (LLD-EPIC-PLT-01): OutputEncoder.

High-fidelity screens: **HF-PLT-41 sign in (platform administrator)**. States: main; wrong password or code; locked account. Stylesheet: the ported HF stylesheet of the console (`check-hf-fidelity`, foundation list); frame components `ConsoleShell` or the platform shell (point P-2).

| HF block | Component | Notes |
|---|---|---|
| Frame with the platform title, 'Platform administrator' | PlatformSignInPage | Own frame; no side menu |
| Form: user name, password, one-time code, Sign in, Forgot password | StaffSignInForm | react-hook-form with signInSchema (F10) |
| Alert danger (wrong password or code, tries left; locked) | SignInAlert | Text comes from the error code, never from raw server text |
| Note under the form | PlatformSignInPage | Static text |

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-STF01-011-FE-01 | `frontend/src/features/auth/components/PlatformSignInPage/PlatformSignInPage.tsx` | PlatformSignInPage: render |  | none | new |
| ST-STF01-011-FE-02 | `frontend/src/features/auth/components/StaffSignInForm/StaffSignInForm.tsx` | StaffSignInForm: render, submit |  | none | new |
| ST-STF01-011-FE-03 | `frontend/src/features/auth/components/SignInAlert/SignInAlert.tsx` | SignInAlert: render |  | none | new |
| ST-STF01-011-FE-04 | `frontend/src/features/auth/hooks/useStaffSignIn.ts` | useStaffSignIn: signIn |  | none | new |
| ST-STF01-011-FE-05 | `frontend/src/features/auth/services/staff-auth.service.ts` | StaffAuthApi: signIn, secondStep, forgot, reset, me, refresh, signOut |  | none | new |
| ST-STF01-011-FE-06 | `frontend/src/features/auth/schemas/signInSchema.ts` | signInSchema: parse |  | none | new |
| ST-STF01-011-FE-07 | `frontend/src/app/(platform)/signin/page.tsx` | PlatformSignInRoute: default export |  | none | new |
| ST-STF01-011-FE-08 | `frontend/src/constants/addressMap.ts` | ROUTES: (entries signin, platform signin, access users) |  | none | extend |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| useStaffSignIn.signIn | 1 StaffAuthApi.signIn (e-mail, password, a new Idempotency-Key). 2 When the answer says secondStepRequired, call StaffAuthApi.secondStep with the code of the same form. 3 On success go to the Tenants list (ROUTES). 4 On 401, 423 or 403 map the standard error code to SignInAlert text; show 'tries left' only as the server gives it. | StaffAuthApi.signIn, StaffAuthApi.secondStep |

### Slice 12: Tenant staff sign-in page (phase 2) (US-STF01-012)

Story: Tenant staff sign in with user name and password (phase 2). Size: Medium. Contracts owned: none. Criteria served: 25-06 (AC-SEC-STF01-nn).

Back-end contract used: API-STA-01. TBD-STF01-07 (change of password limit text) and TBD-STF01-08 (tenant look before sign-in) are stand-ins: the page shows a default look until they exist.

Platform classes called by this slice (LLD-EPIC-PLT-01): OutputEncoder.

High-fidelity screens: **HF-TEN-25 sign in (tenant administrator)**. States: main; wrong password; locked account; password expired. Stylesheet: the ported HF stylesheet of the console (`check-hf-fidelity`, foundation list); frame components `ConsoleShell` or the platform shell (point P-2).

| HF block | Component | Notes |
|---|---|---|
| Brand block (logo, programme name, line under it) | TenantSignInPage | Logo and name from TenantProvider; no tenant name in code |
| Form: user name, password, Sign in, Forgot password | StaffSignInForm | Shared with slice 11 |
| Alert danger and warning (wrong, locked) | SignInAlert | Shared with slice 11 |
| Footer note | TenantSignInPage | Static text |

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-STF01-012-FE-01 | `frontend/src/features/auth/components/TenantSignInPage/TenantSignInPage.tsx` | TenantSignInPage: render | 25-06 | none | new |
| ST-STF01-012-FE-02 | `frontend/src/app/(console)/signin/page.tsx` | TenantSignInRoute: default export |  | none | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| TenantSignInPage.render | 1 Read the programme name and logo from TenantProvider (the tenant look, F19; before sign-in the tenant comes from the address, TBD-STF01-08). 2 StaffSignInForm without the code field. 3 **Every text that comes back from the server (user name, messages) is shown through OutputEncoder.** 4 The locked state shows the minutes left from `lockedUntil`. | StaffSignInForm.render, SignInAlert.render, OutputEncoder.render |

### Slice 13: Expired password page (phase 2) (US-STF01-013)

Story: Staff set a new password when theirs has expired (phase 2). Size: Low. Contracts owned: none. Criteria served: none (AC-SEC-STF01-nn).

Back-end contract used: the `passwordExpired` flag of API-STA-01; the change operation is TBD-Future (TBD-STF01-02).

Platform classes called by this slice (LLD-EPIC-PLT-01): OutputEncoder, PasswordPolicy.

High-fidelity screens: **HF-TEN-25 sign in, state 'password expired'**. States: password expired. Stylesheet: the ported HF stylesheet of the console (`check-hf-fidelity`, foundation list); frame components `ConsoleShell` or the platform shell (point P-2).

| HF block | Component | Notes |
|---|---|---|
| Title 'Set a new password' and the line with the user name | ExpiredPasswordPage | User name through OutputEncoder |
| Form: new password, repeat, Save | ExpiredPasswordPage | react-hook-form with passwordSchema |

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-STF01-013-FE-01 | `frontend/src/features/auth/components/ExpiredPasswordPage/ExpiredPasswordPage.tsx` | ExpiredPasswordPage: render, submit |  | none | new |
| ST-STF01-013-FE-02 | `frontend/src/features/auth/hooks/usePasswordChange.ts` | usePasswordChange: change |  | none | new |
| ST-STF01-013-FE-03 | `frontend/src/features/auth/schemas/passwordSchema.ts` | passwordSchema: parse |  | none | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| usePasswordChange.change | TBD-STF01-02: the operation that sets a new password for a user whose password has expired is not in the contract. Until it exists the hook calls the reset operation with a link sent on demand (stand-in); the shape of the call is fixed here: new password and a repeat, both through passwordSchema. | StaffAuthApi.reset |

### Slice 14: Users and roles list (phase 2) (US-STF01-014)

Story: Tenant administrator sees the staff of the tenant and what each role can do (phase 2). Size: Medium. Contracts owned: none. Criteria served: 39-04 (AC-SEC-STF01-nn).

Back-end contracts used: API-ACC-01, API-ACC-07, API-STA-08. TBD-STF01-06: the Deactivated badge and the Reactivate action are not drawn; the list returns the status and the table shows it as text.

Platform classes called by this slice (LLD-EPIC-PLT-01): OutputEncoder.

High-fidelity screens: **HF-TEN-39 users and roles**. States: main; invitation expired; only one administrator left; invite user. Stylesheet: the ported HF stylesheet of the console (`check-hf-fidelity`, foundation list); frame components `ConsoleShell` or the platform shell (point P-2).

| HF block | Component | Notes |
|---|---|---|
| Page head with title, line and Invite user button | UsersRolesPage | Opens the panel of slice 15 |
| Users table with badges and row actions | UserTable | Badges from the ported stylesheet |
| Alert warning 'An invitation has expired' | UsersRolesPage | Shown when a row is expired |
| Card 'What each role can do' | RoleHelpCard | Text from the role list (API-ACC-07) |

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-STF01-014-FE-01 | `frontend/src/features/staff/components/UsersRolesPage/UsersRolesPage.tsx` | UsersRolesPage: render |  | none | new |
| ST-STF01-014-FE-02 | `frontend/src/features/staff/components/UserTable/UserTable.tsx` | UserTable: render | 39-04 | none | new |
| ST-STF01-014-FE-03 | `frontend/src/features/staff/components/RoleHelpCard/RoleHelpCard.tsx` | RoleHelpCard: render |  | none | new |
| ST-STF01-014-FE-04 | `frontend/src/features/staff/hooks/useUsers.ts` | useUsers: list, roles |  | none | new |
| ST-STF01-014-FE-05 | `frontend/src/features/staff/services/users.service.ts` | UsersApi: list, roles, invite, resend, changeRole, deactivate, reactivate |  | none | new |
| ST-STF01-014-FE-06 | `frontend/src/app/(console)/access/users/page.tsx` | UsersRolesRoute: default export |  | none | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| UserTable.render | 1 Rows come from useUsers (server paged, B19, F22). 2 **Name and e-mail are shown through OutputEncoder.** 3 Mark '(you)' from API-STA-08; show Active, Invited, Invitation expired from the status and expiry. 4 Row actions follow the role and the status; the server refuses anything not allowed. | OutputEncoder.render, useUsers.list |

### Slice 15: Invite, resend, change role and remove (phase 2) (US-STF01-015)

Story: Tenant administrator invites, resends, changes a role and removes a user (phase 2). Size: Medium. Contracts owned: none. Criteria served: none (AC-SEC-STF01-nn).

Back-end contracts used: API-ACC-02, API-ACC-03, API-ACC-04, API-ACC-05.

Platform classes called by this slice (LLD-EPIC-PLT-01): ConfirmDialog.

High-fidelity screens: **HF-TEN-39 users and roles (invite, resend, change role, remove)**. States: invite user; invitation expired; only one administrator left. Stylesheet: the ported HF stylesheet of the console (`check-hf-fidelity`, foundation list); frame components `ConsoleShell` or the platform shell (point P-2).

| HF block | Component | Notes |
|---|---|---|
| Drawer 'Invite user' with name, e-mail, role and the role description | InviteUserPanel | Role list from API-ACC-07 |
| Row actions: Change role, Remove, Resend invitation | RowMenu | Buttons shown by status; the server decides |
| Modal: remove and 'only one administrator left' | RemoveUserDialog | Uses the shared ConfirmDialog |
| Change role panel | ChangeRoleDialog | Not drawn (TBD-STF01-06) |

| Sub-task | File | Class: methods | Criteria | Contract | Action |
|---|---|---|---|---|---|
| ST-STF01-015-FE-01 | `frontend/src/features/staff/components/InviteUserPanel/InviteUserPanel.tsx` | InviteUserPanel: render, submit |  | none | new |
| ST-STF01-015-FE-02 | `frontend/src/features/staff/components/RowMenu/RowMenu.tsx` | RowMenu: render |  | none | new |
| ST-STF01-015-FE-03 | `frontend/src/features/staff/components/ChangeRoleDialog/ChangeRoleDialog.tsx` | ChangeRoleDialog: render, submit |  | none | new |
| ST-STF01-015-FE-04 | `frontend/src/features/staff/components/RemoveUserDialog/RemoveUserDialog.tsx` | RemoveUserDialog: render, confirm |  | none | new |
| ST-STF01-015-FE-05 | `frontend/src/features/staff/hooks/useInviteUser.ts` | useInviteUser: invite, resend |  | none | new |
| ST-STF01-015-FE-06 | `frontend/src/features/staff/hooks/useChangeRole.ts` | useChangeRole: change |  | none | new |
| ST-STF01-015-FE-07 | `frontend/src/features/staff/hooks/useRemoveUser.ts` | useRemoveUser: remove |  | none | new |
| ST-STF01-015-FE-08 | `frontend/src/features/staff/schemas/inviteUserSchema.ts` | inviteUserSchema: parse |  | none | new |

Steps of the main methods (control steps in bold words):

| Method | Steps | Depends on |
|---|---|---|
| InviteUserPanel.submit | 1 inviteUserSchema (name, e-mail, role from the assignable list). 2 useInviteUser.invite with a new Idempotency-Key; the button is disabled while the call runs (stops a double click). 3 On 409 show the field error; on success refresh the list. Hostile text is never evaluated: the panel only sends it. | useInviteUser.invite |
| RemoveUserDialog.confirm | Asks for a second confirmation; on LAST_ADMINISTRATOR or SELF_REMOVAL shows the matching message from the error code ('only one administrator left'). | useRemoveUser.remove, ConfirmDialog.render |

## 7. Contract ownership

| Contract | Owner story | Use in this epic |
|---|---|---|
| API-STA-01 sign-in | US-STF01-001 | StaffSignInController, StaffSignInService (slice 1) |
| API-STA-02 second step | US-STF01-002 | StaffSecondStepController, SecondStepService (slice 2) |
| API-STA-03 refresh, API-STA-04 sign-out, API-STA-08 me | US-STF01-003 | StaffSessionController, StaffSessionService (slice 3) |
| API-STA-05 forgot, API-STA-06 reset | US-STF01-004 | StaffPasswordController, PasswordResetService (slice 4) |
| API-STA-07 accept invitation | US-STF01-006 | InvitationAcceptController, InvitationAcceptService (slice 6) |
| API-ACC-02 invite, API-ACC-03 resend | US-STF01-005 | UserInvitationController, InvitationService (slice 5) |
| API-ACC-01 list, API-ACC-07 roles | US-STF01-007 | UserListController, UserListService (slice 7) |
| API-ACC-04 role, API-ACC-05 deactivate, API-ACC-06 reactivate | US-STF01-008 | UserChangeController, UserAdminService (slice 8) |
| Standard error body (Error schema, `docs/openapi/admin.v1.json`) | Contract files | Produced by StandardErrorFilter (PLT-01); contract test per operation |

## 7a. Security controls (OWASP control table)

One row per control, grouped under A01 to A10. All 25 criteria of the epic are here; a code with no criterion in this epic is shown as N/A with its reason. Class.method and the sub-task are those of this epic's own slice that calls or configures the class; the last column names the platform class that does the work (LLD-EPIC-PLT-01) or says New.

| Code | Control (plain words) | Story or contract | Class.method | Sub-task | Epic criterion | Reuse or new |
|---|---|---|---|---|---|---|
| A01 | A token of one tenant never reads or changes a record of another | US-STF01-009 | StaffRolePermissionReader.read | ST-STF01-009-BE-02 | AC-SEC-STF01-25-03 | Reuse TenantContext, TenancyProbe (LLD-EPIC-PLT-01) |
| A01 | A hidden button is still refused when the API is called directly as that role | US-STF01-009 | StaffRbacMatrix.register | ST-STF01-009-BE-09 | AC-SEC-STF01-39-01 | Reuse RbacMatrix, RouteGuard (LLD-EPIC-PLT-01) |
| A01 | A user id of another tenant gives the standard not-found and changes nothing | US-STF01-008 | UserAdminService.changeRole | ST-STF01-008-BE-03 | AC-SEC-STF01-39-02 | Reuse BaseModel.forTenant (LLD-EPIC-PLT-01) |
| A01 | A role change applies at the next request and the entry shows who changed what | US-STF01-008 | UserAdminService.changeRole | ST-STF01-008-BE-03 | AC-SEC-STF01-39-03 | Reuse PermissionChangeRecorder, PermissionResolver (LLD-EPIC-PLT-01) |
| A01 | A staff token never opens a customer route and the other way round | US-STF01-001 | StaffSessionIssuer.issue | ST-STF01-001-BE-08 | AC-SEC-STF01-41-03 | Reuse SessionService, AccessTokenService (LLD-EPIC-PLT-01) |
| A01 | A route not on the written public list needs a valid token; a refusal writes a security-log entry | US-STF01-009 | PublicRoutes.list | ST-STF01-009-BE-08 | AC-SEC-STF01-X-01 | Reuse RouteGuard, PublicRouteList (LLD-EPIC-PLT-01) |
| A02 | Only salted hashes of passwords are stored; none appears in a response or log | US-STF01-004 | StaffPasswordWriter.store | ST-STF01-004-BE-05 | AC-SEC-STF01-25-04 | Reuse PasswordHasher (LLD-EPIC-PLT-01) |
| A02 | User names and e-mails go only to the tenant's own administrators and are masked in logs | US-STF01-007 | UserListTransformer.toPage | ST-STF01-007-BE-03 | AC-SEC-STF01-39-09 | Reuse ResponseMapper, LogMasker (LLD-EPIC-PLT-01) |
| A02 | The sign-in answer is not stored by browsers and the session value is not readable by scripts | US-STF01-001 | StaffSignInController.signIn | ST-STF01-001-BE-01 | AC-SEC-STF01-41-05 | Reuse NoStoreInterceptor, SessionCookieWriter (LLD-EPIC-PLT-01) |
| A03 | Text with markup in the user name is shown as text and does not run | US-STF01-012 | TenantSignInPage.render | ST-STF01-012-FE-01 | AC-SEC-STF01-25-06 | Reuse OutputEncoder (LLD-EPIC-PLT-01) |
| A03 | Names and e-mails with markup are plain text in the table and in the invitation | US-STF01-014 | UserTable.render | ST-STF01-014-FE-02 | AC-SEC-STF01-39-04 | Reuse OutputEncoder (LLD-EPIC-PLT-01) |
| A04 | A double click on Invite makes one invitation | US-STF01-005 | UserInvitationController.invite | ST-STF01-005-BE-01 | AC-SEC-STF01-39-05 | Reuse IdempotencyInterceptor (LLD-EPIC-PLT-01) |
| A04 | Two administrators removing each other at once leave at least one | US-STF01-008 | AdministratorFloorPolicy.assertNotLast | ST-STF01-008-BE-04 | AC-SEC-STF01-39-06 | Reuse TransactionHelper (LLD-EPIC-PLT-01) |
| A04 | An error inside the permission or token check refuses; it never allows | US-STF01-009 | RoleCatalogue.permissionsOf | ST-STF01-009-BE-01 | AC-SEC-STF01-X-02 | Reuse FailClosedRunner (LLD-EPIC-PLT-01) |
| A05 | Settings, headers and error detail | none | N/A | none | none | Not applicable here: headers, cookie flags and error bodies are the platform defaults (SecurityHeadersInterceptor, SecurityConfig, StandardErrorFilter); this epic adds only the numbers of StaffAuthConfig, which carry no secret |
| A06 | Libraries and their versions | none | N/A | none | none | Not applicable here: no new library; the dependency review of LLD-EPIC-PLT-01 covers the build (the authenticator-code library is chosen there, point P-8 of that LLD) |
| A07 | Reset and sign-in requests are limited and never say whether an account exists | US-STF01-004 | StaffPasswordController.forgot | ST-STF01-004-BE-01 | AC-SEC-STF01-25-01 | Reuse RateLimitGuard, NeutralAnswerPolicy (LLD-EPIC-PLT-01) |
| A07 | A new password must follow the policy and not be on the common-password list | US-STF01-004 | StaffPasswordWriter.store | ST-STF01-004-BE-05 | AC-SEC-STF01-25-02 | Reuse PasswordPolicy (LLD-EPIC-PLT-01) |
| A07 | A reset link works once and ends after 24 hours | US-STF01-004 | PasswordResetService.reset | ST-STF01-004-BE-04 | AC-SEC-STF01-25-05 | Reuse ResetLinkService (LLD-EPIC-PLT-01) |
| A07 | An invitation link is unguessable, works once and ends at its time | US-STF01-005 | InvitationService.invite | ST-STF01-005-BE-03 | AC-SEC-STF01-39-07 | Reuse TokenFactory (LLD-EPIC-PLT-01) |
| A07 | Deactivation or role removal ends the person's sessions and lists them out | US-STF01-008 | UserAdminService.deactivate | ST-STF01-008-BE-03 | AC-SEC-STF01-39-08 | Reuse SessionEnd (LLD-EPIC-PLT-01) |
| A07 | Sign-in and reset limited by account and by address; one answer for a known and an unknown account | US-STF01-001 | StaffSignInController.signIn | ST-STF01-001-BE-01 | AC-SEC-STF01-41-01 | Reuse RateLimitGuard, NeutralAnswerPolicy (LLD-EPIC-PLT-01) |
| A07 | Platform administrators need a second proof before any session value is issued | US-STF01-002 | SecondStepService.verify | ST-STF01-002-BE-03 | AC-SEC-STF01-41-02 | Reuse SecondStepCheck (LLD-EPIC-PLT-01) |
| A07 | Sign-out and idle end the session on the server | US-STF01-003 | StaffSessionService.signOut | ST-STF01-003-BE-04 | AC-SEC-STF01-41-06 | Reuse SessionEnd (LLD-EPIC-PLT-01) |
| A08 | Integrity of files, updates and data in transit | none | N/A | none | none | Not applicable here: the epic stores no file and runs no update; tokens and cookies are signed by the platform classes |
| A09 | Every sign-in outcome is audited with who, when and result, never the password | US-STF01-001 | StaffSignInService.recordOutcome | ST-STF01-001-BE-04 | AC-SEC-STF01-25-07 | Reuse AuditWriter (LLD-EPIC-PLT-01) |
| A09 | Invite, resend, role change, removal and reactivation are audited | US-STF01-008 | UserAdminService.changeRole | ST-STF01-008-BE-03 | AC-SEC-STF01-39-10 | Reuse AuditWriter (LLD-EPIC-PLT-01) |
| A09 | A second-step failure is audited and the code is never written | US-STF01-002 | SecondStepService.verify | ST-STF01-002-BE-03 | AC-SEC-STF01-41-04 | Reuse AuditWriter (LLD-EPIC-PLT-01) |
| A10 | Calls to other addresses on a user's behalf | none | N/A | none | none | Not applicable here: the only outside call is the e-mail send to the fixed target name `email` (OutsideAddresses); no address is taken from a user |

Every criterion has one primary row above; a criterion used by several stories (for example 39-01, 39-02, 25-04) is also listed on the rows of those stories' slices. A05, A06, A08 and A10 carry no criterion in the stories of this epic and are N/A with a reason; if the owner wants a control there, it is added to the stories first.

## 8. Integration and Dependencies

### 8.1 What this epic needs from others

| Need | Status | Where used | How reached | Stand-in until it exists |
|---|---|---|---|---|
| Sign-in tables and classes (lock-out, session, password policy, reset link, second step) | Confirmed: EPIC-PLT-01 (LLD accepted before this one) | Slices 1 to 8 | Direct calls of the register classes | InMemory stand-ins listed in LLD-EPIC-PLT-01 |
| Tenant state (Active, Suspended, Offboarded) | Confirmed: LLD-EPIC-TNT-01 (written; `TenantStateReader`, ST-TNT01-004-BE-05) | Slice 1: TenantStateReader.stateOf | Import from libs/tenants | Test sets the state directly |
| Tenant on a public route (before sign-in) | Confirmed: EPIC-PLT-02, `TenantResolverPort.resolveFromHost` (LLD written) | Slice 1: SignInScopeResolver | Port of that LLD | InMemoryTenantResolver of that LLD |
| E-mail service | TBD-Future, TBD-STF01-01 | Slices 4, 5, 10 | OutsideCallClient target `email` | Log-only sender in development |
| Password change after expiry | TBD-Future, TBD-STF01-02 | Slice 13 | Operation not yet in the contract | Reset flow (see slice 13) |
| Reset pages and invitation page | TBD-Future, TBD-STF01-03 and TBD-STF01-04 | Slices 11, 12 | Pages not drawn | None; the API is complete without them |
| Authenticator app enrolment | TBD-Future, TBD-STF01-05 | Slice 2 | `SecondStepEnrolmentPort` | InMemorySecondStepEnrolment seeds a secret |
| Deactivated-user view and change-role panel | TBD-Future, TBD-STF01-06 | Slices 14, 15 | Not drawn | List shows status as text |

### 8.2 What other epics need from this one

EPIC-TNT-01 calls `InvitationService.inviteFirstAdministrator` (inside its transaction) and `StaffMailSender.sendInvitation` (after the commit) for the first administrator of a tenant. Every other administration epic depends on `RoleCatalogue` (permissions per route) and on the five role rows. The tenant console shell reads `API-STA-08` (who am I) for the menu. The dealer epic reuses the two dealer role rows when it adds dealer sign-in.

### 8.3 Classes cited from other epics

| Class | Owner epic and LLD | Status | Used in slice | Stand-in |
|---|---|---|---|---|
| TenantStateReader | LLD-EPIC-TNT-01, ST-TNT01-004-BE-05 | Written | 1 | Test sets the state |
| TenantResolverPort (resolveFromHost) | EPIC-PLT-02, LLD-EPIC-PLT-02 | LLD written | 1, 4, 6 | InMemoryTenantResolver |
| TenantProvider (front end: setLook, look) | LLD-EPIC-CUS-01, ST-CUS01-007-FE-14 (the look it carries is read from `TenantSettingsReader.branding` of LLD-EPIC-TEN-01, ST-TEN01-001-BE-07) | Written | 12 | Default look |
| ConfirmDialog (front end) | LLD-EPIC-CUS-02, ST-CUS02-007-FE-04 (`components/shared`) | Written | 15 | Local confirm modal |
| ConsoleShell, platform shell (front end) | No epic LLD owns them (point P-2 of this LLD) | TBD-Future (no owner LLD) | 10 to 15 | Local frame |

### 8.4 Risks

| Risk | Effect | Answer |
|---|---|---|
| Platform administrator table separate from staff_user | Two lookups at sign-in | Intended: keeps T1 clean; SignInScopeResolver picks the table from the console, so only one lookup runs |
| Sign-in cannot tell which tenant the person means | A wrong tenant means a miss | Tenant comes from the address of the console (proxy, F19) and `TenantResolverPort.resolveFromHost`; point P-3 |
| Lock on the administrator rows in one tenant | Two removals are serial | Intended; rare action |
| Contract file says minLength 12 on sign-in, HF says 8 characters | Old passwords refused or policy shown to a stranger | Sign-in checks only 1 to 128; the policy lives in PasswordPolicy (see P-6) |

## 9. Build order

By dependency, not by story number (sprint allocation comes at sprint planning).

| Step | What | Slices | Needs |
|---|---|---|---|
| 1 | Role table, models, repositories, migrations, role seed | 9 (data part), 1 (tables) | PLT-01 base classes |
| 2 | Password writer, invitation, accept, mail effect | 5, 6, 10 | step 1; PLT-01 identity and outbox |
| 3 | Sign-in, proof, session issuer, second step, session upkeep | 1, 2, 3 | step 1; PLT-01 session classes |
| 4 | Password reset | 4 | steps 2 and 3 |
| 5 | Role catalogue, reader, public routes, role matrix and tenancy probe | 9 | steps 1 and 3 |
| 6 | User list and user changes | 7, 8 | steps 1, 2, 5 |
| 7 | Sign-in pages | 11, 12, 13 (phase 2) | steps 3, 4 |
| 8 | Users and roles screens | 14, 15 (phase 2) | steps 6, 7 |

## 10. Test plan summary

Counted from the stories: 15 stories, 95 acceptance criteria (25 are security criteria). The security tests (S) come one per criterion from section 7a.

| Type | Tool | Count | Where the result goes |
|---|---|---|---|
| Unit (J) | Vitest, `*.spec.ts` beside the class | 71 files (one per class with logic) | test results folder of the module |
| API (P) | Vitest with supertest, `backend/tests/api` | 15 operations (success, each error code of the contract, refusal for each other role) | same |
| Contract (C) | contract test against `docs/openapi` | 15 (one per operation) | same |
| Security (S) | the tests of section 7a, `tests/rbac`, `tests/tenancy` | 25 (one per criterion) | same |
| End-to-end (E) | Playwright, `tests/e2e` | 4 journeys in phase 2 (platform sign-in, tenant sign-in with lock, invite then accept then sign in, change role then refused) | same |
| UX | `tests/ux` | 15 (one `UX-*` case per screen and state of the front-end slices) | same |
| Workflow (WF-) and integration (IT-) journeys | the owning epics | WF sign-in and IT e-mail hand-off; TNT-01 create-tenant journey takes part (first administrator invitation) | - |

The dedicated OWASP (O), negative-case (N) and performance (F) suites are listed by name once their skills exist: {blue}O: the 25 criteria; N: one per refusal row of the steps tables; F: sign-in at the rate limit{/blue}.

## 11. Open points

{blue}Each point has a suggested answer; none is confirmed.{/blue}

| # | Point | Suggested answer |
|---|---|---|
| P-1 | One reserved ID covers a small folder unit (a repository folder, a DTO pair) | Accept for all epic LLDs; the sub-task step may split without changing the ID |
| P-2 | Platform console shell: `(platform)` route group of rule F16 is 'later'; PLT-41 needs it (phase 2) | Add `(platform)` with its own frame now; same app, same tokens |
| P-3 | How the sign-in knows the console and the tenant | Platform console address means platform table; otherwise the tenant of the address through `TenantResolverPort.resolveFromHost` (LLD-EPIC-PLT-02) |
| P-4 | Staff sign-in classes sit in `libs/staff`, not `libs/identity` as the story hints say | Accept (layer rule B3, structure puts staff users in `staff`) |
| P-5 | `RoleCatalogue` and its reader in `libs/security` while the role table is in `libs/staff` | Accept: `security` is above `staff` |
| P-6 | Password length: contract says 12, HF says 8; sign-in checks 1 to 128 | Policy value from `PasswordPolicy` (12 suggested); the HF hint text follows the policy; owner to confirm |
| P-7 | `passwordExpired` as a flag of the 200 answer (the epic said an error) | Flag, as in the contract |
| P-8 | Last-administrator rule applies to role change as well as to deactivate | Both (as the HF and the story say); contract wording to be aligned |
| P-9 | Does a Tenant Administrator need the second step (stories: 'if the owner confirms') | Roles that need it come from `StaffAuthConfig.secondStepRoles`; Platform Administrator only for now |
| P-10 | Platform class requests: R-1 `SecondStepCheck.verify` must refuse a code of a window already used; R-2 `SessionCookieWriter.writeNamed(name, value, seconds)` for the first-step proof cookie; R-3 `SecondStepSecretRepository.save` for enrolment (TBD-STF01-05); R-4 `TransactionHelper.run` joins an open transaction when called inside one (tenant creation needs it) | Owner of LLD-EPIC-PLT-01 decides once whether the register grows |
| P-11 | Invitation (7 days) and reset (24 hours) validity and password age are in `StaffAuthConfig`, not `SecurityConfig` | Keep staff numbers in `config/staff-auth.ts`; move to SecurityConfig if other epics need them |

## 12. Version history

| Version | Date | Change |
|---|---|---|
| 0.1 | 29 Dec 2026 | First draft (pass 1) of the epic LLD step |
| 0.1 rev. S20.1 | 29 Dec 2026 | Section 3a "Libraries from the HLD" and database items added |
| 0.1 rev. DB-1 | 29 Dec 2026 | Section 5a: schema corrections after the HLD data dictionary check |
