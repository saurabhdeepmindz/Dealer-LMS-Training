# Sub-tasks · US-STF01-015 Tenant administrator invites, resends, changes a role and removes a user (phase 2)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-STF01-015** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-STF01-015 Tenant administrator invites, resends, changes a role and removes a user (phase 2) |
| Epic | EPIC-STF-01 (Staff sign-in, roles and permissions) |
| Layer | Front end |
| Story size | Medium |
| Built from | LLD-EPIC-STF-01-staff-signin-roles-v0.1.md, slice 15; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 8 |
| Acceptance criteria | 5 (0 security) |
| Contracts | API-ACC-02, API-ACC-03, API-ACC-04, API-ACC-05 |
| Items decided later (TBD) | TBD-STF01-06 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an end-to-end test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-STF01-015-01 | AC-STF01-39-04 | Given the Invite user panel, when it opens, then it asks for Name, Email and Role, with Role offering Tenant administrator and Content owner. | TC-STF01-015-J01 | TC-STF01-015-E01 | ST-STF01-015-FE-01 |
| AC-US-STF01-015-02 | AC-STF01-39-05 | Given a valid name, e-mail and role, when the person presses Send invitation, then the panel closes and the user appears in the list as Invited. | TC-STF01-015-J02 | TC-STF01-015-E02 | ST-STF01-015-FE-01 |
| AC-US-STF01-015-03 | AC-STF01-39-06 | Given an e-mail that is invalid or already used, when the person presses Send invitation, then the field shows the error naming it and nothing is saved. | TC-STF01-015-J03 | TC-STF01-015-E03 | ST-STF01-015-FE-01 |
| AC-US-STF01-015-04 | AC-STF01-39-09 | Given a row with status Invited, when the person chooses Resend invitation, then the page confirms that a fresh link was sent. | TC-STF01-015-J04 | TC-STF01-015-E04 | ST-STF01-015-FE-01 |
| AC-US-STF01-015-05 | AC-STF01-39-16 | Given the Remove action, when the person chooses it, then the page asks 'Remove this user?' with the user's name before the call is sent. | TC-STF01-015-J05 | TC-STF01-015-E05 | ST-STF01-015-FE-01 |

| Contract | Contract check | Card |
|---|---|---|
| API-ACC-02 | TC-STF01-015-C02 | ST-STF01-015-FE-01 |
| API-ACC-03 | TC-STF01-015-C03 | ST-STF01-015-FE-01 |
| API-ACC-04 | TC-STF01-015-C04 | ST-STF01-015-FE-01 |
| API-ACC-05 | TC-STF01-015-C05 | ST-STF01-015-FE-01 |

The UX cases (one per state of the screen, at 390 px and 1440 px, English and Hindi) are owned by card ST-STF01-015-FE-01:

| UX case | Screen and state | HF page |
|---|---|---|
| UX-TEN-39-invite-user | TEN-39 invite user | HF-TEN-39-users-and-roles.html#invite-user |
| UX-TEN-39-invitation-expired | TEN-39 invitation expired | HF-TEN-39-users-and-roles.html#invitation-expired |
| UX-TEN-39-only-one-administrator-left | TEN-39 only one administrator left | HF-TEN-39-users-and-roles.html#only-one-administrator-left |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| RoleLevelPolicy | ST-STF01-005-BE-04 | ST-STF01-015-FE-03 |
| UsersApi | ST-STF01-014-FE-05 | ST-STF01-015-FE-05, ST-STF01-015-FE-06, ST-STF01-015-FE-07 |

## 4. Work order (test first)

Start with card ST-STF01-015-FE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-STF01-015-FE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-STF01-015-FE-08 | supporting unit test | inviteUserSchema: parse |
| 2 | ST-STF01-015-FE-05 | supporting unit test | useInviteUser: invite, resend |
| 3 | ST-STF01-015-FE-06 | supporting unit test | useChangeRole: change |
| 4 | ST-STF01-015-FE-07 | supporting unit test | useRemoveUser: remove |
| 5 | ST-STF01-015-FE-01 | TC-STF01-015-E01, TC-STF01-015-J01, TC-STF01-015-E02, TC-STF01-015-J02, TC-STF01-015-E03, TC-STF01-015-J03, TC-STF01-015-E04, TC-STF01-015-J04, TC-STF01-015-E05, TC-STF01-015-J05, TC-STF01-015-C02, TC-STF01-015-C03, TC-STF01-015-C04, TC-STF01-015-C05 | InviteUserPanel: render, submit |
| 6 | ST-STF01-015-FE-02 | supporting unit test | RowMenu: render |
| 7 | ST-STF01-015-FE-03 | supporting unit test | ChangeRoleDialog: render, submit |
| 8 | ST-STF01-015-FE-04 | supporting unit test | RemoveUserDialog: render, confirm |

## 5. The sub-tasks

