# Sub-tasks · US-STF01-013 Staff set a new password when theirs has expired (phase 2)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-STF01-013** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-STF01-013 Staff set a new password when theirs has expired (phase 2) |
| Epic | EPIC-STF-01 (Staff sign-in, roles and permissions) |
| Layer | Front end |
| Story size | Low |
| Built from | LLD-EPIC-STF-01-staff-signin-roles-v0.1.md, slice 13; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 3 |
| Acceptance criteria | 1 (0 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-STF01-02, TBD-STF01-03 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an end-to-end test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-STF01-013-01 | AC-STF01-25-10 | Given the password-expired answer, when the page shows it, then it explains that a new password is needed and offers the reset link. | TC-STF01-013-J01 | TC-STF01-013-E01 | ST-STF01-013-FE-01 |

The UX cases (one per state of the screen, at 390 px and 1440 px, English and Hindi) are owned by card ST-STF01-013-FE-01:

| UX case | Screen and state | HF page |
|---|---|---|
| UX-TEN-25-password-expired | TEN-25 password expired | HF-TEN-25-sign-in-tenant-administrator.html#password-expired |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| OutputEncoder | ST-PLT01-003-FE-01 | ST-STF01-013-FE-01 |
| PasswordPolicy | ST-PLT01-009-BE-04 | ST-STF01-013-FE-01, ST-STF01-013-FE-03 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| StaffAuthApi | ST-STF01-011-FE-05 | ST-STF01-013-FE-02 |

## 4. Work order (test first)

Start with card ST-STF01-013-FE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-STF01-013-FE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-STF01-013-FE-03 | supporting unit test | passwordSchema: parse |
| 2 | ST-STF01-013-FE-02 | supporting unit test | usePasswordChange: change |
| 3 | ST-STF01-013-FE-01 | TC-STF01-013-E01, TC-STF01-013-J01 | ExpiredPasswordPage: render, submit |

## 5. The sub-tasks

### ST-STF01-013-FE-01 ExpiredPasswordPage

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/auth/components/ExpiredPasswordPage/ExpiredPasswordPage.tsx` (new). Test file: `frontend/src/features/auth/components/ExpiredPasswordPage/ExpiredPasswordPage.test.tsx`. |
| Classes and methods | ExpiredPasswordPage: render, submit |
| What to do | `render`:<br>1. Draw the title 'Set a new password' and the line with the user name (through OutputEncoder); form: new password, repeat, Save.<br>2. Show the policy text from PasswordPolicy (P-6).<br>`submit`: Validate with passwordSchema; call usePasswordChange.change (stand-in until TBD-STF01-02); on success go to sign-in with a notice; on error show the standard message.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | OutputEncoder (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01); PasswordPolicy (LLD-EPIC-PLT-01, ST-PLT01-009-BE-04) |
| Test first | Cases TC-STF01-013-E01, TC-STF01-013-J01. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/frontend/src/features/auth/components/ExpiredPasswordPage/ExpiredPasswordPage.tsx` |
| HF reference | HF-TEN-25-sign-in-tenant-administrator.html; states password-expired; blocks Title 'Set a new password' and the line with the user name; Form: new password, repeat, Save; UX cases UX-TEN-25-password-expired |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-STF01-013-E01, TC-STF01-013-J01). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-013-FE-02 usePasswordChange

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/auth/hooks/usePasswordChange.ts` (new). Test file: `frontend/src/features/auth/hooks/usePasswordChange.test.ts`. |
| Classes and methods | usePasswordChange: change |
| What to do | `change`: TBD-STF01-02: the operation that sets a new password for a user whose password has expired is not in the contract. Until it exists the hook calls the reset operation with a link sent on demand (stand-in); the shape of the call is fixed here: new password and a repeat, both through passwordSchema. |
| Depends on | StaffAuthApi.reset (ST-STF01-011-FE-05) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-STF01-013. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/frontend/src/features/auth/hooks/usePasswordChange.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-TEN-25-sign-in-tenant-administrator.html; UX-TEN-25-password-expired) |
| Date rule | Compare dates and times only through the shared day helper; test with the clock at 23:00 local time and at the exact limit. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-013-FE-03 passwordSchema

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/auth/schemas/passwordSchema.ts` (new). Test file: `frontend/src/features/auth/schemas/passwordSchema.test.ts`. |
| Classes and methods | passwordSchema: parse |
| What to do | `parse`: Both fields required; they must be equal; length and rules from PasswordPolicy (platform); return field errors only, never the value. |
| Depends on | PasswordPolicy (LLD-EPIC-PLT-01, ST-PLT01-009-BE-04) |
| Test first | Unit test (Vitest): good and bad values with the exact field messages. No case id of its own: it carries US-STF01-013. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/frontend/src/features/auth/schemas/passwordSchema.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-TEN-25-sign-in-tenant-administrator.html; UX-TEN-25-password-expired) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-STF01-013-FE-01 | AC-US-STF01-013-01 | TC-STF01-013-E01, TC-STF01-013-J01 | `frontend/src/features/auth/components/ExpiredPasswordPage/ExpiredPasswordPage.tsx` | section 6, slice 13 |
| ST-STF01-013-FE-02 | - | - | `frontend/src/features/auth/hooks/usePasswordChange.ts` | section 6, slice 13 |
| ST-STF01-013-FE-03 | - | - | `frontend/src/features/auth/schemas/passwordSchema.ts` | section 6, slice 13 |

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
| TBD-STF01-02/TBD-STF01-03 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-STF-01-staff-signin-roles-v0.1.md, the story and the pseudo-code. |
