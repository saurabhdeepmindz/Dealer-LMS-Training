# -*- coding: utf-8 -*-
"""Data of the EPIC-STF-01 LLD (staff sign-in, roles and permissions). Read by lld_stf_tnt_common.build via build_lld_stf01.py."""
EPIC = "STF01"; EPIC_ID = "EPIC-STF-01"
TITLE = "Staff sign-in, roles and permissions"
STORIES_PATH = "docs/modules/STF/stories/EPIC-STF-01-staff-signin-roles/stories.json"
OUT_PATH = "docs/modules/STF/lld/EPIC-STF-01/LLD-EPIC-STF-01-staff-signin-roles-v0.1.md"
PLT = "(LLD-EPIC-PLT-01)"

PURPOSE = ("This is the Low-Level Design of **EPIC-STF-01**. It designs how **staff** (the platform administrator, tenant administrators, content owners and, later, dealer roles) "
           "sign in to the staff API (`admin-api`), keep and end a session, reset a password, accept an invitation, and how a tenant administrator lists, invites, re-roles and removes users. "
           "It also holds the **role table** and the staff side of the platform guard. The security controls themselves (guards, session, lock-out, password policy, audit, validation) are **reused** from LLD-EPIC-PLT-01.")
CONTRACTS_LINE = "15 owned: API-STA-01 to API-STA-08 (staff sign-in and session) and API-ACC-01 to API-ACC-07 (users and roles); none used from other epics"
SCREENS_LINE = "PLT-41 (platform sign-in), TEN-25 (tenant staff sign-in, expired password), TEN-39 (users and roles); 11 screen states; screens are phase 2"
APPROACH_EXTRA = [
    "**Staff code lives in `libs/staff`** (users, roles, invitations, the sign-in use cases); the sign-in tables of the platform (lock-out, history, reset link, second-step secret, session) stay in `libs/identity` and are only called. `libs/staff` imports `identity` and `tenants`, never the other way (B3).",
    "**Two kinds of staff account.** Tenant staff are tenant data (`tenant_id`, T1). The platform administrator belongs to the platform, has no tenant, and is kept in its own table so that the tenant filter never needs a null case.",
    "**Role table is data.** The five roles and their permissions are rows read once and cached; the platform guards ask `RoleCatalogue` through the existing port, so a role change needs no code change.",
]
REG_SRC = [
    ("backend/libs/staff", "`src/index.ts` and `src/module.ts` only (empty)", "Keep, extend", "Home of staff users, roles, invitations and the sign-in use cases"),
    ("backend/libs/security", "`src/index.ts` and `src/module.ts` only (empty); PLT-01 fills guards and ports", "Extend", "Adds `RoleCatalogue` and `StaffRolePermissionReader` (implements the PLT-01 port)"),
    ("backend/libs/identity, libs/core, libs/audit, libs/database, libs/infrastructure, libs/messaging", "Empty modules; filled by LLD-EPIC-PLT-01", "Reuse", "Called only; nothing is added except the requests of section 11"),
    ("backend/libs/tenants", "Empty module; filled by LLD-EPIC-TNT-01", "Reuse", "`TenantStateReader` is read at sign-in (suspended tenant)"),
    ("backend/apps/admin-api", "`main.ts`, `module.ts`, folders `controllers dtos guards interceptors services transformer` with `.gitkeep`", "Keep, extend", "Eight controllers in `controllers/staff/`, DTOs in `dtos/staff/`, transformers; registers the global PLT-01 pieces"),
    ("backend/config/", "Only `.gitkeep`; PLT-01 adds `security.ts`, `public-routes.ts`, `outside-addresses.ts`", "Extend", "New `staff-auth.ts` (invitation days, proof seconds, password age, second-step roles); lines added to `public-routes.ts` and `outside-addresses.ts`"),
    ("backend/migrations/, seeds/, resources/", "Only `.gitkeep`", "Extend", "Five migrations, one seed (the five roles), two message templates"),
    ("backend/tests/rbac, tenancy, api", "Only `.gitkeep`", "Extend", "Staff entries in the role matrix and the tenancy probe; API tests of the 15 operations"),
    ("frontend/src/features/auth, features/staff", "Empty feature folders (`.gitkeep`)", "Keep, extend", "Staff sign-in pages in `auth` (the structure puts staff sign-in there); users and roles in `staff`"),
    ("frontend/src/app/(console)", "Not in the scaffold yet", "New", "`(console)/signin/page.tsx` and `(console)/access/users/page.tsx` (structure 2.2); `(platform)/signin/page.tsx` is new (point P-2)"),
    ("frontend/src/constants, lib, components/shared", "Empty folders; `proxy.ts` stub (PLT-01 extends it)", "Extend", "`ROUTES` entries; `lib/api-client.ts` is used, not changed; `OutputEncoder` and `ConfirmDialog` are reused"),
]
PLATFORM_DOMAIN = ("Everything here is **domain** (staff and the access rules of a tenant) except `RoleCatalogue` and its reader, which sit in the application core because the guards need them. "
                   "No rule of the customer, content or dealer modules is written. The platform classes it calls are in section 3.4.")
HINTS = [
    ("StaffAuthService (libs/identity)", "StaffSignInService, StaffCredentialChecker, StaffSessionIssuer, FirstStepProofService, StaffSessionService (libs/staff)", "Layer rule B3 and the structure: staff users belong to `staff`; `identity` keeps the platform sign-in tables and does not know staff. The one class is split to stay under 250 lines"),
    ("SecondStepService, PasswordResetService, InvitationService (libs/identity)", "Same names in libs/staff", "Same reason; they call the PLT-01 classes in `identity`"),
    ("UserAdminService (libs/identity)", "UserAdminService (change, remove, reactivate) and UserListService (list, roles), libs/staff", "Read and write kept apart; both well under 250 lines"),
    ("RoleCatalogue (libs/security)", "RoleCatalogue and StaffRolePermissionReader (libs/security); table and repository in libs/staff", "The guards in `security` need the role data; `security` may import `staff`, not the other way"),
    ("E-mail connector (US-STF01-010)", "StaffMailSender, StaffMailEffectHandler (libs/staff), OutsideCallClient (PLT-01)", "No new client: the outbox effect and the outside-call client are the platform way"),
    ("StaffSignInPage (frontend features/auth-staff)", "StaffSignInForm, PlatformSignInPage, TenantSignInPage (features/auth)", "The structure puts staff sign-in in `features/auth`; the two HF pages differ (code field), so two thin pages share one form"),
    ("UsersRolesPage, InviteUserPanel, RowMenu (features/users-roles)", "Same classes in features/staff", "Structure 2.2: users and roles are `features/staff` (F17: named by FRD module)"),
]
ARCH = r"""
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
"""
ARCH_NOTE = ("An arrow means \"may import\". `libs/staff` does not import `libs/security`: the guards ask for roles through the PLT-01 port `RolePermissionReaderPort`, "
             "implemented by `StaffRolePermissionReader` in `libs/security`. The first administrator of a new tenant is invited by the use case `CreateTenantService` of EPIC-TNT-01 (in `apps/admin-api/services`), which calls `InvitationService.inviteFirstAdministrator`.")
STATE_TITLE = "Staff user life (the one lifecycle of this epic)"
STATE = r"""
stateDiagram-v2
  [*] --> Invited: InvitationService.invite
  Invited --> Invited: InvitationService.resend (new link, old link ends)
  Invited --> Active: InvitationAcceptService.accept (password chosen)
  Active --> Deactivated: UserAdminService.deactivate (sessions ended)
  Deactivated --> Active: UserAdminService.reactivate
  Invited --> Deactivated: UserAdminService.deactivate
"""
FE_FOLDERS = ("`frontend/src/features/auth/` (staff sign-in: `components/StaffSignInForm`, `PlatformSignInPage`, `TenantSignInPage`, `SignInAlert`, `ExpiredPasswordPage`; `hooks/useStaffSignIn.ts`, `usePasswordChange.ts`; `services/staff-auth.service.ts`; `schemas/signInSchema.ts`, `passwordSchema.ts`; `types/`; `index.ts`), "
              "`frontend/src/features/staff/` (`components/UsersRolesPage`, `UserTable`, `RoleHelpCard`, `InviteUserPanel`, `RowMenu`, `ChangeRoleDialog`, `RemoveUserDialog`; `hooks/useUsers.ts`, `useInviteUser.ts`, `useChangeRole.ts`, `useRemoveUser.ts`; `services/users.service.ts`; `schemas/inviteUserSchema.ts`), "
              "and routes `src/app/(console)/signin/page.tsx`, `src/app/(console)/access/users/page.tsx`, `src/app/(platform)/signin/page.tsx` (thin, F1). Each component has its own folder with `Name.tsx` and `index.ts` (F2). Addresses are written once in `src/constants/addressMap.ts` (F18). Server data uses TanStack Query through hooks; no component imports the HTTP client (F8).")
