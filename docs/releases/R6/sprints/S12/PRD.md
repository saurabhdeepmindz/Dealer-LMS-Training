# PRD · Sprint S12 · Release R6

**Version 0.1** · 28 Dec 2026 · Draft for sprint planning · Dates: to be set at sprint planning  
Made by `/prd` (prd-from-lld) from the stories, the LLDs and the sub-task documents. Colours: {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Overview

Sprint S12 is the second and last sprint of release R6 (release plan `docs/releases/RELEASE-PLAN-v0.2.md`, phase 1, customer epics); it closes R6. It builds two things. On the back end, the programme (EPIC-CUS-03): the platform serves the programme, the stages, their parts and their order, the same for every customer of a tenant, cached by version and ETag (API-PRG-01, US-CUS03-001), and keeps the later-phase modules (hazard scenarios, the reaction-time test) switched off in the MVP and ready for later (US-CUS03-007). On the front end, the two customer screens of EPIC-CUS-02 that sit around every signed-in page: the menu (CUS-20, US-CUS02-007: Language, My progress, My certificate, Exit session with a confirmation) and the "Are you still there?" notice (CUS-21, US-CUS02-008, driven by the idle times the server gives). The four stories call each other's cards (the plan marks 001 and 007 as built together and 007 and 008 as a pair), so they stay in one sprint; it has 30 cards, under the 32 of a normal sprint. Nineteen cards are back end and eleven are front end. The home screen (US-CUS03-008), the stage state, tips, lesson and completion (US-CUS03-002 to 006, S13 to S16), the certificate screens (S28, S29) and the chat are not built here. Because S12 closes R6, the last task runs the release gate and writes sections 4 and 5 of `docs/releases/R6/RELEASE.md` (result proposed: go, the owner decides).

| Item | Value |
|---|---|
| Release | R6 (S11 and S12), closed by this sprint |
| Epics | EPIC-CUS-02 Session, menu and states (menu and idle notice); EPIC-CUS-03 Learning: home, stages and lesson tips (programme and module switch) |
| Stories | US-CUS03-001, US-CUS03-007 (back end), US-CUS02-007, US-CUS02-008 (front end) |
| Cards | 30: back end 19 (001: 15, 007: 4), front end 11 (CUS02-007: 7, CUS02-008: 4) |
| Contracts | API-PRG-01 (built), API-AUTH-05 and API-AUTH-06 (called by the screens), API-PRG-02 and API-CRT-01 (called by the menu) |
| Screens | CUS-20 Menu, CUS-21 Are you still there? (HF-CUS-20-menu.html, HF-CUS-21-are-you-still-there.html) |
| Dates | to be set at sprint planning |

## 2. Goals (acceptance criteria)

The cards named in the last column are the cards of the sub-task documents (`docs/modules/CUS/subtasks/EPIC-CUS-03/SUBTASKS-US-CUS03-001` and `007`, `docs/modules/CUS/subtasks/EPIC-CUS-02/SUBTASKS-US-CUS02-007` and `008`), shortened to their number (BE-01 is the card ST-CUS03-001-BE-01 of the story's own table). {blue}Which card makes a plain criterion pass is a suggestion of those documents; the test pack that a document gives to one card is written here inside the task of the card that owns each behaviour (see the DECISIONS-LOG).{/blue} The E cases of the two screen stories are end-to-end cases of Playwright; no browser is available, so they are covered here by component tests that carry the same case ids; the Playwright run is not made.

### US-CUS03-001 - Platform serves the programme: stages, parts and order, the same for every customer

| Criterion | Epic criterion | Given / When / Then | Unit or security test | API test | Cards |
|---|---|---|---|---|---|
| AC-US-CUS03-001-02 | AC-CUS-05-10 | Given a tenant that renamed, added or reordered stages, when CUS-05 opens, then the cards follow the tenant's names and order without a change to the platform, and no stage name is fixed in the screen's code. | TC-CUS03-001-J02 | TC-CUS03-001-P02 | BE-01, BE-05 |
| AC-US-CUS03-001-03 | AC-CUS-03-X-22 | Given the tenant adds a stage, renames one or changes the order, when the customer next opens the home screen, then the new stage list shows without a platform change; a stage with lessons can be hidden but not deleted. | TC-CUS03-001-J03 | TC-CUS03-001-P03 | BE-01, BE-05 |
| AC-US-CUS03-001-04 | AC-SEC-CUS-05-01 | Given a request for the programme or the progress without a valid session, when it reaches the server, then it is refused with the standard error and a security-log entry is written; no stage or progress is returned. | TC-CUS03-001-S01 (security) | - | BE-01 |
| AC-US-CUS03-001-05 | AC-SEC-CUS-05-02 | Given a signed-in customer, when they change an identifier in a request to read another customer's progress or another tenant's programme, then nothing of the other record is returned. | TC-CUS03-001-S02 (security) | - | BE-05 |
| AC-US-CUS03-001-06 | AC-SEC-CUS-05-06 | Given the permission or tenant-setting lookup fails inside the server, when the home screen data is requested, then the request is refused and no stage is shown as open by default. | TC-CUS03-001-S03 (security) | - | BE-05 |
| AC-US-CUS03-001-07 | AC-SEC-CUS-03-X-01 | Given a stage or lesson list that grows, when the list is requested, then page size and sort are limited to the contract's allowed values. | TC-CUS03-001-S04 (security) | - | BE-01 |
| AC-US-CUS03-001-08 | AC-SEC-CUS-03-X-02 | Given a failure on any programme call, when the server answers, then the body is the standard failure body without stack, query or library names. | TC-CUS03-001-S05 (security) | - | BE-01 |
| AC-US-CUS03-001-09 | AC-SEC-CUS-03-X-03 | Given the programme definition is the same for every customer of a tenant, when it is cached by version and ETag, then no customer state is inside it. | TC-CUS03-001-S06 (security) | - | BE-04 |

Contract check: API-PRG-01 by TC-CUS03-001-C01 on card ST-CUS03-001-BE-01.

### US-CUS03-007 - Platform keeps later-phase modules switched off in the MVP and ready for later

| Criterion | Epic criterion | Given / When / Then | Unit or security test | API test | Cards |
|---|---|---|---|---|---|
| AC-US-CUS03-007-02 | AC-CUS-03-X-12 | Later phase (hazard scenarios): Given scenario clips and answers, when they are loaded, then they are supplied or approved by the tenant (FR-045). | TC-CUS03-007-J02 | TC-CUS03-007-P02 | BE-01 |
| AC-US-CUS03-007-03 | AC-CUS-03-X-13 | Later phase (hazard scenarios): Given a customer completes the scenarios, when completion is recorded, then it counts towards the second reward (reward tiers later, FR-033). | TC-CUS03-007-J03 | TC-CUS03-007-P03 | BE-01 |
| AC-US-CUS03-007-04 | AC-CUS-03-X-14 | Given the MVP, when the stage list is shown, then hazard scenarios are not offered; they are a later feature. | TC-CUS03-007-J04 | TC-CUS03-007-P04 | BE-01 |
| AC-US-CUS03-007-05 | AC-CUS-03-X-15 | Later phase (reaction time): Given the customer opens the tap test, when a signal appears at a random moment and the customer taps, then the reaction time is measured and the reaction distance and stopping distance are shown at the speed chosen on the slider. | TC-CUS03-007-J05 | TC-CUS03-007-P05 | BE-01 |
| AC-US-CUS03-007-06 | AC-CUS-03-X-16 | Later phase (reaction time): Given the result is shown, when it is explained, then the words are plain and the result is never used to pass or fail the customer. | TC-CUS03-007-J06 | TC-CUS03-007-P06 | BE-01 |
| {blue}AC-US-CUS03-007-07{/blue} | AC-CUS-03-X-17 | {blue}Later phase (reaction time): Given the session ends, when the reaction time is not asked to be kept by the tenant, then it is not stored after the session. {blue}{/blue} | TC-CUS03-007-J07 | TC-CUS03-007-P07 | BE-01 |
| AC-US-CUS03-007-08 | AC-CUS-03-X-18 | Given the MVP, when the stage list is shown, then the reaction-time module is not offered; it is a later feature. | TC-CUS03-007-J08 | TC-CUS03-007-P08 | BE-01 |
| AC-US-CUS03-007-09 | AC-SEC-CUS-03-X-05 | Given the family story and the reaction-time test, when they run, then no child data and no reaction time is written to any log. | TC-CUS03-007-S01 (security) | - | BE-01 |

Contract check: none (internal story).

### US-CUS02-007 - Customer opens the menu and chooses language, progress, certificate or exit

| Criterion | Epic criterion | Given / When / Then | Unit or security test | End-to-end test | Cards |
|---|---|---|---|---|---|
| AC-US-CUS02-007-02 | AC-CUS-20-02 | Given the menu is open, when the customer switches Language between English and Hindi, then the whole app changes language at once and the choice is saved to the profile (API-AUTH-10 (US-CUS01-006)). | TC-CUS02-007-J02 | TC-CUS02-007-E02 | FE-02 |
| AC-US-CUS02-007-03 | AC-CUS-20-03 | Given the menu is open, when the customer taps My progress, then the home screen with the three stages Awareness, Education and Assessment opens showing how far the customer is (API-PRG-02). | TC-CUS02-007-J03 | TC-CUS02-007-E03 | FE-02 |
| AC-US-CUS02-007-04 | AC-CUS-20-04 | Given the customer has not yet earned a certificate, when they tap My certificate, then the screen that says what is left to do opens. | TC-CUS02-007-J04 | TC-CUS02-007-E04 | FE-02 |
| AC-US-CUS02-007-05 | AC-CUS-20-05 | Given the customer taps Exit session, when the screen asks "Exit session?" with Stay here and Exit session, then nothing ends until the customer confirms; Stay here returns to the menu with the session unchanged. | TC-CUS02-007-J05 | TC-CUS02-007-E05 | FE-02 |
| AC-US-CUS02-007-06 | AC-CUS-20-06 | Given the customer confirms Exit session, when the confirmation is accepted, then progress is saved, the session ends on the server in the same way as the idle timeout (API-AUTH-05) and the Session ended screen opens. | TC-CUS02-007-J06 | TC-CUS02-007-E06 | FE-02 |
| AC-US-CUS02-007-07 | AC-CUS-20-07 | Given the customer's language is Hindi, when the menu opens, then every label, the confirmation text and the Language switch show in Hindi. | TC-CUS02-007-J07 | TC-CUS02-007-E07 | FE-02 |
| AC-US-CUS02-007-08 | AC-CUS-20-08 | Given the customer has earned the certificate, when they tap My certificate, then the certificate screen opens (API-CRT-01 (US-CUS07-002)). | TC-CUS02-007-J08 | TC-CUS02-007-E08 | FE-02 |
| AC-US-CUS02-007-09 | AC-CUS-20-09 | Given the customer signs in on a second device, when they open the menu and My progress, then they see the same progress, scores and rewards as on the first device. | TC-CUS02-007-J09 | TC-CUS02-007-E09 | FE-02 |
| AC-US-CUS02-007-10 | AC-SEC-CUS-20-01 | Given the customer ended the session from the menu, when the browser Back button or a stale screen asks for data, then the server's refusal is handled by showing the session-ended screen and no earlier detail. | TC-CUS02-007-S01 (security) | - | FE-07 |
| AC-US-CUS02-007-11 | AC-SEC-CUS-20-03 | Given the customer double taps Exit session, when the second tap arrives, then only one end call is sent and the customer sees the session-ended result. | TC-CUS02-007-S02 (security) | - | FE-05 |
| AC-US-CUS02-007-12 | AC-SEC-CUS-20-04 | Given the menu shows the customer's name, when it is displayed, then the mobile number is not shown at all and the name is shown as text. | TC-CUS02-007-S03 (security) | - | FE-02 |

Contract check: API-AUTH-05 by TC-CUS02-007-C05 on card ST-CUS02-007-FE-02; API-PRG-02 by TC-CUS02-007-C02 on card ST-CUS02-007-FE-02.

UX cases (one per state, at 390 px and 1440 px, English and Hindi): UX-CUS-20-main (HF-CUS-20-menu.html); UX-CUS-20-hindi-labels (HF-CUS-20-menu.html#hindi-labels); UX-CUS-20-certificate-earned (HF-CUS-20-menu.html#certificate-earned).

### US-CUS02-008 - Customer is asked "Are you still there?" before the session ends

| Criterion | Epic criterion | Given / When / Then | Unit or security test | End-to-end test | Cards |
|---|---|---|---|---|---|
| AC-US-CUS02-008-02 | AC-CUS-21-02 | Given the notice is showing, when it appears, then it offers the choices I'm still here and Exit session and a counter that counts down from 20 seconds. | TC-CUS02-008-J02 | TC-CUS02-008-E02 | FE-01 |
| AC-US-CUS02-008-03 | AC-CUS-21-03 | Given the notice is showing, when the customer taps I'm still here, then the notice closes, the quiet-time count restarts and the customer is on the same screen they were on. | TC-CUS02-008-J03 | TC-CUS02-008-E03 | FE-01 |
| AC-US-CUS02-008-04 | AC-CUS-21-04 | Given the notice is showing, when the customer taps Exit session, then the session ends at once, progress is saved first and the Session ended screen opens. | TC-CUS02-008-J04 | TC-CUS02-008-E04 | FE-01 |
| AC-US-CUS02-008-05 | AC-CUS-21-05 | Given the notice is showing, when the counter reaches zero with no answer, then the customer is signed out, progress is saved first, personal details are cleared from the screen and from the device and the Session ended screen opens. | TC-CUS02-008-J05 | TC-CUS02-008-E05 | FE-01 |
| AC-US-CUS02-008-06 | AC-CUS-21-06 | Given the notice is showing, when 5 seconds or fewer remain, then the counter is shown in red. | TC-CUS02-008-J06 | TC-CUS02-008-E06 | FE-01 |
| AC-US-CUS02-008-07 | AC-CUS-21-07 | Given the tenant has set an idle time and a notice time, when the session is read (API-AUTH-06), then the kiosk uses those values; given the tenant has set none, then it uses 90 seconds and 20 seconds. | TC-CUS02-008-J07 | TC-CUS02-008-E07 | FE-01 |
| AC-US-CUS02-008-08 | AC-CUS-21-08 | Given a customer on a phone, when the tenant has set no different time, then the same idle time and notice time as on the kiosk apply; given the tenant has set a different time for phones, then that time applies on phones only. | TC-CUS02-008-J08 | TC-CUS02-008-E08 | FE-01 |
| AC-US-CUS02-008-09 | AC-CUS-21-09 | Given the customer's language is Hindi, when the notice appears, then the heading, the choices and the counter text show in Hindi. | TC-CUS02-008-J09 | TC-CUS02-008-E09 | FE-01 |
| AC-US-CUS02-008-10 | AC-CUS-21-10 | Given the connection is lost while the notice is showing, when the counter reaches zero, then personal details are cleared from the screen and the Session ended screen opens, and the server ending of the session is retried until it succeeds. | TC-CUS02-008-J10 | TC-CUS02-008-E10 | FE-01 |
| AC-US-CUS02-008-11 | AC-CUS-02-X-06 | Given a customer exits from the menu, from the notice or by the counter, when the session closes, then progress is saved before the session ends. | TC-CUS02-008-J11 | TC-CUS02-008-E11 | FE-01 |
| AC-US-CUS02-008-12 | AC-SEC-CUS-21-01 | Given the server has ended the session although the timer did not run, when the kiosk's next call is refused, then the screen shows no personal details and opens Session ended. | TC-CUS02-008-S01 (security) | - | FE-03 |

Contract check: API-AUTH-05 by TC-CUS02-008-C05 on card ST-CUS02-008-FE-01; API-AUTH-06 by TC-CUS02-008-C06 on card ST-CUS02-008-FE-01.

UX cases (one per state, at 390 px and 1440 px, English and Hindi): UX-CUS-21-main (HF-CUS-21-are-you-still-there.html); UX-CUS-21-counter-in-the-last-5-seconds-red (HF-CUS-21-are-you-still-there.html#counter-in-the-last-5-seconds-red); UX-CUS-21-hindi-text (HF-CUS-21-are-you-still-there.html#hindi-text).

The UX cases of the screens are compared with the HF pages by markup (classes, tags and texts, English and Hindi); the pixel comparison at 390 px and 1440 px needs a browser and is not run (as in S08 and S10).

## 3. Architecture

The designs are in the LLDs, not redrawn here: `docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md` (slices 1 and 7) and `docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md` (slices 7 and 8). The sub-task documents are `SUBTASKS-US-CUS03-001-v0.1.md`, `-007-`, and `SUBTASKS-US-CUS02-007-v0.1.md`, `-008-`. Screens: `docs/HF-Mockups/HighFidelity/05-Customer/HF-CUS-20-menu.html` and `HF-CUS-21-are-you-still-there.html`. Contract: API-PRG-01 of `docs/openapi`.

Pseudo-code copied into the source folders by this `/prd` run (`copy_pseudo.py --target source-code`, once per story: `--only backend/` for the two back-end stories and `--only frontend/ --layout nested` for the two front-end stories; copy log `source-code/docs/pseudo-copy-log.csv`; `check_pseudo.py` printed PASS for the 62 pseudo-code files of EPIC-CUS-02 and the 119 of EPIC-CUS-03; `check_owasp.py --require` printed PASS for both LLDs):

| Story | Files copied by `copy_pseudo.py` | Copied by hand | Not overwritten |
|---|---|---|---|
| US-CUS03-001 | 15 | none | none |
| US-CUS03-007 | 4 | none | none |
| US-CUS02-007 | 7 | `index.ts` of the folders `MenuPage`, `MenuRow` and `ConfirmDialog` (skeleton; the script does not make it and the structure check needs it) | none |
| US-CUS02-008 | 4 | `index.ts` of the folder `IdleNotice` (skeleton) | none |
| Total | 30 files for 30 cards | 4 skeleton index files | none |

Flow of the stories, in one line each: the programme call passes the route and session guards, takes the tenant from the session, reads the published stages and the tenant's switches through two ports inside the fail-closed runner, removes the modules that are switched off and the hidden stages, builds the ETag from the tenant, the published version and the switches, and answers 304 when the tag matches or 200 with only the contract fields and cache headers; a later-phase module that is off answers as if it did not exist (404) and only counts are logged; the menu lists Language, My progress, My certificate and Exit session, shows the name as text and never the mobile number, and asks before the exit, which flushes the offline queue, ends the session once with one key, clears the device and opens Session ended; the idle notice appears after the idle seconds the server gives, counts down the notice seconds (red in the last five), keeps the session on "I'm still here" and exits like the menu at zero; a refusal of the server at any time clears the screen and opens Session ended.

Design of the code (as in S08 and S10): a screen is a thin view (a presentational function component) plus a framework-free controller class that holds the state and the calls (ports: a fetch function, a clock, a storage object, a scheduler, a connection source); the views are tested by rendering to markup (`renderToStaticMarkup`) and the controllers directly with in-memory fakes; the front end has no DOM test package and none may be added. The back end follows S09 to S11: thin controllers, services, policies and ports in `libs/learning`, with in-memory stand-ins for every system that belongs to another epic (the published programme of the content epic, the tenant settings of the tenant epic).

## 4. Out of scope

- Every other story of the release plan, in particular the stage state, unlock, tips, lesson and completion stories (US-CUS03-002 to 006, S13 and S14), the home screen (US-CUS03-008, S15), the certificate screens (S28, S29), and the epics whose classes the ports stand in for (EPIC-CNT-01 published content, EPIC-TEN-01 tenant settings).
- The chat: a separate code base.
- Wiring: the Nest module that binds the programme controller, the real database, and the Next.js build with the new `(customer)` layout around every signed-in route (the layout is built and tested as a component; the permission name a customer session carries for the programme read is a suggestion, see the DECISIONS-LOG).
- Real outside systems: no real database, cache, key service or browser (no Playwright, no screenshots). Semgrep is not run (decision L-38); hand checks are noted in each gate note.

## 5. Dependencies

| Dependency | Status | Handling |
|---|---|---|
| Foundation sub-tasks of EPIC-CUS-02 and EPIC-CUS-03 (story number 000) | none exist | none needed |
| Platform back-end classes: SessionGuard, RouteGuard, RateLimitGuard, StrictValidationPipe, RequestLimitsPolicy, FailClosedRunner, TenantContext, ResponseMapper, NoStoreInterceptor, StandardErrorFilter, MaskedLogger, SensitiveFieldList, BaseException | built (S01 to S05) | reused as built |
| Customer back end of earlier sprints: the progress read (API-PRG-02), the session read and end (API-AUTH-06, API-AUTH-05), the certificate read (API-CRT-01) | built (S06, S07, S09, S11) | called by the screens through the contract; the screens use ports in tests |
| Customer front end of earlier sprints: `ApiClient`, `SessionStore`, `UseText`, `LanguageStore`, `LanguageSwitch`, `ProfileApi`, `CustomerShell`, `OutputEncoder`, `useCountdown`, `DeviceDataCleaner`, `OfflineAnswerQueue`, `ConnectionStatus`, `SessionEndedPage`, `ErrorText` | built (S08, S10) | reused as built |
| Cards across the stories: ModuleSwitchPolicy (007-BE-01) for ProgrammeDefinitionService (001-BE-05); ProgrammeSettingsPort (001-BE-11) for the switch policy; SessionApi, SessionExpiredHandler and useExitSession (CUS02-007) for useIdleTimer (CUS02-008) | same sprint | built first, see the order of TASKS.md |
| Published programme (EPIC-CNT-01), tenant settings (EPIC-TEN-01), vehicle models (EPIC-CNT-03) | TBD-Future (not built) | ports `ProgrammeSourcePort`, `ProgrammeSettingsPort` with in-memory stand-ins |
| Real database, cache, key service, browser, Semgrep | no servers here | ports with in-memory fakes; hand checks |
| No new npm package | rule | none needed |

## 6. Tests carried forward

All 2695 backend tests of S01 to S11 (359 files), the 1 e2e test and the 726 front-end tests (66 files) must stay green (baseline of S12, Task 0); 151 of them are `S` tests (140 back end, 11 front end). Sources: `docs/releases/R6/sprints/S11/test-results/summary.md` (closing run `regression/2026-12-28_closing/`, `test-names.txt` and `test-names-frontend.txt` for the by-name comparison).

| Earlier sprint | Stories | Test files | Tests | Where they run |
|---|---|---|---|---|
| S01 to S10 (R1 to R5), back end | the platform security classes, the staff and tenant stories, US-CUS01-001 to 006 and 011, US-CUS02-001 to 006 | 318 | 2435 (114 `S`) | `source-code/backend`, `npm test` |
| S11 (R6), back end | US-CUS07-001 to 004 and 011 | 41 | 260 (26 `S`) | `source-code/backend`, `npm test` |
| S04, S08, S10, front end | US-PLT01-003 (front end part), US-CUS01-007 to 010, US-CUS02-009 to 011 | 66 | 726 (11 `S`) | `source-code/frontend`, `npm run test:unit` |
| All | **Total** plus the e2e test (`npm run test:e2e`, 1 test) | **359 + 66** | **2695 + 726** (+1 e2e) | |

The release plan's "436 test cases carried forward" counts story-level test case ids; the figure that must stay green is the real test count above, compared by name against the baseline run. Two files copied by `/prd` (`tests/api/module-switch.api.spec.ts` and `tests/api/programme-definition.api.spec.ts`) are the pseudo-code of two test cards and hold no test yet, so the runner reports "No test suite found" for them at the baseline; Tasks 18 and 19 fill them (decision in the DECISIONS-LOG). The front-end `tsc` shows 8 errors, all in copied skeletons (as in S10). Note from S09 to S11: a whole-tree scan spec failed once at close because of a test string that looked like an address with a password; every test string of S12 is written so that it does not, and the full back-end suite is run twice at the close with the log of any failure kept.

## 7. Test results folders

`docs/releases/R6/sprints/S12/test-results/` with `jest/` (the Vitest results, back end and front end: a red and a green run for each task), `security/` (the gate note of every task and the run of the 11 `S` tests) and `regression/` (baseline and closing). The release gate of R6 is saved to `docs/releases/R6/test-results/regression/<date>_release/` and written into sections 4 and 5 of `docs/releases/R6/RELEASE.md`. There is no `e2e/` folder (no browser); the UX proof is the markup comparison written in `summary.md`.

## 8. Tasks

See `TASKS.md` in this folder: 32 tasks (Task 0 baseline, 30 card tasks, closing regression, release gate and close).
