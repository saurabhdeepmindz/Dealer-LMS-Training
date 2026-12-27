# Sub-tasks · US-CUS01-010 Customer enters the code and signs in

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS01-010** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS01-010 Customer enters the code and signs in |
| Epic | EPIC-CUS-01 (Welcome, registration, consent and code sign-in) |
| Layer | Front end |
| Story size | High |
| Built from | LLD-EPIC-CUS-01-registration-signin-v0.1.md, slice 10; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 9 |
| Acceptance criteria | 11 (2 security) |
| Contracts | API-AUTH-02, API-AUTH-03 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an end-to-end test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS01-010-01 | AC-CUS-04-01 | Given the code screen opens after Send code, when it is shown, then it displays six single-digit boxes, a Resend code link with a countdown, Verify, and Change number. | TC-CUS01-010-J01 | TC-CUS01-010-E01 | ST-CUS01-010-FE-02 |
| AC-US-CUS01-010-02 | AC-CUS-04-02 | Given the customer types digits, when each digit is typed, then the focus moves to the next box, and a pasted six-digit code fills all six boxes. | TC-CUS01-010-J02 | TC-CUS01-010-E02 | ST-CUS01-010-FE-02 |
| AC-US-CUS01-010-03 | AC-CUS-04-03 | Given a correct code within its life, when the customer taps Verify, then the session starts and the home screen opens. | TC-CUS01-010-J03 | TC-CUS01-010-E03 | ST-CUS01-010-FE-02 |
| AC-US-CUS01-010-04 | AC-CUS-04-06 | Given a wrong code, when the customer taps Verify, then a message says That code is not right. Please try again., the boxes are cleared and the tries left count goes down. | TC-CUS01-010-J04 | TC-CUS01-010-E04 | ST-CUS01-010-FE-02 |
| {blue}AC-US-CUS01-010-05{/blue} | AC-CUS-04-08 | {blue}Given Resend code, when less than 30 seconds have passed, then it shows the countdown and cannot be tapped; when the time has passed it can be tapped and a new code is sent.{/blue} | TC-CUS01-010-J05 | TC-CUS01-010-E05 | ST-CUS01-010-FE-02 |
| {blue}AC-US-CUS01-010-06{/blue} | AC-CUS-04-09 | {blue}Given 5 code requests in an hour for one number, when a sixth is made, then the screen shows a wait message.{/blue} | TC-CUS01-010-J06 | TC-CUS01-010-E06 | ST-CUS01-010-FE-02 |
| {blue}AC-US-CUS01-010-07{/blue} | AC-CUS-04-10 | {blue}Given a code older than 5 minutes, when the customer taps Verify, then the screen shows This code has expired. and offers Send a new code.{/blue} | TC-CUS01-010-J07 | TC-CUS01-010-E07 | ST-CUS01-010-FE-02 |
| {blue}AC-US-CUS01-010-08{/blue} | AC-CUS-04-11 | {blue}Given 5 wrong tries, when another is tried, then the screen shows Too many wrong codes. with a countdown, the boxes and Verify are disabled and Back to start is offered.{/blue} | TC-CUS01-010-J08 | TC-CUS01-010-E08 | ST-CUS01-010-FE-02 |
| AC-US-CUS01-010-09 | AC-CUS-04-12 | Given the customer taps Change number, when the registration screen opens, then the name is kept and the number can be edited and a new code is sent to the new number. | TC-CUS01-010-J09 | TC-CUS01-010-E09 | ST-CUS01-010-FE-02 |
| AC-US-CUS01-010-10 | AC-SEC-CUS-04-03 | Given a code that is wrong, expired, used or locked, when the customer is told, then the text does not reveal the correct code or the account state beyond the screen's own states. | TC-CUS01-010-S01 (security) | - | ST-CUS01-010-FE-02 |
| AC-US-CUS01-010-11 | AC-SEC-CUS-04-08 | Given anything but digits is typed or pasted, when the code is sent, then only six digits are sent and a server refusal names the field. | TC-CUS01-010-S02 (security) | - | ST-CUS01-010-FE-08 |