DATA_NOTE = "Every tenant-owned table has `tenant_id` (T1) and a row-level policy added by `TenantPolicyBuilder.apply`; tables of the platform have none."
TABLES = [
    ("staff_user", "libs/staff (tenant-owned)", "id, tenant_id, name, email (lower case, unique in the tenant), role_code, status (Invited, Active, Deactivated), password_hash, password_changed_at, version, created_by", "T1; the hash comes from PasswordHasher; one e-mail once per tenant", "25-04, 39-02, 39-04, 39-09"),
    ("platform_staff", "libs/staff (platform-owned)", "id, name, email, password_hash, password_changed_at, status", "No tenant_id (T1); only platform administrators", "41-02"),
    ("staff_role", "libs/staff (platform-owned)", "code, scope (platform, tenant, dealer), level, permissions, menu_items, assignable_by_level, description", "Five seeded rows; read once and cached; changed only by a migration or a platform action", "X-01, X-02"),
    ("staff_invitation", "libs/staff (tenant-owned)", "id, tenant_id, user_id, value_hash, expires_at, used_at, invalidated_at, sent_by", "Hash only (TokenFactory.hashForStore); one open invitation per user", "39-07"),
    ("staff_mail_record", "libs/staff (tenant-owned)", "id, tenant_id, user_id, type, sent_at, result", "No link and no body kept", "none"),
    ("Tables of other epics (read or call only)", "libs/identity (PLT-01)", "sign_in_attempt_state, password_history, reset_link, second_step_secret, session; libs/tenants: tenant (state); libs/audit: audit_entry", "Written only through the PLT-01 classes", "-"),
]
RW = [
    ("001", "staff_user or platform_staff, staff_role, tenant (state), sign_in_attempt_state, second_step_secret", "sign_in_attempt_state, session, audit_entry"),
    ("002", "platform_staff or staff_user, second_step_secret, cache (first-step proof)", "cache (proof used), session, audit_entry"),
    ("003", "session, staff_user, staff_role", "session"),
    ("004", "staff_user or platform_staff, reset_link, password_history", "reset_link, staff_user or platform_staff, password_history, session (ended), audit_entry, outbox_entry"),
    ("005", "staff_user, staff_invitation, staff_role", "staff_user, staff_invitation, audit_entry, outbox_entry"),
    ("006", "staff_invitation, staff_user", "staff_user, staff_invitation, password_history, audit_entry"),
    ("007", "staff_user, staff_role", "none"),
    ("008", "staff_user, staff_role", "staff_user, session (ended), audit_entry"),
    ("009", "staff_role", "security-log entry (through SecurityEventEmitter)"),
    ("010", "none", "staff_mail_record"),
    ("011 to 015", "none (screens read and write only through the operations above)", "none"),
]

R = lambda path, cls, meths, crit="", kind="BE", use="", ext=False: (path, cls, meths, crit, kind, use, ext)
S = {}
def sl(no, title, rows, steps=None, note="", uses=None, hf=None, seq=None, contract_of=None):
    S[no] = dict(title=title, rows=rows, steps=steps or [], note=note, uses=uses or [], hf=hf, seq=seq, contract_of=contract_of or {})

SIGNIN_SEQ = r"""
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
"""

sl(1, "Sign in with user name and password", [
    R("apps/admin-api/src/controllers/staff/staff-sign-in.controller.ts", "StaffSignInController", "signIn", "41-01=signIn,41-05=signIn"),
    R("apps/admin-api/src/dtos/staff/sign-in.dto.ts", "SignInRequestDto", "(request and result classes SignInRequestDto, SignInResultDto)", "41-01"),
    R("apps/admin-api/src/transformer/staff-sign-in-result.transformer.ts", "SignInResultTransformer", "toResult", "41-05"),
    R("libs/staff/src/services/staff-sign-in.service.ts", "StaffSignInService", "signIn, recordOutcome", "25-07=recordOutcome,41-01,41-04", use="Called by the sign-in controller only; the second-step and expired-password flows reuse its outcome type."),
    R("libs/staff/src/services/sign-in-scope-resolver.service.ts", "SignInScopeResolver", "resolve", "41-03", use="Used by sign-in, forgot-password and accept: decides platform console or tenant console and the tenant."),
    R("libs/staff/src/services/staff-credential-checker.service.ts", "StaffCredentialChecker", "check", "25-04,41-01"),
    R("libs/staff/src/services/first-step-proof.service.ts", "FirstStepProofService", "issue, consume", "41-02"),
    R("libs/staff/src/services/staff-session-issuer.service.ts", "StaffSessionIssuer", "issue", "41-03=issue,41-05", use="Every staff session is started through it (sign-in, second step, invitation accept)."),
    R("libs/staff/src/policies/password-age.policy.ts", "PasswordAgePolicy", "isExpired", "25-04"),
    R("config/staff-auth.ts", "StaffAuthConfig", "values", "", use="Suggested numbers: invitation days, proof seconds, password age, roles that need the second step."),
    R("libs/staff/src/repositories/staff-user/contract.ts", "StaffUserRepository", "findByEmail, findById, insert, setPassword, setRole, setStatus, listPage, lockAdministrators", "39-02", use="One repository folder (contract, database, index); other epics read a staff user only through it."),
    R("libs/staff/src/repositories/platform-staff/contract.ts", "PlatformStaffRepository", "findByEmail, findById, setPassword", "41-02"),
    R("libs/staff/src/models/staff-user.model.ts", "StaffUser", "(model, extends BaseModel)", "39-02"),
    R("libs/staff/src/models/platform-staff.model.ts", "PlatformStaff", "(model, no tenant)", "41-02"),
    R("migrations/YYYYMMDDHHmm_create_staff_user.ts", "CreateStaffUserMigration", "up, down", "39-02"),
    R("migrations/YYYYMMDDHHmm_create_platform_staff.ts", "CreatePlatformStaffMigration", "up, down", ""),
    R("libs/staff/src/errors/credentials-invalid.exception.ts", "CredentialsInvalidException", "(401 CREDENTIALS_INVALID)", "41-01"),
    R("libs/staff/src/errors/tenant-suspended.exception.ts", "TenantSuspendedException", "(403 TENANT_SUSPENDED)", ""),
], [
    ("StaffSignInController.signIn", "1 Route is public (listed in config/public-routes.ts, slice 9). 2 **Rate limit and idempotency come from the global guard and interceptor**; the controller only sets the rule name. 3 **Mark the answer no-store**. 4 One call to StaffSignInService.signIn; the transformer shapes the result.", "RateLimitGuard.canActivate, IdempotencyInterceptor.intercept, NoStoreInterceptor.intercept, StaffSignInService.signIn"),
    ("StaffSignInService.signIn", "1 SignInScopeResolver.resolve (platform or tenant, and the tenant). 2 **LockoutPolicy.isLocked first: a locked account answers 423 whatever the password.** 3 StaffCredentialChecker.check. 4 On a miss or a deactivated user: **NeutralAnswerPolicy.respond (same answer, same delay)**, LockoutPolicy.recordFailure, recordOutcome. 5 After a right password: **refuse a suspended or offboarded tenant (403)**. 6 PasswordAgePolicy.isExpired: set passwordExpired and issue no session. 7 SecondStepCheck.isRequired(role): FirstStepProofService.issue, else StaffSessionIssuer.issue. 8 LockoutPolicy.unlock (clears the count) and recordOutcome.", "SignInScopeResolver.resolve, LockoutPolicy.isLocked, LockoutPolicy.recordFailure, LockoutPolicy.unlock, NeutralAnswerPolicy.respond, TenantStateReader.stateOf, SecondStepCheck.isRequired, StaffSessionIssuer.issue"),
    ("StaffCredentialChecker.check", "1 Lower-case the e-mail and read the user from StaffUserRepository or PlatformStaffRepository. 2 **When there is none, PasswordHasher.verifyDummy so the time is equal.** 3 PasswordHasher.verify; PasswordHasher.needsRehash then rehash on success. 4 The password never reaches a log (MaskedLogger) or an audit entry.", "PasswordHasher.verify, PasswordHasher.verifyDummy, PasswordHasher.needsRehash"),
    ("StaffSessionIssuer.issue", "1 **SessionService.issue with the staff audience, the role and the tenant read from the stored user (never from the request)**. 2 SessionCookieWriter.write (secure, http-only, same-site from SecurityConfig).", "SessionService.issue, SessionCookieWriter.write, AccessTokenService.issue"),
    ("StaffSignInService.recordOutcome", "Write one audit entry per outcome (success, failed, locked, expired, suspended) with who, when and result, **never the password**; failures also go to SecurityEventEmitter.emit.", "AuditWriter.record, SecurityEventEmitter.emit"),
], uses=["RateLimitGuard", "IdempotencyInterceptor", "StrictValidationPipe", "NoStoreInterceptor", "NeutralAnswerPolicy", "LockoutPolicy", "PasswordHasher", "SecondStepCheck", "SessionService", "SessionCookieWriter", "AccessTokenService", "AuditWriter", "SecurityEventEmitter", "BaseModel", "TenantPolicyBuilder", "TenantContext"],
   seq=SIGNIN_SEQ, contract_of={"StaffSignInController": "API-STA-01", "SignInRequestDto": "API-STA-01", "SignInResultTransformer": "API-STA-01"})

