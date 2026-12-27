# Test results, Sprint S09 (release R5), closed 27 Dec 2026

S09 builds the back end of EPIC-CUS-02 stories US-CUS02-001 (session read with the idle times), 002 (session end), 003 (idle time-out and token renewal) and 004 (progress read), 27 cards in 28 tasks after the baseline. It is back-end work only (no screen). It is the first sprint of release R5; S10 closes R5, so no release gate is run here.

Closing regression: `regression/2026-12-27_closing/` (logs `npm-test.log`, `npm-test-e2e.log`, `lint-structure.log`, `lint-structure-frontend.log`, `npm-test-unit-frontend.log`, `npm-audit.log`, `tsc.log`, `tsc-frontend.log`; `test-names.txt`, `test-names-frontend.txt` and `compare-with-baseline.txt` for the by-name comparison). Baseline: `regression/2026-12-27_baseline/`. First closing run (28 failures that did not repeat, see below): `regression/2026-12-27_closing-first-run/npm-test-first-run.txt`. Each task has its red run in `jest/task<N>-*-red.log`, its green run in `jest/task<N>-*.log` and a gate note in `security/task<N>-security-gate.md`. The `S` test run is `security/s-tests.log`.

## Closing figures

| Check | Baseline (before S09) | Closing | Result |
|---|---|---|---|
| `npm test` (vitest, whole back end) | 281 files, 2150 tests | 308 files, 2351 tests passed, 0 skipped, 0 failed (27 new spec files, 201 new tests) | pass |
| `npm run test:e2e` | 1 test | 1 test | pass |
| `npm run test:unit` (front end, vitest run from the back-end install) | 51 files, 568 tests | 51 files, 568 tests passed, 0 skipped, 0 failed | pass |
| `npm run lint:structure` (back end) | pass, one B5 entry in the allow-list | pass, 0 violations, allow-list empty again | pass |
| `npm run lint:structure` (front end) | pass | pass, 0 violations | pass |
| `npm audit --omit=dev` | 0 vulnerabilities | 0 vulnerabilities | pass |
| `npx tsc --noEmit` (back end) | 0 errors | 0 errors | pass |
| `tsc --noEmit` (front end) | 0 errors | 0 errors | pass |
| Semgrep, Docker, terraform, Jenkins, a real database, cache, key service, a browser, `next build` | not run | not run | see "Not done" |

Comparison with the baseline (by test name): all 2148 distinct back-end baseline names (2150 tests; two names are used twice) are present and passed, missing 0, none skipped; 201 new back-end tests. All 568 front-end baseline tests are present and passed, missing 0; no front-end test was added (`compare-with-baseline.txt`).

A first closing run, made right after the commit of Task 27, showed 28 failures in three specs that read `config/settings.example.env` (`APP_ENV` invalid). The same specs passed on their own and in every later full run with no code change, and the file has Unix line ends. The cause was not found; the log is kept and the item is in the DECISIONS-LOG (Task 28). The figures above are from the clean run that is saved as the closing run.

## New tests (all green)

| Story | Cards | Tests | Cases (every id is in a test name) |
|---|---|---|---|
| US-CUS02-001 session read | 6 cards (config, exception, settings provider, reader, transformer, controller), 6 specs | 53 | J01 to J03, P01 to P03, S01 to S03, C06 (10) |
| US-CUS02-002 session end | 2 cards (controller, journey), 2 specs | 15 | J01 to J05, P01 to P05, S01 to S04, C05 (15) |
| US-CUS02-003 idle time-out and renewal | 6 cards (policy, repository method, idle guard, refresher, sweep, refresh controller), 5 new specs and 6 tests added to 2 existing | 55 | J01, J02, P01, P02, S01 to S03, C04 (8) |
| US-CUS02-004 progress read | 13 cards (migration, model, 3 ports, 3 stand-ins, repository, service, transformer, controller, tenancy probe), 14 specs | 78 | J01 to J03, P01 to P03, S01 to S04, C02 (11) |
| Total | 27 cards | 201 | 44 test cases: 13 J, 13 P, 14 S, 4 C |

## Security (`S`) tests

Fourteen new `S` tests, all pass (`security/s-tests.log`: 44 tests matching the 14 ids, 0 failed): TC-CUS02-001-S01 (A05, AC-SEC-CUS-21-03, start-up refuses bad times), S02 (A01, AC-SEC-CUS-02-X-01, no session refused), S03 (A02, AC-SEC-CUS-20-04, no mobile number in the answer); TC-CUS02-002-S01 (A07, AC-SEC-CUS-20-01, old values refused and audited), S02 (A04, AC-SEC-CUS-20-03, repeat has no second effect), S03 (A07, AC-SEC-CUS-22-02, revoked value refused from another device), S04 (A09, AC-SEC-CUS-22-03, the log of the run scanned); TC-CUS02-003-S01 (A07, AC-SEC-CUS-21-01, idle limit held by the server), S02 (A07, AC-SEC-CUS-21-02, an idle time-out is revoked, off the active list and audited), S03 (A04, AC-SEC-CUS-21-04, a failing check refuses and never allows); TC-CUS02-004-S01 (A01, AC-SEC-CUS-02-X-01), S02 (A01, AC-SEC-CUS-02-X-02, another customer's record never returned), S03 (A01, AC-SEC-CUS-20-02, changed ids ignored), S04 (A02, AC-SEC-CUS-02-X-05, only contract fields out). The project now shows 114 `S` tests (100 before). Each task has a hand check of its files for secrets, shell calls, string-built queries and raw markup in its gate note; the end-of-session journey and the tenancy probe fail when the control they walk is taken out (tested).

## Ports and stand-ins used (no real part)

- Tenant settings: `InMemoryTenantSettings` (with the optional phone times). Session store: `InMemorySessionRepository`; progress store: `InMemoryProgressRepository` (the database form is tested as SQL text).
- Stage states, scores, rewards, certificate state: the ports `StageStatePort`, `ResultsPort`, `CertificateStatePort` with the stand-ins `InMemoryStageState`, `InMemoryResults`, `InMemoryCertificateState`; the owner epics (EPIC-CUS-03, assessment, reward, certificate) give the real classes later and must pass the same answer guards.
- Device kind: `SessionDeviceKinds` is optional and defaults to a kiosk (owner item P-1).
- Clock: a fake clock in the specs; cache for the rate limit: an in-memory counter; audit: an in-memory list.

## Not done

- Semgrep (decision L-38), a real database (the migration and the repositories are tested as SQL text and in memory; the integration run on a test database is not done), a real cache and key service, a browser, Docker, terraform, Jenkins, `next build`.
- The Nest module that wires the customer controllers, the guard order (idle guard before the session guard) and the cookie names is not part of this sprint; the real pair (screen and server) is not run together.
- Open owner items are in `DECISIONS-LOG.md`: the reading of the scope (four stories), where the device kind is stored (P-1), the token renewal after the access token expired (needs a public-route line with a tenant source), the 401 security-log entry, the permission names, the progress answer shape, and the repeat of the first closing run.
