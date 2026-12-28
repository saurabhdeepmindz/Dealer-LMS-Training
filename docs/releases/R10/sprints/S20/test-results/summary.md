# Test results, Sprint S20 (release R10)

**STACK: NOT CHECKED** (S20 closes under `dev-from-lld` v1.13; owner, 29 Dec 2026).

## Baseline (Task 0, 29 Dec 2026)

`regression/2026-12-29_baseline/`. Before the threat note was written, the copied empty skeletons failed (4 suites with no test) and 2 threat-note tests failed; with the note both of those files pass 15 of 15. Front end: 126 files, 1329 tests.

## Red runs

`unit/2026-12-29_red/` and `api/2026-12-29_red/`: the new specs fail before the code. One run for each layer for the whole sprint, not one per task.

## Closing regression (Task 31)

`regression/2026-12-29_closing/`.

| Check | Result |
|---|---|
| Back-end tests, run twice | 521 files, 3826 tests, both runs |
| Back-end end to end | 1 passed |
| Types and structure (back end) | pass |
| npm audit (runtime), Semgrep on changed files | 0 |
| Front-end unit | 126 files, 1329 tests |
| Browser checks | 55 passed |
| Production build | pass |
| Stack check | NOT CHECKED |

- Changed earlier tests: `assistant.rbac.spec.ts` (two routes added to the expected list and two public-route checks) and `module.spec.ts` (stand-ins for the two new services). No assertion was weakened.
- One threat-note test, `check-threat-notes.spec.ts`, and `plt01-005` S03 were not changed; they pass with the note written.
- Open S1 and S2 defects: `DEF-PLT-001` to `003`, `DEF-CUS-039` and `040`, from the code review, assigned to R10.5 by the owner. None was found by this sprint's tests; `DEF-CUS-042` (S2) was found and closed in it.
