# Sub-tasks · US-CUS01-008 Customer registers with name, number and agreement

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS01-008** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS01-008 Customer registers with name, number and agreement |
| Epic | EPIC-CUS-01 (Welcome, registration, consent and code sign-in) |
| Layer | Front end |
| Story size | High |
| Built from | LLD-EPIC-CUS-01-registration-signin-v0.1.md, slice 8; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 10 |
| Acceptance criteria | 14 (2 security) |
| Contracts | API-AUTH-01, API-AUTH-02 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an end-to-end test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS01-008-01 | AC-CUS-02-01 | Given the registration screen, when it opens, then it shows the dealer line as read-only text, the Name field, the Mobile number field with +91, the agreement box with Read what you agree to, and the Send code button. | TC-CUS01-008-J01 | TC-CUS01-008-E01 | ST-CUS01-008-FE-02 |
| AC-US-CUS01-008-02 | AC-CUS-02-02 | Given no name is entered, when the customer taps Send code, then the Name field shows Please enter your name. and no code is sent. | TC-CUS01-008-J02 | TC-CUS01-008-E02 | ST-CUS01-008-FE-02 |
| AC-US-CUS01-008-03 | AC-CUS-02-03 | Given a number that is not ten digits (a leading +91 is allowed), when the customer taps Send code, then the Mobile number field shows Enter a 10-digit mobile number. and no code is sent. | TC-CUS01-008-J03 | TC-CUS01-008-E03 | ST-CUS01-008-FE-02 |
| AC-US-CUS01-008-04 | AC-CUS-02-04 | Given the box is not ticked, when the customer taps Send code, then the screen shows Please agree to continue. and no code is sent. | TC-CUS01-008-J04 | TC-CUS01-008-E04 | ST-CUS01-008-FE-02 |
| AC-US-CUS01-008-05 | AC-CUS-02-05 | Given valid fields and the box ticked, when the customer taps Send code, then the consent choices are recorded (API-AUTH-01), the code is requested (API-AUTH-02) and the code screen (CUS-04) opens. | TC-CUS01-008-J05 | TC-CUS01-008-E05 | ST-CUS01-008-FE-02 |
| AC-US-CUS01-008-06 | AC-CUS-02-06 | Given the customer taps Read what you agree to, when the consent screen opens and the customer returns with Back to registration, then name, number and chosen consent items are still filled in. | TC-CUS01-008-J06 | TC-CUS01-008-E06 | ST-CUS01-008-FE-02 |
| AC-US-CUS01-008-07 | AC-CUS-02-07 | Given the customer arrived through a dealer's QR code, when registering, then the dealer cannot be changed on this screen. | TC-CUS01-008-J07 | TC-CUS01-008-E07 | ST-CUS01-008-FE-02 |
| AC-US-CUS01-008-08 | AC-CUS-02-08 | Given the number is already registered, when the customer taps Send code, then the screen shows 'This mobile number is already registered. Sign in with a code instead. Your progress is saved.', the button reads Send me a code to sign in, Use another number is shown and no second Customer ID is created. | TC-CUS01-008-J08 | TC-CUS01-008-E08 | ST-CUS01-008-FE-02 |
| AC-US-CUS01-008-09 | AC-CUS-02-09 | Given the number is already registered, when the customer taps Send me a code to sign in, then a code is sent and the code screen opens for sign-in. | TC-CUS01-008-J09 | TC-CUS01-008-E09 | ST-CUS01-008-FE-02 |
| AC-US-CUS01-008-10 | AC-CUS-02-10 | Given the text message could not be sent, when the screen answers, then it shows We could not send the text message. with Try again and Change the number, keeps the fields filled in, and nothing is lost. | TC-CUS01-008-J10 | TC-CUS01-008-E10 | ST-CUS01-008-FE-02 |
| AC-US-CUS01-008-11 | AC-CUS-02-13 | Given the registration screen is opened in Hindi, when the customer reads it, then labels, hints and error messages are in Hindi. | TC-CUS01-008-J11 | TC-CUS01-008-E11 | ST-CUS01-008-FE-02 |
| AC-US-CUS01-008-12 | AC-CUS-02-14 | Given the kiosk touch screen and a 390 pixel wide phone, when the customer registers, then every field and button is usable on both. | TC-CUS01-008-J12 | TC-CUS01-008-E12 | ST-CUS01-008-FE-02 |
| AC-US-CUS01-008-13 | AC-SEC-CUS-02-01 | Given a name or number with hostile strings, when it is shown back or sent, then it is plain text and nothing runs. | TC-CUS01-008-S01 (security) | - | ST-CUS01-008-FE-02 |
| AC-US-CUS01-008-14 | AC-SEC-CUS-02-04 | Given a double tap on Send code, when the second tap comes, then no second registration or second text message is made. | TC-CUS01-008-S02 (security) | - | ST-CUS01-008-FE-02 |

