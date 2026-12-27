# Sub-tasks · US-STF01-012 Tenant staff sign in with user name and password (phase 2)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-STF01-012** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-STF01-012 Tenant staff sign in with user name and password (phase 2) |
| Epic | EPIC-STF-01 (Staff sign-in, roles and permissions) |
| Layer | Front end |
| Story size | Medium |
| Built from | LLD-EPIC-STF-01-staff-signin-roles-v0.1.md, slice 12; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 2 |
| Acceptance criteria | 7 (1 security) |
| Contracts | API-STA-01, API-STA-02 |
| Items decided later (TBD) | TBD-STF01-03, TBD-STF01-07, TBD-STF01-08 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an end-to-end test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-STF01-012-01 | AC-STF01-25-01 | Given the tenant sign-in page, when it opens, then it shows the fields User name and Password, the button Sign in, the link Forgot password? and a note on the sign-in rules. | TC-STF01-012-J01 | TC-STF01-012-E01 | ST-STF01-012-FE-01 |
| AC-US-STF01-012-02 | AC-STF01-25-04 | Given an empty or malformed user name or an empty password, when the person presses Sign in, then the page shows an error under the field and sends nothing. | TC-STF01-012-J02 | TC-STF01-012-E02 | ST-STF01-012-FE-01 |
| AC-US-STF01-012-03 | AC-STF01-25-06 | Given a wrong password, when the page shows the message, then the user name stays and the password field is cleared. | TC-STF01-012-J03 | TC-STF01-012-E03 | ST-STF01-012-FE-01 |
| AC-US-STF01-012-04 | AC-STF01-25-08 | Given a locked account, when the page shows the lock, then it displays the lock message and no password hint. | TC-STF01-012-J04 | TC-STF01-012-E04 | ST-STF01-012-FE-01 |
| AC-US-STF01-012-05 | AC-STF01-25-13 | Given a tenant that is suspended, when its staff sign in, then the page shows a clear message that the programme is paused; nothing is deleted. | TC-STF01-012-J05 | TC-STF01-012-E05 | ST-STF01-012-FE-01 |
| {blue}AC-US-STF01-012-06{/blue} | AC-STF01-25-03 | {blue}Given the answer `secondStepRequired`, when the person has typed the right password, then the page asks for the six-digit code and calls API-STA-02.{/blue} | TC-STF01-012-J06 | TC-STF01-012-E06 | ST-STF01-012-FE-01 |
| AC-US-STF01-012-07 | AC-SEC-STF01-25-06 | Given text with markup in the user name field, when it is shown back, then it is shown as text and does not run. | TC-STF01-012-S01 (security) | - | ST-STF01-012-FE-01 |

| Contract | Contract check | Card |
|---|---|---|
| API-STA-01 | TC-STF01-012-C01 | ST-STF01-012-FE-01 |
| API-STA-02 | TC-STF01-012-C02 | ST-STF01-012-FE-01 |

The UX cases (one per state of the screen, at 390 px and 1440 px, English and Hindi) are owned by card ST-STF01-012-FE-01:

| UX case | Screen and state | HF page |
|---|---|---|
| UX-TEN-25-main | TEN-25 main view | HF-TEN-25-sign-in-tenant-administrator.html |
| UX-TEN-25-wrong-password | TEN-25 wrong password | HF-TEN-25-sign-in-tenant-administrator.html#wrong-password |
| UX-TEN-25-locked-account | TEN-25 locked account | HF-TEN-25-sign-in-tenant-administrator.html#locked-account |
| UX-TEN-25-password-expired | TEN-25 password expired | HF-TEN-25-sign-in-tenant-administrator.html#password-expired |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| OutputEncoder | ST-PLT01-003-FE-01 | ST-STF01-012-FE-01 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| StaffSignInForm | ST-STF01-011-FE-02 | ST-STF01-012-FE-01 |
| SignInAlert | ST-STF01-011-FE-03 | ST-STF01-012-FE-01 |

## 4. Work order (test first)

Start with card ST-STF01-012-FE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-STF01-012-FE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-STF01-012-FE-01 | TC-STF01-012-E01, TC-STF01-012-J01, TC-STF01-012-E02, TC-STF01-012-J02, TC-STF01-012-E03, TC-STF01-012-J03, TC-STF01-012-E04, TC-STF01-012-J04, TC-STF01-012-E05, TC-STF01-012-J05, TC-STF01-012-E06, TC-STF01-012-J06, TC-STF01-012-S01, TC-STF01-012-C01, TC-STF01-012-C02 | TenantSignInPage: render |
| 2 | ST-STF01-012-FE-02 | supporting unit test | TenantSignInRoute: default export |

