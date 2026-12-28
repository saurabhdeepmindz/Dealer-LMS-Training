# Test results, Sprint S18 (release R9)

## Baseline (Task 0, 28 Dec 2026)

`regression/2026-12-28_baseline/`. Green apart from the unbuilt S18 skeletons: back end 3640 tests, e2e 1, front end 1292, 48 browser checks, audit 0.

## Closing regression (Task 30, 28 Dec 2026)

`regression/2026-12-28_closing/`. Every suite was run twice with the same result.

| Check | Baseline | Closing |
|---|---|---|
| Back-end tests | 3640 | 3726 passed |
| Back-end end to end | 1 | 1 passed |
| Front-end unit tests | 1292 (2 load timeouts, passed alone) | 1325 passed |
| Browser checks | 48 | 55 passed |
| Types, structure rules (both sides) | pass (front end failed only on skeletons) | pass |
| Back-end lint | not run | pass |
| Front-end lint | not run | 60 errors in older files (DEF-CUS-034); none in S18 files |
| Production build, Storybook build | ok after skeletons | ok |
| npm audit (both sides), Semgrep on S18 files | audit 0 | audit 0, Semgrep 0 findings |
| check_owasp (EPIC-CUS-03, 04), check_pseudo, check_subtasks (3 stories) | | pass |

- The baseline logs keep totals, not every test name, so the name comparison was made on the sources: no test title was removed and none newly skipped. One skeleton spec (`stage-complete.ux.spec.ts`) was replaced by the checks in `hf-screens.ux.ts`.
- All 51 new test cases are named in a test.
- Changed earlier tests: `module.spec.ts` (stand-in for the new assistant module, one check added) and `address-map.spec.ts` (new route added to the expected list). No assertion was weakened.
- Open defects: DEF-CUS-033 and DEF-CUS-034 (both S4). No open S1 or S2.