sl(2, "Second sign-in step for administrators", [
    R("apps/admin-api/src/controllers/staff/staff-second-step.controller.ts", "StaffSecondStepController", "verify", "41-02=verify"),
    R("apps/admin-api/src/dtos/staff/second-step.dto.ts", "SecondStepRequestDto", "(request class; result is SignInResultDto)", "41-02"),
    R("libs/staff/src/services/second-step.service.ts", "SecondStepService", "verify", "41-02,41-04=verify", use="Called by the second-step controller only."),
    R("libs/staff/src/ports/second-step-enrolment.port.ts", "SecondStepEnrolmentPort", "enrol", "", use="TBD-STF01-05 (enrolment of the authenticator app): port with a stand-in; no screen or operation yet."),
    R("libs/staff/src/ports/second-step-enrolment.fakes.ts", "InMemorySecondStepEnrolment", "enrol, seed", "", use="Stand-in for tests: seeds a known secret."),
], [
    ("SecondStepService.verify", "1 FirstStepProofService.consume (single use, **refuse when absent, used or older than the proof seconds**). 2 SecondStepCheck.verify(account, code) for the time window and **the used-code check**. 3 On a miss: LockoutPolicy.recordFailure, audit entry **without the code**. 4 On success StaffSessionIssuer.issue and an audit entry.", "FirstStepProofService.consume, SecondStepCheck.verify, LockoutPolicy.recordFailure, StaffSessionIssuer.issue, AuditWriter.record"),
    ("FirstStepProofService.issue", "1 TokenFactory.create; store only TokenFactory.hashForStore in the cache with the proof seconds. 2 Write the proof as a short-lived cookie (platform request R-2: named cookie).", "TokenFactory.create, TokenFactory.hashForStore, CachePort.setIfAbsent"),
], uses=["RateLimitGuard", "StrictValidationPipe", "SecondStepCheck", "SessionCookieWriter", "TokenFactory", "CachePort", "LockoutPolicy", "AuditWriter"], contract_of={"StaffSecondStepController": "API-STA-02", "SecondStepRequestDto": "API-STA-02"})

sl(3, "Session upkeep: renew, sign out, who am I", [
    R("apps/admin-api/src/controllers/staff/staff-session.controller.ts", "StaffSessionController", "refresh, signOut, me", "41-06=signOut"),
    R("apps/admin-api/src/dtos/staff/me.dto.ts", "MeResultDto", "(result class: user, role, menu items)", ""),
    R("apps/admin-api/src/transformer/me.transformer.ts", "MeTransformer", "toResult", ""),
    R("libs/staff/src/services/staff-session.service.ts", "StaffSessionService", "renew, signOut, whoAmI", "41-06", use="Called by the session controller only; other epics use SessionEnd directly."),
], [
    ("StaffSessionService.renew", "1 RefreshRotation.rotate (row lock, **a used value ends the whole family**). 2 SessionCookieWriter.write for the new pair. 3 A staff token that fails the audience is refused by SessionGuard before this point.", "RefreshRotation.rotate, SessionCookieWriter.write"),
    ("StaffSessionService.signOut", "1 **SessionEnd.end(target, 'sign-out')**: revoke on the server, remove from the active list, audit. 2 SessionCookieWriter.clear. 3 A repeat gives the same answer. **The idle limit is checked by SessionGuard on every request (SecurityConfig.session) and ends the session with the same function.**", "SessionEnd.end, SessionCookieWriter.clear, SessionGuard.canActivate"),
    ("StaffSessionService.whoAmI", "1 Read the user from the token subject (StaffUserRepository.findById or PlatformStaffRepository.findById). 2 RoleCatalogue.menuFor(role). 3 MeTransformer.toResult. The menu is a convenience; **every route is checked again on the server**.", "RoleCatalogue.menuFor"),
], uses=["RefreshRotation", "SessionEnd", "SessionCookieWriter", "SessionGuard", "NoStoreInterceptor"], contract_of={"StaffSessionController": "API-STA-03, API-STA-04, API-STA-08", "MeResultDto": "API-STA-08", "MeTransformer": "API-STA-08"})

sl(4, "Password reset", [
    R("apps/admin-api/src/controllers/staff/staff-password.controller.ts", "StaffPasswordController", "forgot, reset", "41-01=forgot,25-01=forgot"),
    R("apps/admin-api/src/dtos/staff/forgot-password.dto.ts", "ForgotPasswordRequestDto", "(request class)", "25-01"),
    R("apps/admin-api/src/dtos/staff/reset-password.dto.ts", "ResetPasswordRequestDto", "(request class)", "25-02"),
    R("libs/staff/src/services/password-reset.service.ts", "PasswordResetService", "requestReset, reset", "25-05=reset,25-01,41-01", use="Called by the password controller; the expired-password page uses StaffPasswordWriter instead."),
    R("libs/staff/src/services/staff-password-writer.service.ts", "StaffPasswordWriter", "store", "25-02=store,25-04=store", use="The one place a staff password is set: reset, invitation accept, expired-password change."),
], [
    ("PasswordResetService.requestReset", "1 **Limit by address and by account (global guard plus RateLimiter.hit on the account key).** 2 SignInScopeResolver.resolve; read the user. 3 When found: ResetLinkService.create (hash only, expiry from SecurityConfig) and hand the mail to StaffMailSender through OutboxWriter.add. 4 **Always answer 202 after the same pause (NeutralAnswerPolicy.respond).**", "RateLimiter.hit, ResetLinkService.create, NeutralAnswerPolicy.respond, OutboxWriter.add"),
    ("PasswordResetService.reset", "1 In one transaction (TransactionHelper.run): **ResetLinkService.redeem (single use, 24 hours)**, StaffPasswordWriter.store. 2 SessionEnd.end for the account's other sessions. 3 Audit entry. A used or old link gives one standard error.", "TransactionHelper.run, ResetLinkService.redeem, StaffPasswordWriter.store, SessionEnd.end, AuditWriter.record"),
    ("StaffPasswordWriter.store", "1 **PasswordPolicy.check (length, common-password list, history).** 2 **PasswordHasher.hash (salted)**; only the hash is stored. 3 Set password_changed_at; PasswordHistoryRepository.add through the policy. 4 Never log the password (LogMasker).", "PasswordPolicy.check, PasswordHasher.hash, StaffUserRepository.setPassword, PlatformStaffRepository.setPassword"),
], uses=["RateLimitGuard", "RateLimiter", "NeutralAnswerPolicy", "ResetLinkService", "PasswordPolicy", "PasswordHasher", "TransactionHelper", "OutboxWriter", "SessionEnd", "AuditWriter", "StrictValidationPipe"],
   contract_of={"StaffPasswordController": "API-STA-05, API-STA-06", "ForgotPasswordRequestDto": "API-STA-05", "ResetPasswordRequestDto": "API-STA-06"})

