# Test results, Sprint S12 (release R6), closed 28 Dec 2026

S12 builds the programme definition and the later-phase switch (back end of EPIC-CUS-03), the menu screen CUS-20 and the "Are you still there?" notice CUS-21 (front end of EPIC-CUS-02). Four stories, 30 cards in 32 tasks (Task 0 baseline, 30 card tasks, Task 31 close): US-CUS03-001 the programme (API-PRG-01: stages, parts and order, the same for every customer; 15 cards), US-CUS03-007 later-phase modules switched off in the MVP (4 cards), US-CUS02-007 the menu (7 cards), US-CUS02-008 the idle notice (4 cards). S12 is the second and last sprint of release R6; it closes R6 with the release gate (`docs/releases/R6/test-results/regression/2026-12-28_release/`).

Closing regression: `regression/2026-12-28_closing/` (logs `npm-test.log`, `npm-test-run2.log` (the second full run), `npm-test-e2e.log`, `lint-structure.log`, `lint-structure-frontend.log`, `npm-test-unit-frontend.log`, `npm-audit.log`, `tsc.log`, `tsc-frontend.log`; `test-names.txt`, `test-names-frontend.txt` and `compare-with-baseline.txt` for the by-name comparison). Baseline: `regression/2026-12-28_baseline/`. The first two full back-end runs of the close each showed one failure of an older test (see "Failures seen"); their logs are kept as `npm-test-first-run-FAILED.log` and `npm-test-second-run-FAILED.log`. The next two full runs passed, 2814 of 2814 both times.

## Closing figures

| Check | Baseline (before S12) | Closing | Result |
|---|---|---|---|
| `npm test` (vitest, whole back end) | 359 files passed and 2 files without a test (the copied pseudo-code of two test cards), 2695 tests | 378 files, 2814 tests passed, 0 skipped, 0 failed (19 new files, 119 new tests; the 2 empty files now hold tests); run twice with the same result | pass |
| `npm run test:e2e` | 1 test | 1 test | pass |
| `npm run test:unit` (front end, vitest run from the back-end install) | 66 files, 726 tests | 77 files, 852 tests passed, 0 skipped, 0 failed (11 new files, 126 new tests) | pass |
| `npm run lint:structure` (back end) | pass | pass, 0 violations, allow-list empty | pass |
| `npm run lint:structure` (front end) | pass | pass, 0 violations, allow-list empty | pass |
| `npm audit --omit=dev` | 0 vulnerabilities | 0 vulnerabilities | pass |
| `npx tsc --noEmit` (back end) | 0 errors | 0 errors | pass |
| `tsc --noEmit` (front end) | 8 errors (all in the copied skeletons) | 0 errors | pass |
| Semgrep, Docker, terraform, Jenkins, a real database, cache, key service, a browser, `next build` | not run | not run | see "Not done" |

Comparison with the baseline (by test name): all 2693 distinct back-end baseline names (2695 tests) are present with their count, missing 0, none skipped, 119 new back-end tests. All 716 distinct front-end baseline names (726 tests) are present, missing 0, 126 new front-end tests (`compare-with-baseline.txt`). Earlier test files edited: `tests/tenancy/tenancy-probe.ts` (one list added), `tests/unit/cus01/address-map.spec.ts` (the exact address list gained `certificate`) and `tests/unit/cus01/auth-feature-door.spec.ts` (the door list gained `IdleGuard` and `MenuPage`); no test name changed.

## New tests (all green)

| Story | Cards | Tests | Cases (every id is in a test name) |
|---|---|---|---|
| US-CUS03-001 programme definition (API-PRG-01) | 15 cards: errors, definition, ports and stand-ins, ETag, content source, service, request and response DTOs, transformer, controller, tenancy cases, API spec | 90 | J01..J03, P01..P03, S01..S06, C01 |
| US-CUS03-007 later-phase modules off in the MVP | 4 cards: error, later-module kinds, switch policy, API spec | 29 | J01..J08, P01..P08, S01 |
| US-CUS02-007 menu | 7 cards: session client, expired handler, exit hook, confirm dialog, menu row, menu page, route | 70 | J01..J09, E01..E09, S01..S03, C02, C05 |
| US-CUS02-008 idle notice | 4 cards: session hook, idle timer, notice, layout | 56 | J01..J11, E01..E11, S01, C05, C06 |
| Total | 30 cards | 245 | 78 test cases: 31 J, 11 P, 20 E, 5 C, 11 S (all 78 ids found by name) |

