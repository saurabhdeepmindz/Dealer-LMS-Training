# Test results, Sprint S04 (release R2), closed 27 Dec 2026

Closing regression: `regression/2026-12-27_closing/` (logs `npm-test.log`, `npm-test-e2e.log`, `lint-structure.log`, `lint-structure-frontend.log`, `npm-test-unit-frontend.log`, `npm-audit.log`, `tsc.log`; `test-names.txt` and `compare-with-baseline.txt` for the by-name comparison). Baseline: `regression/2026-12-27_baseline/`.

## Closing figures

| Check | Baseline (before S04) | Closing | Result |
|---|---|---|---|
| `npm test` (vitest, whole backend) | 137 files, 1007 tests | 159 files, 1330 tests passed, 0 skipped, 0 failed | pass |
| `npm run test:e2e` | 1 test | 1 test | pass |
| `npm run test:unit` (front end, vitest run from the backend install) | no test runner | 7 files, 72 tests passed | pass |
| `npm run lint:structure` (back end) | pass, allow-list empty | pass, 0 violations, allow-list empty | pass |
| `npm run lint:structure` (front end) | pass, 1 listed (F2, `OutputEncoder`) | pass, 0 violations, allow-list empty | pass |
| `npm audit --omit=dev` | 0 vulnerabilities | 0 vulnerabilities | pass |
| `npx tsc --noEmit -p tsconfig.json` | errors in the copied pseudo-code skeletons | 0 errors | pass |
| Semgrep, Docker, terraform, Jenkins, a real database or S3, a browser, `next build` | not run | not run | see "Not done" |

Comparison with the baseline (by test name, against `test-names.txt` of the baseline): all 1007 earlier tests (1005 distinct names; two names are used twice) are present and passed, none skipped (`compare-with-baseline.txt`: missing 0). 323 new backend tests in 22 new files, plus 72 front-end tests in 7 files.

## Security (`S`) tests of the three stories: 13 of 13 real and green

| Story | Tests | Result | Evidence |
|---|---|---|---|
| US-PLT01-002 | TC-PLT01-002-S01 to S06 (6) | pass | `security/plt01-002-S01-S06-green.log` |
| US-PLT01-003 | TC-PLT01-003-S01 to S04 (4, front end) | pass | `security/plt01-003-S01-S04-green.log`, `security/plt01-003-frontend-suite-green.log` |
| US-PLT01-004 | TC-PLT01-004-S01 to S03 (3) | pass | `security/plt01-004-S01-S03-green.log` |

Each task has its own gate note `security/task<N>-security-gate.md` (tests, control check, `npm audit`, type check on the card's files, structure check). Each red run before the code is in `jest/task<N>-*-red.log`. The 52 `S` ids of the backend suite are all present (43 earlier + 9 new); with the 4 front-end ones, R1 and R2 together show 56 `S` tests, all passing.

## New tests by story (all green)

| Story | New test files | New tests |
|---|---|---|
| US-PLT01-002 input checks | 9 | 130 |
| US-PLT01-003 browser protections (backend part) | 2 | 27 |
| US-PLT01-003 browser protections (front end) | 7 | 72 |
| US-PLT01-004 files and signatures | 11 | 166 |
| Total | 29 | 395 |

Release figures: backend 1007 + 323 = 1330; front end 72; e2e 1.

## Not done and why

- Semgrep is not run (decision L-38). The rule file `infra/semgrep/input-rules.yml` is checked by a spec and the same rules by hand scan.
- No database, S3, browser, Docker or terraform: the migration is tested as SQL text with a recording runner; S3 through a minimal client interface; the browser protections through the rendered server markup and the header set. Row-level security on `stored_file`, the real bucket policy and the browser enforcement of the headers are not proved against the real parts.
- `next build` is not run (no network or build step in this sprint).
- `check_owasp.py` cannot pass for the whole epic yet (it also reads infrastructure and later stories); over the libraries it reports no problem for the S04 classes.
- The tenant resolver (PLT02-003) is S05; the file store uses the ports `StoredFileIndex` and `FileEventSink`, the download guard uses `FileAccessChecker` and `DownloadRefusalRecorder`, all with in-memory fakes in the tests.