sl(5, "Invite a user and send the invitation again", [
    R("apps/admin-api/src/controllers/staff/user-invitation.controller.ts", "UserInvitationController", "invite, resend", "39-05=invite,39-04=invite"),
    R("apps/admin-api/src/dtos/staff/invite-user.dto.ts", "InviteUserRequestDto", "(request and result classes)", "39-04"),
    R("libs/staff/src/services/invitation.service.ts", "InvitationService", "invite, resend, inviteFirstAdministrator", "39-07=invite,39-10=invite,39-02=resend", use="inviteFirstAdministrator(tenantId, name, email) is called by the tenant creation use case of EPIC-TNT-01."),
    R("libs/staff/src/policies/role-level.policy.ts", "RoleLevelPolicy", "assertMayGrant", "39-02", use="Used by invite, change role and the guard: a user may act only at their own level or below."),
    R("libs/staff/src/repositories/invitation/contract.ts", "InvitationRepository", "save, findByHash, invalidateFor, markUsed", "39-07"),
    R("libs/staff/src/models/staff-invitation.model.ts", "StaffInvitation", "(model, extends BaseModel)", "39-07"),
    R("migrations/YYYYMMDDHHmm_create_staff_invitation.ts", "CreateStaffInvitationMigration", "up, down", "39-07"),
    R("libs/staff/src/errors/email-already-used.exception.ts", "EmailAlreadyUsedException", "(409 EMAIL_TAKEN)", ""),
    R("libs/staff/src/interfaces/invitation-ticket.interface.ts", "InvitationTicket", "(interface: user id, link value in memory only)", "", use="Returned by inviteFirstAdministrator; passed to StaffMailSender.sendInvitation after the commit."),
], [
    ("InvitationService.invite", "1 **RoleLevelPolicy.assertMayGrant(callerRole, roleAsked).** 2 Lower-case the e-mail; refuse a used e-mail. 3 In one transaction (TransactionHelper.run): StaffUserRepository.insert (Invited), **TokenFactory.create and store only the hash** with the expiry from StaffAuthConfig, AuditWriter.record, OutboxWriter.add (mail effect). 4 **IdempotencyInterceptor returns the first answer for a repeat**, so a double click makes one invitation.", "RoleLevelPolicy.assertMayGrant, TransactionHelper.run, TokenFactory.create, OutboxWriter.add, AuditWriter.record"),
    ("InvitationService.resend", "1 **Find the Invited user through the tenant-filtered repository; another tenant's id gives the standard not-found.** 2 InvitationRepository.invalidateFor(user). 3 Create and send as in invite. 4 Audit entry.", "StaffUserRepository.findById, InvitationRepository.invalidateFor"),
    ("InvitationService.inviteFirstAdministrator", "Same steps as invite for the role Tenant Administrator, without the level check and with the tenant given by the caller (platform use case). It runs inside the caller's open transaction (TransactionHelper.run joins it) so that the tenant and its first administrator are undone together. It returns an InvitationTicket (user id, link value held in memory only) and does **not** send: the tenant-creation use case of EPIC-TNT-01 calls StaffMailSender.sendInvitation(ticket) after the commit, so that it can show sent or failed.", "InvitationService.invite, TransactionHelper.run"),
], uses=["RouteGuard", "RequirePermission", "IdempotencyInterceptor", "StrictValidationPipe", "BaseModel", "TokenFactory", "TransactionHelper", "OutboxWriter", "AuditWriter", "TenantPolicyBuilder"],
   contract_of={"UserInvitationController": "API-ACC-02, API-ACC-03", "InviteUserRequestDto": "API-ACC-02"})

sl(6, "Accept the invitation and choose a password", [
    R("apps/admin-api/src/controllers/staff/invitation-accept.controller.ts", "InvitationAcceptController", "accept", "25-02=accept"),
    R("apps/admin-api/src/dtos/staff/accept-invitation.dto.ts", "AcceptInvitationRequestDto", "(request class)", "25-02"),
    R("libs/staff/src/services/invitation-accept.service.ts", "InvitationAcceptService", "accept", "39-07,25-02", use="Called by the accept controller only."),
    R("libs/staff/src/errors/invitation-invalid.exception.ts", "InvitationInvalidException", "(410 INVITATION_INVALID)", "39-07"),
], [
    ("InvitationAcceptService.accept", "1 Rate limit by address (global guard). 2 TokenFactory.hashForStore the presented value; InvitationRepository.findByHash. 3 **Refuse when used, old, invalidated or its user is deactivated: one error for all four.** 4 In one transaction: StaffPasswordWriter.store (policy, hash), set Active, InvitationRepository.markUsed. 5 Audit entry. The user then signs in; no session is issued here.", "TokenFactory.hashForStore, InvitationRepository.findByHash, TransactionHelper.run, StaffPasswordWriter.store, InvitationRepository.markUsed, AuditWriter.record"),
], uses=["RateLimitGuard", "StrictValidationPipe", "TokenFactory", "PasswordPolicy", "TransactionHelper", "AuditWriter"], contract_of={"InvitationAcceptController": "API-STA-07", "AcceptInvitationRequestDto": "API-STA-07"})

sl(7, "Read the user list and the roles", [
    R("apps/admin-api/src/controllers/staff/user-list.controller.ts", "UserListController", "list, roles", "39-01=list"),
    R("apps/admin-api/src/dtos/staff/list-users.dto.ts", "ListUsersQueryDto", "(query class with page, sort, filter; result class)", "39-01"),
    R("apps/admin-api/src/transformer/user-list.transformer.ts", "UserListTransformer", "toPage, toRoles", "39-09=toPage"),
    R("libs/staff/src/services/user-list.service.ts", "UserListService", "list, roles", "39-09", use="Read side of users and roles; the dashboard of EPIC-TEN-01 may call list for a count."),
], [
    ("UserListService.list", "1 Read the tenant from TenantContext.requireTenant (never from the request). 2 **SortFilterWhitelist.assertSort and assertFilter, RequestLimitsPolicy.assertWithin(pageSize)**; search text through SearchTerm.toLikePattern. 3 StaffUserRepository.listPage (cursor, total). 4 Mark the caller's row and expired invitations (InvitationRepository). 5 Return through UserListTransformer.", "TenantContext.requireTenant, SortFilterWhitelist.assertSort, RequestLimitsPolicy.assertWithin, SearchTerm.toLikePattern, StaffUserRepository.listPage"),
    ("UserListTransformer.toPage", "Shape only the fields of the contract (**no password hash, no secret**); e-mail and name go only to the tenant's own administrators (route permission) and are masked in logs (LogMasker).", "ResponseMapper.map, LogMasker.mask"),
    ("UserListService.roles", "RoleCatalogue.assignableBy(callerRole) marks the roles the caller may give; the answer holds code, plain description and the flag.", "RoleCatalogue.assignableBy"),
], uses=["RouteGuard", "RequirePermission", "SortFilterWhitelist", "RequestLimitsPolicy", "SearchTerm", "TenantContext", "ResponseMapper", "LogMasker"], contract_of={"UserListController": "API-ACC-01, API-ACC-07", "ListUsersQueryDto": "API-ACC-01", "UserListTransformer": "API-ACC-01, API-ACC-07"})

