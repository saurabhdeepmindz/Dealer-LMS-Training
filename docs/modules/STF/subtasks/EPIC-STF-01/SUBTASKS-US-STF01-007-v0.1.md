# Sub-tasks · US-STF01-007 Tenant administrator reads the user list and the roles (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-STF01-007** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-STF01-007 Tenant administrator reads the user list and the roles (phase 1) |
| Epic | EPIC-STF-01 (Staff sign-in, roles and permissions) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-STF-01-staff-signin-roles-v0.1.md, slice 7; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 4 |
| Acceptance criteria | 5 (2 security) |
| Contracts | API-ACC-01, API-ACC-07 |
| Items decided later (TBD) | TBD-STF01-06 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-STF01-007-01 | AC-STF01-39-01 | Given a Tenant Administrator, when they open Users and roles, then API-ACC-01 returns only the staff of their own tenant with name, e-mail, role and status (Active or Invited), with the count. | TC-STF01-007-J01 | TC-STF01-007-P01 | ST-STF01-007-BE-01, ST-STF01-007-BE-04 |
| AC-US-STF01-007-02 | AC-STF01-39-03 | Given a Content Owner, when they call any users route, then the API refuses with the permission error. | TC-STF01-007-J02 | TC-STF01-007-P02 | ST-STF01-007-BE-01, ST-STF01-007-BE-04 |
| AC-US-STF01-007-03 | AC-STF01-39-17 | Given the roles of the platform, when API-ACC-07 is called, then it returns the roles Platform Administrator, Tenant Administrator, Content Owner, Dealer Administrator and Dealer Staff with their permissions as in the role table of HLD v3, limited to the roles the caller may assign. | TC-STF01-007-J03 | TC-STF01-007-P03 | ST-STF01-007-BE-01, ST-STF01-007-BE-04 |
| AC-US-STF01-007-04 | AC-SEC-STF01-39-01 | Given a button hidden for a role, when the same action is called directly on the API as that role, then it is refused. | TC-STF01-007-S01 (security) | - | ST-STF01-007-BE-01, ST-STF01-007-BE-02 |
| AC-US-STF01-007-05 | AC-SEC-STF01-39-09 | Given the user list, when names and e-mails are returned, then they go only to the tenant's own administrators and are masked in logs. | TC-STF01-007-S02 (security) | - | ST-STF01-007-BE-03, ST-STF01-007-BE-04 |

| Contract | Contract check | Card |
|---|---|---|
| API-ACC-01 | TC-STF01-007-C01 | ST-STF01-007-BE-01 |
| API-ACC-07 | TC-STF01-007-C07 | ST-STF01-007-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| LogMasker | ST-PLT01-011-BE-02 | ST-STF01-007-BE-03 |
| RequestLimitsPolicy | ST-PLT01-007-BE-03 | ST-STF01-007-BE-04 |
| ResponseMapper | ST-PLT01-011-BE-04 | ST-STF01-007-BE-03 |
| SearchTerm | ST-PLT01-002-BE-05 | ST-STF01-007-BE-04 |
| SortFilterWhitelist | ST-PLT01-002-BE-02 | ST-STF01-007-BE-04 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-STF01-007-BE-02 |
| TenantContext | ST-PLT01-001-BE-09 | ST-STF01-007-BE-04 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| StaffUserRepository | ST-STF01-001-BE-11 | ST-STF01-007-BE-04 |
| InvitationRepository | ST-STF01-005-BE-05 | ST-STF01-007-BE-04 |
| RoleCatalogue | ST-STF01-009-BE-01 | ST-STF01-007-BE-04 |

## 4. Work order (test first)

