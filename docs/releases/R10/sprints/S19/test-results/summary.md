# Test results, Sprint S19 (release R10)

## Baseline (Task 0, 28 Dec 2026)

`regression/2026-12-28_baseline/`. Back end 3726 tests and 1 e2e pass (the 2 copied skeleton suites had no test); front end 1325 unit tests and 55 browser checks pass; type checks, structure checks, production build and Storybook build pass; audit 0.

## Red run

`unit/2026-12-28_red/red.log`: the 11 new spec files fail (23 tests) before the code; the earlier ones pass. One combined run for the whole sprint, not one per task.

## Closing regression (Task 14)

`regression/2026-12-28_closing/`. Run twice with the same result.

| Check | Baseline | Closing |
|---|---|---|
| Back-end tests | 3726 | 3771 passed (513 files) |
| Back-end end to end | 1 | 1 passed |
| Types, structure, lint (back end) | pass | pass |
| npm audit, Semgrep on changed files | 0 | 0 |
| Front end | 1325 unit, 55 browser | not run again: no front-end file changed since the baseline |

- All 18 new test cases are named in a test.
- Changed earlier tests: `assistant.rbac.spec.ts` (third route added to the expected list, and one more public-route check) and `module.spec.ts` (stand-in for the new service). No assertion was weakened.
- No open S1 or S2 defect.