sl(8, "Change a role, remove and reactivate a user", [
    R("apps/admin-api/src/controllers/staff/user-change.controller.ts", "UserChangeController", "changeRole, deactivate, reactivate", "39-01=changeRole"),
    R("apps/admin-api/src/dtos/staff/change-role.dto.ts", "ChangeRoleRequestDto", "(request class; deactivate and reactivate take the path only)", ""),
    R("libs/staff/src/services/user-admin.service.ts", "UserAdminService", "changeRole, deactivate, reactivate", "39-02=changeRole,39-03=changeRole,39-08=deactivate,39-10=changeRole", use="The one place a staff role or status is changed."),
    R("libs/staff/src/policies/administrator-floor.policy.ts", "AdministratorFloorPolicy", "assertNotLast, assertNotSelf", "39-06=assertNotLast"),
    R("libs/staff/src/errors/last-administrator.exception.ts", "LastAdministratorException", "(409 LAST_ADMINISTRATOR)", "39-06"),
    R("libs/staff/src/errors/self-removal.exception.ts", "SelfRemovalException", "(409 SELF_REMOVAL)", ""),
], [
    ("UserAdminService.changeRole", "1 **Find the target through the tenant-filtered repository (another tenant's id: standard not-found).** 2 RoleLevelPolicy.assertMayGrant. 3 In one transaction (TransactionHelper.run): AdministratorFloorPolicy.assertNotLast and assertNotSelf (**locks the tenant's administrator rows**), StaffUserRepository.setRole, **PermissionChangeRecorder.record(old, new)**, AuditWriter.record. 4 The new rights apply at the next request because PermissionResolver reads the role every request. 5 A role removal ends the sessions (as in deactivate).", "StaffUserRepository.findById, RoleLevelPolicy.assertMayGrant, AdministratorFloorPolicy.assertNotLast, StaffUserRepository.setRole, PermissionChangeRecorder.record, AuditWriter.record"),
    ("UserAdminService.deactivate", "1 Same lookup and floor checks as changeRole. 2 In one transaction: StaffUserRepository.setStatus(Deactivated), AuditWriter.record. 3 **SessionEnd.end(user, 'deactivated') ends every session of the person and removes them from the active list.** 4 A repeat with the same Idempotency-Key returns the first answer.", "AdministratorFloorPolicy.assertNotLast, StaffUserRepository.setStatus, SessionEnd.end, AuditWriter.record"),
    ("UserAdminService.reactivate", "Find the Deactivated user of the tenant; set Active; audit entry. The person signs in again; no session is created.", "StaffUserRepository.setStatus, AuditWriter.record"),
    ("AdministratorFloorPolicy.assertNotLast", "Inside the transaction, **StaffUserRepository.lockAdministrators(tenant)** takes a row lock; count the active Tenant Administrators; **refuse when the target is the last one**, so two administrators removing each other at once leave one (the second waits on the lock).", "StaffUserRepository.lockAdministrators, TransactionHelper.run"),
], uses=["RouteGuard", "RequirePermission", "IdempotencyInterceptor", "StrictValidationPipe", "BaseModel", "TransactionHelper", "PermissionChangeRecorder", "PermissionResolver", "SessionEnd", "AuditWriter"],
   contract_of={"UserChangeController": "API-ACC-04, API-ACC-05, API-ACC-06", "ChangeRoleRequestDto": "API-ACC-04"})

sl(9, "Platform checks role, level and tenant on every request", [
    R("libs/security/src/services/role-catalogue.service.ts", "RoleCatalogue", "load, permissionsOf, menuFor, assignableBy, refresh", "X-02=permissionsOf", use="Role table reader: permissions, menu items and assignable roles of a role code."),
    R("libs/security/src/services/staff-role-permission-reader.service.ts", "StaffRolePermissionReader", "read", "25-03=read", use="Implements the PLT-01 port RolePermissionReaderPort; bound once in admin-api."),
    R("libs/staff/src/models/staff-role.model.ts", "StaffRole", "(model, platform-owned)", "X-01"),
    R("libs/staff/src/repositories/staff-role/contract.ts", "StaffRoleRepository", "all, byCode", "X-01"),
    R("libs/staff/src/enums/staff-role-code.enum.ts", "StaffRoleCode", "(enum of the five roles)", ""),
    R("migrations/YYYYMMDDHHmm_create_staff_role.ts", "CreateStaffRoleMigration", "up, down", ""),
    R("seeds/staff-roles.ts", "StaffRolesSeed", "run", ""),
    R("config/public-routes.ts", "PublicRoutes", "list", "X-01=list", ext=True),
    R("tests/rbac/staff-rbac.ts", "StaffRbacMatrix", "register", "39-01=register"),
    R("tests/tenancy/staff-tenancy-probe.ts", "StaffTenancyProbe", "register", "25-03"),
], [
    ("RoleCatalogue.load and refresh", "Read all rows of StaffRoleRepository once and cache them; refresh when a role row changes (the migration or platform action calls refresh). The five roles: Platform Administrator, Tenant Administrator, Content Owner, Dealer Administrator, Dealer Staff; the two dealer roles exist as rows but their sign-in comes in a later phase.", "StaffRoleRepository.all"),
    ("StaffRolePermissionReader.read", "Map the caller (role code, tenant) to the permission set from RoleCatalogue.permissionsOf; PermissionResolver (PLT-01) calls it on every request. **Role and tenant come from the verified token, never from a body, path or query.**", "RoleCatalogue.permissionsOf"),
    ("RoleCatalogue.permissionsOf", "**The call runs inside FailClosedRunner.run: any error (table missing, unknown role) means refuse and a security-log entry.**", "FailClosedRunner.run, SecurityEventEmitter.emit"),
    ("PublicRoutes.list", "Add the public staff routes with the reason: sign-in, second step, forgot, reset, accept. Refresh, sign-out and me are not public. **Any route not on the list needs a valid token; the route inventory test fails the build otherwise.**", "PublicRouteList.isPublic, RouteInventory.assertGuardedOrPublic"),
], uses=["RouteGuard", "PublicRouteList", "PermissionResolver", "RolePermissionReaderPort", "InMemoryRolePermissionReader", "FailClosedRunner", "SecurityEventEmitter", "TenancyProbe", "RbacMatrix", "RouteInventory", "TenantContext"],
   note="The guards, resolver and public-route list are built by LLD-EPIC-PLT-01. This slice supplies the role data they read.", contract_of={})

sl(10, "Invitation and reset e-mails are handed to the e-mail service", [
    R("libs/staff/src/services/staff-mail-sender.service.ts", "StaffMailSender", "sendInvitation, sendReset", "", use="Called through the outbox effect `staff-mail`; EPIC-TNT-01 calls sendInvitation(ticket) directly after the tenant commit and shows the result."),
    R("libs/staff/src/services/staff-mail-effect.handler.ts", "StaffMailEffectHandler", "handle", ""),
    R("libs/staff/src/services/mail-template-renderer.service.ts", "MailTemplateRenderer", "render", ""),
    R("libs/staff/src/repositories/staff-mail-record/contract.ts", "StaffMailRecordRepository", "save", ""),
    R("libs/staff/src/models/staff-mail-record.model.ts", "StaffMailRecord", "(model, extends BaseModel)", ""),
    R("migrations/YYYYMMDDHHmm_create_staff_mail_record.ts", "CreateStaffMailRecordMigration", "up, down", ""),
    R("config/outside-addresses.ts", "OutsideAddresses", "list", "", ext=True),
    R("resources/email/staff-invitation.txt", "StaffInvitationTemplate", "(text: who invited, programme, link, 7 days, what to do if expired)", "", kind="IN"),
    R("resources/email/staff-reset.txt", "StaffResetTemplate", "(text: link, 24 hours, ignore if not asked)", "", kind="IN"),
], [
    ("StaffMailEffectHandler.handle", "1 Called once per outbox entry by OutboxDispatcher. 2 MailTemplateRenderer.render (all inserted values pass SafeHeaderValue.clean). 3 OutsideCallClient.call('email', request) with time-out, retry and breaker (platform). 4 StaffMailRecordRepository.save(type, user, result); no link and no body kept. 5 On failure the user stays Invited so that a resend works.", "MailTemplateRenderer.render, SafeHeaderValue.clean, OutsideCallClient.call, StaffMailRecordRepository.save"),
], uses=["OutboxDispatcher", "OutboxWriter", "OutsideCallClient", "OutsideAddresses", "RetryPolicy", "SafeHeaderValue"], note="TBD-STF01-01: the e-mail provider is chosen in the HLD; this slice sends through the target name `email` and works with any provider behind the platform client.")

