# Sprint S01 (release R1): test summary, 27 Dec 2026

Foundation sprint, stories US-PLT01-011, US-PLT01-013, US-PLT01-007. Results: `regression/2026-12-27_baseline/` (before) and `regression/2026-12-27_closing/` (after).

| Run | Baseline | Closing |
|---|---|---|
| `npm test` (vitest) | 1 file, 1 test | 28 files, 170 tests, all pass |
| `npm run test:e2e` | 1 test | 1 test, pass |
| `lint:structure` | pass, 0 violations | pass, 0 violations |
| `npm audit --omit=dev` | not run | 0 vulnerabilities |
| Skipped or todo tests | 0 | 0 |

Every baseline test still passes and none is skipped. All 170 tests are green; 42 test lines carry an `S` id.

## Security (`S`) tests of the three stories

| Story | Tests | Result |
|---|---|---|
| US-PLT01-011 | TC-PLT01-011-S01, S02, S03, S04 | 4 of 4 pass (`tests/api/plt01-011-sensitive-values.security.spec.ts`) |
| US-PLT01-013 | TC-PLT01-013-S01, S02, S03 | 3 of 3 pass (`tests/api/plt01-013-alerting.security.spec.ts`) |
| US-PLT01-007 | TC-PLT01-007-S01, S02 | 2 of 2 pass (`tests/api/plt01-007-limits.security.spec.ts`) |

## Not done in this sprint (stated, not hidden)
- Semgrep was not run (decision L-38: needs a vendored rule set); `terraform validate` and `plan` were not run (no binary here); Terraform files are checked by tests that read them.
- AC-SEC-PLT-59 needs a real incident walk-through with the owner and deputy; the document records a table-top by the plan author and the sign-off lines are pending.
- `RedisCacheAdapter` is tested with an in-memory fake; the wiring story must choose and install the real client.
- `StandardErrorFilter` does not yet copy the rate-limit headers to the 429 response (wiring story).
- Dates, UAT and go / no-go belong to the release (R1 closes after S02).
