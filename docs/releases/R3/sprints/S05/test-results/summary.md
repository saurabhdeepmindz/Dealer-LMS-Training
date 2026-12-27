# Test results, Sprint S05 (release R3), closed 27 Dec 2026

Closing regression: `regression/2026-12-27_closing/` (logs `npm-test.log`, `npm-test-e2e.log`, `lint-structure.log`, `lint-structure-frontend.log`, `npm-test-unit-frontend.log`, `npm-audit.log`, `tsc.log`; `test-names.txt` and `compare-with-baseline.txt` for the by-name comparison). Baseline: `regression/2026-12-27_baseline/`.

## Closing figures

| Check | Baseline (before S05) | Closing | Result |
|---|---|---|---|
| `npm test` (vitest, whole backend) | 159 files, 1330 tests | 191 files, 1569 tests passed, 0 skipped, 0 failed | pass |
| `npm run test:e2e` | 1 test | 1 test | pass |
| `npm run test:unit` (front end, vitest run from the backend install) | 7 files, 72 tests | 7 files, 72 tests passed | pass |
| `npm run lint:structure` (back end) | pass, 4 listed (B5) | pass, 0 violations, allow-list empty | pass |
| `npm run lint:structure` (front end) | pass | pass, 0 violations, allow-list empty | pass |
| `npm audit --omit=dev` | 0 vulnerabilities | 0 vulnerabilities | pass |
| `npx tsc --noEmit -p tsconfig.json` | 22 errors in the copied skeletons | 0 errors | pass |
| Semgrep, Docker, terraform, Jenkins, a real database, cache, key service or mail, a browser, `next build` | not run | not run | see "Not done" |

Comparison with the baseline (by test name, against `test-names.txt` of the baseline): all 1330 earlier tests are present and passed, none skipped (`compare-with-baseline.txt`: missing 0). 239 new backend tests in 32 new files; the 72 front-end tests are unchanged. Release figures so far: backend 1330 + 239 = 1569; front end 72; e2e 1. One closing run before the last was red: the hand check of the input rules (TC-PLT01-002-S02) found a `DROP TABLE` text built from a variable in the new migration; the migration was changed to fixed statements and the whole run passed.

## Security (`S`) tests of the two stories: 7 of 7 real and green

| Story | Tests | Result | Evidence |
|---|---|---|---|
| US-PLT01-009 | TC-PLT01-009-S01 to S05 (5) | pass | `security/plt01-009-S01-S05-green.log` |
| US-PLT02-003 | TC-PLT02-003-S01, S02 (2) | pass | `security/plt02-003-S01-S02-green.log` |

Each task has its own gate note `security/task<N>-security-gate.md` (tests, control check, `npm audit`, type check on the card's files, structure check, built-tag and secret scan). Each red run before the code is in `jest/task<N>-*-red.log`. With the 56 of R1 and R2 the project shows 63 `S` tests, all passing.

## New tests by story (all green)

| Story | New test files | New tests |
|---|---|---|
| US-PLT01-009 staff sign-in (models, repositories, lockout, password rules, reset link, second step, neutral answer, exception, migration, password file, `S` tests) | 19 | 128 |
| US-PLT02-003 new tenant (readiness, resolver port and fakes, resolver service, open guard, platform-action command, isolation probe, route J, P, C tests, `S` tests) | 13 | 111 |
| Total | 32 | 239 |

US-PLT02-003 J, P and C tests: TC-PLT02-003-J01 to J04, P01 to P04 (the route, with the standard error answers) and C02 (the readiness reader stand-in against the port shape), 9 in all, in `apps/admin-api/src/controllers/platform/tenant-readiness.controller.spec.ts`.

## Ports and stand-ins used (no real part)

- Tenant resolver and tenant facts reader: `InMemoryTenantResolver`, `InMemoryTenantMinimumSetReader`; the real tenant tables belong to a later story.
- Cache: a memory fake of `CachePort` in the specs; secret opener, mail and key service: small interfaces with fakes; repositories: SQL text through a recording runner.

## Not done and why

- Semgrep is not run (decision L-38); the hand checks (no built query text, no shell call, no secret, no unchecked input) were run at every task and by the existing input-rule specs.
- No database, cache, key service, mail, browser, Docker or terraform. Row-level security on the four new tables and the migration are tested as SQL text only.
- `next build` is not run.
- `check_owasp.py` cannot pass for the whole epic yet (it also reads infrastructure and later stories).
- The real tenant resolver is not yet wired into SessionCleanup and AuditChainCheck, and TenantOpenGuard is not yet in the global guard list and the start order (follow-ups in `DECISIONS-LOG.md`).
- The release gate of R3 is not run here: R3 closes in S06.
