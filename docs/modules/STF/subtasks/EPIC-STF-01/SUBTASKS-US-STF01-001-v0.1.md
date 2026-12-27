# Sub-tasks · US-STF01-001 Staff sign in with user name and password (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-STF01-001** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-STF01-001 Staff sign in with user name and password (phase 1) |
| Epic | EPIC-STF-01 (Staff sign-in, roles and permissions) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-STF-01-staff-signin-roles-v0.1.md, slice 1; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 18 |
| Acceptance criteria | 15 (6 security) |
| Contracts | API-STA-01 |
| Items decided later (TBD) | TBD-STF01-02 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-STF01-001-01 | AC-STF01-41-02 | Given a Platform Administrator with the right password, when API-STA-01 is called, then the answer says a second step is needed and no token is issued until API-STA-02 succeeds; the token that follows carries the role Platform Administrator and no tenant. | TC-STF01-001-J01 | TC-STF01-001-P01 | ST-STF01-001-BE-01, ST-STF01-001-BE-04 |
| AC-US-STF01-001-02 | AC-STF01-41-05 | Given a user name or password that is not accepted, when the person signs in, then the API refuses with one standard error that does not say which part was wrong and takes the same time for a known and an unknown user name. | TC-STF01-001-J02 | TC-STF01-001-P02 | ST-STF01-001-BE-01, ST-STF01-001-BE-04 |
| {blue}AC-US-STF01-001-03{/blue} | AC-STF01-41-07 | {blue}Given five failed attempts on one account, when another attempt is made, then API-STA-01 refuses it with the lock-out error for 15 minutes even if the password is right, and the lock ends by itself.{/blue} | TC-STF01-001-J03 | TC-STF01-001-P03 | ST-STF01-001-BE-01, ST-STF01-001-BE-04 |
| AC-US-STF01-001-04 | AC-STF01-25-02 | Given a Tenant Administrator or Content Owner with the right password, when API-STA-01 is called, then the answer carries a session with their role and their tenant. | TC-STF01-001-J04 | TC-STF01-001-P04 | ST-STF01-001-BE-01, ST-STF01-001-BE-04 |
| AC-US-STF01-001-05 | AC-STF01-25-05 | Given a wrong password or an unknown user name, when the person signs in, then the API refuses with the same standard error and names no part. | TC-STF01-001-J05 | TC-STF01-001-P05 | ST-STF01-001-BE-01, ST-STF01-001-BE-04 |
| {blue}AC-US-STF01-001-06{/blue} | AC-STF01-25-07 | {blue}Given five failed attempts, when another attempt is made, then the account is locked for 15 minutes and the lock-out error is returned even with the right password.{/blue} | TC-STF01-001-J06 | TC-STF01-001-P06 | ST-STF01-001-BE-01, ST-STF01-001-BE-04 |
| {blue}AC-US-STF01-001-07{/blue} | AC-STF01-25-09 | {blue}Given a password that is past its allowed age, when the person signs in with it, then API-STA-01 answers `passwordExpired: true`, starts no session and allows only a password change.{/blue} | TC-STF01-001-J07 | TC-STF01-001-P07 | ST-STF01-001-BE-01, ST-STF01-001-BE-04 |
| AC-US-STF01-001-08 | AC-STF01-25-13 | Given a tenant that is suspended, when its staff sign in with the right password, then the API refuses with the 'programme paused' answer and nothing is deleted. | TC-STF01-001-J08 | TC-STF01-001-P08 | ST-STF01-001-BE-01, ST-STF01-001-BE-04 |
| AC-US-STF01-001-09 | AC-STF01-X-01 | Given an access token, when any request arrives, then the platform checks role and tenant from the token, never from a value in the request. | TC-STF01-001-J09 | TC-STF01-001-P09 | ST-STF01-001-BE-01, ST-STF01-001-BE-04 |
| AC-US-STF01-001-10 | AC-SEC-STF01-41-01 | Given many failed attempts on one account or from one address, when the rate limit is passed, then further sign-in, second-step and reset calls are limited, and the answer never says whether the account exists. | TC-STF01-001-S01 (security) | - | ST-STF01-001-BE-01, ST-STF01-001-BE-02, ST-STF01-001-BE-04, ST-STF01-001-BE-06, ST-STF01-001-BE-17 |
| AC-US-STF01-001-11 | AC-SEC-STF01-41-03 | Given a staff token, when it is sent to a customer API route, or a customer token to a staff route, then the call is refused. | TC-STF01-001-S02 (security) | - | ST-STF01-001-BE-05, ST-STF01-001-BE-08 |
| AC-US-STF01-001-12 | AC-SEC-STF01-41-04 | Given a sign-in, a failure, a lock or a second-step failure, when it happens, then an audit entry with who, what, when and result is written, and the password and code are never written. | TC-STF01-001-S03 (security) | - | ST-STF01-001-BE-04 |
| AC-US-STF01-001-13 | AC-SEC-STF01-41-05 | Given the sign-in response, when it is returned, then it tells browsers and proxies not to store it, and the session value is not readable by page scripts. | TC-STF01-001-S04 (security) | - | ST-STF01-001-BE-01, ST-STF01-001-BE-03, ST-STF01-001-BE-08 |
| AC-US-STF01-001-14 | AC-SEC-STF01-25-04 | Given the stored passwords, when the database is read, then only salted hashes are found, and no password appears in a response or log. | TC-STF01-001-S05 (security) | - | ST-STF01-001-BE-06, ST-STF01-001-BE-09 |
| AC-US-STF01-001-15 | AC-SEC-STF01-25-07 | Given each sign-in outcome, when it happens, then an audit entry is written with who, when and result, without the password. | TC-STF01-001-S06 (security) | - | ST-STF01-001-BE-04 |