# ------------------------- front end (phase 2)
FE = "frontend/src"
sl(11, "Platform administrator sign-in page", [
    R(f"{FE}/features/auth/components/PlatformSignInPage/PlatformSignInPage.tsx", "PlatformSignInPage", "render", "", kind="FE"),
    R(f"{FE}/features/auth/components/StaffSignInForm/StaffSignInForm.tsx", "StaffSignInForm", "render, submit", "", kind="FE", use="Shared by the two sign-in pages; the code field is shown only for the platform variant."),
    R(f"{FE}/features/auth/components/SignInAlert/SignInAlert.tsx", "SignInAlert", "render", "", kind="FE"),
    R(f"{FE}/features/auth/hooks/useStaffSignIn.ts", "useStaffSignIn", "signIn", "", kind="FE"),
    R(f"{FE}/features/auth/services/staff-auth.service.ts", "StaffAuthApi", "signIn, secondStep, forgot, reset, me, refresh, signOut", "", kind="FE"),
    R(f"{FE}/features/auth/schemas/signInSchema.ts", "signInSchema", "parse", "", kind="FE"),
    R(f"{FE}/app/(platform)/signin/page.tsx", "PlatformSignInRoute", "default export", "", kind="FE"),
    R(f"{FE}/constants/addressMap.ts", "ROUTES", "(entries signin, platform signin, access users)", "", kind="FE", ext=True),
], [
    ("useStaffSignIn.signIn", "1 StaffAuthApi.signIn (e-mail, password, a new Idempotency-Key). 2 When the answer says secondStepRequired, call StaffAuthApi.secondStep with the code of the same form. 3 On success go to the Tenants list (ROUTES). 4 On 401, 423 or 403 map the standard error code to SignInAlert text; show 'tries left' only as the server gives it.", "StaffAuthApi.signIn, StaffAuthApi.secondStep"),
], hf=dict(page="HF-PLT-41 sign in (platform administrator)", states=["main", "wrong password or code", "locked account"],
           blocks=[("Frame with the platform title, 'Platform administrator'", "PlatformSignInPage", "Own frame; no side menu"),
                   ("Form: user name, password, one-time code, Sign in, Forgot password", "StaffSignInForm", "react-hook-form with signInSchema (F10)"),
                   ("Alert danger (wrong password or code, tries left; locked)", "SignInAlert", "Text comes from the error code, never from raw server text"),
                   ("Note under the form", "PlatformSignInPage", "Static text")]),
   uses=["OutputEncoder"], note="Back-end contract used: API-STA-01 and API-STA-02. The forgot-password link opens the reset page of TBD-STF01-03 (not drawn).")

sl(12, "Tenant staff sign-in page", [
    R(f"{FE}/features/auth/components/TenantSignInPage/TenantSignInPage.tsx", "TenantSignInPage", "render", "25-06=render", kind="FE"),
    R(f"{FE}/app/(console)/signin/page.tsx", "TenantSignInRoute", "default export", "", kind="FE"),
], [
    ("TenantSignInPage.render", "1 Read the programme name and logo from TenantProvider (the tenant look, F19; before sign-in the tenant comes from the address, TBD-STF01-08). 2 StaffSignInForm without the code field. 3 **Every text that comes back from the server (user name, messages) is shown through OutputEncoder.** 4 The locked state shows the minutes left from `lockedUntil`.", "StaffSignInForm.render, SignInAlert.render, OutputEncoder.render"),
], hf=dict(page="HF-TEN-25 sign in (tenant administrator)", states=["main", "wrong password", "locked account", "password expired"],
           blocks=[("Brand block (logo, programme name, line under it)", "TenantSignInPage", "Logo and name from TenantProvider; no tenant name in code"),
                   ("Form: user name, password, Sign in, Forgot password", "StaffSignInForm", "Shared with slice 11"),
                   ("Alert danger and warning (wrong, locked)", "SignInAlert", "Shared with slice 11"),
                   ("Footer note", "TenantSignInPage", "Static text")]),
   uses=["OutputEncoder"], note="Back-end contract used: API-STA-01. TBD-STF01-07 (change of password limit text) and TBD-STF01-08 (tenant look before sign-in) are stand-ins: the page shows a default look until they exist.")

sl(13, "Expired password page", [
    R(f"{FE}/features/auth/components/ExpiredPasswordPage/ExpiredPasswordPage.tsx", "ExpiredPasswordPage", "render, submit", "", kind="FE"),
    R(f"{FE}/features/auth/hooks/usePasswordChange.ts", "usePasswordChange", "change", "", kind="FE"),
    R(f"{FE}/features/auth/schemas/passwordSchema.ts", "passwordSchema", "parse", "", kind="FE", use="Mirrors PasswordPolicy (length, common words); the server is the judge."),
], [
    ("usePasswordChange.change", "TBD-STF01-02: the operation that sets a new password for a user whose password has expired is not in the contract. Until it exists the hook calls the reset operation with a link sent on demand (stand-in); the shape of the call is fixed here: new password and a repeat, both through passwordSchema.", "StaffAuthApi.reset"),
], hf=dict(page="HF-TEN-25 sign in, state 'password expired'", states=["password expired"],
           blocks=[("Title 'Set a new password' and the line with the user name", "ExpiredPasswordPage", "User name through OutputEncoder"),
                   ("Form: new password, repeat, Save", "ExpiredPasswordPage", "react-hook-form with passwordSchema")]),
   uses=["OutputEncoder", "PasswordPolicy"], note="Back-end contract used: the `passwordExpired` flag of API-STA-01; the change operation is TBD-Future (TBD-STF01-02).")

sl(14, "Users and roles list", [
    R(f"{FE}/features/staff/components/UsersRolesPage/UsersRolesPage.tsx", "UsersRolesPage", "render", "", kind="FE"),
    R(f"{FE}/features/staff/components/UserTable/UserTable.tsx", "UserTable", "render", "39-04=render", kind="FE"),
    R(f"{FE}/features/staff/components/RoleHelpCard/RoleHelpCard.tsx", "RoleHelpCard", "render", "", kind="FE"),
    R(f"{FE}/features/staff/hooks/useUsers.ts", "useUsers", "list, roles", "", kind="FE"),
    R(f"{FE}/features/staff/services/users.service.ts", "UsersApi", "list, roles, invite, resend, changeRole, deactivate, reactivate", "", kind="FE"),
    R(f"{FE}/app/(console)/access/users/page.tsx", "UsersRolesRoute", "default export", "", kind="FE"),
], [
    ("UserTable.render", "1 Rows come from useUsers (server paged, B19, F22). 2 **Name and e-mail are shown through OutputEncoder.** 3 Mark '(you)' from API-STA-08; show Active, Invited, Invitation expired from the status and expiry. 4 Row actions follow the role and the status; the server refuses anything not allowed.", "OutputEncoder.render, useUsers.list"),
], hf=dict(page="HF-TEN-39 users and roles", states=["main", "invitation expired", "only one administrator left", "invite user"],
           blocks=[("Page head with title, line and Invite user button", "UsersRolesPage", "Opens the panel of slice 15"),
                   ("Users table with badges and row actions", "UserTable", "Badges from the ported stylesheet"),
                   ("Alert warning 'An invitation has expired'", "UsersRolesPage", "Shown when a row is expired"),
                   ("Card 'What each role can do'", "RoleHelpCard", "Text from the role list (API-ACC-07)")]),
   uses=["OutputEncoder"], note="Back-end contracts used: API-ACC-01, API-ACC-07, API-STA-08. TBD-STF01-06: the Deactivated badge and the Reactivate action are not drawn; the list returns the status and the table shows it as text.")