| Contract | Contract check | Card |
|---|---|---|
| API-AUTH-01 | TC-CUS01-008-C01 | ST-CUS01-008-FE-02 |
| API-AUTH-02 | TC-CUS01-008-C02 | ST-CUS01-008-FE-02 |

The UX cases (one per state of the screen, at 390 px and 1440 px, English and Hindi) are owned by card ST-CUS01-008-FE-02:

| UX case | Screen and state | HF page |
|---|---|---|
| UX-CUS-02-main | CUS-02 Registration (main) | HF-CUS-02-registration-name-and-mobile-number.html |
| UX-CUS-02-mobile-number-already-registered | CUS-02 Mobile number already registered | HF-CUS-02-registration-name-and-mobile-number.html#mobile-number-already-registered |
| UX-CUS-02-text-message-could-not-be-sent | CUS-02 Text message could not be sent | HF-CUS-02-registration-name-and-mobile-number.html#text-message-could-not-be-sent |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| OutputEncoder | ST-PLT01-003-FE-01 | ST-CUS01-008-FE-02 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| DealerLine | ST-CUS01-007-FE-03 | ST-CUS01-008-FE-02 |
| UseText | ST-CUS01-007-FE-11 | ST-CUS01-008-FE-02 |
| ApiClient | ST-CUS01-007-FE-12 | ST-CUS01-008-FE-07, ST-CUS01-008-FE-08 |
| IdempotencyKey | ST-CUS01-007-FE-13 | ST-CUS01-008-FE-02 |
| CustomerShell | ST-CUS01-007-FE-15 | ST-CUS01-008-FE-01 |
| ActionBar | ST-CUS01-007-FE-19 | ST-CUS01-008-FE-02 |

## 4. Work order (test first)

Start with card ST-CUS01-008-FE-02: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS01-008-FE-02 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS01-008-FE-10 | supporting unit test | RegistrationDraftStore: save, read, clear |
| 2 | ST-CUS01-008-FE-09 | supporting unit test | RegisterSchema: parse |
| 3 | ST-CUS01-008-FE-07 | supporting unit test | RegistrationApi: register |
| 4 | ST-CUS01-008-FE-08 | supporting unit test | CodeRequestApi: request |
| 5 | ST-CUS01-008-FE-05 | supporting unit test | useRegister: submit |
| 6 | ST-CUS01-008-FE-06 | supporting unit test | useRequestCode: send |
| 7 | ST-CUS01-008-FE-02 | TC-CUS01-008-E01, TC-CUS01-008-J01, TC-CUS01-008-E02, TC-CUS01-008-J02, TC-CUS01-008-E03, TC-CUS01-008-J03, TC-CUS01-008-E04, TC-CUS01-008-J04, TC-CUS01-008-E05, TC-CUS01-008-J05, TC-CUS01-008-E06, TC-CUS01-008-J06, TC-CUS01-008-E07, TC-CUS01-008-J07, TC-CUS01-008-E08, TC-CUS01-008-J08, TC-CUS01-008-E09, TC-CUS01-008-J09, TC-CUS01-008-E10, TC-CUS01-008-J10, TC-CUS01-008-E11, TC-CUS01-008-J11, TC-CUS01-008-E12, TC-CUS01-008-J12, TC-CUS01-008-S01, TC-CUS01-008-S02, TC-CUS01-008-C01, TC-CUS01-008-C02 | RegisterPage: render, submit |
| 8 | ST-CUS01-008-FE-03 | supporting unit test | AgreeCheck: render |
| 9 | ST-CUS01-008-FE-04 | supporting unit test | FormField: render |
| 10 | ST-CUS01-008-FE-01 | supporting unit test | RegisterRoute: render |