| Contract | Contract check | Card |
|---|---|---|
| API-STA-01 | TC-STF01-001-C01 | ST-STF01-001-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AccessTokenService | ST-PLT01-010-BE-01 | ST-STF01-001-BE-08 |
| AuditWriter | ST-PLT01-012-BE-01 | ST-STF01-001-BE-04 |
| BaseModel | ST-PLT01-001-BE-10 | ST-STF01-001-BE-11, ST-STF01-001-BE-12, ST-STF01-001-BE-13 |
| CachePort | ST-PLT01-007-BE-05 | ST-STF01-001-BE-07 |
| IdempotencyInterceptor | ST-PLT01-005-BE-03 | ST-STF01-001-BE-01 |
| LockoutPolicy | ST-PLT01-009-BE-01 | ST-STF01-001-BE-04 |
| MaskedLogger | ST-PLT01-011-BE-03 | ST-STF01-001-BE-06 |
| NeutralAnswerPolicy | ST-PLT01-009-BE-11 | ST-STF01-001-BE-04 |
| NoStoreInterceptor | ST-PLT01-011-BE-05 | ST-STF01-001-BE-01 |
| PasswordHasher | ST-PLT01-008-BE-02 | ST-STF01-001-BE-06, ST-STF01-001-BE-13 |
| RateLimitGuard | ST-PLT01-007-BE-02 | ST-STF01-001-BE-01 |
| ResponseMapper | ST-PLT01-011-BE-04 | ST-STF01-001-BE-03 |
| SecondStepCheck | ST-PLT01-009-BE-09 | ST-STF01-001-BE-04 |
| SecurityConfig | ST-PLT01-014-BE-01 | ST-STF01-001-BE-08 |
| SecurityEventEmitter | ST-PLT01-013-BE-01 | ST-STF01-001-BE-04 |
| SessionCookieWriter | ST-PLT01-010-BE-07 | ST-STF01-001-BE-08 |
| SessionService | ST-PLT01-010-BE-02 | ST-STF01-001-BE-08 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-STF01-001-BE-02 |
| TenantContext | ST-PLT01-001-BE-09 | ST-STF01-001-BE-11 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-STF01-001-BE-15, ST-STF01-001-BE-16 |
| TokenFactory | ST-PLT01-008-BE-03 | ST-STF01-001-BE-07 |

## 4. Work order (test first)

