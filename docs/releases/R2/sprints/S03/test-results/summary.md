# Test results, Sprint S03 (release R2), closed 27 Dec 2026

Closing regression: `regression/2026-12-27_closing/` (logs `npm-test.log`, `npm-test-e2e.log`, `lint-structure.log`, `npm-audit.log`, `tsc.log`). Baseline: `regression/2026-12-27_baseline/`.

## Closing figures

| Check | Baseline (before S03) | Closing | Result |
|---|---|---|---|
| `npm test` (vitest, whole backend) | 59 files, 502 tests | 137 files, 1007 tests passed, 0 skipped, 0 failed | pass |
| `npm run test:e2e` | 1 test | 1 test | pass |
| `npm run lint:structure` | pass, 5 listed in the allow-list | pass, 0 violations, allow-list empty | pass |
| `npm audit --omit=dev` | 0 vulnerabilities | 0 vulnerabilities | pass |
| `npx tsc --noEmit -p tsconfig.json` | 98 errors when the build started (the copied pseudo-code skeletons) | 0 errors | pass |
| Semgrep, Docker, terraform, Jenkins, a real database | not run (decision L-38 and no such tool in this sprint) | not run | SQL is checked as text; the Semgrep rule file is checked by a spec and the same rule by hand |

Comparison with the baseline (by test name, against a run of the baseline commit): all 502 earlier tests (500 distinct names; two names are used twice) are present and passed, none skipped. 505 new tests in 78 new files. Plain `npm test` now includes `tests/api/route-inventory.spec.ts` (built by card 001-BE-16), which the baseline had to exclude.

## Security (`S`) tests of the six stories: 18 of 18 real and green

| Story | Tests | Result | Evidence |
|---|---|---|---|
| US-PLT01-001 | TC-PLT01-001-S01 to S05 (5) | pass | `security/plt01-001-S01-S05-green.log` |
| US-PLT01-005 | TC-PLT01-005-S01 to S03 (3) | pass | `security/plt01-005-S01-S03-green.log` |
| US-PLT01-006 | TC-PLT01-006-S01 to S02 (2) | pass | `security/plt01-006-S01-S02-green.log` |
| US-PLT01-008 | TC-PLT01-008-S01 to S02 (2) | pass | `security/plt01-008-S01-S02-green.log` |
| US-PLT01-010 | TC-PLT01-010-S01 to S04 (4) | pass | `security/plt01-010-S01-S04-green.log` |
| US-PLT01-012 | TC-PLT01-012-S01 to S02 (2) | pass | `security/plt01-012-S01-S02-green.log` |

Each task has its own gate note `security/task<N>-security-gate.md` (tests, control check, `npm audit`, type check on the card's files, structure check). Each red run before the code is in `jest/task<N>-*-red.log`.

## New tests by story (all green)

| Story | New test files | New tests |
|---|---|---|
| US-PLT01-001 access and tenant isolation | 19 | 120 |
| US-PLT01-005 status steps, repeat, threat notes | 11 | 69 |
| US-PLT01-006 all-or-nothing and outbox | 10 | 56 |
| US-PLT01-008 secrets and tokens | 12 | 75 |
| US-PLT01-010 sessions | 14 | 110 |
| US-PLT01-012 audit trail | 12 | 75 |
| Total | 78 | 505 |

Release figures: 502 + 505 = 1007 tests. Security (`S`) tests of R2 so far: 18 (S03); 13 more planned in S04.

## Not done and why

- Semgrep is not run (decision L-38). The rule files are checked by specs and the same rules by hand.
- Migrations and repositories are tested as SQL text with a recording runner; no database was started, so row-level security, the append-only trigger and the `FOR UPDATE` lock are not proved against a real PostgreSQL.
- Known limit of the audit chain (see `DECISIONS-LOG.md`, Task 72): removing only the newest entries is not seen by the chain alone.
- The tenant resolver (PLT02-003) is not built; the scheduled jobs use a tenant list and a tenant runner port.
