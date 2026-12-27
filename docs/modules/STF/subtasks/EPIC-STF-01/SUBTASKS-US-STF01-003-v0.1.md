# Sub-tasks · US-STF01-003 Session upkeep: renew, sign out and who am I (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-STF01-003** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-STF01-003 Session upkeep: renew, sign out and who am I (phase 1) |
| Epic | EPIC-STF-01 (Staff sign-in, roles and permissions) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-STF-01-staff-signin-roles-v0.1.md, slice 3; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 4 |
| Acceptance criteria | 4 (1 security) |
| Contracts | API-STA-03, API-STA-04, API-STA-08 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-STF01-003-01 | AC-STF01-41-10 | Given a valid session, when the person calls API-STA-08 (who am I), then the answer gives the role and only the menu items the Platform Administrator role may see (Tenants, Models and avatar, Limits and usage). | TC-STF01-003-J01 | TC-STF01-003-P01 | ST-STF01-003-BE-01, ST-STF01-003-BE-04 |
| AC-US-STF01-003-02 | AC-STF01-25-14 | Given a signed-in Content Owner, when they call API-STA-08, then the answer lists only the menu items of that role (lessons, quiz questions, approved answers, assistant answers to review). | TC-STF01-003-J02 | TC-STF01-003-P02 | ST-STF01-003-BE-01, ST-STF01-003-BE-04 |
| AC-US-STF01-003-03 | AC-STF01-X-04 | Given a refresh value used twice, when the second use arrives, then it is refused and the whole session family ends (API-STA-03). | TC-STF01-003-J03 | TC-STF01-003-P03 | ST-STF01-003-BE-01, ST-STF01-003-BE-04 |
| AC-US-STF01-003-04 | AC-SEC-STF01-41-06 | Given a sign-out or an idle session, when the next request arrives, then it is refused and the session is revoked on the server (API-STA-04). | TC-STF01-003-S01 (security) | - | ST-STF01-003-BE-01, ST-STF01-003-BE-04 |

| Contract | Contract check | Card |
|---|---|---|
| API-STA-03 | TC-STF01-003-C03 | ST-STF01-003-BE-01 |
| API-STA-04 | TC-STF01-003-C04 | ST-STF01-003-BE-01 |
| API-STA-08 | TC-STF01-003-C08 | ST-STF01-003-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| RefreshRotation | ST-PLT01-010-BE-03 | ST-STF01-003-BE-04 |
| ResponseMapper | ST-PLT01-011-BE-04 | ST-STF01-003-BE-03 |
| SecurityConfig | ST-PLT01-014-BE-01 | ST-STF01-003-BE-04 |
| SessionCookieWriter | ST-PLT01-010-BE-07 | ST-STF01-003-BE-04 |
| SessionEnd | ST-PLT01-010-BE-06 | ST-STF01-003-BE-04 |
| SessionGuard | ST-PLT01-010-BE-08 | ST-STF01-003-BE-04 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-STF01-003-BE-02 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| StaffUserRepository | ST-STF01-001-BE-11 | ST-STF01-003-BE-04 |
| PlatformStaffRepository | ST-STF01-001-BE-12 | ST-STF01-003-BE-04 |
| RoleCatalogue | ST-STF01-009-BE-01 | ST-STF01-003-BE-04 |

## 4. Work order (test first)

Start with card ST-STF01-003-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-STF01-003-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-STF01-003-BE-04 | TC-STF01-003-J01, TC-STF01-003-J02, TC-STF01-003-J03, TC-STF01-003-S01 | StaffSessionService: renew, signOut, whoAmI |
| 2 | ST-STF01-003-BE-02 | supporting unit test | MeResultDto: (result class: user, role, menu items) |
| 3 | ST-STF01-003-BE-03 | supporting unit test | MeTransformer: toResult |
| 4 | ST-STF01-003-BE-01 | TC-STF01-003-P01, TC-STF01-003-P02, TC-STF01-003-P03, TC-STF01-003-S01, TC-STF01-003-C03, TC-STF01-003-C04, TC-STF01-003-C08 | StaffSessionController: refresh, signOut, me |

## 5. The sub-tasks