## 5. The sub-tasks

### ST-STF01-012-FE-01 TenantSignInPage

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/auth/components/TenantSignInPage/TenantSignInPage.tsx` (new). Test file: `frontend/src/features/auth/components/TenantSignInPage/TenantSignInPage.test.tsx`. |
| Classes and methods | TenantSignInPage: render |
| What to do | **Call OutputEncoder** (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) for control A03; do not rebuild it.<br>`render`: Read the programme name and logo from TenantProvider; draw StaffSignInForm without the code field and SignInAlert; show locked minutes from lockedUntil.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | StaffSignInForm.render (ST-STF01-011-FE-02); SignInAlert.render (ST-STF01-011-FE-03); OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) |
| Test first | Cases TC-STF01-012-C01, TC-STF01-012-C02, TC-STF01-012-E01, TC-STF01-012-E02, TC-STF01-012-E03, TC-STF01-012-E04, TC-STF01-012-E05, TC-STF01-012-E06, TC-STF01-012-J01, TC-STF01-012-J02, TC-STF01-012-J03, TC-STF01-012-J04, TC-STF01-012-J05, TC-STF01-012-J06, TC-STF01-012-S01. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/frontend/src/features/auth/components/TenantSignInPage/TenantSignInPage.tsx` |
| OWASP | A03 · AC-SEC-STF01-25-06 · Text with markup in the user name is shown as text and does not run |
| HF reference | HF-TEN-25-sign-in-tenant-administrator.html; states main, wrong-password, locked-account, password-expired; blocks Brand block (logo, programme name, line under it); Footer note; UX cases UX-TEN-25-main, UX-TEN-25-wrong-password, UX-TEN-25-locked-account, UX-TEN-25-password-expired |
| Date rule | Compare dates and times only through the shared day helper; test with the clock at 23:00 local time and at the exact limit. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-STF01-012-C01, TC-STF01-012-C02, TC-STF01-012-E01, TC-STF01-012-E02, TC-STF01-012-E03, TC-STF01-012-E04, TC-STF01-012-E05, TC-STF01-012-E06, TC-STF01-012-J01, TC-STF01-012-J02, TC-STF01-012-J03, TC-STF01-012-J04, TC-STF01-012-J05, TC-STF01-012-J06, TC-STF01-012-S01). The security test TC-STF01-012-S01 of AC-SEC-STF01-25-06 passes, and `@owasp A03 AC-SEC-STF01-25-06` is in the class block of the pseudo-code; the class is not marked built before. The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-012-FE-02 TenantSignInRoute

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/app/(console)/signin/page.tsx` (new). |
| Classes and methods | TenantSignInRoute: default export |
| What to do | Return TenantSignInPage only; no logic here (F1). |
| Depends on | TenantSignInPage (ST-STF01-012-FE-01) |
| Test first | Component test: the route renders its feature component inside the shell and holds no logic. No case id of its own: it carries US-STF01-012. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/frontend/src/app/(console)/signin/page.tsx` |
| HF reference | HF-TEN-25-sign-in-tenant-administrator.html; states main, wrong-password, locked-account, password-expired; blocks the whole screen; UX cases UX-TEN-25-main, UX-TEN-25-wrong-password, UX-TEN-25-locked-account, UX-TEN-25-password-expired |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-STF01-012-FE-01 | AC-US-STF01-012-01, AC-US-STF01-012-02, AC-US-STF01-012-03, AC-US-STF01-012-04, AC-US-STF01-012-05, {blue}AC-US-STF01-012-06, AC-US-STF01-012-07 | TC-STF01-012-E01, TC-STF01-012-J01, TC-STF01-012-E02, TC-STF01-012-J02, TC-STF01-012-E03, TC-STF01-012-J03, TC-STF01-012-E04, TC-STF01-012-J04, TC-STF01-012-E05, TC-STF01-012-J05, TC-STF01-012-E06, TC-STF01-012-J06, TC-STF01-012-S01, TC-STF01-012-C01, TC-STF01-012-C02 | `frontend/src/features/auth/components/TenantSignInPage/TenantSignInPage.tsx` | section 6, slice 12 |
| ST-STF01-012-FE-02 | - | - | `frontend/src/app/(console)/signin/page.tsx` | section 6, slice 12 |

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
| TBD-STF01-03/TBD-STF01-07/TBD-STF01-08 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-STF-01-staff-signin-roles-v0.1.md, the story and the pseudo-code. |