| Contract | Contract check | Card |
|---|---|---|
| API-AUTH-02 | TC-CUS01-010-C02 | ST-CUS01-010-FE-02 |
| API-AUTH-03 | TC-CUS01-010-C03 | ST-CUS01-010-FE-02 |

The UX cases (one per state of the screen, at 390 px and 1440 px, English and Hindi) are owned by card ST-CUS01-010-FE-02:

| UX case | Screen and state | HF page |
|---|---|---|
| UX-CUS-04-main | CUS-04 Enter the code (main) | HF-CUS-04-enter-the-code.html |
| UX-CUS-04-code-expired | CUS-04 Code expired | HF-CUS-04-enter-the-code.html#code-expired |
| UX-CUS-04-too-many-wrong-codes | CUS-04 Too many wrong codes | HF-CUS-04-enter-the-code.html#too-many-wrong-codes |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| UseText | ST-CUS01-007-FE-11 | ST-CUS01-010-FE-02 |
| ApiClient | ST-CUS01-007-FE-12 | ST-CUS01-010-FE-07 |
| CustomerShell | ST-CUS01-007-FE-15 | ST-CUS01-010-FE-01 |
| ActionBar | ST-CUS01-007-FE-19 | ST-CUS01-010-FE-02 |
| useRequestCode | ST-CUS01-008-FE-06 | ST-CUS01-010-FE-04 |

## 4. Work order (test first)

Start with card ST-CUS01-010-FE-02: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS01-010-FE-02 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS01-010-FE-09 | supporting unit test | SessionStore: set, clear |
| 2 | ST-CUS01-010-FE-08 | TC-CUS01-010-S02 | CodeSchema: parse |
| 3 | ST-CUS01-010-FE-07 | supporting unit test | SignInApi: verify |
| 4 | ST-CUS01-010-FE-05 | supporting unit test | useVerifyCode: submit |
| 5 | ST-CUS01-010-FE-06 | supporting unit test | useCountdown: tick |
| 6 | ST-CUS01-010-FE-02 | TC-CUS01-010-E01, TC-CUS01-010-J01, TC-CUS01-010-E02, TC-CUS01-010-J02, TC-CUS01-010-E03, TC-CUS01-010-J03, TC-CUS01-010-E04, TC-CUS01-010-J04, TC-CUS01-010-E05, TC-CUS01-010-J05, TC-CUS01-010-E06, TC-CUS01-010-J06, TC-CUS01-010-E07, TC-CUS01-010-J07, TC-CUS01-010-E08, TC-CUS01-010-J08, TC-CUS01-010-E09, TC-CUS01-010-J09, TC-CUS01-010-S01, TC-CUS01-010-C02, TC-CUS01-010-C03 | CodePage: render, submit |
| 7 | ST-CUS01-010-FE-03 | supporting unit test | OtpBoxes: render, onPaste |
| 8 | ST-CUS01-010-FE-04 | supporting unit test | ResendLink: render |
| 9 | ST-CUS01-010-FE-01 | supporting unit test | CodeRoute: render |

## 5. The sub-tasks