### ST-STF01-015-FE-01 InviteUserPanel

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/staff/components/InviteUserPanel/InviteUserPanel.tsx` (new). Test file: `frontend/src/features/staff/components/InviteUserPanel/InviteUserPanel.test.tsx`. |
| Classes and methods | InviteUserPanel: render, submit |
| What to do | `render`: Draw name, e-mail, role (from the assignable list) and the description of the chosen role; submit as in the LLD step.<br>`submit`:<br>1. inviteUserSchema (name, e-mail, role from the assignable list).<br>2. useInviteUser.invite with a new Idempotency-Key; the button is disabled while the call runs (stops a double click).<br>3. On 409 show the field error; on success refresh the list. Hostile text is never evaluated: the panel only sends it.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | useInviteUser.invite (ST-STF01-015-FE-05) |
| Test first | Cases TC-STF01-015-C02, TC-STF01-015-C03, TC-STF01-015-C04, TC-STF01-015-C05, TC-STF01-015-E01, TC-STF01-015-E02, TC-STF01-015-E03, TC-STF01-015-E04, TC-STF01-015-E05, TC-STF01-015-J01, TC-STF01-015-J02, TC-STF01-015-J03, TC-STF01-015-J04, TC-STF01-015-J05. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/frontend/src/features/staff/components/InviteUserPanel/InviteUserPanel.tsx` |
| HF reference | HF-TEN-39-users-and-roles.html; states invite-user, invitation-expired, only-one-administrator-left; blocks Drawer 'Invite user' with name, e-mail, role and the role description; UX cases UX-TEN-39-invite-user, UX-TEN-39-invitation-expired, UX-TEN-39-only-one-administrator-left |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-STF01-015-C02, TC-STF01-015-C03, TC-STF01-015-C04, TC-STF01-015-C05, TC-STF01-015-E01, TC-STF01-015-E02, TC-STF01-015-E03, TC-STF01-015-E04, TC-STF01-015-E05, TC-STF01-015-J01, TC-STF01-015-J02, TC-STF01-015-J03, TC-STF01-015-J04, TC-STF01-015-J05). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-015-FE-02 RowMenu

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/staff/components/RowMenu/RowMenu.tsx` (new). Test file: `frontend/src/features/staff/components/RowMenu/RowMenu.test.tsx`. |
| Classes and methods | RowMenu: render |
| What to do | `render`: Show Change role, Remove and Resend invitation by the status of the row; the server decides what is allowed. |
| Depends on | none (can start at once) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-STF01-015. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/frontend/src/features/staff/components/RowMenu/RowMenu.tsx` |
| HF reference | HF-TEN-39-users-and-roles.html; states invite-user, invitation-expired, only-one-administrator-left; blocks Row actions: Change role, Remove, Resend invitation; UX cases UX-TEN-39-invite-user, UX-TEN-39-invitation-expired, UX-TEN-39-only-one-administrator-left |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-015-FE-03 ChangeRoleDialog

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/staff/components/ChangeRoleDialog/ChangeRoleDialog.tsx` (new). Test file: `frontend/src/features/staff/components/ChangeRoleDialog/ChangeRoleDialog.test.tsx`. |
| Classes and methods | ChangeRoleDialog: render, submit |
| What to do | `render`: Show the role list from the assignable roles; the chosen role is only a suggestion to the server (RoleLevelPolicy decides). Not drawn yet: use the ConfirmDialog look (suggested).<br>`submit`: Call useChangeRole.change with a new Idempotency-Key; on LAST_ADMINISTRATOR or SELF_REMOVAL show the message of the error code; on success refresh the list. |
| Depends on | RoleLevelPolicy (ST-STF01-005-BE-04) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-STF01-015. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/frontend/src/features/staff/components/ChangeRoleDialog/ChangeRoleDialog.tsx` |
| HF reference | HF-TEN-39-users-and-roles.html; states invite-user, invitation-expired, only-one-administrator-left; blocks Change role panel; UX cases UX-TEN-39-invite-user, UX-TEN-39-invitation-expired, UX-TEN-39-only-one-administrator-left |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-015-FE-04 RemoveUserDialog

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/staff/components/RemoveUserDialog/RemoveUserDialog.tsx` (new). Test file: `frontend/src/features/staff/components/RemoveUserDialog/RemoveUserDialog.test.tsx`. |
| Classes and methods | RemoveUserDialog: render, confirm |
| What to do | `render`: Use the shared ConfirmDialog; second confirmation before calling useRemoveUser.remove; show the message of the error code when the server refuses.<br>`confirm`: Asks for a second confirmation; on LAST_ADMINISTRATOR or SELF_REMOVAL shows the matching message from the error code ('only one administrator left'). |
| Depends on | useRemoveUser.remove (ST-STF01-015-FE-07); ConfirmDialog.render (owner epic or framework; use the stand-in port until it exists) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-STF01-015. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/frontend/src/features/staff/components/RemoveUserDialog/RemoveUserDialog.tsx` |
| HF reference | HF-TEN-39-users-and-roles.html; states invite-user, invitation-expired, only-one-administrator-left; blocks Modal: remove and 'only one administrator left'; UX cases UX-TEN-39-invite-user, UX-TEN-39-invitation-expired, UX-TEN-39-only-one-administrator-left |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-015-FE-05 useInviteUser

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/staff/hooks/useInviteUser.ts` (new). Test file: `frontend/src/features/staff/hooks/useInviteUser.test.ts`. |
| Classes and methods | useInviteUser: invite, resend |
| What to do | `invite`: Call UsersApi.invite with a new Idempotency-Key; on success refresh the user list.<br>`resend`: Call UsersApi.resend with a new Idempotency-Key; on success refresh the user list. |
| Depends on | UsersApi.invite (ST-STF01-014-FE-05) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-STF01-015. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/frontend/src/features/staff/hooks/useInviteUser.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-TEN-39-users-and-roles.html; UX-TEN-39-invite-user, UX-TEN-39-invitation-expired, UX-TEN-39-only-one-administrator-left) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-015-FE-06 useChangeRole

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/staff/hooks/useChangeRole.ts` (new). Test file: `frontend/src/features/staff/hooks/useChangeRole.test.ts`. |
| Classes and methods | useChangeRole: change |
| What to do | `change`: Call UsersApi.changeRole with a new Idempotency-Key; on success refresh the list; return the error code on failure. |
| Depends on | UsersApi.changeRole (ST-STF01-014-FE-05) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-STF01-015. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/frontend/src/features/staff/hooks/useChangeRole.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-TEN-39-users-and-roles.html; UX-TEN-39-invite-user, UX-TEN-39-invitation-expired, UX-TEN-39-only-one-administrator-left) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-015-FE-07 useRemoveUser

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/staff/hooks/useRemoveUser.ts` (new). Test file: `frontend/src/features/staff/hooks/useRemoveUser.test.ts`. |
| Classes and methods | useRemoveUser: remove |
| What to do | `remove`: Call UsersApi.deactivate with a new Idempotency-Key; on success refresh the list; return the error code on failure. |
| Depends on | UsersApi.deactivate (ST-STF01-014-FE-05) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-STF01-015. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/frontend/src/features/staff/hooks/useRemoveUser.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-TEN-39-users-and-roles.html; UX-TEN-39-invite-user, UX-TEN-39-invitation-expired, UX-TEN-39-only-one-administrator-left) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-015-FE-08 inviteUserSchema

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/staff/schemas/inviteUserSchema.ts` (new). Test file: `frontend/src/features/staff/schemas/inviteUserSchema.test.ts`. |
| Classes and methods | inviteUserSchema: parse |
| What to do | `parse`: Name and e-mail required, e-mail shape, role one of the assignable codes; return field errors; the server checks again. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): good and bad values with the exact field messages. No case id of its own: it carries US-STF01-015. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/frontend/src/features/staff/schemas/inviteUserSchema.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-TEN-39-users-and-roles.html; UX-TEN-39-invite-user, UX-TEN-39-invitation-expired, UX-TEN-39-only-one-administrator-left) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-STF01-015-FE-01 | AC-US-STF01-015-01, AC-US-STF01-015-02, AC-US-STF01-015-03, AC-US-STF01-015-04, AC-US-STF01-015-05 | TC-STF01-015-E01, TC-STF01-015-J01, TC-STF01-015-E02, TC-STF01-015-J02, TC-STF01-015-E03, TC-STF01-015-J03, TC-STF01-015-E04, TC-STF01-015-J04, TC-STF01-015-E05, TC-STF01-015-J05, TC-STF01-015-C02, TC-STF01-015-C03, TC-STF01-015-C04, TC-STF01-015-C05 | `frontend/src/features/staff/components/InviteUserPanel/InviteUserPanel.tsx` | section 6, slice 15 |
| ST-STF01-015-FE-02 | - | - | `frontend/src/features/staff/components/RowMenu/RowMenu.tsx` | section 6, slice 15 |
| ST-STF01-015-FE-03 | - | - | `frontend/src/features/staff/components/ChangeRoleDialog/ChangeRoleDialog.tsx` | section 6, slice 15 |
| ST-STF01-015-FE-04 | - | - | `frontend/src/features/staff/components/RemoveUserDialog/RemoveUserDialog.tsx` | section 6, slice 15 |
| ST-STF01-015-FE-05 | - | - | `frontend/src/features/staff/hooks/useInviteUser.ts` | section 6, slice 15 |
| ST-STF01-015-FE-06 | - | - | `frontend/src/features/staff/hooks/useChangeRole.ts` | section 6, slice 15 |
| ST-STF01-015-FE-07 | - | - | `frontend/src/features/staff/hooks/useRemoveUser.ts` | section 6, slice 15 |
| ST-STF01-015-FE-08 | - | - | `frontend/src/features/staff/schemas/inviteUserSchema.ts` | section 6, slice 15 |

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
