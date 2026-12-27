# Test results, Sprint S10 (release R5), closed 28 Dec 2026

S10 builds the progress save and the progress removal (back end) and the three customer screen stories of EPIC-CUS-02: US-CUS02-005 (progress saved after every step), 006 (progress removed after the retention period), 009 (session ended), 010 (messages for error, offline, empty and slow states) and 011 (answers kept while offline and sent later). 24 cards in 26 tasks (Task 0 baseline, 24 card tasks, Task 25 closing). S10 closes release R5, so the release gate is written here and in `docs/releases/R5/test-results/regression/2026-12-28_release/`.

Closing regression: `regression/2026-12-28_closing/` (logs `npm-test.log`, `npm-test-e2e.log`, `lint-structure.log`, `lint-structure-frontend.log`, `npm-test-unit-frontend.log`, `npm-audit.log`, `tsc.log`, `tsc-frontend.log`; `test-names.txt`, `test-names-frontend.txt` and `compare-with-baseline.txt` for the by-name comparison). Baseline: `regression/2026-12-27_baseline/`. First closing run (one real failure, fixed, see below): `regression/2026-12-28_closing-first-run/`. Each task has its red run in `jest/task<N>-*-red.log`, its green run in `jest/task<N>-*.log` and a gate note in `security/task<N>-security-gate.md`. The `S` test run is `security/s-tests.log`.

## Closing figures

| Check | Baseline (before S10) | Closing | Result |
|---|---|---|---|
| `npm test` (vitest, whole back end) | 308 files, 2351 tests | 318 files, 2435 tests passed, 0 skipped, 0 failed (10 new spec files, 84 new tests) | pass |
| `npm run test:e2e` | 1 test | 1 test | pass |
| `npm run test:unit` (front end, vitest run from the back-end install) | 51 files, 568 tests | 66 files, 726 tests passed, 0 skipped, 0 failed (15 new spec files, 158 new tests) | pass |
| `npm run lint:structure` (back end) | pass | pass, 0 violations, allow-list empty | pass |
| `npm run lint:structure` (front end) | pass | pass, 0 violations, allow-list empty | pass |
| `npm audit --omit=dev` | 0 vulnerabilities | 0 vulnerabilities | pass |
| `npx tsc --noEmit` (back end) | 0 errors | 0 errors | pass |
| `tsc --noEmit` (front end) | 5 errors, all in the copied skeletons | 0 errors | pass |
| Semgrep, Docker, terraform, Jenkins, a real database, cache, key service, a browser, `next build` | not run | not run | see "Not done" |

Comparison with the baseline (by test name): all 2349 distinct back-end baseline names (2351 tests) are present and passed, missing 0, none skipped, 84 new back-end tests. All 566 distinct front-end baseline names (568 tests) are present and passed, missing 0, 158 new front-end tests (`compare-with-baseline.txt`). One earlier test file was edited: the door test of the auth feature lists one more export (`SessionEndedPage`); no test was removed or renamed.

The first closing run showed one failure, the S08 test `use-text` "shows the English text when the Hindi table lacks the key". It was a real fault of Task 13 (the new texts were merged into a copy of the auth table, so a change of the auth table was not seen); `use-text` now reads each table as it is. A later full run showed two failures in the two specs that start ESLint, which did not repeat in four further full runs (likely a timeout under load; the log was not kept). Both are in `DECISIONS-LOG.md` (Task 25).

## New tests (all green)

| Story | Cards | Tests | Cases (every id is in a test name) |
|---|---|---|---|
| US-CUS02-005 progress saved after every step | 7 back-end cards (lesson reader port and stand-in, later-wins rule, save service, DTO, transformer, controller), 7 specs | 63 | J01 to J04, P01 to P04, S01 to S05, C04 (14) |
| US-CUS02-006 progress removed after the retention period | 3 back-end cards (retention policy, exception, retention job), 3 specs | 21 | J01, J02, P01, P02, S01 (5) |
| US-CUS02-009 session ended | 5 front-end cards (cleaner, kiosk return hook, page, route, UX check), 5 specs | 50 | J01 to J06, E01 to E06, S01, S02, C05 (15) |
| US-CUS02-010 messages for every state | 5 front-end cards (review route, state card, error text, English text, Hindi text), 5 specs | 56 | J01 to J08, E01 to E08, S01, S02 (18) |
| US-CUS02-011 answers kept offline | 4 front-end cards (offline queue, encrypted store, connection status, progress client), 4 specs | 48 | J01 to J03, E01 to E03, S01, C04 (8) |
| UX fidelity of the state pages | one spec, no card | 4 | markup of the HF states |
| Total | 24 cards | 242 | 60 test cases: 23 J, 6 P, 17 E, 11 S, 3 C (all 60 ids found by name) |