The E cases are Playwright cases in the test pack. With no browser they are written as component tests (static markup and the real controllers over a fake clock and a fake server) whose names carry the same ids (see `DECISIONS-LOG.md`). The Playwright run is still to do.

## Security (`S`) tests

11 new `S` cases, all pass: 001 S01..S06, 007 S01, CUS02-007 S01..S03, CUS02-008 S01. In plain words: another tenant's programme or settings are never read, the answer is not stored by browsers and holds no personal field, a missing tenant fails closed, a made-up module id changes nothing (001); a module that is off is never offered even if the record says on (007); a stale screen or the Back button after exit shows Session ended and nothing earlier, a double tap on Exit sends one end call, and the menu shows the name as text and never the mobile number (CUS02-007); a session ended by the server leaves nothing personal on the screen and opens Session ended (CUS02-008). `security/s-tests.log`: 31 tests whose names carry an S id of the four stories, 0 failed. Project total of `S` tests: 151 + 11 = 162. Gate notes of the 30 cards are in `security/` (hand checks, Semgrep not run, decision L-38).

## Ports and stand-ins used (no real part)

- Back end ports with in-memory stand-ins: `ProgrammeSourcePort` (`InMemoryProgrammeSource`) and `ProgrammeSettingsPort` (`InMemoryProgrammeSettings`); `ContentProgrammeSource` reads the stage and lesson readers of the content epic through two small ports defined inside it. The platform classes are the real ones (session and route guards, rate limit, strict validation, response mapper, fail-closed runner, tenant context, masked logger); the library holds them by what they do (rule B3) and the app binds them.
- Front end: the shared client, session store, language store, device cleaner and offline queue of S08 and S10 are real; the tests use a fake fetch, a fake clock and a fake connection. No new npm package.

## Failures seen

- Closing runs 1 and 2 of the whole back end: one failure each, `libs/common/src/services/secure-random.service.spec.ts` "spreads over all ten digits" (an S01-era test). It draws 48 random digits and expects all ten digits to appear, which fails by chance about one run in sixteen; it passes alone and in the next two full runs. It is not touched by S12. OWNER: make it deterministic or give it more digits. Logs: `regression/2026-12-28_closing/npm-test-first-run-FAILED.log` and `npm-test-second-run-FAILED.log`.
- The front-end `tsc` of the first closing run found a wrong import in `api-client.ts` (committed in Task 21). It was fixed in the commit "S12 Task 21 fix" and `getApiClient` now has a test. The front-end gate notes of Tasks 20 to 30 say 0 errors for `tsc`, but the helper call behind that line did not run `tsc`; the real run is the closing one (0 errors); each note has a correction line.
- Task 23 added colours as hex to `customer.css`, which two older style tests refuse; the full front-end run found it and the Task 25 commit fixed it. From Task 25 the helper runs the whole front-end suite before a task is ticked.
- Some case ids were first written in short form in test titles (for example "J02 and J03"); the by-name check at the close found 10 ids not whole and the titles were made whole.

## UX fidelity

The markup of the menu (HF-CUS-20: main, hindi-labels, certificate-earned) and of the notice (HF-CUS-21: main, counter in the last 5 seconds red, hindi-text) is compared with the HF page: every class and every text of the HF state is in the markup, in English, and every Hindi text of the HF page (the data-hi texts) is in the Hindi markup. Differences kept on purpose: the prototype note of the HF page and the Ask button (left for EPIC-CUS-04) are not drawn, the dimmed copy behind the notice is the neutral shape set, not a copy of the screen. The pixel comparison at 390 px and 1440 px was not run (no browser). The Hindi wording needs a native check.

## Not done

- Semgrep (decision L-38), a real database (the programme source and settings are in-memory), a browser (Playwright E cases, the pixel comparison, Back button on a real device), Docker, terraform, Jenkins, `next build`, the Nest module that wires the controllers into a running server (the screens and the real server were not run together).
- Later: the home screen, stages, tips, lessons and completion (S13 and S14), the screens of the certificate (CUS-16 to CUS-19), the Ask button of the menu (EPIC-CUS-04), the lesson and quiz screens that must call `use()` of the idle timer for a playing video and an open question (open point P-10).
- Open owner items are in `DECISIONS-LOG.md`: the permission name and rate of the programme route, the Hindi wording, the Playwright and pixel runs, the flaky older test, and the LLD line about the layout (updated: the layout holds `IdleGuard`, the pages keep their own shell).