## 5. The sub-tasks

### ST-CUS01-008-FE-01 RegisterRoute

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/app/(public)/register/page.tsx` (new). |
| Classes and methods | RegisterRoute: render |
| What to do | `render`: Read the dealer token and language from the address; render RegisterPage inside CustomerShell. No logic here (F1). |
| Depends on | RegisterPage (ST-CUS01-008-FE-02); CustomerShell (ST-CUS01-007-FE-15) |
| Test first | Component test: the route renders its feature component inside the shell and holds no logic. No case id of its own: it carries US-CUS01-008. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/app/(public)/register/page.tsx` |
| HF reference | HF-CUS-02-registration-name-and-mobile-number.html; states main, mobile-number-already-registered, text-message-could-not-be-sent; blocks the whole screen; UX cases UX-CUS-02-main, UX-CUS-02-mobile-number-already-registered, UX-CUS-02-text-message-could-not-be-sent |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-008-FE-02 RegisterPage

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `frontend/src/features/auth/components/RegisterPage/RegisterPage.tsx` (new). Test file: `frontend/src/features/auth/components/RegisterPage/RegisterPage.test.tsx`. |
| Classes and methods | RegisterPage: render, submit |
| What to do | **Call OutputEncoder.render** (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) for control A03; do not rebuild it.<br>**New control A04, built here:** A double tap on Send code makes no second registration or text message.<br>`render`: Dealer line read-only (DealerLine), Name, Mobile number with +91 prefix, AgreeCheck with the link Read what you agree to (opens the consent route; the draft is saved first), ActionBar. Hindi labels from UseText. Usable at 390 px and on the kiosk touch screen (F21).<br>`submit`:<br>1. RegisterSchema.parse (name 2 to 80, ten digits with optional +91, box ticked) shows the field messages and sends nothing when wrong.<br>2. Disable the button on the first tap and reuse the same Idempotency-Key until the answer arrives (no second registration or text message).<br>3. RegistrationApi.register then CodeRequestApi.request with the registrationId.<br>4. alreadyRegistered true: show the registered message and Send me a code to sign in.<br>5. 503 or a failed hand-off: show the text-message-failed alert with Try again and Change number.<br>6. Name and number come back only as plain text through OutputEncoder.render.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RegisterSchema.parse (ST-CUS01-008-FE-09); IdempotencyKey.create (ST-CUS01-007-FE-13); RegistrationApi.register (ST-CUS01-008-FE-07); CodeRequestApi.request (ST-CUS01-008-FE-08); OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01); FormField.render (ST-CUS01-008-FE-04); AgreeCheck.render (ST-CUS01-008-FE-03); DealerLine.render (ST-CUS01-007-FE-03); RegistrationDraftStore.save (ST-CUS01-008-FE-10); ActionBar (ST-CUS01-007-FE-19); UseText (ST-CUS01-007-FE-11) |
| Test first | Cases TC-CUS01-008-C01, TC-CUS01-008-C02, TC-CUS01-008-E01, TC-CUS01-008-E02, TC-CUS01-008-E03, TC-CUS01-008-E04, TC-CUS01-008-E05, TC-CUS01-008-E06, TC-CUS01-008-E07, TC-CUS01-008-E08, TC-CUS01-008-E09, TC-CUS01-008-E10, TC-CUS01-008-E11, TC-CUS01-008-E12, TC-CUS01-008-J01, TC-CUS01-008-J02, TC-CUS01-008-J03, TC-CUS01-008-J04, TC-CUS01-008-J05, TC-CUS01-008-J06, TC-CUS01-008-J07, TC-CUS01-008-J08, TC-CUS01-008-J09, TC-CUS01-008-J10, TC-CUS01-008-J11, TC-CUS01-008-J12, TC-CUS01-008-S01, TC-CUS01-008-S02. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/components/RegisterPage/RegisterPage.tsx` |
| OWASP | A03, A04 · AC-SEC-CUS-02-01; AC-SEC-CUS-02-04 · Name and number shown back are plain text; A double tap on Send code makes no second registration or text message |
| HF reference | HF-CUS-02-registration-name-and-mobile-number.html; states main, mobile-number-already-registered, text-message-could-not-be-sent; blocks the whole screen; UX cases UX-CUS-02-main, UX-CUS-02-mobile-number-already-registered, UX-CUS-02-text-message-could-not-be-sent |
| Credential question | The form carries a name and a mobile number but no code, password or e-mail address; it is sent by script as a POST with no value in the address; the markup test checks that. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS01-008-C01, TC-CUS01-008-C02, TC-CUS01-008-E01, TC-CUS01-008-E02, TC-CUS01-008-E03, TC-CUS01-008-E04, TC-CUS01-008-E05, TC-CUS01-008-E06, TC-CUS01-008-E07, TC-CUS01-008-E08, TC-CUS01-008-E09, TC-CUS01-008-E10, TC-CUS01-008-E11, TC-CUS01-008-E12, TC-CUS01-008-J01, TC-CUS01-008-J02, TC-CUS01-008-J03, TC-CUS01-008-J04, TC-CUS01-008-J05, TC-CUS01-008-J06, TC-CUS01-008-J07, TC-CUS01-008-J08, TC-CUS01-008-J09, TC-CUS01-008-J10, TC-CUS01-008-J11, TC-CUS01-008-J12, TC-CUS01-008-S01, TC-CUS01-008-S02). The security test TC-CUS01-008-S01 of AC-SEC-CUS-02-01 passes, and `@owasp A03 AC-SEC-CUS-02-01` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS01-008-S02 of AC-SEC-CUS-02-04 passes, and `@owasp A04 AC-SEC-CUS-02-04` is in the class block of the pseudo-code; the class is not marked built before. The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-008-FE-03 AgreeCheck

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/auth/components/AgreeCheck/AgreeCheck.tsx` (new). Test file: `frontend/src/features/auth/components/AgreeCheck/AgreeCheck.test.tsx`. |
| Classes and methods | AgreeCheck: render |
| What to do | `render`:<br>1. A tick box with a label and the link that opens the consent screen; the draft is saved first (RegistrationDraftStore.save).<br>2. An unticked box shows 'Please agree to continue.' when the form is checked. |
| Depends on | RegistrationDraftStore.save (ST-CUS01-008-FE-10) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CUS01-008. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/components/AgreeCheck/AgreeCheck.tsx` |
| HF reference | HF-CUS-02-registration-name-and-mobile-number.html; states main, mobile-number-already-registered, text-message-could-not-be-sent; blocks cx-check, cx-link (Read what you agree to); UX cases UX-CUS-02-main, UX-CUS-02-mobile-number-already-registered, UX-CUS-02-text-message-could-not-be-sent |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-008-FE-04 FormField

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/components/ui/FormField/FormField.tsx` (new). Test file: `frontend/src/components/ui/FormField/FormField.test.tsx`. |
| Classes and methods | FormField: render |
| What to do | `render`:<br>1. Label above the input, prefix (+91) inside the box, hint under it, error text in place of the hint when set.<br>2. Every field has a label and an error id read by the screen reader. |
| Depends on | none (can start at once) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CUS01-008. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/components/ui/FormField/FormField.tsx` |
| HF reference | HF-CUS-02-registration-name-and-mobile-number.html; states main, mobile-number-already-registered, text-message-could-not-be-sent; blocks cx-field, cx-label, cx-input-wrap, cx-prefix, cx-err; UX cases UX-CUS-02-main, UX-CUS-02-mobile-number-already-registered, UX-CUS-02-text-message-could-not-be-sent |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-008-FE-05 useRegister

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/auth/hooks/useRegister.ts` (new). Test file: `frontend/src/features/auth/hooks/useRegister.test.ts`. |
| Classes and methods | useRegister: submit |
| What to do | `submit`:<br>1. Call RegistrationApi.register with the draft and one Idempotency-Key per action; keep the key until the answer arrives.<br>2. Return registrationId and alreadyRegistered, or the error. |
| Depends on | RegistrationApi.register (ST-CUS01-008-FE-07) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-CUS01-008. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/hooks/useRegister.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-02-registration-name-and-mobile-number.html; UX-CUS-02-main, UX-CUS-02-mobile-number-already-registered, UX-CUS-02-text-message-could-not-be-sent) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-008-FE-06 useRequestCode

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/auth/hooks/useRequestCode.ts` (new). Test file: `frontend/src/features/auth/hooks/useRequestCode.test.ts`. |
| Classes and methods | useRequestCode: send |
| What to do | `send`:<br>1. Call CodeRequestApi.request with the registrationId and one Idempotency-Key per action.<br>2. Return resendAfterSeconds and the masked number; map 429 to the wait message and 503 to the text-message-failed state. |
| Depends on | CodeRequestApi.request (ST-CUS01-008-FE-08) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-CUS01-008. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/hooks/useRequestCode.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-02-registration-name-and-mobile-number.html; UX-CUS-02-main, UX-CUS-02-mobile-number-already-registered, UX-CUS-02-text-message-could-not-be-sent) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-008-FE-07 RegistrationApi

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/auth/services/registration.service.ts` (new). Test file: `frontend/src/features/auth/services/registration.service.test.ts`. |
| Classes and methods | RegistrationApi: register |
| What to do | `register`: POST through ApiClient with name, mobile, language, choices and the dealer token; return registrationId and alreadyRegistered. |
| Depends on | ApiClient (ST-CUS01-007-FE-12) |
| Test first | Unit test (Vitest): the call goes through ApiClient with the right method, address and body; answers map to the contract. No case id of its own: it carries US-CUS01-008. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/services/registration.service.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-02-registration-name-and-mobile-number.html; UX-CUS-02-main, UX-CUS-02-mobile-number-already-registered, UX-CUS-02-text-message-could-not-be-sent) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-008-FE-08 CodeRequestApi

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/auth/services/code-request.service.ts` (new). Test file: `frontend/src/features/auth/services/code-request.service.test.ts`. |
| Classes and methods | CodeRequestApi: request |
| What to do | `request`: POST through ApiClient with registrationId; return resendAfterSeconds and maskedMobile. |
| Depends on | ApiClient (ST-CUS01-007-FE-12) |
| Test first | Unit test (Vitest): the call goes through ApiClient with the right method, address and body; answers map to the contract. No case id of its own: it carries US-CUS01-008. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/services/code-request.service.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-02-registration-name-and-mobile-number.html; UX-CUS-02-main, UX-CUS-02-mobile-number-already-registered, UX-CUS-02-text-message-could-not-be-sent) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-008-FE-09 RegisterSchema

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/auth/schemas/registerSchema.ts` (new). Test file: `frontend/src/features/auth/schemas/registerSchema.test.ts`. |
| Classes and methods | RegisterSchema: parse |
| What to do | `parse`:<br>1. Name 2 to 80 characters: 'Please enter your name.'; number ten digits with optional +91: 'Enter a 10-digit mobile number.'; box ticked: 'Please agree to continue.'<br>2. Return the clean values or the field messages; send nothing when wrong. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): good and bad values with the exact field messages. No case id of its own: it carries US-CUS01-008. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/schemas/registerSchema.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-02-registration-name-and-mobile-number.html; UX-CUS-02-main, UX-CUS-02-mobile-number-already-registered, UX-CUS-02-text-message-could-not-be-sent) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-008-FE-10 RegistrationDraftStore

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/store/registration-draft.store.ts` (new). Test file: `frontend/src/store/registration-draft.store.test.ts`. |
| Classes and methods | RegistrationDraftStore: save, read, clear |
| What to do | `save`: Keep name, number and choices in browser memory only (never in storage that outlives the tab).<br>`read`: Return the draft or nothing.<br>`clear`: Forget the draft at sign-in and at session end. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): set, read, clear; nothing is kept after clear. No case id of its own: it carries US-CUS01-008. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/store/registration-draft.store.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-02-registration-name-and-mobile-number.html; UX-CUS-02-main, UX-CUS-02-mobile-number-already-registered, UX-CUS-02-text-message-could-not-be-sent) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS01-008-FE-01 | - | - | `frontend/src/app/(public)/register/page.tsx` | section 6, slice 8 |
| ST-CUS01-008-FE-02 | AC-US-CUS01-008-01, AC-US-CUS01-008-02, AC-US-CUS01-008-03, AC-US-CUS01-008-04, AC-US-CUS01-008-05, AC-US-CUS01-008-06, AC-US-CUS01-008-07, AC-US-CUS01-008-08, AC-US-CUS01-008-09, AC-US-CUS01-008-10, AC-US-CUS01-008-11, AC-US-CUS01-008-12, AC-US-CUS01-008-13, AC-US-CUS01-008-14 | TC-CUS01-008-E01, TC-CUS01-008-J01, TC-CUS01-008-E02, TC-CUS01-008-J02, TC-CUS01-008-E03, TC-CUS01-008-J03, TC-CUS01-008-E04, TC-CUS01-008-J04, TC-CUS01-008-E05, TC-CUS01-008-J05, TC-CUS01-008-E06, TC-CUS01-008-J06, TC-CUS01-008-E07, TC-CUS01-008-J07, TC-CUS01-008-E08, TC-CUS01-008-J08, TC-CUS01-008-E09, TC-CUS01-008-J09, TC-CUS01-008-E10, TC-CUS01-008-J10, TC-CUS01-008-E11, TC-CUS01-008-J11, TC-CUS01-008-E12, TC-CUS01-008-J12, TC-CUS01-008-S01, TC-CUS01-008-S02, TC-CUS01-008-C01, TC-CUS01-008-C02 | `frontend/src/features/auth/components/RegisterPage/RegisterPage.tsx` | section 6, slice 8 |
| ST-CUS01-008-FE-03 | - | - | `frontend/src/features/auth/components/AgreeCheck/AgreeCheck.tsx` | section 6, slice 8 |
| ST-CUS01-008-FE-04 | - | - | `frontend/src/components/ui/FormField/FormField.tsx` | section 6, slice 8 |
| ST-CUS01-008-FE-05 | - | - | `frontend/src/features/auth/hooks/useRegister.ts` | section 6, slice 8 |
| ST-CUS01-008-FE-06 | - | - | `frontend/src/features/auth/hooks/useRequestCode.ts` | section 6, slice 8 |
| ST-CUS01-008-FE-07 | - | - | `frontend/src/features/auth/services/registration.service.ts` | section 6, slice 8 |
| ST-CUS01-008-FE-08 | - | - | `frontend/src/features/auth/services/code-request.service.ts` | section 6, slice 8 |
| ST-CUS01-008-FE-09 | - | - | `frontend/src/features/auth/schemas/registerSchema.ts` | section 6, slice 8 |
| ST-CUS01-008-FE-10 | - | - | `frontend/src/store/registration-draft.store.ts` | section 6, slice 8 |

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
| P-4 | Front-end foundation pieces (ApiClient, UseText, TenantProvider, shell, FormField, AlertBanner, ActionBar) have no owner. LLD-EPIC-CUS-02, CUS-03, CUS-04 and CUS-06 now cite them as written here (slice 7), as do TEN-01 and TEN-02 | {blue}Accept slice 7 as the owner until a foundation epic exists; CUS-03, 04 and 06 cite LLD-EPIC-CUS-01 slice 7{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-01-registration-signin-v0.1.md, the story and the pseudo-code. |
