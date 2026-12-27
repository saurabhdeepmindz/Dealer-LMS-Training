# Sub-tasks · US-STF01-014 Tenant administrator sees the staff of the tenant and what each role can do (phase 2)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-STF01-014** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-STF01-014 Tenant administrator sees the staff of the tenant and what each role can do (phase 2) |
| Epic | EPIC-STF-01 (Staff sign-in, roles and permissions) |
| Layer | Front end |
| Story size | Medium |
| Built from | LLD-EPIC-STF-01-staff-signin-roles-v0.1.md, slice 14; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 6 |
| Acceptance criteria | 6 (1 security) |
| Contracts | API-ACC-01, API-ACC-07, API-STA-08 |
| Items decided later (TBD) | TBD-STF01-06 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an end-to-end test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-STF01-014-01 | AC-STF01-39-02 | Given the page, when it opens, then the signed-in person is marked '(you)' and a box 'What each role can do' lists Tenant administrator and Content owner with a plain description from API-ACC-07. | TC-STF01-014-J01 | TC-STF01-014-E01 | ST-STF01-014-FE-01 |
| AC-US-STF01-014-02 | AC-STF01-39-01 | Given a Tenant Administrator, when they open Users and roles, then the table shows Name, Email, Role and Status (Active or Invited), with the count in the heading 'Users (n)'. | TC-STF01-014-J02 | TC-STF01-014-E02 | ST-STF01-014-FE-01 |
| AC-US-STF01-014-03 | AC-STF01-39-03 | Given a Content Owner, when they sign in, then the menu item Users and roles is not shown. | TC-STF01-014-J03 | TC-STF01-014-E03 | ST-STF01-014-FE-01 |
| AC-US-STF01-014-04 | AC-STF01-39-08 | Given an invitation past its validity, when the list shows it, then the page shows the notice 'An invitation has expired' and offers 'Send a new invitation' on that row. | TC-STF01-014-J04 | TC-STF01-014-E04 | ST-STF01-014-FE-01 |
| AC-US-STF01-014-05 | AC-STF01-39-15 | Given only one Tenant Administrator left, when the page opens, then it shows the notice 'Only one tenant administrator left', names the person, and switches off Remove and Change role for that row until a second administrator is added. | TC-STF01-014-J05 | TC-STF01-014-E05 | ST-STF01-014-FE-01 |
| AC-US-STF01-014-06 | AC-SEC-STF01-39-04 | Given a name or e-mail with hostile strings or markup, when it is shown in the table, then it is treated as plain text and nothing runs. | TC-STF01-014-S01 (security) | - | ST-STF01-014-FE-02 |

| Contract | Contract check | Card |
|---|---|---|
| API-ACC-01 | TC-STF01-014-C01 | ST-STF01-014-FE-01 |
| API-ACC-07 | TC-STF01-014-C07 | ST-STF01-014-FE-01 |
| API-STA-08 | TC-STF01-014-C08 | ST-STF01-014-FE-01 |

The UX cases (one per state of the screen, at 390 px and 1440 px, English and Hindi) are owned by card ST-STF01-014-FE-01:

| UX case | Screen and state | HF page |
|---|---|---|
| UX-TEN-39-main | TEN-39 main view | HF-TEN-39-users-and-roles.html |
| UX-TEN-39-invitation-expired | TEN-39 invitation expired | HF-TEN-39-users-and-roles.html#invitation-expired |
| UX-TEN-39-only-one-administrator-left | TEN-39 only one administrator left | HF-TEN-39-users-and-roles.html#only-one-administrator-left |
| UX-TEN-39-invite-user | TEN-39 invite user | HF-TEN-39-users-and-roles.html#invite-user |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| OutputEncoder | ST-PLT01-003-FE-01 | ST-STF01-014-FE-01, ST-STF01-014-FE-02, ST-STF01-014-FE-03 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| InviteUserPanel | ST-STF01-015-FE-01 | ST-STF01-014-FE-01 |

## 4. Work order (test first)

Start with card ST-STF01-014-FE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-STF01-014-FE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-STF01-014-FE-05 | supporting unit test | UsersApi: list, roles, invite, resend, changeRole, deactivate, reactivate |
| 2 | ST-STF01-014-FE-04 | supporting unit test | useUsers: list, roles |
| 3 | ST-STF01-014-FE-01 | TC-STF01-014-E01, TC-STF01-014-J01, TC-STF01-014-E02, TC-STF01-014-J02, TC-STF01-014-E03, TC-STF01-014-J03, TC-STF01-014-E04, TC-STF01-014-J04, TC-STF01-014-E05, TC-STF01-014-J05, TC-STF01-014-C01, TC-STF01-014-C07, TC-STF01-014-C08 | UsersRolesPage: render |
| 4 | ST-STF01-014-FE-02 | TC-STF01-014-S01 | UserTable: render |
| 5 | ST-STF01-014-FE-03 | supporting unit test | RoleHelpCard: render |
| 6 | ST-STF01-014-FE-06 | supporting unit test | UsersRolesRoute: default export |

