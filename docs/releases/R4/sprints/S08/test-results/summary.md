# Test results, Sprint S08 (release R4), closed 27 Dec 2026

S08 builds the four customer screens of EPIC-CUS-01 (welcome, registration, consent text, code sign-in) with the 47 cards of stories US-CUS01-007 to 010. It is front-end work only; the back end is unchanged. It closes release R4, so this folder also holds the release gate.

Closing regression: `regression/2026-12-27_closing/` (logs `npm-test.log`, `npm-test-e2e.log`, `lint-structure.log`, `lint-structure-frontend.log`, `npm-test-unit-frontend.log`, `npm-audit.log`, `tsc.log`, `tsc-frontend.log`; `test-names.txt`, `test-names-frontend.txt` and `compare-with-baseline.txt` for the by-name comparison). Baseline: `regression/2026-12-27_baseline/`. Release gate: `docs/releases/R4/test-results/regression/2026-12-27_release/`. Each task has its red run in `jest/task<N>-*-red.log`, its green run in `jest/task<N>-*.log` and a gate note in `security/task<N>-security-gate.md`.

## Closing figures

| Check | Baseline (before S08) | Closing | Result |
|---|---|---|---|
| `npm test` (vitest, whole back end) | 281 files, 2150 tests | 281 files, 2150 tests passed, 0 skipped, 0 failed | pass |
| `npm run test:e2e` | 1 test | 1 test | pass |
| `npm run test:unit` (front end, vitest run from the back-end install) | 7 files, 72 tests | 51 files, 568 tests passed, 0 skipped, 0 failed | pass |
| `npm run lint:structure` (back end) | pass, allow-list empty | pass, 0 violations, allow-list empty | pass |
| `npm run lint:structure` (front end) | pass | pass, 0 violations | pass |
| `npm audit --omit=dev` | 0 vulnerabilities | 0 vulnerabilities | pass |
| `npx tsc --noEmit` (back end) | 0 errors | 0 errors | pass |
| `tsc --noEmit` (front end) | 27 errors, all in copied skeletons | 0 errors | pass |
| Semgrep, Docker, terraform, Jenkins, a real database, cache, key service, mail or text message provider, a browser, `next build` | not run | not run | see "Not done" |

Comparison with the baseline (by test name): all 2148 distinct back-end baseline names (2150 tests; two names are used twice) are present and passed, missing 0, none skipped; no back-end test was added. All 72 front-end baseline names are present and passed, missing 0. 496 new front-end tests in 44 new spec files (`compare-with-baseline.txt`).

## New tests (all green)

| Story | Cards | Tests | Cases (every id is in a test name) |
|---|---|---|---|
| US-CUS01-007 welcome | 22 cards, 21 specs | 160 | J01 to J06, E01 to E06, S01, C09, C10 (15) |
| US-CUS01-008 registration | 10 cards, 9 specs | 119 | J01 to J12, E01 to E12, S01, S02, C01, C02 (28) |
| US-CUS01-009 consent | 6 cards, 5 specs | 67 | J01 to J08, E01 to E08, S01, C08 (18) |
| US-CUS01-010 code sign-in | 9 cards, 8 specs | 128 | J01 to J09, E01 to E09, S01, S02, C02, C03 (22) |
| Routes of the four stories | 4 cards, 1 spec (`routes.spec.tsx`) | 22 | supporting |
| Total | 47 cards (the 4 route cards share one spec) | 496 | 83 test cases |

The specs are in `source-code/frontend/tests/unit/cus01/` (shared helpers: `support/fake-server.ts`, `support/contract.ts`, `support/hf.ts`). The four page specs also hold the UX markup comparison against the HF page of each state (see below).

## Security (`S`) tests

Six new `S` tests, all pass (`security/s-tests.log`): TC-CUS01-007-S01 (A03, AC-SEC-CUS-01-03), TC-CUS01-008-S01 (A03, AC-SEC-CUS-02-01), TC-CUS01-008-S02 (A04, AC-SEC-CUS-02-04, double tap sends one registration and one text message), TC-CUS01-009-S01 (A03, AC-SEC-CUS-03-06), TC-CUS01-010-S01 (A07, AC-SEC-CUS-04-03, fixed text for each code state), TC-CUS01-010-S02 (A03, AC-SEC-CUS-04-08, only six digits are sent; built in Task 30). The project now shows 100 `S` tests (94 before), counted by name in the two logs, all passing. Hand check for secrets, eval, raw markup properties, shell calls and token storage over all front-end source: nothing found; the language is the only value kept on the device.

## UX fidelity (markup level)

One test for each state of each HF page, in English and in Hindi where the page has a Hindi state: HF-CUS-01 (main, Hindi, kiosk with a dealer name), HF-CUS-02 (main, already registered, text message failed), HF-CUS-03 (main, Hindi, full text failed), HF-CUS-04 (main, code expired, too many wrong codes). Each test checks that every class and every text of the HF state is in the markup. Known differences are listed in the DECISIONS-LOG (company line, tenant name in the agreement text, reference tags, untranslated programme name). The pixel comparison at 390 px and 1440 px needs a browser and was not run.

## Ports and stand-ins used (no real part)

- HTTP: a fake fetch function behind the real `ApiClient`; the in-memory server (`FakeServer`) answers the six customer endpoints with the standard envelope and error body and keeps a log of calls. The real hooks, services, flows, stores and views run unchanged.
- Clock and timers: a fake scheduler for the countdowns; storage: in-memory key-value objects for the tab and the device.
- No real back end, text message gateway, browser or router.

## Not done

- Semgrep (decision L-38), a real database, cache, key service, text message provider, a browser (Playwright, screenshots, pixel comparison at 390 px and 1440 px), Docker, terraform, Jenkins, `next build`.
- The Nest module that wires the customer controllers is not part of this sprint (see S07); the real pair (screen and server) is not run together.
- Open owner items are in `DECISIONS-LOG.md`: Messages ticked by default, the returning customer without a registration, the resend limit text (3 a day or 5 an hour), the four refusals missing from the contract file, the Hindi texts that need review.