sl(15, "Invite, resend, change role and remove", [
    R(f"{FE}/features/staff/components/InviteUserPanel/InviteUserPanel.tsx", "InviteUserPanel", "render, submit", "", kind="FE"),
    R(f"{FE}/features/staff/components/RowMenu/RowMenu.tsx", "RowMenu", "render", "", kind="FE"),
    R(f"{FE}/features/staff/components/ChangeRoleDialog/ChangeRoleDialog.tsx", "ChangeRoleDialog", "render, submit", "", kind="FE", use="TBD-STF01-06: not drawn; a small panel with the two roles."),
    R(f"{FE}/features/staff/components/RemoveUserDialog/RemoveUserDialog.tsx", "RemoveUserDialog", "render, confirm", "", kind="FE"),
    R(f"{FE}/features/staff/hooks/useInviteUser.ts", "useInviteUser", "invite, resend", "", kind="FE"),
    R(f"{FE}/features/staff/hooks/useChangeRole.ts", "useChangeRole", "change", "", kind="FE"),
    R(f"{FE}/features/staff/hooks/useRemoveUser.ts", "useRemoveUser", "remove", "", kind="FE"),
    R(f"{FE}/features/staff/schemas/inviteUserSchema.ts", "inviteUserSchema", "parse", "", kind="FE"),
], [
    ("InviteUserPanel.submit", "1 inviteUserSchema (name, e-mail, role from the assignable list). 2 useInviteUser.invite with a new Idempotency-Key; the button is disabled while the call runs (stops a double click). 3 On 409 show the field error; on success refresh the list. Hostile text is never evaluated: the panel only sends it.", "useInviteUser.invite"),
    ("RemoveUserDialog.confirm", "Asks for a second confirmation; on LAST_ADMINISTRATOR or SELF_REMOVAL shows the matching message from the error code ('only one administrator left').", "useRemoveUser.remove, ConfirmDialog.render"),
], hf=dict(page="HF-TEN-39 users and roles (invite, resend, change role, remove)", states=["invite user", "invitation expired", "only one administrator left"],
           blocks=[("Drawer 'Invite user' with name, e-mail, role and the role description", "InviteUserPanel", "Role list from API-ACC-07"),
                   ("Row actions: Change role, Remove, Resend invitation", "RowMenu", "Buttons shown by status; the server decides"),
                   ("Modal: remove and 'only one administrator left'", "RemoveUserDialog", "Uses the shared ConfirmDialog"),
                   ("Change role panel", "ChangeRoleDialog", "Not drawn (TBD-STF01-06)")]),
   uses=["ConfirmDialog"], note="Back-end contracts used: API-ACC-02, API-ACC-03, API-ACC-04, API-ACC-05.")

CONTRACT_ROWS = [
    ("API-STA-01 sign-in", "US-STF01-001", "StaffSignInController, StaffSignInService (slice 1)"),
    ("API-STA-02 second step", "US-STF01-002", "StaffSecondStepController, SecondStepService (slice 2)"),
    ("API-STA-03 refresh, API-STA-04 sign-out, API-STA-08 me", "US-STF01-003", "StaffSessionController, StaffSessionService (slice 3)"),
    ("API-STA-05 forgot, API-STA-06 reset", "US-STF01-004", "StaffPasswordController, PasswordResetService (slice 4)"),
    ("API-STA-07 accept invitation", "US-STF01-006", "InvitationAcceptController, InvitationAcceptService (slice 6)"),
    ("API-ACC-02 invite, API-ACC-03 resend", "US-STF01-005", "UserInvitationController, InvitationService (slice 5)"),
    ("API-ACC-01 list, API-ACC-07 roles", "US-STF01-007", "UserListController, UserListService (slice 7)"),
    ("API-ACC-04 role, API-ACC-05 deactivate, API-ACC-06 reactivate", "US-STF01-008", "UserChangeController, UserAdminService (slice 8)"),
    ("Standard error body (Error schema, `docs/openapi/admin.v1.json`)", "Contract files", "Produced by StandardErrorFilter (PLT-01); contract test per operation"),
]

CTRL = {
    # key: (control text, story no, Class.method, reuse text)
    "25-01": ("Reset and sign-in requests are limited and never say whether an account exists", 4, "StaffPasswordController.forgot", f"Reuse RateLimitGuard, NeutralAnswerPolicy {PLT}"),
    "41-01": ("Sign-in and reset limited by account and by address; one answer for a known and an unknown account", 1, "StaffSignInController.signIn", f"Reuse RateLimitGuard, NeutralAnswerPolicy {PLT}"),
    "25-02": ("A new password must follow the policy and not be on the common-password list", 4, "StaffPasswordWriter.store", f"Reuse PasswordPolicy {PLT}"),
    "25-05": ("A reset link works once and ends after 24 hours", 4, "PasswordResetService.reset", f"Reuse ResetLinkService {PLT}"),
    "39-07": ("An invitation link is unguessable, works once and ends at its time", 5, "InvitationService.invite", f"Reuse TokenFactory {PLT}"),
    "41-02": ("Platform administrators need a second proof before any session value is issued", 2, "SecondStepService.verify", f"Reuse SecondStepCheck {PLT}"),
    "41-06": ("Sign-out and idle end the session on the server", 3, "StaffSessionService.signOut", f"Reuse SessionEnd {PLT}"),
    "39-08": ("Deactivation or role removal ends the person's sessions and lists them out", 8, "UserAdminService.deactivate", f"Reuse SessionEnd {PLT}"),
    "25-03": ("A token of one tenant never reads or changes a record of another", 9, "StaffRolePermissionReader.read", f"Reuse TenantContext, TenancyProbe {PLT}"),
    "39-01": ("A hidden button is still refused when the API is called directly as that role", 9, "StaffRbacMatrix.register", f"Reuse RbacMatrix, RouteGuard {PLT}"),
    "39-02": ("A user id of another tenant gives the standard not-found and changes nothing", 8, "UserAdminService.changeRole", f"Reuse BaseModel.forTenant {PLT}"),
    "39-03": ("A role change applies at the next request and the entry shows who changed what", 8, "UserAdminService.changeRole", f"Reuse PermissionChangeRecorder, PermissionResolver {PLT}"),
    "41-03": ("A staff token never opens a customer route and the other way round", 1, "StaffSessionIssuer.issue", f"Reuse SessionService, AccessTokenService {PLT}"),
    "X-01": ("A route not on the written public list needs a valid token; a refusal writes a security-log entry", 9, "PublicRoutes.list", f"Reuse RouteGuard, PublicRouteList {PLT}"),
    "25-04": ("Only salted hashes of passwords are stored; none appears in a response or log", 4, "StaffPasswordWriter.store", f"Reuse PasswordHasher {PLT}"),
    "39-09": ("User names and e-mails go only to the tenant's own administrators and are masked in logs", 7, "UserListTransformer.toPage", f"Reuse ResponseMapper, LogMasker {PLT}"),
    "41-05": ("The sign-in answer is not stored by browsers and the session value is not readable by scripts", 1, "StaffSignInController.signIn", f"Reuse NoStoreInterceptor, SessionCookieWriter {PLT}"),
    "25-06": ("Text with markup in the user name is shown as text and does not run", 12, "TenantSignInPage.render", f"Reuse OutputEncoder {PLT}"),
    "39-04": ("Names and e-mails with markup are plain text in the table and in the invitation", 14, "UserTable.render", f"Reuse OutputEncoder {PLT}"),
    "39-05": ("A double click on Invite makes one invitation", 5, "UserInvitationController.invite", f"Reuse IdempotencyInterceptor {PLT}"),
    "39-06": ("Two administrators removing each other at once leave at least one", 8, "AdministratorFloorPolicy.assertNotLast", f"Reuse TransactionHelper {PLT}"),
    "X-02": ("An error inside the permission or token check refuses; it never allows", 9, "RoleCatalogue.permissionsOf", f"Reuse FailClosedRunner {PLT}"),
    "25-07": ("Every sign-in outcome is audited with who, when and result, never the password", 1, "StaffSignInService.recordOutcome", f"Reuse AuditWriter {PLT}"),
    "39-10": ("Invite, resend, role change, removal and reactivation are audited", 8, "UserAdminService.changeRole", f"Reuse AuditWriter {PLT}"),
    "41-04": ("A second-step failure is audited and the code is never written", 2, "SecondStepService.verify", f"Reuse AuditWriter {PLT}"),
}
NA = {
    "A05": ("Settings, headers and error detail", "Not applicable here: headers, cookie flags and error bodies are the platform defaults (SecurityHeadersInterceptor, SecurityConfig, StandardErrorFilter); this epic adds only the numbers of StaffAuthConfig, which carry no secret"),
    "A06": ("Libraries and their versions", "Not applicable here: no new library; the dependency review of LLD-EPIC-PLT-01 covers the build (the authenticator-code library is chosen there, point P-8 of that LLD)"),
    "A08": ("Integrity of files, updates and data in transit", "Not applicable here: the epic stores no file and runs no update; tokens and cookies are signed by the platform classes"),
    "A10": ("Calls to other addresses on a user's behalf", "Not applicable here: the only outside call is the e-mail send to the fixed target name `email` (OutsideAddresses); no address is taken from a user"),
}
CTRL_NOTE = ("Every criterion has one primary row above; a criterion used by several stories (for example 39-01, 39-02, 25-04) is also listed on the rows of those stories' slices. "
             "A05, A06, A08 and A10 carry no criterion in the stories of this epic and are N/A with a reason; if the owner wants a control there, it is added to the stories first.")

