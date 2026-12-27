# PRD · Sprint S08 · Release R4

**Version 0.1** · 27 Dec 2026 · Draft for sprint planning · Dates: to be set at sprint planning  
Made by `/prd` (prd-from-lld) from the stories, the LLD and the sub-task documents. Colours: {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Overview

Sprint S08 is the second and closing sprint of release R4 (release plan `docs/releases/RELEASE-PLAN-v0.2.md`, phase 1, customer epics). It builds the four customer screens of EPIC-CUS-01: the welcome screen (US-CUS01-007), registration with name, number and agreement (US-CUS01-008), the consent text and choices (US-CUS01-009) and the code screen that signs the customer in (US-CUS01-010). It uses the back-end contracts built in S06 and S07 (API-AUTH-01, 02, 03, 08, 09, 10) and the platform class OutputEncoder of S04. The four stories need cards of each other (the welcome page needs the shared text, client and shell cards of its own story; the register page needs `DealerLine` and `ActionBar`; the code page needs `useRequestCode`; the feature door needs all four pages), so they cannot be split. The sprint has 47 cards: the release plan marks it oversize (target 20 to 30; decision D2 accepts the longer sprint because the stories need each other) and it is built whole. S08 closes R4, so its last task runs the release gate.

| Item | Value |
|---|---|
| Release | R4 (S07, S08) |
| Epic | EPIC-CUS-01 Welcome, registration, consent and code sign-in |
| Stories | US-CUS01-007, US-CUS01-008, US-CUS01-009, US-CUS01-010 |
| Cards | 47 (all front end): 007: 22, 008: 10, 009: 6, 010: 9 |
| New test cases | 83 (007: 15, 008: 28, 009: 18, 010: 22); 6 are security `S` tests (TC-CUS01-007-S01, 008-S01, 008-S02, 009-S01, 010-S01, 010-S02) |
| Tests carried forward | 2150 backend tests (281 files) and 72 front-end tests (7 files) of S01 to S07; 94 of them `S` tests |
| Screens | 4 (CUS-01 to CUS-04), each with 3 states, in English and Hindi, from the HF pages `HF-CUS-01` to `HF-CUS-04` |
| Chat | a separate code base; not built here (the assistant greeting shows the name and label only) |
| Dates | to be set at sprint planning |

## 2. Goals (acceptance criteria)

### US-CUS01-007 · Customer sees the welcome screen and chooses how to start

| Criterion | Epic criterion | Given / When / Then | Unit (J) or security (S) test | End-to-end (E) test | Cards |
|---|---|---|---|---|---|
| AC-US-CUS01-007-01 | AC-CUS-01-01 | Given a valid QR link, when the welcome screen opens, then it shows the tenant logo, the programme name, the assistant greeting with its name and the label set by the tenant, the English / Hindi switch and the Get started button. | TC-CUS01-007-J01 | TC-CUS01-007-E01 | ST-CUS01-007-FE-02 |
| AC-US-CUS01-007-02 | AC-CUS-01-02 | Given the welcome screen, when the customer taps Get started, then the registration screen (CUS-02) opens. | TC-CUS01-007-J02 | TC-CUS01-007-E02 | ST-CUS01-007-FE-02 |
| AC-US-CUS01-007-03 | AC-CUS-01-03 | Given the welcome screen, when a returning customer taps I already registered, then the code screen (CUS-04) opens for sign-in with the same mobile number. | TC-CUS01-007-J03 | TC-CUS01-007-E03 | ST-CUS01-007-FE-02 |
| AC-US-CUS01-007-04 | AC-CUS-01-04 | Given the welcome screen in English, when the customer taps Hindi, then all text changes to Hindi at once, the choice is kept for the next screens and saved to the profile after sign-in. | TC-CUS01-007-J04 | TC-CUS01-007-E04 | ST-CUS01-007-FE-02 |
| AC-US-CUS01-007-05 | AC-CUS-01-05 | Given a QR code of a dealer, when the welcome screen opens on the kiosk, then the dealer name from the QR code is shown. | TC-CUS01-007-J05 | TC-CUS01-007-E05 | ST-CUS01-007-FE-02 |
| AC-US-CUS01-007-06 | AC-CUS-01-06 | Given a QR link that is missing, altered or of a deactivated dealer, when the welcome screen opens, then Get started is not offered and the customer sees a message to ask the dealer for a new code. | TC-CUS01-007-J06 | TC-CUS01-007-E06 | ST-CUS01-007-FE-02 |
| AC-US-CUS01-007-07 | AC-SEC-CUS-01-03 | Given a dealer token or language value with script text, when the welcome screen shows them, then they are shown as plain text and nothing runs. | TC-CUS01-007-S01 (security) | - | ST-CUS01-007-FE-02 |

### US-CUS01-008 · Customer registers with name, number and agreement

| Criterion | Epic criterion | Given / When / Then | Unit (J) or security (S) test | End-to-end (E) test | Cards |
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

### US-CUS01-009 · Customer reads what the programme keeps and chooses

| Criterion | Epic criterion | Given / When / Then | Unit (J) or security (S) test | End-to-end (E) test | Cards |
|---|---|---|---|---|---|
| AC-US-CUS01-009-01 | AC-CUS-03-01 | Given the consent screen opens, when it is shown, then it displays a short summary, the three choices, the note of what is never kept, the Read the full text link and the Back to registration button, in the customer's language. | TC-CUS01-009-J01 | TC-CUS01-009-E01 | ST-CUS01-009-FE-02 |
| AC-US-CUS01-009-02 | AC-CUS-03-02 | Given the learning record choice, when the customer looks at it, then it is ticked, marked as needed for the programme and cannot be unticked. | TC-CUS01-009-J02 | TC-CUS01-009-E02 | ST-CUS01-009-FE-02 |
| AC-US-CUS01-009-03 | AC-CUS-03-03 | Given the Messages and Improve the lessons choices, when the customer ticks or unticks them, then the choice is kept and returned to registration; the customer may continue with either or both unticked. | TC-CUS01-009-J03 | TC-CUS01-009-E03 | ST-CUS01-009-FE-02 |
| AC-US-CUS01-009-04 | AC-CUS-03-04 | Given the note on the screen, when the customer reads it, then it says nothing is kept about children, no Aadhaar number and no face or voice recordings. | TC-CUS01-009-J04 | TC-CUS01-009-E04 | ST-CUS01-009-FE-02 |
| AC-US-CUS01-009-05 | AC-CUS-03-07 | Given the note on changing choices later, when the customer reads it, then it says a choice can be withdrawn and the matching use stops; the place to do it is the menu (proposed). | TC-CUS01-009-J05 | TC-CUS01-009-E05 | ST-CUS01-009-FE-02 |
| AC-US-CUS01-009-06 | AC-CUS-03-08 | Given the customer taps Back to registration or the back arrow, when the registration screen opens, then the choices are saved and the agreement box is available to tick. | TC-CUS01-009-J06 | TC-CUS01-009-E06 | ST-CUS01-009-FE-02 |
| AC-US-CUS01-009-07 | AC-CUS-03-09 | Given the language is Hindi, when the consent screen opens, then summary, choices, note and the full text link are in Hindi. | TC-CUS01-009-J07 | TC-CUS01-009-E07 | ST-CUS01-009-FE-02 |
| AC-US-CUS01-009-08 | AC-CUS-03-10 | Given the full text cannot be loaded, when the customer taps Read the full text, then a message says it could not be loaded, offers Try again, and the short summary and choices stay usable. | TC-CUS01-009-J08 | TC-CUS01-009-E08 | ST-CUS01-009-FE-02 |
| AC-US-CUS01-009-09 | AC-SEC-CUS-03-06 | Given consent text that contains markup or script, when it is shown, then it is shown as plain text. | TC-CUS01-009-S01 (security) | - | ST-CUS01-009-FE-02 |

### US-CUS01-010 · Customer enters the code and signs in

| Criterion | Epic criterion | Given / When / Then | Unit (J) or security (S) test | End-to-end (E) test | Cards |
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

Contract checks of US-CUS01-007:

| Contract | Check | Card |
|---|---|---|
| API-AUTH-09 | TC-CUS01-007-C09 | ST-CUS01-007-FE-02 |
| API-AUTH-10 | TC-CUS01-007-C10 | ST-CUS01-007-FE-02 |

Contract checks of US-CUS01-008:

| Contract | Check | Card |
|---|---|---|
| API-AUTH-01 | TC-CUS01-008-C01 | ST-CUS01-008-FE-02 |
| API-AUTH-02 | TC-CUS01-008-C02 | ST-CUS01-008-FE-02 |

Contract checks of US-CUS01-009:

| Contract | Check | Card |
|---|---|---|
| API-AUTH-08 | TC-CUS01-009-C08 | ST-CUS01-009-FE-02 |

Contract checks of US-CUS01-010:

| Contract | Check | Card |
|---|---|---|
| API-AUTH-02 | TC-CUS01-010-C02 | ST-CUS01-010-FE-02 |
| API-AUTH-03 | TC-CUS01-010-C03 | ST-CUS01-010-FE-02 |

Story rules in short: the server text and the dealer token are shown as plain text through OutputEncoder; the code is sent in the body of a POST and only as six digits; one Idempotency-Key per action (a double tap sends one call); the screens never show the right code or whether an account exists beyond their own states; the language chosen before sign-in is kept on the device and saved with API-AUTH-10 after sign-in.

## 3. Architecture

The design is in the LLD, not redrawn here: `docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md` (v0.1), slices 7 to 10. The sub-task documents are `docs/modules/CUS/subtasks/EPIC-CUS-01/SUBTASKS-US-CUS01-0{07,08,09,10}-v0.1.md`. Screens: `docs/HF-Mockups/HighFidelity/05-Customer/HF-CUS-01` to `HF-CUS-04`.

Pseudo-code copied into `source-code/frontend` by this `/prd` run (`copy_pseudo.py --target source-code --only frontend/ --layout nested`, once per story; copy log `source-code/docs/pseudo-copy-log.csv`; `check_pseudo.py` printed PASS for the copied files, `check_owasp.py` was run on the LLD):

| Story | Files copied by `copy_pseudo.py` | Copied by hand | Not overwritten by the script |
|---|---|---|---|
| US-CUS01-007 | 20 | `index.ts` of each of the 17 component folders (the script does not make them; the structure check needs them) | `constants/addressMap.ts` and `features/auth/index.ts` (the scaffold files exist; cards 007-FE-22 and 007-FE-08 extend them by hand) |
| US-CUS01-008 | 10 | (index files counted above) | none |
| US-CUS01-009 | 6 | | none |
| US-CUS01-010 | 9 | | none |
| Total | 45 | 17 index files; the nine `.gitkeep` files of the folders that now hold files were removed | 2 |

The 47 cards map to 47 files (45 copied plus the two scaffold files). The pseudo-code is a class skeleton; each card turns it into a function component, hook, store or service as the card says, keeping the file name, the card id and the class block.

Design of the code (the same for every screen): a screen is a thin view (presentational function component) plus a framework-free controller class that holds the state and the calls (ports: a fetch function, a clock, a storage object). The views are tested by rendering to markup (`renderToStaticMarkup`); the controllers and the journeys are tested directly with in-memory fakes. This is because the front end has no DOM test package and none may be added.

## 4. Out of scope

- Every other story of the release plan, in particular the home screen and the session pages (EPIC-CUS-02, S09), the menu, the idle notice and the session-ended handler.
- The chat and the avatar: a separate code base.
- Wiring and real parts: the Nest module and the real database are not part of this sprint; the screens call the contracts through a fetch port with an in-memory fake. No browser is run (no Playwright, no screenshot, no `next build`): the end-to-end (E) cases run as journeys through the real controllers with a fake server.
- Semgrep is not run (decision L-38); hand checks are noted in each gate note.

## 5. Dependencies

| Dependency | Status | Handling |
|---|---|---|
| Foundation sub-tasks of EPIC-CUS-01 (story number 000) | none exist | none needed |
| OutputEncoder (ST-PLT01-003-FE-01) | built (S04) | reused as built |
| Back-end contracts API-AUTH-01, 02, 03, 08, 09, 10 | built (S06, S07) | the specs use the shapes of `docs/openapi/customer.v1.json` |
| TBD-Future (real server, SMS provider, browser run, Semgrep) | none here | ports with in-memory fakes |
| No new npm package | rule | none needed |

## 6. Tests carried forward

All 2150 backend tests of S01 to S07 (281 files), the 72 front-end tests (7 files) and the e2e test of the scaffold (1) must stay green (baseline of S08, Task 0); 94 of them are `S` tests. Source: `docs/releases/R4/sprints/S07/test-results/summary.md` (closing run `regression/2026-12-27_closing/`, `test-names.txt` for the by-name comparison).

| Earlier sprint | Stories | Test files | Tests | Where they run |
|---|---|---|---|---|
| S01 to S06 (R1 to R3) | the platform security classes, the staff and tenant stories, the first customer stories | 276 | 2117 (94 `S`) | `source-code/backend`, `npm test` |
| S07 (R4) | US-CUS01-006 | 5 | 33 | `source-code/backend`, `npm test` |
| S04 (R2) | US-PLT01-003 (front end part) | 7 | 72 (4 `S`, counted in the 94) | `source-code/frontend`, `npm run test:unit` |
| All | **Total** plus the e2e test (`npm run test:e2e`, 1 test) | **281 + 7** | **2150 + 72** (+1 e2e) | |

The release plan's "176 test cases carried forward" counts story-level test case ids; the figure that must stay green here is the real test count above, compared by name. After S08 the front end shows 72 plus the new specs; the project shows 100 `S` tests.

## 7. Test results folders

`docs/releases/R4/sprints/S08/test-results/` with `jest/` (Vitest results of the front-end specs, red and green run of every task), `security/` (the gate note of every task and the `S` test run) and `regression/` (baseline and closing). Because the sprint has screens, the UX markup comparison is written in `summary.md` (no `e2e/` or `ux/` picture folder: no browser). The release gate of R4 is saved to `docs/releases/R4/test-results/regression/<date>_release/`.

## 8. Tasks

See `TASKS.md` in this folder: 50 tasks (Task 0 baseline, Task 1 stylesheet, 47 card tasks, closing regression with release gate and close).