### ST-STF01-003-BE-01 StaffSessionController

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/controllers/staff/staff-session.controller.ts` (new). Test file: `backend/apps/admin-api/src/controllers/staff/staff-session.controller.spec.ts`. |
| Classes and methods | StaffSessionController: refresh, signOut, me |
| What to do | `refresh`:<br>1. Route: POST /api/admin/v1/auth/token/refresh (contract API-STA-03).<br>2. Refusals the contract names: 401 UNAUTHORIZED; 403 FORBIDDEN; 429 RATE_LIMITED.<br>3. Call the service of the story; do no work here.<br>`signOut`:<br>1. Route: POST /api/admin/v1/auth/token/refresh (contract API-STA-03).<br>2. Refusals the contract names: 401 UNAUTHORIZED; 403 FORBIDDEN; 429 RATE_LIMITED.<br>3. Call the service of the story; do no work here.<br>`me`:<br>1. Route: POST /api/admin/v1/auth/token/refresh (contract API-STA-03).<br>2. Refusals the contract names: 401 UNAUTHORIZED; 403 FORBIDDEN; 429 RATE_LIMITED.<br>3. Call the service of the story; do no work here.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | MeResultDto (ST-STF01-003-BE-02); MeTransformer (ST-STF01-003-BE-03) |
| Test first | Cases TC-STF01-003-C03, TC-STF01-003-C04, TC-STF01-003-C08, TC-STF01-003-P01, TC-STF01-003-P02, TC-STF01-003-P03, TC-STF01-003-S01. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/apps/admin-api/src/controllers/staff/staff-session.controller.ts` |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-STF01-003-C03, TC-STF01-003-C04, TC-STF01-003-C08, TC-STF01-003-P01, TC-STF01-003-P02, TC-STF01-003-P03, TC-STF01-003-S01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-003-BE-02 MeResultDto

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/admin-api/src/dtos/staff/me.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/staff/me.dto.spec.ts`. |
| Classes and methods | MeResultDto: (result class: user, role, menu items) |
| What to do | 1. LLD says: (result class: user, role, menu items)<br>2. The fields of API-STA-08 (name, type, required, rule):<br>3. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-STF01-003. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/apps/admin-api/src/dtos/staff/me.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-003-BE-03 MeTransformer

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/apps/admin-api/src/transformer/me.transformer.ts` (new). Test file: `backend/apps/admin-api/src/transformer/me.transformer.spec.ts`. |
| Classes and methods | MeTransformer: toResult |
| What to do | `toResult`:<br>1. Return only what the contract answers: 200 {data:{userId, name, email, role, tenant:{name, logo}, menu:[item], mustChangePassword}} (suggested shape)<br>2. Leave out every secret and every personal field (ResponseMapper rules); no stored value is copied as it is. |
| Depends on | ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) |
| Test first | Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. No case id of its own: it carries US-STF01-003. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/apps/admin-api/src/transformer/me.transformer.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-003-BE-04 StaffSessionService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/staff/src/services/staff-session.service.ts` (new). Test file: `backend/libs/staff/src/services/staff-session.service.spec.ts`. |
| Classes and methods | StaffSessionService: renew, signOut, whoAmI |
| What to do | **Call SessionEnd** (LLD-EPIC-PLT-01, ST-PLT01-010-BE-06) for control A07; do not rebuild it.<br>`renew`:<br>1. RefreshRotation.rotate (row lock, a used value ends the whole family).<br>2. SessionCookieWriter.write for the new pair.<br>3. A staff token that fails the audience is refused by SessionGuard before this point.<br>`signOut`:<br>1. SessionEnd.end(target, 'sign-out'): revoke on the server, remove from the active list, audit.<br>2. SessionCookieWriter.clear.<br>3. A repeat gives the same answer. The idle limit is checked by SessionGuard on every request (SecurityConfig.session) and ends the session with the same function.<br>`whoAmI`:<br>1. Read the user from the token subject (StaffUserRepository.findById or PlatformStaffRepository.findById).<br>2. RoleCatalogue.menuFor(role).<br>3. MeTransformer.toResult. The menu is a convenience; every route is checked again on the server. |
| Depends on | RefreshRotation.rotate (LLD-EPIC-PLT-01, ST-PLT01-010-BE-03); SessionCookieWriter.write (LLD-EPIC-PLT-01, ST-PLT01-010-BE-07); SessionEnd.end (LLD-EPIC-PLT-01, ST-PLT01-010-BE-06); SessionGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-010-BE-08); RoleCatalogue.menuFor (ST-STF01-009-BE-01); SecurityConfig.session (LLD-EPIC-PLT-01, ST-PLT01-014-BE-01); StaffUserRepository.findById (ST-STF01-001-BE-11); PlatformStaffRepository.findById (ST-STF01-001-BE-12); MeTransformer.toResult (ST-STF01-003-BE-03) |
| Test first | Cases TC-STF01-003-J01, TC-STF01-003-J02, TC-STF01-003-J03, TC-STF01-003-S01. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/libs/staff/src/services/staff-session.service.ts` |
| OWASP | A07 · AC-SEC-STF01-41-06 · Sign-out and idle end the session on the server |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-STF01-003-J01, TC-STF01-003-J02, TC-STF01-003-J03, TC-STF01-003-S01). The security test TC-STF01-003-S01 of AC-SEC-STF01-41-06 passes, and `@owasp A07 AC-SEC-STF01-41-06` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-STF01-003-BE-01 | AC-US-STF01-003-01, AC-US-STF01-003-02, AC-US-STF01-003-03, AC-US-STF01-003-04 | TC-STF01-003-P01, TC-STF01-003-P02, TC-STF01-003-P03, TC-STF01-003-S01, TC-STF01-003-C03, TC-STF01-003-C04, TC-STF01-003-C08 | `backend/apps/admin-api/src/controllers/staff/staff-session.controller.ts` | section 6, slice 3 |
| ST-STF01-003-BE-02 | - | - | `backend/apps/admin-api/src/dtos/staff/me.dto.ts` | section 6, slice 3 |
| ST-STF01-003-BE-03 | - | - | `backend/apps/admin-api/src/transformer/me.transformer.ts` | section 6, slice 3 |
| ST-STF01-003-BE-04 | AC-US-STF01-003-01, AC-US-STF01-003-02, AC-US-STF01-003-03, AC-US-STF01-003-04 | TC-STF01-003-J01, TC-STF01-003-J02, TC-STF01-003-J03, TC-STF01-003-S01 | `backend/libs/staff/src/services/staff-session.service.ts` | section 6, slice 3 |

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