DEPS = [
    ("Sign-in tables and classes (lock-out, session, password policy, reset link, second step)", "Confirmed: EPIC-PLT-01 (LLD accepted before this one)", "Slices 1 to 8", "Direct calls of the register classes", "InMemory stand-ins listed in LLD-EPIC-PLT-01"),
    ("Tenant state (Active, Suspended, Offboarded)", "Confirmed: EPIC-TNT-01 (LLD in this set)", "Slice 1: TenantStateReader.stateOf", "Import from libs/tenants", "Test sets the state directly"),
    ("Tenant on a public route (before sign-in)", "Confirmed: EPIC-PLT-02, `TenantResolverPort.resolveFromHost` (LLD written)", "Slice 1: SignInScopeResolver", "Port of that LLD", "InMemoryTenantResolver of that LLD"),
    ("E-mail service", "TBD-Future, TBD-STF01-01", "Slices 4, 5, 10", "OutsideCallClient target `email`", "Log-only sender in development"),
    ("Password change after expiry", "TBD-Future, TBD-STF01-02", "Slice 13", "Operation not yet in the contract", "Reset flow (see slice 13)"),
    ("Reset pages and invitation page", "TBD-Future, TBD-STF01-03 and TBD-STF01-04", "Slices 11, 12", "Pages not drawn", "None; the API is complete without them"),
    ("Authenticator app enrolment", "TBD-Future, TBD-STF01-05", "Slice 2", "`SecondStepEnrolmentPort`", "InMemorySecondStepEnrolment seeds a secret"),
    ("Deactivated-user view and change-role panel", "TBD-Future, TBD-STF01-06", "Slices 14, 15", "Not drawn", "List shows status as text"),
]
NEEDED_BY = ("EPIC-TNT-01 calls `InvitationService.inviteFirstAdministrator` (inside its transaction) and `StaffMailSender.sendInvitation` (after the commit) for the first administrator of a tenant. Every other administration epic depends on `RoleCatalogue` (permissions per route) and on the five role rows. "
             "The tenant console shell reads `API-STA-08` (who am I) for the menu. The dealer epic reuses the two dealer role rows when it adds dealer sign-in.")
CITED = [
    ("TenantStateReader", "EPIC-TNT-01, LLD-EPIC-TNT-01 (this set)", "Defined in the same set", "1", "Test sets the state"),
    ("TenantResolverPort (resolveFromHost)", "EPIC-PLT-02, LLD-EPIC-PLT-02", "LLD written", "1, 4, 6", "InMemoryTenantResolver"),
    ("TenantProvider (front end)", "Tenant settings epic (to come)", "LLD to come", "12", "Default look"),
    ("ConfirmDialog (front end)", "Shared component, owner epic to come", "LLD to come", "15", "Local confirm modal"),
]
RISKS = [
    ("Platform administrator table separate from staff_user", "Two lookups at sign-in", "Intended: keeps T1 clean; SignInScopeResolver picks the table from the console, so only one lookup runs"),
    ("Sign-in cannot tell which tenant the person means", "A wrong tenant means a miss", "Tenant comes from the address of the console (proxy, F19) and `TenantResolverPort.resolveFromHost`; point P-3"),
    ("Lock on the administrator rows in one tenant", "Two removals are serial", "Intended; rare action"),
    ("Contract file says minLength 12 on sign-in, HF says 8 characters", "Old passwords refused or policy shown to a stranger", "Sign-in checks only 1 to 128; the policy lives in PasswordPolicy (see P-6)"),
]
BUILD = [
    ("1", "Role table, models, repositories, migrations, role seed", "9 (data part), 1 (tables)", "PLT-01 base classes"),
    ("2", "Password writer, invitation, accept, mail effect", "5, 6, 10", "step 1; PLT-01 identity and outbox"),
    ("3", "Sign-in, proof, session issuer, second step, session upkeep", "1, 2, 3", "step 1; PLT-01 session classes"),
    ("4", "Password reset", "4", "steps 2 and 3"),
    ("5", "Role catalogue, reader, public routes, role matrix and tenancy probe", "9", "steps 1 and 3"),
    ("6", "User list and user changes", "7, 8", "steps 1, 2, 5"),
    ("7", "Sign-in pages", "11, 12, 13 (phase 2)", "steps 3, 4"),
    ("8", "Users and roles screens", "14, 15 (phase 2)", "steps 6, 7"),
]
N_OPS = 15
N_E2E = "4 journeys in phase 2 (platform sign-in, tenant sign-in with lock, invite then accept then sign in, change role then refused)"
WF_LINE = "WF sign-in and IT e-mail hand-off; TNT-01 create-tenant journey takes part (first administrator invitation)"
SUITES = "O: the 25 criteria; N: one per refusal row of the steps tables; F: sign-in at the rate limit"
POINTS = [
    ("P-1", "One reserved ID covers a small folder unit (a repository folder, a DTO pair)", "Accept for all epic LLDs; the sub-task step may split without changing the ID"),
    ("P-2", "Platform console shell: `(platform)` route group of rule F16 is 'later'; PLT-41 needs it (phase 2)", "Add `(platform)` with its own frame now; same app, same tokens"),
    ("P-3", "How the sign-in knows the console and the tenant", "Platform console address means platform table; otherwise the tenant of the address through `TenantResolverPort.resolveFromHost` (LLD-EPIC-PLT-02)"),
    ("P-4", "Staff sign-in classes sit in `libs/staff`, not `libs/identity` as the story hints say", "Accept (layer rule B3, structure puts staff users in `staff`)"),
    ("P-5", "`RoleCatalogue` and its reader in `libs/security` while the role table is in `libs/staff`", "Accept: `security` is above `staff`"),
    ("P-6", "Password length: contract says 12, HF says 8; sign-in checks 1 to 128", "Policy value from `PasswordPolicy` (12 suggested); the HF hint text follows the policy; owner to confirm"),
    ("P-7", "`passwordExpired` as a flag of the 200 answer (the epic said an error)", "Flag, as in the contract"),
    ("P-8", "Last-administrator rule applies to role change as well as to deactivate", "Both (as the HF and the story say); contract wording to be aligned"),
    ("P-9", "Does a Tenant Administrator need the second step (stories: 'if the owner confirms')", "Roles that need it come from `StaffAuthConfig.secondStepRoles`; Platform Administrator only for now"),
    ("P-10", "Platform class requests: R-1 `SecondStepCheck.verify` must refuse a code of a window already used; R-2 `SessionCookieWriter.writeNamed(name, value, seconds)` for the first-step proof cookie; R-3 `SecondStepSecretRepository.save` for enrolment (TBD-STF01-05); R-4 `TransactionHelper.run` joins an open transaction when called inside one (tenant creation needs it)", "Owner of LLD-EPIC-PLT-01 decides once whether the register grows"),
    ("P-11", "Invitation (7 days) and reset (24 hours) validity and password age are in `StaffAuthConfig`, not `SecurityConfig`", "Keep staff numbers in `config/staff-auth.ts`; move to SecurityConfig if other epics need them"),
]
