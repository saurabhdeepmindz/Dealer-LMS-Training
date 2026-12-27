# PRD · Sprint S10 · Release R5

**Version 0.1** · 27 Dec 2026 · Draft for sprint planning · Dates: to be set at sprint planning  
Made by `/prd` (prd-from-lld) from the stories, the LLD and the sub-task documents. Colours: {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Overview

Sprint S10 is the second and closing sprint of release R5 (release plan `docs/releases/RELEASE-PLAN-v0.2.md`, phase 1, customer epics). It finishes the part of EPIC-CUS-02 (session, menu and system states) that comes before the menu: two back-end stories (the platform saves progress after every step, API-PRG-04, US-CUS02-005, and removes it after the tenant's retention period, US-CUS02-006) and three screen stories (the Session ended page, US-CUS02-009; the error, offline, empty and slow-network cards, US-CUS02-010; the offline answer queue that keeps answers on the device and sends them when the connection returns, US-CUS02-011). Stories 010 and 011 call each other's cards (the plan marks them "same sprint, built first"); 005 and 006 need the progress repository of S09; 009 stands on the session end of S09 (API-AUTH-05). The sprint has 24 cards (back end 10, front end 14), under the 32 cards of a normal sprint. The menu and the idle-notice screens (US-CUS02-007 and 008) are stories of S12 and are not built here; the chat is a separate code base and is not built. S10 closes R5, so it ends with the release gate.

| Item | Value |
|---|---|
| Release | R5 (S09, S10), closed by this sprint |
| Epic | EPIC-CUS-02 Session, menu and system states |
| Stories | US-CUS02-005, US-CUS02-006, US-CUS02-009, US-CUS02-010, US-CUS02-011 |
| Cards | 24: 005: 7 (back end), 006: 3 (back end), 009: 5 (front end), 010: 5 (front end), 011: 4 (front end) |
| New test cases | 60 (005: 14, 006: 5, 009: 15, 010: 18, 011: 8); 11 are security `S` tests (005: S01 to S05, 006: S01, 009: S01 and S02, 010: S01 and S02, 011: S01); by kind 23 J, 6 P, 17 E, 11 S and 3 C |
| Tests carried forward | 2351 backend tests (308 files), 1 e2e test and 568 front-end tests (51 files) of S01 to S09; 114 of them `S` tests |
| Screens | 3: CUS-22 Session ended (3 states), CUS-23 Error, offline, empty and slow-network states (2 states; one page of cards), the offline queue has no screen of its own (it uses the CUS-23 offline card) |
| Dates | to be set at sprint planning |

## 2. Goals (acceptance criteria)

The cards named in the last column are the cards of the sub-task documents (`docs/modules/CUS/subtasks/EPIC-CUS-02/SUBTASKS-US-CUS02-005`, `006`, `009`, `010`, `011`), shortened to their number. {blue}Which card makes a plain criterion pass is a suggestion of those documents.{/blue}

### US-CUS02-005 · Platform saves progress after every step

| Criterion | Epic criterion | Given / When / Then | Unit or security test | API test | Cards |
|---|---|---|---|---|---|
| AC-US-CUS02-005-01 | AC-CUS-02-X-01 | Given the customer is signed in, when each step is completed (tip seen, skipped or done, answer saved), then the platform stores it at once (API-PRG-04) so that closing the screen loses nothing. | TC-CUS02-005-J01 | TC-CUS02-005-P01 | BE-01, BE-04 |
| {blue}AC-US-CUS02-005-02{/blue} | AC-CUS-02-X-03 | {blue}Given two screens use the same Customer ID at the same time, when both save, then the later saved result is kept, and a lesson already done is not set back (open point P-7).{/blue} | TC-CUS02-005-J02 | TC-CUS02-005-P02 | BE-01, BE-04 |
| AC-US-CUS02-005-03 | AC-CUS-23-03 | Given answers made offline are sent when the connection returns, when the platform receives them, then each is saved once and progress is the same on every device. | TC-CUS02-005-J03 | TC-CUS02-005-P03 | BE-01, BE-04 |
| AC-US-CUS02-005-04 | AC-CUS-23-10 | Given a save failed earlier, when it is sent again with the same key, then the step is saved once and no step is lost. | TC-CUS02-005-J04 | TC-CUS02-005-P04 | BE-01, BE-04 |
| AC-US-CUS02-005-05 | AC-SEC-CUS-02-X-01 | Given a request to read or save progress without a valid session, when it is made, then it is refused with the standard error and a security-log entry is written. | TC-CUS02-005-S01 (security) | - | BE-01 |
| AC-US-CUS02-005-06 | AC-SEC-CUS-02-X-02 | Given a progress request with a customer identifier of another customer, when it is sent, then the other customer's record is neither returned nor changed. | TC-CUS02-005-S02 (security) | - | BE-04 |
| AC-US-CUS02-005-07 | AC-SEC-CUS-02-X-03 | Given a progress save with a wrong type, length or value (for example a state other than seen, skipped or done), when it is sent, then it is refused naming the field and nothing is saved. | TC-CUS02-005-S03 (security) | - | BE-02 |
| AC-US-CUS02-005-08 | AC-SEC-CUS-02-X-04 | Given a progress save sent twice, when the second arrives with the same idempotency key, then it has no second effect. | TC-CUS02-005-S04 (security) | - | BE-01 |
| AC-US-CUS02-005-09 | AC-SEC-CUS-02-X-05 | Given progress is saved by the customer, when the data is stored, then it is encrypted at rest and a read response marks it as not to be stored by browsers. | TC-CUS02-005-S05 (security) | - | BE-04 |

Contract check: API-PRG-04 by TC-CUS02-005-C04 on card ST-CUS02-005-BE-01.

### US-CUS02-006 · Platform removes progress after the tenant's retention period

| Criterion | Epic criterion | Given / When / Then | Unit or security test | API test | Cards |
|---|---|---|---|---|---|
| AC-US-CUS02-006-01 | AC-CUS-22-07 | Given progress older than the tenant's retention period, when the retention job runs, then that progress is removed and a customer signing in sees a fresh start. | TC-CUS02-006-J01 | TC-CUS02-006-P01 | BE-01 |
| AC-US-CUS02-006-02 | AC-CUS-02-X-07 | Given the tenant's retention rule, when it is set or changed, then it controls how long progress is kept for that tenant only. | TC-CUS02-006-J02 | TC-CUS02-006-P02 | BE-01 |
| AC-US-CUS02-006-03 | AC-SEC-CUS-02-X-06 | Given retention removal of progress, when it runs, then an audit entry with what, when and result is written. | TC-CUS02-006-S01 (security) | - | BE-01 |

Contract check: none (internal story).

### US-CUS02-009 · Customer sees that the session has ended and nothing is left on the screen

| Criterion | Epic criterion | Given / When / Then | Unit or security test | End-to-end test | Cards |
|---|---|---|---|---|---|
| AC-US-CUS02-009-01 | AC-CUS-22-01 | Given a session has ended by exit or by idle time-out, when the Session ended screen opens, then it says "Your session has ended", that the progress is saved and that the details are no longer shown on this screen. | TC-CUS02-009-J01 | TC-CUS02-009-E01 | FE-02 |
| AC-US-CUS02-009-02 | AC-CUS-22-02 | Given the Session ended screen is showing, when the customer taps Start again, then the welcome screen opens and no name, number or result of the earlier customer is shown anywhere. | TC-CUS02-009-J02 | TC-CUS02-009-E02 | FE-02 |
| AC-US-CUS02-009-03 | AC-CUS-22-03 | Given the session has ended, when the customer presses the browser Back button, then no earlier signed-in screen or personal detail is shown and the customer is taken to the welcome or session-ended screen. | TC-CUS02-009-J03 | TC-CUS02-009-E03 | FE-02 |
| AC-US-CUS02-009-04 | AC-CUS-22-04 | Given a kiosk, when the Session ended screen has been shown for the return wait, then the app returns to the welcome screen by itself; the screen shows a note that it will do so. | TC-CUS02-009-J04 | TC-CUS02-009-E04 | FE-02 |
| AC-US-CUS02-009-05 | AC-CUS-22-05 | Given a phone, when the Session ended screen is shown, then it does not return by itself, shows a line that the customer can come back any time, and waits for Start again. | TC-CUS02-009-J05 | TC-CUS02-009-E05 | FE-02 |
| AC-US-CUS02-009-06 | AC-CUS-22-06 | Given the customer ended the session on a kiosk, when the same customer signs in on a phone with their Customer ID and a code, then the progress saved before the exit is shown and the next step is offered. | TC-CUS02-009-J06 | TC-CUS02-009-E06 | FE-02 |
| AC-US-CUS02-009-07 | AC-SEC-CUS-22-01 | Given a session that has ended, when the screen is shown, then personal details (name, mobile number, scores) are removed from the screen, from browser storage and from the cache, and the page is marked as not to be stored. | TC-CUS02-009-S01 (security) | - | FE-03 |
| AC-US-CUS02-009-08 | AC-SEC-CUS-22-03 | Given the Session ended screen, when the log of the test run is scanned, then no mobile number or name appears in clear text. | TC-CUS02-009-S02 (security) | - | FE-05 |

Contract check: API-AUTH-05 by TC-CUS02-009-C05 on card ST-CUS02-009-FE-02.

### US-CUS02-010 · Customer sees a clear message for every error, offline, empty and slow state

| Criterion | Epic criterion | Given / When / Then | Unit or security test | End-to-end test | Cards |
|---|---|---|---|---|---|
| AC-US-CUS02-010-01 | AC-CUS-23-01 | Given the review page, when it opens, then it shows one card for each situation: offline, something went wrong on our side, nothing here yet, this is taking longer than usual, we could not send the code, and microphone or camera is blocked. | TC-CUS02-010-J01 | TC-CUS02-010-E01 | FE-01 |
| AC-US-CUS02-010-02 | AC-CUS-23-02 | Given the customer is offline, when a card shows, then it says answers are kept and will be sent when the connection returns and offers Try again. | TC-CUS02-010-J02 | TC-CUS02-010-E02 | FE-01 |
| AC-US-CUS02-010-03 | AC-CUS-23-04 | Given the connection is slow, when a card shows, then it says the app is still trying, shows a progress bar and offers Keep waiting. | TC-CUS02-010-J03 | TC-CUS02-010-E03 | FE-01 |
| AC-US-CUS02-010-04 | AC-CUS-23-05 | Given the customer has no results yet, when the empty card shows, then it says what to finish first and offers Go to the lessons, which opens the home screen. | TC-CUS02-010-J04 | TC-CUS02-010-E04 | FE-01 |
| AC-US-CUS02-010-05 | AC-CUS-23-06 | Given the text message with the code could not be sent, when the card shows, then it tells the customer to check the number and offers Check my number, which returns to the number entry screen. | TC-CUS02-010-J05 | TC-CUS02-010-E05 | FE-01 |
| AC-US-CUS02-010-06 | AC-CUS-23-07 | Given the microphone or camera is blocked, when the card shows, then it tells the customer to allow it in the phone settings and offers Type instead. | TC-CUS02-010-J06 | TC-CUS02-010-E06 | FE-01 |
| AC-US-CUS02-010-07 | AC-CUS-23-08 | Given a server error, when the card shows, then it says this is not the customer's fault, offers Try again and does not show any technical detail. | TC-CUS02-010-J07 | TC-CUS02-010-E07 | FE-01 |
| AC-US-CUS02-010-08 | AC-CUS-23-09 | Given a real screen meets one of these situations, when it happens, then only the one matching card is shown on that screen, in the customer's language. | TC-CUS02-010-J08 | TC-CUS02-010-E08 | FE-01 |
| AC-US-CUS02-010-09 | AC-SEC-CUS-23-01 | Given any failure answered by the server, when the card shows, then the message contains no stack, query, path or library name, and the server body is the standard failure body. | TC-CUS02-010-S01 (security) | - | FE-03 |
| AC-US-CUS02-010-10 | AC-SEC-CUS-23-02 | Given the code could not be sent, when the card shows, then the wording is the same whether or not the number is registered and does not say if an account exists. | TC-CUS02-010-S02 (security) | - | FE-03 |

Contract check: none (internal story).

### US-CUS02-011 · Customer's answers are kept when offline and sent when the connection returns

| Criterion | Epic criterion | Given / When / Then | Unit or security test | End-to-end test | Cards |
|---|---|---|---|---|---|
| AC-US-CUS02-011-01 | AC-CUS-23-02 | Given the customer is offline, when a step is finished, then the answer is kept on the device and the card says that answers are kept and will be sent when the customer is back online, with Try again. | TC-CUS02-011-J01 | TC-CUS02-011-E01 | FE-01 |
| AC-US-CUS02-011-02 | AC-CUS-23-03 | Given answers were made offline, when the connection returns, then they are sent to the platform and progress is the same on every device. | TC-CUS02-011-J02 | TC-CUS02-011-E02 | FE-01 |
| AC-US-CUS02-011-03 | AC-CUS-23-10 | Given progress saving fails after a step, when the connection is available again, then the step is saved without the customer repeating it and no step is lost. | TC-CUS02-011-J03 | TC-CUS02-011-E03 | FE-01 |
| AC-US-CUS02-011-04 | AC-SEC-CUS-23-03 | Given answers are kept while offline, when the session ends, then no personal detail stays in the device store after sign-out other than what the exit rule in open point P-8 allows. | TC-CUS02-011-S01 (security) | - | FE-01 |

Contract check: API-PRG-04 by TC-CUS02-011-C04 on card ST-CUS02-011-FE-01.
The UX cases of the screens (one per state, at 390 px and 1440 px, English and Hindi) are UX-CUS-22-main, UX-CUS-22-kiosk-with-automatic-return, UX-CUS-22-phone-with-a-come-back-any-time-line (HF-CUS-22-session-ended.html) and UX-CUS-23-main, UX-CUS-23-each-card-is-a-state-of-a-real-screen (HF-CUS-23-error-offline-empty-and-slow-network-sta.html). The pixel comparison needs a browser and none is available here, so the UX proof of S10 is the markup comparison of every state against the HF page (classes and texts, English and Hindi), written in `summary.md`, as in S08.

## 3. Architecture

The design is in the LLD, not redrawn here: `docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md` (v0.1), slices 5, 6, 9, 10 and 11. The sub-task documents are `docs/modules/CUS/subtasks/EPIC-CUS-02/SUBTASKS-US-CUS02-005-v0.1.md`, `-006-`, `-009-`, `-010-` and `-011-`. Screens: `docs/HF-Mockups/HighFidelity/05-Customer/HF-CUS-22-session-ended.html` and `HF-CUS-23-error-offline-empty-and-slow-network-sta.html`.

Pseudo-code copied into the source folders by this `/prd` run (`copy_pseudo.py --target source-code --only backend/` for the two back-end stories and `--only frontend/ --layout nested` for the three front-end stories, once per story; copy log `source-code/docs/pseudo-copy-log.csv`; `check_pseudo.py` printed PASS for the 62 pseudo-code files of the LLD; `check_owasp.py --require` printed PASS):

| Story | Files copied by `copy_pseudo.py` | Copied by hand | Not overwritten |
|---|---|---|---|
| US-CUS02-005 | 7 | none | none |
| US-CUS02-006 | 3 | none | none |
| US-CUS02-009 | 5 (the `tests/ux` file included) | `index.ts` of the folder `SessionEndedPage` (the script does not make it; the structure check needs it) | none |
| US-CUS02-010 | 5 | `index.ts` of the folder `StateMessage` | none |
| US-CUS02-011 | 4 | none (the `.gitkeep` of `features/programme/services` was removed) | none |
| Total | 24 files for 24 cards | 2 index files | none |

Flow of the stories, in one line each: a signed-in call to save a step (API-PRG-04) passes RouteGuard, SessionGuard, the idle guard, rate limit, idempotency and strict validation; the save service looks the lesson up through a port, locks the progress row, lets the later save win (a done lesson never goes back), applies the tip rules, writes the step and refreshes the stage state in one transaction, and the answer is not cacheable; the retention job removes progress older than each tenant's retention period in batches, one transaction per batch, with an audit entry per tenant and run; the Session ended page clears every store, the query cache, browser storage and the cache, keeps only the encrypted offline queue, and on a kiosk returns to the welcome screen after the return wait; the state cards show one situation each from fixed texts in English and Hindi and never a server detail; the offline queue stores a step encrypted without name or number when the connection is down and sends the steps in order, each with its own key, when it returns.

Design of the code (as in S08): a screen is a thin view (presentational function component) plus a framework-free controller class that holds the state and the calls (ports: a fetch function, a clock, a storage object, a key value store, a connection source). The views are tested by rendering to markup (`renderToStaticMarkup`); the controllers and the journeys are tested directly with in-memory fakes. The front end has no DOM test package and none may be added.

## 4. Out of scope

- Every other story of the release plan, in particular the menu and idle-notice screens US-CUS02-007 and 008 (S12), the stage, lesson, result and certificate systems that the ports stand in for (EPIC-CUS-03, 06, 07), and the assistant epics.
- The chat: a separate code base.
- Wiring: the Nest module that binds the controllers, the real database repositories, the job schedule, the permission names that a customer session carries (the names used by the routes are suggestions, see the DECISIONS-LOG), the guard order, and the Next.js build with the customer layout around the Session ended route.
- Real outside systems: no real database (repositories are the in-memory fakes plus the SQL text tested against a recording runner, as in S03 to S09), no cache, no key service, no browser (no Playwright, no screenshots, no IndexedDB or Web Crypto of a real browser: the encrypted store is tested against an in-memory key value port and the Web Crypto of Node). Semgrep is not run (decision L-38); hand checks are noted in each gate note.

## 5. Dependencies

| Dependency | Status | Handling |
|---|---|---|
| Foundation sub-tasks of EPIC-CUS-02 (story number 000) | none exist | none needed |
| Platform classes: SessionGuard, RouteGuard, IdempotencyInterceptor, StrictValidationPipe, RateLimitGuard, NoStoreInterceptor, ResponseMapper, TransactionHelper, BaseModel, TenantContext, EncryptionBaseline, AuditWriter, LogMasker, StandardErrorFilter, NeutralAnswerPolicy, OutputEncoder | built (S01 to S05, S08) | reused as built |
| Customer classes of S09: ProgressRepository (listByCustomer, findForUpdate, upsertStep, deleteOlderThan), StageStatePort and its fake, SessionSettingsProvider, TenantSettingsPort, CustomerIdleGuard, the session end (API-AUTH-05) | built (S09) | reused |
| Front-end classes of S08: CustomerShell, AlertBanner, ActionBar, UseText, ApiClient, IdempotencyKey, SessionStore, RegistrationDraftStore, LanguageStore, AddressMap, the HF customer stylesheet | built (S08) | reused; an HF class that the S08 stylesheet lacks (for example `cb-err-grid`, `cb-ecard`, `cb-bar`) is added to it with a test, as the HF page defines it |
| Cards across the stories: ConnectionStatus (011-FE-03) for StateMessage (010-FE-02); DeviceDataCleaner (009-FE-03) and StateMessage for OfflineAnswerQueue (011-FE-01); ProgressApi (011-FE-04) and OfflineAnswerQueue call each other | same sprint | built first, see the order of TASKS.md; the cycle is cut with a small port (DECISIONS-LOG) |
| Lesson source (LessonReaderPort), lesson step rules (`LessonProgressService.applyStep`) and the tenant's retention days (`TenantSettingsPort.retentionDays`) | TBD-Future (EPIC-CUS-03 and tenant settings not built) | ports with in-memory fakes, as the cards say |
| Real database, cache, key service, browser, Semgrep | no servers here | ports with in-memory fakes; hand checks |
| No new npm package | rule | none needed |

## 6. Tests carried forward

All 2351 backend tests of S01 to S09 (308 files), the 1 e2e test and the 568 front-end tests (51 files) must stay green (baseline of S10, Task 0); 114 of them are `S` tests (108 back end, 6 front end). Sources: `docs/releases/R5/sprints/S09/test-results/summary.md` (closing run `regression/2026-12-27_closing/`, `test-names.txt` and `test-names-frontend.txt` for the by-name comparison).

| Earlier sprint | Stories | Test files | Tests | Where they run |
|---|---|---|---|---|
| S01 to S05 (R1 to R3) | the platform security classes and the staff and tenant stories | 191 | 1569 (63 `S`) | `source-code/backend`, `npm test` |
| S06, S07 (R3, R4) | US-CUS01-001 to 006 and 011 | 90 | 581 (31 `S`) | `source-code/backend`, `npm test` |
| S09 (R5) | US-CUS02-001 to 004 | 27 | 201 (14 `S`) | `source-code/backend`, `npm test` |
| S04 (R2) | US-PLT01-003 (front end part) | 7 | 72 (4 `S`, counted in the 63) | `source-code/frontend`, `npm run test:unit` |
| S08 (R4) | US-CUS01-007 to 010 | 44 | 496 (6 `S`) | `source-code/frontend`, `npm run test:unit` |
| All | **Total** plus the e2e test (`npm run test:e2e`, 1 test) | **308 + 51** | **2351 + 568** (+1 e2e) | |

The release plan's "303 test cases carried forward" counts story-level test case ids; the figure that must stay green is the real test count above, compared by name against the baseline run. After S10 the back end shows 2351 plus the new back-end tests and the front end 568 plus the new front-end tests. Note from S09: one full run once failed 28 tests in three specs that read `settings.example.env` ("APP_ENV invalid") and never repeated; if it shows again in S10 the cause is looked for (a spec that changes `process.env` or a shared file) and fixed.

## 7. Test results folders

`docs/releases/R5/sprints/S10/test-results/` with `jest/` (the Vitest results of the back end and the front end: a red and a green run for each task), `security/` (the gate note of every task and the run of the 11 `S` tests) and `regression/` (baseline and closing). Because the sprint has screens, the UX markup comparison is written in `summary.md` (no `e2e/` or `ux/` picture folder: no browser). S10 closes R5, so the release gate is saved to `docs/releases/R5/test-results/regression/<date>_release/` and its result is written into `docs/releases/R5/RELEASE.md` sections 4 and 5 (proposed: go, the owner decides).

## 8. Tasks

See `TASKS.md` in this folder: 26 tasks (Task 0 baseline, 24 card tasks, closing regression, release gate and close).
