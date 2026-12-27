# Sub-tasks · US-STF01-011 Platform administrator signs in with password and one-time code (phase 2)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-STF01-011** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-STF01-011 Platform administrator signs in with password and one-time code (phase 2) |
| Epic | EPIC-STF-01 (Staff sign-in, roles and permissions) |
| Layer | Front end |
| Story size | Medium |
| Built from | LLD-EPIC-STF-01-staff-signin-roles-v0.1.md, slice 11; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 8 |
| Acceptance criteria | 4 (0 security) |
| Contracts | API-STA-01, API-STA-02 |
| Items decided later (TBD) | TBD-STF01-03 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an end-to-end test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-STF01-011-01 | AC-STF01-41-01 | Given the platform console sign-in page, when it opens, then it shows the title 'Platform administrator', the fields User name (work email), Password and One-time code (with the hint 'From your authenticator app'), the button Sign in and the link Forgot password?. | TC-STF01-011-J01 | TC-STF01-011-E01 | ST-STF01-011-FE-01 |
| AC-US-STF01-011-02 | AC-STF01-41-04 | Given an empty or malformed user name, an empty password or a code that is not six digits, when the person presses Sign in, then the page shows an error under that field and sends nothing. | TC-STF01-011-J02 | TC-STF01-011-E02 | ST-STF01-011-FE-01 |
| AC-US-STF01-011-03 | AC-STF01-41-06 | Given the refusal, when the page shows it, then the person sees one message for a wrong password or code, the fields keep the user name and are cleared of password and code. | TC-STF01-011-J03 | TC-STF01-011-E03 | ST-STF01-011-FE-01 |
| AC-US-STF01-011-04 | AC-STF01-41-08 | Given a locked account, when the page shows the lock, then it displays 'Sign-in is locked for a time. Too many wrong passwords or codes. Try again later. Nothing else about your account has changed.' | TC-STF01-011-J04 | TC-STF01-011-E04 | ST-STF01-011-FE-01 |

| Contract | Contract check | Card |
|---|---|---|
| API-STA-01 | TC-STF01-011-C01 | ST-STF01-011-FE-01 |
| API-STA-02 | TC-STF01-011-C02 | ST-STF01-011-FE-01 |

The UX cases (one per state of the screen, at 390 px and 1440 px, English and Hindi) are owned by card ST-STF01-011-FE-01:

| UX case | Screen and state | HF page |
|---|---|---|
| UX-PLT-41-main | PLT-41 main view | HF-PLT-41-sign-in-platform-administrator.html |
| UX-PLT-41-wrong-password-or-code | PLT-41 wrong password or code | HF-PLT-41-sign-in-platform-administrator.html#wrong-password-or-code |
| UX-PLT-41-locked-account | PLT-41 locked account | HF-PLT-41-sign-in-platform-administrator.html#locked-account |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| OutputEncoder | ST-PLT01-003-FE-01 | ST-STF01-011-FE-01 |

## 4. Work order (test first)

Start with card ST-STF01-011-FE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-STF01-011-FE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-STF01-011-FE-08 | supporting unit test | ROUTES: (entries signin, platform signin, access users) |
| 2 | ST-STF01-011-FE-06 | supporting unit test | signInSchema: parse |
| 3 | ST-STF01-011-FE-05 | supporting unit test | StaffAuthApi: signIn, secondStep, forgot, reset, me, refresh, signOut |
| 4 | ST-STF01-011-FE-04 | supporting unit test | useStaffSignIn: signIn |
| 5 | ST-STF01-011-FE-01 | TC-STF01-011-E01, TC-STF01-011-J01, TC-STF01-011-E02, TC-STF01-011-J02, TC-STF01-011-E03, TC-STF01-011-J03, TC-STF01-011-E04, TC-STF01-011-J04, TC-STF01-011-C01, TC-STF01-011-C02 | PlatformSignInPage: render |
| 6 | ST-STF01-011-FE-02 | supporting unit test | StaffSignInForm: render, submit |
| 7 | ST-STF01-011-FE-03 | supporting unit test | SignInAlert: render |
| 8 | ST-STF01-011-FE-07 | supporting unit test | PlatformSignInRoute: default export |

## 5. The sub-tasks

