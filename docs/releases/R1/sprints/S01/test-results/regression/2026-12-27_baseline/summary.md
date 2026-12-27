# Baseline run, Sprint S01 (release R1), 27 Dec 2026

Run in `source-code/backend` before any sprint code was written.

| Command | Result | Tests |
|---|---|---|
| `npm test` (vitest run) | pass, exit 0 | 1 file, 1 test passed |
| `npm run test:e2e` (vitest, e2e config) | pass, exit 0 | 1 file, 1 test passed |
| `npm run lint:structure` | pass, exit 0 | 0 violations |

The scaffold holds one unit test and one end-to-end test (`test/app.e2e-spec.ts`); `tests/api`, `tests/rbac`, `tests/tenancy` and `tests/e2e` are empty. This is the first sprint, so no earlier sprint test or security (`S`) test exists: tests carried forward = 0.
The 17 pseudo-code files copied by `/prd` are not imported by any test, so they do not affect the run.
Logs: `npm-test.log`, `npm-test-e2e.log`, `lint-structure.log` in this folder.