Start with card ST-STF01-007-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-STF01-007-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-STF01-007-BE-04 | TC-STF01-007-J01, TC-STF01-007-J02, TC-STF01-007-J03, TC-STF01-007-S02 | UserListService: list, roles |
| 2 | ST-STF01-007-BE-02 | TC-STF01-007-S01 | ListUsersQueryDto: (query class with page, sort, filter; result class) |
| 3 | ST-STF01-007-BE-03 | TC-STF01-007-S02 | UserListTransformer: toPage, toRoles |
| 4 | ST-STF01-007-BE-01 | TC-STF01-007-P01, TC-STF01-007-P02, TC-STF01-007-P03, TC-STF01-007-S01, TC-STF01-007-C01, TC-STF01-007-C07 | UserListController: list, roles |

## 5. The sub-tasks

### ST-STF01-007-BE-01 UserListController

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/controllers/staff/user-list.controller.ts` (new). Test file: `backend/apps/admin-api/src/controllers/staff/user-list.controller.spec.ts`. |
| Classes and methods | UserListController: list, roles |
| What to do | `list`:<br>1. Route: GET /api/admin/v1/users (contract API-ACC-01).<br>2. Refusals the contract names: 403 FORBIDDEN; 401 UNAUTHORIZED; 422 VALIDATION_FAILED; 429 RATE_LIMITED.<br>3. Call the service of the story; do no work here.<br>`roles`:<br>1. Route: GET /api/admin/v1/users (contract API-ACC-01).<br>2. Refusals the contract names: 403 FORBIDDEN; 401 UNAUTHORIZED; 422 VALIDATION_FAILED; 429 RATE_LIMITED.<br>3. Call the service of the story; do no work here.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | ListUsersQueryDto (ST-STF01-007-BE-02); UserListTransformer (ST-STF01-007-BE-03) |
| Test first | Cases TC-STF01-007-C01, TC-STF01-007-C07, TC-STF01-007-P01, TC-STF01-007-P02, TC-STF01-007-P03, TC-STF01-007-S01. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/apps/admin-api/src/controllers/staff/user-list.controller.ts` |
| OWASP | A01 · AC-SEC-STF01-39-01 · Also proved here, built in another card: AC-SEC-STF01-39-01 A hidden button is still refused when the API is called directly as that role (built in ST-STF01-009-BE-09, Reuse RbacMatrix, RouteGuard (LLD-EPIC-PLT-01)) |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-STF01-007-C01, TC-STF01-007-C07, TC-STF01-007-P01, TC-STF01-007-P02, TC-STF01-007-P03, TC-STF01-007-S01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-007-BE-02 ListUsersQueryDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/dtos/staff/list-users.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/staff/list-users.dto.spec.ts`. |
| Classes and methods | ListUsersQueryDto: (query class with page, sort, filter; result class) |
| What to do | 1. LLD says: (query class with page, sort, filter; result class)<br>2. The fields of API-ACC-01 (name, type, required, rule):<br>3. field limit (query) : integer 1 to 100 : required no : Default 20<br>4. field cursor (query) : string : required no : From the last page<br>5. field search (query) : string up to 80 : required no : Name or e-mail, plain text<br>6. field role (query) : tenant_administrator / content_owner : required no : On the allowed list only<br>7. field status (query) : invited / active / deactivated : required no : On the allowed list only<br>8. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Cases TC-STF01-007-S01. Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/apps/admin-api/src/dtos/staff/list-users.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-STF01-007-S01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-007-BE-03 UserListTransformer

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/admin-api/src/transformer/user-list.transformer.ts` (new). Test file: `backend/apps/admin-api/src/transformer/user-list.transformer.spec.ts`. |
| Classes and methods | UserListTransformer: toPage, toRoles |
| What to do | **Call ResponseMapper, LogMasker** (LLD-EPIC-PLT-01) for control A02; do not rebuild it.<br>`toPage`: Shape only the fields of the contract (no password hash, no secret); e-mail and name go only to the tenant's own administrators (route permission) and are masked in logs (LogMasker).<br>`toRoles`:<br>1. Return only what the contract answers: 200 {data:[{userId, name, email, role, status, invitationExpired, isYou}], meta:{total, nextCursor}} (suggested shape); only the caller's own tenant<br>2. Leave out every secret and every personal field (ResponseMapper rules); no stored value is copied as it is. |
| Depends on | ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04); LogMasker.mask (LLD-EPIC-PLT-01, ST-PLT01-011-BE-02) |
| Test first | Cases TC-STF01-007-S02. Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/apps/admin-api/src/transformer/user-list.transformer.ts` |
| OWASP | A02 · AC-SEC-STF01-39-09 · User names and e-mails go only to the tenant's own administrators and are masked in logs |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-STF01-007-S02). The security test TC-STF01-007-S02 of AC-SEC-STF01-39-09 passes, and `@owasp A02 AC-SEC-STF01-39-09` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-007-BE-04 UserListService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/staff/src/services/user-list.service.ts` (new). Test file: `backend/libs/staff/src/services/user-list.service.spec.ts`. |
| Classes and methods | UserListService: list, roles |
| What to do | `list`:<br>1. Read the tenant from TenantContext.requireTenant (never from the request).<br>2. SortFilterWhitelist.assertSort and assertFilter, RequestLimitsPolicy.assertWithin(pageSize); search text through SearchTerm.toLikePattern.<br>3. StaffUserRepository.listPage (cursor, total).<br>4. Mark the caller's row and expired invitations (InvitationRepository).<br>5. Return through UserListTransformer.<br>`roles`: RoleCatalogue.assignableBy(callerRole) marks the roles the caller may give; the answer holds code, plain description and the flag. |
| Depends on | TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); SortFilterWhitelist.assertSort (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02); RequestLimitsPolicy.assertWithin (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03); SearchTerm.toLikePattern (LLD-EPIC-PLT-01, ST-PLT01-002-BE-05); StaffUserRepository.listPage (ST-STF01-001-BE-11); RoleCatalogue.assignableBy (ST-STF01-009-BE-01); InvitationRepository (ST-STF01-005-BE-05); UserListTransformer (ST-STF01-007-BE-03) |
| Test first | Cases TC-STF01-007-J01, TC-STF01-007-J02, TC-STF01-007-J03, TC-STF01-007-S02. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/libs/staff/src/services/user-list.service.ts` |
| Date rule | Compare dates and times only through the shared day helper; test with the clock at 23:00 local time and at the exact limit. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-STF01-007-J01, TC-STF01-007-J02, TC-STF01-007-J03, TC-STF01-007-S02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-STF01-007-BE-01 | AC-US-STF01-007-01, AC-US-STF01-007-02, AC-US-STF01-007-03, AC-US-STF01-007-04 | TC-STF01-007-P01, TC-STF01-007-P02, TC-STF01-007-P03, TC-STF01-007-S01, TC-STF01-007-C01, TC-STF01-007-C07 | `backend/apps/admin-api/src/controllers/staff/user-list.controller.ts` | section 6, slice 7 |
| ST-STF01-007-BE-02 | AC-US-STF01-007-04 | TC-STF01-007-S01 | `backend/apps/admin-api/src/dtos/staff/list-users.dto.ts` | section 6, slice 7 |
| ST-STF01-007-BE-03 | AC-US-STF01-007-05 | TC-STF01-007-S02 | `backend/apps/admin-api/src/transformer/user-list.transformer.ts` | section 6, slice 7 |
| ST-STF01-007-BE-04 | AC-US-STF01-007-01, AC-US-STF01-007-02, AC-US-STF01-007-03, AC-US-STF01-007-05 | TC-STF01-007-J01, TC-STF01-007-J02, TC-STF01-007-J03, TC-STF01-007-S02 | `backend/libs/staff/src/services/user-list.service.ts` | section 6, slice 7 |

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
| TBD-STF01-06 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-STF-01-staff-signin-roles-v0.1.md, the story and the pseudo-code. |