### ST-CUS01-010-FE-01 CodeRoute

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/app/(public)/code/page.tsx` (new). |
| Classes and methods | CodeRoute: render |
| What to do | `render`: Render CodePage inside CustomerShell. No logic here (F1). |
| Depends on | CodePage (ST-CUS01-010-FE-02); CustomerShell (ST-CUS01-007-FE-15) |
| Test first | Component test: the route renders its feature component inside the shell and holds no logic. No case id of its own: it carries US-CUS01-010. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/app/(public)/code/page.tsx` |
| HF reference | HF-CUS-04-enter-the-code.html; states main, code-expired, too-many-wrong-codes; blocks the whole screen; UX cases UX-CUS-04-main, UX-CUS-04-code-expired, UX-CUS-04-too-many-wrong-codes |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-010-FE-02 CodePage

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `frontend/src/features/auth/components/CodePage/CodePage.tsx` (new). Test file: `frontend/src/features/auth/components/CodePage/CodePage.test.tsx`. |
| Classes and methods | CodePage: render, submit |
| What to do | **New control A07, built here:** The screen shows only the fixed text of each code state.<br>`render`:<br>1. Heading, assistant line, 'Code sent to' with the masked number (from the request answer), Change number, OtpBoxes, ResendLink, Verify (ActionBar).<br>2. States: main, expired (message and Send a new code), locked (message, countdown, boxes and Verify disabled). Text from UseText in English and Hindi.<br>3. Usable at 390 px and on the kiosk touch screen.<br>`submit`:<br>1. CodeSchema.parse: only six digits are sent (anything else typed or pasted is dropped).<br>2. SignInApi.verify with the registrationId from the registration draft.<br>3. On success SessionStore.set and open the home screen.<br>4. CODE_WRONG: message That code is not right, boxes cleared, tries left.<br>5. CODE_EXPIRED: This code has expired and Send a new code.<br>6. CODE_LOCKED: Too many wrong codes with a countdown, boxes and Verify disabled.<br>7. Each message is the fixed text for its state; it never shows the code or says whether an account exists.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | CodeSchema.parse (ST-CUS01-010-FE-08); SignInApi.verify (ST-CUS01-010-FE-07); SessionStore.set (ST-CUS01-010-FE-09); UseText.useText (ST-CUS01-007-FE-11); OtpBoxes (ST-CUS01-010-FE-03); ResendLink (ST-CUS01-010-FE-04); ActionBar (ST-CUS01-007-FE-19) |
| Test first | Cases TC-CUS01-010-C02, TC-CUS01-010-C03, TC-CUS01-010-E01, TC-CUS01-010-E02, TC-CUS01-010-E03, TC-CUS01-010-E04, TC-CUS01-010-E05, TC-CUS01-010-E06, TC-CUS01-010-E07, TC-CUS01-010-E08, TC-CUS01-010-E09, TC-CUS01-010-J01, TC-CUS01-010-J02, TC-CUS01-010-J03, TC-CUS01-010-J04, TC-CUS01-010-J05, TC-CUS01-010-J06, TC-CUS01-010-J07, TC-CUS01-010-J08, TC-CUS01-010-J09, TC-CUS01-010-S01. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/components/CodePage/CodePage.tsx` |
| OWASP | A07 · AC-SEC-CUS-04-03 · The screen shows only the fixed text of each code state |
| HF reference | HF-CUS-04-enter-the-code.html; states main, code-expired, too-many-wrong-codes; blocks cx-asst compact, cx-sub; UX cases UX-CUS-04-main, UX-CUS-04-code-expired, UX-CUS-04-too-many-wrong-codes |
| Date rule | Compare dates and times only through the shared day helper; test with the clock at 23:00 local time and at the exact limit. |
| Credential question | The form carries a one-time code: the code is sent in the body of a POST, never in the address, and the markup test checks the input is not a link or a GET form. |
| Late call | A call still on its way when the session ends is ignored: its answer must not set a session or show data; test: end the session, then let the late answer arrive. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Identifiers in the path (not a route). |
| Done when | Every test of this card passes (TC-CUS01-010-C02, TC-CUS01-010-C03, TC-CUS01-010-E01, TC-CUS01-010-E02, TC-CUS01-010-E03, TC-CUS01-010-E04, TC-CUS01-010-E05, TC-CUS01-010-E06, TC-CUS01-010-E07, TC-CUS01-010-E08, TC-CUS01-010-E09, TC-CUS01-010-J01, TC-CUS01-010-J02, TC-CUS01-010-J03, TC-CUS01-010-J04, TC-CUS01-010-J05, TC-CUS01-010-J06, TC-CUS01-010-J07, TC-CUS01-010-J08, TC-CUS01-010-J09, TC-CUS01-010-S01). The security test TC-CUS01-010-S01 of AC-SEC-CUS-04-03 passes, and `@owasp A07 AC-SEC-CUS-04-03` is in the class block of the pseudo-code; the class is not marked built before. The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-010-FE-03 OtpBoxes

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/auth/components/OtpBoxes/OtpBoxes.tsx` (new). Test file: `frontend/src/features/auth/components/OtpBoxes/OtpBoxes.test.tsx`. |
| Classes and methods | OtpBoxes: render, onPaste |
| What to do | `render`: Six single-digit boxes, focus moves on, a pasted six-digit code fills all boxes, backspace goes back.<br>`onPaste`: Take the pasted text, keep digits only, fill up to six boxes and move focus to the last one. |
| Depends on | none (can start at once) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CUS01-010. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/components/OtpBoxes/OtpBoxes.tsx` |
| HF reference | HF-CUS-04-enter-the-code.html; states main, code-expired, too-many-wrong-codes; blocks cx-otp, cx-otp-box (bad, dis); UX cases UX-CUS-04-main, UX-CUS-04-code-expired, UX-CUS-04-too-many-wrong-codes |
| Credential question | The form carries a one-time code: the code is sent in the body of a POST, never in the address, and the markup test checks the input is not a link or a GET form. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-010-FE-04 ResendLink

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/auth/components/ResendLink/ResendLink.tsx` (new). Test file: `frontend/src/features/auth/components/ResendLink/ResendLink.test.tsx`. |
| Classes and methods | ResendLink: render |
| What to do | `render`: Countdown from resendAfterSeconds (useCountdown); not tappable until zero; at the hourly limit show the wait message; Resend uses useRequestCode (slice 8). Change number returns to registration with the name kept. |
| Depends on | useCountdown.tick (ST-CUS01-010-FE-06); useRequestCode.send (ST-CUS01-008-FE-06) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CUS01-010. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/components/ResendLink/ResendLink.tsx` |
| HF reference | HF-CUS-04-enter-the-code.html; states main, code-expired, too-many-wrong-codes; blocks cx-link (Resend with countdown); UX cases UX-CUS-04-main, UX-CUS-04-code-expired, UX-CUS-04-too-many-wrong-codes |
| Date rule | Compare dates and times only through the shared day helper; test with the clock at 23:00 local time and at the exact limit. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-010-FE-05 useVerifyCode

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/auth/hooks/useVerifyCode.ts` (new). Test file: `frontend/src/features/auth/hooks/useVerifyCode.test.ts`. |
| Classes and methods | useVerifyCode: submit |
| What to do | `submit`: Call SignInApi.verify with the registrationId and the six digits; one Idempotency-Key per action; a double tap sends one call. |
| Depends on | SignInApi.verify (ST-CUS01-010-FE-07) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-CUS01-010. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/hooks/useVerifyCode.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-04-enter-the-code.html; UX-CUS-04-main, UX-CUS-04-code-expired, UX-CUS-04-too-many-wrong-codes) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-010-FE-06 useCountdown

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/auth/hooks/useCountdown.ts` (new). Test file: `frontend/src/features/auth/hooks/useCountdown.test.ts`. |
| Classes and methods | useCountdown: tick |
| What to do | `tick`: Start from the seconds given, reduce by one each second, stop at zero; clean up the timer when the screen closes. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-CUS01-010. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/hooks/useCountdown.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-04-enter-the-code.html; UX-CUS-04-main, UX-CUS-04-code-expired, UX-CUS-04-too-many-wrong-codes) |
| Date rule | Compare dates and times only through the shared day helper; test with the clock at 23:00 local time and at the exact limit. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-010-FE-07 SignInApi

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/auth/services/sign-in.service.ts` (new). Test file: `frontend/src/features/auth/services/sign-in.service.test.ts`. |
| Classes and methods | SignInApi: verify |
| What to do | `verify`: POST through ApiClient with registrationId and the six digits; map CODE_WRONG, CODE_EXPIRED, CODE_LOCKED to their states. |
| Depends on | ApiClient (ST-CUS01-007-FE-12) |
| Test first | Unit test (Vitest): the call goes through ApiClient with the right method, address and body; answers map to the contract. No case id of its own: it carries US-CUS01-010. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/services/sign-in.service.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-04-enter-the-code.html; UX-CUS-04-main, UX-CUS-04-code-expired, UX-CUS-04-too-many-wrong-codes) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-010-FE-08 CodeSchema

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/auth/schemas/codeSchema.ts` (new). Test file: `frontend/src/features/auth/schemas/codeSchema.test.ts`. |
| Classes and methods | CodeSchema: parse |
| What to do | **New control A03, built here:** Anything but digits is dropped and only six digits are sent.<br>`parse`: Drop every character that is not a digit; accept exactly six digits; return them as text. |
| Depends on | none (can start at once) |
| Test first | Cases TC-CUS01-010-S02. Unit test (Vitest): good and bad values with the exact field messages. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/schemas/codeSchema.ts` |
| OWASP | A03 · AC-SEC-CUS-04-08 · Anything but digits is dropped and only six digits are sent |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-04-enter-the-code.html; UX-CUS-04-main, UX-CUS-04-code-expired, UX-CUS-04-too-many-wrong-codes) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS01-010-S02). The security test TC-CUS01-010-S02 of AC-SEC-CUS-04-08 passes, and `@owasp A03 AC-SEC-CUS-04-08` is in the class block of the pseudo-code; the class is not marked built before. The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-010-FE-09 SessionStore

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/store/session.store.ts` (new). Test file: `frontend/src/store/session.store.test.ts`. |
| Classes and methods | SessionStore: set, clear |
| What to do | `set`: Keep customer name, language, device kind and idle times from the verify answer; the tokens stay in http-only cookies.<br>`clear`: Forget everything; called by the session-ended handler (EPIC-CUS-02). |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): set, read, clear; nothing is kept after clear. No case id of its own: it carries US-CUS01-010. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/store/session.store.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-04-enter-the-code.html; UX-CUS-04-main, UX-CUS-04-code-expired, UX-CUS-04-too-many-wrong-codes) |
| Late call | A call still on its way when the session ends is ignored: its answer must not set a session or show data; test: end the session, then let the late answer arrive. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS01-010-FE-01 | - | - | `frontend/src/app/(public)/code/page.tsx` | section 6, slice 10 |
| ST-CUS01-010-FE-02 | AC-US-CUS01-010-01, AC-US-CUS01-010-02, AC-US-CUS01-010-03, AC-US-CUS01-010-04, {blue}AC-US-CUS01-010-05, {blue}AC-US-CUS01-010-06, {blue}AC-US-CUS01-010-07, {blue}AC-US-CUS01-010-08, AC-US-CUS01-010-09, AC-US-CUS01-010-10 | TC-CUS01-010-E01, TC-CUS01-010-J01, TC-CUS01-010-E02, TC-CUS01-010-J02, TC-CUS01-010-E03, TC-CUS01-010-J03, TC-CUS01-010-E04, TC-CUS01-010-J04, TC-CUS01-010-E05, TC-CUS01-010-J05, TC-CUS01-010-E06, TC-CUS01-010-J06, TC-CUS01-010-E07, TC-CUS01-010-J07, TC-CUS01-010-E08, TC-CUS01-010-J08, TC-CUS01-010-E09, TC-CUS01-010-J09, TC-CUS01-010-S01, TC-CUS01-010-C02, TC-CUS01-010-C03 | `frontend/src/features/auth/components/CodePage/CodePage.tsx` | section 6, slice 10 |
| ST-CUS01-010-FE-03 | - | - | `frontend/src/features/auth/components/OtpBoxes/OtpBoxes.tsx` | section 6, slice 10 |
| ST-CUS01-010-FE-04 | - | - | `frontend/src/features/auth/components/ResendLink/ResendLink.tsx` | section 6, slice 10 |
| ST-CUS01-010-FE-05 | - | - | `frontend/src/features/auth/hooks/useVerifyCode.ts` | section 6, slice 10 |
| ST-CUS01-010-FE-06 | - | - | `frontend/src/features/auth/hooks/useCountdown.ts` | section 6, slice 10 |
| ST-CUS01-010-FE-07 | - | - | `frontend/src/features/auth/services/sign-in.service.ts` | section 6, slice 10 |
| ST-CUS01-010-FE-08 | AC-US-CUS01-010-11 | TC-CUS01-010-S02 | `frontend/src/features/auth/schemas/codeSchema.ts` | section 6, slice 10 |
| ST-CUS01-010-FE-09 | - | - | `frontend/src/store/session.store.ts` | section 6, slice 10 |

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
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-01-registration-signin-v0.1.md, the story and the pseudo-code. |