The E cases are Playwright cases in the test pack. With no browser they are covered by a component test of the same behaviour whose name carries the E id (see `DECISIONS-LOG.md`, Task 25). The Playwright run is still to do.

## Security (`S`) tests

Eleven new `S` tests, all pass (`security/s-tests.log`: 59 tests matching the 11 ids, 0 failed): TC-CUS02-005-S01 to S05 (progress save: the customer id comes from the session, a repeat has no second effect, wrong values refused naming the field, the lesson and stage belong to the tenant, encryption at rest of the progress table), TC-CUS02-006-S01 (A09, the removal writes an audit entry with what, when and result), TC-CUS02-009-S01 (A02, AC-SEC-CUS-22-01, the device is cleaned), S02 (A09, AC-SEC-CUS-22-03, no number or name in the log, Back shows no earlier screen), TC-CUS02-010-S01 (A05, AC-SEC-CUS-23-01, a failure card holds no technical detail), S02 (A07, AC-SEC-CUS-23-02, the same wording for every number), TC-CUS02-011-S01 (A02, AC-SEC-CUS-23-03, after sign-out only encrypted steps stay). The project now shows 114 + 11 = 125 `S` tests. Each task has a hand check of its files for secrets, shell calls, string-built queries and raw markup in its gate note; the UX check fails when the Back guard or the masker is taken away (tested).

## UX fidelity (markup comparison, no browser)

`state-pages-fidelity.spec.tsx` compares, for every state of HF-CUS-22 (main, kiosk with automatic return, phone with a come-back line) and the card grid of HF-CUS-23 (main), the classes and the tags the screens draw with the HF markup (design notes `cx-note` and `cx-ref` left out) and the texts of the six cards. It found one difference (the icon class `ic`), fixed. The map view of HF-CUS-23 (`cb-map`, `cx-row`) is drawn with the same classes and checked in `state-review-route.spec.tsx`; the stylesheet has every `cb-*` and `cx-*` class of the two pages with no colour written into a rule. The pixel comparison at 390 px and 1440 px is not run (no browser). The Hindi wording is mine and needs a native check.

## Stand-ins and ports used (no real part)

- Lesson source: `LessonReaderPort` with `InMemoryLessonReader`; step rule: `LessonStepRules` (default: the tip is inside the lesson); stage state after a save: the existing `StageStatePort` stand-in (always open). Tenant retention days: `TenantSettingsPort` stand-in. Database, clock, audit and cache for the rate limit: in-memory.
- Front end: IndexedDB behind `RowStore` (in-memory stand-in in the tests; the browser form is written but not run), Web Crypto (real, from Node), the query cache and the history as small ports, `fetch` as a fake, the clock and timers as a fake scheduler.

## Not done

- Semgrep (decision L-38), a real database (the retention job and the save are tested in memory and as SQL text), a real cache and key service, a browser (Playwright E cases, pixel comparison, the real IndexedDB, the Back button), Docker, terraform, Jenkins, `next build`.
- The Nest module that wires the customer controllers, and the app wiring of one offline queue instance (the page takes it as a property) and of the customer id in the session, are not part of this sprint; the real pair (screen and server) is not run together.
- Open owner items are in `DECISIONS-LOG.md`: the reading of the scope (five stories), the lesson fields, the done rule, the permission name, the save rate and the answer shape, the exit rule of the offline queue (open point P-8; the key is held in memory, so steps do not survive a reload), the first name on the ended page, the Hindi wording, and whether `name` belongs in the sensitive field list of the platform masker.