### ST-STF01-011-FE-01 PlatformSignInPage

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/auth/components/PlatformSignInPage/PlatformSignInPage.tsx` (new). Test file: `frontend/src/features/auth/components/PlatformSignInPage/PlatformSignInPage.test.tsx`. |
| Classes and methods | PlatformSignInPage: render |
| What to do | `render`:<br>1. Draw the platform frame with the title 'Platform administrator' and no side menu, then StaffSignInForm with the code field and SignInAlert.<br>2. Show the note under the form as static text.<br>3. All text through the text helper; server texts through OutputEncoder.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | StaffSignInForm (ST-STF01-011-FE-02); SignInAlert (ST-STF01-011-FE-03); OutputEncoder (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) |
| Test first | Cases TC-STF01-011-C01, TC-STF01-011-C02, TC-STF01-011-E01, TC-STF01-011-E02, TC-STF01-011-E03, TC-STF01-011-E04, TC-STF01-011-J01, TC-STF01-011-J02, TC-STF01-011-J03, TC-STF01-011-J04. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/frontend/src/features/auth/components/PlatformSignInPage/PlatformSignInPage.tsx` |
| HF reference | HF-PLT-41-sign-in-platform-administrator.html; states main, wrong-password-or-code, locked-account; blocks Frame with the platform title, 'Platform administrator'; Note under the form; UX cases UX-PLT-41-main, UX-PLT-41-wrong-password-or-code, UX-PLT-41-locked-account |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-STF01-011-C01, TC-STF01-011-C02, TC-STF01-011-E01, TC-STF01-011-E02, TC-STF01-011-E03, TC-STF01-011-E04, TC-STF01-011-J01, TC-STF01-011-J02, TC-STF01-011-J03, TC-STF01-011-J04). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-011-FE-02 StaffSignInForm

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/auth/components/StaffSignInForm/StaffSignInForm.tsx` (new). Test file: `frontend/src/features/auth/components/StaffSignInForm/StaffSignInForm.test.tsx`. |
| Classes and methods | StaffSignInForm: render, submit |
| What to do | `render`:<br>1. Draw user name, password, the one-time code field (platform page only), Sign in and Forgot password; fields are checked by signInSchema with react-hook-form.<br>2. The password field is never filled from stored data and never logged.<br>`submit`:<br>1. Validate with signInSchema; call useStaffSignIn.signIn; disable the button while the call runs.<br>2. Hand the outcome (error code, tries left, locked until) to SignInAlert; clear the password field after a failure. |
| Depends on | SignInAlert (ST-STF01-011-FE-03) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-STF01-011. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/frontend/src/features/auth/components/StaffSignInForm/StaffSignInForm.tsx` |
| HF reference | HF-PLT-41-sign-in-platform-administrator.html; states main, wrong-password-or-code, locked-account; blocks Form: user name, password, one-time code, Sign in, Forgot password; UX cases UX-PLT-41-main, UX-PLT-41-wrong-password-or-code, UX-PLT-41-locked-account |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-011-FE-03 SignInAlert

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/auth/components/SignInAlert/SignInAlert.tsx` (new). Test file: `frontend/src/features/auth/components/SignInAlert/SignInAlert.test.tsx`. |
| Classes and methods | SignInAlert: render |
| What to do | `render`:<br>1. Choose the text from the standard error code (401, 403, 423); never show raw server text.<br>2. Show 'tries left' only when the server gives it; for locked show the minutes left from lockedUntil. |
| Depends on | none (can start at once) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-STF01-011. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/frontend/src/features/auth/components/SignInAlert/SignInAlert.tsx` |
| HF reference | HF-PLT-41-sign-in-platform-administrator.html; states main, wrong-password-or-code, locked-account; blocks Alert danger (wrong password or code, tries left; locked); UX cases UX-PLT-41-main, UX-PLT-41-wrong-password-or-code, UX-PLT-41-locked-account |
| Date rule | Compare dates and times only through the shared day helper; test with the clock at 23:00 local time and at the exact limit. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-011-FE-04 useStaffSignIn

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/auth/hooks/useStaffSignIn.ts` (new). Test file: `frontend/src/features/auth/hooks/useStaffSignIn.test.ts`. |
| Classes and methods | useStaffSignIn: signIn |
| What to do | `signIn`:<br>1. StaffAuthApi.signIn (e-mail, password, a new Idempotency-Key).<br>2. When the answer says secondStepRequired, call StaffAuthApi.secondStep with the code of the same form.<br>3. On success go to the Tenants list (ROUTES).<br>4. On 401, 423 or 403 map the standard error code to SignInAlert text; show 'tries left' only as the server gives it. |
| Depends on | StaffAuthApi.signIn (ST-STF01-011-FE-05); ROUTES (ST-STF01-011-FE-08); SignInAlert (ST-STF01-011-FE-03) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-STF01-011. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/frontend/src/features/auth/hooks/useStaffSignIn.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-PLT-41-sign-in-platform-administrator.html; UX-PLT-41-main, UX-PLT-41-wrong-password-or-code, UX-PLT-41-locked-account) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-011-FE-05 StaffAuthApi

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `frontend/src/features/auth/services/staff-auth.service.ts` (new). Test file: `frontend/src/features/auth/services/staff-auth.service.test.ts`. |
| Classes and methods | StaffAuthApi: signIn, secondStep, forgot, reset, me, refresh, signOut |
| What to do | `signIn`: POST sign-in through the shared api client with a new Idempotency-Key; return the typed answer (secondStepRequired, passwordExpired).<br>`secondStep`: POST the code with the first-step proof cookie; return the typed answer.<br>`forgot`: POST the e-mail; the answer is always 202; show the same message whatever the address.<br>`reset`: POST the link value and the new password; the value comes from the address and is not stored.<br>`me`: GET who am I (name, role, menu, tenant); used for the menu and for '(you)' in the users list.<br>`refresh`: POST refresh; the shared client retries once after a 401 and then goes to sign-in.<br>`signOut`: POST sign-out; clear the client cache after the call. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the call goes through ApiClient with the right method, address and body; answers map to the contract. No case id of its own: it carries US-STF01-011. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/frontend/src/features/auth/services/staff-auth.service.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-PLT-41-sign-in-platform-administrator.html; UX-PLT-41-main, UX-PLT-41-wrong-password-or-code, UX-PLT-41-locked-account) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-011-FE-06 signInSchema

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/auth/schemas/signInSchema.ts` (new). Test file: `frontend/src/features/auth/schemas/signInSchema.test.ts`. |
| Classes and methods | signInSchema: parse |
| What to do | `parse`:<br>1. User name: not empty, e-mail shape; password: 1 to 128 characters (the policy is not shown to a stranger, P-6); code: 6 digits when the field is shown.<br>2. Return field errors; the server checks again. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): good and bad values with the exact field messages. No case id of its own: it carries US-STF01-011. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/frontend/src/features/auth/schemas/signInSchema.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-PLT-41-sign-in-platform-administrator.html; UX-PLT-41-main, UX-PLT-41-wrong-password-or-code, UX-PLT-41-locked-account) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-011-FE-07 PlatformSignInRoute

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/app/(platform)/signin/page.tsx` (new). |
| Classes and methods | PlatformSignInRoute: default export |
| What to do | Return PlatformSignInPage only; no logic here (F1). |
| Depends on | PlatformSignInPage (ST-STF01-011-FE-01) |
| Test first | Component test: the route renders its feature component inside the shell and holds no logic. No case id of its own: it carries US-STF01-011. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/frontend/src/app/(platform)/signin/page.tsx` |
| HF reference | HF-PLT-41-sign-in-platform-administrator.html; states main, wrong-password-or-code, locked-account; blocks the whole screen; UX cases UX-PLT-41-main, UX-PLT-41-wrong-password-or-code, UX-PLT-41-locked-account |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-STF01-011-FE-08 ROUTES

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/constants/addressMap.ts` (extend). Test file: `frontend/src/constants/addressMap.test.ts`. |
| Classes and methods | ROUTES: (entries signin, platform signin, access users) |
| What to do | 1. LLD says: (entries signin, platform signin, access users)<br>2. Per the LLD slice 11: (entries signin, platform signin, access users) |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the helper does what its pseudo-code says. No case id of its own: it carries US-STF01-011. |
| Pseudo-code | `docs/modules/STF/lld/EPIC-STF-01/pseudo-code/frontend/src/constants/addressMap.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-PLT-41-sign-in-platform-administrator.html; UX-PLT-41-main, UX-PLT-41-wrong-password-or-code, UX-PLT-41-locked-account) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-STF01-011-FE-01 | AC-US-STF01-011-01, AC-US-STF01-011-02, AC-US-STF01-011-03, AC-US-STF01-011-04 | TC-STF01-011-E01, TC-STF01-011-J01, TC-STF01-011-E02, TC-STF01-011-J02, TC-STF01-011-E03, TC-STF01-011-J03, TC-STF01-011-E04, TC-STF01-011-J04, TC-STF01-011-C01, TC-STF01-011-C02 | `frontend/src/features/auth/components/PlatformSignInPage/PlatformSignInPage.tsx` | section 6, slice 11 |
| ST-STF01-011-FE-02 | - | - | `frontend/src/features/auth/components/StaffSignInForm/StaffSignInForm.tsx` | section 6, slice 11 |
| ST-STF01-011-FE-03 | - | - | `frontend/src/features/auth/components/SignInAlert/SignInAlert.tsx` | section 6, slice 11 |
| ST-STF01-011-FE-04 | - | - | `frontend/src/features/auth/hooks/useStaffSignIn.ts` | section 6, slice 11 |
| ST-STF01-011-FE-05 | - | - | `frontend/src/features/auth/services/staff-auth.service.ts` | section 6, slice 11 |
| ST-STF01-011-FE-06 | - | - | `frontend/src/features/auth/schemas/signInSchema.ts` | section 6, slice 11 |
| ST-STF01-011-FE-07 | - | - | `frontend/src/app/(platform)/signin/page.tsx` | section 6, slice 11 |
| ST-STF01-011-FE-08 | - | - | `frontend/src/constants/addressMap.ts` | section 6, slice 11 |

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
| TBD-STF01-03 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-STF-01-staff-signin-roles-v0.1.md, the story and the pseudo-code. |