Start with card ST-STF01-001-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-STF01-001-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-STF01-001-BE-10 | supporting unit test | StaffAuthConfig: values |
| 2 | ST-STF01-001-BE-15 | supporting unit test | CreateStaffUserMigration: up, down |
| 3 | ST-STF01-001-BE-16 | supporting unit test | CreatePlatformStaffMigration: up, down |
| 4 | ST-STF01-001-BE-13 | supporting unit test | StaffUser: (model, extends BaseModel) |
| 5 | ST-STF01-001-BE-14 | supporting unit test | PlatformStaff: (model, no tenant) |
| 6 | ST-STF01-001-BE-17 | TC-STF01-001-S01 | CredentialsInvalidException: (401 CREDENTIALS_INVALID) |
| 7 | ST-STF01-001-BE-18 | supporting unit test | TenantSuspendedException: (403 TENANT_SUSPENDED) |
| 8 | ST-STF01-001-BE-09 | TC-STF01-001-S05 | PasswordAgePolicy: isExpired |
| 9 | ST-STF01-001-BE-11 | supporting unit test | StaffUserRepository: findByEmail, findById, insert, setPassword, setRole, setStatus, listPage, lockAdministrators |
| 10 | ST-STF01-001-BE-12 | supporting unit test | PlatformStaffRepository: findByEmail, findById, setPassword |
| 11 | ST-STF01-001-BE-04 | TC-STF01-001-J01, TC-STF01-001-J02, TC-STF01-001-J03, TC-STF01-001-J04, TC-STF01-001-J05, TC-STF01-001-J06, TC-STF01-001-J07, TC-STF01-001-J08, TC-STF01-001-J09, TC-STF01-001-S01, TC-STF01-001-S03, TC-STF01-001-S06 | StaffSignInService: signIn, recordOutcome |
| 12 | ST-STF01-001-BE-05 | TC-STF01-001-S02 | SignInScopeResolver: resolve |
| 13 | ST-STF01-001-BE-06 | TC-STF01-001-S01, TC-STF01-001-S05 | StaffCredentialChecker: check |
| 14 | ST-STF01-001-BE-07 | supporting unit test | FirstStepProofService: issue, consume |
| 15 | ST-STF01-001-BE-08 | TC-STF01-001-S02, TC-STF01-001-S04 | StaffSessionIssuer: issue |
| 16 | ST-STF01-001-BE-02 | TC-STF01-001-S01 | SignInRequestDto: (request and result classes SignInRequestDto, SignInResultDto) |
| 17 | ST-STF01-001-BE-03 | TC-STF01-001-S04 | SignInResultTransformer: toResult |
| 18 | ST-STF01-001-BE-01 | TC-STF01-001-P01, TC-STF01-001-P02, TC-STF01-001-P03, TC-STF01-001-P04, TC-STF01-001-P05, TC-STF01-001-P06, TC-STF01-001-P07, TC-STF01-001-P08, TC-STF01-001-P09, TC-STF01-001-S01, TC-STF01-001-S04, TC-STF01-001-C01 | StaffSignInController: signIn |

## 5. The sub-tasks