## 5. The sub-tasks

### ST-STF01-014-FE-01 UsersRolesPage

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/staff/components/UsersRolesPage/UsersRolesPage.tsx` (new). Test file: `frontend/src/features/staff/components/UsersRolesPage/UsersRolesPage.test.tsx`. |
| Classes and methods | UsersRolesPage: render |
| What to do | `render`:<br>1. Draw the page head with the Invite user button (opens InviteUserPanel), the UserTable, the warning when a row is expired and RoleHelpCard.<br>2. Data from useUsers; server texts through OutputEncoder.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | InviteUserPanel (ST-STF01-015-FE-01); UserTable (ST-STF01-014-FE-02); RoleHelpCard (ST-STF01-014-FE-03); OutputEncoder (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) |
| Test first | Cases TC-STF01-014-C01, TC-STF01-014-C07, TC-STF01-014-C08, TC-STF01-014-E01, TC-STF01-014-E02, TC-STF01-014-E03, TC-STF01-014-E04, TC-STF01-014-E05, TC-STF01-014-J01, TC-STF01-014-J02, TC-STF01-014-J03, TC-STF01-014-J04, TC-STF01-014-J05. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/frontend/src/features/staff/components/UsersRolesPage/UsersRolesPage.tsx` |
| HF reference | HF-TEN-39-users-and-roles.html; states main, invitation-expired, only-one-administrator-left, invite-user; blocks Page head with title, line and Invite user button; Alert warning 'An invitation has expired'; UX cases UX-TEN-39-main, UX-TEN-39-invitation-expired, UX-TEN-39-only-one-administrator-left, UX-TEN-39-invite-user |
| Date rule | Compare dates and times only through the shared day helper; test with the clock at 23:00 local time and at the exact limit. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-STF01-014-C01, TC-STF01-014-C07, TC-STF01-014-C08, TC-STF01-014-E01, TC-STF01-014-E02, TC-STF01-014-E03, TC-STF01-014-E04, TC-STF01-014-E05, TC-STF01-014-J01, TC-STF01-014-J02, TC-STF01-014-J03, TC-STF01-014-J04, TC-STF01-014-J05). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-014-FE-02 UserTable

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/staff/components/UserTable/UserTable.tsx` (new). Test file: `frontend/src/features/staff/components/UserTable/UserTable.test.tsx`. |
| Classes and methods | UserTable: render |
| What to do | **Call OutputEncoder** (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) for control A03; do not rebuild it.<br>`render`:<br>1. Rows come from useUsers (server paged, B19, F22).<br>2. Name and e-mail are shown through OutputEncoder.<br>3. Mark '(you)' from API-STA-08; show Active, Invited, Invitation expired from the status and expiry.<br>4. Row actions follow the role and the status; the server refuses anything not allowed. |
| Depends on | OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01); useUsers.list (ST-STF01-014-FE-04) |
| Test first | Cases TC-STF01-014-S01. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/frontend/src/features/staff/components/UserTable/UserTable.tsx` |
| OWASP | A03 · AC-SEC-STF01-39-04 · Names and e-mails with markup are plain text in the table and in the invitation |
| HF reference | HF-TEN-39-users-and-roles.html; states main, invitation-expired, only-one-administrator-left, invite-user; blocks Users table with badges and row actions; UX cases UX-TEN-39-main, UX-TEN-39-invitation-expired, UX-TEN-39-only-one-administrator-left, UX-TEN-39-invite-user |
| Date rule | Compare dates and times only through the shared day helper; test with the clock at 23:00 local time and at the exact limit. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-STF01-014-S01). The security test TC-STF01-014-S01 of AC-SEC-STF01-39-04 passes, and `@owasp A03 AC-SEC-STF01-39-04` is in the class block of the pseudo-code; the class is not marked built before. The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-014-FE-03 RoleHelpCard

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/staff/components/RoleHelpCard/RoleHelpCard.tsx` (new). Test file: `frontend/src/features/staff/components/RoleHelpCard/RoleHelpCard.test.tsx`. |
| Classes and methods | RoleHelpCard: render |
| What to do | `render`: Read the role list through useUsers.roles (API-ACC-07); show each role with its plain description as text through OutputEncoder. |
| Depends on | OutputEncoder (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-STF01-014. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/frontend/src/features/staff/components/RoleHelpCard/RoleHelpCard.tsx` |
| HF reference | HF-TEN-39-users-and-roles.html; states main, invitation-expired, only-one-administrator-left, invite-user; blocks Card 'What each role can do'; UX cases UX-TEN-39-main, UX-TEN-39-invitation-expired, UX-TEN-39-only-one-administrator-left, UX-TEN-39-invite-user |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-014-FE-04 useUsers

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/staff/hooks/useUsers.ts` (new). Test file: `frontend/src/features/staff/hooks/useUsers.test.ts`. |
| Classes and methods | useUsers: list, roles |
| What to do | `list`: Call UsersApi.list with page, size, sort and search through the shared query client; server paged (B19, F22); return loading, error, data.<br>`roles`: Call UsersApi.roles (API-ACC-07); the data holds code, plain description and may-give flag. |
| Depends on | UsersApi.list (ST-STF01-014-FE-05) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-STF01-014. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/frontend/src/features/staff/hooks/useUsers.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-TEN-39-users-and-roles.html; UX-TEN-39-main, UX-TEN-39-invitation-expired, UX-TEN-39-only-one-administrator-left, UX-TEN-39-invite-user) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-014-FE-05 UsersApi

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `frontend/src/features/staff/services/users.service.ts` (new). Test file: `frontend/src/features/staff/services/users.service.test.ts`. |
| Classes and methods | UsersApi: list, roles, invite, resend, changeRole, deactivate, reactivate |
| What to do | `list`: GET users with page, size, sort, search through the shared api client.<br>`roles`: GET the role list.<br>`invite`: POST name, e-mail, role with Idempotency-Key.<br>`resend`: POST resend for one user id with Idempotency-Key.<br>`changeRole`: PUT the new role for one user id with Idempotency-Key.<br>`deactivate`: POST deactivate for one user id with Idempotency-Key.<br>`reactivate`: POST reactivate for one user id with Idempotency-Key; no screen uses it yet (TBD-STF01-06). |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the call goes through ApiClient with the right method, address and body; answers map to the contract. No case id of its own: it carries US-STF01-014. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/frontend/src/features/staff/services/users.service.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-TEN-39-users-and-roles.html; UX-TEN-39-main, UX-TEN-39-invitation-expired, UX-TEN-39-only-one-administrator-left, UX-TEN-39-invite-user) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-014-FE-06 UsersRolesRoute

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/app/(console)/access/users/page.tsx` (new). |
| Classes and methods | UsersRolesRoute: default export |
| What to do | Return UsersRolesPage only; the permission check is done by the console layout and the server (F1). |
| Depends on | UsersRolesPage (ST-STF01-014-FE-01) |
| Test first | Component test: the route renders its feature component inside the shell and holds no logic. No case id of its own: it carries US-STF01-014. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/frontend/src/app/(console)/access/users/page.tsx` |
| HF reference | HF-TEN-39-users-and-roles.html; states main, invitation-expired, only-one-administrator-left, invite-user; blocks the whole screen; UX cases UX-TEN-39-main, UX-TEN-39-invitation-expired, UX-TEN-39-only-one-administrator-left, UX-TEN-39-invite-user |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-STF01-014-FE-01 | AC-US-STF01-014-01, AC-US-STF01-014-02, AC-US-STF01-014-03, AC-US-STF01-014-04, AC-US-STF01-014-05 | TC-STF01-014-E01, TC-STF01-014-J01, TC-STF01-014-E02, TC-STF01-014-J02, TC-STF01-014-E03, TC-STF01-014-J03, TC-STF01-014-E04, TC-STF01-014-J04, TC-STF01-014-E05, TC-STF01-014-J05, TC-STF01-014-C01, TC-STF01-014-C07, TC-STF01-014-C08 | `frontend/src/features/staff/components/UsersRolesPage/UsersRolesPage.tsx` | section 6, slice 14 |
| ST-STF01-014-FE-02 | AC-US-STF01-014-06 | TC-STF01-014-S01 | `frontend/src/features/staff/components/UserTable/UserTable.tsx` | section 6, slice 14 |
| ST-STF01-014-FE-03 | - | - | `frontend/src/features/staff/components/RoleHelpCard/RoleHelpCard.tsx` | section 6, slice 14 |
| ST-STF01-014-FE-04 | - | - | `frontend/src/features/staff/hooks/useUsers.ts` | section 6, slice 14 |
| ST-STF01-014-FE-05 | - | - | `frontend/src/features/staff/services/users.service.ts` | section 6, slice 14 |
| ST-STF01-014-FE-06 | - | - | `frontend/src/app/(console)/access/users/page.tsx` | section 6, slice 14 |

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