### ST-STF01-001-BE-01 StaffSignInController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/admin-api/src/controllers/staff/staff-sign-in.controller.ts` (new). Test file: `backend/apps/admin-api/src/controllers/staff/staff-sign-in.controller.spec.ts`. |
| Classes and methods | StaffSignInController: signIn |
| What to do | **Call NoStoreInterceptor, SessionCookieWriter** (LLD-EPIC-PLT-01) for control A02; do not rebuild it.<br>**Call RateLimitGuard, NeutralAnswerPolicy** (LLD-EPIC-PLT-01) for control A07; do not rebuild it.<br>`signIn`:<br>1. Route is public (listed in config/public-routes.ts, slice 9).<br>2. Rate limit and idempotency come from the global guard and interceptor; the controller only sets the rule name.<br>3. Mark the answer no-store.<br>4. One call to StaffSignInService.signIn; the transformer shapes the result.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RateLimitGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-007-BE-02); IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); NoStoreInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-011-BE-05); StaffSignInService.signIn (ST-STF01-001-BE-04); SignInRequestDto (ST-STF01-001-BE-02); SignInResultTransformer (ST-STF01-001-BE-03) |
| Test first | Cases TC-STF01-001-C01, TC-STF01-001-P01, TC-STF01-001-P02, TC-STF01-001-P03, TC-STF01-001-P04, TC-STF01-001-P05, TC-STF01-001-P06, TC-STF01-001-P07, TC-STF01-001-P08, TC-STF01-001-P09, TC-STF01-001-S01, TC-STF01-001-S04. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/apps/admin-api/src/controllers/staff/staff-sign-in.controller.ts` |
| OWASP | A02, A07, A09 · AC-SEC-STF01-25-04; AC-SEC-STF01-41-01; AC-SEC-STF01-41-04; AC-SEC-STF01-41-05 · The sign-in answer is not stored by browsers and the session value is not readable by scripts; Sign-in and reset limited by account and by address; one answer for a known and an unknown account; Also proved here, built in another card: AC-SEC-STF01-41-04 A second-step failure is audited and the code is never written (built in ST-STF01-002-BE-03, Reuse AuditWriter (LLD-EPIC-PLT-01)); AC-SEC-STF01-25-04 Only salted hashes of passwords are stored; none appears in a response or log (built in ST-STF01-004-BE-05, Reuse PasswordHasher (LLD-EPIC-PLT-01)) |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-STF01-001-C01, TC-STF01-001-P01, TC-STF01-001-P02, TC-STF01-001-P03, TC-STF01-001-P04, TC-STF01-001-P05, TC-STF01-001-P06, TC-STF01-001-P07, TC-STF01-001-P08, TC-STF01-001-P09, TC-STF01-001-S01, TC-STF01-001-S04). The security test TC-STF01-001-S01 of AC-SEC-STF01-41-01 passes, and `@owasp A07 AC-SEC-STF01-41-01` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-STF01-001-S04 of AC-SEC-STF01-41-05 passes, and `@owasp A02 AC-SEC-STF01-41-05` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-001-BE-02 SignInRequestDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/dtos/staff/sign-in.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/staff/sign-in.dto.spec.ts`. |
| Classes and methods | SignInRequestDto: (request and result classes SignInRequestDto, SignInResultDto) |
| What to do | 1. LLD says: (request and result classes SignInRequestDto, SignInResultDto)<br>2. The fields of API-STA-01 (name, type, required, rule):<br>3. field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for each action; a repeat returns the first result with no second effect<br>4. field email : string, e-mail format, up to 254 : required yes : Compared without case; the answer never says whether it exists<br>5. field password : string, 1 to 128 (the contract file says minLength 12: see the notes) : required yes : Never written to a log or an audit entry<br>6. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Cases TC-STF01-001-S01. Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/apps/admin-api/src/dtos/staff/sign-in.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-STF01-001-S01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-001-BE-03 SignInResultTransformer

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/apps/admin-api/src/transformer/staff-sign-in-result.transformer.ts` (new). Test file: `backend/apps/admin-api/src/transformer/staff-sign-in-result.transformer.spec.ts`. |
| Classes and methods | SignInResultTransformer: toResult |
| What to do | `toResult`:<br>1. Return only what the contract answers: 200 {data:{secondStepRequired, role, passwordExpired}}. When no second step is needed and the password is not expired, the access and refresh values are set as secure, http-only, same-site cookies and the answer is not cacheable; when a second step is needed, only a short first-step proof cookie is set (no session yet).<br>2. Leave out every secret and every personal field (ResponseMapper rules); no stored value is copied as it is. |
| Depends on | ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) |
| Test first | Cases TC-STF01-001-S04. Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/apps/admin-api/src/transformer/staff-sign-in-result.transformer.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-STF01-001-S04). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-001-BE-04 StaffSignInService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/staff/src/services/staff-sign-in.service.ts` (new). Test file: `backend/libs/staff/src/services/staff-sign-in.service.spec.ts`. |
| Classes and methods | StaffSignInService: signIn, recordOutcome |
| What to do | **Call AuditWriter** (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01) for control A09; do not rebuild it.<br>`signIn`:<br>1. SignInScopeResolver.resolve (platform or tenant, and the tenant).<br>2. LockoutPolicy.isLocked first: a locked account answers 423 whatever the password.<br>3. StaffCredentialChecker.check.<br>4. On a miss or a deactivated user: NeutralAnswerPolicy.respond (same answer, same delay), LockoutPolicy.recordFailure, recordOutcome.<br>5. After a right password: refuse a suspended or offboarded tenant (403).<br>6. PasswordAgePolicy.isExpired: set passwordExpired and issue no session.<br>7. SecondStepCheck.isRequired(role): FirstStepProofService.issue, else StaffSessionIssuer.issue.<br>8. LockoutPolicy.unlock (clears the count) and recordOutcome.<br>`recordOutcome`: Write one audit entry per outcome (success, failed, locked, expired, suspended) with who, when and result, never the password; failures also go to SecurityEventEmitter.emit. |
| Depends on | SignInScopeResolver.resolve (ST-STF01-001-BE-05); LockoutPolicy.isLocked (LLD-EPIC-PLT-01, ST-PLT01-009-BE-01); NeutralAnswerPolicy.respond (LLD-EPIC-PLT-01, ST-PLT01-009-BE-11); TenantStateReader.stateOf (owner epic or framework; use the stand-in port until it exists); SecondStepCheck.isRequired (LLD-EPIC-PLT-01, ST-PLT01-009-BE-09); StaffSessionIssuer.issue (ST-STF01-001-BE-08); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); SecurityEventEmitter.emit (LLD-EPIC-PLT-01, ST-PLT01-013-BE-01); StaffCredentialChecker.check (ST-STF01-001-BE-06); PasswordAgePolicy.isExpired (ST-STF01-001-BE-09); FirstStepProofService.issue (ST-STF01-001-BE-07) |
| Test first | Cases TC-STF01-001-J01, TC-STF01-001-J02, TC-STF01-001-J03, TC-STF01-001-J04, TC-STF01-001-J05, TC-STF01-001-J06, TC-STF01-001-J07, TC-STF01-001-J08, TC-STF01-001-J09, TC-STF01-001-S01, TC-STF01-001-S03, TC-STF01-001-S06. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/libs/staff/src/services/staff-sign-in.service.ts` |
| OWASP | A09 · AC-SEC-STF01-25-07 · Every sign-in outcome is audited with who, when and result, never the password |
| Date rule | Compare dates and times only through the shared day helper; test with the clock at 23:00 local time and at the exact limit. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-STF01-001-J01, TC-STF01-001-J02, TC-STF01-001-J03, TC-STF01-001-J04, TC-STF01-001-J05, TC-STF01-001-J06, TC-STF01-001-J07, TC-STF01-001-J08, TC-STF01-001-J09, TC-STF01-001-S01, TC-STF01-001-S03, TC-STF01-001-S06). The security test TC-STF01-001-S06 of AC-SEC-STF01-25-07 passes, and `@owasp A09 AC-SEC-STF01-25-07` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-001-BE-05 SignInScopeResolver

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/staff/src/services/sign-in-scope-resolver.service.ts` (new). Test file: `backend/libs/staff/src/services/sign-in-scope-resolver.service.spec.ts`. |
| Classes and methods | SignInScopeResolver: resolve |
| What to do | `resolve`:<br>1. Read the host through TenantResolverPort.resolveFromHost (LLD-EPIC-PLT-02); the platform host gives the platform console, a tenant host gives that tenant.<br>2. An unknown host throws the standard not-found answer; the tenant never comes from the body, path or query (AC-SEC-STF01-41-03). |
| Depends on | none (can start at once) |
| Test first | Cases TC-STF01-001-S02. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/libs/staff/src/services/sign-in-scope-resolver.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-STF01-001-S02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-001-BE-06 StaffCredentialChecker

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/staff/src/services/staff-credential-checker.service.ts` (new). Test file: `backend/libs/staff/src/services/staff-credential-checker.service.spec.ts`. |
| Classes and methods | StaffCredentialChecker: check |
| What to do | `check`:<br>1. Lower-case the e-mail and read the user from StaffUserRepository or PlatformStaffRepository.<br>2. When there is none, PasswordHasher.verifyDummy so the time is equal.<br>3. PasswordHasher.verify; PasswordHasher.needsRehash then rehash on success.<br>4. The password never reaches a log (MaskedLogger) or an audit entry. |
| Depends on | PasswordHasher.verify (LLD-EPIC-PLT-01, ST-PLT01-008-BE-02); StaffUserRepository (ST-STF01-001-BE-11); PlatformStaffRepository (ST-STF01-001-BE-12); MaskedLogger (LLD-EPIC-PLT-01, ST-PLT01-011-BE-03) |
| Test first | Cases TC-STF01-001-S01, TC-STF01-001-S05. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/libs/staff/src/services/staff-credential-checker.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-STF01-001-S01, TC-STF01-001-S05). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-001-BE-07 FirstStepProofService

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/staff/src/services/first-step-proof.service.ts` (new). Test file: `backend/libs/staff/src/services/first-step-proof.service.spec.ts`. |
| Classes and methods | FirstStepProofService: issue, consume |
| What to do | `issue`:<br>1. TokenFactory.create; store only TokenFactory.hashForStore in the cache with the proof seconds from StaffAuthConfig (CachePort.setIfAbsent).<br>2. Write the proof as a short-lived cookie (platform request R-2); the value is never logged.<br>`consume`:<br>1. Hash the cookie value and read it from the cache; refuse when absent, already used or older than the proof seconds.<br>2. Delete the entry in the same call so a second use fails (AC-SEC-STF01-41-02). |
| Depends on | TokenFactory.create (LLD-EPIC-PLT-01, ST-PLT01-008-BE-03); StaffAuthConfig (ST-STF01-001-BE-10); CachePort.setIfAbsent (LLD-EPIC-PLT-01, ST-PLT01-007-BE-05) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-STF01-001. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/libs/staff/src/services/first-step-proof.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-001-BE-08 StaffSessionIssuer

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/staff/src/services/staff-session-issuer.service.ts` (new). Test file: `backend/libs/staff/src/services/staff-session-issuer.service.spec.ts`. |
| Classes and methods | StaffSessionIssuer: issue |
| What to do | **Call SessionService, AccessTokenService** (LLD-EPIC-PLT-01) for control A01; do not rebuild it.<br>`issue`:<br>1. SessionService.issue with the staff audience, the role and the tenant read from the stored user (never from the request).<br>2. SessionCookieWriter.write (secure, http-only, same-site from SecurityConfig). |
| Depends on | SessionService.issue (LLD-EPIC-PLT-01, ST-PLT01-010-BE-02); SessionCookieWriter.write (LLD-EPIC-PLT-01, ST-PLT01-010-BE-07); AccessTokenService.issue (LLD-EPIC-PLT-01, ST-PLT01-010-BE-01); SecurityConfig (LLD-EPIC-PLT-01, ST-PLT01-014-BE-01) |
| Test first | Cases TC-STF01-001-S02, TC-STF01-001-S04. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/libs/staff/src/services/staff-session-issuer.service.ts` |
| OWASP | A01 · AC-SEC-STF01-41-03 · A staff token never opens a customer route and the other way round |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-STF01-001-S02, TC-STF01-001-S04). The security test TC-STF01-001-S02 of AC-SEC-STF01-41-03 passes, and `@owasp A01 AC-SEC-STF01-41-03` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-001-BE-09 PasswordAgePolicy

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/staff/src/policies/password-age.policy.ts` (new). Test file: `backend/libs/staff/src/policies/password-age.policy.spec.ts`. |
| Classes and methods | PasswordAgePolicy: isExpired |
| What to do | `isExpired`:<br>1. Take passwordChangedAt of the user and the maximum age from StaffAuthConfig (suggested 90 days, to confirm); expired when now is later than passwordChangedAt plus the age.<br>2. A user who has never changed the password counts from the creation or invitation-accept date; StaffSignInService.signIn sets passwordExpired and issues no session when this returns true. |
| Depends on | StaffAuthConfig (ST-STF01-001-BE-10); StaffSignInService.signIn (ST-STF01-001-BE-04) |
| Test first | Cases TC-STF01-001-S05. Unit test: each rule at its limit, one below and one above. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/libs/staff/src/policies/password-age.policy.ts` |
| Date rule | Compare dates and times only through the shared day helper; test with the clock at 23:00 local time and at the exact limit. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-STF01-001-S05). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-001-BE-10 StaffAuthConfig

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/config/staff-auth.ts` (new). Test file: `backend/config/staff-auth.spec.ts`. |
| Classes and methods | StaffAuthConfig: values |
| What to do | Per the LLD slice 1: values |
| Depends on | none (can start at once) |
| Test first | Unit test: values are read from settings, the defaults hold, a missing or bad value stops the start-up. No case id of its own: it carries US-STF01-001. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/config/staff-auth.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-001-BE-11 StaffUserRepository

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/staff/src/repositories/staff-user/contract.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/staff/src/repositories/staff-user/contract.spec.ts`. |
| Classes and methods | StaffUserRepository: findByEmail, findById, insert, setPassword, setRole, setStatus, listPage, lockAdministrators |
| What to do | `findByEmail`:<br>1. Read table staff_user by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, name, email (lower case, unique in the tenant), role_code, status (Invited, Active, Deactivated), password_hash, password_changed_at, version, created_by<br>`findById`:<br>1. Read table staff_user by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, name, email (lower case, unique in the tenant), role_code, status (Invited, Active, Deactivated), password_hash, password_changed_at, version, created_by<br>`insert`:<br>1. Insert the row(s) for table staff_user; tenant_id comes from TenantContext, never from the caller; return the stored row.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, name, email (lower case, unique in the tenant), role_code, status (Invited, Active, Deactivated), password_hash, password_changed_at, version, created_by<br>`setPassword`:<br>1. Change table staff_user with one conditional update (the WHERE clause holds the expected state), so that two callers at the same moment cannot both win; say how many rows changed.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, name, email (lower case, unique in the tenant), role_code, status (Invited, Active, Deactivated), password_hash, password_changed_at, version, created_by<br>`setRole`:<br>1. Change table staff_user with one conditional update (the WHERE clause holds the expected state), so that two callers at the same moment cannot both win; say how many rows changed.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, name, email (lower case, unique in the tenant), role_code, status (Invited, Active, Deactivated), password_hash, password_changed_at, version, created_by<br>`setStatus`:<br>1. Change table staff_user with one conditional update (the WHERE clause holds the expected state), so that two callers at the same moment cannot both win; say how many rows changed.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, name, email (lower case, unique in the tenant), role_code, status (Invited, Active, Deactivated), password_hash, password_changed_at, version, created_by<br>`listPage`:<br>1. Query table staff_user through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, name, email (lower case, unique in the tenant), role_code, status (Invited, Active, Deactivated), password_hash, password_changed_at, version, created_by<br>`lockAdministrators`:<br>1. Query table staff_user through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, name, email (lower case, unique in the tenant), role_code, status (Invited, Active, Deactivated), password_hash, password_changed_at, version, created_by |
| Depends on | BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); StaffUser (ST-STF01-001-BE-13) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-STF01-001. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/libs/staff/src/repositories/staff-user/contract.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-001-BE-12 PlatformStaffRepository

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/staff/src/repositories/platform-staff/contract.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/staff/src/repositories/platform-staff/contract.spec.ts`. |
| Classes and methods | PlatformStaffRepository: findByEmail, findById, setPassword |
| What to do | `findByEmail`:<br>1. Read table platform_staff by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, name, email, password_hash, password_changed_at, status<br>`findById`:<br>1. Read table platform_staff by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, name, email, password_hash, password_changed_at, status<br>`setPassword`:<br>1. Change table platform_staff with one conditional update (the WHERE clause holds the expected state), so that two callers at the same moment cannot both win; say how many rows changed.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, name, email, password_hash, password_changed_at, status |
| Depends on | BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); PlatformStaff (ST-STF01-001-BE-14) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-STF01-001. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/libs/staff/src/repositories/platform-staff/contract.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-001-BE-13 StaffUser

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/staff/src/models/staff-user.model.ts` (new). Test file: `backend/libs/staff/src/models/staff-user.model.spec.ts`. |
| Classes and methods | StaffUser: (model, extends BaseModel) |
| What to do | 1. LLD says: (model, extends BaseModel)<br>2. Table staff_user: id, tenant_id, name, email (lower case, unique in the tenant), role_code, status (Invited, Active, Deactivated), password_hash, password_changed_at, version, created_by<br>3. Rule: T1; the hash comes from PasswordHasher; one e-mail once per tenant |
| Depends on | BaseModel (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); PasswordHasher (LLD-EPIC-PLT-01, ST-PLT01-008-BE-02) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-STF01-001. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/libs/staff/src/models/staff-user.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-001-BE-14 PlatformStaff

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/staff/src/models/platform-staff.model.ts` (new). Test file: `backend/libs/staff/src/models/platform-staff.model.spec.ts`. |
| Classes and methods | PlatformStaff: (model, no tenant) |
| What to do | 1. LLD says: (model, no tenant)<br>2. Table platform_staff: id, name, email, password_hash, password_changed_at, status<br>3. Rule: No tenant_id (T1); only platform administrators |
| Depends on | none (can start at once) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-STF01-001. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/libs/staff/src/models/platform-staff.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-001-BE-15 CreateStaffUserMigration

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/migrations/YYYYMMDDHHmm_create_staff_user.ts` (new). |
| Classes and methods | CreateStaffUserMigration: up, down |
| What to do | `up`:<br>1. Create table staff_user with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>2. Columns of staff_user: id, tenant_id, name, email (lower case, unique in the tenant), role_code, status (Invited, Active, Deactivated), password_hash, password_changed_at, version, created_by<br>3. Create table platform_staff with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>4. Columns of platform_staff: id, name, email, password_hash, password_changed_at, status<br>`down`: Drop staff_user, platform_staff in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-STF01-001. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_staff_user.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-001-BE-16 CreatePlatformStaffMigration

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/migrations/YYYYMMDDHHmm_create_platform_staff.ts` (new). |
| Classes and methods | CreatePlatformStaffMigration: up, down |
| What to do | `up`:<br>1. Create table staff_user with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>2. Columns of staff_user: id, tenant_id, name, email (lower case, unique in the tenant), role_code, status (Invited, Active, Deactivated), password_hash, password_changed_at, version, created_by<br>3. Create table platform_staff with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>4. Columns of platform_staff: id, name, email, password_hash, password_changed_at, status<br>`down`: Drop staff_user, platform_staff in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-STF01-001. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_platform_staff.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-001-BE-17 CredentialsInvalidException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/staff/src/errors/credentials-invalid.exception.ts` (new). Test file: `backend/libs/staff/src/errors/credentials-invalid.exception.spec.ts`. |
| Classes and methods | CredentialsInvalidException: (401 CREDENTIALS_INVALID) |
| What to do | 1. LLD says: (401 CREDENTIALS_INVALID)<br>2. Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Cases TC-STF01-001-S01. Unit test: the error body holds the standard code and message and no personal data. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/libs/staff/src/errors/credentials-invalid.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-STF01-001-S01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-001-BE-18 TenantSuspendedException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/staff/src/errors/tenant-suspended.exception.ts` (new). Test file: `backend/libs/staff/src/errors/tenant-suspended.exception.spec.ts`. |
| Classes and methods | TenantSuspendedException: (403 TENANT_SUSPENDED) |
| What to do | 1. LLD says: (403 TENANT_SUSPENDED)<br>2. Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-STF01-001. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/libs/staff/src/errors/tenant-suspended.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-STF01-001-BE-01 | AC-US-STF01-001-01, AC-US-STF01-001-02, {blue}AC-US-STF01-001-03, AC-US-STF01-001-04, AC-US-STF01-001-05, {blue}AC-US-STF01-001-06, {blue}AC-US-STF01-001-07, AC-US-STF01-001-08, AC-US-STF01-001-09, AC-US-STF01-001-10, AC-US-STF01-001-13 | TC-STF01-001-P01, TC-STF01-001-P02, TC-STF01-001-P03, TC-STF01-001-P04, TC-STF01-001-P05, TC-STF01-001-P06, TC-STF01-001-P07, TC-STF01-001-P08, TC-STF01-001-P09, TC-STF01-001-S01, TC-STF01-001-S04, TC-STF01-001-C01 | `backend/apps/admin-api/src/controllers/staff/staff-sign-in.controller.ts` | section 6, slice 1 |
| ST-STF01-001-BE-02 | AC-US-STF01-001-10 | TC-STF01-001-S01 | `backend/apps/admin-api/src/dtos/staff/sign-in.dto.ts` | section 6, slice 1 |
| ST-STF01-001-BE-03 | AC-US-STF01-001-13 | TC-STF01-001-S04 | `backend/apps/admin-api/src/transformer/staff-sign-in-result.transformer.ts` | section 6, slice 1 |
| ST-STF01-001-BE-04 | AC-US-STF01-001-01, AC-US-STF01-001-02, {blue}AC-US-STF01-001-03, AC-US-STF01-001-04, AC-US-STF01-001-05, {blue}AC-US-STF01-001-06, {blue}AC-US-STF01-001-07, AC-US-STF01-001-08, AC-US-STF01-001-09, AC-US-STF01-001-10, AC-US-STF01-001-12, AC-US-STF01-001-15 | TC-STF01-001-J01, TC-STF01-001-J02, TC-STF01-001-J03, TC-STF01-001-J04, TC-STF01-001-J05, TC-STF01-001-J06, TC-STF01-001-J07, TC-STF01-001-J08, TC-STF01-001-J09, TC-STF01-001-S01, TC-STF01-001-S03, TC-STF01-001-S06 | `backend/libs/staff/src/services/staff-sign-in.service.ts` | section 6, slice 1 |
| ST-STF01-001-BE-05 | AC-US-STF01-001-11 | TC-STF01-001-S02 | `backend/libs/staff/src/services/sign-in-scope-resolver.service.ts` | section 6, slice 1 |
| ST-STF01-001-BE-06 | AC-US-STF01-001-10, AC-US-STF01-001-14 | TC-STF01-001-S01, TC-STF01-001-S05 | `backend/libs/staff/src/services/staff-credential-checker.service.ts` | section 6, slice 1 |
| ST-STF01-001-BE-07 | - | - | `backend/libs/staff/src/services/first-step-proof.service.ts` | section 6, slice 1 |
| ST-STF01-001-BE-08 | AC-US-STF01-001-11, AC-US-STF01-001-13 | TC-STF01-001-S02, TC-STF01-001-S04 | `backend/libs/staff/src/services/staff-session-issuer.service.ts` | section 6, slice 1 |
| ST-STF01-001-BE-09 | AC-US-STF01-001-14 | TC-STF01-001-S05 | `backend/libs/staff/src/policies/password-age.policy.ts` | section 6, slice 1 |
| ST-STF01-001-BE-10 | - | - | `backend/config/staff-auth.ts` | section 6, slice 1 |
| ST-STF01-001-BE-11 | - | - | `backend/libs/staff/src/repositories/staff-user/contract.ts` | section 6, slice 1 |
| ST-STF01-001-BE-12 | - | - | `backend/libs/staff/src/repositories/platform-staff/contract.ts` | section 6, slice 1 |
| ST-STF01-001-BE-13 | - | - | `backend/libs/staff/src/models/staff-user.model.ts` | section 6, slice 1 |
| ST-STF01-001-BE-14 | - | - | `backend/libs/staff/src/models/platform-staff.model.ts` | section 6, slice 1 |
| ST-STF01-001-BE-15 | - | - | `backend/migrations/YYYYMMDDHHmm_create_staff_user.ts` | section 6, slice 1 |
| ST-STF01-001-BE-16 | - | - | `backend/migrations/YYYYMMDDHHmm_create_platform_staff.ts` | section 6, slice 1 |
| ST-STF01-001-BE-17 | AC-US-STF01-001-10 | TC-STF01-001-S01 | `backend/libs/staff/src/errors/credentials-invalid.exception.ts` | section 6, slice 1 |
| ST-STF01-001-BE-18 | - | - | `backend/libs/staff/src/errors/tenant-suspended.exception.ts` | section 6, slice 1 |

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
| P-9 | Does a Tenant Administrator need the second step (stories: 'if the owner confirms') | {blue}Roles that need it come from StaffAuthConfig.secondStepRoles; Platform Administrator only for now{/blue} | open |
| P-11 | Invitation (7 days) and reset (24 hours) validity and password age are in StaffAuthConfig, not SecurityConfig | {blue}Keep staff numbers in config/staff-auth.ts; move to SecurityConfig if other epics need them{/blue} | open |
| TBD-STF01-02 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-STF-01-staff-signin-roles-v0.1.md, the story and the pseudo-code. |
